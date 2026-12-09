import type {
	BindEndpoints,
	CorsairEndpoint,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	KeyBuilderContext,
	PickAuth,
	PluginAuthConfig,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import type { ZeroBounceRegion } from './client';
import { tryGetStoredKey } from './client';
import {
	Account,
	Files,
	Filters,
	InboxTests,
	ListEvaluator,
	Lookups,
	RemoteFiles,
	Validation,
	Warmup,
	WarmupWebhooks,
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
import {
	matchZeroBounceWebhook,
	zeroBounceWebhookSchemas,
	zeroBounceWebhooksNested,
} from './webhooks';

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
	/**
	 * The Warmup API key (ZeroBounce ONE, team settings), for the default
	 * tenant only. Warmup calls need it; other tenants store it as
	 * `warmup_api_key`. Every other operation uses the main key.
	 */
	warmupKey?: string;
	/**
	 * The signing secret (`whsec_…`) of the Warmup webhook endpoint. Left out,
	 * the plugin reads the account's stored webhook_signature.
	 */
	webhookSecret?: string;
	hooks?: InternalZeroBouncePlugin['hooks'];
	webhookHooks?: InternalZeroBouncePlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof zeroBounceEndpointsNested>;
};

/**
 * The main key connects the account. Two more credentials are optional:
 * `warmup_api_key`, the separate team key the Warmup API takes (ZeroBounce
 * ONE), and `webhook_signature`, the secret Warmup webhooks are signed with.
 */
export const zeroBounceAuthConfig = {
	api_key: { account: ['warmup_api_key', 'webhook_signature'] as const },
} as const satisfies PluginAuthConfig;

export type ZeroBounceContext = CorsairPluginContext<
	typeof ZeroBounceSchema,
	ZeroBouncePluginOptions,
	undefined,
	typeof zeroBounceAuthConfig
>;

export type ZeroBounceKeyBuilderContext = KeyBuilderContext<
	ZeroBouncePluginOptions,
	typeof zeroBounceAuthConfig
>;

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
	inboxTestsGetWebhook: ZeroBounceEndpoint<'getInboxWebhook'>;
	inboxTestsSetWebhook: ZeroBounceEndpoint<'setInboxWebhook'>;
	s3FilesList: ZeroBounceEndpoint<'listS3Files'>;
	s3FilesValidate: ZeroBounceEndpoint<'validateS3File'>;
	s3FilesScore: ZeroBounceEndpoint<'scoreS3File'>;
	s3FilesFindEmails: ZeroBounceEndpoint<'findEmailsS3File'>;
	s3FilesSearchDomains: ZeroBounceEndpoint<'searchDomainsS3File'>;
	s3FilesExport: ZeroBounceEndpoint<'exportS3File'>;
	sftpFilesValidate: ZeroBounceEndpoint<'validateSftpFile'>;
	sftpFilesScore: ZeroBounceEndpoint<'scoreSftpFile'>;
	sftpFilesFindEmails: ZeroBounceEndpoint<'findEmailsSftpFile'>;
	sftpFilesSearchDomains: ZeroBounceEndpoint<'searchDomainsSftpFile'>;
	sftpFilesExport: ZeroBounceEndpoint<'exportSftpFile'>;
	warmupAccountsList: ZeroBounceEndpoint<'listWarmupAccounts'>;
	warmupAccountsGet: ZeroBounceEndpoint<'getWarmupAccount'>;
	warmupAccountsAdd: ZeroBounceEndpoint<'addWarmupAccount'>;
	warmupAccountsUpdate: ZeroBounceEndpoint<'updateWarmupAccount'>;
	warmupAccountsDelete: ZeroBounceEndpoint<'deleteWarmupAccount'>;
	warmupAccountsChangeFromAddress: ZeroBounceEndpoint<'changeWarmupFromAddress'>;
	warmupAccountsListFromAddresses: ZeroBounceEndpoint<'listWarmupFromAddresses'>;
	warmupAccountsCheckDmarc: ZeroBounceEndpoint<'checkWarmupDmarc'>;
	warmupAccountsTestSmtp: ZeroBounceEndpoint<'testWarmupSmtp'>;
	warmupEngagementListRules: ZeroBounceEndpoint<'listEngagementRules'>;
	warmupEngagementSetRule: ZeroBounceEndpoint<'setEngagementRule'>;
	warmupEngagementGetCustom: ZeroBounceEndpoint<'getCustomEngagement'>;
	warmupEngagementCreateCustom: ZeroBounceEndpoint<'createCustomEngagement'>;
	warmupEngagementUpdateCustom: ZeroBounceEndpoint<'updateCustomEngagement'>;
	warmupEngagementDeleteCustom: ZeroBounceEndpoint<'deleteCustomEngagement'>;
	warmupSeedsList: ZeroBounceEndpoint<'listWarmupSeeds'>;
	warmupSeedsDownload: ZeroBounceEndpoint<'downloadWarmupSeeds'>;
	warmupSeedsCount: ZeroBounceEndpoint<'countWarmupSeeds'>;
	warmupStatsProgressToday: ZeroBounceEndpoint<'getWarmupProgressToday'>;
	warmupStatsSentToday: ZeroBounceEndpoint<'getWarmupSentToday'>;
	warmupStatsEmailsPerDay: ZeroBounceEndpoint<'getWarmupEmailsPerDay'>;
	warmupStatsGet: ZeroBounceEndpoint<'getWarmupStatistics'>;
	warmupStatsPerDay: ZeroBounceEndpoint<'getWarmupStatisticsPerDay'>;
	warmupStatsDetailed: ZeroBounceEndpoint<'getWarmupStatisticsDetailed'>;
	warmupStatsDownload: ZeroBounceEndpoint<'downloadWarmupStatistics'>;
	warmupStatsFromAddress: ZeroBounceEndpoint<'getWarmupFromAddressStatistics'>;
	warmupWebhooksListEventTypes: ZeroBounceEndpoint<'listWarmupWebhookEventTypes'>;
	warmupWebhooksList: ZeroBounceEndpoint<'listWarmupWebhooks'>;
	warmupWebhooksGet: ZeroBounceEndpoint<'getWarmupWebhook'>;
	warmupWebhooksCreate: ZeroBounceEndpoint<'createWarmupWebhook'>;
	warmupWebhooksUpdate: ZeroBounceEndpoint<'updateWarmupWebhook'>;
	warmupWebhooksDelete: ZeroBounceEndpoint<'deleteWarmupWebhook'>;
	warmupWebhooksSendTest: ZeroBounceEndpoint<'testWarmupWebhook'>;
	warmupWebhooksRotateSecret: ZeroBounceEndpoint<'rotateWarmupWebhookSecret'>;
	warmupWebhooksEndPreviousSecret: ZeroBounceEndpoint<'endWarmupWebhookPreviousSecret'>;
	warmupWebhooksListDeliveries: ZeroBounceEndpoint<'listWarmupWebhookDeliveries'>;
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
		getWebhook: InboxTests.getWebhook,
		setWebhook: InboxTests.setWebhook,
	},
	s3Files: {
		list: RemoteFiles.listS3,
		validate: RemoteFiles.validateS3,
		score: RemoteFiles.scoreS3,
		findEmails: RemoteFiles.findEmailsS3,
		searchDomains: RemoteFiles.searchDomainsS3,
		export: RemoteFiles.exportS3,
	},
	sftpFiles: {
		validate: RemoteFiles.validateSftp,
		score: RemoteFiles.scoreSftp,
		findEmails: RemoteFiles.findEmailsSftp,
		searchDomains: RemoteFiles.searchDomainsSftp,
		export: RemoteFiles.exportSftp,
	},
	warmupAccounts: {
		list: Warmup.listAccounts,
		get: Warmup.getAccount,
		add: Warmup.addAccount,
		update: Warmup.updateAccount,
		delete: Warmup.deleteAccount,
		changeFromAddress: Warmup.changeFromAddress,
		listFromAddresses: Warmup.listFromAddresses,
		checkDmarc: Warmup.checkDmarc,
		testSmtp: Warmup.testSmtp,
	},
	warmupEngagement: {
		listRules: Warmup.listRules,
		setRule: Warmup.setRule,
		getCustom: Warmup.getCustom,
		createCustom: Warmup.createCustom,
		updateCustom: Warmup.updateCustom,
		deleteCustom: Warmup.deleteCustom,
	},
	warmupSeeds: {
		list: Warmup.listSeeds,
		download: Warmup.downloadSeeds,
		count: Warmup.countSeeds,
	},
	warmupStats: {
		progressToday: Warmup.progressToday,
		sentToday: Warmup.sentToday,
		emailsPerDay: Warmup.emailsPerDay,
		get: Warmup.getStats,
		perDay: Warmup.statsPerDay,
		detailed: Warmup.statsDetailed,
		download: Warmup.downloadStats,
		fromAddress: Warmup.fromAddressStats,
	},
	warmupWebhooks: {
		listEventTypes: WarmupWebhooks.listEventTypes,
		list: WarmupWebhooks.list,
		get: WarmupWebhooks.get,
		create: WarmupWebhooks.create,
		update: WarmupWebhooks.update,
		delete: WarmupWebhooks.remove,
		sendTest: WarmupWebhooks.sendTest,
		rotateSecret: WarmupWebhooks.rotateSecret,
		endPreviousSecret: WarmupWebhooks.endPreviousSecret,
		listDeliveries: WarmupWebhooks.listDeliveries,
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
	'inboxTests.getWebhook': {
		input: ZeroBounceEndpointInputSchemas.getInboxWebhook,
		output: ZeroBounceEndpointOutputSchemas.getInboxWebhook,
	},
	'inboxTests.setWebhook': {
		input: ZeroBounceEndpointInputSchemas.setInboxWebhook,
		output: ZeroBounceEndpointOutputSchemas.setInboxWebhook,
	},
	's3Files.list': {
		input: ZeroBounceEndpointInputSchemas.listS3Files,
		output: ZeroBounceEndpointOutputSchemas.listS3Files,
	},
	's3Files.validate': {
		input: ZeroBounceEndpointInputSchemas.validateS3File,
		output: ZeroBounceEndpointOutputSchemas.validateS3File,
	},
	's3Files.score': {
		input: ZeroBounceEndpointInputSchemas.scoreS3File,
		output: ZeroBounceEndpointOutputSchemas.scoreS3File,
	},
	's3Files.findEmails': {
		input: ZeroBounceEndpointInputSchemas.findEmailsS3File,
		output: ZeroBounceEndpointOutputSchemas.findEmailsS3File,
	},
	's3Files.searchDomains': {
		input: ZeroBounceEndpointInputSchemas.searchDomainsS3File,
		output: ZeroBounceEndpointOutputSchemas.searchDomainsS3File,
	},
	's3Files.export': {
		input: ZeroBounceEndpointInputSchemas.exportS3File,
		output: ZeroBounceEndpointOutputSchemas.exportS3File,
	},
	'sftpFiles.validate': {
		input: ZeroBounceEndpointInputSchemas.validateSftpFile,
		output: ZeroBounceEndpointOutputSchemas.validateSftpFile,
	},
	'sftpFiles.score': {
		input: ZeroBounceEndpointInputSchemas.scoreSftpFile,
		output: ZeroBounceEndpointOutputSchemas.scoreSftpFile,
	},
	'sftpFiles.findEmails': {
		input: ZeroBounceEndpointInputSchemas.findEmailsSftpFile,
		output: ZeroBounceEndpointOutputSchemas.findEmailsSftpFile,
	},
	'sftpFiles.searchDomains': {
		input: ZeroBounceEndpointInputSchemas.searchDomainsSftpFile,
		output: ZeroBounceEndpointOutputSchemas.searchDomainsSftpFile,
	},
	'sftpFiles.export': {
		input: ZeroBounceEndpointInputSchemas.exportSftpFile,
		output: ZeroBounceEndpointOutputSchemas.exportSftpFile,
	},
	'warmupAccounts.list': {
		input: ZeroBounceEndpointInputSchemas.listWarmupAccounts,
		output: ZeroBounceEndpointOutputSchemas.listWarmupAccounts,
	},
	'warmupAccounts.get': {
		input: ZeroBounceEndpointInputSchemas.getWarmupAccount,
		output: ZeroBounceEndpointOutputSchemas.getWarmupAccount,
	},
	'warmupAccounts.add': {
		input: ZeroBounceEndpointInputSchemas.addWarmupAccount,
		output: ZeroBounceEndpointOutputSchemas.addWarmupAccount,
	},
	'warmupAccounts.update': {
		input: ZeroBounceEndpointInputSchemas.updateWarmupAccount,
		output: ZeroBounceEndpointOutputSchemas.updateWarmupAccount,
	},
	'warmupAccounts.delete': {
		input: ZeroBounceEndpointInputSchemas.deleteWarmupAccount,
		output: ZeroBounceEndpointOutputSchemas.deleteWarmupAccount,
	},
	'warmupAccounts.changeFromAddress': {
		input: ZeroBounceEndpointInputSchemas.changeWarmupFromAddress,
		output: ZeroBounceEndpointOutputSchemas.changeWarmupFromAddress,
	},
	'warmupAccounts.listFromAddresses': {
		input: ZeroBounceEndpointInputSchemas.listWarmupFromAddresses,
		output: ZeroBounceEndpointOutputSchemas.listWarmupFromAddresses,
	},
	'warmupAccounts.checkDmarc': {
		input: ZeroBounceEndpointInputSchemas.checkWarmupDmarc,
		output: ZeroBounceEndpointOutputSchemas.checkWarmupDmarc,
	},
	'warmupAccounts.testSmtp': {
		input: ZeroBounceEndpointInputSchemas.testWarmupSmtp,
		output: ZeroBounceEndpointOutputSchemas.testWarmupSmtp,
	},
	'warmupEngagement.listRules': {
		input: ZeroBounceEndpointInputSchemas.listEngagementRules,
		output: ZeroBounceEndpointOutputSchemas.listEngagementRules,
	},
	'warmupEngagement.setRule': {
		input: ZeroBounceEndpointInputSchemas.setEngagementRule,
		output: ZeroBounceEndpointOutputSchemas.setEngagementRule,
	},
	'warmupEngagement.getCustom': {
		input: ZeroBounceEndpointInputSchemas.getCustomEngagement,
		output: ZeroBounceEndpointOutputSchemas.getCustomEngagement,
	},
	'warmupEngagement.createCustom': {
		input: ZeroBounceEndpointInputSchemas.createCustomEngagement,
		output: ZeroBounceEndpointOutputSchemas.createCustomEngagement,
	},
	'warmupEngagement.updateCustom': {
		input: ZeroBounceEndpointInputSchemas.updateCustomEngagement,
		output: ZeroBounceEndpointOutputSchemas.updateCustomEngagement,
	},
	'warmupEngagement.deleteCustom': {
		input: ZeroBounceEndpointInputSchemas.deleteCustomEngagement,
		output: ZeroBounceEndpointOutputSchemas.deleteCustomEngagement,
	},
	'warmupSeeds.list': {
		input: ZeroBounceEndpointInputSchemas.listWarmupSeeds,
		output: ZeroBounceEndpointOutputSchemas.listWarmupSeeds,
	},
	'warmupSeeds.download': {
		input: ZeroBounceEndpointInputSchemas.downloadWarmupSeeds,
		output: ZeroBounceEndpointOutputSchemas.downloadWarmupSeeds,
	},
	'warmupSeeds.count': {
		input: ZeroBounceEndpointInputSchemas.countWarmupSeeds,
		output: ZeroBounceEndpointOutputSchemas.countWarmupSeeds,
	},
	'warmupStats.progressToday': {
		input: ZeroBounceEndpointInputSchemas.getWarmupProgressToday,
		output: ZeroBounceEndpointOutputSchemas.getWarmupProgressToday,
	},
	'warmupStats.sentToday': {
		input: ZeroBounceEndpointInputSchemas.getWarmupSentToday,
		output: ZeroBounceEndpointOutputSchemas.getWarmupSentToday,
	},
	'warmupStats.emailsPerDay': {
		input: ZeroBounceEndpointInputSchemas.getWarmupEmailsPerDay,
		output: ZeroBounceEndpointOutputSchemas.getWarmupEmailsPerDay,
	},
	'warmupStats.get': {
		input: ZeroBounceEndpointInputSchemas.getWarmupStatistics,
		output: ZeroBounceEndpointOutputSchemas.getWarmupStatistics,
	},
	'warmupStats.perDay': {
		input: ZeroBounceEndpointInputSchemas.getWarmupStatisticsPerDay,
		output: ZeroBounceEndpointOutputSchemas.getWarmupStatisticsPerDay,
	},
	'warmupStats.detailed': {
		input: ZeroBounceEndpointInputSchemas.getWarmupStatisticsDetailed,
		output: ZeroBounceEndpointOutputSchemas.getWarmupStatisticsDetailed,
	},
	'warmupStats.download': {
		input: ZeroBounceEndpointInputSchemas.downloadWarmupStatistics,
		output: ZeroBounceEndpointOutputSchemas.downloadWarmupStatistics,
	},
	'warmupStats.fromAddress': {
		input: ZeroBounceEndpointInputSchemas.getWarmupFromAddressStatistics,
		output: ZeroBounceEndpointOutputSchemas.getWarmupFromAddressStatistics,
	},
	'warmupWebhooks.listEventTypes': {
		input: ZeroBounceEndpointInputSchemas.listWarmupWebhookEventTypes,
		output: ZeroBounceEndpointOutputSchemas.listWarmupWebhookEventTypes,
	},
	'warmupWebhooks.list': {
		input: ZeroBounceEndpointInputSchemas.listWarmupWebhooks,
		output: ZeroBounceEndpointOutputSchemas.listWarmupWebhooks,
	},
	'warmupWebhooks.get': {
		input: ZeroBounceEndpointInputSchemas.getWarmupWebhook,
		output: ZeroBounceEndpointOutputSchemas.getWarmupWebhook,
	},
	'warmupWebhooks.create': {
		input: ZeroBounceEndpointInputSchemas.createWarmupWebhook,
		output: ZeroBounceEndpointOutputSchemas.createWarmupWebhook,
	},
	'warmupWebhooks.update': {
		input: ZeroBounceEndpointInputSchemas.updateWarmupWebhook,
		output: ZeroBounceEndpointOutputSchemas.updateWarmupWebhook,
	},
	'warmupWebhooks.delete': {
		input: ZeroBounceEndpointInputSchemas.deleteWarmupWebhook,
		output: ZeroBounceEndpointOutputSchemas.deleteWarmupWebhook,
	},
	'warmupWebhooks.sendTest': {
		input: ZeroBounceEndpointInputSchemas.testWarmupWebhook,
		output: ZeroBounceEndpointOutputSchemas.testWarmupWebhook,
	},
	'warmupWebhooks.rotateSecret': {
		input: ZeroBounceEndpointInputSchemas.rotateWarmupWebhookSecret,
		output: ZeroBounceEndpointOutputSchemas.rotateWarmupWebhookSecret,
	},
	'warmupWebhooks.endPreviousSecret': {
		input: ZeroBounceEndpointInputSchemas.endWarmupWebhookPreviousSecret,
		output: ZeroBounceEndpointOutputSchemas.endWarmupWebhookPreviousSecret,
	},
	'warmupWebhooks.listDeliveries': {
		input: ZeroBounceEndpointInputSchemas.listWarmupWebhookDeliveries,
		output: ZeroBounceEndpointOutputSchemas.listWarmupWebhookDeliveries,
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
	'inboxTests.getWebhook': {
		riskLevel: 'read',
		description:
			'Get the URL ZeroBounce posts finished Inbox Placement Tests to (unsigned JSON, one URL per API key); empty when none is set.',
	},
	'inboxTests.setWebhook': {
		riskLevel: 'write',
		description:
			'Set the URL ZeroBounce posts each finished Inbox Placement Test to. It replaces the current one; the API cannot clear it.',
	},
	's3Files.list': {
		riskLevel: 'read',
		description:
			'List the files in the Amazon S3 bucket saved in ZeroBounce (or another bucket), optionally filtered by name: full path, size and last change. Needs S3 credentials saved in the ZeroBounce dashboard first. Free.',
	},
	's3Files.validate': {
		riskLevel: 'destructive',
		description:
			'Start bulk validation of a CSV file in the saved S3 bucket. One credit per address (none for unknowns); ZeroBounce calls return_url when it finishes. Needs S3 credentials saved in the ZeroBounce dashboard.',
	},
	's3Files.score': {
		riskLevel: 'destructive',
		description:
			'Start bulk AI scoring of a CSV file in the saved S3 bucket. One credit per address; ZeroBounce calls return_url when it finishes.',
	},
	's3Files.findEmails': {
		riskLevel: 'destructive',
		description:
			'Start a bulk Email Finder job on a CSV file in the saved S3 bucket. Each address found spends 20 credits or one query; ZeroBounce calls return_url when it finishes.',
	},
	's3Files.searchDomains': {
		riskLevel: 'destructive',
		description:
			'Start a bulk Domain Search job on a CSV file of domains in the saved S3 bucket. Each format found spends 20 credits or one query; ZeroBounce calls return_url when it finishes.',
	},
	's3Files.export': {
		riskLevel: 'write',
		description:
			'Write the results of a finished validation or scoring file to the saved S3 bucket, or to export_bucket. Free.',
	},
	'sftpFiles.validate': {
		riskLevel: 'destructive',
		description:
			'Start bulk validation of a CSV file on the SFTP server saved in ZeroBounce (file name only; the folder comes from the settings). One credit per address; ZeroBounce calls return_url when it finishes.',
	},
	'sftpFiles.score': {
		riskLevel: 'destructive',
		description:
			'Start bulk AI scoring of a CSV file on the saved SFTP server. One credit per address; ZeroBounce calls return_url when it finishes.',
	},
	'sftpFiles.findEmails': {
		riskLevel: 'destructive',
		description:
			'Start a bulk Email Finder job on a CSV file on the saved SFTP server. Each address found spends 20 credits or one query.',
	},
	'sftpFiles.searchDomains': {
		riskLevel: 'destructive',
		description:
			'Start a bulk Domain Search job on a CSV file of domains on the saved SFTP server. Each format found spends 20 credits or one query.',
	},
	'sftpFiles.export': {
		riskLevel: 'write',
		description:
			'Write the results of a finished validation or scoring file to the saved SFTP server, or to export_path. Free.',
	},
	'warmupAccounts.list': {
		riskLevel: 'read',
		description:
			'List the team’s Warmup sending accounts with their status and engagement rule. Needs the Warmup API key (ZeroBounce ONE).',
	},
	'warmupAccounts.get': {
		riskLevel: 'read',
		description:
			'Get one Warmup sending account by its from address. Needs the Warmup API key.',
	},
	'warmupAccounts.add': {
		riskLevel: 'destructive',
		description:
			'Register an address for warmup. self_managed needs an engagement rule (0-4); zb_managed has ZeroBounce write and pace the mail from email_content and managed_sending. Warmup mail then goes out from the address. 409 if it is already registered (unless ignore_conflict).',
	},
	'warmupAccounts.update': {
		riskLevel: 'write',
		description:
			'Change a Warmup account’s engagement rule or status (4 pauses it, 5 disables it), and whether it turns itself back on.',
	},
	'warmupAccounts.delete': {
		riskLevel: 'destructive',
		description:
			'Remove an address from Warmup. Its warmup history goes with it; this cannot be undone.',
	},
	'warmupAccounts.changeFromAddress': {
		riskLevel: 'write',
		description:
			'Move a Warmup account to a new from address, keeping its history.',
	},
	'warmupAccounts.listFromAddresses': {
		riskLevel: 'read',
		description:
			'List the team’s Warmup from addresses, optionally filtered, with offset and limit (default 100).',
	},
	'warmupAccounts.checkDmarc': {
		riskLevel: 'read',
		description:
			'Check SPF, DKIM (with an optional selector) and DMARC for the domain of a from address.',
	},
	'warmupAccounts.testSmtp': {
		riskLevel: 'destructive',
		description:
			'Send one test email through an SMTP server (host, port, user name, password) to check the settings before warmup. The password goes to ZeroBounce only and is never logged.',
	},
	'warmupEngagement.listRules': {
		riskLevel: 'read',
		description:
			'List the Warmup engagement rules: -1 Custom, 0 Default, 1 Slow Pace, 2 Repair, 3 Boost, 4 Protect, each with a description.',
	},
	'warmupEngagement.setRule': {
		riskLevel: 'write',
		description: 'Set the engagement rule (0-4) of a Warmup from address.',
	},
	'warmupEngagement.getCustom': {
		riskLevel: 'read',
		description:
			'Get a from address’s custom engagement rule and whether it can be changed yet (seconds left in the 7-day cooldown).',
	},
	'warmupEngagement.createCustom': {
		riskLevel: 'write',
		description:
			'Create a custom engagement rule for a from address: reply, important and click percentages. Starts a 7-day cooldown; 409 if one exists.',
	},
	'warmupEngagement.updateCustom': {
		riskLevel: 'write',
		description:
			'Change a from address’s custom engagement rule. Answers 429 during the 7-day cooldown.',
	},
	'warmupEngagement.deleteCustom': {
		riskLevel: 'write',
		description:
			'Delete a from address’s custom engagement rule and fall back to a standard one (1-4).',
	},
	'warmupSeeds.list': {
		riskLevel: 'read',
		description: 'List the Warmup seed addresses and their providers.',
	},
	'warmupSeeds.download': {
		riskLevel: 'read',
		description: 'Download the Warmup seed list as CSV (seed, provider).',
	},
	'warmupSeeds.count': {
		riskLevel: 'read',
		description:
			'Count the Warmup seed addresses ZeroBounce currently sends warmup mail to.',
	},
	'warmupStats.progressToday': {
		riskLevel: 'read',
		description:
			'Get today’s Warmup progress: emails processed and today’s maximum.',
	},
	'warmupStats.sentToday': {
		riskLevel: 'read',
		description: 'Get the number of Warmup emails sent today.',
	},
	'warmupStats.emailsPerDay': {
		riskLevel: 'read',
		description:
			'Get the team’s daily Warmup allowance: total and remaining emails.',
	},
	'warmupStats.get': {
		riskLevel: 'read',
		description: 'Get Warmup statistics for a from address.',
	},
	'warmupStats.perDay': {
		riskLevel: 'read',
		description:
			'Get a from address’s Warmup statistics per day between two dates (YYYY-MM-DD).',
	},
	'warmupStats.detailed': {
		riskLevel: 'read',
		description: 'Get detailed Warmup statistics for a from address.',
	},
	'warmupStats.download': {
		riskLevel: 'read',
		description: 'Download a from address’s Warmup statistics as CSV.',
	},
	'warmupStats.fromAddress': {
		riskLevel: 'read',
		description: 'Get the summary statistics of one Warmup from address.',
	},
	'warmupWebhooks.listEventTypes': {
		riskLevel: 'read',
		description:
			'List the Warmup webhook event types (seeds.updated, and webhook.test, which is always sent).',
	},
	'warmupWebhooks.list': {
		riskLevel: 'read',
		description:
			'List the team’s Warmup webhook endpoints (at most 5) with their status and events.',
	},
	'warmupWebhooks.get': {
		riskLevel: 'read',
		description:
			'Get one Warmup webhook endpoint: URL, status, events and interval.',
	},
	'warmupWebhooks.create': {
		riskLevel: 'write',
		description:
			'Register a Warmup webhook endpoint (HTTPS, port 443, a hostname). Answers the signing secret once: save it as webhook_signature so deliveries verify. ZeroBounce sends webhook.test about a minute later; a 2xx activates it.',
	},
	'warmupWebhooks.update': {
		riskLevel: 'write',
		description:
			'Change a Warmup webhook endpoint’s URL, events, interval or description, or pause and resume it.',
	},
	'warmupWebhooks.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a Warmup webhook endpoint. Deliveries stop and its secret is gone; this cannot be undone.',
	},
	'warmupWebhooks.sendTest': {
		riskLevel: 'write',
		description: 'Send a webhook.test delivery to a Warmup webhook endpoint.',
	},
	'warmupWebhooks.rotateSecret': {
		riskLevel: 'write',
		description:
			'Rotate a Warmup webhook endpoint’s signing secret. The old one keeps working for 24 hours unless expire_previous_in_hours says otherwise (0 ends it now).',
	},
	'warmupWebhooks.endPreviousSecret': {
		riskLevel: 'write',
		description:
			'End a Warmup webhook endpoint’s previous signing secret now, after a rotation.',
	},
	'warmupWebhooks.listDeliveries': {
		riskLevel: 'read',
		description:
			'List recent deliveries to a Warmup webhook endpoint with their results.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof zeroBounceEndpointsNested
>;

export type BaseZeroBouncePlugin<T extends ZeroBouncePluginOptions> =
	CorsairPlugin<
		'zerobounce',
		typeof ZeroBounceSchema,
		typeof zeroBounceEndpointsNested,
		typeof zeroBounceWebhooksNested,
		T,
		typeof defaultAuthType,
		typeof zeroBounceAuthConfig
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
		webhooks: zeroBounceWebhooksNested,
		webhookSchemas: zeroBounceWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: zeroBounceAuthConfig,
		endpointMeta: zeroBounceEndpointMeta,
		endpointSchemas: zeroBounceEndpointSchemas,
		pluginWebhookMatcher: matchZeroBounceWebhook,
		errorHandlers: mergeErrorHandlers(errorHandlers, options.errorHandlers),
		keyBuilder: async (ctx: ZeroBounceKeyBuilderContext, source) => {
			if (source === 'webhook') {
				// Like `key`, the option belongs to the default tenant; every other
				// tenant verifies with the secret it saved.
				if (
					(ctx.tenantId ?? 'default') === 'default' &&
					options.webhookSecret
				) {
					return options.webhookSecret;
				}
				const secret = await tryGetStoredKey(() =>
					ctx.keys?.get_webhook_signature(),
				);
				if (!secret) {
					throw new AuthMissingError('zerobounce', 'webhook_signature');
				}
				return secret;
			}
			if (source !== 'endpoint') return '';
			// The plugin-level keys belong to the default tenant; every other
			// tenant uses the keys it connected with.
			const isDefaultTenant = (ctx.tenantId ?? 'default') === 'default';
			if (isDefaultTenant && options.key) return options.key;

			const stored = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (stored) return stored;

			// A Warmup-only account has no main key. Its Warmup calls read their
			// own key, and every other call fails with a clear message (client.ts).
			const warmup =
				(isDefaultTenant && options.warmupKey) ||
				(await tryGetStoredKey(() => ctx.keys?.get_warmup_api_key()));
			if (warmup) return '';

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
export type {
	ZeroBounceWebhookEvent,
	ZeroBounceWebhookEventType,
} from './webhooks';
export { verifyZeroBounceSignature } from './webhooks';
