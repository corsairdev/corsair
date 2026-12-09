import type {
	BindEndpoints,
	CorsairEndpoint,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	KeyBuilderContext,
	PickAuth,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import type { ZeroBounceRegion } from './client';
import {
	Account,
	Files,
	Filters,
	InboxTests,
	ListEvaluator,
	Lookups,
	Validation,
} from './endpoints';
import type {
	ZeroBounceEndpointInputs,
	ZeroBounceEndpointOutputs,
} from './endpoints/types';
import {
	ZeroBounceEndpointInputSchemas,
	ZeroBounceEndpointOutputSchemas,
} from './endpoints/types';
import { errorHandlers, mergeErrorHandlers } from './error-handlers';
import { ZeroBounceSchema } from './schema';

export type ZeroBouncePluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** A key for the default tenant only. Other tenants use their stored key. */
	key?: string;
	/**
	 * Where the main host processes data: `us` sends calls to
	 * `api-us.zerobounce.net` (New York), `eu` to `api-eu.zerobounce.net`
	 * (Frankfurt), `default` to `api.zerobounce.net`. Every host takes the same
	 * key, so this is a data-residency choice for the deployment, not a property
	 * of an account. File jobs and inbox tests always use
	 * `bulkapi.zerobounce.net`, which has no regional host.
	 */
	region?: ZeroBounceRegion;
	hooks?: InternalZeroBouncePlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof zeroBounceEndpointsNested>;
};

export type ZeroBounceContext = CorsairPluginContext<
	typeof ZeroBounceSchema,
	ZeroBouncePluginOptions
>;

export type ZeroBounceKeyBuilderContext =
	KeyBuilderContext<ZeroBouncePluginOptions>;

export type ZeroBounceBoundEndpoints = BindEndpoints<
	typeof zeroBounceEndpointsNested
>;

type ZeroBounceEndpoint<K extends keyof ZeroBounceEndpointOutputs> =
	CorsairEndpoint<
		ZeroBounceContext,
		ZeroBounceEndpointInputs[K],
		ZeroBounceEndpointOutputs[K]
	>;

export type ZeroBounceEndpoints = {
	accountGetCredits: ZeroBounceEndpoint<'getCredits'>;
	accountGetUsage: ZeroBounceEndpoint<'getUsage'>;
	validationValidate: ZeroBounceEndpoint<'validate'>;
	validationValidateBatch: ZeroBounceEndpoint<'validateBatch'>;
	scoringScore: ZeroBounceEndpoint<'score'>;
	activityGet: ZeroBounceEndpoint<'getActivity'>;
	emailFinderFind: ZeroBounceEndpoint<'findEmail'>;
	domainSearchSearch: ZeroBounceEndpoint<'searchDomain'>;
	filtersList: ZeroBounceEndpoint<'listFilters'>;
	filtersAdd: ZeroBounceEndpoint<'addFilter'>;
	filtersDelete: ZeroBounceEndpoint<'deleteFilter'>;
	validationFilesSend: ZeroBounceEndpoint<'sendValidationFile'>;
	validationFilesGetStatus: ZeroBounceEndpoint<'getValidationFileStatus'>;
	validationFilesDownload: ZeroBounceEndpoint<'downloadValidationFile'>;
	validationFilesDelete: ZeroBounceEndpoint<'deleteValidationFile'>;
	scoringFilesSend: ZeroBounceEndpoint<'sendScoringFile'>;
	scoringFilesGetStatus: ZeroBounceEndpoint<'getScoringFileStatus'>;
	scoringFilesDownload: ZeroBounceEndpoint<'downloadScoringFile'>;
	scoringFilesDelete: ZeroBounceEndpoint<'deleteScoringFile'>;
	emailFinderFilesSend: ZeroBounceEndpoint<'sendEmailFinderFile'>;
	emailFinderFilesGetStatus: ZeroBounceEndpoint<'getEmailFinderFileStatus'>;
	emailFinderFilesDownload: ZeroBounceEndpoint<'downloadEmailFinderFile'>;
	emailFinderFilesDelete: ZeroBounceEndpoint<'deleteEmailFinderFile'>;
	domainSearchFilesSend: ZeroBounceEndpoint<'sendDomainSearchFile'>;
	domainSearchFilesGetStatus: ZeroBounceEndpoint<'getDomainSearchFileStatus'>;
	domainSearchFilesDownload: ZeroBounceEndpoint<'downloadDomainSearchFile'>;
	domainSearchFilesDelete: ZeroBounceEndpoint<'deleteDomainSearchFile'>;
	listEvaluatorEvaluate: ZeroBounceEndpoint<'evaluateList'>;
	listEvaluatorGet: ZeroBounceEndpoint<'getListEvaluation'>;
	listEvaluatorSendForValidation: ZeroBounceEndpoint<'sendEvaluatedList'>;
	inboxTestsCreate: ZeroBounceEndpoint<'createInboxTest'>;
	inboxTestsGet: ZeroBounceEndpoint<'getInboxTest'>;
	inboxTestsList: ZeroBounceEndpoint<'listInboxTests'>;
	inboxTestsDelete: ZeroBounceEndpoint<'deleteInboxTest'>;
	inboxTestsListProviders: ZeroBounceEndpoint<'listInboxProviders'>;
	inboxTestsListTypes: ZeroBounceEndpoint<'listInboxTestTypes'>;
};

