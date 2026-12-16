// Generated from SimpleLocalize's OpenAPI spec (https://api.simplelocalize.io/openapi/docs,
// fetched 2026-12-08); simplelocalize-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

import type { FileInput } from 'corsair/http';

export type SimpleLocalizeJsonValue =
	| null
	| boolean
	| number
	| string
	| SimpleLocalizeJsonValue[]
	| { [key: string]: SimpleLocalizeJsonValue | undefined };

export const SIMPLELOCALIZE_OPERATION_IDS = [
	'activity.list',
	'activity.listChanges',
	'autoTranslation.startJobs',
	'autoTranslation.translateText',
	'autoTranslation.translateTextWithProvider',
	'comments.create',
	'comments.list',
	'contributors.invite',
	'contributors.list',
	'contributors.remove',
	'customers.create',
	'customers.delete',
	'customers.get',
	'customers.list',
	'customers.update',
	'environments.create',
	'environments.getStatus',
	'environments.list',
	'environments.publish',
	'files.export',
	'files.import',
	'files.listFormats',
	'glossary.delete',
	'glossary.list',
	'glossary.upsert',
	'hosting.updateCustomStorage',
	'jobs.get',
	'jobs.list',
	'languages.create',
	'languages.delete',
	'languages.get',
	'languages.list',
	'languages.update',
	'project.get',
	'project.getAccess',
	'project.getSettings',
	'project.getSetup',
	'project.updateSettings',
	'projects.create',
	'projects.list',
	'qa.countIssues',
	'qa.listTranslationsWithIssues',
	'qa.runChecks',
	'reports.getMembersActivity',
	'screenshots.create',
	'suggestions.create',
	'suggestions.list',
	'tags.create',
	'tags.delete',
	'tags.list',
	'tags.update',
	'translationKeys.create',
	'translationKeys.createMany',
	'translationKeys.delete',
	'translationKeys.deleteById',
	'translationKeys.deleteMany',
	'translationKeys.get',
	'translationKeys.list',
	'translationKeys.listAll',
	'translationKeys.update',
	'translationKeys.updateById',
	'translationKeys.updateDescription',
	'translationKeys.uploadScreenshot',
	'translationKeys.uploadScreenshotFile',
	'translations.list',
	'translations.update',
	'translations.updateMany',
] as const;

export type SimpleLocalizeOperationId =
	(typeof SIMPLELOCALIZE_OPERATION_IDS)[number];

export type SimpleLocalizeAiSettingsRequestInput = {
	aiEnabled?: boolean;
};

export type SimpleLocalizeAnthropicSettingsInput = {
	apiKey?: string;
	model?: string;
};

export type SimpleLocalizeAssignedCustomerInput = {
	/** Customer key */
	key: string;
	/** Access level for the customer */
	access: 'ALLOW' | 'DENY';
};

export type SimpleLocalizeAssignedLanguageInput = {
	/** Language key, e.g. 'en', 'fr', 'de' */
	key: string;
	/** Access level for the language */
	access: 'ALLOW' | 'DENY';
};

export type SimpleLocalizeAssignedTagInput = {
	/** Tag name */
	name: string;
	/** Access level for the tag */
	access: 'ALLOW' | 'DENY';
};

export type SimpleLocalizeCheckSettingsUpdateRequestInput = {
	checksEnabled?: boolean;
	ignoredCheckTypes?: Array<SimpleLocalizeIgnoredCheckTypeUpdateInput>;
};

export type SimpleLocalizeCreateTranslationKeyRequestV2Input = {
	key: string;
	namespace?: string;
	description?: string;
	codeDescription?: string;
	charactersLimit?: number;
	lock?: boolean;
	deprecated?: boolean;
	tags?: Array<string>;
	attributes?: Record<string, SimpleLocalizeJsonValue>;
};

export type SimpleLocalizeCustomAiSettingsInput = {
	apiKey?: string;
	baseUrl?: string;
	endpoint?: string;
	model?: string;
	systemPrompt?: string;
};

export type SimpleLocalizeDeeplSettingsInput = {
	context?: string;
};

export type SimpleLocalizeDeleteTranslationKeyRequestV2Input = {
	key: string;
	namespace?: string;
};

export type SimpleLocalizeGeminiSettingsInput = {
	apiKey?: string;
	model?: string;
};

export type SimpleLocalizeIgnoredCheckTypeUpdateInput = {
	type?:
		| 'CAPITALIZATION'
		| 'PUNCTUATION'
		| 'WHITESPACE'
		| 'LENGTH'
		| 'LINEBREAK'
		| 'VARIABLE'
		| 'HTML'
		| 'UNICODE'
		| 'REPETITION'
		| 'LINK'
		| 'EMAIL'
		| 'ICU_MESSAGE_FORMAT'
		| 'MEANING'
		| 'GLOSSARY'
		| 'JSON';
	ignored?: boolean;
};

export type SimpleLocalizeKeyNamespaceInput = {
	key: string;
	namespace?: string;
};

export type SimpleLocalizeOpenAiSettingsInput = {
	apiKey?: string;
	model?: string;
	systemPrompt?: string;
};

export type SimpleLocalizeOpenRouterSettingsInput = {
	apiKey?: string;
	model?: string;
	systemPrompt?: string;
};

export type SimpleLocalizePermissionInput = {
	/** Permission key, e.g. 'AUTO_TRANSLATE' */
	key:
		| 'AUTO_TRANSLATE'
		| 'CHANGE_TRANSLATIONS'
		| 'REVIEW_TRANSLATIONS'
		| 'PUBLISH_TRANSLATIONS'
		| 'PUBLISH_TO_OTHER_ENVIRONMENTS'
		| 'MANAGE_TRANSLATION_KEYS'
		| 'MANAGE_LANGUAGES'
		| 'IMPORT_FILES'
		| 'EXPORT_FILES'
		| 'VIEW_ACTIVITY'
		| 'VIEW_REPORTS'
		| 'ACCESS_COMMENTS'
		| 'CHANGE_CUSTOMER_TRANSLATIONS'
		| 'REVIEW_CUSTOMER_TRANSLATIONS'
		| 'CHANGE_DESCRIPTION';
	/** Access level for the permission */
	access: 'ALLOW' | 'DENY';
};

export type SimpleLocalizeProjectAutoTranslationSettingsUpdateRequestInput = {
	exclusionCharacters?: string;
	excludedWords?: string;
	deeplApiKey?: string;
	googleTranslateApiKey?: string;
	aiContext?: string;
	applyMemoryMatches?: boolean;
	allowLargeAutoTranslate?: boolean;
	openAiSettings?: SimpleLocalizeOpenAiSettingsInput;
	deeplSettings?: SimpleLocalizeDeeplSettingsInput;
	openRouterSettings?: SimpleLocalizeOpenRouterSettingsInput;
	customAiSettings?: SimpleLocalizeCustomAiSettingsInput;
	anthropicSettings?: SimpleLocalizeAnthropicSettingsInput;
	geminiSettings?: SimpleLocalizeGeminiSettingsInput;
};

