// Generated from Skyvern's OpenAPI spec (https://www.skyvern.com/docs/api-reference/openapi.json,
// fetched 2026-12-09); skyvern-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { FileInput, FileOutput } from 'corsair/http';

export type SkyvernJsonValue =
	| null
	| boolean
	| number
	| string
	| SkyvernJsonValue[]
	| { [key: string]: SkyvernJsonValue | undefined };

export const SKYVERN_OPERATION_IDS = [
	'runs.listAgents',
	'runs.listByAgent',
	'agents.create',
	'agents.delete',
	'agents.get',
	'agents.list',
	'agents.listVersions',
	'agents.move',
	'agents.resetBrowserProfile',
	'agents.run',
	'agents.update',
	'artifacts.download',
	'artifacts.list',
	'auditEvents.export',
	'auditEvents.exportRunActivity',
	'browserProfiles.create',
	'browserProfiles.delete',
	'browserProfiles.get',
	'browserProfiles.getUsage',
	'browserProfiles.list',
	'browserProfiles.update',
	'browserSessions.close',
	'browserSessions.create',
	'browserSessions.extend',
	'browserSessions.get',
	'browserSessions.list',
	'browserSessions.update',
	'browserTypes.list',
	'credentials.create',
	'credentials.delete',
	'credentials.get',
	'credentials.list',
	'credentials.sendTotp',
	'credentials.update',
	'files.delete',
	'files.upload',
	'folders.create',
	'folders.delete',
	'folders.get',
	'folders.list',
	'folders.update',
	'jobApplications.extract',
	'jobApplications.listRuns',
	'jobApplications.submit',
	'runs.cancel',
	'runs.cancelMany',
	'runs.get',
	'runs.getTimeline',
	'runs.list',
	'runs.replayWebhook',
	'runs.retry',
	'schedules.cancel',
	'schedules.create',
	'schedules.delete',
	'schedules.disable',
	'schedules.enable',
	'schedules.get',
	'schedules.list',
	'schedules.listByAgent',
	'schedules.update',
	'server.getVersion',
	'smsNumbers.list',
	'smsNumbers.provision',
	'smsNumbers.release',
	'smsNumbers.search',
	'tasks.downloadFiles',
	'tasks.login',
	'tasks.run',
	'twilioCredentials.connect',
	'twilioCredentials.disconnect',
	'twilioCredentials.get',
	'twilioNumbers.disable',
	'twilioNumbers.enable',
	'twilioNumbers.list',
	'twilioNumbers.listRegistered',
] as const;

export type SkyvernOperationId = (typeof SKYVERN_OPERATION_IDS)[number];

/** Controls how an action block uses a CSS/XPath selector relative to AI. - `fallback`: attempt the selector first; fall back to AI on failure. - `proactive`: always use AI; the selector (if any) is a hint only. When `selector` is None, both modes degrade to AI-only — the difference is purely… */
export type SkyvernAIFallbackModeInput = 'fallback' | 'proactive';

export type SkyvernAWSSecretParameterYAMLInput = {
	parameter_type?: 'aws_secret';
	key: string;
	description?: string | null;
	aws_key: string;
};

export type SkyvernActionBlockYAMLInput = {
	block_type?: 'action';
	/** Author-facing identifier; must be unique per workflow. */
	label: string;
	/** Optional pointer to the label of the next block. When omitted, it will default to sequential order. See [[s-4bnl]]. */
	next_block_label?: string | null;
	continue_on_failure?: boolean;
	model?: Record<string, SkyvernJsonValue> | null;
	ignore_workflow_system_prompt?: boolean;
	next_loop_on_failure?: boolean;
	url?: string | null;
	title?: string;
	engine?: SkyvernRunEngineInput | null;
	/** Set to true only when skyvern-1.0 was explicitly chosen for this block; leave it unset otherwise. */
	engine_pinned?: boolean;
	navigation_goal?: string | null;
	selector?: string | null;
	ai_fallback?: SkyvernAIFallbackModeInput;
	error_code_mapping?: Record<string, string> | null;
	max_retries?: number;
	/** Action-step budget for one run, not an exact stop. On the skyvern-3.0 (Task V3) engine, except on action and validation blocks, the effective budget is never below 24: a positive value under 24 runs as 24, and a run still making progress can be granted steps past the budget. */
	max_steps_per_run?: number | null;
	parameter_keys?: Array<string> | null;
	complete_on_download?: boolean;
	download_suffix?: string | null;
	totp_verification_url?: string | null;
	totp_identifier?: string | null;
	disable_cache?: boolean;
};

export type SkyvernAgentStepBlockYAMLInput = {
	block_type?: 'agent_step';
	/** Author-facing identifier; must be unique per workflow. */
	label: string;
	/** Optional pointer to the label of the next block. When omitted, it will default to sequential order. See [[s-4bnl]]. */
	next_block_label?: string | null;
	continue_on_failure?: boolean;
	model?: Record<string, SkyvernJsonValue> | null;
	ignore_workflow_system_prompt?: boolean;
	next_loop_on_failure?: boolean;
	/** What the step must work out or get done. Rendered as a Jinja template against the run's parameters and earlier block outputs before the step starts. */
	prompt: string;
	/** JSON Schema (type object) of the answer the step returns through its finish tool. Later blocks read the answer as {{ <label>_output.output }}. */
	data_schema?: Record<string, SkyvernJsonValue>;
	/** Model turns the step may take. When they run out, the step gets one more turn in which only finish and fail run. */
	max_turns?: number;
	/** Keys of the workflow parameters and earlier block outputs the step uses. */
	parameter_keys?: Array<string> | null;
	/** The tools the step may call. A block it runs through run_block is named by its block type, such as http_request, and an integration action by <integration id>__<action id>, such as gmail__read_inbox. finish, fail and read_run_data are always offered, and login only when parameter_keys lists a… */
	tools?: Array<string> | null;
};

export type SkyvernArtifactTypeInput =
	| 'recording'
	| 'audio'
	| 'session_replay'
	| 'eval_score'
	| 'eval_trajectory'
	| 'eval_rubrics'
	| 'browser_console_log'
	| 'browser_session_action_log'
	| 'skyvern_log'
	| 'skyvern_log_raw'
	| 'screenshot'
	| 'screenshot_llm'
	| 'screenshot_action'
	| 'screenshot_final'
	| 'screenshot_proxy'
	| 'screenshot_pre_submit'
	| 'llm_prompt'
	| 'llm_request'
	| 'llm_response'
	| 'llm_response_parsed'
	| 'llm_response_rendered'
	| 'visible_elements_id_css_map'
	| 'visible_elements_id_frame_map'
	| 'visible_elements_tree'
	| 'visible_elements_tree_trimmed'
	| 'visible_elements_tree_in_prompt'
	| 'hashed_href_map'
	| 'visible_elements_id_xpath_map'
	| 'html'
	| 'html_scrape'
	| 'html_action'
	| 'html_pre_submit'
	| 'trace'
	| 'har'
	| 'script_file'
	| 'pdf'
	| 'step_archive'
	| 'task_archive'
	| 'search_response'
	| 'download'
	| 'unknown';

export type SkyvernAzureVaultCredentialParameterYAMLInput = {
	parameter_type?: 'azure_vault_credential';
	key: string;
	description?: string | null;
	vault_name: string;
	username_key: string;
	password_key: string;
	totp_secret_key?: string | null;
};

export type SkyvernBitwardenCreditCardDataParameterYAMLInput = {
	parameter_type?: 'bitwarden_credit_card_data';
	key: string;
	description?: string | null;
	bitwarden_client_id_aws_secret_key?: string;
	bitwarden_client_secret_aws_secret_key?: string;
	bitwarden_master_password_aws_secret_key?: string;
	bitwarden_collection_id: string;
	bitwarden_item_id: string;
};

export type SkyvernBitwardenLoginCredentialParameterYAMLInput = {
	parameter_type?: 'bitwarden_login_credential';
	key: string;
	description?: string | null;
	bitwarden_client_id_aws_secret_key?: string;
	bitwarden_client_secret_aws_secret_key?: string;
	bitwarden_master_password_aws_secret_key?: string;
	url_parameter_key?: string | null;
	bitwarden_collection_id?: string | null;
	bitwarden_item_id?: string | null;
	totp_identifier?: string | null;
};

export type SkyvernBitwardenSensitiveInformationParameterYAMLInput = {
	parameter_type?: 'bitwarden_sensitive_information';
	key: string;
	description?: string | null;
	bitwarden_client_id_aws_secret_key?: string;
	bitwarden_client_secret_aws_secret_key?: string;
	bitwarden_master_password_aws_secret_key?: string;
	bitwarden_collection_id: string;
	bitwarden_identity_key: string;
	bitwarden_identity_fields: Array<string>;
};

/** A service a site uses to tell people from automated browsers, such as a captcha. */
export type SkyvernBotProtectionInput =
	| 'recaptcha'
	| 'hcaptcha'
	| 'cloudflare'
	| 'akamai';

export type SkyvernBranchConditionYAMLInput = {
	criteria?: SkyvernBranchCriteriaYAMLInput | null;
	next_block_label?: string | null;
	description?: string | null;
	is_default?: boolean;
};

export type SkyvernBranchCriteriaYAMLInput = {
	criteria_type?: 'jinja2_template' | 'prompt';
	expression: string;
	description?: string | null;
};

export type SkyvernBrowserSettingsInput = {
	/** IANA timezone the browser reports to pages, for example `America/New_York`. Applied when a browser is created and takes precedence over any timezone implied by the proxy location. Offsets such as `+03:00` are rejected. Omit or set to null to keep the default behavior. */
	timezone_id?: string | null;
};

export type SkyvernCodeBlockStepYAMLInput = {
	description?: string | null;
	action_type?: string;
	line_start?: number | null;
	line_end?: number | null;
};

export type SkyvernCodeBlockYAMLInput = {
	block_type?: 'code';
	/** Author-facing identifier; must be unique per workflow. */
	label: string;
	/** Optional pointer to the label of the next block. When omitted, it will default to sequential order. See [[s-4bnl]]. */
	next_block_label?: string | null;
	continue_on_failure?: boolean;
	model?: Record<string, SkyvernJsonValue> | null;
	ignore_workflow_system_prompt?: boolean;
	next_loop_on_failure?: boolean;
	code: string;
	error_code_mapping?: Record<string, string> | null;
	parameter_keys?: Array<string> | null;
	/** Plain-language goal of this code block, shown as the block's Goal in the editor */
	prompt?: string | null;
	/** Plain-language step outline mapped to code line ranges; always rebuilt from the code on save, so any value sent is ignored */
	steps?: Array<SkyvernCodeBlockStepYAMLInput> | null;
	/** JSON schema of the object this block's return produces; keys match the return keys; null when the block returns nothing */
	data_schema?:
		| (Record<string, SkyvernJsonValue> | Array<SkyvernJsonValue> | string)
		| null;
	/** True when a person wrote this block's Goal, so Ember regenerations keep their text. Set by the editor or the workflow API; a value Ember submits is ignored in favour of the stored one */
	user_owned_goal?: boolean | null;
	/** True when a person edited the Goal and the code has not been rebuilt from it yet. Set by the editor or the workflow API; a value Ember submits is ignored in favour of the stored one */
	goal_needs_regeneration?: boolean | null;
	/** True when a person edited this block's code in the editor's code field since the Goal was last confirmed, so the Goal may no longer describe the code. Set by the editor; a value Ember submits is ignored in favour of the stored one */
	code_edited_by_hand?: boolean | null;
};

export type SkyvernComputerUseBlockYAMLInput = {
	block_type?: 'computer_use';
	/** Author-facing identifier; must be unique per workflow. */
	label: string;
	/** Optional pointer to the label of the next block. When omitted, it will default to sequential order. See [[s-4bnl]]. */
	next_block_label?: string | null;
	continue_on_failure?: boolean;
	model?: Record<string, SkyvernJsonValue> | null;
	ignore_workflow_system_prompt?: boolean;
	next_loop_on_failure?: boolean;
	navigation_goal: string;
	engine?: SkyvernRunEngineInput;
	max_retries?: number;
	/** Action-step budget for one run, not an exact stop. On the skyvern-3.0 (Task V3) engine, except on action and validation blocks, the effective budget is never below 24: a positive value under 24 runs as 24, and a run still making progress can be granted steps past the budget. */
	max_steps_per_run?: number | null;
	parameter_keys?: Array<string> | null;
	complete_criterion?: string | null;
	terminate_criterion?: string | null;
};

export type SkyvernConditionalBlockYAMLInput = {
	block_type?: 'conditional';
	/** Author-facing identifier; must be unique per workflow. */
	label: string;
	/** Optional pointer to the label of the next block. When omitted, it will default to sequential order. See [[s-4bnl]]. */
	next_block_label?: string | null;
	continue_on_failure?: boolean;
	model?: Record<string, SkyvernJsonValue> | null;
	ignore_workflow_system_prompt?: boolean;
	next_loop_on_failure?: boolean;
	branch_conditions?: Array<SkyvernBranchConditionYAMLInput>;
};

export type SkyvernContextParameterYAMLInput = {
	parameter_type?: 'context';
	key: string;
	description?: string | null;
	source_parameter_key: string;
};

export type SkyvernCredentialParameterYAMLInput = {
	parameter_type?: 'credential';
	key: string;
	description?: string | null;
	credential_id: string;
	credential_ids?: Array<string> | null;
	selection_strategy?: string | null;
	fallback_credential_ids?: Array<string> | null;
	fallback_trigger?: string | null;
};

export type SkyvernCredentialVaultTypeInput =
	| 'skyvern'
	| 'bitwarden'
	| 'azure_vault'
	| 'gcp'
	| 'aws_secrets_manager'
	| 'custom'
	| 'onepassword'
	| 'bitwarden_connected';

/** Optional billing address fields associated with a credit card credential. */
export type SkyvernCreditCardBillingAddressInput = {
	/** Billing address line 1 */
	line1?: string | null;
	/** Billing address line 2 */
	line2?: string | null;
	/** Billing city */
	city?: string | null;
	/** Billing state or region */
	state?: string | null;
	/** Billing state or region code */
	state_code?: string | null;
	/** Billing postal code */
	postal_code?: string | null;
	/** Billing country */
	country?: string | null;
	/** ISO 3166-1 alpha-2 billing country code */
	country_code?: string | null;
};

export type SkyvernDataExportBlockYAMLInput = {
	block_type?: 'data_export';
	/** Author-facing identifier; must be unique per workflow. */
	label: string;
	/** Optional pointer to the label of the next block. When omitted, it will default to sequential order. See [[s-4bnl]]. */
	next_block_label?: string | null;
	continue_on_failure?: boolean;
	model?: Record<string, SkyvernJsonValue> | null;
	ignore_workflow_system_prompt?: boolean;
	next_loop_on_failure?: boolean;
	data: string;
	data_schema: Record<string, SkyvernJsonValue>;
	file_name?: string | null;
	parameter_keys?: Array<string> | null;
};

export type SkyvernDownloadToS3BlockYAMLInput = {
	block_type?: 'download_to_s3';
	/** Author-facing identifier; must be unique per workflow. */
	label: string;
	/** Optional pointer to the label of the next block. When omitted, it will default to sequential order. See [[s-4bnl]]. */
	next_block_label?: string | null;
	continue_on_failure?: boolean;
	model?: Record<string, SkyvernJsonValue> | null;
	ignore_workflow_system_prompt?: boolean;
	next_loop_on_failure?: boolean;
	url: string;
};

export type SkyvernEmailBodyFormatInput = 'text' | 'html';

export type SkyvernEmailInboxBlockYAMLInput = {
	block_type?: 'email_inbox';
	/** Author-facing identifier; must be unique per workflow. */
	label: string;
	/** Optional pointer to the label of the next block. When omitted, it will default to sequential order. See [[s-4bnl]]. */
	next_block_label?: string | null;
	continue_on_failure?: boolean;
	model?: Record<string, SkyvernJsonValue> | null;
	ignore_workflow_system_prompt?: boolean;
	next_loop_on_failure?: boolean;
	email_client: 'gmail' | 'outlook';
	credential_source?: 'native' | 'nango';
	connection_id?: string | null;
	credential_id?: string | null;
	/** Read one email by ID. With a Gmail trigger, `{{ email.id }}` is the email that started the run. */
	message_id?: string | null;
	/** Change only the email that started this run. Use on organize steps when the workflow's Gmail trigger uses the same account, and leave sender, subject and newer_than_days empty. */
	trigger_email?: boolean;
	folder?: string | null;
	prompt?: string | null;
	sender?: string | null;
	subject?: string | null;
	newer_than_days?: number | null;
	max_results?: number;
	include_body?: boolean;
	/** Download non-inline attachments from matched emails for downstream blocks. */
	download_attachments?: boolean;
	/** Change every matched email: add a label, archive, move to a label, or mark read. Needs a Gmail account with permission to organize email. */
	organize_action?: SkyvernEmailOrganizeActionInput | null;
	/** Existing Gmail label name for organize_action label or move. Must be literal text. */
	organize_label?: string | null;
	parameter_keys?: Array<string> | null;
};

/** One change an Email Inbox block applies to every email it matched. */
export type SkyvernEmailOrganizeActionInput =
	| 'label'
	| 'archive'
	| 'move'
	| 'mark_read';

export type SkyvernEmailTransportInput = 'smtp' | 'gmail' | 'outlook';

export type SkyvernExtensionsInput = 'ad-blocker' | 'captcha-solver';

export type SkyvernExtractionBlockYAMLInput = {
	block_type?: 'extraction';
	/** Author-facing identifier; must be unique per workflow. */
	label: string;
	/** Optional pointer to the label of the next block. When omitted, it will default to sequential order. See [[s-4bnl]]. */
	next_block_label?: string | null;
	continue_on_failure?: boolean;
	model?: Record<string, SkyvernJsonValue> | null;
	ignore_workflow_system_prompt?: boolean;
	next_loop_on_failure?: boolean;
	data_extraction_goal: string;
	url?: string | null;
	title?: string;
	engine?: SkyvernRunEngineInput | null;
	/** Set to true only when skyvern-1.0 was explicitly chosen for this block; leave it unset otherwise. */
	engine_pinned?: boolean;
	data_schema?:
		| (Record<string, SkyvernJsonValue> | Array<SkyvernJsonValue> | string)
		| null;
	max_retries?: number;
	/** Action-step budget for one run, not an exact stop. On the skyvern-3.0 (Task V3) engine, except on action and validation blocks, the effective budget is never below 24: a positive value under 24 runs as 24, and a run still making progress can be granted steps past the budget. */
	max_steps_per_run?: number | null;
	parameter_keys?: Array<string> | null;
	disable_cache?: boolean;
	export_enabled?: boolean;
	export_data_schema?: Record<string, SkyvernJsonValue> | null;
	export_file_name?: string | null;
	export_records?: string | null;
};

export type SkyvernFileDownloadBlockYAMLInput = {
	block_type?: 'file_download';
	/** Author-facing identifier; must be unique per workflow. */
	label: string;
	/** Optional pointer to the label of the next block. When omitted, it will default to sequential order. See [[s-4bnl]]. */
	next_block_label?: string | null;
	continue_on_failure?: boolean;
	model?: Record<string, SkyvernJsonValue> | null;
	ignore_workflow_system_prompt?: boolean;
	next_loop_on_failure?: boolean;
	download_target?: SkyvernFileDownloadTargetInput;
	s3_bucket?: string | null;
	aws_access_key_id?: string | null;
	aws_secret_access_key?: string | null;
	region_name?: string | null;
	endpoint_url?: string | null;
	azure_storage_account_name?: string | null;
	azure_storage_account_key?: string | null;
	azure_blob_container_name?: string | null;
	google_credential_id?: string | null;
	google_drive_folder_id?: string | null;
	sftp_host?: string | null;
	sftp_port?: number | null;
	sftp_username?: string | null;
	sftp_password?: string | null;
	sftp_private_key?: string | null;
	sftp_private_key_passphrase?: string | null;
	sftp_remote_path?: string | null;
	sftp_host_key?: string | null;
	sftp_source_path?: string | null;
	path?: string | null;
	prompt?: string | null;
	continue_on_empty?: boolean;
	navigation_goal: string;
	url?: string | null;
	title?: string;
	engine?: SkyvernRunEngineInput | null;
	/** Set to true only when skyvern-1.0 was explicitly chosen for this block; leave it unset otherwise. */
	engine_pinned?: boolean;
	error_code_mapping?: Record<string, string> | null;
	max_retries?: number;
	/** Action-step budget for one run, not an exact stop. On the skyvern-3.0 (Task V3) engine, except on action and validation blocks, the effective budget is never below 24: a positive value under 24 runs as 24, and a run still making progress can be granted steps past the budget. */
	max_steps_per_run?: number | null;
	parameter_keys?: Array<string> | null;
	download_suffix?: string | null;
	totp_verification_url?: string | null;
	totp_identifier?: string | null;
	disable_cache?: boolean;
	download_timeout?: number | null;
};

export type SkyvernFileDownloadTargetInput =
	| 'website'
	| 's3'
	| 'azure'
	| 'google_drive'
	| 'sftp';

export type SkyvernFileParserBlockYAMLInput = {
	block_type?: 'file_url_parser';
	/** Author-facing identifier; must be unique per workflow. */
	label: string;
	/** Optional pointer to the label of the next block. When omitted, it will default to sequential order. See [[s-4bnl]]. */
	next_block_label?: string | null;
	continue_on_failure?: boolean;
	model?: Record<string, SkyvernJsonValue> | null;
	ignore_workflow_system_prompt?: boolean;
	next_loop_on_failure?: boolean;
	file_url: string;
	file_type?: SkyvernFileTypeInput;
	/** With json_schema, a separate model reads the parsed content (cut at 256,000 tokens) and the block's output is that model's answer, checked against the schema, instead of the content. A ZIP archive ignores json_schema and returns its file list. */
	json_schema?: Record<string, SkyvernJsonValue> | null;
	worksheet?: string | null;
	/** PDF only: ignore the PDF's embedded text layer and read the pages with vision OCR instead. Use it when a PDF's text layer is unreadable in a way Skyvern does not detect on its own. OCR reads at most the first 50 pages, so a longer PDF loses the rest; leave this off unless the text layer is unusable. */
	force_ocr?: boolean;
};

export type SkyvernFileStorageTypeInput =
	| 's3'
	| 'azure'
	| 'google_drive'
	| 'sftp';

export type SkyvernFileTypeInput =
	| 'auto_detect'
	| 'csv'
	| 'excel'
	| 'pdf'
	| 'image'
	| 'docx'
	| 'zip';

export type SkyvernFileUploadBlockYAMLInput = {
	block_type?: 'file_upload';
	/** Author-facing identifier; must be unique per workflow. */
	label: string;
	/** Optional pointer to the label of the next block. When omitted, it will default to sequential order. See [[s-4bnl]]. */
	next_block_label?: string | null;
	continue_on_failure?: boolean;
	model?: Record<string, SkyvernJsonValue> | null;
	ignore_workflow_system_prompt?: boolean;
	next_loop_on_failure?: boolean;
	storage_type?: SkyvernFileStorageTypeInput;
	s3_bucket?: string | null;
	aws_access_key_id?: string | null;
	aws_secret_access_key?: string | null;
	region_name?: string | null;
	endpoint_url?: string | null;
	azure_storage_account_name?: string | null;
	azure_storage_account_key?: string | null;
	azure_blob_container_name?: string | null;
	azure_folder_path?: string | null;
	google_credential_id?: string | null;
	google_drive_folder_id?: string | null;
	google_drive_save_as_sheet?: boolean;
	sftp_host?: string | null;
	sftp_port?: number | null;
	sftp_username?: string | null;
	sftp_password?: string | null;
	sftp_private_key?: string | null;
	sftp_private_key_passphrase?: string | null;
	sftp_remote_path?: string | null;
	sftp_host_key?: string | null;
	/** Optional natural-language control over which downloaded files are uploaded; empty means upload all. */
	prompt?: string | null;
	path?: string | null;
};

export type SkyvernForLoopBlockYAMLInput = {
	block_type?: 'for_loop';
	/** Author-facing identifier; must be unique per workflow. */
	label: string;
	/** Optional pointer to the label of the next block. When omitted, it will default to sequential order. See [[s-4bnl]]. */
	next_block_label?: string | null;
	continue_on_failure?: boolean;
	model?: Record<string, SkyvernJsonValue> | null;
	ignore_workflow_system_prompt?: boolean;
	next_loop_on_failure?: boolean;
	loop_blocks: Array<
		| SkyvernTaskBlockYAMLInput
		| SkyvernForLoopBlockYAMLInput
		| SkyvernWhileLoopBlockYAMLInput
		| SkyvernCodeBlockYAMLInput
		| SkyvernTextPromptBlockYAMLInput
		| SkyvernDownloadToS3BlockYAMLInput
		| SkyvernUploadToS3BlockYAMLInput
		| SkyvernFileUploadBlockYAMLInput
		| SkyvernSendEmailBlockYAMLInput
		| SkyvernFileParserBlockYAMLInput
		| SkyvernValidationBlockYAMLInput
		| SkyvernActionBlockYAMLInput
		| SkyvernNavigationBlockYAMLInput
		| SkyvernExtractionBlockYAMLInput
		| SkyvernLoginBlockYAMLInput
		| SkyvernWaitBlockYAMLInput
		| SkyvernHumanInteractionBlockYAMLInput
		| SkyvernFileDownloadBlockYAMLInput
		| SkyvernDataExportBlockYAMLInput
		| SkyvernTerminateBlockYAMLInput
		| SkyvernAgentStepBlockYAMLInput
		| SkyvernUrlBlockYAMLInput
		| SkyvernPDFParserBlockYAMLInput
		| SkyvernTaskV2BlockYAMLInput
		| SkyvernHttpRequestBlockYAMLInput
		| SkyvernWebSearchBlockYAMLInput
		| SkyvernConditionalBlockYAMLInput
		| SkyvernPrintPageBlockYAMLInput
		| SkyvernPdfFillBlockYAMLInput
		| SkyvernSplitPdfBlockYAMLInput
		| SkyvernWorkflowTriggerBlockYAMLInput
		| SkyvernGoogleSheetsReadBlockYAMLInput
		| SkyvernEmailInboxBlockYAMLInput
		| SkyvernGoogleSheetsWriteBlockYAMLInput
		| SkyvernPowerBIQueryBlockYAMLInput
		| SkyvernIntegrationActionBlockYAMLInput
		| SkyvernComputerUseBlockYAMLInput
	>;
	loop_over_parameter_key?: string;
	loop_variable_reference?: string | null;
	complete_if_empty?: boolean;
	data_schema?: (Record<string, SkyvernJsonValue> | string) | null;
};

/** Granular proxy geo-targeting request with country, optional subdivision, and optional city. */
export type SkyvernGeoTargetInput = {
	/** ISO 3166-1 alpha-2 country code (e.g., 'US', 'GB', 'DE') */
	country: string;
	/** ISO 3166-2 subdivision code without country prefix (e.g., 'CA' for California, 'NY' for New York) */
	subdivision?: string | null;
	/** City name in English from GeoNames (e.g., 'New York', 'Los Angeles', 'London') */
	city?: string | null;
	/** Whether this geo target is marked as an ISP proxy location. */
	isISP?: boolean;
};

export type SkyvernGoogleSheetsReadBlockYAMLInput = {
	block_type?: 'google_sheets_read';
	/** Author-facing identifier; must be unique per workflow. */
	label: string;
	/** Optional pointer to the label of the next block. When omitted, it will default to sequential order. See [[s-4bnl]]. */
	next_block_label?: string | null;
	continue_on_failure?: boolean;
	model?: Record<string, SkyvernJsonValue> | null;
	ignore_workflow_system_prompt?: boolean;
	next_loop_on_failure?: boolean;
	spreadsheet_url: string;
	sheet_name?: string | null;
	range?: string | null;
	credential_id?: string | null;
	has_header_row?: boolean;
	parameter_keys?: Array<string> | null;
};