const zeroBounceEndpointsNested = {
	account: {
		getCredits: Account.getCredits,
		getUsage: Account.getUsage,
	},
	validation: {
		validate: Validation.validate,
		validateBatch: Validation.validateBatch,
	},
	scoring: {
		score: Lookups.score,
	},
	activity: {
		get: Lookups.getActivity,
	},
	emailFinder: {
		find: Lookups.findEmail,
	},
	domainSearch: {
		search: Lookups.searchDomain,
	},
	filters: {
		list: Filters.list,
		add: Filters.add,
		delete: Filters.remove,
	},
	validationFiles: {
		send: Files.sendValidationFile,
		getStatus: Files.getValidationFileStatus,
		download: Files.downloadValidationFile,
		delete: Files.deleteValidationFile,
	},
	scoringFiles: {
		send: Files.sendScoringFile,
		getStatus: Files.getScoringFileStatus,
		download: Files.downloadScoringFile,
		delete: Files.deleteScoringFile,
	},
	emailFinderFiles: {
		send: Files.sendEmailFinderFile,
		getStatus: Files.getEmailFinderFileStatus,
		download: Files.downloadEmailFinderFile,
		delete: Files.deleteEmailFinderFile,
	},
	domainSearchFiles: {
		send: Files.sendDomainSearchFile,
		getStatus: Files.getDomainSearchFileStatus,
		download: Files.downloadDomainSearchFile,
		delete: Files.deleteDomainSearchFile,
	},
	listEvaluator: {
		evaluate: ListEvaluator.evaluate,
		get: ListEvaluator.get,
		sendForValidation: ListEvaluator.sendForValidation,
	},
	inboxTests: {
		create: InboxTests.create,
		get: InboxTests.get,
		list: InboxTests.list,
		delete: InboxTests.remove,
		listProviders: InboxTests.listProviders,
		listTypes: InboxTests.listTypes,
	},
} as const;