export type SimpleLocalizeProjectTranslationHostingSettingsUpdateRequestInput =
	{
		cdnMissingTranslations?: 'USE_EMPTY_STRING' | 'EXCLUDE';
		cdnFallbackTranslations?: 'DEFAULT_LANGUAGE' | 'NONE';
		cdnWriteNested?: boolean;
		environmentsOrder?: Array<string>;
		cdnEnabled?: boolean;
		cdnPublicationLabels?: boolean;
		cdnPublishLanguagesList?: boolean;
		cdnPublishCustomersList?: boolean;
		cdnPublishTranslationsIndex?: boolean;
		cdnPublishTranslationsPerLanguage?: boolean;
		cdnPublishTranslationsPerCustomer?: boolean;
		cdnPublishTranslationsPerTag?: boolean;
	};

export type SimpleLocalizeSuggestionLanguageAccessInput = {
	key?: string;
	level?: 'OPEN' | 'CLOSE' | 'HIDE';
};

export type SimpleLocalizeSuggestionsSettingsUpdateRequestInput = {
	enabled?: boolean;
	anonymousEnabled?: boolean;
	name?: string;
	website?: string;
	welcomeMessage?: string;
	languageAccess?: Array<SimpleLocalizeSuggestionLanguageAccessInput>;
};

export type SimpleLocalizeTargetInput = {
	/** Target language key, must exist in the project */
	targetLanguage: string;
	/** Term translated into the target language */
	targetText?: string;
	/** Alternative forms of the translated term (plural, grammatical cases) accepted by quality checks. Omitted: keeps the current forms, empty list clears them */
	forms?: Array<string>;
};

export type SimpleLocalizeTasksSettingsInput = {
	tasksEnabled?: boolean;
};

export type SimpleLocalizeUpdateTranslationRequestV2Input = {
	key: string;
	language: string;
	text: string;
	customerId?: string;
	namespace?: string;
	reviewStatus?: 'REVIEWED' | 'NOT_REVIEWED' | '';
};

export type SimpleLocalizeUploadScreenshotKeyNamespaceInput = {
	key: string;
	namespace?: string;
};

export type SimpleLocalizeActivityEnvironmentDetails = {
	key?: string | null;
	name?: string | null;
	color?: string | null;
};

export type SimpleLocalizeActivityItemResponseV1 = {
	id?: string | null;
	type?: string | null;
	source?: string | null;
	user?: string | null;
	numberOfKeys?: number | null;
	numberOfLanguages?: number | null;
	numberOfChanges?: number | null;
	running?: boolean | null;
	environment?: SimpleLocalizeActivityEnvironmentDetails | null;
	createdAt?: string | null;
};

export type SimpleLocalizeAiSettingsRequest = {
	aiEnabled?: boolean | null;
};

export type SimpleLocalizeAnthropicSettings = {
	apiKey?: string | null;
	model?: string | null;
};

export type SimpleLocalizeApiAutoTranslateTextResponseV2 = {
	/** Translated text */
	translatedText?: string | null;
	/** Provider that translated the text, TRANSLATION_MEMORY when it was found in the translation memory */
	provider?: string | null;
	/** True when the translation was returned from the cache, it doesn't use the auto-translation quota and isn't sent to the provider */
	cached?: boolean | null;
};

export type SimpleLocalizeApiCustomerDetailsV2 = {
	key?: string | null;
};

export type SimpleLocalizeApiEnvironmentDetailsV2 = {
	name?: string | null;
	key?: string | null;
	color?: string | null;
};

export type SimpleLocalizeApiEnvironmentStatusResource = {
	link?: string | null;
	customer?: string | null;
	language?: string | null;
	namespace?: string | null;
	size?: number | null;
};

export type SimpleLocalizeApiEnvironmentStatusResponse = {
	numberOfKeys?: number | null;
	numberOfLanguages?: number | null;
	numberOfNonEmptyTranslations?: number | null;
	createdAt?: string | null;
	labels?: Array<string> | null;
	resources?: Array<SimpleLocalizeApiEnvironmentStatusResource> | null;
};

export type SimpleLocalizeApiHostingResourceV2 = {
	path?: string | null;
	namespace?: string | null;
	language?: string | null;
	customerId?: string | null;
	key?: string | null;
};

export type SimpleLocalizeApiLanguageDetailsV2 = {
	key?: string | null;
	name?: string | null;
	isDefault?: boolean | null;
	translationProvider?: string | null;
	providerLanguage?: string | null;
};

export type SimpleLocalizeApiNamespaceDetailsV2 = {
	name?: string | null;
};

export type SimpleLocalizeApiProjectAccessV2 = {
	role?: string | null;
	permissions?: Array<string> | null;
	languages?: Array<SimpleLocalizeAssignedLanguageKey> | null;
};

export type SimpleLocalizeApiProjectContributor = {
	name?: string | null;
	email?: string | null;
	status?: string | null;
	role?: string | null;
	permissions?: Array<SimpleLocalizePermission> | null;
	assignedLanguages?: Array<SimpleLocalizeAssignedLanguage> | null;
	defaultLanguageAccess?: string | null;
	assignedTags?: Array<SimpleLocalizeAssignedTag> | null;
	defaultTagAccess?: string | null;
	assignedCustomers?: Array<SimpleLocalizeAssignedCustomer> | null;
	defaultCustomerAccess?: string | null;
};

export type SimpleLocalizeApiProjectDetailsItemV2 = {
	name?: string | null;
	projectToken?: string | null;
	apiKey?: string | null;
	languages?: Array<SimpleLocalizeApiLanguageDetailsV2> | null;
	customers?: Array<SimpleLocalizeApiCustomerDetailsV2> | null;
	namespaces?: Array<SimpleLocalizeApiNamespaceDetailsV2> | null;
	keys?: number | null;
	unpublishedChanges?: number | null;
	translatedPercentage?: number | null;
	lastActivityAt?: string | null;
	lastEditedAt?: string | null;
	createdAt?: string | null;
	translatedKeysByLanguage?: { [key: string]: number } | null;
	features?: Array<string> | null;
};

export type SimpleLocalizeApiProjectDetailsV2 = {
	name?: string | null;
	projectToken?: string | null;
	languages?: Array<SimpleLocalizeApiLanguageDetailsV2> | null;
	customers?: Array<SimpleLocalizeApiCustomerDetailsV2> | null;
	namespaces?: Array<SimpleLocalizeApiNamespaceDetailsV2> | null;
	environments?: Array<SimpleLocalizeApiEnvironmentDetailsV2> | null;
	keys?: number | null;
	unpublishedChanges?: number | null;
	translatedPercentage?: number | null;
	lastActivityAt?: string | null;
	lastEditedAt?: string | null;
	createdAt?: string | null;
	translatedKeysByLanguage?: { [key: string]: number } | null;
	hostingResources?: Array<SimpleLocalizeApiHostingResourceV2> | null;
};