export type SkyvernGoogleSheetsWriteBlockYAMLInput = {
	block_type?: 'google_sheets_write';
	/** Author-facing identifier; must be unique per workflow. */
	label: string;
	/** Optional pointer to the label of the next block. When omitted, it will default to sequential order. See [[s-4bnl]]. */
	next_block_label?: string | null;
	continue_on_failure?: boolean;
	model?: Record<string, SkyvernJsonValue> | null;
	ignore_workflow_system_prompt?: boolean;
	next_loop_on_failure?: boolean;
	spreadsheet_url: string;
	sheet_name?: string | null;
	range?: string | null;
	credential_id?: string | null;
	write_mode?: 'append' | 'update';
	/** JSON text of the rows to write: an array of rows, each an array of cell values, e.g. [["30 %"]] for one cell. A text cell must be a quoted JSON string; a bare value such as 30 % is rejected. Rows may instead all be JSON objects; column_mapping is then required and maps their keys to sheet column… */
	values?: string;
	column_mapping?: Record<string, string> | null;
	/** Add the tab named by sheet_name to the spreadsheet when it has no tab with that name. The spreadsheet itself must already exist. */
	create_sheet_if_missing?: boolean;
	parameter_keys?: Array<string> | null;
};

export type SkyvernHttpRequestBlockYAMLInput = {
	block_type?: 'http_request';
	/** Author-facing identifier; must be unique per workflow. */
	label: string;
	/** Optional pointer to the label of the next block. When omitted, it will default to sequential order. See [[s-4bnl]]. */
	next_block_label?: string | null;
	continue_on_failure?: boolean;
	model?: Record<string, SkyvernJsonValue> | null;
	ignore_workflow_system_prompt?: boolean;
	next_loop_on_failure?: boolean;
	method?: string;
	url?: string | null;
	headers?: Record<string, string> | null;
	body?: Record<string, SkyvernJsonValue> | null;
	files?: Record<string, string> | null;
	timeout?: number;
	follow_redirects?: boolean;
	download_filename?: string | null;
	save_response_as_file?: boolean;
	secret_response_paths?: Array<string> | null;
	/** How many times to send the request again before the block fails. Failures to connect and 429 answers retry for every method. Timeouts and 5xx answers retry only for GET, HEAD, OPTIONS, PUT and DELETE, unless retry_non_idempotent is on. Other 4xx answers never retry. */
	max_retries?: number;
	/** Seconds to wait between tries. A 429 or 503 answer's Retry-After header can lengthen the wait. If it asks for more than 300 seconds, the block fails instead of retrying early. */
	retry_delay_seconds?: number;
	/** Also retry POST and PATCH requests after a timeout or 5xx answer. The server may already have acted on the first request, so turn this on only when sending it twice is safe. */
	retry_non_idempotent?: boolean;
	parameter_keys?: Array<string> | null;
};

export type SkyvernHumanInteractionBlockYAMLInput = {
	block_type?: 'human_interaction';
	/** Author-facing identifier; must be unique per workflow. */
	label: string;
	/** Optional pointer to the label of the next block. When omitted, it will default to sequential order. See [[s-4bnl]]. */
	next_block_label?: string | null;
	continue_on_failure?: boolean;
	model?: Record<string, SkyvernJsonValue> | null;
	ignore_workflow_system_prompt?: boolean;
	next_loop_on_failure?: boolean;
	instructions?: string;
	positive_descriptor?: string;
	negative_descriptor?: string;
	timeout_seconds?: number;
	sender?: string;
	recipients: Array<string>;
	subject?: string;
	body?: string;
	body_format?: SkyvernEmailBodyFormatInput;
};

export type SkyvernIntegrationActionBlockYAMLInput = {
	block_type?: 'integration_action';
	/** Author-facing identifier; must be unique per workflow. */
	label: string;
	/** Optional pointer to the label of the next block. When omitted, it will default to sequential order. See [[s-4bnl]]. */
	next_block_label?: string | null;
	continue_on_failure?: boolean;
	model?: Record<string, SkyvernJsonValue> | null;
	ignore_workflow_system_prompt?: boolean;
	next_loop_on_failure?: boolean;
	/** Integration catalog entry id, e.g. 'google_sheets'. */
	integration_id: string;
	/** Action id within that entry, e.g. 'read_rows'. */
	action_id: string;
	/** ID of the connected account the action runs as. */
	connection_id?: string | null;
	/** Values for the action's inputs, keyed by the catalog action's input names. */
	inputs?: Record<string, SkyvernJsonValue>;
	parameter_keys?: Array<string> | null;
};

export type SkyvernLoginBlockYAMLInput = {
	block_type?: 'login';
	/** Author-facing identifier; must be unique per workflow. */
	label: string;
	/** Optional pointer to the label of the next block. When omitted, it will default to sequential order. See [[s-4bnl]]. */
	next_block_label?: string | null;
	continue_on_failure?: boolean;
	model?: Record<string, SkyvernJsonValue> | null;
	ignore_workflow_system_prompt?: boolean;
	next_loop_on_failure?: boolean;
	url?: string | null;
	title?: string;
	engine?: SkyvernRunEngineInput | null;
	/** Set to true only when skyvern-1.0 was explicitly chosen for this block; leave it unset otherwise. */
	engine_pinned?: boolean;
	navigation_goal?: string | null;
	error_code_mapping?: Record<string, string> | null;
	max_retries?: number;
	/** Action-step budget for one run, not an exact stop. On the skyvern-3.0 (Task V3) engine, except on action and validation blocks, the effective budget is never below 24: a positive value under 24 runs as 24, and a run still making progress can be granted steps past the budget. */
	max_steps_per_run?: number | null;
	parameter_keys?: Array<string> | null;
	totp_verification_url?: string | null;
	totp_identifier?: string | null;
	disable_cache?: boolean;
	complete_criterion?: string | null;
	terminate_criterion?: string | null;
	complete_verification?: boolean;
	include_action_history_in_verification?: boolean;
	skip_saved_profile?: boolean;
};

export type SkyvernNavigationBlockYAMLInput = {
	block_type?: 'navigation';
	/** Author-facing identifier; must be unique per workflow. */
	label: string;
	/** Optional pointer to the label of the next block. When omitted, it will default to sequential order. See [[s-4bnl]]. */
	next_block_label?: string | null;
	continue_on_failure?: boolean;
	model?: Record<string, SkyvernJsonValue> | null;
	ignore_workflow_system_prompt?: boolean;
	next_loop_on_failure?: boolean;
	navigation_goal: string;
	url?: string | null;
	title?: string;
	engine?: SkyvernRunEngineInput | null;
	/** Set to true only when skyvern-1.0 was explicitly chosen for this block; leave it unset otherwise. */
	engine_pinned?: boolean;
	error_code_mapping?: Record<string, string> | null;
	max_retries?: number;
	/** Action-step budget for one run, not an exact stop. On the skyvern-3.0 (Task V3) engine, except on action and validation blocks, the effective budget is never below 24: a positive value under 24 runs as 24, and a run still making progress can be granted steps past the budget. */
	max_steps_per_run?: number | null;
	parameter_keys?: Array<string> | null;
	complete_on_download?: boolean;
	download_suffix?: string | null;
	totp_verification_url?: string | null;
	totp_identifier?: string | null;
	disable_cache?: boolean;
	complete_criterion?: string | null;
	complete_criterion_is_untrusted?: boolean;
	terminate_criterion?: string | null;
	complete_verification?: boolean;
	include_action_history_in_verification?: boolean;
};

/** Credit card credential model that requires non-empty values. */
export type SkyvernNonEmptyCreditCardCredentialInput = {
	/** The full credit card number (must not be empty) */
	card_number: string;
	/** The card's CVV (must not be empty) */
	card_cvv: string;
	/** The card's expiration month (must not be empty) */
	card_exp_month: string;
	/** The card's expiration year (must not be empty) */
	card_exp_year: string;
	/** The card's brand (must not be empty) */
	card_brand: string;
	/** The name of the card holder (must not be empty) */
	card_holder_name: string;
	/** Optional billing address associated with the card */
	billing_address?: SkyvernCreditCardBillingAddressInput | null;
	/** Optional billing email address */
	billing_email?: string | null;
	/** Optional billing phone number */
	billing_phone?: string | null;
	/** Optional additional credit card metadata fields */
	metadata?: Record<string, string> | null;
};

/** Password credential model for API writes: non-empty username, optionally empty password. */
export type SkyvernNonEmptyPasswordCredentialInput = {
	/** The password value; may be empty or omitted for logins that have no password */
	password?: string;
	/** The username associated with the credential (must not be empty) */
	username: string;
	/** Optional TOTP (Time-based One-Time Password) string used to generate 2FA codes */
	totp?: string | null;
	/** Type of 2FA method used for this credential */
	totp_type?: SkyvernTotpTypeInput;
	/** Identifier (email or phone number) used to fetch TOTP codes */
	totp_identifier?: string | null;
	/** Optional additional password credential metadata fields */
	metadata?: Record<string, string> | null;
};

export type SkyvernOTPTypeInput = 'totp' | 'magic_link';

export type SkyvernOnePasswordCredentialParameterYAMLInput = {
	parameter_type?: 'onepassword';
	key: string;
	description?: string | null;
	vault_id: string;
	item_id: string;
	totp_field_name?: string | null;
	totp_identifier?: string | null;
};

export type SkyvernOutputParameterYAMLInput = {
	parameter_type?: 'output';
	key: string;
	description?: string | null;
};

export type SkyvernPDFFormatInput = 'A4' | 'Letter' | 'Legal' | 'Tabloid';

export type SkyvernPDFParserBlockYAMLInput = {
	block_type?: 'pdf_parser';
	/** Author-facing identifier; must be unique per workflow. */
	label: string;
	/** Optional pointer to the label of the next block. When omitted, it will default to sequential order. See [[s-4bnl]]. */
	next_block_label?: string | null;
	continue_on_failure?: boolean;
	model?: Record<string, SkyvernJsonValue> | null;
	ignore_workflow_system_prompt?: boolean;
	next_loop_on_failure?: boolean;
	file_url: string;
	json_schema?: Record<string, SkyvernJsonValue> | null;
};

export type SkyvernPdfFillBlockYAMLInput = {
	block_type?: 'pdf_fill';
	/** Author-facing identifier; must be unique per workflow. */
	label: string;
	/** Optional pointer to the label of the next block. When omitted, it will default to sequential order. See [[s-4bnl]]. */
	next_block_label?: string | null;
	continue_on_failure?: boolean;
	model?: Record<string, SkyvernJsonValue> | null;
	ignore_workflow_system_prompt?: boolean;
	next_loop_on_failure?: boolean;
	file_url: string;
	prompt: string;
	payload?:
		| (Record<string, SkyvernJsonValue> | Array<SkyvernJsonValue> | string)
		| null;
	llm_key?: string | null;
	parameter_keys?: Array<string> | null;
};

export type SkyvernPersistentBrowserTypeInput =
	| 'msedge'
	| 'chrome'
	| 'stealth-chromium';

/** Documented ahead of release; saves are unavailable until the Power BI catalog status is live. */
export type SkyvernPowerBIQueryBlockYAMLInput = {
	block_type?: 'powerbi_query';
	/** Author-facing identifier; must be unique per workflow. */
	label: string;
	/** Optional pointer to the label of the next block. When omitted, it will default to sequential order. See [[s-4bnl]]. */
	next_block_label?: string | null;
	continue_on_failure?: boolean;
	model?: Record<string, SkyvernJsonValue> | null;
	ignore_workflow_system_prompt?: boolean;
	next_loop_on_failure?: boolean;
	/** Power BI connection ID for this user. */
	connection_id: string;
	credential_source?: 'nango' | 'native';
	dataset_id: string;
	/** A single read-only DAX query. */
	query: string;
	max_rows?: number;
	parameter_keys?: Array<string> | null;
};

export type SkyvernPrintPageBlockYAMLInput = {
	block_type?: 'print_page';
	/** Author-facing identifier; must be unique per workflow. */
	label: string;
	/** Optional pointer to the label of the next block. When omitted, it will default to sequential order. See [[s-4bnl]]. */
	next_block_label?: string | null;
	continue_on_failure?: boolean;
	model?: Record<string, SkyvernJsonValue> | null;
	ignore_workflow_system_prompt?: boolean;
	next_loop_on_failure?: boolean;
	include_timestamp?: boolean;
	custom_filename?: string | null;
	format?: SkyvernPDFFormatInput;
	landscape?: boolean;
	print_background?: boolean;
	parameter_keys?: Array<string> | null;
};

export type SkyvernProxyLocationInput =
	| 'RESIDENTIAL'
	| 'US-CA'
	| 'US-NY'
	| 'US-TX'
	| 'US-FL'
	| 'US-WA'
	| 'RESIDENTIAL_ES'
	| 'RESIDENTIAL_IE'
	| 'RESIDENTIAL_GB'
	| 'RESIDENTIAL_IN'
	| 'RESIDENTIAL_JP'
	| 'RESIDENTIAL_FR'
	| 'RESIDENTIAL_DE'
	| 'RESIDENTIAL_NZ'
	| 'RESIDENTIAL_ZA'
	| 'RESIDENTIAL_AR'
	| 'RESIDENTIAL_AU'
	| 'RESIDENTIAL_BR'
	| 'RESIDENTIAL_TR'
	| 'RESIDENTIAL_CA'
	| 'RESIDENTIAL_MX'
	| 'RESIDENTIAL_IT'
	| 'RESIDENTIAL_NL'
	| 'RESIDENTIAL_PH'
	| 'RESIDENTIAL_KR'
	| 'RESIDENTIAL_SA'
	| 'RESIDENTIAL_ISP'
	| 'NONE';

export type SkyvernRetryRunWebhookRequestInput = {
	/** Optional webhook URL to send the payload to instead of the stored configuration */
	webhook_url?: string | null;
};

export type SkyvernRunEngineInput =
	| 'skyvern-1.0'
	| 'skyvern-2.0'
	| 'skyvern-3.0'
	| 'openai-cua'
	| 'anthropic-cua'
	| 'ui-tars';

export type SkyvernRunStatusInput =
	| 'created'
	| 'queued'
	| 'running'
	| 'paused'
	| 'timed_out'
	| 'failed'
	| 'terminated'
	| 'completed'
	| 'canceled';

export type SkyvernRunTypeInput =
	| 'task_v1'
	| 'task_v2'
	| 'task_v3'
	| 'workflow_run'
	| 'openai_cua'
	| 'anthropic_cua'
	| 'ui_tars';

/** Generic secret credential. */
export type SkyvernSecretCredentialInput = {
	/** The secret value */
	secret_value: string;
	/** Optional label describing the secret */
	secret_label?: string | null;
};

export type SkyvernSendEmailBlockYAMLInput = {
	block_type?: 'send_email';
	/** Author-facing identifier; must be unique per workflow. */
	label: string;
	/** Optional pointer to the label of the next block. When omitted, it will default to sequential order. See [[s-4bnl]]. */
	next_block_label?: string | null;
	continue_on_failure?: boolean;
	model?: Record<string, SkyvernJsonValue> | null;
	ignore_workflow_system_prompt?: boolean;
	next_loop_on_failure?: boolean;
	smtp_host_secret_parameter_key?: string | null;
	smtp_port_secret_parameter_key?: string | null;
	smtp_username_secret_parameter_key?: string | null;
	smtp_password_secret_parameter_key?: string | null;
	custom_smtp_host?: string | null;
	custom_smtp_port?: number | null;
	custom_smtp_username?: string | null;
	custom_smtp_password?: string | null;
	/** From address. Required for SMTP. */
	sender?: string;
	recipients: Array<string>;
	subject: string;
	body: string;
	body_format?: SkyvernEmailBodyFormatInput;
	file_attachments?: Array<string> | null;
	/** How the email is sent. Omit for SMTP. Connected email transports use credential_id and do not use sender or SMTP settings. */
	transport?: SkyvernEmailTransportInput | null;
	/** ID of a connected account with send permission. */
	credential_id?: string | null;
	/** 'nango' sends from the connected account named by connection_id instead of credential_id. */
	credential_source?: 'native' | 'nango';
	connection_id?: string | null;
	/** Gmail message ID to reply to in its original thread; requires send and read permissions. */
	reply_to_message_id?: string | null;
	/** Cc recipients. Only with transport 'gmail'. */
	cc?: Array<string>;
	/** Bcc recipients. Only with transport 'gmail'. */
	bcc?: Array<string>;
};

export type SkyvernSplitPdfBlockYAMLInput = {
	block_type?: 'split_pdf';
	/** Author-facing identifier; must be unique per workflow. */
	label: string;
	/** Optional pointer to the label of the next block. When omitted, it will default to sequential order. See [[s-4bnl]]. */
	next_block_label?: string | null;
	continue_on_failure?: boolean;
	model?: Record<string, SkyvernJsonValue> | null;
	ignore_workflow_system_prompt?: boolean;
	next_loop_on_failure?: boolean;
	file_url: string;
	prompt: string;
	llm_key?: string | null;
	parameter_keys?: Array<string> | null;
};

export type SkyvernTaskBlockYAMLInput = {
	block_type?: 'task';
	/** Author-facing identifier; must be unique per workflow. */
	label: string;
	/** Optional pointer to the label of the next block. When omitted, it will default to sequential order. See [[s-4bnl]]. */
	next_block_label?: string | null;
	continue_on_failure?: boolean;
	model?: Record<string, SkyvernJsonValue> | null;
	ignore_workflow_system_prompt?: boolean;
	next_loop_on_failure?: boolean;
	url?: string | null;
	title?: string;
	engine?: SkyvernRunEngineInput | null;
	/** Set to true only when skyvern-1.0 was explicitly chosen for this block; leave it unset otherwise. */
	engine_pinned?: boolean;
	navigation_goal?: string | null;
	data_extraction_goal?: string | null;
	data_schema?:
		| (Record<string, SkyvernJsonValue> | Array<SkyvernJsonValue> | string)
		| null;
	error_code_mapping?: Record<string, string> | null;
	max_retries?: number;
	/** Action-step budget for one run, not an exact stop. On the skyvern-3.0 (Task V3) engine, except on action and validation blocks, the effective budget is never below 24: a positive value under 24 runs as 24, and a run still making progress can be granted steps past the budget. */
	max_steps_per_run?: number | null;
	parameter_keys?: Array<string> | null;
	complete_on_download?: boolean;
	download_suffix?: string | null;
	totp_verification_url?: string | null;
	totp_identifier?: string | null;
	disable_cache?: boolean;
	complete_criterion?: string | null;
	terminate_criterion?: string | null;
	complete_verification?: boolean;
	include_action_history_in_verification?: boolean;
};

export type SkyvernTaskV2BlockYAMLInput = {
	block_type?: 'task_v2';
	/** Author-facing identifier; must be unique per workflow. */
	label: string;
	/** Optional pointer to the label of the next block. When omitted, it will default to sequential order. See [[s-4bnl]]. */
	next_block_label?: string | null;
	continue_on_failure?: boolean;
	model?: Record<string, SkyvernJsonValue> | null;
	ignore_workflow_system_prompt?: boolean;
	next_loop_on_failure?: boolean;
	prompt: string;
	url?: string | null;
	totp_verification_url?: string | null;
	totp_identifier?: string | null;
	max_iterations?: number;
	max_steps?: number;
	disable_cache?: boolean;
};

export type SkyvernTerminateBlockYAMLInput = {
	block_type?: 'terminate';
	/** Author-facing identifier; must be unique per workflow. */
	label: string;
	/** Optional pointer to the label of the next block. When omitted, it will default to sequential order. See [[s-4bnl]]. */
	next_block_label?: string | null;
	continue_on_failure?: boolean;
	model?: Record<string, SkyvernJsonValue> | null;
	ignore_workflow_system_prompt?: boolean;
	next_loop_on_failure?: boolean;
	/** Why the run ends here; supports Jinja templating. */
	reason: string;
	/** Optional error code added to the run's error codes; supports Jinja templating. A literal code must be at most 128 characters. The rendered code must be at most 128 characters and may contain only ASCII letters, digits, underscores, periods, colons, and hyphens. */
	error_code?: string | null;
};

export type SkyvernTextPromptBlockYAMLInput = {
	block_type?: 'text_prompt';
	/** Author-facing identifier; must be unique per workflow. */
	label: string;
	/** Optional pointer to the label of the next block. When omitted, it will default to sequential order. See [[s-4bnl]]. */
	next_block_label?: string | null;
	continue_on_failure?: boolean;
	model?: Record<string, SkyvernJsonValue> | null;
	ignore_workflow_system_prompt?: boolean;
	next_loop_on_failure?: boolean;
	llm_key?: string | null;
	prompt: string;
	parameter_keys?: Array<string> | null;
	json_schema?: Record<string, SkyvernJsonValue> | null;
};

/** Type of 2FA/TOTP method used. */
export type SkyvernTotpTypeInput =
	| 'authenticator'
	| 'email'
	| 'text'
	| 'passkey'
	| 'none';

export type SkyvernTwilioCredentialInput = {
	account_sid: string;
	api_key_sid?: string | null;
	api_key_secret?: string | null;
	auth_token?: string | null;
};

export type SkyvernUploadToS3BlockYAMLInput = {
	block_type?: 'upload_to_s3';
	/** Author-facing identifier; must be unique per workflow. */
	label: string;
	/** Optional pointer to the label of the next block. When omitted, it will default to sequential order. See [[s-4bnl]]. */
	next_block_label?: string | null;
	continue_on_failure?: boolean;
	model?: Record<string, SkyvernJsonValue> | null;
	ignore_workflow_system_prompt?: boolean;
	next_loop_on_failure?: boolean;
	path?: string | null;
};

export type SkyvernUrlBlockYAMLInput = {
	block_type?: 'goto_url';
	/** Author-facing identifier; must be unique per workflow. */
	label: string;
	/** Optional pointer to the label of the next block. When omitted, it will default to sequential order. See [[s-4bnl]]. */
	next_block_label?: string | null;
	continue_on_failure?: boolean;
	model?: Record<string, SkyvernJsonValue> | null;
	ignore_workflow_system_prompt?: boolean;
	next_loop_on_failure?: boolean;
	url: string;
};

export type SkyvernValidationBlockYAMLInput = {
	block_type?: 'validation';
	/** Author-facing identifier; must be unique per workflow. */
	label: string;
	/** Optional pointer to the label of the next block. When omitted, it will default to sequential order. See [[s-4bnl]]. */
	next_block_label?: string | null;
	continue_on_failure?: boolean;
	model?: Record<string, SkyvernJsonValue> | null;
	ignore_workflow_system_prompt?: boolean;
	next_loop_on_failure?: boolean;
	engine?: SkyvernRunEngineInput | null;
	/** Set to true only when skyvern-1.0 was explicitly chosen for this block; leave it unset otherwise. */
	engine_pinned?: boolean;
	complete_criterion?: string | null;
	terminate_criterion?: string | null;
	error_code_mapping?: Record<string, string> | null;
	/** Action-step budget for one run, not an exact stop. On the skyvern-3.0 (Task V3) engine, except on action and validation blocks, the effective budget is never below 24: a positive value under 24 runs as 24, and a run still making progress can be granted steps past the budget. */
	max_steps_per_run?: number | null;
	parameter_keys?: Array<string> | null;
	disable_cache?: boolean;
	without_page_information?: boolean;
};

export type SkyvernWaitBlockYAMLInput = {
	block_type?: 'wait';
	/** Author-facing identifier; must be unique per workflow. */
	label: string;
	/** Optional pointer to the label of the next block. When omitted, it will default to sequential order. See [[s-4bnl]]. */
	next_block_label?: string | null;
	continue_on_failure?: boolean;
	model?: Record<string, SkyvernJsonValue> | null;
	ignore_workflow_system_prompt?: boolean;
	next_loop_on_failure?: boolean;
	wait_sec?: number;
};

export type SkyvernWebSearchBlockYAMLInput = {
	block_type?: 'web_search';
	/** Author-facing identifier; must be unique per workflow. */
	label: string;
	/** Optional pointer to the label of the next block. When omitted, it will default to sequential order. See [[s-4bnl]]. */
	next_block_label?: string | null;
	continue_on_failure?: boolean;
	model?: Record<string, SkyvernJsonValue> | null;
	ignore_workflow_system_prompt?: boolean;
	next_loop_on_failure?: boolean;
	query: string;
	provider?: 'auto' | 'google' | 'exa';
	num_results?: number;
	/** Deprecated. Use error_code_mapping. */
	no_results_error_code?: string | null;
	/** Deprecated. Use error_code_mapping. */
	no_match_error_code?: string | null;
	error_code_mapping?: Record<string, string> | null;
	prompt?: string | null;
	json_schema?: Record<string, SkyvernJsonValue> | null;
	parameter_keys?: Array<string> | null;
};

export type SkyvernWhileLoopBlockYAMLInput = {
	block_type?: 'while_loop';
	/** Author-facing identifier; must be unique per workflow. */
	label: string;
	/** Optional pointer to the label of the next block. When omitted, it will default to sequential order. See [[s-4bnl]]. */
	next_block_label?: string | null;
	continue_on_failure?: boolean;
	model?: Record<string, SkyvernJsonValue> | null;
	ignore_workflow_system_prompt?: boolean;
	next_loop_on_failure?: boolean;
	loop_blocks: Array<
		| SkyvernTaskBlockYAMLInput
		| SkyvernForLoopBlockYAMLInput
		| SkyvernWhileLoopBlockYAMLInput
		| SkyvernCodeBlockYAMLInput
		| SkyvernTextPromptBlockYAMLInput
		| SkyvernDownloadToS3BlockYAMLInput
		| SkyvernUploadToS3BlockYAMLInput
		| SkyvernFileUploadBlockYAMLInput
		| SkyvernSendEmailBlockYAMLInput
		| SkyvernFileParserBlockYAMLInput
		| SkyvernValidationBlockYAMLInput
		| SkyvernActionBlockYAMLInput
		| SkyvernNavigationBlockYAMLInput
		| SkyvernExtractionBlockYAMLInput
		| SkyvernLoginBlockYAMLInput
		| SkyvernWaitBlockYAMLInput
		| SkyvernHumanInteractionBlockYAMLInput
		| SkyvernFileDownloadBlockYAMLInput
		| SkyvernDataExportBlockYAMLInput
		| SkyvernTerminateBlockYAMLInput
		| SkyvernAgentStepBlockYAMLInput
		| SkyvernUrlBlockYAMLInput
		| SkyvernPDFParserBlockYAMLInput
		| SkyvernTaskV2BlockYAMLInput
		| SkyvernHttpRequestBlockYAMLInput
		| SkyvernWebSearchBlockYAMLInput
		| SkyvernConditionalBlockYAMLInput
		| SkyvernPrintPageBlockYAMLInput
		| SkyvernPdfFillBlockYAMLInput
		| SkyvernSplitPdfBlockYAMLInput
		| SkyvernWorkflowTriggerBlockYAMLInput
		| SkyvernGoogleSheetsReadBlockYAMLInput
		| SkyvernEmailInboxBlockYAMLInput
		| SkyvernGoogleSheetsWriteBlockYAMLInput
		| SkyvernPowerBIQueryBlockYAMLInput
		| SkyvernIntegrationActionBlockYAMLInput
		| SkyvernComputerUseBlockYAMLInput
	>;
	condition: SkyvernBranchCriteriaYAMLInput;
};

