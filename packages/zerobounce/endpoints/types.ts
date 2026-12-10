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

// ── inbox test webhook ────────────────────────────────────────────────────

const InboxWebhookSchema = z
	.object({
		webhookUrl: z
			.string()
			.nullish()
			.describe(
				'The URL finished tests are posted to; empty when none is set.',
			),
	})
	.loose();

const SetInboxWebhookInputSchema = z.object({
	webhookUrl: z
		.url()
		.describe(
			'The URL ZeroBounce posts each finished test to (unsigned JSON, one URL per API key). It can be replaced but not cleared through the API.',
		),
});

const InboxWebhookSavedSchema = z
	.object({
		saved: z.boolean(),
		webhookUrl: z.string().nullish(),
	})
	.loose();

// ── S3 and SFTP jobs ──────────────────────────────────────────────────────

const ListS3FilesInputSchema = z.object({
	bucket: z
		.string()
		.min(1)
		.optional()
		.describe('Bucket to list. Defaults to the one saved in ZeroBounce.'),
	search: z.string().min(1).optional().describe('Only names containing this.'),
});

const S3FileSchema = z
	.object({
		Name: z.string().describe('Full path, as the S3 jobs take it.'),
		Size: looseNumber.describe('Bytes.'),
		LastModified: z.string().nullish(),
	})
	.loose();

const ListS3FilesResponseSchema = z
	.object({
		success: looseString,
		files: z.array(S3FileSchema),
	})
	.loose();

const remoteJob = (where: string) =>
	z.object({
		file_name: z.string().min(1).describe(where),
		has_header_row: z.boolean().describe('Whether the first row is a header.'),
		remove_duplicates: z
			.boolean()
			.optional()
			.describe(
				'Drop repeated rows before processing. ZeroBounce defaults to true.',
			),
		return_url: z
			.url()
			.describe(
				'URL ZeroBounce calls (unsigned) when the job finishes. Required by ZeroBounce.',
			),
	});

const S3JobInputSchema = remoteJob(
	'Full path of the file in the bucket, as s3Files.list gives it.',
);
const SftpJobInputSchema = remoteJob(
	'File name only; the folder comes from the SFTP settings saved in ZeroBounce.',
);

const RemoteJobResponseSchema = z
	.object({
		success: looseString,
		message: z.string().nullish(),
		file_id: z.string().nullish(),
	})
	.loose();

const ExportS3InputSchema = z.object({
	file_id: fileId,
	export_bucket: z
		.string()
		.min(1)
		.optional()
		.describe('Bucket to write the results to. Defaults to the saved one.'),
});

const ExportSftpInputSchema = z.object({
	file_id: fileId,
	export_path: z
		.string()
		.min(1)
		.optional()
		.describe('Folder to write the results to, replacing the saved one.'),
});

// ── warmup (ZeroBounce ONE) ───────────────────────────────────────────────

const engagementRuleId = z
	.number()
	.int()
	.min(0)
	.max(4)
	.describe('0 Default, 1 Slow Pace, 2 Repair, 3 Boost, 4 Protect.');

// unknown: the Warmup API documents these records without their fields.
const WarmupRecordSchema = z.record(z.string(), z.unknown());

const ListSendingAccountsResponseSchema = z
	.union([
		z
			.object({
				accounts: z.array(WarmupRecordSchema),
				// unknown: undocumented summary block.
				statistics: z.unknown().optional(),
			})
			.loose(),
		z.array(WarmupRecordSchema),
	])
	.describe('ZeroBounce sends either `{accounts, statistics}` or a bare list.');

const FromAddressInputSchema = z.object({
	from_address: email('The sending address.'),
});