export type SimpleLocalizeApiProjectSettingsV2 = {
	name?: string | null;
	ai?: SimpleLocalizeAiSettingsRequest | null;
	autoTranslation?: SimpleLocalizeProjectAutoTranslationSettingsResponse | null;
	translationHosting?: SimpleLocalizeProjectHostingSettingsResponse | null;
	qaChecks?: SimpleLocalizeCheckSettingsResponse | null;
	suggestions?: SimpleLocalizeProjectSuggestionsResponse | null;
	tasks?: SimpleLocalizeTasksSettings | null;
};

export type SimpleLocalizeApiSingleTranslateResponse = {
	translatedText?: string | null;
};

export type SimpleLocalizeApiTranslationResponseV2 = {
	/** Translation key */
	key?: string | null;
	/** Namespace */
	namespace?: string | null;
	/** Language key */
	language?: string | null;
	/** Customer ID (Business Plan only) */
	customerId?: string | null;
	/** Translation text */
	text?: string | null;
	/** Status of the translation review */
	reviewStatus?: string | null;
	review?: SimpleLocalizeReviewDetails | null;
	/** When translation was last modified */
	lastModifiedAt?: string | null;
};

export type SimpleLocalizeAssignedCustomer = {
	/** Customer key */
	key?: string | null;
	/** Access level for the customer */
	access?: string | null;
};

export type SimpleLocalizeAssignedLanguage = {
	/** Language key, e.g. 'en', 'fr', 'de' */
	key?: string | null;
	/** Access level for the language */
	access?: string | null;
};

export type SimpleLocalizeAssignedLanguageKey = {
	key?: string | null;
	access?: string | null;
};

export type SimpleLocalizeAssignedTag = {
	/** Tag name */
	name?: string | null;
	/** Access level for the tag */
	access?: string | null;
};

export type SimpleLocalizeCdnEnvironmentApiDetails = {
	key?: string | null;
	name?: string | null;
	color?: string | null;
	type?: string | null;
};

export type SimpleLocalizeCheckSettingsResponse = {
	checksEnabled?: boolean | null;
	ignoredCheckTypes?: Array<SimpleLocalizeIgnoredCheckType> | null;
};

export type SimpleLocalizeCommentAuthor = {
	id?: string | null;
	name?: string | null;
	email?: string | null;
	role?: string | null;
	profileImageUrl?: string | null;
	isAnonymous?: boolean | null;
	acceptedSuggestions?: number | null;
};

export type SimpleLocalizeCommentResponse = {
	id?: string | null;
	content?: string | null;
	votes?: number | null;
	userVote?: number | null;
	suggestedTranslation?: string | null;
	suggestedTranslationApprovedAt?: string | null;
	author?: SimpleLocalizeCommentAuthor | null;
	createdAt?: string | null;
	deletedAt?: string | null;
	canDelete?: boolean | null;
	canModify?: boolean | null;
	canIgnore?: boolean | null;
	modifiedAt?: string | null;
	ignoredAt?: string | null;
	link?: string | null;
	namespace?: string | null;
	translationKey?: string | null;
	languageKey?: string | null;
	sourceText?: string | null;
};

export type SimpleLocalizeContentChangeRequest = {
	action?: string | null;
	key?: string | null;
	namespace?: string | null;
	oldNamespace?: string | null;
	oldKey?: string | null;
	newNamespace?: string | null;
	newKey?: string | null;
	word?: string | null;
	oldWord?: string | null;
	language?: string | null;
	overrideKey?: string | null;
	reviewStatus?: string | null;
	deprecatedAt?: string | null;
	occurred?: string | null;
	autoTranslatedBy?: string | null;
};

export type SimpleLocalizeCreateTranslationKeyBulkResponseV2 = {
	failures?: Array<SimpleLocalizeFailure> | null;
};

export type SimpleLocalizeCustomAiSettings = {
	apiKey?: string | null;
	baseUrl?: string | null;
	endpoint?: string | null;
	model?: string | null;
	systemPrompt?: string | null;
};

export type SimpleLocalizeCustomerDetailsResponseV1 = {
	key?: string | null;
	displayName?: string | null;
	description?: string | null;
};

export type SimpleLocalizeCustomerOverride = {
	key?: string | null;
	description?: string | null;
	displayName?: string | null;
};

export type SimpleLocalizeDeeplSettings = {
	context?: string | null;
};

export type SimpleLocalizeDeleteTranslationKeyBulkResponseV2 = {
	failures?: Array<SimpleLocalizeFailure> | null;
};

export type SimpleLocalizeDownloadableFile = {
	url?: string | null;
	namespace?: string | null;
	language?: string | null;
};

export type SimpleLocalizeFailure = {
	entry?: SimpleLocalizeUpdateTranslationRequestV2 | null;
	message?: string | null;
};

export type SimpleLocalizeFileFormatItem = {
	value?: string | null;
	multiLanguageSupport?: boolean | null;
	deprecated?: boolean | null;
	beta?: boolean | null;
};

export type SimpleLocalizeFileFormatsResponse = {
	fileFormats?: Array<SimpleLocalizeFileFormatItem> | null;
};

export type SimpleLocalizeGeminiSettings = {
	apiKey?: string | null;
	model?: string | null;
};

export type SimpleLocalizeGetExportTranslationsV4 = {
	files?: Array<SimpleLocalizeDownloadableFile> | null;
};

export type SimpleLocalizeGlossaryResponseV1 = {
	/** Term in the source language */
	sourceText?: string | null;
	/** Source language key */
	sourceLanguage?: string | null;
	/** Quality checks match the term and its translations exactly as written, including capitalization */
	caseSensitive?: boolean | null;
	/** Translations of the term, one per target language */
	targets?: Array<SimpleLocalizeTarget> | null;
};

export type SimpleLocalizeIgnoredCheckType = {
	type?: string | null;
	ignored?: boolean | null;
};

export type SimpleLocalizeImportFileResponseV2 = {
	numberOfKeysFound?: number | null;
	numberOfUniqueKeysFound?: number | null;
	foundLanguages?: Array<SimpleLocalizeLanguage> | null;
};

export type SimpleLocalizeIntegration = {
	projectToken?: string | null;
	projectName?: string | null;
	defaultLanguage?: string | null;
	languages?: Array<string> | null;
	namespaces?: Array<string> | null;
	cdnUrls?: { [key: string]: string } | null;
	publishedEnvironments?: Array<string> | null;
};

export type SimpleLocalizeJobItem = {
	jobId?: string | null;
	progress?: number | null;
	state?: string | null;
	type?: string | null;
	message?: string | null;
	started?: string | null;
	metadata?: { [key: string]: string } | null;
};

export type SimpleLocalizeJobItemV2 = {
	jobId?: string | null;
	progress?: number | null;
	status?: string | null;
	type?: string | null;
	source?: string | null;
	message?: string | null;
	createdAt?: string | null;
	metadata?: { [key: string]: string } | null;
	errorDetails?: string | null;
};