export type SkyvernWorkflowCreateYAMLRequestInput = {
	title: string;
	description?: string | null;
	/** On PUT updates, omission keeps the stored value, null clears it, and a supplied value replaces it. */
	proxy_location?:
		| (
				| SkyvernProxyLocationInput
				| SkyvernGeoTargetInput
				| Record<string, SkyvernJsonValue>
		  )
		| null;
	/** On PUT updates, omission keeps the stored value, null clears it, and a supplied value replaces it. URL validation errors identify the field and failure class without returning the URL or host. */
	webhook_callback_url?: string | null;
	/** On PUT updates, omission keeps the stored value, null clears it, and a supplied value replaces it. URL validation errors identify the field and failure class without returning the URL or host. */
	totp_verification_url?: string | null;
	/** On PUT updates, omission keeps the stored value, null clears it, and a supplied value replaces it. */
	totp_identifier?: string | null;
	persist_browser_session?: boolean;
	reuse_browser_session?: boolean;
	/** Mask secret values across this workflow's runs. A new workflow defaults to true; on PUT updates, omission keeps the stored value. With this off, stored text artifacts (page HTML, element trees, LLM prompts and responses, logs and network logs) are still scrubbed of known secret values of 8 or… */
	mask_secrets?: boolean | null;
	pin_saved_session_ip?: boolean;
	browser_profile_id?: string | null;
	browser_profile_key?: string | null;
	model?: Record<string, SkyvernJsonValue> | null;
	workflow_definition: SkyvernWorkflowDefinitionYAMLInput;
	is_saved_task?: boolean;
	max_screenshot_scrolls?: number | null;
	max_elapsed_time_minutes?: number | null;
	/** On PUT updates, omission keeps the stored value, null clears it, and a supplied value replaces it. An empty object ({}) clears the header map. Responses show each value as *** unless it is one bare parameter reference such as {{ token }}. On updates and runs, a *** value keeps the stored value… */
	extra_http_headers?: Record<string, string> | null;
	/** On PUT updates, omission keeps the stored value, null clears it, and a supplied value replaces it. An empty object ({}) clears the header map; each masked *** entry keeps the stored value for that key. */
	cdp_connect_headers?: Record<string, string> | null;
	status?: SkyvernWorkflowStatusInput;
	run_with?: string;
	/** Browser engine for runs of this workflow, one of the supported browser types (e.g. msedge, chrome, stealth-chromium). A workflow-run setting overrides this. Null means the system default. */
	browser_type?: string | null;
	ai_fallback?: boolean;
	cache_key?: string | null;
	adaptive_caching?: boolean;
	enable_self_healing?: boolean | null;
	code_version?: number | null;
	generate_script_on_terminal?: boolean;
	run_sequentially?: boolean;
	sequential_key?: string | null;
	folder_id?: string | null;
};

export type SkyvernWorkflowDefinitionYAMLInput = {
	version?: number | null;
	parameters: Array<
		| SkyvernAWSSecretParameterYAMLInput
		| SkyvernBitwardenLoginCredentialParameterYAMLInput
		| SkyvernBitwardenSensitiveInformationParameterYAMLInput
		| SkyvernBitwardenCreditCardDataParameterYAMLInput
		| SkyvernOnePasswordCredentialParameterYAMLInput
		| SkyvernAzureVaultCredentialParameterYAMLInput
		| SkyvernWorkflowParameterYAMLInput
		| SkyvernContextParameterYAMLInput
		| SkyvernOutputParameterYAMLInput
		| SkyvernCredentialParameterYAMLInput
	>;
	blocks: Array<
		| SkyvernTaskBlockYAMLInput
		| SkyvernForLoopBlockYAMLInput
		| SkyvernWhileLoopBlockYAMLInput
		| SkyvernCodeBlockYAMLInput
		| SkyvernTextPromptBlockYAMLInput
		| SkyvernDownloadToS3BlockYAMLInput
		| SkyvernUploadToS3BlockYAMLInput
		| SkyvernFileUploadBlockYAMLInput
		| SkyvernSendEmailBlockYAMLInput
		| SkyvernFileParserBlockYAMLInput
		| SkyvernValidationBlockYAMLInput
		| SkyvernActionBlockYAMLInput
		| SkyvernNavigationBlockYAMLInput
		| SkyvernExtractionBlockYAMLInput
		| SkyvernLoginBlockYAMLInput
		| SkyvernWaitBlockYAMLInput
		| SkyvernHumanInteractionBlockYAMLInput
		| SkyvernFileDownloadBlockYAMLInput
		| SkyvernDataExportBlockYAMLInput
		| SkyvernTerminateBlockYAMLInput
		| SkyvernAgentStepBlockYAMLInput
		| SkyvernUrlBlockYAMLInput
		| SkyvernPDFParserBlockYAMLInput
		| SkyvernTaskV2BlockYAMLInput
		| SkyvernHttpRequestBlockYAMLInput
		| SkyvernWebSearchBlockYAMLInput
		| SkyvernConditionalBlockYAMLInput
		| SkyvernPrintPageBlockYAMLInput
		| SkyvernPdfFillBlockYAMLInput
		| SkyvernSplitPdfBlockYAMLInput
		| SkyvernWorkflowTriggerBlockYAMLInput
		| SkyvernGoogleSheetsReadBlockYAMLInput
		| SkyvernEmailInboxBlockYAMLInput
		| SkyvernGoogleSheetsWriteBlockYAMLInput
		| SkyvernPowerBIQueryBlockYAMLInput
		| SkyvernIntegrationActionBlockYAMLInput
		| SkyvernComputerUseBlockYAMLInput
	>;
	finally_block_label?: string | null;
	error_code_mapping?: Record<string, string> | null;
	/** Optional policy for retrying eligible terminal workflow runs */
	retry_policy?: SkyvernWorkflowRetryPolicyInput | null;
	workflow_system_prompt?: string | null;
	/** Ember-managed: what a run of this workflow must produce, graded at run finalization. Derived from the request when a workflow is accepted; not intended to be authored by hand. */
	completion_contract?: Record<string, SkyvernJsonValue> | null;
	/** Settings applied to every browser this workflow version creates. Omit to keep the previous version's settings; set to null to clear them. */
	browser_settings?: SkyvernBrowserSettingsInput | null;
};

export type SkyvernWorkflowParameterSensitivityInput =
	| 'permissive'
	| 'redacted'
	| 'secret';

export type SkyvernWorkflowParameterTypeInput =
	| 'string'
	| 'integer'
	| 'float'
	| 'boolean'
	| 'json'
	| 'file_url'
	| 'credential_id';

export type SkyvernWorkflowParameterYAMLInput = {
	parameter_type?: 'workflow';
	key: string;
	description?: string | null;
	workflow_parameter_type: SkyvernWorkflowParameterTypeInput;
	default_value?:
		| (
				| string
				| number
				| boolean
				| Record<string, SkyvernJsonValue>
				| Array<SkyvernJsonValue>
		  )
		| null;
	sensitivity?: SkyvernWorkflowParameterSensitivityInput | null;
};

export type SkyvernWorkflowRetryPolicyInput = {
	/** Maximum number of retries after the initial attempt */
	max_retries?: number;
	/** Fixed delay before the next attempt, in seconds */
	delay_seconds?: number;
	/** Whether to send a webhook for every attempt or only the final attempt */
	webhook_on_retry?: 'final_only' | 'every_attempt';
	/** Terminal status rules that enable retries */
	retry_on: Array<SkyvernWorkflowRetryRuleInput>;
};

export type SkyvernWorkflowRetryRuleInput = {
	/** Terminal status that triggers a retry rule; canceled is accepted for forward compatibility, but a canceled run never retries in the current runtime, including explicit API/UI cancels. */
	status: 'completed' | 'failed' | 'terminated' | 'canceled' | 'timed_out';
	/** Optional error codes. The rule matches when any listed code is present. */
	error_codes?: Array<string> | null;
};

export type SkyvernWorkflowRunStatusInput =
	| 'created'
	| 'queued'
	| 'running'
	| 'failed'
	| 'terminated'
	| 'canceled'
	| 'timed_out'
	| 'completed'
	| 'paused';

export type SkyvernWorkflowStatusInput =
	| 'published'
	| 'draft'
	| 'auto_generated'
	| 'importing'
	| 'import_failed';

export type SkyvernWorkflowTriggerBlockYAMLInput = {
	block_type?: 'workflow_trigger';
	/** Author-facing identifier; must be unique per workflow. */
	label: string;
	/** Optional pointer to the label of the next block. When omitted, it will default to sequential order. See [[s-4bnl]]. */
	next_block_label?: string | null;
	continue_on_failure?: boolean;
	model?: Record<string, SkyvernJsonValue> | null;
	ignore_workflow_system_prompt?: boolean;
	next_loop_on_failure?: boolean;
	workflow_permanent_id: string;
	payload?: Record<string, SkyvernJsonValue> | null;
	wait_for_completion?: boolean;
	browser_session_id?: string | null;
	use_parent_browser_session?: boolean;
	parameter_keys?: Array<string> | null;
};

/** Type of credential stored in the system. */
export type SkyvernSkyvernForgeSdkSchemasCredentialsCredentialTypeInput =
	| 'password'
	| 'credit_card'
	| 'secret';

/** Controls how an action block uses a CSS/XPath selector relative to AI. - `fallback`: attempt the selector first; fall back to AI on failure. - `proactive`: always use AI; the selector (if any) is a hint only. When `selector` is None, both modes degrade to AI-only — the difference is purely… */
export type SkyvernAIFallbackMode = string;

export type SkyvernAWSSecretParameter = {
	parameter_type?: string | null;
	key?: string | null;
	description?: string | null;
	aws_secret_parameter_id?: string | null;
	workflow_id?: string | null;
	aws_key?: string | null;
	created_at?: string | null;
	modified_at?: string | null;
	deleted_at?: string | null;
};

export type SkyvernAction = {
	action_type?: SkyvernActionType | null;
	status?: SkyvernActionStatus | null;
	action_id?: string | null;
	source_action_id?: string | null;
	organization_id?: string | null;
	workflow_run_id?: string | null;
	task_id?: string | null;
	step_id?: string | null;
	step_order?: number | null;
	action_order?: number | null;
	confidence_float?: number | null;
	description?: string | null;
	reasoning?: string | null;
	intention?: string | null;
	response?: string | null;
	element_id?: string | null;
	skyvern_element_hash?: string | null;
	skyvern_element_data?: Record<string, SkyvernJsonValue> | null;
	screenshot_artifact_id?: string | null;
	tool_call_id?: string | null;
	xpath?: string | null;
	errors?: Array<SkyvernUserDefinedError> | null;
	terminal_user_errors?: boolean | null;
	data_extraction_goal?: string | null;
	output?:
		| (Record<string, SkyvernJsonValue> | Array<SkyvernJsonValue> | string)
		| null;
	file_name?: string | null;
	file_url?: string | null;
	/** Origin URL recorded by a download action. */
	download_url?: string | null;
	download?: boolean | null;
	download_triggered?: boolean | null;
	downloaded_files?: Array<string> | null;
	is_upload_file_tag?: boolean | null;
	text?: string | null;
	input_or_select_context?: SkyvernInputOrSelectContext | null;
	option?: SkyvernSelectOption | null;
	is_checked?: boolean | null;
	verified?: boolean | null;
	click_context?: SkyvernClickContext | null;
	totp_timing_info?: Record<string, SkyvernJsonValue> | null;
	has_mini_agent?: boolean | null;
	skip_auto_complete_tab?: boolean | null;
	started_at?: string | null;
	finished_at?: string | null;
	created_at?: string | null;
	modified_at?: string | null;
	created_by?: string | null;
};

export type SkyvernActionBlock = {
	/** Author-facing identifier for a block; unique within a workflow. */
	label?: string | null;
	/** Optional pointer to the next block label when constructing a DAG. Defaults to sequential order when omitted. */
	next_block_label?: string | null;
	block_type?: string | null;
	output_parameter?: SkyvernOutputParameter | null;
	continue_on_failure?: boolean | null;
	model?: Record<string, SkyvernJsonValue> | null;
	disable_cache?: boolean | null;
	ignore_workflow_system_prompt?: boolean | null;
	next_loop_on_failure?: boolean | null;
	task_type?: string | null;
	url?: string | null;
	title?: string | null;
	engine?: SkyvernRunEngine | null;
	engine_pinned?: boolean | null;
	complete_criterion?: string | null;
	complete_criterion_is_untrusted?: boolean | null;
	terminate_criterion?: string | null;
	navigation_goal?: string | null;
	data_extraction_goal?: string | null;
	data_schema?:
		| (Record<string, SkyvernJsonValue> | Array<SkyvernJsonValue> | string)
		| null;
	error_code_mapping?: Record<string, string> | null;
	max_retries?: number | null;
	max_steps_per_run?: number | null;
	parameters?: Array<
		| SkyvernWorkflowParameter
		| SkyvernContextParameter
		| SkyvernAWSSecretParameter
		| SkyvernAzureSecretParameter
		| SkyvernBitwardenLoginCredentialParameter
		| SkyvernBitwardenSensitiveInformationParameter
		| SkyvernBitwardenCreditCardDataParameter
		| SkyvernOnePasswordCredentialParameter
		| SkyvernAzureVaultCredentialParameter
		| SkyvernOutputParameter
		| SkyvernCredentialParameter
	> | null;
	complete_on_download?: boolean | null;
	download_suffix?: string | null;
	totp_verification_url?: string | null;
	totp_identifier?: string | null;
	complete_verification?: boolean | null;
	include_action_history_in_verification?: boolean | null;
	download_timeout?: number | null;
	include_extracted_text?: boolean | null;
	selector?: string | null;
	ai_fallback?: SkyvernAIFallbackMode | null;
};

export type SkyvernActionStatus = string;

export type SkyvernActionType = string;

export type SkyvernAgentStepBlock = {
	/** Author-facing identifier for a block; unique within a workflow. */
	label?: string | null;
	/** Optional pointer to the next block label when constructing a DAG. Defaults to sequential order when omitted. */
	next_block_label?: string | null;
	block_type?: string | null;
	output_parameter?: SkyvernOutputParameter | null;
	continue_on_failure?: boolean | null;
	model?: Record<string, SkyvernJsonValue> | null;
	disable_cache?: boolean | null;
	ignore_workflow_system_prompt?: boolean | null;
	next_loop_on_failure?: boolean | null;
	prompt?: string | null;
	data_schema?: Record<string, SkyvernJsonValue> | null;
	max_turns?: number | null;
	tools?: Array<string> | null;
	parameters?: Array<
		| SkyvernWorkflowParameter
		| SkyvernContextParameter
		| SkyvernAWSSecretParameter
		| SkyvernAzureSecretParameter
		| SkyvernBitwardenLoginCredentialParameter
		| SkyvernBitwardenSensitiveInformationParameter
		| SkyvernBitwardenCreditCardDataParameter
		| SkyvernOnePasswordCredentialParameter
		| SkyvernAzureVaultCredentialParameter
		| SkyvernOutputParameter
		| SkyvernCredentialParameter
	> | null;
};

export type SkyvernArtifact = {
	/** The creation datetime of the task. */
	created_at?: string | null;
	/** The modification datetime of the task. */
	modified_at?: string | null;
	artifact_id?: string | null;
	artifact_type?: SkyvernArtifactType | null;
	uri?: string | null;
	bundle_key?: string | null;
	checksum?: string | null;
	file_size?: number | null;
	task_id?: string | null;
	step_id?: string | null;
	workflow_run_id?: string | null;
	workflow_run_block_id?: string | null;
	run_id?: string | null;
	browser_session_id?: string | null;
	observer_cruise_id?: string | null;
	observer_thought_id?: string | null;
	ai_suggestion_id?: string | null;
	signed_url?: string | null;
	archived?: boolean | null;
	organization_id?: string | null;
};

export type SkyvernArtifactType = string;

export type SkyvernAuditEventExportResponse = {
	rows?: Array<SkyvernAuditEventExportRow> | null;
	next?: string | null;
};

export type SkyvernAuditEventExportRow = {
	audit_event_id?: string | null;
	created_at?: string | null;
	organization_id?: string | null;
	actor_user_id?: string | null;
	impersonated_by?: string | null;
	auth_kind?: string | null;
	org_role?: string | null;
	action?: string | null;
	resource_type?: string | null;
	resource_id?: string | null;
	request_id?: string | null;
	details?: Record<string, SkyvernJsonValue> | null;
};

export type SkyvernAvailableManagedPhoneNumber = {
	phone_number?: string | null;
	friendly_name?: string | null;
	locality?: string | null;
	region?: string | null;
	iso_country?: string | null;
	monthly_price_cents?: number | null;
};

export type SkyvernAzureSecretParameter = {
	parameter_type?: string | null;
	key?: string | null;
	description?: string | null;
	azure_secret_parameter_id?: string | null;
	workflow_id?: string | null;
	azure_key?: string | null;
	created_at?: string | null;
	modified_at?: string | null;
	deleted_at?: string | null;
};

export type SkyvernAzureVaultCredentialParameter = {
	parameter_type?: string | null;
	key?: string | null;
	description?: string | null;
	azure_vault_credential_parameter_id?: string | null;
	workflow_id?: string | null;
	vault_name?: string | null;
	username_key?: string | null;
	password_key?: string | null;
	totp_secret_key?: string | null;
	created_at?: string | null;
	modified_at?: string | null;
	deleted_at?: string | null;
};

export type SkyvernBitwardenCreditCardDataParameter = {
	parameter_type?: string | null;
	key?: string | null;
	description?: string | null;
	bitwarden_credit_card_data_parameter_id?: string | null;
	workflow_id?: string | null;
	bitwarden_client_id_aws_secret_key?: string | null;
	bitwarden_client_secret_aws_secret_key?: string | null;
	bitwarden_master_password_aws_secret_key?: string | null;
	bitwarden_collection_id?: string | null;
	bitwarden_item_id?: string | null;
	created_at?: string | null;
	modified_at?: string | null;
	deleted_at?: string | null;
};

export type SkyvernBitwardenLoginCredentialParameter = {
	parameter_type?: string | null;
	key?: string | null;
	description?: string | null;
	bitwarden_login_credential_parameter_id?: string | null;
	workflow_id?: string | null;
	bitwarden_client_id_aws_secret_key?: string | null;
	bitwarden_client_secret_aws_secret_key?: string | null;
	bitwarden_master_password_aws_secret_key?: string | null;
	url_parameter_key?: string | null;
	bitwarden_collection_id?: string | null;
	bitwarden_item_id?: string | null;
	totp_identifier?: string | null;
	created_at?: string | null;
	modified_at?: string | null;
	deleted_at?: string | null;
};

export type SkyvernBitwardenSensitiveInformationParameter = {
	parameter_type?: string | null;
	key?: string | null;
	description?: string | null;
	bitwarden_sensitive_information_parameter_id?: string | null;
	workflow_id?: string | null;
	bitwarden_client_id_aws_secret_key?: string | null;
	bitwarden_client_secret_aws_secret_key?: string | null;
	bitwarden_master_password_aws_secret_key?: string | null;
	bitwarden_collection_id?: string | null;
	bitwarden_identity_key?: string | null;
	bitwarden_identity_fields?: Array<string> | null;
	created_at?: string | null;
	modified_at?: string | null;
	deleted_at?: string | null;
};

export type SkyvernBlockType = string;

/** Represents a single conditional branch edge within a ConditionalBlock. */
export type SkyvernBranchCondition = {
	id?: string | null;
	criteria?: (SkyvernJinjaBranchCriteria | SkyvernPromptBranchCriteria) | null;
	next_block_label?: string | null;
	description?: string | null;
	is_default?: boolean | null;
};

export type SkyvernBrowserProfile = {
	browser_profile_id?: string | null;
	organization_id?: string | null;
	name?: string | null;
	description?: string | null;
	source_browser_type?: string | null;
	proxy_location?:
		| (
				| SkyvernProxyLocation
				| SkyvernGeoTarget
				| Record<string, SkyvernJsonValue>
		  )
		| null;
	proxy_session_id?: string | null;
	is_managed?: boolean | null;
	workflow_permanent_id?: string | null;
	browser_profile_key_digest?: string | null;
	created_at?: string | null;
	modified_at?: string | null;
	deleted_at?: string | null;
	last_verified_login_at?: string | null;
	linked_credential_id?: string | null;
	linked_credential_name?: string | null;
};

export type SkyvernBrowserProfileUsage = {
	workflows?: Array<SkyvernBrowserProfileUsageWorkflow> | null;
	credentials?: Array<SkyvernBrowserProfileUsageCredential> | null;
	recent_seeded_run_count?: number | null;
};

export type SkyvernBrowserProfileUsageCredential = {
	credential_id?: string | null;
	name?: string | null;
};

export type SkyvernBrowserProfileUsageWorkflow = {
	workflow_permanent_id?: string | null;
	title?: string | null;
	via?: string | null;
};

/** Which layer of the seed-precedence chain seeded a run's browser (provenance). Resolved at run setup, before any browser creation, for all run types (C-semantics). A serialized Save & Reuse run re-resolves once more after the sequential wait, so a profile an earlier run in its lane saved while it… */
export type SkyvernBrowserSeedSource = string;

/** Response model for browser session information. */
export type SkyvernBrowserSessionResponse = {
	/** Unique identifier for the browser session. browser_session_id starts with `pbs_`. */
	browser_session_id?: string | null;
	/** ID of the organization that owns this session */
	organization_id?: string | null;
	/** Current status of the browser session */
	status?: string | null;
	/** Type of the current runnable associated with this session (workflow, task etc). `copilot_build_test_prestart` marks a browser Ember started before a test run. */
	runnable_type?: string | null;
	/** ID of the current runnable */
	runnable_id?: string | null;
	/** Timeout in minutes for the session. Timeout is applied after the session is started. Defaults to 60 minutes. */
	timeout?: number | null;
	/** Url for connecting to the browser */
	browser_address?: string | null;
	/** Whether the browser address was withheld because this caller cannot connect */
	browser_address_redacted?: boolean | null;
	/** Url for the browser session page */
	app_url?: string | null;
	/** A list of extensions installed in the browser session. */
	extensions?: Array<SkyvernExtensions> | null;
	/** The type of browser used for the session. */
	browser_type?: SkyvernPersistentBrowserType | null;
	/** ID of the browser profile loaded into this session, if any. browser_profile_id starts with `bp_`. */
	browser_profile_id?: string | null;
	/** Whether this session's browser profile will be saved when it ends so it can become a reusable browser profile. */
	generate_browser_profile?: boolean | null;
	/** Browser settings requested when the session was created. */
	browser_settings?: SkyvernBrowserSettings | null;
	/** What the browser reported after launch for the requested settings. Null until it is measured, and always null when no settings were requested. */
	browser_settings_receipt?: SkyvernBrowserSettingsReceipt | null;
	/** Whether the browser session supports VNC streaming */
	vnc_streaming_supported?: boolean | null;
	/** Live-view transport for this session: "vnc" or "cdp". Resolved on the single-session fetch only; null elsewhere. */
	stream_transport?: string | null;
	/** The path where the browser session downloads files */
	download_path?: string | null;
	/** The list of files downloaded by the browser session */
	downloaded_files?: Array<SkyvernFileInfo> | null;
	/** The list of video recordings from the browser session */
	recordings?: Array<SkyvernFileInfo> | null;
	/** Timestamp when the session was started */
	started_at?: string | null;
	/** Timestamp when the session was completed */
	completed_at?: string | null;
	/** ID of the user who created the session, or `copilot`. `copilot` means Ember. */
	created_by?: string | null;
	/** Timestamp when the session was created (the timestamp for the initial request) */
	created_at?: string | null;
	/** Timestamp when the session was last modified */
	modified_at?: string | null;
	/** Timestamp when the session was deleted, if applicable */
	deleted_at?: string | null;
	/** Advisory message about how the request was adjusted, if it was. Set when a requested timeout above the maximum was capped at creation, when an extension was granted less than it asked for, or when an extension was accepted but not yet confirmed; null otherwise. */
	warning?: string | null;
	/** "external" for a browser the caller registered and runs itself; "managed" for one Skyvern runs. */
	source?: string | null;
	/** Seconds left before a registered external browser's fixed deadline. Null for managed sessions and once the session has ended. */
	remaining_lifetime_seconds?: number | null;
};

export type SkyvernBrowserSettings = {
	/** IANA timezone the browser reports to pages, for example `America/New_York`. Applied when a browser is created and takes precedence over any timezone implied by the proxy location. Offsets such as `+03:00` are rejected. Omit or set to null to keep the default behavior. */
	timezone_id?: string | null;
};

export type SkyvernBrowserSettingsReceipt = {
	/** The timezone that was requested. */
	requested_timezone_id?: string | null;
	/** The timezone the browser reported when measured, or null when it could not be measured. */
	actual_timezone_id?: string | null;
	/** Where the requested setting came from. */
	source?: SkyvernBrowserSettingsSource | null;
	/** `verified` when the browser reported the requested timezone or an IANA alias of it (Chromium reports `Asia/Calcutta` for `Asia/Kolkata`), `mismatch` when it reported another zone, `unapplied` when the browser already existed and was left unchanged, `unknown` when it could not be measured. */
	status?: SkyvernBrowserSettingsStatus | null;
	warning?: string | null;
};

export type SkyvernBrowserSettingsSource = string;

export type SkyvernBrowserSettingsStatus = string;

export type SkyvernBrowserTypeOption = {
	value?: string | null;
	label?: string | null;
};

export type SkyvernBulkCancelRunsResponse = {
	/** Run IDs that were successfully cancelled */
	cancelled?: Array<string> | null;
	/** Run IDs that could not be cancelled */
	failed?: Array<string> | null;
};

export type SkyvernClickContext = {
	thought?: string | null;
	single_option_click?: boolean | null;
	desired_state?: boolean | null;
};

export type SkyvernCodeBlock = {
	/** Author-facing identifier for a block; unique within a workflow. */
	label?: string | null;
	/** Optional pointer to the next block label when constructing a DAG. Defaults to sequential order when omitted. */
	next_block_label?: string | null;
	block_type?: string | null;
	output_parameter?: SkyvernOutputParameter | null;
	continue_on_failure?: boolean | null;
	model?: Record<string, SkyvernJsonValue> | null;
	disable_cache?: boolean | null;
	ignore_workflow_system_prompt?: boolean | null;
	next_loop_on_failure?: boolean | null;
	code?: string | null;
	parameters?: Array<
		| SkyvernWorkflowParameter
		| SkyvernContextParameter
		| SkyvernAWSSecretParameter
		| SkyvernAzureSecretParameter
		| SkyvernBitwardenLoginCredentialParameter
		| SkyvernBitwardenSensitiveInformationParameter
		| SkyvernBitwardenCreditCardDataParameter
		| SkyvernOnePasswordCredentialParameter
		| SkyvernAzureVaultCredentialParameter
		| SkyvernOutputParameter
		| SkyvernCredentialParameter
	> | null;
	error_code_mapping?: Record<string, string> | null;
	prompt?: string | null;
	steps?: Array<SkyvernCodeBlockStep> | null;
	data_schema?:
		| (Record<string, SkyvernJsonValue> | Array<SkyvernJsonValue> | string)
		| null;
	user_owned_goal?: boolean | null;
	goal_needs_regeneration?: boolean | null;
	code_edited_by_hand?: boolean | null;
};

export type SkyvernCodeBlockStep = {
	description?: string | null;
	action_type?: SkyvernActionType | null;
	line_start?: number | null;
	line_end?: number | null;
};

/** A computer-use task on the run's leased desktop machine; it never opens a hosted browser. */
export type SkyvernComputerUseBlock = {
	/** Author-facing identifier for a block; unique within a workflow. */
	label?: string | null;
	/** Optional pointer to the next block label when constructing a DAG. Defaults to sequential order when omitted. */
	next_block_label?: string | null;
	block_type?: string | null;
	output_parameter?: SkyvernOutputParameter | null;
	continue_on_failure?: boolean | null;
	model?: Record<string, SkyvernJsonValue> | null;
	disable_cache?: boolean | null;
	ignore_workflow_system_prompt?: boolean | null;
	next_loop_on_failure?: boolean | null;
	task_type?: string | null;
	url?: string | null;
	title?: string | null;
	engine?: SkyvernRunEngine | null;
	engine_pinned?: boolean | null;
	complete_criterion?: string | null;
	complete_criterion_is_untrusted?: boolean | null;
	terminate_criterion?: string | null;
	navigation_goal?: string | null;
	data_extraction_goal?: string | null;
	data_schema?:
		| (Record<string, SkyvernJsonValue> | Array<SkyvernJsonValue> | string)
		| null;
	error_code_mapping?: Record<string, string> | null;
	max_retries?: number | null;
	max_steps_per_run?: number | null;
	parameters?: Array<
		| SkyvernWorkflowParameter
		| SkyvernContextParameter
		| SkyvernAWSSecretParameter
		| SkyvernAzureSecretParameter
		| SkyvernBitwardenLoginCredentialParameter
		| SkyvernBitwardenSensitiveInformationParameter
		| SkyvernBitwardenCreditCardDataParameter
		| SkyvernOnePasswordCredentialParameter
		| SkyvernAzureVaultCredentialParameter
		| SkyvernOutputParameter
		| SkyvernCredentialParameter
	> | null;
	complete_on_download?: boolean | null;
	download_suffix?: string | null;
	totp_verification_url?: string | null;
	totp_identifier?: string | null;
	complete_verification?: boolean | null;
	include_action_history_in_verification?: boolean | null;
	download_timeout?: number | null;
	include_extracted_text?: boolean | null;
};