const AddSendingAccountInputSchema = z
	.object({
		from_address: email('The address to warm up.'),
		onboarding_model: z
			.enum(['self_managed', 'zb_managed'])
			.describe(
				'`self_managed`: you send and pick an engagement rule. `zb_managed`: ZeroBounce writes and paces the mail.',
			),
		engagement_rule_id: engagementRuleId
			.optional()
			.describe('Required for `self_managed`. ' + engagementRuleId.description),
		ignore_conflict: z
			.boolean()
			.optional()
			.describe('Without true, an address already registered gives 409.'),
		email_content: z
			.object({
				company_name: z.string().optional(),
				company_website: z.string().optional(),
				company_description: z.string().optional(),
				types_of_emails: z
					.array(z.enum(['transactional', 'newsletter', 'marketing']))
					.optional(),
				example_email: z.string().optional(),
			})
			.optional()
			.describe('`zb_managed` only.'),
		managed_sending: z
			.object({
				weekdays_only: z.boolean().optional(),
				timezone: z
					.string()
					.optional()
					.describe('IANA zone, such as Europe/Bucharest.'),
				timezone_offset: z.number().min(-11).max(14).optional(),
				warmup_start_date: ymd('First day, as YYYY-MM-DD.').optional(),
			})
			.optional()
			.describe('`zb_managed` only.'),
	})
	.superRefine((input, ctx) => {
		if (
			input.onboarding_model === 'self_managed' &&
			input.engagement_rule_id === undefined
		) {
			ctx.addIssue({
				code: 'custom',
				path: ['engagement_rule_id'],
				message: 'self_managed needs engagement_rule_id (0 to 4)',
			});
		}
	});

const UpdateSendingAccountInputSchema = z.object({
	from_address: email('The sending address to change.'),
	engagement_rule_id: engagementRuleId,
	status_id: z
		.number()
		.int()
		.min(0)
		.max(8)
		.describe('Account status, 0 to 8: 4 pauses it, 5 disables it.'),
	auto_enable: z
		.boolean()
		.describe(
			'Turn warmup back on by itself; true only for a paused or disabled account.',
		),
});

const ChangeFromAddressInputSchema = z.object({
	old_from_address: email('The address registered now.'),
	new_from_address: email('The address to use from now on.'),
});

const ListFromAddressesInputSchema = z.object({
	search_from: z
		.string()
		.regex(/^[A-Za-z0-9.\-_@+]+$/, 'Letters, digits and . - _ @ + only')
		.optional()
		.describe('Only addresses containing this.'),
	offset: z.number().int().min(0).optional().describe('Defaults to 0.'),
	limit: z.number().int().min(1).optional().describe('Defaults to 100.'),
});

const ListFromAddressesResponseSchema = z
	.object({
		count: z.number().nullish(),
		results: z.array(z.union([z.string(), WarmupRecordSchema])),
	})
	.loose();

const EngagementRulesResponseSchema = z.array(
	z
		.object({
			id: z.number(),
			name: z.string().nullish(),
			description: z.string().nullish(),
		})
		.loose(),
);

const SetEngagementRuleInputSchema = z.object({
	c_from: email('The sending address.'),
	rule_id: engagementRuleId,
});

const CFromInputSchema = z.object({
	c_from: email('The sending address.'),
});

const CustomEngagementInputSchema = z
	.object({
		c_from: email('The sending address.'),
		reply_pct: z
			.number()
			.min(5)
			.max(45)
			.describe('Share of warmup mail answered, 5 to 45.'),
		important_pct: z
			.number()
			.min(5)
			.max(40)
			.describe('Share marked important, 5 to 40.'),
		click_pct: z
			.number()
			.min(0)
			.max(70)
			.describe(
				'Share with a link clicked, 0 to 70 and at most important_pct × 1.75.',
			),
	})
	.refine((input) => input.click_pct <= input.important_pct * 1.75, {
		path: ['click_pct'],
		message: 'click_pct can be at most important_pct × 1.75',
	});

const CustomEngagementSchema = z
	.object({
		can_update: z.boolean().nullish(),
		remaining_seconds: z
			.number()
			.nullish()
			.describe('Seconds left in the 7-day cooldown before the next change.'),
	})
	.loose();

const DeleteCustomEngagementInputSchema = z.object({
	c_from: email('The sending address.'),
	engagement_rule_id: z
		.number()
		.int()
		.min(1)
		.max(4)
		.describe(
			'Rule to fall back to: 1 Slow Pace, 2 Repair, 3 Boost, 4 Protect.',
		),
});

const CustomEngagementDeletedSchema = z
	.object({ status: z.string().nullish(), deleted: z.boolean().nullish() })
	.loose();

