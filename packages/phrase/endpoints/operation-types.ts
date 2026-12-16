// Generated from Phrase Strings's OpenAPI spec (https://github.com/phrase/openapi,
// fetched 2026-12-08); phrase-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

import type { FileInput, FileOutput } from 'corsair/http';

export type PhraseJsonValue =
	| null
	| boolean
	| number
	| string
	| PhraseJsonValue[]
	| { [key: string]: PhraseJsonValue | undefined };

export const PHRASE_OPERATION_IDS = [
	'accounts.get',
	'accounts.list',
	'accounts.locales.list',
	'accounts.search',
	'automationEvents.list',
	'automations.activate',
	'automations.create',
	'automations.deactivate',
	'automations.delete',
	'automations.get',
	'automations.list',
	'automations.listEvents',
	'automations.trigger',
	'automations.update',
	'blockedKeys.create',
	'blockedKeys.delete',
	'blockedKeys.get',
	'blockedKeys.list',
	'blockedKeys.update',
	'branches.create',
	'branches.createComparison',
	'branches.delete',
	'branches.get',
	'branches.getComparison',
	'branches.list',
	'branches.merge',
	'branches.sync',
	'branches.update',
	'checkIssues.dismiss',
	'checkIssues.list',
	'commentReactions.create',
	'commentReactions.delete',
	'commentReactions.get',
	'commentReactions.list',
	'commentReplies.create',
	'commentReplies.delete',
	'commentReplies.get',
	'commentReplies.list',
	'commentReplies.markRead',
	'commentReplies.markUnread',
	'comments.checkRead',
	'comments.create',
	'comments.delete',
	'comments.get',
	'comments.list',
	'comments.markRead',
	'comments.markUnread',
	'comments.update',
	'customMetadataProperties.create',
	'customMetadataProperties.delete',
	'customMetadataProperties.get',
	'customMetadataProperties.list',
	'customMetadataProperties.update',
	'distributions.create',
	'distributions.delete',
	'distributions.get',
	'distributions.list',
	'distributions.update',
	'documents.delete',
	'documents.list',
	'figmaAttachments.attachToKey',
	'figmaAttachments.create',
	'figmaAttachments.delete',
	'figmaAttachments.detachFromKey',
	'figmaAttachments.get',
	'figmaAttachments.list',
	'figmaAttachments.update',
	'formats.list',
	'glossaries.create',
	'glossaries.delete',
	'glossaries.get',
	'glossaries.list',
	'glossaries.update',
	'glossaryTermTranslations.create',
	'glossaryTermTranslations.delete',
	'glossaryTermTranslations.update',
	'glossaryTerms.create',
	'glossaryTerms.delete',
	'glossaryTerms.get',
	'glossaryTerms.list',
	'glossaryTerms.update',
	'icu.buildSkeletons',
	'invitations.create',
	'invitations.delete',
	'invitations.get',
	'invitations.list',
	'invitations.resend',
	'invitations.update',
	'invitations.updateProjectSettings',
	'jobAnnotations.delete',
	'jobAnnotations.list',
	'jobAnnotations.update',
	'jobComments.create',
	'jobComments.delete',
	'jobComments.get',
	'jobComments.list',
	'jobComments.update',
	'jobLocaleAnnotations.delete',
	'jobLocaleAnnotations.list',
	'jobLocaleAnnotations.update',
	'jobLocales.complete',
	'jobLocales.completeReview',
	'jobLocales.create',
	'jobLocales.delete',
	'jobLocales.get',
	'jobLocales.list',
	'jobLocales.reopen',
	'jobLocales.update',
	'jobTemplateLocales.create',
	'jobTemplateLocales.delete',
	'jobTemplateLocales.get',
	'jobTemplateLocales.list',
	'jobTemplateLocales.update',
	'jobTemplates.create',
	'jobTemplates.delete',
	'jobTemplates.get',
	'jobTemplates.list',
	'jobTemplates.update',
	'jobs.complete',
	'jobs.create',
	'jobs.delete',
	'jobs.get',
	'jobs.keys.add',
	'jobs.keys.remove',
	'jobs.list',
	'jobs.listForAccount',
	'jobs.lock',
	'jobs.reopen',
	'jobs.start',
	'jobs.unlock',
	'jobs.update',
	'keyFormatAnnotations.list',
	'keyLinks.create',
	'keyLinks.delete',
	'keyLinks.deleteMany',
	'keyLinks.list',
	'keys.create',
	'keys.delete',
	'keys.deleteMany',
	'keys.exclude',
	'keys.get',
	'keys.include',
	'keys.list',
	'keys.search',
	'keys.tag',
	'keys.untag',
	'keys.update',
	'languages.list',
	'localeDownloads.create',
	'localeDownloads.get',
	'locales.create',
	'locales.delete',
	'locales.download',
	'locales.get',
	'locales.list',
	'locales.update',
	'machineTranslationMappings.create',
	'machineTranslationMappings.delete',
	'machineTranslationSettings.get',
	'machineTranslationSettings.update',
	'members.delete',
	'members.get',
	'members.list',
	'members.listForProject',
	'members.update',
	'members.updateProjectSettings',
	'notificationGroups.list',
	'notificationGroups.markAllRead',
	'notificationGroups.markRead',
	'notifications.get',
	'notifications.list',
	'notifications.markAllRead',
	'orders.confirm',
	'orders.create',
	'orders.delete',
	'orders.get',
	'orders.list',
	'organizationJobTemplateLocales.create',
	'organizationJobTemplateLocales.delete',
	'organizationJobTemplateLocales.get',
	'organizationJobTemplateLocales.list',
	'organizationJobTemplateLocales.update',
	'organizationJobTemplates.create',
	'organizationJobTemplates.delete',
	'organizationJobTemplates.get',
	'organizationJobTemplates.list',
	'organizationJobTemplates.update',
	'preTranslations.create',
	'preTranslations.get',
	'preTranslations.list',
	'projectNotes.delete',
	'projectNotes.get',
	'projectNotes.update',
	'projects.create',
	'projects.delete',
	'projects.get',
	'projects.list',
	'projects.update',
	'releaseTriggers.create',
	'releaseTriggers.delete',
	'releaseTriggers.get',
	'releaseTriggers.list',
	'releaseTriggers.update',
	'releases.create',
	'releases.delete',
	'releases.get',
	'releases.list',
	'releases.publish',
	'releases.update',
	'repoSyncEvents.get',
	'repoSyncEvents.list',
	'repoSyncs.activate',
	'repoSyncs.create',
	'repoSyncs.deactivate',
	'repoSyncs.export',
	'repoSyncs.get',
	'repoSyncs.import',
	'repoSyncs.list',
	'repoSyncs.update',
	'reports.get',
	'reports.locales.list',
	'screenshotMarkers.create',
	'screenshotMarkers.delete',
	'screenshotMarkers.get',
	'screenshotMarkers.list',
	'screenshotMarkers.update',
	'screenshots.create',
	'screenshots.delete',
	'screenshots.get',
	'screenshots.list',
	'screenshots.update',
	'spaces.create',
	'spaces.delete',
	'spaces.get',
	'spaces.list',
	'spaces.projects.add',
	'spaces.projects.list',
	'spaces.projects.remove',
	'spaces.update',
	'styleguides.create',
	'styleguides.delete',
	'styleguides.get',
	'styleguides.list',
	'styleguides.update',
	'tags.create',
	'tags.delete',
	'tags.get',
	'tags.list',
	'teams.create',
	'teams.delete',
	'teams.get',
	'teams.list',
	'teams.projects.add',
	'teams.projects.remove',
	'teams.spaces.add',
	'teams.spaces.remove',
	'teams.update',
	'teams.users.add',
	'teams.users.remove',
	'translationVersions.get',
	'translationVersions.list',
	'translations.create',
	'translations.exclude',
	'translations.excludeMany',
	'translations.get',
	'translations.getQualityScores',
	'translations.include',
	'translations.includeMany',
	'translations.list',
	'translations.listForKey',
	'translations.listForLocale',
	'translations.review',
	'translations.reviewMany',
	'translations.search',
	'translations.unreview',
	'translations.unreviewMany',
	'translations.unverify',
	'translations.unverifyMany',
	'translations.update',
	'translations.verify',
	'translations.verifyMany',
	'uploadBatches.create',
	'uploads.create',
	'uploads.get',
	'uploads.list',
	'user.get',
	'variables.create',
	'variables.delete',
	'variables.get',
	'variables.list',
	'variables.update',
	'webhookDeliveries.get',
	'webhookDeliveries.list',
	'webhookDeliveries.redeliver',
	'webhooks.create',
	'webhooks.delete',
	'webhooks.get',
	'webhooks.list',
	'webhooks.test',
	'webhooks.update',
] as const;

export type PhraseOperationId = (typeof PHRASE_OPERATION_IDS)[number];

/** data type of the property */
export type PhraseCustomMetadataDataTypeInput =
	| 'boolean'
	| 'date'
	| 'link'
	| 'multi_select'
	| 'number'
	| 'single_select'
	| 'string'
	| 'text';

/** Placeholder style supported for detecting and highlighting variable placeholders in translation keys. This list may grow over time as new styles are added. */
export type PhrasePlaceholderStyleInput = string;

/** Specify a query to find translations by content (including wildcards). *Note: Search is limited to 10000 results and may not include recently updated data (depending on the project size).* The following qualifiers are supported in the query: * `id:translation_id,...` for queries on a… */
export type PhraseTranslationQueryInput = string;

export type PhraseAccount = {
	id?: string | null;
	name?: string | null;
	slug?: string | null;
	company?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
	company_logo_url?: string | null;
};

export type PhraseAccountDetails = PhraseAccount & {
	subscription?: {
		is_current?: boolean | null;
		trial_expired?: boolean | null;
	} | null;
	slug?: string | null;
	/** Roles the requesting user holds in the account. */
	roles?: Array<string> | null;
};

export type PhraseAffectedCount = {
	records_affected?: number | null;
};

export type PhraseAffectedResources = {
	records_affected?: number | null;
};

export type PhraseAutomation = {
	id?: string | null;
	name?: string | null;
	status?: string | null;
	trigger?: string | null;
	/** translation key statuses used to filter keys that are added to jobs */
	status_filters?: Array<string> | null;
	project_id?: string | null;
	/** All project IDs the automation applies to. Returned alongside the singular `project_id` for backwards compatibility. */
	project_ids?: Array<string> | null;
	job_template_id?: string | null;
	/** User ID of the job owner that newly created jobs are assigned to. */
	job_owner_id?: string | null;
	/** When `true`, the automation only acts on locales that changed since its last run. */
	include_only_updated_locales?: boolean | null;
	/** When true, the automation targets branches of the configured projects in addition to the main project. Requires the designated job owner to have permission to create jobs in branches for every configured project. */
	include_branches?: boolean | null;
	tags?: Array<string> | null;
	cron_schedule?: string | null;
	time_zone?: string | null;
	account?: PhraseAccount | null;
	created_at?: string | null;
	updated_at?: string | null;
};

export type PhraseAutomationEvent = {
	/** Unique identifier of the automation event. */
	id?: string | null;
	/** Identifier of the automation that produced this event. */
	automation_id?: string | null;
	/** Outcome of the automation run. */
	state?: string | null;
	/** What caused the automation to run. */
	triggered_by?: string | null;
	/** Timestamp when the event was created. */
	created_at?: string | null;
	/** Number of jobs created during this automation run. */
	jobs_created?: number | null;
	/** Identifiers of the jobs created during this automation run. */
	job_ids?: Array<string> | null;
	/** The project associated with this automation event. Null when no project is set. */
	project?: {
		/** Project identifier. */
		id?: string | null;
		/** Project name. */
		name?: string | null;
	} | null;
	/** Error message describing the failure when state is `failure`; null otherwise. */
	details?: string | null;
};

export type PhraseBlacklistedKey = {
	id?: string | null;
	name?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
};

export type PhraseBranch = {
	base_project_id?: string | null;
	branch_project_id?: string | null;
	name?: string | null;
	/** Name of the base branch this branch was created from. Only present for branches created with the newer branching system. */
	base?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
	merged_at?: string | null;
	merged_by?: PhraseUserPreview | null;
	created_by?: PhraseUserPreview | null;
	state?: string | null;
	child_branches?: Array<string> | null;
};

/** Comparison result of a branch against its base branch. Top-level properties correspond to resource types. Each resource type lists changes made in the base branch (`base_changes`), changes made in the feature branch (`head_changes`), and conflicting entries (`conflicts`). */
export type PhraseBranchComparison = {
	translation_keys?: PhraseBranchComparisonDiff | null;
	translations?: PhraseBranchComparisonDiff | null;
	locales?: PhraseBranchComparisonDiff | null;
	tags?: PhraseBranchComparisonDiff | null;
};

/** A single resource change. `from` holds the state before the change (null when the resource was added). `to` holds the state after (null when the resource was deleted). Fields depend on the resource type. */
export type PhraseBranchComparisonChange = {
	from?: Record<string, PhraseJsonValue> | null;
	to?: Record<string, PhraseJsonValue> | null;
};

export type PhraseBranchComparisonDiff = {
	/** Changes made to this resource type in the base branch since the branch was created. */
	base_changes?: Array<PhraseBranchComparisonChange> | null;
	/** Changes made to this resource type in the feature branch. */
	head_changes?: Array<PhraseBranchComparisonChange> | null;
	/** Conflicting changes present in both branches, keyed by conflict type. Possible conflict type keys: `changed_in_head_changed_in_base`, `added_in_head_added_in_base`, `changed_in_head_deleted_in_base`, `deleted_in_head_changed_in_base`. Each value contains `base` and `head` arrays of changed… */
	conflicts?: {
		[key: string]: {
			base?: Array<Record<string, PhraseJsonValue>> | null;
			head?: Array<Record<string, PhraseJsonValue>> | null;
		};
	} | null;
};

export type PhraseCheckIssue = {
	id?: string | null;
	/** Identifier of the check that reported this issue. One of: `translation_content_length`, `translation_placeholder_usage`, `translation_glossary_usage`. */
	check_name?: string | null;
	/** Current state of the check issue. One of: `active`, `solved`, `dismissed`. */
	state?: string | null;
	/** Human-readable description of the reported issue, always in English. This message is intended for display only. Its wording may change at any time and it should not be parsed or relied upon programmatically. */
	description?: string | null;
	dismissed_at?: string | null;
	solved_at?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
	translation?: PhraseTranslation | null;
};

export type PhraseComment = {
	id?: string | null;
	message?: string | null;
	has_replies?: boolean | null;
	user?: PhraseUserPreview | null;
	created_at?: string | null;
	updated_at?: string | null;
	mentioned_users?: Array<PhraseUserPreview> | null;
	locales?: Array<PhraseLocalePreview> | null;
};

export type PhraseCommentReaction = {
	id?: string | null;
	emoji?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
	comment?: PhraseComment | null;
	user?: PhraseUserPreview | null;
};

export type PhraseCurrentUser = {
	id?: string | null;
	username?: string | null;
	name?: string | null;
	email?: string | null;
	position?: string | null;
	language?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
};

/** data type of the property */
export type PhraseCustomMetadataDataType = string;

export type PhraseCustomMetadataProperty = {
	id?: string | null;
	name?: string | null;
	description?: string | null;
	data_type?: PhraseCustomMetadataDataType | null;
	user?: PhraseUserPreview | null;
	projects?: Array<PhraseProjectShort> | null;
	value_options?: Array<string> | null;
	created_at?: string | null;
	updated_at?: string | null;
};

export type PhraseDistribution = {
	id?: string | null;
	name?: string | null;
	project?: PhraseProjectShort | null;
	platforms?: Array<string> | null;
	release_count?: number | null;
	created_at?: string | null;
	updated_at?: string | null;
	deleted_at?: string | null;
};

export type PhraseDistributionDetails = PhraseDistribution & {
	locales?: Array<PhraseLocalePreview> | null;
	releases?: Array<PhraseReleasePreview> | null;
};

export type PhraseFigmaAttachment = {
	id?: string | null;
	url?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
};

export type PhraseFormat = {
	/** Human-readable display name of the format. */
	name?: string | null;
	/** Identifier used to reference this format in API requests, such as the file_format parameter on the uploads and downloads endpoints. */
	api_name?: string | null;
	/** Human-readable summary of the format and its typical use case. */
	description?: string | null;
	/** Default file extension associated with this format. */
	extension?: string | null;
	/** Default character encoding used when reading or writing files in this format. */
	default_encoding?: string | null;
	/** Whether locale files can be imported using this format. */
	importable?: boolean | null;
	/** Whether locale files can be exported using this format. */
	exportable?: boolean | null;
	/** Conventional file path pattern for this format. Contains locale_name as a placeholder for the locale identifier. */
	default_file?: string | null;
	/** When true, exported files contain the default locale's content for any key that has no translation in the target locale. */
	renders_default_locale?: boolean | null;
	/** When true, files in this format embed locale information so Phrase can detect the locale automatically on import. */
	includes_locale_information?: boolean | null;
};

export type PhraseGlossary = {
	id?: string | null;
	name?: string | null;
	/** Number of terms in the glossary. */
	terms_count?: number | null;
	projects?: Array<PhraseProjectShort> | null;
	spaces?: Array<PhraseSpace> | null;
	created_at?: string | null;
	updated_at?: string | null;
};

export type PhraseGlossaryTerm = {
	id?: string | null;
	term?: string | null;
	description?: string | null;
	translatable?: boolean | null;
	case_sensitive?: boolean | null;
	translations?: Array<PhraseGlossaryTermTranslation> | null;
	/** The glossary this term belongs to. */
	glossary?: {
		id?: string | null;
		name?: string | null;
	} | null;
	created_at?: string | null;
	updated_at?: string | null;
};

export type PhraseGlossaryTermTranslation = {
	id?: string | null;
	locale_code?: string | null;
	content?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
};

export type PhraseIcu = {
	/** Object keys are dynamic and based on requested locale codes, see example. */
	locale_code?: string | null;
};

export type PhraseInvitation = {
	id?: string | null;
	email?: string | null;
	role?: string | null;
	state?: string | null;
	projects?: Array<PhraseProjectShort> | null;
	locales?: Array<PhraseLocalePreview> | null;
	teams?: Array<PhraseTeamShort> | null;
	default_locale_codes?: Array<string> | null;
	permissions?: Record<string, PhraseJsonValue> | null;
	locale_ids?: Array<string> | null;
	created_at?: string | null;
	updated_at?: string | null;
	accepted_at?: string | null;
	spaces?: Array<PhraseSpace> | null;
	/** Per-project roles assigned to the invitee. */
	project_roles?: Array<{
		project_id?: string | null;
		role?: string | null;
	}> | null;
};

export type PhraseJob = {
	id?: string | null;
	name?: string | null;
	briefing?: string | null;
	due_date?: string | null;
	state?: string | null;
	ticket_url?: string | null;
	project?: PhraseProjectShort | null;
	branch?: {
		name?: string | null;
	} | null;
	created_at?: string | null;
	updated_at?: string | null;
	/** The ID of the automation that created this job, or null if the job was created manually. */
	automation_id?: string | null;
	/** The ID of the job template this job was created from, or null if no template was used. */
	job_template_id?: string | null;
	/** The review due date for this job. Returns `null` when the project does not have review workflow enabled. */
	review_due_date?: string | null;
};

export type PhraseJobAnnotation = {
	name?: string | null;
	value?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
};

export type PhraseJobAnnotationShort = {
	name?: string | null;
	value?: string | null;
};

export type PhraseJobComment = {
	id?: string | null;
	message?: string | null;
	job_id?: string | null;
	user?: PhraseUserPreview | null;
	created_at?: string | null;
	updated_at?: string | null;
	mentioned_users?: Array<PhraseUserPreview> | null;
};

export type PhraseJobDetails = PhraseJob & {
	owner?: PhraseUserPreview | null;
	job_tag_name?: string | null;
	source_translations_updated_at?: string | null;
	source_locale?: PhraseLocalePreview | null;
	locales?: Array<PhraseLocalePreview> | null;
	keys?: Array<PhraseKeyPreview> | null;
	/** Returned only when `include_annotations=true` is supplied on the request. */
	annotations?: Array<PhraseJobAnnotationShort> | null;
	/** `true` if the job has been locked by the project's job-locking workflow (translations attached to the job are read-only until the job advances). */
	locked?: boolean | null;
	/** `true` if linked child keys are excluded from this job. While enabled, linked child keys cannot be added to the job. */
	exclude_linked_child_keys?: boolean | null;
	/** The ID of the automation that created this job, or null if the job was created manually. */
	automation_id?: string | null;
	/** The ID of the job template this job was created from, or null if no template was used. */
	job_template_id?: string | null;
	/** The review due date for this job. Returns `null` when the project does not have review workflow enabled. */
	review_due_date?: string | null;
};

export type PhraseJobLocale = {
	id?: string | null;
	job?: PhraseJobPreview | null;
	locale?: PhraseLocalePreview | null;
	users?: Array<PhraseLocaleUserPreview> | null;
	teams?: Array<PhraseLocaleTeamPreview> | null;
	completed?: boolean | null;
	translation_completed_at?: string | null;
	review_completed_at?: string | null;
	annotations?: Array<PhraseJobAnnotationShort> | null;
};

export type PhraseJobPreview = {
	id?: string | null;
	name?: string | null;
	state?: string | null;
};

export type PhraseJobTemplate = {
	id?: string | null;
	name?: string | null;
	briefing?: string | null;
	project?: PhraseProjectShort | null;
	branch?: PhraseBranch | null;
	/** When `true`, jobs created from this template are auto-translated on creation. */
	autotranslate_enabled?: boolean | null;
	created_at?: string | null;
	updated_at?: string | null;
};

export type PhraseJobTemplateDetails = PhraseJobTemplate & {
	owner?: PhraseUserPreview | null;
	creator?: PhraseUserPreview | null;
	locales?: Array<PhraseLocalePreview> | null;
	/** `true` if jobs created from this template exclude linked child keys. */
	exclude_linked_child_keys?: boolean | null;
};

export type PhraseJobTemplateLocales = {
	id?: string | null;
	job_template?: {
		id?: string | null;
		name?: string | null;
	} | null;
	locale?: PhraseLocalePreviewGlobal | null;
	users?: Array<PhraseLocaleUserPreview> | null;
	teams?: Array<PhraseLocaleTeamPreview> | null;
};

export type PhraseKeyLink = {
	/** The timestamp when the link was created. */
	created_at?: string | null;
	/** The timestamp when the link was last updated. */
	updated_at?: string | null;
	/** The user who created the link. */
	created_by?: PhraseUserPreview | null;
	/** The user who last updated the link. */
	updated_by?: PhraseUserPreview | null;
	/** The account associated with the link. */
	account?: PhraseAccount | null;
	/** The parent translation key in the link. */
	parent?: PhraseKeyPreview | null;
	/** The child translation keys linked to the parent. */
	children?: Array<PhraseKeyPreview> | null;
};

export type PhraseKeyPreview = {
	id?: string | null;
	name?: string | null;
	plural?: boolean | null;
	use_ordinal_rules?: boolean | null;
};

/** Map of all languages supported by Phrase Strings, keyed by their language/locale code. Each value is the human-readable display name for that code. */
export type PhraseLanguages = { [key: string]: string };

export type PhraseLocale = {
	id?: string | null;
	name?: string | null;
	code?: string | null;
	default?: boolean | null;
	main?: boolean | null;
	rtl?: boolean | null;
	plural_forms?: Array<string> | null;
	ordinal_plural_forms?: Array<string> | null;
	source_locale?: PhraseLocalePreview | null;
	fallback_locale?: PhraseLocalePreview | null;
	language_ai_profile?: string | null;
	/** Indicates that new translations for this locale are marked as unverified. Only applies to locales using the basic verification workflow. Part of the [Advanced Workflows](https://support.phrase.com/hc/en-us/articles/5784094755484) feature. */
	unverify_new_translations?: boolean | null;
	/** Indicates that updated translations for this locale are marked as unverified. Only applies to locales using the basic verification workflow. Part of the [Advanced Workflows](https://support.phrase.com/hc/en-us/articles/5784094755484) feature. */
	unverify_updated_translations?: boolean | null;
	/** Indicates that translations for this locale are marked as unverified when the source language has been changed. */
	unverify_on_source_changes?: boolean | null;
	created_at?: string | null;
	updated_at?: string | null;
};

