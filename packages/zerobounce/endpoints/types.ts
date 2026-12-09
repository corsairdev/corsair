import { FileInputSchema, FileOutputSchema } from 'corsair/http';
import { z } from 'zod';

// Inputs use ZeroBounce's own parameter names. Outputs are `.loose()` with
// their documented fields nullish, so a field ZeroBounce adds or drops cannot
// fail a call that has already spent credits.
// Reference: https://www.zerobounce.net/docs/ and the official OpenAPI file
// (github.com/zerobounce/openapi, "ZeroBounce API 2.0.0").

/** The statuses ZeroBounce assigns. It may add another, so outputs keep a string. */
export const ZEROBOUNCE_STATUSES = [
	'valid',
	'invalid',
	'catch-all',
	'unknown',
	'spamtrap',
	'abuse',
	'do_not_mail',
] as const;

const email = (what: string) => z.string().min(3).max(320).describe(what);

const ymd = (what: string) =>
	z
		.string()
		.regex(/^\d{4}-\d{2}-\d{2}$/, 'Use YYYY-MM-DD')
		.describe(what);

const fileId = z
	.string()
	.min(1)
	.describe('The `file_id` ZeroBounce returned when the file was sent.');

const column = (what: string) =>
	z.number().int().min(1).describe(`${what} Columns are numbered from 1.`);

const includeContent = z
	.boolean()
	.optional()
	.describe(
		'Set to false to get only the size and type of the results file, without its content.',
	);

// ZeroBounce sends some numbers and booleans as strings (`"true"`, `"3431"`),
// and the docs disagree with the live API on others, so these accept both.
const looseString = z.union([z.string(), z.number(), z.boolean()]).nullish();
const looseNumber = z.union([z.number(), z.string()]).nullish();

// ── account ───────────────────────────────────────────────────────────────

const GetCreditsInputSchema = z.object({});

const GetCreditsResponseSchema = z
	.object({
		Credits: z
			.union([z.number(), z.string()])
			.describe(
				'Credits left. The live API sends a string holding an integer; the docs show a number.',
			),
	})
	.loose();

const GetUsageInputSchema = z.object({
	start_date: ymd('First day of the period, as YYYY-MM-DD.'),
	end_date: ymd('Last day of the period, as YYYY-MM-DD.'),
});

const GetUsageResponseSchema = z
	.object({
		total: z.number().nullish().describe('Validations in the period.'),
		status_valid: z.number().nullish(),
		status_invalid: z.number().nullish(),
		status_catch_all: z.number().nullish(),
		status_do_not_mail: z.number().nullish(),
		status_spamtrap: z.number().nullish(),
		status_unknown: z.number().nullish(),
		start_date: z
			.string()
			.nullish()
			.describe('Start of the period, as ZeroBounce writes it (M/D/YYYY).'),
		end_date: z.string().nullish(),
	})
	// Every sub_status gets its own `sub_status_<name>` count, and ZeroBounce
	// adds more as it adds sub-statuses.
	// unknown: ZeroBounce adds fields over time; extra fields pass through untyped.
	.catchall(z.unknown());

// ── validation ────────────────────────────────────────────────────────────

const ValidateInputSchema = z.object({
	email: email(
		'The address to validate. Sandbox addresses such as `valid@example.com` or `invalid@example.com` return fixed results and spend no credits.',
	),
	ip_address: z
		.string()
		.optional()
		.describe(
			'The IP address the address signed up from. Fills the geo fields (city, region, zipcode, country).',
		),
	timeout: z
		.number()
		.int()
		.min(3)
		.max(60)
		.optional()
		.describe(
			'Seconds ZeroBounce may spend before answering `unknown`. 3 to 60; ZeroBounce defaults to 30.',
		),
	activity_data: z
		.boolean()
		.optional()
		.describe('Adds `active_in_days` and `active_first_seen`.'),
	verify_plus: z
		.boolean()
		.optional()
		.describe(
			'Use the Verify+ method for this call, overriding the account setting.',
		),
	domain_info: z
		.boolean()
		.optional()
		.describe(
			'Adds `domain_website_exists`, `domain_registrant_company_name` and `domain_detected_services`.',
		),
	await: z
		.boolean()
		.optional()
		.describe(
			'With `domain_info`, wait for the domain checks to finish (up to about 30 seconds more). No effect without `domain_info`.',
		),
});