/** Branching block that selects the next block label based on list-ordered conditions. */
export type SkyvernConditionalBlock = {
	/** Author-facing identifier for a block; unique within a workflow. */
	label?: string | null;
	/** Optional pointer to the next block label when constructing a DAG. Defaults to sequential order when omitted. */
	next_block_label?: string | null;
	block_type?: string | null;
	output_parameter?: SkyvernOutputParameter | null;
	continue_on_failure?: boolean | null;
	model?: Record<string, SkyvernJsonValue> | null;
	disable_cache?: boolean | null;
	ignore_workflow_system_prompt?: boolean | null;
	next_loop_on_failure?: boolean | null;
	branch_conditions?: Array<SkyvernBranchCondition> | null;
};

export type SkyvernContextParameter = {
	parameter_type?: string | null;
	key?: string | null;
	description?: string | null;
	source?:
		| (
				| SkyvernWorkflowParameter
				| SkyvernContextParameter
				| SkyvernAWSSecretParameter
				| SkyvernAzureSecretParameter
				| SkyvernBitwardenLoginCredentialParameter
				| SkyvernBitwardenSensitiveInformationParameter
				| SkyvernBitwardenCreditCardDataParameter
				| SkyvernOnePasswordCredentialParameter
				| SkyvernAzureVaultCredentialParameter
				| SkyvernOutputParameter
				| SkyvernCredentialParameter
		  )
		| null;
	value?:
		| (
				| string
				| number
				| boolean
				| Record<string, SkyvernJsonValue>
				| Array<SkyvernJsonValue>
		  )
		| null;
};

export type SkyvernCredentialParameter = {
	parameter_type?: string | null;
	key?: string | null;
	description?: string | null;
	credential_parameter_id?: string | null;
	workflow_id?: string | null;
	credential_id?: string | null;
	credential_ids?: Array<string> | null;
	selection_strategy?: string | null;
	fallback_credential_ids?: Array<string> | null;
	fallback_trigger?: string | null;
	created_at?: string | null;
	modified_at?: string | null;
	deleted_at?: string | null;
};

/** Response model for credential operations. */
export type SkyvernCredentialResponse = {
	/** Unique identifier for the credential */
	credential_id?: string | null;
	/** The credential data */
	credential?:
		| (
				| SkyvernPasswordCredentialResponse
				| SkyvernCreditCardCredentialResponse
				| SkyvernSecretCredentialResponse
		  )
		| null;
	/** Type of the credential */
	credential_type?: SkyvernCredentialTypeOutput | null;
	/** Name of the credential */
	name?: string | null;
	/** Which vault stores this credential (e.g., 'skyvern', 'bitwarden', 'azure_vault', 'custom') */
	vault_type?: SkyvernCredentialVaultType | null;
	/** 1Password vault ID for linked credentials */
	vault_id?: string | null;
	/** 1Password item ID for linked credentials */
	item_id?: string | null;
	/** When the linked 1Password item was last found missing upstream */
	upstream_missing_at?: string | null;
	/** Browser profile ID linked to this credential */
	browser_profile_id?: string | null;
	/** Whether automatic saving and reuse of this credential's browser profile is disabled. */
	auto_profile_disabled?: boolean | null;
	/** Whether sign-ins reusing this credential's saved profile keep the same IP */
	pin_saved_session_ip?: boolean | null;
	/** Login page URL used during the credential test */
	tested_url?: string | null;
	/** More sites this login may sign in on, each covering its whole site */
	extra_site_urls?: Array<string> | null;
	/** User-provided context describing the login sequence (e.g., 'click SSO button first') */
	user_context?: string | null;
	/** Whether the user intends to save a browser session, regardless of test outcome */
	save_browser_session_intent?: boolean | null;
	run_sequentially?: boolean | null;
	/** ID of the credential folder this credential belongs to, if any */
	folder_id?: string | null;
	/** Optional proxy location used for the credential's pinned proxy identity. */
	proxy_location?:
		| (
				| SkyvernProxyLocation
				| SkyvernGeoTarget
				| Record<string, SkyvernJsonValue>
		  )
		| null;
	/** Opaque Skyvern-managed proxy sticky-session id. */
	proxy_session_id?: string | null;
	/** ID of the user who created the credential */
	created_by?: string | null;
};

/** Type of credential stored in the system. */
export type SkyvernCredentialTypeOutput = string;

export type SkyvernCredentialVaultType = string;

/** Response model for credit card credentials — non-sensitive fields only. SECURITY: Must NEVER include full card number, CVV, expiration date, card holder name, billing fields, or metadata. */
export type SkyvernCreditCardCredentialResponse = {
	/** Last four digits of the credit card number */
	last_four?: string | null;
	/** Brand of the credit card */
	brand?: string | null;
};

export type SkyvernDataExportBlock = {
	/** Author-facing identifier for a block; unique within a workflow. */
	label?: string | null;
	/** Optional pointer to the next block label when constructing a DAG. Defaults to sequential order when omitted. */
	next_block_label?: string | null;
	block_type?: string | null;
	output_parameter?: SkyvernOutputParameter | null;
	continue_on_failure?: boolean | null;
	model?: Record<string, SkyvernJsonValue> | null;
	disable_cache?: boolean | null;
	ignore_workflow_system_prompt?: boolean | null;
	next_loop_on_failure?: boolean | null;
	data?: string | null;
	data_schema?: Record<string, SkyvernJsonValue> | null;
	file_name?: string | null;
	parameters?: Array<
		| SkyvernWorkflowParameter
		| SkyvernContextParameter
		| SkyvernAWSSecretParameter
		| SkyvernAzureSecretParameter
		| SkyvernBitwardenLoginCredentialParameter
		| SkyvernBitwardenSensitiveInformationParameter
		| SkyvernBitwardenCreditCardDataParameter
		| SkyvernOnePasswordCredentialParameter
		| SkyvernAzureVaultCredentialParameter
		| SkyvernOutputParameter
		| SkyvernCredentialParameter
	> | null;
};

export type SkyvernDeleteScheduleResponse = {
	ok?: boolean | null;
};

export type SkyvernDownloadToS3Block = {
	/** Author-facing identifier for a block; unique within a workflow. */
	label?: string | null;
	/** Optional pointer to the next block label when constructing a DAG. Defaults to sequential order when omitted. */
	next_block_label?: string | null;
	block_type?: string | null;
	output_parameter?: SkyvernOutputParameter | null;
	continue_on_failure?: boolean | null;
	model?: Record<string, SkyvernJsonValue> | null;
	disable_cache?: boolean | null;
	ignore_workflow_system_prompt?: boolean | null;
	next_loop_on_failure?: boolean | null;
	url?: string | null;
};

export type SkyvernEmailBodyFormat = string;

export type SkyvernEmailInboxBlock = {
	/** Author-facing identifier for a block; unique within a workflow. */
	label?: string | null;
	/** Optional pointer to the next block label when constructing a DAG. Defaults to sequential order when omitted. */
	next_block_label?: string | null;
	block_type?: string | null;
	output_parameter?: SkyvernOutputParameter | null;
	continue_on_failure?: boolean | null;
	model?: Record<string, SkyvernJsonValue> | null;
	disable_cache?: boolean | null;
	ignore_workflow_system_prompt?: boolean | null;
	next_loop_on_failure?: boolean | null;
	email_client?: string | null;
	credential_source?: string | null;
	connection_id?: string | null;
	credential_id?: string | null;
	message_id?: string | null;
	trigger_email?: boolean | null;
	folder?: string | null;
	prompt?: string | null;
	sender?: string | null;
	subject?: string | null;
	newer_than_days?: number | null;
	max_results?: number | null;
	include_body?: boolean | null;
	download_attachments?: boolean | null;
	organize_action?: SkyvernEmailOrganizeAction | null;
	organize_label?: string | null;
	parameters?: Array<
		| SkyvernWorkflowParameter
		| SkyvernContextParameter
		| SkyvernAWSSecretParameter
		| SkyvernAzureSecretParameter
		| SkyvernBitwardenLoginCredentialParameter
		| SkyvernBitwardenSensitiveInformationParameter
		| SkyvernBitwardenCreditCardDataParameter
		| SkyvernOnePasswordCredentialParameter
		| SkyvernAzureVaultCredentialParameter
		| SkyvernOutputParameter
		| SkyvernCredentialParameter
	> | null;
};

/** One change an Email Inbox block applies to every email it matched. */
export type SkyvernEmailOrganizeAction = string;

export type SkyvernEmailTransport = string;

export type SkyvernExtensions = string;

export type SkyvernExtractionBlock = {
	/** Author-facing identifier for a block; unique within a workflow. */
	label?: string | null;
	/** Optional pointer to the next block label when constructing a DAG. Defaults to sequential order when omitted. */
	next_block_label?: string | null;
	block_type?: string | null;
	output_parameter?: SkyvernOutputParameter | null;
	continue_on_failure?: boolean | null;
	model?: Record<string, SkyvernJsonValue> | null;
	disable_cache?: boolean | null;
	ignore_workflow_system_prompt?: boolean | null;
	next_loop_on_failure?: boolean | null;
	task_type?: string | null;
	url?: string | null;
	title?: string | null;
	engine?: SkyvernRunEngine | null;
	engine_pinned?: boolean | null;
	complete_criterion?: string | null;
	complete_criterion_is_untrusted?: boolean | null;
	terminate_criterion?: string | null;
	navigation_goal?: string | null;
	data_extraction_goal?: string | null;
	data_schema?:
		| (Record<string, SkyvernJsonValue> | Array<SkyvernJsonValue> | string)
		| null;
	error_code_mapping?: Record<string, string> | null;
	max_retries?: number | null;
	max_steps_per_run?: number | null;
	parameters?: Array<
		| SkyvernWorkflowParameter
		| SkyvernContextParameter
		| SkyvernAWSSecretParameter
		| SkyvernAzureSecretParameter
		| SkyvernBitwardenLoginCredentialParameter
		| SkyvernBitwardenSensitiveInformationParameter
		| SkyvernBitwardenCreditCardDataParameter
		| SkyvernOnePasswordCredentialParameter
		| SkyvernAzureVaultCredentialParameter
		| SkyvernOutputParameter
		| SkyvernCredentialParameter
	> | null;
	complete_on_download?: boolean | null;
	download_suffix?: string | null;
	totp_verification_url?: string | null;
	totp_identifier?: string | null;
	complete_verification?: boolean | null;
	include_action_history_in_verification?: boolean | null;
	download_timeout?: number | null;
	include_extracted_text?: boolean | null;
	export_enabled?: boolean | null;
	export_data_schema?: Record<string, SkyvernJsonValue> | null;
	export_file_name?: string | null;
	export_records?: string | null;
};

export type SkyvernFileDownloadBlock = {
	/** Author-facing identifier for a block; unique within a workflow. */
	label?: string | null;
	/** Optional pointer to the next block label when constructing a DAG. Defaults to sequential order when omitted. */
	next_block_label?: string | null;
	block_type?: string | null;
	output_parameter?: SkyvernOutputParameter | null;
	continue_on_failure?: boolean | null;
	model?: Record<string, SkyvernJsonValue> | null;
	disable_cache?: boolean | null;
	ignore_workflow_system_prompt?: boolean | null;
	next_loop_on_failure?: boolean | null;
	s3_bucket?: string | null;
	aws_access_key_id?: string | null;
	aws_secret_access_key?: string | null;
	region_name?: string | null;
	endpoint_url?: string | null;
	azure_storage_account_name?: string | null;
	azure_storage_account_key?: string | null;
	azure_blob_container_name?: string | null;
	google_credential_id?: string | null;
	google_drive_folder_id?: string | null;
	sftp_host?: string | null;
	sftp_port?: number | null;
	sftp_username?: string | null;
	sftp_password?: string | null;
	sftp_private_key?: string | null;
	sftp_private_key_passphrase?: string | null;
	sftp_remote_path?: string | null;
	sftp_host_key?: string | null;
	/** Optional natural-language control over which downloaded files are uploaded; empty means upload all. */
	prompt?: string | null;
	path?: string | null;
	/** When the run download directory has no files, allow the empty upload only after confirming no registered, browser-session, or alternate candidate downloads exist (False, default). Set True to always allow an empty upload. */
	continue_on_empty?: boolean | null;
	task_type?: string | null;
	url?: string | null;
	title?: string | null;
	engine?: SkyvernRunEngine | null;
	engine_pinned?: boolean | null;
	complete_criterion?: string | null;
	complete_criterion_is_untrusted?: boolean | null;
	terminate_criterion?: string | null;
	navigation_goal?: string | null;
	data_extraction_goal?: string | null;
	data_schema?:
		| (Record<string, SkyvernJsonValue> | Array<SkyvernJsonValue> | string)
		| null;
	error_code_mapping?: Record<string, string> | null;
	max_retries?: number | null;
	max_steps_per_run?: number | null;
	parameters?: Array<
		| SkyvernWorkflowParameter
		| SkyvernContextParameter
		| SkyvernAWSSecretParameter
		| SkyvernAzureSecretParameter
		| SkyvernBitwardenLoginCredentialParameter
		| SkyvernBitwardenSensitiveInformationParameter
		| SkyvernBitwardenCreditCardDataParameter
		| SkyvernOnePasswordCredentialParameter
		| SkyvernAzureVaultCredentialParameter
		| SkyvernOutputParameter
		| SkyvernCredentialParameter
	> | null;
	complete_on_download?: boolean | null;
	download_suffix?: string | null;
	totp_verification_url?: string | null;
	totp_identifier?: string | null;
	complete_verification?: boolean | null;
	include_action_history_in_verification?: boolean | null;
	download_timeout?: number | null;
	include_extracted_text?: boolean | null;
	download_target?: SkyvernFileDownloadTarget | null;
	sftp_source_path?: string | null;
};

export type SkyvernFileDownloadTarget = string;

/** Information about a downloaded file, including URL and checksum. */
export type SkyvernFileInfo = {
	/** URL to access the file */
	url?: string | null;
	/** SHA-256 checksum of the file */
	checksum?: string | null;
	/** Original filename */
	filename?: string | null;
	/** Size of the file in bytes */
	file_size?: number | null;
	/** Modified time of the file */
	modified_at?: string | null;
	/** Artifact row id for refresh-on-read */
	artifact_id?: string | null;
};

export type SkyvernFileParserBlock = {
	/** Author-facing identifier for a block; unique within a workflow. */
	label?: string | null;
	/** Optional pointer to the next block label when constructing a DAG. Defaults to sequential order when omitted. */
	next_block_label?: string | null;
	block_type?: string | null;
	output_parameter?: SkyvernOutputParameter | null;
	continue_on_failure?: boolean | null;
	model?: Record<string, SkyvernJsonValue> | null;
	disable_cache?: boolean | null;
	ignore_workflow_system_prompt?: boolean | null;
	next_loop_on_failure?: boolean | null;
	file_url?: string | null;
	file_type?: SkyvernFileType | null;
	json_schema?: Record<string, SkyvernJsonValue> | null;
	worksheet?: string | null;
	/** PDF only: ignore the PDF's embedded text layer and read the pages with vision OCR instead. Use it when a PDF's text layer is unreadable in a way Skyvern does not detect on its own. OCR reads at most the first 50 pages, so a longer PDF loses the rest; leave this off unless the text layer is unusable. */
	force_ocr?: boolean | null;
};

export type SkyvernFileStorageType = string;

export type SkyvernFileType = string;

export type SkyvernFileUploadBlock = {
	/** Author-facing identifier for a block; unique within a workflow. */
	label?: string | null;
	/** Optional pointer to the next block label when constructing a DAG. Defaults to sequential order when omitted. */
	next_block_label?: string | null;
	block_type?: string | null;
	output_parameter?: SkyvernOutputParameter | null;
	continue_on_failure?: boolean | null;
	model?: Record<string, SkyvernJsonValue> | null;
	disable_cache?: boolean | null;
	ignore_workflow_system_prompt?: boolean | null;
	next_loop_on_failure?: boolean | null;
	s3_bucket?: string | null;
	aws_access_key_id?: string | null;
	aws_secret_access_key?: string | null;
	region_name?: string | null;
	endpoint_url?: string | null;
	azure_storage_account_name?: string | null;
	azure_storage_account_key?: string | null;
	azure_blob_container_name?: string | null;
	google_credential_id?: string | null;
	google_drive_folder_id?: string | null;
	sftp_host?: string | null;
	sftp_port?: number | null;
	sftp_username?: string | null;
	sftp_password?: string | null;
	sftp_private_key?: string | null;
	sftp_private_key_passphrase?: string | null;
	sftp_remote_path?: string | null;
	sftp_host_key?: string | null;
	/** Optional natural-language control over which downloaded files are uploaded; empty means upload all. */
	prompt?: string | null;
	path?: string | null;
	/** When the run download directory has no files, allow the empty upload only after confirming no registered, browser-session, or alternate candidate downloads exist (False, default). Set True to always allow an empty upload. */
	continue_on_empty?: boolean | null;
	storage_type?: SkyvernFileStorageType | null;
	google_drive_save_as_sheet?: boolean | null;
};

/** Response model for a folder */
export type SkyvernFolder = {
	/** Folder title */
	title?: string | null;
	/** Folder description */
	description?: string | null;
	folder_id?: string | null;
	organization_id?: string | null;
	/** Number of workflows in this folder */
	workflow_count?: number | null;
	created_at?: string | null;
	modified_at?: string | null;
};

export type SkyvernForLoopBlock = {
	/** Author-facing identifier for a block; unique within a workflow. */
	label?: string | null;
	/** Optional pointer to the next block label when constructing a DAG. Defaults to sequential order when omitted. */
	next_block_label?: string | null;
	block_type?: string | null;
	output_parameter?: SkyvernOutputParameter | null;
	continue_on_failure?: boolean | null;
	model?: Record<string, SkyvernJsonValue> | null;
	disable_cache?: boolean | null;
	ignore_workflow_system_prompt?: boolean | null;
	next_loop_on_failure?: boolean | null;
	loop_blocks?: Array<
		| SkyvernConditionalBlock
		| SkyvernForLoopBlock
		| SkyvernWhileLoopBlock
		| SkyvernTaskBlock
		| SkyvernCodeBlock
		| SkyvernTextPromptBlock
		| SkyvernDownloadToS3Block
		| SkyvernUploadToS3Block
		| SkyvernSendEmailBlock
		| SkyvernFileParserBlock
		| SkyvernPDFParserBlock
		| SkyvernValidationBlock
		| SkyvernActionBlock
		| SkyvernNavigationBlock
		| SkyvernExtractionBlock
		| SkyvernLoginBlock
		| SkyvernWaitBlock
		| SkyvernHumanInteractionBlock
		| SkyvernFileDownloadBlock
		| SkyvernUrlBlock
		| SkyvernTaskV2Block
		| SkyvernFileUploadBlock
		| SkyvernHttpRequestBlock
		| SkyvernWebSearchBlock
		| SkyvernPrintPageBlock
		| SkyvernWorkflowTriggerBlock
		| SkyvernGoogleSheetsReadBlock
		| SkyvernEmailInboxBlock
		| SkyvernGoogleSheetsWriteBlock
		| SkyvernPowerBIQueryBlock
		| SkyvernIntegrationActionBlock
		| SkyvernPdfFillBlock
		| SkyvernSplitPdfBlock
		| SkyvernDataExportBlock
		| SkyvernTerminateBlock
		| SkyvernAgentStepBlock
		| SkyvernComputerUseBlock
	> | null;
	loop_over?:
		| (
				| SkyvernWorkflowParameter
				| SkyvernContextParameter
				| SkyvernAWSSecretParameter
				| SkyvernAzureSecretParameter
				| SkyvernBitwardenLoginCredentialParameter
				| SkyvernBitwardenSensitiveInformationParameter
				| SkyvernBitwardenCreditCardDataParameter
				| SkyvernOnePasswordCredentialParameter
				| SkyvernAzureVaultCredentialParameter
				| SkyvernOutputParameter
				| SkyvernCredentialParameter
		  )
		| null;
	loop_variable_reference?: string | null;
	complete_if_empty?: boolean | null;
	data_schema?: (Record<string, SkyvernJsonValue> | string) | null;
};

/** Granular proxy geo-targeting request with country, optional subdivision, and optional city. */
export type SkyvernGeoTarget = {
	/** ISO 3166-1 alpha-2 country code (e.g., 'US', 'GB', 'DE') */
	country?: string | null;
	/** ISO 3166-2 subdivision code without country prefix (e.g., 'CA' for California, 'NY' for New York) */
	subdivision?: string | null;
	/** City name in English from GeoNames (e.g., 'New York', 'Los Angeles', 'London') */
	city?: string | null;
	/** Whether this geo target is marked as an ISP proxy location. */
	isISP?: boolean | null;
};

export type SkyvernGoogleSheetsReadBlock = {
	/** Author-facing identifier for a block; unique within a workflow. */
	label?: string | null;
	/** Optional pointer to the next block label when constructing a DAG. Defaults to sequential order when omitted. */
	next_block_label?: string | null;
	block_type?: string | null;
	output_parameter?: SkyvernOutputParameter | null;
	continue_on_failure?: boolean | null;
	model?: Record<string, SkyvernJsonValue> | null;
	disable_cache?: boolean | null;
	ignore_workflow_system_prompt?: boolean | null;
	next_loop_on_failure?: boolean | null;
	spreadsheet_url?: string | null;
	sheet_name?: string | null;
	range?: string | null;
	credential_id?: string | null;
	has_header_row?: boolean | null;
	parameters?: Array<
		| SkyvernWorkflowParameter
		| SkyvernContextParameter
		| SkyvernAWSSecretParameter
		| SkyvernAzureSecretParameter
		| SkyvernBitwardenLoginCredentialParameter
		| SkyvernBitwardenSensitiveInformationParameter
		| SkyvernBitwardenCreditCardDataParameter
		| SkyvernOnePasswordCredentialParameter
		| SkyvernAzureVaultCredentialParameter
		| SkyvernOutputParameter
		| SkyvernCredentialParameter
	> | null;
};

export type SkyvernGoogleSheetsWriteBlock = {
	/** Author-facing identifier for a block; unique within a workflow. */
	label?: string | null;
	/** Optional pointer to the next block label when constructing a DAG. Defaults to sequential order when omitted. */
	next_block_label?: string | null;
	block_type?: string | null;
	output_parameter?: SkyvernOutputParameter | null;
	continue_on_failure?: boolean | null;
	model?: Record<string, SkyvernJsonValue> | null;
	disable_cache?: boolean | null;
	ignore_workflow_system_prompt?: boolean | null;
	next_loop_on_failure?: boolean | null;
	spreadsheet_url?: string | null;
	sheet_name?: string | null;
	range?: string | null;
	credential_id?: string | null;
	write_mode?: string | null;
	values?: string | null;
	column_mapping?: Record<string, string> | null;
	create_sheet_if_missing?: boolean | null;
	parameters?: Array<
		| SkyvernWorkflowParameter
		| SkyvernContextParameter
		| SkyvernAWSSecretParameter
		| SkyvernAzureSecretParameter
		| SkyvernBitwardenLoginCredentialParameter
		| SkyvernBitwardenSensitiveInformationParameter
		| SkyvernBitwardenCreditCardDataParameter
		| SkyvernOnePasswordCredentialParameter
		| SkyvernAzureVaultCredentialParameter
		| SkyvernOutputParameter
		| SkyvernCredentialParameter
	> | null;
};

export type SkyvernHttpRequestBlock = {
	/** Author-facing identifier for a block; unique within a workflow. */
	label?: string | null;
	/** Optional pointer to the next block label when constructing a DAG. Defaults to sequential order when omitted. */
	next_block_label?: string | null;
	block_type?: string | null;
	output_parameter?: SkyvernOutputParameter | null;
	continue_on_failure?: boolean | null;
	model?: Record<string, SkyvernJsonValue> | null;
	disable_cache?: boolean | null;
	ignore_workflow_system_prompt?: boolean | null;
	next_loop_on_failure?: boolean | null;
	method?: string | null;
	url?: string | null;
	headers?: Record<string, string> | null;
	body?: Record<string, SkyvernJsonValue> | null;
	files?: Record<string, string> | null;
	timeout?: number | null;
	follow_redirects?: boolean | null;
	download_filename?: string | null;
	save_response_as_file?: boolean | null;
	secret_response_paths?: Array<string> | null;
	max_retries?: number | null;
	retry_delay_seconds?: number | null;
	retry_non_idempotent?: boolean | null;
	parameters?: Array<
		| SkyvernWorkflowParameter
		| SkyvernContextParameter
		| SkyvernAWSSecretParameter
		| SkyvernAzureSecretParameter
		| SkyvernBitwardenLoginCredentialParameter
		| SkyvernBitwardenSensitiveInformationParameter
		| SkyvernBitwardenCreditCardDataParameter
		| SkyvernOnePasswordCredentialParameter
		| SkyvernAzureVaultCredentialParameter
		| SkyvernOutputParameter
		| SkyvernCredentialParameter
	> | null;
};

/** A block for human/agent interaction. For the first pass at this, the implicit behaviour is that the user is given a single binary choice (a go//no-go). If the human: - chooses positively, the workflow continues - chooses negatively, the workflow is terminated - does not respond within the… */
export type SkyvernHumanInteractionBlock = {
	/** Author-facing identifier for a block; unique within a workflow. */
	label?: string | null;
	/** Optional pointer to the next block label when constructing a DAG. Defaults to sequential order when omitted. */
	next_block_label?: string | null;
	block_type?: string | null;
	output_parameter?: SkyvernOutputParameter | null;
	continue_on_failure?: boolean | null;
	model?: Record<string, SkyvernJsonValue> | null;
	disable_cache?: boolean | null;
	ignore_workflow_system_prompt?: boolean | null;
	next_loop_on_failure?: boolean | null;
	task_type?: string | null;
	url?: string | null;
	title?: string | null;
	engine?: SkyvernRunEngine | null;
	engine_pinned?: boolean | null;
	complete_criterion?: string | null;
	complete_criterion_is_untrusted?: boolean | null;
	terminate_criterion?: string | null;
	navigation_goal?: string | null;
	data_extraction_goal?: string | null;
	data_schema?:
		| (Record<string, SkyvernJsonValue> | Array<SkyvernJsonValue> | string)
		| null;
	error_code_mapping?: Record<string, string> | null;
	max_retries?: number | null;
	max_steps_per_run?: number | null;
	parameters?: Array<
		| SkyvernWorkflowParameter
		| SkyvernContextParameter
		| SkyvernAWSSecretParameter
		| SkyvernAzureSecretParameter
		| SkyvernBitwardenLoginCredentialParameter
		| SkyvernBitwardenSensitiveInformationParameter
		| SkyvernBitwardenCreditCardDataParameter
		| SkyvernOnePasswordCredentialParameter
		| SkyvernAzureVaultCredentialParameter
		| SkyvernOutputParameter
		| SkyvernCredentialParameter
	> | null;
	complete_on_download?: boolean | null;
	download_suffix?: string | null;
	totp_verification_url?: string | null;
	totp_identifier?: string | null;
	complete_verification?: boolean | null;
	include_action_history_in_verification?: boolean | null;
	download_timeout?: number | null;
	include_extracted_text?: boolean | null;
	instructions?: string | null;
	positive_descriptor?: string | null;
	negative_descriptor?: string | null;
	timeout_seconds?: number | null;
	sender?: string | null;
	recipients?: Array<string> | null;
	subject?: string | null;
	body?: string | null;
	body_format?: SkyvernEmailBodyFormat | null;
};