export const zeroBounceEndpointSchemas = {
	'account.getCredits': {
		input: ZeroBounceEndpointInputSchemas.getCredits,
		output: ZeroBounceEndpointOutputSchemas.getCredits,
	},
	'account.getUsage': {
		input: ZeroBounceEndpointInputSchemas.getUsage,
		output: ZeroBounceEndpointOutputSchemas.getUsage,
	},
	'validation.validate': {
		input: ZeroBounceEndpointInputSchemas.validate,
		output: ZeroBounceEndpointOutputSchemas.validate,
	},
	'validation.validateBatch': {
		input: ZeroBounceEndpointInputSchemas.validateBatch,
		output: ZeroBounceEndpointOutputSchemas.validateBatch,
	},
	'scoring.score': {
		input: ZeroBounceEndpointInputSchemas.score,
		output: ZeroBounceEndpointOutputSchemas.score,
	},
	'activity.get': {
		input: ZeroBounceEndpointInputSchemas.getActivity,
		output: ZeroBounceEndpointOutputSchemas.getActivity,
	},
	'emailFinder.find': {
		input: ZeroBounceEndpointInputSchemas.findEmail,
		output: ZeroBounceEndpointOutputSchemas.findEmail,
	},
	'domainSearch.search': {
		input: ZeroBounceEndpointInputSchemas.searchDomain,
		output: ZeroBounceEndpointOutputSchemas.searchDomain,
	},
	'filters.list': {
		input: ZeroBounceEndpointInputSchemas.listFilters,
		output: ZeroBounceEndpointOutputSchemas.listFilters,
	},
	'filters.add': {
		input: ZeroBounceEndpointInputSchemas.addFilter,
		output: ZeroBounceEndpointOutputSchemas.addFilter,
	},
	'filters.delete': {
		input: ZeroBounceEndpointInputSchemas.deleteFilter,
		output: ZeroBounceEndpointOutputSchemas.deleteFilter,
	},
	'validationFiles.send': {
		input: ZeroBounceEndpointInputSchemas.sendValidationFile,
		output: ZeroBounceEndpointOutputSchemas.sendValidationFile,
	},
	'validationFiles.getStatus': {
		input: ZeroBounceEndpointInputSchemas.getValidationFileStatus,
		output: ZeroBounceEndpointOutputSchemas.getValidationFileStatus,
	},
	'validationFiles.download': {
		input: ZeroBounceEndpointInputSchemas.downloadValidationFile,
		output: ZeroBounceEndpointOutputSchemas.downloadValidationFile,
	},
	'validationFiles.delete': {
		input: ZeroBounceEndpointInputSchemas.deleteValidationFile,
		output: ZeroBounceEndpointOutputSchemas.deleteValidationFile,
	},
	'scoringFiles.send': {
		input: ZeroBounceEndpointInputSchemas.sendScoringFile,
		output: ZeroBounceEndpointOutputSchemas.sendScoringFile,
	},
	'scoringFiles.getStatus': {
		input: ZeroBounceEndpointInputSchemas.getScoringFileStatus,
		output: ZeroBounceEndpointOutputSchemas.getScoringFileStatus,
	},
	'scoringFiles.download': {
		input: ZeroBounceEndpointInputSchemas.downloadScoringFile,
		output: ZeroBounceEndpointOutputSchemas.downloadScoringFile,
	},
	'scoringFiles.delete': {
		input: ZeroBounceEndpointInputSchemas.deleteScoringFile,
		output: ZeroBounceEndpointOutputSchemas.deleteScoringFile,
	},
	'emailFinderFiles.send': {
		input: ZeroBounceEndpointInputSchemas.sendEmailFinderFile,
		output: ZeroBounceEndpointOutputSchemas.sendEmailFinderFile,
	},
	'emailFinderFiles.getStatus': {
		input: ZeroBounceEndpointInputSchemas.getEmailFinderFileStatus,
		output: ZeroBounceEndpointOutputSchemas.getEmailFinderFileStatus,
	},
	'emailFinderFiles.download': {
		input: ZeroBounceEndpointInputSchemas.downloadEmailFinderFile,
		output: ZeroBounceEndpointOutputSchemas.downloadEmailFinderFile,
	},
	'emailFinderFiles.delete': {
		input: ZeroBounceEndpointInputSchemas.deleteEmailFinderFile,
		output: ZeroBounceEndpointOutputSchemas.deleteEmailFinderFile,
	},
	'domainSearchFiles.send': {
		input: ZeroBounceEndpointInputSchemas.sendDomainSearchFile,
		output: ZeroBounceEndpointOutputSchemas.sendDomainSearchFile,
	},
	'domainSearchFiles.getStatus': {
		input: ZeroBounceEndpointInputSchemas.getDomainSearchFileStatus,
		output: ZeroBounceEndpointOutputSchemas.getDomainSearchFileStatus,
	},
	'domainSearchFiles.download': {
		input: ZeroBounceEndpointInputSchemas.downloadDomainSearchFile,
		output: ZeroBounceEndpointOutputSchemas.downloadDomainSearchFile,
	},
	'domainSearchFiles.delete': {
		input: ZeroBounceEndpointInputSchemas.deleteDomainSearchFile,
		output: ZeroBounceEndpointOutputSchemas.deleteDomainSearchFile,
	},
	'listEvaluator.evaluate': {
		input: ZeroBounceEndpointInputSchemas.evaluateList,
		output: ZeroBounceEndpointOutputSchemas.evaluateList,
	},
	'listEvaluator.get': {
		input: ZeroBounceEndpointInputSchemas.getListEvaluation,
		output: ZeroBounceEndpointOutputSchemas.getListEvaluation,
	},
	'listEvaluator.sendForValidation': {
		input: ZeroBounceEndpointInputSchemas.sendEvaluatedList,
		output: ZeroBounceEndpointOutputSchemas.sendEvaluatedList,
	},
	'inboxTests.create': {
		input: ZeroBounceEndpointInputSchemas.createInboxTest,
		output: ZeroBounceEndpointOutputSchemas.createInboxTest,
	},
	'inboxTests.get': {
		input: ZeroBounceEndpointInputSchemas.getInboxTest,
		output: ZeroBounceEndpointOutputSchemas.getInboxTest,
	},
	'inboxTests.list': {
		input: ZeroBounceEndpointInputSchemas.listInboxTests,
		output: ZeroBounceEndpointOutputSchemas.listInboxTests,
	},
	'inboxTests.delete': {
		input: ZeroBounceEndpointInputSchemas.deleteInboxTest,
		output: ZeroBounceEndpointOutputSchemas.deleteInboxTest,
	},
	'inboxTests.listProviders': {
		input: ZeroBounceEndpointInputSchemas.listInboxProviders,
		output: ZeroBounceEndpointOutputSchemas.listInboxProviders,
	},
	'inboxTests.listTypes': {
		input: ZeroBounceEndpointInputSchemas.listInboxTestTypes,
		output: ZeroBounceEndpointOutputSchemas.listInboxTestTypes,
	},
} as const satisfies RequiredPluginEndpointSchemas<
	typeof zeroBounceEndpointsNested
