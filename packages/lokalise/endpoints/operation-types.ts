// Generated from Lokalise's OpenAPI spec (https://developers.lokalise.com/openapi/lokalise-api-without-branches.yml,
// fetched 2026-12-08); lokalise-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

import type { FileOutput } from 'corsair/http';

export type LokaliseJsonValue =
	| null
	| boolean
	| number
	| string
	| LokaliseJsonValue[]
	| { [key: string]: LokaliseJsonValue | undefined };

export const LOKALISE_OPERATION_IDS = [
	'paymentCards.create',
	'paymentCards.delete',
	'paymentCards.get',
	'paymentCards.list',
	'projects.branches.create',
	'projects.branches.delete',
	'projects.branches.get',
	'projects.branches.list',
	'projects.branches.replace',
	'projects.branchesMerge.create',
	'projects.comments.list',
	'projects.contributors.create',
	'projects.contributors.delete',
	'projects.contributors.get',
	'projects.contributors.list',
	'projects.contributors.replace',
	'projects.contributorsImport.create',
	'projects.contributorsImport.deleteAll',
	'projects.contributorsJobs.get',
	'projects.contributorsMe.get',
	'projects.create',
	'projects.customTranslationStatuses.create',
	'projects.customTranslationStatuses.delete',
	'projects.customTranslationStatuses.get',
	'projects.customTranslationStatuses.list',
	'projects.customTranslationStatuses.replace',
	'projects.customTranslationStatusesColors.get',
	'projects.delete',
	'projects.empty.replace',
	'projects.files.delete',
	'projects.files.list',
	'projects.filesAsyncDownload.create',
	'projects.filesDownload.create',
	'projects.filesUpload.create',
	'projects.get',
	'projects.glossaryTerms.create',
	'projects.glossaryTerms.deleteMany',
	'projects.glossaryTerms.get',
	'projects.glossaryTerms.list',
	'projects.glossaryTerms.replace',
	'projects.keys.create',
	'projects.keys.delete',
	'projects.keys.deleteMany',
	'projects.keys.get',
	'projects.keys.list',
	'projects.keys.replace',
	'projects.keys.updateMany',
	'projects.keysComments.create',
	'projects.keysComments.delete',
	'projects.keysComments.get',
	'projects.keysComments.list',
	'projects.keysSegments.get',
	'projects.keysSegments.list',
	'projects.keysSegments.replace',
	'projects.languages.create',
	'projects.languages.delete',
	'projects.languages.get',
	'projects.languages.list',
	'projects.languages.replace',
	'projects.list',
	'projects.processes.get',
	'projects.processes.list',
	'projects.replace',
	'projects.screenshots.create',
	'projects.screenshots.delete',
	'projects.screenshots.get',
	'projects.screenshots.list',
	'projects.screenshots.replace',
	'projects.snapshots.create',
	'projects.snapshots.delete',
	'projects.snapshots.list',
	'projects.snapshots.restore',
	'projects.tasks.create',
	'projects.tasks.delete',
	'projects.tasks.get',
	'projects.tasks.list',
	'projects.tasks.replace',
	'projects.tasksEditMetrics.get',
	'projects.tasksEditMetricsKeys.list',
	'projects.tasksUsageMetrics.get',
	'projects.tokens.create',
	'projects.translations.get',
	'projects.translations.list',
	'projects.translations.replace',
	'projects.webhooks.create',
	'projects.webhooks.delete',
	'projects.webhooks.get',
	'projects.webhooks.list',
	'projects.webhooks.replace',
	'projects.webhooksSecretRegenerate.update',
	'system.languages.list',
	'teams.billingDetails.create',
	'teams.billingDetails.get',
	'teams.billingDetails.replace',
	'teams.get',
	'teams.groups.create',
	'teams.groups.delete',
	'teams.groups.get',
	'teams.groups.list',
	'teams.groups.replace',
	'teams.groupsMembersAdd.replace',
	'teams.groupsMembersRemove.replace',
	'teams.groupsProjectsAdd.replace',
	'teams.groupsProjectsRemove.replace',
	'teams.list',
	'teams.orders.create',
	'teams.orders.get',
	'teams.orders.list',
	'teams.projectsWorkflowRuns.get',
	'teams.projectsWorkflowRuns.list',
	'teams.projectsWorkflows.get',
	'teams.projectsWorkflows.list',
	'teams.projectsWorkflowsActions.run',
	'teams.roles.list',
	'teams.translationProviders.get',
	'teams.translationProviders.list',
	'teams.users.delete',
	'teams.users.get',
	'teams.users.list',
	'teams.users.replace',
	'users.get',
] as const;

export type LokaliseOperationId = (typeof LOKALISE_OPERATION_IDS)[number];

export type LokaliseBranchBranches = {
	/** A unique identifier of the branch. */
	branch_id?: number | null;
	/** Branch name. */
	name?: string | null;
	/** Date of branch creation. */
	created_at?: string | null;
	/** Unix timestamp when branch was created. */
	created_at_timestamp?: number | null;
	/** An identifier of a user who has created the branch. */
	created_by?: number | null;
	/** An e-mail of a user who has created the branch. */
	created_by_email?: string | null;
};

export type LokaliseComments = {
	/** A unique identifier of the comment. */
	comment_id?: number | null;
	/** Identifier of a key, the comment is attached to. */
	key_id?: number | null;
	/** The comment message. */
	comment?: string | null;
	/** Identifier of a user, who has left the comment. */
	added_by?: number | null;
	/** E-mail of a user, who has left the comment. */
	added_by_email?: string | null;
	/** Date and time the comment was added. */
	added_at?: string | null;
	/** Unix timestamp the comment was added. */
	added_at_timestamp?: number | null;
};

export type LokaliseContributors = {
	/** A unique identifier of the user. */
	user_id?: number | null;
	/** E-mail associated with this user. */
	email?: string | null;
	/** Full name as set by the user. */
	fullname?: string | null;
	/** Date/time at which the user was created. */
	created_at?: string | null;
	/** Unix timestamp when the user was created. */
	created_at_timestamp?: number | null;
	/** Whether the user has Admin access to the project. From the new permission release onwards is deprecated. */
	is_admin?: boolean | null;
	/** Whether the user has Reviewer access to the project. From the new permission release onwards is deprecated. */
	is_reviewer?: boolean | null;
	/** Permission template id attached to the user */
	role_id?: number | null;
	/** List of languages, accessible to the user. */
	languages?: Array<{
		/** Language ID. */
		lang_id?: number | null;
		/** Language code. */
		lang_iso?: string | null;
		/** Language name. */
		lang_name?: string | null;
		/** Whether the user has write access to the language. */
		is_writable?: boolean | null;
	}> | null;
	/** List of user permissions. */
	admin_rights?: Array<LokaliseJsonValue> | null;
};

export type LokaliseDetailedTasks = {
	/** A unique task identifier. */
	task_id?: number | null;
	/** Task title. */
	title?: string | null;
	/** Short description of the task. */
	description?: string | null;
	/** Status of the task. Allowed values are <code>completed</code>, <code>in_progress</code>, <code>created</code>, <code>queued</code>. */
	status?: string | null;
	/** Task progress in percents (0% - 100%). */
	progress?: number | null;
	/** Due date. */
	due_date?: string | null;
	/** Unix timestamp of the Due date. */
	due_date_timestamp?: number | null;
	/** Total number of keys in the task. */
	keys_count?: number | null;
	/** Total number of source words in the task. */
	words_count?: number | null;
	/** Date and time of the task creation. */
	created_at?: string | null;
	/** Unix timestamp when the task was created. */
	created_at_timestamp?: number | null;
	/** Identifier of a user, who has created the task. */
	created_by?: number | null;
	/** E-mail of a user, who has created the task. */
	created_by_email?: string | null;
	/** A fullname of a user, who has created the task. */
	created_by_fullname?: string | null;
	/** Can task be assigned as a parent task. */
	can_be_parent?: boolean | null;
	/** <code>translation</code>, <code>automatic_translation</code>, <code>lqa_by_ai</code> or <code>review</code>. */
	task_type?: string | null;
	/** ID of the parent task. */
	parent_task_id?: number | null;
	/** Tags that will be added to affected keys when task is closed. */
	closing_tags?: Array<LokaliseJsonValue> | null;
	/** If set to true, will lock translations for non-assigned project members. */
	do_lock_translations?: boolean | null;
	/** List of languages in the task. */
	languages?: Array<{
		/** Language code. */
		language_iso?: string | null;
		/** A unique language identifier in the system. */
		language_id?: number | null;
		/** Language name. */
		language_name?: string | null;
		/** List of users, assigned to work on the language. */
		users?: Array<LokaliseJsonValue> | null;
		/** List of groups, assigned to work on the language. */
		groups?: {
			group?: {
				/** A unique identifier of the user group. */
				id?: number | null;
				/** Name of the group. */
				name?: string | null;
			} | null;
		} | null;
		/** List of keys identifiers, included in task for this language. */
		keys?: Array<LokaliseJsonValue> | null;
		/** Status of the language in the task. Allowed values are <code>completed</code>, <code>in progress</code>, <code>created</code>. */
		status?: string | null;
		/** Language progress in percents (0% - 100%). */
		progress?: number | null;
		/** Deprecated. We return data for compatibility, but please, rely on "tm_leverage" instead. */
		initial_tm_leverage?: {
			/** Number of words with TM match from 0% to 60%. */
			'0%+'?: number | null;
			/** Number of words with TM match from 60% to 75%. */
			'60%+'?: number | null;
			/** Number of words with TM match from 75% to 95%. */
			'75%+'?: number | null;
			/** Number of words with TM match from 95% to 100%. */
			'95%+'?: number | null;
			/** Number of words with TM 100% match. */
			'100%'?: number | null;
		} | null;
		/** Translation Memory leverage calculated for a task. It indicates how many words translators can fetch from the memory instead of translating everything from scratch. For large tasks it may take time to calculate TM leverage after the task creation. If the "status" is "pending", you will see null… */
		tm_leverage?: {
			/** Status of the translation memory leverage. */
			status?: string | null;
			value?: {
				/** Number of words with TM match from 0% to 50%. */
				'0%+'?: number | null;
				/** Number of words with TM match from 50% to 75%. */
				'50%+'?: number | null;
				/** Number of words with TM match from 75% to 85%. */
				'75%+'?: number | null;
				/** Number of words with TM match from 85% to 95%. */
				'85%+'?: number | null;
				/** Number of words with TM match from 95% to 100%. */
				'95%+'?: number | null;
				/** Number of words with TM 100% match. */
				'100%'?: number | null;
			} | null;
		} | null;
		/** Number of keys for the language. */
		keys_count?: number | null;
		/** Number of source words for the language. */
		words_count?: number | null;
		/** Number of translated words for the language. */
		done_words_count?: number | null;
		/** Date and time of the language completion. */
		completed_at?: string | null;
		/** Unix timestamp when the language was completed. */
		completed_at_timestamp?: number | null;
		/** Identifier of a user, who has completed the language. */
		completed_by?: number | null;
		/** E-mail of a user, who has completed the language. */
		completed_by_email?: string | null;
		/** Fullname of a user, who has completed the language. */
		completed_by_fullname?: string | null;
	}> | null;
	/** Source language code of the task. */
	source_language_iso?: string | null;
	/** Whether languages should be closed automatically upon completion of the last item. */
	auto_close_languages?: boolean | null;
	/** Whether the task should be automatically closed upon all language completion. */
	auto_close_task?: boolean | null;
	/** Whether the <code>translation</code> task items should be automatically marked as completed on edit. */
	auto_close_items?: boolean | null;
	/** Date and time of the task completion. */
	completed_at?: string | null;
	/** Unix timestamp when the task was completed. */
	completed_at_timestamp?: number | null;
	/** Identifier of a user, who has completed the task. */
	completed_by?: number | null;
	/** E-mail of a user, who has completed the task. */
	completed_by_email?: string | null;
	/** Fullname of a user, who has completed the task. */
	completed_by_fullname?: string | null;
	/** IDs of custom translation statuses that will be applied to task items after item is completed. */
	custom_translation_status_ids?: Array<LokaliseJsonValue> | null;
};

export type LokaliseFiles = {
	/** A unique identifier of the file. */
	file_id?: number | null;
	/** File name. */
	filename?: string | null;
	/** Total number of keys, associated with this file. */
	key_count?: number | null;
};

export type LokaliseGlossaryTerms = {
	/** A unique identifier of the glossary term. */
	id?: number | null;
	/** The term added to the glossary. */
	term?: string | null;
	/** Explanation of the term. */
	description?: string | null;
	/** Indicates whether term is case-sensitive. */
	caseSensitive?: boolean | null;
	/** Indicates whether the term should be translatable or not. */
	translatable?: boolean | null;
	/** If true, the term must not be used in translations. */
	forbidden?: boolean | null;
	/** List of translations for the term. */
	translations?: Array<{
		/** Language ID. */
		langId?: number | null;
		/** Language name. */
		langName?: string | null;
		/** Language ISO code. */
		langIso?: string | null;
		/** Translation of the term. */
		translation?: string | null;
		/** Description of the translation. */
		description?: string | null;
	}> | null;
	/** List of tags for the term. */
	tags?: Array<string> | null;
	/** Project ID for which the term resides. */
	projectId?: string | null;
	/** Creation date and time of the term. */
	createdAt?: string | null;
	/** Last updated date and time of the term. */
	updatedAt?: string | null;
};

export type LokaliseKeys = {
	/** A unique identifier of the key. */
	key_id?: number | null;
	/** Creation date of the key. */
	created_at?: string | null;
	/** Unix timestamp when the key was created. */
	created_at_timestamp?: number | null;
	/** An object containing key names for all platforms. You may need to enable "Per-platform key names" in project settings in order to alter key names for each platform individually. Note, when creating/updating keys, depending on your project settings (Per-platform key names) you may be required to… */
	key_name?: {
		/** "iOS" platform key name. */
		ios?: string | null;
		/** "Android" platform key name. */
		android?: string | null;
		/** "Web" platform key name. */
		web?: string | null;
		/** "Other" platform key name. */
		other?: string | null;
	} | null;
	/** An object containing key filename attribute for each platform. */
	filenames?: {
		/** "iOS" platform filename. */
		ios?: string | null;
		/** "Android" platform filename. */
		android?: string | null;
		/** "Web" platform filename. */
		web?: string | null;
		/** "Other" platform filename. */
		other?: string | null;
	} | null;
	/** Description of the key. */
	description?: string | null;
	/** List of platforms, enabled for this key. */
	platforms?: Array<LokaliseJsonValue> | null;
	/** List of tags for this key. */
	tags?: Array<LokaliseJsonValue> | null;
	/** Comments for this key. */
	comments?: Array<{
		/** Unique identifier of the comment. */
		comment_id?: number | null;
		/** The comment. */
		comment?: string | null;
		/** Unique identifier of a user, who has left the comment. */
		added_by?: number | null;
		/** E-mail of a user, who has left the comment. */
		added_by_email?: string | null;
		/** Date the comment has been added. */
		added_at?: string | null;
		/** Unix timestamp when the comment has been added. */
		added_at_timestamp?: number | null;
	}> | null;
	/** Screenshots, attached to this key. */
	screenshots?: Array<{
		/** A unique identifier of the screenshot. */
		screenshot_id?: number | null;
		/** List of key identifiers, the screenshot is attached to. */
		key_ids?: Array<LokaliseJsonValue> | null;
		/** Link to the screenshot. */
		url?: string | null;
		/** Screenshot title. */
		title?: string | null;
		/** Description of the screenshot. */
		description?: string | null;
		/** List of screenshot tags. */
		screenshot_tags?: Array<LokaliseJsonValue> | null;
		/** Width of the screenshot, in pixels. */
		width?: number | null;
		/** Height of the screenshot, in pixels. */
		height?: number | null;
		/** Creation date of the screenshot. */
		created_at?: string | null;
		/** Unix timestamp when the screenshot was created. */
		created_at_timestamp?: number | null;
	}> | null;
	/** Translations for all languages. */
	translations?: Array<{
		/** Unique identifier of translation entry. */
		translation_id?: number | null;
		/** A unique identifier of the key. */
		key_id?: number | null;
		/** Unique code of the language of the translation. */
		language_iso?: string | null;
		/** The actual translation. Pass as an object, in case it includes plural forms and <code>is_plural</code> is <code>true</code>. */
		translation?: string | null;
		/** Identifier of a user, who has updated the translation. */
		modified_by?: number | null;
		/** E-mail of a user, who has updated the translation. */
		modified_by_email?: string | null;
		/** Date of last modification of the translation. */
		modified_at?: string | null;
		/** Unix timestamp of last modification of the translation. */
		modified_at_timestamp?: number | null;
		/** Whether the translation is marked as Reviewed. */
		is_reviewed?: boolean | null;
		/** Whether the translation is marked as Unverified. */
		is_unverified?: boolean | null;
		/** Identifier of the user, who has reviewed the translation (if reviewed). */
		reviewed_by?: number | null;
		/** Number of words in the translation. */
		words?: number | null;
		/** Array consisting of <a href="#object-translation-statuses">Custom Translation Status</a> objects. */
		custom_translation_statuses?: Array<LokaliseJsonValue> | null;
		/** Identifier of the task, if the key is a part of one, or <code>null</code> if it's not. */
		task_id?: number | null;
	}> | null;
	/** Whether this key is plural. */
	is_plural?: boolean | null;
	/** Optional custom plural name (used in some formats). */
	plural_name?: string | null;
	/** Whether this key is hidden from non-admins (translators). */
	is_hidden?: boolean | null;
	/** Whether this key is archived. */
	is_archived?: boolean | null;
	/** Optional context of the key (used with some file formats). */
	context?: string | null;
	/** Number of words in base language. */
	base_words?: number | null;
	/** Maximum allowed number of characters in translations for this key. */
	char_limit?: number | null;
	/** JSON containing <a href="https://docs.lokalise.com/developer-docs/custom-key-attributes">custom attributes</a> (if any). */
	custom_attributes?: Array<LokaliseJsonValue> | null;
	/** Date of the latest key update (including screenshots and comments). */
	modified_at?: string | null;
	/** Unix timestamp of the latest key update (including screenshots and comments). */
	modified_at_timestamp?: number | null;
	/** Date of the latest key translation update. */
	translations_modified_at?: string | null;
	/** Unix timestamp of the latest key translation update. */
	translations_modified_at_timestamp?: number | null;
};