const WarmupChangedSchema = z
	.object({ success: z.boolean() })
	.loose()
	.describe('ZeroBounce answers these with an empty 200 or 204.');

const SeedsResponseSchema = z.array(
	z.object({ seed: z.string(), provider: z.string().nullish() }).loose(),
);

const SeedCountResponseSchema = z
	.object({ count: z.number() })
	.describe('ZeroBounce sends a bare integer; it is wrapped here.');

const ProgressTodaySchema = z
	.object({
		processed_today: z.number().nullish(),
		max_emails_today: z.number().nullish(),
	})
	.loose();

const SentTodaySchema = z.object({ sent_today: z.number().nullish() }).loose();

const EmailsPerDaySchema = z
	.object({
		remaining_emails: z.number().nullish(),
		total_emails: z.number().nullish(),
	})
	.loose();

// unknown: the statistics routes document no body shape.
const WarmupStatsSchema = z.union([WarmupRecordSchema, z.array(z.unknown())]);

const StatsPerDayInputSchema = z.object({
	from_address: email('The sending address.'),
	start_date: ymd('First day, as YYYY-MM-DD.'),
	end_date: ymd('Last day, as YYYY-MM-DD.'),
});

const CheckDmarcInputSchema = z.object({
	from_address: email('An address on the domain to check.'),
	dkim_selector: z
		.string()
		.min(1)
		.optional()
		.describe('DKIM selector to look up, such as `google`.'),
});

const CheckDmarcResponseSchema = z
	.object({
		SPF_status: z.boolean().nullish(),
		DKIM_status: z.boolean().nullish(),
		DMARC_status: z.boolean().nullish(),
		dkim_selector: z.string().nullish(),
	})
	.loose();

const TestSmtpInputSchema = z.object({
	from_address: email('The sending address.'),
	username: z.string().min(1).describe('SMTP user name.'),
	password: z
		.string()
		.min(1)
		.describe('SMTP password. Sent to ZeroBounce only, never logged.'),
	server: z.string().min(1).describe('SMTP host, such as smtp.example.com.'),
	port: z.number().int().min(1).max(65535),
});

const TestSmtpResponseSchema = z
	.object({ message: z.string().nullish() })
	.loose();

// ── warmup webhooks ───────────────────────────────────────────────────────

// ZeroBounce's answers may carry the id as a number; both forms are accepted
// so an id read from `get` or `list` can be passed straight back.
const webhookId = z
	.union([z.string().min(1), z.number().int()])
	.transform(String)
	.describe('The webhook endpoint `id`.');
const WebhookIdInputSchema = z.object({ id: webhookId });

const WarmupWebhookEventTypesSchema = z.union([
	z.array(z.union([z.string(), WarmupRecordSchema])),
	WarmupRecordSchema,
]);

const WarmupWebhookSchema = z
	.object({
		id: z.union([z.string(), z.number()]),
		url: z.string().nullish(),
		status: z
			.string()
			.nullish()
			.describe('pending_verification, active, paused or disabled.'),
		event_types: z.array(z.string()).nullish(),
		interval_minutes: z.number().nullish(),
		description: z.string().nullish(),
	})
	.loose();

const WarmupWebhookListSchema = z.union([
	z.array(WarmupWebhookSchema),
	z.object({ results: z.array(WarmupWebhookSchema) }).loose(),
	z.object({ webhooks: z.array(WarmupWebhookSchema) }).loose(),
]);

/** Events ZeroBounce sends on a timer, which need `interval_minutes`. */
const PACED_EVENTS = new Set(['seeds.updated']);

const eventTypes = z
	.array(z.string().min(1))
	.min(1)
	.describe(
		'Events to send, such as `seeds.updated`. `webhook.test` is always sent.',
	);

const intervalMinutes = z
	.number()
	.int()
	.min(1)
	.describe(
		'Minutes between deliveries of a paced event such as `seeds.updated`.',
	);