>;

const defaultAuthType = 'api_key' as const;

// Risk follows the side effect (R8). A real-time lookup that only spends
// credits (validate, score, finder, domain search) is a metered read. Bulk
// uploads hand a whole list of people's addresses to ZeroBounce and start a
// paid job, so they are destructive, and so is the free list evaluator upload
// (it still hands over the list). Deleting results cannot be undone. Filter
// rules change future validation answers and can be put back, so they are
// writes.
const zeroBounceEndpointMeta = {
	'account.getCredits': {
		riskLevel: 'read',
		description:
			'Get the number of validation credits left on the account. Free.',
	},
	'account.getUsage': {
		riskLevel: 'read',
		description:
			'Count the API validations between two dates (YYYY-MM-DD), split by status and by every sub-status (sub_status_disposable, sub_status_greylisted and so on). Free.',
	},
	'validation.validate': {
		riskLevel: 'read',
		description:
			'Validate one email address in real time: status (valid, invalid, catch-all, unknown, spamtrap, abuse, do_not_mail), sub-status, typo suggestion, MX record, SMTP provider, free-mail flag and, with ip_address, the sign-up location. Spends one credit, none for an unknown result; sandbox addresses such as valid@example.com are free. Takes 1 to 30 seconds, up to 60 with a longer timeout.',
	},
	'validation.validateBatch': {
		riskLevel: 'read',
		description:
			'Validate up to 100 email addresses in one call, each with an optional sign-up IP. Answers one result per address plus a list of addresses that could not be checked. One credit per address, none for unknown results. Takes up to its timeout (10 to 120 seconds); ZeroBounce allows 30 batches a minute before blocking the key for 10 minutes.',
	},
	'scoring.score': {
		riskLevel: 'read',
		description:
			'Get ZeroBounce’s AI quality score for one email address, a number where higher means a better address to mail. Spends one credit.',
	},
	'activity.get': {
		riskLevel: 'read',
		description:
			'Check whether ZeroBounce has seen an email address active recently: found, how many days ago (30, 60, 90, 180, 365 or 365+) and when it was first seen.',
	},
	'emailFinder.find': {
		riskLevel: 'read',
		description:
			'Find a person’s email address from their first name (plus optional middle and last name) and their company’s domain or name. Answers the address and a confidence (high, medium, low), or a failure_reason when nothing was found. A hit spends 20 credits or one Email Finder query; a miss spends nothing.',
	},
	'domainSearch.search': {
		riskLevel: 'read',
		description:
			'Find the email address format a company uses (first.last, flast and so on) from its domain or company name, with a confidence and the other formats seen there. A hit spends 20 credits or one query; a miss spends nothing.',
	},
	'filters.list': {
		riskLevel: 'read',
		description:
			'List the account’s allow and block rules: each rule (allow or block), what it matches (email, domain, mx or tld) and the value.',
	},
	'filters.add': {
		riskLevel: 'write',
		description:
			'Add an allow or block rule for an email, domain, MX host or TLD, or flip an existing rule by sending the same target and value with the other rule. Matching addresses then validate as valid/allowed or do_not_mail/blocked, still at one credit each. Takes up to a minute to apply.',
	},
	'filters.delete': {
		riskLevel: 'write',
		description:
			'Delete an allow or block rule. Give the same rule, target and value it was added with. Answers success: false when there was no such rule.',
	},
	'validationFiles.send': {
		riskLevel: 'destructive',
		description:
			'Upload a CSV or TXT list of email addresses for bulk validation. Spends one credit per address (none for unknowns) once processing starts. Returns a file_id to poll with validationFiles.getStatus and fetch with validationFiles.download.',
	},
	'validationFiles.getStatus': {
		riskLevel: 'read',
		description:
			'Get a bulk validation file’s progress: file_status (such as Queued, Processing or Complete), complete_percentage and, when a catch-all second pass ran, its status.',
	},
	'validationFiles.download': {
		riskLevel: 'read',
		description:
			'Download the results CSV of a finished bulk validation file, optionally with activity-data columns or only the first or second pass. The CSV comes back as text.',
	},
	'validationFiles.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a finished bulk validation file and its results from ZeroBounce. This cannot be undone; only a Complete file can be deleted.',
	},
	'scoringFiles.send': {
		riskLevel: 'destructive',
		description:
			'Upload a CSV or TXT list of email addresses for bulk AI scoring. Spends one credit per address scored. Returns a file_id to poll with scoringFiles.getStatus and fetch with scoringFiles.download.',
	},
	'scoringFiles.getStatus': {
		riskLevel: 'read',
		description:
			'Get a bulk AI scoring file’s progress: file_status and complete_percentage.',
	},
	'scoringFiles.download': {
		riskLevel: 'read',
		description:
			'Download the results CSV of a finished bulk AI scoring file, with a score per address. The CSV comes back as text.',
	},
	'scoringFiles.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a finished bulk AI scoring file and its results. This cannot be undone; only a Complete file can be deleted.',
	},
	'emailFinderFiles.send': {
		riskLevel: 'destructive',
		description:
			'Upload a CSV or TXT file of people (a domain column plus a first-name or full-name column) to find their email addresses in bulk. Each address found spends 20 credits or one Email Finder query.',
	},
	'emailFinderFiles.getStatus': {
		riskLevel: 'read',
		description:
			'Get a bulk Email Finder file’s progress: file_status and complete_percentage.',
	},
	'emailFinderFiles.download': {
		riskLevel: 'read',
		description:
			'Download the results CSV of a finished bulk Email Finder file, with the address found for each row. The CSV comes back as text.',
	},
	'emailFinderFiles.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a finished bulk Email Finder file and its results. This cannot be undone; only a Complete file can be deleted.',
	},
	'domainSearchFiles.send': {
		riskLevel: 'destructive',
		description:
			'Upload a CSV or TXT list of domains to find each one’s email format in bulk. Each format found spends 20 credits or one query.',
	},
	'domainSearchFiles.getStatus': {
		riskLevel: 'read',
		description:
			'Get a bulk Domain Search file’s progress: file_status and complete_percentage.',
	},
	'domainSearchFiles.download': {
		riskLevel: 'read',
		description:
			'Download the results CSV of a finished bulk Domain Search file, with the format found for each domain. The CSV comes back as text.',
	},
	'domainSearchFiles.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a finished bulk Domain Search file and its results. This cannot be undone; only a Complete file can be deleted.',
	},
	'listEvaluator.evaluate': {
		riskLevel: 'destructive',
		description:
			'Upload a list of at least 100 email addresses for ZeroBounce’s free List Evaluator, which checks a sample and estimates the share of invalid, catch-all and risky addresses. Free, but it hands the whole list to ZeroBounce. Poll the result with listEvaluator.get.',
	},
	'listEvaluator.get': {
		riskLevel: 'read',
		description:
			'Get a List Evaluator result: status (processing or finished), progress, and the estimated invalid, catch-all, activity-data and total risky percentages, plus whether abuse, do-not-mail or spam-trap addresses turned up.',
	},
	'listEvaluator.sendForValidation': {
		riskLevel: 'destructive',
		description:
			'Send an evaluated list on for full bulk validation. Spends one credit per address. Returns a new file_id to follow with validationFiles.getStatus and validationFiles.download.',
	},
	'inboxTests.create': {
		riskLevel: 'destructive',
		description:
			'Create an Inbox Placement Test and get the seed addresses to send your email to; ZeroBounce then reports whether each seed got it in the inbox, spam or elsewhere. Uses one inbox test credit. Type 3 (Auto Alias, the default) needs no extra fields; type 1 needs senderEmail.',
	},
	'inboxTests.get': {
		riskLevel: 'read',
		description:
			'Get an Inbox Placement Test: status (running or finished), inbox, spam, other, not-delivered and pending counts, percentages, and per-seed results.',
	},
	'inboxTests.list': {
		riskLevel: 'read',
		description:
			'List Inbox Placement Tests, newest first, filtered by status or creation date. Pages with page and page_size (up to 100); next is set while more pages remain.',
	},
	'inboxTests.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a finished Inbox Placement Test and its results. A running test cannot be deleted. This cannot be undone.',
	},
	'inboxTests.listProviders': {
		riskLevel: 'read',
		description:
			'List the mailbox providers and gateways (such as Mimecast and Proofpoint) an Inbox Placement Test can use, with their seed ids.',
	},
	'inboxTests.listTypes': {
		riskLevel: 'read',
		description:
			'List the Inbox Placement Test types (1 Email, 2 Unique ID, 3 Auto Alias), which one is the default, the extra fields each needs and how to send for it.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof zeroBounceEndpointsNested
>;

export type BaseZeroBouncePlugin<T extends ZeroBouncePluginOptions> =
	CorsairPlugin<
		'zerobounce',
		typeof ZeroBounceSchema,
		typeof zeroBounceEndpointsNested,
		{},
		T,
		typeof defaultAuthType
	>;

export type InternalZeroBouncePlugin =
	BaseZeroBouncePlugin<ZeroBouncePluginOptions>;

export type ExternalZeroBouncePlugin<T extends ZeroBouncePluginOptions> =
	BaseZeroBouncePlugin<T>;

export function zerobounce<const T extends ZeroBouncePluginOptions>(
	incomingOptions: ZeroBouncePluginOptions & T = {} as ZeroBouncePluginOptions &
		T,
): ExternalZeroBouncePlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'zerobounce',
		schema: ZeroBounceSchema,
		options,
		hooks: options.hooks,
		endpoints: zeroBounceEndpointsNested,
		webhooks: {},
		endpointMeta: zeroBounceEndpointMeta,
		endpointSchemas: zeroBounceEndpointSchemas,
		pluginWebhookMatcher: () => false,
		errorHandlers: mergeErrorHandlers(errorHandlers, options.errorHandlers),
		keyBuilder: async (ctx: ZeroBounceKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			// The plugin-level key belongs to the default tenant; every other
			// tenant uses the key it connected with.
			const isDefaultTenant = (ctx.tenantId ?? 'default') === 'default';
			if (isDefaultTenant && options.key) return options.key;

			if (ctx.authType === 'api_key') {
				const stored = await ctx.keys.get_api_key();
				if (stored) return stored;
			}

			throw new AuthMissingError('zerobounce', ctx.authType ?? 'api_key');
		},
	} satisfies InternalZeroBouncePlugin;
}

export type { ZeroBounceErrorCode, ZeroBounceRegion } from './client';
export {
	httpErrorText,
	isPaidZeroBounceRequest,
	isReplayableZeroBounceRequest,
	isZeroBounceAuthOrCreditsError,
	readFailure,
	ZeroBounceAPIError,
	zeroBounceErrorCode,
	zeroBounceErrorStatus,
} from './client';

export type {
	ValidateBatchInput,
	ValidateBatchResponse,
	ValidateInput,
	ValidationResult,
	ZeroBounceEndpointInputs,
	ZeroBounceEndpointOutputs,
} from './endpoints/types';
