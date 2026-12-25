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
// The API reference leaves these open: custom fields, tags and details of an error.
const open = z.json();
// The API reference leaves these open: custom fields, tags and details of an error.
const map = z.record(z.string(), z.json());

/** An exact moment such as 2027-06-01T12:00:00Z, or a day such as 2027-06-01. */
const instant = z.union([
	z.iso.datetime({ offset: true, local: true }),
	z.iso.date(),
]);

const ownerInput = z.strictObject({
	Id: id.describe('The Id of the related entity referenced.'),
	IsPrimary: z
		.boolean()
		.describe('Whether an owning user is the primary owner.'),
	Title: z
		.string()
		.nullable()
		.optional()
		.describe(
			'The title of the related entity referenced. This is not required for create and update operations, and may not be returned for all retrieve operations. It is display text and may not reflect a later rename of the related entity, so group or join records on Id.',
		),
});
const lookupAnyInput = z.strictObject({
	EntityName: z
		.string()
		.min(1)
		.describe(
			'User friendly display name of the entity that this lookup points to.',
		),
	Id: id.describe('The Id of the related entity referenced.'),
	Title: z
		.string()
		.nullable()
		.optional()
		.describe(
			'The title of the related entity referenced. This is not required for create and update operations, and may not be returned for all retrieve operations. It is display text and may not reflect a later rename of the related entity, so group or join records on Id.',
		),
});
const lookupInput = z.strictObject({
	Id: id.describe('The Id of the related entity referenced.'),
	Title: z
		.string()
		.nullable()
		.optional()
		.describe(
			'The title of the related entity referenced. This is not required for create and update operations, and may not be returned for all retrieve operations. It is display text and may not reflect a later rename of the related entity, so group or join records on Id.',
		),
});
const createRelatedContactsInput = z.strictObject({
	IsPrimary: z.boolean().nullable().optional(),
	Value: lookupAnyInput
		.nullable()
		.optional()
		.describe(
			'A lookup to a related entity of a single entity type within a set of allowed entity types.',
		),
});
const geoLocationInput = z.strictObject({
	Lat: z.number().describe('The latitude of a location in decimal degrees.'),
	Lon: z.number().describe('The longitude of a location in decimal degrees.'),
});
const createAddressesInput = z.strictObject({
	City: z.string().nullable().optional().describe('The city of the address.'),
	IsPrimary: z
		.boolean()
		.nullable()
		.optional()
		.describe(
			'Whether the address is the primary address of the parent record.',
		),
	Line1: z
		.string()
		.nullable()
		.optional()
		.describe('The first line of the address.'),
	Line2: z
		.string()
		.nullable()
		.optional()
		.describe('The second line of the address.'),
	Location: geoLocationInput
		.nullable()
		.optional()
		.describe(
			'Describes a geographic location by decimal degree latitude and longitude values. Domain model representation of the Location Metabase attribute type.',
		),
	State: z
		.string()
		.nullable()
		.optional()
		.describe('The state or province of the address.'),
	ZipCode: z
		.string()
		.nullable()
		.optional()
		.describe('The ZIP or postal code of the address.'),
	CountryId: lookupInput
		.nullable()
		.optional()
		.describe('The standardized country of the address.'),
});
const createEmailAddressesInput = z.strictObject({
	IsPrimary: z.boolean().nullable().optional(),
	Value: z.string().nullable().optional(),
});
const createPhoneNumbersInput = z.strictObject({
	Extension: z
		.string()
		.nullable()
		.optional()
		.describe('The optional extension of the Phone Number.'),
	IsPrimary: z
		.boolean()
		.nullable()
		.optional()
		.describe('Whether the Phone Number is the primary number of a record.'),
	Value: z
		.string()
		.nullable()
		.optional()
		.describe(
			'The phone number value. North American phone numbers may omit the +1 country code, but all international phone numbers must specify a + numbered calling code. All inbound values are re-formatted and stored in E.164 format.',
		),
});
const createUrlsInput = z.strictObject({
	IsPrimary: z
		.boolean()
		.nullable()
		.optional()
		.describe('Whether a URL is the primary URL for a record.'),
	Value: z.string().nullable().optional().describe('The URL value.'),
});
const updateRelatedContactsInput = z.strictObject({
	IsPrimary: z.boolean().nullable().optional(),
	Id: id.nullable().optional().describe('The globally unique Id of a record.'),
	Value: lookupAnyInput
		.nullable()
		.optional()
		.describe(
			'A lookup to a related entity of a single entity type within a set of allowed entity types.',
		),
});
const updateAddressesInput = z.strictObject({
	City: z.string().nullable().optional().describe('The city of the address.'),
	IsPrimary: z
		.boolean()
		.nullable()
		.optional()
		.describe(
			'Whether the address is the primary address of the parent record.',
		),
	Line1: z
		.string()
		.nullable()
		.optional()
		.describe('The first line of the address.'),
	Line2: z
		.string()
		.nullable()
		.optional()
		.describe('The second line of the address.'),
	Location: geoLocationInput
		.nullable()
		.optional()
		.describe(
			'Describes a geographic location by decimal degree latitude and longitude values. Domain model representation of the Location Metabase attribute type.',
		),
	State: z
		.string()
		.nullable()
		.optional()
		.describe('The state or province of the address.'),
	ZipCode: z
		.string()
		.nullable()
		.optional()
		.describe('The ZIP or postal code of the address.'),
	CountryId: lookupInput
		.nullable()
		.optional()
		.describe('The standardized country of the address.'),
	Id: id.nullable().optional().describe('The globally unique Id of a record.'),
});
const updateEmailAddressesInput = z.strictObject({
	IsPrimary: z.boolean().nullable().optional(),
	Value: z.string().nullable().optional(),
	Id: id.nullable().optional().describe('The globally unique Id of a record.'),
});
const updatePhoneNumbersInput = z.strictObject({
	Extension: z
		.string()
		.nullable()
		.optional()
		.describe('The optional extension of the Phone Number.'),
	IsPrimary: z
		.boolean()
		.nullable()
		.optional()
		.describe('Whether the Phone Number is the primary number of a record.'),
	Value: z
		.string()
		.nullable()
		.optional()
		.describe(
			'The phone number value. North American phone numbers may omit the +1 country code, but all international phone numbers must specify a + numbered calling code. All inbound values are re-formatted and stored in E.164 format.',
		),
	Id: id.nullable().optional().describe('The globally unique Id of a record.'),
});
const updateUrlsInput = z.strictObject({
	IsPrimary: z
		.boolean()
		.nullable()
		.optional()
		.describe('Whether a URL is the primary URL for a record.'),
	Value: z.string().nullable().optional().describe('The URL value.'),
	Id: id.nullable().optional().describe('The globally unique Id of a record.'),
});
const createCompaniesInput = z.strictObject({
	CustomFields: map
		.nullable()
		.optional()
		.describe('A property bag for custom fields, keyed by logical name.'),
	Department: z
		.string()
		.nullable()
		.optional()
		.describe(
			'Name or description of the department or division of the company.',
		),
	Description: z
		.string()
		.nullable()
		.optional()
		.describe(
			'A full description of the Company. (This field allows formatted text)',
		),
	Domain: z
		.string()
		.nullable()
		.optional()
		.describe('Stores the canonical domain name for the company'),
	EBITDA: z
		.number()
		.nullable()
		.optional()
		.describe('Earnings Before Interest, Taxes, Depreciation and Amortization'),
	EstimatedRevenue: z
		.number()
		.nullable()
		.optional()
		.describe('Estimated Revenue'),
	ExternalPrimaryKey: z
		.string()
		.nullable()
		.optional()
		.describe(
			'The external Id of a record. Not guaranteed to be globally unique.',
		),
	Name: z.string().nullable().optional().describe('The name of the Company.'),
	RecordType: z
		.number()
		.int()
		.nullable()
		.optional()
		.describe('Allows categorizing a Company with values such as "Customer".'),
	Revenue: z
		.number()
		.nullable()
		.optional()
		.describe('Revenue from this Company.'),
	AccountSourceId: lookupAnyInput
		.nullable()
		.optional()
		.describe(
			'Tracks the original source of a Company. i.e., who or what referred the Company to you.',
		),
	AdditionalContacts_Billing: createRelatedContactsInput
		.nullable()
		.optional()
		.describe('Contacts related to the Company (e.g., Billing Contact)'),
	AdditionalContacts_OtherContact: createRelatedContactsInput
		.nullable()
		.optional()
		.describe('Contacts related to the Company (e.g., Billing Contact)'),
	Addresses_Business: createAddressesInput
		.nullable()
		.optional()
		.describe(
			'Collection of physical addresses for this Company (e.g., Business address, Headquarters)',
		),
	Addresses_Headquarters: createAddressesInput
		.nullable()
		.optional()
		.describe(
			'Collection of physical addresses for this Company (e.g., Business address, Headquarters)',
		),
	Addresses_Other: createAddressesInput
		.nullable()
		.optional()
		.describe(
			'Collection of physical addresses for this Company (e.g., Business address, Headquarters)',
		),
	EmailAddresses_Other: createEmailAddressesInput
		.nullable()
		.optional()
		.describe(
			'Collection of email addresses for this Company (Sales, Support, etc.)',
		),
	EmailAddresses_Sales: createEmailAddressesInput
		.nullable()
		.optional()
		.describe(
			'Collection of email addresses for this Company (Sales, Support, etc.)',
		),
	EmailAddresses_Support: createEmailAddressesInput
		.nullable()
		.optional()
		.describe(
			'Collection of email addresses for this Company (Sales, Support, etc.)',
		),
	IconAttachmentId: lookupInput
		.nullable()
		.optional()
		.describe('The Artifact shown as the icon for the Company.'),
	Owners: z
		.array(ownerInput)
		.nullable()
		.optional()
		.describe(
			'The Crelate user, or users, who owns a record. This decides who owns the record.',
		),
	ParentAccountId: lookupInput
		.nullable()
		.optional()
		.describe('The parent Company, such as in the case of a subsidiary.'),
	PhoneNumbers_Fax: createPhoneNumbersInput
		.nullable()
		.optional()
		.describe(
			'Collection of phone numbers for this Company (e.g., Main, Sales, Support)',
		),
	PhoneNumbers_Main: createPhoneNumbersInput
		.nullable()
		.optional()
		.describe(
			'Collection of phone numbers for this Company (e.g., Main, Sales, Support)',
		),
	PhoneNumbers_Other: createPhoneNumbersInput
		.nullable()
		.optional()
		.describe(
			'Collection of phone numbers for this Company (e.g., Main, Sales, Support)',
		),
	PhoneNumbers_Sales: createPhoneNumbersInput
		.nullable()
		.optional()
		.describe(
			'Collection of phone numbers for this Company (e.g., Main, Sales, Support)',
		),
	PhoneNumbers_Skype: createPhoneNumbersInput
		.nullable()
		.optional()
		.describe(
			'Collection of phone numbers for this Company (e.g., Main, Sales, Support)',
		),
	PhoneNumbers_Support: createPhoneNumbersInput
		.nullable()
		.optional()
		.describe(
			'Collection of phone numbers for this Company (e.g., Main, Sales, Support)',
		),
	Tags: z
		.record(z.string(), z.array(lookupInput))
		.nullable()
		.optional()
		.describe('The tags for the Company.'),
	Websites_Blog: createUrlsInput
		.nullable()
		.optional()
		.describe(
			'Collection of website addresses or URLs (Company website, blog, Facebook page, etc)',
		),
	Websites_Business: createUrlsInput
		.nullable()
		.optional()
		.describe(
			'Collection of website addresses or URLs (Company website, blog, Facebook page, etc)',
		),
	Websites_CareerPage: createUrlsInput
		.nullable()
		.optional()
		.describe(
			'Collection of website addresses or URLs (Company website, blog, Facebook page, etc)',
		),
	Websites_Facebook: createUrlsInput
		.nullable()
		.optional()
		.describe(
			'Collection of website addresses or URLs (Company website, blog, Facebook page, etc)',
		),
	Websites_Leadership_People: createUrlsInput
		.nullable()
		.optional()
		.describe(
			'Collection of website addresses or URLs (Company website, blog, Facebook page, etc)',
		),
	Websites_LinkedIn: createUrlsInput
		.nullable()
		.optional()
		.describe(
			'Collection of website addresses or URLs (Company website, blog, Facebook page, etc)',
		),
	Websites_Other: createUrlsInput
		.nullable()
		.optional()
		.describe(
			'Collection of website addresses or URLs (Company website, blog, Facebook page, etc)',
		),
	Websites_Other_Alternate: createUrlsInput
		.nullable()
		.optional()
		.describe(
			'Collection of website addresses or URLs (Company website, blog, Facebook page, etc)',
		),
	Websites_Twitter: createUrlsInput
		.nullable()
		.optional()
		.describe(
			'Collection of website addresses or URLs (Company website, blog, Facebook page, etc)',
		),
});
const updateCompaniesInput = z.strictObject({
	CustomFields: map
		.nullable()
		.optional()
		.describe('A property bag for custom fields, keyed by logical name.'),
	Department: z
		.string()
		.nullable()
		.optional()
		.describe(
			'Name or description of the department or division of the company.',
		),
	Description: z
		.string()
		.nullable()
		.optional()
		.describe(
			'A full description of the Company. (This field allows formatted text)',
		),
	Domain: z
		.string()
		.nullable()
		.optional()
		.describe('Stores the canonical domain name for the company'),
	EBITDA: z
		.number()
		.nullable()
		.optional()
		.describe('Earnings Before Interest, Taxes, Depreciation and Amortization'),
	EstimatedRevenue: z
		.number()
		.nullable()
		.optional()
		.describe('Estimated Revenue'),
	ExternalPrimaryKey: z
		.string()
		.nullable()
		.optional()
		.describe(
			'The external Id of a record. Not guaranteed to be globally unique.',
		),
	Name: z.string().nullable().optional().describe('The name of the Company.'),
	RecordType: z
		.number()
		.int()
		.nullable()
		.optional()
		.describe('Allows categorizing a Company with values such as "Customer".'),
	Revenue: z
		.number()
		.nullable()
		.optional()
		.describe('Revenue from this Company.'),
	AccountSourceId: lookupAnyInput
		.nullable()
		.optional()
		.describe(
			'Tracks the original source of a Company. i.e., who or what referred the Company to you.',
		),
	AdditionalContacts_Billing: updateRelatedContactsInput
		.nullable()
		.optional()
		.describe('Contacts related to the Company (e.g., Billing Contact)'),
	AdditionalContacts_OtherContact: updateRelatedContactsInput
		.nullable()
		.optional()
		.describe('Contacts related to the Company (e.g., Billing Contact)'),
	Addresses_Business: updateAddressesInput
		.nullable()
		.optional()
		.describe(
			'Collection of physical addresses for this Company (e.g., Business address, Headquarters)',
		),
	Addresses_Headquarters: updateAddressesInput
		.nullable()
		.optional()
		.describe(
			'Collection of physical addresses for this Company (e.g., Business address, Headquarters)',
		),
	Addresses_Other: updateAddressesInput
		.nullable()
		.optional()
		.describe(
			'Collection of physical addresses for this Company (e.g., Business address, Headquarters)',
		),
	EmailAddresses_Other: updateEmailAddressesInput
		.nullable()
		.optional()
		.describe(
			'Collection of email addresses for this Company (Sales, Support, etc.)',
		),
	EmailAddresses_Sales: updateEmailAddressesInput
		.nullable()
		.optional()
		.describe(
			'Collection of email addresses for this Company (Sales, Support, etc.)',
		),
	EmailAddresses_Support: updateEmailAddressesInput
		.nullable()
		.optional()
		.describe(
			'Collection of email addresses for this Company (Sales, Support, etc.)',
		),
	IconAttachmentId: lookupInput
		.nullable()
		.optional()
		.describe('The Artifact shown as the icon for the Company.'),
	Id: id.nullable().describe('The globally unique Id of a record.'),
	Owners: z
		.array(ownerInput)
		.nullable()
		.optional()
		.describe(
			'The Crelate user, or users, who owns a record. This decides who owns the record.',
		),
	ParentAccountId: lookupInput
		.nullable()
		.optional()
		.describe('The parent Company, such as in the case of a subsidiary.'),
	PhoneNumbers_Fax: updatePhoneNumbersInput
		.nullable()
		.optional()
		.describe(
			'Collection of phone numbers for this Company (e.g., Main, Sales, Support)',
		),
	PhoneNumbers_Main: updatePhoneNumbersInput
		.nullable()
		.optional()
		.describe(
			'Collection of phone numbers for this Company (e.g., Main, Sales, Support)',
		),
	PhoneNumbers_Other: updatePhoneNumbersInput
		.nullable()
		.optional()
		.describe(
			'Collection of phone numbers for this Company (e.g., Main, Sales, Support)',
		),
	PhoneNumbers_Sales: updatePhoneNumbersInput
		.nullable()
		.optional()
		.describe(
			'Collection of phone numbers for this Company (e.g., Main, Sales, Support)',
		),
	PhoneNumbers_Skype: updatePhoneNumbersInput
		.nullable()
		.optional()
		.describe(
			'Collection of phone numbers for this Company (e.g., Main, Sales, Support)',
		),
	PhoneNumbers_Support: updatePhoneNumbersInput
		.nullable()
		.optional()
		.describe(
			'Collection of phone numbers for this Company (e.g., Main, Sales, Support)',
		),
	Websites_Blog: updateUrlsInput
		.nullable()
		.optional()
		.describe(
			'Collection of website addresses or URLs (Company website, blog, Facebook page, etc)',
		),
	Websites_Business: updateUrlsInput
		.nullable()
		.optional()
		.describe(
			'Collection of website addresses or URLs (Company website, blog, Facebook page, etc)',
		),
	Websites_CareerPage: updateUrlsInput
		.nullable()
		.optional()
		.describe(
			'Collection of website addresses or URLs (Company website, blog, Facebook page, etc)',
		),
	Websites_Facebook: updateUrlsInput
		.nullable()
		.optional()
		.describe(
			'Collection of website addresses or URLs (Company website, blog, Facebook page, etc)',
		),
	Websites_Leadership_People: updateUrlsInput
		.nullable()
		.optional()
		.describe(
			'Collection of website addresses or URLs (Company website, blog, Facebook page, etc)',
		),
	Websites_LinkedIn: updateUrlsInput
		.nullable()
		.optional()
		.describe(
			'Collection of website addresses or URLs (Company website, blog, Facebook page, etc)',
		),
	Websites_Other: updateUrlsInput
		.nullable()
		.optional()
		.describe(
			'Collection of website addresses or URLs (Company website, blog, Facebook page, etc)',
		),
	Websites_Other_Alternate: updateUrlsInput
		.nullable()
		.optional()
		.describe(
			'Collection of website addresses or URLs (Company website, blog, Facebook page, etc)',
		),
	Websites_Twitter: updateUrlsInput
		.nullable()
		.optional()
		.describe(
			'Collection of website addresses or URLs (Company website, blog, Facebook page, etc)',
		),
});
const createWorkHistoryTimelineItemInput = z.strictObject({
	CompanyId: lookupInput
		.nullable()
		.optional()
		.describe('The company of a work history item.'),
	Details: z
		.string()
		.nullable()
		.optional()
		.describe(
			'Text details or other notes about a work history item. Allows some basic HTML.',
		),
	IsPrimary: z
		.boolean()
		.describe(
			'Whether a work history item is the current position of the target.',
		),
	JobTitle: z
		.string()
		.nullable()
		.optional()
		.describe('The job title of a work history item.'),
	WhenEnd: instant
		.nullable()
		.optional()
		.describe('The month and year when work ended.'),
	WhenStart: instant
		.nullable()
		.optional()
		.describe('The month and year when work started.'),
});
const createEducationTimelineItemInput = z.strictObject({
	AcademicHonorIds: z
		.array(lookupInput)
		.nullable()
		.optional()
		.describe('Any academic honors achieved.'),
	AccreditationId: lookupInput
		.nullable()
		.optional()
		.describe('The accreditation, or degree, achieved.'),
	AccreditingInstitutionId: lookupInput
		.nullable()
		.optional()
		.describe(
			'The accrediting institution where the accreditation was achieved.',
		),
	Details: z
		.string()
		.nullable()
		.optional()
		.describe(
			'Text details or other notes about an education item. Allows some basic HTML.',
		),
	IsPrimary: z
		.boolean()
		.describe('Whether an education item is the highest education achieved.'),
	WhenEnd: instant
		.nullable()
		.optional()
		.describe('The year when education ended.'),
	WhenStart: instant
		.nullable()
		.optional()
		.describe('The year when education started.'),
});
const createInstantAddressesInput = z.strictObject({
	IsPrimary: z.boolean().nullable().optional(),
	Value: z.string().nullable().optional(),
});
const createDatesInput = z.strictObject({
	IsPrimary: z.boolean().nullable().optional(),
	Value: instant.nullable().optional(),
});
const updateWorkHistoryTimelineItemInput = z.strictObject({
	CompanyId: lookupInput
		.nullable()
		.optional()
		.describe('The company of a work history item.'),
	Details: z
		.string()
		.nullable()
		.optional()
		.describe(
			'Text details or other notes about a work history item. Allows some basic HTML.',
		),
	IsPrimary: z
		.boolean()
		.describe(
			'Whether a work history item is the current position of the target.',
		),
	JobTitle: z
		.string()
		.nullable()
		.optional()
		.describe('The job title of a work history item.'),
	WhenEnd: instant
		.nullable()
		.optional()
		.describe('The month and year when work ended.'),
	WhenStart: instant
		.nullable()
		.optional()
		.describe('The month and year when work started.'),
});
const updateEducationTimelineItemInput = z.strictObject({
	AcademicHonorIds: z
		.array(lookupInput)
		.nullable()
		.optional()
		.describe('Any academic honors achieved.'),
	AccreditationId: lookupInput
		.nullable()
		.optional()
		.describe('The accreditation, or degree, achieved.'),
	AccreditingInstitutionId: lookupInput
		.nullable()
		.optional()
		.describe(
			'The accrediting institution where the accreditation was achieved.',
		),
	Details: z
		.string()
		.nullable()
		.optional()
		.describe(
			'Text details or other notes about an education item. Allows some basic HTML.',
		),
	IsPrimary: z
		.boolean()
		.describe('Whether an education item is the highest education achieved.'),
	WhenEnd: instant
		.nullable()
		.optional()
		.describe('The year when education ended.'),
	WhenStart: instant
		.nullable()
		.optional()
		.describe('The year when education started.'),
});
const updateInstantAddressesInput = z.strictObject({
	IsPrimary: z.boolean().nullable().optional(),
	Value: z.string().nullable().optional(),
	Id: id.nullable().optional().describe('The globally unique Id of a record.'),
});
const updateDatesInput = z.strictObject({
	IsPrimary: z.boolean().nullable().optional(),
	Value: instant.nullable().optional(),
	Id: id.nullable().optional().describe('The globally unique Id of a record.'),
});
const createContactsInput = z.strictObject({
	ContactNumber: z
		.string()
		.nullable()
		.optional()
		.describe('A user-customizable number representing a contact.'),
	CustomFields: map
		.nullable()
		.optional()
		.describe('A property bag for custom fields, keyed by logical name.'),
	Description: z
		.string()
		.nullable()
		.optional()
		.describe(
			'A general description of the Contact. This can include formatted text.',
		),
	DesiredSalaryMax: z
		.number()
		.nullable()
		.optional()
		.describe('Maximum Desired Salary'),
	DesiredSalaryMin: z
		.number()
		.nullable()
		.optional()
		.describe('Minimum Desired Salary'),
	ExternalPrimaryKey: z
		.string()
		.nullable()
		.optional()
		.describe(
			'The external Id of a record. Not guaranteed to be globally unique.',
		),
	FirstName: z
		.string()
		.nullable()
		.optional()
		.describe("The Contact's first name or given name."),
	LastName: z
		.string()
		.nullable()
		.optional()
		.describe("The Contact's last name, surname, or family name."),
	MiddleName: z
		.string()
		.nullable()
		.optional()
		.describe("The Contact's middle name or middle initial"),
	NickName: z
		.string()
		.nullable()
		.optional()
		.describe("The Contact's nick name"),
	RecordType: z
		.number()
		.int()
		.nullable()
		.optional()
		.describe(
			'The type of Contact (Either "Candidate", "Client Contact", or both)',
		),
	Salary: z
		.number()
		.nullable()
		.optional()
		.describe(
			"The Contact's salary. This field can be hidden from non-administrator users in Security Settings.",
		),
	SalaryDetails: z
		.string()
		.nullable()
		.optional()
		.describe(
			'Additional free-form salary details, such as benefits or bonuses.',
		),
	SpokenTo: z.boolean().nullable().optional(),
	Addresses_Business: createAddressesInput
		.nullable()
		.optional()
		.describe('A collection of addresses (Home address, Work Address, etc.)'),
	Addresses_Home: createAddressesInput
		.nullable()
		.optional()
		.describe('A collection of addresses (Home address, Work Address, etc.)'),
	Addresses_Other: createAddressesInput
		.nullable()
		.optional()
		.describe('A collection of addresses (Home address, Work Address, etc.)'),
	ContactSourceId: lookupInput
		.nullable()
		.optional()
		.describe(
			'Tracks the original source of a candidate. i.e., which job board the candidate came from or who referred them',
		),
	CurrentPosition: createWorkHistoryTimelineItemInput
		.nullable()
		.optional()
		.describe(
			"The Contact's current company and job title (and optionally, the start date and end date).",
		),
	Education: createEducationTimelineItemInput
		.nullable()
		.optional()
		.describe(
			"The Contact's education info (School, Degree, Graduation Year, etc.)",
		),
	EmailAddresses_Other: createEmailAddressesInput
		.nullable()
		.optional()
		.describe(
			'A collection of email addresses (Personal Email, Work Email, etc.)',
		),
	EmailAddresses_Other_Alternate: createEmailAddressesInput
		.nullable()
		.optional()
		.describe(
			'A collection of email addresses (Personal Email, Work Email, etc.)',
		),
	EmailAddresses_Personal: createEmailAddressesInput
		.nullable()
		.optional()
		.describe(
			'A collection of email addresses (Personal Email, Work Email, etc.)',
		),
	EmailAddresses_Personal_Other: createEmailAddressesInput
		.nullable()
		.optional()
		.describe(
			'A collection of email addresses (Personal Email, Work Email, etc.)',
		),
	EmailAddresses_Potential: createEmailAddressesInput
		.nullable()
		.optional()
		.describe(
			'A collection of email addresses (Personal Email, Work Email, etc.)',
		),
	EmailAddresses_Work: createEmailAddressesInput
		.nullable()
		.optional()
		.describe(
			'A collection of email addresses (Personal Email, Work Email, etc.)',
		),
	EmailAddresses_Work_Other: createEmailAddressesInput
		.nullable()
		.optional()
		.describe(
			'A collection of email addresses (Personal Email, Work Email, etc.)',
		),
	EthnicityId: lookupInput
		.nullable()
		.optional()
		.describe("The Contact's ethnicity"),
	GenderId: lookupInput.nullable().optional().describe("The Contact's gender"),
	IconAttachmentId: lookupInput
		.nullable()
		.optional()
		.describe("The attachment to use as a Contact's profile picture."),
	InstantAddresses_AIM: createInstantAddressesInput
		.nullable()
		.optional()
		.describe(
			"A collection of the contact's social and instant messaging addresses (e.g., Skype, Twitter, Facetime, Google Talk)",
		),
	InstantAddresses_FacebookChat: createInstantAddressesInput
		.nullable()
		.optional()
		.describe(
			"A collection of the contact's social and instant messaging addresses (e.g., Skype, Twitter, Facetime, Google Talk)",
		),
	InstantAddresses_FaceTime: createInstantAddressesInput
		.nullable()
		.optional()
		.describe(
			"A collection of the contact's social and instant messaging addresses (e.g., Skype, Twitter, Facetime, Google Talk)",
		),
	InstantAddresses_GoogleTalk: createInstantAddressesInput
		.nullable()
		.optional()
		.describe(
			"A collection of the contact's social and instant messaging addresses (e.g., Skype, Twitter, Facetime, Google Talk)",
		),
	InstantAddresses_ICQ: createInstantAddressesInput
		.nullable()
		.optional()
		.describe(
			"A collection of the contact's social and instant messaging addresses (e.g., Skype, Twitter, Facetime, Google Talk)",
		),
	InstantAddresses_Other: createInstantAddressesInput
		.nullable()
		.optional()
		.describe(
			"A collection of the contact's social and instant messaging addresses (e.g., Skype, Twitter, Facetime, Google Talk)",
		),
	InstantAddresses_Skype: createInstantAddressesInput
		.nullable()
		.optional()
		.describe(
			"A collection of the contact's social and instant messaging addresses (e.g., Skype, Twitter, Facetime, Google Talk)",
		),
	InstantAddresses_Twitter: createInstantAddressesInput
		.nullable()
		.optional()
		.describe(
			"A collection of the contact's social and instant messaging addresses (e.g., Skype, Twitter, Facetime, Google Talk)",
		),
	InstantAddresses_Yahoo_Msg: createInstantAddressesInput
		.nullable()
		.optional()
		.describe(
			"A collection of the contact's social and instant messaging addresses (e.g., Skype, Twitter, Facetime, Google Talk)",
		),
	JobTypeIds: z
		.array(lookupInput)
		.nullable()
		.optional()
		.describe(
			'The type of job this Contact works or is willing to work ("Full time", "Part Time", "Hourly", etc.)',
		),
	KeyDates_Anniversary: createDatesInput
		.nullable()
		.optional()
		.describe(
			'A collection of key dates for this Contact (Birthday, Anniversary, etc.)',
		),
	KeyDates_Birthday: createDatesInput
		.nullable()
		.optional()
		.describe(
			'A collection of key dates for this Contact (Birthday, Anniversary, etc.)',
		),
	KeyDates_Other: createDatesInput
		.nullable()
		.optional()
		.describe(
			'A collection of key dates for this Contact (Birthday, Anniversary, etc.)',
		),
	Owners: z
		.array(ownerInput)
		.nullable()
		.optional()
		.describe(
			'Tracks the Crelate user (or users) who owns this Contact record. This decides who owns the record.',
		),
	PhoneNumbers_Fax: createPhoneNumbersInput
		.nullable()
		.optional()
		.describe(
			"A collection of the Contact's phone numbers (including Mobile, Work, Home, etc.)",
		),
	PhoneNumbers_Home: createPhoneNumbersInput
		.nullable()
		.optional()
		.describe(
			"A collection of the Contact's phone numbers (including Mobile, Work, Home, etc.)",
		),
	PhoneNumbers_Mobile: createPhoneNumbersInput
		.nullable()
		.optional()
		.describe(
			"A collection of the Contact's phone numbers (including Mobile, Work, Home, etc.)",
		),
	PhoneNumbers_Mobile_Other: createPhoneNumbersInput
		.nullable()
		.optional()
		.describe(
			"A collection of the Contact's phone numbers (including Mobile, Work, Home, etc.)",
		),
	PhoneNumbers_Other: createPhoneNumbersInput
		.nullable()
		.optional()
		.describe(
			"A collection of the Contact's phone numbers (including Mobile, Work, Home, etc.)",
		),
	PhoneNumbers_Other_Alternate: createPhoneNumbersInput
		.nullable()
		.optional()
		.describe(
			"A collection of the Contact's phone numbers (including Mobile, Work, Home, etc.)",
		),
	PhoneNumbers_Potential: createPhoneNumbersInput
		.nullable()
		.optional()
		.describe(
			"A collection of the Contact's phone numbers (including Mobile, Work, Home, etc.)",
		),
	PhoneNumbers_Skype: createPhoneNumbersInput
		.nullable()
		.optional()
		.describe(
			"A collection of the Contact's phone numbers (including Mobile, Work, Home, etc.)",
		),
	PhoneNumbers_Work_Direct: createPhoneNumbersInput
		.nullable()
		.optional()
		.describe(
			"A collection of the Contact's phone numbers (including Mobile, Work, Home, etc.)",
		),
	PhoneNumbers_Work_Main: createPhoneNumbersInput
		.nullable()
		.optional()
		.describe(
			"A collection of the Contact's phone numbers (including Mobile, Work, Home, etc.)",
		),
	PhoneNumbers_Work_Other: createPhoneNumbersInput
		.nullable()
		.optional()
		.describe(
			"A collection of the Contact's phone numbers (including Mobile, Work, Home, etc.)",
		),
	PreferredContactMethodTypeId: lookupInput
		.nullable()
		.optional()
		.describe("The Contact's preferred contact method (Email, Phone, or Text)"),
	RelatedContacts_Assistant: createRelatedContactsInput
		.nullable()
		.optional()
		.describe(
			'A collection of other Contacts that are related to the contact (e.g., "Spouse", "Assistant", "Referred By")',
		),
	RelatedContacts_OtherContact: createRelatedContactsInput
		.nullable()
		.optional()
		.describe(
			'A collection of other Contacts that are related to the contact (e.g., "Spouse", "Assistant", "Referred By")',
		),
	RelatedContacts_ReferredBy: createRelatedContactsInput
		.nullable()
		.optional()
		.describe(
			'A collection of other Contacts that are related to the contact (e.g., "Spouse", "Assistant", "Referred By")',
		),
	RelatedContacts_Spouse: createRelatedContactsInput
		.nullable()
		.optional()
		.describe(
			'A collection of other Contacts that are related to the contact (e.g., "Spouse", "Assistant", "Referred By")',
		),
	Salutation: lookupInput
		.nullable()
		.optional()
		.describe(
			'The Contact\'s salutation or name prefix (e.g. "Mr.", "Mrs.", "Dr.")',
		),
	SuffixId: lookupInput
		.nullable()
		.optional()
		.describe('The Contact\'s suffix ("Sr.", "Jr.", etc.)'),
	Tags: z
		.record(z.string(), z.array(lookupInput))
		.nullable()
		.optional()
		.describe('The tags for the Contact.'),
	Websites_Blog: createUrlsInput
		.nullable()
		.optional()
		.describe(
			'A collection of website addresses or URLs (LinkedIn, Facebook, Personal Blog, etc.)',
		),
	Websites_Business: createUrlsInput
		.nullable()
		.optional()
		.describe(
			'A collection of website addresses or URLs (LinkedIn, Facebook, Personal Blog, etc.)',
		),
	Websites_Facebook: createUrlsInput
		.nullable()
		.optional()
		.describe(
			'A collection of website addresses or URLs (LinkedIn, Facebook, Personal Blog, etc.)',
		),
	Websites_GitHub: createUrlsInput
		.nullable()
		.optional()
		.describe(
			'A collection of website addresses or URLs (LinkedIn, Facebook, Personal Blog, etc.)',
		),
	Websites_LinkedIn: createUrlsInput
		.nullable()
		.optional()
		.describe(
			'A collection of website addresses or URLs (LinkedIn, Facebook, Personal Blog, etc.)',
		),
	Websites_Other: createUrlsInput
		.nullable()
		.optional()
		.describe(
			'A collection of website addresses or URLs (LinkedIn, Facebook, Personal Blog, etc.)',
		),
	Websites_Other_Alternate: createUrlsInput
		.nullable()
		.optional()
		.describe(
			'A collection of website addresses or URLs (LinkedIn, Facebook, Personal Blog, etc.)',
		),
	Websites_Personal: createUrlsInput
		.nullable()
		.optional()
		.describe(
			'A collection of website addresses or URLs (LinkedIn, Facebook, Personal Blog, etc.)',
		),
	Websites_Portfolio: createUrlsInput
		.nullable()
		.optional()
		.describe(
			'A collection of website addresses or URLs (LinkedIn, Facebook, Personal Blog, etc.)',
		),
	Websites_Quora: createUrlsInput
		.nullable()
		.optional()
		.describe(
			'A collection of website addresses or URLs (LinkedIn, Facebook, Personal Blog, etc.)',
		),
	Websites_RSSFeed: createUrlsInput
		.nullable()
		.optional()
		.describe(
			'A collection of website addresses or URLs (LinkedIn, Facebook, Personal Blog, etc.)',
		),
});
const updateContactsInput = z.strictObject({
	ContactNumber: z
		.string()
		.nullable()
		.optional()
		.describe('A user-customizable number representing a contact.'),
	CustomFields: map
		.nullable()
		.optional()
		.describe('A property bag for custom fields, keyed by logical name.'),
	Description: z
		.string()
		.nullable()
		.optional()
		.describe(
			'A general description of the Contact. This can include formatted text.',
		),
	DesiredSalaryMax: z
		.number()
		.nullable()
		.optional()
		.describe('Maximum Desired Salary'),
	DesiredSalaryMin: z
		.number()
		.nullable()
		.optional()
		.describe('Minimum Desired Salary'),
	ExternalPrimaryKey: z
		.string()
		.nullable()
		.optional()
		.describe(
			'The external Id of a record. Not guaranteed to be globally unique.',
		),
	FirstName: z
		.string()
		.nullable()
		.optional()
		.describe("The Contact's first name or given name."),
	LastName: z
		.string()
		.nullable()
		.optional()
		.describe("The Contact's last name, surname, or family name."),
	MiddleName: z
		.string()
		.nullable()
		.optional()
		.describe("The Contact's middle name or middle initial"),
	NickName: z
		.string()
		.nullable()
		.optional()
		.describe("The Contact's nick name"),
	RecordType: z
		.number()
		.int()
		.nullable()
		.optional()
		.describe(
			'The type of Contact (Either "Candidate", "Client Contact", or both)',
		),
	Salary: z
		.number()
		.nullable()
		.optional()
		.describe(
			"The Contact's salary. This field can be hidden from non-administrator users in Security Settings.",
		),
	SalaryDetails: z
		.string()
		.nullable()
		.optional()
		.describe(
			'Additional free-form salary details, such as benefits or bonuses.',
		),
	SpokenTo: z.boolean().nullable().optional(),
	Addresses_Business: updateAddressesInput
		.nullable()
		.optional()
		.describe('A collection of addresses (Home address, Work Address, etc.)'),
	Addresses_Home: updateAddressesInput
		.nullable()
		.optional()
		.describe('A collection of addresses (Home address, Work Address, etc.)'),
	Addresses_Other: updateAddressesInput
		.nullable()
		.optional()
		.describe('A collection of addresses (Home address, Work Address, etc.)'),
	ContactSourceId: lookupInput
		.nullable()
		.optional()
		.describe(
			'Tracks the original source of a candidate. i.e., which job board the candidate came from or who referred them',
		),
	CurrentPosition: updateWorkHistoryTimelineItemInput
		.nullable()
		.optional()
		.describe(
			"The Contact's current company and job title (and optionally, the start date and end date).",
		),
	Education: updateEducationTimelineItemInput
		.nullable()
		.optional()
		.describe(
			"The Contact's education info (School, Degree, Graduation Year, etc.)",
		),
	EmailAddresses_Other: updateEmailAddressesInput
		.nullable()
		.optional()
		.describe(
			'A collection of email addresses (Personal Email, Work Email, etc.)',
		),
	EmailAddresses_Other_Alternate: updateEmailAddressesInput
		.nullable()
		.optional()
		.describe(
			'A collection of email addresses (Personal Email, Work Email, etc.)',
		),
	EmailAddresses_Personal: updateEmailAddressesInput
		.nullable()
		.optional()
		.describe(
			'A collection of email addresses (Personal Email, Work Email, etc.)',
		),
	EmailAddresses_Personal_Other: updateEmailAddressesInput
		.nullable()
		.optional()
		.describe(
			'A collection of email addresses (Personal Email, Work Email, etc.)',
		),
	EmailAddresses_Potential: updateEmailAddressesInput
		.nullable()
		.optional()
		.describe(
			'A collection of email addresses (Personal Email, Work Email, etc.)',
		),
	EmailAddresses_Work: updateEmailAddressesInput
		.nullable()
		.optional()
		.describe(
			'A collection of email addresses (Personal Email, Work Email, etc.)',
		),
	EmailAddresses_Work_Other: updateEmailAddressesInput
		.nullable()
		.optional()
		.describe(
			'A collection of email addresses (Personal Email, Work Email, etc.)',
		),
	EthnicityId: lookupInput
		.nullable()
		.optional()
		.describe("The Contact's ethnicity"),
	GenderId: lookupInput.nullable().optional().describe("The Contact's gender"),
	IconAttachmentId: lookupInput
		.nullable()
		.optional()
		.describe("The attachment to use as a Contact's profile picture."),
	Id: id.nullable().describe('The globally unique Id of a record.'),
	InstantAddresses_AIM: updateInstantAddressesInput
		.nullable()
		.optional()
		.describe(
			"A collection of the contact's social and instant messaging addresses (e.g., Skype, Twitter, Facetime, Google Talk)",
		),
	InstantAddresses_FacebookChat: updateInstantAddressesInput
		.nullable()
		.optional()
		.describe(
			"A collection of the contact's social and instant messaging addresses (e.g., Skype, Twitter, Facetime, Google Talk)",
		),
	InstantAddresses_FaceTime: updateInstantAddressesInput
		.nullable()
		.optional()
		.describe(
			"A collection of the contact's social and instant messaging addresses (e.g., Skype, Twitter, Facetime, Google Talk)",
		),
	InstantAddresses_GoogleTalk: updateInstantAddressesInput
		.nullable()
		.optional()
		.describe(
			"A collection of the contact's social and instant messaging addresses (e.g., Skype, Twitter, Facetime, Google Talk)",
		),
	InstantAddresses_ICQ: updateInstantAddressesInput
		.nullable()
		.optional()
		.describe(
			"A collection of the contact's social and instant messaging addresses (e.g., Skype, Twitter, Facetime, Google Talk)",
		),
	InstantAddresses_Other: updateInstantAddressesInput
		.nullable()
		.optional()
		.describe(
			"A collection of the contact's social and instant messaging addresses (e.g., Skype, Twitter, Facetime, Google Talk)",
		),
	InstantAddresses_Skype: updateInstantAddressesInput
		.nullable()
		.optional()
		.describe(
			"A collection of the contact's social and instant messaging addresses (e.g., Skype, Twitter, Facetime, Google Talk)",
		),
	InstantAddresses_Twitter: updateInstantAddressesInput
		.nullable()
		.optional()
		.describe(
			"A collection of the contact's social and instant messaging addresses (e.g., Skype, Twitter, Facetime, Google Talk)",
		),
	InstantAddresses_Yahoo_Msg: updateInstantAddressesInput
		.nullable()
		.optional()
		.describe(
			"A collection of the contact's social and instant messaging addresses (e.g., Skype, Twitter, Facetime, Google Talk)",
		),
	JobTypeIds: z
		.array(lookupInput)
		.nullable()
		.optional()
		.describe(
			'The type of job this Contact works or is willing to work ("Full time", "Part Time", "Hourly", etc.)',
		),
	KeyDates_Anniversary: updateDatesInput
		.nullable()
		.optional()
		.describe(
			'A collection of key dates for this Contact (Birthday, Anniversary, etc.)',
		),
	KeyDates_Birthday: updateDatesInput
		.nullable()
		.optional()
		.describe(
			'A collection of key dates for this Contact (Birthday, Anniversary, etc.)',
		),
	KeyDates_Other: updateDatesInput
		.nullable()
		.optional()
		.describe(
			'A collection of key dates for this Contact (Birthday, Anniversary, etc.)',
		),
	Owners: z
		.array(ownerInput)
		.nullable()
		.optional()
		.describe(
			'Tracks the Crelate user (or users) who owns this Contact record. This decides who owns the record.',
		),
	PhoneNumbers_Fax: updatePhoneNumbersInput
		.nullable()
		.optional()
		.describe(
			"A collection of the Contact's phone numbers (including Mobile, Work, Home, etc.)",
		),
	PhoneNumbers_Home: updatePhoneNumbersInput
		.nullable()
		.optional()
		.describe(
			"A collection of the Contact's phone numbers (including Mobile, Work, Home, etc.)",
		),
	PhoneNumbers_Mobile: updatePhoneNumbersInput
		.nullable()
		.optional()
		.describe(
			"A collection of the Contact's phone numbers (including Mobile, Work, Home, etc.)",
		),
	PhoneNumbers_Mobile_Other: updatePhoneNumbersInput
		.nullable()
		.optional()
		.describe(
			"A collection of the Contact's phone numbers (including Mobile, Work, Home, etc.)",
		),
	PhoneNumbers_Other: updatePhoneNumbersInput
		.nullable()
		.optional()
		.describe(
			"A collection of the Contact's phone numbers (including Mobile, Work, Home, etc.)",
		),
	PhoneNumbers_Other_Alternate: updatePhoneNumbersInput
		.nullable()
		.optional()
		.describe(
			"A collection of the Contact's phone numbers (including Mobile, Work, Home, etc.)",
		),
	PhoneNumbers_Potential: updatePhoneNumbersInput
		.nullable()
		.optional()
		.describe(
			"A collection of the Contact's phone numbers (including Mobile, Work, Home, etc.)",
		),
	PhoneNumbers_Skype: updatePhoneNumbersInput
		.nullable()
		.optional()
		.describe(
			"A collection of the Contact's phone numbers (including Mobile, Work, Home, etc.)",
		),
	PhoneNumbers_Work_Direct: updatePhoneNumbersInput
		.nullable()
		.optional()
		.describe(
			"A collection of the Contact's phone numbers (including Mobile, Work, Home, etc.)",
		),
	PhoneNumbers_Work_Main: updatePhoneNumbersInput
		.nullable()
		.optional()
		.describe(
			"A collection of the Contact's phone numbers (including Mobile, Work, Home, etc.)",
		),
	PhoneNumbers_Work_Other: updatePhoneNumbersInput
		.nullable()
		.optional()
		.describe(
			"A collection of the Contact's phone numbers (including Mobile, Work, Home, etc.)",
		),
	PreferredContactMethodTypeId: lookupInput
		.nullable()
		.optional()
		.describe("The Contact's preferred contact method (Email, Phone, or Text)"),
	RelatedContacts_Assistant: updateRelatedContactsInput
		.nullable()
		.optional()
		.describe(
			'A collection of other Contacts that are related to the contact (e.g., "Spouse", "Assistant", "Referred By")',
		),
	RelatedContacts_OtherContact: updateRelatedContactsInput
		.nullable()
		.optional()
		.describe(
			'A collection of other Contacts that are related to the contact (e.g., "Spouse", "Assistant", "Referred By")',
		),
	RelatedContacts_ReferredBy: updateRelatedContactsInput
		.nullable()
		.optional()
		.describe(
			'A collection of other Contacts that are related to the contact (e.g., "Spouse", "Assistant", "Referred By")',
		),
	RelatedContacts_Spouse: updateRelatedContactsInput
		.nullable()
		.optional()
		.describe(
			'A collection of other Contacts that are related to the contact (e.g., "Spouse", "Assistant", "Referred By")',
		),
	Salutation: lookupInput
		.nullable()
		.optional()
		.describe(
			'The Contact\'s salutation or name prefix (e.g. "Mr.", "Mrs.", "Dr.")',
		),
	SuffixId: lookupInput
		.nullable()
		.optional()
		.describe('The Contact\'s suffix ("Sr.", "Jr.", etc.)'),
	Websites_Blog: updateUrlsInput
		.nullable()
		.optional()
		.describe(
			'A collection of website addresses or URLs (LinkedIn, Facebook, Personal Blog, etc.)',
		),
	Websites_Business: updateUrlsInput
		.nullable()
		.optional()
		.describe(
			'A collection of website addresses or URLs (LinkedIn, Facebook, Personal Blog, etc.)',
		),
	Websites_Facebook: updateUrlsInput
		.nullable()
		.optional()
		.describe(
			'A collection of website addresses or URLs (LinkedIn, Facebook, Personal Blog, etc.)',
		),
	Websites_GitHub: updateUrlsInput
		.nullable()
		.optional()
		.describe(
			'A collection of website addresses or URLs (LinkedIn, Facebook, Personal Blog, etc.)',
		),
	Websites_LinkedIn: updateUrlsInput
		.nullable()
		.optional()
		.describe(
			'A collection of website addresses or URLs (LinkedIn, Facebook, Personal Blog, etc.)',
		),
	Websites_Other: updateUrlsInput
		.nullable()
		.optional()
		.describe(
			'A collection of website addresses or URLs (LinkedIn, Facebook, Personal Blog, etc.)',
		),
	Websites_Other_Alternate: updateUrlsInput
		.nullable()
		.optional()
		.describe(
			'A collection of website addresses or URLs (LinkedIn, Facebook, Personal Blog, etc.)',
		),
	Websites_Personal: updateUrlsInput
		.nullable()
		.optional()
		.describe(
			'A collection of website addresses or URLs (LinkedIn, Facebook, Personal Blog, etc.)',
		),
	Websites_Portfolio: updateUrlsInput
		.nullable()
		.optional()
		.describe(
			'A collection of website addresses or URLs (LinkedIn, Facebook, Personal Blog, etc.)',
		),
	Websites_Quora: updateUrlsInput
		.nullable()
		.optional()
		.describe(
			'A collection of website addresses or URLs (LinkedIn, Facebook, Personal Blog, etc.)',
		),
	Websites_RSSFeed: updateUrlsInput
		.nullable()
		.optional()
		.describe(
			'A collection of website addresses or URLs (LinkedIn, Facebook, Personal Blog, etc.)',
		),
});
const createJobsInput = z.strictObject({
	ActualValue: z
		.number()
		.nullable()
		.optional()
		.describe(
			'This records the actual value of the Job after it is closed (either won or lost)',
		),
	Approvals: z
		.number()
		.int()
		.nullable()
		.optional()
		.describe('The approvals option for Temp Hire Job.'),
	ApprovalsDueOn: z
		.number()
		.int()
		.nullable()
		.optional()
		.describe(
			'The enumerated option for what day time approval is due relative to the Time Submission Period end for the Job.',
		),
	ApprovalsDueOnTime: instant
		.nullable()
		.optional()
		.describe(
			'The time of day when approval of time is due relative to the Time Submission Period end for the Job.',
		),
	BillRate: z
		.number()
		.nullable()
		.optional()
		.describe('The actual or expected bill rate for this Job'),
	Bonus: z
		.number()
		.nullable()
		.optional()
		.describe('The actual or expected yearly bonus of the position'),
	BurdenRate: z
		.number()
		.nullable()
		.optional()
		.describe(
			'A monetary amount used to calculate the total cost of hiring and maintaining an employee beyond their direct compensation in wages',
		),
	BurdenRatePercentage: z
		.number()
		.nullable()
		.optional()
		.describe(
			'The percentage used to calculate the total cost of hiring and maintaining an employee beyond their direct compensation in wages',
		),
	Cadence: z
		.number()
		.int()
		.nullable()
		.optional()
		.describe('The time submission cadence of the Job.'),
	Commission: z
		.number()
		.nullable()
		.optional()
		.describe('The commision charged for this Job'),
	Compensation: z
		.number()
		.nullable()
		.optional()
		.describe('Compensation or Job salary (Dollar amount)'),
	CompensationDetails: z
		.string()
		.nullable()
		.optional()
		.describe('Additional compensation (benefits, bonuses, etc.)'),
	CustomFields: map
		.nullable()
		.optional()
		.describe('A property bag for custom fields, keyed by logical name.'),
	Description: z
		.string()
		.nullable()
		.optional()
		.describe(
			'A full description of the Job (This can include formatted text)',
		),
	Discount: z
		.number()
		.nullable()
		.optional()
		.describe('Discount applied to the fee for this Job'),
	Duration: z
		.number()
		.int()
		.nullable()
		.optional()
		.describe('Estimated duration for the assignments to this job'),
	EstimatedCloseDate: instant
		.nullable()
		.optional()
		.describe('The date that the Job is estimated to close by'),
	EstimatedEndDate: instant
		.nullable()
		.optional()
		.describe(
			'Indicates when the Job is estimated to end if the Job is not permanent',
		),
	ExternalPrimaryKey: z
		.string()
		.nullable()
		.optional()
		.describe(
			'The external Id of a record. Not guaranteed to be globally unique.',
		),
	Fee: z
		.number()
		.nullable()
		.optional()
		.describe('The fee charged for this Job'),
	FeePercent: z
		.number()
		.nullable()
		.optional()
		.describe('The fee charged for this Job (as a percentage of salary)'),
	HourlyRate: z
		.number()
		.nullable()
		.optional()
		.describe('The actual or expected hourly rate of this position'),
	IsOnHold: z
		.boolean()
		.nullable()
		.optional()
		.describe('Whether the Job has been put on hold'),
	JobSchedule: z
		.string()
		.nullable()
		.optional()
		.describe('A description of the work schedule for the Job.'),
	Margin: z
		.number()
		.nullable()
		.optional()
		.describe('The actual or expected margin for this Job'),
	Name: z.string().nullable().optional().describe('Job Name'),
	NumberOfOpenings: z
		.number()
		.int()
		.nullable()
		.optional()
		.describe('Number of openings available for this position'),
	NumberOfPlacements: z
		.number()
		.int()
		.nullable()
		.optional()
		.describe('The number of assignments made on this Job.'),
	OTBillRate: z.number().nullable().optional().describe('Overtime bill rate'),
	OTBillRateMultiplier: z
		.number()
		.nullable()
		.optional()
		.describe(
			'Overtime bill rate multiplier. Can be used to calculate overtime bill rate',
		),
	OTPayRate: z
		.number()
		.nullable()
		.optional()
		.describe(
			'Overtime pay rate, may be calculated based on overtime rate multiplier or a flat rate',
		),
	OTPayRateMultiplier: z
		.number()
		.nullable()
		.optional()
		.describe('Used to calculate overtime pay'),
	PayRate: z
		.number()
		.nullable()
		.optional()
		.describe(
			'Pay rate for this Job can be hourly or salary depending on the PayRateType.',
		),
	PayRateType: z
		.number()
		.int()
		.nullable()
		.optional()
		.describe('Determines if PayRate is hourly or salary.'),
	PlacementStatus: z
		.number()
		.int()
		.nullable()
		.optional()
		.describe(
			'The overall placement status of the placements/assignments on this Job. Describes the relationship between Number of Assignments and No. of Openings.',
		),
	PotentialValue: z
		.number()
		.nullable()
		.optional()
		.describe(
			'The total potential value of the Job. This is the amount you expect to gain if this Job is "won".',
		),
	Probability: z
		.number()
		.nullable()
		.optional()
		.describe(
			'The estimated probability that the Job will result in a "win" (percentage, 0 to 100)',
		),
	Salary: z
		.number()
		.nullable()
		.optional()
		.describe('The actual or expected salary of the position'),
	Shift: z
		.number()
		.int()
		.nullable()
		.optional()
		.describe('General description of the work schedule'),
	StartDate: instant
		.nullable()
		.optional()
		.describe('Work or employment start date'),
	TimeCardDueOnTime: instant
		.nullable()
		.optional()
		.describe('The time of day when timecards are due for the Job.'),
	TimeCardsDueOn: z
		.number()
		.int()
		.nullable()
		.optional()
		.describe(
			'The enumerated option for what day timecards are due relative to the Time Submission Period end for the Job.',
		),
	TotalHours: z
		.number()
		.nullable()
		.optional()
		.describe('The expected total number of hours for this position'),
	AccountId: lookupInput
		.nullable()
		.optional()
		.describe('The company associated with this Job'),
	AccountManagerId: lookupInput
		.nullable()
		.optional()
		.describe('Account manager for the job'),
	AdditionalContacts_Billing: createRelatedContactsInput
		.nullable()
		.optional()
		.describe(
			'Contacts related to this Job (Hiring manager, executive sponsor, etc.)',
		),
	AdditionalContacts_ExecutiveSponsor: createRelatedContactsInput
		.nullable()
		.optional()
		.describe(
			'Contacts related to this Job (Hiring manager, executive sponsor, etc.)',
		),
	AdditionalContacts_HiringManager: createRelatedContactsInput
		.nullable()
		.optional()
		.describe(
			'Contacts related to this Job (Hiring manager, executive sponsor, etc.)',
		),
	AdditionalContacts_InternalRecruiter: createRelatedContactsInput
		.nullable()
		.optional()
		.describe(
			'Contacts related to this Job (Hiring manager, executive sponsor, etc.)',
		),
	AdditionalContacts_OtherContact: createRelatedContactsInput
		.nullable()
		.optional()
		.describe(
			'Contacts related to this Job (Hiring manager, executive sponsor, etc.)',
		),
	AdditionalContacts_Sales_ClientContact: createRelatedContactsInput
		.nullable()
		.optional()
		.describe(
			'Contacts related to this Job (Hiring manager, executive sponsor, etc.)',
		),
	HiringManagerId: lookupInput
		.nullable()
		.optional()
		.describe(
			'Hiring manager for the Job. The person responsible for communicating with the agency.',
		),
	JobTitleId: lookupInput
		.nullable()
		.optional()
		.describe('The job title or short description for this Job.'),
	JobTypeIds: z
		.array(lookupInput)
		.nullable()
		.optional()
		.describe('The type of job (Full time, Part time, Hourly, etc.)'),
	LeadSourceId: lookupInput
		.nullable()
		.optional()
		.describe('The standardized Lead Source of the Job.'),
	Locations_Business: createAddressesInput
		.nullable()
		.optional()
		.describe('The location where this Job is available'),
	Locations_Other: createAddressesInput
		.nullable()
		.optional()
		.describe('The location where this Job is available'),
	OpportunityTypeId: lookupInput
		.nullable()
		.optional()
		.describe('The type of opportunity (e.g., Job, Project)'),
	Owners: z
		.array(ownerInput)
		.nullable()
		.optional()
		.describe(
			'The owners of this Job record. This decides who owns the record.',
		),
	ParentJobId: lookupInput
		.nullable()
		.optional()
		.describe('The linked parent Job of the Job.'),
	PriorityId: lookupInput
		.nullable()
		.optional()
		.describe('The priority of the Job (e.g., Cold, Medium, Hot)'),
	RecruiterId: lookupInput
		.nullable()
		.optional()
		.describe('The id of the primary recruiter for this job'),
	SecondaryRecruiterId: lookupInput
		.nullable()
		.optional()
		.describe(
			'An additional Recruiter working on this Job alongside the primary Recruiter.',
		),
	SourcerId: lookupInput.nullable().optional().describe('Sourcer for the job'),
	Tags: z
		.record(z.string(), z.array(lookupInput))
		.nullable()
		.optional()
		.describe('Tags for the Job.'),
	TimeCardApproverId: lookupAnyInput
		.nullable()
		.optional()
		.describe('The time keeping approver for this job.'),
	TimeEntryFormat: z
		.literal([0, 1, 2])
		.nullable()
		.optional()
		.describe('The type of time entry for Time Keeping information.'),
	Websites_Description: createUrlsInput
		.nullable()
		.optional()
		.describe('Website addresses or URLs associated with this Job'),
	Websites_Other: createUrlsInput
		.nullable()
		.optional()
		.describe('Website addresses or URLs associated with this Job'),
	WorkflowTypeId: lookupInput
		.nullable()
		.optional()
		.describe('The type of workflow (e.g., Recruiting or EmploymentSearch)'),
});
const updateJobsInput = z.strictObject({
	ActualValue: z
		.number()
		.nullable()
		.optional()
		.describe(
			'This records the actual value of the Job after it is closed (either won or lost)',
		),
	Approvals: z
		.number()
		.int()
		.nullable()
		.optional()
		.describe('The approvals option for Temp Hire Job.'),
	ApprovalsDueOn: z
		.number()
		.int()
		.nullable()
		.optional()
		.describe(
			'The enumerated option for what day time approval is due relative to the Time Submission Period end for the Job.',
		),
	ApprovalsDueOnTime: instant
		.nullable()
		.optional()
		.describe(
			'The time of day when approval of time is due relative to the Time Submission Period end for the Job.',
		),
	BillRate: z
		.number()
		.nullable()
		.optional()
		.describe('The actual or expected bill rate for this Job'),
	Bonus: z
		.number()
		.nullable()
		.optional()
		.describe('The actual or expected yearly bonus of the position'),
	BurdenRate: z
		.number()
		.nullable()
		.optional()
		.describe(
			'A monetary amount used to calculate the total cost of hiring and maintaining an employee beyond their direct compensation in wages',
		),
	BurdenRatePercentage: z
		.number()
		.nullable()
		.optional()
		.describe(
			'The percentage used to calculate the total cost of hiring and maintaining an employee beyond their direct compensation in wages',
		),
	Cadence: z
		.number()
		.int()
		.nullable()
		.optional()
		.describe('The time submission cadence of the Job.'),
	Commission: z
		.number()
		.nullable()
		.optional()
		.describe('The commision charged for this Job'),
	Compensation: z
		.number()
		.nullable()
		.optional()
		.describe('Compensation or Job salary (Dollar amount)'),
	CompensationDetails: z
		.string()
		.nullable()
		.optional()
		.describe('Additional compensation (benefits, bonuses, etc.)'),
	CustomFields: map
		.nullable()
		.optional()
		.describe('A property bag for custom fields, keyed by logical name.'),
	Description: z
		.string()
		.nullable()
		.optional()
		.describe(
			'A full description of the Job (This can include formatted text)',
		),
	Discount: z
		.number()
		.nullable()
		.optional()
		.describe('Discount applied to the fee for this Job'),
	Duration: z
		.number()
		.int()
		.nullable()
		.optional()
		.describe('Estimated duration for the assignments to this job'),
	EstimatedCloseDate: instant
		.nullable()
		.optional()
		.describe('The date that the Job is estimated to close by'),
	EstimatedEndDate: instant
		.nullable()
		.optional()
		.describe(
			'Indicates when the Job is estimated to end if the Job is not permanent',
		),
	ExternalPrimaryKey: z
		.string()
		.nullable()
		.optional()
		.describe(
			'The external Id of a record. Not guaranteed to be globally unique.',
		),
	Fee: z
		.number()
		.nullable()
		.optional()
		.describe('The fee charged for this Job'),
	FeePercent: z
		.number()
		.nullable()
		.optional()
		.describe('The fee charged for this Job (as a percentage of salary)'),
	HourlyRate: z
		.number()
		.nullable()
		.optional()
		.describe('The actual or expected hourly rate of this position'),
	IsOnHold: z
		.boolean()
		.nullable()
		.optional()
		.describe('Whether the Job has been put on hold'),
	JobSchedule: z
		.string()
		.nullable()
		.optional()
		.describe('A description of the work schedule for the Job.'),
	Margin: z
		.number()
		.nullable()
		.optional()
		.describe('The actual or expected margin for this Job'),
	Name: z.string().nullable().optional().describe('Job Name'),
	NumberOfOpenings: z
		.number()
		.int()
		.nullable()
		.optional()
		.describe('Number of openings available for this position'),
	NumberOfPlacements: z
		.number()
		.int()
		.nullable()
		.optional()
		.describe('The number of assignments made on this Job.'),
	OTBillRate: z.number().nullable().optional().describe('Overtime bill rate'),
	OTBillRateMultiplier: z
		.number()
		.nullable()
		.optional()
		.describe(
			'Overtime bill rate multiplier. Can be used to calculate overtime bill rate',
		),
	OTPayRate: z
		.number()
		.nullable()
		.optional()
		.describe(
			'Overtime pay rate, may be calculated based on overtime rate multiplier or a flat rate',
		),
	OTPayRateMultiplier: z
		.number()
		.nullable()
		.optional()
		.describe('Used to calculate overtime pay'),
	PayRate: z
		.number()
		.nullable()
		.optional()
		.describe(
			'Pay rate for this Job can be hourly or salary depending on the PayRateType.',
		),
	PayRateType: z
		.number()
		.int()
		.nullable()
		.optional()
		.describe('Determines if PayRate is hourly or salary.'),
	PlacementStatus: z
		.number()
		.int()
		.nullable()
		.optional()
		.describe(
			'The overall placement status of the placements/assignments on this Job. Describes the relationship between Number of Assignments and No. of Openings.',
		),
	PotentialValue: z
		.number()
		.nullable()
		.optional()
		.describe(
			'The total potential value of the Job. This is the amount you expect to gain if this Job is "won".',
		),
	Probability: z
		.number()
		.nullable()
		.optional()
		.describe(
			'The estimated probability that the Job will result in a "win" (percentage, 0 to 100)',
		),
	Salary: z
		.number()
		.nullable()
		.optional()
		.describe('The actual or expected salary of the position'),
	Shift: z
		.number()
		.int()
		.nullable()
		.optional()
		.describe('General description of the work schedule'),
	StartDate: instant
		.nullable()
		.optional()
		.describe('Work or employment start date'),
	TimeCardDueOnTime: instant
		.nullable()
		.optional()
		.describe('The time of day when timecards are due for the Job.'),
	TimeCardsDueOn: z
		.number()
		.int()
		.nullable()
		.optional()
		.describe(
			'The enumerated option for what day timecards are due relative to the Time Submission Period end for the Job.',
		),
	TotalHours: z
		.number()
		.nullable()
		.optional()
		.describe('The expected total number of hours for this position'),
	AccountId: lookupInput
		.nullable()
		.optional()
		.describe('The company associated with this Job'),
	AccountManagerId: lookupInput
		.nullable()
		.optional()
		.describe('Account manager for the job'),
	AdditionalContacts_Billing: updateRelatedContactsInput
		.nullable()
		.optional()
		.describe(
			'Contacts related to this Job (Hiring manager, executive sponsor, etc.)',
		),
	AdditionalContacts_ExecutiveSponsor: updateRelatedContactsInput
		.nullable()
		.optional()
		.describe(
			'Contacts related to this Job (Hiring manager, executive sponsor, etc.)',
		),
	AdditionalContacts_HiringManager: updateRelatedContactsInput
		.nullable()
		.optional()
		.describe(
			'Contacts related to this Job (Hiring manager, executive sponsor, etc.)',
		),
	AdditionalContacts_InternalRecruiter: updateRelatedContactsInput
		.nullable()
		.optional()
		.describe(
			'Contacts related to this Job (Hiring manager, executive sponsor, etc.)',
		),
	AdditionalContacts_OtherContact: updateRelatedContactsInput
		.nullable()
		.optional()
		.describe(
			'Contacts related to this Job (Hiring manager, executive sponsor, etc.)',
		),
	AdditionalContacts_Sales_ClientContact: updateRelatedContactsInput
		.nullable()
		.optional()
		.describe(
			'Contacts related to this Job (Hiring manager, executive sponsor, etc.)',
		),
	HiringManagerId: lookupInput
		.nullable()
		.optional()
		.describe(
			'Hiring manager for the Job. The person responsible for communicating with the agency.',
		),
	Id: id.nullable().describe('The globally unique Id of a record.'),
	JobTitleId: lookupInput
		.nullable()
		.optional()
		.describe('The job title or short description for this Job.'),
	JobTypeIds: z
		.array(lookupInput)
		.nullable()
		.optional()
		.describe('The type of job (Full time, Part time, Hourly, etc.)'),
	LeadSourceId: lookupInput
		.nullable()
		.optional()
		.describe('The standardized Lead Source of the Job.'),
	Locations_Business: updateAddressesInput
		.nullable()
		.optional()
		.describe('The location where this Job is available'),
	Locations_Other: updateAddressesInput
		.nullable()
		.optional()
		.describe('The location where this Job is available'),
	Owners: z
		.array(ownerInput)
		.nullable()
		.optional()
		.describe(
			'The owners of this Job record. This decides who owns the record.',
		),
	ParentJobId: lookupInput
		.nullable()
		.optional()
		.describe('The linked parent Job of the Job.'),
	PriorityId: lookupInput
		.nullable()
		.optional()
		.describe('The priority of the Job (e.g., Cold, Medium, Hot)'),
	RecruiterId: lookupInput
		.nullable()
		.optional()
		.describe('The id of the primary recruiter for this job'),
	SecondaryRecruiterId: lookupInput
		.nullable()
		.optional()
		.describe(
			'An additional Recruiter working on this Job alongside the primary Recruiter.',
		),
	SourcerId: lookupInput.nullable().optional().describe('Sourcer for the job'),
	TimeCardApproverId: lookupAnyInput
		.nullable()
		.optional()
		.describe('The time keeping approver for this job.'),
	Websites_Description: updateUrlsInput
		.nullable()
		.optional()
		.describe('Website addresses or URLs associated with this Job'),
	Websites_Other: updateUrlsInput
		.nullable()
		.optional()
		.describe('Website addresses or URLs associated with this Job'),
});
const invoicePaymentOptionsInput = z.strictObject({
	Amount: z.number().describe('Amount applied to the specified invoice'),
	ExternalPaymentId: id
		.nullable()
		.optional()
		.describe(
			'Provide the External Payment Id if the payment came from an external accounting system',
		),
	InvoiceId: id.describe('Invoice that this payment is applied to'),
	Note: z
		.string()
		.nullable()
		.optional()
		.describe('Free text note that a user can add about a payment'),
});
const lookupAnyReply = z.looseObject({
	EntityName: text.nullish(),
	Id: text.nullish(),
	Title: text.nullish(),
});
const lookupReply = z.looseObject({
	Id: text.nullish(),
	Title: text.nullish(),
});
const ownerReply = z.looseObject({
	Id: text.nullish(),
	IsPrimary: flag.nullish(),
	Title: text.nullish(),
});
const retrieveActivitiesReplySchema = z.looseObject({
	Announced: flag.nullish(),
	Completed: flag.nullish(),
	CompletedOn: text.nullish(),
	Display: text.nullish(),
	ExternalPrimaryKey: text.nullish(),
	Pinned: flag.nullish(),
	When: text.nullish(),
	WhenEnd: text.nullish(),
	AllDay: flag.nullish(),
	AttachmentId: lookupAnyReply.nullish(),
	Attendees: text.nullish(),
	BCC: text.nullish(),
	CC: text.nullish(),
	ChildExperienceCount: count.nullish(),
	CreatedById: lookupReply.nullish(),
	CreatedOn: text.nullish(),
	DocumentTypeId: lookupReply.nullish(),
	DueDate: text.nullish(),
	Duration: count.nullish(),
	EmailAlternateHtml: text.nullish(),
	EmailAttachmentIds: z.array(lookupAnyReply).nullish(),
	EmailFlagReason: text.nullish(),
	EmailImportance: count.nullish(),
	EmailStatus: count.nullish(),
	FormId: lookupReply.nullish(),
	From: text.nullish(),
	HasAlternateEmail: flag.nullish(),
	Html: text.nullish(),
	Id: text.nullish(),
	IsCallCompleted: flag.nullish(),
	IsEngagement: flag.nullish(),
	IsInvite: flag.nullish(),
	IsReachOut: flag.nullish(),
	IsTeamsMeeting: flag.nullish(),
	Location: text.nullish(),
	ModifiedOn: text.nullish(),
	Owners: z.array(ownerReply).nullish(),
	ParentExperienceId: lookupReply.nullish(),
	ParentId: lookupAnyReply.nullish(),
	Rating: count.nullish(),
	RegardingId: lookupReply.nullish(),
	Subject: text.nullish(),
	TimezoneId: lookupReply.nullish(),
	To: text.nullish(),
	UpdatedById: lookupReply.nullish(),
	VerbId: lookupReply.nullish(),
	WhatEntityIds: z.array(lookupAnyReply).nullish(),
	WhenOffset: count.nullish(),
	WhoAttendeeIds: z.array(lookupAnyReply).nullish(),
	WhoBccIds: z.array(lookupAnyReply).nullish(),
	WhoCcIds: z.array(lookupAnyReply).nullish(),
	WorkflowItemId: lookupReply.nullish(),
});
export interface RetrieveActivitiesReply
	extends z.infer<typeof retrieveActivitiesReplySchema> {}
const retrieveActivitiesReply: z.ZodType<RetrieveActivitiesReply> =
	retrieveActivitiesReplySchema;
const crelateErrorDetailsReply = z.looseObject({
	AdditionalData: z.record(z.string(), open.nullable()).nullish(),
	Code: count.nullish(),
	HelpLink: text.nullish(),
	Message: text.nullish(),
	Status: text.nullish(),
	Type: text.nullish(),
});
const linkReply = z.looseObject({ Href: text.nullish() });
const linkCollectionReply = z.looseObject({
	First: linkReply.nullish(),
	Last: linkReply.nullish(),
	Next: linkReply.nullish(),
	Prev: linkReply.nullish(),
	Self: linkReply.nullish(),
});
const crelateResponseMetadataReply = z.looseObject({
	CorrelationId: text.nullish(),
	Links: linkCollectionReply.nullish(),
	MoreRecords: flag.nullish(),
	TimeStamp: text.nullish(),
	TotalRecords: count.nullish(),
	Url: text.nullish(),
	Verb: text.nullish(),
});
const picklistItemInfoReply = z.looseObject({
	Name: text.nullish(),
	Value: count.nullish(),
});
const recordStatusInfoReply = z.looseObject({
	AllowContactOption: count.nullish(),
	IsSystemReservedStatus: flag.nullish(),
	Name: text.nullish(),
	Value: count.nullish(),
	VisibilityOption: count.nullish(),
});
const entityFieldInfoReply = z.looseObject({
	BoundValues: z.array(text).nullish(),
	Categories: z.array(text).nullish(),
	DisplayName: text.nullish(),
	IsEncrypted: flag.nullish(),
	Items: z.array(picklistItemInfoReply).nullish(),
	LookupSources: z.array(text).nullish(),
	Statuses: z.array(recordStatusInfoReply).nullish(),
	Type: text.nullish(),
	ValidFor: z.array(text).nullish(),
	ValueMaskingMode: count.nullish(),
	Values: z.array(lookupReply).nullish(),
});
const entityInfoReply = z.looseObject({
	CustomFields: z.record(z.string(), entityFieldInfoReply).nullish(),
	Fields: z.record(z.string(), entityFieldInfoReply).nullish(),
});
const retrieveActivityTypesReplySchema = z.looseObject({
	AbbreviatedName: text.nullish(),
	AllowAttachments: flag.nullish(),
	AllowCalendarInvite: flag.nullish(),
	AllowedParentEntityTypes: z.array(text).nullish(),
	AttachmentRequired: flag.nullish(),
	AttachmentTypeId: lookupReply.nullish(),
	Color: text.nullish(),
	CreatedById: lookupReply.nullish(),
	CreatedOn: text.nullish(),
	EngagementBehaviorType: count.nullish(),
	FollowUpVerbId: lookupReply.nullish(),
	Icon: text.nullish(),
	Id: text.nullish(),
	IsActivityFormRequired: flag.nullish(),
	IsCustomActivity: flag.nullish(),
	IsEngagement: flag.nullish(),
	IsFollowUpEnabled: flag.nullish(),
	Mode: count.nullish(),
	ModifiedOn: text.nullish(),
	Name: text.nullish(),
	PastTense: text.nullish(),
	PluralName: text.nullish(),
	PresentTense: text.nullish(),
	Rating: flag.nullish(),
	RatingRequired: flag.nullish(),
	ReachOutBehaviorType: count.nullish(),
	RegardingRequired: flag.nullish(),
	SortOrder: count.nullish(),
	UpdatedById: lookupReply.nullish(),
});
export interface RetrieveActivityTypesReply
	extends z.infer<typeof retrieveActivityTypesReplySchema> {}
const retrieveActivityTypesReply: z.ZodType<RetrieveActivityTypesReply> =
	retrieveActivityTypesReplySchema;
const retrieveEmailsReplySchema = z.looseObject({
	BCC: text.nullish(),
	CC: text.nullish(),
	CreatedById: lookupReply.nullish(),
	CreatedOn: text.nullish(),
	Display: text.nullish(),
	EmailAttachmentIds: z.array(lookupAnyReply).nullish(),
	ExternalPrimaryKey: text.nullish(),
	From: text.nullish(),
	Html: text.nullish(),
	Id: text.nullish(),
	ModifiedOn: text.nullish(),
	ParentId: lookupAnyReply.nullish(),
	RegardingId: lookupReply.nullish(),
	Subject: text.nullish(),
	To: text.nullish(),
	UpdatedById: lookupReply.nullish(),
	VerbId: lookupReply.nullish(),
	When: text.nullish(),
	WhoAttendeeIds: z.array(lookupAnyReply).nullish(),
	WhoBccIds: z.array(lookupAnyReply).nullish(),
	WhoCcIds: z.array(lookupAnyReply).nullish(),
});
export interface RetrieveEmailsReply
	extends z.infer<typeof retrieveEmailsReplySchema> {}
const retrieveEmailsReply: z.ZodType<RetrieveEmailsReply> =
	retrieveEmailsReplySchema;
const retrieveNotesReplySchema = z.looseObject({
	Announced: flag.nullish(),
	CreatedById: lookupReply.nullish(),
	CreatedOn: text.nullish(),
	CreatedOnSystem: text.nullish(),
	Display: text.nullish(),
	ExternalPrimaryKey: text.nullish(),
	Id: text.nullish(),
	IsEngagement: flag.nullish(),
	IsReachOut: flag.nullish(),
	ModifiedOn: text.nullish(),
	Owners: z.array(ownerReply).nullish(),
	ParentId: lookupAnyReply.nullish(),
	Pinned: flag.nullish(),
	RegardingId: lookupReply.nullish(),
	UpdatedById: lookupReply.nullish(),
	When: text.nullish(),
});
export interface RetrieveNotesReply
	extends z.infer<typeof retrieveNotesReplySchema> {}
const retrieveNotesReply: z.ZodType<RetrieveNotesReply> =
	retrieveNotesReplySchema;
const retrieveTasksReply = z.looseObject({
	Announced: flag.nullish(),
	CreatedById: lookupReply.nullish(),
	CreatedOn: text.nullish(),
	CreatedOnSystem: text.nullish(),
	Display: text.nullish(),
	ExternalPrimaryKey: text.nullish(),
	Id: text.nullish(),
	ModifiedOn: text.nullish(),
	Owners: z.array(ownerReply).nullish(),
	ParentId: lookupAnyReply.nullish(),
	Pinned: flag.nullish(),
	RegardingId: lookupReply.nullish(),
	UpdatedById: lookupReply.nullish(),
	When: text.nullish(),
});
const retrieveOrganizationsReply = z.looseObject({
	CreatedOn: text.nullish(),
	DisplayName: text.nullish(),
	Name: text.nullish(),
	TimezoneId: lookupReply.nullish(),
});
const retrieveUsersReplySchema = z.looseObject({
	Color: text.nullish(),
	CompensationType: count.nullish(),
	ContactId: lookupReply.nullish(),
	CreatedOn: text.nullish(),
	Email: text.nullish(),
	FirstName: text.nullish(),
	FullName: text.nullish(),
	IconAttachmentId: lookupReply.nullish(),
	Id: text.nullish(),
	Initials: text.nullish(),
	LanguageCode: text.nullish(),
	LastName: text.nullish(),
	ModifiedOn: text.nullish(),
	PayrollOnboardStatus: count.nullish(),
	PayrollOnboardStatusReason: text.nullish(),
	PrimaryWorksiteId: lookupReply.nullish(),
	TimeZoneId: lookupReply.nullish(),
	UserStateId: lookupReply.nullish(),
	UserTypeId: lookupReply.nullish(),
	WorkerClassification: count.nullish(),
});
export interface RetrieveUsersReply
	extends z.infer<typeof retrieveUsersReplySchema> {}
const retrieveUsersReply: z.ZodType<RetrieveUsersReply> =
	retrieveUsersReplySchema;
const retrieveWebhooksReply = z.looseObject({
	EntityName: text.nullish(),
	EventName: text.nullish(),
	Name: text.nullish(),
	OperationName: text.nullish(),
	Status: count.nullish(),
	Url: text.nullish(),
	CreatedOn: text.nullish(),
	Id: text.nullish(),
	ModifiedOn: text.nullish(),
});
const webhookDefinitionReply = z.looseObject({
	EntityName: text.nullish(),
	EventName: text.nullish(),
	OperationName: text.nullish(),
});
const retrieveAcademicHonorsReply = z.looseObject({
	Name: text.nullish(),
	CreatedById: lookupReply.nullish(),
	CreatedOn: text.nullish(),
	Id: text.nullish(),
	ModifiedOn: text.nullish(),
	UpdatedById: lookupReply.nullish(),
});
const retrieveAccreditationsReply = z.looseObject({
	Value: text.nullish(),
	CreatedById: lookupReply.nullish(),
	CreatedOn: text.nullish(),
	Id: text.nullish(),
	ModifiedOn: text.nullish(),
	UpdatedById: lookupReply.nullish(),
});
const retrieveAccreditingInstitutionsReply = z.looseObject({
	Name: text.nullish(),
	CreatedById: lookupReply.nullish(),
	CreatedOn: text.nullish(),
	Id: text.nullish(),
	ModifiedOn: text.nullish(),
	UpdatedById: lookupReply.nullish(),
});
const retrieveRelatedContactsReply = z.looseObject({
	IsPrimary: flag.nullish(),
	CreatedOnSystem: text.nullish(),
	Id: text.nullish(),
	Value: lookupAnyReply.nullish(),
});
const geoLocationReply = z.looseObject({
	Lat: count.nullish(),
	Lon: count.nullish(),
});
const retrieveAddressesReply = z.looseObject({
	City: text.nullish(),
	IsPrimary: flag.nullish(),
	Line1: text.nullish(),
	Line2: text.nullish(),
	Location: geoLocationReply.nullish(),
	State: text.nullish(),
	ZipCode: text.nullish(),
	CountryId: lookupReply.nullish(),
	CreatedOnSystem: text.nullish(),
	Id: text.nullish(),
});
const retrieveEmailAddressesReply = z.looseObject({
	IsPrimary: flag.nullish(),
	Value: text.nullish(),
	CreatedOnSystem: text.nullish(),
	EmailFlagError: text.nullish(),
	EmailFlaggedOn: text.nullish(),
	EmailFlagTypeId: lookupReply.nullish(),
	Id: text.nullish(),
});
const retrievePhoneNumbersReply = z.looseObject({
	Extension: text.nullish(),
	IsPrimary: flag.nullish(),
	Value: text.nullish(),
	CreatedOnSystem: text.nullish(),
	Id: text.nullish(),
	PhoneFlaggedOn: text.nullish(),
	PhoneFlagTypeId: lookupReply.nullish(),
});
const retrieveUrlsReply = z.looseObject({
	IsPrimary: flag.nullish(),
	Value: text.nullish(),
	CreatedOnSystem: text.nullish(),
	Id: text.nullish(),
});
const retrieveCompaniesReplySchema = z.looseObject({
	CustomFields: map.nullish(),
	Department: text.nullish(),
	Description: text.nullish(),
	Domain: text.nullish(),
	EBITDA: count.nullish(),
	EstimatedRevenue: count.nullish(),
	ExternalPrimaryKey: text.nullish(),
	Name: text.nullish(),
	RecordType: count.nullish(),
	Revenue: count.nullish(),
	AccountBalance: count.nullish(),
	AccountSourceId: lookupAnyReply.nullish(),
	AdditionalContacts_Billing: retrieveRelatedContactsReply.nullish(),
	AdditionalContacts_OtherContact: retrieveRelatedContactsReply.nullish(),
	Addresses_Business: retrieveAddressesReply.nullish(),
	Addresses_Headquarters: retrieveAddressesReply.nullish(),
	Addresses_Other: retrieveAddressesReply.nullish(),
	CreatedById: lookupReply.nullish(),
	CreatedOn: text.nullish(),
	EmailAddresses_Other: retrieveEmailAddressesReply.nullish(),
	EmailAddresses_Sales: retrieveEmailAddressesReply.nullish(),
	EmailAddresses_Support: retrieveEmailAddressesReply.nullish(),
	EntityStatus: count.nullish(),
	IconAttachmentId: lookupReply.nullish(),
	Id: text.nullish(),
	LastActionDate: text.nullish(),
	LastActivityDate: text.nullish(),
	LastActivityOrModifiedOn: text.nullish(),
	LastEngagementDate: text.nullish(),
	LastReachOutBy: lookupReply.nullish(),
	LastReachOutDate: text.nullish(),
	ModifiedOn: text.nullish(),
	Owners: z.array(ownerReply).nullish(),
	ParentAccountId: lookupReply.nullish(),
	PhoneNumbers_Fax: retrievePhoneNumbersReply.nullish(),
	PhoneNumbers_Main: retrievePhoneNumbersReply.nullish(),
	PhoneNumbers_Other: retrievePhoneNumbersReply.nullish(),
	PhoneNumbers_Sales: retrievePhoneNumbersReply.nullish(),
	PhoneNumbers_Skype: retrievePhoneNumbersReply.nullish(),
	PhoneNumbers_Support: retrievePhoneNumbersReply.nullish(),
	PrimaryDocumentAttachmentId: lookupReply.nullish(),
	StatusReason: text.nullish(),
	Tags: z.record(z.string(), z.array(lookupReply)).nullish(),
	UpdatedById: lookupReply.nullish(),
	Websites_Blog: retrieveUrlsReply.nullish(),
	Websites_Business: retrieveUrlsReply.nullish(),
	Websites_CareerPage: retrieveUrlsReply.nullish(),
	Websites_Facebook: retrieveUrlsReply.nullish(),
	Websites_Leadership_People: retrieveUrlsReply.nullish(),
	Websites_LinkedIn: retrieveUrlsReply.nullish(),
	Websites_Other: retrieveUrlsReply.nullish(),
	Websites_Other_Alternate: retrieveUrlsReply.nullish(),
	Websites_Twitter: retrieveUrlsReply.nullish(),
	WorksiteId: lookupReply.nullish(),
});
export interface RetrieveCompaniesReply
	extends z.infer<typeof retrieveCompaniesReplySchema> {}
const retrieveCompaniesReply: z.ZodType<RetrieveCompaniesReply> =
	retrieveCompaniesReplySchema;
const retrieveWorkHistoryTimelineItemReply = z.looseObject({
	CompanyId: lookupReply.nullish(),
	Details: text.nullish(),
	Id: text.nullish(),
	IsPrimary: flag.nullish(),
	JobTitle: text.nullish(),
	WhenEnd: text.nullish(),
	WhenStart: text.nullish(),
});
const retrieveEducationTimelineItemReply = z.looseObject({
	AcademicHonorIds: z.array(lookupReply).nullish(),
	AccreditationId: lookupReply.nullish(),
	AccreditingInstitutionId: lookupReply.nullish(),
	Details: text.nullish(),
	Id: text.nullish(),
	IsPrimary: flag.nullish(),
	WhenEnd: text.nullish(),
	WhenStart: text.nullish(),
});
const retrieveInstantAddressesReply = z.looseObject({
	IsPrimary: flag.nullish(),
	Value: text.nullish(),
	Id: text.nullish(),
});
const retrieveDatesReply = z.looseObject({
	IsPrimary: flag.nullish(),
	Value: text.nullish(),
	CreatedOnSystem: text.nullish(),
	Id: text.nullish(),
});
const retrieveContactsReplySchema = z.looseObject({
	ContactNumber: text.nullish(),
	CustomFields: map.nullish(),
	Description: text.nullish(),
	DesiredSalaryMax: count.nullish(),
	DesiredSalaryMin: count.nullish(),
	ExternalPrimaryKey: text.nullish(),
	FirstName: text.nullish(),
	LastName: text.nullish(),
	MiddleName: text.nullish(),
	NickName: text.nullish(),
	RecordType: count.nullish(),
	Salary: count.nullish(),
	SalaryDetails: text.nullish(),
	SpokenTo: flag.nullish(),
	Addresses_Business: retrieveAddressesReply.nullish(),
	Addresses_Home: retrieveAddressesReply.nullish(),
	Addresses_Other: retrieveAddressesReply.nullish(),
	ContactNum: count.nullish(),
	ContactSourceId: lookupReply.nullish(),
	CreatedById: lookupReply.nullish(),
	CreatedOn: text.nullish(),
	CurrentPosition: retrieveWorkHistoryTimelineItemReply.nullish(),
	DisabilityStatus: count.nullish(),
	Education: retrieveEducationTimelineItemReply.nullish(),
	EeoEthnicity: count.nullish(),
	EeoGender: count.nullish(),
	EmailAddresses_Other: retrieveEmailAddressesReply.nullish(),
	EmailAddresses_Other_Alternate: retrieveEmailAddressesReply.nullish(),
	EmailAddresses_Personal: retrieveEmailAddressesReply.nullish(),
	EmailAddresses_Personal_Other: retrieveEmailAddressesReply.nullish(),
	EmailAddresses_Potential: retrieveEmailAddressesReply.nullish(),
	EmailAddresses_Work: retrieveEmailAddressesReply.nullish(),
	EmailAddresses_Work_Other: retrieveEmailAddressesReply.nullish(),
	EntityStatus: count.nullish(),
	EthnicityId: lookupReply.nullish(),
	FullName: text.nullish(),
	GenderId: lookupReply.nullish(),
	IconAttachmentId: lookupReply.nullish(),
	Id: text.nullish(),
	InstantAddresses_AIM: retrieveInstantAddressesReply.nullish(),
	InstantAddresses_FacebookChat: retrieveInstantAddressesReply.nullish(),
	InstantAddresses_FaceTime: retrieveInstantAddressesReply.nullish(),
	InstantAddresses_GoogleTalk: retrieveInstantAddressesReply.nullish(),
	InstantAddresses_ICQ: retrieveInstantAddressesReply.nullish(),
	InstantAddresses_Other: retrieveInstantAddressesReply.nullish(),
	InstantAddresses_Skype: retrieveInstantAddressesReply.nullish(),
	InstantAddresses_Twitter: retrieveInstantAddressesReply.nullish(),
	InstantAddresses_Yahoo_Msg: retrieveInstantAddressesReply.nullish(),
	JobClassificationCategoryId: lookupReply.nullish(),
	JobClassificationId: lookupReply.nullish(),
	JobTypeIds: z.array(lookupReply).nullish(),
	KeyDates_Anniversary: retrieveDatesReply.nullish(),
	KeyDates_Birthday: retrieveDatesReply.nullish(),
	KeyDates_Other: retrieveDatesReply.nullish(),
	LastActionDate: text.nullish(),
	LastActivityDate: text.nullish(),
	LastActivityOrModifiedOn: text.nullish(),
	LastActivityRegardingId: lookupReply.nullish(),
	LastEngagementDate: text.nullish(),
	LastEnrichmentDate: text.nullish(),
	LastReachOutBy: lookupReply.nullish(),
	LastReachOutDate: text.nullish(),
	LatestPinnedNote: text.nullish(),
	ModifiedOn: text.nullish(),
	Name: text.nullish(),
	Owners: z.array(ownerReply).nullish(),
	PhoneNumbers_Fax: retrievePhoneNumbersReply.nullish(),
	PhoneNumbers_Home: retrievePhoneNumbersReply.nullish(),
	PhoneNumbers_Mobile: retrievePhoneNumbersReply.nullish(),
	PhoneNumbers_Mobile_Other: retrievePhoneNumbersReply.nullish(),
	PhoneNumbers_Other: retrievePhoneNumbersReply.nullish(),
	PhoneNumbers_Other_Alternate: retrievePhoneNumbersReply.nullish(),
	PhoneNumbers_Potential: retrievePhoneNumbersReply.nullish(),
	PhoneNumbers_Skype: retrievePhoneNumbersReply.nullish(),
	PhoneNumbers_Work_Direct: retrievePhoneNumbersReply.nullish(),
	PhoneNumbers_Work_Main: retrievePhoneNumbersReply.nullish(),
	PhoneNumbers_Work_Other: retrievePhoneNumbersReply.nullish(),
	PreferredContactMethodTypeId: lookupReply.nullish(),
	PrimaryDocumentAttachmentId: lookupReply.nullish(),
	RelatedContacts_Assistant: retrieveRelatedContactsReply.nullish(),
	RelatedContacts_OtherContact: retrieveRelatedContactsReply.nullish(),
	RelatedContacts_ReferredBy: retrieveRelatedContactsReply.nullish(),
	RelatedContacts_Spouse: retrieveRelatedContactsReply.nullish(),
	Salutation: lookupReply.nullish(),
	StatusReason: text.nullish(),
	SuffixId: lookupReply.nullish(),
	Tags: z.record(z.string(), z.array(lookupReply)).nullish(),
	UpdatedById: lookupReply.nullish(),
	UserId: lookupReply.nullish(),
	VeteranStatus: count.nullish(),
	Websites_Blog: retrieveUrlsReply.nullish(),
	Websites_Business: retrieveUrlsReply.nullish(),
	Websites_Facebook: retrieveUrlsReply.nullish(),
	Websites_GitHub: retrieveUrlsReply.nullish(),
	Websites_LinkedIn: retrieveUrlsReply.nullish(),
	Websites_Other: retrieveUrlsReply.nullish(),
	Websites_Other_Alternate: retrieveUrlsReply.nullish(),
	Websites_Personal: retrieveUrlsReply.nullish(),
	Websites_Portfolio: retrieveUrlsReply.nullish(),
	Websites_Quora: retrieveUrlsReply.nullish(),
	Websites_RSSFeed: retrieveUrlsReply.nullish(),
});
export interface RetrieveContactsReply
	extends z.infer<typeof retrieveContactsReplySchema> {}
const retrieveContactsReply: z.ZodType<RetrieveContactsReply> =
	retrieveContactsReplySchema;
const globalSearchResultReply = z.looseObject({
	EntityName: text.nullish(),
	EntityStatus: count.nullish(),
	Id: text.nullish(),
	Title: text.nullish(),
});
const retrieveCompanySourcesReply = z.looseObject({
	CreatedById: lookupReply.nullish(),
	CreatedOn: text.nullish(),
	Id: text.nullish(),
	MeaningId: lookupReply.nullish(),
	ModifiedOn: text.nullish(),
	Name: text.nullish(),
	UpdatedById: lookupReply.nullish(),
});
const retrieveContactSourcesReply = z.looseObject({
	CreatedOn: text.nullish(),
	ExternalPrimaryKey: text.nullish(),
	Id: text.nullish(),
	MeaningId: lookupReply.nullish(),
	ModifiedOn: text.nullish(),
	Name: text.nullish(),
});
const contactWorkflowHistoryDetailReply = z.looseObject({
	Action: text.nullish(),
	Contact: lookupReply.nullish(),
	Date: text.nullish(),
	Job: lookupReply.nullish(),
	PassReason: lookupReply.nullish(),
	PassReasonNotes: text.nullish(),
	Stage: lookupReply.nullish(),
	User: lookupReply.nullish(),
});
const retrieveCountriesReply = z.looseObject({
	Alpha2: text.nullish(),
	Alpha3: text.nullish(),
	CallingCode: text.nullish(),
	Id: text.nullish(),
	ModifiedOn: text.nullish(),
	Name: text.nullish(),
	NumericCode: count.nullish(),
	SortOrder: count.nullish(),
});
const retrieveCustomPicklistItemsReply = z.looseObject({
	CreatedOn: text.nullish(),
	CustomPicklistSetId: lookupReply.nullish(),
	ExternalPrimaryKey: text.nullish(),
	Id: text.nullish(),
	ModifiedOn: text.nullish(),
	Value: text.nullish(),
});
const retrieveCustomPicklistSetsReply = z.looseObject({
	CreatedOn: text.nullish(),
	ExternalPrimaryKey: text.nullish(),
	Id: text.nullish(),
	ModifiedOn: text.nullish(),
	Name: text.nullish(),
});
const retrieveJobTitlesReply = z.looseObject({
	CreatedOn: text.nullish(),
	Id: text.nullish(),
	ModifiedOn: text.nullish(),
	Title: text.nullish(),
});
const retrieveJobTypesReply = z.looseObject({
	Id: text.nullish(),
	ModifiedOn: text.nullish(),
	Name: text.nullish(),
});
const retrieveJobsReplySchema = z.looseObject({
	ActualValue: count.nullish(),
	Approvals: count.nullish(),
	ApprovalsDueOn: count.nullish(),
	ApprovalsDueOnTime: text.nullish(),
	BillRate: count.nullish(),
	Bonus: count.nullish(),
	BurdenRate: count.nullish(),
	BurdenRatePercentage: count.nullish(),
	Cadence: count.nullish(),
	Commission: count.nullish(),
	Compensation: count.nullish(),
	CompensationDetails: text.nullish(),
	CustomFields: map.nullish(),
	Description: text.nullish(),
	Discount: count.nullish(),
	Duration: count.nullish(),
	EstimatedCloseDate: text.nullish(),
	EstimatedEndDate: text.nullish(),
	ExternalPrimaryKey: text.nullish(),
	Fee: count.nullish(),
	FeePercent: count.nullish(),
	HourlyRate: count.nullish(),
	IsOnHold: flag.nullish(),
	JobSchedule: text.nullish(),
	Margin: count.nullish(),
	Name: text.nullish(),
	NumberOfOpenings: count.nullish(),
	NumberOfPlacements: count.nullish(),
	OTBillRate: count.nullish(),
	OTBillRateMultiplier: count.nullish(),
	OTPayRate: count.nullish(),
	OTPayRateMultiplier: count.nullish(),
	PayRate: count.nullish(),
	PayRateType: count.nullish(),
	PlacementStatus: count.nullish(),
	PotentialValue: count.nullish(),
	Probability: count.nullish(),
	Salary: count.nullish(),
	Shift: count.nullish(),
	StartDate: text.nullish(),
	TimeCardDueOnTime: text.nullish(),
	TimeCardsDueOn: count.nullish(),
	TotalHours: count.nullish(),
	AccountId: lookupReply.nullish(),
	AccountManagerId: lookupReply.nullish(),
	AdditionalContacts_Billing: retrieveRelatedContactsReply.nullish(),
	AdditionalContacts_ExecutiveSponsor: retrieveRelatedContactsReply.nullish(),
	AdditionalContacts_HiringManager: retrieveRelatedContactsReply.nullish(),
	AdditionalContacts_InternalRecruiter: retrieveRelatedContactsReply.nullish(),
	AdditionalContacts_OtherContact: retrieveRelatedContactsReply.nullish(),
	AdditionalContacts_Sales_ClientContact:
		retrieveRelatedContactsReply.nullish(),
	AvailableDeliveryTypes: z.array(lookupAnyReply).nullish(),
	ClosedOn: text.nullish(),
	CreatedById: lookupReply.nullish(),
	CreatedOn: text.nullish(),
	DefaultWorksiteId: lookupReply.nullish(),
	EmploymentSearchContactId: lookupReply.nullish(),
	ExpectedValue: count.nullish(),
	ExternalEmailAddress: text.nullish(),
	HiringManagerId: lookupReply.nullish(),
	Id: text.nullish(),
	InactiveDeliveryTypes: z.array(lookupAnyReply).nullish(),
	IsFeatured: flag.nullish(),
	IsHidden: flag.nullish(),
	IsLead: flag.nullish(),
	IsPublishedToFreeBoards: flag.nullish(),
	JobCode: text.nullish(),
	JobNum: count.nullish(),
	JobTitleId: lookupReply.nullish(),
	JobTypeIds: z.array(lookupReply).nullish(),
	LastActionDate: text.nullish(),
	LastActivityDate: text.nullish(),
	LastActivityOrModifiedOn: text.nullish(),
	LastEngagementDate: text.nullish(),
	LastReachOutDate: text.nullish(),
	LeadSourceId: lookupReply.nullish(),
	Locations_Business: retrieveAddressesReply.nullish(),
	Locations_Other: retrieveAddressesReply.nullish(),
	LossReasonTypeId: lookupReply.nullish(),
	ModifiedOn: text.nullish(),
	OnPortal: flag.nullish(),
	OpportunityTypeId: lookupReply.nullish(),
	Owners: z.array(ownerReply).nullish(),
	ParentJobId: lookupReply.nullish(),
	PortalCity: text.nullish(),
	PortalCompanyName: text.nullish(),
	PortalCompensation: text.nullish(),
	PortalCompensationMaximum: count.nullish(),
	PortalCompensationMinimum: count.nullish(),
	PortalCountryId: lookupReply.nullish(),
	PortalDescription: text.nullish(),
	PortalLastPostedOn: text.nullish(),
	PortalState: text.nullish(),
	PortalStreetAddress: text.nullish(),
	PortalTitle: text.nullish(),
	PortalUrlSlug: text.nullish(),
	PortalVisibility: count.nullish(),
	PortalZip: text.nullish(),
	PrimaryDocumentAttachmentId: lookupReply.nullish(),
	PriorityId: lookupReply.nullish(),
	PublishedById: lookupReply.nullish(),
	PublishedToFreeBoardsOn: text.nullish(),
	RecruiterId: lookupReply.nullish(),
	SalesWorkflowItemStatusId: lookupReply.nullish(),
	SecondaryRecruiterId: lookupReply.nullish(),
	SourcerId: lookupReply.nullish(),
	Tags: z.record(z.string(), z.array(lookupReply)).nullish(),
	TimeCardApproverId: lookupAnyReply.nullish(),
	TimeEntryFormat: count.nullish(),
	TimeToClose: count.nullish(),
	UpdatedById: lookupReply.nullish(),
	UserCloseDate: text.nullish(),
	UserOpenDate: text.nullish(),
	Websites_Description: retrieveUrlsReply.nullish(),
	Websites_Other: retrieveUrlsReply.nullish(),
	WorkflowTypeId: lookupReply.nullish(),
});
export interface RetrieveJobsReply
	extends z.infer<typeof retrieveJobsReplySchema> {}
const retrieveJobsReply: z.ZodType<RetrieveJobsReply> = retrieveJobsReplySchema;
const jobWorkflowHistoryDetailReply = z.looseObject({
	Action: text.nullish(),
	Date: text.nullish(),
	Job: lookupReply.nullish(),
	LossReason: lookupReply.nullish(),
	LossReasonNotes: text.nullish(),
	Stage: lookupReply.nullish(),
	User: lookupReply.nullish(),
});
const retrieveLossReasonTypesReply = z.looseObject({
	CreatedById: lookupReply.nullish(),
	CreatedOn: text.nullish(),
	Id: text.nullish(),
	ModifiedOn: text.nullish(),
	UpdatedById: lookupReply.nullish(),
	Value: text.nullish(),
});
const retrieveOpportunityTypesReplySchema = z.looseObject({
	CollectionOfTypeIds: z.array(lookupReply).nullish(),
	Color: text.nullish(),
	CreatedById: lookupReply.nullish(),
	CreatedOn: text.nullish(),
	DefaultExpenseTypeIds: z.array(lookupReply).nullish(),
	DefaultTimeEntryFormat: count.nullish(),
	DefaultTimeTypeIds: z.array(lookupReply).nullish(),
	Description: text.nullish(),
	Icon: text.nullish(),
	Id: text.nullish(),
	IsChildOnly: flag.nullish(),
	IsCollectionType: flag.nullish(),
	IsDefault: flag.nullish(),
	IsEnabled: flag.nullish(),
	ModifiedOn: text.nullish(),
	Name: text.nullish(),
	PlacementStatusId: lookupReply.nullish(),
	PluralName: text.nullish(),
	RecruitingType: count.nullish(),
	SortOrder: count.nullish(),
	UpdatedById: lookupReply.nullish(),
	ValueMode: count.nullish(),
	WorkflowTypeId: lookupReply.nullish(),
});
export interface RetrieveOpportunityTypesReply
	extends z.infer<typeof retrieveOpportunityTypesReplySchema> {}
const retrieveOpportunityTypesReply: z.ZodType<RetrieveOpportunityTypesReply> =
	retrieveOpportunityTypesReplySchema;
const retrievePassReasonTypesReply = z.looseObject({
	CreatedById: lookupReply.nullish(),
	CreatedOn: text.nullish(),
	Id: text.nullish(),
	ModifiedOn: text.nullish(),
	UpdatedById: lookupReply.nullish(),
	Value: text.nullish(),
});
const retrievePlacementsReplySchema = z.looseObject({
	AccountId: lookupReply.nullish(),
	AdditionalDetails: text.nullish(),
	Addresses_Business: retrieveAddressesReply.nullish(),
	BillDate: text.nullish(),
	BillRate: count.nullish(),
	Bonus: count.nullish(),
	BurdenRate: count.nullish(),
	BurdenRatePercentage: count.nullish(),
	CandidateSourceId: lookupReply.nullish(),
	Commission: count.nullish(),
	Costs: count.nullish(),
	CreatedById: lookupReply.nullish(),
	CreatedOn: text.nullish(),
	CustomFields: map.nullish(),
	Discount: count.nullish(),
	Duration: count.nullish(),
	EndDate: text.nullish(),
	EndingReason: count.nullish(),
	EndingReasonDescription: text.nullish(),
	EntityStatus: count.nullish(),
	EstimatedEndDate: text.nullish(),
	ExperienceId: lookupReply.nullish(),
	ExternalPrimaryKey: text.nullish(),
	Fee: count.nullish(),
	FeePercent: count.nullish(),
	HourlyRate: count.nullish(),
	Id: text.nullish(),
	JobOpenDate: text.nullish(),
	JobSchedule: text.nullish(),
	JobTitleId: lookupReply.nullish(),
	LeadSourceId: lookupReply.nullish(),
	Margin: count.nullish(),
	ModifiedOn: text.nullish(),
	Name: text.nullish(),
	OpportunityTypeId: lookupReply.nullish(),
	OTBillRate: count.nullish(),
	OTBillRateMultiplier: count.nullish(),
	OTPayRate: count.nullish(),
	OTPayRateMultiplier: count.nullish(),
	Owners: z.array(ownerReply).nullish(),
	PayRate: count.nullish(),
	PayRateType: count.nullish(),
	PlacedContactId: lookupReply.nullish(),
	PlacementNum: count.nullish(),
	PrimaryDocumentAttachmentId: lookupReply.nullish(),
	RecruiterId: lookupReply.nullish(),
	RegardingId: lookupReply.nullish(),
	Salary: count.nullish(),
	SecondaryRecruiterId: lookupReply.nullish(),
	Shift: count.nullish(),
	StartDate: text.nullish(),
	StatusReason: text.nullish(),
	TimeToFill: count.nullish(),
	TotalHours: count.nullish(),
	UpdatedById: lookupReply.nullish(),
	UserId: lookupReply.nullish(),
	Value: count.nullish(),
	VerbId: lookupReply.nullish(),
	WarrantyDate: text.nullish(),
	When: text.nullish(),
	WorksiteId: lookupReply.nullish(),
});
export interface RetrievePlacementsReply
	extends z.infer<typeof retrievePlacementsReplySchema> {}
const retrievePlacementsReply: z.ZodType<RetrievePlacementsReply> =
	retrievePlacementsReplySchema;
const relationshipInfoReply = z.looseObject({
	CreatedOn: text.nullish(),
	Id: text.nullish(),
	ModifiedOn: text.nullish(),
	Parent: lookupAnyReply.nullish(),
	RelationshipGroupCode: count.nullish(),
	RelationshipGroupName: text.nullish(),
	RelationshipTypeCode: count.nullish(),
	RelationshipTypeName: text.nullish(),
	SplitAmount: count.nullish(),
	SplitPercentage: count.nullish(),
	Target: lookupAnyReply.nullish(),
});
const retrieveArtifactTypesReplySchema = z.looseObject({
	AllowedEntityTypes: z.array(text).nullish(),
	Color: text.nullish(),
	CreatedById: lookupReply.nullish(),
	CreatedOn: text.nullish(),
	HasExpiration: flag.nullish(),
	HasRestrictedStorage: flag.nullish(),
	HasVerification: flag.nullish(),
	Icon: text.nullish(),
	Id: text.nullish(),
	IsAdvancedType: flag.nullish(),
	MeaningId: lookupReply.nullish(),
	ModifiedOn: text.nullish(),
	Name: text.nullish(),
	NamePlural: text.nullish(),
	ShowOnForm: flag.nullish(),
	SortOrder: count.nullish(),
	UpdatedById: lookupReply.nullish(),
});
export interface RetrieveArtifactTypesReply
	extends z.infer<typeof retrieveArtifactTypesReplySchema> {}
const retrieveArtifactTypesReply: z.ZodType<RetrieveArtifactTypesReply> =
	retrieveArtifactTypesReplySchema;
const retrieveArtifactsReplySchema = z.looseObject({
	ExternalPrimaryKey: text.nullish(),
	FileName: text.nullish(),
	Addresses_Business: retrieveAddressesReply.nullish(),
	Addresses_Headquarters: retrieveAddressesReply.nullish(),
	Addresses_Home: retrieveAddressesReply.nullish(),
	Addresses_Other: retrieveAddressesReply.nullish(),
	ApplicationId: lookupReply.nullish(),
	AttachmentTypeId: lookupReply.nullish(),
	BackgroundCheckProviderType: count.nullish(),
	BankName: text.nullish(),
	BankNameAttestationType: count.nullish(),
	CitizenshipId: lookupReply.nullish(),
	Class: text.nullish(),
	Code: text.nullish(),
	CompletedOn: text.nullish(),
	ContentLength: count.nullish(),
	ContentType: text.nullish(),
	CreatedById: lookupReply.nullish(),
	CreatedOn: text.nullish(),
	CredentialId: lookupReply.nullish(),
	DateOfBirth: text.nullish(),
	DepositAccountType: count.nullish(),
	DepositType: count.nullish(),
	Details: text.nullish(),
	EffectiveOn: text.nullish(),
	EmailAddresses_Other: retrieveEmailAddressesReply.nullish(),
	EmailAddresses_Personal: retrieveEmailAddressesReply.nullish(),
	EmailAddresses_Work: retrieveEmailAddressesReply.nullish(),
	EsignatureId: lookupReply.nullish(),
	EthnicityId: lookupReply.nullish(),
	ExpiresOn: text.nullish(),
	ExternalLinks_Blog: retrieveUrlsReply.nullish(),
	ExternalLinks_Business: retrieveUrlsReply.nullish(),
	ExternalLinks_Description: retrieveUrlsReply.nullish(),
	ExternalLinks_Other: retrieveUrlsReply.nullish(),
	ExternalLinks_Personal: retrieveUrlsReply.nullish(),
	FirstName: text.nullish(),
	From: text.nullish(),
	Height: text.nullish(),
	Id: text.nullish(),
	IsDocument: flag.nullish(),
	IsImage: flag.nullish(),
	IssuedBy: text.nullish(),
	IssuedOn: text.nullish(),
	IssuingCountryId: lookupReply.nullish(),
	IssuingState: text.nullish(),
	LastName: text.nullish(),
	MiddleName: text.nullish(),
	ModifiedOn: text.nullish(),
	Name: text.nullish(),
	NationalityId: lookupReply.nullish(),
	Owners: z.array(ownerReply).nullish(),
	ParentAttachmentId: lookupReply.nullish(),
	PhoneNumbers_Home: retrievePhoneNumbersReply.nullish(),
	PhoneNumbers_Mobile: retrievePhoneNumbersReply.nullish(),
	PhoneNumbers_Other: retrievePhoneNumbersReply.nullish(),
	PhoneNumbers_Work_Direct: retrievePhoneNumbersReply.nullish(),
	PlaceOfBirth: text.nullish(),
	PrimaryArtifactIdentifier: text.nullish(),
	RevokedById: lookupReply.nullish(),
	RevokedOn: text.nullish(),
	SecondaryArtifactIdentifier: text.nullish(),
	SentOn: text.nullish(),
	SexId: lookupReply.nullish(),
	SourceId: lookupReply.nullish(),
	StatusId: lookupReply.nullish(),
	Subject: text.nullish(),
	SubStatus: text.nullish(),
	SubType: text.nullish(),
	TargetEntityId: lookupAnyReply.nullish(),
	To: text.nullish(),
	TypeCode: count.nullish(),
	UpdatedById: lookupReply.nullish(),
	VerifiedById: lookupReply.nullish(),
	VerifiedOn: text.nullish(),
	Weight: text.nullish(),
	WorkAuthorizationProviderType: count.nullish(),
});
export interface RetrieveArtifactsReply
	extends z.infer<typeof retrieveArtifactsReplySchema> {}
const retrieveArtifactsReply: z.ZodType<RetrieveArtifactsReply> =
	retrieveArtifactsReplySchema;
const retrieveBillableItemsReplySchema = z.looseObject({
	AccountId: lookupReply.nullish(),
	Amount: count.nullish(),
	BillableItemNum: count.nullish(),
	CreatedById: lookupReply.nullish(),
	CreatedOn: text.nullish(),
	DebitAccountId: lookupReply.nullish(),
	DeliveryTypeId: lookupAnyReply.nullish(),
	EmployeeId: lookupReply.nullish(),
	EntityStatus: count.nullish(),
	ErrorDetails: text.nullish(),
	ExpenseEntryId: lookupReply.nullish(),
	ExternalLineItemId: text.nullish(),
	FirstExportedOn: text.nullish(),
	HasError: flag.nullish(),
	Id: text.nullish(),
	InvoiceId: lookupReply.nullish(),
	JobId: lookupReply.nullish(),
	LastExportedOn: text.nullish(),
	ModifiedOn: text.nullish(),
	Name: text.nullish(),
	Note: text.nullish(),
	OriginalBillableItemId: lookupReply.nullish(),
	PayRuleName: text.nullish(),
	Quantity: count.nullish(),
	Rate: count.nullish(),
	TimeSubmissionPeriodId: lookupReply.nullish(),
	Total: count.nullish(),
	TransactionDate: text.nullish(),
	TypeOption: count.nullish(),
	ValidFrom: text.nullish(),
	ValidTo: text.nullish(),
	WasExported: flag.nullish(),
	WasManuallyCreated: flag.nullish(),
});
export interface RetrieveBillableItemsReply
	extends z.infer<typeof retrieveBillableItemsReplySchema> {}
const retrieveBillableItemsReply: z.ZodType<RetrieveBillableItemsReply> =
	retrieveBillableItemsReplySchema;
const retrieveExpenseTypesReplySchema = z.looseObject({
	CreatedById: lookupReply.nullish(),
	CreatedOn: text.nullish(),
	DefaultRate: count.nullish(),
	Description: text.nullish(),
	EntityStatus: count.nullish(),
	ExpenseType: count.nullish(),
	Id: text.nullish(),
	IsBillable: flag.nullish(),
	IsPayable: flag.nullish(),
	MeaningId: lookupReply.nullish(),
	ModifiedOn: text.nullish(),
	Name: text.nullish(),
	ParentExpenseTypeId: lookupReply.nullish(),
	RequiresGeneralNote: count.nullish(),
	RequiresNote: flag.nullish(),
	RequiresReceipt: flag.nullish(),
	UpdatedById: lookupReply.nullish(),
});
export interface RetrieveExpenseTypesReply
	extends z.infer<typeof retrieveExpenseTypesReplySchema> {}
const retrieveExpenseTypesReply: z.ZodType<RetrieveExpenseTypesReply> =
	retrieveExpenseTypesReplySchema;
const retrieveInvoicesReplySchema = z.looseObject({
	AccountId: lookupReply.nullish(),
	Balance: count.nullish(),
	BalanceChangedOn: text.nullish(),
	CreatedById: lookupReply.nullish(),
	CreatedOn: text.nullish(),
	Credits: count.nullish(),
	Discounts: count.nullish(),
	DueOn: text.nullish(),
	EmployeeId: lookupReply.nullish(),
	EntityStatus: count.nullish(),
	ExternalInvoiceId: text.nullish(),
	ExternalInvoiceUrl: text.nullish(),
	ExternalSystemName: text.nullish(),
	FirstSentById: lookupReply.nullish(),
	FirstSentOn: text.nullish(),
	HasError: flag.nullish(),
	HasUnsentChanges: flag.nullish(),
	Id: text.nullish(),
	InvoiceDate: text.nullish(),
	InvoiceNum: count.nullish(),
	IsLate: flag.nullish(),
	IsSentToExternal: flag.nullish(),
	JobId: lookupReply.nullish(),
	LastSentById: lookupReply.nullish(),
	LastSentOn: text.nullish(),
	ModifiedOn: text.nullish(),
	Name: text.nullish(),
	Payments: count.nullish(),
	PrimaryDocumentAttachmentId: lookupReply.nullish(),
	SendToExternalById: lookupReply.nullish(),
	SentToExternalOn: text.nullish(),
	Subtotal: count.nullish(),
	Taxes: count.nullish(),
	TermsOption: count.nullish(),
	Total: count.nullish(),
	UpdatedById: lookupReply.nullish(),
	VoidDate: text.nullish(),
	VoidedById: lookupReply.nullish(),
	VoidedOn: text.nullish(),
	WasSent: flag.nullish(),
	WriteOffs: count.nullish(),
});
export interface RetrieveInvoicesReply
	extends z.infer<typeof retrieveInvoicesReplySchema> {}
const retrieveInvoicesReply: z.ZodType<RetrieveInvoicesReply> =
	retrieveInvoicesReplySchema;
const retrieveLedgerAccountsReply = z.looseObject({
	AccountTypeOption: count.nullish(),
	Code: text.nullish(),
	ContraAccountTypeOption: count.nullish(),
	CreatedById: lookupReply.nullish(),
	CreatedOn: text.nullish(),
	Id: text.nullish(),
	ModifiedOn: text.nullish(),
	Name: text.nullish(),
	UpdatedById: lookupReply.nullish(),
});
const retrieveLedgersReplySchema = z.looseObject({
	AccountId: lookupReply.nullish(),
	BatchTransactionKey: text.nullish(),
	BillableItemId: lookupReply.nullish(),
	CreatedById: lookupReply.nullish(),
	CreatedOn: text.nullish(),
	Credit: count.nullish(),
	Debit: count.nullish(),
	DeliveryTypeId: lookupAnyReply.nullish(),
	EmployeeId: lookupReply.nullish(),
	Id: text.nullish(),
	InvoiceId: lookupReply.nullish(),
	JobId: lookupReply.nullish(),
	LedgerAccountId: lookupReply.nullish(),
	LedgerDate: text.nullish(),
	LedgerEventOption: count.nullish(),
	ModifiedOn: text.nullish(),
	PaymentId: lookupReply.nullish(),
	TransactionDate: text.nullish(),
	TransactionKey: text.nullish(),
});
export interface RetrieveLedgersReply
	extends z.infer<typeof retrieveLedgersReplySchema> {}
const retrieveLedgersReply: z.ZodType<RetrieveLedgersReply> =
	retrieveLedgersReplySchema;
const retrievePaymentsReply = z.looseObject({
	AccountId: lookupReply.nullish(),
	Amount: count.nullish(),
	CreatedById: lookupReply.nullish(),
	CreatedOn: text.nullish(),
	DebitAccountId: lookupReply.nullish(),
	ExternalId: text.nullish(),
	Id: text.nullish(),
	ModifiedOn: text.nullish(),
	PaymentMethodOption: count.nullish(),
	PaymentNum: count.nullish(),
	PaymentTypeOption: count.nullish(),
	ReceivedOn: text.nullish(),
	UpdatedById: lookupReply.nullish(),
});
const retrieveTimeTypesReplySchema = z.looseObject({
	BillableOvertimeEligible: flag.nullish(),
	CreatedById: lookupReply.nullish(),
	CreatedOn: text.nullish(),
	Description: text.nullish(),
	EntityStatus: count.nullish(),
	IsBillable: flag.nullish(),
	IsPayable: flag.nullish(),
	LegacyMeaningId: lookupReply.nullish(),
	MeaningId: lookupReply.nullish(),
	ModifiedOn: text.nullish(),
	Name: text.nullish(),
	ParentTimeTypeId: lookupReply.nullish(),
	PayableOvertimeEligible: flag.nullish(),
	RequiresDailyNote: count.nullish(),
	RequiresGeneralNote: count.nullish(),
	RequiresNote: flag.nullish(),
});
export interface RetrieveTimeTypesReply
	extends z.infer<typeof retrieveTimeTypesReplySchema> {}
const retrieveTimeTypesReply: z.ZodType<RetrieveTimeTypesReply> =
	retrieveTimeTypesReplySchema;
const formPickListItemReply = z.looseObject({
	Id: text.nullish(),
	Title: text.nullish(),
});
const formFieldReply = z.looseObject({
	FieldTypeName: text.nullish(),
	FormFieldTypeId: text.nullish(),
	HasRating: count.nullish(),
	HelpText: text.nullish(),
	Id: text.nullish(),
	IsRequired: flag.nullish(),
	Name: text.nullish(),
	PickListItems: z.array(formPickListItemReply).nullish(),
});
const formSectionReply = z.looseObject({
	Fields: z.array(formFieldReply).nullish(),
	Name: text.nullish(),
});
const formReply = z.looseObject({
	Id: text.nullish(),
	Name: text.nullish(),
	Sections: z.array(formSectionReply).nullish(),
});
const getFormResultReply = z.looseObject({
	Color: text.nullish(),
	CompletedDate: text.nullish(),
	DocumentType: text.nullish(),
	Error: text.nullish(),
	FormDef: formReply.nullish(),
	FormRequestMessageHtml: text.nullish(),
	IsCompleted: flag.nullish(),
	RequestedBy: text.nullish(),
	RequestedDate: text.nullish(),
	RequestType: text.nullish(),
	Status: text.nullish(),
});
const sendEmailResponseReply = z.looseObject({
	BouncedEmails: z.array(text).nullish(),
	ComplainedEmails: z.array(text).nullish(),
	ErrorCode: count.nullish(),
	ErrorMessage: text.nullish(),
	ExperienceId: text.nullish(),
	InvalidEmails: z.array(text).nullish(),
	UnsubscribedEmails: z.array(text).nullish(),
});
const formRequestTemplatesReply = z.looseObject({
	ActivityForms: z.array(lookupReply).nullish(),
	ArtifactTypes: z.array(lookupReply).nullish(),
});
const formResponseReply = z.looseObject({
	FormFieldId: lookupReply.nullish(),
	FormFieldTypeId: lookupReply.nullish(),
	FormId: lookupReply.nullish(),
	Id: text.nullish(),
	Rating: count.nullish(),
	Value: text.nullish(),
	Values: z.array(lookupAnyReply).nullish(),
});
const retrieveFormsReplySchema = z.looseObject({
	AverageRating: count.nullish(),
	CreatedById: lookupReply.nullish(),
	CreatedOn: text.nullish(),
	FormDefinitionId: lookupReply.nullish(),
	Id: text.nullish(),
	IsComplete: flag.nullish(),
	Layout: text.nullish(),
	ModifiedOn: text.nullish(),
	Name: text.nullish(),
	ParentId: lookupAnyReply.nullish(),
	RegardingId: lookupReply.nullish(),
	TargetEntityId: lookupAnyReply.nullish(),
	UpdatedById: lookupReply.nullish(),
	Url: text.nullish(),
	VerbId: lookupReply.nullish(),
});
export interface RetrieveFormsReply
	extends z.infer<typeof retrieveFormsReplySchema> {}
const retrieveFormsReply: z.ZodType<RetrieveFormsReply> =
	retrieveFormsReplySchema;
const retrieveWorksitesReplySchema = z.looseObject({
	Directions: text.nullish(),
	DressCode: count.nullish(),
	ExternalPrimaryKey: text.nullish(),
	Name: text.nullish(),
	OtherDetails: text.nullish(),
	Addresses_Business: retrieveAddressesReply.nullish(),
	CreatedById: lookupReply.nullish(),
	CreatedOn: text.nullish(),
	EntityStatus: count.nullish(),
	Id: text.nullish(),
	LegalEntityName: text.nullish(),
	ModifiedOn: text.nullish(),
	ParentAccountId: lookupReply.nullish(),
	PhoneNumbers_Main: retrievePhoneNumbersReply.nullish(),
	PrimaryContactId: lookupReply.nullish(),
	StatusReason: text.nullish(),
	UpdatedById: lookupReply.nullish(),
	WorksiteEIN: text.nullish(),
	WorksiteNumber: count.nullish(),
	WorksiteType: count.nullish(),
});
export interface RetrieveWorksitesReply
	extends z.infer<typeof retrieveWorksitesReplySchema> {}
const retrieveWorksitesReply: z.ZodType<RetrieveWorksitesReply> =
	retrieveWorksitesReplySchema;
const retrieveViewsReply = z.looseObject({
	CreatedById: lookupReply.nullish(),
	CreatedOn: text.nullish(),
	Description: text.nullish(),
	EntityTypeId: lookupReply.nullish(),
	Id: text.nullish(),
	IsShared: flag.nullish(),
	ModifiedOn: text.nullish(),
	Name: text.nullish(),
	OpportunityTypeId: lookupReply.nullish(),
	Owners: z.array(ownerReply).nullish(),
	UpdatedById: lookupReply.nullish(),
	ValidFor: count.nullish(),
	ViewTypeId: lookupReply.nullish(),
	WorkflowTypeId: lookupReply.nullish(),
});
const usersLookupReply = z.looseObject({
	AttachmentTypeId: text.nullish(),
	EntityType: count.nullish(),
	Id: text.nullish(),
	TagCategoryId: text.nullish(),
	Title: text.nullish(),
});
const organizationsLookupReply = z.looseObject({
	AttachmentTypeId: text.nullish(),
	EntityType: count.nullish(),
	Id: text.nullish(),
	TagCategoryId: text.nullish(),
	Title: text.nullish(),
});
const teamsLookupReply = z.looseObject({
	AttachmentTypeId: text.nullish(),
	EntityType: count.nullish(),
	Id: text.nullish(),
	TagCategoryId: text.nullish(),
	Title: text.nullish(),
});
const sourcesLookupReply = z.looseObject({
	AttachmentTypeId: text.nullish(),
	EntityType: count.nullish(),
	Id: text.nullish(),
	TagCategoryId: text.nullish(),
	Title: text.nullish(),
});
const teamReply = z.looseObject({
	CreatedById: usersLookupReply.nullish(),
	CreatedOn: text.nullish(),
	CreatedOnSystem: text.nullish(),
	EntityName: text.nullish(),
	EntityStatus: count.nullish(),
	ExternalPrimaryKey: text.nullish(),
	Id: text.nullish(),
	ModifiedOn: text.nullish(),
	Name: text.nullish(),
	OrganizationId: organizationsLookupReply.nullish(),
	ParentTeamId: teamsLookupReply.nullish(),
	SourceId: sourcesLookupReply.nullish(),
	UpdatedById: usersLookupReply.nullish(),
});
const crelateReply = z.looseObject({
	EntityName: text.nullish(),
	EntityStatus: count.nullish(),
	Id: text.nullish(),
});
const multiPassReply = z.looseObject({
	Values: z.array(crelateReply).nullish(),
});
const contactsLookupReply = z.looseObject({
	AttachmentTypeId: text.nullish(),
	EntityType: count.nullish(),
	Id: text.nullish(),
	TagCategoryId: text.nullish(),
	Title: text.nullish(),
});
const attachmentsLookupReply = z.looseObject({
	AttachmentTypeId: text.nullish(),
	EntityType: count.nullish(),
	Id: text.nullish(),
	TagCategoryId: text.nullish(),
	Title: text.nullish(),
});
const paySchedulesLookupReply = z.looseObject({
	AttachmentTypeId: text.nullish(),
	EntityType: count.nullish(),
	Id: text.nullish(),
	TagCategoryId: text.nullish(),
	Title: text.nullish(),
});
const worksitesLookupReply = z.looseObject({
	AttachmentTypeId: text.nullish(),
	EntityType: count.nullish(),
	Id: text.nullish(),
	TagCategoryId: text.nullish(),
	Title: text.nullish(),
});
const timeZoneInfosLookupReply = z.looseObject({
	AttachmentTypeId: text.nullish(),
	EntityType: count.nullish(),
	Id: text.nullish(),
	TagCategoryId: text.nullish(),
	Title: text.nullish(),
});
const userStatesLookupReply = z.looseObject({
	AttachmentTypeId: text.nullish(),
	EntityType: count.nullish(),
	Id: text.nullish(),
	TagCategoryId: text.nullish(),
	Title: text.nullish(),
});
const userTypeIdsLookupReply = z.looseObject({
	AttachmentTypeId: text.nullish(),
	EntityType: count.nullish(),
	Id: text.nullish(),
	TagCategoryId: text.nullish(),
	Title: text.nullish(),
});
const userReplySchema = z.looseObject({
	Addresses: multiPassReply.nullish(),
	BillRate: count.nullish(),
	Color: text.nullish(),
	CompanyName: text.nullish(),
	CompensationType: count.nullish(),
	ContactId: contactsLookupReply.nullish(),
	CreatedById: usersLookupReply.nullish(),
	CreatedOn: text.nullish(),
	DefaultTeamId: teamsLookupReply.nullish(),
	Email: text.nullish(),
	EmailSignatureHtml: text.nullish(),
	EmailSignatureText: text.nullish(),
	EmployeeId: text.nullish(),
	EnableApi: flag.nullish(),
	EntityName: text.nullish(),
	EntityStatus: count.nullish(),
	ExternalPrimaryKey: text.nullish(),
	FirstName: text.nullish(),
	FullName: text.nullish(),
	IconAttachmentId: attachmentsLookupReply.nullish(),
	Id: text.nullish(),
	Initials: text.nullish(),
	IntegrationKeyOwnerUserId: usersLookupReply.nullish(),
	IntegrationKeyType: count.nullish(),
	InternalTimekeepingEnabled: flag.nullish(),
	IsNotificationsEnabled: flag.nullish(),
	IsSubscribedToEmailAlerts: flag.nullish(),
	IsWeeklyJobEmailEnabled: flag.nullish(),
	LanguageCode: text.nullish(),
	LastName: text.nullish(),
	ModifiedOn: text.nullish(),
	OrganizationId: organizationsLookupReply.nullish(),
	PayRate: count.nullish(),
	PayrollOnboardStatus: count.nullish(),
	PayrollOnboardStatusReason: text.nullish(),
	PayScheduleId: paySchedulesLookupReply.nullish(),
	PhoneNumbers: multiPassReply.nullish(),
	PrimaryWorksiteId: worksitesLookupReply.nullish(),
	Profile: text.nullish(),
	TimeZoneId: timeZoneInfosLookupReply.nullish(),
	Title: text.nullish(),
	UpdatedById: usersLookupReply.nullish(),
	UserStateId: userStatesLookupReply.nullish(),
	UserTypeId: userTypeIdsLookupReply.nullish(),
	WorkerClassification: count.nullish(),
});
export interface UserReply extends z.infer<typeof userReplySchema> {}
const userReply: z.ZodType<UserReply> = userReplySchema;
const allTeamsReply = z.looseObject({
	Teams: z.array(teamReply).nullish(),
	Users: z.array(userReply).nullish(),
});
const retrieveApplicationsReplySchema = z.looseObject({
	Addresses_Business: retrieveAddressesReply.nullish(),
	Addresses_Home: retrieveAddressesReply.nullish(),
	Addresses_Other: retrieveAddressesReply.nullish(),
	ContactId: lookupReply.nullish(),
	ContactSourceId: lookupReply.nullish(),
	CreatedById: lookupReply.nullish(),
	CreatedOn: text.nullish(),
	CurrentCompanyId: lookupReply.nullish(),
	Education: retrieveEducationTimelineItemReply.nullish(),
	EmailAddresses_Other: retrieveEmailAddressesReply.nullish(),
	EmailAddresses_Personal: retrieveEmailAddressesReply.nullish(),
	EmailAddresses_Work: retrieveEmailAddressesReply.nullish(),
	ExternalPrimaryKey: text.nullish(),
	FirstName: text.nullish(),
	FormId: lookupReply.nullish(),
	Id: text.nullish(),
	JobId: lookupReply.nullish(),
	JobTitle: text.nullish(),
	LastName: text.nullish(),
	MiddleName: text.nullish(),
	ModifiedOn: text.nullish(),
	Name: text.nullish(),
	NickName: text.nullish(),
	Owners: z.array(ownerReply).nullish(),
	ParsedCity: text.nullish(),
	ParsedEmail: text.nullish(),
	ParsedFirstName: text.nullish(),
	ParsedLastName: text.nullish(),
	ParsedPhone: text.nullish(),
	ParsedState: text.nullish(),
	ParsedZip: text.nullish(),
	PhoneNumbers_Fax: retrievePhoneNumbersReply.nullish(),
	PhoneNumbers_Home: retrievePhoneNumbersReply.nullish(),
	PhoneNumbers_Mobile: retrievePhoneNumbersReply.nullish(),
	PhoneNumbers_Other: retrievePhoneNumbersReply.nullish(),
	PhoneNumbers_Skype: retrievePhoneNumbersReply.nullish(),
	PhoneNumbers_Work_Direct: retrievePhoneNumbersReply.nullish(),
	PhoneNumbers_Work_Main: retrievePhoneNumbersReply.nullish(),
	PrimaryDocumentAttachmentId: lookupReply.nullish(),
	RawHttpReferer: text.nullish(),
	SourceId: lookupReply.nullish(),
	StatusId: lookupReply.nullish(),
	Tags: z.record(z.string(), z.array(lookupReply)).nullish(),
	UpdatedById: lookupReply.nullish(),
	Websites_Blog: retrieveUrlsReply.nullish(),
	Websites_Business: retrieveUrlsReply.nullish(),
	Websites_Facebook: retrieveUrlsReply.nullish(),
	Websites_LinkedIn: retrieveUrlsReply.nullish(),
	Websites_Other: retrieveUrlsReply.nullish(),
	Websites_Personal: retrieveUrlsReply.nullish(),
});
export interface RetrieveApplicationsReply
	extends z.infer<typeof retrieveApplicationsReplySchema> {}
const retrieveApplicationsReply: z.ZodType<RetrieveApplicationsReply> =
	retrieveApplicationsReplySchema;
const contactSourcesLookupReply = z.looseObject({
	AttachmentTypeId: text.nullish(),
	EntityType: count.nullish(),
	Id: text.nullish(),
	TagCategoryId: text.nullish(),
	Title: text.nullish(),
});
const eeoEthnicityLookupReply = z.looseObject({
	AttachmentTypeId: text.nullish(),
	EntityType: count.nullish(),
	Id: text.nullish(),
	TagCategoryId: text.nullish(),
	Title: text.nullish(),
});
const eeoGenderLookupReply = z.looseObject({
	AttachmentTypeId: text.nullish(),
	EntityType: count.nullish(),
	Id: text.nullish(),
	TagCategoryId: text.nullish(),
	Title: text.nullish(),
});
const countriesLookupReply = z.looseObject({
	AttachmentTypeId: text.nullish(),
	EntityType: count.nullish(),
	Id: text.nullish(),
	TagCategoryId: text.nullish(),
	Title: text.nullish(),
});
const importsLookupReply = z.looseObject({
	AttachmentTypeId: text.nullish(),
	EntityType: count.nullish(),
	Id: text.nullish(),
	TagCategoryId: text.nullish(),
	Title: text.nullish(),
});
const jobClassificationCategoryLookupReply = z.looseObject({
	AttachmentTypeId: text.nullish(),
	EntityType: count.nullish(),
	Id: text.nullish(),
	TagCategoryId: text.nullish(),
	Title: text.nullish(),
});
const jobClassificationLookupReply = z.looseObject({
	AttachmentTypeId: text.nullish(),
	EntityType: count.nullish(),
	Id: text.nullish(),
	TagCategoryId: text.nullish(),
	Title: text.nullish(),
});
const entityLookupReply = z.looseObject({
	AttachmentTypeId: text.nullish(),
	EntityType: count.nullish(),
	Id: text.nullish(),
	TagCategoryId: text.nullish(),
	Title: text.nullish(),
});
const jobTypesMultiLookupReply = z.looseObject({
	Lookups: z.array(entityLookupReply).nullish(),
});
const jobsLookupReply = z.looseObject({
	AttachmentTypeId: text.nullish(),
	EntityType: count.nullish(),
	Id: text.nullish(),
	TagCategoryId: text.nullish(),
	Title: text.nullish(),
});
const usersMultiLookupReply = z.looseObject({
	Lookups: z.array(entityLookupReply).nullish(),
});
const preferredContactMethodTypesLookupReply = z.looseObject({
	AttachmentTypeId: text.nullish(),
	EntityType: count.nullish(),
	Id: text.nullish(),
	TagCategoryId: text.nullish(),
	Title: text.nullish(),
});
const salutationTypesLookupReply = z.looseObject({
	AttachmentTypeId: text.nullish(),
	EntityType: count.nullish(),
	Id: text.nullish(),
	TagCategoryId: text.nullish(),
	Title: text.nullish(),
});
const suffixTypesLookupReply = z.looseObject({
	AttachmentTypeId: text.nullish(),
	EntityType: count.nullish(),
	Id: text.nullish(),
	TagCategoryId: text.nullish(),
	Title: text.nullish(),
});
const tagsMultiLookupReply = z.looseObject({
	Lookups: z.array(entityLookupReply).nullish(),
});
const contactReplySchema = z.looseObject({
	Addresses: multiPassReply.nullish(),
	AssignmentStatus: count.nullish(),
	AverageRating: count.nullish(),
	Certifications: text.nullish(),
	ConsentStatus: count.nullish(),
	ContactNum: count.nullish(),
	ContactNumber: text.nullish(),
	ContactSourceId: contactSourcesLookupReply.nullish(),
	CreatedById: usersLookupReply.nullish(),
	CreatedOn: text.nullish(),
	CurrentJobLevel: text.nullish(),
	CurrentJobTitle: text.nullish(),
	CurrentPosition: multiPassReply.nullish(),
	Description: text.nullish(),
	DesiredSalaryMax: count.nullish(),
	DesiredSalaryMin: count.nullish(),
	Disability: count.nullish(),
	DisabilityStatus: count.nullish(),
	Education: multiPassReply.nullish(),
	EducationDegrees: text.nullish(),
	EducationEndDate: text.nullish(),
	EducationMajors: text.nullish(),
	EeoEthnicity: count.nullish(),
	EeoGender: count.nullish(),
	EmailAddresses: multiPassReply.nullish(),
	EntityName: text.nullish(),
	EntityStatus: count.nullish(),
	EthnicityId: eeoEthnicityLookupReply.nullish(),
	ExternalPrimaryKey: text.nullish(),
	FirstName: text.nullish(),
	FullName: text.nullish(),
	GenderId: eeoGenderLookupReply.nullish(),
	HRAddressLine1: text.nullish(),
	HRAddressLine2: text.nullish(),
	HRCity: text.nullish(),
	HRCountryId: countriesLookupReply.nullish(),
	HRDateOfBirth: text.nullish(),
	HREmergencyContactFirstName: text.nullish(),
	HREmergencyContactLastName: text.nullish(),
	HREmergencyContactPhoneNumber: text.nullish(),
	HRFirstName: text.nullish(),
	HRHireDate: text.nullish(),
	HRLastName: text.nullish(),
	HRMiddleName: text.nullish(),
	HRPhoneNumber: text.nullish(),
	HRStartDate: text.nullish(),
	HRState: text.nullish(),
	HRStatus: count.nullish(),
	HRWorkAuthorizationStatus: count.nullish(),
	HRWorkEligibilityStatus: count.nullish(),
	HRWorksiteId: worksitesLookupReply.nullish(),
	HRZipCode: text.nullish(),
	IconAttachmentId: attachmentsLookupReply.nullish(),
	Id: text.nullish(),
	ImportId: importsLookupReply.nullish(),
	InstantAddresses: multiPassReply.nullish(),
	JobClassificationCategoryId: jobClassificationCategoryLookupReply.nullish(),
	JobClassificationId: jobClassificationLookupReply.nullish(),
	JobTitleLevel: text.nullish(),
	JobTitleRole: text.nullish(),
	JobTitleSubRole: text.nullish(),
	JobTypeIds: jobTypesMultiLookupReply.nullish(),
	KeyDates: multiPassReply.nullish(),
	LastActionDate: text.nullish(),
	LastActivityDate: text.nullish(),
	LastActivityOrModifiedOn: text.nullish(),
	LastActivityRegardingId: jobsLookupReply.nullish(),
	LastEngagementDate: text.nullish(),
	LastEnrichmentDate: text.nullish(),
	LastName: text.nullish(),
	LastReachOutBy: usersLookupReply.nullish(),
	LastReachOutDate: text.nullish(),
	LatestPinnedNote: text.nullish(),
	LinkedUserType: count.nullish(),
	MiddleName: text.nullish(),
	ModifiedOn: text.nullish(),
	Name: text.nullish(),
	NickName: text.nullish(),
	OrganizationId: organizationsLookupReply.nullish(),
	Owners: usersMultiLookupReply.nullish(),
	PayrollExportKey: text.nullish(),
	PayrollStatus: count.nullish(),
	PhoneNumbers: multiPassReply.nullish(),
	PreferredContactMethodTypeId:
		preferredContactMethodTypesLookupReply.nullish(),
	PrimaryCity: text.nullish(),
	PrimaryDocumentAttachmentId: attachmentsLookupReply.nullish(),
	PrimaryEmail: text.nullish(),
	PrimaryEmailDomain: text.nullish(),
	PrimaryPhone: text.nullish(),
	PrimaryState: text.nullish(),
	PrimaryZip: text.nullish(),
	RecordType: count.nullish(),
	RelatedContacts: multiPassReply.nullish(),
	Salary: count.nullish(),
	SalaryDetails: text.nullish(),
	Salutation: salutationTypesLookupReply.nullish(),
	SkillText: text.nullish(),
	SourceId: sourcesLookupReply.nullish(),
	SpokenTo: flag.nullish(),
	StatusReason: text.nullish(),
	SuffixId: suffixTypesLookupReply.nullish(),
	Tags: tagsMultiLookupReply.nullish(),
	TotalExperience: count.nullish(),
	TotalExperienceCurrentRole: count.nullish(),
	TotalExperienceCurrentSubRole: count.nullish(),
	TotalExperienceCxo: count.nullish(),
	TotalExperienceDirector: count.nullish(),
	TotalExperienceManager: count.nullish(),
	TotalExperienceSenior: count.nullish(),
	TotalExperienceVp: count.nullish(),
	UpdatedById: usersLookupReply.nullish(),
	UserId: usersLookupReply.nullish(),
	Veteran: count.nullish(),
	VeteranStatus: count.nullish(),
	Websites: multiPassReply.nullish(),
});
export interface ContactReply extends z.infer<typeof contactReplySchema> {}
const contactReply: z.ZodType<ContactReply> = contactReplySchema;
const applicationProcessResultReply = z.looseObject({
	ApplicationId: text.nullish(),
	ContactId: text.nullish(),
	ContactMatches: z.array(contactReply).nullish(),
});
const applicationMatchDetailsReply = z.looseObject({
	Contact: contactReply.nullish(),
	Status: count.nullish(),
});
const retrieveLossesReply = z.looseObject({
	CompetitorId: lookupReply.nullish(),
	CreatedById: lookupReply.nullish(),
	CreatedOn: text.nullish(),
	CustomFields: map.nullish(),
	Description: text.nullish(),
	ExperienceId: lookupReply.nullish(),
	Id: text.nullish(),
	JobId: lookupReply.nullish(),
	LossReasonTypeId: lookupReply.nullish(),
	ModifiedOn: text.nullish(),
	UpdatedById: lookupReply.nullish(),
	When: text.nullish(),
});
const retrieveTagCategoriesReply = z.looseObject({
	Color: text.nullish(),
	Name: text.nullish(),
	AllowedEntityTypes: z.array(text).nullish(),
	CreatedById: lookupReply.nullish(),
	CreatedOn: text.nullish(),
	Id: text.nullish(),
	ModifiedOn: text.nullish(),
	TagCount: count.nullish(),
	UpdatedById: lookupReply.nullish(),
});
const retrieveTagsReply = z.looseObject({
	Name: text.nullish(),
	CreatedById: lookupReply.nullish(),
	CreatedOn: text.nullish(),
	Id: text.nullish(),
	ModifiedOn: text.nullish(),
	TagCategoryId: lookupReply.nullish(),
	UpdatedById: lookupReply.nullish(),
});
const businessDevelopmentWorkflowStageRulesReply = z.looseObject({
	CreateActivity: flag.nullish(),
	CreateActivityOptional: flag.nullish(),
	CreateActivityPrompt: flag.nullish(),
	CreateActivityType: lookupReply.nullish(),
	CreateLead: flag.nullish(),
	LinkedSequence: lookupReply.nullish(),
	MoveActivityType: lookupReply.nullish(),
	MoveWhenActivityCreated: flag.nullish(),
	MoveWhenSubmittalCreated: flag.nullish(),
	SendEmail: flag.nullish(),
	SendEmailTemplate: lookupReply.nullish(),
});
const employmentSearchWorkflowStageRulesReply = z.looseObject({
	CreateActivity: flag.nullish(),
	CreateActivityOptional: flag.nullish(),
	CreateActivityPrompt: flag.nullish(),
	CreateActivityType: lookupReply.nullish(),
	LinkedSequence: lookupReply.nullish(),
	MoveActivityType: lookupReply.nullish(),
	MoveWhenActivityCreated: flag.nullish(),
	MoveWhenSubmittalCreated: flag.nullish(),
	SendEmail: flag.nullish(),
	SendEmailTemplate: lookupReply.nullish(),
});
const recruitingWorkflowStageRulesReplySchema = z.looseObject({
	ChecklistTemplate: lookupReply.nullish(),
	CreateActivity: flag.nullish(),
	CreateActivityOptional: flag.nullish(),
	CreateActivityPrompt: flag.nullish(),
	CreateActivityType: lookupReply.nullish(),
	CreateChecklist: flag.nullish(),
	CreateSubmittal: flag.nullish(),
	LinkedSequence: lookupReply.nullish(),
	MoveActivityType: lookupReply.nullish(),
	MoveWhenActivityCreated: flag.nullish(),
	MoveWhenSubmittalCreated: flag.nullish(),
	PassReasonRequired: flag.nullish(),
	SendEmail: flag.nullish(),
	SendEmailIncludeResume: flag.nullish(),
	SendEmailTemplate: lookupReply.nullish(),
});
export interface RecruitingWorkflowStageRulesReply
	extends z.infer<typeof recruitingWorkflowStageRulesReplySchema> {}
const recruitingWorkflowStageRulesReply: z.ZodType<RecruitingWorkflowStageRulesReply> =
	recruitingWorkflowStageRulesReplySchema;
const salesWorkflowStageRulesReplySchema = z.looseObject({
	AskLostReason: flag.nullish(),
	CreateActivity: flag.nullish(),
	CreateActivityOptional: flag.nullish(),
	CreateActivityPrompt: flag.nullish(),
	CreateActivityType: lookupReply.nullish(),
	LinkedSequence: lookupReply.nullish(),
	MoveActivityType: lookupReply.nullish(),
	MoveWhenActivityCreated: flag.nullish(),
	MoveWhenSubmittalCreated: flag.nullish(),
	Probability: count.nullish(),
	RequiresLeadConversion: flag.nullish(),
	SendEmail: flag.nullish(),
	SendEmailTemplate: lookupReply.nullish(),
	SetProbability: flag.nullish(),
	SupportsChildOpportunities: flag.nullish(),
});
export interface SalesWorkflowStageRulesReply
	extends z.infer<typeof salesWorkflowStageRulesReplySchema> {}
const salesWorkflowStageRulesReply: z.ZodType<SalesWorkflowStageRulesReply> =
	salesWorkflowStageRulesReplySchema;
const retrieveWorkflowStatusesReplySchema = z.looseObject({
	Color: text.nullish(),
	CreatedById: lookupReply.nullish(),
	CreatedOn: text.nullish(),
	DarkColor: text.nullish(),
	Description: text.nullish(),
	EmailIncludeAttachment: flag.nullish(),
	ExternalPrimaryKey: text.nullish(),
	GenerateActivity: flag.nullish(),
	GenerateVerbId: lookupReply.nullish(),
	Icon: text.nullish(),
	Id: text.nullish(),
	LightColor: text.nullish(),
	MeaningId: lookupReply.nullish(),
	ModifiedOn: text.nullish(),
	Name: text.nullish(),
	PromptForComments: flag.nullish(),
	PromptToClose: flag.nullish(),
	RequireSubmittal: flag.nullish(),
	ShowDescription: flag.nullish(),
	SortOrder: count.nullish(),
	WorkflowTypeId: lookupReply.nullish(),
});
export interface RetrieveWorkflowStatusesReply
	extends z.infer<typeof retrieveWorkflowStatusesReplySchema> {}
const retrieveWorkflowStatusesReply: z.ZodType<RetrieveWorkflowStatusesReply> =
	retrieveWorkflowStatusesReplySchema;

export const crelateEndpointInputSchemas = {
	'activities.list': z.strictObject({
		announced: z
			.boolean()
			.optional()
			.describe('The announcement status to filter on.'),
		external_primary_keys: z
			.array(z.string().min(1))
			.min(1)
			.optional()
			.describe('External Primary Keys of Activities to filter on.'),
		ids: z
			.array(id)
			.min(1)
			.optional()
			.describe('List of comma-separated Ids to filter on.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records per page, at most 200. Default: 100.'),
		modified_after: instant
			.optional()
			.describe('Activities that have been modified after this date.'),
		modified_before: instant
			.optional()
			.describe('Activities that have been modified before this date.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Number of records to offset the retrieve by. Highly recommended to set a sort_by if setting this',
			),
		owner_ids: z
			.array(id)
			.min(1)
			.optional()
			.describe('List of comma-separated owner (user) Ids to filter on.'),
		parent_ids: z
			.array(id)
			.min(1)
			.optional()
			.describe('List of comma-separated Parent Ids to filter on.'),
		pinned: z.boolean().optional().describe('The pinned status to filter on.'),
		recent: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Activities that have been modified in the last recent minutes.',
			),
		regarding_ids: z
			.array(id)
			.min(1)
			.optional()
			.describe('List of comma-separated Regarding Ids to filter on.'),
		sort_by: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Comma separated sort options. Each option is an attribute with an optional direction e.g. "FirstName asc". Default direction of ascending if not provided',
			),
		verb_ids: z
			.array(id)
			.min(1)
			.optional()
			.describe('List of comma-separated Verb Ids to filter on.'),
		when_after: instant
			.optional()
			.describe('Activities whose own activity date is after this date.'),
		when_before: instant
			.optional()
			.describe('Activities whose own activity date is before this date.'),
		fields: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Names of the fields to return. Left out, all of them come back.',
			),
		total_count: z
			.boolean()
			.optional()
			.describe('Count all matching records too, in Metadata.TotalRecords.'),
		filter_operator: z
			.enum(['and', 'or'])
			.optional()
			.describe(
				'The logical operator to use when combining filters. Supported values are: and, or. Only one value may be specified; the default value is and if not specified.',
			),
	}),
	'activities.create': z.strictObject({
		Announced: z
			.boolean()
			.nullable()
			.optional()
			.describe('Whether the Activity is announced within Crelate.'),
		Completed: z
			.boolean()
			.nullable()
			.optional()
			.describe('Whether the Activity is completed.'),
		CompletedOn: instant
			.nullable()
			.optional()
			.describe('The date the Activity was completed on.'),
		Display: z
			.string()
			.nullable()
			.optional()
			.describe(
				'The plain text to display with the Activity. This is always returned wrapped in a JSON string array (ex: ["Follow up tomorrow"]). Mutually exclusive with the Html field.',
			),
		ExternalPrimaryKey: z
			.string()
			.nullable()
			.optional()
			.describe(
				'The external Id of a record. Not guaranteed to be globally unique.',
			),
		Pinned: z
			.boolean()
			.nullable()
			.optional()
			.describe(
				"Whether the Activity is pinned to the top of its parent record's activity stream.",
			),
		When: instant
			.nullable()
			.optional()
			.describe('Records the date and time an event occured.'),
		WhenEnd: instant
			.nullable()
			.optional()
			.describe('The date and time when the Activity ends.'),
		BCC: z
			.string()
			.nullable()
			.optional()
			.describe('The Blind Carbon Copy (BCC) recipients for Email Activities.'),
		CC: z
			.string()
			.nullable()
			.optional()
			.describe('The Carbon Copy (CC) recipients for Email Activities.'),
		From: z
			.string()
			.nullable()
			.optional()
			.describe('The sender address for Email Activities.'),
		Html: z
			.string()
			.nullable()
			.optional()
			.describe(
				'The HTML content of the Activity. Not all HTML is allowed and some tags may be removed. Mutually exclusive with the Display field.',
			),
		IsEngagement: z
			.boolean()
			.nullable()
			.optional()
			.describe(
				'Whether the Activity is considered engagement with the parent record.',
			),
		IsReachOut: z
			.boolean()
			.nullable()
			.optional()
			.describe(
				'Whether the Activity is considered a reach-out to the parent record.',
			),
		Owners: z
			.array(ownerInput)
			.nullable()
			.optional()
			.describe(
				'The people who own the record, one as the primary owner. This decides who owns the record.',
			),
		ParentId: lookupAnyInput
			.nullable()
			.optional()
			.describe('The parent record of the Activity.'),
		RegardingId: lookupInput
			.nullable()
			.optional()
			.describe('The Job the Activity is regarding.'),
		Subject: z
			.string()
			.nullable()
			.optional()
			.describe('The subject line for Email Activities.'),
		To: z
			.string()
			.nullable()
			.optional()
			.describe('The primary recipient(s) for Email Activities.'),
		VerbId: lookupInput
			.nullable()
			.optional()
			.describe(
				'Specifies the Activity Type of the record, which controls its behavior and available functionality.',
			),
	}),
	'activities.get': z.strictObject({
		id: segment.describe('The Id of the record to retrieve.'),
		fields: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Names of the fields to return. Left out, all of them come back.',
			),
		total_count: z
			.boolean()
			.optional()
			.describe('Count all matching records too, in Metadata.TotalRecords.'),
		filter_operator: z
			.enum(['and', 'or'])
			.optional()
			.describe(
				'The logical operator to use when combining filters. Supported values are: and, or. Only one value may be specified; the default value is and if not specified.',
			),
	}),
	'activities.update': z
		.strictObject({
			id: segment.describe('The Id of the record to update.'),
			Announced: z
				.boolean()
				.nullable()
				.optional()
				.describe('Whether the Activity is announced within Crelate.'),
			Completed: z
				.boolean()
				.nullable()
				.optional()
				.describe('Whether the Activity is completed.'),
			CompletedOn: instant
				.nullable()
				.optional()
				.describe('The date the Activity was completed on.'),
			Display: z
				.string()
				.nullable()
				.optional()
				.describe(
					'The plain text to display with the Activity. This is always returned wrapped in a JSON string array (ex: ["Follow up tomorrow"]). Mutually exclusive with the Html field.',
				),
			ExternalPrimaryKey: z
				.string()
				.nullable()
				.optional()
				.describe(
					'The external Id of a record. Not guaranteed to be globally unique.',
				),
			Pinned: z
				.boolean()
				.nullable()
				.optional()
				.describe(
					"Whether the Activity is pinned to the top of its parent record's activity stream.",
				),
			When: instant
				.nullable()
				.optional()
				.describe('Records the date and time an event occured.'),
			WhenEnd: instant
				.nullable()
				.optional()
				.describe('The date and time when the Activity ends.'),
			Owners: z
				.array(ownerInput)
				.nullable()
				.optional()
				.describe(
					'The people who own the record, one as the primary owner. This decides who owns the record.',
				),
			RegardingId: lookupInput
				.nullable()
				.optional()
				.describe('The Job the Activity is regarding.'),
		})
		.refine(
			(value) => Object.keys(value).length > 1,
			'Give at least one value to change',
		),
	'activities.delete': z.strictObject({
		id: segment.describe('The Id of the record to delete.'),
	}),
	'activities.getFields': z.strictObject({}),
	'activityTypes.list': z.strictObject({
		ids: z
			.array(id)
			.min(1)
			.optional()
			.describe('The Ids of Activity Types to retrieve.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records per page, at most 200. Default: 100.'),
		modified_after: instant
			.optional()
			.describe('Activity Types that have been modified after this date.'),
		modified_before: instant
			.optional()
			.describe('Activity Types that have been modified before this date.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Number of records to offset the retrieve by. It is highly recommended to set sort_by if setting this.',
			),
		recent: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Activity Types that have been modified in the last recent minutes',
			),
		sort_by: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Comma separated sort options. Each option is an attribute with an optional direction (e.g., "Name asc"). Default direction of ascending if not provided.',
			),
		valid_for_create: z
			.boolean()
			.optional()
			.describe(
				'Whether to include Activity Types valid (true) or invalid (false) for creation. This filter may be omitted to include records from both categories.',
			),
		fields: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Names of the fields to return. Left out, all of them come back.',
			),
		total_count: z
			.boolean()
			.optional()
			.describe('Count all matching records too, in Metadata.TotalRecords.'),
		filter_operator: z
			.enum(['and', 'or'])
			.optional()
			.describe(
				'The logical operator to use when combining filters. Supported values are: and, or. Only one value may be specified; the default value is and if not specified.',
			),
	}),
	'emails.list': z.strictObject({
		announced: z
			.boolean()
			.optional()
			.describe('The announcement status to filter on.'),
		completed: z
			.boolean()
			.optional()
			.describe(
				'Whether only incomplete or only complete Email should be retrieved.',
			),
		created_by_id: id
			.optional()
			.describe('Filters to Email activities created by a user.'),
		external_primary_keys: z
			.array(z.string().min(1))
			.min(1)
			.optional()
			.describe('External Primary Keys of Emails to filter on.'),
		from: z
			.string()
			.optional()
			.describe("The sender's email address to filter on."),
		ids: z
			.array(id)
			.min(1)
			.optional()
			.describe('List of comma-separated Ids to filter on.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records per page, at most 200. Default: 100.'),
		modified_after: instant
			.optional()
			.describe('Email activities that have been modified after this date.'),
		modified_before: instant
			.optional()
			.describe('Email activities that have been modified before this date.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Number of records to offset the retrieve by. Highly recommended to set a sort_by if setting this.',
			),
		owner_ids: z
			.array(id)
			.min(1)
			.optional()
			.describe('List of comma-separated owner (user) Ids to filter on.'),
		parent_id: id
			.optional()
			.describe('The Id of the records this Email is parented to.'),
		pinned: z.boolean().optional().describe('The pinned status to filter on.'),
		recent: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Email activities that have been modified in the last recent minutes.',
			),
		regarding_ids: z
			.array(id)
			.min(1)
			.optional()
			.describe(
				'List of comma-separated Ids the Email should be regarded by to filter on.',
			),
		sort_by: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Comma separated sort options. Each option is an attribute with an optional direction, e.g. "FirstName asc". Default direction of ascending if not provided',
			),
		to: z
			.string()
			.optional()
			.describe("The recipient's email address to filter on."),
		when_after: instant
			.optional()
			.describe('Email activities whose own activity date is after this date.'),
		when_before: instant
			.optional()
			.describe(
				'Email activities whose own activity date is before this date.',
			),
		fields: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Names of the fields to return. Left out, all of them come back.',
			),
		total_count: z
			.boolean()
			.optional()
			.describe('Count all matching records too, in Metadata.TotalRecords.'),
		filter_operator: z
			.enum(['and', 'or'])
			.optional()
			.describe(
				'The logical operator to use when combining filters. Supported values are: and, or. Only one value may be specified; the default value is and if not specified.',
			),
	}),
	'emails.create': z.strictObject({
		BCC: z
			.string()
			.nullable()
			.optional()
			.describe('The blind carbon copy recipients of an email.'),
		CC: z
			.string()
			.nullable()
			.optional()
			.describe('The carbon copy recipients of an email.'),
		Display: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Plaintext email content. One of Display or Html may be provided.',
			),
		ExternalPrimaryKey: z
			.string()
			.nullable()
			.optional()
			.describe(
				'The external Id of a record. Not guaranteed to be globally unique.',
			),
		From: z.string().nullable().optional().describe('Who sent an email.'),
		Html: z
			.string()
			.nullable()
			.optional()
			.describe('HTML email content. One of Display or Html may be provided.'),
		ParentId: lookupAnyInput
			.nullable()
			.optional()
			.describe('The parent record an email is associated with.'),
		RegardingId: lookupInput
			.nullable()
			.optional()
			.describe('The job an email is regarding.'),
		Subject: z
			.string()
			.nullable()
			.optional()
			.describe('The subject line of an email.'),
		To: z.string().min(1).describe('Who an email was sent to.'),
		When: instant
			.nullable()
			.optional()
			.describe('Records the date and time an event occured.'),
	}),
	'emails.get': z.strictObject({
		id: segment.describe('The Id of the Email activity to retrieve.'),
		fields: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Names of the fields to return. Left out, all of them come back.',
			),
		total_count: z
			.boolean()
			.optional()
			.describe('Count all matching records too, in Metadata.TotalRecords.'),
		filter_operator: z
			.enum(['and', 'or'])
			.optional()
			.describe(
				'The logical operator to use when combining filters. Supported values are: and, or. Only one value may be specified; the default value is and if not specified.',
			),
	}),
	'notes.list': z.strictObject({
		announced: z
			.boolean()
			.optional()
			.describe('The announcement status to filter on.'),
		completed: z
			.boolean()
			.optional()
			.describe(
				'Whether only incomplete or only complete Notes should be retrieved.',
			),
		created_by_id: id
			.optional()
			.describe('Filters to Notes created by a user.'),
		external_primary_keys: z
			.array(z.string().min(1))
			.min(1)
			.optional()
			.describe('External Primary Keys of Notes to filter on.'),
		ids: z
			.array(id)
			.min(1)
			.optional()
			.describe('List of comma-separated Ids to filter on.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records per page, at most 200. Default: 100.'),
		modified_after: instant
			.optional()
			.describe('Notes that have been modified after this date.'),
		modified_before: instant
			.optional()
			.describe('Notes that have been modified before this date.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Number of records to offset the retrieve by. Highly recommended to set a sort_by if setting this',
			),
		owner_ids: z
			.array(id)
			.min(1)
			.optional()
			.describe('List of comma-separated owner (user) Ids to filter on.'),
		parent_id: id
			.optional()
			.describe('The Id of the parent record to retrieve Notes for.'),
		pinned: z.boolean().optional().describe('The pinned status to filter on.'),
		recent: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Notes that have been modified in the last recent minutes.'),
		sort_by: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Comma separated sort options. Each option is an attribute with an optional direction e.g. "FirstName asc". Default direction of ascending if not provided',
			),
		when: instant
			.optional()
			.describe('The date and time when Notes are due or scheduled for.'),
		when_after: instant
			.optional()
			.describe('Notes whose own activity date is after this date.'),
		when_before: instant
			.optional()
			.describe('Notes whose own activity date is before this date.'),
		fields: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Names of the fields to return. Left out, all of them come back.',
			),
		total_count: z
			.boolean()
			.optional()
			.describe('Count all matching records too, in Metadata.TotalRecords.'),
		filter_operator: z
			.enum(['and', 'or'])
			.optional()
			.describe(
				'The logical operator to use when combining filters. Supported values are: and, or. Only one value may be specified; the default value is and if not specified.',
			),
	}),
	'notes.create': z.strictObject({
		Display: z.string().min(1).describe('Plaintext note content.'),
		ExternalPrimaryKey: z
			.string()
			.nullable()
			.optional()
			.describe(
				'The external Id of a record. Not guaranteed to be globally unique.',
			),
		IsEngagement: z
			.boolean()
			.nullable()
			.optional()
			.describe('Whether a note constitutes any form of engagement.'),
		IsReachOut: z
			.boolean()
			.nullable()
			.optional()
			.describe('Whether a note constitutes any form of a reach-out.'),
		ParentId: lookupAnyInput.describe(
			'The parent record a note is associated with.',
		),
		RegardingId: lookupInput
			.nullable()
			.optional()
			.describe('The job a note is regarding.'),
		When: instant
			.nullable()
			.optional()
			.describe(
				'The date a note was created. Defaults to creation timestamp if omitted.',
			),
	}),
	'notes.get': z.strictObject({
		id: segment.describe('The GUID of the record to retrieve.'),
		fields: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Names of the fields to return. Left out, all of them come back.',
			),
		total_count: z
			.boolean()
			.optional()
			.describe('Count all matching records too, in Metadata.TotalRecords.'),
		filter_operator: z
			.enum(['and', 'or'])
			.optional()
			.describe(
				'The logical operator to use when combining filters. Supported values are: and, or. Only one value may be specified; the default value is and if not specified.',
			),
	}),
	'notes.update': z
		.strictObject({
			id: segment.describe('The Id of the record to update.'),
			Display: z
				.string()
				.nullable()
				.optional()
				.describe('Plaintext note content.'),
			ExternalPrimaryKey: z
				.string()
				.nullable()
				.optional()
				.describe(
					'The external Id of a record. Not guaranteed to be globally unique.',
				),
			IsEngagement: z
				.boolean()
				.nullable()
				.optional()
				.describe('Whether a note constitutes any form of engagement.'),
			IsReachOut: z
				.boolean()
				.nullable()
				.optional()
				.describe('Whether a note constitutes any form of a reach-out.'),
			RegardingId: lookupInput
				.nullable()
				.optional()
				.describe('The job a note is regarding.'),
		})
		.refine(
			(value) => Object.keys(value).length > 1,
			'Give at least one value to change',
		),
	'notes.delete': z.strictObject({
		id: segment.describe('The GUID to delete.'),
	}),
	'tasks.list': z.strictObject({
		announced: z
			.boolean()
			.optional()
			.describe('The announcement status to filter on.'),
		completed: z
			.boolean()
			.optional()
			.describe(
				'Whether only incomplete or only complete Task should be retrieved.',
			),
		external_primary_keys: z
			.array(z.string().min(1))
			.min(1)
			.optional()
			.describe('External Primary Keys of Tasks to filter on.'),
		ids: z
			.array(id)
			.min(1)
			.optional()
			.describe('List of comma-separated Ids to filter on.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records per page, at most 200. Default: 100.'),
		modified_after: instant
			.optional()
			.describe('Tasks that have been modified after this date.'),
		modified_before: instant
			.optional()
			.describe('Tasks that have been modified before this date.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Number of records to offset the retrieve by. Highly recommended to set a sort_by if setting this',
			),
		owner_id: id.optional().describe('The owner of the Tasks.'),
		owner_ids: z
			.array(id)
			.min(1)
			.optional()
			.describe('List of comma-separated owner (user) Ids to filter on.'),
		owner_is_primary: z
			.boolean()
			.optional()
			.describe(
				'Whether the owner is the primary owner of the Tasks. When provided, owner_id must also be provided.',
			),
		parent_id: id
			.optional()
			.describe('The Id of the parent record to retrieve Tasks for.'),
		pinned: z.boolean().optional().describe('The pinned status to filter on.'),
		recent: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Tasks that have been modified in the last recent minutes.'),
		sort_by: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Comma separated sort options. Each option is an attribute with an optional direction e.g. "FirstName asc". Default direction of ascending if not provided',
			),
		when: instant
			.optional()
			.describe('The date and time when Tasks are due or scheduled for.'),
		when_after: instant
			.optional()
			.describe('Tasks whose own activity date is after this date.'),
		when_before: instant
			.optional()
			.describe('Tasks whose own activity date is before this date.'),
		fields: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Names of the fields to return. Left out, all of them come back.',
			),
		total_count: z
			.boolean()
			.optional()
			.describe('Count all matching records too, in Metadata.TotalRecords.'),
		filter_operator: z
			.enum(['and', 'or'])
			.optional()
			.describe(
				'The logical operator to use when combining filters. Supported values are: and, or. Only one value may be specified; the default value is and if not specified.',
			),
	}),
	'tasks.create': z.strictObject({
		Display: z
			.string()
			.min(1)
			.describe(
				'Free-form plaintext information about a task such as notes, reminders, or outcome of a task.',
			),
		ExternalPrimaryKey: z
			.string()
			.nullable()
			.optional()
			.describe(
				'The external Id of a record. Not guaranteed to be globally unique.',
			),
		Owners: z
			.array(ownerInput)
			.nullable()
			.optional()
			.describe(
				'The people who own the record, one as the primary owner. This decides who owns the record.',
			),
		ParentId: lookupAnyInput.describe(
			'The parent record a task is associated with.',
		),
		RegardingId: lookupInput
			.nullable()
			.optional()
			.describe('The job a task is regarding.'),
		When: instant.describe('For a scheduled task, when it occurs in UTC time.'),
	}),
	'tasks.get': z.strictObject({
		id: segment.describe('The GUID of the record to retrieve.'),
		fields: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Names of the fields to return. Left out, all of them come back.',
			),
		total_count: z
			.boolean()
			.optional()
			.describe('Count all matching records too, in Metadata.TotalRecords.'),
		filter_operator: z
			.enum(['and', 'or'])
			.optional()
			.describe(
				'The logical operator to use when combining filters. Supported values are: and, or. Only one value may be specified; the default value is and if not specified.',
			),
	}),
	'tasks.update': z
		.strictObject({
			id: segment.describe('The Id of the Task to update.'),
			Display: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Free-form plaintext information about a task such as notes, reminders, or outcome of a task.',
				),
			ExternalPrimaryKey: z
				.string()
				.nullable()
				.optional()
				.describe(
					'The external Id of a record. Not guaranteed to be globally unique.',
				),
			Owners: z
				.array(ownerInput)
				.nullable()
				.optional()
				.describe(
					'The people who own the record, one as the primary owner. This decides who owns the record.',
				),
			RegardingId: lookupInput
				.nullable()
				.optional()
				.describe('The job a task is regarding.'),
			When: instant
				.nullable()
				.optional()
				.describe('For a scheduled task, when it occurs in UTC time.'),
		})
		.refine(
			(value) => Object.keys(value).length > 1,
			'Give at least one value to change',
		),
	'tasks.delete': z.strictObject({
		id: segment.describe('The GUID to delete.'),
	}),
	'account.getOrganization': z.strictObject({}),
	'users.list': z.strictObject({
		emails: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('List of comma-separated email addresses to filter on.'),
		ids: z
			.array(id)
			.min(1)
			.optional()
			.describe('List of comma-separated Ids to filter on.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records per page, at most 200. Default: 100.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Number of records to offset the retrieve by. It is highly recommended to set sort_by if setting this.',
			),
		phone_numbers: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('List of comma-separated phone numbers to filter on.'),
		sort_by: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Comma separated sort options. Each option is an attribute with an optional direction (e.g., "FirstName asc"). Default direction of ascending if not provided.',
			),
		states: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'List of comma-separated states to filter on. Possible values are: Active: An active that can log in. Disabled: A disabled User that cannot log in.',
			),
		fields: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Names of the fields to return. Left out, all of them come back.',
			),
		total_count: z
			.boolean()
			.optional()
			.describe('Count all matching records too, in Metadata.TotalRecords.'),
		filter_operator: z
			.enum(['and', 'or'])
			.optional()
			.describe(
				'The logical operator to use when combining filters. Supported values are: and, or. Only one value may be specified; the default value is and if not specified.',
			),
	}),
	'users.get': z.strictObject({
		id: segment.describe('The Id of the record to retrieve.'),
		fields: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Names of the fields to return. Left out, all of them come back.',
			),
		total_count: z
			.boolean()
			.optional()
			.describe('Count all matching records too, in Metadata.TotalRecords.'),
		filter_operator: z
			.enum(['and', 'or'])
			.optional()
			.describe(
				'The logical operator to use when combining filters. Supported values are: and, or. Only one value may be specified; the default value is and if not specified.',
			),
	}),
	'account.get': z.strictObject({}),
	'webhooks.list': z.strictObject({
		userId: id.optional(),
		fields: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Names of the fields to return. Left out, all of them come back.',
			),
		total_count: z
			.boolean()
			.optional()
			.describe('Count all matching records too, in Metadata.TotalRecords.'),
		filter_operator: z
			.enum(['and', 'or'])
			.optional()
			.describe(
				'The logical operator to use when combining filters. Supported values are: and, or. Only one value may be specified; the default value is and if not specified.',
			),
	}),
	'webhooks.create': z.strictObject({
		entityName: z
			.string()
			.describe('Companies Contacts Jobs Placements WorkflowItems'),
		eventName: z
			.string()
			.optional()
			.describe(
				'Optional, except for WorkflowItems, which requires one. Narrows the webhook to one named event of the entity and operation. Omit it to fire on every matching operation. Jobs.Published - Jobs, Update Jobs.Unpublished - Jobs, Update WorkflowItems.ContactStageChanged - WorkflowItems, Update WorkflowItems.JobStageChanged - WorkflowItems, Update',
			),
		name: z
			.string()
			.describe('The name of your Webhook for easy identification.'),
		operationName: z.string().describe('Create Update Delete'),
		status: z.number().int().describe('1 - Activated 0 - Deactivated'),
		url: z.string(),
	}),
	'webhooks.get': z.strictObject({
		id: segment.describe('The Id of the record to retrieve.'),
		fields: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Names of the fields to return. Left out, all of them come back.',
			),
		total_count: z
			.boolean()
			.optional()
			.describe('Count all matching records too, in Metadata.TotalRecords.'),
		filter_operator: z
			.enum(['and', 'or'])
			.optional()
			.describe(
				'The logical operator to use when combining filters. Supported values are: and, or. Only one value may be specified; the default value is and if not specified.',
			),
	}),
	'webhooks.delete': z.strictObject({
		id: segment.describe('The Id of the record to delete.'),
	}),
	'webhooks.listDefinitions': z.strictObject({}),
	'academicHonors.list': z.strictObject({
		ids: z
			.array(id)
			.min(1)
			.optional()
			.describe('The Ids of Academic Honors to retrieve.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records per page, at most 200. Default: 100.'),
		modified_after: instant
			.optional()
			.describe('Academic Honors that have been modified after this date.'),
		modified_before: instant
			.optional()
			.describe('Academic Honors that have been modified before this date.'),
		names: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('Filter the results by the following Academic Honors names.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Number of records to offset the retrieve by. Highly recommended to set a sort_by if setting this',
			),
		recent: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Academic Honors that have been modified in the last recent minutes',
			),
		sort_by: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Comma separated sort options. Each option is an attribute with an optional direction e.g. "CreatedOn asc". Default direction of ascending if not provided',
			),
		fields: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Names of the fields to return. Left out, all of them come back.',
			),
		total_count: z
			.boolean()
			.optional()
			.describe('Count all matching records too, in Metadata.TotalRecords.'),
		filter_operator: z
			.enum(['and', 'or'])
			.optional()
			.describe(
				'The logical operator to use when combining filters. Supported values are: and, or. Only one value may be specified; the default value is and if not specified.',
			),
	}),
	'academicHonors.create': z.strictObject({
		Name: z
			.string()
			.nullable()
			.optional()
			.describe('The name of the academic honor.'),
	}),
	'accreditations.list': z.strictObject({
		ids: z
			.array(id)
			.min(1)
			.optional()
			.describe('The Ids of Accreditations to retrieve.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records per page, at most 200. Default: 100.'),
		modified_after: instant
			.optional()
			.describe('Accreditations that have been modified after this date.'),
		modified_before: instant
			.optional()
			.describe('Accreditations that have been modified before this date.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Number of records to offset the retrieve by. Highly recommended to set a sort_by if setting this.',
			),
		recent: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Accreditations that have been modified in the last recent minutes.',
			),
		sort_by: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Comma separated sort options. Each option is an attribute with an optional direction e.g. "CreatedOn asc". Default direction of ascending if not provided.',
			),
		values: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('Filter the results by the following Accreditation values.'),
		fields: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Names of the fields to return. Left out, all of them come back.',
			),
		total_count: z
			.boolean()
			.optional()
			.describe('Count all matching records too, in Metadata.TotalRecords.'),
		filter_operator: z
			.enum(['and', 'or'])
			.optional()
			.describe(
				'The logical operator to use when combining filters. Supported values are: and, or. Only one value may be specified; the default value is and if not specified.',
			),
	}),
	'accreditations.create': z.strictObject({
		Value: z
			.string()
			.nullable()
			.optional()
			.describe('The name of the accreditation.'),
	}),
	'accreditingInstitutions.list': z.strictObject({
		ids: z
			.array(id)
			.min(1)
			.optional()
			.describe('The Ids of Accrediting Institutions to retrieve.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records per page, at most 200. Default: 100.'),
		modified_after: instant
			.optional()
			.describe(
				'Accrediting Institutions that have been modified after this date.',
			),
		modified_before: instant
			.optional()
			.describe(
				'Accrediting Institutions that have been modified before this date.',
			),
		names: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Filter the results by the following Accrediting Institution names.',
			),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Number of records to offset the retrieve by. Highly recommended to set a sort_by if setting this.',
			),
		recent: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Accrediting Institutions that have been modified in the last recent minutes.',
			),
		sort_by: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Comma separated sort options. Each option is an attribute with an optional direction e.g. "CreatedOn asc". Default direction of ascending if not provided.',
			),
		fields: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Names of the fields to return. Left out, all of them come back.',
			),
		total_count: z
			.boolean()
			.optional()
			.describe('Count all matching records too, in Metadata.TotalRecords.'),
		filter_operator: z
			.enum(['and', 'or'])
			.optional()
			.describe(
				'The logical operator to use when combining filters. Supported values are: and, or. Only one value may be specified; the default value is and if not specified.',
			),
	}),
	'accreditingInstitutions.create': z.strictObject({
		Name: z
			.string()
			.nullable()
			.optional()
			.describe('The name of the accrediting institution.'),
	}),
	'companies.list': z.strictObject({
		created_after: instant
			.optional()
			.describe('Companies created after this date.'),
		created_before: instant
			.optional()
			.describe('Companies created before this date.'),
		departments: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('List of comma-separated departments to filter on.'),
		emails: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('List of comma-separated email addresses to filter on.'),
		external_primary_keys: z
			.array(z.string().min(1))
			.min(1)
			.optional()
			.describe('External Primary Keys of Companies to filter on.'),
		ids: z
			.array(id)
			.min(1)
			.optional()
			.describe('The Ids of Companies to retrieve.'),
		last_activity_or_modified_after: instant
			.optional()
			.describe(
				'Companies that have been modified or had activity after this date. Only one "after" date filter may be provided.',
			),
		last_activity_or_modified_before: instant
			.optional()
			.describe(
				'Companies that have been modified or had activity before this date. Only one "before" date filter may be provided.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records per page, at most 200. Default: 100.'),
		modified_after: instant
			.optional()
			.describe(
				'Companies that have been modified after this date. Only one "after" date filter may be provided.',
			),
		modified_before: instant
			.optional()
			.describe(
				'Companies that have been modified before this date. Only one "before" date filter may be provided.',
			),
		names: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('List of comma-separated Company names to filter on.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Number of records to offset the retrieve by. Highly recommended to set a sort_by if setting this',
			),
		owner_ids: z
			.array(id)
			.min(1)
			.optional()
			.describe('List of comma-separated owner (user) Ids to filter on.'),
		parent_ids: z
			.array(id)
			.min(1)
			.optional()
			.describe('List of comma-separated parent comapny Ids to filter on.'),
		phone_numbers: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('List of comma-separated phone numbers to filter on.'),
		recent: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Companies that have been modified in the last recent minutes.',
			),
		record_types: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'List of comma-separated record types to filter on. Possible values are: none: No type customer: Customer potential: Potential Customer department: Department',
			),
		sort_by: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Comma separated sort options. Each option is an attribute with an optional direction e.g. "FirstName asc". Default direction of ascending if not provided',
			),
		statuses: z
			.array(z.number().int())
			.min(1)
			.optional()
			.describe('List of comma-separated status Ids to filter on.'),
		tag_ids: z
			.array(id)
			.min(1)
			.optional()
			.describe('List of comma-separated tag Ids to filter on.'),
		tag_names: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('List of comma-separated tag names to filter on.'),
		fields: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Names of the fields to return. Left out, all of them come back.',
			),
		total_count: z
			.boolean()
			.optional()
			.describe('Count all matching records too, in Metadata.TotalRecords.'),
		filter_operator: z
			.enum(['and', 'or'])
			.optional()
			.describe(
				'The logical operator to use when combining filters. Supported values are: and, or. Only one value may be specified; the default value is and if not specified.',
			),
	}),
	'companies.create': z.strictObject({
		CustomFields: map
			.nullable()
			.optional()
			.describe('A property bag for custom fields, keyed by logical name.'),
		Department: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Name or description of the department or division of the company.',
			),
		Description: z
			.string()
			.nullable()
			.optional()
			.describe(
				'A full description of the Company. (This field allows formatted text)',
			),
		Domain: z
			.string()
			.nullable()
			.optional()
			.describe('Stores the canonical domain name for the company'),
		EBITDA: z
			.number()
			.nullable()
			.optional()
			.describe(
				'Earnings Before Interest, Taxes, Depreciation and Amortization',
			),
		EstimatedRevenue: z
			.number()
			.nullable()
			.optional()
			.describe('Estimated Revenue'),
		ExternalPrimaryKey: z
			.string()
			.nullable()
			.optional()
			.describe(
				'The external Id of a record. Not guaranteed to be globally unique.',
			),
		Name: z.string().nullable().optional().describe('The name of the Company.'),
		RecordType: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe(
				'Allows categorizing a Company with values such as "Customer".',
			),
		Revenue: z
			.number()
			.nullable()
			.optional()
			.describe('Revenue from this Company.'),
		AccountSourceId: lookupAnyInput
			.nullable()
			.optional()
			.describe(
				'Tracks the original source of a Company. i.e., who or what referred the Company to you.',
			),
		AdditionalContacts_Billing: createRelatedContactsInput
			.nullable()
			.optional()
			.describe('Contacts related to the Company (e.g., Billing Contact)'),
		AdditionalContacts_OtherContact: createRelatedContactsInput
			.nullable()
			.optional()
			.describe('Contacts related to the Company (e.g., Billing Contact)'),
		Addresses_Business: createAddressesInput
			.nullable()
			.optional()
			.describe(
				'Collection of physical addresses for this Company (e.g., Business address, Headquarters)',
			),
		Addresses_Headquarters: createAddressesInput
			.nullable()
			.optional()
			.describe(
				'Collection of physical addresses for this Company (e.g., Business address, Headquarters)',
			),
		Addresses_Other: createAddressesInput
			.nullable()
			.optional()
			.describe(
				'Collection of physical addresses for this Company (e.g., Business address, Headquarters)',
			),
		EmailAddresses_Other: createEmailAddressesInput
			.nullable()
			.optional()
			.describe(
				'Collection of email addresses for this Company (Sales, Support, etc.)',
			),
		EmailAddresses_Sales: createEmailAddressesInput
			.nullable()
			.optional()
			.describe(
				'Collection of email addresses for this Company (Sales, Support, etc.)',
			),
		EmailAddresses_Support: createEmailAddressesInput
			.nullable()
			.optional()
			.describe(
				'Collection of email addresses for this Company (Sales, Support, etc.)',
			),
		IconAttachmentId: lookupInput
			.nullable()
			.optional()
			.describe('The Artifact shown as the icon for the Company.'),
		Owners: z
			.array(ownerInput)
			.nullable()
			.optional()
			.describe(
				'The people who own the record, one as the primary owner. This decides who owns the record.',
			),
		ParentAccountId: lookupInput
			.nullable()
			.optional()
			.describe('The parent Company, such as in the case of a subsidiary.'),
		PhoneNumbers_Fax: createPhoneNumbersInput
			.nullable()
			.optional()
			.describe(
				'Collection of phone numbers for this Company (e.g., Main, Sales, Support)',
			),
		PhoneNumbers_Main: createPhoneNumbersInput
			.nullable()
			.optional()
			.describe(
				'Collection of phone numbers for this Company (e.g., Main, Sales, Support)',
			),
		PhoneNumbers_Other: createPhoneNumbersInput
			.nullable()
			.optional()
			.describe(
				'Collection of phone numbers for this Company (e.g., Main, Sales, Support)',
			),
		PhoneNumbers_Sales: createPhoneNumbersInput
			.nullable()
			.optional()
			.describe(
				'Collection of phone numbers for this Company (e.g., Main, Sales, Support)',
			),
		PhoneNumbers_Skype: createPhoneNumbersInput
			.nullable()
			.optional()
			.describe(
				'Collection of phone numbers for this Company (e.g., Main, Sales, Support)',
			),
		PhoneNumbers_Support: createPhoneNumbersInput
			.nullable()
			.optional()
			.describe(
				'Collection of phone numbers for this Company (e.g., Main, Sales, Support)',
			),
		Tags: z
			.record(z.string(), z.array(lookupInput))
			.nullable()
			.optional()
			.describe('The tags for the Company.'),
		Websites_Blog: createUrlsInput
			.nullable()
			.optional()
			.describe(
				'Collection of website addresses or URLs (Company website, blog, Facebook page, etc)',
			),
		Websites_Business: createUrlsInput
			.nullable()
			.optional()
			.describe(
				'Collection of website addresses or URLs (Company website, blog, Facebook page, etc)',
			),
		Websites_CareerPage: createUrlsInput
			.nullable()
			.optional()
			.describe(
				'Collection of website addresses or URLs (Company website, blog, Facebook page, etc)',
			),
		Websites_Facebook: createUrlsInput
			.nullable()
			.optional()
			.describe(
				'Collection of website addresses or URLs (Company website, blog, Facebook page, etc)',
			),
		Websites_Leadership_People: createUrlsInput
			.nullable()
			.optional()
			.describe(
				'Collection of website addresses or URLs (Company website, blog, Facebook page, etc)',
			),
		Websites_LinkedIn: createUrlsInput
			.nullable()
			.optional()
			.describe(
				'Collection of website addresses or URLs (Company website, blog, Facebook page, etc)',
			),
		Websites_Other: createUrlsInput
			.nullable()
			.optional()
			.describe(
				'Collection of website addresses or URLs (Company website, blog, Facebook page, etc)',
			),
		Websites_Other_Alternate: createUrlsInput
			.nullable()
			.optional()
			.describe(
				'Collection of website addresses or URLs (Company website, blog, Facebook page, etc)',
			),
		Websites_Twitter: createUrlsInput
			.nullable()
			.optional()
			.describe(
				'Collection of website addresses or URLs (Company website, blog, Facebook page, etc)',
			),
	}),
	'companies.listContacts': z.strictObject({
		companyId: segment.describe(
			'The ID of the Company whose contacts to retrieve.',
		),
		include_former: z
			.boolean()
			.optional()
			.describe(
				'If true, contacts who previously (but no longer) worked at the Company are included. Defaults to false, which returns only contacts currently working there.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records per page, at most 200. Default: 100.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Number of records to offset the retrieve by. It is highly recommended to set sort_by if setting this.',
			),
		owner_ids: z
			.array(id)
			.min(1)
			.optional()
			.describe('List of Crelate User Ids to filter Contacts by owner.'),
		record_types: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'List of comma-separated record types to filter on. Possible values are: candidate: Candidate sales: Sales/Client Contact lead: Lead Contact employee: Employee time_approver: Time Approver',
			),
		sort_by: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Comma separated sort options. Each option is an attribute with an optional direction (e.g., "FirstName asc"). Default direction of ascending if not provided.',
			),
		statuses: z
			.array(z.number().int())
			.min(1)
			.optional()
			.describe('List of comma-separated record status values to filter on.'),
		tag_ids: z
			.array(id)
			.min(1)
			.optional()
			.describe('List of comma-separated tag Ids to filter on.'),
		fields: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Names of the fields to return. Left out, all of them come back.',
			),
		total_count: z
			.boolean()
			.optional()
			.describe('Count all matching records too, in Metadata.TotalRecords.'),
		filter_operator: z
			.enum(['and', 'or'])
			.optional()
			.describe(
				'The logical operator to use when combining filters. Supported values are: and, or. Only one value may be specified; the default value is and if not specified.',
			),
	}),
	'companies.get': z.strictObject({
		id: segment.describe('The Id of the record to retrieve.'),
		fields: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Names of the fields to return. Left out, all of them come back.',
			),
		total_count: z
			.boolean()
			.optional()
			.describe('Count all matching records too, in Metadata.TotalRecords.'),
		filter_operator: z
			.enum(['and', 'or'])
			.optional()
			.describe(
				'The logical operator to use when combining filters. Supported values are: and, or. Only one value may be specified; the default value is and if not specified.',
			),
	}),
	'companies.update': z
		.strictObject({
			id: segment.describe('The Id of the record to update.'),
			CustomFields: map
				.nullable()
				.optional()
				.describe('A property bag for custom fields, keyed by logical name.'),
			Department: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Name or description of the department or division of the company.',
				),
			Description: z
				.string()
				.nullable()
				.optional()
				.describe(
					'A full description of the Company. (This field allows formatted text)',
				),
			Domain: z
				.string()
				.nullable()
				.optional()
				.describe('Stores the canonical domain name for the company'),
			EBITDA: z
				.number()
				.nullable()
				.optional()
				.describe(
					'Earnings Before Interest, Taxes, Depreciation and Amortization',
				),
			EstimatedRevenue: z
				.number()
				.nullable()
				.optional()
				.describe('Estimated Revenue'),
			ExternalPrimaryKey: z
				.string()
				.nullable()
				.optional()
				.describe(
					'The external Id of a record. Not guaranteed to be globally unique.',
				),
			Name: z
				.string()
				.nullable()
				.optional()
				.describe('The name of the Company.'),
			RecordType: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe(
					'Allows categorizing a Company with values such as "Customer".',
				),
			Revenue: z
				.number()
				.nullable()
				.optional()
				.describe('Revenue from this Company.'),
			AccountSourceId: lookupAnyInput
				.nullable()
				.optional()
				.describe(
					'Tracks the original source of a Company. i.e., who or what referred the Company to you.',
				),
			AdditionalContacts_Billing: updateRelatedContactsInput
				.nullable()
				.optional()
				.describe('Contacts related to the Company (e.g., Billing Contact)'),
			AdditionalContacts_OtherContact: updateRelatedContactsInput
				.nullable()
				.optional()
				.describe('Contacts related to the Company (e.g., Billing Contact)'),
			Addresses_Business: updateAddressesInput
				.nullable()
				.optional()
				.describe(
					'Collection of physical addresses for this Company (e.g., Business address, Headquarters)',
				),
			Addresses_Headquarters: updateAddressesInput
				.nullable()
				.optional()
				.describe(
					'Collection of physical addresses for this Company (e.g., Business address, Headquarters)',
				),
			Addresses_Other: updateAddressesInput
				.nullable()
				.optional()
				.describe(
					'Collection of physical addresses for this Company (e.g., Business address, Headquarters)',
				),
			EmailAddresses_Other: updateEmailAddressesInput
				.nullable()
				.optional()
				.describe(
					'Collection of email addresses for this Company (Sales, Support, etc.)',
				),
			EmailAddresses_Sales: updateEmailAddressesInput
				.nullable()
				.optional()
				.describe(
					'Collection of email addresses for this Company (Sales, Support, etc.)',
				),
			EmailAddresses_Support: updateEmailAddressesInput
				.nullable()
				.optional()
				.describe(
					'Collection of email addresses for this Company (Sales, Support, etc.)',
				),
			IconAttachmentId: lookupInput
				.nullable()
				.optional()
				.describe('The Artifact shown as the icon for the Company.'),
			Owners: z
				.array(ownerInput)
				.nullable()
				.optional()
				.describe(
					'The people who own the record, one as the primary owner. This decides who owns the record.',
				),
			ParentAccountId: lookupInput
				.nullable()
				.optional()
				.describe('The parent Company, such as in the case of a subsidiary.'),
			PhoneNumbers_Fax: updatePhoneNumbersInput
				.nullable()
				.optional()
				.describe(
					'Collection of phone numbers for this Company (e.g., Main, Sales, Support)',
				),
			PhoneNumbers_Main: updatePhoneNumbersInput
				.nullable()
				.optional()
				.describe(
					'Collection of phone numbers for this Company (e.g., Main, Sales, Support)',
				),
			PhoneNumbers_Other: updatePhoneNumbersInput
				.nullable()
				.optional()
				.describe(
					'Collection of phone numbers for this Company (e.g., Main, Sales, Support)',
				),
			PhoneNumbers_Sales: updatePhoneNumbersInput
				.nullable()
				.optional()
				.describe(
					'Collection of phone numbers for this Company (e.g., Main, Sales, Support)',
				),
			PhoneNumbers_Skype: updatePhoneNumbersInput
				.nullable()
				.optional()
				.describe(
					'Collection of phone numbers for this Company (e.g., Main, Sales, Support)',
				),
			PhoneNumbers_Support: updatePhoneNumbersInput
				.nullable()
				.optional()
				.describe(
					'Collection of phone numbers for this Company (e.g., Main, Sales, Support)',
				),
			Websites_Blog: updateUrlsInput
				.nullable()
				.optional()
				.describe(
					'Collection of website addresses or URLs (Company website, blog, Facebook page, etc)',
				),
			Websites_Business: updateUrlsInput
				.nullable()
				.optional()
				.describe(
					'Collection of website addresses or URLs (Company website, blog, Facebook page, etc)',
				),
			Websites_CareerPage: updateUrlsInput
				.nullable()
				.optional()
				.describe(
					'Collection of website addresses or URLs (Company website, blog, Facebook page, etc)',
				),
			Websites_Facebook: updateUrlsInput
				.nullable()
				.optional()
				.describe(
					'Collection of website addresses or URLs (Company website, blog, Facebook page, etc)',
				),
			Websites_Leadership_People: updateUrlsInput
				.nullable()
				.optional()
				.describe(
					'Collection of website addresses or URLs (Company website, blog, Facebook page, etc)',
				),
			Websites_LinkedIn: updateUrlsInput
				.nullable()
				.optional()
				.describe(
					'Collection of website addresses or URLs (Company website, blog, Facebook page, etc)',
				),
			Websites_Other: updateUrlsInput
				.nullable()
				.optional()
				.describe(
					'Collection of website addresses or URLs (Company website, blog, Facebook page, etc)',
				),
			Websites_Other_Alternate: updateUrlsInput
				.nullable()
				.optional()
				.describe(
					'Collection of website addresses or URLs (Company website, blog, Facebook page, etc)',
				),
			Websites_Twitter: updateUrlsInput
				.nullable()
				.optional()
				.describe(
					'Collection of website addresses or URLs (Company website, blog, Facebook page, etc)',
				),
		})
		.refine(
			(value) => Object.keys(value).length > 1,
			'Give at least one value to change',
		),
	'companies.replaceTags': z.strictObject({
		id: segment.describe('The Id of the record to update.'),
		Tags: z
			.record(z.string(), z.array(lookupInput))
			.describe('The tags for the Company.'),
	}),
	'companies.delete': z.strictObject({
		id: segment.describe('The Id of the record to delete.'),
	}),
	'companies.createMany': z.strictObject({
		entities: z
			.array(createCompaniesInput)
			.min(1)
			.max(50)
			.describe('The records to create. Up to 50 may be provided.'),
	}),
	'companies.updateMany': z.strictObject({
		entities: z
			.array(updateCompaniesInput)
			.min(1)
			.max(50)
			.describe('The records to update. Up to 50 may be provided.'),
	}),
	'companies.deleteMany': z.strictObject({
		ids: z
			.array(id)
			.min(1)
			.max(50)
			.describe('The Ids of the records to delete. Up to 50 may be provided.'),
	}),
	'companies.setStatus': z
		.strictObject({
			id: segment.describe('The Id of the record to update.'),
			newStatus: z
				.number()
				.int()
				.optional()
				.describe(
					'The new record status value to set. One of newStatus or newStatusName must be provided.',
				),
			newStatusName: z
				.string()
				.optional()
				.describe(
					'The new record status name to set the value to. One of newStatus or newStatusName must be provided.',
				),
			statusReason: z
				.string()
				.optional()
				.describe('An optional reason or explanation for the status change.'),
		})
		.refine(
			({ newStatus, newStatusName }) =>
				(newStatus === undefined) !== (newStatusName === undefined),
			'Give newStatus or newStatusName',
		),
	'companies.setStatusMany': z
		.strictObject({
			ids: z
				.array(id)
				.min(1)
				.max(50)
				.describe('The Id(s) of the record(s) to update.'),
			newStatus: z
				.number()
				.int()
				.optional()
				.describe(
					'The new record status value to set. One of newStatus or newStatusName must be provided.',
				),
			newStatusName: z
				.string()
				.optional()
				.describe(
					'The new record status name to set the value to. One of newStatus or newStatusName must be provided.',
				),
			statusReason: z
				.string()
				.optional()
				.describe('An optional reason or explanation for the status change.'),
		})
		.refine(
			({ newStatus, newStatusName }) =>
				(newStatus === undefined) !== (newStatusName === undefined),
			'Give newStatus or newStatusName',
		),
	'companies.getFields': z.strictObject({}),
	'companies.listInList': z.strictObject({
		listId: segment.describe('ID of the static list.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records per page, at most 200. Default: 100.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Number of records to offset the retrieve by. It is highly recommended to set sort_by if setting this.',
			),
		sort_by: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Comma separated sort options. Each option is an attribute with an optional direction (e.g., "Name asc"). Default direction of ascending if not provided.',
			),
		fields: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Names of the fields to return. Left out, all of them come back.',
			),
		total_count: z
			.boolean()
			.optional()
			.describe('Count all matching records too, in Metadata.TotalRecords.'),
		filter_operator: z
			.enum(['and', 'or'])
			.optional()
			.describe(
				'The logical operator to use when combining filters. Supported values are: and, or. Only one value may be specified; the default value is and if not specified.',
			),
	}),
	'companies.search': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records per page, at most 200. Default: 100.'),
		query: z
			.string()
			.describe('The keyword query to search against Companies with.'),
		skip: z
			.number()
			.int()
			.min(0)
			.max(9800)
			.optional()
			.describe(
				'The number of results to skip before returning, for paging with limit. Defaults to 0, maximum 9,800.',
			),
	}),
	'companySources.list': z.strictObject({
		ids: z
			.array(id)
			.min(1)
			.optional()
			.describe('The Ids of Company Sources to retrieve.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records per page, at most 200. Default: 100.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Number of records to offset the retrieve by. It is highly recommended to set sort_by if setting this.',
			),
		sort_by: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Comma separated sort options. Each option is an attribute with an optional direction (e.g., "FirstName asc"). Default direction of ascending if not provided.',
			),
		fields: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Names of the fields to return. Left out, all of them come back.',
			),
		total_count: z
			.boolean()
			.optional()
			.describe('Count all matching records too, in Metadata.TotalRecords.'),
		filter_operator: z
			.enum(['and', 'or'])
			.optional()
			.describe(
				'The logical operator to use when combining filters. Supported values are: and, or. Only one value may be specified; the default value is and if not specified.',
			),
	}),
	'contactSources.list': z.strictObject({
		external_primary_keys: z
			.array(z.string().min(1))
			.min(1)
			.optional()
			.describe('External Primary Keys of Contact Sources to filter on.'),
		ids: z
			.array(id)
			.min(1)
			.optional()
			.describe('The Ids of Contact Sources to retrieve.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records per page, at most 200. Default: 100.'),
		modified_after: instant
			.optional()
			.describe('Contact Sources that have been modified after this date.'),
		modified_before: instant
			.optional()
			.describe('Contact Sources that have been modified before this date.'),
		names: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('List of comma-separated Contact Source names to filter on.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Number of records to offset the retrieve by. Highly recommended to set a sort_by if setting this',
			),
		recent: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Contact Sources that have been modified in the last recent minutes.',
			),
		sort_by: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Comma separated sort options. Each option is an attribute with an optional direction e.g. "FirstName asc". Default direction of ascending if not provided',
			),
		fields: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Names of the fields to return. Left out, all of them come back.',
			),
		total_count: z
			.boolean()
			.optional()
			.describe('Count all matching records too, in Metadata.TotalRecords.'),
		filter_operator: z
			.enum(['and', 'or'])
			.optional()
			.describe(
				'The logical operator to use when combining filters. Supported values are: and, or. Only one value may be specified; the default value is and if not specified.',
			),
	}),
	'contactSources.create': z.strictObject({
		ExternalPrimaryKey: z
			.string()
			.nullable()
			.optional()
			.describe(
				'The external Id of a record. Not guaranteed to be globally unique.',
			),
		Name: z
			.string()
			.nullable()
			.optional()
			.describe('The name of the Contact Source.'),
	}),
	'contactSources.get': z.strictObject({
		id: segment.describe('The Id of the record to retrieve.'),
		fields: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Names of the fields to return. Left out, all of them come back.',
			),
		total_count: z
			.boolean()
			.optional()
			.describe('Count all matching records too, in Metadata.TotalRecords.'),
		filter_operator: z
			.enum(['and', 'or'])
			.optional()
			.describe(
				'The logical operator to use when combining filters. Supported values are: and, or. Only one value may be specified; the default value is and if not specified.',
			),
	}),
	'contactSources.update': z
		.strictObject({
			id: segment.describe('The Id of the record to update.'),
			ExternalPrimaryKey: z
				.string()
				.nullable()
				.optional()
				.describe(
					'The external Id of a record. Not guaranteed to be globally unique.',
				),
			Name: z
				.string()
				.nullable()
				.optional()
				.describe('The name of the Contact Source.'),
		})
		.refine(
			(value) => Object.keys(value).length > 1,
			'Give at least one value to change',
		),
	'contactSources.delete': z.strictObject({
		id: segment.describe('The Id of the record to delete.'),
	}),
	'contacts.list': z.strictObject({
		cities: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'List of comma-separated cities to filter on. Matches exactly, ignoring case.',
			),
		created_after: instant
			.optional()
			.describe('Contacts created after this date.'),
		created_before: instant
			.optional()
			.describe('Contacts created before this date.'),
		emails: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('List of comma-separated email addresses to filter on.'),
		external_primary_keys: z
			.array(z.string().min(1))
			.min(1)
			.optional()
			.describe('External Primary Keys of Contacts to filter on.'),
		ids: z
			.array(id)
			.min(1)
			.optional()
			.describe('The Ids of Contacts to retrieve.'),
		job_ids: z
			.array(id)
			.min(1)
			.optional()
			.describe('List of comma-separated job Ids to filter on.'),
		last_activity_or_modified_after: instant
			.optional()
			.describe(
				'Contacts that have been modified or had activity after this date. Only one "after" date filter may be provided.',
			),
		last_activity_or_modified_before: instant
			.optional()
			.describe(
				'Contacts that have been modified or had activity before this date. Only one "before" date filter may be provided.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records per page, at most 200. Default: 100.'),
		modified_after: instant
			.optional()
			.describe(
				'Contacts that have been modified after this date. Only one "after" date filter may be provided.',
			),
		modified_before: instant
			.optional()
			.describe(
				'Contacts that have been modified before this date. Only one "before" date filter may be provided.',
			),
		near: z
			.string()
			.optional()
			.describe(
				'A ZIP or postal code, or a city and state such as "Racine, WI". Matches Contacts with any address within radius of it. A place that cannot be found is rejected.',
			),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Number of records to offset the retrieve by. Highly recommended to set a sort_by if setting this',
			),
		owner_ids: z
			.array(id)
			.min(1)
			.optional()
			.describe('List of comma-separated owner (user) Ids to filter on.'),
		phone_numbers: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('List of comma-separated phone numbers to filter on.'),
		radius: z
			.number()
			.int()
			.min(1)
			.max(800)
			.optional()
			.describe(
				'Radius around near in radius_unit, from 1 to 500 miles or 1 to 800 kilometres. Defaults to 25. Requires near.',
			),
		radius_unit: z
			.string()
			.optional()
			.describe(
				'Unit of radius: "mi" for miles or "km" for kilometres. Defaults to "mi". Requires near.',
			),
		recent: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Contacts that have been modified in the last recent minutes.'),
		record_types: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'List of comma-separated record types to filter on. Possible values are: candidate: Candidate sales: Sales/Client Contact lead: Lead Contact employee: Employee time_approver: Time Approver',
			),
		sort_by: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Comma separated sort options. Each option is an attribute with an optional direction e.g. "FirstName asc". Default direction of ascending if not provided',
			),
		states: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'List of comma-separated states or provinces to filter on, as a two-letter abbreviation or full name. Either form matches addresses saved with the other.',
			),
		statuses: z
			.array(z.number().int())
			.min(1)
			.optional()
			.describe('List of comma-separated status Ids to filter on.'),
		tag_ids: z
			.array(id)
			.min(1)
			.optional()
			.describe('List of comma-separated tag Ids to filter on.'),
		tag_names: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('List of comma-separated tag names to filter on.'),
		zip_codes: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'List of comma-separated ZIP or postal codes to filter on. Matches exactly.',
			),
		fields: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Names of the fields to return. Left out, all of them come back.',
			),
		total_count: z
			.boolean()
			.optional()
			.describe('Count all matching records too, in Metadata.TotalRecords.'),
		filter_operator: z
			.enum(['and', 'or'])
			.optional()
			.describe(
				'The logical operator to use when combining filters. Supported values are: and, or. Only one value may be specified; the default value is and if not specified.',
			),
	}),
	'contacts.create': z.strictObject({
		ContactNumber: z
			.string()
			.nullable()
			.optional()
			.describe('A user-customizable number representing a contact.'),
		CustomFields: map
			.nullable()
			.optional()
			.describe('A property bag for custom fields, keyed by logical name.'),
		Description: z
			.string()
			.nullable()
			.optional()
			.describe(
				'A general description of the Contact. This can include formatted text.',
			),
		DesiredSalaryMax: z
			.number()
			.nullable()
			.optional()
			.describe('Maximum Desired Salary'),
		DesiredSalaryMin: z
			.number()
			.nullable()
			.optional()
			.describe('Minimum Desired Salary'),
		ExternalPrimaryKey: z
			.string()
			.nullable()
			.optional()
			.describe(
				'The external Id of a record. Not guaranteed to be globally unique.',
			),
		FirstName: z
			.string()
			.nullable()
			.optional()
			.describe("The Contact's first name or given name."),
		LastName: z
			.string()
			.nullable()
			.optional()
			.describe("The Contact's last name, surname, or family name."),
		MiddleName: z
			.string()
			.nullable()
			.optional()
			.describe("The Contact's middle name or middle initial"),
		NickName: z
			.string()
			.nullable()
			.optional()
			.describe("The Contact's nick name"),
		RecordType: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe(
				'The type of Contact (Either "Candidate", "Client Contact", or both)',
			),
		Salary: z
			.number()
			.nullable()
			.optional()
			.describe(
				"The Contact's salary. This field can be hidden from non-administrator users in Security Settings.",
			),
		SalaryDetails: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Additional free-form salary details, such as benefits or bonuses.',
			),
		SpokenTo: z.boolean().nullable().optional(),
		Addresses_Business: createAddressesInput
			.nullable()
			.optional()
			.describe('A collection of addresses (Home address, Work Address, etc.)'),
		Addresses_Home: createAddressesInput
			.nullable()
			.optional()
			.describe('A collection of addresses (Home address, Work Address, etc.)'),
		Addresses_Other: createAddressesInput
			.nullable()
			.optional()
			.describe('A collection of addresses (Home address, Work Address, etc.)'),
		ContactSourceId: lookupInput
			.nullable()
			.optional()
			.describe(
				'Tracks the original source of a candidate. i.e., which job board the candidate came from or who referred them',
			),
		CurrentPosition: createWorkHistoryTimelineItemInput
			.nullable()
			.optional()
			.describe(
				"The Contact's current company and job title (and optionally, the start date and end date).",
			),
		Education: createEducationTimelineItemInput
			.nullable()
			.optional()
			.describe(
				"The Contact's education info (School, Degree, Graduation Year, etc.)",
			),
		EmailAddresses_Other: createEmailAddressesInput
			.nullable()
			.optional()
			.describe(
				'A collection of email addresses (Personal Email, Work Email, etc.)',
			),
		EmailAddresses_Other_Alternate: createEmailAddressesInput
			.nullable()
			.optional()
			.describe(
				'A collection of email addresses (Personal Email, Work Email, etc.)',
			),
		EmailAddresses_Personal: createEmailAddressesInput
			.nullable()
			.optional()
			.describe(
				'A collection of email addresses (Personal Email, Work Email, etc.)',
			),
		EmailAddresses_Personal_Other: createEmailAddressesInput
			.nullable()
			.optional()
			.describe(
				'A collection of email addresses (Personal Email, Work Email, etc.)',
			),
		EmailAddresses_Potential: createEmailAddressesInput
			.nullable()
			.optional()
			.describe(
				'A collection of email addresses (Personal Email, Work Email, etc.)',
			),
		EmailAddresses_Work: createEmailAddressesInput
			.nullable()
			.optional()
			.describe(
				'A collection of email addresses (Personal Email, Work Email, etc.)',
			),
		EmailAddresses_Work_Other: createEmailAddressesInput
			.nullable()
			.optional()
			.describe(
				'A collection of email addresses (Personal Email, Work Email, etc.)',
			),
		EthnicityId: lookupInput
			.nullable()
			.optional()
			.describe("The Contact's ethnicity"),
		GenderId: lookupInput
			.nullable()
			.optional()
			.describe("The Contact's gender"),
		IconAttachmentId: lookupInput
			.nullable()
			.optional()
			.describe("The attachment to use as a Contact's profile picture."),
		InstantAddresses_AIM: createInstantAddressesInput
			.nullable()
			.optional()
			.describe(
				"A collection of the contact's social and instant messaging addresses (e.g., Skype, Twitter, Facetime, Google Talk)",
			),
		InstantAddresses_FacebookChat: createInstantAddressesInput
			.nullable()
			.optional()
			.describe(
				"A collection of the contact's social and instant messaging addresses (e.g., Skype, Twitter, Facetime, Google Talk)",
			),
		InstantAddresses_FaceTime: createInstantAddressesInput
			.nullable()
			.optional()
			.describe(
				"A collection of the contact's social and instant messaging addresses (e.g., Skype, Twitter, Facetime, Google Talk)",
			),
		InstantAddresses_GoogleTalk: createInstantAddressesInput
			.nullable()
			.optional()
			.describe(
				"A collection of the contact's social and instant messaging addresses (e.g., Skype, Twitter, Facetime, Google Talk)",
			),
		InstantAddresses_ICQ: createInstantAddressesInput
			.nullable()
			.optional()
			.describe(
				"A collection of the contact's social and instant messaging addresses (e.g., Skype, Twitter, Facetime, Google Talk)",
			),
		InstantAddresses_Other: createInstantAddressesInput
			.nullable()
			.optional()
			.describe(
				"A collection of the contact's social and instant messaging addresses (e.g., Skype, Twitter, Facetime, Google Talk)",
			),
		InstantAddresses_Skype: createInstantAddressesInput
			.nullable()
			.optional()
			.describe(
				"A collection of the contact's social and instant messaging addresses (e.g., Skype, Twitter, Facetime, Google Talk)",
			),
		InstantAddresses_Twitter: createInstantAddressesInput
			.nullable()
			.optional()
			.describe(
				"A collection of the contact's social and instant messaging addresses (e.g., Skype, Twitter, Facetime, Google Talk)",
			),
		InstantAddresses_Yahoo_Msg: createInstantAddressesInput
			.nullable()
			.optional()
			.describe(
				"A collection of the contact's social and instant messaging addresses (e.g., Skype, Twitter, Facetime, Google Talk)",
			),
		JobTypeIds: z
			.array(lookupInput)
			.nullable()
			.optional()
			.describe(
				'The type of job this Contact works or is willing to work ("Full time", "Part Time", "Hourly", etc.)',
			),
		KeyDates_Anniversary: createDatesInput
			.nullable()
			.optional()
			.describe(
				'A collection of key dates for this Contact (Birthday, Anniversary, etc.)',
			),
		KeyDates_Birthday: createDatesInput
			.nullable()
			.optional()
			.describe(
				'A collection of key dates for this Contact (Birthday, Anniversary, etc.)',
			),
		KeyDates_Other: createDatesInput
			.nullable()
			.optional()
			.describe(
				'A collection of key dates for this Contact (Birthday, Anniversary, etc.)',
			),
		Owners: z
			.array(ownerInput)
			.nullable()
			.optional()
			.describe(
				'The people who own the record, one as the primary owner. This decides who owns the record.',
			),
		PhoneNumbers_Fax: createPhoneNumbersInput
			.nullable()
			.optional()
			.describe(
				"A collection of the Contact's phone numbers (including Mobile, Work, Home, etc.)",
			),
		PhoneNumbers_Home: createPhoneNumbersInput
			.nullable()
			.optional()
			.describe(
				"A collection of the Contact's phone numbers (including Mobile, Work, Home, etc.)",
			),
		PhoneNumbers_Mobile: createPhoneNumbersInput
			.nullable()
			.optional()
			.describe(
				"A collection of the Contact's phone numbers (including Mobile, Work, Home, etc.)",
			),
		PhoneNumbers_Mobile_Other: createPhoneNumbersInput
			.nullable()
			.optional()
			.describe(
				"A collection of the Contact's phone numbers (including Mobile, Work, Home, etc.)",
			),
		PhoneNumbers_Other: createPhoneNumbersInput
			.nullable()
			.optional()
			.describe(
				"A collection of the Contact's phone numbers (including Mobile, Work, Home, etc.)",
			),
		PhoneNumbers_Other_Alternate: createPhoneNumbersInput
			.nullable()
			.optional()
			.describe(
				"A collection of the Contact's phone numbers (including Mobile, Work, Home, etc.)",
			),
		PhoneNumbers_Potential: createPhoneNumbersInput
			.nullable()
			.optional()
			.describe(
				"A collection of the Contact's phone numbers (including Mobile, Work, Home, etc.)",
			),
		PhoneNumbers_Skype: createPhoneNumbersInput
			.nullable()
			.optional()
			.describe(
				"A collection of the Contact's phone numbers (including Mobile, Work, Home, etc.)",
			),
		PhoneNumbers_Work_Direct: createPhoneNumbersInput
			.nullable()
			.optional()
			.describe(
				"A collection of the Contact's phone numbers (including Mobile, Work, Home, etc.)",
			),
		PhoneNumbers_Work_Main: createPhoneNumbersInput
			.nullable()
			.optional()
			.describe(
				"A collection of the Contact's phone numbers (including Mobile, Work, Home, etc.)",
			),
		PhoneNumbers_Work_Other: createPhoneNumbersInput
			.nullable()
			.optional()
			.describe(
				"A collection of the Contact's phone numbers (including Mobile, Work, Home, etc.)",
			),
		PreferredContactMethodTypeId: lookupInput
			.nullable()
			.optional()
			.describe(
				"The Contact's preferred contact method (Email, Phone, or Text)",
			),
		RelatedContacts_Assistant: createRelatedContactsInput
			.nullable()
			.optional()
			.describe(
				'A collection of other Contacts that are related to the contact (e.g., "Spouse", "Assistant", "Referred By")',
			),
		RelatedContacts_OtherContact: createRelatedContactsInput
			.nullable()
			.optional()
			.describe(
				'A collection of other Contacts that are related to the contact (e.g., "Spouse", "Assistant", "Referred By")',
			),
		RelatedContacts_ReferredBy: createRelatedContactsInput
			.nullable()
			.optional()
			.describe(
				'A collection of other Contacts that are related to the contact (e.g., "Spouse", "Assistant", "Referred By")',
			),
		RelatedContacts_Spouse: createRelatedContactsInput
			.nullable()
			.optional()
			.describe(
				'A collection of other Contacts that are related to the contact (e.g., "Spouse", "Assistant", "Referred By")',
			),
		Salutation: lookupInput
			.nullable()
			.optional()
			.describe(
				'The Contact\'s salutation or name prefix (e.g. "Mr.", "Mrs.", "Dr.")',
			),
		SuffixId: lookupInput
			.nullable()
			.optional()
			.describe('The Contact\'s suffix ("Sr.", "Jr.", etc.)'),
		Tags: z
			.record(z.string(), z.array(lookupInput))
			.nullable()
			.optional()
			.describe('The tags for the Contact.'),
		Websites_Blog: createUrlsInput
			.nullable()
			.optional()
			.describe(
				'A collection of website addresses or URLs (LinkedIn, Facebook, Personal Blog, etc.)',
			),
		Websites_Business: createUrlsInput
			.nullable()
			.optional()
			.describe(
				'A collection of website addresses or URLs (LinkedIn, Facebook, Personal Blog, etc.)',
			),
		Websites_Facebook: createUrlsInput
			.nullable()
			.optional()
			.describe(
				'A collection of website addresses or URLs (LinkedIn, Facebook, Personal Blog, etc.)',
			),
		Websites_GitHub: createUrlsInput
			.nullable()
			.optional()
			.describe(
				'A collection of website addresses or URLs (LinkedIn, Facebook, Personal Blog, etc.)',
			),
		Websites_LinkedIn: createUrlsInput
			.nullable()
			.optional()
			.describe(
				'A collection of website addresses or URLs (LinkedIn, Facebook, Personal Blog, etc.)',
			),
		Websites_Other: createUrlsInput
			.nullable()
			.optional()
			.describe(
				'A collection of website addresses or URLs (LinkedIn, Facebook, Personal Blog, etc.)',
			),
		Websites_Other_Alternate: createUrlsInput
			.nullable()
			.optional()
			.describe(
				'A collection of website addresses or URLs (LinkedIn, Facebook, Personal Blog, etc.)',
			),
		Websites_Personal: createUrlsInput
			.nullable()
			.optional()
			.describe(
				'A collection of website addresses or URLs (LinkedIn, Facebook, Personal Blog, etc.)',
			),
		Websites_Portfolio: createUrlsInput
			.nullable()
			.optional()
			.describe(
				'A collection of website addresses or URLs (LinkedIn, Facebook, Personal Blog, etc.)',
			),
		Websites_Quora: createUrlsInput
			.nullable()
			.optional()
			.describe(
				'A collection of website addresses or URLs (LinkedIn, Facebook, Personal Blog, etc.)',
			),
		Websites_RSSFeed: createUrlsInput
			.nullable()
			.optional()
			.describe(
				'A collection of website addresses or URLs (LinkedIn, Facebook, Personal Blog, etc.)',
			),
	}),
	'contacts.get': z.strictObject({
		id: segment.describe('The Id of the record to retrieve.'),
		fields: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Names of the fields to return. Left out, all of them come back.',
			),
		total_count: z
			.boolean()
			.optional()
			.describe('Count all matching records too, in Metadata.TotalRecords.'),
		filter_operator: z
			.enum(['and', 'or'])
			.optional()
			.describe(
				'The logical operator to use when combining filters. Supported values are: and, or. Only one value may be specified; the default value is and if not specified.',
			),
	}),
	'contacts.update': z
		.strictObject({
			id: segment.describe('The Id of the record to update.'),
			ContactNumber: z
				.string()
				.nullable()
				.optional()
				.describe('A user-customizable number representing a contact.'),
			CustomFields: map
				.nullable()
				.optional()
				.describe('A property bag for custom fields, keyed by logical name.'),
			Description: z
				.string()
				.nullable()
				.optional()
				.describe(
					'A general description of the Contact. This can include formatted text.',
				),
			DesiredSalaryMax: z
				.number()
				.nullable()
				.optional()
				.describe('Maximum Desired Salary'),
			DesiredSalaryMin: z
				.number()
				.nullable()
				.optional()
				.describe('Minimum Desired Salary'),
			ExternalPrimaryKey: z
				.string()
				.nullable()
				.optional()
				.describe(
					'The external Id of a record. Not guaranteed to be globally unique.',
				),
			FirstName: z
				.string()
				.nullable()
				.optional()
				.describe("The Contact's first name or given name."),
			LastName: z
				.string()
				.nullable()
				.optional()
				.describe("The Contact's last name, surname, or family name."),
			MiddleName: z
				.string()
				.nullable()
				.optional()
				.describe("The Contact's middle name or middle initial"),
			NickName: z
				.string()
				.nullable()
				.optional()
				.describe("The Contact's nick name"),
			RecordType: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe(
					'The type of Contact (Either "Candidate", "Client Contact", or both)',
				),
			Salary: z
				.number()
				.nullable()
				.optional()
				.describe(
					"The Contact's salary. This field can be hidden from non-administrator users in Security Settings.",
				),
			SalaryDetails: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Additional free-form salary details, such as benefits or bonuses.',
				),
			SpokenTo: z.boolean().nullable().optional(),
			Addresses_Business: updateAddressesInput
				.nullable()
				.optional()
				.describe(
					'A collection of addresses (Home address, Work Address, etc.)',
				),
			Addresses_Home: updateAddressesInput
				.nullable()
				.optional()
				.describe(
					'A collection of addresses (Home address, Work Address, etc.)',
				),
			Addresses_Other: updateAddressesInput
				.nullable()
				.optional()
				.describe(
					'A collection of addresses (Home address, Work Address, etc.)',
				),
			ContactSourceId: lookupInput
				.nullable()
				.optional()
				.describe(
					'Tracks the original source of a candidate. i.e., which job board the candidate came from or who referred them',
				),
			CurrentPosition: updateWorkHistoryTimelineItemInput
				.nullable()
				.optional()
				.describe(
					"The Contact's current company and job title (and optionally, the start date and end date).",
				),
			Education: updateEducationTimelineItemInput
				.nullable()
				.optional()
				.describe(
					"The Contact's education info (School, Degree, Graduation Year, etc.)",
				),
			EmailAddresses_Other: updateEmailAddressesInput
				.nullable()
				.optional()
				.describe(
					'A collection of email addresses (Personal Email, Work Email, etc.)',
				),
			EmailAddresses_Other_Alternate: updateEmailAddressesInput
				.nullable()
				.optional()
				.describe(
					'A collection of email addresses (Personal Email, Work Email, etc.)',
				),
			EmailAddresses_Personal: updateEmailAddressesInput
				.nullable()
				.optional()
				.describe(
					'A collection of email addresses (Personal Email, Work Email, etc.)',
				),
			EmailAddresses_Personal_Other: updateEmailAddressesInput
				.nullable()
				.optional()
				.describe(
					'A collection of email addresses (Personal Email, Work Email, etc.)',
				),
			EmailAddresses_Potential: updateEmailAddressesInput
				.nullable()
				.optional()
				.describe(
					'A collection of email addresses (Personal Email, Work Email, etc.)',
				),
			EmailAddresses_Work: updateEmailAddressesInput
				.nullable()
				.optional()
				.describe(
					'A collection of email addresses (Personal Email, Work Email, etc.)',
				),
			EmailAddresses_Work_Other: updateEmailAddressesInput
				.nullable()
				.optional()
				.describe(
					'A collection of email addresses (Personal Email, Work Email, etc.)',
				),
			EthnicityId: lookupInput
				.nullable()
				.optional()
				.describe("The Contact's ethnicity"),
			GenderId: lookupInput
				.nullable()
				.optional()
				.describe("The Contact's gender"),
			IconAttachmentId: lookupInput
				.nullable()
				.optional()
				.describe("The attachment to use as a Contact's profile picture."),
			InstantAddresses_AIM: updateInstantAddressesInput
				.nullable()
				.optional()
				.describe(
					"A collection of the contact's social and instant messaging addresses (e.g., Skype, Twitter, Facetime, Google Talk)",
				),
			InstantAddresses_FacebookChat: updateInstantAddressesInput
				.nullable()
				.optional()
				.describe(
					"A collection of the contact's social and instant messaging addresses (e.g., Skype, Twitter, Facetime, Google Talk)",
				),
			InstantAddresses_FaceTime: updateInstantAddressesInput
				.nullable()
				.optional()
				.describe(
					"A collection of the contact's social and instant messaging addresses (e.g., Skype, Twitter, Facetime, Google Talk)",
				),
			InstantAddresses_GoogleTalk: updateInstantAddressesInput
				.nullable()
				.optional()
				.describe(
					"A collection of the contact's social and instant messaging addresses (e.g., Skype, Twitter, Facetime, Google Talk)",
				),
			InstantAddresses_ICQ: updateInstantAddressesInput
				.nullable()
				.optional()
				.describe(
					"A collection of the contact's social and instant messaging addresses (e.g., Skype, Twitter, Facetime, Google Talk)",
				),
			InstantAddresses_Other: updateInstantAddressesInput
				.nullable()
				.optional()
				.describe(
					"A collection of the contact's social and instant messaging addresses (e.g., Skype, Twitter, Facetime, Google Talk)",
				),
			InstantAddresses_Skype: updateInstantAddressesInput
				.nullable()
				.optional()
				.describe(
					"A collection of the contact's social and instant messaging addresses (e.g., Skype, Twitter, Facetime, Google Talk)",
				),
			InstantAddresses_Twitter: updateInstantAddressesInput
				.nullable()
				.optional()
				.describe(
					"A collection of the contact's social and instant messaging addresses (e.g., Skype, Twitter, Facetime, Google Talk)",
				),
			InstantAddresses_Yahoo_Msg: updateInstantAddressesInput
				.nullable()
				.optional()
				.describe(
					"A collection of the contact's social and instant messaging addresses (e.g., Skype, Twitter, Facetime, Google Talk)",
				),
			JobTypeIds: z
				.array(lookupInput)
				.nullable()
				.optional()
				.describe(
					'The type of job this Contact works or is willing to work ("Full time", "Part Time", "Hourly", etc.)',
				),
			KeyDates_Anniversary: updateDatesInput
				.nullable()
				.optional()
				.describe(
					'A collection of key dates for this Contact (Birthday, Anniversary, etc.)',
				),
			KeyDates_Birthday: updateDatesInput
				.nullable()
				.optional()
				.describe(
					'A collection of key dates for this Contact (Birthday, Anniversary, etc.)',
				),
			KeyDates_Other: updateDatesInput
				.nullable()
				.optional()
				.describe(
					'A collection of key dates for this Contact (Birthday, Anniversary, etc.)',
				),
			Owners: z
				.array(ownerInput)
				.nullable()
				.optional()
				.describe(
					'The people who own the record, one as the primary owner. This decides who owns the record.',
				),
			PhoneNumbers_Fax: updatePhoneNumbersInput
				.nullable()
				.optional()
				.describe(
					"A collection of the Contact's phone numbers (including Mobile, Work, Home, etc.)",
				),
			PhoneNumbers_Home: updatePhoneNumbersInput
				.nullable()
				.optional()
				.describe(
					"A collection of the Contact's phone numbers (including Mobile, Work, Home, etc.)",
				),
			PhoneNumbers_Mobile: updatePhoneNumbersInput
				.nullable()
				.optional()
				.describe(
					"A collection of the Contact's phone numbers (including Mobile, Work, Home, etc.)",
				),
			PhoneNumbers_Mobile_Other: updatePhoneNumbersInput
				.nullable()
				.optional()
				.describe(
					"A collection of the Contact's phone numbers (including Mobile, Work, Home, etc.)",
				),
			PhoneNumbers_Other: updatePhoneNumbersInput
				.nullable()
				.optional()
				.describe(
					"A collection of the Contact's phone numbers (including Mobile, Work, Home, etc.)",
				),
			PhoneNumbers_Other_Alternate: updatePhoneNumbersInput
				.nullable()
				.optional()
				.describe(
					"A collection of the Contact's phone numbers (including Mobile, Work, Home, etc.)",
				),
			PhoneNumbers_Potential: updatePhoneNumbersInput
				.nullable()
				.optional()
				.describe(
					"A collection of the Contact's phone numbers (including Mobile, Work, Home, etc.)",
				),
			PhoneNumbers_Skype: updatePhoneNumbersInput
				.nullable()
				.optional()
				.describe(
					"A collection of the Contact's phone numbers (including Mobile, Work, Home, etc.)",
				),
			PhoneNumbers_Work_Direct: updatePhoneNumbersInput
				.nullable()
				.optional()
				.describe(
					"A collection of the Contact's phone numbers (including Mobile, Work, Home, etc.)",
				),
			PhoneNumbers_Work_Main: updatePhoneNumbersInput
				.nullable()
				.optional()
				.describe(
					"A collection of the Contact's phone numbers (including Mobile, Work, Home, etc.)",
				),
			PhoneNumbers_Work_Other: updatePhoneNumbersInput
				.nullable()
				.optional()
				.describe(
					"A collection of the Contact's phone numbers (including Mobile, Work, Home, etc.)",
				),
			PreferredContactMethodTypeId: lookupInput
				.nullable()
				.optional()
				.describe(
					"The Contact's preferred contact method (Email, Phone, or Text)",
				),
			RelatedContacts_Assistant: updateRelatedContactsInput
				.nullable()
				.optional()
				.describe(
					'A collection of other Contacts that are related to the contact (e.g., "Spouse", "Assistant", "Referred By")',
				),
			RelatedContacts_OtherContact: updateRelatedContactsInput
				.nullable()
				.optional()
				.describe(
					'A collection of other Contacts that are related to the contact (e.g., "Spouse", "Assistant", "Referred By")',
				),
			RelatedContacts_ReferredBy: updateRelatedContactsInput
				.nullable()
				.optional()
				.describe(
					'A collection of other Contacts that are related to the contact (e.g., "Spouse", "Assistant", "Referred By")',
				),
			RelatedContacts_Spouse: updateRelatedContactsInput
				.nullable()
				.optional()
				.describe(
					'A collection of other Contacts that are related to the contact (e.g., "Spouse", "Assistant", "Referred By")',
				),
			Salutation: lookupInput
				.nullable()
				.optional()
				.describe(
					'The Contact\'s salutation or name prefix (e.g. "Mr.", "Mrs.", "Dr.")',
				),
			SuffixId: lookupInput
				.nullable()
				.optional()
				.describe('The Contact\'s suffix ("Sr.", "Jr.", etc.)'),
			Websites_Blog: updateUrlsInput
				.nullable()
				.optional()
				.describe(
					'A collection of website addresses or URLs (LinkedIn, Facebook, Personal Blog, etc.)',
				),
			Websites_Business: updateUrlsInput
				.nullable()
				.optional()
				.describe(
					'A collection of website addresses or URLs (LinkedIn, Facebook, Personal Blog, etc.)',
				),
			Websites_Facebook: updateUrlsInput
				.nullable()
				.optional()
				.describe(
					'A collection of website addresses or URLs (LinkedIn, Facebook, Personal Blog, etc.)',
				),
			Websites_GitHub: updateUrlsInput
				.nullable()
				.optional()
				.describe(
					'A collection of website addresses or URLs (LinkedIn, Facebook, Personal Blog, etc.)',
				),
			Websites_LinkedIn: updateUrlsInput
				.nullable()
				.optional()
				.describe(
					'A collection of website addresses or URLs (LinkedIn, Facebook, Personal Blog, etc.)',
				),
			Websites_Other: updateUrlsInput
				.nullable()
				.optional()
				.describe(
					'A collection of website addresses or URLs (LinkedIn, Facebook, Personal Blog, etc.)',
				),
			Websites_Other_Alternate: updateUrlsInput
				.nullable()
				.optional()
				.describe(
					'A collection of website addresses or URLs (LinkedIn, Facebook, Personal Blog, etc.)',
				),
			Websites_Personal: updateUrlsInput
				.nullable()
				.optional()
				.describe(
					'A collection of website addresses or URLs (LinkedIn, Facebook, Personal Blog, etc.)',
				),
			Websites_Portfolio: updateUrlsInput
				.nullable()
				.optional()
				.describe(
					'A collection of website addresses or URLs (LinkedIn, Facebook, Personal Blog, etc.)',
				),
			Websites_Quora: updateUrlsInput
				.nullable()
				.optional()
				.describe(
					'A collection of website addresses or URLs (LinkedIn, Facebook, Personal Blog, etc.)',
				),
			Websites_RSSFeed: updateUrlsInput
				.nullable()
				.optional()
				.describe(
					'A collection of website addresses or URLs (LinkedIn, Facebook, Personal Blog, etc.)',
				),
		})
		.refine(
			(value) => Object.keys(value).length > 1,
			'Give at least one value to change',
		),
	'contacts.replaceTags': z.strictObject({
		id: segment.describe('The Id of the record to update.'),
		Tags: z
			.record(z.string(), z.array(lookupInput))
			.describe('The tags for the Contact.'),
	}),
	'contacts.delete': z.strictObject({
		id: segment.describe('The Id of the record to delete.'),
	}),
	'contacts.createMany': z.strictObject({
		entities: z
			.array(createContactsInput)
			.min(1)
			.max(50)
			.describe('The records to create. Up to 50 may be provided.'),
	}),
	'contacts.updateMany': z.strictObject({
		entities: z
			.array(updateContactsInput)
			.min(1)
			.max(50)
			.describe('The records to update. Up to 50 may be provided.'),
	}),
	'contacts.deleteMany': z.strictObject({
		ids: z
			.array(id)
			.min(1)
			.max(50)
			.describe('The Ids of the records to delete. Up to 50 may be provided.'),
	}),
	'contacts.setStatus': z
		.strictObject({
			id: segment.describe('The Id of the record to update.'),
			newStatus: z
				.number()
				.int()
				.optional()
				.describe(
					'The new record status value to set. One of newStatus or newStatusName must be provided.',
				),
			newStatusName: z
				.string()
				.optional()
				.describe(
					'The new record status name to set the value to. One of newStatus or newStatusName must be provided.',
				),
			statusReason: z
				.string()
				.optional()
				.describe('An optional reason or explanation for the status change.'),
		})
		.refine(
			({ newStatus, newStatusName }) =>
				(newStatus === undefined) !== (newStatusName === undefined),
			'Give newStatus or newStatusName',
		),
	'contacts.setStatusMany': z
		.strictObject({
			ids: z
				.array(id)
				.min(1)
				.max(50)
				.describe('The Id(s) of the record(s) to update.'),
			newStatus: z
				.number()
				.int()
				.optional()
				.describe(
					'The new record status value to set. One of newStatus or newStatusName must be provided.',
				),
			newStatusName: z
				.string()
				.optional()
				.describe(
					'The new record status name to set the value to. One of newStatus or newStatusName must be provided.',
				),
			statusReason: z
				.string()
				.optional()
				.describe('An optional reason or explanation for the status change.'),
		})
		.refine(
			({ newStatus, newStatusName }) =>
				(newStatus === undefined) !== (newStatusName === undefined),
			'Give newStatus or newStatusName',
		),
	'contacts.listStageHistory': z.strictObject({
		contact_ids: z
			.array(id)
			.min(1)
			.optional()
			.describe(
				'An optional comma-separated list of Contacts to get stage change history for.',
			),
		created_after: instant
			.optional()
			.describe(
				'Stage change history records for a stage change that occurred after this date.',
			),
		created_before: instant
			.optional()
			.describe(
				'Stage change history records for a stage change that occurred before this date.',
			),
		include_pass_reasons: z
			.boolean()
			.optional()
			.describe(
				'Whether to include pass reason details on stage changes that resulted in a pass.',
			),
		job_ids: z
			.array(id)
			.min(1)
			.optional()
			.describe(
				'An optional comma-separated list of Jobs to get stage change history for.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records per page, at most 200. Default: 100.'),
		modified_after: instant
			.optional()
			.describe(
				'Stage change history records that have been modified after this date.',
			),
		modified_before: instant
			.optional()
			.describe(
				'Stage change history records that have been modified before this date.',
			),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Number of records to offset the retrieve by. It is highly recommended to set sort_by if setting this.',
			),
		recent: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Stage change history records that have been modified in the last recent minutes',
			),
		sort_by: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Comma separated sort options. Each option is an attribute with an optional direction (e.g., "FirstName asc"). Default direction of ascending if not provided.',
			),
	}),
	'contacts.getFields': z.strictObject({}),
	'contacts.listInList': z.strictObject({
		listId: segment.describe('ID of the static list.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records per page, at most 200. Default: 100.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Number of records to offset the retrieve by. It is highly recommended to set sort_by if setting this.',
			),
		sort_by: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Comma separated sort options. Each option is an attribute with an optional direction (e.g., "Name asc"). Default direction of ascending if not provided.',
			),
		fields: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Names of the fields to return. Left out, all of them come back.',
			),
		total_count: z
			.boolean()
			.optional()
			.describe('Count all matching records too, in Metadata.TotalRecords.'),
		filter_operator: z
			.enum(['and', 'or'])
			.optional()
			.describe(
				'The logical operator to use when combining filters. Supported values are: and, or. Only one value may be specified; the default value is and if not specified.',
			),
	}),
	'contacts.search': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records per page, at most 200. Default: 100.'),
		query: z
			.string()
			.describe('The keyword query to search against Contacts with.'),
		skip: z
			.number()
			.int()
			.min(0)
			.max(9800)
			.optional()
			.describe(
				'The number of results to skip before returning, for paging with limit. Defaults to 0, maximum 9,800.',
			),
	}),
	'countries.list': z.strictObject({
		ids: z
			.array(id)
			.min(1)
			.optional()
			.describe('The Ids of Countries to retrieve.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records per page, at most 200. Default: 100.'),
		name: z
			.string()
			.optional()
			.describe('A name or partial match of country names to filter to.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Number of records to offset the retrieve by. It is highly recommended to set sort_by if setting this.',
			),
		sort_by: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Comma separated sort options. Each option is an attribute with an optional direction (e.g., "FirstName asc"). Default direction of ascending if not provided.',
			),
		fields: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Names of the fields to return. Left out, all of them come back.',
			),
		total_count: z
			.boolean()
			.optional()
			.describe('Count all matching records too, in Metadata.TotalRecords.'),
		filter_operator: z
			.enum(['and', 'or'])
			.optional()
			.describe(
				'The logical operator to use when combining filters. Supported values are: and, or. Only one value may be specified; the default value is and if not specified.',
			),
	}),
	'picklistItems.list': z.strictObject({
		custom_picklist_set_id: id
			.optional()
			.describe('The custom picklist set to get picklist items for.'),
		external_primary_keys: z
			.array(z.string().min(1))
			.min(1)
			.optional()
			.describe('External Primary Keys of Custom Picklist Items to filter on.'),
		ids: z
			.array(id)
			.min(1)
			.optional()
			.describe('The Ids of Custom Picklist Items to retrieve.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records per page, at most 200. Default: 100.'),
		modified_after: instant
			.optional()
			.describe(
				'Custom picklist items that have been modified after this date.',
			),
		modified_before: instant
			.optional()
			.describe(
				'Custom picklist items that have been modified before this date.',
			),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Number of records to offset the retrieve by. It is highly recommended to set sort_by if setting this.',
			),
		recent: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Custom picklist items that have been modified in the last recent minutes',
			),
		sort_by: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Comma separated sort options. Each option is an attribute with an optional direction (e.g., "FirstName asc"). Default direction of ascending if not provided.',
			),
		fields: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Names of the fields to return. Left out, all of them come back.',
			),
		total_count: z
			.boolean()
			.optional()
			.describe('Count all matching records too, in Metadata.TotalRecords.'),
		filter_operator: z
			.enum(['and', 'or'])
			.optional()
			.describe(
				'The logical operator to use when combining filters. Supported values are: and, or. Only one value may be specified; the default value is and if not specified.',
			),
	}),
	'picklistItems.create': z.strictObject({
		ExternalPrimaryKey: z
			.string()
			.nullable()
			.optional()
			.describe(
				'The external Id of a record. Not guaranteed to be globally unique.',
			),
		Value: z
			.string()
			.nullable()
			.optional()
			.describe('The text value of a picklist item.'),
		CustomPicklistSetId: lookupInput
			.nullable()
			.optional()
			.describe('The custom picklist set a picklist item belongs to.'),
	}),
	'picklistItems.update': z
		.strictObject({
			id: segment.describe('The Id of the record to update.'),
			ExternalPrimaryKey: z
				.string()
				.nullable()
				.optional()
				.describe(
					'The external Id of a record. Not guaranteed to be globally unique.',
				),
			Value: z
				.string()
				.nullable()
				.optional()
				.describe('The text value of a picklist item.'),
		})
		.refine(
			(value) => Object.keys(value).length > 1,
			'Give at least one value to change',
		),
	'picklistItems.delete': z.strictObject({
		id: segment.describe('The Id of the record to delete.'),
	}),
	'picklists.list': z.strictObject({
		external_primary_keys: z
			.array(z.string().min(1))
			.min(1)
			.optional()
			.describe('External Primary Keys of Custom Picklist Sets to filter on.'),
		ids: z
			.array(id)
			.min(1)
			.optional()
			.describe('The Ids of Custom Picklist Sets to retrieve.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records per page, at most 200. Default: 100.'),
		modified_after: instant
			.optional()
			.describe(
				'Custom Picklist Sets that have been modified after this date.',
			),
		modified_before: instant
			.optional()
			.describe(
				'Custom Picklist Sets that have been modified before this date.',
			),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Number of records to offset the retrieve by. It is highly recommended to set sort_by if setting this.',
			),
		recent: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Custom Picklist Sets that have been modified in the last recent minutes',
			),
		sort_by: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Comma separated sort options. Each option is an attribute with an optional direction (e.g., "FirstName asc"). Default direction of ascending if not provided.',
			),
		fields: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Names of the fields to return. Left out, all of them come back.',
			),
		total_count: z
			.boolean()
			.optional()
			.describe('Count all matching records too, in Metadata.TotalRecords.'),
		filter_operator: z
			.enum(['and', 'or'])
			.optional()
			.describe(
				'The logical operator to use when combining filters. Supported values are: and, or. Only one value may be specified; the default value is and if not specified.',
			),
	}),
	'jobTitles.list': z.strictObject({
		ids: z
			.array(id)
			.min(1)
			.optional()
			.describe('The Ids of Job Titles to retrieve.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records per page, at most 200. Default: 100.'),
		modified_after: instant
			.optional()
			.describe('Job Titles that have been modified after this date.'),
		modified_before: instant
			.optional()
			.describe('Job Titles that have been modified before this date.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Number of records to offset the retrieve by. It is highly recommended to set sort_by if setting this.',
			),
		recent: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Job Titles that have been modified in the last recent minutes',
			),
		sort_by: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Comma separated sort options. Each option is an attribute with an optional direction (e.g., "FirstName asc"). Default direction of ascending if not provided.',
			),
		fields: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Names of the fields to return. Left out, all of them come back.',
			),
		total_count: z
			.boolean()
			.optional()
			.describe('Count all matching records too, in Metadata.TotalRecords.'),
		filter_operator: z
			.enum(['and', 'or'])
			.optional()
			.describe(
				'The logical operator to use when combining filters. Supported values are: and, or. Only one value may be specified; the default value is and if not specified.',
			),
	}),
	'jobTypes.list': z.strictObject({
		ids: z
			.array(id)
			.min(1)
			.optional()
			.describe('The Ids of Job Types to retrieve.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records per page, at most 200. Default: 100.'),
		modified_after: instant
			.optional()
			.describe('Job Types that have been modified after this date.'),
		modified_before: instant
			.optional()
			.describe('Job Types that have been modified before this date.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Number of records to offset the retrieve by. It is highly recommended to set sort_by if setting this.',
			),
		recent: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Job Types that have been modified in the last recent minutes'),
		sort_by: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Comma separated sort options. Each option is an attribute with an optional direction (e.g., "FirstName asc"). Default direction of ascending if not provided.',
			),
		fields: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Names of the fields to return. Left out, all of them come back.',
			),
		total_count: z
			.boolean()
			.optional()
			.describe('Count all matching records too, in Metadata.TotalRecords.'),
		filter_operator: z
			.enum(['and', 'or'])
			.optional()
			.describe(
				'The logical operator to use when combining filters. Supported values are: and, or. Only one value may be specified; the default value is and if not specified.',
			),
	}),
	'jobs.list': z.strictObject({
		assignment_ids: z
			.array(id)
			.min(1)
			.optional()
			.describe(
				'Filter jobs to those that have active assignments matching these IDs.',
			),
		candidate_ids: z
			.array(id)
			.min(1)
			.optional()
			.describe(
				'List of comma-separated contact Ids to filter on where returned Jobs have any of the provided contacts as candidates.',
			),
		closed_after: instant
			.optional()
			.describe('Jobs whose user-set close date is after this date.'),
		closed_before: instant
			.optional()
			.describe('Jobs whose user-set close date is before this date.'),
		company_ids: z
			.array(id)
			.min(1)
			.optional()
			.describe('List of comma-separated Company Ids to filter on.'),
		external_primary_keys: z
			.array(z.string().min(1))
			.min(1)
			.optional()
			.describe('External Primary Keys of Jobs to filter on.'),
		ids: z
			.array(id)
			.min(1)
			.optional()
			.describe('List of comma-separated Ids to filter on.'),
		job_codes: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('List of comma-separated Job codes to filter on.'),
		job_numbers: z
			.array(z.number().int())
			.min(1)
			.optional()
			.describe('List of comma-separated Job Numbers to filter on.'),
		last_activity_or_modified_after: instant
			.optional()
			.describe(
				'JobEntity that have been modified or had activity after this date. Only one "after" date filter may be provided.',
			),
		last_activity_or_modified_before: instant
			.optional()
			.describe(
				'JobEntity that have been modified or had activity before this date. Only one "before" date filter may be provided.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records per page, at most 200. Default: 100.'),
		modified_after: instant
			.optional()
			.describe(
				'JobEntity that have been modified after this date. Only one "after" date filter may be provided.',
			),
		modified_before: instant
			.optional()
			.describe(
				'JobEntity that have been modified before this date. Only one "before" date filter may be provided.',
			),
		name: z
			.string()
			.optional()
			.describe(
				'A loosely-matched (like/contains) string to filter by Job name.',
			),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Number of records to offset the retrieve by. Highly recommended to set a sort_by if setting this.',
			),
		open: z
			.boolean()
			.optional()
			.describe(
				'If true, only Jobs whose sales stage has an open meaning ("New" or "In Progress"). If false, only Jobs whose sales stage has a closed meaning ("Done", "Done, Positive Outcome" or "Done, Negative Outcome"). Jobs in a stage whose meaning is "Related", or with no sales stage, match neither true nor false. Leads are not excluded.',
			),
		opened_after: instant
			.optional()
			.describe('Jobs whose user-set open date is after this date.'),
		opened_before: instant
			.optional()
			.describe('Jobs whose user-set open date is before this date.'),
		opportunity_type_ids: z
			.array(id)
			.min(1)
			.optional()
			.describe('List of comma-separated Opportunity Type Ids to filter on.'),
		owner_ids: z
			.array(id)
			.min(1)
			.optional()
			.describe('List of comma-separated owner (user) Ids to filter on.'),
		published: z
			.boolean()
			.optional()
			.describe(
				'If the filtered records are published. If filtering to published Jobs, they must also not be hidden from the portal, not in a workflow status with a closed meaning, and have a portal title and description.',
			),
		recent: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Jobs that have been modified in the last recent minutes.'),
		sort_by: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Comma-separated sort options. Each option is a field name with an optional direction, e.g. "UserOpenDate desc". Default direction of ascending if not provided. A field can be sorted on when its ValidFor list in the jobs metadata (GET /jobs/info) includes "sort". When paging with offset, end with JobNum so jobs sharing a sort value are less likely to be repeated or skipped between pages, e.g.',
			),
		statuses: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'List of comma-separated Sales Workflow Status Ids to filter on.',
			),
		tag_ids: z
			.array(id)
			.min(1)
			.optional()
			.describe('List of comma-separated tag Ids to filter on.'),
		tag_names: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('List of comma-separated tag names to filter on.'),
		zip_codes: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('List of comma-separated ZIP codes to filter on.'),
		fields: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Names of the fields to return. Left out, all of them come back.',
			),
		total_count: z
			.boolean()
			.optional()
			.describe('Count all matching records too, in Metadata.TotalRecords.'),
		filter_operator: z
			.enum(['and', 'or'])
			.optional()
			.describe(
				'The logical operator to use when combining filters. Supported values are: and, or. Only one value may be specified; the default value is and if not specified.',
			),
	}),
	'jobs.create': z.strictObject({
		ActualValue: z
			.number()
			.nullable()
			.optional()
			.describe(
				'This records the actual value of the Job after it is closed (either won or lost)',
			),
		Approvals: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe('The approvals option for Temp Hire Job.'),
		ApprovalsDueOn: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe(
				'The enumerated option for what day time approval is due relative to the Time Submission Period end for the Job.',
			),
		ApprovalsDueOnTime: instant
			.nullable()
			.optional()
			.describe(
				'The time of day when approval of time is due relative to the Time Submission Period end for the Job.',
			),
		BillRate: z
			.number()
			.nullable()
			.optional()
			.describe('The actual or expected bill rate for this Job'),
		Bonus: z
			.number()
			.nullable()
			.optional()
			.describe('The actual or expected yearly bonus of the position'),
		BurdenRate: z
			.number()
			.nullable()
			.optional()
			.describe(
				'A monetary amount used to calculate the total cost of hiring and maintaining an employee beyond their direct compensation in wages',
			),
		BurdenRatePercentage: z
			.number()
			.nullable()
			.optional()
			.describe(
				'The percentage used to calculate the total cost of hiring and maintaining an employee beyond their direct compensation in wages',
			),
		Cadence: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe('The time submission cadence of the Job.'),
		Commission: z
			.number()
			.nullable()
			.optional()
			.describe('The commision charged for this Job'),
		Compensation: z
			.number()
			.nullable()
			.optional()
			.describe('Compensation or Job salary (Dollar amount)'),
		CompensationDetails: z
			.string()
			.nullable()
			.optional()
			.describe('Additional compensation (benefits, bonuses, etc.)'),
		CustomFields: map
			.nullable()
			.optional()
			.describe('A property bag for custom fields, keyed by logical name.'),
		Description: z
			.string()
			.nullable()
			.optional()
			.describe(
				'A full description of the Job (This can include formatted text)',
			),
		Discount: z
			.number()
			.nullable()
			.optional()
			.describe('Discount applied to the fee for this Job'),
		Duration: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe('Estimated duration for the assignments to this job'),
		EstimatedCloseDate: instant
			.nullable()
			.optional()
			.describe('The date that the Job is estimated to close by'),
		EstimatedEndDate: instant
			.nullable()
			.optional()
			.describe(
				'Indicates when the Job is estimated to end if the Job is not permanent',
			),
		ExternalPrimaryKey: z
			.string()
			.nullable()
			.optional()
			.describe(
				'The external Id of a record. Not guaranteed to be globally unique.',
			),
		Fee: z
			.number()
			.nullable()
			.optional()
			.describe('The fee charged for this Job'),
		FeePercent: z
			.number()
			.nullable()
			.optional()
			.describe('The fee charged for this Job (as a percentage of salary)'),
		HourlyRate: z
			.number()
			.nullable()
			.optional()
			.describe('The actual or expected hourly rate of this position'),
		IsOnHold: z
			.boolean()
			.nullable()
			.optional()
			.describe('Whether the Job has been put on hold'),
		JobSchedule: z
			.string()
			.nullable()
			.optional()
			.describe('A description of the work schedule for the Job.'),
		Margin: z
			.number()
			.nullable()
			.optional()
			.describe('The actual or expected margin for this Job'),
		Name: z.string().nullable().optional().describe('Job Name'),
		NumberOfOpenings: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe('Number of openings available for this position'),
		NumberOfPlacements: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe('The number of assignments made on this Job.'),
		OTBillRate: z.number().nullable().optional().describe('Overtime bill rate'),
		OTBillRateMultiplier: z
			.number()
			.nullable()
			.optional()
			.describe(
				'Overtime bill rate multiplier. Can be used to calculate overtime bill rate',
			),
		OTPayRate: z
			.number()
			.nullable()
			.optional()
			.describe(
				'Overtime pay rate, may be calculated based on overtime rate multiplier or a flat rate',
			),
		OTPayRateMultiplier: z
			.number()
			.nullable()
			.optional()
			.describe('Used to calculate overtime pay'),
		PayRate: z
			.number()
			.nullable()
			.optional()
			.describe(
				'Pay rate for this Job can be hourly or salary depending on the PayRateType.',
			),
		PayRateType: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe('Determines if PayRate is hourly or salary.'),
		PlacementStatus: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe(
				'The overall placement status of the placements/assignments on this Job. Describes the relationship between Number of Assignments and No. of Openings.',
			),
		PotentialValue: z
			.number()
			.nullable()
			.optional()
			.describe(
				'The total potential value of the Job. This is the amount you expect to gain if this Job is "won".',
			),
		Probability: z
			.number()
			.nullable()
			.optional()
			.describe(
				'The estimated probability that the Job will result in a "win" (percentage, 0 to 100)',
			),
		Salary: z
			.number()
			.nullable()
			.optional()
			.describe('The actual or expected salary of the position'),
		Shift: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe('General description of the work schedule'),
		StartDate: instant
			.nullable()
			.optional()
			.describe('Work or employment start date'),
		TimeCardDueOnTime: instant
			.nullable()
			.optional()
			.describe('The time of day when timecards are due for the Job.'),
		TimeCardsDueOn: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe(
				'The enumerated option for what day timecards are due relative to the Time Submission Period end for the Job.',
			),
		TotalHours: z
			.number()
			.nullable()
			.optional()
			.describe('The expected total number of hours for this position'),
		AccountId: lookupInput
			.nullable()
			.optional()
			.describe('The company associated with this Job'),
		AccountManagerId: lookupInput
			.nullable()
			.optional()
			.describe('Account manager for the job'),
		AdditionalContacts_Billing: createRelatedContactsInput
			.nullable()
			.optional()
			.describe(
				'Contacts related to this Job (Hiring manager, executive sponsor, etc.)',
			),
		AdditionalContacts_ExecutiveSponsor: createRelatedContactsInput
			.nullable()
			.optional()
			.describe(
				'Contacts related to this Job (Hiring manager, executive sponsor, etc.)',
			),
		AdditionalContacts_HiringManager: createRelatedContactsInput
			.nullable()
			.optional()
			.describe(
				'Contacts related to this Job (Hiring manager, executive sponsor, etc.)',
			),
		AdditionalContacts_InternalRecruiter: createRelatedContactsInput
			.nullable()
			.optional()
			.describe(
				'Contacts related to this Job (Hiring manager, executive sponsor, etc.)',
			),
		AdditionalContacts_OtherContact: createRelatedContactsInput
			.nullable()
			.optional()
			.describe(
				'Contacts related to this Job (Hiring manager, executive sponsor, etc.)',
			),
		AdditionalContacts_Sales_ClientContact: createRelatedContactsInput
			.nullable()
			.optional()
			.describe(
				'Contacts related to this Job (Hiring manager, executive sponsor, etc.)',
			),
		HiringManagerId: lookupInput
			.nullable()
			.optional()
			.describe(
				'Hiring manager for the Job. The person responsible for communicating with the agency.',
			),
		JobTitleId: lookupInput
			.nullable()
			.optional()
			.describe('The job title or short description for this Job.'),
		JobTypeIds: z
			.array(lookupInput)
			.nullable()
			.optional()
			.describe('The type of job (Full time, Part time, Hourly, etc.)'),
		LeadSourceId: lookupInput
			.nullable()
			.optional()
			.describe('The standardized Lead Source of the Job.'),
		Locations_Business: createAddressesInput
			.nullable()
			.optional()
			.describe('The location where this Job is available'),
		Locations_Other: createAddressesInput
			.nullable()
			.optional()
			.describe('The location where this Job is available'),
		OpportunityTypeId: lookupInput
			.nullable()
			.optional()
			.describe('The type of opportunity (e.g., Job, Project)'),
		Owners: z
			.array(ownerInput)
			.nullable()
			.optional()
			.describe(
				'The people who own the record, one as the primary owner. This decides who owns the record.',
			),
		ParentJobId: lookupInput
			.nullable()
			.optional()
			.describe('The linked parent Job of the Job.'),
		PriorityId: lookupInput
			.nullable()
			.optional()
			.describe('The priority of the Job (e.g., Cold, Medium, Hot)'),
		RecruiterId: lookupInput
			.nullable()
			.optional()
			.describe('The id of the primary recruiter for this job'),
		SecondaryRecruiterId: lookupInput
			.nullable()
			.optional()
			.describe(
				'An additional Recruiter working on this Job alongside the primary Recruiter.',
			),
		SourcerId: lookupInput
			.nullable()
			.optional()
			.describe('Sourcer for the job'),
		Tags: z
			.record(z.string(), z.array(lookupInput))
			.nullable()
			.optional()
			.describe('Tags for the Job.'),
		TimeCardApproverId: lookupAnyInput
			.nullable()
			.optional()
			.describe('The time keeping approver for this job.'),
		TimeEntryFormat: z
			.literal([0, 1, 2])
			.nullable()
			.optional()
			.describe('The type of time entry for Time Keeping information.'),
		Websites_Description: createUrlsInput
			.nullable()
			.optional()
			.describe('Website addresses or URLs associated with this Job'),
		Websites_Other: createUrlsInput
			.nullable()
			.optional()
			.describe('Website addresses or URLs associated with this Job'),
		WorkflowTypeId: lookupInput
			.nullable()
			.optional()
			.describe('The type of workflow (e.g., Recruiting or EmploymentSearch)'),
	}),
	'jobs.get': z.strictObject({
		id: segment.describe('The Id of the record to retrieve.'),
		fields: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Names of the fields to return. Left out, all of them come back.',
			),
		total_count: z
			.boolean()
			.optional()
			.describe('Count all matching records too, in Metadata.TotalRecords.'),
		filter_operator: z
			.enum(['and', 'or'])
			.optional()
			.describe(
				'The logical operator to use when combining filters. Supported values are: and, or. Only one value may be specified; the default value is and if not specified.',
			),
	}),
	'jobs.update': z
		.strictObject({
			id: segment.describe('The Id of the record to update.'),
			ActualValue: z
				.number()
				.nullable()
				.optional()
				.describe(
					'This records the actual value of the Job after it is closed (either won or lost)',
				),
			Approvals: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe('The approvals option for Temp Hire Job.'),
			ApprovalsDueOn: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe(
					'The enumerated option for what day time approval is due relative to the Time Submission Period end for the Job.',
				),
			ApprovalsDueOnTime: instant
				.nullable()
				.optional()
				.describe(
					'The time of day when approval of time is due relative to the Time Submission Period end for the Job.',
				),
			BillRate: z
				.number()
				.nullable()
				.optional()
				.describe('The actual or expected bill rate for this Job'),
			Bonus: z
				.number()
				.nullable()
				.optional()
				.describe('The actual or expected yearly bonus of the position'),
			BurdenRate: z
				.number()
				.nullable()
				.optional()
				.describe(
					'A monetary amount used to calculate the total cost of hiring and maintaining an employee beyond their direct compensation in wages',
				),
			BurdenRatePercentage: z
				.number()
				.nullable()
				.optional()
				.describe(
					'The percentage used to calculate the total cost of hiring and maintaining an employee beyond their direct compensation in wages',
				),
			Cadence: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe('The time submission cadence of the Job.'),
			Commission: z
				.number()
				.nullable()
				.optional()
				.describe('The commision charged for this Job'),
			Compensation: z
				.number()
				.nullable()
				.optional()
				.describe('Compensation or Job salary (Dollar amount)'),
			CompensationDetails: z
				.string()
				.nullable()
				.optional()
				.describe('Additional compensation (benefits, bonuses, etc.)'),
			CustomFields: map
				.nullable()
				.optional()
				.describe('A property bag for custom fields, keyed by logical name.'),
			Description: z
				.string()
				.nullable()
				.optional()
				.describe(
					'A full description of the Job (This can include formatted text)',
				),
			Discount: z
				.number()
				.nullable()
				.optional()
				.describe('Discount applied to the fee for this Job'),
			Duration: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe('Estimated duration for the assignments to this job'),
			EstimatedCloseDate: instant
				.nullable()
				.optional()
				.describe('The date that the Job is estimated to close by'),
			EstimatedEndDate: instant
				.nullable()
				.optional()
				.describe(
					'Indicates when the Job is estimated to end if the Job is not permanent',
				),
			ExternalPrimaryKey: z
				.string()
				.nullable()
				.optional()
				.describe(
					'The external Id of a record. Not guaranteed to be globally unique.',
				),
			Fee: z
				.number()
				.nullable()
				.optional()
				.describe('The fee charged for this Job'),
			FeePercent: z
				.number()
				.nullable()
				.optional()
				.describe('The fee charged for this Job (as a percentage of salary)'),
			HourlyRate: z
				.number()
				.nullable()
				.optional()
				.describe('The actual or expected hourly rate of this position'),
			IsOnHold: z
				.boolean()
				.nullable()
				.optional()
				.describe('Whether the Job has been put on hold'),
			JobSchedule: z
				.string()
				.nullable()
				.optional()
				.describe('A description of the work schedule for the Job.'),
			Margin: z
				.number()
				.nullable()
				.optional()
				.describe('The actual or expected margin for this Job'),
			Name: z.string().nullable().optional().describe('Job Name'),
			NumberOfOpenings: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe('Number of openings available for this position'),
			NumberOfPlacements: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe('The number of assignments made on this Job.'),
			OTBillRate: z
				.number()
				.nullable()
				.optional()
				.describe('Overtime bill rate'),
			OTBillRateMultiplier: z
				.number()
				.nullable()
				.optional()
				.describe(
					'Overtime bill rate multiplier. Can be used to calculate overtime bill rate',
				),
			OTPayRate: z
				.number()
				.nullable()
				.optional()
				.describe(
					'Overtime pay rate, may be calculated based on overtime rate multiplier or a flat rate',
				),
			OTPayRateMultiplier: z
				.number()
				.nullable()
				.optional()
				.describe('Used to calculate overtime pay'),
			PayRate: z
				.number()
				.nullable()
				.optional()
				.describe(
					'Pay rate for this Job can be hourly or salary depending on the PayRateType.',
				),
			PayRateType: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe('Determines if PayRate is hourly or salary.'),
			PlacementStatus: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe(
					'The overall placement status of the placements/assignments on this Job. Describes the relationship between Number of Assignments and No. of Openings.',
				),
			PotentialValue: z
				.number()
				.nullable()
				.optional()
				.describe(
					'The total potential value of the Job. This is the amount you expect to gain if this Job is "won".',
				),
			Probability: z
				.number()
				.nullable()
				.optional()
				.describe(
					'The estimated probability that the Job will result in a "win" (percentage, 0 to 100)',
				),
			Salary: z
				.number()
				.nullable()
				.optional()
				.describe('The actual or expected salary of the position'),
			Shift: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe('General description of the work schedule'),
			StartDate: instant
				.nullable()
				.optional()
				.describe('Work or employment start date'),
			TimeCardDueOnTime: instant
				.nullable()
				.optional()
				.describe('The time of day when timecards are due for the Job.'),
			TimeCardsDueOn: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe(
					'The enumerated option for what day timecards are due relative to the Time Submission Period end for the Job.',
				),
			TotalHours: z
				.number()
				.nullable()
				.optional()
				.describe('The expected total number of hours for this position'),
			AccountId: lookupInput
				.nullable()
				.optional()
				.describe('The company associated with this Job'),
			AccountManagerId: lookupInput
				.nullable()
				.optional()
				.describe('Account manager for the job'),
			AdditionalContacts_Billing: updateRelatedContactsInput
				.nullable()
				.optional()
				.describe(
					'Contacts related to this Job (Hiring manager, executive sponsor, etc.)',
				),
			AdditionalContacts_ExecutiveSponsor: updateRelatedContactsInput
				.nullable()
				.optional()
				.describe(
					'Contacts related to this Job (Hiring manager, executive sponsor, etc.)',
				),
			AdditionalContacts_HiringManager: updateRelatedContactsInput
				.nullable()
				.optional()
				.describe(
					'Contacts related to this Job (Hiring manager, executive sponsor, etc.)',
				),
			AdditionalContacts_InternalRecruiter: updateRelatedContactsInput
				.nullable()
				.optional()
				.describe(
					'Contacts related to this Job (Hiring manager, executive sponsor, etc.)',
				),
			AdditionalContacts_OtherContact: updateRelatedContactsInput
				.nullable()
				.optional()
				.describe(
					'Contacts related to this Job (Hiring manager, executive sponsor, etc.)',
				),
			AdditionalContacts_Sales_ClientContact: updateRelatedContactsInput
				.nullable()
				.optional()
				.describe(
					'Contacts related to this Job (Hiring manager, executive sponsor, etc.)',
				),
			HiringManagerId: lookupInput
				.nullable()
				.optional()
				.describe(
					'Hiring manager for the Job. The person responsible for communicating with the agency.',
				),
			JobTitleId: lookupInput
				.nullable()
				.optional()
				.describe('The job title or short description for this Job.'),
			JobTypeIds: z
				.array(lookupInput)
				.nullable()
				.optional()
				.describe('The type of job (Full time, Part time, Hourly, etc.)'),
			LeadSourceId: lookupInput
				.nullable()
				.optional()
				.describe('The standardized Lead Source of the Job.'),
			Locations_Business: updateAddressesInput
				.nullable()
				.optional()
				.describe('The location where this Job is available'),
			Locations_Other: updateAddressesInput
				.nullable()
				.optional()
				.describe('The location where this Job is available'),
			Owners: z
				.array(ownerInput)
				.nullable()
				.optional()
				.describe(
					'The people who own the record, one as the primary owner. This decides who owns the record.',
				),
			ParentJobId: lookupInput
				.nullable()
				.optional()
				.describe('The linked parent Job of the Job.'),
			PriorityId: lookupInput
				.nullable()
				.optional()
				.describe('The priority of the Job (e.g., Cold, Medium, Hot)'),
			RecruiterId: lookupInput
				.nullable()
				.optional()
				.describe('The id of the primary recruiter for this job'),
			SecondaryRecruiterId: lookupInput
				.nullable()
				.optional()
				.describe(
					'An additional Recruiter working on this Job alongside the primary Recruiter.',
				),
			SourcerId: lookupInput
				.nullable()
				.optional()
				.describe('Sourcer for the job'),
			TimeCardApproverId: lookupAnyInput
				.nullable()
				.optional()
				.describe('The time keeping approver for this job.'),
			Websites_Description: updateUrlsInput
				.nullable()
				.optional()
				.describe('Website addresses or URLs associated with this Job'),
			Websites_Other: updateUrlsInput
				.nullable()
				.optional()
				.describe('Website addresses or URLs associated with this Job'),
		})
		.refine(
			(value) => Object.keys(value).length > 1,
			'Give at least one value to change',
		),
	'jobs.replaceTags': z.strictObject({
		id: segment.describe('The Id of the record to update.'),
		Tags: z
			.record(z.string(), z.array(lookupInput))
			.describe('Tags for the Job.'),
	}),
	'jobs.delete': z.strictObject({
		id: segment.describe('The Id of the record to delete.'),
	}),
	'jobs.addCandidate': z
		.strictObject({
			contactId: segment.describe('The Id of the Contact to add to the Job.'),
			jobId: segment.describe('The Id of the Job to add the Contact to.'),
			statusId: id
				.optional()
				.describe(
					'The Id of the status to set for the Contact on the Job. Either this or statusName must be provided.',
				),
			statusName: z
				.string()
				.optional()
				.describe(
					'The name of the status to set for the Contact on the Job. Either this or statusId must be provided.',
				),
		})
		.refine(
			({ statusId, statusName }) =>
				(statusId === undefined) !== (statusName === undefined),
			'Give statusId or statusName',
		),
	'jobs.addCandidates': z
		.strictObject({
			jobId: segment.describe('The Id of the Job to add the Contact to.'),
			contact_ids: z
				.array(id)
				.min(1)
				.max(50)
				.describe('List of comma-separated Contact ids to add to the Job.'),
			statusId: id
				.optional()
				.describe(
					'The Id of the status to set for the Contact on the Job. Either this or statusName must be provided.',
				),
			statusName: z
				.string()
				.optional()
				.describe(
					'The name of the status to set for the Contact on the Job. Either this or statusId must be provided.',
				),
		})
		.refine(
			({ statusId, statusName }) =>
				(statusId === undefined) !== (statusName === undefined),
			'Give statusId or statusName',
		),
	'jobs.moveCandidate': z
		.strictObject({
			contactId: segment.describe('The Id of the Contact.'),
			jobId: segment.describe('The Id of the Job.'),
			comment: z
				.string()
				.optional()
				.describe(
					'An optional comment for the stage change to include in the activity stream. This comment is ignored if the destination stage does not prompt for notes or does not create an activity.',
				),
			statusId: id.optional().describe('The Id of the status.'),
			statusName: z.string().optional().describe('The name of the status.'),
		})
		.refine(
			({ statusId, statusName }) =>
				(statusId === undefined) !== (statusName === undefined),
			'Give statusId or statusName',
		),
	'jobs.removeCandidate': z.strictObject({
		contactId: segment.describe('Id of the Contact.'),
		jobId: segment.describe('Id of the Job.'),
	}),
	'jobs.listCandidateHistory': z.strictObject({
		jobId: segment.describe('The Job to get stage change history for.'),
		contact_id: id
			.optional()
			.describe(
				'An optional contact to filter stage change history on the Job to.',
			),
		created_after: instant
			.optional()
			.describe(
				'Stage change history records for a stage change that occurred after this date.',
			),
		created_before: instant
			.optional()
			.describe(
				'Stage change history records for a stage change that occurred before this date.',
			),
		include_pass_reasons: z
			.boolean()
			.optional()
			.describe(
				'Whether to include pass reason details on stage changes that resulted in a pass.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records per page, at most 200. Default: 100.'),
		modified_after: instant
			.optional()
			.describe(
				'Stage change history records that have been modified after this date.',
			),
		modified_before: instant
			.optional()
			.describe(
				'Stage change history records that have been modified before this date.',
			),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Number of records to offset the retrieve by. It is highly recommended to set sort_by if setting this.',
			),
		recent: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Stage change history records that have been modified in the last recent minutes',
			),
		sort_by: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Comma separated sort options. Each option is an attribute with an optional direction (e.g., "FirstName asc"). Default direction of ascending if not provided.',
			),
	}),
	'jobs.updatePosting': z
		.strictObject({
			jobId: segment.describe('The Id of the Job.'),
			PortalAccountId: lookupInput
				.nullable()
				.optional()
				.describe('The portal company associated with this Job.'),
			PortalCity: z.string().nullable().optional(),
			PortalCompensation: z.string().nullable().optional(),
			PortalCountryId: lookupInput
				.nullable()
				.optional()
				.describe('A lookup to a related entity of a single entity type.'),
			PortalDescription: z.string().nullable().optional(),
			PortalState: z.string().nullable().optional(),
			PortalTitle: z.string().nullable().optional(),
			PortalUrlSlug: z.string().nullable().optional(),
			PortalVisibility: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe(
					'Determines the visibility of the Job on the Portal. Possible values are - 0 = Shown, 1 = Featured, 2 = Hidden',
				),
			PortalZip: z.string().nullable().optional(),
		})
		.refine(
			(value) => Object.keys(value).length > 1,
			'Give at least one value to change',
		),
	'jobs.removePosting': z.strictObject({
		jobId: segment.describe('The Id of the Job.'),
	}),
	'jobs.createApplyLink': z
		.strictObject({
			jobId: segment.describe('The Id of the Job.'),
			contactId: id
				.optional()
				.describe(
					'The Crelate Id of the Contact. Used in preference to externalPrimaryKey.',
				),
			contactSource: z
				.string()
				.optional()
				.describe(
					'Optional Contact Source to record on the application, added to the URL. It is matched to one of your Contact Sources by name, ignoring case, with spaces treated as underscores and any other character outside letters, digits, ., _, ~ and - treated as a hyphen.',
				),
			externalPrimaryKey: z
				.string()
				.optional()
				.describe(
					'The External Primary Key stored on the Contact, used when contactId is not given.',
				),
		})
		.refine(
			({ contactId, externalPrimaryKey }) =>
				contactId !== undefined || externalPrimaryKey !== undefined,
			'Give contactId or externalPrimaryKey',
		),
	'jobs.createMany': z.strictObject({
		entities: z
			.array(createJobsInput)
			.min(1)
			.max(50)
			.describe('The records to create. Up to 50 may be provided.'),
	}),
	'jobs.updateMany': z.strictObject({
		entities: z
			.array(updateJobsInput)
			.min(1)
			.max(50)
			.describe('The records to update. Up to 50 may be provided.'),
	}),
	'jobs.deleteMany': z.strictObject({
		ids: z
			.array(id)
			.min(1)
			.max(50)
			.describe('The Ids of the records to delete. Up to 50 may be provided.'),
	}),
	'jobs.listStageHistory': z.strictObject({
		created_after: instant
			.optional()
			.describe(
				'Stage change history records for a stage change that occurred after this date.',
			),
		created_before: instant
			.optional()
			.describe(
				'Stage change history records for a stage change that occurred before this date.',
			),
		include_loss_reasons: z
			.boolean()
			.optional()
			.describe(
				'Whether to include loss reason details on stage changes that resulted in a loss.',
			),
		job_id: id.optional().describe('The Job to get stage change history for.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records per page, at most 200. Default: 100.'),
		modified_after: instant
			.optional()
			.describe(
				'Stage change history records that have been modified after this date.',
			),
		modified_before: instant
			.optional()
			.describe(
				'Stage change history records that have been modified before this date.',
			),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Number of records to offset the retrieve by. It is highly recommended to set sort_by if setting this.',
			),
		recent: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Stage change history records that have been modified in the last recent minutes',
			),
		sort_by: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Comma separated sort options. Each option is an attribute with an optional direction (e.g., "FirstName asc"). Default direction of ascending if not provided.',
			),
	}),
	'jobs.getFields': z.strictObject({}),
	'jobs.listInList': z.strictObject({
		listId: segment.describe('ID of the static list.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records per page, at most 200. Default: 100.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Number of records to offset the retrieve by. It is highly recommended to set sort_by if setting this.',
			),
		sort_by: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Comma separated sort options. Each option is an attribute with an optional direction (e.g., "Name asc"). Default direction of ascending if not provided.',
			),
		fields: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Names of the fields to return. Left out, all of them come back.',
			),
		total_count: z
			.boolean()
			.optional()
			.describe('Count all matching records too, in Metadata.TotalRecords.'),
		filter_operator: z
			.enum(['and', 'or'])
			.optional()
			.describe(
				'The logical operator to use when combining filters. Supported values are: and, or. Only one value may be specified; the default value is and if not specified.',
			),
	}),
	'jobs.searchPostings': z.strictObject({
		fields: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Names of the fields to return. Left out, all of them come back.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records per page, at most 200. Default: 100.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Number of matching Job postings to skip. Offset plus limit cannot exceed 10,000.',
			),
		query: z
			.string()
			.describe(
				"Search terms, matched against the posting's title, description, company name, compensation, city, state, zip, and country (PortalTitle, PortalDescription, PortalCompanyName, PortalCompensation, PortalCity, PortalState, PortalZip, and PortalCountryId). The Job's Name and JobNum are not searched.",
			),
	}),
	'jobs.search': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records per page, at most 200. Default: 100.'),
		query: z
			.string()
			.describe('The keyword query to search against Jobs with.'),
		skip: z
			.number()
			.int()
			.min(0)
			.max(9800)
			.optional()
			.describe(
				'The number of results to skip before returning, for paging with limit. Defaults to 0, maximum 9,800.',
			),
	}),
	'lossReasons.list': z.strictObject({
		ids: z
			.array(id)
			.min(1)
			.optional()
			.describe('The Ids of Loss Reason Types to retrieve.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records per page, at most 200. Default: 100.'),
		modified_after: instant
			.optional()
			.describe('Loss Reason Types that have been modified after this date.'),
		modified_before: instant
			.optional()
			.describe('Loss Reason Types that have been modified before this date.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Number of records to offset the retrieve by. It is highly recommended to set sort_by if setting this.',
			),
		recent: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Loss Reason Types that have been modified in the last recent minutes',
			),
		sort_by: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Comma separated sort options. Each option is an attribute with an optional direction (e.g., "FirstName asc"). Default direction of ascending if not provided.',
			),
		values: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('Filter the results by the following Loss Reason Type values.'),
		fields: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Names of the fields to return. Left out, all of them come back.',
			),
		total_count: z
			.boolean()
			.optional()
			.describe('Count all matching records too, in Metadata.TotalRecords.'),
		filter_operator: z
			.enum(['and', 'or'])
			.optional()
			.describe(
				'The logical operator to use when combining filters. Supported values are: and, or. Only one value may be specified; the default value is and if not specified.',
			),
	}),
	'opportunityTypes.list': z.strictObject({
		ids: z
			.array(id)
			.min(1)
			.optional()
			.describe('The Ids of Opportunity Types to retrieve.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records per page, at most 200. Default: 100.'),
		modified_after: instant
			.optional()
			.describe('Opportunity Types that have been modified after this date.'),
		modified_before: instant
			.optional()
			.describe('Opportunity Types that have been modified before this date.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Number of records to offset the retrieve by. It is highly recommended to set sort_by if setting this.',
			),
		recent: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Opportunity Types that have been modified in the last recent minutes',
			),
		sort_by: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Comma separated sort options. Each option is an attribute with an optional direction (e.g., "FirstName asc"). Default direction of ascending if not provided.',
			),
		fields: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Names of the fields to return. Left out, all of them come back.',
			),
		total_count: z
			.boolean()
			.optional()
			.describe('Count all matching records too, in Metadata.TotalRecords.'),
		filter_operator: z
			.enum(['and', 'or'])
			.optional()
			.describe(
				'The logical operator to use when combining filters. Supported values are: and, or. Only one value may be specified; the default value is and if not specified.',
			),
	}),
	'passReasons.list': z.strictObject({
		ids: z
			.array(id)
			.min(1)
			.optional()
			.describe('The Ids of Pass Reason Types to retrieve.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records per page, at most 200. Default: 100.'),
		modified_after: instant
			.optional()
			.describe('Pass Reason Types that have been modified after this date.'),
		modified_before: instant
			.optional()
			.describe('Pass Reason Types that have been modified before this date.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Number of records to offset the retrieve by. It is highly recommended to set sort_by if setting this.',
			),
		recent: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Pass Reason Types that have been modified in the last recent minutes',
			),
		sort_by: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Comma separated sort options. Each option is an attribute with an optional direction (e.g., "FirstName asc"). Default direction of ascending if not provided.',
			),
		values: z
			.array(z.string())
			.max(10)
			.min(1)
			.optional()
			.describe('Filter the results by the following Pass Reason Type values.'),
		fields: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Names of the fields to return. Left out, all of them come back.',
			),
		total_count: z
			.boolean()
			.optional()
			.describe('Count all matching records too, in Metadata.TotalRecords.'),
		filter_operator: z
			.enum(['and', 'or'])
			.optional()
			.describe(
				'The logical operator to use when combining filters. Supported values are: and, or. Only one value may be specified; the default value is and if not specified.',
			),
	}),
	'placements.list': z.strictObject({
		candidate_source_ids: z
			.array(id)
			.min(1)
			.optional()
			.describe('List of comma-separated Candidate Source Ids to filter on.'),
		company_ids: z
			.array(id)
			.min(1)
			.optional()
			.describe('List of comma-separated Company Ids to filter on.'),
		contact_ids: z
			.array(id)
			.min(1)
			.optional()
			.describe('List of comma-separated Contact Ids to filter on'),
		external_primary_keys: z
			.array(z.string().min(1))
			.min(1)
			.optional()
			.describe('External Primary Keys of Placements to filter on.'),
		ids: z
			.array(id)
			.min(1)
			.optional()
			.describe('The Ids of Placements to retrieve.'),
		job_ids: z
			.array(id)
			.min(1)
			.optional()
			.describe('List of comma-separated Job Ids to filter on.'),
		lead_source_ids: z
			.array(id)
			.min(1)
			.optional()
			.describe('List of comma-separated Lead Source Ids to filter on.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records per page, at most 200. Default: 100.'),
		modified_after: instant
			.optional()
			.describe('Placements that have been modified after this date.'),
		modified_before: instant
			.optional()
			.describe('Placements that have been modified before this date.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Number of records to offset the retrieve by. It is highly recommended to set sort_by if setting this.',
			),
		owner_ids: z
			.array(id)
			.min(1)
			.optional()
			.describe('List of comma-separated owner (user) Ids to filter on.'),
		recent: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Placements that have been modified in the last recent minutes.',
			),
		sort_by: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Comma separated sort options. Each option is a field name with an optional direction (e.g., "When desc"). Default direction of ascending if not provided. A field can be sorted on when its ValidFor list in the placements metadata (GET /placements/info) includes "sort".',
			),
		statuses: z
			.array(z.number().int())
			.min(1)
			.optional()
			.describe('List of comma-separated statuses to filter on.'),
		verb_ids: z
			.array(id)
			.min(1)
			.optional()
			.describe(
				'List of comma-separated Verb (activity type) Ids to filter on. Each placement-type activity creates its own placement, so one hire can have several placements. To count hires, filter to the activity type the organization counts as the hire.',
			),
		when_after: instant
			.optional()
			.describe('Placements whose own placement date is after this date.'),
		when_before: instant
			.optional()
			.describe('Placements whose own placement date is before this date.'),
		fields: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Names of the fields to return. Left out, all of them come back.',
			),
		total_count: z
			.boolean()
			.optional()
			.describe('Count all matching records too, in Metadata.TotalRecords.'),
		filter_operator: z
			.enum(['and', 'or'])
			.optional()
			.describe(
				'The logical operator to use when combining filters. Supported values are: and, or. Only one value may be specified; the default value is and if not specified.',
			),
	}),
	'placements.get': z.strictObject({
		id: segment.describe('The Id of the record to retrieve.'),
		fields: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Names of the fields to return. Left out, all of them come back.',
			),
		total_count: z
			.boolean()
			.optional()
			.describe('Count all matching records too, in Metadata.TotalRecords.'),
		filter_operator: z
			.enum(['and', 'or'])
			.optional()
			.describe(
				'The logical operator to use when combining filters. Supported values are: and, or. Only one value may be specified; the default value is and if not specified.',
			),
	}),
	'placements.setStatus': z
		.strictObject({
			id: segment.describe('The Id of the record to update.'),
			newStatus: z
				.number()
				.int()
				.optional()
				.describe(
					'The new record status value to set. One of newStatus or newStatusName must be provided.',
				),
			newStatusName: z
				.string()
				.optional()
				.describe(
					'The new record status name to set the value to. One of newStatus or newStatusName must be provided.',
				),
			statusReason: z
				.string()
				.optional()
				.describe('An optional reason or explanation for the status change.'),
		})
		.refine(
			({ newStatus, newStatusName }) =>
				(newStatus === undefined) !== (newStatusName === undefined),
			'Give newStatus or newStatusName',
		),
	'placements.setStatusMany': z
		.strictObject({
			ids: z
				.array(id)
				.min(1)
				.max(50)
				.describe('The Id(s) of the record(s) to update.'),
			newStatus: z
				.number()
				.int()
				.optional()
				.describe(
					'The new record status value to set. One of newStatus or newStatusName must be provided.',
				),
			newStatusName: z
				.string()
				.optional()
				.describe(
					'The new record status name to set the value to. One of newStatus or newStatusName must be provided.',
				),
			statusReason: z
				.string()
				.optional()
				.describe('An optional reason or explanation for the status change.'),
		})
		.refine(
			({ newStatus, newStatusName }) =>
				(newStatus === undefined) !== (newStatusName === undefined),
			'Give newStatus or newStatusName',
		),
	'placements.getFields': z.strictObject({}),
	'relationships.list': z.strictObject({
		group_code: z
			.number()
			.int()
			.optional()
			.describe(
				'Optional. Only return relationships in this relationship group.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records per page, at most 200. Default: 100.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('The number of records to skip, for paging.'),
		parent_id: id
			.optional()
			.describe(
				'Optional. Only return relationships whose parent (owning) record matches this id.',
			),
		parent_ids: z
			.array(id)
			.min(1)
			.optional()
			.describe(
				'Optional. Only return relationships whose parent (owning) record matches one of these ids, up to 200 ids. Cannot be combined with parent_id.',
			),
		sort_by: z
			.string()
			.optional()
			.describe(
				'Optional. The field to sort by (descending); falls back to ModifiedOn for unknown values.',
			),
		target_id: id
			.optional()
			.describe(
				'Optional. Only return relationships whose target (referenced) record matches this id.',
			),
		type_code: z
			.number()
			.int()
			.optional()
			.describe(
				'Optional. Only return relationships of this relationship type.',
			),
	}),
	'artifactTypes.list': z.strictObject({
		allowed_entity_names: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'A whitelist of entity types allowed as parents for the returned Artifact Types.',
			),
		ids: z
			.array(id)
			.min(1)
			.optional()
			.describe('The Ids of AttachmentTypeEntity to retrieve.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records per page, at most 200. Default: 100.'),
		modified_after: instant
			.optional()
			.describe(
				'AttachmentTypeEntity that have been modified after this date.',
			),
		modified_before: instant
			.optional()
			.describe(
				'AttachmentTypeEntity that have been modified before this date.',
			),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Number of records to offset the retrieve by. It is highly recommended to set sort_by if setting this.',
			),
		sort_by: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Comma separated sort options. Each option is an attribute with an optional direction (e.g., "Name asc"). Default direction of ascending if not provided.',
			),
		system_managed: z
			.boolean()
			.optional()
			.describe(
				'Whether to retrieve system managed or user managed Artifact Types.',
			),
		fields: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Names of the fields to return. Left out, all of them come back.',
			),
		total_count: z
			.boolean()
			.optional()
			.describe('Count all matching records too, in Metadata.TotalRecords.'),
		filter_operator: z
			.enum(['and', 'or'])
			.optional()
			.describe(
				'The logical operator to use when combining filters. Supported values are: and, or. Only one value may be specified; the default value is and if not specified.',
			),
	}),
	'artifacts.list': z.strictObject({
		artifact_type_ids: z
			.array(id)
			.min(1)
			.optional()
			.describe('Filter Artifacts by the specified Artifact types.'),
		content_types: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('Artifacts with matching content types.'),
		file_names: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('Artifacts with matching file names.'),
		form_ids: z
			.array(id)
			.min(1)
			.optional()
			.describe('Filter Artifacts by completed form IDs.'),
		ids: z
			.array(id)
			.min(1)
			.optional()
			.describe('The Ids of Artifacts to retrieve.'),
		is_document: z
			.boolean()
			.optional()
			.describe(
				'Artifacts that are documents. One of is_document or is_image may be provided.',
			),
		is_image: z
			.boolean()
			.optional()
			.describe(
				'Artifacts that are images. One of is_image or is_document may be provided.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records per page, at most 200. Default: 100.'),
		modified_after: instant
			.optional()
			.describe('Artifacts that have been modified after this date.'),
		modified_before: instant
			.optional()
			.describe('Artifacts that have been modified before this date.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Number of records to offset the retrieve by. It is highly recommended to set sort_by if setting this.',
			),
		owners_ids: z
			.array(id)
			.min(1)
			.optional()
			.describe('Artifacts owned by the specified users.'),
		parent_ids: z
			.array(id)
			.min(1)
			.optional()
			.describe('Artifacts for the specified parents.'),
		recent: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Artifacts that have been modified in the last recent minutes.',
			),
		sort_by: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Comma separated sort options. Each option is an attribute with an optional direction (e.g., "FirstName asc"). Default direction of ascending if not provided.',
			),
		fields: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Names of the fields to return. Left out, all of them come back.',
			),
		total_count: z
			.boolean()
			.optional()
			.describe('Count all matching records too, in Metadata.TotalRecords.'),
		filter_operator: z
			.enum(['and', 'or'])
			.optional()
			.describe(
				'The logical operator to use when combining filters. Supported values are: and, or. Only one value may be specified; the default value is and if not specified.',
			),
	}),
	'artifacts.upload': z.strictObject({
		target_entity_name: z
			.string()
			.describe(
				'The name of the type of entity the artifact belongs to; the parent record.',
			),
		target_record_id: id.describe(
			'The Id of the entity the artifact belongs to; the parent record.',
		),
		file: FileInputSchema.describe('The file, up to 25 MB.'),
	}),
	'artifacts.get': z.strictObject({
		id: segment,
		fields: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Names of the fields to return. Left out, all of them come back.',
			),
		total_count: z
			.boolean()
			.optional()
			.describe('Count all matching records too, in Metadata.TotalRecords.'),
		filter_operator: z
			.enum(['and', 'or'])
			.optional()
			.describe(
				'The logical operator to use when combining filters. Supported values are: and, or. Only one value may be specified; the default value is and if not specified.',
			),
	}),
	'artifacts.delete': z.strictObject({
		id: segment.describe('The Id of the record to delete.'),
	}),
	'artifacts.download': z.strictObject({
		id: segment.describe('Id of the Artifact record.'),
		content_mode: z
			.literal([0, 1, 2, 4])
			.optional()
			.describe(
				'Which version of the file: 0 the uploaded file, 1 the PDF made from it, 2 a JPEG thumbnail, 4 the text of the document. 1 and 4 exist for documents only.',
			),
	}),
	'artifacts.uploadPrimaryImage': z.strictObject({
		target_entity_name: z
			.string()
			.describe(
				'The name of the type of entity the artifact belongs to; the parent record.',
			),
		target_record_id: id.describe(
			'The Id of the entity the artifact belongs to; the parent record.',
		),
		file: FileInputSchema.describe('The file, up to 25 MB.'),
	}),
	'artifacts.uploadPrimary': z.strictObject({
		target_entity_name: z
			.string()
			.describe(
				'The name of the type of entity the artifact belongs to; the parent record.',
			),
		target_record_id: id.describe(
			'The Id of the entity the artifact belongs to; the parent record.',
		),
		file: FileInputSchema.describe('The file, up to 25 MB.'),
	}),
	'billableItems.list': z.strictObject({
		amount: z.string().optional().describe('The amount of the Billable Item.'),
		company_ids: z
			.array(id)
			.min(1)
			.optional()
			.describe('List of comma-separated company Ids to filter on.'),
		delivery_type_ids: z
			.array(id)
			.min(1)
			.optional()
			.describe('List of comma-separated delivery type Ids to filter on.'),
		ids: z
			.array(id)
			.min(1)
			.optional()
			.describe('The Ids of BillableItemEntity to retrieve.'),
		invoice_numbers: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'List of comma-separated invoice numbers (not Ids) to filter on.',
			),
		job_ids: z
			.array(id)
			.min(1)
			.optional()
			.describe('List of comma-separated job Ids to filter on..'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records per page, at most 200. Default: 100.'),
		modified_after: instant
			.optional()
			.describe('BillableItemEntity that have been modified after this date.'),
		modified_before: instant
			.optional()
			.describe('BillableItemEntity that have been modified before this date.'),
		name: z.string().optional().describe('The title of the Billable Item.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Number of records to offset the retrieve by. Highly recommended to set a sort_by if setting this',
			),
		quantity: z
			.string()
			.optional()
			.describe('The quantity of the Billable Item.'),
		recent: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Companies that have been modified in the last recent minutes.',
			),
		sort_by: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Comma separated sort options. Each option is an attribute with an optional direction e.g. "FirstName asc". Default direction of ascending if not provided',
			),
		total: z.string().optional().describe('The total of the Billable Item.'),
		transaction_date: instant
			.optional()
			.describe('The date and time of when this transaction occurred.'),
		fields: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Names of the fields to return. Left out, all of them come back.',
			),
		total_count: z
			.boolean()
			.optional()
			.describe('Count all matching records too, in Metadata.TotalRecords.'),
		filter_operator: z
			.enum(['and', 'or'])
			.optional()
			.describe(
				'The logical operator to use when combining filters. Supported values are: and, or. Only one value may be specified; the default value is and if not specified.',
			),
	}),
	'expenseTypes.list': z.strictObject({
		ids: z
			.array(id)
			.min(1)
			.optional()
			.describe('The Ids of Expense Types to retrieve.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records per page, at most 200. Default: 100.'),
		modified_after: instant
			.optional()
			.describe('Expense Types that have been modified after this date.'),
		modified_before: instant
			.optional()
			.describe('Expense Types that have been modified before this date.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Number of records to offset the retrieve by. It is highly recommended to set sort_by if setting this.',
			),
		recent: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Expense Types that have been modified in the last recent minutes',
			),
		sort_by: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Comma separated sort options. Each option is an attribute with an optional direction (e.g., "FirstName asc"). Default direction of ascending if not provided.',
			),
		fields: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Names of the fields to return. Left out, all of them come back.',
			),
		total_count: z
			.boolean()
			.optional()
			.describe('Count all matching records too, in Metadata.TotalRecords.'),
		filter_operator: z
			.enum(['and', 'or'])
			.optional()
			.describe(
				'The logical operator to use when combining filters. Supported values are: and, or. Only one value may be specified; the default value is and if not specified.',
			),
	}),
	'invoices.list': z.strictObject({
		company_ids: z
			.array(id)
			.min(1)
			.optional()
			.describe('List of comma-separated job Ids to filter on.'),
		due_after: instant
			.optional()
			.describe('Filter invoices that are due after this date.'),
		due_before: instant
			.optional()
			.describe('Filter invoices that are due before this date.'),
		ids: z
			.array(id)
			.min(1)
			.optional()
			.describe('The Ids of InvoiceEntity to retrieve.'),
		invoiced_after: instant
			.optional()
			.describe('Filter invoices that are invoiced after this date.'),
		invoiced_before: instant
			.optional()
			.describe('Filter invoices that are invoiced before this date.'),
		invoice_numbers: z
			.array(z.number().int())
			.min(1)
			.optional()
			.describe(
				'List of comma-separated Invoice Numbers/InvoiceId Titles to retrieve records for (Not the PrimaryId).',
			),
		is_late: z
			.boolean()
			.optional()
			.describe('Filter invoices are/are not late.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records per page, at most 200. Default: 100.'),
		modified_after: instant
			.optional()
			.describe('InvoiceEntity that have been modified after this date.'),
		modified_before: instant
			.optional()
			.describe('InvoiceEntity that have been modified before this date.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Number of records to offset the retrieve by. It is highly recommended to set sort_by if setting this.',
			),
		recent: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'InvoiceEntity that have been modified in the lastrecent minutes.',
			),
		recipient_ids: z
			.array(id)
			.min(1)
			.optional()
			.describe('List of comma-separated Recipient Contact Ids to filter on.'),
		sent_after: instant
			.optional()
			.describe('Filter invoices that are first sent after this date.'),
		sent_before: instant
			.optional()
			.describe('Filter invoices that are first sent before this date.'),
		sort_by: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Comma separated sort options. Each option is an attribute with an optional direction (e.g., "FirstName asc"). Default direction of ascending if not provided.',
			),
		statuses: z
			.array(z.number().int())
			.min(1)
			.optional()
			.describe('List of comma-separated status Ids to filter on.'),
		fields: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Names of the fields to return. Left out, all of them come back.',
			),
		total_count: z
			.boolean()
			.optional()
			.describe('Count all matching records too, in Metadata.TotalRecords.'),
		filter_operator: z
			.enum(['and', 'or'])
			.optional()
			.describe(
				'The logical operator to use when combining filters. Supported values are: and, or. Only one value may be specified; the default value is and if not specified.',
			),
	}),
	'invoices.get': z.strictObject({
		id: segment.describe('The Id of the record to retrieve.'),
		fields: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Names of the fields to return. Left out, all of them come back.',
			),
		total_count: z
			.boolean()
			.optional()
			.describe('Count all matching records too, in Metadata.TotalRecords.'),
		filter_operator: z
			.enum(['and', 'or'])
			.optional()
			.describe(
				'The logical operator to use when combining filters. Supported values are: and, or. Only one value may be specified; the default value is and if not specified.',
			),
	}),
	'ledgers.listAccounts': z.strictObject({
		account_types: z
			.array(z.literal([0, 1, 2, 3, 4, 5, 6]))
			.min(1)
			.optional()
			.describe('List of comma-separated account types to filter on."/>'),
		codes: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'List of comma-separated codes to filter on. Generally a number, but could include other alpha characters."/>',
			),
		contra_account_types: z
			.array(z.literal([0, 1, 2, 3, 4, 5, 6]))
			.min(1)
			.optional()
			.describe(
				'List of comma-separated contra accounts types to filter on."/>',
			),
		ids: z
			.array(id)
			.min(1)
			.optional()
			.describe('The Ids of Ledger Accounts to retrieve.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records per page, at most 200. Default: 100.'),
		modified_after: instant
			.optional()
			.describe('Ledger Accounts that have been modified after this date.'),
		modified_before: instant
			.optional()
			.describe('Ledger Accounts that have been modified before this date.'),
		names: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('List of comma-separated names to filter on."/>'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Number of records to offset the retrieve by. Highly recommended to set a sort_by if setting this',
			),
		recent: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Ledger Accounts that have been modified in the last recent minutes.',
			),
		sort_by: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Comma separated sort options. Each option is an attribute with an optional direction e.g. "FirstName asc". Default direction of ascending if not provided',
			),
		fields: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Names of the fields to return. Left out, all of them come back.',
			),
		total_count: z
			.boolean()
			.optional()
			.describe('Count all matching records too, in Metadata.TotalRecords.'),
		filter_operator: z
			.enum(['and', 'or'])
			.optional()
			.describe(
				'The logical operator to use when combining filters. Supported values are: and, or. Only one value may be specified; the default value is and if not specified.',
			),
	}),
	'ledgers.list': z.strictObject({
		company_ids: z
			.array(id)
			.min(1)
			.optional()
			.describe('List of comma-separated compoany Ids to filter on.'),
		credit_amount: z
			.string()
			.optional()
			.describe('The credit amount for the record.'),
		debit_amount: z
			.string()
			.optional()
			.describe('The debit amount for the record.'),
		ids: z
			.array(id)
			.min(1)
			.optional()
			.describe('List of comma-separated Ids to filter on.'),
		invoice_numbers: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'List of comma-separated Invoice Numbers/InvoiceId Titles to retrieve records for (Not the PrimaryId).',
			),
		job_ids: z
			.array(id)
			.min(1)
			.optional()
			.describe('List of comma-separated Job Ids to filter on.'),
		ledger_date: instant
			.optional()
			.describe('The date and time for ledger event.'),
		ledger_event: z
			.literal([0, 1, 2, 3, 4])
			.optional()
			.describe(
				'The LedgerEventOption for the record. 0 = Unknown 1 = InvoiceSent 2 = MemoCreated 3 = InvoiceVoided 4 = PaymentRecognized',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records per page, at most 200. Default: 100.'),
		modified_after: instant
			.optional()
			.describe('Ledger Items that have been modified after this date.'),
		modified_before: instant
			.optional()
			.describe('Ledger Items that have been modified before this date.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Number of records to offset the retrieve by. Highly recommended to set a sort_by if setting this',
			),
		recent: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Companies that have been modified in the last recent minutes.',
			),
		sort_by: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Comma separated sort options. Each option is an attribute with an optional direction e.g. "FirstName asc". Default direction of ascending if not provided',
			),
		transaction_date: instant
			.optional()
			.describe('The date and time of when this transaction occurred.'),
		fields: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Names of the fields to return. Left out, all of them come back.',
			),
		total_count: z
			.boolean()
			.optional()
			.describe('Count all matching records too, in Metadata.TotalRecords.'),
		filter_operator: z
			.enum(['and', 'or'])
			.optional()
			.describe(
				'The logical operator to use when combining filters. Supported values are: and, or. Only one value may be specified; the default value is and if not specified.',
			),
	}),
	'payments.list': z.strictObject({
		company_ids: z
			.array(id)
			.min(1)
			.optional()
			.describe('List of comma-separated compoany Ids to filter on.'),
		debit_account_ids: z
			.array(id)
			.min(1)
			.optional()
			.describe('List of comma-separated debit account Ids to filter on.'),
		ids: z
			.array(id)
			.min(1)
			.optional()
			.describe('The Ids of Payments to retrieve.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records per page, at most 200. Default: 100.'),
		modified_after: instant
			.optional()
			.describe('Payments that have been modified after this date.'),
		modified_before: instant
			.optional()
			.describe('Payments that have been modified before this date.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Number of records to offset the retrieve by. Highly recommended to set a sort_by if setting this',
			),
		payment_methods: z
			.array(z.literal([0, 1, 2, 3, 4, 50, 51]))
			.min(1)
			.optional()
			.describe('List of comma-separated PaymentMethodOption to filter on.'),
		payment_types: z
			.array(z.literal([0, 1]))
			.min(1)
			.optional()
			.describe('List of comma-separated PaymentTypeOption to filter on.'),
		recent: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Payments that have been modified in the last recent minutes.'),
		sort_by: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Comma separated sort options. Each option is an attribute with an optional direction e.g. "FirstName asc". Default direction of ascending if not provided',
			),
		fields: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Names of the fields to return. Left out, all of them come back.',
			),
		total_count: z
			.boolean()
			.optional()
			.describe('Count all matching records too, in Metadata.TotalRecords.'),
		filter_operator: z
			.enum(['and', 'or'])
			.optional()
			.describe(
				'The logical operator to use when combining filters. Supported values are: and, or. Only one value may be specified; the default value is and if not specified.',
			),
	}),
	'payments.recognize': z.strictObject({
		ExternalId: id
			.nullable()
			.optional()
			.describe('Value used to identify the payment like check id'),
		InvoicePaymentOptions: z
			.array(
				z.strictObject({
					Amount: z
						.number()
						.positive()
						.describe('Amount applied to the invoice, more than 0.'),
					ExternalPaymentId: id
						.nullable()
						.optional()
						.describe(
							'Provide the External Payment Id if the payment came from an external accounting system',
						),
					InvoiceId: id.describe('Invoice that this payment is applied to'),
					Note: z
						.string()
						.nullable()
						.optional()
						.describe('Free text note that a user can add about a payment'),
				}),
			)
			.min(1)
			.describe('The invoices this payment is for, each with its amount.'),
		PaymentMethodOption: z
			.literal([0, 1, 2, 3, 4, 51])
			.describe('0 unknown, 1 ACH, 2 cash, 3 check, 4 credit card, 51 other.'),
		ReceivedOn: instant.describe(
			'Time that the payment was recognized. It must be after the invoice was sent Earliest possible date would be the earliest send date of the all invoices in the payment',
		),
	}),
	'payments.recognizeZeroAmount': z
		.strictObject({
			ExternalId: id
				.nullable()
				.optional()
				.describe('Value used to identify the payment like check id'),
			InvoicePaymentOptions: z
				.array(invoicePaymentOptionsInput)
				.describe(
					'List of all the invoice payment options. Need at least one for the payment',
				),
			PaymentMethodOption: z
				.literal([0, 1, 2, 3, 4, 50, 51])
				.describe(
					'Payment method used 0 = Unknown 1 = ACH 2 = Cash 3 = Check 4 = CreditCard 50 = ZeroAmount 51 = Other',
				),
			ReceivedOn: instant.describe(
				'Time that the payment was recognized. It must be after the invoice was sent Earliest possible date would be the earliest send date of the all invoices in the payment',
			),
		})
		.refine(
			({ InvoicePaymentOptions: rows }) =>
				rows.length === 2 &&
				Math.abs(rows[0]!.Amount + rows[1]!.Amount) < 0.005,
			'Give exactly two invoices whose amounts add up to 0',
		),
	'timeTypes.list': z.strictObject({
		ids: z
			.array(id)
			.min(1)
			.optional()
			.describe('The Ids of Time Types to retrieve.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records per page, at most 200. Default: 100.'),
		modified_after: instant
			.optional()
			.describe('Time Types that have been modified after this date.'),
		modified_before: instant
			.optional()
			.describe('Time Types that have been modified before this date.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Number of records to offset the retrieve by. It is highly recommended to set sort_by if setting this.',
			),
		recent: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Time Types that have been modified in the last recent minutes',
			),
		sort_by: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Comma separated sort options. Each option is an attribute with an optional direction (e.g., "FirstName asc"). Default direction of ascending if not provided.',
			),
		fields: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Names of the fields to return. Left out, all of them come back.',
			),
		total_count: z
			.boolean()
			.optional()
			.describe('Count all matching records too, in Metadata.TotalRecords.'),
		filter_operator: z
			.enum(['and', 'or'])
			.optional()
			.describe(
				'The logical operator to use when combining filters. Supported values are: and, or. Only one value may be specified; the default value is and if not specified.',
			),
	}),
	'formRequests.get': z.strictObject({
		form_request_id: id.describe('The Id of the Form Request.'),
		include_layout: z
			.boolean()
			.optional()
			.describe('Whether the form layout should be included in the response.'),
		fields: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Names of the fields to return. Left out, all of them come back.',
			),
		total_count: z
			.boolean()
			.optional()
			.describe('Count all matching records too, in Metadata.TotalRecords.'),
		filter_operator: z
			.enum(['and', 'or'])
			.optional()
			.describe(
				'The logical operator to use when combining filters. Supported values are: and, or. Only one value may be specified; the default value is and if not specified.',
			),
	}),
	'formRequests.resend': z.strictObject({
		form_request_id: id.describe('The identifier of the Form Request.'),
	}),
	'formRequests.revoke': z.strictObject({
		form_request_id: id.describe('The identifier of the Form Request.'),
	}),
	'formRequests.send': z
		.strictObject({
			activityFormId: id
				.optional()
				.describe(
					'The activity form for a form type Form Request. Providing this value will prompt the target to fill out the specified activity form. This value is mutually exclusive with artifactTypeId and only one of the two may be provided.',
				),
			artifactTypeId: id
				.optional()
				.describe(
					'The artifact type for an artifact-type Form Request. Providing this value will prompt the target Contact to upload a document of this type when the email-embedded link is clicked. This value is mutually exclusive with activityFormId and only one of the two may be provided.',
				),
			contactId: id.describe(
				'The Contact to send a Form Request to. This Contact must have a primary email address.',
			),
			message: z
				.string()
				.optional()
				.describe(
					'An optional personalized message to include in the standard Form Request email.',
				),
		})
		.refine(
			({ activityFormId, artifactTypeId }) =>
				(activityFormId === undefined) !== (artifactTypeId === undefined),
			'Give activityFormId or artifactTypeId',
		),
	'forms.listTemplates': z.strictObject({}),
	'forms.listResponses': z.strictObject({
		activity_id: id
			.optional()
			.describe(
				'The identifier of the associated activity.If provided, artifact_id and form_id should not be provided.',
			),
		artifact_id: id
			.optional()
			.describe(
				'The identifier of the Form Request.If provided, form_id and activity_id should not be provided.',
			),
		form_id: id
			.optional()
			.describe(
				'The identifier of the form.If provided, artifact_id and activity_id should not be provided.',
			),
		fields: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Names of the fields to return. Left out, all of them come back.',
			),
		total_count: z
			.boolean()
			.optional()
			.describe('Count all matching records too, in Metadata.TotalRecords.'),
		filter_operator: z
			.enum(['and', 'or'])
			.optional()
			.describe(
				'The logical operator to use when combining filters. Supported values are: and, or. Only one value may be specified; the default value is and if not specified.',
			),
	}),
	'forms.getTemplateLayout': z.strictObject({
		id: segment.describe('The Id of the form template to retrieve.'),
	}),
	'forms.list': z.strictObject({
		completed: z.boolean().optional().describe('Forms that are completed.'),
		form_definition_ids: z
			.array(id)
			.min(1)
			.optional()
			.describe('Forms that use these Form definitions.'),
		form_type_ids: z
			.array(id)
			.min(1)
			.optional()
			.describe('Forms that use Form definitions of these types.'),
		ids: z
			.array(id)
			.min(1)
			.optional()
			.describe('The Ids of Forms to retrieve.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records per page, at most 200. Default: 100.'),
		modified_after: instant
			.optional()
			.describe('Forms that have been modified after this date.'),
		modified_before: instant
			.optional()
			.describe('Forms that have been modified before this date.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Number of records to offset the retrieve by. It is highly recommended to set sort_by if setting this.',
			),
		parent_ids: z
			.array(id)
			.min(1)
			.optional()
			.describe('Forms that are parented by these records.'),
		recent: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Forms that have been modified in the last recent minutes.'),
		regarding_ids: z
			.array(id)
			.min(1)
			.optional()
			.describe('Forms that regard these records.'),
		sort_by: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Comma separated sort options. Each option is an attribute with an optional direction (e.g., "FirstName asc"). Default direction of ascending if not provided.',
			),
		fields: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Names of the fields to return. Left out, all of them come back.',
			),
		total_count: z
			.boolean()
			.optional()
			.describe('Count all matching records too, in Metadata.TotalRecords.'),
		filter_operator: z
			.enum(['and', 'or'])
			.optional()
			.describe(
				'The logical operator to use when combining filters. Supported values are: and, or. Only one value may be specified; the default value is and if not specified.',
			),
	}),
	'worksites.list': z.strictObject({
		account_id: id.optional().describe('Work sites for the specified account.'),
		external_primary_keys: z
			.array(z.string().min(1))
			.min(1)
			.optional()
			.describe('External Primary Keys of Work sites to filter on.'),
		ids: z
			.array(id)
			.min(1)
			.optional()
			.describe('The Ids of work sites to retrieve.'),
		is_address_verified: z
			.boolean()
			.optional()
			.describe('Work sites that have their address verified for payroll.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records per page, at most 200. Default: 100.'),
		modified_after: instant
			.optional()
			.describe('Work sites that have been modified after this date.'),
		modified_before: instant
			.optional()
			.describe('Work sites that have been modified before this date.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Number of records to offset the retrieve by. It is highly recommended to set sort_by if setting this.',
			),
		recent: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Work sites that have been modified in the last recent minutes',
			),
		sort_by: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Comma separated sort options. Each option is an attribute with an optional direction (e.g., "FirstName asc"). Default direction of ascending if not provided.',
			),
		fields: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Names of the fields to return. Left out, all of them come back.',
			),
		total_count: z
			.boolean()
			.optional()
			.describe('Count all matching records too, in Metadata.TotalRecords.'),
		filter_operator: z
			.enum(['and', 'or'])
			.optional()
			.describe(
				'The logical operator to use when combining filters. Supported values are: and, or. Only one value may be specified; the default value is and if not specified.',
			),
	}),
	'worksites.create': z.strictObject({
		Directions: z
			.string()
			.nullable()
			.optional()
			.describe('Written directions on how to reach the worksite.'),
		DressCode: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe('Dress code for the worksite.'),
		ExternalPrimaryKey: z
			.string()
			.nullable()
			.optional()
			.describe(
				'The external Id of a record. Not guaranteed to be globally unique.',
			),
		Name: z.string().nullable().optional().describe('Name of the worksite.'),
		OtherDetails: z
			.string()
			.nullable()
			.optional()
			.describe('Other details about the worksite.'),
		Addresses_Business: createAddressesInput
			.nullable()
			.optional()
			.describe('Address of the worksite.'),
		LegalEntityName: z
			.string()
			.nullable()
			.optional()
			.describe('Legal Entity Name of the worksite for tax purposes.'),
		ParentAccountId: lookupInput
			.nullable()
			.optional()
			.describe('Parent company that this worksite is for.'),
		PhoneNumbers_Main: createPhoneNumbersInput
			.nullable()
			.optional()
			.describe('Phone number for the worksite.'),
		PrimaryContactId: lookupInput
			.nullable()
			.optional()
			.describe('The primary point of contact for the worksite.'),
		WorksiteEIN: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Federal Employment Identification Number of the worksite for tax purposes.',
			),
		WorksiteNumber: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe(
				'Optional number of the worksite for tracking purposes (e.g., Store Number).',
			),
		WorksiteType: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe(
				'General classification of the worksite (e.g., Onsite vs. Remote).',
			),
	}),
	'worksites.get': z.strictObject({
		id: segment.describe('The Id of the record to retrieve.'),
		fields: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Names of the fields to return. Left out, all of them come back.',
			),
		total_count: z
			.boolean()
			.optional()
			.describe('Count all matching records too, in Metadata.TotalRecords.'),
		filter_operator: z
			.enum(['and', 'or'])
			.optional()
			.describe(
				'The logical operator to use when combining filters. Supported values are: and, or. Only one value may be specified; the default value is and if not specified.',
			),
	}),
	'worksites.update': z
		.strictObject({
			id: segment.describe('The Id of the record to update.'),
			Directions: z
				.string()
				.nullable()
				.optional()
				.describe('Written directions on how to reach the worksite.'),
			DressCode: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe('Dress code for the worksite.'),
			ExternalPrimaryKey: z
				.string()
				.nullable()
				.optional()
				.describe(
					'The external Id of a record. Not guaranteed to be globally unique.',
				),
			Name: z.string().nullable().optional().describe('Name of the worksite.'),
			OtherDetails: z
				.string()
				.nullable()
				.optional()
				.describe('Other details about the worksite.'),
			PhoneNumbers_Main: updatePhoneNumbersInput
				.nullable()
				.optional()
				.describe('Phone number for the worksite.'),
			PrimaryContactId: lookupInput
				.nullable()
				.optional()
				.describe('The primary point of contact for the worksite.'),
		})
		.refine(
			(value) => Object.keys(value).length > 1,
			'Give at least one value to change',
		),
	'lists.list': z.strictObject({
		entity_names: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('Lists that contains records of the requested types.'),
		ids: z
			.array(id)
			.min(1)
			.optional()
			.describe('The Ids of Lists to retrieve.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records per page, at most 200. Default: 100.'),
		modified_after: instant
			.optional()
			.describe('Lists that have been modified after this date.'),
		modified_before: instant
			.optional()
			.describe('Lists that have been modified before this date.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Number of records to offset the retrieve by. It is highly recommended to set sort_by if setting this.',
			),
		owner_ids: z
			.array(id)
			.min(1)
			.optional()
			.describe('List of comma-separated owner (user) Ids to filter on.'),
		recent: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Lists that have been modified in the last recent minutes'),
		sort_by: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Comma separated sort options. Each option is an attribute with an optional direction (e.g., "Name asc"). Default direction of ascending if not provided.',
			),
		fields: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Names of the fields to return. Left out, all of them come back.',
			),
		total_count: z
			.boolean()
			.optional()
			.describe('Count all matching records too, in Metadata.TotalRecords.'),
		filter_operator: z
			.enum(['and', 'or'])
			.optional()
			.describe(
				'The logical operator to use when combining filters. Supported values are: and, or. Only one value may be specified; the default value is and if not specified.',
			),
	}),
	'savedSearches.list': z.strictObject({
		entity_names: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('Queries that return records of the requested types.'),
		ids: z
			.array(id)
			.min(1)
			.optional()
			.describe('The Ids of queries to retrieve.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records per page, at most 200. Default: 100.'),
		modified_after: instant
			.optional()
			.describe('Queries that have been modified after this date.'),
		modified_before: instant
			.optional()
			.describe('Queries that have been modified before this date.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Number of records to offset the retrieve by. It is highly recommended to set sort_by if setting this.',
			),
		owner_ids: z
			.array(id)
			.min(1)
			.optional()
			.describe('List of comma-separated owner (user) Ids to filter on.'),
		recent: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Queries that have been modified in the last recent minutes'),
		sort_by: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Comma separated sort options. Each option is an attribute with an optional direction (e.g., "Name asc"). Default direction of ascending if not provided.',
			),
		fields: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Names of the fields to return. Left out, all of them come back.',
			),
		total_count: z
			.boolean()
			.optional()
			.describe('Count all matching records too, in Metadata.TotalRecords.'),
		filter_operator: z
			.enum(['and', 'or'])
			.optional()
			.describe(
				'The logical operator to use when combining filters. Supported values are: and, or. Only one value may be specified; the default value is and if not specified.',
			),
	}),
	'teams.list': z.strictObject({}),
	'applications.list': z.strictObject({
		contact_ids: z
			.array(id)
			.min(1)
			.optional()
			.describe('List of comma-separated contact Ids to filter on.'),
		emails: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('List of comma-separated email addresses to filter on.'),
		ids: z
			.array(id)
			.min(1)
			.optional()
			.describe('List of Application Ids to filter on.'),
		job_ids: z
			.array(id)
			.min(1)
			.optional()
			.describe('List of comma-separated job Ids to filter on.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records per page, at most 200. Default: 100.'),
		modified_after: instant
			.optional()
			.describe(
				'Only select changes that occurred after the given DateTime UTC.',
			),
		modified_before: instant
			.optional()
			.describe(
				'Only select changes that occurred before the given DateTime UTC.',
			),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Number of records to skip for this page before sending back the following records. Defaults to 0.',
			),
		phone_numbers: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('List of comma-separated phone numbers to filter on.'),
		recent: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Only select changes that occurred in the number of minutes prior to UtcNow. This is ignored if either modified_before or modified_after(or both) are specified.',
			),
		sort_by: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Comma-sepoarated list of sort fields and their optional sort direction. The sort direction, if present, is separated by a space from its field,and defaults to asc. If no sort_by is specified, then "ModifiedOn desc" is used.',
			),
		status_ids: z
			.array(id)
			.min(1)
			.optional()
			.describe('List of comma-separated status Ids to filter on.'),
		fields: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Names of the fields to return. Left out, all of them come back.',
			),
		total_count: z
			.boolean()
			.optional()
			.describe('Count all matching records too, in Metadata.TotalRecords.'),
		filter_operator: z
			.enum(['and', 'or'])
			.optional()
			.describe(
				'The logical operator to use when combining filters. Supported values are: and, or. Only one value may be specified; the default value is and if not specified.',
			),
	}),
	'applications.approve': z
		.strictObject({
			applicationId: segment.describe('The Id of the application to approve.'),
			IgnorePossibleMatches: z
				.boolean()
				.optional()
				.describe(
					'If true, any matching contact found is ignored and a new, duplicate contact is created. If false (this is default), duplicate detection rules apply and MatchedContactId is required if a match is found.',
				),
			MatchedContactId: id
				.nullable()
				.optional()
				.describe(
					"The Id of an existing contact that an application corresponds to. Providing this value will merge the applicant's information with the linked contact.",
				),
			Note: z
				.string()
				.nullable()
				.optional()
				.describe(
					'A note to be added to the contact when they are approved. This may be required depending on your account settings.',
				),
		})
		.refine(
			(value) => !(value.MatchedContactId && value.IgnorePossibleMatches),
			'Give MatchedContactId to merge, or IgnorePossibleMatches for a new contact, not both',
		),
	'applications.block': z
		.strictObject({
			applicationId: segment.describe('The Id of the application to block.'),
			IgnorePossibleMatches: z
				.boolean()
				.optional()
				.describe(
					'If true, any matching contact found is ignored and a new, duplicate contact is created. If false (this is default), duplicate detection rules apply and MatchedContactId is required if a match is found.',
				),
			MatchedContactId: id
				.nullable()
				.optional()
				.describe(
					"The Id of an existing contact that an application corresponds to. Providing this value will merge the applicant's information with the linked contact.",
				),
		})
		.refine(
			(value) => !(value.MatchedContactId && value.IgnorePossibleMatches),
			'Give MatchedContactId to merge, or IgnorePossibleMatches for a new contact, not both',
		),
	'applications.findMatches': z.strictObject({
		applicationId: segment.describe(
			'The Id of the application to find matches for.',
		),
	}),
	'applications.reject': z
		.strictObject({
			applicationId: segment.describe('The Id of the application to reject.'),
			IgnorePossibleMatches: z
				.boolean()
				.optional()
				.describe(
					'If true, any matching contact found is ignored and a new, duplicate contact is created. If false (this is default), duplicate detection rules apply and MatchedContactId is required if a match is found.',
				),
			MatchedContactId: id
				.nullable()
				.optional()
				.describe(
					"The Id of an existing contact that an application corresponds to. Providing this value will merge the applicant's information with the linked contact.",
				),
			PassReasonId: id
				.nullable()
				.optional()
				.describe(
					'The Id of the pass reason to associate with the rejection. This is required when the org requires pass reasons.',
				),
			PassReasonNote: z
				.string()
				.nullable()
				.optional()
				.describe('A note to accommodate the pass reason.'),
		})
		.refine(
			(value) => !(value.MatchedContactId && value.IgnorePossibleMatches),
			'Give MatchedContactId to merge, or IgnorePossibleMatches for a new contact, not both',
		),
	'applications.get': z.strictObject({
		id: segment.describe('The Id of the record to retrieve.'),
		fields: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Names of the fields to return. Left out, all of them come back.',
			),
		total_count: z
			.boolean()
			.optional()
			.describe('Count all matching records too, in Metadata.TotalRecords.'),
		filter_operator: z
			.enum(['and', 'or'])
			.optional()
			.describe(
				'The logical operator to use when combining filters. Supported values are: and, or. Only one value may be specified; the default value is and if not specified.',
			),
	}),
	'applications.getFields': z.strictObject({}),
	'losses.list': z.strictObject({
		activity_ids: z
			.array(id)
			.min(1)
			.optional()
			.describe('List of comma-separated Activity Ids to filter on.'),
		company_ids: z
			.array(id)
			.min(1)
			.optional()
			.describe('List of comma-separated compoany Ids to filter on.'),
		ids: z
			.array(id)
			.min(1)
			.optional()
			.describe('List of comma-separated Ids to filter on.'),
		job_ids: z
			.array(id)
			.min(1)
			.optional()
			.describe('List of comma-separated job Ids to filter on.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records per page, at most 200. Default: 100.'),
		loss_reason_ids: z
			.array(id)
			.min(1)
			.optional()
			.describe('List of comma-separated Loss Reason Type Ids to filter on.'),
		modified_after: instant
			.optional()
			.describe('Losses that have been modified after this date.'),
		modified_before: instant
			.optional()
			.describe('Losses that have been modified before this date.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Number of records to offset the retrieve by. Highly recommended to set a sort_by if setting this',
			),
		recent: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Losses that have been modified in the last recent minutes.'),
		sort_by: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Comma separated sort options. Each option is an attribute with an optional direction e.g. "FirstName asc". Default direction of ascending if not provided',
			),
		when: instant.optional().describe('The date/time this Loss has occured.'),
		fields: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Names of the fields to return. Left out, all of them come back.',
			),
		total_count: z
			.boolean()
			.optional()
			.describe('Count all matching records too, in Metadata.TotalRecords.'),
		filter_operator: z
			.enum(['and', 'or'])
			.optional()
			.describe(
				'The logical operator to use when combining filters. Supported values are: and, or. Only one value may be specified; the default value is and if not specified.',
			),
	}),
	'losses.get': z.strictObject({
		id: segment.describe('The Id of the record to retrieve.'),
		fields: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Names of the fields to return. Left out, all of them come back.',
			),
		total_count: z
			.boolean()
			.optional()
			.describe('Count all matching records too, in Metadata.TotalRecords.'),
		filter_operator: z
			.enum(['and', 'or'])
			.optional()
			.describe(
				'The logical operator to use when combining filters. Supported values are: and, or. Only one value may be specified; the default value is and if not specified.',
			),
	}),
	'tagCategories.list': z.strictObject({
		entity_names: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('Tag Categories that are available for these entity types.'),
		ids: z
			.array(id)
			.min(1)
			.optional()
			.describe('The Ids of Tag Categories to retrieve.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records per page, at most 200. Default: 100.'),
		modified_after: instant
			.optional()
			.describe('Tag Categories that have been modified after this date.'),
		modified_before: instant
			.optional()
			.describe('Tag Categories that have been modified before this date.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Number of records to offset the retrieve by. It is highly recommended to set sort_by if setting this.',
			),
		recent: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Tag Categories that have been modified in the last recent minutes',
			),
		sort_by: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Comma separated sort options. Each option is an attribute with an optional direction (e.g., "Name asc"). Default direction of ascending if not provided.',
			),
		fields: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Names of the fields to return. Left out, all of them come back.',
			),
		total_count: z
			.boolean()
			.optional()
			.describe('Count all matching records too, in Metadata.TotalRecords.'),
		filter_operator: z
			.enum(['and', 'or'])
			.optional()
			.describe(
				'The logical operator to use when combining filters. Supported values are: and, or. Only one value may be specified; the default value is and if not specified.',
			),
	}),
	'tagCategories.create': z.strictObject({
		Color: z
			.string()
			.nullable()
			.optional()
			.describe(
				"The hex color value that determines the color of a Tag Category's tags.",
			),
		Name: z
			.string()
			.nullable()
			.optional()
			.describe('The name of a tag category.'),
		AllowedEntityTypes: z
			.array(z.string())
			.nullable()
			.optional()
			.describe('The type(s) of entities a tag category is allowed on.'),
	}),
	'tagCategories.get': z.strictObject({
		id: segment.describe('The Id of the record to retrieve.'),
		fields: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Names of the fields to return. Left out, all of them come back.',
			),
		total_count: z
			.boolean()
			.optional()
			.describe('Count all matching records too, in Metadata.TotalRecords.'),
		filter_operator: z
			.enum(['and', 'or'])
			.optional()
			.describe(
				'The logical operator to use when combining filters. Supported values are: and, or. Only one value may be specified; the default value is and if not specified.',
			),
	}),
	'tags.list': z.strictObject({
		category_ids: z
			.array(id)
			.min(1)
			.optional()
			.describe(
				'Tags that belong to the requested categories. To specify Tags without a category,provide an empty GUID (00000000-0000-0000-0000-000000000000).',
			),
		ids: z.array(id).min(1).optional().describe('The Ids of Tags to retrieve.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records per page, at most 200. Default: 100.'),
		modified_after: instant
			.optional()
			.describe('Tags that have been modified after this date.'),
		modified_before: instant
			.optional()
			.describe('Tags that have been modified before this date.'),
		name: z
			.string()
			.optional()
			.describe(
				'Tags whose name contains this text (case-insensitive substring match).',
			),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Number of records to offset the retrieve by. It is highly recommended to set sort_by if setting this.',
			),
		recent: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Tags that have been modified in the last recent minutes'),
		sort_by: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Comma separated sort options. Each option is an attribute with an optional direction (e.g., "Name asc"). Default direction of ascending if not provided.',
			),
		fields: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Names of the fields to return. Left out, all of them come back.',
			),
		total_count: z
			.boolean()
			.optional()
			.describe('Count all matching records too, in Metadata.TotalRecords.'),
		filter_operator: z
			.enum(['and', 'or'])
			.optional()
			.describe(
				'The logical operator to use when combining filters. Supported values are: and, or. Only one value may be specified; the default value is and if not specified.',
			),
	}),
	'tags.create': z.strictObject({
		Name: z.string().nullable().optional().describe('The name of a tag.'),
		TagCategoryId: lookupInput
			.nullable()
			.optional()
			.describe(
				'The tag category of a tag. This is null for tags with no category.',
			),
	}),
	'tags.get': z.strictObject({
		id: segment.describe('The Id of the record to retrieve.'),
		fields: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Names of the fields to return. Left out, all of them come back.',
			),
		total_count: z
			.boolean()
			.optional()
			.describe('Count all matching records too, in Metadata.TotalRecords.'),
		filter_operator: z
			.enum(['and', 'or'])
			.optional()
			.describe(
				'The logical operator to use when combining filters. Supported values are: and, or. Only one value may be specified; the default value is and if not specified.',
			),
	}),
	'tags.update': z
		.strictObject({
			id: segment.describe('The Id of the record to update.'),
			Name: z.string().nullable().optional().describe('The name of a tag.'),
		})
		.refine(
			(value) => Object.keys(value).length > 1,
			'Give at least one value to change',
		),
	'workflowStatuses.getBusinessDevelopmentRules': z.strictObject({
		workflowStageId: segment.describe(
			'The ID of the Business Development Workflow Stage to retrieve rules for.',
		),
	}),
	'workflowStatuses.getEmploymentSearchRules': z.strictObject({
		workflowStageId: segment.describe(
			'The ID of the Employment Search Workflow Stage to retrieve rules for.',
		),
	}),
	'workflowStatuses.getRecruitingRules': z.strictObject({
		workflowStageId: segment.describe(
			'The ID of the Recruiting Workflow Stage to retrieve rules for.',
		),
	}),
	'workflowStatuses.getSalesRules': z.strictObject({
		workflowStageId: segment.describe(
			'The ID of the Sales Workflow Stage to retrieve rules for.',
		),
	}),
	'workflowStatuses.list': z.strictObject({
		external_primary_keys: z
			.array(z.string().min(1))
			.min(1)
			.optional()
			.describe('External Primary Keys of Workflow Statuses to filter on.'),
		ids: z
			.array(id)
			.min(1)
			.optional()
			.describe('The Ids of Workflow Statuses to retrieve.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records per page, at most 200. Default: 100.'),
		modified_after: instant
			.optional()
			.describe('Workflow Statuses that have been modified after this date.'),
		modified_before: instant
			.optional()
			.describe('Workflow Statuses that have been modified before this date.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Number of records to offset the retrieve by. It is highly recommended to set sort_by if setting this.',
			),
		recent: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Workflow Statuses that have been modified in the last recent minutes',
			),
		sort_by: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Comma separated sort options. Each option is an attribute with an optional direction (e.g., "FirstName asc"). Default direction of ascending if not provided.',
			),
		workflow_type_ids: z
			.array(id)
			.min(1)
			.optional()
			.describe(
				'The Workflow type to limit results to.Possible values are: Recruiting = F6EF012F-998D-4132-B38B-A17A00B2B958 EmploymentSearch = 07DF70FE-C56E-4EC5-B656-A22000D149EF Sales = 56544447-B7A1-40D9-BAAF-A6B000FACCC7 BusinessDevelopment = 0027E210-1E59-4715-A19C-B13B00EB4FB0',
			),
		fields: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Names of the fields to return. Left out, all of them come back.',
			),
		total_count: z
			.boolean()
			.optional()
			.describe('Count all matching records too, in Metadata.TotalRecords.'),
		filter_operator: z
			.enum(['and', 'or'])
			.optional()
			.describe(
				'The logical operator to use when combining filters. Supported values are: and, or. Only one value may be specified; the default value is and if not specified.',
			),
	}),
	'workflowStatuses.get': z.strictObject({
		id: segment.describe('The Id of the record to retrieve.'),
		fields: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Names of the fields to return. Left out, all of them come back.',
			),
		total_count: z
			.boolean()
			.optional()
			.describe('Count all matching records too, in Metadata.TotalRecords.'),
		filter_operator: z
			.enum(['and', 'or'])
			.optional()
			.describe(
				'The logical operator to use when combining filters. Supported values are: and, or. Only one value may be specified; the default value is and if not specified.',
			),
	}),
};

export const crelateEndpointOutputSchemas = {
	'activities.list': z.looseObject({
		Data: z.array(retrieveActivitiesReply).nullable(),
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'activities.create': z.looseObject({
		Data: text,
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'activities.get': z.looseObject({
		Data: retrieveActivitiesReply.nullable(),
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'activities.update': z.looseObject({
		Data: flag,
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'activities.delete': z.looseObject({
		Data: flag,
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'activities.getFields': z.looseObject({
		Data: entityInfoReply.nullable(),
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'activityTypes.list': z.looseObject({
		Data: z.array(retrieveActivityTypesReply).nullable(),
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'emails.list': z.looseObject({
		Data: z.array(retrieveEmailsReply).nullable(),
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'emails.create': z.looseObject({
		Data: text,
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'emails.get': z.looseObject({
		Data: retrieveEmailsReply.nullable(),
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'notes.list': z.looseObject({
		Data: z.array(retrieveNotesReply).nullable(),
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'notes.create': z.looseObject({
		Data: text,
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'notes.get': z.looseObject({
		Data: retrieveNotesReply.nullable(),
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'notes.update': z.looseObject({
		Data: flag,
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'notes.delete': z.looseObject({
		Data: flag,
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'tasks.list': z.looseObject({
		Data: z.array(retrieveTasksReply).nullable(),
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'tasks.create': z.looseObject({
		Data: text,
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'tasks.get': z.looseObject({
		Data: retrieveTasksReply.nullable(),
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'tasks.update': z.looseObject({
		Data: flag,
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'tasks.delete': z.looseObject({
		Data: flag,
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'account.getOrganization': z.looseObject({
		Data: retrieveOrganizationsReply.nullable(),
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'users.list': z.looseObject({
		Data: z.array(retrieveUsersReply).nullable(),
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'users.get': z.looseObject({
		Data: retrieveUsersReply.nullable(),
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'account.get': z.looseObject({
		Data: retrieveUsersReply.nullable(),
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'webhooks.list': z.looseObject({
		Data: z.array(retrieveWebhooksReply).nullable(),
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'webhooks.create': z.looseObject({
		Data: text,
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'webhooks.get': z.looseObject({
		Data: retrieveWebhooksReply.nullable(),
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'webhooks.delete': z.looseObject({
		Data: flag,
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'webhooks.listDefinitions': z.looseObject({
		Data: z.array(webhookDefinitionReply).nullable(),
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'academicHonors.list': z.looseObject({
		Data: z.array(retrieveAcademicHonorsReply).nullable(),
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'academicHonors.create': z.looseObject({
		Data: text,
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'accreditations.list': z.looseObject({
		Data: z.array(retrieveAccreditationsReply).nullable(),
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'accreditations.create': z.looseObject({
		Data: text,
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'accreditingInstitutions.list': z.looseObject({
		Data: z.array(retrieveAccreditingInstitutionsReply).nullable(),
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'accreditingInstitutions.create': z.looseObject({
		Data: text,
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'companies.list': z.looseObject({
		Data: z.array(retrieveCompaniesReply).nullable(),
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'companies.create': z.looseObject({
		Data: text,
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'companies.listContacts': z.looseObject({
		Data: z.array(retrieveContactsReply).nullable(),
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'companies.get': z.looseObject({
		Data: retrieveCompaniesReply.nullable(),
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'companies.update': z.looseObject({
		Data: flag,
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'companies.replaceTags': z.looseObject({
		Data: flag,
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'companies.delete': z.looseObject({
		Data: flag,
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'companies.createMany': z.looseObject({
		Data: z.array(text).nullable(),
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'companies.updateMany': z.looseObject({
		Data: flag,
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'companies.deleteMany': z.looseObject({
		Data: flag,
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'companies.setStatus': z.looseObject({
		Data: flag,
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'companies.setStatusMany': z.looseObject({
		Data: flag,
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'companies.getFields': z.looseObject({
		Data: entityInfoReply.nullable(),
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'companies.listInList': z.looseObject({
		Data: z.array(retrieveCompaniesReply).nullable(),
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'companies.search': z.looseObject({
		Data: z.array(globalSearchResultReply).nullable(),
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'companySources.list': z.looseObject({
		Data: z.array(retrieveCompanySourcesReply).nullable(),
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'contactSources.list': z.looseObject({
		Data: z.array(retrieveContactSourcesReply).nullable(),
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'contactSources.create': z.looseObject({
		Data: text,
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'contactSources.get': z.looseObject({
		Data: retrieveContactSourcesReply.nullable(),
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'contactSources.update': z.looseObject({
		Data: flag,
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'contactSources.delete': z.looseObject({
		Data: flag,
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'contacts.list': z.looseObject({
		Data: z.array(retrieveContactsReply).nullable(),
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'contacts.create': z.looseObject({
		Data: text,
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'contacts.get': z.looseObject({
		Data: retrieveContactsReply.nullable(),
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'contacts.update': z.looseObject({
		Data: flag,
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'contacts.replaceTags': z.looseObject({
		Data: flag,
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'contacts.delete': z.looseObject({
		Data: flag,
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'contacts.createMany': z.looseObject({
		Data: z.array(text).nullable(),
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'contacts.updateMany': z.looseObject({
		Data: flag,
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'contacts.deleteMany': z.looseObject({
		Data: flag,
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'contacts.setStatus': z.looseObject({
		Data: flag,
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'contacts.setStatusMany': z.looseObject({
		Data: flag,
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'contacts.listStageHistory': z.looseObject({
		Data: z.array(contactWorkflowHistoryDetailReply).nullable(),
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'contacts.getFields': z.looseObject({
		Data: entityInfoReply.nullable(),
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'contacts.listInList': z.looseObject({
		Data: z.array(retrieveContactsReply).nullable(),
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'contacts.search': z.looseObject({
		Data: z.array(globalSearchResultReply).nullable(),
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'countries.list': z.looseObject({
		Data: z.array(retrieveCountriesReply).nullable(),
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'picklistItems.list': z.looseObject({
		Data: z.array(retrieveCustomPicklistItemsReply).nullable(),
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'picklistItems.create': z.looseObject({
		Data: text,
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'picklistItems.update': z.looseObject({
		Data: flag,
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'picklistItems.delete': z.looseObject({
		Data: flag,
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'picklists.list': z.looseObject({
		Data: z.array(retrieveCustomPicklistSetsReply).nullable(),
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'jobTitles.list': z.looseObject({
		Data: z.array(retrieveJobTitlesReply).nullable(),
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'jobTypes.list': z.looseObject({
		Data: z.array(retrieveJobTypesReply).nullable(),
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'jobs.list': z.looseObject({
		Data: z.array(retrieveJobsReply).nullable(),
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'jobs.create': z.looseObject({
		Data: text,
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'jobs.get': z.looseObject({
		Data: retrieveJobsReply.nullable(),
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'jobs.update': z.looseObject({
		Data: flag,
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'jobs.replaceTags': z.looseObject({
		Data: flag,
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'jobs.delete': z.looseObject({
		Data: flag,
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'jobs.addCandidate': z.looseObject({
		Data: flag,
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'jobs.addCandidates': z.looseObject({
		Data: flag,
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'jobs.moveCandidate': z.looseObject({
		Data: flag,
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'jobs.removeCandidate': z.looseObject({
		Data: flag,
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'jobs.listCandidateHistory': z.looseObject({
		Data: z.array(contactWorkflowHistoryDetailReply).nullable(),
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'jobs.updatePosting': z.looseObject({
		Data: flag,
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'jobs.removePosting': z.looseObject({
		Data: flag,
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'jobs.createApplyLink': z.looseObject({
		Data: text.nullable(),
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'jobs.createMany': z.looseObject({
		Data: z.array(text).nullable(),
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'jobs.updateMany': z.looseObject({
		Data: flag,
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'jobs.deleteMany': z.looseObject({
		Data: flag,
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'jobs.listStageHistory': z.looseObject({
		Data: z.array(jobWorkflowHistoryDetailReply).nullable(),
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'jobs.getFields': z.looseObject({
		Data: entityInfoReply.nullable(),
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'jobs.listInList': z.looseObject({
		Data: z.array(retrieveJobsReply).nullable(),
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'jobs.searchPostings': z.looseObject({
		Data: z.array(retrieveJobsReply).nullable(),
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'jobs.search': z.looseObject({
		Data: z.array(globalSearchResultReply).nullable(),
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'lossReasons.list': z.looseObject({
		Data: z.array(retrieveLossReasonTypesReply).nullable(),
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'opportunityTypes.list': z.looseObject({
		Data: z.array(retrieveOpportunityTypesReply).nullable(),
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'passReasons.list': z.looseObject({
		Data: z.array(retrievePassReasonTypesReply).nullable(),
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'placements.list': z.looseObject({
		Data: z.array(retrievePlacementsReply).nullable(),
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'placements.get': z.looseObject({
		Data: retrievePlacementsReply.nullable(),
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'placements.setStatus': z.looseObject({
		Data: flag,
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'placements.setStatusMany': z.looseObject({
		Data: flag,
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'placements.getFields': z.looseObject({
		Data: entityInfoReply.nullable(),
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'relationships.list': z.looseObject({
		Data: z.array(relationshipInfoReply).nullable(),
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'artifactTypes.list': z.looseObject({
		Data: z.array(retrieveArtifactTypesReply).nullable(),
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'artifacts.list': z.looseObject({
		Data: z.array(retrieveArtifactsReply).nullable(),
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'artifacts.upload': z.looseObject({
		Data: text,
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'artifacts.get': z.looseObject({
		Data: retrieveArtifactsReply.nullable(),
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'artifacts.delete': z.looseObject({
		Data: flag,
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'artifacts.download': FileOutputSchema,
	'artifacts.uploadPrimaryImage': z.looseObject({
		Data: text,
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'artifacts.uploadPrimary': z.looseObject({
		Data: text,
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'billableItems.list': z.looseObject({
		Data: z.array(retrieveBillableItemsReply).nullable(),
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'expenseTypes.list': z.looseObject({
		Data: z.array(retrieveExpenseTypesReply).nullable(),
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'invoices.list': z.looseObject({
		Data: z.array(retrieveInvoicesReply).nullable(),
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'invoices.get': z.looseObject({
		Data: retrieveInvoicesReply.nullable(),
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'ledgers.listAccounts': z.looseObject({
		Data: z.array(retrieveLedgerAccountsReply).nullable(),
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'ledgers.list': z.looseObject({
		Data: z.array(retrieveLedgersReply).nullable(),
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'payments.list': z.looseObject({
		Data: z.array(retrievePaymentsReply).nullable(),
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'payments.recognize': z.looseObject({
		Data: text,
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'payments.recognizeZeroAmount': z.looseObject({
		Data: text,
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'timeTypes.list': z.looseObject({
		Data: z.array(retrieveTimeTypesReply).nullable(),
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'formRequests.get': z.looseObject({
		Data: getFormResultReply.nullable(),
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'formRequests.resend': z.looseObject({
		Data: sendEmailResponseReply.nullable(),
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'formRequests.revoke': z.looseObject({
		Data: flag,
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'formRequests.send': z.looseObject({
		Data: text,
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'forms.listTemplates': z.looseObject({
		Data: formRequestTemplatesReply.nullable(),
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'forms.listResponses': z.looseObject({
		Data: z.array(formResponseReply).nullable(),
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'forms.getTemplateLayout': z.looseObject({
		Data: formReply.nullable(),
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'forms.list': z.looseObject({
		Data: z.array(retrieveFormsReply).nullable(),
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'worksites.list': z.looseObject({
		Data: z.array(retrieveWorksitesReply).nullable(),
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'worksites.create': z.looseObject({
		Data: text,
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'worksites.get': z.looseObject({
		Data: retrieveWorksitesReply.nullable(),
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'worksites.update': z.looseObject({
		Data: flag,
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'lists.list': z.looseObject({
		Data: z.array(retrieveViewsReply).nullable(),
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'savedSearches.list': z.looseObject({
		Data: z.array(retrieveViewsReply).nullable(),
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'teams.list': z.looseObject({
		Data: allTeamsReply.nullable(),
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'applications.list': z.looseObject({
		Data: z.array(retrieveApplicationsReply).nullable(),
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'applications.approve': z.looseObject({
		Data: applicationProcessResultReply.nullable(),
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'applications.block': z.looseObject({
		Data: applicationProcessResultReply.nullable(),
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'applications.findMatches': z.looseObject({
		Data: z.array(applicationMatchDetailsReply).nullable(),
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'applications.reject': z.looseObject({
		Data: applicationProcessResultReply.nullable(),
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'applications.get': z.looseObject({
		Data: retrieveApplicationsReply.nullable(),
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'applications.getFields': z.looseObject({
		Data: entityInfoReply.nullable(),
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'losses.list': z.looseObject({
		Data: z.array(retrieveLossesReply).nullable(),
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'losses.get': z.looseObject({
		Data: retrieveLossesReply.nullable(),
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'tagCategories.list': z.looseObject({
		Data: z.array(retrieveTagCategoriesReply).nullable(),
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'tagCategories.create': z.looseObject({
		Data: text,
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'tagCategories.get': z.looseObject({
		Data: retrieveTagCategoriesReply.nullable(),
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'tags.list': z.looseObject({
		Data: z.array(retrieveTagsReply).nullable(),
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'tags.create': z.looseObject({
		Data: text,
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'tags.get': z.looseObject({
		Data: retrieveTagsReply.nullable(),
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'tags.update': z.looseObject({
		Data: flag,
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'workflowStatuses.getBusinessDevelopmentRules': z.looseObject({
		Data: businessDevelopmentWorkflowStageRulesReply.nullable(),
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'workflowStatuses.getEmploymentSearchRules': z.looseObject({
		Data: employmentSearchWorkflowStageRulesReply.nullable(),
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'workflowStatuses.getRecruitingRules': z.looseObject({
		Data: recruitingWorkflowStageRulesReply.nullable(),
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'workflowStatuses.getSalesRules': z.looseObject({
		Data: salesWorkflowStageRulesReply.nullable(),
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'workflowStatuses.list': z.looseObject({
		Data: z.array(retrieveWorkflowStatusesReply).nullable(),
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
	'workflowStatuses.get': z.looseObject({
		Data: retrieveWorkflowStatusesReply.nullable(),
		Errors: z.array(crelateErrorDetailsReply).nullish(),
		Metadata: crelateResponseMetadataReply.nullish(),
	}),
};
