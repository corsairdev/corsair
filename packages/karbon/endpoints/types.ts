import { FileInputSchema, FileOutputSchema } from 'corsair/http';
import { z } from 'zod';

// Some custom fields and future response attributes have no fixed shape in the API.
const identifier = z.union([z.string().min(1), z.number()]);
const segment = identifier.refine(
	(value) =>
		!['.', '..'].includes(String(value)) &&
		!/[\\/\x00-\x1f\x7f]/.test(String(value)),
);
// Any JSON: the account's own settings and values, or a part the reference names without its fields.
// It differs per account, so a stricter type would refuse real records.
const openValue = z.json();
// An ID in a reply can be empty.
const replyId = z.union([z.string(), z.number()]);
// Karbon takes a day or a full time stamp. Days that do not exist are refused here.
const date = z
	.string()
	.regex(/^\d{4}-\d\d-\d\d(T\d\d:\d\d(:\d\d(\.\d{1,9})?)?(Z|[+-]\d\d:\d\d)?)?$/)
	.refine((v) => {
		const day = v.slice(0, 10);
		return (
			new Date(day + 'T00:00:00Z').toJSON()?.slice(0, 10) === day &&
			!Number.isNaN(Date.parse(v))
		);
	}, 'Not a date on the calendar');
// Replies hide keys in an address with ***. Saved back, that would replace the working address.
const masked = (value: string) => {
	try {
		const url = new URL(value);
		return (
			[url.password, ...url.pathname.split('/')].some((part) =>
				/^(?:\*|%2A){3}$/i.test(part),
			) || [...url.searchParams.values()].includes('***')
		);
	} catch {
		return value.includes('***');
	}
};
const hiddenPart = 'A reply hid part of this. Send the full value';

// It sits inside quotes in the address, so a slash is fine there.
const ownIdentifier = z
	.string()
	.min(1)
	.refine((value) => !/[\x00-\x1f\x7f]/.test(value));
// Comes with a read and can not be changed here. It is accepted, so a record can be sent back whole, and left out of the request.
const fromRead = openValue
	.optional()
	.describe("From the read. It can't be changed here, so it is not sent.");