export type PhraseLocaleDetails = PhraseLocale & {
	statistics?: PhraseLocaleStatistics | null;
};

export type PhraseLocaleDownload = {
	id?: string | null;
	/** The status of the download request. Possible values are `processing`, `completed`, and `error`. */
	status?: string | null;
	result?: {
		/** The URL to the download file. This URL is valid for 15 minutes. */
		url?: string | null;
	} | null;
	/** The parameters of the download request. */
	params?: {
		file_format?: string | null;
		locale_id?: string | null;
		tags?: string | null;
		branch?: string | null;
		include_empty_translations?: boolean | null;
		include_translated_keys?: boolean | null;
		include_unverified_translations?: boolean | null;
	} | null;
	error?: string | null;
	created_at?: string | null;
	completed_at?: string | null;
};

export type PhraseLocalePreview = {
	id?: string | null;
	name?: string | null;
	code?: string | null;
};

export type PhraseLocalePreviewGlobal = {
	/** The ID of the locale. Global Job Templates will return `null` here. */
	id?: string | null;
	name?: string | null;
	code?: string | null;
};

export type PhraseLocaleReport = {
	keys_count?: number | null;
	translated_translations_percentage?: number | null;
	unverified_translations_percentage?: number | null;
	reviewed_translations_percentage?: number | null;
	untranslated_keys_percentage?: number | null;
	completed_translations_count?: number | null;
	untranslated_keys_count?: number | null;
	unverified_translations_count?: number | null;
	reviewed_translations_count?: number | null;
	source_word_count?: number | null;
	word_count?: number | null;
	word_count_unverified?: number | null;
	word_count_missing?: number | null;
	locale?: PhraseLocalePreview | null;
};

export type PhraseLocaleStatistics = {
	keys_total_count?: number | null;
	keys_untranslated_count?: number | null;
	words_total_count?: number | null;
	translations_completed_count?: number | null;
	translations_unverified_count?: number | null;
	unverified_words_count?: number | null;
	missing_words_count?: number | null;
};

export type PhraseLocaleTeamPreview = {
	id?: string | null;
	name?: string | null;
	role?: string | null;
};

export type PhraseLocaleUserPreview = {
	id?: string | null;
	username?: string | null;
	name?: string | null;
	role?: string | null;
};

export type PhraseMachineTranslationLocaleProviderMapping = {
	/** The locale code of the source language for this mapping. */
	source_locale_code?: string | null;
	/** The locale code of the target language for this mapping. */
	target_locale_code?: string | null;
	/** The translation service applied when translating from source to target locale. */
	service?: string | null;
};

export type PhraseMachineTranslationSettings = {
	/** The default machine translation engine configured for the account. Returns "microsoft_translate" when no service has been explicitly configured. Supported values: language_ai_translate, aita_translate, microsoft_translate, google_translate, amazon_translate, intento_translate, gpt_translate. */
	default_service?: string | null;
	/** Number of machine translation characters consumed in the current billing period. */
	machine_translation_units_used?: number | null;
	/** Total machine translation character quota granted for the current billing period. */
	machine_translation_units_total?: number | null;
	/** Per-locale-pair provider overrides. When a matching mapping exists for a source/target locale pair, that provider takes precedence over the account default. */
	locale_provider_mappings?: Array<PhraseMachineTranslationLocaleProviderMapping> | null;
};

export type PhraseMember = {
	id?: string | null;
	email?: string | null;
	username?: string | null;
	created_at?: string | null;
	last_activity_at?: string | null;
	role?: string | null;
	projects?: Array<PhraseProjectLocales> | null;
	permissions?: Record<string, PhraseJsonValue> | null;
	default_locale_codes?: Array<string> | null;
	teams?: Array<PhraseTeamShort> | null;
	spaces?: Array<{
		id?: string | null;
		name?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
		projects_count?: number | null;
	}> | null;
};

export type PhraseMemberProjectDetail = {
	id?: string | null;
	email?: string | null;
	username?: string | null;
	role?: string | null;
	projects?: Array<PhraseProjectLocales> | null;
	permissions?: Record<string, PhraseJsonValue> | null;
	locale_ids?: Array<string> | null;
	default_locale_codes?: Array<string> | null;
	spaces?: Array<{
		id?: string | null;
		name?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
		projects_count?: number | null;
	}> | null;
	project_roles?: Array<{
		project_id?: string | null;
		role?: string | null;
	}> | null;
};

export type PhraseNote = {
	/** Unique code identifying the note. */
	id?: string | null;
	/** Markdown-formatted content of the note (max 65,535 characters). */
	body?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
};

export type PhraseNotification = {
	id?: string | null;
	event_name?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
	delivered_at?: string | null;
	seen_at?: string | null;
	data?: Record<string, PhraseJsonValue> | null;
	resource?: Record<string, PhraseJsonValue> | null;
	locale?: PhraseLocale | null;
	user?: PhraseUserPreview | null;
	project?: PhraseProject | null;
	account?: PhraseAccount | null;
	group?: PhraseNotificationGroup | null;
};

export type PhraseNotificationGroup = {
	id?: string | null;
	event_name?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
};

export type PhraseNotificationGroupDetail = {
	id?: string | null;
	event_name?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
	notifications_count?: number | null;
	latest_notification?: PhraseNotification | null;
};

export type PhraseOrganizationJobTemplate = {
	id?: string | null;
	name?: string | null;
	briefing?: string | null;
	/** When `true`, jobs created from this template are auto-translated on creation. Maps to the `autotranslate` field on the request body. */
	autotranslate_enabled?: boolean | null;
	/** Optional. ID of the source locale used by jobs created from this template. When omitted, the project's default source locale is used. */
	source_locale_id?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
};

export type PhraseOrganizationJobTemplateDetails =
	PhraseOrganizationJobTemplate & {
		owner?: PhraseUserPreview | null;
		creator?: PhraseUserPreview | null;
		locales?: Array<PhraseLocalePreview> | null;
		/** `true` if jobs created from this template exclude linked child keys. */
		exclude_linked_child_keys?: boolean | null;
	};

/** Placeholder style supported for detecting and highlighting variable placeholders in translation keys. This list may grow over time as new styles are added. */
export type PhrasePlaceholderStyle = string;

export type PhrasePreTranslation = {
	id?: string | null;
	/** Current execution state of the pre-translation job. Jobs start as `pending` while queued, transition to `running` while executing, and settle to `success` or `error`. */
	status?: string | null;
	/** Resource type that was pre-translated. */
	translatable_type?: string | null;
	/** ID of the targeted resource (locale ID, job ID, key ID, or upload ID). */
	translatable_id?: string | null;
	/** Error message. `null` unless the job's status is `error`. */
	error?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
};

export type PhraseProject = {
	id?: string | null;
	name?: string | null;
	slug?: string | null;
	main_format?: string | null;
	project_image_url?: string | null;
	media?: string | null;
	account?: PhraseAccount | null;
	space?: {
		id?: string | null;
		name?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
		projects_count?: number | null;
	} | null;
	point_of_contact?: PhraseUserPreview | null;
	created_at?: string | null;
	updated_at?: string | null;
};

export type PhraseProjectDetails = PhraseProject & {
	slug?: string | null;
	shares_translation_memory?: boolean | null;
	machine_translation_enabled?: boolean | null;
	zero_plural_form_enabled?: boolean | null;
	enable_all_data_type_translation_keys_for_translators?: boolean | null;
	enable_icu_message_format?: boolean | null;
	enable_branching?: boolean | null;
	protect_master_branch?: boolean | null;
	autotranslate_enabled?: boolean | null;
	autotranslate_check_new_translation_keys?: boolean | null;
	autotranslate_check_new_uploads?: boolean | null;
	autotranslate_check_new_locales?: boolean | null;
	autotranslate_mark_as_unverified?: boolean | null;
	autotranslate_use_machine_translation?: boolean | null;
	autotranslate_use_translation_memory?: boolean | null;
	autotranslate_overwrite_unverified_translations?: boolean | null;
	fallback_for_unverified_translations?: boolean | null;
	autocomplete_job_enabled?: boolean | null;
	default_encoding?: string | null;
	cldr_version?: string | null;
	translation_keys_sort_collation?: string | null;
	job_locking_enabled?: boolean | null;
	placeholder_styles?: Array<PhrasePlaceholderStyle> | null;
	branch?: PhraseBranch | null;
	note?: PhraseNote | null;
	/** Identifier of the Content group connected to this project. Returns null when no content group is set. For branch projects, the value is inherited from the main project. */
	content_group_id?: string | null;
};

export type PhraseProjectLocales = {
	id?: string | null;
	name?: string | null;
	project_role?: string | null;
	main_format?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
} & {
	locales?: Array<PhraseLocalePreview> | null;
};

export type PhraseProjectReport = {
	locales_count?: number | null;
	keys_count?: number | null;
	translations_count?: number | null;
	untranslated_keys_count?: number | null;
	unverified_translations_count?: number | null;
	reviewed_translations_count?: number | null;
	managed_words_count?: number | null;
	project?: PhraseProjectShort | null;
};

export type PhraseProjectShort = {
	id?: string | null;
	name?: string | null;
	main_format?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
};

export type PhraseRelease = {
	id?: string | null;
	version?: number | null;
	app_min_version?: string | null;
	app_max_version?: string | null;
	description?: string | null;
	platforms?: Array<string> | null;
	environments?: Array<string> | null;
	locales?: Array<PhraseLocalePreview> | null;
	tags?: Array<string> | null;
	state?: string | null;
	project?: PhraseProjectShort | null;
	created_at?: string | null;
	updated_at?: string | null;
};

export type PhraseReleasePreview = {
	id?: string | null;
	version?: number | null;
	app_min_version?: string | null;
	app_max_version?: string | null;
	description?: string | null;
	platforms?: Array<string> | null;
	environments?: Array<string> | null;
	locale_codes?: Array<string> | null;
	tags?: Array<string> | null;
	project?: PhraseProjectShort | null;
	created_at?: string | null;
	updated_at?: string | null;
};

export type PhraseReleaseTrigger = {
	id?: string | null;
	branch?: string | null;
	/** Cron schedule for the scheduler. Read more about the format of this field at https://en.wikipedia.org/wiki/Cron */
	cron_schedule?: string | null;
	/** Time zone for the scheduler */
	time_zone?: string | null;
	/** The next time a release will be created for this trigger */
	next_run_at?: string | null;
	app_min_version?: string | null;
	app_max_version?: string | null;
	locales?: Array<PhraseLocalePreview> | null;
	tags?: Array<string> | null;
	created_at?: string | null;
	updated_at?: string | null;
};

export type PhraseRepoSync = {
	id?: string | null;
	/** Optional custom display name for this repo sync. When null or blank, the sync is displayed using the associated project name. */
	name?: string | null;
	project?: PhraseProjectShort | null;
	provider?: string | null;
	enabled?: boolean | null;
	auto_import?: boolean | null;
	repo_name?: string | null;
	/** Branch used as the source of exports/PRs. May be `null` when the sync is configured to push directly to `base_branch`. */
	pr_branch?: string | null;
	created_at?: string | null;
	last_import_at?: string | null;
	last_export_at?: string | null;
	owner?: PhraseUserShort | null;
	/** Events that trigger an automatic export. Only present when the automatic export feature is enabled for the account. Possible values: `schedule` (runs on the configured schedule), `branch_merged` (runs when a branch is merged in the connected repository), `job_completed` (runs when a translation… */
	export_triggers?: Array<string> | null;
	/** Schedule configuration for automatic exports. Only present when the automatic export feature is enabled for the account. `null` when the `schedule` trigger is not active. */
	export_schedule?: {
		/** How often the export runs. `cron` means a fully custom cron expression is used (`cron_schedule` holds the raw expression). */
		frequency?: string | null;
		/** The underlying cron expression. Derived automatically from `frequency`, `time`, and day fields when using a named frequency; provided verbatim when `frequency` is `cron`. */
		cron_schedule?: string | null;
		/** IANA time zone name used to interpret the schedule. */
		time_zone?: string | null;
		/** When the next scheduled export will run, in UTC. */
		next_run_at?: string | null;
	} | null;
};

export type PhraseRepoSyncEvent = {
	id?: string | null;
	type?: string | null;
	created_at?: string | null;
	status?: string | null;
	/** When `true`, the sync was triggered automatically (for example by a Zero Touch Localization rule or an automation). When `false`, it was triggered manually. */
	automatic?: boolean | null;
	/** URL of the pull request created on export */
	pull_request_url?: string | null;
	/** **Deprecated.** Use `automatic` instead. Only present on import events. Indicates whether the import was triggered automatically. */
	auto_import?: boolean | null;
	/** List of error messages, in case of failure */
	errors?: Array<string> | null;
	/** The uploads associated with this import event, or `null` if no upload batch has been created yet. Each entry identifies a single file upload by its public code (`id`) and its current public state (`state`). Present on show responses only; absent from list responses. Possible `state` values:… */
	uploads?: Array<{
		/** The upload's public identifier (code). */
		id?: string | null;
		/** The upload's current public state. Multiple internal processing states are collapsed to `processing`; both internal error states are collapsed to `error`. */
		state?: string | null;
	}> | null;
};

export type PhraseScreenshot = {
	id?: string | null;
	name?: string | null;
	description?: string | null;
	screenshot_url?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
	markers_count?: number | null;
};

export type PhraseScreenshotMarker = {
	id?: string | null;
	/** Coordinates and size of the marker on the screenshot, in pixels. */
	presentation?: {
		x?: number | null;
		y?: number | null;
		w?: number | null;
		h?: number | null;
	} | null;
	/** Marker presentation style. The default value is `default`. */
	presentation_type?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
	translation_key?: PhraseTranslationKey | null;
};

export type PhraseSpace = {
	id?: string | null;
	name?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
	projects_count?: number | null;
	projects?: Array<PhraseProject> | null;
};

export type PhraseStyleguide = {
	id?: string | null;
	title?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
};

export type PhraseStyleguideDetails = PhraseStyleguide & {
	public_url?: string | null;
	audience?: string | null;
	target_audience?: string | null;
	grammatical_person?: string | null;
	vocabulary_type?: string | null;
	business?: string | null;
	company_branding?: string | null;
	formatting?: string | null;
	glossary_terms?: string | null;
	grammar_consistency?: string | null;
	literal_translation?: string | null;
	overall_tone?: string | null;
	samples?: string | null;
};

export type PhraseStyleguidePreview = {
	id?: string | null;
	title?: string | null;
};

export type PhraseTag = {
	name?: string | null;
	keys_count?: number | null;
	/** `true` when the tag was created automatically by the system (e.g. for jobs, uploads, or Figma attachments) rather than by a user. */
	system_tag?: boolean | null;
	created_at?: string | null;
	updated_at?: string | null;
};

export type PhraseTagWithStats = PhraseTag & {
	statistics?: Array<{
		locale?: PhraseLocalePreview | null;
		statistics?: {
			keys_total_count?: number | null;
			translations_completed_count?: number | null;
			translations_unverified_count?: number | null;
			keys_untranslated_count?: number | null;
		} | null;
	}> | null;
};

export type PhraseTeam = {
	id?: string | null;
	name?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
	projects?: Array<PhraseProject> | null;
	spaces?: Array<PhraseSpace> | null;
	users?: Array<PhraseUserPreview> | null;
};

export type PhraseTeamDetail = {
	id?: string | null;
	name?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
	projects?: Array<PhraseProject> | null;
	spaces?: Array<PhraseSpace> | null;
	users?: Array<PhraseUser> | null;
};

export type PhraseTeamShort = {
	id?: string | null;
	name?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
};

export type PhraseTranslation = {
	id?: string | null;
	content?: string | null;
	unverified?: boolean | null;
	excluded?: boolean | null;
	plural_suffix?: string | null;
	key?: PhraseKeyPreview | null;
	locale?: PhraseLocalePreview | null;
	placeholders?: Array<string> | null;
	state?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
	linked_translation?: {
		id?: string | null;
		content?: string | null;
	} | null;
};

export type PhraseTranslationDetails = PhraseTranslation & {
	user?: PhraseUserPreview | null;
	word_count?: number | null;
};

export type PhraseTranslationKey = {
	id?: string | null;
	name?: string | null;
	description?: string | null;
	name_hash?: string | null;
	plural?: boolean | null;
	use_ordinal_rules?: boolean | null;
	tags?: Array<string> | null;
	data_type?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
	/** Only returned by the list and search endpoints when `include_linked_keys=true` is passed. `null` means the key is not linked. */
	linked_key?: PhraseTranslationKeyLinkedKey | null;
};

export type PhraseTranslationKeyDetails = PhraseTranslationKey & {
	name_plural?: string | null;
	comments_count?: number | null;
	max_characters_allowed?: number | null;
	screenshot_url?: string | null;
	unformatted?: boolean | null;
	xml_space_preserve?: boolean | null;
	original_file?: string | null;
	format_value_type?: string | null;
	creator?: PhraseUserPreview | null;
	custom_metadata?: { [key: string]: string } | null;
};

/** Describes a key's role in a parent–child link relationship. */
export type PhraseTranslationKeyLinkedKey = {
	/** Whether this key is the parent or the child in the link relationship. */
	role?: string | null;
	parent?: PhraseTranslationKeyLinkedKeyParent | null;
	/** The number of linked child keys. Set for parent keys. */
	children_count?: number | null;
} | null;

/** The parent key's public identifier and name. Set for child keys. */
export type PhraseTranslationKeyLinkedKeyParent = {
	/** The parent key's public identifier (code). */
	id?: string | null;
	/** The parent key's name. */
	name?: string | null;
} | null;

export type PhraseTranslationOrder = {
	id?: string | null;
	name?: string | null;
	lsp?: string | null;
	amount_in_cents?: number | null;
	currency?: string | null;
	message?: string | null;
	state?: string | null;
	translation_type?: string | null;
	progress_percent?: number | null;
	source_locale?: PhraseLocalePreview | null;
	target_locales?: Array<PhraseLocalePreview> | null;
	/** Name of the tag whose keys are included in the order. */
	tag_name?: string | null;
	styleguide?: PhraseStyleguidePreview | null;
	unverify_translations_upon_delivery?: boolean | null;
	quality?: boolean | null;
	priority?: boolean | null;
	created_at?: string | null;
	updated_at?: string | null;
};

export type PhraseTranslationVersion = {
	id?: string | null;
	content?: string | null;
	plural_suffix?: string | null;
	key?: PhraseKeyPreview | null;
	locale?: PhraseLocalePreview | null;
	created_at?: string | null;
	updated_at?: string | null;
	changed_at?: string | null;
};

export type PhraseTranslationVersionWithUser = PhraseTranslationVersion & {
	user?: PhraseUserPreview | null;
};

export type PhraseUpload = {
	id?: string | null;
	filename?: string | null;
	format?: string | null;
	/** Processing state of the upload: `initialized`, `processing`, `success`, or `error`. `error` means processing failed — for example the file could not be parsed, or a provided `file_format` didn't match the file's actual content. Poll this field until it leaves `initialized`/`processing` to get… */
	state?: string | null;
	/** A user-facing message explaining why the upload failed, or `null` if the upload did not fail. This message is intended for display only. Its wording may change at any time and it should not be parsed or relied upon programmatically. */
	error_message?: string | null;
	/** Unique tag of the upload */
	tag?: string | null;
	/** List of tags that were assigned to the uploaded keys */
	tags?: Array<string> | null;
	/** The URL to the upload in Phrase Strings app. */
	url?: string | null;
	user?: PhraseUserPreview | null;
	summary?: {
		locales_created?: number | null;
		translation_keys_created?: number | null;
		translation_keys_updated?: number | null;
		/** The number of translation keys in the project that were not mentioned in the upload. Note: this field is not calculated (and shows 0) if the upload contains more than 100,000 keys. */
		translation_keys_unmentioned?: number | null;
		translations_created?: number | null;
		translations_updated?: number | null;
		tags_created?: number | null;
		translation_keys_ignored?: number | null;
		processed_translations?: number | null;
		upload_total_translations?: number | null;
	} | null;
	created_at?: string | null;
	updated_at?: string | null;
};

export type PhraseUser = {
	id?: string | null;
	username?: string | null;
	name?: string | null;
	position?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
};

export type PhraseUserPreview = {
	id?: string | null;
	username?: string | null;
	name?: string | null;
	gravatar_uid?: string | null;
};

export type PhraseUserShort = {
	id?: string | null;
	username?: string | null;
	name?: string | null;
	gravatar_uid?: string | null;
};

export type PhraseVariable = {
	name?: string | null;
	value?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
};

export type PhraseWebhook = {
	id?: string | null;
	callback_url?: string | null;
	description?: string | null;
	events?: Array<string> | null;
	active?: boolean | null;
	include_branches?: boolean | null;
	created_at?: string | null;
	updated_at?: string | null;
};

export type PhraseWebhookDelivery = {
	id?: string | null;
	webhook_id?: string | null;
	response_status_code?: number | null;
	delivered_at?: string | null;
	duration_ms?: number | null;
	created_at?: string | null;
	updated_at?: string | null;
};