export type SimpleLocalizeLanguage = {
	key?: string | null;
	name?: string | null;
	isDefault?: boolean | null;
	order?: number | null;
	flag?: string | null;
	access?: string | null;
	translationProvider?: string | null;
	providerLanguage?: string | null;
	sourceLanguage?: string | null;
	deeplFormality?: string | null;
	isLocked?: boolean | null;
	attributes?: Record<string, SimpleLocalizeJsonValue> | null;
	context?: string | null;
	fallbackLanguage?: string | null;
};

export type SimpleLocalizeLanguageDetailsResponseV1 = {
	key?: string | null;
	name?: string | null;
};

export type SimpleLocalizeListTagResponseV1 = {
	name?: string | null;
	color?: string | null;
	usageCount?: number | null;
};

export type SimpleLocalizeMemberSummary = {
	name?: string | null;
	email?: string | null;
	changes?: number | null;
	reviews?: number | null;
	translatedWords?: number | null;
	reviewedWords?: number | null;
	hours?: number | null;
};

export type SimpleLocalizeOpenAiSettings = {
	apiKey?: string | null;
	model?: string | null;
	systemPrompt?: string | null;
};

export type SimpleLocalizeOpenRouterSettings = {
	apiKey?: string | null;
	model?: string | null;
	systemPrompt?: string | null;
};

export type SimpleLocalizePageDetails = {
	totalElements?: number | null;
	totalPages?: number | null;
	currentPage?: number | null;
	hasNext?: boolean | null;
	first?: boolean | null;
	last?: boolean | null;
};

export type SimpleLocalizePagedTranslationKeysV2RestResponse = {
	/** Message */
	msg?: string | null;
	/** Status code */
	status?: number | null;
	/** Response data */
	data?: Array<SimpleLocalizeTranslationKeyResponseV2> | null;
	/** Page details */
	pageDetails?: SimpleLocalizePageDetails | null;
};

export type SimpleLocalizePermission = {
	/** Permission key, e.g. 'AUTO_TRANSLATE' */
	key?: string | null;
	/** Access level for the permission */
	access?: string | null;
};

export type SimpleLocalizeProjectAutoTranslationSettingsResponse = {
	exclusionDialect?: string | null;
	exclusionCharacters?: string | null;
	excludedWords?: string | null;
	deeplApiKey?: string | null;
	googleTranslateApiKey?: string | null;
	aiContext?: string | null;
	applyMemoryMatches?: boolean | null;
	allowLargeAutoTranslate?: boolean | null;
	openAiSettings?: SimpleLocalizeOpenAiSettings | null;
	deeplSettings?: SimpleLocalizeDeeplSettings | null;
	customAiSettings?: SimpleLocalizeCustomAiSettings | null;
	openRouterSettings?: SimpleLocalizeOpenRouterSettings | null;
	anthropicSettings?: SimpleLocalizeAnthropicSettings | null;
	geminiSettings?: SimpleLocalizeGeminiSettings | null;
};

export type SimpleLocalizeProjectHostingSettingsResponse = {
	cdnMissingTranslations?: string | null;
	cdnFallbackTranslations?: string | null;
	cdnWriteNested?: boolean | null;
	cdnEnabled?: boolean | null;
	cdnPublicationLabels?: boolean | null;
	cdnPublishLanguagesList?: boolean | null;
	cdnPublishCustomersList?: boolean | null;
	cdnPublishTranslationsIndex?: boolean | null;
	cdnPublishTranslationsPerLanguage?: boolean | null;
	cdnPublishTranslationsPerCustomer?: boolean | null;
	cdnPublishTranslationsPerTag?: boolean | null;
};

export type SimpleLocalizeProjectReadDetails = {
	name?: string | null;
	languages?: Array<SimpleLocalizeLanguage> | null;
	customers?: Array<SimpleLocalizeCustomerOverride> | null;
	projectToken?: string | null;
	apiKey?: string | null;
	keys?: number | null;
	unpublishedChanges?: number | null;
	translatedPercentage?: number | null;
	translatedKeysByLanguage?: { [key: string]: number } | null;
};

export type SimpleLocalizeProjectSetupStatus = {
	steps?: Array<SimpleLocalizeStep> | null;
	completed?: number | null;
	total?: number | null;
	integration?: SimpleLocalizeIntegration | null;
};

export type SimpleLocalizeProjectSuggestionsResponse = {
	enabled?: boolean | null;
	anonymousEnabled?: boolean | null;
	name?: string | null;
	website?: string | null;
	welcomeMessage?: string | null;
	logoUrl?: string | null;
	languageAccess?: Array<SimpleLocalizeSuggestionLanguageAccess> | null;
};

export type SimpleLocalizeQaIssue = {
	key?: string | null;
	namespace?: string | null;
	language?: string | null;
	text?: string | null;
	type?: string | null;
	severity?: string | null;
	issues?: number | null;
};

export type SimpleLocalizeQaIssueGroup = {
	languageKey?: string | null;
	type?: string | null;
	severity?: string | null;
	issues?: number | null;
};

export type SimpleLocalizeQaIssuesReport = {
	groups?: Array<SimpleLocalizeQaIssueGroup> | null;
};

export type SimpleLocalizeReviewDetails = {
	/** Email of the user who set reviewStatus to REVIEWED */
	by?: string | null;
	/** When reviewStatus was set to REVIEWED */
	at?: string | null;
};

export type SimpleLocalizeStep = {
	step?: string | null;
	done?: boolean | null;
};

export type SimpleLocalizeSuggestionLanguageAccess = {
	key?: string | null;
	level?: string | null;
};

export type SimpleLocalizeTag = {
	name?: string | null;
	color?: string | null;
};

export type SimpleLocalizeTarget = {
	/** Target language key, must exist in the project */
	targetLanguage?: string | null;
	/** Term translated into the target language */
	targetText?: string | null;
	/** Alternative forms of the translated term (plural, grammatical cases) accepted by quality checks. Omitted: keeps the current forms, empty list clears them */
	forms?: Array<string> | null;
};

export type SimpleLocalizeTasksSettings = {
	tasksEnabled?: boolean | null;
};

export type SimpleLocalizeTranslationKeyAllResponseV2 = {
	id?: string | null;
	key?: string | null;
	namespace?: string | null;
};

export type SimpleLocalizeTranslationKeyDetailsResponseV2 = {
	key?: string | null;
	namespace?: string | null;
	description?: string | null;
	codeDescription?: string | null;
	createdAt?: string | null;
	createdSource?: string | null;
	lastSeenAt?: string | null;
	lastSeenSource?: string | null;
	charactersLimit?: number | null;
	tags?: Array<SimpleLocalizeTag> | null;
	deprecated?: boolean | null;
	attributes?: Record<string, SimpleLocalizeJsonValue> | null;
	codeReferences?: Array<string> | null;
	codeReferencesCount?: number | null;
	screenshotUrl?: string | null;
};