export type LokaliseLanguages = {
	/** A unique language identifier in the system. */
	lang_id?: number | null;
	/** Language/locale code. */
	lang_iso?: string | null;
	/** Language name. */
	lang_name?: string | null;
	/** Whether the language is Right-To-Left. */
	is_rtl?: boolean | null;
	/** List of supported plural forms. */
	plural_forms?: Array<LokaliseJsonValue> | null;
	/** Country code, associated with the language. */
	cc_iso?: string | null;
};

export type LokaliseOrders = {
	/** A unique order identifier. */
	order_id?: string | null;
	/** Project identifier. */
	project_id?: string | null;
	/** Branch name. */
	branch?: string | null;
	/** Payment method. Possible values are <code>credit_card</code>, <code>team_credit</code>, <code>none</code>. <code>null</code> will be returned for orders made before the attribute was introduced. */
	payment_method?: string | null;
	/** Identifier of the card used for payment. */
	card_id?: number | null;
	/** Status of the order. Possible values are <code>in progress</code>, <code>completed</code>. <code>processing</code>, <code>draft</code> in case if <code>dry_run</code> = <code>true</code>. */
	status?: string | null;
	/** Date and time of the order creation. */
	created_at?: string | null;
	/** Unix timestamp when the order was created. */
	created_at_timestamp?: number | null;
	/** Identifier of a user, who has created the order. */
	created_by?: number | null;
	/** E-mail of a user, who has created the order. */
	created_by_email?: string | null;
	/** Source language code of the order. */
	source_language_iso?: string | null;
	/** List of target languages. */
	target_language_isos?: Array<LokaliseJsonValue> | null;
	/** List of keys identifiers, included in the order. */
	keys?: Array<LokaliseJsonValue> | null;
	/** Object, where object key is target language iso code and value is the translatable word count. */
	source_words?: {
		/** Language iso code. */
		'{key}'?: string | null;
		/** Translatable word count. */
		'{value}'?: number | null;
	} | null;
	/** Translation provider slug. */
	provider_slug?: string | null;
	/** Style of the translation, applies to <code>gengo</code> provider only. */
	translation_style?: string | null;
	/** Tier of the translation. Tiers depend on provider. */
	translation_tier?: number | null;
	/** Tier name. */
	translation_tier_name?: string | null;
	/** Order briefing. */
	briefing?: string | null;
	/** Default true, can be set only with <code>google</code> and <code>deepl</code> providers. */
	is_saved_to_translation_memory?: boolean | null;
	/** Total cost of the order in major currency units (USD) */
	total?: number | null;
};

export type LokalisePaymentCards = {
	/** A unique identifier of the card. */
	card_id?: number | null;
	/** Last 4 digits of the card. */
	last4?: string | null;
	/** Card brand. */
	brand?: string | null;
	/** Date/time at which the card was created. */
	created_at?: string | null;
	/** Unix timestamp when the card was created. */
	created_at_timestamp?: number | null;
};

export type LokalisePermissionTemplate = {
	/** Id of permission template */
	id?: number | null;
	/** Name of a permission template holder */
	role?: string | null;
	/** List of permissions in simple list format */
	permissions?: Array<string> | null;
	/** Description of a permission template */
	description?: string | null;
	/** Tag type attached to the role, needed only for display purposes */
	tag?: string | null;
	/** Attached tag colour for displaying in interface */
	tagColor?: string | null;
	/** Helper for a tag for displaying in interface */
	tagInfo?: string | null;
	/** Shows if permission template enables all read only languages (calculated based on permissions attached) */
	doesEnableAllReadOnlyLanguages?: boolean | null;
};

export type LokaliseProjects = {
	/** A unique project identifier. */
	project_id?: string | null;
	/** Project type descriptor. Allowed values are <code>localization_files</code> or <code>paged_documents</code>. */
	project_type?: string | null;
	/** Project name. */
	name?: string | null;
	/** Description of the project. */
	description?: string | null;
	/** Date of project creation. */
	created_at?: string | null;
	/** Unix timestamp when project was created. */
	created_at_timestamp?: number | null;
	/** An identifier of a user who has created the project. */
	created_by?: number | null;
	/** An e-mail of a user who has created the project. */
	created_by_email?: string | null;
	/** A unique identifier of the team, the project belongs to. */
	team_id?: number | null;
	/** A unique identifier of the project default language. */
	base_language_id?: number | null;
	/** A language/locale code of the project default language. */
	base_language_iso?: string | null;
	/** An object containing project settings. */
	settings?: {
		/** If enabled project has different key names for different platforms. */
		per_platform_key_names?: boolean | null;
		/** If enabled contributors has reviewer access for project. */
		reviewing?: boolean | null;
		/** If enabled Lokalise will automatically mark translations Unverified in case translation of base language was changed. */
		auto_toggle_unverified?: boolean | null;
		/** If enabled translators are able to download and upload translations as XLIFF files from the Editor. */
		offline_translation?: boolean | null;
		/** If enabled keys are allowed to be modified. */
		key_editing?: boolean | null;
		/** If enabled inline machine translations are enabled to all project users. */
		inline_machine_translations?: boolean | null;
		/** If enabled then branching will be available. */
		branching?: boolean | null;
		/** If enabled then segmentation will be available. */
		segmentation?: boolean | null;
		/** If enabled then custom translation statuses will be available. */
		custom_translation_statuses?: boolean | null;
		/** If enabled then multiple custom translation statuses will be allowed. */
		custom_translation_statuses_allow_multiple?: boolean | null;
		/** If enabled then translators will be allowed to preview content by downloading target files from the Editor */
		contributor_preview_download_enabled?: boolean | null;
	} | null;
	/** An object containing project statistics, QA issues and project languages progress. */
	statistics?: {
		/** Overall percent of project progress. */
		progress_total?: number | null;
		/** Count of keys in the project. */
		keys_total?: number | null;
		/** Team members count in the project. */
		team?: number | null;
		/** Count of words in a base language of the project. */
		base_words?: number | null;
		/** Overall count of QA issues in the project. */
		qa_issues_total?: number | null;
		/** An object containing count for each QA issue type. */
		qa_issues?: {
			/** Count of not reviewed translations. */
			not_reviewed?: number | null;
			/** Count of unverified translations. */
			unverified?: number | null;
			/** Count of translations with spelling and/or grammar errors. */
			spelling_grammar?: number | null;
			/** Count of translations with inconsistent placeholders (source vs target). */
			inconsistent_placeholders?: number | null;
			/** Count of translations with inconsistent HTML tags (source vs target). */
			inconsistent_html?: number | null;
			/** Count of translations with different number of URLs (source vs target). */
			different_number_of_urls?: number | null;
			/** Count of translations with different URLs (source vs target). */
			different_urls?: number | null;
			/** Count of translations with leading whitespace. */
			leading_whitespace?: number | null;
			/** Count of translations with trailing whitespace. */
			trailing_whitespace?: number | null;
			/** Count of translations with different number of email address (source vs target). */
			different_number_of_email_address?: number | null;
			/** Count of translations with different email address (source vs target). */
			different_email_address?: number | null;
			/** Count of translations with different brackets (source vs target). */
			different_brackets?: number | null;
			/** Count of translations with different numbers (source vs target). */
			different_numbers?: number | null;
			/** Count of translations with double spaces (target). */
			double_space?: number | null;
			/** Count of invalid use of [VOID], [TRUE], [FALSE] placeholders (target). */
			special_placeholder?: number | null;
			/** Count of unbalanced brackets (target). */
			unbalanced_brackets?: number | null;
		} | null;
		/** An array of project languages with progress percent. */
		languages?: Array<{
			/** A unique language identifier in the system. */
			language_id?: number | null;
			/** Language/locale code. */
			language_iso?: string | null;
			/** Unique language identifier for connecting language and project. */
			project_language_id?: string | null;
			/** Unique language identifier (UUID) for connecting language and project. */
			project_language_uuid?: string | null;
			/** Translated keys percent. */
			progress?: number | null;
			/** Count of words remaining to translate from projects base language. */
			words_to_do?: number | null;
		}> | null;
	} | null;
};

export type LokaliseQueuedProcesses = {
	/** A unique process identifier. */
	process_id?: string | null;
	/** The type of the process. Can be <code>file-import</code>, <code>sketch-import</code> or <code>bulk-apply-tm</code>. */
	type?: string | null;
	/** Current status of the process. Can be <code>queued</code>, <code>pre_processing</code>, <code>running</code>, <code>post_processing</code>, <code>cancelled</code>, <code>finished</code> or <code>failed</code>. */
	status?: string | null;
	/** Can contain a message related to the current process status (such as an error message). */
	message?: string | null;
	/** ID of a user who initiated the process. */
	created_by?: number | null;
	/** email of a user who initiated the process. */
	created_by_email?: string | null;
	/** Date of when the process was created in the queue. */
	created_at?: string | null;
	/** Unix timestamp of when the process was created in the queue. */
	created_at_timestamp?: number | null;
};

export type LokaliseScreenshots = {
	/** A unique identifier of the screenshot. */
	screenshot_id?: number | null;
	/** List of key identifiers, the screenshot is attached to. */
	key_ids?: Array<LokaliseJsonValue> | null;
	/** List of key keys with coordinates. */
	keys?: Array<{
		/** A unique identifier of the key. */
		key_id?: number | null;
		/** Key coordinates of the key area */
		coordinates?: {
			/** <code>x</code> position of the left-top corner */
			left?: number | null;
			/** <code>y</code> position of the left-top corner */
			top?: number | null;
			/** width (pixels) of the area */
			width?: number | null;
			/** height (pixels) of the area */
			height?: number | null;
		} | null;
	}> | null;
	/** Link to the screenshot. */
	url?: string | null;
	/** Screenshot title. */
	title?: string | null;
	/** Description of the screenshot. */
	description?: string | null;
	/** List of screenshot tags. */
	screenshot_tags?: Array<LokaliseJsonValue> | null;
	/** Width of the screenshot, in pixels. */
	width?: number | null;
	/** Height of the screenshot, in pixels. */
	height?: number | null;
	/** Creation date of the screenshot. */
	created_at?: string | null;
	/** Unix timestamp when the screenshot was created. */
	created_at_timestamp?: number | null;
};

export type LokaliseSegments = {
	/** Segment number. */
	segment_number?: number | null;
	/** Language code. */
	language_iso?: string | null;
	/** Date and time of last translation modification. */
	modified_at?: string | null;
	/** Unix timestamp of last translation modification. */
	modified_at_timestamp?: number | null;
	/** Identifier of the user, who made last modification. */
	modified_by?: number | null;
	/** E-mail of the user, who made last modification. */
	modified_by_email?: string | null;
	/** The actual segment content. Pass as an object, in case it includes plural forms and <code>is_plural</code> is <code>true</code>. */
	value?: string | null;
	/** Whether the Fuzzy flag is enabled. (Note: Fuzzy is called Unverified in the editor now). */
	is_fuzzy?: boolean | null;
	/** Whether the Reviewed flag is enabled. */
	is_reviewed?: boolean | null;
	/** Identifier of the user, who has reviewed the translation (if reviewed). */
	reviewed_by?: number | null;
	/** Number of words in the translation. */
	words?: number | null;
	/** Array consisting of <a href="#object-translation-statuses">Custom Translation Status</a> objects. */
	custom_translation_statuses?: Array<LokaliseJsonValue> | null;
};

export type LokaliseSnapshots = {
	/** A unique identifier of the snapshot. */
	snapshot_id?: number | null;
	/** Snapshot title. */
	title?: string | null;
	/** Date and time of the snapshot creation. */
	created_at?: string | null;
	/** Unix timestamp when the snapshot was created. */
	created_at_timestamp?: string | null;
	/** Identifier of a user, who has created the snapshot. */
	created_by?: number | null;
	/** E-mail of a user, who has created the snapshot. */
	created_by_email?: string | null;
};

export type LokaliseTasks = {
	/** A unique task identifier. */
	task_id?: number | null;
	/** Task title. */
	title?: string | null;
	/** Short description of the task. */
	description?: string | null;
	/** Status of the task. Allowed values are <code>completed</code>, <code>in_progress</code>, <code>created</code>, <code>queued</code>. */
	status?: string | null;
	/** Task progress in percents (0% - 100%). */
	progress?: number | null;
	/** Due date. */
	due_date?: string | null;
	/** Unix timestamp of the Due date. */
	due_date_timestamp?: number | null;
	/** Total number of keys in the task. */
	keys_count?: number | null;
	/** Total number of source words in the task. */
	words_count?: number | null;
	/** Date and time of the task creation. */
	created_at?: string | null;
	/** Unix timestamp when the task was created. */
	created_at_timestamp?: number | null;
	/** Identifier of a user, who has created the task. */
	created_by?: number | null;
	/** E-mail of a user, who has created the task. */
	created_by_email?: string | null;
	/** Can task be assigned as a parent task. */
	can_be_parent?: boolean | null;
	/** <code>translation</code>, <code>automatic_translation</code>, <code>lqa_by_ai</code> or <code>review</code>. */
	task_type?: string | null;
	/** ID of the parent task. */
	parent_task_id?: number | null;
	/** Tags that will be added to affected keys when task is closed. */
	closing_tags?: Array<LokaliseJsonValue> | null;
	/** If set to true, will lock translations for non-assigned project members. */
	do_lock_translations?: boolean | null;
	/** List of languages in the task. */
	languages?: Array<{
		/** Language code. */
		language_iso?: string | null;
		/** A unique language identifier in the system. */
		language_id?: number | null;
		/** Language name. */
		language_name?: string | null;
		/** List of users, assigned to work on the language. */
		users?: Array<LokaliseJsonValue> | null;
		/** List of groups, assigned to work on the language. */
		groups?: {
			group?: {
				/** A unique identifier of the user group. */
				id?: number | null;
				/** Name of the group. */
				name?: string | null;
			} | null;
		} | null;
		/** List of keys identifiers, included in task for this language. */
		keys?: Array<LokaliseJsonValue> | null;
		/** Status of the language in the task. Allowed values are <code>completed</code>, <code>in progress</code>, <code>created</code>. */
		status?: string | null;
		/** Language progress in percents (0% - 100%). */
		progress?: number | null;
		/** Deprecated. We return data for compatibility, but please, rely on "tm_leverage" instead. */
		initial_tm_leverage?: {
			/** Number of words with TM match from 0% to 60%. */
			'0%+'?: number | null;
			/** Number of words with TM match from 60% to 75%. */
			'60%+'?: number | null;
			/** Number of words with TM match from 75% to 95%. */
			'75%+'?: number | null;
			/** Number of words with TM match from 95% to 100%. */
			'95%+'?: number | null;
			/** Number of words with TM 100% match. */
			'100%'?: number | null;
		} | null;
		/** Translation Memory leverage calculated for a task. It indicates how many words translators can fetch from the memory instead of translating everything from scratch. For large tasks it may take time to calculate TM leverage after the task creation. If the "status" is "pending", you will see null… */
		tm_leverage?: {
			/** Status of the translation memory leverage. */
			status?: string | null;
			value?: {
				/** Number of words with TM match from 0% to 50%. */
				'0%+'?: number | null;
				/** Number of words with TM match from 50% to 75%. */
				'50%+'?: number | null;
				/** Number of words with TM match from 75% to 85%. */
				'75%+'?: number | null;
				/** Number of words with TM match from 85% to 95%. */
				'85%+'?: number | null;
				/** Number of words with TM match from 95% to 100%. */
				'95%+'?: number | null;
				/** Number of words with TM 100% match. */
				'100%'?: number | null;
			} | null;
		} | null;
		/** Number of keys for the language. */
		keys_count?: number | null;
		/** Number of source words for the language. */
		words_count?: number | null;
		/** Number of translated words for the language. */
		done_words_count?: number | null;
		/** Date and time of the language completion. */
		completed_at?: string | null;
		/** Unix timestamp when the language was completed. */
		completed_at_timestamp?: number | null;
		/** Identifier of a user, who has completed the language. */
		completed_by?: number | null;
		/** E-mail of a user, who has completed the language. */
		completed_by_email?: string | null;
	}> | null;
	/** Source language code of the task. */
	source_language_iso?: string | null;
	/** Whether languages should be closed automatically upon completion of the last item. */
	auto_close_languages?: boolean | null;
	/** Whether the task should be automatically closed upon all language completion. */
	auto_close_task?: boolean | null;
	/** Whether the <code>translation</code> task items should be automatically marked as completed on edit. */
	auto_close_items?: boolean | null;
	/** Date and time of the task completion. */
	completed_at?: string | null;
	/** Unix timestamp when the task was completed. */
	completed_at_timestamp?: number | null;
	/** Identifier of a user, who has completed the task. */
	completed_by?: number | null;
	/** E-mail of a user, who has completed the task. */
	completed_by_email?: string | null;
	/** IDs of custom translation statuses that will be applied to task items after item is completed. */
	custom_translation_status_ids?: Array<LokaliseJsonValue> | null;
};

export type LokaliseTeamDetails = {
	/** A unique team identifier. */
	team_id?: number | null;
	/** Team UUID. */
	uuid?: string | null;
	/** Team name. */
	name?: string | null;
	/** Date and time when team was created. */
	created_at?: string | null;
	/** Unix timestamp when the team was created. */
	created_at_timestamp?: number | null;
	/** Current subscription plan of the team. */
	plan?: string | null;
	/** Logo url of a team. */
	logo_url?: string | null;
	/** Role in a team for a requesting user. */
	role?: string | null;
	/** Current quota usage. */
	quota_usage?: {
		/** Number of users in the team. */
		users?: number | null;
		/** Number of keys used across all team projects. */
		keys?: number | null;
		/** Number of projects in the team. */
		projects?: number | null;
		/** Number of monthly active users (for Lokalise SDK). */
		mau?: number | null;
		/** Number of bytes used in Lokalise OTA */
		trafficBytes?: number | null;
		/** Number of Lokalise AI words consumed by the team. */
		ai_words?: number | null;
	} | null;
	/** Quotas allocated to the team. */
	quota_allowed?: {
		/** Total number of users allocated to the team. */
		users?: number | null;
		/** Total number of keys allocated across all team projects. */
		keys?: number | null;
		/** Total number of projects allocated to the team. */
		projects?: number | null;
		/** Total number of monthly active users allocated to the team (for Lokalise SDK). */
		mau?: number | null;
		/** Number of bytes allowed in Lokalise OTA */
		trafficBytes?: number | null;
		/** Total number of Lokalise AI words allocated to the team. */
		ai_words?: number | null;
	} | null;
	/** If team is suspended */
	is_team_suspended?: boolean | null;
	/** Shows if end of trial period happened already */
	is_end_of_trial_active?: boolean | null;
	/** Shows days of trial left */
	trial_days_left?: number | null;
};