export type SkyvernInputOrSelectContext = {
	intention?: string | null;
	field?: string | null;
	is_required?: boolean | null;
	is_search_bar?: boolean | null;
	is_location_input?: boolean | null;
	is_date_related?: boolean | null;
	date_format?: string | null;
	is_text_captcha?: boolean | null;
};

export type SkyvernIntegrationActionBlock = {
	/** Author-facing identifier for a block; unique within a workflow. */
	label?: string | null;
	/** Optional pointer to the next block label when constructing a DAG. Defaults to sequential order when omitted. */
	next_block_label?: string | null;
	block_type?: string | null;
	output_parameter?: SkyvernOutputParameter | null;
	continue_on_failure?: boolean | null;
	model?: Record<string, SkyvernJsonValue> | null;
	disable_cache?: boolean | null;
	ignore_workflow_system_prompt?: boolean | null;
	next_loop_on_failure?: boolean | null;
	integration_id?: string | null;
	action_id?: string | null;
	connection_id?: string | null;
	inputs?: Record<string, SkyvernJsonValue> | null;
	parameters?: Array<
		| SkyvernWorkflowParameter
		| SkyvernContextParameter
		| SkyvernAWSSecretParameter
		| SkyvernAzureSecretParameter
		| SkyvernBitwardenLoginCredentialParameter
		| SkyvernBitwardenSensitiveInformationParameter
		| SkyvernBitwardenCreditCardDataParameter
		| SkyvernOnePasswordCredentialParameter
		| SkyvernAzureVaultCredentialParameter
		| SkyvernOutputParameter
		| SkyvernCredentialParameter
	> | null;
};

/** Jinja2-templated branch criteria (only supported criteria type for now). */
export type SkyvernJinjaBranchCriteria = {
	criteria_type?: string | null;
	expression?: string | null;
	description?: string | null;
};

export type SkyvernJobRecipeOutcome = string;

export type SkyvernJobRecipeRunListResponse = {
	runs?: Array<SkyvernJobRecipeRunSummary> | null;
	page?: number | null;
	page_size?: number | null;
	has_next?: boolean | null;
};

export type SkyvernJobRecipeRunResponse = {
	workflow_run_id?: string | null;
};

export type SkyvernJobRecipeRunSummary = {
	workflow_run_id?: string | null;
	workflow_permanent_id?: string | null;
	recipe?: string | null;
	status?: string | null;
	created_at?: string | null;
	job_url?: string | null;
	failure_reason?: string | null;
	/** Typed result of a finished run; null while it is still running. Apply failures name their cause (job_unavailable, login_required, application_refused, blocked_by_site, invalid_input, insufficient_credits, incomplete); a cause Skyvern cannot classify is failed, and so is every Extract failure… */
	outcome?: SkyvernJobRecipeOutcome | null;
	/** What to do about an unsuccessful outcome; null for completed, canceled, and running runs. */
	next_step?: string | null;
};

export type SkyvernLoginBlock = {
	/** Author-facing identifier for a block; unique within a workflow. */
	label?: string | null;
	/** Optional pointer to the next block label when constructing a DAG. Defaults to sequential order when omitted. */
	next_block_label?: string | null;
	block_type?: string | null;
	output_parameter?: SkyvernOutputParameter | null;
	continue_on_failure?: boolean | null;
	model?: Record<string, SkyvernJsonValue> | null;
	disable_cache?: boolean | null;
	ignore_workflow_system_prompt?: boolean | null;
	next_loop_on_failure?: boolean | null;
	task_type?: string | null;
	url?: string | null;
	title?: string | null;
	engine?: SkyvernRunEngine | null;
	engine_pinned?: boolean | null;
	complete_criterion?: string | null;
	complete_criterion_is_untrusted?: boolean | null;
	terminate_criterion?: string | null;
	navigation_goal?: string | null;
	data_extraction_goal?: string | null;
	data_schema?:
		| (Record<string, SkyvernJsonValue> | Array<SkyvernJsonValue> | string)
		| null;
	error_code_mapping?: Record<string, string> | null;
	max_retries?: number | null;
	max_steps_per_run?: number | null;
	parameters?: Array<
		| SkyvernWorkflowParameter
		| SkyvernContextParameter
		| SkyvernAWSSecretParameter
		| SkyvernAzureSecretParameter
		| SkyvernBitwardenLoginCredentialParameter
		| SkyvernBitwardenSensitiveInformationParameter
		| SkyvernBitwardenCreditCardDataParameter
		| SkyvernOnePasswordCredentialParameter
		| SkyvernAzureVaultCredentialParameter
		| SkyvernOutputParameter
		| SkyvernCredentialParameter
	> | null;
	complete_on_download?: boolean | null;
	download_suffix?: string | null;
	totp_verification_url?: string | null;
	totp_identifier?: string | null;
	complete_verification?: boolean | null;
	include_action_history_in_verification?: boolean | null;
	download_timeout?: number | null;
	include_extracted_text?: boolean | null;
	skip_saved_profile?: boolean | null;
};

export type SkyvernNavigationBlock = {
	/** Author-facing identifier for a block; unique within a workflow. */
	label?: string | null;
	/** Optional pointer to the next block label when constructing a DAG. Defaults to sequential order when omitted. */
	next_block_label?: string | null;
	block_type?: string | null;
	output_parameter?: SkyvernOutputParameter | null;
	continue_on_failure?: boolean | null;
	model?: Record<string, SkyvernJsonValue> | null;
	disable_cache?: boolean | null;
	ignore_workflow_system_prompt?: boolean | null;
	next_loop_on_failure?: boolean | null;
	task_type?: string | null;
	url?: string | null;
	title?: string | null;
	engine?: SkyvernRunEngine | null;
	engine_pinned?: boolean | null;
	complete_criterion?: string | null;
	complete_criterion_is_untrusted?: boolean | null;
	terminate_criterion?: string | null;
	navigation_goal?: string | null;
	data_extraction_goal?: string | null;
	data_schema?:
		| (Record<string, SkyvernJsonValue> | Array<SkyvernJsonValue> | string)
		| null;
	error_code_mapping?: Record<string, string> | null;
	max_retries?: number | null;
	max_steps_per_run?: number | null;
	parameters?: Array<
		| SkyvernWorkflowParameter
		| SkyvernContextParameter
		| SkyvernAWSSecretParameter
		| SkyvernAzureSecretParameter
		| SkyvernBitwardenLoginCredentialParameter
		| SkyvernBitwardenSensitiveInformationParameter
		| SkyvernBitwardenCreditCardDataParameter
		| SkyvernOnePasswordCredentialParameter
		| SkyvernAzureVaultCredentialParameter
		| SkyvernOutputParameter
		| SkyvernCredentialParameter
	> | null;
	complete_on_download?: boolean | null;
	download_suffix?: string | null;
	totp_verification_url?: string | null;
	totp_identifier?: string | null;
	complete_verification?: boolean | null;
	include_action_history_in_verification?: boolean | null;
	download_timeout?: number | null;
	include_extracted_text?: boolean | null;
};

export type SkyvernOTPType = string;

export type SkyvernOnePasswordCredentialParameter = {
	parameter_type?: string | null;
	key?: string | null;
	description?: string | null;
	onepassword_credential_parameter_id?: string | null;
	workflow_id?: string | null;
	vault_id?: string | null;
	item_id?: string | null;
	totp_field_name?: string | null;
	totp_identifier?: string | null;
	created_at?: string | null;
	modified_at?: string | null;
	deleted_at?: string | null;
};

export type SkyvernOneTimeDispatchStatus = string;

/** Safe phone-number metadata without provider routing or cost secrets. */
export type SkyvernOrganizationPhoneNumberResponse = {
	phone_number_id?: string | null;
	organization_id?: string | null;
	sms_config_id?: string | null;
	phone_number?: string | null;
	provider?: string | null;
	credential_id?: string | null;
	price_cents?: number | null;
	billing_exempt?: boolean | null;
	status?: string | null;
	cancel_at?: string | null;
	quarantined_until?: string | null;
	created_at?: string | null;
	modified_at?: string | null;
	deleted_at?: string | null;
};

/** Compact schedule projection for the org-wide list endpoint. Intentionally omits `backend_schedule_id` — the list view is for browsing schedules in the dashboard, not for managing the underlying execution-backend binding. Callers that need the backend id should fetch the individual schedule via… */
export type SkyvernOrganizationScheduleItem = {
	workflow_schedule_id?: string | null;
	organization_id?: string | null;
	workflow_permanent_id?: string | null;
	workflow_title?: string | null;
	cron_expression?: string | null;
	interval_seconds?: number | null;
	first_fire_at?: string | null;
	run_at?: string | null;
	dispatch_status?: SkyvernOneTimeDispatchStatus | null;
	workflow_run_id?: string | null;
	timezone?: string | null;
	enabled?: boolean | null;
	parameters?: Record<string, SkyvernJsonValue> | null;
	name?: string | null;
	description?: string | null;
	next_run?: string | null;
	created_at?: string | null;
	modified_at?: string | null;
};

export type SkyvernOrganizationScheduleListResponse = {
	schedules?: Array<SkyvernOrganizationScheduleItem> | null;
	total_count?: number | null;
	page?: number | null;
	page_size?: number | null;
};

export type SkyvernOutputParameter = {
	parameter_type?: string | null;
	key?: string | null;
	description?: string | null;
	output_parameter_id?: string | null;
	workflow_id?: string | null;
	created_at?: string | null;
	modified_at?: string | null;
	deleted_at?: string | null;
};

/** DEPRECATED: Use FileParserBlock with file_type=FileType.PDF instead. This block will be removed in a future version. */
export type SkyvernPDFParserBlock = {
	/** Author-facing identifier for a block; unique within a workflow. */
	label?: string | null;
	/** Optional pointer to the next block label when constructing a DAG. Defaults to sequential order when omitted. */
	next_block_label?: string | null;
	block_type?: string | null;
	output_parameter?: SkyvernOutputParameter | null;
	continue_on_failure?: boolean | null;
	model?: Record<string, SkyvernJsonValue> | null;
	disable_cache?: boolean | null;
	ignore_workflow_system_prompt?: boolean | null;
	next_loop_on_failure?: boolean | null;
	file_url?: string | null;
	json_schema?: Record<string, SkyvernJsonValue> | null;
};

/** Response model for password credentials — non-sensitive fields only. SECURITY: Must NEVER include password or TOTP secret. */
export type SkyvernPasswordCredentialResponse = {
	/** The username associated with the credential */
	username?: string | null;
	/** Type of 2FA method used for this credential */
	totp_type?: SkyvernTotpType | null;
	/** Identifier (email or phone number) used to fetch TOTP codes */
	totp_identifier?: string | null;
	/** Whether the stored password credential includes a non-empty TOTP seed. Legacy rows with an unknown value report false until the credential is updated. */
	has_totp?: boolean | null;
};

export type SkyvernPdfFillBlock = {
	/** Author-facing identifier for a block; unique within a workflow. */
	label?: string | null;
	/** Optional pointer to the next block label when constructing a DAG. Defaults to sequential order when omitted. */
	next_block_label?: string | null;
	block_type?: string | null;
	output_parameter?: SkyvernOutputParameter | null;
	continue_on_failure?: boolean | null;
	model?: Record<string, SkyvernJsonValue> | null;
	disable_cache?: boolean | null;
	ignore_workflow_system_prompt?: boolean | null;
	next_loop_on_failure?: boolean | null;
	file_url?: string | null;
	prompt?: string | null;
	payload?:
		| (Record<string, SkyvernJsonValue> | Array<SkyvernJsonValue> | string)
		| null;
	llm_key?: string | null;
	parameters?: Array<
		| SkyvernWorkflowParameter
		| SkyvernContextParameter
		| SkyvernAWSSecretParameter
		| SkyvernAzureSecretParameter
		| SkyvernBitwardenLoginCredentialParameter
		| SkyvernBitwardenSensitiveInformationParameter
		| SkyvernBitwardenCreditCardDataParameter
		| SkyvernOnePasswordCredentialParameter
		| SkyvernAzureVaultCredentialParameter
		| SkyvernOutputParameter
		| SkyvernCredentialParameter
	> | null;
};

export type SkyvernPersistentBrowserType = string;

export type SkyvernPowerBIQueryBlock = {
	/** Author-facing identifier for a block; unique within a workflow. */
	label?: string | null;
	/** Optional pointer to the next block label when constructing a DAG. Defaults to sequential order when omitted. */
	next_block_label?: string | null;
	block_type?: string | null;
	output_parameter?: SkyvernOutputParameter | null;
	continue_on_failure?: boolean | null;
	model?: Record<string, SkyvernJsonValue> | null;
	disable_cache?: boolean | null;
	ignore_workflow_system_prompt?: boolean | null;
	next_loop_on_failure?: boolean | null;
	connection_id?: string | null;
	credential_source?: string | null;
	dataset_id?: string | null;
	query?: string | null;
	max_rows?: number | null;
	parameters?: Array<
		| SkyvernWorkflowParameter
		| SkyvernContextParameter
		| SkyvernAWSSecretParameter
		| SkyvernAzureSecretParameter
		| SkyvernBitwardenLoginCredentialParameter
		| SkyvernBitwardenSensitiveInformationParameter
		| SkyvernBitwardenCreditCardDataParameter
		| SkyvernOnePasswordCredentialParameter
		| SkyvernAzureVaultCredentialParameter
		| SkyvernOutputParameter
		| SkyvernCredentialParameter
	> | null;
};

export type SkyvernPrintPageBlock = {
	/** Author-facing identifier for a block; unique within a workflow. */
	label?: string | null;
	/** Optional pointer to the next block label when constructing a DAG. Defaults to sequential order when omitted. */
	next_block_label?: string | null;
	block_type?: string | null;
	output_parameter?: SkyvernOutputParameter | null;
	continue_on_failure?: boolean | null;
	model?: Record<string, SkyvernJsonValue> | null;
	disable_cache?: boolean | null;
	ignore_workflow_system_prompt?: boolean | null;
	next_loop_on_failure?: boolean | null;
	include_timestamp?: boolean | null;
	custom_filename?: string | null;
	format?: string | null;
	landscape?: boolean | null;
	print_background?: boolean | null;
	parameters?: Array<
		| SkyvernWorkflowParameter
		| SkyvernContextParameter
		| SkyvernAWSSecretParameter
		| SkyvernAzureSecretParameter
		| SkyvernBitwardenLoginCredentialParameter
		| SkyvernBitwardenSensitiveInformationParameter
		| SkyvernBitwardenCreditCardDataParameter
		| SkyvernOnePasswordCredentialParameter
		| SkyvernAzureVaultCredentialParameter
		| SkyvernOutputParameter
		| SkyvernCredentialParameter
	> | null;
};

/** Natural language branch criteria. */
export type SkyvernPromptBranchCriteria = {
	criteria_type?: string | null;
	expression?: string | null;
	description?: string | null;
};

export type SkyvernProxyLocation = string;

export type SkyvernRunActivityExportResponse = {
	rows?: Array<SkyvernRunActivityExportRow> | null;
	next?: string | null;
};

export type SkyvernRunActivityExportRow = {
	workflow_run_id?: string | null;
	created_at?: string | null;
	workflow_permanent_id?: string | null;
	trigger_type?: string | null;
	created_by?: string | null;
	requested_by?: string | null;
	workflow_schedule_id?: string | null;
	retried_from_workflow_run_id?: string | null;
};

export type SkyvernRunEngine = string;

export type SkyvernRunStatus = string;

export type SkyvernRunWebhookReplayResponse = {
	/** Identifier of the run that was replayed */
	run_id?: string | null;
	/** Run type associated with the payload */
	run_type?: string | null;
	/** Webhook URL stored on the original run configuration */
	default_webhook_url?: string | null;
	/** Webhook URL that the replay attempted to reach */
	target_webhook_url?: string | null;
	/** JSON payload that was delivered during the replay attempt */
	payload?: string | null;
	/** Signed headers that were generated for the replay attempt */
	headers?: Record<string, string> | null;
	/** HTTP status code returned by the webhook receiver, if available */
	status_code?: number | null;
	/** Round-trip latency in milliseconds for the replay attempt */
	latency_ms?: number | null;
	/** Always null; the receiver's response body is not returned */
	response_body?: string | null;
	/** Error message if the replay attempt failed */
	error?: string | null;
};

export type SkyvernScriptRunResponse = {
	ai_fallback_triggered?: boolean | null;
	script_id?: string | null;
	script_revision_id?: string | null;
};

/** Response model for secret credentials — non-sensitive fields only. SECURITY: Must NEVER include the secret_value. */
export type SkyvernSecretCredentialResponse = {
	/** Optional label for the stored secret */
	secret_label?: string | null;
};

export type SkyvernSelectOption = {
	label?: string | null;
	value?: string | null;
	index?: number | null;
};

export type SkyvernSendEmailBlock = {
	/** Author-facing identifier for a block; unique within a workflow. */
	label?: string | null;
	/** Optional pointer to the next block label when constructing a DAG. Defaults to sequential order when omitted. */
	next_block_label?: string | null;
	block_type?: string | null;
	output_parameter?: SkyvernOutputParameter | null;
	continue_on_failure?: boolean | null;
	model?: Record<string, SkyvernJsonValue> | null;
	disable_cache?: boolean | null;
	ignore_workflow_system_prompt?: boolean | null;
	next_loop_on_failure?: boolean | null;
	smtp_host?: SkyvernAWSSecretParameter | null;
	smtp_port?: SkyvernAWSSecretParameter | null;
	smtp_username?: SkyvernAWSSecretParameter | null;
	smtp_password?: SkyvernAWSSecretParameter | null;
	sender?: string | null;
	recipients?: Array<string> | null;
	subject?: string | null;
	body?: string | null;
	body_format?: SkyvernEmailBodyFormat | null;
	file_attachments?: Array<string> | null;
	custom_smtp_host?: string | null;
	custom_smtp_port?: number | null;
	custom_smtp_username?: string | null;
	custom_smtp_password?: string | null;
	transport?: SkyvernEmailTransport | null;
	credential_id?: string | null;
	credential_source?: string | null;
	connection_id?: string | null;
	reply_to_message_id?: string | null;
	cc?: Array<string> | null;
	bcc?: Array<string> | null;
};

export type SkyvernSplitPdfBlock = {
	/** Author-facing identifier for a block; unique within a workflow. */
	label?: string | null;
	/** Optional pointer to the next block label when constructing a DAG. Defaults to sequential order when omitted. */
	next_block_label?: string | null;
	block_type?: string | null;
	output_parameter?: SkyvernOutputParameter | null;
	continue_on_failure?: boolean | null;
	model?: Record<string, SkyvernJsonValue> | null;
	disable_cache?: boolean | null;
	ignore_workflow_system_prompt?: boolean | null;
	next_loop_on_failure?: boolean | null;
	file_url?: string | null;
	prompt?: string | null;
	llm_key?: string | null;
	parameters?: Array<
		| SkyvernWorkflowParameter
		| SkyvernContextParameter
		| SkyvernAWSSecretParameter
		| SkyvernAzureSecretParameter
		| SkyvernBitwardenLoginCredentialParameter
		| SkyvernBitwardenSensitiveInformationParameter
		| SkyvernBitwardenCreditCardDataParameter
		| SkyvernOnePasswordCredentialParameter
		| SkyvernAzureVaultCredentialParameter
		| SkyvernOutputParameter
		| SkyvernCredentialParameter
	> | null;
};

export type SkyvernTOTPCode = {
	/** The identifier of the TOTP code. It can be the email address, phone number, or the identifier of the user. */
	totp_identifier?: string | null;
	/** The task_id the totp code is for. It can be the task_id of the task that the TOTP code is for. */
	task_id?: string | null;
	/** The workflow ID the TOTP code is for. It can be the workflow ID of the workflow that the TOTP code is for. */
	workflow_id?: string | null;
	/** The workflow run id that the TOTP code is for. It can be the workflow run id of the workflow run that the TOTP code is for. */
	workflow_run_id?: string | null;
	/** Explicit request marker for strict run-bound delivery. Omit this field to retain legacy behavior. */
	otp_request_id?: string | null;
	/** An optional field. The source of the TOTP code. e.g. email, sms, etc. */
	source?: string | null;
	/** The content of the TOTP code. It can be the email content that contains the TOTP code, or the sms message that contains the TOTP code. Skyvern will automatically extract the TOTP code from the content. */
	content?: string | null;
	/** The timestamp when the TOTP code expires */
	expired_at?: string | null;
	/** Deprecated compatibility field. Skyvern auto-detects the OTP type from content, so this value does not constrain extraction. */
	type?: SkyvernOTPType | null;
	/** The skyvern ID of the TOTP code. */
	totp_code_id?: string | null;
	/** The TOTP code extracted from the content. */
	code?: string | null;
	/** The ID of the organization that the TOTP code is for. */
	organization_id?: string | null;
	/** The timestamp when the TOTP code was created. */
	created_at?: string | null;
	/** The timestamp when the TOTP code was modified. */
	modified_at?: string | null;
	/** The type of the OTP code. */
	otp_type?: SkyvernOTPType | null;
	claimed_by_task_id?: string | null;
	claimed_by_workflow_run_id?: string | null;
	claimed_at?: string | null;
	rejected_at?: string | null;
};

export type SkyvernTaskBlock = {
	/** Author-facing identifier for a block; unique within a workflow. */
	label?: string | null;
	/** Optional pointer to the next block label when constructing a DAG. Defaults to sequential order when omitted. */
	next_block_label?: string | null;
	block_type?: string | null;
	output_parameter?: SkyvernOutputParameter | null;
	continue_on_failure?: boolean | null;
	model?: Record<string, SkyvernJsonValue> | null;
	disable_cache?: boolean | null;
	ignore_workflow_system_prompt?: boolean | null;
	next_loop_on_failure?: boolean | null;
	task_type?: string | null;
	url?: string | null;
	title?: string | null;
	engine?: SkyvernRunEngine | null;
	engine_pinned?: boolean | null;
	complete_criterion?: string | null;
	complete_criterion_is_untrusted?: boolean | null;
	terminate_criterion?: string | null;
	navigation_goal?: string | null;
	data_extraction_goal?: string | null;
	data_schema?:
		| (Record<string, SkyvernJsonValue> | Array<SkyvernJsonValue> | string)
		| null;
	error_code_mapping?: Record<string, string> | null;
	max_retries?: number | null;
	max_steps_per_run?: number | null;
	parameters?: Array<
		| SkyvernWorkflowParameter
		| SkyvernContextParameter
		| SkyvernAWSSecretParameter
		| SkyvernAzureSecretParameter
		| SkyvernBitwardenLoginCredentialParameter
		| SkyvernBitwardenSensitiveInformationParameter
		| SkyvernBitwardenCreditCardDataParameter
		| SkyvernOnePasswordCredentialParameter
		| SkyvernAzureVaultCredentialParameter
		| SkyvernOutputParameter
		| SkyvernCredentialParameter
	> | null;
	complete_on_download?: boolean | null;
	download_suffix?: string | null;
	totp_verification_url?: string | null;
	totp_identifier?: string | null;
	complete_verification?: boolean | null;
	include_action_history_in_verification?: boolean | null;
	download_timeout?: number | null;
	include_extracted_text?: boolean | null;
};

/** Lightweight run-history item backed by the task_runs table. */
export type SkyvernTaskRunListItem = {
	task_run_id?: string | null;
	run_id?: string | null;
	task_run_type?: string | null;
	status?: string | null;
	title?: string | null;
	started_at?: string | null;
	finished_at?: string | null;
	created_at?: string | null;
	workflow_permanent_id?: string | null;
	workflow_deleted?: boolean | null;
	script_run?: boolean | null;
	trigger_type?: SkyvernWorkflowRunTriggerType | null;
	/** ID of the user who started the run */
	created_by?: string | null;
	/** ID of the user who asked Ember to start the run, when Ember started it */
	requested_by?: string | null;
};

export type SkyvernTaskRunRequestOutput = {
	/** The goal or task description for Skyvern to accomplish */
	prompt?: string | null;
	/** The starting URL for the task. If not provided, Skyvern will attempt to determine an appropriate URL */
	url?: string | null;
	/** The engine that powers the agent task. The default value is `skyvern-1.0`, which is good for simple tasks like filling a form, or searching for information on Google. `skyvern-2.0` remains available for existing V2 workflows and explicitly requested V2 task runs. The `openai-cua` engine uses… */
	engine?: SkyvernRunEngine | null;
	/** The title for the task */
	title?: string | null;
	/** Geographic Proxy location to route the browser traffic through. This is only available in Skyvern Cloud. Available geotargeting options: - RESIDENTIAL: the default value. Skyvern Cloud uses a random US residential proxy. - RESIDENTIAL_ES: Spain - RESIDENTIAL_IE: Ireland - RESIDENTIAL_GB: United… */
	proxy_location?:
		| (
				| SkyvernProxyLocation
				| SkyvernGeoTarget
				| Record<string, SkyvernJsonValue>
		  )
		| null;
	/** The schema for data to be extracted from the webpage. If you're looking for consistent data schema being returned by the agent, it's highly recommended to use https://json-schema.org/. */
	data_extraction_schema?:
		| (Record<string, SkyvernJsonValue> | Array<SkyvernJsonValue> | string)
		| null;
	/** Custom mapping of error codes to error messages if Skyvern encounters an error. */
	error_code_mapping?: Record<string, string> | null;
	/** Maximum number of steps the task can take. Task will fail if it exceeds this number. Cautions: a run that takes more steps can cost more, so please set this number to a reasonable value. Contact sales@skyvern.com for custom pricing. */
	max_steps?: number | null;
	/** After a run is finished, send an update to this URL. Refer to https://www.skyvern.com/docs/running-tasks/webhooks-faq for more details. */
	webhook_url?: string | null;
	/** Identifier for the TOTP/2FA/MFA code when the code is pushed to Skyvern. Refer to https://www.skyvern.com/docs/credentials#push-a-code for more details. */
	totp_identifier?: string | null;
	/** Explicit request marker for strict run-bound OTP delivery. This field is accepted only on the otp-bound run endpoint; omit it to retain legacy behavior. */
	otp_request_id?: string | null;
	/** URL that serves TOTP/2FA/MFA codes for Skyvern to use during the workflow run. Refer to https://www.skyvern.com/docs/credentials#let-skyvern-fetch-codes-from-your-endpoint for more details. */
	totp_url?: string | null;
	/** Run the task or workflow in the specific Skyvern browser session. Having a browser session can persist the real-time state of the browser, so that the next run can continue from where the previous run left off. */
	browser_session_id?: string | null;
	/** ID of a browser profile to reuse for this task */
	browser_profile_id?: string | null;
	/** When true, start this run from a fresh, empty browser and ignore any saved browser memory — no memory is read or written. A verified sign-in during the run still updates the credential's saved login. */
	start_fresh_browser?: boolean | null;
	/** Optional model configuration. */
	model?: Record<string, SkyvernJsonValue> | null;
	/** The extra HTTP headers for the requests in browser. */
	extra_http_headers?: Record<string, string> | null;
	/** HTTP headers attached ONLY to the CDP WebSocket handshake when connecting to a remote browser via browser_address. Use this for browser-provider auth (e.g., x-api-key for Skyvern Cloud, Browserless, or similar). These headers are NEVER forwarded to target websites. */
	cdp_connect_headers?: Record<string, string> | null;
	/** Deprecated. Whether to publish a `skyvern-2.0` task as a reusable workflow. For backwards compatibility, this routes the request through the legacy `skyvern-2.0` publish path. Prefer creating reusable workflows through the workflow APIs. */
	publish_workflow?: boolean | null;
	/** Whether to include action history when verifying that the task is complete */
	include_action_history_in_verification?: boolean | null;
	/** The maximum number of scrolls for the post action screenshot. When it's None or 0, it takes the current viewpoint screenshot. */
	max_screenshot_scrolls?: number | null;
	/** The CDP address for the task. */
	browser_address?: string | null;
	/** Whether to run the task with agent or code. Null means use the default. */
	run_with?: string | null;
	/** Ids of files uploaded through `POST /v1/upload_file` to attach to this run. Skyvern deletes an attached file as soon as the run finishes, so there is nothing to clean up afterwards. Reference an attached file by its id anywhere a file URL is accepted (for example in `parameters` or in the… */
	file_ids?: Array<string> | null;
};