export type SimpleLocalizeTranslationKeyResponseV2 = {
	key?: string | null;
	namespace?: string | null;
	description?: string | null;
	codeDescription?: string | null;
	createdAt?: string | null;
	createdSource?: string | null;
	lastSeenAt?: string | null;
	lastSeenSource?: string | null;
	charactersLimit?: number | null;
	deprecated?: boolean | null;
	attributes?: Record<string, SimpleLocalizeJsonValue> | null;
	codeReferences?: Array<string> | null;
	codeReferencesCount?: number | null;
};

export type SimpleLocalizeUpdateTranslationBulkResponseV2 = {
	failures?: Array<SimpleLocalizeFailure> | null;
};

export type SimpleLocalizeUpdateTranslationRequestV2 = {
	key?: string | null;
	language?: string | null;
	text?: string | null;
	customerId?: string | null;
	namespace?: string | null;
	reviewStatus?: string | null;
};

export type SimpleLocalizeOperationInputs = {
	'activity.list': {
		page?: number;
		size?: number;
	};
	'activity.listChanges': {
		activityId: string;
	};
	'autoTranslation.startJobs': {
		/** Project language keys to translate into (the target languages); every language is translated when omitted. Each language uses its own auto-translation settings, from its last auto-translation job. */
		languageKeys?: Array<string>;
		/** Options for auto-translation */
		options?: Array<
			| 'FORCE_REPLACE'
			| 'AUTO_PUBLISH'
			| 'EXCLUDE_VARIABLES'
			| 'USE_TRANSLATION_KEYS'
			| 'REPLACE_OUTDATED'
		>;
	};
	'autoTranslation.translateText': {
		/** Text to translate */
		text: string;
		/** Project language key to translate the text into. The translation provider is taken from the auto-translation settings of this language. */
		targetLanguage: string;
		/** Project language key of the text. The project default language is used when not provided. */
		sourceLanguage?: string;
		/** Context used by AI providers for a better translation, e.g. where the text is displayed. */
		context?: string;
	};
	'autoTranslation.translateTextWithProvider': {
		/** Provider target language key */
		targetLanguage: string;
		/** Project target language key (optional). It's required to load additional information about the target language (e.g. DeepL glossary). */
		targetProjectLanguage?: string;
		/** DeepL formality */
		deeplFormality?: 'default' | 'more' | 'less';
		/** Description that will be used as a context for translation. It's useful for better translation quality. */
		description?: string;
		/** Provider for auto-translation */
		translationProvider:
			| 'GOOGLE_TRANSLATE'
			| 'DEEPL'
			| 'OPEN_AI'
			| 'OPEN_ROUTER'
			| 'CUSTOM_AI'
			| 'ANTHROPIC'
			| 'GEMINI';
		/** Source text to translate */
		sourceText: string;
		/** Project source language key (optional). It's required to load additional information about the source language (e.g. DeepL glossary). */
		sourceProjectLanguage?: string;
		/** Provider source language key (optional). If not provided, the source language will be detected automatically. */
		sourceLanguage?: string;
	};
	'comments.create': {
		/** Namespace of the translation key */
		namespace?: string;
		/** Translation key */
		key: string;
		/** Language key the comment is for */
		language: string;
		/** Comment content */
		content: string;
	};
	'comments.list': {
		namespace?: string;
		key: string;
		language: string;
		page?: number;
		size?: number;
	};
	'contributors.invite': {
		projectToken: string;
		/** Email of the contributor. Must be a valid email address. */
		email: string;
		/** Role of the contributor. Only 'TRANSLATOR' role allows to define assigned languages, tags, and customers. 'DEVELOPER' has the same access as 'ADMIN', except for the project Settings tab and managing project members. */
		role: 'TRANSLATOR' | 'ADMIN' | 'DEVELOPER';
		/** Assigned languages with access levels. Only applicable if role is 'TRANSLATOR'. */
		assignedLanguages?: Array<SimpleLocalizeAssignedLanguageInput>;
		/** Default access level for languages. Only applicable if role is 'TRANSLATOR'. */
		defaultLanguageAccess?: 'ALLOW' | 'DENY';
		/** Assigned tags with access levels. Only applicable if role is 'TRANSLATOR'. */
		assignedTags?: Array<SimpleLocalizeAssignedTagInput>;
		/** Default access level for tags. Only applicable if role is 'TRANSLATOR'. */
		defaultTagAccess?: 'ALLOW' | 'DENY';
		/** Assigned customers with access levels. Only applicable if role is 'TRANSLATOR'. */
		assignedCustomers?: Array<SimpleLocalizeAssignedCustomerInput>;
		/** Default access level for customers. Only applicable if role is 'TRANSLATOR'. */
		defaultCustomerAccess?: 'ALLOW' | 'DENY';
		/** List of permissions for the contributor. If not provided, default permissions will be assigned based on the role. */
		permissions?: Array<SimpleLocalizePermissionInput>;
	};
	'contributors.list': {
		projectToken: string;
	};
	'contributors.remove': {
		projectToken: string;
		email: string;
	};
	'customers.create': {
		key: string;
		displayName?: string;
		description?: string;
	};
	'customers.delete': {
		customerKey: string;
	};
	'customers.get': {
		customerKey: string;
	};
	'customers.list': Record<string, never>;
	'customers.update': {
		customerKey: string;
		key?: string;
		displayName?: string;
		description?: string;
	};
	'environments.create': {
		/** Unique key for the environment. Must be lowercase, contain only letters, numbers, and dashes. */
		key: string;
		/** Name of the environment. Can contain letters, numbers, spaces, underscores, and dashes. */
		name: string;
		/** Color of the environment in hex format for Web UI. Must be 6 characters long and valid hex color. */
		color: string;
	};
	'environments.getStatus': {
		environmentKey: string;
	};
	'environments.list': Record<string, never>;
	'environments.publish': {
		environmentKey: string;
		labels?: Array<string>;
		translationKeys?: Array<SimpleLocalizeKeyNamespaceInput>;
	};
	'files.export': {
		downloadFormat?:
			| 'android'
			| 'android-strings'
			| 'android-xml'
			| 'csv-translations'
			| 'tsv'
			| 'excel'
			| 'java-properties'
			| 'localizable-xcstrings'
			| 'localizable-strings'
			| 'localizable-strings-dict'
			| 'po-pot'
			| 'php-array'
			| 'string-resources'
			| 'simplelocalize-json'
			| 'single-language-json'
			| 'multi-language-json'
			| 'javascript'
			| 'module-exports'
			| 'yaml'
			| 'qt-linguist'
			| 'resx';
		downloadOptions?: Array<
			| 'SPLIT_BY_LANGUAGES'
			| 'SPLIT_BY_NAMESPACES'
			| 'INCLUDE_DESCRIPTIONS'
			| 'ONLY_NOT_TRANSLATED'
			| 'ONLY_TRANSLATED'
			| 'WRITE_NESTED'
			| 'ESCAPE_NEW_LINES'
			| 'ESCAPE_SINGLE_QUOTES'
			| 'ZIP_FILES'
			| 'SHEETS_AS_NAMESPACES'
			| 'MULTI_LANGUAGE'
			| 'LANGUAGES_NESTED'
		>;
		languageKeys?: Array<string>;
		tags?: Array<string>;
		languageOrder?: Array<string>;
		customerId?: string;
		namespace?: string;
		sort?:
			| 'DEFAULT'
			| 'NEWEST_KEYS_FIRST'
			| 'NEWEST_KEYS_LAST'
			| 'NAMESPACES'
			| 'IMPORT_ORDER';
	};
	'files.import': {
		uploadFormat:
			| 'android'
			| 'android-strings'
			| 'android-xml'
			| 'csv-translations'
			| 'tsv'
			| 'excel'
			| 'java-properties'
			| 'localizable-xcstrings'
			| 'localizable-strings'
			| 'localizable-strings-dict'
			| 'po-pot'
			| 'php-array'
			| 'string-resources'
			| 'simplelocalize-json'
			| 'single-language-json'
			| 'multi-language-json'
			| 'javascript'
			| 'module-exports'
			| 'yaml'
			| 'qt-linguist'
			| 'resx';
		importOptions?: Array<
			| 'PUBLISH_AFTER_IMPORT'
			| 'REPLACE_TRANSLATION_IF_FOUND'
			| 'TRIM_LEADING_TRAILING_SPACES'
			| 'UNESCAPE_NEW_LINES'
			| 'UNESCAPE_SINGLE_QUOTES'
			| 'SHEETS_AS_NAMESPACES'
			| 'MULTI_LANGUAGE'
			| 'LANGUAGES_NESTED'
		>;
		languageKey?: string;
		customerId?: string;
		namespace?: string;
		tags?: Array<string>;
		/** The translation file to import. */
		file: FileInput;
	};
	'files.listFormats': Record<string, never>;
	'glossary.delete': {
		sourceText: string;
	};
	'glossary.list': Record<string, never>;
	'glossary.upsert': {
		/** Term in the source language */
		sourceText: string;
		/** Source language key, must exist in the project */
		sourceLanguage: string;
		/** When true, quality checks match the term and its translations exactly as written, including capitalization. Omitted: keeps the current value for an existing term, false for a new one */
		caseSensitive?: boolean;
		/** Translations of the term, one per target language */
		targets: Array<SimpleLocalizeTargetInput>;
	};
	'hosting.updateCustomStorage': {
		/** Custom translation hosting provider. Use 'NONE' to disable custom hosting. */
		provider:
			| 'NONE'
			| 'AMAZON_S3'
			| 'AZURE_BLOB_STORAGE'
			| 'GOOGLE_CLOUD_STORAGE';
		/** AWS S3 access key */
		accessKey?: string;
		/** AWS S3 secret key */
		secretKey?: string;
		/** AWS S3 region */
		region?: string;
		/** AWS S3 bucket name */
		bucket?: string;
		/** Azure Storage account name */
		accountName?: string;
		/** Azure Storage account key */
		accountKey?: string;
		/** Azure Blob Storage container name */
		containerName?: string;
		/** Google Cloud Storage credentials JSON */
		credentialsJson?: string;
		/** Optional path prefix (folder) in the bucket/container where translation files are stored */
		pathPrefix?: string;
	};
	'jobs.get': {
		jobId: string;
	};
	'jobs.list': {
		status?: string;
	};
	'languages.create': {
		key: string;
		name?: string;
	};
	'languages.delete': {
		languageKey: string;
	};
	'languages.get': {
		languageKey: string;
	};
	'languages.list': Record<string, never>;
	'languages.update': {
		languageKey: string;
		key?: string;
		name?: string;
		isDefault?: boolean;
	};
	'project.get': Record<string, never>;
	'project.getAccess': {
		/** The project's token (projects.list, project.get), naming the project to read. */
		projectToken: string;
	};
	'project.getSettings': Record<string, never>;
	'project.getSetup': Record<string, never>;
	'project.updateSettings': {
		name?: string;
		ai?: SimpleLocalizeAiSettingsRequestInput;
		autoTranslation?: SimpleLocalizeProjectAutoTranslationSettingsUpdateRequestInput;
		translationHosting?: SimpleLocalizeProjectTranslationHostingSettingsUpdateRequestInput;
		qaChecks?: SimpleLocalizeCheckSettingsUpdateRequestInput;
		suggestions?: SimpleLocalizeSuggestionsSettingsUpdateRequestInput;
		tasks?: SimpleLocalizeTasksSettingsInput;
	};
	'projects.create': {
		name: string;
	};
	'projects.list': {
		/** Select sorting method, default is alphabetical, case insensitive */
		sort?:
			| 'alphabetical'
			| 'translation_progress'
			| 'number_of_keys'
			| 'number_of_languages'
			| 'number_of_members'
			| 'last_edited'
			| 'last_activity'
			| 'created';
	};
	'qa.countIssues': Record<string, never>;
	'qa.listTranslationsWithIssues': {
		language?: string;
		type?:
			| 'CAPITALIZATION'
			| 'PUNCTUATION'
			| 'WHITESPACE'
			| 'LENGTH'
			| 'LINEBREAK'
			| 'VARIABLE'
			| 'HTML'
			| 'UNICODE'
			| 'REPETITION'
			| 'LINK'
			| 'EMAIL'
			| 'ICU_MESSAGE_FORMAT'
			| 'MEANING'
			| 'GLOSSARY'
			| 'JSON';
		severity?: 'HINT' | 'LOW' | 'MEDIUM' | 'HIGH';
		page?: number;
		size?: number;
	};
	'qa.runChecks': Record<string, never>;
	'reports.getMembersActivity': {
		startDate?: string;
		endDate?: string;
		/** The project's token (projects.list, project.get), naming the project to read. */
		projectToken: string;
	};
	'screenshots.create': {
		base64: string;
		name: string;
		ocr?: Array<string>;
		translationKeys?: Array<SimpleLocalizeUploadScreenshotKeyNamespaceInput>;
	};
	'suggestions.create': {
		/** Namespace of the translation key */
		namespace?: string;
		/** Translation key */
		key: string;
		/** Language key the suggestion is for */
		language: string;
		/** Suggested translation text */
		suggestedTranslation: string;
		/** Comment explaining the suggestion */
		content: string;
	};
	'suggestions.list': {
		namespace?: string;
		key: string;
		language: string;
		page?: number;
		size?: number;
	};
	'tags.create': {
		/** Tag name: 2 to 16 letters, digits, spaces, _, - or . */
		name: string;
		/** Tag color: 6 hex digits without #, e.g. FF5733. */
		color?: string;
	};
	'tags.delete': {
		tagName: string;
	};
	'tags.list': Record<string, never>;
	'tags.update': {
		tagName: string;
		/** The tag's new name (required; it must differ from the current one): 2 to 16 letters, digits, spaces, _, - or . */
		name: string;
		/** Tag color: 6 hex digits without #, e.g. FF5733. */
		color?: string;
	};
	'translationKeys.create': {
		key: string;
		namespace?: string;
		description?: string;
		codeDescription?: string;
		charactersLimit?: number;
		lock?: boolean;
		deprecated?: boolean;
		tags?: Array<string>;
		attributes?: Record<string, SimpleLocalizeJsonValue>;
	};
	'translationKeys.createMany': {
		translationKeys?: Array<SimpleLocalizeCreateTranslationKeyRequestV2Input>;
	};
	'translationKeys.delete': {
		key: string;
		namespace?: string;
	};
	'translationKeys.deleteById': {
		id: string;
	};
	'translationKeys.deleteMany': {
		translationKeys: Array<SimpleLocalizeDeleteTranslationKeyRequestV2Input>;
	};
	'translationKeys.get': {
		key: string;
		namespace?: string;
	};
	'translationKeys.list': {
		key?: string;
		namespace?: string;
		sort?: 'last_seen_at' | 'modified_at' | 'created_at' | 'deprecated_at';
		page?: number;
		size?: number;
	};
	'translationKeys.listAll': {
		id?: string;
	};
	'translationKeys.update': {
		key: string;
		namespace?: string;
		bodyKey?: string;
		bodyNamespace?: string;
		description?: string;
		codeDescription?: string;
		charactersLimit?: number;
		deprecated?: boolean;
		lock?: boolean;
		tags?: Array<string>;
		attributes?: Record<string, SimpleLocalizeJsonValue>;
		codeReferences?: Array<string>;
	};
	'translationKeys.updateById': {
		id: string;
		key?: string;
		namespace?: string;
		description?: string;
		codeDescription?: string;
		charactersLimit?: number;
		deprecated?: boolean;
		lock?: boolean;
		tags?: Array<string>;
		attributes?: Record<string, SimpleLocalizeJsonValue>;
		codeReferences?: Array<string>;
	};
	'translationKeys.updateDescription': {
		key: string;
		namespace?: string;
		description?: string;
	};
	'translationKeys.uploadScreenshot': {
		key: string;
		namespace?: string;
		base64: string;
	};
	'translationKeys.uploadScreenshotFile': {
		key: string;
		namespace?: string;
		file: FileInput;
	};
	'translations.list': {
		/** Filter by translation key */
		key?: string;
		/** Filter by namespace */
		namespace?: string;
		/** Filter by language key */
		language?: string;
		/** Search by translation text (case-insensitive, uses 'contains'). Minimum length: 3 characters. Limits results to 10. */
		text?: string;
		/** Search by translation text or translation key (case-insensitive, uses 'contains'). Minimum length: 3 characters. Limits results to 10. */
		query?: string;
		/** Filter by translation text status */
		textStatus?: 'EMPTY' | 'NOT_EMPTY' | '';
		/** Filter by customer id (Business plan only) */
		customerId?: string;
		/** Use `true` to get translations without customer translations, default value is `false` (Business plan only) */
		baseOnly?: boolean;
		/** Filter by review status */
		reviewStatus?: 'REVIEWED' | 'NOT_REVIEWED' | '';
		/** Page number */
		page?: number;
		/** Page size */
		size?: number;
		/** Sort by field */
		sortBy?: '' | 'lastModifiedAt';
		/** Sort order */
		sortOrder?: 'asc' | 'desc';
		/** Use `REVIEWED` to get last reviewed version of translations if exists, otherwise it returns empty text */
		version?: 'REVIEWED';
	};
	'translations.update': {
		key: string;
		language: string;
		text: string;
		customerId?: string;
		namespace?: string;
		reviewStatus?: 'REVIEWED' | 'NOT_REVIEWED' | '';
	};
	'translations.updateMany': {
		translations?: Array<SimpleLocalizeUpdateTranslationRequestV2Input>;
	};
};

