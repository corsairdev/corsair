import { z } from 'zod';

// Response shapes follow the provider's documented responses (BlitzAPI v2 reference), with its nulls kept.
// Objects are loose so a field the provider adds later still comes through.

const LinkedInPersonUrl = z
	.string()
	.trim()
	.min(1)
	.describe(
		"LinkedIn profile URL of the person, such as https://www.linkedin.com/in/jane-doe. Take it from a result's `linkedin_url`.",
	);

const LinkedInCompanyUrl = z
	.string()
	.trim()
	.min(1)
	.describe(
		"LinkedIn page URL of the company, such as https://www.linkedin.com/company/openai. Take it from a company's `linkedin_url` or an experience's `company_linkedin_url`.",
	);

const Location = z.looseObject({
	city: z.string().nullish(),
	state_code: z.string().nullish(),
	country_code: z.string().nullish(),
	continent: z.string().nullish(),
	postal_code: z.string().nullish(),
	street_address: z.string().nullish(),
});

const Experience = z.looseObject({
	company_name: z.string().nullish(),
	job_title: z.string().nullish(),
	company_linkedin_url: z.string().nullish(),
	company_domain: z.string().nullish(),
	job_description: z.string().nullish(),
	job_start_date: z.string().nullish(),
	job_end_date: z.string().nullish(),
	job_is_current: z.boolean().nullish(),
	job_duration_months: z.number().nullish(),
	job_location: z.looseObject({}).nullish(),
});

export const Person = z.looseObject({
	first_name: z.string().nullish(),
	last_name: z.string().nullish(),
	full_name: z.string().nullish(),
	headline: z.string().nullish(),
	about_me: z.string().nullish(),
	location: Location.nullish(),
	linkedin_url: z.string().nullish(),
	connections_count: z.number().nullish(),
	profile_picture_url: z.string().nullish(),
	experiences: z.array(Experience).nullish(),
	education: z.array(z.looseObject({})).nullish(),
	skills: z.array(z.string()).nullish(),
	certifications: z.array(z.looseObject({})).nullish(),
});
export type Person = z.infer<typeof Person>;

export const Company = z.looseObject({
	linkedin_url: z.string().nullish(),
	name: z.string().nullish(),
	about: z.string().nullish(),
	specialties: z.union([z.string(), z.array(z.string())]).nullish(),
	industry: z.string().nullish(),
	type: z.string().nullish(),
	size: z.string().nullish(),
	revenue_range: z.string().nullish(),
	employees_on_linkedin: z.number().nullish(),
	followers: z.number().nullish(),
	founded_year: z.number().nullish(),
	hq: z.looseObject({}).nullish(),
	domain: z.string().nullish(),
	website: z.string().nullish(),
});
export type Company = z.infer<typeof Company>;

/** What the call used: records found. Hub charges by `usage.records`, so a lookup that finds nothing is free. */
const Usage = z.object({ records: z.number().int().min(0) });

export const peopleEnrichInput = z.object({ linkedin_url: LinkedInPersonUrl });
export const peopleEnrichOutput = z.object({
	found: z.boolean(),
	person: Person.nullable(),
	usage: Usage,
});

export const peopleFindByEmailInput = z.object({
	email: z
		.string()
		.trim()
		.email()
		.describe(
			'Full email address, such as jane.doe@example.com. A partial address does not match.',
		),
});
export const peopleFindByEmailOutput = peopleEnrichOutput;

export const peopleFindWorkEmailInput = z.object({
	linkedin_url: LinkedInPersonUrl,
});
export const peopleFindWorkEmailOutput = z.object({
	found: z.boolean(),
	email: z.string().nullable(),
	all_emails: z.array(
		z.looseObject({
			email: z.string(),
			company_linkedin_url: z.string().nullish(),
			email_domain: z.string().nullish(),
		}),
	),
	usage: Usage,
});

export const companiesEnrichInput = z.object({
	linkedin_url: LinkedInCompanyUrl,
});
export const companiesEnrichOutput = z.object({
	found: z.boolean(),
	company: Company.nullable(),
	usage: Usage,
});

const JOB_LEVELS = [
	'C-Team',
	'Director',
	'Manager',
	'Other',
	'Staff',
	'VP',
] as const;

export const companiesListEmployeesInput = z.object({
	company_linkedin_url: LinkedInCompanyUrl,
	job_level: z
		.array(z.enum(JOB_LEVELS))
		.max(6)
		.optional()
		.describe('Job levels to keep, any of them.'),
	job_function: z
		.array(z.string().min(1))
		.max(50)
		.optional()
		.describe(
			'Job functions to keep, such as Engineering or Sales & Business Development.',
		),
	country_code: z
		.array(z.string().length(2))
		.max(50)
		.optional()
		.describe(
			'Two-letter ISO country codes of where the employees live, such as US.',
		),
	max_results: z
		.number()
		.int()
		.min(1)
		.max(50)
		.default(10)
		.describe('People per page, 1-50. Each one returned costs a record.'),
	page: z.number().int().min(1).default(1).describe('Page to read, from 1.'),
});
export const companiesListEmployeesOutput = z.object({
	page: z.number().int(),
	total_pages: z.number().int().nullable(),
	results: z.array(Person),
	usage: Usage,
});

export type CorsairPeopleEndpointInputs = {
	'people.enrich': z.input<typeof peopleEnrichInput>;
	'people.findByEmail': z.input<typeof peopleFindByEmailInput>;
	'people.findWorkEmail': z.input<typeof peopleFindWorkEmailInput>;
	'companies.enrich': z.input<typeof companiesEnrichInput>;
	'companies.listEmployees': z.input<typeof companiesListEmployeesInput>;
};

export type CorsairPeopleEndpointOutputs = {
	'people.enrich': z.infer<typeof peopleEnrichOutput>;
	'people.findByEmail': z.infer<typeof peopleFindByEmailOutput>;
	'people.findWorkEmail': z.infer<typeof peopleFindWorkEmailOutput>;
	'companies.enrich': z.infer<typeof companiesEnrichOutput>;
	'companies.listEmployees': z.infer<typeof companiesListEmployeesOutput>;
};

export const CorsairPeopleEndpointInputSchemas = {
	'people.enrich': peopleEnrichInput,
	'people.findByEmail': peopleFindByEmailInput,
	'people.findWorkEmail': peopleFindWorkEmailInput,
	'companies.enrich': companiesEnrichInput,
	'companies.listEmployees': companiesListEmployeesInput,
} as const;

export const CorsairPeopleEndpointOutputSchemas = {
	'people.enrich': peopleEnrichOutput,
	'people.findByEmail': peopleFindByEmailOutput,
	'people.findWorkEmail': peopleFindWorkEmailOutput,
	'companies.enrich': companiesEnrichOutput,
	'companies.listEmployees': companiesListEmployeesOutput,
} as const;