const ValidationResultSchema = z
	.object({
		address: z.string().nullish().describe('The address that was checked.'),
		status: z
			.union([z.enum(ZEROBOUNCE_STATUSES), z.string()])
			.describe(
				'`valid`, `invalid`, `catch-all`, `unknown`, `spamtrap`, `abuse` or `do_not_mail`.',
			),
		sub_status: z
			.string()
			.nullish()
			.describe(
				'Why, such as `mailbox_not_found`, `disposable`, `role_based` or `greylisted`. Empty for a plain valid address.',
			),
		account: z.string().nullish(),
		domain: z.string().nullish(),
		did_you_mean: z
			.string()
			.nullish()
			.describe('A suggested fix for a typo in the domain.'),
		domain_age_days: looseString,
		active_in_days: looseString.describe(
			'With `activity_data`: 30, 60, 90, 180, 365 or 365+.',
		),
		active_first_seen: z.string().nullish(),
		free_email: z.boolean().nullish(),
		mx_found: looseString.describe('"true" or "false", sent as a string.'),
		mx_record: z.string().nullish(),
		smtp_provider: z.string().nullish(),
		catchall_domain: z.boolean().nullish(),
		firstname: z.string().nullish(),
		lastname: z.string().nullish(),
		gender: z.string().nullish(),
		city: z.string().nullish(),
		region: z.string().nullish(),
		zipcode: z.string().nullish(),
		country: z.string().nullish(),
		processed_at: z
			.string()
			.nullish()
			.describe('UTC, as `YYYY-MM-DD HH:MM:SS.fff`.'),
		domain_website_exists: looseString,
		domain_registrant_company_name: z.string().nullish(),
		// unknown: ZeroBounce documents no shape for detected services.
		domain_detected_services: z.unknown().optional(),
	})
	.loose();

const ValidateBatchInputSchema = z.object({
	email_batch: z
		.array(
			z.object({
				email_address: email('The address to validate.'),
				ip_address: z
					.string()
					.nullish()
					.describe('The IP address it signed up from, if known.'),
			}),
		)
		.min(1)
		// The batch page and the OpenAPI file say 200, ZeroBounce's rate-limit
		// page says 100 per request; 100 is accepted by both.
		.max(100)
		.describe('Up to 100 addresses.'),
	timeout: z
		.number()
		.int()
		.min(10)
		.max(120)
		.optional()
		.describe(
			'Seconds for the whole batch, 10 to 120. Sent as a string, which is the form ZeroBounce accepts.',
		),
	activity_data: z.boolean().optional(),
	verify_plus: z.boolean().optional(),
});

const ValidateBatchResponseSchema = z
	.object({
		email_batch: z.array(ValidationResultSchema),
		errors: z
			.array(
				z
					.object({
						error: z.string().nullish(),
						email_address: z.string().nullish(),
					})
					.loose(),
			)
			.nullish()
			.describe('Addresses ZeroBounce could not check, with the reason.'),
	})
	.loose();

// ── scoring, activity ─────────────────────────────────────────────────────

const ScoreInputSchema = z.object({
	email: email('The address to score.'),
});

const ScoreResponseSchema = z
	.object({
		email: z.string().nullish(),
		score: looseNumber.describe(
			'ZeroBounce’s AI quality score for the address; higher is better.',
		),
	})
	.loose();

const ActivityInputSchema = z.object({
	email: email('The address to look up.'),
});

const ActivityResponseSchema = z
	.object({
		found: z.boolean().describe('Whether ZeroBounce has activity data for it.'),
		active_in_days: looseString.describe(
			'Last seen active within 30, 60, 90, 180, 365 or 365+ days.',
		),
		active_first_seen: z.string().nullish(),
	})
	.loose();

// ── email finder, domain search ───────────────────────────────────────────

const domainOrCompany = {
	domain: z
		.string()
		.min(1)
		.optional()
		.describe('The email domain, such as `example.com`.'),
	company_name: z
		.string()
		.min(1)
		.optional()
		.describe('The company name, when you do not know its domain.'),
};

const needsDomainOrCompany = (value: {
	domain?: string;
	company_name?: string;
}) => Boolean(value.domain || value.company_name);