export type SimpleLocalizeOperationOutputs = {
	'activity.list': {
		msg?: string | null;
		status?: number | null;
		data?: Array<SimpleLocalizeActivityItemResponseV1> | null;
	};
	'activity.listChanges': {
		msg?: string | null;
		status?: number | null;
		data?: Array<SimpleLocalizeContentChangeRequest> | null;
	};
	'autoTranslation.startJobs': {
		msg?: string | null;
		status?: number | null;
		data?: Array<SimpleLocalizeJobItem> | null;
	};
	'autoTranslation.translateText': {
		msg?: string | null;
		status?: number | null;
		data?: SimpleLocalizeApiAutoTranslateTextResponseV2 | null;
	};
	'autoTranslation.translateTextWithProvider': {
		msg?: string | null;
		status?: number | null;
		data?: SimpleLocalizeApiSingleTranslateResponse | null;
	};
	'comments.create': {
		/** SimpleLocalize accepted the call; it answered with no body. */
		success: true;
	};
	'comments.list': {
		msg?: string | null;
		status?: number | null;
		data?: Array<SimpleLocalizeCommentResponse> | null;
		pageDetails?: SimpleLocalizePageDetails | null;
	};
	'contributors.invite': {
		/** SimpleLocalize accepted the call; it answered with no body. */
		success: true;
	};
	'contributors.list': {
		msg?: string | null;
		status?: number | null;
		data?: Array<SimpleLocalizeApiProjectContributor> | null;
	};
	'contributors.remove': {
		/** SimpleLocalize accepted the call; it answered with no body. */
		success: true;
	};
	'customers.create': {
		msg?: string | null;
		status?: number | null;
		data?: SimpleLocalizeCustomerDetailsResponseV1 | null;
	};
	'customers.delete': {
		/** SimpleLocalize accepted the call; it answered with no body. */
		success: true;
	};
	'customers.get': {
		msg?: string | null;
		status?: number | null;
		data?: SimpleLocalizeCustomerDetailsResponseV1 | null;
	};
	'customers.list': {
		msg?: string | null;
		status?: number | null;
		data?: Array<SimpleLocalizeCustomerDetailsResponseV1> | null;
	};
	'customers.update': {
		msg?: string | null;
		status?: number | null;
		data?: SimpleLocalizeCustomerDetailsResponseV1 | null;
	};
	'environments.create': {
		/** SimpleLocalize accepted the call; it answered with no body. */
		success: true;
	};
	'environments.getStatus': {
		msg?: string | null;
		status?: number | null;
		data?: SimpleLocalizeApiEnvironmentStatusResponse | null;
	};
	'environments.list': {
		msg?: string | null;
		status?: number | null;
		data?: Array<SimpleLocalizeCdnEnvironmentApiDetails> | null;
	};
	'environments.publish': {
		/** SimpleLocalize accepted the call; it answered with no body. */
		success: true;
	};
	'files.export': {
		msg?: string | null;
		status?: number | null;
		data?: SimpleLocalizeGetExportTranslationsV4 | null;
	};
	'files.import': {
		msg?: string | null;
		status?: number | null;
		data?: SimpleLocalizeImportFileResponseV2 | null;
	};
	'files.listFormats': {
		msg?: string | null;
		status?: number | null;
		data?: SimpleLocalizeFileFormatsResponse | null;
	};
	'glossary.delete': {
		/** SimpleLocalize accepted the call; it answered with no body. */
		success: true;
	};
	'glossary.list': {
		msg?: string | null;
		status?: number | null;
		data?: Array<SimpleLocalizeGlossaryResponseV1> | null;
	};
	'glossary.upsert': {
		msg?: string | null;
		status?: number | null;
		data?: SimpleLocalizeGlossaryResponseV1 | null;
	};
	'hosting.updateCustomStorage': {
		/** SimpleLocalize accepted the call; it answered with no body. */
		success: true;
	};
	'jobs.get': {
		msg?: string | null;
		status?: number | null;
		data?: SimpleLocalizeJobItemV2 | null;
	};
	'jobs.list': {
		msg?: string | null;
		status?: number | null;
		data?: Array<SimpleLocalizeJobItemV2> | null;
	};
	'languages.create': {
		msg?: string | null;
		status?: number | null;
		data?: SimpleLocalizeLanguageDetailsResponseV1 | null;
	};
	'languages.delete': {
		/** SimpleLocalize accepted the call; it answered with no body. */
		success: true;
	};
	'languages.get': {
		msg?: string | null;
		status?: number | null;
		data?: SimpleLocalizeLanguageDetailsResponseV1 | null;
	};
	'languages.list': {
		msg?: string | null;
		status?: number | null;
		data?: Array<SimpleLocalizeLanguageDetailsResponseV1> | null;
	};
	'languages.update': {
		msg?: string | null;
		status?: number | null;
		data?: SimpleLocalizeLanguageDetailsResponseV1 | null;
	};
	'project.get': {
		msg?: string | null;
		status?: number | null;
		data?: SimpleLocalizeApiProjectDetailsV2 | null;
	};
	'project.getAccess': {
		msg?: string | null;
		status?: number | null;
		data?: SimpleLocalizeApiProjectAccessV2 | null;
	};
	'project.getSettings': {
		msg?: string | null;
		status?: number | null;
		data?: SimpleLocalizeApiProjectSettingsV2 | null;
	};
	'project.getSetup': {
		msg?: string | null;
		status?: number | null;
		data?: SimpleLocalizeProjectSetupStatus | null;
	};
	'project.updateSettings': {
		msg?: string | null;
		status?: number | null;
		data?: SimpleLocalizeApiProjectSettingsV2 | null;
	};
	'projects.create': {
		msg?: string | null;
		status?: number | null;
		data?: SimpleLocalizeProjectReadDetails | null;
	};
	'projects.list': {
		msg?: string | null;
		status?: number | null;
		data?: Array<SimpleLocalizeApiProjectDetailsItemV2> | null;
	};
	'qa.countIssues': {
		msg?: string | null;
		status?: number | null;
		data?: SimpleLocalizeQaIssuesReport | null;
	};
	'qa.listTranslationsWithIssues': {
		msg?: string | null;
		status?: number | null;
		data?: Array<SimpleLocalizeQaIssue> | null;
		pageDetails?: SimpleLocalizePageDetails | null;
	};
	'qa.runChecks': {
		msg?: string | null;
		status?: number | null;
		data?: SimpleLocalizeJobItemV2 | null;
	};
	'reports.getMembersActivity': {
		msg?: string | null;
		status?: number | null;
		data?: Array<SimpleLocalizeMemberSummary> | null;
	};
	'screenshots.create': {
		/** SimpleLocalize accepted the call; it answered with no body. */
		success: true;
	};
	'suggestions.create': {
		/** SimpleLocalize accepted the call; it answered with no body. */
		success: true;
	};
	'suggestions.list': {
		msg?: string | null;
		status?: number | null;
		data?: Array<SimpleLocalizeCommentResponse> | null;
		pageDetails?: SimpleLocalizePageDetails | null;
	};
	'tags.create': {
		/** SimpleLocalize accepted the call; it answered with no body. */
		success: true;
	};
	'tags.delete': {
		/** SimpleLocalize accepted the call; it answered with no body. */
		success: true;
	};
	'tags.list': {
		msg?: string | null;
		status?: number | null;
		data?: Array<SimpleLocalizeListTagResponseV1> | null;
	};
	'tags.update': {
		/** SimpleLocalize accepted the call; it answered with no body. */
		success: true;
	};
	'translationKeys.create': {
		/** SimpleLocalize accepted the call; it answered with no body. */
		success: true;
	};
	'translationKeys.createMany': {
		msg?: string | null;
		status?: number | null;
		data?: SimpleLocalizeCreateTranslationKeyBulkResponseV2 | null;
	};
	'translationKeys.delete': {
		/** SimpleLocalize accepted the call; it answered with no body. */
		success: true;
	};
	'translationKeys.deleteById': {
		/** SimpleLocalize accepted the call; it answered with no body. */
		success: true;
	};
	'translationKeys.deleteMany': {
		msg?: string | null;
		status?: number | null;
		data?: SimpleLocalizeDeleteTranslationKeyBulkResponseV2 | null;
	};
	'translationKeys.get': {
		msg?: string | null;
		status?: number | null;
		data?: SimpleLocalizeTranslationKeyDetailsResponseV2 | null;
	};
	'translationKeys.list': SimpleLocalizePagedTranslationKeysV2RestResponse;
	'translationKeys.listAll': {
		msg?: string | null;
		status?: number | null;
		data?: Array<SimpleLocalizeTranslationKeyAllResponseV2> | null;
	};
	'translationKeys.update': {
		/** SimpleLocalize accepted the call; it answered with no body. */
		success: true;
	};
	'translationKeys.updateById': {
		/** SimpleLocalize accepted the call; it answered with no body. */
		success: true;
	};
	'translationKeys.updateDescription': {
		/** SimpleLocalize accepted the call; it answered with no body. */
		success: true;
	};
	'translationKeys.uploadScreenshot': {
		/** SimpleLocalize accepted the call; it answered with no body. */
		success: true;
	};
	'translationKeys.uploadScreenshotFile': {
		/** SimpleLocalize accepted the call; it answered with no body. */
		success: true;
	};
	'translations.list': {
		msg?: string | null;
		status?: number | null;
		data?: Array<SimpleLocalizeApiTranslationResponseV2> | null;
		pageDetails?: SimpleLocalizePageDetails | null;
	};
	'translations.update': {
		/** SimpleLocalize accepted the call; it answered with no body. */
		success: true;
	};
	'translations.updateMany': {
		msg?: string | null;
		status?: number | null;
		data?: SimpleLocalizeUpdateTranslationBulkResponseV2 | null;
	};
};