export type LokaliseTeamUserBillingDetails = {
	/** Email for invoices and translation orders */
	billing_email?: string | null;
	/** Country code as described in ISO 3166 (alpha-2 code) */
	country_code?: string | null;
	/** Valid postal code for specified country */
	zip?: string | null;
	/** <code>Required</code> if country code is <code>US</code> */
	state_code?: string | null;
	/** Address line 1 */
	address1?: string | null;
	/** Address line 2 */
	address2?: string | null;
	/** City */
	city?: string | null;
	/** Phone */
	phone?: string | null;
	/** Company name */
	company?: string | null;
	/** VAT number */
	vatnumber?: string | null;
};

export type LokaliseTeamUserGroups = {
	/** A unique identifier of the group. */
	group_id?: number | null;
	/** Name of the group. */
	name?: string | null;
	/** List of group permissions. */
	permissions?: {
		/** Whether the user has Admin access to the project. From the new permission release onwards is deprecated. */
		is_admin?: boolean | null;
		/** Whether the user has Reviewer access to the project. From the new permission release onwards is deprecated. */
		is_reviewer?: boolean | null;
		/** List of group administrative permissions. */
		admin_rights?: Array<LokaliseJsonValue> | null;
		/** List of languages, accessible to the user. */
		languages?: Array<{
			/** Language ID. */
			lang_id?: number | null;
			/** Language code. */
			lang_iso?: string | null;
			/** Language name. */
			lang_name?: string | null;
			/** Whether the user has write access to the language. */
			is_writable?: boolean | null;
		}> | null;
	} | null;
	/** Date/time at which the group was created. */
	created_at?: string | null;
	/** Unix timestamp when the group was created. */
	created_at_timestamp?: number | null;
	/** Team identifier. */
	team_id?: number | null;
	/** List of projects, group is added to. */
	projects?: Array<LokaliseJsonValue> | null;
	/** List of group members (user IDs). */
	members?: Array<LokaliseJsonValue> | null;
	/** Permission template id attached to the group. */
	role_id?: number | null;
};

export type LokaliseTeamUsers = {
	/** A unique identifier of the user. */
	user_id?: number | null;
	/** E-mail of the user. */
	email?: string | null;
	/** User name and last name. */
	fullname?: string | null;
	/** Date/time at which the user was created. */
	created_at?: string | null;
	/** Unix timestamp when the user was created. */
	created_at_timestamp?: number | null;
	/** Role of the user. Available roles are <code>owner</code>, <code>admin</code>, <code>member</code>, <code>biller</code>. */
	role?: string | null;
};

export type LokaliseTeams = {
	/** A unique team identifier. */
	team_id?: number | null;
	/** Team name. */
	name?: string | null;
	/** Date and time when team was created. */
	created_at?: string | null;
	/** Unix timestamp when the team was created. */
	created_at_timestamp?: number | null;
	/** Current subscription plan of the team. */
	plan?: string | null;
	/** Logo url of a team. */
	logo_url?: string | null;
	/** Role in a team for a requesting user. */
	role?: string | null;
	/** Current quota usage. */
	quota_usage?: {
		/** Number of users in the team. */
		users?: number | null;
		/** Number of keys used across all team projects. */
		keys?: number | null;
		/** Number of projects in the team. */
		projects?: number | null;
		/** Number of monthly active users (for Lokalise SDK). */
		mau?: number | null;
		/** Number of bytes used in Lokalise OTA */
		trafficBytes?: number | null;
		/** Number of Lokalise AI words consumed by the team. */
		ai_words?: number | null;
	} | null;
	/** Quotas allocated to the team. */
	quota_allowed?: {
		/** Total number of users allocated to the team. */
		users?: number | null;
		/** Total number of keys allocated across all team projects. */
		keys?: number | null;
		/** Total number of projects allocated to the team. */
		projects?: number | null;
		/** Total number of monthly active users allocated to the team (for Lokalise SDK). */
		mau?: number | null;
		/** Number of bytes allowed in Lokalise OTA */
		trafficBytes?: number | null;
		/** Total number of Lokalise AI words allocated to the team. */
		ai_words?: number | null;
	} | null;
};

export type LokaliseTranslationProviders = {
	/** A unique identifier of the provider. */
	provider_id?: number | null;
	/** Name of the provider. */
	name?: number | null;
	/** Slug of the provider. */
	slug?: string | null;
	/** Minimum total price per language pair. It's "0.00" if there is no minimum requirement. */
	price_pair_min?: number | null;
	/** Provider website. */
	website_url?: string | null;
	/** Provider description. */
	description?: string | null;
	/** Available translation tiers. */
	tiers?: {
		/** An identifier of the tier. */
		tier_id?: number | null;
		/** Name of the tier. */
		name?: string | null;
	} | null;
	/** List of language pairs and prices. */
	pairs?: {
		/** Translation tier. */
		tier_id?: number | null;
		/** Source language identifier. */
		from_lang_iso?: string | null;
		/** Source language name. */
		from_lang_name?: string | null;
		/** Target language identifier. */
		to_lang_iso?: string | null;
		/** Target language name. */
		to_lang_name?: string | null;
		/** Price per word in USD. */
		price_per_word?: number | null;
	} | null;
};

export type LokaliseTranslationStatuses = {
	/** A unique custom translation status identifier. */
	status_id?: number | null;
	/** Status title. */
	title?: string | null;
	/** Hex color of the status. */
	color?: string | null;
};

export type LokaliseTranslations = {
	/** Unique translation identifier. */
	translation_id?: number | null;
	/** Identifier of the key of the translation. */
	key_id?: number | null;
	/** Language code. */
	language_iso?: string | null;
	/** Date and time of last translation modification. */
	modified_at?: string | null;
	/** Unix timestamp of last translation modification. */
	modified_at_timestamp?: number | null;
	/** Identifier of the user, who made last modification. */
	modified_by?: number | null;
	/** E-mail of the user, who made last modification. */
	modified_by_email?: string | null;
	/** The actual translation content. Pass as an object, in case it includes plural forms and <code>is_plural</code> is <code>true</code>. */
	translation?: string | null;
	/** Whether the Unverified flag is enabled. */
	is_unverified?: boolean | null;
	/** Whether the Reviewed flag is enabled. */
	is_reviewed?: boolean | null;
	/** Identifier of the user, who has reviewed the translation (if reviewed). */
	reviewed_by?: number | null;
	/** Number of words in the translation. */
	words?: number | null;
	/** Array consisting of <a href="#object-translation-statuses">Custom Translation Status</a> objects. */
	custom_translation_statuses?: Array<LokaliseJsonValue> | null;
	/** Identifier of the task, if the key is a part of one, or <code>null</code> if it's not. */
	task_id?: number | null;
	/** If segmentation is used then this is a segment number. If not then it defaults to 1. */
	segment_number?: number | null;
	/** AI scoring (LQA) result. Returned only when <code>include_ai_scoring=1</code> is passed. <code>null</code> if no score is stored for the translation; stored scores are removed when the translation or its source text changes. */
	ai_scoring?: {
		/** Overall score from 0 to 100. Starts at 100 and adds the (negative) <code>penalty</code> of every issue, floored at 0: for example a major (-25) and a minor (-5) issue give 70. Intended as a signal for human review, not as a final quality verdict. */
		score?: number | null;
		/** Date and time the score was last generated. */
		last_updated?: string | null;
		/** Unix timestamp of when the score was last generated. */
		last_updated_timestamp?: number | null;
		/** Detected issues ordered by severity, most severe first. */
		issues?: Array<{
			/** Issue category, one of <code>accuracy</code>, <code>fluency</code>, <code>terminology</code>, <code>style</code>, <code>verity</code>, <code>design</code>, <code>locale convention</code>, <code>other</code>. */
			category?: string | null;
			/** Issue severity, one of <code>critical</code>, <code>major</code>, <code>minor</code>, <code>neutral</code>. */
			severity?: string | null;
			/** Points subtracted from the score for this issue (<code>-75</code> critical, <code>-25</code> major, <code>-5</code> minor, <code>0</code> neutral). */
			penalty?: number | null;
			/** Explanation of the issue. */
			comment?: string | null;
		}> | null;
	} | null;
};

export type LokaliseUsers = {
	/** A unique identifier of the user. */
	id?: number | null;
	/** A unique identifier of the user as UUID. */
	uuid?: string | null;
	/** E-mail of the user. */
	email?: string | null;
	/** User name and last name. */
	fullname?: string | null;
};

export type LokaliseWebhooks = {
	/** A unique identifier of the webhook. */
	webhook_id?: string | null;
	/** Specified URL. */
	url?: string | null;
	/** If webhook is limited to single branch. */
	branch?: string | null;
	/** <code>X-Secret</code> header sent with webhook requests. */
	secret?: string | null;
	/** List of events webhook is subscribed to. See our <a href="https://docs.lokalise.com/en/articles/3184756-webhooks" target="_blank" rel="noopener noreferrer">documentation</a> for available events and payload examples. */
	events?: Array<LokaliseJsonValue> | null;
	/** List of maps with languages assigned to the events. */
	event_lang_map?: Array<{
		/** Event name. */
		event?: string | null;
		/** List of languages iso codes. */
		lang_iso_codes?: Array<LokaliseJsonValue> | null;
	}> | null;
};

/** A workflow in a project, without its steps: whether it can run and when it last did. */
export type LokaliseWorkflow = {
	/** ID of the workflow */
	id?: string | null;
	/** Name of the workflow */
	name?: string | null;
	/** Workflow status. Only `live` workflows can be started; `canceled` ones were stopped by Lokalise, for example when the team lost access to Workflows */
	status?: string | null;
	/** How the workflow is started: `manual` workflows run only when started on demand, `scheduled` ones also run on their schedule */
	triggerType?: string | null;
	/** When the workflow last started a run, or null when it has never run */
	lastTriggeredAt?: string | null;
	/** When the 15-minute cooldown between runs ends, or null when the cooldown does not hold the workflow back. Only `live` workflows can be started, so a `draft` or `paused` workflow can have null here and still not be startable */
	nextManualRunAvailableAt?: string | null;
	/** When the workflow was created */
	createdAt?: string | null;
	/** When the workflow was last changed, or null when it never was */
	updatedAt?: string | null;
};

/** A run of a workflow: its status, the steps it has entered and the tasks each step created. */
export type LokaliseWorkflowRun = {
	/** Run ID */
	id?: string | null;
	/** ID of the workflow the run belongs to */
	workflowId?: string | null;
	/** Run status. A run stays `in_progress` until it completes or fails. A run that completed without finding any keys to process is `skipped` */
	status?: string | null;
	/** How the run was started: on demand (`manual`) or by the workflow schedule */
	type?: string | null;
	/** What started the run: a user in Lokalise (`ui`), an API call (`api`) or the workflow schedule (`schedule`). New values may be added, so handle values not listed here */
	source?: string | null;
	/** When the run started */
	createdAt?: string | null;
	/** Name of the workflow the run belongs to, as it is now */
	workflowName?: string | null;
	/** IDs of the languages the run translates into, as the workflow was set up when the run started */
	targetLanguageIds?: Array<string> | null;
	/** When the run completed, was skipped or failed, or null while it is in progress */
	completedAt?: string | null;
	/** Number of keys the run processes, or null until its scope is known */
	keysAffectedCount?: number | null;
	/** Step the run is on, or the step it failed on. Null once the run has completed or was skipped */
	currentStep?: {
		/** ID of the step in the workflow */
		id?: string | null;
		/** Type of the step */
		type?: string | null;
		/** Title of the step, as shown in the workflow editor */
		title?: string | null;
	} | null;
	/** Steps the run has entered, in order, ending with the step it is on. Steps the run has not reached yet are not listed: the list grows as the run progresses */
	steps?: Array<{
		/** ID of the step in the workflow */
		id?: string | null;
		/** Type of the step */
		type?: string | null;
		/** Title of the step, as shown in the workflow editor */
		title?: string | null;
		/** Step status: `completed` once the run moved past the step or finished on it, otherwise `in_progress` or `failed` like the run */
		status?: string | null;
		/** Tasks the step created, oldest first. Empty for steps that create no tasks */
		tasks?: Array<{
			/** ID of the task in the project, as returned by the Lokalise API tasks endpoints (`task_id`) */
			id?: string | null;
		}> | null;
	}> | null;
	/** Why the run failed. Null when the run has not failed, and for runs that failed before late October 2026, which have no error details */
	error?: {
		/** Why the run failed: `configuration` when the workflow settings prevent it from running, `entitlement` when the team lost access to a feature the workflow uses, `system` for an error on our side */
		type?: string | null;
		/** What went wrong */
		message?: string | null;
	} | null;
};

/** A run of a workflow, with its status and the step it is on, but not its steps. */
export type LokaliseWorkflowRunListItem = {
	/** Run ID */
	id?: string | null;
	/** ID of the workflow the run belongs to */
	workflowId?: string | null;
	/** Run status. A run stays `in_progress` until it completes or fails. A run that completed without finding any keys to process is `skipped` */
	status?: string | null;
	/** How the run was started: on demand (`manual`) or by the workflow schedule */
	type?: string | null;
	/** What started the run: a user in Lokalise (`ui`), an API call (`api`) or the workflow schedule (`schedule`). New values may be added, so handle values not listed here */
	source?: string | null;
	/** When the run started */
	createdAt?: string | null;
	/** Name of the workflow the run belongs to, as it is now */
	workflowName?: string | null;
	/** IDs of the languages the run translates into, as the workflow was set up when the run started */
	targetLanguageIds?: Array<string> | null;
	/** When the run completed, was skipped or failed, or null while it is in progress */
	completedAt?: string | null;
	/** Number of keys the run processes, or null until its scope is known */
	keysAffectedCount?: number | null;
	/** Step the run is on, or the step it failed on. Null once the run has completed or was skipped */
	currentStep?: {
		/** ID of the step in the workflow */
		id?: string | null;
		/** Type of the step */
		type?: string | null;
		/** Title of the step, as shown in the workflow editor */
		title?: string | null;
	} | null;
	/** Why the run failed. Null when the run has not failed, and for runs that failed before late October 2026, which have no error details */
	error?: {
		/** Why the run failed: `configuration` when the workflow settings prevent it from running, `entitlement` when the team lost access to a feature the workflow uses, `system` for an error on our side */
		type?: string | null;
		/** What went wrong */
		message?: string | null;
	} | null;
};

/** One run of a workflow over the keys changed since its previous run, with its overall status. */
export type LokaliseWorkflowRunSummary = {
	/** Run ID */
	id?: string | null;
	/** ID of the workflow the run belongs to */
	workflowId?: string | null;
	/** Run status. A run stays `in_progress` until it completes or fails. A run that completed without finding any keys to process is `skipped` */
	status?: string | null;
	/** How the run was started: on demand (`manual`) or by the workflow schedule */
	type?: string | null;
	/** What started the run: a user in Lokalise (`ui`), an API call (`api`) or the workflow schedule (`schedule`). New values may be added, so handle values not listed here */
	source?: string | null;
	/** When the run started */
	createdAt?: string | null;
};