export type PhraseOperationInputs = {
	'accounts.get': {
		/** ID */
		id: string;
	};
	'accounts.list': {
		/** Page number */
		page?: number;
		/** Limit on the number of objects to be returned, between 1 and 100. 25 by default */
		per_page?: number;
	};
	'accounts.locales.list': {
		/** ID */
		id: string;
		/** Page number */
		page?: number;
		/** Limit on the number of objects to be returned, between 1 and 100. 25 by default */
		per_page?: number;
	};
	'accounts.search': {
		/** Account ID */
		account_id: string;
		/** Search query */
		query?: string;
		/** Locale code */
		locale_code?: string;
		/** Page */
		page?: number;
		/** Number of results per page */
		per_page?: number;
		/** Limit the search to the given project codes. When omitted, the search spans every project the user can access in this account. */
		project_ids?: Array<string>;
	};
	'automationEvents.list': {
		/** Account ID */
		account_id: string;
		/** Page number */
		page?: number;
		/** Limit on the number of objects to be returned, between 1 and 100. 25 by default */
		per_page?: number;
		/** Filter events to a single automation by its ID. */
		automation_id?: string;
		/** Filter events by outcome state. Unrecognized values are ignored. */
		state?: 'success' | 'failure' | 'in_progress';
		/** Filter events by what triggered the automation run. Unrecognized values are ignored. */
		triggered_by?: 'manual' | 'schedule' | 'upload' | 'upload_batch';
		/** Filter events by project ID. Accepts a single ID or a comma-separated list of IDs. */
		project_id?: string;
		/** Filter events by one or more project IDs. */
		project_ids?: Array<string>;
		/** Return only events created after this ISO 8601 timestamp. Returns 400 if the value is not a valid date-time. */
		created_after?: string;
		/** Return only events created before this ISO 8601 timestamp. Returns 400 if the value is not a valid date-time. */
		created_before?: string;
	};
	'automations.activate': {
		/** Account ID */
		account_id: string;
		/** ID */
		id: string;
	};
	'automations.create': {
		/** Account ID */
		account_id: string;
		/** name of the automation */
		name: string;
		trigger: 'schedule' | 'upload';
		/** List of project IDs to associate with the automation. Providing more than one project ID requires the `advanced_job_automation` plan feature; accounts without this feature receive a 422 response with error field `project_ids`. */
		project_ids: Array<string>;
		/** id of job template that the automation uses to create jobs from */
		job_template_id?: string;
		/** Translation states used when selecting keys for a job. States are derived from associated translations, not the keys themselves. When review workflow is enabled, `ready_for_review` is internally treated as `translated`. */
		status_filters: Array<'unverified' | 'untranslated' | 'ready_for_review'>;
		/** used to filter which keys are added to jobs */
		tags?: Array<string>;
		/** along with time_zone, specifies when the scheduled automation is supposed to run */
		cron_schedule?: string;
		/** along with cron_schedule, specifies when the scheduled automation is supposed to run */
		time_zone?: string;
		/** User ID of the job owner that newly created jobs are assigned to. */
		job_owner_id?: string;
		/** When `true`, the automation only acts on locales that changed since its last run. Defaults to `false`. */
		include_only_updated_locales?: boolean;
		/** When true, the automation also runs against branches of the configured projects. The designated job owner must have permission to create jobs in branches for every configured project; otherwise the request is rejected with 403. */
		include_branches?: boolean;
	};
	'automations.deactivate': {
		/** Account ID */
		account_id: string;
		/** ID */
		id: string;
	};
	'automations.delete': {
		/** Account ID */
		account_id: string;
		/** ID */
		id: string;
	};
	'automations.get': {
		/** Account ID */
		account_id: string;
		/** ID */
		id: string;
	};
	'automations.list': {
		/** Account ID */
		account_id: string;
		/** Page number */
		page?: number;
		/** Limit on the number of objects to be returned, between 1 and 100. 25 by default */
		per_page?: number;
	};
	'automations.listEvents': {
		/** Account ID */
		account_id: string;
		/** ID */
		id: string;
		/** Page number */
		page?: number;
		/** Limit on the number of objects to be returned, between 1 and 100. 25 by default */
		per_page?: number;
		/** Filter events by outcome state. Unrecognized values are ignored. */
		state?: 'success' | 'failure' | 'in_progress';
		/** Filter events by what triggered the automation run. Unrecognized values are ignored. */
		triggered_by?: 'manual' | 'schedule' | 'upload' | 'upload_batch';
		/** Filter events by project ID. Accepts a single ID or a comma-separated list of IDs. */
		project_id?: string;
		/** Filter events by one or more project IDs. */
		project_ids?: Array<string>;
		/** Return only events created after this ISO 8601 timestamp. Returns 400 if the value is not a valid date-time. */
		created_after?: string;
		/** Return only events created before this ISO 8601 timestamp. Returns 400 if the value is not a valid date-time. */
		created_before?: string;
	};
	'automations.trigger': {
		/** Account ID */
		account_id: string;
		/** ID */
		id: string;
	};
	'automations.update': {
		/** Account ID */
		account_id: string;
		/** ID */
		id: string;
		/** name of the automation */
		name: string;
		trigger: 'schedule' | 'upload';
		/** List of project IDs to associate with the automation. Providing more than one project ID requires the `advanced_job_automation` plan feature; accounts without this feature receive a 422 response with error field `project_ids`. */
		project_ids: Array<string>;
		/** id of job template that the automation uses to create jobs from */
		job_template_id?: string;
		/** translation key statuses used to filter keys that are added to jobs */
		status_filters: Array<'unverified' | 'untranslated' | 'ready_for_review'>;
		/** used to filter which keys are added to jobs */
		tags?: Array<string>;
		/** along with time_zone, specifies when the scheduled automation is supposed to run */
		cron_schedule?: string;
		/** along with cron_schedule, specifies when the scheduled automation is supposed to run */
		time_zone?: string;
		/** User ID of the job owner that newly created jobs are assigned to. */
		job_owner_id?: string;
		/** When `true`, the automation only acts on locales that changed since its last run. */
		include_only_updated_locales?: boolean;
		/** When true, the automation also runs against branches of the configured projects. The designated job owner must have permission to create jobs in branches for every configured project; otherwise the request is rejected with 403. */
		include_branches?: boolean;
	};
	'blockedKeys.create': {
		/** Project ID */
		project_id: string;
		/** Blocked key name */
		name: string;
	};
	'blockedKeys.delete': {
		/** Project ID */
		project_id: string;
		/** ID */
		id: string;
	};
	'blockedKeys.get': {
		/** Project ID */
		project_id: string;
		/** ID */
		id: string;
	};
	'blockedKeys.list': {
		/** Project ID */
		project_id: string;
		/** Page number */
		page?: number;
		/** Limit on the number of objects to be returned, between 1 and 100. 25 by default */
		per_page?: number;
		/** specify the branch to use */
		branch?: string;
	};
	'blockedKeys.update': {
		/** Project ID */
		project_id: string;
		/** ID */
		id: string;
		/** Blocked key name */
		name?: string;
	};
	'branches.create': {
		/** Project ID */
		project_id: string;
		/** Name of the branch */
		name: string;
		/** Name of an existing branch to use as the base for the new branch. */
		base?: string;
	};
	'branches.createComparison': {
		/** Project ID */
		project_id: string;
		/** name */
		name: string;
		/** direction of comparison, possible values are sync or merge (only for v2 branches) */
		direction?: string;
	};
	'branches.delete': {
		/** Project ID */
		project_id: string;
		/** name */
		name: string;
	};
	'branches.get': {
		/** Project ID */
		project_id: string;
		/** name */
		name: string;
	};
	'branches.getComparison': {
		/** Project ID */
		project_id: string;
		/** name */
		name: string;
	};
	'branches.list': {
		/** Project ID */
		project_id: string;
		/** Page number */
		page?: number;
		/** Limit on the number of objects to be returned, between 1 and 100. 25 by default */
		per_page?: number;
	};
	'branches.merge': {
		/** Project ID */
		project_id: string;
		/** name */
		name: string;
		/** Conflict resolution strategy applied when the branch and its base have diverged. `use_main` keeps the values from the base branch; `use_branch` keeps the values from the branch being merged. */
		strategy?: 'use_main' | 'use_branch';
	};
	'branches.sync': {
		/** Project ID */
		project_id: string;
		/** name */
		name: string;
		/** Conflict resolution strategy applied when the branch and its base have diverged. `use_main` keeps the values from the base branch; `use_branch` keeps the values from this branch. */
		strategy?: 'use_main' | 'use_branch';
	};
	'branches.update': {
		/** Project ID */
		project_id: string;
		/** name */
		name: string;
	};
	'checkIssues.dismiss': {
		/** Project ID */
		project_id: string;
		/** Check Issue ID */
		id: string;
	};
	'checkIssues.list': {
		/** Project ID */
		project_id: string;
		/** Page number */
		page?: number;
		/** Limit on the number of objects to be returned, between 1 and 100. 25 by default */
		per_page?: number;
		/** Filter by state of the check issue. Can be one of: `active`, `solved`, `dismissed`, `all`. Defaults to `active`. */
		state?: 'active' | 'solved' | 'dismissed' | 'all';
		/** Filter by one or more locale IDs. */
		locale_ids?: Array<string>;
		/** Filter by one or more check names. Valid values are: - `translation_content_length` — the translation exceeds the maximum character limit configured for the key. - `translation_placeholder_usage` — the translation is missing placeholders present in the source, or contains unexpected ones. -… */
		check_names?: Array<
			| 'translation_content_length'
			| 'translation_placeholder_usage'
			| 'translation_glossary_usage'
		>;
		/** Return only check issues created on or after this ISO 8601 datetime. Returns 400 if the value is not a valid date-time. */
		created_since?: string;
	};
	'commentReactions.create': {
		/** Project ID */
		project_id: string;
		/** Translation Key ID */
		key_id: string;
		/** Comment ID */
		comment_id: string;
		/** specify the branch to use */
		branch?: string;
		/** specify the emoji for the reaction */
		emoji?: string;
	};
	'commentReactions.delete': {
		/** Project ID */
		project_id: string;
		/** Translation Key ID */
		key_id: string;
		/** Comment ID */
		comment_id: string;
		/** ID */
		id: string;
		/** specify the branch to use */
		branch?: string;
	};
	'commentReactions.get': {
		/** Project ID */
		project_id: string;
		/** Translation Key ID */
		key_id: string;
		/** Comment ID */
		comment_id: string;
		/** ID */
		id: string;
		/** specify the branch to use */
		branch?: string;
	};
	'commentReactions.list': {
		/** Project ID */
		project_id: string;
		/** Translation Key ID */
		key_id: string;
		/** Comment ID */
		comment_id: string;
		/** Page number */
		page?: number;
		/** Limit on the number of objects to be returned, between 1 and 100. 25 by default */
		per_page?: number;
		/** specify the branch to use */
		branch?: string;
	};
	'commentReplies.create': {
		/** Project ID */
		project_id: string;
		/** Translation Key ID */
		key_id: string;
		/** Comment ID */
		comment_id: string;
		/** Reply message body */
		message: string;
		/** Specify the branch to use */
		branch?: string;
	};
	'commentReplies.delete': {
		/** Project ID */
		project_id: string;
		/** Translation Key ID */
		key_id: string;
		/** Comment ID */
		comment_id: string;
		/** ID */
		id: string;
		/** specify the branch to use */
		branch?: string;
	};
	'commentReplies.get': {
		/** Project ID */
		project_id: string;
		/** Translation Key ID */
		key_id: string;
		/** Comment ID */
		comment_id: string;
		/** ID */
		id: string;
		/** specify the branch to use */
		branch?: string;
	};
	'commentReplies.list': {
		/** Project ID */
		project_id: string;
		/** Translation Key ID */
		key_id: string;
		/** Comment ID */
		comment_id: string;
		/** Page number */
		page?: number;
		/** Limit on the number of objects to be returned, between 1 and 100. 25 by default */
		per_page?: number;
		/** specify the branch to use */
		branch?: string;
		/** Search query for comment messages */
		query?: string;
		/** Specify the filter for the comments */
		filters?: Array<string>;
		/** Order direction. Can be one of: asc, desc. */
		order?: string;
	};
	'commentReplies.markRead': {
		/** Project ID */
		project_id: string;
		/** Translation Key ID */
		key_id: string;
		/** Comment ID */
		comment_id: string;
		/** ID */
		id: string;
		/** specify the branch to use */
		branch?: string;
	};
	'commentReplies.markUnread': {
		/** Project ID */
		project_id: string;
		/** Translation Key ID */
		key_id: string;
		/** Comment ID */
		comment_id: string;
		/** ID */
		id: string;
		/** specify the branch to use */
		branch?: string;
	};
	'comments.checkRead': {
		/** Project ID */
		project_id: string;
		/** Translation Key ID */
		key_id: string;
		/** ID */
		id: string;
		/** specify the branch to use */
		branch?: string;
	};
	'comments.create': {
		/** Project ID */
		project_id: string;
		/** Translation Key ID */
		key_id: string;
		/** Comment message */
		message: string;
		/** specify the branch to use */
		branch?: string;
		/** specify the locales for the comment */
		locale_ids?: Array<string>;
	};
	'comments.delete': {
		/** Project ID */
		project_id: string;
		/** Translation Key ID */
		key_id: string;
		/** ID */
		id: string;
		/** specify the branch to use */
		branch?: string;
	};
	'comments.get': {
		/** Project ID */
		project_id: string;
		/** Translation Key ID */
		key_id: string;
		/** ID */
		id: string;
		/** specify the branch to use */
		branch?: string;
	};
	'comments.list': {
		/** Project ID */
		project_id: string;
		/** Translation Key ID */
		key_id: string;
		/** Page number */
		page?: number;
		/** Limit on the number of objects to be returned, between 1 and 100. 25 by default */
		per_page?: number;
		/** specify the branch to use */
		branch?: string;
		/** Search query for comment messages */
		query?: string;
		/** Search comments by their assigned locales */
		locale_ids?: Array<string>;
		/** Specify the filter for the comments. Supported values are `read` and `unread`. Combine both to return all comments (read + unread) without filtering. */
		filters?: Array<'read' | 'unread'>;
		/** Order direction. Defaults to `desc`. Values other than `asc` and `desc` fall back to `desc`. */
		order?: 'asc' | 'desc';
	};
	'comments.markRead': {
		/** Project ID */
		project_id: string;
		/** Translation Key ID */
		key_id: string;
		/** ID */
		id: string;
		/** specify the branch to use */
		branch?: string;
	};
	'comments.markUnread': {
		/** Project ID */
		project_id: string;
		/** Translation Key ID */
		key_id: string;
		/** ID */
		id: string;
		/** specify the branch to use */
		branch?: string;
	};
	'comments.update': {
		/** Project ID */
		project_id: string;
		/** Translation Key ID */
		key_id: string;
		/** ID */
		id: string;
		/** specify the branch to use */
		branch?: string;
		/** Comment message */
		message?: string;
	};
	'customMetadataProperties.create': {
		/** Account ID */
		account_id: string;
		/** name of the property */
		name: string;
		data_type: PhraseCustomMetadataDataTypeInput;
		/** ids of projects that the property belongs to */
		project_ids?: Array<string>;
		/** description of property */
		description?: string;
		/** value options of property (only applies to single or multi select properties) */
		value_options?: Array<string>;
	};
	'customMetadataProperties.delete': {
		/** Account ID */
		account_id: string;
		/** ID */
		id: string;
	};
	'customMetadataProperties.get': {
		/** Account ID */
		account_id: string;
		/** ID */
		id: string;
	};
	'customMetadataProperties.list': {
		/** Account ID */
		account_id: string;
		/** Data Type of Custom Metadata Property */
		data_type?: PhraseCustomMetadataDataTypeInput;
		/** id of project that the properties belong to */
		project_id?: string;
		/** Page number */
		page?: number;
		/** Limit on the number of objects to be returned, between 1 and 100. 25 by default */
		per_page?: number;
		/** query to find a property by name */
		q?: string;
		/** Sort criteria. Can be one of: name, data_type, created_at. */
		sort?: string;
		/** Order direction. Can be one of: asc, desc. */
		order?: string;
	};
	'customMetadataProperties.update': {
		/** Account ID */
		account_id: string;
		/** ID */
		id: string;
		/** name of the property */
		name?: string;
		/** ids of projects that the property belongs to */
		project_ids?: Array<string>;
		/** description of property. Send an empty string or `null` to clear the value; omit the field to leave it unchanged. The Phrase CLI drops `null` values before sending, so use an empty string there. */
		description?: string | null;
		/** value options of property (only applies to single or multi select properties) */
		value_options?: Array<string>;
	};
	'distributions.create': {
		/** Account ID */
		account_id: string;
		/** Name of the distribution */
		name: string;
		/** Project id the distribution should be assigned to. */
		project_id: string;
		/** List of platforms the distribution should support. Valid values are: * `android` * `ios` * `flutter` * `i18next` * `rails` */
		platforms?: Array<string>;
		/** List of locale ids that will be part of distribution releases */
		locale_ids?: Array<string>;
		/** Additional formatting and render options. Only `enclose_in_cdata` is available for platform `android`. */
		format_options?: { [key: string]: string };
		/** Use fallback locale if there is no translation in the current locale. */
		fallback_locales_enabled?: boolean;
		/** Indicates whether to fallback to non regional locale when locale can not be found */
		fallback_to_non_regional_locale?: boolean;
		/** Indicates whether to fallback to projects default locale when locale can not be found */
		fallback_to_default_locale?: boolean;
		/** Use last reviewed instead of latest translation in a project */
		use_last_reviewed_version?: boolean;
	};
	'distributions.delete': {
		/** Account ID */
		account_id: string;
		/** ID */
		id: string;
	};
	'distributions.get': {
		/** Account ID */
		account_id: string;
		/** ID */
		id: string;
	};
	'distributions.list': {
		/** Account ID */
		account_id: string;
		/** Page number */
		page?: number;
		/** Limit on the number of objects to be returned, between 1 and 100. 25 by default */
		per_page?: number;
	};
	'distributions.update': {
		/** Account ID */
		account_id: string;
		/** ID */
		id: string;
		/** Name of the distribution */
		name?: string;
		/** Project id the distribution should be assigned to. */
		project_id?: string;
		/** List of platforms the distribution should support. */
		platforms?: Array<string>;
		/** List of locale ids that will be part of distribution releases */
		locale_ids?: Array<string>;
		/** Additional formatting and render options. Only `enclose_in_cdata` is available for platform `android`. */
		format_options?: { [key: string]: string };
		/** Use fallback locale if there is no translation in the current locale. */
		fallback_locales_enabled?: boolean;
		/** Indicates whether to fallback to non regional locale when locale can not be found */
		fallback_to_non_regional_locale?: boolean;
		/** Indicates whether to fallback to projects default locale when locale can not be found */
		fallback_to_default_locale?: boolean;
		/** Use last reviewed instead of latest translation in a project */
		use_last_reviewed_version?: boolean;
	};
	'documents.delete': {
		/** Project ID */
		project_id: string;
		/** ID */
		id: string;
	};
	'documents.list': {
		/** Project ID */
		project_id: string;
		/** Page number */
		page?: number;
		/** Limit on the number of objects to be returned, between 1 and 100. 25 by default */
		per_page?: number;
		/** Filter documents by name prefix. Returns documents whose name starts with the given value (case-insensitive). */
		q?: string;
	};
	'figmaAttachments.attachToKey': {
		/** Project ID */
		project_id: string;
		/** Figma attachment ID */
		figma_attachment_id: string;
		/** specify the branch to use */
		branch?: string;
		/** ID of the key to attach the Figma attachment to */
		id: string;
	};
	'figmaAttachments.create': {
		/** Project ID */
		project_id: string;
		/** specify the branch to use */
		branch?: string;
		/** specify the branch to use */
		bodyBranch?: string;
		/** Figma file url */
		url: string;
	};
	'figmaAttachments.delete': {
		/** Project ID */
		project_id: string;
		/** ID */
		id: string;
		/** specify the branch to use */
		branch?: string;
	};
	'figmaAttachments.detachFromKey': {
		/** Project ID */
		project_id: string;
		/** Figma attachment ID */
		figma_attachment_id: string;
		/** ID */
		id: string;
		/** specify the branch to use */
		branch?: string;
	};
	'figmaAttachments.get': {
		/** Project ID */
		project_id: string;
		/** ID */
		id: string;
		/** specify the branch to use */
		branch?: string;
	};
	'figmaAttachments.list': {
		/** Project ID */
		project_id: string;
		/** Page number */
		page?: number;
		/** Limit on the number of objects to be returned, between 1 and 100. 25 by default */
		per_page?: number;
		/** specify the branch to use */
		branch?: string;
	};
	'figmaAttachments.update': {
		/** Project ID */
		project_id: string;
		/** ID */
		id: string;
		/** specify the branch to use */
		branch?: string;
		/** specify the branch to use */
		bodyBranch?: string;
		/** Figma file url */
		url?: string;
	};
	'formats.list': Record<string, never>;
	'glossaries.create': {
		/** Account ID */
		account_id: string;
		/** Name of the glossary */
		name: string;
		/** List of project ids the glossary should be assigned to. */
		project_ids?: string;
		/** List of space ids the glossary should be assigned to. */
		space_ids?: Array<string>;
	};
	'glossaries.delete': {
		/** Account ID */
		account_id: string;
		/** ID */
		id: string;
	};
	'glossaries.get': {
		/** Account ID */
		account_id: string;
		/** ID */
		id: string;
	};
	'glossaries.list': {
		/** Account ID */
		account_id: string;
		/** Page number */
		page?: number;
		/** Limit on the number of objects to be returned, between 1 and 100. 25 by default */
		per_page?: number;
	};
	'glossaries.update': {
		/** Account ID */
		account_id: string;
		/** ID */
		id: string;
		/** Name of the glossary */
		name?: string;
		/** List of project ids the glossary should be assigned to. */
		project_ids?: string;
		/** List of space ids the glossary should be assigned to. */
		space_ids?: Array<string>;
	};
	'glossaryTermTranslations.create': {
		/** Account ID */
		account_id: string;
		/** Glossary ID */
		glossary_id: string;
		/** Term ID */
		term_id: string;
		/** Identifies the language for this translation */
		locale_code: string;
		/** The content of the translation */
		content: string;
	};
	'glossaryTermTranslations.delete': {
		/** Account ID */
		account_id: string;
		/** Glossary ID */
		glossary_id: string;
		/** Term ID */
		term_id: string;
		/** ID */
		id: string;
	};
	'glossaryTermTranslations.update': {
		/** Account ID */
		account_id: string;
		/** Glossary ID */
		glossary_id: string;
		/** Term ID */
		term_id: string;
		/** ID */
		id: string;
		/** Identifies the language for this translation */
		locale_code?: string;
		/** The content of the translation */
		content?: string;
	};
	'glossaryTerms.create': {
		/** Account ID */
		account_id: string;
		/** Glossary ID */
		glossary_id: string;
		/** Glossary term */
		term: string;
		/** Description of term */
		description?: string;
		/** Indicates whether the term should be used for all languages or can be translated */
		translatable?: boolean;
		/** Indicates whether the term is case sensitive */
		case_sensitive?: boolean;
	};
	'glossaryTerms.delete': {
		/** Account ID */
		account_id: string;
		/** Glossary ID */
		glossary_id: string;
		/** ID */
		id: string;
	};
	'glossaryTerms.get': {
		/** Account ID */
		account_id: string;
		/** Glossary ID */
		glossary_id: string;
		/** ID */
		id: string;
	};
	'glossaryTerms.list': {
		/** Account ID */
		account_id: string;
		/** Glossary ID */
		glossary_id: string;
		/** Page number */
		page?: number;
		/** Limit on the number of objects to be returned, between 1 and 100. 25 by default */
		per_page?: number;
	};
	'glossaryTerms.update': {
		/** Account ID */
		account_id: string;
		/** Glossary ID */
		glossary_id: string;
		/** ID */
		id: string;
		/** Glossary term */
		term?: string;
		/** Description of term. Send an empty string or `null` to clear the value; omit the field to leave it unchanged. The Phrase CLI drops `null` values before sending, so use an empty string there. */
		description?: string | null;
		/** Indicates whether the term should be used for all languages or can be translated */
		translatable?: boolean;
		/** Indicates whether the term is case sensitive */
		case_sensitive?: boolean;
	};
	'icu.buildSkeletons': {
		/** Source ICU message string to derive skeletons from. Mutually exclusive with `id`; exactly one of the two must be provided. */
		content?: string;
		/** Code of an existing translation to source content from. Mutually exclusive with `content`; exactly one of the two must be provided. Returns 404 when the translation does not exist. */
		id?: string;
		/** Locale codes for which to generate skeletons. The pluralization rules of each locale determine which plural forms appear in the output. */
		locale_codes?: Array<string>;
		/** When true, preserves the existing translation text in each plural form and adds any missing forms for the locale rather than stripping all literal content. */
		keep_content?: boolean;
		/** When true, includes the zero plural form in the generated skeleton for locales that support it. */
		zero_form_enabled?: boolean;
		/** Pluralization rule set to use when constructing skeletons. Pass `legacy` for pre-CLDR behaviour, or a CLDR version string such as `cldr48`. Defaults to the project's configured version when omitted. */
		cldr_version?: string;
	};
	'invitations.create': {
		/** Account ID */
		account_id: string;
		/** The email of the invited user. The `email` can not be updated once created. Create a new invitation for each unique email. */
		email: string;
		/** Invitiation role, can be any of Manager, Developer, Translator. */
		role: string;
		/** List of project ids the invited user has access to. */
		project_ids?: string;
		/** List of locale ids the invited user has access to. */
		locale_ids?: string;
		/** List of spaces the user is assigned to. */
		space_ids?: Array<string>;
		/** List of teams the user is assigned to. */
		team_ids?: Array<string>;
		/** List of default locales for the user. */
		default_locale_codes?: Array<string>;
		/** Additional permissions depending on invitation role. Available permissions are `create_upload` and `review_translations` */
		permissions?: { [key: string]: string };
	};
	'invitations.delete': {
		/** Account ID */
		account_id: string;
		/** ID */
		id: string;
	};
	'invitations.get': {
		/** Account ID */
		account_id: string;
		/** ID */
		id: string;
	};
	'invitations.list': {
		/** Account ID */
		account_id: string;
		/** Page number */
		page?: number;
		/** Limit on the number of objects to be returned, between 1 and 100. 25 by default */
		per_page?: number;
	};
	'invitations.resend': {
		/** Account ID */
		account_id: string;
		/** ID */
		id: string;
	};
	'invitations.update': {
		/** Account ID */
		account_id: string;
		/** ID */
		id: string;
		/** Invitiation role, can be any of Manager, Developer, Translator */
		role?: string;
		/** List of project ids the invited user has access to */
		project_ids?: string;
		/** List of locale ids the invited user has access to */
		locale_ids?: string;
		/** List of spaces the user is assigned to. */
		space_ids?: Array<string>;
		/** List of teams the user is assigned to. */
		team_ids?: Array<string>;
		/** List of default locales for the user. */
		default_locale_codes?: Array<string>;
		/** Additional permissions depending on invitation role. */
		permissions?: { [key: string]: string };
	};
	'invitations.updateProjectSettings': {
		/** Project ID */
		project_id: string;
		/** ID */
		id: string;
		/** Member role, can be any of of Manager, Developer, Translator */
		project_role?: string;
		/** List of locale ids the user has access to. */
		locale_ids?: Array<string>;
	};
	'jobAnnotations.delete': {
		/** Project ID */
		project_id: string;
		/** Branch to use */
		branch?: string;
		/** Job ID */
		job_id: string;
		/** Name of the annotation to delete. */
		id: string;
	};
	'jobAnnotations.list': {
		/** Project ID */
		project_id: string;
		/** Branch to use */
		branch?: string;
		/** Job ID */
		job_id: string;
	};
	'jobAnnotations.update': {
		/** Project ID */
		project_id: string;
		/** Job ID */
		job_id: string;
		/** Name of the annotation to set or update. */
		id: string;
		/** Annotation value */
		value?: string;
		/** Branch name of the job */
		branch?: string;
	};
	'jobComments.create': {
		/** Project ID */
		project_id: string;
		/** Job ID */
		job_id: string;
		/** Job comment message */
		message?: string;
		/** Branch name for the job */
		branch?: string;
	};
	'jobComments.delete': {
		/** Project ID */
		project_id: string;
		/** Job ID */
		job_id: string;
		/** ID */
		id: string;
		/** Branch to use */
		branch?: string;
	};
	'jobComments.get': {
		/** Project ID */
		project_id: string;
		/** Job ID */
		job_id: string;
		/** ID */
		id: string;
		/** Branch to use */
		branch?: string;
	};
	'jobComments.list': {
		/** Project ID */
		project_id: string;
		/** Job ID */
		job_id: string;
		/** Branch to use */
		branch?: string;
		/** Order direction. Can be one of: asc, desc. */
		order?: string;
	};
	'jobComments.update': {
		/** Project ID */
		project_id: string;
		/** Job ID */
		job_id: string;
		/** ID */
		id: string;
		/** Comment message */
		message?: string;
		/** Branch name for the job */
		branch?: string;
	};
	'jobLocaleAnnotations.delete': {
		/** Project ID */
		project_id: string;
		/** Branch to use */
		branch?: string;
		/** Job ID */
		job_id: string;
		/** Job Locale ID */
		job_locale_id: string;
		/** Name of the annotation to delete. */
		id: string;
	};
	'jobLocaleAnnotations.list': {
		/** Project ID */
		project_id: string;
		/** Branch to use */
		branch?: string;
		/** Job ID */
		job_id: string;
		/** Job Locale ID */
		job_locale_id: string;
	};
	'jobLocaleAnnotations.update': {
		/** Project ID */
		project_id: string;
		/** Job ID */
		job_id: string;
		/** Job Locale ID */
		job_locale_id: string;
		/** Name of the annotation to set or update. */
		id: string;
		/** Annotation value */
		value?: string;
		/** Branch name of the job */
		branch?: string;
	};
	'jobLocales.complete': {
		/** Project ID */
		project_id: string;
		/** Job ID */
		job_id: string;
		/** ID */
		id: string;
		/** specify the branch to use */
		branch?: string;
	};
	'jobLocales.completeReview': {
		/** Project ID */
		project_id: string;
		/** Job ID */
		job_id: string;
		/** ID */
		id: string;
		/** specify the branch to use */
		branch?: string;
	};
	'jobLocales.create': {
		/** Project ID */
		project_id: string;
		/** Job ID */
		job_id: string;
		/** specify the branch to use */
		branch?: string;
		/** ID of a locale to be added */
		locale_id: string;
		/** Array of user ids to be assigned to the job locale as translators */
		user_ids?: Array<string>;
		/** Array of reviewer ids to be assigned to the job locale as reviewers */
		reviewer_ids?: Array<string>;
		/** Array of team ids to be assigned to the job locale as translators */
		translator_team_ids?: Array<string>;
		/** Array of team ids to be assigned to the job locale as reviewers */
		reviewer_team_ids?: Array<string>;
	};
	'jobLocales.delete': {
		/** Project ID */
		project_id: string;
		/** Job ID */
		job_id: string;
		/** ID */
		id: string;
		/** Branch to use */
		branch?: string;
	};
	'jobLocales.get': {
		/** Project ID */
		project_id: string;
		/** Job ID */
		job_id: string;
		/** ID */
		id: string;
		/** Branch to use */
		branch?: string;
		/** Include job-locale annotations in the response */
		include_annotations?: boolean;
	};
	'jobLocales.list': {
		/** Project ID */
		project_id: string;
		/** Job ID */
		job_id: string;
		/** Page number */
		page?: number;
		/** Limit on the number of objects to be returned, between 1 and 100. 25 by default */
		per_page?: number;
		/** Branch to use */
		branch?: string;
		/** Include job-locale annotations in the response */
		include_annotations?: boolean;
	};
	'jobLocales.reopen': {
		/** Project ID */
		project_id: string;
		/** Job ID */
		job_id: string;
		/** ID */
		id: string;
		/** specify the branch to use */
		branch?: string;
	};
	'jobLocales.update': {
		/** Project ID */
		project_id: string;
		/** Job ID */
		job_id: string;
		/** ID */
		id: string;
		/** specify the branch to use */
		branch?: string;
		/** ID of a target locale to update */
		locale_id?: string;
		/** Array of user ids to be assigned to the job locale */
		user_ids?: Array<string>;
		/** Array of reviewer ids to be assigned to the job locale as reviewers */
		reviewer_ids?: Array<string>;
		/** Array of team ids to be assigned to the job locale as translators */
		translator_team_ids?: Array<string>;
		/** Array of team ids to be assigned to the job locale as reviewers */
		reviewer_team_ids?: Array<string>;
	};
	'jobTemplateLocales.create': {
		/** Project ID */
		project_id: string;
		/** Job Template ID */
		job_template_id: string;
		/** specify the branch to use */
		branch?: string;
		/** locale id */
		locale_id: string;
		/** Array of user ids to be assigned to the job template locale */
		user_ids?: Array<string>;
		/** Array of reviewer ids to be assigned to the job template locale */
		reviewer_ids?: Array<string>;
		/** Array of team ids to be assigned to the job locale as translators */
		translator_team_ids?: Array<string>;
		/** Array of team ids to be assigned to the job locale as reviewers */
		reviewer_team_ids?: Array<string>;
	};
	'jobTemplateLocales.delete': {
		/** Project ID */
		project_id: string;
		/** Job Template ID */
		job_template_id: string;
		/** Job Template Locale ID */
		job_template_locale_id: string;
		/** specify the branch to use */
		branch?: string;
	};
	'jobTemplateLocales.get': {
		/** Project ID */
		project_id: string;
		/** Job Template ID */
		job_template_id: string;
		/** Job Template Locale ID */
		job_template_locale_id: string;
		/** specify the branch to use */
		branch?: string;
	};
	'jobTemplateLocales.list': {
		/** Project ID */
		project_id: string;
		/** Job Template ID */
		job_template_id: string;
		/** Page number */
		page?: number;
		/** Limit on the number of objects to be returned, between 1 and 100. 25 by default */
		per_page?: number;
		/** specify the branch to use */
		branch?: string;
	};
	'jobTemplateLocales.update': {
		/** Project ID */
		project_id: string;
		/** Job Template ID */
		job_template_id: string;
		/** Job Template Locale ID */
		job_template_locale_id: string;
		/** specify the branch to use */
		branch?: string;
		/** locale id */
		locale_id?: string;
		/** Array of user ids to be assigned to the job template locale */
		user_ids?: Array<string>;
		/** Array of reviewer ids to be assigned to the job template locale */
		reviewer_ids?: Array<string>;
		/** Array of team ids to be assigned to the job locale as translators */
		translator_team_ids?: Array<string>;
		/** Array of team ids to be assigned to the job locale as reviewers */
		reviewer_team_ids?: Array<string>;
	};
	'jobTemplates.create': {
		/** Project ID */
		project_id: string;
		/** specify the branch to use */
		branch?: string;
		/** Job template name */
		name: string;
		/** Briefing for the translators */
		briefing?: string;
		/** Automatically translate the job using machine translation. */
		autotranslate?: boolean;
		/** Exclude linked child keys from jobs created from this template. Defaults to `false`. */
		exclude_linked_child_keys?: boolean;
		/** The API id of the source language. This locale will be set as source locale for the job template. If not provided, the project default locale will be used. */
		source_locale_id?: string;
		/** Code of the account member to set as the job template owner. The referenced user must also be a member of the project; passing the code of an account member who is not a project member returns a 404. When omitted or blank, no owner is pre-set; the user who creates a job from this template is… */
		owner_id?: string;
	};
	'jobTemplates.delete': {
		/** Project ID */
		project_id: string;
		/** ID */
		id: string;
		/** specify the branch to use */
		branch?: string;
	};
	'jobTemplates.get': {
		/** Project ID */
		project_id: string;
		/** ID */
		id: string;
		/** specify the branch to use */
		branch?: string;
	};
	'jobTemplates.list': {
		/** Project ID */
		project_id: string;
		/** Page number */
		page?: number;
		/** Limit on the number of objects to be returned, between 1 and 100. 25 by default */
		per_page?: number;
		/** specify the branch to use */
		branch?: string;
	};
	'jobTemplates.update': {
		/** Project ID */
		project_id: string;
		/** ID */
		id: string;
		/** specify the branch to use */
		branch?: string;
		/** Job template name */
		name: string;
		/** Briefing for the translators. Send an empty string or `null` to clear the value; omit the field to leave it unchanged. The Phrase CLI drops `null` values before sending, so use an empty string there. */
		briefing?: string | null;
		/** Automatically translate the job using machine translation. */
		autotranslate?: boolean;
		/** Exclude linked child keys from jobs created from this template. */
		exclude_linked_child_keys?: boolean;
		/** The API id of the source language. This locale will be set as source locale for the job template. If not provided, the project default locale will be used. */
		source_locale_id?: string;
		/** Code of the account member to set as the job template owner. The referenced user must also be a member of the project; passing the code of an account member who is not a project member returns a 404. Pass an empty string to clear a previously set owner; when blank, jobs created from this… */
		owner_id?: string;
	};
	'jobs.complete': {
		/** Project ID */
		project_id: string;
		/** ID */
		id: string;
		/** specify the branch to use */
		branch?: string;
	};
	'jobs.create': {
		/** Project ID */
		project_id: string;
		/** specify the branch to use */
		branch?: string;
		/** Job name */
		name: string;
		/** The API id of the source language */
		source_locale_id?: string;
		/** Briefing for the translators */
		briefing?: string;
		/** Date the job should be finished */
		due_date?: string | null;
		/** Date the review of the job should be finished. Must not be before `due_date`. */
		review_due_date?: string;
		/** URL to a ticket for this job (e.g. Jira, Trello) */
		ticket_url?: string;
		/** tags of keys that should be included within the job. *Note: a tag matches every key currently carrying that tag, not just the ones you just tagged. For example, if hundreds of pre-existing keys already share the tag `myUploadTag`, adding it here pulls in every one of them, not only the key you… */
		tags?: Array<string>;
		/** ids of keys that should be included within the job */
		translation_key_ids?: Array<string>;
		/** List of target locales for the job. Mutually exclusive with `job_template_id`. */
		target_locale_ids?: Array<string>;
		/** id of a job template you would like to model the created job after. Any manually added parameters will take preference over template attributes. Mutually exclusive with `target_locale_ids`. The calling user must have read access to the template; if the template exists but is not accessible, the… */
		job_template_id?: string;
		/** Automatically translate the job using machine translation. */
		autotranslate?: boolean;
		/** Exclude linked child keys from the job. While enabled, linked child keys cannot be added to the job. Defaults to `false`. */
		exclude_linked_child_keys?: boolean;
	};
	'jobs.delete': {
		/** Project ID */
		project_id: string;
		/** ID */
		id: string;
		/** specify the branch to use */
		branch?: string;
	};
	'jobs.get': {
		/** Project ID */
		project_id: string;
		/** ID */
		id: string;
		/** Branch to use */
		branch?: string;
		/** Include job-locale annotations in the response */
		include_annotations?: boolean;
		/** Omit translation keys in the response to reduce payload size for bigger jobs */
		omit_translation_keys?: boolean;
	};
	'jobs.keys.add': {
		/** Project ID */
		project_id: string;
		/** ID */
		id: string;
		/** specify the branch to use */
		branch?: string;
		/** ids of keys that should added to the job */
		translation_key_ids?: Array<string>;
	};
	'jobs.keys.remove': {
		/** Project ID */
		project_id: string;
		/** ID */
		id: string;
		/** specify the branch to use */
		branch?: string;
		/** ids of keys that should be deleted from the job */
		translation_key_ids: Array<string>;
	};
	'jobs.list': {
		/** Project ID */
		project_id: string;
		/** Page number */
		page?: number;
		/** Limit on the number of objects to be returned, between 1 and 100. 25 by default */
		per_page?: number;
		/** Branch to use */
		branch?: string;
		/** filter by user owning job */
		owned_by?: string;
		/** filter by user assigned to job */
		assigned_to?: string;
		/** filter by state of job; valid states are: `draft`, `in_progress`, `completed` */
		state?: string;
		/** Filter by multiple job states at once. Accepted values are the same as `state`. When supplied, `state` is ignored. Rejected with `400 Bad Request` if any value is unknown. */
		states?: Array<string>;
		/** Filter to jobs that include the translation key identified by this code (matches via the job's tags). */
		key_id?: string;
		/** filter by jobs updated since given date */
		updated_since?: string;
	};
	'jobs.listForAccount': {
		/** Account ID */
		account_id: string;
		/** Page number */
		page?: number;
		/** Limit on the number of objects to be returned, between 1 and 100. 25 by default */
		per_page?: number;
		/** filter by user owning job */
		owned_by?: string;
		/** filter by user assigned to job */
		assigned_to?: string;
		/** filter by state of job; valid states are: `draft`, `in_progress`, `completed` */
		state?: string;
		/** filter by jobs updated since given date */
		updated_since?: string;
	};
	'jobs.lock': {
		/** Project ID */
		project_id: string;
		/** ID */
		id: string;
		/** specify the branch to use */
		branch?: string;
	};
	'jobs.reopen': {
		/** Project ID */
		project_id: string;
		/** ID */
		id: string;
		/** specify the branch to use */
		branch?: string;
	};
	'jobs.start': {
		/** Project ID */
		project_id: string;
		/** ID */
		id: string;
		/** specify the branch to use */
		branch?: string;
	};
	'jobs.unlock': {
		/** Project ID */
		project_id: string;
		/** ID */
		id: string;
		/** specify the branch to use */
		branch?: string;
	};
	'jobs.update': {
		/** Project ID */
		project_id: string;
		/** ID */
		id: string;
		/** Branch to use */
		branch?: string;
		/** Job name */
		name?: string;
		/** Briefing for the translators. Send an empty string or `null` to clear the value; omit the field to leave it unchanged. The Phrase CLI drops `null` values before sending, so use an empty string there. */
		briefing?: string | null;
		/** Date the job should be finished */
		due_date?: string | null;
		/** Date the review of the job should be finished. Must not be before `due_date`. */
		review_due_date?: string;
		/** URL to a ticket for this job (e.g. Jira, Trello) Send an empty string or `null` to clear the value; omit the field to leave it unchanged. The Phrase CLI drops `null` values before sending, so use an empty string there. */
		ticket_url?: string | null;
		/** List of target locales for the job. */
		target_locale_ids?: Array<string>;
		/** Automatically translate the job using machine translation */
		autotranslate?: boolean;
		/** Exclude linked child keys from the job. When set to `true`, linked child keys already in the job are removed and none can be added while the option is enabled. */
		exclude_linked_child_keys?: boolean;
	};
	'keyFormatAnnotations.list': {
		/** Project ID */
		project_id: string;
		/** ID */
		id: string;
		/** Branch to use */
		branch?: string;
	};
	'keyLinks.create': {
		/** Project ID */
		project_id: string;
		/** Parent Translation Key ID */
		id: string;
		/** Codes of the keys to link as children. Pass an empty array to mark the parent key without linking any children. */
		child_key_ids: Array<string>;
	};
	'keyLinks.delete': {
		/** Project ID */
		project_id: string;
		/** Parent Translation Key ID */
		id: string;
		/** The ID of the child translation key to unlink from the parent. */
		child_key_id: string;
	};
	'keyLinks.deleteMany': {
		/** Project ID */
		project_id: string;
		/** Parent Translation Key ID */
		id: string;
		/** Codes of the child keys to unlink. Required when unlink_parent is false or omitted. Ignored when unlink_parent is true. */
		child_key_ids: Array<string>;
		/** When true, dissolves the entire linked-key group by unlinking all children and removing the group. The child_key_ids field is ignored when this is set to true. */
		unlink_parent?: boolean;
		/** Controls what happens to child key translation content after unlinking. keep_content (default) copies the parent translation into each child; remove_content clears each child translation. */
		strategy?: 'keep_content' | 'remove_content';
	};
	'keyLinks.list': {
		/** Project ID */
		project_id: string;
		/** Parent Translation Key ID */
		id: string;
	};
	'keys.create': {
		/** Project ID */
		project_id: string;
		/** specify the branch to use */
		branch?: string;
		/** Key name */
		name: string;
		/** Key description (usually includes contextual information for translators) */
		description?: string;
		/** Indicates whether key supports pluralization */
		plural?: boolean;
		/** Indicates whether key uses ordinal rules for pluralization */
		use_ordinal_rules?: boolean;
		/** Plural name for the key (used in some file formats, e.g. Gettext) */
		name_plural?: string;
		/** Type of the key. Can be one of the following: string, number, boolean, array, markdown. */
		data_type?: string;
		/** List of tags separated by comma to be associated with the key. */
		tags?: string;
		/** Max. number of characters translations for this key can have. */
		max_characters_allowed?: number;
		/** Screenshot/image for the key. This parameter is deprecated. Please use the Screenshots endpoint instead. */
		screenshot?: FileInput;
		/** Indicates whether the screenshot will be deleted. This parameter is deprecated. Please use the Screenshots endpoint instead. */
		remove_screenshot?: boolean;
		/** Indicates whether the key should be exported as "unformatted". Supported by Android XML and other formats. */
		unformatted?: boolean;
		/** Creates a translation in the default locale with the specified content */
		default_translation_content?: string;
		/** Indicates whether the key should be autotranslated to other locales based on the copy provided in `default_translation_content`. */
		autotranslate?: boolean;
		/** Indicates whether the key should be exported with "xml:space=preserve". Supported by several XML-based formats. */
		xml_space_preserve?: boolean;
		/** Original file attribute. Used in some formats, e.g. XLIFF. */
		original_file?: string;
		/** NSStringLocalizedFormatKey attribute. Used in .stringsdict format. */
		localized_format_string?: string;
		/** NSStringLocalizedFormatKey attribute. Used in .stringsdict format. */
		localized_format_key?: string;
		/** Custom metadata property name and value pairs to be associated with key. */
		custom_metadata?: Record<string, PhraseJsonValue>;
		/** Locales for which translations of this key are excluded from exports. Pass an empty array to clear exclusions. */
		excluded_in_locales?: Array<string>;
		/** Override of the value type for the key in the export. Most useful for formats like Android XML that distinguish string vs. plural resources. */
		format_value_type?: string;
	};
	'keys.delete': {
		/** Project ID */
		project_id: string;
		/** ID */
		id: string;
		/** specify the branch to use */
		branch?: string;
	};
	'keys.deleteMany': {
		/** Project ID */
		project_id: string;
		/** specify the branch to use */
		branch?: string;
		/** Specify a query to do broad search for keys by name (including wildcards). The following qualifiers are also supported in the search term: - `ids:key_id,...` for queries on a comma-separated list of ids - `name:key_name` for text queries on exact key names - spaces, commas, and colons need to be… */
		q: string;
		/** Locale used to determine the translation state of a key when filtering for untranslated or translated keys. */
		locale_id?: string;
	};
	'keys.exclude': {
		/** Project ID */
		project_id: string;
		/** specify the branch to use */
		branch?: string;
		/** Specify a query to do broad search for keys by name (including wildcards). The following qualifiers are also supported in the search term: - `ids:key_id,...` for queries on a comma-separated list of ids - `name:key_name` for text queries on exact key names - spaces, commas, and colons need to be… */
		q?: string;
		/** Exclude translations in locale */
		target_locale_id?: string;
		/** Tag or comma-separated list of tags to add to the matching collection of keys */
		tags?: string;
	};
	'keys.get': {
		/** Project ID */
		project_id: string;
		/** ID */
		id: string;
		/** specify the branch to use */
		branch?: string;
	};
	'keys.include': {
		/** Project ID */
		project_id: string;
		/** specify the branch to use */
		branch?: string;
		/** Specify a query to do broad search for keys by name (including wildcards). The following qualifiers are also supported in the search term: * `ids:key_id,...` for queries on a comma-separated list of ids * `name:key_name` for text queries on exact key names - spaces, commas, and colons need to be… */
		q?: string;
		/** Include translations in locale */
		target_locale_id?: string;
		/** Tag or comma-separated list of tags to add to the matching collection of keys */
		tags?: string;
	};
	'keys.list': {
		/** Project ID */
		project_id: string;
		/** Page number */
		page?: number;
		/** Limit on the number of objects to be returned, between 1 and 100. 25 by default */
		per_page?: number;
		/** specify the branch to use */
		branch?: string;
		/** Sort by field. Can be one of: name, created_at, updated_at. */
		sort?: string;
		/** Order direction. Can be one of: asc, desc. */
		order?: string;
		/** Specify a query to do broad search for keys by name (including wildcards). The following qualifiers are also supported in the search term: - `ids:key_id,...` for queries on a comma-separated list of ids - `name:key_name` for text queries on exact key names - spaces, commas, and colons need to be… */
		q?: string;
		/** Locale used to determine the translation state of a key when filtering for untranslated or translated keys. */
		locale_id?: string;
		/** When set to `true`, each key object in the response includes a `linked_key` field describing whether the key is a parent or child in a key-link relationship, and the number of children (for parent keys) or the parent's id and name (for child keys). Keys with no active link return `linked_key:… */
		include_linked_keys?: boolean;
	};
	'keys.search': {
		/** Project ID */
		project_id: string;
		/** Page number */
		page?: number;
		/** Limit on the number of objects to be returned, between 1 and 100. 25 by default */
		per_page?: number;
		/** When set to `true`, each key object in the response includes a `linked_key` field describing whether the key is a parent or child in a key-link relationship, and the number of children (for parent keys) or the parent's id and name (for child keys). Keys with no active link return `linked_key:… */
		include_linked_keys?: boolean;
		/** specify the branch to use */
		branch?: string;
		/** Sort by field. Can be one of: name, created_at, updated_at. */
		sort?: string;
		/** Order direction. Can be one of: asc, desc. */
		order?: string;
		/** Specify a query to do broad search for keys by name (including wildcards). The following qualifiers are also supported in the search term: * `ids:key_id,...` for queries on a comma-separated list of ids * `name:key_name,...` for text queries on a comma-seperated list of exact key names - spaces,… */
		q?: string;
		/** Locale used to determine the translation state of a key when filtering for untranslated or translated keys. */
		locale_id?: string;
	};
	'keys.tag': {
		/** Project ID */
		project_id: string;
		/** specify the branch to use */
		branch?: string;
		/** Specify a query to do broad search for keys by name (including wildcards). The following qualifiers are also supported in the search term: * `ids:key_id,...` for queries on a comma-separated list of ids * `name:key_name` for text queries on exact key names - spaces, commas, and colons need to be… */
		q?: string;
		/** Locale used to determine the translation state of a key when filtering for untranslated or translated keys. */
		locale_id?: string;
		/** Tag or comma-separated list of tags to add to the matching collection of keys */
		tags?: string;
	};
	'keys.untag': {
		/** Project ID */
		project_id: string;
		/** specify the branch to use */
		branch?: string;
		/** Specify a query to do broad search for keys by name (including wildcards). The following qualifiers are also supported in the search term: * `ids:key_id,...` for queries on a comma-separated list of ids * `name:key_name` for text queries on exact key names - spaces, commas, and colons need to be… */
		q?: string;
		/** Locale used to determine the translation state of a key when filtering for untranslated or translated keys. */
		locale_id?: string;
		/** Tag or comma-separated list of tags to remove from the matching collection of keys */
		tags?: string;
	};
	'keys.update': {
		/** Project ID */
		project_id: string;
		/** ID */
		id: string;
		/** specify the branch to use */
		branch?: string;
		/** Key name */
		name?: string;
		/** Key description (usually includes contextual information for translators). Send an empty string or `null` to clear the description; omit the field to leave it unchanged. The Phrase CLI drops `null` values before sending, so use an empty string there. */
		description?: string | null;
		/** Indicates whether key supports pluralization */
		plural?: boolean;
		/** Indicates whether key uses ordinal rules for pluralization */
		use_ordinal_rules?: boolean;
		/** Plural name for the key (used in some file formats, e.g. Gettext) Send an empty string or `null` to clear the value; omit the field to leave it unchanged. The Phrase CLI drops `null` values before sending, so use an empty string there. */
		name_plural?: string | null;
		/** Type of the key. Can be one of the following: string, number, boolean, array, markdown. */
		data_type?: string;
		/** List of tags separated by comma to be associated with the key. */
		tags?: string;
		/** Max. number of characters translations for this key can have. */
		max_characters_allowed?: number;
		/** Screenshot/image for the key. This parameter is deprecated. Please use the Screenshots endpoint instead. */
		screenshot?: FileInput;
		/** Indicates whether the screenshot will be deleted. This parameter is deprecated. Please use the Screenshots endpoint instead. */
		remove_screenshot?: boolean;
		/** Indicates whether the key should be exported as "unformatted". Supported by Android XML and other formats. */
		unformatted?: boolean;
		/** Indicates whether the key should be exported with "xml:space=preserve". Supported by several XML-based formats. */
		xml_space_preserve?: boolean;
		/** Original file attribute. Used in some formats, e.g. XLIFF. Send an empty string or `null` to clear the value; omit the field to leave it unchanged. The Phrase CLI drops `null` values before sending, so use an empty string there. */
		original_file?: string | null;
		/** NSStringLocalizedFormatKey attribute. Used in .stringsdict format. Send an empty string or `null` to clear the value; omit the field to leave it unchanged. The Phrase CLI drops `null` values before sending, so use an empty string there. */
		localized_format_string?: string | null;
		/** NSStringLocalizedFormatKey attribute. Used in .stringsdict format. Send an empty string or `null` to clear the value; omit the field to leave it unchanged. The Phrase CLI drops `null` values before sending, so use an empty string there. */
		localized_format_key?: string | null;
		/** Updates/Creates custom metadata property name and value pairs to be associated with key. If you want to delete a custom metadata property, you can set its value to null. If you want to update a custom metadata property, you can set its value to the new value. */
		custom_metadata?: Record<string, PhraseJsonValue> | null;
		/** Locales for which translations of this key are excluded from exports. Pass an empty array to clear exclusions. */
		excluded_in_locales?: Array<string>;
		/** Override of the value type for the key in the export. Most useful for formats like Android XML that distinguish string vs. plural resources. */
		format_value_type?: string;
	};
	'languages.list': Record<string, never>;
	'localeDownloads.create': {
		/** Project ID */
		project_id: string;
		/** Locale ID */
		locale_id: string;
		/** File format name. See the [format guide](https://support.phrase.com/hc/en-us/sections/6111343326364) for all supported file formats. */
		file_format: string;
		/** specify the branch to use */
		branch?: string;
		/** Limit results to keys tagged with a list of comma separated tag names. */
		tags?: string;
		/** Indicates whether keys without translations should be included in the output as well. */
		include_empty_translations?: boolean;
		/** Indicates whether zero forms should be included when empty in pluralized keys. */
		exclude_empty_zero_forms?: boolean;
		/** Include translated keys in the locale file. Use in combination with include_empty_translations to obtain only untranslated keys. */
		include_translated_keys?: boolean;
		/** Indicates whether [NOTRANSLATE] tags should be kept. */
		keep_notranslate_tags?: boolean;
		/** Additional formatting and render options. See the [format guide](https://support.phrase.com/hc/en-us/sections/6111343326364) for a list of options available for each format. Pass format options as a JSON object with key-value pairs corresponding to the option name and value. For example, to… */
		format_options?: Record<string, PhraseJsonValue>;
		/** Enforces a specific encoding on the file contents. Valid options are "UTF-8", "UTF-16" and "ISO-8859-1". */
		encoding?: string;
		/** if set to false unverified translations are excluded */
		include_unverified_translations?: boolean;
		/** If set to true the last reviewed version of a translation is used. This is only available if the review workflow is enabled for the project. */
		use_last_reviewed_version?: boolean;
		/** Locale IDs or locale names */
		locale_ids?: Array<string>;
		/** If a key has no translation in the locale being downloaded, the translation in the fallback locale will be used. Provide the ID of the locale that should be used as the fallback. Requires `include_empty_translations` to be set to `true` unless `fallback_for_unverified_translations` is also set… */
		fallback_locale_id?: string;
		/** If a key has no translation in the locale being downloaded, the translation in the fallback locale will be used. Fallback locale is defined in [locale's settings](/en/api/strings/locales/update-a-locale#body-fallback-locale-id). Requires `include_empty_translations` to be set to `true` unless… */
		use_locale_fallback?: boolean;
		/** If set to `true`, translations in a non-final state are replaced by the fallback locale's translation at export time. In the simple workflow, "non-final" means `unverified`. In the review workflow, it additionally includes `translated` (awaiting review). No stored translations are modified.… */
		fallback_for_unverified_translations?: boolean;
		/** Provides the source language of a corresponding job as the source language of the generated locale file. This parameter will be ignored unless used in combination with a `tag` parameter indicating a specific job. */
		source_locale_id?: string;
		/** Custom metadata filters. Provide the name of the metadata field and the value to filter by. Only keys with matching metadata will be included in the download. */
		custom_metadata_filters?: Record<string, PhraseJsonValue>;
		/** Download all translation keys, and remove the specified prefix where possible. Warning: this may create duplicate key names if other keys share the same name after the prefix is removed. */
		translation_key_prefix?: string;
		/** Only download translation keys containing the prefix specified by `translation_key_prefix`, and remove that prefix from the generated file. Requires `translation_key_prefix` to be set. */
		filter_by_prefix?: boolean;
		/** Only include translations and keys that have been updated since the given date. The date must be in ISO 8601 format (e.g., `2023-01-01T00:00:00Z`). */
		updated_since?: string;
	};
	'localeDownloads.get': {
		/** Project ID */
		project_id: string;
		/** Locale ID */
		locale_id: string;
		/** ID */
		id: string;
	};
	'locales.create': {
		/** Project ID */
		project_id: string;
		/** specify the branch to use */
		branch?: string;
		/** Locale name. Must be unique per project. */
		name: string;
		/** Locale ISO code. Unlike `name`, `code` is not required to be unique per project - creating a locale whose `code` duplicates an existing locale's `code` in the same project will succeed rather than error, resulting in two locales that share the same code. */
		code: string;
		/** Indicates whether locale is the default locale. If set to true, the previous default locale the project is no longer the default locale. */
		default?: boolean;
		/** Indicates whether locale is a main locale. Main locales are part of the [Verification System](https://support.phrase.com/hc/en-us/articles/5784094755484) feature. */
		main?: boolean;
		/** Indicates whether locale is a RTL (Right-to-Left) locale. */
		rtl?: boolean;
		/** Source locale. Can be the name or id of the locale. Preferred is id. */
		source_locale_id?: string;
		/** Fallback locale for empty translations. Can be a locale name or id. */
		fallback_locale_id?: string;
		/** Indicates that new translations for this locale should be marked as unverified. Part of the [Advanced Workflows](https://support.phrase.com/hc/en-us/articles/5784094755484) feature. */
		unverify_new_translations?: boolean;
		/** Indicates that updated translations for this locale should be marked as unverified. Part of the [Advanced Workflows](https://support.phrase.com/hc/en-us/articles/5784094755484) feature. */
		unverify_updated_translations?: boolean;
		/** Indicates that translations for this locale should be marked as unverified when the source language has been changed. */
		unverify_on_source_changes?: boolean;
		/** If set, translations for this locale will be fetched automatically, right after creation. */
		autotranslate?: boolean;
		/** Identifier of the Language AI profile to use for this locale. */
		language_ai_profile?: string;
	};
	'locales.delete': {
		/** Project ID */
		project_id: string;
		/** Locale ID or locale name */
		id: string;
		/** specify the branch to use */
		branch?: string;
	};
	'locales.download': {
		/** Project ID */
		project_id: string;
		/** Locale ID or locale name */
		id: string;
		/** specify the branch to use */
		branch?: string;
		/** File format name. See the [format guide](https://support.phrase.com/hc/en-us/sections/6111343326364) for all supported file formats. */
		file_format?: string;
		/** Limit results to keys tagged with a list of comma separated tag names. */
		tags?: string;
		/** Limit download to tagged keys. This parameter is deprecated. Please use the "tags" parameter instead */
		tag?: string;
		/** Indicates whether keys without translations should be included in the output as well. */
		include_empty_translations?: boolean;
		/** Indicates whether zero forms should be included when empty in pluralized keys. */
		exclude_empty_zero_forms?: boolean;
		/** Include translated keys in the locale file. Use in combination with include_empty_translations to obtain only untranslated keys. */
		include_translated_keys?: boolean;
		/** Indicates whether [NOTRANSLATE] tags should be kept. */
		keep_notranslate_tags?: boolean;
		/** This option is obsolete. Projects that were created on or after Nov 29th 2019 or that did not contain emoji by then will not require this flag any longer since emoji are now supported natively. */
		convert_emoji?: boolean;
		/** Additional formatting and render options. See the [format guide](https://support.phrase.com/hc/en-us/sections/6111343326364) for a list of options available for each format. Specify format options like this: `...&format_options[foo]=bar` */
		format_options?: Record<string, PhraseJsonValue>;
		/** Enforces a specific encoding on the file contents. Valid options are "UTF-8", "UTF-16" and "ISO-8859-1". */
		encoding?: string;
		/** Indicates whether the locale file should skip all unverified translations. This parameter is deprecated and should be replaced with `include_unverified_translations`. */
		skip_unverified_translations?: boolean;
		/** if set to false unverified translations are excluded */
		include_unverified_translations?: boolean;
		/** If set to true the last reviewed version of a translation is used. This is only available if the review workflow is enabled for the project. */
		use_last_reviewed_version?: boolean;
		/** If a key has no translation in the locale being downloaded, the translation in the fallback locale will be used. Provide the ID of the locale that should be used as the fallback. Requires `include_empty_translations` to be set to `true` unless `fallback_for_unverified_translations` is also set… */
		fallback_locale_id?: string;
		/** If a key has no translation in the locale being downloaded, the translation in the fallback locale will be used. Fallback locale is defined in [locale's settings](/en/api/strings/locales/update-a-locale#body-fallback-locale-id). Requires `include_empty_translations` to be set to `true` unless… */
		use_locale_fallback?: boolean;
		/** If set to `true`, translations in a non-final state are replaced by the fallback locale's translation at export time. In the simple workflow, "non-final" means `unverified`. In the review workflow, it additionally includes `translated` (awaiting review). No stored translations are modified.… */
		fallback_for_unverified_translations?: boolean;
		/** Provides the source language of a corresponding job as the source language of the generated locale file. This parameter will be ignored unless used in combination with a `tag` parameter indicating a specific job. */
		source_locale_id?: string;
		/** Download all translation keys, and remove the specified prefix where possible. Warning: this may create duplicate key names if other keys share the same name after the prefix is removed. */
		translation_key_prefix?: string;
		/** Only download translation keys containing the prefix specified by `translation_key_prefix`, and remove that prefix from the generated file. Requires `translation_key_prefix` to be set. */
		filter_by_prefix?: boolean;
		/** Custom metadata filters. Provide the name of the metadata field and the value to filter by. Only keys with matching metadata will be included in the download. */
		custom_metadata_filters?: Record<string, PhraseJsonValue>;
		/** Locale IDs or locale names */
		locale_ids?: Array<string>;
		/** Only include translations and keys that have been updated since the given date. The date must be in ISO 8601 format (e.g., `2023-01-01T00:00:00Z`). */
		updated_since?: string;
	};
	'locales.get': {
		/** Project ID */
		project_id: string;
		/** Locale ID or locale name */
		id: string;
		/** specify the branch to use */
		branch?: string;
	};
	'locales.list': {
		/** Project ID */
		project_id: string;
		/** Page number */
		page?: number;
		/** Limit on the number of objects to be returned, between 1 and 100. 25 by default */
		per_page?: number;
		/** Sort locales. Valid options are "name_asc", "name_desc", "default_asc", "default_desc". */
		sort_by?: string;
		/** specify the branch to use */
		branch?: string;
		/** Specify a query to filter locales. Currently supports `name` argument, filtering only locales with names starting with the given string. */
		q?: string;
	};
	'locales.update': {
		/** Project ID */
		project_id: string;
		/** Locale ID or locale name */
		id: string;
		/** specify the branch to use */
		branch?: string;
		/** Locale name */
		name?: string;
		/** Locale ISO code */
		code?: string;
		/** Indicates whether locale is the default locale. If set to true, the previous default locale the project is no longer the default locale. */
		default?: boolean;
		/** Indicates whether locale is a main locale. Main locales are part of the [Verification System](https://support.phrase.com/hc/en-us/articles/5784094755484) feature. */
		main?: boolean;
		/** Indicates whether locale is a RTL (Right-to-Left) locale. */
		rtl?: boolean;
		/** Source locale. Can be the name or id of the locale. Preferred is id. */
		source_locale_id?: string;
		/** Fallback locale for empty translations. Can be a locale name or id. Send an empty string or `null` to clear the value; omit the field to leave it unchanged. The Phrase CLI drops `null` values before sending, so use an empty string there. */
		fallback_locale_id?: string | null;
		/** Indicates that new translations for this locale should be marked as unverified. Part of the [Advanced Workflows](https://support.phrase.com/hc/en-us/articles/5784094755484) feature. */
		unverify_new_translations?: boolean;
		/** Indicates that updated translations for this locale should be marked as unverified. Part of the [Advanced Workflows](https://support.phrase.com/hc/en-us/articles/5784094755484) feature. */
		unverify_updated_translations?: boolean;
		/** Indicates that translations for this locale should be marked as unverified when the source language has been changed. */
		unverify_on_source_changes?: boolean;
		/** If set, translations for this locale will be fetched automatically, right after creation. */
		autotranslate?: boolean;
		/** Identifier of the Language AI profile to use for this locale. Send an empty string or `null` to clear the value; omit the field to leave it unchanged. The Phrase CLI drops `null` values before sending, so use an empty string there. */
		language_ai_profile?: string | null;
	};
	'machineTranslationMappings.create': {
		/** Account ID */
		account_id: string;
		/** The locale code of the source language (e.g. "en"). */
		source_locale_code: string;
		/** The locale code of the target language (e.g. "de"). Must differ from source_locale_code. */
		target_locale_code: string;
		/** The machine translation service to use for this locale pair. Must be a service enabled for the account. */
		service: string;
	};
	'machineTranslationMappings.delete': {
		/** Account ID */
		account_id: string;
		/** The locale code of the source language of the mapping to delete. */
		source_locale_code: string;
		/** The locale code of the target language of the mapping to delete. */
		target_locale_code: string;
	};
	'machineTranslationSettings.get': {
		/** Account ID */
		account_id: string;
	};
	'machineTranslationSettings.update': {
		/** Account ID */
		account_id: string;
		/** The machine translation engine to use as the account default. Supported values: language_ai_translate, aita_translate, microsoft_translate, google_translate, amazon_translate. Pass null or an empty string to reset to the plan default. */
		default_service?: string | null;
	};
	'members.delete': {
		/** Account ID */
		account_id: string;
		/** ID */
		id: string;
	};
	'members.get': {
		/** Account ID */
		account_id: string;
		/** ID */
		id: string;
	};
	'members.list': {
		/** Account ID */
		account_id: string;
		/** Page number */
		page?: number;
		/** Limit on the number of objects to be returned, between 1 and 100. 25 by default */
		per_page?: number;
	};
	'members.listForProject': {
		/** Project ID */
		project_id: string;
		/** Specify a query to search for members by name or email (including wildcards). */
		q?: string;
		/** Filter members to those assigned to the job identified by this id. */
		job_id?: string;
		/** Page number */
		page?: number;
		/** Limit on the number of objects to be returned, between 1 and 100. 25 by default */
		per_page?: number;
	};
	'members.update': {
		/** Account ID */
		account_id: string;
		/** ID */
		id: string;
		/** Update strategy, can be any of set, add, remove. If provided, it will set, add or remove given spaces, projects and locale ids from users access list. */
		strategy?: string;
		/** Member role, can be any of of Admin, ProjectManager, Developer, Designer, Translator */
		role?: string;
		/** List of project ids the user has access to. */
		project_ids?: string;
		/** List of locale ids the user has access to. This is project-scoped and must be paired with `project_ids` (and `strategy`) to take effect; it does not grant account-wide language access. */
		locale_ids?: string;
		/** List of default locales for the user, applied across all of the user's projects. This is the account-level field corresponding to "Language access" in the translator profile UI. */
		default_locale_codes?: Array<string>;
		/** List of spaces the user is assigned to. */
		space_ids?: Array<string>;
		/** Additional permissions depending on member role. Available permissions are `create_upload` and `review_translations` */
		permissions?: { [key: string]: string };
	};
	'members.updateProjectSettings': {
		/** Project ID */
		project_id: string;
		/** ID */
		id: string;
		/** Member role, can be any of of Manager, Developer, Translator */
		project_role?: string;
		/** List of locale ids the user has access to. */
		locale_ids?: Array<string>;
	};
	'notificationGroups.list': {
		/** Page number */
		page?: number;
		/** Limit on the number of objects to be returned, between 1 and 100. 25 by default */
		per_page?: number;
	};
	'notificationGroups.markAllRead': Record<string, never>;
	'notificationGroups.markRead': {
		/** ID */
		id: string;
	};
	'notifications.get': {
		/** ID */
		id: string;
	};
	'notifications.list': {
		/** Page number */
		page?: number;
		/** Limit on the number of objects to be returned, between 1 and 100. 25 by default */
		per_page?: number;
		/** Include only unseen notifications */
		unseen?: boolean;
		/** Restrict the results to notifications created within the last N days. Coerced to integer; non-numeric values resolve to 0 (returning nothing). */
		last_days?: number;
	};
	'notifications.markAllRead': Record<string, never>;
	'orders.confirm': {
		/** Project ID */
		project_id: string;
		/** ID */
		id: string;
		/** specify the branch to use */
		branch?: string;
	};
	'orders.create': {
		/** Project ID */
		project_id: string;
		/** specify the branch to use */
		branch?: string;
		/** the name of the order, default name is: Translation order from 'current datetime' */
		name: string;
		/** Name of the LSP that should process this order. Can be one of gengo, textmaster. */
		lsp: string;
		/** Source locale for the order. Can be the name or id of the source locale. Preferred is id. */
		source_locale_id?: string;
		/** List of target locales you want the source content translate to. Can be the name or id of the target locales. Preferred is id. */
		target_locale_ids?: Array<string>;
		/** Name of the quality level, availability depends on the LSP. Can be one of: standard, pro (for orders processed by Gengo) and one of regular, premium, enterprise (for orders processed by TextMaster) */
		translation_type?: string;
		/** Tag you want to order translations for. */
		tag?: string;
		/** Message that is displayed to the translators for description. */
		message?: string;
		/** Style guide for translators to be sent with the order. */
		styleguide_id?: string;
		/** Unverify translations upon delivery. */
		unverify_translations_upon_delivery?: boolean;
		/** Order translations for keys with untranslated content in the selected target locales. */
		include_untranslated_keys?: boolean;
		/** Order translations for keys with unverified content in the selected target locales. */
		include_unverified_translations?: boolean;
		/** Category to use (required for orders processed by TextMaster). */
		category?: string;
		/** Extra proofreading option to ensure consistency in vocabulary and style. Only available for orders processed by TextMaster. */
		quality?: boolean;
		/** Indicates whether the priority option should be ordered which decreases turnaround time by 30%. Available only for orders processed by TextMaster. */
		priority?: boolean;
	};
	'orders.delete': {
		/** Project ID */
		project_id: string;
		/** ID */
		id: string;
		/** specify the branch to use */
		branch?: string;
	};
	'orders.get': {
		/** Project ID */
		project_id: string;
		/** ID */
		id: string;
		/** specify the branch to use */
		branch?: string;
	};
	'orders.list': {
		/** Project ID */
		project_id: string;
		/** Page number */
		page?: number;
		/** Limit on the number of objects to be returned, between 1 and 100. 25 by default */
		per_page?: number;
		/** specify the branch to use */
		branch?: string;
		/** Filter the result to orders that include the given translation. When supplied with a translation code that does not exist, an empty list is returned. */
		translation_id?: string;
	};
	'organizationJobTemplateLocales.create': {
		/** Account ID */
		account_id: string;
		/** Job Template ID */
		job_template_id: string;
		/** locale name */
		locale_name: string;
		/** locale code */
		locale_code: string;
		/** Array of user ids to be assigned to the job template locale */
		user_ids?: Array<string>;
		/** Array of reviewer ids to be assigned to the job template locale */
		reviewer_ids?: Array<string>;
		/** Array of team ids to be assigned to the job locale as translators */
		translator_team_ids?: Array<string>;
		/** Array of team ids to be assigned to the job locale as reviewers */
		reviewer_team_ids?: Array<string>;
	};
	'organizationJobTemplateLocales.delete': {
		/** Account ID */
		account_id: string;
		/** Job Template ID */
		job_template_id: string;
		/** Job Template Locale ID */
		job_template_locale_id: string;
	};
	'organizationJobTemplateLocales.get': {
		/** Account ID */
		account_id: string;
		/** Job Template ID */
		job_template_id: string;
		/** Job Template Locale ID */
		job_template_locale_id: string;
	};
	'organizationJobTemplateLocales.list': {
		/** Account ID */
		account_id: string;
		/** Job Template ID */
		job_template_id: string;
		/** Page number */
		page?: number;
		/** Limit on the number of objects to be returned, between 1 and 100. 25 by default */
		per_page?: number;
	};
	'organizationJobTemplateLocales.update': {
		/** Account ID */
		account_id: string;
		/** Job Template ID */
		job_template_id: string;
		/** Job Template Locale ID */
		job_template_locale_id: string;
		/** locale name */
		locale_name?: string;
		/** locale code */
		locale_code?: string;
		/** Array of user ids to be assigned to the job template locale */
		user_ids?: Array<string>;
		/** Array of reviewer ids to be assigned to the job template locale */
		reviewer_ids?: Array<string>;
		/** Array of team ids to be assigned to the job locale as translators */
		translator_team_ids?: Array<string>;
		/** Array of team ids to be assigned to the job locale as reviewers */
		reviewer_team_ids?: Array<string>;
	};
	'organizationJobTemplates.create': {
		/** Account ID */
		account_id: string;
		/** Job template name */
		name: string;
		/** Briefing for the translators */
		briefing?: string;
		/** Automatically translate the job using machine translation. */
		autotranslate?: boolean;
		/** Exclude linked child keys from jobs created from this template. Defaults to `false`. */
		exclude_linked_child_keys?: boolean;
		/** Code of the account member to set as the job template owner. When omitted or blank, no owner is pre-set; the user who creates a job from this template is assigned as its owner at job-creation time. */
		owner_id?: string;
	};
	'organizationJobTemplates.delete': {
		/** Account ID */
		account_id: string;
		/** ID */
		id: string;
	};
	'organizationJobTemplates.get': {
		/** Account ID */
		account_id: string;
		/** ID */
		id: string;
	};
	'organizationJobTemplates.list': {
		/** Account ID */
		account_id: string;
		/** Page number */
		page?: number;
		/** Limit on the number of objects to be returned, between 1 and 100. 25 by default */
		per_page?: number;
	};
	'organizationJobTemplates.update': {
		/** Account ID */
		account_id: string;
		/** ID */
		id: string;
		/** Job template name */
		name: string;
		/** Briefing for the translators. Send an empty string or `null` to clear the value; omit the field to leave it unchanged. The Phrase CLI drops `null` values before sending, so use an empty string there. */
		briefing?: string | null;
		/** Automatically translate the job using machine translation. */
		autotranslate?: boolean;
		/** Exclude linked child keys from jobs created from this template. */
		exclude_linked_child_keys?: boolean;
		/** Code of the account member to set as the job template owner. Pass an empty string to clear a previously set owner; when blank, the owner is set to null and jobs created from this template will default to assigning the job creator as owner. */
		owner_id?: string | null;
	};
	'preTranslations.create': {
		/** Project ID */
		project_id: string;
		/** Resource type to pre-translate. */
		translatable_type?: 'locale' | 'job' | 'translation_key' | 'upload';
		/** ID of the targeted resource: locale ID for `locale`, job ID for `job`, key ID for `translation_key`, upload ID for `upload`. */
		translatable_id?: string;
	};
	'preTranslations.get': {
		/** Project ID */
		project_id: string;
		/** ID */
		id: string;
	};
	'preTranslations.list': {
		/** Project ID */
		project_id: string;
		/** Page number */
		page?: number;
		/** Limit on the number of objects to be returned, between 1 and 100. 25 by default */
		per_page?: number;
	};
	'projectNotes.delete': {
		/** Project ID */
		project_id: string;
		/** Branch to use */
		branch?: string;
	};
	'projectNotes.get': {
		/** Project ID */
		project_id: string;
		/** Branch to use */
		branch?: string;
	};
	'projectNotes.update': {
		/** Project ID */
		project_id: string;
		/** Branch to use */
		branch?: string;
		/** Markdown content for the project note (max 65,535 characters). */
		body: string;
	};
	'projects.create': {
		/** Name of the project */
		name: string;
		/** Main file format specified by its API Extension name. Used for locale downloads if no format is specified. For API Extension names of available file formats see [Format Guide](https://support.phrase.com/hc/en-us/sections/6111343326364) or our [Formats API… */
		main_format?: string;
		/** (Optional) Main technology stack used in the project. It affects for example the suggested placeholder style. Predefined values include: `Ruby`, `JavaScript`, `AngularJS`, `React`, `iOS`, `Android`, `Python`, `PHP`, `Java`, `Go`, `Windows Phone`, `Rails`, `Node.js`, `.NET`, `Django`, `Symfony`,… */
		media?: string;
		/** Indicates whether the project should share the account's translation memory */
		shares_translation_memory?: boolean;
		/** List of TMS translation memory IDs, used to provide reference translations for the AI translation agent. */
		tm_ids?: Array<string>;
		/** List of TMS term base IDs, used to ensure consistent terminology for the AI translation agent. */
		term_base_ids?: Array<string>;
		/** Image to identify the project */
		project_image?: FileInput;
		/** Indicates whether the project image should be deleted. */
		remove_project_image?: boolean;
		/** Account ID to specify the actual account the project should be created in. Required if the requesting user is a member of multiple accounts. */
		account_id?: string;
		/** (Optional) User ID of the point of contact for the project. */
		point_of_contact?: string;
		/** When a source project ID is given, a clone of that project will be created, including all locales, keys and translations as well as the main project settings if they are not defined otherwise through the params. */
		source_project_id?: string;
		/** (Optional) Review Workflow. "simple" / "review". [Read more](https://support.phrase.com/hc/en-us/articles/5784094755484) */
		workflow?: string;
		/** (Optional) Enable machine translation support in the project. Required for Pre-Translation */
		machine_translation_enabled?: boolean;
		/** (Optional) Enable branching in the project */
		enable_branching?: boolean;
		/** (Optional) Protect the master branch in project where branching is enabled */
		protect_master_branch?: boolean;
		/** (Optional) Otherwise, translators are not allowed to edit translations other than strings */
		enable_all_data_type_translation_keys_for_translators?: boolean;
		/** (Optional) We can validate and highlight your ICU messages. [Read more](https://support.phrase.com/hc/en-us/articles/5822319545116) */
		enable_icu_message_format?: boolean;
		/** (Optional) Displays the input fields for the 'ZERO' plural form for every key as well although only some languages require the 'ZERO' explicitly. */
		zero_plural_form_enabled?: boolean;
		/** (Optional) Autopilot, requires machine_translation_enabled. [Read more](https://support.phrase.com/hc/en-us/articles/5822187934364) */
		autotranslate_enabled?: boolean;
		/** (Optional) Requires autotranslate_enabled to be true */
		autotranslate_check_new_translation_keys?: boolean;
		/** (Optional) Requires autotranslate_enabled to be true */
		autotranslate_check_new_uploads?: boolean;
		/** (Optional) Requires autotranslate_enabled to be true */
		autotranslate_check_new_locales?: boolean;
		/** (Optional) Requires autotranslate_enabled to be true */
		autotranslate_mark_as_unverified?: boolean;
		/** (Optional) Requires autotranslate_enabled to be true */
		autotranslate_use_machine_translation?: boolean;
		/** (Optional) Requires autotranslate_enabled to be true */
		autotranslate_use_translation_memory?: boolean;
		/** (Optional) Requires autotranslate_enabled to be true */
		autotranslate_overwrite_unverified_translations?: boolean;
		/** (Optional) When enabled, the fallback locale's translation is used on export for unverified translations in addition to empty ones. Requires a fallback locale to be configured on the locale. */
		fallback_for_unverified_translations?: boolean;
		/** (Optional) Enable autocomplete-job behavior so that newly created keys and locales are automatically added to in-progress jobs. */
		autocomplete_job_enabled?: boolean;
		/** (Optional) When enabled, translations are locked once a job moves into review. */
		job_locking_enabled?: boolean;
		/** (Optional) Enable Smart Suggest for the project. Defaults to `true` when omitted. */
		smart_suggest_enabled?: boolean;
		/** (Optional) Allow Smart Suggest to source suggestions from the project glossary. Defaults to `true` when omitted. */
		smart_suggest_use_glossary?: boolean;
		/** (Optional) Allow Smart Suggest to source suggestions from machine translation. Defaults to `true` when omitted. */
		smart_suggest_use_machine_translation?: boolean;
		/** (Optional) Collation used when sorting translation keys alphabetically. Defaults to `unicode_ci` when omitted. */
		translation_keys_sort_collation?: 'general_ci' | 'unicode_ci';
		/** (Optional) Sets the default encoding for Uploads. If you leave it empty, we will try to guess it automatically for you when you Upload a file. You can still override this value by setting the [`file_encoding`](/en/api/strings/uploads/upload-a-new-file) parameter for Uploads. */
		default_encoding?:
			| 'UTF-8'
			| 'UTF-16'
			| 'UTF-16BE'
			| 'UTF-16LE'
			| 'ISO-8859-1';
		/** (Optional) CLDR plural-rule version used by the project. Pass `legacy` for pre-CLDR pluralization behaviour, or a CLDR version string such as `cldr48`. Also used as the default version for the ICU skeleton endpoint (`POST /icu/skeleton`) when its own `cldr_version` parameter is omitted. */
		cldr_version?: string;
		/** (Optional) List of placeholder styles enabled for the project. */
		placeholder_styles?: Array<PhrasePlaceholderStyleInput>;
		/** Identifier of a Content group to connect to this project. The group must be a user group within the account's organization; system groups are not allowed. Omit to create the project without a content group. */
		content_group_id?: string | null;
	};
	'projects.delete': {
		/** ID */
		id: string;
	};
	'projects.get': {
		/** ID */
		id: string;
	};
	'projects.list': {
		/** Page number */
		page?: number;
		/** Limit on the number of objects to be returned, between 1 and 100. 25 by default */
		per_page?: number;
		/** Filter by Account ID */
		account_id?: string;
		/** Sort projects. Valid values are `name_asc`, `name_desc`, `updated_at_asc`, `updated_at_desc`, `space_asc`, and `space_desc`. The trailing direction segment is optional; if omitted or invalid, projects are sorted ascending. Any other value is ignored and the default ordering is returned. */
		sort_by?:
			| 'name_asc'
			| 'name_desc'
			| 'updated_at_asc'
			| 'updated_at_desc'
			| 'space_asc'
			| 'space_desc';
		/** Filter projects. The only supported value is `favorites`, which restricts the results to projects the current user has starred. */
		filters?: Array<'favorites'>;
		/** Search query. The only supported syntax is `name:<text>` — for example `name:android` returns projects whose name matches `android` (case-insensitive substring). Any value that does not match the `name:` prefix is ignored. */
		q?: string;
	};
	'projects.update': {
		/** ID */
		id: string;
		/** (Optional) ID of an account the requesting user belongs to. Used only to disambiguate the request context; the project itself cannot be moved between accounts through this endpoint. */
		account_id?: string;
		/** (Optional) Name of the project */
		name?: string;
		/** (Optional) User ID of the point of contact for the project. Pass `null` or an empty string to unset. The Phrase CLI drops `null` values before sending, so use an empty string there. */
		point_of_contact?: string | null;
		/** (Optional) Main file format specified by its API Extension name. Used for locale downloads if no format is specified. For API Extension names of available file formats see [Format Guide](https://support.phrase.com/hc/en-us/sections/6111343326364) or our [Formats API Endpoint](#formats). */
		main_format?: string;
		/** (Optional) Main technology stack used in the project. It affects for example the suggested placeholder style. Predefined values include: `Ruby`, `JavaScript`, `AngularJS`, `React`, `iOS`, `Android`, `Python`, `PHP`, `Java`, `Go`, `Windows Phone`, `Rails`, `Node.js`, `.NET`, `Django`, `Symfony`,… */
		media?: string;
		/** (Optional) Indicates whether the project should share the account's translation memory */
		shares_translation_memory?: boolean;
		/** List of TMS translation memory IDs, used to provide reference translations for the AI translation agent. */
		tm_ids?: Array<string>;
		/** List of TMS term base IDs, used to ensure consistent terminology for the AI translation agent. */
		term_base_ids?: Array<string>;
		/** (Optional) Image to identify the project */
		project_image?: FileInput;
		/** (Optional) Indicates whether the project image should be deleted. */
		remove_project_image?: boolean;
		/** (Optional) Review Workflow. "simple" / "review". [Read more](https://support.phrase.com/hc/en-us/articles/5784094755484) */
		workflow?: string;
		/** (Optional) Enable machine translation support in the project. Required for Pre-Translation */
		machine_translation_enabled?: boolean;
		/** (Optional) Enable branching in the project */
		enable_branching?: boolean;
		/** (Optional) Protect the master branch in project where branching is enabled */
		protect_master_branch?: boolean;
		/** (Optional) Otherwise, translators are not allowed to edit translations other than strings */
		enable_all_data_type_translation_keys_for_translators?: boolean;
		/** (Optional) We can validate and highlight your ICU messages. [Read more](https://support.phrase.com/hc/en-us/articles/5822319545116) */
		enable_icu_message_format?: boolean;
		/** (Optional) Displays the input fields for the 'ZERO' plural form for every key as well although only some languages require the 'ZERO' explicitly. */
		zero_plural_form_enabled?: boolean;
		/** (Optional) Autopilot, requires machine_translation_enabled. [Read more](https://support.phrase.com/hc/en-us/articles/5822187934364) */
		autotranslate_enabled?: boolean;
		/** (Optional) Requires autotranslate_enabled to be true */
		autotranslate_check_new_translation_keys?: boolean;
		/** (Optional) Requires autotranslate_enabled to be true */
		autotranslate_check_new_uploads?: boolean;
		/** (Optional) Requires autotranslate_enabled to be true */
		autotranslate_check_new_locales?: boolean;
		/** (Optional) Requires autotranslate_enabled to be true */
		autotranslate_mark_as_unverified?: boolean;
		/** (Optional) Requires autotranslate_enabled to be true */
		autotranslate_use_machine_translation?: boolean;
		/** (Optional) Requires autotranslate_enabled to be true */
		autotranslate_use_translation_memory?: boolean;
		/** (Optional) Requires autotranslate_enabled to be true */
		autotranslate_overwrite_unverified_translations?: boolean;
		/** (Optional) When enabled, the fallback locale's translation is used on export for unverified translations in addition to empty ones. Requires a fallback locale to be configured on the locale. */
		fallback_for_unverified_translations?: boolean;
		/** (Optional) Sets the default encoding for Uploads. If you leave it empty, we will try to guess it automatically for you when you Upload a file. You can still override this value by setting the [`file_encoding`](/en/api/strings/uploads/upload-a-new-file) parameter for Uploads. */
		default_encoding?:
			| 'UTF-8'
			| 'UTF-16'
			| 'UTF-16BE'
			| 'UTF-16LE'
			| 'ISO-8859-1';
		/** (Optional) List of placeholder styles enabled for the project. */
		placeholder_styles?: Array<PhrasePlaceholderStyleInput>;
		/** (Optional) Enable autocomplete-job behavior so that newly created keys and locales are automatically added to in-progress jobs. */
		autocomplete_job_enabled?: boolean;
		/** (Optional) When enabled, translations are locked once a job moves into review. */
		job_locking_enabled?: boolean;
		/** (Optional) Enable Smart Suggest for the project. */
		smart_suggest_enabled?: boolean;
		/** (Optional) Allow Smart Suggest to source suggestions from the project glossary. */
		smart_suggest_use_glossary?: boolean;
		/** (Optional) Allow Smart Suggest to source suggestions from machine translation. */
		smart_suggest_use_machine_translation?: boolean;
		/** (Optional) Collation used when sorting translation keys alphabetically. */
		translation_keys_sort_collation?: 'general_ci' | 'unicode_ci';
		/** (Optional) CLDR plural-rule version used by the project. Pass `legacy` for pre-CLDR pluralization behaviour, or a CLDR version string such as `cldr48`. Also used as the default version for the ICU skeleton endpoint (`POST /icu/skeleton`) when its own `cldr_version` parameter is omitted. */
		cldr_version?: string;
		/** Identifier of a Content group to connect to this project. Send an empty string to remove the content group. The group must be a user group within the account's organization; system groups are not allowed. Omitting this field leaves the content group unchanged. An unchanged value is not… */
		content_group_id?: string | null;
	};
	'releaseTriggers.create': {
		/** Account ID */
		account_id: string;
		/** Distribution ID */
		distribution_id: string;
		/** Cron schedule for the scheduler. Read more about the format of this field at https://en.wikipedia.org/wiki/Cron */
		cron_schedule?: string;
		/** Time zone for the scheduler */
		time_zone?: string;
		/** List of locale ids that will be included in the release. */
		locale_ids?: Array<string>;
		/** Only include tagged keys in the release. For a key to be included it must be tagged with all tags provided */
		tags?: Array<string>;
		/** Branch used for release */
		branch?: string;
		/** The created releases will be available only for apps with version greater or equal to this value */
		app_min_version?: string;
		/** The created releases will be available only for apps with version less or equal to this value */
		app_max_version?: string;
	};
	'releaseTriggers.delete': {
		/** Account ID */
		account_id: string;
		/** Distribution ID */
		distribution_id: string;
		/** ID */
		id: string;
	};
	'releaseTriggers.get': {
		/** Account ID */
		account_id: string;
		/** Distribution ID */
		distribution_id: string;
		/** ID */
		id: string;
	};
	'releaseTriggers.list': {
		/** Account ID */
		account_id: string;
		/** Distribution ID */
		distribution_id: string;
	};
	'releaseTriggers.update': {
		/** Account ID */
		account_id: string;
		/** Distribution ID */
		distribution_id: string;
		/** ID */
		id: string;
		/** Cron schedule for the scheduler. Read more about the format of this field at https://en.wikipedia.org/wiki/Cron */
		cron_schedule?: string;
		/** Time zone for the scheduler */
		time_zone?: string;
		/** List of locale ids that will be included in the release. */
		locale_ids?: Array<string>;
		/** Only include tagged keys in the release. For a key to be included it must be tagged with all tags provided */
		tags?: Array<string>;
		/** Branch used for release */
		branch?: string;
		/** The created releases will be available only for apps with version greater or equal to this value */
		app_min_version?: string;
		/** The created releases will be available only for apps with version less or equal to this value */
		app_max_version?: string;
	};
	'releases.create': {
		/** Account ID */
		account_id: string;
		/** Distribution ID */
		distribution_id: string;
		/** Description of the release */
		description?: string;
		/** List of platforms the release should support. */
		platforms?: Array<string>;
		/** List of locale ids that will be included in the release. If empty, distribution locales will be used */
		locale_ids?: Array<string>;
		/** Only include tagged keys in the release. For a key to be included it must be tagged with all tags provided */
		tags?: Array<string>;
		/** Minimum version of the app that the release supports in semver format */
		app_min_version?: string;
		/** Maximum version of the app that the release supports in semver format */
		app_max_version?: string;
		/** Branch used for release */
		branch?: string;
	};
	'releases.delete': {
		/** Account ID */
		account_id: string;
		/** Distribution ID */
		distribution_id: string;
		/** ID */
		id: string;
	};
	'releases.get': {
		/** Account ID */
		account_id: string;
		/** Distribution ID */
		distribution_id: string;
		/** ID */
		id: string;
	};
	'releases.list': {
		/** Account ID */
		account_id: string;
		/** Distribution ID */
		distribution_id: string;
		/** Page number */
		page?: number;
		/** Limit on the number of objects to be returned, between 1 and 100. 25 by default */
		per_page?: number;
	};
	'releases.publish': {
		/** Account ID */
		account_id: string;
		/** Distribution ID */
		distribution_id: string;
		/** ID */
		id: string;
	};
	'releases.update': {
		/** Account ID */
		account_id: string;
		/** Distribution ID */
		distribution_id: string;
		/** ID */
		id: string;
		/** Description of the release. Send an empty string or `null` to clear the value; omit the field to leave it unchanged. The Phrase CLI drops `null` values before sending, so use an empty string there. */
		description?: string | null;
		/** List of platforms the release should support. */
		platforms?: Array<string>;
		/** Minimum version of the app that the release supports in semver format. Send an empty string or `null` to clear the value; omit the field to leave it unchanged. The Phrase CLI drops `null` values before sending, so use an empty string there. */
		app_min_version?: string | null;
		/** Maximum version of the app that the release supports in semver format. Send an empty string or `null` to clear the value; omit the field to leave it unchanged. The Phrase CLI drops `null` values before sending, so use an empty string there. */
		app_max_version?: string | null;
		/** Branch used for release */
		branch?: string;
	};
	'repoSyncEvents.get': {
		/** Account ID */
		account_id: string;
		/** Repo Sync ID */
		repo_sync_id: string;
		/** ID */
		id: string;
	};
	'repoSyncEvents.list': {
		/** Account ID */
		account_id: string;
		/** ID */
		id: string;
	};
	'repoSyncs.activate': {
		/** Account ID */
		account_id: string;
		/** ID */
		id: string;
	};
	'repoSyncs.create': {
		/** Account ID */
		account_id: string;
		/** ID of the project to connect the Repo Sync to. */
		project_id: string;
		/** Optional custom display name for this repo sync. Defaults to null; when null the project name is used as the display name. */
		name?: string | null;
		/** The Git provider to use. */
		git_provider?: 'github' | 'gitlab' | 'bitbucket';
		/** The authentication method used to connect to the Git provider. Defaults to `token` if not specified. Valid values: - `token` — Personal access token stored on the Repo Sync. Supported by all providers. - `github_app` — Authenticate via the Phrase GitHub App installation on your account. GitHub… */
		connection_type: 'token' | 'github_app' | 'self_hosted';
		/** Full repository name including the owner, e.g. `my-org/my-repo`. */
		repo_name: string;
		/** The default branch to use for imports and exports. */
		base_branch?: string;
		/** Branch that translations are exported to before opening a pull request. If omitted, exports go directly to `base_branch`. */
		pr_branch?: string;
		/** Enable automatic import of translations triggered by pushes to the repository. */
		auto_import?: boolean;
		/** Personal access token for the Git provider. Required when `connection_type` is `token` or `self_hosted`. Not used for `github_app`. */
		access_token?: string;
		/** Custom API endpoint URL for self-hosted Git instances. Required when `connection_type` is `self_hosted`. */
		custom_api_endpoint?: string;
		/** Code of the user who will own this repo sync. Automated actions run as this user. Defaults to the account owner when not set. */
		owner_id?: string;
		/** Events that should trigger an automatic export. Requires the automatic export feature to be enabled for the account; returns `422` otherwise. Accepted values: `schedule`, `branch_merged`, `job_completed`. */
		export_triggers?: Array<'schedule' | 'branch_merged' | 'job_completed'>;
		/** Schedule settings for automatic exports. Required when `export_triggers` includes `schedule`. Requires the automatic export feature to be enabled. */
		export_schedule?: {
			frequency?: 'hour' | 'day' | 'week' | 'month' | 'cron';
			/** Time of day for the export (HH:MM format). Used with `day`, `week`, and `month` frequencies. */
			time?: string;
			/** IANA time zone name. */
			time_zone?: string;
			/** Comma-separated day numbers (0=Sunday … 6=Saturday). Used with `week` frequency. */
			days_of_week?: string;
			/** Day of the month (1–31). Used with `month` frequency. */
			day_of_month?: number;
			/** Raw cron expression. Used when `frequency` is `cron`. */
			cron_schedule?: string;
		};
	};
	'repoSyncs.deactivate': {
		/** Account ID */
		account_id: string;
		/** ID */
		id: string;
	};
	'repoSyncs.export': {
		/** Account ID */
		account_id: string;
		/** ID */
		id: string;
		/** Source branch to open a pull request from */
		pr_branch?: string;
		/** Strings branch to export from */
		branch?: string;
	};
	'repoSyncs.get': {
		/** Account ID */
		account_id: string;
		/** ID */
		id: string;
	};
	'repoSyncs.import': {
		/** Account ID */
		account_id: string;
		/** ID */
		id: string;
		/** Branch to import from */
		repository_branch?: string;
		/** Strings branch to import to */
		branch?: string;
	};
	'repoSyncs.list': {
		/** Account ID */
		account_id: string;
		/** Page number */
		page?: number;
		/** Limit on the number of objects to be returned, between 1 and 100. 25 by default */
		per_page?: number;
	};
	'repoSyncs.update': {
		/** Account ID */
		account_id: string;
		/** ID */
		id: string;
		/** Display name for the repo sync. */
		name?: string;
		/** Code of the user to assign as owner. Requires `manage_github_sync?` permission on the project; returns `403` if not satisfied. */
		owner_id?: string;
		/** Replaces the current set of automatic export triggers. Requires `manage_github_sync?` permission on the project and the automatic export feature to be enabled for the account. Accepted values: `schedule`, `branch_merged`, `job_completed`. */
		export_triggers?: Array<'schedule' | 'branch_merged' | 'job_completed'>;
		/** Updates the schedule for automatic exports. Only applied when `export_triggers` includes `schedule`. Requires `manage_github_sync?` permission and the automatic export feature to be enabled. */
		export_schedule?: {
			frequency?: 'hour' | 'day' | 'week' | 'month' | 'cron';
			time?: string;
			time_zone?: string;
			days_of_week?: string;
			day_of_month?: number;
			cron_schedule?: string;
		};
	};
	'reports.get': {
		/** Project ID */
		project_id: string;
		/** specify the branch to use */
		branch?: string;
	};
	'reports.locales.list': {
		/** Project ID */
		project_id: string;
		/** Page number */
		page?: number;
		/** Limit on the number of objects to be returned, between 1 and 100. 25 by default */
		per_page?: number;
		/** Locale Code */
		locale_codes?: string;
		/** tag */
		tag?: string;
		/** specify the branch to use */
		branch?: string;
	};
	'screenshotMarkers.create': {
		/** Project ID */
		project_id: string;
		/** Screenshot ID */
		screenshot_id: string;
		/** specify the branch to use */
		branch?: string;
		/** Specify the Key ID which should be highlighted on the specified screenshot. The Key must belong to the project. */
		key_id: string;
		/** Presentation details of the screenshot marker in JSON format. Each Screenshot Marker is represented as a rectangular shaped highlight box with the name of the specified Key attached. You can specify the marker position on the screenshot (`x`-axis and `y`-axis in pixels) from the top left corner… */
		presentation?: string;
	};
	'screenshotMarkers.delete': {
		/** Project ID */
		project_id: string;
		/** Screenshot ID */
		screenshot_id: string;
		/** specify the branch to use */
		branch?: string;
		/** ID */
		id: string;
	};
	'screenshotMarkers.get': {
		/** Project ID */
		project_id: string;
		/** Screenshot ID */
		screenshot_id: string;
		/** ID */
		id: string;
		/** specify the branch to use */
		branch?: string;
	};
	'screenshotMarkers.list': {
		/** Project ID */
		project_id: string;
		/** ID */
		id: string;
		/** Page number */
		page?: number;
		/** Limit on the number of objects to be returned, between 1 and 100. 25 by default */
		per_page?: number;
		/** specify the branch to use */
		branch?: string;
	};
	'screenshotMarkers.update': {
		/** Project ID */
		project_id: string;
		/** Screenshot ID */
		screenshot_id: string;
		/** ID */
		id: string;
		/** specify the branch to use */
		branch?: string;
		/** Specify the Key ID which should be highlighted on the specified screenshot. The Key must belong to the project. */
		key_id?: string;
		/** Presentation details of the screenshot marker in JSON format. Each Screenshot Marker is represented as a rectangular shaped highlight box with the name of the specified Key attached. You can specify the marker position on the screenshot (`x`-axis and `y`-axis in pixels) from the top left corner… */
		presentation?: string;
	};
	'screenshots.create': {
		/** Project ID */
		project_id: string;
		/** specify the branch to use */
		branch?: string;
		/** Display name for the screenshot. Must be unique within the project (case-insensitive). When omitted, the name is derived from the uploaded filename. */
		name?: string;
		/** Optional free-text description of the screenshot. */
		description?: string;
		/** Image file to upload. Accepted formats are JPEG (jpg/jpeg), GIF, and PNG. Maximum file size is 10 MB. Submitting an unsupported format or a file exceeding the size limit returns 422. */
		filename: FileInput;
	};
	'screenshots.delete': {
		/** Project ID */
		project_id: string;
		/** ID */
		id: string;
		/** specify the branch to use */
		branch?: string;
	};
	'screenshots.get': {
		/** Project ID */
		project_id: string;
		/** ID */
		id: string;
		/** specify the branch to use */
		branch?: string;
	};
	'screenshots.list': {
		/** Project ID */
		project_id: string;
		/** Page number */
		page?: number;
		/** Limit on the number of objects to be returned, between 1 and 100. 25 by default */
		per_page?: number;
		/** specify the branch to use */
		branch?: string;
		/** filter by key */
		key_id?: string;
	};
	'screenshots.update': {
		/** Project ID */
		project_id: string;
		/** ID */
		id: string;
		/** specify the branch to use */
		branch?: string;
		/** Name of the screenshot */
		name?: string;
		/** Description of the screenshot. Send an empty string or `null` to clear the value; omit the field to leave it unchanged. The Phrase CLI drops `null` values before sending, so use an empty string there. */
		description?: string | null;
		/** Screenshot file */
		filename?: FileInput;
	};
	'spaces.create': {
		/** Account ID */
		account_id: string;
		/** Name of the space */
		name: string;
	};
	'spaces.delete': {
		/** Account ID */
		account_id: string;
		/** ID */
		id: string;
	};
	'spaces.get': {
		/** Account ID */
		account_id: string;
		/** ID */
		id: string;
	};
	'spaces.list': {
		/** Account ID */
		account_id: string;
		/** Page number */
		page?: number;
		/** Limit on the number of objects to be returned, between 1 and 100. 25 by default */
		per_page?: number;
		/** Filter results by name. Supports the prefix-match syntax `name:<value>`, which returns only spaces whose names begin with `<value>`. Other query formats are ignored; omitting `q` returns all accessible spaces. */
		q?: string;
	};
	'spaces.projects.add': {
		/** Account ID */
		account_id: string;
		/** Space ID */
		space_id: string;
		/** Project ID to add or to the Space */
		id: string;
	};
	'spaces.projects.list': {
		/** Account ID */
		account_id: string;
		/** Space ID */
		space_id: string;
		/** Page number */
		page?: number;
		/** Limit on the number of objects to be returned, between 1 and 100. 25 by default */
		per_page?: number;
	};
	'spaces.projects.remove': {
		/** Account ID */
		account_id: string;
		/** Space ID */
		space_id: string;
		/** ID */
		id: string;
	};
	'spaces.update': {
		/** Account ID */
		account_id: string;
		/** ID */
		id: string;
		/** New name of the space */
		name?: string;
	};
	'styleguides.create': {
		/** Project ID */
		project_id: string;
		/** Style guide title */
		title: string;
		/** Audience description */
		audience?: string;
		/** Target audience for the translations. */
		target_audience?:
			| 'not_specified'
			| 'children'
			| 'teenager'
			| 'young_adults'
			| 'adults'
			| 'old_adults';
		/** Preferred grammatical person. */
		grammatical_person?:
			| 'not_specified'
			| 'first_person_singular'
			| 'second_person_singular'
			| 'third_person_singular_masculine'
			| 'third_person_singular_feminine'
			| 'third_person_singular_neuter'
			| 'first_person_plural'
			| 'second_person_plural'
			| 'third_person_plural';
		/** Vocabulary register the translations should use. */
		vocabulary_type?: 'not_specified' | 'popular' | 'technical' | 'fictional';
		/** Description of the business */
		business?: string;
		/** Company branding to remain consistent. */
		company_branding?: string;
		/** Formatting requirements and character limitations. */
		formatting?: string;
		/** List of terms and/or phrases that need to be translated consistently. */
		glossary_terms?: string;
		/** Formal or informal pronouns, consistent conjugation, grammatical gender */
		grammar_consistency?: string;
		/** Can be one of: Cultural/Conversational, Literal, Neutral. */
		literal_translation?: string;
		/** Tone requirement descriptions */
		overall_tone?: string;
		/** Provide links to sample product pages, FAQ pages, etc. to give the translator a point of reference. You can also provide past translations. Even snippets or short paragraphs are helpful for maintaining consistency. */
		samples?: string;
	};
	'styleguides.delete': {
		/** Project ID */
		project_id: string;
		/** ID */
		id: string;
	};
	'styleguides.get': {
		/** Project ID */
		project_id: string;
		/** ID */
		id: string;
	};
	'styleguides.list': {
		/** Project ID */
		project_id: string;
		/** Page number */
		page?: number;
		/** Limit on the number of objects to be returned, between 1 and 100. 25 by default */
		per_page?: number;
	};
	'styleguides.update': {
		/** Project ID */
		project_id: string;
		/** ID */
		id: string;
		/** Style guide title */
		title?: string;
		/** Audience description. Send an empty string or `null` to clear the value; omit the field to leave it unchanged. The Phrase CLI drops `null` values before sending, so use an empty string there. */
		audience?: string | null;
		/** Target audience for the translations. */
		target_audience?:
			| 'not_specified'
			| 'children'
			| 'teenager'
			| 'young_adults'
			| 'adults'
			| 'old_adults';
		/** Preferred grammatical person. */
		grammatical_person?:
			| 'not_specified'
			| 'first_person_singular'
			| 'second_person_singular'
			| 'third_person_singular_masculine'
			| 'third_person_singular_feminine'
			| 'third_person_singular_neuter'
			| 'first_person_plural'
			| 'second_person_plural'
			| 'third_person_plural';
		/** Vocabulary register the translations should use. */
		vocabulary_type?: 'not_specified' | 'popular' | 'technical' | 'fictional';
		/** Description of the business. Send an empty string or `null` to clear the value; omit the field to leave it unchanged. The Phrase CLI drops `null` values before sending, so use an empty string there. */
		business?: string | null;
		/** Company branding to remain consistent. Send an empty string or `null` to clear the value; omit the field to leave it unchanged. The Phrase CLI drops `null` values before sending, so use an empty string there. */
		company_branding?: string | null;
		/** Formatting requirements and character limitations. Send an empty string or `null` to clear the value; omit the field to leave it unchanged. The Phrase CLI drops `null` values before sending, so use an empty string there. */
		formatting?: string | null;
		/** List of terms and/or phrases that need to be translated consistently. Send an empty string or `null` to clear the value; omit the field to leave it unchanged. The Phrase CLI drops `null` values before sending, so use an empty string there. */
		glossary_terms?: string | null;
		/** Formal or informal pronouns, consistent conjugation, grammatical gender. Send an empty string or `null` to clear the value; omit the field to leave it unchanged. The Phrase CLI drops `null` values before sending, so use an empty string there. */
		grammar_consistency?: string | null;
		/** Can be one of: Cultural/Conversational, Literal, Neutral. Send an empty string or `null` to clear the value; omit the field to leave it unchanged. The Phrase CLI drops `null` values before sending, so use an empty string there. */
		literal_translation?: string | null;
		/** Tone requirement descriptions. Send an empty string or `null` to clear the value; omit the field to leave it unchanged. The Phrase CLI drops `null` values before sending, so use an empty string there. */
		overall_tone?: string | null;
		/** Provide links to sample product pages, FAQ pages, etc. to give the translator a point of reference. You can also provide past translations. Even snippets or short paragraphs are helpful for maintaining consistency. Send an empty string or `null` to clear the value; omit the field to leave it… */
		samples?: string | null;
	};
	'tags.create': {
		/** Project ID */
		project_id: string;
		/** specify the branch to use */
		branch?: string;
		/** Name of the tag */
		name: string;
	};
	'tags.delete': {
		/** Project ID */
		project_id: string;
		/** name */
		name: string;
		/** specify the branch to use */
		branch?: string;
	};
	'tags.get': {
		/** Project ID */
		project_id: string;
		/** name */
		name: string;
		/** omit statistics in the response */
		omit_statistics?: boolean;
		/** specify the branch to use */
		branch?: string;
	};
	'tags.list': {
		/** Project ID */
		project_id: string;
		/** Page number */
		page?: number;
		/** Limit on the number of objects to be returned, between 1 and 100. 25 by default */
		per_page?: number;
		/** Excludes tags generated by the system, e.g. job, upload or figma tags. Mutually exclusive with `only_system_tags`. */
		exclude_system_tags?: boolean;
		/** Returns only system-generated tags (e.g. job, upload, figma) and excludes user-defined tags. Mutually exclusive with `exclude_system_tags`. */
		only_system_tags?: boolean;
		/** specify the branch to use */
		branch?: string;
		/** Specify a query to filter tags by name. */
		q?: string;
	};
	'teams.create': {
		/** Account ID */
		account_id: string;
		/** Name of the team */
		name: string;
	};
	'teams.delete': {
		/** Account ID */
		account_id: string;
		/** ID */
		id: string;
	};
	'teams.get': {
		/** Account ID */
		account_id: string;
		/** ID */
		id: string;
	};
	'teams.list': {
		/** Account ID */
		account_id: string;
		/** Page number */
		page?: number;
		/** Limit on the number of objects to be returned, between 1 and 100. 25 by default */
		per_page?: number;
	};
	'teams.projects.add': {
		/** Account ID */
		account_id: string;
		/** Team ID */
		team_id: string;
		/** Project ID to add to the Team */
		id: string;
	};
	'teams.projects.remove': {
		/** Account ID */
		account_id: string;
		/** Team ID */
		team_id: string;
		/** ID */
		id: string;
	};
	'teams.spaces.add': {
		/** Account ID */
		account_id: string;
		/** Team ID */
		team_id: string;
		/** Space ID to add to the Team */
		id: string;
	};
	'teams.spaces.remove': {
		/** Account ID */
		account_id: string;
		/** Team ID */
		team_id: string;
		/** ID */
		id: string;
	};
	'teams.update': {
		/** Account ID */
		account_id: string;
		/** ID */
		id: string;
		/** New name of the team */
		name?: string;
	};
	'teams.users.add': {
		/** Account ID */
		account_id: string;
		/** Team ID */
		team_id: string;
		/** User ID to add to the Team */
		id: string;
	};
	'teams.users.remove': {
		/** Account ID */
		account_id: string;
		/** Team ID */
		team_id: string;
		/** ID */
		id: string;
	};
	'translationVersions.get': {
		/** Project ID */
		project_id: string;
		/** Translation ID */
		translation_id: string;
		/** ID */
		id: string;
		/** specify the branch to use */
		branch?: string;
	};
	'translationVersions.list': {
		/** Project ID */
		project_id: string;
		/** Translation ID */
		translation_id: string;
		/** Page number */
		page?: number;
		/** Limit on the number of objects to be returned, between 1 and 100. 25 by default */
		per_page?: number;
		/** specify the branch to use */
		branch?: string;
		/** Indicates whether only content updates should be returned */
		only_content_updates?: boolean;
	};
	'translations.create': {
		/** Project ID */
		project_id: string;
		/** specify the branch to use */
		branch?: string;
		/** Locale. Can be the name or id of the locale. Preferred is id */
		locale_id?: string;
		/** Key */
		key_id?: string;
		/** Translation content. Send an empty string or `null` to create the translation with empty content. The Phrase CLI drops `null` values before sending, so use an empty string there. */
		content?: string | null;
		/** Plural suffix. Can be one of: zero, one, two, few, many, other. Must be specified if the key associated to the translation is pluralized. */
		plural_suffix?: string;
		/** Indicates whether translation is unverified. Part of the [Advanced Workflows](https://support.phrase.com/hc/en-us/articles/5784094755484) feature. */
		unverified?: boolean;
		/** Indicates whether translation is excluded. */
		excluded?: boolean;
		/** Indicates whether the translation should be auto-translated. Responses with status 422 if provided for translation within a non-default locale or the project does not have the Autopilot feature enabled. */
		autotranslate?: boolean;
		/** When `true`, the translation is marked as a minor edit and does not trigger downstream re-verification on the linked locales' translations. */
		minor_change?: boolean;
		/** When `true` and the project's review workflow is enabled, the translation is created in the `reviewed` state. */
		reviewed?: boolean;
	};
	'translations.exclude': {
		/** Project ID */
		project_id: string;
		/** ID */
		id: string;
		/** specify the branch to use */
		branch?: string;
	};
	'translations.excludeMany': {
		/** Project ID */
		project_id: string;
		/** specify the branch to use */
		branch?: string;
		q?: PhraseTranslationQueryInput;
		/** Sort criteria. Can be one of: key_name, created_at, updated_at. */
		sort?: string;
		/** Order direction. Can be one of: asc, desc. */
		order?: string;
	};
	'translations.get': {
		/** Project ID */
		project_id: string;
		/** ID */
		id: string;
		/** specify the branch to use */
		branch?: string;
	};
	'translations.getQualityScores': {
		/** Project ID */
		project_id: string;
		/** Translation ids you want to get the quality performance score for */
		translation_ids?: Array<string>;
	};
	'translations.include': {
		/** Project ID */
		project_id: string;
		/** ID */
		id: string;
		/** specify the branch to use */
		branch?: string;
	};
	'translations.includeMany': {
		/** Project ID */
		project_id: string;
		/** specify the branch to use */
		branch?: string;
		q?: PhraseTranslationQueryInput;
		/** Sort criteria. Can be one of: key_name, created_at, updated_at. */
		sort?: string;
		/** Order direction. Can be one of: asc, desc. */
		order?: string;
	};
	'translations.list': {
		/** Project ID */
		project_id: string;
		/** Page number */
		page?: number;
		/** Limit on the number of objects to be returned, between 1 and 100. 25 by default */
		per_page?: number;
		/** specify the branch to use */
		branch?: string;
		/** Filter translations to those attached to the key identified by this code. Equivalent to calling `GET /projects/{project_id}/keys/{key_id}/translations`. */
		key_id?: string;
		/** Filter translations to those for the given locale (locale code or id). Equivalent to calling `GET /projects/{project_id}/locales/{locale_id}/translations`. */
		locale_id?: string;
		/** Sort criteria. Can be one of: key_name, created_at, updated_at. */
		sort?: string;
		/** Order direction. Can be one of: asc, desc. */
		order?: string;
		/** Specify a query to find translations by content (including wildcards). *Note: Search is limited to 10000 results and may not include recently updated data (depending on the project size).* The following qualifiers are supported in the query: * `id:translation_id,...` for queries on a… */
		q?: string;
	};
	'translations.listForKey': {
		/** Project ID */
		project_id: string;
		/** Translation Key ID */
		key_id: string;
		/** Page number */
		page?: number;
		/** Limit on the number of objects to be returned, between 1 and 100. 25 by default */
		per_page?: number;
		/** specify the branch to use */
		branch?: string;
		/** Sort criteria. Can be one of: key_name, created_at, updated_at. */
		sort?: string;
		/** Order direction. Can be one of: asc, desc. */
		order?: string;
		/** Specify a query to find translations by content (including wildcards). *Note: Search is limited to 10000 results and may not include recently updated data (depending on the project size).* The following qualifiers are supported in the query: * `id:translation_id,...` for queries on a… */
		q?: string;
	};
	'translations.listForLocale': {
		/** Project ID */
		project_id: string;
		/** Locale ID */
		locale_id: string;
		/** Page number */
		page?: number;
		/** Limit on the number of objects to be returned, between 1 and 100. 25 by default */
		per_page?: number;
		/** specify the branch to use */
		branch?: string;
		/** Sort criteria. Can be one of: key_name, created_at, updated_at. */
		sort?: string;
		/** Order direction. Can be one of: asc, desc. */
		order?: string;
		/** Specify a query to find translations by content (including wildcards). *Note: Search is limited to 10000 results and may not include recently updated data (depending on the project size).* The following qualifiers are supported in the query: * `id:translation_id,...` for queries on a… */
		q?: string;
	};
	'translations.review': {
		/** Project ID */
		project_id: string;
		/** ID */
		id: string;
		/** specify the branch to use */
		branch?: string;
	};
	'translations.reviewMany': {
		/** Project ID */
		project_id: string;
		/** specify the branch to use */
		branch?: string;
		q?: PhraseTranslationQueryInput;
	};
	'translations.search': {
		/** Project ID */
		project_id: string;
		/** Page number */
		page?: number;
		/** Limit on the number of objects to be returned, between 1 and 100. 25 by default */
		per_page?: number;
		/** specify the branch to use */
		branch?: string;
		/** Sort criteria. Can be one of: key_name, created_at, updated_at. */
		sort?: string;
		/** Order direction. Can be one of: asc, desc. */
		order?: string;
		q?: PhraseTranslationQueryInput;
	};
	'translations.unreview': {
		/** Project ID */
		project_id: string;
		/** ID */
		id: string;
		/** specify the branch to use */
		branch?: string;
	};
	'translations.unreviewMany': {
		/** Project ID */
		project_id: string;
		/** specify the branch to use */
		branch?: string;
		q?: PhraseTranslationQueryInput;
	};
	'translations.unverify': {
		/** Project ID */
		project_id: string;
		/** ID */
		id: string;
		/** specify the branch to use */
		branch?: string;
	};
	'translations.unverifyMany': {
		/** Project ID */
		project_id: string;
		/** specify the branch to use */
		branch?: string;
		q?: PhraseTranslationQueryInput;
		/** Sort criteria. Can be one of: key_name, created_at, updated_at. */
		sort?: string;
		/** Order direction. Can be one of: asc, desc. */
		order?: string;
	};
	'translations.update': {
		/** Project ID */
		project_id: string;
		/** ID */
		id: string;
		/** specify the branch to use */
		branch?: string;
		/** Translation content. Send an empty string or `null` to clear the translation's content; omit the field to leave it unchanged. The Phrase CLI drops `null` values before sending, so use an empty string there. */
		content?: string | null;
		/** Plural suffix. Can be one of: zero, one, two, few, many, other. Must be specified if the key associated to the translation is pluralized. */
		plural_suffix?: string;
		/** Indicates whether translation is unverified. Part of the [Advanced Workflows](https://support.phrase.com/hc/en-us/articles/5784094755484) feature. */
		unverified?: boolean;
		/** Indicates whether translation is excluded. */
		excluded?: boolean;
		/** Indicates whether the translation should be auto-translated. Responses with status 422 if provided for translation within a non-default locale or the project does not have the Autopilot feature enabled. */
		autotranslate?: boolean;
		/** When set to `true`, the translation will be marked as reviewed. */
		reviewed?: boolean;
		/** When `true`, the update is treated as a minor edit and does not trigger downstream re-verification on the linked locales' translations. */
		minor_change?: boolean;
	};
	'translations.verify': {
		/** Project ID */
		project_id: string;
		/** ID */
		id: string;
		/** specify the branch to use */
		branch?: string;
	};
	'translations.verifyMany': {
		/** Project ID */
		project_id: string;
		/** specify the branch to use */
		branch?: string;
		/** specify the locale of the translations to be verified */
		locale_id?: string;
		q?: PhraseTranslationQueryInput;
	};
	'uploadBatches.create': {
		/** Project ID */
		project_id: string;
		/** specify the branch to use */
		branch?: string;
		/** If set to true, after all uploads in the batch are completed, translation keys that were not mentioned in any of the uploaded files will be deleted. */
		delete_unmentioned_keys?: boolean;
		/** Array of upload IDs to include in the batch */
		upload_ids: Array<string>;
	};
	'uploads.create': {
		/** Project ID */
		project_id: string;
		/** specify the branch to use */
		branch?: string;
		/** File to be imported */
		file: FileInput;
		/** File format of the uploaded file, given as a format's `api_name`. See our [Formats API Endpoint](/en/api/strings/formats/list-formats) for the full list of supported formats. Optional. When omitted, Phrase tries to auto-detect the format from the file's content. This is not always possible for… */
		file_format: string;
		/** Locale of the file's content. Can be the name or id of the locale. Preferred is id. */
		locale_id: string;
		/** List of tags separated by comma to be associated with the new keys contained in the upload. */
		tags?: string;
		/** Indicates whether existing translations should be updated with the file content. */
		update_translations?: boolean;
		/** Determines whether to update custom metadata values when uploading a file. If set to true, existing metadata can be changed or removed. Passing an empty value deletes the corresponding metadata property. */
		update_custom_metadata?: boolean;
		/** Pass `false` here to prevent new keys from being created and existing keys updated. */
		update_translation_keys?: boolean;
		/** Update target translations only if the source translations of the uploaded multilingual file match the stored translations. */
		update_translations_on_source_match?: boolean;
		/** Specifies the source locale for multilingual files. Can be the name or id of the locale. Preferred is id. */
		source_locale_id?: string;
		/** Existing key descriptions will be updated with the file content. Empty descriptions overwrite existing descriptions. */
		update_descriptions?: boolean;
		/** This option is obsolete. Providing the option will cause a bad request error. */
		convert_emoji?: boolean;
		/** Indicates whether the upload should not create upload tags. */
		skip_upload_tags?: boolean;
		/** Indicates whether the upload should unverify updated translations. */
		skip_unverification?: boolean;
		/** Enforces a specific encoding on the file contents. Valid options are "UTF-8", "UTF-16" and "ISO-8859-1". */
		file_encoding?: string;
		/** Mapping between locale names and translation columns. Required in some formats like CSV or XLSX. */
		locale_mapping?: Record<string, PhraseJsonValue>;
		/** Additional options available for specific formats. See our format guide for the [complete list](https://support.phrase.com/hc/en-us/articles/9652464547740-List-of-Supported-File-Types-Strings). */
		format_options?: Record<string, PhraseJsonValue>;
		/** If set, translations for the uploaded language will be fetched automatically. */
		autotranslate?: boolean;
		/** Indicates whether all translations mentioned in the upload should be verified. */
		verify_mentioned_translations?: boolean;
		/** Indicated whether the imported translations should be marked as reviewed. This setting is available if the review workflow is enabled for the project. */
		mark_reviewed?: boolean;
		/** Indicates whether only keys affected (created or updated) by the upload should be tagged. The default is `false` */
		tag_only_affected_keys?: boolean;
		/** This prefix will be added to all uploaded translation key names to prevent collisions. Use a meaningful prefix related to your project or file to keep key names organized. */
		translation_key_prefix?: string;
		/** When `true`, the automation rules for the project will not fire for this upload, so no jobs are created as a side effect of importing this file. Defaults to `false`. */
		skip_automated_job_creation?: boolean;
	};
	'uploads.get': {
		/** Project ID */
		project_id: string;
		/** ID */
		id: string;
		/** specify the branch to use */
		branch?: string;
	};
	'uploads.list': {
		/** Project ID */
		project_id: string;
		/** Page number */
		page?: number;
		/** Limit on the number of objects to be returned, between 1 and 100. 25 by default */
		per_page?: number;
		/** specify the branch to use */
		branch?: string;
	};
	'user.get': Record<string, never>;
	'variables.create': {
		/** Project ID */
		project_id: string;
		/** Name of the variable */
		name: string;
		/** Value of the variable */
		value?: string;
	};
	'variables.delete': {
		/** Project ID */
		project_id: string;
		/** name */
		name: string;
	};
	'variables.get': {
		/** Project ID */
		project_id: string;
		/** name */
		name: string;
	};
	'variables.list': {
		/** Project ID */
		project_id: string;
		/** Page number */
		page?: number;
		/** Limit on the number of objects to be returned, between 1 and 100. 25 by default */
		per_page?: number;
	};
	'variables.update': {
		/** Project ID */
		project_id: string;
		/** name */
		name: string;
		/** Value of the variable */
		value?: string;
	};
	'webhookDeliveries.get': {
		/** Project ID */
		project_id: string;
		/** Webhook ID */
		webhook_id: string;
		/** ID */
		id: string;
	};
	'webhookDeliveries.list': {
		/** Project ID */
		project_id: string;
		/** Webhook ID */
		webhook_id: string;
		/** List of Response Status Codes */
		response_status_codes?: string;
		/** Filter deliveries by outcome. `success` returns deliveries with a 2xx response code or a soft error. `failed` returns all other deliveries, including exceptions and timeouts without a response code. */
		status?: 'success' | 'failed';
	};
	'webhookDeliveries.redeliver': {
		/** Project ID */
		project_id: string;
		/** Webhook ID */
		webhook_id: string;
		/** ID */
		id: string;
	};
	'webhooks.create': {
		/** Project ID */
		project_id: string;
		/** Callback URL to send requests to */
		callback_url: string;
		/** Webhook secret used to calculate signature. If empty, the default project secret will be used. */
		secret?: string;
		/** Webhook description */
		description?: string;
		/** List of event names to trigger the webhook (separated by comma) */
		events?: string;
		/** Whether webhook is active or inactive */
		active?: boolean;
		/** If enabled, webhook will also be triggered for events from branches of the project specified. */
		include_branches?: boolean;
	};
	'webhooks.delete': {
		/** Project ID */
		project_id: string;
		/** ID */
		id: string;
	};
	'webhooks.get': {
		/** Project ID */
		project_id: string;
		/** ID */
		id: string;
	};
	'webhooks.list': {
		/** Project ID */
		project_id: string;
		/** Page number */
		page?: number;
		/** Limit on the number of objects to be returned, between 1 and 100. 25 by default */
		per_page?: number;
	};
	'webhooks.test': {
		/** Project ID */
		project_id: string;
		/** ID */
		id: string;
	};
	'webhooks.update': {
		/** Project ID */
		project_id: string;
		/** ID */
		id: string;
		/** Callback URL to send requests to */
		callback_url?: string;
		/** Webhook secret used to calculate signature. If empty, the default project secret will be used. */
		secret?: string;
		/** Webhook description. Send an empty string or `null` to clear the value; omit the field to leave it unchanged. The Phrase CLI drops `null` values before sending, so use an empty string there. */
		description?: string | null;
		/** List of event names to trigger the webhook (separated by comma) */
		events?: string;
		/** Whether webhook is active or inactive */
		active?: boolean;
		/** If enabled, webhook will also be triggered for events from branches of the project specified. */
		include_branches?: boolean;
	};
};

