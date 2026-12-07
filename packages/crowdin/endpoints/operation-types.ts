// Generated from Crowdin's OpenAPI spec (https://support.crowdin.com/src/assets/api/crowdin/file-based.yml,
// fetched 2026-12-08); crowdin-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

import type { FileInput } from 'corsair/http';

export type CrowdinJsonValue =
	| null
	| boolean
	| number
	| string
	| CrowdinJsonValue[]
	| { [key: string]: CrowdinJsonValue | undefined };

export const CROWDIN_OPERATION_IDS = [
	'applications.api.create',
	'applications.api.delete',
	'applications.api.get',
	'applications.api.replace',
	'applications.api.update',
	'applications.apiAllJobs.list',
	'applications.apiCrowdinFiles.list',
	'applications.apiCrowdinUpdate.create',
	'applications.apiFileProgress.get',
	'applications.apiIntegrationFiles.list',
	'applications.apiIntegrationUpdate.create',
	'applications.apiJobInfo.get',
	'applications.apiJobs.delete',
	'applications.apiLogin.create',
	'applications.apiLoginFields.get',
	'applications.apiSettings.create',
	'applications.apiSettings.get',
	'applications.apiSyncSettings.create',
	'applications.apiSyncSettings.get',
	'applications.consents.create',
	'applications.consents.delete',
	'applications.consents.list',
	'applications.consents.update',
	'applications.creditsSettings.get',
	'applications.creditsSettings.update',
	'applications.creditsTransactions.create',
	'applications.creditsTransactions.get',
	'applications.creditsTransactions.list',
	'applications.creditsTransactionsExports.create',
	'applications.creditsTransactionsExports.get',
	'applications.creditsTransactionsExportsDownload.get',
	'applications.creditsUsage.get',
	'applications.creditsUsageMembers.get',
	'applications.creditsUsageMembers.list',
	'applications.installations.create',
	'applications.installations.delete',
	'applications.installations.get',
	'applications.installations.list',
	'applications.installations.update',
	'applications.installationsDownload.get',
	'applications.installationsUpdate.create',
	'applications.installationsUpdate.get',
	'applications.storageKvRecords.create',
	'applications.storageKvRecords.delete',
	'applications.storageKvRecords.get',
	'applications.storageKvRecords.list',
	'applications.storageKvRecords.update',
	'billing.cdnUsage.get',
	'billing.creditsUsage.get',
	'billing.payments.list',
	'billing.settings.get',
	'billing.settings.update',
	'billing.subscription.get',
	'branches.list',
	'directories.list',
	'files.list',
	'glossaries.concepts.delete',
	'glossaries.concepts.get',
	'glossaries.concepts.list',
	'glossaries.concepts.replace',
	'glossaries.concordance.create',
	'glossaries.create',
	'glossaries.delete',
	'glossaries.exports.create',
	'glossaries.exports.get',
	'glossaries.exportsDownload.get',
	'glossaries.get',
	'glossaries.imports.create',
	'glossaries.imports.get',
	'glossaries.list',
	'glossaries.terms.create',
	'glossaries.terms.delete',
	'glossaries.terms.deleteMany',
	'glossaries.terms.get',
	'glossaries.terms.list',
	'glossaries.terms.update',
	'glossaries.update',
	'languages.create',
	'languages.delete',
	'languages.get',
	'languages.list',
	'languages.update',
	'managers.create',
	'managers.delete',
	'managers.get',
	'managers.list',
	'managers.update',
	'mts.get',
	'mts.list',
	'mts.translations.create',
	'notify.create',
	'oauthClients.create',
	'oauthClients.get',
	'oauthClients.list',
	'projects.advisorsChecks.create',
	'projects.advisorsChecks.get',
	'projects.advisorsInsights.list',
	'projects.advisorsInsights.update',
	'projects.aiSettings.get',
	'projects.aiSettings.update',
	'projects.applicationsModules.list',
	'projects.applicationsModules.update',
	'projects.applicationsModulesAdvisorsInsights.replace',
	'projects.approvals.create',
	'projects.approvals.delete',
	'projects.approvals.deleteMany',
	'projects.approvals.get',
	'projects.approvals.list',
	'projects.approvals.update',
	'projects.branches.create',
	'projects.branches.delete',
	'projects.branches.get',
	'projects.branches.list',
	'projects.branches.update',
	'projects.branchesClones.create',
	'projects.branchesClones.get',
	'projects.branchesClonesBranch.get',
	'projects.branchesJobs.get',
	'projects.branchesLanguagesProgress.get',
	'projects.branchesMerges.create',
	'projects.branchesMerges.get',
	'projects.branchesMergesSummary.get',
	'projects.bundles.create',
	'projects.bundles.delete',
	'projects.bundles.get',
	'projects.bundles.list',
	'projects.bundles.update',
	'projects.bundlesBranches.get',
	'projects.bundlesExports.create',
	'projects.bundlesExports.get',
	'projects.bundlesExportsDownload.get',
	'projects.bundlesFiles.get',
	'projects.comments.create',
	'projects.comments.delete',
	'projects.comments.get',
	'projects.comments.list',
	'projects.comments.update',
	'projects.comments.updateMany',
	'projects.commentsAttachments.delete',
	'projects.create',
	'projects.delete',
	'projects.dictionaries.list',
	'projects.dictionaries.update',
	'projects.directories.create',
	'projects.directories.delete',
	'projects.directories.get',
	'projects.directories.list',
	'projects.directories.update',
	'projects.directoriesJobs.get',
	'projects.directoriesLanguagesProgress.get',
	'projects.discussions.create',
	'projects.discussions.delete',
	'projects.discussions.get',
	'projects.discussions.list',
	'projects.discussions.update',
	'projects.discussionsReplies.create',
	'projects.discussionsReplies.delete',
	'projects.discussionsReplies.get',
	'projects.discussionsReplies.list',
	'projects.discussionsReplies.update',
	'projects.distributions.create',
	'projects.distributions.delete',
	'projects.distributions.get',
	'projects.distributions.list',
	'projects.distributions.update',
	'projects.distributionsRelease.create',
	'projects.distributionsRelease.get',
	'projects.fileFormatSettings.create',
	'projects.fileFormatSettings.delete',
	'projects.fileFormatSettings.get',
	'projects.fileFormatSettings.list',
	'projects.fileFormatSettings.update',
	'projects.fileFormatSettingsCustomSegmentations.delete',
	'projects.fileFormatSettingsCustomSegmentations.get',
	'projects.files.create',
	'projects.files.delete',
	'projects.files.get',
	'projects.files.list',
	'projects.files.replace',
	'projects.files.update',
	'projects.filesDownload.get',
	'projects.filesJobs.get',
	'projects.filesLanguagesProgress.get',
	'projects.filesPreview.get',
	'projects.filesReferences.create',
	'projects.filesReferences.delete',
	'projects.filesReferences.get',
	'projects.filesReferences.list',
	'projects.filesRevisions.get',
	'projects.filesRevisions.list',
	'projects.get',
	'projects.glossariesConcordance.create',
	'projects.joinRequests.get',
	'projects.joinRequests.list',
	'projects.joinRequests.update',
	'projects.labels.create',
	'projects.labels.delete',
	'projects.labels.get',
	'projects.labels.list',
	'projects.labels.update',
	'projects.labelsScreenshots.create',
	'projects.labelsScreenshots.delete',
	'projects.labelsStrings.create',
	'projects.labelsStrings.delete',
	'projects.languagesProgress.get',
	'projects.languagesProgress.list',
	'projects.languagesTranslations.list',
	'projects.list',
	'projects.logo.delete',
	'projects.logo.replace',
	'projects.members.create',
	'projects.members.delete',
	'projects.members.get',
	'projects.members.list',
	'projects.members.replace',
	'projects.notify.create',
	'projects.preTranslations.create',
	'projects.preTranslations.get',
	'projects.preTranslations.list',
	'projects.preTranslations.update',
	'projects.preTranslations.updateMany',
	'projects.preTranslationsReport.get',
	'projects.qaChecks.list',
	'projects.qaChecksRevalidate.create',
	'projects.qaChecksRevalidate.delete',
	'projects.qaChecksRevalidate.get',
	'projects.reports.create',
	'projects.reports.get',
	'projects.reportsDownload.get',
	'projects.reportsSettingsTemplates.create',
	'projects.reportsSettingsTemplates.delete',
	'projects.reportsSettingsTemplates.get',
	'projects.reportsSettingsTemplates.list',
	'projects.reportsSettingsTemplates.update',
	'projects.screenshots.create',
	'projects.screenshots.delete',
	'projects.screenshots.get',
	'projects.screenshots.list',
	'projects.screenshots.replace',
	'projects.screenshots.update',
	'projects.screenshotsTags.create',
	'projects.screenshotsTags.delete',
	'projects.screenshotsTags.deleteMany',
	'projects.screenshotsTags.get',
	'projects.screenshotsTags.list',
	'projects.screenshotsTags.replace',
	'projects.screenshotsTags.update',
	'projects.strings.create',
	'projects.strings.delete',
	'projects.strings.get',
	'projects.strings.list',
	'projects.strings.update',
	'projects.strings.updateMany',
	'projects.stringsExporterSettings.create',
	'projects.stringsExporterSettings.delete',
	'projects.stringsExporterSettings.get',
	'projects.stringsExporterSettings.list',
	'projects.stringsExporterSettings.update',
	'projects.stringsReplacements.create',
	'projects.stringsReplacements.get',
	'projects.stringsReplacementsMatches.list',
	'projects.stringsReplacementsSummary.get',
	'projects.stringsUploads.create',
	'projects.stringsUploads.get',
	'projects.systemPlaceholders.list',
	'projects.systemPlaceholders.update',
	'projects.tasks.create',
	'projects.tasks.delete',
	'projects.tasks.get',
	'projects.tasks.list',
	'projects.tasks.update',
	'projects.tasksComments.create',
	'projects.tasksComments.delete',
	'projects.tasksComments.get',
	'projects.tasksComments.list',
	'projects.tasksComments.update',
	'projects.tasksExports.create',
	'projects.tasksSettingsTemplates.create',
	'projects.tasksSettingsTemplates.delete',
	'projects.tasksSettingsTemplates.get',
	'projects.tasksSettingsTemplates.list',
	'projects.tasksSettingsTemplates.update',
	'projects.tmsConcordance.create',
	'projects.translations.create',
	'projects.translations.delete',
	'projects.translations.deleteMany',
	'projects.translations.get',
	'projects.translations.list',
	'projects.translations.replace',
	'projects.translations.update',
	'projects.translations.validateQaChecks',
	'projects.translationsAlignment.create',
	'projects.translationsBuilds.create',
	'projects.translationsBuilds.delete',
	'projects.translationsBuilds.get',
	'projects.translationsBuilds.list',
	'projects.translationsBuildsDirectories.create',
	'projects.translationsBuildsDownload.get',
	'projects.translationsBuildsFiles.create',
	'projects.translationsExports.create',
	'projects.translationsImports.create',
	'projects.translationsImports.get',
	'projects.translationsImportsReport.get',
	'projects.translationsReplacements.create',
	'projects.translationsReplacements.get',
	'projects.translationsReplacementsMatches.list',
	'projects.translationsReplacementsReverts.create',
	'projects.translationsReplacementsReverts.get',
	'projects.translationsReplacementsReverts.list',
	'projects.translationsReplacementsRevertsSummary.get',
	'projects.translationsReplacementsSummary.get',
	'projects.update',
	'projects.votes.create',
	'projects.votes.delete',
	'projects.votes.get',
	'projects.votes.list',
	'projects.webhooks.create',
	'projects.webhooks.delete',
	'projects.webhooks.get',
	'projects.webhooks.list',
	'projects.webhooks.update',
	'projects.webhooksDeliveries.get',
	'projects.webhooksDeliveries.list',
	'projects.webhooksDeliveries.listAll',
	'projects.webhooksDeliveries.resend',
	'projects.webhooksTests.create',
	'storages.create',
	'storages.delete',
	'storages.get',
	'storages.list',
	'strings.list',
	'styleGuides.create',
	'styleGuides.delete',
	'styleGuides.get',
	'styleGuides.list',
	'styleGuides.update',
	'tms.concordance.create',
	'tms.create',
	'tms.delete',
	'tms.exports.create',
	'tms.exports.get',
	'tms.exportsDownload.get',
	'tms.get',
	'tms.imports.create',
	'tms.imports.get',
	'tms.list',
	'tms.segments.create',
	'tms.segments.delete',
	'tms.segments.deleteMany',
	'tms.segments.get',
	'tms.segments.list',
	'tms.segments.update',
	'tms.segments.updateMany',
	'tms.update',
	'translations.list',
	'user.list',
	'user.tasks.list',
	'user.tasks.update',
	'user.update',
	'users.aiFileTranslations.create',
	'users.aiFileTranslations.delete',
	'users.aiFileTranslations.get',
	'users.aiFileTranslationsDownload.get',
	'users.aiFileTranslationsTranslations.get',
	'users.aiPrompts.create',
	'users.aiPrompts.delete',
	'users.aiPrompts.get',
	'users.aiPrompts.list',
	'users.aiPrompts.update',
	'users.aiPromptsClones.create',
	'users.aiPromptsCompletions.create',
	'users.aiPromptsCompletions.delete',
	'users.aiPromptsCompletions.get',
	'users.aiPromptsCompletionsDownload.get',
	'users.aiPromptsFineTuningDatasets.create',
	'users.aiPromptsFineTuningDatasets.get',
	'users.aiPromptsFineTuningDatasetsDownload.get',
	'users.aiPromptsFineTuningJobs.create',
	'users.aiPromptsFineTuningJobs.get',
	'users.aiPromptsFineTuningJobs.list',
	'users.aiPromptsFineTuningJobsEvents.list',
	'users.aiProviders.create',
	'users.aiProviders.delete',
	'users.aiProviders.get',
	'users.aiProviders.list',
	'users.aiProviders.update',
	'users.aiProvidersGateway.create',
	'users.aiProvidersGateway.delete',
	'users.aiProvidersGateway.get',
	'users.aiProvidersGateway.replace',
	'users.aiProvidersGateway.update',
	'users.aiProvidersModels.list',
	'users.aiProvidersModels.listByProvider',
	'users.aiProvidersSupportedModels.list',
	'users.aiReports.create',
	'users.aiReports.get',
	'users.aiReportsDownload.get',
	'users.aiRequestLogs.list',
	'users.aiRequestLogsExports.create',
	'users.aiRequestLogsExports.get',
	'users.aiRequestLogsExportsDownload.get',
	'users.aiSettings.get',
	'users.aiSettings.update',
	'users.aiSettingsSnippets.create',
	'users.aiSettingsSnippets.delete',
	'users.aiSettingsSnippets.get',
	'users.aiSettingsSnippets.list',
	'users.aiSettingsSnippets.update',
	'users.aiTranslate.create',
	'users.aiUsageMembers.get',
	'users.aiUsageMembers.list',
	'users.reportsArchives.delete',
	'users.reportsArchives.get',
	'users.reportsArchives.list',
	'users.reportsArchivesExports.create',
	'users.reportsArchivesExports.get',
	'users.reportsArchivesExportsDownload.get',
	'users.reportsSettingsTemplates.create',
	'users.reportsSettingsTemplates.delete',
	'users.reportsSettingsTemplates.get',
	'users.reportsSettingsTemplates.list',
	'users.reportsSettingsTemplates.update',
	'users.securityLogs.get',
	'users.securityLogs.list',
	'users.tasks.list',
	'webhooks.create',
	'webhooks.delete',
	'webhooks.deliveries.get',
	'webhooks.deliveries.list',
	'webhooks.deliveries.listAll',
	'webhooks.deliveries.resend',
	'webhooks.get',
	'webhooks.list',
	'webhooks.tests.create',
	'webhooks.update',
] as const;

export type CrowdinOperationId = (typeof CROWDIN_OPERATION_IDS)[number];

/** A JSON Patch document as defined by <a href="https://tools.ietf.org/html/rfc6902#section-3" target="_blank">RFC 6902</a> */
export type CrowdinAccountManagerPatchInput =
	Array<CrowdinAccountManagerPatchOperationInput>;

/** A JSON Patch operation as defined by [RFC 6902](https://tools.ietf.org/html/rfc6902#section-4) */
export type CrowdinAccountManagerPatchOperationInput = {
	/** Patch operation to perform */
	op: 'add' | 'replace' | 'remove';
	/** A JSON Pointer as defined by <a href="https://tools.ietf.org/html/rfc6901" target="_blank">RFC 6901</a> */
	path:
		| '/projectIds'
		| '/tmIds'
		| '/glossaryIds'
		| '/styleGuideIds'
		| '/projectIds/-'
		| '/tmIds/-'
		| '/glossaryIds/-'
		| '/styleGuideIds/-'
		| '/projectIds/{projectId}'
		| '/tmIds/{tmId}'
		| '/glossaryIds/{glossaryId}'
		| '/styleGuideIds/{styleGuideId}';
};

export type CrowdinAdocFileFormatSettingsInput = {
	/** Defines whether to split long texts into smaller text segments. __Important!__ This option disables the possibility to upload existing translations for XML files when enabled. */
	contentSegmentation?: boolean;
	/** Storage Identifier. Get via [List Storages](#operation/api.storages.getMany). Storage identifier of the SRX segmentation rules file. Read more about [Custom Segmentation](https://support.crowdin.com/custom-segmentation/#segmentation-examples). */
	srxStorageId?: number;
	/** Skip Include Directives */
	excludeIncludeDirectives?: boolean;
	/** File format export pattern. Defines file name and path in resulting translations bundle __Note:__ Can't contain `: * ? " < > |` symbols */
	exportPattern?: string | null;
};

export type CrowdinAdocFileImportOptionsInput = {
	/** Skip Include Directives */
	excludeIncludeDirectives?: boolean;
};

export type CrowdinAdvisorInsightMetricInput = {
	key?: string;
	value?: number;
	unit?: 'percent' | 'count';
	threshold?: number | null;
	tone?: 'default' | 'success' | 'danger';
	/** What produced the metric. Omitted for metrics recorded before sources were tracked. */
	source?: 'deterministic' | 'ai' | 'app';
	/** Date when the metric was measured (ISO 8601). Omitted for metrics measured at the insight's top-level `checkedAt`. */
	checkedAt?: string | null;
};

/** A JSON Patch operation as defined by [RFC 6902](https://tools.ietf.org/html/rfc6902#section-4) */
export type CrowdinAdvisorInsightOperationInput = {
	/** Patch operation to perform */
	op: 'replace' | 'test';
	/** A JSON Pointer as defined by <a href="https://tools.ietf.org/html/rfc6901" target="_blank">RFC 6901</a> */
	path: '/isDismissed';
};

/** A JSON Patch document as defined by <a href="https://tools.ietf.org/html/rfc6902#section-3" target="_blank">RFC 6902</a> */
export type CrowdinAdvisorInsightPatchInput =
	Array<CrowdinAdvisorInsightOperationInput>;

export type CrowdinAdvisorInsightRecommendationInput = {
	id?: string;
	primary?: boolean;
	/** Parameters provided alongside the recommendation (e.g., `projectId`). Typically used to construct the recommendation's target URL. */
	params?: Record<string, CrowdinJsonValue>;
};

/** A JSON Patch operation as defined by [RFC 6902](https://tools.ietf.org/html/rfc6902#section-4) */
export type CrowdinAiCustomPlaceholderOperationInput = {
	/** Patch operation to perform */
	op: 'replace' | 'test';
	/** A JSON Pointer as defined by <a href="https://tools.ietf.org/html/rfc6901" target="_blank">RFC 6901</a> */
	path: '/description' | '/placeholder' | '/value';
};

/** A JSON Patch document as defined by <a href="https://tools.ietf.org/html/rfc6902#section-3" target="_blank">RFC 6902</a> */
export type CrowdinAiCustomPlaceholderPatchFormInput =
	Array<CrowdinAiCustomPlaceholderOperationInput>;

/** A JSON Patch operation as defined by [RFC 6902](https://tools.ietf.org/html/rfc6902#section-4) */
export type CrowdinAiPromptOperationInput = {
	/** Patch operation to perform */
	op: 'replace' | 'test';
	/** A JSON Pointer as defined by <a href="https://tools.ietf.org/html/rfc6901" target="_blank">RFC 6901</a> */
	path:
		| '/name'
		| '/action'
		| '/aiProviderId'
		| '/aiModelId'
		| '/enabledProjectIds'
		| '/config';
};

/** A JSON Patch document as defined by <a href="https://tools.ietf.org/html/rfc6902#section-3" target="_blank">RFC 6902</a> */
export type CrowdinAiPromptPatchInput = Array<CrowdinAiPromptOperationInput>;

/** A JSON Patch operation as defined by [RFC 6902](https://tools.ietf.org/html/rfc6902#section-4) */
export type CrowdinAiProviderOperationInput = {
	/** Patch operation to perform */
	op: 'replace' | 'test';
	/** A JSON Pointer as defined by <a href="https://tools.ietf.org/html/rfc6901" target="_blank">RFC 6901</a> */
	path:
		| '/name'
		| '/type'
		| '/credentials'
		| '/credentials/headers'
		| '/credentials/sendCustomHeadersOnly'
		| '/config'
		| '/isEnabled'
		| '/useSystemCredentials';
};

/** A JSON Patch document as defined by <a href="https://tools.ietf.org/html/rfc6902#section-3" target="_blank">RFC 6902</a> */
export type CrowdinAiProviderPatchInput =
	Array<CrowdinAiProviderOperationInput>;

/** The feature or channel that produced an AI request */
export type CrowdinAiRequestLogSourceActionInput =
	| 'ai_proxy'
	| 'ai_gateway'
	| 'ai_translate_strings'
	| 'ai_file_translate'
	| 'ai_prompt_completion'
	| 'pre_translate:manual'
	| 'pre_translate:workflow'
	| 'ai_alignment'
	| 'qa_check'
	| 'ai_suggestion'
	| 'advisor';

/** A JSON Patch operation as defined by [RFC 6902](https://tools.ietf.org/html/rfc6902#section-4) */
export type CrowdinAiSettingsOperationInput = {
	/** Patch operation to perform */
	op: 'replace' | 'remove' | 'test';
	/** A JSON Pointer as defined by <a href="https://tools.ietf.org/html/rfc6901" target="_blank">RFC 6901</a>. The `/perUserOverrides/{userId}` and `/perUserOverrides/{userId}/*` paths accept any positive integer for `{userId}`. Creating a new override requires `{userId}` to be a project member; this… */
	path:
		| '/preTranslationAiPromptId'
		| '/editorSuggestionAiPromptId'
		| '/qaCheckActionAiPromptId'
		| '/contextReviewAiPromptId'
		| '/dailyCostLimit'
		| '/monthlyCostLimit'
		| '/userDailyCostLimit'
		| '/userMonthlyCostLimit'
		| '/perUserOverrides/{userId}'
		| '/perUserOverrides/{userId}/costLimitMode'
		| '/perUserOverrides/{userId}/dailyCostLimit'
		| '/perUserOverrides/{userId}/monthlyCostLimit';
};

/** A JSON Patch document as defined by <a href="https://tools.ietf.org/html/rfc6902#section-3" target="_blank">RFC 6902</a> */
export type CrowdinAiSettingsPatchInput =
	Array<CrowdinAiSettingsOperationInput>;

export type CrowdinAndroidFileFormatSettingsInput = {
	/** Defines whether to split long texts into smaller text segments. __Important!__ This option disables the possibility to upload existing translations for XML files when enabled. */
	contentSegmentation?: boolean;
	/** Storage Identifier. Get via [List Storages](#operation/api.storages.getMany). Storage identifier of the SRX segmentation rules file. Read more about [Custom Segmentation](https://support.crowdin.com/custom-segmentation/#segmentation-examples). */
	srxStorageId?: number;
	/** File format export pattern. Defines file name and path in resulting translations bundle __Note:__ Can't contain `: * ? " < > |` symbols */
	exportPattern?: string | null;
};

export type CrowdinAndroidSystemStringsExporterSettingsSettingsInput = {
	/** Convert placeholders to Android format. */
	convertPlaceholders?: boolean;
	/** Сonvert simple line breaks (Enter) to \n (e.g. New\nLine). */
	convertLineBreaks?: boolean;
	/** Encloses strings with HTML tags in CDATA sections (e.g., `<b>Name</b>` > `<![CDATA[<b>Name</b>]]>`). Does not apply to strings with only `<xliff:g>` tags. */
	useCdataForStringsWithTags?: boolean;
};

/** Where the app is loaded from. Either Crowdin hosts the app in its own storage (`internal`) or the app is served from an external URL such as a local dev server (`external`). */
export type CrowdinApplicationBundleInput =
	| CrowdinApplicationBundleInternalInput
	| CrowdinApplicationBundleExternalInput;

export type CrowdinApplicationBundleExternalInput = {
	/** The app is served from an external URL (e.g. a local dev server). */
	mode: 'external';
	/** URL the app is served from; for local development this is your dev server, e.g. `http://localhost:8080/`. */
	url: string;
};

export type CrowdinApplicationBundleInternalInput = {
	/** The app is hosted by Crowdin in its own storage (no external URL). */
	mode: 'internal';
};

/** A JSON Patch operation as defined by [RFC 6902](https://tools.ietf.org/html/rfc6902#section-4) */
export type CrowdinApplicationConsentOperationInput = {
	/** Patch operation to perform */
	op: 'replace';
	/** A JSON Pointer identifying the field to replace. Supported paths: `/status`, `/scopes`. */
	path: '/status' | '/scopes';
	/** The value to set at `path`. A status string (`granted`/`denied`) for `/status`, or an array of scope identifiers for `/scopes`. */
	value: 'granted' | 'denied' | Array<string>;
};

/** A JSON Patch document as defined by <a href="https://tools.ietf.org/html/rfc6902#section-3" target="_blank">RFC 6902</a> */
export type CrowdinApplicationConsentPatchInput =
	Array<CrowdinApplicationConsentOperationInput>;

/** A JSON Patch operation as defined by [RFC 6902](https://tools.ietf.org/html/rfc6902#section-4) */
export type CrowdinApplicationCreditSettingsOperationInput = {
	/** `replace` or `add` for the limit paths, where `add` works as `replace`. For a per-user override: `replace` or `remove` on its field paths, `remove` on `/perUserOverrides/{userId}` to delete the whole override */
	op: 'replace' | 'add' | 'remove';
	/** A JSON Pointer as defined by <a href="https://tools.ietf.org/html/rfc6901" target="_blank">RFC 6901</a>. `{userId}` is a positive integer. Creating a new override requires the user to be a member; editing or removing an existing one does not. Removing a field of an override re-validates the override */
	path:
		| '/dailyCostLimit'
		| '/monthlyCostLimit'
		| '/userDailyCostLimit'
		| '/userMonthlyCostLimit'
		| '/perUserOverrides/{userId}'
		| '/perUserOverrides/{userId}/costLimitMode'
		| '/perUserOverrides/{userId}/dailyCostLimit'
		| '/perUserOverrides/{userId}/monthlyCostLimit';
	/** Required for `replace`. A limit in USD up to 99999999.99, where `null` removes the limit and `0` blocks spending (a per-user override limit must be above `0`), or a `costLimitMode`: `custom`, `blocked` or `unlimited` */
	value?: (number | 'custom' | 'blocked' | 'unlimited') | null;
};

/** A JSON Patch document as defined by <a href="https://tools.ietf.org/html/rfc6902#section-3" target="_blank">RFC 6902</a> */
export type CrowdinApplicationCreditSettingsPatchInput =
	Array<CrowdinApplicationCreditSettingsOperationInput>;

export type CrowdinApplicationDefaultPermissionsInput = {
	/** Which users the app is available to by default */
	user?: 'owner' | 'managers' | 'all' | 'guests';
	/** Which projects the app is available in by default */
	project?: 'own' | 'restricted';
};

/** A JSON Patch operation as defined by [RFC 6902](https://tools.ietf.org/html/rfc6902#section-4) */
export type CrowdinApplicationInstallationOperationInput = {
	/** Patch operation to perform */
	op: 'replace';
	/** A JSON Pointer as defined by [RFC 6901](https://tools.ietf.org/html/rfc6901) identifying the field to replace. Supported paths: - `/permissions` and `/modules/{moduleKey}/permissions` (where `{moduleKey}` is a module key from the manifest) - available for any installation. - `/appFile` - an app… */
	path: string;
	/** The value to set at `path`. Its type depends on the `path` being replaced: - `/permissions` and `/modules/{moduleKey}/permissions` - a permissions object (see `ApplicationInstallationReplaceValue`). - `/appFile` - an object with the `storageId` of the app file, e.g. `{"storageId": 12}`. Get it… */
	value:
		| string
		| Array<string>
		| Record<string, CrowdinJsonValue>
		| CrowdinApplicationInstallationReplaceValueInput;
};

/** A JSON Patch document as defined by <a href="https://tools.ietf.org/html/rfc6902#section-3" target="_blank">RFC 6902</a> */
export type CrowdinApplicationInstallationPatchInput =
	Array<CrowdinApplicationInstallationOperationInput>;

export type CrowdinApplicationInstallationReplaceValueInput = {
	user?: CrowdinApplicationInstallationReplaceValueUserInput;
	project?: CrowdinApplicationInstallationReplaceValueProjectInput;
};

/** Available only for application permissions */
export type CrowdinApplicationInstallationReplaceValueProjectInput = {
	/** Select the projects where users will be able to use the app * `own` - All projects (Enterprise) / Projects you own * `restricted` - Selected projects */
	value?: 'own' | 'restricted';
	ids?: Array<number>;
};

export type CrowdinApplicationInstallationReplaceValueUserInput = {
	/** Select the users that will be able to use the app: * `owner` - Only organization admins (Enterprise) / All project members * `managers` - Organization admins, project managers and developers * `all` - All users in the organization projects * `guests` - All users, including guests… */
	value?: 'owner' | 'managers' | 'all' | 'guests' | 'restricted';
	/** Set the user ids or empty array */
	ids?: Array<number>;
};

/** Any JSON value except `null` - a string, number, boolean, array or object. Up to 245760 bytes (240 KiB) when serialized */
export type CrowdinApplicationKvRecordDataInput =
	| string
	| number
	| boolean
	| Record<string, CrowdinJsonValue>
	| Array<CrowdinJsonValue>;

/** A JSON Patch operation as defined by [RFC 6902](https://tools.ietf.org/html/rfc6902#section-4) */
export type CrowdinApplicationKvRecordOperationInput = {
	/** Patch operation to perform */
	op: 'replace';
	/** A JSON Pointer identifying the field to replace. Supported paths: `/value`, `/ttl`. `/key` and `/secret` are immutable - delete the record and create a new one instead. */
	path: '/value' | '/ttl';
	/** The value to set at `path`. Any JSON value (string, number, boolean, array or object) for `/value`; a TTL in seconds (60-31536000) or `null` to remove the TTL for `/ttl`. */
	value: CrowdinApplicationKvRecordDataInput | number | null;
};

/** A JSON Patch document as defined by <a href="https://tools.ietf.org/html/rfc6902#section-3" target="_blank">RFC 6902</a> */
export type CrowdinApplicationKvRecordPatchInput =
	Array<CrowdinApplicationKvRecordOperationInput>;

/** The inline manifest that declares the app - the same document install-from-URL fetches from `url`. Supported only for serverless apps - apps that run entirely in the browser with no backend (no `baseUrl`). */
export type CrowdinApplicationManifestInput = {
	/** Display name of the application */
	name: string;
	/** Short description of what the application does */
	description?: string;
	/** Relative URL (within the application bundle) of the application logo */
	logo?: string;
	/** OAuth scopes granted to the app for host-proxied Crowdin API calls. Available scopes: `*`, `language`, `user`, `team`, `notification`, `custom_language`, `group`, `tm`, `glossary`, `style-guide`, `mt`, `ai`, `ai.provider`, `ai.prompt`, `ai.proxy`, `ai.translate`, `automation`, `automation.rule`,… */
	scopes?: Array<string>;
	/** Whether the app is offered in string-based projects (in addition to file-based projects). */
	stringBasedAvailable?: boolean;
	/** UI module definitions: an object whose keys are UI module types and whose values are arrays of module definitions.<br><br>`url` is not allowed (these apps have no `baseUrl`).<br><br>Allowed module types: `editor-right-panel`, `editor-translations-panel`, `editor-asset-panel`,… */
	modules: {
		[key: string]: Array<CrowdinApplicationManifestModuleDefinitionInput>;
	};
	default_permissions?: CrowdinApplicationDefaultPermissionsInput;
	bundle?: CrowdinApplicationBundleInput;
};

/** A UI module definition for an application. */
export type CrowdinApplicationManifestModuleDefinitionInput = {
	/** Unique module key within the app (3-255 chars; Latin letters, digits, `-` and `_` only) */
	key: string;
	/** Display name of the module */
	name: string;
	/** Relative URL (within the application bundle) of the module logo. Defaults to the application logo when omitted */
	logo?: string;
	/** Short description of the module */
	description?: string;
	/** Crowdin editions the module is enabled in: `crowdin`, `crowdin-enterprise`. When omitted, the module is enabled in every edition its module type supports. Some module types are edition-specific (for example, `organization-menu` is Crowdin Enterprise only and `profile-settings-menu` is Crowdin… */
	environments?: Array<'crowdin' | 'crowdin-enterprise'>;
	permissions?: CrowdinApplicationsInstallationsModulesModulePermissionsInput;
};

/** A JSON Patch operation as defined by [RFC 6902](https://tools.ietf.org/html/rfc6902#section-4) */
export type CrowdinApplicationModuleOrderOperationInput = {
	/** Patch operation to perform */
	op: 'replace';
	/** A JSON Pointer as defined by [RFC 6901](https://tools.ietf.org/html/rfc6901) */
	path: '/order';
	/** Sort key of the module among file processors of the same type in the project. Modules run in ascending `order`; modules with equal `order` run in installation order. Minimum is `1` */
	value: number;
};

/** A JSON Patch document as defined by [RFC 6902](https://tools.ietf.org/html/rfc6902#section-3) */
export type CrowdinApplicationModuleOrderPatchInput =
	Array<CrowdinApplicationModuleOrderOperationInput>;

export type CrowdinArbFileFormatSettingsInput = {
	/** Defines whether to split long texts into smaller text segments. __Important!__ This option disables the possibility to upload existing translations for ARB files when enabled. */
	contentSegmentation?: boolean;
	/** Storage Identifier. Get via [List Storages](#operation/api.storages.getMany). Storage identifier of the SRX segmentation rules file. Read more about [Custom Segmentation](https://support.crowdin.com/custom-segmentation/#segmentation-examples). */
	srxStorageId?: number;
	/** File format export pattern. Defines file name and path in resulting translations bundle __Note:__ Can't contain `: * ? " < > |` symbols */
	exportPattern?: string | null;
};

/** A JSON Patch document as defined by [RFC 6902](https://tools.ietf.org/html/rfc6902#section-3) */
export type CrowdinBillingSettingsPatchInput =
	Array<CrowdinBillingSettingsPatchOperationInput>;

/** A JSON Patch `Replace` operation as defined by [RFC 6902](https://tools.ietf.org/html/rfc6902#section-4.3) */
export type CrowdinBillingSettingsPatchOperationInput = {
	/** Patch operation to perform */
	op: 'replace';
	/** A JSON Pointer as defined by [RFC 6901](https://tools.ietf.org/html/rfc6901) */
	path: '/emails' | '/balanceThreshold' | '/dailyCdnSpendingThreshold';
};

/** A JSON Patch operation as defined by [RFC 6902](https://tools.ietf.org/html/rfc6902#section-4) */
export type CrowdinBranchOperationInput = {
	/** Patch operation to perform */
	op: 'replace' | 'test';
	/** A JSON Pointer as defined by <a href="https://tools.ietf.org/html/rfc6901" target="_blank">RFC 6901</a> */
	path: '/name' | '/title' | '/exportPattern' | '/priority';
};

/** A JSON Patch document as defined by <a href="https://tools.ietf.org/html/rfc6902#section-3" target="_blank">RFC 6902</a> */
export type CrowdinBranchPatchInput = Array<CrowdinBranchOperationInput>;

/** A JSON Patch operation as defined by [RFC 6902](https://tools.ietf.org/html/rfc6902#section-4) */
export type CrowdinBundleOperationInput = {
	/** Patch operation to perform */
	op: 'replace' | 'test';
	/** A JSON Pointer as defined by <a href="https://tools.ietf.org/html/rfc6901" target="_blank">RFC 6901</a> */
	path:
		| '/name'
		| '/format'
		| '/sourcePatterns'
		| '/ignorePatterns'
		| '/exportPattern'
		| '/isMultilingual'
		| '/includeProjectSourceLanguage'
		| '/sourceLanguageExportPattern'
		| '/includeInContextPseudoLanguage'
		| '/labelIds'
		| '/excludeLabelIds'
		| '/labelMatchRule'
		| '/excludeLabelMatchRule';
};

/** A JSON Patch document as defined by <a href="https://tools.ietf.org/html/rfc6902#section-3" target="_blank">RFC 6902</a> */
export type CrowdinBundlePatchInput = Array<CrowdinBundleOperationInput>;

export type CrowdinChromeFileFormatSettingsInput = {
	/** Defines whether to split long texts into smaller text segments. __Important!__ This option disables the possibility to upload existing translations for Chrome files when enabled. */
	contentSegmentation?: boolean;
	/** Storage Identifier. Get via [List Storages](#operation/api.storages.getMany). Storage identifier of the SRX segmentation rules file. Read more about [Custom Segmentation](https://support.crowdin.com/custom-segmentation/#segmentation-examples). */
	srxStorageId?: number;
	/** File format export pattern. Defines file name and path in resulting translations bundle __Note:__ Can't contain `: * ? " < > |` symbols */
	exportPattern?: string | null;
};

/** Concept Languages Details */
export type CrowdinConceptUpdateLanguagesDetailsInput = {
	/** Language Identifier. Get via [List Supported Languages](#operation/api.languages.getMany) */
	languageId: string;
	/** Some definition */
	definition: string;
	/** Any kind of note, such as a usage note, explanation, or instruction. */
	note?: string;
};

export type CrowdinCrowdinRolePermissionInput = {
	/** Role name. `translator`, `proofreader` or `language_coordinator` __Note:__ In projects with a custom workflow, proofreaders are always assigned to the last proofreading step. */
	name?: string;
	/** Role permission configuration */
	permissions?: {
		/** `true` or `false`. `true` means that user will have access to all languages */
		allLanguages?: boolean;
		/** needed if `allLanguages` equal `false` */
		languagesAccess?: {
			/** Language Identifier. Get via [Project Target Languages](#operation/api.projects.get) */
			it?: {
				/** Must be set to `true` */
				allContent?: boolean;
			};
			/** Language Identifier. Get via [Project Target Languages](#operation/api.projects.get) */
			uk?: {
				/** Must be set to `true` */
				allContent?: boolean;
			};
		};
	};
};

/** Task assignees. */
export type CrowdinCrowdinTaskAssigneeInput = {
	/** Project Member Identifier. Get via [List Project Members](#operation/api.projects.members.getMany) */
	id: number;
	/** Defines how many words (starting from 1) are assigned to each task assignee * * __Note:__ Can be used only when 'splitContent' parameter is specified */
	wordsCount?: number;
};

export type CrowdinCsvFileFormatSettingsInput = {
	/** Defines whether to split long texts into smaller text segments. __Important!__ This option disables the possibility to upload existing translations for CSV files when enabled. */
	contentSegmentation?: boolean;
	/** Storage Identifier. Get via [List Storages](#operation/api.storages.getMany). Storage identifier of the SRX segmentation rules file. Read more about [Custom Segmentation](https://support.crowdin.com/custom-segmentation/#segmentation-examples). */
	srxStorageId?: number;
	/** File format export pattern. Defines file name and path in resulting translations bundle __Note:__ Can't contain `: * ? " < > |` symbols */
	exportPattern?: string | null;
};

/** A JSON Patch operation as defined by [RFC 6902](https://tools.ietf.org/html/rfc6902#section-4) */
export type CrowdinCustomLanguageOperationInput = {
	/** Patch operation to perform */
	op: 'replace' | 'test';
	/** A JSON Pointer as defined by <a href="https://tools.ietf.org/html/rfc6901" target="_blank">RFC 6901</a> */
	path:
		| '/name'
		| '/textDirection'
		| '/pluralCategoryNames'
		| '/threeLettersCode'
		| '/localeCode'
		| '/dialectOf';
};

/** A JSON Patch document as defined by <a href="https://tools.ietf.org/html/rfc6902#section-3" target="_blank">RFC 6902</a> */
export type CrowdinCustomLanguagePatchInput =
	Array<CrowdinCustomLanguageOperationInput>;

/** A JSON Patch operation as defined by [RFC 6902](https://tools.ietf.org/html/rfc6902#section-4) */
export type CrowdinDictionaryOperationInput = {
	/** Patch operation to perform */
	op: 'remove' | 'add';
	/** A JSON Pointer as defined by <a href="https://tools.ietf.org/html/rfc6901" target="_blank">RFC 6901</a> __Note:__ To delete multiple words with one request, please specify the word indexes in reverse order. */
	path: '/words' | '/words/{wordIndex}';
	/** Required for the `add` operation: a word for `/words/{wordIndex}`, a list of words for `/words` that replaces the whole list */
	value?: string | Array<string>;
};

/** A JSON Patch document as defined by <a href="https://tools.ietf.org/html/rfc6902#section-3" target="_blank">RFC 6902</a> */
export type CrowdinDictionaryPatchInput =
	Array<CrowdinDictionaryOperationInput>;

/** A JSON Patch operation as defined by [RFC 6902](https://tools.ietf.org/html/rfc6902#section-4) */
export type CrowdinDirectoryOperationInput = {
	/** Patch operation to perform */
	op: 'replace' | 'remove' | 'test';
	/** A JSON Pointer as defined by <a href="https://tools.ietf.org/html/rfc6901" target="_blank">RFC 6901</a> */
	path:
		| '/branchId'
		| '/directoryId'
		| '/name'
		| '/title'
		| '/exportPattern'
		| '/priority';
};

/** A JSON Patch document as defined by <a href="https://tools.ietf.org/html/rfc6902#section-3" target="_blank">RFC 6902</a> */
export type CrowdinDirectoryPatchInput = Array<CrowdinDirectoryOperationInput>;

/** A JSON Patch document as defined by [RFC 6902](https://tools.ietf.org/html/rfc6902#section-3) */
export type CrowdinDiscussionPatchInput =
	Array<CrowdinDiscussionPatchOperationInput>;

/** A JSON Patch operation as defined by [RFC 6902](https://tools.ietf.org/html/rfc6902#section-4) */
export type CrowdinDiscussionPatchOperationInput = {
	/** Patch operation to perform */
	op: 'replace';
	/** A JSON Pointer as defined by [RFC 6901](https://tools.ietf.org/html/rfc6901) */
	path: '/title' | '/status' | '/isMuted';
};

/** A JSON Patch operation as defined by [RFC 6902](https://tools.ietf.org/html/rfc6902#section-4) */
export type CrowdinDiscussionReplyOperationInput = {
	/** Patch operation to perform */
	op: 'replace';
	/** A JSON Pointer as defined by [RFC 6901](https://tools.ietf.org/html/rfc6901) */
	path: '/text';
	/** New reply text in Markdown, up to 16000 characters */
	value: string;
};

/** A JSON Patch document as defined by [RFC 6902](https://tools.ietf.org/html/rfc6902#section-3) */
export type CrowdinDiscussionReplyPatchInput =
	Array<CrowdinDiscussionReplyOperationInput>;

/** A JSON Patch operation as defined by [RFC 6902](https://tools.ietf.org/html/rfc6902#section-4) */
export type CrowdinDistributionOperationInput = {
	/** Patch operation to perform */
	op: 'replace' | 'test';
	/** A JSON Pointer as defined by <a href="https://tools.ietf.org/html/rfc6901" target="_blank">RFC 6901</a> */
	path: '/exportMode' | '/name' | '/fileIds' | '/bundleIds';
};

/** A JSON Patch document as defined by <a href="https://tools.ietf.org/html/rfc6902#section-3" target="_blank">RFC 6902</a> */
export type CrowdinDistributionPatchInput =
	Array<CrowdinDistributionOperationInput>;

export type CrowdinDitaFileFormatSettingsInput = {
	/** Defines whether to split long texts into smaller text segments. __Important!__ This option disables the possibility to upload existing translations for XML files when enabled. */
	contentSegmentation?: boolean;
	/** Storage Identifier. Get via [List Storages](#operation/api.storages.getMany). Storage identifier of the SRX segmentation rules file. Read more about [Custom Segmentation](https://support.crowdin.com/custom-segmentation/#segmentation-examples). */
	srxStorageId?: number;
	/** File format export pattern. Defines file name and path in resulting translations bundle __Note:__ Can't contain `: * ? " < > |` symbols */
	exportPattern?: string | null;
};

export type CrowdinDocxFileExportOptionsInput =
	CrowdinGeneralFileExportOptionsInput & {
		/** When checked, run properties in the exported document are minified against the style definitions instead of being kept verbatim. */
		allowWordStyleOptimization?: boolean;
		/** When checked, excludes colored text runs inside a spreadsheet cell from translation. __Note:__ Applied when the file is parsed, even though it is set through `exportOptions` */
		translateExcelExcludeColors?: boolean;
	};

export type CrowdinDocxFileFormatSettingsInput = {
	/** When checked, strips additional formatting tags related to text spacing. __Note:__ Works only for files with the following extensions: *.docx, *.dotx, *.docm, *.dotm, *.xlsx, *.xltx, *.xlsm, *.xltm, *.pptx, *.potx, *.ppsx, *.pptm, *.potm, *.ppsm */
	cleanTagsAggressively?: boolean;
	/** When checked, exposes hidden text for translation. __Note:__ Works only for files with the following extensions: *.docx, *.dotx, *.docm, *.dotm */
	translateHiddenText?: boolean;
	/** When checked, exposes hidden hyperlinks for translation. __Note:__ Works only for files with the following extensions: *.docx, *.dotx, *.docm, *.dotm, *.pptx, *.potx, *.ppsx, *.pptm, *.potm, *.ppsm */
	translateHyperlinkUrls?: boolean;
	/** When checked, exposes hidden rows and columns for translation. __Note:__ Works only for files with the following extensions: *.xlsx, *.xltx, *.xlsm, *.xltm */
	translateHiddenRowsAndColumns?: boolean;
	/** When checked, expose slide notes for translation. __Note:__ Works only for files with the following extensions: *.pptx, *.potx, *.ppsx, *.pptm, *.potm, *.ppsm */
	importNotes?: boolean;
	/** When checked, exposes hidden slides for translation. __Note:__ Works only for files with the following extensions: *.pptx, *.potx, *.ppsx, *.pptm, *.potm, *.ppsm */
	importHiddenSlides?: boolean;
	/** Defines whether to split long texts into smaller text segments. __Important!__ This option disables the possibility to upload existing translations for XML files when enabled. */
	contentSegmentation?: boolean;
	/** Storage Identifier. Get via [List Storages](#operation/api.storages.getMany). Storage identifier of the SRX segmentation rules file. Read more about [Custom Segmentation](https://support.crowdin.com/custom-segmentation/#segmentation-examples). */
	srxStorageId?: number;
	/** File format export pattern. Defines file name and path in resulting translations bundle __Note:__ Can't contain `: * ? " < > |` symbols */
	exportPattern?: string | null;
	/** When checked, exposes document properties such as title, subject, and creator for translation. __Note:__ Works only for files with the following extensions: *.docx, *.dotx, *.docm, *.dotm, *.xlsx, *.xltx, *.xlsm, *.xltm */
	translateDocProperties?: boolean;
	/** When checked, exposes comments for translation. __Note:__ Works only for files with the following extensions: *.docx, *.dotx, *.docm, *.dotm, *.xlsx, *.xltx, *.xlsm, *.xltm */
	translateComments?: boolean;
	/** When checked, formatting that differs only in whitespace no longer produces separate tags. __Note:__ Can be set only when `cleanTagsAggressively` is enabled */
	ignoreWhitespaceStyles?: boolean;
	/** When checked, a tab inside a text run is exposed as a character instead of a tag. */
	addTabAsCharacter?: boolean;
	/** When checked, a line break inside a text run is exposed as `lineSeparatorReplacement` instead of a tag. */
	addLineSeparatorAsCharacter?: boolean;
	/** Character that replaces a line break when `addLineSeparatorAsCharacter` is enabled. __Note:__ Must be exactly one character */
	lineSeparatorReplacement?: string;
	/** When checked, a non-breaking hyphen is exposed as a character instead of a tag. */
	replaceNoBreakHyphenTag?: boolean;
	/** When checked, soft hyphens are removed instead of being exposed as tags. */
	ignoreSoftHyphenTag?: boolean;
	/** Word complex field types whose text is exposed for translation. __Note:__ `HYPERLINK` is always extracted and can't be removed */
	complexFieldDefinitionsToExtract?: Array<string>;
	/** When checked, exposes headers and footers for translation. __Note:__ Works only for files with the following extensions: *.docx, *.dotx, *.docm, *.dotm */
	translateWordHeadersFooters?: boolean;
	/** When checked, exposes the name of a shape or image for translation. __Note:__ Works only for files with the following extensions: *.docx, *.dotx, *.docm, *.dotm, *.pptx, *.potx, *.ppsx, *.pptm, *.potm, *.ppsm */
	translateWordGraphicName?: boolean;
	/** When checked, exposes the alternative text of a shape or image for translation. __Note:__ Works only for files with the following extensions: *.docx, *.dotx, *.docm, *.dotm, *.pptx, *.potx, *.ppsx, *.pptm, *.potm, *.ppsm */
	translateWordGraphicDescription?: boolean;
	/** When checked, excludes text whose font color falls between `wordFontColorsMinIgnoranceThreshold` and `wordFontColorsMaxIgnoranceThreshold` from translation. __Note:__ Works only for files with the following extensions: *.docx, *.dotx, *.docm, *.dotm */
	ignoreWordFontColors?: boolean;
	/** Darkest font color ignored when `ignoreWordFontColors` is enabled, as six hexadecimal digits with an optional leading hash. Empty means black. Must not be lighter than `wordFontColorsMaxIgnoranceThreshold` in any color channel. __Note:__ Works only for files with the following extensions:… */
	wordFontColorsMinIgnoranceThreshold?: string;
	/** Lightest font color ignored when `ignoreWordFontColors` is enabled, as six hexadecimal digits with an optional leading hash. Empty means white. __Note:__ Works only for files with the following extensions: *.docx, *.dotx, *.docm, *.dotm */
	wordFontColorsMaxIgnoranceThreshold?: string;
	/** Paragraph style names singled out by `translateWordInExcludeStyleMode`, for example `Heading1`. __Note:__ Works only for files with the following extensions: *.docx, *.dotx, *.docm, *.dotm */
	excludeWordStyles?: Array<string>;
	/** How `excludeWordStyles` is read. If `true`, the listed styles are excluded from translation; if `false`, only they are translated. __Note:__ Works only for files with the following extensions: *.docx, *.dotx, *.docm, *.dotm */
	translateWordInExcludeStyleMode?: boolean;
	/** Word highlight colors singled out by `translateWordInExcludeHighlightMode`. One of: `black`, `blue`, `cyan`, `green`, `magenta`, `red`, `yellow`, `white`, `darkBlue`, `darkCyan`, `darkGreen`, `darkMagenta`, `darkRed`, `darkYellow`, `darkGray`, `lightGray`, `none`. __Note:__ Works only for files… */
	wordHighlightColors?: Array<string>;
	/** How `wordHighlightColors` is read. If `true`, text with the listed highlights is excluded from translation; if `false`, only it is translated. __Note:__ Works only for files with the following extensions: *.docx, *.dotx, *.docm, *.dotm */
	translateWordInExcludeHighlightMode?: boolean;
	/** When checked, excludes text whose color is listed in `wordExcludedColors` from translation. __Note:__ Works only for files with the following extensions: *.docx, *.dotx, *.docm, *.dotm */
	translateWordExcludeColors?: boolean;
	/** Text colors excluded from translation when `translateWordExcludeColors` is enabled, each six hexadecimal digits with an optional leading hash. __Note:__ Works only for files with the following extensions: *.docx, *.dotx, *.docm, *.dotm */
	wordExcludedColors?: Array<string>;
	/** When checked, a cell whose text is shared with another cell is exposed once for translation. __Note:__ Works only for files with the following extensions: *.xlsx, *.xltx, *.xlsm, *.xltm */
	translateExcelCellsCopied?: boolean;
	/** When checked, exposes worksheet names for translation. __Note:__ Works only for files with the following extensions: *.xlsx, *.xltx, *.xlsm, *.xltm */
	translateExcelSheetNames?: boolean;
	/** Cell fill colors whose cells are excluded from translation, each the six-digit RGB with an optional leading hash, not the eight-digit ARGB stored in the file. __Note:__ Works only for files with the following extensions: *.xlsx, *.xltx, *.xlsm, *.xltm */
	excelExcludedColors?: Array<string>;
	/** When checked, exposes text inside SmartArt and diagram data for translation. __Note:__ Works only for files with the following extensions: *.xlsx, *.xltx, *.xlsm, *.xltm */
	translateExcelDiagramData?: boolean;
	/** When checked, exposes text inside drawings and shapes on a worksheet for translation. __Note:__ Works only for files with the following extensions: *.xlsx, *.xltx, *.xlsm, *.xltm */
	translateExcelDrawings?: boolean;
	/** When checked, run properties in the exported document are minified against the style definitions instead of being kept verbatim. */
	allowWordStyleOptimization?: boolean;
	/** When checked, excludes colored text runs inside a spreadsheet cell from translation. __Note:__ Applied when the file is parsed, even though it is set through `exportOptions` */
	translateExcelExcludeColors?: boolean;
};

export type CrowdinDocxFileImportOptionsInput = {
	/** When checked, strips additional formatting tags related to text spacing. __Note:__ Works only for files with the following extensions: *.docx, *.dotx, *.docm, *.dotm, *.xlsx, *.xltx, *.xlsm, *.xltm, *.pptx, *.potx, *.ppsx, *.pptm, *.potm, *.ppsm */
	cleanTagsAggressively?: boolean;
	/** When checked, exposes hidden text for translation. __Note:__ Works only for files with the following extensions: *.docx, *.dotx, *.docm, *.dotm */
	translateHiddenText?: boolean;
	/** When checked, exposes hidden hyperlinks for translation. __Note:__ Works only for files with the following extensions: *.docx, *.dotx, *.docm, *.dotm, *.pptx, *.potx, *.ppsx, *.pptm, *.potm, *.ppsm */
	translateHyperlinkUrls?: boolean;
	/** When checked, exposes hidden rows and columns for translation. __Note:__ Works only for files with the following extensions: *.xlsx, *.xltx, *.xlsm, *.xltm */
	translateHiddenRowsAndColumns?: boolean;
	/** When checked, expose slide notes for translation. __Note:__ Works only for files with the following extensions: *.pptx, *.potx, *.ppsx, *.pptm, *.potm, *.ppsm */
	importNotes?: boolean;
	/** When checked, exposes hidden slides for translation. __Note:__ Works only for files with the following extensions: *.pptx, *.potx, *.ppsx, *.pptm, *.potm, *.ppsm */
	importHiddenSlides?: boolean;
	/** Defines whether to split long texts into smaller text segments. __Important!__ This option disables the possibility to upload existing translations for XML files when enabled. */
	contentSegmentation?: boolean;
	/** Storage Identifier. Get via [List Storages](#operation/api.storages.getMany). Storage identifier of the SRX segmentation rules file. Read more about [Custom Segmentation](https://support.crowdin.com/custom-segmentation/#segmentation-examples). */
	srxStorageId?: number;
	/** When checked, exposes document properties such as title, subject, and creator for translation. __Note:__ Works only for files with the following extensions: *.docx, *.dotx, *.docm, *.dotm, *.xlsx, *.xltx, *.xlsm, *.xltm */
	translateDocProperties?: boolean;
	/** When checked, exposes comments for translation. __Note:__ Works only for files with the following extensions: *.docx, *.dotx, *.docm, *.dotm, *.xlsx, *.xltx, *.xlsm, *.xltm */
	translateComments?: boolean;
	/** When checked, formatting that differs only in whitespace no longer produces separate tags. __Note:__ Can be set only when `cleanTagsAggressively` is enabled */
	ignoreWhitespaceStyles?: boolean;
	/** When checked, a tab inside a text run is exposed as a character instead of a tag. */
	addTabAsCharacter?: boolean;
	/** When checked, a line break inside a text run is exposed as `lineSeparatorReplacement` instead of a tag. */
	addLineSeparatorAsCharacter?: boolean;
	/** Character that replaces a line break when `addLineSeparatorAsCharacter` is enabled. __Note:__ Must be exactly one character */
	lineSeparatorReplacement?: string;
	/** When checked, a non-breaking hyphen is exposed as a character instead of a tag. */
	replaceNoBreakHyphenTag?: boolean;
	/** When checked, soft hyphens are removed instead of being exposed as tags. */
	ignoreSoftHyphenTag?: boolean;
	/** Word complex field types whose text is exposed for translation. __Note:__ `HYPERLINK` is always extracted and can't be removed */
	complexFieldDefinitionsToExtract?: Array<string>;
	/** When checked, exposes headers and footers for translation. __Note:__ Works only for files with the following extensions: *.docx, *.dotx, *.docm, *.dotm */
	translateWordHeadersFooters?: boolean;
	/** When checked, exposes the name of a shape or image for translation. __Note:__ Works only for files with the following extensions: *.docx, *.dotx, *.docm, *.dotm, *.pptx, *.potx, *.ppsx, *.pptm, *.potm, *.ppsm */
	translateWordGraphicName?: boolean;
	/** When checked, exposes the alternative text of a shape or image for translation. __Note:__ Works only for files with the following extensions: *.docx, *.dotx, *.docm, *.dotm, *.pptx, *.potx, *.ppsx, *.pptm, *.potm, *.ppsm */
	translateWordGraphicDescription?: boolean;
	/** When checked, excludes text whose font color falls between `wordFontColorsMinIgnoranceThreshold` and `wordFontColorsMaxIgnoranceThreshold` from translation. __Note:__ Works only for files with the following extensions: *.docx, *.dotx, *.docm, *.dotm */
	ignoreWordFontColors?: boolean;
	/** Darkest font color ignored when `ignoreWordFontColors` is enabled, as six hexadecimal digits with an optional leading hash. Empty means black. Must not be lighter than `wordFontColorsMaxIgnoranceThreshold` in any color channel. __Note:__ Works only for files with the following extensions:… */
	wordFontColorsMinIgnoranceThreshold?: string;
	/** Lightest font color ignored when `ignoreWordFontColors` is enabled, as six hexadecimal digits with an optional leading hash. Empty means white. __Note:__ Works only for files with the following extensions: *.docx, *.dotx, *.docm, *.dotm */
	wordFontColorsMaxIgnoranceThreshold?: string;
	/** Paragraph style names singled out by `translateWordInExcludeStyleMode`, for example `Heading1`. __Note:__ Works only for files with the following extensions: *.docx, *.dotx, *.docm, *.dotm */
	excludeWordStyles?: Array<string>;
	/** How `excludeWordStyles` is read. If `true`, the listed styles are excluded from translation; if `false`, only they are translated. __Note:__ Works only for files with the following extensions: *.docx, *.dotx, *.docm, *.dotm */
	translateWordInExcludeStyleMode?: boolean;
	/** Word highlight colors singled out by `translateWordInExcludeHighlightMode`. One of: `black`, `blue`, `cyan`, `green`, `magenta`, `red`, `yellow`, `white`, `darkBlue`, `darkCyan`, `darkGreen`, `darkMagenta`, `darkRed`, `darkYellow`, `darkGray`, `lightGray`, `none`. __Note:__ Works only for files… */
	wordHighlightColors?: Array<string>;
	/** How `wordHighlightColors` is read. If `true`, text with the listed highlights is excluded from translation; if `false`, only it is translated. __Note:__ Works only for files with the following extensions: *.docx, *.dotx, *.docm, *.dotm */
	translateWordInExcludeHighlightMode?: boolean;
	/** When checked, excludes text whose color is listed in `wordExcludedColors` from translation. __Note:__ Works only for files with the following extensions: *.docx, *.dotx, *.docm, *.dotm */
	translateWordExcludeColors?: boolean;
	/** Text colors excluded from translation when `translateWordExcludeColors` is enabled, each six hexadecimal digits with an optional leading hash. __Note:__ Works only for files with the following extensions: *.docx, *.dotx, *.docm, *.dotm */
	wordExcludedColors?: Array<string>;
	/** When checked, a cell whose text is shared with another cell is exposed once for translation. __Note:__ Works only for files with the following extensions: *.xlsx, *.xltx, *.xlsm, *.xltm */
	translateExcelCellsCopied?: boolean;
	/** When checked, exposes worksheet names for translation. __Note:__ Works only for files with the following extensions: *.xlsx, *.xltx, *.xlsm, *.xltm */
	translateExcelSheetNames?: boolean;
	/** Cell fill colors whose cells are excluded from translation, each the six-digit RGB with an optional leading hash, not the eight-digit ARGB stored in the file. __Note:__ Works only for files with the following extensions: *.xlsx, *.xltx, *.xlsm, *.xltm */
	excelExcludedColors?: Array<string>;
	/** When checked, exposes text inside SmartArt and diagram data for translation. __Note:__ Works only for files with the following extensions: *.xlsx, *.xltx, *.xlsm, *.xltm */
	translateExcelDiagramData?: boolean;
	/** When checked, exposes text inside drawings and shapes on a worksheet for translation. __Note:__ Works only for files with the following extensions: *.xlsx, *.xltx, *.xlsm, *.xltm */
	translateExcelDrawings?: boolean;
};

export type CrowdinDocxFileUpdateOptionsInput = {
	/** When checked, strips additional formatting tags related to text spacing. __Note:__ Works only for files with the following extensions: *.docx, *.dotx, *.docm, *.dotm, *.xlsx, *.xltx, *.xlsm, *.xltm, *.pptx, *.potx, *.ppsx, *.pptm, *.potm, *.ppsm */
	cleanTagsAggressively?: boolean;
	/** When checked, exposes hidden text for translation. __Note:__ Works only for files with the following extensions: *.docx, *.dotx, *.docm, *.dotm */
	translateHiddenText?: boolean;
	/** When checked, exposes hidden hyperlinks for translation. __Note:__ Works only for files with the following extensions: *.docx, *.dotx, *.docm, *.dotm, *.pptx, *.potx, *.ppsx, *.pptm, *.potm, *.ppsm */
	translateHyperlinkUrls?: boolean;
	/** When checked, exposes hidden rows and columns for translation. __Note:__ Works only for files with the following extensions: *.xlsx, *.xltx, *.xlsm, *.xltm */
	translateHiddenRowsAndColumns?: boolean;
	/** When checked, expose slide notes for translation. __Note:__ Works only for files with the following extensions: *.pptx, *.potx, *.ppsx, *.pptm, *.potm, *.ppsm */
	importNotes?: boolean;
	/** When checked, exposes hidden slides for translation. __Note:__ Works only for files with the following extensions: *.pptx, *.potx, *.ppsx, *.pptm, *.potm, *.ppsm */
	importHiddenSlides?: boolean;
	/** Defines whether to split long texts into smaller text segments. __Important!__ This option disables the possibility to upload existing translations for XML files when enabled. */
	contentSegmentation?: boolean;
	/** Storage Identifier. Get via [List Storages](#operation/api.storages.getMany). Storage identifier of the SRX segmentation rules file. Read more about [Custom Segmentation](https://support.crowdin.com/custom-segmentation/#segmentation-examples). */
	srxStorageId?: number;
	/** When checked, exposes document properties such as title, subject, and creator for translation. __Note:__ Works only for files with the following extensions: *.docx, *.dotx, *.docm, *.dotm, *.xlsx, *.xltx, *.xlsm, *.xltm */
	translateDocProperties?: boolean;
	/** When checked, exposes comments for translation. __Note:__ Works only for files with the following extensions: *.docx, *.dotx, *.docm, *.dotm, *.xlsx, *.xltx, *.xlsm, *.xltm */
	translateComments?: boolean;
	/** When checked, formatting that differs only in whitespace no longer produces separate tags. __Note:__ Can be set only when `cleanTagsAggressively` is enabled */
	ignoreWhitespaceStyles?: boolean;
	/** When checked, a tab inside a text run is exposed as a character instead of a tag. */
	addTabAsCharacter?: boolean;
	/** When checked, a line break inside a text run is exposed as `lineSeparatorReplacement` instead of a tag. */
	addLineSeparatorAsCharacter?: boolean;
	/** Character that replaces a line break when `addLineSeparatorAsCharacter` is enabled. __Note:__ Must be exactly one character */
	lineSeparatorReplacement?: string;
	/** When checked, a non-breaking hyphen is exposed as a character instead of a tag. */
	replaceNoBreakHyphenTag?: boolean;
	/** When checked, soft hyphens are removed instead of being exposed as tags. */
	ignoreSoftHyphenTag?: boolean;
	/** Word complex field types whose text is exposed for translation. __Note:__ `HYPERLINK` is always extracted and can't be removed */
	complexFieldDefinitionsToExtract?: Array<string>;
	/** When checked, exposes headers and footers for translation. __Note:__ Works only for files with the following extensions: *.docx, *.dotx, *.docm, *.dotm */
	translateWordHeadersFooters?: boolean;
	/** When checked, exposes the name of a shape or image for translation. __Note:__ Works only for files with the following extensions: *.docx, *.dotx, *.docm, *.dotm, *.pptx, *.potx, *.ppsx, *.pptm, *.potm, *.ppsm */
	translateWordGraphicName?: boolean;
	/** When checked, exposes the alternative text of a shape or image for translation. __Note:__ Works only for files with the following extensions: *.docx, *.dotx, *.docm, *.dotm, *.pptx, *.potx, *.ppsx, *.pptm, *.potm, *.ppsm */
	translateWordGraphicDescription?: boolean;
	/** When checked, excludes text whose font color falls between `wordFontColorsMinIgnoranceThreshold` and `wordFontColorsMaxIgnoranceThreshold` from translation. __Note:__ Works only for files with the following extensions: *.docx, *.dotx, *.docm, *.dotm */
	ignoreWordFontColors?: boolean;
	/** Darkest font color ignored when `ignoreWordFontColors` is enabled, as six hexadecimal digits with an optional leading hash. Empty means black. Must not be lighter than `wordFontColorsMaxIgnoranceThreshold` in any color channel. __Note:__ Works only for files with the following extensions:… */
	wordFontColorsMinIgnoranceThreshold?: string;
	/** Lightest font color ignored when `ignoreWordFontColors` is enabled, as six hexadecimal digits with an optional leading hash. Empty means white. __Note:__ Works only for files with the following extensions: *.docx, *.dotx, *.docm, *.dotm */
	wordFontColorsMaxIgnoranceThreshold?: string;
	/** Paragraph style names singled out by `translateWordInExcludeStyleMode`, for example `Heading1`. __Note:__ Works only for files with the following extensions: *.docx, *.dotx, *.docm, *.dotm */
	excludeWordStyles?: Array<string>;
	/** How `excludeWordStyles` is read. If `true`, the listed styles are excluded from translation; if `false`, only they are translated. __Note:__ Works only for files with the following extensions: *.docx, *.dotx, *.docm, *.dotm */
	translateWordInExcludeStyleMode?: boolean;
	/** Word highlight colors singled out by `translateWordInExcludeHighlightMode`. One of: `black`, `blue`, `cyan`, `green`, `magenta`, `red`, `yellow`, `white`, `darkBlue`, `darkCyan`, `darkGreen`, `darkMagenta`, `darkRed`, `darkYellow`, `darkGray`, `lightGray`, `none`. __Note:__ Works only for files… */
	wordHighlightColors?: Array<string>;
	/** How `wordHighlightColors` is read. If `true`, text with the listed highlights is excluded from translation; if `false`, only it is translated. __Note:__ Works only for files with the following extensions: *.docx, *.dotx, *.docm, *.dotm */
	translateWordInExcludeHighlightMode?: boolean;
	/** When checked, excludes text whose color is listed in `wordExcludedColors` from translation. __Note:__ Works only for files with the following extensions: *.docx, *.dotx, *.docm, *.dotm */
	translateWordExcludeColors?: boolean;
	/** Text colors excluded from translation when `translateWordExcludeColors` is enabled, each six hexadecimal digits with an optional leading hash. __Note:__ Works only for files with the following extensions: *.docx, *.dotx, *.docm, *.dotm */
	wordExcludedColors?: Array<string>;
	/** When checked, a cell whose text is shared with another cell is exposed once for translation. __Note:__ Works only for files with the following extensions: *.xlsx, *.xltx, *.xlsm, *.xltm */
	translateExcelCellsCopied?: boolean;
	/** When checked, exposes worksheet names for translation. __Note:__ Works only for files with the following extensions: *.xlsx, *.xltx, *.xlsm, *.xltm */
	translateExcelSheetNames?: boolean;
	/** Cell fill colors whose cells are excluded from translation, each the six-digit RGB with an optional leading hash, not the eight-digit ARGB stored in the file. __Note:__ Works only for files with the following extensions: *.xlsx, *.xltx, *.xlsm, *.xltm */
	excelExcludedColors?: Array<string>;
	/** When checked, exposes text inside SmartArt and diagram data for translation. __Note:__ Works only for files with the following extensions: *.xlsx, *.xltx, *.xlsm, *.xltm */
	translateExcelDiagramData?: boolean;
	/** When checked, exposes text inside drawings and shapes on a worksheet for translation. __Note:__ Works only for files with the following extensions: *.xlsx, *.xltx, *.xlsm, *.xltm */
	translateExcelDrawings?: boolean;
};

export type CrowdinEngineMtPreTranslateProjectSettingsFormInput = {
	mtId: number;
	/** Specify an array of languageIds to use specific languages, or use the string `all` to include all supported languages. Retrieve languageIds via the [List Supported Languages](#operation/api.languages.getMany) endpoint */
	languageIds: 'all' | Array<string>;
};

export type CrowdinEventsInput = 'project.created' | 'project.deleted';

export type CrowdinFMHtmlFileImportOptionsInput = {
	/** Specify CSS selectors for elements that should not be imported */
	excludedElements?: Array<string>;
	/** Specify elements that should not be imported */
	excludedFrontMatterElements?: Array<string>;
	/** Specify tags that should be considered inline */
	inlineTags?: Array<string>;
	/** HTML attributes (e.g., src, href, data) will be imported as hidden strings. */
	hideAttributeValues?: boolean;
	/** Defines whether to split long texts into smaller text segments. */
	contentSegmentation?: boolean;
	/** Storage Identifier. Get via [List Storages](#operation/api.storages.getMany). Storage identifier of the SRX segmentation rules file. Read more about [Custom Segmentation](https://support.crowdin.com/custom-segmentation/#segmentation-examples). */
	srxStorageId?: number;
};

export type CrowdinFMHtmlFileUpdateOptionsInput = {
	/** Specify CSS selectors for elements that should not be imported */
	excludedElements?: Array<string>;
	/** Specify elements that should not be imported */
	excludedFrontMatterElements?: Array<string>;
	/** Defines whether to split long texts into smaller text segments. */
	contentSegmentation?: boolean;
	/** Specify tags that should be considered inline */
	inlineTags?: Array<string>;
	/** Storage Identifier. Get via [List Storages](#operation/api.storages.getMany). Storage identifier of the SRX segmentation rules file. Read more about [Custom Segmentation](https://support.crowdin.com/custom-segmentation/#segmentation-examples). */
	srxStorageId?: number;
};

/** Defines fallback languages mapping. The passed value should be an associative array containing both language id and array of fallback language ids: - `{languageId}` – Crowdin id for the specified language. Get via [List Supported Languages](#operation/api.languages.getMany) - `Array of strings`… */
export type CrowdinFallbackLanguagesSchemeInput = {
	languageId?: Array<string>;
};

export type CrowdinFileExportOptionsInput =
	| CrowdinGeneralFileExportOptionsInput
	| CrowdinPropertyFileExportOptionsInput
	| CrowdinJavaScriptFileExportOptionsInput
	| CrowdinMdFileExportOptionsInput
	| CrowdinMdxV1FileExportOptionsInput
	| CrowdinMdxV2FileExportOptionsInput
	| CrowdinDocxFileExportOptionsInput;

/** A JSON Patch operation as defined by [RFC 6902](https://tools.ietf.org/html/rfc6902#section-4) */
export type CrowdinFileFormatSettingsOperationInput = {
	/** Patch operation to perform */
	op: 'replace' | 'test';
	/** A JSON Pointer as defined by <a href="https://tools.ietf.org/html/rfc6902#section-3" target="_blank">RFC 6902</a> */
	path: '/format' | '/settings';
};

/** A JSON Patch document as defined by <a href="https://tools.ietf.org/html/rfc6902#section-3" target="_blank">RFC 6902</a> */
export type CrowdinFileFormatSettingsPatchInput =
	Array<CrowdinFileFormatSettingsOperationInput>;

export type CrowdinFileImportOptionsInput =
	| CrowdinSpreadsheetFileImportOptionsInput
	| CrowdinXmlFileImportOptionsInput
	| CrowdinWebXmlFileImportOptionsInput
	| CrowdinDocxFileImportOptionsInput
	| CrowdinVsdxFileImportOptionsInput
	| CrowdinIdmlFileImportOptionsInput
	| CrowdinHtmlFileImportOptionsInput
	| CrowdinFMHtmlFileImportOptionsInput
	| CrowdinMdxV1FileImportOptionsInput
	| CrowdinMdxV2FileImportOptionsInput
	| CrowdinMdFileImportOptionsInput
	| CrowdinStringCatalogImportOptionsInput
	| CrowdinAdocFileImportOptionsInput
	| CrowdinVdfFileImportOptionsInput
	| CrowdinOtherFilesImportOptionsInput;

/** A JSON Patch operation as defined by [RFC 6902](https://tools.ietf.org/html/rfc6902#section-4) */
export type CrowdinFileOperationInput = {
	/** Patch operation to perform */
	op: 'replace' | 'remove' | 'test';
	/** A JSON Pointer as defined by <a href="https://tools.ietf.org/html/rfc6901" target="_blank">RFC 6901</a> */
	path:
		| '/branchId'
		| '/directoryId'
		| '/name'
		| '/title'
		| '/context'
		| '/priority'
		| '/importOptions/cleanTagsAggressively'
		| '/importOptions/translateHiddenText'
		| '/importOptions/translateHyperlinkUrls'
		| '/importOptions/translateHiddenRowsAndColumns'
		| '/importOptions/importNotes'
		| '/importOptions/importHiddenSlides'
		| '/importOptions/firstLineContainsHeader'
		| '/importOptions/importKeyAsSource'
		| '/importOptions/importTranslations'
		| '/importOptions/scheme'
		| '/importOptions/translateContent'
		| '/importOptions/importHiddenSheets'
		| '/importOptions/translateAttributes'
		| '/importOptions/contentSegmentation'
		| '/importOptions/translatableElements'
		| '/importOptions/srxStorageId'
		| '/importOptions/hideAttributeValues'
		| '/importOptions/customSegmentation'
		| '/importOptions/excludedElements'
		| '/importOptions/excludeIncludeDirectives'
		| '/importOptions/excludedFrontMatterElements'
		| '/importOptions/excludeCodeBlocks'
		| '/importOptions/inlineTags'
		| '/importOptions/inlineHyperlinkText'
		| '/importOptions/translateDocProperties'
		| '/importOptions/translateComments'
		| '/importOptions/ignoreWhitespaceStyles'
		| '/importOptions/addTabAsCharacter'
		| '/importOptions/addLineSeparatorAsCharacter'
		| '/importOptions/lineSeparatorReplacement'
		| '/importOptions/replaceNoBreakHyphenTag'
		| '/importOptions/ignoreSoftHyphenTag'
		| '/importOptions/complexFieldDefinitionsToExtract'
		| '/importOptions/translateWordHeadersFooters'
		| '/importOptions/translateWordGraphicName'
		| '/importOptions/translateWordGraphicDescription'
		| '/importOptions/ignoreWordFontColors'
		| '/importOptions/wordFontColorsMinIgnoranceThreshold'
		| '/importOptions/wordFontColorsMaxIgnoranceThreshold'
		| '/importOptions/excludeWordStyles'
		| '/importOptions/translateWordInExcludeStyleMode'
		| '/importOptions/wordHighlightColors'
		| '/importOptions/translateWordInExcludeHighlightMode'
		| '/importOptions/translateWordExcludeColors'
		| '/importOptions/wordExcludedColors'
		| '/importOptions/translateExcelCellsCopied'
		| '/importOptions/translateExcelSheetNames'
		| '/importOptions/excelExcludedColors'
		| '/importOptions/translateExcelDiagramData'
		| '/importOptions/translateExcelDrawings'
		| '/exportOptions/exportPattern'
		| '/exportOptions/strongMarker'
		| '/exportOptions/escapeQuotes'
		| '/exportOptions/exportQuotes'
		| '/exportOptions/escapeSpecialCharacters'
		| '/exportOptions/allowWordStyleOptimization'
		| '/exportOptions/translateExcelExcludeColors'
		| '/excludedTargetLanguages'
		| '/attachLabelIds'
		| '/detachLabelIds';
};

/** A JSON Patch document as defined by <a href="https://tools.ietf.org/html/rfc6902#section-3" target="_blank">RFC 6902</a> */
export type CrowdinFilePatchInput = Array<CrowdinFileOperationInput>;

export type CrowdinFileUpdateImportOptionsInput =
	| CrowdinSpreadsheetFileImportOptionsInput
	| CrowdinXmlFileUpdateOptionsInput
	| CrowdinWebXmlFileImportOptionsInput
	| CrowdinDocxFileUpdateOptionsInput
	| CrowdinVsdxFileImportOptionsInput
	| CrowdinIdmlFileImportOptionsInput
	| CrowdinHtmlFileUpdateOptionsInput
	| CrowdinFMHtmlFileUpdateOptionsInput
	| CrowdinMdFileImportOptionsInput
	| CrowdinMdxV1FileUpdateOptionsInput
	| CrowdinMdxV2FileUpdateOptionsInput
	| CrowdinVdfFileImportOptionsInput
	| CrowdinOtherFilesImportOptionsInput;

export type CrowdinFjsFileFormatSettingsInput = {
	/** Defines whether to split long texts into smaller text segments. __Important!__ This option disables the possibility to upload existing translations for FJS files when enabled. */
	contentSegmentation?: boolean;
	/** Storage Identifier. Get via [List Storages](#operation/api.storages.getMany). Storage identifier of the SRX segmentation rules file. Read more about [Custom Segmentation](https://support.crowdin.com/custom-segmentation/#segmentation-examples). */
	srxStorageId?: number;
	/** File format export pattern. Defines file name and path in resulting translations bundle __Note:__ Can't contain `: * ? " < > |` symbols */
	exportPattern?: string | null;
};

export type CrowdinFmHtmlFileFormatSettingsInput = {
	/** Defines whether to split long texts into smaller text segments. __Important!__ This option disables the possibility to upload existing translations for XML files when enabled. */
	contentSegmentation?: boolean;
	/** Storage Identifier. Get via [List Storages](#operation/api.storages.getMany). Storage identifier of the SRX segmentation rules file. Read more about [Custom Segmentation](https://support.crowdin.com/custom-segmentation/#segmentation-examples). */
	srxStorageId?: number;
	/** Specify tags that should be considered inline */
	inlineTags?: Array<string>;
	/** File format export pattern. Defines file name and path in resulting translations bundle __Note:__ Can't contain `: * ? " < > |` symbols */
	exportPattern?: string | null;
	/** Specify CSS selectors for elements that should not be imported */
	excludedElements?: Array<string>;
	/** Specify elements that should not be imported */
	excludedFrontMatterElements?: Array<string>;
};

export type CrowdinFmMdFileFormatSettingsInput = {
	/** Defines whether to split long texts into smaller text segments. __Important!__ This option disables the possibility to upload existing translations for XML files when enabled. */
	contentSegmentation?: boolean;
	/** Storage Identifier. Get via [List Storages](#operation/api.storages.getMany). Storage identifier of the SRX segmentation rules file. Read more about [Custom Segmentation](https://support.crowdin.com/custom-segmentation/#segmentation-examples). */
	srxStorageId?: number;
	/** File format export pattern. Defines file name and path in resulting translations bundle __Note:__ Can't contain `: * ? " < > |` symbols */
	exportPattern?: string | null;
};

export type CrowdinGeneralFileExportOptionsInput = {
	/** File export pattern. Defines file name and path in resulting translations bundle __Note:__ Can't contain `: * ? " < > |` symbols */
	exportPattern?: string;
};

/** A JSON Patch operation as defined by [RFC 6902](https://tools.ietf.org/html/rfc6902#section-4) */
export type CrowdinGlossaryOperationInput = {
	/** Patch operation to perform */
	op: 'replace' | 'test' | 'remove';
	/** A JSON Pointer as defined by <a href="https://tools.ietf.org/html/rfc6901" target="_blank">RFC 6901</a> */
	path: '/name' | '/languageId' | '/isShared' | '/managerIds/{managerId}';
};

/** A JSON Patch document as defined by <a href="https://tools.ietf.org/html/rfc6902#section-3" target="_blank">RFC 6902</a> */
export type CrowdinGlossaryPatchInput = Array<CrowdinGlossaryOperationInput>;

export type CrowdinHtmlFileFormatSettingsInput = {
	/** Defines whether to split long texts into smaller text segments. __Important!__ This option disables the possibility to upload existing translations for XML files when enabled. */
	contentSegmentation?: boolean;
	/** Storage Identifier. Get via [List Storages](#operation/api.storages.getMany). Storage identifier of the SRX segmentation rules file. Read more about [Custom Segmentation](https://support.crowdin.com/custom-segmentation/#segmentation-examples). */
	srxStorageId?: number;
	/** Specify tags that should be considered inline */
	inlineTags?: Array<string>;
	/** File format export pattern. Defines file name and path in resulting translations bundle __Note:__ Can't contain `: * ? " < > |` symbols */
	exportPattern?: string | null;
	/** Specify CSS selectors for elements that should not be imported */
	excludedElements?: Array<string>;
};

export type CrowdinHtmlFileImportOptionsInput = {
	/** Specify CSS selectors for elements that should not be imported */
	excludedElements?: Array<string>;
	/** Specify tags that should be considered inline */
	inlineTags?: Array<string>;
	/** HTML attributes (e.g., src, href, data) will be imported as hidden strings. */
	hideAttributeValues?: boolean;
	/** Defines whether to split long texts into smaller text segments. */
	contentSegmentation?: boolean;
	/** Storage Identifier. Get via [List Storages](#operation/api.storages.getMany). Storage identifier of the SRX segmentation rules file. Read more about [Custom Segmentation](https://support.crowdin.com/custom-segmentation/#segmentation-examples). */
	srxStorageId?: number;
};

export type CrowdinHtmlFileUpdateOptionsInput = {
	/** Specify CSS selectors for elements that should not be imported */
	excludedElements?: Array<string>;
	/** Defines whether to split long texts into smaller text segments. */
	contentSegmentation?: boolean;
	/** Specify tags that should be considered inline */
	inlineTags?: Array<string>;
	/** Storage Identifier. Get via [List Storages](#operation/api.storages.getMany). Storage identifier of the SRX segmentation rules file. Read more about [Custom Segmentation](https://support.crowdin.com/custom-segmentation/#segmentation-examples). */
	srxStorageId?: number;
};

export type CrowdinIdmlFileFormatSettingsInput = {
	/** When checked, a hyperlink's text is extracted as part of the surrounding sentence so it can be translated in context, instead of appearing as a separate non-editable tag. __Note:__ Works only for files imported with the `idml8` parser. */
	inlineHyperlinkText?: boolean;
	/** Defines whether to split long texts into smaller text segments. __Important!__ This option disables the possibility to upload existing translations for XML files when enabled. */
	contentSegmentation?: boolean;
	/** Storage Identifier. Get via [List Storages](#operation/api.storages.getMany). Storage identifier of the SRX segmentation rules file. Read more about [Custom Segmentation](https://support.crowdin.com/custom-segmentation/#segmentation-examples). */
	srxStorageId?: number;
	/** File format export pattern. Defines file name and path in resulting translations bundle __Note:__ Can't contain `: * ? " < > |` symbols */
	exportPattern?: string | null;
};

export type CrowdinIdmlFileImportOptionsInput = {
	/** When checked, a hyperlink's text is extracted as part of the surrounding sentence so it can be translated in context, instead of appearing as a separate non-editable tag. __Note:__ Works only for files imported with the `idml8` parser. */
	inlineHyperlinkText?: boolean;
	/** Defines whether to split long texts into smaller text segments. */
	contentSegmentation?: boolean;
	/** Storage Identifier. Get via [List Storages](#operation/api.storages.getMany). Storage identifier of the SRX segmentation rules file. Read more about [Custom Segmentation](https://support.crowdin.com/custom-segmentation/#segmentation-examples). */
	srxStorageId?: number;
};

export type CrowdinIntegrationCrowdinSyncSettingsResponseInput = {
	[key: string]: Array<string>;
};

export type CrowdinIntegrationIntegrationFilesInput = Array<
	| {
			id?: string;
			name?: string;
			parent_id?: string;
			node_type?: string;
	  }
	| {
			name?: string;
			id?: string;
			parentId?: string;
			type?: string;
			node_type?: string;
	  }
>;

export type CrowdinIntegrationIntegrationSyncSettingsResponseInput = Array<{
	name?: string;
	id?: string;
	parentId?: string;
	type?: string;
	node_type?: string;
	schedule?: boolean;
}>;

/** Login Form Fields. Get via [Integration Login Form Fields](#operation/api.applications.integrations.integration.fields) */
export type CrowdinIntegrationLoginDataInput = Record<string, CrowdinJsonValue>;

export type CrowdinIntegrationSettingsDataInput = { [key: string]: string };

export type CrowdinJavaScriptFileExportOptionsInput =
	CrowdinGeneralFileExportOptionsInput & {
		/** Acceptable values are: 'single', 'double'. Default is 'single'. - 'single' - Output will be enclosed in single quotes - 'double' - Output will be enclosed in double quotes */
		exportQuotes?: 'single' | 'double';
	};

export type CrowdinJavaScriptFileFormatSettingsInput =
	CrowdinGeneralFileExportOptionsInput & {
		/** Acceptable values are: 'single', 'double'. Default is 'single'. * 'single' - Output will be enclosed in single quotes * 'double' - Output will be enclosed in double quotes */
		exportQuotes?: 'single' | 'double';
	};

/** A JSON Patch operation as defined by [RFC 6902](https://tools.ietf.org/html/rfc6902#section-4) */
export type CrowdinJoinRequestOperationInput = {
	/** Patch operation to perform */
	op: 'replace';
	/** A JSON Pointer as defined by [RFC 6901](https://tools.ietf.org/html/rfc6901) */
	path: '/status';
	/** New join request status. One of: `accepted`, `rejected` */
	value: 'accepted' | 'rejected';
};

/** A JSON Patch document as defined by [RFC 6902](https://tools.ietf.org/html/rfc6902#section-3) */
export type CrowdinJoinRequestPatchInput =
	Array<CrowdinJoinRequestOperationInput>;

export type CrowdinJsonFileFormatSettingsInput = {
	/** Defines whether to split long texts into smaller text segments. __Important!__ This option disables the possibility to upload existing translations for JSON files when enabled. */
	contentSegmentation?: boolean;
	/** Storage Identifier. Get via [List Storages](#operation/api.storages.getMany). Storage identifier of the SRX segmentation rules file. Read more about [Custom Segmentation](https://support.crowdin.com/custom-segmentation/#segmentation-examples). */
	srxStorageId?: number;
	/** File format export pattern. Defines file name and path in resulting translations bundle __Note:__ Can't contain `: * ? " < > |` symbols */
	exportPattern?: string | null;
	/** Values available: * 'i18next_json' — i18next (*.json) * 'nestjs_i18n' - NestJS i18n */
	type?: 'i18next_json' | 'nestjs_i18n';
};

/** A JSON Patch operation as defined by [RFC 6902](https://tools.ietf.org/html/rfc6902#section-4) */
export type CrowdinLabelOperationInput = {
	/** Patch operation to perform */
	op: 'replace' | 'test';
	/** A JSON Pointer as defined by <a href="https://tools.ietf.org/html/rfc6901" target="_blank">RFC 6901</a> */
	path: '/title';
};

/** A JSON Patch document as defined by <a href="https://tools.ietf.org/html/rfc6902#section-3" target="_blank">RFC 6902</a> */
export type CrowdinLabelPatchInput = Array<CrowdinLabelOperationInput>;

/** Defines language pair mapping */
export type CrowdinLanguagePairMappingInput = {
	[key: string]: {
		/** Defines language pair mapping the target language for the specified source language */
		sourceLanguageId?: string;
	};
};

export type CrowdinMacOSXFileFormatSettingsInput = {
	/** Defines whether to split long texts into smaller text segments. __Important!__ This option disables the possibility to upload existing translations for strings files when enabled. */
	contentSegmentation?: boolean;
	/** Storage Identifier. Get via [List Storages](#operation/api.storages.getMany). Storage identifier of the SRX segmentation rules file. Read more about [Custom Segmentation](https://support.crowdin.com/custom-segmentation/#segmentation-examples). */
	srxStorageId?: number;
	/** File format export pattern. Defines file name and path in resulting translations bundle __Note:__ Can't contain `: * ? " < > |` symbols */
	exportPattern?: string | null;
};

export type CrowdinMacOSXSystemStringsExporterSettingsSettingsInput = {
	/** Convert placeholders to MacOSX format. */
	convertPlaceholders?: boolean;
	/** Сonvert simple line breaks (Enter) to \n (e.g. New\nLine). */
	convertLineBreaks?: boolean;
	/** Export string context as a comment above each string (e.g. `/* Context *\/`). */
	exportContext?: boolean;
};

export type CrowdinMadcapFlsnpFileFormatSettingsInput = {
	/** Defines whether to split long texts into smaller text segments. __Important!__ This option disables the possibility to upload existing translations for XML files when enabled. */
	contentSegmentation?: boolean;
	/** Storage Identifier. Get via [List Storages](#operation/api.storages.getMany). Storage identifier of the SRX segmentation rules file. Read more about [Custom Segmentation](https://support.crowdin.com/custom-segmentation/#segmentation-examples). */
	srxStorageId?: number;
	/** File format export pattern. Defines file name and path in resulting translations bundle __Note:__ Can't contain `: * ? " < > |` symbols */
	exportPattern?: string | null;
};

export type CrowdinMdFileExportOptionsInput =
	CrowdinGeneralFileExportOptionsInput & {
		/** Marker to use for strong. */
		strongMarker?: 'asterisk' | 'underscore';
		/** Marker to use for emphasis. */
		emphasisMarker?: 'asterisk' | 'underscore';
		/** Marker to use for unordered list bullet. */
		unorderedListBullet?: 'asterisks' | 'plus' | 'dash';
		/** Table formatting. */
		tableColumnWidth?: 'consolidate' | 'evenly_distribute_cells';
		/** Export front matter values in quotes. */
		frontMatterQuotes?: 'auto' | 'single' | 'double';
	};

export type CrowdinMdFileFormatSettingsInput = {
	/** Defines whether to split long texts into smaller text segments. __Important!__ This option disables the possibility to upload existing translations for XML files when enabled. */
	contentSegmentation?: boolean;
	/** Storage Identifier. Get via [List Storages](#operation/api.storages.getMany). Storage identifier of the SRX segmentation rules file. Read more about [Custom Segmentation](https://support.crowdin.com/custom-segmentation/#segmentation-examples). */
	srxStorageId?: number;
	/** File format export pattern. Defines file name and path in resulting translations bundle __Note:__ Can't contain `: * ? " < > |` symbols */
	exportPattern?: string | null;
	/** Specify tags that should be considered inline */
	inlineTags?: Array<string>;
	/** Marker to use for strong. */
	strongMarker?: 'asterisk' | 'underscore';
	/** Marker to use for emphasis. */
	emphasisMarker?: 'asterisk' | 'underscore';
	/** Marker to use for unordered list bullet. */
	unorderedListBullet?: 'asterisks' | 'plus' | 'dash';
	/** Table formatting. */
	tableColumnWidth?: 'consolidate' | 'evenly_distribute_cells';
	/** Export front matter values in quotes. */
	frontMatterQuotes?: 'auto' | 'single' | 'double';
};

export type CrowdinMdFileImportOptionsInput = {
	/** Specify elements that should not be imported */
	excludedFrontMatterElements?: Array<string>;
	/** Defines whether to import code blocks. */
	excludeCodeBlocks?: boolean;
	/** Specify tags that should be considered inline */
	inlineTags?: Array<string>;
	/** Defines whether to split long texts into smaller text segments. */
	contentSegmentation?: boolean;
	/** Storage Identifier. Get via [List Storages](#operation/api.storages.getMany). Storage identifier of the SRX segmentation rules file. Read more about [Custom Segmentation](https://support.crowdin.com/custom-segmentation/#segmentation-examples). */
	srxStorageId?: number;
};

export type CrowdinMdxV1FileExportOptionsInput =
	CrowdinGeneralFileExportOptionsInput & {
		/** Marker to use for strong. */
		strongMarker?: 'asterisk' | 'underscore';
		/** Marker to use for emphasis. */
		emphasisMarker?: 'asterisk' | 'underscore';
		/** Marker to use for unordered list bullet. */
		unorderedListBullet?: 'asterisks' | 'plus' | 'dash';
		/** Table formatting. */
		tableColumnWidth?: 'consolidate' | 'evenly_distribute_cells';
	};

export type CrowdinMdxV1FileFormatSettingsInput = {
	/** Defines whether to split long texts into smaller text segments. __Important!__ This option disables the possibility to upload existing translations for XML files when enabled. */
	contentSegmentation?: boolean;
	/** Storage Identifier. Get via [List Storages](#operation/api.storages.getMany). Storage identifier of the SRX segmentation rules file. Read more about [Custom Segmentation](https://support.crowdin.com/custom-segmentation/#segmentation-examples). */
	srxStorageId?: number;
	/** File format export pattern. Defines file name and path in resulting translations bundle __Note:__ Can't contain `: * ? " < > |` symbols */
	exportPattern?: string | null;
	/** Values available: * 'mdx_v1' — MDX (v1) * 'mdx_v2' - MDX (v2) */
	type?: 'mdx_v1' | 'mdx_v2';
	/** Specify elements that should not be imported */
	excludedFrontMatterElements?: Array<string>;
	/** Defines whether to import code blocks. */
	excludeCodeBlocks?: boolean;
	/** Marker to use for strong. */
	strongMarker?: 'asterisk' | 'underscore';
	/** Marker to use for emphasis. */
	emphasisMarker?: 'asterisk' | 'underscore';
	/** Marker to use for unordered list bullet. */
	unorderedListBullet?: 'asterisks' | 'plus' | 'dash';
	/** Table formatting. */
	tableColumnWidth?: 'consolidate' | 'evenly_distribute_cells';
};

export type CrowdinMdxV1FileImportOptionsInput = {
	/** Specify elements that should not be imported */
	excludedFrontMatterElements?: Array<string>;
	/** Defines whether to import code blocks. */
	excludeCodeBlocks?: boolean;
	/** Defines whether to split long texts into smaller text segments. */
	contentSegmentation?: boolean;
	/** Storage Identifier. Get via [List Storages](#operation/api.storages.getMany). Storage identifier of the SRX segmentation rules file. Read more about [Custom Segmentation](https://support.crowdin.com/custom-segmentation/#segmentation-examples). */
	srxStorageId?: number;
};

export type CrowdinMdxV1FileUpdateOptionsInput = {
	/** Specify elements that should not be imported */
	excludedFrontMatterElements?: Array<string>;
	/** Defines whether to import code blocks. */
	excludeCodeBlocks?: boolean;
	/** Defines whether to split long texts into smaller text segments. */
	contentSegmentation?: boolean;
	/** Storage Identifier. Get via [List Storages](#operation/api.storages.getMany). Storage identifier of the SRX segmentation rules file. Read more about [Custom Segmentation](https://support.crowdin.com/custom-segmentation/#segmentation-examples). */
	srxStorageId?: number;
};

export type CrowdinMdxV2FileExportOptionsInput =
	CrowdinGeneralFileExportOptionsInput & {
		/** Marker to use for strong. */
		strongMarker?: 'asterisk' | 'underscore';
		/** Marker to use for emphasis. */
		emphasisMarker?: 'asterisk' | 'underscore';
		/** Marker to use for unordered list bullet. */
		unorderedListBullet?: 'asterisks' | 'plus' | 'dash';
		/** Table formatting. */
		tableColumnWidth?: 'consolidate' | 'evenly_distribute_cells';
	};

export type CrowdinMdxV2FileFormatSettingsInput = {
	/** Defines whether to split long texts into smaller text segments. __Important!__ This option disables the possibility to upload existing translations for XML files when enabled. */
	contentSegmentation?: boolean;
	/** Storage Identifier. Get via [List Storages](#operation/api.storages.getMany). Storage identifier of the SRX segmentation rules file. Read more about [Custom Segmentation](https://support.crowdin.com/custom-segmentation/#segmentation-examples). */
	srxStorageId?: number;
	/** File format export pattern. Defines file name and path in resulting translations bundle __Note:__ Can't contain `: * ? " < > |` symbols */
	exportPattern?: string | null;
	/** Specify elements that should not be imported */
	excludedFrontMatterElements?: Array<string>;
	/** Defines whether to import code blocks. */
	excludeCodeBlocks?: boolean;
	/** Marker to use for strong. */
	strongMarker?: 'asterisk' | 'underscore';
	/** Marker to use for emphasis. */
	emphasisMarker?: 'asterisk' | 'underscore';
	/** Marker to use for unordered list bullet. */
	unorderedListBullet?: 'asterisks' | 'plus' | 'dash';
	/** Table formatting. */
	tableColumnWidth?: 'consolidate' | 'evenly_distribute_cells';
};

export type CrowdinMdxV2FileImportOptionsInput = {
	/** Specify elements that should not be imported */
	excludedFrontMatterElements?: Array<string>;
	/** Defines whether to import code blocks. */
	excludeCodeBlocks?: boolean;
	/** Defines whether to split long texts into smaller text segments. */
	contentSegmentation?: boolean;
	/** Storage Identifier. Get via [List Storages](#operation/api.storages.getMany). Storage identifier of the SRX segmentation rules file. Read more about [Custom Segmentation](https://support.crowdin.com/custom-segmentation/#segmentation-examples). */
	srxStorageId?: number;
};

export type CrowdinMdxV2FileUpdateOptionsInput = {
	/** Specify elements that should not be imported */
	excludedFrontMatterElements?: Array<string>;
	/** Defines whether to import code blocks. */
	excludeCodeBlocks?: boolean;
	/** Defines whether to split long texts into smaller text segments. */
	contentSegmentation?: boolean;
	/** Storage Identifier. Get via [List Storages](#operation/api.storages.getMany). Storage identifier of the SRX segmentation rules file. Read more about [Custom Segmentation](https://support.crowdin.com/custom-segmentation/#segmentation-examples). */
	srxStorageId?: number;
};

export type CrowdinMediaWikiFileFormatSettingsInput = {
	/** Storage Identifier. Get via [List Storages](#operation/api.storages.getMany). Storage identifier of the SRX segmentation rules file. Read more about [Custom Segmentation](https://support.crowdin.com/custom-segmentation/#segmentation-examples). */
	srxStorageId?: number;
	/** File format export pattern. Defines file name and path in resulting translations bundle __Note:__ Can't contain `: * ? " < > |` symbols */
	exportPattern?: string | null;
};

export type CrowdinMifFileFormatSettingsInput = {
	/** Defines whether to split long texts into smaller text segments. __Important!__ This option disables the possibility to upload existing translations for XML files when enabled. */
	contentSegmentation?: boolean;
	/** Storage Identifier. Get via [List Storages](#operation/api.storages.getMany). Storage identifier of the SRX segmentation rules file. Read more about [Custom Segmentation](https://support.crowdin.com/custom-segmentation/#segmentation-examples). */
	srxStorageId?: number;
	/** File format export pattern. Defines file name and path in resulting translations bundle __Note:__ Can't contain `: * ? " < > |` symbols */
	exportPattern?: string | null;
};

/** A JSON Patch operation as defined by [RFC 6902](https://tools.ietf.org/html/rfc6902#section-4) */
export type CrowdinOrganizationWebhookOperationInput = {
	/** Patch operation to perform */
	op: 'replace' | 'test';
	/** A JSON Pointer as defined by <a href="https://tools.ietf.org/html/rfc6901" target="_blank">RFC 6901</a> */
	path:
		| '/name'
		| '/isActive'
		| '/batchingEnabled'
		| '/contentType'
		| '/events'
		| '/headers'
		| '/requestType'
		| '/payload';
};

/** A JSON Patch document as defined by <a href="https://tools.ietf.org/html/rfc6902#section-3" target="_blank">RFC 6902</a> */
export type CrowdinOrganizationWebhookPatchInput =
	Array<CrowdinOrganizationWebhookOperationInput>;

export type CrowdinOtherFileFormatSettingsInput = {
	/** File format export pattern. Defines file name and path in resulting translations bundle __Note:__ Can't contain `: * ? " < > |` symbols */
	exportPattern?: string | null;
};

export type CrowdinOtherFilesImportOptionsInput = {
	/** Defines whether to split long texts into smaller text segments. Only for __xml__, __flsnp__, __docx__, __mif__, __idml__, __dita__, __android8__, __xliff13__, __xliff_two4__ files. __Note:__ When Content segmentation is enabled, the translation upload is handled by an experimental machine… */
	contentSegmentation?: boolean;
	/** Storage Identifier. Get via [List Storages](#operation/api.storages.getMany). Storage identifier of the SRX segmentation rules file. Read more about [Custom Segmentation](https://support.crowdin.com/custom-segmentation/#segmentation-examples). */
	srxStorageId?: number;
};

/** A JSON Patch operation as defined by [RFC 6902](https://tools.ietf.org/html/rfc6902#section-4) */
export type CrowdinPendingTaskOperationInput = {
	/** Patch operation to perform */
	op: 'replace' | 'test';
	/** A JSON Pointer as defined by <a href="https://tools.ietf.org/html/rfc6901" target="_blank">RFC 6901</a> */
	path: '/title' | '/description' | '/assignees' | '/deadline';
};

/** A JSON Patch operation as defined by [RFC 6902](https://tools.ietf.org/html/rfc6902#section-4) */
export type CrowdinPreTranslationMassOperationInput = {
	/** Patch operation to perform */
	op: 'replace';
	/** A JSON Pointer as defined by <a href="https://tools.ietf.org/html/rfc6901" target="_blank">RFC 6901</a> */
	path: '/{jobIdentifier}/status' | '/{jobIdentifier}/priority';
};

/** A JSON Patch document as defined by <a href="https://tools.ietf.org/html/rfc6902#section-3" target="_blank">RFC 6902</a> */
export type CrowdinPreTranslationMassPatchInput =
	Array<CrowdinPreTranslationMassOperationInput>;

/** A JSON Patch operation as defined by [RFC 6902](https://tools.ietf.org/html/rfc6902#section-4) */
export type CrowdinPreTranslationOperationInput = {
	/** Patch operation to perform */
	op: 'replace' | 'test';
	/** A JSON Pointer as defined by <a href="https://tools.ietf.org/html/rfc6901" target="_blank">RFC 6901</a> */
	path: '/status' | '/priority';
};

export type CrowdinPreTranslationPatchInput =
	Array<CrowdinPreTranslationOperationInput>;

/** A JSON Patch operation as defined by [RFC 6902](https://tools.ietf.org/html/rfc6902#section-4) */
export type CrowdinProjectAiSettingsOperationInput = {
	/** Patch operation to perform */
	op: 'replace' | 'remove' | 'test';
	/** A JSON Pointer as defined by <a href="https://tools.ietf.org/html/rfc6901" target="_blank">RFC 6901</a> */
	path:
		| '/preTranslationAiPromptId'
		| '/editorSuggestionAiPromptId'
		| '/qaCheckActionAiPromptId'
		| '/contextReviewAiPromptId';
	/** AI Prompt Identifier. Required for `replace` and `test` operations */
	value?: number | null;
};

/** A JSON Patch document as defined by <a href="https://tools.ietf.org/html/rfc6902#section-3" target="_blank">RFC 6902</a> */
export type CrowdinProjectAiSettingsPatchInput =
	Array<CrowdinProjectAiSettingsOperationInput>;

/** Values available: - empty value or 'auto' — Try to detect file type by extension or MIME type - 'android' — Android (*.xml) - 'macosx' — Mac OS X / iOS (*.strings) - 'resx' — .NET, Windows Phone (*.resx) - 'properties' — Java (*.properties) - 'gettext' — GNU GetText (*.po, *.pot) - 'yaml' — Ruby… */
export type CrowdinProjectFileTypeInput =
	| 'auto'
	| 'android'
	| 'macosx'
	| 'resx'
	| 'properties'
	| 'gettext'
	| 'yaml'
	| 'php'
	| 'json'
	| 'xml'
	| 'ini'
	| 'rc'
	| 'resw'
	| 'resjson'
	| 'qtts'
	| 'joomla'
	| 'chrome'
	| 'dtd'
	| 'dklang'
	| 'flex'
	| 'nsh'
	| 'wxl'
	| 'xliff'
	| 'xliff_two'
	| 'html'
	| 'haml'
	| 'txt'
	| 'csv'
	| 'md'
	| 'mdx_v1'
	| 'mdx_v2'
	| 'flsnp'
	| 'fm_html'
	| 'fm_md'
	| 'mediawiki'
	| 'docx'
	| 'vsdx'
	| 'pdf'
	| 'xlsx'
	| 'sbv'
	| 'properties_play'
	| 'properties_xml'
	| 'maxthon'
	| 'go_json'
	| 'dita'
	| 'idml'
	| 'mif'
	| 'stringsdict'
	| 'plist'
	| 'vtt'
	| 'vdf'
	| 'srt'
	| 'stf'
	| 'toml'
	| 'contentful_rt'
	| 'svg'
	| 'js'
	| 'coffee'
	| 'ts'
	| 'i18next_json'
	| 'xaml'
	| 'arb'
	| 'adoc'
	| 'fbt'
	| 'webxml'
	| 'nestjs_i18n'
	| 'loc';

/** A JSON Patch document as defined by <a href="https://tools.ietf.org/html/rfc6902#section-3" target="_blank">RFC 6902</a> */
export type CrowdinProjectInfoPatchInput =
	Array<CrowdinProjectSettingOperationInput>;

/** A JSON Patch operation as defined by [RFC 6902](https://tools.ietf.org/html/rfc6902#section-4) */
export type CrowdinProjectSettingOperationInput = {
	/** Patch operation to perform */
	op: 'add' | 'replace' | 'remove' | 'test';
	/** Where `languageId` is one of project's languages and `mappingKey` is one of language-based export pattern fields. <p>A JSON Pointer as defined by <a href="https://tools.ietf.org/html/rfc6901" target="_blank">RFC 6901</a></p> */
	path:
		| '/name'
		| '/targetLanguageIds'
		| '/cname'
		| '/visibility'
		| '/languageAccessPolicy'
		| '/glossaryAccess'
		| '/glossaryAccessOption'
		| '/description'
		| '/translateDuplicates'
		| '/isMtAllowed'
		| '/taskBasedAccessControl'
		| '/autoSubstitution'
		| '/skipUntranslatedStrings'
		| '/skipUntranslatedFiles'
		| '/exportApprovedOnly'
		| '/autoTranslateDialects'
		| '/publicDownloads'
		| '/hiddenStringsProofreadersAccess'
		| '/useGlobalTm'
		| '/showTmSuggestionsDialects'
		| '/tmApprovedSuggestionsOnly'
		| '/normalizePlaceholder'
		| '/tagsDetection'
		| '/saveMetaInfoInSource'
		| '/inContext'
		| '/inContextProcessHiddenStrings'
		| '/inContextPseudoLanguageId'
		| '/qaCheckIsActive'
		| '/qaCheckCategories'
		| '/qaCheckCategories/{category}'
		| '/qaChecksIgnorableCategories'
		| '/qaChecksIgnorableCategories/{category}'
		| '/languageMapping'
		| '/languageMapping/{languageId}'
		| '/languageMapping/{languageId}/{mappingKey}'
		| '/notificationSettings/translatorNewStrings'
		| '/notificationSettings/managerNewStrings'
		| '/notificationSettings/managerLanguageCompleted'
		| '/pseudoLanguageId'
		| '/defaultTmId'
		| '/defaultGlossaryId'
		| '/assignedStyleGuides'
		| '/assignedGlossaries'
		| '/assignedTms'
		| '/assignedTms/{tmId}'
		| '/tmPenalties'
		| '/tmPenalties/{penaltyKey}'
		| '/tmContextType'
		| '/tmPreTranslate'
		| '/mtPreTranslate'
		| '/aiPreTranslate'
		| '/preTranslationAiPromptId'
		| '/editorSuggestionAiPromptId'
		| '/qaCheckActionAiPromptId'
		| '/contextReviewAiPromptId'
		| '/savingsReportSettingsTemplateId';
};

/** A JSON Patch operation as defined by [RFC 6902](https://tools.ietf.org/html/rfc6902#section-4) */
export type CrowdinProjectSystemPlaceholderMassOperationInput = {
	/** Patch operation to perform */
	op: 'replace' | 'test';
	/** A JSON Pointer as defined by <a href="https://tools.ietf.org/html/rfc6901" target="_blank">RFC 6901</a>. The first segment is the key of the system placeholder, and `/isEnabled` is the only property it accepts. See [Placeholders](#tag/Placeholders) for what each key matches. */
	path:
		| '/wrappedAmpersand/isEnabled'
		| '/appleStringsdictPlural/isEnabled'
		| '/dollarInsideBraces/isEnabled'
		| '/dollarOutsideBraces/isEnabled'
		| '/wrappedColon/isEnabled'
		| '/wrappedDollar/isEnabled'
		| '/dollarParentheses/isEnabled'
		| '/i18nextNesting/isEnabled'
		| '/i18nextLegacy/isEnabled'
		| '/rubyInterpolation/isEnabled'
		| '/mailchimpMergeTag/isEnabled'
		| '/swiftInterpolation/isEnabled'
		| '/bracesTriple/isEnabled'
		| '/bracesDouble/isEnabled'
		| '/bracesSingle/isEnabled'
		| '/bracesDoubleFormatted/isEnabled'
		| '/dateTimePattern/isEnabled'
		| '/appleStringCatalogNamed/isEnabled'
		| '/printfSpecifier/isEnabled'
		| '/pythonPercentFormat/isEnabled'
		| '/railsI18n/isEnabled'
		| '/javaMessageFormat/isEnabled'
		| '/dotNetCompositeFormat/isEnabled'
		| '/twig/isEnabled'
		| '/phpInterpolation/isEnabled'
		| '/freemarkerDirective/isEnabled'
		| '/wrappedPercent/isEnabled'
		| '/dateTimeSpecifier/isEnabled';
	/** Whether Crowdin recognizes the placeholder in this project */
	value: boolean;
};

/** A JSON Patch document as defined by <a href="https://tools.ietf.org/html/rfc6902#section-3" target="_blank">RFC 6902</a> */
export type CrowdinProjectSystemPlaceholderMassPatchInput =
	Array<CrowdinProjectSystemPlaceholderMassOperationInput>;

export type CrowdinPromptAiPreTranslateProjectSettingsFormInput = {
	/** AI Prompt Identifier. Get via [List AI Prompts](#operation/api.ai.prompts.getMany) */
	aiPromptId: number;
	/** Specify an array of languageIds to use specific languages, or use the string `all` to include all supported languages. Retrieve languageIds via the [List Supported Languages](#operation/api.languages.getMany) endpoint */
	languageIds: 'all' | Array<string>;
};

export type CrowdinPropertyFileExportOptionsInput =
	CrowdinGeneralFileExportOptionsInput & {
		/** Values available: - 0 - Do not escape single quote - 1 - Escape single quote by another single quote - 2 - Escape single quote by a backslash - 3 - Escape single quote by another single quote only in strings containing variables (`{0}`) */
		escapeQuotes?: 0 | 1 | 2 | 3;
		/** Defines whether any special characters (=, :, ! and #) should be escaped by backslash in exported translations. You can add escape_special_characters per-file option. Acceptable values are: 0, 1. Default is 0. - 0 - Do not escape special characters - 1 - Escape special characters by a backslash */
		escapeSpecialCharacters?: 0 | 1;
	};

export type CrowdinPropertyFileFormatSettingsInput =
	CrowdinGeneralFileExportOptionsInput & {
		/** Values available: * 0 - Do not escape single quote * 1 - Escape single quote by another single quote * 2 - Escape single quote by a backslash * 3 - Escape single quote by another single quote only in strings containing variables (`{0}`) */
		escapeQuotes?: 0 | 1 | 2 | 3;
		/** Defines whether any special characters (=, :, ! and #) should be escaped by backslash in exported translations. You can add escape_special_characters per-file option. Acceptable values are: 0, 1. Default is 0. * 0 - Do not escape special characters * 1 - Escape special characters by a backslash */
		escapeSpecialCharacters?: 0 | 1;
		/** File format export pattern. Defines file name and path in resulting translations bundle __Note:__ Can't contain `: * ? " < > |` symbols */
		exportPattern?: string | null;
	};

export type CrowdinReactIntlFileFormatSettingsInput = {
	/** Defines whether to split long texts into smaller text segments. __Important!__ This option disables the possibility to upload existing translations for React intl files when enabled. */
	contentSegmentation?: boolean;
	/** Storage Identifier. Get via [List Storages](#operation/api.storages.getMany). Storage identifier of the SRX segmentation rules file. Read more about [Custom Segmentation](https://support.crowdin.com/custom-segmentation/#segmentation-examples). */
	srxStorageId?: number;
	/** File format export pattern. Defines file name and path in resulting translations bundle __Note:__ Can't contain `: * ? " < > |` symbols */
	exportPattern?: string | null;
};

/** A JSON Patch operation as defined by [RFC 6902](https://tools.ietf.org/html/rfc6902#section-4) */
export type CrowdinReportSettingsTemplateOperationInput = {
	/** Patch operation to perform */
	op: 'replace' | 'test';
	/** A JSON Pointer as defined by <a href="https://tools.ietf.org/html/rfc6901" target="_blank">RFC 6901</a> */
	path: '/name' | '/isPublic' | '/currency' | '/unit' | '/mode' | '/config';
};

/** A JSON Patch document as defined by <a href="https://tools.ietf.org/html/rfc6902#section-3" target="_blank">RFC 6902</a> */
export type CrowdinReportSettingsTemplatePatchInput =
	Array<CrowdinReportSettingsTemplateOperationInput>;

/** A JSON Patch operation as defined by [RFC 6902](https://tools.ietf.org/html/rfc6902#section-4) */
export type CrowdinScreenshotOperationInput = {
	/** Patch operation to perform */
	op: 'replace' | 'test';
	/** A JSON Pointer as defined by <a href="https://tools.ietf.org/html/rfc6901" target="_blank">RFC 6901</a> */
	path: '/name' | '/labelIds';
};

/** A JSON Patch document as defined by <a href="https://tools.ietf.org/html/rfc6902#section-3" target="_blank">RFC 6902</a> */
export type CrowdinScreenshotPatchInput =
	Array<CrowdinScreenshotOperationInput>;

export type CrowdinSpreadsheetFileImportOptionsInput = {
	/** If `true`, the first row of the file is treated as a header and is not imported. __Note:__ For XLSX files with `parserVersion` 9 or later, the header is the first non-empty row of each sheet */
	firstLineContainsHeader?: boolean;
	/** If `true`, hidden sheets are imported */
	importHiddenSheets?: boolean;
	/** If `true`, hidden rows are imported */
	importHiddenRows?: boolean;
	/** If `true`, translations identical to the source strings are imported. Applies only when adding a file with `importTranslations` set to `true` */
	importEqSuggestions?: boolean;
	/** If `true`, the imported translations are approved automatically. Applies only when adding a file with `importTranslations` set to `true` */
	autoApproveImported?: boolean;
	/** If `true`, translations of hidden strings are imported. Applies only when adding a file with `importTranslations` set to `true` */
	translateHidden?: boolean;
	/** If `true`, the imported translations are added to Translation Memory. Applies only when adding a file with `importTranslations` set to `true` */
	addToTm?: boolean;
	/** If `true`, long texts are split into smaller text segments. __Note:__ When this option is enabled, translations from the language columns may not be imported for texts split into several segments */
	contentSegmentation?: boolean;
	/** Storage Identifier. Get via [List Storages](#operation/api.storages.getMany). Storage identifier of the SRX segmentation rules file. Read more about [Custom Segmentation](https://support.crowdin.com/custom-segmentation/#segmentation-examples). */
	srxStorageId?: number;
	/** If `true`, translations from the language columns defined in `scheme` are imported along with the source strings */
	importTranslations?: boolean;
	scheme?: CrowdinSpreadsheetFileImportSchemaInput;
};

/** Defines data columns mapping. The column numbering starts at 0 */
export type CrowdinSpreadsheetFileImportSchemaInput = {
	/** Defines empty column */
	none?: number;
	/** Defines identifier column number */
	identifier?: number;
	/** Defines source phrase column number */
	sourcePhrase?: number;
	/** Defines source or translation column number */
	sourceOrTranslation?: number;
	/** Defines translation column number */
	translation?: number;
	/** Defines context column number */
	context?: number;
	/** Defines max length column number */
	maxLength?: number;
	/** Defines visible status `yes` as show and `no` as hidden */
	translatable?: number;
	/** Defines labels column number */
	labels?: number;
};

export type CrowdinStringBasedEngineMtPreTranslateProjectSettingsFormInput = {
	mtId: number;
	/** Specify an array of languageIds to use specific languages, or use the string `all` to include all supported languages. Retrieve languageIds via the [List Supported Languages](#operation/api.languages.getMany) endpoint */
	languageIds: 'all' | Array<string>;
};

export type CrowdinStringBasedOtherFilesStringBasedImportOptionsInput = {
	/** Defines whether to split long texts into smaller text segments. Only for __android__, __arb__, __macosx__, __json__, __xlsx__, __csv__, __xliff13__, __xliff_two4__ files. __Note:__ When Content segmentation is enabled, the translation upload is handled by an experimental machine learning… */
	contentSegmentation?: boolean;
	/** Storage Identifier. Get via [List Storages](#operation/api.storages.getMany). Storage identifier of the SRX segmentation rules file. Read more about [Custom Segmentation](https://support.crowdin.com/custom-segmentation/#segmentation-examples). */
	srxStorageId?: number;
};

export type CrowdinStringBasedPromptAiPreTranslateProjectSettingsFormInput = {
	/** AI Prompt Identifier. Get via [List AI Prompts](#operation/api.ai.prompts.getMany) */
	aiPromptId: number;
	/** Specify an array of languageIds to use specific languages, or use the string `all` to include all supported languages. Retrieve languageIds via the [List Supported Languages](#operation/api.languages.getMany) endpoint */
	languageIds: 'all' | Array<string>;
};

export type CrowdinStringBasedStringBasedFileUploadOptionsInput =
	| CrowdinStringBasedStringBasedSpreadsheetFileUploadOptionsInput
	| CrowdinStringBasedStringBasedStringCatalogImportOptionsInput
	| CrowdinStringBasedOtherFilesStringBasedImportOptionsInput;

/** Values available: * empty value or 'auto' — Try to detect file type by extension or MIME type * 'android' — Android (*.xml) * 'macosx' — Mac OS X / iOS (*.strings) * 'arb' — Application Resource Bundle (*.arb) * 'csv' — Comma Separated Values (*.csv) * 'json' — Generic JSON (*.json) * 'xliff' —… */
export type CrowdinStringBasedStringBasedProjectFileTypeInput =
	| 'auto'
	| 'android'
	| 'macosx'
	| 'arb'
	| 'csv'
	| 'json'
	| 'xlsx'
	| 'xliff'
	| 'xliff_two'
	| 'resx'
	| 'gettext'
	| 'i18next_json'
	| 'properties'
	| 'properties_xml'
	| 'properties_play'
	| 'yaml'
	| 'string_catalog'
	| 'nestjs_i18n'
	| 'stringsdict';

export type CrowdinStringBasedStringBasedSpreadsheetFileUploadOptionsInput = {
	scheme?: CrowdinStringBasedStringBasedSpreadsheetFileUploadSchemaInput;
};

/** Defines data columns mapping. The column numbering starts at 0 */
export type CrowdinStringBasedStringBasedSpreadsheetFileUploadSchemaInput = {
	/** Defines empty column */
	none?: number;
	/** Defines identifier column number */
	identifier?: number;
	/** Defines source phrase column number */
	sourcePhrase?: number;
	/** Defines source or translation column number */
	sourceOrTranslation?: number;
	/** Defines translation column number */
	translation?: number;
	/** Defines context column number */
	context?: number;
	/** Defines visible status `yes` as show and `no` as hidden */
	translatable?: number;
};

export type CrowdinStringBasedStringBasedStringCatalogImportOptionsInput = {
	/** Determines whether to import the key as source string if it does not exist. */
	importKeyAsSource?: boolean;
	/** Defines whether to import translations from the file */
	importTranslations?: boolean;
};

export type CrowdinStringBasedlanguageMappingUkInput = {
	name?: string;
	two_letters_code?: string;
	three_letters_code?: string;
	locale?: string;
	locale_with_underscore?: string;
	android_code?: string;
	osx_code?: string;
	osx_locale?: string;
};

export type CrowdinStringBasedqaCheckCategoriesInput = {
	empty?: boolean;
	size?: boolean;
	tags?: boolean;
	spaces?: boolean;
	variables?: boolean;
	punctuation?: boolean;
	symbolRegister?: boolean;
	specialSymbols?: boolean;
	wrongTranslation?: boolean;
	spellcheck?: boolean;
	icu?: boolean;
	terms?: boolean;
	duplicate?: boolean;
	ftl?: boolean;
	android?: boolean;
	numbers?: boolean;
	ai?: boolean;
	outdated?: boolean;
	mdx?: boolean;
	unifiedPlaceholders?: boolean;
};

export type CrowdinStringBasedqaChecksIgnorableCategoriesInput = {
	empty?: boolean;
	size?: boolean;
	tags?: boolean;
	spaces?: boolean;
	variables?: boolean;
	punctuation?: boolean;
	symbolRegister?: boolean;
	specialSymbols?: boolean;
	wrongTranslation?: boolean;
	spellcheck?: boolean;
	icu?: boolean;
	terms?: boolean;
	duplicate?: boolean;
	ftl?: boolean;
	android?: boolean;
	numbers?: boolean;
	ai?: boolean;
	outdated?: boolean;
	mdx?: boolean;
	unifiedPlaceholders?: boolean;
};

export type CrowdinStringCatalogFileFormatSettingsInput = {
	/** Determines whether to import the key as source string if it does not exist. */
	importKeyAsSource?: boolean;
	/** Defines whether to import translations from the file */
	importTranslations?: boolean;
	/** File format export pattern. Defines file name and path in resulting translations bundle __Note:__ Can't contain `: * ? " < > |` symbols */
	exportPattern?: string | null;
};

export type CrowdinStringCatalogImportOptionsInput = {
	/** If `true`, the key is imported as the source string for strings that have no source text. If not set, the value from the String Catalog [file format settings](#operation/api.projects.file-format-settings.getMany) of the project is used (Parser configuration in the UI) */
	importKeyAsSource?: boolean;
	/** If `true`, the translations stored in the file are imported along with the source strings. If not set, the value from the String Catalog [file format settings](#operation/api.projects.file-format-settings.getMany) of the project is used (Parser configuration in the UI) */
	importTranslations?: boolean;
};

/** A JSON Patch (222) operation as defined by [RFC 6902](https://tools.ietf.org/html/rfc6902#section-4) */
export type CrowdinStringCommentMassOperationInput = {
	/** Patch operation to perform */
	op: 'replace' | 'remove' | 'add';
	/** A JSON Pointer as defined by <a href="https://tools.ietf.org/html/rfc6901" target="_blank">RFC 6901</a> */
	path: string;
};

/** A JSON Patch document as defined by <a href="https://tools.ietf.org/html/rfc6902#section-3" target="_blank">RFC 6902</a> */
export type CrowdinStringCommentMassPatchInput =
	Array<CrowdinStringCommentMassOperationInput>;

/** A JSON Patch operation as defined by [RFC 6902](https://tools.ietf.org/html/rfc6902#section-4) */
export type CrowdinStringCommentOperationInput = {
	/** Patch operation to perform */
	op: 'replace' | 'test';
	/** A JSON Pointer as defined by <a href="https://tools.ietf.org/html/rfc6901" target="_blank">RFC 6901</a> */
	path: '/text' | '/issueStatus';
};

/** A JSON Patch document as defined by <a href="https://tools.ietf.org/html/rfc6902#section-3" target="_blank">RFC 6902</a> */
export type CrowdinStringCommentPatchInput =
	Array<CrowdinStringCommentOperationInput>;

/** A JSON Patch operation as defined by [RFC 6902](https://tools.ietf.org/html/rfc6902#section-4) */
export type CrowdinStringMassOperationInput = {
	/** Patch operation to perform */
	op: 'replace' | 'remove' | 'add';
	/** A JSON Pointer as defined by <a href="https://tools.ietf.org/html/rfc6901" target="_blank">RFC 6901</a> */
	path: string;
};

/** A JSON Patch document as defined by <a href="https://tools.ietf.org/html/rfc6902#section-3" target="_blank">RFC 6902</a> */
export type CrowdinStringMassPatchInput =
	Array<CrowdinStringMassOperationInput>;

/** A JSON Patch operation as defined by [RFC 6902](https://tools.ietf.org/html/rfc6902#section-4) */
export type CrowdinStringOperationInput = {
	/** Patch operation to perform */
	op: 'replace' | 'test';
	/** A JSON Pointer as defined by <a href="https://tools.ietf.org/html/rfc6901" target="_blank">RFC 6901</a> */
	path:
		| '/identifier'
		| '/text'
		| '/text/{pluralCategoryName}'
		| '/context'
		| '/isHidden'
		| '/maxLength'
		| '/labelIds';
};

/** A JSON Patch document as defined by <a href="https://tools.ietf.org/html/rfc6902#section-3" target="_blank">RFC 6902</a> */
export type CrowdinStringPatchInput = Array<CrowdinStringOperationInput>;

/** A JSON Patch operation as defined by [RFC 6902](https://tools.ietf.org/html/rfc6902#section-4) */
export type CrowdinStyleGuideOperationInput = {
	/** Patch operation to perform */
	op: 'replace' | 'test' | 'remove';
	/** A JSON Pointer as defined by <a href="https://tools.ietf.org/html/rfc6901" target="_blank">RFC 6901</a> */
	path:
		| '/name'
		| '/aiInstructions'
		| '/languageIds'
		| '/projectIds'
		| '/isShared'
		| '/storageId'
		| '/managerIds/{managerId}';
};

/** A JSON Patch document as defined by <a href="https://tools.ietf.org/html/rfc6902#section-3" target="_blank">RFC 6902</a> */
export type CrowdinStyleGuidePatchInput =
	Array<CrowdinStyleGuideOperationInput>;

/** A JSON Patch operation as defined by [RFC 6902](https://tools.ietf.org/html/rfc6902#section-4) */
export type CrowdinSystemStringsExporterSettingsOperationInput = {
	/** Patch operation to perform */
	op: 'replace' | 'test';
	/** A JSON Pointer as defined by <a href="https://tools.ietf.org/html/rfc6902#section-3" target="_blank">RFC 6902</a> */
	path: '/format' | '/settings';
};

/** A JSON Patch document as defined by <a href="https://tools.ietf.org/html/rfc6902#section-3" target="_blank">RFC 6902</a> */
export type CrowdinSystemStringsExporterSettingsPatchInput =
	Array<CrowdinSystemStringsExporterSettingsOperationInput>;

export type CrowdinTagCollectionCreateFormInput =
	Array<CrowdinTagCreateFormInput>;

export type CrowdinTagCollectionReplaceFormInput =
	Array<CrowdinTagCreateFormInput>;

export type CrowdinTagCreateFormInput = {
	/** String Identifier. Get via [List Strings](#operation/api.projects.strings.getMany) */
	stringId: number;
	position?: CrowdinTagPositionSchemeInput;
};

/** A JSON Patch operation as defined by [RFC 6902](https://tools.ietf.org/html/rfc6902#section-4) */
export type CrowdinTagOperationInput = {
	/** Patch operation to perform */
	op: 'replace' | 'test';
	/** A JSON Pointer as defined by <a href="https://tools.ietf.org/html/rfc6901" target="_blank">RFC 6901</a> */
	path: '/stringId' | '/position';
};

/** A JSON Patch document as defined by <a href="https://tools.ietf.org/html/rfc6902#section-3" target="_blank">RFC 6902</a> */
export type CrowdinTagPatchInput = Array<CrowdinTagOperationInput>;

export type CrowdinTagPositionSchemeInput = {
	x: number;
	y: number;
	width: number;
	height: number;
};

export type CrowdinTagReplaceFormInput = {
	/** Automatically tags screenshot and replaces old tags with new ones-- */
	autoTag: boolean;
	/** File Identifier. Get via [List Files](#operation/api.projects.files.getMany) __Note:__ Can't be used with `directoryId` or `branchId` in same request */
	fileId?: number;
	/** Branch identifier. Get via [List Branches](#operation/api.projects.branches.getMany) __Note:__ Can't be used with `fileId` or `directoryId` in the same request */
	branchId?: number;
	/** Directory Identifier. Get via [List Directories](#operation/api.projects.directories.getMany) __Note:__ Can't be used with `fileId` or `branchId` in same request */
	directoryId?: number;
};

/** A JSON Patch operation as defined by RFC 6902 */
export type CrowdinTaskCommentOperationInput = {
	/** Patch operation to perform */
	op: 'replace';
	/** A JSON Pointer path */
	path: '/text' | '/timeSpent';
	/** The value to replace with */
	value: string | number;
};

/** A JSON Patch document as defined by RFC 6902 */
export type CrowdinTaskCommentPatchInput =
	Array<CrowdinTaskCommentOperationInput>;

/** A JSON Patch operation as defined by [RFC 6902](https://tools.ietf.org/html/rfc6902#section-4) */
export type CrowdinTaskOperationInput = {
	/** Patch operation to perform */
	op: 'replace' | 'test';
	/** A JSON Pointer as defined by <a href="https://tools.ietf.org/html/rfc6901" target="_blank">RFC 6901</a> __Note__: `splitFiles` is deprecated, use `splitContent` instead */
	path:
		| '/status'
		| '/title'
		| '/description'
		| '/deadline'
		| '/startedAt'
		| '/resolvedAt'
		| '/splitFiles'
		| '/splitContent'
		| '/fileIds'
		| '/directoryIds'
		| '/branchIds'
		| '/stringIds'
		| '/assignees'
		| '/dateFrom'
		| '/dateTo'
		| '/translationsUpdatedDateFrom'
		| '/translationsUpdatedDateTo'
		| '/labelIds'
		| '/labelMatchRule'
		| '/excludeLabelIds'
		| '/excludeLabelMatchRule'
		| '/skipAssignedStrings'
		| '/resetScope'
		| '/generateCostEstimate'
		| '/generateTranslationCost'
		| '/reportSettingsTemplateId'
		| '/batchId';
};

/** A JSON Patch document as defined by <a href="https://tools.ietf.org/html/rfc6902#section-3" target="_blank">RFC 6902</a> */
export type CrowdinTaskPatchInput = Array<
	| CrowdinTaskOperationInput
	| CrowdinVendorTaskOperationInput
	| CrowdinPendingTaskOperationInput
	| CrowdinVendorPendingTaskOperationInput
>;

/** A JSON Patch operation as defined by [RFC 6902](https://tools.ietf.org/html/rfc6902#section-4) */
export type CrowdinTaskSettingsTemplateOperationInput = {
	/** Patch operation to perform */
	op: 'replace' | 'test';
	/** A JSON Pointer as defined by <a href="https://tools.ietf.org/html/rfc6901" target="_blank">RFC 6901</a> */
	path: '/name' | '/config' | '/config/languages';
};

/** A JSON Patch document as defined by <a href="https://tools.ietf.org/html/rfc6902#section-3" target="_blank">RFC 6902</a> */
export type CrowdinTaskSettingsTemplatePatchInput =
	Array<CrowdinTaskSettingsTemplateOperationInput>;

/** A JSON Patch operation as defined by [RFC 6902](https://tools.ietf.org/html/rfc6902#section-4) */
export type CrowdinTermOperationInput = {
	/** Patch operation to perform */
	op: 'replace' | 'test';
	/** A JSON Pointer as defined by [RFC 6901](https://tools.ietf.org/html/rfc6901) */
	path:
		| '/text'
		| '/description'
		| '/partOfSpeech'
		| '/status'
		| '/type'
		| '/gender'
		| '/url'
		| '/note';
};

/** A JSON Patch document as defined by [RFC 6902](https://tools.ietf.org/html/rfc6902#section-3) */
export type CrowdinTermPatchInput = Array<CrowdinTermOperationInput>;

/** Defines data columns mapping. The passed value should be an associative array containing both language id and column number: * `{languageId}` – Crowdin id for the specified language. Get via [List Supported Languages](#operation/api.languages.getMany) * `{columnNumber}` – a column number. Please… */
export type CrowdinTmLanguageSchemeInput = { [key: string]: number };

/** A JSON Patch operation as defined by [RFC 6902](https://tools.ietf.org/html/rfc6902#section-4) */
export type CrowdinTmOperationInput = {
	/** Patch operation to perform */
	op: 'replace' | 'test' | 'remove';
	/** A JSON Pointer as defined by <a href="https://tools.ietf.org/html/rfc6901" target="_blank">RFC 6901</a> */
	path: '/name' | '/languageId' | '/isShared' | '/managerIds/{managerId}';
};

/** A JSON Patch document as defined by <a href="https://tools.ietf.org/html/rfc6902#section-3" target="_blank">RFC 6902</a> */
export type CrowdinTmPatchInput = Array<CrowdinTmOperationInput>;

export type CrowdinTmSegmentCreateFormInput = {
	records: Array<{
		/** Language Identifier. Get via [List Supported Languages](#operation/api.languages.getMany) */
		languageId?: string;
		/** Record text */
		text?: string;
	}>;
};

/** A JSON Patch `Add` operation as defined by [RFC 6902](https://tools.ietf.org/html/rfc6902#section-4.1) */
export type CrowdinTmSegmentMassOperationAddInput = {
	/** Patch operation to perform */
	op?: 'add';
	/** A JSON Pointer as defined by <a href="https://tools.ietf.org/html/rfc6901" target="_blank">RFC 6901</a> */
	path?: '/-';
	value: CrowdinTmSegmentCreateFormInput;
};

/** A JSON Patch `Add` operation that appends a new record (translation in a previously absent language) to an existing TM segment */
export type CrowdinTmSegmentMassOperationAddRecordInput = {
	/** Patch operation to perform */
	op?: 'add';
	/** A JSON Pointer as defined by <a href="https://tools.ietf.org/html/rfc6901" target="_blank">RFC 6901</a> */
	path?: '/{segmentId}/records/-';
	value: {
		/** Language Identifier. Get via [List Supported Languages](#operation/api.languages.getMany) */
		languageId?: string;
		text?: string;
	};
};

/** A JSON Patch `Remove` operation as defined by [RFC 6902](https://tools.ietf.org/html/rfc6902#section-4.2) */
export type CrowdinTmSegmentMassOperationRemoveInput = {
	/** Patch operation to perform */
	op?: 'remove';
	/** A JSON Pointer as defined by <a href="https://tools.ietf.org/html/rfc6901" target="_blank">RFC 6901</a> */
	path?: '/{segmentId}';
};

/** A JSON Patch `Remove` operation that deletes a single record (translation in a specific language) from an existing TM segment */
export type CrowdinTmSegmentMassOperationRemoveRecordInput = {
	/** Patch operation to perform */
	op?: 'remove';
	/** A JSON Pointer as defined by <a href="https://tools.ietf.org/html/rfc6901" target="_blank">RFC 6901</a> */
	path?: '/{segmentId}/records/{recordId}';
};

/** A JSON Patch `Replace` operation as defined by [RFC 6902](https://tools.ietf.org/html/rfc6902#section-4.3) */
export type CrowdinTmSegmentMassOperationReplaceInput = {
	/** Patch operation to perform */
	op?: 'replace';
	/** A JSON Pointer as defined by <a href="https://tools.ietf.org/html/rfc6901" target="_blank">RFC 6901</a> */
	path?: '/{segmentId}/records/{recordId}/text';
	value: string;
};

/** A JSON Patch operation as defined by [RFC 6902](https://tools.ietf.org/html/rfc6902#section-4) */
export type CrowdinTmSegmentOperationInput = {
	/** Patch operation to perform */
	op: 'add' | 'replace' | 'remove';
	/** A JSON Pointer as defined by <a href="https://tools.ietf.org/html/rfc6901" target="_blank">RFC 6901</a> */
	path: '/records/-' | '/records/{recordId}/text' | '/records/{recordId}';
};

/** A JSON Patch document as defined by <a href="https://tools.ietf.org/html/rfc6902#section-3" target="_blank">RFC 6902</a> */
export type CrowdinTmSegmentPatchInput = Array<CrowdinTmSegmentOperationInput>;

/** A JSON Patch (222) operation as defined by [RFC 6902](https://tools.ietf.org/html/rfc6902#section-4) */
export type CrowdinTranslationMassOperationInput = {
	/** Patch operation to perform */
	op: 'remove' | 'add' | 'replace';
};

/** A JSON Patch document as defined by <a href="https://tools.ietf.org/html/rfc6902#section-3" target="_blank">RFC 6902</a> */
export type CrowdinTranslationMassPatchInput =
	Array<CrowdinTranslationMassOperationInput>;

export type CrowdinTranslationQaCheckValidateCollectionFormInput =
	Array<CrowdinTranslationQaCheckValidateFormInput>;

export type CrowdinTranslationQaCheckValidateFormInput = {
	/** String Identifier. Get via [List Strings](#operation/api.projects.strings.getMany) */
	stringId: number;
	/** Language Identifier. Get via [Project Target Languages](#operation/api.projects.get) */
	languageId: string;
	/** Translation text */
	text: string;
	/** Plural form. Acceptable keys are `zero`, `one`, `two`, `few`, `many`, and `other` */
	pluralCategoryName?: string;
};

export type CrowdinTxtFileFormatSettingsInput = {
	/** Storage Identifier. Get via [List Storages](#operation/api.storages.getMany). Storage identifier of the SRX segmentation rules file. Read more about [Custom Segmentation](https://support.crowdin.com/custom-segmentation/#segmentation-examples). */
	srxStorageId?: number;
	/** File format export pattern. Defines file name and path in resulting translations bundle __Note:__ Can't contain `: * ? " < > |` symbols */
	exportPattern?: string | null;
};

/** A JSON Patch operation as defined by [RFC 6902](https://tools.ietf.org/html/rfc6902#section-4) */
export type CrowdinUserOperationInput = {
	value: string;
	/** Patch operation to perform */
	op: 'replace';
	/** A JSON Pointer as defined by <a href="https://tools.ietf.org/html/rfc6901" target="_blank">RFC 6901</a> */
	path: '/username' | '/fullName' | '/timezone' | '/avatarStorageId';
};

/** A JSON Patch operation as defined by [RFC 6902](https://tools.ietf.org/html/rfc6902#section-4) */
export type CrowdinUserReportSettingsTemplateOperationInput = {
	/** Patch operation to perform */
	op: 'replace' | 'test';
	/** A JSON Pointer as defined by <a href="https://tools.ietf.org/html/rfc6901" target="_blank">RFC 6901</a> */
	path: '/name' | '/currency' | '/unit' | '/config';
};

/** A JSON Patch document as defined by <a href="https://tools.ietf.org/html/rfc6902#section-3" target="_blank">RFC 6902</a> */
export type CrowdinUserReportSettingsTemplatePatchInput =
	Array<CrowdinUserReportSettingsTemplateOperationInput>;

/** A JSON Patch operation as defined by [RFC 6902](https://tools.ietf.org/html/rfc6902#section-4) */
export type CrowdinUserTaskOperationInput = {
	/** Patch operation to perform */
	op: 'replace';
	/** A JSON Pointer as defined by <a href="https://tools.ietf.org/html/rfc6901" target="_blank">RFC 6901</a> */
	path: '/isArchived';
	/** Acceptable values: * `true` – archive task * `false` – move a task from archived to a list of all tasks. */
	value: boolean;
};

/** A JSON Patch document as defined by <a href="https://tools.ietf.org/html/rfc6902#section-3" target="_blank">RFC 6902</a> */
export type CrowdinUserTaskPatchInput = Array<CrowdinUserTaskOperationInput>;

export type CrowdinVdfFileFormatSettingsInput = {
	/** Defines whether to convert placeholders to the ICU MessageFormat syntax. */
	convertIcu?: boolean;
	/** Defines whether to append _gender suffix to variable names when converting gender ICU to ICU MessageFormat. __Note:__ Can be enabled only when `convertIcu` is `true`. */
	addGenderArgument?: boolean;
	/** File format export pattern. Defines file name and path in resulting translations bundle __Note:__ Can't contain `: * ? " < > |` symbols */
	exportPattern?: string | null;
};

export type CrowdinVdfFileImportOptionsInput = {
	/** Defines whether to convert placeholders to the ICU MessageFormat syntax. */
	convertIcu?: boolean;
	/** Defines whether to append _gender suffix to variable names when converting gender ICU to ICU MessageFormat. __Note:__ Can be enabled only when `convertIcu` is `true`. */
	addGenderArgument?: boolean;
};

/** A JSON Patch operation as defined by [RFC 6902](https://tools.ietf.org/html/rfc6902#section-4) */
export type CrowdinVendorPendingTaskOperationInput = {
	/** Patch operation to perform */
	op: 'replace' | 'test';
	/** A JSON Pointer as defined by [RFC 6901](https://tools.ietf.org/html/rfc6901) For `crowdin_language_service` and `undertow` tasks, the `/assignees` path is accepted only from the manager of that vendor. */
	path: '/title' | '/description' | '/assignees';
};

/** A JSON Patch operation as defined by [RFC 6902](https://tools.ietf.org/html/rfc6902#section-4) */
export type CrowdinVendorTaskOperationInput = {
	/** Patch operation to perform */
	op: 'replace' | 'test';
	/** A JSON Pointer as defined by [RFC 6901](https://tools.ietf.org/html/rfc6901) The `/assignees` and `/splitContent` paths are accepted only for `crowdin_language_service` and `undertow` tasks and only from the manager of that vendor. */
	path: '/title' | '/description' | '/status' | '/assignees' | '/splitContent';
};

export type CrowdinVsdxFileImportOptionsInput = {
	/** When checked, strips additional formatting tags related to text spacing. */
	cleanTagsAggressively?: boolean;
	/** When checked, exposes hidden hyperlinks for translation. */
	translateHyperlinkUrls?: boolean;
	/** Defines whether to split long texts into smaller text segments. */
	contentSegmentation?: boolean;
	/** Storage Identifier. Get via [List Storages](#operation/api.storages.getMany). Storage identifier of the SRX segmentation rules file. Read more about [Custom Segmentation](https://support.crowdin.com/custom-segmentation/#segmentation-examples). */
	srxStorageId?: number;
};

export type CrowdinWebXmlFileFormatSettingsInput = {
	/** Defines whether to split long texts into smaller text segments. __Important!__ This option disables the possibility to upload existing translations for XML files when enabled. */
	contentSegmentation?: boolean;
	/** Storage Identifier. Get via [List Storages](#operation/api.storages.getMany). Storage identifier of the SRX segmentation rules file. Read more about [Custom Segmentation](https://support.crowdin.com/custom-segmentation/#segmentation-examples). */
	srxStorageId?: number;
	/** Specify tags that should be considered inline */
	inlineTags?: Array<string>;
	/** File format export pattern. Defines file name and path in resulting translations bundle __Note:__ Can't contain `: * ? " < > |` symbols */
	exportPattern?: string | null;
};

export type CrowdinWebXmlFileImportOptionsInput = {
	/** Specify tags that should be considered inline */
	inlineTags?: Array<string>;
	/** HTML attributes (e.g., src, href, data) will be imported as hidden strings. */
	hideAttributeValues?: boolean;
	/** Defines whether to split long texts into smaller text segments. */
	contentSegmentation?: boolean;
	/** Storage Identifier. Get via [List Storages](#operation/api.storages.getMany). Storage identifier of the SRX segmentation rules file. Read more about [Custom Segmentation](https://support.crowdin.com/custom-segmentation/#segmentation-examples). */
	srxStorageId?: number;
};

/** A JSON Patch operation as defined by [RFC 6902](https://tools.ietf.org/html/rfc6902#section-4) */
export type CrowdinWebhookOperationInput = {
	/** Patch operation to perform */
	op: 'replace' | 'test';
	/** A JSON Pointer as defined by <a href="https://tools.ietf.org/html/rfc6901" target="_blank">RFC 6901</a> */
	path:
		| '/name'
		| '/isActive'
		| '/batchingEnabled'
		| '/contentType'
		| '/events'
		| '/headers'
		| '/requestType'
		| '/payload';
};

/** A JSON Patch document as defined by <a href="https://tools.ietf.org/html/rfc6902#section-3" target="_blank">RFC 6902</a> */
export type CrowdinWebhookPatchInput = Array<CrowdinWebhookOperationInput>;

export type CrowdinXliffFileFormatSettingsInput = {
	/** Defines whether to split long texts into smaller text segments. __Important!__ This option disables the possibility to upload existing translations for xliff files when enabled. */
	contentSegmentation?: boolean;
	/** Storage Identifier. Get via [List Storages](#operation/api.storages.getMany). Storage identifier of the SRX segmentation rules file. Read more about [Custom Segmentation](https://support.crowdin.com/custom-segmentation/#segmentation-examples). */
	srxStorageId?: number;
	/** File format export pattern. Defines file name and path in resulting translations bundle __Note:__ Can't contain `: * ? " < > |` symbols */
	exportPattern?: string | null;
};

export type CrowdinXliffSystemStringsExporterSettingsSettingsInput = {
	languagePairMapping?: CrowdinLanguagePairMappingInput;
	/** Copy source to empty target. */
	copySourceToEmptyTarget?: boolean;
	/** Export comments added by translators. */
	exportTranslatorsComment?: boolean;
};

export type CrowdinXliffTwoFileFormatSettingsInput = {
	/** Defines whether to split long texts into smaller text segments. __Important!__ This option disables the possibility to upload existing translations for xliff 2.0 files when enabled. */
	contentSegmentation?: boolean;
	/** Storage Identifier. Get via [List Storages](#operation/api.storages.getMany). Storage identifier of the SRX segmentation rules file. Read more about [Custom Segmentation](https://support.crowdin.com/custom-segmentation/#segmentation-examples). */
	srxStorageId?: number;
	/** File format export pattern. Defines file name and path in resulting translations bundle __Note:__ Can't contain `: * ? " < > |` symbols */
	exportPattern?: string | null;
};

export type CrowdinXlsxFileFormatSettingsInput = {
	/** Defines whether to split long texts into smaller text segments. __Important!__ This option disables the possibility to upload existing translations for XLSX files when enabled. */
	contentSegmentation?: boolean;
	/** Storage Identifier. Get via [List Storages](#operation/api.storages.getMany). Storage identifier of the SRX segmentation rules file. Read more about [Custom Segmentation](https://support.crowdin.com/custom-segmentation/#segmentation-examples). */
	srxStorageId?: number;
	/** File format export pattern. Defines file name and path in resulting translations bundle __Note:__ Can't contain `: * ? " < > |` symbols */
	exportPattern?: string | null;
};

export type CrowdinXmlFileFormatSettingsInput = {
	/** Defines whether to translate texts placed inside the tags */
	translateContent?: boolean;
	/** Defines whether to translate tags attributes */
	translateAttributes?: boolean;
	/** This is an array of strings, where each item is the XPaths to DOM element that should be imported. Supported XPath patterns: * `/path/to/node` — Absolute path to a specific node * `/path/to/attribute[@attr]` — Absolute path to an attribute * `//node` — All nodes with the specified name *… */
	translatableElements?: Array<string>;
	/** Defines whether to split long texts into smaller text segments. __Important!__ This option disables the possibility to upload existing translations for XML files when enabled. */
	contentSegmentation?: boolean;
	/** Storage Identifier. Get via [List Storages](#operation/api.storages.getMany). Storage identifier of the SRX segmentation rules file. Read more about [Custom Segmentation](https://support.crowdin.com/custom-segmentation/#segmentation-examples). */
	srxStorageId?: number;
	/** Specify tags that should be considered inline */
	inlineTags?: Array<string>;
	/** File format export pattern. Defines file name and path in resulting translations bundle __Note:__ Can't contain `: * ? " < > |` symbols */
	exportPattern?: string | null;
};

export type CrowdinXmlFileImportOptionsInput = {
	/** Defines whether to translate texts placed inside the tags */
	translateContent?: boolean;
	/** Defines whether to translate tags attributes */
	translateAttributes?: boolean;
	/** Specify tags that should be considered inline */
	inlineTags?: Array<string>;
	/** Defines whether to split long texts into smaller text segments. __Important!__ This option disables the possibility to upload existing translations for XML files when enabled. */
	contentSegmentation?: boolean;
	/** This is an array of strings, where each item is the XPaths to DOM element that should be imported. Supported XPath patterns: - `/path/to/node` — Absolute path to a specific node - `/path/to/attribute[@attr]` — Absolute path to an attribute - `//node` — All nodes with the specified name -… */
	translatableElements?: Array<string>;
	/** Storage Identifier. Get via [List Storages](#operation/api.storages.getMany). Storage identifier of the SRX segmentation rules file. Read more about [Custom Segmentation](https://support.crowdin.com/custom-segmentation/#segmentation-examples). */
	srxStorageId?: number;
};

export type CrowdinXmlFileUpdateOptionsInput = {
	/** Defines whether to translate texts placed inside the tags */
	translateContent?: boolean;
	/** Defines whether to translate tags attributes */
	translateAttributes?: boolean;
	/** Specify tags that should be considered inline */
	inlineTags?: Array<string>;
	/** Defines whether to split long texts into smaller text segments. __Important!__ This option disables the possibility to upload existing translations for XML files when enabled. */
	contentSegmentation?: boolean;
	/** Storage Identifier. Get via [List Storages](#operation/api.storages.getMany). Storage identifier of the SRX segmentation rules file. Read more about [Custom Segmentation](https://support.crowdin.com/custom-segmentation/#segmentation-examples). */
	srxStorageId?: number;
};

export type CrowdinAiPromptCompletionResourcesCustomInput = {
	projectId: number;
	/** __Note__: If not specified, the source language of the project will be used */
	sourceLanguageId?: string;
	targetLanguageId?: string;
	/** __Note:__ Must be used together with `targetLanguageId`. You can assign up to 500 strings at a time. */
	stringIds?: Array<number>;
	overridePromptValues?: CrowdinAiPromptCompletionResourcesOverridePromptValuesCustomInput;
	customInstruction?: string;
};

export type CrowdinAiPromptCompletionResourcesOverridePromptValuesCommonInput =
	{
		sourceLanguage?: string;
		targetLanguage?: string;
		/** Example: `{"strings":[{"id":5515318,"text":"About...","key":"about","context":"about","maxLength":null},{"id":5515319,"text":"About Me","key":"about_me","context":"about_me","maxLength":null},{"id":5515320,"text":"Current… */
		strings?: string;
		tm?: string;
		terms?: string;
		fileName?: string;
		fileContext?: string;
		siblingsStrings?: string;
		projectName?: string;
		projectDescription?: string;
		/** Deprecated. Use `projectDescription` instead. */
		projectPublicDescription?: string;
	};

export type CrowdinAiPromptCompletionResourcesOverridePromptValuesCustomInput =
	CrowdinAiPromptCompletionResourcesOverridePromptValuesCommonInput & {
		fileContent?: string;
		filteredStrings?: string;
	};

export type CrowdinAiPromptCompletionResourcesOverridePromptValuesPreTranslateInput =
	CrowdinAiPromptCompletionResourcesOverridePromptValuesCommonInput & {
		pluralForms?: string;
		fileContent?: string;
	};

export type CrowdinAiPromptCompletionResourcesOverridePromptValuesQaCheckInput =
	{
		sourceLanguage?: string;
		targetLanguage?: string;
		/** Example: `{"translationUnits":[{"id":"c9f4b768-5d71-4fd6-a3db-85f1f8dbe664","source":{"id":5515320,"text":"Current Password","key":"current_password","context":"current_password","maxLength":null},"translation":{"id":5515321,"text":"Створити пароль"}}]}` __Note:__ The provided data should follow… */
		translationUnits?: string;
		tm?: string;
		terms?: string;
		fileName?: string;
		fileContext?: string;
		projectName?: string;
		projectDescription?: string;
		/** Deprecated. Use `projectDescription` instead. */
		projectPublicDescription?: string;
	};

export type CrowdinAiPromptCompletionResourcesPreTranslateInput = {
	projectId: number;
	/** __Note__: If not specified, the source language of the project will be used */
	sourceLanguageId?: string;
	targetLanguageId?: string;
	/** __Note:__ Must be used together with `targetLanguageId`. You can assign up to 500 strings at a time. */
	stringIds?: Array<number>;
	overridePromptValues?: CrowdinAiPromptCompletionResourcesOverridePromptValuesPreTranslateInput;
};

export type CrowdinAiPromptCompletionResourcesQaCheckInput = {
	projectId: number;
	/** __Note__: If not specified, the source language of the project will be used */
	sourceLanguageId?: string;
	targetLanguageId?: string;
	/** __Note:__ Must be used together with `targetLanguageId`. You can assign up to 500 strings at a time. */
	stringIds?: Array<number>;
	overridePromptValues?: CrowdinAiPromptCompletionResourcesOverridePromptValuesQaCheckInput;
};

export type CrowdinAiPromptConfigAdvancedModeInput = {
	mode: 'advanced';
	generateFileSummary?: boolean;
	glossaryTerms?: boolean;
	tmSuggestions?: boolean;
	screenshots?: boolean;
	prompt: string;
	otherLanguageTranslations?: {
		isEnabled?: boolean;
		/** Array of language ids. Get via [List Supported Languages](#operation/api.languages.getMany) */
		languageIds?: Array<string>;
	};
	/** Available only for pre-translate action. If omitted on create, it is `true`. If omitted on update, the stored value is kept, unless the prompt switches from `external` mode, then it is `true`. Deprecated: rely on these defaults instead of sending it */
	retryOnQaIssues?: boolean;
};

/** Deprecated. Use `advanced` mode instead */
export type CrowdinAiPromptConfigBasicModeAdvisorContextReviewInput = {
	mode: 'basic';
	publicProjectDescription?: boolean;
};

/** Deprecated. Use `external` mode with the AI Pipeline app or `advanced` mode instead */
export type CrowdinAiPromptConfigBasicModePreTranslateInput = {
	mode: 'basic';
	/** Use field `snippets` instead */
	companyDescription?: string;
	/** Use field `snippets` instead */
	projectDescription?: string;
	/** Use field `snippets` instead */
	audienceDescription?: string;
	/** Use field `snippets` instead */
	customPlaceholders?: Array<string>;
	/** Array of snippets. Get via [List AI Snippets](#operation/api.ai.snippets.getMany) */
	snippets?: Array<string>;
	otherLanguageTranslations?: {
		isEnabled?: boolean;
		/** Array of language ids. Get via [List Supported Languages](#operation/api.languages.getMany) */
		languageIds?: Array<string>;
	};
	glossaryTerms?: boolean;
	tmSuggestions?: boolean;
	fileContent?: boolean;
	fileContext?: boolean;
	generateFileSummary?: boolean;
	screenshots?: boolean;
	projectContext?: boolean;
	/** Deprecated. Use field `projectContext` instead */
	publicProjectDescription?: boolean;
	siblingsStrings?: boolean;
	/** If omitted on create, it is `true`. If omitted on update, the stored value is kept, unless the prompt switches from `external` mode, then it is `true`. Deprecated: rely on these defaults instead of sending it */
	retryOnQaIssues?: boolean;
};

/** Deprecated. Use `advanced` mode instead */
export type CrowdinAiPromptConfigBasicModeQaCheckInput = {
	mode: 'basic';
	evaluationSteps: Array<string>;
	/** Use field `snippets` instead */
	customPlaceholders?: Array<string>;
	snippets?: Array<string>;
	glossaryTerms?: boolean;
	tmSuggestions?: boolean;
	fileContext?: boolean;
	screenshots?: boolean;
	projectContext?: boolean;
	/** Deprecated. Use field `projectContext` instead */
	publicProjectDescription?: boolean;
};

export type CrowdinAiPromptConfigCrowdinAdvancedModeInput =
	CrowdinAiPromptConfigAdvancedModeInput & {
		/** __Note:__ Not available for QA check action */
		otherLanguageTranslations?: {
			isEnabled?: boolean;
			/** Array of language ids. Get via [List Supported Languages](#operation/api.languages.getMany) */
			languageIds?: Array<string>;
		};
	};

export type CrowdinAiPromptConfigExternalModeInput = {
	mode: 'external';
	/** Application identifier. Get via [List Applications](#operation/api.applications.installations.getMany) */
	identifier: string;
	/** Module key */
	key: string;
	/** Options to compile the prompt. Get from configurator */
	options?: Record<string, CrowdinJsonValue>;
	/** Available only for pre-translate action and may be disabled by AI prompt provider. If omitted on create, it is `false`. If omitted on update, the stored value is kept while the prompt stays in `external` mode with the same `identifier` and `key`, otherwise it is `false`. Deprecated: rely on… */
	retryOnQaIssues?: boolean;
};

export type CrowdinAiProviderConfigurationActionRuleInput = {
	action?: string;
	/** Available AI provider model ids. Get via [List AI Provider Models](#operation/api.ai.providers.models.getMany) */
	availableAiModelIds?: Array<string>;
};

export type CrowdinAiProviderCredentialsAnthropicInput = {
	/** Api key */
	apiKey: string;
	/** Override the provider API base URL (e.g. a self-hosted proxy or third-party gateway) */
	baseUrl?: string;
	/** Custom HTTP headers sent with every request to the provider. Authorization headers are managed by the provider and can't be overridden unless `sendCustomHeadersOnly` is `true`. */
	headers?: { [key: string]: string };
	/** If `true`, only the headers from `headers` are sent — the headers Crowdin manages for this provider (`x-api-key`, `anthropic-version`, `accept`) are skipped, so the request must carry everything the endpoint requires. Default is `false`. __Note:__ Can only be set to `true` when `headers`… */
	sendCustomHeadersOnly?: boolean;
};

export type CrowdinAiProviderCredentialsAzureOpenAiInput = {
	/** Resource name */
	resourceName: string;
	/** Api key */
	apiKey: string;
	/** Deployment name */
	deploymentName: string;
	/** Api version */
	apiVersion: string;
	/** Override the provider API base URL (e.g. a self-hosted proxy or third-party gateway) */
	baseUrl?: string;
	/** Custom HTTP headers sent with every request to the provider. Authorization headers are managed by the provider and can't be overridden unless `sendCustomHeadersOnly` is `true`. */
	headers?: { [key: string]: string };
	/** If `true`, only the headers from `headers` are sent — the headers Crowdin manages for this provider (`api-key`) are skipped, so the request must carry everything the endpoint requires. Default is `false`. __Note:__ Can only be set to `true` when `headers` contains at least one header */
	sendCustomHeadersOnly?: boolean;
};

export type CrowdinAiProviderCredentialsCustomAiInput = {
	/** Crowdin App identifier */
	identifier: string;
	/** AI Provider module key */
	key: string;
};

export type CrowdinAiProviderCredentialsDeepseekInput = {
	/** API key */
	apiKey: string;
	/** Override the provider API base URL (e.g. a self-hosted proxy or third-party gateway) */
	baseUrl?: string;
	/** Custom HTTP headers sent with every request to the provider. Authorization headers are managed by the provider and can't be overridden unless `sendCustomHeadersOnly` is `true`. */
	headers?: { [key: string]: string };
	/** If `true`, only the headers from `headers` are sent — the headers Crowdin manages for this provider (`Authorization`) are skipped, so the request must carry everything the endpoint requires. Default is `false`. __Note:__ Can only be set to `true` when `headers` contains at least one header */
	sendCustomHeadersOnly?: boolean;
};

export type CrowdinAiProviderCredentialsGoogleGeminiInput = {
	/** Project */
	project: string;
	/** Region */
	region: string;
	/** Service account key. Required if `workloadIdentityFederationAudience` is not provided. */
	serviceAccountKey?: Record<string, CrowdinJsonValue>;
	/** Workload Identity Federation audience. Required if `serviceAccountKey` is not provided. */
	workloadIdentityFederationAudience?: string;
	/** Optional service account email to impersonate when using Workload Identity Federation. */
	serviceAccountEmail?: string;
	/** Override the provider API base URL (e.g. a self-hosted proxy or third-party gateway) */
	baseUrl?: string;
	/** Custom HTTP headers sent with every request to the provider. Authorization headers are managed by the provider and can't be overridden unless `sendCustomHeadersOnly` is `true`. */
	headers?: { [key: string]: string };
	/** If `true`, only the headers from `headers` are sent — the headers Crowdin manages for this provider (`Authorization`) are skipped, so the request must carry everything the endpoint requires. Default is `false`. __Note:__ Can only be set to `true` when `headers` contains at least one header.… */
	sendCustomHeadersOnly?: boolean;
};

export type CrowdinAiProviderCredentialsGoogleGeminiAiStudioInput = {
	/** API key from Google AI Studio */
	apiKey: string;
	/** Override the provider API base URL (e.g. a self-hosted proxy or third-party gateway) */
	baseUrl?: string;
	/** Custom HTTP headers sent with every request to the provider. Authorization headers are managed by the provider and can't be overridden unless `sendCustomHeadersOnly` is `true`. */
	headers?: { [key: string]: string };
	/** If `true`, only the headers from `headers` are sent — the headers Crowdin manages for this provider (`x-goog-api-key`) are skipped, so the request must carry everything the endpoint requires. Default is `false`. __Note:__ Can only be set to `true` when `headers` contains at least one header */
	sendCustomHeadersOnly?: boolean;
};

export type CrowdinAiProviderCredentialsMicrosoftFoundryInput = {
	/** Deployed models of the Foundry project. Each entry is self-contained — copy its Target URI and API key from the deployment details page in the Foundry portal (deployments of one project may live on different connected Azure resources) */
	deployments: Array<{
		/** Deployment name (used as the model id) */
		deploymentName: string;
		/** Deployment Target URI (its path encodes the API the deployment is served by, e.g. /anthropic/v1/messages or /openai/v1/chat/completions) */
		targetUri: string;
		/** API key of the Azure resource hosting the deployment */
		apiKey: string;
	}>;
	/** Custom HTTP headers sent with every request to the provider. Authorization headers are managed by the provider and can't be overridden unless `sendCustomHeadersOnly` is `true`. */
	headers?: { [key: string]: string };
	/** If `true`, only the headers from `headers` are sent — the headers Crowdin manages for this provider (`api-key` on the OpenAI route, `x-api-key`, `anthropic-version` and `accept` on the Anthropic route) are skipped, so the request must carry everything the endpoint requires. Default is `false`.… */
	sendCustomHeadersOnly?: boolean;
};

export type CrowdinAiProviderCredentialsMistralAiInput = {
	/** Api key */
	apiKey: string;
	/** Override the provider API base URL (e.g. a self-hosted proxy or third-party gateway) */
	baseUrl?: string;
	/** Custom HTTP headers sent with every request to the provider. Authorization headers are managed by the provider and can't be overridden unless `sendCustomHeadersOnly` is `true`. */
	headers?: { [key: string]: string };
	/** If `true`, only the headers from `headers` are sent — the headers Crowdin manages for this provider (`Authorization`, `Accept`) are skipped, so the request must carry everything the endpoint requires. Default is `false`. __Note:__ Can only be set to `true` when `headers` contains at least one header */
	sendCustomHeadersOnly?: boolean;
};

export type CrowdinAiProviderCredentialsOpenAiInput = {
	/** Api key */
	apiKey: string;
	/** Override the provider API base URL (e.g. a self-hosted proxy or third-party gateway) */
	baseUrl?: string;
	/** Custom HTTP headers sent with every request to the provider. Authorization headers are managed by the provider and can't be overridden unless `sendCustomHeadersOnly` is `true`. */
	headers?: { [key: string]: string };
	/** If `true`, only the headers from `headers` are sent — the headers Crowdin manages for this provider (`Authorization`) are skipped, so the request must carry everything the endpoint requires. Default is `false`. __Note:__ Can only be set to `true` when `headers` contains at least one header */
	sendCustomHeadersOnly?: boolean;
};

export type CrowdinAiProviderCredentialsWatsonxInput = {
	/** API key */
	apiKey: string;
	/** Project ID */
	projectId: string;
	/** Region */
	region: string;
	/** Override the provider API base URL (e.g. a self-hosted proxy or third-party gateway) */
	baseUrl?: string;
	/** Custom HTTP headers sent with every request to the provider. Authorization headers are managed by the provider and can't be overridden unless `sendCustomHeadersOnly` is `true`. */
	headers?: { [key: string]: string };
	/** If `true`, only the headers from `headers` are sent — the headers Crowdin manages for this provider (`Authorization`) are skipped, so the request must carry everything the endpoint requires. Default is `false`. __Note:__ Can only be set to `true` when `headers` contains at least one header */
	sendCustomHeadersOnly?: boolean;
};

export type CrowdinAiProviderCredentialsXAiInput = {
	/** Api key */
	apiKey: string;
	/** Override the provider API base URL (e.g. a self-hosted proxy or third-party gateway) */
	baseUrl?: string;
	/** Custom HTTP headers sent with every request to the provider. Authorization headers are managed by the provider and can't be overridden unless `sendCustomHeadersOnly` is `true`. */
	headers?: { [key: string]: string };
	/** If `true`, only the headers from `headers` are sent — the headers Crowdin manages for this provider (`Authorization`) are skipped, so the request must carry everything the endpoint requires. Default is `false`. __Note:__ Can only be set to `true` when `headers` contains at least one header */
	sendCustomHeadersOnly?: boolean;
};

/** AI provider configuration */
export type CrowdinAiProviderCrowdinConfigurationInput = {
	/** Configuration of available models for actions */
	actionRules?: Array<CrowdinAiProviderCrowdinConfigurationActionRuleInput>;
};

export type CrowdinAiProviderCrowdinConfigurationActionRuleInput =
	CrowdinAiProviderConfigurationActionRuleInput & {
		action?: 'pre_translate' | 'qa_check';
	};

/** The period, filters and file format every AI report accepts. Each report type composes this schema, so a field means the same thing whichever type you ask for */
export type CrowdinAiReportBaseInput = {
	/** Report date from in UTC, ISO 8601 */
	dateFrom: string;
	/** Report date to in UTC, ISO 8601. Part of the period, so a whole day runs from `00:00:00` to `23:59:59` */
	dateTo: string;
	/** `csv` is a header row plus one data row per record; `json` wraps the same records and echoes the filters the report was built with */
	format?: 'json' | 'csv';
	/** Count only usage from these projects, ids via [List Projects](#operation/api.projects.getMany). Organization-level AI usage belongs to no project, so it drops out once this filter is set */
	projectIds?: Array<number>;
	/** Count only usage made through these AI prompts, ids via [List AI Prompts](#operation/api.ai.prompts.getMany) */
	promptIds?: Array<number>;
	/** Count only usage by these users; by default everyone in the organization is included */
	userIds?: Array<number>;
};

export type CrowdinAiReportCostsByUsersGeneralInput = CrowdinAiReportBaseInput;

export type CrowdinAiReportTokensRawUsageGeneralInput =
	CrowdinAiReportBaseInput & {
		/** Count only usage targeting these languages, ids via [List Supported Languages](#operation/api.languages.getMany). Usage without a target language drops out once this filter is set */
		languageIds?: Array<string>;
	};

export type CrowdinApplicationsInstallationsModulePermissionsUserInput = {
	/** __Note__: For exporters, the `all` value will be set */
	value?: 'owner' | 'managers' | 'all' | 'guests' | 'restricted';
	/** Ids is only available for restricted value */
	ids?: Array<number>;
};

export type CrowdinApplicationsInstallationsModulesInput =
	Array<CrowdinApplicationsInstallationsModulesCreateModuleInput>;

export type CrowdinApplicationsInstallationsModulesCreateModuleInput = {
	key?: string;
	permissions?: CrowdinApplicationsInstallationsModulesModulePermissionsInput;
};

export type CrowdinApplicationsInstallationsModulesModulePermissionsInput = {
	user?: CrowdinApplicationsInstallationsModulePermissionsUserInput;
};

export type CrowdinApplicationsInstallationsPermissionsInput = {
	user?: CrowdinApplicationsInstallationsPermissionsUserInput;
	project?: CrowdinApplicationsInstallationsPermissionsProjectInput;
};

export type CrowdinApplicationsInstallationsPermissionsProjectInput = {
	value?: 'own' | 'restricted';
	ids?: Array<number>;
};

/** Use modules permissions instead */
export type CrowdinApplicationsInstallationsPermissionsUserInput = {
	value?: 'owner' | 'managers' | 'all' | 'guests' | 'restricted';
	/** Ids is available only for restricted value */
	ids?: Array<number>;
};

export type CrowdinContributionReportByTaskInput = {
	/** Defines report mode */
	mode: 'translations' | 'approvals' | 'votes';
	/** Defines report unit */
	unit?: 'strings' | 'words' | 'chars' | 'chars_with_spaces';
	/** Task Identifier. Get via [List Tasks](#operation/api.projects.tasks.getMany) */
	taskId: number;
	columns?:
		| CrowdinContributionReportModeTranslationInput
		| CrowdinContributionReportModeApprovalInput
		| CrowdinContributionReportModeVotesInput;
	/** Array of Tm ids. Get via [List TMs](#operation/api.tms.getMany) */
	tmIds?: Array<number>;
	/** Array of Mt ids. Get via [List MTs](#operation/api.mts.getMany) */
	mtIds?: Array<number>;
	/** Array of AI Prompts ids. Get via [List AI Prompts](#operation/api.ai.prompts.getMany) */
	aiPromptIds?: Array<number>;
	/** Report date from in UTC, ISO 8601 */
	dateFrom?: string;
	/** Report date to in UTC, ISO 8601 */
	dateTo?: string;
};

export type CrowdinContributionReportGeneralInput = {
	/** Defines report mode */
	mode: 'translations' | 'approvals' | 'votes';
	/** Defines report unit */
	unit?: 'strings' | 'words' | 'chars' | 'chars_with_spaces';
	/** Language Identifier for which the report should be generated. Get via [List Supported Languages](#operation/api.languages.getMany) */
	languageId?: string;
	/** User Identifier for which the report should be generated. Get via [List Project Members](#operation/api.projects.members.getMany) */
	userId?: number;
	columns?:
		| CrowdinContributionReportModeTranslationInput
		| CrowdinContributionReportModeApprovalInput
		| CrowdinContributionReportModeVotesInput;
	/** Array of Tm ids. Get via [List TMs](#operation/api.tms.getMany) */
	tmIds?: Array<number>;
	/** Array of Mt ids. Get via [List MTs](#operation/api.mts.getMany) */
	mtIds?: Array<number>;
	/** Array of AI Prompts ids. Get via [List AI Prompts](#operation/api.ai.prompts.getMany) */
	aiPromptIds?: Array<number>;
	/** Array of file ids. Get via [List Files](#operation/api.projects.files.getMany) */
	fileIds?: Array<number>;
	/** Array of directory ids. Get via [List Directories](#operation/api.projects.directories.getMany) */
	directoryIds?: Array<number>;
	/** Array of branch ids. Get via [List Branches](#operation/api.projects.branches.getMany) */
	branchIds?: Array<number>;
	/** Report date from in UTC, ISO 8601 */
	dateFrom?: string;
	/** Report date to in UTC, ISO 8601 */
	dateTo?: string;
};

export type CrowdinContributionReportModeApprovalInput =
	Array<CrowdinContributionReportModeApprovalItemsInput>;

export type CrowdinContributionReportModeApprovalItemsInput =
	| 'userId'
	| 'languageId'
	| 'stringId'
	| 'translationId'
	| 'fileId'
	| 'filePath'
	| 'pluralForm'
	| 'sourceStringTextHash'
	| 'mtEngine'
	| 'mtId'
	| 'tmName'
	| 'tmId'
	| 'aiPromptName'
	| 'aiPromptId'
	| 'preTranslated'
	| 'wasEdited'
	| 'tmMatch'
	| 'mtMatch'
	| 'aiMatch'
	| 'suggestionMatch'
	| 'sourceUnits'
	| 'targetUnits'
	| 'createdAt'
	| 'updatedAt'
	| 'taskId';

export type CrowdinContributionReportModeTranslationInput =
	Array<CrowdinContributionReportModeTranslationItemsInput>;

export type CrowdinContributionReportModeTranslationItemsInput =
	| 'userId'
	| 'languageId'
	| 'stringId'
	| 'translationId'
	| 'fileId'
	| 'filePath'
	| 'pluralForm'
	| 'sourceStringTextHash'
	| 'mtEngine'
	| 'mtId'
	| 'tmName'
	| 'tmId'
	| 'aiPromptName'
	| 'aiPromptId'
	| 'preTranslated'
	| 'tmMatch'
	| 'mtMatch'
	| 'aiMatch'
	| 'suggestionMatch'
	| 'sourceUnits'
	| 'targetUnits'
	| 'createdAt'
	| 'updatedAt'
	| 'taskId';

export type CrowdinContributionReportModeVotesInput =
	Array<CrowdinContributionReportModeVotesItemsInput>;

export type CrowdinContributionReportModeVotesItemsInput =
	| 'userId'
	| 'languageId'
	| 'stringId'
	| 'translationId'
	| 'fileId'
	| 'filePath'
	| 'pluralForm'
	| 'sourceStringTextHash'
	| 'mtEngine'
	| 'mtId'
	| 'tmName'
	| 'tmId'
	| 'aiPromptName'
	| 'aiPromptId'
	| 'preTranslated'
	| 'mark'
	| 'sourceUnits'
	| 'targetUnits'
	| 'createdAt'
	| 'updatedAt';

export type CrowdinCostsEstimationPeReportBaseRatesInput = {
	/** Applies to all languages by default */
	fullTranslation: number;
	proofread: number;
};

export type CrowdinCostsEstimationPeReportByTaskInput = {
	/** Defines report unit */
	unit?: 'strings' | 'words' | 'chars' | 'chars_with_spaces';
	/** Defines report currency */
	currency?:
		| 'USD'
		| 'EUR'
		| 'JPY'
		| 'GBP'
		| 'AUD'
		| 'CAD'
		| 'CHF'
		| 'CNY'
		| 'SEK'
		| 'NZD'
		| 'MXN'
		| 'SGD'
		| 'HKD'
		| 'NOK'
		| 'KRW'
		| 'TRY'
		| 'RUB'
		| 'INR'
		| 'BRL'
		| 'ZAR'
		| 'GEL'
		| 'UAH'
		| 'DDK'
		| 'PLN';
	/** Defines export file format */
	format?: 'xlsx' | 'csv' | 'json';
	/** Base rates */
	baseRates?: CrowdinCostsEstimationPeReportBaseRatesInput;
	/** Individual rates (Custom rates for certain languages or users) */
	individualRates?: Array<CrowdinCostsEstimationPeReportIndividualRateInput>;
	/** Net Rate Schemes (Percentage paid of full translation rate) __Note:__ A new translation will be included in the report at the lowest rate if multiple scheme categories can be applied to the translation */
	netRateSchemes?: CrowdinCostsEstimationPeReportNetRateSchemesInput;
	calculateInternalMatches?: boolean;
	includePreTranslatedStrings?: boolean;
	/** Task Identifier. Get via [List Tasks](#operation/api.projects.tasks.getMany) */
	taskId?: number;
	/** Array of task ids. Get via [List Tasks](#operation/api.projects.tasks.getMany) */
	taskIds?: Array<number>;
	/** If true, the report will not be saved to the archive for historical reference. */
	skipArchiving?: boolean;
};

export type CrowdinCostsEstimationPeReportGeneralInput = {
	/** Defines report unit */
	unit?: 'strings' | 'words' | 'chars' | 'chars_with_spaces';
	/** Defines report currency */
	currency?:
		| 'USD'
		| 'EUR'
		| 'JPY'
		| 'GBP'
		| 'AUD'
		| 'CAD'
		| 'CHF'
		| 'CNY'
		| 'SEK'
		| 'NZD'
		| 'MXN'
		| 'SGD'
		| 'HKD'
		| 'NOK'
		| 'KRW'
		| 'TRY'
		| 'RUB'
		| 'INR'
		| 'BRL'
		| 'ZAR'
		| 'GEL'
		| 'UAH'
		| 'DDK'
		| 'PLN';
	/** Defines export file format */
	format?: 'xlsx' | 'csv' | 'json';
	/** Base rates */
	baseRates: CrowdinCostsEstimationPeReportBaseRatesInput;
	/** Individual rates (Custom rates for certain languages or users) */
	individualRates: Array<CrowdinCostsEstimationPeReportIndividualRateInput>;
	/** Net Rate Schemes (Percentage paid of full translation rate) __Note:__ A new translation will be included in the report at the lowest rate if multiple scheme categories can be applied to the translation */
	netRateSchemes: CrowdinCostsEstimationPeReportNetRateSchemesInput;
	calculateInternalMatches?: boolean;
	includePreTranslatedStrings?: boolean;
	/** Language Identifier for which the report should be generated. Get via [List Supported Languages](#operation/api.languages.getMany) */
	languageId?: string;
	/** Array of file ids. Get via [List Files](#operation/api.projects.files.getMany) */
	fileIds?: Array<number>;
	/** Array of directory ids. Get via [List Directories](#operation/api.projects.directories.getMany) */
	directoryIds?: Array<number>;
	/** Array of branch ids. Get via [List Branches](#operation/api.projects.branches.getMany) */
	branchIds?: Array<number>;
	/** Report date from in UTC, ISO 8601 */
	dateFrom?: string;
	/** Report date to in UTC, ISO 8601 */
	dateTo?: string;
	/** Array of label ids. Get via [List Labels](#operation/api.projects.labels.getMany) */
	labelIds?: Array<number>;
	/** Defines which strings include in report */
	labelIncludeType?: 'strings_with_label' | 'strings_without_label';
	/** If true, the report will not be saved to the archive for historical reference. */
	skipArchiving?: boolean;
};

export type CrowdinCostsEstimationPeReportIndividualRateInput = {
	/** Array of language ids */
	languageIds: Array<string>;
	fullTranslation: number;
	proofread: number;
};

export type CrowdinCostsEstimationPeReportNetRateSchemesInput = {
	/** Must include the `perfect` and `100` match types. */
	tmMatch: Array<CrowdinCostsEstimationPeReportNetRateSchemesTmMatchNetRateInput>;
};

export type CrowdinCostsEstimationPeReportNetRateSchemesTmMatchNetRateInput = {
	/** Match type, %. Possible values: `perfect`, `100`, or a percentage range (e.g., `99-82`, `81-60`) */
	matchType: string;
	/** Price, % */
	price: number;
};

export type CrowdinEditorIssuesReportInput = {
	/** Report date from in UTC, ISO 8601 */
	dateFrom?: string;
	/** Report date to in UTC, ISO 8601 */
	dateTo?: string;
	/** Defines export file format */
	format?: 'xlsx' | 'csv' | 'json';
	/** Defines issue type */
	issueType?:
		| 'general_question'
		| 'translation_mistake'
		| 'context_request'
		| 'source_mistake'
		| null;
};

export type CrowdinHourlyReportSettingsTemplateFormBaseRatesInput = {
	hourly: number;
};

export type CrowdinHourlyReportSettingsTemplateFormConfigInput = {
	/** Base rates */
	baseRates: CrowdinHourlyReportSettingsTemplateFormBaseRatesInput;
	/** Individual rates (Custom rates for certain languages or users) */
	individualRates: Array<CrowdinHourlyReportSettingsTemplateFormIndividualRateInput>;
};

export type CrowdinHourlyReportSettingsTemplateFormIndividualRateInput = {
	/** Array of language ids */
	languageIds: Array<string>;
	/** Array of user ids */
	userIds: Array<number>;
	hourly: number;
};

export type CrowdinLanguageMappingUkInput = {
	name?: string;
	two_letters_code?: string;
	three_letters_code?: string;
	locale?: string;
	locale_with_underscore?: string;
	android_code?: string;
	osx_code?: string;
	osx_locale?: string;
};

export type CrowdinPostEditReportSettingsTemplateFormBaseRatesInput = {
	/** Applies to all languages by default */
	fullTranslation: number;
	proofread: number;
};

export type CrowdinPostEditReportSettingsTemplateFormConfigInput = {
	/** Base rates */
	baseRates: CrowdinPostEditReportSettingsTemplateFormBaseRatesInput;
	/** Individual rates (Custom rates for certain languages or users) */
	individualRates: Array<CrowdinPostEditReportSettingsTemplateFormIndividualRateInput>;
	/** Net Rate Schemes (Percentage paid of full translation rate) __Note:__ A new translation will be included in the report at the lowest rate if multiple scheme categories can be applied to the translation */
	netRateSchemes: CrowdinPostEditReportSettingsTemplateFormNetRateSchemesInput;
	calculateInternalMatches?: boolean;
	includePreTranslatedStrings?: boolean;
	/** Exclude approvals when the same user has made translations for the string. */
	excludeApprovalsForEditedTranslations?: boolean;
	/** Repetitive translations of pre-translated strings are reported under TM or MT match rates instead of Other suggestion match rates, depending on the initial pre-translation type. */
	preTranslatedStringsCategorizationAdjustment?: boolean;
	/** Approvals are treated as submitting an identical translation at the 100% match rate of the corresponding Net Rate Scheme category (TM, MT, AI, or other). When disabled, all approvals use the flat base proofread rate. */
	useCategoryBasedProofreadRates?: boolean;
	/** Calculations are based on the edit distance between the TM match and final translation instead of source segment similarity. Matches recorded before July 13, 2026, fall back to traditional source similarity. */
	useTmEditDistance?: boolean;
};

export type CrowdinPostEditReportSettingsTemplateFormIndividualRateInput = {
	/** Array of language ids */
	languageIds: Array<string>;
	/** Array of user ids */
	userIds: Array<number>;
	fullTranslation: number;
	proofread: number;
};

export type CrowdinPostEditReportSettingsTemplateFormNetRateSchemesInput = {
	/** Must include the `100` match type, and the `perfect` match type when `useTmEditDistance` is `false`. With `useTmEditDistance` enabled, edit-distance matching produces no perfect matches (capped at `100`). */
	tmMatch: Array<CrowdinPostEditReportSettingsTemplateFormNetRateSchemesTmMatchNetRateInput>;
	/** Must include the `100` match type. */
	mtMatch: Array<CrowdinPostEditReportSettingsTemplateFormNetRateSchemesMtMatchNetRateInput>;
	/** __Note:__ The `aiMatch` field is optional. If this field is not filled in, the schema will be taken from the `mtMatch` field. When filled in, it must include the `100` match type. */
	aiMatch?: Array<CrowdinPostEditReportSettingsTemplateFormNetRateSchemesAiMatchNetRateInput>;
	/** Must include the `100` match type. */
	suggestionMatch: Array<CrowdinPostEditReportSettingsTemplateFormNetRateSchemesSuggestionMatchNetRateInput>;
};

export type CrowdinPostEditReportSettingsTemplateFormNetRateSchemesAiMatchNetRateInput =
	{
		/** Match type, %. Possible values: `100` or a percentage range (e.g., `99-82`, `81-60`) */
		matchType: string;
		/** Price, % */
		price: number;
	};

export type CrowdinPostEditReportSettingsTemplateFormNetRateSchemesMtMatchNetRateInput =
	{
		/** Match type, %. Possible values: `100` or a percentage range (e.g., `99-82`, `81-60`) */
		matchType: string;
		/** Price, % */
		price: number;
	};

export type CrowdinPostEditReportSettingsTemplateFormNetRateSchemesSuggestionMatchNetRateInput =
	{
		/** Match type, %. Possible values: `100` or a percentage range (e.g., `99-82`, `81-60`) */
		matchType: string;
		/** Price, % */
		price: number;
	};

export type CrowdinPostEditReportSettingsTemplateFormNetRateSchemesTmMatchNetRateInput =
	{
		/** Match type, %. Possible values: `perfect`, `100`, or a percentage range (e.g., `99-82`, `81-60`) */
		matchType: string;
		/** Price, % */
		price: number;
	};

export type CrowdinPreTranslateAccuracyReportByTaskInput = {
	/** Defines report unit */
	unit?: 'strings' | 'words' | 'chars' | 'chars_with_spaces';
	/** Defines export file format */
	format?: 'xlsx' | 'csv' | 'json';
	/** Split into categories by edit distance. **Deprecated**. Use `matchScoreCategories` instead */
	postEditingCategories?: Array<string>;
	/** Split into categories by match score. Ranges should be in descending order (e.g., 100-90, 89-80) */
	matchScoreCategories?: Array<string>;
	/** Task Identifier for which the report should be generated. Get via [List Tasks](#operation/api.projects.tasks.getMany) */
	taskId?: number;
	/** If true, the report will not be saved to the archive for historical reference. */
	skipArchiving?: boolean;
};

export type CrowdinPreTranslateAccuracyReportGeneralInput = {
	/** Defines report unit */
	unit?: 'strings' | 'words' | 'chars' | 'chars_with_spaces';
	/** Defines export file format */
	format?: 'xlsx' | 'csv' | 'json';
	/** Split into categories by edit distance. **Deprecated**. Use `matchScoreCategories` instead */
	postEditingCategories?: Array<string>;
	/** Split into categories by match score. Ranges should be in descending order (e.g., 100-90, 89-80) */
	matchScoreCategories?: Array<string>;
	/** Language Identifier for which the report should be generated. Get via [List Supported Languages](#operation/api.languages.getMany) */
	languageId?: string;
	/** Report date from in UTC, ISO 8601 */
	dateFrom?: string;
	/** Report date to in UTC, ISO 8601 */
	dateTo?: string;
	/** Array of file ids. Get via [List Files](#operation/api.projects.files.getMany) */
	fileIds?: Array<number>;
	/** Array of directory ids. Get via [List Directories](#operation/api.projects.directories.getMany) */
	directoryIds?: Array<number>;
	/** Array of branch ids. Get via [List Branches](#operation/api.projects.branches.getMany) */
	branchIds?: Array<number>;
	/** Array of label ids. Get via [List Labels](#operation/api.projects.labels.getMany) */
	labelIds?: Array<number>;
	/** Defines which strings include in report */
	labelIncludeType?: 'strings_with_label' | 'strings_without_label';
	/** If true, the report will not be saved to the archive for historical reference. */
	skipArchiving?: boolean;
};

export type CrowdinProjectConsumptionReportInput = {
	/** Defines report unit */
	unit?: 'strings' | 'words' | 'chars' | 'chars_with_spaces';
	/** Language Identifier for which the report should be generated. Get via [List Supported Languages](#operation/api.languages.getMany) */
	languageId?: string;
	/** Defines export file format */
	format?: 'xlsx' | 'csv' | 'json';
	/** Report date from in UTC, ISO 8601 */
	dateFrom?: string;
	/** Report date to in UTC, ISO 8601 */
	dateTo?: string;
	/** Array of user ids. Get via [List Project Members](#operation/api.projects.members.getMany) */
	userIds?: Array<number>;
};

export type CrowdinProjectMembersReportInput = {
	/** Defines export file format */
	format?: 'xlsx' | 'csv' | 'json';
	/** Report date from in UTC, ISO 8601 */
	dateFrom?: string;
	/** Report date to in UTC, ISO 8601 */
	dateTo?: string;
};

export type CrowdinProjectQaCheckIssuesReportInput = {
	/** Defines export file format */
	format?: 'xlsx' | 'csv' | 'json';
	/** Language Identifier for which the report should be generated. Get via [List Supported Languages](#operation/api.languages.getMany) */
	languageId?: string;
	/** Report date from in UTC, ISO 8601 */
	dateFrom?: string;
	/** Report date to in UTC, ISO 8601 */
	dateTo?: string;
};

export type CrowdinProjectTimeSpentReportInput = {
	/** Defines export file format */
	format?: 'xlsx' | 'csv' | 'json';
	/** Defines grouping parameter */
	groupBy?: 'user' | 'language' | 'task';
	/** Base rates */
	baseRates?: CrowdinTimeSpentReportBaseRatesInput;
	/** Individual rates (Custom rates for certain languages or users) */
	individualRates?: Array<CrowdinTimeSpentReportIndividualRateInput>;
	/** Language Identifier for which the report should be generated. Get via [List Supported Languages](#operation/api.languages.getMany) */
	languageId?: string;
	/** Array of user ids */
	userIds?: Array<number>;
	/** Task type: * 0 - Translate by own translators * 1 - Proofread by own proofreaders * 2 - Translate by vendor * 3 - Proofread by vendor */
	typeTasks?: 0 | 1 | 2 | 3;
	/** Report date from in UTC, ISO 8601 */
	dateFrom?: string;
	/** Report date to in UTC, ISO 8601 */
	dateTo?: string;
	/** Task Identifier for which the report should be generated. Get via [List Tasks](#operation/api.projects.tasks.getMany) */
	taskIds?: Array<number>;
	/** If true, the report will not be saved to the archive for historical reference. */
	skipArchiving?: boolean;
};

export type CrowdinQaCheckCategoriesInput = {
	empty?: boolean;
	size?: boolean;
	tags?: boolean;
	spaces?: boolean;
	variables?: boolean;
	punctuation?: boolean;
	symbolRegister?: boolean;
	specialSymbols?: boolean;
	wrongTranslation?: boolean;
	spellcheck?: boolean;
	icu?: boolean;
	terms?: boolean;
	duplicate?: boolean;
	ftl?: boolean;
	android?: boolean;
	numbers?: boolean;
	ai?: boolean;
	outdated?: boolean;
	mdx?: boolean;
	unifiedPlaceholders?: boolean;
};

export type CrowdinQaChecksIgnorableCategoriesInput = {
	empty?: boolean;
	size?: boolean;
	tags?: boolean;
	spaces?: boolean;
	variables?: boolean;
	punctuation?: boolean;
	symbolRegister?: boolean;
	specialSymbols?: boolean;
	wrongTranslation?: boolean;
	spellcheck?: boolean;
	icu?: boolean;
	terms?: boolean;
	duplicate?: boolean;
	ftl?: boolean;
	android?: boolean;
	numbers?: boolean;
	ai?: boolean;
	outdated?: boolean;
	mdx?: boolean;
	unifiedPlaceholders?: boolean;
};

export type CrowdinSavingActivityReportInput = {
	/** Defines report unit */
	unit?: 'strings' | 'words' | 'chars' | 'chars_with_spaces';
	/** Language Identifier for which the report should be generated. Get via [List Supported Languages](#operation/api.languages.getMany) */
	languageId?: string;
	/** Defines export file format */
	format?: 'xlsx' | 'csv' | 'json';
	mode?: 'currency' | 'relative';
	/** Report date from in UTC, ISO 8601 */
	dateFrom?: string;
	/** Report date to in UTC, ISO 8601 */
	dateTo?: string;
	/** Array of file ids. Get via [List Files](#operation/api.projects.files.getMany) */
	fileIds?: Array<number>;
	/** Array of directory ids. Get via [List Directories](#operation/api.projects.directories.getMany) */
	directoryIds?: Array<number>;
	/** Array of branch ids. Get via [List Branches](#operation/api.projects.branches.getMany) */
	branchIds?: Array<number>;
	/** Array of user ids. Get via [List Project Members](#operation/api.projects.members.getMany) */
	userIds?: Array<number>;
};

export type CrowdinSourceContentUpdatesReportInput = {
	/** Defines report unit */
	unit?: 'strings' | 'words' | 'chars' | 'chars_with_spaces';
	/** Defines export file format */
	format?: 'xlsx' | 'csv' | 'json';
	/** Report date from in UTC, ISO 8601 */
	dateFrom?: string;
	/** Report date to in UTC, ISO 8601 */
	dateTo?: string;
};

export type CrowdinTaskSettingsTemplateConfigInput = {
	languages: Array<CrowdinTaskSettingsTemplateLanguageDataInput>;
};

export type CrowdinTaskSettingsTemplateLanguageDataInput = {
	/** Task Language Identifier. Get via [Project Target Languages](#operation/api.projects.get) */
	languageId?: string;
	/** Array of user ids */
	userIds?: Array<number>;
};

export type CrowdinTimeSpentReportBaseRatesInput = {
	hourly: number;
};

export type CrowdinTimeSpentReportIndividualRateInput = {
	languageIds: Array<string>;
	/** Array of user ids */
	userIds: Array<number>;
	hourly: number;
};

export type CrowdinTranslationCostsPeReportBaseRatesInput = {
	/** Applies to all languages by default */
	fullTranslation: number;
	/** Proofread rate. Required when `useCategoryBasedProofreadRates` is `false`. */
	proofread?: number;
};

export type CrowdinTranslationCostsPeReportByTaskInput = {
	/** Defines report unit */
	unit?: 'strings' | 'words' | 'chars' | 'chars_with_spaces';
	/** Defines report currency */
	currency?:
		| 'USD'
		| 'EUR'
		| 'JPY'
		| 'GBP'
		| 'AUD'
		| 'CAD'
		| 'CHF'
		| 'CNY'
		| 'SEK'
		| 'NZD'
		| 'MXN'
		| 'SGD'
		| 'HKD'
		| 'NOK'
		| 'KRW'
		| 'TRY'
		| 'RUB'
		| 'INR'
		| 'BRL'
		| 'ZAR'
		| 'GEL'
		| 'UAH'
		| 'DDK'
		| 'PLN';
	/** Defines export file format */
	format?: 'xlsx' | 'csv' | 'json';
	/** Base rates */
	baseRates: CrowdinTranslationCostsPeReportBaseRatesInput;
	/** Individual rates (Custom rates for certain languages or users) */
	individualRates: Array<CrowdinTranslationCostsPeReportIndividualRateInput>;
	/** Net Rate Schemes (Percentage paid of full translation rate) __Note:__ A new translation will be included in the report at the lowest rate if multiple scheme categories can be applied to the translation */
	netRateSchemes: CrowdinTranslationCostsPeReportNetRateSchemesInput;
	/** Task Identifier. Get via [List Tasks](#operation/api.projects.tasks.getMany) */
	taskId?: number;
	/** Array of task ids. Get via [List Tasks](#operation/api.projects.tasks.getMany) */
	taskIds?: Array<number>;
	/** Approvals are treated as submitting an identical translation at the 100% match rate of the corresponding Net Rate Scheme category (TM, MT, AI, or other). When disabled, all approvals use the flat base proofread rate. */
	useCategoryBasedProofreadRates?: boolean;
	/** Calculations are based on the edit distance between the TM match and final translation instead of source segment similarity. Matches recorded before July 13, 2026, fall back to traditional source similarity. */
	useTmEditDistance?: boolean;
	/** Exclude approvals when the same user has made translations for the string. */
	excludeApprovalsForEditedTranslations?: boolean;
	/** Repetitive translations of pre-translated strings are reported under TM or MT match rates instead of Other suggestion match rates, depending on the initial pre-translation type. */
	preTranslatedStringsCategorizationAdjustment?: boolean;
	/** If true, the report will not be saved to the archive for historical reference. */
	skipArchiving?: boolean;
};

export type CrowdinTranslationCostsPeReportGeneralInput = {
	/** Defines report unit */
	unit?: 'strings' | 'words' | 'chars' | 'chars_with_spaces';
	/** Defines report currency */
	currency?:
		| 'USD'
		| 'EUR'
		| 'JPY'
		| 'GBP'
		| 'AUD'
		| 'CAD'
		| 'CHF'
		| 'CNY'
		| 'SEK'
		| 'NZD'
		| 'MXN'
		| 'SGD'
		| 'HKD'
		| 'NOK'
		| 'KRW'
		| 'TRY'
		| 'RUB'
		| 'INR'
		| 'BRL'
		| 'ZAR'
		| 'GEL'
		| 'UAH'
		| 'DDK'
		| 'PLN';
	/** Defines export file format */
	format?: 'xlsx' | 'csv' | 'json';
	/** Base rates */
	baseRates: CrowdinTranslationCostsPeReportBaseRatesInput;
	/** Individual rates (Custom rates for certain languages or users) */
	individualRates: Array<CrowdinTranslationCostsPeReportIndividualRateInput>;
	/** Net Rate Schemes (Percentage paid of full translation rate) __Note:__ A new translation will be included in the report at the lowest rate if multiple scheme categories can be applied to the translation */
	netRateSchemes: CrowdinTranslationCostsPeReportNetRateSchemesInput;
	/** Approvals are treated as submitting an identical translation at the 100% match rate of the corresponding Net Rate Scheme category (TM, MT, AI, or other). When disabled, all approvals use the flat base proofread rate. */
	useCategoryBasedProofreadRates?: boolean;
	/** Calculations are based on the edit distance between the TM match and final translation instead of source segment similarity. Matches recorded before July 13, 2026, fall back to traditional source similarity. */
	useTmEditDistance?: boolean;
	/** Exclude approvals when the same user has made translations for the string. */
	excludeApprovalsForEditedTranslations?: boolean;
	/** Repetitive translations of pre-translated strings are reported under TM or MT match rates instead of Other suggestion match rates, depending on the initial pre-translation type. */
	preTranslatedStringsCategorizationAdjustment?: boolean;
	/** Defines grouping parameter */
	groupBy?: 'user' | 'language';
	/** Report date from in UTC, ISO 8601 */
	dateFrom?: string;
	/** Report date to in UTC, ISO 8601 */
	dateTo?: string;
	/** Language Identifier for which the report should be generated. Get via [List Supported Languages](#operation/api.languages.getMany) */
	languageId?: string;
	/** Array of user ids */
	userIds?: Array<number>;
	/** Array of file ids. Get via [List Files](#operation/api.projects.files.getMany) */
	fileIds?: Array<number>;
	/** Array of directory ids. Get via [List Directories](#operation/api.projects.directories.getMany) */
	directoryIds?: Array<number>;
	/** Array of branch ids. Get via [List Branches](#operation/api.projects.branches.getMany) */
	branchIds?: Array<number>;
	/** Array of label ids. Get via [List Labels](#operation/api.projects.labels.getMany) */
	labelIds?: Array<number>;
	/** Defines which strings include in report */
	labelIncludeType?: 'strings_with_label' | 'strings_without_label';
	/** If true, the report will not be saved to the archive for historical reference. */
	skipArchiving?: boolean;
};

export type CrowdinTranslationCostsPeReportIndividualRateInput = {
	/** Array of language ids */
	languageIds: Array<string>;
	/** Array of user ids */
	userIds: Array<number>;
	fullTranslation: number;
	/** Proofread rate. Required when `useCategoryBasedProofreadRates` is `false`. */
	proofread?: number;
};

export type CrowdinTranslationCostsPeReportNetRateSchemesInput = {
	/** Must include the `100` match type, and the `perfect` match type when `useTmEditDistance` is `false`. With `useTmEditDistance` enabled, edit-distance matching produces no perfect matches (capped at `100`). */
	tmMatch: Array<CrowdinTranslationCostsPeReportNetRateSchemesTmMatchNetRateInput>;
	/** Must include the `100` match type. */
	mtMatch: Array<CrowdinTranslationCostsPeReportNetRateSchemesMtMatchNetRateInput>;
	/** __Note:__ The `aiMatch` field is optional. If this field is not filled in, the schema will be taken from the `mtMatch` field. When filled in, it must include the `100` match type. */
	aiMatch?: Array<CrowdinTranslationCostsPeReportNetRateSchemesAiMatchNetRateInput>;
	/** Must include the `100` match type. */
	suggestionMatch: Array<CrowdinTranslationCostsPeReportNetRateSchemesSuggestionMatchNetRateInput>;
};

export type CrowdinTranslationCostsPeReportNetRateSchemesAiMatchNetRateInput = {
	/** Match type, %. Possible values: `100` or a percentage range (e.g., `99-82`, `81-60`) */
	matchType: string;
	/** Price, % */
	price: number;
};

export type CrowdinTranslationCostsPeReportNetRateSchemesMtMatchNetRateInput = {
	/** Match type, %. Possible values: `100` or a percentage range (e.g., `99-82`, `81-60`) */
	matchType: string;
	/** Price, % */
	price: number;
};

export type CrowdinTranslationCostsPeReportNetRateSchemesSuggestionMatchNetRateInput =
	{
		/** Match type, %. Possible values: `100` or a percentage range (e.g., `99-82`, `81-60`) */
		matchType: string;
		/** Price, % */
		price: number;
	};

export type CrowdinTranslationCostsPeReportNetRateSchemesTmMatchNetRateInput = {
	/** Match type, %. Possible values: `perfect`, `100`, or a percentage range (e.g., `99-82`, `81-60`) */
	matchType: string;
	/** Price, % */
	price: number;
};

export type CrowdinTranslatorAccuracyReportGeneralInput = {
	/** Defines report unit */
	unit?: 'strings' | 'words' | 'chars' | 'chars_with_spaces';
	/** Defines export file format */
	format?: 'xlsx' | 'csv' | 'json';
	/** Split into categories by edit distance. **Deprecated**. Use `matchScoreCategories` instead */
	postEditingCategories?: Array<string>;
	/** Split into categories by match score. Ranges should be in descending order (e.g., 100-90, 89-80) */
	matchScoreCategories?: Array<string>;
	/** Language Identifier for which the report should be generated. Get via [List Supported Languages](#operation/api.languages.getMany) */
	languageId?: string;
	/** Array of user ids. Get via [List Project Members](#operation/api.projects.members.getMany) */
	userIds?: Array<number>;
	/** Report date from in UTC, ISO 8601 */
	dateFrom?: string;
	/** Report date to in UTC, ISO 8601 */
	dateTo?: string;
	/** Array of file ids. Get via [List Files](#operation/api.projects.files.getMany) */
	fileIds?: Array<number>;
	/** Array of directory ids. Get via [List Directories](#operation/api.projects.directories.getMany) */
	directoryIds?: Array<number>;
	/** Array of branch ids. Get via [List Branches](#operation/api.projects.branches.getMany) */
	branchIds?: Array<number>;
	/** Array of label ids. Get via [List Labels](#operation/api.projects.labels.getMany) */
	labelIds?: Array<number>;
	/** Defines which strings include in report */
	labelIncludeType?: 'strings_with_label' | 'strings_without_label';
	/** If true, the report will not be saved to the archive for historical reference. */
	skipArchiving?: boolean;
};

export type CrowdinUserHourlyReportSettingsTemplateFormConfigInput = {
	/** Base rates */
	baseRates: CrowdinHourlyReportSettingsTemplateFormBaseRatesInput;
	/** Individual rates (Custom rates for certain languages) */
	individualRates: Array<CrowdinUserHourlyReportSettingsTemplateFormIndividualRateInput>;
};

export type CrowdinUserHourlyReportSettingsTemplateFormIndividualRateInput = {
	/** Array of language ids */
	languageIds: Array<string>;
	hourly: number;
};

export type CrowdinUserPostEditReportSettingsTemplateFormConfigInput = {
	/** Base rates */
	baseRates: CrowdinPostEditReportSettingsTemplateFormBaseRatesInput;
	/** Individual rates (Custom rates for certain languages) */
	individualRates: Array<CrowdinUserPostEditReportSettingsTemplateFormIndividualRateInput>;
	/** Net Rate Schemes (Percentage paid of full translation rate) __Note:__ A new translation will be included in the report at the lowest rate if multiple scheme categories can be applied to the translation */
	netRateSchemes: CrowdinPostEditReportSettingsTemplateFormNetRateSchemesInput;
	calculateInternalMatches?: boolean;
	includePreTranslatedStrings?: boolean;
	/** Exclude approvals when the same user has made translations for the string. */
	excludeApprovalsForEditedTranslations?: boolean;
	/** Repetitive translations of pre-translated strings are reported under TM or MT match rates instead of Other suggestion match rates, depending on the initial pre-translation type. */
	preTranslatedStringsCategorizationAdjustment?: boolean;
	/** Approvals are treated as submitting an identical translation at the 100% match rate of the corresponding Net Rate Scheme category (TM, MT, AI, or other). When disabled, all approvals use the flat base proofread rate. */
	useCategoryBasedProofreadRates?: boolean;
	/** Calculations are based on the edit distance between the TM match and final translation instead of source segment similarity. Matches recorded before July 13, 2026, fall back to traditional source similarity. */
	useTmEditDistance?: boolean;
};

export type CrowdinUserPostEditReportSettingsTemplateFormIndividualRateInput = {
	/** Array of language ids */
	languageIds: Array<string>;
	fullTranslation: number;
	proofread: number;
};

/** A JSON Patch document as defined by <a href="https://tools.ietf.org/html/rfc6902#section-3" target="_blank">RFC 6902</a> */
export type CrowdinUserPatchInput = Array<CrowdinUserOperationInput>;

export type CrowdinAbstractDirectoryBuildResponseModel = {
	id?: number | null;
	projectId?: number | null;
	status?: string | null;
	/** in percentages */
	progress?: number | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	finishedAt?: string | null;
};

export type CrowdinAbstractProjectBuildResponse = {
	id?: number | null;
	projectId?: number | null;
	status?: string | null;
	/** in percentages */
	progress?: number | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	finishedAt?: string | null;
	/** Only present when status is "failed" */
	error?: {
		message?: string | null;
	} | null;
};

export type CrowdinActualTaskCost = CrowdinTaskCost | null;

/** Add Project Members List */
export type CrowdinAddProjectMemberCollectionResource =
	CrowdinCollectionResource &
		CrowdinCollectionResource & {
			skipped?: Array<CrowdinCrowdinUserResource> | null;
			updated?: Array<CrowdinCrowdinUserResource> | null;
			added?: Array<CrowdinCrowdinUserResource> | null;
			pagination?: CrowdinPagination | null;
		};

export type CrowdinAdocFileFormatSettingsResponse = {
	/** Defines whether to split long texts into smaller text segments. Important! This option disables the possibility to upload existing translations for XML files when enabled. */
	contentSegmentation?: boolean | null;
	/** Specifies whether custom segmentation rules are used. */
	customSegmentation?: boolean | null;
	/** Skip Include Directives */
	excludeIncludeDirectives?: boolean | null;
	/** File format export pattern. Defines file name and path in resulting translations bundle Note: Can't contain `: * ? " < > |` symbols */
	exportPattern?: string | null;
};

export type CrowdinAdocFileImportOptionsResponseModel = {
	contentSegmentation?: boolean | null;
	customSegmentation?: boolean | null;
	excludeIncludeDirectives?: boolean | null;
};

/** Advanced Pagination Response Model */
export type CrowdinAdvancedPagination = {
	offset?: number | null;
	limit?: number | null;
	total?: number | null;
};

/** Describes the most recent AI validation run for an insight. */
export type CrowdinAdvisorAiRunDescriptor = {
	mode?: string | null;
	promptId?: number | null;
	at?: string | null;
};

export type CrowdinAdvisorCheck = {
	identifier?: string | null;
	/** Status of the underlying job. Inherits the `JobDto` status taxonomy (e.g., `created`, `in_progress`, `done`, `failed`). Distinct from the Advisor Insight `status` field, which tracks per-insight freshness. */
	status?: string | null;
	/** in percentages */
	progress?: number | null;
	attributes?: CrowdinAdvisorCheckAttributes | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	startedAt?: string | null;
	finishedAt?: string | null;
};

/** Exactly one of `category` or `inspectors` may be present; absence of both means an all-inspector check. */
export type CrowdinAdvisorCheckAttributes = {
	/** Present only when the check was scoped to a category. */
	category?: string | null;
	/** Present only when the check was scoped to a list of inspectors. */
	inspectors?: Array<{
		key?: string | null;
	}> | null;
};

/** Advisor Check Resource */
export type CrowdinAdvisorCheckResource = CrowdinResource &
	CrowdinResource & {
		data?: CrowdinAdvisorCheck | null;
	};

export type CrowdinAdvisorInsight = {
	id?: number | null;
	inspectorKey?: string | null;
	/** Category of the inspector. `null` if the inspector is no longer registered (e.g. originating app uninstalled). */
	category?: string | null;
	isDismissed?: boolean | null;
	status?: string | null;
	/** Outcome of the latest check. `flagged` — issue detected; `clear` — on target; `not_applicable` — inspector does not apply to this project; `null` — not yet checked. */
	outcome?: string | null;
	/** Severity of the inspector. `null` if the inspector is no longer registered. */
	severity?: string | null;
	/** How often the inspector re-runs. `hourly` — at most once per hour; `daily` — at most once per day. Both are event-driven. `null` if the inspector is no longer registered. */
	refreshPolicy?: string | null;
	/** Structured metrics emitted by the inspector. Use each metric's `key` to map values to your own labels and formatting. */
	metrics?: Array<CrowdinAdvisorInsightMetric> | null;
	/** Actionable recommendations selected by the backend. Use each recommendation's `id` to map to your own copy and target URL. */
	recommendations?: Array<CrowdinAdvisorInsightRecommendation> | null;
	/** Date when the last check was performed (ISO 8601) */
	checkedAt?: string | null;
	lastAiRun?: CrowdinAdvisorAiRunDescriptor | null;
	/** Data attached to this insight by the originating `advisor-inspector` app on its latest update. Returned exactly as the app submitted it. */
	payload?: Record<string, CrowdinJsonValue> | null;
};

/** Advisor Insights Collection */
export type CrowdinAdvisorInsightCollectionResource =
	CrowdinCollectionResource &
		CrowdinCollectionResource & {
			data?: Array<CrowdinAdvisorInsightResource> | null;
			pagination?: CrowdinAdvancedPagination | null;
		};

export type CrowdinAdvisorInsightMetric = {
	key?: string | null;
	value?: number | null;
	unit?: string | null;
	threshold?: number | null;
	tone?: string | null;
	/** What produced the metric. Omitted for metrics recorded before sources were tracked. */
	source?: string | null;
	/** Date when the metric was measured (ISO 8601). Omitted for metrics measured at the insight's top-level `checkedAt`. */
	checkedAt?: string | null;
};

export type CrowdinAdvisorInsightRecommendation = {
	id?: string | null;
	primary?: boolean | null;
	/** Parameters provided alongside the recommendation (e.g., `projectId`). Typically used to construct the recommendation's target URL. */
	params?: Record<string, CrowdinJsonValue> | null;
};

/** Advisor Insight Resource */
export type CrowdinAdvisorInsightResource = CrowdinResource &
	CrowdinResource & {
		data?: CrowdinAdvisorInsight | null;
	};

export type CrowdinAdvisorInspectorModule = CrowdinModule & {
	identifier?: string | null;
	scopes?: Record<string, CrowdinJsonValue> | null;
	iframe?: Record<string, CrowdinJsonValue> | null;
	severity?: string | null;
	category?: string | null;
	refreshPolicy?: string | null;
	title?: string | null;
	/** Short one-line summary shown on the inspector card chrome below the title. */
	summary?: string | null;
	recheckUrl?: string | null;
};

export type CrowdinAiCustomPlaceholder = {
	id?: number | null;
	description?: string | null;
	placeholder?: string | null;
	value?: string | null;
	createdAt?: CrowdinJsonValue | null;
	updatedAt?: CrowdinJsonValue | null;
	/** Link to the snippet in the web interface */
	webUrl?: string | null;
};

/** AI Custom Placeholder Collection Resource */
export type CrowdinAiCustomPlaceholderCollectionResource =
	CrowdinCollectionResource & {
		data?: Array<CrowdinAiCustomPlaceholderResource> | null;
		pagination?: CrowdinPagination | null;
	};

/** AI Prompt Resource */
export type CrowdinAiCustomPlaceholderResource = CrowdinResource & {
	data?: CrowdinAiCustomPlaceholder | null;
};

export type CrowdinAiFileTranslationsJobResource = CrowdinResource & {
	data?: CrowdinAiFileTranslationsJobResponseModel | null;
};

export type CrowdinAiFileTranslationsJobResponseModel = {
	identifier?: string | null;
	status?: string | null;
	/** in percentages */
	progress?: number | null;
	/** Job attributes including error info, stage, and metadata */
	attributes?: {
		/** Current stage (start, import, translate, export, done) */
		stage?: string | null;
		error?: {
			stage?: string | null;
			message?: string | null;
		} | null;
		downloadName?: string | null;
		/** Source language code. If not passed in the request, would be resolved after file parse. */
		sourceLanguageId?: string | null;
		/** Target language code */
		targetLanguageId?: string | null;
		/** Original uploaded file name */
		originalFileName?: string | null;
		/** Detected base file type */
		detectedType?: string | null;
		/** Parser version for the detected file type (if applicable) */
		parserVersion?: number | null;
	} | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	startedAt?: string | null;
	finishedAt?: string | null;
};

export type CrowdinAiFineTuningDataset = {
	identifier?: string | null;
	status?: string | null;
	/** in percentages */
	progress?: number | null;
	attributes?: {
		projectIds?: Array<number> | null;
		tmIds?: Array<number> | null;
		purpose?: string | null;
		dateFrom?: string | null;
		dateTo?: string | null;
		maxFileSize?: number | null;
		minExamplesCount?: number | null;
		maxExamplesCount?: number | null;
	} | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	startedAt?: string | null;
	finishedAt?: string | null;
};

/** AI Fine-Tuning Dataset Resource */
export type CrowdinAiFineTuningDatasetResource = CrowdinResource & {
	data?: CrowdinAiFineTuningDataset | null;
};

export type CrowdinAiFineTuningEvent = {
	id?: string | null;
	type?: string | null;
	message?: string | null;
	data?: {
		step?: number | null;
		totalSteps?: number | null;
		trainingLoss?: number | null;
		validationLoss?: number | null;
		fullValidationLoss?: number | null;
	} | null;
	createdAt?: string | null;
};

/** AI Fine-Tuning Event Collection Resource */
export type CrowdinAiFineTuningEventCollectionResource =
	CrowdinCollectionResource & {
		data?: Array<CrowdinAiFineTuningEventResource> | null;
		pagination?: CrowdinPagination | null;
	};

/** AI Fine-Tuning Event Resource */
export type CrowdinAiFineTuningEventResource = CrowdinResource & {
	data?: CrowdinAiFineTuningEvent | null;
};

export type CrowdinAiFineTuningJob = {
	identifier?: string | null;
	status?: string | null;
	/** in percentages */
	progress?: number | null;
	attributes?: {
		dryRun?: boolean | null;
		aiPromptId?: number | null;
		hyperparameters?: {
			batchSize?: number | null;
			learningRateMultiplier?: number | null;
			nEpochs?: number | null;
		} | null;
		trainingOptions?: {
			projectIds?: Array<number> | null;
			tmIds?: Array<number> | null;
			dateFrom?: string | null;
			dateTo?: string | null;
			maxFileSize?: number | null;
			minExamplesCount?: number | null;
			maxExamplesCount?: number | null;
		} | null;
		validationOptions?: {
			projectIds?: Array<number> | null;
			tmIds?: Array<number> | null;
			dateFrom?: string | null;
			dateTo?: string | null;
			maxFileSize?: number | null;
			minExamplesCount?: number | null;
			maxExamplesCount?: number | null;
		} | null;
		baseModel?: string | null;
		fineTunedModel?: string | null;
		trainedTokensCount?: number | null;
		trainingDatasetUrl?: string | null;
		validationDatasetUrl?: string | null;
		metadata?: {
			cost?: number | null;
			costCurrency?: string | null;
		} | null;
	} | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	startedAt?: string | null;
	finishedAt?: string | null;
};

/** AI Fine-Tuning Job Collection Resource */
export type CrowdinAiFineTuningJobCollectionResource =
	CrowdinCollectionResource & {
		data?: Array<CrowdinAiFineTuningJobResource> | null;
		pagination?: CrowdinPagination | null;
	};

/** AI Fine-Tuning Job Resource */
export type CrowdinAiFineTuningJobResource = CrowdinResource & {
	data?: CrowdinAiFineTuningJob | null;
};

/** Translates only new strings. Changing this setting or adding a target language does not translate existing strings; use [Apply Auto-Translation](#operation/api.projects.pre-translations.post) for them. */
export type CrowdinAiPreTranslateProjectSettings = {
	enabled?: boolean | null;
	aiPrompts?: Array<CrowdinPromptAiPreTranslateProjectSettings> | null;
};

export type CrowdinAiPrompt = {
	id?: number | null;
	name?: string | null;
	action?: string | null;
	aiProviderId?: number | null;
	aiModelId?: string | null;
	isEnabled?: boolean | null;
	enabledProjectIds?: Array<number> | null;
	/** AI prompt configuration */
	config?: Record<string, CrowdinJsonValue> | null;
	promptPreview?: string | null;
	isFineTuningAvailable?: boolean | null;
	/** Identifier of the user who created the prompt */
	createdBy?: number | null;
	/** Identifier of the user who last updated the prompt */
	updatedBy?: number | null;
	/** Identifier of the user who last used the prompt */
	lastUsedBy?: number | null;
	/** Date and time when the prompt was last used */
	lastUsedAt?: string | null;
	/** Total number of times the prompt has been used */
	usageCount?: number | null;
	createdAt?: CrowdinJsonValue | null;
	updatedAt?: CrowdinJsonValue | null;
	/** Link to the prompt in the web interface */
	webUrl?: string | null;
};

export type CrowdinAiPromptCompletion = {
	identifier?: string | null;
	status?: string | null;
	/** in percentages */
	progress?: number | null;
	attributes?: {
		aiPromptId?: number | null;
	} | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	startedAt?: string | null;
	finishedAt?: string | null;
	eta?: string | null;
};

/** AI Prompt Completion Resource */
export type CrowdinAiPromptCompletionResource = CrowdinResource & {
	data?: CrowdinAiPromptCompletion | null;
};

export type CrowdinAiPromptProviderModule = CrowdinModule & {
	scopes?: Record<string, CrowdinJsonValue> | null;
	configuratorIframe?: Record<string, CrowdinJsonValue> | null;
	compileUrl?: string | null;
};

export type CrowdinAiProvider = {
	/** ID of the AI provider */
	id?: number | null;
	/** Name of the AI provider */
	name?: string | null;
	/** Type of the AI provider. One of: `open_ai`, `azure_open_ai`, `google_gemini`, `google_gemini_ai_studio`, `mistral_ai`, `anthropic`, `crowdin_ai`, `x_ai`, `watsonx`, `deepseek`, `microsoft_foundry`, `custom_ai` */
	type?: string | null;
	/** Credentials of the AI provider, with API keys and custom header values masked. When `useSystemCredentials` is `true`, holds only the `region` of a `crowdin_ai` provider and is `null` for other types */
	credentials?:
		| (
				| CrowdinAiProviderCredentialsOpenAi
				| CrowdinAiProviderCredentialsAzureOpenAi
				| CrowdinAiProviderCredentialsGoogleGemini
				| CrowdinAiProviderCredentialsMistralAi
				| CrowdinAiProviderCredentialsAnthropic
				| CrowdinAiProviderCredentialsXAi
				| CrowdinAiProviderCredentialsWatsonx
				| CrowdinAiProviderCredentialsDeepseek
				| CrowdinAiProviderCredentialsMicrosoftFoundry
				| CrowdinAiProviderCredentialsCustomAi
		  )
		| null;
	/** Settings of the AI provider, such as `actionRules` */
	config?: Record<string, CrowdinJsonValue> | null;
	/** If `true`, the AI provider can be used for AI requests */
	isEnabled?: boolean | null;
	/** Why Crowdin disabled the AI provider after the provider rejected a request: the HTTP status, followed by the error message returned by the provider, if any. Plain text. `null` when no reason is stored, for example when the AI provider is enabled or was disabled by a user */
	autoDisabledReason?: string | null;
	/** Date Crowdin disabled the AI provider, in ISO 8601 format. `null` when `autoDisabledReason` is `null` */
	autoDisabledAt?: string | null;
	/** If `true`, the AI provider runs on Crowdin credentials and is paid for via Crowdin. If `false`, it runs on the organization's own `credentials` */
	useSystemCredentials?: boolean | null;
	/** Date the AI provider was created, in ISO 8601 format */
	createdAt?: CrowdinJsonValue | null;
	/** Date the AI provider was last updated, in ISO 8601 format */
	updatedAt?: CrowdinJsonValue | null;
	/** Number of AI prompts that use this AI provider */
	promptsCount?: number | null;
	/** Link to the provider in the web interface */
	webUrl?: string | null;
};

export type CrowdinAiProviderModel = {
	id?: string | null;
	provider?: string | null;
	providerName?: string | null;
	providerId?: number | null;
	/** Context window size in tokens. For custom_ai providers reported by the Marketplace application; for other providers derived from Crowdin's internal catalog. `null` when the value is not available. */
	contextWindow?: number | null;
	/** Maximum output tokens. For custom_ai providers reported by the Marketplace application; for other providers derived from Crowdin's internal catalog. `null` when the value is not available. */
	maxOutputTokens?: number | null;
	/** Whether the model supports streaming responses. For custom_ai providers reported by the Marketplace application; for other providers derived from Crowdin's internal catalog. `null` when the value is not available. */
	supportsStreaming?: boolean | null;
	/** Whether the model supports function/tool calling. For custom_ai providers reported by the Marketplace application; for other providers derived from Crowdin's internal catalog. `null` when the value is not available. */
	supportsFunctionCalling?: boolean | null;
	/** Whether the model supports JSON mode (guaranteed JSON output without schema validation). For custom_ai providers reported by the Marketplace application; for other providers derived from Crowdin's internal catalog. `null` when the value is not available. */
	supportsJsonMode?: boolean | null;
	/** Whether the model supports structured output via JSON Schema. For custom_ai providers reported by the Marketplace application; for other providers derived from Crowdin's internal catalog. `null` when the value is not available. */
	supportsJsonSchema?: boolean | null;
	/** Whether the model accepts image input (vision). For custom_ai providers reported by the Marketplace application; for other providers derived from Crowdin's internal catalog. `null` when the value is not available. */
	supportsVision?: boolean | null;
	/** Whether the model can be used while AI cost limits are in effect. */
	isCompatibleWithAiLimit?: boolean | null;
};

/** AI Provider Model Collection Resource */
export type CrowdinAiProviderModelCollectionResource =
	CrowdinCollectionResource & {
		data?: Array<CrowdinAiProviderModelResource> | null;
	};

/** AI Provider Model Resource */
export type CrowdinAiProviderModelResource = CrowdinResource & {
	data?: CrowdinAiProviderModel | null;
};

export type CrowdinAiProviderModule = CrowdinModule & {
	chatCompletionsUrl?: string | null;
	modelsUrl?: string | null;
	scopes?: Record<string, CrowdinJsonValue> | null;
	iframe?: Record<string, CrowdinJsonValue> | null;
};

/** Generate AI Report Response Model */
export type CrowdinAiReportGenerate = {
	identifier?: string | null;
	status?: string | null;
	/** in percentages */
	progress?: number | null;
	attributes?: {
		format?: string | null;
		reportType?: string | null;
		schema?: Record<string, CrowdinJsonValue> | null;
	} | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	startedAt?: string | null;
	finishedAt?: string | null;
	eta?: string | null;
};

/** AI Report Resource */
export type CrowdinAiReportResource = CrowdinResource & {
	data?: CrowdinAiReportGenerate | null;
};

export type CrowdinAiRequestLog = {
	/** ID of the log entry */
	id?: number | null;
	/** Unique identifier of the request */
	requestId?: string | null;
	/** Date the request was logged, in ISO 8601 format */
	createdAt?: string | null;
	/** Request status. One of: `pending`, `success`, `error`, `timeout` */
	status?: string | null;
	/** HTTP status code returned by the AI provider. `null` when no HTTP response was recorded */
	httpStatus?: number | null;
	/** Name of the AI model used for the request */
	model?: string | null;
	/** Feature or channel that produced the request */
	sourceAction?: CrowdinAiRequestLogSourceAction | null;
	/** Prompt action associated with the request. `null` when the request has no associated action */
	promptAction?: string | null;
	/** Whether the request used system-provided credentials rather than the organization's own */
	systemCredentials?: boolean | null;
	/** Whether the request was triggered automatically (e.g. by a workflow) rather than by an interactive user action */
	isAutoTriggered?: boolean | null;
	/** Request duration in milliseconds. `null` while the request is still `pending` */
	durationMs?: number | null;
	/** Number of input tokens consumed. `null` until usage is recorded for the request */
	inputTokens?: number | null;
	/** Number of output tokens generated. `null` until usage is recorded for the request */
	outputTokens?: number | null;
	/** Cost of the request in USD as recorded at billing time; null when no price is known for the model */
	totalCost?: number | null;
	/** The user attributed to the request; null for system/automated requests */
	userId?: number | null;
	/** ID of the project the request was made in. `null` for requests not tied to a specific project */
	projectId?: number | null;
	/** ID of the AI prompt used for the request. `null` when the request didn't use a saved prompt */
	promptId?: number | null;
	/** ID of the AI provider used for the request */
	aiProviderId?: number | null;
	/** Name of the personal access token used for authentication, if the request was token-authenticated */
	tokenName?: string | null;
	/** OAuth `client_id` of the application that authenticated the request. `null` when the request was not authenticated via an OAuth application. */
	oauthClientId?: string | null;
	/** Display name of the OAuth application, resolved from `oauthClientId`. `null` when not app-authenticated or the application no longer exists. */
	oauthClientName?: string | null;
	/** IP address the request originated from. `null` for automated requests with no HTTP origin */
	ip?: string | null;
	/** User agent of the client that made the request. `null` when not recorded */
	userAgent?: string | null;
	/** Error message, present only for failed requests */
	error?: string | null;
};

/** AI Request Log Collection Resource */
export type CrowdinAiRequestLogCollectionResource =
	CrowdinCollectionResource & {
		data?: Array<CrowdinAiRequestLogResource> | null;
		pagination?: CrowdinPagination | null;
	};

/** AI Request Logs Export */
export type CrowdinAiRequestLogExport = {
	/** ID of the export, to be passed to the status and download operations */
	identifier?: string | null;
	/** Export status. The file is ready only once it is `finished` */
	status?: string | null;
	/** Share of the matching log entries already written, in percent. Capped at `99` while the file is being built, so `100` is reached only together with `status` `finished` */
	progress?: number | null;
	/** The export request as it was accepted */
	attributes?: {
		/** Format of the exported file */
		format?: string | null;
		/** The filters the export was requested with. Empty when the export covers every log entry of the organization */
		filters?: Record<string, CrowdinJsonValue> | null;
	} | null;
	/** Date the export was requested, in ISO 8601 format */
	createdAt?: string | null;
	/** Date the export last changed, in ISO 8601 format */
	updatedAt?: string | null;
	/** Date the export started building the file, in ISO 8601 format. `null` while the export is still queued */
	startedAt?: string | null;
	/** Date the export reached a final status, in ISO 8601 format. `null` until then */
	finishedAt?: string | null;
	/** Human-readable time the export has been running, measured to `finishedAt` once it is set and to the current time before that. `null` until the export starts */
	eta?: string | null;
};

/** AI Request Logs Export Resource */
export type CrowdinAiRequestLogExportResource = CrowdinResource & {
	data?: CrowdinAiRequestLogExport | null;
};

/** AI Request Log Resource */
export type CrowdinAiRequestLogResource = CrowdinResource & {
	data?: CrowdinAiRequestLog | null;
};

/** The feature or channel that produced an AI request */
export type CrowdinAiRequestLogSourceAction = string;

export type CrowdinAiSettings = {
	preTranslationAiPromptId?: number | null;
	editorSuggestionAiPromptId?: number | null;
	/** The prompt (action `qa_check`) of the AI-powered QA check of translations */
	qaCheckActionAiPromptId?: number | null;
	contextReviewAiPromptId?: number | null;
	/** Maximum total AI cost the organization can spend per day. `null` means no daily limit. */
	dailyCostLimit?: number | null;
	/** Maximum total AI cost the organization can spend per month. `null` means no monthly limit. */
	monthlyCostLimit?: number | null;
	/** Default maximum AI cost a single user can spend per day. Applies to every user unless overridden in `perUserOverrides`. `null` means no per-user daily limit. */
	userDailyCostLimit?: number | null;
	/** Default maximum AI cost a single user can spend per month. Applies to every user unless overridden in `perUserOverrides`. `null` means no per-user monthly limit. */
	userMonthlyCostLimit?: number | null;
	/** Whether any AI cost limit is currently in force for the organization: an organization-wide limit, a default per-user limit, or at least one entry in `perUserOverrides` that is not unlimited. */
	isLimitingActive?: boolean | null;
	/** Per-user cost limit overrides that take precedence over `userDailyCostLimit` and `userMonthlyCostLimit`. */
	perUserOverrides?: Array<CrowdinAiUserCostLimit> | null;
};

/** AI Supported Model */
export type CrowdinAiSupportedModel = {
	/** ID of the configured AI provider */
	providerId?: number | null;
	/** Type of the AI provider (e.g., 'open_ai') */
	providerType?: string | null;
	/** Human-readable name of the AI provider */
	providerName?: string | null;
	/** Model identifier (e.g., 'gpt-5.2') */
	id?: string | null;
	/** Human-readable model name */
	displayName?: string | null;
	/** API dialect the model is served with. Set where the dialect does not follow from the provider type */
	dialect?: string | null;
	/** Indicates if the model supports reasoning (thinking) */
	supportReasoning?: boolean | null;
	/** Intelligence level (approximately, from public data) */
	intelligence?: number | null;
	/** Speed level (approximately, from public data) */
	speed?: number | null;
	/** Pricing per 1M tokens */
	price?: {
		/** Price per 1M of input token */
		input?: number | null;
		/** Price per 1M of output token */
		output?: number | null;
	} | null;
	/** Supported input/output modalities */
	modalities?: {
		input?: {
			text?: boolean | null;
			image?: boolean | null;
			audio?: boolean | null;
		} | null;
		output?: {
			text?: boolean | null;
			image?: boolean | null;
			audio?: boolean | null;
		} | null;
	} | null;
	/** Context window size */
	contextWindow?: number | null;
	/** Maximum output tokens */
	maxOutputTokens?: number | null;
	/** Knowledge cutoff date */
	knowledgeCutoff?: string | null;
	/** Release date */
	releaseDate?: string | null;
	features?: {
		streaming?: boolean | null;
		structuredOutput?: boolean | null;
		functionCalling?: boolean | null;
	} | null;
};

/** AI Supported Model Collection Resource */
export type CrowdinAiSupportedModelCollectionResource =
	CrowdinCollectionResource & {
		data?: Array<CrowdinAiSupportedModelResource> | null;
	};

/** AI Supported Model Resource */
export type CrowdinAiSupportedModelResource = CrowdinResource & {
	data?: CrowdinAiSupportedModel | null;
};

export type CrowdinAiTranslateResource = CrowdinResource & {
	data?: CrowdinAiTranslateResponseModel | null;
};

export type CrowdinAiTranslateResponseModel = {
	/** Source language identifier */
	sourceLanguageId?: string | null;
	/** Target language identifier */
	targetLanguageId?: string | null;
	/** Translated strings for the target language */
	translations?: Array<string> | null;
};

export type CrowdinAiUsageMember = {
	/** Organization member the usage and limits below belong to */
	user?: {
		/** User ID */
		id?: number | null;
		/** User username */
		username?: string | null;
		/** User full name */
		fullName?: string | null;
		/** User avatar URL */
		avatarUrl?: string | null;
	} | null;
	/** Effective daily AI cost limit in USD. `null` means no limit, `0` means AI usage is blocked for the user. When the organization-wide limit is the lower one, it is shared by all members */
	dailyCostLimit?: number | null;
	/** AI cost spent in the current day, in USD */
	dailyCostSpent?: number | null;
	/** Date and time when the daily cost limit resets */
	dailyResetAt?: string | null;
	/** Effective monthly AI cost limit in USD. `null` means no limit, `0` means AI usage is blocked for the user. When the organization-wide limit is the lower one, it is shared by all members */
	monthlyCostLimit?: number | null;
	/** AI cost spent in the current month, in USD */
	monthlyCostSpent?: number | null;
	/** Date and time when the monthly cost limit resets */
	monthlyResetAt?: string | null;
};

/** AI Usage Member Collection Resource */
export type CrowdinAiUsageMemberCollectionResource =
	CrowdinCollectionResource & {
		data?: Array<CrowdinAiUsageMemberResource> | null;
		pagination?: CrowdinPagination | null;
	};

/** AI Usage Member Resource */
export type CrowdinAiUsageMemberResource = CrowdinResource & {
	data?: CrowdinAiUsageMember | null;
};

export type CrowdinAiUserCostLimit = {
	/** ID of the user this cost limit override applies to */
	userId?: number | null;
	/** User AI cost limit mode Values available: - custom - Custom daily and monthly cost limits are applied - blocked - User is blocked from using AI - unlimited - User has no AI cost limit */
	costLimitMode?: string | null;
	/** Maximum AI cost this user can spend per day. Applies when `costLimitMode` is `custom`. `null` for `blocked` and `unlimited` modes. */
	dailyCostLimit?: number | null;
	/** Maximum AI cost this user can spend per month. Applies when `costLimitMode` is `custom`. `null` for `blocked` and `unlimited` modes. */
	monthlyCostLimit?: number | null;
	createdAt?: string | null;
	updatedAt?: string | null;
};

export type CrowdinAlignment = {
	sourceWord?: string | null;
	sourceLemma?: string | null;
	targetWord?: string | null;
	targetLemma?: string | null;
	match?: number | null;
	probability?: number | null;
};

export type CrowdinAndroidFileFormatSettingsResponse = {
	/** Defines whether to split long texts into smaller text segments. Important! This option disables the possibility to upload existing translations for XML files when enabled. */
	contentSegmentation?: boolean | null;
	/** Specifies whether custom segmentation rules are used. */
	customSegmentation?: boolean | null;
	/** File format export pattern. Defines file name and path in resulting translations bundle Note: Can't contain `: * ? " < > |` symbols */
	exportPattern?: string | null;
};

export type CrowdinAndroidstringExporterSettingsResponse = {
	/** Convert placeholders to Android format. */
	convertPlaceholders?: boolean | null;
	/** Сonvert simple line breaks (Enter) to \n (e.g. New\nLine). */
	convertLineBreaks?: boolean | null;
	/** Encloses strings with HTML tags in CDATA sections (e.g., `<b>Name</b>` > `<![CDATA[<b>Name</b>]]>`). Does not apply to strings with only `<xliff:g>` tags. */
	useCdataForStringsWithTags?: boolean | null;
};

export type CrowdinAnnouncementModule = CrowdinModule & {
	name?: string | null;
	/** Where the module is allowed to place its announcements */
	placement?: string | null;
};

/** Where the app is loaded from. Either Crowdin hosts the app in its own storage (`internal`) or the app is served from an external URL such as a local dev server (`external`). */
export type CrowdinApplicationBundle =
	| CrowdinApplicationBundleInternal
	| CrowdinApplicationBundleExternal;

export type CrowdinApplicationBundleExternal = {
	/** The app is served from an external URL (e.g. a local dev server). */
	mode?: string | null;
	/** URL the app is served from; for local development this is your dev server, e.g. `http://localhost:8080/`. */
	url?: string | null;
};

export type CrowdinApplicationBundleInternal = {
	/** The app is hosted by Crowdin in its own storage (no external URL). */
	mode?: string | null;
};

/** The current user's decision on whether an application may act on their behalf */
export type CrowdinApplicationConsent = {
	id?: number | null;
	/** The user who installed the application the decision applies to */
	installedBy?: {
		id?: number | null;
		username?: string | null;
		fullName?: string | null;
		avatarUrl?: string | null;
	} | null;
	/** Application identifier the decision applies to */
	identifier?: string | null;
	/** Name of the application the decision applies to. `null` when the application is no longer installed */
	name?: string | null;
	/** Whether the application may act on behalf of the current user */
	status?: string | null;
	/** Scopes the decision was made for - a snapshot of the application scopes at decision time */
	scopes?: Array<string> | null;
	createdAt?: string | null;
	updatedAt?: string | null;
};

export type CrowdinApplicationConsentCollectionResource =
	CrowdinCollectionResource &
		CrowdinCollectionResource & {
			data?: Array<CrowdinApplicationConsentResource> | null;
			pagination?: CrowdinPagination | null;
		};

export type CrowdinApplicationConsentResource = CrowdinResource & {
	data?: CrowdinApplicationConsent | null;
};

/** Spending limits for paid actions of installed applications, in USD. `null` means no limit, `0` blocks spending */
export type CrowdinApplicationCreditSettings = {
	/** Daily limit of the whole account or organization. `0` until an admin sets it */
	dailyCostLimit?: number | null;
	/** Monthly limit of the whole account or organization. `0` until an admin sets it */
	monthlyCostLimit?: number | null;
	/** Default daily limit of each user */
	userDailyCostLimit?: number | null;
	/** Default monthly limit of each user */
	userMonthlyCostLimit?: number | null;
	perUserOverrides?: Array<CrowdinApplicationCreditUserOverride> | null;
};

export type CrowdinApplicationCreditSettingsResource = CrowdinResource & {
	data?: CrowdinApplicationCreditSettings | null;
};

/** Crowdin Credits withdrawn for a paid action of an installed application */
export type CrowdinApplicationCreditTransaction = {
	/** Transaction Identifier */
	id?: number | null;
	applicationIdentifier?: string | null;
	/** Application name at the time of the transaction */
	applicationName?: string | null;
	/** The user the paid action was performed for. A removed user has `username` `REMOVED_USER`, and `fullName` and `avatarUrl` may be empty */
	user?: {
		id?: number | null;
		username?: string | null;
		fullName?: string | null;
		avatarUrl?: string | null;
	} | null;
	/** Withdrawn amount in USD */
	amount?: number | null;
	description?: string | null;
	/** Data the application sent with the transaction */
	metadata?: Record<string, CrowdinJsonValue> | null;
	/** Date the transaction was created, in ISO 8601 format */
	createdAt?: string | null;
};

export type CrowdinApplicationCreditTransactionCollectionResource =
	CrowdinCollectionResource &
		CrowdinCollectionResource & {
			data?: Array<CrowdinApplicationCreditTransactionResource> | null;
			pagination?: CrowdinPagination | null;
		};

/** Application Credit Transactions Export */
export type CrowdinApplicationCreditTransactionExport = {
	/** ID of the export, to be passed to the status and download operations */
	identifier?: string | null;
	/** Export status. The file is ready only once it is `finished` */
	status?: string | null;
	/** Share of the matching transactions already written, in percent. Capped at `99` while the file is being built, so `100` is reached only together with `status` `finished` */
	progress?: number | null;
	/** The export request as it was accepted */
	attributes?: {
		/** Format of the exported file */
		format?: string | null;
		/** The filters the export was requested with. Empty when the export covers every transaction */
		filters?: Record<string, CrowdinJsonValue> | null;
	} | null;
	/** Date the export was requested, in ISO 8601 format */
	createdAt?: string | null;
	/** Date the export last changed, in ISO 8601 format */
	updatedAt?: string | null;
	/** Date the export started building the file, in ISO 8601 format. `null` while the export is still queued */
	startedAt?: string | null;
	/** Date the export reached a final status, in ISO 8601 format. `null` until then */
	finishedAt?: string | null;
	/** Human-readable time the export has been running, measured to `finishedAt` once it is set and to the current time before that. `null` until the export starts */
	eta?: string | null;
};

/** Application Credit Transactions Export Resource */
export type CrowdinApplicationCreditTransactionExportResource =
	CrowdinResource & {
		data?: CrowdinApplicationCreditTransactionExport | null;
	};

export type CrowdinApplicationCreditTransactionResource = CrowdinResource & {
	data?: CrowdinApplicationCreditTransaction | null;
};

/** Spending of installed applications in the current calendar day and month against the limits, in USD. `null` limit means no limit */
export type CrowdinApplicationCreditUsage = {
	/** Limits and spending of the whole account or organization */
	organization?: {
		dailyCostLimit?: number | null;
		dailyCostSpent?: number | null;
		monthlyCostLimit?: number | null;
		monthlyCostSpent?: number | null;
	} | null;
	/** Default limits of each user */
	user?: {
		dailyCostLimit?: number | null;
		monthlyCostLimit?: number | null;
	} | null;
	/** Users with an override or with spending in the current month. Removed users are not listed */
	perUserOverrides?: Array<{
		userId?: number | null;
		/** `null` if the user has no override */
		costLimitMode?: string | null;
		/** Daily limit of the override */
		dailyCostLimit?: number | null;
		/** Daily limit that applies to the user: 0 when blocked, the account or organization limit when unlimited, otherwise the lower of the user limit and the account or organization limit */
		effectiveDailyCostLimit?: number | null;
		dailyCostSpent?: number | null;
		/** Monthly limit of the override */
		monthlyCostLimit?: number | null;
		/** Monthly limit that applies to the user, worked out like `effectiveDailyCostLimit` */
		effectiveMonthlyCostLimit?: number | null;
		monthlyCostSpent?: number | null;
	}> | null;
};

/** Limits that apply to a member and what installed applications spent for them in the current calendar day and month, in USD */
export type CrowdinApplicationCreditUsageMember = {
	/** The member the usage and limits below belong to */
	user?: {
		id?: number | null;
		username?: string | null;
		fullName?: string | null;
		avatarUrl?: string | null;
	} | null;
	/** Effective daily limit. `null` means no limit, `0` means spending is blocked. When the organization limit is the lower one, it is shared by all members */
	dailyCostLimit?: number | null;
	/** Spent in the current day */
	dailyCostSpent?: number | null;
	/** When the daily limit resets, in ISO 8601 format */
	dailyResetAt?: string | null;
	/** Effective monthly limit. `null` means no limit, `0` means spending is blocked. When the organization limit is the lower one, it is shared by all members */
	monthlyCostLimit?: number | null;
	/** Spent in the current month */
	monthlyCostSpent?: number | null;
	/** When the monthly limit resets, in ISO 8601 format */
	monthlyResetAt?: string | null;
};

export type CrowdinApplicationCreditUsageMemberCollectionResource =
	CrowdinCollectionResource &
		CrowdinCollectionResource & {
			data?: Array<CrowdinApplicationCreditUsageMemberResource> | null;
			pagination?: CrowdinPagination | null;
		};

export type CrowdinApplicationCreditUsageMemberResource = CrowdinResource & {
	data?: CrowdinApplicationCreditUsageMember | null;
};

export type CrowdinApplicationCreditUsageResource = CrowdinResource & {
	data?: CrowdinApplicationCreditUsage | null;
};

export type CrowdinApplicationCreditUserOverride = {
	userId?: number | null;
	/** `custom` - the user has own limits, `blocked` - the user cannot spend at all, `unlimited` - only the account or organization limits apply */
	costLimitMode?: string | null;
	dailyCostLimit?: number | null;
	monthlyCostLimit?: number | null;
};

/** Application data */
export type CrowdinApplicationData = {
	/** Application data */
	data?: Record<string, CrowdinJsonValue> | null;
};

/** Application Installation Collection Resource */
export type CrowdinApplicationInstallationCollectionResource =
	CrowdinCollectionResource & {
		data?: Array<CrowdinApplicationInstallationResource> | null;
		pagination?: CrowdinPagination | null;
	};

/** Application Installation Resource */
export type CrowdinApplicationInstallationResource = CrowdinResource & {
	data?: CrowdinApplicationInstallationResponseModel | null;
};

/** Application Installation Response Model */
export type CrowdinApplicationInstallationResponseModel = {
	/** Link to the installed application in the web interface */
	webUrl?: string | null;
	identifier?: string | null;
	name?: string | null;
	installedBy?: {
		id?: number | null;
		username?: string | null;
		fullName?: string | null;
		avatarUrl?: string | null;
	} | null;
	description?: string | null;
	logo?: string | null;
	/** Absolute URL the logo is served from. */
	logoUrl?: string | null;
	agent?: {
		id?: number | null;
		username?: string | null;
		fullName?: string | null;
		avatarUrl?: string | null;
	} | null;
	baseUrl?: string | null;
	manifestUrl?: string | null;
	/** The manifest of the installation as authored - the application fields and module definitions as they were installed or last updated, without server-resolved values. `null` for applications installed from a manifest URL */
	manifest?: Record<string, CrowdinJsonValue> | null;
	createdAt?: string | null;
	/** When the installation's manifest was last synced */
	manifestUpdatedAt?: string | null;
	/** Whether the installed manifest is outdated compared to the latest available manifest */
	isManifestOutdated?: boolean | null;
	modules?: Array<
		| CrowdinModule
		| CrowdinAuthGuardModule
		| CrowdinEditorAssetPanelModule
		| CrowdinEditorBackgroundWorkerModule
		| CrowdinAdvisorInspectorModule
		| CrowdinAiPromptProviderModule
		| CrowdinAiProviderModule
		| CrowdinAnnouncementModule
		| CrowdinAutomationActionModule
		| CrowdinChatModule
		| CrowdinContextMenuModule
		| CrowdinCrowdsourcePanelModule
		| CrowdinCustomFileFormatModule
		| CrowdinCustomMtModuleResponseModel
		| CrowdinEditorAutocompleteModule
		| CrowdinEditorButtonModule
		| CrowdinEditorPanelModule
		| CrowdinExternalQaCheckModule
		| CrowdinFileProcessorModule
		| CrowdinIntegrationModule
		| CrowdinManifestModule
		| CrowdinModalModule
		| CrowdinOrganizationMenuCrowdsourceModule
		| CrowdinOrganizationMenuModule
		| CrowdinProjectMenuModule
		| CrowdinReportsModule
		| CrowdinResourceModule
		| CrowdinToolsModule
		| CrowdinWebhookModule
		| CrowdinWorkflowStepTypeModule
	> | null;
	scopes?: Array<string> | null;
	permissions?: CrowdinApplicationsInstallationsPermissions | null;
	defaultPermissions?: CrowdinApplicationsInstallationsDefaultPermissions | null;
	limitReached?: boolean | null;
	stringBasedAvailable?: boolean | null;
	bundle?: CrowdinApplicationBundle | null;
};

/** Application Installation Update Resource */
export type CrowdinApplicationInstallationUpdateResource = CrowdinResource & {
	data?: CrowdinApplicationInstallationUpdateResponseModel | null;
};

/** Pending update (diff) between the installed app and the latest manifest */
export type CrowdinApplicationInstallationUpdateResponseModel = {
	/** Hash of the latest manifest. Pass back in the apply request as `manifestHash`. */
	manifestHash?: string | null;
	/** Full latest manifest payload as fetched and cached by the cron. The client renders it install-modal-style and uses the diff collections (addedScopes/removedScopes/changedModules/...) as markers to label individual fields. */
	latestManifest?: Record<string, CrowdinJsonValue> | null;
	/** Scopes added in the latest manifest */
	addedScopes?: Array<string> | null;
	/** Scopes removed in the latest manifest */
	removedScopes?: Array<string> | null;
	/** Modules added in the latest manifest */
	addedModules?: Array<Record<string, CrowdinJsonValue>> | null;
	/** Modules removed in the latest manifest */
	removedModules?: Array<Record<string, CrowdinJsonValue>> | null;
	/** Modules that still exist but whose behaviour fields (url, permissions) changed */
	changedModules?: Array<Record<string, CrowdinJsonValue>> | null;
	/** Lifecycle event URLs that changed (installed/uninstall/status) */
	changedEvents?: {
		[key: string]: {
			from?: string | null;
			to?: string | null;
		};
	} | null;
	/** baseUrl change (host that serves the app) */
	baseUrlChanged?: {
		from?: string | null;
		to?: string | null;
	} | null;
	/** Authentication-type change. Read-only / not applicable: an auth-type change cannot be applied as an update, the app must be uninstalled and reinstalled. Present here only so the change is visible. */
	authenticationTypeChanged?: {
		from?: string | null;
		to?: string | null;
	} | null;
	/** Whether the manifest has any changes */
	hasChanges?: boolean | null;
};

/** A key-value record in the storage of an installed application */
export type CrowdinApplicationKvRecord = {
	/** Key of the record - unique within the installation, case-sensitive */
	key?: string | null;
	value?: CrowdinApplicationKvRecordData | null;
	/** If `true`, the value is encrypted at rest */
	secret?: boolean | null;
	/** Date the record was created, in ISO 8601 format */
	createdAt?: string | null;
	/** Date the record was last updated, in ISO 8601 format */
	updatedAt?: string | null;
	/** Date the record expires, in ISO 8601 format. `null` for permanent records */
	expiresAt?: string | null;
};

export type CrowdinApplicationKvRecordCollectionResource =
	CrowdinCollectionResource &
		CrowdinCollectionResource & {
			data?: Array<CrowdinApplicationKvRecordResource> | null;
			pagination?: CrowdinPagination | null;
		};

/** Any JSON value except `null` - a string, number, boolean, array or object. Up to 245760 bytes (240 KiB) when serialized */
export type CrowdinApplicationKvRecordData =
	| string
	| number
	| boolean
	| Record<string, CrowdinJsonValue>
	| Array<CrowdinJsonValue>;

export type CrowdinApplicationKvRecordResource = CrowdinResource & {
	data?: CrowdinApplicationKvRecord | null;
};

/** A file processor module of an installed application, as available in the project */
export type CrowdinApplicationModule = {
	/** Identifier of the application the module belongs to */
	applicationIdentifier?: string | null;
	/** Name of the application the module belongs to */
	applicationName?: string | null;
	/** Key of the module, unique within the application */
	key?: string | null;
	/** Type of the file processor module */
	type?: string | null;
	/** Name of the module */
	name?: string | null;
	/** Sort key of the module among file processors of the same type in the project. Modules run in ascending `order`; modules with equal `order` run in installation order. `null` when the order has not been set for the project; such modules run before the ordered ones */
	order?: number | null;
};

export type CrowdinApplicationModuleCollectionResource =
	CrowdinCollectionResource &
		CrowdinCollectionResource & {
			data?: Array<CrowdinApplicationModuleResource> | null;
			pagination?: CrowdinPagination | null;
		};

export type CrowdinApplicationModuleResource = CrowdinResource & {
	data?: CrowdinApplicationModule | null;
};

/** Base approval model with common fields */
export type CrowdinApproval = {
	/** Approval Identifier. Get via [List Translation Approvals](#operation/api.projects.approvals.getMany) */
	id?: number | null;
	/** User */
	user?: {
		id?: number | null;
		username?: string | null;
		fullName?: string | null;
		avatarUrl?: string | null;
	} | null;
	/** Translation Identifier */
	translationId?: number | null;
	/** Language Identifier. Get via [Project Target Languages](#operation/api.projects.get) */
	languageId?: string | null;
	/** Approval create date */
	createdAt?: string | null;
};

export type CrowdinArbFileFormatSettingsResponse = {
	/** Defines whether to split long texts into smaller text segments. Important! This option disables the possibility to upload existing translations for ARB files when enabled. */
	contentSegmentation?: boolean | null;
	/** Specifies whether custom segmentation rules are used. */
	customSegmentation?: boolean | null;
	/** File format export pattern. Defines file name and path in resulting translations bundle Note: Can't contain `: * ? " < > |` symbols */
	exportPattern?: string | null;
};

/** Approval for asset translations */
export type CrowdinAssetApproval = CrowdinApproval &
	CrowdinApproval & {
		/** File Identifier. Get via [List Files](#operation/api.projects.files.getMany) */
		fileId?: number | null;
	};

/** Asset Comment Response Model */
export type CrowdinAssetComment = CrowdinBaseComment & {
	/** File ID */
	fileId?: number | null;
	/** File object */
	file?: {
		/** File ID */
		id?: number | null;
		/** Asset filename */
		name?: string | null;
		/** File type */
		type?: string | null;
		/** Asset context */
		context?: string | null;
	} | null;
};

/** Asset Comment Resource */
export type CrowdinAssetCommentResource = CrowdinResource & {
	data?: CrowdinAssetComment | null;
};

export type CrowdinAssetLanguageTranslation = CrowdinLanguageTranslation & {
	contentType?: string | null;
	url?: string | null;
	/** QA Issues Status: `inProgress` (QA checks are running or not run yet), `failed` (QA checks found issues, even if another check couldn't run), `passed` (no issues), `incomplete` (Crowdin Enterprise only: a check couldn't run, for example for lack of AI credits, and the others found no issues, so… */
	qaIssuesStatus?: string | null;
};

/** Asset Language Translation Collection Resource */
export type CrowdinAssetLanguageTranslationCollectionResource =
	CrowdinCollectionResource & {
		data?: Array<CrowdinAssetLanguageTranslationResource> | null;
		pagination?: CrowdinPagination | null;
	};

/** Asset Language Translation Resource */
export type CrowdinAssetLanguageTranslationResource = CrowdinResource & {
	data?: CrowdinAssetLanguageTranslation | null;
};

export type CrowdinAssetTranslation = CrowdinBaseTranslation & {
	/** Asset URL */
	url?: string | null;
};

/** Asset Translation Resource */
export type CrowdinAssetTranslationResource = CrowdinResource & {
	data?: CrowdinAssetTranslation | null;
};

export type CrowdinAuthGuardModule = CrowdinModule & {
	identifier?: string | null;
	name?: string | null;
	description?: string | null;
	url?: string | null;
};

export type CrowdinAutomationActionModule = CrowdinModule & {
	scopes?: Record<string, CrowdinJsonValue> | null;
	identifier?: string | null;
	inputSchemaUrl?: string | null;
	outputSchemaUrl?: string | null;
	iframe?: Record<string, CrowdinJsonValue> | null;
	executeUrl?: string | null;
	validateSettingsUrl?: string | null;
	invocationWaitMode?: string | null;
};

/** Base Comment Response Model */
export type CrowdinBaseComment = {
	/** Comment ID */
	id?: number | null;
	/** Comment text */
	text?: string | null;
	/** User ID */
	userId?: number | null;
	/** User object */
	user?: {
		/** User ID */
		id?: number | null;
		/** User username */
		username?: string | null;
		/** User full name */
		fullName?: string | null;
		/** User avatar URL */
		avatarUrl?: string | null;
	} | null;
	/** Project ID */
	projectId?: number | null;
	/** Language ID */
	languageId?: string | null;
	/** Comment type */
	type?: string | null;
	/** Issue type */
	issueType?: string | null;
	/** Issue status */
	issueStatus?: string | null;
	/** Resolver ID */
	resolverId?: number | null;
	/** Resolver object */
	resolver?: Record<string, CrowdinJsonValue> | null;
	/** Resolved at */
	resolvedAt?: string | null;
	/** Created at */
	createdAt?: string | null;
	/** List of attachments added to the comment */
	attachments?: Array<{
		/** Attachment ID */
		id?: number | null;
		/** Original file name */
		name?: string | null;
		/** MIME type */
		mime?: string | null;
		/** File size in bytes */
		size?: number | null;
		/** Attachment category (image, video, audio, document, other) */
		category?: string | null;
		/** Thumbnail URL */
		thumbnailUrl?: string | null;
		/** Preview URL */
		url?: string | null;
		/** Download URL */
		downloadUrl?: string | null;
	}> | null;
};

export type CrowdinBaseTranslation = {
	/** Translation Identifier */
	id?: number | null;
	/** User */
	user?: {
		id?: number | null;
		username?: string | null;
		fullName?: string | null;
		avatarUrl?: string | null;
	} | null;
	/** Translation Rating (Votes) */
	rating?: number | null;
	createdAt?: string | null;
};

export type CrowdinBillingCdnUsage = {
	/** Start of the requested period, in ISO 8601 format */
	dateFrom?: string | null;
	/** End of the requested period, in ISO 8601 format */
	dateTo?: string | null;
	groupBy?: CrowdinBillingUsageGroupBy | null;
	/** Content Delivery usage that is not billed yet and will be included in the next charge. It does not depend on the requested period and can be up to two hours old */
	unbilled?: {
		/** Start of the first day of the unbilled usage, in ISO 8601 format */
		dateFrom?: string | null;
		/** End of the last day with collected statistics, in ISO 8601 format */
		dateTo?: string | null;
		/** CDN requests */
		requests?: number | null;
		/** Data transferred by the CDN, in gigabytes */
		transferredGigabytes?: number | null;
		/** Price of the requests, in USD */
		requestsPrice?: number | null;
		/** Price of the data transfer, in USD */
		transferredGigabytesPrice?: number | null;
		/** Total price of the unbilled usage, in USD */
		price?: number | null;
	} | null;
	/** CDN usage of all distributions in the requested period, per day or per month, as `groupBy` says */
	periods?: Array<{
		/** Start of the day in UTC, or of the month when `groupBy` is `month`, in ISO 8601 format */
		date?: string | null;
		/** CDN requests */
		requests?: number | null;
		/** Data transferred, in gigabytes */
		transferredGigabytes?: number | null;
		/** Price of the usage at the add-on rates, in USD */
		price?: number | null;
	}> | null;
	/** CDN usage of each project in the requested period, ordered by `projectId`. Usage not linked to a project is left out */
	projects?: Array<{
		/** ID of the project. Get via [List Projects](#operation/api.projects.getMany) */
		projectId?: number | null;
		/** CDN requests */
		requests?: number | null;
		/** Data transferred, in gigabytes */
		transferredGigabytes?: number | null;
		/** Price of the usage at the add-on rates, in USD */
		price?: number | null;
	}> | null;
};

export type CrowdinBillingCdnUsageResource = CrowdinResource & {
	data?: CrowdinBillingCdnUsage | null;
};

export type CrowdinBillingCreditsProviderUsage = {
	/** Service the credits were spent on. One of: `machineTranslation`, `ai`, `vendor`, `application` */
	service?: string | null;
	/** Key of the provider. For `machineTranslation`, the engine type, as `type` in [List MTs](#operation/api.mts.getMany). For `ai`, the provider type, as `type` in [List AI Providers](#operation/api.ai.providers.getMany). For `vendor`, the vendor identifier, as `vendor` of a vendor task. For… */
	provider?: string | null;
	/** Display name of the provider. For `application`, the application name at its latest spending */
	providerName?: string | null;
	/** Crowdin Credits spent with the provider, in USD */
	amount?: number | null;
};

export type CrowdinBillingCreditsUsage = {
	/** Start of the requested period, in ISO 8601 format */
	dateFrom?: string | null;
	/** End of the requested period, in ISO 8601 format */
	dateTo?: string | null;
	groupBy?: CrowdinBillingUsageGroupBy | null;
	/** Crowdin Credits spent in the period, in USD. Every amount in the response is rounded to cents separately, so the sum of `periods[].amount` or `providers[].amount` can differ from `total` by a few cents */
	total?: number | null;
	/** Crowdin Credits spent per provider in the period */
	providers?: Array<CrowdinBillingCreditsProviderUsage> | null;
	/** Crowdin Credits spent per day or per month, as `groupBy` says */
	periods?: Array<{
		/** Start of the day, or of the month when `groupBy` is `month`, in ISO 8601 format. Days and months follow the time zone of Crowdin servers, so the first and the last of them can extend beyond the requested period */
		date?: string | null;
		/** Crowdin Credits spent in the day or month, in USD */
		amount?: number | null;
		/** Crowdin Credits spent per provider in the day or month. Providers with no spending in it are left out */
		providers?: Array<CrowdinBillingCreditsProviderUsage> | null;
	}> | null;
};

export type CrowdinBillingCreditsUsageResource = CrowdinResource & {
	data?: CrowdinBillingCreditsUsage | null;
};

export type CrowdinBillingPayment = {
	/** ID of the payment */
	id?: number | null;
	/** Order number shown on the invoice. `null` when the payment provider assigned no order number */
	orderNumber?: string | null;
	/** Amount without taxes, in `currency`. Negative for a refund. `null` when the payment provider reported no amount */
	amount?: number | null;
	/** Amount charged, taxes included, in `currency`. Negative for a refund. `null` when the payment provider reported no amount */
	amountWithTaxes?: number | null;
	/** Currency of the payment, ISO 4217 code. `null` when the payment provider reported no currency */
	currency?: string | null;
	/** Link to the invoice. `null` when the payment provider issued no invoice */
	invoiceUrl?: string | null;
	/** Date the payment was made, in ISO 8601 format */
	createdAt?: string | null;
	/** Date the paid period ends, in ISO 8601 format. For a Crowdin Credits top-up or a refund, the date of the payment. `null` when the payment provider reported no date */
	expiresAt?: string | null;
};

export type CrowdinBillingPaymentCollectionResource =
	CrowdinCollectionResource &
		CrowdinCollectionResource & {
			data?: Array<CrowdinBillingPaymentResource> | null;
			pagination?: CrowdinPagination | null;
		};

export type CrowdinBillingPaymentResource = CrowdinResource & {
	data?: CrowdinBillingPayment | null;
};

export type CrowdinBillingQuota = {
	/** Maximum the plan allows. `null` means unlimited */
	limit?: number | null;
	/** Current usage */
	used?: number | null;
};

export type CrowdinBillingSettings = {
	/** Email of the owner. The owner always gets the reminders before an annual subscription expires and the balance warnings */
	ownerEmail?: string | null;
	/** Additional emails that get the reminders two months and one month before an annual subscription expires. The owner gets them as well. These emails don't get invoices or other billing emails __Note:__ Applies to annual plans only */
	emails?: Array<string> | null;
	/** Balance warning threshold, in USD. The owner gets an email when the Crowdin Credits balance drops to this amount. `null` when the notification is off */
	balanceThreshold?: number | null;
	/** Daily Content Delivery spending warning threshold, in USD. The owner gets an email, at most once a day, when the Content Delivery spending of the day reaches this amount. `null` when the notification is off */
	dailyCdnSpendingThreshold?: number | null;
};

export type CrowdinBillingSettingsResource = CrowdinResource & {
	data?: CrowdinBillingSettings | null;
};

export type CrowdinBillingSubscription = CrowdinBillingSubscriptionBase & {
	/** Payment method the subscription is billed through. One of: * `fastSpring` — FastSpring * `payPro` — PayPro * `github` — GitHub, including the GitHub Education offers * `awsMarketplace` — AWS Marketplace * `customOrder` — a custom order paid by invoice * `free` — the subscription is granted free… */
	paymentMethod?: string | null;
	/** Billing cycle of the plan. One of: `monthly`, `annual` */
	billingCycle?: string | null;
	/** Crowdin Credits balance, in USD. Crowdin Credits pay for machine translation, AI, and vendor services. The spending is in [Get Crowdin Credits Usage](#operation/api.billing.credits.usage.get) */
	creditBalance?: number | null;
	/** Quotas of the current plan with their usage, keyed by quota type. Only the quotas that apply to the plan are present */
	quotas?: {
		/** Hosted source words, counted once for each target language. Present when the plan is limited by words */
		words?: CrowdinBillingQuota | null;
		/** Hosted source strings. Present when the plan is limited by strings instead of words */
		strings?: CrowdinBillingQuota | null;
		/** Paid seats. With granular limits — managers only, otherwise everyone with a paid role: managers, developers, and language coordinators */
		managers?:
			| (CrowdinBillingQuota & {
					/** Pending invitations to a paid role. They are counted in `used`, since an invitation takes a seat once it is sent. Present when the plan has no granular limits */
					pending?: number | null;
			  })
			| null;
		/** Developers and translation requestors. Present when the plan has granular limits, unless the plan has no seats for them and nobody holds the role */
		developers?: CrowdinBillingQuota | null;
		/** Language coordinators. Present when the plan has granular limits, unless the plan has no seats for them and nobody holds the role */
		languageCoordinators?: CrowdinBillingQuota | null;
		/** Private projects. Present on current plans */
		privateProjects?: CrowdinBillingQuota | null;
		/** Projects of any visibility. Present on legacy plans */
		projects?: CrowdinBillingQuota | null;
		/** Versions (branches) in a project. `limit` applies to each project separately, and `used` is the highest number of versions in one project. Present on legacy plans that include versions */
		versions?: CrowdinBillingQuota | null;
	} | null;
};

export type CrowdinBillingSubscriptionBase = {
	/** Key of the current plan */
	planKey?: string | null;
	/** Name of the current plan */
	planName?: string | null;
	/** Lifecycle state of the subscription. One of: * `active` — the subscription is in effect: paid, granted free of charge, or billed by a custom order * `notActive` — no subscription is bought: the plan is a trial or a free plan and nothing renews automatically * `suspended` — the subscription is… */
	status?: string | null;
	/** Currency the subscription is charged in, ISO 4217 code */
	currency?: string | null;
	/** If `true`, the last charge failed and the payment details need to be updated */
	hasPaymentProblem?: boolean | null;
	/** Date the current subscription period ends, in ISO 8601 format. An `active` subscription renews on this date. `null` when the subscription has no end date */
	expiresAt?: string | null;
	/** Date of the next deduction from the prepaid balance for an annual prepaid plan, or of the next charge for a subscription billed through AWS Marketplace, in ISO 8601 format. `null` for other subscriptions */
	nextChargeAt?: string | null;
};

export type CrowdinBillingSubscriptionResource = CrowdinResource & {
	data?: CrowdinBillingSubscription | null;
};

/** Grouping of `periods`. One of: `day` — the period spans less than two full months, `month` — otherwise */
export type CrowdinBillingUsageGroupBy = string;

export type CrowdinBranch = {
	id?: number | null;
	projectId?: number | null;
	name?: string | null;
	title?: string | null;
	createdAt?: string | null;
	updatedAt?: string | null;
};

export type CrowdinBundle = {
	webUrl?: string | null;
	id?: number | null;
	name?: string | null;
	format?: string | null;
	sourcePatterns?: Array<string> | null;
	ignorePatterns?: Array<string> | null;
	exportPattern?: string | null;
	isMultilingual?: boolean | null;
	includeProjectSourceLanguage?: boolean | null;
	includeInContextPseudoLanguage?: boolean | null;
	sourceLanguageExportPattern?: string | null;
	labelMatchRule?: string | null;
	excludeLabelMatchRule?: string | null;
	labelIds?: Array<number> | null;
	excludeLabelIds?: Array<number> | null;
	languageIds?: Array<string> | null;
	createdAt?: string | null;
	updatedAt?: string | null;
};

/** Bundle Collection Resource */
export type CrowdinBundleCollectionResource = CrowdinCollectionResource &
	CrowdinCollectionResource & {
		data?: Array<CrowdinBundleResource> | null;
		pagination?: CrowdinPagination | null;
	};

export type CrowdinBundleExport = {
	identifier?: string | null;
	status?: string | null;
	/** in percentages */
	progress?: number | null;
	attributes?: {
		bundleId?: number | null;
		targetLanguageIds?: Array<string> | null;
		skipUntranslatedStrings?: boolean | null;
		skipUntranslatedFiles?: boolean | null;
		exportApprovedOnly?: boolean | null;
	} | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	startedAt?: string | null;
	finishedAt?: string | null;
	eta?: string | null;
};

/** Bundle Resource */
export type CrowdinBundleResource = CrowdinResource & {
	data?: CrowdinBundle | null;
};

export type CrowdinChatModule = CrowdinModule & {
	identifier?: string | null;
	scopes?: Record<string, CrowdinJsonValue> | null;
	iframe?: Record<string, CrowdinJsonValue> | null;
	logo?: string | null;
};

export type CrowdinChromeFileFormatSettingsResponse = {
	/** Defines whether to split long texts into smaller text segments. Important! This option disables the possibility to upload existing translations for Chrome files when enabled. */
	contentSegmentation?: boolean | null;
	/** Specifies whether custom segmentation rules are used. */
	customSegmentation?: boolean | null;
	/** File format export pattern. Defines file name and path in resulting translations bundle Note: Can't contain `: * ? " < > |` symbols */
	exportPattern?: string | null;
};

/** Base schema of resource container. Container is a wrapper object that contains payload in required `data` property and provides space for adding any other metadata. */
export type CrowdinCollectionResource = CrowdinResource;

export type CrowdinConcept = {
	/** Link to the concept in the web interface */
	webUrl?: string | null;
	id?: number | null;
	userId?: number | null;
	glossaryId?: number | null;
	subject?: string | null;
	definition?: string | null;
	translatable?: boolean | null;
	note?: string | null;
	/** Base URL */
	url?: string | null;
	/** Figure URL */
	figure?: string | null;
	languagesDetails?: Array<CrowdinConceptLanguagesDetails> | null;
	/** UTC timezone */
	createdAt?: string | null;
	/** UTC timezone */
	updatedAt?: string | null;
};

export type CrowdinConceptConcordance = {
	id?: number | null;
	subject?: string | null;
	definition?: string | null;
	translatable?: boolean | null;
	note?: string | null;
	url?: string | null;
	figure?: string | null;
};

export type CrowdinConceptLanguagesDetails = {
	languageId?: string | null;
	userId?: number | null;
	definition?: string | null;
	note?: string | null;
	createdAt?: string | null;
	updatedAt?: string | null;
};

export type CrowdinContextMenuModule = CrowdinModule & {
	identifier?: string | null;
	name?: string | null;
	mode?: string | null;
	baseUrl?: string | null;
	options?: Record<string, CrowdinJsonValue> | null;
	signaturePatterns?: Record<string, CrowdinJsonValue> | null;
	description?: string | null;
};

export type CrowdinCrowdinAccountManager = {
	/** Link to the manager in the web interface */
	webUrl?: string | null;
	/** ID of the manager. The same as `user.id` */
	id?: number | null;
	/** The person who manages your account, or who was invited to */
	user?: {
		/** User ID */
		id?: number | null;
		/** User username. For an invited person without a Crowdin account, a masked email */
		username?: string | null;
		/** User full name. The username when the user has not set one */
		fullName?: string | null;
		/** User avatar URL */
		avatarUrl?: string | null;
	} | null;
	/** `active` when the manager already has access, `pending` when the invitation is not accepted yet */
	status?: string | null;
	/** If `true`, the manager is the agent of a Crowdin app installed in your account */
	isApplicationAgent?: boolean | null;
	/** IDs of your projects, and projects you manage, that the manager has access to. For `pending`, the offered access */
	projectIds?: Array<number> | null;
	/** IDs of the TMs the manager has access to, including the default TMs of `projectIds` */
	tmIds?: Array<number> | null;
	/** Subset of `tmIds` that are default TMs of `projectIds`. They follow the projects and can't be removed on their own */
	projectDefaultTmIds?: Array<number> | null;
	/** IDs of the glossaries the manager has access to, including the default glossaries of `projectIds` */
	glossaryIds?: Array<number> | null;
	/** Subset of `glossaryIds` that are default glossaries of `projectIds`. They follow the projects and can't be removed on their own */
	projectDefaultGlossaryIds?: Array<number> | null;
	/** IDs of the style guides the manager has access to */
	styleGuideIds?: Array<number> | null;
	/** Date the manager was added or invited, in ISO 8601 format. `null` for records created before this date was stored */
	createdAt?: string | null;
};

/** Manager Collection Resource */
export type CrowdinCrowdinAccountManagerCollectionResource =
	CrowdinCollectionResource &
		CrowdinCollectionResource & {
			data?: Array<CrowdinCrowdinAccountManagerResource> | null;
			pagination?: CrowdinPagination | null;
		};

/** Manager Resource */
export type CrowdinCrowdinAccountManagerResource = CrowdinResource & {
	data?: CrowdinCrowdinAccountManager | null;
};

export type CrowdinCrowdinAiPrompt = CrowdinAiPrompt & {
	/** AI prompt configuration */
	config?:
		| (
				| CrowdinAiPromptConfigCrowdinAdvancedMode
				| CrowdinAiPromptConfigExternalMode
				| CrowdinAiPromptConfigBasicModePreTranslate
				| CrowdinAiPromptConfigBasicModeQaCheck
				| CrowdinAiPromptConfigBasicModeAdvisorContextReview
		  )
		| null;
};

/** AI Prompt Collection Resource */
export type CrowdinCrowdinAiPromptCollectionResource =
	CrowdinCollectionResource & {
		data?: Array<CrowdinCrowdinAiPromptResource> | null;
		pagination?: CrowdinPagination | null;
	};

/** AI Prompt Resource */
export type CrowdinCrowdinAiPromptResource = CrowdinResource & {
	data?: CrowdinCrowdinAiPrompt | null;
};

export type CrowdinCrowdinAiProvider = CrowdinAiProvider & {
	config?: CrowdinAiProviderCrowdinConfiguration | null;
};

/** AI Provider Collection Resource */
export type CrowdinCrowdinAiProviderCollectionResource =
	CrowdinCollectionResource & {
		data?: Array<CrowdinCrowdinAiProviderResource> | null;
		pagination?: CrowdinPagination | null;
	};

/** AI Provider Resource */
export type CrowdinCrowdinAiProviderResource = CrowdinResource & {
	data?: CrowdinCrowdinAiProvider | null;
};

export type CrowdinCrowdinAiSettings = CrowdinAiSettings;

/** AI Settings Resource */
export type CrowdinCrowdinAiSettingsResource = CrowdinResource & {
	data?: CrowdinCrowdinAiSettings | null;
};

export type CrowdinCrowdinAuthenticateUser = {
	/** User Identifier */
	id?: number | null;
	username?: string | null;
	email?: string | null;
	emailVerified?: boolean | null;
	/** First Name */
	fullName?: string | null;
	/** User Avatar */
	avatarUrl?: string | null;
	createdAt?: string | null;
	lastSeen?: string | null;
	twoFactor?: string | null;
	timezone?: string | null;
};

/** User Resource */
export type CrowdinCrowdinAuthenticateUserResource = CrowdinResource & {
	data?: CrowdinCrowdinAuthenticateUser | null;
};

/** A list of matched branches across projects. */
export type CrowdinCrowdinBranchSearchCollectionResource =
	CrowdinCollectionResource & {
		data?: Array<
			CrowdinFileBasedBranchResource | CrowdinStringBasedBranchResource
		> | null;
		pagination?: CrowdinPagination | null;
	} & CrowdinCollectionResource;

export type CrowdinCrowdinBuildAttributesResponseModel = {
	branchId?: number | null;
	directoryId?: number | null;
	targetLanguageIds?: Array<string> | null;
	skipUntranslatedStrings?: boolean | null;
	skipUntranslatedFiles?: boolean | null;
	exportApprovedOnly?: boolean | null;
};

/** Bundle Export Resource */
export type CrowdinCrowdinBundleExportResource = CrowdinResource & {
	data?: CrowdinBundleExport | null;
};

/** Concept Collection Resource */
export type CrowdinCrowdinConceptCollectionResource =
	CrowdinCollectionResource &
		CrowdinCollectionResource & {
			data?: Array<CrowdinCrowdinConceptResource> | null;
			pagination?: CrowdinPagination | null;
		};

/** Concept Resource */
export type CrowdinCrowdinConceptResource = CrowdinResource & {
	data?: CrowdinConcept | null;
};

export type CrowdinCrowdinDirectoryBuildAttributesResponseModel = {
	directoryId?: number | null;
	targetLanguageIds?: Array<string> | null;
	skipUntranslatedStrings?: boolean | null;
	skipUntranslatedFiles?: boolean | null;
	exportApprovedOnly?: boolean | null;
	preserveFolderHierarchy?: boolean | null;
};

export type CrowdinCrowdinDirectoryBuildResponse =
	CrowdinAbstractDirectoryBuildResponseModel & {
		attributes?: CrowdinCrowdinDirectoryBuildAttributesResponseModel | null;
	} & CrowdinAbstractDirectoryBuildResponseModel;

/** Project Collection Resource */
export type CrowdinCrowdinFileBasedProjectCollectionResource =
	CrowdinCollectionResource &
		CrowdinCollectionResource & {
			data?: Array<
				| CrowdinCrowdinFileBasedProjectResource
				| CrowdinCrowdinProjectInfoResource
			> | null;
			pagination?: CrowdinPagination | null;
		};

/** Project Resource */
export type CrowdinCrowdinFileBasedProjectResource = CrowdinResource & {
	data?: CrowdinProjectSettingsResponse | null;
};

/** String Collection Resource */
export type CrowdinCrowdinFileBasedStringCollectionResource =
	CrowdinCollectionResource & {
		data?: Array<CrowdinCrowdinFileBasedStringResource> | null;
		pagination?: CrowdinPagination | null;
	} & CrowdinCollectionResource;

/** String Resource */
export type CrowdinCrowdinFileBasedStringResource = CrowdinResource & {
	data?: CrowdinFileBasedString | null;
};

/** String Collection Resource */
export type CrowdinCrowdinFileBasedStringUpdatedCollectionResource =
	CrowdinCollectionResource & {
		data?: Array<CrowdinCrowdinFileBasedStringResource> | null;
	};

/** Task Collection Resource */
export type CrowdinCrowdinFileBasedTaskCollectionResource =
	CrowdinCollectionResource &
		CrowdinCollectionResource & {
			data?: Array<CrowdinCrowdinFileBasedTaskResource> | null;
			pagination?: CrowdinPagination | null;
		};

/** Task Resource */
export type CrowdinCrowdinFileBasedTaskResource = CrowdinResource & {
	data?: CrowdinCrowdinTask | null;
};

/** File Collection Resource */
export type CrowdinCrowdinFileCollectionResource = CrowdinCollectionResource &
	CrowdinCollectionResource & {
		data?: Array<CrowdinCrowdinFileResource> | null;
		pagination?: CrowdinPagination | null;
	};

/** File Info Collection Resource */
export type CrowdinCrowdinFileInfoCollectionResource =
	CrowdinCollectionResource &
		CrowdinCollectionResource & {
			data?: Array<CrowdinCrowdinFileInfoResource> | null;
			pagination?: CrowdinPagination | null;
		};

/** File Info Resource */
export type CrowdinCrowdinFileInfoResource = CrowdinResource & {
	data?: CrowdinFileInfo | null;
};

/** File Resource */
export type CrowdinCrowdinFileResource = CrowdinResource & {
	data?: CrowdinFile | null;
};

/** Glossary Collection Resource */
export type CrowdinCrowdinGlossaryCollectionResource =
	CrowdinCollectionResource &
		CrowdinCollectionResource & {
			data?: Array<CrowdinCrowdinGlossaryResource> | null;
			pagination?: CrowdinPagination | null;
		};

/** Glossary Resource */
export type CrowdinCrowdinGlossaryResource = CrowdinResource & {
	data?: CrowdinGlossary | null;
};

export type CrowdinCrowdinMt = {
	id?: number | null;
	name?: string | null;
	type?: string | null;
	credentials?: {
		crowdin_nmt?: number | null;
		crowdin_nmt_multi_translations?: number | null;
	} | null;
	supportedLanguageIds?: Array<string> | null;
	supportedLanguagePairs?: { [key: string]: Array<string> } | null;
};

/** MT Collection Resource */
export type CrowdinCrowdinMtCollectionResource = CrowdinCollectionResource &
	CrowdinCollectionResource & {
		data?: Array<CrowdinCrowdinMtResource> | null;
		pagination?: CrowdinPagination | null;
	};

/** Mt Resource */
export type CrowdinCrowdinMtResource = CrowdinResource & {
	data?: CrowdinCrowdinMt | null;
};

export type CrowdinCrowdinOrganizationWebhook = {
	/** Link to the webhook in the web interface */
	webUrl?: string | null;
	id?: number | null;
	name?: string | null;
	url?: string | null;
	events?: Array<string> | null;
	headers?: Array<string> | null;
	/** Read more about [Events payload examples](https://developer.crowdin.com/webhooks). Additionally, you can check out Events payloads while creating webhooks via UI in your Crowdin project > Tools tab > Webhooks section > click Add webhook. */
	payload?: {
		[key: string]: Record<string, CrowdinJsonValue> | Array<CrowdinJsonValue>;
	} | null;
	isActive?: boolean | null;
	batchingEnabled?: boolean | null;
	requestType?: string | null;
	contentType?: string | null;
	createdAt?: string | null;
	updatedAt?: string | null;
};

/** Webhook Collection Resource */
export type CrowdinCrowdinOrganizationWebhookCollectionResource =
	CrowdinCollectionResource &
		CrowdinCollectionResource & {
			data?: Array<CrowdinCrowdinOrganizationWebhookResource> | null;
			pagination?: CrowdinPagination | null;
		};

/** Webhook Resource */
export type CrowdinCrowdinOrganizationWebhookResource = CrowdinResource & {
	data?: CrowdinCrowdinOrganizationWebhook | null;
};

export type CrowdinCrowdinPreTranslateAttributes = {
	languageIds?: Array<string> | null;
	fileIds?: Array<number> | null;
	directoryIds?: Array<number> | null;
	branchIds?: Array<number> | null;
	/** ID of the task the auto-translation was applied to. Present only when the auto-translation was requested by `taskId` */
	taskId?: number | null;
	method?: string | null;
	autoApproveOption?: string | null;
	duplicateTranslations?: boolean | null;
	skipApprovedTranslations?: boolean | null;
	/** **Deprecated.** Reflects the legacy value sent in the request (defaults to `true` when not provided). New integrations should rely on `scope` instead. */
	translateUntranslatedOnly?: boolean | null;
	scope?: string | null;
	translationModifiedBefore?: string | null;
	translationModifiedAfter?: string | null;
	replaceTranslationsOption?: string | null;
	resetApprovalStatus?: boolean | null;
	translateWithPerfectMatchOnly?: boolean | null;
	priority?: string | null;
	notifyOnCompletion?: boolean | null;
};

export type CrowdinCrowdinPreTranslation = {
	identifier?: string | null;
	status?: string | null;
	/** in percentages */
	progress?: number | null;
	attributes?: CrowdinCrowdinPreTranslateAttributes | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	startedAt?: string | null;
	finishedAt?: string | null;
	/** Link to the pre-translation report in the web interface */
	webUrl?: string | null;
};

/** Auto-Translation Collection Resource */
export type CrowdinCrowdinPreTranslationCollectionResource =
	CrowdinCollectionResource & {
		data?: Array<CrowdinCrowdinPreTranslation> | null;
		pagination?: CrowdinPagination | null;
	};

/** Auto-Translation Resource */
export type CrowdinCrowdinPreTranslationResource = CrowdinResource & {
	data?: CrowdinCrowdinPreTranslation | null;
};

/** Auto-Translation Updated Collection Resource */
export type CrowdinCrowdinPreTranslationUpdatedCollectionResource = {
	data?: Array<CrowdinCrowdinPreTranslationResource> | null;
};

export type CrowdinCrowdinProjectAiSettings = {
	preTranslationAiPromptId?: number | null;
	editorSuggestionAiPromptId?: number | null;
	qaCheckActionAiPromptId?: number | null;
	contextReviewAiPromptId?: number | null;
};

/** Project AI Settings Resource */
export type CrowdinCrowdinProjectAiSettingsResource = CrowdinResource & {
	data?: CrowdinCrowdinProjectAiSettings | null;
};

export type CrowdinCrowdinProjectBuildResponse =
	CrowdinAbstractProjectBuildResponse & {
		attributes?:
			| (
					| CrowdinCrowdinBuildAttributesResponseModel
					| CrowdinCrowdinPseudoBuildAttributesResponseModel
			  )
			| null;
	} & CrowdinAbstractProjectBuildResponse;

/** Project Resource */
export type CrowdinCrowdinProjectInfoResource = CrowdinResource & {
	data?: CrowdinProjectResponse | null;
};

export type CrowdinCrowdinPseudoBuildAttributesResponseModel = {
	pseudo?: boolean | null;
	prefix?: string | null;
	suffix?: string | null;
	lengthTransformation?: number | null;
	charTransformation?: string | null;
};

export type CrowdinCrowdinRolePermission = {
	/** Role name. `translator`, `proofreader` or `language_coordinator` __Note:__ In projects with a custom workflow, proofreaders are always assigned to the last proofreading step. */
	name?: string | null;
	/** Role permission configuration */
	permissions?: {
		/** `true` or `false`. `true` means that user will have access to all languages */
		allLanguages?: boolean | null;
		/** needed if `allLanguages` equal `false` */
		languagesAccess?: {
			/** Language Identifier. Get via [Project Target Languages](#operation/api.projects.get) */
			it?: {
				/** Must be set to `true` */
				allContent?: boolean | null;
			} | null;
			/** Language Identifier. Get via [Project Target Languages](#operation/api.projects.get) */
			uk?: {
				/** Must be set to `true` */
				allContent?: boolean | null;
			} | null;
		} | null;
	} | null;
};

export type CrowdinCrowdinSearchTranslation = CrowdinStringTranslation &
	CrowdinStringTranslation & {
		/** Project Identifier */
		projectId?: number | null;
		/** Source String Identifier */
		stringId?: number | null;
		/** Target Language Identifier */
		languageId?: string | null;
	};

export type CrowdinCrowdinStringBasedProjectSettingsResponse =
	CrowdinProjectResponse &
		CrowdinProjectResponse & {
			translateDuplicates?: number | null;
			tagsDetection?: number | null;
			glossaryAccess?: boolean | null;
			glossaryAccessOption?: string | null;
			isMtAllowed?: boolean | null;
			taskBasedAccessControl?: boolean | null;
			hiddenStringsProofreadersAccess?: boolean | null;
			autoSubstitution?: boolean | null;
			exportTranslatedOnly?: boolean | null;
			skipUntranslatedStrings?: boolean | null;
			exportApprovedOnly?: boolean | null;
			autoTranslateDialects?: boolean | null;
			useGlobalTm?: boolean | null;
			showTmSuggestionsDialects?: boolean | null;
			tmApprovedSuggestionsOnly?: boolean | null;
			isSuspended?: boolean | null;
			qaCheckIsActive?: boolean | null;
			qaCheckCategories?: CrowdinQaCheckCategories | null;
			qaChecksIgnorableCategories?: CrowdinQaChecksIgnorableCategories | null;
			languageMapping?: {
				uk?: CrowdinLanguageMappingUk | null;
			} | null;
			notificationSettings?: {
				/** Notify translators about new strings */
				translatorNewStrings?: boolean | null;
				/** Notify project managers about new strings */
				managerNewStrings?: boolean | null;
				/** Notify project managers about language translation/validation completion */
				managerLanguageCompleted?: boolean | null;
			} | null;
			defaultTmId?: number | null;
			defaultGlossaryId?: number | null;
			assignedTms?: {
				'1'?: CrowdinAssignedTm | null;
			} | null;
			assignedGlossaries?: Array<number> | null;
			assignedStyleGuides?: Array<number> | null;
			tmPenalties?: {
				autoSubstitution?: number | null;
				tmPriority?: {
					priority?: number | null;
					penalty?: number | null;
				} | null;
				multipleTranslations?: number | null;
				timeSinceLastUsage?: {
					months?: number | null;
					penalty?: number | null;
				} | null;
				timeSinceLastModified?: {
					months?: number | null;
					penalty?: number | null;
				} | null;
			} | null;
			normalizePlaceholder?: boolean | null;
			tmPreTranslate?: CrowdinTmPreTranslateProjectSettings | null;
			mtPreTranslate?: CrowdinMtPreTranslateProjectSettings | null;
			aiPreTranslate?: CrowdinAiPreTranslateProjectSettings | null;
			preTranslationAiPromptId?: number | null;
			editorSuggestionAiPromptId?: number | null;
			qaCheckActionAiPromptId?: number | null;
			contextReviewAiPromptId?: number | null;
			inContext?: boolean | null;
			inContextProcessHiddenStrings?: boolean | null;
			inContextPseudoLanguageId?: string | null;
			inContextPseudoLanguage?: CrowdinLanguageUk | null;
		};

/** String Resource */
export type CrowdinCrowdinStringBasedStringResource = CrowdinResource & {
	data?: CrowdinStringBasedString | null;
};

/** A list of matched source strings across projects. */
export type CrowdinCrowdinStringSearchCollectionResource =
	CrowdinCollectionResource & {
		data?: Array<
			| CrowdinCrowdinFileBasedStringResource
			| CrowdinCrowdinStringBasedStringResource
		> | null;
		pagination?: CrowdinPagination | null;
	} & CrowdinCollectionResource;

/** Style Guide Collection Resource */
export type CrowdinCrowdinStyleGuideCollectionResource =
	CrowdinCollectionResource &
		CrowdinCollectionResource & {
			data?: Array<CrowdinCrowdinStyleGuideResource> | null;
			pagination?: CrowdinPagination | null;
		};

/** Style Guide Resource */
export type CrowdinCrowdinStyleGuideResource = CrowdinResource & {
	data?: CrowdinStyleGuide | null;
};

export type CrowdinCrowdinTask = CrowdinTask &
	CrowdinTask & {
		vendor?: string | null;
		filesCount?: number | null;
		fileIds?: Array<number> | null;
	};

/** Task Collection Resource */
export type CrowdinCrowdinTaskCollectionResource = CrowdinCollectionResource &
	CrowdinCollectionResource & {
		data?: Array<CrowdinCrowdinFileBasedTaskResource> | null;
		pagination?: CrowdinPagination | null;
	};

/** Term Collection Resource */
export type CrowdinCrowdinTermCollectionResource = CrowdinCollectionResource &
	CrowdinCollectionResource & {
		data?: Array<CrowdinCrowdinTermResource> | null;
		pagination?: CrowdinPagination | null;
	};

/** Term Resource */
export type CrowdinCrowdinTermResource = CrowdinResource & {
	data?: CrowdinTerm | null;
};

/** Tm Collection Resource */
export type CrowdinCrowdinTmCollectionResource = CrowdinCollectionResource &
	CrowdinCollectionResource & {
		data?: Array<CrowdinCrowdinTmResource> | null;
		pagination?: CrowdinPagination | null;
	};

/** Tm Resource */
export type CrowdinCrowdinTmResource = CrowdinResource & {
	data?: CrowdinTm | null;
};

/** Translation Resource */
export type CrowdinCrowdinTranslationDirectoryBuildResource =
	CrowdinResource & {
		data?: CrowdinCrowdinDirectoryBuildResponse | null;
	};

/** Project Collection Resource */
export type CrowdinCrowdinTranslationProjectBuildCollectionResource =
	CrowdinCollectionResource &
		CrowdinCollectionResource & {
			data?: Array<CrowdinCrowdinTranslationProjectBuildResource> | null;
			pagination?: CrowdinPagination | null;
		};

/** Translation Resource */
export type CrowdinCrowdinTranslationProjectBuildResource = CrowdinResource & {
	data?: CrowdinCrowdinProjectBuildResponse | null;
};

/** A list of matched translations across projects. */
export type CrowdinCrowdinTranslationSearchCollectionResource =
	CrowdinCollectionResource & {
		data?: Array<CrowdinCrowdinTranslationSearchResource> | null;
		pagination?: CrowdinPagination | null;
	};

/** Translation Search Resource */
export type CrowdinCrowdinTranslationSearchResource = CrowdinResource & {
	data?: CrowdinCrowdinSearchTranslation | null;
};

export type CrowdinCrowdinUser = {
	/** Member Identifier */
	id?: number | null;
	username?: string | null;
	/** First Name */
	fullName?: string | null;
	/** Use field `roles` instead */
	role?: string | null;
	permissions?: {
		uk?: string | null;
		it?: string | null;
		en?: string | null;
	} | null;
	/** Array of objects */
	roles?: Array<CrowdinCrowdinRolePermission> | null;
	/** Member Avatar */
	avatarUrl?: string | null;
	joinedAt?: string | null;
	timezone?: string | null;
	/** Link to the project member in the web interface */
	webUrl?: string | null;
};

export type CrowdinCrowdinUserFileBasedTask = CrowdinUserTask &
	CrowdinUserTask & {
		vendor?: string | null;
		filesCount?: number | null;
		fileIds?: Array<number> | null;
	};

/** User Task Resource */
export type CrowdinCrowdinUserFileBasedTaskResource = CrowdinResource & {
	data?: CrowdinCrowdinUserFileBasedTask | null;
};

/** User Resource */
export type CrowdinCrowdinUserResource = CrowdinResource & {
	data?: CrowdinCrowdinUser | null;
};

/** Task Collection Resource */
export type CrowdinCrowdinUserTaskCollectionResource =
	CrowdinCollectionResource &
		CrowdinCollectionResource & {
			data?: Array<CrowdinCrowdinUserFileBasedTaskResource> | null;
			pagination?: CrowdinPagination | null;
		};

export type CrowdinCrowdinWebhook = {
	id?: number | null;
	projectId?: number | null;
	name?: string | null;
	url?: string | null;
	events?: Array<string> | null;
	headers?: Array<string> | null;
	/** Read more about [Events payload examples](https://developer.crowdin.com/webhooks). Additionally, you can check out Events payloads while creating webhooks via UI in your Crowdin project > Tools tab > Webhooks section > click Add webhook. */
	payload?: {
		[key: string]: Record<string, CrowdinJsonValue> | Array<CrowdinJsonValue>;
	} | null;
	isActive?: boolean | null;
	batchingEnabled?: boolean | null;
	requestType?: string | null;
	contentType?: string | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	/** Link to the webhook in the web interface */
	webUrl?: string | null;
};

/** Webhook Collection Resource */
export type CrowdinCrowdinWebhookCollectionResource =
	CrowdinCollectionResource &
		CrowdinCollectionResource & {
			data?: Array<CrowdinCrowdinWebhookResource> | null;
			pagination?: CrowdinPagination | null;
		};

/** Webhook Resource */
export type CrowdinCrowdinWebhookResource = CrowdinResource & {
	data?: CrowdinCrowdinWebhook | null;
};

/** Class CrowdsourcePanelModuleResponseModel */
export type CrowdinCrowdsourcePanelModule = CrowdinModule & {
	identifier?: string | null;
	scopes?: Record<string, CrowdinJsonValue> | null;
	iframe?: Record<string, CrowdinJsonValue> | null;
};

export type CrowdinCsvFileFormatSettingsResponse = {
	/** Defines whether to split long texts into smaller text segments. Important! This option disables the possibility to upload existing translations for CSV files when enabled. */
	contentSegmentation?: boolean | null;
	/** Specifies whether custom segmentation rules are used. */
	customSegmentation?: boolean | null;
	/** File format export pattern. Defines file name and path in resulting translations bundle Note: Can't contain `: * ? " < > |` symbols */
	exportPattern?: string | null;
};

export type CrowdinCustomFileFormatModule = CrowdinModule & {
	identifier?: string | null;
	name?: string | null;
	logoUrl?: string | null;
	signaturePatterns?: Record<string, CrowdinJsonValue> | null;
	fileType?: string | null;
	multilingual?: boolean | null;
};

export type CrowdinCustomMtModuleResponseModel = CrowdinModule & {
	identifier?: string | null;
	key?: string | null;
	name?: string | null;
	type?: string | null;
	data?: Record<string, CrowdinJsonValue> | null;
	authenticationType?: string | null;
};

export type CrowdinCustomSegmentationImportOptionsResponseModel = {
	customSegmentation?: boolean | null;
};

export type CrowdinDictionary = {
	languageId?: string | null;
	words?: Array<string> | null;
};

/** Dictionary Collection Resource */
export type CrowdinDictionaryCollectionResource = CrowdinCollectionResource &
	CrowdinCollectionResource & {
		data?: Array<CrowdinDictionaryResource> | null;
		pagination?: CrowdinPagination | null;
	};

/** Dictionary Resource */
export type CrowdinDictionaryResource = CrowdinResource & {
	data?: CrowdinDictionary | null;
};

/** Class DirectoryResponseModel */
export type CrowdinDirectory = {
	id?: number | null;
	projectId?: number | null;
	branchId?: number | null;
	/** Parent directory id */
	directoryId?: number | null;
	name?: string | null;
	/** Title for translators */
	title?: string | null;
	exportPattern?: string | null;
	path?: string | null;
	priority?: string | null;
	createdAt?: string | null;
	updatedAt?: string | null;
};

/** Directory Collection Resource */
export type CrowdinDirectoryCollectionResource = CrowdinCollectionResource &
	CrowdinCollectionResource & {
		data?: Array<CrowdinDirectoryResource> | null;
		pagination?: CrowdinPagination | null;
	};

/** Directory Resource */
export type CrowdinDirectoryResource = CrowdinResource & {
	data?: CrowdinDirectory | null;
};

export type CrowdinDiscussion = {
	/** ID of the discussion */
	id?: number | null;
	/** ID of the project the discussion belongs to */
	projectId?: number | null;
	/** Discussion title */
	title?: string | null;
	/** Discussion status. One of: `open`, `closed` */
	status?: string | null;
	/** ID of the target language the discussion is about. `null` when the discussion is about all languages */
	languageId?: string | null;
	/** ID of the user who started the discussion */
	userId?: number | null;
	/** Author of the discussion. A deleted account keeps its `id`, and its `username` and `fullName` are `REMOVED_USER`. All fields are `null` only when the user record no longer exists */
	user?: CrowdinDiscussionUser | null;
	/** Number of replies in the discussion, `system` replies included. The description is not counted */
	repliesCount?: number | null;
	/** If `true`, the authenticated user muted the discussion and is not notified about new replies in it */
	isMuted?: boolean | null;
	/** Date the discussion was started, in ISO 8601 format */
	createdAt?: string | null;
	/** Date of the latest reply, reply edit, title or status change, in ISO 8601 format */
	updatedAt?: string | null;
};

export type CrowdinDiscussionCollectionResource = CrowdinCollectionResource &
	CrowdinCollectionResource & {
		data?: Array<CrowdinDiscussionResource> | null;
		pagination?: CrowdinPagination | null;
	};

export type CrowdinDiscussionReply = {
	/** ID of the reply */
	id?: number | null;
	/** ID of the discussion the reply belongs to */
	discussionId?: number | null;
	/** Reply type. One of: `description` for the description of the discussion, always its first reply; `reply` for a regular reply; `system` for the note posted when the discussion is closed or reopened */
	type?: string | null;
	/** Reply text in Markdown. For `system` replies, the status the discussion was moved to: `open` or `closed` */
	text?: string | null;
	/** ID of the user who posted the reply */
	userId?: number | null;
	/** Author of the reply. A deleted account keeps its `id`, and its `username` and `fullName` are `REMOVED_USER`. All fields are `null` only when the user record no longer exists */
	user?: CrowdinDiscussionUser | null;
	/** Date the reply was posted, in ISO 8601 format */
	createdAt?: string | null;
	/** Date the reply was last edited, in ISO 8601 format. Equals `createdAt` when the reply was never edited */
	updatedAt?: string | null;
};

export type CrowdinDiscussionReplyCollectionResource =
	CrowdinCollectionResource &
		CrowdinCollectionResource & {
			data?: Array<CrowdinDiscussionReplyResource> | null;
			pagination?: CrowdinPagination | null;
		};

export type CrowdinDiscussionReplyResource = CrowdinResource & {
	data?: CrowdinDiscussionReply | null;
};

export type CrowdinDiscussionResource = CrowdinResource & {
	data?: CrowdinDiscussion | null;
};

/** Author of a discussion or reply */
export type CrowdinDiscussionUser = {
	/** ID of the user */
	id?: number | null;
	/** Username of the user */
	username?: string | null;
	/** Full name of the user, or the username when the full name is not set */
	fullName?: string | null;
	/** URL of the user avatar */
	avatarUrl?: string | null;
};

/** Class DistributionReleaseResponseModel */
export type CrowdinDistributionRelease = {
	status?: string | null;
	progress?: number | null;
	currentLanguageId?: string | null;
	/** in UTC */
	date?: string | null;
	/** Only present when status is "failed" */
	error?: {
		message?: string | null;
	} | null;
};

export type CrowdinDitaFileFormatSettingsResponse = {
	/** Defines whether to split long texts into smaller text segments. Important! This option disables the possibility to upload existing translations for XML files when enabled. */
	contentSegmentation?: boolean | null;
	/** Specifies whether custom segmentation rules are used. */
	customSegmentation?: boolean | null;
	/** File format export pattern. Defines file name and path in resulting translations bundle Note: Can't contain `: * ? " < > |` symbols */
	exportPattern?: string | null;
};

export type CrowdinDocx15FileImportOptionsResponseModel =
	CrowdinDocxFileImportOptionsResponseModel & {
		/** When checked, exposes document properties such as title, subject, and creator for translation. */
		translateDocProperties?: boolean | null;
		/** When checked, exposes comments for translation. */
		translateComments?: boolean | null;
		/** When checked, formatting that differs only in whitespace no longer produces separate tags. __Note:__ Can be set only when `cleanTagsAggressively` is enabled */
		ignoreWhitespaceStyles?: boolean | null;
		/** When checked, a tab inside a text run is exposed as a character instead of a tag. */
		addTabAsCharacter?: boolean | null;
		/** When checked, a line break inside a text run is exposed as `lineSeparatorReplacement` instead of a tag. */
		addLineSeparatorAsCharacter?: boolean | null;
		/** Character that replaces a line break when `addLineSeparatorAsCharacter` is enabled. __Note:__ Must be exactly one character */
		lineSeparatorReplacement?: string | null;
		/** When checked, a non-breaking hyphen is exposed as a character instead of a tag. */
		replaceNoBreakHyphenTag?: boolean | null;
		/** When checked, soft hyphens are removed instead of being exposed as tags. */
		ignoreSoftHyphenTag?: boolean | null;
		/** Word complex field types whose text is exposed for translation. __Note:__ `HYPERLINK` is always extracted and can't be removed */
		complexFieldDefinitionsToExtract?: Array<string> | null;
		/** When checked, exposes headers and footers for translation. */
		translateWordHeadersFooters?: boolean | null;
		/** When checked, exposes the name of a shape or image for translation. */
		translateWordGraphicName?: boolean | null;
		/** When checked, exposes the alternative text of a shape or image for translation. */
		translateWordGraphicDescription?: boolean | null;
		/** When checked, excludes text whose font color falls between `wordFontColorsMinIgnoranceThreshold` and `wordFontColorsMaxIgnoranceThreshold` from translation. */
		ignoreWordFontColors?: boolean | null;
		/** Darkest font color ignored when `ignoreWordFontColors` is enabled, as six hexadecimal digits with an optional leading hash. Empty means black. Must not be lighter than `wordFontColorsMaxIgnoranceThreshold` in any color channel. */
		wordFontColorsMinIgnoranceThreshold?: string | null;
		/** Lightest font color ignored when `ignoreWordFontColors` is enabled, as six hexadecimal digits with an optional leading hash. Empty means white. */
		wordFontColorsMaxIgnoranceThreshold?: string | null;
		/** Paragraph style names singled out by `translateWordInExcludeStyleMode`, for example `Heading1`. */
		excludeWordStyles?: Array<string> | null;
		/** How `excludeWordStyles` is read. If `true`, the listed styles are excluded from translation; if `false`, only they are translated. */
		translateWordInExcludeStyleMode?: boolean | null;
		/** Word highlight colors singled out by `translateWordInExcludeHighlightMode`. One of: `black`, `blue`, `cyan`, `green`, `magenta`, `red`, `yellow`, `white`, `darkBlue`, `darkCyan`, `darkGreen`, `darkMagenta`, `darkRed`, `darkYellow`, `darkGray`, `lightGray`, `none`. */
		wordHighlightColors?: Array<string> | null;
		/** How `wordHighlightColors` is read. If `true`, text with the listed highlights is excluded from translation; if `false`, only it is translated. */
		translateWordInExcludeHighlightMode?: boolean | null;
		/** When checked, excludes text whose color is listed in `wordExcludedColors` from translation. */
		translateWordExcludeColors?: boolean | null;
		/** Text colors excluded from translation when `translateWordExcludeColors` is enabled, each six hexadecimal digits with an optional leading hash. */
		wordExcludedColors?: Array<string> | null;
		/** When checked, a cell whose text is shared with another cell is exposed once for translation. */
		translateExcelCellsCopied?: boolean | null;
		/** When checked, exposes worksheet names for translation. */
		translateExcelSheetNames?: boolean | null;
		/** Cell fill colors whose cells are excluded from translation, each the six-digit RGB with an optional leading hash, not the eight-digit ARGB stored in the file. */
		excelExcludedColors?: Array<string> | null;
		/** When checked, exposes text inside SmartArt and diagram data for translation. */
		translateExcelDiagramData?: boolean | null;
		/** When checked, exposes text inside drawings and shapes on a worksheet for translation. */
		translateExcelDrawings?: boolean | null;
	};

export type CrowdinDocxFileExportOptionsResponseModel = {
	exportPattern?: string | null;
	/** When checked, run properties in the exported document are minified against the style definitions instead of being kept verbatim. */
	allowWordStyleOptimization?: boolean | null;
	/** When checked, excludes colored text runs inside a spreadsheet cell from translation. __Note:__ Applied when the file is parsed, even though it is set through `exportOptions` */
	translateExcelExcludeColors?: boolean | null;
};

export type CrowdinDocxFileFormatSettingsResponse = {
	/** When checked, strips additional formatting tags related to text spacing. __Note:__ Works only for files with the following extensions: *.docx, *.dotx, *.docm, *.dotm, *.xlsx, *.xltx, *.xlsm, *.xltm, *.pptx, *.potx, *.ppsx, *.pptm, *.potm, *.ppsm */
	cleanTagsAggressively?: boolean | null;
	/** When checked, exposes hidden text for translation. __Note:__ Works only for files with the following extensions: *.docx, *.dotx, *.docm, *.dotm */
	translateHiddenText?: boolean | null;
	/** When checked, exposes hidden hyperlinks for translation. __Note:__ Works only for files with the following extensions: *.docx, *.dotx, *.docm, *.dotm, *.pptx, *.potx, *.ppsx, *.pptm, *.potm, *.ppsm */
	translateHyperlinkUrls?: boolean | null;
	/** When checked, exposes hidden rows and columns for translation. __Note:__ Works only for files with the following extensions: *.xlsx, *.xltx, *.xlsm, *.xltm */
	translateHiddenRowsAndColumns?: boolean | null;
	/** When checked, expose slide notes for translation. __Note:__ Works only for files with the following extensions: *.pptx, *.potx, *.ppsx, *.pptm, *.potm, *.ppsm */
	importNotes?: boolean | null;
	/** When checked, exposes hidden slides for translation. __Note:__ Works only for files with the following extensions: *.pptx, *.potx, *.ppsx, *.pptm, *.potm, *.ppsm */
	importHiddenSlides?: boolean | null;
	/** Defines whether to split long texts into smaller text segments. Important! This option disables the possibility to upload existing translations for XML files when enabled. */
	contentSegmentation?: boolean | null;
	/** Specifies whether custom segmentation rules are used. */
	customSegmentation?: boolean | null;
	/** File format export pattern. Defines file name and path in resulting translations bundle Note: Can't contain `: * ? " < > |` symbols */
	exportPattern?: string | null;
	/** When checked, exposes document properties such as title, subject, and creator for translation. __Note:__ Works only for files with the following extensions: *.docx, *.dotx, *.docm, *.dotm, *.xlsx, *.xltx, *.xlsm, *.xltm */
	translateDocProperties?: boolean | null;
	/** When checked, exposes comments for translation. __Note:__ Works only for files with the following extensions: *.docx, *.dotx, *.docm, *.dotm, *.xlsx, *.xltx, *.xlsm, *.xltm */
	translateComments?: boolean | null;
	/** When checked, formatting that differs only in whitespace no longer produces separate tags. __Note:__ Can be set only when `cleanTagsAggressively` is enabled */
	ignoreWhitespaceStyles?: boolean | null;
	/** When checked, a tab inside a text run is exposed as a character instead of a tag. */
	addTabAsCharacter?: boolean | null;
	/** When checked, a line break inside a text run is exposed as `lineSeparatorReplacement` instead of a tag. */
	addLineSeparatorAsCharacter?: boolean | null;
	/** Character that replaces a line break when `addLineSeparatorAsCharacter` is enabled. __Note:__ Must be exactly one character */
	lineSeparatorReplacement?: string | null;
	/** When checked, a non-breaking hyphen is exposed as a character instead of a tag. */
	replaceNoBreakHyphenTag?: boolean | null;
	/** When checked, soft hyphens are removed instead of being exposed as tags. */
	ignoreSoftHyphenTag?: boolean | null;
	/** Word complex field types whose text is exposed for translation. __Note:__ `HYPERLINK` is always extracted and can't be removed */
	complexFieldDefinitionsToExtract?: Array<string> | null;
	/** When checked, exposes headers and footers for translation. __Note:__ Works only for files with the following extensions: *.docx, *.dotx, *.docm, *.dotm */
	translateWordHeadersFooters?: boolean | null;
	/** When checked, exposes the name of a shape or image for translation. __Note:__ Works only for files with the following extensions: *.docx, *.dotx, *.docm, *.dotm, *.pptx, *.potx, *.ppsx, *.pptm, *.potm, *.ppsm */
	translateWordGraphicName?: boolean | null;
	/** When checked, exposes the alternative text of a shape or image for translation. __Note:__ Works only for files with the following extensions: *.docx, *.dotx, *.docm, *.dotm, *.pptx, *.potx, *.ppsx, *.pptm, *.potm, *.ppsm */
	translateWordGraphicDescription?: boolean | null;
	/** When checked, excludes text whose font color falls between `wordFontColorsMinIgnoranceThreshold` and `wordFontColorsMaxIgnoranceThreshold` from translation. __Note:__ Works only for files with the following extensions: *.docx, *.dotx, *.docm, *.dotm */
	ignoreWordFontColors?: boolean | null;
	/** Darkest font color ignored when `ignoreWordFontColors` is enabled, as six hexadecimal digits with an optional leading hash. Empty means black. Must not be lighter than `wordFontColorsMaxIgnoranceThreshold` in any color channel. __Note:__ Works only for files with the following extensions:… */
	wordFontColorsMinIgnoranceThreshold?: string | null;
	/** Lightest font color ignored when `ignoreWordFontColors` is enabled, as six hexadecimal digits with an optional leading hash. Empty means white. __Note:__ Works only for files with the following extensions: *.docx, *.dotx, *.docm, *.dotm */
	wordFontColorsMaxIgnoranceThreshold?: string | null;
	/** Paragraph style names singled out by `translateWordInExcludeStyleMode`, for example `Heading1`. __Note:__ Works only for files with the following extensions: *.docx, *.dotx, *.docm, *.dotm */
	excludeWordStyles?: Array<string> | null;
	/** How `excludeWordStyles` is read. If `true`, the listed styles are excluded from translation; if `false`, only they are translated. __Note:__ Works only for files with the following extensions: *.docx, *.dotx, *.docm, *.dotm */
	translateWordInExcludeStyleMode?: boolean | null;
	/** Word highlight colors singled out by `translateWordInExcludeHighlightMode`. One of: `black`, `blue`, `cyan`, `green`, `magenta`, `red`, `yellow`, `white`, `darkBlue`, `darkCyan`, `darkGreen`, `darkMagenta`, `darkRed`, `darkYellow`, `darkGray`, `lightGray`, `none`. __Note:__ Works only for files… */
	wordHighlightColors?: Array<string> | null;
	/** How `wordHighlightColors` is read. If `true`, text with the listed highlights is excluded from translation; if `false`, only it is translated. __Note:__ Works only for files with the following extensions: *.docx, *.dotx, *.docm, *.dotm */
	translateWordInExcludeHighlightMode?: boolean | null;
	/** When checked, excludes text whose color is listed in `wordExcludedColors` from translation. __Note:__ Works only for files with the following extensions: *.docx, *.dotx, *.docm, *.dotm */
	translateWordExcludeColors?: boolean | null;
	/** Text colors excluded from translation when `translateWordExcludeColors` is enabled, each six hexadecimal digits with an optional leading hash. __Note:__ Works only for files with the following extensions: *.docx, *.dotx, *.docm, *.dotm */
	wordExcludedColors?: Array<string> | null;
	/** When checked, a cell whose text is shared with another cell is exposed once for translation. __Note:__ Works only for files with the following extensions: *.xlsx, *.xltx, *.xlsm, *.xltm */
	translateExcelCellsCopied?: boolean | null;
	/** When checked, exposes worksheet names for translation. __Note:__ Works only for files with the following extensions: *.xlsx, *.xltx, *.xlsm, *.xltm */
	translateExcelSheetNames?: boolean | null;
	/** Cell fill colors whose cells are excluded from translation, each the six-digit RGB with an optional leading hash, not the eight-digit ARGB stored in the file. __Note:__ Works only for files with the following extensions: *.xlsx, *.xltx, *.xlsm, *.xltm */
	excelExcludedColors?: Array<string> | null;
	/** When checked, exposes text inside SmartArt and diagram data for translation. __Note:__ Works only for files with the following extensions: *.xlsx, *.xltx, *.xlsm, *.xltm */
	translateExcelDiagramData?: boolean | null;
	/** When checked, exposes text inside drawings and shapes on a worksheet for translation. __Note:__ Works only for files with the following extensions: *.xlsx, *.xltx, *.xlsm, *.xltm */
	translateExcelDrawings?: boolean | null;
	/** When checked, run properties in the exported document are minified against the style definitions instead of being kept verbatim. */
	allowWordStyleOptimization?: boolean | null;
	/** When checked, excludes colored text runs inside a spreadsheet cell from translation. __Note:__ Applied when the file is parsed, even though it is set through `exportOptions` */
	translateExcelExcludeColors?: boolean | null;
};

export type CrowdinDocxFileImportOptionsResponseModel = {
	/** When checked, strips additional formatting tags related to text spacing. */
	cleanTagsAggressively?: boolean | null;
	/** When checked, exposes hidden text for translation. */
	translateHiddenText?: boolean | null;
	/** When checked, exposes hidden hyperlinks for translation. */
	translateHyperlinkUrls?: boolean | null;
	/** When checked, exposes hidden rows and columns for translation. */
	translateHiddenRowsAndColumns?: boolean | null;
	/** When checked, expose slide notes for translation. */
	importNotes?: boolean | null;
	/** When checked, exposes hidden slides for translation. */
	importHiddenSlides?: boolean | null;
	/** Defines whether to split long texts into smaller text segments. * * Important! This option disables the possibility to upload existing translations for XML files when enabled. */
	contentSegmentation?: boolean | null;
	/** Specifies whether custom segmentation rules are used. */
	customSegmentation?: boolean | null;
};

/** Class DownloadLinkResponseModel */
export type CrowdinDownloadLink = {
	url?: string | null;
	expireIn?: string | null;
};

/** Download Link Resource */
export type CrowdinDownloadLinkResource = CrowdinResource & {
	data?: CrowdinDownloadLink | null;
};

export type CrowdinEditorAssetPanelModule = CrowdinModule & {
	identifier?: string | null;
	modes?: Record<string, CrowdinJsonValue> | null;
	scopes?: Record<string, CrowdinJsonValue> | null;
	iframe?: Record<string, CrowdinJsonValue> | null;
	fileNamePattern?: string | null;
};

export type CrowdinEditorAutocompleteModule = CrowdinModule & {
	identifier?: string | null;
	modes?: Record<string, CrowdinJsonValue> | null;
	scopes?: Record<string, CrowdinJsonValue> | null;
};

export type CrowdinEditorBackgroundWorkerModule = CrowdinModule & {
	identifier?: string | null;
	modes?: Record<string, CrowdinJsonValue> | null;
	scopes?: Record<string, CrowdinJsonValue> | null;
	iframe?: Record<string, CrowdinJsonValue> | null;
};

export type CrowdinEditorButtonModule = CrowdinModule & {
	identifier?: string | null;
	modes?: Array<string> | null;
	options?: Record<string, CrowdinJsonValue> | null;
};

export type CrowdinEditorPanelModule = CrowdinModule & {
	identifier?: string | null;
	modes?: Record<string, CrowdinJsonValue> | null;
	scopes?: Record<string, CrowdinJsonValue> | null;
	iframe?: Record<string, CrowdinJsonValue> | null;
};

export type CrowdinEngineMtPreTranslateProjectSettings = {
	mtId?: number | null;
	/** Specify an array of languageIds to use specific languages. Retrieve languageIds via the [List Supported Languages](#operation/api.languages.getMany) endpoint */
	languageIds?: Array<string> | null;
};

export type CrowdinEstimatedTaskCost = CrowdinTaskCost | null;

export type CrowdinExternalQaCheckModule = CrowdinModule & {
	identifier?: string | null;
	getBatchSizeUrl?: string | null;
	runQaCheckUrl?: string | null;
	/** If `true`, the app is called while a translation is being saved and can refuse the save. If `false`, the app is called after the translation is saved and can only report an issue. */
	supportsSynchronousRun?: boolean | null;
	/** What the app checks: translations, source strings or both (manifest `targets`; translations without it). `supportsSynchronousRun` applies to translations only. Source strings are Crowdin Enterprise only: on Crowdin every check runs on translations. */
	targets?: Array<string> | null;
	scopes?: Record<string, CrowdinJsonValue> | null;
	iframe?: Record<string, CrowdinJsonValue> | null;
};

export type CrowdinFile = CrowdinFileInfo & {
	revisionId?: number | null;
	status?: string | null;
	priority?: string | null;
	importOptions?:
		| (
				| CrowdinSpreadsheetFileImportOptionsResponseModel
				| CrowdinWebXmlFileImportOptionsResponseModel
				| CrowdinXlsxFileImportOptionsResponseModel
				| CrowdinHtmlFileImportOptionsResponseModel
				| CrowdinFmHtmlFileImportOptionsResponseModel
				| CrowdinMdxV1FileImportOptionsResponseModel
				| CrowdinMdxV2FileImportOptionsResponseModel
				| CrowdinMdFileImportOptionsResponseModel
				| CrowdinXmlFileImportOptionsResponseModel
				| CrowdinDocx15FileImportOptionsResponseModel
				| CrowdinDocxFileImportOptionsResponseModel
				| CrowdinVsdxFileImportOptionsResponseModel
				| CrowdinIdmlFileImportOptionsResponseModel
				| CrowdinVdfFileImportOptionsResponseModel
				| CrowdinSegmentationImportOptionsResponseModel
				| CrowdinCustomSegmentationImportOptionsResponseModel
				| CrowdinStringCatalogFileImportOptionsResponseModel
				| CrowdinAdocFileImportOptionsResponseModel
		  )
		| null;
	exportOptions?:
		| (
				| CrowdinGeneralFileExportOptionsResponseModel
				| CrowdinDocxFileExportOptionsResponseModel
				| CrowdinPropertyFileExportOptionsResponseModel
				| CrowdinJavaScriptFileExportOptionsResponseModel
				| CrowdinMdFileExportOptionsResponseModel
				| CrowdinMdxV1FileExportOptionsResponseModel
				| CrowdinMdxV2FileExportOptionsResponseModel
		  )
		| null;
	excludedTargetLanguages?: Array<string> | null;
	parserVersion?: number | null;
	createdAt?: string | null;
	updatedAt?: string | null;
};

/** Branch Collection Resource */
export type CrowdinFileBasedBranchCollectionResource =
	CrowdinCollectionResource &
		CrowdinCollectionResource & {
			data?: Array<CrowdinFileBasedBranchResource> | null;
			pagination?: CrowdinPagination | null;
		};

/** Branch Resource */
export type CrowdinFileBasedBranchResource = CrowdinResource & {
	data?: CrowdinFileBasedProjectBranch | null;
};

/** Class DistributionResponseModel */
export type CrowdinFileBasedDistribution = CrowdinStringBasedDistribution & {
	exportMode?: string | null;
	fileIds?: Array<number> | null;
};

/** Distribution Collection Resource */
export type CrowdinFileBasedDistributionCollectionResource =
	CrowdinCollectionResource &
		CrowdinCollectionResource & {
			data?: Array<CrowdinFileBasedDistributionResource> | null;
			pagination?: CrowdinPagination | null;
		};

/** Class DistributionReleaseResponseModel */
export type CrowdinFileBasedDistributionRelease = CrowdinDistributionRelease & {
	currentFileId?: number | null;
};

/** Distribution Release Resource */
export type CrowdinFileBasedDistributionReleaseResource = CrowdinResource & {
	data?: CrowdinFileBasedDistributionRelease | null;
};

/** Distribution Resource */
export type CrowdinFileBasedDistributionResource = CrowdinResource & {
	data?: CrowdinFileBasedDistribution | null;
};

export type CrowdinFileBasedFileFormatSettings = {
	id?: number | null;
	name?: string | null;
	format?: string | null;
	extensions?: Array<string> | null;
	/** Defines file format settings */
	settings?:
		| (
				| CrowdinPropertyFileFormatSettingsResponse
				| CrowdinXmlFileFormatSettingsResponse
				| CrowdinWebXmlFileFormatSettingsResponse
				| CrowdinHtmlFileFormatSettingsResponse
				| CrowdinAdocFileFormatSettingsResponse
				| CrowdinMdFileFormatSettingsResponse
				| CrowdinMdxV1FileFormatSettingsResponse
				| CrowdinMdxV2FileFormatSettingsResponse
				| CrowdinFmMdFileFormatSettingsResponse
				| CrowdinFmHtmlFileFormatSettingsResponse
				| CrowdinMadcapFlsnpFileFormatSettingsResponse
				| CrowdinDocxFileFormatSettingsResponse
				| CrowdinVsdxFileFormatSettingsResponse
				| CrowdinIdmlFileFormatSettingsResponse
				| CrowdinMifFileFormatSettingsResponse
				| CrowdinDitaFileFormatSettingsResponse
				| CrowdinMediaWikiFileFormatSettingsResponse
				| CrowdinTxtFileFormatSettingsResponse
				| CrowdinAndroidFileFormatSettingsResponse
				| CrowdinMacOSXFileFormatSettingsResponse
				| CrowdinArbFileFormatSettingsResponse
				| CrowdinJsonFileFormatSettingsResponse
				| CrowdinFjsFileFormatSettingsResponse
				| CrowdinChromeFileFormatSettingsResponse
				| CrowdinCsvFileFormatSettingsResponse
				| CrowdinXlsxFileFormatSettingsResponse
				| CrowdinXliffFileFormatSettingsResponse
				| CrowdinXliffTwoFileFormatSettingsResponse
				| CrowdinReactIntlFileFormatSettingsResponse
				| CrowdinJavaScriptFileFormatSettingsResponse
				| CrowdinVdfFileFormatSettingsResponse
				| CrowdinOtherFileFormatSettingsResponse
		  )
		| null;
	createdAt?: string | null;
	updatedAt?: string | null;
};

/** File Format Settings Collection Resource */
export type CrowdinFileBasedFileFormatSettingsCollectionResource =
	CrowdinCollectionResource &
		CrowdinCollectionResource & {
			data?: Array<CrowdinFileBasedFileFormatSettingsResource> | null;
			pagination?: CrowdinPagination | null;
		};

/** File Format Settings Resource */
export type CrowdinFileBasedFileFormatSettingsResource = CrowdinResource & {
	data?: CrowdinFileBasedFileFormatSettings | null;
};

export type CrowdinFileBasedProjectBranch = CrowdinBranch & {
	exportPattern?: string | null;
	priority?: string | null;
};

export type CrowdinFileBasedString = CrowdinString & {
	fileId?: number | null;
	directoryId?: number | null;
	revision?: number | null;
};

export type CrowdinFileBasedTranslationImport = {
	identifier?: string | null;
	status?: string | null;
	/** in percentages */
	progress?: number | null;
	attributes?: {
		/** Storage identifier */
		storageId?: number | null;
		/** File identifier */
		fileId?: number | null;
		/** Import suggestions that equal target translation */
		importEqSuggestions?: boolean | null;
		/** Automatically approve imported translations */
		autoApproveImported?: boolean | null;
		/** Translate hidden strings */
		translateHidden?: boolean | null;
		/** Add translations to Translation Memory */
		addToTm?: boolean | null;
		/** Target language identifiers */
		languageIds?: Array<string> | null;
	} | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	startedAt?: string | null;
	finishedAt?: string | null;
};

/** Translation Import Resource */
export type CrowdinFileBasedTranslationImportResource = CrowdinResource & {
	data?: CrowdinFileBasedTranslationImport | null;
};

/** Class FileDownloadLinkResponseModel */
export type CrowdinFileDownloadLink = CrowdinDownloadLink & {
	etag?: string | null;
};

/** File Download Link Resource */
export type CrowdinFileDownloadLinkResource = CrowdinResource & {
	data?: CrowdinFileDownloadLink | null;
};

/** Class FileInfoResponseModel */
export type CrowdinFileInfo = {
	/** Link to the file settings in the web interface */
	webUrl?: string | null;
	id?: number | null;
	projectId?: number | null;
	branchId?: number | null;
	directoryId?: number | null;
	name?: string | null;
	title?: string | null;
	context?: string | null;
	type?: string | null;
	path?: string | null;
	status?: string | null;
};

export type CrowdinFileProcessorModule = CrowdinModule & {
	identifier?: string | null;
	name?: string | null;
	logoUrl?: string | null;
	signaturePatterns?: Record<string, CrowdinJsonValue> | null;
};

/** Language Translation File Progress Response Model */
export type CrowdinFileProgress = CrowdinProgress & {
	languageId?: string | null;
	eTag?: string | null;
	language?: CrowdinLanguage | null;
};

/** Language Translation File Progress Collection Resource */
export type CrowdinFileProgressCollectionResource = CrowdinCollectionResource &
	CrowdinCollectionResource & {
		data?: Array<CrowdinFileProgressResource> | null;
		pagination?: CrowdinPagination | null;
	};

/** Language Translation File Progress Resource */
export type CrowdinFileProgressResource = CrowdinResource & {
	data?: CrowdinFileProgress | null;
};

export type CrowdinFjsFileFormatSettingsResponse = {
	/** Defines whether to split long texts into smaller text segments. Important! This option disables the possibility to upload existing translations for FJS files when enabled. */
	contentSegmentation?: boolean | null;
	/** Specifies whether custom segmentation rules are used. */
	customSegmentation?: boolean | null;
	/** File format export pattern. Defines file name and path in resulting translations bundle Note: Can't contain `: * ? " < > |` symbols */
	exportPattern?: string | null;
};

export type CrowdinFmHtmlFileFormatSettingsResponse = {
	/** Defines whether to split long texts into smaller text segments. Important! This option disables the possibility to upload existing translations for XML files when enabled. */
	contentSegmentation?: boolean | null;
	/** Specifies whether custom segmentation rules are used. */
	customSegmentation?: boolean | null;
	/** HTML attributes (e.g., src, href, data) will be imported as hidden strings. */
	hideAttributeValues?: boolean | null;
	/** Specify tags that should be considered inline */
	inlineTags?: Array<string> | null;
	/** File format export pattern. Defines file name and path in resulting translations bundle Note: Can't contain `: * ? " < > |` symbols */
	exportPattern?: string | null;
};

export type CrowdinFmHtmlFileImportOptionsResponseModel = {
	contentSegmentation?: boolean | null;
	customSegmentation?: boolean | null;
	excludedElements?: Array<string> | null;
	inlineTags?: Array<string> | null;
	excludedFrontMatterElements?: Array<string> | null;
	hideAttributeValues?: boolean | null;
};

export type CrowdinFmMdFileFormatSettingsResponse = {
	/** Defines whether to split long texts into smaller text segments. Important! This option disables the possibility to upload existing translations for XML files when enabled. */
	contentSegmentation?: boolean | null;
	/** Specifies whether custom segmentation rules are used. */
	customSegmentation?: boolean | null;
	/** File format export pattern. Defines file name and path in resulting translations bundle Note: Can't contain `: * ? " < > |` symbols */
	exportPattern?: string | null;
};

export type CrowdinGeneralFileExportOptions = {
	/** File export pattern. Defines file name and path in resulting translations bundle __Note:__ Can't contain `: * ? " < > |` symbols */
	exportPattern?: string | null;
};

export type CrowdinGeneralFileExportOptionsResponseModel = {
	exportPattern?: string | null;
};

export type CrowdinGlossary = {
	webUrl?: string | null;
	id?: number | null;
	name?: string | null;
	userId?: number | null;
	terms?: number | null;
	languageId?: string | null;
	languageIds?: Array<string> | null;
	defaultProjectIds?: Array<number> | null;
	projectIds?: Array<number> | null;
	/** Whether glossary should be shared to all projects within the account */
	isShared?: boolean | null;
	createdAt?: string | null;
	/** IDs of managers who can manage this resource. The resource owner sees all managers; a manager sees only their own ID. Other users get an empty list. Pending invitations aren't included. Get via [List Managers](#operation/api.managers.getMany) */
	managerIds?: Array<number> | null;
};

export type CrowdinGlossaryConcordance = {
	id?: number | null;
	name?: string | null;
};

export type CrowdinGlossaryConcordanceResult = {
	glossary?: CrowdinGlossaryConcordance | null;
	concept?: CrowdinConceptConcordance | null;
	sourceTerms?: Array<CrowdinTerm> | null;
	targetTerms?: Array<CrowdinTerm> | null;
};

/** Glossary Concordance Result Collection Resource */
export type CrowdinGlossaryConcordanceResultCollectionResource =
	CrowdinCollectionResource &
		CrowdinCollectionResource & {
			data?: Array<CrowdinGlossaryConcordanceResultResource> | null;
			pagination?: CrowdinPagination | null;
		};

/** Glossary Concordance Result Resource */
export type CrowdinGlossaryConcordanceResultResource = CrowdinResource & {
	data?: CrowdinGlossaryConcordanceResult | null;
};

/** Class GlossaryExportResponseModel */
export type CrowdinGlossaryExport = {
	identifier?: string | null;
	status?: string | null;
	/** in percentages */
	progress?: number | null;
	attributes?: {
		format?: string | null;
		exportFields?: Array<string> | null;
		text?: string | null;
		caseSensitive?: boolean | null;
		searchFullMatch?: boolean | null;
		searchStrict?: boolean | null;
		status?: string | null;
		partOfSpeech?: string | null;
		type?: string | null;
		gender?: string | null;
		authorId?: number | null;
		dateFrom?: string | null;
		dateTo?: string | null;
	} | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	startedAt?: string | null;
	finishedAt?: string | null;
};

/** Glossary Export Resource */
export type CrowdinGlossaryExportResource = CrowdinResource & {
	data?: CrowdinGlossaryExport | null;
};

/** Class GlossaryImportResponseModel */
export type CrowdinGlossaryImport = {
	identifier?: string | null;
	status?: string | null;
	/** in percentages */
	progress?: number | null;
	attributes?: {
		storageId?: number | null;
		scheme?: {
			term_en?: number | null;
			description_en?: number | null;
		} | null;
		firstLineContainsHeader?: boolean | null;
	} | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	startedAt?: string | null;
	finishedAt?: string | null;
};

/** Glossary Import Resource */
export type CrowdinGlossaryImportResource = CrowdinResource & {
	data?: CrowdinGlossaryImport | null;
};

export type CrowdinHtmlFileFormatSettingsResponse = {
	/** Defines whether to split long texts into smaller text segments. Important! This option disables the possibility to upload existing translations for XML files when enabled. */
	contentSegmentation?: boolean | null;
	/** Specifies whether custom segmentation rules are used. */
	customSegmentation?: boolean | null;
	/** HTML attributes (e.g., src, href, data) will be imported as hidden strings. */
	hideAttributeValues?: boolean | null;
	/** Specify tags that should be considered inline */
	inlineTags?: Array<string> | null;
	/** File format export pattern. Defines file name and path in resulting translations bundle Note: Can't contain `: * ? " < > |` symbols */
	exportPattern?: string | null;
};

export type CrowdinHtmlFileImportOptionsResponseModel = {
	contentSegmentation?: boolean | null;
	customSegmentation?: boolean | null;
	excludedElements?: Array<string> | null;
	inlineTags?: Array<string> | null;
	hideAttributeValues?: boolean | null;
};

export type CrowdinIcuLanguageTranslation = CrowdinTranslationProviderInfo &
	CrowdinLanguageTranslation & {
		contentType?: string | null;
		text?: string | null;
		/** QA Issues Status: `inProgress` (QA checks are running or not run yet), `failed` (QA checks found issues, even if another check couldn't run), `passed` (no issues), `incomplete` (Crowdin Enterprise only: a check couldn't run, for example for lack of AI credits, and the others found no issues, so… */
		qaIssuesStatus?: string | null;
	};

/** ICU Language Translation Collection Resource */
export type CrowdinIcuLanguageTranslationCollectionResource =
	CrowdinCollectionResource &
		CrowdinCollectionResource & {
			data?: Array<CrowdinIcuLanguageTranslationResource> | null;
			pagination?: CrowdinPagination | null;
		};

/** ICU Language Translation Resource */
export type CrowdinIcuLanguageTranslationResource = CrowdinResource & {
	data?: CrowdinIcuLanguageTranslation | null;
};

export type CrowdinIdmlFileFormatSettingsResponse = {
	/** When checked, a hyperlink's text is extracted as part of the surrounding sentence so it can be translated in context, instead of appearing as a separate non-editable tag. */
	inlineHyperlinkText?: boolean | null;
	/** Defines whether to split long texts into smaller text segments. Important! This option disables the possibility to upload existing translations for XML files when enabled. */
	contentSegmentation?: boolean | null;
	/** Specifies whether custom segmentation rules are used. */
	customSegmentation?: boolean | null;
	/** File format export pattern. Defines file name and path in resulting translations bundle Note: Can't contain `: * ? " < > |` symbols */
	exportPattern?: string | null;
};

export type CrowdinIdmlFileImportOptionsResponseModel = {
	/** When checked, a hyperlink's text is extracted as part of the surrounding sentence so it can be translated in context, instead of appearing as a separate non-editable tag. */
	inlineHyperlinkText?: boolean | null;
	/** Defines whether to split long texts into smaller text segments. */
	contentSegmentation?: boolean | null;
	/** Specifies whether custom segmentation rules are used. */
	customSegmentation?: boolean | null;
};

export type CrowdinIntegrationCrowdinFiles = Array<
	| {
			id?: string | null;
			name?: string | null;
	  }
	| {
			id?: string | null;
			parentId?: string | null;
			name?: string | null;
			type?: string | null;
	  }
>;

export type CrowdinIntegrationCrowdinSyncSettingsResponse = {
	[key: string]: Array<string>;
};

/** Language Translation File Progress Response Model */
export type CrowdinIntegrationFileProgress = {
	languageId?: string | null;
	eTag?: string | null;
	words?: {
		total?: number | null;
		translated?: number | null;
		approved?: number | null;
	} | null;
	phrases?: {
		total?: number | null;
		translated?: number | null;
		approved?: number | null;
	} | null;
	translationProgress?: number | null;
	approvalProgress?: number | null;
};

export type CrowdinIntegrationIntegrationFiles = Array<
	| {
			id?: string | null;
			name?: string | null;
			parent_id?: string | null;
			node_type?: string | null;
	  }
	| {
			name?: string | null;
			id?: string | null;
			parentId?: string | null;
			type?: string | null;
			node_type?: string | null;
	  }
>;

export type CrowdinIntegrationIntegrationSyncSettingsResponse = Array<{
	name?: string | null;
	id?: string | null;
	parentId?: string | null;
	type?: string | null;
	node_type?: string | null;
	schedule?: boolean | null;
}>;

export type CrowdinIntegrationJob = {
	/** The Unique Identifier For The Job. */
	id?: string | null;
	/** The Progress Of The Job. */
	progress?: number | null;
	/** The Current Status Of The Job. */
	status?: string | null;
	/** The Title Of The Job. */
	title?: string | null;
};

export type CrowdinIntegrationJobResponse = {
	data?: Array<CrowdinIntegrationJob> | null;
};

export type CrowdinIntegrationLoginFieldsResponse = Array<{
	key?: string | null;
	name?: string | null;
}>;

export type CrowdinIntegrationModule = CrowdinModule & {
	identifier?: string | null;
	scopes?: Record<string, CrowdinJsonValue> | null;
	iframe?: Record<string, CrowdinJsonValue> | null;
};

export type CrowdinIntegrationSettingsData = { [key: string]: string };

export type CrowdinIntegrationSettingsResponse = CrowdinIntegrationSettingsData;

export type CrowdinIntegrationUpdateResponse = {
	jobId?: string | null;
};

export type CrowdinJavaScriptFileExportOptionsResponseModel = {
	exportQuotes?: string | null;
	exportPattern?: string | null;
};

export type CrowdinJavaScriptFileFormatSettingsResponse =
	CrowdinGeneralFileExportOptions & {
		/** Acceptable values are: 'single', 'double'. Default is 'single'. * 'single' - Output will be enclosed in single quotes * 'double' - Output will be enclosed in double quotes */
		exportQuotes?: string | null;
	};

export type CrowdinJoinRequest = {
	/** ID of the join request */
	id?: number | null;
	/** ID of the user who asked to join the project */
	userId?: number | null;
	/** User who asked to join the project */
	user?: {
		/** ID of the user */
		id?: number | null;
		/** Username of the user */
		username?: string | null;
		/** Full name of the user, or the username when the full name is not set */
		fullName?: string | null;
		/** URL of the user avatar */
		avatarUrl?: string | null;
	} | null;
	/** ID of the target language the user asked to translate. Get via [Project Target Languages](#operation/api.projects.get) */
	languageId?: string | null;
	/** Message the user left with the request. `null` when the user left no message */
	message?: string | null;
	/** Join request status. One of: `pending`, `accepted`, `rejected` */
	status?: string | null;
	/** Date the join request was sent, in ISO 8601 format */
	createdAt?: string | null;
	/** Date the join request was last updated, in ISO 8601 format. Equals `createdAt` until the request is processed */
	updatedAt?: string | null;
};

export type CrowdinJoinRequestCollectionResource = CrowdinCollectionResource &
	CrowdinCollectionResource & {
		data?: Array<CrowdinJoinRequestResource> | null;
		pagination?: CrowdinPagination | null;
	};

export type CrowdinJoinRequestResource = CrowdinResource & {
	data?: CrowdinJoinRequest | null;
};

export type CrowdinJsonFileFormatSettingsResponse = {
	/** Defines whether to split long texts into smaller text segments. Important! This option disables the possibility to upload existing translations for JSON files when enabled. */
	contentSegmentation?: boolean | null;
	/** Specifies whether custom segmentation rules are used. */
	customSegmentation?: boolean | null;
	/** File format export pattern. Defines file name and path in resulting translations bundle Note: Can't contain `: * ? " < > |` symbols */
	exportPattern?: string | null;
	/** Values available: * 'i18next_json' — i18next (*.json) * 'nestjs_i18n' - NestJS i18n */
	type?: string | null;
};

export type CrowdinLabel = {
	id?: number | null;
	title?: string | null;
	/** Link to the label in the web interface */
	webUrl?: string | null;
};

/** Label Collection Resource */
export type CrowdinLabelCollectionResource = CrowdinCollectionResource &
	CrowdinCollectionResource & {
		data?: Array<CrowdinLabelResource> | null;
		pagination?: CrowdinPagination | null;
	};

/** Label Resource */
export type CrowdinLabelResource = CrowdinResource & {
	data?: CrowdinLabel | null;
};

/** Class LanguageResponseModel */
export type CrowdinLanguage = {
	id?: string | null;
	name?: string | null;
	/** - alias of internal code */
	editorCode?: string | null;
	/** alias of iso6391 code */
	twoLettersCode?: string | null;
	/** alias of iso6393 code */
	threeLettersCode?: string | null;
	locale?: string | null;
	androidCode?: string | null;
	bcp47Code?: string | null;
	osxCode?: string | null;
	osxLocale?: string | null;
	/** plural category names */
	pluralCategoryNames?: Array<string> | null;
	/** string with plural rules */
	pluralRules?: string | null;
	/** plural examples array */
	pluralExamples?: Array<string> | null;
	textDirection?: string | null;
	dialectOf?: string | null;
};

/** Language Collection Resource */
export type CrowdinLanguageCollectionResource = CrowdinCollectionResource &
	CrowdinCollectionResource & {
		data?: Array<CrowdinLanguageResource> | null;
		pagination?: CrowdinPagination | null;
	};

/** Files Translation Language Progress Response Model */
export type CrowdinLanguageFilesProgress = CrowdinProgress & {
	fileId?: number | null;
	eTag?: string | null;
};

/** Files Translation Language Progress Collection Resource */
export type CrowdinLanguageFilesProgressCollectionResource =
	CrowdinCollectionResource &
		CrowdinCollectionResource & {
			data?: Array<CrowdinLanguageFilesProgressResource> | null;
			pagination?: CrowdinPagination | null;
		};

/** Files Translation Language Progress Resource */
export type CrowdinLanguageFilesProgressResource = CrowdinResource & {
	data?: CrowdinLanguageFilesProgress | null;
};

/** Defines language pair mapping */
export type CrowdinLanguagePairMapping = {
	[key: string]: {
		/** Defines language pair mapping the target language for the specified source language */
		sourceLanguageId?: string | null;
	};
};

/** Language Resource */
export type CrowdinLanguageResource = CrowdinResource & {
	data?: CrowdinLanguage | null;
};

export type CrowdinLanguageTranslation = {
	stringId?: number | null;
	translationId?: number | null;
	/** User */
	user?: {
		id?: number | null;
		username?: string | null;
		fullName?: string | null;
		avatarUrl?: string | null;
	} | null;
	createdAt?: string | null;
};

export type CrowdinLanguageUk = {
	id?: string | null;
	name?: string | null;
	editorCode?: string | null;
	twoLettersCode?: string | null;
	threeLettersCode?: string | null;
	locale?: string | null;
	androidCode?: string | null;
	osxCode?: string | null;
	osxLocale?: string | null;
	pluralCategoryNames?: Array<string> | null;
	pluralRules?: string | null;
	pluralExamples?: Array<string> | null;
	textDirection?: string | null;
	dialectOf?: string | null;
};

export type CrowdinMacOSXFileFormatSettingsResponse = {
	/** Defines whether to split long texts into smaller text segments. Important! This option disables the possibility to upload existing translations for strings files when enabled. */
	contentSegmentation?: boolean | null;
	/** Specifies whether custom segmentation rules are used. */
	customSegmentation?: boolean | null;
	/** File format export pattern. Defines file name and path in resulting translations bundle Note: Can't contain `: * ? " < > |` symbols */
	exportPattern?: string | null;
};

export type CrowdinMacOSXstringExporterSettingsResponse = {
	/** Convert placeholders to MacOSX format. */
	convertPlaceholders?: boolean | null;
	/** Сonvert simple line breaks (Enter) to \n (e.g. New\nLine). */
	convertLineBreaks?: boolean | null;
	/** Export string context as a comment above each string (e.g. `/* Context *\/`). */
	exportContext?: boolean | null;
};

export type CrowdinMadcapFlsnpFileFormatSettingsResponse = {
	/** Defines whether to split long texts into smaller text segments. Important! This option disables the possibility to upload existing translations for XML files when enabled. */
	contentSegmentation?: boolean | null;
	/** Specifies whether custom segmentation rules are used. */
	customSegmentation?: boolean | null;
	/** File format export pattern. Defines file name and path in resulting translations bundle Note: Can't contain `: * ? " < > |` symbols */
	exportPattern?: string | null;
};

export type CrowdinManifestModule = {
	key?: string | null;
	name?: string | null;
	type?: string | null;
	data?: Record<string, CrowdinJsonValue> | null;
};

export type CrowdinMdFileExportOptionsResponseModel = {
	exportPattern?: string | null;
	strongMarker?: string | null;
	emphasisMarker?: string | null;
	unorderedListBullet?: string | null;
	tableColumnWidth?: string | null;
	frontMatterQuotes?: string | null;
};

export type CrowdinMdFileFormatSettingsResponse = {
	/** Defines whether to split long texts into smaller text segments. Important! This option disables the possibility to upload existing translations for XML files when enabled. */
	contentSegmentation?: boolean | null;
	/** Specifies whether custom segmentation rules are used. */
	customSegmentation?: boolean | null;
	/** Specify tags that should be considered inline */
	inlineTags?: Array<string> | null;
	/** Marker to use for strong. */
	strongMarker?: string | null;
	/** Marker to use for emphasis. */
	emphasisMarker?: string | null;
	/** Marker to use for unordered list bullet. */
	unorderedListBullet?: string | null;
	/** Table formatting. */
	tableColumnWidth?: string | null;
	/** File format export pattern. Defines file name and path in resulting translations bundle Note: Can't contain `: * ? " < > |` symbols */
	exportPattern?: string | null;
};

export type CrowdinMdFileImportOptionsResponseModel = {
	contentSegmentation?: boolean | null;
	customSegmentation?: boolean | null;
	excludeCodeBlocks?: boolean | null;
	excludedFrontMatterElements?: Array<string> | null;
	inlineTags?: Array<string> | null;
};

export type CrowdinMdxV1FileExportOptionsResponseModel = {
	exportPattern?: string | null;
	strongMarker?: string | null;
	emphasisMarker?: string | null;
	unorderedListBullet?: string | null;
	tableColumnWidth?: string | null;
};

export type CrowdinMdxV1FileFormatSettingsResponse = {
	/** Defines whether to split long texts into smaller text segments. Important! This option disables the possibility to upload existing translations for Android files when enabled. */
	contentSegmentation?: boolean | null;
	/** Specifies whether custom segmentation rules are used. */
	customSegmentation?: boolean | null;
	/** File format export pattern. Defines file name and path in resulting translations bundle Note: Can't contain `: * ? " < > |` symbols */
	exportPattern?: string | null;
	/** Specify elements that should not be imported */
	excludedFrontMatterElements?: Array<string> | null;
	/** Defines whether to import code blocks. */
	excludeCodeBlocks?: boolean | null;
	/** Values available: * 'mdx_v1' — MDX (v1) * 'mdx_v2' - MDX (v2) */
	type?: string | null;
	/** Marker to use for strong. */
	strongMarker?: string | null;
	/** Marker to use for emphasis. */
	emphasisMarker?: string | null;
	/** Marker to use for unordered list bullet. */
	unorderedListBullet?: string | null;
	/** Table formatting. */
	tableColumnWidth?: string | null;
};

export type CrowdinMdxV1FileImportOptionsResponseModel = {
	contentSegmentation?: boolean | null;
	customSegmentation?: boolean | null;
	excludeCodeBlocks?: boolean | null;
	excludedFrontMatterElements?: Array<string> | null;
};

export type CrowdinMdxV2FileExportOptionsResponseModel = {
	exportPattern?: string | null;
	strongMarker?: string | null;
	emphasisMarker?: string | null;
	unorderedListBullet?: string | null;
	tableColumnWidth?: string | null;
};

export type CrowdinMdxV2FileFormatSettingsResponse = {
	/** Defines whether to split long texts into smaller text segments. Important! This option disables the possibility to upload existing translations for Android files when enabled. */
	contentSegmentation?: boolean | null;
	/** Specifies whether custom segmentation rules are used. */
	customSegmentation?: boolean | null;
	/** File format export pattern. Defines file name and path in resulting translations bundle Note: Can't contain `: * ? " < > |` symbols */
	exportPattern?: string | null;
	/** Specify elements that should not be imported */
	excludedFrontMatterElements?: Array<string> | null;
	/** Defines whether to import code blocks. */
	excludeCodeBlocks?: boolean | null;
	/** Marker to use for strong. */
	strongMarker?: string | null;
	/** Marker to use for emphasis. */
	emphasisMarker?: string | null;
	/** Marker to use for unordered list bullet. */
	unorderedListBullet?: string | null;
	/** Table formatting. */
	tableColumnWidth?: string | null;
};

export type CrowdinMdxV2FileImportOptionsResponseModel = {
	contentSegmentation?: boolean | null;
	customSegmentation?: boolean | null;
	excludeCodeBlocks?: boolean | null;
	excludedFrontMatterElements?: Array<string> | null;
};

export type CrowdinMediaWikiFileFormatSettingsResponse = {
	/** Specifies whether custom segmentation rules are used. */
	customSegmentation?: boolean | null;
	/** File format export pattern. Defines file name and path in resulting translations bundle Note: Can't contain `: * ? " < > |` symbols */
	exportPattern?: string | null;
};

export type CrowdinMifFileFormatSettingsResponse = {
	/** Defines whether to split long texts into smaller text segments. Important! This option disables the possibility to upload existing translations for XML files when enabled. */
	contentSegmentation?: boolean | null;
	/** Specifies whether custom segmentation rules are used. */
	customSegmentation?: boolean | null;
	/** File format export pattern. Defines file name and path in resulting translations bundle Note: Can't contain `: * ? " < > |` symbols */
	exportPattern?: string | null;
};

export type CrowdinModalModule = CrowdinModule & {
	identifier?: string | null;
	scopes?: Record<string, CrowdinJsonValue> | null;
	iframe?: Record<string, CrowdinJsonValue> | null;
};

export type CrowdinModule = {
	key?: string | null;
	type?: string | null;
	data?: Record<string, CrowdinJsonValue> | null;
	permissions?: CrowdinApplicationsInstallationsModulesModulePermissions | null;
	authenticationType?: string | null;
};

/** Translates only new strings. Changing this setting or adding a target language does not translate existing strings; use [Apply Auto-Translation](#operation/api.projects.pre-translations.post) for them. */
export type CrowdinMtPreTranslateProjectSettings = {
	enabled?: boolean | null;
	mts?: Array<CrowdinEngineMtPreTranslateProjectSettings> | null;
};

export type CrowdinMtTranslation = {
	sourceLanguageId?: string | null;
	targetLanguageId?: string | null;
	strings?: Array<string> | null;
	translations?: Array<string> | null;
};

/** Mt Translation Resource */
export type CrowdinMtTranslationResource = CrowdinResource & {
	data?: CrowdinMtTranslation | null;
};

/** Node Delete Resource */
export type CrowdinNodeDeleteResource = CrowdinResource & {
	data?: CrowdinNodeDeleteResponseModel | null;
};

export type CrowdinNodeDeleteResponseModel = {
	identifier?: string | null;
	status?: string | null;
	/** in percentages */
	progress?: number | null;
	/** The deleted node identifier, keyed by resource type. */
	attributes?:
		| (
				| {
						branchId?: number | null;
				  }
				| {
						directoryId?: number | null;
				  }
				| {
						fileId?: number | null;
				  }
		  )
		| null;
	createdAt?: string | null;
	updatedAt?: string | null;
	startedAt?: string | null;
	finishedAt?: string | null;
	/** Only present when the operation failed with a user-actionable reason. */
	error?: {
		message?: string | null;
	} | null;
};

export type CrowdinOauthClient = {
	/** Client ID the application passes to the OAuth endpoints */
	id?: string | null;
	/** Client name shown to users when the client asks for access */
	name?: string | null;
	/** Client description. `null` when none was given */
	description?: string | null;
	/** URLs the user may return to after authorizing the client */
	redirectUrls?: Array<string> | null;
	/** Scopes the client may request */
	scopes?: Array<string> | null;
	/** If `true`, the client authenticates with its secret. If `false`, the client is public and authorizes with PKCE only */
	confidential?: boolean | null;
	/** Client secret. Returned in full only by [Add OAuth Client](#operation/api.oauth-clients.post); elsewhere all characters but the first 3 are replaced with `*`. `null` for a public client */
	secret?: string | null;
	/** Date the client was created, in ISO 8601 format */
	createdAt?: string | null;
};

export type CrowdinOauthClientCollectionResource = CrowdinCollectionResource &
	CrowdinCollectionResource & {
		data?: Array<CrowdinOauthClientResource> | null;
		pagination?: CrowdinPagination | null;
	};

export type CrowdinOauthClientResource = CrowdinResource & {
	data?: CrowdinOauthClient | null;
};

export type CrowdinOrganizationMenuCrowdsourceModule = CrowdinModule & {
	identifier?: string | null;
	scopes?: Record<string, CrowdinJsonValue> | null;
	iframe?: Record<string, CrowdinJsonValue> | null;
};

export type CrowdinOrganizationMenuModule = CrowdinModule & {
	identifier?: string | null;
	scopes?: Record<string, CrowdinJsonValue> | null;
	iframe?: Record<string, CrowdinJsonValue> | null;
};

export type CrowdinOtherFileFormatSettingsResponse = {
	/** File format export pattern. Defines file name and path in resulting translations bundle Note: Can't contain `: * ? " < > |` symbols */
	exportPattern?: string | null;
};

export type CrowdinPEReportSettingsTemplate = {
	id?: number | null;
	/** Template name */
	name?: string | null;
	/** Defines report currency */
	currency?: string | null;
	/** Defines report unit */
	unit?: string | null;
	/** Defines report config */
	config?: CrowdinPostEditReportSettingsTemplateConfig | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	/** Defines report public */
	isPublic?: boolean | null;
	/** Defines a report as global */
	isGlobal?: boolean | null;
};

/** Pagination Response Model */
export type CrowdinPagination = {
	offset?: number | null;
	limit?: number | null;
};

export type CrowdinPlainLanguageTranslation = CrowdinTranslationProviderInfo &
	CrowdinLanguageTranslation & {
		contentType?: string | null;
		text?: string | null;
		/** QA Issues Status: `inProgress` (QA checks are running or not run yet), `failed` (QA checks found issues, even if another check couldn't run), `passed` (no issues), `incomplete` (Crowdin Enterprise only: a check couldn't run, for example for lack of AI credits, and the others found no issues, so… */
		qaIssuesStatus?: string | null;
	};

/** Plain Language Translation Collection Resource */
export type CrowdinPlainLanguageTranslationCollectionResource =
	CrowdinCollectionResource &
		CrowdinCollectionResource & {
			data?: Array<CrowdinPlainLanguageTranslationResource> | null;
			pagination?: CrowdinPagination | null;
		};

/** Plain Language Translation Resource */
export type CrowdinPlainLanguageTranslationResource = CrowdinResource & {
	data?: CrowdinPlainLanguageTranslation | null;
};

export type CrowdinPluralLanguageTranslation = {
	stringId?: number | null;
	contentType?: string | null;
	plurals?: Array<CrowdinPluralSuggestionOfLanguageTranslation> | null;
	/** QA Issues Status: `inProgress` (QA checks are running or not run yet), `failed` (QA checks found issues, even if another check couldn't run), `passed` (no issues), `incomplete` (Crowdin Enterprise only: a check couldn't run, for example for lack of AI credits, and the others found no issues, so… */
	qaIssuesStatus?: string | null;
};

/** Plural Language Translation Collection Resource */
export type CrowdinPluralLanguageTranslationCollectionResource =
	CrowdinCollectionResource &
		CrowdinCollectionResource & {
			data?: Array<CrowdinPluralLanguageTranslationResource> | null;
			pagination?: CrowdinPagination | null;
		};

/** Plural Language Translation Resource */
export type CrowdinPluralLanguageTranslationResource = CrowdinResource & {
	data?: CrowdinPluralLanguageTranslation | null;
};

export type CrowdinPluralSuggestionOfLanguageTranslation =
	CrowdinTranslationProviderInfo & {
		translationId?: number | null;
		text?: string | null;
		pluralForm?: string | null;
		/** User */
		user?: {
			id?: number | null;
			username?: string | null;
			fullName?: string | null;
			avatarUrl?: string | null;
		} | null;
		createdAt?: string | null;
	};

/** Auto-Translation Report */
export type CrowdinPreTranslationReport = {
	languages?: Array<CrowdinTargetLanguage> | null;
	preTranslateType?: string | null;
};

/** Auto-Translation Report Resource */
export type CrowdinPreTranslationReportResource = CrowdinResource & {
	data?: CrowdinPreTranslationReport | null;
};

/** Language Translation Progress Response Model */
export type CrowdinProgress = {
	words?: {
		total?: number | null;
		translated?: number | null;
		preTranslateAppliedTo?: number | null;
		approved?: number | null;
	} | null;
	phrases?: {
		total?: number | null;
		translated?: number | null;
		preTranslateAppliedTo?: number | null;
		approved?: number | null;
	} | null;
	translationProgress?: number | null;
	approvalProgress?: number | null;
	qaChecksStatus?: {
		total?: number | null;
		inProgress?: number | null;
		/** Translations without QA issues, and those with issues or a check that could not run (`incomplete`, Crowdin Enterprise only) that have at least as many approvals as the project needs to skip QA issues */
		passed?: number | null;
		/** Translations with QA issues or a check that could not run (`incomplete`, Crowdin Enterprise only) and fewer approvals than that */
		failed?: number | null;
		/** Of `failed`, the translations where a check could not run, with or without QA issues. Crowdin Enterprise only, always 0 in Crowdin */
		incomplete?: number | null;
	} | null;
};

/** Language Translation Progress Collection Resource */
export type CrowdinProgressCollectionResource = CrowdinCollectionResource &
	CrowdinCollectionResource & {
		data?: Array<CrowdinProgressResource> | null;
		pagination?: CrowdinPagination | null;
	};

/** Language Translation Progress Resource */
export type CrowdinProgressResource = CrowdinResource & {
	data?: CrowdinProjectProgress | null;
};

export type CrowdinProjectMenuModule = CrowdinModule & {
	identifier?: string | null;
	scopes?: Record<string, CrowdinJsonValue> | null;
	iframe?: Record<string, CrowdinJsonValue> | null;
};

/** Language Translation Progress Response Model */
export type CrowdinProjectProgress = CrowdinProgress & {
	languageId?: string | null;
	language?: CrowdinLanguage | null;
};

export type CrowdinProjectResponse = {
	webUrl?: string | null;
	id?: number | null;
	type?: number | null;
	userId?: number | null;
	sourceLanguageId?: string | null;
	targetLanguageIds?: Array<string> | null;
	languageAccessPolicy?: string | null;
	name?: string | null;
	cname?: string | null;
	identifier?: string | null;
	description?: string | null;
	visibility?: string | null;
	/** URL of the project logo. `null` when no logo is uploaded */
	logo?: string | null;
	publicDownloads?: boolean | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	lastActivity?: string | null;
	sourceLanguage?: CrowdinLanguage | null;
	targetLanguages?: Array<CrowdinLanguage> | null;
	savingsReportSettingsTemplateId?: number | null;
};

export type CrowdinProjectSettingsResponse = CrowdinProjectResponse &
	CrowdinCrowdinStringBasedProjectSettingsResponse & {
		saveMetaInfoInSource?: boolean | null;
		skipUntranslatedFiles?: boolean | null;
		tmContextType?: string | null;
	};

/** Project System Placeholder Collection Resource */
export type CrowdinProjectSystemPlaceholderCollectionResource =
	CrowdinCollectionResource &
		CrowdinCollectionResource & {
			data?: Array<CrowdinProjectSystemPlaceholderResource> | null;
			pagination?: CrowdinPagination | null;
		};

/** Project System Placeholder Resource */
export type CrowdinProjectSystemPlaceholderResource = CrowdinResource & {
	data?: CrowdinProjectSystemPlaceholderResponse | null;
};

/** A placeholder Crowdin ships, turned on or off per project */
export type CrowdinProjectSystemPlaceholderResponse = {
	/** Key of the system placeholder. Name it in the `path` of a batch operation to turn the placeholder on or off */
	id?: string | null;
	/** If `false`, this project stops recognizing the placeholder in the QA checks and in the Editor. The Editor keeps highlighting a construct another enabled placeholder still claims __Note:__ A construct that a blocking custom placeholder also matches is reported under that placeholder once this one… */
	isEnabled?: boolean | null;
	/** Name of the placeholder, in the language of the request. Carries no syntax example — `examples` does */
	label?: string | null;
	/** Constructs the placeholder matches, written out. Never localized, so they can be rendered as code. A placeholder that merges several patterns lists all of them */
	examples?: Array<string> | null;
	/** One line saying where the construct comes from, in the language of the request. Carries no syntax example — `examples` does, and it repeats neither that nor `label` */
	description?: string | null;
};

/** Project System Placeholder Updated Collection Resource */
export type CrowdinProjectSystemPlaceholderUpdatedCollectionResource = {
	/** The rows one batch touched. No pagination: a batch answers with what it changed, not with a page of the project's placeholders. */
	data?: Array<CrowdinProjectSystemPlaceholderResource> | null;
};

export type CrowdinPromptAiPreTranslateProjectSettings = {
	/** AI Prompt Identifier. Get via [List AI Prompts](#operation/api.ai.prompts.getMany) */
	aiPromptId?: number | null;
	/** Specify an array of languageIds to use specific languages. Retrieve languageIds via the [List Supported Languages](#operation/api.languages.getMany) endpoint */
	languageIds?: Array<string> | null;
};

export type CrowdinPropertyFileExportOptionsResponseModel = {
	escapeQuotes?: number | null;
	escapeSpecialCharacters?: number | null;
	exportPattern?: string | null;
};

export type CrowdinPropertyFileFormatSettingsResponse =
	CrowdinGeneralFileExportOptions & {
		/** Values available: * 0 - Do not escape single quote * 1 - Escape single quote by another single quote * 2 - Escape single quote by a backslash * 3 - Escape single quote by another single quote only in strings containing variables (`{0}`) */
		escapeQuotes?: number | null;
		/** Defines whether any special characters (=, :, ! and #) should be escaped by backslash in exported translations. You can add escape_special_characters per-file option. Acceptable values are: 0, 1. Default is 0. * 0 - Do not escape special characters * 1 - Escape special characters by a backslash */
		escapeSpecialCharacters?: number | null;
		/** File format export pattern. Defines file name and path in resulting translations bundle Note: Can't contain `: * ? " < > |` symbols */
		exportPattern?: string | null;
	};

/** QaCheck Response Model */
export type CrowdinQaCheck = {
	stringId?: number | null;
	languageId?: string | null;
	category?: string | null;
	categoryDescription?: string | null;
	validation?: string | null;
	validationDescription?: string | null;
	pluralId?: number | null;
	text?: string | null;
};

/** QaCheck Collection Resource */
export type CrowdinQaCheckCollectionResource = CrowdinCollectionResource &
	CrowdinCollectionResource & {
		data?: Array<CrowdinQaCheckResource> | null;
		pagination?: CrowdinPagination | null;
	};

/** QaCheck Resource */
export type CrowdinQaCheckResource = CrowdinResource & {
	data?: CrowdinQaCheck | null;
};

export type CrowdinQaCheckRevalidation = {
	identifier?: string | null;
	status?: string | null;
	/** in percentages */
	progress?: number | null;
	attributes?: {
		/** Language IDs to revalidate */
		languageIds?: Array<string> | null;
		/** QA check categories to revalidate */
		qaCheckCategories?: Array<string> | null;
		/** If true, only languages with failed QA checks will be revalidated */
		failedOnly?: boolean | null;
	} | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	startedAt?: string | null;
	finishedAt?: string | null;
};

/** QA Check Revalidation Resource */
export type CrowdinQaCheckRevalidationResource = CrowdinResource & {
	data?: CrowdinQaCheckRevalidation | null;
};

export type CrowdinReactIntlFileFormatSettingsResponse = {
	/** Defines whether to split long texts into smaller text segments. Important! This option disables the possibility to upload existing translations for React intl files when enabled. */
	contentSegmentation?: boolean | null;
	/** Specifies whether custom segmentation rules are used. */
	customSegmentation?: boolean | null;
	/** File format export pattern. Defines file name and path in resulting translations bundle Note: Can't contain `: * ? " < > |` symbols */
	exportPattern?: string | null;
};

/** List References */
export type CrowdinReferenceCollectionResource = CrowdinCollectionResource & {
	data?: Array<CrowdinReferenceResource> | null;
	pagination?: CrowdinPagination | null;
};

/** Asset Reference Resource */
export type CrowdinReferenceResource = CrowdinResource & {
	data?: CrowdinReferenceResponseModel | null;
};

export type CrowdinReferenceResponseModel = {
	id?: number | null;
	name?: string | null;
	url?: string | null;
	user?: {
		id?: number | null;
		username?: string | null;
		fullName?: string | null;
		avatarUrl?: string | null;
	} | null;
	createdAt?: string | null;
	/** MIME type of the reference file */
	mimeType?: string | null;
};

export type CrowdinReportArchive = {
	id?: number | null;
	scopeType?: string | null;
	scopeId?: number | null;
	userId?: number | null;
	name?: string | null;
	scheme?: Record<string, CrowdinJsonValue> | null;
	status?: string | null;
	progress?: number | null;
	createdAt?: string | null;
	webUrl?: string | null;
};

/** Report Archive Collection Resource */
export type CrowdinReportArchiveCollectionResource =
	CrowdinCollectionResource & {
		data?: Array<CrowdinReportArchiveResource> | null;
		pagination?: CrowdinPagination | null;
	};

/** Report Archive Resource */
export type CrowdinReportArchiveResource = CrowdinResource & {
	data?: CrowdinReportArchive | null;
};

/** Generate Report Response Model */
export type CrowdinReportGenerate = {
	identifier?: string | null;
	status?: string | null;
	/** in percentages */
	progress?: number | null;
	attributes?: {
		format?: string | null;
		reportName?: string | null;
		schema?: Record<string, CrowdinJsonValue> | null;
	} | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	startedAt?: string | null;
	finishedAt?: string | null;
};

/** Report Resource */
export type CrowdinReportResource = CrowdinResource & {
	data?: CrowdinReportGenerate | null;
};

/** Report Settings Template Collection Resource */
export type CrowdinReportSettingsTemplateCollectionResource =
	CrowdinCollectionResource &
		CrowdinCollectionResource & {
			data?: Array<CrowdinReportSettingsTemplateResource> | null;
			pagination?: CrowdinPagination | null;
		};

/** Report Settings Template Resource */
export type CrowdinReportSettingsTemplateResource = CrowdinResource & {
	data?: CrowdinPEReportSettingsTemplate | null;
};

export type CrowdinReportsModule = CrowdinModule & {
	identifier?: string | null;
	scopes?: Record<string, CrowdinJsonValue> | null;
	iframe?: Record<string, CrowdinJsonValue> | null;
};

/** Base schema of resource container. Container is a wrapper object that contains payload in required `data` property and provides space for adding any other metadata. */
export type CrowdinResource = Record<string, CrowdinJsonValue>;

export type CrowdinResourceModule = CrowdinModule & {
	identifier?: string | null;
	scopes?: Record<string, CrowdinJsonValue> | null;
	iframe?: Record<string, CrowdinJsonValue> | null;
};

export type CrowdinRevision = {
	/** Number of the revision within the file, starting at `1` */
	id?: number | null;
	/** ID of the project. Get via [List Projects](#operation/api.projects.getMany) */
	projectId?: number | null;
	/** ID of the file. Get via [List Files](#operation/api.projects.files.getMany) */
	fileId?: number | null;
	/** Number of the revision whose content this revision restored. `null` when the revision was not created by a revert */
	restoreToRevision?: number | null;
	/** User who created the revision. All fields are `null` when the author is unknown, as for some older revisions */
	user?: {
		/** ID of the user */
		id?: number | null;
		/** Username of the user */
		username?: string | null;
		/** Full name of the user, or the username when the full name is not set */
		fullName?: string | null;
		/** URL of the user avatar */
		avatarUrl?: string | null;
	} | null;
	/** Strings and words the revision added, deleted and updated compared with the previous revision */
	info?: {
		added?: CrowdinRevisionInfo | null;
		deleted?: CrowdinRevisionInfo | null;
		updated?: CrowdinRevisionInfo | null;
	} | null;
	/** Date the revision was created, in ISO 8601 format */
	date?: string | null;
};

/** File Revision Collection Resource */
export type CrowdinRevisionCollectionResource = CrowdinCollectionResource &
	CrowdinCollectionResource & {
		data?: Array<CrowdinRevisionResource> | null;
		pagination?: CrowdinPagination | null;
	};

/** File Revision Resource */
export type CrowdinRevisionResource = CrowdinResource & {
	data?: CrowdinRevision | null;
};

export type CrowdinScreenshot = {
	id?: number | null;
	userId?: number | null;
	url?: string | null;
	webUrl?: string | null;
	name?: string | null;
	size?: {
		width?: number | null;
		height?: number | null;
	} | null;
	tagsCount?: number | null;
	tags?: Array<CrowdinScreenshotTag> | null;
	/** [DEPRECATED]. Use field `labelIds` instead. */
	labels?: Array<number> | null;
	labelIds?: Array<number> | null;
	createdAt?: string | null;
	updatedAt?: string | null;
};

/** Screenshot Collection Resource */
export type CrowdinScreenshotCollectionResource = CrowdinCollectionResource &
	CrowdinCollectionResource & {
		data?: Array<CrowdinScreenshotResource> | null;
		pagination?: CrowdinPagination | null;
	};

/** Screenshot Resource */
export type CrowdinScreenshotResource = CrowdinResource & {
	data?: CrowdinScreenshot | null;
};

export type CrowdinScreenshotTag = {
	id?: number | null;
	screenshotId?: number | null;
	stringId?: number | null;
	position?: CrowdinScreenshotTagPosition | null;
	createdAt?: string | null;
};

/** Position Response Model */
export type CrowdinScreenshotTagPosition = {
	x?: number | null;
	y?: number | null;
	width?: number | null;
	height?: number | null;
};

export type CrowdinSecurityLog = {
	id?: number | null;
	event?: string | null;
	info?: string | null;
	userId?: number | null;
	location?: string | null;
	ipAddress?: string | null;
	deviceName?: string | null;
	createdAt?: string | null;
};

/** Security Log Collection Resource */
export type CrowdinSecurityLogCollectionResource = CrowdinCollectionResource & {
	data?: Array<CrowdinSecurityLogResource> | null;
	pagination?: CrowdinPagination | null;
};

/** Security Logs Resource */
export type CrowdinSecurityLogResource = CrowdinResource & {
	data?: CrowdinSecurityLog | null;
};

export type CrowdinSegmentationImportOptionsResponseModel = {
	contentSegmentation?: boolean | null;
	customSegmentation?: boolean | null;
};

export type CrowdinSkippedInfo = {
	/** Translation is the same as the source string */
	translation_eq_source?: number | null;
	/** Did not pass QA checks */
	qa_check?: number | null;
	/** Hidden strings */
	hidden_strings?: number | null;
	/** AI responded with an error */
	ai_error?: number | null;
};

export type CrowdinSkippedQaCheckCategories = Record<string, CrowdinJsonValue>;

export type CrowdinSpreadsheetFileImportOptionsResponseModel = {
	importTranslations?: boolean | null;
	firstLineContainsHeader?: boolean | null;
	contentSegmentation?: boolean | null;
	customSegmentation?: boolean | null;
	scheme?: {
		identifier?: number | null;
		sourcePhrase?: number | null;
	} | null;
};

export type CrowdinStorage = {
	id?: number | null;
	fileName?: string | null;
};

/** Storage Collection Resource */
export type CrowdinStorageCollectionResource = CrowdinCollectionResource &
	CrowdinCollectionResource & {
		data?: Array<CrowdinStorageResource> | null;
		pagination?: CrowdinPagination | null;
	};

/** Storage Resource */
export type CrowdinStorageResource = CrowdinResource & {
	data?: CrowdinStorage | null;
};

export type CrowdinString = {
	id?: number | null;
	projectId?: number | null;
	branchId?: number | null;
	identifier?: string | null;
	text?: (string | Record<string, CrowdinJsonValue>) | null;
	type?: string | null;
	context?: string | null;
	maxLength?: number | null;
	isHidden?: boolean | null;
	isDuplicate?: boolean | null;
	masterStringId?: number | null;
	/** Use fields `type` and `text` instead */
	hasPlurals?: boolean | null;
	/** Use field `type` instead */
	isIcu?: boolean | null;
	labelIds?: Array<number> | null;
	webUrl?: string | null;
	createdAt?: string | null;
	updatedAt?: string | null;
};

/** Approval for string translations */
export type CrowdinStringApproval = CrowdinApproval &
	CrowdinApproval & {
		/** String Identifier. Get via [List Strings](#operation/api.projects.strings.getMany) */
		stringId?: number | null;
	};

export type CrowdinStringBasedBranch = {
	id?: number | null;
	projectId?: number | null;
	name?: string | null;
	title?: string | null;
	createdAt?: string | null;
	updatedAt?: string | null;
};

export type CrowdinStringBasedBranchMerge = {
	identifier?: string | null;
	status?: string | null;
	/** in percentages */
	progress?: number | null;
	attributes?: {
		sourceBranchId?: number | null;
		deleteAfterMerge?: boolean | null;
		acceptSourceChanges?: boolean | null;
		dryRun?: boolean | null;
	} | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	startedAt?: string | null;
	finishedAt?: string | null;
};

/** Branch Merge Resource */
export type CrowdinStringBasedBranchMergeResource =
	CrowdinStringBasedResource & {
		data?: CrowdinStringBasedBranchMerge | null;
	};

export type CrowdinStringBasedBranchMergeSummary = {
	status?: string | null;
	sourceBranchId?: number | null;
	targetBranchId?: number | null;
	dryRun?: boolean | null;
	acceptSourceChanges?: boolean | null;
	details?: Record<string, CrowdinJsonValue> | null;
};

/** Branch Merge Summary Resource */
export type CrowdinStringBasedBranchMergeSummaryResource =
	CrowdinStringBasedResource & {
		data?: CrowdinStringBasedBranchMergeSummary | null;
	};

/** Branch Resource */
export type CrowdinStringBasedBranchResource = CrowdinResource & {
	data?: CrowdinStringBasedProjectBranch | null;
};

/** Clone Branch Resource */
export type CrowdinStringBasedCloneBranchResource =
	CrowdinStringBasedResource & {
		data?: CrowdinStringBasedCloneBranchResponseModel | null;
	};

export type CrowdinStringBasedCloneBranchResponseModel = {
	identifier?: string | null;
	status?: string | null;
	/** in percentages */
	progress?: number | null;
	attributes?: Record<string, CrowdinJsonValue> | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	startedAt?: string | null;
	finishedAt?: string | null;
};

/** Base schema of resource container. Container is a wrapper object that contains payload in required `data` property and provides space for adding any other metadata. */
export type CrowdinStringBasedCollectionResource = CrowdinStringBasedResource;

/** Class DistributionResponseModel */
export type CrowdinStringBasedDistribution = {
	hash?: string | null;
	manifestUrl?: string | null;
	name?: string | null;
	bundleIds?: Array<number> | null;
	createdAt?: string | null;
	/** in UTC */
	updatedAt?: string | null;
};

export type CrowdinStringBasedOtherFilesStringBasedImportOptions = {
	/** Defines whether to split long texts into smaller text segments. Only for __android__, __arb__, __macosx__, __json__, __xlsx__, __csv__, __xliff13__, __xliff_two4__ files. __Note:__ When Content segmentation is enabled, the translation upload is handled by an experimental machine learning… */
	contentSegmentation?: boolean | null;
	/** Storage Identifier. Get via [List Storages](#operation/api.storages.getMany). Storage identifier of the SRX segmentation rules file. Read more about [Custom Segmentation](https://support.crowdin.com/custom-segmentation/#segmentation-examples). */
	srxStorageId?: number | null;
};

/** Pagination Response Model */
export type CrowdinStringBasedPagination = {
	offset?: number | null;
	limit?: number | null;
};

export type CrowdinStringBasedProjectBranch = CrowdinBranch & {
	isProtected?: boolean | null;
};

/** Base schema of resource container. Container is a wrapper object that contains payload in required `data` property and provides space for adding any other metadata. */
export type CrowdinStringBasedResource = Record<string, CrowdinJsonValue>;

export type CrowdinStringBasedString = {
	id?: number | null;
	projectId?: number | null;
	branchId?: number | null;
	identifier?: string | null;
	text?: (string | Record<string, CrowdinJsonValue>) | null;
	type?: string | null;
	context?: string | null;
	maxLength?: number | null;
	isHidden?: boolean | null;
	isDuplicate?: boolean | null;
	masterStringId?: number | null;
	/** Use fields `type` and `text` instead */
	hasPlurals?: boolean | null;
	/** Use field `type` instead */
	isIcu?: boolean | null;
	labelIds?: Array<number> | null;
	webUrl?: string | null;
	createdAt?: string | null;
	updatedAt?: string | null;
};

/** Branch Collection Resource */
export type CrowdinStringBasedStringBasedBranchCollectionResource =
	CrowdinStringBasedCollectionResource &
		CrowdinStringBasedCollectionResource & {
			data?: Array<CrowdinStringBasedStringBasedBranchResource> | null;
			pagination?: CrowdinStringBasedPagination | null;
		};

/** Branch Resource */
export type CrowdinStringBasedStringBasedBranchResource =
	CrowdinStringBasedResource & {
		data?: CrowdinStringBasedStringBasedProjectBranch | null;
	};

export type CrowdinStringBasedStringBasedFileUploadOptions =
	| CrowdinStringBasedStringBasedSpreadsheetFileUploadOptions
	| CrowdinStringBasedStringBasedStringCatalogImportOptions
	| CrowdinStringBasedOtherFilesStringBasedImportOptions;

export type CrowdinStringBasedStringBasedProjectBranch =
	CrowdinStringBasedBranch & {
		isProtected?: boolean | null;
	};

export type CrowdinStringBasedStringBasedSpreadsheetFileUploadOptions = {
	scheme?: CrowdinStringBasedStringBasedSpreadsheetFileUploadSchema | null;
};

/** Defines data columns mapping. The column numbering starts at 0 */
export type CrowdinStringBasedStringBasedSpreadsheetFileUploadSchema = {
	/** Defines empty column */
	none?: number | null;
	/** Defines identifier column number */
	identifier?: number | null;
	/** Defines source phrase column number */
	sourcePhrase?: number | null;
	/** Defines source or translation column number */
	sourceOrTranslation?: number | null;
	/** Defines translation column number */
	translation?: number | null;
	/** Defines context column number */
	context?: number | null;
	/** Defines visible status `yes` as show and `no` as hidden */
	translatable?: number | null;
};

export type CrowdinStringBasedStringBasedStringCatalogImportOptions = {
	/** Determines whether to import the key as source string if it does not exist. */
	importKeyAsSource?: boolean | null;
	/** Defines whether to import translations from the file */
	importTranslations?: boolean | null;
};

/** String Upload Resource */
export type CrowdinStringBasedStringBasedStringUploadResource =
	CrowdinStringBasedResource & {
		data?: CrowdinStringBasedStringUploadResponseModel | null;
	};

export type CrowdinStringBasedStringUploadResponseModel = {
	identifier?: string | null;
	status?: string | null;
	/** in percentages */
	progress?: number | null;
	attributes?: {
		branchId?: number | null;
		storageId?: number | null;
		fileType?: string | null;
		parserVersion?: number | null;
		labelIds?: Array<number> | null;
		updateStrings?: boolean | null;
		cleanupMode?: boolean | null;
		importOptions?: CrowdinStringBasedStringBasedFileUploadOptions | null;
		updateOption?: string | null;
	} | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	startedAt?: string | null;
	finishedAt?: string | null;
};

export type CrowdinStringCatalogFileImportOptionsResponseModel = {
	importKeyAsSource?: boolean | null;
	importTranslations?: boolean | null;
};

/** String Comment Response Model */
export type CrowdinStringComment = CrowdinBaseComment & {
	/** String ID */
	stringId?: number | null;
	/** String object */
	string?: {
		/** String ID */
		id?: number | null;
		/** String text */
		text?: string | null;
		/** String type */
		type?: string | null;
		/** Use fields `type` and `text` instead */
		hasPlurals?: boolean | null;
		/** Use field `type` instead */
		isIcu?: boolean | null;
		/** String context */
		context?: string | null;
		/** File ID */
		fileId?: number | null;
	} | null;
};

/** String Comment Collection Resource */
export type CrowdinStringCommentCollectionResource = CrowdinCollectionResource &
	CrowdinCollectionResource & {
		data?: Array<
			CrowdinStringCommentResource | CrowdinAssetCommentResource
		> | null;
		pagination?: CrowdinPagination | null;
	};

/** String Comment Resource */
export type CrowdinStringCommentResource = CrowdinResource & {
	data?: CrowdinStringComment | null;
};

/** String Comment Collection Resource */
export type CrowdinStringCommentUpdatedCollectionResource =
	CrowdinCollectionResource &
		CrowdinCollectionResource & {
			data?: Array<
				CrowdinStringCommentResource | CrowdinAssetCommentResource
			> | null;
		};

export type CrowdinStringReplacement = {
	/** ID of the replacement */
	identifier?: string | null;
	/** Replacement status. One of: `created`, `in_progress`, `failed`, `finished` */
	status?: string | null;
	/** Replacement progress in percent */
	progress?: number | null;
	/** Parameters the replacement was started with */
	attributes?: {
		/** Text to find */
		text?: string | null;
		/** Text that replaces every match */
		replaceWith?: string | null;
		/** How the text is matched. One of: `phrase`, `allWords`, `entireText` */
		matchMode?: string | null;
		/** If `true`, the letter case must match */
		caseSensitive?: boolean | null;
		/** Files the replacement is limited to. Empty when not limited to files */
		fileIds?: Array<number> | null;
		/** Directories the replacement is limited to. Empty when not limited to directories */
		directoryIds?: Array<number> | null;
		/** Branches the replacement is limited to. Empty when not limited to branches */
		branchIds?: Array<number> | null;
		/** Strings the replacement is limited to. Empty for all matching strings */
		stringIds?: Array<number> | null;
		/** What happens to the translations of the changed strings. One of: `keep_translations_and_approvals`, `keep_translations`, `clear_translations_and_approvals` */
		updateOption?: string | null;
		/** If `true`, no string is changed */
		dryRun?: boolean | null;
	} | null;
	/** Date the replacement was requested, in ISO 8601 format */
	createdAt?: string | null;
	/** Date the replacement status or progress last changed, in ISO 8601 format */
	updatedAt?: string | null;
	/** Date the replacement started, in ISO 8601 format. `null` while it waits in the queue */
	startedAt?: string | null;
	/** Date the replacement finished, in ISO 8601 format. `null` until it finishes */
	finishedAt?: string | null;
};

export type CrowdinStringReplacementMatch = {
	/** ID of the matched source string. Pass it in `stringIds` to replace only the chosen matches */
	stringId?: number | null;
	/** Current text of the string, for a dry run. `null` for a real run, because the text before the replacement is not stored */
	text?: string | null;
	/** For a dry run, the text the replacement would produce from the current text. For a real run, the current text of the string */
	replacedText?: string | null;
};

export type CrowdinStringReplacementMatchCollectionResource =
	CrowdinCollectionResource &
		CrowdinCollectionResource & {
			data?: Array<CrowdinStringReplacementMatchResource> | null;
			pagination?: CrowdinPagination | null;
		};

export type CrowdinStringReplacementMatchResource = CrowdinResource & {
	data?: CrowdinStringReplacementMatch | null;
};

export type CrowdinStringReplacementResource = CrowdinResource & {
	data?: CrowdinStringReplacement | null;
};

export type CrowdinStringReplacementSummary = {
	/** If `true`, the replacement only found the matches and changed nothing */
	dryRun?: boolean | null;
	/** Replacement status. One of: `created`, `in_progress`, `failed`, `finished`. The counters are final once the status is `finished` */
	status?: string | null;
	/** Counters of the replacement. Every matched string is either replaced or counted in one of the `skipped` counters. In a dry run, nothing is replaced, and the matched strings that are not skipped are the ones a real run would change */
	details?: {
		/** Number of strings found by the search. A string whose text the replacement would leave unchanged is not counted */
		matched?: number | null;
		/** Number of strings changed, listed by [List String Replacement Matches](#operation/api.projects.strings.replacements.matches.getMany). Always `0` for a dry run */
		replaced?: number | null;
		/** Number of strings skipped because their branch is protected. Only branches of string-based projects can be protected, so it is always `0` in file-based projects */
		skippedProtected?: number | null;
		/** Number of strings skipped because their file cannot be edited online, for example a file with segmentation or SRX rules, or because their file could not be updated */
		skippedUnsupported?: number | null;
	} | null;
};

export type CrowdinStringReplacementSummaryResource = CrowdinResource & {
	data?: CrowdinStringReplacementSummary | null;
};

export type CrowdinStringTranslation = CrowdinBaseTranslation &
	CrowdinTranslationProviderInfo &
	CrowdinBaseTranslation & {
		/** Translation text */
		text?: string | null;
		/** plural category name */
		pluralCategoryName?: string | null;
	};

/** String Translation Resource */
export type CrowdinStringTranslationResource = CrowdinResource & {
	data?: CrowdinStringTranslation | null;
};

export type CrowdinStyleGuide = {
	id?: number | null;
	name?: string | null;
	aiInstructions?: string | null;
	userId?: number | null;
	languageIds?: Array<string> | null;
	projectIds?: Array<number> | null;
	/** Whether style guide should be shared to all projects within the account */
	isShared?: boolean | null;
	downloadLink?: string | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	/** IDs of managers who can manage this resource. The resource owner sees all managers; a manager sees only their own ID. Other users get an empty list. Pending invitations aren't included. Get via [List Managers](#operation/api.managers.getMany) */
	managerIds?: Array<number> | null;
	webUrl?: string | null;
};

export type CrowdinSystemStringsExporterSettings = {
	id?: number | null;
	format?: string | null;
	/** Defines file format settings */
	settings?:
		| (
				| CrowdinAndroidstringExporterSettingsResponse
				| CrowdinMacOSXstringExporterSettingsResponse
				| CrowdinXliffStringExporterSettingsResponse
		  )
		| null;
	createdAt?: string | null;
	updatedAt?: string | null;
};

/** File Format Settings Collection Resource */
export type CrowdinSystemStringsExporterSettingsCollectionResource =
	CrowdinCollectionResource &
		CrowdinCollectionResource & {
			data?: Array<CrowdinSystemStringsExporterSettingsResource> | null;
			pagination?: CrowdinPagination | null;
		};

/** Strings exporter Settings Resource */
export type CrowdinSystemStringsExporterSettingsResource = CrowdinResource & {
	data?: CrowdinSystemStringsExporterSettings | null;
};

/** Screenshot tag Collection Resource */
export type CrowdinTagCollectionResource = CrowdinCollectionResource &
	CrowdinCollectionResource & {
		data?: Array<CrowdinTagResource> | null;
		pagination?: CrowdinPagination | null;
	};

/** Tag Resource */
export type CrowdinTagResource = CrowdinResource & {
	data?: CrowdinScreenshotTag | null;
};

/** Target Language */
export type CrowdinTargetLanguage = {
	id?: string | null;
	files?: Array<{
		id?: string | null;
		statistics?: {
			phrases?: number | null;
			words?: number | null;
		} | null;
	}> | null;
	skipped?: CrowdinSkippedInfo | null;
	skippedQaCheckCategories?: CrowdinSkippedQaCheckCategories | null;
};

export type CrowdinTask = {
	id?: number | null;
	projectId?: number | null;
	creatorId?: number | null;
	type?: number | null;
	status?: string | null;
	title?: string | null;
	batchId?: number | null;
	assignees?: Array<CrowdinTaskAssignee> | null;
	assignedTeams?: Array<CrowdinTaskAssignedTeam> | null;
	progress?: CrowdinTaskProgress | null;
	translateProgress?: CrowdinTaskTranslateProgress | null;
	sourceLanguageId?: string | null;
	targetLanguageId?: string | null;
	description?: CrowdinJsonValue | null;
	translationUrl?: string | null;
	/** Number of words currently in the task */
	wordsCount?: number | null;
	/** Number of words when the task was created. Preserved when source strings are later removed. */
	originalWordsCount?: number | null;
	commentsCount?: number | null;
	/** in UTC */
	deadline?: string | null;
	/** in UTC */
	startedAt?: string | null;
	/** in UTC */
	resolvedAt?: string | null;
	timeRange?: string | null;
	translationsUpdatedTimeRange?: string | null;
	workflowStepId?: number | null;
	buyUrl?: string | null;
	/** in UTC */
	createdAt?: string | null;
	/** in UTC */
	updatedAt?: string | null;
	sourceLanguage?: CrowdinLanguage | null;
	targetLanguages?: Array<CrowdinLanguage> | null;
	labelIds?: Array<number> | null;
	labelMatchRule?: string | null;
	excludeLabelIds?: Array<number> | null;
	excludeLabelMatchRule?: string | null;
	precedingTaskId?: number | null;
	estimatedCost?: CrowdinEstimatedTaskCost | null;
	actualCost?: CrowdinActualTaskCost | null;
	generateCostEstimate?: boolean | null;
	generateTranslationCost?: boolean | null;
	reportSettingsTemplateId?: number | null;
	webUrl?: string | null;
};

export type CrowdinTaskAssignedTeam = {
	id?: number | null;
	wordsCount?: number | null;
	timeSpent?: number | null;
};

export type CrowdinTaskAssignee = {
	id?: number | null;
	username?: string | null;
	fullName?: string | null;
	avatarUrl?: string | null;
	wordsCount?: number | null;
	wordsLeft?: number | null;
	timeSpent?: number | null;
};

/** Task Comment Response Model */
export type CrowdinTaskComment = {
	id?: number | null;
	userId?: number | null;
	taskId?: number | null;
	text?: string | null;
	timeSpent?: number | null;
	/** in UTC */
	createdAt?: string | null;
	/** in UTC */
	updatedAt?: string | null;
};

/** Task Comment Collection Resource */
export type CrowdinTaskCommentCollectionResource = CrowdinCollectionResource &
	CrowdinCollectionResource & {
		data?: Array<CrowdinTaskCommentResource> | null;
		pagination?: CrowdinPagination | null;
	};

/** Task Statistic Resource */
export type CrowdinTaskCommentResource = CrowdinResource & {
	data?: CrowdinTaskComment | null;
};

export type CrowdinTaskCost = {
	cost?: number | null;
	/** in UTC */
	date?: string | null;
	currency?: string | null;
};

export type CrowdinTaskProgress = {
	total?: number | null;
	done?: number | null;
	percent?: number | null;
};

export type CrowdinTaskSettingsTemplate = {
	id?: number | null;
	/** Template name */
	name?: string | null;
	config?: CrowdinTaskSettingsTemplateConfig | null;
	createdAt?: string | null;
	updatedAt?: string | null;
};

/** Task Settings Template Collection Resource */
export type CrowdinTaskSettingsTemplateCollectionResource =
	CrowdinCollectionResource &
		CrowdinCollectionResource & {
			data?: Array<CrowdinTaskSettingsTemplateResource> | null;
			pagination?: CrowdinPagination | null;
		};

/** Task Settings Template Resource */
export type CrowdinTaskSettingsTemplateResource = CrowdinResource & {
	data?: CrowdinTaskSettingsTemplate | null;
};

/** Is set for some type of vendor tasks, nullable otherwise */
export type CrowdinTaskTranslateProgress = CrowdinTaskProgress;

export type CrowdinTerm = {
	id?: number | null;
	userId?: number | null;
	glossaryId?: number | null;
	languageId?: string | null;
	text?: string | null;
	description?: string | null;
	partOfSpeech?: string | null;
	status?: string | null;
	type?: string | null;
	gender?: string | null;
	note?: string | null;
	url?: string | null;
	conceptId?: number | null;
	lemma?: string | null;
	/** UTC timezone */
	createdAt?: string | null;
	/** UTC timezone */
	updatedAt?: string | null;
	/** Link to the concept of the term in the web interface */
	webUrl?: string | null;
};

export type CrowdinTm = {
	id?: number | null;
	userId?: number | null;
	name?: string | null;
	languageId?: string | null;
	languageIds?: Array<string> | null;
	/** Translation units count */
	segmentsCount?: number | null;
	defaultProjectIds?: Array<number> | null;
	projectIds?: Array<number> | null;
	/** Whether TM should be shared to all projects within the account */
	isShared?: boolean | null;
	createdAt?: string | null;
	/** IDs of managers who can manage this resource. The resource owner sees all managers; a manager sees only their own ID. Other users get an empty list. Pending invitations aren't included. Get via [List Managers](#operation/api.managers.getMany) */
	managerIds?: Array<number> | null;
	webUrl?: string | null;
};

export type CrowdinTmConcordance = {
	id?: number | null;
	name?: string | null;
};

export type CrowdinTmConcordanceResult = {
	tm?: CrowdinTmConcordance | null;
	recordId?: number | null;
	source?: string | null;
	target?: string | null;
	relevant?: number | null;
	substituted?: string | null;
	updatedAt?: string | null;
};

/** TM Concordance Result Collection Resource */
export type CrowdinTmConcordanceResultCollectionResource =
	CrowdinCollectionResource &
		CrowdinCollectionResource & {
			data?: Array<CrowdinTmConcordanceResultResource> | null;
			pagination?: CrowdinPagination | null;
		};

/** TM Concordance Result Resource */
export type CrowdinTmConcordanceResultResource = CrowdinResource & {
	data?: CrowdinTmConcordanceResult | null;
};

export type CrowdinTmExport = {
	identifier?: string | null;
	status?: string | null;
	/** in percentages */
	progress?: number | null;
	attributes?: {
		sourceLanguageId?: string | null;
		targetLanguageId?: string | null;
		format?: string | null;
	} | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	startedAt?: string | null;
	finishedAt?: string | null;
};

/** Tm Export Resource */
export type CrowdinTmExportResource = CrowdinResource & {
	data?: CrowdinTmExport | null;
};

export type CrowdinTmImport = {
	identifier?: string | null;
	status?: string | null;
	/** in percentages */
	progress?: number | null;
	attributes?: {
		tmId?: number | null;
		storageId?: number | null;
		firstLineContainsHeader?: boolean | null;
		scheme?: {
			en?: number | null;
			de?: number | null;
		} | null;
	} | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	startedAt?: string | null;
	finishedAt?: string | null;
};

/** Tm Import Resource */
export type CrowdinTmImportResource = CrowdinResource & {
	data?: CrowdinTmImport | null;
};

/** Translates only new strings. Changing this setting or adding a target language does not translate existing strings; use [Apply Auto-Translation](#operation/api.projects.pre-translations.post) for them. */
export type CrowdinTmPreTranslateProjectSettings = {
	enabled?: boolean | null;
	autoApproveOption?: string | null;
	minimumMatchRatio?: string | null;
};

export type CrowdinTmSegment = {
	/** Segment Identifier */
	id?: number | null;
	/** Segment Records */
	records?: CrowdinTmSegmentRecord | null;
	/** Link to the segment in the web interface */
	webUrl?: string | null;
};

/** Tm Segment Collection Resource */
export type CrowdinTmSegmentCollectionResource = CrowdinCollectionResource &
	CrowdinCollectionResource & {
		data?: Array<CrowdinTmSegmentResource> | null;
		pagination?: CrowdinPagination | null;
	};

export type CrowdinTmSegmentRecord = Array<{
	/** Record Identifier */
	id?: number | null;
	/** Language Identifier */
	languageId?: string | null;
	/** Record text */
	text?: string | null;
	/** Count usage of segment record */
	usageCount?: number | null;
	/** Creator User Identifier */
	createdBy?: number | null;
	/** Redactor User Identifier */
	updatedBy?: number | null;
	/** Date in UTC, ISO 8601 */
	createdAt?: string | null;
	/** Date in UTC, ISO 8601 */
	updatedAt?: string | null;
}>;

/** Tm Segment Resource */
export type CrowdinTmSegmentResource = CrowdinResource & {
	data?: CrowdinTmSegment | null;
};

/** Tm Segment Updated Collection Resource */
export type CrowdinTmSegmentUpdatedCollectionResource =
	CrowdinCollectionResource &
		CrowdinCollectionResource & {
			data?: Array<CrowdinTmSegmentResource> | null;
		};

export type CrowdinToolsModule = CrowdinModule & {
	identifier?: string | null;
	scopes?: Record<string, CrowdinJsonValue> | null;
	iframe?: Record<string, CrowdinJsonValue> | null;
};

export type CrowdinTranslationAlignment = {
	words?: Array<CrowdinWordAlignments> | null;
};

/** Translation Alignment Resource */
export type CrowdinTranslationAlignmentResource = CrowdinResource & {
	data?: CrowdinTranslationAlignment | null;
};

/** List Translation Approvals */
export type CrowdinTranslationApprovalCollectionResource =
	CrowdinCollectionResource &
		CrowdinCollectionResource & {
			data?: Array<CrowdinTranslationApprovalResource> | null;
			pagination?: CrowdinPagination | null;
		};

/** Translation Approval Resource */
export type CrowdinTranslationApprovalResource = CrowdinResource & {
	data?: (CrowdinStringApproval | CrowdinAssetApproval) | null;
};

/** Translation Approval Collection Resource */
export type CrowdinTranslationApprovalUpdatedCollectionResource =
	CrowdinCollectionResource &
		CrowdinCollectionResource & {
			data?: Array<CrowdinTranslationApprovalResource> | null;
		};

/** A list of Translations for a String. */
export type CrowdinTranslationCollectionResource = CrowdinCollectionResource &
	CrowdinCollectionResource & {
		data?: Array<CrowdinTranslationResource> | null;
		pagination?: CrowdinPagination | null;
	};

/** Translation Import Report */
export type CrowdinTranslationImportReport = {
	languages?: Array<{
		id?: string | null;
		files?: Array<{
			id?: string | null;
			statistics?: {
				phrases?: number | null;
				words?: number | null;
			} | null;
		}> | null;
		skipped?: {
			translationEqSource?: number | null;
			hiddenStrings?: number | null;
			qaCheck?: number | null;
		} | null;
		skippedQaCheckCategories?: Record<string, CrowdinJsonValue> | null;
	}> | null;
};

/** Translation Import Report Resource */
export type CrowdinTranslationImportReportResource = CrowdinResource & {
	data?: CrowdinTranslationImportReport | null;
};

export type CrowdinTranslationProviderInfo = {
	/** Translation Provider. `null` when the translation was added manually */
	provider?: string | null;
	/** Provider specific identifier: a TM for `tm`, an AI Prompt for `ai`, an MT engine for machine translation providers. `null` when the translation was added manually or without a specific provider entity */
	providerId?: number | null;
	/** If `true`, the translation was added by Auto-Translation */
	isPreTranslated?: boolean | null;
	/** Translation Memory match rate in percent (40–100) recorded when the translation was added — set for manually added translations too. `null` when no TM match was available */
	matchRate?: number | null;
	/** Translation Memory match type. One of: `perfect` (text and context match), `exact` (text match only), `fuzzy` (partial match). `null` when no TM match was available */
	matchType?: string | null;
};

/** QaCheck Validate Response Model */
export type CrowdinTranslationQaCheckValidate = {
	stringId?: number | null;
	languageId?: string | null;
	category?: string | null;
	categoryDescription?: string | null;
	validation?: string | null;
	validationDescription?: string | null;
	pluralId?: number | null;
	pluralCategoryName?: string | null;
	text?: string | null;
	translation?: string | null;
};

/** QaCheck Validate Collection Resource */
export type CrowdinTranslationQaCheckValidateCollectionResource =
	CrowdinCollectionResource &
		CrowdinCollectionResource & {
			data?: Array<CrowdinTranslationQaCheckValidateResource> | null;
			pagination?: CrowdinPagination | null;
		};

/** QaCheck Validate Resource */
export type CrowdinTranslationQaCheckValidateResource = CrowdinResource & {
	data?: CrowdinTranslationQaCheckValidate | null;
};

export type CrowdinTranslationReplacement = {
	/** ID of the replacement */
	identifier?: string | null;
	/** Replacement status. One of: `created`, `in_progress`, `failed`, `finished` */
	status?: string | null;
	/** Replacement progress in percent */
	progress?: number | null;
	/** Parameters the replacement was started with */
	attributes?: {
		/** Text to find */
		text?: string | null;
		/** Text that replaces every match */
		replaceWith?: string | null;
		/** How the text is matched. One of: `phrase`, `allWords`, `entireText` */
		matchMode?: string | null;
		/** If `true`, the letter case must match */
		caseSensitive?: boolean | null;
		/** Target languages of the replacement */
		languageIds?: Array<string> | null;
		/** Files the replacement is limited to. Empty when not limited to files */
		fileIds?: Array<number> | null;
		/** Directories the replacement is limited to. Empty when not limited to directories */
		directoryIds?: Array<number> | null;
		/** Branches the replacement is limited to. Empty when not limited to branches */
		branchIds?: Array<number> | null;
		/** Task the replacement is limited to. `null` when not limited to a task */
		taskId?: number | null;
		/** Labels the replacement is limited to. Empty when not limited by labels */
		labelIds?: Array<number> | null;
		/** How a string is matched against `labelIds`. One of: `all`, `any` */
		labelMatchRule?: string | null;
		/** Translations the replacement is limited to. Empty for all matching translations */
		translationIds?: Array<number> | null;
		/** If `true`, no translation is changed */
		dryRun?: boolean | null;
	} | null;
	/** Date the replacement was requested, in ISO 8601 format */
	createdAt?: string | null;
	/** Date the replacement status or progress last changed, in ISO 8601 format */
	updatedAt?: string | null;
	/** Date the replacement started, in ISO 8601 format. `null` while it waits in the queue */
	startedAt?: string | null;
	/** Date the replacement finished, in ISO 8601 format. `null` until it finishes */
	finishedAt?: string | null;
};

export type CrowdinTranslationReplacementMatch = {
	/** ID of the matched translation. Pass it in `translationIds` to replace only the chosen matches */
	translationId?: number | null;
	/** ID of the source string the translation belongs to */
	stringId?: number | null;
	/** ID of the target language of the translation */
	languageId?: string | null;
	/** For a dry run, the current text of the translation. For a real run, the text before the replacement, or `null` once the replacement is reverted */
	text?: string | null;
	/** For a dry run, the text the replacement would produce from the current text. For a real run, the current text of the translation */
	replacedText?: string | null;
};

export type CrowdinTranslationReplacementMatchCollectionResource =
	CrowdinCollectionResource &
		CrowdinCollectionResource & {
			data?: Array<CrowdinTranslationReplacementMatchResource> | null;
			pagination?: CrowdinPagination | null;
		};

export type CrowdinTranslationReplacementMatchResource = CrowdinResource & {
	data?: CrowdinTranslationReplacementMatch | null;
};

export type CrowdinTranslationReplacementResource = CrowdinResource & {
	data?: CrowdinTranslationReplacement | null;
};

export type CrowdinTranslationReplacementRevert = {
	/** ID of the revert */
	identifier?: string | null;
	/** Revert status. One of: `created`, `in_progress`, `failed`, `finished` */
	status?: string | null;
	/** Revert progress in percent */
	progress?: number | null;
	/** Parameters the revert was started with */
	attributes?: {
		/** ID of the reverted replacement */
		replacementId?: string | null;
	} | null;
	/** Date the revert was requested, in ISO 8601 format */
	createdAt?: string | null;
	/** Date the revert status or progress last changed, in ISO 8601 format */
	updatedAt?: string | null;
	/** Date the revert started, in ISO 8601 format. `null` while it waits in the queue */
	startedAt?: string | null;
	/** Date the revert finished, in ISO 8601 format. `null` until it finishes */
	finishedAt?: string | null;
};

export type CrowdinTranslationReplacementRevertCollectionResource =
	CrowdinCollectionResource &
		CrowdinCollectionResource & {
			data?: Array<CrowdinTranslationReplacementRevertResource> | null;
			pagination?: CrowdinPagination | null;
		};

export type CrowdinTranslationReplacementRevertResource = CrowdinResource & {
	data?: CrowdinTranslationReplacementRevert | null;
};

export type CrowdinTranslationReplacementRevertSummary = {
	/** Revert status. One of: `created`, `in_progress`, `failed`, `finished`. The counters are final once the status is `finished` */
	status?: string | null;
	/** Counters of the revert. Every translation the replacement changed is either reverted or skipped, so once the revert finishes, `reverted` plus `skipped` equals `replaced` of [Get Translation Replacement Summary](#operation/api.projects.translations.replacements.summary.get) */
	details?: {
		/** Number of translations restored to their text before the replacement */
		reverted?: number | null;
		/** Number of translations left as they are because they were changed or deleted after the replacement, for example by an undo */
		skipped?: number | null;
	} | null;
};

export type CrowdinTranslationReplacementRevertSummaryResource =
	CrowdinResource & {
		data?: CrowdinTranslationReplacementRevertSummary | null;
	};

export type CrowdinTranslationReplacementSummary = {
	/** If `true`, the replacement only found the matches and changed nothing */
	dryRun?: boolean | null;
	/** Replacement status. One of: `created`, `in_progress`, `failed`, `finished`. The counters are final once the status is `finished` */
	status?: string | null;
	/** Counters of the replacement. Every matched translation is either replaced or counted in one of the `skipped` counters. In a dry run, nothing is replaced, and the matched translations that are not skipped are the ones a real run would change */
	details?: {
		/** Number of translations found by the search. A translation whose text the replacement would leave unchanged is not counted */
		matched?: number | null;
		/** Number of translations changed, listed by [List Translation Replacement Matches](#operation/api.projects.translations.replacements.matches.getMany). Always `0` for a dry run */
		replaced?: number | null;
		/** Number of translations skipped because the branch of their string is protected. Only branches of string-based projects can be protected, so it is always `0` in file-based projects */
		skippedProtected?: number | null;
		/** Number of translations skipped because the replacement would leave them empty */
		skippedEmpty?: number | null;
		/** Number of translations skipped because their new text failed a QA check that blocks saving. Always `0` for a dry run, which runs no QA checks */
		skippedQaIssues?: number | null;
	} | null;
};

export type CrowdinTranslationReplacementSummaryResource = CrowdinResource & {
	data?: CrowdinTranslationReplacementSummary | null;
};

/** Translation Resource (can be either string or asset translation) */
export type CrowdinTranslationResource =
	| CrowdinStringTranslationResource
	| CrowdinAssetTranslationResource;

/** Translation Approval Collection Resource */
export type CrowdinTranslationUpdatedCollectionResource =
	CrowdinCollectionResource &
		CrowdinCollectionResource & {
			data?: Array<CrowdinTranslationResource> | null;
		};

/** List Translation Votes */
export type CrowdinTranslationVoteCollectionResource =
	CrowdinCollectionResource &
		CrowdinCollectionResource & {
			data?: Array<CrowdinTranslationVoteResource> | null;
			pagination?: CrowdinPagination | null;
		};

/** Translation Vote Resource */
export type CrowdinTranslationVoteResource = CrowdinResource & {
	data?: CrowdinVote | null;
};

export type CrowdinTxtFileFormatSettingsResponse = {
	/** Specifies whether custom segmentation rules are used. */
	customSegmentation?: boolean | null;
	/** File format export pattern. Defines file name and path in resulting translations bundle Note: Can't contain `: * ? " < > |` symbols */
	exportPattern?: string | null;
};

/** List Users */
export type CrowdinUserCollectionResource = CrowdinCollectionResource &
	CrowdinCollectionResource & {
		data?: Array<CrowdinCrowdinUserResource> | null;
		pagination?: Array<CrowdinPagination> | null;
	};

export type CrowdinUserPEReportSettingsTemplate = {
	id?: number | null;
	/** Template name */
	name?: string | null;
	/** Defines report currency */
	currency?: string | null;
	/** Defines report unit */
	unit?: string | null;
	/** Defines report config */
	config?: CrowdinUserPostEditReportSettingsTemplateConfig | null;
	createdAt?: string | null;
	updatedAt?: string | null;
};

/** User Report Settings Template Collection Resource */
export type CrowdinUserReportSettingsTemplateCollectionResource =
	CrowdinCollectionResource & {
		data?: Array<CrowdinUserReportSettingsTemplateResource> | null;
		pagination?: CrowdinPagination | null;
	};

/** User Report Settings Template Resource */
export type CrowdinUserReportSettingsTemplateResource = CrowdinResource & {
	data?: CrowdinUserPEReportSettingsTemplate | null;
};

export type CrowdinUserTask = CrowdinTask & {
	isArchived?: boolean | null;
};

export type CrowdinVdfFileFormatSettingsResponse = {
	/** Defines whether to convert placeholders to the ICU MessageFormat syntax. */
	convertIcu?: boolean | null;
	/** Defines whether to append _gender suffix to variable names when converting gender ICU to ICU MessageFormat. __Note:__ Can be enabled only when `convertIcu` is `true`. */
	addGenderArgument?: boolean | null;
	/** File format export pattern. Defines file name and path in resulting translations bundle Note: Can't contain `: * ? " < > |` symbols */
	exportPattern?: string | null;
};

export type CrowdinVdfFileImportOptionsResponseModel = {
	/** Defines whether to convert placeholders to the ICU MessageFormat syntax. */
	convertIcu?: boolean | null;
	/** Defines whether to append _gender suffix to variable names when converting gender ICU to ICU MessageFormat. __Note:__ Can be enabled only when `convertIcu` is `true`. */
	addGenderArgument?: boolean | null;
};

export type CrowdinVote = {
	/** Vote Identifier */
	id?: number | null;
	/** User */
	user?: {
		id?: number | null;
		username?: string | null;
		fullName?: string | null;
		avatarUrl?: string | null;
	} | null;
	/** Translation Identifier */
	translationId?: number | null;
	/** Vote created date */
	votedAt?: string | null;
	/** Vote action */
	mark?: string | null;
};

export type CrowdinVsdxFileFormatSettingsResponse = {
	/** When checked, strips additional formatting tags related to text spacing. */
	cleanTagsAggressively?: boolean | null;
	/** When checked, exposes hidden hyperlinks for translation. */
	translateHyperlinkUrls?: boolean | null;
	/** Defines whether to split long texts into smaller text segments. Important! This option disables the possibility to upload existing translations for XML files when enabled. */
	contentSegmentation?: boolean | null;
	/** Specifies whether custom segmentation rules are used. */
	customSegmentation?: boolean | null;
	/** File format export pattern. Defines file name and path in resulting translations bundle Note: Can't contain `: * ? " < > |` symbols */
	exportPattern?: string | null;
};

export type CrowdinVsdxFileImportOptionsResponseModel = {
	/** When checked, strips additional formatting tags related to text spacing. */
	cleanTagsAggressively?: boolean | null;
	/** When checked, exposes hidden hyperlinks for translation. */
	translateHyperlinkUrls?: boolean | null;
	/** Defines whether to split long texts into smaller text segments. */
	contentSegmentation?: boolean | null;
	/** Specifies whether custom segmentation rules are used. */
	customSegmentation?: boolean | null;
};

export type CrowdinWebXmlFileFormatSettingsResponse = {
	/** Defines whether to split long texts into smaller text segments. Important! This option disables the possibility to upload existing translations for XML files when enabled. */
	contentSegmentation?: boolean | null;
	/** Specifies whether custom segmentation rules are used. */
	customSegmentation?: boolean | null;
	/** HTML attributes (e.g., src, href, data) will be imported as hidden strings. */
	hideAttributeValues?: boolean | null;
	/** Specify tags that should be considered inline */
	inlineTags?: Array<string> | null;
	/** File format export pattern. Defines file name and path in resulting translations bundle Note: Can't contain `: * ? " < > |` symbols */
	exportPattern?: string | null;
};

export type CrowdinWebXmlFileImportOptionsResponseModel = {
	contentSegmentation?: boolean | null;
	customSegmentation?: boolean | null;
	inlineTags?: Array<string> | null;
	hideAttributeValues?: boolean | null;
};

export type CrowdinWebhookDelivery = {
	/** ID of the delivery */
	id?: number | null;
	/** ID of the webhook the delivery was sent for */
	webhookId?: number | null;
	/** Event the delivery was sent for */
	event?: string | null;
	/** URL the delivery was sent to */
	url?: string | null;
	/** Delivery status. One of: `success` for a 2xx or 304 answer of the target server, `failed` for any other answer or no answer */
	status?: string | null;
	/** HTTP status code the target server answered with. `null` when no answer was received */
	responseStatusCode?: number | null;
	/** Up to the first 255 characters of the target server answer, or a message explaining why no answer was received. `null` for a successful delivery or an empty answer */
	responseBody?: string | null;
	/** ID of the file the event is about. `null` when the event is not about a file */
	fileId?: number | null;
	/** ID of the language the event is about. `null` when the event is not about a language */
	languageId?: string | null;
	/** Date the delivery was sent, in ISO 8601 format */
	createdAt?: string | null;
};

export type CrowdinWebhookDeliveryCollectionResource =
	CrowdinCollectionResource &
		CrowdinCollectionResource & {
			data?: Array<CrowdinWebhookDeliveryResource> | null;
			pagination?: CrowdinPagination | null;
		};

export type CrowdinWebhookDeliveryDetails = CrowdinWebhookDelivery & {
	/** HTTP method of the delivery request. One of: `GET`, `POST` */
	requestType?: string | null;
	/** Content type of the delivery request. One of: `multipart/form-data`, `application/json`, `application/x-www-form-urlencoded`. `null` when the stored content type is not one of them */
	contentType?: string | null;
	/** Headers of the delivery request. Values of headers that can carry credentials are masked: headers with `authorization`, `security`, `token` or `api-key` in the name */
	headers?: Record<string, CrowdinJsonValue> | null;
	/** Payload of the delivery request */
	payload?: Record<string, CrowdinJsonValue> | null;
} & CrowdinWebhookDelivery;

export type CrowdinWebhookDeliveryDetailsResource = CrowdinResource & {
	data?: CrowdinWebhookDeliveryDetails | null;
};

export type CrowdinWebhookDeliveryResource = CrowdinResource & {
	data?: CrowdinWebhookDelivery | null;
};

export type CrowdinWebhookModule = CrowdinModule & {
	/** Events the app is notified about */
	events?: Array<string> | null;
};

export type CrowdinWebhookTest = {
	/** Event the sample payload was sent for */
	event?: string | null;
	/** URL the request was sent to, as saved in the webhook */
	url?: string | null;
	/** Sample payload that was sent, built from the webhook payload template with example values */
	payload?: (Record<string, CrowdinJsonValue> | Array<CrowdinJsonValue>) | null;
	/** Test request status. One of: `success` for a 2xx or 304 answer of the target server, `failed` for any other answer or no answer */
	status?: string | null;
	/** HTTP status code the target server answered with. `null` when no answer was received */
	responseStatusCode?: number | null;
	/** Up to the first 1024 characters of the target server answer. `null` when no answer was received; `error` holds the reason */
	responseBody?: string | null;
	/** Why no answer was received. One of: `couldNotConnect`, `timeout`, `forbiddenHost` for a URL that cannot be called from Crowdin. `null` when the target server answered */
	error?: string | null;
};

export type CrowdinWebhookTestResource = CrowdinResource & {
	data?: CrowdinWebhookTest | null;
};

export type CrowdinWordAlignments = {
	text?: string | null;
	alignments?: Array<CrowdinAlignment> | null;
};

/** Class WorkflowStepTypeModuleResponseModel */
export type CrowdinWorkflowStepTypeModule = CrowdinModule & {
	identifier?: string | null;
	updateSettingsUrl?: string | null;
	deleteSettingsUrl?: string | null;
	editorMode?: string | null;
	boundaries?: Record<string, CrowdinJsonValue> | null;
	scopes?: Record<string, CrowdinJsonValue> | null;
	iframe?: Record<string, CrowdinJsonValue> | null;
};

export type CrowdinXliffFileFormatSettingsResponse = {
	/** Defines whether to split long texts into smaller text segments. Important! This option disables the possibility to upload existing translations for xliff files when enabled. */
	contentSegmentation?: boolean | null;
	/** Specifies whether custom segmentation rules are used. */
	customSegmentation?: boolean | null;
	/** File format export pattern. Defines file name and path in resulting translations bundle Note: Can't contain `: * ? " < > |` symbols */
	exportPattern?: string | null;
};

export type CrowdinXliffStringExporterSettingsResponse = {
	languagePairMapping?: CrowdinLanguagePairMapping | null;
};

export type CrowdinXliffTwoFileFormatSettingsResponse = {
	/** Defines whether to split long texts into smaller text segments. Important! This option disables the possibility to upload existing translations for xliff 2.0 files when enabled. */
	contentSegmentation?: boolean | null;
	/** Specifies whether custom segmentation rules are used. */
	customSegmentation?: boolean | null;
	/** File format export pattern. Defines file name and path in resulting translations bundle Note: Can't contain `: * ? " < > |` symbols */
	exportPattern?: string | null;
};

export type CrowdinXlsxFileFormatSettingsResponse = {
	/** Defines whether to split long texts into smaller text segments. Important! This option disables the possibility to upload existing translations for XLSX files when enabled. */
	contentSegmentation?: boolean | null;
	/** Specifies whether custom segmentation rules are used. */
	customSegmentation?: boolean | null;
	/** File format export pattern. Defines file name and path in resulting translations bundle Note: Can't contain `: * ? " < > |` symbols */
	exportPattern?: string | null;
};

export type CrowdinXlsxFileImportOptionsResponseModel = {
	importTranslations?: boolean | null;
	firstLineContainsHeader?: boolean | null;
	importHiddenSheets?: boolean | null;
	importHiddenRows?: boolean | null;
	contentSegmentation?: boolean | null;
	customSegmentation?: boolean | null;
	scheme?: {
		identifier?: number | null;
		sourcePhrase?: number | null;
	} | null;
};

export type CrowdinXmlFileFormatSettingsResponse = {
	/** Defines whether to translate texts placed inside the tags */
	translateContent?: boolean | null;
	/** Defines whether to translate tags attributes */
	translateAttributes?: boolean | null;
	/** This is an array of strings, where each item is the XPaths to DOM element that should be imported. Supported XPath patterns: * `/path/to/node` — Absolute path to a specific node * `/path/to/attribute[@attr]` — Absolute path to an attribute * `//node` — All nodes with the specified name *… */
	translatableElements?: Array<string> | null;
	/** Defines whether to split long texts into smaller text segments. Important! This option disables the possibility to upload existing translations for XML files when enabled. */
	contentSegmentation?: boolean | null;
	/** Specifies whether custom segmentation rules are used. */
	customSegmentation?: boolean | null;
	/** Specify tags that should be considered inline */
	inlineTags?: Array<string> | null;
	/** File format export pattern. Defines file name and path in resulting translations bundle Note: Can't contain `: * ? " < > |` symbols */
	exportPattern?: string | null;
};

export type CrowdinXmlFileImportOptionsResponseModel = {
	translateContent?: boolean | null;
	translateAttributes?: boolean | null;
	contentSegmentation?: boolean | null;
	/** This is an array of strings, where each item is the XPaths to DOM element that should be imported. Supported XPath patterns: - `/path/to/node` — Absolute path to a specific node - `/path/to/attribute[@attr]` — Absolute path to an attribute - `//node` — All nodes with the specified name -… */
	translatableElements?: Array<string> | null;
	customSegmentation?: boolean | null;
	inlineTags?: Array<string> | null;
};

export type CrowdinAiPromptConfigAdvancedMode = {
	mode?: string | null;
	generateFileSummary?: boolean | null;
	glossaryTerms?: boolean | null;
	tmSuggestions?: boolean | null;
	screenshots?: boolean | null;
	prompt?: string | null;
	otherLanguageTranslations?: {
		isEnabled?: boolean | null;
		/** Array of language ids. Get via [List Supported Languages](#operation/api.languages.getMany) */
		languageIds?: Array<string> | null;
	} | null;
	/** Available only for pre-translate action. If omitted on create, it is `true`. If omitted on update, the stored value is kept, unless the prompt switches from `external` mode, then it is `true`. Deprecated: rely on these defaults instead of sending it */
	retryOnQaIssues?: boolean | null;
};

/** Deprecated. Use `advanced` mode instead */
export type CrowdinAiPromptConfigBasicModeAdvisorContextReview = {
	mode?: string | null;
	publicProjectDescription?: boolean | null;
};

/** Deprecated. Use `external` mode with the AI Pipeline app or `advanced` mode instead */
export type CrowdinAiPromptConfigBasicModePreTranslate = {
	mode?: string | null;
	/** Use field `snippets` instead */
	companyDescription?: string | null;
	/** Use field `snippets` instead */
	projectDescription?: string | null;
	/** Use field `snippets` instead */
	audienceDescription?: string | null;
	/** Use field `snippets` instead */
	customPlaceholders?: Array<string> | null;
	/** Array of snippets. Get via [List AI Snippets](#operation/api.ai.snippets.getMany) */
	snippets?: Array<string> | null;
	otherLanguageTranslations?: {
		isEnabled?: boolean | null;
		/** Array of language ids. Get via [List Supported Languages](#operation/api.languages.getMany) */
		languageIds?: Array<string> | null;
	} | null;
	glossaryTerms?: boolean | null;
	tmSuggestions?: boolean | null;
	fileContent?: boolean | null;
	fileContext?: boolean | null;
	generateFileSummary?: boolean | null;
	screenshots?: boolean | null;
	projectContext?: boolean | null;
	/** Deprecated. Use field `projectContext` instead */
	publicProjectDescription?: boolean | null;
	siblingsStrings?: boolean | null;
	/** If omitted on create, it is `true`. If omitted on update, the stored value is kept, unless the prompt switches from `external` mode, then it is `true`. Deprecated: rely on these defaults instead of sending it */
	retryOnQaIssues?: boolean | null;
};

/** Deprecated. Use `advanced` mode instead */
export type CrowdinAiPromptConfigBasicModeQaCheck = {
	mode?: string | null;
	evaluationSteps?: Array<string> | null;
	/** Use field `snippets` instead */
	customPlaceholders?: Array<string> | null;
	snippets?: Array<string> | null;
	glossaryTerms?: boolean | null;
	tmSuggestions?: boolean | null;
	fileContext?: boolean | null;
	screenshots?: boolean | null;
	projectContext?: boolean | null;
	/** Deprecated. Use field `projectContext` instead */
	publicProjectDescription?: boolean | null;
};

export type CrowdinAiPromptConfigCrowdinAdvancedMode =
	CrowdinAiPromptConfigAdvancedMode & {
		/** __Note:__ Not available for QA check action */
		otherLanguageTranslations?: {
			isEnabled?: boolean | null;
			/** Array of language ids. Get via [List Supported Languages](#operation/api.languages.getMany) */
			languageIds?: Array<string> | null;
		} | null;
	};

export type CrowdinAiPromptConfigExternalMode = {
	mode?: string | null;
	/** Application identifier. Get via [List Applications](#operation/api.applications.installations.getMany) */
	identifier?: string | null;
	/** Module key */
	key?: string | null;
	/** Options to compile the prompt. Get from configurator */
	options?: Record<string, CrowdinJsonValue> | null;
	/** Available only for pre-translate action and may be disabled by AI prompt provider. If omitted on create, it is `false`. If omitted on update, the stored value is kept while the prompt stays in `external` mode with the same `identifier` and `key`, otherwise it is `false`. Deprecated: rely on… */
	retryOnQaIssues?: boolean | null;
};

export type CrowdinAiProviderConfigurationActionRule = {
	action?: string | null;
	/** Available AI provider model ids. Get via [List AI Provider Models](#operation/api.ai.providers.models.getMany) */
	availableAiModelIds?: Array<string> | null;
};

export type CrowdinAiProviderCredentialsAnthropic = {
	/** Api key */
	apiKey?: string | null;
	/** Override the provider API base URL (e.g. a self-hosted proxy or third-party gateway) */
	baseUrl?: string | null;
	/** Custom HTTP headers sent with every request to the provider. Authorization headers are managed by the provider and can't be overridden unless `sendCustomHeadersOnly` is `true`. */
	headers?: { [key: string]: string } | null;
	/** If `true`, only the headers from `headers` are sent — the headers Crowdin manages for this provider (`x-api-key`, `anthropic-version`, `accept`) are skipped, so the request must carry everything the endpoint requires. Default is `false`. __Note:__ Can only be set to `true` when `headers`… */
	sendCustomHeadersOnly?: boolean | null;
};

export type CrowdinAiProviderCredentialsAzureOpenAi = {
	/** Resource name */
	resourceName?: string | null;
	/** Api key */
	apiKey?: string | null;
	/** Deployment name */
	deploymentName?: string | null;
	/** Api version */
	apiVersion?: string | null;
	/** Override the provider API base URL (e.g. a self-hosted proxy or third-party gateway) */
	baseUrl?: string | null;
	/** Custom HTTP headers sent with every request to the provider. Authorization headers are managed by the provider and can't be overridden unless `sendCustomHeadersOnly` is `true`. */
	headers?: { [key: string]: string } | null;
	/** If `true`, only the headers from `headers` are sent — the headers Crowdin manages for this provider (`api-key`) are skipped, so the request must carry everything the endpoint requires. Default is `false`. __Note:__ Can only be set to `true` when `headers` contains at least one header */
	sendCustomHeadersOnly?: boolean | null;
};

export type CrowdinAiProviderCredentialsCustomAi = {
	/** Crowdin App identifier */
	identifier?: string | null;
	/** AI Provider module key */
	key?: string | null;
};

export type CrowdinAiProviderCredentialsDeepseek = {
	/** API key */
	apiKey?: string | null;
	/** Override the provider API base URL (e.g. a self-hosted proxy or third-party gateway) */
	baseUrl?: string | null;
	/** Custom HTTP headers sent with every request to the provider. Authorization headers are managed by the provider and can't be overridden unless `sendCustomHeadersOnly` is `true`. */
	headers?: { [key: string]: string } | null;
	/** If `true`, only the headers from `headers` are sent — the headers Crowdin manages for this provider (`Authorization`) are skipped, so the request must carry everything the endpoint requires. Default is `false`. __Note:__ Can only be set to `true` when `headers` contains at least one header */
	sendCustomHeadersOnly?: boolean | null;
};

export type CrowdinAiProviderCredentialsGoogleGemini = {
	/** Project */
	project?: string | null;
	/** Region */
	region?: string | null;
	/** Service account key. Required if `workloadIdentityFederationAudience` is not provided. */
	serviceAccountKey?: Record<string, CrowdinJsonValue> | null;
	/** Workload Identity Federation audience. Required if `serviceAccountKey` is not provided. */
	workloadIdentityFederationAudience?: string | null;
	/** Optional service account email to impersonate when using Workload Identity Federation. */
	serviceAccountEmail?: string | null;
	/** Override the provider API base URL (e.g. a self-hosted proxy or third-party gateway) */
	baseUrl?: string | null;
	/** Custom HTTP headers sent with every request to the provider. Authorization headers are managed by the provider and can't be overridden unless `sendCustomHeadersOnly` is `true`. */
	headers?: { [key: string]: string } | null;
	/** If `true`, only the headers from `headers` are sent — the headers Crowdin manages for this provider (`Authorization`) are skipped, so the request must carry everything the endpoint requires. Default is `false`. __Note:__ Can only be set to `true` when `headers` contains at least one header.… */
	sendCustomHeadersOnly?: boolean | null;
};

export type CrowdinAiProviderCredentialsMicrosoftFoundry = {
	/** Deployed models of the Foundry project. Each entry is self-contained — copy its Target URI and API key from the deployment details page in the Foundry portal (deployments of one project may live on different connected Azure resources) */
	deployments?: Array<{
		/** Deployment name (used as the model id) */
		deploymentName?: string | null;
		/** Deployment Target URI (its path encodes the API the deployment is served by, e.g. /anthropic/v1/messages or /openai/v1/chat/completions) */
		targetUri?: string | null;
		/** API key of the Azure resource hosting the deployment */
		apiKey?: string | null;
	}> | null;
	/** Custom HTTP headers sent with every request to the provider. Authorization headers are managed by the provider and can't be overridden unless `sendCustomHeadersOnly` is `true`. */
	headers?: { [key: string]: string } | null;
	/** If `true`, only the headers from `headers` are sent — the headers Crowdin manages for this provider (`api-key` on the OpenAI route, `x-api-key`, `anthropic-version` and `accept` on the Anthropic route) are skipped, so the request must carry everything the endpoint requires. Default is `false`.… */
	sendCustomHeadersOnly?: boolean | null;
};

export type CrowdinAiProviderCredentialsMistralAi = {
	/** Api key */
	apiKey?: string | null;
	/** Override the provider API base URL (e.g. a self-hosted proxy or third-party gateway) */
	baseUrl?: string | null;
	/** Custom HTTP headers sent with every request to the provider. Authorization headers are managed by the provider and can't be overridden unless `sendCustomHeadersOnly` is `true`. */
	headers?: { [key: string]: string } | null;
	/** If `true`, only the headers from `headers` are sent — the headers Crowdin manages for this provider (`Authorization`, `Accept`) are skipped, so the request must carry everything the endpoint requires. Default is `false`. __Note:__ Can only be set to `true` when `headers` contains at least one header */
	sendCustomHeadersOnly?: boolean | null;
};

export type CrowdinAiProviderCredentialsOpenAi = {
	/** Api key */
	apiKey?: string | null;
	/** Override the provider API base URL (e.g. a self-hosted proxy or third-party gateway) */
	baseUrl?: string | null;
	/** Custom HTTP headers sent with every request to the provider. Authorization headers are managed by the provider and can't be overridden unless `sendCustomHeadersOnly` is `true`. */
	headers?: { [key: string]: string } | null;
	/** If `true`, only the headers from `headers` are sent — the headers Crowdin manages for this provider (`Authorization`) are skipped, so the request must carry everything the endpoint requires. Default is `false`. __Note:__ Can only be set to `true` when `headers` contains at least one header */
	sendCustomHeadersOnly?: boolean | null;
};

export type CrowdinAiProviderCredentialsWatsonx = {
	/** API key */
	apiKey?: string | null;
	/** Project ID */
	projectId?: string | null;
	/** Region */
	region?: string | null;
	/** Override the provider API base URL (e.g. a self-hosted proxy or third-party gateway) */
	baseUrl?: string | null;
	/** Custom HTTP headers sent with every request to the provider. Authorization headers are managed by the provider and can't be overridden unless `sendCustomHeadersOnly` is `true`. */
	headers?: { [key: string]: string } | null;
	/** If `true`, only the headers from `headers` are sent — the headers Crowdin manages for this provider (`Authorization`) are skipped, so the request must carry everything the endpoint requires. Default is `false`. __Note:__ Can only be set to `true` when `headers` contains at least one header */
	sendCustomHeadersOnly?: boolean | null;
};

export type CrowdinAiProviderCredentialsXAi = {
	/** Api key */
	apiKey?: string | null;
	/** Override the provider API base URL (e.g. a self-hosted proxy or third-party gateway) */
	baseUrl?: string | null;
	/** Custom HTTP headers sent with every request to the provider. Authorization headers are managed by the provider and can't be overridden unless `sendCustomHeadersOnly` is `true`. */
	headers?: { [key: string]: string } | null;
	/** If `true`, only the headers from `headers` are sent — the headers Crowdin manages for this provider (`Authorization`) are skipped, so the request must carry everything the endpoint requires. Default is `false`. __Note:__ Can only be set to `true` when `headers` contains at least one header */
	sendCustomHeadersOnly?: boolean | null;
};

/** AI provider configuration */
export type CrowdinAiProviderCrowdinConfiguration = {
	/** Configuration of available models for actions */
	actionRules?: Array<CrowdinAiProviderCrowdinConfigurationActionRule> | null;
};

export type CrowdinAiProviderCrowdinConfigurationActionRule =
	CrowdinAiProviderConfigurationActionRule & {
		action?: string | null;
	};

export type CrowdinApplicationsInstallationsDefaultPermissions = {
	user?: string | null;
	project?: string | null;
};

export type CrowdinApplicationsInstallationsModulePermissionsUser = {
	/** __Note__: For exporters, the `all` value will be set */
	value?: string | null;
	/** Ids is only available for restricted value */
	ids?: Array<number> | null;
};

export type CrowdinApplicationsInstallationsModulesModulePermissions = {
	user?: CrowdinApplicationsInstallationsModulePermissionsUser | null;
};

export type CrowdinApplicationsInstallationsPermissions = {
	user?: CrowdinApplicationsInstallationsPermissionsUser | null;
	project?: CrowdinApplicationsInstallationsPermissionsProject | null;
};

export type CrowdinApplicationsInstallationsPermissionsProject = {
	value?: string | null;
	ids?: Array<number> | null;
};

/** Use modules permissions instead */
export type CrowdinApplicationsInstallationsPermissionsUser = {
	value?: string | null;
	/** Ids is available only for restricted value */
	ids?: Array<number> | null;
};

export type CrowdinAssignedTm = {
	priority?: number | null;
};

export type CrowdinLanguageMappingUk = {
	name?: string | null;
	two_letters_code?: string | null;
	three_letters_code?: string | null;
	locale?: string | null;
	locale_with_underscore?: string | null;
	android_code?: string | null;
	osx_code?: string | null;
	osx_locale?: string | null;
};

export type CrowdinPostEditReportSettingsTemplateBaseRates = {
	/** Applies to all languages by default */
	fullTranslation?: number | null;
	proofread?: number | null;
};

export type CrowdinPostEditReportSettingsTemplateConfig = {
	/** Base rates */
	baseRates?: CrowdinPostEditReportSettingsTemplateBaseRates | null;
	/** Individual rates (Custom rates for certain languages or users) */
	individualRates?: Array<CrowdinPostEditReportSettingsTemplateIndividualRate> | null;
	/** Net Rate Schemes (Percentage paid of full translation rate) __Note:__ A new translation will be included in the report at the lowest rate if multiple scheme categories can be applied to the translation */
	netRateSchemes?: CrowdinPostEditReportSettingsTemplateNetRateSchemes | null;
	calculateInternalMatches?: boolean | null;
	includePreTranslatedStrings?: boolean | null;
	/** Exclude approvals when the same user has made translations for the string. */
	excludeApprovalsForEditedTranslations?: boolean | null;
	/** Repetitive translations of pre-translated strings are reported under TM or MT match rates instead of Other suggestion match rates, depending on the initial pre-translation type. */
	preTranslatedStringsCategorizationAdjustment?: boolean | null;
	/** Use match proofreading rates. */
	useCategoryBasedProofreadRates?: boolean | null;
	/** Calculations are based on the edit distance between the TM match and final translation instead of source segment similarity. Matches recorded before July 13, 2026, fall back to traditional source similarity. */
	useTmEditDistance?: boolean | null;
};

export type CrowdinPostEditReportSettingsTemplateIndividualRate = {
	/** Array of language ids */
	languageIds?: Array<string> | null;
	/** Array of user ids */
	userIds?: Array<number> | null;
	fullTranslation?: number | null;
	proofread?: number | null;
};

export type CrowdinPostEditReportSettingsTemplateNetRateSchemes = {
	tmMatch?: Array<CrowdinPostEditReportSettingsTemplateNetRateSchemesTmMatchNetRate> | null;
	mtMatch?: Array<CrowdinPostEditReportSettingsTemplateNetRateSchemesMtMatchNetRate> | null;
	aiMatch?: Array<CrowdinPostEditReportSettingsTemplateNetRateSchemesAiMatchNetRate> | null;
	suggestionMatch?: Array<CrowdinPostEditReportSettingsTemplateNetRateSchemesSuggestionMatchNetRate> | null;
};

export type CrowdinPostEditReportSettingsTemplateNetRateSchemesAiMatchNetRate =
	{
		/** Match type, % */
		matchType?: string | null;
		/** Price, % */
		price?: number | null;
	};

export type CrowdinPostEditReportSettingsTemplateNetRateSchemesMtMatchNetRate =
	{
		/** Match type, % */
		matchType?: string | null;
		/** Price, % */
		price?: number | null;
	};

export type CrowdinPostEditReportSettingsTemplateNetRateSchemesSuggestionMatchNetRate =
	{
		/** Match type, % */
		matchType?: string | null;
		/** Price, % */
		price?: number | null;
	};

export type CrowdinPostEditReportSettingsTemplateNetRateSchemesTmMatchNetRate =
	{
		/** Match type, % */
		matchType?: string | null;
		/** Price, % */
		price?: number | null;
	};

export type CrowdinQaCheckCategories = {
	empty?: boolean | null;
	size?: boolean | null;
	tags?: boolean | null;
	spaces?: boolean | null;
	variables?: boolean | null;
	punctuation?: boolean | null;
	symbolRegister?: boolean | null;
	specialSymbols?: boolean | null;
	wrongTranslation?: boolean | null;
	spellcheck?: boolean | null;
	icu?: boolean | null;
	terms?: boolean | null;
	duplicate?: boolean | null;
	ftl?: boolean | null;
	android?: boolean | null;
	numbers?: boolean | null;
	ai?: boolean | null;
	outdated?: boolean | null;
	mdx?: boolean | null;
	unifiedPlaceholders?: boolean | null;
};

export type CrowdinQaChecksIgnorableCategories = {
	empty?: boolean | null;
	size?: boolean | null;
	tags?: boolean | null;
	spaces?: boolean | null;
	variables?: boolean | null;
	punctuation?: boolean | null;
	symbolRegister?: boolean | null;
	specialSymbols?: boolean | null;
	wrongTranslation?: boolean | null;
	spellcheck?: boolean | null;
	icu?: boolean | null;
	terms?: boolean | null;
	duplicate?: boolean | null;
	ftl?: boolean | null;
	android?: boolean | null;
	numbers?: boolean | null;
	ai?: boolean | null;
	outdated?: boolean | null;
	mdx?: boolean | null;
	unifiedPlaceholders?: boolean | null;
};

export type CrowdinRevisionInfo = {
	/** Number of strings */
	strings?: number | null;
	/** Number of words */
	words?: number | null;
};

export type CrowdinTaskSettingsTemplateConfig = {
	languages?: Array<CrowdinTaskSettingsTemplateLanguageData> | null;
};

export type CrowdinTaskSettingsTemplateLanguageData = {
	/** Task Language Identifier. Get via [Project Target Languages](#operation/api.projects.get) */
	languageId?: string | null;
	/** Array of user ids */
	userIds?: Array<number> | null;
};

export type CrowdinUserPostEditReportSettingsTemplateConfig = {
	/** Base rates */
	baseRates?: CrowdinPostEditReportSettingsTemplateBaseRates | null;
	/** Individual rates (Custom rates for certain languages or users) */
	individualRates?: Array<CrowdinUserPostEditReportSettingsTemplateIndividualRate> | null;
	/** Net Rate Schemes (Percentage paid of full translation rate) __Note:__ A new translation will be included in the report at the lowest rate if multiple scheme categories can be applied to the translation */
	netRateSchemes?: CrowdinPostEditReportSettingsTemplateNetRateSchemes | null;
	calculateInternalMatches?: boolean | null;
	includePreTranslatedStrings?: boolean | null;
	/** Exclude approvals when the same user has made translations for the string. */
	excludeApprovalsForEditedTranslations?: boolean | null;
	/** Repetitive translations of pre-translated strings are reported under TM or MT match rates instead of Other suggestion match rates, depending on the initial pre-translation type. */
	preTranslatedStringsCategorizationAdjustment?: boolean | null;
	/** Use match proofreading rates. */
	useCategoryBasedProofreadRates?: boolean | null;
	/** Calculations are based on the edit distance between the TM match and final translation instead of source segment similarity. Matches recorded before July 13, 2026, fall back to traditional source similarity. */
	useTmEditDistance?: boolean | null;
};

export type CrowdinUserPostEditReportSettingsTemplateIndividualRate = {
	/** Array of language ids */
	languageIds?: Array<string> | null;
	userIds?: Array<number> | null;
	fullTranslation?: number | null;
	proofread?: number | null;
};

export type CrowdinOperationInputs = {
	'applications.api.create': {
		/** Identifier of the application. Get via [List Application Installations](#operation/api.applications.installations.getMany) */
		applicationIdentifier: string;
		/** The path is implemented by the application. */
		path: string;
	};
	'applications.api.delete': {
		/** Identifier of the application. Get via [List Application Installations](#operation/api.applications.installations.getMany) */
		applicationIdentifier: string;
		/** The path is implemented by the application. */
		path: string;
	};
	'applications.api.get': {
		/** Identifier of the application. Get via [List Application Installations](#operation/api.applications.installations.getMany) */
		applicationIdentifier: string;
		/** The path is implemented by the application. */
		path: string;
	};
	'applications.api.replace': {
		/** Identifier of the application. Get via [List Application Installations](#operation/api.applications.installations.getMany) */
		applicationIdentifier: string;
		/** The path is implemented by the application. */
		path: string;
	};
	'applications.api.update': {
		/** Identifier of the application. Get via [List Application Installations](#operation/api.applications.installations.getMany) */
		applicationIdentifier: string;
		/** The path is implemented by the application. */
		path: string;
	};
	'applications.apiAllJobs.list': {
		/** Identifier of the application. Get via [List Application Installations](#operation/api.applications.installations.getMany) */
		applicationIdentifier: string;
		/** Project Identifier. Get via [List Projects](https://developer.crowdin.com/api/v2/#operation/api.projects.getMany) */
		projectId: number;
		/** Number of jobs to return */
		limit?: number;
		/** Number of jobs to skip */
		offset?: number;
	};
	'applications.apiCrowdinFiles.list': {
		/** Identifier of the application. Get via [List Application Installations](#operation/api.applications.installations.getMany) */
		applicationIdentifier: string;
		/** Project Identifier. Get via [List Projects](https://developer.crowdin.com/api/v2/#operation/api.projects.getMany) */
		projectId: number;
	};
	'applications.apiCrowdinUpdate.create': {
		/** Identifier of the application. Get via [List Application Installations](#operation/api.applications.installations.getMany) */
		applicationIdentifier: string;
		/** Project Identifier. Get via [List Projects](https://developer.crowdin.com/api/v2/#operation/api.projects.getMany) */
		projectId: number;
		files: CrowdinIntegrationIntegrationFilesInput;
		/** Upload exist translation from integration */
		uploadTranslations?: boolean;
	};
	'applications.apiFileProgress.get': {
		/** Identifier of the application. Get via [List Application Installations](#operation/api.applications.installations.getMany) */
		applicationIdentifier: string;
		/** Project Identifier. Get via [List Projects](https://developer.crowdin.com/api/v2/#operation/api.projects.getMany) */
		projectId: number;
		/** Get via [List Crowdin Files](#operation/api.applications.integrations.crowdin.files) */
		fileId: number;
	};
	'applications.apiIntegrationFiles.list': {
		/** Identifier of the application. Get via [List Application Installations](#operation/api.applications.installations.getMany) */
		applicationIdentifier: string;
		/** Project Identifier. Get via [List Projects](https://developer.crowdin.com/api/v2/#operation/api.projects.getMany) */
		projectId: number;
	};
	'applications.apiIntegrationUpdate.create': {
		/** Identifier of the application. Get via [List Application Installations](#operation/api.applications.installations.getMany) */
		applicationIdentifier: string;
		/** Project Id. Get via [List Projects](https://developer.crowdin.com/api/v2/#operation/api.projects.getMany) */
		projectId: number;
		/** - **{fileId}** _(integer)_: Crowdin File Id. Get via [List Crowdin Files](#operation/api.applications.integrations.crowdin.files) - **[{languageCode}]** _(array of strings)_: List Of Language Id. Get via [List Supported… */
		files: Record<string, CrowdinJsonValue>;
	};
	'applications.apiJobInfo.get': {
		/** Identifier of the application. Get via [List Application Installations](#operation/api.applications.installations.getMany) */
		applicationIdentifier: string;
		/** Project Identifier. Get via [List Projects](https://developer.crowdin.com/api/v2/#operation/api.projects.getMany) */
		projectId: number;
		jobId: string;
	};
	'applications.apiJobs.delete': {
		/** Identifier of the application. Get via [List Application Installations](#operation/api.applications.installations.getMany) */
		applicationIdentifier: string;
		/** Project Identifier. Get via [List Projects](https://developer.crowdin.com/api/v2/#operation/api.projects.getMany) */
		projectId: number;
		jobId: string;
	};
	'applications.apiLogin.create': {
		/** Identifier of the application. Get via [List Application Installations](#operation/api.applications.installations.getMany) */
		applicationIdentifier: string;
		/** Project Identifier. Get via [List Projects](https://developer.crowdin.com/api/v2/#operation/api.projects.getMany) */
		projectId: number;
		credentials: CrowdinIntegrationLoginDataInput;
	};
	'applications.apiLoginFields.get': {
		/** Identifier of the application. Get via [List Application Installations](#operation/api.applications.installations.getMany) */
		applicationIdentifier: string;
	};
	'applications.apiSettings.create': {
		/** Identifier of the application. Get via [List Application Installations](#operation/api.applications.installations.getMany) */
		applicationIdentifier: string;
		/** Project Identifier. Get via [List Projects](https://developer.crowdin.com/api/v2/#operation/api.projects.getMany) */
		projectId: number;
		config: CrowdinIntegrationSettingsDataInput;
	};
	'applications.apiSettings.get': {
		/** Identifier of the application. Get via [List Application Installations](#operation/api.applications.installations.getMany) */
		applicationIdentifier: string;
		/** Project Identifier. Get via [List Projects](https://developer.crowdin.com/api/v2/#operation/api.projects.getMany) */
		projectId: number;
	};
	'applications.apiSyncSettings.create': {
		/** Identifier of the application. Get via [List Application Installations](#operation/api.applications.installations.getMany) */
		applicationIdentifier: string;
		/** Project Identifier. Get via [List Projects](https://developer.crowdin.com/api/v2/#operation/api.projects.getMany) */
		projectId: number;
		provider: 'crowdin' | 'integration';
		files:
			| CrowdinIntegrationCrowdinSyncSettingsResponseInput
			| CrowdinIntegrationIntegrationSyncSettingsResponseInput;
	};
	'applications.apiSyncSettings.get': {
		/** Identifier of the application. Get via [List Application Installations](#operation/api.applications.installations.getMany) */
		applicationIdentifier: string;
		/** Project Identifier. Get via [List Projects](https://developer.crowdin.com/api/v2/#operation/api.projects.getMany) */
		projectId: number;
		provider: 'crowdin' | 'integration';
	};
	'applications.consents.create': {
		/** Application identifier the decision applies to - the same `identifier` as in [List Application Installations](#operation/api.applications.installations.getMany) */
		identifier: string;
		/** Identifier of the user who installed the application - the same as `installedBy.id` in [List Application Installations](#operation/api.applications.installations.getMany). Together with `identifier` it pins the decision to a specific installation */
		installedBy: number;
		/** The decision: whether the application may act on behalf of the current user */
		status: 'granted' | 'denied';
		/** Scopes the decision was made for - a snapshot of the application scopes at decision time. Available scopes: `*`, `language`, `user`, `team`, `notification`, `custom_language`, `group`, `tm`, `glossary`, `style-guide`, `mt`, `ai`, `ai.provider`, `ai.prompt`, `ai.proxy`, `ai.translate`,… */
		scopes?: Array<string>;
	};
	'applications.consents.delete': {
		/** Consent Decision Identifier */
		consentId: number;
	};
	'applications.consents.list': {
		/** A maximum number of items to retrieve */
		limit?: number;
		/** A starting offset in the collection */
		offset?: number;
		/** Filter by application identifier */
		identifier?: string;
		/** Read more about [sorting rules](#section/Introduction/Sorting) */
		orderBy?: 'id' | 'createdAt';
	};
	'applications.consents.update': {
		/** Consent Decision Identifier */
		consentId: number;
		body?: CrowdinApplicationConsentPatchInput;
	};
	'applications.creditsSettings.get': Record<string, never>;
	'applications.creditsSettings.update': {
		body?: CrowdinApplicationCreditSettingsPatchInput;
	};
	'applications.creditsTransactions.create': {
		/** Unique key of the transaction, 1-255 printable ASCII characters */
		idempotencyKey: string;
		/** Identifier of the calling application. Several applications can share one OAuth client, so the token alone does not tell which one calls. It must be an application installed with the OAuth client and by the user of the token */
		applicationIdentifier: string;
		/** Amount to withdraw in USD. Greater than 0, at most 999999.999999, up to 6 decimal places */
		amount: number;
		/** Identifier of the user the paid action is performed for. The user must be a member of the organization */
		userId: number;
		/** What the credits are spent on. Shown to the organization in the billing transactions */
		description: string;
		/** Any JSON object the application wants to keep with the transaction, up to 8192 bytes when serialized */
		metadata?: Record<string, CrowdinJsonValue> | null;
	};
	'applications.creditsTransactions.get': {
		/** Identifier of the calling application. Required with an access token of an installed application, where it must name the calling application */
		applicationIdentifier?: string;
		/** ID of the transaction. Get via [List Application Credit Transactions](#operation/api.applications.credits.transactions.getMany) */
		transactionId: number;
	};
	'applications.creditsTransactions.list': {
		/** Only transactions of this application. Required with an access token of an installed application, where it must name the calling application */
		applicationIdentifier?: string;
		/** Only transactions charged for this user */
		userId?: number;
		/** Only transactions created at or after this date, in ISO 8601 format */
		createdAfter?: string;
		/** Only transactions created at or before this date, in ISO 8601 format */
		createdBefore?: string;
		/** A maximum number of items to retrieve */
		limit?: number;
		/** A starting offset in the collection */
		offset?: number;
	};
	'applications.creditsTransactionsExports.create': {
		/** Format of the exported file. Default is `csv` */
		format?: 'csv' | 'json';
		/** Only transactions of this application. Required with an access token of an installed application, where it must name the calling application */
		applicationIdentifier?: string;
		/** Only transactions charged for this user */
		userId?: number;
		/** Only transactions created at or after this date, in ISO 8601 format */
		createdAfter?: string;
		/** Only transactions created at or before this date, in ISO 8601 format */
		createdBefore?: string;
	};
	'applications.creditsTransactionsExports.get': {
		/** Identifier of the calling application. Required with an access token of an installed application, where it must name the calling application */
		applicationIdentifier?: string;
		/** ID of the export. Get via [Export Application Credit Transactions](#operation/api.applications.credits.transactions.exports.post) */
		exportId: string;
	};
	'applications.creditsTransactionsExportsDownload.get': {
		/** Identifier of the calling application. Required with an access token of an installed application, where it must name the calling application */
		applicationIdentifier?: string;
		/** ID of the export. Get via [Export Application Credit Transactions](#operation/api.applications.credits.transactions.exports.post) */
		exportId: string;
	};
	'applications.creditsUsage.get': Record<string, never>;
	'applications.creditsUsageMembers.get': {
		/** Member Identifier */
		memberId: number;
	};
	'applications.creditsUsageMembers.list': {
		/** A maximum number of items to retrieve */
		limit?: number;
		/** A starting offset in the collection */
		offset?: number;
		/** Filter by user identifier, comma-separated */
		userIds?: Array<number>;
		/** Read more about [sorting rules](#section/Introduction/Sorting) */
		orderBy?:
			| 'username'
			| 'dailyCostLimit'
			| 'dailyCostSpent'
			| 'monthlyCostLimit'
			| 'monthlyCostSpent';
	};
	'applications.installations.create': {
		/** Manifest URL */
		url?: string;
		permissions?: CrowdinApplicationsInstallationsPermissionsInput;
		modules?: CrowdinApplicationsInstallationsModulesInput;
		/** Assign Agent as a manager to all existing projects */
		assignAgent?: boolean;
		/** Hash of the app manifest as it was loaded for review before installation. If provided and the manifest currently served at `url` differs, the installation is rejected with 409 and nothing is installed */
		manifestHash?: string;
		manifest?: CrowdinApplicationManifestInput;
		/** Storage Identifier of the app file. Get via [List Storages](#operation/api.storages.getMany) */
		storageId?: number;
		bundle?: CrowdinApplicationBundleInput;
	};
	'applications.installations.delete': {
		/** Application Identifier. Get via [List Applications](#operation/api.applications.getMany) */
		identifier: string;
		/** Force to delete application installation */
		force?: boolean;
	};
	'applications.installations.get': {
		/** Application Identifier. Get via [List Applications](#operation/api.applications.getMany) */
		identifier: string;
	};
	'applications.installations.list': {
		/** A maximum number of items to retrieve */
		limit?: number;
		/** A starting offset in the collection */
		offset?: number;
		/** User Identifier */
		installedBy?: number;
		/** Read more about [sorting rules](#section/Introduction/Sorting) */
		orderBy?: 'id' | 'createdAt';
	};
	'applications.installations.update': {
		/** Application Identifier. Get via [List Applications](#operation/api.applications.getMany) */
		identifier: string;
		body?: CrowdinApplicationInstallationPatchInput;
	};
	'applications.installationsDownload.get': {
		/** Application Identifier. Get via [List Applications](#operation/api.applications.getMany) */
		identifier: string;
	};
	'applications.installationsUpdate.create': {
		/** Application Identifier. Get via [List Applications](#operation/api.applications.getMany) */
		identifier: string;
		/** Hash of the manifest version the admin reviewed (from GET /update response). Must match the currently cached version, otherwise the apply request fails with 409. */
		manifestHash: string;
	};
	'applications.installationsUpdate.get': {
		/** Application Identifier. Get via [List Applications](#operation/api.applications.getMany) */
		identifier: string;
	};
	'applications.storageKvRecords.create': {
		/** Identifier of the application. Get via [List Application Installations](#operation/api.applications.installations.getMany) */
		applicationIdentifier: string;
		/** Key of the record. 1-500 characters from `a-z`, `A-Z`, `0-9`, `:`, `.`, `_`, `-`. Unique within the installation, case-sensitive and immutable. Keys with no reserved prefix are shared with everyone who can access the application. Reserved prefixes narrow visibility: * `user:{userId}:` - the… */
		key: string;
		value: CrowdinApplicationKvRecordDataInput;
		/** If `true`, the value is encrypted at rest. Immutable - to change it, delete the record and create a new one. Default is `false` */
		secret?: boolean;
		/** Time to live in seconds (60-31536000, inclusive). Omit for a permanent record */
		ttl?: number | null;
	};
	'applications.storageKvRecords.delete': {
		/** Identifier of the application. Get via [List Application Installations](#operation/api.applications.installations.getMany) */
		applicationIdentifier: string;
		/** Key of the record. URL-encode reserved characters (e.g. `:` as `%3A`) */
		key: string;
	};
	'applications.storageKvRecords.get': {
		/** Identifier of the application. Get via [List Application Installations](#operation/api.applications.installations.getMany) */
		applicationIdentifier: string;
		/** Key of the record. URL-encode reserved characters (e.g. `:` as `%3A`) */
		key: string;
	};
	'applications.storageKvRecords.list': {
		/** Identifier of the application. Get via [List Application Installations](#operation/api.applications.installations.getMany) */
		applicationIdentifier: string;
		/** Filter results to keys that start with the given prefix */
		prefix?: string;
		/** A maximum number of items to retrieve */
		limit?: number;
		/** A starting offset in the collection */
		offset?: number;
		/** Read more about [sorting rules](#section/Introduction/Sorting) */
		orderBy?: 'key' | 'createdAt' | 'updatedAt' | 'expiresAt';
	};
	'applications.storageKvRecords.update': {
		/** Identifier of the application. Get via [List Application Installations](#operation/api.applications.installations.getMany) */
		applicationIdentifier: string;
		/** Key of the record. URL-encode reserved characters (e.g. `:` as `%3A`) */
		key: string;
		body?: CrowdinApplicationKvRecordPatchInput;
	};
	'billing.cdnUsage.get': {
		/** Start of the period, inclusive, in ISO 8601 format */
		dateFrom: string;
		/** End of the period, inclusive, in ISO 8601 format. Not earlier than `dateFrom` and at most 366 days after it */
		dateTo: string;
	};
	'billing.creditsUsage.get': {
		/** Start of the period, inclusive, in ISO 8601 format */
		dateFrom: string;
		/** End of the period, inclusive, in ISO 8601 format. Not earlier than `dateFrom` and at most 366 days after it */
		dateTo: string;
	};
	'billing.payments.list': {
		/** A maximum number of items to retrieve */
		limit?: number;
		/** A starting offset in the collection */
		offset?: number;
	};
	'billing.settings.get': Record<string, never>;
	'billing.settings.update': {
		body: CrowdinBillingSettingsPatchInput;
	};
	'billing.subscription.get': Record<string, never>;
	'branches.list': {
		/** Search branches by `name` or `title` */
		filter: string;
		/** Project identifiers to search across. Get via [List Projects](#operation/api.projects.getMany). It can be one project or a list of comma-separated ones (max 50). All projects must belong to the same owner. Optional — omit to search all your accessible projects. */
		projectIds?: string;
		/** Owner (user) whose projects to search when `projectIds` is omitted. Only projects you own or manage are searched. Defaults to your own account. */
		userId?: number;
		/** A maximum number of items to retrieve */
		limit?: number;
		/** A starting offset in the collection */
		offset?: number;
	};
	'directories.list': {
		/** Search directories by `name` or `title` */
		filter: string;
		/** Project identifiers to search across. Get via [List Projects](#operation/api.projects.getMany). It can be one project or a list of comma-separated ones (max 50). All projects must belong to the same owner. Optional — omit to search all your accessible projects. */
		projectIds?: string;
		/** Owner (user) whose projects to search when `projectIds` is omitted. Only projects you own or manage are searched. Defaults to your own account. */
		userId?: number;
		/** A maximum number of items to retrieve */
		limit?: number;
		/** A starting offset in the collection */
		offset?: number;
	};
	'files.list': {
		/** Search files by `name` or `title` */
		filter: string;
		/** Project identifiers to search across. Get via [List Projects](#operation/api.projects.getMany). It can be one project or a list of comma-separated ones (max 50). All projects must belong to the same owner. Optional — omit to search all your accessible projects. */
		projectIds?: string;
		/** Owner (user) whose projects to search when `projectIds` is omitted. Only projects you own or manage are searched. Defaults to your own account. */
		userId?: number;
		/** A maximum number of items to retrieve */
		limit?: number;
		/** A starting offset in the collection */
		offset?: number;
	};
	'glossaries.concepts.delete': {
		/** Glossary Identifier. Get via [List Glossaries](#operation/api.glossaries.getMany) */
		glossaryId: number;
		/** Concept Identifier. Get via [List Concepts](#operation/api.glossaries.concepts.getMany) */
		conceptId: number;
	};
	'glossaries.concepts.get': {
		/** Glossary Identifier. Get via [List Glossaries](#operation/api.glossaries.getMany) */
		glossaryId: number;
		/** Concept Identifier. Get via [List Concepts](#operation/api.glossaries.concepts.getMany) */
		conceptId: number;
	};
	'glossaries.concepts.list': {
		/** Glossary Identifier. Get via [List Glossaries](#operation/api.glossaries.getMany) */
		glossaryId: number;
		/** Read more about [sorting rules](#section/Introduction/Sorting) */
		orderBy?:
			| 'id'
			| 'subject'
			| 'definition'
			| 'note'
			| 'createdAt'
			| 'updatedAt';
		/** A maximum number of items to retrieve */
		limit?: number;
		/** A starting offset in the collection */
		offset?: number;
	};
	'glossaries.concepts.replace': {
		/** Glossary Identifier. Get via [List Glossaries](#operation/api.glossaries.getMany) */
		glossaryId: number;
		/** Concept Identifier. Get via [List Concepts](#operation/api.glossaries.concepts.getMany) */
		conceptId: number;
		/** subject */
		subject?: string;
		/** This is a sample definition. */
		definition?: string;
		translatable?: boolean;
		/** Any kind of note, such as a usage note, explanation, or instruction */
		note?: string;
		/** Base URL */
		url?: string;
		/** Used for an external cross-reference, such as a URL, or to point to an external graphic file */
		figure?: string;
		languagesDetails?: Array<CrowdinConceptUpdateLanguagesDetailsInput>;
	};
	'glossaries.concordance.create': {
		/** Source Language Identifier. Get via [List Supported Languages](#operation/api.languages.getMany) */
		sourceLanguageId: string;
		/** Target Language Identifier. Get via [List Supported Languages](#operation/api.languages.getMany) */
		targetLanguageId: string;
		/** Expressions to search */
		expressions: Array<string>;
		/** Owner (user) whose glossaries to search. Only glossaries you own or manage are searched. Defaults to your own account. */
		userId?: number | null;
	};
	'glossaries.create': {
		/** Glossary name */
		name: string;
		/** Glossary Language Identifier. Get via [List Supported Languages](#operation/api.languages.getMany) */
		languageId: string;
		/** Whether glossary should be shared to all projects within the account */
		isShared?: boolean;
	};
	'glossaries.delete': {
		/** Glossary Identifier. Get via [List Glossaries](#operation/api.glossaries.getMany) */
		glossaryId: number;
	};
	'glossaries.exports.create': {
		/** Glossary Identifier. Get via [List Glossaries](#operation/api.glossaries.getMany) */
		glossaryId: number;
		/** Supported formats: * 'tbx' * 'tbx_v3' * 'csv' * 'xlsx' */
		format?: 'tbx' | 'tbx_v3' | 'csv' | 'xlsx';
		/** Determines whether the export keeps every term of a matching concept (`concepts`, default) * or only the terms that match the active filters (`terms`). */
		exportType?: 'concepts' | 'terms';
		text?: string;
		/** __Note:__ Must be used together with `text` */
		caseSensitive?: boolean;
		/** __Note:__ Must be used together with `text` */
		searchStrict?: boolean;
		/** __Note:__ Must be used together with `text` */
		searchFullMatch?: boolean;
		/** __Deprecated:__ use `statuses` instead. Cannot be combined with `statuses`. */
		status?:
			| 'PREFERRED'
			| 'ADMITTED'
			| 'NOT_RECOMMENDED'
			| 'OBSOLETE'
			| 'DRAFT';
		/** Filter terms by one or more statuses. */
		statuses?: Array<
			'PREFERRED' | 'ADMITTED' | 'NOT_RECOMMENDED' | 'OBSOLETE' | 'DRAFT'
		>;
		/** __Deprecated:__ use `partsOfSpeech` instead. Cannot be combined with `partsOfSpeech`. */
		partOfSpeech?:
			| 'NOUN'
			| 'VERB'
			| 'ADJ'
			| 'PRON'
			| 'PROPN'
			| 'DET'
			| 'ADV'
			| 'ADP'
			| 'CCONJ'
			| 'SCONJ'
			| 'NUM'
			| 'INTJ'
			| 'AUX'
			| 'PRT'
			| 'SYM'
			| 'X';
		/** Filter terms by one or more parts of speech. */
		partsOfSpeech?: Array<
			| 'NOUN'
			| 'VERB'
			| 'ADJ'
			| 'PRON'
			| 'PROPN'
			| 'DET'
			| 'ADV'
			| 'ADP'
			| 'CCONJ'
			| 'SCONJ'
			| 'NUM'
			| 'INTJ'
			| 'AUX'
			| 'PRT'
			| 'SYM'
			| 'X'
		>;
		/** __Deprecated:__ use `types` instead. Cannot be combined with `types`. */
		type?:
			| 'FULL_FORM'
			| 'ACRONYM'
			| 'ABBREVIATION'
			| 'SHORT_FORM'
			| 'PHRASE'
			| 'VARIANT';
		/** Filter terms by one or more types. */
		types?: Array<
			| 'FULL_FORM'
			| 'ACRONYM'
			| 'ABBREVIATION'
			| 'SHORT_FORM'
			| 'PHRASE'
			| 'VARIANT'
		>;
		/** __Deprecated:__ use `genders` instead. Cannot be combined with `genders`. */
		gender?: 'MASCULINE' | 'FEMININE' | 'NEUTER' | 'COMMON' | 'OTHER';
		/** Filter terms by one or more genders. */
		genders?: Array<'MASCULINE' | 'FEMININE' | 'NEUTER' | 'COMMON' | 'OTHER'>;
		/** __Deprecated:__ use `authorIds` instead. Cannot be combined with `authorIds`. */
		authorId?: number;
		/** Filter terms by one or more authors. Up to 50 values. */
		authorIds?: Array<number>;
		/** Filter terms by one or more language IDs. Up to 50 values. */
		languageIds?: Array<string>;
		/** Export date from in UTC, ISO 8601 */
		dateFrom?: string;
		/** Export date to in UTC, ISO 8601 */
		dateTo?: string;
		/** Array fields for export. __Note:__ Used for export CSV or XLSX format only */
		exportFields?: Array<
			| 'term'
			| 'description'
			| 'partOfSpeech'
			| 'type'
			| 'status'
			| 'gender'
			| 'note'
			| 'url'
			| 'translatable'
			| 'conceptDefinition'
			| 'conceptSubject'
			| 'conceptNote'
			| 'conceptUrl'
			| 'conceptFigure'
		>;
	};
	'glossaries.exports.get': {
		/** Glossary Identifier. Get via [List Glossaries](#operation/api.glossaries.getMany) */
		glossaryId: number;
		/** Export Identifier, consists of 36 characters. Get via [Export Glossary](#operation/api.glossaries.exports.post) */
		exportId: string;
	};
	'glossaries.exportsDownload.get': {
		/** Glossary Identifier. Get via [List Glossaries](#operation/api.glossaries.getMany) */
		glossaryId: number;
		/** Export Identifier, consists of 36 characters. Get via [Export Glossary](#operation/api.glossaries.exports.post) */
		exportId: string;
	};
	'glossaries.get': {
		/** Glossary Identifier. Get via [List Glossaries](#operation/api.glossaries.getMany) */
		glossaryId: number;
	};
	'glossaries.imports.create': {
		/** Glossary Identifier. Get via [List Glossaries](#operation/api.glossaries.getMany) */
		glossaryId: number;
		/** Storage Identifier. Get via [List Storages](#operation/api.storages.getMany) Supported file formats: * TBX * CSV * XLS/XLSX */
		storageId: number;
		/** Defines whether file includes first row header that should not be imported __Note:__ Used for upload of CSV or XLS/XLSX files only */
		firstLineContainsHeader?: boolean;
		/** Defines data columns mapping. Acceptable value is combination of following constants: * `term_{%language_code%}` – column with terms * `description_{%language_code%}` – column with terms description * `partOfSpeech_{%language_code%}` – column with terms part of speech *… */
		scheme?: Record<string, CrowdinJsonValue>;
	};
	'glossaries.imports.get': {
		/** Glossary Identifier. Get via [List Glossaries](#operation/api.glossaries.getMany) */
		glossaryId: number;
		/** Import Identifier, consists of 36 characters. Get via [Import Glossary](#operation/api.glossaries.imports.post) */
		importId: string;
	};
	'glossaries.list': {
		/** A maximum number of items to retrieve */
		limit?: number;
		/** A starting offset in the collection */
		offset?: number;
		/** Read more about [sorting rules](#section/Introduction/Sorting) */
		orderBy?: 'id' | 'name' | 'userId' | 'createdAt';
		/** List user glossaries */
		userId?: number;
		/** Filter glossaries by `name` */
		filter?: string;
	};
	'glossaries.terms.create': {
		/** Glossary Identifier. Get via [List Glossaries](#operation/api.glossaries.getMany) */
		glossaryId: number;
		/** Term Language Identifier. Get via [List Supported Languages](#operation/api.languages.getMany) */
		languageId: string;
		/** Term */
		text: string;
		/** Term description */
		description?: string;
		/** Term part of speech */
		partOfSpeech?:
			| 'adjective'
			| 'adposition'
			| 'adverb'
			| 'auxiliary'
			| 'coordinating conjunction'
			| 'determiner'
			| 'interjection'
			| 'noun'
			| 'numeral'
			| 'particle'
			| 'pronoun'
			| 'proper noun'
			| 'subordinating conjunction'
			| 'verb'
			| 'other';
		/** Term status */
		status?:
			| 'preferred'
			| 'admitted'
			| 'not recommended'
			| 'obsolete'
			| 'draft';
		/** Term type */
		type?:
			| 'full form'
			| 'acronym'
			| 'abbreviation'
			| 'short form'
			| 'phrase'
			| 'variant';
		/** Gender */
		gender?: 'masculine' | 'feminine' | 'neuter' | 'other';
		/** Any kind of note, such as a usage note, explanation, or instruction */
		note?: string;
		/** Base URL */
		url?: string;
		/** Defines whether to add translation to the existing term. Get `concept_id` via [List Terms](#operation/api.glossaries.terms.getMany) or via [List Concepts](#operation/api.glossaries.concepts.getMany) */
		conceptId?: number;
		/** Defines whether to add translation to the existing term. Get `id` via [List Terms](#operation/api.glossaries.terms.getMany) */
		translationOfTermId?: number;
	};
	'glossaries.terms.delete': {
		/** Glossary Identifier. Get via [List Glossaries](#operation/api.glossaries.getMany) */
		glossaryId: number;
		/** Term Identifier. Get via [List Terms](#operation/api.glossaries.terms.getMany) */
		termId: number;
	};
	'glossaries.terms.deleteMany': {
		/** Glossary Identifier. Get via [List Glossaries](#operation/api.glossaries.getMany) */
		glossaryId: number;
		/** Language Identifier. Get via [List Supported Languages](#operation/api.languages.getMany) */
		languageId?: string;
		/** Defines whether to delete specific term along with its translations. Get `conceptId` via [List Terms](#operation/api.glossaries.terms.getMany) or via [List Concepts](#operation/api.glossaries.concepts.getMany) */
		conceptId?: number;
		/** Defines whether to delete specific term along with its translations. Get `id` via [List Terms](#operation/api.glossaries.terms.getMany) */
		translationOfTermId?: number;
	};
	'glossaries.terms.get': {
		/** Glossary Identifier. Get via [List Glossaries](#operation/api.glossaries.getMany) */
		glossaryId: number;
		/** Term Identifier. Get via [List Terms](#operation/api.glossaries.terms.getMany) */
		termId: number;
	};
	'glossaries.terms.list': {
		/** Glossary Identifier. Get via [List Glossaries](#operation/api.glossaries.getMany) */
		glossaryId: number;
		/** Read more about [sorting rules](#section/Introduction/Sorting) */
		orderBy?:
			| 'id'
			| 'text'
			| 'description'
			| 'partOfSpeech'
			| 'status'
			| 'type'
			| 'gender'
			| 'note'
			| 'lemma'
			| 'createdAt'
			| 'updatedAt';
		/** Project Member Identifier. Get via [List Project Members](#operation/api.projects.members.getMany) */
		userId?: number;
		/** Term Language Identifier. Get via [List Supported Languages](#operation/api.languages.getMany) */
		languageId?: string;
		/** Filter terms by `conceptId` __Note:__ Use for terms that have translations. Get via [List Concepts](#operation/api.glossaries.concepts.getMany) */
		conceptId?: number;
		/** Filter terms by `termId` __Note:__ Use for terms that have translations */
		translationOfTermId?: number;
		/** Filter strings by [CroQL](https://developer.crowdin.com/croql/) __Note:__ Can be used only with `orderBy`, `offset` and `limit` in same request */
		croql?: string;
		/** A maximum number of items to retrieve */
		limit?: number;
		/** A starting offset in the collection */
		offset?: number;
	};
	'glossaries.terms.update': {
		/** Glossary Identifier. Get via [List Glossaries](#operation/api.glossaries.getMany) */
		glossaryId: number;
		/** Term Identifier. Get via [List Terms](#operation/api.glossaries.terms.getMany) */
		termId: number;
		body?: CrowdinTermPatchInput;
	};
	'glossaries.update': {
		/** Glossary Identifier. Get via [List Glossaries](#operation/api.glossaries.getMany) */
		glossaryId: number;
		body?: CrowdinGlossaryPatchInput;
	};
	'languages.create': {
		/** Language name */
		name: string;
		/** Custom language code */
		code: string;
		/** Custom language locale code */
		localeCode: string;
		/** Text direction in custom language. Available values: * 'ltr' — left-to-right * 'rtl' — right-to-left */
		textDirection: 'ltr' | 'rtl';
		/** Array with category names */
		pluralCategoryNames:
			| ['one', 'other']
			| ['one', 'two', 'other']
			| ['one', 'few', 'other']
			| ['one', 'few', 'many', 'other']
			| ['one', 'two', 'few', 'other']
			| ['one', 'two', 'few', 'many', 'other']
			| ['zero', 'one', 'other']
			| ['zero', 'one', 'two', 'few', 'many', 'other']
			| ['other'];
		/** Custom language 3 letters code __Format:__ ISO 6393 code */
		threeLettersCode: string;
		/** Custom language 2 letters code __Format:__ ISO 6391 code */
		twoLettersCode?: string;
		/** Use if custom language is a dialect. Get `id` via [List Supported Languages](#operation/api.languages.getMany) */
		dialectOf?: string;
	};
	'languages.delete': {
		/** Language Identifier. Get via [List Supported Languages](#operation/api.languages.getMany) */
		languageId: string;
	};
	'languages.get': {
		/** Language Identifier. Get via [List Supported Languages](#operation/api.languages.getMany) */
		languageId: string;
	};
	'languages.list': {
		/** A maximum number of items to retrieve */
		limit?: number;
		/** A starting offset in the collection */
		offset?: number;
	};
	'languages.update': {
		/** Language Identifier. Get via [List Supported Languages](#operation/api.languages.getMany) */
		languageId: string;
		body?: CrowdinCustomLanguagePatchInput;
	};
	'managers.create': {
		/** Username of a registered user. The user becomes an `active` manager at once. __Note:__ One of fields `username` or `email` is required. Both cannot be provided simultaneously */
		username?: string;
		/** Email of the person to add. If it belongs to a Crowdin account, the manager is `active` at once. Otherwise the person gets an invitation email and stays `pending` until they accept it. __Note:__ One of fields `username` or `email` is required. Both cannot be provided simultaneously */
		email?: string;
		/** IDs of your projects, or projects you manage, to grant manager access to. Default TMs and glossaries of these projects are granted too. Get via [List Projects](#operation/api.projects.getMany) */
		projectIds?: Array<number>;
		/** IDs of your TMs, or TMs you manage, to grant access to. Get via [List TMs](#operation/api.tms.getMany) */
		tmIds?: Array<number>;
		/** IDs of your glossaries, or glossaries you manage, to grant access to. Get via [List Glossaries](#operation/api.glossaries.getMany) */
		glossaryIds?: Array<number>;
		/** IDs of your style guides, or style guides you manage, to grant access to. Get via [List Style Guides](#operation/api.style-guides.getMany) __Note:__ At least one of `projectIds`, `tmIds`, `glossaryIds` or `styleGuideIds` must not be empty */
		styleGuideIds?: Array<number>;
		/** Personal message added to the notification email */
		message?: string;
	};
	'managers.delete': {
		/** ID of the manager. The same as the manager's user ID for both `active` and `pending` managers. Get via [List Managers](#operation/api.managers.getMany) */
		managerId: number;
	};
	'managers.get': {
		/** ID of the manager. The same as the manager's user ID for both `active` and `pending` managers. Get via [List Managers](#operation/api.managers.getMany) */
		managerId: number;
	};
	'managers.list': {
		/** Filter results by manager status. It can be one status or a list of comma-separated ones. One of: `active`, `pending`. Default is both */
		status?: string;
		/** Filter results to the invitation sent to this email, ignoring case. Applies to `pending` managers only */
		email?: string;
		/** Filter results to managers whose username or full name contains this text, ignoring case */
		search?: string;
		/** Filter results to managers with access to at least one of these projects. It can be one ID or a list of comma-separated ID values */
		projectIds?: string;
		/** Read more about [sorting rules](#section/Introduction/Sorting). Default is `id` */
		orderBy?: 'id' | 'username' | 'createdAt';
		/** A maximum number of items to retrieve */
		limit?: number;
		/** A starting offset in the collection */
		offset?: number;
	};
	'managers.update': {
		/** ID of the manager. The same as the manager's user ID for both `active` and `pending` managers. Get via [List Managers](#operation/api.managers.getMany) */
		managerId: number;
		body?: CrowdinAccountManagerPatchInput;
	};
	'mts.get': {
		/** Machine Translation engine identifier */
		mtId: number;
	};
	'mts.list': {
		/** A maximum number of items to retrieve */
		limit?: number;
		/** A starting offset in the collection */
		offset?: number;
	};
	'mts.translations.create': {
		/** Machine Translation engine identifier */
		mtId: number;
		/** Select a provider for language recognition __Note:__ Is required if the source language is not selected */
		languageRecognitionProvider?: 'crowdin' | 'engine';
		/** Source Language Identifier. Get via [List Supported Languages](#operation/api.languages.getMany) */
		sourceLanguageId?: string;
		/** Target Language Identifier. Get via [List Supported Languages](#operation/api.languages.getMany) */
		targetLanguageId: string;
		/** Strings that should be translated __Note:__ You can translate up to 100 strings at a time. */
		strings: Array<string>;
	};
	'notify.create': {
		/** Message text. __Up to 10000 characters.__ */
		message: string;
	};
	'oauthClients.create': {
		/** Client name shown to users when the client asks for access (2–255 characters) */
		name: string;
		/** URLs the user may return to after authorizing the client */
		redirectUrls: Array<string>;
		/** Client description (up to 10,000 characters) */
		description?: string | null;
		/** Scopes the client may request. Default is `*`. The client cannot get a scope that the token or the app making this request lacks, so a caller without `*` has to list the scopes here. Available scopes: `*`, `user`, `team`, `field`, `notification`, `tm`, `glossary`, `style-guide`, `mt`, `webhook`,… */
		scopes?: Array<string>;
		/** If `true`, the client gets a secret. If `false`, the client is public and authorizes with PKCE only. Default is `true` */
		confidential?: boolean;
	};
	'oauthClients.get': {
		/** ID of the OAuth client. Get via [List OAuth Clients](#operation/api.oauth-clients.getMany) */
		clientId: string;
	};
	'oauthClients.list': {
		/** A maximum number of items to retrieve */
		limit?: number;
		/** A starting offset in the collection */
		offset?: number;
	};
	'projects.advisorsChecks.create': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Optional category to scope the check to. Mutually exclusive with `inspectors`. */
		category?: string;
		/** Optional list of inspectors to re-check. Mutually exclusive with `category`. */
		inspectors?: Array<{
			key: string;
			/** Per-inspector options. Currently only `string_context_relevance` supports AI options. */
			options?: {
				mode?: 'auto' | 'all';
				promptId?: number;
			} | null;
		}>;
	};
	'projects.advisorsChecks.get': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Advisor Check Identifier, consists of 36 characters */
		checkId: string;
	};
	'projects.advisorsInsights.list': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** A maximum number of items to retrieve */
		limit?: number;
		/** A starting offset in the collection */
		offset?: number;
		/** Filter insights by dismissal flag. Omit to return both dismissed and active insights. */
		isDismissed?: boolean;
		/** Filter insights by status (comma-separated) */
		status?: string;
		/** Filter insights by outcome (comma-separated). `flagged` — issue detected; `clear` — on target; `not_applicable` — does not apply. Omit to return all checked insights (never-checked ones are excluded). */
		outcome?: string;
	};
	'projects.advisorsInsights.update': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Insight Identifier */
		insightId: number;
		body?: CrowdinAdvisorInsightPatchInput;
	};
	'projects.aiSettings.get': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
	};
	'projects.aiSettings.update': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		body?: CrowdinProjectAiSettingsPatchInput;
	};
	'projects.applicationsModules.list': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Filter results to file processor modules of the given type. It can be one type or a list of comma-separated type values. Default is all file processor types */
		type?: Array<
			| 'file-post-import'
			| 'file-post-export'
			| 'file-pre-import'
			| 'file-pre-export'
		>;
		/** A maximum number of items to retrieve */
		limit?: number;
		/** A starting offset in the collection */
		offset?: number;
	};
	'projects.applicationsModules.update': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Identifier of the application. Get via [List Application Installations](#operation/api.applications.installations.getMany) */
		applicationIdentifier: string;
		/** Application Module Key. Get via [List Applications](#operation/api.applications.getMany) */
		applicationModuleKey: string;
		body: CrowdinApplicationModuleOrderPatchInput;
	};
	'projects.applicationsModulesAdvisorsInsights.replace': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		applicationIdentifier: string;
		moduleKey: string;
		/** Result of the app's check. `flagged` — issue detected; `clear` — on target; `not_applicable` — inspector does not apply to this project. */
		outcome: 'flagged' | 'clear' | 'not_applicable';
		/** Date when the app performed this check (ISO 8601). Defaults to the time the request is received. */
		checkedAt?: string;
		/** Structured metrics produced by the app for this insight. */
		metrics?: Array<CrowdinAdvisorInsightMetricInput>;
		/** Actionable recommendations the app wants to surface for this insight. */
		recommendations?: Array<CrowdinAdvisorInsightRecommendationInput>;
		/** Free-form data the app wants to keep attached to this insight. Stored as-is — the backend does not interpret its contents. */
		payload?: Record<string, CrowdinJsonValue>;
	};
	'projects.approvals.create': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Translation Identifier. Get via [List String Translations](#operation/api.projects.translations.getMany) */
		translationId: number;
	};
	'projects.approvals.delete': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Approval Identifier. Get via [List Translation Approvals](#operation/api.projects.approvals.getMany) */
		approvalId: number;
	};
	'projects.approvals.deleteMany': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** String Identifier. Get via [List Strings](#operation/api.projects.strings.getMany) __Note:__ Can't be used together with `fileId` */
		stringId?: number;
		/** File Identifier. Get via [List Files](#operation/api.projects.files.getMany) __Note:__ Can't be used together with `stringId` */
		fileId?: number;
	};
	'projects.approvals.get': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Approval Identifier. Get via [List Translation Approvals](#operation/api.projects.approvals.getMany) */
		approvalId: number;
	};
	'projects.approvals.list': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Read more about [sorting rules](#section/Introduction/Sorting) */
		orderBy?: 'id' | 'createdAt';
		/** File Identifier. Get via [List Files](#operation/api.projects.files.getMany) __Note:__ Must be used together with `languageId` */
		fileId?: number;
		/** Label Identifiers. Get via [List Labels](#operation/api.projects.labels.getMany) */
		labelIds?: string;
		/** Label Identifiers. Get via [List Labels](#operation/api.projects.labels.getMany) */
		excludeLabelIds?: string;
		/** String Identifier. Get via [List Strings](#operation/api.projects.strings.getMany) <br> **Note:** Must be used together with `languageId`. Not supported for `assets` */
		stringId?: number;
		/** Language Identifier. Get via [Project Target Languages](#operation/api.projects.get) */
		languageId?: string;
		/** Translation Identifier. Get via [List String Translations](#operation/api.projects.translations.getMany) <br> **Note:** Can't be used with `languageId` in the same request */
		translationId?: number;
		/** A maximum number of items to retrieve */
		limit?: number;
		/** A starting offset in the collection */
		offset?: number;
	};
	'projects.approvals.update': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		body?: Array<
			| {
					op: 'add';
					path: '/-';
					value: Record<string, CrowdinJsonValue>;
			  }
			| {
					op: 'remove';
					path: string;
			  }
		>;
	};
	'projects.branches.create': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Branch name __Note:__ Can't contain `\ / : * ? " < > |` symbols */
		name: string;
		/** Use to provide more details for translators. Title is available in UI only */
		title?: string;
		/** Branch export pattern. Defines branch name and path in resulting translations bundle __Note:__ Can't contain `: * ? " < > |` symbols */
		exportPattern?: string;
		/** Defines priority level for each branch */
		priority?: 'low' | 'normal' | 'high';
	};
	'projects.branches.delete': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Branch Identifier. Get via [List Branches](#operation/api.projects.branches.getMany) */
		branchId: number;
		/** **[Recommended]** Set to `respond-async` (RFC 7240) to delete asynchronously. The endpoint then returns 202 with a delete operation to poll. */
		prefer?: string;
	};
	'projects.branches.get': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Branch Identifier. Get via [List Branches](#operation/api.projects.branches.getMany) */
		branchId: number;
	};
	'projects.branches.list': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Read more about [sorting rules](#section/Introduction/Sorting) */
		orderBy?:
			| 'id'
			| 'name'
			| 'title'
			| 'createdAt'
			| 'updatedAt'
			| 'exportPattern'
			| 'priority';
		/** Filter branch by name */
		name?: string;
		/** A maximum number of items to retrieve */
		limit?: number;
		/** A starting offset in the collection */
		offset?: number;
	};
	'projects.branches.update': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Branch Identifier. Get via [List Branches](#operation/api.projects.branches.getMany) */
		branchId: number;
		body?: CrowdinBranchPatchInput;
	};
	'projects.branchesClones.create': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Source Branch Identifier. Get via [List Branches](#operation/api.projects.branches.getMany). */
		branchId: number;
		/** Branch name __Note:__ Can't contain `\ / : * ? " < > |` symbols */
		name: string;
		/** Use to provide more details for translators. Title is available in UI only */
		title?: string;
		/** If true, the branch is protected from some actions (for example, delete or force-push operations may be restricted) */
		isProtected?: boolean;
	};
	'projects.branchesClones.get': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Source Branch Identifier. Get via [List Branches](#operation/api.projects.branches.getMany) */
		branchId: number;
		/** Clone Branch Identifier, consists of 36 characters. Get via [Clone Branch](#operation/api.projects.branches.clones.post) */
		cloneId: string;
	};
	'projects.branchesClonesBranch.get': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Source Branch Identifier. Get via [List Branches](#operation/api.projects.branches.getMany) */
		branchId: number;
		/** Clone Branch Identifier, consists of 36 characters. Get via [Clone Branch](#operation/api.projects.branches.clones.post) */
		cloneId: string;
	};
	'projects.branchesJobs.get': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Branch Identifier. Get via [List Branches](#operation/api.projects.branches.getMany) */
		branchId: number;
		/** Delete operation identifier (UUID). Returned by the async DELETE (Prefer: respond-async). */
		jobIdentifier: string;
	};
	'projects.branchesLanguagesProgress.get': {
		/** A maximum number of items to retrieve */
		limit?: number;
		/** A starting offset in the collection */
		offset?: number;
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Branch Identifier. Get via [List Branches](#operation/api.projects.branches.getMany) */
		branchId: number;
	};
	'projects.branchesMerges.create': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Branch Identifier. Get via [List Branches](#operation/api.projects.branches.getMany) */
		branchId: number;
		/** Whether to delete branch after merge */
		deleteAfterMerge?: boolean;
		/** Branch that will be merged */
		sourceBranchId: number;
		/** Simulate merging without making any real changes. */
		dryRun?: boolean;
		/** When enabled, conflicted strings will be resolved by accepting changes from the source branch. */
		acceptSourceChanges?: boolean;
	};
	'projects.branchesMerges.get': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Branch Identifier. Get via [List Branches](#operation/api.projects.branches.getMany) */
		branchId: number;
		/** Merge Branch Identifier, consists of 36 characters. Get via [Merge Branch](#operation/api.projects.branches.merges.post) */
		mergeId: string;
	};
	'projects.branchesMergesSummary.get': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Branch Identifier. Get via [List Branches](#operation/api.projects.branches.getMany) */
		branchId: number;
		/** Merge Branch Identifier, consists of 36 characters. Get via [Merge Branch](#operation/api.projects.branches.merges.post) */
		mergeId: string;
	};
	'projects.bundles.create': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Defines name */
		name: string;
		/** Defines export file format. If not provided, files will be exported in their original format. __Note:__ Required for strings-based projects */
		format?: string;
		/** Source patterns */
		sourcePatterns: Array<string>;
		/** Ignore patterns */
		ignorePatterns?: Array<string>;
		/** Bundle export pattern. Defines bundle name in resulting translations bundle. **Required** if `format` is specified. If `format` is not specified, uses default pattern based on file structure __Note:__ Can't contain `: * ? " < > |` symbols */
		exportPattern?: string | null;
		/** Export translations in multilingual file */
		isMultilingual?: boolean;
		/** Add project source language to bundle */
		includeProjectSourceLanguage?: boolean;
		/** Source language export pattern. Works only when `includeProjectSourceLanguage` is enabled. __Note:__ Can't contain `: * ? " < > |` symbols */
		sourceLanguageExportPattern?: string | null;
		/** Add In-Context pseudo-language to bundle */
		includeInContextPseudoLanguage?: boolean;
		/** Label Identifiers. Get via [List Labels](#operation/api.projects.labels.getMany) __Note:__ Can't be used when `format` is `null` */
		labelIds?: Array<number>;
		/** Label Identifiers. Get via [List Labels](#operation/api.projects.labels.getMany) __Note:__ Can't be used when `format` is `null` */
		excludeLabelIds?: Array<number>;
		/** Match rule for labels: - "all" - all labels must be present in string - "any" - any of the labels must be present in string __Note:__ Can only be used when `labelIds` parameter is provided */
		labelMatchRule?: 'all' | 'any' | null;
		/** Match rule for excluded labels: - "all" - all labels must be present in string - "any" - any of the labels must be present in string __Note:__ Can only be used when `excludeLabelIds` parameter is provided */
		excludeLabelMatchRule?: 'all' | 'any' | null;
		/** Language Identifiers. Get via [List Supported Languages](#operation/api.languages.getMany). If provided, bundle will only export specified languages. If not provided, bundle will export all project target languages. */
		languageIds?: Array<string> | null;
	};
	'projects.bundles.delete': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Bundle Identifier. Get via [List Bundles](#operation/api.projects.bundles.getMany) */
		bundleId: number;
	};
	'projects.bundles.get': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Bundle Identifier. Get via [List Bundles](#operation/api.projects.bundles.getMany) */
		bundleId: number;
	};
	'projects.bundles.list': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** A maximum number of items to retrieve */
		limit?: number;
		/** A starting offset in the collection */
		offset?: number;
	};
	'projects.bundles.update': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Bundle Identifier. Get via [List Bundles](#operation/api.projects.bundles.getMany) */
		bundleId: number;
		body?: CrowdinBundlePatchInput;
	};
	'projects.bundlesBranches.get': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Bundle Identifier. Get via [List Bundles](#operation/api.projects.bundles.getMany) */
		bundleId: number;
		/** A maximum number of items to retrieve */
		limit?: number;
		/** A starting offset in the collection */
		offset?: number;
	};
	'projects.bundlesExports.create': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Bundle Identifier. Get via [List Bundles](#operation/api.projects.bundles.getMany) */
		bundleId: number;
		/** Specify target languages for export. Get via [List Supported Languages](#operation/api.languages.getMany) * Leave this field empty to export all target languages */
		targetLanguageIds?: Array<string>;
		/** Defines whether to export only translated strings __Note:__ `true` value can't be used with `skipUntranslatedFiles=true` in same request */
		skipUntranslatedStrings?: boolean;
		/** Defines whether to export only translated files __Note:__ `true` value can't be used with `skipUntranslatedStrings=true` in same request */
		skipUntranslatedFiles?: boolean;
		/** Defines whether to export only approved strings [More info](https://support.crowdin.com/project-settings/export/) */
		exportApprovedOnly?: boolean;
	};
	'projects.bundlesExports.get': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Bundle Identifier. Get via [List Bundles](#operation/api.projects.bundles.getMany) */
		bundleId: number;
		/** Export Identifier, consists of 36 characters. Get via [Export Bundle](#operation/api.projects.bundles.exports.post) */
		exportId: string;
	};
	'projects.bundlesExportsDownload.get': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Bundle Identifier. Get via [List Bundles](#operation/api.projects.bundles.getMany) */
		bundleId: number;
		/** Export Identifier, consists of 36 characters. Get via [Export Bundle](#operation/api.projects.bundles.exports.post) */
		exportId: string;
	};
	'projects.bundlesFiles.get': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Bundle Identifier. Get via [List Bundles](#operation/api.projects.bundles.getMany) */
		bundleId: number;
		/** A maximum number of items to retrieve */
		limit?: number;
		/** A starting offset in the collection */
		offset?: number;
	};
	'projects.comments.create': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** String Identifier. Get via [List Strings](#operation/api.projects.strings.getMany) */
		stringId?: number;
		text: string;
		/** Defines comment or issue */
		type: 'comment' | 'issue';
		/** Target Language Identifier. Get via [List Supported Languages](#operation/api.languages.getMany) */
		targetLanguageId?: string;
		/** Defines issue type */
		issueType?:
			| 'general_question'
			| 'translation_mistake'
			| 'context_request'
			| 'source_mistake';
		attachments?:
			| Array<{
					/** Storage Identifier. Get via [List Storages](#operation/api.storages.getMany) */
					id?: number;
			  }>
			| Array<{
					/** Storage ID returned by the Storage API */
					id?: number;
			  }>;
		/** File Identifier. Get via [List Files](#operation/api.projects.files.getMany) */
		fileId?: number;
	};
	'projects.comments.delete': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** String Comment Identifier. Get via [List String Comments](#operation/api.projects.strings.comments.getMany) */
		commentId: number;
	};
	'projects.comments.get': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** String Comment Identifier. Get via [List String Comments](#operation/api.projects.strings.comments.getMany) */
		commentId: number;
	};
	'projects.comments.list': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Read more about [sorting rules](#section/Introduction/Sorting) */
		orderBy?:
			| 'id'
			| 'text'
			| 'type'
			| 'createdAt'
			| 'resolvedAt'
			| 'issueStatus'
			| 'issueType';
		/** A maximum number of items to retrieve */
		limit?: number;
		/** A starting offset in the collection */
		offset?: number;
		/** String Identifier. Get via [List Strings](#operation/api.projects.strings.getMany) __Note:__ Can't be used together with `fileId` */
		stringId?: number;
		/** File Identifier. Get via [List Files](#operation/api.projects.files.getMany) __Note:__ Can't be used together with `stringId` */
		fileId?: number;
		/** Defines string comment type __Note:__ `type=comment` can't be used with `issueType` or `issueStatus` in same request */
		type?: 'comment' | 'issue';
		/** Defines issue type. It can be one issue type or a list of comma-separated ones */
		issueType?:
			| 'general_question'
			| 'translation_mistake'
			| 'context_request'
			| 'source_mistake';
		/** Defines issue resolution status */
		issueStatus?: 'resolved' | 'unresolved';
	};
	'projects.comments.update': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** String Comment Identifier. Get via [List String Comments](#operation/api.projects.strings.comments.getMany) */
		commentId: number;
		body?: CrowdinStringCommentPatchInput;
	};
	'projects.comments.updateMany': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		body?: CrowdinStringCommentMassPatchInput;
	};
	'projects.commentsAttachments.delete': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** String Comment Identifier. Get via [List String Comments](#operation/api.projects.strings.comments.getMany) */
		commentId: number;
		/** Attachment Identifier */
		attachmentId: number;
	};
	'projects.create': {
		/** Project Name */
		name: string;
		/** Project Identifier */
		identifier?: string;
		/** Source Language Identifier. Get via [List Supported Languages](#operation/api.languages.getMany) */
		sourceLanguageId: string;
		/** Target Languages Identifiers. Get via [List Supported Languages](#operation/api.languages.getMany) */
		targetLanguageIds?: Array<string>;
		/** Defines how users can join the project. Available values: * open – anyone can join the project * private – only invited users can join the project */
		visibility?: 'open' | 'private';
		/** Defines access to project languages. Available values: * open – each project user can access all project languages * moderate – users should join each project language separately */
		languageAccessPolicy?: 'open' | 'moderate';
		/** Custom domain name */
		cname?: string;
		/** Project description */
		description?: string;
		/** Values available: * 0 - Auto * 1 - Count tags * 2 - Skip tags */
		tagsDetection?: 0 | 1 | 2;
		/** Allows machine translations (Microsoft Translator, Google Translate) be visible for translators in the Editor. */
		isMtAllowed?: boolean;
		/** Allow project members work with tasks they assigned to, even if they do not have full access to the language. */
		taskBasedAccessControl?: boolean;
		/** Allows auto-substitution */
		autoSubstitution?: boolean;
		/** Automatically fill in regional dialects. If `true`, all untranslated strings in regional dialects (e.g. Argentine Spanish) will automatically include translations completed in the primary language (e.g. Spanish). */
		autoTranslateDialects?: boolean;
		/** Allows translators to download source files to their machines and upload translations back into the project. Project owner and managers can always download sources and upload translations. */
		publicDownloads?: boolean;
		/** Allows proofreaders to work with hidden strings. Project owner and managers can always access hidden strings */
		hiddenStringsProofreadersAccess?: boolean;
		/** If `true` - machine translations from connected MT engines (e.g. Microsoft Translator, Google Translate) will appear as suggestions in the Editor. __Note:__ If your organization plan is free or opensource - default value of this one will be `true` */
		useGlobalTm?: boolean;
		/** If `true` - show primary language TM suggestions for dialects if there are no dialect-specific ones. */
		showTmSuggestionsDialects?: boolean;
		/** If `true` - only approved suggestions will be saved to the project default TM. */
		tmApprovedSuggestionsOnly?: boolean;
		/** Defines whether to skip untranslated strings */
		skipUntranslatedStrings?: boolean;
		/** Defines whether to export only approved strings */
		exportApprovedOnly?: boolean;
		/** If `true` - QA checks are active */
		qaCheckIsActive?: boolean;
		qaCheckCategories?:
			| CrowdinQaCheckCategoriesInput
			| CrowdinStringBasedqaCheckCategoriesInput;
		qaChecksIgnorableCategories?:
			| CrowdinQaChecksIgnorableCategoriesInput
			| CrowdinStringBasedqaChecksIgnorableCategoriesInput;
		languageMapping?:
			| {
					uk?: CrowdinLanguageMappingUkInput;
			  }
			| {
					uk?: CrowdinStringBasedlanguageMappingUkInput;
			  };
		/** Allow project members to manage glossary terms. The project owner and managers always can add and edit terms. */
		glossaryAccess?: boolean;
		/** Defines how project members will manage glossary terms. The project owner and managers always can add and edit terms. */
		glossaryAccessOption?: 'readOnly' | 'fullAccess' | 'manageDrafts';
		/** Enable the transformation of the placeholders to the unified format to improve the work with TM suggestions */
		normalizePlaceholder?: boolean;
		/** Notification Settings */
		notificationSettings?: {
			/** Notify translators about new strings */
			translatorNewStrings?: boolean;
			/** Notify project managers about new strings */
			managerNewStrings?: boolean;
			/** Notify project managers about language translation/validation completion */
			managerLanguageCompleted?: boolean;
		};
		tmPreTranslate?: {
			enabled?: boolean;
			autoApproveOption?:
				| 'all'
				| 'perfectMatchOnly'
				| 'exceptAutoSubstituted'
				| 'perfectMatchApprovedOnly'
				| 'none';
			minimumMatchRatio?: 'perfect' | '100';
		};
		mtPreTranslate?:
			| {
					enabled?: boolean;
					mts?: Array<CrowdinEngineMtPreTranslateProjectSettingsFormInput>;
			  }
			| {
					enabled?: boolean;
					mts?: Array<CrowdinStringBasedEngineMtPreTranslateProjectSettingsFormInput>;
			  };
		aiPreTranslate?:
			| {
					enabled?: boolean;
					aiPrompts?: Array<CrowdinPromptAiPreTranslateProjectSettingsFormInput>;
			  }
			| {
					enabled?: boolean;
					aiPrompts?: Array<CrowdinStringBasedPromptAiPreTranslateProjectSettingsFormInput>;
			  };
		/** AI Prompt ID to be used as prompt for AI auto-translation as default value */
		preTranslationAiPromptId?: number;
		/** AI Prompt ID to be used as prompt for AI Suggestion action in Editor */
		editorSuggestionAiPromptId?: number;
		/** AI Prompt ID to be used as prompt for QA check action */
		qaCheckActionAiPromptId?: number;
		/** AI Prompt ID to be used as prompt for Advisor string context review */
		contextReviewAiPromptId?: number;
		/** Report Settings Templates Identifier. Get via [List Report Settings Templates](#operation/api.projects.reports.settings-templates.getMany) */
		savingsReportSettingsTemplateId?: number;
		/** Translation Memory ID. If omitted new translation memory will be created. Get via [List TMs](#operation/api.tms.getMany) */
		defaultTmId?: number;
		/** Glossary ID. If omitted new Glossary will be created. Get via [List Glossaries](#operation/api.glossaries.getMany) */
		defaultGlossaryId?: number;
		/** Style Guide IDs to assign to project. Get via [List Style Guides](#operation/api.style-guides.getMany) */
		assignedStyleGuides?: Array<number>;
		/** Enable In-Context translations. __Note:__ Must be used together with `inContextPseudoLanguageId` */
		inContext?: boolean;
		/** Export hidden strings via pseudo-language. __Note:__ If `true` - hidden strings included in the pseudo-language archive will be translatable via In-Context. */
		inContextProcessHiddenStrings?: boolean;
		/** In-Context pseudo-language id. __Note:__ Must be different from project source and target languages */
		inContextPseudoLanguageId?: string;
		/** Context and max.length added in Crowdin will be visible in the downloaded files */
		saveMetaInfoInSource?: boolean;
		/** Defines the project type. To create a file-based project, `type` should be set to 0. */
		type?: 0 | 1;
		/** Defines whether to export only translated file */
		skipUntranslatedFiles?: boolean;
		/** TM perfect match searching mode. Available values: * segmentContext - searching by context * auto - context search for key-value formats and segment search for others * prevAndNextSegment - search by previous and next segment */
		tmContextType?: 'segmentContext' | 'auto' | 'prevAndNextSegment';
	};
	'projects.delete': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
	};
	'projects.dictionaries.list': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Filter progress by Language Identifiers. Get via [List Supported Languages](#operation/api.languages.getMany) */
		languageIds?: string;
	};
	'projects.dictionaries.update': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Language Identifier. Get via [List Supported Languages](#operation/api.languages.getMany) */
		languageId: string;
		body?: CrowdinDictionaryPatchInput;
	};
	'projects.directories.create': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Directory name __Note:__ Can't contain `\ / : * ? " < > |` symbols */
		name: string;
		/** Branch identifier. Get via [List Branches](#operation/api.projects.branches.getMany) __Note:__ Can't be used with `directoryId` in same request */
		branchId?: number;
		/** Parent Directory Identifier. Get via [List Directories](#operation/api.projects.directories.getMany) __Note:__ Can't be used with `branchId` in same request */
		directoryId?: number;
		/** Use to provide more details for translators. Title is available in UI only */
		title?: string;
		/** Directory export pattern. Defines directory name and path in resulting translations bundle __Note:__ Can't contain `: * ? " < > |` symbols */
		exportPattern?: string;
		/** Defines priority level for each branch */
		priority?: 'low' | 'normal' | 'high';
	};
	'projects.directories.delete': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Directory Identifier. Get via [List Directories](#operation/api.projects.directories.getMany) */
		directoryId: number;
		/** **[Recommended]** Set to `respond-async` (RFC 7240) to delete asynchronously. The endpoint then returns 202 with a delete operation to poll. */
		prefer?: string;
	};
	'projects.directories.get': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Directory Identifier. Get via [List Directories](#operation/api.projects.directories.getMany) */
		directoryId: number;
	};
	'projects.directories.list': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Read more about [sorting rules](#section/Introduction/Sorting) */
		orderBy?:
			| 'id'
			| 'name'
			| 'title'
			| 'createdAt'
			| 'updatedAt'
			| 'exportPattern'
			| 'priority';
		/** Filter directories by `branchId` __Note:__ Can't be used with `directoryId` in the same request. To list the directories from all the nested levels within the branch, ensure to use the `recursion` parameter with the `branchId` parameter. */
		branchId?: number;
		/** Filter directories by `directoryId` __Note:__ Can't be used with `branchId` in the same request. To list the directories from all the nested levels within the directory, ensure to use the `recursion` parameter with the `directoryId` parameter. */
		directoryId?: number;
		/** Filter directories by `name` */
		filter?: string;
		/** Use to list directories recursively __Note:__ Works only when `directoryId` or `branchId` parameter is specified */
		recursion?: boolean;
		/** A maximum number of items to retrieve */
		limit?: number;
		/** A starting offset in the collection */
		offset?: number;
	};
	'projects.directories.update': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Directory Identifier. Get via [List Directories](#operation/api.projects.directories.getMany) */
		directoryId: number;
		body?: CrowdinDirectoryPatchInput;
	};
	'projects.directoriesJobs.get': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Directory Identifier. Get via [List Directories](#operation/api.projects.directories.getMany) */
		directoryId: number;
		/** Delete operation identifier (UUID). Returned by the async DELETE (Prefer: respond-async). */
		jobIdentifier: string;
	};
	'projects.directoriesLanguagesProgress.get': {
		/** A maximum number of items to retrieve */
		limit?: number;
		/** A starting offset in the collection */
		offset?: number;
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Directory Identifier. Get via [List Directories](#operation/api.projects.directories.getMany) */
		directoryId: number;
	};
	'projects.discussions.create': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Discussion title, up to 255 characters */
		title: string;
		/** Description of the discussion in Markdown, up to 16000 characters, posted as its first reply. Mention a project member with `@username` to notify them */
		text: string;
		/** ID of the target language the discussion is about. Get via [Project Target Languages](#operation/api.projects.get). `null` or omitted for a discussion about all languages */
		languageId?: string | null;
	};
	'projects.discussions.delete': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** ID of the discussion. Get via [List Project Discussions](#operation/api.projects.discussions.getMany) */
		discussionId: number;
	};
	'projects.discussions.get': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** ID of the discussion. Get via [List Project Discussions](#operation/api.projects.discussions.getMany) */
		discussionId: number;
	};
	'projects.discussions.list': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Filter results to discussions with the given statuses: `open`, `closed`. It can be one status or a list of comma-separated ones. Default is `open` */
		status?: string;
		/** Filter results to discussions started by the given users. Get via [List Project Members](#operation/api.projects.members.getMany). It can be one user ID or a list of comma-separated ones */
		userIds?: string;
		/** Filter results to discussions about the given target languages. Get via [Project Target Languages](#operation/api.projects.get). It can be one language ID or a list of comma-separated ones */
		languageIds?: string;
		/** Filter results to discussions whose title, description or any regular reply contains the given text, up to 255 characters */
		search?: string;
		/** Sort results by `id`, `title`, `createdAt`, `updatedAt` or `repliesCount`. Default is `updatedAt desc`. Read more about [sorting rules](#section/Introduction/Sorting) */
		orderBy?: string;
		/** A maximum number of items to retrieve */
		limit?: number;
		/** A starting offset in the collection */
		offset?: number;
	};
	'projects.discussions.update': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** ID of the discussion. Get via [List Project Discussions](#operation/api.projects.discussions.getMany) */
		discussionId: number;
		body: CrowdinDiscussionPatchInput;
	};
	'projects.discussionsReplies.create': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** ID of the discussion. Get via [List Project Discussions](#operation/api.projects.discussions.getMany) */
		discussionId: number;
		/** Reply text in Markdown, up to 16000 characters. Mention a project member with `@username` to notify them */
		text: string;
	};
	'projects.discussionsReplies.delete': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** ID of the discussion. Get via [List Project Discussions](#operation/api.projects.discussions.getMany) */
		discussionId: number;
		/** ID of the reply. Get via [List Discussion Replies](#operation/api.projects.discussions.replies.getMany) */
		replyId: number;
	};
	'projects.discussionsReplies.get': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** ID of the discussion. Get via [List Project Discussions](#operation/api.projects.discussions.getMany) */
		discussionId: number;
		/** ID of the reply. Get via [List Discussion Replies](#operation/api.projects.discussions.replies.getMany) */
		replyId: number;
	};
	'projects.discussionsReplies.list': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** ID of the discussion. Get via [List Project Discussions](#operation/api.projects.discussions.getMany) */
		discussionId: number;
		/** A maximum number of items to retrieve */
		limit?: number;
		/** A starting offset in the collection */
		offset?: number;
	};
	'projects.discussionsReplies.update': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** ID of the discussion. Get via [List Project Discussions](#operation/api.projects.discussions.getMany) */
		discussionId: number;
		/** ID of the reply. Get via [List Discussion Replies](#operation/api.projects.discussions.replies.getMany) */
		replyId: number;
		body: CrowdinDiscussionReplyPatchInput;
	};
	'projects.distributions.create': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Export mode */
		exportMode?: 'default' | 'bundle';
		/** Distribution name */
		name: string;
		/** Files ids __Note:__ Required for `default` export mode */
		fileIds?: Array<number> | null;
		/** Bundles ids. Get via [List Bundles](#operation/api.projects.bundles.getMany) __Note:__ Required for `bundle` export mode */
		bundleIds?: Array<number>;
	};
	'projects.distributions.delete': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Hash. Get via [List Distributions](#operation/api.distributions.getMany) */
		hash: string;
	};
	'projects.distributions.get': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Hash. Get via [List Distributions](#operation/api.distributions.getMany) */
		hash: string;
	};
	'projects.distributions.list': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** A maximum number of items to retrieve */
		limit?: number;
		/** A starting offset in the collection */
		offset?: number;
	};
	'projects.distributions.update': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Hash. Get via [List Distributions](#operation/api.distributions.getMany) */
		hash: string;
		body?: CrowdinDistributionPatchInput;
	};
	'projects.distributionsRelease.create': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Hash. Get via [List Distributions](#operation/api.distributions.getMany) */
		hash: string;
	};
	'projects.distributionsRelease.get': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Hash. Get via [List Distributions](#operation/api.distributions.getMany) */
		hash: string;
	};
	'projects.fileFormatSettings.create': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Defines file format */
		format: string;
		/** Defines file format settings */
		settings:
			| CrowdinPropertyFileFormatSettingsInput
			| CrowdinXmlFileFormatSettingsInput
			| CrowdinWebXmlFileFormatSettingsInput
			| CrowdinHtmlFileFormatSettingsInput
			| CrowdinAdocFileFormatSettingsInput
			| CrowdinAndroidFileFormatSettingsInput
			| CrowdinMdFileFormatSettingsInput
			| CrowdinMdxV1FileFormatSettingsInput
			| CrowdinMdxV2FileFormatSettingsInput
			| CrowdinFmMdFileFormatSettingsInput
			| CrowdinFmHtmlFileFormatSettingsInput
			| CrowdinMadcapFlsnpFileFormatSettingsInput
			| CrowdinDocxFileFormatSettingsInput
			| CrowdinIdmlFileFormatSettingsInput
			| CrowdinMifFileFormatSettingsInput
			| CrowdinDitaFileFormatSettingsInput
			| CrowdinMediaWikiFileFormatSettingsInput
			| CrowdinArbFileFormatSettingsInput
			| CrowdinJsonFileFormatSettingsInput
			| CrowdinFjsFileFormatSettingsInput
			| CrowdinMacOSXFileFormatSettingsInput
			| CrowdinChromeFileFormatSettingsInput
			| CrowdinCsvFileFormatSettingsInput
			| CrowdinXlsxFileFormatSettingsInput
			| CrowdinXliffFileFormatSettingsInput
			| CrowdinXliffTwoFileFormatSettingsInput
			| CrowdinReactIntlFileFormatSettingsInput
			| CrowdinTxtFileFormatSettingsInput
			| CrowdinJavaScriptFileFormatSettingsInput
			| CrowdinStringCatalogFileFormatSettingsInput
			| CrowdinVdfFileFormatSettingsInput
			| CrowdinOtherFileFormatSettingsInput;
	};
	'projects.fileFormatSettings.delete': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** File Format Settings Identifier. Get via [List Project File Format Settings](#operation/api.projects.file-format-settings.getMany) */
		fileFormatSettingsId: number;
	};
	'projects.fileFormatSettings.get': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** File Format Settings Identifier. Get via [List Project File Format Settings](#operation/api.projects.file-format-settings.getMany) */
		fileFormatSettingsId: number;
	};
	'projects.fileFormatSettings.list': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
	};
	'projects.fileFormatSettings.update': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** File Format Settings Identifier. Get via [List Project File Format Settings](#operation/api.projects.file-format-settings.getMany) */
		fileFormatSettingsId: number;
		body?: CrowdinFileFormatSettingsPatchInput;
	};
	'projects.fileFormatSettingsCustomSegmentations.delete': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** File Format Settings Identifier. Get via [List Project File Format Settings](#operation/api.projects.file-format-settings.getMany) */
		fileFormatSettingsId: number;
	};
	'projects.fileFormatSettingsCustomSegmentations.get': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** File Format Settings Identifier. Get via [List Project File Format Settings](#operation/api.projects.file-format-settings.getMany) */
		fileFormatSettingsId: number;
	};
	'projects.files.create': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Storage Identifier. Get via [List Storages](#operation/api.storages.getMany) */
		storageId: number;
		/** File name __Note:__ Can't contain `\ / : * ? " < > |` symbols. `ZIP` files are not allowed. */
		name: string;
		/** Branch Identifier — defines branch to which file will be added. Get via [List Branches](#operation/api.projects.branches.getMany) __Note:__ Can't be used with `directoryId` in same request */
		branchId?: number;
		/** Directory Identifier — defines directory to which file will be added. Get via [List Directories](#operation/api.projects.directories.getMany) __Note:__ Can't be used with `branchId` in same request */
		directoryId?: number;
		/** Use to provide more details for translators. Title is available in UI only */
		title?: string;
		/** Use to provide context about whole file */
		context?: string;
		type?: CrowdinProjectFileTypeInput;
		/** Using latest parser version by default. __Note:__ Must be used together with `type` */
		parserVersion?: number;
		importOptions?: CrowdinFileImportOptionsInput;
		exportOptions?: CrowdinFileExportOptionsInput;
		/** Set Target Languages the file should not be translated into. Do not use this option if the file should be available for all project languages. */
		excludedTargetLanguages?: Array<string> | null;
		/** Attach labels to strings. Get via [List Labels](#operation/api.projects.labels.getMany) */
		attachLabelIds?: Array<number>;
	};
	'projects.files.delete': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** File Identifier. Get via [List Files](#operation/api.projects.files.getMany) */
		fileId: number;
		/** **[Recommended]** Set to `respond-async` (RFC 7240) to delete asynchronously. The endpoint then returns 202 with a delete operation to poll. */
		prefer?: string;
	};
	'projects.files.get': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** File Identifier. Get via [List Files](#operation/api.projects.files.getMany) */
		fileId: number;
	};
	'projects.files.list': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Read more about [sorting rules](#section/Introduction/Sorting) */
		orderBy?:
			| 'id'
			| 'name'
			| 'title'
			| 'status'
			| 'exportPattern'
			| 'priority'
			| 'createdAt'
			| 'updatedAt';
		/** List branch files __Note:__ Can't be used with `directoryId` in the same request. To list the files from all the nested levels within the branch, ensure to use the `recursion` parameter with the `branchId` parameter. */
		branchId?: number;
		/** List directory files __Note:__ Can't be used with `branchId` in the same request. To list the files from all the nested levels within the directory, ensure to use the `recursion` parameter with the `directoryId` parameter. */
		directoryId?: number;
		/** Filter files by `name` */
		filter?: string;
		/** Use to list files recursively __Note:__ Works only when `directoryId` or `branchId` parameter is specified */
		recursion?: boolean;
		/** A maximum number of items to retrieve */
		limit?: number;
		/** A starting offset in the collection */
		offset?: number;
	};
	'projects.files.replace': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** File Identifier. Get via [List Files](#operation/api.projects.files.getMany) */
		fileId: number;
		/** Storage Identifier. Get via [List Storages](#operation/api.storages.getMany) */
		storageId?: number;
		/** File name __Note:__ Can't contain `\ / : * ? " < > |` symbols. */
		name?: string;
		/** Defines whether to keep existing translations and approvals for updated strings */
		updateOption?:
			| 'clear_translations_and_approvals'
			| 'keep_translations'
			| 'keep_translations_and_approvals';
		importOptions?: CrowdinFileUpdateImportOptionsInput;
		exportOptions?: CrowdinFileExportOptionsInput;
		/** Attach labels to updated strings. Get via [List Labels](#operation/api.projects.labels.getMany) */
		attachLabelIds?: Array<number>;
		/** Detach labels from updated strings. Get via [List Labels](#operation/api.projects.labels.getMany) */
		detachLabelIds?: Array<number>;
		/** Enable to replace context, that have been modified in Crowdin. */
		replaceModifiedContext?: boolean;
		/** Revision Identifier. Get via [List File Revisions](#operation/api.projects.files.revisions.getMany) */
		revisionId?: number;
	};
	'projects.files.update': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** File Identifier. Get via [List Files](#operation/api.projects.files.getMany) */
		fileId: number;
		body?: CrowdinFilePatchInput;
	};
	'projects.filesDownload.get': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** File Identifier. Get via [List Files](#operation/api.projects.files.getMany) */
		fileId: number;
	};
	'projects.filesJobs.get': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** File Identifier. Get via [List Files](#operation/api.projects.files.getMany) */
		fileId: number;
		/** Delete operation identifier (UUID). Returned by the async DELETE (Prefer: respond-async). */
		jobIdentifier: string;
	};
	'projects.filesLanguagesProgress.get': {
		/** A maximum number of items to retrieve */
		limit?: number;
		/** A starting offset in the collection */
		offset?: number;
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** File Identifier. Get via [List Files](#operation/api.projects.files.getMany) */
		fileId: number;
	};
	'projects.filesPreview.get': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** File Identifier. Get via [List Files](#operation/api.projects.files.getMany) */
		fileId: number;
	};
	'projects.filesReferences.create': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** File Identifier. Get via [List Files](#operation/api.projects.files.getMany) */
		fileId: number;
		/** Storage Identifier. Get via [List Storages](#operation/api.storages.getMany) */
		storageId: number;
		/** Reference file name */
		name: string;
	};
	'projects.filesReferences.delete': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** File Identifier. Get via [List Files](#operation/api.projects.files.getMany) */
		fileId: number;
		/** Reference Identifier */
		referenceId: number;
	};
	'projects.filesReferences.get': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** File Identifier. Get via [List Files](#operation/api.projects.files.getMany) */
		fileId: number;
		/** Reference Identifier */
		referenceId: number;
	};
	'projects.filesReferences.list': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** File Identifier. Get via [List Files](#operation/api.projects.files.getMany) */
		fileId: number;
		/** A maximum number of items to retrieve */
		limit?: number;
		/** A starting offset in the collection */
		offset?: number;
	};
	'projects.filesRevisions.get': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** File Identifier. Get via [List Files](#operation/api.projects.files.getMany) */
		fileId: number;
		/** Revision Identifier. Get via [List File Revisions](#operation/api.projects.files.revisions.getMany) */
		revisionId: number;
	};
	'projects.filesRevisions.list': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** File Identifier. Get via [List Files](#operation/api.projects.files.getMany) */
		fileId: number;
		/** Project Member Identifier. Get via [List Project Members](#operation/api.projects.members.getMany) */
		userId?: number;
		/** A maximum number of items to retrieve */
		limit?: number;
		/** A starting offset in the collection */
		offset?: number;
	};
	'projects.get': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
	};
	'projects.glossariesConcordance.create': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Source Language Identifier. Get via [List Supported Languages](#operation/api.languages.getMany) */
		sourceLanguageId: string;
		/** Target Language Identifier. Get via [List Supported Languages](#operation/api.languages.getMany) */
		targetLanguageId: string;
		/** Expressions to search __Note:__ Can't be used with `expression` in same request */
		expressions: Array<string>;
		/** Expression to search __Note:__ Can't be used with `expressions` in same request */
		expression?: string;
	};
	'projects.joinRequests.get': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** ID of the join request. Get via [List Project Join Requests](#operation/api.projects.join-requests.getMany) */
		joinRequestId: number;
	};
	'projects.joinRequests.list': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Filter results to join requests with the given statuses: `pending`, `accepted`, `rejected`. It can be one status or a list of comma-separated ones. Default is `pending` */
		status?: string;
		/** Filter results to join requests for the given target languages. Get via [Project Target Languages](#operation/api.projects.get). It can be one language ID or a list of comma-separated ones */
		languageIds?: string;
		/** Filter results to join requests sent by the given users. It can be one user ID or a list of comma-separated ones */
		userIds?: string;
		/** Sort results by `id` or `createdAt`. Read more about [sorting rules](#section/Introduction/Sorting) */
		orderBy?: 'id' | 'createdAt';
		/** A maximum number of items to retrieve */
		limit?: number;
		/** A starting offset in the collection */
		offset?: number;
	};
	'projects.joinRequests.update': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** ID of the join request. Get via [List Project Join Requests](#operation/api.projects.join-requests.getMany) */
		joinRequestId: number;
		body?: CrowdinJoinRequestPatchInput;
	};
	'projects.labels.create': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Label title */
		title: string;
	};
	'projects.labels.delete': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Label Identifier. Get via [List Labels](#operation/api.projects.labels.getMany) */
		labelId: number;
	};
	'projects.labels.get': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Label Identifier. Get via [List Labels](#operation/api.projects.labels.getMany) */
		labelId: number;
	};
	'projects.labels.list': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Read more about [sorting rules](#section/Introduction/Sorting) */
		orderBy?: 'id' | 'title';
		/** A maximum number of items to retrieve */
		limit?: number;
		/** A starting offset in the collection */
		offset?: number;
	};
	'projects.labels.update': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Label Identifier. Get via [List Labels](#operation/api.projects.labels.getMany) */
		labelId: number;
		body?: CrowdinLabelPatchInput;
	};
	'projects.labelsScreenshots.create': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Label Identifier. Get via [List Labels](#operation/api.projects.labels.getMany) */
		labelId: number;
		/** Screenshot Identifiers. Get via [List Screenshots](#operation/api.projects.screenshots.getMany) __Note:__ You can assign up to 500 screenshots at a time. */
		screenshotIds: Array<number>;
	};
	'projects.labelsScreenshots.delete': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Label Identifier. Get via [List Labels](#operation/api.projects.labels.getMany) */
		labelId: number;
		/** Screenshots Identifiers. Get via [List Screenshots](#operation/api.projects.screenshots.getMany) __Note:__ You can unassign up to 500 screenshots at a time. */
		screenshotIds: string;
	};
	'projects.labelsStrings.create': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Label Identifier. Get via [List Labels](#operation/api.projects.labels.getMany) */
		labelId: number;
		/** String Identifiers. Get via [List Strings](#operation/api.projects.strings.getMany) __Note:__ You can assign up to 500 strings at a time. */
		stringIds: Array<number>;
	};
	'projects.labelsStrings.delete': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Label Identifier. Get via [List Labels](#operation/api.projects.labels.getMany) */
		labelId: number;
		/** String Identifiers. Get via [List Strings](#operation/api.projects.strings.getMany) __Note:__ You can unassign up to 500 strings at a time. */
		stringIds: string;
	};
	'projects.languagesProgress.get': {
		/** A maximum number of items to retrieve */
		limit?: number;
		/** A starting offset in the collection */
		offset?: number;
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Language Identifier. Get via [Project Target Languages](#operation/api.projects.get) */
		languageId: string;
		/** Filter results to files of the specified branches, including files in their nested directories. It can be one ID or a list of comma-separated ID values. Up to 50 values. Get via [List Branches](#operation/api.projects.branches.getMany) __Note:__ Can't be used with `directoryIds` or `fileIds` in… */
		branchIds?: string;
		/** Filter results to files of the specified directories, including files in their nested directories. It can be one ID or a list of comma-separated ID values. Up to 50 values. Get via [List Directories](#operation/api.projects.directories.getMany) __Note:__ Can't be used with `branchIds` or… */
		directoryIds?: string;
		/** Filter results to the specified files. It can be one ID or a list of comma-separated ID values. Up to 50 values. Get via [List Files](#operation/api.projects.files.getMany) __Note:__ Can't be used with `branchIds` or `directoryIds` in the same request */
		fileIds?: string;
	};
	'projects.languagesProgress.list': {
		/** A maximum number of items to retrieve */
		limit?: number;
		/** A starting offset in the collection */
		offset?: number;
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Filter progress by Language Identifier. Get via [Project Target Languages](#operation/api.projects.get) */
		languageIds?: string;
	};
	'projects.languagesTranslations.list': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Language Identifier. Get via [Project Target Languages](#operation/api.projects.get) */
		languageId: string;
		/** Read more about [sorting rules](#section/Introduction/Sorting) */
		orderBy?: 'text' | 'stringId' | 'translationId' | 'createdAt';
		/** Filter translations by `stringIds`. Get via [List Strings](#operation/api.projects.strings.getMany) */
		stringIds?: string;
		/** Filter translations by `labelIds`. Get via [List Labels](#operation/api.projects.labels.getMany) */
		labelIds?: string;
		/** Filter translations by `fileId`. Get via [List Files](#operation/api.projects.files.getMany) __Note:__ Can't be used with `branchId` or `directoryId` in the same request */
		fileId?: number;
		/** Branch Identifier. Get via [List Branches](#operation/api.projects.branches.getMany) __Note:__ Can't be used with `fileId` or `directoryId` in the same request */
		branchId?: number;
		/** Directory Identifier. Get via [List Directories](#operation/api.projects.directories.getMany) __Note:__ Can't be used with `fileId` or `branchId` in same request */
		directoryId?: number;
		/** Only approved translations */
		approvedOnly?: 0 | 1;
		/** Filter translations by [CroQL](https://developer.crowdin.com/croql/) __Note:__ Can't be used with `stringIds`, `labelIds`, `fileId` or `approvedOnly` in same request */
		croql?: string;
		/** Enable denormalize placeholders */
		denormalizePlaceholders?: 0 | 1;
		/** A maximum number of items to retrieve */
		limit?: number;
		/** A starting offset in the collection */
		offset?: number;
	};
	'projects.list': {
		/** Read more about [sorting rules](#section/Introduction/Sorting) */
		orderBy?:
			| 'id'
			| 'name'
			| 'identifier'
			| 'description'
			| 'createdAt'
			| 'updatedAt'
			| 'lastActivity';
		/** Filter projects by `name` */
		filter?: string;
		/** User Identifier. Get via [Get Authenticated User](#operation/api.user.get) */
		userId?: number;
		/** Projects with Manager Access * 0 - false * 1 - true */
		hasManagerAccess?: 1 | 0;
		/** Set type to 0 to get all file based projects */
		type?: 0 | 1;
		/** A maximum number of items to retrieve */
		limit?: number;
		/** A starting offset in the collection */
		offset?: number;
	};
	'projects.logo.delete': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
	};
	'projects.logo.replace': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** A unique identifier for the storage. Storage is where you add files, before they can be added to your organization. [More about Storage](#tag/Storage). */
		storageId: number;
	};
	'projects.members.create': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** User Identifier. Get via [List Users](#operation/api.projects.members.getMany) __Note:__ One of fields `userIds`, `usernames` or `emails` is required */
		userIds?: Array<number>;
		/** User Names. Get via [List Users](#operation/api.projects.members.getMany) __Note:__ One of fields `userIds`, `usernames` or `emails` is required */
		usernames?: Array<string>;
		/** User Emails. __Note:__ One of fields `userIds`, `usernames` or `emails` is required */
		emails?: Array<string>;
		/** Grant manager access to a project */
		managerAccess?: boolean;
		/** Grant developer access to a project */
		developerAccess?: boolean;
		/** Array of objects. For creating user with `member` role leave this field empty __Note:__ `managerAccess`, `developerAccess` and `roles` parameters are mutually exclusive */
		roles?: Array<CrowdinCrowdinRolePermissionInput>;
		/** Custom message added to the invitation email */
		message?: string;
	};
	'projects.members.delete': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Project Member Identifier. Get via [List Project Members](#operation/api.projects.members.getMany) */
		memberId: number;
	};
	'projects.members.get': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Project Member Identifier. Get via [List Project Members](#operation/api.projects.members.getMany) */
		memberId: number;
	};
	'projects.members.list': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Read more about [sorting rules](#section/Introduction/Sorting) */
		orderBy?: 'id' | 'username' | 'fullName';
		/** Search users by `firstName`, `lastName` or `username` */
		search?: string;
		/** Filter results to members with this role. `pending` also returns users who asked to join the project. Get their requests via [List Project Join Requests](#operation/api.projects.join-requests.getMany). Developers can't filter by `pending`, and a language coordinator gets pending users only for… */
		role?:
			| 'all'
			| 'manager'
			| 'developer'
			| 'language_coordinator'
			| 'proofreader'
			| 'translator'
			| 'blocked'
			| 'pending';
		/** Filter results to members with access to this target language. Get via [Project Target Languages](#operation/api.projects.get) */
		languageId?: string;
		/** A maximum number of items to retrieve */
		limit?: number;
		/** A starting offset in the collection */
		offset?: number;
	};
	'projects.members.replace': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Project Member Identifier. Get via [List Project Members](#operation/api.projects.members.getMany) */
		memberId: number;
		/** Grant manager access to a project */
		managerAccess?: boolean;
		/** Grant developer access to a project */
		developerAccess?: boolean;
		/** Array of objects */
		roles?: Array<CrowdinCrowdinRolePermissionInput>;
	};
	'projects.notify.create': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** User Identifier. Get via [List Users](#operation/api.users.getMany) */
		userIds?: Array<number>;
		/** Message text. __Up to 10000 characters.__ */
		message: string;
		role?: 'owner' | 'manager';
	};
	'projects.preTranslations.create': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Set of languages to which auto-translation should be applied. Get via [List Supported Languages](#operation/api.languages.getMany) */
		languageIds?: Array<string>;
		/** Files array that should be translated __Note:__ Required unless `directoryIds` or `branchIds` is set */
		fileIds?: Array<number>;
		/** Directories array that should be translated. Includes all nested files */
		directoryIds?: Array<number>;
		/** Branches array that should be translated. Includes all nested files */
		branchIds?: Array<number>;
		/** **Deprecated.** Use the `scope` parameter instead: - pass `scope: "untranslated"` to apply auto-translation to untranslated strings only (equivalent to the legacy `true`), - pass `scope: "all"` to apply auto-translation to both untranslated and translated strings (equivalent to the legacy… */
		translateUntranslatedOnly?: boolean;
		/** Label Identifiers. Get via [List Labels](#operation/api.projects.labels.getMany) */
		labelIds?: Array<number>;
		/** Label Identifiers. Get via [List Labels](#operation/api.projects.labels.getMany) */
		excludeLabelIds?: Array<number>;
		/** How a string is matched against `labelIds`. One of: `all` — the string carries every one of the labels, `any` — at least one of them. Default is `all` __Note:__ Must be used together with `labelIds` */
		labelMatchRule?: 'all' | 'any';
		/** How a string is matched against `excludeLabelIds`. One of: `all` — only a string carrying every one of the labels is skipped, `any` — a string carrying at least one of them is skipped. Default is `all` __Note:__ Must be used together with `excludeLabelIds` */
		excludeLabelMatchRule?: 'all' | 'any';
		/** Defines auto-translation method. Available values: - 'tm' – auto-translation via Translation Memory - 'mt' – auto-translation via Machine Translation. 'mt' should be used with `engineId` parameter - 'ai' – auto-translation via AI. 'ai' should be used with `aiPromptId` parameter */
		method?: 'tm' | 'mt' | 'ai';
		priority?: 'low' | 'normal' | 'high';
		/** Machine Translation engine Identifier. Read more about how to get the [MT engine identifier](https://support.crowdin.com/configuring-machine-translation-engines#mt-engine-ids). */
		engineId?: number;
		/** AI Prompt Identifier. Get via [List AI Prompts](#operation/api.ai.prompts.getMany) */
		aiPromptId?: number;
		/** Defines which translations added by TM auto-translation should be auto-approved. Available values: - 'all' – all - 'perfectMatchOnly' – with perfect TM match - 'exceptAutoSubstituted' – all (skip auto-substituted suggestions) - 'perfectMatchApprovedOnly' - with perfect TM match (approved… */
		autoApproveOption?:
			| 'all'
			| 'exceptAutoSubstituted'
			| 'perfectMatchApprovedOnly'
			| 'perfectMatchOnly'
			| 'none';
		/** Adds translations even if the same translation already exists. Default is `false`. __Note:__ Cannot be used when `replaceTranslationsOption` is `all` (replacing all translations already overrides duplicate handling). */
		duplicateTranslations?: boolean;
		/** Skip strings that already have approved translations. Default is `false`. __Note:__ Cannot be used together with `resetApprovalStatus`. */
		skipApprovedTranslations?: boolean;
		/** Which strings to apply auto-translation to. Default is `untranslated`. Available values: - 'untranslated' – strings without an existing translation (default) - 'translated' – strings that already have a translation (re-translation) - 'all' – both untranslated and translated strings __Note:__… */
		scope?: 'untranslated' | 'translated' | 'all';
		/** Re-translates only if a string's current translation was modified prior to this date. Useful after modifying contextual resources like screenshots, style guides, or glossaries. __Note:__ Requires `scope` to be `translated` or `all`. Cannot be used with `scope: "untranslated"` or… */
		translationModifiedBefore?: string | null;
		/** Re-translates only if a string's current translation was modified after this date. Can be combined with `translationModifiedBefore` to define a date range. __Note:__ Cannot be later than `translationModifiedBefore`. Requires `scope` to be `translated` or `all`. Cannot be used with `scope:… */
		translationModifiedAfter?: string | null;
		/** Defines whether to replace existing translations with new auto-translations. Default is `none`. Available values: - 'none' – add the new translation alongside existing ones (default) - 'autoTranslated' – replace auto-generated translations (TM, MT, AI). Human translations are kept - 'all' –… */
		replaceTranslationsOption?: 'none' | 'autoTranslated' | 'all';
		/** Removes approval on existing translations when applying auto-translations. Default is `false`. __Note:__ Requires `scope` to be `translated` or `all`. Cannot be used together with `skipApprovedTranslations`, `autoApproveOption` (any value other than `none`), or when `replaceTranslationsOption`… */
		resetApprovalStatus?: boolean;
		/** If `true`, the user who started the Auto-Translation is notified when it finishes, fails or is canceled. __Note:__ The notification is sent only via the channels the user enabled for the Auto-Translation notification group */
		notifyOnCompletion?: boolean;
		/** Applies auto-translation only for the strings with perfect match (source text and contextual information are identical) __Note:__ Works only with TM auto-translation method */
		translateWithPerfectMatchOnly?: boolean;
		fallbackLanguages?: CrowdinFallbackLanguagesSchemeInput;
		/** Source language identifier. Get via [Project Target Languages](#operation/api.projects.get) */
		sourceLanguageId?: string;
		/** Custom instruction for AI auto-translation. This instruction will be appended to the AI prompt text. __Note:__ Available only for AI auto-translation method */
		customInstruction?: string;
		/** Task Identifier. Get via [List Tasks](#operation/api.projects.tasks.getMany) */
		taskId?: number;
	};
	'projects.preTranslations.get': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Auto-translation Identifier. Get via [Apply Auto-Translation](#operation/api.projects.pre-translations.post) */
		jobIdentifier: string;
	};
	'projects.preTranslations.list': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Read more about [sorting rules](#section/Introduction/Sorting) */
		orderBy?: 'priority' | 'status' | 'createdAt';
		/** A maximum number of items to retrieve */
		limit?: number;
		/** A starting offset in the collection */
		offset?: number;
	};
	'projects.preTranslations.update': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Auto-translation Identifier. Get via [Apply Auto-Translation](#operation/api.projects.pre-translations.post) */
		jobIdentifier: string;
		body?: CrowdinPreTranslationPatchInput;
	};
	'projects.preTranslations.updateMany': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		body?: CrowdinPreTranslationMassPatchInput;
	};
	'projects.preTranslationsReport.get': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Auto-translation Identifier. Get via [Apply Auto-Translation](#operation/api.projects.pre-translations.post) */
		jobIdentifier: string;
	};
	'projects.qaChecks.list': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** A maximum number of items to retrieve */
		limit?: number;
		/** A starting offset in the collection */
		offset?: number;
		/** Defines category of QA check issue. It can be one category or a list of comma-separated ones */
		category?:
			| 'empty'
			| 'variables'
			| 'tags'
			| 'punctuation'
			| 'symbol_register'
			| 'spaces'
			| 'size'
			| 'special_symbols'
			| 'wrong_translation'
			| 'spellcheck'
			| 'icu'
			| 'numbers'
			| 'ai'
			| 'outdated';
		/** Defines the QA check issue validation type. It can be one validation type or a list of comma-separated ones */
		validation?:
			| 'empty_string_check'
			| 'empty_suggestion_check'
			| 'max_length_check'
			| 'tags_check'
			| 'mismatch_ids_check'
			| 'cdata_check'
			| 'specials_symbols_check'
			| 'leading_newlines_check'
			| 'trailing_newlines_check'
			| 'leading_spaces_check'
			| 'trailing_spaces_check'
			| 'multiple_spaces_check'
			| 'custom_blocked_variables_check'
			| 'highest_priority_custom_variables_check'
			| 'highest_priority_variables_check'
			| 'c_variables_check'
			| 'python_variables_check'
			| 'rails_variables_check'
			| 'java_variables_check'
			| 'dot_net_variables_check'
			| 'twig_variables_check'
			| 'php_variables_check'
			| 'freemarker_variables_check'
			| 'lowest_priority_variable_check'
			| 'lowest_priority_custom_variables_check'
			| 'punctuation_check'
			| 'spaces_before_punctuation_check'
			| 'spaces_after_punctuation_check'
			| 'non_breaking_spaces_check'
			| 'capitalize_check'
			| 'multiple_uppercase_check'
			| 'parentheses_check'
			| 'entities_check'
			| 'escaped_quotes_check'
			| 'wrong_translation_issue_check'
			| 'spellcheck'
			| 'icu_check'
			| 'numbers_check'
			| 'ai_check'
			| 'outdated_translation_check';
		/** Filter progress by Language Identifier. Get via [Project Target Languages](#operation/api.projects.get) */
		languageIds?: string;
		/** Filter the collection by the specified task id. Get via [List Tasks](#operation/api.projects.tasks.getMany) */
		taskId?: number;
		/** Filter the collection by the specified file id. Get via [List Files](#operation/api.projects.files.getMany) */
		fileId?: number;
	};
	'projects.qaChecksRevalidate.create': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** QA check categories to revalidate. If not specified, all active categories that support revalidation will be checked. `terms` is deprecated. You can get the list of available QA check categories via [Get Project](#operation/api.projects.get) */
		qaCheckCategories?: Array<'ai' | 'terms'>;
		/** Language IDs to revalidate. If not specified, all languages will be checked. Get Project Target Languages via [Get Project](#operation/api.projects.get) */
		languageIds?: Array<string>;
		/** If true, only languages with failed QA checks will be revalidated */
		failedOnly?: boolean;
	};
	'projects.qaChecksRevalidate.delete': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** QA Checks Revalidation Identifier, consists of 36 characters. Get via [Revalidate QA Checks](#operation/api.projects.qa-checks.revalidate.post) */
		revalidationId: string;
	};
	'projects.qaChecksRevalidate.get': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** QA Checks Revalidation Identifier, consists of 36 characters. Get via [Revalidate QA Checks](#operation/api.projects.qa-checks.revalidate.post) */
		revalidationId: string;
	};
	'projects.reports.create': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** pre-translate-efficiency(deprecated), pre-translate-accuracy */
		name:
			| 'pre-translate-efficiency'
			| 'pre-translate-accuracy'
			| 'translator-accuracy'
			| 'costs-estimation-pe'
			| 'translation-costs-pe'
			| 'top-members'
			| 'contribution-raw-data'
			| 'source-content-updates'
			| 'project-members'
			| 'editor-issues'
			| 'qa-check-issues'
			| 'saving-activity'
			| 'translation-activity'
			| 'time-spent';
		schema:
			| (
					| CrowdinPreTranslateAccuracyReportGeneralInput
					| CrowdinPreTranslateAccuracyReportByTaskInput
			  )
			| CrowdinTranslatorAccuracyReportGeneralInput
			| (
					| CrowdinCostsEstimationPeReportGeneralInput
					| CrowdinCostsEstimationPeReportByTaskInput
			  )
			| (
					| CrowdinTranslationCostsPeReportGeneralInput
					| CrowdinTranslationCostsPeReportByTaskInput
			  )
			| {
					/** Defines report unit */
					unit?: 'strings' | 'words' | 'chars' | 'chars_with_spaces';
					/** Language Identifier for which the report should be generated. Get via [List Supported Languages](#operation/api.languages.getMany) */
					languageId?: string;
					/** Defines export file format */
					format?: 'xlsx' | 'csv' | 'json';
					/** Report date from in UTC, ISO 8601 */
					dateFrom?: string;
					/** Report date to in UTC, ISO 8601 */
					dateTo?: string;
					/** Array of user ids. Get via [List Project Members](#operation/api.projects.members.getMany) */
					userIds?: Array<number>;
			  }
			| (
					| CrowdinContributionReportGeneralInput
					| CrowdinContributionReportByTaskInput
			  )
			| CrowdinSourceContentUpdatesReportInput
			| CrowdinProjectMembersReportInput
			| CrowdinEditorIssuesReportInput
			| CrowdinProjectQaCheckIssuesReportInput
			| CrowdinSavingActivityReportInput
			| CrowdinProjectConsumptionReportInput
			| CrowdinProjectTimeSpentReportInput;
	};
	'projects.reports.get': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Report Identifier, consists of 36 characters */
		reportId: string;
	};
	'projects.reportsDownload.get': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Report Identifier, consists of 36 characters */
		reportId: string;
	};
	'projects.reportsSettingsTemplates.create': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Template name */
		name: string;
		/** Defines report currency */
		currency:
			| 'USD'
			| 'EUR'
			| 'JPY'
			| 'GBP'
			| 'AUD'
			| 'CAD'
			| 'CHF'
			| 'CNY'
			| 'SEK'
			| 'NZD'
			| 'MXN'
			| 'SGD'
			| 'HKD'
			| 'NOK'
			| 'KRW'
			| 'TRY'
			| 'RUB'
			| 'INR'
			| 'BRL'
			| 'ZAR'
			| 'GEL'
			| 'UAH'
			| 'DDK'
			| 'PLN';
		/** Defines report unit */
		unit: 'strings' | 'words' | 'chars' | 'chars_with_spaces' | 'hours';
		config:
			| CrowdinPostEditReportSettingsTemplateFormConfigInput
			| CrowdinHourlyReportSettingsTemplateFormConfigInput;
		/** Defines report public */
		isPublic?: boolean;
		/** Defines a report as global */
		isGlobal?: boolean;
	};
	'projects.reportsSettingsTemplates.delete': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Report Settings Template Identifier. Get via [List Report Settings Template](#operation/api.projects.reports.settings-templates.getMany) */
		reportSettingsTemplateId: number;
	};
	'projects.reportsSettingsTemplates.get': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Report Settings Template Identifier. Get via [List Report Settings Template](#operation/api.projects.reports.settings-templates.getMany) */
		reportSettingsTemplateId: number;
	};
	'projects.reportsSettingsTemplates.list': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** A maximum number of items to retrieve */
		limit?: number;
		/** A starting offset in the collection */
		offset?: number;
	};
	'projects.reportsSettingsTemplates.update': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Report Settings Template Identifier. Get via [List Report Settings Template](#operation/api.projects.reports.settings-templates.getMany) */
		reportSettingsTemplateId: number;
		body?: CrowdinReportSettingsTemplatePatchInput;
	};
	'projects.screenshots.create': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Storage Identifier. Get via [List Storages](#operation/api.storages.getMany). Storage file must be image in one of the following formats: * 'jpeg' * 'jpg' * 'png' * 'gif' */
		storageId: number;
		/** Screenshot name */
		name: string;
		/** Automatically tags screenshot */
		autoTag?: boolean;
		/** File Identifier. Get via [List Files](#operation/api.projects.files.getMany) __Note:__ Must be used together with `autoTag`. Can't be used with `directoryId` or `branchId` in same request */
		fileId?: number;
		/** Branch identifier. Get via [List Branches](#operation/api.projects.branches.getMany) __Note:__ Must be used together with `autoTag`. Can't be used with `fileId` or `directoryId` in the same request */
		branchId?: number;
		/** Directory Identifier. Get via [List Directories](#operation/api.projects.directories.getMany) __Note:__ Must be used together with `autoTag`. Can't be used with fileId or branchId in same request */
		directoryId?: number;
		/** Attach labels to the screenshot. Get label ids via [List Labels](#operation/api.projects.labels.getMany) */
		labelIds?: Array<number>;
	};
	'projects.screenshots.delete': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Screenshot Identifier. Get via [List Screenshots](#operation/api.projects.screenshots.getMany) */
		screenshotId: number;
	};
	'projects.screenshots.get': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Screenshot Identifier. Get via [List Screenshots](#operation/api.projects.screenshots.getMany) */
		screenshotId: number;
	};
	'projects.screenshots.list': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Search screenshots by name, tagged strings or file names that include screenshots. */
		search?: string;
		/** Read more about [sorting rules](#section/Introduction/Sorting) */
		orderBy?: 'id' | 'name' | 'tagsCount' | 'createdAt' | 'updatedAt';
		/** String Identifier. Get via [List Strings](#operation/api.projects.strings.getMany). __Note:__ Can't be used with `stringIds` in the same request. */
		stringId?: number;
		/** String Identifiers. Get via [List Strings](#operation/api.projects.strings.getMany). __Note:__ Can't be used with `stringId` in the same request. */
		stringIds?: string;
		/** Label Identifiers. Get via [List Labels](#operation/api.projects.labels.getMany) */
		labelIds?: string;
		/** Label Identifiers. Get via [List Labels](#operation/api.projects.labels.getMany) */
		excludeLabelIds?: string;
		/** A maximum number of items to retrieve */
		limit?: number;
		/** A starting offset in the collection */
		offset?: number;
	};
	'projects.screenshots.replace': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Screenshot Identifier. Get via [List Screenshots](#operation/api.projects.screenshots.getMany) */
		screenshotId: number;
		/** Storage Identifier. Get via [List Storages](#operation/api.storages.getMany) */
		storageId: number;
		/** Screenshot name */
		name: string;
		/** Use previous tags */
		usePreviousTags?: boolean;
	};
	'projects.screenshots.update': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Screenshot Identifier. Get via [List Screenshots](#operation/api.projects.screenshots.getMany) */
		screenshotId: number;
		body?: CrowdinScreenshotPatchInput;
	};
	'projects.screenshotsTags.create': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Screenshot Identifier. Get via [List Screenshots](#operation/api.projects.screenshots.getMany) */
		screenshotId: number;
		body?: CrowdinTagCollectionCreateFormInput;
	};
	'projects.screenshotsTags.delete': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Screenshot Identifier. Get via [List Screenshots](#operation/api.projects.screenshots.getMany) */
		screenshotId: number;
		/** Tag Identifier. Get via [List Tags](#operation/api.projects.screenshots.tags.getMany) */
		tagId: number;
	};
	'projects.screenshotsTags.deleteMany': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Screenshot Identifier. Get via [List Screenshots](#operation/api.projects.screenshots.getMany) */
		screenshotId: number;
	};
	'projects.screenshotsTags.get': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Screenshot Identifier. Get via [List Screenshots](#operation/api.projects.screenshots.getMany) */
		screenshotId: number;
		/** Tag Identifier. Get via [List Tags](#operation/api.projects.screenshots.tags.getMany) */
		tagId: number;
	};
	'projects.screenshotsTags.list': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Screenshot Identifier. Get via [List Screenshots](#operation/api.projects.screenshots.getMany) */
		screenshotId: number;
		/** A maximum number of items to retrieve */
		limit?: number;
		/** A starting offset in the collection */
		offset?: number;
	};
	'projects.screenshotsTags.replace': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Screenshot Identifier. Get via [List Screenshots](#operation/api.projects.screenshots.getMany) */
		screenshotId: number;
		body?: CrowdinTagCollectionReplaceFormInput | CrowdinTagReplaceFormInput;
	};
	'projects.screenshotsTags.update': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Screenshot Identifier. Get via [List Screenshots](#operation/api.projects.screenshots.getMany) */
		screenshotId: number;
		/** Tag Identifier. Get via [List Tags](#operation/api.projects.screenshots.tags.getMany) */
		tagId: number;
		body?: CrowdinTagPatchInput;
	};
	'projects.strings.create': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		text: string | Record<string, CrowdinJsonValue>;
		identifier?: string | string;
		/** File Identifier. Get via [List Files](#operation/api.projects.files.getMany) */
		fileId?: number;
		/** Use to provide additional information for better source text understanding */
		context?: string;
		/** Defines whether to make string unavailable for translation */
		isHidden?: boolean;
		/** Max. length of translated text (0 – unlimited) */
		maxLength?: number;
		/** Label Identifiers. Get via [List Labels](#operation/api.projects.labels.getMany) */
		labelIds?: Array<number>;
		/** Branch Identifier. Get via [List Branches](#operation/api.projects.branches.getMany) */
		branchId?: number;
	};
	'projects.strings.delete': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** String Identifier. Get via [List Strings](#operation/api.projects.strings.getMany) */
		stringId: number;
	};
	'projects.strings.get': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** String Identifier. Get via [List Strings](#operation/api.projects.strings.getMany) */
		stringId: number;
		/** Enable denormalize placeholders */
		denormalizePlaceholders?: 0 | 1;
	};
	'projects.strings.list': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Read more about [sorting rules](#section/Introduction/Sorting) */
		orderBy?:
			| 'id'
			| 'text'
			| 'identifier'
			| 'context'
			| 'createdAt'
			| 'updatedAt'
			| 'type';
		/** Enable denormalize placeholders */
		denormalizePlaceholders?: 0 | 1;
		/** Filter strings by `labelIds`. Label Identifiers. Get via [List Labels](#operation/api.projects.labels.getMany) */
		labelIds?: string;
		/** File Identifier. Get via [List Files](#operation/api.projects.files.getMany) __Note:__ Can't be used with `taskId`, `directoryId` or `branchId` in same request */
		fileId?: number;
		/** Branch Identifier. Get via [List Branches](#operation/api.projects.branches.getMany) __Note:__ Can't be used with `taskId`, `fileId` or `directoryId` in the same request */
		branchId?: number;
		/** Directory Identifier. Get via [List Directories](#operation/api.projects.directories.getMany) __Note:__ Can't be used with `taskId`, `fileId` or `branchId` in same request */
		directoryId?: number;
		/** Task Identifier. Get via [List Tasks](#operation/api.projects.tasks.getMany) __Note:__ Can't be used with `fileId`, `directoryId` or `branchId` in same request */
		taskId?: number;
		/** Filter strings by [CroQL](https://developer.crowdin.com/croql/) __Note:__ Can be used only with `denormalizePlaceholders`, `orderBy`, `offset` and `limit` in same request */
		croql?: string;
		/** Filter strings by `identifier`, `text` or `context` */
		filter?: string;
		/** Specify field to be the target of filtering. It can be one scope or a list of comma-separated scopes */
		scope?: 'identifier' | 'text' | 'context';
		/** A maximum number of items to retrieve */
		limit?: number;
		/** A starting offset in the collection */
		offset?: number;
	};
	'projects.strings.update': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** String Identifier. Get via [List Strings](#operation/api.projects.strings.getMany) */
		stringId: number;
		/** Defines whether to keep existing translations and approvals for updated string. __NOTE:__ Applied only when `text` or `identifier` is changed. */
		updateOption?:
			| 'keep_translations_and_approvals'
			| 'keep_translations'
			| 'clear_translations_and_approvals';
		body?: CrowdinStringPatchInput;
	};
	'projects.strings.updateMany': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Defines whether to keep existing translations and approvals for updated strings. __NOTE:__ Applied only when `text` or `identifier` is changed. */
		updateOption?:
			| 'keep_translations_and_approvals'
			| 'keep_translations'
			| 'clear_translations_and_approvals';
		body?: CrowdinStringMassPatchInput;
	};
	'projects.stringsExporterSettings.create': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		format: string;
		settings:
			| CrowdinAndroidSystemStringsExporterSettingsSettingsInput
			| CrowdinMacOSXSystemStringsExporterSettingsSettingsInput
			| CrowdinXliffSystemStringsExporterSettingsSettingsInput;
	};
	'projects.stringsExporterSettings.delete': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** System strings exporter Settings Identifier. Get via [List Project Strings Exporter Settings](#operation/api.projects.strings-exporter-settings.getMany) */
		systemStringsExporterSettingsId: number;
	};
	'projects.stringsExporterSettings.get': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** System strings exporter Settings Identifier. Get via [List Project Strings Exporter Settings](#operation/api.projects.strings-exporter-settings.getMany) */
		systemStringsExporterSettingsId: number;
	};
	'projects.stringsExporterSettings.list': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
	};
	'projects.stringsExporterSettings.update': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** System strings exporter Settings Identifier. Get via [List Project Strings Exporter Settings](#operation/api.projects.strings-exporter-settings.getMany) */
		systemStringsExporterSettingsId: number;
		body?: CrowdinSystemStringsExporterSettingsPatchInput;
	};
	'projects.stringsReplacements.create': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Text to find in the source strings, 1 to 128 characters. Matched literally, without regular expressions __Note:__ In plural strings, only the main form is searched. On a match, file-based projects get the text replaced in every form, string-based projects in the main form only */
		text: string;
		/** Text that replaces every match, up to 10000 characters. Inserted literally: `$1` or `\0` stay as typed. An empty string removes the matches */
		replaceWith: string;
		/** How `text` is matched. One of: `phrase` finds the whole phrase anywhere in a string, `allWords` finds strings that contain every word of `text` and replaces each of these words, `entireText` finds strings whose whole text equals `text`. Default is `phrase` */
		matchMode?: 'phrase' | 'allWords' | 'entireText';
		/** If `true`, the letter case of `text` must match. Default is `false` */
		caseSensitive?: boolean;
		/** Limit the replacement to the strings of the given files. Get via [List Files](#operation/api.projects.files.getMany). All project files by default __Note:__ Can't be used with `directoryIds` or `branchIds` in the same request */
		fileIds?: Array<number>;
		/** Limit the replacement to the strings of the files in the given directories, nested directories included. Get via [List Directories](#operation/api.projects.directories.getMany) __Note:__ Can't be used with `fileIds` or `branchIds` in the same request */
		directoryIds?: Array<number>;
		/** Limit the replacement to the strings of the files in the given branches. Get via [List Branches](#operation/api.projects.branches.getMany) __Note:__ Can't be used with `fileIds` or `directoryIds` in the same request */
		branchIds?: Array<number>;
		/** Limit the replacement to the given strings, for example to the matches of a dry run that should really be replaced. Get via [List String Replacement Matches](#operation/api.projects.strings.replacements.matches.getMany). Up to 10000 IDs */
		stringIds?: Array<number>;
		/** What happens to the translations of the changed strings. One of: `keep_translations_and_approvals`, `keep_translations` (approvals are removed), `clear_translations_and_approvals`. Default is `keep_translations_and_approvals` */
		updateOption?:
			| 'keep_translations_and_approvals'
			| 'keep_translations'
			| 'clear_translations_and_approvals';
		/** If `true`, the matches are found and listed, but no string is changed. Default is `false` */
		dryRun?: boolean;
	};
	'projects.stringsReplacements.get': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** ID of the source string replacement. Get via [Replace Text in Source Strings](#operation/api.projects.strings.replacements.post) */
		replacementId: string;
	};
	'projects.stringsReplacementsMatches.list': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** ID of the source string replacement. Get via [Replace Text in Source Strings](#operation/api.projects.strings.replacements.post) */
		replacementId: string;
		/** A maximum number of items to retrieve */
		limit?: number;
		/** A starting offset in the collection */
		offset?: number;
	};
	'projects.stringsReplacementsSummary.get': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** ID of the source string replacement. Get via [Replace Text in Source Strings](#operation/api.projects.strings.replacements.post) */
		replacementId: string;
	};
	'projects.stringsUploads.create': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Storage Identifier. Get via [List Storages](#operation/api.storages.getMany) */
		storageId: number;
		/** Branch Identifier — defines branch to which file will be added. Get via [List Branches](#operation/api.projects.branches.getMany) */
		branchId: number;
		type?: CrowdinStringBasedStringBasedProjectFileTypeInput;
		/** Using latest parser version by default. __Note:__ Must be used together with `type` */
		parserVersion?: number;
		/** Attach labels to strings. Get via [List Labels](#operation/api.projects.labels.getMany) */
		labelIds?: Array<number>;
		/** Update strings that have the same keys */
		updateStrings?: boolean;
		/** If `true`, all strings with a system label that do not exist in the file will be deleted. */
		cleanupMode?: boolean;
		importOptions?: CrowdinStringBasedStringBasedFileUploadOptionsInput;
		/** Defines whether to keep existing translations and approvals for updated strings. __Note:__ Must be used together with `updateStrings = true` */
		updateOption?:
			| 'clear_translations_and_approvals'
			| 'keep_translations'
			| 'keep_translations_and_approvals';
	};
	'projects.stringsUploads.get': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Upload Strings Identifier, consists of 36 characters. Get via [Upload Strings](#operation/api.projects.strings.uploads.post) */
		uploadId: string;
	};
	'projects.systemPlaceholders.list': {
		/** A maximum number of items to retrieve */
		limit?: number;
		/** A starting offset in the collection */
		offset?: number;
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
	};
	'projects.systemPlaceholders.update': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		body?: CrowdinProjectSystemPlaceholderMassPatchInput;
	};
	'projects.tasks.create': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Task File Identifiers. Get via [List Files](#operation/api.projects.files.getMany) __Note:__ One of fields `fileIds`, `directoryIds` or `branchIds` is required. They cannot be provided simultaneously */
		fileIds?: Array<number>;
		/** Directory Identifiers. Get via [List Directories](#operation/api.projects.directories.getMany) __Note:__ One of fields `fileIds`, `directoryIds` or `branchIds` is required. They cannot be provided simultaneously */
		directoryIds?: Array<number>;
		/** Branch Identifiers. Get via [List Branches](#operation/api.projects.branches.getMany) __Note:__ One of fields `fileIds`, `directoryIds` or `branchIds` is required. They cannot be provided simultaneously */
		branchIds?: Array<number>;
		/** Task title */
		title: string;
		/** Task Language Identifier. Get via [Project Target Languages](#operation/api.projects.get) */
		languageId?: string;
		/** Task type: * 0 - translate * 1 - proofread */
		type: 0 | 1 | 3 | 2;
		labelIds?: Array<number> | null | Array<number>;
		/** Match rule for labels: - "all" - all labels must be present in string - "any" - any of the labels must be present in string __Note:__ Can only be used when `labelIds` parameter is provided */
		labelMatchRule?: 'all' | 'any' | null;
		excludeLabelIds?: Array<number> | null | Array<number>;
		/** Match rule for excluded labels: - "all" - all labels must be present in string - "any" - any of the labels must be present in string __Note:__ Can only be used when `excludeLabelIds` parameter is provided */
		excludeLabelMatchRule?: 'all' | 'any' | null;
		/** Task status */
		status?: 'todo' | 'in_progress';
		/** Task description */
		description?: string;
		/** Split files for task. Use `splitContent` instead */
		splitFiles?: boolean;
		/** Split content for task */
		splitContent?: boolean;
		skipAssignedStrings?: boolean;
		includePreTranslatedStringsOnly?: boolean;
		assignees?: Array<CrowdinCrowdinTaskAssigneeInput>;
		deadline?: string;
		startedAt?: string;
		dateFrom?: string;
		dateTo?: string;
		translationsUpdatedDateFrom?: string;
		translationsUpdatedDateTo?: string;
		/** Generate cost estimate report for the task. Requires `reportSettingsTemplateId` */
		generateCostEstimate?: boolean;
		/** Generate translation cost report for the task. Requires `reportSettingsTemplateId` */
		generateTranslationCost?: boolean;
		/** Report Settings Templates Identifier. Get via [List Report Settings Templates](#operation/api.projects.reports.settings-templates.getMany). Required when `generateCostEstimate` or `generateTranslationCost` is `true` */
		reportSettingsTemplateId?: number | null;
		/** Task Batch Identifier. Get via [List Tasks](#operation/api.projects.tasks.getMany). Allows grouping tasks into a batch */
		batchId?: number | null;
		/** Task String Identifiers. Get via [List Strings](#operation/api.projects.strings.getMany) */
		stringIds?: Array<number>;
		/** Translate Task Identifier. Get via [List Tasks](#operation/api.projects.tasks.getMany) */
		precedingTaskId?: number;
		vendor?: string | null | string;
	};
	'projects.tasks.delete': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Task Identifier. Get via [List Tasks](#operation/api.projects.tasks.getMany) */
		taskId: number;
	};
	'projects.tasks.get': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Task Identifier. Get via [List Tasks](#operation/api.projects.tasks.getMany) */
		taskId: number;
	};
	'projects.tasks.list': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Read more about [sorting rules](#section/Introduction/Sorting) */
		orderBy?:
			| 'id'
			| 'type'
			| 'title'
			| 'status'
			| 'description'
			| 'createdAt'
			| 'updatedAt'
			| 'deadline'
			| 'startedAt'
			| 'resolvedAt';
		/** A maximum number of items to retrieve */
		limit?: number;
		/** A starting offset in the collection */
		offset?: number;
		/** List tasks with specified statuses. It can be one status or a list of comma-separated status values */
		status?: 'todo' | 'in_progress' | 'done' | 'closed';
		/** List tasks for specified assignee. */
		assigneeId?: number;
		/** Filter by task batch. Get `batchId` via [List Tasks](#operation/api.projects.tasks.getMany) */
		batchId?: number;
	};
	'projects.tasks.update': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Task Identifier. Get via [List Tasks](#operation/api.projects.tasks.getMany) */
		taskId: number;
		body?: CrowdinTaskPatchInput;
	};
	'projects.tasksComments.create': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Task Identifier. Get via [List Tasks](#operation/api.projects.tasks.getMany) */
		taskId: number;
		/** Text comment */
		text?: string;
		/** Specifies the time spent on the task in seconds. */
		timeSpent?: number;
	};
	'projects.tasksComments.delete': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Task Identifier. Get via [List Tasks](#operation/api.projects.tasks.getMany) */
		taskId: number;
		/** Unique identifier for the task comment. Obtain the ID using the [List Task Comments](#operation/api.projects.tasks.comments.getMany) endpoint. */
		commentId: number;
	};
	'projects.tasksComments.get': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Task Identifier. Get via [List Tasks](#operation/api.projects.tasks.getMany) */
		taskId: number;
		/** Unique identifier for the task comment. Obtain the ID using the [List Task Comments](#operation/api.projects.tasks.comments.getMany) endpoint. */
		commentId: number;
	};
	'projects.tasksComments.list': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Task Identifier. Get via [List Tasks](#operation/api.projects.tasks.getMany) */
		taskId: number;
		/** A maximum number of items to retrieve */
		limit?: number;
		/** A starting offset in the collection */
		offset?: number;
	};
	'projects.tasksComments.update': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Task Identifier. Get via [List Tasks](#operation/api.projects.tasks.getMany) */
		taskId: number;
		/** Unique identifier for the task comment. Obtain the ID using the [List Task Comments](#operation/api.projects.tasks.comments.getMany) endpoint. */
		commentId: number;
		body?: CrowdinTaskCommentPatchInput;
	};
	'projects.tasksExports.create': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Task Identifier. Get via [List Tasks](#operation/api.projects.tasks.getMany) */
		taskId: number;
		/** XLIFF version of the exported file. One of: `1.2`, `2.0`, `2.1`, `2.2`. Default is `1.2` */
		xliffVersion?: '1.2' | '2.0' | '2.1' | '2.2';
	};
	'projects.tasksSettingsTemplates.create': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Template name */
		name: string;
		/** Defines task config */
		config: CrowdinTaskSettingsTemplateConfigInput;
	};
	'projects.tasksSettingsTemplates.delete': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Task Settings Template Identifier. Get via [List Report Settings Template](#operation/api.projects.tasks.settings-templates.getMany) */
		taskSettingsTemplateId: number;
	};
	'projects.tasksSettingsTemplates.get': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Task Settings Template Identifier. Get via [List Report Settings Template](#operation/api.projects.tasks.settings-templates.getMany) */
		taskSettingsTemplateId: number;
	};
	'projects.tasksSettingsTemplates.list': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** A maximum number of items to retrieve */
		limit?: number;
		/** A starting offset in the collection */
		offset?: number;
	};
	'projects.tasksSettingsTemplates.update': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Task Settings Template Identifier. Get via [List Report Settings Template](#operation/api.projects.tasks.settings-templates.getMany) */
		taskSettingsTemplateId: number;
		body?: CrowdinTaskSettingsTemplatePatchInput;
	};
	'projects.tmsConcordance.create': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Source Language Identifier. Get via [List Supported Languages](#operation/api.languages.getMany) */
		sourceLanguageId: string;
		/** Target Language Identifier. Get via [List Supported Languages](#operation/api.languages.getMany) */
		targetLanguageId: string;
		/** Improves TM suggestions */
		autoSubstitution: boolean;
		/** Show TM suggestions with specified minimum match */
		minRelevant: number;
		/** Expressions to search __Note:__ Can't be used with `expression` in same request */
		expressions: Array<string>;
		/** Expression to search __Note:__ Can't be used with `expressions` in same request */
		expression?: string;
	};
	'projects.translations.create': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** String Identifier. Get via [List Strings](#operation/api.projects.strings.getMany) */
		stringId?: number;
		languageId: string;
		/** Translation text */
		text?: string;
		/** Plural form. Acceptable keys are `zero`, `one`, `two`, `few`, `many`, and `other` __Note:__ Will be saved only if the source string has plurals and `pluralCategoryName` is equal to the one available for the language you add translations to */
		pluralCategoryName?: string;
		/** Defines whether to add translation to TM */
		addToTm?: boolean;
		/** Translation provider type. Required when providerId or isPreTranslated is specified __Note__: `global_tm` value can't be used with `providerId` in same request */
		provider?:
			| 'tm'
			| 'global_tm'
			| 'google'
			| 'microsoft'
			| 'crowdin'
			| 'deepl'
			| 'amazon'
			| 'google_automl'
			| 'modernmt'
			| 'custom_mt'
			| 'ai'
			| null;
		/** Provider specific identifier. Get via: * If `provider` is `tm` - [List TMs](#operation/api.tms.getMany) * If `provider` is `ai` - [List AI Prompts](#operation/api.ai.prompts.getMany) * If `provider` is `google`, `microsoft`, `crowdin`, `deepl`, `amazon`, `google_automl`, `modernmt` or… */
		providerId?: number;
		/** Defines whether this is an auto-translated translation */
		isPreTranslated?: boolean;
		/** File Identifier. Get via [List Files](#operation/api.projects.files.getMany) */
		fileId?: number;
		/** Storage Identifier. Get via [List Storages](#operation/api.storages.getMany) */
		storageId?: number;
	};
	'projects.translations.delete': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Translation Identifier. Get via [List String Translations](#operation/api.projects.translations.getMany) */
		translationId: number;
	};
	'projects.translations.deleteMany': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** String Identifier. Get via [List Strings](#operation/api.projects.strings.getMany) __Note:__ Can't be used together with `fileId` */
		stringId?: number;
		/** File Identifier. Get via [List Files](#operation/api.projects.files.getMany) __Note:__ Can't be used together with `stringId` */
		fileId?: number;
		/** Language Identifier. Get via [Project Target Languages](#operation/api.projects.get) */
		languageId?: string;
	};
	'projects.translations.get': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Translation Identifier. Get via [List String Translations](#operation/api.projects.translations.getMany) */
		translationId: number;
		/** Enable denormalize placeholders */
		denormalizePlaceholders?: 0 | 1;
	};
	'projects.translations.list': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Language Identifier. Get via [Project Target Languages](#operation/api.projects.get) */
		languageId: string;
		/** String Identifier. Get via [List Strings](#operation/api.projects.strings.getMany) __Note:__ Not supported for `assets` */
		stringId?: number;
		/** File Identifier. Get via [List Files](#operation/api.projects.files.getMany) */
		fileId?: number;
		/** Read more about [sorting rules](#section/Introduction/Sorting) */
		orderBy?: 'id' | 'text' | 'rating' | 'createdAt';
		/** Enable denormalize placeholders */
		denormalizePlaceholders?: 0 | 1;
		/** A maximum number of items to retrieve */
		limit?: number;
		/** A starting offset in the collection */
		offset?: number;
	};
	'projects.translations.replace': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Translation Identifier. Get via [List String Translations](#operation/api.projects.translations.getMany) */
		translationId: number;
	};
	'projects.translations.update': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		body?: CrowdinTranslationMassPatchInput;
	};
	'projects.translations.validateQaChecks': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		body?: CrowdinTranslationQaCheckValidateCollectionFormInput;
	};
	'projects.translationsAlignment.create': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Source Language Identifier. Get via [List Supported Languages](#operation/api.languages.getMany) */
		sourceLanguageId: string;
		/** Target Language Identifier. Get via [List Supported Languages](#operation/api.languages.getMany) */
		targetLanguageId: string;
		/** Text for alignment */
		text: string;
	};
	'projects.translationsBuilds.create': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Branch Identifier. Get via [List Branches](#operation/api.projects.branches.getMany) */
		branchId?: number;
		/** Specify target languages for build. Get via [List Supported Languages](#operation/api.languages.getMany) * Leave this field empty to build all target languages */
		targetLanguageIds?: Array<string>;
		/** Defines whether to export only translated strings __Note:__ `true` value can't be used with `skipUntranslatedFiles=true` in same request [More info](https://support.crowdin.com/project-settings/export/) */
		skipUntranslatedStrings?: boolean;
		/** Defines whether to export only translated files __Note:__ `true` value can't be used with `skipUntranslatedStrings=true` in same request [More info](https://support.crowdin.com/project-settings/export/) */
		skipUntranslatedFiles?: boolean;
		/** Defines whether to export only approved strings [More info](https://support.crowdin.com/project-settings/export/) */
		exportApprovedOnly?: boolean;
		/** Flag for detecting pseudo translation */
		pseudo?: boolean;
		/** Add special characters at the beginning of each string to show where messages have been concatenated together. */
		prefix?: string;
		/** Add special characters at the end of each string to show where messages have been concatenated together. */
		suffix?: string;
		/** Make string larger or shorter. Acceptable values must be from -50 to 100. Default is 0. */
		lengthTransformation?: number;
		/** Transforms characters to other languages. Acceptable values are: asian, cyrillic, european, arabic. */
		charTransformation?: 'asian' | 'cyrillic' | 'european' | 'arabic';
	};
	'projects.translationsBuilds.delete': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Project Build Identifier. Get via [List Project Builds](#operation/api.projects.translations.builds.getMany) */
		buildId: number;
	};
	'projects.translationsBuilds.get': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Project Build Identifier. Get via [List Project Builds](#operation/api.projects.translations.builds.getMany) */
		buildId: number;
	};
	'projects.translationsBuilds.list': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Filter builds by `branchId` */
		branchId?: number;
		/** A maximum number of items to retrieve */
		limit?: number;
		/** A starting offset in the collection */
		offset?: number;
	};
	'projects.translationsBuildsDirectories.create': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Directory Identifier. Get via [List Directories](#operation/api.projects.directories.getMany) */
		directoryId: number;
		/** Specify target languages for build. Get via [List Supported Languages](#operation/api.languages.getMany) Leave this field empty to build all target languages */
		targetLanguageIds?: Array<string>;
		/** Defines whether to export only translated strings __Note:__ `true` value can't be used with `skipUntranslatedFiles=true` in same request [More info](https://support.crowdin.com/project-settings/export/) */
		skipUntranslatedStrings?: boolean;
		/** Defines whether to export only translated file __Note:__ `true` value can't be used with `skipUntranslatedStrings=true` in same request [More info](https://support.crowdin.com/project-settings/export/) */
		skipUntranslatedFiles?: boolean;
		/** Defines whether to export only approved strings [More info](https://support.crowdin.com/project-settings/export/) */
		exportApprovedOnly?: boolean;
		/** Preserve folder hierarchy */
		preserveFolderHierarchy?: boolean;
	};
	'projects.translationsBuildsDownload.get': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Project Build Identifier. Get via [List Project Builds](#operation/api.projects.translations.builds.getMany) */
		buildId: number;
	};
	'projects.translationsBuildsFiles.create': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** File Identifier. Get via [List Files](#operation/api.projects.files.getMany) */
		fileId: number;
		/** Target Language Identifier. Get via [Project Target Languages](#operation/api.projects.get) */
		targetLanguageId: string;
		/** Use [Export Project Translation](#operation/api.projects.translations.exports.post) instead. * Defines whether to export file in XLIFF format */
		exportAsXliff?: boolean;
		/** Defines whether to export only translated strings __Note:__ `true` value can't be used with `skipUntranslatedFiles=true` in same request [More info](https://support.crowdin.com/project-settings/export/) */
		skipUntranslatedStrings?: boolean;
		/** Defines whether to export only translated file __Note:__ `true` value can't be used with `skipUntranslatedStrings=true` in same request [More info](https://support.crowdin.com/project-settings/export/) */
		skipUntranslatedFiles?: boolean;
		/** Defines whether to export only approved strings [More info](https://support.crowdin.com/project-settings/export/) */
		exportApprovedOnly?: boolean;
	};
	'projects.translationsExports.create': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Specify target language for export. Get via [List Supported Languages](#operation/api.languages.getMany) */
		targetLanguageId: string;
		/** Defines export file format. Use API Type feature specified at the corresponding file format from [Crowdin Store](https://store.crowdin.com/tags/string-exporter) __Note:__ the `format` parameter is required in all cases except when you'd like to export translations for a single file in its… */
		format?: string;
		/** XLIFF version of the exported file. One of: `1.2`, `2.0`, `2.1`, `2.2`. Default is `1.2` __Note:__ Can be used only when `format` is `xliff` */
		xliffVersion?: '1.2' | '2.0' | '2.1' | '2.2';
		/** Label Identifiers. Get via [List Labels](#operation/api.projects.labels.getMany) */
		labelIds?: Array<number>;
		/** Branch Identifiers. Get via [List Branches](#operation/api.projects.branches.getMany) __Note:__ Can't be used with `directoryIds` or `fileIds` in same request */
		branchIds?: Array<number>;
		/** Directory Identifiers. Get via [List Directories](#operation/api.projects.directories.getMany) __Note:__ Can't be used with `branchIds` or `fileIds` in same request */
		directoryIds?: Array<number>;
		/** File Identifiers. Get via [List Files](#operation/api.projects.files.getMany) __Note:__ Can't be used with `branchIds` or `directoryIds` in same request */
		fileIds?: Array<number>;
		/** Defines whether to export only translated strings __Note:__ Can't be used with `skipUntranslatedFiles` in same request [More info](https://support.crowdin.com/project-settings/export/) */
		skipUntranslatedStrings?: boolean;
		/** Defines whether to export only translated file __Note:__ Can't be used with `skipUntranslatedStrings` in same request [More info](https://support.crowdin.com/project-settings/export/) */
		skipUntranslatedFiles?: boolean;
		/** Defines whether to export only approved strings [More info](https://support.crowdin.com/project-settings/export/) */
		exportApprovedOnly?: boolean;
	};
	'projects.translationsImports.create': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Storage Identifier. Get via [List Storages](#operation/api.storages.getMany) */
		storageId: number;
		/** Language Identifiers. Get via [Project Target Languages](#operation/api.projects.get) */
		languageIds?: Array<string>;
		/** File Identifier for import. Get via [List Files](#operation/api.projects.files.getMany) <br> **Note:** Required for content in all formats except XLIFF */
		fileId?: number;
		/** Defines whether to add translation if it's the same as the source string */
		importEqSuggestions?: boolean;
		/** Mark uploaded translations as approved */
		autoApproveImported?: boolean;
		/** Allow translations upload to hidden source strings */
		translateHidden?: boolean;
		/** Defines whether to add translation to TM */
		addToTm?: boolean;
	};
	'projects.translationsImports.get': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Import Translation Identifier */
		importTranslationId: string;
	};
	'projects.translationsImportsReport.get': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Import Translation Identifier */
		importTranslationId: string;
	};
	'projects.translationsReplacements.create': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Text to find in the translations, 1 to 128 characters. Matched literally, without regular expressions */
		text: string;
		/** Text that replaces every match, up to 10000 characters. Inserted literally: `$1` or `\0` stay as typed. A translation that would become empty is skipped */
		replaceWith: string;
		/** How `text` is matched. One of: `phrase` finds the whole phrase anywhere in a translation, `allWords` finds translations that contain every word of `text` and replaces each of these words, `entireText` finds translations whose whole text equals `text`. Default is `phrase` */
		matchMode?: 'phrase' | 'allWords' | 'entireText';
		/** If `true`, the letter case of `text` must match. Default is `false` */
		caseSensitive?: boolean;
		/** Target languages to replace the translations in. Get via [Project Target Languages](#operation/api.projects.get) */
		languageIds: Array<string>;
		/** Limit the replacement to the translations of the given files. Get via [List Files](#operation/api.projects.files.getMany). All project files by default __Note:__ Can't be used with `directoryIds` or `branchIds` in the same request */
		fileIds?: Array<number>;
		/** Limit the replacement to the translations of the files in the given directories, nested directories included. Get via [List Directories](#operation/api.projects.directories.getMany) __Note:__ Can't be used with `fileIds` or `branchIds` in the same request */
		directoryIds?: Array<number>;
		/** Limit the replacement to the translations of the files in the given branches. Get via [List Branches](#operation/api.projects.branches.getMany) __Note:__ Can't be used with `fileIds` or `directoryIds` in the same request */
		branchIds?: Array<number>;
		/** Limit the replacement to the strings of the given task. Get via [List Tasks](#operation/api.projects.tasks.getMany) */
		taskId?: number | null;
		/** Limit the replacement to the translations of the strings with the given labels, matched as `labelMatchRule` sets. Get via [List Labels](#operation/api.projects.labels.getMany) */
		labelIds?: Array<number>;
		/** How a string is matched against `labelIds`. One of: `all` — the string carries every one of the labels, `any` — at least one of them. Default is `all` __Note:__ Must be used together with `labelIds` */
		labelMatchRule?: 'all' | 'any';
		/** Limit the replacement to the given translations, for example to the matches of a dry run that should really be replaced. Get via [List Translation Replacement Matches](#operation/api.projects.translations.replacements.matches.getMany) or [List Language… */
		translationIds?: Array<number>;
		/** If `true`, the matches are found and listed, but no translation is changed. Default is `false` */
		dryRun?: boolean;
	};
	'projects.translationsReplacements.get': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** ID of the translation replacement. Get via [Replace Text in Translations](#operation/api.projects.translations.replacements.post) */
		replacementId: string;
	};
	'projects.translationsReplacementsMatches.list': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** ID of the translation replacement. Get via [Replace Text in Translations](#operation/api.projects.translations.replacements.post) */
		replacementId: string;
		/** A maximum number of items to retrieve */
		limit?: number;
		/** A starting offset in the collection */
		offset?: number;
	};
	'projects.translationsReplacementsReverts.create': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** ID of the translation replacement. Get via [Replace Text in Translations](#operation/api.projects.translations.replacements.post) */
		replacementId: string;
	};
	'projects.translationsReplacementsReverts.get': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** ID of the translation replacement. Get via [Replace Text in Translations](#operation/api.projects.translations.replacements.post) */
		replacementId: string;
		/** ID of the translation replacement revert. Get via [List Translation Replacement Reverts](#operation/api.projects.translations.replacements.reverts.getMany) */
		revertId: string;
	};
	'projects.translationsReplacementsReverts.list': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** ID of the translation replacement. Get via [Replace Text in Translations](#operation/api.projects.translations.replacements.post) */
		replacementId: string;
		/** A maximum number of items to retrieve */
		limit?: number;
		/** A starting offset in the collection */
		offset?: number;
	};
	'projects.translationsReplacementsRevertsSummary.get': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** ID of the translation replacement. Get via [Replace Text in Translations](#operation/api.projects.translations.replacements.post) */
		replacementId: string;
		/** ID of the translation replacement revert. Get via [List Translation Replacement Reverts](#operation/api.projects.translations.replacements.reverts.getMany) */
		revertId: string;
	};
	'projects.translationsReplacementsSummary.get': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** ID of the translation replacement. Get via [Replace Text in Translations](#operation/api.projects.translations.replacements.post) */
		replacementId: string;
	};
	'projects.update': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		body?: CrowdinProjectInfoPatchInput;
	};
	'projects.votes.create': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Vote type: * 'up' — upvote translation * 'down' — downvote translation */
		mark: 'up' | 'down';
		/** Translation Identifier. Get via [List String Translations](#operation/api.projects.translations.getMany) */
		translationId: number;
	};
	'projects.votes.delete': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Vote Identifier. Get via [List Translation Votes](#operation/api.projects.votes.getMany) */
		voteId: number;
	};
	'projects.votes.get': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Vote Identifier. Get via [List Translation Votes](#operation/api.projects.votes.getMany) */
		voteId: number;
	};
	'projects.votes.list': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** String Identifier. Get via [List Strings](#operation/api.projects.strings.getMany) <br> **Note:** Must be used together with `languageId`. Not supported for `assets` */
		stringId?: number;
		/** Language Identifier. Get via [Project Target Languages](#operation/api.projects.get) */
		languageId?: string;
		/** Translation Identifier. Get via [List String Translations](#operation/api.projects.translations.getMany) <br> **Note:** Can't be used with `languageId` in the same request */
		translationId?: number;
		/** File Identifier. Get via [List Files](#operation/api.projects.files.getMany) __Note:__ Must be used together with `languageId` */
		fileId?: number;
		/** Label Identifiers. Get via [List Labels](#operation/api.projects.labels.getMany) */
		labelIds?: string;
		/** Label Identifiers. Get via [List Labels](#operation/api.projects.labels.getMany) */
		excludeLabelIds?: string;
		/** A maximum number of items to retrieve */
		limit?: number;
		/** A starting offset in the collection */
		offset?: number;
	};
	'projects.webhooks.create': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Webhook name */
		name: string;
		/** Webhook URL */
		url: string;
		/** You can configure webhooks for the following events: * 'file.added' — project file is added * 'file.updated' - project file is updated * 'file.reverted' - project file is reverted * 'file.deleted' - project file is deleted * 'file.translated' — project file is fully translated * 'file.approved'… */
		events: Array<
			| 'file.added'
			| 'file.updated'
			| 'file.reverted'
			| 'file.deleted'
			| 'file.translated'
			| 'file.approved'
			| 'file.qa.finished'
			| 'project.translated'
			| 'project.approved'
			| 'project.qa.finished'
			| 'project.built'
			| 'preTranslation.completed'
			| 'translation.updated'
			| 'string.added'
			| 'string.updated'
			| 'string.deleted'
			| 'string.labelsAssigned'
			| 'string.labelsUnassigned'
			| 'label.created'
			| 'label.updated'
			| 'label.deleted'
			| 'stringComment.created'
			| 'stringComment.updated'
			| 'stringComment.deleted'
			| 'stringComment.restored'
			| 'suggestion.added'
			| 'suggestion.updated'
			| 'suggestion.deleted'
			| 'suggestion.approved'
			| 'suggestion.disapproved'
			| 'task.added'
			| 'task.statusChanged'
			| 'task.updated'
			| 'task.deleted'
		>;
		/** Webhook request type */
		requestType: 'POST' | 'GET';
		/** Defines whether webhook is active */
		isActive?: boolean;
		/** Defines whether webhook batching is enabled */
		batchingEnabled?: boolean;
		/** Webhook content type */
		contentType?:
			| 'multipart/form-data'
			| 'application/json'
			| 'application/x-www-form-urlencoded';
		/** Webhook headers */
		headers?: Record<string, CrowdinJsonValue>;
		/** Custom webhook payload. Read more about [Events payload examples](https://developer.crowdin.com/webhooks). Additionally, you can check out Events payloads while creating webhooks via UI in your Crowdin project > Tools tab > Webhooks section > click Add webhook. */
		payload?: {
			[key: string]: Record<string, CrowdinJsonValue> | Array<CrowdinJsonValue>;
		};
	};
	'projects.webhooks.delete': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Webhook Identifier. Get via [List Webhooks](#operation/api.projects.webhooks.getMany) */
		webhookId: number;
	};
	'projects.webhooks.get': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Webhook Identifier. Get via [List Webhooks](#operation/api.projects.webhooks.getMany) */
		webhookId: number;
	};
	'projects.webhooks.list': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** A maximum number of items to retrieve */
		limit?: number;
		/** A starting offset in the collection */
		offset?: number;
	};
	'projects.webhooks.update': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Webhook Identifier. Get via [List Webhooks](#operation/api.projects.webhooks.getMany) */
		webhookId: number;
		body?: CrowdinWebhookPatchInput;
	};
	'projects.webhooksDeliveries.get': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Webhook Identifier. Get via [List Webhooks](#operation/api.projects.webhooks.getMany) */
		webhookId: number;
		/** ID of the webhook delivery. Get via [List Webhook Deliveries](#operation/api.projects.webhooks.deliveries.getMany) or [List All Webhook Deliveries](#operation/api.projects.webhooks.deliveries.getAll) */
		deliveryId: number;
	};
	'projects.webhooksDeliveries.list': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Webhook Identifier. Get via [List Webhooks](#operation/api.projects.webhooks.getMany) */
		webhookId: number;
		/** Filter results to deliveries with the given status. One of: `success` for a 2xx or 304 answer of the target server, `failed` for any other answer or no answer */
		status?: 'success' | 'failed';
		/** Filter results to deliveries of the given events. It can be one event or a list of comma-separated ones */
		events?: string;
		/** Filter results to deliveries sent at or after the given date, in ISO 8601 format */
		createdAfter?: string;
		/** Filter results to deliveries sent at or before the given date, in ISO 8601 format */
		createdBefore?: string;
		/** A maximum number of items to retrieve */
		limit?: number;
		/** A starting offset in the collection */
		offset?: number;
	};
	'projects.webhooksDeliveries.listAll': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Filter results to deliveries of the given webhooks, including deleted ones. It can be one ID or a list of comma-separated ID values. Get via [List Webhooks](#operation/api.projects.webhooks.getMany) */
		webhookIds?: string;
		/** Filter results to deliveries with the given status. One of: `success` for a 2xx or 304 answer of the target server, `failed` for any other answer or no answer */
		status?: 'success' | 'failed';
		/** Filter results to deliveries of the given events. It can be one event or a list of comma-separated ones */
		events?: string;
		/** Filter results to deliveries sent at or after the given date, in ISO 8601 format */
		createdAfter?: string;
		/** Filter results to deliveries sent at or before the given date, in ISO 8601 format */
		createdBefore?: string;
		/** A maximum number of items to retrieve */
		limit?: number;
		/** A starting offset in the collection */
		offset?: number;
	};
	'projects.webhooksDeliveries.resend': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Webhook Identifier. Get via [List Webhooks](#operation/api.projects.webhooks.getMany) */
		webhookId: number;
		/** ID of the webhook delivery. Get via [List Webhook Deliveries](#operation/api.projects.webhooks.deliveries.getMany) or [List All Webhook Deliveries](#operation/api.projects.webhooks.deliveries.getAll) */
		deliveryId: number;
	};
	'projects.webhooksTests.create': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Webhook Identifier. Get via [List Webhooks](#operation/api.projects.webhooks.getMany) */
		webhookId: number;
		/** Event to send a sample payload for. Must be one of the webhook `events`. Default is the first event of the webhook */
		event?: string;
	};
	'storages.create': {
		/** Url encoded file name. `ZIP` files are not allowed. */
		fileName: string;
		/** The file to upload. */
		file: FileInput;
	};
	'storages.delete': {
		/** Storage Identifier. Get via [List Storages](#operation/api.storages.getMany) */
		storageId: number;
	};
	'storages.get': {
		/** Storage Identifier. Get via [List Storages](#operation/api.storages.getMany) */
		storageId: number;
	};
	'storages.list': {
		/** A maximum number of items to retrieve */
		limit?: number;
		/** A starting offset in the collection */
		offset?: number;
	};
	'strings.list': {
		/** Search strings by the fields selected in `scope` */
		filter: string;
		/** Project identifiers to search across. Get via [List Projects](#operation/api.projects.getMany). It can be one project or a list of comma-separated ones (max 50). All projects must belong to the same owner. Optional — omit to search all your accessible projects. */
		projectIds?: string;
		/** Owner (user) whose projects to search when `projectIds` is omitted. Only projects you own or manage are searched. Defaults to your own account. */
		userId?: number;
		/** Specify field to be the target of filtering. One of: `all`, `text`, `context`, `key`. Default is `all` */
		scope?: 'all' | 'text' | 'context' | 'key';
		/** Enable denormalize placeholders */
		denormalizePlaceholders?: 0 | 1;
		/** A maximum number of items to retrieve */
		limit?: number;
		/** A starting offset in the collection */
		offset?: number;
	};
	'styleGuides.create': {
		/** Style Guide name */
		name: string;
		/** Style Guide instructions for AI models __Note:__ `maxLength` counts bytes, not characters — a non-Latin value reaches the limit two to four times sooner than its character count suggests */
		aiInstructions?: string | null;
		/** Style Guide Language Identifier list. Get via [List Supported Languages](#operation/api.languages.getMany) */
		languageIds?: Array<string>;
		/** Project ids to assign style guide to */
		projectIds?: Array<number>;
		/** Whether style guide should be shared to all projects within the account */
		isShared?: boolean;
		/** Storage identifier. */
		storageId: number | null;
	};
	'styleGuides.delete': {
		/** Style Guide Identifier */
		styleGuideId: number;
	};
	'styleGuides.get': {
		/** Style Guide Identifier */
		styleGuideId: number;
	};
	'styleGuides.list': {
		/** A maximum number of items to retrieve */
		limit?: number;
		/** A starting offset in the collection */
		offset?: number;
		/** Read more about [sorting rules](#section/Introduction/Sorting) */
		orderBy?: 'id' | 'name' | 'userId' | 'createdAt';
		/** List user style guides */
		userId?: number;
	};
	'styleGuides.update': {
		/** Style Guide Identifier */
		styleGuideId: number;
		body?: CrowdinStyleGuidePatchInput;
	};
	'tms.concordance.create': {
		/** Source Language Identifier. Get via [List Supported Languages](#operation/api.languages.getMany) */
		sourceLanguageId: string;
		/** Target Language Identifier. Get via [List Supported Languages](#operation/api.languages.getMany) */
		targetLanguageId: string;
		/** Improves TM suggestions */
		autoSubstitution: boolean;
		/** Show TM suggestions with specified minimum match */
		minRelevant: number;
		/** Expressions to search */
		expressions: Array<string>;
		/** Owner (user) whose translation memories to search. Only translation memories you own or manage are searched. Defaults to your own account. */
		userId?: number | null;
	};
	'tms.create': {
		/** Translation Memory name */
		name: string;
		/** Translation Memory Language Identifier. Get via [List Supported Languages](#operation/api.languages.getMany) */
		languageId: string;
		/** Whether TM should be shared to all projects within the account */
		isShared?: boolean;
	};
	'tms.delete': {
		/** TM Identifier. Get via [List TMs](#operation/api.tms.getMany) */
		tmId: number;
	};
	'tms.exports.create': {
		/** TM Identifier. Get via [List TMs](#operation/api.tms.getMany) */
		tmId: number;
		/** Defines Source Language in language pair. Get via [List Supported Languages](#operation/api.languages.getMany) */
		sourceLanguageId?: string;
		/** Defines Target Language in language pair. Get via [List Supported Languages](#operation/api.languages.getMany) */
		targetLanguageId?: string;
		/** Defines TMs file format */
		format?: 'tmx' | 'csv' | 'xlsx';
	};
	'tms.exports.get': {
		/** TM Identifier. Get via [List TMs](#operation/api.tms.getMany) */
		tmId: number;
		/** Export Identifier, consists of 36 characters. Get via [Export TM](#operation/api.tms.exports.post) */
		exportId: string;
	};
	'tms.exportsDownload.get': {
		/** TM Identifier. Get via [List TMs](#operation/api.tms.getMany) */
		tmId: number;
		/** Export Identifier, consists of 36 characters. Get via [Export TM](#operation/api.tms.exports.post) */
		exportId: string;
	};
	'tms.get': {
		/** TM Identifier. Get via [List TMs](#operation/api.tms.getMany) */
		tmId: number;
	};
	'tms.imports.create': {
		/** TM Identifier. Get via [List TMs](#operation/api.tms.getMany) */
		tmId: number;
		/** Storage Identifier. Get via [List Storages](#operation/api.storages.getMany) Supported file formats: * TMX * CSV * XLS/XLSX See TMX 1.4b Specification */
		storageId: number;
		/** Defines whether file includes first row header that should not be imported __Note:__ Used for upload of CSV or XLS/XLSX files only */
		firstLineContainsHeader?: boolean;
		scheme?: CrowdinTmLanguageSchemeInput;
	};
	'tms.imports.get': {
		/** TM Identifier. Get via [List TMs](#operation/api.tms.getMany) */
		tmId: number;
		/** Import Identifier, consists of 36 characters. Get via [Import TM](#operation/api.tms.imports.post) */
		importId: string;
	};
	'tms.list': {
		/** Read more about [sorting rules](#section/Introduction/Sorting) */
		orderBy?: 'id' | 'name' | 'userId' | 'createdAt';
		/** Filter TMs by `name` */
		filter?: string;
		/** Project Member Identifier. Get via [List Project Members](#operation/api.projects.members.getMany) */
		userId?: number;
		/** A maximum number of items to retrieve */
		limit?: number;
		/** A starting offset in the collection */
		offset?: number;
	};
	'tms.segments.create': {
		/** TM Identifier. Get via [List TMs](#operation/api.tms.getMany) */
		tmId: number;
		records: Array<{
			/** Language Identifier. Get via [List Supported Languages](#operation/api.languages.getMany) */
			languageId?: string;
			/** Record text */
			text?: string;
		}>;
	};
	'tms.segments.delete': {
		/** TM Identifier. Get via [List TMs](#operation/api.tms.getMany) */
		tmId: number;
		/** TM Segment Identifier. Get via [List TM Segments](#operation/api.tms.segments.getMany) */
		segmentId: number;
	};
	'tms.segments.deleteMany': {
		/** TM Identifier. Get via [List TMs](#operation/api.tms.getMany) */
		tmId: number;
	};
	'tms.segments.get': {
		/** TM Identifier. Get via [List TMs](#operation/api.tms.getMany) */
		tmId: number;
		/** TM Segment Identifier. Get via [List TM Segments](#operation/api.tms.segments.getMany) */
		segmentId: number;
	};
	'tms.segments.list': {
		/** TM Identifier. Get via [List TMs](#operation/api.tms.getMany) */
		tmId: number;
		/** Read more about [sorting rules](#section/Introduction/Sorting) */
		orderBy?: 'id';
		/** A maximum number of items to retrieve */
		limit?: number;
		/** A starting offset in the collection */
		offset?: number;
		/** Filter segments by [CroQL](https://developer.crowdin.com/croql/) */
		croql?: string;
	};
	'tms.segments.update': {
		/** TM Identifier. Get via [List TMs](#operation/api.tms.getMany) */
		tmId: number;
		/** TM Segment Identifier. Get via [List TM Segments](#operation/api.tms.segments.getMany) */
		segmentId: number;
		body?: CrowdinTmSegmentPatchInput;
	};
	'tms.segments.updateMany': {
		/** TM Identifier. Get via [List TMs](#operation/api.tms.getMany) */
		tmId: number;
		body?: Array<
			| CrowdinTmSegmentMassOperationAddInput
			| CrowdinTmSegmentMassOperationAddRecordInput
			| CrowdinTmSegmentMassOperationRemoveInput
			| CrowdinTmSegmentMassOperationRemoveRecordInput
			| CrowdinTmSegmentMassOperationReplaceInput
		>;
	};
	'tms.update': {
		/** TM Identifier. Get via [List TMs](#operation/api.tms.getMany) */
		tmId: number;
		body?: CrowdinTmPatchInput;
	};
	'translations.list': {
		/** Search translations by `text` */
		filter: string;
		/** Project identifiers to search across. Get via [List Projects](#operation/api.projects.getMany). It can be one project or a list of comma-separated ones (max 50). All projects must belong to the same owner. Optional — omit to search all your accessible projects. */
		projectIds?: string;
		/** Owner (user) whose projects to search when `projectIds` is omitted. Only projects you own or manage are searched. Defaults to your own account. */
		userId?: number;
		/** Filter by target language identifier. Get via [Project Target Languages](#operation/api.projects.get). It can be one language or a list of comma-separated ones */
		languageIds?: string;
		/** Enable denormalize placeholders */
		denormalizePlaceholders?: 0 | 1;
		/** A maximum number of items to retrieve */
		limit?: number;
		/** A starting offset in the collection */
		offset?: number;
	};
	'user.list': Record<string, never>;
	'user.tasks.list': {
		/** Read more about [sorting rules](#section/Introduction/Sorting) */
		orderBy?:
			| 'id'
			| 'title'
			| 'description'
			| 'createdAt'
			| 'updatedAt'
			| 'deadline'
			| 'startedAt'
			| 'resolvedAt';
		/** A maximum number of items to retrieve */
		limit?: number;
		/** A starting offset in the collection */
		offset?: number;
		/** List tasks with specified statuses. It can be one status or a list of comma-separated status values */
		status?: 'todo' | 'in_progress' | 'done' | 'closed';
		/** List archived/not archived tasks for the authorized user. * 1 - archived * 0 - not archived */
		isArchived?: 1 | 0;
	};
	'user.tasks.update': {
		/** Project Identifier. Get via [List Projects](#operation/api.projects.getMany) */
		projectId: number;
		/** Task Identifier. Get via [List Tasks](#operation/api.projects.tasks.getMany) */
		taskId: number;
		body?: CrowdinUserTaskPatchInput;
	};
	'user.update': {
		body?: CrowdinUserPatchInput;
	};
	'users.aiFileTranslations.create': {
		/** User Identifier */
		userId: number;
		/** Storage Identifier of the file to translate. Get via [List Storages](#operation/api.storages.getMany) */
		storageId: number;
		/** Source Language Identifier. Get via [List Supported Languages](#operation/api.languages.getMany). If not specified, auto-detection will be used. */
		sourceLanguageId?: string;
		/** Target Language Identifier. Get via [List Supported Languages](#operation/api.languages.getMany) */
		targetLanguageId: string;
		type?: CrowdinProjectFileTypeInput;
		/** Using latest parser version by default. __Note:__ Must be used together with `type` */
		parserVersion?: number;
		/** Array of Translation Memory IDs. Get via [List TMs](#operation/api.tms.getMany) */
		tmIds?: Array<number>;
		/** Array of Glossary Identifiers. Get via [List Glossaries](#operation/api.glossaries.getMany) */
		glossaryIds?: Array<number>;
		/** Array of Style Guide Identifiers. Get via [List Style Guides](#operation/api.style-guides.getMany) */
		styleGuideIds?: Array<number>;
		/** Pre-Translation Prompt Identifier. Get via [List Prompts](#operation/api.ai.prompts.getMany) __Note:__ Can't be used with `aiProviderId` or `aiModelId` in same request */
		aiPromptId?: number;
		/** AI Provider Identifier. Get via [List AI Providers](#operation/api.ai.providers.getMany) __Note:__ Must be used together with `aiModelId`. Can't be used with `aiPromptId` in same request */
		aiProviderId?: number;
		/** AI Model ID. Get via [List AI Provider Models](#operation/api.ai.providers.models.getMany) __Note:__ Must be used together with `aiProviderId`. Can't be used with `aiPromptId` in same request */
		aiModelId?: string;
		/** Custom instructions for translation */
		instructions?: Array<string>;
		/** Storage IDs of images to pass to AI as attachments (max 10). Get via [List Storages](#operation/api.storages.getMany) Only image files are allowed: * jpeg * jpg * png * gif * webp */
		attachmentIds?: Array<number>;
	};
	'users.aiFileTranslations.delete': {
		/** User Identifier */
		userId: number;
		/** AI File Translations job identifier */
		jobIdentifier: string;
	};
	'users.aiFileTranslations.get': {
		/** User Identifier */
		userId: number;
		/** AI File Translations job identifier */
		jobIdentifier: string;
	};
	'users.aiFileTranslationsDownload.get': {
		/** User Identifier */
		userId: number;
		/** AI File Translations job identifier */
		jobIdentifier: string;
	};
	'users.aiFileTranslationsTranslations.get': {
		/** User Identifier */
		userId: number;
		/** AI File Translations job identifier */
		jobIdentifier: string;
	};
	'users.aiPrompts.create': {
		/** User Identifier */
		userId: number;
		/** AI prompt name */
		name?: string;
		/** AI prompt action, a built-in one or a custom one */
		action?: 'pre_translate' | 'qa_check' | 'advisor_context_review' | string;
		/** AI Provider identifier. Get via [List AI Providers](#operation/api.ai.providers.getMany) */
		aiProviderId?: number;
		/** Ai Model id. Get via [List AI Provider Models](#operation/api.ai.providers.models.getMany) */
		aiModelId?: string;
		/** If `aiProviderId` or `aiModelId` is not set, default value would be `false` */
		isEnabled?: boolean;
		/** Array of project ids. Get via [List Projects](#operation/api.projects.getMany) */
		enabledProjectIds?: Array<number> | null;
		/** AI prompt configuration. `basic` mode is deprecated */
		config?:
			| CrowdinAiPromptConfigCrowdinAdvancedModeInput
			| CrowdinAiPromptConfigExternalModeInput
			| CrowdinAiPromptConfigBasicModePreTranslateInput
			| CrowdinAiPromptConfigBasicModeQaCheckInput
			| CrowdinAiPromptConfigBasicModeAdvisorContextReviewInput;
	};
	'users.aiPrompts.delete': {
		/** User Identifier */
		userId: number;
		/** AI Prompt identifier. Get via [List AI Prompts](#operation/api.ai.prompts.getMany) */
		aiPromptId: number;
	};
	'users.aiPrompts.get': {
		/** User Identifier */
		userId: number;
		/** AI Prompt identifier. Get via [List AI Prompts](#operation/api.ai.prompts.getMany) */
		aiPromptId: number;
	};
	'users.aiPrompts.list': {
		/** User Identifier */
		userId: number;
		/** Allows you to filter the prompts available for the specific project. Get via [List Projects](#operation/api.projects.getMany) */
		projectId?: number;
		/** Allows you to filter the prompts available for the specific action */
		action?: 'pre_translate' | 'qa_check';
		/** A maximum number of items to retrieve */
		limit?: number;
		/** A starting offset in the collection */
		offset?: number;
	};
	'users.aiPrompts.update': {
		/** User Identifier */
		userId: number;
		/** AI Prompt identifier. Get via [List AI Prompts](#operation/api.ai.prompts.getMany) */
		aiPromptId: number;
		body?: CrowdinAiPromptPatchInput;
	};
	'users.aiPromptsClones.create': {
		/** User Identifier */
		userId: number;
		/** AI Prompt identifier. Get via [List AI Prompts](#operation/api.ai.prompts.getMany) */
		aiPromptId: number;
		/** AI prompt name */
		name?: string;
	};
	'users.aiPromptsCompletions.create': {
		/** User Identifier */
		userId: number;
		/** AI Prompt identifier. Get via [List AI Prompts](#operation/api.ai.prompts.getMany) */
		aiPromptId: number;
		/** AI prompt context resources */
		resources:
			| CrowdinAiPromptCompletionResourcesPreTranslateInput
			| CrowdinAiPromptCompletionResourcesQaCheckInput
			| CrowdinAiPromptCompletionResourcesCustomInput;
		/** List of AI Tools */
		tools?: Array<{
			/** AI Tool */
			tool?: {
				/** The type of the tool. Currently, only `function` is supported. */
				type: 'function';
				function: {
					/** A description of what the function does, used by the AI to choose when and how to call the function. */
					description?: string;
					/** The name of the function to be called. Must be a-z, A-Z, 0-9, or contain underscores and dashes, with a maximum length of 64. */
					name: string;
					/** The parameters the functions accepts, described as a JSON Schema object. See [JSON Schema reference](https://json-schema.org/understanding-json-schema) for documentation about the format. */
					parameters?: Record<string, CrowdinJsonValue>;
				};
			};
		}>;
		tool_choice?: string | Record<string, CrowdinJsonValue>;
	};
	'users.aiPromptsCompletions.delete': {
		/** User Identifier */
		userId: number;
		/** AI Prompt identifier. Get via [List AI Prompts](#operation/api.ai.prompts.getMany) */
		aiPromptId: number;
		/** Ai Prompt Completion Identifier. [Add AI Prompt Completions Job](#operation/api.ai.prompts.completions.post) */
		completionId: string;
	};
	'users.aiPromptsCompletions.get': {
		/** User Identifier */
		userId: number;
		/** AI Prompt identifier. Get via [List AI Prompts](#operation/api.ai.prompts.getMany) */
		aiPromptId: number;
		/** Ai Prompt Completion Identifier. [Add AI Prompt Completions Job](#operation/api.ai.prompts.completions.post) */
		completionId: string;
	};
	'users.aiPromptsCompletionsDownload.get': {
		/** User Identifier */
		userId: number;
		/** AI Prompt identifier. Get via [List AI Prompts](#operation/api.ai.prompts.getMany) */
		aiPromptId: number;
		/** Ai Prompt Completion Identifier. [Add AI Prompt Completions Job](#operation/api.ai.prompts.completions.post) */
		completionId: string;
	};
	'users.aiPromptsFineTuningDatasets.create': {
		/** User Identifier */
		userId: number;
		/** AI Prompt identifier. Get via [List AI Prompts](#operation/api.ai.prompts.getMany) */
		aiPromptId: number;
		/** Project identifiers from which the dataset will be generated. Get via [List Projects](#operation/api.projects.getMany). __Note__: Required if `tmIds` are not specified. */
		projectIds?: Array<number>;
		/** TM identifiers from which the dataset will be generated. Get via [List TMs](#operation/api.tms.getMany). __Note__: This parameter is not supported for the prompt with the external configuration. */
		tmIds?: Array<number>;
		/** Purpose of the dataset */
		purpose?: 'training' | 'validation';
		/** Start date for dataset generation */
		dateFrom?: string;
		/** End date for dataset generation */
		dateTo?: string;
		/** Maximum dataset file size in bytes. __Note__: If not provided, default limits based on the model will be applied */
		maxFileSize?: number;
		/** Minimum number of examples in the dataset. __Note__: If not provided, default limits based on the model will be applied */
		minExamplesCount?: number;
		/** Maximum number of examples in the dataset. __Note__: If not provided, default limits based on the model will be applied */
		maxExamplesCount?: number;
	};
	'users.aiPromptsFineTuningDatasets.get': {
		/** User Identifier */
		userId: number;
		/** AI Prompt identifier. Get via [List AI Prompts](#operation/api.ai.prompts.getMany) */
		aiPromptId: number;
		/** AI Prompt Fine-Tuning Dataset Generation Identifier, consists of 36 characters. Get via [Generate AI Prompt Fine-Tuning Dataset](#operation/api.ai.prompts.fine-tuning.datasets.post) */
		jobIdentifier: string;
	};
	'users.aiPromptsFineTuningDatasetsDownload.get': {
		/** User Identifier */
		userId: number;
		/** AI Prompt identifier. Get via [List AI Prompts](#operation/api.ai.prompts.getMany) */
		aiPromptId: number;
		/** AI Prompt Fine-Tuning Dataset Generation Identifier, consists of 36 characters. Get via [Generate AI Prompt Fine-Tuning Dataset](#operation/api.ai.prompts.fine-tuning.datasets.post) */
		jobIdentifier: string;
	};
	'users.aiPromptsFineTuningJobs.create': {
		/** User Identifier */
		userId: number;
		/** AI Prompt identifier. Get via [List AI Prompts](#operation/api.ai.prompts.getMany) */
		aiPromptId: number;
		/** Simulate the fine-tuning of job creation without actually creating them */
		dryRun?: boolean;
		/** The hyperparameters used for the fine-tuning job. */
		hyperparameters?: {
			/** Number of examples in each batch. A larger batch size means that model parameters are updated less frequently, but with lower variance. __Note__: This parameter is not supported by Mistral AI. */
			batchSize?: number;
			/** Scaling factor for the learning rate. A smaller learning rate may be useful to avoid overfitting. __Note__: This parameter is not supported by Mistral AI. */
			learningRateMultiplier?: number;
			/** The number of epochs to train the model for. An epoch refers to one full cycle through the training dataset. */
			nEpochs?: number;
		};
		/** Options for generating the training dataset. */
		trainingOptions: {
			/** Project identifiers from which the dataset will be generated. Get via [List Projects](#operation/api.projects.getMany). __Note__: Required if `tmIds` are not specified. */
			projectIds?: Array<number>;
			/** TM identifiers from which the dataset will be generated. Get via [List TMs](#operation/api.tms.getMany). __Note__: This parameter is not supported for the prompt with the external configuration. */
			tmIds?: Array<number>;
			/** Start date for dataset generation */
			dateFrom?: string;
			/** End date for dataset generation */
			dateTo?: string;
			/** Maximum dataset file size in bytes. __Note__: If not provided, default limits based on the model will be applied */
			maxFileSize?: number;
			/** Minimum number of examples in the dataset. __Note__: If not provided, default limits based on the model will be applied */
			minExamplesCount?: number;
			/** Maximum number of examples in the dataset. __Note__: If not provided, default limits based on the model will be applied */
			maxExamplesCount?: number;
		};
		/** Options for generating the validation dataset. */
		validationOptions?: {
			/** Project identifiers from which the dataset will be generated. Get via [List Projects](#operation/api.projects.getMany). __Note__: Required if `tmIds` are not specified. */
			projectIds?: Array<number>;
			/** TM identifiers from which the dataset will be generated. Get via [List TMs](#operation/api.tms.getMany). __Note__: This parameter is not supported for the prompt with the external configuration. */
			tmIds?: Array<number>;
			/** Start date for dataset generation */
			dateFrom?: string;
			/** End date for dataset generation */
			dateTo?: string;
			/** Maximum dataset file size in bytes. __Note__: If not provided, default limits based on the model will be applied */
			maxFileSize?: number;
			/** Minimum number of examples in the dataset. __Note__: If not provided, default limits based on the model will be applied */
			minExamplesCount?: number;
			/** Maximum number of examples in the dataset. __Note__: If not provided, default limits based on the model will be applied */
			maxExamplesCount?: number;
		};
	};
	'users.aiPromptsFineTuningJobs.get': {
		/** User Identifier */
		userId: number;
		/** AI Prompt identifier. Get via [List AI Prompts](#operation/api.ai.prompts.getMany) */
		aiPromptId: number;
		/** AI Prompt Fine-Tuning Job Identifier, consists of 36 characters. Get via [Create AI Prompt Fine-Tuning Job](#operation/api.ai.prompts.fine-tuning.jobs.post) */
		jobIdentifier: string;
	};
	'users.aiPromptsFineTuningJobs.list': {
		/** User Identifier */
		userId: number;
		/** Filter the collection by the specified status. It can be one status or a list of comma-separated ones. Possible values: `created`, `in_progress`, `canceled`, `failed`, `finished` */
		statuses?: string;
		/** Read more about [sorting rules](#section/Introduction/Sorting) */
		orderBy?: 'createdAt' | 'updatedAt' | 'startedAt' | 'finishedAt';
		/** A maximum number of items to retrieve */
		limit?: number;
		/** A starting offset in the collection */
		offset?: number;
	};
	'users.aiPromptsFineTuningJobsEvents.list': {
		/** User Identifier */
		userId: number;
		/** AI Prompt identifier. Get via [List AI Prompts](#operation/api.ai.prompts.getMany) */
		aiPromptId: number;
		/** AI Prompt Fine-Tuning Job Identifier, consists of 36 characters. Get via [Create AI Prompt Fine-Tuning Job](#operation/api.ai.prompts.fine-tuning.jobs.post) */
		jobIdentifier: string;
	};
	'users.aiProviders.create': {
		/** User Identifier */
		userId: number;
		/** AI provider name */
		name: string;
		/** AI provider type */
		type:
			| 'open_ai'
			| 'azure_open_ai'
			| 'google_gemini'
			| 'google_gemini_ai_studio'
			| 'mistral_ai'
			| 'anthropic'
			| 'x_ai'
			| 'watsonx'
			| 'deepseek'
			| 'microsoft_foundry'
			| 'custom_ai';
		/** User’s own AI provider credentials. __Note__: Use only if `useSystemCredentials` is set to false. */
		credentials?:
			| CrowdinAiProviderCredentialsOpenAiInput
			| CrowdinAiProviderCredentialsAzureOpenAiInput
			| CrowdinAiProviderCredentialsGoogleGeminiInput
			| CrowdinAiProviderCredentialsGoogleGeminiAiStudioInput
			| CrowdinAiProviderCredentialsMistralAiInput
			| CrowdinAiProviderCredentialsAnthropicInput
			| CrowdinAiProviderCredentialsXAiInput
			| CrowdinAiProviderCredentialsWatsonxInput
			| CrowdinAiProviderCredentialsDeepseekInput
			| CrowdinAiProviderCredentialsMicrosoftFoundryInput
			| CrowdinAiProviderCredentialsCustomAiInput;
		config?: CrowdinAiProviderCrowdinConfigurationInput;
		/** Defines whether to AI provider is enabled. */
		isEnabled?: boolean;
		/** Enables the paid service AI provider via Crowdin. __Note__: Set to true if `credentials` is not provided. Not supported for `custom_ai`, `x_ai`, `watsonx`, `deepseek`, `microsoft_foundry` and `google_gemini_ai_studio` types. */
		useSystemCredentials?: boolean;
	};
	'users.aiProviders.delete': {
		/** User Identifier */
		userId: number;
		/** AI Provider identifier. Get via [List AI Providers](#operation/api.ai.providers.getMany) */
		aiProviderId: number;
	};
	'users.aiProviders.get': {
		/** User Identifier */
		userId: number;
		/** AI Provider identifier. Get via [List AI Providers](#operation/api.ai.providers.getMany) */
		aiProviderId: number;
	};
	'users.aiProviders.list': {
		/** User Identifier */
		userId: number;
		/** A maximum number of items to retrieve */
		limit?: number;
		/** A starting offset in the collection */
		offset?: number;
	};
	'users.aiProviders.update': {
		/** User Identifier */
		userId: number;
		/** AI Provider identifier. Get via [List AI Providers](#operation/api.ai.providers.getMany) */
		aiProviderId: number;
		body?: CrowdinAiProviderPatchInput;
	};
	'users.aiProvidersGateway.create': {
		/** User Identifier */
		userId: number;
		/** AI Provider identifier. Get via [List AI Providers](#operation/api.ai.providers.getMany) */
		aiProviderId: number;
		/** Raw provider API path after `/gateway/`. This is a multi-segment path and may contain slashes (e.g. `chat/completions`, `messages`, `models/gemini-pro:generateContent`). Router pattern: `{path:.+}`. __Note:__ Only inference endpoints with AI usage tracking and free metadata endpoints of the… */
		path: string;
	};
	'users.aiProvidersGateway.delete': {
		/** User Identifier */
		userId: number;
		/** AI Provider identifier. Get via [List AI Providers](#operation/api.ai.providers.getMany) */
		aiProviderId: number;
		/** Raw provider API path after `/gateway/`. This is a multi-segment path and may contain slashes (e.g. `chat/completions`, `messages`, `models/gemini-pro:generateContent`). Router pattern: `{path:.+}`. __Note:__ Only inference endpoints with AI usage tracking and free metadata endpoints of the… */
		path: string;
	};
	'users.aiProvidersGateway.get': {
		/** User Identifier */
		userId: number;
		/** AI Provider identifier. Get via [List AI Providers](#operation/api.ai.providers.getMany) */
		aiProviderId: number;
		/** Raw provider API path after `/gateway/`. This is a multi-segment path and may contain slashes (e.g. `chat/completions`, `messages`, `models/gemini-pro:generateContent`). Router pattern: `{path:.+}`. __Note:__ Only inference endpoints with AI usage tracking and free metadata endpoints of the… */
		path: string;
	};
	'users.aiProvidersGateway.replace': {
		/** User Identifier */
		userId: number;
		/** AI Provider identifier. Get via [List AI Providers](#operation/api.ai.providers.getMany) */
		aiProviderId: number;
		/** Raw provider API path after `/gateway/`. This is a multi-segment path and may contain slashes (e.g. `chat/completions`, `messages`, `models/gemini-pro:generateContent`). Router pattern: `{path:.+}`. __Note:__ Only inference endpoints with AI usage tracking and free metadata endpoints of the… */
		path: string;
	};
	'users.aiProvidersGateway.update': {
		/** User Identifier */
		userId: number;
		/** AI Provider identifier. Get via [List AI Providers](#operation/api.ai.providers.getMany) */
		aiProviderId: number;
		/** Raw provider API path after `/gateway/`. This is a multi-segment path and may contain slashes (e.g. `chat/completions`, `messages`, `models/gemini-pro:generateContent`). Router pattern: `{path:.+}`. __Note:__ Only inference endpoints with AI usage tracking and free metadata endpoints of the… */
		path: string;
	};
	'users.aiProvidersModels.list': {
		/** User Identifier */
		userId: number;
	};
	'users.aiProvidersModels.listByProvider': {
		/** User Identifier */
		userId: number;
		/** AI Provider identifier. Get via [List AI Providers](#operation/api.ai.providers.getMany) */
		aiProviderId: number;
	};
	'users.aiProvidersSupportedModels.list': {
		/** User Identifier */
		userId: number;
		/** A maximum number of items to retrieve */
		limit?: number;
		/** A starting offset in the collection */
		offset?: number;
		/** Filter by provider type */
		providerType?: string;
		/** Filter by enabled providers */
		enabled?: boolean;
		/** Read more about [sorting rules](#section/Introduction/Sorting) */
		orderBy?: 'knowledgeCutoff' | 'releaseDate';
	};
	'users.aiReports.create': {
		/** User Identifier */
		userId: number;
		type: 'tokens-usage-raw-data' | 'costs-by-users';
		schema:
			| CrowdinAiReportTokensRawUsageGeneralInput
			| CrowdinAiReportCostsByUsersGeneralInput;
	};
	'users.aiReports.get': {
		/** User Identifier */
		userId: number;
		/** AI Report Identifier, consists of 36 characters */
		aiReportId: string;
	};
	'users.aiReportsDownload.get': {
		/** User Identifier */
		userId: number;
		/** AI Report Identifier, consists of 36 characters */
		aiReportId: string;
	};
	'users.aiRequestLogs.list': {
		/** User Identifier */
		ownerUserId: number;
		/** A maximum number of items to retrieve */
		limit?: number;
		/** A starting offset in the collection */
		offset?: number;
		/** Filter by request identifier */
		requestId?: string;
		/** Filter by project. Get via [List Projects](#operation/api.projects.getMany) */
		projectId?: number;
		/** Filter by the user attributed to the AI request (not the `userId` path parameter). Get via [List Users](#operation/api.users.getMany) */
		userId?: number;
		/** Filter by AI provider. Get via [List AI Providers](#operation/api.ai.providers.getMany) */
		aiProviderId?: number;
		/** Filter by model name */
		model?: string;
		/** Filter by the feature or channel that produced the request. One of: * `ai_gateway` - AI Gateway API * `ai_proxy` - AI Proxy API * `ai_translate_strings` - AI Translate Strings API * `ai_file_translate` - AI File Translations API * `ai_prompt_completion` - AI Prompt Completion API *… */
		sourceAction?: CrowdinAiRequestLogSourceActionInput;
		/** Filter by prompt action, e.g. `pre_translate`, `qa_check`, `advisor_context_review`, or a `custom:`-prefixed value */
		promptAction?: string;
		/** Filter by status, comma-separated */
		statuses?: Array<'pending' | 'success' | 'error' | 'timeout'>;
		/** Filter by whether the request used system-provided credentials */
		systemCredentials?: boolean;
		/** Filter by whether the request was triggered automatically (e.g. by a workflow) rather than by an interactive user action */
		isAutoTriggered?: boolean;
		/** Filter by the name of the personal access token used to authenticate the request */
		tokenName?: string;
		/** Filter by the OAuth application that authenticated the request, matched on its `client_id`. Returned as `oauthClientId` on each log entry. */
		oauthClientId?: string;
		/** Return logs created after this date (ISO 8601) */
		createdAfter?: string;
		/** Return logs created before this date (ISO 8601) */
		createdBefore?: string;
	};
	'users.aiRequestLogsExports.create': {
		/** User Identifier */
		userId: number;
		/** Format of the exported file. One of: `csv`. Default is `csv` */
		format?: 'csv';
		/** Filter results to the log entry with this request identifier */
		requestId?: string;
		/** Filter results to requests made in this project. Get via [List Projects](#operation/api.projects.getMany) */
		projectId?: number;
		/** Filter results to requests served by this AI provider. Get via [List AI Providers](#operation/api.ai.providers.getMany) */
		aiProviderId?: number;
		/** Filter results to requests made with this AI model */
		model?: string;
		/** Filter results to requests produced by this feature or channel */
		sourceAction?: CrowdinAiRequestLogSourceActionInput;
		/** Filter results to requests made for this prompt action, e.g. `pre_translate`, `qa_check`, `source_qa_check` (Crowdin Enterprise only), `advisor_context_review`, or a `custom:`-prefixed value */
		promptAction?: string;
		/** Filter results to requests in any of these statuses */
		statuses?: Array<'pending' | 'success' | 'error' | 'timeout'>;
		/** Filter results to requests authenticated with a personal access token of this name */
		tokenName?: string;
		/** Filter results to requests authenticated by the OAuth application with this `client_id` */
		oauthClientId?: string;
		/** If `true`, only requests that used system-provided credentials are exported */
		systemCredentials?: boolean;
		/** If `true`, only requests triggered automatically rather than by an interactive user action are exported */
		isAutoTriggered?: boolean;
		/** Filter results to requests logged after this date, in ISO 8601 format */
		createdAfter?: string;
		/** Filter results to requests logged before this date, in ISO 8601 format */
		createdBefore?: string;
	};
	'users.aiRequestLogsExports.get': {
		/** User Identifier */
		userId: number;
		/** ID of the AI request logs export, 36 characters. Get via [Export AI Request Logs](#operation/api.ai.requestLogs.exports.post) */
		exportId: string;
	};
	'users.aiRequestLogsExportsDownload.get': {
		/** User Identifier */
		userId: number;
		/** ID of the AI request logs export, 36 characters. Get via [Export AI Request Logs](#operation/api.ai.requestLogs.exports.post) */
		exportId: string;
	};
	'users.aiSettings.get': {
		/** User Identifier */
		userId: number;
	};
	'users.aiSettings.update': {
		/** User Identifier */
		userId: number;
		body?: CrowdinAiSettingsPatchInput;
	};
	'users.aiSettingsSnippets.create': {
		/** User Identifier */
		userId: number;
		/** The description must be unique and must be between 3 and 255 characters. */
		description: string;
		/** The placeholder must be unique and must start with `%custom:` and end with `%`. Allowed characters: `a-z`, `A-Z`, `0-9`, `-`. The full length must not exceed 255 characters. */
		placeholder: string;
		/** The text that will be utilized in the prompt. The value must not exceed 4000 characters. */
		value: string;
	};
	'users.aiSettingsSnippets.delete': {
		/** User Identifier */
		userId: number;
		/** AI Snippet identifier. Get via [List AI Snippets](#operation/api.ai.prompts.snippets.getMany) */
		aiSnippetId: number;
	};
	'users.aiSettingsSnippets.get': {
		/** User Identifier */
		userId: number;
		/** AI Snippet identifier. Get via [List AI Snippets](#operation/api.ai.prompts.snippets.getMany) */
		aiSnippetId: number;
	};
	'users.aiSettingsSnippets.list': {
		/** User Identifier */
		userId: number;
		/** A maximum number of items to retrieve */
		limit?: number;
		/** A starting offset in the collection */
		offset?: number;
	};
	'users.aiSettingsSnippets.update': {
		/** User Identifier */
		userId: number;
		/** AI Snippet identifier. Get via [List AI Snippets](#operation/api.ai.prompts.snippets.getMany) */
		aiSnippetId: number;
		body?: CrowdinAiCustomPlaceholderPatchFormInput;
	};
	'users.aiTranslate.create': {
		/** User Identifier */
		userId: number;
		/** Array of strings to translate (max 500 strings, each max 10000 characters) */
		strings: Array<string>;
		/** Source Language Identifier. Get via [List Supported Languages](#operation/api.languages.getMany). If not specified, auto-detection will be used. */
		sourceLanguageId?: string;
		/** Target Language Identifier. Get via [List Supported Languages](#operation/api.languages.getMany) */
		targetLanguageId: string;
		/** Array of Translation Memory Identifiers. Get via [List TMs](#operation/api.tms.getMany) */
		tmIds?: Array<number>;
		/** Array of Glossary Identifiers. Get via [List Glossaries](#operation/api.glossaries.getMany) */
		glossaryIds?: Array<number>;
		/** Array of Style Guide Identifiers. Get via [List Style Guides](#operation/api.style-guides.getMany) */
		styleGuideIds?: Array<number>;
		/** Custom instructions for translation */
		instructions?: Array<string>;
		/** Storage IDs of images to pass to AI as attachments (max 10). Get via [List Storages](#operation/api.storages.getMany) Only image files are allowed: * jpeg * jpg * png * gif * webp */
		attachmentIds?: Array<number>;
		/** Pre-Translation Prompt Identifier. Get via [List Prompts](#operation/api.ai.prompts.getMany) __Note:__ Can't be used with `aiProviderId` or `aiModelId` in same request */
		aiPromptId?: number;
		/** AI Provider Identifier. Get via [List AI Providers](#operation/api.ai.providers.getMany) __Note:__ Must be used together with `aiModelId`. Can't be used with `aiPromptId` in same request */
		aiProviderId?: number;
		/** AI Model ID. Get via [List AI Provider Models](#operation/api.ai.providers.models.getMany) __Note:__ Must be used together with `aiProviderId`. Can't be used with `aiPromptId` in same request */
		aiModelId?: string;
	};
	'users.aiUsageMembers.get': {
		/** User Identifier */
		userId: number;
		/** User Identifier. Get via [List Project Members](#operation/api.projects.members.getMany) or via [Get Authenticated User](#operation/api.user.get) for own usage */
		memberId: number;
	};
	'users.aiUsageMembers.list': {
		/** User Identifier */
		userId: number;
		/** A maximum number of items to retrieve */
		limit?: number;
		/** A starting offset in the collection */
		offset?: number;
		/** Filter by user identifier, comma-separated. Get via [List Project Members](#operation/api.projects.members.getMany) */
		userIds?: Array<number>;
		/** Read more about [sorting rules](#section/Introduction/Sorting) */
		orderBy?:
			| 'username'
			| 'dailyCostLimit'
			| 'dailyCostSpent'
			| 'monthlyCostLimit'
			| 'monthlyCostSpent';
	};
	'users.reportsArchives.delete': {
		/** User Identifier */
		userId: number;
		/** Report archive identifier. Get via [List Report Archives](#operation/api.reports.archives.getMany) */
		archiveId: number;
	};
	'users.reportsArchives.get': {
		/** User Identifier */
		userId: number;
		/** Report archive identifier. Get via [List Report Archives](#operation/api.reports.archives.getMany) */
		archiveId: number;
	};
	'users.reportsArchives.list': {
		/** User Identifier */
		ownerUserId: number;
		/** Filter only project report archives */
		scopeType?: 'project';
		/** Filter archives by specific scope id */
		scopeId?: number;
		/** User Identifier */
		userId?: number;
		/** Task Identifier. Get via [List Tasks](#operation/api.projects.tasks.getMany) */
		taskId?: number;
		name?:
			| 'costs-estimation-pe'
			| 'translation-costs-pe'
			| 'pre-translate-accuracy'
			| 'translator-accuracy';
		/** Archive date from in UTC, ISO 8601 */
		dateFrom?: string;
		/** Archive date to in UTC, ISO 8601 */
		dateTo?: string;
		/** A maximum number of items to retrieve */
		limit?: number;
		/** A starting offset in the collection */
		offset?: number;
	};
	'users.reportsArchivesExports.create': {
		/** User Identifier */
		userId: number;
		/** Report archive identifier. Get via [List Report Archives](#operation/api.reports.archives.getMany) */
		archiveId: number;
		/** Defines export file format */
		format?: 'xlsx' | 'csv' | 'json';
	};
	'users.reportsArchivesExports.get': {
		/** User Identifier */
		userId: number;
		/** Report archive identifier. Get via [List Report Archives](#operation/api.reports.archives.getMany) */
		archiveId: number;
		/** Export Identifier, consists of 36 characters. Get via [Export Report Archive](#operation/api.reports.archives.exports.post) */
		exportId: string;
	};
	'users.reportsArchivesExportsDownload.get': {
		/** User Identifier */
		userId: number;
		/** Report archive identifier. Get via [List Report Archives](#operation/api.reports.archives.getMany) */
		archiveId: number;
		/** Export Identifier, consists of 36 characters. Get via [Export Report Archive](#operation/api.reports.archives.exports.post) */
		exportId: string;
	};
	'users.reportsSettingsTemplates.create': {
		/** User Identifier. Get via [Get Authenticated User](#operation/api.user.get) */
		userId: number;
		name: string;
		/** Defines report currency */
		currency:
			| 'USD'
			| 'EUR'
			| 'JPY'
			| 'GBP'
			| 'AUD'
			| 'CAD'
			| 'CHF'
			| 'CNY'
			| 'SEK'
			| 'NZD'
			| 'MXN'
			| 'SGD'
			| 'HKD'
			| 'NOK'
			| 'KRW'
			| 'TRY'
			| 'RUB'
			| 'INR'
			| 'BRL'
			| 'ZAR'
			| 'GEL'
			| 'UAH'
			| 'DDK'
			| 'PLN';
		/** Defines report unit */
		unit: 'strings' | 'words' | 'chars' | 'chars_with_spaces' | 'hours';
		config:
			| CrowdinUserPostEditReportSettingsTemplateFormConfigInput
			| CrowdinUserHourlyReportSettingsTemplateFormConfigInput;
	};
	'users.reportsSettingsTemplates.delete': {
		/** User Identifier. Get via [Get Authenticated User](#operation/api.user.get) */
		userId: number;
		/** Report Settings Template Identifier. Get via [List User Report Settings Template](#operation/api.users.reports.settings-templates.getMany) */
		reportSettingsTemplateId: number;
	};
	'users.reportsSettingsTemplates.get': {
		/** User Identifier. Get via [Get Authenticated User](#operation/api.user.get) */
		userId: number;
		/** Report Settings Template Identifier. Get via [List User Report Settings Template](#operation/api.users.reports.settings-templates.getMany) */
		reportSettingsTemplateId: number;
	};
	'users.reportsSettingsTemplates.list': {
		/** User Identifier. Get via [Get Authenticated User](#operation/api.user.get) */
		userId: number;
		/** A maximum number of items to retrieve */
		limit?: number;
		/** A starting offset in the collection */
		offset?: number;
	};
	'users.reportsSettingsTemplates.update': {
		/** User Identifier. Get via [Get Authenticated User](#operation/api.user.get) */
		userId: number;
		/** Report Settings Template Identifier. Get via [List User Report Settings Template](#operation/api.users.reports.settings-templates.getMany) */
		reportSettingsTemplateId: number;
		body?: CrowdinUserReportSettingsTemplatePatchInput;
	};
	'users.securityLogs.get': {
		/** User Identifier. Get via [Get Authenticated User](#operation/api.user.get) for own security logs */
		userId: number;
		/** User Security Log Id. Get via [List User Security Logs](#operation/api.users.security-logs.getMany) */
		securityLogId: number;
	};
	'users.securityLogs.list': {
		/** User Identifier. Get via [Get Authenticated User](#operation/api.user.get) for own security logs */
		userId: number;
		/** A maximum number of items to retrieve */
		limit?: number;
		/** A starting offset in the collection */
		offset?: number;
		event?:
			| 'login'
			| 'password.set'
			| 'password.change'
			| 'email.change'
			| 'login.change'
			| 'personal_token.issued'
			| 'personal_token.revoked'
			| 'mfa.enabled'
			| 'mfa.disabled'
			| 'session.revoke'
			| 'session.revoke_all'
			| 'sso.connect'
			| 'sso.disconnect'
			| 'user.registered'
			| 'user.remove'
			| 'application.connected'
			| 'application.disconnected'
			| 'webauthn.created'
			| 'webauthn.deleted'
			| 'trusted_device.remove'
			| 'trusted_device.remove_all'
			| 'device_verification.enabled'
			| 'device_verification.disabled';
		/** Date in UTC, ISO 8601 */
		createdAfter?: string;
		/** Date in UTC, ISO 8601 */
		createdBefore?: string;
		ipAddress?: string;
	};
	'users.tasks.list': {
		/** User Identifier */
		userId: number;
		/** Read more about [sorting rules](#section/Introduction/Sorting) */
		orderBy?:
			| 'id'
			| 'type'
			| 'title'
			| 'status'
			| 'description'
			| 'createdAt'
			| 'updatedAt'
			| 'deadline'
			| 'startedAt'
			| 'resolvedAt';
		/** A maximum number of items to retrieve */
		limit?: number;
		/** A starting offset in the collection */
		offset?: number;
		/** List tasks with specified statuses. It can be one status or a list of comma-separated status values */
		status?: 'todo' | 'in_progress' | 'done' | 'closed';
		/** Filter by task type. It can be one type or a list of comma-separated type values - 0 - translate by own translators - 1 - proofread by own proofreaders - 2 - translate by vendor - 3 - proofread by vendor */
		type?: string;
		/** Filter by project IDs. It can be one ID or a list of comma-separated ID values */
		projectIds?: string;
		/** Filter by assignee user IDs. It can be one ID or a list of comma-separated ID values */
		assigneeIds?: string;
		/** Filter by creator user IDs. It can be one ID or a list of comma-separated ID values */
		creatorIds?: string;
		/** Filter by target language IDs. It can be one ID or a list of comma-separated ID values */
		targetLanguageIds?: string;
		/** Filter by source language IDs. It can be one ID or a list of comma-separated ID values */
		sourceLanguageIds?: string;
		/** Filter tasks created from this date (ISO 8601) */
		createdAtFrom?: string;
		/** Filter tasks created until this date (ISO 8601) */
		createdAtTo?: string;
		/** Filter tasks with deadline from this date (ISO 8601) */
		deadlineFrom?: string;
		/** Filter tasks with deadline until this date (ISO 8601) */
		deadlineTo?: string;
	};
	'webhooks.create': {
		/** Webhook name */
		name: string;
		/** Webhook URL */
		url: string;
		/** Webhook events */
		events: Array<CrowdinEventsInput>;
		/** Webhook request type */
		requestType: 'POST' | 'GET';
		/** Defines whether webhook is active */
		isActive?: boolean;
		/** Defines whether webhook batching is enabled */
		batchingEnabled?: boolean;
		/** Webhook content type */
		contentType?:
			| 'multipart/form-data'
			| 'application/json'
			| 'application/x-www-form-urlencoded';
		/** Webhook headers */
		headers?: Record<string, CrowdinJsonValue>;
		/** Custom webhook payload */
		payload?: {
			/** Read more about [Events payload examples](https://developer.crowdin.com/webhooks). Additionally, you can check out Events payloads while creating webhooks via UI in your Crowdin profile settings > Webhooks tab > click Add webhook. */
			'project.created'?:
				| Record<string, CrowdinJsonValue>
				| Array<CrowdinJsonValue>;
		};
	};
	'webhooks.delete': {
		/** Webhook Identifier. Get via [List Webhooks](#operation/api.webhooks.getMany) */
		organizationWebhookId: number;
	};
	'webhooks.deliveries.get': {
		/** Webhook Identifier. Get via [List Webhooks](#operation/api.webhooks.getMany) */
		organizationWebhookId: number;
		/** ID of the webhook delivery. Get via [List Organization Webhook Deliveries](#operation/api.webhooks.deliveries.getMany) or [List All Organization Webhook Deliveries](#operation/api.webhooks.deliveries.getAll) */
		deliveryId: number;
	};
	'webhooks.deliveries.list': {
		/** Webhook Identifier. Get via [List Webhooks](#operation/api.webhooks.getMany) */
		organizationWebhookId: number;
		/** Filter results to deliveries with the given status. One of: `success` for a 2xx or 304 answer of the target server, `failed` for any other answer or no answer */
		status?: 'success' | 'failed';
		/** Filter results to deliveries of the given events. It can be one event or a list of comma-separated ones */
		events?: string;
		/** Filter results to deliveries sent at or after the given date, in ISO 8601 format */
		createdAfter?: string;
		/** Filter results to deliveries sent at or before the given date, in ISO 8601 format */
		createdBefore?: string;
		/** A maximum number of items to retrieve */
		limit?: number;
		/** A starting offset in the collection */
		offset?: number;
	};
	'webhooks.deliveries.listAll': {
		/** Filter results to deliveries of the given webhooks, including deleted ones. It can be one ID or a list of comma-separated ID values. Get via [List Webhooks](#operation/api.webhooks.getMany) */
		webhookIds?: string;
		/** Filter results to deliveries with the given status. One of: `success` for a 2xx or 304 answer of the target server, `failed` for any other answer or no answer */
		status?: 'success' | 'failed';
		/** Filter results to deliveries of the given events. It can be one event or a list of comma-separated ones */
		events?: string;
		/** Filter results to deliveries sent at or after the given date, in ISO 8601 format */
		createdAfter?: string;
		/** Filter results to deliveries sent at or before the given date, in ISO 8601 format */
		createdBefore?: string;
		/** A maximum number of items to retrieve */
		limit?: number;
		/** A starting offset in the collection */
		offset?: number;
	};
	'webhooks.deliveries.resend': {
		/** Webhook Identifier. Get via [List Webhooks](#operation/api.webhooks.getMany) */
		organizationWebhookId: number;
		/** ID of the webhook delivery. Get via [List Organization Webhook Deliveries](#operation/api.webhooks.deliveries.getMany) or [List All Organization Webhook Deliveries](#operation/api.webhooks.deliveries.getAll) */
		deliveryId: number;
	};
	'webhooks.get': {
		/** Webhook Identifier. Get via [List Webhooks](#operation/api.webhooks.getMany) */
		organizationWebhookId: number;
	};
	'webhooks.list': {
		/** A maximum number of items to retrieve */
		limit?: number;
		/** A starting offset in the collection */
		offset?: number;
	};
	'webhooks.tests.create': {
		/** Webhook Identifier. Get via [List Webhooks](#operation/api.webhooks.getMany) */
		organizationWebhookId: number;
		/** Event to send a sample payload for. Must be one of the webhook `events`. Default is the first event of the webhook */
		event?: string;
	};
	'webhooks.update': {
		/** Webhook Identifier. Get via [List Webhooks](#operation/api.webhooks.getMany) */
		organizationWebhookId: number;
		body?: CrowdinOrganizationWebhookPatchInput;
	};
};

export type CrowdinOperationOutputs = {
	'applications.api.create': CrowdinApplicationData;
	'applications.api.delete': {
		/** Crowdin accepted the call; it answered with no body. */
		success: true;
	};
	'applications.api.get': CrowdinApplicationData;
	'applications.api.replace': CrowdinApplicationData;
	'applications.api.update': CrowdinApplicationData;
	'applications.apiAllJobs.list': CrowdinIntegrationJobResponse;
	'applications.apiCrowdinFiles.list': {
		data?: CrowdinIntegrationCrowdinFiles | null;
	};
	'applications.apiCrowdinUpdate.create': {
		data?: CrowdinIntegrationUpdateResponse | null;
	};
	'applications.apiFileProgress.get': {
		data?: CrowdinIntegrationFileProgress | null;
	};
	'applications.apiIntegrationFiles.list': {
		data?: CrowdinIntegrationIntegrationFiles | null;
	};
	'applications.apiIntegrationUpdate.create': {
		data?: CrowdinIntegrationUpdateResponse | null;
	};
	'applications.apiJobInfo.get': CrowdinIntegrationJobResponse;
	'applications.apiJobs.delete': {
		/** Crowdin accepted the call; it answered with no body. */
		success: true;
	};
	'applications.apiLogin.create': {
		/** Crowdin accepted the call; it answered with no body. */
		success: true;
	};
	'applications.apiLoginFields.get': {
		data?: CrowdinIntegrationLoginFieldsResponse | null;
	};
	'applications.apiSettings.create': {
		/** Crowdin accepted the call; it answered with no body. */
		success: true;
	};
	'applications.apiSettings.get': {
		data?: CrowdinIntegrationSettingsResponse | null;
	};
	'applications.apiSyncSettings.create': {
		/** Crowdin accepted the call; it answered with no body. */
		success: true;
	};
	'applications.apiSyncSettings.get': {
		data?:
			| (
					| CrowdinIntegrationCrowdinSyncSettingsResponse
					| CrowdinIntegrationIntegrationSyncSettingsResponse
			  )
			| null;
	};
	'applications.consents.create': CrowdinApplicationConsentResource;
	'applications.consents.delete': {
		/** Crowdin accepted the call; it answered with no body. */
		success: true;
	};
	'applications.consents.list': CrowdinApplicationConsentCollectionResource;
	'applications.consents.update': CrowdinApplicationConsentResource;
	'applications.creditsSettings.get': CrowdinApplicationCreditSettingsResource;
	'applications.creditsSettings.update': CrowdinApplicationCreditSettingsResource;
	'applications.creditsTransactions.create': CrowdinApplicationCreditTransactionResource;
	'applications.creditsTransactions.get': CrowdinApplicationCreditTransactionResource;
	'applications.creditsTransactions.list': CrowdinApplicationCreditTransactionCollectionResource;
	'applications.creditsTransactionsExports.create': CrowdinApplicationCreditTransactionExportResource;
	'applications.creditsTransactionsExports.get': CrowdinApplicationCreditTransactionExportResource;
	'applications.creditsTransactionsExportsDownload.get': CrowdinDownloadLinkResource;
	'applications.creditsUsage.get': CrowdinApplicationCreditUsageResource;
	'applications.creditsUsageMembers.get': CrowdinApplicationCreditUsageMemberResource;
	'applications.creditsUsageMembers.list': CrowdinApplicationCreditUsageMemberCollectionResource;
	'applications.installations.create': CrowdinApplicationInstallationResource;
	'applications.installations.delete': {
		/** Crowdin accepted the call; it answered with no body. */
		success: true;
	};
	'applications.installations.get': CrowdinApplicationInstallationResource;
	'applications.installations.list': CrowdinApplicationInstallationCollectionResource;
	'applications.installations.update': CrowdinApplicationInstallationResource;
	'applications.installationsDownload.get': CrowdinDownloadLinkResource;
	'applications.installationsUpdate.create': CrowdinApplicationInstallationResource;
	'applications.installationsUpdate.get': CrowdinApplicationInstallationUpdateResource;
	'applications.storageKvRecords.create': CrowdinApplicationKvRecordResource;
	'applications.storageKvRecords.delete': {
		/** Crowdin accepted the call; it answered with no body. */
		success: true;
	};
	'applications.storageKvRecords.get': CrowdinApplicationKvRecordResource;
	'applications.storageKvRecords.list': CrowdinApplicationKvRecordCollectionResource;
	'applications.storageKvRecords.update': CrowdinApplicationKvRecordResource;
	'billing.cdnUsage.get': CrowdinBillingCdnUsageResource;
	'billing.creditsUsage.get': CrowdinBillingCreditsUsageResource;
	'billing.payments.list': CrowdinBillingPaymentCollectionResource;
	'billing.settings.get': CrowdinBillingSettingsResource;
	'billing.settings.update': CrowdinBillingSettingsResource;
	'billing.subscription.get': CrowdinBillingSubscriptionResource;
	'branches.list': CrowdinCrowdinBranchSearchCollectionResource;
	'directories.list': CrowdinDirectoryCollectionResource;
	'files.list': CrowdinCrowdinFileCollectionResource;
	'glossaries.concepts.delete': {
		/** Crowdin accepted the call; it answered with no body. */
		success: true;
	};
	'glossaries.concepts.get': CrowdinCrowdinConceptResource;
	'glossaries.concepts.list': CrowdinCrowdinConceptCollectionResource;
	'glossaries.concepts.replace': CrowdinCrowdinConceptResource;
	'glossaries.concordance.create': CrowdinGlossaryConcordanceResultCollectionResource;
	'glossaries.create': CrowdinCrowdinGlossaryResource;
	'glossaries.delete': {
		/** Crowdin accepted the call; it answered with no body. */
		success: true;
	};
	'glossaries.exports.create': CrowdinGlossaryExportResource;
	'glossaries.exports.get': CrowdinGlossaryExportResource;
	'glossaries.exportsDownload.get': CrowdinDownloadLinkResource;
	'glossaries.get': CrowdinCrowdinGlossaryResource;
	'glossaries.imports.create': CrowdinGlossaryImportResource;
	'glossaries.imports.get': CrowdinGlossaryImportResource;
	'glossaries.list': CrowdinCrowdinGlossaryCollectionResource;
	'glossaries.terms.create': CrowdinCrowdinTermResource;
	'glossaries.terms.delete': {
		/** Crowdin accepted the call; it answered with no body. */
		success: true;
	};
	'glossaries.terms.deleteMany': {
		/** Crowdin accepted the call; it answered with no body. */
		success: true;
	};
	'glossaries.terms.get': CrowdinCrowdinTermResource;
	'glossaries.terms.list': CrowdinCrowdinTermCollectionResource;
	'glossaries.terms.update': CrowdinCrowdinTermResource;
	'glossaries.update': CrowdinCrowdinGlossaryResource;
	'languages.create': CrowdinLanguageResource;
	'languages.delete': {
		/** Crowdin accepted the call; it answered with no body. */
		success: true;
	};
	'languages.get': CrowdinLanguageResource;
	'languages.list': CrowdinLanguageCollectionResource;
	'languages.update': CrowdinLanguageResource;
	'managers.create': CrowdinCrowdinAccountManagerResource;
	'managers.delete': {
		/** Crowdin accepted the call; it answered with no body. */
		success: true;
	};
	'managers.get': CrowdinCrowdinAccountManagerResource;
	'managers.list': CrowdinCrowdinAccountManagerCollectionResource;
	'managers.update': CrowdinCrowdinAccountManagerResource;
	'mts.get': CrowdinCrowdinMtResource;
	'mts.list': CrowdinCrowdinMtCollectionResource;
	'mts.translations.create': CrowdinMtTranslationResource;
	'notify.create': {
		/** Crowdin accepted the call; it answered with no body. */
		success: true;
	};
	'oauthClients.create': CrowdinOauthClientResource;
	'oauthClients.get': CrowdinOauthClientResource;
	'oauthClients.list': CrowdinOauthClientCollectionResource;
	'projects.advisorsChecks.create': CrowdinAdvisorCheckResource;
	'projects.advisorsChecks.get': CrowdinAdvisorCheckResource;
	'projects.advisorsInsights.list': CrowdinAdvisorInsightCollectionResource;
	'projects.advisorsInsights.update': CrowdinAdvisorInsightResource;
	'projects.aiSettings.get': CrowdinCrowdinProjectAiSettingsResource;
	'projects.aiSettings.update': CrowdinCrowdinProjectAiSettingsResource;
	'projects.applicationsModules.list': CrowdinApplicationModuleCollectionResource;
	'projects.applicationsModules.update': CrowdinApplicationModuleResource;
	'projects.applicationsModulesAdvisorsInsights.replace': {
		/** Crowdin accepted the call; it answered with no body. */
		success: true;
	};
	'projects.approvals.create': CrowdinTranslationApprovalResource;
	'projects.approvals.delete': {
		/** Crowdin accepted the call; it answered with no body. */
		success: true;
	};
	'projects.approvals.deleteMany': {
		/** Crowdin accepted the call; it answered with no body. */
		success: true;
	};
	'projects.approvals.get': CrowdinTranslationApprovalResource;
	'projects.approvals.list': CrowdinTranslationApprovalCollectionResource;
	'projects.approvals.update': CrowdinTranslationApprovalUpdatedCollectionResource;
	'projects.branches.create': CrowdinFileBasedBranchResource;
	'projects.branches.delete':
		| CrowdinNodeDeleteResource
		| {
				/** Crowdin accepted the call; it answered with no body. */ success: true;
		  };
	'projects.branches.get': CrowdinFileBasedBranchResource;
	'projects.branches.list': CrowdinFileBasedBranchCollectionResource;
	'projects.branches.update': CrowdinFileBasedBranchResource;
	'projects.branchesClones.create': CrowdinStringBasedCloneBranchResource;
	'projects.branchesClones.get': CrowdinStringBasedCloneBranchResource;
	'projects.branchesClonesBranch.get': CrowdinStringBasedStringBasedBranchResource;
	'projects.branchesJobs.get': CrowdinNodeDeleteResource;
	'projects.branchesLanguagesProgress.get': CrowdinProgressCollectionResource;
	'projects.branchesMerges.create': CrowdinStringBasedBranchMergeResource;
	'projects.branchesMerges.get': CrowdinStringBasedBranchMergeResource;
	'projects.branchesMergesSummary.get': CrowdinStringBasedBranchMergeSummaryResource;
	'projects.bundles.create': CrowdinBundleResource;
	'projects.bundles.delete': {
		/** Crowdin accepted the call; it answered with no body. */
		success: true;
	};
	'projects.bundles.get': CrowdinBundleResource;
	'projects.bundles.list': CrowdinBundleCollectionResource;
	'projects.bundles.update': CrowdinBundleResource;
	'projects.bundlesBranches.get': CrowdinStringBasedStringBasedBranchCollectionResource;
	'projects.bundlesExports.create': CrowdinCrowdinBundleExportResource;
	'projects.bundlesExports.get': CrowdinCrowdinBundleExportResource;
	'projects.bundlesExportsDownload.get': CrowdinDownloadLinkResource;
	'projects.bundlesFiles.get':
		| CrowdinCrowdinFileInfoCollectionResource
		| CrowdinCrowdinFileCollectionResource;
	'projects.comments.create':
		| CrowdinStringCommentResource
		| CrowdinAssetCommentResource;
	'projects.comments.delete': {
		/** Crowdin accepted the call; it answered with no body. */
		success: true;
	};
	'projects.comments.get':
		| CrowdinStringCommentResource
		| CrowdinAssetCommentResource;
	'projects.comments.list': CrowdinStringCommentCollectionResource;
	'projects.comments.update':
		| CrowdinStringCommentResource
		| CrowdinAssetCommentResource;
	'projects.comments.updateMany': CrowdinStringCommentUpdatedCollectionResource;
	'projects.commentsAttachments.delete': CrowdinStringCommentResource;
	'projects.create': CrowdinCrowdinFileBasedProjectResource;
	'projects.delete': {
		/** Crowdin accepted the call; it answered with no body. */
		success: true;
	};
	'projects.dictionaries.list': CrowdinDictionaryCollectionResource;
	'projects.dictionaries.update': CrowdinDictionaryResource;
	'projects.directories.create': CrowdinDirectoryResource;
	'projects.directories.delete':
		| CrowdinNodeDeleteResource
		| {
				/** Crowdin accepted the call; it answered with no body. */ success: true;
		  };
	'projects.directories.get': CrowdinDirectoryResource;
	'projects.directories.list': CrowdinDirectoryCollectionResource;
	'projects.directories.update': CrowdinDirectoryResource;
	'projects.directoriesJobs.get': CrowdinNodeDeleteResource;
	'projects.directoriesLanguagesProgress.get': CrowdinProgressCollectionResource;
	'projects.discussions.create': CrowdinDiscussionResource;
	'projects.discussions.delete': {
		/** Crowdin accepted the call; it answered with no body. */
		success: true;
	};
	'projects.discussions.get': CrowdinDiscussionResource;
	'projects.discussions.list': CrowdinDiscussionCollectionResource;
	'projects.discussions.update': CrowdinDiscussionResource;
	'projects.discussionsReplies.create': CrowdinDiscussionReplyResource;
	'projects.discussionsReplies.delete': {
		/** Crowdin accepted the call; it answered with no body. */
		success: true;
	};
	'projects.discussionsReplies.get': CrowdinDiscussionReplyResource;
	'projects.discussionsReplies.list': CrowdinDiscussionReplyCollectionResource;
	'projects.discussionsReplies.update': CrowdinDiscussionReplyResource;
	'projects.distributions.create': CrowdinFileBasedDistributionResource;
	'projects.distributions.delete': {
		/** Crowdin accepted the call; it answered with no body. */
		success: true;
	};
	'projects.distributions.get': CrowdinFileBasedDistributionResource;
	'projects.distributions.list': CrowdinFileBasedDistributionCollectionResource;
	'projects.distributions.update': CrowdinFileBasedDistributionResource;
	'projects.distributionsRelease.create': CrowdinFileBasedDistributionReleaseResource;
	'projects.distributionsRelease.get': CrowdinFileBasedDistributionReleaseResource;
	'projects.fileFormatSettings.create': CrowdinFileBasedFileFormatSettingsResource;
	'projects.fileFormatSettings.delete': {
		/** Crowdin accepted the call; it answered with no body. */
		success: true;
	};
	'projects.fileFormatSettings.get': CrowdinFileBasedFileFormatSettingsResource;
	'projects.fileFormatSettings.list': CrowdinFileBasedFileFormatSettingsCollectionResource;
	'projects.fileFormatSettings.update': CrowdinFileBasedFileFormatSettingsResource;
	'projects.fileFormatSettingsCustomSegmentations.delete': {
		/** Crowdin accepted the call; it answered with no body. */
		success: true;
	};
	'projects.fileFormatSettingsCustomSegmentations.get': CrowdinDownloadLinkResource;
	'projects.files.create': CrowdinCrowdinFileResource;
	'projects.files.delete':
		| CrowdinNodeDeleteResource
		| {
				/** Crowdin accepted the call; it answered with no body. */ success: true;
		  };
	'projects.files.get':
		| CrowdinCrowdinFileInfoResource
		| CrowdinCrowdinFileResource;
	'projects.files.list':
		| CrowdinCrowdinFileInfoCollectionResource
		| CrowdinCrowdinFileCollectionResource;
	'projects.files.replace': CrowdinCrowdinFileResource;
	'projects.files.update': CrowdinCrowdinFileResource;
	'projects.filesDownload.get': CrowdinDownloadLinkResource;
	'projects.filesJobs.get': CrowdinNodeDeleteResource;
	'projects.filesLanguagesProgress.get': CrowdinFileProgressCollectionResource;
	'projects.filesPreview.get': CrowdinDownloadLinkResource;
	'projects.filesReferences.create': CrowdinReferenceResource;
	'projects.filesReferences.delete': {
		/** Crowdin accepted the call; it answered with no body. */
		success: true;
	};
	'projects.filesReferences.get': CrowdinReferenceResource;
	'projects.filesReferences.list': CrowdinReferenceCollectionResource;
	'projects.filesRevisions.get': CrowdinRevisionResource;
	'projects.filesRevisions.list': CrowdinRevisionCollectionResource;
	'projects.get':
		| CrowdinCrowdinProjectInfoResource
		| CrowdinCrowdinFileBasedProjectResource;
	'projects.glossariesConcordance.create': CrowdinGlossaryConcordanceResultCollectionResource;
	'projects.joinRequests.get': CrowdinJoinRequestResource;
	'projects.joinRequests.list': CrowdinJoinRequestCollectionResource;
	'projects.joinRequests.update': CrowdinJoinRequestResource;
	'projects.labels.create': CrowdinLabelResource;
	'projects.labels.delete': {
		/** Crowdin accepted the call; it answered with no body. */
		success: true;
	};
	'projects.labels.get': CrowdinLabelResource;
	'projects.labels.list': CrowdinLabelCollectionResource;
	'projects.labels.update': CrowdinLabelResource;
	'projects.labelsScreenshots.create': CrowdinScreenshotCollectionResource;
	'projects.labelsScreenshots.delete': CrowdinScreenshotCollectionResource;
	'projects.labelsStrings.create': CrowdinCrowdinFileBasedStringCollectionResource;
	'projects.labelsStrings.delete': CrowdinCrowdinFileBasedStringCollectionResource;
	'projects.languagesProgress.get': CrowdinLanguageFilesProgressCollectionResource;
	'projects.languagesProgress.list': CrowdinProgressCollectionResource;
	'projects.languagesTranslations.list':
		| CrowdinPlainLanguageTranslationCollectionResource
		| CrowdinPluralLanguageTranslationCollectionResource
		| CrowdinIcuLanguageTranslationCollectionResource
		| CrowdinAssetLanguageTranslationCollectionResource;
	'projects.list': CrowdinCrowdinFileBasedProjectCollectionResource;
	'projects.logo.delete': {
		/** Crowdin accepted the call; it answered with no body. */
		success: true;
	};
	'projects.logo.replace': CrowdinCrowdinFileBasedProjectResource;
	'projects.members.create': CrowdinAddProjectMemberCollectionResource;
	'projects.members.delete': {
		/** Crowdin accepted the call; it answered with no body. */
		success: true;
	};
	'projects.members.get': CrowdinCrowdinUserResource;
	'projects.members.list': CrowdinUserCollectionResource;
	'projects.members.replace': CrowdinCrowdinUserResource;
	'projects.notify.create': {
		/** Crowdin accepted the call; it answered with no body. */
		success: true;
	};
	'projects.preTranslations.create': CrowdinCrowdinPreTranslationResource;
	'projects.preTranslations.get': CrowdinCrowdinPreTranslationResource;
	'projects.preTranslations.list': CrowdinCrowdinPreTranslationCollectionResource;
	'projects.preTranslations.update': CrowdinCrowdinPreTranslationResource;
	'projects.preTranslations.updateMany': CrowdinCrowdinPreTranslationUpdatedCollectionResource;
	'projects.preTranslationsReport.get': CrowdinPreTranslationReportResource;
	'projects.qaChecks.list': CrowdinQaCheckCollectionResource;
	'projects.qaChecksRevalidate.create': CrowdinQaCheckRevalidationResource;
	'projects.qaChecksRevalidate.delete': {
		/** Crowdin accepted the call; it answered with no body. */
		success: true;
	};
	'projects.qaChecksRevalidate.get': CrowdinQaCheckRevalidationResource;
	'projects.reports.create': CrowdinReportResource;
	'projects.reports.get': CrowdinReportResource;
	'projects.reportsDownload.get': CrowdinDownloadLinkResource;
	'projects.reportsSettingsTemplates.create': CrowdinReportSettingsTemplateResource;
	'projects.reportsSettingsTemplates.delete': {
		/** Crowdin accepted the call; it answered with no body. */
		success: true;
	};
	'projects.reportsSettingsTemplates.get': CrowdinReportSettingsTemplateResource;
	'projects.reportsSettingsTemplates.list': CrowdinReportSettingsTemplateCollectionResource;
	'projects.reportsSettingsTemplates.update': CrowdinReportSettingsTemplateResource;
	'projects.screenshots.create': CrowdinScreenshotResource;
	'projects.screenshots.delete': {
		/** Crowdin accepted the call; it answered with no body. */
		success: true;
	};
	'projects.screenshots.get': CrowdinScreenshotResource;
	'projects.screenshots.list': CrowdinScreenshotCollectionResource;
	'projects.screenshots.replace': CrowdinScreenshotResource;
	'projects.screenshots.update': CrowdinScreenshotResource;
	'projects.screenshotsTags.create': CrowdinTagCollectionResource;
	'projects.screenshotsTags.delete': {
		/** Crowdin accepted the call; it answered with no body. */
		success: true;
	};
	'projects.screenshotsTags.deleteMany': {
		/** Crowdin accepted the call; it answered with no body. */
		success: true;
	};
	'projects.screenshotsTags.get': CrowdinTagResource;
	'projects.screenshotsTags.list': CrowdinTagCollectionResource;
	'projects.screenshotsTags.replace': CrowdinTagCollectionResource;
	'projects.screenshotsTags.update': CrowdinTagResource;
	'projects.strings.create': CrowdinCrowdinFileBasedStringResource;
	'projects.strings.delete': {
		/** Crowdin accepted the call; it answered with no body. */
		success: true;
	};
	'projects.strings.get': CrowdinCrowdinFileBasedStringResource;
	'projects.strings.list': CrowdinCrowdinFileBasedStringCollectionResource;
	'projects.strings.update': CrowdinCrowdinFileBasedStringResource;
	'projects.strings.updateMany': CrowdinCrowdinFileBasedStringUpdatedCollectionResource;
	'projects.stringsExporterSettings.create': CrowdinSystemStringsExporterSettingsResource;
	'projects.stringsExporterSettings.delete': {
		/** Crowdin accepted the call; it answered with no body. */
		success: true;
	};
	'projects.stringsExporterSettings.get': CrowdinSystemStringsExporterSettingsResource;
	'projects.stringsExporterSettings.list': CrowdinSystemStringsExporterSettingsCollectionResource;
	'projects.stringsExporterSettings.update': CrowdinSystemStringsExporterSettingsResource;
	'projects.stringsReplacements.create': CrowdinStringReplacementResource;
	'projects.stringsReplacements.get': CrowdinStringReplacementResource;
	'projects.stringsReplacementsMatches.list': CrowdinStringReplacementMatchCollectionResource;
	'projects.stringsReplacementsSummary.get': CrowdinStringReplacementSummaryResource;
	'projects.stringsUploads.create': CrowdinStringBasedStringBasedStringUploadResource;
	'projects.stringsUploads.get': CrowdinStringBasedStringBasedStringUploadResource;
	'projects.systemPlaceholders.list': CrowdinProjectSystemPlaceholderCollectionResource;
	'projects.systemPlaceholders.update': CrowdinProjectSystemPlaceholderUpdatedCollectionResource;
	'projects.tasks.create': CrowdinCrowdinFileBasedTaskResource;
	'projects.tasks.delete': {
		/** Crowdin accepted the call; it answered with no body. */
		success: true;
	};
	'projects.tasks.get': CrowdinCrowdinFileBasedTaskResource;
	'projects.tasks.list': CrowdinCrowdinFileBasedTaskCollectionResource;
	'projects.tasks.update': CrowdinCrowdinFileBasedTaskResource;
	'projects.tasksComments.create': CrowdinTaskCommentResource;
	'projects.tasksComments.delete': {
		/** Crowdin accepted the call; it answered with no body. */
		success: true;
	};
	'projects.tasksComments.get': CrowdinTaskCommentResource;
	'projects.tasksComments.list': CrowdinTaskCommentCollectionResource;
	'projects.tasksComments.update': CrowdinTaskCommentResource;
	'projects.tasksExports.create':
		| CrowdinDownloadLinkResource
		| {
				/** Crowdin accepted the call; it answered with no body. */ success: true;
		  };
	'projects.tasksSettingsTemplates.create': CrowdinTaskSettingsTemplateResource;
	'projects.tasksSettingsTemplates.delete': {
		/** Crowdin accepted the call; it answered with no body. */
		success: true;
	};
	'projects.tasksSettingsTemplates.get': CrowdinTaskSettingsTemplateResource;
	'projects.tasksSettingsTemplates.list': CrowdinTaskSettingsTemplateCollectionResource;
	'projects.tasksSettingsTemplates.update': CrowdinTaskSettingsTemplateResource;
	'projects.tmsConcordance.create': CrowdinTmConcordanceResultCollectionResource;
	'projects.translations.create': CrowdinTranslationResource;
	'projects.translations.delete': {
		/** Crowdin accepted the call; it answered with no body. */
		success: true;
	};
	'projects.translations.deleteMany': {
		/** Crowdin accepted the call; it answered with no body. */
		success: true;
	};
	'projects.translations.get': CrowdinTranslationResource;
	'projects.translations.list': CrowdinTranslationCollectionResource;
	'projects.translations.replace': CrowdinTranslationResource;
	'projects.translations.update': CrowdinTranslationUpdatedCollectionResource;
	'projects.translations.validateQaChecks': CrowdinTranslationQaCheckValidateCollectionResource;
	'projects.translationsAlignment.create': CrowdinTranslationAlignmentResource;
	'projects.translationsBuilds.create': CrowdinCrowdinTranslationProjectBuildResource;
	'projects.translationsBuilds.delete': {
		/** Crowdin accepted the call; it answered with no body. */
		success: true;
	};
	'projects.translationsBuilds.get': CrowdinCrowdinTranslationProjectBuildResource;
	'projects.translationsBuilds.list': CrowdinCrowdinTranslationProjectBuildCollectionResource;
	'projects.translationsBuildsDirectories.create': CrowdinCrowdinTranslationDirectoryBuildResource;
	'projects.translationsBuildsDownload.get':
		| CrowdinDownloadLinkResource
		| CrowdinCrowdinTranslationProjectBuildResource;
	'projects.translationsBuildsFiles.create':
		| CrowdinFileDownloadLinkResource
		| {
				/** Crowdin accepted the call; it answered with no body. */ success: true;
		  };
	'projects.translationsExports.create':
		| CrowdinDownloadLinkResource
		| {
				/** Crowdin accepted the call; it answered with no body. */ success: true;
		  };
	'projects.translationsImports.create': CrowdinFileBasedTranslationImportResource;
	'projects.translationsImports.get': CrowdinFileBasedTranslationImportResource;
	'projects.translationsImportsReport.get': CrowdinTranslationImportReportResource;
	'projects.translationsReplacements.create': CrowdinTranslationReplacementResource;
	'projects.translationsReplacements.get': CrowdinTranslationReplacementResource;
	'projects.translationsReplacementsMatches.list': CrowdinTranslationReplacementMatchCollectionResource;
	'projects.translationsReplacementsReverts.create': CrowdinTranslationReplacementRevertResource;
	'projects.translationsReplacementsReverts.get': CrowdinTranslationReplacementRevertResource;
	'projects.translationsReplacementsReverts.list': CrowdinTranslationReplacementRevertCollectionResource;
	'projects.translationsReplacementsRevertsSummary.get': CrowdinTranslationReplacementRevertSummaryResource;
	'projects.translationsReplacementsSummary.get': CrowdinTranslationReplacementSummaryResource;
	'projects.update': CrowdinCrowdinFileBasedProjectResource;
	'projects.votes.create': CrowdinTranslationVoteResource;
	'projects.votes.delete': {
		/** Crowdin accepted the call; it answered with no body. */
		success: true;
	};
	'projects.votes.get': CrowdinTranslationVoteResource;
	'projects.votes.list': CrowdinTranslationVoteCollectionResource;
	'projects.webhooks.create': CrowdinCrowdinWebhookResource;
	'projects.webhooks.delete': {
		/** Crowdin accepted the call; it answered with no body. */
		success: true;
	};
	'projects.webhooks.get': CrowdinCrowdinWebhookResource;
	'projects.webhooks.list': CrowdinCrowdinWebhookCollectionResource;
	'projects.webhooks.update': CrowdinCrowdinWebhookResource;
	'projects.webhooksDeliveries.get': CrowdinWebhookDeliveryDetailsResource;
	'projects.webhooksDeliveries.list': CrowdinWebhookDeliveryCollectionResource;
	'projects.webhooksDeliveries.listAll': CrowdinWebhookDeliveryCollectionResource;
	'projects.webhooksDeliveries.resend': CrowdinWebhookDeliveryResource;
	'projects.webhooksTests.create': CrowdinWebhookTestResource;
	'storages.create': CrowdinStorageResource;
	'storages.delete': {
		/** Crowdin accepted the call; it answered with no body. */
		success: true;
	};
	'storages.get': CrowdinStorageResource;
	'storages.list': CrowdinStorageCollectionResource;
	'strings.list': CrowdinCrowdinStringSearchCollectionResource;
	'styleGuides.create': CrowdinCrowdinStyleGuideResource;
	'styleGuides.delete': {
		/** Crowdin accepted the call; it answered with no body. */
		success: true;
	};
	'styleGuides.get': CrowdinCrowdinStyleGuideResource;
	'styleGuides.list': CrowdinCrowdinStyleGuideCollectionResource;
	'styleGuides.update': CrowdinCrowdinStyleGuideResource;
	'tms.concordance.create': CrowdinTmConcordanceResultCollectionResource;
	'tms.create': CrowdinCrowdinTmResource;
	'tms.delete': {
		/** Crowdin accepted the call; it answered with no body. */
		success: true;
	};
	'tms.exports.create': CrowdinTmExportResource;
	'tms.exports.get': CrowdinTmExportResource;
	'tms.exportsDownload.get': CrowdinDownloadLinkResource;
	'tms.get': CrowdinCrowdinTmResource;
	'tms.imports.create': CrowdinTmImportResource;
	'tms.imports.get': CrowdinTmImportResource;
	'tms.list': CrowdinCrowdinTmCollectionResource;
	'tms.segments.create': CrowdinTmSegmentResource;
	'tms.segments.delete': {
		/** Crowdin accepted the call; it answered with no body. */
		success: true;
	};
	'tms.segments.deleteMany': {
		/** Crowdin accepted the call; it answered with no body. */
		success: true;
	};
	'tms.segments.get': CrowdinTmSegmentResource;
	'tms.segments.list': CrowdinTmSegmentCollectionResource;
	'tms.segments.update':
		| CrowdinTmSegmentResource
		| {
				/** Crowdin accepted the call; it answered with no body. */ success: true;
		  };
	'tms.segments.updateMany': CrowdinTmSegmentUpdatedCollectionResource;
	'tms.update': CrowdinCrowdinTmResource;
	'translations.list': CrowdinCrowdinTranslationSearchCollectionResource;
	'user.list': CrowdinCrowdinAuthenticateUserResource;
	'user.tasks.list': CrowdinCrowdinUserTaskCollectionResource;
	'user.tasks.update': CrowdinCrowdinUserFileBasedTaskResource;
	'user.update': CrowdinCrowdinAuthenticateUserResource;
	'users.aiFileTranslations.create': CrowdinAiFileTranslationsJobResource;
	'users.aiFileTranslations.delete': {
		/** Crowdin accepted the call; it answered with no body. */
		success: true;
	};
	'users.aiFileTranslations.get': CrowdinAiFileTranslationsJobResource;
	'users.aiFileTranslationsDownload.get': CrowdinDownloadLinkResource;
	'users.aiFileTranslationsTranslations.get': CrowdinDownloadLinkResource;
	'users.aiPrompts.create': CrowdinCrowdinAiPromptResource;
	'users.aiPrompts.delete': {
		/** Crowdin accepted the call; it answered with no body. */
		success: true;
	};
	'users.aiPrompts.get': CrowdinCrowdinAiPromptResource;
	'users.aiPrompts.list': CrowdinCrowdinAiPromptCollectionResource;
	'users.aiPrompts.update': CrowdinCrowdinAiPromptResource;
	'users.aiPromptsClones.create': CrowdinCrowdinAiPromptResource;
	'users.aiPromptsCompletions.create': CrowdinAiPromptCompletionResource;
	'users.aiPromptsCompletions.delete': {
		/** Crowdin accepted the call; it answered with no body. */
		success: true;
	};
	'users.aiPromptsCompletions.get': CrowdinAiPromptCompletionResource;
	'users.aiPromptsCompletionsDownload.get': CrowdinDownloadLinkResource;
	'users.aiPromptsFineTuningDatasets.create': CrowdinAiFineTuningDatasetResource;
	'users.aiPromptsFineTuningDatasets.get': CrowdinAiFineTuningDatasetResource;
	'users.aiPromptsFineTuningDatasetsDownload.get': CrowdinDownloadLinkResource;
	'users.aiPromptsFineTuningJobs.create': CrowdinAiFineTuningJobResource;
	'users.aiPromptsFineTuningJobs.get': CrowdinAiFineTuningJobResource;
	'users.aiPromptsFineTuningJobs.list': CrowdinAiFineTuningJobCollectionResource;
	'users.aiPromptsFineTuningJobsEvents.list': CrowdinAiFineTuningEventCollectionResource;
	'users.aiProviders.create': CrowdinCrowdinAiProviderResource;
	'users.aiProviders.delete': {
		/** Crowdin accepted the call; it answered with no body. */
		success: true;
	};
	'users.aiProviders.get': CrowdinCrowdinAiProviderResource;
	'users.aiProviders.list': CrowdinCrowdinAiProviderCollectionResource;
	'users.aiProviders.update': CrowdinCrowdinAiProviderResource;
	'users.aiProvidersGateway.create': Record<string, CrowdinJsonValue>;
	'users.aiProvidersGateway.delete': Record<string, CrowdinJsonValue>;
	'users.aiProvidersGateway.get': Record<string, CrowdinJsonValue>;
	'users.aiProvidersGateway.replace': Record<string, CrowdinJsonValue>;
	'users.aiProvidersGateway.update': Record<string, CrowdinJsonValue>;
	'users.aiProvidersModels.list': CrowdinAiProviderModelCollectionResource;
	'users.aiProvidersModels.listByProvider': CrowdinAiProviderModelCollectionResource;
	'users.aiProvidersSupportedModels.list': CrowdinAiSupportedModelCollectionResource;
	'users.aiReports.create': CrowdinAiReportResource;
	'users.aiReports.get': CrowdinAiReportResource;
	'users.aiReportsDownload.get': CrowdinDownloadLinkResource;
	'users.aiRequestLogs.list': CrowdinAiRequestLogCollectionResource;
	'users.aiRequestLogsExports.create': CrowdinAiRequestLogExportResource;
	'users.aiRequestLogsExports.get': CrowdinAiRequestLogExportResource;
	'users.aiRequestLogsExportsDownload.get': CrowdinDownloadLinkResource;
	'users.aiSettings.get': CrowdinCrowdinAiSettingsResource;
	'users.aiSettings.update': CrowdinCrowdinAiSettingsResource;
	'users.aiSettingsSnippets.create': CrowdinAiCustomPlaceholderResource;
	'users.aiSettingsSnippets.delete': {
		/** Crowdin accepted the call; it answered with no body. */
		success: true;
	};
	'users.aiSettingsSnippets.get': CrowdinAiCustomPlaceholderResource;
	'users.aiSettingsSnippets.list': CrowdinAiCustomPlaceholderCollectionResource;
	'users.aiSettingsSnippets.update': CrowdinAiCustomPlaceholderResource;
	'users.aiTranslate.create': CrowdinAiTranslateResource;
	'users.aiUsageMembers.get': CrowdinAiUsageMemberResource;
	'users.aiUsageMembers.list': CrowdinAiUsageMemberCollectionResource;
	'users.reportsArchives.delete': {
		/** Crowdin accepted the call; it answered with no body. */
		success: true;
	};
	'users.reportsArchives.get': CrowdinReportArchiveResource;
	'users.reportsArchives.list': CrowdinReportArchiveCollectionResource;
	'users.reportsArchivesExports.create': CrowdinReportResource;
	'users.reportsArchivesExports.get': CrowdinReportResource;
	'users.reportsArchivesExportsDownload.get': CrowdinDownloadLinkResource;
	'users.reportsSettingsTemplates.create': CrowdinUserReportSettingsTemplateResource;
	'users.reportsSettingsTemplates.delete': {
		/** Crowdin accepted the call; it answered with no body. */
		success: true;
	};
	'users.reportsSettingsTemplates.get': CrowdinUserReportSettingsTemplateResource;
	'users.reportsSettingsTemplates.list': CrowdinUserReportSettingsTemplateCollectionResource;
	'users.reportsSettingsTemplates.update': CrowdinUserReportSettingsTemplateResource;
	'users.securityLogs.get': CrowdinSecurityLogResource;
	'users.securityLogs.list': CrowdinSecurityLogCollectionResource;
	'users.tasks.list': CrowdinCrowdinTaskCollectionResource;
	'webhooks.create': CrowdinCrowdinOrganizationWebhookResource;
	'webhooks.delete': {
		/** Crowdin accepted the call; it answered with no body. */
		success: true;
	};
	'webhooks.deliveries.get': CrowdinWebhookDeliveryDetailsResource;
	'webhooks.deliveries.list': CrowdinWebhookDeliveryCollectionResource;
	'webhooks.deliveries.listAll': CrowdinWebhookDeliveryCollectionResource;
	'webhooks.deliveries.resend': CrowdinWebhookDeliveryResource;
	'webhooks.get': CrowdinCrowdinOrganizationWebhookResource;
	'webhooks.list': CrowdinCrowdinOrganizationWebhookCollectionResource;
	'webhooks.tests.create': CrowdinWebhookTestResource;
	'webhooks.update': CrowdinCrowdinOrganizationWebhookResource;
};