export type LokaliseOperationInputs = {
	'paymentCards.create': {
		/** Card number. */
		number: string;
		/** 3-digit card CVC code. */
		cvc: string;
		/** Card expiration month (1-12). */
		exp_month: number;
		/** Card expiration year. */
		exp_year: number;
	};
	'paymentCards.delete': {
		/** A unique identifier of the card. */
		card_id: number;
	};
	'paymentCards.get': {
		/** A unique identifier of the card. */
		card_id: number;
	};
	'paymentCards.list': {
		/** Number of items to include (max 5000). */
		limit?: number;
		/** Return results starting from this page. */
		page?: number;
	};
	'projects.branches.create': {
		/** A unique project identifier */
		project_id: string;
		/** Branch name. */
		name?: string;
	};
	'projects.branches.delete': {
		/** A unique project identifier */
		project_id: string;
		/** A unique identifier of the branch. */
		branch_id: number;
	};
	'projects.branches.get': {
		/** A unique project identifier */
		project_id: string;
		/** A unique identifier of the branch. */
		branch_id: number;
	};
	'projects.branches.list': {
		/** A unique project identifier */
		project_id: string;
		/** Number of items to include (max 5000). */
		limit?: number;
		/** Return results starting from this page. */
		page?: number;
	};
	'projects.branches.replace': {
		/** A unique project identifier */
		project_id: string;
		/** A unique identifier of the branch. */
		branch_id: number;
		/** Branch name. */
		name?: string;
	};
	'projects.branchesMerge.create': {
		/** A unique project identifier */
		project_id: string;
		/** A unique identifier of the branch. */
		branch_id: number;
		/** Specify how to resolve conflicts. Possible values are <code>target</code> or <code>source</code>. */
		force_conflict_resolve_using?: 'source' | 'target';
		/** The branch to merge to. Defaults to master branch if not specified. */
		target_branch_id?: number;
	};
	'projects.comments.list': {
		/** A unique project identifier */
		project_id: string;
		/** Number of items to include (max 5000). */
		limit?: number;
		/** Return results starting from this page. */
		page?: number;
	};
	'projects.contributors.create': {
		/** A unique project identifier */
		project_id: string;
		/** A set of contributors to add */
		contributors?: Array<{
			/** E-mail. */
			email: string;
			/** Full name (only valid for inviting users, who previously did not have an account in Lokalise). */
			fullname?: string;
			/** Whether the user has Admin access to the project. From the new permission release onwards is deprecated. */
			is_admin?: boolean;
			/** Whether the user has Reviewer access to the project. From the new permission release onwards is deprecated. */
			is_reviewer?: boolean;
			/** Permission template id to take permissions from, if this parameter is provided, admin_rights is ignored. */
			role_id?: 1 | 2 | 3 | 4 | 5;
			/** List of languages, accessible to the user. Required if <code>is_admin</code> is set to <code>false</code>. */
			languages: Array<{
				/** Language code. */
				lang_iso: string;
				/** Whether the user has write access to the language. */
				is_writable?: boolean;
			}>;
			/** Custom list of user permissions. Possible values are… */
			admin_rights?: Array<
				| 'activity'
				| 'contributors'
				| 'branches_create'
				| 'branches_main_modify'
				| 'branches_merge'
				| 'custom_status_modify'
				| 'download'
				| 'glossary'
				| 'glossary_edit'
				| 'glossary_delete'
				| 'keys'
				| 'manage_languages'
				| 'review'
				| 'screenshots'
				| 'settings'
				| 'statistics'
				| 'tasks'
				| 'upload'
			>;
		}>;
	};
	'projects.contributors.delete': {
		/** A unique project identifier */
		project_id: string;
		/** A unique identifier of the contributor. */
		contributor_id: number;
	};
	'projects.contributors.get': {
		/** A unique project identifier */
		project_id: string;
		/** A unique identifier of the contributor. */
		contributor_id: number;
	};
	'projects.contributors.list': {
		/** A unique project identifier */
		project_id: string;
		/** Number of items to include (max 5000). */
		limit?: number;
		/** Return results starting from this page. */
		page?: number;
	};
	'projects.contributors.replace': {
		/** A unique project identifier */
		project_id: string;
		/** A unique identifier of the contributor. */
		contributor_id: number;
		/** Whether the user has Admin access to the project. From the new permission release onwards is deprecated. */
		is_admin?: boolean;
		/** Whether the user has Reviewer access to the project. From the new permission release onwards is deprecated. */
		is_reviewer?: boolean;
		/** Permission template id to take permissions from, if this parameter is provided, admin_rights is ignored. */
		role_id?: 1 | 2 | 3 | 4 | 5;
		/** List of languages, accessible to the user. */
		languages?: Array<{
			/** Language code. */
			lang_iso?: string;
			/** Whether the user has write access to the language. */
			is_writable?: boolean;
		}>;
		/** Custom list of user permissions. Possible values are… */
		admin_rights?: Array<
			| 'activity'
			| 'contributors'
			| 'create_branches'
			| 'download'
			| 'glossary'
			| 'keys'
			| 'languages'
			| 'screenshots'
			| 'settings'
			| 'statistics'
			| 'tasks'
			| 'upload'
		>;
	};
	'projects.contributorsImport.create': {
		/** A unique project identifier (UUID v7) */
		project_id: string;
		/** Source project UUID (UUID v7) to import contributors from */
		from_project_uuid: string;
		/** Optional array of contributor UUIDs (UUID v7) to import. If omitted or empty, all contributors from source project will be imported. */
		contributor_ids?: Array<string>;
	};
	'projects.contributorsImport.deleteAll': {
		/** A unique project identifier (UUID v7) */
		project_id: string;
	};
	'projects.contributorsJobs.get': {
		/** A unique project identifier (UUID v7) */
		project_id: string;
		/** A unique job identifier (UUID v7) */
		job_id: string;
	};
	'projects.contributorsMe.get': {
		/** A unique project identifier */
		project_id: string;
	};
	'projects.create': {
		/** Name of the project. */
		name: string;
		/** ID of the team to create a project in. It could be numerical ID or team UUID. If this parameter is omitted, the project will be created in current team of the user, whose API token is specified. */
		team_id?: number | string;
		/** Description of the project. */
		description?: string;
		/** List of languages to add. */
		languages?: Array<{
			/** A unique language code in the system. */
			lang_iso: string;
			/** Override language/locale code. */
			custom_iso?: string;
		}>;
		/** Language/locale code of the project base language. Should be in a scope of <code>languages</code> list. Use <code>custom_iso</code> code in case it was defined. */
		base_lang_iso?: string;
		/** Project type. Available types: - <code>localization_files</code> - **Web and mobile** (previously known as "Software projects") - Supports branching, individual key management, JWT/OTA tokens - <code>paged_documents</code> - **Documents projects** (Ad hoc documents) - Supports file-based… */
		project_type?:
			| 'localization_files'
			| 'paged_documents'
			| 'content_integration'
			| 'marketing'
			| 'marketing_integrations';
		/** Content integration type. Required if <code>project_type</code> = <code>content_integration</code>. Should contain one of the available integrations for your team. */
		content_integration?: string;
		/** Enable Segmentation feature for project. */
		is_segmentation_enabled?: boolean;
	};
	'projects.customTranslationStatuses.create': {
		/** A unique project identifier */
		project_id: string;
		/** Status title. */
		title: string;
		/** Hex color of the status. */
		color: string;
	};
	'projects.customTranslationStatuses.delete': {
		/** A unique project identifier */
		project_id: string;
		/** A unique custom translation status identifier. */
		status_id: number;
	};
	'projects.customTranslationStatuses.get': {
		/** A unique project identifier */
		project_id: string;
		/** A unique custom translation status identifier. */
		status_id: number;
	};
	'projects.customTranslationStatuses.list': {
		/** A unique project identifier */
		project_id: string;
		/** Number of items to include (max 5000). */
		limit?: number;
		/** Return results starting from this page. */
		page?: number;
	};
	'projects.customTranslationStatuses.replace': {
		/** A unique project identifier */
		project_id: string;
		/** A unique custom translation status identifier. */
		status_id: number;
		/** Status title. */
		title?: string;
		/** Hex color of the status. */
		color?: string;
	};
	'projects.customTranslationStatusesColors.get': {
		/** A unique project identifier */
		project_id: string;
	};
	'projects.delete': {
		/** A unique project identifier */
		project_id: string;
	};
	'projects.empty.replace': {
		/** A unique project identifier */
		project_id: string;
	};
	'projects.files.delete': {
		/** A unique project identifier */
		project_id: string;
		/** A unique identifier of the file. */
		file_id: number;
	};
	'projects.files.list': {
		/** A unique project identifier */
		project_id: string;
		/** Set filename filter for the list. */
		filter_filename?: string;
		/** Number of items to include (max 5000). */
		limit?: number;
		/** Return results starting from this page. */
		page?: number;
	};
	'projects.filesAsyncDownload.create': {
		/** A unique project identifier */
		project_id: string;
		/** File format (e.g. json, strings, xml). Must be file extension of any of the file formats we support. May also be <code>ios_sdk</code> or <code>android_sdk</code> for respective OTA SDK bundles. */
		format: string;
		/** Enable to use original filenames/formats. If set to <code>false</code> all keys will be export to a single file per language. Always <code>false</code> for the <code>offline_xliff</code> format. */
		original_filenames?: boolean;
		/** Bundle structure, used when <code>original_filenames</code> set to <code>false</code>). Allowed placeholders are <code>%LANG_ISO%</code>, <code>%LANG_NAME%</code>, <code>%FORMAT%</code> and <code>%PROJECT_NAME%</code>). Defaults to <code>locale/%LANG_ISO%.%FORMAT%</code>, or… */
		bundle_structure?: string;
		/** Directory prefix in the bundle, used when <code>original_filenames</code> set to <code>true</code>). Allowed placeholder is <code>%LANG_ISO%</code>. Defaults to <code>%LANG_ISO%/</code>, or <code>%LANG_ISO%.lproj/</code> for <code>strings</code> and <code>stringsdict</code>, and… */
		directory_prefix?: string;
		/** Enable to include all platform keys. If disabled, only the keys, associated with the platform of the <code>format</code> will be exported. */
		all_platforms?: boolean;
		/** List of languages to export. Omit this parameter for all languages. */
		filter_langs?: Array<string>;
		/** Narrow export data range. Allowed values are <code>translated</code> or <code>untranslated</code>, <code>reviewed</code> (or <code>reviewed_only</code>), <code>last_reviewed_only</code>, <code>verified</code> and <code>nonhidden</code>. */
		filter_data?: Array<
			| 'last_reviewed_only'
			| 'nonhidden'
			| 'reviewed'
			| 'reviewed_only'
			| 'translated'
			| 'untranslated'
			| 'verified'
		>;
		/** Only keys attributed to selected files will be included. Leave empty for all. */
		filter_filenames?: Array<string>;
		/** Enable to add new line at end of file (if supported by format). */
		add_newline_eof?: boolean;
		/** Only translations attributed to selected custom statuses will be included. Leave empty for all. */
		custom_translation_status_ids?: Array<string>;
		/** Narrow export range to tags specified. */
		include_tags?: Array<string>;
		/** Specify to exclude keys with these tags. */
		exclude_tags?: Array<string>;
		/** Export key sort mode. Allowed value are <code>first_added</code>, <code>last_added</code>, <code>last_updated</code>, <code>a_z</code>, <code>z_a</code>. */
		export_sort?: string;
		/** Select how you would like empty translations to be exported. Allowed values are <code>empty</code> to keep empty, <code>base</code> to replace with the base language value, <code>null</code> to replace with null (YAML export only), or <code>skip</code> to omit. */
		export_empty_as?: 'base' | 'empty' | 'null' | 'skip';
		/** (Ruby on Rails YAML export only) Select how you would like null (void) translations to be exported. Allowed values are <code>null</code> to keep null, <code>empty</code> to replace with empty string. */
		export_null_as?: 'empty' | 'null';
		/** Enable to include key comments and description in exported file (if supported by the format). */
		include_comments?: boolean;
		/** Enable to include key description in exported file (if supported by the format). */
		include_description?: boolean;
		/** Other projects ID's, which keys should be included with this export. */
		include_pids?: Array<string>;
		/** Trigger integration exports (must be enabled in project settings). Allowed values are <code>amazons3</code>, <code>gcs</code>, <code>github</code>, <code>github-enterprise</code>, <code>gitlab</code>, <code>bitbucket</code>, <code>bitbucket-enterprise</code>, <code>azure</code>. */
		triggers?: Array<
			'amazons3' | 'azure' | 'bitbucket' | 'gcs' | 'github' | 'gitlab'
		>;
		/** Pull requests will be created only for listed repositories (<code>organization/repository</code> format). Leave empty array to process all configured integrations by platform only. */
		filter_repositories?: Array<string>;
		/** Enable to replace line breaks in exported translations with \n. */
		replace_breaks?: boolean;
		/** Enable to skip automatic replace of key reference placeholders (e.g. [%key:hello_world%]) with their corresponding translations. */
		disable_references?: boolean;
		/** Override the default plural format for the file type. Allowed values are <code>json_string</code>, <code>icu</code>, <code>array</code>, <code>generic</code>, <code>symfony</code>, <code>i18next</code>, <code>i18next_v4</code>. See Plurals and placeholders for more information about plural… */
		plural_format?:
			| 'array'
			| 'generic'
			| 'i18next'
			| 'i18next_v4'
			| 'icu'
			| 'json_string'
			| 'symfony';
		/** Override the default placeholder format for the file type. Allowed values are <code>printf</code>, <code>ios</code>, <code>icu</code>, <code>net</code>, <code>symfony</code>, <code>i18n</code>, <code>raw</code>). See Plurals and placeholders for more information. */
		placeholder_format?:
			| 'icu'
			| 'ios'
			| 'net'
			| 'printf'
			| 'symfony'
			| 'i18n'
			| 'raw';
		/** Once the export is complete, sends a HTTP POST with the generated bundle URL to the specified URL. */
		webhook_url?: string;
		/** List of languages to override default iso codes for this export. */
		language_mapping?: Array<{
			/** Original language code as defined in language settings. */
			original_language_iso?: string;
			/** Language code to replace the original one with. */
			custom_language_iso?: string;
		}>;
		/** If enabled, plural forms <code>zero</code>, <code>one</code> and <code>two</code> will be replaced with <code>=0</code>, <code>=1</code> and <code>=2</code> respectively. Only works for ICU plural format. */
		icu_numeric?: boolean;
		/** Only works for printf placeholder format. When enabled, all universal percent placeholders "[%]" will be always exported as "%%". */
		escape_percent?: boolean;
		/** Provide to override default indentation in supported files. Allowed values are <code>default</code>, <code>1sp</code>, <code>2sp</code>, <code>3sp</code>, <code>4sp</code>, <code>5sp</code>, <code>6sp</code>, <code>7sp</code>, <code>8sp</code> and <code>tab</code>. */
		indentation?:
			| '1sp'
			| '2sp'
			| '3sp'
			| '4sp'
			| '5sp'
			| '6sp'
			| '7sp'
			| '8sp'
			| 'default'
			| 'tab';
		/** (YAML export only). Enable to include language ISO code as root key. */
		yaml_include_root?: boolean;
		/** (JSON export only). Enable to leave forward slashes unescaped. */
		json_unescaped_slashes?: boolean;
		/** (Java Properties export only). Encoding for .properties files. Allowed values are <code>utf-8</code> and <code>latin-1</code>. */
		java_properties_encoding?: string;
		/** (Java Properties export only). Separator for keys/values in .properties files. Allowed values are <code>=</code> and <code>:</code>. */
		java_properties_separator?: string;
		/** Description of the created bundle. Applies to <code>ios_sdk</code> or <code>android_sdk</code> OTA SDK bundles. */
		bundle_description?: string;
		/** Only keys attributed to the task will be included. Available only for offline_xliff file format. */
		filter_task_id?: number;
		/** (ARB export only). Export the minimum required structure for use in production. Don't include metadata such as context, comments and screenshots. */
		compact?: boolean;
	};
	'projects.filesDownload.create': {
		/** A unique project identifier */
		project_id: string;
		/** File format (e.g. json, strings, xml). Must be file extension of any of the file formats we support. May also be <code>ios_sdk</code> or <code>android_sdk</code> for respective OTA SDK bundles. */
		format: string;
		/** Enable to use original filenames/formats. If set to <code>false</code> all keys will be export to a single file per language. */
		original_filenames?: boolean;
		/** Bundle structure, used when <code>original_filenames</code> set to <code>false</code>). Allowed placeholders are <code>%LANG_ISO%</code>, <code>%LANG_NAME%</code>, <code>%FORMAT%</code> and <code>%PROJECT_NAME%</code>). */
		bundle_structure?: string;
		/** Directory prefix in the bundle, used when <code>original_filenames</code> set to <code>true</code>). Allowed placeholder is <code>%LANG_ISO%</code>. */
		directory_prefix?: string;
		/** Enable to include all platform keys. If disabled, only the keys, associated with the platform of the <code>format</code> will be exported. */
		all_platforms?: boolean;
		/** List of languages to export. Omit this parameter for all languages. */
		filter_langs?: Array<string>;
		/** Narrow export data range. Allowed values are <code>translated</code> or <code>untranslated</code>, <code>reviewed</code> (or <code>reviewed_only</code>), <code>last_reviewed_only</code>, <code>verified</code> and <code>nonhidden</code>. */
		filter_data?: Array<
			| 'last_reviewed_only'
			| 'nonhidden'
			| 'reviewed'
			| 'reviewed_only'
			| 'translated'
			| 'untranslated'
			| 'verified'
		>;
		/** Only keys attributed to selected files will be included. Leave empty for all. */
		filter_filenames?: Array<string>;
		/** Enable to add new line at end of file (if supported by format). */
		add_newline_eof?: boolean;
		/** Only translations attributed to selected custom statuses will be included. Leave empty for all. */
		custom_translation_status_ids?: Array<string>;
		/** Narrow export range to tags specified. */
		include_tags?: Array<string>;
		/** Specify to exclude keys with these tags. */
		exclude_tags?: Array<string>;
		/** Export key sort mode. Allowed value are <code>first_added</code>, <code>last_added</code>, <code>last_updated</code>, <code>a_z</code>, <code>z_a</code>. */
		export_sort?: string;
		/** Select how you would like empty translations to be exported. Allowed values are <code>empty</code> to keep empty, <code>base</code> to replace with the base language value, <code>null</code> to replace with null (YAML export only), or <code>skip</code> to omit. */
		export_empty_as?: 'base' | 'empty' | 'null' | 'skip';
		/** (Ruby on Rails YAML export only) Select how you would like null (void) translations to be exported. Allowed values are <code>null</code> to keep null, <code>empty</code> to replace with empty string. */
		export_null_as?: 'empty' | 'null';
		/** Enable to include key comments and description in exported file (if supported by the format). */
		include_comments?: boolean;
		/** Enable to include key description in exported file (if supported by the format). */
		include_description?: boolean;
		/** Other projects ID's, which keys should be included with this export. */
		include_pids?: Array<string>;
		/** Trigger integration exports (must be enabled in project settings). Allowed values are <code>amazons3</code>, <code>gcs</code>, <code>github</code>, <code>github-enterprise</code>, <code>gitlab</code>, <code>bitbucket</code>, <code>bitbucket-enterprise</code>, <code>azure</code>. */
		triggers?: Array<
			'amazons3' | 'azure' | 'bitbucket' | 'gcs' | 'github' | 'gitlab'
		>;
		/** Pull requests will be created only for listed repositories (<code>organization/repository</code> format). Leave empty array to process all configured integrations by platform only. */
		filter_repositories?: Array<string>;
		/** Enable to replace line breaks in exported translations with \n. */
		replace_breaks?: boolean;
		/** Enable to skip automatic replace of key reference placeholders (e.g. [%key:hello_world%]) with their corresponding translations. */
		disable_references?: boolean;
		/** Override the default plural format for the file type. Allowed values are <code>json_string</code>, <code>icu</code>, <code>array</code>, <code>generic</code>, <code>symfony</code>, <code>i18next</code>, <code>i18next_v4</code>. See Plurals and placeholders for more information about plural… */
		plural_format?:
			| 'array'
			| 'generic'
			| 'i18next'
			| 'i18next_v4'
			| 'icu'
			| 'json_string'
			| 'symfony';
		/** Override the default placeholder format for the file type. Allowed values are <code>printf</code>, <code>ios</code>, <code>icu</code>, <code>net</code>, <code>symfony</code>, <code>i18n</code>, <code>raw</code>). See Plurals and placeholders for more information. */
		placeholder_format?:
			| 'icu'
			| 'ios'
			| 'net'
			| 'printf'
			| 'symfony'
			| 'i18n'
			| 'raw';
		/** Once the export is complete, sends a HTTP POST with the generated bundle URL to the specified URL. */
		webhook_url?: string;
		/** List of languages to override default iso codes for this export. */
		language_mapping?: Array<{
			/** Original language code as defined in language settings. */
			original_language_iso?: string;
			/** Language code to replace the original one with. */
			custom_language_iso?: string;
		}>;
		/** If enabled, plural forms <code>zero</code>, <code>one</code> and <code>two</code> will be replaced with <code>=0</code>, <code>=1</code> and <code>=2</code> respectively. Only works for ICU plural format. */
		icu_numeric?: boolean;
		/** Only works for printf placeholder format. When enabled, all universal percent placeholders "[%]" will be always exported as "%%". */
		escape_percent?: boolean;
		/** Provide to override default indentation in supported files. Allowed values are <code>default</code>, <code>1sp</code>, <code>2sp</code>, <code>3sp</code>, <code>4sp</code>, <code>5sp</code>, <code>6sp</code>, <code>7sp</code>, <code>8sp</code> and <code>tab</code>. */
		indentation?:
			| '1sp'
			| '2sp'
			| '3sp'
			| '4sp'
			| '5sp'
			| '6sp'
			| '7sp'
			| '8sp'
			| 'default'
			| 'tab';
		/** (YAML export only). Enable to include language ISO code as root key. */
		yaml_include_root?: boolean;
		/** (JSON export only). Enable to leave forward slashes unescaped. */
		json_unescaped_slashes?: boolean;
		/** (Java Properties export only). Encoding for .properties files. Allowed values are <code>utf-8</code> and <code>latin-1</code>. */
		java_properties_encoding?: string;
		/** (Java Properties export only). Separator for keys/values in .properties files. Allowed values are <code>=</code> and <code>:</code>. */
		java_properties_separator?: string;
		/** Description of the created bundle. Applies to <code>ios_sdk</code> or <code>android_sdk</code> OTA SDK bundles. */
		bundle_description?: string;
		/** Only keys attributed to the task will be included. Available only for offline_xliff file format. */
		filter_task_id?: number;
		/** (ARB export only). Export the minimum required structure for use in production. Don't include metadata such as context, comments and screenshots. */
		compact?: boolean;
	};
	'projects.filesUpload.create': {
		/** A unique project identifier */
		project_id: string;
		/** Base64 encoded file. Must be one of the supported file types. */
		data: string;
		/** Set the filename. You may optionally use a relative path in the filename (e.g admin/main.json), however keep in mind that path would become a unique part of the file. Maximum 256 bytes. */
		filename: string;
		/** Language code of the translations in the file. Must be a language of the project. For XLIFF files in Documents projects, this is the target language of the file. The source text always goes into the project base language. Pass the base language to import the source text only. A target language… */
		lang_iso: string;
		/** Enable to automatically convert placeholders to the Lokalise universal placeholders. Defaults to <b>true;</b> if omitted, placeholders in the uploaded content are converted automatically. Set it to <b>false</b> to preserve the <i>original placeholder syntax</i>. */
		convert_placeholders?: boolean;
		/** Enable to automatically detect and parse ICU formatted plurals in your translations. */
		detect_icu_plurals?: boolean;
		/** Tag keys with the specified tags. By default tags are applied to created and updated keys. */
		tags?: Array<string>;
		/** Add specified tags to inserted keys. Has no effect if <code>tags</code> is empty. */
		tag_inserted_keys?: boolean;
		/** Add specified tags to updated keys. Has no effect if <code>tags</code> is empty. */
		tag_updated_keys?: boolean;
		/** Add specified tags to skipped keys. Has no effect if <code>tags</code> is empty. */
		tag_skipped_keys?: boolean;
		/** Add tags parsed from the uploaded file (e.g. Structured JSON per-key tags) to the corresponding keys. */
		tag_parsed_keys?: boolean;
		/** Enable to replace translations, that have been modified (in the file being uploaded). */
		replace_modified?: boolean;
		/** Structured JSON only. Enable to replace key metadata (tags, notes, character limit) with the values from the uploaded file. Tags added manually (via the editor, bulk actions, tasks or connectors) are preserved; only tags previously set by a file upload are replaced. Defaults to false. */
		replace_metadata?: boolean;
		/** Enable to replace \n with a line break. */
		slashn_to_linebreak?: boolean;
		/** Enable to automatically replace values with key names. */
		keys_to_values?: boolean;
		/** Enable to allow keys with similar names to coexist, in case they are assigned to different filenames. */
		distinguish_by_file?: boolean;
		/** Enable to automatically apply 100% translation memory matches. This option will take priority over <code>use_automations</code> if set to <code>true</code>. */
		apply_tm?: boolean;
		/** Accepted only for XLIFF files in Documents projects. Any other upload that includes this parameter is rejected with a <code>400</code> error. Sets which translations from the file are saved to the translation memory. With <code>none</code>, nothing is saved. With <code>reviewed</code>, the… */
		save_to_tm?: 'none' | 'reviewed';
		/** Whether to run automations for this upload. */
		use_automations?: boolean;
		/** Enable to automatically set newly created keys as "Hidden from contributors". */
		hidden_from_contributors?: boolean;
		/** Enable to delete all keys with all language translations that are not present in the uploaded file. You may want to make a snapshot of the project before importing new file, just in case. By default, no keys are deleted. */
		cleanup_mode?: boolean;
		/** Custom translation status IDs to be added to translations. By default statuses are applied to created and updated translations. */
		custom_translation_status_ids?: Array<string>;
		/** Add specified custom translation statuses to inserted keys. Has no effect if <code>custom_translation_status_ids</code> is empty. */
		custom_translation_status_inserted_keys?: boolean;
		/** Add specified custom translation statuses to updated keys. Has no effect if <code>custom_translation_status_ids</code> is empty. */
		custom_translation_status_updated_keys?: boolean;
		/** Add specified custom translation statuses to skipped keys. Has no effect if <code>custom_translation_status_ids</code> is empty. */
		custom_translation_status_skipped_keys?: boolean;
		/** Skip automatic language detection by filename. */
		skip_detect_lang_iso?: boolean;
		/** File format (e.g. json, strings, xml). Must be file extension of any of the file formats we support. If omitted, the format is detected from the extension of <code>filename</code>. */
		format?: string;
		/** Apply import results as a part of a task. Available only for offline_xliff file format. */
		filter_task_id?: number;
		/** Set a human-readable title for the uploaded file, displayed in the UI instead of the filename. Maximum 256 characters. Relevant for Marketing and support (M&S) project types only. */
		title?: string;
	};
	'projects.get': {
		/** A unique project identifier */
		project_id: string;
	};
	'projects.glossaryTerms.create': {
		/** A unique project identifier */
		project_id: string;
		terms: Array<{
			term: string;
			description: string;
			caseSensitive: boolean;
			translatable: boolean;
			forbidden: boolean;
			translations?: Array<{
				langId?: number;
				translation?: string;
				description?: string;
			}>;
			tags?: Array<string>;
		}>;
	};
	'projects.glossaryTerms.deleteMany': {
		/** A unique project identifier */
		project_id: string;
		/** List of glossary term ids. */
		terms: Array<number>;
	};
	'projects.glossaryTerms.get': {
		/** A unique project identifier */
		project_id: string;
		/** A unique glossary term identifier */
		term_id: number;
	};
	'projects.glossaryTerms.list': {
		/** A unique project identifier */
		project_id: string;
		/** Number of items to include (max 500). */
		limit?: number;
		/** Return results starting from this cursor. When using cursor pagination, this parameter should contain the <code>nextCursor</code> value from the previous response. Continue pagination until no <code>nextCursor</code> is returned in the response headers. */
		cursor?: number;
	};
	'projects.glossaryTerms.replace': {
		/** A unique project identifier */
		project_id: string;
		terms: Array<{
			id: number;
			term?: string;
			description?: string;
			caseSensitive?: boolean;
			translatable?: boolean;
			forbidden?: boolean;
			translations?: Array<{
				langId?: number;
				translation?: string;
				description?: string;
			}>;
			tags?: Array<string>;
		}>;
	};
	'projects.keys.create': {
		/** A unique project identifier */
		project_id: string;
		/** Keys to be added to the project */
		keys?: Array<{
			/** Key identifier. For projects with enabled Per-platform key names, pass JSON encoded string with included <code>ios</code>, <code>android</code>, <code>web</code> and <code>other</code> string attributes. */
			key_name: string;
			/** Description of the key. */
			description?: string;
			/** List of platforms, enabled for this key. Possible values are <code>ios</code>, <code>android</code>, <code>web</code> and <code>other</code>. */
			platforms: Array<'android' | 'ios' | 'other' | 'web'>;
			/** An object containing key filename attribute for each platform. */
			filenames?: {
				/** "iOS" platform filename. */
				ios?: string;
				/** "Android" platform filename. */
				android?: string;
				/** "Web" platform filename. */
				web?: string;
				/** "Other" platform filename. */
				other?: string;
			};
			/** List of tags for this keys. */
			tags?: Array<string>;
			/** List of comments for this key. */
			comments?: Array<{
				/** The comment message. */
				comment?: string;
			}>;
			/** List of screenshots, attached to this key. */
			screenshots?: Array<{
				/** Title of the screenshot. */
				title?: string;
				/** Description of the screenshot. */
				description?: string;
				/** List of screenshot tags. */
				screenshot_tags?: Array<string>;
				/** Base64 encoded screenshot (with leading image type 'data:image/jpeg;base64,'). */
				data?: string;
			}>;
			/** Translations for all languages. */
			translations?: Array<{
				/** Unique code of the language of the translation. */
				language_iso?: string;
				/** The actual translation. Pass as an object, in case it includes plural forms and <code>is_plural</code> is <code>true</code>. */
				translation?: string;
				/** Whether the translation is marked as Reviewed. */
				is_reviewed?: boolean;
				/** Whether the translation is marked as Unverified. */
				is_unverified?: boolean;
				/** Custom translation status IDs to assign to translation. */
				custom_translation_status_ids?: Array<string>;
			}>;
			/** Whether this key is plural. */
			is_plural?: boolean;
			/** Optional custom plural name (used in some formats). */
			plural_name?: string;
			/** Whether this key is hidden from non-admins (translators). */
			is_hidden?: boolean;
			/** Whether this key is archived. */
			is_archived?: boolean;
			/** Optional context of the key (used with some file formats). */
			context?: string;
			/** Maximum allowed number of characters in translations for this key. */
			char_limit?: number;
			/** JSON encoded string containing <a href="https://docs.lokalise.com/developer-docs/custom-key-attributes">custom attributes</a> (if any). */
			custom_attributes?: string;
		}>;
		/** Whether to run automations on the new key translations. */
		use_automations?: boolean;
		/** Enable to leave empty translations out of the <code>translations</code> array of each key in the response. A new key gets a translation for every project language, so by default the response also lists the languages that have no value yet. */
		skip_empty_translations?: boolean;
	};
	'projects.keys.delete': {
		/** A unique project identifier */
		project_id: string;
		/** A unique identifier of the key. */
		key_id: number;
	};
	'projects.keys.deleteMany': {
		/** A unique project identifier */
		project_id: string;
		/** List of key ids. */
		keys: Array<string>;
	};
	'projects.keys.get': {
		/** A unique project identifier */
		project_id: string;
		/** A unique identifier of the key. */
		key_id: number;
		/** Whether to disable key references. Possible values are <code>1</code> and <code>0</code>. */
		disable_references?: '0' | '1';
		/** Whether to include AI scoring (LQA) results as an <code>ai_scoring</code> object on each translation. Possible values are <code>1</code> and <code>0</code>. The object is <code>null</code> when no score is stored for the translation. Scores are produced by the AI scoring feature (for example an… */
		include_ai_scoring?: '0' | '1';
	};
	'projects.keys.list': {
		/** A unique project identifier */
		project_id: string;
		/** Whether to disable key references. Possible values are <code>1</code> and <code>0</code>. */
		disable_references?: '0' | '1';
		/** Whether to include comments. Possible values are <code>1</code> and <code>0</code>. */
		include_comments?: '0' | '1';
		/** Whether to include URL to screenshots. Possible values are <code>1</code> and <code>0</code>. */
		include_screenshots?: '0' | '1';
		/** Whether to include translations. Possible values are <code>1</code> and <code>0</code>. */
		include_translations?: '0' | '1';
		/** Whether to include AI scoring (LQA) results as an <code>ai_scoring</code> object on each translation. Possible values are <code>1</code> and <code>0</code>. Only applies when <code>include_translations</code> is <code>1</code>. The object is <code>null</code> when no score is stored for the… */
		include_ai_scoring?: '0' | '1';
		/** One or more language ID to filter by (comma separated). Will include translations only for listed IDs. */
		filter_translation_lang_ids?: string;
		/** One or more tags to filter by (comma separated). */
		filter_tags?: string;
		/** One or more filenames to filter by (comma separated). */
		filter_filenames?: string;
		/** One or more key name to filter by (comma separated). In case "Per-platform keys" is enabled in project settings, the filter will be applied to all platform names. */
		filter_keys?: string;
		/** One or more key identifiers to filter by (comma separated). */
		filter_key_ids?: string;
		/** One or more platforms to filter by (comma separated). Possible values are <code>ios</code>, <code>android</code>, <code>web</code> and <code>other</code>. */
		filter_platforms?: string;
		/** Filter by untranslated keys. Possible values are <code>1</code> and <code>0</code>. */
		filter_untranslated?: '0' | '1';
		/** One or more QA issues to filter by (comma separated). Possible values are <code>spelling\_and\_grammar</code>, <code>placeholders</code>, <code>html</code>, <code>url\_count</code>, <code>url</code>, <code>email\_count</code>, <code>email</code>, <code>brackets</code>, <code>numbers</code>,… */
		filter_qa_issues?: string;
		/** One archived filter. Possible values are <code>include</code>, <code>exclude</code> and <code>only</code>. */
		filter_archived?: 'exclude' | 'include' | 'only';
		/** Type of pagination. Possible values are <code>offset</code> and <code>cursor</code>. The default value is <code>offset</code>. Cursor pagination is performance-optimized and does not count total records or calculate remaining pages. When using cursor pagination, continue making requests until no… */
		pagination?: 'offset' | 'cursor';
		/** Number of items to include (max 500). */
		limit?: number;
		/** Return results starting from this page. */
		page?: number;
		/** Return results starting from this cursor. When using cursor pagination, this parameter should contain the <code>nextCursor</code> value from the previous response. Continue pagination until no <code>nextCursor</code> is returned in the response headers. */
		cursor?: string;
	};
	'projects.keys.replace': {
		/** A unique project identifier */
		project_id: string;
		/** A unique identifier of the key. */
		key_id: number;
		/** Key identifier. For projects with enabled Per-platform key names, pass JSON encoded string with included <code>ios</code>, <code>android</code>, <code>web</code> and <code>other</code> string attributes. */
		key_name?: string;
		/** Description of the key. */
		description?: string;
		/** List of platforms, enabled for this key. Possible values are <code>ios</code>, <code>android</code>, <code>web</code> and <code>other</code>. */
		platforms?: Array<'android' | 'ios' | 'other' | 'web'>;
		/** An object containing key filename attribute for each platform. */
		filenames?: {
			/** "iOS" platform filename. */
			ios?: string;
			/** "Android" platform filename. */
			android?: string;
			/** "Web" platform filename. */
			web?: string;
			/** "Other" platform filename. */
			other?: string;
		};
		/** List of tags for this keys. */
		tags?: Array<string>;
		/** Enable to merge specified tags with the current tags attached to the key. */
		merge_tags?: boolean;
		/** Whether this key is plural. */
		is_plural?: boolean;
		/** Optional custom plural name (used in some formats). */
		plural_name?: string;
		/** Whether this key is hidden from non-admins (translators). */
		is_hidden?: boolean;
		/** Whether this key is archived. */
		is_archived?: boolean;
		/** Optional context of the key (used with some file formats). */
		context?: string;
		/** Maximum allowed number of characters in translations for this key. */
		char_limit?: number;
		/** JSON encoded string containing <a href="https://docs.lokalise.com/developer-docs/custom-key-attributes">custom attributes</a> (if any). */
		custom_attributes?: string;
	};
	'projects.keys.updateMany': {
		/** A unique project identifier */
		project_id: string;
		/** Keys to update */
		keys?: Array<{
			/** A unique identifier of the key. */
			key_id: number;
			/** Key identifier. For projects with enabled Per-platform key names, pass JSON encoded string with included <code>ios</code>, <code>android</code>, <code>web</code> and <code>other</code> string attributes. */
			key_name?: string;
			/** Description of the key. */
			description?: string;
			/** List of platforms, enabled for this key. Possible values are <code>ios</code>, <code>android</code>, <code>web</code> and <code>other</code>. */
			platforms?: Array<'android' | 'ios' | 'other' | 'web'>;
			/** An object containing key filename attribute for each platform. */
			filenames?: {
				/** "iOS" platform filename. */
				ios?: string;
				/** "Android" platform filename. */
				android?: string;
				/** "Web" platform filename. */
				web?: string;
				/** "Other" platform filename. */
				other?: string;
			};
			/** List of tags for this keys. */
			tags?: Array<string>;
			/** Enable to merge specified tags with the current tags attached to the key. */
			merge_tags?: boolean;
			/** List of comments for this key. */
			comments?: Array<{
				/** The comment message. */
				comment?: string;
			}>;
			/** List of screenshots, attached to this key. */
			screenshots?: Array<{
				/** Title of the screenshot. */
				title?: string;
				/** Description of the screenshot. */
				description?: string;
				/** List of screenshot tags. */
				screenshot_tags?: Array<string>;
				/** Base64 encoded screenshot (with leading image type 'data:image/jpeg;base64,'). */
				data?: string;
			}>;
			/** Translations for all languages. */
			translations?: Array<{
				/** Unique code of the language of the translation. */
				language_iso?: string;
				/** The actual translation. Pass as an object, in case it includes plural forms and <code>is_plural</code> is <code>true</code>. */
				translation?: string | { [key: string]: string };
				/** Whether the translation is marked as Reviewed. */
				is_reviewed?: boolean;
				/** Whether the translation is marked as Unverified. */
				is_unverified?: boolean;
				/** Custom translation status IDs to assign to translation (existing statuses will be replaced). */
				custom_translation_status_ids?: Array<string>;
				/** If you do not want statuses to be replaced but instead to be merged with provided then set this to true. */
				merge_custom_translation_statuses?: boolean;
			}>;
			/** Whether this key is plural. */
			is_plural?: boolean;
			/** Optional custom plural name (used in some formats). */
			plural_name?: string;
			/** Whether this key is hidden from non-admins (translators). */
			is_hidden?: boolean;
			/** Whether this key is archived. */
			is_archived?: boolean;
			/** Optional context of the key (used with some file formats). */
			context?: string;
			/** Maximum allowed number of characters in translations for this key. */
			char_limit?: number;
			/** JSON encoded string containing <a href="https://docs.lokalise.com/developer-docs/custom-key-attributes">custom attributes</a> (if any). */
			custom_attributes?: string;
		}>;
		/** Whether to run automations on the updated key translations. */
		use_automations?: boolean;
	};
	'projects.keysComments.create': {
		/** A unique project identifier */
		project_id: string;
		/** A unique identifier of the key. */
		key_id: number;
		/** A set of comments to add */
		comments?: Array<{
			/** The comment to add. */
			comment: string;
		}>;
	};
	'projects.keysComments.delete': {
		/** A unique project identifier */
		project_id: string;
		/** A unique identifier of the key. */
		key_id: number;
		/** A unique identifier of the comment. */
		comment_id: number;
	};
	'projects.keysComments.get': {
		/** A unique project identifier */
		project_id: string;
		/** A unique identifier of the key. */
		key_id: number;
		/** A unique identifier of the comment. */
		comment_id: number;
	};
	'projects.keysComments.list': {
		/** A unique project identifier */
		project_id: string;
		/** A unique identifier of the key. */
		key_id: number;
		/** Number of items to include (max 5000). */
		limit?: number;
		/** Return results starting from this page. */
		page?: number;
	};
	'projects.keysSegments.get': {
		/** A unique project identifier */
		project_id: string;
		/** A unique identifier of the key. */
		key_id: number;
		/** Language code. */
		language_iso: string;
		/** Segment number */
		segment_number: number;
		/** Whether to disable key references. Possible values are <code>1</code> and <code>0</code>. */
		disable_references?: '0' | '1';
	};
	'projects.keysSegments.list': {
		/** A unique project identifier */
		project_id: string;
		/** A unique identifier of the key. */
		key_id: number;
		/** Language code. */
		language_iso: string;
		/** Whether to disable key references. Possible values are <code>1</code> and <code>0</code>. */
		disable_references?: '0' | '1';
		/** Filter translations which are reviewed. Possible values are <code>1</code> and <code>0</code>. */
		filter_is_reviewed?: '0' | '1';
		/** Filter translations which are unverified (fuzzy). Possible values are <code>1</code> and <code>0</code>. */
		filter_unverified?: '0' | '1';
		/** Filter by untranslated keys. Possible values are <code>1</code> and <code>0</code>. */
		filter_untranslated?: '0' | '1';
		/** One or more QA issues to filter by (comma separated). Possible values are <code>spelling\_and\_grammar</code>, <code>placeholders</code>, <code>html</code>, <code>url\_count</code>, <code>url</code>, <code>email\_count</code>, <code>email</code>, <code>brackets</code>, <code>numbers</code>,… */
		filter_qa_issues?: string;
	};
	'projects.keysSegments.replace': {
		/** A unique project identifier */
		project_id: string;
		/** A unique identifier of the key. */
		key_id: number;
		/** Language code. */
		language_iso: string;
		/** Segment number */
		segment_number: number;
		/** The actual translation content. Use an JSON object for plural keys. */
		value: string;
		/** Whether the Fuzzy flag is enabled. (Note: Fuzzy is called Unverified in the editor now). */
		is_fuzzy?: boolean;
		/** Whether the Reviewed flag is enabled. */
		is_reviewed?: boolean;
		/** Custom translation status IDs to assign to translation (existing statuses will be replaced). */
		custom_translation_status_ids?: Array<string>;
	};
	'projects.languages.create': {
		/** A unique project identifier */
		project_id: string;
		/** A set of languages to add */
		languages?: Array<{
			/** A unique language code in the system. */
			lang_iso: string;
			/** Override language/locale code. */
			custom_iso?: string;
			/** Override language name. */
			custom_name?: string;
			/** Override list of supported plural forms for this language. */
			custom_plural_forms?: Array<string>;
		}>;
	};
	'projects.languages.delete': {
		/** A unique project identifier */
		project_id: string;
		/** A unique language identifier in the system. */
		lang_id: number;
	};
	'projects.languages.get': {
		/** A unique project identifier */
		project_id: string;
		/** A unique language identifier in the system. */
		lang_id: number;
	};
	'projects.languages.list': {
		/** A unique project identifier */
		project_id: string;
		/** Number of items to include (max 5000). */
		limit?: number;
		/** Return results starting from this page. */
		page?: number;
	};
	'projects.languages.replace': {
		/** A unique project identifier */
		project_id: string;
		/** A unique language identifier in the system. */
		lang_id: number;
		/** Language/locale code. */
		lang_iso?: string;
		/** Language name. */
		lang_name?: string;
		/** List of supported plural forms. */
		plural_forms?: Array<string>;
	};
	'projects.list': {
		/** Limit results to team ID. */
		filter_team_id?: number;
		/** One or more project names to filter by (comma separated). */
		filter_names?: string;
		/** Whether to include project statistics. Possible values are <code>1</code> and <code>0</code>. */
		include_statistics?: '0' | '1';
		/** Whether to include project settings. Possible values are <code>1</code> and <code>0</code>. */
		include_settings?: '0' | '1';
		/** Type of pagination. Possible values are <code>offset</code> and <code>cursor</code>. The default value is <code>offset</code>. Cursor pagination is performance-optimized and does not count total records or calculate remaining pages. When using cursor pagination, continue making requests until no… */
		pagination?: 'offset' | 'cursor';
		/** Number of items to include (max 5000). */
		limit?: number;
		/** Return results starting from this page. */
		page?: number;
		/** Return results starting from this cursor. When using cursor pagination, this parameter should contain the <code>nextCursor</code> value from the previous response. Continue pagination until no <code>nextCursor</code> is returned in the response headers. */
		cursor?: string;
		/** Sort of cursor pagination: <code>created_at</code> lists projects oldest first (default), <code>-created_at</code> newest first. Later pages inherit the direction from the cursor, so it only needs to be sent with the first request; a different value is rejected. Validated but has no effect with… */
		sort?: 'created_at' | '-created_at';
	};
	'projects.processes.get': {
		/** A unique project identifier */
		project_id: string;
		/** A unique process identifier. */
		process_id: string;
	};
	'projects.processes.list': {
		/** A unique project identifier */
		project_id: string;
		/** Number of items to include (max 5000). */
		limit?: number;
		/** Return results starting from this page. */
		page?: number;
	};
	'projects.replace': {
		/** A unique project identifier */
		project_id: string;
		/** Name of the project. */
		name: string;
		/** Description of the project. */
		description?: string;
	};
	'projects.screenshots.create': {
		/** A unique project identifier */
		project_id: string;
		/** List of the screenshot objects */
		screenshots?: Array<{
			/** The screenshot, base64 encoded (with leading image type <code>data:image/jpeg;base64,</code>). Supported file formats are JPG and PNG. */
			data: string;
			/** Set screenshot title (optional). */
			title?: string;
			/** Set screenshot description. */
			description?: string;
			/** Try to recognize translations on the image and attach screenshot to all possible keys. */
			ocr?: boolean;
			/** Attach the screenshot to key IDs specified. */
			key_ids?: Array<string>;
			/** List of tags to add to the uploaded screenshot. */
			tags?: Array<string>;
		}>;
	};
	'projects.screenshots.delete': {
		/** A unique project identifier */
		project_id: string;
		/** A unique identifier of the screenshot. */
		screenshot_id: number;
	};
	'projects.screenshots.get': {
		/** A unique project identifier */
		project_id: string;
		/** A unique identifier of the screenshot. */
		screenshot_id: number;
	};
	'projects.screenshots.list': {
		/** A unique project identifier */
		project_id: string;
		/** Number of items to include (max 5000). */
		limit?: number;
		/** Return results starting from this page. */
		page?: number;
	};
	'projects.screenshots.replace': {
		/** A unique project identifier */
		project_id: string;
		/** A unique identifier of the screenshot. */
		screenshot_id: number;
		/** Set screenshot title (optional). */
		title?: string;
		/** Set screenshot description. */
		description?: string;
		/** Attach the screenshot to key IDs specified. */
		key_ids?: Array<string>;
		/** List of tags to add to the uploaded screenshot. */
		tags?: Array<string>;
	};
	'projects.snapshots.create': {
		/** A unique project identifier */
		project_id: string;
		/** Set snapshot title. */
		title?: string;
	};
	'projects.snapshots.delete': {
		/** A unique project identifier */
		project_id: string;
		/** A unique identifier of the snapshot. */
		snapshot_id: number;
	};
	'projects.snapshots.list': {
		/** A unique project identifier */
		project_id: string;
		/** Number of items to include (max 5000). */
		limit?: number;
		/** Return results starting from this page. */
		page?: number;
	};
	'projects.snapshots.restore': {
		/** A unique project identifier */
		project_id: string;
		/** A unique identifier of the snapshot. */
		snapshot_id: number;
	};
	'projects.tasks.create': {
		/** A unique project identifier */
		project_id: string;
		/** Task title. */
		title: string;
		/** Brief task description. Used as instructions for AI in <code>automatic_translation</code> and <code>lqa_by_ai</code> task types. */
		description?: string;
		/** Due date in <code>Y-m-d H:i:s</code> format. Example: "2024-12-24 23:59:59" */
		due_date?: string;
		/** List of keys identifiers, included in task. Required if <code>parent_task_id</code> is not specified */
		keys?: Array<string>;
		/** List of languages in the task. For <code>automatic_translation</code> and <code>lqa_by_ai</code> task types, unsupported languages will be ignored and returned in <code>skipped_languages</code> in the response. */
		languages?: Array<{
			/** Language code. */
			language_iso: string;
			/** List of user identifiers assigned to work on the language. **Must** be omitted for `automatic_translation` and `lqa_by_ai` task types. */
			users?: Array<string>;
			/** List of user-group identifiers assigned to work on the language. **Must** be omitted for `automatic_translation` and `lqa_by_ai` task types. */
			groups?: Array<string>;
		}>;
		/** Source language code for the task. Falls back to project base language if not provided. */
		source_language_iso?: string;
		/** Whether languages should be closed automatically upon completion of the last item. **Must** be <code>true</code> or omit the property for `automatic_translation` and `lqa_by_ai` task types. */
		auto_close_languages?: boolean;
		/** Whether the task should be automatically closed upon all language completion. **Must** be <code>true</code> or omit the property for `automatic_translation` and `lqa_by_ai` task types. */
		auto_close_task?: boolean;
		/** Whether the <code>translation</code> task items should be automatically marked as completed on edit. **Must** be <code>true</code> or omit the property for `automatic_translation` and `lqa_by_ai` task types. */
		auto_close_items?: boolean;
		/** Specify if task type is <code>translation</code> (default), <code>automatic_translation</code>, <code>lqa_by_ai</code> or <code>review</code>. */
		task_type?:
			| 'translation'
			| 'automatic_translation'
			| 'lqa_by_ai'
			| 'review';
		/** If <code>task_type</code> is <code>review</code>, it can have a parent task. Current task will be opened when parent task is closed. */
		parent_task_id?: number;
		/** Tags that will be added to affected keys when task is closed. */
		closing_tags?: Array<string>;
		/** If set to true, will lock translations for non-assigned project members. */
		do_lock_translations?: boolean;
		/** IDs of custom translation statuses that will be applied to task items after item is completed. */
		custom_translation_status_ids?: Array<string>;
		/** Save automatic translations, from AI or machine translation, to Translation Memory. Only applicable for tasks with <code>task_type</code> set to <code>automatic_translation</code>. Defaults to false. Note: Unreviewed AI/MT in translation memory can affect future AI translations, since custom AI… */
		save_ai_translation_to_tm?: boolean;
		/** Apply 100% translation memory matches. Only applicable for tasks with <code>task_type</code> set to <code>automatic_translation</code>. Defaults to false. */
		apply_ai_tm100_matches?: boolean;
		/** Mark translations as verified. Only applicable for tasks with <code>task_type</code> set to <code>automatic_translation</code>. Defaults to true. */
		mark_verified?: boolean;
		/** Translate all segments including those with existing translations or TM matches. Only applicable for tasks with <code>task_type</code> set to <code>automatic_translation</code> in projects with segmentation enabled. When false, only empty segments will be translated. This parameter can only be… */
		translate_all_segments?: boolean;
		/** Run AI scoring (LQA) on task translations once automatic translation completes. Only applicable for tasks with <code>task_type</code> set to <code>automatic_translation</code> and requires the AI scoring feature in your plan. Defaults to false. */
		include_ai_score?: boolean;
		/** Engine that produces the automatic translations: <code>ai</code> (default), <code>deepl</code> or <code>google</code>. Only applicable for tasks with <code>task_type</code> set to <code>automatic_translation</code>; for every other task type the parameter should be omitted. The machine… */
		translation_engine?: 'ai' | 'deepl' | 'google';
	};
	'projects.tasks.delete': {
		/** A unique project identifier */
		project_id: string;
		/** A unique task identifier. */
		task_id: number;
	};
	'projects.tasks.get': {
		/** A unique project identifier */
		project_id: string;
		/** A unique task identifier. */
		task_id: number;
	};
	'projects.tasks.list': {
		/** A unique project identifier */
		project_id: string;
		/** Set title filter for the list. */
		filter_title?: string;
		/** One or more task statuses to filter by (comma separated). Possible values are <code>created</code>, <code>queued</code>, <code>in\_progress</code> and <code>completed</code>. */
		filter_statuses?: string;
		/** Number of items to include (max 5000). */
		limit?: number;
		/** Return results starting from this page. */
		page?: number;
	};
	'projects.tasks.replace': {
		/** A unique project identifier */
		project_id: string;
		/** A unique task identifier. */
		task_id: number;
		/** Task title. */
		title?: string;
		/** Brief task description. Used as instructions for AI in <code>automatic_translation</code> and <code>lqa_by_ai</code> task types. */
		description?: string;
		/** Due date in <code>Y-m-d H:i:s</code> format. Example: "2024-12-24 23:59:59" */
		due_date?: string;
		/** List of languages in the task. This field **must** be omitted for <code>automatic_translation</code> and <code>lqa_by_ai</code> task types. */
		languages?: Array<{
			/** Language code. */
			language_iso?: string;
			/** List of user identifiers, assigned to work on the language. */
			users?: Array<string>;
			/** List of group identifiers, assigned to work on the language. */
			groups?: Array<string>;
			/** Whether the language should be closed and notifications sent. Action cannot be undone. */
			close_language?: boolean;
		}>;
		/** Whether languages should be closed automatically upon completion of the last item. **Must** be <code>true</code> or omit the property for `automatic_translation` and `lqa_by_ai` task types. */
		auto_close_languages?: boolean;
		/** Whether the task should be automatically closed upon all language completion. **Must** be <code>true</code> or omit the property for `automatic_translation` and `lqa_by_ai` task types. */
		auto_close_task?: boolean;
		/** Whether the <code>translation</code> task items should be automatically marked as completed on edit. **Must** be <code>true</code> or omit the property for `automatic_translation` and `lqa_by_ai` task types. */
		auto_close_items?: boolean;
		/** Whether the task should be closed and notifications sent. The task cannot be reopened again. */
		close_task?: boolean;
		/** Tags that will be added to affected keys when task is closed. */
		closing_tags?: Array<string>;
		/** If set to true, will lock translations for non-assigned project members. */
		do_lock_translations?: boolean;
	};
	'projects.tasksEditMetrics.get': {
		/** A unique project identifier */
		project_id: string;
		/** A unique task identifier. */
		task_id: number;
	};
	'projects.tasksEditMetricsKeys.list': {
		/** A unique project identifier */
		project_id: string;
		/** A unique task identifier. */
		task_id: number;
		/** Number of rows to return, from 1 to 500. */
		limit?: number;
		/** Return rows after this cursor: the <code>X-Pagination-Next-Cursor</code> value of the previous response. */
		cursor?: string;
		/** Only the rows of this language. It must be a language of the task. */
		lang_id?: number;
		/** Only the rows with this <code>edit_type</code>. */
		edit_type?:
			| 'edited'
			| 'retranslated'
			| 'new_content'
			| 'unchanged'
			| 'not_classified_yet';
		/** Set to <code>false</code> to leave the four text fields (<code>source_task_start</code>, <code>source_task_end</code>, <code>target_task_start</code>, <code>target_task_end</code>) out of every row and download less. Everything else is unchanged. */
		include_texts?: boolean;
	};
	'projects.tasksUsageMetrics.get': {
		/** A unique project identifier */
		project_id: string;
		/** A unique task identifier. */
		task_id: number;
	};
	'projects.tokens.create': {
		/** A unique project identifier */
		project_id: string;
		/** Service to create the token for */
		service: 'ota';
	};
	'projects.translations.get': {
		/** A unique project identifier */
		project_id: string;
		/** Unique translation identifier. */
		translation_id: number;
		/** Whether to disable key references. Possible values are <code>1</code> and <code>0</code>. */
		disable_references?: '0' | '1';
		/** Whether to include AI scoring (LQA) results as an <code>ai_scoring</code> object on each translation. Possible values are <code>1</code> and <code>0</code>. The object is <code>null</code> when no score is stored for the translation. Scores are produced by the AI scoring feature (for example an… */
		include_ai_scoring?: '0' | '1';
	};
	'projects.translations.list': {
		/** A unique project identifier */
		project_id: string;
		/** Whether to disable key references. Possible values are <code>1</code> and <code>0</code>. */
		disable_references?: '0' | '1';
		/** Whether to include AI scoring (LQA) results as an <code>ai_scoring</code> object on each translation. Possible values are <code>1</code> and <code>0</code>. The object is <code>null</code> when no score is stored for the translation. Scores are produced by the AI scoring feature (for example an… */
		include_ai_scoring?: '0' | '1';
		/** Return translations only for presented language ID. */
		filter_lang_id?: number;
		/** Filter translations which are reviewed. Possible values are <code>1</code> and <code>0</code>. */
		filter_is_reviewed?: '0' | '1';
		/** Filter translations which are unverified. Possible values are <code>1</code> and <code>0</code>. */
		filter_unverified?: '0' | '1';
		/** Filter by untranslated keys. Possible values are <code>1</code> and <code>0</code>. */
		filter_untranslated?: '0' | '1';
		/** One or more QA issues to filter by (comma separated). Possible values are <code>spelling\_and\_grammar</code>, <code>placeholders</code>, <code>html</code>, <code>url\_count</code>, <code>url</code>, <code>email\_count</code>, <code>email</code>, <code>brackets</code>, <code>numbers</code>,… */
		filter_qa_issues?: string;
		/** Filter translations which are part of given task ID. */
		filter_active_task_id?: number;
		/** Type of pagination. Possible values are <code>offset</code> and <code>cursor</code>. The default value is <code>offset</code>. Cursor pagination is performance-optimized and does not count total records or calculate remaining pages. When using cursor pagination, continue making requests until no… */
		pagination?: 'offset' | 'cursor';
		/** Number of items to include (max 5000). */
		limit?: number;
		/** Return results starting from this page. */
		page?: number;
		/** Return results starting from this cursor. When using cursor pagination, this parameter should contain the <code>nextCursor</code> value from the previous response. Continue pagination until no <code>nextCursor</code> is returned in the response headers. */
		cursor?: string;
	};
	'projects.translations.replace': {
		/** A unique project identifier */
		project_id: string;
		/** Unique translation identifier. */
		translation_id: number;
		/** The actual translation content. Use an JSON object for plural keys. */
		translation: string;
		/** Whether the Unverified flag is enabled. */
		is_unverified?: boolean;
		/** Whether the Reviewed flag is enabled. */
		is_reviewed?: boolean;
		/** Custom translation status IDs to assign to translation (existing statuses will be replaced). */
		custom_translation_status_ids?: Array<string>;
	};
	'projects.webhooks.create': {
		/** A unique project identifier */
		project_id: string;
		/** Specify the URL to your endpoint. */
		url: string;
		/** You can limit the usage of the webhook to a specific branch by specifying the name of the branch as a string. If you pass <code>null</code> or skip this attribute, the webhook will be applied to all branches. */
		branch?: string;
		/** List of events to subscribe to. Possible values are <code>project.imported</code>, <code>project.exported</code>, <code>project.deleted</code>, <code>project.snapshot</code>, <code>project.languages.added</code>, <code>project.language.removed </code>,… */
		events: Array<
			| 'project.branch.added'
			| 'project.branch.deleted'
			| 'project.branch.merged'
			| 'project.contributor.added'
			| 'project.contributor.deleted'
			| 'project.deleted'
			| 'project.exported'
			| 'project.imported'
			| 'project.key.added'
			| 'project.key.comment.added'
			| 'project.key.modified'
			| 'project.keys.deleted'
			| 'project.language.settings_changed'
			| 'project.languages.added'
			| 'project.snapshot'
			| 'project.task.closed'
			| 'project.task.created'
			| 'project.task.deleted'
			| 'project.task.language.closed'
			| 'project.translation.proofread'
			| 'project.translation.updated'
			| 'team.order.completed'
			| 'team.order.created'
			| 'team.order.deleted'
		>;
		/** Map the event with an array of languages iso codes. Omit this parameter for all languages in the project. Currently only <code>project.translation.updated</code> and <code>project.translation.proofread</code> events can be mapped with languages. */
		event_lang_map?: Array<{
			/** Event name. */
			event?: string;
			/** List of languages iso codes. */
			lang_iso_codes?: Array<string>;
		}>;
	};
	'projects.webhooks.delete': {
		/** A unique project identifier */
		project_id: string;
		/** A unique identifier of the webhook. */
		webhook_id: string;
	};
	'projects.webhooks.get': {
		/** A unique project identifier */
		project_id: string;
		/** A unique identifier of the webhook. */
		webhook_id: string;
	};
	'projects.webhooks.list': {
		/** A unique project identifier */
		project_id: string;
		/** Number of items to include (max 5000). */
		limit?: number;
		/** Return results starting from this page. */
		page?: number;
	};
	'projects.webhooks.replace': {
		/** A unique project identifier */
		project_id: string;
		/** A unique identifier of the webhook. */
		webhook_id: string;
		/** Update the URL to your endpoint. */
		url?: string;
		/** You can limit the usage of the webhook to a specific branch by specifying the name of the branch as a string. If you pass <code>null</code> or skip this attribute, the webhook will be applied to all branches. */
		branch?: string;
		/** Update the list of subscribed events. Possible values are <code>project.imported</code>, <code>project.exported</code>, <code>project.deleted</code>, <code>project.snapshot</code>, <code>project.languages.added</code>, <code>project.language.removed </code>,… */
		events?: Array<
			| 'project.branch.added'
			| 'project.branch.deleted'
			| 'project.branch.merged'
			| 'project.contributor.added'
			| 'project.contributor.deleted'
			| 'project.deleted'
			| 'project.exported'
			| 'project.imported'
			| 'project.key.added'
			| 'project.key.comment.added'
			| 'project.key.modified'
			| 'project.keys.deleted'
			| 'project.language.settings_changed'
			| 'project.languages.added'
			| 'project.snapshot'
			| 'project.task.closed'
			| 'project.task.created'
			| 'project.task.deleted'
			| 'project.task.language.closed'
			| 'project.translation.proofread'
			| 'project.translation.updated'
			| 'team.order.completed'
			| 'team.order.created'
			| 'team.order.deleted'
		>;
		/** Map the event with an array of languages iso codes. Omit this parameter for all languages in the project. Currently only <code>project.translation.updated</code> and <code>project.translation.proofread</code> events can be mapped with languages. */
		event_lang_map?: Array<{
			/** Event name. */
			event?: string;
			/** List of languages iso codes. */
			lang_iso_codes?: Array<string>;
		}>;
	};
	'projects.webhooksSecretRegenerate.update': {
		/** A unique project identifier */
		project_id: string;
		/** A unique identifier of the webhook. */
		webhook_id: string;
	};
	'system.languages.list': {
		/** Number of items to include (max 5000). */
		limit?: number;
		/** Return results starting from this page. */
		page?: number;
	};
	'teams.billingDetails.create': {
		/** A unique team identifier */
		team_id: number;
		/** Email for invoices and translation orders */
		billing_email: string;
		/** Country code as described in ISO 3166 (alpha-2 code) */
		country_code: string;
		/** Valid postal code for specified country */
		zip: string;
		/** <code>Required</code> if country code is <code>US</code> */
		state_code?: string;
		/** Address line 1 */
		address1?: string;
		/** Address line 2 */
		address2?: string;
		/** City */
		city?: string;
		/** Phone */
		phone?: string;
		/** Company name */
		company?: string;
		/** VAT number */
		vatnumber?: string;
	};
	'teams.billingDetails.get': {
		/** A unique team identifier */
		team_id: number;
	};
	'teams.billingDetails.replace': {
		/** A unique team identifier */
		team_id: number;
		/** Email for invoices and translation orders */
		billing_email: string;
		/** Country code as described in ISO 3166 (alpha-2 code) */
		country_code: string;
		/** Valid postal code for specified country */
		zip: string;
		/** <code>Required</code> if country code is <code>US</code> */
		state_code?: string;
		/** Address line 1 */
		address1?: string;
		/** Address line 2 */
		address2?: string;
		/** City */
		city?: string;
		/** Phone */
		phone?: string;
		/** Company name */
		company?: string;
		/** VAT number */
		vatnumber?: string;
	};
	'teams.get': {
		/** A unique team identifier */
		team_id: number;
	};
	'teams.groups.create': {
		/** A unique team identifier */
		team_id: number;
		/** Name of the group. */
		name: string;
		/** Whether the group has reviewer access to the project. From the new permission release onwards is deprecated. */
		is_reviewer: boolean;
		/** Whether the group has Admin access to the project. From the new permission release onwards is deprecated. */
		is_admin: boolean;
		/** Permission template id to grab permissions from, if provided admin_rights is ignored. */
		role_id?: 1 | 2 | 3 | 4 | 5;
		/** List of group permissions. Possible values are… */
		admin_rights?: Array<
			| 'Required'
			| 'activity'
			| 'contributors'
			| 'create_branches'
			| 'download'
			| 'glossary'
			| 'keys'
			| 'languages'
			| 'screenshots'
			| 'settings'
			| 'statistics'
			| 'tasks'
			| 'upload'
		>;
		/** <code>Required</code> if group doesn't have admin rights. */
		languages?: {
			/** List of reference language IDs for the group */
			reference?: Array<string>;
			/** List of contributable language IDs for the group */
			contributable?: Array<string>;
		};
	};
	'teams.groups.delete': {
		/** A unique team identifier */
		team_id: number;
		/** A unique identifier of the group. */
		group_id: number;
	};
	'teams.groups.get': {
		/** A unique team identifier */
		team_id: number;
		/** A unique identifier of the group. */
		group_id: number;
	};
	'teams.groups.list': {
		/** A unique team identifier */
		team_id: number;
		/** Number of items to include (max 5000). */
		limit?: number;
		/** Return results starting from this page. */
		page?: number;
	};
	'teams.groups.replace': {
		/** A unique team identifier */
		team_id: number;
		/** A unique identifier of the group. */
		group_id: number;
		/** Name of the group. */
		name: string;
		/** Whether the group has Reviewer access to the project. From the new permission release onwards is deprecated. */
		is_reviewer: boolean;
		/** Whether the group has Admin access to the project. From the new permission release onwards is deprecated. */
		is_admin: boolean;
		/** Permission template id to grab permissions from, if provided admin_rights is ignored. */
		role_id?: 1 | 2 | 3 | 4 | 5;
		/** List of group permissions. Possible values are… */
		admin_rights?: Array<
			| 'Required'
			| 'activity'
			| 'contributors'
			| 'create_branches'
			| 'download'
			| 'glossary'
			| 'keys'
			| 'languages'
			| 'screenshots'
			| 'settings'
			| 'statistics'
			| 'tasks'
			| 'upload'
		>;
		/** <code>Required</code> if group doesn't have admin rights. */
		languages?: {
			/** List of reference language IDs for the group */
			reference?: Array<string>;
			/** List of contributable language IDs for the group */
			contributable?: Array<string>;
		};
	};
	'teams.groupsMembersAdd.replace': {
		/** A unique team identifier */
		team_id: number;
		/** A unique identifier of the group. */
		group_id: number;
		/** List of user IDs to add to group. */
		users: Array<string>;
	};
	'teams.groupsMembersRemove.replace': {
		/** A unique team identifier */
		team_id: number;
		/** A unique identifier of the group. */
		group_id: number;
		/** List of user IDs to remove from group. */
		users: Array<string>;
	};
	'teams.groupsProjectsAdd.replace': {
		/** A unique team identifier */
		team_id: number;
		/** A unique identifier of the group. */
		group_id: number;
		/** List of project IDs to add to group. */
		projects: Array<string>;
	};
	'teams.groupsProjectsRemove.replace': {
		/** A unique team identifier */
		team_id: number;
		/** A unique identifier of the group. */
		group_id: number;
		/** List of project IDs to remove from group. */
		projects: Array<string>;
	};
	'teams.list': {
		/** Number of items to include (max 5000). */
		limit?: number;
		/** Return results starting from this page. */
		page?: number;
	};
	'teams.orders.create': {
		/** A unique team identifier */
		team_id: number;
		/** Project identifier. */
		project_id: string;
		/** Branch name. */
		branch?: string;
		/** Payment method. Possible values are <code>credit_card</code> (default) or <code>team_credit</code>. */
		payment_method?: 'credit_card' | 'team_credit';
		/** Identifier of the card used for payment. Required if <code>payment_method</code> = <code>credit_card</code>. */
		card_id?: number;
		/** Order briefing. */
		briefing: string;
		/** Source language code of the order. */
		source_language_iso: string;
		/** List of target languages. */
		target_language_isos: Array<string>;
		/** List of keys identifiers, included in the order. */
		keys: Array<string>;
		/** Translation provider slug. */
		provider_slug: string;
		/** Tier of the translation. Tiers depend on provider. */
		translation_tier: number;
		/** Default true, can be set only with <code>google</code> and <code>deepl</code> providers. */
		is_saved_to_translation_memory?: boolean;
		/** Return the response without actually placing an order. Useful for price estimation. The card will not be charged. Defaults to <code>false</code> (live mode). */
		dry_run?: boolean;
		/** Only for <code>gengo</code> provider. Available values are <code>formal</code>, <code>informal</code>, <code>business</code>, <code>friendly</code>. Defaults to <code>friendly</code>. */
		translation_style?: string;
	};
	'teams.orders.get': {
		/** A unique team identifier */
		team_id: number;
		/** A unique order identifier */
		order_id: string;
	};
	'teams.orders.list': {
		/** A unique team identifier */
		team_id: number;
		/** Number of items to include (max 5000). */
		limit?: number;
		/** Return results starting from this page. */
		page?: number;
	};
	'teams.projectsWorkflowRuns.get': {
		/** Numeric ID of the team that owns the project */
		teamId: string;
		/** ID of the project, e.g. `98616399660d3c2456abc5.66984240` */
		projectId: string;
		/** ID of the workflow run */
		runId: string;
	};
	'teams.projectsWorkflowRuns.list': {
		/** Maximum number of runs to return per page */
		limit?: number;
		/** Pagination cursor to fetch the next page; use the `meta.cursor` from the previous response */
		after?: string;
		/** Return only runs of these workflows */
		'filter-workflow-ids'?: Array<string>;
		/** Return only runs in these statuses */
		'filter-statuses'?: Array<
			'in_progress' | 'completed' | 'failed' | 'skipped'
		>;
		/** Return only runs that translate into at least one of these languages */
		'filter-target-language-ids'?: Array<string>;
		/** Return only runs started at or after this time. Defaults to 90 days before `filter-created-before`, or before now */
		'filter-created-after'?: string;
		/** Return only runs started before this time */
		'filter-created-before'?: string;
		/** Numeric ID of the team that owns the project */
		teamId: string;
		/** ID of the project, e.g. `98616399660d3c2456abc5.66984240` */
		projectId: string;
	};
	'teams.projectsWorkflows.get': {
		/** Numeric ID of the team that owns the project */
		teamId: string;
		/** ID of the project, e.g. `98616399660d3c2456abc5.66984240` */
		projectId: string;
		/** ID of the workflow */
		workflowId: string;
	};
	'teams.projectsWorkflows.list': {
		/** Maximum number of workflows to return per page */
		limit?: number;
		/** Pagination cursor to fetch the next page; use the `meta.cursor` from the previous response */
		after?: string;
		/** Return only workflows in these statuses */
		'filter-statuses'?: Array<'draft' | 'live' | 'paused' | 'canceled'>;
		/** Return only workflows with these trigger types */
		'filter-trigger-types'?: Array<'manual' | 'scheduled'>;
		/** Numeric ID of the team that owns the project */
		teamId: string;
		/** ID of the project, e.g. `98616399660d3c2456abc5.66984240` */
		projectId: string;
	};
	'teams.projectsWorkflowsActions.run': {
		/** Numeric ID of the team that owns the project */
		teamId: string;
		/** ID of the project, e.g. `98616399660d3c2456abc5.66984240` */
		projectId: string;
		/** ID of the workflow */
		workflowId: string;
	};
	'teams.roles.list': {
		/** A unique team identifier */
		team_id: number;
	};
	'teams.translationProviders.get': {
		/** A unique team identifier */
		team_id: number;
		/** A unique identifier of the provider */
		provider_id: number;
	};
	'teams.translationProviders.list': {
		/** A unique team identifier */
		team_id: number;
		/** Number of items to include (max 5000). */
		limit?: number;
		/** Return results starting from this page. */
		page?: number;
	};
	'teams.users.delete': {
		/** A unique team identifier */
		team_id: number;
		/** A unique identifier of the user. */
		user_id: number;
	};
	'teams.users.get': {
		/** A unique team identifier */
		team_id: number;
		/** A unique identifier of the user. */
		user_id: number;
	};
	'teams.users.list': {
		/** A unique team identifier */
		team_id: number;
		/** Number of items to include (max 5000). */
		limit?: number;
		/** Return results starting from this page. */
		page?: number;
	};
	'teams.users.replace': {
		/** A unique team identifier */
		team_id: number;
		/** A unique identifier of the user. */
		user_id: number;
		/** Role of the user. Available roles are <code>owner</code>, <code>admin</code>, <code>member</code>, <code>biller</code>. */
		role?: string;
	};
	'users.get': {
		/** A unique identifier of the user. Can be numerical or uuid */
		user_id: number | string;
	};
};

