import { z } from 'zod';

/** Countries this plugin offers. `UK` is accepted for `GB`. Each search reads one. */
export const ThejobsapiCountries = [
	'US',
	'CA',
	'GB',
	'UK',
	'AU',
	'DE',
] as const;

export const ThejobsapiEmploymentTypes = [
	'FULL_TIME',
	'PART_TIME',
	'CONTRACTOR',
	'TEMPORARY',
	'INTERN',
	'VOLUNTEER',
	'PER_DIEM',
] as const;

export const ThejobsapiWindows = [
	'1h',
	'24h',
	'7d',
	'14d',
	'30d',
	'90d',
	'6m',
] as const;

/**
 * Jobs asked for when `limit` is left out. The API's own default is 100;
 * every job returned counts against the plan, so the plugin asks for fewer
 * unless told otherwise.
 */
export const THEJOBSAPI_DEFAULT_LIMIT = 20;

const CountrySchema = z
	.enum(ThejobsapiCountries)
	.describe(
		'Country to read: US, CA, GB (or UK), AU or DE. Left out, the API reads the country that `province` or `region` belongs to when that is clear, or the one country of a single-country plan, or else the United States.',
	);

/** A list the API takes comma-separated. A comma inside an item would split it. */
const listOf = (item: z.ZodString, max: number) =>
	z
		.array(
			item.refine((value) => !value.includes(','), {
				message: 'must not contain a comma',
			}),
		)
		.min(1)
		.max(max);

export const JobsSearchInputSchema = z
	.object({
		country: CountrySchema.optional(),
		q: z
			.string()
			.min(1)
			.max(500)
			.optional()
			.describe(
				'Search the title, employer and description. All words must match unless joined with OR. Also "exact phrase", -exclude and prefix*.',
			),
		title: z
			.string()
			.min(1)
			.max(2000)
			.optional()
			.describe('Search the title only, with the same syntax as `q`.'),
		state: listOf(z.string().min(1), 100)
			.optional()
			.describe(
				'United States: state codes or names, for example ["NY","TX"].',
			),
		province: listOf(z.string().min(1), 100)
			.optional()
			.describe(
				'Canada: province or territory codes or names, for example ["ON","BC"].',
			),
		region: listOf(z.string().min(1), 100)
			.optional()
			.describe(
				'UK nations (ENG, SCT, WLS, NIR), Australian states and territories (NSW, VIC, ...) or German Länder (BY, NW, ... or names).',
			),
		city: z
			.string()
			.min(1)
			.optional()
			.describe(
				'A city in the chosen country, ideally with its region: "Toronto, ON", "Houston, TX". An unknown or ambiguous city is a 400.',
			),
		source: listOf(z.string().min(1), 100)
			.optional()
			.describe(
				'Source systems, for example ["workday","greenhouse"]. `stats.get` lists them.',
			),
		employment_type: z
			.array(z.enum(ThejobsapiEmploymentTypes))
			.min(1)
			.optional(),
		remote: z
			.boolean()
			.optional()
			.describe('true for remote jobs only, false to leave them out.'),
		has_salary: z
			.boolean()
			.optional()
			.describe(
				'true for jobs with a salary stated by the employer, false for jobs without.',
			),
		window: z
			.enum(ThejobsapiWindows)
			.optional()
			.describe('Only jobs first seen within this time.'),
		description: z
			.enum(['none', 'text', 'html', 'both'])
			.optional()
			.describe(
				'Adds `description_text` and/or `description_html` to each job. Default none.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe(
				`Jobs per page, 1 to 1000. Default ${THEJOBSAPI_DEFAULT_LIMIT}. Every job returned counts against the plan.`,
			),
		cursor: z
			.string()
			.min(1)
			.optional()
			.describe(
				'The `next_cursor` of the previous page. Keep the same filters while paging.',
			),
	})
	.strict();

export const JobsGetInputSchema = z
	.object({
		id: z
			.number()
			.int()
			.positive()
			.describe('Job id, as returned by `jobs.search`.'),
	})
	.strict();

export const StatsGetInputSchema = z
	.object({
		country: CountrySchema.optional().describe(
			'Country to count: US, CA, GB (or UK), AU or DE. Left out, the API reads the United States, or the one country of a single-country plan.',
		),
	})
	.strict();

// Everything below is the documented response of The Jobs API
// (https://thejobsapi.com/docs/jobs, /docs/job, /docs/stats). Only `id` is
// required on a job: the rest is optional and nullable, so a posting with a
// missing field, or a field the API adds later, does not fail a whole page.

export const JobLocationSchema = z
	.object({
		label: z.string().nullish(),
		city: z.string().nullish(),
		state: z.string().nullish().describe('United States.'),
		province: z.string().nullish().describe('Canada.'),
		region: z
			.string()
			.nullish()
			.describe('United Kingdom, Australia and Germany.'),
		country: z.string().nullish(),
		postal_code: z.string().nullish(),
		latitude: z.number().nullish(),
		longitude: z.number().nullish(),
		precision: z
			.string()
			.nullish()
			.describe('How exact the coordinates are, for example "city".'),
	})
	.passthrough();