export type PhraseOperationOutputs = {
	'accounts.get': PhraseAccountDetails;
	'accounts.list': Array<PhraseAccount>;
	'accounts.locales.list': Array<{
		name?: string | null;
		code?: string | null;
	}>;
	'accounts.search': {
		query?: string | null;
		excerpt?: string | null;
		key?: PhraseKeyPreview | null;
		locale?: PhraseLocalePreview | null;
		project?: PhraseProject | null;
		translation?: PhraseTranslation | null;
		other_translations?: Array<PhraseTranslation> | null;
	};
	'automationEvents.list': Array<PhraseAutomationEvent>;
	'automations.activate': PhraseAutomation;
	'automations.create': PhraseAutomation;
	'automations.deactivate': PhraseAutomation;
	'automations.delete': {
		/** Phrase Strings accepted the call; it answered with no body. */
		success: true;
	};
	'automations.get': PhraseAutomation;
	'automations.list': Array<PhraseAutomation>;
	'automations.listEvents': Array<PhraseAutomationEvent>;
	'automations.trigger': {
		/** Phrase Strings accepted the call; it answered with no body. */
		success: true;
	};
	'automations.update': PhraseAutomation;
	'blockedKeys.create': PhraseBlacklistedKey;
	'blockedKeys.delete': {
		/** Phrase Strings accepted the call; it answered with no body. */
		success: true;
	};
	'blockedKeys.get': PhraseBlacklistedKey;
	'blockedKeys.list': Array<PhraseBlacklistedKey>;
	'blockedKeys.update': PhraseBlacklistedKey;
	'branches.create': PhraseBranch;
	'branches.createComparison': {
		/** Phrase Strings accepted the call; it answered with no body. */
		success: true;
	};
	'branches.delete': {
		/** Phrase Strings accepted the call; it answered with no body. */
		success: true;
	};
	'branches.get': PhraseBranch;
	'branches.getComparison': PhraseBranchComparison;
	'branches.list': Array<PhraseBranch>;
	'branches.merge': {
		/** Phrase Strings accepted the call; it answered with no body. */
		success: true;
	};
	'branches.sync': {
		/** Phrase Strings accepted the call; it answered with no body. */
		success: true;
	};
	'branches.update': PhraseBranch;
	'checkIssues.dismiss': PhraseCheckIssue;
	'checkIssues.list': Array<PhraseCheckIssue>;
	'commentReactions.create': PhraseCommentReaction;
	'commentReactions.delete': {
		/** Phrase Strings accepted the call; it answered with no body. */
		success: true;
	};
	'commentReactions.get': PhraseCommentReaction;
	'commentReactions.list': Array<PhraseCommentReaction>;
	'commentReplies.create': PhraseComment;
	'commentReplies.delete': {
		/** Phrase Strings accepted the call; it answered with no body. */
		success: true;
	};
	'commentReplies.get': PhraseComment;
	'commentReplies.list': Array<PhraseComment>;
	'commentReplies.markRead': {
		/** Phrase Strings accepted the call; it answered with no body. */
		success: true;
	};
	'commentReplies.markUnread': {
		/** Phrase Strings accepted the call; it answered with no body. */
		success: true;
	};
	'comments.checkRead': {
		/** Whether the current user has read the comment. */
		read: boolean;
	};
	'comments.create': PhraseComment;
	'comments.delete': {
		/** Phrase Strings accepted the call; it answered with no body. */
		success: true;
	};
	'comments.get': PhraseComment;
	'comments.list': Array<PhraseComment>;
	'comments.markRead': {
		/** Phrase Strings accepted the call; it answered with no body. */
		success: true;
	};
	'comments.markUnread': {
		/** Phrase Strings accepted the call; it answered with no body. */
		success: true;
	};
	'comments.update': PhraseComment;
	'customMetadataProperties.create': PhraseCustomMetadataProperty;
	'customMetadataProperties.delete': {
		/** Phrase Strings accepted the call; it answered with no body. */
		success: true;
	};
	'customMetadataProperties.get': PhraseCustomMetadataProperty;
	'customMetadataProperties.list': Array<PhraseCustomMetadataProperty>;
	'customMetadataProperties.update': PhraseCustomMetadataProperty;
	'distributions.create': PhraseDistributionDetails;
	'distributions.delete': {
		/** Phrase Strings accepted the call; it answered with no body. */
		success: true;
	};
	'distributions.get': PhraseDistributionDetails;
	'distributions.list': Array<PhraseDistribution>;
	'distributions.update': PhraseDistributionDetails;
	'documents.delete': {
		/** Phrase Strings accepted the call; it answered with no body. */
		success: true;
	};
	'documents.list': Array<{
		id?: string | null;
		name?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
	}>;
	'figmaAttachments.attachToKey': {
		/** Phrase Strings accepted the call; it answered with no body. */
		success: true;
	};
	'figmaAttachments.create': PhraseFigmaAttachment;
	'figmaAttachments.delete': {
		/** Phrase Strings accepted the call; it answered with no body. */
		success: true;
	};
	'figmaAttachments.detachFromKey': {
		/** Phrase Strings accepted the call; it answered with no body. */
		success: true;
	};
	'figmaAttachments.get': PhraseFigmaAttachment;
	'figmaAttachments.list': Array<PhraseFigmaAttachment>;
	'figmaAttachments.update': PhraseFigmaAttachment;
	'formats.list': Array<PhraseFormat>;
	'glossaries.create': PhraseGlossary;
	'glossaries.delete': {
		/** Phrase Strings accepted the call; it answered with no body. */
		success: true;
	};
	'glossaries.get': PhraseGlossary;
	'glossaries.list': Array<PhraseGlossary>;
	'glossaries.update': PhraseGlossary;
	'glossaryTermTranslations.create': PhraseGlossaryTermTranslation;
	'glossaryTermTranslations.delete': {
		/** Phrase Strings accepted the call; it answered with no body. */
		success: true;
	};
	'glossaryTermTranslations.update': PhraseGlossaryTermTranslation;
	'glossaryTerms.create': PhraseGlossaryTerm;
	'glossaryTerms.delete': {
		/** Phrase Strings accepted the call; it answered with no body. */
		success: true;
	};
	'glossaryTerms.get': PhraseGlossaryTerm;
	'glossaryTerms.list': Array<PhraseGlossaryTerm>;
	'glossaryTerms.update': PhraseGlossaryTerm;
	'icu.buildSkeletons': PhraseIcu;
	'invitations.create': PhraseInvitation;
	'invitations.delete': {
		/** Phrase Strings accepted the call; it answered with no body. */
		success: true;
	};
	'invitations.get': PhraseInvitation;
	'invitations.list': Array<PhraseInvitation>;
	'invitations.resend': PhraseInvitation;
	'invitations.update': PhraseInvitation;
	'invitations.updateProjectSettings': PhraseInvitation;
	'jobAnnotations.delete': {
		/** Phrase Strings accepted the call; it answered with no body. */
		success: true;
	};
	'jobAnnotations.list': Array<PhraseJobAnnotation>;
	'jobAnnotations.update': PhraseJobAnnotation;
	'jobComments.create': PhraseJobComment;
	'jobComments.delete': {
		/** Phrase Strings accepted the call; it answered with no body. */
		success: true;
	};
	'jobComments.get': PhraseJobComment;
	'jobComments.list': Array<PhraseJobComment>;
	'jobComments.update': PhraseJobComment;
	'jobLocaleAnnotations.delete': {
		/** Phrase Strings accepted the call; it answered with no body. */
		success: true;
	};
	'jobLocaleAnnotations.list': Array<PhraseJobAnnotation>;
	'jobLocaleAnnotations.update': PhraseJobAnnotation;
	'jobLocales.complete': PhraseJobLocale;
	'jobLocales.completeReview': PhraseJobLocale;
	'jobLocales.create': PhraseJobLocale;
	'jobLocales.delete': {
		/** Phrase Strings accepted the call; it answered with no body. */
		success: true;
	};
	'jobLocales.get': PhraseJobLocale;
	'jobLocales.list': Array<PhraseJobLocale>;
	'jobLocales.reopen': PhraseJobLocale;
	'jobLocales.update': PhraseJobLocale;
	'jobTemplateLocales.create': PhraseJobTemplateLocales;
	'jobTemplateLocales.delete': {
		/** Phrase Strings accepted the call; it answered with no body. */
		success: true;
	};
	'jobTemplateLocales.get': PhraseJobTemplateLocales;
	'jobTemplateLocales.list': Array<PhraseJobTemplateLocales>;
	'jobTemplateLocales.update': PhraseJobTemplateLocales;
	'jobTemplates.create': PhraseJobTemplateDetails;
	'jobTemplates.delete': {
		/** Phrase Strings accepted the call; it answered with no body. */
		success: true;
	};
	'jobTemplates.get': PhraseJobTemplateDetails;
	'jobTemplates.list': Array<PhraseJobTemplate>;
	'jobTemplates.update': PhraseJobTemplateDetails;
	'jobs.complete': PhraseJobDetails;
	'jobs.create': PhraseJobDetails;
	'jobs.delete': {
		/** Phrase Strings accepted the call; it answered with no body. */
		success: true;
	};
	'jobs.get': PhraseJobDetails;
	'jobs.keys.add': PhraseJobDetails;
	'jobs.keys.remove': {
		/** Phrase Strings accepted the call; it answered with no body. */
		success: true;
	};
	'jobs.list': Array<PhraseJob>;
	'jobs.listForAccount': Array<PhraseJob>;
	'jobs.lock': PhraseJobDetails;
	'jobs.reopen': PhraseJobDetails;
	'jobs.start': PhraseJobDetails;
	'jobs.unlock': PhraseJobDetails;
	'jobs.update': PhraseJobDetails;
	'keyFormatAnnotations.list': Array<{
		/** The file format that produced this annotation. */
		file_format?: string | null;
		/** The original file-format snippet captured when the key was imported. Returned as-is, may contain multi-line content. */
		original_representation?: string | null;
	}>;
	'keyLinks.create': PhraseKeyLink;
	'keyLinks.delete': {
		/** Phrase Strings accepted the call; it answered with no body. */
		success: true;
	};
	'keyLinks.deleteMany': PhraseKeyLink;
	'keyLinks.list': PhraseKeyLink;
	'keys.create': PhraseTranslationKeyDetails;
	'keys.delete': {
		/** Phrase Strings accepted the call; it answered with no body. */
		success: true;
	};
	'keys.deleteMany': PhraseAffectedResources;
	'keys.exclude': PhraseAffectedResources;
	'keys.get': PhraseTranslationKeyDetails;
	'keys.include': PhraseAffectedResources;
	'keys.list': Array<PhraseTranslationKey>;
	'keys.search': Array<PhraseTranslationKey>;
	'keys.tag': PhraseAffectedResources;
	'keys.untag': PhraseAffectedResources;
	'keys.update': PhraseTranslationKeyDetails;
	'languages.list': PhraseLanguages;
	'localeDownloads.create': PhraseLocaleDownload;
	'localeDownloads.get': PhraseLocaleDownload;
	'locales.create': PhraseLocaleDetails;
	'locales.delete': {
		/** Phrase Strings accepted the call; it answered with no body. */
		success: true;
	};
	'locales.download': FileOutput;
	'locales.get': PhraseLocaleDetails;
	'locales.list': Array<PhraseLocale>;
	'locales.update': PhraseLocaleDetails;
	'machineTranslationMappings.create': PhraseMachineTranslationLocaleProviderMapping;
	'machineTranslationMappings.delete': {
		/** Phrase Strings accepted the call; it answered with no body. */
		success: true;
	};
	'machineTranslationSettings.get': PhraseMachineTranslationSettings;
	'machineTranslationSettings.update': PhraseMachineTranslationSettings;
	'members.delete': {
		/** Phrase Strings accepted the call; it answered with no body. */
		success: true;
	};
	'members.get': PhraseMember;
	'members.list': Array<PhraseMember>;
	'members.listForProject': Array<{
		id?: string | null;
		username?: string | null;
		name?: string | null;
		position?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
	}>;
	'members.update': PhraseMember;
	'members.updateProjectSettings': PhraseMemberProjectDetail;
	'notificationGroups.list': Array<PhraseNotificationGroupDetail>;
	'notificationGroups.markAllRead': Array<PhraseNotificationGroupDetail>;
	'notificationGroups.markRead': PhraseNotificationGroupDetail;
	'notifications.get': PhraseNotification;
	'notifications.list': Array<PhraseNotification>;
	'notifications.markAllRead': Array<PhraseNotification>;
	'orders.confirm': PhraseTranslationOrder;
	'orders.create': PhraseTranslationOrder;
	'orders.delete': {
		/** Phrase Strings accepted the call; it answered with no body. */
		success: true;
	};
	'orders.get': PhraseTranslationOrder;
	'orders.list': Array<PhraseTranslationOrder>;
	'organizationJobTemplateLocales.create': PhraseJobTemplateLocales;
	'organizationJobTemplateLocales.delete': {
		/** Phrase Strings accepted the call; it answered with no body. */
		success: true;
	};
	'organizationJobTemplateLocales.get': PhraseJobTemplateLocales;
	'organizationJobTemplateLocales.list': Array<PhraseJobTemplateLocales>;
	'organizationJobTemplateLocales.update': PhraseJobTemplateLocales;
	'organizationJobTemplates.create': PhraseOrganizationJobTemplateDetails;
	'organizationJobTemplates.delete': {
		/** Phrase Strings accepted the call; it answered with no body. */
		success: true;
	};
	'organizationJobTemplates.get': PhraseOrganizationJobTemplateDetails;
	'organizationJobTemplates.list': Array<PhraseOrganizationJobTemplate>;
	'organizationJobTemplates.update': PhraseOrganizationJobTemplateDetails;
	'preTranslations.create': PhrasePreTranslation;
	'preTranslations.get': PhrasePreTranslation;
	'preTranslations.list': Array<PhrasePreTranslation>;
	'projectNotes.delete': {
		/** Phrase Strings accepted the call; it answered with no body. */
		success: true;
	};
	'projectNotes.get': PhraseNote;
	'projectNotes.update': PhraseNote;
	'projects.create': PhraseProjectDetails;
	'projects.delete': {
		/** Phrase Strings accepted the call; it answered with no body. */
		success: true;
	};
	'projects.get': PhraseProjectDetails;
	'projects.list': Array<PhraseProject>;
	'projects.update': PhraseProjectDetails;
	'releaseTriggers.create': PhraseReleaseTrigger;
	'releaseTriggers.delete': {
		/** Phrase Strings accepted the call; it answered with no body. */
		success: true;
	};
	'releaseTriggers.get': PhraseReleaseTrigger;
	'releaseTriggers.list': Array<PhraseReleaseTrigger>;
	'releaseTriggers.update': PhraseReleaseTrigger;
	'releases.create': PhraseRelease;
	'releases.delete': {
		/** Phrase Strings accepted the call; it answered with no body. */
		success: true;
	};
	'releases.get': PhraseRelease;
	'releases.list': Array<PhraseReleasePreview>;
	'releases.publish': PhraseRelease;
	'releases.update': PhraseRelease;
	'repoSyncEvents.get': PhraseRepoSyncEvent;
	'repoSyncEvents.list': Array<PhraseRepoSyncEvent>;
	'repoSyncs.activate': PhraseRepoSync;
	'repoSyncs.create': PhraseRepoSync;
	'repoSyncs.deactivate': PhraseRepoSync;
	'repoSyncs.export': PhraseRepoSyncEvent;
	'repoSyncs.get': PhraseRepoSync;
	'repoSyncs.import': PhraseRepoSyncEvent;
	'repoSyncs.list': Array<PhraseRepoSync>;
	'repoSyncs.update': PhraseRepoSync;
	'reports.get': PhraseProjectReport;
	'reports.locales.list': Array<PhraseLocaleReport>;
	'screenshotMarkers.create': PhraseScreenshotMarker;
	'screenshotMarkers.delete': {
		/** Phrase Strings accepted the call; it answered with no body. */
		success: true;
	};
	'screenshotMarkers.get': PhraseScreenshotMarker;
	'screenshotMarkers.list': Array<PhraseScreenshotMarker>;
	'screenshotMarkers.update': PhraseScreenshotMarker;
	'screenshots.create': PhraseScreenshot;
	'screenshots.delete': {
		/** Phrase Strings accepted the call; it answered with no body. */
		success: true;
	};
	'screenshots.get': PhraseScreenshot;
	'screenshots.list': Array<PhraseScreenshot>;
	'screenshots.update': PhraseScreenshot;
	'spaces.create': PhraseSpace;
	'spaces.delete': {
		/** Phrase Strings accepted the call; it answered with no body. */
		success: true;
	};
	'spaces.get': PhraseSpace;
	'spaces.list': Array<PhraseSpace>;
	'spaces.projects.add': {
		/** Phrase Strings accepted the call; it answered with no body. */
		success: true;
	};
	'spaces.projects.list': Array<PhraseProject>;
	'spaces.projects.remove': {
		/** Phrase Strings accepted the call; it answered with no body. */
		success: true;
	};
	'spaces.update': PhraseSpace;
	'styleguides.create': PhraseStyleguideDetails;
	'styleguides.delete': {
		/** Phrase Strings accepted the call; it answered with no body. */
		success: true;
	};
	'styleguides.get': PhraseStyleguideDetails;
	'styleguides.list': Array<PhraseStyleguide>;
	'styleguides.update': PhraseStyleguideDetails;
	'tags.create': PhraseTagWithStats;
	'tags.delete': {
		/** Phrase Strings accepted the call; it answered with no body. */
		success: true;
	};
	'tags.get': PhraseTagWithStats;
	'tags.list': Array<PhraseTag>;
	'teams.create': PhraseTeamDetail;
	'teams.delete': {
		/** Phrase Strings accepted the call; it answered with no body. */
		success: true;
	};
	'teams.get': PhraseTeamDetail;
	'teams.list': Array<PhraseTeam>;
	'teams.projects.add': {
		/** Phrase Strings accepted the call; it answered with no body. */
		success: true;
	};
	'teams.projects.remove': {
		/** Phrase Strings accepted the call; it answered with no body. */
		success: true;
	};
	'teams.spaces.add': {
		/** Phrase Strings accepted the call; it answered with no body. */
		success: true;
	};
	'teams.spaces.remove': {
		/** Phrase Strings accepted the call; it answered with no body. */
		success: true;
	};
	'teams.update': PhraseTeamDetail;
	'teams.users.add': {
		/** Phrase Strings accepted the call; it answered with no body. */
		success: true;
	};
	'teams.users.remove': {
		/** Phrase Strings accepted the call; it answered with no body. */
		success: true;
	};
	'translationVersions.get': PhraseTranslationVersionWithUser;
	'translationVersions.list': Array<PhraseTranslationVersionWithUser>;
	'translations.create': PhraseTranslationDetails;
	'translations.exclude': PhraseTranslationDetails;
	'translations.excludeMany': PhraseAffectedCount;
	'translations.get': PhraseTranslationDetails;
	'translations.getQualityScores':
		| {
				error?: {
					message?: string | null;
					code?: string | null;
				} | null;
		  }
		| {
				data?: {
					translations?: Array<{
						/** Engine used for the translation scoring */
						engine?: string | null;
						/** Quality score for the translation */
						score?: number | null;
						/** One of the translation ids passed in arguments */
						id?: string | null;
					}> | null;
				} | null;
				/** Array of errors for any failing translation IDs */
				errors?: Array<{
					message?: string | null;
					code?: string | null;
					/** One of the translation ids passed in arguments */
					id?: string | null;
				}> | null;
		  };
	'translations.include': PhraseTranslationDetails;
	'translations.includeMany': PhraseAffectedCount;
	'translations.list': Array<PhraseTranslation>;
	'translations.listForKey': Array<PhraseTranslation>;
	'translations.listForLocale': Array<PhraseTranslation>;
	'translations.review': PhraseTranslationDetails;
	'translations.reviewMany': PhraseAffectedCount;
	'translations.search': Array<PhraseTranslation>;
	'translations.unreview': PhraseTranslationDetails;
	'translations.unreviewMany': PhraseAffectedCount;
	'translations.unverify': PhraseTranslationDetails;
	'translations.unverifyMany': PhraseAffectedCount;
	'translations.update': PhraseTranslationDetails;
	'translations.verify': PhraseTranslationDetails;
	'translations.verifyMany': PhraseAffectedCount;
	'uploadBatches.create': {
		/** Processing state of the upload batch */
		status?: string | null;
		/** Indicates whether unmentioned keys will be deleted after processing all uploads in the batch */
		delete_unmentioned_keys?: boolean | null;
		/** Number of uploads attached to this batch. */
		uploads_count?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		project?: PhraseProjectShort | null;
		user?: PhraseUserPreview | null;
		uploads?: Array<PhraseUpload> | null;
	};
	'uploads.create': PhraseUpload;
	'uploads.get': PhraseUpload;
	'uploads.list': Array<PhraseUpload>;
	'user.get': PhraseCurrentUser;
	'variables.create': PhraseVariable;
	'variables.delete': {
		/** Phrase Strings accepted the call; it answered with no body. */
		success: true;
	};
	'variables.get': PhraseVariable;
	'variables.list': Array<PhraseVariable>;
	'variables.update': PhraseVariable;
	'webhookDeliveries.get': PhraseWebhookDelivery;
	'webhookDeliveries.list': Array<PhraseWebhookDelivery>;
	'webhookDeliveries.redeliver': PhraseWebhookDelivery;
	'webhooks.create': PhraseWebhook;
	'webhooks.delete': {
		/** Phrase Strings accepted the call; it answered with no body. */
		success: true;
	};
	'webhooks.get': PhraseWebhook;
	'webhooks.list': Array<PhraseWebhook>;
	'webhooks.test': PhraseWebhook;
	'webhooks.update': PhraseWebhook;
};