export type SkyvernTaskRunResponse = {
	/** Unique identifier for this run. Run ID starts with `tsk_` for task runs and `wr_` for workflow runs. */
	run_id?: string | null;
	/** Current status of the run */
	status?: SkyvernRunStatus | null;
	/** Output data from the run, if any. Format/schema depends on the data extracted by the run. */
	output?:
		| (Record<string, SkyvernJsonValue> | Array<SkyvernJsonValue> | string)
		| null;
	/** List of files downloaded during the run */
	downloaded_files?: Array<SkyvernFileInfo> | null;
	/** URL to the recording of the run */
	recording_url?: string | null;
	/** True when the recording exists but has been archived to cold storage and is not currently accessible. */
	recording_archived?: boolean | null;
	/** List of last n screenshot URLs in reverse chronological order - the first one the list is the latest screenshot. */
	screenshot_urls?: Array<string> | null;
	/** Reason for failure if the run failed or terminated */
	failure_reason?: string | null;
	/** Timestamp when this run was created */
	created_at?: string | null;
	/** Timestamp when this run was last modified */
	modified_at?: string | null;
	/** Timestamp when this run was queued */
	queued_at?: string | null;
	/** Timestamp when this run started execution */
	started_at?: string | null;
	/** Timestamp when this run finished */
	finished_at?: string | null;
	/** URL to the application UI where the run can be viewed */
	app_url?: string | null;
	/** ID of the Skyvern persistent browser session used for this run */
	browser_session_id?: string | null;
	/** ID of the browser profile used for this run */
	browser_profile_id?: string | null;
	/** The maximum number of scrolls for the post action screenshot. When it's None or 0, it takes the current viewpoint screenshot */
	max_screenshot_scrolls?: number | null;
	/** The script run result */
	script_run?: SkyvernScriptRunResponse | null;
	/** The errors for the run */
	errors?: Array<Record<string, SkyvernJsonValue>> | null;
	/** Total number of steps executed in this run */
	step_count?: number | null;
	/** Types of a task run - task_v1, task_v2, openai_cua, anthropic_cua, ui_tars */
	run_type?: string | null;
	/** The original request parameters used to start this task run */
	run_request?: SkyvernTaskRunRequestOutput | null;
};

export type SkyvernTaskV2Block = {
	/** Author-facing identifier for a block; unique within a workflow. */
	label?: string | null;
	/** Optional pointer to the next block label when constructing a DAG. Defaults to sequential order when omitted. */
	next_block_label?: string | null;
	block_type?: string | null;
	output_parameter?: SkyvernOutputParameter | null;
	continue_on_failure?: boolean | null;
	model?: Record<string, SkyvernJsonValue> | null;
	disable_cache?: boolean | null;
	ignore_workflow_system_prompt?: boolean | null;
	next_loop_on_failure?: boolean | null;
	prompt?: string | null;
	url?: string | null;
	totp_verification_url?: string | null;
	totp_identifier?: string | null;
	max_iterations?: number | null;
	max_steps?: number | null;
};

export type SkyvernTerminateBlock = {
	/** Author-facing identifier for a block; unique within a workflow. */
	label?: string | null;
	/** Optional pointer to the next block label when constructing a DAG. Defaults to sequential order when omitted. */
	next_block_label?: string | null;
	block_type?: string | null;
	output_parameter?: SkyvernOutputParameter | null;
	continue_on_failure?: boolean | null;
	model?: Record<string, SkyvernJsonValue> | null;
	disable_cache?: boolean | null;
	ignore_workflow_system_prompt?: boolean | null;
	next_loop_on_failure?: boolean | null;
	reason?: string | null;
	error_code?: string | null;
};

export type SkyvernTextPromptBlock = {
	/** Author-facing identifier for a block; unique within a workflow. */
	label?: string | null;
	/** Optional pointer to the next block label when constructing a DAG. Defaults to sequential order when omitted. */
	next_block_label?: string | null;
	block_type?: string | null;
	output_parameter?: SkyvernOutputParameter | null;
	continue_on_failure?: boolean | null;
	model?: Record<string, SkyvernJsonValue> | null;
	disable_cache?: boolean | null;
	ignore_workflow_system_prompt?: boolean | null;
	next_loop_on_failure?: boolean | null;
	llm_key?: string | null;
	prompt?: string | null;
	parameters?: Array<
		| SkyvernWorkflowParameter
		| SkyvernContextParameter
		| SkyvernAWSSecretParameter
		| SkyvernAzureSecretParameter
		| SkyvernBitwardenLoginCredentialParameter
		| SkyvernBitwardenSensitiveInformationParameter
		| SkyvernBitwardenCreditCardDataParameter
		| SkyvernOnePasswordCredentialParameter
		| SkyvernAzureVaultCredentialParameter
		| SkyvernOutputParameter
		| SkyvernCredentialParameter
	> | null;
	json_schema?: Record<string, SkyvernJsonValue> | null;
};

export type SkyvernThought = {
	thought_id?: string | null;
	task_id?: string | null;
	organization_id?: string | null;
	workflow_run_id?: string | null;
	workflow_run_block_id?: string | null;
	workflow_id?: string | null;
	workflow_permanent_id?: string | null;
	user_input?: string | null;
	observation?: string | null;
	thought?: string | null;
	answer?: string | null;
	thought_type?: SkyvernThoughtType | null;
	thought_scenario?: SkyvernThoughtScenario | null;
	output?: Record<string, SkyvernJsonValue> | null;
	input_token_count?: number | null;
	output_token_count?: number | null;
	reasoning_token_count?: number | null;
	cached_token_count?: number | null;
	thought_cost?: number | null;
	last_llm_model?: string | null;
	created_at?: string | null;
	modified_at?: string | null;
};

/** Scenario in which a thought was generated. Note: Stored as VARCHAR in the database (not a PostgreSQL ENUM), so new values can be added without database migrations. See observer_thoughts.observer_thought_scenario column. */
export type SkyvernThoughtScenario = string;

/** Type of thought recorded during task execution. Note: Stored as VARCHAR in the database (not a PostgreSQL ENUM), so new values can be added without database migrations. See observer_thoughts.observer_thought_type column. */
export type SkyvernThoughtType = string;

/** Type of 2FA/TOTP method used. */
export type SkyvernTotpType = string;

export type SkyvernTwilioCredentialResponse = {
	credential?: SkyvernTwilioCredentialSafe | null;
};

export type SkyvernTwilioCredentialSafe = {
	account_sid?: string | null;
	api_key_sid?: string | null;
	has_api_key_secret?: boolean | null;
	has_auth_token?: boolean | null;
};

export type SkyvernTwilioPhoneNumberInfo = {
	sid?: string | null;
	phone_number?: string | null;
	friendly_name?: string | null;
	sms_capable?: boolean | null;
	current_sms_url?: string | null;
	enabled?: boolean | null;
	phone_number_id?: string | null;
};

export type SkyvernUploadFileResponse = {
	/** S3 URI where the file was uploaded */
	s3_uri?: string | null;
	/** Presigned URL to access the uploaded file */
	presigned_url?: string | null;
	/** Identifier for this upload. Pass it to DELETE /v1/files/{file_id} to delete the file. */
	file_id?: string | null;
	/** When the file will be deleted, if a retention_days was supplied. Null means the file has no expiry of its own and follows the organization's data retention policy. */
	expires_at?: string | null;
};

export type SkyvernUploadToS3Block = {
	/** Author-facing identifier for a block; unique within a workflow. */
	label?: string | null;
	/** Optional pointer to the next block label when constructing a DAG. Defaults to sequential order when omitted. */
	next_block_label?: string | null;
	block_type?: string | null;
	output_parameter?: SkyvernOutputParameter | null;
	continue_on_failure?: boolean | null;
	model?: Record<string, SkyvernJsonValue> | null;
	disable_cache?: boolean | null;
	ignore_workflow_system_prompt?: boolean | null;
	next_loop_on_failure?: boolean | null;
	path?: string | null;
};

export type SkyvernUrlBlock = {
	/** Author-facing identifier for a block; unique within a workflow. */
	label?: string | null;
	/** Optional pointer to the next block label when constructing a DAG. Defaults to sequential order when omitted. */
	next_block_label?: string | null;
	block_type?: string | null;
	output_parameter?: SkyvernOutputParameter | null;
	continue_on_failure?: boolean | null;
	model?: Record<string, SkyvernJsonValue> | null;
	disable_cache?: boolean | null;
	ignore_workflow_system_prompt?: boolean | null;
	next_loop_on_failure?: boolean | null;
	task_type?: string | null;
	url?: string | null;
	title?: string | null;
	engine?: SkyvernRunEngine | null;
	engine_pinned?: boolean | null;
	complete_criterion?: string | null;
	complete_criterion_is_untrusted?: boolean | null;
	terminate_criterion?: string | null;
	navigation_goal?: string | null;
	data_extraction_goal?: string | null;
	data_schema?:
		| (Record<string, SkyvernJsonValue> | Array<SkyvernJsonValue> | string)
		| null;
	error_code_mapping?: Record<string, string> | null;
	max_retries?: number | null;
	max_steps_per_run?: number | null;
	parameters?: Array<
		| SkyvernWorkflowParameter
		| SkyvernContextParameter
		| SkyvernAWSSecretParameter
		| SkyvernAzureSecretParameter
		| SkyvernBitwardenLoginCredentialParameter
		| SkyvernBitwardenSensitiveInformationParameter
		| SkyvernBitwardenCreditCardDataParameter
		| SkyvernOnePasswordCredentialParameter
		| SkyvernAzureVaultCredentialParameter
		| SkyvernOutputParameter
		| SkyvernCredentialParameter
	> | null;
	complete_on_download?: boolean | null;
	download_suffix?: string | null;
	totp_verification_url?: string | null;
	totp_identifier?: string | null;
	complete_verification?: boolean | null;
	include_action_history_in_verification?: boolean | null;
	download_timeout?: number | null;
	include_extracted_text?: boolean | null;
};

export type SkyvernUserDefinedError = {
	error_code?: string | null;
	reasoning?: string | null;
	confidence_float?: number | null;
	error_type?: string | null;
};

export type SkyvernValidationBlock = {
	/** Author-facing identifier for a block; unique within a workflow. */
	label?: string | null;
	/** Optional pointer to the next block label when constructing a DAG. Defaults to sequential order when omitted. */
	next_block_label?: string | null;
	block_type?: string | null;
	output_parameter?: SkyvernOutputParameter | null;
	continue_on_failure?: boolean | null;
	model?: Record<string, SkyvernJsonValue> | null;
	disable_cache?: boolean | null;
	ignore_workflow_system_prompt?: boolean | null;
	next_loop_on_failure?: boolean | null;
	task_type?: string | null;
	url?: string | null;
	title?: string | null;
	engine?: SkyvernRunEngine | null;
	engine_pinned?: boolean | null;
	complete_criterion?: string | null;
	complete_criterion_is_untrusted?: boolean | null;
	terminate_criterion?: string | null;
	navigation_goal?: string | null;
	data_extraction_goal?: string | null;
	data_schema?:
		| (Record<string, SkyvernJsonValue> | Array<SkyvernJsonValue> | string)
		| null;
	error_code_mapping?: Record<string, string> | null;
	max_retries?: number | null;
	max_steps_per_run?: number | null;
	parameters?: Array<
		| SkyvernWorkflowParameter
		| SkyvernContextParameter
		| SkyvernAWSSecretParameter
		| SkyvernAzureSecretParameter
		| SkyvernBitwardenLoginCredentialParameter
		| SkyvernBitwardenSensitiveInformationParameter
		| SkyvernBitwardenCreditCardDataParameter
		| SkyvernOnePasswordCredentialParameter
		| SkyvernAzureVaultCredentialParameter
		| SkyvernOutputParameter
		| SkyvernCredentialParameter
	> | null;
	complete_on_download?: boolean | null;
	download_suffix?: string | null;
	totp_verification_url?: string | null;
	totp_identifier?: string | null;
	complete_verification?: boolean | null;
	include_action_history_in_verification?: boolean | null;
	download_timeout?: number | null;
	include_extracted_text?: boolean | null;
	without_page_information?: boolean | null;
};

export type SkyvernWaitBlock = {
	/** Author-facing identifier for a block; unique within a workflow. */
	label?: string | null;
	/** Optional pointer to the next block label when constructing a DAG. Defaults to sequential order when omitted. */
	next_block_label?: string | null;
	block_type?: string | null;
	output_parameter?: SkyvernOutputParameter | null;
	continue_on_failure?: boolean | null;
	model?: Record<string, SkyvernJsonValue> | null;
	disable_cache?: boolean | null;
	ignore_workflow_system_prompt?: boolean | null;
	next_loop_on_failure?: boolean | null;
	wait_sec?: number | null;
	parameters?: Array<
		| SkyvernWorkflowParameter
		| SkyvernContextParameter
		| SkyvernAWSSecretParameter
		| SkyvernAzureSecretParameter
		| SkyvernBitwardenLoginCredentialParameter
		| SkyvernBitwardenSensitiveInformationParameter
		| SkyvernBitwardenCreditCardDataParameter
		| SkyvernOnePasswordCredentialParameter
		| SkyvernAzureVaultCredentialParameter
		| SkyvernOutputParameter
		| SkyvernCredentialParameter
	> | null;
};

export type SkyvernWebSearchBlock = {
	/** Author-facing identifier for a block; unique within a workflow. */
	label?: string | null;
	/** Optional pointer to the next block label when constructing a DAG. Defaults to sequential order when omitted. */
	next_block_label?: string | null;
	block_type?: string | null;
	output_parameter?: SkyvernOutputParameter | null;
	continue_on_failure?: boolean | null;
	model?: Record<string, SkyvernJsonValue> | null;
	disable_cache?: boolean | null;
	ignore_workflow_system_prompt?: boolean | null;
	next_loop_on_failure?: boolean | null;
	query?: string | null;
	provider?: string | null;
	num_results?: number | null;
	/** Deprecated. Use error_code_mapping. */
	no_results_error_code?: string | null;
	/** Deprecated. Use error_code_mapping. */
	no_match_error_code?: string | null;
	error_code_mapping?: Record<string, string> | null;
	prompt?: string | null;
	json_schema?: Record<string, SkyvernJsonValue> | null;
	parameters?: Array<
		| SkyvernWorkflowParameter
		| SkyvernContextParameter
		| SkyvernAWSSecretParameter
		| SkyvernAzureSecretParameter
		| SkyvernBitwardenLoginCredentialParameter
		| SkyvernBitwardenSensitiveInformationParameter
		| SkyvernBitwardenCreditCardDataParameter
		| SkyvernOnePasswordCredentialParameter
		| SkyvernAzureVaultCredentialParameter
		| SkyvernOutputParameter
		| SkyvernCredentialParameter
	> | null;
};

/** Loop block driven by a runtime condition. Iterates while ``condition`` evaluates truthy. Top-of-loop semantics: the condition is evaluated *before* each iteration (including the first). If the condition is false on the first check, the body never runs and the block returns success with an empty… */
export type SkyvernWhileLoopBlock = {
	/** Author-facing identifier for a block; unique within a workflow. */
	label?: string | null;
	/** Optional pointer to the next block label when constructing a DAG. Defaults to sequential order when omitted. */
	next_block_label?: string | null;
	block_type?: string | null;
	output_parameter?: SkyvernOutputParameter | null;
	continue_on_failure?: boolean | null;
	model?: Record<string, SkyvernJsonValue> | null;
	disable_cache?: boolean | null;
	ignore_workflow_system_prompt?: boolean | null;
	next_loop_on_failure?: boolean | null;
	loop_blocks?: Array<
		| SkyvernConditionalBlock
		| SkyvernForLoopBlock
		| SkyvernWhileLoopBlock
		| SkyvernTaskBlock
		| SkyvernCodeBlock
		| SkyvernTextPromptBlock
		| SkyvernDownloadToS3Block
		| SkyvernUploadToS3Block
		| SkyvernSendEmailBlock
		| SkyvernFileParserBlock
		| SkyvernPDFParserBlock
		| SkyvernValidationBlock
		| SkyvernActionBlock
		| SkyvernNavigationBlock
		| SkyvernExtractionBlock
		| SkyvernLoginBlock
		| SkyvernWaitBlock
		| SkyvernHumanInteractionBlock
		| SkyvernFileDownloadBlock
		| SkyvernUrlBlock
		| SkyvernTaskV2Block
		| SkyvernFileUploadBlock
		| SkyvernHttpRequestBlock
		| SkyvernWebSearchBlock
		| SkyvernPrintPageBlock
		| SkyvernWorkflowTriggerBlock
		| SkyvernGoogleSheetsReadBlock
		| SkyvernEmailInboxBlock
		| SkyvernGoogleSheetsWriteBlock
		| SkyvernPowerBIQueryBlock
		| SkyvernIntegrationActionBlock
		| SkyvernPdfFillBlock
		| SkyvernSplitPdfBlock
		| SkyvernDataExportBlock
		| SkyvernTerminateBlock
		| SkyvernAgentStepBlock
		| SkyvernComputerUseBlock
	> | null;
	condition?: (SkyvernJinjaBranchCriteria | SkyvernPromptBranchCriteria) | null;
};

export type SkyvernWorkflow = {
	workflow_id?: string | null;
	organization_id?: string | null;
	title?: string | null;
	workflow_permanent_id?: string | null;
	version?: number | null;
	is_saved_task?: boolean | null;
	is_template?: boolean | null;
	description?: string | null;
	workflow_definition?: SkyvernWorkflowDefinition | null;
	proxy_location?:
		| (
				| SkyvernProxyLocation
				| SkyvernGeoTarget
				| Record<string, SkyvernJsonValue>
		  )
		| null;
	webhook_callback_url?: string | null;
	totp_verification_url?: string | null;
	totp_identifier?: string | null;
	persist_browser_session?: boolean | null;
	reuse_browser_session?: boolean | null;
	mask_secrets?: boolean | null;
	pin_saved_session_ip?: boolean | null;
	browser_profile_id?: string | null;
	browser_profile_key?: string | null;
	model?: Record<string, SkyvernJsonValue> | null;
	status?: SkyvernWorkflowStatus | null;
	max_screenshot_scrolls?: number | null;
	max_elapsed_time_minutes?: number | null;
	extra_http_headers?: Record<string, string> | null;
	cdp_connect_headers?: Record<string, string> | null;
	run_with?: string | null;
	browser_type?: string | null;
	ai_fallback?: boolean | null;
	cache_key?: string | null;
	adaptive_caching?: boolean | null;
	enable_self_healing?: boolean | null;
	code_version?: number | null;
	generate_script_on_terminal?: boolean | null;
	run_sequentially?: boolean | null;
	sequential_key?: string | null;
	folder_id?: string | null;
	import_error?: string | null;
	/** Who created this version: a user ID, or `copilot` when Ember did. `copilot` means Ember; `copilot_test` marks a draft Ember saved to test a build. */
	created_by?: string | null;
	/** Who last edited this version: a user ID, or `copilot`. `copilot` means Ember. */
	edited_by?: string | null;
	/** Which surface wrote this version: ui, copilot (Ember), mcp, cli, api, or internal. Null before tracking began. */
	build_source?: SkyvernWorkflowBuildSource | null;
	/** Deprecated: same value as `ember_authored`. */
	copilot_authored?: boolean | null;
	/** The engine a task block with no `engine` set runs on in this agent, or null when engine routing decides it. Populated by the detail endpoint only. */
	effective_default_engine?: SkyvernRunEngine | null;
	/** Who created the agent's first version. `copilot` means Ember. Populated by the list and detail endpoints only. */
	original_created_by?: string | null;
	/** When the agent's first version was created. Populated by the list endpoint only. */
	original_created_at?: string | null;
	created_at?: string | null;
	modified_at?: string | null;
	deleted_at?: string | null;
	/** Alias of `workflow_permanent_id` — the stable agent identifier (starts with `wpid_`). */
	agent_id?: string | null;
	/** True when Ember wrote any version of this agent. Populated by the detail endpoint only. */
	ember_authored?: boolean | null;
};

/** Which surface wrote a workflow version. - ui: the Skyvern app - copilot: Ember, Skyvern's agent builder (the value keeps the old name) - mcp: a first-party MCP client - cli: the Skyvern CLI - api: any other API or SDK caller - internal: a workflow Skyvern creates for its own runs (task v2,… */
export type SkyvernWorkflowBuildSource = string;

export type SkyvernWorkflowDefinition = {
	version?: number | null;
	parameters?: Array<
		| SkyvernWorkflowParameter
		| SkyvernContextParameter
		| SkyvernAWSSecretParameter
		| SkyvernAzureSecretParameter
		| SkyvernBitwardenLoginCredentialParameter
		| SkyvernBitwardenSensitiveInformationParameter
		| SkyvernBitwardenCreditCardDataParameter
		| SkyvernOnePasswordCredentialParameter
		| SkyvernAzureVaultCredentialParameter
		| SkyvernOutputParameter
		| SkyvernCredentialParameter
	> | null;
	blocks?: Array<
		| SkyvernConditionalBlock
		| SkyvernForLoopBlock
		| SkyvernWhileLoopBlock
		| SkyvernTaskBlock
		| SkyvernCodeBlock
		| SkyvernTextPromptBlock
		| SkyvernDownloadToS3Block
		| SkyvernUploadToS3Block
		| SkyvernSendEmailBlock
		| SkyvernFileParserBlock
		| SkyvernPDFParserBlock
		| SkyvernValidationBlock
		| SkyvernActionBlock
		| SkyvernNavigationBlock
		| SkyvernExtractionBlock
		| SkyvernLoginBlock
		| SkyvernWaitBlock
		| SkyvernHumanInteractionBlock
		| SkyvernFileDownloadBlock
		| SkyvernUrlBlock
		| SkyvernTaskV2Block
		| SkyvernFileUploadBlock
		| SkyvernHttpRequestBlock
		| SkyvernWebSearchBlock
		| SkyvernPrintPageBlock
		| SkyvernWorkflowTriggerBlock
		| SkyvernGoogleSheetsReadBlock
		| SkyvernEmailInboxBlock
		| SkyvernGoogleSheetsWriteBlock
		| SkyvernPowerBIQueryBlock
		| SkyvernIntegrationActionBlock
		| SkyvernPdfFillBlock
		| SkyvernSplitPdfBlock
		| SkyvernDataExportBlock
		| SkyvernTerminateBlock
		| SkyvernAgentStepBlock
		| SkyvernComputerUseBlock
	> | null;
	finally_block_label?: string | null;
	error_code_mapping?: Record<string, string> | null;
	/** Optional policy for retrying eligible terminal workflow runs */
	retry_policy?: SkyvernWorkflowRetryPolicy | null;
	workflow_system_prompt?: string | null;
	/** Ember-managed: what a run of this workflow must produce, graded at run finalization. Derived from the request when a workflow is accepted; not intended to be authored by hand. */
	completion_contract?: Record<string, SkyvernJsonValue> | null;
	/** Settings applied to every browser this workflow version creates. */
	browser_settings?: SkyvernBrowserSettings | null;
};

export type SkyvernWorkflowParameter = {
	parameter_type?: string | null;
	key?: string | null;
	description?: string | null;
	workflow_parameter_id?: string | null;
	workflow_parameter_type?: SkyvernWorkflowParameterType | null;
	workflow_id?: string | null;
	default_value?:
		| (
				| string
				| number
				| boolean
				| Record<string, SkyvernJsonValue>
				| Array<SkyvernJsonValue>
		  )
		| null;
	sensitivity?: SkyvernWorkflowParameterSensitivity | null;
	created_at?: string | null;
	modified_at?: string | null;
	deleted_at?: string | null;
};

export type SkyvernWorkflowParameterSensitivity = string;

export type SkyvernWorkflowParameterType = string;

export type SkyvernWorkflowRetryPolicy = {
	/** Maximum number of retries after the initial attempt */
	max_retries?: number | null;
	/** Fixed delay before the next attempt, in seconds */
	delay_seconds?: number | null;
	/** Whether to send a webhook for every attempt or only the final attempt */
	webhook_on_retry?: string | null;
	/** Terminal status rules that enable retries */
	retry_on?: Array<SkyvernWorkflowRetryRule> | null;
};

export type SkyvernWorkflowRetryRule = {
	/** Terminal status that triggers a retry rule; canceled is accepted for forward compatibility, but a canceled run never retries in the current runtime, including explicit API/UI cancels. */
	status?: string | null;
	/** Optional error codes. The rule matches when any listed code is present. */
	error_codes?: Array<string> | null;
};

export type SkyvernWorkflowRun = {
	workflow_run_id?: string | null;
	workflow_id?: string | null;
	workflow_permanent_id?: string | null;
	organization_id?: string | null;
	browser_session_id?: string | null;
	browser_profile_id?: string | null;
	browser_seed_source?: SkyvernBrowserSeedSource | null;
	browser_sink_profile_id?: string | null;
	start_fresh_browser?: boolean | null;
	reuse_browser_session?: boolean | null;
	debug_session_id?: string | null;
	status?: SkyvernWorkflowRunStatus | null;
	/** One-based number of the current workflow run attempt */
	attempt?: number | null;
	/** Whether another attempt is scheduled for this workflow run */
	retry_pending?: boolean | null;
	/** Timestamp when the next workflow run attempt is scheduled */
	next_attempt_at?: string | null;
	/** Attempts recorded for this workflow run */
	attempts?: Array<SkyvernWorkflowRunAttempt> | null;
	extra_http_headers?: Record<string, string> | null;
	cdp_connect_headers?: Record<string, string> | null;
	proxy_location?:
		| (
				| SkyvernProxyLocation
				| SkyvernGeoTarget
				| Record<string, SkyvernJsonValue>
		  )
		| null;
	webhook_callback_url?: string | null;
	webhook_failure_reason?: string | null;
	totp_verification_url?: string | null;
	totp_identifier?: string | null;
	failure_reason?: string | null;
	failure_category?: Array<Record<string, SkyvernJsonValue>> | null;
	retried_from_workflow_run_id?: string | null;
	fallback_attempt?: number | null;
	parent_workflow_run_id?: string | null;
	workflow_title?: string | null;
	max_screenshot_scrolls?: number | null;
	max_elapsed_time_minutes?: number | null;
	browser_address?: string | null;
	run_with?: string | null;
	browser_type?: string | null;
	/** Browser settings copied from the workflow version when the run was created */
	browser_settings?: SkyvernBrowserSettings | null;
	browser_settings_receipt?: SkyvernBrowserSettingsReceipt | null;
	script_run?: SkyvernScriptRunResponse | null;
	job_id?: string | null;
	depends_on_workflow_run_id?: string | null;
	sequential_key?: string | null;
	sequential_credential_id?: string | null;
	ai_fallback?: boolean | null;
	code_gen?: boolean | null;
	trigger_type?: SkyvernWorkflowRunTriggerType | null;
	workflow_schedule_id?: string | null;
	ignore_inherited_workflow_system_prompt?: boolean | null;
	/** Deprecated: same value as `ember_session_id`. */
	copilot_session_id?: string | null;
	/** ID of the user who started the run, or `copilot`. `copilot` means Ember. */
	created_by?: string | null;
	credits_used?: number | null;
	cached_credits_used?: number | null;
	queued_at?: string | null;
	started_at?: string | null;
	finished_at?: string | null;
	created_at?: string | null;
	modified_at?: string | null;
	/** ID of the Ember chat that started this run, or null. */
	ember_session_id?: string | null;
};

export type SkyvernWorkflowRunAttempt = {
	/** One-based number of this workflow run attempt */
	attempt_number?: number | null;
	/** Status of this workflow run attempt */
	status?: SkyvernRunStatus | null;
	/** Reason for failure, if the attempt failed */
	failure_reason?: string | null;
	/** Error codes reported by this attempt */
	error_codes?: Array<string> | null;
	/** Timestamp when this attempt started */
	started_at?: string | null;
	/** Timestamp when this attempt finished */
	finished_at?: string | null;
	/** Retry decision recorded for this attempt */
	retry_decision?: string | null;
	/** Reason recorded for the retry decision */
	decision_reason?: string | null;
	/** Timestamp when the next attempt is scheduled */
	next_attempt_at?: string | null;
	/** Timestamp when the webhook for this attempt was sent */
	webhook_sent_at?: string | null;
};