export const JobSalarySchema = z
	.object({
		min: z.number().nullish(),
		max: z.number().nullish(),
		currency: z.string().nullish().describe('ISO 4217 code, for example CAD.'),
		period: z
			.string()
			.nullish()
			.describe(
				'HOUR, DAY, WEEK, MONTH or YEAR. The figures are per this period.',
			),
		source: z.string().nullish(),
	})
	.passthrough();

export const JobSchema = z
	.object({
		id: z.number().int(),
		title: z.string().nullish(),
		organization: z.string().nullish().describe('The employer.'),
		url: z.string().nullish().describe('The original posting.'),
		apply_url: z
			.string()
			.nullish()
			.describe('Set when the employer publishes a separate application link.'),
		source: z
			.string()
			.nullish()
			.describe('Source system, for example "greenhouse".'),
		source_type: z.string().nullish(),
		board: z.string().nullish(),
		status: z.string().nullish().describe('"active" or "expired".'),
		posted_at: z
			.string()
			.nullish()
			.describe("The employer's date, when published."),
		first_seen_at: z
			.string()
			.nullish()
			.describe('When the API first collected the job.'),
		updated_at: z.string().nullish(),
		expired_at: z.string().nullish(),
		valid_through: z.string().nullish(),
		locations: z.array(JobLocationSchema).nullish(),
		remote: z.boolean().nullish(),
		work_arrangement: z.string().nullish(),
		employment_types: z.array(z.string()).nullish(),
		salary: JobSalarySchema.nullish().describe(
			"The employer's own figure, and the one to quote. Present only when the employer stated it. Never estimated.",
		),
		derived: z
			.object({})
			.passthrough()
			.nullish()
			.describe(
				"Values The Jobs API worked out from the posting with fixed rules, such as skills, benefits, education and pay. They are not the employer's own statement: for pay, use `salary`.",
			),
		description_text: z.string().nullish(),
		description_html: z.string().nullish(),
	})
	.passthrough();

export const JobsSearchResponseSchema = z
	.object({
		jobs: z.array(JobSchema),
		next_cursor: z
			.string()
			.nullable()
			.describe(
				'Pass back as `cursor` for the next page. null when there are no more results. A page can be short or empty while this is still set.',
			),
	})
	.passthrough();

export const JobsGetResponseSchema = JobSchema.extend({
	ai: z
		.object({})
		.passthrough()
		.nullish()
		.describe(
			"Values an AI model read from the posting, such as a summary, seniority, requirements and pay. They can be wrong or differ from the employer's own: for pay, use `salary`.",
		),
	source_fields: z
		.object({})
		.passthrough()
		.nullish()
		.describe(
			'Extra fields the employer published, with their source path. null when the source format is not supported yet.',
		),
	text_status: z
		.string()
		.nullish()
		.describe(
			'"temporarily_unavailable" when the archived text could not be read for this call.',
		),
}).passthrough();

const CountRowSchema = z
	.object({ active_jobs: z.number().nullish() })
	.passthrough();

export const StatsGetResponseSchema = z
	.object({
		country: z.string().nullish(),
		generated_at: z
			.string()
			.nullish()
			.describe('When the figures were computed.'),
		by_source: z
			.array(
				CountRowSchema.extend({ source: z.string().nullish() }).passthrough(),
			)
			.nullish(),
		by_state: z
			.array(
				CountRowSchema.extend({ state: z.string().nullish() }).passthrough(),
			)
			.nullish()
			.describe('United States.'),
		by_province: z
			.array(
				CountRowSchema.extend({ province: z.string().nullish() }).passthrough(),
			)
			.nullish()
			.describe('Canada.'),
		by_region: z
			.array(
				CountRowSchema.extend({ region: z.string().nullish() }).passthrough(),
			)
			.nullish()
			.describe('United Kingdom, Australia and Germany.'),
		boards: z
			.array(
				z
					.object({
						system: z.string().nullish(),
						boards: z.number().nullish(),
						active: z.number().nullish(),
						with_country_jobs: z.number().nullish(),
						failing: z.number().nullish(),
					})
					.passthrough(),
			)
			.nullish(),
	})
	.passthrough();

export type JobsSearchInput = z.infer<typeof JobsSearchInputSchema>;
export type JobsGetInput = z.infer<typeof JobsGetInputSchema>;
export type StatsGetInput = z.infer<typeof StatsGetInputSchema>;
export type Job = z.infer<typeof JobSchema>;
export type JobsSearchResponse = z.infer<typeof JobsSearchResponseSchema>;
export type JobsGetResponse = z.infer<typeof JobsGetResponseSchema>;
export type StatsGetResponse = z.infer<typeof StatsGetResponseSchema>;

export const ThejobsapiEndpointInputSchemas = {
	jobsSearch: JobsSearchInputSchema,
	jobsGet: JobsGetInputSchema,
	statsGet: StatsGetInputSchema,
} as const;

export const ThejobsapiEndpointOutputSchemas = {
	jobsSearch: JobsSearchResponseSchema,
	jobsGet: JobsGetResponseSchema,
	statsGet: StatsGetResponseSchema,
} as const;

export type ThejobsapiEndpointInputs = {
	jobsSearch: JobsSearchInput;
	jobsGet: JobsGetInput;
	statsGet: StatsGetInput;
};

export type ThejobsapiEndpointOutputs = {
	jobsSearch: JobsSearchResponse;
	jobsGet: JobsGetResponse;
	statsGet: StatsGetResponse;
};