// Some reads return a number or a yes or no as text. It is turned back before it is sent.
const numberText = z.string().regex(/^-?\d+(\.\d+)?$/);
const flagText = z.enum(['true', 'false']);
export const karbonEndpointInputSchemas = {
	'tenantSettings.get': z.strictObject({}),
	'contacts.list': z.strictObject({
		filter: z
			.string()
			.optional()
			.describe(
				"An OData filter. Put text in single quotes and double any quote inside it. Fields: FullName, EmailAddress, PhoneNumber, ContactType (eq, contains), ExternalKey (eq), LastModifiedDateTime (eq, gt, ge, lt, le). Join with and. Example: contains(FullName, 'Sharma') and ContactType eq 'Client'",
			),
		orderBy: z
			.enum([
				'FullName',
				'FullName desc',
				'LastModifiedDateTime',
				'LastModifiedDateTime desc',
			])
			.optional()
			.describe(
				'Property to sort by. Add " desc" for newest or highest first.',
			),
		skip: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Records to skip. To read the next page, pass nextLink instead.',
			),
		top: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records to return, up to 100.'),
		nextLink: z
			.string()
			.optional()
			.describe(
				'The @odata.nextLink from the page before. Send it alone: it carries the filter, the order and the position.',
			),
	}),
	'contacts.get': z.strictObject({
		ContactKey: segment.describe('The Karbon-generated Contact key'),
		expand: z
			.array(
				z.enum(['BusinessCards', 'ClientTeam', 'ClientAccess', 'ServiceTypes']),
			)
			.min(1)
			.optional()
			.describe(
				'Extra sections to return. Contact details such as emails and phone numbers are in the business cards.',
			),
	}),
	'contacts.getByIdentifier': z.strictObject({
		UserDefinedIdentifier: ownIdentifier.describe(
			'A unique identifier that you had created to identify this Contact. This parameter is **not** case sensitive.',
		),
		expand: z
			.enum(['BusinessCards', 'ServiceTypes'])
			.optional()
			.describe('One extra section to return.'),
	}),
	'contacts.listFiles': z.strictObject({
		ContactKey: segment.describe('The Karbon-generated Contact key'),
		filter: z
			.string()
			.optional()
			.describe(
				"An OData filter. Put text in single quotes and double any quote inside it. Fields: IsArchived, IsShared, Source, MimeType, all with eq. Join with and. Example: IsArchived eq false and MimeType eq 'application/pdf'",
			),
		orderBy: z
			.enum(['DateCreated', 'DateCreated desc'])
			.optional()
			.describe(
				'Property to sort by. Add " desc" for newest or highest first.',
			),
		skip: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Records to skip. To read the next page, pass nextLink instead.',
			),
		top: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe('Records to return, up to 500.'),
		nextLink: z
			.string()
			.optional()
			.describe(
				'The @odata.nextLink from the page before. Send only ContactKey with it: it carries the filter, the order and the position.',
			),
	}),
	'organizations.list': z.strictObject({
		filter: z
			.string()
			.optional()
			.describe(
				"An OData filter. Put text in single quotes and double any quote inside it. Fields: FullName, EmailAddress, ContactType (eq, contains), ExternalKey (eq), LastModifiedDateTime (eq, gt, ge, lt, le). Join with and. Example: contains(FullName, 'Meridian')",
			),
		orderBy: z
			.enum([
				'FullName',
				'FullName desc',
				'LastModifiedDateTime',
				'LastModifiedDateTime desc',
			])
			.optional()
			.describe(
				'Property to sort by. Add " desc" for newest or highest first.',
			),
		skip: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Records to skip. To read the next page, pass nextLink instead.',
			),
		top: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records to return, up to 100.'),
		nextLink: z
			.string()
			.optional()
			.describe(
				'The @odata.nextLink from the page before. Send it alone: it carries the filter, the order and the position.',
			),
	}),
	'organizations.get': z.strictObject({
		OrganizationKey: segment.describe('The Karbon-generated Organization key'),
		expand: z
			.array(
				z.enum(['BusinessCards', 'ClientTeam', 'Contacts', 'ServiceTypes']),
			)
			.min(1)
			.optional()
			.describe(
				'Extra sections to return. Contact details such as emails and phone numbers are in the business cards.',
			),
	}),
	'organizations.getByIdentifier': z.strictObject({
		UserDefinedIdentifier: ownIdentifier.describe(
			'A unique identifier that you had created to identify this Organization. This parameter is **not** case sensitive.',
		),
		expand: z
			.enum(['BusinessCards', 'ServiceTypes'])
			.optional()
			.describe('One extra section to return.'),
	}),
	'organizations.listFiles': z.strictObject({
		OrganizationKey: segment.describe('The Karbon-generated Organization key'),
		filter: z
			.string()
			.optional()
			.describe(
				"An OData filter. Put text in single quotes and double any quote inside it. Fields: IsArchived, IsShared, Source, MimeType, all with eq. Join with and. Example: IsArchived eq false and MimeType eq 'application/pdf'",
			),
		orderBy: z
			.enum(['DateCreated', 'DateCreated desc'])
			.optional()
			.describe(
				'Property to sort by. Add " desc" for newest or highest first.',
			),
		skip: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Records to skip. To read the next page, pass nextLink instead.',
			),
		top: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe('Records to return, up to 500.'),
		nextLink: z
			.string()
			.optional()
			.describe(
				'The @odata.nextLink from the page before. Send only OrganizationKey with it: it carries the filter, the order and the position.',
			),
	}),
	'clientGroups.list': z.strictObject({
		filter: z
			.string()
			.optional()
			.describe(
				'An OData filter. Put text in single quotes and double any quote inside it. Fields: FullName (eq, contains), LastModifiedDateTime (eq, gt, ge, lt, le). Join with and. Example: LastModifiedDateTime ge 2026-12-01T00:00:00Z',
			),
		orderBy: z
			.enum([
				'FullName',
				'FullName desc',
				'LastModifiedDateTime',
				'LastModifiedDateTime desc',
			])
			.optional(),
		skip: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Records to skip. To read the next page, pass nextLink instead.',
			),
		top: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records to return, up to 100.'),
		nextLink: z
			.string()
			.optional()
			.describe(
				'The @odata.nextLink from the page before. Send it alone: it carries the filter, the order and the position.',
			),
	}),
	'clientGroups.get': z.strictObject({
		ClientGroupKey: segment.describe('The Karbon-generated Client Group key'),
		expand: z
			.array(z.enum(['BusinessCard', 'ClientTeam']))
			.min(1)
			.optional()
			.describe(
				'Extra sections to return. Contact details such as emails and phone numbers are in the business cards.',
			),
	}),
	'clientGroups.getByIdentifier': z.strictObject({
		UserDefinedIdentifier: ownIdentifier.describe(
			'A unique identifier that you had created to identify this Client Group. This parameter is **not** case sensitive.',
		),
		expand: z
			.enum(['BusinessCard'])
			.optional()
			.describe('One extra section to return.'),
	}),
	'clientGroups.listFiles': z.strictObject({
		ClientGroupKey: segment.describe('The Karbon-generated Client Group key'),
		filter: z
			.string()
			.optional()
			.describe(
				"An OData filter. Put text in single quotes and double any quote inside it. Fields: IsArchived, IsShared, Source, MimeType, all with eq. Join with and. Example: IsArchived eq false and MimeType eq 'application/pdf'",
			),
		orderBy: z
			.enum(['DateCreated', 'DateCreated desc'])
			.optional()
			.describe(
				'Property to sort by. Add " desc" for newest or highest first.',
			),
		skip: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Records to skip. To read the next page, pass nextLink instead.',
			),
		top: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe('Records to return, up to 500.'),
		nextLink: z
			.string()
			.optional()
			.describe(
				'The @odata.nextLink from the page before. Send only ClientGroupKey with it: it carries the filter, the order and the position.',
			),
	}),
	'contacts.create': z.strictObject({
		body: z.strictObject({
			FirstName: z.string().describe('The first name of the Contact'),
			MiddleName: z
				.string()
				.optional()
				.describe('The middle name of the Contact'),
			LastName: z.string().describe('The last name of the Contact'),
			PreferredName: z
				.string()
				.optional()
				.describe('The preferred name of the Contact'),
			Salutation: z
				.string()
				.optional()
				.describe('The title to address the Contact'),
			Suffix: z.string().optional().describe('The suffix of the Contact'),
			ClientOwner: z
				.string()
				.optional()
				.describe(
					'The team member in your firm who looks after client relationship or is responsible for the vast majority of the work of the Contact. You can only use the UserKey or the email address of an existing team member.',
				),
			ClientManager: z
				.string()
				.optional()
				.describe(
					'The team member in your firm who manages the work for Contact. You can only use the UserKey or the email address of an existing team member.',
				),
			ContactType: z
				.string()
				.optional()
				.describe(
					'The Contact Type for this Contact. You can only use existing Contact Types, these are available from the TenantSettings endpoint.',
				),
			UserDefinedIdentifier: z
				.string()
				.optional()
				.describe('A unique key that you can use to identify this Contact.'),
			BusinessCards: z
				.array(
					z.strictObject({
						BusinessCardKey: z
							.string()
							.optional()
							.describe(
								'Needed to keep a card that is there. Without it Karbon may remove the card and the client requests tied to it.',
							),
						EntityType: z
							.enum(['Contact', 'Organization', 'ClientGroup'])
							.optional()
							.describe('Needed with BusinessCardKey to keep a card.'),
						EntityKey: z
							.string()
							.optional()
							.describe('Needed with BusinessCardKey to keep a card.'),
						IsPrimaryCard: z
							.boolean()
							.optional()
							.describe(
								'Set to true, if this business card is also the primary business card for this entity.',
							),
						OrganizationKey: z
							.string()
							.nullable()
							.optional()
							.describe(
								'Used on the Business Card for a Contact to specify the Organization that the Contact is related to. Will always be null for an Organization business card.',
							),
						WebSites: z
							.array(z.string())
							.optional()
							.describe('The websites associated with this Business card.'),
						EmailAddresses: z
							.array(z.string())
							.optional()
							.describe(
								'The email addresses associated with this Business card.',
							),
						RoleOrTitle: z
							.string()
							.nullable()
							.optional()
							.describe(
								'The business role or title of the contact this Business Cards belongs to',
							),
						FacebookLink: z
							.string()
							.optional()
							.describe("The URL to the entity's Facebook profile"),
						LinkedInLink: z
							.string()
							.optional()
							.describe("The URL to the entity's LinkedIn profile"),
						TwitterLink: z
							.string()
							.optional()
							.describe("The URL to the entity's Twitter profile"),
						SkypeLink: z
							.string()
							.optional()
							.describe("The URL to the entity's Skype profile"),
						Addresses: z
							.array(
								z.strictObject({
									AddressLines: z
										.string()
										.max(200)
										.optional()
										.describe('Street Address'),
									City: z.string().max(100).optional().describe('City'),
									StateProvinceCounty: z
										.string()
										.max(100)
										.optional()
										.describe('State / Province / County'),
									ZipCode: z
										.string()
										.max(20)
										.optional()
										.describe('ZipCode / PostCode'),
									CountryCode: z
										.string()
										.optional()
										.describe('Two letter Country Code'),
									Label: z
										.enum(['Physical', 'Mailing', 'Legal', 'Home'])
										.optional()
										.describe('The tag to indicate the type of Address'),
									AddressKey: z
										.string()
										.optional()
										.describe(
											'The key of an existing address to update in place. Omit to add a new address; existing addresses not sent are removed.',
										),
								}),
							)
							.optional(),
						PhoneNumbers: z
							.array(
								z.strictObject({
									Number: z
										.string()
										.max(20)
										.optional()
										.describe('The phone number of the entity'),
									CountryCode: z
										.string()
										.optional()
										.describe('The phone number country code'),
									Label: z
										.enum(['Work', 'Mobile', 'Office', 'Fax', 'Home', 'Other'])
										.optional()
										.describe('The tag to indicate the type of phone number'),
									PhoneNumberKey: z
										.string()
										.optional()
										.describe(
											'The key of an existing phone number to update in place. Omit to add a new phone number; existing phone numbers not sent are removed.',
										),
								}),
							)
							.optional(),
					}),
				)
				.optional(),
			EntityDescription: z
				.strictObject({
					Text: z
						.string()
						.optional()
						.describe(
							'Free-form text that can be used to add more information about the Client Group',
						),
				})
				.optional(),
			AccountingDetail: z
				.strictObject({
					ContactPermaKey: z
						.string()
						.nullable()
						.optional()
						.describe(
							'A Karbon-generated key that is used to identify the Contact (if a person).',
						),
					OrganizationPermaKey: z
						.string()
						.nullable()
						.optional()
						.describe(
							'A Karbon-generated key that is used to identify the Contact (if a business or an organization).',
						),
					BirthDate: date
						.nullable()
						.optional()
						.describe('The day at which the contact (if a person) was born.'),
					DeathDate: date
						.nullable()
						.optional()
						.describe('The day at which the contact (if a person) died.'),
					Salutation: z
						.string()
						.nullable()
						.optional()
						.describe(
							'The title of the contact (if a person). Karbon lists Mr, Mrs, Ms, Miss, Dr, Prof, Rev.',
						),
					Sex: z
						.string()
						.nullable()
						.optional()
						.describe(
							'The gender of the contact (if a person). Karbon lists M, F.',
						),
					FinancialYearEndDay: z
						.number()
						.int()
						.nullable()
						.optional()
						.describe(
							'The day of month in which the fiscal year ends for the contact',
						),
					FinancialYearEndMonth: z
						.number()
						.int()
						.nullable()
						.optional()
						.describe(
							'The month in which the fiscal year ends for the contact. Note that this is a 0 index value, so January is 0 and December is 11',
						),
					IncorporationDate: date
						.nullable()
						.optional()
						.describe(
							'The date at which the contact (if a business or an organization) was incorporated.',
						),
					IncorporationState: z
						.string()
						.nullable()
						.optional()
						.describe(
							'The state in which the contact (if a business or an organization) was incorporated.',
						),
					LegalName: z
						.string()
						.nullable()
						.optional()
						.describe('The legal name of the contact'),
					LineOfBusiness: z
						.string()
						.nullable()
						.optional()
						.describe('The industry this contact is associated with.'),
					EntityType: z
						.enum([
							'Corporation',
							'Club or Society',
							'Estate or Trust',
							'Exempt Organization',
							'Partnership',
							'Private Foundation',
							'S Corporation',
							'Person',
							'Sole Proprietor',
							'Limited Liability',
							'Charitable Incorporated Organisation',
							'Company Limited by Guarantee',
							'Community Interest Company',
							'Limited Liability Partnership',
							'Local Authority',
							'Non Departmental Public Body',
							'Pension Scheme',
							'Royal Charter',
							'Unincorporated Association',
							'Other/None',
						])
						.nullable()
						.optional()
						.describe(
							'The entity type of the contact (if a business or an organization)',
						),
					TaxCountryCode: z
						.string()
						.nullable()
						.optional()
						.describe(
							'The code of the country where the contact pays their tax. Karbon lists US, AU, UK, NZ, CA, ZA, HK, FR, SG, IE, SE, FI, DK, NO, IN, CH.',
						),
					TradingName: z
						.string()
						.nullable()
						.optional()
						.describe(
							'The trading name of the contact (if a business or an organization)',
						),
					AnnualRevenue: z
						.number()
						.nullable()
						.optional()
						.describe('The total annual revenue generated by the contact'),
					BaseCurrency: z
						.string()
						.nullable()
						.optional()
						.describe(
							'The 3-letter code, denoting the currency of annual revenue',
						),
					GstBasis: z
						.string()
						.nullable()
						.optional()
						.describe(
							'The method of accounting for GST/BAS. Karbon lists Cash, Accruals, None, Close.',
						),
					GstPeriod: z
						.string()
						.nullable()
						.optional()
						.describe('The GST period'),
					IncomeTaxInstallmentPeriod: z
						.string()
						.nullable()
						.optional()
						.describe(
							'The income tax installment period. Karbon lists Monthly, Quarterly, Yearly.',
						),
					IsVATRegistered: z
						.boolean()
						.nullable()
						.optional()
						.describe(
							'Set to true if the business or organization is registered for VAT',
						),
					OrganizationValuation: z
						.number()
						.nullable()
						.optional()
						.describe('The present value of the company'),
					PaysTax: z
						.boolean()
						.nullable()
						.optional()
						.describe('Set to true, if the contact has to pay tax'),
					PrepareGST: z.boolean().nullable().optional(),
					ProvisionalTaxBasis: z.string().nullable().optional(),
					ProvisionalTaxRatio: z.string().nullable().optional(),
					RevenueModel: z
						.string()
						.nullable()
						.optional()
						.describe(
							'The revenue model of the business or organization. Karbon lists Advertising, Commission, E-Commerce, Fee for Service, Licensing, Markup, Production, Subscription.',
						),
					SalesTaxBasis: z
						.string()
						.nullable()
						.optional()
						.describe(
							'The tax method. Karbon lists Cash, Accruals, None, Close.',
						),
					SalesTaxPeriod: z
						.string()
						.nullable()
						.optional()
						.describe('The tax period'),
					Sells: z
						.string()
						.nullable()
						.optional()
						.describe(
							'The item that is primarily supplied by the company. Karbon lists Services, Products, Products and Services, Other.',
						),
					DateSignedEngagement: date.nullable().optional(),
					Bank: z
						.array(z.string())
						.optional()
						.describe('A user definable list of banks the client uses'),
					Payroll: z
						.array(z.string())
						.optional()
						.describe(
							'A user definable list of payroll services the client uses',
						),
					BillPay: z
						.array(z.string())
						.optional()
						.describe(
							'A user definable list of bill payment services the client uses',
						),
					Benefits: z
						.array(z.string())
						.optional()
						.describe(
							'A user definable list of benefits services the client uses',
						),
					Revenue: z
						.array(z.string())
						.optional()
						.describe(
							'A user definable list of revenue management services the client uses',
						),
					Expenses: z
						.array(z.string())
						.optional()
						.describe(
							'A user definable list of expense management services the client uses',
						),
					FileManagement: z
						.array(z.string())
						.optional()
						.describe(
							'A user definable list of file management services the client uses',
						),
					Accounting: z
						.array(z.string())
						.optional()
						.describe(
							'A user definable list of accounting tools and services the client uses',
						),
					RegistrationNumbers: z
						.array(
							z.strictObject({
								RegistrationNumber: z
									.string()
									.max(50)
									.describe('The registration number'),
								Type: z
									.string()
									.describe(
										'The type of registration. Karbon lists Australian Business Number (ABN), Australian Company Number (ACN), Tax File Number (TFN), Social Security Number (SSN), Tax ID, VAT Number, Company Registration Number, PAYE Reference Number, PAYE Accounts Office Reference, CT Reference, Unique Taxpayer Reference (UTR), NZ Business Number, GST Number, IRD Number, Business Number, Social Insurance Number (SIN), Registration Number, Income Tax Number, PAYE Number, DOL UIF Number, SDL Number, DOL Workman Compensation, Company Number, Business Registration Number, Charity Number, MPF provider, RCS, SIRET, UEN, RCT Reference, Companies Office Number, KUND ID, Organisation Number, Finnish Business ID, CVR Number, GST Identification Number (GSTIN), Permanent Account Number (PAN).',
									),
							}),
						)
						.optional()
						.describe('The registration numbers associated with the contact.'),
					LegalFirm: z
						.strictObject({
							Name: z
								.string()
								.optional()
								.describe(
									'The name of the legal firm that represents the client',
								),
							OrganizationKey: z
								.string()
								.nullable()
								.optional()
								.describe(
									'The Organization key of the Karbon organization client record',
								),
						})
						.nullable()
						.optional()
						.describe(
							'The legal firm(s) that represent the client, these can be strings or references to Karbon organizations',
						),
					TaxProvider: z
						.strictObject({
							Name: z
								.string()
								.optional()
								.describe('The name of the tax provider'),
							OrganizationKey: z
								.string()
								.nullable()
								.optional()
								.describe(
									'The optional Organization key of the Tax Provider client record in Karbon',
								),
						})
						.nullable()
						.optional()
						.describe(
							'The provider of tax services to the client, these can be strings or references to Karbon organizations',
						),
					Notes: z
						.array(
							z.strictObject({
								Body: z.string().describe('The free-form text in the note'),
								Type: z
									.string()
									.describe(
										'The section (within the accounting details) where the note resides. Karbon lists Basic, Tax, System, Owner, Officer.',
									),
							}),
						)
						.optional(),
					ContactKey: z.string().nullable().optional(),
					OrganizationKey: z.string().nullable().optional(),
				})
				.optional()
				.describe(
					'The details specific to the Accounting firm related to this entity',
				),
			ClientTeam: z
				.array(
					z.strictObject({
						MemberKey: z
							.string()
							.optional()
							.describe(
								'The unique key of the user or team assigned to the client team role',
							),
						MemberType: z
							.enum(['User', 'Team'])
							.optional()
							.describe(
								'The type of member assigned to the client team, can be either User or Team',
							),
						RoleType: z
							.enum([
								'ClientOwner',
								'ClientManager',
								'UserDefinedRole1',
								'UserDefinedRole2',
							])
							.nullable()
							.optional()
							.describe(
								'The specific role the user or team is assigned to, can be null if a member of the client team without a specific role',
							),
					}),
				)
				.optional()
				.describe('The Client Team associated with a contact or organization'),
		}),
	}),
	'contacts.createRestricted': z.strictObject({
		body: z.strictObject({
			FirstName: z.string().describe('The first name of the Contact'),
			MiddleName: z
				.string()
				.optional()
				.describe('The middle name of the Contact'),
			LastName: z.string().describe('The last name of the Contact'),
			PreferredName: z
				.string()
				.optional()
				.describe('The preferred name of the Contact'),
			Salutation: z
				.string()
				.optional()
				.describe('The title to address the Contact'),
			Suffix: z.string().optional().describe('The suffix of the Contact'),
			RestrictionLevel: z
				.enum(['Public', 'Private', 'Hidden'])
				.optional()
				.describe(
					'The privacy level for this Contact. Public Contacts can be managed by anyone in the firm Private Contacts can only be managed by the Client Team. Basic details (name of the Contacts and the Work Items) related to such Contacts are visible to anyone in the firm. Hidden Contacts are only be visible to and managed by the Client Team. `Public` is always allowed.',
				),
			ClientOwner: z
				.string()
				.optional()
				.describe(
					'The team member in your firm who looks after client relationship or is responsible for the vast majority of the work of the Contact. You can only use the UserKey or the email address of an existing team member.',
				),
			ClientManager: z
				.string()
				.optional()
				.describe(
					'The team member in your firm who manages the work for Contact. You can only use the UserKey or the email address of an existing team member.',
				),
			ContactType: z
				.string()
				.optional()
				.describe(
					'The Contact Type for this Contact. You can only use existing Contact Types, these are available from the TenantSettings endpoint.',
				),
			UserDefinedIdentifier: z
				.string()
				.optional()
				.describe('A unique key that you can use to identify this Contact.'),
			BusinessCards: z
				.array(
					z.strictObject({
						BusinessCardKey: z
							.string()
							.optional()
							.describe(
								'Needed to keep a card that is there. Without it Karbon may remove the card and the client requests tied to it.',
							),
						EntityType: z
							.enum(['Contact', 'Organization', 'ClientGroup'])
							.optional()
							.describe('Needed with BusinessCardKey to keep a card.'),
						EntityKey: z
							.string()
							.optional()
							.describe('Needed with BusinessCardKey to keep a card.'),
						IsPrimaryCard: z
							.boolean()
							.optional()
							.describe(
								'Set to true, if this business card is also the primary business card for this entity.',
							),
						OrganizationKey: z
							.string()
							.nullable()
							.optional()
							.describe(
								'Used on the Business Card for a Contact to specify the Organization that the Contact is related to. Will always be null for an Organization business card.',
							),
						WebSites: z
							.array(z.string())
							.optional()
							.describe('The websites associated with this Business card.'),
						EmailAddresses: z
							.array(z.string())
							.optional()
							.describe(
								'The email addresses associated with this Business card.',
							),
						RoleOrTitle: z
							.string()
							.nullable()
							.optional()
							.describe(
								'The business role or title of the contact this Business Cards belongs to',
							),
						FacebookLink: z
							.string()
							.optional()
							.describe("The URL to the entity's Facebook profile"),
						LinkedInLink: z
							.string()
							.optional()
							.describe("The URL to the entity's LinkedIn profile"),
						TwitterLink: z
							.string()
							.optional()
							.describe("The URL to the entity's Twitter profile"),
						SkypeLink: z
							.string()
							.optional()
							.describe("The URL to the entity's Skype profile"),
						Addresses: z
							.array(
								z.strictObject({
									AddressLines: z
										.string()
										.max(200)
										.optional()
										.describe('Street Address'),
									City: z.string().max(100).optional().describe('City'),
									StateProvinceCounty: z
										.string()
										.max(100)
										.optional()
										.describe('State / Province / County'),
									ZipCode: z
										.string()
										.max(20)
										.optional()
										.describe('ZipCode / PostCode'),
									CountryCode: z
										.string()
										.optional()
										.describe('Two letter Country Code'),
									Label: z
										.enum(['Physical', 'Mailing', 'Legal', 'Home'])
										.optional()
										.describe('The tag to indicate the type of Address'),
									AddressKey: z
										.string()
										.optional()
										.describe(
											'The key of an existing address to update in place. Omit to add a new address; existing addresses not sent are removed.',
										),
								}),
							)
							.optional(),
						PhoneNumbers: z
							.array(
								z.strictObject({
									Number: z
										.string()
										.max(20)
										.optional()
										.describe('The phone number of the entity'),
									CountryCode: z
										.string()
										.optional()
										.describe('The phone number country code'),
									Label: z
										.enum(['Work', 'Mobile', 'Office', 'Fax', 'Home', 'Other'])
										.optional()
										.describe('The tag to indicate the type of phone number'),
									PhoneNumberKey: z
										.string()
										.optional()
										.describe(
											'The key of an existing phone number to update in place. Omit to add a new phone number; existing phone numbers not sent are removed.',
										),
								}),
							)
							.optional(),
					}),
				)
				.optional(),
			EntityDescription: z
				.strictObject({
					Text: z
						.string()
						.optional()
						.describe(
							'Free-form text that can be used to add more information about the Client Group',
						),
				})
				.optional(),
			AccountingDetail: z
				.strictObject({
					ContactPermaKey: z
						.string()
						.nullable()
						.optional()
						.describe(
							'A Karbon-generated key that is used to identify the Contact (if a person).',
						),
					OrganizationPermaKey: z
						.string()
						.nullable()
						.optional()
						.describe(
							'A Karbon-generated key that is used to identify the Contact (if a business or an organization).',
						),
					BirthDate: date
						.nullable()
						.optional()
						.describe('The day at which the contact (if a person) was born.'),
					DeathDate: date
						.nullable()
						.optional()
						.describe('The day at which the contact (if a person) died.'),
					Salutation: z
						.string()
						.nullable()
						.optional()
						.describe(
							'The title of the contact (if a person). Karbon lists Mr, Mrs, Ms, Miss, Dr, Prof, Rev.',
						),
					Sex: z
						.string()
						.nullable()
						.optional()
						.describe(
							'The gender of the contact (if a person). Karbon lists M, F.',
						),
					FinancialYearEndDay: z
						.number()
						.int()
						.nullable()
						.optional()
						.describe(
							'The day of month in which the fiscal year ends for the contact',
						),
					FinancialYearEndMonth: z
						.number()
						.int()
						.nullable()
						.optional()
						.describe(
							'The month in which the fiscal year ends for the contact. Note that this is a 0 index value, so January is 0 and December is 11',
						),
					IncorporationDate: date
						.nullable()
						.optional()
						.describe(
							'The date at which the contact (if a business or an organization) was incorporated.',
						),
					IncorporationState: z
						.string()
						.nullable()
						.optional()
						.describe(
							'The state in which the contact (if a business or an organization) was incorporated.',
						),
					LegalName: z
						.string()
						.nullable()
						.optional()
						.describe('The legal name of the contact'),
					LineOfBusiness: z
						.string()
						.nullable()
						.optional()
						.describe('The industry this contact is associated with.'),
					EntityType: z
						.enum([
							'Corporation',
							'Club or Society',
							'Estate or Trust',
							'Exempt Organization',
							'Partnership',
							'Private Foundation',
							'S Corporation',
							'Person',
							'Sole Proprietor',
							'Limited Liability',
							'Charitable Incorporated Organisation',
							'Company Limited by Guarantee',
							'Community Interest Company',
							'Limited Liability Partnership',
							'Local Authority',
							'Non Departmental Public Body',
							'Pension Scheme',
							'Royal Charter',
							'Unincorporated Association',
							'Other/None',
						])
						.nullable()
						.optional()
						.describe(
							'The entity type of the contact (if a business or an organization)',
						),
					TaxCountryCode: z
						.string()
						.nullable()
						.optional()
						.describe(
							'The code of the country where the contact pays their tax. Karbon lists US, AU, UK, NZ, CA, ZA, HK, FR, SG, IE, SE, FI, DK, NO, IN, CH.',
						),
					TradingName: z
						.string()
						.nullable()
						.optional()
						.describe(
							'The trading name of the contact (if a business or an organization)',
						),
					AnnualRevenue: z
						.number()
						.nullable()
						.optional()
						.describe('The total annual revenue generated by the contact'),
					BaseCurrency: z
						.string()
						.nullable()
						.optional()
						.describe(
							'The 3-letter code, denoting the currency of annual revenue',
						),
					GstBasis: z
						.string()
						.nullable()
						.optional()
						.describe(
							'The method of accounting for GST/BAS. Karbon lists Cash, Accruals, None, Close.',
						),
					GstPeriod: z
						.string()
						.nullable()
						.optional()
						.describe('The GST period'),
					IncomeTaxInstallmentPeriod: z
						.string()
						.nullable()
						.optional()
						.describe(
							'The income tax installment period. Karbon lists Monthly, Quarterly, Yearly.',
						),
					IsVATRegistered: z
						.boolean()
						.nullable()
						.optional()
						.describe(
							'Set to true if the business or organization is registered for VAT',
						),
					OrganizationValuation: z
						.number()
						.nullable()
						.optional()
						.describe('The present value of the company'),
					PaysTax: z
						.boolean()
						.nullable()
						.optional()
						.describe('Set to true, if the contact has to pay tax'),
					PrepareGST: z.boolean().nullable().optional(),
					ProvisionalTaxBasis: z.string().nullable().optional(),
					ProvisionalTaxRatio: z.string().nullable().optional(),
					RevenueModel: z
						.string()
						.nullable()
						.optional()
						.describe(
							'The revenue model of the business or organization. Karbon lists Advertising, Commission, E-Commerce, Fee for Service, Licensing, Markup, Production, Subscription.',
						),
					SalesTaxBasis: z
						.string()
						.nullable()
						.optional()
						.describe(
							'The tax method. Karbon lists Cash, Accruals, None, Close.',
						),
					SalesTaxPeriod: z
						.string()
						.nullable()
						.optional()
						.describe('The tax period'),
					Sells: z
						.string()
						.nullable()
						.optional()
						.describe(
							'The item that is primarily supplied by the company. Karbon lists Services, Products, Products and Services, Other.',
						),
					DateSignedEngagement: date.nullable().optional(),
					Bank: z
						.array(z.string())
						.optional()
						.describe('A user definable list of banks the client uses'),
					Payroll: z
						.array(z.string())
						.optional()
						.describe(
							'A user definable list of payroll services the client uses',
						),
					BillPay: z
						.array(z.string())
						.optional()
						.describe(
							'A user definable list of bill payment services the client uses',
						),
					Benefits: z
						.array(z.string())
						.optional()
						.describe(
							'A user definable list of benefits services the client uses',
						),
					Revenue: z
						.array(z.string())
						.optional()
						.describe(
							'A user definable list of revenue management services the client uses',
						),
					Expenses: z
						.array(z.string())
						.optional()
						.describe(
							'A user definable list of expense management services the client uses',
						),
					FileManagement: z
						.array(z.string())
						.optional()
						.describe(
							'A user definable list of file management services the client uses',
						),
					Accounting: z
						.array(z.string())
						.optional()
						.describe(
							'A user definable list of accounting tools and services the client uses',
						),
					RegistrationNumbers: z
						.array(
							z.strictObject({
								RegistrationNumber: z
									.string()
									.max(50)
									.describe('The registration number'),
								Type: z
									.string()
									.describe(
										'The type of registration. Karbon lists Australian Business Number (ABN), Australian Company Number (ACN), Tax File Number (TFN), Social Security Number (SSN), Tax ID, VAT Number, Company Registration Number, PAYE Reference Number, PAYE Accounts Office Reference, CT Reference, Unique Taxpayer Reference (UTR), NZ Business Number, GST Number, IRD Number, Business Number, Social Insurance Number (SIN), Registration Number, Income Tax Number, PAYE Number, DOL UIF Number, SDL Number, DOL Workman Compensation, Company Number, Business Registration Number, Charity Number, MPF provider, RCS, SIRET, UEN, RCT Reference, Companies Office Number, KUND ID, Organisation Number, Finnish Business ID, CVR Number, GST Identification Number (GSTIN), Permanent Account Number (PAN).',
									),
							}),
						)
						.optional()
						.describe('The registration numbers associated with the contact.'),
					LegalFirm: z
						.strictObject({
							Name: z
								.string()
								.optional()
								.describe(
									'The name of the legal firm that represents the client',
								),
							OrganizationKey: z
								.string()
								.nullable()
								.optional()
								.describe(
									'The Organization key of the Karbon organization client record',
								),
						})
						.nullable()
						.optional()
						.describe(
							'The legal firm(s) that represent the client, these can be strings or references to Karbon organizations',
						),
					TaxProvider: z
						.strictObject({
							Name: z
								.string()
								.optional()
								.describe('The name of the tax provider'),
							OrganizationKey: z
								.string()
								.nullable()
								.optional()
								.describe(
									'The optional Organization key of the Tax Provider client record in Karbon',
								),
						})
						.nullable()
						.optional()
						.describe(
							'The provider of tax services to the client, these can be strings or references to Karbon organizations',
						),
					Notes: z
						.array(
							z.strictObject({
								Body: z.string().describe('The free-form text in the note'),
								Type: z
									.string()
									.describe(
										'The section (within the accounting details) where the note resides. Karbon lists Basic, Tax, System, Owner, Officer.',
									),
							}),
						)
						.optional(),
					ContactKey: z.string().nullable().optional(),
					OrganizationKey: z.string().nullable().optional(),
				})
				.optional()
				.describe(
					'The details specific to the Accounting firm related to this entity',
				),
			ClientTeam: z
				.array(
					z.strictObject({
						MemberKey: z
							.string()
							.optional()
							.describe(
								'The unique key of the user or team assigned to the client team role',
							),
						MemberType: z
							.enum(['User', 'Team'])
							.optional()
							.describe(
								'The type of member assigned to the client team, can be either User or Team',
							),
						RoleType: z
							.enum([
								'ClientOwner',
								'ClientManager',
								'UserDefinedRole1',
								'UserDefinedRole2',
							])
							.nullable()
							.optional()
							.describe(
								'The specific role the user or team is assigned to, can be null if a member of the client team without a specific role',
							),
					}),
				)
				.optional()
				.describe('The Client Team associated with a contact or organization'),
		}),
	}),
	'contacts.update': z.strictObject({
		ContactKey: segment.describe('The Karbon-generated Contact key'),
		body: z
			.strictObject({
				FirstName: z
					.string()
					.optional()
					.describe('The first name of the Contact'),
				MiddleName: z
					.string()
					.optional()
					.describe('The middle name of the Contact'),
				LastName: z
					.string()
					.optional()
					.describe('The last name of the Contact'),
				PreferredName: z
					.string()
					.optional()
					.describe('The preferred name of the Contact'),
				Salutation: z
					.string()
					.optional()
					.describe('The title to address the Contact'),
				Suffix: z.string().optional().describe('The suffix of the Contact'),
			})
			.refine((v) => Object.keys(v).length > 0),
	}),
	'contacts.setRestrictionLevel': z.strictObject({
		ContactKey: segment.describe('The Karbon-generated Contact key'),
		body: z.strictObject({
			RestrictionLevel: z
				.enum(['Public', 'Private', 'Hidden'])
				.describe(
					'Public: anyone in the firm. Private: only the client team manages it, but its name and work stay visible to all. Hidden: only the client team sees it.',
				),
		}),
	}),
	'contacts.replace': z.strictObject({
		ContactKey: segment.describe('The Karbon-generated Contact key'),
		body: z.strictObject({
			FirstName: z
				.string()
				.nullable()
				.describe('The first name of the Contact'),
			MiddleName: z
				.string()
				.nullable()
				.optional()
				.describe('The middle name of the Contact'),
			LastName: z.string().nullable().describe('The last name of the Contact'),
			PreferredName: z
				.string()
				.nullable()
				.optional()
				.describe('The preferred name of the Contact'),
			Salutation: z
				.string()
				.nullable()
				.optional()
				.describe('The title to address the Contact'),
			Suffix: z
				.string()
				.nullable()
				.optional()
				.describe('The suffix of the Contact'),
			RestrictionLevel: z
				.enum(['Public', 'Private', 'Hidden'])
				.nullable()
				.optional()
				.describe(
					'The privacy level for this Contact. Public Contacts can be managed by anyone in the firm Private Contacts can only be managed by the Client Team. Basic details (name of the Contacts and the Work Items) related to such Contacts are visible to anyone in the firm. Hidden Contacts are only be visible to and managed by the Client Team. `Public` is always allowed.',
				),
			ClientOwner: z
				.string()
				.nullable()
				.optional()
				.describe(
					'The team member in your firm who looks after client relationship or is responsible for the vast majority of the work of the Contact. You can only use the UserKey or the email address of an existing team member.',
				),
			ClientManager: z
				.string()
				.nullable()
				.optional()
				.describe(
					'The team member in your firm who manages the work for Contact. You can only use the UserKey or the email address of an existing team member.',
				),
			ContactType: z
				.string()
				.nullable()
				.optional()
				.describe(
					'The Contact Type for this Contact. You can only use existing Contact Types, these are available from the TenantSettings endpoint.',
				),
			UserDefinedIdentifier: z
				.string()
				.nullable()
				.optional()
				.describe('A unique key that you can use to identify this Contact.'),
			BusinessCards: z
				.array(
					z.strictObject({
						BusinessCardKey: z
							.string()
							.nullable()
							.optional()
							.describe(
								'Needed to keep a card that is there. Without it Karbon may remove the card and the client requests tied to it.',
							),
						EntityType: z
							.enum(['Contact', 'Organization', 'ClientGroup'])
							.nullable()
							.optional()
							.describe('Needed with BusinessCardKey to keep a card.'),
						EntityKey: z
							.string()
							.nullable()
							.optional()
							.describe('Needed with BusinessCardKey to keep a card.'),
						IsPrimaryCard: z
							.boolean()
							.nullable()
							.optional()
							.describe(
								'Set to true, if this business card is also the primary business card for this entity.',
							),
						OrganizationKey: z
							.string()
							.nullable()
							.optional()
							.describe(
								'Used on the Business Card for a Contact to specify the Organization that the Contact is related to. Will always be null for an Organization business card.',
							),
						WebSites: z
							.array(z.string())
							.nullable()
							.optional()
							.describe('The websites associated with this Business card.'),
						EmailAddresses: z
							.array(z.string())
							.nullable()
							.optional()
							.describe(
								'The email addresses associated with this Business card.',
							),
						RoleOrTitle: z
							.string()
							.nullable()
							.optional()
							.describe(
								'The business role or title of the contact this Business Cards belongs to',
							),
						FacebookLink: z
							.string()
							.nullable()
							.optional()
							.describe("The URL to the entity's Facebook profile"),
						LinkedInLink: z
							.string()
							.nullable()
							.optional()
							.describe("The URL to the entity's LinkedIn profile"),
						TwitterLink: z
							.string()
							.nullable()
							.optional()
							.describe("The URL to the entity's Twitter profile"),
						SkypeLink: z
							.string()
							.nullable()
							.optional()
							.describe("The URL to the entity's Skype profile"),
						Addresses: z
							.array(
								z.strictObject({
									AddressLines: z
										.string()
										.max(200)
										.nullable()
										.optional()
										.describe('Street Address'),
									City: z
										.string()
										.max(100)
										.nullable()
										.optional()
										.describe('City'),
									StateProvinceCounty: z
										.string()
										.max(100)
										.nullable()
										.optional()
										.describe('State / Province / County'),
									ZipCode: z
										.string()
										.max(20)
										.nullable()
										.optional()
										.describe('ZipCode / PostCode'),
									CountryCode: z
										.string()
										.nullable()
										.optional()
										.describe('Two letter Country Code'),
									Label: z
										.enum(['Physical', 'Mailing', 'Legal', 'Home'])
										.nullable()
										.optional()
										.describe('The tag to indicate the type of Address'),
									AddressKey: z
										.string()
										.nullable()
										.optional()
										.describe(
											'The key of an existing address to update in place. Omit to add a new address; existing addresses not sent are removed.',
										),
								}),
							)
							.nullable()
							.optional(),
						PhoneNumbers: z
							.array(
								z.strictObject({
									Number: z
										.string()
										.max(20)
										.nullable()
										.optional()
										.describe('The phone number of the entity'),
									CountryCode: z
										.string()
										.nullable()
										.optional()
										.describe('The phone number country code'),
									Label: z
										.enum(['Work', 'Mobile', 'Office', 'Fax', 'Home', 'Other'])
										.nullable()
										.optional()
										.describe('The tag to indicate the type of phone number'),
									PhoneNumberKey: z
										.string()
										.nullable()
										.optional()
										.describe(
											'The key of an existing phone number to update in place. Omit to add a new phone number; existing phone numbers not sent are removed.',
										),
								}),
							)
							.nullable()
							.optional(),
					}),
				)
				.nullable()
				.optional(),
			EntityDescription: z
				.strictObject({
					Text: z
						.string()
						.nullable()
						.optional()
						.describe(
							'Free-form text that can be used to add more information about the Client Group',
						),
				})
				.nullable()
				.optional(),
			AccountingDetail: z
				.strictObject({
					ContactPermaKey: z
						.string()
						.nullable()
						.optional()
						.describe(
							'A Karbon-generated key that is used to identify the Contact (if a person).',
						),
					OrganizationPermaKey: z
						.string()
						.nullable()
						.optional()
						.describe(
							'A Karbon-generated key that is used to identify the Contact (if a business or an organization).',
						),
					BirthDate: date
						.nullable()
						.optional()
						.describe('The day at which the contact (if a person) was born.'),
					DeathDate: date
						.nullable()
						.optional()
						.describe('The day at which the contact (if a person) died.'),
					Salutation: z
						.string()
						.nullable()
						.optional()
						.describe(
							'The title of the contact (if a person). Karbon lists Mr, Mrs, Ms, Miss, Dr, Prof, Rev.',
						),
					Sex: z
						.string()
						.nullable()
						.optional()
						.describe(
							'The gender of the contact (if a person). Karbon lists M, F.',
						),
					FinancialYearEndDay: z
						.number()
						.int()
						.nullable()
						.optional()
						.describe(
							'The day of month in which the fiscal year ends for the contact',
						),
					FinancialYearEndMonth: z
						.number()
						.int()
						.nullable()
						.optional()
						.describe(
							'The month in which the fiscal year ends for the contact. Note that this is a 0 index value, so January is 0 and December is 11',
						),
					IncorporationDate: date
						.nullable()
						.optional()
						.describe(
							'The date at which the contact (if a business or an organization) was incorporated.',
						),
					IncorporationState: z
						.string()
						.nullable()
						.optional()
						.describe(
							'The state in which the contact (if a business or an organization) was incorporated.',
						),
					LegalName: z
						.string()
						.nullable()
						.optional()
						.describe('The legal name of the contact'),
					LineOfBusiness: z
						.string()
						.nullable()
						.optional()
						.describe('The industry this contact is associated with.'),
					EntityType: z
						.enum([
							'Corporation',
							'Club or Society',
							'Estate or Trust',
							'Exempt Organization',
							'Partnership',
							'Private Foundation',
							'S Corporation',
							'Person',
							'Sole Proprietor',
							'Limited Liability',
							'Charitable Incorporated Organisation',
							'Company Limited by Guarantee',
							'Community Interest Company',
							'Limited Liability Partnership',
							'Local Authority',
							'Non Departmental Public Body',
							'Pension Scheme',
							'Royal Charter',
							'Unincorporated Association',
							'Other/None',
						])
						.nullable()
						.optional()
						.describe(
							'The entity type of the contact (if a business or an organization)',
						),
					TaxCountryCode: z
						.string()
						.nullable()
						.optional()
						.describe(
							'The code of the country where the contact pays their tax. Karbon lists US, AU, UK, NZ, CA, ZA, HK, FR, SG, IE, SE, FI, DK, NO, IN, CH.',
						),
					TradingName: z
						.string()
						.nullable()
						.optional()
						.describe(
							'The trading name of the contact (if a business or an organization)',
						),
					AnnualRevenue: z
						.number()
						.nullable()
						.optional()
						.describe('The total annual revenue generated by the contact'),
					BaseCurrency: z
						.string()
						.nullable()
						.optional()
						.describe(
							'The 3-letter code, denoting the currency of annual revenue',
						),
					GstBasis: z
						.string()
						.nullable()
						.optional()
						.describe(
							'The method of accounting for GST/BAS. Karbon lists Cash, Accruals, None, Close.',
						),
					GstPeriod: z
						.string()
						.nullable()
						.optional()
						.describe('The GST period'),
					IncomeTaxInstallmentPeriod: z
						.string()
						.nullable()
						.optional()
						.describe(
							'The income tax installment period. Karbon lists Monthly, Quarterly, Yearly.',
						),
					IsVATRegistered: z
						.boolean()
						.nullable()
						.optional()
						.describe(
							'Set to true if the business or organization is registered for VAT',
						),
					OrganizationValuation: z
						.number()
						.nullable()
						.optional()
						.describe('The present value of the company'),
					PaysTax: z
						.boolean()
						.nullable()
						.optional()
						.describe('Set to true, if the contact has to pay tax'),
					PrepareGST: z.boolean().nullable().optional(),
					ProvisionalTaxBasis: z.string().nullable().optional(),
					ProvisionalTaxRatio: z.string().nullable().optional(),
					RevenueModel: z
						.string()
						.nullable()
						.optional()
						.describe(
							'The revenue model of the business or organization. Karbon lists Advertising, Commission, E-Commerce, Fee for Service, Licensing, Markup, Production, Subscription.',
						),
					SalesTaxBasis: z
						.string()
						.nullable()
						.optional()
						.describe(
							'The tax method. Karbon lists Cash, Accruals, None, Close.',
						),
					SalesTaxPeriod: z
						.string()
						.nullable()
						.optional()
						.describe('The tax period'),
					Sells: z
						.string()
						.nullable()
						.optional()
						.describe(
							'The item that is primarily supplied by the company. Karbon lists Services, Products, Products and Services, Other.',
						),
					DateSignedEngagement: date.nullable().optional(),
					Bank: z
						.array(z.string())
						.nullable()
						.optional()
						.describe('A user definable list of banks the client uses'),
					Payroll: z
						.array(z.string())
						.nullable()
						.optional()
						.describe(
							'A user definable list of payroll services the client uses',
						),
					BillPay: z
						.array(z.string())
						.nullable()
						.optional()
						.describe(
							'A user definable list of bill payment services the client uses',
						),
					Benefits: z
						.array(z.string())
						.nullable()
						.optional()
						.describe(
							'A user definable list of benefits services the client uses',
						),
					Revenue: z
						.array(z.string())
						.nullable()
						.optional()
						.describe(
							'A user definable list of revenue management services the client uses',
						),
					Expenses: z
						.array(z.string())
						.nullable()
						.optional()
						.describe(
							'A user definable list of expense management services the client uses',
						),
					FileManagement: z
						.array(z.string())
						.nullable()
						.optional()
						.describe(
							'A user definable list of file management services the client uses',
						),
					Accounting: z
						.array(z.string())
						.nullable()
						.optional()
						.describe(
							'A user definable list of accounting tools and services the client uses',
						),
					RegistrationNumbers: z
						.array(
							z.strictObject({
								RegistrationNumber: z
									.string()
									.max(50)
									.nullable()
									.describe('The registration number'),
								Type: z
									.string()
									.nullable()
									.describe(
										'The type of registration. Karbon lists Australian Business Number (ABN), Australian Company Number (ACN), Tax File Number (TFN), Social Security Number (SSN), Tax ID, VAT Number, Company Registration Number, PAYE Reference Number, PAYE Accounts Office Reference, CT Reference, Unique Taxpayer Reference (UTR), NZ Business Number, GST Number, IRD Number, Business Number, Social Insurance Number (SIN), Registration Number, Income Tax Number, PAYE Number, DOL UIF Number, SDL Number, DOL Workman Compensation, Company Number, Business Registration Number, Charity Number, MPF provider, RCS, SIRET, UEN, RCT Reference, Companies Office Number, KUND ID, Organisation Number, Finnish Business ID, CVR Number, GST Identification Number (GSTIN), Permanent Account Number (PAN).',
									),
							}),
						)
						.nullable()
						.optional()
						.describe('The registration numbers associated with the contact.'),
					LegalFirm: z
						.strictObject({
							Name: z
								.string()
								.nullable()
								.optional()
								.describe(
									'The name of the legal firm that represents the client',
								),
							OrganizationKey: z
								.string()
								.nullable()
								.optional()
								.describe(
									'The Organization key of the Karbon organization client record',
								),
						})
						.nullable()
						.optional()
						.describe(
							'The legal firm(s) that represent the client, these can be strings or references to Karbon organizations',
						),
					TaxProvider: z
						.strictObject({
							Name: z
								.string()
								.nullable()
								.optional()
								.describe('The name of the tax provider'),
							OrganizationKey: z
								.string()
								.nullable()
								.optional()
								.describe(
									'The optional Organization key of the Tax Provider client record in Karbon',
								),
						})
						.nullable()
						.optional()
						.describe(
							'The provider of tax services to the client, these can be strings or references to Karbon organizations',
						),
					Notes: z
						.array(
							z.strictObject({
								Body: z
									.string()
									.nullable()
									.describe('The free-form text in the note'),
								Type: z
									.string()
									.nullable()
									.describe(
										'The section (within the accounting details) where the note resides. Karbon lists Basic, Tax, System, Owner, Officer.',
									),
							}),
						)
						.nullable()
						.optional(),
					ContactKey: z.string().nullable().optional(),
					OrganizationKey: z.string().nullable().optional(),
				})
				.nullable()
				.optional()
				.describe(
					'The details specific to the Accounting firm related to this entity',
				),
			ClientTeam: z
				.array(
					z.strictObject({
						MemberKey: z
							.string()
							.nullable()
							.optional()
							.describe(
								'The unique key of the user or team assigned to the client team role',
							),
						MemberType: z
							.enum(['User', 'Team'])
							.nullable()
							.optional()
							.describe(
								'The type of member assigned to the client team, can be either User or Team',
							),
						RoleType: z
							.enum([
								'ClientOwner',
								'ClientManager',
								'UserDefinedRole1',
								'UserDefinedRole2',
							])
							.nullable()
							.optional()
							.describe(
								'The specific role the user or team is assigned to, can be null if a member of the client team without a specific role',
							),
					}),
				)
				.nullable()
				.optional()
				.describe('The Client Team associated with a contact or organization'),
			'@odata.context': fromRead,
			'@odata.type': fromRead,
			ContactKey: fromRead,
			AvatarUrl: fromRead,
			LastModifiedDateTime: fromRead,
			ClientAccess: fromRead,
		}),
	}),
	'organizations.create': z.strictObject({
		body: z.strictObject({
			FullName: z.string().describe('The full name of the Organization'),
			ClientOwner: z
				.string()
				.optional()
				.describe(
					'The team member in your firm who looks after client relationship or is responsible for the vast majority of the work of the clients in this Organization. You can only use the UserKey or the email address of an existing team member.',
				),
			ClientManager: z
				.string()
				.optional()
				.describe(
					'The team member in your firm who manages the work for the clients in this Organization. You can only use the UserKey or the email address of an existing team member.',
				),
			ContactType: z
				.string()
				.optional()
				.describe(
					'The Contact Type for this Organization. You can only use existing Contact Type.',
				),
			UserDefinedIdentifier: z
				.string()
				.optional()
				.describe(
					'A unique key that you can use to identify this Organization.',
				),
			BusinessCards: z
				.array(
					z.strictObject({
						BusinessCardKey: z
							.string()
							.optional()
							.describe(
								'A Karbon-generated unique identifier for the Business Card',
							),
						EntityType: z
							.enum(['Contact', 'Organization', 'ClientGroup'])
							.optional()
							.describe('The type of entity this Business Card belongs to.'),
						EntityKey: z
							.string()
							.optional()
							.describe(
								'A Karbon-generated key to indicate the entity (Contact, Organization, or ClientGroup) this Business Card belongs to.',
							),
						IsPrimaryCard: z
							.boolean()
							.optional()
							.describe(
								'Set to true, if this business card is also the primary business card for this entity.',
							),
						OrganizationKey: z
							.string()
							.nullable()
							.optional()
							.describe(
								'Used on the Business Card for a Contact to specify the Organization that the Contact is related to. Will always be null for an Organization business card.',
							),
						WebSites: z
							.array(z.string())
							.optional()
							.describe('The websites associated with this Business card.'),
						EmailAddresses: z
							.array(z.string())
							.optional()
							.describe(
								'The email addresses associated with this Business card.',
							),
						RoleOrTitle: z
							.string()
							.nullable()
							.optional()
							.describe(
								'The business role or title of the contact this Business Cards belongs to',
							),
						FacebookLink: z
							.string()
							.optional()
							.describe("The URL to the entity's Facebook profile"),
						LinkedInLink: z
							.string()
							.optional()
							.describe("The URL to the entity's LinkedIn profile"),
						TwitterLink: z
							.string()
							.optional()
							.describe("The URL to the entity's Twitter profile"),
						SkypeLink: z
							.string()
							.optional()
							.describe("The URL to the entity's Skype profile"),
						Addresses: z
							.array(
								z.strictObject({
									AddressLines: z
										.string()
										.max(200)
										.optional()
										.describe('Street Address'),
									City: z.string().max(100).optional().describe('City'),
									StateProvinceCounty: z
										.string()
										.max(100)
										.optional()
										.describe('State / Province / County'),
									ZipCode: z
										.string()
										.max(20)
										.optional()
										.describe('ZipCode / PostCode'),
									CountryCode: z
										.string()
										.optional()
										.describe('Two letter Country Code'),
									Label: z
										.enum(['Physical', 'Mailing', 'Legal', 'Home'])
										.optional()
										.describe('The tag to indicate the type of Address'),
									AddressKey: z
										.string()
										.optional()
										.describe(
											'The key of an existing address to update in place. Omit to add a new address; existing addresses not sent are removed.',
										),
								}),
							)
							.optional(),
						PhoneNumbers: z
							.array(
								z.strictObject({
									Number: z
										.string()
										.max(20)
										.optional()
										.describe('The phone number of the entity'),
									CountryCode: z
										.string()
										.optional()
										.describe('The phone number country code'),
									Label: z
										.enum(['Work', 'Mobile', 'Office', 'Fax', 'Home', 'Other'])
										.optional()
										.describe('The tag to indicate the type of phone number'),
									PhoneNumberKey: z
										.string()
										.optional()
										.describe(
											'The key of an existing phone number to update in place. Omit to add a new phone number; existing phone numbers not sent are removed.',
										),
								}),
							)
							.optional(),
					}),
				)
				.optional(),
			EntityDescription: z
				.strictObject({
					Text: z
						.string()
						.optional()
						.describe(
							'Free-form text that can be used to add more information about the Organization',
						),
				})
				.optional(),
			AccountingDetail: z
				.strictObject({
					ContactPermaKey: z
						.string()
						.nullable()
						.optional()
						.describe(
							'A Karbon-generated key that is used to identify the Contact (if a person).',
						),
					OrganizationPermaKey: z
						.string()
						.nullable()
						.optional()
						.describe(
							'A Karbon-generated key that is used to identify the Contact (if a business or an organization).',
						),
					BirthDate: date
						.nullable()
						.optional()
						.describe('The day at which the contact (if a person) was born.'),
					DeathDate: date
						.nullable()
						.optional()
						.describe('The day at which the contact (if a person) died.'),
					Salutation: z
						.string()
						.nullable()
						.optional()
						.describe(
							'The title of the contact (if a person). Karbon lists Mr, Mrs, Ms, Miss, Dr, Prof, Rev.',
						),
					Sex: z
						.string()
						.nullable()
						.optional()
						.describe(
							'The gender of the contact (if a person). Karbon lists M, F.',
						),
					FinancialYearEndDay: z
						.number()
						.int()
						.nullable()
						.optional()
						.describe(
							'The day of month in which the fiscal year ends for the contact',
						),
					FinancialYearEndMonth: z
						.number()
						.int()
						.nullable()
						.optional()
						.describe(
							'The month in which the fiscal year ends for the contact. Note that this is a 0 index value, so January is 0 and December is 11',
						),
					IncorporationDate: date
						.nullable()
						.optional()
						.describe(
							'The date at which the contact (if a business or an organization) was incorporated.',
						),
					IncorporationState: z
						.string()
						.nullable()
						.optional()
						.describe(
							'The state in which the contact (if a business or an organization) was incorporated.',
						),
					LegalName: z
						.string()
						.nullable()
						.optional()
						.describe('The legal name of the contact'),
					LineOfBusiness: z
						.string()
						.nullable()
						.optional()
						.describe('The industry this contact is associated with.'),
					EntityType: z
						.enum([
							'Corporation',
							'Club or Society',
							'Estate or Trust',
							'Exempt Organization',
							'Partnership',
							'Private Foundation',
							'S Corporation',
							'Person',
							'Sole Proprietor',
							'Limited Liability',
							'Charitable Incorporated Organisation',
							'Company Limited by Guarantee',
							'Community Interest Company',
							'Limited Liability Partnership',
							'Local Authority',
							'Non Departmental Public Body',
							'Pension Scheme',
							'Royal Charter',
							'Unincorporated Association',
							'Other/None',
						])
						.nullable()
						.optional()
						.describe(
							'The entity type of the contact (if a business or an organization)',
						),
					TaxCountryCode: z
						.string()
						.nullable()
						.optional()
						.describe(
							'The code of the country where the contact pays their tax. Karbon lists US, AU, UK, NZ, CA, ZA, HK, FR, SG, IE, SE, FI, DK, NO, IN, CH.',
						),
					TradingName: z
						.string()
						.nullable()
						.optional()
						.describe(
							'The trading name of the contact (if a business or an organization)',
						),
					AnnualRevenue: z
						.number()
						.nullable()
						.optional()
						.describe('The total annual revenue generated by the contact'),
					BaseCurrency: z
						.string()
						.nullable()
						.optional()
						.describe(
							'The 3-letter code, denoting the currency of annual revenue',
						),
					GstBasis: z
						.string()
						.nullable()
						.optional()
						.describe(
							'The method of accounting for GST/BAS. Karbon lists Cash, Accruals, None, Close.',
						),
					GstPeriod: z
						.string()
						.nullable()
						.optional()
						.describe('The GST period'),
					IncomeTaxInstallmentPeriod: z
						.string()
						.nullable()
						.optional()
						.describe(
							'The income tax installment period. Karbon lists Monthly, Quarterly, Yearly.',
						),
					IsVATRegistered: z
						.boolean()
						.nullable()
						.optional()
						.describe(
							'Set to true if the business or organization is registered for VAT',
						),
					OrganizationValuation: z
						.number()
						.nullable()
						.optional()
						.describe('The present value of the company'),
					PaysTax: z
						.boolean()
						.nullable()
						.optional()
						.describe('Set to true, if the contact has to pay tax'),
					PrepareGST: z.boolean().nullable().optional(),
					ProvisionalTaxBasis: z.string().nullable().optional(),
					ProvisionalTaxRatio: z.string().nullable().optional(),
					RevenueModel: z
						.string()
						.nullable()
						.optional()
						.describe(
							'The revenue model of the business or organization. Karbon lists Advertising, Commission, E-Commerce, Fee for Service, Licensing, Markup, Production, Subscription.',
						),
					SalesTaxBasis: z
						.string()
						.nullable()
						.optional()
						.describe(
							'The tax method. Karbon lists Cash, Accruals, None, Close.',
						),
					SalesTaxPeriod: z
						.string()
						.nullable()
						.optional()
						.describe('The tax period'),
					Sells: z
						.string()
						.nullable()
						.optional()
						.describe(
							'The item that is primarily supplied by the company. Karbon lists Services, Products, Products and Services, Other.',
						),
					DateSignedEngagement: date.nullable().optional(),
					Bank: z
						.array(z.string())
						.optional()
						.describe('A user definable list of banks the client uses'),
					Payroll: z
						.array(z.string())
						.optional()
						.describe(
							'A user definable list of payroll services the client uses',
						),
					BillPay: z
						.array(z.string())
						.optional()
						.describe(
							'A user definable list of bill payment services the client uses',
						),
					Benefits: z
						.array(z.string())
						.optional()
						.describe(
							'A user definable list of benefits services the client uses',
						),
					Revenue: z
						.array(z.string())
						.optional()
						.describe(
							'A user definable list of revenue management services the client uses',
						),
					Expenses: z
						.array(z.string())
						.optional()
						.describe(
							'A user definable list of expense management services the client uses',
						),
					FileManagement: z
						.array(z.string())
						.optional()
						.describe(
							'A user definable list of file management services the client uses',
						),
					Accounting: z
						.array(z.string())
						.optional()
						.describe(
							'A user definable list of accounting tools and services the client uses',
						),
					RegistrationNumbers: z
						.array(
							z.strictObject({
								RegistrationNumber: z
									.string()
									.max(50)
									.describe('The registration number'),
								Type: z
									.string()
									.describe(
										'The type of registration. Karbon lists Australian Business Number (ABN), Australian Company Number (ACN), Tax File Number (TFN), Social Security Number (SSN), Tax ID, VAT Number, Company Registration Number, PAYE Reference Number, PAYE Accounts Office Reference, CT Reference, Unique Taxpayer Reference (UTR), NZ Business Number, GST Number, IRD Number, Business Number, Social Insurance Number (SIN), Registration Number, Income Tax Number, PAYE Number, DOL UIF Number, SDL Number, DOL Workman Compensation, Company Number, Business Registration Number, Charity Number, MPF provider, RCS, SIRET, UEN, RCT Reference, Companies Office Number, KUND ID, Organisation Number, Finnish Business ID, CVR Number, GST Identification Number (GSTIN), Permanent Account Number (PAN).',
									),
							}),
						)
						.optional()
						.describe('The registration numbers associated with the contact.'),
					LegalFirm: z
						.strictObject({
							Name: z
								.string()
								.optional()
								.describe(
									'The name of the legal firm that represents the client',
								),
							OrganizationKey: z
								.string()
								.nullable()
								.optional()
								.describe(
									'The Organization key of the Karbon organization client record',
								),
						})
						.nullable()
						.optional()
						.describe(
							'The legal firm(s) that represent the client, these can be strings or references to Karbon organizations',
						),
					TaxProvider: z
						.strictObject({
							Name: z
								.string()
								.optional()
								.describe('The name of the tax provider'),
							OrganizationKey: z
								.string()
								.nullable()
								.optional()
								.describe(
									'The optional Organization key of the Tax Provider client record in Karbon',
								),
						})
						.nullable()
						.optional()
						.describe(
							'The provider of tax services to the client, these can be strings or references to Karbon organizations',
						),
					Notes: z
						.array(
							z.strictObject({
								Body: z.string().describe('The free-form text in the note'),
								Type: z
									.string()
									.describe(
										'The section (within the accounting details) where the note resides. Karbon lists Basic, Tax, System, Owner, Officer.',
									),
							}),
						)
						.optional(),
					ContactKey: z.string().nullable().optional(),
					OrganizationKey: z.string().nullable().optional(),
				})
				.optional()
				.describe(
					'The details specific to the Accounting firm related to this entity',
				),
			ClientTeam: z
				.array(
					z.strictObject({
						MemberKey: z
							.string()
							.optional()
							.describe(
								'The unique key of the user or team assigned to the client team role',
							),
						MemberType: z
							.enum(['User', 'Team'])
							.optional()
							.describe(
								'The type of member assigned to the client team, can be either User or Team',
							),
						RoleType: z
							.enum([
								'ClientOwner',
								'ClientManager',
								'UserDefinedRole1',
								'UserDefinedRole2',
							])
							.nullable()
							.optional()
							.describe(
								'The specific role the user or team is assigned to, can be null if a member of the client team without a specific role',
							),
					}),
				)
				.optional()
				.describe('The Client Team associated with a contact or organization'),
		}),
	}),
	'organizations.createRestricted': z.strictObject({
		body: z.strictObject({
			FullName: z.string().describe('The full name of the Organization'),
			ClientOwner: z
				.string()
				.optional()
				.describe(
					'The team member in your firm who looks after client relationship or is responsible for the vast majority of the work of the clients in this Organization. You can only use the UserKey or the email address of an existing team member.',
				),
			ClientManager: z
				.string()
				.optional()
				.describe(
					'The team member in your firm who manages the work for the clients in this Organization. You can only use the UserKey or the email address of an existing team member.',
				),
			ContactType: z
				.string()
				.optional()
				.describe(
					'The Contact Type for this Organization. You can only use existing Contact Type.',
				),
			UserDefinedIdentifier: z
				.string()
				.optional()
				.describe(
					'A unique key that you can use to identify this Organization.',
				),
			RestrictionLevel: z
				.enum(['Public', 'Private', 'Hidden'])
				.optional()
				.describe(
					'The privacy level for this Organization. Public Organization can be managed by anyone in the firm Private Organization can only be managed by the Client Team. Basic details (name of the Organization and the Work Items) related to such Organization are visible to anyone in the firm. Hidden Organization are only be visible to and managed by the Client Team. `Public` is always allowed.',
				),
			BusinessCards: z
				.array(
					z.strictObject({
						BusinessCardKey: z
							.string()
							.optional()
							.describe(
								'A Karbon-generated unique identifier for the Business Card',
							),
						EntityType: z
							.enum(['Contact', 'Organization', 'ClientGroup'])
							.optional()
							.describe('The type of entity this Business Card belongs to.'),
						EntityKey: z
							.string()
							.optional()
							.describe(
								'A Karbon-generated key to indicate the entity (Contact, Organization, or ClientGroup) this Business Card belongs to.',
							),
						IsPrimaryCard: z
							.boolean()
							.optional()
							.describe(
								'Set to true, if this business card is also the primary business card for this entity.',
							),
						OrganizationKey: z
							.string()
							.nullable()
							.optional()
							.describe(
								'Used on the Business Card for a Contact to specify the Organization that the Contact is related to. Will always be null for an Organization business card.',
							),
						WebSites: z
							.array(z.string())
							.optional()
							.describe('The websites associated with this Business card.'),
						EmailAddresses: z
							.array(z.string())
							.optional()
							.describe(
								'The email addresses associated with this Business card.',
							),
						RoleOrTitle: z
							.string()
							.nullable()
							.optional()
							.describe(
								'The business role or title of the contact this Business Cards belongs to',
							),
						FacebookLink: z
							.string()
							.optional()
							.describe("The URL to the entity's Facebook profile"),
						LinkedInLink: z
							.string()
							.optional()
							.describe("The URL to the entity's LinkedIn profile"),
						TwitterLink: z
							.string()
							.optional()
							.describe("The URL to the entity's Twitter profile"),
						SkypeLink: z
							.string()
							.optional()
							.describe("The URL to the entity's Skype profile"),
						Addresses: z
							.array(
								z.strictObject({
									AddressLines: z
										.string()
										.max(200)
										.optional()
										.describe('Street Address'),
									City: z.string().max(100).optional().describe('City'),
									StateProvinceCounty: z
										.string()
										.max(100)
										.optional()
										.describe('State / Province / County'),
									ZipCode: z
										.string()
										.max(20)
										.optional()
										.describe('ZipCode / PostCode'),
									CountryCode: z
										.string()
										.optional()
										.describe('Two letter Country Code'),
									Label: z
										.enum(['Physical', 'Mailing', 'Legal', 'Home'])
										.optional()
										.describe('The tag to indicate the type of Address'),
									AddressKey: z
										.string()
										.optional()
										.describe(
											'The key of an existing address to update in place. Omit to add a new address; existing addresses not sent are removed.',
										),
								}),
							)
							.optional(),
						PhoneNumbers: z
							.array(
								z.strictObject({
									Number: z
										.string()
										.max(20)
										.optional()
										.describe('The phone number of the entity'),
									CountryCode: z
										.string()
										.optional()
										.describe('The phone number country code'),
									Label: z
										.enum(['Work', 'Mobile', 'Office', 'Fax', 'Home', 'Other'])
										.optional()
										.describe('The tag to indicate the type of phone number'),
									PhoneNumberKey: z
										.string()
										.optional()
										.describe(
											'The key of an existing phone number to update in place. Omit to add a new phone number; existing phone numbers not sent are removed.',
										),
								}),
							)
							.optional(),
					}),
				)
				.optional(),
			EntityDescription: z
				.strictObject({
					Text: z
						.string()
						.optional()
						.describe(
							'Free-form text that can be used to add more information about the Organization',
						),
				})
				.optional(),
			AccountingDetail: z
				.strictObject({
					ContactPermaKey: z
						.string()
						.nullable()
						.optional()
						.describe(
							'A Karbon-generated key that is used to identify the Contact (if a person).',
						),
					OrganizationPermaKey: z
						.string()
						.nullable()
						.optional()
						.describe(
							'A Karbon-generated key that is used to identify the Contact (if a business or an organization).',
						),
					BirthDate: date
						.nullable()
						.optional()
						.describe('The day at which the contact (if a person) was born.'),
					DeathDate: date
						.nullable()
						.optional()
						.describe('The day at which the contact (if a person) died.'),
					Salutation: z
						.string()
						.nullable()
						.optional()
						.describe(
							'The title of the contact (if a person). Karbon lists Mr, Mrs, Ms, Miss, Dr, Prof, Rev.',
						),
					Sex: z
						.string()
						.nullable()
						.optional()
						.describe(
							'The gender of the contact (if a person). Karbon lists M, F.',
						),
					FinancialYearEndDay: z
						.number()
						.int()
						.nullable()
						.optional()
						.describe(
							'The day of month in which the fiscal year ends for the contact',
						),
					FinancialYearEndMonth: z
						.number()
						.int()
						.nullable()
						.optional()
						.describe(
							'The month in which the fiscal year ends for the contact. Note that this is a 0 index value, so January is 0 and December is 11',
						),
					IncorporationDate: date
						.nullable()
						.optional()
						.describe(
							'The date at which the contact (if a business or an organization) was incorporated.',
						),
					IncorporationState: z
						.string()
						.nullable()
						.optional()
						.describe(
							'The state in which the contact (if a business or an organization) was incorporated.',
						),
					LegalName: z
						.string()
						.nullable()
						.optional()
						.describe('The legal name of the contact'),
					LineOfBusiness: z
						.string()
						.nullable()
						.optional()
						.describe('The industry this contact is associated with.'),
					EntityType: z
						.enum([
							'Corporation',
							'Club or Society',
							'Estate or Trust',
							'Exempt Organization',
							'Partnership',
							'Private Foundation',
							'S Corporation',
							'Person',
							'Sole Proprietor',
							'Limited Liability',
							'Charitable Incorporated Organisation',
							'Company Limited by Guarantee',
							'Community Interest Company',
							'Limited Liability Partnership',
							'Local Authority',
							'Non Departmental Public Body',
							'Pension Scheme',
							'Royal Charter',
							'Unincorporated Association',
							'Other/None',
						])
						.nullable()
						.optional()
						.describe(
							'The entity type of the contact (if a business or an organization)',
						),
					TaxCountryCode: z
						.string()
						.nullable()
						.optional()
						.describe(
							'The code of the country where the contact pays their tax. Karbon lists US, AU, UK, NZ, CA, ZA, HK, FR, SG, IE, SE, FI, DK, NO, IN, CH.',
						),
					TradingName: z
						.string()
						.nullable()
						.optional()
						.describe(
							'The trading name of the contact (if a business or an organization)',
						),
					AnnualRevenue: z
						.number()
						.nullable()
						.optional()
						.describe('The total annual revenue generated by the contact'),
					BaseCurrency: z
						.string()
						.nullable()
						.optional()
						.describe(
							'The 3-letter code, denoting the currency of annual revenue',
						),
					GstBasis: z
						.string()
						.nullable()
						.optional()
						.describe(
							'The method of accounting for GST/BAS. Karbon lists Cash, Accruals, None, Close.',
						),
					GstPeriod: z
						.string()
						.nullable()
						.optional()
						.describe('The GST period'),
					IncomeTaxInstallmentPeriod: z
						.string()
						.nullable()
						.optional()
						.describe(
							'The income tax installment period. Karbon lists Monthly, Quarterly, Yearly.',
						),
					IsVATRegistered: z
						.boolean()
						.nullable()
						.optional()
						.describe(
							'Set to true if the business or organization is registered for VAT',
						),
					OrganizationValuation: z
						.number()
						.nullable()
						.optional()
						.describe('The present value of the company'),
					PaysTax: z
						.boolean()
						.nullable()
						.optional()
						.describe('Set to true, if the contact has to pay tax'),
					PrepareGST: z.boolean().nullable().optional(),
					ProvisionalTaxBasis: z.string().nullable().optional(),
					ProvisionalTaxRatio: z.string().nullable().optional(),
					RevenueModel: z
						.string()
						.nullable()
						.optional()
						.describe(
							'The revenue model of the business or organization. Karbon lists Advertising, Commission, E-Commerce, Fee for Service, Licensing, Markup, Production, Subscription.',
						),
					SalesTaxBasis: z
						.string()
						.nullable()
						.optional()
						.describe(
							'The tax method. Karbon lists Cash, Accruals, None, Close.',
						),
					SalesTaxPeriod: z
						.string()
						.nullable()
						.optional()
						.describe('The tax period'),
					Sells: z
						.string()
						.nullable()
						.optional()
						.describe(
							'The item that is primarily supplied by the company. Karbon lists Services, Products, Products and Services, Other.',
						),
					DateSignedEngagement: date.nullable().optional(),
					Bank: z
						.array(z.string())
						.optional()
						.describe('A user definable list of banks the client uses'),
					Payroll: z
						.array(z.string())
						.optional()
						.describe(
							'A user definable list of payroll services the client uses',
						),
					BillPay: z
						.array(z.string())
						.optional()
						.describe(
							'A user definable list of bill payment services the client uses',
						),
					Benefits: z
						.array(z.string())
						.optional()
						.describe(
							'A user definable list of benefits services the client uses',
						),
					Revenue: z
						.array(z.string())
						.optional()
						.describe(
							'A user definable list of revenue management services the client uses',
						),
					Expenses: z
						.array(z.string())
						.optional()
						.describe(
							'A user definable list of expense management services the client uses',
						),
					FileManagement: z
						.array(z.string())
						.optional()
						.describe(
							'A user definable list of file management services the client uses',
						),
					Accounting: z
						.array(z.string())
						.optional()
						.describe(
							'A user definable list of accounting tools and services the client uses',
						),
					RegistrationNumbers: z
						.array(
							z.strictObject({
								RegistrationNumber: z
									.string()
									.max(50)
									.describe('The registration number'),
								Type: z
									.string()
									.describe(
										'The type of registration. Karbon lists Australian Business Number (ABN), Australian Company Number (ACN), Tax File Number (TFN), Social Security Number (SSN), Tax ID, VAT Number, Company Registration Number, PAYE Reference Number, PAYE Accounts Office Reference, CT Reference, Unique Taxpayer Reference (UTR), NZ Business Number, GST Number, IRD Number, Business Number, Social Insurance Number (SIN), Registration Number, Income Tax Number, PAYE Number, DOL UIF Number, SDL Number, DOL Workman Compensation, Company Number, Business Registration Number, Charity Number, MPF provider, RCS, SIRET, UEN, RCT Reference, Companies Office Number, KUND ID, Organisation Number, Finnish Business ID, CVR Number, GST Identification Number (GSTIN), Permanent Account Number (PAN).',
									),
							}),
						)
						.optional()
						.describe('The registration numbers associated with the contact.'),
					LegalFirm: z
						.strictObject({
							Name: z
								.string()
								.optional()
								.describe(
									'The name of the legal firm that represents the client',
								),
							OrganizationKey: z
								.string()
								.nullable()
								.optional()
								.describe(
									'The Organization key of the Karbon organization client record',
								),
						})
						.nullable()
						.optional()
						.describe(
							'The legal firm(s) that represent the client, these can be strings or references to Karbon organizations',
						),
					TaxProvider: z
						.strictObject({
							Name: z
								.string()
								.optional()
								.describe('The name of the tax provider'),
							OrganizationKey: z
								.string()
								.nullable()
								.optional()
								.describe(
									'The optional Organization key of the Tax Provider client record in Karbon',
								),
						})
						.nullable()
						.optional()
						.describe(
							'The provider of tax services to the client, these can be strings or references to Karbon organizations',
						),
					Notes: z
						.array(
							z.strictObject({
								Body: z.string().describe('The free-form text in the note'),
								Type: z
									.string()
									.describe(
										'The section (within the accounting details) where the note resides. Karbon lists Basic, Tax, System, Owner, Officer.',
									),
							}),
						)
						.optional(),
					ContactKey: z.string().nullable().optional(),
					OrganizationKey: z.string().nullable().optional(),
				})
				.optional()
				.describe(
					'The details specific to the Accounting firm related to this entity',
				),
			ClientTeam: z
				.array(
					z.strictObject({
						MemberKey: z
							.string()
							.optional()
							.describe(
								'The unique key of the user or team assigned to the client team role',
							),
						MemberType: z
							.enum(['User', 'Team'])
							.optional()
							.describe(
								'The type of member assigned to the client team, can be either User or Team',
							),
						RoleType: z
							.enum([
								'ClientOwner',
								'ClientManager',
								'UserDefinedRole1',
								'UserDefinedRole2',
							])
							.nullable()
							.optional()
							.describe(
								'The specific role the user or team is assigned to, can be null if a member of the client team without a specific role',
							),
					}),
				)
				.optional()
				.describe('The Client Team associated with a contact or organization'),
		}),
	}),
	'organizations.rename': z.strictObject({
		OrganizationKey: segment.describe('The Karbon-generated Organization key'),
		body: z.strictObject({ FullName: z.string().min(1) }),
	}),
	'organizations.setRestrictionLevel': z.strictObject({
		OrganizationKey: segment.describe('The Karbon-generated Organization key'),
		body: z.strictObject({
			RestrictionLevel: z
				.enum(['Public', 'Private', 'Hidden'])
				.describe(
					'Public: anyone in the firm. Private: only the client team manages it, but its name and work stay visible to all. Hidden: only the client team sees it.',
				),
		}),
	}),
	'organizations.replace': z.strictObject({
		OrganizationKey: segment.describe('The Karbon-generated Organization key'),
		body: z.strictObject({
			FullName: z
				.string()
				.nullable()
				.describe('The full name of the Organization'),
			ClientOwner: z
				.string()
				.nullable()
				.optional()
				.describe(
					'The team member in your firm who looks after client relationship or is responsible for the vast majority of the work of the clients in this Organization. You can only use the UserKey or the email address of an existing team member.',
				),
			ClientManager: z
				.string()
				.nullable()
				.optional()
				.describe(
					'The team member in your firm who manages the work for the clients in this Organization. You can only use the UserKey or the email address of an existing team member.',
				),
			ContactType: z
				.string()
				.nullable()
				.optional()
				.describe(
					'The Contact Type for this Organization. You can only use existing Contact Type.',
				),
			UserDefinedIdentifier: z
				.string()
				.nullable()
				.optional()
				.describe(
					'A unique key that you can use to identify this Organization.',
				),
			RestrictionLevel: z
				.enum(['Public', 'Private', 'Hidden'])
				.nullable()
				.optional()
				.describe(
					'The privacy level for this Organization. Public Organization can be managed by anyone in the firm Private Organization can only be managed by the Client Team. Basic details (name of the Organization and the Work Items) related to such Organization are visible to anyone in the firm. Hidden Organization are only be visible to and managed by the Client Team. `Public` is always allowed.',
				),
			AccountingDetail: z
				.strictObject({
					ContactPermaKey: z
						.string()
						.nullable()
						.optional()
						.describe(
							'A Karbon-generated key that is used to identify the Contact (if a person).',
						),
					OrganizationPermaKey: z
						.string()
						.nullable()
						.optional()
						.describe(
							'A Karbon-generated key that is used to identify the Contact (if a business or an organization).',
						),
					BirthDate: date
						.nullable()
						.optional()
						.describe('The day at which the contact (if a person) was born.'),
					DeathDate: date
						.nullable()
						.optional()
						.describe('The day at which the contact (if a person) died.'),
					Salutation: z
						.string()
						.nullable()
						.optional()
						.describe(
							'The title of the contact (if a person). Karbon lists Mr, Mrs, Ms, Miss, Dr, Prof, Rev.',
						),
					Sex: z
						.string()
						.nullable()
						.optional()
						.describe(
							'The gender of the contact (if a person). Karbon lists M, F.',
						),
					FinancialYearEndDay: z
						.number()
						.int()
						.nullable()
						.optional()
						.describe(
							'The day of month in which the fiscal year ends for the contact',
						),
					FinancialYearEndMonth: z
						.number()
						.int()
						.nullable()
						.optional()
						.describe(
							'The month in which the fiscal year ends for the contact. Note that this is a 0 index value, so January is 0 and December is 11',
						),
					IncorporationDate: date
						.nullable()
						.optional()
						.describe(
							'The date at which the contact (if a business or an organization) was incorporated.',
						),
					IncorporationState: z
						.string()
						.nullable()
						.optional()
						.describe(
							'The state in which the contact (if a business or an organization) was incorporated.',
						),
					LegalName: z
						.string()
						.nullable()
						.optional()
						.describe('The legal name of the contact'),
					LineOfBusiness: z
						.string()
						.nullable()
						.optional()
						.describe('The industry this contact is associated with.'),
					EntityType: z
						.enum([
							'Corporation',
							'Club or Society',
							'Estate or Trust',
							'Exempt Organization',
							'Partnership',
							'Private Foundation',
							'S Corporation',
							'Person',
							'Sole Proprietor',
							'Limited Liability',
							'Charitable Incorporated Organisation',
							'Company Limited by Guarantee',
							'Community Interest Company',
							'Limited Liability Partnership',
							'Local Authority',
							'Non Departmental Public Body',
							'Pension Scheme',
							'Royal Charter',
							'Unincorporated Association',
							'Other/None',
						])
						.nullable()
						.optional()
						.describe(
							'The entity type of the contact (if a business or an organization)',
						),
					TaxCountryCode: z
						.string()
						.nullable()
						.optional()
						.describe(
							'The code of the country where the contact pays their tax. Karbon lists US, AU, UK, NZ, CA, ZA, HK, FR, SG, IE, SE, FI, DK, NO, IN, CH.',
						),
					TradingName: z
						.string()
						.nullable()
						.optional()
						.describe(
							'The trading name of the contact (if a business or an organization)',
						),
					AnnualRevenue: z
						.number()
						.nullable()
						.optional()
						.describe('The total annual revenue generated by the contact'),
					BaseCurrency: z
						.string()
						.nullable()
						.optional()
						.describe(
							'The 3-letter code, denoting the currency of annual revenue',
						),
					GstBasis: z
						.string()
						.nullable()
						.optional()
						.describe(
							'The method of accounting for GST/BAS. Karbon lists Cash, Accruals, None, Close.',
						),
					GstPeriod: z
						.string()
						.nullable()
						.optional()
						.describe('The GST period'),
					IncomeTaxInstallmentPeriod: z
						.string()
						.nullable()
						.optional()
						.describe(
							'The income tax installment period. Karbon lists Monthly, Quarterly, Yearly.',
						),
					IsVATRegistered: z
						.boolean()
						.nullable()
						.optional()
						.describe(
							'Set to true if the business or organization is registered for VAT',
						),
					OrganizationValuation: z
						.number()
						.nullable()
						.optional()
						.describe('The present value of the company'),
					PaysTax: z
						.boolean()
						.nullable()
						.optional()
						.describe('Set to true, if the contact has to pay tax'),
					PrepareGST: z.boolean().nullable().optional(),
					ProvisionalTaxBasis: z.string().nullable().optional(),
					ProvisionalTaxRatio: z.string().nullable().optional(),
					RevenueModel: z
						.string()
						.nullable()
						.optional()
						.describe(
							'The revenue model of the business or organization. Karbon lists Advertising, Commission, E-Commerce, Fee for Service, Licensing, Markup, Production, Subscription.',
						),
					SalesTaxBasis: z
						.string()
						.nullable()
						.optional()
						.describe(
							'The tax method. Karbon lists Cash, Accruals, None, Close.',
						),
					SalesTaxPeriod: z
						.string()
						.nullable()
						.optional()
						.describe('The tax period'),
					Sells: z
						.string()
						.nullable()
						.optional()
						.describe(
							'The item that is primarily supplied by the company. Karbon lists Services, Products, Products and Services, Other.',
						),
					DateSignedEngagement: date.nullable().optional(),
					Bank: z
						.array(z.string())
						.nullable()
						.optional()
						.describe('A user definable list of banks the client uses'),
					Payroll: z
						.array(z.string())
						.nullable()
						.optional()
						.describe(
							'A user definable list of payroll services the client uses',
						),
					BillPay: z
						.array(z.string())
						.nullable()
						.optional()
						.describe(
							'A user definable list of bill payment services the client uses',
						),
					Benefits: z
						.array(z.string())
						.nullable()
						.optional()
						.describe(
							'A user definable list of benefits services the client uses',
						),
					Revenue: z
						.array(z.string())
						.nullable()
						.optional()
						.describe(
							'A user definable list of revenue management services the client uses',
						),
					Expenses: z
						.array(z.string())
						.nullable()
						.optional()
						.describe(
							'A user definable list of expense management services the client uses',
						),
					FileManagement: z
						.array(z.string())
						.nullable()
						.optional()
						.describe(
							'A user definable list of file management services the client uses',
						),
					Accounting: z
						.array(z.string())
						.nullable()
						.optional()
						.describe(
							'A user definable list of accounting tools and services the client uses',
						),
					RegistrationNumbers: z
						.array(
							z.strictObject({
								RegistrationNumber: z
									.string()
									.max(50)
									.nullable()
									.describe('The registration number'),
								Type: z
									.string()
									.nullable()
									.describe(
										'The type of registration. Karbon lists Australian Business Number (ABN), Australian Company Number (ACN), Tax File Number (TFN), Social Security Number (SSN), Tax ID, VAT Number, Company Registration Number, PAYE Reference Number, PAYE Accounts Office Reference, CT Reference, Unique Taxpayer Reference (UTR), NZ Business Number, GST Number, IRD Number, Business Number, Social Insurance Number (SIN), Registration Number, Income Tax Number, PAYE Number, DOL UIF Number, SDL Number, DOL Workman Compensation, Company Number, Business Registration Number, Charity Number, MPF provider, RCS, SIRET, UEN, RCT Reference, Companies Office Number, KUND ID, Organisation Number, Finnish Business ID, CVR Number, GST Identification Number (GSTIN), Permanent Account Number (PAN).',
									),
							}),
						)
						.nullable()
						.optional()
						.describe('The registration numbers associated with the contact.'),
					LegalFirm: z
						.strictObject({
							Name: z
								.string()
								.nullable()
								.optional()
								.describe(
									'The name of the legal firm that represents the client',
								),
							OrganizationKey: z
								.string()
								.nullable()
								.optional()
								.describe(
									'The Organization key of the Karbon organization client record',
								),
						})
						.nullable()
						.optional()
						.describe(
							'The legal firm(s) that represent the client, these can be strings or references to Karbon organizations',
						),
					TaxProvider: z
						.strictObject({
							Name: z
								.string()
								.nullable()
								.optional()
								.describe('The name of the tax provider'),
							OrganizationKey: z
								.string()
								.nullable()
								.optional()
								.describe(
									'The optional Organization key of the Tax Provider client record in Karbon',
								),
						})
						.nullable()
						.optional()
						.describe(
							'The provider of tax services to the client, these can be strings or references to Karbon organizations',
						),
					Notes: z
						.array(
							z.strictObject({
								Body: z
									.string()
									.nullable()
									.describe('The free-form text in the note'),
								Type: z
									.string()
									.nullable()
									.describe(
										'The section (within the accounting details) where the note resides. Karbon lists Basic, Tax, System, Owner, Officer.',
									),
							}),
						)
						.nullable()
						.optional(),
					ContactKey: z.string().nullable().optional(),
					OrganizationKey: z.string().nullable().optional(),
				})
				.nullable()
				.optional()
				.describe(
					'The details specific to the Accounting firm related to this entity',
				),
			BusinessCards: z
				.array(
					z.strictObject({
						BusinessCardKey: z
							.string()
							.nullable()
							.optional()
							.describe(
								'Needed to keep a card that is there. Without it Karbon may remove the card and the client requests tied to it.',
							),
						EntityType: z
							.enum(['Contact', 'Organization', 'ClientGroup'])
							.nullable()
							.optional()
							.describe('Needed with BusinessCardKey to keep a card.'),
						EntityKey: z
							.string()
							.nullable()
							.optional()
							.describe('Needed with BusinessCardKey to keep a card.'),
						IsPrimaryCard: z
							.boolean()
							.nullable()
							.optional()
							.describe(
								'Set to true, if this business card is also the primary business card for this entity.',
							),
						OrganizationKey: z
							.string()
							.nullable()
							.optional()
							.describe(
								'Used on the Business Card for a Contact to specify the Organization that the Contact is related to. Will always be null for an Organization business card.',
							),
						WebSites: z
							.array(z.string())
							.nullable()
							.optional()
							.describe('The websites associated with this Business card.'),
						EmailAddresses: z
							.array(z.string())
							.nullable()
							.optional()
							.describe(
								'The email addresses associated with this Business card.',
							),
						RoleOrTitle: z
							.string()
							.nullable()
							.optional()
							.describe(
								'The business role or title of the contact this Business Cards belongs to',
							),
						FacebookLink: z
							.string()
							.nullable()
							.optional()
							.describe("The URL to the entity's Facebook profile"),
						LinkedInLink: z
							.string()
							.nullable()
							.optional()
							.describe("The URL to the entity's LinkedIn profile"),
						TwitterLink: z
							.string()
							.nullable()
							.optional()
							.describe("The URL to the entity's Twitter profile"),
						SkypeLink: z
							.string()
							.nullable()
							.optional()
							.describe("The URL to the entity's Skype profile"),
						Addresses: z
							.array(
								z.strictObject({
									AddressLines: z
										.string()
										.max(200)
										.nullable()
										.optional()
										.describe('Street Address'),
									City: z
										.string()
										.max(100)
										.nullable()
										.optional()
										.describe('City'),
									StateProvinceCounty: z
										.string()
										.max(100)
										.nullable()
										.optional()
										.describe('State / Province / County'),
									ZipCode: z
										.string()
										.max(20)
										.nullable()
										.optional()
										.describe('ZipCode / PostCode'),
									CountryCode: z
										.string()
										.nullable()
										.optional()
										.describe('Two letter Country Code'),
									Label: z
										.enum(['Physical', 'Mailing', 'Legal', 'Home'])
										.nullable()
										.optional()
										.describe('The tag to indicate the type of Address'),
									AddressKey: z
										.string()
										.nullable()
										.optional()
										.describe(
											'The key of an existing address to update in place. Omit to add a new address; existing addresses not sent are removed.',
										),
								}),
							)
							.nullable()
							.optional(),
						PhoneNumbers: z
							.array(
								z.strictObject({
									Number: z
										.string()
										.max(20)
										.nullable()
										.optional()
										.describe('The phone number of the entity'),
									CountryCode: z
										.string()
										.nullable()
										.optional()
										.describe('The phone number country code'),
									Label: z
										.enum(['Work', 'Mobile', 'Office', 'Fax', 'Home', 'Other'])
										.nullable()
										.optional()
										.describe('The tag to indicate the type of phone number'),
									PhoneNumberKey: z
										.string()
										.nullable()
										.optional()
										.describe(
											'The key of an existing phone number to update in place. Omit to add a new phone number; existing phone numbers not sent are removed.',
										),
								}),
							)
							.nullable()
							.optional(),
					}),
				)
				.nullable()
				.optional(),
			EntityDescription: z
				.strictObject({
					Text: z
						.string()
						.nullable()
						.optional()
						.describe(
							'Free-form text that can be used to add more information about the Organization',
						),
				})
				.nullable()
				.optional(),
			ClientTeam: z
				.array(
					z.strictObject({
						MemberKey: z
							.string()
							.nullable()
							.optional()
							.describe(
								'The unique key of the user or team assigned to the client team role',
							),
						MemberType: z
							.enum(['User', 'Team'])
							.nullable()
							.optional()
							.describe(
								'The type of member assigned to the client team, can be either User or Team',
							),
						RoleType: z
							.enum([
								'ClientOwner',
								'ClientManager',
								'UserDefinedRole1',
								'UserDefinedRole2',
							])
							.nullable()
							.optional()
							.describe(
								'The specific role the user or team is assigned to, can be null if a member of the client team without a specific role',
							),
					}),
				)
				.nullable()
				.optional()
				.describe('The Client Team associated with a contact or organization'),
			Contacts: fromRead,
			'@odata.context': fromRead,
			'@odata.type': fromRead,
			OrganizationKey: fromRead,
			LastModifiedDateTime: fromRead,
		}),
	}),
	'clientGroups.create': z.strictObject({
		body: z.strictObject({
			ClientTeam: z
				.array(
					z.strictObject({
						MemberKey: z
							.string()
							.optional()
							.describe(
								'The unique key of the user or team assigned to the client team role',
							),
						MemberType: z
							.enum(['User', 'Team'])
							.optional()
							.describe(
								'The type of member assigned to the client team, can be either User or Team',
							),
						RoleType: z
							.enum([
								'ClientOwner',
								'ClientManager',
								'UserDefinedRole1',
								'UserDefinedRole2',
							])
							.nullable()
							.optional()
							.describe(
								'The specific role the user or team is assigned to, can be null if a member of the client team without a specific role',
							),
					}),
				)
				.optional()
				.describe('The Client Team associated with a contact or organization'),
			BusinessCard: z
				.strictObject({
					BusinessCardKey: z
						.string()
						.optional()
						.describe(
							'A Karbon-generated unique identifier for the Business Card',
						),
					EntityType: z
						.enum(['Contact', 'Organization', 'ClientGroup'])
						.optional()
						.describe('The type of entity this Business Card belongs to.'),
					EntityKey: z
						.string()
						.optional()
						.describe(
							'A Karbon-generated key to indicate the entity (Contact, Organization, or ClientGroup) this Business Card belongs to.',
						),
					IsPrimaryCard: z
						.boolean()
						.optional()
						.describe(
							'Set to true, if this business card is also the primary business card for this entity.',
						),
					WebSites: z
						.array(z.string())
						.optional()
						.describe('The websites associated with this Business card.'),
					EmailAddresses: z
						.array(z.string())
						.optional()
						.describe(
							'The email addresses associated with this Business card.',
						),
					OrganizationKey: z
						.string()
						.optional()
						.describe(
							'A Karbon-generated key to indicate the organization this Business Card belongs to',
						),
					RoleOrTitle: z
						.string()
						.optional()
						.describe(
							'The business role or title of the contact this Business Cards belongs to',
						),
					FacebookLink: z
						.string()
						.optional()
						.describe("The URL to the entity's Facebook profile"),
					LinkedInLink: z
						.string()
						.optional()
						.describe("The URL to the entity's LinkedIn profile"),
					TwitterLink: z
						.string()
						.optional()
						.describe("The URL to the entity's Twitter profile"),
					SkypeLink: z
						.string()
						.optional()
						.describe("The URL to the entity's Skype profile"),
					Addresses: z
						.array(
							z.strictObject({
								AddressKey: z
									.string()
									.optional()
									.describe(
										'A randomly generated GUID to indicate the address details',
									),
								AddressLines: z
									.string()
									.max(200)
									.optional()
									.describe('Street Address'),
								City: z.string().max(100).optional().describe('City'),
								StateProvinceCounty: z
									.string()
									.max(100)
									.optional()
									.describe('State / Province / County'),
								ZipCode: z
									.string()
									.max(20)
									.optional()
									.describe('ZipCode / PostCode'),
								CountryCode: z
									.string()
									.optional()
									.describe('Two letter Country Code'),
								Label: z
									.enum(['Physical', 'Mailing', 'Legal', 'Home'])
									.optional()
									.describe('The tag to indicate the type of Address'),
							}),
						)
						.optional(),
					PhoneNumbers: z
						.array(
							z.strictObject({
								PhoneNumberKey: z
									.string()
									.optional()
									.describe(
										'A randomly generated GUID to indicate the phone details',
									),
								Number: z
									.string()
									.max(20)
									.optional()
									.describe('The phone number of the entity'),
								CountryCode: z
									.string()
									.optional()
									.describe('The phone number country code'),
								Label: z
									.enum(['Work', 'Mobile', 'Office', 'Fax', 'Home', 'Other'])
									.optional()
									.describe('The tag to indicate the type of phone number'),
							}),
						)
						.optional(),
				})
				.optional()
				.describe('A business card associated with a contact or organization'),
			FullName: z.string().describe('The full name of the Client Group'),
			ClientOwner: z
				.string()
				.optional()
				.describe(
					'The team member in your firm who looks after client relationship or is responsible for the vast majority of the work of the clients in this Client Group. You can only use the UserKey or the email address of an existing team member.',
				),
			ClientManager: z
				.string()
				.optional()
				.describe(
					'The team member in your firm who manages the work for the clients in this Client Group. You can only use the UserKey or the email address of an existing team member.',
				),
			ContactType: z
				.string()
				.optional()
				.describe(
					'The Contact Type for this Client Group. You can only use existing Contact Type.',
				),
			UserDefinedIdentifier: z
				.string()
				.optional()
				.describe(
					'A unique key that you can use to identify this Client Group.',
				),
			PrimaryContact: z
				.string()
				.optional()
				.describe(
					'The main contact for a client with multiple contact details.',
				),
			EntityDescription: z
				.strictObject({
					Text: z
						.string()
						.optional()
						.describe(
							'Free-form text that can be used to add more information about the Client Group',
						),
				})
				.optional(),
			Members: z
				.array(
					z.strictObject({
						ContactKey: z
							.string()
							.nullable()
							.optional()
							.describe(
								'A Karbon-generated value that is used to identify the Contact',
							),
						OrganizationKey: z
							.string()
							.nullable()
							.optional()
							.describe(
								'A Karbon-generated value that is used to identify the Organization',
							),
					}),
				)
				.optional()
				.describe('The members of the Client Group'),
		}),
	}),
	'clientGroups.rename': z.strictObject({
		ClientGroupKey: segment.describe('The Karbon-generated Client Group key'),
		body: z.strictObject({ FullName: z.string().min(1) }),
	}),
	'clientGroups.replace': z.strictObject({
		ClientGroupKey: segment.describe('The Karbon-generated Client Group key'),
		body: z.strictObject({
			BusinessCard: z
				.strictObject({
					BusinessCardKey: z
						.string()
						.nullable()
						.optional()
						.describe(
							'A Karbon-generated unique identifier for the Business Card',
						),
					EntityType: z
						.enum(['Contact', 'Organization', 'ClientGroup'])
						.nullable()
						.optional()
						.describe('The type of entity this Business Card belongs to.'),
					EntityKey: z
						.string()
						.nullable()
						.optional()
						.describe(
							'A Karbon-generated key to indicate the entity (Contact, Organization, or ClientGroup) this Business Card belongs to.',
						),
					IsPrimaryCard: z
						.boolean()
						.nullable()
						.optional()
						.describe(
							'Set to true, if this business card is also the primary business card for this entity.',
						),
					OrganizationKey: z
						.string()
						.nullable()
						.optional()
						.describe(
							'Used on the Business Card for a Contact to specify the Organization that the Contact is related to. Will always be null for an Organization business card.',
						),
					WebSites: z
						.array(z.string())
						.nullable()
						.optional()
						.describe('The websites associated with this Business card.'),
					EmailAddresses: z
						.array(z.string())
						.nullable()
						.optional()
						.describe(
							'The email addresses associated with this Business card.',
						),
					RoleOrTitle: z
						.string()
						.nullable()
						.optional()
						.describe(
							'The business role or title of the contact this Business Cards belongs to',
						),
					FacebookLink: z
						.string()
						.nullable()
						.optional()
						.describe("The URL to the entity's Facebook profile"),
					LinkedInLink: z
						.string()
						.nullable()
						.optional()
						.describe("The URL to the entity's LinkedIn profile"),
					TwitterLink: z
						.string()
						.nullable()
						.optional()
						.describe("The URL to the entity's Twitter profile"),
					SkypeLink: z
						.string()
						.nullable()
						.optional()
						.describe("The URL to the entity's Skype profile"),
					Addresses: z
						.array(
							z.strictObject({
								AddressLines: z
									.string()
									.max(200)
									.nullable()
									.optional()
									.describe('Street Address'),
								City: z
									.string()
									.max(100)
									.nullable()
									.optional()
									.describe('City'),
								StateProvinceCounty: z
									.string()
									.max(100)
									.nullable()
									.optional()
									.describe('State / Province / County'),
								ZipCode: z
									.string()
									.max(20)
									.nullable()
									.optional()
									.describe('ZipCode / PostCode'),
								CountryCode: z
									.string()
									.nullable()
									.optional()
									.describe('Two letter Country Code'),
								Label: z
									.enum(['Physical', 'Mailing', 'Legal', 'Home'])
									.nullable()
									.optional()
									.describe('The tag to indicate the type of Address'),
								AddressKey: z
									.string()
									.nullable()
									.optional()
									.describe(
										'The key of an existing address to update in place. Omit to add a new address; existing addresses not sent are removed.',
									),
							}),
						)
						.nullable()
						.optional(),
					PhoneNumbers: z
						.array(
							z.strictObject({
								Number: z
									.string()
									.max(20)
									.nullable()
									.optional()
									.describe('The phone number of the entity'),
								CountryCode: z
									.string()
									.nullable()
									.optional()
									.describe('The phone number country code'),
								Label: z
									.enum(['Work', 'Mobile', 'Office', 'Fax', 'Home', 'Other'])
									.nullable()
									.optional()
									.describe('The tag to indicate the type of phone number'),
								PhoneNumberKey: z
									.string()
									.nullable()
									.optional()
									.describe(
										'The key of an existing phone number to update in place. Omit to add a new phone number; existing phone numbers not sent are removed.',
									),
							}),
						)
						.nullable()
						.optional(),
				})
				.nullable()
				.optional()
				.describe('A business card associated with a contact or organization'),
			FullName: z
				.string()
				.nullable()
				.describe('The full name of the Client Group'),
			ClientOwner: z
				.string()
				.nullable()
				.optional()
				.describe(
					'The team member in your firm who looks after client relationship or is responsible for the vast majority of the work of the clients in this Client Group. You can only use the UserKey or the email address of an existing team member.',
				),
			ClientManager: z
				.string()
				.nullable()
				.optional()
				.describe(
					'The team member in your firm who manages the work for the clients in this Client Group. You can only use the UserKey or the email address of an existing team member.',
				),
			ContactType: z
				.string()
				.nullable()
				.optional()
				.describe(
					'The Contact Type for this Client Group. You can only use existing Contact Type.',
				),
			UserDefinedIdentifier: z
				.string()
				.nullable()
				.optional()
				.describe(
					'A unique key that you can use to identify this Client Group.',
				),
			PrimaryContact: z
				.string()
				.nullable()
				.optional()
				.describe(
					'The main contact for a client with multiple contact details.',
				),
			EntityDescription: z
				.strictObject({
					Text: z
						.string()
						.nullable()
						.optional()
						.describe(
							'Free-form text that can be used to add more information about the Client Group',
						),
				})
				.nullable()
				.optional(),
			Members: z
				.array(
					z.strictObject({
						ContactKey: z
							.string()
							.nullable()
							.optional()
							.describe(
								'A Karbon-generated value that is used to identify the Contact',
							),
						OrganizationKey: z
							.string()
							.nullable()
							.optional()
							.describe(
								'A Karbon-generated value that is used to identify the Organization',
							),
					}),
				)
				.nullable()
				.optional()
				.describe('The members of the Client Group'),
			ClientTeam: fromRead,
			AccountingDetails: fromRead,
			'@odata.context': fromRead,
			'@odata.type': fromRead,
			ClientGroupKey: fromRead,
			RestrictionLevel: fromRead,
			LastModifiedDateTime: fromRead,
		}),
	}),
	'businessCards.get': z.strictObject({
		BusinessCardKey: segment.describe('The Karbon-generated Business Card key'),
	}),
	'businessCards.replace': z.strictObject({
		BusinessCardKey: segment.describe('The Karbon-generated Business Card key'),
		body: z.strictObject({
			BusinessCardKey: z
				.string()
				.nullable()
				.optional()
				.describe('A Karbon-generated unique identifier for the Business Card'),
			EntityType: z
				.enum(['Contact', 'Organization', 'ClientGroup'])
				.nullable()
				.optional()
				.describe(
					'The type of entity that this business card is connected to.',
				),
			EntityKey: z
				.string()
				.nullable()
				.optional()
				.describe(
					'The unique key for the entity specified this business card is connected to',
				),
			IsPrimaryCard: z
				.boolean()
				.nullable()
				.optional()
				.describe(
					'Set to true, if this business card is also the primary business card for this entity.',
				),
			OrganizationKey: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Used on the Business Card for a Contact to specify the Organization that the Contact is related to. Will always be null for an Organization business card.',
				),
			WebSites: z
				.array(z.string())
				.nullable()
				.optional()
				.describe('The websites associated with this Business card.'),
			EmailAddresses: z
				.array(z.string())
				.nullable()
				.optional()
				.describe('The email addresses associated with this Business card.'),
			RoleOrTitle: z
				.string()
				.nullable()
				.optional()
				.describe(
					'The business role or title of the contact this Business Cards belongs to',
				),
			FacebookLink: z
				.string()
				.nullable()
				.optional()
				.describe("The URL to the entity's Facebook profile"),
			LinkedInLink: z
				.string()
				.nullable()
				.optional()
				.describe("The URL to the entity's LinkedIn profile"),
			TwitterLink: z
				.string()
				.nullable()
				.optional()
				.describe("The URL to the entity's Twitter profile"),
			SkypeLink: z
				.string()
				.nullable()
				.optional()
				.describe("The URL to the entity's Skype profile"),
			Addresses: z
				.array(
					z.strictObject({
						AddressLines: z
							.string()
							.max(200)
							.nullable()
							.optional()
							.describe('Street Address'),
						City: z.string().max(100).nullable().optional().describe('City'),
						StateProvinceCounty: z
							.string()
							.max(100)
							.nullable()
							.optional()
							.describe('State / Province / County'),
						ZipCode: z
							.string()
							.max(20)
							.nullable()
							.optional()
							.describe('ZipCode / PostCode'),
						CountryCode: z
							.string()
							.nullable()
							.optional()
							.describe('Two letter Country Code'),
						Label: z
							.enum(['Physical', 'Mailing', 'Legal', 'Home'])
							.nullable()
							.optional()
							.describe('The tag to indicate the type of Address'),
						AddressKey: z
							.string()
							.nullable()
							.optional()
							.describe(
								'The key of an existing address to update in place. Omit to add a new address; existing addresses not sent are removed.',
							),
					}),
				)
				.nullable()
				.optional(),
			PhoneNumbers: z
				.array(
					z.strictObject({
						Number: z
							.string()
							.max(20)
							.nullable()
							.optional()
							.describe('The phone number of the entity'),
						CountryCode: z
							.string()
							.nullable()
							.optional()
							.describe('The phone number country code'),
						Label: z
							.enum(['Work', 'Mobile', 'Office', 'Fax', 'Home', 'Other'])
							.nullable()
							.optional()
							.describe('The tag to indicate the type of phone number'),
						PhoneNumberKey: z
							.string()
							.nullable()
							.optional()
							.describe(
								'The key of an existing phone number to update in place. Omit to add a new phone number; existing phone numbers not sent are removed.',
							),
					}),
				)
				.nullable()
				.optional(),
			'@odata.context': fromRead,
		}),
	}),
	'customFields.list': z.strictObject({
		nextLink: z
			.string()
			.optional()
			.describe(
				'The @odata.nextLink from the page before. Send it alone: it carries the filter, the order and the position.',
			),
	}),
	'customFields.create': z.strictObject({
		body: z.strictObject({
			Name: z.string().min(1).max(100),
			Type: z
				.enum([
					'Text',
					'Number',
					'Date',
					'Boolean',
					'Colleague',
					'ListSingleSelect',
					'ListMultipleSelect',
				])
				.describe('Colleague holds a user key.'),
			IsVisibleToContacts: z.boolean().optional(),
			IsVisibleToOrganizations: z.boolean().optional(),
			ListOptions: z
				.array(z.string())
				.optional()
				.describe('The choices of a list field.'),
		}),
	}),
	'customFields.remove': z.strictObject({
		CustomFieldDefinitionKey: segment.describe(
			'The key of the custom field definition to delete',
		),
	}),
	'customFields.getValues': z.strictObject({
		EntityKey: segment.describe(
			'The key to get custom field values for a Contact or Organization',
		),
	}),
	'customFields.replaceValues': z
		.strictObject({
			EntityKey: segment.describe(
				'The key to get custom field values for a Contact or Organization',
			),
			body: z.strictObject({
				EntityKey: z
					.string()
					.min(1)
					.optional()
					.describe('The same key as in the path.'),
				CustomFieldValues: z
					.array(
						z.strictObject({
							Key: z
								.string()
								.min(1)
								.describe('The key from customFields.list.'),
							Name: z.string().max(100).nullish(),
							Type: z
								.enum([
									'Text',
									'Number',
									'Date',
									'Boolean',
									'Colleague',
									'ListSingleSelect',
									'ListMultipleSelect',
								])
								.nullish(),
							Value: z
								.array(z.string())
								.nullable()
								.describe(
									'One text for most types, several for ListMultipleSelect. Empty clears the field.',
								),
						}),
					)
					.min(1),
			}),
		})
		.refine(
			(v) =>
				v.body.EntityKey === undefined ||
				String(v.body.EntityKey) === String(v.EntityKey),
			{
				path: ['body', 'EntityKey'],
				message: 'The key has to be the one in the path',
			},
		),
	'workItems.list': z.strictObject({
		filter: z
			.string()
			.optional()
			.describe(
				"An OData filter. Put text in single quotes and double any quote inside it. Fields: AssigneeEmailAddress, Title, WorkType, WorkStatus (eq, contains), ClientKey, PrimaryStatus, WorkScheduleKey, WorkTemplateKey (eq), StartDate (ge, le). Join with and. Example: ClientKey eq '7wPqXnT4mBjK' and PrimaryStatus eq 'In Progress'",
			),
		orderBy: z
			.enum([
				'StartDate',
				'StartDate desc',
				'DeadlineDate',
				'DeadlineDate desc',
			])
			.optional()
			.describe(
				'Property to sort by. Add " desc" for newest or highest first.',
			),
		skip: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Records to skip. To read the next page, pass nextLink instead.',
			),
		top: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records to return, up to 100.'),
		nextLink: z
			.string()
			.optional()
			.describe(
				'The @odata.nextLink from the page before. Send it alone: it carries the filter, the order and the position.',
			),
	}),
	'workItems.get': z.strictObject({
		WorkItemKey: segment.describe('The Karbon-generated Work Item key'),
	}),
	'workItems.create': z.strictObject({
		body: z.strictObject({
			AssigneeEmailAddress: z
				.string()
				.describe(
					'The email address of the user to whom the Work Item has been assigned',
				),
			Title: z.string().describe('The title of the Work Item'),
			ClientKey: z
				.string()
				.describe(
					'A Karbon-generated value used to identify the Client for whom the Work Item is prepared',
				),
			ClientType: z
				.enum(['Contact', 'Organization', 'ClientGroup'])
				.describe('The type of the Client'),
			RelatedClientGroupKey: z
				.string()
				.optional()
				.describe(
					'A Karbon-generated value used to identify the Client Group of the Client',
				),
			StartDate: date.describe(
				'The date and time at which the Work Item should start',
			),
			DueDate: date
				.optional()
				.describe(
					'The date and time by which the Work Item should be complete',
				),
			DeadlineDate: date
				.nullable()
				.optional()
				.describe(
					'The date and time by which an external party has specified that the Work Item should be complete',
				),
			WorkType: z
				.string()
				.optional()
				.describe(
					'The type of work related to the Work Item. Enter an existing Work Type.',
				),
			PrimaryStatus: z
				.enum(['Planned', 'ReadyToStart', 'InProgress', 'Waiting', 'Completed'])
				.optional()
				.describe(
					'The current parent-level Status of the Work Item. If `WorkStatus` and `PrimaryStatus` have different values, `PrimaryStatus` will be the source of truth for Work Item status.',
				),
			SecondaryStatus: z
				.string()
				.optional()
				.describe('The current child-level Status of the Work Item'),
			EstimatedBudget: z
				.number()
				.optional()
				.describe('The estimated budget for the Work Item'),
			Description: z
				.string()
				.optional()
				.describe(
					'A free form text field to add more information about the Work Item',
				),
		}),
	}),
	'workItems.createFromTemplate': z.strictObject({
		body: z.strictObject({
			UserRoleAssignments: z
				.array(
					z.strictObject({
						RoleKey: z
							.string()
							.describe(
								'A Karbon-generated value used to identify the role of the user',
							),
						UserProfileKey: z
							.string()
							.describe('A Karbon-generated value used to identify the user'),
					}),
				)
				.optional()
				.describe(
					'The array that describes the roles of the users associated with this Work Item.',
				),
			FeeSettings: z
				.strictObject({
					FeeType: z
						.enum(['FixedFee', 'TimeAndMaterials', 'NonBillable'])
						.optional()
						.describe('The way the fee is calculated for the Work Item'),
					FeeValue: z
						.number()
						.nullable()
						.optional()
						.describe(
							'The value of the fee in the currency of the Karbon account, this value must be null if FeeType is not FixedFee',
						),
				})
				.optional()
				.describe(
					'The Fee Settings describe how the work will be billed, for FixedFee work the Fee Settings can include the value to be billed',
				),
			AssigneeEmailAddress: z
				.string()
				.describe(
					'The email address of the user to whom the Work Item has been assigned',
				),
			Title: z.string().describe('The title of the Work Item'),
			ClientKey: z
				.string()
				.describe(
					'A Karbon-generated value used to identify the Client for whom the Work Item is prepared',
				),
			ClientType: z
				.enum(['Contact', 'Organization', 'ClientGroup'])
				.describe('The type of the Client'),
			RelatedClientGroupKey: z
				.string()
				.optional()
				.describe(
					'A Karbon-generated value used to identify the Client Group of the Client',
				),
			StartDate: date.describe(
				'The date and time at which the Work Item should start',
			),
			DueDate: date
				.optional()
				.describe(
					'The date and time by which the Work Item should be complete',
				),
			DeadlineDate: date
				.nullable()
				.optional()
				.describe(
					'The date and time by which an external party has specified that the Work Item should be complete',
				),
			WorkType: z
				.string()
				.optional()
				.describe(
					'The type of work related to the Work Item. Enter an existing Work Type.',
				),
			PrimaryStatus: z
				.enum(['Planned', 'ReadyToStart', 'InProgress', 'Waiting', 'Completed'])
				.optional()
				.describe(
					'The current parent-level Status of the Work Item. If `WorkStatus` and `PrimaryStatus` have different values, `PrimaryStatus` will be the source of truth for Work Item status.',
				),
			SecondaryStatus: z
				.string()
				.optional()
				.describe('The current child-level Status of the Work Item'),
			WorkTemplateKey: z
				.string()
				.describe(
					'A Karbon-generated value used to identify the Template that will be used to generate this Work Item',
				),
			WorkScheduleKey: z
				.string()
				.optional()
				.describe(
					'A Karbon-generated value used to identify the Work Schedule for this Work Item',
				),
			EstimatedBudget: z
				.number()
				.optional()
				.describe('The estimated budget for the Work Item'),
			Description: z
				.string()
				.optional()
				.describe(
					'A free form text field to add more information about the Work Item',
				),
			ClientTaskRecipient: z
				.strictObject({
					RecipientKey: z
						.string()
						.describe('A Karbon-generated value used to identify the Client'),
					LinkType: z
						.enum(['Contact', 'Organization'])
						.describe(
							'The Karbon entity, from which to pull the email address in case the email address of the Client Task recipient is empty.',
						),
					EmailAddress: z
						.string()
						.optional()
						.describe('The email address of the recipient.'),
				})
				.optional()
				.describe(
					'The details about the recipient of the Client Tasks related to this Work Item.',
				),
		}),
	}),
	'workItems.update': z.strictObject({
		WorkItemKey: segment.describe('The Karbon-generated Work Item key'),
		body: z
			.strictObject({
				Title: z.string().min(1).max(200).optional(),
				Description: z.string().nullable().optional(),
				StartDate: date.optional(),
				DueDate: date.nullable().optional().describe('null clears it.'),
				DeadlineDate: date.nullable().optional().describe('null clears it.'),
				DeadlineDateFilingDeadline: z
					.string()
					.nullable()
					.optional()
					.describe(
						'The FilingDeadlineKey the deadline follows, from tenantSettings.get.',
					),
				DeadlineDateResolveType: z
					.enum(['FilingDeadline', 'FilingDeadlineExtension'])
					.nullable()
					.optional(),
				AssigneeEmailAddress: z
					.string()
					.min(1)
					.optional()
					.describe('Email of a Karbon user.'),
				WorkType: z
					.string()
					.min(1)
					.optional()
					.describe('A name from WorkTypes in tenantSettings.get.'),
				PrimaryStatus: z
					.enum([
						'Planned',
						'ReadyToStart',
						'InProgress',
						'Waiting',
						'Completed',
					])
					.optional()
					.describe('Sent alone, it clears the secondary status.'),
				SecondaryStatus: z
					.string()
					.min(1)
					.optional()
					.describe(
						'A name from WorkStatuses in tenantSettings.get. Needs PrimaryStatus with it.',
					),
			})
			.refine((v) => Object.keys(v).length > 0)
			.refine(
				(v) => v.SecondaryStatus === undefined || v.PrimaryStatus !== undefined,
				{ path: ['PrimaryStatus'] },
			),
	}),
	'workItems.setFees': z.strictObject({
		WorkItemKey: segment.describe('The Karbon-generated Work Item key'),
		body: z.strictObject({
			FeeSettings: z
				.strictObject({
					FeeType: z.enum(['FixedFee', 'TimeAndMaterials', 'NonBillable']),
					FeeValue: z
						.number()
						.min(0)
						.nullable()
						.optional()
						.describe('The amount for FixedFee. null for the others.'),
				})
				.refine((v) => (v.FeeType === 'FixedFee') === (v.FeeValue != null), {
					path: ['FeeValue'],
				}),
		}),
	}),
	'workItems.setRoles': z.strictObject({
		WorkItemKey: segment.describe('The Karbon-generated Work Item key'),
		body: z.strictObject({
			UserRoleAssignments: z.array(
				z.strictObject({
					RoleKey: z.string().min(1).describe('From roles.list.'),
					UserProfileKey: z.string().min(1).describe('From users.list.'),
				}),
			),
		}),
	}),
	'workItems.replace': z.strictObject({
		WorkItemKey: segment.describe('The Karbon-generated Work Item key'),
		body: z.strictObject({
			UserRoleAssignments: z
				.array(
					z.strictObject({
						RoleKey: z
							.string()
							.nullable()
							.describe(
								'A Karbon-generated value used to identify the role of the user',
							),
						UserProfileKey: z
							.string()
							.nullable()
							.describe('A Karbon-generated value used to identify the user'),
					}),
				)
				.nullable()
				.optional()
				.describe(
					'The array that describes the roles of the users associated with this Work Item.',
				),
			FeeSettings: z
				.strictObject({
					FeeType: z
						.enum(['FixedFee', 'TimeAndMaterials', 'NonBillable'])
						.nullable()
						.optional()
						.describe('The way the fee is calculated for the Work Item'),
					FeeValue: z
						.number()
						.nullable()
						.optional()
						.describe(
							'The value of the fee in the currency of the Karbon account, this value must be null if FeeType is not FixedFee',
						),
				})
				.nullable()
				.optional()
				.describe(
					'The Fee Settings describe how the work will be billed, for FixedFee work the Fee Settings can include the value to be billed',
				),
			AssigneeEmailAddress: z
				.string()
				.nullable()
				.describe(
					'The email address of the user to whom the Work Item has been assigned',
				),
			Title: z.string().nullable().describe('The title of the Work Item'),
			ClientKey: z
				.string()
				.nullable()
				.describe(
					'A Karbon-generated value used to identify the Client for whom the Work Item is prepared',
				),
			ClientType: z
				.enum(['Contact', 'Organization', 'ClientGroup'])
				.nullable()
				.describe('The type of the Client'),
			RelatedClientGroupKey: z
				.string()
				.nullable()
				.optional()
				.describe(
					'A Karbon-generated value used to identify the Client Group of the Client',
				),
			StartDate: date
				.nullable()
				.describe('The date and time at which the Work Item should start'),
			DueDate: date
				.nullable()
				.optional()
				.describe(
					'The date and time by which the Work Item should be complete',
				),
			DeadlineDate: date
				.nullable()
				.optional()
				.describe(
					'The date and time by which an external party has specified that the Work Item should be complete',
				),
			WorkType: z
				.string()
				.nullable()
				.optional()
				.describe(
					'The type of work related to the Work Item. Enter an existing Work Type.',
				),
			WorkStatus: z
				.string()
				.nullable()
				.optional()
				.describe('The current status of the Work Item'),
			PrimaryStatus: z
				.enum(['Planned', 'ReadyToStart', 'InProgress', 'Waiting', 'Completed'])
				.nullable()
				.optional()
				.describe(
					'The current parent-level Status of the Work Item. If `WorkStatus` and `PrimaryStatus` have different values, `PrimaryStatus` will be the source of truth for Work Item status.',
				),
			SecondaryStatus: z
				.string()
				.nullable()
				.optional()
				.describe('The current child-level Status of the Work Item'),
			WorkTemplateKey: z
				.string()
				.nullable()
				.optional()
				.describe(
					'A Karbon-generated value used to identify the Template that will be used to generate this Work Item',
				),
			WorkScheduleKey: z
				.string()
				.nullable()
				.optional()
				.describe(
					'A Karbon-generated value used to identify the Work Schedule for this Work Item',
				),
			EstimatedBudget: z
				.number()
				.nullable()
				.optional()
				.describe('The estimated budget for the Work Item'),
			Description: z
				.string()
				.nullable()
				.optional()
				.describe(
					'A free form text field to add more information about the Work Item',
				),
			ClientTaskRecipient: z
				.strictObject({
					RecipientKey: z
						.string()
						.nullable()
						.describe('A Karbon-generated value used to identify the Client'),
					LinkType: z
						.enum(['Contact', 'Organization'])
						.nullable()
						.describe(
							'The Karbon entity, from which to pull the email address in case the email address of the Client Task recipient is empty.',
						),
					EmailAddress: z
						.string()
						.nullable()
						.optional()
						.describe('The email address of the recipient.'),
				})
				.nullable()
				.optional()
				.describe(
					'The details about the recipient of the Client Tasks related to this Work Item.',
				),
			WorkItemKey: fromRead,
			AssigneeKey: fromRead,
			AssigneeName: fromRead,
			ClientName: fromRead,
			ClientUserDefinedIdentifier: fromRead,
			ClientGroupKey: fromRead,
			RelatedClientGroupName: fromRead,
			CompletedDate: fromRead,
			LastModifiedDateTime: fromRead,
			ToDoPeriod: fromRead,
			WorkTemplateTile: fromRead,
			DueDateFilingDeadline: fromRead,
			DueDateResolveType: fromRead,
			DeadlineDateFilingDeadline: fromRead,
			DeadlineDateResolveType: fromRead,
			'@odata.context': fromRead,
			'@odata.type': fromRead,
		}),
	}),
	'workItems.listFiles': z.strictObject({
		WorkItemKey: segment.describe('The Karbon-generated Work Item key'),
		filter: z
			.string()
			.optional()
			.describe(
				"An OData filter. Put text in single quotes and double any quote inside it. Fields: IsArchived, IsShared, Source, MimeType, FolderPath, all with eq. Join with and. Example: IsArchived eq false and MimeType eq 'application/pdf'",
			),
		orderBy: z
			.enum(['DateCreated', 'DateCreated desc'])
			.optional()
			.describe(
				'Property to sort by. Add " desc" for newest or highest first.',
			),
		skip: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Records to skip. To read the next page, pass nextLink instead.',
			),
		top: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe('Records to return, up to 500.'),
		nextLink: z
			.string()
			.optional()
			.describe(
				'The @odata.nextLink from the page before. Send only WorkItemKey with it: it carries the filter, the order and the position.',
			),
	}),
	'workItems.listFolders': z.strictObject({
		WorkItemKey: segment.describe('The Karbon-generated Work Item key'),
	}),
	'estimates.list': z.strictObject({
		WorkItemKey: segment.describe('The Karbon-generated Work Item key'),
	}),
	'estimates.get': z.strictObject({
		WorkItemKey: segment.describe('The Karbon-generated Work Item key'),
		EstimateSummaryKey: segment.describe(
			'The Karbon-generated Estimate Summary key, as returned by GET /v3/EstimateSummaries/{WorkItemKey}',
		),
	}),
	'estimates.update': z.strictObject({
		WorkItemKey: segment.describe('The Karbon-generated Work Item key'),
		EstimateSummaryKey: segment.describe(
			'The Karbon-generated Estimate Summary key, as returned by GET /v3/EstimateSummaries/{WorkItemKey}',
		),
		body: z.union([
			z.strictObject({
				EstimateMinutes: z.number().int().min(0).max(599999940),
			}),
			z.strictObject({ EstimateAmount: z.number().min(0).max(99999999) }),
		]),
	}),
	'estimates.setHourlyRate': z.strictObject({
		WorkItemKey: segment.describe('The Karbon-generated Work Item key'),
		EstimateSummaryKey: segment.describe(
			'The Karbon-generated Estimate Summary key, as returned by GET /v3/EstimateSummaries/{WorkItemKey}',
		),
		body: z.strictObject({ HourlyRate: z.number().min(0).max(99999999) }),
	}),
	'workTemplates.list': z.strictObject({
		filter: z
			.string()
			.optional()
			.describe(
				"An OData filter. Put text in single quotes and double any quote inside it. Fields: Title, WorkTypeKey (eq, startswith), HasScheduledClientTaskGroups, DraftHasChanges, PublishedDate, DateModified, DateLastWorkItemCreated, NumberOfWorkItemsCreated (eq). Join with and. Example: startswith(Title,'Payroll')",
			),
		orderBy: z
			.enum([
				'WorkTypeKey',
				'WorkTypeKey desc',
				'PublishedDate',
				'PublishedDate desc',
				'NumberOfWorkItemsCreated',
				'NumberOfWorkItemsCreated desc',
				'DateLastWorkItemCreated',
				'DateLastWorkItemCreated desc',
				'DateModified',
				'DateModified desc',
			])
			.optional()
			.describe(
				'Property to sort by. Add " desc" for newest or highest first.',
			),
		skip: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Records to skip. To read the next page, pass nextLink instead.',
			),
		top: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records to return, up to 100.'),
		nextLink: z
			.string()
			.optional()
			.describe(
				'The @odata.nextLink from the page before. Send it alone: it carries the filter, the order and the position.',
			),
	}),
	'workTemplates.get': z.strictObject({
		WorkTemplateKey: segment.describe('The Karbon-generated Work Template key'),
	}),
	'workSchedules.get': z.strictObject({
		WorkScheduleKey: segment.describe('The Karbon-generated Work Schedule key'),
	}),
	'workSchedules.create': z.strictObject({
		body: z.strictObject({
			AssigneeUserKey: z
				.string()
				.nullable()
				.optional()
				.describe(
					"The key of an existing Karbon user to assign the Work Schedule's generated Work Items to. On PUT, a null or omitted value leaves the current assignee unchanged. Once set, assignee cannot be cleared. Changing the assignee reassigns every incomplete Work Item in the series; completed Work Items are unchanged.",
				),
			CreatedFromWorkItemKey: z
				.string()
				.describe(
					'The key of the Work Item the Work Schedule is created from. Required: omitting it returns a `400`.',
				),
			RecurrenceFrequency: z
				.enum([
					'Day',
					'Week',
					'SemiMonth',
					'Fortnight',
					'Month',
					'Quarter',
					'Year',
					'Custom',
				])
				.describe(
					'The unit of time at which this Work Schedule should repeat. Once set, the value of this property can not be changed.',
				),
			CustomFrequencyUnits: z
				.enum(['Days', 'Weeks', 'Months', 'Years'])
				.nullable()
				.optional()
				.describe(
					'The unit of time at which this Work Schedule should repeat. Once set, the value of this property can not be changed. This property is only applicable if `RecurrenceFrequency` is set to `Custom`.',
				),
			CustomFrequencyMultiple: z
				.number()
				.int()
				.min(1)
				.describe(
					'The multiple of time unit at which this Work Schedule should repeat. This property is not applicable if `RecurrenceFrequency` is set to `SemiMonth`, `Fortnight`, or `Quarter`.',
				),
			ScheduleStartDate: date.describe(
				'The date at which this Work Schedule should start running',
			),
			ScheduleEndDate: date
				.nullable()
				.optional()
				.describe(
					'The date at which this Work Schedule should stop running To set the Work Schedule to run forever, set the value of this property to `null`.',
				),
			ScheduleDueDateMethod: z
				.enum([
					'DaysFromStartDate',
					'DayOfMonth',
					'LastDayOfMonth',
					'DayOfNextMonth',
					'DayOfSubsequentMonth',
					'OnFilingDate',
					'NoDueDate',
				])
				.describe(
					'The method that should be used to count the Due Date for the Work Item. `OnFilingDate` sets the Due Date from a filing deadline, and requires `ScheduleDueDateFilingDeadlineKey` and `ScheduleDueDateResolveType`.',
				),
			ScheduleDueDateDays: z
				.number()
				.int()
				.optional()
				.describe(
					'The value of the count for the Due Date This property is not applicable if `ScheduleDueDateMethod` is set to `LastDayOfMonth` or `NoDueDate`.',
				),
			ScheduleDueDateMonthMultiple: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe(
					'The value to denote the number of the months, if the due date is after 2 months. This property is only applicable if `ScheduleDueDateMethod` is set to `DayOfSubsequentMonth`.',
				),
			ScheduleDeadlineDateMethod: z
				.enum([
					'DaysFromStartDate',
					'DayOfMonth',
					'LastDayOfMonth',
					'DayOfNextMonth',
					'DayOfSubsequentMonth',
					'OnFilingDate',
					'NoDeadlineDate',
				])
				.optional()
				.describe(
					'The method that should be used to count the Deadline Date for the Work Item. `OnFilingDate` sets the Deadline Date from a filing deadline, and requires `ScheduleDeadlineDateFilingDeadlineKey` and `ScheduleDeadlineDateResolveType`. To remove a deadline date, set this to `NoDeadlineDate` explicitly.',
				),
			ScheduleDeadlineDateDays: z
				.number()
				.int()
				.optional()
				.describe(
					'The value of the count for the Deadline Date This property is not applicable if `ScheduleDeadlineDateMethod` is set to `LastDayOfMonth` or `NoDeadlineDate`.',
				),
			ScheduleDeadlineDateMonthMultiple: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe(
					'The value to denote the number of the months, if the deadline date is after 2 months. This property is only applicable if `ScheduleDeadlineDateMethod` is set to `DayOfSubsequentMonth`.',
				),
			ScheduleDueDateFilingDeadlineKey: z
				.string()
				.optional()
				.describe(
					"The key of the filing deadline the Due Date is based on. Valid keys are listed under `FilingDeadlines` in `GET /v3/TenantSettings`. Required when `ScheduleDueDateMethod` is `OnFilingDate`, and can only be set with that method. On `PUT`, omitting this property keeps the schedule's existing filing deadline.",
				),
			ScheduleDueDateResolveType: z
				.enum(['FilingDeadline', 'FilingDeadlineExtension'])
				.optional()
				.describe(
					"Whether the Due Date uses the filing deadline's date (`FilingDeadline`) or its extension date (`FilingDeadlineExtension`). Required when `ScheduleDueDateFilingDeadlineKey` is set.",
				),
			ScheduleDeadlineDateFilingDeadlineKey: z
				.string()
				.optional()
				.describe(
					"The key of the filing deadline the Deadline Date is based on. Valid keys are listed under `FilingDeadlines` in `GET /v3/TenantSettings`. Required when `ScheduleDeadlineDateMethod` is `OnFilingDate`, and can only be set with that method. On `PUT`, omitting this property keeps the schedule's existing filing deadline.",
				),
			ScheduleDeadlineDateResolveType: z
				.enum(['FilingDeadline', 'FilingDeadlineExtension'])
				.optional()
				.describe(
					"Whether the Deadline Date uses the filing deadline's date (`FilingDeadline`) or its extension date (`FilingDeadlineExtension`). Required when `ScheduleDeadlineDateFilingDeadlineKey` is set.",
				),
			PreventStartEndOnWeekend: z
				.boolean()
				.describe(
					'If the value of this property is set to `true`, the Work Item will not start on Weekends.',
				),
			InitializeBeforeStartDateUnits: z
				.enum(['Days', 'Weeks', 'Months', 'Years'])
				.optional()
				.describe(
					'You can automatically create a Work Item before its Start date. Use this property to set the unit of delay between Start date and Work Item creation date.',
				),
			InitializeBeforeStartDateMultiple: z
				.number()
				.int()
				.optional()
				.describe(
					'You can automatically create a Work Item before its Start date. Use this property to set the multiple of delay unit between Start date and Work Item creation date.',
				),
			InitializeTasksBeforeStartDateUnits: z
				.enum(['Days', 'Weeks', 'Months', 'Years'])
				.describe(
					'You can automatically create budget and tasks for a Work Item before its Start date. Use this property to set the unit of delay between Start date and task creation date.',
				),
			InitializeTasksBeforeStartDateMultiple: z
				.number()
				.int()
				.describe(
					'You can automatically create budget and tasks for a Work Item before its Start date. Use this property to set the multiple of delay unit between Start date and task creation date.',
				),
			WorkItemTitleDefinition: z
				.string()
				.describe(
					'Use this property to define the format of the Work Item title. Karbon offers a series of object that you can use to construct Work Item Title. For more information, see Technical Guide to Work Item Title Definition.',
				),
		}),
	}),
	'workSchedules.update': z.strictObject({
		WorkScheduleKey: segment.describe('The Karbon-generated Work Schedule key'),
		body: z
			.strictObject({
				ScheduleEndDate: date.nullable().optional(),
				AssigneeUserKey: z
					.string()
					.min(1)
					.optional()
					.describe('From users.list.'),
			})
			.refine((v) => Object.keys(v).length > 0),
	}),
	'workSchedules.replace': z
		.strictObject({
			WorkScheduleKey: segment.describe(
				'The Karbon-generated Work Schedule key',
			),
			body: z.strictObject({
				AssigneeUserKey: z
					.string()
					.nullable()
					.optional()
					.describe(
						"The key of an existing Karbon user to assign the Work Schedule's generated Work Items to. On PUT, a null or omitted value leaves the current assignee unchanged. Once set, assignee cannot be cleared. Changing the assignee reassigns every incomplete Work Item in the series; completed Work Items are unchanged.",
					),
				CreatedFromWorkItemKey: z
					.string()
					.nullable()
					.describe(
						'The key of the Work Item the Work Schedule is created from. Required: omitting it returns a `400`.',
					),
				RecurrenceFrequency: z
					.enum([
						'Day',
						'Week',
						'SemiMonth',
						'Fortnight',
						'Month',
						'Quarter',
						'Year',
						'Custom',
					])
					.nullable()
					.describe(
						'The unit of time at which this Work Schedule should repeat. Once set, the value of this property can not be changed.',
					),
				CustomFrequencyUnits: z
					.enum(['Days', 'Weeks', 'Months', 'Years'])
					.nullable()
					.optional()
					.describe(
						'The unit of time at which this Work Schedule should repeat. Once set, the value of this property can not be changed. This property is only applicable if `RecurrenceFrequency` is set to `Custom`.',
					),
				CustomFrequencyMultiple: z
					.number()
					.int()
					.min(1)
					.nullable()
					.describe(
						'The multiple of time unit at which this Work Schedule should repeat. This property is not applicable if `RecurrenceFrequency` is set to `SemiMonth`, `Fortnight`, or `Quarter`.',
					),
				ScheduleStartDate: date
					.nullable()
					.describe(
						'The date at which this Work Schedule should start running',
					),
				ScheduleEndDate: date
					.nullable()
					.optional()
					.describe(
						'The date at which this Work Schedule should stop running To set the Work Schedule to run forever, set the value of this property to `null`.',
					),
				ScheduleDueDateMethod: z
					.enum([
						'DaysFromStartDate',
						'DayOfMonth',
						'LastDayOfMonth',
						'DayOfNextMonth',
						'DayOfSubsequentMonth',
						'OnFilingDate',
						'NoDueDate',
					])
					.nullable()
					.describe(
						'The method that should be used to count the Due Date for the Work Item. `OnFilingDate` sets the Due Date from a filing deadline, and requires `ScheduleDueDateFilingDeadlineKey` and `ScheduleDueDateResolveType`.',
					),
				ScheduleDueDateDays: z
					.number()
					.int()
					.nullable()
					.optional()
					.describe(
						'The value of the count for the Due Date This property is not applicable if `ScheduleDueDateMethod` is set to `LastDayOfMonth` or `NoDueDate`.',
					),
				ScheduleDueDateMonthMultiple: z
					.number()
					.int()
					.nullable()
					.optional()
					.describe(
						'The value to denote the number of the months, if the due date is after 2 months. This property is only applicable if `ScheduleDueDateMethod` is set to `DayOfSubsequentMonth`.',
					),
				ScheduleDeadlineDateMethod: z
					.enum([
						'DaysFromStartDate',
						'DayOfMonth',
						'LastDayOfMonth',
						'DayOfNextMonth',
						'DayOfSubsequentMonth',
						'OnFilingDate',
						'NoDeadlineDate',
					])
					.nullable()
					.optional()
					.describe(
						'The method that should be used to count the Deadline Date for the Work Item. `OnFilingDate` sets the Deadline Date from a filing deadline, and requires `ScheduleDeadlineDateFilingDeadlineKey` and `ScheduleDeadlineDateResolveType`. To remove a deadline date, set this to `NoDeadlineDate` explicitly.',
					),
				ScheduleDeadlineDateDays: z
					.number()
					.int()
					.nullable()
					.optional()
					.describe(
						'The value of the count for the Deadline Date This property is not applicable if `ScheduleDeadlineDateMethod` is set to `LastDayOfMonth` or `NoDeadlineDate`.',
					),
				ScheduleDeadlineDateMonthMultiple: z
					.number()
					.int()
					.nullable()
					.optional()
					.describe(
						'The value to denote the number of the months, if the deadline date is after 2 months. This property is only applicable if `ScheduleDeadlineDateMethod` is set to `DayOfSubsequentMonth`.',
					),
				ScheduleDueDateFilingDeadlineKey: z
					.string()
					.nullable()
					.optional()
					.describe(
						"The key of the filing deadline the Due Date is based on. Valid keys are listed under `FilingDeadlines` in `GET /v3/TenantSettings`. Required when `ScheduleDueDateMethod` is `OnFilingDate`, and can only be set with that method. On `PUT`, omitting this property keeps the schedule's existing filing deadline.",
					),
				ScheduleDueDateResolveType: z
					.enum(['FilingDeadline', 'FilingDeadlineExtension'])
					.nullable()
					.optional()
					.describe(
						"Whether the Due Date uses the filing deadline's date (`FilingDeadline`) or its extension date (`FilingDeadlineExtension`). Required when `ScheduleDueDateFilingDeadlineKey` is set.",
					),
				ScheduleDeadlineDateFilingDeadlineKey: z
					.string()
					.nullable()
					.optional()
					.describe(
						"The key of the filing deadline the Deadline Date is based on. Valid keys are listed under `FilingDeadlines` in `GET /v3/TenantSettings`. Required when `ScheduleDeadlineDateMethod` is `OnFilingDate`, and can only be set with that method. On `PUT`, omitting this property keeps the schedule's existing filing deadline.",
					),
				ScheduleDeadlineDateResolveType: z
					.enum(['FilingDeadline', 'FilingDeadlineExtension'])
					.nullable()
					.optional()
					.describe(
						"Whether the Deadline Date uses the filing deadline's date (`FilingDeadline`) or its extension date (`FilingDeadlineExtension`). Required when `ScheduleDeadlineDateFilingDeadlineKey` is set.",
					),
				PreventStartEndOnWeekend: z
					.boolean()
					.nullable()
					.describe(
						'If the value of this property is set to `true`, the Work Item will not start on Weekends.',
					),
				InitializeBeforeStartDateUnits: z
					.enum(['Days', 'Weeks', 'Months', 'Years'])
					.nullable()
					.optional()
					.describe(
						'You can automatically create a Work Item before its Start date. Use this property to set the unit of delay between Start date and Work Item creation date.',
					),
				InitializeBeforeStartDateMultiple: z
					.number()
					.int()
					.nullable()
					.optional()
					.describe(
						'You can automatically create a Work Item before its Start date. Use this property to set the multiple of delay unit between Start date and Work Item creation date.',
					),
				InitializeTasksBeforeStartDateUnits: z
					.enum(['Days', 'Weeks', 'Months', 'Years'])
					.nullable()
					.describe(
						'You can automatically create budget and tasks for a Work Item before its Start date. Use this property to set the unit of delay between Start date and task creation date.',
					),
				InitializeTasksBeforeStartDateMultiple: z
					.number()
					.int()
					.nullable()
					.describe(
						'You can automatically create budget and tasks for a Work Item before its Start date. Use this property to set the multiple of delay unit between Start date and task creation date.',
					),
				WorkItemTitleDefinition: z
					.string()
					.nullable()
					.describe(
						'Use this property to define the format of the Work Item title. Karbon offers a series of object that you can use to construct Work Item Title. For more information, see Technical Guide to Work Item Title Definition.',
					),
				WorkScheduleKey: z
					.string()
					.nullable()
					.describe(
						'The key of the WorkSchedule, this should match the key used in the URL',
					),
				'@odata.context': fromRead,
				ClientKey: fromRead,
				ClientType: fromRead,
				FrequencyDescription: fromRead,
				WorkItemDescription: fromRead,
				WorkItemTitleDisplayText: fromRead,
			}),
		})
		.refine(
			(v) =>
				v.body.WorkScheduleKey == null ||
				String(v.body.WorkScheduleKey) === String(v.WorkScheduleKey),
			{
				path: ['body', 'WorkScheduleKey'],
				message: 'The key has to be the one in the path',
			},
		),
	'timeEntries.list': z.strictObject({
		filter: z
			.string()
			.optional()
			.describe(
				"An OData filter. Put text in single quotes and double any quote inside it. Fields: Date (eq, gt, ge, lt, le), TimesheetKey, EntityKey, WorkItemKey, ClientKey, UserKey, RoleName, TaskTypeName (eq). Join with and. Example: WorkItemKey eq '3cC1vkWmhGb1' and Date ge 2026-12-01T00:00:00Z",
			),
		orderBy: z
			.enum(['Date', 'Date desc'])
			.optional()
			.describe(
				'Property to sort by. Add " desc" for newest or highest first.',
			),
		skip: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Records to skip. To read the next page, pass nextLink instead.',
			),
		top: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Records to return, up to 1000.'),
		count: z
			.boolean()
			.optional()
			.describe(
				'Default is `false` (`false` is recommended). When set to `true`, the response will include the total count of matching entries in `@odata.count`.',
			),
		nextLink: z
			.string()
			.optional()
			.describe(
				'The @odata.nextLink from the page before. Send it alone: it carries the filter, the order and the position.',
			),
	}),
	'timeEntries.get': z.strictObject({
		IndividualTimeEntryKey: segment.describe(
			'The Karbon-generated GUID key for the individual time entry (32-character hex string, no hyphens)',
		),
	}),
	'invoices.list': z.strictObject({
		skip: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Records to skip. To read the next page, pass nextLink instead.',
			),
		top: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records to return, up to 100.'),
		filter: z
			.string()
			.optional()
			.describe(
				"An OData filter. Put text in single quotes and double any quote inside it. Only InvoiceStatus with eq: Approved, AwaitingPayment, Paid, Exported or Voided. Example: InvoiceStatus eq 'AwaitingPayment'",
			),
		orderBy: z
			.enum([
				'InvoiceDate',
				'InvoiceDate desc',
				'CreatedAt',
				'CreatedAt desc',
				'UpdatedAt',
				'UpdatedAt desc',
				'InvoiceNumber',
				'InvoiceNumber desc',
			])
			.optional(),
		nextLink: z
			.string()
			.optional()
			.describe(
				'The @odata.nextLink from the page before. Send it alone: it carries the filter, the order and the position.',
			),
	}),
	'invoices.get': z.strictObject({
		InvoiceKey: segment.describe('The Karbon-generated Invoice key'),
		expand: z
			.array(z.enum(['LineItems', 'Payments', 'Data']))
			.min(1)
			.optional()
			.describe('Extra sections to return.'),
	}),
	'payments.list': z.strictObject({
		skip: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Records to skip. To read the next page, pass nextLink instead.',
			),
		top: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records to return, up to 100.'),
		orderBy: z
			.enum([
				'PaymentDate',
				'PaymentDate desc',
				'PaymentReference',
				'PaymentReference desc',
				'GrossAmount',
				'GrossAmount desc',
			])
			.optional()
			.describe(
				'Property to sort by. Add " desc" for newest or highest first.',
			),
		nextLink: z
			.string()
			.optional()
			.describe(
				'The @odata.nextLink from the page before. Send it alone: it carries the filter, the order and the position.',
			),
	}),
	'payments.get': z.strictObject({
		PaymentKey: segment.describe('The unique key of the payment'),
	}),
	'payments.createManual': z.strictObject({
		body: z.strictObject({
			InvoiceKey: z.string().min(1),
			PaymentMethod: z
				.string()
				.min(1)
				.describe(
					'Bank Transfer, Direct Debit, Credit Card Online, Credit Card Office, Check, Cash or Other.',
				),
			PaymentDate: date.describe(
				'Not before the invoice date and not in the future.',
			),
			TotalAmount: z
				.number()
				.positive()
				.describe('At most what is still owed.'),
			Reference: z.string().optional(),
		}),
	}),
	'payments.reverseManual': z.strictObject({
		body: z.strictObject({
			PaymentKey: z
				.string()
				.describe('The unique key of the Manual Payment to reverse'),
			ReversalDate: date.describe(
				'The date the Reversal is to be recorded using an ISO 8601 datestamp',
			),
		}),
	}),
	'payments.removeManual': z.strictObject({
		ManualPaymentKey: segment.describe('The Manual Payment key'),
	}),
	'expenses.create': z.strictObject({
		body: z.strictObject({
			Timeline: z.strictObject({
				EntityType: z.enum(['WorkItem', 'Contact', 'Organization']),
				EntityKey: z.string().min(1),
			}),
			ExpenseDate: date,
			Value: z.number().min(0).describe('What it cost.'),
			BillableValue: z
				.number()
				.min(0)
				.describe('What the client pays. 0 when you absorb it.'),
			Description: z.string().min(1).max(250),
		}),
	}),
	'notes.get': z.strictObject({
		NoteID: segment.describe('The Karbon-generated Note key'),
	}),
	'notes.create': z.strictObject({
		body: z.strictObject({
			Subject: z.string().describe('The subject line of the Note'),
			Body: z
				.string()
				.describe('The body of the Note. This property supports HTML.'),
			AuthorEmailAddress: z
				.string()
				.describe("The email address of the Note's author"),
			AssigneeEmailAddress: z
				.string()
				.optional()
				.describe(
					'The email address of the the Karbon user that the Note should be assigned to',
				),
			DueDate: date
				.optional()
				.describe('The date by which the actions on the note must be complete'),
			TodoDate: date
				.optional()
				.describe('The date for which the actions will be executed'),
			Timelines: z
				.array(
					z.strictObject({
						EntityType: z
							.enum(['WorkItem', 'Contact', 'Organization', 'ClientGroup'])
							.optional()
							.describe('The type of entity this note will be linked to'),
						EntityKey: z
							.string()
							.optional()
							.describe('A Karbon-generated value to indicate the entity'),
					}),
				)
				.optional()
				.describe(
					'The Timelines to which this note will be associated. If Notes are linked to a Work Item, the Timeline of the Client (associated with the Work Item) will show the Notes.',
				),
		}),
	}),
	'notes.getComment': z.strictObject({
		CommentKey: segment.describe(
			'A Karbon-generated unique value that is used to identify the comment',
		),
	}),
	'users.list': z.strictObject({
		filter: z
			.string()
			.optional()
			.describe(
				"An OData filter. Put text in single quotes and double any quote inside it. Fields: Name, EmailAddress (eq). Example: EmailAddress eq 'marcus.okonkwo@example.com'",
			),
		skip: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Records to skip. To read the next page, pass nextLink instead.',
			),
		top: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records to return, up to 100.'),
		nextLink: z
			.string()
			.optional()
			.describe(
				'The @odata.nextLink from the page before. Send it alone: it carries the filter, the order and the position.',
			),
	}),
	'users.get': z.strictObject({
		UserId: segment.describe('The unique ID of the User to get'),
	}),
	'users.create': z.strictObject({
		body: z.strictObject({
			Name: z.string().describe('The name of the User'),
			EmailAddress: z.string().describe('The email address of the User'),
		}),
	}),
	'roles.list': z.strictObject({
		filter: z
			.string()
			.optional()
			.describe(
				"An OData filter. Put text in single quotes and double any quote inside it. Only Name with eq. Example: Name eq 'Partner'",
			),
		skip: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Records to skip. To read the next page, pass nextLink instead.',
			),
		top: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records to return, up to 200.'),
		nextLink: z
			.string()
			.optional()
			.describe(
				'The @odata.nextLink from the page before. Send it alone: it carries the filter, the order and the position.',
			),
	}),
	'teams.list': z.strictObject({
		filter: z
			.string()
			.optional()
			.describe(
				"An OData filter. Put text in single quotes and double any quote inside it. Only Name with eq. Example: Name eq 'Audit'",
			),
		skip: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Records to skip. To read the next page, pass nextLink instead.',
			),
		top: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records to return, up to 100.'),
		nextLink: z
			.string()
			.optional()
			.describe(
				'The @odata.nextLink from the page before. Send it alone: it carries the filter, the order and the position.',
			),
	}),
	'teams.get': z.strictObject({
		TeamKey: segment.describe('The key of the Team to retrieve.'),
	}),
	'teams.addMembers': z.strictObject({
		TeamKey: segment.describe('The key of the Team to add members to.'),
		body: z.strictObject({
			UserKeys: z
				.array(z.string())
				.min(1)
				.describe(
					'The keys of the users to add. Must be non-empty. Users already on the Team are skipped.',
				),
		}),
	}),
	'teams.removeMember': z.strictObject({
		TeamKey: segment.describe('The key of the Team to remove a member from.'),
		body: z.strictObject({
			UserKey: z.string().describe('The key of the user to remove.'),
		}),
	}),
	'segments.list': z.strictObject({}),
	'segments.get': z.strictObject({
		SegmentKey: segment.describe('The key of the Segment to retrieve.'),
	}),
	'segments.listMembers': z.strictObject({
		SegmentKey: segment.describe(
			'The key of the Segment whose members to retrieve.',
		),
		top: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records to return, up to 100.'),
		skip: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Records to skip. To read the next page, pass nextLink instead.',
			),
		nextLink: z
			.string()
			.optional()
			.describe(
				'The @odata.nextLink from the page before. Send only SegmentKey with it: it carries the filter, the order and the position.',
			),
	}),
	'files.list': z.strictObject({
		EntityType: z
			.enum(['Contact', 'Organization', 'WorkItem'])
			.describe(
				'What the key belongs to. For a client group, use clientGroups.listFiles.',
			),
		EntityKey: z.string().describe('The unique key to list files for.'),
		filter: z
			.string()
			.optional()
			.describe(
				"An OData filter. Put text in single quotes and double any quote inside it. Fields: IsArchived, IsShared, Source, MimeType, all with eq. Join with and. Example: IsArchived eq false and MimeType eq 'application/pdf'",
			),
		orderBy: z
			.enum(['DateCreated', 'DateCreated desc'])
			.optional()
			.describe(
				'Property to sort by. Add " desc" for newest or highest first.',
			),
		skip: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Files to skip. Add top until you reach TotalCount.'),
		top: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe('Records to return, up to 500.'),
	}),
	'files.get': z.strictObject({
		FileContextKey: segment.describe(
			'The FileContextKey of the file to retrieve.',
		),
	}),
	'files.download': z.strictObject({
		FileContextKey: segment.describe(
			'The FileContextKey of the file to download.',
		),
	}),
	'files.downloadByUrl': z.strictObject({
		DownloadUrl: z
			.string()
			.min(1)
			.describe(
				'DownloadUrl of a file or InvoicePdfUrl of an invoice. It works for 15 minutes.',
			),
	}),
	'files.upload': z
		.strictObject({
			EntityType: z
				.enum(['Contact', 'Organization', 'ClientGroup', 'WorkItem'])
				.describe('What the key belongs to.'),
			EntityKey: z.string().min(1),
			FolderPath: z
				.string()
				.min(1)
				.optional()
				.describe('A Path from workItems.listFolders. Only for a work item.'),
			file: FileInputSchema.describe(
				'The file, as a public link, a Corsair file ID or base64. Karbon refuses programs, scripts and HTML.',
			),
		})
		.refine((v) => !v.FolderPath || v.EntityType === 'WorkItem', {
			path: ['FolderPath'],
		}),
	'files.update': z.strictObject({
		FileContextKey: segment.describe(
			'The FileContextKey of the file to move, archive or unarchive.',
		),
		body: z
			.strictObject({
				FolderPath: z
					.string()
					.min(1)
					.nullable()
					.optional()
					.describe(
						'A Path from workItems.listFolders. null is the top level.',
					),
				IsArchived: z
					.boolean()
					.optional()
					.describe(
						'Send false together with FolderPath to move an archived file.',
					),
			})
			.refine((v) => Object.keys(v).length > 0),
	}),
	'connectedFolders.get': z.strictObject({
		EntityType: z
			.enum([
				'Contact',
				'Organization',
				'ClientGroup',
				'WorkItem',
				'WorkItemSchedule',
			])
			.describe('What the key belongs to.'),
		entityKey: z.string().describe('12-character PermaKey of the entity.'),
	}),
	'connectedFolders.connect': z.strictObject({
		EntityType: z
			.enum([
				'Contact',
				'Organization',
				'ClientGroup',
				'WorkItem',
				'WorkItemSchedule',
			])
			.describe('What the key belongs to.'),
		body: z.union([
			z.strictObject({
				'@odata.type': z.enum(['#KarbonService.SharePointConnectedFolderDTO']),
				EntityKey: z.string().describe('12-character PermaKey of the entity.'),
				HasDecoratedName: z
					.boolean()
					.optional()
					.describe(
						'When true, auto-created child folders for work items will have a numeric suffix appended if a folder with the same name already exists (e.g. "FolderName - 1"). Relevant when connecting to a WorkItemSchedule.',
					),
				LibraryId: identifier.describe('SharePoint document library ID.'),
				FolderId: identifier.describe('Provider-native folder ID.'),
			}),
			z.strictObject({
				'@odata.type': z.enum(['#KarbonService.OneDriveConnectedFolderDTO']),
				EntityKey: z.string().describe('12-character PermaKey of the entity.'),
				HasDecoratedName: z
					.boolean()
					.optional()
					.describe(
						'When true, auto-created child folders for work items will have a numeric suffix appended if a folder with the same name already exists (e.g. "FolderName - 1"). Relevant when connecting to a WorkItemSchedule.',
					),
				DriveId: identifier.describe('OneDrive drive ID.'),
				FolderId: identifier.describe('Provider-native folder ID.'),
			}),
			z.strictObject({
				'@odata.type': z.enum(['#KarbonService.GoogleDriveConnectedFolderDTO']),
				EntityKey: z.string().describe('12-character PermaKey of the entity.'),
				HasDecoratedName: z
					.boolean()
					.optional()
					.describe(
						'When true, auto-created child folders for work items will have a numeric suffix appended if a folder with the same name already exists (e.g. "FolderName - 1"). Relevant when connecting to a WorkItemSchedule.',
					),
				FolderId: identifier.describe('Provider-native folder ID.'),
			}),
			z.strictObject({
				'@odata.type': z.enum([
					'#KarbonService.GoogleSharedDriveConnectedFolderDTO',
				]),
				EntityKey: z.string().describe('12-character PermaKey of the entity.'),
				HasDecoratedName: z
					.boolean()
					.optional()
					.describe(
						'When true, auto-created child folders for work items will have a numeric suffix appended if a folder with the same name already exists (e.g. "FolderName - 1"). Relevant when connecting to a WorkItemSchedule.',
					),
				FolderId: identifier.describe('Provider-native folder ID.'),
			}),
		]),
	}),
	'connectedFolders.disconnect': z.strictObject({
		EntityType: z
			.enum([
				'Contact',
				'Organization',
				'ClientGroup',
				'WorkItem',
				'WorkItemSchedule',
			])
			.describe('What the key belongs to.'),
		entityKey: z.string().describe('12-character PermaKey of the entity.'),
	}),
	'webhookSubscriptions.get': z.strictObject({
		WebhookType: z
			.enum([
				'Contact',
				'CustomField',
				'Work',
				'Note',
				'User',
				'Invoice',
				'EstimateSummary',
				'Multi',
			])
			.describe('Multi is the one webhook that covers several types.'),
	}),
	'webhookSubscriptions.create': z.strictObject({
		body: z
			.strictObject({
				TargetUrl: z
					.string()
					.regex(/^https:\/\//)
					.max(2000)
					.refine((value) => !masked(value), hiddenPart),
				WebhookType: z
					.enum([
						'Contact',
						'CustomField',
						'Work',
						'Note',
						'User',
						'Invoice',
						'EstimateSummary',
					])
					.optional()
					.describe('Contact also covers organizations and client groups.'),
				WebhookTypes: z
					.array(
						z.enum([
							'Contact',
							'CustomField',
							'Work',
							'Note',
							'User',
							'Invoice',
							'EstimateSummary',
						]),
					)
					.min(1)
					.optional()
					.describe('Several types in one webhook, in place of WebhookType.'),
				SigningKey: z
					.string()
					.regex(/^[A-Za-z0-9_-]{16,1024}$/)
					.describe(
						'Karbon signs each delivery with it. 16 characters or more: letters, digits, - and _.',
					),
				BatchSize: z
					.number()
					.int()
					.min(1)
					.max(100)
					.optional()
					.describe(
						'Events in one delivery. Leave it out if this plugin receives them.',
					),
				BatchMaxDelaySeconds: z.number().int().min(0).optional(),
			})
			.refine(
				(v) => (v.WebhookType === undefined) !== (v.WebhookTypes === undefined),
				{ path: ['WebhookType'] },
			),
	}),
	'webhookSubscriptions.setTypes': z.strictObject({
		body: z.strictObject({
			WebhookTypes: z
				.array(
					z.enum([
						'Contact',
						'CustomField',
						'Work',
						'Note',
						'User',
						'Invoice',
						'EstimateSummary',
					]),
				)
				.min(1),
		}),
	}),
	'webhookSubscriptions.remove': z.strictObject({
		WebhookType: z
			.enum([
				'Contact',
				'CustomField',
				'Work',
				'Note',
				'User',
				'Invoice',
				'EstimateSummary',
				'Multi',
			])
			.describe('Multi is the one webhook that covers several types.'),
	}),
};
export const karbonEndpointOutputSchemas = {
	'tenantSettings.get': z.looseObject({
		ContactTypes: z
			.array(
				z.looseObject({
					Name: z.string().nullish(),
					ContactTypeKey: z.string().nullish(),
				}),
			)
			.nullish(),
		TenantKey: z.string(),
		ClientAccessActivated: z.boolean().nullish(),
		WorkStatuses: z
			.array(
				z.looseObject({
					Name: z.string().nullish(),
					Type: z.string().nullish(),
					Children: z
						.array(
							z.looseObject({
								Name: z.string().nullish(),
								Type: z.string().nullish(),
								WorkStatusKey: z.string().nullish(),
							}),
						)
						.nullish(),
				}),
			)
			.nullish(),
		WorkTypes: z
			.array(
				z.looseObject({
					Name: z.string().nullish(),
					WorkTypeKey: z.string().nullish(),
					AvailableStatuses: z
						.looseObject({
							Primary: z.array(z.string().nullable()).nullish(),
							Secondary: z.array(z.string().nullable()).nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
		ServiceTypes: z
			.array(
				z.looseObject({
					Name: z.string().nullish(),
					ServiceTypeKey: z.string().nullish(),
					WorkTypeKeys: z.array(z.string().nullable()).nullish(),
				}),
			)
			.nullish(),
		FilingDeadlines: z
			.array(
				z.looseObject({
					Name: z.string().nullish(),
					FilingDeadlineKey: z.string().nullish(),
				}),
			)
			.nullish(),
	}),
	'contacts.list': z.looseObject({
		'@odata.context': z.string().nullish(),
		'@odata.count': z.union([z.number(), z.string()]).nullish(),
		value: z.array(
			z.looseObject({
				'@odata.type': z.string().nullish(),
				ContactKey: z.string().nullish(),
				FullName: z.string().nullish(),
				PreferredName: z.string().nullish(),
				Salutation: z.string().nullish(),
				ClientOwner: z.string().nullish(),
				ClientManager: z.string().nullish(),
				Address: z.string().nullish(),
				EmailAddress: z.string().nullish(),
				PhoneNumber: z.string().nullish(),
				RoleOrTitle: z.string().nullish(),
				ContactType: z.string().nullish(),
				UserDefinedIdentifier: z.string().nullish(),
				LastModifiedDateTime: z.string().nullish(),
			}),
		),
		'@odata.nextLink': z.string().nullish(),
	}),
	'contacts.get': z.looseObject({
		'@odata.context': z.string().nullish(),
		'@odata.type': z.string().nullish(),
		ContactKey: z.string(),
		FirstName: z.string().nullish(),
		MiddleName: z.string().nullish(),
		LastName: z.string().nullish(),
		PreferredName: z.string().nullish(),
		Salutation: z.string().nullish(),
		Suffix: z.string().nullish(),
		ClientOwner: z.string().nullish(),
		ClientManager: z.string().nullish(),
		ContactType: z.string().nullish(),
		UserDefinedIdentifier: z.string().nullish(),
		RestrictionLevel: z.string().nullish(),
		AvatarUrl: z.string().nullish(),
		LastModifiedDateTime: z.string().nullish(),
		EntityDescription: z.looseObject({ Text: z.string().nullish() }).nullish(),
		AccountingDetail: z
			.looseObject({
				ContactPermaKey: z.string().nullish(),
				OrganizationPermaKey: z.string().nullish(),
				BirthDate: z.string().nullish(),
				DeathDate: z.string().nullish(),
				Salutation: z.string().nullish(),
				Sex: z.string().nullish(),
				FinancialYearEndDay: z.union([z.number(), z.string()]).nullish(),
				FinancialYearEndMonth: z.union([z.number(), z.string()]).nullish(),
				IncorporationDate: z.string().nullish(),
				IncorporationState: z.string().nullish(),
				LegalName: z.string().nullish(),
				LineOfBusiness: z.string().nullish(),
				EntityType: z.string().nullish(),
				TaxCountryCode: z.string().nullish(),
				TradingName: z.string().nullish(),
				AnnualRevenue: z.union([z.number(), z.string()]).nullish(),
				BaseCurrency: z.string().nullish(),
				GstBasis: z.string().nullish(),
				GstPeriod: z.string().nullish(),
				IncomeTaxInstallmentPeriod: z.string().nullish(),
				IsVATRegistered: z.boolean().nullish(),
				OrganizationValuation: z.union([z.number(), z.string()]).nullish(),
				PaysTax: z.boolean().nullish(),
				PrepareGST: z.boolean().nullish(),
				ProvisionalTaxBasis: z.string().nullish(),
				ProvisionalTaxRatio: z.string().nullish(),
				RevenueModel: z.string().nullish(),
				SalesTaxBasis: z.string().nullish(),
				SalesTaxPeriod: z.string().nullish(),
				Sells: z.string().nullish(),
				DateSignedEngagement: z.string().nullish(),
				Bank: z.array(z.string().nullable()).nullish(),
				Payroll: z.array(z.string().nullable()).nullish(),
				BillPay: z.array(z.string().nullable()).nullish(),
				Benefits: z.array(z.string().nullable()).nullish(),
				Revenue: z.array(z.string().nullable()).nullish(),
				Expenses: z.array(z.string().nullable()).nullish(),
				FileManagement: z.array(z.string().nullable()).nullish(),
				Accounting: z.array(z.string().nullable()).nullish(),
				RegistrationNumbers: z
					.array(
						z.looseObject({
							RegistrationNumber: z.string().nullish(),
							Type: z.string().nullish(),
						}),
					)
					.nullish(),
				LegalFirm: z
					.looseObject({
						Name: z.string().nullish(),
						OrganizationKey: z.string().nullish(),
					})
					.nullish(),
				TaxProvider: z
					.looseObject({
						Name: z.string().nullish(),
						OrganizationKey: z.string().nullish(),
					})
					.nullish(),
				Notes: z
					.array(
						z.looseObject({
							Body: z.string().nullish(),
							Type: z.string().nullish(),
						}),
					)
					.nullish(),
				ContactKey: z.string().nullish(),
				OrganizationKey: z.string().nullish(),
			})
			.nullish(),
		BusinessCards: z
			.array(
				z.looseObject({
					BusinessCardKey: z.string().nullish(),
					EntityType: z.string().nullish(),
					EntityKey: z.string().nullish(),
					IsPrimaryCard: z.boolean().nullish(),
					OrganizationKey: z.string().nullish(),
					WebSites: z.array(z.string().nullable()).nullish(),
					EmailAddresses: z.array(z.string().nullable()).nullish(),
					RoleOrTitle: z.string().nullish(),
					FacebookLink: z.string().nullish(),
					LinkedInLink: z.string().nullish(),
					TwitterLink: z.string().nullish(),
					SkypeLink: z.string().nullish(),
					Addresses: z
						.array(
							z.looseObject({
								AddressLines: z.string().nullish(),
								City: z.string().nullish(),
								StateProvinceCounty: z.string().nullish(),
								ZipCode: z.string().nullish(),
								CountryCode: z.string().nullish(),
								Label: z.string().nullish(),
								AddressKey: z.string().nullish(),
							}),
						)
						.nullish(),
					PhoneNumbers: z
						.array(
							z.looseObject({
								Number: z.string().nullish(),
								CountryCode: z.string().nullish(),
								Label: z.string().nullish(),
								PhoneNumberKey: z.string().nullish(),
							}),
						)
						.nullish(),
				}),
			)
			.nullish(),
		ClientTeam: z
			.array(
				z.looseObject({
					MemberKey: z.string().nullish(),
					MemberType: z.string().nullish(),
					RoleType: z.string().nullish(),
				}),
			)
			.nullish(),
		ClientAccess: z
			.array(
				z.looseObject({
					ClientKey: z.string().nullish(),
					ClientType: z.string().nullish(),
					AccessLevel: z.string().nullish(),
				}),
			)
			.nullish(),
	}),
	'contacts.getByIdentifier': z.looseObject({
		'@odata.context': z.string().nullish(),
		'@odata.type': z.string().nullish(),
		ContactKey: z.string(),
		FirstName: z.string().nullish(),
		MiddleName: z.string().nullish(),
		LastName: z.string().nullish(),
		PreferredName: z.string().nullish(),
		Salutation: z.string().nullish(),
		Suffix: z.string().nullish(),
		ClientOwner: z.string().nullish(),
		ClientManager: z.string().nullish(),
		ContactType: z.string().nullish(),
		UserDefinedIdentifier: z.string().nullish(),
		RestrictionLevel: z.string().nullish(),
		AvatarUrl: z.string().nullish(),
		LastModifiedDateTime: z.string().nullish(),
		EntityDescription: z.looseObject({ Text: z.string().nullish() }).nullish(),
		AccountingDetail: z
			.looseObject({
				ContactPermaKey: z.string().nullish(),
				OrganizationPermaKey: z.string().nullish(),
				BirthDate: z.string().nullish(),
				DeathDate: z.string().nullish(),
				Salutation: z.string().nullish(),
				Sex: z.string().nullish(),
				FinancialYearEndDay: z.union([z.number(), z.string()]).nullish(),
				FinancialYearEndMonth: z.union([z.number(), z.string()]).nullish(),
				IncorporationDate: z.string().nullish(),
				IncorporationState: z.string().nullish(),
				LegalName: z.string().nullish(),
				LineOfBusiness: z.string().nullish(),
				EntityType: z.string().nullish(),
				TaxCountryCode: z.string().nullish(),
				TradingName: z.string().nullish(),
				AnnualRevenue: z.union([z.number(), z.string()]).nullish(),
				BaseCurrency: z.string().nullish(),
				GstBasis: z.string().nullish(),
				GstPeriod: z.string().nullish(),
				IncomeTaxInstallmentPeriod: z.string().nullish(),
				IsVATRegistered: z.boolean().nullish(),
				OrganizationValuation: z.union([z.number(), z.string()]).nullish(),
				PaysTax: z.boolean().nullish(),
				PrepareGST: z.boolean().nullish(),
				ProvisionalTaxBasis: z.string().nullish(),
				ProvisionalTaxRatio: z.string().nullish(),
				RevenueModel: z.string().nullish(),
				SalesTaxBasis: z.string().nullish(),
				SalesTaxPeriod: z.string().nullish(),
				Sells: z.string().nullish(),
				DateSignedEngagement: z.string().nullish(),
				Bank: z.array(z.string().nullable()).nullish(),
				Payroll: z.array(z.string().nullable()).nullish(),
				BillPay: z.array(z.string().nullable()).nullish(),
				Benefits: z.array(z.string().nullable()).nullish(),
				Revenue: z.array(z.string().nullable()).nullish(),
				Expenses: z.array(z.string().nullable()).nullish(),
				FileManagement: z.array(z.string().nullable()).nullish(),
				Accounting: z.array(z.string().nullable()).nullish(),
				RegistrationNumbers: z
					.array(
						z.looseObject({
							RegistrationNumber: z.string().nullish(),
							Type: z.string().nullish(),
						}),
					)
					.nullish(),
				LegalFirm: z
					.looseObject({
						Name: z.string().nullish(),
						OrganizationKey: z.string().nullish(),
					})
					.nullish(),
				TaxProvider: z
					.looseObject({
						Name: z.string().nullish(),
						OrganizationKey: z.string().nullish(),
					})
					.nullish(),
				Notes: z
					.array(
						z.looseObject({
							Body: z.string().nullish(),
							Type: z.string().nullish(),
						}),
					)
					.nullish(),
				ContactKey: z.string().nullish(),
				OrganizationKey: z.string().nullish(),
			})
			.nullish(),
		BusinessCards: z
			.array(
				z.looseObject({
					BusinessCardKey: z.string().nullish(),
					EntityType: z.string().nullish(),
					EntityKey: z.string().nullish(),
					IsPrimaryCard: z.boolean().nullish(),
					OrganizationKey: z.string().nullish(),
					WebSites: z.array(z.string().nullable()).nullish(),
					EmailAddresses: z.array(z.string().nullable()).nullish(),
					RoleOrTitle: z.string().nullish(),
					FacebookLink: z.string().nullish(),
					LinkedInLink: z.string().nullish(),
					TwitterLink: z.string().nullish(),
					SkypeLink: z.string().nullish(),
					Addresses: z
						.array(
							z.looseObject({
								AddressLines: z.string().nullish(),
								City: z.string().nullish(),
								StateProvinceCounty: z.string().nullish(),
								ZipCode: z.string().nullish(),
								CountryCode: z.string().nullish(),
								Label: z.string().nullish(),
								AddressKey: z.string().nullish(),
							}),
						)
						.nullish(),
					PhoneNumbers: z
						.array(
							z.looseObject({
								Number: z.string().nullish(),
								CountryCode: z.string().nullish(),
								Label: z.string().nullish(),
								PhoneNumberKey: z.string().nullish(),
							}),
						)
						.nullish(),
				}),
			)
			.nullish(),
		ClientTeam: z
			.array(
				z.looseObject({
					MemberKey: z.string().nullish(),
					MemberType: z.string().nullish(),
					RoleType: z.string().nullish(),
				}),
			)
			.nullish(),
		ClientAccess: z
			.array(
				z.looseObject({
					ClientKey: z.string().nullish(),
					ClientType: z.string().nullish(),
					AccessLevel: z.string().nullish(),
				}),
			)
			.nullish(),
	}),
	'contacts.listFiles': z.looseObject({
		'@odata.count': z.union([z.number(), z.string()]).nullish(),
		'@odata.nextLink': z.string().nullish(),
		value: z.array(
			z.looseObject({
				FileContextKey: z.string().nullish(),
				Source: z.string().nullish(),
				FileName: z.string().nullish(),
				FileSize: z.union([z.number(), z.string()]).nullish(),
				MimeType: z.string().nullish(),
				DownloadUrl: z.string().nullish(),
				DateCreated: z.string().nullish(),
				IsArchived: z.boolean().nullish(),
				IsShared: z.boolean().nullish(),
				FolderPath: z.string().nullish(),
			}),
		),
	}),
	'organizations.list': z.looseObject({
		'@odata.context': z.string().nullish(),
		'@odata.count': z.union([z.number(), z.string()]).nullish(),
		value: z.array(
			z.looseObject({
				'@odata.type': z.string().nullish(),
				OrganizationKey: z.string().nullish(),
				FullName: z.string().nullish(),
				PhoneNumber: z.string().nullish(),
				EmailAddress: z.string().nullish(),
				Website: z.string().nullish(),
				ContactType: z.string().nullish(),
				LastModifiedDateTime: z.string().nullish(),
				UserDefinedIdentifier: z.string().nullish(),
			}),
		),
		'@odata.nextLink': z.string().nullish(),
	}),
	'organizations.get': z.looseObject({
		ClientTeam: z
			.array(
				z.looseObject({
					MemberKey: z.string().nullish(),
					MemberType: z.string().nullish(),
					RoleType: z.string().nullish(),
				}),
			)
			.nullish(),
		Contacts: z
			.array(
				z.looseObject({
					ContactKey: z.string().nullish(),
					FullName: z.string().nullish(),
					PreferredName: z.string().nullish(),
					Salutation: z.string().nullish(),
					ClientOwner: z.string().nullish(),
					ClientManager: z.string().nullish(),
					Address: z.string().nullish(),
					EmailAddress: z.string().nullish(),
					PhoneNumber: z.string().nullable().nullish(),
					RoleOrTitle: z.string().nullish(),
					UserDefinedIdentifier: z.string().nullish(),
					LastModifiedDateTime: z.string().nullish(),
				}),
			)
			.nullish(),
		BusinessCards: z
			.array(
				z.looseObject({
					BusinessCardKey: z.string().nullish(),
					EntityType: z.string().nullish(),
					EntityKey: z.string().nullish(),
					IsPrimaryCard: z.boolean().nullish(),
					OrganizationKey: z.string().nullish(),
					WebSites: z.array(z.string().nullable()).nullish(),
					EmailAddresses: z.array(z.string().nullable()).nullish(),
					RoleOrTitle: z.string().nullish(),
					FacebookLink: z.string().nullish(),
					LinkedInLink: z.string().nullish(),
					TwitterLink: z.string().nullish(),
					SkypeLink: z.string().nullish(),
					Addresses: z
						.array(
							z.looseObject({
								AddressLines: z.string().nullish(),
								City: z.string().nullish(),
								StateProvinceCounty: z.string().nullish(),
								ZipCode: z.string().nullish(),
								CountryCode: z.string().nullish(),
								Label: z.string().nullish(),
								AddressKey: z.string().nullish(),
							}),
						)
						.nullish(),
					PhoneNumbers: z
						.array(
							z.looseObject({
								Number: z.string().nullish(),
								CountryCode: z.string().nullish(),
								Label: z.string().nullish(),
								PhoneNumberKey: z.string().nullish(),
							}),
						)
						.nullish(),
				}),
			)
			.nullish(),
		'@odata.context': z.string().nullish(),
		'@odata.type': z.string().nullish(),
		OrganizationKey: z.string(),
		FullName: z.string().nullish(),
		ClientOwner: z.string().nullish(),
		ClientManager: z.string().nullish(),
		ContactType: z.string().nullish(),
		UserDefinedIdentifier: z.string().nullish(),
		RestrictionLevel: z.string().nullish(),
		LastModifiedDateTime: z.string().nullish(),
		EntityDescription: z.looseObject({ Text: z.string().nullish() }).nullish(),
		AccountingDetail: z
			.looseObject({
				ContactPermaKey: z.string().nullish(),
				OrganizationPermaKey: z.string().nullish(),
				BirthDate: z.string().nullish(),
				DeathDate: z.string().nullish(),
				Salutation: z.string().nullish(),
				Sex: z.string().nullish(),
				FinancialYearEndDay: z.union([z.number(), z.string()]).nullish(),
				FinancialYearEndMonth: z.union([z.number(), z.string()]).nullish(),
				IncorporationDate: z.string().nullish(),
				IncorporationState: z.string().nullish(),
				LegalName: z.string().nullish(),
				LineOfBusiness: z.string().nullish(),
				EntityType: z.string().nullish(),
				TaxCountryCode: z.string().nullish(),
				TradingName: z.string().nullish(),
				AnnualRevenue: z.union([z.number(), z.string()]).nullish(),
				BaseCurrency: z.string().nullish(),
				GstBasis: z.string().nullish(),
				GstPeriod: z.string().nullish(),
				IncomeTaxInstallmentPeriod: z.string().nullish(),
				IsVATRegistered: z.boolean().nullish(),
				OrganizationValuation: z.union([z.number(), z.string()]).nullish(),
				PaysTax: z.boolean().nullish(),
				PrepareGST: z.boolean().nullish(),
				ProvisionalTaxBasis: z.string().nullish(),
				ProvisionalTaxRatio: z.string().nullish(),
				RevenueModel: z.string().nullish(),
				SalesTaxBasis: z.string().nullish(),
				SalesTaxPeriod: z.string().nullish(),
				Sells: z.string().nullish(),
				DateSignedEngagement: z.string().nullish(),
				Bank: z.array(z.string().nullable()).nullish(),
				Payroll: z.array(z.string().nullable()).nullish(),
				BillPay: z.array(z.string().nullable()).nullish(),
				Benefits: z.array(z.string().nullable()).nullish(),
				Revenue: z.array(z.string().nullable()).nullish(),
				Expenses: z.array(z.string().nullable()).nullish(),
				FileManagement: z.array(z.string().nullable()).nullish(),
				Accounting: z.array(z.string().nullable()).nullish(),
				RegistrationNumbers: z
					.array(
						z.looseObject({
							RegistrationNumber: z.string().nullish(),
							Type: z.string().nullish(),
						}),
					)
					.nullish(),
				LegalFirm: z
					.looseObject({
						Name: z.string().nullish(),
						OrganizationKey: z.string().nullish(),
					})
					.nullish(),
				TaxProvider: z
					.looseObject({
						Name: z.string().nullish(),
						OrganizationKey: z.string().nullish(),
					})
					.nullish(),
				Notes: z
					.array(
						z.looseObject({
							Body: z.string().nullish(),
							Type: z.string().nullish(),
						}),
					)
					.nullish(),
				ContactKey: z.string().nullish(),
				OrganizationKey: z.string().nullish(),
			})
			.nullish(),
	}),
	'organizations.getByIdentifier': z.looseObject({
		BusinessCards: z
			.array(
				z.looseObject({
					BusinessCardKey: z.string().nullish(),
					EntityType: z.string().nullish(),
					EntityKey: z.string().nullish(),
					IsPrimaryCard: z.boolean().nullish(),
					OrganizationKey: z.string().nullish(),
					WebSites: z.array(z.string().nullable()).nullish(),
					EmailAddresses: z.array(z.string().nullable()).nullish(),
					RoleOrTitle: z.string().nullish(),
					FacebookLink: z.string().nullish(),
					LinkedInLink: z.string().nullish(),
					TwitterLink: z.string().nullish(),
					SkypeLink: z.string().nullish(),
					Addresses: z
						.array(
							z.looseObject({
								AddressLines: z.string().nullish(),
								City: z.string().nullish(),
								StateProvinceCounty: z.string().nullish(),
								ZipCode: z.string().nullish(),
								CountryCode: z.string().nullish(),
								Label: z.string().nullish(),
								AddressKey: z.string().nullish(),
							}),
						)
						.nullish(),
					PhoneNumbers: z
						.array(
							z.looseObject({
								Number: z.string().nullish(),
								CountryCode: z.string().nullish(),
								Label: z.string().nullish(),
								PhoneNumberKey: z.string().nullish(),
							}),
						)
						.nullish(),
				}),
			)
			.nullish(),
		'@odata.context': z.string().nullish(),
		'@odata.type': z.string().nullish(),
		OrganizationKey: z.string(),
		FullName: z.string().nullish(),
		ClientOwner: z.string().nullish(),
		ClientManager: z.string().nullish(),
		ContactType: z.string().nullish(),
		UserDefinedIdentifier: z.string().nullish(),
		RestrictionLevel: z.string().nullish(),
		LastModifiedDateTime: z.string().nullish(),
		EntityDescription: z.looseObject({ Text: z.string().nullish() }).nullish(),
		AccountingDetail: z
			.looseObject({
				ContactPermaKey: z.string().nullish(),
				OrganizationPermaKey: z.string().nullish(),
				BirthDate: z.string().nullish(),
				DeathDate: z.string().nullish(),
				Salutation: z.string().nullish(),
				Sex: z.string().nullish(),
				FinancialYearEndDay: z.union([z.number(), z.string()]).nullish(),
				FinancialYearEndMonth: z.union([z.number(), z.string()]).nullish(),
				IncorporationDate: z.string().nullish(),
				IncorporationState: z.string().nullish(),
				LegalName: z.string().nullish(),
				LineOfBusiness: z.string().nullish(),
				EntityType: z.string().nullish(),
				TaxCountryCode: z.string().nullish(),
				TradingName: z.string().nullish(),
				AnnualRevenue: z.union([z.number(), z.string()]).nullish(),
				BaseCurrency: z.string().nullish(),
				GstBasis: z.string().nullish(),
				GstPeriod: z.string().nullish(),
				IncomeTaxInstallmentPeriod: z.string().nullish(),
				IsVATRegistered: z.boolean().nullish(),
				OrganizationValuation: z.union([z.number(), z.string()]).nullish(),
				PaysTax: z.boolean().nullish(),
				PrepareGST: z.boolean().nullish(),
				ProvisionalTaxBasis: z.string().nullish(),
				ProvisionalTaxRatio: z.string().nullish(),
				RevenueModel: z.string().nullish(),
				SalesTaxBasis: z.string().nullish(),
				SalesTaxPeriod: z.string().nullish(),
				Sells: z.string().nullish(),
				DateSignedEngagement: z.string().nullish(),
				Bank: z.array(z.string().nullable()).nullish(),
				Payroll: z.array(z.string().nullable()).nullish(),
				BillPay: z.array(z.string().nullable()).nullish(),
				Benefits: z.array(z.string().nullable()).nullish(),
				Revenue: z.array(z.string().nullable()).nullish(),
				Expenses: z.array(z.string().nullable()).nullish(),
				FileManagement: z.array(z.string().nullable()).nullish(),
				Accounting: z.array(z.string().nullable()).nullish(),
				RegistrationNumbers: z
					.array(
						z.looseObject({
							RegistrationNumber: z.string().nullish(),
							Type: z.string().nullish(),
						}),
					)
					.nullish(),
				LegalFirm: z
					.looseObject({
						Name: z.string().nullish(),
						OrganizationKey: z.string().nullish(),
					})
					.nullish(),
				TaxProvider: z
					.looseObject({
						Name: z.string().nullish(),
						OrganizationKey: z.string().nullish(),
					})
					.nullish(),
				Notes: z
					.array(
						z.looseObject({
							Body: z.string().nullish(),
							Type: z.string().nullish(),
						}),
					)
					.nullish(),
				ContactKey: z.string().nullish(),
				OrganizationKey: z.string().nullish(),
			})
			.nullish(),
	}),
	'organizations.listFiles': z.looseObject({
		'@odata.count': z.union([z.number(), z.string()]).nullish(),
		'@odata.nextLink': z.string().nullish(),
		value: z.array(
			z.looseObject({
				FileContextKey: z.string().nullish(),
				Source: z.string().nullish(),
				FileName: z.string().nullish(),
				FileSize: z.union([z.number(), z.string()]).nullish(),
				MimeType: z.string().nullish(),
				DownloadUrl: z.string().nullish(),
				DateCreated: z.string().nullish(),
				IsArchived: z.boolean().nullish(),
				IsShared: z.boolean().nullish(),
				FolderPath: z.string().nullish(),
			}),
		),
	}),
	'clientGroups.list': z.looseObject({
		'@odata.context': z.string().nullish(),
		'@odata.count': z.union([z.number(), z.string()]).nullish(),
		value: z.array(
			z.looseObject({
				'@odata.type': z.string().nullish(),
				FullName: z.string().nullish(),
				PhoneNumber: z.string().nullish(),
				Website: z.string().nullish(),
				LastModifiedDateTime: z.string().nullish(),
				ClientGroupKey: z.string().nullish(),
			}),
		),
		'@odata.nextLink': z.string().nullish(),
	}),
	'clientGroups.get': z.looseObject({
		ClientTeam: z
			.array(
				z.looseObject({
					MemberKey: z.string().nullish(),
					MemberType: z.string().nullish(),
					RoleType: z.string().nullish(),
				}),
			)
			.nullish(),
		BusinessCard: z
			.looseObject({
				BusinessCardKey: z.string().nullish(),
				EntityType: z.string().nullish(),
				EntityKey: z.string().nullish(),
				IsPrimaryCard: z.boolean().nullish(),
				WebSites: z.array(z.string().nullable()).nullish(),
				EmailAddresses: z.array(z.string().nullable()).nullish(),
				OrganizationKey: z.string().nullish(),
				RoleOrTitle: z.string().nullish(),
				FacebookLink: z.string().nullish(),
				LinkedInLink: z.string().nullish(),
				TwitterLink: z.string().nullish(),
				SkypeLink: z.string().nullish(),
				Addresses: z
					.array(
						z.looseObject({
							AddressKey: z.string().nullish(),
							AddressLines: z.string().nullish(),
							City: z.string().nullish(),
							StateProvinceCounty: z.string().nullish(),
							ZipCode: z.string().nullish(),
							CountryCode: z.string().nullish(),
							Label: z.string().nullish(),
						}),
					)
					.nullish(),
				PhoneNumbers: z
					.array(
						z.looseObject({
							PhoneNumberKey: z.string().nullish(),
							Number: z.string().nullish(),
							CountryCode: z.string().nullish(),
							Label: z.string().nullish(),
						}),
					)
					.nullish(),
			})
			.nullish(),
		AccountingDetails: z.string().nullish(),
		'@odata.context': z.string().nullish(),
		'@odata.type': z.string().nullish(),
		ClientGroupKey: z.string(),
		FullName: z.string().nullish(),
		ClientOwner: z.string().nullish(),
		ClientManager: z.string().nullish(),
		ContactType: z.string().nullish(),
		UserDefinedIdentifier: z.string().nullish(),
		RestrictionLevel: z.string().nullish(),
		PrimaryContact: z.string().nullish(),
		LastModifiedDateTime: z.string().nullish(),
		Members: z
			.array(
				z.looseObject({
					ContactKey: z.string().nullish(),
					OrganizationKey: z.string().nullish(),
				}),
			)
			.nullish(),
		EntityDescription: z.looseObject({ Text: z.string().nullish() }).nullish(),
	}),
	'clientGroups.getByIdentifier': z.looseObject({
		ClientTeam: z
			.array(
				z.looseObject({
					MemberKey: z.string().nullish(),
					MemberType: z.string().nullish(),
					RoleType: z.string().nullish(),
				}),
			)
			.nullish(),
		BusinessCard: z
			.looseObject({
				BusinessCardKey: z.string().nullish(),
				EntityType: z.string().nullish(),
				EntityKey: z.string().nullish(),
				IsPrimaryCard: z.boolean().nullish(),
				WebSites: z.array(z.string().nullable()).nullish(),
				EmailAddresses: z.array(z.string().nullable()).nullish(),
				OrganizationKey: z.string().nullish(),
				RoleOrTitle: z.string().nullish(),
				FacebookLink: z.string().nullish(),
				LinkedInLink: z.string().nullish(),
				TwitterLink: z.string().nullish(),
				SkypeLink: z.string().nullish(),
				Addresses: z
					.array(
						z.looseObject({
							AddressKey: z.string().nullish(),
							AddressLines: z.string().nullish(),
							City: z.string().nullish(),
							StateProvinceCounty: z.string().nullish(),
							ZipCode: z.string().nullish(),
							CountryCode: z.string().nullish(),
							Label: z.string().nullish(),
						}),
					)
					.nullish(),
				PhoneNumbers: z
					.array(
						z.looseObject({
							PhoneNumberKey: z.string().nullish(),
							Number: z.string().nullish(),
							CountryCode: z.string().nullish(),
							Label: z.string().nullish(),
						}),
					)
					.nullish(),
			})
			.nullish(),
		AccountingDetails: z.string().nullish(),
		'@odata.context': z.string().nullish(),
		'@odata.type': z.string().nullish(),
		ClientGroupKey: z.string(),
		FullName: z.string().nullish(),
		ClientOwner: z.string().nullish(),
		ClientManager: z.string().nullish(),
		ContactType: z.string().nullish(),
		UserDefinedIdentifier: z.string().nullish(),
		RestrictionLevel: z.string().nullish(),
		PrimaryContact: z.string().nullish(),
		LastModifiedDateTime: z.string().nullish(),
		Members: z
			.array(
				z.looseObject({
					ContactKey: z.string().nullish(),
					OrganizationKey: z.string().nullish(),
				}),
			)
			.nullish(),
		EntityDescription: z.looseObject({ Text: z.string().nullish() }).nullish(),
	}),
	'clientGroups.listFiles': z.looseObject({
		'@odata.count': z.union([z.number(), z.string()]).nullish(),
		'@odata.nextLink': z.string().nullish(),
		value: z.array(
			z.looseObject({
				FileContextKey: z.string().nullish(),
				Source: z.string().nullish(),
				FileName: z.string().nullish(),
				FileSize: z.union([z.number(), z.string()]).nullish(),
				MimeType: z.string().nullish(),
				DownloadUrl: z.string().nullish(),
				DateCreated: z.string().nullish(),
				IsArchived: z.boolean().nullish(),
				IsShared: z.boolean().nullish(),
				FolderPath: z.string().nullish(),
			}),
		),
	}),
	'contacts.create': z.looseObject({
		'@odata.context': z.string().nullish(),
		'@odata.type': z.string().nullish(),
		ContactKey: z.string(),
		FirstName: z.string().nullish(),
		MiddleName: z.string().nullish(),
		LastName: z.string().nullish(),
		PreferredName: z.string().nullish(),
		Salutation: z.string().nullish(),
		Suffix: z.string().nullish(),
		ClientOwner: z.string().nullish(),
		ClientManager: z.string().nullish(),
		ContactType: z.string().nullish(),
		UserDefinedIdentifier: z.string().nullish(),
		RestrictionLevel: z.string().nullish(),
		AvatarUrl: z.string().nullish(),
		LastModifiedDateTime: z.string().nullish(),
		EntityDescription: z.looseObject({ Text: z.string().nullish() }).nullish(),
		AccountingDetail: z
			.looseObject({
				ContactPermaKey: z.string().nullish(),
				OrganizationPermaKey: z.string().nullish(),
				BirthDate: z.string().nullish(),
				DeathDate: z.string().nullish(),
				Salutation: z.string().nullish(),
				Sex: z.string().nullish(),
				FinancialYearEndDay: z.union([z.number(), z.string()]).nullish(),
				FinancialYearEndMonth: z.union([z.number(), z.string()]).nullish(),
				IncorporationDate: z.string().nullish(),
				IncorporationState: z.string().nullish(),
				LegalName: z.string().nullish(),
				LineOfBusiness: z.string().nullish(),
				EntityType: z.string().nullish(),
				TaxCountryCode: z.string().nullish(),
				TradingName: z.string().nullish(),
				AnnualRevenue: z.union([z.number(), z.string()]).nullish(),
				BaseCurrency: z.string().nullish(),
				GstBasis: z.string().nullish(),
				GstPeriod: z.string().nullish(),
				IncomeTaxInstallmentPeriod: z.string().nullish(),
				IsVATRegistered: z.boolean().nullish(),
				OrganizationValuation: z.union([z.number(), z.string()]).nullish(),
				PaysTax: z.boolean().nullish(),
				PrepareGST: z.boolean().nullish(),
				ProvisionalTaxBasis: z.string().nullish(),
				ProvisionalTaxRatio: z.string().nullish(),
				RevenueModel: z.string().nullish(),
				SalesTaxBasis: z.string().nullish(),
				SalesTaxPeriod: z.string().nullish(),
				Sells: z.string().nullish(),
				DateSignedEngagement: z.string().nullish(),
				Bank: z.array(z.string().nullable()).nullish(),
				Payroll: z.array(z.string().nullable()).nullish(),
				BillPay: z.array(z.string().nullable()).nullish(),
				Benefits: z.array(z.string().nullable()).nullish(),
				Revenue: z.array(z.string().nullable()).nullish(),
				Expenses: z.array(z.string().nullable()).nullish(),
				FileManagement: z.array(z.string().nullable()).nullish(),
				Accounting: z.array(z.string().nullable()).nullish(),
				RegistrationNumbers: z
					.array(
						z.looseObject({
							RegistrationNumber: z.string().nullish(),
							Type: z.string().nullish(),
						}),
					)
					.nullish(),
				LegalFirm: z
					.looseObject({
						Name: z.string().nullish(),
						OrganizationKey: z.string().nullish(),
					})
					.nullish(),
				TaxProvider: z
					.looseObject({
						Name: z.string().nullish(),
						OrganizationKey: z.string().nullish(),
					})
					.nullish(),
				Notes: z
					.array(
						z.looseObject({
							Body: z.string().nullish(),
							Type: z.string().nullish(),
						}),
					)
					.nullish(),
				ContactKey: z.string().nullish(),
				OrganizationKey: z.string().nullish(),
			})
			.nullish(),
		BusinessCards: z
			.array(
				z.looseObject({
					BusinessCardKey: z.string().nullish(),
					EntityType: z.string().nullish(),
					EntityKey: z.string().nullish(),
					IsPrimaryCard: z.boolean().nullish(),
					OrganizationKey: z.string().nullish(),
					WebSites: z.array(z.string().nullable()).nullish(),
					EmailAddresses: z.array(z.string().nullable()).nullish(),
					RoleOrTitle: z.string().nullish(),
					FacebookLink: z.string().nullish(),
					LinkedInLink: z.string().nullish(),
					TwitterLink: z.string().nullish(),
					SkypeLink: z.string().nullish(),
					Addresses: z
						.array(
							z.looseObject({
								AddressLines: z.string().nullish(),
								City: z.string().nullish(),
								StateProvinceCounty: z.string().nullish(),
								ZipCode: z.string().nullish(),
								CountryCode: z.string().nullish(),
								Label: z.string().nullish(),
								AddressKey: z.string().nullish(),
							}),
						)
						.nullish(),
					PhoneNumbers: z
						.array(
							z.looseObject({
								Number: z.string().nullish(),
								CountryCode: z.string().nullish(),
								Label: z.string().nullish(),
								PhoneNumberKey: z.string().nullish(),
							}),
						)
						.nullish(),
				}),
			)
			.nullish(),
		ClientTeam: z
			.array(
				z.looseObject({
					MemberKey: z.string().nullish(),
					MemberType: z.string().nullish(),
					RoleType: z.string().nullish(),
				}),
			)
			.nullish(),
		ClientAccess: z
			.array(
				z.looseObject({
					ClientKey: z.string().nullish(),
					ClientType: z.string().nullish(),
					AccessLevel: z.string().nullish(),
				}),
			)
			.nullish(),
	}),
	'contacts.createRestricted': z.looseObject({
		'@odata.context': z.string().nullish(),
		'@odata.type': z.string().nullish(),
		ContactKey: z.string(),
		FirstName: z.string().nullish(),
		MiddleName: z.string().nullish(),
		LastName: z.string().nullish(),
		PreferredName: z.string().nullish(),
		Salutation: z.string().nullish(),
		Suffix: z.string().nullish(),
		ClientOwner: z.string().nullish(),
		ClientManager: z.string().nullish(),
		ContactType: z.string().nullish(),
		UserDefinedIdentifier: z.string().nullish(),
		RestrictionLevel: z.string().nullish(),
		AvatarUrl: z.string().nullish(),
		LastModifiedDateTime: z.string().nullish(),
		EntityDescription: z.looseObject({ Text: z.string().nullish() }).nullish(),
		AccountingDetail: z
			.looseObject({
				ContactPermaKey: z.string().nullish(),
				OrganizationPermaKey: z.string().nullish(),
				BirthDate: z.string().nullish(),
				DeathDate: z.string().nullish(),
				Salutation: z.string().nullish(),
				Sex: z.string().nullish(),
				FinancialYearEndDay: z.union([z.number(), z.string()]).nullish(),
				FinancialYearEndMonth: z.union([z.number(), z.string()]).nullish(),
				IncorporationDate: z.string().nullish(),
				IncorporationState: z.string().nullish(),
				LegalName: z.string().nullish(),
				LineOfBusiness: z.string().nullish(),
				EntityType: z.string().nullish(),
				TaxCountryCode: z.string().nullish(),
				TradingName: z.string().nullish(),
				AnnualRevenue: z.union([z.number(), z.string()]).nullish(),
				BaseCurrency: z.string().nullish(),
				GstBasis: z.string().nullish(),
				GstPeriod: z.string().nullish(),
				IncomeTaxInstallmentPeriod: z.string().nullish(),
				IsVATRegistered: z.boolean().nullish(),
				OrganizationValuation: z.union([z.number(), z.string()]).nullish(),
				PaysTax: z.boolean().nullish(),
				PrepareGST: z.boolean().nullish(),
				ProvisionalTaxBasis: z.string().nullish(),
				ProvisionalTaxRatio: z.string().nullish(),
				RevenueModel: z.string().nullish(),
				SalesTaxBasis: z.string().nullish(),
				SalesTaxPeriod: z.string().nullish(),
				Sells: z.string().nullish(),
				DateSignedEngagement: z.string().nullish(),
				Bank: z.array(z.string().nullable()).nullish(),
				Payroll: z.array(z.string().nullable()).nullish(),
				BillPay: z.array(z.string().nullable()).nullish(),
				Benefits: z.array(z.string().nullable()).nullish(),
				Revenue: z.array(z.string().nullable()).nullish(),
				Expenses: z.array(z.string().nullable()).nullish(),
				FileManagement: z.array(z.string().nullable()).nullish(),
				Accounting: z.array(z.string().nullable()).nullish(),
				RegistrationNumbers: z
					.array(
						z.looseObject({
							RegistrationNumber: z.string().nullish(),
							Type: z.string().nullish(),
						}),
					)
					.nullish(),
				LegalFirm: z
					.looseObject({
						Name: z.string().nullish(),
						OrganizationKey: z.string().nullish(),
					})
					.nullish(),
				TaxProvider: z
					.looseObject({
						Name: z.string().nullish(),
						OrganizationKey: z.string().nullish(),
					})
					.nullish(),
				Notes: z
					.array(
						z.looseObject({
							Body: z.string().nullish(),
							Type: z.string().nullish(),
						}),
					)
					.nullish(),
				ContactKey: z.string().nullish(),
				OrganizationKey: z.string().nullish(),
			})
			.nullish(),
		BusinessCards: z
			.array(
				z.looseObject({
					BusinessCardKey: z.string().nullish(),
					EntityType: z.string().nullish(),
					EntityKey: z.string().nullish(),
					IsPrimaryCard: z.boolean().nullish(),
					OrganizationKey: z.string().nullish(),
					WebSites: z.array(z.string().nullable()).nullish(),
					EmailAddresses: z.array(z.string().nullable()).nullish(),
					RoleOrTitle: z.string().nullish(),
					FacebookLink: z.string().nullish(),
					LinkedInLink: z.string().nullish(),
					TwitterLink: z.string().nullish(),
					SkypeLink: z.string().nullish(),
					Addresses: z
						.array(
							z.looseObject({
								AddressLines: z.string().nullish(),
								City: z.string().nullish(),
								StateProvinceCounty: z.string().nullish(),
								ZipCode: z.string().nullish(),
								CountryCode: z.string().nullish(),
								Label: z.string().nullish(),
								AddressKey: z.string().nullish(),
							}),
						)
						.nullish(),
					PhoneNumbers: z
						.array(
							z.looseObject({
								Number: z.string().nullish(),
								CountryCode: z.string().nullish(),
								Label: z.string().nullish(),
								PhoneNumberKey: z.string().nullish(),
							}),
						)
						.nullish(),
				}),
			)
			.nullish(),
		ClientTeam: z
			.array(
				z.looseObject({
					MemberKey: z.string().nullish(),
					MemberType: z.string().nullish(),
					RoleType: z.string().nullish(),
				}),
			)
			.nullish(),
		ClientAccess: z
			.array(
				z.looseObject({
					ClientKey: z.string().nullish(),
					ClientType: z.string().nullish(),
					AccessLevel: z.string().nullish(),
				}),
			)
			.nullish(),
	}),
	'contacts.update': z.looseObject({
		'@odata.context': z.string().nullish(),
		'@odata.type': z.string().nullish(),
		ContactKey: z.string().nullish(),
		FirstName: z.string().nullish(),
		MiddleName: z.string().nullish(),
		LastName: z.string().nullish(),
		PreferredName: z.string().nullish(),
		Salutation: z.string().nullish(),
		Suffix: z.string().nullish(),
		ClientOwner: z.string().nullish(),
		ClientManager: z.string().nullish(),
		ContactType: z.string().nullish(),
		UserDefinedIdentifier: z.string().nullish(),
		RestrictionLevel: z.string().nullish(),
		AvatarUrl: z.string().nullish(),
		LastModifiedDateTime: z.string().nullish(),
		EntityDescription: z.looseObject({ Text: z.string().nullish() }).nullish(),
		AccountingDetail: z.string().nullish(),
	}),
	'contacts.setRestrictionLevel': z.looseObject({
		'@odata.context': z.string().nullish(),
		'@odata.type': z.string().nullish(),
		ContactKey: z.string().nullish(),
		FirstName: z.string().nullish(),
		MiddleName: z.string().nullish(),
		LastName: z.string().nullish(),
		PreferredName: z.string().nullish(),
		Salutation: z.string().nullish(),
		Suffix: z.string().nullish(),
		ClientOwner: z.string().nullish(),
		ClientManager: z.string().nullish(),
		ContactType: z.string().nullish(),
		UserDefinedIdentifier: z.string().nullish(),
		RestrictionLevel: z.string().nullish(),
		AvatarUrl: z.string().nullish(),
		LastModifiedDateTime: z.string().nullish(),
		EntityDescription: z.looseObject({ Text: z.string().nullish() }).nullish(),
		AccountingDetail: z.string().nullish(),
	}),
	'contacts.replace': z.null(),
	'organizations.create': z.looseObject({
		'@odata.context': z.string().nullish(),
		'@odata.type': z.string().nullish(),
		OrganizationKey: z.string(),
		FullName: z.string().nullish(),
		ClientOwner: z.string().nullish(),
		ClientManager: z.string().nullish(),
		ContactType: z.string().nullish(),
		UserDefinedIdentifier: z.string().nullish(),
		RestrictionLevel: z.string().nullish(),
		LastModifiedDateTime: z.string().nullish(),
		EntityDescription: z.looseObject({ Text: z.string().nullish() }).nullish(),
		AccountingDetail: z
			.looseObject({
				ContactPermaKey: z.string().nullish(),
				OrganizationPermaKey: z.string().nullish(),
				BirthDate: z.string().nullish(),
				DeathDate: z.string().nullish(),
				Salutation: z.string().nullish(),
				Sex: z.string().nullish(),
				FinancialYearEndDay: z.union([z.number(), z.string()]).nullish(),
				FinancialYearEndMonth: z.union([z.number(), z.string()]).nullish(),
				IncorporationDate: z.string().nullish(),
				IncorporationState: z.string().nullish(),
				LegalName: z.string().nullish(),
				LineOfBusiness: z.string().nullish(),
				EntityType: z.string().nullish(),
				TaxCountryCode: z.string().nullish(),
				TradingName: z.string().nullish(),
				AnnualRevenue: z.union([z.number(), z.string()]).nullish(),
				BaseCurrency: z.string().nullish(),
				GstBasis: z.string().nullish(),
				GstPeriod: z.string().nullish(),
				IncomeTaxInstallmentPeriod: z.string().nullish(),
				IsVATRegistered: z.boolean().nullish(),
				OrganizationValuation: z.union([z.number(), z.string()]).nullish(),
				PaysTax: z.boolean().nullish(),
				PrepareGST: z.boolean().nullish(),
				ProvisionalTaxBasis: z.string().nullish(),
				ProvisionalTaxRatio: z.string().nullish(),
				RevenueModel: z.string().nullish(),
				SalesTaxBasis: z.string().nullish(),
				SalesTaxPeriod: z.string().nullish(),
				Sells: z.string().nullish(),
				DateSignedEngagement: z.string().nullish(),
				Bank: z.array(z.string().nullable()).nullish(),
				Payroll: z.array(z.string().nullable()).nullish(),
				BillPay: z.array(z.string().nullable()).nullish(),
				Benefits: z.array(z.string().nullable()).nullish(),
				Revenue: z.array(z.string().nullable()).nullish(),
				Expenses: z.array(z.string().nullable()).nullish(),
				FileManagement: z.array(z.string().nullable()).nullish(),
				Accounting: z.array(z.string().nullable()).nullish(),
				RegistrationNumbers: z
					.array(
						z.looseObject({
							RegistrationNumber: z.string().nullish(),
							Type: z.string().nullish(),
						}),
					)
					.nullish(),
				LegalFirm: z
					.looseObject({
						Name: z.string().nullish(),
						OrganizationKey: z.string().nullish(),
					})
					.nullish(),
				TaxProvider: z
					.looseObject({
						Name: z.string().nullish(),
						OrganizationKey: z.string().nullish(),
					})
					.nullish(),
				Notes: z
					.array(
						z.looseObject({
							Body: z.string().nullish(),
							Type: z.string().nullish(),
						}),
					)
					.nullish(),
				ContactKey: z.string().nullish(),
				OrganizationKey: z.string().nullish(),
			})
			.nullish(),
	}),
	'organizations.createRestricted': z.looseObject({
		'@odata.context': z.string().nullish(),
		'@odata.type': z.string().nullish(),
		OrganizationKey: z.string(),
		FullName: z.string().nullish(),
		ClientOwner: z.string().nullish(),
		ClientManager: z.string().nullish(),
		ContactType: z.string().nullish(),
		UserDefinedIdentifier: z.string().nullish(),
		RestrictionLevel: z.string().nullish(),
		LastModifiedDateTime: z.string().nullish(),
		EntityDescription: z.looseObject({ Text: z.string().nullish() }).nullish(),
		AccountingDetail: z
			.looseObject({
				ContactPermaKey: z.string().nullish(),
				OrganizationPermaKey: z.string().nullish(),
				BirthDate: z.string().nullish(),
				DeathDate: z.string().nullish(),
				Salutation: z.string().nullish(),
				Sex: z.string().nullish(),
				FinancialYearEndDay: z.union([z.number(), z.string()]).nullish(),
				FinancialYearEndMonth: z.union([z.number(), z.string()]).nullish(),
				IncorporationDate: z.string().nullish(),
				IncorporationState: z.string().nullish(),
				LegalName: z.string().nullish(),
				LineOfBusiness: z.string().nullish(),
				EntityType: z.string().nullish(),
				TaxCountryCode: z.string().nullish(),
				TradingName: z.string().nullish(),
				AnnualRevenue: z.union([z.number(), z.string()]).nullish(),
				BaseCurrency: z.string().nullish(),
				GstBasis: z.string().nullish(),
				GstPeriod: z.string().nullish(),
				IncomeTaxInstallmentPeriod: z.string().nullish(),
				IsVATRegistered: z.boolean().nullish(),
				OrganizationValuation: z.union([z.number(), z.string()]).nullish(),
				PaysTax: z.boolean().nullish(),
				PrepareGST: z.boolean().nullish(),
				ProvisionalTaxBasis: z.string().nullish(),
				ProvisionalTaxRatio: z.string().nullish(),
				RevenueModel: z.string().nullish(),
				SalesTaxBasis: z.string().nullish(),
				SalesTaxPeriod: z.string().nullish(),
				Sells: z.string().nullish(),
				DateSignedEngagement: z.string().nullish(),
				Bank: z.array(z.string().nullable()).nullish(),
				Payroll: z.array(z.string().nullable()).nullish(),
				BillPay: z.array(z.string().nullable()).nullish(),
				Benefits: z.array(z.string().nullable()).nullish(),
				Revenue: z.array(z.string().nullable()).nullish(),
				Expenses: z.array(z.string().nullable()).nullish(),
				FileManagement: z.array(z.string().nullable()).nullish(),
				Accounting: z.array(z.string().nullable()).nullish(),
				RegistrationNumbers: z
					.array(
						z.looseObject({
							RegistrationNumber: z.string().nullish(),
							Type: z.string().nullish(),
						}),
					)
					.nullish(),
				LegalFirm: z
					.looseObject({
						Name: z.string().nullish(),
						OrganizationKey: z.string().nullish(),
					})
					.nullish(),
				TaxProvider: z
					.looseObject({
						Name: z.string().nullish(),
						OrganizationKey: z.string().nullish(),
					})
					.nullish(),
				Notes: z
					.array(
						z.looseObject({
							Body: z.string().nullish(),
							Type: z.string().nullish(),
						}),
					)
					.nullish(),
				ContactKey: z.string().nullish(),
				OrganizationKey: z.string().nullish(),
			})
			.nullish(),
	}),
	'organizations.rename': z.looseObject({
		'@odata.context': z.string().nullish(),
		'@odata.type': z.string().nullish(),
		OrganizationKey: z.string().nullish(),
		FullName: z.string().nullish(),
		ClientOwner: z.string().nullish(),
		ClientManager: z.string().nullish(),
		ContactType: z.string().nullish(),
		UserDefinedIdentifier: z.string().nullish(),
		RestrictionLevel: z.string().nullish(),
		LastModifiedDateTime: z.string().nullish(),
		EntityDescription: z.looseObject({ Text: z.string().nullish() }).nullish(),
		AccountingDetail: z.string().nullish(),
	}),
	'organizations.setRestrictionLevel': z.looseObject({
		'@odata.context': z.string().nullish(),
		'@odata.type': z.string().nullish(),
		OrganizationKey: z.string().nullish(),
		FullName: z.string().nullish(),
		ClientOwner: z.string().nullish(),
		ClientManager: z.string().nullish(),
		ContactType: z.string().nullish(),
		UserDefinedIdentifier: z.string().nullish(),
		RestrictionLevel: z.string().nullish(),
		LastModifiedDateTime: z.string().nullish(),
		EntityDescription: z.looseObject({ Text: z.string().nullish() }).nullish(),
		AccountingDetail: z.string().nullish(),
	}),
	'organizations.replace': z.null(),
	'clientGroups.create': z.looseObject({
		ClientTeam: z
			.array(
				z.looseObject({
					MemberKey: z.string().nullish(),
					MemberType: z.string().nullish(),
					RoleType: z.string().nullish(),
				}),
			)
			.nullish(),
		BusinessCard: z
			.looseObject({
				BusinessCardKey: z.string().nullish(),
				EntityType: z.string().nullish(),
				EntityKey: z.string().nullish(),
				IsPrimaryCard: z.boolean().nullish(),
				WebSites: z.array(z.string().nullable()).nullish(),
				EmailAddresses: z.array(z.string().nullable()).nullish(),
				OrganizationKey: z.string().nullish(),
				RoleOrTitle: z.string().nullish(),
				FacebookLink: z.string().nullish(),
				LinkedInLink: z.string().nullish(),
				TwitterLink: z.string().nullish(),
				SkypeLink: z.string().nullish(),
				Addresses: z
					.array(
						z.looseObject({
							AddressKey: z.string().nullish(),
							AddressLines: z.string().nullish(),
							City: z.string().nullish(),
							StateProvinceCounty: z.string().nullish(),
							ZipCode: z.string().nullish(),
							CountryCode: z.string().nullish(),
							Label: z.string().nullish(),
						}),
					)
					.nullish(),
				PhoneNumbers: z
					.array(
						z.looseObject({
							PhoneNumberKey: z.string().nullish(),
							Number: z.string().nullish(),
							CountryCode: z.string().nullish(),
							Label: z.string().nullish(),
						}),
					)
					.nullish(),
			})
			.nullish(),
		AccountingDetails: z.string().nullish(),
		'@odata.context': z.string().nullish(),
		'@odata.type': z.string().nullish(),
		ClientGroupKey: z.string(),
		FullName: z.string().nullish(),
		ClientOwner: z.string().nullish(),
		ClientManager: z.string().nullish(),
		ContactType: z.string().nullish(),
		UserDefinedIdentifier: z.string().nullish(),
		RestrictionLevel: z.string().nullish(),
		PrimaryContact: z.string().nullish(),
		LastModifiedDateTime: z.string().nullish(),
		Members: z
			.array(
				z.looseObject({
					ContactKey: z.string().nullish(),
					OrganizationKey: z.string().nullish(),
				}),
			)
			.nullish(),
		EntityDescription: z.looseObject({ Text: z.string().nullish() }).nullish(),
	}),
	'clientGroups.rename': z.null(),
	'clientGroups.replace': z.null(),
	'businessCards.get': z.looseObject({
		BusinessCardKey: z.string(),
		EntityType: z.string().nullish(),
		EntityKey: z.string().nullish(),
		IsPrimaryCard: z.boolean().nullish(),
		WebSites: z.array(z.string().nullable()).nullish(),
		EmailAddresses: z.array(z.string().nullable()).nullish(),
		OrganizationKey: z.string().nullish(),
		RoleOrTitle: z.string().nullish(),
		FacebookLink: z.string().nullish(),
		LinkedInLink: z.string().nullish(),
		TwitterLink: z.string().nullish(),
		SkypeLink: z.string().nullish(),
		Addresses: z
			.array(
				z.looseObject({
					AddressKey: z.string().nullish(),
					AddressLines: z.string().nullish(),
					City: z.string().nullish(),
					StateProvinceCounty: z.string().nullish(),
					ZipCode: z.string().nullish(),
					CountryCode: z.string().nullish(),
					Label: z.string().nullish(),
				}),
			)
			.nullish(),
		PhoneNumbers: z
			.array(
				z.looseObject({
					PhoneNumberKey: z.string().nullish(),
					Number: z.string().nullish(),
					CountryCode: z.string().nullish(),
					Label: z.string().nullish(),
				}),
			)
			.nullish(),
		'@odata.context': z.string().nullish(),
	}),
	'businessCards.replace': z.null(),
	'customFields.list': z.looseObject({
		'@odata.nextLink': z.string().nullish(),
		'@odata.context': z.string().nullish(),
		'@odata.count': z.union([z.number(), z.string()]).nullish(),
		value: z.array(
			z.looseObject({
				Name: z.string().nullish(),
				Type: z.string().nullish(),
				IsVisibleToContacts: z.boolean().nullish(),
				IsVisibleToOrganizations: z.boolean().nullish(),
				ListOptions: z.array(z.string().nullable()).nullish(),
				Key: z.string().nullish(),
			}),
		),
	}),
	'customFields.create': z.looseObject({
		Name: z.string().nullish(),
		Type: z.string().nullish(),
		IsVisibleToContacts: z.boolean().nullish(),
		IsVisibleToOrganizations: z.boolean().nullish(),
		ListOptions: z.array(z.string().nullable()).nullish(),
		Key: z.string(),
	}),
	'customFields.remove': z.null(),
	'customFields.getValues': z.looseObject({
		EntityKey: z.string().nullish(),
		CustomFieldValues: z
			.array(
				z.looseObject({
					Key: z.string().nullish(),
					Name: z.string().nullish(),
					Type: z.string().nullish(),
					Value: z.array(z.string().nullable()).nullish(),
				}),
			)
			.nullish(),
	}),
	'customFields.replaceValues': z.null(),
	'workItems.list': z.looseObject({
		'@odata.context': z.string().nullish(),
		'@odata.count': z.union([z.number(), z.string()]).nullish(),
		value: z.array(
			z.looseObject({
				WorkItemKey: z.string().nullish(),
				AssigneeEmailAddress: z.string().nullish(),
				AssigneeKey: z.string().nullish(),
				AssigneeName: z.string().nullish(),
				Title: z.string().nullish(),
				ClientKey: z.string().nullish(),
				ClientName: z.string().nullish(),
				ClientType: z.string().nullish(),
				ClientUserDefinedIdentifier: z.string().nullish(),
				RelatedClientGroupKey: z.string().nullish(),
				ClientGroupKey: z.string().nullish(),
				RelatedClientGroupName: z.string().nullish(),
				StartDate: z.string().nullish(),
				DueDate: z.string().nullish(),
				DeadlineDate: z.string().nullish(),
				CompletedDate: z.string().nullish(),
				LastModifiedDateTime: z.string().nullish(),
				ToDoPeriod: z.string().nullish(),
				WorkType: z.string().nullish(),
				WorkStatus: z.string().nullish(),
				PrimaryStatus: z.string().nullish(),
				SecondaryStatus: z.string().nullish(),
				WorkTemplateKey: z.string().nullish(),
				WorkTemplateTile: z.string().nullish(),
				WorkScheduleKey: z.string().nullish(),
				EstimatedBudget: z.union([z.number(), z.string()]).nullish(),
				DueDateFilingDeadline: z.string().nullish(),
				DueDateResolveType: z.string().nullish(),
				DeadlineDateFilingDeadline: z.string().nullish(),
				DeadlineDateResolveType: z.string().nullish(),
				'@odata.type': z.string().nullish(),
			}),
		),
		'@odata.nextLink': z.string().nullish(),
	}),
	'workItems.get': z.looseObject({
		Description: z.string().nullish(),
		ClientTaskRecipient: z
			.looseObject({
				RecipientKey: z.string().nullish(),
				LinkType: z.string().nullish(),
				EmailAddress: z.string().nullish(),
			})
			.nullish(),
		UserRoleAssignments: z
			.array(
				z.looseObject({
					RoleKey: z.string().nullish(),
					UserProfileKey: z.string().nullish(),
				}),
			)
			.nullish(),
		FeeSettings: z
			.looseObject({
				FeeType: z.string().nullish(),
				FeeValue: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
		WorkItemKey: z.string(),
		AssigneeEmailAddress: z.string().nullish(),
		AssigneeKey: z.string().nullish(),
		AssigneeName: z.string().nullish(),
		Title: z.string().nullish(),
		ClientKey: z.string().nullish(),
		ClientName: z.string().nullish(),
		ClientType: z.string().nullish(),
		ClientUserDefinedIdentifier: z.string().nullish(),
		RelatedClientGroupKey: z.string().nullish(),
		ClientGroupKey: z.string().nullish(),
		RelatedClientGroupName: z.string().nullish(),
		StartDate: z.string().nullish(),
		DueDate: z.string().nullish(),
		DeadlineDate: z.string().nullish(),
		CompletedDate: z.string().nullish(),
		LastModifiedDateTime: z.string().nullish(),
		ToDoPeriod: z.string().nullish(),
		WorkType: z.string().nullish(),
		WorkStatus: z.string().nullish(),
		PrimaryStatus: z.string().nullish(),
		SecondaryStatus: z.string().nullish(),
		WorkTemplateKey: z.string().nullish(),
		WorkTemplateTile: z.string().nullish(),
		WorkScheduleKey: z.string().nullish(),
		EstimatedBudget: z.union([z.number(), z.string()]).nullish(),
		DueDateFilingDeadline: z.string().nullish(),
		DueDateResolveType: z.string().nullish(),
		DeadlineDateFilingDeadline: z.string().nullish(),
		DeadlineDateResolveType: z.string().nullish(),
		'@odata.context': z.string().nullish(),
		'@odata.type': z.string().nullish(),
	}),
	'workItems.create': z.looseObject({
		Description: z.string().nullish(),
		ClientTaskRecipient: z
			.looseObject({
				RecipientKey: z.string().nullish(),
				LinkType: z.string().nullish(),
				EmailAddress: z.string().nullish(),
			})
			.nullish(),
		UserRoleAssignments: z
			.array(
				z.looseObject({
					RoleKey: z.string().nullish(),
					UserProfileKey: z.string().nullish(),
				}),
			)
			.nullish(),
		FeeSettings: z
			.looseObject({
				FeeType: z.string().nullish(),
				FeeValue: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
		WorkItemKey: z.string(),
		AssigneeEmailAddress: z.string().nullish(),
		AssigneeKey: z.string().nullish(),
		AssigneeName: z.string().nullish(),
		Title: z.string().nullish(),
		ClientKey: z.string().nullish(),
		ClientName: z.string().nullish(),
		ClientType: z.string().nullish(),
		ClientUserDefinedIdentifier: z.string().nullish(),
		RelatedClientGroupKey: z.string().nullish(),
		ClientGroupKey: z.string().nullish(),
		RelatedClientGroupName: z.string().nullish(),
		StartDate: z.string().nullish(),
		DueDate: z.string().nullish(),
		DeadlineDate: z.string().nullish(),
		CompletedDate: z.string().nullish(),
		LastModifiedDateTime: z.string().nullish(),
		ToDoPeriod: z.string().nullish(),
		WorkType: z.string().nullish(),
		WorkStatus: z.string().nullish(),
		PrimaryStatus: z.string().nullish(),
		SecondaryStatus: z.string().nullish(),
		WorkTemplateKey: z.string().nullish(),
		WorkTemplateTile: z.string().nullish(),
		WorkScheduleKey: z.string().nullish(),
		EstimatedBudget: z.union([z.number(), z.string()]).nullish(),
		DueDateFilingDeadline: z.string().nullish(),
		DueDateResolveType: z.string().nullish(),
		DeadlineDateFilingDeadline: z.string().nullish(),
		DeadlineDateResolveType: z.string().nullish(),
		'@odata.context': z.string().nullish(),
		'@odata.type': z.string().nullish(),
	}),
	'workItems.createFromTemplate': z.looseObject({
		Description: z.string().nullish(),
		ClientTaskRecipient: z
			.looseObject({
				RecipientKey: z.string().nullish(),
				LinkType: z.string().nullish(),
				EmailAddress: z.string().nullish(),
			})
			.nullish(),
		UserRoleAssignments: z
			.array(
				z.looseObject({
					RoleKey: z.string().nullish(),
					UserProfileKey: z.string().nullish(),
				}),
			)
			.nullish(),
		FeeSettings: z
			.looseObject({
				FeeType: z.string().nullish(),
				FeeValue: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
		WorkItemKey: z.string(),
		AssigneeEmailAddress: z.string().nullish(),
		AssigneeKey: z.string().nullish(),
		AssigneeName: z.string().nullish(),
		Title: z.string().nullish(),
		ClientKey: z.string().nullish(),
		ClientName: z.string().nullish(),
		ClientType: z.string().nullish(),
		ClientUserDefinedIdentifier: z.string().nullish(),
		RelatedClientGroupKey: z.string().nullish(),
		ClientGroupKey: z.string().nullish(),
		RelatedClientGroupName: z.string().nullish(),
		StartDate: z.string().nullish(),
		DueDate: z.string().nullish(),
		DeadlineDate: z.string().nullish(),
		CompletedDate: z.string().nullish(),
		LastModifiedDateTime: z.string().nullish(),
		ToDoPeriod: z.string().nullish(),
		WorkType: z.string().nullish(),
		WorkStatus: z.string().nullish(),
		PrimaryStatus: z.string().nullish(),
		SecondaryStatus: z.string().nullish(),
		WorkTemplateKey: z.string().nullish(),
		WorkTemplateTile: z.string().nullish(),
		WorkScheduleKey: z.string().nullish(),
		EstimatedBudget: z.union([z.number(), z.string()]).nullish(),
		DueDateFilingDeadline: z.string().nullish(),
		DueDateResolveType: z.string().nullish(),
		DeadlineDateFilingDeadline: z.string().nullish(),
		DeadlineDateResolveType: z.string().nullish(),
		'@odata.context': z.string().nullish(),
		'@odata.type': z.string().nullish(),
	}),
	'workItems.update': z.null(),
	'workItems.setFees': z.null(),
	'workItems.setRoles': z.null(),
	'workItems.replace': z.null(),
	'workItems.listFiles': z.looseObject({
		'@odata.count': z.union([z.number(), z.string()]).nullish(),
		'@odata.nextLink': z.string().nullish(),
		value: z.array(
			z.looseObject({
				FileContextKey: z.string().nullish(),
				Source: z.string().nullish(),
				FileName: z.string().nullish(),
				FileSize: z.union([z.number(), z.string()]).nullish(),
				MimeType: z.string().nullish(),
				DownloadUrl: z.string().nullish(),
				DateCreated: z.string().nullish(),
				IsArchived: z.boolean().nullish(),
				IsShared: z.boolean().nullish(),
				FolderPath: z.string().nullish(),
			}),
		),
	}),
	'workItems.listFolders': z.looseObject({
		value: z.array(
			z.looseObject({
				Name: z.string().nullish(),
				Parent: z.string().nullish(),
				Path: z.string().nullish(),
			}),
		),
	}),
	'estimates.list': z.looseObject({
		'@odata.context': z.string().nullish(),
		value: z.array(
			z.looseObject({
				EstimateSummaryKey: z.string().nullish(),
				UserKey: z.string().nullish(),
				RoleKey: z.string().nullish(),
				RoleName: z.string().nullish(),
				TaskTypeKey: z.string().nullish(),
				TaskTypeName: z.string().nullish(),
				EstimateMinutes: z.union([z.number(), z.string()]).nullish(),
				HourlyRate: z.union([z.number(), z.string()]).nullish(),
				ActualMinutes: z.union([z.number(), z.string()]).nullish(),
				EstimateAmount: z.union([z.number(), z.string()]).nullish(),
			}),
		),
	}),
	'estimates.get': z.looseObject({
		EstimateSummaryKey: z.string(),
		UserKey: z.string().nullish(),
		RoleKey: z.string().nullish(),
		RoleName: z.string().nullish(),
		TaskTypeKey: z.string().nullish(),
		TaskTypeName: z.string().nullish(),
		EstimateMinutes: z.union([z.number(), z.string()]).nullish(),
		HourlyRate: z.union([z.number(), z.string()]).nullish(),
		ActualMinutes: z.union([z.number(), z.string()]).nullish(),
		EstimateAmount: z.union([z.number(), z.string()]).nullish(),
	}),
	'estimates.update': z.looseObject({
		EstimateSummaryKey: z
			.string()
			.nullable()
			.describe(
				'The key to use from now on. null when Karbon did not send it, so read estimates.list.',
			),
	}),
	'estimates.setHourlyRate': z.looseObject({
		EstimateSummaryKey: z
			.string()
			.nullable()
			.describe(
				'The key to use from now on. null when Karbon did not send it, so read estimates.list.',
			),
	}),
	'workTemplates.list': z.looseObject({
		'@odata.context': z.string().nullish(),
		'@odata.count': z.union([z.number(), z.string()]).nullish(),
		value: z.array(
			z.looseObject({
				WorkTemplateKey: z.string().nullish(),
				Title: z.string().nullish(),
				Description: z.string().nullish(),
				WorkTypeKey: z.string().nullish(),
				HasScheduledClientTaskGroups: z.boolean().nullish(),
				EstimatedBudget: z.union([z.number(), z.string()]).nullish(),
				EstimatedTime: z.union([z.number(), z.string()]).nullish(),
				DraftHasChanges: z.boolean().nullish(),
				PublishedDate: z.string().nullish(),
				NumberOfWorkItemsCreated: z.union([z.number(), z.string()]).nullish(),
				DateLastWorkItemCreated: z.string().nullish(),
				DateModified: z.string().nullish(),
				ActorRoles: z
					.array(
						z.looseObject({
							ActorKey: z.string().nullish(),
							ActorName: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
		),
		'@odata.nextLink': z.string().nullish(),
	}),
	'workTemplates.get': z.looseObject({
		WorkTemplateKey: z.string(),
		Title: z.string().nullish(),
		Description: z.string().nullish(),
		WorkTypeKey: z.string().nullish(),
		HasScheduledClientTaskGroups: z.boolean().nullish(),
		EstimatedBudget: z.union([z.number(), z.string()]).nullish(),
		EstimatedTime: z.union([z.number(), z.string()]).nullish(),
		DraftHasChanges: z.boolean().nullish(),
		PublishedDate: z.string().nullish(),
		NumberOfWorkItemsCreated: z.union([z.number(), z.string()]).nullish(),
		DateLastWorkItemCreated: z.string().nullish(),
		DateModified: z.string().nullish(),
		ActorRoles: z
			.array(
				z.looseObject({
					ActorKey: z.string().nullish(),
					ActorName: z.string().nullish(),
				}),
			)
			.nullish(),
		'@odata.context': z.string().nullish(),
	}),
	'workSchedules.get': z.looseObject({
		'@odata.context': z.string().nullish(),
		WorkScheduleKey: z.string(),
		ClientKey: z.string().nullish(),
		ClientType: z.string().nullish(),
		CreatedFromWorkItemKey: z.string().nullish(),
		RecurrenceFrequency: z.string().nullish(),
		CustomFrequencyUnits: z.string().nullish(),
		CustomFrequencyMultiple: z.union([z.number(), z.string()]).nullish(),
		FrequencyDescription: z.string().nullish(),
		ScheduleStartDate: z.string().nullish(),
		ScheduleEndDate: z.string().nullish(),
		ScheduleDueDateMethod: z.string().nullish(),
		ScheduleDueDateDays: z.union([z.number(), z.string()]).nullish(),
		ScheduleDueDateMonthMultiple: z.union([z.number(), z.string()]).nullish(),
		ScheduleDeadlineDateMethod: z.string().nullish(),
		ScheduleDeadlineDateDays: z.union([z.number(), z.string()]).nullish(),
		ScheduleDeadlineDateMonthMultiple: z
			.union([z.number(), z.string()])
			.nullish(),
		ScheduleDueDateFilingDeadlineKey: z.string().nullish(),
		ScheduleDueDateResolveType: z.string().nullish(),
		ScheduleDeadlineDateFilingDeadlineKey: z.string().nullish(),
		ScheduleDeadlineDateResolveType: z.string().nullish(),
		AssigneeUserKey: z.string().nullish(),
		WorkItemDescription: z.string().nullish(),
		PreventStartEndOnWeekend: z.boolean().nullish(),
		InitializeBeforeStartDateUnits: z.string().nullish(),
		InitializeBeforeStartDateMultiple: z
			.union([z.number(), z.string()])
			.nullish(),
		WorkItemTitleDefinition: z.string().nullish(),
		WorkItemTitleDisplayText: z.string().nullish(),
		InitializeTasksBeforeStartDateUnits: z.string().nullish(),
		InitializeTasksBeforeStartDateMultiple: z
			.union([z.number(), z.string()])
			.nullish(),
	}),
	'workSchedules.create': z.looseObject({
		'@odata.context': z.string().nullish(),
		WorkScheduleKey: z.string(),
		ClientKey: z.string().nullish(),
		ClientType: z.string().nullish(),
		CreatedFromWorkItemKey: z.string().nullish(),
		RecurrenceFrequency: z.string().nullish(),
		CustomFrequencyUnits: z.string().nullish(),
		CustomFrequencyMultiple: z.union([z.number(), z.string()]).nullish(),
		FrequencyDescription: z.string().nullish(),
		ScheduleStartDate: z.string().nullish(),
		ScheduleEndDate: z.string().nullish(),
		ScheduleDueDateMethod: z.string().nullish(),
		ScheduleDueDateDays: z.union([z.number(), z.string()]).nullish(),
		ScheduleDueDateMonthMultiple: z.union([z.number(), z.string()]).nullish(),
		ScheduleDeadlineDateMethod: z.string().nullish(),
		ScheduleDeadlineDateDays: z.union([z.number(), z.string()]).nullish(),
		ScheduleDeadlineDateMonthMultiple: z
			.union([z.number(), z.string()])
			.nullish(),
		ScheduleDueDateFilingDeadlineKey: z.string().nullish(),
		ScheduleDueDateResolveType: z.string().nullish(),
		ScheduleDeadlineDateFilingDeadlineKey: z.string().nullish(),
		ScheduleDeadlineDateResolveType: z.string().nullish(),
		AssigneeUserKey: z.string().nullish(),
		WorkItemDescription: z.string().nullish(),
		PreventStartEndOnWeekend: z.boolean().nullish(),
		InitializeBeforeStartDateUnits: z.string().nullish(),
		InitializeBeforeStartDateMultiple: z
			.union([z.number(), z.string()])
			.nullish(),
		WorkItemTitleDefinition: z.string().nullish(),
		WorkItemTitleDisplayText: z.string().nullish(),
		InitializeTasksBeforeStartDateUnits: z.string().nullish(),
		InitializeTasksBeforeStartDateMultiple: z
			.union([z.number(), z.string()])
			.nullish(),
	}),
	'workSchedules.update': z.null(),
	'workSchedules.replace': z.null(),
	'timeEntries.list': z.looseObject({
		'@odata.context': z.string().nullish(),
		'@odata.count': z.union([z.number(), z.string()]).nullish(),
		value: z.array(
			z.looseObject({
				IndividualTimeEntryKey: z.string().nullish(),
				TimesheetKey: z.string().nullish(),
				EntityKey: z.string().nullish(),
				WorkItemKey: z.string().nullish(),
				ClientKey: z.string().nullish(),
				ClientType: z.string().nullish(),
				UserKey: z.string().nullish(),
				RoleName: z.string().nullish(),
				TaskTypeName: z.string().nullish(),
				TaskTypeIsBillable: z.boolean().nullish(),
				Date: z.string().nullish(),
				Minutes: z.union([z.number(), z.string()]).nullish(),
				Description: z.string().nullish(),
				HourlyRate: z.union([z.number(), z.string()]).nullish(),
				TotalCost: z.union([z.number(), z.string()]).nullish(),
				BilledStatus: z.string().nullish(),
				CreatedDate: z.string().nullish(),
				ModifiedDate: z.string().nullish(),
				FeeType: z.string().nullish(),
			}),
		),
		'@odata.nextLink': z.string().nullish(),
	}),
	'timeEntries.get': z.looseObject({
		IndividualTimeEntryKey: z.string().nullish(),
		TimesheetKey: z.string().nullish(),
		EntityKey: z.string().nullish(),
		WorkItemKey: z.string().nullish(),
		ClientKey: z.string().nullish(),
		ClientType: z.string().nullish(),
		UserKey: z.string().nullish(),
		RoleName: z.string().nullish(),
		TaskTypeName: z.string().nullish(),
		TaskTypeIsBillable: z.boolean().nullish(),
		Date: z.string().nullish(),
		Minutes: z.union([z.number(), z.string()]).nullish(),
		Description: z.string().nullish(),
		HourlyRate: z.union([z.number(), z.string()]).nullish(),
		TotalCost: z.union([z.number(), z.string()]).nullish(),
		BilledStatus: z.string().nullish(),
		CreatedDate: z.string().nullish(),
		ModifiedDate: z.string().nullish(),
		FeeType: z.string().nullish(),
		'@odata.context': z.string().nullish(),
	}),
	'invoices.list': z.looseObject({
		'@odata.nextLink': z.string().nullish(),
		'@odata.context': z.string().nullish(),
		'@odata.count': z.union([z.number(), z.string()]).nullish(),
		value: z.array(
			z.looseObject({
				TaxLineItems: z
					.array(
						z.looseObject({
							TaxName: z.string().nullish(),
							TaxValue: z.union([z.number(), z.string()]).nullish(),
						}),
					)
					.nullish(),
				Client: z
					.looseObject({
						ClientKey: z.string().nullish(),
						ClientType: z.string().nullish(),
						Name: z.string().nullish(),
						AddressLine: z.string().nullish(),
						City: z.string().nullish(),
						StateProvinceCounty: z.string().nullish(),
						ZipCode: z.string().nullish(),
						Country: z.string().nullish(),
						EmailAddress: z.string().nullish(),
					})
					.nullish(),
				InvoiceKey: z.string().nullish(),
				InvoiceNumber: z.string().nullish(),
				TotalAmountDue: z.union([z.number(), z.string()]).nullish(),
				InvoiceTotal: z.union([z.number(), z.string()]).nullish(),
				InvoiceSubTotal: z.union([z.number(), z.string()]).nullish(),
				InvoiceTaxTotal: z.union([z.number(), z.string()]).nullish(),
				InvoiceDate: z.string().nullish(),
				PaymentDueDate: z.string().nullish(),
				UpdatedAt: z.string().nullish(),
				CurrencyCode: z.string().nullish(),
				PaymentInstructions: z.string().nullish(),
				InvoiceStatus: z.string().nullish(),
			}),
		),
	}),
	'invoices.get': z.looseObject({
		Data: z
			.array(
				z.looseObject({
					EntityKey: z.string().nullish(),
					EntityType: z.string().nullish(),
					Billed: z.union([z.number(), z.string()]).nullish(),
					Expenses: z
						.looseObject({
							Billed: z.union([z.number(), z.string()]).nullish(),
							Expenses: z
								.array(
									z.looseObject({
										TaxRate: z.union([z.number(), z.string()]).nullish(),
										TaxRateName: z.string().nullish(),
										TaxAmount: z.union([z.number(), z.string()]).nullish(),
										ExpenseKey: z.string().nullish(),
										Description: z.string().nullish(),
										Billed: z.union([z.number(), z.string()]).nullish(),
									}),
								)
								.nullish(),
						})
						.nullish(),
					Service: z
						.looseObject({
							TaxRate: z.union([z.number(), z.string()]).nullish(),
							TaxRateName: z.string().nullish(),
							TaxAmount: z.union([z.number(), z.string()]).nullish(),
							WorkType: z.string().nullish(),
							Billed: z.union([z.number(), z.string()]).nullish(),
						})
						.nullish(),
					Work: z
						.looseObject({
							TaxRate: z.union([z.number(), z.string()]).nullish(),
							TaxRateName: z.string().nullish(),
							TaxAmount: z.union([z.number(), z.string()]).nullish(),
							FeeType: z.string().nullish(),
							WorkType: z.string().nullish(),
							InvoiceType: z.string().nullish(),
							Billed: z.union([z.number(), z.string()]).nullish(),
							TimeEntries: z
								.array(
									z.looseObject({
										TimeEntryKey: z.string().nullish(),
										ColleagueKey: z.string().nullish(),
										RoleName: z.string().nullish(),
										TaskTypeName: z.string().nullish(),
										Billed: z.union([z.number(), z.string()]).nullish(),
									}),
								)
								.nullable()
								.nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
		Payments: z
			.array(
				z.looseObject({
					PaymentKey: z.string().nullish(),
					PaymentReference: z.string().nullish(),
					PaymentType: z.string().nullish(),
					PaymentDate: z.string().nullish(),
					Amount: z.union([z.number(), z.string()]).nullish(),
				}),
			)
			.nullish(),
		LineItems: z
			.array(
				z.looseObject({
					LineItemKey: z.string().nullish(),
					BillableItemEntityKey: z.string().nullish(),
					BillableItemType: z.string().nullish(),
					Description: z.string().nullish(),
					Quantity: z.union([z.number(), z.string()]).nullish(),
					UnitPrice: z.string().nullish(),
					Amount: z.union([z.number(), z.string()]).nullish(),
					TaxRate: z.union([z.number(), z.string()]).nullish(),
					TaxRateName: z.string().nullish(),
				}),
			)
			.nullish(),
		TaxLineItems: z
			.array(
				z.looseObject({
					TaxName: z.string().nullish(),
					TaxValue: z.union([z.number(), z.string()]).nullish(),
				}),
			)
			.nullish(),
		Client: z
			.looseObject({
				ClientKey: z.string().nullish(),
				ClientType: z.string().nullish(),
				Name: z.string().nullish(),
				AddressLine: z.string().nullish(),
				City: z.string().nullish(),
				StateProvinceCounty: z.string().nullish(),
				ZipCode: z.string().nullish(),
				Country: z.string().nullish(),
				EmailAddress: z.string().nullish(),
			})
			.nullish(),
		InvoiceKey: z.string(),
		InvoiceNumber: z.string().nullish(),
		TotalAmountDue: z.union([z.number(), z.string()]).nullish(),
		InvoiceTotal: z.union([z.number(), z.string()]).nullish(),
		InvoiceSubTotal: z.union([z.number(), z.string()]).nullish(),
		InvoiceTaxTotal: z.union([z.number(), z.string()]).nullish(),
		InvoiceDate: z.string().nullish(),
		PaymentDueDate: z.string().nullish(),
		UpdatedAt: z.string().nullish(),
		CurrencyCode: z.string().nullish(),
		PaymentInstructions: z.string().nullish(),
		InvoiceStatus: z.string().nullish(),
		InvoiceMagicLink: z.string().nullish(),
		InvoicePdfUrl: z.string().nullish(),
		'@odata.context': z.string().nullish(),
	}),
	'payments.list': z.looseObject({
		'@odata.nextLink': z.string().nullish(),
		'@odata.context': z.string().nullish(),
		'@odata.count': z.union([z.number(), z.string()]).nullish(),
		value: z.array(
			z.looseObject({
				Client: z
					.looseObject({
						ClientKey: z.string().nullish(),
						ClientType: z.string().nullish(),
						Name: z.string().nullish(),
						AddressLine: z.string().nullish(),
						City: z.string().nullish(),
						StateProvinceCounty: z.string().nullish(),
						ZipCode: z.string().nullish(),
						Country: z.string().nullish(),
						EmailAddress: z.string().nullish(),
					})
					.nullish(),
				KarbonPayment: z
					.looseObject({
						CardType: z.string().nullish(),
						CardCountry: z.string().nullish(),
						CardFunding: z.string().nullish(),
						PayoutStatus: z.string().nullish(),
						BasePaymentAmount: z.union([z.number(), z.string()]).nullish(),
						SurchargeAmount: z.union([z.number(), z.string()]).nullish(),
						SurchargeTaxAmount: z.union([z.number(), z.string()]).nullish(),
						KarbonFeeAmount: z.union([z.number(), z.string()]).nullish(),
						KarbonFeeTaxAmount: z.union([z.number(), z.string()]).nullish(),
						NetAmount: z.union([z.number(), z.string()]).nullish(),
					})
					.nullish(),
				PaymentKey: z.string().nullish(),
				PaymentReference: z.string().nullish(),
				PaymentType: z.string().nullish(),
				PaymentDate: z.string().nullish(),
				GrossAmount: z.union([z.number(), z.string()]).nullish(),
				CreditAmount: z.union([z.number(), z.string()]).nullish(),
				PaymentMethod: z.string().nullish(),
				ClientKey: z.string().nullish(),
			}),
		),
	}),
	'payments.get': z.looseObject({
		Client: z
			.looseObject({
				ClientKey: z.string().nullish(),
				ClientType: z.string().nullish(),
				Name: z.string().nullish(),
				AddressLine: z.string().nullish(),
				City: z.string().nullish(),
				StateProvinceCounty: z.string().nullish(),
				ZipCode: z.string().nullish(),
				Country: z.string().nullish(),
				EmailAddress: z.string().nullish(),
			})
			.nullish(),
		KarbonPayment: z
			.looseObject({
				CardType: z.string().nullish(),
				CardCountry: z.string().nullish(),
				CardFunding: z.string().nullish(),
				PayoutStatus: z.string().nullish(),
				BasePaymentAmount: z.union([z.number(), z.string()]).nullish(),
				SurchargeAmount: z.union([z.number(), z.string()]).nullish(),
				SurchargeTaxAmount: z.union([z.number(), z.string()]).nullish(),
				KarbonFeeAmount: z.union([z.number(), z.string()]).nullish(),
				KarbonFeeTaxAmount: z.union([z.number(), z.string()]).nullish(),
				NetAmount: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
		PaymentKey: z.string(),
		PaymentReference: z.string().nullish(),
		PaymentType: z.string().nullish(),
		PaymentDate: z.string().nullish(),
		GrossAmount: z.union([z.number(), z.string()]).nullish(),
		CreditAmount: z.union([z.number(), z.string()]).nullish(),
		PaymentMethod: z.string().nullish(),
		ClientKey: z.string().nullish(),
		'@odata.context': z.string().nullish(),
	}),
	'payments.createManual': z.looseObject({
		'@odata.context': z.string().nullish(),
		InvoiceKey: z.string().nullish(),
		PaymentMethod: z.string().nullish(),
		PaymentDate: z.string().nullish(),
		TotalAmount: z.union([z.number(), z.string()]).nullish(),
		Reference: z.string().nullable().nullish(),
		PaymentProcessingKey: z.string().nullish(),
	}),
	'payments.reverseManual': z.null(),
	'payments.removeManual': z.null(),
	'expenses.create': z.looseObject({
		Timeline: z
			.looseObject({
				EntityType: z.string().nullish(),
				EntityKey: z.string().nullish(),
			})
			.nullish(),
		ExpenseDate: z.string().nullish(),
		Value: z.union([z.number(), z.string()]).nullish(),
		BillableValue: z.union([z.number(), z.string()]).nullish(),
		Description: z.string().nullish(),
		ExpenseKey: z.string(),
	}),
	'notes.get': z.looseObject({
		'@odata.context': z.string().nullish(),
		Id: replyId,
		Subject: z.string().nullish(),
		Body: z.string().nullish(),
		AuthorEmailAddress: z.string().nullish(),
		AssigneeEmailAddress: z.string().nullish(),
		DueDate: z.string().nullish(),
		TodoDate: z.string().nullish(),
		Timelines: z
			.array(
				z.looseObject({
					EntityType: z.string().nullish(),
					EntityKey: z.string().nullish(),
				}),
			)
			.nullish(),
		Comments: z
			.array(
				z.looseObject({
					CommentKey: z.string().nullish(),
					CommentBody: z.string().nullish(),
					CreatedDate: z.string().nullish(),
					AuthorEmailAddress: z.string().nullish(),
				}),
			)
			.nullish(),
	}),
	'notes.create': z.looseObject({
		'@odata.context': z.string().nullish(),
		Id: replyId.nullish(),
		Subject: z.string().nullish(),
		Body: z.string().nullish(),
		AuthorEmailAddress: z.string().nullish(),
		AssigneeEmailAddress: z.string().nullish(),
		DueDate: z.string().nullish(),
		TodoDate: z.string().nullish(),
		Timelines: z
			.array(
				z.looseObject({
					EntityType: z.string().nullish(),
					EntityKey: z.string().nullish(),
				}),
			)
			.nullish(),
		Comments: z
			.array(
				z.looseObject({
					CommentKey: z.string().nullish(),
					CommentBody: z.string().nullish(),
					CreatedDate: z.string().nullish(),
					AuthorEmailAddress: z.string().nullish(),
				}),
			)
			.nullish(),
	}),
	'notes.getComment': z.looseObject({
		'@odata.context': z.string().nullish(),
		CommentKey: z.string().nullish(),
		CommentTypeKey: z.string().nullish(),
		CommentBody: z.string().nullish(),
		CreatedDate: z.string().nullish(),
		AuthorKey: z.string().nullish(),
	}),
	'users.list': z.looseObject({
		'@odata.context': z.string().nullish(),
		'@odata.count': z.union([z.number(), z.string()]).nullish(),
		value: z.array(
			z.looseObject({
				Id: replyId.nullish(),
				Name: z.string().nullish(),
				EmailAddress: z.string().nullish(),
			}),
		),
		'@odata.nextLink': z.string().nullish(),
	}),
	'users.get': z.looseObject({
		'@odata.context': z.string().nullish(),
		'@odata.type': z.string().nullish(),
		Id: replyId,
		Name: z.string().nullish(),
		EmailAddress: z.string().nullish(),
		Title: z.string().nullish(),
		BillableRate: z.union([z.number(), z.string()]).nullish(),
		CapacityMinutesPerWeek: z.union([z.number(), z.string()]).nullish(),
		Permissions: z.array(z.string().nullable()).nullish(),
		Roles: z
			.array(
				z.looseObject({
					Name: z.string().nullish(),
					Key: z.string().nullish(),
				}),
			)
			.nullish(),
		Teams: z
			.array(
				z.looseObject({
					Key: z.string().nullish(),
					Name: z.string().nullish(),
					ParentTeamKey: z.string().nullish(),
				}),
			)
			.nullish(),
	}),
	'users.create': z.looseObject({
		Id: replyId.nullish(),
		Name: z.string().nullish(),
		EmailAddress: z.string().nullish(),
		'@odata.context': z.string().nullish(),
	}),
	'roles.list': z.looseObject({
		'@odata.context': z.string().nullish(),
		'@odata.count': z.union([z.number(), z.string()]).nullish(),
		'@odata.nextLink': z.string().nullish(),
		value: z.array(
			z.looseObject({ Key: z.string().nullish(), Name: z.string().nullish() }),
		),
	}),
	'teams.list': z.looseObject({
		'@odata.context': z.string().nullish(),
		'@odata.count': z.union([z.number(), z.string()]).nullish(),
		'@odata.nextLink': z.string().nullish(),
		value: z.array(
			z.looseObject({
				TeamKey: z.string().nullish(),
				Name: z.string().nullish(),
				Description: z.string().nullish(),
				ParentTeamKey: z.string().nullish(),
			}),
		),
	}),
	'teams.get': z.looseObject({
		Members: z
			.array(
				z.looseObject({
					Key: z.string().nullish(),
					Type: z.string().nullish(),
					Name: z.string().nullish(),
				}),
			)
			.nullish(),
		TeamKey: z.string(),
		Name: z.string().nullish(),
		Description: z.string().nullish(),
		ParentTeamKey: z.string().nullish(),
	}),
	'teams.addMembers': z.null(),
	'teams.removeMember': z.null(),
	'segments.list': z.looseObject({
		'@odata.context': z.string().nullish(),
		value: z.array(
			z.looseObject({
				SegmentKey: z.string().nullish(),
				Name: z.string().nullish(),
				SegmentType: z.string().nullish(),
				ModifiedDate: z.string().nullish(),
			}),
		),
	}),
	'segments.get': z.looseObject({
		SegmentKey: z.string(),
		Name: z.string().nullish(),
		SegmentType: z.string().nullish(),
		ModifiedDate: z.string().nullish(),
	}),
	'segments.listMembers': z.looseObject({
		'@odata.context': z.string().nullish(),
		'@odata.count': z.union([z.number(), z.string()]).nullish(),
		'@odata.nextLink': z.string().nullish(),
		value: z.array(
			z.looseObject({
				EntityKey: z.string().nullish(),
				EntityType: z.string().nullish(),
			}),
		),
	}),
	'files.list': z.looseObject({
		EntityKey: z.string().nullish(),
		EntityType: z.string().nullish(),
		TotalCount: z.union([z.number(), z.string()]).nullish(),
		Attachments: z.array(
			z.looseObject({
				FileContextKey: z.string().nullish(),
				Source: z.string().nullish(),
				FileName: z.string().nullish(),
				FileSize: z.union([z.number(), z.string()]).nullish(),
				MimeType: z.string().nullish(),
				DownloadUrl: z.string().nullish(),
				DateCreated: z.string().nullish(),
				IsArchived: z.boolean().nullish(),
				IsShared: z.boolean().nullish(),
				FolderPath: z.string().nullish(),
			}),
		),
	}),
	'files.get': z.looseObject({
		FileContextKey: z.string(),
		Source: z.string().nullish(),
		FileName: z.string().nullish(),
		FileSize: z.union([z.number(), z.string()]).nullish(),
		MimeType: z.string().nullish(),
		DownloadUrl: z.string().nullish(),
		DateCreated: z.string().nullish(),
		IsArchived: z.boolean().nullish(),
		IsShared: z.boolean().nullish(),
		FolderPath: z.string().nullish(),
	}),
	'files.download': FileOutputSchema,
	'files.downloadByUrl': FileOutputSchema,
	'files.upload': z.looseObject({
		Id: identifier.describe(
			'The FileContextKey to use in files.get and files.download.',
		),
		Name: z.string().nullish(),
		MimeType: z.string().nullish(),
		Size: z.union([z.number(), z.string()]).nullish(),
		FolderPath: z.string().nullish(),
	}),
	'files.update': z.null(),
	'connectedFolders.get': z.union([
		z.looseObject({
			'@odata.type': z.string().nullish(),
			EntityType: z.string().nullish(),
			EntityKey: z.string().nullish(),
			HasDecoratedName: z.boolean().nullish(),
			LibraryId: replyId.nullish(),
			FolderId: replyId.nullish(),
		}),
		z.looseObject({
			'@odata.type': z.string().nullish(),
			EntityType: z.string().nullish(),
			EntityKey: z.string().nullish(),
			HasDecoratedName: z.boolean().nullish(),
			DriveId: replyId.nullish(),
			FolderId: replyId.nullish(),
		}),
		z.looseObject({
			'@odata.type': z.string().nullish(),
			EntityType: z.string().nullish(),
			EntityKey: z.string().nullish(),
			HasDecoratedName: z.boolean().nullish(),
			FolderId: replyId.nullish(),
		}),
	]),
	'connectedFolders.connect': z.union([
		z.looseObject({
			'@odata.type': z.string().nullish(),
			EntityType: z.string().nullish(),
			EntityKey: z.string().nullish(),
			HasDecoratedName: z.boolean().nullish(),
			LibraryId: replyId.nullish(),
			FolderId: replyId.nullish(),
		}),
		z.looseObject({
			'@odata.type': z.string().nullish(),
			EntityType: z.string().nullish(),
			EntityKey: z.string().nullish(),
			HasDecoratedName: z.boolean().nullish(),
			DriveId: replyId.nullish(),
			FolderId: replyId.nullish(),
		}),
		z.looseObject({
			'@odata.type': z.string().nullish(),
			EntityType: z.string().nullish(),
			EntityKey: z.string().nullish(),
			HasDecoratedName: z.boolean().nullish(),
			FolderId: replyId.nullish(),
		}),
	]),
	'connectedFolders.disconnect': z.null(),
	'webhookSubscriptions.get': z.looseObject({
		TargetUrl: z
			.string()
			.describe('A password or query value in it is masked.'),
		WebhookType: z.string().nullish(),
		WebhookTypes: z.array(z.string()).nullish(),
		BatchSize: z.number().nullish(),
		BatchMaxDelaySeconds: z.number().nullish(),
	}),
	'webhookSubscriptions.create': z.looseObject({
		TargetUrl: z
			.string()
			.describe('A password or query value in it is masked.'),
		WebhookType: z.string().nullish(),
		WebhookTypes: z.array(z.string()).nullish(),
		BatchSize: z.number().nullish(),
		BatchMaxDelaySeconds: z.number().nullish(),
	}),
	'webhookSubscriptions.setTypes': z.null(),
	'webhookSubscriptions.remove': z.null(),
};