export type SkyvernWorkflowRunBlock = {
	workflow_run_block_id?: string | null;
	block_workflow_run_id?: string | null;
	workflow_run_id?: string | null;
	attempt_number?: number | null;
	organization_id?: string | null;
	description?: string | null;
	parent_workflow_run_block_id?: string | null;
	block_type?: SkyvernBlockType | null;
	label?: string | null;
	status?: string | null;
	output?:
		| (Record<string, SkyvernJsonValue> | Array<SkyvernJsonValue> | string)
		| null;
	continue_on_failure?: boolean | null;
	failure_reason?: string | null;
	error_codes?: Array<string> | null;
	engine?: SkyvernRunEngine | null;
	task_id?: string | null;
	url?: string | null;
	final_url?: string | null;
	finish_reason?: string | null;
	navigation_goal?: string | null;
	navigation_payload?:
		| (Record<string, SkyvernJsonValue> | Array<SkyvernJsonValue> | string)
		| null;
	data_extraction_goal?: string | null;
	data_schema?:
		| (Record<string, SkyvernJsonValue> | Array<SkyvernJsonValue> | string)
		| null;
	terminate_criterion?: string | null;
	complete_criterion?: string | null;
	actions?: Array<SkyvernAction> | null;
	created_at?: string | null;
	modified_at?: string | null;
	include_action_history_in_verification?: boolean | null;
	include_extracted_text?: boolean | null;
	duration?: number | null;
	loop_values?: Array<SkyvernJsonValue> | null;
	current_value?: string | null;
	current_index?: number | null;
	recipients?: Array<string> | null;
	attachments?: Array<string> | null;
	subject?: string | null;
	body?: string | null;
	prompt?: string | null;
	instructions?: string | null;
	positive_descriptor?: string | null;
	negative_descriptor?: string | null;
	executed_branch_id?: string | null;
	executed_branch_expression?: string | null;
	executed_branch_result?: boolean | null;
	executed_branch_next_block?: string | null;
	script_run?: SkyvernScriptRunResponse | null;
	downloaded_file_count?: number | null;
};

export type SkyvernWorkflowRunRequestOutput = {
	/** ID of the agent to run. Starts with `wpid_`. `workflow_id` is accepted as an alias. */
	workflow_id?: string | null;
	/** Parameters to pass to the workflow */
	parameters?: Record<string, SkyvernJsonValue> | null;
	/** The title for this workflow run */
	title?: string | null;
	/** Geographic Proxy location to route the browser traffic through. This is only available in Skyvern Cloud. Available geotargeting options: - RESIDENTIAL: the default value. Skyvern Cloud uses a random US residential proxy. - RESIDENTIAL_ES: Spain - RESIDENTIAL_IE: Ireland - RESIDENTIAL_GB: United… */
	proxy_location?:
		| (
				| SkyvernProxyLocation
				| SkyvernGeoTarget
				| Record<string, SkyvernJsonValue>
		  )
		| null;
	/** URL to send workflow status updates to after a run is finished. Refer to https://www.skyvern.com/docs/running-tasks/webhooks-faq for webhook questions. */
	webhook_url?: string | null;
	/** URL that serves TOTP/2FA/MFA codes for Skyvern to use during the workflow run. Refer to https://www.skyvern.com/docs/credentials#let-skyvern-fetch-codes-from-your-endpoint for more details. */
	totp_url?: string | null;
	/** Identifier for the TOTP/2FA/MFA code when the code is pushed to Skyvern. Refer to https://www.skyvern.com/docs/credentials#push-a-code for more details. */
	totp_identifier?: string | null;
	/** Explicit request marker for strict run-bound OTP delivery. This field is accepted only on the otp-bound run endpoint; omit it to retain legacy behavior. */
	otp_request_id?: string | null;
	/** ID of a Skyvern browser session to reuse, having it continue from the current screen state */
	browser_session_id?: string | null;
	/** Override whether this run reuses the workflow's managed browser session. Null inherits the workflow setting. Without login credentials, a browser profile key, or a sequential key, reuse is workflow-scoped: every run shares one browser and its signed-in state, so treat the workflow as single-account. */
	reuse_browser_session?: boolean | null;
	/** ID of a browser profile to reuse for this workflow run */
	browser_profile_id?: string | null;
	/** When true, start this run from a fresh, empty browser and ignore any saved browser memory — no memory is read or written. A verified sign-in during the run still updates the credential's saved login. */
	start_fresh_browser?: boolean | null;
	/** The maximum number of scrolls for the post action screenshot. When it's None or 0, it takes the current viewpoint screenshot. */
	max_screenshot_scrolls?: number | null;
	/** Timeout this workflow run after the configured elapsed runtime in minutes. When omitted, the platform default is 240 minutes. The maximum configurable value is 480 minutes. */
	max_elapsed_time_minutes?: number | null;
	/** The extra HTTP headers for the requests in browser. */
	extra_http_headers?: Record<string, string> | null;
	/** HTTP headers attached ONLY to the CDP WebSocket handshake when connecting to a remote browser via browser_address. Use this for browser-provider auth (e.g., x-api-key for Skyvern Cloud, Browserless, or similar). These headers are NEVER forwarded to target websites. */
	cdp_connect_headers?: Record<string, string> | null;
	/** The CDP address for the workflow run. */
	browser_address?: string | null;
	/** Whether to fallback to AI if the workflow run fails. */
	ai_fallback?: boolean | null;
	/** Whether to run the workflow with agent or code. Null inherits from the workflow setting. */
	run_with?: string | null;
	/** Browser engine for this run, one of the supported browser types (e.g. msedge, chrome, stealth-chromium). Overrides the workflow-level setting. Null inherits from the workflow. */
	browser_type?: string | null;
	/** String key/value metadata to attach to this workflow run for analytics tag filtering. */
	run_metadata?: Record<string, string> | null;
	/** Ids of files uploaded through `POST /v1/upload_file` to attach to this run. Skyvern deletes an attached file as soon as the run finishes, so there is nothing to clean up afterwards. Reference an attached file by its id anywhere a file URL is accepted (for example in `parameters` or in the… */
	file_ids?: Array<string> | null;
};

export type SkyvernWorkflowRunResponse = {
	/** Unique identifier for this run. Run ID starts with `tsk_` for task runs and `wr_` for workflow runs. */
	run_id?: string | null;
	/** Current status of the run */
	status?: SkyvernRunStatus | null;
	/** Output data from the run, if any. Format/schema depends on the data extracted by the run. */
	output?:
		| (Record<string, SkyvernJsonValue> | Array<SkyvernJsonValue> | string)
		| null;
	/** List of files downloaded during the run */
	downloaded_files?: Array<SkyvernFileInfo> | null;
	/** URL to the recording of the run */
	recording_url?: string | null;
	/** True when the recording exists but has been archived to cold storage and is not currently accessible. */
	recording_archived?: boolean | null;
	/** List of last n screenshot URLs in reverse chronological order - the first one the list is the latest screenshot. */
	screenshot_urls?: Array<string> | null;
	/** Reason for failure if the run failed or terminated */
	failure_reason?: string | null;
	/** Timestamp when this run was created */
	created_at?: string | null;
	/** Timestamp when this run was last modified */
	modified_at?: string | null;
	/** Timestamp when this run was queued */
	queued_at?: string | null;
	/** Timestamp when this run started execution */
	started_at?: string | null;
	/** Timestamp when this run finished */
	finished_at?: string | null;
	/** URL to the application UI where the run can be viewed */
	app_url?: string | null;
	/** ID of the Skyvern persistent browser session used for this run */
	browser_session_id?: string | null;
	/** ID of the browser profile used for this run */
	browser_profile_id?: string | null;
	/** The maximum number of scrolls for the post action screenshot. When it's None or 0, it takes the current viewpoint screenshot */
	max_screenshot_scrolls?: number | null;
	/** The script run result */
	script_run?: SkyvernScriptRunResponse | null;
	/** The errors for the run */
	errors?: Array<Record<string, SkyvernJsonValue>> | null;
	/** Total number of steps executed in this run */
	step_count?: number | null;
	/** Type of run - always workflow_run for workflow runs */
	run_type?: string | null;
	/** One-based number of the current workflow run attempt */
	attempt?: number | null;
	/** Whether another attempt is scheduled for this workflow run */
	retry_pending?: boolean | null;
	/** Timestamp when the next workflow run attempt is scheduled */
	next_attempt_at?: string | null;
	/** Attempts recorded for this workflow run */
	attempts?: Array<SkyvernWorkflowRunAttempt> | null;
	/** Whether the workflow run was executed with agent or code */
	run_with?: string | null;
	/** Whether to fallback to AI if code run fails. */
	ai_fallback?: boolean | null;
	/** ID of the cached script used for this workflow run, if any. */
	script_id?: string | null;
	/** Which layer of the seed-precedence chain seeded this run's browser (provenance). */
	browser_seed_source?: SkyvernBrowserSeedSource | null;
	/** The timezone the run's browser reported against the one its workflow version requested. Null when the version requests no browser settings or the browser has not been measured yet. */
	browser_settings_receipt?: SkyvernBrowserSettingsReceipt | null;
	/** The original request parameters used to start this workflow run */
	run_request?: SkyvernWorkflowRunRequestOutput | null;
};

export type SkyvernWorkflowRunStatus = string;

export type SkyvernWorkflowRunTimeline = {
	type?: SkyvernWorkflowRunTimelineType | null;
	attempt?: number | null;
	block?: SkyvernWorkflowRunBlock | null;
	thought?: SkyvernThought | null;
	children?: Array<SkyvernWorkflowRunTimeline> | null;
	created_at?: string | null;
	modified_at?: string | null;
};

export type SkyvernWorkflowRunTimelineType = string;

/** How a workflow run was initiated. - manual: User clicked "Run" in the UI - mcp: First-party MCP client or Skyvern CLI request - api: Direct API call to the run endpoint - scheduled: Triggered by a cron schedule - webhook: Triggered by an external system via the webhook endpoint - event:… */
export type SkyvernWorkflowRunTriggerType = string;

export type SkyvernWorkflowSchedule = {
	workflow_schedule_id?: string | null;
	organization_id?: string | null;
	workflow_permanent_id?: string | null;
	cron_expression?: string | null;
	interval_seconds?: number | null;
	first_fire_at?: string | null;
	run_at?: string | null;
	dispatch_status?: SkyvernOneTimeDispatchStatus | null;
	workflow_run_id?: string | null;
	timezone?: string | null;
	enabled?: boolean | null;
	parameters?: Record<string, SkyvernJsonValue> | null;
	temporal_schedule_id?: string | null;
	name?: string | null;
	description?: string | null;
	/** Who the schedule runs as; null for schedules created before owners were recorded. */
	created_by?: string | null;
	created_at?: string | null;
	modified_at?: string | null;
	deleted_at?: string | null;
};

export type SkyvernWorkflowScheduleListResponse = {
	schedules?: Array<SkyvernWorkflowSchedule> | null;
};

export type SkyvernWorkflowScheduleResponse = {
	schedule?: SkyvernWorkflowSchedule | null;
	next_runs?: Array<string> | null;
};

export type SkyvernWorkflowStatus = string;

export type SkyvernWorkflowTriggerBlock = {
	/** Author-facing identifier for a block; unique within a workflow. */
	label?: string | null;
	/** Optional pointer to the next block label when constructing a DAG. Defaults to sequential order when omitted. */
	next_block_label?: string | null;
	block_type?: string | null;
	output_parameter?: SkyvernOutputParameter | null;
	continue_on_failure?: boolean | null;
	model?: Record<string, SkyvernJsonValue> | null;
	disable_cache?: boolean | null;
	ignore_workflow_system_prompt?: boolean | null;
	next_loop_on_failure?: boolean | null;
	workflow_permanent_id?: string | null;
	payload?: Record<string, SkyvernJsonValue> | null;
	wait_for_completion?: boolean | null;
	browser_session_id?: string | null;
	use_parent_browser_session?: boolean | null;
	parameters?: Array<
		| SkyvernWorkflowParameter
		| SkyvernContextParameter
		| SkyvernAWSSecretParameter
		| SkyvernAzureSecretParameter
		| SkyvernBitwardenLoginCredentialParameter
		| SkyvernBitwardenSensitiveInformationParameter
		| SkyvernBitwardenCreditCardDataParameter
		| SkyvernOnePasswordCredentialParameter
		| SkyvernAzureVaultCredentialParameter
		| SkyvernOutputParameter
		| SkyvernCredentialParameter
	> | null;
};

export type SkyvernSkyvernSchemasCredentialTypeCredentialTypeInput =
	| 'skyvern'
	| 'bitwarden'
	| '1password'
	| 'azure_vault';