const CreateWarmupWebhookInputSchema = z
	.object({
		url: z
			.url()
			.describe(
				'HTTPS URL on port 443 with a hostname (not an IP or localhost).',
			),
		event_types: eventTypes,
		interval_minutes: intervalMinutes
			.optional()
			.describe('Required for paced events such as `seeds.updated`.'),
		description: z.string().max(500).optional(),
	})
	.superRefine((input, ctx) => {
		const paced = input.event_types.filter((type) => PACED_EVENTS.has(type));
		if (paced.length > 0 && input.interval_minutes === undefined) {
			ctx.addIssue({
				code: 'custom',
				path: ['interval_minutes'],
				message: `interval_minutes is required for ${paced.join(', ')}`,
			});
		}
	});

const WarmupWebhookCreatedSchema = WarmupWebhookSchema.extend({
	secret: z
		.string()
		.nullish()
		.describe(
			'The signing secret (`whsec_…`). Shown once; save it as webhook_signature.',
		),
});

const UpdateWarmupWebhookInputSchema = z.object({
	id: webhookId,
	url: z.url().optional(),
	event_types: eventTypes.optional(),
	interval_minutes: intervalMinutes.optional(),
	description: z.string().max(500).optional(),
	status: z.enum(['active', 'paused']).optional(),
});

const RotateSecretInputSchema = z.object({
	id: webhookId,
	expire_previous_in_hours: z
		.number()
		.int()
		.min(0)
		.optional()
		.describe(
			'Hours the old secret keeps working. ZeroBounce defaults to 24; 0 ends it now.',
		),
});

const WarmupWebhookTestSchema = z
	.object({
		event_id: z.string().describe('The `id` the test message arrives with.'),
		delivery_id: z.union([z.string(), z.number()]).nullish(),
		status: z.string().nullish().describe('`pending` when queued.'),
	})
	.loose();

const WarmupWebhookRotatedSchema = z
	.object({
		secret: z
			.string()
			.min(1)
			.describe(
				'The new signing secret (`whsec_…`), shown once. Save it as webhook_signature.',
			),
		previous_secret_expires_at: z
			.string()
			.nullish()
			.describe('When the old secret stops verifying.'),
	})
	.loose();