const FindEmailInputSchema = z
	.object({
		...domainOrCompany,
		first_name: z.string().min(1).describe('The person’s first name.'),
		middle_name: z.string().min(1).optional(),
		last_name: z.string().min(1).optional(),
	})
	.refine(needsDomainOrCompany, {
		message: 'Give `domain` or `company_name`.',
	});

const FindEmailResponseSchema = z
	.object({
		email: z.string().nullish().describe('The address found, if any.'),
		email_confidence: z
			.string()
			.nullish()
			.describe('`high`, `medium` or `low`.'),
		domain: z.string().nullish(),
		company_name: z.string().nullish(),
		did_you_mean: z.string().nullish(),
		failure_reason: z
			.string()
			.nullish()
			.describe(
				'Set when nothing was found, such as `NO_DATA_FOR_THIS_DOMAIN` or `FREE_DOMAIN_ERROR`. No credits are spent then.',
			),
	})
	.loose();

const SearchDomainInputSchema = z
	.object(domainOrCompany)
	.refine(needsDomainOrCompany, {
		message: 'Give `domain` or `company_name`.',
	});

const FormatSchema = z
	.object({
		format: z.string().nullish(),
		confidence: z.string().nullish(),
	})
	.loose();

const SearchDomainResponseSchema = z
	.object({
		domain: z.string().nullish(),
		company_name: z.string().nullish(),
		format: z
			.string()
			.nullish()
			.describe('The most likely address format, such as `first.last`.'),
		confidence: z
			.string()
			.nullish()
			.describe('`high`, `medium`, `low`, `unknown` or `undetermined`.'),
		did_you_mean: z.string().nullish(),
		failure_reason: z.string().nullish(),
		other_domain_formats: z
			.array(FormatSchema)
			.nullish()
			.describe('Other formats seen at the domain, with their confidence.'),
	})
	.loose();

// ── filters ───────────────────────────────────────────────────────────────

const FILTER_RULES = ['allow', 'block'] as const;
const FILTER_TARGETS = ['email', 'domain', 'mx', 'tld'] as const;

const ListFiltersInputSchema = z.object({});

const FilterSchema = z
	.object({
		rule: z.union([z.enum(FILTER_RULES), z.string()]),
		target: z.union([z.enum(FILTER_TARGETS), z.string()]),
		value: z.string(),
	})
	.loose();

const ListFiltersResponseSchema = z.array(FilterSchema);

const FilterInputSchema = z.object({
	rule: z
		.enum(FILTER_RULES)
		.describe(
			'`allow` makes matches validate as valid/allowed; `block` as do_not_mail/blocked.',
		),
	target: z
		.enum(FILTER_TARGETS)
		.describe('What the value matches: an `email`, `domain`, `mx` or `tld`.'),
	value: z
		.string()
		.min(1)
		.describe(
			'The address, domain, MX host (may start with `*`) or TLD such as `.com`.',
		),
});

const FilterChangeResponseSchema = z
	.object({
		success: z
			.boolean()
			.describe(
				'False when nothing changed: the rule already existed, or there was no rule to delete.',
			),
		message: z
			.string()
			.describe(
				'ZeroBounce’s answer, such as "Filter successfully added" or "Filter already exists".',
			),
	})
	.loose();

// ── bulk files ────────────────────────────────────────────────────────────

const csvFile = FileInputSchema.describe(
	'The CSV or TXT file of rows to process: a public URL, or {base64, filename} for a small one.',
);

const SendValidationFileInputSchema = z.object({
	file: csvFile,
	email_address_column: column('The column holding the addresses.'),
	first_name_column: column('The first-name column.').optional(),
	last_name_column: column('The last-name column.').optional(),
	gender_column: column('The gender column.').optional(),
	ip_address_column: column('The sign-up IP column.').optional(),
	has_header_row: z
		.boolean()
		.optional()
		.describe('Whether the first row holds column names.'),
	remove_duplicate: z
		.boolean()
		.optional()
		.describe(
			'Drop duplicate addresses (ZeroBounce’s default). If more than half the rows are duplicates, ZeroBounce refuses the file.',
		),
	allow_phase_2: z
		.boolean()
		.optional()
		.describe(
			'With Verify+ on and more than 5 catch-all results, run a second pass on the catch-alls.',
		),
});