export type LokaliseOperationOutputs = {
	'paymentCards.create': LokalisePaymentCards;
	'paymentCards.delete': {
		card_id?: number | null;
		card_deleted?: boolean | null;
	};
	'paymentCards.get': {
		user_id?: number | null;
		payment_cards?: LokalisePaymentCards | null;
	};
	'paymentCards.list': {
		user_id?: number | null;
		payment_cards?: Array<LokalisePaymentCards> | null;
	};
	'projects.branches.create': {
		project_id?: string | null;
		branch?: LokaliseBranchBranches | null;
	};
	'projects.branches.delete': {
		project_id?: string | null;
		branch_deleted?: boolean | null;
	};
	'projects.branches.get': {
		project_id?: string | null;
		branch?: LokaliseBranchBranches | null;
	};
	'projects.branches.list': {
		project_id?: string | null;
		branch?: Array<LokaliseBranchBranches> | null;
	};
	'projects.branches.replace': {
		project_id?: string | null;
		branch?: LokaliseBranchBranches | null;
	};
	'projects.branchesMerge.create': {
		project_id?: string | null;
		branch_merged?: boolean | null;
		branch?: LokaliseBranchBranches | null;
		target_branch?: LokaliseBranchBranches | null;
	};
	'projects.comments.list': {
		project_id?: string | null;
		comments?: Array<LokaliseComments> | null;
	};
	'projects.contributors.create': {
		project_id?: string | null;
		contributor?: LokaliseContributors | null;
	};
	'projects.contributors.delete': {
		project_id?: string | null;
		contributor_deleted?: boolean | null;
	};
	'projects.contributors.get': {
		project_id?: string | null;
		contributor?: LokaliseContributors | null;
	};
	'projects.contributors.list': {
		project_id?: string | null;
		contributors?: Array<LokaliseContributors> | null;
	};
	'projects.contributors.replace': {
		project_id?: string | null;
		contributor?: LokaliseContributors | null;
	};
	'projects.contributorsImport.create': {
		/** Target project UUID */
		project_uuid?: string | null;
		summary?: {
			/** Total number of contributors requested to import */
			total_requested?: number | null;
			/** Number of successfully imported contributors */
			imported?: number | null;
			/** Number of skipped contributors (already exist or failed) */
			skipped?: number | null;
		} | null;
		/** Detailed results for each contributor */
		contributors?: Array<{
			/** Contributor UUID */
			id?: string | null;
			/** Whether the import was successful */
			success?: boolean | null;
			/** Reason for failure (only present when success is false) */
			reason?: string | null;
		}> | null;
	};
	'projects.contributorsImport.deleteAll': {
		/** A unique identifier (UUID v7) for the asynchronous deletion job */
		jobId?: string | null;
	};
	'projects.contributorsJobs.get': {
		/** Current state of the deletion job */
		state?: string | null;
		/** The project UUID (UUID v7) */
		projectId?: string | null;
		/** Unix timestamp when the job was created */
		createdAt?: number | null;
		/** Unix timestamp when the job was last updated */
		updatedAt?: number | null;
		/** Total number of contributors to delete */
		total?: number | null;
		/** Number of contributors processed so far */
		processed?: number | null;
		/** Number of contributors successfully deleted */
		deleted?: number | null;
		/** Number of contributors that failed to delete */
		failed?: number | null;
		/** Number of contributors skipped */
		skipped?: number | null;
		/** Map of error messages to their occurrence counts */
		errors?: { [key: string]: number } | null;
	};
	'projects.contributorsMe.get': {
		project_id?: string | null;
		contributor?: LokaliseContributors | null;
	};
	'projects.create': LokaliseProjects;
	'projects.customTranslationStatuses.create': {
		project_id?: string | null;
		custom_translation_status?: LokaliseTranslationStatuses | null;
	};
	'projects.customTranslationStatuses.delete': {
		project_id?: string | null;
		deleted?: boolean | null;
	};
	'projects.customTranslationStatuses.get': {
		project_id?: string | null;
		custom_translation_statuses?: Array<LokaliseTranslationStatuses> | null;
	};
	'projects.customTranslationStatuses.list': {
		project_id?: string | null;
		custom_translation_statuses?: Array<LokaliseTranslationStatuses> | null;
	};
	'projects.customTranslationStatuses.replace': {
		project_id?: string | null;
		custom_translation_statuses?: Array<LokaliseTranslationStatuses> | null;
	};
	'projects.customTranslationStatusesColors.get': {
		colors?: Array<string> | null;
	};
	'projects.delete': {
		project_id?: string | null;
		project_deleted?: boolean | null;
	};
	'projects.empty.replace': {
		project_id?: string | null;
		keys_deleted?: boolean | null;
	};
	'projects.files.delete': LokaliseJsonValue;
	'projects.files.list': {
		project_id?: string | null;
		files?: Array<LokaliseFiles> | null;
	};
	'projects.filesAsyncDownload.create': {
		process_id?: string | null;
	};
	'projects.filesDownload.create': {
		project_id?: string | null;
		bundle_url?: string | null;
	};
	'projects.filesUpload.create':
		| {
				project_id?: string | null;
				process?: LokaliseQueuedProcesses | null;
		  }
		| LokaliseJsonValue;
	'projects.get': LokaliseProjects;
	'projects.glossaryTerms.create': {
		data?: Array<LokaliseGlossaryTerms> | null;
		meta?: {
			count?: number | null;
			created?: number | null;
			limit?: number | null;
		} | null;
		errors?: Record<string, LokaliseJsonValue> | null;
	};
	'projects.glossaryTerms.deleteMany': {
		data?: {
			deleted?: {
				count?: number | null;
				ids?: Array<number> | null;
			} | null;
			failed?: {
				count?: number | null;
				ids?: Array<number> | null;
				message?: string | null;
			} | null;
		} | null;
	};
	'projects.glossaryTerms.get': {
		data?: LokaliseGlossaryTerms | null;
	};
	'projects.glossaryTerms.list': {
		data?: Array<LokaliseGlossaryTerms> | null;
		meta?: {
			count?: number | null;
			limit?: number | null;
			cursor?: number | null;
			hasMore?: boolean | null;
			nextCursor?: number | null;
		} | null;
	} & {
		/** The opaque cursor for the next page when cursor mode is enabled. */
		nextCursor?: string | null;
	};
	'projects.glossaryTerms.replace': {
		data?: Array<LokaliseGlossaryTerms> | null;
		meta?: {
			count?: number | null;
			updated?: number | null;
			limit?: number | null;
		} | null;
		errors?: Record<string, LokaliseJsonValue> | null;
	};
	'projects.keys.create': {
		project_id?: string | null;
		keys?: Array<LokaliseKeys> | null;
	};
	'projects.keys.delete': {
		project_id?: string | null;
		key_removed?: boolean | null;
		keys_locked?: number | null;
	};
	'projects.keys.deleteMany': {
		project_id?: string | null;
		keys_removed?: boolean | null;
		keys_locked?: number | null;
	};
	'projects.keys.get': {
		project_id?: string | null;
		key?: LokaliseKeys | null;
	};
	'projects.keys.list': {
		project_id?: string | null;
		keys?: Array<LokaliseKeys> | null;
	} & {
		/** The opaque cursor for the next page when cursor mode is enabled. */
		nextCursor?: string | null;
	};
	'projects.keys.replace': {
		project_id?: string | null;
		key?: LokaliseKeys | null;
	};
	'projects.keys.updateMany': {
		project_id?: string | null;
		key?: LokaliseKeys | null;
	};
	'projects.keysComments.create': {
		project_id?: string | null;
		comment?: LokaliseComments | null;
	};
	'projects.keysComments.delete': {
		project_id?: string | null;
		comment_deleted?: boolean | null;
	};
	'projects.keysComments.get': {
		project_id?: string | null;
		comment?: LokaliseComments | null;
	};
	'projects.keysComments.list': {
		project_id?: string | null;
		comments?: Array<LokaliseComments> | null;
	};
	'projects.keysSegments.get': {
		project_id?: string | null;
		segment?: LokaliseSegments | null;
	};
	'projects.keysSegments.list': {
		project_id?: string | null;
		segments?: Array<LokaliseSegments> | null;
	};
	'projects.keysSegments.replace': {
		project_id?: string | null;
		segment?: LokaliseSegments | null;
	};
	'projects.languages.create': {
		project_id?: string | null;
		languages?: Array<LokaliseLanguages> | null;
	};
	'projects.languages.delete': {
		project_id?: string | null;
		language_deleted?: boolean | null;
	};
	'projects.languages.get': {
		project_id?: string | null;
		language?: LokaliseLanguages | null;
	};
	'projects.languages.list': {
		project_id?: string | null;
		languages?: Array<LokaliseLanguages> | null;
	};
	'projects.languages.replace': {
		project_id?: string | null;
		language?: LokaliseLanguages | null;
	};
	'projects.list': {
		projects?: Array<LokaliseProjects> | null;
	} & {
		/** The opaque cursor for the next page when cursor mode is enabled. */
		nextCursor?: string | null;
	};
	'projects.processes.get': {
		project_id?: string | null;
		process?: LokaliseQueuedProcesses | null;
	};
	'projects.processes.list': {
		project_id?: string | null;
		processes?: Array<LokaliseQueuedProcesses> | null;
	};
	'projects.replace': LokaliseProjects;
	'projects.screenshots.create': {
		project_id?: string | null;
		screenshots?: Array<LokaliseScreenshots> | null;
	};
	'projects.screenshots.delete': {
		project_id?: string | null;
		screenshot_deleted?: boolean | null;
	};
	'projects.screenshots.get': {
		project_id?: string | null;
		screenshot?: LokaliseScreenshots | null;
	};
	'projects.screenshots.list': {
		project_id?: string | null;
		screenshots?: Array<LokaliseScreenshots> | null;
	};
	'projects.screenshots.replace': {
		project_id?: string | null;
		screenshot?: LokaliseScreenshots | null;
	};
	'projects.snapshots.create': {
		project_id?: string | null;
		snapshot?: LokaliseSnapshots | null;
	};
	'projects.snapshots.delete': {
		project_id?: string | null;
		snapshot_deleted?: boolean | null;
	};
	'projects.snapshots.list': {
		project_id?: string | null;
		snapshots?: Array<LokaliseSnapshots> | null;
	};
	'projects.snapshots.restore': LokaliseProjects;
	'projects.tasks.create': {
		project_id?: string | null;
		task?: LokaliseTasks | null;
		/** Present only when some requested languages were ignored for AI tasks. Each entry describes an ignored language and the reason. */
		skipped_languages?: Array<{
			/** Language code that was ignored. */
			language_iso?: string | null;
			/** Reason why language was ignored. */
			reason?: string | null;
			/** Human-readable explanation. */
			message?: string | null;
		}> | null;
	};
	'projects.tasks.delete': {
		project_id?: string | null;
		task_deleted?: boolean | null;
	};
	'projects.tasks.get': {
		project_id?: string | null;
		/** UUID of the project. */
		project_uuid?: string | null;
		/** Project name. */
		project_name?: string | null;
		/** Branch name (if applicable). */
		branch_name?: string | null;
		task?: LokaliseDetailedTasks | null;
	};
	'projects.tasks.list': {
		project_id?: string | null;
		tasks?: Array<LokaliseTasks> | null;
	};
	'projects.tasks.replace': {
		project_id?: string | null;
		task?: LokaliseTasks | null;
	};
	'projects.tasksEditMetrics.get': {
		data?: {
			task_id?: number | null;
			/** The same statuses as the task final report. <code>completed</code>: all keys are scored. <code>computing_metrics</code> and <code>in_progress</code>: scoring has not finished, so <code>metrics</code> is <code>null</code>. <code>scoring_incomplete</code>: some keys failed to score. Most are… */
			status?: string | null;
			/** Whether any key failed or could not be scored. */
			has_scoring_failures?: boolean | null;
			/** The numbers of the task over the languages you can read: for a caller who can read every language, those of the whole task, as in the final report. <code>null</code> while the task is <code>in_progress</code> or <code>computing_metrics</code>, and when the status is <code>not_enabled</code> or… */
			metrics?: {
				/** Keys post-edited by the translator. Retranslated keys are counted separately. */
				keys_edited?: number | null;
				/** Keys retranslated: the source text of the key changed during the task, so the translation was redone against the new source. They are excluded from <code>ter</code> and <code>chrf</code>. A large rewrite of the translation with an unchanged source counts as edited. */
				keys_retranslated?: number | null;
				/** Keys that had no starting text and were written from scratch. */
				keys_new_content?: number | null;
				/** Keys whose starting text was accepted as is. */
				keys_unchanged?: number | null;
				/** Translation edit rate: the share of words the editor changed, from 0 (untouched) to 1, rounded to 2 decimals. <code>null</code> when no TER was computed, for example for languages without word boundaries; <code>chrf</code> is still set then. */
				ter?: number | null;
				/** Character-level similarity between the starting and the final text, from 0 to 100 (100 = identical), rounded to an integer. <code>null</code> when nothing was scored. */
				chrf?: number | null;
			} | null;
			/** The same numbers for each language of the task you can read, sorted by language name. Every language of the task you can read is listed; one without scoring data has the status <code>no_metrics</code>. Empty when the status is <code>not_enabled</code>. */
			languages?: Array<{
				lang_id?: number | null;
				/** The language name, as in the reports. */
				language?: string | null;
				lang_iso?: string | null;
				/** The status of this language: one of the values of the task <code>status</code> except <code>not_enabled</code>. */
				status?: string | null;
				has_scoring_failures?: boolean | null;
				/** The numbers of this language, with the fields of the task <code>metrics</code>. <code>null</code> while the language is <code>in_progress</code> or <code>computing_metrics</code>, and when its status is <code>no_metrics</code>. */
				metrics?: Record<string, LokaliseJsonValue> | null;
			}> | null;
		} | null;
	};
	'projects.tasksEditMetricsKeys.list': {
		data?: {
			task_id?: number | null;
			/** The status of the whole task, every language included. For a caller who can read every language it is the task status of <code>Retrieve task edit metrics</code>; for a caller restricted to some languages it can differ, for example while a language they cannot read is still being scored.… */
			status?: string | null;
			/** One row per key, language and segment, in key, language and segment order: the rows of the "Edit metrics by key" sheet of the task final report and of the detailed translation report CSV, under the same column names. BLEU and the project columns are not part of it. */
			keys?: Array<{
				key_id?: number | null;
				/** The key name. <code>null</code> when the key no longer exists. */
				key_name?: string | null;
				lang_id?: number | null;
				/** The language name, as in the reports. */
				language?: string | null;
				lang_iso?: string | null;
				/** The segment number of the key within its language. */
				segment_number?: number | null;
				/** The user id of the person <code>contributor</code> names, the same id API v2 returns as <code>user_id</code> elsewhere; join it with the contributors or team users endpoints. <code>null</code> when <code>contributor</code> is <code>Unknown</code>. */
				contributor_id?: number | null;
				/** The author of the final text. For a key nobody edited, the only person who completed the language, and <code>Unknown</code> when there are several. <code>Unknown</code> also when the author is not known. */
				contributor?: string | null;
				/** The source text when the task started. Left out with <code>include_texts=false</code>. */
				source_task_start?: string | null;
				/** The source text when the task ended. Left out with <code>include_texts=false</code>. */
				source_task_end?: string | null;
				/** The translation the task started from. Empty for new content. Left out with <code>include_texts=false</code>. */
				target_task_start?: string | null;
				/** The translation when the task ended. Left out with <code>include_texts=false</code>. */
				target_task_end?: string | null;
				/** Where the starting translation came from, as in the report. <code>other</code> when it is not known. */
				baseline_method?: string | null;
				/** The engine or integration behind the starting translation, for example <code>Lokalise AI</code>, <code>DeepL</code>, <code>Google</code> or the name of the import integration. <code>null</code> when none applies. */
				baseline_engine?: string | null;
				/** The AI score of the starting translation. <code>null</code> when no score was kept for it. */
				ai_score?: number | null;
				/** The status of the key. <code>completed</code>: scored. <code>failed</code> and <code>failed_*</code>: scoring failed and may be retried automatically; the suffix gives the reason when it is known. <code>unscoreable</code> and <code>unscoreable_*</code>: the key cannot be scored, for example… */
				post_edit_status?: string | null;
				/** What happened to the key. <code>retranslated</code>: the source text of the key changed during the task, so the translation was redone against the new source; the key is left out of the averages of <code>Retrieve task edit metrics</code>. A large rewrite of the translation with an unchanged… */
				edit_type?: string | null;
				/** Translation edit rate: the share of words the editor changed, from 0 (untouched) to 1, rounded to 2 decimals. <code>null</code> when no TER was computed, for example for a language without word boundaries, a failed or unscoreable key, or new content; <code>chrf</code> is still set for a language… */
				ter?: number | null;
				/** Character-level similarity between the starting and the final text, from 0 to 100 (100 = identical), rounded to an integer. <code>null</code> when the key was not scored, for example a failed or unscoreable key or new content. */
				chrf?: number | null;
			}> | null;
		} | null;
	} & {
		/** The opaque cursor for the next page when cursor mode is enabled. */
		nextCursor?: string | null;
	};
	'projects.tasksUsageMetrics.get': {
		data?: {
			/** The number of processed words consumed by the given task. */
			processed_words?: number | null;
		} | null;
	};
	'projects.tokens.create': {
		jwt?: string | null;
	};
	'projects.translations.get': {
		project_id?: string | null;
		translation?: LokaliseTranslations | null;
	};
	'projects.translations.list': {
		project_id?: string | null;
		translations?: Array<LokaliseTranslations> | null;
	} & {
		/** The opaque cursor for the next page when cursor mode is enabled. */
		nextCursor?: string | null;
	};
	'projects.translations.replace': {
		project_id?: string | null;
		translation?: LokaliseTranslations | null;
	};
	'projects.webhooks.create': {
		project_id?: string | null;
		translations?: LokaliseWebhooks | null;
	};
	'projects.webhooks.delete': {
		project_id?: string | null;
		webhook_deleted?: boolean | null;
	};
	'projects.webhooks.get': {
		project_id?: string | null;
		translations?: LokaliseWebhooks | null;
	};
	'projects.webhooks.list': {
		project_id?: string | null;
		translations?: Array<LokaliseWebhooks> | null;
	};
	'projects.webhooks.replace': {
		project_id?: string | null;
		translations?: LokaliseWebhooks | null;
	};
	'projects.webhooksSecretRegenerate.update': {
		project_id?: string | null;
		secret?: string | null;
	};
	'system.languages.list': {
		languages?: Array<LokaliseLanguages> | null;
	};
	'teams.billingDetails.create': LokaliseTeamUserBillingDetails;
	'teams.billingDetails.get': LokaliseTeamUserBillingDetails;
	'teams.billingDetails.replace': LokaliseTeamUserBillingDetails;
	'teams.get': LokaliseTeamDetails;
	'teams.groups.create': {
		team_id?: number | null;
		group?: LokaliseTeamUserGroups | null;
	};
	'teams.groups.delete': {
		team_id?: number | null;
		group_deleted?: boolean | null;
	};
	'teams.groups.get': LokaliseTeamUserGroups;
	'teams.groups.list': {
		team_id?: number | null;
		user_groups?: Array<LokaliseTeamUserGroups> | null;
	};
	'teams.groups.replace': {
		team_id?: number | null;
		group?: LokaliseTeamUserGroups | null;
	};
	'teams.groupsMembersAdd.replace': {
		team_id?: number | null;
		group?: LokaliseTeamUserGroups | null;
	};
	'teams.groupsMembersRemove.replace': {
		team_id?: number | null;
		group?: LokaliseTeamUserGroups | null;
	};
	'teams.groupsProjectsAdd.replace': {
		team_id?: number | null;
		group?: LokaliseTeamUserGroups | null;
	};
	'teams.groupsProjectsRemove.replace': {
		team_id?: number | null;
		group?: LokaliseTeamUserGroups | null;
	};
	'teams.list': {
		teams?: Array<LokaliseTeams> | null;
	};
	'teams.orders.create': LokaliseOrders;
	'teams.orders.get': LokaliseOrders;
	'teams.orders.list': {
		orders?: Array<LokaliseOrders> | null;
	};
	'teams.projectsWorkflowRuns.get': {
		data?: LokaliseWorkflowRun | null;
		/** Links for following up on the run */
		meta?: {
			/** Related endpoints */
			links?: {
				/** Lokalise API endpoint listing the tasks of the project */
				tasks?: string | null;
			} | null;
		} | null;
	};
	'teams.projectsWorkflowRuns.list': {
		/** Runs in the project, newest first */
		data?: Array<LokaliseWorkflowRunListItem> | null;
		/** Pagination metadata */
		meta?: {
			/** Number of items returned in this response */
			count?: number | null;
			/** Opaque cursor pointing at the last item on the current page. Pass it as `after` to read the next page */
			cursor?: string | null;
			/** Whether there are more items to fetch */
			hasMore?: boolean | null;
		} | null;
	};
	'teams.projectsWorkflows.get': {
		data?: LokaliseWorkflow | null;
	};
	'teams.projectsWorkflows.list': {
		/** Workflows in the project, newest first */
		data?: Array<LokaliseWorkflow> | null;
		/** Pagination metadata */
		meta?: {
			/** Number of items returned in this response */
			count?: number | null;
			/** Opaque cursor pointing at the last item on the current page. Pass it as `after` to read the next page */
			cursor?: string | null;
			/** Whether there are more items to fetch */
			hasMore?: boolean | null;
		} | null;
	};
	'teams.projectsWorkflowsActions.run': {
		data?: LokaliseWorkflowRunSummary | null;
		/** Where to follow the run */
		meta?: {
			/** Absolute URL of the run. Poll it until the run is `completed`, `skipped` or `failed` */
			statusUrl?: string | null;
		} | null;
	};
	'teams.roles.list': {
		roles?: Array<LokalisePermissionTemplate> | null;
	};
	'teams.translationProviders.get': LokaliseTranslationProviders;
	'teams.translationProviders.list': Array<LokaliseTranslationProviders>;
	'teams.users.delete': {
		team_id?: number | null;
		team_user_deleted?: boolean | null;
	};
	'teams.users.get': {
		team_id?: number | null;
		team_user?: LokaliseTeamUsers | null;
	};
	'teams.users.list': {
		team_id?: number | null;
		team_users?: Array<LokaliseTeamUsers> | null;
	};
	'teams.users.replace': {
		team_id?: number | null;
		team_user?: LokaliseTeamUsers | null;
	};
	'users.get': LokaliseUsers;
};
