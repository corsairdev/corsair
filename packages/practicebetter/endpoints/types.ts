import { FileOutputSchema } from 'corsair/http';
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
// Left open: the reference gives no fields for these, or they repeat a record that is described elsewhere.
const open = z.json();
// Named values that differ per account.
const map = z.record(z.string(), z.json());

const day = z.iso.date({ error: 'Give a day such as 2026-12-01' });
/** A time without a zone could be meant for another place, so the zone is required. */
const moment = z.iso.datetime({
	offset: true,
	error: 'Give a time with its zone, such as 2026-12-01T15:00:00Z',
});
const hookAddress = z.url({
	protocol: /^https$/,
	error: 'Give a public https address',
});
/** The answer is the id alone. A word such as "Failed" is none. */
const newId = z.string().regex(/^[\w-]{8,}$/);
/** Says which form could not be sent. All other forms went out. */
const sentForms = z.strictObject({
	errorCode: text.nullish(),
	externalFormErrorMessage: text.nullish(),
});

const clientPackageCourseDetailsFragmentInput = z.strictObject({
	courseId: id.describe('The unique identifier of the program.'),
});
const moneyInput = z.strictObject({
	amount: z.number().int().min(0).describe('The amount in cents.'),
	currency: z.string().describe('Currency, such as usd.'),
});
const clientRecordNotificationOptionsInput = z.strictObject({
	ignoreClientInviteRestriction: z
		.boolean()
		.optional()
		.describe(
			'true to tell the client although they were not invited to the client portal.',
		),
});
const clientPackageServiceDetailsFragmentInput = z.strictObject({
	isFirstBooking: z
		.boolean()
		.optional()
		.describe('True when the client can book this service at purchase.'),
	isFirstBookingMandatory: z
		.boolean()
		.optional()
		.describe(
			'True when the client must book this service at the time of purchase. Only one service in a package can be mandatory.',
		),
	serviceId: id.describe('The unique identifier of the service.'),
	sessionLimit: z
		.number()
		.int()
		.min(0)
		.optional()
		.describe(
			'How many sessions of this service are in the package. 0 or nothing means no limit.',
		),
});
const tagUpdateActionInput = z.strictObject({
	actionType: z
		.enum(['add', 'remove', 'set', 'removeall'])
		.describe(
			"How to apply tagIds to the record. Possible values are add (adds the tags) remove (removes the tags) set (replaces the record's tags with tagIds) removeall (removes all tags from the record).",
		),
	tagIds: z
		.array(id)
		.min(1)
		.optional()
		.describe('Ids from tags.list. Leave it out for removeall.'),
});
const addressInput = z.strictObject({
	country: z
		.string()
		.max(3)
		.optional()
		.describe(
			'ISO 3166 Alpha-2 country code (e.g. US, AU, GB). See https://www.iban.com/country-codes for the complete list.',
		),
	floor: z
		.string()
		.max(20)
		.optional()
		.describe('The floor number within a building.'),
	locality: z.string().max(40).optional().describe('The city or town name.'),
	postalCode: z.string().max(15).optional().describe('The postal or ZIP code.'),
	region: z
		.string()
		.max(40)
		.optional()
		.describe('The state, province, or region name.'),
	street: z
		.string()
		.max(100)
		.optional()
		.describe('The street address line (e.g. 123 Main St).'),
	unit: z
		.string()
		.max(20)
		.optional()
		.describe('The suite, apartment, or unit number (e.g. Suite 200, Apt 4B).'),
});
const emergencyContactInput = z.strictObject({
	address: addressInput.optional(),
	dayOfBirth: day.optional(),
	emailAddress: z
		.string()
		.max(100)
		.optional()
		.describe("The emergency contact's email address."),
	firstName: z.string().max(50).describe("The emergency contact's first name."),
	genderIdentity: z
		.string()
		.optional()
		.describe(
			"The emergency contact's gender identity. Possible values are Man/Boy Woman/Girl Non-binary Agender Genderfluid Genderqueer Prefer not to say, or a custom value. Null if not set.",
		),
	homePhone: z
		.string()
		.max(20)
		.optional()
		.describe("The emergency contact's home phone number."),
	id: id
		.optional()
		.describe(
			'The unique identifier of the Emergency Contact (only relevant when updating - omit for create).',
		),
	lastName: z.string().max(50).describe("The emergency contact's last name."),
	maritalStatus: z
		.enum([
			'single',
			'commonlaw',
			'married',
			'partnered',
			'separated',
			'divorced',
			'widowed',
		])
		.optional()
		.describe(
			"The emergency contact's marital status. Possible values are single commonlaw married partnered separated divorced widowed.",
		),
	mobilePhone: z
		.string()
		.max(20)
		.optional()
		.describe("The emergency contact's mobile phone number."),
	occupation: z
		.string()
		.max(100)
		.optional()
		.describe("The emergency contact's occupation."),
	relationship: z
		.string()
		.max(50)
		.optional()
		.describe(
			"The emergency contact's relationship to the client (e.g. Spouse, Parent, Friend).",
		),
	title: z
		.string()
		.max(50)
		.optional()
		.describe("The emergency contact's title or honorific."),
	workHoursPerWeek: z
		.number()
		.optional()
		.describe("The emergency contact's typical work hours per week."),
});
const healthcareProviderInput = z.strictObject({
	address: addressInput.optional(),
	emailAddress: z
		.string()
		.max(100)
		.optional()
		.describe("The healthcare provider's email address."),
	faxNumber: z
		.string()
		.max(20)
		.optional()
		.describe("The healthcare provider's fax number."),
	firstName: z
		.string()
		.max(50)
		.describe("The healthcare provider's first name."),
	id: id
		.optional()
		.describe(
			'The unique identifier of the Health Care Provider (only relevant when updating - omit for create).',
		),
	lastName: z.string().max(50).describe("The healthcare provider's last name."),
	licenseNumber: z
		.string()
		.max(100)
		.optional()
		.describe(
			"The provider's license number corresponding to the license type.",
		),
	licenseType: z
		.string()
		.optional()
		.describe(
			'The type of license held by the provider (e.g. State License Number, UPIN). US-specific superbill field.',
		),
	mobilePhone: z
		.string()
		.max(20)
		.optional()
		.describe("The healthcare provider's mobile phone number."),
	npiNumber: z
		.string()
		.optional()
		.describe(
			"The provider's National Provider Identifier (NPI) number. US-specific field used on superbills and insurance claims.",
		),
	occupation: z
		.string()
		.max(100)
		.optional()
		.describe(
			"The healthcare provider's occupation or professional role (e.g. Physician, Naturopath, Chiropractor).",
		),
	referringProviderType: z
		.enum(['DN', 'DK', 'DQ', 'other'])
		.optional()
		.describe(
			"The role of this provider in relation to the client's care. US-specific superbill field. Possible values are DN (Referring Provider), DK (Ordering Provider), DQ (Supervising Provider), or other.",
		),
	title: z
		.string()
		.max(50)
		.optional()
		.describe(
			"The healthcare provider's professional title or honorific (e.g. Dr, MD, ND).",
		),
	workPhone: z
		.string()
		.max(20)
		.optional()
		.describe("The healthcare provider's work phone number."),
});
const externalInsuranceCoverageOptionInput = z.strictObject({
	note: z
		.string()
		.optional()
		.describe(
			'A note about the coverage option, e.g. "SPECIALIST", "ADDITIONAL VISITS AVAILABLE BASED ON MEDICAL NECESSITY REVIEW REHABILITATIVE".',
		),
	type: z
		.string()
		.optional()
		.describe(
			'Coverage option\'s type, e.g. "Commercial Out of Pocket (Stop Loss)", "Deductible".',
		),
	value: z
		.string()
		.optional()
		.describe(
			'Coverage option\'s value for a given period. May combine a percentage, dollar amount, and/or quantity with a period description, e.g. "$0.00 Year to Date", "50% Visit", "30 Remaining", or "$999999.99 30 Remaining".',
		),
});
const externalInsuranceCoverageDetailInput = z.strictObject({
	coverageOptions: z
		.array(externalInsuranceCoverageOptionInput)
		.optional()
		.describe(
			'The benefit details for this coverage level (e.g. deductible remaining, out-of-pocket maximum). Null or empty if none are set.',
		),
	level: z
		.string()
		.optional()
		.describe(
			'The coverage level, optionally suffixed with a network/status qualifier (e.g. Individual, Family, Family In-Plan-Network). Null if not set.',
		),
});
const externalInsuranceCoverageInput = z.strictObject({
	address: addressInput.optional(),
	dateOfLastUpdate: day.optional(),
	description: z
		.string()
		.optional()
		.describe("Entity's description (e.g. payer)."),
	name: z
		.string()
		.optional()
		.describe("The name of the entity, e.g. the payer's name."),
	note: z
		.string()
		.optional()
		.describe(
			'Notes for the coverage entity (e.g. FUNDING TYPE = FULLY INSURED).',
		),
	website: z.string().optional().describe("Entity's website."),
});
const externalInsuranceCoverageInfoInput = z.strictObject({
	coverageName: z
		.string()
		.optional()
		.describe('The name of the coverage plan. Null if not set.'),
	entity: externalInsuranceCoverageInput.optional(),
	type: z
		.string()
		.optional()
		.describe(
			'The insurance type combined with the coverage status (e.g. (Commercial) Active Coverage). Null if not set.',
		),
});
const externalInsuranceCoverageInput2 = z.strictObject({
	benefitCode: z
		.string()
		.optional()
		.describe('The benefit code for the coverage (e.g. 30). Null if not set.'),
	coverageDetails: z
		.array(externalInsuranceCoverageDetailInput)
		.optional()
		.describe(
			'List of coverage details containing the coverage level and the benefit details. Null or empty if none are set.',
		),
	coverageInfo: externalInsuranceCoverageInfoInput.optional(),
	serviceType: z
		.string()
		.optional()
		.describe(
			'The type of coverage or provided service (e.g. Chiropractic, Hospital, Physical Therapy). Null if not set.',
		),
});
const externalInsurancePlanInput = z.strictObject({
	groupNumber: z
		.string()
		.optional()
		.describe(
			'The group number associated with the insurance plan. Null if not set.',
		),
	insuranceCoverages: z
		.array(externalInsuranceCoverageInput2)
		.optional()
		.describe(
			'List of all insurance plan coverages. Null or empty if none are set.',
		),
	insuranceNumber: z
		.string()
		.optional()
		.describe(
			"The insured individual's insurance/member number. Null if not set.",
		),
	insuredAddress: addressInput.optional(),
	insuredDateOfBirth: day.optional(),
	insuredFirstName: z
		.string()
		.optional()
		.describe(
			'First name of the insured individual on the external insurance plan. Null if not set.',
		),
	insuredGender: z
		.string()
		.optional()
		.describe(
			'Gender of the insured individual, as reported by the external insurance provider. Null if not set.',
		),
	insuredLastName: z
		.string()
		.optional()
		.describe(
			'Last name of the insured individual on the external insurance plan. Null if not set.',
		),
	planBeginDate: day.optional(),
	planEndDate: day.optional(),
	planNumber: z
		.string()
		.optional()
		.describe(
			'The plan number for the external insurance plan. Null if not set.',
		),
	resultDate: day.optional(),
});
const healthInsurancePayerInput = z.strictObject({
	address: addressInput.optional(),
	claimsUrl: z
		.string()
		.max(1000)
		.optional()
		.describe(
			'The URL used to submit insurance claims to this Payer. Null if not set.',
		),
	externalId: id
		.optional()
		.describe(
			'An external identifier for this Payer, used to cross-reference the payer in third-party insurance systems. Null if not set.',
		),
	faxNumber: z
		.string()
		.max(20)
		.optional()
		.describe("The Payer's fax number. Null if not set."),
	id: id
		.optional()
		.describe(
			'The unique identifier of the Payer (only relevant when updating - omit for create).',
		),
	name: z
		.string()
		.max(100)
		.optional()
		.describe("The Payer's name. Null if not set."),
	phoneNumber: z
		.string()
		.max(20)
		.optional()
		.describe("The Payer's phone number. Null if not set."),
});
const healthInsurancePolicyInput = z.strictObject({
	address: addressInput.optional(),
	coPayment: z
		.number()
		.optional()
		.describe('The co-payment amount required under this policy.'),
	coverageType: z
		.enum([
			'medicare',
			'medicaid',
			'tricare',
			'champva',
			'group',
			'fecablklung',
			'other',
		])
		.optional()
		.describe(
			'The type of health insurance coverage. Possible values are medicare medicaid tricare champva group fecablklung other.',
		),
	dayOfBirth: day.optional(),
	deductible: z
		.number()
		.optional()
		.describe('The deductible amount required under this policy.'),
	externalInsurancePlan: externalInsurancePlanInput.optional(),
	firstName: z
		.string()
		.max(50)
		.optional()
		.describe("The policy holder's first name."),
	genderIdentity: z
		.string()
		.optional()
		.describe(
			"The policyholder's gender identity. Possible values are Man/Boy Woman/Girl Non-binary Agender Genderfluid Genderqueer Prefer not to say, or a custom value. Null if not set.",
		),
	groupId: id.optional().describe('The insurance group ID.'),
	holderType: z
		.enum(['self', 'spouse', 'parent', 'other'])
		.optional()
		.describe(
			"The policyholder's relationship to the client. Possible values are self spouse parent other.",
		),
	id: id
		.optional()
		.describe(
			'The unique identifier of the Health Insurance Policy (only relevant when updating - omit for create).',
		),
	lastName: z
		.string()
		.max(50)
		.optional()
		.describe("The policy holder's last name."),
	memberId: id
		.optional()
		.describe("The policy holder's member ID on the insurance plan."),
	payer: healthInsurancePayerInput.optional(),
	phoneNumber: z
		.string()
		.max(20)
		.optional()
		.describe("The policy holder's phone number."),
	planId: id.optional().describe('The insurance plan ID.'),
	region: z
		.string()
		.optional()
		.describe(
			'The country the insurance policy is issued in. Possible values are us.',
		),
});
const clientRecordHealthInsuranceProfileInput = z.strictObject({
	id: id
		.optional()
		.describe(
			'The unique identifier of the Health Insurance Profile (only relevant when updating - omit for create).',
		),
	policies: z
		.array(healthInsurancePolicyInput)
		.optional()
		.describe(
			'The list of insurance policies on file for this client record. Null or empty if none are set.',
		),
});
const contactPersonInput = z.strictObject({
	address: addressInput.optional(),
	emailAddress: z
		.string()
		.optional()
		.describe("The contact person's email address."),
	firstName: z.string().max(50).describe("The contact person's first name."),
	lastName: z.string().max(50).describe("The contact person's last name."),
	phoneNumber: z
		.string()
		.max(20)
		.optional()
		.describe("The contact person's phone number."),
	preferredName: z
		.string()
		.optional()
		.describe(
			"The contact person's preferred name, used in place of their first name where set.",
		),
});
const newClientProfileInput = z.strictObject({
	address: addressInput.optional(),
	dayOfBirth: day.optional().describe('Day of birth, such as 1986-04-23.'),
	emailAddress: z
		.string()
		.min(3)
		.describe('Email address. Forms, invoices and reminders go to it.'),
	emergencyContacts: z
		.array(emergencyContactInput)
		.optional()
		.describe(
			'The list of emergency contacts for this client. Null or empty if none are set.',
		),
	firstName: z.string().max(50).describe('The first name of this client.'),
	genderIdentity: z
		.string()
		.optional()
		.describe(
			"The client's gender identity. Possible values are Man/Boy Woman/Girl Non-binary Agender Genderfluid Genderqueer Prefer not to say, or a custom value. Null if not set.",
		),
	healthcareProviders: z
		.array(healthcareProviderInput)
		.optional()
		.describe(
			'The list of referring or treating healthcare providers for this client. Null or empty if none are set.',
		),
	healthInsuranceProfile: clientRecordHealthInsuranceProfileInput.optional(),
	homePhone: z
		.string()
		.max(20)
		.optional()
		.describe(
			"The home phone number of this client. Used as this client's primary phone number if mobilePhone is not set. Null if not set.",
		),
	lastName: z.string().max(50).describe('The last name of this client.'),
	maritalStatus: z
		.enum([
			'single',
			'commonlaw',
			'married',
			'partnered',
			'separated',
			'divorced',
			'widowed',
		])
		.optional()
		.describe(
			"The client's marital status. Possible values are single commonlaw married partnered separated divorced widowed. Null if not set.",
		),
	middleName: z
		.string()
		.max(50)
		.optional()
		.describe('The middle name of this client. Null if not set.'),
	mobilePhone: z
		.string()
		.max(20)
		.optional()
		.describe(
			'Mobile phone number. Outside Canada and the US give it with the country code. Session reminders by text go to it.',
		),
	notes: z
		.string()
		.max(10000)
		.optional()
		.describe(
			'Free-text internal notes about this client, not visible to the client. Null if not set.',
		),
	occupation: z
		.string()
		.max(100)
		.optional()
		.describe('The occupation of this client. Null if not set.'),
	patientAccountNumber: z
		.string()
		.max(20)
		.optional()
		.describe(
			'A patient/client identifier used to populate line 26 of the CMS 1500 form. Null if not set.',
		),
	preferredName: z
		.string()
		.max(50)
		.optional()
		.describe(
			'The preferred name or nickname of this client. Null if not set.',
		),
	pronouns: z
		.string()
		.optional()
		.describe(
			"The client's pronouns. Possible values are He/Him She/Her They/Them No Pronouns, or a custom value. Null if not set.",
		),
	referredBy: z
		.string()
		.max(100)
		.optional()
		.describe('The source this client was referred from. Null if not set.'),
	secondaryContacts: z
		.array(contactPersonInput)
		.optional()
		.describe(
			'The list of secondary (non-emergency) contacts for this client. Null or empty if none are set.',
		),
	timeZone: z
		.string()
		.optional()
		.describe(
			'The time zone of this client, using Windows Standard time zone names (e.g. Eastern Standard Time). Null if not set.',
		),
	title: z
		.string()
		.max(10)
		.optional()
		.describe(
			"The client's title. Possible values are Mr Mr. Ms Ms. Mrs Mrs. Miss Dr Dr. Prof Prof., or a custom value. Null if not set.",
		),
	workHoursPerWeek: z
		.number()
		.optional()
		.describe(
			'The number of hours this client works per week. Null if not set.',
		),
	workPhone: z
		.string()
		.max(20)
		.optional()
		.describe(
			"The work phone number of this client. Used as this client's primary phone number if neither mobilePhone nor homePhone is set. Null if not set.",
		),
});
const foodMoodJournalCreateRequestInput = z.strictObject({
	hideFood: z
		.boolean()
		.optional()
		.describe(
			'True when the Food logging tab is hidden from the client in this journal. When null, defaults to false (food logging is shown).',
		),
	hideNutrientBreakdown: z
		.boolean()
		.optional()
		.describe(
			'True when the nutrient breakdown panel (showing macros and micronutrients) is hidden from the client in this journal. When null, defaults to false (nutrient breakdown is shown).',
		),
	hideWater: z
		.boolean()
		.optional()
		.describe(
			'True when the Water tracking tab is hidden from the client in this journal. When null, defaults to false (water tracking is shown).',
		),
	notes: z
		.string()
		.max(2000)
		.optional()
		.describe(
			'An optional introductory note or instruction displayed to the client alongside this journal.',
		),
});
const journalEntryImportSettingsInput = z.strictObject({
	importMeasurements: z
		.boolean()
		.optional()
		.describe(
			'True when measurement journal entries are automatically imported into the client file. False when they are not imported. Null when the setting has not been set, which defaults to false.',
		),
});
const lifestyleJournalCreateRequestInput = z.strictObject({
	hideActivity: z
		.boolean()
		.optional()
		.describe(
			'True when the Activity tab is hidden from the client in this journal. When null, defaults to false (activity tracking is shown).',
		),
	hideActivityCalories: z
		.boolean()
		.optional()
		.describe(
			'True when the calorie burn display within the Activity tab is hidden from the client. When null, defaults to false (activity calories are shown).',
		),
	hideBowelMovements: z
		.boolean()
		.optional()
		.describe(
			'True when the Bowel Movements tab is hidden from the client in this journal. When null, defaults to false (bowel movements are shown).',
		),
	hideMeasurements: z
		.boolean()
		.optional()
		.describe(
			'True when the Measurements tab is hidden from the client in this journal. When null, defaults to false (measurements are shown).',
		),
	hideMood: z
		.boolean()
		.optional()
		.describe(
			'True when the Mood tracking tab is hidden from the client in this journal. When null, defaults to false (mood tracking is shown).',
		),
	hideSleep: z
		.boolean()
		.optional()
		.describe(
			'True when the Sleep tab is hidden from the client in this journal. When null, defaults to false (sleep tracking is shown).',
		),
	importSettings: journalEntryImportSettingsInput.optional(),
	notes: z
		.string()
		.max(2000)
		.optional()
		.describe(
			'An optional introductory note or instruction displayed to the client alongside this journal.',
		),
});
const newClientTagsInput = z.strictObject({
	actions: z
		.array(
			z.strictObject({
				actionType: z.enum(['add']).describe('add'),
				tagIds: z.array(id).min(1).describe('Ids from tags.list.'),
			}),
		)
		.min(1),
});
const clientChangeInput = z.strictObject({
	address: z
		.strictObject({
			country: z
				.string()
				.max(3)
				.nullable()
				.optional()
				.describe(
					'ISO 3166 Alpha-2 country code (e.g. US, AU, GB). See https://www.iban.com/country-codes for the complete list.',
				),
			floor: z
				.string()
				.max(20)
				.nullable()
				.optional()
				.describe('The floor number within a building.'),
			locality: z
				.string()
				.max(40)
				.nullable()
				.optional()
				.describe('The city or town name.'),
			postalCode: z
				.string()
				.max(15)
				.nullable()
				.optional()
				.describe('The postal or ZIP code.'),
			region: z
				.string()
				.max(40)
				.nullable()
				.optional()
				.describe('The state, province, or region name.'),
			street: z
				.string()
				.max(100)
				.nullable()
				.optional()
				.describe('The street address line (e.g. 123 Main St).'),
			unit: z
				.string()
				.max(20)
				.nullable()
				.optional()
				.describe(
					'The suite, apartment, or unit number (e.g. Suite 200, Apt 4B).',
				),
		})
		.nullable()
		.optional()
		.describe('Address. It takes the place of the whole address there.'),
	dayOfBirth: day
		.nullable()
		.optional()
		.describe('Day of birth, such as 1986-04-23.'),
	firstName: z
		.string()
		.min(1)
		.max(50)
		.optional()
		.describe('The first name of this client.'),
	genderIdentity: z
		.string()
		.nullable()
		.optional()
		.describe(
			"The client's gender identity. Possible values are Man/Boy Woman/Girl Non-binary Agender Genderfluid Genderqueer Prefer not to say, or a custom value. Null if not set.",
		),
	homePhone: z
		.string()
		.max(20)
		.nullable()
		.optional()
		.describe(
			"The home phone number of this client. Used as this client's primary phone number if mobilePhone is not set. Null if not set.",
		),
	lastName: z
		.string()
		.min(1)
		.max(50)
		.optional()
		.describe('The last name of this client.'),
	maritalStatus: z
		.enum([
			'single',
			'commonlaw',
			'married',
			'partnered',
			'separated',
			'divorced',
			'widowed',
		])
		.nullable()
		.optional()
		.describe(
			"The client's marital status. Possible values are single commonlaw married partnered separated divorced widowed. Null if not set.",
		),
	middleName: z
		.string()
		.max(50)
		.nullable()
		.optional()
		.describe('The middle name of this client. Null if not set.'),
	mobilePhone: z
		.string()
		.max(20)
		.nullable()
		.optional()
		.describe(
			'Mobile phone number. Outside Canada and the US give it with the country code. Session reminders by text go to it.',
		),
	notes: z
		.string()
		.max(10000)
		.nullable()
		.optional()
		.describe(
			'Free-text internal notes about this client, not visible to the client. Null if not set.',
		),
	occupation: z
		.string()
		.max(100)
		.nullable()
		.optional()
		.describe('The occupation of this client. Null if not set.'),
	patientAccountNumber: z
		.string()
		.max(20)
		.nullable()
		.optional()
		.describe(
			'A patient/client identifier used to populate line 26 of the CMS 1500 form. Null if not set.',
		),
	preferredName: z
		.string()
		.max(50)
		.nullable()
		.optional()
		.describe(
			'The preferred name or nickname of this client. Null if not set.',
		),
	pronouns: z
		.string()
		.nullable()
		.optional()
		.describe(
			"The client's pronouns. Possible values are He/Him She/Her They/Them No Pronouns, or a custom value. Null if not set.",
		),
	referredBy: z
		.string()
		.max(100)
		.nullable()
		.optional()
		.describe('The source this client was referred from. Null if not set.'),
	timeZone: z
		.string()
		.nullable()
		.optional()
		.describe(
			'The time zone of this client, using Windows Standard time zone names (e.g. Eastern Standard Time). Null if not set.',
		),
	title: z
		.string()
		.max(10)
		.nullable()
		.optional()
		.describe(
			"The client's title. Possible values are Mr Mr. Ms Ms. Mrs Mrs. Miss Dr Dr. Prof Prof., or a custom value. Null if not set.",
		),
	workHoursPerWeek: z
		.number()
		.nullable()
		.optional()
		.describe(
			'The number of hours this client works per week. Null if not set.',
		),
	workPhone: z
		.string()
		.max(20)
		.nullable()
		.optional()
		.describe(
			"The work phone number of this client. Used as this client's primary phone number if neither mobilePhone nor homePhone is set. Null if not set.",
		),
});
const clientContactChangeInput = z.strictObject({
	emailAddress: z
		.string()
		.min(3)
		.optional()
		.describe('Email address. Forms, invoices and reminders go to it.'),
	emergencyContacts: z
		.array(
			z.strictObject({
				address: z
					.strictObject({
						country: z
							.string()
							.max(3)
							.nullable()
							.optional()
							.describe(
								'ISO 3166 Alpha-2 country code (e.g. US, AU, GB). See https://www.iban.com/country-codes for the complete list.',
							),
						floor: z
							.string()
							.max(20)
							.nullable()
							.optional()
							.describe('The floor number within a building.'),
						locality: z
							.string()
							.max(40)
							.nullable()
							.optional()
							.describe('The city or town name.'),
						postalCode: z
							.string()
							.max(15)
							.nullable()
							.optional()
							.describe('The postal or ZIP code.'),
						region: z
							.string()
							.max(40)
							.nullable()
							.optional()
							.describe('The state, province, or region name.'),
						street: z
							.string()
							.max(100)
							.nullable()
							.optional()
							.describe('The street address line (e.g. 123 Main St).'),
						unit: z
							.string()
							.max(20)
							.nullable()
							.optional()
							.describe(
								'The suite, apartment, or unit number (e.g. Suite 200, Apt 4B).',
							),
					})
					.nullable()
					.optional(),
				dayOfBirth: day.nullable().optional(),
				emailAddress: z
					.string()
					.max(100)
					.nullable()
					.optional()
					.describe("The emergency contact's email address."),
				firstName: z
					.string()
					.max(50)
					.describe("The emergency contact's first name."),
				genderIdentity: z
					.string()
					.nullable()
					.optional()
					.describe(
						"The emergency contact's gender identity. Possible values are Man/Boy Woman/Girl Non-binary Agender Genderfluid Genderqueer Prefer not to say, or a custom value. Null if not set.",
					),
				homePhone: z
					.string()
					.max(20)
					.nullable()
					.optional()
					.describe("The emergency contact's home phone number."),
				id: id
					.nullable()
					.optional()
					.describe(
						'The unique identifier of the Emergency Contact (only relevant when updating - omit for create).',
					),
				lastName: z
					.string()
					.max(50)
					.describe("The emergency contact's last name."),
				maritalStatus: z
					.enum([
						'single',
						'commonlaw',
						'married',
						'partnered',
						'separated',
						'divorced',
						'widowed',
					])
					.nullable()
					.optional()
					.describe(
						"The emergency contact's marital status. Possible values are single commonlaw married partnered separated divorced widowed.",
					),
				mobilePhone: z
					.string()
					.max(20)
					.nullable()
					.optional()
					.describe("The emergency contact's mobile phone number."),
				occupation: z
					.string()
					.max(100)
					.nullable()
					.optional()
					.describe("The emergency contact's occupation."),
				relationship: z
					.string()
					.max(50)
					.nullable()
					.optional()
					.describe(
						"The emergency contact's relationship to the client (e.g. Spouse, Parent, Friend).",
					),
				title: z
					.string()
					.max(50)
					.nullable()
					.optional()
					.describe("The emergency contact's title or honorific."),
				workHoursPerWeek: z
					.number()
					.nullable()
					.optional()
					.describe("The emergency contact's typical work hours per week."),
			}),
		)
		.optional()
		.describe('All emergency contacts. This replaces the list.'),
	secondaryContacts: z
		.array(
			z.strictObject({
				address: z
					.strictObject({
						country: z
							.string()
							.max(3)
							.nullable()
							.optional()
							.describe(
								'ISO 3166 Alpha-2 country code (e.g. US, AU, GB). See https://www.iban.com/country-codes for the complete list.',
							),
						floor: z
							.string()
							.max(20)
							.nullable()
							.optional()
							.describe('The floor number within a building.'),
						locality: z
							.string()
							.max(40)
							.nullable()
							.optional()
							.describe('The city or town name.'),
						postalCode: z
							.string()
							.max(15)
							.nullable()
							.optional()
							.describe('The postal or ZIP code.'),
						region: z
							.string()
							.max(40)
							.nullable()
							.optional()
							.describe('The state, province, or region name.'),
						street: z
							.string()
							.max(100)
							.nullable()
							.optional()
							.describe('The street address line (e.g. 123 Main St).'),
						unit: z
							.string()
							.max(20)
							.nullable()
							.optional()
							.describe(
								'The suite, apartment, or unit number (e.g. Suite 200, Apt 4B).',
							),
					})
					.nullable()
					.optional(),
				emailAddress: z
					.string()
					.nullable()
					.optional()
					.describe("The contact person's email address."),
				firstName: z
					.string()
					.max(50)
					.describe("The contact person's first name."),
				lastName: z
					.string()
					.max(50)
					.describe("The contact person's last name."),
				phoneNumber: z
					.string()
					.max(20)
					.nullable()
					.optional()
					.describe("The contact person's phone number."),
				preferredName: z
					.string()
					.nullable()
					.optional()
					.describe(
						"The contact person's preferred name, used in place of their first name where set.",
					),
			}),
		)
		.optional()
		.describe('All other contacts. This replaces the list.'),
	healthcareProviders: z
		.array(
			z.strictObject({
				address: z
					.strictObject({
						country: z
							.string()
							.max(3)
							.nullable()
							.optional()
							.describe(
								'ISO 3166 Alpha-2 country code (e.g. US, AU, GB). See https://www.iban.com/country-codes for the complete list.',
							),
						floor: z
							.string()
							.max(20)
							.nullable()
							.optional()
							.describe('The floor number within a building.'),
						locality: z
							.string()
							.max(40)
							.nullable()
							.optional()
							.describe('The city or town name.'),
						postalCode: z
							.string()
							.max(15)
							.nullable()
							.optional()
							.describe('The postal or ZIP code.'),
						region: z
							.string()
							.max(40)
							.nullable()
							.optional()
							.describe('The state, province, or region name.'),
						street: z
							.string()
							.max(100)
							.nullable()
							.optional()
							.describe('The street address line (e.g. 123 Main St).'),
						unit: z
							.string()
							.max(20)
							.nullable()
							.optional()
							.describe(
								'The suite, apartment, or unit number (e.g. Suite 200, Apt 4B).',
							),
					})
					.nullable()
					.optional(),
				emailAddress: z
					.string()
					.max(100)
					.nullable()
					.optional()
					.describe("The healthcare provider's email address."),
				faxNumber: z
					.string()
					.max(20)
					.nullable()
					.optional()
					.describe("The healthcare provider's fax number."),
				firstName: z
					.string()
					.max(50)
					.describe("The healthcare provider's first name."),
				id: id
					.nullable()
					.optional()
					.describe(
						'The unique identifier of the Health Care Provider (only relevant when updating - omit for create).',
					),
				lastName: z
					.string()
					.max(50)
					.describe("The healthcare provider's last name."),
				licenseNumber: z
					.string()
					.max(100)
					.nullable()
					.optional()
					.describe(
						"The provider's license number corresponding to the license type.",
					),
				licenseType: z
					.string()
					.nullable()
					.optional()
					.describe(
						'The type of license held by the provider (e.g. State License Number, UPIN). US-specific superbill field.',
					),
				mobilePhone: z
					.string()
					.max(20)
					.nullable()
					.optional()
					.describe("The healthcare provider's mobile phone number."),
				npiNumber: z
					.string()
					.nullable()
					.optional()
					.describe(
						"The provider's National Provider Identifier (NPI) number. US-specific field used on superbills and insurance claims.",
					),
				occupation: z
					.string()
					.max(100)
					.nullable()
					.optional()
					.describe(
						"The healthcare provider's occupation or professional role (e.g. Physician, Naturopath, Chiropractor).",
					),
				referringProviderType: z
					.enum(['DN', 'DK', 'DQ', 'other'])
					.nullable()
					.optional()
					.describe(
						"The role of this provider in relation to the client's care. US-specific superbill field. Possible values are DN (Referring Provider), DK (Ordering Provider), DQ (Supervising Provider), or other.",
					),
				title: z
					.string()
					.max(50)
					.nullable()
					.optional()
					.describe(
						"The healthcare provider's professional title or honorific (e.g. Dr, MD, ND).",
					),
				workPhone: z
					.string()
					.max(20)
					.nullable()
					.optional()
					.describe("The healthcare provider's work phone number."),
			}),
		)
		.optional()
		.describe('All healthcare providers. This replaces the list.'),
	healthInsuranceProfile: z
		.strictObject({
			id: id
				.nullable()
				.optional()
				.describe(
					'The unique identifier of the Health Insurance Profile (only relevant when updating - omit for create).',
				),
			policies: z
				.array(
					z.strictObject({
						address: z
							.strictObject({
								country: z
									.string()
									.max(3)
									.nullable()
									.optional()
									.describe(
										'ISO 3166 Alpha-2 country code (e.g. US, AU, GB). See https://www.iban.com/country-codes for the complete list.',
									),
								floor: z
									.string()
									.max(20)
									.nullable()
									.optional()
									.describe('The floor number within a building.'),
								locality: z
									.string()
									.max(40)
									.nullable()
									.optional()
									.describe('The city or town name.'),
								postalCode: z
									.string()
									.max(15)
									.nullable()
									.optional()
									.describe('The postal or ZIP code.'),
								region: z
									.string()
									.max(40)
									.nullable()
									.optional()
									.describe('The state, province, or region name.'),
								street: z
									.string()
									.max(100)
									.nullable()
									.optional()
									.describe('The street address line (e.g. 123 Main St).'),
								unit: z
									.string()
									.max(20)
									.nullable()
									.optional()
									.describe(
										'The suite, apartment, or unit number (e.g. Suite 200, Apt 4B).',
									),
							})
							.nullable()
							.optional(),
						coPayment: z
							.number()
							.nullable()
							.optional()
							.describe('The co-payment amount required under this policy.'),
						coverageType: z
							.enum([
								'medicare',
								'medicaid',
								'tricare',
								'champva',
								'group',
								'fecablklung',
								'other',
							])
							.nullable()
							.optional()
							.describe(
								'The type of health insurance coverage. Possible values are medicare medicaid tricare champva group fecablklung other.',
							),
						dayOfBirth: day.nullable().optional(),
						deductible: z
							.number()
							.nullable()
							.optional()
							.describe('The deductible amount required under this policy.'),
						externalInsurancePlan: z
							.strictObject({
								groupNumber: z
									.string()
									.nullable()
									.optional()
									.describe(
										'The group number associated with the insurance plan. Null if not set.',
									),
								insuranceCoverages: z
									.array(
										z.strictObject({
											benefitCode: open.nullable().optional(),
											coverageDetails: open.nullable().optional(),
											coverageInfo: open.nullable().optional(),
											serviceType: open.nullable().optional(),
										}),
									)
									.nullable()
									.optional()
									.describe(
										'List of all insurance plan coverages. Null or empty if none are set.',
									),
								insuranceNumber: z
									.string()
									.nullable()
									.optional()
									.describe(
										"The insured individual's insurance/member number. Null if not set.",
									),
								insuredAddress: z
									.strictObject({
										country: z
											.string()
											.max(3)
											.nullable()
											.optional()
											.describe(
												'ISO 3166 Alpha-2 country code (e.g. US, AU, GB). See https://www.iban.com/country-codes for the complete list.',
											),
										floor: z
											.string()
											.max(20)
											.nullable()
											.optional()
											.describe('The floor number within a building.'),
										locality: z
											.string()
											.max(40)
											.nullable()
											.optional()
											.describe('The city or town name.'),
										postalCode: z
											.string()
											.max(15)
											.nullable()
											.optional()
											.describe('The postal or ZIP code.'),
										region: z
											.string()
											.max(40)
											.nullable()
											.optional()
											.describe('The state, province, or region name.'),
										street: z
											.string()
											.max(100)
											.nullable()
											.optional()
											.describe('The street address line (e.g. 123 Main St).'),
										unit: z
											.string()
											.max(20)
											.nullable()
											.optional()
											.describe(
												'The suite, apartment, or unit number (e.g. Suite 200, Apt 4B).',
											),
									})
									.nullable()
									.optional(),
								insuredDateOfBirth: day.nullable().optional(),
								insuredFirstName: z
									.string()
									.nullable()
									.optional()
									.describe(
										'First name of the insured individual on the external insurance plan. Null if not set.',
									),
								insuredGender: z
									.string()
									.nullable()
									.optional()
									.describe(
										'Gender of the insured individual, as reported by the external insurance provider. Null if not set.',
									),
								insuredLastName: z
									.string()
									.nullable()
									.optional()
									.describe(
										'Last name of the insured individual on the external insurance plan. Null if not set.',
									),
								planBeginDate: day.nullable().optional(),
								planEndDate: day.nullable().optional(),
								planNumber: z
									.string()
									.nullable()
									.optional()
									.describe(
										'The plan number for the external insurance plan. Null if not set.',
									),
								resultDate: day.nullable().optional(),
							})
							.nullable()
							.optional(),
						firstName: z
							.string()
							.max(50)
							.nullable()
							.optional()
							.describe("The policy holder's first name."),
						genderIdentity: z
							.string()
							.nullable()
							.optional()
							.describe(
								"The policyholder's gender identity. Possible values are Man/Boy Woman/Girl Non-binary Agender Genderfluid Genderqueer Prefer not to say, or a custom value. Null if not set.",
							),
						groupId: id
							.nullable()
							.optional()
							.describe('The insurance group ID.'),
						holderType: z
							.enum(['self', 'spouse', 'parent', 'other'])
							.nullable()
							.optional()
							.describe(
								"The policyholder's relationship to the client. Possible values are self spouse parent other.",
							),
						id: id
							.nullable()
							.optional()
							.describe(
								'The unique identifier of the Health Insurance Policy (only relevant when updating - omit for create).',
							),
						lastName: z
							.string()
							.max(50)
							.nullable()
							.optional()
							.describe("The policy holder's last name."),
						memberId: id
							.nullable()
							.optional()
							.describe("The policy holder's member ID on the insurance plan."),
						payer: z
							.strictObject({
								address: z
									.strictObject({
										country: z
											.string()
											.max(3)
											.nullable()
											.optional()
											.describe(
												'ISO 3166 Alpha-2 country code (e.g. US, AU, GB). See https://www.iban.com/country-codes for the complete list.',
											),
										floor: z
											.string()
											.max(20)
											.nullable()
											.optional()
											.describe('The floor number within a building.'),
										locality: z
											.string()
											.max(40)
											.nullable()
											.optional()
											.describe('The city or town name.'),
										postalCode: z
											.string()
											.max(15)
											.nullable()
											.optional()
											.describe('The postal or ZIP code.'),
										region: z
											.string()
											.max(40)
											.nullable()
											.optional()
											.describe('The state, province, or region name.'),
										street: z
											.string()
											.max(100)
											.nullable()
											.optional()
											.describe('The street address line (e.g. 123 Main St).'),
										unit: z
											.string()
											.max(20)
											.nullable()
											.optional()
											.describe(
												'The suite, apartment, or unit number (e.g. Suite 200, Apt 4B).',
											),
									})
									.nullable()
									.optional(),
								claimsUrl: z
									.string()
									.max(1000)
									.nullable()
									.optional()
									.describe(
										'The URL used to submit insurance claims to this Payer. Null if not set.',
									),
								externalId: id
									.nullable()
									.optional()
									.describe(
										'An external identifier for this Payer, used to cross-reference the payer in third-party insurance systems. Null if not set.',
									),
								faxNumber: z
									.string()
									.max(20)
									.nullable()
									.optional()
									.describe("The Payer's fax number. Null if not set."),
								id: id
									.nullable()
									.optional()
									.describe(
										'The unique identifier of the Payer (only relevant when updating - omit for create).',
									),
								name: z
									.string()
									.max(100)
									.nullable()
									.optional()
									.describe("The Payer's name. Null if not set."),
								phoneNumber: z
									.string()
									.max(20)
									.nullable()
									.optional()
									.describe("The Payer's phone number. Null if not set."),
							})
							.nullable()
							.optional(),
						phoneNumber: z
							.string()
							.max(20)
							.nullable()
							.optional()
							.describe("The policy holder's phone number."),
						planId: id.nullable().optional().describe('The insurance plan ID.'),
						region: z
							.string()
							.nullable()
							.optional()
							.describe(
								'The country the insurance policy is issued in. Possible values are us.',
							),
					}),
				)
				.nullable()
				.optional()
				.describe(
					'The list of insurance policies on file for this client record. Null or empty if none are set.',
				),
		})
		.optional()
		.describe('Insurance with all its policies. This replaces what is there.'),
});
const professionalDesignationInput = z.strictObject({
	accreditation: z
		.string()
		.max(100)
		.optional()
		.describe(
			"The designation letters or acronym displayed after the consultant's name (e.g. RD CDE).",
		),
	governingBody: z
		.string()
		.max(100)
		.optional()
		.describe(
			'The name of the regulatory or certifying body that issued this designation (e.g. "College of Dietitians of Ontario").',
		),
	id: id
		.optional()
		.describe('The unique identifier of this professional designation record.'),
	profession: z
		.string()
		.describe('The professional category selected for this designation.'),
	registrationDate: moment
		.optional()
		.describe('The date on which this designation was first obtained.'),
	registrationId: id
		.optional()
		.describe(
			"The consultant's registration or licence number with the governing body.",
		),
	renewalDate: moment
		.optional()
		.describe(
			'The date on which this designation is due to expire or be renewed.',
		),
});
const socialNetworkSettingsChangeInput = z.strictObject({
	blogUrl: z
		.string()
		.max(100)
		.nullable()
		.optional()
		.describe(
			"The URL of the practitioner's blog or personal website, displayed on their public profile.",
		),
	facebookUserName: z
		.string()
		.max(100)
		.nullable()
		.optional()
		.describe(
			"The practitioner's Facebook username or page name, displayed on their public profile.",
		),
	instagramUserName: z
		.string()
		.max(100)
		.nullable()
		.optional()
		.describe(
			"The practitioner's Instagram username, displayed on their public profile.",
		),
	linkedInUserName: z
		.string()
		.max(100)
		.nullable()
		.optional()
		.describe(
			"The practitioner's LinkedIn username or profile URL, displayed on their public profile.",
		),
	pinterestUserName: z
		.string()
		.max(100)
		.nullable()
		.optional()
		.describe(
			"The practitioner's Pinterest username or profile URL, displayed on their public profile.",
		),
	skypeUserName: z
		.string()
		.max(100)
		.nullable()
		.optional()
		.describe("The practitioner's Skype username, used for contact purposes."),
	tikTokUserName: z
		.string()
		.max(100)
		.nullable()
		.optional()
		.describe(
			"The practitioner's TikTok username, displayed on their public profile.",
		),
	twitterUserName: z
		.string()
		.max(100)
		.nullable()
		.optional()
		.describe(
			"The practitioner's X (formerly Twitter) username, displayed on their public profile.",
		),
	youTubeUserName: z
		.string()
		.max(100)
		.nullable()
		.optional()
		.describe(
			"The practitioner's YouTube channel name or URL, displayed on their public profile.",
		),
});
const availabilitySettingsChangeInput = z.strictObject({
	afterHoursBookingsDisabled: z
		.boolean()
		.nullable()
		.optional()
		.describe(
			"True when default booking slots (9:00 AM to 5:00 PM in the practitioner's time zone) are not offered on days when the practitioner has no availability, so clients can only request times within configured availability. False when clients can request one-on-one sessions on days with no availability, using those default slots. Group services never get default slots.",
		),
	currentOutOfOfficePeriod: z
		.strictObject({
			message: z
				.string()
				.max(140)
				.nullable()
				.optional()
				.describe(
					'An optional courtesy message displayed as a banner in the client portal during the out-of-office period (e.g. emergency contact information or return date). Null if no message is configured.',
				),
			period: z
				.strictObject({
					endDate: moment.describe('End.'),
					startDate: moment.describe('Start.'),
				})
				.nullable()
				.optional(),
			timeZone: z
				.string()
				.nullable()
				.optional()
				.describe(
					'The time zone using Windows Standard time zone names (e.g. "Eastern Standard Time") used to interpret the start and end times of the out-of-office period.',
				),
		})
		.nullable()
		.optional(),
	externalAllDayEventsIncluded: z
		.boolean()
		.nullable()
		.optional()
		.describe(
			'True when all-day events on the connected external calendar block availability for the entire day. False when all-day events do not block availability. Null when not set.',
		),
	externalAvailabilityEnabled: z
		.boolean()
		.nullable()
		.optional()
		.describe(
			"True when the consultant's connected external calendar blocks availability: busy time on that calendar marks those slots as unbookable. False when the external calendar does not affect availability. Null when not set.",
		),
	externalEventBuffer: z
		.strictObject({
			after: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe(
					'The buffer time in seconds to block after an event. Prevents bookings from starting immediately after the event ends. Null for no buffer.',
				),
			before: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe(
					'The buffer time in seconds to block before an event. Prevents bookings from starting immediately before the event begins. Null for no buffer.',
				),
		})
		.nullable()
		.optional(),
	lookBusyDistribution: z
		.enum(['early', 'later', 'even'])
		.nullable()
		.optional()
		.describe(
			'Controls the distribution strategy used when hiding slots for the look-busy feature. Possible values are early (presents the earliest slots first) later (presents the latest slots first) even (distributes hidden slots evenly across the day).',
		),
	lookBusyFloor: z
		.number()
		.int()
		.nullable()
		.optional()
		.describe(
			'The minimum number of available slots that must always remain bookable, regardless of the look-busy percentage. Must be between 1 and 10.',
		),
	lookBusyPercentage: z
		.number()
		.int()
		.nullable()
		.optional()
		.describe(
			'The percentage of available booking slots that are artificially marked as unavailable to create the appearance of a busy calendar. Must be a multiple of 10 between 10 and 90. Null if the look-busy feature is not enabled.',
		),
	magneticBookingSettings: z
		.strictObject({
			enabled: z
				.boolean()
				.nullable()
				.optional()
				.describe(
					'True when smart (magnetic) scheduling is enabled, which recommends availability times close to other events to minimize gaps. False when smart scheduling is disabled. Null when not configured.',
				),
			includeExternalEvents: z
				.boolean()
				.nullable()
				.optional()
				.describe(
					'True when external calendar events are considered when clustering sessions, so the smart scheduler avoids leaving gaps around external busy blocks. False when external calendar events are ignored by the smart scheduler. Null when not configured.',
				),
			includeInternalEvents: z
				.boolean()
				.nullable()
				.optional()
				.describe(
					'True when internal events created in Practice Better are considered when clustering sessions under smart scheduling. False when internal events are ignored by the smart scheduler. Null when not configured.',
				),
			maximumPreferredGap: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe(
					'The maximum gap in minutes that the smart scheduler considers acceptable between sessions. Gaps larger than this threshold are avoided when presenting available time slots to clients. Possible values are 0 5 10 15 20 25 30.',
				),
		})
		.nullable()
		.optional(),
	outOfOfficeSettings: z
		.strictObject({
			disabled: z
				.boolean()
				.nullable()
				.optional()
				.describe(
					"True when all configured out-of-office periods are disabled and the practitioner's booking page is not restricted by any out-of-office dates.",
				),
			periods: z
				.array(
					z.strictObject({
						message: z
							.string()
							.max(140)
							.nullable()
							.optional()
							.describe(
								'An optional courtesy message displayed as a banner in the client portal during the out-of-office period (e.g. emergency contact information or return date). Null if no message is configured.',
							),
						period: z
							.strictObject({
								endDate: moment.describe('End.'),
								startDate: moment.describe('Start.'),
							})
							.nullable()
							.optional(),
						timeZone: z
							.string()
							.nullable()
							.optional()
							.describe(
								'The time zone using Windows Standard time zone names (e.g. "Eastern Standard Time") used to interpret the start and end times of the out-of-office period.',
							),
					}),
				)
				.nullable()
				.optional()
				.describe(
					"The list of out-of-office periods. Up to 5 periods can be configured. During each period, the practitioner's booking page is disabled and an optional message is shown to clients.",
				),
		})
		.nullable()
		.optional(),
	rollingTimeSlotsEnabled: z
		.boolean()
		.nullable()
		.optional()
		.describe(
			'True when booking slots are generated with overlapping windows (e.g. 6:00–6:30, 6:10–6:40). False when booking slots are generated as consecutive non-overlapping blocks (e.g. 6:00–6:30, 6:30–7:00). Null when no preference has been set, defaulting to false.',
		),
	sessionLimitSettings: z
		.strictObject({
			maximumPerDay: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe(
					'The maximum number of sessions that can be booked per day across all service types. Must be between 1 and 20. Null if no daily cap is configured.',
				),
			maximumPerHour: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe(
					'The maximum number of sessions that can be booked per hour across all service types. Null if no hourly cap is configured.',
				),
			maximumPerWeek: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe(
					'The maximum number of sessions that can be booked per week across all service types. Null if no weekly cap is configured.',
				),
			rules: z
				.array(
					z.strictObject({
						enabled: z
							.boolean()
							.nullable()
							.optional()
							.describe(
								'True when this session limit rule is active and will be enforced when clients attempt to book sessions.',
							),
						maximumPerDay: z
							.number()
							.int()
							.nullable()
							.optional()
							.describe(
								'The maximum number of sessions permitted per day under this rule. Must be between 1 and 999. Null if no daily cap is set.',
							),
						maximumPerHour: z
							.number()
							.int()
							.nullable()
							.optional()
							.describe(
								'The maximum number of sessions permitted per hour under this rule. Must be between 1 and 999. Null if no hourly cap is set.',
							),
						maximumPerMonth: z
							.number()
							.int()
							.nullable()
							.optional()
							.describe(
								'The maximum number of sessions permitted per month under this rule. Must be between 1 and 999. Null if no monthly cap is set.',
							),
						maximumPerWeek: z
							.number()
							.int()
							.nullable()
							.optional()
							.describe(
								'The maximum number of sessions permitted per week under this rule. Must be between 1 and 999. Null if no weekly cap is set.',
							),
						name: z
							.string()
							.max(50)
							.describe('The display name for this session limit rule.'),
						serviceIds: z
							.array(id)
							.nullable()
							.optional()
							.describe(
								'The IDs of the service types this rule applies to. Null if the rule applies to all service types.',
							),
						weekdays: z
							.array(
								z.enum([
									'monday',
									'tuesday',
									'wednesday',
									'thursday',
									'friday',
									'saturday',
									'sunday',
								]),
							)
							.nullable()
							.optional()
							.describe(
								'The days of the week this rule applies to. Possible values are monday tuesday wednesday thursday friday saturday sunday. Null if the rule applies to all days.',
							),
					}),
				)
				.nullable()
				.optional()
				.describe(
					'The list of per-service-type session limit rules. Each rule restricts how many sessions of a specific type a client can book within a window. Null if no rules are configured.',
				),
		})
		.nullable()
		.optional(),
	sessionRequestBuffer: z
		.number()
		.int()
		.nullable()
		.optional()
		.describe(
			'The minimum number of hours required between the current time and the start of a bookable time slot. Prevents clients from booking within this window.',
		),
	sessionRequestThreshold: z
		.number()
		.int()
		.nullable()
		.optional()
		.describe(
			'The maximum number of days into the future that clients can book a session.',
		),
	timeSlotRounding: z
		.number()
		.int()
		.nullable()
		.optional()
		.describe(
			'The time slot interval (in minutes) to which available booking times are rounded. Possible values are 5 10 15 20 30 60. Null uses the default (15).',
		),
});
const bookingSettingsChangeInput = z.strictObject({
	bookingPageRedirectUri: z
		.string()
		.max(300)
		.nullable()
		.optional()
		.describe(
			'A URL to redirect clients to after they complete a booking. Overrides any product-level redirect.',
		),
	calendarSlotDuration: z
		.number()
		.int()
		.nullable()
		.optional()
		.describe(
			'The duration in minutes of each time slot shown in the calendar grid. Possible values are 10 15 30. Null uses the default (15).',
		),
	calendarViewConsultantId: id
		.nullable()
		.optional()
		.describe(
			'For assistant accounts, the ID of the practitioner whose calendar is shown by default when opening the calendar view. Null defaults to the first practitioner on the team who is not an assistant.',
		),
	cancellationMessage: z
		.string()
		.max(500)
		.nullable()
		.optional()
		.describe(
			'The cancellation policy text displayed to clients when they attempt to cancel or reschedule.',
		),
	cancellationMessageEnabled: z
		.boolean()
		.nullable()
		.optional()
		.describe(
			'True when a cancellation policy message is shown to clients when they attempt to cancel or reschedule a session. False when the message is suppressed. Null when the setting has not been configured.',
		),
	clientBookingChangesSettings: z
		.strictObject({
			periodWindow: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe(
					"The number of seconds before a session's start time within which clients are prevented from cancelling or rescheduling. Possible values are 3600 (1 hr) 7200 (2 hr) 10800 (3 hr) 14400 (4 hr) 18000 (5 hr) 21600 (6 hr) 25200 (7 hr) 28800 (8 hr) 32400 (9 hr) 36000 (10 hr) 39600 (11 hr) 43200 (12 hr) 86400 (1 day) 172800 (2 days) 259200 (3 days) 345600 (4 days) 432000 (5 days) 518400 (6 days) 604800 (7 days).",
				),
			policyMessage: z
				.string()
				.nullable()
				.optional()
				.describe(
					'The cancellation policy message shown to clients when they attempt to cancel or reschedule within the restricted period. Null if no custom policy message is configured.',
				),
			preventChanges: z
				.boolean()
				.nullable()
				.optional()
				.describe(
					'True when clients are completely prevented from cancelling or rescheduling their own sessions regardless of the period window.',
				),
		})
		.nullable()
		.optional(),
	eventNameStyle: z
		.string()
		.nullable()
		.optional()
		.describe(
			'Controls how session events are labelled on the calendar. Possible values are eventnameattendeeinitial (e.g. Initial Consultation (M. Smith)) eventnameattendeename (e.g. Initial Consultation (Mary Smith)) eventname (e.g. Initial Consultation) attendeenameeventname (e.g. Mary Smith (Initial Consultation)) attendeeinitialeventname (e.g. M.',
		),
	familyRecordBookingEnabled: z
		.boolean()
		.nullable()
		.optional()
		.describe(
			'True when clients can book sessions on behalf of family members linked to their account. False when that capability is disabled. Null when no preference has been set, defaulting to true.',
		),
	hideInternalEventDetails: z
		.boolean()
		.nullable()
		.optional()
		.describe(
			'True when internal (non-session) calendar events created by the practitioner are shown without details to team members viewing the shared schedule. False when full details are shown. Null when no preference has been set, defaulting to true.',
		),
	hideReferralAndReasonForBooking: z
		.boolean()
		.nullable()
		.optional()
		.describe(
			'True when the referral source and reason-for-booking fields are hidden from the client booking flow. False when those fields are shown. Null when the setting has not been configured.',
		),
	invitationMethods: z
		.array(z.enum(['internal', 'google']))
		.nullable()
		.optional()
		.describe(
			'The set of calendar invitation methods enabled for this practitioner. Possible values are internal (Practice Better in-app invite) google (Google Calendar invite).',
		),
	jumpToWeekOnDaySelected: z
		.boolean()
		.nullable()
		.optional()
		.describe(
			'True when selecting a date on the mini calendar view automatically jumps to the week view for that date. False when selecting a date takes no action. Null when the setting has not been configured.',
		),
	noShowFeeSettings: z
		.strictObject({
			enabled: z
				.boolean()
				.nullable()
				.optional()
				.describe(
					'True when a no-show fee is charged to clients who miss sessions without cancelling.',
				),
			type: z
				.enum(['fixed-fee', 'percentage'])
				.nullable()
				.optional()
				.describe(
					'The fee calculation method. Possible values are fixed-fee (a flat amount) percentage (a percentage of the session fee).',
				),
			value: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe(
					'The no-show fee amount. When type is fixed-fee, this is the fee in the smallest currency unit (e.g. cents). When type is percentage, this is an integer between 0 and 100 representing the percentage of the session fee.',
				),
		})
		.nullable()
		.optional(),
	oneClickBookingsEnabled: z
		.boolean()
		.nullable()
		.optional()
		.describe(
			'True when clicking on a date in the calendar view opens a prompt to create a new session for that date. False when clicking a date takes no action. Null when no preference has been set, defaulting to true.',
		),
	onlineSessionPhoneRequired: z
		.boolean()
		.nullable()
		.optional()
		.describe(
			'True when clients are required to provide a phone number when booking an online (phone or video) session. False when a phone number is optional. Null when no preference has been set, defaulting to true.',
		),
	reminderCalendarColor: z
		.number()
		.int()
		.nullable()
		.optional()
		.describe(
			'The color used for reminder events on the calendar, represented as an integer ARGB value. Null uses the default (hex FFA500).',
		),
	sessionReminderSettings: z
		.strictObject({
			deliveries: z
				.array(
					z.strictObject({
						deliveryStrategy: z
							.enum(['email', 'sms', 'sms_email', 'sms_email_fallback'])
							.describe(
								'The delivery channel for this reminder. Possible values are email (email only) sms (SMS only) sms_email (both SMS and email) sms_email_fallback (SMS, with email as a fallback when SMS is unavailable).',
							),
						reminderPeriod: z
							.number()
							.int()
							.describe(
								'The timing of this reminder relative to the session, in hours. Positive values send the reminder before the session; negative values send it after the session ends.',
							),
						sendConsultantReminder: z
							.boolean()
							.nullable()
							.optional()
							.describe(
								'True when the practitioner also receives a reminder notification at the configured time in addition to the client.',
							),
					}),
				)
				.nullable()
				.optional()
				.describe(
					'The list of individual reminder deliveries, each specifying how far in advance the reminder is sent and which delivery channel (email or SMS) is used.',
				),
			disabled: z
				.boolean()
				.nullable()
				.optional()
				.describe(
					'True when all automated session reminders are disabled for this practitioner and no reminder notifications are sent to clients.',
				),
		})
		.nullable()
		.optional(),
	uninvitedClientSessionConfirmation: z
		.boolean()
		.nullable()
		.optional()
		.describe(
			'True when confirmation notifications are enabled for clients who have not been invited to access the Client Portal. False when those notifications are disabled. Null when the setting has not been configured.',
		),
	webCalendarView: z
		.enum([
			'listMonth',
			'agendaDay',
			'month',
			'agendaDayTeam',
			'agendaWeekTeam',
		])
		.nullable()
		.optional()
		.describe(
			'The default calendar layout shown in the practitioner portal. Possible values are listMonth (agenda) agendaDay (day) month (month) agendaDayTeam (team 1 day) agendaWeekTeam (team 3 day). Null uses the default week view.',
		),
	weekCalendarEndTime: z
		.string()
		.nullable()
		.optional()
		.describe(
			'The latest time of day shown in the week calendar view, as hh:mm:ss.',
		),
	weekCalendarStartDay: z
		.enum([
			'sunday',
			'monday',
			'tuesday',
			'wednesday',
			'thursday',
			'friday',
			'saturday',
		])
		.nullable()
		.optional()
		.describe(
			'The day of the week on which the calendar week view starts. Possible values are sunday monday tuesday wednesday thursday friday saturday. Defaults to sunday.',
		),
	weekCalendarStartTime: z
		.string()
		.nullable()
		.optional()
		.describe(
			'The earliest time of day shown in the week calendar view, as hh:mm:ss.',
		),
});
const printSettingsChangeInput = z.strictObject({
	displayCompanyNameInHeader: z
		.boolean()
		.nullable()
		.optional()
		.describe(
			'True when the company name is included in the header of printed PDF forms and waivers. False when the company name is not included. Null when no preference has been set, defaulting to false.',
		),
	displayContactInfoInFooter: z
		.boolean()
		.nullable()
		.optional()
		.describe(
			"True when the practitioner's contact information is included in the footer of printed PDF documents. False when the contact information is not included. Null when no preference has been set, defaulting to false.",
		),
	displayDocumentIdInFooter: z
		.boolean()
		.nullable()
		.optional()
		.describe(
			'True when a unique document ID is included in the PDF footer, which can be used for auditing and reporting purposes. False when the document ID is not included. Null when no preference has been set, defaulting to true.',
		),
	displaySloganInFooter: z
		.boolean()
		.nullable()
		.optional()
		.describe(
			"True when the practitioner's company slogan is included in the footer of printed PDF documents. False when the slogan is not included. Null when no preference has been set, defaulting to false.",
		),
	formTemplate: z
		.strictObject({
			displayHeaderOnFirstPage: z
				.boolean()
				.nullable()
				.optional()
				.describe(
					'True when the header is also displayed on the first page of the PDF. False when the header is not displayed on the first page. Null when no preference has been configured; the default depends on the document type.',
				),
			headerLeftTemplate: z
				.string()
				.max(150)
				.nullable()
				.optional()
				.describe(
					'The custom text displayed in the left side of the PDF header. Supports template tokens for dynamic content. Null if not customized.',
				),
			headerRightTemplate: z
				.string()
				.max(150)
				.nullable()
				.optional()
				.describe(
					'The custom text displayed in the right side of the PDF header. Supports template tokens for dynamic content. Null if not customized.',
				),
		})
		.nullable()
		.optional(),
	invoiceTemplate: z
		.strictObject({
			displayHeaderOnFirstPage: z
				.boolean()
				.nullable()
				.optional()
				.describe(
					'True when the header is also displayed on the first page of the PDF. False when the header is not displayed on the first page. Null when no preference has been configured; the default depends on the document type.',
				),
			headerLeftTemplate: z
				.string()
				.max(150)
				.nullable()
				.optional()
				.describe(
					'The custom text displayed in the left side of the PDF header. Supports template tokens for dynamic content. Null if not customized.',
				),
			headerRightTemplate: z
				.string()
				.max(150)
				.nullable()
				.optional()
				.describe(
					'The custom text displayed in the right side of the PDF header. Supports template tokens for dynamic content. Null if not customized.',
				),
		})
		.nullable()
		.optional(),
	logoAlignment: z
		.enum(['left', 'lefttop', 'right', 'top'])
		.nullable()
		.optional()
		.describe(
			'The horizontal alignment of the practice logo on printed PDFs. Possible values are left lefttop right top.',
		),
	logoSize: z
		.enum(['normal', 'large'])
		.nullable()
		.optional()
		.describe(
			'The size of the practice logo on printed PDFs. Possible values are normal large.',
		),
	noteTemplate: z
		.strictObject({
			displayHeaderOnFirstPage: z
				.boolean()
				.nullable()
				.optional()
				.describe(
					'True when the header is also displayed on the first page of the PDF. False when the header is not displayed on the first page. Null when no preference has been configured; the default depends on the document type.',
				),
			headerLeftTemplate: z
				.string()
				.max(150)
				.nullable()
				.optional()
				.describe(
					'The custom text displayed in the left side of the PDF header. Supports template tokens for dynamic content. Null if not customized.',
				),
			headerRightTemplate: z
				.string()
				.max(150)
				.nullable()
				.optional()
				.describe(
					'The custom text displayed in the right side of the PDF header. Supports template tokens for dynamic content. Null if not customized.',
				),
		})
		.nullable()
		.optional(),
	printFormat: z
		.enum(['eco', 'graphic'])
		.nullable()
		.optional()
		.describe(
			'The color scheme used for printed PDFs. Possible values are eco (renders in black and white) graphic (uses the practice theme color).',
		),
	protocolTemplate: z
		.strictObject({
			displayHeaderOnFirstPage: z
				.boolean()
				.nullable()
				.optional()
				.describe(
					'True when the header is also displayed on the first page of the PDF. False when the header is not displayed on the first page. Null when no preference has been configured; the default depends on the document type.',
				),
			headerLeftTemplate: z
				.string()
				.max(150)
				.nullable()
				.optional()
				.describe(
					'The custom text displayed in the left side of the PDF header. Supports template tokens for dynamic content. Null if not customized.',
				),
			headerRightTemplate: z
				.string()
				.max(150)
				.nullable()
				.optional()
				.describe(
					'The custom text displayed in the right side of the PDF header. Supports template tokens for dynamic content. Null if not customized.',
				),
		})
		.nullable()
		.optional(),
	superbillTemplate: z
		.strictObject({
			displayHeaderOnFirstPage: z
				.boolean()
				.nullable()
				.optional()
				.describe(
					'True when the header is also displayed on the first page of the PDF. False when the header is not displayed on the first page. Null when no preference has been configured; the default depends on the document type.',
				),
			headerLeftTemplate: z
				.string()
				.max(150)
				.nullable()
				.optional()
				.describe(
					'The custom text displayed in the left side of the PDF header. Supports template tokens for dynamic content. Null if not customized.',
				),
			headerRightTemplate: z
				.string()
				.max(150)
				.nullable()
				.optional()
				.describe(
					'The custom text displayed in the right side of the PDF header. Supports template tokens for dynamic content. Null if not customized.',
				),
		})
		.nullable()
		.optional(),
});
const protocolSettingsChangeInput = z.strictObject({
	autoAddSupplementsToFavorites: z
		.boolean()
		.nullable()
		.optional()
		.describe(
			"True when supplements added to any protocol are automatically added to the practitioner's favorites list for quicker access in future protocols. False when supplements are not automatically added to favorites. Null when no preference has been set, defaulting to false.",
		),
});
const webAnalyticsSettingsChangeInput = z.strictObject({
	facebookPixelId: id
		.nullable()
		.optional()
		.describe(
			"The Facebook Pixel ID used to track conversions from the practitioner's public bookings page. Null if Facebook Pixel is not configured.",
		),
	googleAnalyticsId: id
		.nullable()
		.optional()
		.describe(
			'The Google Analytics Measurement ID (e.g. "G-1234567890") used to track client interactions on the practitioner\'s bookings page and client portal. Null if Google Analytics is not configured.',
		),
});
const clientRecordSelectionFragmentInput = z.strictObject({
	ids: z
		.array(id)
		.min(1)
		.optional()
		.describe('The IDs of the client records to select directly.'),
	tagIds: z
		.array(id)
		.min(1)
		.optional()
		.describe('Everyone with at least one of these tags.'),
});
const measurableDoseInput = z.strictObject({
	amount: z
		.number()
		.describe(
			'The numeric quantity of the measurement, expressed in the unit given by unit.',
		),
	unit: z
		.string()
		.describe('The unit label stored with the amount, for example mg/dL.'),
});
const bloodPressureFragmentInput = z.strictObject({
	diastolic: z.number().describe('The diastolic pressure reading, in mmHg.'),
	systolic: z.number().describe('The systolic pressure reading, in mmHg.'),
});
const healthInsuranceCodeInput = z.strictObject({
	code: z
		.string()
		.max(20)
		.describe(
			'The code value of the type given in codeType, for example an ICD-10 diagnosis code or a CPT procedure code.',
		),
	codeType: z
		.enum(['icd9', 'icd10', 'cpt'])
		.describe(
			'The type of diagnosis code. Possible values are icd9 icd10 cpt.',
		),
	description: z.string().max(1000).describe('The description of the code.'),
	id: id
		.optional()
		.describe(
			'The unique identifier of the diagnosis code (only relevant when referencing custom code).',
		),
	modifier: z
		.string()
		.max(20)
		.optional()
		.describe('A modifier for a CPT code, for example GT.'),
	unitCharge: moneyInput.optional(),
});
const dateRangeInput = z.strictObject({
	endDate: day.describe('End.'),
	startDate: day.describe('Start.'),
});
const dateTimeRangeInput = z.strictObject({
	endDate: moment.describe('End.'),
	startDate: moment.describe('Start.'),
});
const calendarEventBufferInput = z.strictObject({
	after: z
		.number()
		.int()
		.optional()
		.describe(
			'The buffer time in seconds to block after an event. Prevents bookings from starting immediately after the event ends. Null for no buffer.',
		),
	before: z
		.number()
		.int()
		.optional()
		.describe(
			'The buffer time in seconds to block before an event. Prevents bookings from starting immediately before the event begins. Null for no buffer.',
		),
});
const sessionTelehealthSettingsInput = z.strictObject({
	launchApplication: z
		.enum(['zoom', 'system', 'other'])
		.optional()
		.describe(
			'The telehealth session medium: Possible values are zoom system (PB telehealth) other. Only relevant when serviceType is set to virtual.',
		),
});
const moneyReply = z.looseObject({
	amount: count.nullish(),
	currency: text.nullish(),
});
const clientPackageInstanceReplySchema = z.looseObject({
	cancellable: flag.nullish(),
	cancelledSessionHistory: z
		.array(
			z.looseObject({
				actualDuration: count.nullish(),
				buffer: map.nullish(),
				cancellable: flag.nullish(),
				cancelled: flag.nullish(),
				confirmationStatus: text.nullish(),
				consultant: map.nullish(),
				dateConfirmed: text.nullish(),
				dateCreated: text.nullish(),
				dateModified: text.nullish(),
				duration: count.nullish(),
				endDate: text.nullish(),
				fee: map.nullish(),
				hasRecording: flag.nullish(),
				id: text.nullish(),
				insurancePoliciesChecked: z.array(map).nullish(),
				internalNotesHistory: z.array(map).nullish(),
				isRecurring: flag.nullish(),
				isSubscription: flag.nullish(),
				location: map.nullish(),
				notes: text.nullish(),
				notesHistory: z.array(map).nullish(),
				paymentStatus: text.nullish(),
				service: map.nullish(),
				serviceType: text.nullish(),
				sessionDate: text.nullish(),
				sessionNotes: map.nullish(),
				timeZone: text.nullish(),
				upcoming: flag.nullish(),
			}),
		)
		.nullish(),
	clientRecord: z
		.looseObject({
			client: map.nullish(),
			dateActivated: text.nullish(),
			dateCreated: text.nullish(),
			dateModified: text.nullish(),
			id: text.nullish(),
			invitationSent: flag.nullish(),
			isActive: flag.nullish(),
			isChildRecord: flag.nullish(),
			lastActivityDate: text.nullish(),
			parentRecord: map.nullish(),
			profile: map.nullish(),
			relatedTags: z.array(map).nullish(),
			status: text.nullish(),
		})
		.nullish(),
	confirmationStatus: text.nullish(),
	confirmed: flag.nullish(),
	consultant: z
		.looseObject({
			company: map.nullish(),
			dateCreated: text.nullish(),
			dateModified: text.nullish(),
			id: text.nullish(),
			isOwner: flag.nullish(),
			isPractitioner: flag.nullish(),
			profile: map.nullish(),
		})
		.nullish(),
	courseEnrollments: z
		.array(
			z.looseObject({
				availableModules: count.nullish(),
				clientRecord: map.nullish(),
				completedModules: count.nullish(),
				dateArchived: text.nullish(),
				dateCreated: text.nullish(),
				dateEnrolled: text.nullish(),
				dateModified: text.nullish(),
				dispatchedNotificationModules: count.nullish(),
				id: text.nullish(),
				modules: z.array(map).nullish(),
				paymentStatus: text.nullish(),
				startDate: text.nullish(),
			}),
		)
		.nullish(),
	courses: z.array(z.looseObject({ course: map.nullish() })).nullish(),
	dateCreated: text.nullish(),
	dateModified: text.nullish(),
	expired: flag.nullish(),
	expiryDate: text.nullish(),
	fee: moneyReply.nullish(),
	formRequests: z
		.array(
			z.looseObject({
				clientRecord: map.nullish(),
				completed: flag.nullish(),
				completedForm: map.nullish(),
				consultant: map.nullish(),
				dateCompleted: text.nullish(),
				dateCreated: text.nullish(),
				form: map.nullish(),
				hasAnswers: flag.nullish(),
				id: text.nullish(),
				isRecurring: flag.nullish(),
				lastImportDate: text.nullish(),
				review: map.nullish(),
				selfSubmit: flag.nullish(),
				started: flag.nullish(),
			}),
		)
		.nullish(),
	hasSessionHistory: flag.nullish(),
	id: text.nullish(),
	isOngoing: flag.nullish(),
	isSubscription: flag.nullish(),
	maximumSessionsPerMonth: count.nullish(),
	maximumSessionsPerWeek: count.nullish(),
	name: text.nullish(),
	notes: text.nullish(),
	package: z
		.looseObject({
			consultant: map.nullish(),
			dateCreated: text.nullish(),
			dateModified: text.nullish(),
			id: text.nullish(),
			name: text.nullish(),
			sku: text.nullish(),
		})
		.nullish(),
	paymentStatus: text.nullish(),
	services: z
		.array(
			z.looseObject({
				isFirstBooking: flag.nullish(),
				isFirstBookingMandatory: flag.nullish(),
				requestCount: count.nullish(),
				service: map.nullish(),
				sessionCount: count.nullish(),
				sessionLimit: count.nullish(),
				teamBookingSettings: map.nullish(),
				upcomingSessionCount: count.nullish(),
			}),
		)
		.nullish(),
	sessionHistory: z
		.array(
			z.looseObject({
				actualDuration: count.nullish(),
				buffer: map.nullish(),
				cancellable: flag.nullish(),
				cancelled: flag.nullish(),
				confirmationStatus: text.nullish(),
				consultant: map.nullish(),
				dateConfirmed: text.nullish(),
				dateCreated: text.nullish(),
				dateModified: text.nullish(),
				duration: count.nullish(),
				endDate: text.nullish(),
				fee: map.nullish(),
				hasRecording: flag.nullish(),
				id: text.nullish(),
				insurancePoliciesChecked: z.array(map).nullish(),
				internalNotesHistory: z.array(map).nullish(),
				isRecurring: flag.nullish(),
				isSubscription: flag.nullish(),
				location: map.nullish(),
				notes: text.nullish(),
				notesHistory: z.array(map).nullish(),
				paymentStatus: text.nullish(),
				service: map.nullish(),
				serviceType: text.nullish(),
				sessionDate: text.nullish(),
				sessionNotes: map.nullish(),
				timeZone: text.nullish(),
				upcoming: flag.nullish(),
			}),
		)
		.nullish(),
	sessionLimit: count.nullish(),
	sessionRequestHistory: z
		.array(
			z.looseObject({
				cancellable: flag.nullish(),
				clientRecord: map.nullish(),
				confirmationStatus: text.nullish(),
				consultant: map.nullish(),
				dateCreated: text.nullish(),
				dateModified: text.nullish(),
				id: text.nullish(),
				location: map.nullish(),
				notes: text.nullish(),
				packageDetails: map.nullish(),
				paymentStatus: text.nullish(),
				service: map.nullish(),
				serviceType: text.nullish(),
				sessionDate: text.nullish(),
				timeZone: text.nullish(),
			}),
		)
		.nullish(),
});
export interface ClientPackageInstanceReply
	extends z.infer<typeof clientPackageInstanceReplySchema> {}
const clientPackageInstanceReply: z.ZodType<ClientPackageInstanceReply> =
	clientPackageInstanceReplySchema;
const clientClientProfileReply = z.looseObject({ timeZone: text.nullish() });
const clientReply = z.looseObject({
	dateCreated: text.nullish(),
	emailAddress: text.nullish(),
	id: text.nullish(),
	profile: clientClientProfileReply.nullish(),
});
const addressReply = z.looseObject({
	country: text.nullish(),
	floor: text.nullish(),
	locality: text.nullish(),
	postalCode: text.nullish(),
	region: text.nullish(),
	street: text.nullish(),
	unit: text.nullish(),
});
const emergencyContactReplySchema = z.looseObject({
	address: addressReply.nullish(),
	dayOfBirth: text.nullish(),
	emailAddress: text.nullish(),
	firstName: text.nullish(),
	genderIdentity: text.nullish(),
	homePhone: text.nullish(),
	id: text.nullish(),
	lastName: text.nullish(),
	maritalStatus: text.nullish(),
	mobilePhone: text.nullish(),
	occupation: text.nullish(),
	relationship: text.nullish(),
	title: text.nullish(),
	workHoursPerWeek: count.nullish(),
});
export interface EmergencyContactReply
	extends z.infer<typeof emergencyContactReplySchema> {}
const emergencyContactReply: z.ZodType<EmergencyContactReply> =
	emergencyContactReplySchema;
const healthcareProviderReplySchema = z.looseObject({
	address: addressReply.nullish(),
	emailAddress: text.nullish(),
	faxNumber: text.nullish(),
	firstName: text.nullish(),
	id: text.nullish(),
	lastName: text.nullish(),
	licenseNumber: text.nullish(),
	licenseType: text.nullish(),
	mobilePhone: text.nullish(),
	npiNumber: text.nullish(),
	occupation: text.nullish(),
	referringProviderType: text.nullish(),
	title: text.nullish(),
	workPhone: text.nullish(),
});
export interface HealthcareProviderReply
	extends z.infer<typeof healthcareProviderReplySchema> {}
const healthcareProviderReply: z.ZodType<HealthcareProviderReply> =
	healthcareProviderReplySchema;
const externalInsuranceCoverageOptionReply = z.looseObject({
	note: text.nullish(),
	type: text.nullish(),
	value: text.nullish(),
});
const externalInsuranceCoverageDetailReply = z.looseObject({
	coverageOptions: z.array(externalInsuranceCoverageOptionReply).nullish(),
	level: text.nullish(),
});
const externalInsuranceCoverageReply = z.looseObject({
	address: addressReply.nullish(),
	dateOfLastUpdate: text.nullish(),
	description: text.nullish(),
	name: text.nullish(),
	note: text.nullish(),
	website: text.nullish(),
});
const externalInsuranceCoverageInfoReply = z.looseObject({
	coverageName: text.nullish(),
	entity: externalInsuranceCoverageReply.nullish(),
	type: text.nullish(),
});
const externalInsuranceCoverageReply2 = z.looseObject({
	benefitCode: text.nullish(),
	coverageDetails: z.array(externalInsuranceCoverageDetailReply).nullish(),
	coverageInfo: externalInsuranceCoverageInfoReply.nullish(),
	serviceType: text.nullish(),
});
const externalInsurancePlanReplySchema = z.looseObject({
	groupNumber: text.nullish(),
	insuranceCoverages: z.array(externalInsuranceCoverageReply2).nullish(),
	insuranceNumber: text.nullish(),
	insuredAddress: addressReply.nullish(),
	insuredDateOfBirth: text.nullish(),
	insuredFirstName: text.nullish(),
	insuredGender: text.nullish(),
	insuredLastName: text.nullish(),
	planBeginDate: text.nullish(),
	planEndDate: text.nullish(),
	planNumber: text.nullish(),
	resultDate: text.nullish(),
});
export interface ExternalInsurancePlanReply
	extends z.infer<typeof externalInsurancePlanReplySchema> {}
const externalInsurancePlanReply: z.ZodType<ExternalInsurancePlanReply> =
	externalInsurancePlanReplySchema;
const healthInsurancePayerReply = z.looseObject({
	address: addressReply.nullish(),
	claimsUrl: text.nullish(),
	externalId: text.nullish(),
	faxNumber: text.nullish(),
	id: text.nullish(),
	name: text.nullish(),
	phoneNumber: text.nullish(),
});
const healthInsurancePolicyReplySchema = z.looseObject({
	address: addressReply.nullish(),
	coPayment: count.nullish(),
	coverageType: text.nullish(),
	dayOfBirth: text.nullish(),
	deductible: count.nullish(),
	externalInsurancePlan: externalInsurancePlanReply.nullish(),
	firstName: text.nullish(),
	genderIdentity: text.nullish(),
	groupId: text.nullish(),
	holderType: text.nullish(),
	id: text.nullish(),
	lastName: text.nullish(),
	memberId: text.nullish(),
	payer: healthInsurancePayerReply.nullish(),
	phoneNumber: text.nullish(),
	planId: text.nullish(),
	region: text.nullish(),
});
export interface HealthInsurancePolicyReply
	extends z.infer<typeof healthInsurancePolicyReplySchema> {}
const healthInsurancePolicyReply: z.ZodType<HealthInsurancePolicyReply> =
	healthInsurancePolicyReplySchema;
const clientRecordHealthInsuranceProfileReply = z.looseObject({
	id: text.nullish(),
	policies: z.array(healthInsurancePolicyReply).nullish(),
});
const contactPersonReply = z.looseObject({
	address: addressReply.nullish(),
	emailAddress: text.nullish(),
	firstName: text.nullish(),
	lastName: text.nullish(),
	phoneNumber: text.nullish(),
	preferredName: text.nullish(),
});
const clientRecordProfileReplySchema = z.looseObject({
	address: addressReply.nullish(),
	dateOfBirth: text.nullish(),
	dayOfBirth: text.nullish(),
	emailAddress: text.nullish(),
	emergencyContacts: z.array(emergencyContactReply).nullish(),
	firstName: text.nullish(),
	gender: text.nullish(),
	genderIdentity: text.nullish(),
	healthcareProviders: z.array(healthcareProviderReply).nullish(),
	healthInsuranceProfile: clientRecordHealthInsuranceProfileReply.nullish(),
	homePhone: text.nullish(),
	lastName: text.nullish(),
	maritalStatus: text.nullish(),
	middleName: text.nullish(),
	mobilePhone: text.nullish(),
	notes: text.nullish(),
	occupation: text.nullish(),
	patientAccountNumber: text.nullish(),
	preferredName: text.nullish(),
	pronouns: text.nullish(),
	referredBy: text.nullish(),
	secondaryContacts: z.array(contactPersonReply).nullish(),
	timeZone: text.nullish(),
	title: text.nullish(),
	workHoursPerWeek: count.nullish(),
	workPhone: text.nullish(),
});
export interface ClientRecordProfileReply
	extends z.infer<typeof clientRecordProfileReplySchema> {}
const clientRecordProfileReply: z.ZodType<ClientRecordProfileReply> =
	clientRecordProfileReplySchema;
const tagDescriptorReply = z.looseObject({
	dateAdded: text.nullish(),
	id: text.nullish(),
});
const clientRecordReplySchema = z.looseObject({
	client: clientReply.nullish(),
	dateActivated: text.nullish(),
	dateCreated: text.nullish(),
	dateModified: text.nullish(),
	id: text.nullish(),
	invitationSent: flag.nullish(),
	isActive: flag.nullish(),
	isChildRecord: flag.nullish(),
	lastActivityDate: text.nullish(),
	parentRecord: open.nullish(),
	profile: clientRecordProfileReply.nullish(),
	relatedTags: z.array(tagDescriptorReply).nullish(),
	status: text.nullish(),
});
export interface ClientRecordReply
	extends z.infer<typeof clientRecordReplySchema> {}
const clientRecordReply: z.ZodType<ClientRecordReply> = clientRecordReplySchema;
const availabilityTimeSlotReply = z.looseObject({
	duration: text.nullish(),
	endDate: text.nullish(),
	startDate: text.nullish(),
});
const paletteReply = z.looseObject({
	accent: count.nullish(),
	primary: count.nullish(),
	textPrimary: count.nullish(),
});
const themeReply = z.looseObject({ palette: paletteReply.nullish() });
const companyReply = z.looseObject({
	businessNumber: text.nullish(),
	businessNumberType: text.nullish(),
	dateCreated: text.nullish(),
	id: text.nullish(),
	managedBillingEnabled: flag.nullish(),
	name: text.nullish(),
	theme: themeReply.nullish(),
});
const dateTimeRangeReply = z.looseObject({
	endDate: text.nullish(),
	startDate: text.nullish(),
});
const outOfOfficePeriodReply = z.looseObject({
	message: text.nullish(),
	period: dateTimeRangeReply.nullish(),
	timeZone: text.nullish(),
});
const calendarEventBufferReply = z.looseObject({
	after: count.nullish(),
	before: count.nullish(),
});
const magneticBookingSettingsReply = z.looseObject({
	enabled: flag.nullish(),
	includeExternalEvents: flag.nullish(),
	includeInternalEvents: flag.nullish(),
	maximumPreferredGap: count.nullish(),
});
const outOfOfficeSettingsReply = z.looseObject({
	disabled: flag.nullish(),
	hasEnabledPeriods: flag.nullish(),
	periods: z.array(outOfOfficePeriodReply).nullish(),
});
const sessionLimitRuleReply = z.looseObject({
	enabled: flag.nullish(),
	maximumPerDay: count.nullish(),
	maximumPerHour: count.nullish(),
	maximumPerMonth: count.nullish(),
	maximumPerWeek: count.nullish(),
	name: text.nullish(),
	serviceIds: z.array(text).nullish(),
	weekdays: z.array(text).nullish(),
});
const sessionLimitSettingsReply = z.looseObject({
	maximumPerDay: count.nullish(),
	maximumPerHour: count.nullish(),
	maximumPerWeek: count.nullish(),
	rules: z.array(sessionLimitRuleReply).nullish(),
});
const consultantAvailabilitySettingsReplySchema = z.looseObject({
	afterHoursBookingsDisabled: flag.nullish(),
	currentOutOfOfficePeriod: outOfOfficePeriodReply.nullish(),
	externalAllDayEventsIncluded: flag.nullish(),
	externalAvailabilityEnabled: flag.nullish(),
	externalEventBuffer: calendarEventBufferReply.nullish(),
	isOutOfOffice: flag.nullish(),
	lookBusyDistribution: text.nullish(),
	lookBusyFloor: count.nullish(),
	lookBusyPercentage: count.nullish(),
	magneticBookingSettings: magneticBookingSettingsReply.nullish(),
	outOfOfficeSettings: outOfOfficeSettingsReply.nullish(),
	rollingTimeSlotsEnabled: flag.nullish(),
	sessionLimitSettings: sessionLimitSettingsReply.nullish(),
	sessionRequestBuffer: count.nullish(),
	sessionRequestThreshold: count.nullish(),
	timeSlotRounding: count.nullish(),
});
export interface ConsultantAvailabilitySettingsReply
	extends z.infer<typeof consultantAvailabilitySettingsReplySchema> {}
const consultantAvailabilitySettingsReply: z.ZodType<ConsultantAvailabilitySettingsReply> =
	consultantAvailabilitySettingsReplySchema;
const entityLinkReply = z.looseObject({
	id: text.nullish(),
	label: text.nullish(),
	type: text.nullish(),
});
const consultantDashboardActionReply = z.looseObject({
	action: text.nullish(),
	clientRecord: clientRecordReply.nullish(),
	id: text.nullish(),
	name: text.nullish(),
	target: entityLinkReply.nullish(),
});
const bookingsPageCategoryReply = z.looseObject({
	entities: z.array(entityLinkReply).nullish(),
	entity: entityLinkReply.nullish(),
	name: text.nullish(),
	notes: text.nullish(),
});
const imageReply = z.looseObject({
	contentType: text.nullish(),
	dateCreated: text.nullish(),
	dateModified: text.nullish(),
	fileSize: count.nullish(),
	id: text.nullish(),
	name: text.nullish(),
});
const bookingsPageReplySchema = z.looseObject({
	actions: z.array(consultantDashboardActionReply).nullish(),
	categories: z.array(bookingsPageCategoryReply).nullish(),
	clientTagPredicate: text.nullish(),
	clientTags: z.array(text).nullish(),
	consultantIds: z.array(text).nullish(),
	coverImage: imageReply.nullish(),
	descriptionStyle: text.nullish(),
	entityIds: z.array(text).nullish(),
	familyRecordBookingEnabled: flag.nullish(),
	id: text.nullish(),
	label: text.nullish(),
	locationIds: z.array(text).nullish(),
	notes: text.nullish(),
	pageType: text.nullish(),
	redirectUri: text.nullish(),
	suppressPractitionerDisplay: flag.nullish(),
	suppressPractitionerSelection: flag.nullish(),
	title: text.nullish(),
	useAsDefault: flag.nullish(),
});
export interface BookingsPageReply
	extends z.infer<typeof bookingsPageReplySchema> {}
const bookingsPageReply: z.ZodType<BookingsPageReply> = bookingsPageReplySchema;
const clientBookingChangesSettingsReply = z.looseObject({
	periodWindow: count.nullish(),
	policyMessage: text.nullish(),
	preventChanges: flag.nullish(),
	usePeriodWindow: flag.nullish(),
});
const noShowFeeSettingsReply = z.looseObject({
	enabled: flag.nullish(),
	type: text.nullish(),
	value: count.nullish(),
});
const reminderDeliveryReply = z.looseObject({
	deliveryStrategy: text.nullish(),
	reminderPeriod: count.nullish(),
	sendConsultantReminder: flag.nullish(),
});
const reminderSettingsReply = z.looseObject({
	deliveries: z.array(reminderDeliveryReply).nullish(),
	disabled: flag.nullish(),
});
const savedBookingSettingsReplySchema = z.looseObject({
	bookingPageRedirectUri: text.nullish(),
	bookingsPages: z.array(bookingsPageReply).nullish(),
	calendarSlotDuration: count.nullish(),
	calendarViewConsultantId: text.nullish(),
	cancellationMessage: text.nullish(),
	cancellationMessageEnabled: flag.nullish(),
	clientBookingChangesSettings: clientBookingChangesSettingsReply.nullish(),
	consultantSessionRemindersEnabled: flag.nullish(),
	eventNameStyle: text.nullish(),
	familyRecordBookingEnabled: flag.nullish(),
	hideInternalEventDetails: flag.nullish(),
	hideReferralAndReasonForBooking: flag.nullish(),
	invitationMethods: z.array(text).nullish(),
	jumpToWeekOnDaySelected: flag.nullish(),
	noShowFeeSettings: noShowFeeSettingsReply.nullish(),
	oneClickBookingsEnabled: flag.nullish(),
	onlineSessionPhoneRequired: flag.nullish(),
	reminderCalendarColor: count.nullish(),
	sessionReminderDeliveryStrategy: text.nullish(),
	sessionReminderPeriod: count.nullish(),
	sessionReminderSettings: reminderSettingsReply.nullish(),
	uninvitedClientSessionConfirmation: flag.nullish(),
	webCalendarView: text.nullish(),
	weekCalendarEndTime: text.nullish(),
	weekCalendarStartDay: text.nullish(),
	weekCalendarStartTime: text.nullish(),
});
export interface SavedBookingSettingsReply
	extends z.infer<typeof savedBookingSettingsReplySchema> {}
const savedBookingSettingsReply: z.ZodType<SavedBookingSettingsReply> =
	savedBookingSettingsReplySchema;
const claimMdAccountSettingsReply = z.looseObject({
	lastClaimsSyncStartDate: text.nullish(),
});
const consultantDashboardPanelReply = z.looseObject({
	panelType: text.nullish(),
	properties: map.nullish(),
});
const consultantDashboardReply = z.looseObject({
	dateCreated: text.nullish(),
	dateModified: text.nullish(),
	id: text.nullish(),
	name: text.nullish(),
	panels: z.array(consultantDashboardPanelReply).nullish(),
});
const consultantDashboardSettingsReply = z.looseObject({
	actions: z.array(consultantDashboardActionReply).nullish(),
	dashboards: z.array(consultantDashboardReply).nullish(),
	subscriptionUsageMetric: text.nullish(),
});
const foodMoodJournalCreateRequestReply = z.looseObject({
	hideFood: flag.nullish(),
	hideNutrientBreakdown: flag.nullish(),
	hideWater: flag.nullish(),
	notes: text.nullish(),
});
const imperialMeasurementSettingsReply = z.looseObject({
	useFeet: flag.nullish(),
	useOunces: flag.nullish(),
});
const journalEntryImportSettingsReply = z.looseObject({
	importMeasurements: flag.nullish(),
});
const lifestyleJournalCreateRequestReply = z.looseObject({
	hideActivity: flag.nullish(),
	hideActivityCalories: flag.nullish(),
	hideBowelMovements: flag.nullish(),
	hideMeasurements: flag.nullish(),
	hideMood: flag.nullish(),
	hideSleep: flag.nullish(),
	importSettings: journalEntryImportSettingsReply.nullish(),
	notes: text.nullish(),
});
const consultantClientRecordSettingsReplySchema = z.looseObject({
	autoReviewedJournalEntryTypes: z.array(text).nullish(),
	autoSelectJournals: flag.nullish(),
	dashboardSettings: consultantDashboardSettingsReply.nullish(),
	disableBarcodeScanner: flag.nullish(),
	disableNutrientClaims: flag.nullish(),
	disableWelcomeVideo: flag.nullish(),
	enableJournalAnalysis: flag.nullish(),
	enableOwnerFiltering: flag.nullish(),
	enableProfileChangeRequests: flag.nullish(),
	folderNameStyle: text.nullish(),
	foodJournalOptions: foodMoodJournalCreateRequestReply.nullish(),
	imperialSettings: imperialMeasurementSettingsReply.nullish(),
	lifestyleJournalOptions: lifestyleJournalCreateRequestReply.nullish(),
	measurementSystem: text.nullish(),
	nameStyle: text.nullish(),
	singleInitialAvatars: flag.nullish(),
	welcomeVideoId: text.nullish(),
	welcomeVideoType: text.nullish(),
});
export interface ConsultantClientRecordSettingsReply
	extends z.infer<typeof consultantClientRecordSettingsReplySchema> {}
const consultantClientRecordSettingsReply: z.ZodType<ConsultantClientRecordSettingsReply> =
	consultantClientRecordSettingsReplySchema;
const evexiaAccountSettingsReply = z.looseObject({
	clientId: text.nullish(),
	dateSynchronized: text.nullish(),
	includeFhr: flag.nullish(),
	payForClientLabs: flag.nullish(),
});
const virtualAddressReply = z.looseObject({
	country: text.nullish(),
	floor: text.nullish(),
	locality: text.nullish(),
	postalCode: text.nullish(),
	region: text.nullish(),
	street: text.nullish(),
	unit: text.nullish(),
});
const consultantFormSettingsReply = z.looseObject({
	formReminderSettings: reminderSettingsReply.nullish(),
	legalName: text.nullish(),
	signature: imageReply.nullish(),
	signatureOrigin: virtualAddressReply.nullish(),
});
const fullscriptAccountSettingsReply = z.looseObject({
	autoCreateTreatmentPlans: flag.nullish(),
	clinicId: text.nullish(),
	country: text.nullish(),
	dateLabsSynchronized: text.nullish(),
	disableLabs: flag.nullish(),
	displayTemplates: flag.nullish(),
	matchPatientsByEmailAddress: flag.nullish(),
	notifyOnFinalResultsOnly: flag.nullish(),
	practitionerId: text.nullish(),
	sendTreatmentEmail: flag.nullish(),
	showRecommendationSuggestions: flag.nullish(),
});
const googleCalendarSettingsReply = z.looseObject({
	calendarIds: z.array(text).nullish(),
	hideEventDetails: flag.nullish(),
	includeClientDetails: flag.nullish(),
	includeSessionBufferTime: flag.nullish(),
	syncAvailability: flag.nullish(),
	syncCalendarId: text.nullish(),
	syncGroupSessionPlaceholders: flag.nullish(),
	syncInternalEvents: flag.nullish(),
	syncReminders: flag.nullish(),
	syncSessions: flag.nullish(),
	useGoogleInvites: flag.nullish(),
});
const cmsPlaceOfServiceCodeReply = z.looseObject({
	code: text.nullish(),
	description: text.nullish(),
});
const consultantHealthInsuranceSettingsReplySchema = z.looseObject({
	billingCountry: text.nullish(),
	cms1500AcceptAssignment: flag.nullish(),
	cmsServiceFacilityLocationAddress: addressReply.nullish(),
	cmsServiceFacilityLocationName: text.nullish(),
	cmsServiceFacilityNpiNumber: text.nullish(),
	cmsServiceFacilityOtherId: text.nullish(),
	cmsServiceFacilityOtherIdQualifier: text.nullish(),
	defaultClaimColumns: z.array(text).nullish(),
	npiNumber: text.nullish(),
	phonePlaceOfServiceCode: cmsPlaceOfServiceCodeReply.nullish(),
	sendSuperbillsAsAttachments: flag.nullish(),
	setBalanceToClientResponsibilityForDeniedClaim: flag.nullish(),
	superbillCompanyHeader: text.nullish(),
	superbillTitle: text.nullish(),
	taxonomyCode: text.nullish(),
	telehealthPlaceOfServiceCode: cmsPlaceOfServiceCodeReply.nullish(),
	useIcd10Codes: flag.nullish(),
	useIcd9Codes: flag.nullish(),
});
export interface ConsultantHealthInsuranceSettingsReply
	extends z.infer<typeof consultantHealthInsuranceSettingsReplySchema> {}
const consultantHealthInsuranceSettingsReply: z.ZodType<ConsultantHealthInsuranceSettingsReply> =
	consultantHealthInsuranceSettingsReplySchema;
const companyManagedBillingSettingsReply = z.looseObject({
	billingMode: text.nullish(),
	invoiceHeader: text.nullish(),
	notificationMode: text.nullish(),
});
const unpaidInvoiceSettingsReply = z.looseObject({
	createReminderAfterFinalNotification: flag.nullish(),
	deliveries: z.array(reminderDeliveryReply).nullish(),
	disabled: flag.nullish(),
});
const consultantInvoiceSettingsReply = z.looseObject({
	acceptPayments: flag.nullish(),
	companyHeader: text.nullish(),
	defaultCurrency: text.nullish(),
	defaultTaxDescription: text.nullish(),
	defaultTaxPercent: count.nullish(),
	disableCardDeletion: flag.nullish(),
	includeSignature: flag.nullish(),
	invoiceFooter: text.nullish(),
	managedBillingSettings: companyManagedBillingSettingsReply.nullish(),
	unpaidInvoiceSettings: unpaidInvoiceSettingsReply.nullish(),
});
const notificationSnoozePeriodReply = z.looseObject({
	duration: count.nullish(),
	startTime: text.nullish(),
	weekdays: z.array(text).nullish(),
});
const chatAutoResponderSettingsReply = z.looseObject({
	autoResponder: text.nullish(),
	periods: z.array(notificationSnoozePeriodReply).nullish(),
});
const notificationSnoozeSettingsReply = z.looseObject({
	autoResponder: text.nullish(),
	enableOverride: flag.nullish(),
	periods: z.array(notificationSnoozePeriodReply).nullish(),
});
const consultantMessagingSettingsReplySchema = z.looseObject({
	addFaxContactsToShared: flag.nullish(),
	autoSelectLastUpdatedChatSession: flag.nullish(),
	availability: text.nullish(),
	chatAutoResponderSettings: chatAutoResponderSettingsReply.nullish(),
	chatMessageCharacterLimit: count.nullish(),
	clientNameStyle: text.nullish(),
	defaultSharedChatTeamMemberIds: z.array(text).nullish(),
	defaultToBlacklist: flag.nullish(),
	disableDelete: flag.nullish(),
	disableForegroundAlerts: flag.nullish(),
	disableImpromptuVideoSessions: flag.nullish(),
	emailHeaderCaption: text.nullish(),
	emailHeaderTitle: text.nullish(),
	emailSenderName: text.nullish(),
	emailSignature: text.nullish(),
	enableForegroundBrowserInstantAlerts: flag.nullish(),
	faxBlacklist: z.array(text).nullish(),
	faxContacts: z.array(healthcareProviderReply).nullish(),
	faxSenderName: text.nullish(),
	groupChatNotifications: z.array(text).nullish(),
	includeFaxCoverSheet: flag.nullish(),
	insecureNotifications: flag.nullish(),
	insecureReminderNotifications: flag.nullish(),
	replyToAddress: text.nullish(),
	sendOnEnter: flag.nullish(),
	snoozeSettings: notificationSnoozeSettingsReply.nullish(),
	useLogoInEmailSignature: flag.nullish(),
	useProfilePhotoInEmailHeader: flag.nullish(),
});
export interface ConsultantMessagingSettingsReply
	extends z.infer<typeof consultantMessagingSettingsReplySchema> {}
const consultantMessagingSettingsReply: z.ZodType<ConsultantMessagingSettingsReply> =
	consultantMessagingSettingsReplySchema;
const naturalDispensaryAccountSettingsReply = z.looseObject({
	createClientShoppingCart: flag.nullish(),
	defaultPromoCode: text.nullish(),
	practitionerId: text.nullish(),
});
const pdfHeaderFooterTemplateReply = z.looseObject({
	displayHeaderOnFirstPage: flag.nullish(),
	headerLeftTemplate: text.nullish(),
	headerRightTemplate: text.nullish(),
});
const consultantPrintSettingsReplySchema = z.looseObject({
	displayCompanyNameInHeader: flag.nullish(),
	displayContactInfoInFooter: flag.nullish(),
	displayDocumentIdInFooter: flag.nullish(),
	displaySloganInFooter: flag.nullish(),
	formTemplate: pdfHeaderFooterTemplateReply.nullish(),
	invoiceTemplate: pdfHeaderFooterTemplateReply.nullish(),
	logoAlignment: text.nullish(),
	logoSize: text.nullish(),
	noteTemplate: pdfHeaderFooterTemplateReply.nullish(),
	printFormat: text.nullish(),
	protocolTemplate: pdfHeaderFooterTemplateReply.nullish(),
	superbillTemplate: pdfHeaderFooterTemplateReply.nullish(),
});
export interface ConsultantPrintSettingsReply
	extends z.infer<typeof consultantPrintSettingsReplySchema> {}
const consultantPrintSettingsReply: z.ZodType<ConsultantPrintSettingsReply> =
	consultantPrintSettingsReplySchema;
const professionalDesignationReply = z.looseObject({
	accreditation: text.nullish(),
	governingBody: text.nullish(),
	id: text.nullish(),
	profession: text.nullish(),
	registrationDate: text.nullish(),
	registrationId: text.nullish(),
	renewalDate: text.nullish(),
});
const consultantProtocolSettingsReply = z.looseObject({
	autoAddSupplementsToFavorites: flag.nullish(),
});
const rupaAccountSettingsReply = z.looseObject({
	clinicId: text.nullish(),
	practitionerId: text.nullish(),
});
const socialNetworkSettingsReply = z.looseObject({
	blogUrl: text.nullish(),
	facebookUserName: text.nullish(),
	instagramUserName: text.nullish(),
	linkedInUserName: text.nullish(),
	pinterestUserName: text.nullish(),
	skypeUserName: text.nullish(),
	tikTokUserName: text.nullish(),
	twitterUserName: text.nullish(),
	youTubeUserName: text.nullish(),
});
const cloudShareReply = z.looseObject({
	dateSynchronized: text.nullish(),
	provider: text.nullish(),
	staled: flag.nullish(),
});
const userStorageSettingsReply = z.looseObject({
	addOnQuota: count.nullish(),
	cloudShareDetails: z.array(cloudShareReply).nullish(),
	cloudShares: z.array(text).nullish(),
	lastModified: text.nullish(),
	quota: count.nullish(),
	totalQuota: count.nullish(),
	usedSpace: count.nullish(),
});
const consultantTelehealthSettingsReply = z.looseObject({
	backgroundEffect: text.nullish(),
	backgroundImage: imageReply.nullish(),
	disableZoomTranscriptionSummarization: flag.nullish(),
	enableRecordingOnStart: flag.nullish(),
	enableTeamMemberRecordingAccess: flag.nullish(),
	launchApplication: text.nullish(),
	recordingTranscriptionSummaryCustomTemplateId: text.nullish(),
	transcriptionLanguageAutoDetectionEnabled: flag.nullish(),
	transcriptionSummaryStyle: text.nullish(),
});
const consultantWebAnalyticsSettingsReply = z.looseObject({
	facebookPixelId: text.nullish(),
	googleAnalyticsId: text.nullish(),
});
const wholescriptsAccountSettingsReply = z.looseObject({
	autoCreateRecommendations: flag.nullish(),
	customMedPaxBoxSku: text.nullish(),
	practitionerEmail: text.nullish(),
	referralCode: text.nullish(),
	referralName: text.nullish(),
	showRecommendationSuggestions: flag.nullish(),
});
const consultantProfileReplySchema = z.looseObject({
	availabilitySettings: consultantAvailabilitySettingsReply.nullish(),
	bio: text.nullish(),
	bookingSettings: savedBookingSettingsReply.nullish(),
	claimMdSettings: claimMdAccountSettingsReply.nullish(),
	clientRecordSettings: consultantClientRecordSettingsReply.nullish(),
	dashboardSettings: consultantDashboardSettingsReply.nullish(),
	defaultCurrency: text.nullish(),
	evexiaSettings: evexiaAccountSettingsReply.nullish(),
	firstName: text.nullish(),
	formSettings: consultantFormSettingsReply.nullish(),
	fullscriptSettings: fullscriptAccountSettingsReply.nullish(),
	googleCalendarSettings: googleCalendarSettingsReply.nullish(),
	healthInsuranceSettings: consultantHealthInsuranceSettingsReply.nullish(),
	invoiceSettings: consultantInvoiceSettingsReply.nullish(),
	lastName: text.nullish(),
	messagingSettings: consultantMessagingSettingsReply.nullish(),
	naturalDispensarySettings: naturalDispensaryAccountSettingsReply.nullish(),
	occupation: text.nullish(),
	printSettings: consultantPrintSettingsReply.nullish(),
	professionalDesignationLetters: text.nullish(),
	professionalDesignations: z.array(professionalDesignationReply).nullish(),
	profilePhoto: imageReply.nullish(),
	protocolSettings: consultantProtocolSettingsReply.nullish(),
	rupaSettings: rupaAccountSettingsReply.nullish(),
	shortBio: text.nullish(),
	socialNetworkSettings: socialNetworkSettingsReply.nullish(),
	storageSettings: userStorageSettingsReply.nullish(),
	telehealthSettings: consultantTelehealthSettingsReply.nullish(),
	timeZone: text.nullish(),
	title: text.nullish(),
	webAnalyticsSettings: consultantWebAnalyticsSettingsReply.nullish(),
	wholescriptsSettings: wholescriptsAccountSettingsReply.nullish(),
});
export interface ConsultantProfileReply
	extends z.infer<typeof consultantProfileReplySchema> {}
const consultantProfileReply: z.ZodType<ConsultantProfileReply> =
	consultantProfileReplySchema;
const clientClientRecordReply = z.looseObject({ id: text.nullish() });
const formAggregateAnswerReply = z.looseObject({
	id: text.nullish(),
	value: text.nullish(),
});
const mediaItemReply = z.looseObject({
	contentType: text.nullish(),
	dateCreated: text.nullish(),
	dateModified: text.nullish(),
	fileSize: count.nullish(),
	id: text.nullish(),
	name: text.nullish(),
});
const formConsentRequestReply = z.looseObject({
	acknowledgement: text.nullish(),
	id: text.nullish(),
	requestType: text.nullish(),
	signeeOrder: count.nullish(),
	signeeRole: text.nullish(),
});
const formConsentReply = z.looseObject({
	consentProvided: flag.nullish(),
	consentRequest: formConsentRequestReply.nullish(),
	dateConsented: text.nullish(),
	id: text.nullish(),
	name: text.nullish(),
	signature: imageReply.nullish(),
});
const formAggregateQuestionReply = z.looseObject({
	questionIndex: count.nullish(),
	weight: count.nullish(),
});
const formAggregateReply = z.looseObject({
	calculationType: text.nullish(),
	description: text.nullish(),
	id: text.nullish(),
	label: text.nullish(),
	questions: z.array(formAggregateQuestionReply).nullish(),
	visibleToClient: flag.nullish(),
});
const formReply = z.looseObject({
	aggregates: z.array(formAggregateReply).nullish(),
	id: text.nullish(),
	name: text.nullish(),
});
const quizResultsReply = z.looseObject({
	correctAnswerCount: count.nullish(),
	formId: text.nullish(),
	questionCount: count.nullish(),
	score: count.nullish(),
});
const completedFormReply = z.looseObject({
	aggregates: z.array(formAggregateAnswerReply).nullish(),
	answers: z.array(z.looseObject({ id: text.nullish() })).nullish(),
	attachments: z.array(mediaItemReply).nullish(),
	consent: formConsentReply.nullish(),
	consents: z.array(formConsentReply).nullish(),
	dateCreated: text.nullish(),
	form: formReply.nullish(),
	id: text.nullish(),
	quizResults: quizResultsReply.nullish(),
	timeZone: text.nullish(),
});
const stubConsultantProfileReply = z.looseObject({
	defaultCurrency: text.nullish(),
	firstName: text.nullish(),
	lastName: text.nullish(),
	timeZone: text.nullish(),
	title: text.nullish(),
});
const stubConsultantReply = z.looseObject({
	company: companyReply.nullish(),
	dateCreated: text.nullish(),
	dateModified: text.nullish(),
	id: text.nullish(),
	isOwner: flag.nullish(),
	isPractitioner: flag.nullish(),
	profile: stubConsultantProfileReply.nullish(),
});
const formRequestQuestionNotesReply = z.looseObject({
	notes: text.nullish(),
	pinned: flag.nullish(),
	questionId: text.nullish(),
});
const formRequestReviewReply = z.looseObject({
	dateModified: text.nullish(),
	publishStatus: text.nullish(),
	questionNotes: z.array(formRequestQuestionNotesReply).nullish(),
	revision: count.nullish(),
	summary: text.nullish(),
});
const formRequestReplySchema = z.looseObject({
	clientRecord: clientClientRecordReply.nullish(),
	completed: flag.nullish(),
	completedForm: completedFormReply.nullish(),
	consultant: stubConsultantReply.nullish(),
	dateCompleted: text.nullish(),
	dateCreated: text.nullish(),
	form: formReply.nullish(),
	hasAnswers: flag.nullish(),
	id: text.nullish(),
	isRecurring: flag.nullish(),
	lastImportDate: text.nullish(),
	review: formRequestReviewReply.nullish(),
	selfSubmit: flag.nullish(),
	started: flag.nullish(),
});
export interface FormRequestReply
	extends z.infer<typeof formRequestReplySchema> {}
const formRequestReply: z.ZodType<FormRequestReply> = formRequestReplySchema;
const cms1500FormClaimClientResponsibilityReply = z.looseObject({
	clientResponsibleCharge: moneyReply.nullish(),
	isEstimate: flag.nullish(),
	isOverridden: flag.nullish(),
});
const cms1500FormEraAdjustmentReply = z.looseObject({
	amount: moneyReply.nullish(),
	code: text.nullish(),
	codeDescription: text.nullish(),
	insuranceNumber: text.nullish(),
	referenceNumber: text.nullish(),
});
const cms1500FormClaimChargeAdjustmentReply = z.looseObject({
	amount: moneyReply.nullish(),
	codeDescription: text.nullish(),
	group: text.nullish(),
	groupDescription: text.nullish(),
});
const cms1500FormClaimChargeGroupedAdjustmentReply = z.looseObject({
	adjustments: z.array(cms1500FormClaimChargeAdjustmentReply).nullish(),
	groupDescription: text.nullish(),
});
const cms1500FormEraChargeReply = z.looseObject({
	adjustments: z.array(cms1500FormClaimChargeAdjustmentReply).nullish(),
	charge: moneyReply.nullish(),
	fromDateOfService: text.nullish(),
	groupedAdjustments: z
		.array(cms1500FormClaimChargeGroupedAdjustmentReply)
		.nullish(),
	paid: moneyReply.nullish(),
	patientResponsibleCharge: moneyReply.nullish(),
	procedureCode: text.nullish(),
	units: text.nullish(),
});
const cms1500FormEraInfoReplySchema = z.looseObject({
	adjustments: z.array(cms1500FormEraAdjustmentReply).nullish(),
	charges: z.array(cms1500FormEraChargeReply).nullish(),
	checkNumber: text.nullish(),
	eraId: text.nullish(),
	paidAmount: moneyReply.nullish(),
	paidAmountForClaim: moneyReply.nullish(),
	paidDate: text.nullish(),
	payerId: text.nullish(),
	payerName: text.nullish(),
	providerName: text.nullish(),
	providerNpi: text.nullish(),
	status: text.nullish(),
});
export interface Cms1500FormEraInfoReply
	extends z.infer<typeof cms1500FormEraInfoReplySchema> {}
const cms1500FormEraInfoReply: z.ZodType<Cms1500FormEraInfoReply> =
	cms1500FormEraInfoReplySchema;
const cms1500FormClaimMessageReply = z.looseObject({
	dateCreated: text.nullish(),
	fields: text.nullish(),
	message: text.nullish(),
	messageId: text.nullish(),
	status: text.nullish(),
});
const cms1500FormClaimReplySchema = z.looseObject({
	claimId: text.nullish(),
	clientResponsibility: cms1500FormClaimClientResponsibilityReply.nullish(),
	dateCreated: text.nullish(),
	dateModified: text.nullish(),
	eras: z.array(cms1500FormEraInfoReply).nullish(),
	firstDateOfService: text.nullish(),
	isPaymentOverridden: flag.nullish(),
	messages: z.array(cms1500FormClaimMessageReply).nullish(),
	patientId: text.nullish(),
	payerId: text.nullish(),
	previousMessages: z.array(cms1500FormClaimMessageReply).nullish(),
	senderIcn: text.nullish(),
	senderId: text.nullish(),
	senderName: text.nullish(),
	status: text.nullish(),
	totalCharge: moneyReply.nullish(),
	totalPaid: moneyReply.nullish(),
});
export interface Cms1500FormClaimReply
	extends z.infer<typeof cms1500FormClaimReplySchema> {}
const cms1500FormClaimReply: z.ZodType<Cms1500FormClaimReply> =
	cms1500FormClaimReplySchema;
const dateRangeReply = z.looseObject({
	endDate: text.nullish(),
	startDate: text.nullish(),
});
const cms1500FormClientInformationReplySchema = z.looseObject({
	additionalClaimInformation: text.nullish(),
	address: addressReply.nullish(),
	autoAccidentState: text.nullish(),
	clientAccountNumber: text.nullish(),
	conditionClaimCodes: z.array(text).nullish(),
	conditionRelatedAutoAccident: flag.nullish(),
	conditionRelatedEmployment: flag.nullish(),
	conditionRelatedOtherAccident: flag.nullish(),
	dateOfIllness: text.nullish(),
	dateOfIllnessQualifier: text.nullish(),
	datesHospitalized: dateRangeReply.nullish(),
	datesUnableToWork: dateRangeReply.nullish(),
	dayOfBirth: text.nullish(),
	firstName: text.nullish(),
	gender: text.nullish(),
	genderIdentity: text.nullish(),
	hasOtherPolicy: flag.nullish(),
	insuredSignatureOnFile: flag.nullish(),
	lastName: text.nullish(),
	otherClaimId: text.nullish(),
	otherClaimIdQualifier: text.nullish(),
	otherDate: text.nullish(),
	otherDateQualifier: text.nullish(),
	otherPolicy: healthInsurancePolicyReply.nullish(),
	outsideLabCharges: moneyReply.nullish(),
	outsideLabUsed: flag.nullish(),
	patientSignatureOnFile: flag.nullish(),
	phoneNumber: text.nullish(),
	policy: healthInsurancePolicyReply.nullish(),
	referringProvider: healthcareProviderReply.nullish(),
	sexAssignedAtBirth: text.nullish(),
});
export interface Cms1500FormClientInformationReply
	extends z.infer<typeof cms1500FormClientInformationReplySchema> {}
const cms1500FormClientInformationReply: z.ZodType<Cms1500FormClientInformationReply> =
	cms1500FormClientInformationReplySchema;
const healthInsuranceCodeReply = z.looseObject({
	code: text.nullish(),
	codeType: text.nullish(),
	description: text.nullish(),
	id: text.nullish(),
	modifier: text.nullish(),
	unitCharge: moneyReply.nullish(),
});
const officeLocationReplySchema = z.looseObject({
	address: text.nullish(),
	clientBookingEnabled: flag.nullish(),
	cmsPlaceOfService: cmsPlaceOfServiceCodeReply.nullish(),
	dateCreated: text.nullish(),
	dateModified: text.nullish(),
	emailAddress: text.nullish(),
	faxNumber: text.nullish(),
	flexible: flag.nullish(),
	fullAddress: addressReply.nullish(),
	id: text.nullish(),
	isDefault: flag.nullish(),
	name: text.nullish(),
	notes: text.nullish(),
	npiNumber: text.nullish(),
	otherId: text.nullish(),
	otherIdQualifier: text.nullish(),
	phoneNumber: text.nullish(),
	room: text.nullish(),
	suggested: flag.nullish(),
	website: text.nullish(),
});
export interface OfficeLocationReply
	extends z.infer<typeof officeLocationReplySchema> {}
const officeLocationReply: z.ZodType<OfficeLocationReply> =
	officeLocationReplySchema;
const cms1500FormProviderInformationReplySchema = z.looseObject({
	billingProviderAddress: addressReply.nullish(),
	billingProviderName: text.nullish(),
	billingProviderOtherId: text.nullish(),
	billingProviderOtherIdQualifier: text.nullish(),
	billingProviderPhoneNumber: text.nullish(),
	npiNumber: text.nullish(),
	organizationNpiNumber: text.nullish(),
	serviceFacilityLocation: officeLocationReply.nullish(),
	serviceFacilityNpiNumber: text.nullish(),
	serviceFacilityOtherId: text.nullish(),
	serviceFacilityOtherIdQualifier: text.nullish(),
	taxNumber: text.nullish(),
	taxNumberType: text.nullish(),
	taxNumberUpdated: flag.nullish(),
});
export interface Cms1500FormProviderInformationReply
	extends z.infer<typeof cms1500FormProviderInformationReplySchema> {}
const cms1500FormProviderInformationReply: z.ZodType<Cms1500FormProviderInformationReply> =
	cms1500FormProviderInformationReplySchema;
const cms1500FormServiceDetailsReplySchema = z.looseObject({
	actualDuration: count.nullish(),
	diagnosisCodes: z.array(text).nullish(),
	duration: count.nullish(),
	epsdtCode: text.nullish(),
	familyPlan: flag.nullish(),
	isEmergency: flag.nullish(),
	placeOfService: cmsPlaceOfServiceCodeReply.nullish(),
	procedureCode: healthInsuranceCodeReply.nullish(),
	procedureCodeModifiers: z.array(text).nullish(),
	renderingProviderId: text.nullish(),
	renderingProviderIdQualifier: text.nullish(),
	renderingProviderNpiNumber: text.nullish(),
	sessionDate: text.nullish(),
	sessionId: text.nullish(),
	unitCost: moneyReply.nullish(),
	units: count.nullish(),
});
export interface Cms1500FormServiceDetailsReply
	extends z.infer<typeof cms1500FormServiceDetailsReplySchema> {}
const cms1500FormServiceDetailsReply: z.ZodType<Cms1500FormServiceDetailsReply> =
	cms1500FormServiceDetailsReplySchema;
const cms1500FormSubmissionStatusHistoryItemReply = z.looseObject({
	dateCreated: text.nullish(),
	dateModified: text.nullish(),
	notes: text.nullish(),
	status: text.nullish(),
});
const cms1500FormReplySchema = z.looseObject({
	acceptAssignment: flag.nullish(),
	amountDue: moneyReply.nullish(),
	amountPaid: moneyReply.nullish(),
	carrier: healthInsurancePayerReply.nullish(),
	claim: cms1500FormClaimReply.nullish(),
	claimAmountPaid: moneyReply.nullish(),
	clientInformation: cms1500FormClientInformationReply.nullish(),
	clientRecord: clientRecordReply.nullish(),
	consultant: stubConsultantReply.nullish(),
	currency: text.nullish(),
	dateCreated: text.nullish(),
	dateIssued: text.nullish(),
	dateModified: text.nullish(),
	diagnosisCodes: z.array(healthInsuranceCodeReply).nullish(),
	icdCodeType: text.nullish(),
	id: text.nullish(),
	originalReferenceNumber: text.nullish(),
	priorAuthorizationNumber: text.nullish(),
	providerInformation: cms1500FormProviderInformationReply.nullish(),
	resubmissionCode: text.nullish(),
	serviceDetails: z.array(cms1500FormServiceDetailsReply).nullish(),
	submissionHistory: z
		.array(cms1500FormSubmissionStatusHistoryItemReply)
		.nullish(),
	submissionStatus: text.nullish(),
	subTotal: moneyReply.nullish(),
	totalAmountPaid: moneyReply.nullish(),
	version: text.nullish(),
});
export interface Cms1500FormReply
	extends z.infer<typeof cms1500FormReplySchema> {}
const cms1500FormReply: z.ZodType<Cms1500FormReply> = cms1500FormReplySchema;
const paymentMethodReply = z.looseObject({
	accountHolderName: text.nullish(),
	address: addressReply.nullish(),
	familyType: text.nullish(),
	id: text.nullish(),
	isActive: flag.nullish(),
	isDefault: flag.nullish(),
	isDelayed: flag.nullish(),
	last4Digits: text.nullish(),
	type: text.nullish(),
});
const consultantInvoiceDelayedPaymentReply = z.looseObject({
	amount: moneyReply.nullish(),
	errorMessage: text.nullish(),
	isDelayedPayment: flag.nullish(),
	notes: text.nullish(),
	paymentMethodInfo: paymentMethodReply.nullish(),
	paymentType: text.nullish(),
	processingDate: text.nullish(),
	settlementDate: text.nullish(),
	succeeded: flag.nullish(),
});
const consultantInvoiceLineItemReplySchema = z.looseObject({
	amount: moneyReply.nullish(),
	description: text.nullish(),
	discount: moneyReply.nullish(),
	discountAmount: moneyReply.nullish(),
	discountDescription: text.nullish(),
	discountPercent: count.nullish(),
	id: text.nullish(),
	quantity: count.nullish(),
	subTotal: moneyReply.nullish(),
	tax: moneyReply.nullish(),
	taxDescription: text.nullish(),
	taxPercent: count.nullish(),
});
export interface ConsultantInvoiceLineItemReply
	extends z.infer<typeof consultantInvoiceLineItemReplySchema> {}
const consultantInvoiceLineItemReply: z.ZodType<ConsultantInvoiceLineItemReply> =
	consultantInvoiceLineItemReplySchema;
const managedBillingSettingsReply = z.looseObject({
	billingMode: text.nullish(),
	companyHeader: text.nullish(),
});
const consultantInvoicePaymentRefundReply = z.looseObject({
	amount: moneyReply.nullish(),
	dateCreated: text.nullish(),
	notes: text.nullish(),
	refundType: text.nullish(),
});
const consultantInvoicePaymentReplySchema = z.looseObject({
	amount: moneyReply.nullish(),
	amountRefunded: moneyReply.nullish(),
	cardType: text.nullish(),
	fee: moneyReply.nullish(),
	isCardPresent: flag.nullish(),
	notes: text.nullish(),
	paymentDate: text.nullish(),
	paymentMethodInfo: paymentMethodReply.nullish(),
	paymentType: text.nullish(),
	refunded: flag.nullish(),
	refunds: z.array(consultantInvoicePaymentRefundReply).nullish(),
	square: flag.nullish(),
	stripe: flag.nullish(),
});
export interface ConsultantInvoicePaymentReply
	extends z.infer<typeof consultantInvoicePaymentReplySchema> {}
const consultantInvoicePaymentReply: z.ZodType<ConsultantInvoicePaymentReply> =
	consultantInvoicePaymentReplySchema;
const durationReply = z.looseObject({
	amount: count.nullish(),
	unit: text.nullish(),
});
const recurrenceOptionsReply = z.looseObject({
	consultantExcludeDates: z.record(z.string(), z.array(text)).nullish(),
	count: count.nullish(),
	endAfter: durationReply.nullish(),
	endDate: text.nullish(),
	endDay: text.nullish(),
	excludeDates: z.array(text).nullish(),
	leadTime: count.nullish(),
	recurrenceRule: text.nullish(),
	startAfter: durationReply.nullish(),
	startDate: text.nullish(),
	timeZone: text.nullish(),
});
const invoicePaymentOptionsReply = z.looseObject({
	enabled: flag.nullish(),
	fullPaymentRequired: flag.nullish(),
	id: text.nullish(),
	isSubscription: flag.nullish(),
	minimumPaymentAmount: moneyReply.nullish(),
	minimumPaymentPercentage: count.nullish(),
	name: text.nullish(),
	recurrenceOptions: recurrenceOptionsReply.nullish(),
	recurringCharge: moneyReply.nullish(),
	startTime: text.nullish(),
	storeBillingInformation: flag.nullish(),
});
const consultantInvoiceWriteOffReply = z.looseObject({
	amount: moneyReply.nullish(),
	notes: text.nullish(),
	writeOffDate: text.nullish(),
});
const consultantInvoiceReplySchema = z.looseObject({
	amountDue: moneyReply.nullish(),
	amountPaid: moneyReply.nullish(),
	amountPaidOrWrittenOff: moneyReply.nullish(),
	amountPayable: moneyReply.nullish(),
	amountPendingPayment: moneyReply.nullish(),
	amountRefunded: moneyReply.nullish(),
	amountWrittenOff: moneyReply.nullish(),
	billedTo: text.nullish(),
	canProcessPayment: flag.nullish(),
	clientRecord: clientRecordReply.nullish(),
	companyHeader: text.nullish(),
	consultant: stubConsultantReply.nullish(),
	currency: text.nullish(),
	dateCreated: text.nullish(),
	dateModified: text.nullish(),
	delayedPaymentHistory: z
		.array(consultantInvoiceDelayedPaymentReply)
		.nullish(),
	description: text.nullish(),
	discount: moneyReply.nullish(),
	discountAmount: moneyReply.nullish(),
	discountDescription: text.nullish(),
	discountPercent: count.nullish(),
	hasManagedBilling: flag.nullish(),
	hasRecentFailedDelayedPayment: flag.nullish(),
	id: text.nullish(),
	includeSignature: flag.nullish(),
	invoiceDate: text.nullish(),
	invoiceFooter: text.nullish(),
	invoiceNumber: text.nullish(),
	lineItems: z.array(consultantInvoiceLineItemReply).nullish(),
	managedBillingSettings: managedBillingSettingsReply.nullish(),
	minimumPayment: moneyReply.nullish(),
	paid: flag.nullish(),
	paymentHistory: z.array(consultantInvoicePaymentReply).nullish(),
	paymentOptions: invoicePaymentOptionsReply.nullish(),
	paymentStatus: text.nullish(),
	publishStatus: text.nullish(),
	refundable: flag.nullish(),
	revision: count.nullish(),
	subTotal: moneyReply.nullish(),
	subTotalBeforeDiscount: moneyReply.nullish(),
	tax: moneyReply.nullish(),
	taxAmount: moneyReply.nullish(),
	taxDescription: text.nullish(),
	taxPercent: count.nullish(),
	total: moneyReply.nullish(),
	writeOffHistory: z.array(consultantInvoiceWriteOffReply).nullish(),
});
export interface ConsultantInvoiceReply
	extends z.infer<typeof consultantInvoiceReplySchema> {}
const consultantInvoiceReply: z.ZodType<ConsultantInvoiceReply> =
	consultantInvoiceReplySchema;
const userReply = z.looseObject({
	emailAddress: text.nullish(),
	id: text.nullish(),
});
const journalEntryCommentReply = z.looseObject({
	category: text.nullish(),
	comment: text.nullish(),
	creator: userReply.nullish(),
	dateCreated: text.nullish(),
	entryId: text.nullish(),
	id: text.nullish(),
	mealTime: text.nullish(),
});
const journalEntryReviewReply = z.looseObject({
	dateCreated: text.nullish(),
	id: text.nullish(),
	notes: text.nullish(),
});
const journalEntryReply = z.looseObject({
	clientRecordId: text.nullish(),
	comments: z.array(journalEntryCommentReply).nullish(),
	dateCreated: text.nullish(),
	dateModified: text.nullish(),
	entryDate: text.nullish(),
	entryDateTime: text.nullish(),
	id: text.nullish(),
	journalId: text.nullish(),
	review: journalEntryReviewReply.nullish(),
	reviewed: flag.nullish(),
	timeZone: text.nullish(),
});
const consultantReply = z.looseObject({
	activationStatus: text.nullish(),
	company: companyReply.nullish(),
	dateCreated: text.nullish(),
	dateModified: text.nullish(),
	emailAddress: text.nullish(),
	id: text.nullish(),
	isAssistant: flag.nullish(),
	isOwner: flag.nullish(),
	isPractitioner: flag.nullish(),
	profile: consultantProfileReply.nullish(),
});
const labRequestNotesReply = z.looseObject({
	consultant: consultantReply.nullish(),
	dateCreated: text.nullish(),
	id: text.nullish(),
	notes: text.nullish(),
	publishStatus: text.nullish(),
});
const labRequestBaseReply = z.looseObject({
	artifacts: z.array(mediaItemReply).nullish(),
	clientRecord: clientRecordReply.nullish(),
	consultant: stubConsultantReply.nullish(),
	dateCreated: text.nullish(),
	dateModified: text.nullish(),
	dateOrdered: text.nullish(),
	id: text.nullish(),
	name: text.nullish(),
	notesHistory: z.array(labRequestNotesReply).nullish(),
	publishStatus: text.nullish(),
	requestStatus: text.nullish(),
});
const measurableDoseReply = z.looseObject({
	amount: count.nullish(),
	unit: text.nullish(),
});
const clientBloodMeasurementsReplySchema = z.looseObject({
	alanineTransaminase: measurableDoseReply.nullish(),
	albumin: measurableDoseReply.nullish(),
	albuminGlobulinRatio: measurableDoseReply.nullish(),
	alkalinePhosphatase: measurableDoseReply.nullish(),
	antithyroglobulinAb: measurableDoseReply.nullish(),
	aspartateAminoTransferase: measurableDoseReply.nullish(),
	basophils: measurableDoseReply.nullish(),
	bilirubin: measurableDoseReply.nullish(),
	bloodUreaNitrogen: measurableDoseReply.nullish(),
	bunCreatinineRatio: measurableDoseReply.nullish(),
	calcium: measurableDoseReply.nullish(),
	chloride: measurableDoseReply.nullish(),
	cReactiveProtein: measurableDoseReply.nullish(),
	creatinine: measurableDoseReply.nullish(),
	dateCreated: text.nullish(),
	dateModified: text.nullish(),
	entryDate: text.nullish(),
	eosinophils: measurableDoseReply.nullish(),
	estimatedChdRisk: measurableDoseReply.nullish(),
	freeThyroxine: measurableDoseReply.nullish(),
	globulin: measurableDoseReply.nullish(),
	glomerularFiltrationRate: measurableDoseReply.nullish(),
	glucose: measurableDoseReply.nullish(),
	glycatedHemoglobin: measurableDoseReply.nullish(),
	hdlCholesterol: measurableDoseReply.nullish(),
	hematocrit: measurableDoseReply.nullish(),
	hemoglobin: measurableDoseReply.nullish(),
	id: text.nullish(),
	immatureCells: measurableDoseReply.nullish(),
	iron: measurableDoseReply.nullish(),
	lactateDehydrogenase: measurableDoseReply.nullish(),
	ldlCholesterol: measurableDoseReply.nullish(),
	lymphs: measurableDoseReply.nullish(),
	magnesium: measurableDoseReply.nullish(),
	meanCorpuscularHemoglobin: measurableDoseReply.nullish(),
	meanCorpuscularHemoglobinConcentration: measurableDoseReply.nullish(),
	meanCorpuscularVolume: measurableDoseReply.nullish(),
	monocytes: measurableDoseReply.nullish(),
	neutrophils: measurableDoseReply.nullish(),
	neutrophilsAbsolute: measurableDoseReply.nullish(),
	phosphorus: measurableDoseReply.nullish(),
	platelets: measurableDoseReply.nullish(),
	potassium: measurableDoseReply.nullish(),
	redBloodCellCount: measurableDoseReply.nullish(),
	redBloodCellDistribution: measurableDoseReply.nullish(),
	reverseTriiodothyronine: measurableDoseReply.nullish(),
	sodium: measurableDoseReply.nullish(),
	thyroidPeroxidaseAb: measurableDoseReply.nullish(),
	thyroidStimulatingHormone: measurableDoseReply.nullish(),
	thyroxine: measurableDoseReply.nullish(),
	totalCholesterol: measurableDoseReply.nullish(),
	totalCholesterolHdlCholesterolRatio: measurableDoseReply.nullish(),
	totalProtein: measurableDoseReply.nullish(),
	triiodothyronine: measurableDoseReply.nullish(),
	tryglycerides: measurableDoseReply.nullish(),
	uricAcid: measurableDoseReply.nullish(),
	urinePhLevelDay: measurableDoseReply.nullish(),
	urinePhLevelEvening: measurableDoseReply.nullish(),
	urinePhLevelMorning: measurableDoseReply.nullish(),
	vitaminD3: measurableDoseReply.nullish(),
	vldlCholesterol: measurableDoseReply.nullish(),
	whiteBloodCellCount: measurableDoseReply.nullish(),
});
export interface ClientBloodMeasurementsReply
	extends z.infer<typeof clientBloodMeasurementsReplySchema> {}
const clientBloodMeasurementsReply: z.ZodType<ClientBloodMeasurementsReply> =
	clientBloodMeasurementsReplySchema;
const bloodPressureReply = z.looseObject({
	diastolic: count.nullish(),
	systolic: count.nullish(),
});
const clientMeasurementsReplySchema = z.looseObject({
	abdomenCircumferenceInInches: count.nullish(),
	bloodOxygenLevel: count.nullish(),
	bloodPressure: bloodPressureReply.nullish(),
	bodyFatPercentage: count.nullish(),
	bodyMassIndex: count.nullish(),
	calfCircumferenceInInches: count.nullish(),
	calfRightCircumferenceInInches: count.nullish(),
	chestCircumferenceInInches: count.nullish(),
	dateCreated: text.nullish(),
	dateModified: text.nullish(),
	entryDate: text.nullish(),
	heartRate: count.nullish(),
	heightInInches: count.nullish(),
	hipsCircumferenceInInches: count.nullish(),
	id: text.nullish(),
	neckCircumferenceInInches: count.nullish(),
	thighCircumferenceInInches: count.nullish(),
	thighRightCircumferenceInInches: count.nullish(),
	underBustCircumferenceInInches: count.nullish(),
	upperArmCircumferenceInInches: count.nullish(),
	upperArmRightCircumferenceInInches: count.nullish(),
	waistCircumferenceInInches: count.nullish(),
	weightInPounds: count.nullish(),
});
export interface ClientMeasurementsReply
	extends z.infer<typeof clientMeasurementsReplySchema> {}
const clientMeasurementsReply: z.ZodType<ClientMeasurementsReply> =
	clientMeasurementsReplySchema;
const drFirstMedicationReplySchema = z.looseObject({
	brandName: text.nullish(),
	clientRecord: clientRecordReply.nullish(),
	dateCreated: text.nullish(),
	dateModified: text.nullish(),
	dosageText: text.nullish(),
	drugCodingLevel: text.nullish(),
	endDate: text.nullish(),
	form: text.nullish(),
	frequency: text.nullish(),
	id: text.nullish(),
	isActive: flag.nullish(),
	notes: text.nullish(),
	productName: text.nullish(),
	route: text.nullish(),
	source: text.nullish(),
	startDate: text.nullish(),
});
export interface DrFirstMedicationReply
	extends z.infer<typeof drFirstMedicationReplySchema> {}
const drFirstMedicationReply: z.ZodType<DrFirstMedicationReply> =
	drFirstMedicationReplySchema;
const clientDrugAllergyReply = z.looseObject({
	allergenName: text.nullish(),
	isActive: flag.nullish(),
	notes: text.nullish(),
	onsetDate: text.nullish(),
	reactions: z.array(text).nullish(),
	severity: text.nullish(),
});
const clientMedicationReplySchema = z.looseObject({
	clientRecord: clientRecordReply.nullish(),
	dateCreated: text.nullish(),
	dateModified: text.nullish(),
	dosage: count.nullish(),
	endDate: text.nullish(),
	externalCountryCode: text.nullish(),
	externalId: text.nullish(),
	form: text.nullish(),
	frequency: text.nullish(),
	id: text.nullish(),
	isActive: flag.nullish(),
	notes: text.nullish(),
	productName: text.nullish(),
	route: text.nullish(),
	source: text.nullish(),
	startDate: text.nullish(),
});
export interface ClientMedicationReply
	extends z.infer<typeof clientMedicationReplySchema> {}
const clientMedicationReply: z.ZodType<ClientMedicationReply> =
	clientMedicationReplySchema;
const clientDrugPrescriptionReplySchema = z.looseObject({
	completedDate: text.nullish(),
	dateCreated: text.nullish(),
	dosageText: text.nullish(),
	drugDescription: text.nullish(),
	duration: text.nullish(),
	isCompleted: flag.nullish(),
	isDenied: flag.nullish(),
	isVoided: flag.nullish(),
	pharmacyName: text.nullish(),
	quantity: text.nullish(),
	quantityUnit: text.nullish(),
	refills: text.nullish(),
	signedDate: text.nullish(),
	stopDate: text.nullish(),
});
export interface ClientDrugPrescriptionReply
	extends z.infer<typeof clientDrugPrescriptionReplySchema> {}
const clientDrugPrescriptionReply: z.ZodType<ClientDrugPrescriptionReply> =
	clientDrugPrescriptionReplySchema;
const healthConditionReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	notes: text.nullish(),
});
const sourceSupplementReply = z.looseObject({
	brandId: text.nullish(),
	brandName: text.nullish(),
	externalId: text.nullish(),
	name: text.nullish(),
	object: text.nullish(),
});
const timeOfDayFrequencyReplySchema = z.looseObject({
	afterDinner: flag.nullish(),
	beforeBed: flag.nullish(),
	beforeBedQuantity: count.nullish(),
	daily: flag.nullish(),
	dailyQuantity: count.nullish(),
	duringAm: flag.nullish(),
	duringAmQuantity: count.nullish(),
	duringPm: flag.nullish(),
	duringPmQuantity: count.nullish(),
	midAfternoon: flag.nullish(),
	midMorning: flag.nullish(),
	uponRising: flag.nullish(),
	withBreakfast: flag.nullish(),
	withDinner: flag.nullish(),
	withLunch: flag.nullish(),
});
export interface TimeOfDayFrequencyReply
	extends z.infer<typeof timeOfDayFrequencyReplySchema> {}
const timeOfDayFrequencyReply: z.ZodType<TimeOfDayFrequencyReply> =
	timeOfDayFrequencyReplySchema;
const clientSupplementReplySchema = z.looseObject({
	clientRecord: clientRecordReply.nullish(),
	conditionsTreated: z.array(healthConditionReply).nullish(),
	dateCreated: text.nullish(),
	dateModified: text.nullish(),
	dose: map.nullish(),
	endDate: text.nullish(),
	frequency: text.nullish(),
	id: text.nullish(),
	isActive: flag.nullish(),
	notes: text.nullish(),
	productName: text.nullish(),
	source: text.nullish(),
	sourceSupplement: sourceSupplementReply.nullish(),
	startDate: text.nullish(),
	timeOfDay: timeOfDayFrequencyReply.nullish(),
});
export interface ClientSupplementReply
	extends z.infer<typeof clientSupplementReplySchema> {}
const clientSupplementReply: z.ZodType<ClientSupplementReply> =
	clientSupplementReplySchema;
const courseReplySchema = z.looseObject({
	clientEnrollmentEnabled: flag.nullish(),
	consultant: z
		.looseObject({
			company: map.nullish(),
			dateCreated: text.nullish(),
			dateModified: text.nullish(),
			id: text.nullish(),
			isOwner: flag.nullish(),
			isPractitioner: flag.nullish(),
			profile: map.nullish(),
		})
		.nullish(),
	dateCreated: text.nullish(),
	dateModified: text.nullish(),
	deliveryMode: text.nullish(),
	duration: durationReply.nullish(),
	endDate: text.nullish(),
	ended: flag.nullish(),
	enrollmentCount: count.nullish(),
	id: text.nullish(),
	isSelfPaced: flag.nullish(),
	lastEnrollmentDate: text.nullish(),
	maximumEnrollments: count.nullish(),
	moduleCount: count.nullish(),
	moduleGroups: z
		.array(
			z.looseObject({
				description: text.nullish(),
				id: text.nullish(),
				moduleIds: z.array(text).nullish(),
				name: text.nullish(),
				rank: count.nullish(),
			}),
		)
		.nullish(),
	modules: z
		.array(
			z.looseObject({
				availabilityDependencyIds: z.array(text).nullish(),
				availabilityDependencyType: text.nullish(),
				available: flag.nullish(),
				content: z.array(map).nullish(),
				contentAvailability: text.nullish(),
				dateCreated: text.nullish(),
				dateModified: text.nullish(),
				description: text.nullish(),
				formRequests: z.array(map).nullish(),
				hasResources: flag.nullish(),
				id: text.nullish(),
				isNotificationOnly: flag.nullish(),
				name: text.nullish(),
				notificationTemplate: map.nullish(),
				protocols: z.array(map).nullish(),
				published: flag.nullish(),
				publishStatus: text.nullish(),
				quizzes: z.array(map).nullish(),
				rank: count.nullish(),
				reminders: z.array(map).nullish(),
				revision: count.nullish(),
				sendNotification: flag.nullish(),
				startAfter: map.nullish(),
				startDate: text.nullish(),
				started: flag.nullish(),
				startTime: text.nullish(),
				thatCleanLifeNutritionPlans: z.array(map).nullish(),
			}),
		)
		.nullish(),
	name: text.nullish(),
	sessionSettings: z
		.looseObject({
			autoAddEnrollments: flag.nullish(),
			autoConfirmSessionEnrollments: flag.nullish(),
			sendConfirmations: flag.nullish(),
			sendReminders: flag.nullish(),
		})
		.nullish(),
	sku: text.nullish(),
	startDate: text.nullish(),
	started: flag.nullish(),
});
export interface CourseReply extends z.infer<typeof courseReplySchema> {}
const courseReply: z.ZodType<CourseReply> = courseReplySchema;
const richTextContentReply = z.looseObject({
	artifacts: z.array(mediaItemReply).nullish(),
	htmlContent: text.nullish(),
	id: text.nullish(),
});
const disclaimerReply = z.looseObject({
	agreementClause: text.nullish(),
	consultant: stubConsultantReply.nullish(),
	content: text.nullish(),
	dateCreated: text.nullish(),
	dateModified: text.nullish(),
	id: text.nullish(),
	name: text.nullish(),
});
const foodRecommendationReply = z.looseObject({
	examples: z.array(text).nullish(),
	id: text.nullish(),
	notes: text.nullish(),
	recommendationType: text.nullish(),
	relatedConditions: z.array(healthConditionReply).nullish(),
	title: text.nullish(),
});
const fullscriptTreatmentPlanDescriptorReply = z.looseObject({
	externalId: text.nullish(),
});
const lifestyleRecommendationReply = z.looseObject({
	dateCreated: text.nullish(),
	id: text.nullish(),
	notes: text.nullish(),
	recommendationType: text.nullish(),
	title: text.nullish(),
});
const naturalDispensaryCartDescriptorReply = z.looseObject({
	externalId: text.nullish(),
});
const supplementRecommendationReply = z.looseObject({
	conditionsTreated: z.array(healthConditionReply).nullish(),
	dosages: z.array(map).nullish(),
	dosageType: text.nullish(),
	id: text.nullish(),
	importOnPublish: flag.nullish(),
	supplement: map.nullish(),
});
const externalApiErrorReply = z.looseObject({
	externalErrorCode: text.nullish(),
	message: text.nullish(),
	source: text.nullish(),
	statusCode: count.nullish(),
});
const thatCleanLifeNutritionEmbedReply = z.looseObject({
	displayNutritionFacts: flag.nullish(),
	externalId: text.nullish(),
	name: text.nullish(),
	recommendationId: text.nullish(),
	url: text.nullish(),
});
const thatCleanLifeNutritionEmbedDescriptorNutrientReply = z.looseObject({
	amount: count.nullish(),
	id: text.nullish(),
	name: text.nullish(),
	type: text.nullish(),
	unit: text.nullish(),
});
const thatCleanLifeNutritionEmbedDescriptorItemFragmentReply = z.looseObject({
	id: text.nullish(),
	imageUrl: text.nullish(),
	name: text.nullish(),
	nutrients: z
		.array(thatCleanLifeNutritionEmbedDescriptorNutrientReply)
		.nullish(),
	totalItems: count.nullish(),
	type: text.nullish(),
});
const thatCleanLifeNutritionEmbedDescriptorFragmentReply = z.looseObject({
	items: z
		.array(thatCleanLifeNutritionEmbedDescriptorItemFragmentReply)
		.nullish(),
});
const thatCleanLifeNutritionPlanReply = z.looseObject({
	allowEdits: flag.nullish(),
	allowExports: flag.nullish(),
	embedDescriptors: z
		.array(thatCleanLifeNutritionEmbedDescriptorFragmentReply)
		.nullish(),
	id: text.nullish(),
	name: text.nullish(),
});
const wholescriptsRecommendationDescriptorReply = z.looseObject({
	externalId: text.nullish(),
});
const protocolReplySchema = z.looseObject({
	artifacts: z.array(mediaItemReply).nullish(),
	clientRecord: clientRecordReply.nullish(),
	consultant: stubConsultantReply.nullish(),
	content: richTextContentReply.nullish(),
	dateCreated: text.nullish(),
	dateModified: text.nullish(),
	disclaimer: disclaimerReply.nullish(),
	duration: map.nullish(),
	focus: text.nullish(),
	foodRecommendations: z.array(foodRecommendationReply).nullish(),
	fullscriptTreatmentPlan: fullscriptTreatmentPlanDescriptorReply.nullish(),
	fullscriptTreatmentPlanCreationFailed: flag.nullish(),
	hasFailedDispensaryRecommendations: flag.nullish(),
	id: text.nullish(),
	isArchived: flag.nullish(),
	lifestyleRecommendations: z.array(lifestyleRecommendationReply).nullish(),
	name: text.nullish(),
	naturalDispensaryCart: naturalDispensaryCartDescriptorReply.nullish(),
	naturalDispensaryCartCreationFailed: flag.nullish(),
	publishStatus: text.nullish(),
	revision: count.nullish(),
	startDate: text.nullish(),
	supplementRecommendations: z.array(supplementRecommendationReply).nullish(),
	thatCleanLifeEmbedError: externalApiErrorReply.nullish(),
	thatCleanLifeEmbeds: z.array(thatCleanLifeNutritionEmbedReply).nullish(),
	thatCleanLifeNutritionPlans: z
		.array(thatCleanLifeNutritionPlanReply)
		.nullish(),
	wholescriptsRecommendation:
		wholescriptsRecommendationDescriptorReply.nullish(),
	wholescriptsRecommendationCreationFailed: flag.nullish(),
});
export interface ProtocolReply extends z.infer<typeof protocolReplySchema> {}
const protocolReply: z.ZodType<ProtocolReply> = protocolReplySchema;
const reminderNotificationOptionsReply = z.looseObject({
	date: text.nullish(),
});
const reminderReplySchema = z.looseObject({
	allDay: flag.nullish(),
	attachments: z.array(mediaItemReply).nullish(),
	clientNotes: text.nullish(),
	clientRecord: clientRecordReply.nullish(),
	completed: flag.nullish(),
	consultant: stubConsultantReply.nullish(),
	consultantIds: z.array(text).nullish(),
	consultants: z.array(stubConsultantReply).nullish(),
	dateCompleted: text.nullish(),
	dateCreated: text.nullish(),
	dateModified: text.nullish(),
	dueDate: text.nullish(),
	duration: count.nullish(),
	id: text.nullish(),
	isRecurring: flag.nullish(),
	isTeamShared: flag.nullish(),
	notes: text.nullish(),
	notificationOptions: reminderNotificationOptionsReply.nullish(),
	pastDue: flag.nullish(),
	priority: text.nullish(),
	reminderType: text.nullish(),
	timeZone: text.nullish(),
	title: text.nullish(),
});
export interface ReminderReply extends z.infer<typeof reminderReplySchema> {}
const reminderReply: z.ZodType<ReminderReply> = reminderReplySchema;
const courseModuleThatCleanLifeNutritionEmbedReply = z.looseObject({
	displayNutritionFacts: flag.nullish(),
	externalId: text.nullish(),
	name: text.nullish(),
	nutritionPlanId: text.nullish(),
	recommendationId: text.nullish(),
	url: text.nullish(),
});
const courseEnrollmentModuleReplySchema = z.looseObject({
	accessRevoked: flag.nullish(),
	contentAvailable: flag.nullish(),
	contentAvailableWithAccess: flag.nullish(),
	dateCompleted: text.nullish(),
	dateDispatched: text.nullish(),
	forms: z.array(formRequestReply).nullish(),
	formsCompleted: z.array(text).nullish(),
	isNotificationOnly: flag.nullish(),
	moduleId: text.nullish(),
	notificationDispatched: flag.nullish(),
	protocols: z.array(protocolReply).nullish(),
	protocolsViewed: z.array(text).nullish(),
	quizResults: z.array(quizResultsReply).nullish(),
	quizzes: z.array(formRequestReply).nullish(),
	reminders: z.array(reminderReply).nullish(),
	remindersCompleted: z.array(text).nullish(),
	thatCleanLifeEmbeds: z
		.array(courseModuleThatCleanLifeNutritionEmbedReply)
		.nullish(),
});
export interface CourseEnrollmentModuleReply
	extends z.infer<typeof courseEnrollmentModuleReplySchema> {}
const courseEnrollmentModuleReply: z.ZodType<CourseEnrollmentModuleReply> =
	courseEnrollmentModuleReplySchema;
const courseEnrollmentReplySchema = z.looseObject({
	availableModules: count.nullish(),
	clientRecord: clientRecordReply.nullish(),
	completedModules: count.nullish(),
	dateArchived: text.nullish(),
	dateCreated: text.nullish(),
	dateEnrolled: text.nullish(),
	dateModified: text.nullish(),
	dispatchedNotificationModules: count.nullish(),
	id: text.nullish(),
	modules: z.array(courseEnrollmentModuleReply).nullish(),
	paymentStatus: text.nullish(),
	startDate: text.nullish(),
});
export interface CourseEnrollmentReply
	extends z.infer<typeof courseEnrollmentReplySchema> {}
const courseEnrollmentReply: z.ZodType<CourseEnrollmentReply> =
	courseEnrollmentReplySchema;
const provinceReply = z.looseObject({
	country: text.nullish(),
	name: text.nullish(),
	value: text.nullish(),
});
const insuranceClaimDataPointReply = z.looseObject({
	carrier: healthInsurancePayerReply.nullish(),
	clientRecord: clientRecordReply.nullish(),
	consultant: stubConsultantReply.nullish(),
	diagnosisCodes: z.array(healthInsuranceCodeReply).nullish(),
	firstDateOfService: text.nullish(),
	id: text.nullish(),
	serviceDetails: z.array(cms1500FormServiceDetailsReply).nullish(),
	submissionStatus: text.nullish(),
	totalCharge: moneyReply.nullish(),
	totalPaid: moneyReply.nullish(),
});
const insuranceClaimsReportReply = z.looseObject({
	claims: z.array(insuranceClaimDataPointReply).nullish(),
	comparisonPeriod: open.nullish(),
	period: dateRangeReply.nullish(),
	timeZone: text.nullish(),
	totalAmountClaimed: moneyReply.nullish(),
	totalAmountPaid: moneyReply.nullish(),
	totalClientsWithClaims: count.nullish(),
});
const paymentDataPointReply = z.looseObject({
	clientRecord: clientRecordReply.nullish(),
	consultant: stubConsultantReply.nullish(),
	credit: flag.nullish(),
	id: text.nullish(),
	invoiceNumber: text.nullish(),
	payment: consultantInvoicePaymentReply.nullish(),
	total: moneyReply.nullish(),
	transactionDate: text.nullish(),
});
const paymentHistoryReportReply = z.looseObject({
	amountRefunded: moneyReply.nullish(),
	comparisonPeriod: open.nullish(),
	grossAmount: moneyReply.nullish(),
	payments: z.array(paymentDataPointReply).nullish(),
	period: dateTimeRangeReply.nullish(),
	totalClientsBilled: count.nullish(),
	totalPayments: count.nullish(),
});
const transactionStatementReportReplySchema = z.looseObject({
	amountRefunded: moneyReply.nullish(),
	amountWrittenOff: moneyReply.nullish(),
	comparisonPeriod: open.nullish(),
	creditAmount: moneyReply.nullish(),
	grossAmount: moneyReply.nullish(),
	netAmount: moneyReply.nullish(),
	period: dateTimeRangeReply.nullish(),
	totalClientsBilled: count.nullish(),
	totalClientsRefunded: count.nullish(),
	totalPayments: count.nullish(),
	totalRefunds: count.nullish(),
	totalWriteOffs: count.nullish(),
	transactions: z
		.array(
			z.looseObject({
				clientRecord: clientRecordReply.nullish(),
				consultant: stubConsultantReply.nullish(),
				credit: flag.nullish(),
				id: text.nullish(),
				invoiceNumber: text.nullish(),
				payment: consultantInvoicePaymentReply.nullish(),
				total: moneyReply.nullish(),
				transactionDate: text.nullish(),
			}),
		)
		.nullish(),
});
export interface TransactionStatementReportReply
	extends z.infer<typeof transactionStatementReportReplySchema> {}
const transactionStatementReportReply: z.ZodType<TransactionStatementReportReply> =
	transactionStatementReportReplySchema;
const consultantInvoiceTaxItemSummaryReply = z.looseObject({
	description: text.nullish(),
	percent: count.nullish(),
	subtotal: moneyReply.nullish(),
	taxAmount: moneyReply.nullish(),
});
const consultantInvoiceLineItemTaxSummaryReply = z.looseObject({
	description: text.nullish(),
	subtotal: moneyReply.nullish(),
	tax: moneyReply.nullish(),
});
const taxDataPointReply = z.looseObject({
	clientRecord: clientRecordReply.nullish(),
	consultant: stubConsultantReply.nullish(),
	id: text.nullish(),
	invoiceDate: text.nullish(),
	invoiceNumber: text.nullish(),
	tax: consultantInvoiceTaxItemSummaryReply.nullish(),
	taxItem: consultantInvoiceLineItemTaxSummaryReply.nullish(),
});
const taxSummaryDataPointReply = z.looseObject({
	description: text.nullish(),
	percent: count.nullish(),
	subtotal: count.nullish(),
	taxAmount: count.nullish(),
	totalInvoices: count.nullish(),
});
const salesTaxReportReply = z.looseObject({
	comparisonPeriod: open.nullish(),
	dataPoints: z.array(taxDataPointReply).nullish(),
	period: dateTimeRangeReply.nullish(),
	taxSummaries: z.array(taxSummaryDataPointReply).nullish(),
	timeZone: text.nullish(),
});
const professionalServiceReply = z.looseObject({
	consultant: stubConsultantReply.nullish(),
	dateCreated: text.nullish(),
	dateModified: text.nullish(),
	duration: count.nullish(),
	id: text.nullish(),
	isGroupService: flag.nullish(),
	name: text.nullish(),
	serviceTypes: z.array(text).nullish(),
	sku: text.nullish(),
});
const clientPackageReply = z.looseObject({
	consultant: stubConsultantReply.nullish(),
	dateCreated: text.nullish(),
	dateModified: text.nullish(),
	id: text.nullish(),
	name: text.nullish(),
	sku: text.nullish(),
});
const sessionBookingNotesReply = z.looseObject({
	confirmationStatus: text.nullish(),
	consultant: stubConsultantReply.nullish(),
	dateCreated: text.nullish(),
	id: text.nullish(),
	notes: text.nullish(),
	notesType: text.nullish(),
});
const clientSessionBaseReplySchema = z.looseObject({
	actualDuration: count.nullish(),
	buffer: calendarEventBufferReply.nullish(),
	cancellable: flag.nullish(),
	cancelled: flag.nullish(),
	confirmationStatus: text.nullish(),
	consultant: stubConsultantReply.nullish(),
	dateConfirmed: text.nullish(),
	dateCreated: text.nullish(),
	dateModified: text.nullish(),
	duration: count.nullish(),
	endDate: text.nullish(),
	fee: moneyReply.nullish(),
	hasRecording: flag.nullish(),
	id: text.nullish(),
	insurancePoliciesChecked: z.array(healthInsurancePolicyReply).nullish(),
	internalNotesHistory: z.array(sessionBookingNotesReply).nullish(),
	isRecurring: flag.nullish(),
	isSubscription: flag.nullish(),
	location: officeLocationReply.nullish(),
	notes: text.nullish(),
	notesHistory: z.array(sessionBookingNotesReply).nullish(),
	paymentStatus: text.nullish(),
	service: professionalServiceReply.nullish(),
	serviceType: text.nullish(),
	sessionDate: text.nullish(),
	sessionNotes: open.nullish(),
	timeZone: text.nullish(),
	upcoming: flag.nullish(),
});
export interface ClientSessionBaseReply
	extends z.infer<typeof clientSessionBaseReplySchema> {}
const clientSessionBaseReply: z.ZodType<ClientSessionBaseReply> =
	clientSessionBaseReplySchema;
const professionalServiceProcedureCodeReply = z.looseObject({
	code: text.nullish(),
	codeType: text.nullish(),
	description: text.nullish(),
	id: text.nullish(),
	modifier: text.nullish(),
	unitCharge: moneyReply.nullish(),
	units: count.nullish(),
});
const clientSessionNotesReplySchema = z.looseObject({
	artifacts: z.array(mediaItemReply).nullish(),
	booking: clientSessionBaseReply.nullish(),
	clientRecord: clientRecordReply.nullish(),
	completionStatus: text.nullish(),
	consultant: stubConsultantReply.nullish(),
	content: z
		.array(z.looseObject({ id: text.nullish(), name: text.nullish() }))
		.nullish(),
	dateCreated: text.nullish(),
	dateModified: text.nullish(),
	datePrepared: text.nullish(),
	diagnosisCodes: z.array(healthInsuranceCodeReply).nullish(),
	diagnosisCodesPublishStatus: text.nullish(),
	hasCosignReminder: flag.nullish(),
	id: text.nullish(),
	isArchived: flag.nullish(),
	isCosigned: flag.nullish(),
	labRequests: z.array(labRequestBaseReply).nullish(),
	name: text.nullish(),
	notes: text.nullish(),
	procedureCodes: z.array(professionalServiceProcedureCodeReply).nullish(),
	procedureCodesPublishStatus: text.nullish(),
	protocols: z.array(protocolReply).nullish(),
	publishStatus: text.nullish(),
	reminders: z.array(reminderReply).nullish(),
	revision: count.nullish(),
	sessionDate: text.nullish(),
	summary: text.nullish(),
});
export interface ClientSessionNotesReply
	extends z.infer<typeof clientSessionNotesReplySchema> {}
const clientSessionNotesReply: z.ZodType<ClientSessionNotesReply> =
	clientSessionNotesReplySchema;
const clientSessionReplySchema = z.looseObject({
	actualDuration: count.nullish(),
	buffer: calendarEventBufferReply.nullish(),
	cancellable: flag.nullish(),
	cancelled: flag.nullish(),
	clientConfirmationStatus: text.nullish(),
	clientRecord: clientRecordReply.nullish(),
	confirmationStatus: text.nullish(),
	consultant: stubConsultantReply.nullish(),
	dateConfirmed: text.nullish(),
	dateCreated: text.nullish(),
	dateModified: text.nullish(),
	duration: count.nullish(),
	endDate: text.nullish(),
	fee: moneyReply.nullish(),
	hasRecording: flag.nullish(),
	id: text.nullish(),
	insurancePoliciesChecked: z.array(healthInsurancePolicyReply).nullish(),
	internalNotesHistory: z.array(sessionBookingNotesReply).nullish(),
	isRecurring: flag.nullish(),
	isSubscription: flag.nullish(),
	location: officeLocationReply.nullish(),
	notes: text.nullish(),
	notesHistory: z.array(sessionBookingNotesReply).nullish(),
	paymentStatus: text.nullish(),
	service: professionalServiceReply.nullish(),
	serviceType: text.nullish(),
	sessionDate: text.nullish(),
	sessionNotes: clientSessionNotesReply.nullish(),
	timeZone: text.nullish(),
	upcoming: flag.nullish(),
});
export interface ClientSessionReply
	extends z.infer<typeof clientSessionReplySchema> {}
const clientSessionReply: z.ZodType<ClientSessionReply> =
	clientSessionReplySchema;
const superbillClientInformationReply = z.looseObject({
	address: text.nullish(),
	dayOfBirth: text.nullish(),
	emailAddress: text.nullish(),
	name: text.nullish(),
	phoneNumber: text.nullish(),
	policy: healthInsurancePolicyReply.nullish(),
	referringProviderName: text.nullish(),
	referringProviderNpiNumber: text.nullish(),
});
const superbillConsultantInformationReply = z.looseObject({
	address: text.nullish(),
	companyHeader: text.nullish(),
	emailAddress: text.nullish(),
	name: text.nullish(),
	npiNumber: text.nullish(),
	organizationNpiNumber: text.nullish(),
	taxNumber: text.nullish(),
	taxNumberType: text.nullish(),
});
const superbillSessionDetailsReplySchema = z.looseObject({
	actualDuration: count.nullish(),
	description: text.nullish(),
	diagnosisCodes: z.array(text).nullish(),
	duration: count.nullish(),
	placeOfService: cmsPlaceOfServiceCodeReply.nullish(),
	procedureCode: healthInsuranceCodeReply.nullish(),
	procedureCodeModifiers: z.array(text).nullish(),
	sessionDate: text.nullish(),
	sessionDay: text.nullish(),
	subTotal: moneyReply.nullish(),
	unitCost: moneyReply.nullish(),
	units: count.nullish(),
});
export interface SuperbillSessionDetailsReply
	extends z.infer<typeof superbillSessionDetailsReplySchema> {}
const superbillSessionDetailsReply: z.ZodType<SuperbillSessionDetailsReply> =
	superbillSessionDetailsReplySchema;
const superbillReplySchema = z.looseObject({
	adjustmentAmount: moneyReply.nullish(),
	adjustmentDescription: text.nullish(),
	amountDue: moneyReply.nullish(),
	amountPaid: moneyReply.nullish(),
	billingCountry: text.nullish(),
	clientInformation: superbillClientInformationReply.nullish(),
	clientRecord: clientRecordReply.nullish(),
	consultant: stubConsultantReply.nullish(),
	consultantInformation: superbillConsultantInformationReply.nullish(),
	currency: text.nullish(),
	dateCreated: text.nullish(),
	dateIssued: text.nullish(),
	dateModified: text.nullish(),
	diagnosisCodes: z.array(healthInsuranceCodeReply).nullish(),
	id: text.nullish(),
	includeSignature: flag.nullish(),
	lineItems: z.array(consultantInvoiceLineItemReply).nullish(),
	notes: text.nullish(),
	sessionDetails: z.array(superbillSessionDetailsReply).nullish(),
	subTotal: moneyReply.nullish(),
	superbillNumber: text.nullish(),
	total: moneyReply.nullish(),
});
export interface SuperbillReply extends z.infer<typeof superbillReplySchema> {}
const superbillReply: z.ZodType<SuperbillReply> = superbillReplySchema;
const tagReply = z.looseObject({ id: text.nullish(), name: text.nullish() });
const timeZoneDescriptorReply = z.looseObject({
	label: text.nullish(),
	name: text.nullish(),
	tzName: text.nullish(),
});
const webhookDeliveryReplySchema = z.looseObject({
	attempt: count.nullish(),
	attemptedAtUtc: text.nullish(),
	companyId: text.nullish(),
	completedAtUtc: text.nullish(),
	consultantId: text.nullish(),
	dateCreated: text.nullish(),
	dateModified: text.nullish(),
	durationMs: count.nullish(),
	endpointUrl: text.nullish(),
	errorMessage: text.nullish(),
	eventId: text.nullish(),
	eventType: text.nullish(),
	id: text.nullish(),
	isFailed: flag.nullish(),
	isReplay: flag.nullish(),
	isSuccessful: flag.nullish(),
	nextAttemptAtUtc: text.nullish(),
	properties: z.record(z.string(), text).nullish(),
	resourceId: text.nullish(),
	resourceType: text.nullish(),
	responseBodyTrunc: text.nullish(),
	responseCode: count.nullish(),
	status: text.nullish(),
	subscriptionId: text.nullish(),
});
export interface WebhookDeliveryReply
	extends z.infer<typeof webhookDeliveryReplySchema> {}
const webhookDeliveryReply: z.ZodType<WebhookDeliveryReply> =
	webhookDeliveryReplySchema;
const webhookSubscriptionReplySchema = z.looseObject({
	apiVersion: text.nullish(),
	companyId: text.nullish(),
	dateCreated: text.nullish(),
	dateModified: text.nullish(),
	description: text.nullish(),
	endpointUrl: text.nullish(),
	events: z.array(text).nullish(),
	id: text.nullish(),
	isActive: flag.nullish(),
	lastSuccessfulDeliveryAtUtc: text.nullish(),
	plaintextSigningSecret: text.nullish(),
	properties: z.record(z.string(), text).nullish(),
	status: text.nullish(),
});
export interface WebhookSubscriptionReply
	extends z.infer<typeof webhookSubscriptionReplySchema> {}
const webhookSubscriptionReply: z.ZodType<WebhookSubscriptionReply> =
	webhookSubscriptionReplySchema;
const webhookEventTypeReply = z.looseObject({
	label: text.nullish(),
	value: text.nullish(),
});
const webhookEventTypeCategoryReply = z.looseObject({
	eventTypes: z.array(webhookEventTypeReply).nullish(),
	name: text.nullish(),
});

export const practicebetterEndpointInputSchemas = {
	'clientPackages.list': z.strictObject({
		after_id: id.optional().describe('Give what comes after this id.'),
		before_id: id
			.optional()
			.describe(
				'Give what comes before this id. In a list with the newest first, this is the next page: give the last id you have.',
			),
		consultants: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('Only these consultants: ids from consultants.list.'),
		expired: z
			.boolean()
			.optional()
			.describe(
				'If true, will return only expired packages. If false, will return active packages. If omitted, will return both.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('How many to give, 100 at most. Left out, it is 100.'),
		packages: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Filter for client packages associated with these base package IDs.',
			),
		records: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('Only these clients: their record ids.'),
		status: z
			.array(z.enum(['pending', 'confirmed', 'cancelled']))
			.min(1)
			.optional()
			.describe(
				'The statuses of the client packages to retrieve. Possible values are pending confirmed cancelled.',
			),
	}),
	'clientPackages.create': z.strictObject({
		asConsultantId: id
			.optional()
			.describe("The ID of the consultant assigned to the client's package."),
		clientRecordId: id.describe('The unique identifier of the client record.'),
		courses: z
			.array(clientPackageCourseDetailsFragmentInput)
			.optional()
			.describe(
				"A list of programs that should be included in the client's package.",
			),
		expiryDate: moment
			.optional()
			.describe(
				'The client will not be able to book sessions for this package after this date.',
			),
		fee: moneyInput.optional().describe('Price of the package, in cents.'),
		maximumSessionsPerMonth: z
			.number()
			.int()
			.optional()
			.describe(
				'The maximum number of sessions the client can book from the package per month.',
			),
		maximumSessionsPerWeek: z
			.number()
			.int()
			.optional()
			.describe(
				'The maximum number of sessions the client can book from the package per week.',
			),
		name: z.string().max(100).describe('The name of the package.'),
		notes: z
			.string()
			.max(5000)
			.optional()
			.describe("The free-text notes about the client's package."),
		notificationOptions: clientRecordNotificationOptionsInput.optional(),
		notify: z
			.boolean()
			.describe('true to tell the client, false to keep quiet.'),
		packageId: id.describe('The unique identifier of the base package.'),
		services: z
			.array(clientPackageServiceDetailsFragmentInput)
			.optional()
			.describe(
				"A list of services that should be included in the client's package.",
			),
	}),
	'clientPackages.get': z.strictObject({
		instanceId: segment.describe(
			'The unique identifier of the client package.',
		),
	}),
	'clientPackages.delete': z.strictObject({
		instanceId: segment.describe('The unique identifier of the package.'),
	}),
	'clientPackages.cancel': z.strictObject({
		instanceId: segment.describe('The unique identifier of the package.'),
		cancelPendingBookings: z
			.boolean()
			.describe('true to cancel the coming sessions of the package too.'),
		cancelRecurringAutomations: z
			.boolean()
			.describe(
				'true to stop the recurring payment plans that belong to it. Left out, they may go on.',
			),
		notes: z
			.string()
			.max(500)
			.optional()
			.describe('A note for the client, sent with the message.'),
	}),
	'clients.updateTags': z
		.strictObject({
			actions: z
				.array(tagUpdateActionInput)
				.min(1)
				.describe('A list of tag update actions to apply, in order.'),
			id: id.describe('Record id of the client.'),
		})
		.refine(
			(value) =>
				value.actions.every(
					({ actionType, tagIds }) =>
						(actionType === 'removeall') === (tagIds === undefined),
				),
			'Give tagIds, except for removeall',
		),
	'clients.list': z.strictObject({
		after_id: id.optional().describe('Give what comes after this id.'),
		before_id: id
			.optional()
			.describe(
				'Give what comes before this id. In a list with the newest first, this is the next page: give the last id you have.',
			),
		child: z
			.boolean()
			.optional()
			.describe(
				'If true, will return only sub-records. If false, will return only primary client records. If omitted, will return both.',
			),
		client: z
			.boolean()
			.optional()
			.describe(
				'If true, only return client records that have an active Practice Better user account linked. If false, only return client records that do not. If omitted, return both.',
			),
		details: z
			.boolean()
			.optional()
			.describe(
				'If true, will return addresses, contacts, insurance information and other details. If false, these details are left out of each client record in the response. If omitted, these details are also left out.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('How many to give, 100 at most. Left out, it is 100.'),
		modified_eq: moment
			.optional()
			.describe('Only on exactly this moment it was last changed.'),
		modified_gte: moment
			.optional()
			.describe('Only from this moment it was last changed on.'),
		modified_lte: moment
			.optional()
			.describe('Only up to this moment it was last changed.'),
		status: z
			.array(z.enum(['pendingcreate', 'created']))
			.min(1)
			.optional()
			.describe(
				'created for clients, pendingcreate for prospective ones. Left out, you get clients.',
			),
	}),
	'clients.create': z.strictObject({
		documentsFolder: z
			.boolean()
			.optional()
			.describe('Create a documents folder for the client.'),
		isActive: z
			.boolean()
			.describe(
				'true to let the client into the client portal once they are invited, false to keep them out.',
			),
		parentRecordId: id
			.optional()
			.describe(
				'If provided, the client record will created as a sub-record/child of the record with this ID.',
			),
		profile: newClientProfileInput,
	}),
	'clients.createAndInvite': z.strictObject({
		documentsFolder: z
			.boolean()
			.optional()
			.describe('Create a documents folder for the client.'),
		foodJournalOptions: foodMoodJournalCreateRequestInput.optional(),
		foodMoodJournal: z
			.boolean()
			.optional()
			.describe('Give the client access to the Food & Mood Journal.'),
		formIds: z
			.array(id)
			.optional()
			.describe('Forms to email to the client: ids from forms.list.'),
		isActive: z
			.boolean()
			.describe(
				'true to let the client into the client portal once they are invited, false to keep them out.',
			),
		lifestyleJournal: z
			.boolean()
			.optional()
			.describe('Give the client access to the Lifestyle Journal.'),
		lifestyleJournalOptions: lifestyleJournalCreateRequestInput.optional(),
		parentRecordId: id
			.optional()
			.describe(
				'If provided, the client record will created as a sub-record/child of the record with this ID.',
			),
		profile: newClientProfileInput,
		sendInvitation: z
			.boolean()
			.describe('true to email an invitation to the client portal.'),
		sendNutriQ: z
			.boolean()
			.optional()
			.describe(
				'Flag to send the NTA NAQ form to the client (via [Nutritional Therapy Association Integration]))',
			),
		sendNutriQv2: z
			.boolean()
			.optional()
			.describe(
				'Flag to send the NTA NAQ V2 form to the client (via [Nutritional Therapy Association Integration]))',
			),
		sendWellnessQuestionnaire: z
			.boolean()
			.optional()
			.describe(
				'Flag to send the Wellness Questionnaire form to the client (via Whole Practice Integration)',
			),
		tagActions: newClientTagsInput
			.optional()
			.describe(
				'Tags to give the client. Tags can decide which team members see them.',
			),
	}),
	'clients.get': z.strictObject({
		recordId: segment.describe('The unique identifier of the client record.'),
	}),
	'clients.update': z
		.strictObject({
			recordId: segment.describe('The unique identifier of the client record.'),
			profile: clientChangeInput.describe('What to change.'),
		})
		.refine(
			(value) =>
				Object.values(value.profile).some((part) => part !== undefined),
			'Give at least one value to change',
		),
	'clients.updateContacts': z
		.strictObject({
			recordId: segment.describe('The unique identifier of the client record.'),
			profile: clientContactChangeInput.describe('What to change.'),
		})
		.refine(
			(value) =>
				Object.values(value.profile).some((part) => part !== undefined),
			'Give at least one value to change',
		),
	'clients.setPortalAccess': z.strictObject({
		recordId: segment.describe('The unique identifier of the client record.'),
		isActive: z
			.boolean()
			.describe('true lets the client in, false shuts them out.'),
	}),
	'clients.delete': z.strictObject({
		recordId: segment.describe('The unique identifier of the client record.'),
	}),
	'sessions.listSlots': z.strictObject({
		as_consultant: z
			.string()
			.describe('Act for this consultant: an id from consultants.list.'),
		day: moment.describe(
			'First moment to look from. You get the open times of 31 days.',
		),
		location: z.string().optional().describe('Only times at this location.'),
		package: z
			.string()
			.optional()
			.describe('A package of the client, to leave out times after it ends.'),
		serviceId: id.describe(
			'The unique identifier of the service. The availability slots are based on the service.',
		),
		type: z
			.enum(['face', 'phone', 'virtual'])
			.optional()
			.describe(
				'Only times for this kind of session: face is in person, virtual is telehealth.',
			),
	}),
	'consultants.getProfile': z.strictObject({
		as_consultant: z
			.string()
			.optional()
			.describe('Act for this consultant: an id from consultants.list.'),
	}),
	'consultants.updateProfile': z
		.strictObject({
			asConsultantId: id
				.optional()
				.describe(
					'Consultant to change: an id from consultants.list. Left out, it is the owner of the key.',
				),
			bio: z
				.string()
				.max(10000)
				.nullable()
				.optional()
				.describe(
					"The consultant's full biography displayed on their public profile page. Supports HTML. Null to clear.",
				),
			defaultCurrency: z
				.string()
				.nullable()
				.optional()
				.describe(
					"The ISO 4217 currency code set as this consultant's default for invoicing and billing (e.g. usd cad gbp).",
				),
			firstName: z
				.string()
				.min(1)
				.max(50)
				.optional()
				.describe(
					"The consultant's first name as set on their practitioner profile.",
				),
			lastName: z
				.string()
				.min(1)
				.max(50)
				.optional()
				.describe(
					"The consultant's last name as set on their practitioner profile.",
				),
			occupation: z
				.string()
				.max(100)
				.nullable()
				.optional()
				.describe(
					"The consultant's professional role or occupation as displayed on their public profile page (e.g. Registered Dietitian Health Coach Nutritional Therapist). Corresponds to the Professional Title field in their practitioner profile. Null to clear.",
				),
			professionalDesignations: z
				.array(professionalDesignationInput)
				.optional()
				.describe('All designations. This replaces the list.'),
			shortBio: z
				.string()
				.max(200)
				.nullable()
				.optional()
				.describe(
					"A short biographical summary displayed on the consultant's public booking page. Null to clear.",
				),
			timeZone: z
				.string()
				.min(1)
				.optional()
				.describe(
					"The consultant's time zone using Windows Standard time zone names (e.g. Eastern Standard Time).",
				),
			title: z
				.enum([
					'Mr',
					'Mr.',
					'Ms',
					'Ms.',
					'Mrs',
					'Mrs.',
					'Miss',
					'Dr',
					'Dr.',
					'Prof',
					'Prof.',
				])
				.nullable()
				.optional()
				.describe(
					"The consultant's professional title or honorific. Possible values are Mr Mr. Ms Ms. Mrs Mrs. Miss Dr Dr. Prof Prof.. Null to clear.",
				),
		})
		.refine(
			({ asConsultantId, ...rest }) =>
				Object.values(rest).some((part) => part !== undefined),
			'Give at least one value to change',
		),
	'consultants.updateSocialLinks': z
		.strictObject({
			asConsultantId: id
				.optional()
				.describe(
					'Consultant to change: an id from consultants.list. Left out, it is the owner of the key.',
				),
			socialNetworkSettings:
				socialNetworkSettingsChangeInput.describe('What to change.'),
		})
		.refine(
			(value) =>
				Object.values(value.socialNetworkSettings).some(
					(part) => part !== undefined,
				),
			'Give at least one value to change',
		),
	'consultants.updateAvailability': z
		.strictObject({
			asConsultantId: id
				.optional()
				.describe(
					'Consultant to change: an id from consultants.list. Left out, it is the owner of the key.',
				),
			availabilitySettings:
				availabilitySettingsChangeInput.describe('What to change.'),
		})
		.refine(
			(value) =>
				Object.values(value.availabilitySettings).some(
					(part) => part !== undefined,
				),
			'Give at least one value to change',
		),
	'consultants.updateBookingSettings': z
		.strictObject({
			asConsultantId: id
				.optional()
				.describe(
					'Consultant to change: an id from consultants.list. Left out, it is the owner of the key.',
				),
			bookingSettings: bookingSettingsChangeInput.describe('What to change.'),
		})
		.refine(
			(value) =>
				Object.values(value.bookingSettings).some((part) => part !== undefined),
			'Give at least one value to change',
		),
	'consultants.updatePrintSettings': z
		.strictObject({
			asConsultantId: id
				.optional()
				.describe(
					'Consultant to change: an id from consultants.list. Left out, it is the owner of the key.',
				),
			printSettings: printSettingsChangeInput.describe('What to change.'),
		})
		.refine(
			(value) =>
				Object.values(value.printSettings).some((part) => part !== undefined),
			'Give at least one value to change',
		),
	'consultants.updateProtocolSettings': z
		.strictObject({
			asConsultantId: id
				.optional()
				.describe(
					'Consultant to change: an id from consultants.list. Left out, it is the owner of the key.',
				),
			protocolSettings: protocolSettingsChangeInput.describe('What to change.'),
		})
		.refine(
			(value) =>
				Object.values(value.protocolSettings).some(
					(part) => part !== undefined,
				),
			'Give at least one value to change',
		),
	'consultants.updateWebAnalytics': z
		.strictObject({
			asConsultantId: id
				.optional()
				.describe(
					'Consultant to change: an id from consultants.list. Left out, it is the owner of the key.',
				),
			webAnalyticsSettings:
				webAnalyticsSettingsChangeInput.describe('What to change.'),
		})
		.refine(
			(value) =>
				Object.values(value.webAnalyticsSettings).some(
					(part) => part !== undefined,
				),
			'Give at least one value to change',
		),
	'dietLifestyle.get': z.strictObject({
		recordId: segment.describe('The unique identifier of the client record.'),
	}),
	'dietLifestyle.create': z
		.strictObject({
			recordId: segment.describe('The unique identifier of the client record.'),
			activitiesForCreativity: z
				.string()
				.max(10000)
				.optional()
				.describe('How the client expresses their creativity, as free text.'),
			activitiesForFun: z
				.string()
				.max(10000)
				.optional()
				.describe('What the client does for fun, as free text.'),
			dietaryRestrictions: z
				.string()
				.max(10000)
				.optional()
				.describe("The client's dietary restrictions, as free text."),
			drinksAlcohol: z
				.boolean()
				.optional()
				.describe(
					'True when the client drinks alcohol. False when the client does not drink alcohol. Null when no answer has been recorded.',
				),
			drinksCoffee: z
				.boolean()
				.optional()
				.describe(
					'True when the client drinks coffee. False when the client does not drink coffee. Null when no answer has been recorded.',
				),
			exerciseInformation: z
				.string()
				.max(10000)
				.optional()
				.describe(
					"The client's exercise regimen, such as how often they exercise and which types of exercise, as free text.",
				),
			hasPets: z
				.boolean()
				.optional()
				.describe(
					'True when the client has pets. False when the client does not have pets. Null when no answer has been recorded.',
				),
			mainStressors: z
				.string()
				.max(10000)
				.optional()
				.describe('The stressors affecting the client, as free text.'),
			notes: z
				.string()
				.max(10000)
				.optional()
				.describe(
					'Additional diet and lifestyle information about the client, as free text.',
				),
			recreationalDrugs: z
				.string()
				.max(10000)
				.optional()
				.describe("The client's recreational drug use, as free text."),
			sleepInformation: z
				.string()
				.max(10000)
				.optional()
				.describe("The client's sleep patterns and frequency, as free text."),
			smoker: z
				.boolean()
				.optional()
				.describe(
					'True when the client smokes. False when the client does not smoke. Null when no answer has been recorded.',
				),
		})
		.refine(
			({ recordId, ...rest }) =>
				Object.values(rest).some((part) => part !== undefined),
			'Give at least one value',
		),
	'dietLifestyle.update': z
		.strictObject({
			recordId: segment.describe('The unique identifier of the client record.'),
			activitiesForCreativity: z
				.string()
				.max(10000)
				.nullable()
				.optional()
				.describe('How the client expresses their creativity, as free text.'),
			activitiesForFun: z
				.string()
				.max(10000)
				.nullable()
				.optional()
				.describe('What the client does for fun, as free text.'),
			dietaryRestrictions: z
				.string()
				.max(10000)
				.nullable()
				.optional()
				.describe("The client's dietary restrictions, as free text."),
			drinksAlcohol: z
				.boolean()
				.nullable()
				.optional()
				.describe(
					'True when the client drinks alcohol. False when the client does not drink alcohol. Null when no answer has been recorded.',
				),
			drinksCoffee: z
				.boolean()
				.nullable()
				.optional()
				.describe(
					'True when the client drinks coffee. False when the client does not drink coffee. Null when no answer has been recorded.',
				),
			exerciseInformation: z
				.string()
				.max(10000)
				.nullable()
				.optional()
				.describe(
					"The client's exercise regimen, such as how often they exercise and which types of exercise, as free text.",
				),
			hasPets: z
				.boolean()
				.nullable()
				.optional()
				.describe(
					'True when the client has pets. False when the client does not have pets. Null when no answer has been recorded.',
				),
			mainStressors: z
				.string()
				.max(10000)
				.nullable()
				.optional()
				.describe('The stressors affecting the client, as free text.'),
			notes: z
				.string()
				.max(10000)
				.nullable()
				.optional()
				.describe(
					'Additional diet and lifestyle information about the client, as free text.',
				),
			recreationalDrugs: z
				.string()
				.max(10000)
				.nullable()
				.optional()
				.describe("The client's recreational drug use, as free text."),
			sleepInformation: z
				.string()
				.max(10000)
				.nullable()
				.optional()
				.describe("The client's sleep patterns and frequency, as free text."),
			smoker: z
				.boolean()
				.nullable()
				.optional()
				.describe(
					'True when the client smokes. False when the client does not smoke. Null when no answer has been recorded.',
				),
		})
		.refine(
			({ recordId, ...rest }) =>
				Object.values(rest).some((part) => part !== undefined),
			'Give at least one value',
		),
	'formRequests.list': z.strictObject({
		after_id: id.optional().describe('Give what comes after this id.'),
		before_id: id
			.optional()
			.describe(
				'Give what comes before this id. In a list with the newest first, this is the next page: give the last id you have.',
			),
		completed: z
			.boolean()
			.optional()
			.describe(
				'If true, return requests completed by the client. If false, return only incomplete requests. If omitted, return both.',
			),
		consultants: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('Only these consultants: ids from consultants.list.'),
		created_eq: moment
			.optional()
			.describe('Only on exactly this moment it was made.'),
		created_gte: moment
			.optional()
			.describe('Only from this moment it was made on.'),
		created_lte: moment
			.optional()
			.describe('Only up to this moment it was made.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('How many to give, 100 at most. Left out, it is 100.'),
		records: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('Only these clients: their record ids.'),
	}),
	'formRequests.send': z
		.strictObject({
			asConsultantId: id
				.optional()
				.describe('The ID of the consultant assigned to the form requests.'),
			clientRecordId: id.optional().describe('Record id of one client.'),
			clientRecordIds: z
				.array(id)
				.min(1)
				.optional()
				.describe('Record ids of the clients.'),
			clientRecords: clientRecordSelectionFragmentInput
				.optional()
				.describe('Clients by record id or by tag.'),
			formIds: z
				.array(id)
				.min(1)
				.describe('Forms to send: ids from forms.list.'),
			notes: z
				.string()
				.max(2000)
				.optional()
				.describe(
					'An optional message to the client about completing the forms.',
				),
			packageInstanceId: id
				.optional()
				.describe(
					'Link the forms to this package of the client. With clientRecordId only.',
				),
			sendNutriQ: z
				.boolean()
				.optional()
				.describe(
					'True to send the NTA NAQ form to the client (via [Nutritional Therapy Association Integration])). False or null to skip.',
				),
			sendNutriQv2: z
				.boolean()
				.optional()
				.describe(
					'True to send the NTA NAQ V2 form to the client (via [Nutritional Therapy Association Integration])). False or null to skip.',
				),
			sendWellnessQuestionnaire: z
				.boolean()
				.optional()
				.describe(
					'True to send the Wellness Questionnaire form to the client (via Whole Practice Integration). False or null to skip.',
				),
			sessionId: id
				.optional()
				.describe(
					'Link the forms to this session: a one-on-one session with clientRecordId, a group session with several clients.',
				),
		})
		.refine(
			(value) =>
				[
					value.clientRecordId,
					value.clientRecordIds,
					value.clientRecords,
				].filter((part) => part !== undefined).length === 1 &&
				((value.clientRecords?.ids ?? value.clientRecords?.tagIds) !==
					undefined ||
					value.clientRecords === undefined),
			'Name the clients in one way: clientRecordId, clientRecordIds, or clientRecords with ids or tagIds',
		)
		.refine(
			(value) =>
				value.packageInstanceId === undefined ||
				value.clientRecordId !== undefined,
			'packageInstanceId goes with clientRecordId',
		),
	'formRequests.get': z.strictObject({
		requestId: segment.describe('The unique identifier of the form request.'),
	}),
	'formRequests.download': z
		.strictObject({
			requestId: segment.describe('The unique identifier of the form request.'),
			format: z
				.enum(['pdf', 'excel', 'signature'])
				.default('pdf')
				.describe(
					'pdf, excel for a spreadsheet, or signature for the image of the signature.',
				),
			notes: z
				.boolean()
				.optional()
				.describe(
					'true to print the review notes of the practitioner too. For a PDF only. Left out, Practice Better uses false.',
				),
		})
		.refine(
			(value) => value.notes === undefined || value.format === 'pdf',
			'notes is for a PDF',
		),
	'forms.list': z.strictObject({
		after_id: id.optional().describe('Give what comes after this id.'),
		before_id: id
			.optional()
			.describe(
				'Give what comes before this id. In a list with the newest first, this is the next page: give the last id you have.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('How many to give, 100 at most. Left out, it is 100.'),
		team_for: z
			.enum(['all', 'self', 'other'])
			.optional()
			.describe(
				'all for the whole team, self for your own, other for those of the others. Left out, you get your own and those shared with you.',
			),
	}),
	'insuranceClaims.list': z.strictObject({
		after_id: id.optional().describe('Give what comes after this id.'),
		before_id: id
			.optional()
			.describe(
				'Give what comes before this id. In a list with the newest first, this is the next page: give the last id you have.',
			),
		consultants: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('Only these consultants: ids from consultants.list.'),
		date_eq: moment.optional().describe('Only on exactly this moment.'),
		date_gte: moment.optional().describe('Only from this moment on.'),
		date_lte: moment.optional().describe('Only up to this moment.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('How many to give, 100 at most. Left out, it is 100.'),
		records: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('Only these clients: their record ids.'),
		submissionstatus: z
			.array(
				z.enum([
					'draft',
					'readytosubmit',
					'submitted',
					'rejected',
					'paid',
					'denied',
				]),
			)
			.min(1)
			.optional()
			.describe(
				'The submission statuses of the CMS-1500 forms to retrieve. Possible values are draft readytosubmit submitted rejected paid denied.',
			),
	}),
	'insuranceClaims.get': z.strictObject({
		formId: segment.describe('The unique identifier of the CMS-1500 form.'),
	}),
	'insuranceClaims.download': z.strictObject({
		formId: segment.describe('The unique identifier of the CMS-1500 form.'),
		format: z.enum(['pdf', 'text']).default('pdf').describe('pdf or text.'),
	}),
	'invoices.list': z.strictObject({
		after_id: id.optional().describe('Give what comes after this id.'),
		before_id: id
			.optional()
			.describe(
				'Give what comes before this id. In a list with the newest first, this is the next page: give the last id you have.',
			),
		consultants: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('Only these consultants: ids from consultants.list.'),
		invoicedate_eq: moment
			.optional()
			.describe('Only on exactly this invoice date.'),
		invoicedate_gte: moment
			.optional()
			.describe('Only from this invoice date on.'),
		invoicedate_lte: moment
			.optional()
			.describe('Only up to this invoice date.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('How many to give, 100 at most. Left out, it is 100.'),
		paymentstatus: z
			.array(z.enum(['unpaid', 'partial', 'paid']))
			.min(1)
			.optional()
			.describe(
				'The payment statuses of the invoices to retrieve. Possible values are unpaid partial paid.',
			),
		records: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('Only these clients: their record ids.'),
	}),
	'invoices.get': z.strictObject({
		invoiceId: segment.describe('The unique identifier of the invoice.'),
	}),
	'invoices.download': z.strictObject({
		invoiceId: segment.describe('The unique identifier of the invoice.'),
		format: z
			.enum(['media'])
			.default('media')
			.describe('Always media, the file itself.'),
	}),
	'journalEntries.list': z.strictObject({
		after_id: id.optional().describe('Give what comes after this id.'),
		before_id: id
			.optional()
			.describe(
				'Give what comes before this id. In a list with the newest first, this is the next page: give the last id you have.',
			),
		entrydate_eq: day.optional().describe('Only on exactly this day.'),
		entrydate_gte: day.optional().describe('Only from this day on.'),
		entrydate_lte: day.optional().describe('Only up to this day.'),
		journals: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('Filter the entries created within these journal IDs.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('How many to give, 100 at most. Left out, it is 100.'),
		records: z
			.array(z.string())
			.min(1)
			.describe('Only these clients: their record ids.'),
		types: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'The types of entries to retrieve. Possible values are activity applehealthlifestyle applehealthnutrition bowel cronometerdiaryfood cronometerdiarymetric fitbit garmin ouraring foodintake foodintakesummary foodsnapshot measurements mood note sleep water weightchange. measurements is an alias of weightchange and returns the same entries.',
			),
	}),
	'labRequests.list': z.strictObject({
		after_id: id.optional().describe('Give what comes after this id.'),
		before_id: id
			.optional()
			.describe(
				'Give what comes before this id. In a list with the newest first, this is the next page: give the last id you have.',
			),
		consultants: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('Only these consultants: ids from consultants.list.'),
		created_eq: moment
			.optional()
			.describe('Only on exactly this moment it was made.'),
		created_gte: moment
			.optional()
			.describe('Only from this moment it was made on.'),
		created_lte: moment
			.optional()
			.describe('Only up to this moment it was made.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('How many to give, 100 at most. Left out, it is 100.'),
		records: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('Only these clients: their record ids.'),
		requeststatus: z
			.array(
				z.enum([
					'inprogress',
					'requisitionready',
					'resultsavailable',
					'cancelled',
				]),
			)
			.min(1)
			.optional()
			.describe(
				'The request statuses of the lab requests to retrieve. Possible values are inprogress requisitionready resultsavailable cancelled.',
			),
	}),
	'labRequests.get': z.strictObject({
		labRequestId: segment.describe('The unique identifier of the lab request.'),
	}),
	'labRequests.getAttachment': z.strictObject({
		itemId: segment.describe('The unique identifier of the attachment.'),
		labRequestId: segment.describe('The unique identifier of the lab request.'),
	}),
	'labRequests.downloadAttachment': z.strictObject({
		itemId: segment.describe('The unique identifier of the attachment.'),
		labRequestId: segment.describe('The unique identifier of the lab request.'),
		format: z
			.enum(['media'])
			.default('media')
			.describe('Always media, the file itself.'),
	}),
	'bloodMeasurements.list': z.strictObject({
		recordId: segment.describe('The unique identifier of the client record.'),
		after_id: id.optional().describe('Give what comes after this id.'),
		before_id: id
			.optional()
			.describe(
				'Give what comes before this id. In a list with the newest first, this is the next page: give the last id you have.',
			),
		entrydate_eq: day.optional().describe('Only on exactly this day.'),
		entrydate_gte: day.optional().describe('Only from this day on.'),
		entrydate_lte: day.optional().describe('Only up to this day.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('How many to give, 100 at most. Left out, it is 100.'),
	}),
	'bloodMeasurements.create': z
		.strictObject({
			recordId: segment.describe('The unique identifier of the client record.'),
			alanineTransaminase: measurableDoseInput
				.optional()
				.describe('Alanine transaminase, with its unit.'),
			albumin: measurableDoseInput
				.optional()
				.describe('Albumin, with its unit.'),
			albuminGlobulinRatio: measurableDoseInput
				.optional()
				.describe('Albumin globulin ratio, with its unit.'),
			alkalinePhosphatase: measurableDoseInput
				.optional()
				.describe('Alkaline phosphatase, with its unit.'),
			antithyroglobulinAb: measurableDoseInput
				.optional()
				.describe('Antithyroglobulin ab, with its unit.'),
			aspartateAminoTransferase: measurableDoseInput
				.optional()
				.describe('Aspartate amino transferase, with its unit.'),
			basophils: measurableDoseInput
				.optional()
				.describe('Basophils, with its unit.'),
			bilirubin: measurableDoseInput
				.optional()
				.describe('Bilirubin, with its unit.'),
			bloodUreaNitrogen: measurableDoseInput
				.optional()
				.describe('Blood urea nitrogen, with its unit.'),
			bunCreatinineRatio: measurableDoseInput
				.optional()
				.describe('Bun creatinine ratio, with its unit.'),
			calcium: measurableDoseInput
				.optional()
				.describe('Calcium, with its unit.'),
			chloride: measurableDoseInput
				.optional()
				.describe('Chloride, with its unit.'),
			cReactiveProtein: measurableDoseInput
				.optional()
				.describe('C reactive protein, with its unit.'),
			creatinine: measurableDoseInput
				.optional()
				.describe('Creatinine, with its unit.'),
			entryDate: day.describe('Day of the measurement, such as 2026-12-01.'),
			eosinophils: measurableDoseInput
				.optional()
				.describe('Eosinophils, with its unit.'),
			estimatedChdRisk: measurableDoseInput
				.optional()
				.describe('Estimated chd risk, with its unit.'),
			freeThyroxine: measurableDoseInput
				.optional()
				.describe('Free thyroxine, with its unit.'),
			globulin: measurableDoseInput
				.optional()
				.describe('Globulin, with its unit.'),
			glomerularFiltrationRate: measurableDoseInput
				.optional()
				.describe('Glomerular filtration rate, with its unit.'),
			glucose: measurableDoseInput
				.optional()
				.describe('Glucose, with its unit.'),
			glycatedHemoglobin: measurableDoseInput
				.optional()
				.describe('Glycated hemoglobin, with its unit.'),
			hdlCholesterol: measurableDoseInput
				.optional()
				.describe('Hdl cholesterol, with its unit.'),
			hematocrit: measurableDoseInput
				.optional()
				.describe('Hematocrit, with its unit.'),
			hemoglobin: measurableDoseInput
				.optional()
				.describe('Hemoglobin, with its unit.'),
			immatureCells: measurableDoseInput
				.optional()
				.describe('Immature cells, with its unit.'),
			iron: measurableDoseInput.optional().describe('Iron, with its unit.'),
			lactateDehydrogenase: measurableDoseInput
				.optional()
				.describe('Lactate dehydrogenase, with its unit.'),
			ldlCholesterol: measurableDoseInput
				.optional()
				.describe('Ldl cholesterol, with its unit.'),
			lymphs: measurableDoseInput.optional().describe('Lymphs, with its unit.'),
			magnesium: measurableDoseInput
				.optional()
				.describe('Magnesium, with its unit.'),
			meanCorpuscularHemoglobin: measurableDoseInput
				.optional()
				.describe('Mean corpuscular hemoglobin, with its unit.'),
			meanCorpuscularHemoglobinConcentration: measurableDoseInput
				.optional()
				.describe('Mean corpuscular hemoglobin concentration, with its unit.'),
			meanCorpuscularVolume: measurableDoseInput
				.optional()
				.describe('Mean corpuscular volume, with its unit.'),
			monocytes: measurableDoseInput
				.optional()
				.describe('Monocytes, with its unit.'),
			neutrophils: measurableDoseInput
				.optional()
				.describe('Neutrophils, with its unit.'),
			neutrophilsAbsolute: measurableDoseInput
				.optional()
				.describe('Neutrophils absolute, with its unit.'),
			phosphorus: measurableDoseInput
				.optional()
				.describe('Phosphorus, with its unit.'),
			platelets: measurableDoseInput
				.optional()
				.describe('Platelets, with its unit.'),
			potassium: measurableDoseInput
				.optional()
				.describe('Potassium, with its unit.'),
			redBloodCellCount: measurableDoseInput
				.optional()
				.describe('Red blood cell count, with its unit.'),
			redBloodCellDistribution: measurableDoseInput
				.optional()
				.describe('Red blood cell distribution, with its unit.'),
			reverseTriiodothyronine: measurableDoseInput
				.optional()
				.describe('Reverse triiodothyronine, with its unit.'),
			sodium: measurableDoseInput.optional().describe('Sodium, with its unit.'),
			thyroidPeroxidaseAb: measurableDoseInput
				.optional()
				.describe('Thyroid peroxidase ab, with its unit.'),
			thyroidStimulatingHormone: measurableDoseInput
				.optional()
				.describe('Thyroid stimulating hormone, with its unit.'),
			thyroxine: measurableDoseInput
				.optional()
				.describe('Thyroxine, with its unit.'),
			totalCholesterol: measurableDoseInput
				.optional()
				.describe('Total cholesterol, with its unit.'),
			totalCholesterolHdlCholesterolRatio: measurableDoseInput
				.optional()
				.describe('Total cholesterol hdl cholesterol ratio, with its unit.'),
			totalProtein: measurableDoseInput
				.optional()
				.describe('Total protein, with its unit.'),
			triiodothyronine: measurableDoseInput
				.optional()
				.describe('Triiodothyronine, with its unit.'),
			tryglycerides: measurableDoseInput
				.optional()
				.describe('Tryglycerides, with its unit.'),
			uricAcid: measurableDoseInput
				.optional()
				.describe('Uric acid, with its unit.'),
			urinePhLevelDay: measurableDoseInput
				.optional()
				.describe('Urine ph level day, with its unit.'),
			urinePhLevelEvening: measurableDoseInput
				.optional()
				.describe('Urine ph level evening, with its unit.'),
			urinePhLevelMorning: measurableDoseInput
				.optional()
				.describe('Urine ph level morning, with its unit.'),
			vitaminD3: measurableDoseInput
				.optional()
				.describe('Vitamin d3, with its unit.'),
			vldlCholesterol: measurableDoseInput
				.optional()
				.describe('Vldl cholesterol, with its unit.'),
			whiteBloodCellCount: measurableDoseInput
				.optional()
				.describe('White blood cell count, with its unit.'),
		})
		.refine(
			({ recordId, entryDate, ...rest }) =>
				Object.values(rest).some((part) => part !== undefined),
			'Give at least one measurement',
		),
	'bloodMeasurements.update': z
		.strictObject({
			recordId: segment.describe('The unique identifier of the client record.'),
			id: id.describe('Id of the entry, from bloodMeasurements.list.'),
			alanineTransaminase: z
				.strictObject({
					amount: z
						.number()
						.describe(
							'The numeric quantity of the measurement, expressed in the unit given by unit.',
						),
					unit: z
						.string()
						.describe(
							'The unit label stored with the amount, for example mg/dL.',
						),
				})
				.nullable()
				.optional(),
			albumin: z
				.strictObject({
					amount: z
						.number()
						.describe(
							'The numeric quantity of the measurement, expressed in the unit given by unit.',
						),
					unit: z
						.string()
						.describe(
							'The unit label stored with the amount, for example mg/dL.',
						),
				})
				.nullable()
				.optional(),
			albuminGlobulinRatio: z
				.strictObject({
					amount: z
						.number()
						.describe(
							'The numeric quantity of the measurement, expressed in the unit given by unit.',
						),
					unit: z
						.string()
						.describe(
							'The unit label stored with the amount, for example mg/dL.',
						),
				})
				.nullable()
				.optional(),
			alkalinePhosphatase: z
				.strictObject({
					amount: z
						.number()
						.describe(
							'The numeric quantity of the measurement, expressed in the unit given by unit.',
						),
					unit: z
						.string()
						.describe(
							'The unit label stored with the amount, for example mg/dL.',
						),
				})
				.nullable()
				.optional(),
			antithyroglobulinAb: z
				.strictObject({
					amount: z
						.number()
						.describe(
							'The numeric quantity of the measurement, expressed in the unit given by unit.',
						),
					unit: z
						.string()
						.describe(
							'The unit label stored with the amount, for example mg/dL.',
						),
				})
				.nullable()
				.optional(),
			aspartateAminoTransferase: z
				.strictObject({
					amount: z
						.number()
						.describe(
							'The numeric quantity of the measurement, expressed in the unit given by unit.',
						),
					unit: z
						.string()
						.describe(
							'The unit label stored with the amount, for example mg/dL.',
						),
				})
				.nullable()
				.optional(),
			basophils: z
				.strictObject({
					amount: z
						.number()
						.describe(
							'The numeric quantity of the measurement, expressed in the unit given by unit.',
						),
					unit: z
						.string()
						.describe(
							'The unit label stored with the amount, for example mg/dL.',
						),
				})
				.nullable()
				.optional(),
			bilirubin: z
				.strictObject({
					amount: z
						.number()
						.describe(
							'The numeric quantity of the measurement, expressed in the unit given by unit.',
						),
					unit: z
						.string()
						.describe(
							'The unit label stored with the amount, for example mg/dL.',
						),
				})
				.nullable()
				.optional(),
			bloodUreaNitrogen: z
				.strictObject({
					amount: z
						.number()
						.describe(
							'The numeric quantity of the measurement, expressed in the unit given by unit.',
						),
					unit: z
						.string()
						.describe(
							'The unit label stored with the amount, for example mg/dL.',
						),
				})
				.nullable()
				.optional(),
			bunCreatinineRatio: z
				.strictObject({
					amount: z
						.number()
						.describe(
							'The numeric quantity of the measurement, expressed in the unit given by unit.',
						),
					unit: z
						.string()
						.describe(
							'The unit label stored with the amount, for example mg/dL.',
						),
				})
				.nullable()
				.optional(),
			calcium: z
				.strictObject({
					amount: z
						.number()
						.describe(
							'The numeric quantity of the measurement, expressed in the unit given by unit.',
						),
					unit: z
						.string()
						.describe(
							'The unit label stored with the amount, for example mg/dL.',
						),
				})
				.nullable()
				.optional(),
			chloride: z
				.strictObject({
					amount: z
						.number()
						.describe(
							'The numeric quantity of the measurement, expressed in the unit given by unit.',
						),
					unit: z
						.string()
						.describe(
							'The unit label stored with the amount, for example mg/dL.',
						),
				})
				.nullable()
				.optional(),
			cReactiveProtein: z
				.strictObject({
					amount: z
						.number()
						.describe(
							'The numeric quantity of the measurement, expressed in the unit given by unit.',
						),
					unit: z
						.string()
						.describe(
							'The unit label stored with the amount, for example mg/dL.',
						),
				})
				.nullable()
				.optional(),
			creatinine: z
				.strictObject({
					amount: z
						.number()
						.describe(
							'The numeric quantity of the measurement, expressed in the unit given by unit.',
						),
					unit: z
						.string()
						.describe(
							'The unit label stored with the amount, for example mg/dL.',
						),
				})
				.nullable()
				.optional(),
			entryDate: day.optional().describe('Another day for the entry.'),
			eosinophils: z
				.strictObject({
					amount: z
						.number()
						.describe(
							'The numeric quantity of the measurement, expressed in the unit given by unit.',
						),
					unit: z
						.string()
						.describe(
							'The unit label stored with the amount, for example mg/dL.',
						),
				})
				.nullable()
				.optional(),
			estimatedChdRisk: z
				.strictObject({
					amount: z
						.number()
						.describe(
							'The numeric quantity of the measurement, expressed in the unit given by unit.',
						),
					unit: z
						.string()
						.describe(
							'The unit label stored with the amount, for example mg/dL.',
						),
				})
				.nullable()
				.optional(),
			freeThyroxine: z
				.strictObject({
					amount: z
						.number()
						.describe(
							'The numeric quantity of the measurement, expressed in the unit given by unit.',
						),
					unit: z
						.string()
						.describe(
							'The unit label stored with the amount, for example mg/dL.',
						),
				})
				.nullable()
				.optional(),
			globulin: z
				.strictObject({
					amount: z
						.number()
						.describe(
							'The numeric quantity of the measurement, expressed in the unit given by unit.',
						),
					unit: z
						.string()
						.describe(
							'The unit label stored with the amount, for example mg/dL.',
						),
				})
				.nullable()
				.optional(),
			glomerularFiltrationRate: z
				.strictObject({
					amount: z
						.number()
						.describe(
							'The numeric quantity of the measurement, expressed in the unit given by unit.',
						),
					unit: z
						.string()
						.describe(
							'The unit label stored with the amount, for example mg/dL.',
						),
				})
				.nullable()
				.optional(),
			glucose: z
				.strictObject({
					amount: z
						.number()
						.describe(
							'The numeric quantity of the measurement, expressed in the unit given by unit.',
						),
					unit: z
						.string()
						.describe(
							'The unit label stored with the amount, for example mg/dL.',
						),
				})
				.nullable()
				.optional(),
			glycatedHemoglobin: z
				.strictObject({
					amount: z
						.number()
						.describe(
							'The numeric quantity of the measurement, expressed in the unit given by unit.',
						),
					unit: z
						.string()
						.describe(
							'The unit label stored with the amount, for example mg/dL.',
						),
				})
				.nullable()
				.optional(),
			hdlCholesterol: z
				.strictObject({
					amount: z
						.number()
						.describe(
							'The numeric quantity of the measurement, expressed in the unit given by unit.',
						),
					unit: z
						.string()
						.describe(
							'The unit label stored with the amount, for example mg/dL.',
						),
				})
				.nullable()
				.optional(),
			hematocrit: z
				.strictObject({
					amount: z
						.number()
						.describe(
							'The numeric quantity of the measurement, expressed in the unit given by unit.',
						),
					unit: z
						.string()
						.describe(
							'The unit label stored with the amount, for example mg/dL.',
						),
				})
				.nullable()
				.optional(),
			hemoglobin: z
				.strictObject({
					amount: z
						.number()
						.describe(
							'The numeric quantity of the measurement, expressed in the unit given by unit.',
						),
					unit: z
						.string()
						.describe(
							'The unit label stored with the amount, for example mg/dL.',
						),
				})
				.nullable()
				.optional(),
			immatureCells: z
				.strictObject({
					amount: z
						.number()
						.describe(
							'The numeric quantity of the measurement, expressed in the unit given by unit.',
						),
					unit: z
						.string()
						.describe(
							'The unit label stored with the amount, for example mg/dL.',
						),
				})
				.nullable()
				.optional(),
			iron: z
				.strictObject({
					amount: z
						.number()
						.describe(
							'The numeric quantity of the measurement, expressed in the unit given by unit.',
						),
					unit: z
						.string()
						.describe(
							'The unit label stored with the amount, for example mg/dL.',
						),
				})
				.nullable()
				.optional(),
			lactateDehydrogenase: z
				.strictObject({
					amount: z
						.number()
						.describe(
							'The numeric quantity of the measurement, expressed in the unit given by unit.',
						),
					unit: z
						.string()
						.describe(
							'The unit label stored with the amount, for example mg/dL.',
						),
				})
				.nullable()
				.optional(),
			ldlCholesterol: z
				.strictObject({
					amount: z
						.number()
						.describe(
							'The numeric quantity of the measurement, expressed in the unit given by unit.',
						),
					unit: z
						.string()
						.describe(
							'The unit label stored with the amount, for example mg/dL.',
						),
				})
				.nullable()
				.optional(),
			lymphs: z
				.strictObject({
					amount: z
						.number()
						.describe(
							'The numeric quantity of the measurement, expressed in the unit given by unit.',
						),
					unit: z
						.string()
						.describe(
							'The unit label stored with the amount, for example mg/dL.',
						),
				})
				.nullable()
				.optional(),
			magnesium: z
				.strictObject({
					amount: z
						.number()
						.describe(
							'The numeric quantity of the measurement, expressed in the unit given by unit.',
						),
					unit: z
						.string()
						.describe(
							'The unit label stored with the amount, for example mg/dL.',
						),
				})
				.nullable()
				.optional(),
			meanCorpuscularHemoglobin: z
				.strictObject({
					amount: z
						.number()
						.describe(
							'The numeric quantity of the measurement, expressed in the unit given by unit.',
						),
					unit: z
						.string()
						.describe(
							'The unit label stored with the amount, for example mg/dL.',
						),
				})
				.nullable()
				.optional(),
			meanCorpuscularHemoglobinConcentration: z
				.strictObject({
					amount: z
						.number()
						.describe(
							'The numeric quantity of the measurement, expressed in the unit given by unit.',
						),
					unit: z
						.string()
						.describe(
							'The unit label stored with the amount, for example mg/dL.',
						),
				})
				.nullable()
				.optional(),
			meanCorpuscularVolume: z
				.strictObject({
					amount: z
						.number()
						.describe(
							'The numeric quantity of the measurement, expressed in the unit given by unit.',
						),
					unit: z
						.string()
						.describe(
							'The unit label stored with the amount, for example mg/dL.',
						),
				})
				.nullable()
				.optional(),
			monocytes: z
				.strictObject({
					amount: z
						.number()
						.describe(
							'The numeric quantity of the measurement, expressed in the unit given by unit.',
						),
					unit: z
						.string()
						.describe(
							'The unit label stored with the amount, for example mg/dL.',
						),
				})
				.nullable()
				.optional(),
			neutrophils: z
				.strictObject({
					amount: z
						.number()
						.describe(
							'The numeric quantity of the measurement, expressed in the unit given by unit.',
						),
					unit: z
						.string()
						.describe(
							'The unit label stored with the amount, for example mg/dL.',
						),
				})
				.nullable()
				.optional(),
			neutrophilsAbsolute: z
				.strictObject({
					amount: z
						.number()
						.describe(
							'The numeric quantity of the measurement, expressed in the unit given by unit.',
						),
					unit: z
						.string()
						.describe(
							'The unit label stored with the amount, for example mg/dL.',
						),
				})
				.nullable()
				.optional(),
			phosphorus: z
				.strictObject({
					amount: z
						.number()
						.describe(
							'The numeric quantity of the measurement, expressed in the unit given by unit.',
						),
					unit: z
						.string()
						.describe(
							'The unit label stored with the amount, for example mg/dL.',
						),
				})
				.nullable()
				.optional(),
			platelets: z
				.strictObject({
					amount: z
						.number()
						.describe(
							'The numeric quantity of the measurement, expressed in the unit given by unit.',
						),
					unit: z
						.string()
						.describe(
							'The unit label stored with the amount, for example mg/dL.',
						),
				})
				.nullable()
				.optional(),
			potassium: z
				.strictObject({
					amount: z
						.number()
						.describe(
							'The numeric quantity of the measurement, expressed in the unit given by unit.',
						),
					unit: z
						.string()
						.describe(
							'The unit label stored with the amount, for example mg/dL.',
						),
				})
				.nullable()
				.optional(),
			redBloodCellCount: z
				.strictObject({
					amount: z
						.number()
						.describe(
							'The numeric quantity of the measurement, expressed in the unit given by unit.',
						),
					unit: z
						.string()
						.describe(
							'The unit label stored with the amount, for example mg/dL.',
						),
				})
				.nullable()
				.optional(),
			redBloodCellDistribution: z
				.strictObject({
					amount: z
						.number()
						.describe(
							'The numeric quantity of the measurement, expressed in the unit given by unit.',
						),
					unit: z
						.string()
						.describe(
							'The unit label stored with the amount, for example mg/dL.',
						),
				})
				.nullable()
				.optional(),
			reverseTriiodothyronine: z
				.strictObject({
					amount: z
						.number()
						.describe(
							'The numeric quantity of the measurement, expressed in the unit given by unit.',
						),
					unit: z
						.string()
						.describe(
							'The unit label stored with the amount, for example mg/dL.',
						),
				})
				.nullable()
				.optional(),
			sodium: z
				.strictObject({
					amount: z
						.number()
						.describe(
							'The numeric quantity of the measurement, expressed in the unit given by unit.',
						),
					unit: z
						.string()
						.describe(
							'The unit label stored with the amount, for example mg/dL.',
						),
				})
				.nullable()
				.optional(),
			thyroidPeroxidaseAb: z
				.strictObject({
					amount: z
						.number()
						.describe(
							'The numeric quantity of the measurement, expressed in the unit given by unit.',
						),
					unit: z
						.string()
						.describe(
							'The unit label stored with the amount, for example mg/dL.',
						),
				})
				.nullable()
				.optional(),
			thyroidStimulatingHormone: z
				.strictObject({
					amount: z
						.number()
						.describe(
							'The numeric quantity of the measurement, expressed in the unit given by unit.',
						),
					unit: z
						.string()
						.describe(
							'The unit label stored with the amount, for example mg/dL.',
						),
				})
				.nullable()
				.optional(),
			thyroxine: z
				.strictObject({
					amount: z
						.number()
						.describe(
							'The numeric quantity of the measurement, expressed in the unit given by unit.',
						),
					unit: z
						.string()
						.describe(
							'The unit label stored with the amount, for example mg/dL.',
						),
				})
				.nullable()
				.optional(),
			totalCholesterol: z
				.strictObject({
					amount: z
						.number()
						.describe(
							'The numeric quantity of the measurement, expressed in the unit given by unit.',
						),
					unit: z
						.string()
						.describe(
							'The unit label stored with the amount, for example mg/dL.',
						),
				})
				.nullable()
				.optional(),
			totalCholesterolHdlCholesterolRatio: z
				.strictObject({
					amount: z
						.number()
						.describe(
							'The numeric quantity of the measurement, expressed in the unit given by unit.',
						),
					unit: z
						.string()
						.describe(
							'The unit label stored with the amount, for example mg/dL.',
						),
				})
				.nullable()
				.optional(),
			totalProtein: z
				.strictObject({
					amount: z
						.number()
						.describe(
							'The numeric quantity of the measurement, expressed in the unit given by unit.',
						),
					unit: z
						.string()
						.describe(
							'The unit label stored with the amount, for example mg/dL.',
						),
				})
				.nullable()
				.optional(),
			triiodothyronine: z
				.strictObject({
					amount: z
						.number()
						.describe(
							'The numeric quantity of the measurement, expressed in the unit given by unit.',
						),
					unit: z
						.string()
						.describe(
							'The unit label stored with the amount, for example mg/dL.',
						),
				})
				.nullable()
				.optional(),
			tryglycerides: z
				.strictObject({
					amount: z
						.number()
						.describe(
							'The numeric quantity of the measurement, expressed in the unit given by unit.',
						),
					unit: z
						.string()
						.describe(
							'The unit label stored with the amount, for example mg/dL.',
						),
				})
				.nullable()
				.optional(),
			uricAcid: z
				.strictObject({
					amount: z
						.number()
						.describe(
							'The numeric quantity of the measurement, expressed in the unit given by unit.',
						),
					unit: z
						.string()
						.describe(
							'The unit label stored with the amount, for example mg/dL.',
						),
				})
				.nullable()
				.optional(),
			urinePhLevelDay: z
				.strictObject({
					amount: z
						.number()
						.describe(
							'The numeric quantity of the measurement, expressed in the unit given by unit.',
						),
					unit: z
						.string()
						.describe(
							'The unit label stored with the amount, for example mg/dL.',
						),
				})
				.nullable()
				.optional(),
			urinePhLevelEvening: z
				.strictObject({
					amount: z
						.number()
						.describe(
							'The numeric quantity of the measurement, expressed in the unit given by unit.',
						),
					unit: z
						.string()
						.describe(
							'The unit label stored with the amount, for example mg/dL.',
						),
				})
				.nullable()
				.optional(),
			urinePhLevelMorning: z
				.strictObject({
					amount: z
						.number()
						.describe(
							'The numeric quantity of the measurement, expressed in the unit given by unit.',
						),
					unit: z
						.string()
						.describe(
							'The unit label stored with the amount, for example mg/dL.',
						),
				})
				.nullable()
				.optional(),
			vitaminD3: z
				.strictObject({
					amount: z
						.number()
						.describe(
							'The numeric quantity of the measurement, expressed in the unit given by unit.',
						),
					unit: z
						.string()
						.describe(
							'The unit label stored with the amount, for example mg/dL.',
						),
				})
				.nullable()
				.optional(),
			vldlCholesterol: z
				.strictObject({
					amount: z
						.number()
						.describe(
							'The numeric quantity of the measurement, expressed in the unit given by unit.',
						),
					unit: z
						.string()
						.describe(
							'The unit label stored with the amount, for example mg/dL.',
						),
				})
				.nullable()
				.optional(),
			whiteBloodCellCount: z
				.strictObject({
					amount: z
						.number()
						.describe(
							'The numeric quantity of the measurement, expressed in the unit given by unit.',
						),
					unit: z
						.string()
						.describe(
							'The unit label stored with the amount, for example mg/dL.',
						),
				})
				.nullable()
				.optional(),
		})
		.refine(
			({ recordId, id: entry, ...rest }) =>
				Object.values(rest).some((part) => part !== undefined),
			'Give at least one value to change',
		),
	'bloodMeasurements.delete': z.strictObject({
		recordId: segment.describe('The unique identifier of the client record.'),
		measurementsId: id.describe('The unique identifier of the measurement.'),
	}),
	'bloodMeasurements.get': z.strictObject({
		measurementsId: segment.describe(
			'The unique identifier of the measurement.',
		),
		recordId: segment.describe('The unique identifier of the client record.'),
	}),
	'bodyMeasurements.list': z.strictObject({
		recordId: segment.describe('The unique identifier of the client record.'),
		after_id: id.optional().describe('Give what comes after this id.'),
		before_id: id
			.optional()
			.describe(
				'Give what comes before this id. In a list with the newest first, this is the next page: give the last id you have.',
			),
		entrydate_eq: day.optional().describe('Only on exactly this day.'),
		entrydate_gte: day.optional().describe('Only from this day on.'),
		entrydate_lte: day.optional().describe('Only up to this day.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('How many to give, 100 at most. Left out, it is 100.'),
	}),
	'bodyMeasurements.create': z
		.strictObject({
			recordId: segment.describe('The unique identifier of the client record.'),
			abdomenCircumferenceInInches: z
				.number()
				.optional()
				.describe(
					"The circumference of the client's abdomen, in inches for imperial accounts or centimeters for metric accounts.",
				),
			bloodOxygenLevel: z
				.number()
				.optional()
				.describe("The client's blood oxygen saturation, as a percentage."),
			bloodPressure: bloodPressureFragmentInput.optional(),
			bodyFatPercentage: z
				.number()
				.optional()
				.describe(
					"The client's body fat as a percentage of total body weight.",
				),
			bodyMassIndex: z
				.number()
				.optional()
				.describe("The client's body mass index (BMI)."),
			calfCircumferenceInInches: z
				.number()
				.optional()
				.describe(
					"The circumference of the client's left calf, in inches for imperial accounts or centimeters for metric accounts.",
				),
			calfRightCircumferenceInInches: z
				.number()
				.optional()
				.describe(
					"The circumference of the client's right calf, in inches for imperial accounts or centimeters for metric accounts.",
				),
			chestCircumferenceInInches: z
				.number()
				.optional()
				.describe(
					"The circumference of the client's chest, in inches for imperial accounts or centimeters for metric accounts.",
				),
			entryDate: day.describe('Day of the measurement, such as 2026-12-01.'),
			heartRate: z
				.number()
				.optional()
				.describe("The client's heart rate, in beats per minute (BPM)."),
			heightInInches: z
				.number()
				.optional()
				.describe(
					"The client's height, in inches for imperial accounts or centimeters for metric accounts.",
				),
			hipsCircumferenceInInches: z
				.number()
				.optional()
				.describe(
					"The circumference of the client's hips, in inches for imperial accounts or centimeters for metric accounts.",
				),
			neckCircumferenceInInches: z
				.number()
				.optional()
				.describe(
					"The circumference of the client's neck, in inches for imperial accounts or centimeters for metric accounts.",
				),
			thighCircumferenceInInches: z
				.number()
				.optional()
				.describe(
					"The circumference of the client's left thigh, in inches for imperial accounts or centimeters for metric accounts.",
				),
			thighRightCircumferenceInInches: z
				.number()
				.optional()
				.describe(
					"The circumference of the client's right thigh, in inches for imperial accounts or centimeters for metric accounts.",
				),
			underBustCircumferenceInInches: z
				.number()
				.optional()
				.describe(
					"The circumference of the client's torso directly under the bust, in inches for imperial accounts or centimeters for metric accounts.",
				),
			upperArmCircumferenceInInches: z
				.number()
				.optional()
				.describe(
					"The circumference of the client's left upper arm, in inches for imperial accounts or centimeters for metric accounts.",
				),
			upperArmRightCircumferenceInInches: z
				.number()
				.optional()
				.describe(
					"The circumference of the client's right upper arm, in inches for imperial accounts or centimeters for metric accounts.",
				),
			waistCircumferenceInInches: z
				.number()
				.optional()
				.describe(
					"The circumference of the client's waist, in inches for imperial accounts or centimeters for metric accounts.",
				),
			weightInPounds: z
				.number()
				.optional()
				.describe(
					"The client's body weight, in pounds for imperial accounts or kilograms for metric accounts.",
				),
		})
		.refine(
			({ recordId, entryDate, ...rest }) =>
				Object.values(rest).some((part) => part !== undefined),
			'Give at least one measurement',
		),
	'bodyMeasurements.update': z
		.strictObject({
			recordId: segment.describe('The unique identifier of the client record.'),
			id: id.describe('Id of the entry, from bodyMeasurements.list.'),
			abdomenCircumferenceInInches: z
				.number()
				.nullable()
				.optional()
				.describe(
					"The circumference of the client's abdomen, in inches for imperial accounts or centimeters for metric accounts.",
				),
			bloodOxygenLevel: z
				.number()
				.nullable()
				.optional()
				.describe("The client's blood oxygen saturation, as a percentage."),
			bloodPressure: z
				.strictObject({
					diastolic: z
						.number()
						.describe('The diastolic pressure reading, in mmHg.'),
					systolic: z
						.number()
						.describe('The systolic pressure reading, in mmHg.'),
				})
				.nullable()
				.optional(),
			bodyFatPercentage: z
				.number()
				.nullable()
				.optional()
				.describe(
					"The client's body fat as a percentage of total body weight.",
				),
			bodyMassIndex: z
				.number()
				.nullable()
				.optional()
				.describe("The client's body mass index (BMI)."),
			calfCircumferenceInInches: z
				.number()
				.nullable()
				.optional()
				.describe(
					"The circumference of the client's left calf, in inches for imperial accounts or centimeters for metric accounts.",
				),
			calfRightCircumferenceInInches: z
				.number()
				.nullable()
				.optional()
				.describe(
					"The circumference of the client's right calf, in inches for imperial accounts or centimeters for metric accounts.",
				),
			chestCircumferenceInInches: z
				.number()
				.nullable()
				.optional()
				.describe(
					"The circumference of the client's chest, in inches for imperial accounts or centimeters for metric accounts.",
				),
			entryDate: day.optional().describe('Another day for the entry.'),
			heartRate: z
				.number()
				.nullable()
				.optional()
				.describe("The client's heart rate, in beats per minute (BPM)."),
			heightInInches: z
				.number()
				.nullable()
				.optional()
				.describe(
					"The client's height, in inches for imperial accounts or centimeters for metric accounts.",
				),
			hipsCircumferenceInInches: z
				.number()
				.nullable()
				.optional()
				.describe(
					"The circumference of the client's hips, in inches for imperial accounts or centimeters for metric accounts.",
				),
			neckCircumferenceInInches: z
				.number()
				.nullable()
				.optional()
				.describe(
					"The circumference of the client's neck, in inches for imperial accounts or centimeters for metric accounts.",
				),
			thighCircumferenceInInches: z
				.number()
				.nullable()
				.optional()
				.describe(
					"The circumference of the client's left thigh, in inches for imperial accounts or centimeters for metric accounts.",
				),
			thighRightCircumferenceInInches: z
				.number()
				.nullable()
				.optional()
				.describe(
					"The circumference of the client's right thigh, in inches for imperial accounts or centimeters for metric accounts.",
				),
			underBustCircumferenceInInches: z
				.number()
				.nullable()
				.optional()
				.describe(
					"The circumference of the client's torso directly under the bust, in inches for imperial accounts or centimeters for metric accounts.",
				),
			upperArmCircumferenceInInches: z
				.number()
				.nullable()
				.optional()
				.describe(
					"The circumference of the client's left upper arm, in inches for imperial accounts or centimeters for metric accounts.",
				),
			upperArmRightCircumferenceInInches: z
				.number()
				.nullable()
				.optional()
				.describe(
					"The circumference of the client's right upper arm, in inches for imperial accounts or centimeters for metric accounts.",
				),
			waistCircumferenceInInches: z
				.number()
				.nullable()
				.optional()
				.describe(
					"The circumference of the client's waist, in inches for imperial accounts or centimeters for metric accounts.",
				),
			weightInPounds: z
				.number()
				.nullable()
				.optional()
				.describe(
					"The client's body weight, in pounds for imperial accounts or kilograms for metric accounts.",
				),
		})
		.refine(
			({ recordId, id: entry, ...rest }) =>
				Object.values(rest).some((part) => part !== undefined),
			'Give at least one value to change',
		),
	'bodyMeasurements.delete': z.strictObject({
		recordId: segment.describe('The unique identifier of the client record.'),
		measurementsId: id.describe('The unique identifier of the measurement.'),
	}),
	'bodyMeasurements.get': z.strictObject({
		measurementsId: segment.describe(
			'The unique identifier of the measurement.',
		),
		recordId: segment.describe('The unique identifier of the client record.'),
	}),
	'files.get': z.strictObject({
		itemId: segment.describe('The unique identifier of the media item.'),
		as_consultant: z
			.string()
			.optional()
			.describe('Act for this consultant: an id from consultants.list.'),
	}),
	'files.download': z.strictObject({
		itemId: segment.describe('The unique identifier of the media item.'),
		format: z
			.enum(['media'])
			.default('media')
			.describe('Always media, the file itself.'),
		as_consultant: z
			.string()
			.optional()
			.describe('Act for this consultant: an id from consultants.list.'),
	}),
	'medicalHistory.get': z.strictObject({
		recordId: segment.describe('The unique identifier of the client record.'),
	}),
	'medicalHistory.create': z
		.strictObject({
			recordId: segment.describe('The unique identifier of the client record.'),
			currentHealthConditions: z
				.string()
				.max(10000)
				.optional()
				.describe("The client's current health concerns."),
			diagnosisCodes: z
				.array(healthInsuranceCodeInput)
				.optional()
				.describe("The diagnosis codes saved to the client's medical history."),
			foodEnvironmentalAllergies: z
				.string()
				.max(10000)
				.optional()
				.describe("The client's food and environmental allergies."),
			hospitilizations: z
				.string()
				.max(10000)
				.optional()
				.describe("The client's hospitalizations and surgeries."),
			maternalIllnesses: z
				.string()
				.max(10000)
				.optional()
				.describe("Illnesses in the client's maternal family history."),
			notes: z
				.string()
				.max(10000)
				.optional()
				.describe('Additional medical information about the client.'),
			paternalIllnesses: z
				.string()
				.max(10000)
				.optional()
				.describe("Illnesses in the client's paternal family history."),
			personalIllnesses: z
				.string()
				.max(10000)
				.optional()
				.describe(
					'Illnesses and diseases the client has previously been diagnosed with.',
				),
			prescriptionMedications: z
				.string()
				.max(10000)
				.optional()
				.describe('The prescription medications the client takes.'),
			supplements: z
				.string()
				.max(10000)
				.optional()
				.describe('The supplements the client takes.'),
			vaccinations: z
				.string()
				.max(10000)
				.optional()
				.describe('The vaccinations the client has received.'),
		})
		.refine(
			({ recordId, ...rest }) =>
				Object.values(rest).some((part) => part !== undefined),
			'Give at least one value',
		),
	'medicalHistory.update': z
		.strictObject({
			recordId: segment.describe('The unique identifier of the client record.'),
			currentHealthConditions: z
				.string()
				.max(10000)
				.nullable()
				.optional()
				.describe("The client's current health concerns."),
			diagnosisCodes: z
				.array(
					z.strictObject({
						code: z
							.string()
							.max(20)
							.describe(
								'The code value of the type given in codeType, for example an ICD-10 diagnosis code or a CPT procedure code.',
							),
						codeType: z
							.enum(['icd9', 'icd10', 'cpt'])
							.describe(
								'The type of diagnosis code. Possible values are icd9 icd10 cpt.',
							),
						description: z
							.string()
							.max(1000)
							.describe('The description of the code.'),
						id: id
							.nullable()
							.optional()
							.describe(
								'The unique identifier of the diagnosis code (only relevant when referencing custom code).',
							),
						modifier: z
							.string()
							.max(20)
							.nullable()
							.optional()
							.describe('A modifier for a CPT code, for example GT.'),
						unitCharge: z
							.strictObject({
								amount: z
									.number()
									.int()
									.nullable()
									.optional()
									.describe('The amount in cents.'),
								currency: z
									.string()
									.nullable()
									.optional()
									.describe('Currency, such as usd.'),
							})
							.nullable()
							.optional(),
					}),
				)
				.nullable()
				.optional()
				.describe("The diagnosis codes saved to the client's medical history."),
			foodEnvironmentalAllergies: z
				.string()
				.max(10000)
				.nullable()
				.optional()
				.describe("The client's food and environmental allergies."),
			hospitilizations: z
				.string()
				.max(10000)
				.nullable()
				.optional()
				.describe("The client's hospitalizations and surgeries."),
			maternalIllnesses: z
				.string()
				.max(10000)
				.nullable()
				.optional()
				.describe("Illnesses in the client's maternal family history."),
			notes: z
				.string()
				.max(10000)
				.nullable()
				.optional()
				.describe('Additional medical information about the client.'),
			paternalIllnesses: z
				.string()
				.max(10000)
				.nullable()
				.optional()
				.describe("Illnesses in the client's paternal family history."),
			personalIllnesses: z
				.string()
				.max(10000)
				.nullable()
				.optional()
				.describe(
					'Illnesses and diseases the client has previously been diagnosed with.',
				),
			prescriptionMedications: z
				.string()
				.max(10000)
				.nullable()
				.optional()
				.describe('The prescription medications the client takes.'),
			supplements: z
				.string()
				.max(10000)
				.nullable()
				.optional()
				.describe('The supplements the client takes.'),
			vaccinations: z
				.string()
				.max(10000)
				.nullable()
				.optional()
				.describe('The vaccinations the client has received.'),
		})
		.refine(
			({ recordId, ...rest }) =>
				Object.values(rest).some((part) => part !== undefined),
			'Give at least one value',
		),
	'healthProducts.list': z.strictObject({
		recordId: segment.describe('The unique identifier of the client record.'),
	}),
	'healthProducts.create': z
		.strictObject({
			recordId: segment.describe('The unique identifier of the client record.'),
			object: z
				.enum(['clientmedication', 'clientsupplement'])
				.describe(
					'clientmedication for a medication, clientsupplement for a supplement.',
				),
			endDate: moment
				.optional()
				.describe(
					'The date the client stopped taking this medication or supplement. When null, the item is ongoing.',
				),
			frequency: z
				.string()
				.describe('How often the client takes this medication or supplement.'),
			notes: z
				.string()
				.max(200)
				.optional()
				.describe('The free-text notes about this medication or supplement.'),
			productName: z
				.string()
				.describe('The name of the medication or supplement.'),
			startDate: moment.describe(
				'The date the client began taking this medication or supplement.',
			),
		})
		.refine(
			(value) =>
				value.endDate === undefined ||
				Date.parse(value.endDate) >= Date.parse(value.startDate),
			'endDate is before startDate',
		),
	'healthProducts.update': z
		.strictObject({
			recordId: segment.describe('The unique identifier of the client record.'),
			object: z
				.enum(['clientmedication', 'clientsupplement'])
				.describe(
					'clientmedication for a medication, clientsupplement for a supplement.',
				),
			endDate: moment
				.optional()
				.describe(
					'Day the client stopped taking it. Left out, it is taken as ongoing.',
				),
			frequency: z
				.string()
				.describe('How often the client takes this medication or supplement.'),
			id: id.describe(
				'Id of the medication or supplement, from healthProducts.list.',
			),
			notes: z
				.string()
				.max(200)
				.optional()
				.describe('Notes about it. Left out, they are cleared.'),
			productName: z
				.string()
				.describe('The name of the medication or supplement.'),
			startDate: moment.describe(
				'The date the client began taking this medication or supplement.',
			),
		})
		.refine(
			(value) =>
				value.endDate === undefined ||
				Date.parse(value.endDate) >= Date.parse(value.startDate),
			'endDate is before startDate',
		),
	'healthProducts.delete': z.strictObject({
		productId: segment.describe('The unique identifier of the health product.'),
		recordId: segment.describe('The unique identifier of the client record.'),
	}),
	'programs.list': z.strictObject({
		after_id: id.optional().describe('Give what comes after this id.'),
		before_id: id
			.optional()
			.describe(
				'Give what comes before this id. In a list with the newest first, this is the next page: give the last id you have.',
			),
		consultants: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('Only these consultants: ids from consultants.list.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('How many to give, 100 at most. Left out, it is 100.'),
		team_for: z
			.enum(['all', 'self', 'other'])
			.optional()
			.describe(
				'all for the whole team, self for your own, other for those of the others. Left out, you get your own.',
			),
	}),
	'programs.get': z.strictObject({
		courseId: segment.describe('The unique identifier of the program.'),
	}),
	'programs.listForClient': z.strictObject({
		recordId: segment.describe('The unique identifier of the client record.'),
		after_id: id.optional().describe('Give what comes after this id.'),
		before_id: id
			.optional()
			.describe(
				'Give what comes before this id. In a list with the newest first, this is the next page: give the last id you have.',
			),
		consultants: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('Only these consultants: ids from consultants.list.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('How many to give, 100 at most. Left out, it is 100.'),
	}),
	'programs.listEnrollments': z.strictObject({
		courseId: segment.describe('The unique identifier of the program.'),
		after_id: id.optional().describe('Give what comes after this id.'),
		before_id: id
			.optional()
			.describe(
				'Give what comes before this id. In a list with the newest first, this is the next page: give the last id you have.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('How many to give, 100 at most. Left out, it is 100.'),
		q: z
			.string()
			.min(3)
			.optional()
			.describe('Part of the name or email of the client, at least 3 letters.'),
	}),
	'programs.enroll': z
		.strictObject({
			courseId: segment.describe('The unique identifier of the program.'),
			clientRecordIds: z
				.array(id)
				.min(1)
				.optional()
				.describe('Record ids of the clients.'),
			clientRecords: clientRecordSelectionFragmentInput
				.optional()
				.describe('Clients by record id or by tag.'),
		})
		.refine(
			(value) =>
				(value.clientRecordIds === undefined) !==
					(value.clientRecords === undefined) &&
				((value.clientRecords?.ids ?? value.clientRecords?.tagIds) !==
					undefined ||
					value.clientRecords === undefined),
			'Name the clients with clientRecordIds, or with clientRecords and ids or tagIds',
		),
	'programs.unenroll': z
		.strictObject({
			courseId: segment.describe('The unique identifier of the program.'),
			purge: z
				.boolean()
				.optional()
				.describe(
					'true to delete the forms, tasks and protocols the client got in the program. Left out, they stay.',
				),
			purgechat: z
				.boolean()
				.optional()
				.describe(
					'true to take the client out of the group chat. Left out, they stay.',
				),
			purgechatmessages: z
				.boolean()
				.optional()
				.describe(
					'true to delete what the client wrote in the group chat. Goes with purgechat. Left out, they stay.',
				),
			purgesessionenrollments: z
				.boolean()
				.optional()
				.describe(
					'true to take the client out of the coming group sessions. Left out, they stay.',
				),
			recordId: id.describe('The unique identifier of the client record.'),
		})
		.refine(
			(value) => !value.purgechatmessages || value.purgechat === true,
			'purgechatmessages goes with purgechat',
		),
	'programs.getEnrollment': z.strictObject({
		courseId: segment.describe('The unique identifier of the program.'),
		recordId: segment.describe('The unique identifier of the client record.'),
	}),
	'protocols.list': z.strictObject({
		after_id: id.optional().describe('Give what comes after this id.'),
		before_id: id
			.optional()
			.describe(
				'Give what comes before this id. In a list with the newest first, this is the next page: give the last id you have.',
			),
		consultants: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('Only these consultants: ids from consultants.list.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('How many to give, 100 at most. Left out, it is 100.'),
		records: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('Only these clients: their record ids.'),
	}),
	'protocols.get': z.strictObject({
		protocolId: segment.describe('The unique identifier of the protocol.'),
	}),
	'protocols.download': z.strictObject({
		protocolId: segment.describe('The unique identifier of the protocol.'),
		format: z
			.enum(['media'])
			.default('media')
			.describe('Always media, the file itself.'),
	}),
	'protocols.getAttachment': z.strictObject({
		itemId: segment.describe('The unique identifier of the attachment.'),
		protocolId: segment.describe('The unique identifier of the protocol.'),
	}),
	'protocols.downloadAttachment': z.strictObject({
		itemId: segment.describe('The unique identifier of the attachment.'),
		protocolId: segment.describe('The unique identifier of the protocol.'),
		format: z
			.enum(['media'])
			.default('media')
			.describe('Always media, the file itself.'),
	}),
	'reference.listProvinces': z.strictObject({
		countryCode: z
			.string()
			.optional()
			.describe(
				'Filter provinces and states by country using an ISO 3166-1 alpha-2 country code, such as CA or US. The code is case-insensitive. If omitted, all supported provinces and states are returned.',
			),
	}),
	'reports.getInsuranceClaims': z
		.strictObject({
			comparisonPeriod: dateRangeInput
				.optional()
				.describe('An earlier period to compare with.'),
			consultantIds: z
				.array(id)
				.min(1)
				.optional()
				.describe('Only these consultants.'),
			grouping: z
				.enum(['day', 'month'])
				.optional()
				.describe('Totals by day or by month.'),
			period: dateRangeInput.describe('The period.'),
			tagIds: z
				.array(id)
				.min(1)
				.optional()
				.describe('Only clients with one of these tags.'),
		})
		.refine(
			(value) =>
				Date.parse(value.period.endDate) >= Date.parse(value.period.startDate),
			'endDate is before startDate',
		),
	'reports.getPaymentHistory': z
		.strictObject({
			comparisonPeriod: dateTimeRangeInput
				.optional()
				.describe('An earlier period to compare with.'),
			consultantIds: z
				.array(id)
				.min(1)
				.optional()
				.describe('Only these consultants.'),
			currency: z
				.string()
				.describe(
					'Currency in small letters, such as usd, cad or gbp. Only amounts in it are counted.',
				),
			grouping: z
				.enum(['day', 'month'])
				.optional()
				.describe('Totals by day or by month.'),
			period: dateTimeRangeInput.describe('The period.'),
			tagIds: z
				.array(id)
				.min(1)
				.optional()
				.describe('Only clients with one of these tags.'),
		})
		.refine(
			(value) =>
				Date.parse(value.period.endDate) >= Date.parse(value.period.startDate),
			'endDate is before startDate',
		),
	'reports.getStatement': z
		.strictObject({
			comparisonPeriod: dateTimeRangeInput
				.optional()
				.describe('An earlier period to compare with.'),
			consultantIds: z
				.array(id)
				.min(1)
				.optional()
				.describe('Only these consultants.'),
			currency: z
				.string()
				.describe(
					'Currency in small letters, such as usd, cad or gbp. Only amounts in it are counted.',
				),
			grouping: z
				.enum(['day', 'month'])
				.optional()
				.describe('Totals by day or by month.'),
			period: dateTimeRangeInput.describe('The period.'),
			tagIds: z
				.array(id)
				.min(1)
				.optional()
				.describe('Only clients with one of these tags.'),
		})
		.refine(
			(value) =>
				Date.parse(value.period.endDate) >= Date.parse(value.period.startDate),
			'endDate is before startDate',
		),
	'reports.getSalesTax': z
		.strictObject({
			comparisonPeriod: dateTimeRangeInput
				.optional()
				.describe('An earlier period to compare with.'),
			consultantIds: z
				.array(id)
				.min(1)
				.optional()
				.describe('Only these consultants.'),
			currency: z
				.string()
				.describe(
					'Currency in small letters, such as usd, cad or gbp. Only amounts in it are counted.',
				),
			period: dateTimeRangeInput.describe('The period.'),
			tagIds: z
				.array(id)
				.min(1)
				.optional()
				.describe('Only clients with one of these tags.'),
		})
		.refine(
			(value) =>
				Date.parse(value.period.endDate) >= Date.parse(value.period.startDate),
			'endDate is before startDate',
		),
	'services.list': z.strictObject({
		after_id: id.optional().describe('Give what comes after this id.'),
		before_id: id
			.optional()
			.describe(
				'Give what comes before this id. In a list with the newest first, this is the next page: give the last id you have.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('How many to give, 100 at most. Left out, it is 100.'),
		team_for: z
			.enum(['all', 'self', 'other'])
			.optional()
			.describe(
				'all for the whole team, self for your own, other for those of the others. Left out, you get your own and those shared with you.',
			),
	}),
	'packages.list': z.strictObject({
		after_id: id.optional().describe('Give what comes after this id.'),
		before_id: id
			.optional()
			.describe(
				'Give what comes before this id. In a list with the newest first, this is the next page: give the last id you have.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('How many to give, 100 at most. Left out, it is 100.'),
	}),
	'sessionNotes.list': z.strictObject({
		after_id: id.optional().describe('Give what comes after this id.'),
		before_id: id
			.optional()
			.describe(
				'Give what comes before this id. In a list with the newest first, this is the next page: give the last id you have.',
			),
		completion: z
			.array(z.enum(['notstarted', 'inprogress', 'completed', 'signed']))
			.min(1)
			.optional()
			.describe(
				'The completion status of the notes. Possible values are notstarted inprogress completed signed. signed matches completed notes that have been signed.',
			),
		consultants: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('Only these consultants: ids from consultants.list.'),
		date_eq: moment.optional().describe('Only on exactly this moment.'),
		date_gte: moment.optional().describe('Only from this moment on.'),
		date_lte: moment.optional().describe('Only up to this moment.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('How many to give, 100 at most. Left out, it is 100.'),
		records: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('Only these clients: their record ids.'),
	}),
	'sessionNotes.get': z.strictObject({
		notesId: segment.describe('The unique identifier of the session note.'),
	}),
	'sessionNotes.download': z.strictObject({
		notesId: segment.describe('The unique identifier of the session note.'),
		format: z
			.enum(['media'])
			.default('media')
			.describe('Always media, the file itself.'),
	}),
	'sessions.list': z.strictObject({
		after_id: id.optional().describe('Give what comes after this id.'),
		before_id: id
			.optional()
			.describe(
				'Give what comes before this id. In a list with the newest first, this is the next page: give the last id you have.',
			),
		consultants: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('Only these consultants: ids from consultants.list.'),
		date_eq: moment.optional().describe('Only on exactly this moment.'),
		date_gte: moment.optional().describe('Only from this moment on.'),
		date_lte: moment.optional().describe('Only up to this moment.'),
		group: z
			.boolean()
			.optional()
			.describe(
				'If true, will return group sessions. If false, will return 1-1 sessions. If omitted, will return both.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('How many to give, 100 at most. Left out, it is 100.'),
		records: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('Only these clients: their record ids.'),
		services: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('Retrieve sessions associated with these service IDs.'),
	}),
	'sessions.book': z
		.strictObject({
			asConsultantId: id
				.optional()
				.describe("The ID of the consultant assigned to the client's session."),
			buffer: calendarEventBufferInput.optional(),
			clientRecordId: id.describe(
				'The unique identifier of the client record.',
			),
			duration: z
				.number()
				.int()
				.min(60)
				.optional()
				.describe(
					'Length in seconds: 900 is 15 minutes. Left out, it is the length of the service.',
				),
			fee: moneyInput.optional().describe('Price of this session, in cents.'),
			ignoreConflict: z
				.boolean()
				.optional()
				.describe(
					'true to book although the calendar of the consultant is taken then.',
				),
			location: z
				.strictObject({
					id: id.optional().describe('Id of a location of the practice.'),
					name: z.string().optional().describe('Name of the location.'),
					address: z.string().optional().describe('Address in one line.'),
					room: z.string().optional().describe('Room.'),
					notes: z.string().optional().describe('Directions or hours.'),
				})
				.optional()
				.describe('Where an in-person session takes place.'),
			markConfirmed: z
				.boolean()
				.optional()
				.describe(
					'Mark session as client-confirmed, avoids seeing "Confirm" button in email.',
				),
			notes: z
				.string()
				.max(2000)
				.optional()
				.describe('A note to save on the session.'),
			notificationOptions: clientRecordNotificationOptionsInput
				.optional()
				.describe(
					'Tell the client also when they were never invited to the portal.',
				),
			notify: z
				.boolean()
				.describe(
					'true to tell the client about the booking, false to keep quiet.',
				),
			serviceId: id.describe('The unique identifier of the service.'),
			serviceType: z
				.enum(['face', 'phone', 'virtual'])
				.describe(
					'face for in person, phone, or virtual for telehealth. virtual needs telehealthSettings.',
				),
			sessionDate: moment.describe(
				'Start of the session, with its zone, such as 2026-12-01T15:00:00Z.',
			),
			telehealthSettings: sessionTelehealthSettingsInput.optional(),
			timeZone: z
				.string()
				.optional()
				.describe(
					'Time zone of the booking: a name from reference.listTimeZones.',
				),
		})
		.refine(
			(value) =>
				(value.serviceType === 'virtual') ===
				(value.telehealthSettings?.launchApplication !== undefined),
			'telehealthSettings.launchApplication goes with the type virtual, and only with it',
		),
	'sessions.get': z.strictObject({
		sessionId: segment.describe('The unique identifier of the session.'),
		recordId: id
			.optional()
			.describe(
				'The unique identifier of the client record. For a group session, sessionNotes for that client record is returned. If omitted, sessionNotes is not returned for a group session. Ignored for one-on-one sessions.',
			),
	}),
	'sessions.delete': z.strictObject({
		sessionId: segment.describe('The unique identifier of the session.'),
	}),
	'sessions.cancel': z.strictObject({
		sessionId: segment.describe('The unique identifier of the session.'),
		cancelRecurringAutomations: z
			.boolean()
			.describe(
				'true to stop the recurring payment plans that belong to it. Left out, they may go on.',
			),
		notes: z
			.string()
			.max(500)
			.optional()
			.describe('A note for the client, sent with the message.'),
		notify: z
			.boolean()
			.describe('true to tell the client, false to keep quiet.'),
	}),
	'sessions.reschedule': z.strictObject({
		sessionId: segment.describe('The unique identifier of the session.'),
		duration: z
			.number()
			.int()
			.min(60)
			.optional()
			.describe('New length in seconds: 900 is 15 minutes.'),
		sessionDate: moment.describe(
			'New start, with its zone. To change only the length, give the start it has.',
		),
	}),
	'superbills.list': z.strictObject({
		after_id: id.optional().describe('Give what comes after this id.'),
		before_id: id
			.optional()
			.describe(
				'Give what comes before this id. In a list with the newest first, this is the next page: give the last id you have.',
			),
		consultants: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('Only these consultants: ids from consultants.list.'),
		date_eq: moment.optional().describe('Only on exactly this moment.'),
		date_gte: moment.optional().describe('Only from this moment on.'),
		date_lte: moment.optional().describe('Only up to this moment.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('How many to give, 100 at most. Left out, it is 100.'),
		records: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('Only these clients: their record ids.'),
	}),
	'superbills.get': z.strictObject({
		billId: segment.describe('The unique identifier for the superbill.'),
	}),
	'superbills.download': z.strictObject({
		billId: segment.describe('The unique identifier for the superbill.'),
		format: z
			.enum(['media'])
			.default('media')
			.describe('Always media, the file itself.'),
	}),
	'tags.list': z.strictObject({
		after_id: id.optional().describe('Give what comes after this id.'),
		before_id: id
			.optional()
			.describe(
				'Give what comes before this id. In a list with the newest first, this is the next page: give the last id you have.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('How many to give, 100 at most. Left out, it is 100.'),
	}),
	'tags.create': z.strictObject({
		name: z
			.string()
			.min(1)
			.max(50)
			.regex(
				/^[\w .-]+$/,
				'Use letters, digits, spaces, dots, hyphens and underscores',
			)
			.describe('Name of the tag.'),
	}),
	'tags.get': z.strictObject({
		tagId: segment.describe('The unique identifier of the tag.'),
	}),
	'tags.delete': z.strictObject({
		tagId: segment.describe('The unique identifier of the tag.'),
	}),
	'tasks.get': z.strictObject({
		reminderId: segment.describe('The unique identifier of the task.'),
		recurring: z
			.boolean()
			.optional()
			.describe(
				"If true, populate recurringAutomation with the series' recurrence options and task template when the task belongs to a repeating series. If false, recurringAutomation is left unpopulated. If omitted, treated as false. Left out, Practice Better uses false.",
			),
	}),
	'tasks.list': z.strictObject({
		after_id: id.optional().describe('Give what comes after this id.'),
		before_id: id
			.optional()
			.describe(
				'Give what comes before this id. In a list with the newest first, this is the next page: give the last id you have.',
			),
		completed: z
			.boolean()
			.optional()
			.describe(
				'If true, return completed tasks. If false, return only pending tasks. If omitted, return both.',
			),
		consultants: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('Only these consultants: ids from consultants.list.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('How many to give, 100 at most. Left out, it is 100.'),
		records: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('Only these clients: their record ids.'),
		type: z
			.enum(['consultant', 'client'])
			.optional()
			.describe('consultant for your own tasks, client for tasks of clients.'),
	}),
	'consultants.list': z.strictObject({}),
	'reference.listTimeZones': z.strictObject({}),
	'webhooks.listDeliveries': z.strictObject({
		endDate: moment
			.optional()
			.describe(
				'Filter deliveries by the date attempted, on or before this UTC date/time. If omitted, there is no upper bound.',
			),
		eventType: z
			.string()
			.optional()
			.describe(
				'Filter to deliveries for this event type. Omit to return deliveries of any event type.',
			),
		maxAttempts: z
			.number()
			.int()
			.optional()
			.describe(
				'Filter deliveries by the maximum number of delivery attempts, inclusive. If omitted, there is no maximum.',
			),
		minAttempts: z
			.number()
			.int()
			.optional()
			.describe(
				'Filter deliveries by the minimum number of delivery attempts, inclusive. If omitted, there is no minimum.',
			),
		page: z.number().int().min(1).optional().describe('Page, from 1.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('How many on a page. Left out, it is 25.'),
		startDate: moment
			.optional()
			.describe(
				'Filter deliveries by the date attempted, on or after this UTC date/time. If omitted, there is no lower bound.',
			),
		status: z
			.enum([
				'Pending',
				'InProgress',
				'Succeeded',
				'Failed',
				'DeadLetterQueue',
				'Cancelled',
			])
			.optional()
			.describe(
				'Filter by delivery status. Possible values are Pending InProgress succeeded Failed DeadLetterQueue cancelled. Omit to return deliveries in any status.',
			),
		subscriptionId: id
			.optional()
			.describe(
				"Filter to deliveries for this webhook subscription. Omit to return deliveries across all of the company's subscriptions.",
			),
	}),
	'webhooks.list': z.strictObject({
		eventType: z
			.string()
			.optional()
			.describe(
				'Filter to subscriptions subscribed to this event type. An unrecognized value is ignored and subscriptions for all event types are returned. Omit to return subscriptions of any event type.',
			),
		isActive: z
			.boolean()
			.optional()
			.describe(
				'true for active ones, false for the others. status is more exact.',
			),
		status: z
			.enum([
				'PendingVerification',
				'Active',
				'Disabled',
				'VerificationFailed',
				'EndpointGone',
			])
			.optional()
			.describe(
				'Filter by subscription status. Possible values are PendingVerification Active disabled VerificationFailed EndpointGone. Omit to return subscriptions in any status.',
			),
	}),
	'webhooks.create': z.strictObject({
		description: z
			.string()
			.max(500)
			.optional()
			.describe(
				'The description of this webhook subscription, used for identification purposes.',
			),
		endpointUrl: hookAddress.describe(
			'Public https address on port 443 that takes the events.',
		),
		eventTypes: z
			.array(z.string())
			.min(1)
			.describe('Events to send: names from webhooks.listEventTypes.'),
		verificationToken: z
			.string()
			.min(12)
			.max(500)
			.describe(
				'A long random text you make up. Practice Better sends it once to the address, which can check it.',
			),
	}),
	'webhooks.listEventTypes': z.strictObject({}),
	'webhooks.get': z.strictObject({
		subscriptionId: segment.describe(
			'The unique identifier of the webhook subscription.',
		),
	}),
	'webhooks.delete': z.strictObject({
		subscriptionId: segment.describe(
			'The unique identifier of the webhook subscription.',
		),
	}),
};

export const practicebetterEndpointOutputSchemas = {
	'clientPackages.list': z.looseObject({
		count: count.nullish(),
		hasMore: flag.nullish(),
		items: z.array(clientPackageInstanceReply),
	}),
	'clientPackages.create': z.looseObject({
		cancellable: flag.nullish(),
		cancelledSessionHistory: z
			.array(
				z.looseObject({
					actualDuration: count.nullish(),
					buffer: map.nullish(),
					cancellable: flag.nullish(),
					cancelled: flag.nullish(),
					confirmationStatus: text.nullish(),
					consultant: map.nullish(),
					dateConfirmed: text.nullish(),
					dateCreated: text.nullish(),
					dateModified: text.nullish(),
					duration: count.nullish(),
					endDate: text.nullish(),
					fee: map.nullish(),
					hasRecording: flag.nullish(),
					id: text.nullish(),
					insurancePoliciesChecked: z.array(map).nullish(),
					internalNotesHistory: z.array(map).nullish(),
					isRecurring: flag.nullish(),
					isSubscription: flag.nullish(),
					location: map.nullish(),
					notes: text.nullish(),
					notesHistory: z.array(map).nullish(),
					paymentStatus: text.nullish(),
					service: map.nullish(),
					serviceType: text.nullish(),
					sessionDate: text.nullish(),
					sessionNotes: map.nullish(),
					timeZone: text.nullish(),
					upcoming: flag.nullish(),
				}),
			)
			.nullish(),
		clientRecord: z
			.looseObject({
				client: map.nullish(),
				dateActivated: text.nullish(),
				dateCreated: text.nullish(),
				dateModified: text.nullish(),
				id: text.nullish(),
				invitationSent: flag.nullish(),
				isActive: flag.nullish(),
				isChildRecord: flag.nullish(),
				lastActivityDate: text.nullish(),
				parentRecord: map.nullish(),
				profile: map.nullish(),
				relatedTags: z.array(map).nullish(),
				status: text.nullish(),
			})
			.nullish(),
		confirmationStatus: text.nullish(),
		confirmed: flag.nullish(),
		consultant: z
			.looseObject({
				company: map.nullish(),
				dateCreated: text.nullish(),
				dateModified: text.nullish(),
				id: text.nullish(),
				isOwner: flag.nullish(),
				isPractitioner: flag.nullish(),
				profile: map.nullish(),
			})
			.nullish(),
		courseEnrollments: z
			.array(
				z.looseObject({
					availableModules: count.nullish(),
					clientRecord: map.nullish(),
					completedModules: count.nullish(),
					dateArchived: text.nullish(),
					dateCreated: text.nullish(),
					dateEnrolled: text.nullish(),
					dateModified: text.nullish(),
					dispatchedNotificationModules: count.nullish(),
					id: text.nullish(),
					modules: z.array(map).nullish(),
					paymentStatus: text.nullish(),
					startDate: text.nullish(),
				}),
			)
			.nullish(),
		courses: z.array(z.looseObject({ course: map.nullish() })).nullish(),
		dateCreated: text.nullish(),
		dateModified: text.nullish(),
		expired: flag.nullish(),
		expiryDate: text.nullish(),
		fee: moneyReply.nullish(),
		formRequests: z
			.array(
				z.looseObject({
					clientRecord: map.nullish(),
					completed: flag.nullish(),
					completedForm: map.nullish(),
					consultant: map.nullish(),
					dateCompleted: text.nullish(),
					dateCreated: text.nullish(),
					form: map.nullish(),
					hasAnswers: flag.nullish(),
					id: text.nullish(),
					isRecurring: flag.nullish(),
					lastImportDate: text.nullish(),
					review: map.nullish(),
					selfSubmit: flag.nullish(),
					started: flag.nullish(),
				}),
			)
			.nullish(),
		hasSessionHistory: flag.nullish(),
		id: text,
		isOngoing: flag.nullish(),
		isSubscription: flag.nullish(),
		maximumSessionsPerMonth: count.nullish(),
		maximumSessionsPerWeek: count.nullish(),
		name: text.nullish(),
		notes: text.nullish(),
		package: z
			.looseObject({
				consultant: map.nullish(),
				dateCreated: text.nullish(),
				dateModified: text.nullish(),
				id: text.nullish(),
				name: text.nullish(),
				sku: text.nullish(),
			})
			.nullish(),
		paymentStatus: text.nullish(),
		services: z
			.array(
				z.looseObject({
					isFirstBooking: flag.nullish(),
					isFirstBookingMandatory: flag.nullish(),
					requestCount: count.nullish(),
					service: map.nullish(),
					sessionCount: count.nullish(),
					sessionLimit: count.nullish(),
					teamBookingSettings: map.nullish(),
					upcomingSessionCount: count.nullish(),
				}),
			)
			.nullish(),
		sessionHistory: z
			.array(
				z.looseObject({
					actualDuration: count.nullish(),
					buffer: map.nullish(),
					cancellable: flag.nullish(),
					cancelled: flag.nullish(),
					confirmationStatus: text.nullish(),
					consultant: map.nullish(),
					dateConfirmed: text.nullish(),
					dateCreated: text.nullish(),
					dateModified: text.nullish(),
					duration: count.nullish(),
					endDate: text.nullish(),
					fee: map.nullish(),
					hasRecording: flag.nullish(),
					id: text.nullish(),
					insurancePoliciesChecked: z.array(map).nullish(),
					internalNotesHistory: z.array(map).nullish(),
					isRecurring: flag.nullish(),
					isSubscription: flag.nullish(),
					location: map.nullish(),
					notes: text.nullish(),
					notesHistory: z.array(map).nullish(),
					paymentStatus: text.nullish(),
					service: map.nullish(),
					serviceType: text.nullish(),
					sessionDate: text.nullish(),
					sessionNotes: map.nullish(),
					timeZone: text.nullish(),
					upcoming: flag.nullish(),
				}),
			)
			.nullish(),
		sessionLimit: count.nullish(),
		sessionRequestHistory: z
			.array(
				z.looseObject({
					cancellable: flag.nullish(),
					clientRecord: map.nullish(),
					confirmationStatus: text.nullish(),
					consultant: map.nullish(),
					dateCreated: text.nullish(),
					dateModified: text.nullish(),
					id: text.nullish(),
					location: map.nullish(),
					notes: text.nullish(),
					packageDetails: map.nullish(),
					paymentStatus: text.nullish(),
					service: map.nullish(),
					serviceType: text.nullish(),
					sessionDate: text.nullish(),
					timeZone: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'clientPackages.get': z.looseObject({
		cancellable: flag.nullish(),
		cancelledSessionHistory: z
			.array(
				z.looseObject({
					actualDuration: count.nullish(),
					buffer: map.nullish(),
					cancellable: flag.nullish(),
					cancelled: flag.nullish(),
					confirmationStatus: text.nullish(),
					consultant: map.nullish(),
					dateConfirmed: text.nullish(),
					dateCreated: text.nullish(),
					dateModified: text.nullish(),
					duration: count.nullish(),
					endDate: text.nullish(),
					fee: map.nullish(),
					hasRecording: flag.nullish(),
					id: text.nullish(),
					insurancePoliciesChecked: z.array(map).nullish(),
					internalNotesHistory: z.array(map).nullish(),
					isRecurring: flag.nullish(),
					isSubscription: flag.nullish(),
					location: map.nullish(),
					notes: text.nullish(),
					notesHistory: z.array(map).nullish(),
					paymentStatus: text.nullish(),
					service: map.nullish(),
					serviceType: text.nullish(),
					sessionDate: text.nullish(),
					sessionNotes: map.nullish(),
					timeZone: text.nullish(),
					upcoming: flag.nullish(),
				}),
			)
			.nullish(),
		clientRecord: z
			.looseObject({
				client: map.nullish(),
				dateActivated: text.nullish(),
				dateCreated: text.nullish(),
				dateModified: text.nullish(),
				id: text.nullish(),
				invitationSent: flag.nullish(),
				isActive: flag.nullish(),
				isChildRecord: flag.nullish(),
				lastActivityDate: text.nullish(),
				parentRecord: map.nullish(),
				profile: map.nullish(),
				relatedTags: z.array(map).nullish(),
				status: text.nullish(),
			})
			.nullish(),
		confirmationStatus: text.nullish(),
		confirmed: flag.nullish(),
		consultant: z
			.looseObject({
				company: map.nullish(),
				dateCreated: text.nullish(),
				dateModified: text.nullish(),
				id: text.nullish(),
				isOwner: flag.nullish(),
				isPractitioner: flag.nullish(),
				profile: map.nullish(),
			})
			.nullish(),
		courseEnrollments: z
			.array(
				z.looseObject({
					availableModules: count.nullish(),
					clientRecord: map.nullish(),
					completedModules: count.nullish(),
					dateArchived: text.nullish(),
					dateCreated: text.nullish(),
					dateEnrolled: text.nullish(),
					dateModified: text.nullish(),
					dispatchedNotificationModules: count.nullish(),
					id: text.nullish(),
					modules: z.array(map).nullish(),
					paymentStatus: text.nullish(),
					startDate: text.nullish(),
				}),
			)
			.nullish(),
		courses: z.array(z.looseObject({ course: map.nullish() })).nullish(),
		dateCreated: text.nullish(),
		dateModified: text.nullish(),
		expired: flag.nullish(),
		expiryDate: text.nullish(),
		fee: moneyReply.nullish(),
		formRequests: z
			.array(
				z.looseObject({
					clientRecord: map.nullish(),
					completed: flag.nullish(),
					completedForm: map.nullish(),
					consultant: map.nullish(),
					dateCompleted: text.nullish(),
					dateCreated: text.nullish(),
					form: map.nullish(),
					hasAnswers: flag.nullish(),
					id: text.nullish(),
					isRecurring: flag.nullish(),
					lastImportDate: text.nullish(),
					review: map.nullish(),
					selfSubmit: flag.nullish(),
					started: flag.nullish(),
				}),
			)
			.nullish(),
		hasSessionHistory: flag.nullish(),
		id: text,
		isOngoing: flag.nullish(),
		isSubscription: flag.nullish(),
		maximumSessionsPerMonth: count.nullish(),
		maximumSessionsPerWeek: count.nullish(),
		name: text.nullish(),
		notes: text.nullish(),
		package: z
			.looseObject({
				consultant: map.nullish(),
				dateCreated: text.nullish(),
				dateModified: text.nullish(),
				id: text.nullish(),
				name: text.nullish(),
				sku: text.nullish(),
			})
			.nullish(),
		paymentStatus: text.nullish(),
		services: z
			.array(
				z.looseObject({
					isFirstBooking: flag.nullish(),
					isFirstBookingMandatory: flag.nullish(),
					requestCount: count.nullish(),
					service: map.nullish(),
					sessionCount: count.nullish(),
					sessionLimit: count.nullish(),
					teamBookingSettings: map.nullish(),
					upcomingSessionCount: count.nullish(),
				}),
			)
			.nullish(),
		sessionHistory: z
			.array(
				z.looseObject({
					actualDuration: count.nullish(),
					buffer: map.nullish(),
					cancellable: flag.nullish(),
					cancelled: flag.nullish(),
					confirmationStatus: text.nullish(),
					consultant: map.nullish(),
					dateConfirmed: text.nullish(),
					dateCreated: text.nullish(),
					dateModified: text.nullish(),
					duration: count.nullish(),
					endDate: text.nullish(),
					fee: map.nullish(),
					hasRecording: flag.nullish(),
					id: text.nullish(),
					insurancePoliciesChecked: z.array(map).nullish(),
					internalNotesHistory: z.array(map).nullish(),
					isRecurring: flag.nullish(),
					isSubscription: flag.nullish(),
					location: map.nullish(),
					notes: text.nullish(),
					notesHistory: z.array(map).nullish(),
					paymentStatus: text.nullish(),
					service: map.nullish(),
					serviceType: text.nullish(),
					sessionDate: text.nullish(),
					sessionNotes: map.nullish(),
					timeZone: text.nullish(),
					upcoming: flag.nullish(),
				}),
			)
			.nullish(),
		sessionLimit: count.nullish(),
		sessionRequestHistory: z
			.array(
				z.looseObject({
					cancellable: flag.nullish(),
					clientRecord: map.nullish(),
					confirmationStatus: text.nullish(),
					consultant: map.nullish(),
					dateCreated: text.nullish(),
					dateModified: text.nullish(),
					id: text.nullish(),
					location: map.nullish(),
					notes: text.nullish(),
					packageDetails: map.nullish(),
					paymentStatus: text.nullish(),
					service: map.nullish(),
					serviceType: text.nullish(),
					sessionDate: text.nullish(),
					timeZone: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'clientPackages.delete': z.null(),
	'clientPackages.cancel': z.null(),
	'clients.updateTags': z.looseObject({
		client: clientReply.nullish(),
		dateActivated: text.nullish(),
		dateCreated: text.nullish(),
		dateModified: text.nullish(),
		id: text,
		invitationSent: flag.nullish(),
		isActive: flag.nullish(),
		isChildRecord: flag.nullish(),
		lastActivityDate: text.nullish(),
		parentRecord: clientRecordReply.nullish(),
		profile: clientRecordProfileReply.nullish(),
		relatedTags: z.array(tagDescriptorReply).nullish(),
		status: text.nullish(),
	}),
	'clients.list': z.looseObject({
		count: count.nullish(),
		hasMore: flag.nullish(),
		items: z.array(clientRecordReply),
	}),
	'clients.create': z.looseObject({
		client: clientReply.nullish(),
		dateActivated: text.nullish(),
		dateCreated: text.nullish(),
		dateModified: text.nullish(),
		id: text,
		invitationSent: flag.nullish(),
		isActive: flag.nullish(),
		isChildRecord: flag.nullish(),
		lastActivityDate: text.nullish(),
		parentRecord: clientRecordReply.nullish(),
		profile: clientRecordProfileReply.nullish(),
		relatedTags: z.array(tagDescriptorReply).nullish(),
		status: text.nullish(),
	}),
	'clients.createAndInvite': z.looseObject({
		client: clientReply.nullish(),
		dateActivated: text.nullish(),
		dateCreated: text.nullish(),
		dateModified: text.nullish(),
		id: text,
		invitationSent: flag.nullish(),
		isActive: flag.nullish(),
		isChildRecord: flag.nullish(),
		lastActivityDate: text.nullish(),
		parentRecord: clientRecordReply.nullish(),
		profile: clientRecordProfileReply.nullish(),
		relatedTags: z.array(tagDescriptorReply).nullish(),
		status: text.nullish(),
	}),
	'clients.get': z.looseObject({
		client: clientReply.nullish(),
		dateActivated: text.nullish(),
		dateCreated: text.nullish(),
		dateModified: text.nullish(),
		id: text,
		invitationSent: flag.nullish(),
		isActive: flag.nullish(),
		isChildRecord: flag.nullish(),
		lastActivityDate: text.nullish(),
		parentRecord: clientRecordReply.nullish(),
		profile: clientRecordProfileReply.nullish(),
		relatedTags: z.array(tagDescriptorReply).nullish(),
		status: text.nullish(),
	}),
	'clients.update': z.looseObject({
		client: clientReply.nullish(),
		dateActivated: text.nullish(),
		dateCreated: text.nullish(),
		dateModified: text.nullish(),
		id: text,
		invitationSent: flag.nullish(),
		isActive: flag.nullish(),
		isChildRecord: flag.nullish(),
		lastActivityDate: text.nullish(),
		parentRecord: clientRecordReply.nullish(),
		profile: clientRecordProfileReply.nullish(),
		relatedTags: z.array(tagDescriptorReply).nullish(),
		status: text.nullish(),
	}),
	'clients.updateContacts': z.looseObject({
		client: clientReply.nullish(),
		dateActivated: text.nullish(),
		dateCreated: text.nullish(),
		dateModified: text.nullish(),
		id: text,
		invitationSent: flag.nullish(),
		isActive: flag.nullish(),
		isChildRecord: flag.nullish(),
		lastActivityDate: text.nullish(),
		parentRecord: clientRecordReply.nullish(),
		profile: clientRecordProfileReply.nullish(),
		relatedTags: z.array(tagDescriptorReply).nullish(),
		status: text.nullish(),
	}),
	'clients.setPortalAccess': z.looseObject({
		client: clientReply.nullish(),
		dateActivated: text.nullish(),
		dateCreated: text.nullish(),
		dateModified: text.nullish(),
		id: text,
		invitationSent: flag.nullish(),
		isActive: flag.nullish(),
		isChildRecord: flag.nullish(),
		lastActivityDate: text.nullish(),
		parentRecord: clientRecordReply.nullish(),
		profile: clientRecordProfileReply.nullish(),
		relatedTags: z.array(tagDescriptorReply).nullish(),
		status: text.nullish(),
	}),
	'clients.delete': z.null(),
	'sessions.listSlots': z.array(availabilityTimeSlotReply).nullable(),
	'consultants.getProfile': z.looseObject({
		activationStatus: text.nullish(),
		company: companyReply.nullish(),
		dateCreated: text.nullish(),
		dateModified: text.nullish(),
		emailAddress: text.nullish(),
		id: text,
		isAssistant: flag.nullish(),
		isOwner: flag.nullish(),
		isPractitioner: flag.nullish(),
		profile: consultantProfileReply.nullish(),
	}),
	'consultants.updateProfile': z.looseObject({
		activationStatus: text.nullish(),
		company: companyReply.nullish(),
		dateCreated: text.nullish(),
		dateModified: text.nullish(),
		emailAddress: text.nullish(),
		id: text,
		isAssistant: flag.nullish(),
		isOwner: flag.nullish(),
		isPractitioner: flag.nullish(),
		profile: consultantProfileReply.nullish(),
	}),
	'consultants.updateSocialLinks': z.looseObject({
		activationStatus: text.nullish(),
		company: companyReply.nullish(),
		dateCreated: text.nullish(),
		dateModified: text.nullish(),
		emailAddress: text.nullish(),
		id: text,
		isAssistant: flag.nullish(),
		isOwner: flag.nullish(),
		isPractitioner: flag.nullish(),
		profile: consultantProfileReply.nullish(),
	}),
	'consultants.updateAvailability': z.looseObject({
		activationStatus: text.nullish(),
		company: companyReply.nullish(),
		dateCreated: text.nullish(),
		dateModified: text.nullish(),
		emailAddress: text.nullish(),
		id: text,
		isAssistant: flag.nullish(),
		isOwner: flag.nullish(),
		isPractitioner: flag.nullish(),
		profile: consultantProfileReply.nullish(),
	}),
	'consultants.updateBookingSettings': z.looseObject({
		activationStatus: text.nullish(),
		company: companyReply.nullish(),
		dateCreated: text.nullish(),
		dateModified: text.nullish(),
		emailAddress: text.nullish(),
		id: text,
		isAssistant: flag.nullish(),
		isOwner: flag.nullish(),
		isPractitioner: flag.nullish(),
		profile: consultantProfileReply.nullish(),
	}),
	'consultants.updatePrintSettings': z.looseObject({
		activationStatus: text.nullish(),
		company: companyReply.nullish(),
		dateCreated: text.nullish(),
		dateModified: text.nullish(),
		emailAddress: text.nullish(),
		id: text,
		isAssistant: flag.nullish(),
		isOwner: flag.nullish(),
		isPractitioner: flag.nullish(),
		profile: consultantProfileReply.nullish(),
	}),
	'consultants.updateProtocolSettings': z.looseObject({
		activationStatus: text.nullish(),
		company: companyReply.nullish(),
		dateCreated: text.nullish(),
		dateModified: text.nullish(),
		emailAddress: text.nullish(),
		id: text,
		isAssistant: flag.nullish(),
		isOwner: flag.nullish(),
		isPractitioner: flag.nullish(),
		profile: consultantProfileReply.nullish(),
	}),
	'consultants.updateWebAnalytics': z.looseObject({
		activationStatus: text.nullish(),
		company: companyReply.nullish(),
		dateCreated: text.nullish(),
		dateModified: text.nullish(),
		emailAddress: text.nullish(),
		id: text,
		isAssistant: flag.nullish(),
		isOwner: flag.nullish(),
		isPractitioner: flag.nullish(),
		profile: consultantProfileReply.nullish(),
	}),
	'dietLifestyle.get': z
		.looseObject({
			activitiesForCreativity: text.nullish(),
			activitiesForFun: text.nullish(),
			dateCreated: text.nullish(),
			dateModified: text.nullish(),
			dietaryRestrictions: text.nullish(),
			drinksAlcohol: flag.nullish(),
			drinksCoffee: flag.nullish(),
			exerciseInformation: text.nullish(),
			hasPets: flag.nullish(),
			id: text,
			mainStressors: text.nullish(),
			notes: text.nullish(),
			recreationalDrugs: text.nullish(),
			sleepInformation: text.nullish(),
			smoker: flag.nullish(),
		})
		.nullable(),
	'dietLifestyle.create': z.looseObject({
		activitiesForCreativity: text.nullish(),
		activitiesForFun: text.nullish(),
		dateCreated: text.nullish(),
		dateModified: text.nullish(),
		dietaryRestrictions: text.nullish(),
		drinksAlcohol: flag.nullish(),
		drinksCoffee: flag.nullish(),
		exerciseInformation: text.nullish(),
		hasPets: flag.nullish(),
		id: text,
		mainStressors: text.nullish(),
		notes: text.nullish(),
		recreationalDrugs: text.nullish(),
		sleepInformation: text.nullish(),
		smoker: flag.nullish(),
	}),
	'dietLifestyle.update': z.looseObject({
		activitiesForCreativity: text.nullish(),
		activitiesForFun: text.nullish(),
		dateCreated: text.nullish(),
		dateModified: text.nullish(),
		dietaryRestrictions: text.nullish(),
		drinksAlcohol: flag.nullish(),
		drinksCoffee: flag.nullish(),
		exerciseInformation: text.nullish(),
		hasPets: flag.nullish(),
		id: text,
		mainStressors: text.nullish(),
		notes: text.nullish(),
		recreationalDrugs: text.nullish(),
		sleepInformation: text.nullish(),
		smoker: flag.nullish(),
	}),
	'formRequests.list': z.looseObject({
		count: count.nullish(),
		hasMore: flag.nullish(),
		items: z.array(formRequestReply),
	}),
	'formRequests.send': sentForms.nullable(),
	'formRequests.get': z.looseObject({
		clientRecord: clientClientRecordReply.nullish(),
		completed: flag.nullish(),
		completedForm: completedFormReply.nullish(),
		consultant: stubConsultantReply.nullish(),
		dateCompleted: text.nullish(),
		dateCreated: text.nullish(),
		form: formReply.nullish(),
		hasAnswers: flag.nullish(),
		id: text,
		isRecurring: flag.nullish(),
		lastImportDate: text.nullish(),
		review: formRequestReviewReply.nullish(),
		selfSubmit: flag.nullish(),
		started: flag.nullish(),
	}),
	'formRequests.download': FileOutputSchema,
	'forms.list': z.looseObject({
		count: count.nullish(),
		hasMore: flag.nullish(),
		items: z.array(formReply),
	}),
	'insuranceClaims.list': z.looseObject({
		count: count.nullish(),
		hasMore: flag.nullish(),
		items: z.array(cms1500FormReply),
	}),
	'insuranceClaims.get': z.looseObject({
		acceptAssignment: flag.nullish(),
		amountDue: moneyReply.nullish(),
		amountPaid: moneyReply.nullish(),
		carrier: healthInsurancePayerReply.nullish(),
		claim: cms1500FormClaimReply.nullish(),
		claimAmountPaid: moneyReply.nullish(),
		clientInformation: cms1500FormClientInformationReply.nullish(),
		clientRecord: clientRecordReply.nullish(),
		consultant: stubConsultantReply.nullish(),
		currency: text.nullish(),
		dateCreated: text.nullish(),
		dateIssued: text.nullish(),
		dateModified: text.nullish(),
		diagnosisCodes: z.array(healthInsuranceCodeReply).nullish(),
		icdCodeType: text.nullish(),
		id: text,
		originalReferenceNumber: text.nullish(),
		priorAuthorizationNumber: text.nullish(),
		providerInformation: cms1500FormProviderInformationReply.nullish(),
		resubmissionCode: text.nullish(),
		serviceDetails: z.array(cms1500FormServiceDetailsReply).nullish(),
		submissionHistory: z
			.array(cms1500FormSubmissionStatusHistoryItemReply)
			.nullish(),
		submissionStatus: text.nullish(),
		subTotal: moneyReply.nullish(),
		totalAmountPaid: moneyReply.nullish(),
		version: text.nullish(),
	}),
	'insuranceClaims.download': FileOutputSchema,
	'invoices.list': z.looseObject({
		count: count.nullish(),
		hasMore: flag.nullish(),
		items: z.array(consultantInvoiceReply),
	}),
	'invoices.get': z.looseObject({
		amountDue: moneyReply.nullish(),
		amountPaid: moneyReply.nullish(),
		amountPaidOrWrittenOff: moneyReply.nullish(),
		amountPayable: moneyReply.nullish(),
		amountPendingPayment: moneyReply.nullish(),
		amountRefunded: moneyReply.nullish(),
		amountWrittenOff: moneyReply.nullish(),
		billedTo: text.nullish(),
		canProcessPayment: flag.nullish(),
		clientRecord: clientRecordReply.nullish(),
		companyHeader: text.nullish(),
		consultant: stubConsultantReply.nullish(),
		currency: text.nullish(),
		dateCreated: text.nullish(),
		dateModified: text.nullish(),
		delayedPaymentHistory: z
			.array(consultantInvoiceDelayedPaymentReply)
			.nullish(),
		description: text.nullish(),
		discount: moneyReply.nullish(),
		discountAmount: moneyReply.nullish(),
		discountDescription: text.nullish(),
		discountPercent: count.nullish(),
		hasManagedBilling: flag.nullish(),
		hasRecentFailedDelayedPayment: flag.nullish(),
		id: text,
		includeSignature: flag.nullish(),
		invoiceDate: text.nullish(),
		invoiceFooter: text.nullish(),
		invoiceNumber: text.nullish(),
		lineItems: z.array(consultantInvoiceLineItemReply).nullish(),
		managedBillingSettings: managedBillingSettingsReply.nullish(),
		minimumPayment: moneyReply.nullish(),
		paid: flag.nullish(),
		paymentHistory: z.array(consultantInvoicePaymentReply).nullish(),
		paymentOptions: invoicePaymentOptionsReply.nullish(),
		paymentStatus: text.nullish(),
		publishStatus: text.nullish(),
		refundable: flag.nullish(),
		revision: count.nullish(),
		subTotal: moneyReply.nullish(),
		subTotalBeforeDiscount: moneyReply.nullish(),
		tax: moneyReply.nullish(),
		taxAmount: moneyReply.nullish(),
		taxDescription: text.nullish(),
		taxPercent: count.nullish(),
		total: moneyReply.nullish(),
		writeOffHistory: z.array(consultantInvoiceWriteOffReply).nullish(),
	}),
	'invoices.download': FileOutputSchema,
	'journalEntries.list': z
		.looseObject({
			count: count.nullish(),
			hasMore: flag.nullish(),
			items: z.array(journalEntryReply),
			reviewableEntries: count.nullish(),
		})
		.nullable(),
	'labRequests.list': z.looseObject({
		count: count.nullish(),
		hasMore: flag.nullish(),
		items: z.array(labRequestBaseReply),
	}),
	'labRequests.get': z.looseObject({
		artifacts: z.array(mediaItemReply).nullish(),
		clientRecord: clientRecordReply.nullish(),
		consultant: stubConsultantReply.nullish(),
		dateCreated: text.nullish(),
		dateModified: text.nullish(),
		dateOrdered: text.nullish(),
		id: text,
		name: text.nullish(),
		notesHistory: z.array(labRequestNotesReply).nullish(),
		publishStatus: text.nullish(),
		requestStatus: text.nullish(),
	}),
	'labRequests.getAttachment': z.looseObject({
		contentType: text.nullish(),
		dateCreated: text.nullish(),
		dateModified: text.nullish(),
		fileSize: count.nullish(),
		id: text,
		name: text.nullish(),
	}),
	'labRequests.downloadAttachment': FileOutputSchema,
	'bloodMeasurements.list': z.looseObject({
		count: count.nullish(),
		hasMore: flag.nullish(),
		items: z.array(clientBloodMeasurementsReply),
	}),
	'bloodMeasurements.create': z
		.looseObject({
			alanineTransaminase: measurableDoseReply.nullish(),
			albumin: measurableDoseReply.nullish(),
			albuminGlobulinRatio: measurableDoseReply.nullish(),
			alkalinePhosphatase: measurableDoseReply.nullish(),
			antithyroglobulinAb: measurableDoseReply.nullish(),
			aspartateAminoTransferase: measurableDoseReply.nullish(),
			basophils: measurableDoseReply.nullish(),
			bilirubin: measurableDoseReply.nullish(),
			bloodUreaNitrogen: measurableDoseReply.nullish(),
			bunCreatinineRatio: measurableDoseReply.nullish(),
			calcium: measurableDoseReply.nullish(),
			chloride: measurableDoseReply.nullish(),
			cReactiveProtein: measurableDoseReply.nullish(),
			creatinine: measurableDoseReply.nullish(),
			dateCreated: text.nullish(),
			dateModified: text.nullish(),
			entryDate: text.nullish(),
			eosinophils: measurableDoseReply.nullish(),
			estimatedChdRisk: measurableDoseReply.nullish(),
			freeThyroxine: measurableDoseReply.nullish(),
			globulin: measurableDoseReply.nullish(),
			glomerularFiltrationRate: measurableDoseReply.nullish(),
			glucose: measurableDoseReply.nullish(),
			glycatedHemoglobin: measurableDoseReply.nullish(),
			hdlCholesterol: measurableDoseReply.nullish(),
			hematocrit: measurableDoseReply.nullish(),
			hemoglobin: measurableDoseReply.nullish(),
			id: text,
			immatureCells: measurableDoseReply.nullish(),
			iron: measurableDoseReply.nullish(),
			lactateDehydrogenase: measurableDoseReply.nullish(),
			ldlCholesterol: measurableDoseReply.nullish(),
			lymphs: measurableDoseReply.nullish(),
			magnesium: measurableDoseReply.nullish(),
			meanCorpuscularHemoglobin: measurableDoseReply.nullish(),
			meanCorpuscularHemoglobinConcentration: measurableDoseReply.nullish(),
			meanCorpuscularVolume: measurableDoseReply.nullish(),
			monocytes: measurableDoseReply.nullish(),
			neutrophils: measurableDoseReply.nullish(),
			neutrophilsAbsolute: measurableDoseReply.nullish(),
			phosphorus: measurableDoseReply.nullish(),
			platelets: measurableDoseReply.nullish(),
			potassium: measurableDoseReply.nullish(),
			redBloodCellCount: measurableDoseReply.nullish(),
			redBloodCellDistribution: measurableDoseReply.nullish(),
			reverseTriiodothyronine: measurableDoseReply.nullish(),
			sodium: measurableDoseReply.nullish(),
			thyroidPeroxidaseAb: measurableDoseReply.nullish(),
			thyroidStimulatingHormone: measurableDoseReply.nullish(),
			thyroxine: measurableDoseReply.nullish(),
			totalCholesterol: measurableDoseReply.nullish(),
			totalCholesterolHdlCholesterolRatio: measurableDoseReply.nullish(),
			totalProtein: measurableDoseReply.nullish(),
			triiodothyronine: measurableDoseReply.nullish(),
			tryglycerides: measurableDoseReply.nullish(),
			uricAcid: measurableDoseReply.nullish(),
			urinePhLevelDay: measurableDoseReply.nullish(),
			urinePhLevelEvening: measurableDoseReply.nullish(),
			urinePhLevelMorning: measurableDoseReply.nullish(),
			vitaminD3: measurableDoseReply.nullish(),
			vldlCholesterol: measurableDoseReply.nullish(),
			whiteBloodCellCount: measurableDoseReply.nullish(),
		})
		.nullable(),
	'bloodMeasurements.update': z
		.looseObject({
			alanineTransaminase: measurableDoseReply.nullish(),
			albumin: measurableDoseReply.nullish(),
			albuminGlobulinRatio: measurableDoseReply.nullish(),
			alkalinePhosphatase: measurableDoseReply.nullish(),
			antithyroglobulinAb: measurableDoseReply.nullish(),
			aspartateAminoTransferase: measurableDoseReply.nullish(),
			basophils: measurableDoseReply.nullish(),
			bilirubin: measurableDoseReply.nullish(),
			bloodUreaNitrogen: measurableDoseReply.nullish(),
			bunCreatinineRatio: measurableDoseReply.nullish(),
			calcium: measurableDoseReply.nullish(),
			chloride: measurableDoseReply.nullish(),
			cReactiveProtein: measurableDoseReply.nullish(),
			creatinine: measurableDoseReply.nullish(),
			dateCreated: text.nullish(),
			dateModified: text.nullish(),
			entryDate: text.nullish(),
			eosinophils: measurableDoseReply.nullish(),
			estimatedChdRisk: measurableDoseReply.nullish(),
			freeThyroxine: measurableDoseReply.nullish(),
			globulin: measurableDoseReply.nullish(),
			glomerularFiltrationRate: measurableDoseReply.nullish(),
			glucose: measurableDoseReply.nullish(),
			glycatedHemoglobin: measurableDoseReply.nullish(),
			hdlCholesterol: measurableDoseReply.nullish(),
			hematocrit: measurableDoseReply.nullish(),
			hemoglobin: measurableDoseReply.nullish(),
			id: text,
			immatureCells: measurableDoseReply.nullish(),
			iron: measurableDoseReply.nullish(),
			lactateDehydrogenase: measurableDoseReply.nullish(),
			ldlCholesterol: measurableDoseReply.nullish(),
			lymphs: measurableDoseReply.nullish(),
			magnesium: measurableDoseReply.nullish(),
			meanCorpuscularHemoglobin: measurableDoseReply.nullish(),
			meanCorpuscularHemoglobinConcentration: measurableDoseReply.nullish(),
			meanCorpuscularVolume: measurableDoseReply.nullish(),
			monocytes: measurableDoseReply.nullish(),
			neutrophils: measurableDoseReply.nullish(),
			neutrophilsAbsolute: measurableDoseReply.nullish(),
			phosphorus: measurableDoseReply.nullish(),
			platelets: measurableDoseReply.nullish(),
			potassium: measurableDoseReply.nullish(),
			redBloodCellCount: measurableDoseReply.nullish(),
			redBloodCellDistribution: measurableDoseReply.nullish(),
			reverseTriiodothyronine: measurableDoseReply.nullish(),
			sodium: measurableDoseReply.nullish(),
			thyroidPeroxidaseAb: measurableDoseReply.nullish(),
			thyroidStimulatingHormone: measurableDoseReply.nullish(),
			thyroxine: measurableDoseReply.nullish(),
			totalCholesterol: measurableDoseReply.nullish(),
			totalCholesterolHdlCholesterolRatio: measurableDoseReply.nullish(),
			totalProtein: measurableDoseReply.nullish(),
			triiodothyronine: measurableDoseReply.nullish(),
			tryglycerides: measurableDoseReply.nullish(),
			uricAcid: measurableDoseReply.nullish(),
			urinePhLevelDay: measurableDoseReply.nullish(),
			urinePhLevelEvening: measurableDoseReply.nullish(),
			urinePhLevelMorning: measurableDoseReply.nullish(),
			vitaminD3: measurableDoseReply.nullish(),
			vldlCholesterol: measurableDoseReply.nullish(),
			whiteBloodCellCount: measurableDoseReply.nullish(),
		})
		.nullable(),
	'bloodMeasurements.delete': z.null(),
	'bloodMeasurements.get': z.looseObject({
		alanineTransaminase: measurableDoseReply.nullish(),
		albumin: measurableDoseReply.nullish(),
		albuminGlobulinRatio: measurableDoseReply.nullish(),
		alkalinePhosphatase: measurableDoseReply.nullish(),
		antithyroglobulinAb: measurableDoseReply.nullish(),
		aspartateAminoTransferase: measurableDoseReply.nullish(),
		basophils: measurableDoseReply.nullish(),
		bilirubin: measurableDoseReply.nullish(),
		bloodUreaNitrogen: measurableDoseReply.nullish(),
		bunCreatinineRatio: measurableDoseReply.nullish(),
		calcium: measurableDoseReply.nullish(),
		chloride: measurableDoseReply.nullish(),
		cReactiveProtein: measurableDoseReply.nullish(),
		creatinine: measurableDoseReply.nullish(),
		dateCreated: text.nullish(),
		dateModified: text.nullish(),
		entryDate: text.nullish(),
		eosinophils: measurableDoseReply.nullish(),
		estimatedChdRisk: measurableDoseReply.nullish(),
		freeThyroxine: measurableDoseReply.nullish(),
		globulin: measurableDoseReply.nullish(),
		glomerularFiltrationRate: measurableDoseReply.nullish(),
		glucose: measurableDoseReply.nullish(),
		glycatedHemoglobin: measurableDoseReply.nullish(),
		hdlCholesterol: measurableDoseReply.nullish(),
		hematocrit: measurableDoseReply.nullish(),
		hemoglobin: measurableDoseReply.nullish(),
		id: text,
		immatureCells: measurableDoseReply.nullish(),
		iron: measurableDoseReply.nullish(),
		lactateDehydrogenase: measurableDoseReply.nullish(),
		ldlCholesterol: measurableDoseReply.nullish(),
		lymphs: measurableDoseReply.nullish(),
		magnesium: measurableDoseReply.nullish(),
		meanCorpuscularHemoglobin: measurableDoseReply.nullish(),
		meanCorpuscularHemoglobinConcentration: measurableDoseReply.nullish(),
		meanCorpuscularVolume: measurableDoseReply.nullish(),
		monocytes: measurableDoseReply.nullish(),
		neutrophils: measurableDoseReply.nullish(),
		neutrophilsAbsolute: measurableDoseReply.nullish(),
		phosphorus: measurableDoseReply.nullish(),
		platelets: measurableDoseReply.nullish(),
		potassium: measurableDoseReply.nullish(),
		redBloodCellCount: measurableDoseReply.nullish(),
		redBloodCellDistribution: measurableDoseReply.nullish(),
		reverseTriiodothyronine: measurableDoseReply.nullish(),
		sodium: measurableDoseReply.nullish(),
		thyroidPeroxidaseAb: measurableDoseReply.nullish(),
		thyroidStimulatingHormone: measurableDoseReply.nullish(),
		thyroxine: measurableDoseReply.nullish(),
		totalCholesterol: measurableDoseReply.nullish(),
		totalCholesterolHdlCholesterolRatio: measurableDoseReply.nullish(),
		totalProtein: measurableDoseReply.nullish(),
		triiodothyronine: measurableDoseReply.nullish(),
		tryglycerides: measurableDoseReply.nullish(),
		uricAcid: measurableDoseReply.nullish(),
		urinePhLevelDay: measurableDoseReply.nullish(),
		urinePhLevelEvening: measurableDoseReply.nullish(),
		urinePhLevelMorning: measurableDoseReply.nullish(),
		vitaminD3: measurableDoseReply.nullish(),
		vldlCholesterol: measurableDoseReply.nullish(),
		whiteBloodCellCount: measurableDoseReply.nullish(),
	}),
	'bodyMeasurements.list': z.looseObject({
		count: count.nullish(),
		hasMore: flag.nullish(),
		items: z.array(clientMeasurementsReply),
	}),
	'bodyMeasurements.create': z
		.looseObject({
			abdomenCircumferenceInInches: count.nullish(),
			bloodOxygenLevel: count.nullish(),
			bloodPressure: bloodPressureReply.nullish(),
			bodyFatPercentage: count.nullish(),
			bodyMassIndex: count.nullish(),
			calfCircumferenceInInches: count.nullish(),
			calfRightCircumferenceInInches: count.nullish(),
			chestCircumferenceInInches: count.nullish(),
			dateCreated: text.nullish(),
			dateModified: text.nullish(),
			entryDate: text.nullish(),
			heartRate: count.nullish(),
			heightInInches: count.nullish(),
			hipsCircumferenceInInches: count.nullish(),
			id: text,
			neckCircumferenceInInches: count.nullish(),
			thighCircumferenceInInches: count.nullish(),
			thighRightCircumferenceInInches: count.nullish(),
			underBustCircumferenceInInches: count.nullish(),
			upperArmCircumferenceInInches: count.nullish(),
			upperArmRightCircumferenceInInches: count.nullish(),
			waistCircumferenceInInches: count.nullish(),
			weightInPounds: count.nullish(),
		})
		.nullable(),
	'bodyMeasurements.update': z
		.looseObject({
			abdomenCircumferenceInInches: count.nullish(),
			bloodOxygenLevel: count.nullish(),
			bloodPressure: bloodPressureReply.nullish(),
			bodyFatPercentage: count.nullish(),
			bodyMassIndex: count.nullish(),
			calfCircumferenceInInches: count.nullish(),
			calfRightCircumferenceInInches: count.nullish(),
			chestCircumferenceInInches: count.nullish(),
			dateCreated: text.nullish(),
			dateModified: text.nullish(),
			entryDate: text.nullish(),
			heartRate: count.nullish(),
			heightInInches: count.nullish(),
			hipsCircumferenceInInches: count.nullish(),
			id: text,
			neckCircumferenceInInches: count.nullish(),
			thighCircumferenceInInches: count.nullish(),
			thighRightCircumferenceInInches: count.nullish(),
			underBustCircumferenceInInches: count.nullish(),
			upperArmCircumferenceInInches: count.nullish(),
			upperArmRightCircumferenceInInches: count.nullish(),
			waistCircumferenceInInches: count.nullish(),
			weightInPounds: count.nullish(),
		})
		.nullable(),
	'bodyMeasurements.delete': z.null(),
	'bodyMeasurements.get': z.looseObject({
		abdomenCircumferenceInInches: count.nullish(),
		bloodOxygenLevel: count.nullish(),
		bloodPressure: bloodPressureReply.nullish(),
		bodyFatPercentage: count.nullish(),
		bodyMassIndex: count.nullish(),
		calfCircumferenceInInches: count.nullish(),
		calfRightCircumferenceInInches: count.nullish(),
		chestCircumferenceInInches: count.nullish(),
		dateCreated: text.nullish(),
		dateModified: text.nullish(),
		entryDate: text.nullish(),
		heartRate: count.nullish(),
		heightInInches: count.nullish(),
		hipsCircumferenceInInches: count.nullish(),
		id: text,
		neckCircumferenceInInches: count.nullish(),
		thighCircumferenceInInches: count.nullish(),
		thighRightCircumferenceInInches: count.nullish(),
		underBustCircumferenceInInches: count.nullish(),
		upperArmCircumferenceInInches: count.nullish(),
		upperArmRightCircumferenceInInches: count.nullish(),
		waistCircumferenceInInches: count.nullish(),
		weightInPounds: count.nullish(),
	}),
	'files.get': z.looseObject({
		contentType: text.nullish(),
		dateCreated: text.nullish(),
		dateModified: text.nullish(),
		fileSize: count.nullish(),
		id: text,
		name: text.nullish(),
	}),
	'files.download': FileOutputSchema,
	'medicalHistory.get': z
		.looseObject({
			currentHealthConditions: text.nullish(),
			dateCreated: text.nullish(),
			dateModified: text.nullish(),
			diagnosisCodes: z.array(healthInsuranceCodeReply).nullish(),
			drFirstMedicationProducts: z.array(drFirstMedicationReply).nullish(),
			drugAllergiesFromExternal: z.array(clientDrugAllergyReply).nullish(),
			foodEnvironmentalAllergies: text.nullish(),
			hospitilizations: text.nullish(),
			id: text,
			maternalIllnesses: text.nullish(),
			medicationProducts: z.array(clientMedicationReply).nullish(),
			notes: text.nullish(),
			paternalIllnesses: text.nullish(),
			personalIllnesses: text.nullish(),
			prescriptionMedications: text.nullish(),
			prescriptionsFromExternal: z.array(clientDrugPrescriptionReply).nullish(),
			supplementProducts: z.array(clientSupplementReply).nullish(),
			supplements: text.nullish(),
			vaccinations: text.nullish(),
		})
		.nullable(),
	'medicalHistory.create': z.looseObject({
		currentHealthConditions: text.nullish(),
		dateCreated: text.nullish(),
		dateModified: text.nullish(),
		diagnosisCodes: z.array(healthInsuranceCodeReply).nullish(),
		drFirstMedicationProducts: z.array(drFirstMedicationReply).nullish(),
		drugAllergiesFromExternal: z.array(clientDrugAllergyReply).nullish(),
		foodEnvironmentalAllergies: text.nullish(),
		hospitilizations: text.nullish(),
		id: text,
		maternalIllnesses: text.nullish(),
		medicationProducts: z.array(clientMedicationReply).nullish(),
		notes: text.nullish(),
		paternalIllnesses: text.nullish(),
		personalIllnesses: text.nullish(),
		prescriptionMedications: text.nullish(),
		prescriptionsFromExternal: z.array(clientDrugPrescriptionReply).nullish(),
		supplementProducts: z.array(clientSupplementReply).nullish(),
		supplements: text.nullish(),
		vaccinations: text.nullish(),
	}),
	'medicalHistory.update': z.looseObject({
		currentHealthConditions: text.nullish(),
		dateCreated: text.nullish(),
		dateModified: text.nullish(),
		diagnosisCodes: z.array(healthInsuranceCodeReply).nullish(),
		drFirstMedicationProducts: z.array(drFirstMedicationReply).nullish(),
		drugAllergiesFromExternal: z.array(clientDrugAllergyReply).nullish(),
		foodEnvironmentalAllergies: text.nullish(),
		hospitilizations: text.nullish(),
		id: text,
		maternalIllnesses: text.nullish(),
		medicationProducts: z.array(clientMedicationReply).nullish(),
		notes: text.nullish(),
		paternalIllnesses: text.nullish(),
		personalIllnesses: text.nullish(),
		prescriptionMedications: text.nullish(),
		prescriptionsFromExternal: z.array(clientDrugPrescriptionReply).nullish(),
		supplementProducts: z.array(clientSupplementReply).nullish(),
		supplements: text.nullish(),
		vaccinations: text.nullish(),
	}),
	'healthProducts.list': z.looseObject({
		currentHealthConditions: text.nullish(),
		dateCreated: text.nullish(),
		dateModified: text.nullish(),
		diagnosisCodes: z.array(healthInsuranceCodeReply).nullish(),
		drFirstMedicationProducts: z.array(drFirstMedicationReply).nullish(),
		drugAllergiesFromExternal: z.array(clientDrugAllergyReply).nullish(),
		foodEnvironmentalAllergies: text.nullish(),
		hospitilizations: text.nullish(),
		id: text,
		maternalIllnesses: text.nullish(),
		medicationProducts: z.array(clientMedicationReply).nullish(),
		notes: text.nullish(),
		paternalIllnesses: text.nullish(),
		personalIllnesses: text.nullish(),
		prescriptionMedications: text.nullish(),
		prescriptionsFromExternal: z.array(clientDrugPrescriptionReply).nullish(),
		supplementProducts: z.array(clientSupplementReply).nullish(),
		supplements: text.nullish(),
		vaccinations: text.nullish(),
	}),
	'healthProducts.create': newId,
	'healthProducts.update': z.null(),
	'healthProducts.delete': z.null(),
	'programs.list': z.looseObject({
		count: count.nullish(),
		hasMore: flag.nullish(),
		items: z.array(courseReply),
	}),
	'programs.get': z.looseObject({
		clientEnrollmentEnabled: flag.nullish(),
		consultant: z
			.looseObject({
				company: map.nullish(),
				dateCreated: text.nullish(),
				dateModified: text.nullish(),
				id: text.nullish(),
				isOwner: flag.nullish(),
				isPractitioner: flag.nullish(),
				profile: map.nullish(),
			})
			.nullish(),
		dateCreated: text.nullish(),
		dateModified: text.nullish(),
		deliveryMode: text.nullish(),
		duration: durationReply.nullish(),
		endDate: text.nullish(),
		ended: flag.nullish(),
		enrollmentCount: count.nullish(),
		id: text,
		isSelfPaced: flag.nullish(),
		lastEnrollmentDate: text.nullish(),
		maximumEnrollments: count.nullish(),
		moduleCount: count.nullish(),
		moduleGroups: z
			.array(
				z.looseObject({
					description: text.nullish(),
					id: text.nullish(),
					moduleIds: z.array(text).nullish(),
					name: text.nullish(),
					rank: count.nullish(),
				}),
			)
			.nullish(),
		modules: z
			.array(
				z.looseObject({
					availabilityDependencyIds: z.array(text).nullish(),
					availabilityDependencyType: text.nullish(),
					available: flag.nullish(),
					content: z.array(map).nullish(),
					contentAvailability: text.nullish(),
					dateCreated: text.nullish(),
					dateModified: text.nullish(),
					description: text.nullish(),
					formRequests: z.array(map).nullish(),
					hasResources: flag.nullish(),
					id: text.nullish(),
					isNotificationOnly: flag.nullish(),
					name: text.nullish(),
					notificationTemplate: map.nullish(),
					protocols: z.array(map).nullish(),
					published: flag.nullish(),
					publishStatus: text.nullish(),
					quizzes: z.array(map).nullish(),
					rank: count.nullish(),
					reminders: z.array(map).nullish(),
					revision: count.nullish(),
					sendNotification: flag.nullish(),
					startAfter: map.nullish(),
					startDate: text.nullish(),
					started: flag.nullish(),
					startTime: text.nullish(),
					thatCleanLifeNutritionPlans: z.array(map).nullish(),
				}),
			)
			.nullish(),
		name: text.nullish(),
		sessionSettings: z
			.looseObject({
				autoAddEnrollments: flag.nullish(),
				autoConfirmSessionEnrollments: flag.nullish(),
				sendConfirmations: flag.nullish(),
				sendReminders: flag.nullish(),
			})
			.nullish(),
		sku: text.nullish(),
		startDate: text.nullish(),
		started: flag.nullish(),
	}),
	'programs.listForClient': z.looseObject({
		count: count.nullish(),
		hasMore: flag.nullish(),
		items: z.array(courseEnrollmentReply),
	}),
	'programs.listEnrollments': z.looseObject({
		count: count.nullish(),
		hasMore: flag.nullish(),
		items: z.array(courseEnrollmentReply),
	}),
	'programs.enroll': z.null(),
	'programs.unenroll': z.null(),
	'programs.getEnrollment': z.looseObject({
		availableModules: count.nullish(),
		clientRecord: clientRecordReply.nullish(),
		completedModules: count.nullish(),
		dateArchived: text.nullish(),
		dateCreated: text.nullish(),
		dateEnrolled: text.nullish(),
		dateModified: text.nullish(),
		dispatchedNotificationModules: count.nullish(),
		id: text,
		modules: z.array(courseEnrollmentModuleReply).nullish(),
		paymentStatus: text.nullish(),
		startDate: text.nullish(),
	}),
	'protocols.list': z.looseObject({
		count: count.nullish(),
		hasMore: flag.nullish(),
		items: z.array(protocolReply),
	}),
	'protocols.get': z.looseObject({
		artifacts: z.array(mediaItemReply).nullish(),
		clientRecord: clientRecordReply.nullish(),
		consultant: stubConsultantReply.nullish(),
		content: richTextContentReply.nullish(),
		dateCreated: text.nullish(),
		dateModified: text.nullish(),
		disclaimer: disclaimerReply.nullish(),
		duration: map.nullish(),
		focus: text.nullish(),
		foodRecommendations: z.array(foodRecommendationReply).nullish(),
		fullscriptTreatmentPlan: fullscriptTreatmentPlanDescriptorReply.nullish(),
		fullscriptTreatmentPlanCreationFailed: flag.nullish(),
		hasFailedDispensaryRecommendations: flag.nullish(),
		id: text,
		isArchived: flag.nullish(),
		lifestyleRecommendations: z.array(lifestyleRecommendationReply).nullish(),
		name: text.nullish(),
		naturalDispensaryCart: naturalDispensaryCartDescriptorReply.nullish(),
		naturalDispensaryCartCreationFailed: flag.nullish(),
		publishStatus: text.nullish(),
		revision: count.nullish(),
		startDate: text.nullish(),
		supplementRecommendations: z.array(supplementRecommendationReply).nullish(),
		thatCleanLifeEmbedError: externalApiErrorReply.nullish(),
		thatCleanLifeEmbeds: z.array(thatCleanLifeNutritionEmbedReply).nullish(),
		thatCleanLifeNutritionPlans: z
			.array(thatCleanLifeNutritionPlanReply)
			.nullish(),
		wholescriptsRecommendation:
			wholescriptsRecommendationDescriptorReply.nullish(),
		wholescriptsRecommendationCreationFailed: flag.nullish(),
	}),
	'protocols.download': FileOutputSchema,
	'protocols.getAttachment': z.looseObject({
		contentType: text.nullish(),
		dateCreated: text.nullish(),
		dateModified: text.nullish(),
		fileSize: count.nullish(),
		id: text,
		name: text.nullish(),
	}),
	'protocols.downloadAttachment': FileOutputSchema,
	'reference.listProvinces': z.array(provinceReply),
	'reports.getInsuranceClaims': insuranceClaimsReportReply,
	'reports.getPaymentHistory': paymentHistoryReportReply,
	'reports.getStatement': transactionStatementReportReply,
	'reports.getSalesTax': salesTaxReportReply,
	'services.list': z.looseObject({
		count: count.nullish(),
		hasMore: flag.nullish(),
		items: z.array(professionalServiceReply),
	}),
	'packages.list': z.looseObject({
		count: count.nullish(),
		hasMore: flag.nullish(),
		items: z.array(clientPackageReply),
	}),
	'sessionNotes.list': z.looseObject({
		count: count.nullish(),
		hasMore: flag.nullish(),
		items: z.array(clientSessionNotesReply),
	}),
	'sessionNotes.get': z.looseObject({
		artifacts: z.array(mediaItemReply).nullish(),
		booking: clientSessionBaseReply.nullish(),
		clientRecord: clientRecordReply.nullish(),
		completionStatus: text.nullish(),
		consultant: stubConsultantReply.nullish(),
		content: z
			.array(z.looseObject({ id: text.nullish(), name: text.nullish() }))
			.nullish(),
		dateCreated: text.nullish(),
		dateModified: text.nullish(),
		datePrepared: text.nullish(),
		diagnosisCodes: z.array(healthInsuranceCodeReply).nullish(),
		diagnosisCodesPublishStatus: text.nullish(),
		hasCosignReminder: flag.nullish(),
		id: text,
		isArchived: flag.nullish(),
		isCosigned: flag.nullish(),
		labRequests: z.array(labRequestBaseReply).nullish(),
		name: text.nullish(),
		notes: text.nullish(),
		procedureCodes: z.array(professionalServiceProcedureCodeReply).nullish(),
		procedureCodesPublishStatus: text.nullish(),
		protocols: z.array(protocolReply).nullish(),
		publishStatus: text.nullish(),
		reminders: z.array(reminderReply).nullish(),
		revision: count.nullish(),
		sessionDate: text.nullish(),
		summary: text.nullish(),
	}),
	'sessionNotes.download': FileOutputSchema,
	'sessions.list': z.looseObject({
		count: count.nullish(),
		hasMore: flag.nullish(),
		items: z.array(clientSessionReply),
	}),
	'sessions.book': z.looseObject({
		actualDuration: count.nullish(),
		buffer: calendarEventBufferReply.nullish(),
		cancellable: flag.nullish(),
		cancelled: flag.nullish(),
		clientConfirmationStatus: text.nullish(),
		clientRecord: clientRecordReply.nullish(),
		confirmationStatus: text.nullish(),
		consultant: stubConsultantReply.nullish(),
		dateConfirmed: text.nullish(),
		dateCreated: text.nullish(),
		dateModified: text.nullish(),
		duration: count.nullish(),
		endDate: text.nullish(),
		fee: moneyReply.nullish(),
		hasRecording: flag.nullish(),
		id: text,
		insurancePoliciesChecked: z.array(healthInsurancePolicyReply).nullish(),
		internalNotesHistory: z.array(sessionBookingNotesReply).nullish(),
		isRecurring: flag.nullish(),
		isSubscription: flag.nullish(),
		location: officeLocationReply.nullish(),
		notes: text.nullish(),
		notesHistory: z.array(sessionBookingNotesReply).nullish(),
		paymentStatus: text.nullish(),
		service: professionalServiceReply.nullish(),
		serviceType: text.nullish(),
		sessionDate: text.nullish(),
		sessionNotes: clientSessionNotesReply.nullish(),
		timeZone: text.nullish(),
		upcoming: flag.nullish(),
	}),
	'sessions.get': z.looseObject({
		actualDuration: count.nullish(),
		buffer: calendarEventBufferReply.nullish(),
		cancellable: flag.nullish(),
		cancelled: flag.nullish(),
		clientConfirmationStatus: text.nullish(),
		clientRecord: clientRecordReply.nullish(),
		confirmationStatus: text.nullish(),
		consultant: stubConsultantReply.nullish(),
		dateConfirmed: text.nullish(),
		dateCreated: text.nullish(),
		dateModified: text.nullish(),
		duration: count.nullish(),
		endDate: text.nullish(),
		fee: moneyReply.nullish(),
		hasRecording: flag.nullish(),
		id: text,
		insurancePoliciesChecked: z.array(healthInsurancePolicyReply).nullish(),
		internalNotesHistory: z.array(sessionBookingNotesReply).nullish(),
		isRecurring: flag.nullish(),
		isSubscription: flag.nullish(),
		location: officeLocationReply.nullish(),
		notes: text.nullish(),
		notesHistory: z.array(sessionBookingNotesReply).nullish(),
		paymentStatus: text.nullish(),
		service: professionalServiceReply.nullish(),
		serviceType: text.nullish(),
		sessionDate: text.nullish(),
		sessionNotes: clientSessionNotesReply.nullish(),
		timeZone: text.nullish(),
		upcoming: flag.nullish(),
	}),
	'sessions.delete': z.null(),
	'sessions.cancel': z.null(),
	'sessions.reschedule': z.null(),
	'superbills.list': z.looseObject({
		count: count.nullish(),
		hasMore: flag.nullish(),
		items: z.array(superbillReply),
	}),
	'superbills.get': z.looseObject({
		adjustmentAmount: moneyReply.nullish(),
		adjustmentDescription: text.nullish(),
		amountDue: moneyReply.nullish(),
		amountPaid: moneyReply.nullish(),
		billingCountry: text.nullish(),
		clientInformation: superbillClientInformationReply.nullish(),
		clientRecord: clientRecordReply.nullish(),
		consultant: stubConsultantReply.nullish(),
		consultantInformation: superbillConsultantInformationReply.nullish(),
		currency: text.nullish(),
		dateCreated: text.nullish(),
		dateIssued: text.nullish(),
		dateModified: text.nullish(),
		diagnosisCodes: z.array(healthInsuranceCodeReply).nullish(),
		id: text,
		includeSignature: flag.nullish(),
		lineItems: z.array(consultantInvoiceLineItemReply).nullish(),
		notes: text.nullish(),
		sessionDetails: z.array(superbillSessionDetailsReply).nullish(),
		subTotal: moneyReply.nullish(),
		superbillNumber: text.nullish(),
		total: moneyReply.nullish(),
	}),
	'superbills.download': FileOutputSchema,
	'tags.list': z.looseObject({
		count: count.nullish(),
		hasMore: flag.nullish(),
		items: z.array(tagReply),
	}),
	'tags.create': z.looseObject({ id: text, name: text.nullish() }),
	'tags.get': z.looseObject({ id: text, name: text.nullish() }),
	'tags.delete': z.null(),
	'tasks.get': z.looseObject({
		allDay: flag.nullish(),
		attachments: z.array(mediaItemReply).nullish(),
		clientNotes: text.nullish(),
		clientRecord: clientRecordReply.nullish(),
		completed: flag.nullish(),
		consultant: stubConsultantReply.nullish(),
		consultantIds: z.array(text).nullish(),
		consultants: z.array(stubConsultantReply).nullish(),
		dateCompleted: text.nullish(),
		dateCreated: text.nullish(),
		dateModified: text.nullish(),
		dueDate: text.nullish(),
		duration: count.nullish(),
		id: text,
		isRecurring: flag.nullish(),
		isTeamShared: flag.nullish(),
		notes: text.nullish(),
		notificationOptions: reminderNotificationOptionsReply.nullish(),
		pastDue: flag.nullish(),
		priority: text.nullish(),
		reminderType: text.nullish(),
		timeZone: text.nullish(),
		title: text.nullish(),
	}),
	'tasks.list': z.looseObject({
		count: count.nullish(),
		hasMore: flag.nullish(),
		items: z.array(reminderReply),
	}),
	'consultants.list': z.looseObject({
		count: count.nullish(),
		hasMore: flag.nullish(),
		items: z.array(consultantReply),
	}),
	'reference.listTimeZones': z.array(timeZoneDescriptorReply),
	'webhooks.listDeliveries': z.looseObject({
		count: count.nullish(),
		hasMore: flag.nullish(),
		items: z.array(webhookDeliveryReply),
	}),
	'webhooks.list': z.looseObject({
		count: count.nullish(),
		hasMore: flag.nullish(),
		items: z.array(webhookSubscriptionReply),
	}),
	'webhooks.create': z.looseObject({
		apiVersion: text.nullish(),
		companyId: text.nullish(),
		dateCreated: text.nullish(),
		dateModified: text.nullish(),
		description: text.nullish(),
		endpointUrl: text.nullish(),
		events: z.array(text).nullish(),
		id: text,
		isActive: flag.nullish(),
		lastSuccessfulDeliveryAtUtc: text.nullish(),
		plaintextSigningSecret: text.nullish(),
		properties: z.record(z.string(), text).nullish(),
		status: text.nullish(),
	}),
	'webhooks.listEventTypes': z.array(webhookEventTypeCategoryReply),
	'webhooks.get': z.looseObject({
		apiVersion: text.nullish(),
		companyId: text.nullish(),
		dateCreated: text.nullish(),
		dateModified: text.nullish(),
		description: text.nullish(),
		endpointUrl: text.nullish(),
		events: z.array(text).nullish(),
		id: text,
		isActive: flag.nullish(),
		lastSuccessfulDeliveryAtUtc: text.nullish(),
		plaintextSigningSecret: text.nullish(),
		properties: z.record(z.string(), text).nullish(),
		status: text.nullish(),
	}),
	'webhooks.delete': z.null(),
};