const SendScoringFileInputSchema = z.object({
	file: csvFile,
	email_address_column: column('The column holding the addresses.'),
	has_header_row: z
		.boolean()
		.describe('Whether the first row holds column names. Required here.'),
	remove_duplicate: z.boolean().optional(),
});

const SendEmailFinderFileInputSchema = z
	.object({
		file: csvFile,
		domain_column: column('The column holding each person’s domain.'),
		first_name_column: column('The first-name column.').optional(),
		last_name_column: column('The last-name column.').optional(),
		middle_name_column: column('The middle-name column.').optional(),
		full_name_column: column('The full-name column.').optional(),
		has_header_row: z.boolean().optional(),
	})
	.refine((value) => value.first_name_column || value.full_name_column, {
		message: 'Give `first_name_column` or `full_name_column`.',
	});

const SendDomainSearchFileInputSchema = z.object({
	file: csvFile,
	domain_column: column('The column holding the domains.'),
	has_header_row: z.boolean().optional(),
});

const FileAcceptedSchema = z
	.object({
		success: z.union([z.boolean(), z.string()]).nullish(),
		// unknown: the message is a string or a list of strings depending on the call.
		message: z.unknown().optional(),
		file_name: z.string().nullish(),
		file_id: z
			.string()
			.describe('Pass this to the status, download and delete operations.'),
	})
	.loose();

const FileIdInputSchema = z.object({ file_id: fileId });

const FileStatusSchema = z
	.object({
		success: z.union([z.boolean(), z.string()]).nullish(),
		file_id: z.string().nullish(),
		file_name: z.string().nullish(),
		upload_date: z.string().nullish(),
		file_status: z
			.string()
			.nullish()
			.describe('Such as `Queued`, `Processing`, `Greylisted` or `Complete`.'),
		file_phase_2_status: z.string().nullish(),
		complete_percentage: looseString.describe('Such as "100%".'),
		error_reason: z.string().nullish(),
		return_url: z.string().nullish(),
	})
	.loose();

const DownloadValidationFileInputSchema = z.object({
	file_id: fileId,
	activity_data: z
		.boolean()
		.optional()
		.describe('Add the activity-data columns.'),
	download_type: z
		.enum(['phase_1', 'phase_2', 'combined'])
		.optional()
		.describe(
			'Which results to get when a second (catch-all) pass ran. `phase_2` and `combined` only once that pass is Complete.',
		),
	includeContent,
});

const DownloadFileInputSchema = z.object({
	file_id: fileId,
	includeContent,
});

const FileDeletedSchema = z
	.object({
		success: z.union([z.boolean(), z.string()]).nullish(),
		// unknown: the message is a string or a list of strings depending on the call.
		message: z.unknown().optional(),
		file_name: z.string().nullish(),
		file_id: z.string().nullish(),
	})
	.loose();

// ── list evaluator ────────────────────────────────────────────────────────

const EvaluateListInputSchema = z.object({
	file: csvFile.describe(
		'The CSV or TXT list to sample: at least 100 addresses.',
	),
	email_address_column: column('The column holding the addresses.'),
});

const EvaluationSchema = z
	.object({
		file_id: z.string(),
		status: z.string().nullish().describe('`processing` or `finished`.'),
		progress: looseNumber,
		invalid_percentage: looseNumber,
		catch_all_percentage: looseNumber,
		activity_data_percentage: looseNumber,
		abuse: z.boolean().nullish(),
		do_not_mail: z.boolean().nullish(),
		spam_trap: z.boolean().nullish(),
		total_risky_percentage: looseNumber,
		error_message: z.string().nullish(),
	})
	.loose();

// ── inbox placement tests ─────────────────────────────────────────────────