// unknown: the deliveries answer is documented without a fixed shape.
const WarmupWebhookResultSchema = z
	.union([WarmupRecordSchema, z.array(z.unknown())])
	.nullish();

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
	getInboxWebhook: EmptyInputSchema,
	setInboxWebhook: SetInboxWebhookInputSchema,
	listS3Files: ListS3FilesInputSchema,
	validateS3File: S3JobInputSchema,
	scoreS3File: S3JobInputSchema,
	findEmailsS3File: S3JobInputSchema,
	searchDomainsS3File: S3JobInputSchema,
	exportS3File: ExportS3InputSchema,
	validateSftpFile: SftpJobInputSchema,
	scoreSftpFile: SftpJobInputSchema,
	findEmailsSftpFile: SftpJobInputSchema,
	searchDomainsSftpFile: SftpJobInputSchema,
	exportSftpFile: ExportSftpInputSchema,
	listWarmupAccounts: EmptyInputSchema,
	getWarmupAccount: FromAddressInputSchema,
	addWarmupAccount: AddSendingAccountInputSchema,
	updateWarmupAccount: UpdateSendingAccountInputSchema,
	deleteWarmupAccount: FromAddressInputSchema,
	changeWarmupFromAddress: ChangeFromAddressInputSchema,
	listWarmupFromAddresses: ListFromAddressesInputSchema,
	checkWarmupDmarc: CheckDmarcInputSchema,
	testWarmupSmtp: TestSmtpInputSchema,
	listEngagementRules: EmptyInputSchema,
	setEngagementRule: SetEngagementRuleInputSchema,
	getCustomEngagement: CFromInputSchema,
	createCustomEngagement: CustomEngagementInputSchema,
	updateCustomEngagement: CustomEngagementInputSchema,
	deleteCustomEngagement: DeleteCustomEngagementInputSchema,
	listWarmupSeeds: EmptyInputSchema,
	downloadWarmupSeeds: EmptyInputSchema,
	countWarmupSeeds: EmptyInputSchema,
	getWarmupProgressToday: EmptyInputSchema,
	getWarmupSentToday: EmptyInputSchema,
	getWarmupEmailsPerDay: EmptyInputSchema,
	getWarmupStatistics: FromAddressInputSchema,
	getWarmupStatisticsPerDay: StatsPerDayInputSchema,
	getWarmupStatisticsDetailed: CFromInputSchema,
	downloadWarmupStatistics: CFromInputSchema,
	getWarmupFromAddressStatistics: FromAddressInputSchema,
	listWarmupWebhookEventTypes: EmptyInputSchema,
	listWarmupWebhooks: EmptyInputSchema,
	getWarmupWebhook: WebhookIdInputSchema,
	createWarmupWebhook: CreateWarmupWebhookInputSchema,
	updateWarmupWebhook: UpdateWarmupWebhookInputSchema,
	deleteWarmupWebhook: WebhookIdInputSchema,
	testWarmupWebhook: WebhookIdInputSchema,
	rotateWarmupWebhookSecret: RotateSecretInputSchema,
	endWarmupWebhookPreviousSecret: WebhookIdInputSchema,
	listWarmupWebhookDeliveries: WebhookIdInputSchema,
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
	getInboxWebhook: InboxWebhookSchema,
	setInboxWebhook: InboxWebhookSavedSchema,
	listS3Files: ListS3FilesResponseSchema,
	validateS3File: RemoteJobResponseSchema,
	scoreS3File: RemoteJobResponseSchema,
	findEmailsS3File: RemoteJobResponseSchema,
	searchDomainsS3File: RemoteJobResponseSchema,
	exportS3File: RemoteJobResponseSchema,
	validateSftpFile: RemoteJobResponseSchema,
	scoreSftpFile: RemoteJobResponseSchema,
	findEmailsSftpFile: RemoteJobResponseSchema,
	searchDomainsSftpFile: RemoteJobResponseSchema,
	exportSftpFile: RemoteJobResponseSchema,
	listWarmupAccounts: ListSendingAccountsResponseSchema,
	getWarmupAccount: WarmupRecordSchema,
	addWarmupAccount: WarmupRecordSchema,
	updateWarmupAccount: WarmupRecordSchema,
	deleteWarmupAccount: WarmupChangedSchema,
	changeWarmupFromAddress: WarmupChangedSchema,
	listWarmupFromAddresses: ListFromAddressesResponseSchema,
	checkWarmupDmarc: CheckDmarcResponseSchema,
	testWarmupSmtp: TestSmtpResponseSchema,
	listEngagementRules: EngagementRulesResponseSchema,
	setEngagementRule: WarmupChangedSchema,
	getCustomEngagement: CustomEngagementSchema,
	createCustomEngagement: CustomEngagementSchema,
	updateCustomEngagement: CustomEngagementSchema,
	deleteCustomEngagement: CustomEngagementDeletedSchema,
	listWarmupSeeds: SeedsResponseSchema,
	downloadWarmupSeeds: FileOutputSchema,
	countWarmupSeeds: SeedCountResponseSchema,
	getWarmupProgressToday: ProgressTodaySchema,
	getWarmupSentToday: SentTodaySchema,
	getWarmupEmailsPerDay: EmailsPerDaySchema,
	getWarmupStatistics: WarmupStatsSchema,
	getWarmupStatisticsPerDay: WarmupStatsSchema,
	getWarmupStatisticsDetailed: WarmupStatsSchema,
	downloadWarmupStatistics: FileOutputSchema,
	getWarmupFromAddressStatistics: WarmupStatsSchema,
	listWarmupWebhookEventTypes: WarmupWebhookEventTypesSchema,
	listWarmupWebhooks: WarmupWebhookListSchema,
	getWarmupWebhook: WarmupWebhookSchema,
	createWarmupWebhook: WarmupWebhookCreatedSchema,
	updateWarmupWebhook: WarmupWebhookSchema,
	deleteWarmupWebhook: WarmupChangedSchema,
	testWarmupWebhook: WarmupWebhookTestSchema,
	rotateWarmupWebhookSecret: WarmupWebhookRotatedSchema,
	endWarmupWebhookPreviousSecret: WarmupChangedSchema,
	listWarmupWebhookDeliveries: WarmupWebhookResultSchema,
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