export type SkyvernOperationInputs = {
	'runs.listAgents': {
		/** Page number for pagination. */
		page?: number;
		/** Number of runs to return per page. */
		page_size?: number;
		/** Filter by one or more run statuses. */
		status?: Array<SkyvernWorkflowRunStatusInput> | null;
		/** Case-insensitive substring search across: workflow run ID, parameter key, parameter description, run parameter value, extra HTTP headers and webhook callback URL. A run is returned if any of these fields match. Soft-deleted parameter definitions are excluded from key/description matching. A… */
		search_key?: string | null;
		/** Exact-match filter on the error_code field inside each task's errors JSON array. A run matches if any of its tasks contains an error with a matching error_code. Error codes are user-defined strings set during workflow execution. */
		error_code?: string | null;
		/** Only include runs created at or after this timestamp (ISO 8601; a value without an offset is read as UTC). Supplying it replaces the 30-day default window of a free-text search_key. */
		created_at_start?: string | null;
		/** Only include runs created strictly before this timestamp (ISO 8601; a value without an offset is read as UTC). Without created_at_start, a free-text search_key covers the 30 days before this timestamp. */
		created_at_end?: string | null;
	};
	'runs.listByAgent': {
		workflow_id: string;
		/** Page number for pagination. */
		page?: number;
		/** Number of runs to return per page. */
		page_size?: number;
		/** Filter by one or more run statuses. */
		status?: Array<SkyvernWorkflowRunStatusInput> | null;
		/** Case-insensitive substring search across: workflow run ID, parameter key, parameter description, run parameter value, extra HTTP headers and webhook callback URL. A run is returned if any of these fields match. Soft-deleted parameter definitions are excluded from key/description matching. A… */
		search_key?: string | null;
		/** Exact-match filter on the error_code field inside each task's errors JSON array. A run matches if any of its tasks contains an error with a matching error_code. Error codes are user-defined strings set during workflow execution. */
		error_code?: string | null;
		/** Only include runs created at or after this UTC timestamp (ISO 8601). */
		created_at_start?: string | null;
		/** Only include runs created strictly before this UTC timestamp (ISO 8601). */
		created_at_end?: string | null;
		/** Filter by run tags. Each term is a label (`production`), a group (`env:*`), or a group:label (`env:prod`). Repeat the param or comma-separate (`?tags=env:prod,env:staging`). AND across distinct terms, OR within a group's labels (`?tags=customer:acme,env:prod,env:staging` -> customer=acme AND env… */
		tags?: Array<string> | null;
		/** Include child workflow runs — runs started from inside another workflow run. Excluded by default so the history shows only top-level runs. */
		include_child_runs?: boolean;
	};
	'agents.create': {
		/** Optional folder ID to assign the workflow to */
		folder_id?: string | null;
		/** Makes the create safe to retry: a repeat request with the same key returns the agent the first request created instead of creating another. Must contain 1 to 255 visible ASCII bytes. When this header is sent, the returned `workflow_permanent_id` is derived from the key: `wpid_` followed by 64… */
		idempotency_key?: string | null;
		/** Workflow definition in JSON format */
		json_definition?: SkyvernWorkflowCreateYAMLRequestInput | null;
		/** Workflow definition in YAML format */
		yaml_definition?: string | null;
	};
	'agents.delete': {
		/** The ID of the agent to delete. Starts with `wpid_`. */
		workflow_id: string;
	};
	'agents.get': {
		workflow_permanent_id: string;
		version?: number | null;
		template?: boolean;
	};
	'agents.list': {
		page?: number;
		page_size?: number;
		only_saved_tasks?: boolean;
		only_workflows?: boolean;
		only_templates?: boolean;
		/** Case-insensitive substring search across: workflow title, folder name, and parameter metadata (key, description, default_value). A workflow is returned if any of these fields match. Soft-deleted parameter definitions are excluded. Takes precedence over the deprecated `title` parameter. */
		search_key?: string | null;
		/** Deprecated: use search_key instead. Falls back to title-only search if search_key is not provided. */
		title?: string;
		/** Filter workflows by folder ID */
		folder_id?: string | null;
		status?: Array<SkyvernWorkflowStatusInput> | null;
		/** Filter by tags. Each term is a label (`production`), a group (`env:*`), or a group:label (`env:prod`). Repeat the param or comma-separate (`?tags=env:prod,env:staging`). AND across distinct terms, OR within a group's labels (`?tags=customer:acme,env:prod,env:staging` -> customer=acme AND env in… */
		tags?: Array<string> | null;
		template?: boolean;
	};
	'agents.listVersions': {
		workflow_permanent_id: string;
		template?: boolean;
	};
	'agents.move': {
		/** Workflow permanent ID */
		workflow_permanent_id: string;
		/** Folder ID to assign workflow to. Set to null to remove from folder. */
		folder_id?: string | null;
	};
	'agents.resetBrowserProfile': { workflow_permanent_id: string };
	'agents.run': (
		| { agent_id: string; workflow_id?: string }
		| { workflow_id: string; agent_id?: never }
	) & {
		template?: boolean;
		max_steps_override?: number | null;
		/** Parameters to pass to the workflow */
		parameters?: Record<string, SkyvernJsonValue> | null;
		/** The title for this workflow run */
		title?: string | null;
		/** Geographic Proxy location to route the browser traffic through. This is only available in Skyvern Cloud. Available geotargeting options: - RESIDENTIAL: the default value. Skyvern Cloud uses a random US residential proxy. - RESIDENTIAL_ES: Spain - RESIDENTIAL_IE: Ireland - RESIDENTIAL_GB: United… */
		proxy_location?:
			| (
					| SkyvernProxyLocationInput
					| SkyvernGeoTargetInput
					| Record<string, SkyvernJsonValue>
			  )
			| null;
		/** URL to send workflow status updates to after a run is finished. Refer to https://www.skyvern.com/docs/running-tasks/webhooks-faq for webhook questions. */
		webhook_url?: string | null;
		/** URL that serves TOTP/2FA/MFA codes for Skyvern to use during the workflow run. Refer to https://www.skyvern.com/docs/credentials#let-skyvern-fetch-codes-from-your-endpoint for more details. */
		totp_url?: string | null;
		/** Identifier for the TOTP/2FA/MFA code when the code is pushed to Skyvern. Refer to https://www.skyvern.com/docs/credentials#push-a-code for more details. */
		totp_identifier?: string | null;
		/** Explicit request marker for strict run-bound OTP delivery. This field is accepted only on the otp-bound run endpoint; omit it to retain legacy behavior. */
		otp_request_id?: string | null;
		/** ID of a Skyvern browser session to reuse, having it continue from the current screen state */
		browser_session_id?: string | null;
		/** Override whether this run reuses the workflow's managed browser session. Null inherits the workflow setting. Without login credentials, a browser profile key, or a sequential key, reuse is workflow-scoped: every run shares one browser and its signed-in state, so treat the workflow as single-account. */
		reuse_browser_session?: boolean | null;
		/** ID of a browser profile to reuse for this workflow run */
		browser_profile_id?: string | null;
		/** When true, start this run from a fresh, empty browser and ignore any saved browser memory — no memory is read or written. A verified sign-in during the run still updates the credential's saved login. */
		start_fresh_browser?: boolean;
		/** The maximum number of scrolls for the post action screenshot. When it's None or 0, it takes the current viewpoint screenshot. */
		max_screenshot_scrolls?: number | null;
		/** Timeout this workflow run after the configured elapsed runtime in minutes. When omitted, the platform default is 240 minutes. The maximum configurable value is 480 minutes. */
		max_elapsed_time_minutes?: number | null;
		/** The extra HTTP headers for the requests in browser. */
		extra_http_headers?: Record<string, string> | null;
		/** HTTP headers attached ONLY to the CDP WebSocket handshake when connecting to a remote browser via browser_address. Use this for browser-provider auth (e.g., x-api-key for Skyvern Cloud, Browserless, or similar). These headers are NEVER forwarded to target websites. */
		cdp_connect_headers?: Record<string, string> | null;
		/** The CDP address for the workflow run. */
		browser_address?: string | null;
		/** Whether to fallback to AI if the workflow run fails. */
		ai_fallback?: boolean | null;
		/** Whether to run the workflow with agent or code. Null inherits from the workflow setting. */
		run_with?: string | null;
		/** Browser engine for this run, one of the supported browser types (e.g. msedge, chrome, stealth-chromium). Overrides the workflow-level setting. Null inherits from the workflow. */
		browser_type?: string | null;
		/** String key/value metadata to attach to this workflow run for analytics tag filtering. */
		run_metadata?: Record<string, string> | null;
		/** Ids of files uploaded through `POST /v1/upload_file` to attach to this run. Skyvern deletes an attached file as soon as the run finishes, so there is nothing to clean up afterwards. Reference an attached file by its id anywhere a file URL is accepted (for example in `parameters` or in the… */
		file_ids?: Array<string> | null;
	};
	'agents.update': {
		/** The ID of the agent to update. Starts with `wpid_`. */
		workflow_id: string;
		/** Workflow definition in JSON format */
		json_definition?: SkyvernWorkflowCreateYAMLRequestInput | null;
		/** Workflow definition in YAML format */
		yaml_definition?: string | null;
	};
	'artifacts.download': {
		artifact_id: string;
		/** Run ID from artifacts.list. Supply it to obtain a fresh signed link internally. */
		run_id?: string;
	};
	'artifacts.list': {
		/** The id of the task run or the workflow run. */
		run_id: string;
		artifact_type?: Array<SkyvernArtifactTypeInput> | null;
	};
	'auditEvents.export': {
		since?: string | null;
		until?: string | null;
		action?: string | null;
		actor_user_id?: string | null;
		resource_type?: string | null;
		limit?: number;
		cursor?: string | null;
		format?: 'json';
	};
	'auditEvents.exportRunActivity': {
		since?: string | null;
		until?: string | null;
		limit?: number;
		cursor?: string | null;
		format?: 'json';
	};
	'browserProfiles.create': {
		/** Name for the browser profile */
		name: string;
		/** Optional profile description */
		description?: string | null;
		/** Persistent browser session to convert into a profile. Omit for a blank profile. */
		browser_session_id?: string | null;
		/** Workflow run whose persisted session should be captured. Omit for a blank profile. */
		workflow_run_id?: string | null;
		/** Optional proxy location for this profile's pinned proxy identity. */
		proxy_location?:
			| (
					| SkyvernProxyLocationInput
					| SkyvernGeoTargetInput
					| Record<string, SkyvernJsonValue>
			  )
			| null;
		/** Explicit sticky-session id for this profile's pinned proxy identity. */
		proxy_session_id?: string | null;
	};
	'browserProfiles.delete': {
		/** The ID of the browser profile to delete. browser_profile_id starts with `bp_` */
		profile_id: string;
	};
	'browserProfiles.get': {
		/** The ID of the browser profile. browser_profile_id starts with `bp_` */
		profile_id: string;
	};
	'browserProfiles.getUsage': {
		/** The ID of the browser profile. browser_profile_id starts with `bp_` */
		profile_id: string;
	};
	'browserProfiles.list': {
		page?: number;
		page_size?: number;
		/** Include deleted browser profiles */
		include_deleted?: boolean;
		/** Case-insensitive substring search across: browser profile name and description. A profile is returned if either field matches. */
		search_key?: string | null;
		/** Omit to return all profiles; false returns only user-created profiles; true returns only auto-managed profiles. */
		managed?: boolean | null;
	};
	'browserProfiles.update': {
		/** The ID of the browser profile to update. browser_profile_id starts with `bp_` */
		profile_id: string;
		/** New name for the browser profile */
		name?: string | null;
		/** New description for the browser profile */
		description?: string | null;
		/** Optional proxy location for this profile's pinned proxy identity. */
		proxy_location?:
			| (
					| SkyvernProxyLocationInput
					| SkyvernGeoTargetInput
					| Record<string, SkyvernJsonValue>
			  )
			| null;
		/** Opaque Skyvern-managed proxy sticky-session id. */
		proxy_session_id?: string | null;
		/** Rotate the Skyvern-managed proxy sticky-session id for this profile. */
		rotate_proxy_session_id?: boolean;
	};
	'browserSessions.close': {
		/** The ID of the browser session to close. completed_at, recordings, downloads and the browser profile are written when the session's cleanup finishes, which can be after this call returns. browser_session_id starts with `pbs_` */
		browser_session_id: string;
	};
	'browserSessions.create': {
		/** Enable explicit file retrieval for a standalone Anchor session. The session cannot be adopted by a run. */
		enable_external_downloads?: boolean;
		/** Optional URL to open when the standalone browser session starts. */
		url?: string | null;
		/** Timeout in minutes for the session. Timeout is applied after the session is started. Must be between 5 and 240. Defaults to 60. */
		timeout?: number | null;
		/** Geographic Proxy location to route the browser traffic through. This is only available in Skyvern Cloud. Available geotargeting options: - RESIDENTIAL: the default value. Skyvern Cloud uses a random US residential proxy. - RESIDENTIAL_ES: Spain - RESIDENTIAL_IE: Ireland - RESIDENTIAL_GB: United… */
		proxy_location?:
			| (
					| SkyvernProxyLocationInput
					| SkyvernGeoTargetInput
					| Record<string, SkyvernJsonValue>
			  )
			| null;
		/** Opaque Skyvern-managed proxy sticky-session id for pinned Residential ISP sessions. */
		proxy_session_id?: string | null;
		/** A list of extensions to install in the browser session. */
		extensions?: Array<SkyvernExtensionsInput> | null;
		/** The type of browser to use for the session. */
		browser_type?: SkyvernPersistentBrowserTypeInput | null;
		/** ID of a browser profile to load into this session (restores cookies, localStorage, etc.). browser_profile_id starts with `bp_`. */
		browser_profile_id?: string | null;
		/** When true, the session's browser profile (cookies, localStorage, etc.) is saved to storage when the session ends so it can be turned into a reusable browser profile. Defaults to false to avoid storing profiles for sessions that never need them. Sessions started with a browser_profile_id always… */
		generate_browser_profile?: boolean;
		/** Settings applied when the session's browser is created. A timezone_id here takes precedence over the timezone implied by proxy_location. */
		browser_settings?: SkyvernBrowserSettingsInput | null;
		/** Whether a person will watch this session's browser live. Defaults to false, which suits unattended automation; the Skyvern app sets it because a session opened in the UI is watched. It requests a capability, not a particular browser, and cannot be used to select where the session runs. */
		needs_live_view?: boolean;
		/** The bot protection the target site uses, such as a captcha, when known. Together with url, it can determine where the session runs. */
		bot_protection?: SkyvernBotProtectionInput | null;
	};
	'browserSessions.extend': {
		/** The ID of the browser session. browser_session_id starts with `pbs_` */
		browser_session_id: string;
		/** Minutes to add to the session's current deadline. A session can be extended, one or more times, up to a total lifetime of 360 minutes (6 hours) counted from when it started; a request for more than the remaining headroom is granted the remainder and the response carries a warning. */
		additional_minutes: number;
	};
	'browserSessions.get': {
		/** The ID of the browser session. browser_session_id starts with `pbs_` */
		browser_session_id: string;
	};
	'browserSessions.list': Record<string, never>;
	'browserSessions.update': {
		/** The ID of the browser session. browser_session_id starts with `pbs_` */
		browser_session_id: string;
		/** Enable or disable saving this session's browser profile when it ends. Can be toggled while the session is still alive, except on a session hosted by an external browser provider, where it is fixed when the session is created (409); the value is read at session teardown. */
		generate_browser_profile: boolean;
	};
	'browserTypes.list': Record<string, never>;
	'credentials.create': {
		/** Name of the credential */
		name: string;
		/** Type of credential to create */
		credential_type: SkyvernSkyvernForgeSdkSchemasCredentialsCredentialTypeInput;
		/** The credential data to store */
		credential:
			| SkyvernNonEmptyPasswordCredentialInput
			| SkyvernNonEmptyCreditCardCredentialInput
			| SkyvernSecretCredentialInput;
		/** Which vault to store this credential in. If omitted, uses the instance default. Use this to mix Skyvern-hosted and custom credentials within the same organization. */
		vault_type?: SkyvernCredentialVaultTypeInput | null;
		/** Optional proxy location for this credential's pinned proxy identity. */
		proxy_location?:
			| (
					| SkyvernProxyLocationInput
					| SkyvernGeoTargetInput
					| Record<string, SkyvernJsonValue>
			  )
			| null;
		/** Optional advanced reuse key for this credential's pinned proxy identity. */
		proxy_session_id?: string | null;
		/** Rotate the Skyvern-managed proxy sticky-session id when updating this credential. */
		rotate_proxy_session_id?: boolean;
		/** Optional plain browser profile to link as this credential's saved profile. Must be an unmanaged profile in your organization that no other credential already owns. */
		browser_profile_id?: string | null;
		/** Disable automatic saving and reuse of this credential's browser profile. */
		auto_profile_disabled?: boolean;
		/** Keep the same IP across sign-ins that reuse this credential's saved profile. */
		pin_saved_session_ip?: boolean;
		/** Login page URL used during the credential test */
		tested_url?: string | null;
	};
	'credentials.delete': {
		/** The unique identifier of the credential to delete */
		credential_id: string;
	};
	'credentials.get': {
		/** The unique identifier of the credential */
		credential_id: string;
	};
	'credentials.list': {
		/** Page number for pagination */
		page?: number;
		/** Number of items per page */
		page_size?: number;
		/** Filter credentials by vault type (e.g. 'skyvern', 'custom', 'bitwarden', 'azure_vault') */
		vault_type?: SkyvernCredentialVaultTypeInput | null;
		/** Filter credentials by type (e.g. 'password', 'credit_card', 'secret') */
		credential_type?: SkyvernSkyvernForgeSdkSchemasCredentialsCredentialTypeInput | null;
		/** Case-insensitive search across credential name, username, secret label, and card details, or an exact credential ID */
		search?: string | null;
	};
	'credentials.sendTotp': {
		/** The identifier of the TOTP code. It can be the email address, phone number, or the identifier of the user. */
		totp_identifier: string;
		/** The task_id the totp code is for. It can be the task_id of the task that the TOTP code is for. */
		task_id?: string | null;
		/** The workflow ID the TOTP code is for. It can be the workflow ID of the workflow that the TOTP code is for. */
		workflow_id?: string | null;
		/** The workflow run id that the TOTP code is for. It can be the workflow run id of the workflow run that the TOTP code is for. */
		workflow_run_id?: string | null;
		/** Explicit request marker for strict run-bound delivery. Omit this field to retain legacy behavior. */
		otp_request_id?: string | null;
		/** An optional field. The source of the TOTP code. e.g. email, sms, etc. */
		source?: string | null;
		/** The content of the TOTP code. It can be the email content that contains the TOTP code, or the sms message that contains the TOTP code. Skyvern will automatically extract the TOTP code from the content. */
		content: string;
		/** The timestamp when the TOTP code expires */
		expired_at?: string | null;
		/** Deprecated compatibility field. Skyvern auto-detects the OTP type from content, so this value does not constrain extraction. */
		type?: SkyvernOTPTypeInput | null;
	};
	'credentials.update': {
		/** The unique identifier of the credential to update */
		credential_id: string;
		/** Name of the credential */
		name: string;
		/** Type of credential to create */
		credential_type: SkyvernSkyvernForgeSdkSchemasCredentialsCredentialTypeInput;
		/** The credential data to store */
		credential:
			| SkyvernNonEmptyPasswordCredentialInput
			| SkyvernNonEmptyCreditCardCredentialInput
			| SkyvernSecretCredentialInput;
		/** Which vault to store this credential in. If omitted, uses the instance default. Use this to mix Skyvern-hosted and custom credentials within the same organization. */
		vault_type?: SkyvernCredentialVaultTypeInput | null;
		/** Optional proxy location for this credential's pinned proxy identity. */
		proxy_location?:
			| (
					| SkyvernProxyLocationInput
					| SkyvernGeoTargetInput
					| Record<string, SkyvernJsonValue>
			  )
			| null;
		/** Optional advanced reuse key for this credential's pinned proxy identity. */
		proxy_session_id?: string | null;
		/** Rotate the Skyvern-managed proxy sticky-session id when updating this credential. */
		rotate_proxy_session_id?: boolean;
		/** Optional plain browser profile to link as this credential's saved profile. Must be an unmanaged profile in your organization that no other credential already owns. */
		browser_profile_id?: string | null;
		/** Disable automatic saving and reuse of this credential's browser profile. */
		auto_profile_disabled?: boolean;
		/** Keep the same IP across sign-ins that reuse this credential's saved profile. */
		pin_saved_session_ip?: boolean;
		/** Login page URL used during the credential test */
		tested_url?: string | null;
	};
	'files.delete': {
		file_id: string;
	};
	'files.upload': {
		/** Number of days to keep the file before it is deleted automatically. Omit to keep the file until the organization's data retention policy removes it. */
		retention_days?: number | null;
		file: FileInput;
	};
	'folders.create': {
		/** Folder title */
		title: string;
		/** Folder description */
		description?: string | null;
	};
	'folders.delete': {
		/** Folder ID */
		folder_id: string;
		/** If true, also delete all workflows in this folder */
		delete_workflows?: boolean;
	};
	'folders.get': {
		/** Folder ID */
		folder_id: string;
	};
	'folders.list': {
		/** Page number */
		page?: number;
		/** Number of folders per page */
		page_size?: number;
		/** Search folders by title or description */
		search?: string | null;
	};
	'folders.update': {
		/** Folder ID */
		folder_id: string;
		/** Folder title */
		title?: string | null;
		/** Folder description */
		description?: string | null;
	};
	'jobApplications.extract': {
		/** Maximum steps each task in the run may take. Overrides the organization limit. */
		max_steps_override?: number | null;
		/** After a run is finished, send an update to this URL. Refer to https://www.skyvern.com/docs/running-tasks/webhooks-faq for more details. */
		webhook_url?: string | null;
		/** Geographic Proxy location to route the browser traffic through. This is only available in Skyvern Cloud. Available geotargeting options: - RESIDENTIAL: the default value. Skyvern Cloud uses a random US residential proxy. - RESIDENTIAL_ES: Spain - RESIDENTIAL_IE: Ireland - RESIDENTIAL_GB: United… */
		proxy_location?:
			| (
					| SkyvernProxyLocationInput
					| SkyvernGeoTargetInput
					| Record<string, SkyvernJsonValue>
			  )
			| null;
		job_url: string;
	};
	'jobApplications.listRuns': {
		/** Page number. */
		page?: number;
		/** Number of runs per page. */
		page_size?: number;
	};
	'jobApplications.submit': {
		/** Maximum steps each task in the run may take. Overrides the organization limit. */
		max_steps_override?: number | null;
		/** After a run is finished, send an update to this URL. Refer to https://www.skyvern.com/docs/running-tasks/webhooks-faq for more details. */
		webhook_url?: string | null;
		/** Geographic Proxy location to route the browser traffic through. This is only available in Skyvern Cloud. Available geotargeting options: - RESIDENTIAL: the default value. Skyvern Cloud uses a random US residential proxy. - RESIDENTIAL_ES: Spain - RESIDENTIAL_IE: Ireland - RESIDENTIAL_GB: United… */
		proxy_location?:
			| (
					| SkyvernProxyLocationInput
					| SkyvernGeoTargetInput
					| Record<string, SkyvernJsonValue>
			  )
			| null;
		job_url: string;
		custom_prompt: string;
		resume_url: string;
		/** Extra applicant details as a JSON object or array, for example {"location": "New York, NY", "salary_expectation": "120000"}. Plain text is rejected. */
		other_information?:
			| (Record<string, SkyvernJsonValue> | Array<SkyvernJsonValue>)
			| null;
		/** Condition that stops Apply. Omit to use the recipe default; null or empty text disables it. */
		terminate_criterion?: string | null;
		/** Error codes and descriptions. Omit for the recipe default; null or {} disables mapping. A supplied mapping replaces the default independently of terminate_criterion. */
		error_code_mapping?: Record<string, string> | null;
		username?: string | null;
		password?: string | null;
		persist_credentials?: boolean | null;
		'2fa_identifier'?: string | null;
		/** ID of a password credential saved in your organization, such as one an earlier Apply call saved with persist_credentials. Use it in place of username, password, and persist_credentials. The job_url must be on a website saved on the credential (its tested_url or one of its extra_site_urls).… */
		credential_id?: string | null;
	};
	'runs.cancel': {
		/** The id of the task run or the workflow run to cancel. */
		run_id: string;
	};
	'runs.cancelMany': {
		/** List of run IDs to cancel */
		run_ids: Array<string>;
	};
	'runs.get': {
		/** The id of the task run or the workflow run. */
		run_id: string;
	};
	'runs.getTimeline': {
		/** The id of the workflow run or task_v2 run. */
		run_id: string;
	};
	'runs.list': {
		page?: number;
		page_size?: number;
		status?: Array<SkyvernRunStatusInput> | null;
		/** Case-insensitive substring search (min 3 chars for trigram index) across the run's title, URL, run ID, agent (workflow) ID and inputs, plus a workflow run's webhook callback URL. A complete browser profile ID, browser session ID or credential ID matches the run that used it exactly (no substring… */
		search_key?: string | null;
		run_type?: Array<SkyvernRunTypeInput> | null;
		/** Filter to runs of these workflows (agents). Repeat the param to include multiple. */
		workflow_permanent_id?: Array<string> | null;
		/** Filter by run tags. Each term is a label (`production`), a group (`env:*`), or a group:label (`env:prod`). Repeat the param or comma-separate (`?tags=env:prod,env:staging`). AND across distinct terms, OR within a group's labels (`?tags=customer:acme,env:prod,env:staging` -> customer=acme AND env… */
		tags?: Array<string> | null;
		/** Exact-match filter on a workflow run's top classifier failure category (`failure_category[0].category`). Only failed, terminated, and timed_out runs are eligible; canceled runs are never returned by this filter. Applies to `run_type=workflow_run` only — combined with a task run_type it matches… */
		failure_category?: string | null;
		/** Leave out the test runs that Ember starts while it builds an agent. They are listed by default. */
		exclude_ember_runs?: boolean;
	};
	'runs.replayWebhook': {
		/** The id of the task run or the workflow run. */
		run_id: string;
		body?: SkyvernRetryRunWebhookRequestInput | null;
	};
	'runs.retry': {
		/** The id of the workflow run to retry. */
		workflow_run_id: string;
		max_steps_override?: number | null;
		otp_request_id?: string | null;
	};
	'schedules.cancel': {
		workflow_permanent_id: string;
		workflow_schedule_id: string;
	};
	'schedules.create': {
		workflow_permanent_id: string;
		cron_expression?: string | null;
		/** Fixed elapsed interval between runs, in seconds. Mutually exclusive with cron_expression. */
		interval_seconds?: number | null;
		/** First run of an interval schedule; later runs follow every interval_seconds from it. Must be in the future when changed. Defaults to one interval after creation. */
		first_fire_at?: string | null;
		/** Run the agent once at this instant, ISO 8601 with a UTC offset, at least 60 seconds in the future. Mutually exclusive with cron_expression and interval_seconds; the schedule can be edited or canceled only until it fires. */
		run_at?: string | null;
		timezone: string;
		enabled?: boolean | null;
		parameters?: Record<string, SkyvernJsonValue> | null;
		name?: string | null;
		description?: string | null;
	};
	'schedules.delete': {
		workflow_permanent_id: string;
		workflow_schedule_id: string;
	};
	'schedules.disable': {
		workflow_permanent_id: string;
		workflow_schedule_id: string;
	};
	'schedules.enable': {
		workflow_permanent_id: string;
		workflow_schedule_id: string;
	};
	'schedules.get': {
		workflow_permanent_id: string;
		workflow_schedule_id: string;
	};
	'schedules.list': {
		page?: number;
		page_size?: number;
		/** Filter by status: 'active' or 'paused' */
		status?: 'active' | 'paused' | null;
		/** Search by workflow title or schedule name */
		search?: string | null;
	};
	'schedules.listByAgent': {
		workflow_permanent_id: string;
	};
	'schedules.update': {
		workflow_permanent_id: string;
		workflow_schedule_id: string;
		cron_expression?: string | null;
		/** Fixed elapsed interval between runs, in seconds. Mutually exclusive with cron_expression. */
		interval_seconds?: number | null;
		/** First run of an interval schedule; later runs follow every interval_seconds from it. Must be in the future when changed. Defaults to one interval after creation. */
		first_fire_at?: string | null;
		/** Run the agent once at this instant, ISO 8601 with a UTC offset, at least 60 seconds in the future. Mutually exclusive with cron_expression and interval_seconds; the schedule can be edited or canceled only until it fires. */
		run_at?: string | null;
		timezone: string;
		enabled?: boolean | null;
		parameters?: Record<string, SkyvernJsonValue> | null;
		name?: string | null;
		description?: string | null;
	};
	'server.getVersion': Record<string, never>;
	'smsNumbers.list': Record<string, never>;
	'smsNumbers.provision': {
		phone_number: string;
	};
	'smsNumbers.release': {
		phone_number_id: string;
	};
	'smsNumbers.search': {
		area_code?: string | null;
	};
	'tasks.downloadFiles': {
		/** Website URL */
		url?: string | null;
		/** Webhook URL to send status updates */
		webhook_url?: string | null;
		/** Proxy location to use */
		proxy_location?: SkyvernProxyLocationInput | null;
		/** Identifier for TOTP (Time-based One-Time Password) if required */
		totp_identifier?: string | null;
		/** TOTP URL to fetch one-time passwords */
		totp_url?: string | null;
		/** ID of the browser session to use, which is prefixed by `pbs_` e.g. `pbs_123456` */
		browser_session_id?: string | null;
		/** ID of a browser profile to reuse for this run */
		browser_profile_id?: string | null;
		/** When true, start this run from a fresh, empty browser and ignore any saved browser memory — no memory is read or written. A verified sign-in during the run still updates the credential's saved login. */
		start_fresh_browser?: boolean;
		/** The CDP address for the task. */
		browser_address?: string | null;
		/** Additional HTTP headers to include in requests */
		extra_http_headers?: Record<string, string> | null;
		/** HTTP headers attached ONLY to the CDP WebSocket handshake when connecting to a remote browser via browser_address. Never forwarded to target websites. */
		cdp_connect_headers?: Record<string, string> | null;
		/** Maximum number of times to scroll for screenshots */
		max_screenshot_scrolling_times?: number | null;
		/** Instructions for navigating to and downloading the file */
		navigation_goal: string;
		/** Complete filename for the downloaded file. Supports {{ original_filename }}, which keeps the name the site gave the file, so {{ original_filename }} alone preserves it and prefix_{{ original_filename }} prefixes it. The source extension is used unless the configured filename includes an… */
		download_suffix?: string | null;
		/** Timeout in seconds for the download operation */
		download_timeout?: number | null;
		/** Maximum number of steps to execute */
		max_steps_per_run?: number | null;
	};
	'tasks.login': {
		/** Website URL */
		url?: string | null;
		/** Webhook URL to send status updates */
		webhook_url?: string | null;
		/** Proxy location to use */
		proxy_location?: SkyvernProxyLocationInput | null;
		/** Identifier for TOTP (Time-based One-Time Password) if required */
		totp_identifier?: string | null;
		/** TOTP URL to fetch one-time passwords */
		totp_url?: string | null;
		/** ID of the browser session to use, which is prefixed by `pbs_` e.g. `pbs_123456` */
		browser_session_id?: string | null;
		/** ID of a browser profile to reuse for this run */
		browser_profile_id?: string | null;
		/** When true, start this run from a fresh, empty browser and ignore any saved browser memory — no memory is read or written. A verified sign-in during the run still updates the credential's saved login. */
		start_fresh_browser?: boolean;
		/** The CDP address for the task. */
		browser_address?: string | null;
		/** Additional HTTP headers to include in requests */
		extra_http_headers?: Record<string, string> | null;
		/** HTTP headers attached ONLY to the CDP WebSocket handshake when connecting to a remote browser via browser_address. Never forwarded to target websites. */
		cdp_connect_headers?: Record<string, string> | null;
		/** Maximum number of times to scroll for screenshots */
		max_screenshot_scrolling_times?: number | null;
		/** Where to get the credential from */
		credential_type: SkyvernSkyvernSchemasCredentialTypeCredentialTypeInput;
		/** Login instructions. Skyvern has default prompt/instruction for login if this field is not provided. */
		prompt?: string | null;
		/** ID of the Skyvern credential to use for login. */
		credential_id?: string | null;
		/** Bitwarden collection ID. You can find it in the Bitwarden collection URL. e.g. `https://vault.bitwarden.com/vaults/collection_id/items` */
		bitwarden_collection_id?: string | null;
		/** Bitwarden item ID */
		bitwarden_item_id?: string | null;
		/** 1Password vault ID */
		onepassword_vault_id?: string | null;
		/** 1Password item ID */
		onepassword_item_id?: string | null;
		/** 1Password item field id or label to treat as the TOTP secret, overriding 1Password's own field-type detection */
		onepassword_totp_field_name?: string | null;
		/** Azure Vault Name */
		azure_vault_name?: string | null;
		/** Azure Vault username key */
		azure_vault_username_key?: string | null;
		/** Azure Vault password key */
		azure_vault_password_key?: string | null;
		/** Azure Vault TOTP secret key */
		azure_vault_totp_secret_key?: string | null;
	};
	'tasks.run': {
		/** The goal or task description for Skyvern to accomplish */
		prompt: string;
		/** The starting URL for the task. If not provided, Skyvern will attempt to determine an appropriate URL */
		url?: string | null;
		/** The engine that powers the agent task. The default value is `skyvern-1.0`, which is good for simple tasks like filling a form, or searching for information on Google. `skyvern-2.0` remains available for existing V2 workflows and explicitly requested V2 task runs. The `openai-cua` engine uses… */
		engine?: SkyvernRunEngineInput;
		/** The title for the task */
		title?: string | null;
		/** Geographic Proxy location to route the browser traffic through. This is only available in Skyvern Cloud. Available geotargeting options: - RESIDENTIAL: the default value. Skyvern Cloud uses a random US residential proxy. - RESIDENTIAL_ES: Spain - RESIDENTIAL_IE: Ireland - RESIDENTIAL_GB: United… */
		proxy_location?:
			| (
					| SkyvernProxyLocationInput
					| SkyvernGeoTargetInput
					| Record<string, SkyvernJsonValue>
			  )
			| null;
		/** The schema for data to be extracted from the webpage. If you're looking for consistent data schema being returned by the agent, it's highly recommended to use https://json-schema.org/. */
		data_extraction_schema?:
			| (Record<string, SkyvernJsonValue> | Array<SkyvernJsonValue> | string)
			| null;
		/** Custom mapping of error codes to error messages if Skyvern encounters an error. */
		error_code_mapping?: Record<string, string> | null;
		/** Maximum number of steps the task can take. Task will fail if it exceeds this number. Cautions: a run that takes more steps can cost more, so please set this number to a reasonable value. Contact sales@skyvern.com for custom pricing. */
		max_steps?: number | null;
		/** After a run is finished, send an update to this URL. Refer to https://www.skyvern.com/docs/running-tasks/webhooks-faq for more details. */
		webhook_url?: string | null;
		/** Identifier for the TOTP/2FA/MFA code when the code is pushed to Skyvern. Refer to https://www.skyvern.com/docs/credentials#push-a-code for more details. */
		totp_identifier?: string | null;
		/** Explicit request marker for strict run-bound OTP delivery. This field is accepted only on the otp-bound run endpoint; omit it to retain legacy behavior. */
		otp_request_id?: string | null;
		/** URL that serves TOTP/2FA/MFA codes for Skyvern to use during the workflow run. Refer to https://www.skyvern.com/docs/credentials#let-skyvern-fetch-codes-from-your-endpoint for more details. */
		totp_url?: string | null;
		/** Run the task or workflow in the specific Skyvern browser session. Having a browser session can persist the real-time state of the browser, so that the next run can continue from where the previous run left off. */
		browser_session_id?: string | null;
		/** ID of a browser profile to reuse for this task */
		browser_profile_id?: string | null;
		/** When true, start this run from a fresh, empty browser and ignore any saved browser memory — no memory is read or written. A verified sign-in during the run still updates the credential's saved login. */
		start_fresh_browser?: boolean;
		/** Optional model configuration. */
		model?: Record<string, SkyvernJsonValue> | null;
		/** The extra HTTP headers for the requests in browser. */
		extra_http_headers?: Record<string, string> | null;
		/** HTTP headers attached ONLY to the CDP WebSocket handshake when connecting to a remote browser via browser_address. Use this for browser-provider auth (e.g., x-api-key for Skyvern Cloud, Browserless, or similar). These headers are NEVER forwarded to target websites. */
		cdp_connect_headers?: Record<string, string> | null;
		/** Deprecated. Whether to publish a `skyvern-2.0` task as a reusable workflow. For backwards compatibility, this routes the request through the legacy `skyvern-2.0` publish path. Prefer creating reusable workflows through the workflow APIs. */
		publish_workflow?: boolean;
		/** Whether to include action history when verifying that the task is complete */
		include_action_history_in_verification?: boolean | null;
		/** The maximum number of scrolls for the post action screenshot. When it's None or 0, it takes the current viewpoint screenshot. */
		max_screenshot_scrolls?: number | null;
		/** The CDP address for the task. */
		browser_address?: string | null;
		/** Whether to run the task with agent or code. Null means use the default. */
		run_with?: string | null;
		/** Ids of files uploaded through `POST /v1/upload_file` to attach to this run. Skyvern deletes an attached file as soon as the run finishes, so there is nothing to clean up afterwards. Reference an attached file by its id anywhere a file URL is accepted (for example in `parameters` or in the… */
		file_ids?: Array<string> | null;
	};
	'twilioCredentials.connect': {
		credential: SkyvernTwilioCredentialInput;
	};
	'twilioCredentials.disconnect': Record<string, never>;
	'twilioCredentials.get': Record<string, never>;
	'twilioNumbers.disable': {
		phone_number_id: string;
	};
	'twilioNumbers.enable': {
		phone_number_sid: string;
		confirm_takeover?: boolean;
		credential_id?: string | null;
	};
	'twilioNumbers.list': Record<string, never>;
	'twilioNumbers.listRegistered': Record<string, never>;
};

export type SkyvernOperationOutputs = {
	'runs.listAgents': Array<SkyvernWorkflowRun>;
	'runs.listByAgent': Array<SkyvernWorkflowRun>;
	'agents.create': SkyvernWorkflow;
	'agents.delete': SkyvernJsonValue;
	'agents.get': SkyvernWorkflow;
	'agents.list': Array<SkyvernWorkflow>;
	'agents.listVersions': Array<SkyvernWorkflow>;
	'agents.move': SkyvernWorkflow;
	'agents.resetBrowserProfile': { success: true };
	'agents.run': SkyvernWorkflowRunResponse;
	'agents.update': SkyvernWorkflow;
	'artifacts.download': FileOutput;
	'artifacts.list': Array<SkyvernArtifact>;
	'auditEvents.export': SkyvernAuditEventExportResponse;
	'auditEvents.exportRunActivity': SkyvernRunActivityExportResponse;
	'browserProfiles.create': SkyvernBrowserProfile;
	'browserProfiles.delete': {
		/** Skyvern accepted the call; it answered with no body. */
		success: true;
	};
	'browserProfiles.get': SkyvernBrowserProfile;
	'browserProfiles.getUsage': SkyvernBrowserProfileUsage;
	'browserProfiles.list': Array<SkyvernBrowserProfile>;
	'browserProfiles.update': SkyvernBrowserProfile;
	'browserSessions.close': SkyvernJsonValue;
	'browserSessions.create': SkyvernBrowserSessionResponse;
	'browserSessions.extend':
		| SkyvernBrowserSessionResponse
		| {
				/** Skyvern accepted the call; it answered with no body. */ success: true;
		  };
	'browserSessions.get': SkyvernBrowserSessionResponse;
	'browserSessions.list': Array<SkyvernBrowserSessionResponse>;
	'browserSessions.update': SkyvernBrowserSessionResponse;
	'browserTypes.list': Array<SkyvernBrowserTypeOption>;
	'credentials.create': SkyvernCredentialResponse;
	'credentials.delete': {
		/** Skyvern accepted the call; it answered with no body. */
		success: true;
	};
	'credentials.get': SkyvernCredentialResponse;
	'credentials.list': Array<SkyvernCredentialResponse>;
	'credentials.sendTotp': SkyvernTOTPCode;
	'credentials.update': SkyvernCredentialResponse;
	'files.delete': {
		/** Skyvern accepted the call; it answered with no body. */
		success: true;
	};
	'files.upload': SkyvernUploadFileResponse;
	'folders.create': SkyvernFolder;
	'folders.delete': Record<string, SkyvernJsonValue>;
	'folders.get': SkyvernFolder;
	'folders.list': Array<SkyvernFolder>;
	'folders.update': SkyvernFolder;
	'jobApplications.extract': SkyvernJobRecipeRunResponse;
	'jobApplications.listRuns': SkyvernJobRecipeRunListResponse;
	'jobApplications.submit': SkyvernJobRecipeRunResponse;
	'runs.cancel': SkyvernJsonValue;
	'runs.cancelMany': SkyvernBulkCancelRunsResponse;
	'runs.get': SkyvernTaskRunResponse | SkyvernWorkflowRunResponse;
	'runs.getTimeline': Array<SkyvernWorkflowRunTimeline>;
	'runs.list': Array<SkyvernTaskRunListItem>;
	'runs.replayWebhook': SkyvernRunWebhookReplayResponse;
	'runs.retry': SkyvernWorkflowRunResponse;
	'schedules.cancel': SkyvernWorkflowScheduleResponse;
	'schedules.create': SkyvernWorkflowScheduleResponse;
	'schedules.delete': SkyvernDeleteScheduleResponse;
	'schedules.disable': SkyvernWorkflowScheduleResponse;
	'schedules.enable': SkyvernWorkflowScheduleResponse;
	'schedules.get': SkyvernWorkflowScheduleResponse;
	'schedules.list': SkyvernOrganizationScheduleListResponse;
	'schedules.listByAgent': SkyvernWorkflowScheduleListResponse;
	'schedules.update': SkyvernWorkflowScheduleResponse;
	'server.getVersion': Record<string, string>;
	'smsNumbers.list': Array<SkyvernOrganizationPhoneNumberResponse>;
	'smsNumbers.provision': SkyvernOrganizationPhoneNumberResponse;
	'smsNumbers.release': SkyvernOrganizationPhoneNumberResponse;
	'smsNumbers.search': Array<SkyvernAvailableManagedPhoneNumber>;
	'tasks.downloadFiles': SkyvernWorkflowRunResponse;
	'tasks.login': SkyvernWorkflowRunResponse;
	'tasks.run': SkyvernTaskRunResponse;
	'twilioCredentials.connect': SkyvernTwilioCredentialResponse;
	'twilioCredentials.disconnect': Record<string, boolean>;
	'twilioCredentials.get': SkyvernTwilioCredentialResponse;
	'twilioNumbers.disable': SkyvernOrganizationPhoneNumberResponse;
	'twilioNumbers.enable': SkyvernOrganizationPhoneNumberResponse;
	'twilioNumbers.list': Array<SkyvernTwilioPhoneNumberInfo>;
	'twilioNumbers.listRegistered': Array<SkyvernOrganizationPhoneNumberResponse>;
};