const CreateInboxTestInputSchema = z
	.object({
		name: z
			.string()
			.min(1)
			.max(64)
			.regex(
				/^[A-Za-z0-9 \-/\\,.&'()]+$/,
				"Letters, digits, spaces and - / \\ , . & ' ( ) only",
			)
			.describe('A name unique among your tests.'),
		testType: z
			.union([z.literal(1), z.literal(2), z.literal(3)])
			.optional()
			.describe(
				'`1` Email (needs `senderEmail`), `2` Unique ID (put the identifier in the message), `3` Auto Alias (default).',
			),
		senderEmail: z
			.string()
			.optional()
			.describe('For test type 1: the From address you will send with.'),
		providerIds: z
			.array(z.number().int())
			.optional()
			.describe('Use every active seed of these providers.'),
		seedIds: z.array(z.number().int()).optional(),
		providers: z
			.array(
				z.object({
					id: z.number().int(),
					maxSeeds: z.number().int().min(1).optional(),
				}),
			)
			.optional(),
	})
	.refine((value) => value.testType !== 1 || Boolean(value.senderEmail), {
		message: 'Test type 1 needs `senderEmail`.',
	});

const InboxTestCreatedSchema = z
	.object({
		id: z.union([z.string(), z.number()]),
		identifier: z.string().nullish(),
		testType: z.union([z.string(), z.number()]).nullish(),
		emailAddressList: z
			.array(z.string())
			.nullish()
			.describe('The seed addresses to send your message to.'),
	})
	.loose();

const InboxTestSchema = z
	.object({
		id: z.union([z.string(), z.number()]),
		testName: z.string().nullish(),
		testType: z.union([z.string(), z.number()]).nullish(),
		identifier: z.string().nullish(),
		status: z.string().nullish().describe('`running` or `finished`.'),
		inboxCount: z.number().nullish(),
		spamCount: z.number().nullish(),
		otherCount: z.number().nullish(),
		notDeliveredCount: z.number().nullish(),
		pendingCount: z.number().nullish(),
		// unknown: ZeroBounce documents no fixed shape for the percentages.
		percentages: z.unknown().optional(),
		counts: z.unknown().optional(),
		results: z.unknown().optional(),
		seeds: z.array(z.unknown()).nullish(),
	})
	.loose();

const InboxTestIdInputSchema = z.object({
	id: z.string().min(1).describe('The test `id` from the create answer.'),
});

const ListInboxTestsInputSchema = z.object({
	status: z.enum(['running', 'finished']).optional(),
	createdAfter: z
		.string()
		.optional()
		.describe('ISO 8601 date or date-time, such as `2026-11-01`.'),
	createdBefore: z.string().optional(),
	page: z.number().int().min(1).optional().describe('Defaults to 1.'),
	page_size: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe('Defaults to 25.'),
});

const InboxTestPageSchema = z
	.object({
		count: z.number().nullish(),
		next: z.string().nullish().describe('URL of the next page, if any.'),
		previous: z.string().nullish(),
		results: z.array(InboxTestSchema),
	})
	.loose();

const InboxTestDeletedSchema = z
	.object({
		id: z.union([z.string(), z.number()]).nullish(),
		status: z.string().nullish(),
	})
	.loose();

const EmptyInputSchema = z.object({});

const ProviderSchema = z
	.object({
		id: z.number(),
		name: z.string().nullish(),
		displayName: z.string().nullish(),
		location: z.string().nullish(),
		spamEngine: z.string().nullish(),
		seedCount: z.number().nullish(),
		seedIds: z.array(z.number()).nullish(),
	})
	.loose();

const ProviderGroupSchema = z
	.object({
		total: z.number().nullish(),
		items: z.array(ProviderSchema).nullish(),
	})
	.loose();

const InboxProvidersSchema = z
	.object({
		emailProviders: ProviderGroupSchema.nullish(),
		gatewayProviders: ProviderGroupSchema.nullish(),
	})
	.loose();

const InboxTestTypesSchema = z
	.object({
		testTypes: z.array(
			z
				.object({
					id: z.number(),
					key: z.string().nullish(),
					name: z.string().nullish(),
					default: z.boolean().nullish(),
					createFields: z.array(z.string()).nullish(),
					identifier: z.string().nullish(),
					howToSend: z.string().nullish(),
				})
				.loose(),
		),
	})
	.loose();

// ── registry ──────────────────────────────────────────────────────────────

export const ZeroBounceEndpointInputSchemas = {
	getCredits: GetCreditsInputSchema,
	getUsage: GetUsageInputSchema,
	validate: ValidateInputSchema,
	validateBatch: ValidateBatchInputSchema,
	score: ScoreInputSchema,
	getActivity: ActivityInputSchema,
	findEmail: FindEmailInputSchema,
	searchDomain: SearchDomainInputSchema,
	listFilters: ListFiltersInputSchema,
	addFilter: FilterInputSchema,
	deleteFilter: FilterInputSchema,
	sendValidationFile: SendValidationFileInputSchema,
	getValidationFileStatus: FileIdInputSchema,
	downloadValidationFile: DownloadValidationFileInputSchema,
	deleteValidationFile: FileIdInputSchema,
	sendScoringFile: SendScoringFileInputSchema,
	getScoringFileStatus: FileIdInputSchema,
	downloadScoringFile: DownloadFileInputSchema,
	deleteScoringFile: FileIdInputSchema,
	sendEmailFinderFile: SendEmailFinderFileInputSchema,
	getEmailFinderFileStatus: FileIdInputSchema,
	downloadEmailFinderFile: DownloadFileInputSchema,
	deleteEmailFinderFile: FileIdInputSchema,
	sendDomainSearchFile: SendDomainSearchFileInputSchema,
	getDomainSearchFileStatus: FileIdInputSchema,
	downloadDomainSearchFile: DownloadFileInputSchema,
	deleteDomainSearchFile: FileIdInputSchema,
	evaluateList: EvaluateListInputSchema,
	getListEvaluation: FileIdInputSchema,
	sendEvaluatedList: FileIdInputSchema,
	createInboxTest: CreateInboxTestInputSchema,
	getInboxTest: InboxTestIdInputSchema,
	listInboxTests: ListInboxTestsInputSchema,
	deleteInboxTest: InboxTestIdInputSchema,
	listInboxProviders: EmptyInputSchema,
	listInboxTestTypes: EmptyInputSchema,
} as const;

export const ZeroBounceEndpointOutputSchemas = {
	getCredits: GetCreditsResponseSchema,
	getUsage: GetUsageResponseSchema,
	validate: ValidationResultSchema,
	validateBatch: ValidateBatchResponseSchema,
	score: ScoreResponseSchema,
	getActivity: ActivityResponseSchema,
	findEmail: FindEmailResponseSchema,
	searchDomain: SearchDomainResponseSchema,
	listFilters: ListFiltersResponseSchema,
	addFilter: FilterChangeResponseSchema,
	deleteFilter: FilterChangeResponseSchema,
	sendValidationFile: FileAcceptedSchema,
	getValidationFileStatus: FileStatusSchema,
	downloadValidationFile: FileOutputSchema,
	deleteValidationFile: FileDeletedSchema,
	sendScoringFile: FileAcceptedSchema,
	getScoringFileStatus: FileStatusSchema,
	downloadScoringFile: FileOutputSchema,
	deleteScoringFile: FileDeletedSchema,
	sendEmailFinderFile: FileAcceptedSchema,
	getEmailFinderFileStatus: FileStatusSchema,
	downloadEmailFinderFile: FileOutputSchema,
	deleteEmailFinderFile: FileDeletedSchema,
	sendDomainSearchFile: FileAcceptedSchema,
	getDomainSearchFileStatus: FileStatusSchema,
	downloadDomainSearchFile: FileOutputSchema,
	deleteDomainSearchFile: FileDeletedSchema,
	evaluateList: EvaluationSchema,
	getListEvaluation: EvaluationSchema,
	sendEvaluatedList: FileAcceptedSchema,
	createInboxTest: InboxTestCreatedSchema,
	getInboxTest: InboxTestSchema,
	listInboxTests: InboxTestPageSchema,
	deleteInboxTest: InboxTestDeletedSchema,
	listInboxProviders: InboxProvidersSchema,
	listInboxTestTypes: InboxTestTypesSchema,
} as const;

type Inputs = typeof ZeroBounceEndpointInputSchemas;
type Outputs = typeof ZeroBounceEndpointOutputSchemas;

export type ZeroBounceEndpointInputs = {
	[K in keyof Inputs]: z.input<Inputs[K]>;
};

export type ZeroBounceEndpointOutputs = {
	[K in keyof Outputs]: z.output<Outputs[K]>;
};

export type ValidateInput = ZeroBounceEndpointInputs['validate'];
export type ValidationResult = ZeroBounceEndpointOutputs['validate'];
export type ValidateBatchInput = ZeroBounceEndpointInputs['validateBatch'];
export type ValidateBatchResponse = ZeroBounceEndpointOutputs['validateBatch'];
