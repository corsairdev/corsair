// Generated from github/rest-api-description@cc4c0f2eadf3 (2022-11-28). Run the GitHub generator to update.
import type { FileInput, FileOutput } from 'corsair/http';

type In_actions_can_approve_pull_request_reviews = boolean;
type In_actions_default_workflow_permissions = 'read' | 'write';
type In_actions_enabled = boolean;
type In_actions_policy_org_conditions =
	| (In_repository_ruleset_conditions_repository_name_target &
			In_actions_policy_workflow_path_condition)
	| (In_repository_ruleset_conditions_repository_id_target &
			In_actions_policy_workflow_path_condition)
	| (In_repository_ruleset_conditions_repository_property_target &
			In_actions_policy_workflow_path_condition);
type In_actions_policy_repo_conditions =
	| Record<string, unknown>
	| In_actions_policy_workflow_path_condition;
type In_actions_policy_workflow_path_condition = {
	workflow_path?: {
		include: Array<string>;
		exclude: Array<string>;
	};
};
type In_actions_rule =
	| In_actions_rule_restrict_actions_actors
	| In_actions_rule_restrict_action_events
	| In_actions_rule_require_lockfile;
type In_actions_rule_params_actor = {
	id: number;
	type:
		| 'User'
		| 'Bot'
		| 'Team'
		| 'BusinessTeam'
		| 'EnterpriseTeam'
		| 'IntegrationInstallation'
		| 'App'
		| 'RepositoryRole';
};
type In_actions_rule_require_lockfile = {
	type: 'require_lockfile';
};
type In_actions_rule_restrict_action_events = {
	type: 'restrict_action_events';
	parameters?: {
		allowed_events: Array<
			| 'branch_protection_rule'
			| 'check_run'
			| 'check_suite'
			| 'create'
			| 'delete'
			| 'deployment'
			| 'deployment_status'
			| 'discussion'
			| 'discussion_comment'
			| 'fork'
			| 'gollum'
			| 'image_version'
			| 'issue_comment'
			| 'issues'
			| 'label'
			| 'merge_group'
			| 'milestone'
			| 'page_build'
			| 'project'
			| 'project_card'
			| 'project_column'
			| 'public'
			| 'pull_request'
			| 'pull_request_review'
			| 'pull_request_review_comment'
			| 'pull_request_target'
			| 'push'
			| 'registry_package'
			| 'release'
			| 'repository_dispatch'
			| 'schedule'
			| 'status'
			| 'watch'
			| 'workflow_call'
			| 'workflow_dispatch'
			| 'workflow_run'
		>;
	};
};
type In_actions_rule_restrict_actions_actors = {
	type: 'restrict_actions_actors';
	parameters?: {
		allowed_actors: Array<In_actions_rule_params_actor>;
	};
};
type In_alert_number = number;
type In_allowed_actions = 'all' | 'local_only' | 'selected';
type In_app_permissions = {
	actions?: 'read' | 'write';
	administration?: 'read' | 'write';
	artifact_metadata?: 'read' | 'write';
	attestations?: 'read' | 'write';
	checks?: 'read' | 'write';
	code_quality?: 'read' | 'write';
	codespaces?: 'read' | 'write';
	contents?: 'read' | 'write';
	dependabot_secrets?: 'read' | 'write';
	deployments?: 'read' | 'write';
	discussions?: 'read' | 'write';
	environments?: 'read' | 'write';
	issues?: 'read' | 'write';
	merge_queues?: 'read' | 'write';
	metadata?: 'read' | 'write';
	packages?: 'read' | 'write';
	pages?: 'read' | 'write';
	pull_requests?: 'read' | 'write';
	repository_custom_properties?: 'read' | 'write';
	repository_hooks?: 'read' | 'write';
	repository_projects?: 'read' | 'write' | 'admin';
	secret_scanning_alerts?: 'read' | 'write';
	secrets?: 'read' | 'write';
	security_events?: 'read' | 'write';
	single_file?: 'read' | 'write';
	statuses?: 'read' | 'write';
	vulnerability_alerts?: 'read' | 'write';
	workflows?: 'write';
	custom_properties_for_organizations?: 'read' | 'write';
	members?: 'read' | 'write';
	organization_administration?: 'read' | 'write';
	organization_custom_roles?: 'read' | 'write';
	organization_custom_org_roles?: 'read' | 'write';
	organization_custom_properties?: 'read' | 'write' | 'admin';
	organization_copilot_seat_management?: 'read' | 'write';
	organization_copilot_agent_settings?: 'read' | 'write';
	organization_copilot_requests?: 'read';
	organization_external_properties_for_repos?: 'read' | 'write' | 'admin';
	organization_announcement_banners?: 'read' | 'write';
	organization_events?: 'read';
	organization_hooks?: 'read' | 'write';
	organization_personal_access_tokens?: 'read' | 'write';
	organization_personal_access_token_requests?: 'read' | 'write';
	organization_plan?: 'read';
	organization_projects?: 'read' | 'write' | 'admin';
	organization_packages?: 'read' | 'write';
	organization_secrets?: 'read' | 'write';
	organization_self_hosted_runners?: 'read' | 'write';
	organization_user_blocking?: 'read' | 'write';
	email_addresses?: 'read' | 'write';
	followers?: 'read' | 'write';
	git_ssh_keys?: 'read' | 'write';
	gpg_keys?: 'read' | 'write';
	interaction_limits?: 'read' | 'write';
	profile?: 'write';
	starring?: 'read' | 'write';
	enterprise_custom_properties_for_organizations?: 'read' | 'write' | 'admin';
};
type In_campaign_state = 'open' | 'closed';
type In_code_scanning_alert_assignees = Array<string>;
type In_code_scanning_alert_create_request = boolean;
type In_code_scanning_alert_dismissed_comment = string | null;
type In_code_scanning_alert_dismissed_reason =
	| ('false positive' | "won't fix" | 'used in tests' | 'mitigated')
	| null;
type In_code_scanning_alert_set_state = 'open' | 'dismissed';
type In_code_scanning_alert_severity =
	| 'critical'
	| 'high'
	| 'medium'
	| 'low'
	| 'warning'
	| 'note'
	| 'error';
type In_code_scanning_alert_state_query =
	| 'open'
	| 'closed'
	| 'dismissed'
	| 'fixed';
type In_code_scanning_analysis_commit_sha = string;
type In_code_scanning_analysis_sarif_file = string;
type In_code_scanning_analysis_sarif_id = string;
type In_code_scanning_analysis_tool_guid = string | null;
type In_code_scanning_analysis_tool_name = string;
type In_code_scanning_default_setup_options = {
	runner_type?: 'standard' | 'labeled' | 'not_set';
	runner_label?: string | null;
} | null;
type In_code_scanning_options = {
	allow_advanced?: boolean | null;
} | null;
type In_code_scanning_ref = string;
type In_code_scanning_ref_full = string;
type In_code_scanning_variant_analysis_language =
	| 'actions'
	| 'cpp'
	| 'csharp'
	| 'go'
	| 'java'
	| 'javascript'
	| 'python'
	| 'ruby'
	| 'rust'
	| 'swift';
type In_custom_property_batch_item_payload = {
	property_name: string;
	value_type:
		| 'string'
		| 'single_select'
		| 'multi_select'
		| 'true_false'
		| 'url';
	required?: boolean;
	default_value?: ((string | null) | Array<string>) | null;
	description?: string | null;
	allowed_values?: Array<string> | null;
	values_editable_by?: ('org_actors' | 'org_and_repo_actors') | null;
	regex?: string | null;
	require_explicit_values?: boolean;
};
type In_custom_property_value = {
	property_name: string;
	value: ((string | null) | Array<string>) | null;
};
type In_dependency = {
	package_url?: string;
	metadata?: In_metadata;
	relationship?: 'direct' | 'indirect';
	scope?: 'runtime' | 'development';
	dependencies?: Array<string>;
};
type In_deployment_branch_policy_settings = {
	protected_branches: boolean;
	custom_branch_policies: boolean;
} | null;
type In_deployment_reviewer_type = 'User' | 'Team';
type In_enabled_repositories = 'all' | 'none' | 'selected';
type In_interaction_expiry =
	| 'one_day'
	| 'three_days'
	| 'one_week'
	| 'one_month'
	| 'six_months';
type In_interaction_group =
	| 'existing_users'
	| 'contributors_only'
	| 'collaborators_only';
type In_manifest = {
	name: string;
	file?: {
		source_location?: string;
	};
	metadata?: In_metadata;
	resolved?: Record<string, In_dependency>;
};
type In_metadata = Record<string, (string | number | boolean) | null>;
type In_org_rules =
	| In_repository_rule_creation
	| In_repository_rule_update
	| In_repository_rule_deletion
	| In_repository_rule_required_linear_history
	| In_repository_rule_required_deployments
	| In_repository_rule_required_signatures
	| In_repository_rule_pull_request
	| In_repository_rule_required_status_checks
	| In_repository_rule_non_fast_forward
	| In_repository_rule_commit_message_pattern
	| In_repository_rule_commit_author_email_pattern
	| In_repository_rule_committer_email_pattern
	| In_repository_rule_branch_name_pattern
	| In_repository_rule_tag_name_pattern
	| In_repository_rule_file_path_restriction
	| In_repository_rule_max_file_path_length
	| In_repository_rule_file_extension_restriction
	| In_repository_rule_max_file_size
	| In_repository_rule_workflows
	| In_repository_rule_code_scanning
	| In_repository_rule_copilot_code_review;
type In_org_ruleset_conditions =
	| (In_repository_ruleset_conditions &
			In_repository_ruleset_conditions_repository_name_target)
	| (In_repository_ruleset_conditions &
			In_repository_ruleset_conditions_repository_id_target)
	| (In_repository_ruleset_conditions &
			In_repository_ruleset_conditions_repository_property_target);
type In_prevent_self_review = boolean;
type In_projects_v2_field_iteration_configuration = {
	start_date: string;
	duration: number;
	iterations?: Array<{
		title: string;
		start_date: string;
		duration: number;
	}>;
};
type In_projects_v2_field_single_select_option = {
	name?: string;
	color?:
		| 'BLUE'
		| 'GRAY'
		| 'GREEN'
		| 'ORANGE'
		| 'PINK'
		| 'PURPLE'
		| 'RED'
		| 'YELLOW';
	description?: string;
};
type In_repository_external_property_payload = {
	repository_name: string;
	value: string | null;
};
type In_repository_rule =
	| In_repository_rule_creation
	| In_repository_rule_update
	| In_repository_rule_deletion
	| In_repository_rule_required_linear_history
	| In_repository_rule_merge_queue
	| In_repository_rule_required_deployments
	| In_repository_rule_required_signatures
	| In_repository_rule_pull_request
	| In_repository_rule_required_status_checks
	| In_repository_rule_non_fast_forward
	| In_repository_rule_commit_message_pattern
	| In_repository_rule_commit_author_email_pattern
	| In_repository_rule_committer_email_pattern
	| In_repository_rule_branch_name_pattern
	| In_repository_rule_tag_name_pattern
	| In_repository_rule_workflows
	| In_repository_rule_code_scanning
	| In_repository_rule_code_quality
	| In_repository_rule_code_coverage
	| In_repository_rule_copilot_code_review
	| In_repository_rule_license_compliance_scanning
	| In_repository_rule_file_path_restriction
	| In_repository_rule_max_file_path_length
	| In_repository_rule_file_extension_restriction
	| In_repository_rule_max_file_size;
type In_repository_rule_branch_name_pattern = {
	type: 'branch_name_pattern';
	parameters?: {
		name?: string;
		negate?: boolean;
		operator: 'starts_with' | 'ends_with' | 'contains' | 'regex';
		pattern: string;
	};
};
type In_repository_rule_code_coverage = {
	type: 'code_coverage';
	parameters?: {
		max_coverage_drop?: number;
		minimum_coverage?: number;
	};
};
type In_repository_rule_code_quality = {
	type: 'code_quality';
	parameters?: {
		severity: 'errors' | 'warnings' | 'notes' | 'all';
	};
};
type In_repository_rule_code_scanning = {
	type: 'code_scanning';
	parameters?: {
		code_scanning_tools: Array<In_repository_rule_params_code_scanning_tool>;
	};
};
type In_repository_rule_commit_author_email_pattern = {
	type: 'commit_author_email_pattern';
	parameters?: {
		name?: string;
		negate?: boolean;
		operator: 'starts_with' | 'ends_with' | 'contains' | 'regex';
		pattern: string;
	};
};
type In_repository_rule_commit_message_pattern = {
	type: 'commit_message_pattern';
	parameters?: {
		name?: string;
		negate?: boolean;
		operator: 'starts_with' | 'ends_with' | 'contains' | 'regex';
		pattern: string;
	};
};
type In_repository_rule_committer_email_pattern = {
	type: 'committer_email_pattern';
	parameters?: {
		name?: string;
		negate?: boolean;
		operator: 'starts_with' | 'ends_with' | 'contains' | 'regex';
		pattern: string;
	};
};
type In_repository_rule_copilot_code_review = {
	type: 'copilot_code_review';
	parameters?: {
		review_draft_pull_requests?: boolean;
		review_on_push?: boolean;
	};
};
type In_repository_rule_creation = {
	type: 'creation';
};
type In_repository_rule_deletion = {
	type: 'deletion';
};
type In_repository_rule_enforcement = 'disabled' | 'active' | 'evaluate';
type In_repository_rule_file_extension_restriction = {
	type: 'file_extension_restriction';
	parameters?: {
		restricted_file_extensions: Array<string>;
	};
};
type In_repository_rule_file_path_restriction = {
	type: 'file_path_restriction';
	parameters?: {
		ignored_file_paths?: Array<string>;
		restricted_file_paths: Array<string>;
	};
};
type In_repository_rule_license_compliance_scanning = {
	type: 'license_compliance_scanning';
};
type In_repository_rule_max_file_path_length = {
	type: 'max_file_path_length';
	parameters?: {
		max_file_path_length: number;
	};
};
type In_repository_rule_max_file_size = {
	type: 'max_file_size';
	parameters?: {
		ignored_file_paths?: Array<string>;
		max_file_size: number;
	};
};
type In_repository_rule_merge_queue = {
	type: 'merge_queue';
	parameters?: {
		check_response_timeout_minutes: number;
		grouping_strategy: 'ALLGREEN' | 'HEADGREEN';
		max_entries_to_build: number;
		max_entries_to_merge: number;
		merge_method: 'MERGE' | 'SQUASH' | 'REBASE';
		min_entries_to_merge: number;
		min_entries_to_merge_wait_minutes: number;
	};
};
type In_repository_rule_non_fast_forward = {
	type: 'non_fast_forward';
};
type In_repository_rule_params_actor = {
	id: number;
	type: 'User' | 'Team' | 'IntegrationInstallation' | 'RepositoryRole';
};
type In_repository_rule_params_code_scanning_tool = {
	alerts_threshold: 'none' | 'errors' | 'errors_and_warnings' | 'all';
	security_alerts_threshold:
		| 'none'
		| 'critical'
		| 'high_or_higher'
		| 'medium_or_higher'
		| 'all';
	tool: string;
};
type In_repository_rule_params_dismissal_restriction = {
	allowed_actors?: Array<In_repository_rule_params_actor>;
	enabled: boolean;
};
type In_repository_rule_params_required_reviewer_configuration = {
	file_patterns: Array<string>;
	minimum_approvals: number;
	reviewer: In_repository_rule_params_reviewer;
};
type In_repository_rule_params_reviewer = {
	id: number;
	type: 'Team';
};
type In_repository_rule_params_status_check_configuration = {
	context: string;
	integration_id?: number;
};
type In_repository_rule_params_workflow_file_reference = {
	path: string;
	ref?: string;
	repository_id: number;
	sha?: string;
};
type In_repository_rule_pull_request = {
	type: 'pull_request';
	parameters?: {
		allowed_merge_methods?: Array<'merge' | 'squash' | 'rebase'>;
		dismiss_stale_reviews_on_push: boolean;
		dismissal_restriction?: In_repository_rule_params_dismissal_restriction;
		require_code_owner_review: boolean;
		require_extra_approval_for_unattributed_changes?: boolean;
		require_last_push_approval: boolean;
		required_approving_review_count: number;
		required_review_thread_resolution: boolean;
		required_reviewers?: Array<In_repository_rule_params_required_reviewer_configuration>;
	};
};
type In_repository_rule_required_deployments = {
	type: 'required_deployments';
	parameters?: {
		required_deployment_environments: Array<string>;
	};
};
type In_repository_rule_required_linear_history = {
	type: 'required_linear_history';
};
type In_repository_rule_required_signatures = {
	type: 'required_signatures';
};
type In_repository_rule_required_status_checks = {
	type: 'required_status_checks';
	parameters?: {
		do_not_enforce_on_create?: boolean;
		required_status_checks: Array<In_repository_rule_params_status_check_configuration>;
		strict_required_status_checks_policy: boolean;
	};
};
type In_repository_rule_tag_name_pattern = {
	type: 'tag_name_pattern';
	parameters?: {
		name?: string;
		negate?: boolean;
		operator: 'starts_with' | 'ends_with' | 'contains' | 'regex';
		pattern: string;
	};
};
type In_repository_rule_update = {
	type: 'update';
	parameters?: {
		update_allows_fetch_and_merge: boolean;
	};
};
type In_repository_rule_workflows = {
	type: 'workflows';
	parameters?: {
		do_not_enforce_on_create?: boolean;
		workflows: Array<In_repository_rule_params_workflow_file_reference>;
	};
};
type In_repository_ruleset_bypass_actor = {
	actor_id?: number | null;
	actor_type:
		| 'Integration'
		| 'OrganizationAdmin'
		| 'RepositoryRole'
		| 'Team'
		| 'DeployKey'
		| 'User';
	bypass_mode?: 'always' | 'pull_request' | 'exempt';
};
type In_repository_ruleset_conditions = {
	ref_name?: {
		include?: Array<string>;
		exclude?: Array<string>;
	};
};
type In_repository_ruleset_conditions_repository_id_target = {
	repository_id: {
		repository_ids?: Array<number>;
	};
};
type In_repository_ruleset_conditions_repository_name_target = {
	repository_name: {
		include?: Array<string>;
		exclude?: Array<string>;
		protected?: boolean;
	};
};
type In_repository_ruleset_conditions_repository_property_spec = {
	name: string;
	property_values: Array<string>;
	source?: 'custom' | 'system';
};
type In_repository_ruleset_conditions_repository_property_target = {
	repository_property: {
		include?: Array<In_repository_ruleset_conditions_repository_property_spec>;
		exclude?: Array<In_repository_ruleset_conditions_repository_property_spec>;
	};
};
type In_secret_scanning_alert_assignee = string | null;
type In_secret_scanning_alert_resolution =
	| ('false_positive' | 'wont_fix' | 'revoked' | 'used_in_tests')
	| null;
type In_secret_scanning_alert_resolution_comment = string | null;
type In_secret_scanning_alert_state = 'open' | 'resolved';
type In_secret_scanning_custom_pattern_to_create = {
	name: string;
	pattern: string;
	start_delimiter?: string;
	end_delimiter?: string;
	must_match?: Array<string>;
	must_not_match?: Array<string>;
};
type In_secret_scanning_custom_pattern_to_delete = {
	pattern_id: number;
	custom_pattern_version?: In_secret_scanning_row_version;
};
type In_secret_scanning_push_protection_bypass_placeholder_id = string;
type In_secret_scanning_push_protection_bypass_reason =
	| 'false_positive'
	| 'used_in_tests'
	| 'will_fix_later';
type In_secret_scanning_row_version = string | null;
type In_security_advisory_credit_types =
	| 'analyst'
	| 'finder'
	| 'reporter'
	| 'coordinator'
	| 'remediation_developer'
	| 'remediation_reviewer'
	| 'remediation_verifier'
	| 'tool'
	| 'sponsor'
	| 'other';
type In_security_advisory_ecosystems =
	| 'rubygems'
	| 'npm'
	| 'pip'
	| 'maven'
	| 'nuget'
	| 'composer'
	| 'go'
	| 'rust'
	| 'erlang'
	| 'actions'
	| 'pub'
	| 'other'
	| 'swift';
type In_sha_pinning_required = boolean;
type In_wait_timer = number;
type In_webhook_config = {
	url?: In_webhook_config_url;
	content_type?: In_webhook_config_content_type;
	secret?: In_webhook_config_secret;
	insecure_ssl?: In_webhook_config_insecure_ssl;
};
type In_webhook_config_content_type = string;
type In_webhook_config_insecure_ssl = string | number;
type In_webhook_config_secret = string;
type In_webhook_config_url = string;
type Out_actions_artifact_and_log_retention_response = {
	days?: number | null;
	maximum_allowed_days?: number | null;
} & Record<string, unknown>;
type Out_actions_cache_list = {
	total_count?: number | null;
	actions_caches?: Array<
		| ({
				id?: number | null;
				ref?: string | null;
				key?: string | null;
				version?: string | null;
				last_accessed_at?: string | null;
				created_at?: string | null;
				size_in_bytes?: number | null;
		  } & Record<string, unknown>)
		| null
	> | null;
} & Record<string, unknown>;
type Out_actions_cache_retention_limit_for_enterprise = {
	max_cache_retention_days?: number | null;
} & Record<string, unknown>;
type Out_actions_cache_retention_limit_for_organization = {
	max_cache_retention_days?: number | null;
} & Record<string, unknown>;
type Out_actions_cache_retention_limit_for_repository = {
	max_cache_retention_days?: number | null;
} & Record<string, unknown>;
type Out_actions_cache_storage_limit_for_enterprise = {
	max_cache_size_gb?: number | null;
} & Record<string, unknown>;
type Out_actions_cache_storage_limit_for_organization = {
	max_cache_size_gb?: number | null;
} & Record<string, unknown>;
type Out_actions_cache_storage_limit_for_repository = {
	max_cache_size_gb?: number | null;
} & Record<string, unknown>;
type Out_actions_cache_usage_by_repository = {
	full_name?: string | null;
	active_caches_size_in_bytes?: number | null;
	active_caches_count?: number | null;
} & Record<string, unknown>;
type Out_actions_cache_usage_org_enterprise = {
	total_active_caches_count?: number | null;
	total_active_caches_size_in_bytes?: number | null;
} & Record<string, unknown>;
type Out_actions_can_approve_pull_request_reviews = boolean;
type Out_actions_default_workflow_permissions =
	| 'read'
	| 'write'
	| (string & {});
type Out_actions_enabled = boolean;
type Out_actions_fork_pr_contributor_approval = {
	approval_policy?:
		| 'first_time_contributors_new_to_github'
		| 'first_time_contributors'
		| 'all_external_contributors'
		| (string & {})
		| null;
} & Record<string, unknown>;
type Out_actions_fork_pr_workflows_private_repos = {
	run_workflows_from_fork_pull_requests?: boolean | null;
	send_write_tokens_to_workflows?: boolean | null;
	send_secrets_and_variables?: boolean | null;
	require_approval_for_fork_pr_workflows?: boolean | null;
} & Record<string, unknown>;
type Out_actions_get_default_workflow_permissions = {
	default_workflow_permissions?: Out_actions_default_workflow_permissions | null;
	can_approve_pull_request_reviews?: Out_actions_can_approve_pull_request_reviews | null;
} & Record<string, unknown>;
type Out_actions_hosted_runner = {
	id?: number | null;
	name?: string | null;
	runner_group_id?: number | null;
	image_details?: Out_nullable_actions_hosted_runner_pool_image | null;
	machine_size_details?: Out_actions_hosted_runner_machine_spec | null;
	status?:
		| 'Ready'
		| 'Provisioning'
		| 'Shutdown'
		| 'Deleting'
		| 'Stuck'
		| (string & {})
		| null;
	platform?: string | null;
	maximum_runners?: number | null;
	public_ip_enabled?: boolean | null;
	public_ips?: Array<Out_public_ip | null> | null;
	last_active_on?: string | null;
	image_gen?: boolean | null;
} & Record<string, unknown>;
type Out_actions_hosted_runner_curated_image = {
	id?: string | null;
	platform?: string | null;
	size_gb?: number | null;
	display_name?: string | null;
	source?: 'github' | 'partner' | 'custom' | (string & {}) | null;
} & Record<string, unknown>;
type Out_actions_hosted_runner_custom_image = {
	id?: number | null;
	platform?: string | null;
	total_versions_size?: number | null;
	name?: string | null;
	source?: string | null;
	versions_count?: number | null;
	latest_version?: string | null;
	state?: string | null;
} & Record<string, unknown>;
type Out_actions_hosted_runner_custom_image_version = {
	version?: string | null;
	state?: string | null;
	size_gb?: number | null;
	created_on?: string | null;
	state_details?: string | null;
} & Record<string, unknown>;
type Out_actions_hosted_runner_limits = {
	public_ips?:
		| ({
				maximum?: number | null;
				current_usage?: number | null;
		  } & Record<string, unknown>)
		| null;
} & Record<string, unknown>;
type Out_actions_hosted_runner_machine_spec = {
	id?: string | null;
	cpu_cores?: number | null;
	memory_gb?: number | null;
	storage_gb?: number | null;
} & Record<string, unknown>;
type Out_actions_organization_permissions = {
	enabled_repositories?: Out_enabled_repositories | null;
	selected_repositories_url?: string | null;
	allowed_actions?: Out_allowed_actions | null;
	selected_actions_url?: Out_selected_actions_url | null;
	sha_pinning_required?: Out_sha_pinning_required | null;
} & Record<string, unknown>;
type Out_actions_policy = {
	id?: number | null;
	name?: string | null;
	target?: 'actions' | (string & {}) | null;
	source_type?:
		| 'Repository'
		| 'Organization'
		| 'Enterprise'
		| (string & {})
		| null;
	source?: string | null;
	enforcement?: Out_repository_rule_enforcement | null;
	conditions?:
		| (
				| Out_actions_policy_repo_conditions
				| Out_actions_policy_org_conditions
				| Out_actions_policy_enterprise_conditions
		  )
		| null;
	rules?: Array<Out_actions_rule | null> | null;
	node_id?: string | null;
	_links?:
		| ({
				self?:
					| ({
							href?: string | null;
					  } & Record<string, unknown>)
					| null;
				html?:
					| ({
							href?: string | null;
					  } & Record<string, unknown>)
					| null;
		  } & Record<string, unknown>)
		| null;
	created_at?: string | null;
	updated_at?: string | null;
} & Record<string, unknown>;
type Out_actions_policy_enterprise_conditions =
	| (Out_enterprise_ruleset_conditions_organization_name_target &
			Out_repository_ruleset_conditions_repository_name_target &
			Out_actions_policy_workflow_path_condition)
	| (Out_enterprise_ruleset_conditions_organization_name_target &
			Out_repository_ruleset_conditions_repository_property_target &
			Out_actions_policy_workflow_path_condition)
	| (Out_enterprise_ruleset_conditions_organization_id_target &
			Out_repository_ruleset_conditions_repository_name_target &
			Out_actions_policy_workflow_path_condition)
	| (Out_enterprise_ruleset_conditions_organization_id_target &
			Out_repository_ruleset_conditions_repository_property_target &
			Out_actions_policy_workflow_path_condition)
	| (Out_enterprise_ruleset_conditions_organization_property_target &
			Out_repository_ruleset_conditions_repository_name_target &
			Out_actions_policy_workflow_path_condition)
	| (Out_enterprise_ruleset_conditions_organization_property_target &
			Out_repository_ruleset_conditions_repository_property_target &
			Out_actions_policy_workflow_path_condition);
type Out_actions_policy_org_conditions =
	| (Out_repository_ruleset_conditions_repository_name_target &
			Out_actions_policy_workflow_path_condition)
	| (Out_repository_ruleset_conditions_repository_id_target &
			Out_actions_policy_workflow_path_condition)
	| (Out_repository_ruleset_conditions_repository_property_target &
			Out_actions_policy_workflow_path_condition);
type Out_actions_policy_repo_conditions =
	| Record<string, unknown>
	| Out_actions_policy_workflow_path_condition;
type Out_actions_policy_workflow_path_condition = {
	workflow_path?:
		| ({
				include?: Array<string | null> | null;
				exclude?: Array<string | null> | null;
		  } & Record<string, unknown>)
		| null;
} & Record<string, unknown>;
type Out_actions_public_key = {
	key_id?: string | null;
	key?: string | null;
	id?: number | null;
	url?: string | null;
	title?: string | null;
	created_at?: string | null;
} & Record<string, unknown>;
type Out_actions_repository_permissions = {
	enabled?: Out_actions_enabled | null;
	allowed_actions?: Out_allowed_actions | null;
	selected_actions_url?: Out_selected_actions_url | null;
	sha_pinning_required?: Out_sha_pinning_required | null;
} & Record<string, unknown>;
type Out_actions_rule =
	| Out_actions_rule_restrict_actions_actors
	| Out_actions_rule_restrict_action_events
	| Out_actions_rule_require_lockfile;
type Out_actions_rule_params_actor = {
	id?: number | null;
	type?:
		| 'User'
		| 'Bot'
		| 'Team'
		| 'BusinessTeam'
		| 'EnterpriseTeam'
		| 'IntegrationInstallation'
		| 'App'
		| 'RepositoryRole'
		| (string & {})
		| null;
} & Record<string, unknown>;
type Out_actions_rule_require_lockfile = {
	type?: 'require_lockfile' | (string & {}) | null;
} & Record<string, unknown>;
type Out_actions_rule_restrict_action_events = {
	type?: 'restrict_action_events' | (string & {}) | null;
	parameters?:
		| ({
				allowed_events?: Array<
					| 'branch_protection_rule'
					| 'check_run'
					| 'check_suite'
					| 'create'
					| 'delete'
					| 'deployment'
					| 'deployment_status'
					| 'discussion'
					| 'discussion_comment'
					| 'fork'
					| 'gollum'
					| 'image_version'
					| 'issue_comment'
					| 'issues'
					| 'label'
					| 'merge_group'
					| 'milestone'
					| 'page_build'
					| 'project'
					| 'project_card'
					| 'project_column'
					| 'public'
					| 'pull_request'
					| 'pull_request_review'
					| 'pull_request_review_comment'
					| 'pull_request_target'
					| 'push'
					| 'registry_package'
					| 'release'
					| 'repository_dispatch'
					| 'schedule'
					| 'status'
					| 'watch'
					| 'workflow_call'
					| 'workflow_dispatch'
					| 'workflow_run'
					| (string & {})
					| null
				> | null;
		  } & Record<string, unknown>)
		| null;
} & Record<string, unknown>;
type Out_actions_rule_restrict_actions_actors = {
	type?: 'restrict_actions_actors' | (string & {}) | null;
	parameters?:
		| ({
				allowed_actors?: Array<Out_actions_rule_params_actor | null> | null;
		  } & Record<string, unknown>)
		| null;
} & Record<string, unknown>;
type Out_actions_secret = {
	name?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
} & Record<string, unknown>;
type Out_actions_variable = {
	name?: string | null;
	value?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
} & Record<string, unknown>;
type Out_actions_workflow_access_to_repository = {
	access_level?: 'none' | 'user' | 'organization' | (string & {}) | null;
} & Record<string, unknown>;
type Out_activity = {
	id?: number | null;
	node_id?: string | null;
	before?: string | null;
	after?: string | null;
	ref?: string | null;
	timestamp?: string | null;
	activity_type?:
		| 'push'
		| 'force_push'
		| 'branch_deletion'
		| 'branch_creation'
		| 'pr_merge'
		| 'merge_queue_merge'
		| (string & {})
		| null;
	actor?: Out_nullable_simple_user | null;
} & Record<string, unknown>;
type Out_added_to_project_issue_event = {
	id?: number | null;
	node_id?: string | null;
	url?: string | null;
	actor?: Out_simple_user | null;
	event?: string | null;
	commit_id?: string | null;
	commit_url?: string | null;
	created_at?: string | null;
	performed_via_github_app?: Out_nullable_integration | null;
	project_card?:
		| ({
				id?: number | null;
				url?: string | null;
				project_id?: number | null;
				project_url?: string | null;
				column_name?: string | null;
				previous_column_name?: string | null;
		  } & Record<string, unknown>)
		| null;
} & Record<string, unknown>;
type Out_alert_auto_dismissed_at = string | null;
type Out_alert_created_at = string;
type Out_alert_dismissed_at = string | null;
type Out_alert_fixed_at = string | null;
type Out_alert_html_url = string;
type Out_alert_instances_url = string;
type Out_alert_number = number;
type Out_alert_updated_at = string;
type Out_alert_url = string;
type Out_allowed_actions = 'all' | 'local_only' | 'selected' | (string & {});
type Out_api_insights_route_stats = Array<
	| ({
			http_method?: string | null;
			api_route?: string | null;
			total_request_count?: number | null;
			rate_limited_request_count?: number | null;
			last_rate_limited_timestamp?: string | null;
			last_request_timestamp?: string | null;
	  } & Record<string, unknown>)
	| null
>;
type Out_api_insights_subject_stats = Array<
	| ({
			subject_type?: string | null;
			subject_name?: string | null;
			subject_id?: number | null;
			total_request_count?: number | null;
			rate_limited_request_count?: number | null;
			last_rate_limited_timestamp?: string | null;
			last_request_timestamp?: string | null;
	  } & Record<string, unknown>)
	| null
>;
type Out_api_insights_summary_stats = {
	total_request_count?: number | null;
	rate_limited_request_count?: number | null;
} & Record<string, unknown>;
type Out_api_insights_time_stats = Array<
	| ({
			timestamp?: string | null;
			total_request_count?: number | null;
			rate_limited_request_count?: number | null;
	  } & Record<string, unknown>)
	| null
>;
type Out_api_insights_user_stats = Array<
	| ({
			actor_type?: string | null;
			actor_name?: string | null;
			actor_id?: number | null;
			integration_id?: number | null;
			oauth_application_id?: number | null;
			total_request_count?: number | null;
			rate_limited_request_count?: number | null;
			last_rate_limited_timestamp?: string | null;
			last_request_timestamp?: string | null;
	  } & Record<string, unknown>)
	| null
>;
type Out_api_overview = {
	verifiable_password_authentication?: boolean | null;
	ssh_key_fingerprints?:
		| ({
				SHA256_RSA?: string | null;
				SHA256_DSA?: string | null;
				SHA256_ECDSA?: string | null;
				SHA256_ED25519?: string | null;
		  } & Record<string, unknown>)
		| null;
	ssh_keys?: Array<string | null> | null;
	hooks?: Array<string | null> | null;
	github_enterprise_importer?: Array<string | null> | null;
	web?: Array<string | null> | null;
	shared_ingress?: Array<string | null> | null;
	api?: Array<string | null> | null;
	git?: Array<string | null> | null;
	packages?: Array<string | null> | null;
	pages?: Array<string | null> | null;
	importer?: Array<string | null> | null;
	actions?: Array<string | null> | null;
	actions_macos?: Array<string | null> | null;
	codespaces?: Array<string | null> | null;
	dependabot?: Array<string | null> | null;
	copilot?: Array<string | null> | null;
	commit_signing_keys?: Array<string | null> | null;
	domains?:
		| ({
				website?: Array<string | null> | null;
				codespaces?: Array<string | null> | null;
				copilot?: Array<string | null> | null;
				packages?: Array<string | null> | null;
				storage?: Array<string | null> | null;
				actions?: Array<string | null> | null;
				actions_inbound?:
					| ({
							full_domains?: Array<string | null> | null;
							wildcard_domains?: Array<string | null> | null;
					  } & Record<string, unknown>)
					| null;
				artifact_attestations?:
					| ({
							trust_domain?: string | null;
							services?: Array<string | null> | null;
					  } & Record<string, unknown>)
					| null;
		  } & Record<string, unknown>)
		| null;
} & Record<string, unknown>;
type Out_app_permissions = {
	actions?: 'read' | 'write' | (string & {}) | null;
	administration?: 'read' | 'write' | (string & {}) | null;
	artifact_metadata?: 'read' | 'write' | (string & {}) | null;
	attestations?: 'read' | 'write' | (string & {}) | null;
	checks?: 'read' | 'write' | (string & {}) | null;
	code_quality?: 'read' | 'write' | (string & {}) | null;
	codespaces?: 'read' | 'write' | (string & {}) | null;
	contents?: 'read' | 'write' | (string & {}) | null;
	dependabot_secrets?: 'read' | 'write' | (string & {}) | null;
	deployments?: 'read' | 'write' | (string & {}) | null;
	discussions?: 'read' | 'write' | (string & {}) | null;
	environments?: 'read' | 'write' | (string & {}) | null;
	issues?: 'read' | 'write' | (string & {}) | null;
	merge_queues?: 'read' | 'write' | (string & {}) | null;
	metadata?: 'read' | 'write' | (string & {}) | null;
	packages?: 'read' | 'write' | (string & {}) | null;
	pages?: 'read' | 'write' | (string & {}) | null;
	pull_requests?: 'read' | 'write' | (string & {}) | null;
	repository_custom_properties?: 'read' | 'write' | (string & {}) | null;
	repository_hooks?: 'read' | 'write' | (string & {}) | null;
	repository_projects?: 'read' | 'write' | 'admin' | (string & {}) | null;
	secret_scanning_alerts?: 'read' | 'write' | (string & {}) | null;
	secrets?: 'read' | 'write' | (string & {}) | null;
	security_events?: 'read' | 'write' | (string & {}) | null;
	single_file?: 'read' | 'write' | (string & {}) | null;
	statuses?: 'read' | 'write' | (string & {}) | null;
	vulnerability_alerts?: 'read' | 'write' | (string & {}) | null;
	workflows?: 'write' | (string & {}) | null;
	custom_properties_for_organizations?: 'read' | 'write' | (string & {}) | null;
	members?: 'read' | 'write' | (string & {}) | null;
	organization_administration?: 'read' | 'write' | (string & {}) | null;
	organization_custom_roles?: 'read' | 'write' | (string & {}) | null;
	organization_custom_org_roles?: 'read' | 'write' | (string & {}) | null;
	organization_custom_properties?:
		| 'read'
		| 'write'
		| 'admin'
		| (string & {})
		| null;
	organization_copilot_seat_management?:
		| 'read'
		| 'write'
		| (string & {})
		| null;
	organization_copilot_agent_settings?: 'read' | 'write' | (string & {}) | null;
	organization_copilot_requests?: 'read' | (string & {}) | null;
	organization_external_properties_for_repos?:
		| 'read'
		| 'write'
		| 'admin'
		| (string & {})
		| null;
	organization_announcement_banners?: 'read' | 'write' | (string & {}) | null;
	organization_events?: 'read' | (string & {}) | null;
	organization_hooks?: 'read' | 'write' | (string & {}) | null;
	organization_personal_access_tokens?: 'read' | 'write' | (string & {}) | null;
	organization_personal_access_token_requests?:
		| 'read'
		| 'write'
		| (string & {})
		| null;
	organization_plan?: 'read' | (string & {}) | null;
	organization_projects?: 'read' | 'write' | 'admin' | (string & {}) | null;
	organization_packages?: 'read' | 'write' | (string & {}) | null;
	organization_secrets?: 'read' | 'write' | (string & {}) | null;
	organization_self_hosted_runners?: 'read' | 'write' | (string & {}) | null;
	organization_user_blocking?: 'read' | 'write' | (string & {}) | null;
	email_addresses?: 'read' | 'write' | (string & {}) | null;
	followers?: 'read' | 'write' | (string & {}) | null;
	git_ssh_keys?: 'read' | 'write' | (string & {}) | null;
	gpg_keys?: 'read' | 'write' | (string & {}) | null;
	interaction_limits?: 'read' | 'write' | (string & {}) | null;
	profile?: 'write' | (string & {}) | null;
	starring?: 'read' | 'write' | (string & {}) | null;
	enterprise_custom_properties_for_organizations?:
		| 'read'
		| 'write'
		| 'admin'
		| (string & {})
		| null;
} & Record<string, unknown>;
type Out_artifact = {
	id?: number | null;
	node_id?: string | null;
	name?: string | null;
	size_in_bytes?: number | null;
	url?: string | null;
	archive_download_url?: string | null;
	expired?: boolean | null;
	created_at?: string | null;
	expires_at?: string | null;
	updated_at?: string | null;
	digest?: string | null;
	workflow_run?:
		| ({
				id?: number | null;
				repository_id?: number | null;
				head_repository_id?: number | null;
				head_branch?: string | null;
				head_sha?: string | null;
		  } & Record<string, unknown>)
		| null;
} & Record<string, unknown>;
type Out_artifact_deployment_record = {
	id?: number | null;
	digest?: string | null;
	logical_environment?: string | null;
	physical_environment?: string | null;
	cluster?: string | null;
	deployment_name?: string | null;
	tags?: Record<string, string> | null;
	runtime_risks?: Array<
		| 'critical-resource'
		| 'internet-exposed'
		| 'lateral-movement'
		| 'sensitive-data'
		| (string & {})
		| null
	> | null;
	created_at?: string | null;
	updated_at?: string | null;
	attestation_id?: number | null;
} & Record<string, unknown>;
type Out_assigned_issue_event = {
	id?: number | null;
	node_id?: string | null;
	url?: string | null;
	actor?: Out_simple_user | null;
	event?: string | null;
	commit_id?: string | null;
	commit_url?: string | null;
	created_at?: string | null;
	performed_via_github_app?: Out_integration | null;
	assignee?: Out_simple_user | null;
	assigner?: Out_simple_user | null;
	intent?: Out_nullable_issue_event_intent | null;
} & Record<string, unknown>;
type Out_authentication_token = {
	token?: string | null;
	expires_at?: string | null;
	permissions?: Record<string, unknown> | null;
	repositories?: Array<Out_repository | null> | null;
	single_file?: string | null;
	repository_selection?: 'all' | 'selected' | (string & {}) | null;
} & Record<string, unknown>;
type Out_author_association =
	| 'COLLABORATOR'
	| 'CONTRIBUTOR'
	| 'FIRST_TIMER'
	| 'FIRST_TIME_CONTRIBUTOR'
	| 'MANNEQUIN'
	| 'MEMBER'
	| 'NONE'
	| 'OWNER'
	| (string & {});
type Out_authorization = {
	id?: number | null;
	url?: string | null;
	scopes?: Array<string | null> | null;
	token?: string | null;
	token_last_eight?: string | null;
	hashed_token?: string | null;
	app?:
		| ({
				client_id?: string | null;
				name?: string | null;
				url?: string | null;
		  } & Record<string, unknown>)
		| null;
	note?: string | null;
	note_url?: string | null;
	updated_at?: string | null;
	created_at?: string | null;
	fingerprint?: string | null;
	user?: Out_nullable_simple_user | null;
	installation?: Out_nullable_scoped_installation | null;
	expires_at?: string | null;
} & Record<string, unknown>;
type Out_auto_merge =
	| ({
			enabled_by?: Out_simple_user | null;
			merge_method?: 'merge' | 'squash' | 'rebase' | (string & {}) | null;
			commit_title?: string | null;
			commit_message?: string | null;
	  } & Record<string, unknown>)
	| null;
type Out_autolink = {
	id?: number | null;
	key_prefix?: string | null;
	url_template?: string | null;
	is_alphanumeric?: boolean | null;
	updated_at?: string | null;
} & Record<string, unknown>;
type Out_base_gist = {
	url?: string | null;
	forks_url?: string | null;
	commits_url?: string | null;
	id?: string | null;
	node_id?: string | null;
	git_pull_url?: string | null;
	git_push_url?: string | null;
	html_url?: string | null;
	files?: Record<
		string,
		{
			filename?: string | null;
			type?: string | null;
			language?: string | null;
			raw_url?: string | null;
			size?: number | null;
			encoding?: string | null;
		} & Record<string, unknown>
	> | null;
	public?: boolean | null;
	created_at?: string | null;
	updated_at?: string | null;
	description?: string | null;
	comments?: number | null;
	comments_enabled?: boolean | null;
	user?: Out_nullable_simple_user | null;
	comments_url?: string | null;
	owner?: Out_simple_user | null;
	truncated?: boolean | null;
	forks?: Array<unknown | null> | null;
	history?: Array<unknown | null> | null;
} & Record<string, unknown>;
type Out_billing_ai_credit_usage_report_org = {
	timePeriod?:
		| ({
				year?: number | null;
				month?: number | null;
				day?: number | null;
		  } & Record<string, unknown>)
		| null;
	organization?: string | null;
	user?: string | null;
	product?: string | null;
	model?: string | null;
	usageItems?: Array<
		| ({
				product?: string | null;
				sku?: string | null;
				model?: string | null;
				unitType?: string | null;
				pricePerUnit?: number | null;
				grossQuantity?: number | null;
				grossAmount?: number | null;
				discountQuantity?: number | null;
				discountAmount?: number | null;
				netQuantity?: number | null;
				netAmount?: number | null;
				tokenInput?: number | null;
				tokenOutput?: number | null;
				tokenImageInput?: number | null;
				tokenImageOutput?: number | null;
				tokenCacheRead?: number | null;
				tokenCacheWrite?: number | null;
		  } & Record<string, unknown>)
		| null
	> | null;
} & Record<string, unknown>;
type Out_billing_ai_credit_usage_report_user = {
	timePeriod?:
		| ({
				year?: number | null;
				month?: number | null;
				day?: number | null;
		  } & Record<string, unknown>)
		| null;
	user?: string | null;
	product?: string | null;
	model?: string | null;
	usageItems?: Array<
		| ({
				product?: string | null;
				sku?: string | null;
				model?: string | null;
				unitType?: string | null;
				pricePerUnit?: number | null;
				grossQuantity?: number | null;
				grossAmount?: number | null;
				discountQuantity?: number | null;
				discountAmount?: number | null;
				netQuantity?: number | null;
				netAmount?: number | null;
				tokenInput?: number | null;
				tokenOutput?: number | null;
				tokenImageInput?: number | null;
				tokenImageOutput?: number | null;
				tokenCacheRead?: number | null;
				tokenCacheWrite?: number | null;
		  } & Record<string, unknown>)
		| null
	> | null;
} & Record<string, unknown>;
type Out_billing_premium_request_usage_report_org = {
	timePeriod?:
		| ({
				year?: number | null;
				month?: number | null;
				day?: number | null;
		  } & Record<string, unknown>)
		| null;
	organization?: string | null;
	user?: string | null;
	product?: string | null;
	model?: string | null;
	usageItems?: Array<
		| ({
				product?: string | null;
				sku?: string | null;
				model?: string | null;
				unitType?: string | null;
				pricePerUnit?: number | null;
				grossQuantity?: number | null;
				grossAmount?: number | null;
				discountQuantity?: number | null;
				discountAmount?: number | null;
				netQuantity?: number | null;
				netAmount?: number | null;
		  } & Record<string, unknown>)
		| null
	> | null;
} & Record<string, unknown>;
type Out_billing_premium_request_usage_report_user = {
	timePeriod?:
		| ({
				year?: number | null;
				month?: number | null;
				day?: number | null;
		  } & Record<string, unknown>)
		| null;
	user?: string | null;
	product?: string | null;
	model?: string | null;
	usageItems?: Array<
		| ({
				product?: string | null;
				sku?: string | null;
				model?: string | null;
				unitType?: string | null;
				pricePerUnit?: number | null;
				grossQuantity?: number | null;
				grossAmount?: number | null;
				discountQuantity?: number | null;
				discountAmount?: number | null;
				netQuantity?: number | null;
				netAmount?: number | null;
		  } & Record<string, unknown>)
		| null
	> | null;
} & Record<string, unknown>;
type Out_billing_usage_report = {
	usageItems?: Array<
		| ({
				date?: string | null;
				product?: string | null;
				sku?: string | null;
				quantity?: number | null;
				unitType?: string | null;
				pricePerUnit?: number | null;
				grossAmount?: number | null;
				discountAmount?: number | null;
				netAmount?: number | null;
				organizationName?: string | null;
				repositoryName?: string | null;
		  } & Record<string, unknown>)
		| null
	> | null;
} & Record<string, unknown>;
type Out_billing_usage_report_user = {
	usageItems?: Array<
		| ({
				date?: string | null;
				product?: string | null;
				sku?: string | null;
				quantity?: number | null;
				unitType?: string | null;
				pricePerUnit?: number | null;
				grossAmount?: number | null;
				discountAmount?: number | null;
				netAmount?: number | null;
				repositoryName?: string | null;
		  } & Record<string, unknown>)
		| null
	> | null;
} & Record<string, unknown>;
type Out_billing_usage_summary_report_org = {
	timePeriod?:
		| ({
				year?: number | null;
				month?: number | null;
				day?: number | null;
		  } & Record<string, unknown>)
		| null;
	organization?: string | null;
	repository?: string | null;
	product?: string | null;
	sku?: string | null;
	usageItems?: Array<
		| ({
				product?: string | null;
				sku?: string | null;
				unitType?: string | null;
				pricePerUnit?: number | null;
				grossQuantity?: number | null;
				grossAmount?: number | null;
				discountQuantity?: number | null;
				discountAmount?: number | null;
				netQuantity?: number | null;
				netAmount?: number | null;
		  } & Record<string, unknown>)
		| null
	> | null;
} & Record<string, unknown>;
type Out_billing_usage_summary_report_user = {
	timePeriod?:
		| ({
				year?: number | null;
				month?: number | null;
				day?: number | null;
		  } & Record<string, unknown>)
		| null;
	user?: string | null;
	repository?: string | null;
	product?: string | null;
	sku?: string | null;
	usageItems?: Array<
		| ({
				product?: string | null;
				sku?: string | null;
				unitType?: string | null;
				pricePerUnit?: number | null;
				grossQuantity?: number | null;
				grossAmount?: number | null;
				discountQuantity?: number | null;
				discountAmount?: number | null;
				netQuantity?: number | null;
				netAmount?: number | null;
		  } & Record<string, unknown>)
		| null
	> | null;
} & Record<string, unknown>;
type Out_blob = {
	content?: string | null;
	encoding?: string | null;
	url?: string | null;
	sha?: string | null;
	size?: number | null;
	node_id?: string | null;
	highlighted_content?: string | null;
} & Record<string, unknown>;
type Out_blocked_by_added_issue_event = {
	id?: number | null;
	node_id?: string | null;
	url?: string | null;
	actor?: Out_simple_user | null;
	event?: string | null;
	commit_id?: string | null;
	commit_url?: string | null;
	created_at?: string | null;
	performed_via_github_app?: Out_nullable_integration | null;
	blocked_by?: Out_nullable_issue_reference | null;
} & Record<string, unknown>;
type Out_blocked_by_removed_issue_event = {
	id?: number | null;
	node_id?: string | null;
	url?: string | null;
	actor?: Out_simple_user | null;
	event?: string | null;
	commit_id?: string | null;
	commit_url?: string | null;
	created_at?: string | null;
	performed_via_github_app?: Out_nullable_integration | null;
	blocked_by?: Out_nullable_issue_reference | null;
} & Record<string, unknown>;
type Out_blocking_added_issue_event = {
	id?: number | null;
	node_id?: string | null;
	url?: string | null;
	actor?: Out_simple_user | null;
	event?: string | null;
	commit_id?: string | null;
	commit_url?: string | null;
	created_at?: string | null;
	performed_via_github_app?: Out_nullable_integration | null;
	blocking?: Out_nullable_issue_reference | null;
} & Record<string, unknown>;
type Out_blocking_removed_issue_event = {
	id?: number | null;
	node_id?: string | null;
	url?: string | null;
	actor?: Out_simple_user | null;
	event?: string | null;
	commit_id?: string | null;
	commit_url?: string | null;
	created_at?: string | null;
	performed_via_github_app?: Out_nullable_integration | null;
	blocking?: Out_nullable_issue_reference | null;
} & Record<string, unknown>;
type Out_branch_protection = {
	url?: string | null;
	enabled?: boolean | null;
	required_status_checks?: Out_protected_branch_required_status_check | null;
	enforce_admins?: Out_protected_branch_admin_enforced | null;
	required_pull_request_reviews?: Out_protected_branch_pull_request_review | null;
	restrictions?: Out_branch_restriction_policy | null;
	required_linear_history?:
		| ({
				enabled?: boolean | null;
		  } & Record<string, unknown>)
		| null;
	allow_force_pushes?:
		| ({
				enabled?: boolean | null;
		  } & Record<string, unknown>)
		| null;
	allow_deletions?:
		| ({
				enabled?: boolean | null;
		  } & Record<string, unknown>)
		| null;
	block_creations?:
		| ({
				enabled?: boolean | null;
		  } & Record<string, unknown>)
		| null;
	required_conversation_resolution?:
		| ({
				enabled?: boolean | null;
		  } & Record<string, unknown>)
		| null;
	name?: string | null;
	protection_url?: string | null;
	required_signatures?:
		| ({
				url?: string | null;
				enabled?: boolean | null;
		  } & Record<string, unknown>)
		| null;
	lock_branch?:
		| ({
				enabled?: boolean | null;
		  } & Record<string, unknown>)
		| null;
	allow_fork_syncing?:
		| ({
				enabled?: boolean | null;
		  } & Record<string, unknown>)
		| null;
} & Record<string, unknown>;
type Out_branch_restriction_policy = {
	url?: string | null;
	users_url?: string | null;
	teams_url?: string | null;
	apps_url?: string | null;
	users?: Array<
		| ({
				login?: string | null;
				id?: number | null;
				node_id?: string | null;
				avatar_url?: string | null;
				gravatar_id?: string | null;
				url?: string | null;
				html_url?: string | null;
				followers_url?: string | null;
				following_url?: string | null;
				gists_url?: string | null;
				starred_url?: string | null;
				subscriptions_url?: string | null;
				organizations_url?: string | null;
				repos_url?: string | null;
				events_url?: string | null;
				received_events_url?: string | null;
				type?: string | null;
				site_admin?: boolean | null;
				user_view_type?: string | null;
		  } & Record<string, unknown>)
		| null
	> | null;
	teams?: Array<Out_team | null> | null;
	apps?: Array<
		| ({
				id?: number | null;
				slug?: string | null;
				node_id?: string | null;
				owner?:
					| ({
							login?: string | null;
							id?: number | null;
							node_id?: string | null;
							url?: string | null;
							repos_url?: string | null;
							events_url?: string | null;
							hooks_url?: string | null;
							issues_url?: string | null;
							members_url?: string | null;
							public_members_url?: string | null;
							avatar_url?: string | null;
							description?: string | null;
							gravatar_id?: string | null;
							html_url?: string | null;
							followers_url?: string | null;
							following_url?: string | null;
							gists_url?: string | null;
							starred_url?: string | null;
							subscriptions_url?: string | null;
							organizations_url?: string | null;
							received_events_url?: string | null;
							type?: string | null;
							site_admin?: boolean | null;
							user_view_type?: string | null;
					  } & Record<string, unknown>)
					| null;
				name?: string | null;
				client_id?: string | null;
				description?: string | null;
				external_url?: string | null;
				html_url?: string | null;
				created_at?: string | null;
				updated_at?: string | null;
				permissions?:
					| ({
							metadata?: string | null;
							contents?: string | null;
							issues?: string | null;
							single_file?: string | null;
					  } & Record<string, unknown>)
					| null;
				events?: Array<string | null> | null;
		  } & Record<string, unknown>)
		| null
	> | null;
} & Record<string, unknown>;
type Out_branch_short = {
	name?: string | null;
	commit?:
		| ({
				sha?: string | null;
				url?: string | null;
		  } & Record<string, unknown>)
		| null;
	protected?: boolean | null;
} & Record<string, unknown>;
type Out_branch_with_protection = {
	name?: string | null;
	commit?: Out_commit | null;
	_links?:
		| ({
				html?: string | null;
				self?: string | null;
		  } & Record<string, unknown>)
		| null;
	protected?: boolean | null;
	protection?: Out_branch_protection | null;
	protection_url?: string | null;
	pattern?: string | null;
	required_approving_review_count?: number | null;
} & Record<string, unknown>;
type Out_budget = {
	id?: string | null;
	budget_type?:
		| ('SkuPricing' | (string & {}))
		| ('ProductPricing' | (string & {}))
		| null;
	budget_amount?: number | null;
	prevent_further_usage?: boolean | null;
	budget_scope?:
		| 'enterprise'
		| 'organization'
		| 'repository'
		| 'cost_center'
		| 'multi_user_customer'
		| 'multi_user_cost_center'
		| 'user'
		| (string & {})
		| null;
	budget_entity_name?: string | null;
	user?: string | null;
	consumed_amount?: number | null;
	budget_product_sku?: string | null;
	budget_alerting?:
		| ({
				will_alert?: boolean | null;
				alert_recipients?: Array<string | null> | null;
		  } & Record<string, unknown>)
		| null;
	expires_at?: string | null;
} & Record<string, unknown>;
type Out_campaign_state = 'open' | 'closed' | (string & {});
type Out_campaign_summary = {
	number?: number | null;
	created_at?: string | null;
	updated_at?: string | null;
	name?: string | null;
	description?: string | null;
	managers?: Array<Out_simple_user | null> | null;
	team_managers?: Array<Out_team | null> | null;
	published_at?: string | null;
	ends_at?: string | null;
	closed_at?: string | null;
	state?: Out_campaign_state | null;
	contact_link?: string | null;
	alert_stats?:
		| ({
				open_count?: number | null;
				closed_count?: number | null;
				in_progress_count?: number | null;
		  } & Record<string, unknown>)
		| null;
} & Record<string, unknown>;
type Out_check_annotation = {
	path?: string | null;
	start_line?: number | null;
	end_line?: number | null;
	start_column?: number | null;
	end_column?: number | null;
	annotation_level?: string | null;
	title?: string | null;
	message?: string | null;
	raw_details?: string | null;
	blob_href?: string | null;
} & Record<string, unknown>;
type Out_check_automated_security_fixes = {
	enabled?: boolean | null;
	paused?: boolean | null;
} & Record<string, unknown>;
type Out_check_immutable_releases = {
	enabled?: boolean | null;
	enforced_by_owner?: boolean | null;
} & Record<string, unknown>;
type Out_check_run = {
	id?: number | null;
	head_sha?: string | null;
	node_id?: string | null;
	external_id?: string | null;
	url?: string | null;
	html_url?: string | null;
	details_url?: string | null;
	status?:
		| 'queued'
		| 'in_progress'
		| 'completed'
		| 'waiting'
		| 'requested'
		| 'pending'
		| (string & {})
		| null;
	conclusion?:
		| (
				| 'success'
				| 'failure'
				| 'neutral'
				| 'cancelled'
				| 'skipped'
				| 'timed_out'
				| 'action_required'
				| (string & {})
		  )
		| null;
	started_at?: string | null;
	completed_at?: string | null;
	output?:
		| ({
				title?: string | null;
				summary?: string | null;
				text?: string | null;
				annotations_count?: number | null;
				annotations_url?: string | null;
		  } & Record<string, unknown>)
		| null;
	name?: string | null;
	check_suite?:
		| ({
				id?: number | null;
		  } & Record<string, unknown>)
		| null;
	app?: Out_nullable_integration | null;
	pull_requests?: Array<Out_pull_request_minimal | null> | null;
	deployment?: Out_deployment_simple | null;
} & Record<string, unknown>;
type Out_check_suite = {
	id?: number | null;
	node_id?: string | null;
	head_branch?: string | null;
	head_sha?: string | null;
	status?:
		| (
				| 'queued'
				| 'in_progress'
				| 'completed'
				| 'waiting'
				| 'requested'
				| 'pending'
				| (string & {})
		  )
		| null;
	conclusion?:
		| (
				| 'success'
				| 'failure'
				| 'neutral'
				| 'cancelled'
				| 'skipped'
				| 'timed_out'
				| 'action_required'
				| 'startup_failure'
				| 'stale'
				| null
		  )
		| null;
	url?: string | null;
	before?: string | null;
	after?: string | null;
	pull_requests?: Array<Out_pull_request_minimal | null> | null;
	app?: Out_nullable_integration | null;
	repository?: Out_minimal_repository | null;
	created_at?: string | null;
	updated_at?: string | null;
	head_commit?: Out_simple_commit | null;
	latest_check_runs_count?: number | null;
	check_runs_url?: string | null;
	rerequestable?: boolean | null;
	runs_rerequestable?: boolean | null;
} & Record<string, unknown>;
type Out_check_suite_preference = {
	preferences?:
		| ({
				auto_trigger_checks?: Array<
					| ({
							app_id?: number | null;
							setting?: boolean | null;
					  } & Record<string, unknown>)
					| null
				> | null;
		  } & Record<string, unknown>)
		| null;
	repository?: Out_minimal_repository | null;
} & Record<string, unknown>;
type Out_clone_traffic = {
	count?: number | null;
	uniques?: number | null;
	clones?: Array<Out_traffic | null> | null;
} & Record<string, unknown>;
type Out_code_frequency_stat = Array<number | null>;
type Out_code_of_conduct = {
	key?: string | null;
	name?: string | null;
	url?: string | null;
	body?: string | null;
	html_url?: string | null;
} & Record<string, unknown>;
type Out_code_of_conduct_simple = {
	url?: string | null;
	key?: string | null;
	name?: string | null;
	html_url?: string | null;
} & Record<string, unknown>;
type Out_code_quality_finding = {
	number?: number | null;
	state?: 'open' | 'dismissed' | (string & {}) | null;
	url?: string | null;
	rule?: Out_code_quality_finding_rule | null;
	location?: Out_code_quality_finding_location | null;
	message?: Out_code_quality_finding_message | null;
	created_at?: string | null;
} & Record<string, unknown>;
type Out_code_quality_finding_location = {
	path?: string | null;
	start_line?: number | null;
	start_column?: number | null;
	end_line?: number | null;
	end_column?: number | null;
} & Record<string, unknown>;
type Out_code_quality_finding_message = {
	text?: string | null;
	markdown?: string | null;
} & Record<string, unknown>;
type Out_code_quality_finding_rule = {
	id?: string | null;
	title?: string | null;
	description?: string | null;
	help?: string | null;
	severity?: 'error' | 'warning' | 'note' | 'none' | (string & {}) | null;
	category?: 'none' | 'maintainability' | 'reliability' | (string & {}) | null;
} & Record<string, unknown>;
type Out_code_quality_setup = {
	state?: 'configured' | 'not-configured' | (string & {}) | null;
	languages?: Array<
		| 'csharp'
		| 'go'
		| 'java-kotlin'
		| 'javascript-typescript'
		| 'python'
		| 'ruby'
		| 'rust'
		| (string & {})
		| null
	> | null;
	runner_type?: ('standard' | 'labeled' | (string & {})) | null;
	runner_label?: string | null;
	updated_at?: string | null;
	schedule?: ('weekly' | (string & {})) | null;
	ai_findings_option?: ('disabled' | 'on_push' | (string & {})) | null;
} & Record<string, unknown>;
type Out_code_quality_setup_update_response = {
	run_id?: number | null;
	run_url?: string | null;
} & Record<string, unknown>;
type Out_code_scanning_ai_scan_enablement = {
	pr_scan?: 'enabled' | 'disabled' | (string & {}) | null;
	repository_scan?: 'enabled' | 'disabled' | (string & {}) | null;
} & Record<string, unknown>;
type Out_code_scanning_ai_scan_org_settings = {
	pr_scan?: 'enabled' | 'disabled' | (string & {}) | null;
	repository_scan?: 'enabled' | 'disabled' | (string & {}) | null;
} & Record<string, unknown>;
type Out_code_scanning_alert = {
	number?: Out_alert_number | null;
	created_at?: Out_alert_created_at | null;
	updated_at?: Out_alert_updated_at | null;
	url?: Out_alert_url | null;
	html_url?: Out_alert_html_url | null;
	instances_url?: Out_alert_instances_url | null;
	state?: Out_code_scanning_alert_state | null;
	fixed_at?: Out_alert_fixed_at | null;
	dismissed_by?: Out_nullable_simple_user | null;
	dismissed_at?: Out_alert_dismissed_at | null;
	dismissed_reason?: Out_code_scanning_alert_dismissed_reason | null;
	dismissed_comment?: Out_code_scanning_alert_dismissed_comment | null;
	rule?: Out_code_scanning_alert_rule | null;
	tool?: Out_code_scanning_analysis_tool | null;
	most_recent_instance?: Out_code_scanning_alert_instance | null;
	dismissal_approved_by?: Out_nullable_simple_user | null;
	assignees?: Array<Out_simple_user | null> | null;
	linked_pull_requests?: Array<Out_pull_request_simple | null> | null;
	linked_issues?: Array<Out_code_scanning_alert_linked_issue | null> | null;
} & Record<string, unknown>;
type Out_code_scanning_alert_classification =
	| ('source' | 'generated' | 'test' | 'library' | (string & {}))
	| null;
type Out_code_scanning_alert_dismissed_comment = string | null;
type Out_code_scanning_alert_dismissed_reason =
	| (
			| 'false positive'
			| "won't fix"
			| 'used in tests'
			| 'mitigated'
			| (string & {})
	  )
	| null;
type Out_code_scanning_alert_environment = string;
type Out_code_scanning_alert_instance = {
	ref?: Out_code_scanning_ref | null;
	analysis_key?: Out_code_scanning_analysis_analysis_key | null;
	environment?: Out_code_scanning_alert_environment | null;
	category?: Out_code_scanning_analysis_category | null;
	state?: Out_code_scanning_alert_state | null;
	commit_sha?: string | null;
	message?:
		| ({
				text?: string | null;
				markdown?: string | null;
		  } & Record<string, unknown>)
		| null;
	location?: Out_code_scanning_alert_location | null;
	html_url?: string | null;
	classifications?: Array<Out_code_scanning_alert_classification | null> | null;
} & Record<string, unknown>;
type Out_code_scanning_alert_instance_list = {
	ref?: Out_code_scanning_ref | null;
	analysis_key?: Out_code_scanning_analysis_analysis_key | null;
	environment?: Out_code_scanning_alert_environment | null;
	category?: Out_code_scanning_analysis_category | null;
	state?: Out_code_scanning_alert_instance_state | null;
	commit_sha?: string | null;
	message?:
		| ({
				text?: string | null;
		  } & Record<string, unknown>)
		| null;
	location?: Out_code_scanning_alert_location | null;
	html_url?: string | null;
	classifications?: Array<Out_code_scanning_alert_classification | null> | null;
} & Record<string, unknown>;
type Out_code_scanning_alert_instance_state =
	| ('open' | 'fixed' | (string & {}))
	| null;
type Out_code_scanning_alert_items = {
	number?: Out_alert_number | null;
	created_at?: Out_alert_created_at | null;
	updated_at?: Out_alert_updated_at | null;
	url?: Out_alert_url | null;
	html_url?: Out_alert_html_url | null;
	instances_url?: Out_alert_instances_url | null;
	state?: Out_code_scanning_alert_state | null;
	fixed_at?: Out_alert_fixed_at | null;
	dismissed_by?: Out_nullable_simple_user | null;
	dismissed_at?: Out_alert_dismissed_at | null;
	dismissed_reason?: Out_code_scanning_alert_dismissed_reason | null;
	dismissed_comment?: Out_code_scanning_alert_dismissed_comment | null;
	rule?: Out_code_scanning_alert_rule_summary | null;
	tool?: Out_code_scanning_analysis_tool | null;
	most_recent_instance?: Out_code_scanning_alert_instance | null;
	dismissal_approved_by?: Out_nullable_simple_user | null;
	assignees?: Array<Out_simple_user | null> | null;
	linked_pull_requests?: Array<Out_pull_requests_on_alerts | null> | null;
	linked_issues?: Array<Out_code_scanning_alert_linked_issue | null> | null;
} & Record<string, unknown>;
type Out_code_scanning_alert_linked_issue = {
	number?: number | null;
	title?: string | null;
	state?: string | null;
	url?: string | null;
	html_url?: string | null;
	repository?: Out_simple_repository | null;
	issue_type?: Out_issue_type | null;
} & Record<string, unknown>;
type Out_code_scanning_alert_location = {
	path?: string | null;
	start_line?: number | null;
	end_line?: number | null;
	start_column?: number | null;
	end_column?: number | null;
} & Record<string, unknown>;
type Out_code_scanning_alert_rule = {
	id?: string | null;
	name?: string | null;
	severity?: ('none' | 'note' | 'warning' | 'error' | (string & {})) | null;
	security_severity_level?:
		| ('low' | 'medium' | 'high' | 'critical' | (string & {}))
		| null;
	description?: string | null;
	full_description?: string | null;
	tags?: Array<string | null> | null;
	help?: string | null;
	help_uri?: string | null;
} & Record<string, unknown>;
type Out_code_scanning_alert_rule_summary = {
	id?: string | null;
	name?: string | null;
	severity?: ('none' | 'note' | 'warning' | 'error' | (string & {})) | null;
	security_severity_level?:
		| ('low' | 'medium' | 'high' | 'critical' | (string & {}))
		| null;
	description?: string | null;
	full_description?: string | null;
	tags?: Array<string | null> | null;
	help?: string | null;
	help_uri?: string | null;
} & Record<string, unknown>;
type Out_code_scanning_alert_state =
	| ('open' | 'dismissed' | 'fixed' | (string & {}))
	| null;
type Out_code_scanning_analysis = {
	ref?: Out_code_scanning_ref | null;
	commit_sha?: Out_code_scanning_analysis_commit_sha | null;
	analysis_key?: Out_code_scanning_analysis_analysis_key | null;
	environment?: Out_code_scanning_analysis_environment | null;
	category?: Out_code_scanning_analysis_category | null;
	error?: string | null;
	created_at?: Out_code_scanning_analysis_created_at | null;
	results_count?: number | null;
	rules_count?: number | null;
	id?: number | null;
	url?: Out_code_scanning_analysis_url | null;
	sarif_id?: Out_code_scanning_analysis_sarif_id | null;
	tool?: Out_code_scanning_analysis_tool | null;
	deletable?: boolean | null;
	warning?: string | null;
} & Record<string, unknown>;
type Out_code_scanning_analysis_analysis_key = string;
type Out_code_scanning_analysis_category = string;
type Out_code_scanning_analysis_commit_sha = string;
type Out_code_scanning_analysis_created_at = string;
type Out_code_scanning_analysis_deletion = {
	next_analysis_url?: string | null;
	confirm_delete_url?: string | null;
} & Record<string, unknown>;
type Out_code_scanning_analysis_environment = string;
type Out_code_scanning_analysis_sarif_id = string;
type Out_code_scanning_analysis_tool = {
	name?: Out_code_scanning_analysis_tool_name | null;
	version?: Out_code_scanning_analysis_tool_version | null;
	guid?: Out_code_scanning_analysis_tool_guid | null;
} & Record<string, unknown>;
type Out_code_scanning_analysis_tool_guid = string | null;
type Out_code_scanning_analysis_tool_name = string;
type Out_code_scanning_analysis_tool_version = string | null;
type Out_code_scanning_analysis_url = string;
type Out_code_scanning_autofix = {
	status?: Out_code_scanning_autofix_status | null;
	description?: Out_code_scanning_autofix_description | null;
	started_at?: Out_code_scanning_autofix_started_at | null;
} & Record<string, unknown>;
type Out_code_scanning_autofix_commits_response = {
	target_ref?: string | null;
	sha?: string | null;
} & Record<string, unknown>;
type Out_code_scanning_autofix_description = string | null;
type Out_code_scanning_autofix_started_at = string;
type Out_code_scanning_autofix_status =
	| 'pending'
	| 'error'
	| 'success'
	| 'outdated'
	| (string & {});
type Out_code_scanning_codeql_database = {
	id?: number | null;
	name?: string | null;
	language?: string | null;
	uploader?: Out_simple_user | null;
	content_type?: string | null;
	size?: number | null;
	created_at?: string | null;
	updated_at?: string | null;
	url?: string | null;
	commit_oid?: string | null;
} & Record<string, unknown>;
type Out_code_scanning_default_setup = {
	state?: 'configured' | 'not-configured' | (string & {}) | null;
	languages?: Array<
		| 'actions'
		| 'c-cpp'
		| 'csharp'
		| 'go'
		| 'java-kotlin'
		| 'javascript-typescript'
		| 'javascript'
		| 'python'
		| 'ruby'
		| 'typescript'
		| 'swift'
		| (string & {})
		| null
	> | null;
	runner_type?: ('standard' | 'labeled' | (string & {})) | null;
	runner_label?: string | null;
	query_suite?: 'default' | 'extended' | (string & {}) | null;
	threat_model?: 'remote' | 'remote_and_local' | (string & {}) | null;
	updated_at?: string | null;
	schedule?: ('weekly' | (string & {})) | null;
} & Record<string, unknown>;
type Out_code_scanning_default_setup_update_response = {
	run_id?: number | null;
	run_url?: string | null;
} & Record<string, unknown>;
type Out_code_scanning_organization_alert_items = {
	number?: Out_alert_number | null;
	created_at?: Out_alert_created_at | null;
	updated_at?: Out_alert_updated_at | null;
	url?: Out_alert_url | null;
	html_url?: Out_alert_html_url | null;
	instances_url?: Out_alert_instances_url | null;
	state?: Out_code_scanning_alert_state | null;
	fixed_at?: Out_alert_fixed_at | null;
	dismissed_by?: Out_nullable_simple_user | null;
	dismissed_at?: Out_alert_dismissed_at | null;
	dismissed_reason?: Out_code_scanning_alert_dismissed_reason | null;
	dismissed_comment?: Out_code_scanning_alert_dismissed_comment | null;
	rule?: Out_code_scanning_alert_rule_summary | null;
	tool?: Out_code_scanning_analysis_tool | null;
	most_recent_instance?: Out_code_scanning_alert_instance | null;
	repository?: Out_simple_repository | null;
	dismissal_approved_by?: Out_nullable_simple_user | null;
	assignees?: Array<Out_simple_user | null> | null;
} & Record<string, unknown>;
type Out_code_scanning_ref = string;
type Out_code_scanning_sarifs_receipt = {
	id?: Out_code_scanning_analysis_sarif_id | null;
	url?: string | null;
} & Record<string, unknown>;
type Out_code_scanning_sarifs_status = {
	processing_status?: 'pending' | 'complete' | 'failed' | (string & {}) | null;
	analyses_url?: string | null;
	errors?: Array<string | null> | null;
} & Record<string, unknown>;
type Out_code_scanning_variant_analysis = {
	id?: number | null;
	controller_repo?: Out_simple_repository | null;
	actor?: Out_simple_user | null;
	query_language?: Out_code_scanning_variant_analysis_language | null;
	query_pack_url?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
	completed_at?: string | null;
	status?:
		| 'in_progress'
		| 'succeeded'
		| 'failed'
		| 'cancelled'
		| (string & {})
		| null;
	actions_workflow_run_id?: number | null;
	failure_reason?:
		| 'no_repos_queried'
		| 'actions_workflow_run_failed'
		| 'internal_error'
		| (string & {})
		| null;
	scanned_repositories?: Array<
		| ({
				repository?: Out_code_scanning_variant_analysis_repository | null;
				analysis_status?: Out_code_scanning_variant_analysis_status | null;
				result_count?: number | null;
				artifact_size_in_bytes?: number | null;
				failure_message?: string | null;
		  } & Record<string, unknown>)
		| null
	> | null;
	skipped_repositories?:
		| ({
				access_mismatch_repos?: Out_code_scanning_variant_analysis_skipped_repo_group | null;
				not_found_repos?:
					| ({
							repository_count?: number | null;
							repository_full_names?: Array<string | null> | null;
					  } & Record<string, unknown>)
					| null;
				no_codeql_db_repos?: Out_code_scanning_variant_analysis_skipped_repo_group | null;
				over_limit_repos?: Out_code_scanning_variant_analysis_skipped_repo_group | null;
		  } & Record<string, unknown>)
		| null;
} & Record<string, unknown>;
type Out_code_scanning_variant_analysis_language =
	| 'actions'
	| 'cpp'
	| 'csharp'
	| 'go'
	| 'java'
	| 'javascript'
	| 'python'
	| 'ruby'
	| 'rust'
	| 'swift'
	| (string & {});
type Out_code_scanning_variant_analysis_repo_task = {
	repository?: Out_simple_repository | null;
	analysis_status?: Out_code_scanning_variant_analysis_status | null;
	artifact_size_in_bytes?: number | null;
	result_count?: number | null;
	failure_message?: string | null;
	database_commit_sha?: string | null;
	source_location_prefix?: string | null;
	artifact_url?: string | null;
} & Record<string, unknown>;
type Out_code_scanning_variant_analysis_repository = {
	id?: number | null;
	name?: string | null;
	full_name?: string | null;
	private?: boolean | null;
	stargazers_count?: number | null;
	updated_at?: string | null;
} & Record<string, unknown>;
type Out_code_scanning_variant_analysis_skipped_repo_group = {
	repository_count?: number | null;
	repositories?: Array<Out_code_scanning_variant_analysis_repository | null> | null;
} & Record<string, unknown>;
type Out_code_scanning_variant_analysis_status =
	| 'pending'
	| 'in_progress'
	| 'succeeded'
	| 'failed'
	| 'canceled'
	| 'timed_out'
	| (string & {});
type Out_code_search_result_item = {
	name?: string | null;
	path?: string | null;
	sha?: string | null;
	url?: string | null;
	git_url?: string | null;
	html_url?: string | null;
	repository?: Out_minimal_repository | null;
	score?: number | null;
	file_size?: number | null;
	language?: string | null;
	last_modified_at?: string | null;
	line_numbers?: Array<string | null> | null;
	text_matches?: Out_search_result_text_matches | null;
} & Record<string, unknown>;
type Out_code_security_configuration = {
	id?: number | null;
	name?: string | null;
	target_type?: 'global' | 'organization' | 'enterprise' | (string & {}) | null;
	description?: string | null;
	advanced_security?:
		| 'enabled'
		| 'disabled'
		| 'code_security'
		| 'secret_protection'
		| (string & {})
		| null;
	dependency_graph?: 'enabled' | 'disabled' | 'not_set' | (string & {}) | null;
	dependency_graph_autosubmit_action?:
		| 'enabled'
		| 'disabled'
		| 'not_set'
		| (string & {})
		| null;
	dependency_graph_autosubmit_action_options?:
		| ({
				labeled_runners?: boolean | null;
		  } & Record<string, unknown>)
		| null;
	dependabot_alerts?: 'enabled' | 'disabled' | 'not_set' | (string & {}) | null;
	dependabot_reachability?:
		| 'enabled'
		| 'disabled'
		| 'not_set'
		| (string & {})
		| null;
	dependabot_security_updates?:
		| 'enabled'
		| 'disabled'
		| 'not_set'
		| (string & {})
		| null;
	dependabot_delegated_alert_dismissal?:
		| ('enabled' | 'disabled' | 'not_set' | (string & {}))
		| null;
	code_scanning_options?:
		| ({
				allow_advanced?: boolean | null;
		  } & Record<string, unknown>)
		| null;
	code_scanning_default_setup?:
		| 'enabled'
		| 'disabled'
		| 'not_set'
		| (string & {})
		| null;
	code_scanning_default_setup_options?:
		| ({
				runner_type?:
					| ('standard' | 'labeled' | 'not_set' | (string & {}))
					| null;
				runner_label?: string | null;
		  } & Record<string, unknown>)
		| null;
	code_scanning_delegated_alert_dismissal?:
		| 'enabled'
		| 'disabled'
		| 'not_set'
		| (string & {})
		| null;
	secret_scanning?: 'enabled' | 'disabled' | 'not_set' | (string & {}) | null;
	secret_scanning_push_protection?:
		| 'enabled'
		| 'disabled'
		| 'not_set'
		| (string & {})
		| null;
	secret_scanning_delegated_bypass?:
		| 'enabled'
		| 'disabled'
		| 'not_set'
		| (string & {})
		| null;
	secret_scanning_delegated_bypass_options?:
		| ({
				reviewers?: Array<
					| ({
							reviewer_id?: number | null;
							reviewer_type?: 'TEAM' | 'ROLE' | (string & {}) | null;
							mode?: 'ALWAYS' | 'EXEMPT' | (string & {}) | null;
							security_configuration_id?: number | null;
					  } & Record<string, unknown>)
					| null
				> | null;
		  } & Record<string, unknown>)
		| null;
	secret_scanning_validity_checks?:
		| 'enabled'
		| 'disabled'
		| 'not_set'
		| (string & {})
		| null;
	secret_scanning_non_provider_patterns?:
		| 'enabled'
		| 'disabled'
		| 'not_set'
		| (string & {})
		| null;
	secret_scanning_generic_secrets?:
		| 'enabled'
		| 'disabled'
		| 'not_set'
		| (string & {})
		| null;
	secret_scanning_generic_secrets_push_protection?:
		| 'enabled'
		| 'disabled'
		| 'not_set'
		| (string & {})
		| null;
	secret_scanning_delegated_alert_dismissal?:
		| 'enabled'
		| 'disabled'
		| 'not_set'
		| (string & {})
		| null;
	secret_scanning_extended_metadata?:
		| 'enabled'
		| 'disabled'
		| 'not_set'
		| (string & {})
		| null;
	private_vulnerability_reporting?:
		| 'enabled'
		| 'disabled'
		| 'not_set'
		| (string & {})
		| null;
	enforcement?:
		| 'enforced'
		| 'unenforced'
		| 'enterprise_enforced'
		| (string & {})
		| null;
	url?: string | null;
	html_url?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
} & Record<string, unknown>;
type Out_code_security_configuration_for_repository = {
	status?:
		| 'attached'
		| 'attaching'
		| 'detached'
		| 'removed'
		| 'enforced'
		| 'failed'
		| 'updating'
		| 'removed_by_enterprise'
		| 'enterprise_enforced'
		| (string & {})
		| null;
	configuration?: Out_code_security_configuration | null;
} & Record<string, unknown>;
type Out_code_security_configuration_repositories = {
	status?:
		| 'attached'
		| 'attaching'
		| 'detached'
		| 'removed'
		| 'enforced'
		| 'failed'
		| 'updating'
		| 'removed_by_enterprise'
		| 'enterprise_enforced'
		| (string & {})
		| null;
	repository?: Out_simple_repository | null;
} & Record<string, unknown>;
type Out_code_security_default_configurations = Array<
	| ({
			default_for_new_repos?:
				| 'public'
				| 'private_and_internal'
				| 'all'
				| (string & {})
				| null;
			configuration?: Out_code_security_configuration | null;
	  } & Record<string, unknown>)
	| null
>;
type Out_codeowners_errors = {
	errors?: Array<
		| ({
				line?: number | null;
				column?: number | null;
				source?: string | null;
				kind?: string | null;
				suggestion?: string | null;
				message?: string | null;
				path?: string | null;
		  } & Record<string, unknown>)
		| null
	> | null;
} & Record<string, unknown>;
type Out_codespace = {
	id?: number | null;
	name?: string | null;
	display_name?: string | null;
	environment_id?: string | null;
	owner?: Out_simple_user | null;
	billable_owner?: Out_simple_user | null;
	repository?: Out_minimal_repository | null;
	machine?: Out_nullable_codespace_machine | null;
	devcontainer_path?: string | null;
	prebuild?: boolean | null;
	created_at?: string | null;
	updated_at?: string | null;
	last_used_at?: string | null;
	state?:
		| 'Unknown'
		| 'Created'
		| 'Queued'
		| 'Provisioning'
		| 'Available'
		| 'Awaiting'
		| 'Unavailable'
		| 'Deleted'
		| 'Moved'
		| 'Shutdown'
		| 'Archived'
		| 'Starting'
		| 'ShuttingDown'
		| 'Failed'
		| 'Exporting'
		| 'Updating'
		| 'Rebuilding'
		| (string & {})
		| null;
	url?: string | null;
	git_status?:
		| ({
				ahead?: number | null;
				behind?: number | null;
				has_unpushed_changes?: boolean | null;
				has_uncommitted_changes?: boolean | null;
				ref?: string | null;
		  } & Record<string, unknown>)
		| null;
	location?:
		| 'EastUs'
		| 'SouthEastAsia'
		| 'WestEurope'
		| 'WestUs2'
		| (string & {})
		| null;
	idle_timeout_minutes?: number | null;
	web_url?: string | null;
	machines_url?: string | null;
	start_url?: string | null;
	stop_url?: string | null;
	publish_url?: string | null;
	pulls_url?: string | null;
	recent_folders?: Array<string | null> | null;
	runtime_constraints?:
		| ({
				allowed_port_privacy_settings?: Array<string | null> | null;
		  } & Record<string, unknown>)
		| null;
	pending_operation?: boolean | null;
	pending_operation_disabled_reason?: string | null;
	idle_timeout_notice?: string | null;
	retention_period_minutes?: number | null;
	retention_expires_at?: string | null;
	last_known_stop_notice?: string | null;
} & Record<string, unknown>;
type Out_codespace_export_details = {
	state?: string | null;
	completed_at?: string | null;
	branch?: string | null;
	sha?: string | null;
	id?: string | null;
	export_url?: string | null;
	html_url?: string | null;
} & Record<string, unknown>;
type Out_codespace_machine = {
	name?: string | null;
	display_name?: string | null;
	operating_system?: string | null;
	storage_in_bytes?: number | null;
	memory_in_bytes?: number | null;
	cpus?: number | null;
	prebuild_availability?:
		| ('none' | 'ready' | 'in_progress' | (string & {}))
		| null;
} & Record<string, unknown>;
type Out_codespace_with_full_repository = {
	id?: number | null;
	name?: string | null;
	display_name?: string | null;
	environment_id?: string | null;
	owner?: Out_simple_user | null;
	billable_owner?: Out_simple_user | null;
	repository?: Out_full_repository | null;
	machine?: Out_nullable_codespace_machine | null;
	devcontainer_path?: string | null;
	prebuild?: boolean | null;
	created_at?: string | null;
	updated_at?: string | null;
	last_used_at?: string | null;
	state?:
		| 'Unknown'
		| 'Created'
		| 'Queued'
		| 'Provisioning'
		| 'Available'
		| 'Awaiting'
		| 'Unavailable'
		| 'Deleted'
		| 'Moved'
		| 'Shutdown'
		| 'Archived'
		| 'Starting'
		| 'ShuttingDown'
		| 'Failed'
		| 'Exporting'
		| 'Updating'
		| 'Rebuilding'
		| (string & {})
		| null;
	url?: string | null;
	git_status?:
		| ({
				ahead?: number | null;
				behind?: number | null;
				has_unpushed_changes?: boolean | null;
				has_uncommitted_changes?: boolean | null;
				ref?: string | null;
		  } & Record<string, unknown>)
		| null;
	location?:
		| 'EastUs'
		| 'SouthEastAsia'
		| 'WestEurope'
		| 'WestUs2'
		| (string & {})
		| null;
	idle_timeout_minutes?: number | null;
	web_url?: string | null;
	machines_url?: string | null;
	start_url?: string | null;
	stop_url?: string | null;
	publish_url?: string | null;
	pulls_url?: string | null;
	recent_folders?: Array<string | null> | null;
	runtime_constraints?:
		| ({
				allowed_port_privacy_settings?: Array<string | null> | null;
		  } & Record<string, unknown>)
		| null;
	pending_operation?: boolean | null;
	pending_operation_disabled_reason?: string | null;
	idle_timeout_notice?: string | null;
	retention_period_minutes?: number | null;
	retention_expires_at?: string | null;
} & Record<string, unknown>;
type Out_codespaces_org_secret = {
	name?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
	visibility?: 'all' | 'private' | 'selected' | (string & {}) | null;
	selected_repositories_url?: string | null;
} & Record<string, unknown>;
type Out_codespaces_permissions_check_for_devcontainer = {
	accepted?: boolean | null;
} & Record<string, unknown>;
type Out_codespaces_public_key = {
	key_id?: string | null;
	key?: string | null;
	id?: number | null;
	url?: string | null;
	title?: string | null;
	created_at?: string | null;
} & Record<string, unknown>;
type Out_codespaces_secret = {
	name?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
	visibility?: 'all' | 'private' | 'selected' | (string & {}) | null;
	selected_repositories_url?: string | null;
} & Record<string, unknown>;
type Out_codespaces_user_public_key = {
	key_id?: string | null;
	key?: string | null;
} & Record<string, unknown>;
type Out_collaborator = {
	login?: string | null;
	id?: number | null;
	email?: string | null;
	name?: string | null;
	node_id?: string | null;
	avatar_url?: string | null;
	gravatar_id?: string | null;
	url?: string | null;
	html_url?: string | null;
	followers_url?: string | null;
	following_url?: string | null;
	gists_url?: string | null;
	starred_url?: string | null;
	subscriptions_url?: string | null;
	organizations_url?: string | null;
	repos_url?: string | null;
	events_url?: string | null;
	received_events_url?: string | null;
	type?: string | null;
	site_admin?: boolean | null;
	permissions?:
		| ({
				pull?: boolean | null;
				triage?: boolean | null;
				push?: boolean | null;
				maintain?: boolean | null;
				admin?: boolean | null;
		  } & Record<string, unknown>)
		| null;
	role_name?: string | null;
	user_view_type?: string | null;
} & Record<string, unknown>;
type Out_combined_commit_status = {
	state?: string | null;
	statuses?: Array<Out_simple_commit_status | null> | null;
	sha?: string | null;
	total_count?: number | null;
	repository?: Out_minimal_repository | null;
	commit_url?: string | null;
	url?: string | null;
} & Record<string, unknown>;
type Out_commit = {
	url?: string | null;
	sha?: string | null;
	node_id?: string | null;
	html_url?: string | null;
	comments_url?: string | null;
	commit?:
		| ({
				url?: string | null;
				author?: Out_nullable_git_user | null;
				committer?: Out_nullable_git_user | null;
				message?: string | null;
				comment_count?: number | null;
				tree?:
					| ({
							sha?: string | null;
							url?: string | null;
					  } & Record<string, unknown>)
					| null;
				verification?: Out_verification | null;
		  } & Record<string, unknown>)
		| null;
	author?: (Out_simple_user | Out_empty_object) | null;
	committer?: (Out_simple_user | Out_empty_object) | null;
	parents?: Array<
		| ({
				sha?: string | null;
				url?: string | null;
				html_url?: string | null;
		  } & Record<string, unknown>)
		| null
	> | null;
	stats?:
		| ({
				additions?: number | null;
				deletions?: number | null;
				total?: number | null;
		  } & Record<string, unknown>)
		| null;
	files?: Array<Out_diff_entry | null> | null;
} & Record<string, unknown>;
type Out_commit_activity = {
	days?: Array<number | null> | null;
	total?: number | null;
	week?: number | null;
} & Record<string, unknown>;
type Out_commit_comment = {
	html_url?: string | null;
	url?: string | null;
	id?: number | null;
	node_id?: string | null;
	body?: string | null;
	path?: string | null;
	position?: number | null;
	line?: number | null;
	commit_id?: string | null;
	user?: Out_nullable_simple_user | null;
	created_at?: string | null;
	updated_at?: string | null;
	author_association?: Out_author_association | null;
	reactions?: Out_reaction_rollup | null;
} & Record<string, unknown>;
type Out_commit_comparison = {
	url?: string | null;
	html_url?: string | null;
	permalink_url?: string | null;
	diff_url?: string | null;
	patch_url?: string | null;
	base_commit?: Out_commit | null;
	merge_base_commit?: Out_commit | null;
	status?: 'diverged' | 'ahead' | 'behind' | 'identical' | (string & {}) | null;
	ahead_by?: number | null;
	behind_by?: number | null;
	total_commits?: number | null;
	commits?: Array<Out_commit | null> | null;
	files?: Array<Out_diff_entry | null> | null;
} & Record<string, unknown>;
type Out_commit_search_result_item = {
	url?: string | null;
	sha?: string | null;
	html_url?: string | null;
	comments_url?: string | null;
	commit?:
		| ({
				author?:
					| ({
							name?: string | null;
							email?: string | null;
							date?: string | null;
					  } & Record<string, unknown>)
					| null;
				committer?: Out_nullable_git_user | null;
				comment_count?: number | null;
				message?: string | null;
				tree?:
					| ({
							sha?: string | null;
							url?: string | null;
					  } & Record<string, unknown>)
					| null;
				url?: string | null;
				verification?: Out_verification | null;
		  } & Record<string, unknown>)
		| null;
	author?: Out_nullable_simple_user | null;
	committer?: Out_nullable_git_user | null;
	parents?: Array<
		| ({
				url?: string | null;
				html_url?: string | null;
				sha?: string | null;
		  } & Record<string, unknown>)
		| null
	> | null;
	repository?: Out_minimal_repository | null;
	score?: number | null;
	node_id?: string | null;
	text_matches?: Out_search_result_text_matches | null;
} & Record<string, unknown>;
type Out_community_profile = {
	health_percentage?: number | null;
	description?: string | null;
	documentation?: string | null;
	files?:
		| ({
				code_of_conduct?: Out_nullable_code_of_conduct_simple | null;
				code_of_conduct_file?: Out_nullable_community_health_file | null;
				license?: Out_nullable_license_simple | null;
				contributing?: Out_nullable_community_health_file | null;
				readme?: Out_nullable_community_health_file | null;
				issue_template?: Out_nullable_community_health_file | null;
				pull_request_template?: Out_nullable_community_health_file | null;
		  } & Record<string, unknown>)
		| null;
	updated_at?: string | null;
	content_reports_enabled?: boolean | null;
} & Record<string, unknown>;
type Out_concurrency_group = {
	group_name?: string | null;
	group_url?: string | null;
	total_count?: number | null;
	group_members?: Array<
		| ({
				run_id?: number | null;
				run_name?: string | null;
				run_url?: string | null;
				run_html_url?: string | null;
				job_id?: number | null;
				job_name?: string | null;
				job_url?: string | null;
				job_html_url?: string | null;
				status?: 'in_progress' | 'pending' | (string & {}) | null;
		  } & Record<string, unknown>)
		| null
	> | null;
} & Record<string, unknown>;
type Out_concurrency_group_list = {
	total_count?: number | null;
	concurrency_groups?: Array<
		| ({
				group_name?: string | null;
				group_url?: string | null;
				last_acquired_at?: string | null;
		  } & Record<string, unknown>)
		| null
	> | null;
} & Record<string, unknown>;
type Out_concurrency_group_run_list = {
	total_count?: number | null;
	concurrency_groups?: Array<
		| ({
				group_name?: string | null;
				group_url?: string | null;
				group_members?: Array<
					| ({
							run_id?: number | null;
							run_name?: string | null;
							run_url?: string | null;
							run_html_url?: string | null;
							position?: number | null;
							position_url?: string | null;
							job_id?: number | null;
							job_name?: string | null;
							job_url?: string | null;
							job_html_url?: string | null;
							status?: 'in_progress' | 'pending' | (string & {}) | null;
					  } & Record<string, unknown>)
					| null
				> | null;
		  } & Record<string, unknown>)
		| null
	> | null;
} & Record<string, unknown>;
type Out_content_file = {
	type?: 'file' | (string & {}) | null;
	encoding?: string | null;
	size?: number | null;
	name?: string | null;
	path?: string | null;
	content?: string | null;
	sha?: string | null;
	url?: string | null;
	git_url?: string | null;
	html_url?: string | null;
	download_url?: string | null;
	_links?:
		| ({
				git?: string | null;
				html?: string | null;
				self?: string | null;
		  } & Record<string, unknown>)
		| null;
	target?: string | null;
	submodule_git_url?: string | null;
} & Record<string, unknown>;
type Out_content_traffic = {
	path?: string | null;
	title?: string | null;
	count?: number | null;
	uniques?: number | null;
} & Record<string, unknown>;
type Out_contributor = {
	login?: string | null;
	id?: number | null;
	node_id?: string | null;
	avatar_url?: string | null;
	gravatar_id?: string | null;
	url?: string | null;
	html_url?: string | null;
	followers_url?: string | null;
	following_url?: string | null;
	gists_url?: string | null;
	starred_url?: string | null;
	subscriptions_url?: string | null;
	organizations_url?: string | null;
	repos_url?: string | null;
	events_url?: string | null;
	received_events_url?: string | null;
	type?: string | null;
	site_admin?: boolean | null;
	contributions?: number | null;
	email?: string | null;
	name?: string | null;
	user_view_type?: string | null;
} & Record<string, unknown>;
type Out_contributor_activity = {
	author?: Out_nullable_simple_user | null;
	total?: number | null;
	weeks?: Array<
		| ({
				w?: number | null;
				a?: number | null;
				d?: number | null;
				c?: number | null;
		  } & Record<string, unknown>)
		| null
	> | null;
} & Record<string, unknown>;
type Out_converted_note_to_issue_issue_event = {
	id?: number | null;
	node_id?: string | null;
	url?: string | null;
	actor?: Out_simple_user | null;
	event?: string | null;
	commit_id?: string | null;
	commit_url?: string | null;
	created_at?: string | null;
	performed_via_github_app?: Out_integration | null;
	project_card?:
		| ({
				id?: number | null;
				url?: string | null;
				project_id?: number | null;
				project_url?: string | null;
				column_name?: string | null;
				previous_column_name?: string | null;
		  } & Record<string, unknown>)
		| null;
} & Record<string, unknown>;
type Out_copilot_code_review_request = {
	node_id?: string | null;
	state?: 'PENDING' | (string & {}) | null;
} & Record<string, unknown>;
type Out_copilot_organization_content_exclusion_details = Record<
	string,
	Array<string | null>
>;
type Out_copilot_organization_details = {
	seat_breakdown?: Out_copilot_organization_seat_breakdown | null;
	public_code_suggestions?:
		| 'allow'
		| 'block'
		| 'unconfigured'
		| (string & {})
		| null;
	ide_chat?: 'enabled' | 'disabled' | 'unconfigured' | (string & {}) | null;
	platform_chat?:
		| 'enabled'
		| 'disabled'
		| 'unconfigured'
		| (string & {})
		| null;
	cli?: 'enabled' | 'disabled' | 'unconfigured' | (string & {}) | null;
	seat_management_setting?:
		| 'assign_all'
		| 'assign_selected'
		| 'disabled'
		| 'unconfigured'
		| (string & {})
		| null;
	plan_type?: 'business' | 'enterprise' | 'access' | (string & {}) | null;
} & Record<string, unknown>;
type Out_copilot_organization_seat_breakdown = {
	total?: number | null;
	added_this_cycle?: number | null;
	pending_cancellation?: number | null;
	pending_invitation?: number | null;
	active_this_cycle?: number | null;
	inactive_this_cycle?: number | null;
} & Record<string, unknown>;
type Out_copilot_seat_details = {
	assignee?: Out_nullable_simple_user | null;
	organization?: Out_nullable_organization_simple | null;
	assigning_team?: (Out_team | Out_enterprise_team) | null;
	pending_cancellation_date?: string | null;
	last_activity_at?: string | null;
	last_activity_editor?: string | null;
	last_authenticated_at?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
	plan_type?:
		| 'business'
		| 'enterprise'
		| 'unknown'
		| 'access'
		| (string & {})
		| null;
} & Record<string, unknown>;
type Out_copilot_space = {
	id?: number | null;
	number?: number | null;
	name?: string | null;
	description?: string | null;
	general_instructions?: string | null;
	base_role?:
		| 'reader'
		| 'writer'
		| 'admin'
		| 'no_access'
		| (string & {})
		| null;
	owner?: Out_simple_user | Out_organization_simple | null;
	creator?: Out_simple_user | null;
	created_at?: string | null;
	updated_at?: string | null;
	html_url?: string | null;
	api_url?: string | null;
	resources_attributes?: Array<
		| ({
				id?: number | null;
				resource_type?:
					| 'repository'
					| 'github_file'
					| 'free_text'
					| 'github_issue'
					| 'github_pull_request'
					| 'media_content'
					| 'uploaded_text_file'
					| (string & {})
					| null;
				copilot_chat_attachment_id?: number | null;
				created_at?: string | null;
				updated_at?: string | null;
				metadata?:
					| ({
							repository_id?: number | null;
							file_path?: string | null;
							text?: string | null;
							name?: string | null;
							number?: number | null;
							copilot_chat_attachment_id?: number | null;
							media_type?: string | null;
							url?: string | null;
							height?: number | null;
							width?: number | null;
					  } & Record<string, unknown>)
					| null;
		  } & Record<string, unknown>)
		| null
	> | null;
} & Record<string, unknown>;
type Out_copilot_space_collaborator =
	| (Out_simple_user &
			({
				actor_type?: 'User' | (string & {}) | null;
				role?: 'reader' | 'writer' | 'admin' | (string & {}) | null;
			} & Record<string, unknown>))
	| ({
			actor_type?: 'Team' | (string & {}) | null;
			role?: 'reader' | 'writer' | 'admin' | (string & {}) | null;
			id?: number | null;
			node_id?: string | null;
			name?: string | null;
			slug?: string | null;
			type?: 'Team' | (string & {}) | null;
			description?: string | null;
			privacy?: string | null;
			notification_setting?: string | null;
			url?: string | null;
			html_url?: string | null;
			members_url?: string | null;
			repositories_url?: string | null;
			organization_id?: number | null;
			parent?: unknown | null;
	  } & Record<string, unknown>);
type Out_copilot_space_resource = {
	id?: number | null;
	resource_type?:
		| 'repository'
		| 'github_file'
		| 'free_text'
		| 'github_issue'
		| 'github_pull_request'
		| 'media_content'
		| 'uploaded_text_file'
		| (string & {})
		| null;
	copilot_chat_attachment_id?: number | null;
	metadata?: Record<string, unknown> | null;
	created_at?: string | null;
	updated_at?: string | null;
} & Record<string, unknown>;
type Out_copilot_usage_metrics_1_day_report = {
	download_links?: Array<string | null> | null;
	report_day?: string | null;
} & Record<string, unknown>;
type Out_copilot_usage_metrics_28_day_report = {
	download_links?: Array<string | null> | null;
	report_start_day?: string | null;
	report_end_day?: string | null;
} & Record<string, unknown>;
type Out_create_budget = {
	message?: string | null;
	budget?:
		| ({
				id?: string | null;
				budget_scope?:
					| 'enterprise'
					| 'organization'
					| 'repository'
					| 'cost_center'
					| 'multi_user_customer'
					| 'multi_user_cost_center'
					| 'user'
					| (string & {})
					| null;
				budget_entity_name?: string | null;
				user?: string | null;
				consumed_amount?: number | null;
				budget_amount?: number | null;
				prevent_further_usage?: boolean | null;
				budget_product_sku?: string | null;
				budget_type?:
					| ('ProductPricing' | (string & {}))
					| ('SkuPricing' | (string & {}))
					| null;
				budget_alerting?:
					| ({
							will_alert?: boolean | null;
							alert_recipients?: Array<string | null> | null;
					  } & Record<string, unknown>)
					| null;
				expires_at?: string | null;
		  } & Record<string, unknown>)
		| null;
} & Record<string, unknown>;
type Out_custom_deployment_rule_app = {
	id?: number | null;
	slug?: string | null;
	integration_url?: string | null;
	node_id?: string | null;
} & Record<string, unknown>;
type Out_custom_property = {
	property_name?: string | null;
	url?: string | null;
	source_type?: 'organization' | 'enterprise' | (string & {}) | null;
	value_type?:
		| 'string'
		| 'single_select'
		| 'multi_select'
		| 'true_false'
		| 'url'
		| (string & {})
		| null;
	required?: boolean | null;
	default_value?: (string | Array<string | null>) | null;
	description?: string | null;
	allowed_values?: Array<string | null> | null;
	values_editable_by?:
		| ('org_actors' | 'org_and_repo_actors' | (string & {}))
		| null;
	regex?: string | null;
	require_explicit_values?: boolean | null;
} & Record<string, unknown>;
type Out_custom_property_value = {
	property_name?: string | null;
	value?: ((string | null) | Array<string | null>) | null;
} & Record<string, unknown>;
type Out_cvss_severities =
	| ({
			cvss_v3?:
				| ({
						vector_string?: string | null;
						score?: number | null;
				  } & Record<string, unknown>)
				| null;
			cvss_v4?:
				| ({
						vector_string?: string | null;
						score?: number | null;
				  } & Record<string, unknown>)
				| null;
	  } & Record<string, unknown>)
	| null;
type Out_delete_budget = {
	message?: string | null;
	id?: string | null;
} & Record<string, unknown>;
type Out_demilestoned_issue_event = {
	id?: number | null;
	node_id?: string | null;
	url?: string | null;
	actor?: Out_simple_user | null;
	event?: string | null;
	commit_id?: string | null;
	commit_url?: string | null;
	created_at?: string | null;
	performed_via_github_app?: Out_nullable_integration | null;
	milestone?:
		| ({
				title?: string | null;
		  } & Record<string, unknown>)
		| null;
} & Record<string, unknown>;
type Out_dependabot_alert = {
	number?: Out_alert_number | null;
	state?:
		| 'auto_dismissed'
		| 'dismissed'
		| 'fixed'
		| 'open'
		| (string & {})
		| null;
	dependency?:
		| ({
				package?: Out_dependabot_alert_package | null;
				manifest_path?: string | null;
				version_requirement?: string | null;
				scope?: ('development' | 'runtime' | (string & {})) | null;
				relationship?:
					| (
							| 'unknown'
							| 'direct'
							| 'transitive'
							| 'inconclusive'
							| (string & {})
					  )
					| null;
		  } & Record<string, unknown>)
		| null;
	security_advisory?: Out_dependabot_alert_security_advisory | null;
	security_vulnerability?: Out_dependabot_alert_security_vulnerability | null;
	url?: Out_alert_url | null;
	html_url?: Out_alert_html_url | null;
	created_at?: Out_alert_created_at | null;
	updated_at?: Out_alert_updated_at | null;
	dismissed_at?: Out_alert_dismissed_at | null;
	dismissed_by?: Out_nullable_simple_user | null;
	dismissed_reason?:
		| (
				| 'fix_started'
				| 'inaccurate'
				| 'no_bandwidth'
				| 'not_used'
				| 'tolerable_risk'
				| (string & {})
		  )
		| null;
	dismissed_comment?: string | null;
	fixed_at?: Out_alert_fixed_at | null;
	auto_dismissed_at?: Out_alert_auto_dismissed_at | null;
	dismissal_request?: Out_dependabot_alert_dismissal_request_simple | null;
	assignees?: Array<Out_simple_user | null> | null;
	reachability?:
		| ({
				verdict?:
					| 'reachable'
					| 'unreachable'
					| 'potentially_reachable'
					| 'unavailable'
					| 'disabled'
					| (string & {})
					| null;
				reason?:
					| 'unknown'
					| 'unavailable_unsupported_ecosystem'
					| 'unavailable_analysis_timed_out'
					| 'potentially_reachable_invalid_manifest_path'
					| 'potentially_reachable_missing_vulnerable_function_annotation'
					| 'potentially_reachable_dependency_not_found'
					| 'potentially_reachable_dependency_analysis_incomplete'
					| 'potentially_reachable_repository_analysis_incomplete'
					| 'potentially_reachable_call_found_outside_manifest_scope'
					| 'potentially_reachable_unclassified_analysis_state'
					| 'reachable_vulnerable_function_called'
					| 'unreachable_vulnerable_function_not_called'
					| 'potentially_reachable_unresolved_dynamic_call'
					| (string & {})
					| null;
		  } & Record<string, unknown>)
		| null;
} & Record<string, unknown>;
type Out_dependabot_alert_dismissal_request_simple =
	| ({
			id?: number | null;
			status?:
				| 'pending'
				| 'approved'
				| 'rejected'
				| 'cancelled'
				| (string & {})
				| null;
			requester?:
				| ({
						id?: number | null;
						login?: string | null;
				  } & Record<string, unknown>)
				| null;
			created_at?: string | null;
			url?: string | null;
	  } & Record<string, unknown>)
	| null;
type Out_dependabot_alert_package = {
	ecosystem?: string | null;
	name?: string | null;
} & Record<string, unknown>;
type Out_dependabot_alert_security_advisory = {
	ghsa_id?: string | null;
	cve_id?: string | null;
	summary?: string | null;
	description?: string | null;
	vulnerabilities?: Array<Out_dependabot_alert_security_vulnerability | null> | null;
	severity?: 'low' | 'medium' | 'high' | 'critical' | (string & {}) | null;
	classification?: 'general' | 'malware' | (string & {}) | null;
	cvss?:
		| ({
				score?: number | null;
				vector_string?: string | null;
		  } & Record<string, unknown>)
		| null;
	cvss_severities?: Out_cvss_severities | null;
	epss?: Out_security_advisory_epss | null;
	cwes?: Array<
		| ({
				cwe_id?: string | null;
				name?: string | null;
		  } & Record<string, unknown>)
		| null
	> | null;
	identifiers?: Array<
		| ({
				type?: 'CVE' | 'GHSA' | (string & {}) | null;
				value?: string | null;
		  } & Record<string, unknown>)
		| null
	> | null;
	references?: Array<
		| ({
				url?: string | null;
		  } & Record<string, unknown>)
		| null
	> | null;
	published_at?: string | null;
	updated_at?: string | null;
	withdrawn_at?: string | null;
} & Record<string, unknown>;
type Out_dependabot_alert_security_vulnerability = {
	package?: Out_dependabot_alert_package | null;
	severity?: 'low' | 'medium' | 'high' | 'critical' | (string & {}) | null;
	vulnerable_version_range?: string | null;
	first_patched_version?:
		| ({
				identifier?: string | null;
		  } & Record<string, unknown>)
		| null;
} & Record<string, unknown>;
type Out_dependabot_alert_with_repository = {
	number?: Out_alert_number | null;
	state?:
		| 'auto_dismissed'
		| 'dismissed'
		| 'fixed'
		| 'open'
		| (string & {})
		| null;
	dependency?:
		| ({
				package?: Out_dependabot_alert_package | null;
				manifest_path?: string | null;
				version_requirement?: string | null;
				scope?: ('development' | 'runtime' | (string & {})) | null;
				relationship?:
					| (
							| 'unknown'
							| 'direct'
							| 'transitive'
							| 'inconclusive'
							| (string & {})
					  )
					| null;
		  } & Record<string, unknown>)
		| null;
	security_advisory?: Out_dependabot_alert_security_advisory | null;
	security_vulnerability?: Out_dependabot_alert_security_vulnerability | null;
	url?: Out_alert_url | null;
	html_url?: Out_alert_html_url | null;
	created_at?: Out_alert_created_at | null;
	updated_at?: Out_alert_updated_at | null;
	dismissed_at?: Out_alert_dismissed_at | null;
	dismissed_by?: Out_nullable_simple_user | null;
	dismissed_reason?:
		| (
				| 'fix_started'
				| 'inaccurate'
				| 'no_bandwidth'
				| 'not_used'
				| 'tolerable_risk'
				| (string & {})
		  )
		| null;
	dismissed_comment?: string | null;
	fixed_at?: Out_alert_fixed_at | null;
	auto_dismissed_at?: Out_alert_auto_dismissed_at | null;
	dismissal_request?: Out_dependabot_alert_dismissal_request_simple | null;
	assignees?: Array<Out_simple_user | null> | null;
	reachability?:
		| ({
				verdict?:
					| 'reachable'
					| 'unreachable'
					| 'potentially_reachable'
					| 'unavailable'
					| 'disabled'
					| (string & {})
					| null;
				reason?:
					| 'unknown'
					| 'unavailable_unsupported_ecosystem'
					| 'unavailable_analysis_timed_out'
					| 'potentially_reachable_invalid_manifest_path'
					| 'potentially_reachable_missing_vulnerable_function_annotation'
					| 'potentially_reachable_dependency_not_found'
					| 'potentially_reachable_dependency_analysis_incomplete'
					| 'potentially_reachable_repository_analysis_incomplete'
					| 'potentially_reachable_call_found_outside_manifest_scope'
					| 'potentially_reachable_unclassified_analysis_state'
					| 'reachable_vulnerable_function_called'
					| 'unreachable_vulnerable_function_not_called'
					| 'potentially_reachable_unresolved_dynamic_call'
					| (string & {})
					| null;
		  } & Record<string, unknown>)
		| null;
	repository?: Out_simple_repository | null;
} & Record<string, unknown>;
type Out_dependabot_public_key = {
	key_id?: string | null;
	key?: string | null;
} & Record<string, unknown>;
type Out_dependabot_repository_access_details = {
	default_level?: ('public' | 'internal' | (string & {})) | null;
	accessible_repositories?: Array<Out_nullable_simple_repository | null> | null;
} & Record<string, unknown>;
type Out_dependabot_runner_settings = {
	runner_type?: 'standard' | 'labeled' | (string & {}) | null;
	runner_labels?: Array<string | null> | null;
	runner_group?: string | null;
} & Record<string, unknown>;
type Out_dependabot_secret = {
	name?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
} & Record<string, unknown>;
type Out_dependency_graph_diff = Array<
	| ({
			change_type?: 'added' | 'removed' | (string & {}) | null;
			manifest?: string | null;
			ecosystem?: string | null;
			name?: string | null;
			version?: string | null;
			package_url?: string | null;
			license?: string | null;
			source_repository_url?: string | null;
			vulnerabilities?: Array<
				| ({
						severity?: string | null;
						advisory_ghsa_id?: string | null;
						advisory_summary?: string | null;
						advisory_url?: string | null;
				  } & Record<string, unknown>)
				| null
			> | null;
			scope?: 'unknown' | 'runtime' | 'development' | (string & {}) | null;
	  } & Record<string, unknown>)
	| null
>;
type Out_deploy_key = {
	id?: number | null;
	key?: string | null;
	url?: string | null;
	title?: string | null;
	verified?: boolean | null;
	created_at?: string | null;
	read_only?: boolean | null;
	added_by?: string | null;
	last_used?: string | null;
	enabled?: boolean | null;
} & Record<string, unknown>;
type Out_deployment = {
	url?: string | null;
	id?: number | null;
	node_id?: string | null;
	sha?: string | null;
	ref?: string | null;
	task?: string | null;
	payload?: Record<string, unknown> | string | null;
	original_environment?: string | null;
	environment?: string | null;
	description?: string | null;
	creator?: Out_nullable_simple_user | null;
	created_at?: string | null;
	updated_at?: string | null;
	statuses_url?: string | null;
	repository_url?: string | null;
	transient_environment?: boolean | null;
	production_environment?: boolean | null;
	performed_via_github_app?: Out_nullable_integration | null;
} & Record<string, unknown>;
type Out_deployment_branch_policy = {
	id?: number | null;
	node_id?: string | null;
	name?: string | null;
	type?: 'branch' | 'tag' | (string & {}) | null;
} & Record<string, unknown>;
type Out_deployment_branch_policy_settings =
	| ({
			protected_branches?: boolean | null;
			custom_branch_policies?: boolean | null;
	  } & Record<string, unknown>)
	| null;
type Out_deployment_protection_rule = {
	id?: number | null;
	node_id?: string | null;
	enabled?: boolean | null;
	app?: Out_custom_deployment_rule_app | null;
} & Record<string, unknown>;
type Out_deployment_reviewer_type = 'User' | 'Team' | (string & {});
type Out_deployment_simple = {
	url?: string | null;
	id?: number | null;
	node_id?: string | null;
	task?: string | null;
	original_environment?: string | null;
	environment?: string | null;
	description?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
	statuses_url?: string | null;
	repository_url?: string | null;
	transient_environment?: boolean | null;
	production_environment?: boolean | null;
	performed_via_github_app?: Out_nullable_integration | null;
} & Record<string, unknown>;
type Out_deployment_status = {
	url?: string | null;
	id?: number | null;
	node_id?: string | null;
	state?:
		| 'error'
		| 'failure'
		| 'inactive'
		| 'pending'
		| 'success'
		| 'queued'
		| 'in_progress'
		| (string & {})
		| null;
	creator?: Out_nullable_simple_user | null;
	description?: string | null;
	environment?: string | null;
	target_url?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
	deployment_url?: string | null;
	repository_url?: string | null;
	environment_url?: string | null;
	log_url?: string | null;
	performed_via_github_app?: Out_nullable_integration | null;
} & Record<string, unknown>;
type Out_diff_entry = {
	sha?: string | null;
	filename?: string | null;
	status?:
		| 'added'
		| 'removed'
		| 'modified'
		| 'renamed'
		| 'copied'
		| 'changed'
		| 'unchanged'
		| (string & {})
		| null;
	additions?: number | null;
	deletions?: number | null;
	changes?: number | null;
	blob_url?: string | null;
	raw_url?: string | null;
	contents_url?: string | null;
	patch?: string | null;
	previous_filename?: string | null;
} & Record<string, unknown>;
type Out_email = {
	email?: string | null;
	primary?: boolean | null;
	verified?: boolean | null;
	visibility?: string | null;
} & Record<string, unknown>;
type Out_empty_object = Record<string, unknown>;
type Out_enabled_repositories = 'all' | 'none' | 'selected' | (string & {});
type Out_enterprise = {
	description?: string | null;
	html_url?: string | null;
	website_url?: string | null;
	id?: number | null;
	node_id?: string | null;
	name?: string | null;
	slug?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
	avatar_url?: string | null;
} & Record<string, unknown>;
type Out_enterprise_copilot_code_review_policy = {
	policy_state?:
		| (
				| 'enabled_for_all_organizations'
				| 'disabled_for_all_organizations'
				| 'configured_by_organization_admins'
				| null
		  )
		| null;
} & Record<string, unknown>;
type Out_enterprise_ruleset_conditions_organization_id_target = {
	organization_id?:
		| ({
				organization_ids?: Array<number | null> | null;
		  } & Record<string, unknown>)
		| null;
} & Record<string, unknown>;
type Out_enterprise_ruleset_conditions_organization_name_target = {
	organization_name?:
		| ({
				include?: Array<string | null> | null;
				exclude?: Array<string | null> | null;
		  } & Record<string, unknown>)
		| null;
} & Record<string, unknown>;
type Out_enterprise_ruleset_conditions_organization_property_spec = {
	name?: string | null;
	property_values?: Array<string | null> | null;
} & Record<string, unknown>;
type Out_enterprise_ruleset_conditions_organization_property_target = {
	organization_property?:
		| ({
				include?: Array<Out_enterprise_ruleset_conditions_organization_property_spec | null> | null;
				exclude?: Array<Out_enterprise_ruleset_conditions_organization_property_spec | null> | null;
		  } & Record<string, unknown>)
		| null;
} & Record<string, unknown>;
type Out_enterprise_team = {
	id?: number | null;
	name?: string | null;
	description?: string | null;
	slug?: string | null;
	url?: string | null;
	sync_to_organizations?: string | null;
	organization_selection_type?: string | null;
	group_id?: string | null;
	group_name?: string | null;
	html_url?: string | null;
	members_url?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
	notification_setting?:
		| 'notifications_enabled'
		| 'notifications_disabled'
		| (string & {})
		| null;
} & Record<string, unknown>;
type Out_environment = {
	id?: number | null;
	node_id?: string | null;
	name?: string | null;
	url?: string | null;
	html_url?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
	protection_rules?: Array<
		| ({
				id?: number | null;
				node_id?: string | null;
				type?: string | null;
				wait_timer?: Out_wait_timer | null;
		  } & Record<string, unknown>)
		| ({
				id?: number | null;
				node_id?: string | null;
				prevent_self_review?: boolean | null;
				type?: string | null;
				reviewers?: Array<
					| ({
							type?: Out_deployment_reviewer_type | null;
							reviewer?: Out_simple_user | Out_team | null;
					  } & Record<string, unknown>)
					| null
				> | null;
		  } & Record<string, unknown>)
		| ({
				id?: number | null;
				node_id?: string | null;
				type?: string | null;
		  } & Record<string, unknown>)
		| null
	> | null;
	deployment_branch_policy?: Out_deployment_branch_policy_settings | null;
} & Record<string, unknown>;
type Out_environment_approvals = {
	environments?: Array<
		| ({
				id?: number | null;
				node_id?: string | null;
				name?: string | null;
				url?: string | null;
				html_url?: string | null;
				created_at?: string | null;
				updated_at?: string | null;
		  } & Record<string, unknown>)
		| null
	> | null;
	state?: 'approved' | 'rejected' | 'pending' | (string & {}) | null;
	user?: Out_simple_user | null;
	comment?: string | null;
} & Record<string, unknown>;
type Out_external_property = {
	property_name?: string | null;
} & Record<string, unknown>;
type Out_feed = {
	timeline_url?: string | null;
	user_url?: string | null;
	current_user_public_url?: string | null;
	current_user_url?: string | null;
	current_user_actor_url?: string | null;
	current_user_organization_url?: string | null;
	current_user_organization_urls?: Array<string | null> | null;
	security_advisories_url?: string | null;
	repository_discussions_url?: string | null;
	repository_discussions_category_url?: string | null;
	_links?:
		| ({
				timeline?: Out_link_with_type | null;
				user?: Out_link_with_type | null;
				security_advisories?: Out_link_with_type | null;
				current_user?: Out_link_with_type | null;
				current_user_public?: Out_link_with_type | null;
				current_user_actor?: Out_link_with_type | null;
				current_user_organization?: Out_link_with_type | null;
				current_user_organizations?: Array<Out_link_with_type | null> | null;
				repository_discussions?: Out_link_with_type | null;
				repository_discussions_category?: Out_link_with_type | null;
		  } & Record<string, unknown>)
		| null;
} & Record<string, unknown>;
type Out_file_commit = {
	content?:
		| ({
				name?: string | null;
				path?: string | null;
				sha?: string | null;
				size?: number | null;
				url?: string | null;
				html_url?: string | null;
				git_url?: string | null;
				download_url?: string | null;
				type?: string | null;
				_links?:
					| ({
							self?: string | null;
							git?: string | null;
							html?: string | null;
					  } & Record<string, unknown>)
					| null;
		  } & Record<string, unknown>)
		| null;
	commit?:
		| ({
				sha?: string | null;
				node_id?: string | null;
				url?: string | null;
				html_url?: string | null;
				author?:
					| ({
							date?: string | null;
							name?: string | null;
							email?: string | null;
					  } & Record<string, unknown>)
					| null;
				committer?:
					| ({
							date?: string | null;
							name?: string | null;
							email?: string | null;
					  } & Record<string, unknown>)
					| null;
				message?: string | null;
				tree?:
					| ({
							url?: string | null;
							sha?: string | null;
					  } & Record<string, unknown>)
					| null;
				parents?: Array<
					| ({
							url?: string | null;
							html_url?: string | null;
							sha?: string | null;
					  } & Record<string, unknown>)
					| null
				> | null;
				verification?:
					| ({
							verified?: boolean | null;
							reason?: string | null;
							signature?: string | null;
							payload?: string | null;
							verified_at?: string | null;
					  } & Record<string, unknown>)
					| null;
		  } & Record<string, unknown>)
		| null;
} & Record<string, unknown>;
type Out_full_repository = {
	id?: number | null;
	node_id?: string | null;
	name?: string | null;
	full_name?: string | null;
	owner?: Out_simple_user | null;
	private?: boolean | null;
	html_url?: string | null;
	description?: string | null;
	fork?: boolean | null;
	url?: string | null;
	archive_url?: string | null;
	assignees_url?: string | null;
	blobs_url?: string | null;
	branches_url?: string | null;
	collaborators_url?: string | null;
	comments_url?: string | null;
	commits_url?: string | null;
	compare_url?: string | null;
	contents_url?: string | null;
	contributors_url?: string | null;
	deployments_url?: string | null;
	downloads_url?: string | null;
	events_url?: string | null;
	forks_url?: string | null;
	git_commits_url?: string | null;
	git_refs_url?: string | null;
	git_tags_url?: string | null;
	git_url?: string | null;
	issue_comment_url?: string | null;
	issue_events_url?: string | null;
	issues_url?: string | null;
	keys_url?: string | null;
	labels_url?: string | null;
	languages_url?: string | null;
	merges_url?: string | null;
	milestones_url?: string | null;
	notifications_url?: string | null;
	pulls_url?: string | null;
	releases_url?: string | null;
	ssh_url?: string | null;
	stargazers_url?: string | null;
	statuses_url?: string | null;
	subscribers_url?: string | null;
	subscription_url?: string | null;
	tags_url?: string | null;
	teams_url?: string | null;
	trees_url?: string | null;
	clone_url?: string | null;
	mirror_url?: string | null;
	hooks_url?: string | null;
	svn_url?: string | null;
	homepage?: string | null;
	language?: string | null;
	forks_count?: number | null;
	stargazers_count?: number | null;
	watchers_count?: number | null;
	size?: number | null;
	default_branch?: string | null;
	open_issues_count?: number | null;
	is_template?: boolean | null;
	topics?: Array<string | null> | null;
	has_issues?: boolean | null;
	has_projects?: boolean | null;
	has_wiki?: boolean | null;
	has_pages?: boolean | null;
	has_downloads?: boolean | null;
	has_discussions?: boolean | null;
	has_pull_requests?: boolean | null;
	pull_request_creation_policy?:
		| 'all'
		| 'collaborators_only'
		| (string & {})
		| null;
	archived?: boolean | null;
	disabled?: boolean | null;
	visibility?: string | null;
	pushed_at?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
	permissions?:
		| ({
				admin?: boolean | null;
				maintain?: boolean | null;
				push?: boolean | null;
				triage?: boolean | null;
				pull?: boolean | null;
		  } & Record<string, unknown>)
		| null;
	allow_rebase_merge?: boolean | null;
	template_repository?: Out_nullable_repository | null;
	temp_clone_token?: string | null;
	allow_squash_merge?: boolean | null;
	allow_auto_merge?: boolean | null;
	delete_branch_on_merge?: boolean | null;
	allow_merge_commit?: boolean | null;
	allow_update_branch?: boolean | null;
	use_squash_pr_title_as_default?: boolean | null;
	squash_merge_commit_title?:
		| 'PR_TITLE'
		| 'COMMIT_OR_PR_TITLE'
		| (string & {})
		| null;
	squash_merge_commit_message?:
		| 'PR_BODY'
		| 'COMMIT_MESSAGES'
		| 'BLANK'
		| (string & {})
		| null;
	merge_commit_title?: 'PR_TITLE' | 'MERGE_MESSAGE' | (string & {}) | null;
	merge_commit_message?:
		| 'PR_BODY'
		| 'PR_TITLE'
		| 'BLANK'
		| (string & {})
		| null;
	allow_forking?: boolean | null;
	web_commit_signoff_required?: boolean | null;
	subscribers_count?: number | null;
	network_count?: number | null;
	license?: Out_nullable_license_simple | null;
	organization?: Out_nullable_simple_user | null;
	parent?: Out_repository | null;
	source?: Out_repository | null;
	forks?: number | null;
	master_branch?: string | null;
	open_issues?: number | null;
	watchers?: number | null;
	anonymous_access_enabled?: boolean | null;
	code_of_conduct?: Out_code_of_conduct_simple | null;
	security_and_analysis?: Out_security_and_analysis | null;
	custom_properties?: Record<string, unknown> | null;
} & Record<string, unknown>;
type Out_get_budget = {
	id?: string | null;
	budget_scope?:
		| 'enterprise'
		| 'organization'
		| 'repository'
		| 'cost_center'
		| 'multi_user_customer'
		| 'multi_user_cost_center'
		| 'user'
		| (string & {})
		| null;
	budget_entity_name?: string | null;
	user?: string | null;
	budget_amount?: number | null;
	prevent_further_usage?: boolean | null;
	budget_product_sku?: string | null;
	budget_type?:
		| ('ProductPricing' | (string & {}))
		| ('SkuPricing' | (string & {}))
		| null;
	budget_alerting?:
		| ({
				will_alert?: boolean | null;
				alert_recipients?: Array<string | null> | null;
		  } & Record<string, unknown>)
		| null;
	consumed_amount?: number | null;
} & Record<string, unknown>;
type Out_get_all_budgets = {
	budgets?: Array<Out_budget | null> | null;
	user?: string | null;
	effective_budget?:
		| ({
				id?: string | null;
				budget_amount?: number | null;
				consumed_amount?: number | null;
		  } & Record<string, unknown>)
		| null;
	has_next_page?: boolean | null;
	total_count?: number | null;
} & Record<string, unknown>;
type Out_gist_comment = {
	id?: number | null;
	node_id?: string | null;
	url?: string | null;
	body?: string | null;
	user?: Out_nullable_simple_user | null;
	created_at?: string | null;
	updated_at?: string | null;
	author_association?: Out_author_association | null;
} & Record<string, unknown>;
type Out_gist_commit = {
	url?: string | null;
	version?: string | null;
	user?: Out_nullable_simple_user | null;
	change_status?:
		| ({
				total?: number | null;
				additions?: number | null;
				deletions?: number | null;
		  } & Record<string, unknown>)
		| null;
	committed_at?: string | null;
} & Record<string, unknown>;
type Out_gist_history = {
	user?: Out_nullable_simple_user | null;
	version?: string | null;
	committed_at?: string | null;
	change_status?:
		| ({
				total?: number | null;
				additions?: number | null;
				deletions?: number | null;
		  } & Record<string, unknown>)
		| null;
	url?: string | null;
} & Record<string, unknown>;
type Out_gist_simple = {
	forks?: Array<
		| ({
				id?: string | null;
				url?: string | null;
				user?: Out_public_user | null;
				created_at?: string | null;
				updated_at?: string | null;
		  } & Record<string, unknown>)
		| null
	> | null;
	history?: Array<Out_gist_history | null> | null;
	fork_of?:
		| ({
				url?: string | null;
				forks_url?: string | null;
				commits_url?: string | null;
				id?: string | null;
				node_id?: string | null;
				git_pull_url?: string | null;
				git_push_url?: string | null;
				html_url?: string | null;
				files?: Record<
					string,
					{
						filename?: string | null;
						type?: string | null;
						language?: string | null;
						raw_url?: string | null;
						size?: number | null;
					} & Record<string, unknown>
				> | null;
				public?: boolean | null;
				created_at?: string | null;
				updated_at?: string | null;
				description?: string | null;
				comments?: number | null;
				comments_enabled?: boolean | null;
				user?: Out_nullable_simple_user | null;
				comments_url?: string | null;
				owner?: Out_nullable_simple_user | null;
				truncated?: boolean | null;
				forks?: Array<unknown | null> | null;
				history?: Array<unknown | null> | null;
		  } & Record<string, unknown>)
		| null;
	url?: string | null;
	forks_url?: string | null;
	commits_url?: string | null;
	id?: string | null;
	node_id?: string | null;
	git_pull_url?: string | null;
	git_push_url?: string | null;
	html_url?: string | null;
	files?: Record<
		string,
		| ({
				filename?: string | null;
				type?: string | null;
				language?: string | null;
				raw_url?: string | null;
				size?: number | null;
				truncated?: boolean | null;
				content?: string | null;
				encoding?: string | null;
		  } & Record<string, unknown>)
		| null
	> | null;
	public?: boolean | null;
	created_at?: string | null;
	updated_at?: string | null;
	description?: string | null;
	comments?: number | null;
	comments_enabled?: boolean | null;
	user?: string | null;
	comments_url?: string | null;
	owner?: Out_simple_user | null;
	truncated?: boolean | null;
} & Record<string, unknown>;
type Out_git_commit = {
	sha?: string | null;
	node_id?: string | null;
	url?: string | null;
	author?:
		| ({
				date?: string | null;
				email?: string | null;
				name?: string | null;
		  } & Record<string, unknown>)
		| null;
	committer?:
		| ({
				date?: string | null;
				email?: string | null;
				name?: string | null;
		  } & Record<string, unknown>)
		| null;
	message?: string | null;
	tree?:
		| ({
				sha?: string | null;
				url?: string | null;
		  } & Record<string, unknown>)
		| null;
	parents?: Array<
		| ({
				sha?: string | null;
				url?: string | null;
				html_url?: string | null;
		  } & Record<string, unknown>)
		| null
	> | null;
	verification?:
		| ({
				verified?: boolean | null;
				reason?: string | null;
				signature?: string | null;
				payload?: string | null;
				verified_at?: string | null;
		  } & Record<string, unknown>)
		| null;
	html_url?: string | null;
} & Record<string, unknown>;
type Out_git_ref = {
	ref?: string | null;
	node_id?: string | null;
	url?: string | null;
	object?:
		| ({
				type?: string | null;
				sha?: string | null;
				url?: string | null;
		  } & Record<string, unknown>)
		| null;
} & Record<string, unknown>;
type Out_git_tag = {
	node_id?: string | null;
	tag?: string | null;
	sha?: string | null;
	url?: string | null;
	message?: string | null;
	tagger?:
		| ({
				date?: string | null;
				email?: string | null;
				name?: string | null;
		  } & Record<string, unknown>)
		| null;
	object?:
		| ({
				sha?: string | null;
				type?: string | null;
				url?: string | null;
		  } & Record<string, unknown>)
		| null;
	verification?: Out_verification | null;
} & Record<string, unknown>;
type Out_git_tree = {
	sha?: string | null;
	url?: string | null;
	truncated?: boolean | null;
	tree?: Array<
		| ({
				path?: string | null;
				mode?: string | null;
				type?: string | null;
				sha?: string | null;
				size?: number | null;
				url?: string | null;
		  } & Record<string, unknown>)
		| null
	> | null;
} & Record<string, unknown>;
type Out_gitignore_template = {
	name?: string | null;
	source?: string | null;
} & Record<string, unknown>;
type Out_global_advisory = {
	ghsa_id?: string | null;
	cve_id?: string | null;
	url?: string | null;
	html_url?: string | null;
	repository_advisory_url?: string | null;
	summary?: string | null;
	description?: string | null;
	type?: 'reviewed' | 'unreviewed' | 'malware' | (string & {}) | null;
	severity?:
		| 'critical'
		| 'high'
		| 'medium'
		| 'low'
		| 'unknown'
		| (string & {})
		| null;
	source_code_location?: string | null;
	identifiers?: Array<
		| ({
				type?: 'CVE' | 'GHSA' | (string & {}) | null;
				value?: string | null;
		  } & Record<string, unknown>)
		| null
	> | null;
	references?: Array<string | null> | null;
	published_at?: string | null;
	updated_at?: string | null;
	github_reviewed_at?: string | null;
	nvd_published_at?: string | null;
	withdrawn_at?: string | null;
	vulnerabilities?: Array<Out_vulnerability | null> | null;
	cvss?:
		| ({
				vector_string?: string | null;
				score?: number | null;
		  } & Record<string, unknown>)
		| null;
	cvss_severities?: Out_cvss_severities | null;
	epss?: Out_security_advisory_epss | null;
	cwes?: Array<
		| ({
				cwe_id?: string | null;
				name?: string | null;
		  } & Record<string, unknown>)
		| null
	> | null;
	credits?: Array<
		| ({
				user?: Out_simple_user | null;
				type?: Out_security_advisory_credit_types | null;
		  } & Record<string, unknown>)
		| null
	> | null;
} & Record<string, unknown>;
type Out_gpg_key = {
	id?: number | null;
	name?: string | null;
	primary_key_id?: number | null;
	key_id?: string | null;
	public_key?: string | null;
	emails?: Array<
		| ({
				email?: string | null;
				verified?: boolean | null;
		  } & Record<string, unknown>)
		| null
	> | null;
	subkeys?: Array<
		| ({
				id?: number | null;
				primary_key_id?: number | null;
				key_id?: string | null;
				public_key?: string | null;
				emails?: Array<
					| ({
							email?: string | null;
							verified?: boolean | null;
					  } & Record<string, unknown>)
					| null
				> | null;
				subkeys?: Array<unknown | null> | null;
				can_sign?: boolean | null;
				can_encrypt_comms?: boolean | null;
				can_encrypt_storage?: boolean | null;
				can_certify?: boolean | null;
				created_at?: string | null;
				expires_at?: string | null;
				raw_key?: string | null;
				revoked?: boolean | null;
		  } & Record<string, unknown>)
		| null
	> | null;
	can_sign?: boolean | null;
	can_encrypt_comms?: boolean | null;
	can_encrypt_storage?: boolean | null;
	can_certify?: boolean | null;
	created_at?: string | null;
	expires_at?: string | null;
	revoked?: boolean | null;
	raw_key?: string | null;
} & Record<string, unknown>;
type Out_hook = {
	type?: string | null;
	id?: number | null;
	name?: string | null;
	active?: boolean | null;
	events?: Array<string | null> | null;
	config?: Out_webhook_config | null;
	updated_at?: string | null;
	created_at?: string | null;
	url?: string | null;
	test_url?: string | null;
	ping_url?: string | null;
	deliveries_url?: string | null;
	last_response?: Out_hook_response | null;
} & Record<string, unknown>;
type Out_hook_delivery = {
	id?: number | null;
	guid?: string | null;
	delivered_at?: string | null;
	redelivery?: boolean | null;
	duration?: number | null;
	status?: string | null;
	status_code?: number | null;
	event?: string | null;
	action?: string | null;
	installation_id?: number | null;
	repository_id?: number | null;
	throttled_at?: string | null;
	url?: string | null;
	request?:
		| ({
				headers?: Record<string, unknown> | null;
				payload?: Record<string, unknown> | null;
		  } & Record<string, unknown>)
		| null;
	response?:
		| ({
				headers?: Record<string, unknown> | null;
				payload?: Record<string, unknown> | null;
		  } & Record<string, unknown>)
		| null;
} & Record<string, unknown>;
type Out_hook_delivery_item = {
	id?: number | null;
	guid?: string | null;
	delivered_at?: string | null;
	redelivery?: boolean | null;
	duration?: number | null;
	status?: string | null;
	status_code?: number | null;
	event?: string | null;
	action?: string | null;
	installation_id?: number | null;
	repository_id?: number | null;
	throttled_at?: string | null;
} & Record<string, unknown>;
type Out_hook_response = {
	code?: number | null;
	status?: string | null;
	message?: string | null;
} & Record<string, unknown>;
type Out_immutable_releases_organization_settings = {
	enforced_repositories?: 'all' | 'none' | 'selected' | (string & {}) | null;
	selected_repositories_url?: string | null;
} & Record<string, unknown>;
type Out_installation = {
	id?: number | null;
	account?: (Out_simple_user | Out_enterprise) | null;
	repository_selection?: 'all' | 'selected' | (string & {}) | null;
	access_tokens_url?: string | null;
	repositories_url?: string | null;
	html_url?: string | null;
	app_id?: number | null;
	client_id?: string | null;
	target_id?: number | null;
	target_type?: string | null;
	permissions?: Out_app_permissions | null;
	events?: Array<string | null> | null;
	created_at?: string | null;
	updated_at?: string | null;
	single_file_name?: string | null;
	has_multiple_single_files?: boolean | null;
	single_file_paths?: Array<string | null> | null;
	app_slug?: string | null;
	suspended_by?: Out_nullable_simple_user | null;
	suspended_at?: string | null;
	contact_email?: string | null;
} & Record<string, unknown>;
type Out_installation_token = {
	token?: string | null;
	expires_at?: string | null;
	permissions?: Out_app_permissions | null;
	repository_selection?: 'all' | 'selected' | (string & {}) | null;
	repositories?: Array<Out_repository | null> | null;
	single_file?: string | null;
	has_multiple_single_files?: boolean | null;
	single_file_paths?: Array<string | null> | null;
} & Record<string, unknown>;
type Out_integration =
	| ({
			id?: number | null;
			slug?: string | null;
			node_id?: string | null;
			client_id?: string | null;
			owner?: Out_simple_user | Out_enterprise | null;
			name?: string | null;
			description?: string | null;
			external_url?: string | null;
			html_url?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			permissions?:
				| ({
						issues?: string | null;
						checks?: string | null;
						metadata?: string | null;
						contents?: string | null;
						deployments?: string | null;
				  } & Record<string, string>)
				| null;
			events?: Array<string | null> | null;
			installations_count?: number | null;
	  } & Record<string, unknown>)
	| null;
type Out_integration_installation_request = {
	id?: number | null;
	node_id?: string | null;
	account?: Out_simple_user | Out_enterprise | null;
	requester?: Out_simple_user | null;
	created_at?: string | null;
} & Record<string, unknown>;
type Out_interaction_group =
	| 'existing_users'
	| 'contributors_only'
	| 'collaborators_only'
	| (string & {});
type Out_interaction_limit_response = {
	limit?: Out_interaction_group | null;
	origin?: string | null;
	expires_at?: string | null;
} & Record<string, unknown>;
type Out_issue = {
	id?: number | null;
	node_id?: string | null;
	url?: string | null;
	repository_url?: string | null;
	labels_url?: string | null;
	comments_url?: string | null;
	events_url?: string | null;
	html_url?: string | null;
	number?: number | null;
	state?: string | null;
	status?:
		| ({
				id?: number | null;
				name?: string | null;
				category?: string | null;
		  } & Record<string, unknown>)
		| null;
	state_reason?:
		| ('completed' | 'reopened' | 'not_planned' | 'duplicate' | (string & {}))
		| null;
	title?: string | null;
	body?: string | null;
	user?: Out_nullable_simple_user | null;
	labels?: Array<
		| string
		| ({
				id?: number | null;
				node_id?: string | null;
				url?: string | null;
				name?: string | null;
				description?: string | null;
				color?: string | null;
				default?: boolean | null;
				archived_by?: Out_simple_user | null;
		  } & Record<string, unknown>)
		| null
	> | null;
	assignee?: Out_nullable_simple_user | null;
	assignees?: Array<Out_simple_user | null> | null;
	milestone?: Out_nullable_milestone | null;
	locked?: boolean | null;
	active_lock_reason?: string | null;
	comments?: number | null;
	pull_request?:
		| ({
				merged_at?: string | null;
				diff_url?: string | null;
				html_url?: string | null;
				patch_url?: string | null;
				url?: string | null;
		  } & Record<string, unknown>)
		| null;
	closed_at?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
	draft?: boolean | null;
	closed_by?: Out_nullable_simple_user | null;
	body_html?: string | null;
	body_text?: string | null;
	timeline_url?: string | null;
	type?: Out_issue_type | null;
	repository?: Out_repository | null;
	performed_via_github_app?: Out_nullable_integration | null;
	author_association?: Out_author_association | null;
	reactions?: Out_reaction_rollup | null;
	sub_issues_summary?: Out_sub_issues_summary | null;
	parent_issue_url?: string | null;
	pinned_comment?: Out_nullable_issue_comment | null;
	issue_dependencies_summary?: Out_issue_dependencies_summary | null;
	issue_field_values?: Array<Out_issue_field_value | null> | null;
} & Record<string, unknown>;
type Out_issue_artifact = {
	id?: number | null;
	html_url?: string | null;
	number?: number | null;
	type?: string | null;
	name?: string | null;
	body?: string | null;
	body_html?: string | null;
	description?: string | null;
	creator?:
		| ({
				login?: string | null;
				id?: number | null;
		  } & Record<string, unknown>)
		| null;
	updated_by_actor?:
		| ({
				login?: string | null;
				id?: number | null;
		  } & Record<string, unknown>)
		| null;
	created_at?: string | null;
	updated_at?: string | null;
} & Record<string, unknown>;
type Out_issue_comment = {
	id?: number | null;
	node_id?: string | null;
	url?: string | null;
	body?: string | null;
	body_text?: string | null;
	body_html?: string | null;
	html_url?: string | null;
	user?: Out_nullable_simple_user | null;
	created_at?: string | null;
	updated_at?: string | null;
	issue_url?: string | null;
	author_association?: Out_author_association | null;
	performed_via_github_app?: Out_nullable_integration | null;
	reactions?: Out_reaction_rollup | null;
	pin?: Out_nullable_pinned_issue_comment | null;
	minimized?: Out_nullable_issue_comment_minimized | null;
} & Record<string, unknown>;
type Out_issue_dependencies_summary = {
	blocked_by?: number | null;
	blocking?: number | null;
	total_blocked_by?: number | null;
	total_blocking?: number | null;
} & Record<string, unknown>;
type Out_issue_event = {
	id?: number | null;
	node_id?: string | null;
	url?: string | null;
	actor?: Out_nullable_simple_user | null;
	event?: string | null;
	commit_id?: string | null;
	commit_url?: string | null;
	created_at?: string | null;
	issue?: Out_nullable_issue | null;
	label?: Out_issue_event_label | null;
	assignee?: Out_nullable_simple_user | null;
	assigner?: Out_nullable_simple_user | null;
	review_requester?: Out_nullable_simple_user | null;
	requested_reviewer?: Out_nullable_simple_user | null;
	requested_team?: Out_team | null;
	dismissed_review?: Out_issue_event_dismissed_review | null;
	milestone?: Out_issue_event_milestone | null;
	project_card?: Out_issue_event_project_card | null;
	rename?: Out_issue_event_rename | null;
	issue_type?: Out_issue_type_webhook | null;
	prev_issue_type?: Out_issue_type_webhook | null;
	sub_issue?: Out_nullable_issue_reference | null;
	parent_issue?: Out_nullable_issue_reference | null;
	blocked_by?: Out_nullable_issue_reference | null;
	blocking?: Out_nullable_issue_reference | null;
	intent?: Out_nullable_issue_event_intent | null;
	author_association?: Out_author_association | null;
	lock_reason?: string | null;
	performed_via_github_app?: Out_nullable_integration | null;
} & Record<string, unknown>;
type Out_issue_event_dismissed_review = {
	state?: string | null;
	review_id?: number | null;
	dismissal_message?: string | null;
	dismissal_commit_id?: string | null;
} & Record<string, unknown>;
type Out_issue_event_for_issue =
	| Out_labeled_issue_event
	| Out_unlabeled_issue_event
	| Out_assigned_issue_event
	| Out_unassigned_issue_event
	| Out_milestoned_issue_event
	| Out_demilestoned_issue_event
	| Out_renamed_issue_event
	| Out_review_requested_issue_event
	| Out_review_request_removed_issue_event
	| Out_review_dismissed_issue_event
	| Out_locked_issue_event
	| Out_added_to_project_issue_event
	| Out_moved_column_in_project_issue_event
	| Out_removed_from_project_issue_event
	| Out_converted_note_to_issue_issue_event
	| Out_issue_type_added_issue_event
	| Out_issue_type_removed_issue_event
	| Out_issue_type_changed_issue_event
	| Out_sub_issue_added_issue_event
	| Out_sub_issue_removed_issue_event
	| Out_parent_issue_added_issue_event
	| Out_parent_issue_removed_issue_event
	| Out_blocked_by_added_issue_event
	| Out_blocked_by_removed_issue_event
	| Out_blocking_added_issue_event
	| Out_blocking_removed_issue_event;
type Out_issue_event_label = {
	name?: string | null;
	color?: string | null;
} & Record<string, unknown>;
type Out_issue_event_milestone = {
	title?: string | null;
} & Record<string, unknown>;
type Out_issue_event_project_card = {
	url?: string | null;
	id?: number | null;
	project_url?: string | null;
	project_id?: number | null;
	column_name?: string | null;
	previous_column_name?: string | null;
} & Record<string, unknown>;
type Out_issue_event_rename = {
	from?: string | null;
	to?: string | null;
} & Record<string, unknown>;
type Out_issue_field =
	| ({
			id?: number | null;
			node_id?: string | null;
			name?: string | null;
			description?: string | null;
			data_type?:
				| 'text'
				| 'date'
				| 'single_select'
				| 'multi_select'
				| 'number'
				| (string & {})
				| null;
			visibility?:
				| 'organization_members_only'
				| 'all'
				| 'restricted'
				| (string & {})
				| null;
			options?: Array<
				| ({
						id?: number | null;
						name?: string | null;
						description?: string | null;
						color?:
							| (
									| 'gray'
									| 'blue'
									| 'green'
									| 'yellow'
									| 'orange'
									| 'red'
									| 'pink'
									| 'purple'
									| (string & {})
							  )
							| null;
						priority?: number | null;
						created_at?: string | null;
						updated_at?: string | null;
				  } & Record<string, unknown>)
				| null
			> | null;
			created_at?: string | null;
			updated_at?: string | null;
	  } & Record<string, unknown>)
	| null;
type Out_issue_field_value = {
	issue_field_id?: number | null;
	issue_field_name?: string | null;
	node_id?: string | null;
	data_type?:
		| 'text'
		| 'single_select'
		| 'multi_select'
		| 'number'
		| 'date'
		| (string & {})
		| null;
	value?: (string | number | number) | null;
	single_select_option?:
		| ({
				id?: number | null;
				name?: string | null;
				color?: string | null;
		  } & Record<string, unknown>)
		| null;
	multi_select_options?: Array<
		| ({
				id?: number | null;
				name?: string | null;
				color?: string | null;
		  } & Record<string, unknown>)
		| null
	> | null;
} & Record<string, unknown>;
type Out_issue_suggestion = {
	id?: number | null;
	issue_id?: number | null;
	action?:
		| 'set_type'
		| 'add_label'
		| 'add_field'
		| 'add_assignee'
		| 'close_issue'
		| (string & {})
		| null;
	state?:
		| 'pending'
		| 'applied'
		| 'approved'
		| 'dismissed'
		| 'replaced'
		| 'invalidated'
		| (string & {})
		| null;
	target_id?: number | null;
	target_value?: (string | number | boolean | Array<string | null>) | null;
	rationale?: string | null;
	confidence?: ('LOW' | 'MEDIUM' | 'HIGH' | (string & {})) | null;
	actor_id?: number | null;
	issue_event_id?: number | null;
	resolved_by?: number | null;
	created_at?: string | null;
	updated_at?: string | null;
} & Record<string, unknown>;
type Out_issue_type =
	| ({
			id?: number | null;
			node_id?: string | null;
			name?: string | null;
			description?: string | null;
			color?:
				| (
						| 'gray'
						| 'blue'
						| 'green'
						| 'yellow'
						| 'orange'
						| 'red'
						| 'pink'
						| 'purple'
						| (string & {})
				  )
				| null;
			created_at?: string | null;
			updated_at?: string | null;
			is_enabled?: boolean | null;
	  } & Record<string, unknown>)
	| null;
type Out_issue_type_added_issue_event = {
	id?: number | null;
	node_id?: string | null;
	url?: string | null;
	actor?: Out_simple_user | null;
	event?: string | null;
	commit_id?: string | null;
	commit_url?: string | null;
	created_at?: string | null;
	performed_via_github_app?: Out_nullable_integration | null;
	issue_type?: Out_issue_type_webhook | null;
	intent?: Out_nullable_issue_event_intent | null;
} & Record<string, unknown>;
type Out_issue_type_changed_issue_event = {
	id?: number | null;
	node_id?: string | null;
	url?: string | null;
	actor?: Out_simple_user | null;
	event?: string | null;
	commit_id?: string | null;
	commit_url?: string | null;
	created_at?: string | null;
	performed_via_github_app?: Out_nullable_integration | null;
	issue_type?: Out_issue_type_webhook | null;
	prev_issue_type?: Out_issue_type_webhook | null;
	intent?: Out_nullable_issue_event_intent | null;
} & Record<string, unknown>;
type Out_issue_type_removed_issue_event = {
	id?: number | null;
	node_id?: string | null;
	url?: string | null;
	actor?: Out_simple_user | null;
	event?: string | null;
	commit_id?: string | null;
	commit_url?: string | null;
	created_at?: string | null;
	performed_via_github_app?: Out_nullable_integration | null;
	prev_issue_type?: Out_issue_type_webhook | null;
	intent?: Out_nullable_issue_event_intent | null;
} & Record<string, unknown>;
type Out_issue_type_webhook =
	| ({
			id?: number | null;
			name?: string | null;
			color?:
				| (
						| 'gray'
						| 'blue'
						| 'green'
						| 'yellow'
						| 'orange'
						| 'red'
						| 'pink'
						| 'purple'
						| (string & {})
				  )
				| null;
	  } & Record<string, unknown>)
	| null;
type Out_job = {
	id?: number | null;
	run_id?: number | null;
	run_url?: string | null;
	run_attempt?: number | null;
	node_id?: string | null;
	head_sha?: string | null;
	url?: string | null;
	html_url?: string | null;
	status?:
		| 'queued'
		| 'in_progress'
		| 'completed'
		| 'waiting'
		| 'requested'
		| 'pending'
		| (string & {})
		| null;
	conclusion?:
		| (
				| 'success'
				| 'failure'
				| 'neutral'
				| 'cancelled'
				| 'skipped'
				| 'timed_out'
				| 'action_required'
				| (string & {})
		  )
		| null;
	created_at?: string | null;
	started_at?: string | null;
	completed_at?: string | null;
	name?: string | null;
	steps?: Array<
		| ({
				status?: 'queued' | 'in_progress' | 'completed' | (string & {}) | null;
				conclusion?: string | null;
				name?: string | null;
				number?: number | null;
				started_at?: string | null;
				completed_at?: string | null;
		  } & Record<string, unknown>)
		| null
	> | null;
	check_run_url?: string | null;
	labels?: Array<string | null> | null;
	runner_id?: number | null;
	runner_name?: string | null;
	runner_group_id?: number | null;
	runner_group_name?: string | null;
	workflow_name?: string | null;
	head_branch?: string | null;
} & Record<string, unknown>;
type Out_key = {
	key?: string | null;
	id?: number | null;
	url?: string | null;
	title?: string | null;
	created_at?: string | null;
	verified?: boolean | null;
	read_only?: boolean | null;
	last_used?: string | null;
} & Record<string, unknown>;
type Out_key_simple = {
	id?: number | null;
	key?: string | null;
	created_at?: string | null;
	last_used?: string | null;
} & Record<string, unknown>;
type Out_label = {
	id?: number | null;
	node_id?: string | null;
	url?: string | null;
	name?: string | null;
	description?: string | null;
	color?: string | null;
	default?: boolean | null;
	archived_at?: string | null;
	archived_by?: Out_simple_user | null;
} & Record<string, unknown>;
type Out_label_search_result_item = {
	id?: number | null;
	node_id?: string | null;
	url?: string | null;
	name?: string | null;
	color?: string | null;
	default?: boolean | null;
	description?: string | null;
	archived_at?: string | null;
	archived_by?: Out_simple_user | null;
	score?: number | null;
	text_matches?: Out_search_result_text_matches | null;
} & Record<string, unknown>;
type Out_labeled_issue_event = {
	id?: number | null;
	node_id?: string | null;
	url?: string | null;
	actor?: Out_simple_user | null;
	event?: string | null;
	commit_id?: string | null;
	commit_url?: string | null;
	created_at?: string | null;
	performed_via_github_app?: Out_nullable_integration | null;
	label?:
		| ({
				name?: string | null;
				color?: string | null;
		  } & Record<string, unknown>)
		| null;
	intent?: Out_nullable_issue_event_intent | null;
} & Record<string, unknown>;
type Out_language = Record<string, number>;
type Out_ldap_dn = string;
type Out_license = {
	key?: string | null;
	name?: string | null;
	spdx_id?: string | null;
	url?: string | null;
	node_id?: string | null;
	html_url?: string | null;
	description?: string | null;
	implementation?: string | null;
	permissions?: Array<string | null> | null;
	conditions?: Array<string | null> | null;
	limitations?: Array<string | null> | null;
	body?: string | null;
	featured?: boolean | null;
} & Record<string, unknown>;
type Out_license_content = {
	name?: string | null;
	path?: string | null;
	sha?: string | null;
	size?: number | null;
	url?: string | null;
	html_url?: string | null;
	git_url?: string | null;
	download_url?: string | null;
	type?: string | null;
	content?: string | null;
	encoding?: string | null;
	_links?:
		| ({
				git?: string | null;
				html?: string | null;
				self?: string | null;
		  } & Record<string, unknown>)
		| null;
	license?: Out_nullable_license_simple | null;
} & Record<string, unknown>;
type Out_license_simple = {
	key?: string | null;
	name?: string | null;
	url?: string | null;
	spdx_id?: string | null;
	node_id?: string | null;
	html_url?: string | null;
} & Record<string, unknown>;
type Out_link = {
	href?: string | null;
} & Record<string, unknown>;
type Out_link_with_type = {
	href?: string | null;
	type?: string | null;
} & Record<string, unknown>;
type Out_locked_issue_event = {
	id?: number | null;
	node_id?: string | null;
	url?: string | null;
	actor?: Out_simple_user | null;
	event?: string | null;
	commit_id?: string | null;
	commit_url?: string | null;
	created_at?: string | null;
	performed_via_github_app?: Out_nullable_integration | null;
	lock_reason?: string | null;
} & Record<string, unknown>;
type Out_marketplace_account = {
	url?: string | null;
	id?: number | null;
	type?: string | null;
	node_id?: string | null;
	login?: string | null;
	email?: string | null;
	organization_billing_email?: string | null;
} & Record<string, unknown>;
type Out_marketplace_listing_plan = {
	url?: string | null;
	accounts_url?: string | null;
	id?: number | null;
	number?: number | null;
	name?: string | null;
	description?: string | null;
	monthly_price_in_cents?: number | null;
	yearly_price_in_cents?: number | null;
	price_model?: 'FREE' | 'FLAT_RATE' | 'PER_UNIT' | (string & {}) | null;
	has_free_trial?: boolean | null;
	unit_name?: string | null;
	state?: string | null;
	bullets?: Array<string | null> | null;
} & Record<string, unknown>;
type Out_marketplace_purchase = {
	url?: string | null;
	type?: string | null;
	id?: number | null;
	login?: string | null;
	organization_billing_email?: string | null;
	email?: string | null;
	marketplace_pending_change?:
		| ({
				is_installed?: boolean | null;
				effective_date?: string | null;
				unit_count?: number | null;
				id?: number | null;
				plan?: Out_marketplace_listing_plan | null;
		  } & Record<string, unknown>)
		| null;
	marketplace_purchase?:
		| ({
				billing_cycle?: string | null;
				next_billing_date?: string | null;
				is_installed?: boolean | null;
				unit_count?: number | null;
				on_free_trial?: boolean | null;
				free_trial_ends_on?: string | null;
				updated_at?: string | null;
				plan?: Out_marketplace_listing_plan | null;
		  } & Record<string, unknown>)
		| null;
} & Record<string, unknown>;
type Out_merged_upstream = {
	message?: string | null;
	merge_type?: 'merge' | 'fast-forward' | 'none' | (string & {}) | null;
	base_branch?: string | null;
} & Record<string, unknown>;
type Out_migration = {
	id?: number | null;
	owner?: Out_nullable_simple_user | null;
	guid?: string | null;
	state?: string | null;
	lock_repositories?: boolean | null;
	exclude_metadata?: boolean | null;
	exclude_git_data?: boolean | null;
	exclude_attachments?: boolean | null;
	exclude_releases?: boolean | null;
	exclude_owner_projects?: boolean | null;
	org_metadata_only?: boolean | null;
	repositories?: Array<Out_repository | null> | null;
	url?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
	node_id?: string | null;
	archive_url?: string | null;
	exclude?: Array<string | null> | null;
} & Record<string, unknown>;
type Out_milestone = {
	url?: string | null;
	html_url?: string | null;
	labels_url?: string | null;
	id?: number | null;
	node_id?: string | null;
	number?: number | null;
	state?: 'open' | 'closed' | (string & {}) | null;
	title?: string | null;
	description?: string | null;
	creator?: Out_nullable_simple_user | null;
	open_issues?: number | null;
	closed_issues?: number | null;
	created_at?: string | null;
	updated_at?: string | null;
	closed_at?: string | null;
	due_on?: string | null;
} & Record<string, unknown>;
type Out_milestoned_issue_event = {
	id?: number | null;
	node_id?: string | null;
	url?: string | null;
	actor?: Out_simple_user | null;
	event?: string | null;
	commit_id?: string | null;
	commit_url?: string | null;
	created_at?: string | null;
	performed_via_github_app?: Out_nullable_integration | null;
	milestone?:
		| ({
				title?: string | null;
		  } & Record<string, unknown>)
		| null;
} & Record<string, unknown>;
type Out_minimal_repository = {
	id?: number | null;
	node_id?: string | null;
	name?: string | null;
	full_name?: string | null;
	owner?: Out_simple_user | null;
	private?: boolean | null;
	html_url?: string | null;
	description?: string | null;
	fork?: boolean | null;
	url?: string | null;
	archive_url?: string | null;
	assignees_url?: string | null;
	blobs_url?: string | null;
	branches_url?: string | null;
	collaborators_url?: string | null;
	comments_url?: string | null;
	commits_url?: string | null;
	compare_url?: string | null;
	contents_url?: string | null;
	contributors_url?: string | null;
	deployments_url?: string | null;
	downloads_url?: string | null;
	events_url?: string | null;
	forks_url?: string | null;
	git_commits_url?: string | null;
	git_refs_url?: string | null;
	git_tags_url?: string | null;
	git_url?: string | null;
	issue_comment_url?: string | null;
	issue_events_url?: string | null;
	issues_url?: string | null;
	keys_url?: string | null;
	labels_url?: string | null;
	languages_url?: string | null;
	merges_url?: string | null;
	milestones_url?: string | null;
	notifications_url?: string | null;
	pulls_url?: string | null;
	releases_url?: string | null;
	ssh_url?: string | null;
	stargazers_url?: string | null;
	statuses_url?: string | null;
	subscribers_url?: string | null;
	subscription_url?: string | null;
	tags_url?: string | null;
	teams_url?: string | null;
	trees_url?: string | null;
	clone_url?: string | null;
	mirror_url?: string | null;
	hooks_url?: string | null;
	svn_url?: string | null;
	homepage?: string | null;
	language?: string | null;
	forks_count?: number | null;
	stargazers_count?: number | null;
	watchers_count?: number | null;
	size?: number | null;
	default_branch?: string | null;
	open_issues_count?: number | null;
	is_template?: boolean | null;
	topics?: Array<string | null> | null;
	has_issues?: boolean | null;
	has_projects?: boolean | null;
	has_wiki?: boolean | null;
	has_pages?: boolean | null;
	has_downloads?: boolean | null;
	has_discussions?: boolean | null;
	has_pull_requests?: boolean | null;
	pull_request_creation_policy?:
		| 'all'
		| 'collaborators_only'
		| (string & {})
		| null;
	archived?: boolean | null;
	disabled?: boolean | null;
	visibility?: string | null;
	pushed_at?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
	permissions?:
		| ({
				admin?: boolean | null;
				maintain?: boolean | null;
				push?: boolean | null;
				triage?: boolean | null;
				pull?: boolean | null;
		  } & Record<string, unknown>)
		| null;
	role_name?: string | null;
	temp_clone_token?: string | null;
	delete_branch_on_merge?: boolean | null;
	subscribers_count?: number | null;
	network_count?: number | null;
	code_of_conduct?: Out_code_of_conduct | null;
	license?:
		| ({
				key?: string | null;
				name?: string | null;
				spdx_id?: string | null;
				url?: string | null;
				node_id?: string | null;
		  } & Record<string, unknown>)
		| null;
	forks?: number | null;
	open_issues?: number | null;
	watchers?: number | null;
	allow_forking?: boolean | null;
	web_commit_signoff_required?: boolean | null;
	security_and_analysis?: Out_security_and_analysis | null;
	custom_properties?: Record<string, unknown> | null;
} & Record<string, unknown>;
type Out_moved_column_in_project_issue_event = {
	id?: number | null;
	node_id?: string | null;
	url?: string | null;
	actor?: Out_simple_user | null;
	event?: string | null;
	commit_id?: string | null;
	commit_url?: string | null;
	created_at?: string | null;
	performed_via_github_app?: Out_nullable_integration | null;
	project_card?:
		| ({
				id?: number | null;
				url?: string | null;
				project_id?: number | null;
				project_url?: string | null;
				column_name?: string | null;
				previous_column_name?: string | null;
		  } & Record<string, unknown>)
		| null;
} & Record<string, unknown>;
type Out_network_configuration = {
	id?: string | null;
	name?: string | null;
	compute_service?: 'none' | 'actions' | 'codespaces' | (string & {}) | null;
	network_settings_ids?: Array<string | null> | null;
	failover_network_settings_ids?: Array<string | null> | null;
	failover_network_enabled?: boolean | null;
	created_on?: string | null;
} & Record<string, unknown>;
type Out_network_settings = {
	id?: string | null;
	network_configuration_id?: string | null;
	name?: string | null;
	subnet_id?: string | null;
	region?: string | null;
} & Record<string, unknown>;
type Out_nullable_actions_hosted_runner_pool_image =
	| ({
			id?: string | null;
			size_gb?: number | null;
			display_name?: string | null;
			source?: 'github' | 'partner' | 'custom' | (string & {}) | null;
			version?: string | null;
	  } & Record<string, unknown>)
	| null;
type Out_nullable_alert_updated_at = string | null;
type Out_nullable_code_of_conduct_simple =
	| ({
			url?: string | null;
			key?: string | null;
			name?: string | null;
			html_url?: string | null;
	  } & Record<string, unknown>)
	| null;
type Out_nullable_codespace_machine =
	| ({
			name?: string | null;
			display_name?: string | null;
			operating_system?: string | null;
			storage_in_bytes?: number | null;
			memory_in_bytes?: number | null;
			cpus?: number | null;
			prebuild_availability?:
				| ('none' | 'ready' | 'in_progress' | (string & {}))
				| null;
	  } & Record<string, unknown>)
	| null;
type Out_nullable_collaborator =
	| ({
			login?: string | null;
			id?: number | null;
			email?: string | null;
			name?: string | null;
			node_id?: string | null;
			avatar_url?: string | null;
			gravatar_id?: string | null;
			url?: string | null;
			html_url?: string | null;
			followers_url?: string | null;
			following_url?: string | null;
			gists_url?: string | null;
			starred_url?: string | null;
			subscriptions_url?: string | null;
			organizations_url?: string | null;
			repos_url?: string | null;
			events_url?: string | null;
			received_events_url?: string | null;
			type?: string | null;
			site_admin?: boolean | null;
			permissions?:
				| ({
						pull?: boolean | null;
						triage?: boolean | null;
						push?: boolean | null;
						maintain?: boolean | null;
						admin?: boolean | null;
				  } & Record<string, unknown>)
				| null;
			role_name?: string | null;
			user_view_type?: string | null;
	  } & Record<string, unknown>)
	| null;
type Out_nullable_community_health_file =
	| ({
			url?: string | null;
			html_url?: string | null;
	  } & Record<string, unknown>)
	| null;
type Out_nullable_git_user =
	| ({
			name?: string | null;
			email?: string | null;
			date?: string | null;
	  } & Record<string, unknown>)
	| null;
type Out_nullable_integration =
	| ({
			id?: number | null;
			slug?: string | null;
			node_id?: string | null;
			client_id?: string | null;
			owner?: Out_simple_user | Out_enterprise | null;
			name?: string | null;
			description?: string | null;
			external_url?: string | null;
			html_url?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			permissions?:
				| ({
						issues?: string | null;
						checks?: string | null;
						metadata?: string | null;
						contents?: string | null;
						deployments?: string | null;
				  } & Record<string, string>)
				| null;
			events?: Array<string | null> | null;
			installations_count?: number | null;
	  } & Record<string, unknown>)
	| null;
type Out_nullable_issue =
	| ({
			id?: number | null;
			node_id?: string | null;
			url?: string | null;
			repository_url?: string | null;
			labels_url?: string | null;
			comments_url?: string | null;
			events_url?: string | null;
			html_url?: string | null;
			number?: number | null;
			state?: string | null;
			status?:
				| ({
						id?: number | null;
						name?: string | null;
						category?: string | null;
				  } & Record<string, unknown>)
				| null;
			state_reason?:
				| (
						| 'completed'
						| 'reopened'
						| 'not_planned'
						| 'duplicate'
						| (string & {})
				  )
				| null;
			title?: string | null;
			body?: string | null;
			user?: Out_nullable_simple_user | null;
			labels?: Array<
				| string
				| ({
						id?: number | null;
						node_id?: string | null;
						url?: string | null;
						name?: string | null;
						description?: string | null;
						color?: string | null;
						default?: boolean | null;
						archived_by?: Out_simple_user | null;
				  } & Record<string, unknown>)
				| null
			> | null;
			assignee?: Out_nullable_simple_user | null;
			assignees?: Array<Out_simple_user | null> | null;
			milestone?: Out_nullable_milestone | null;
			locked?: boolean | null;
			active_lock_reason?: string | null;
			comments?: number | null;
			pull_request?:
				| ({
						merged_at?: string | null;
						diff_url?: string | null;
						html_url?: string | null;
						patch_url?: string | null;
						url?: string | null;
				  } & Record<string, unknown>)
				| null;
			closed_at?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			draft?: boolean | null;
			closed_by?: Out_nullable_simple_user | null;
			body_html?: string | null;
			body_text?: string | null;
			timeline_url?: string | null;
			type?: Out_issue_type | null;
			repository?: Out_repository | null;
			performed_via_github_app?: Out_nullable_integration | null;
			author_association?: Out_author_association | null;
			reactions?: Out_reaction_rollup | null;
			sub_issues_summary?: Out_sub_issues_summary | null;
			parent_issue_url?: string | null;
			pinned_comment?: Out_nullable_issue_comment | null;
			issue_dependencies_summary?: Out_issue_dependencies_summary | null;
			issue_field_values?: Array<Out_issue_field_value | null> | null;
	  } & Record<string, unknown>)
	| null;
type Out_nullable_issue_comment =
	| ({
			id?: number | null;
			node_id?: string | null;
			url?: string | null;
			body?: string | null;
			body_text?: string | null;
			body_html?: string | null;
			html_url?: string | null;
			user?: Out_nullable_simple_user | null;
			created_at?: string | null;
			updated_at?: string | null;
			issue_url?: string | null;
			author_association?: Out_author_association | null;
			performed_via_github_app?: Out_nullable_integration | null;
			reactions?: Out_reaction_rollup | null;
			pin?: Out_nullable_pinned_issue_comment | null;
			minimized?: Out_nullable_issue_comment_minimized | null;
	  } & Record<string, unknown>)
	| null;
type Out_nullable_issue_comment_minimized =
	| ({
			reason?: string | null;
	  } & Record<string, unknown>)
	| null;
type Out_nullable_issue_event_intent =
	| ({
			rationale?: string | null;
			confidence?: ('LOW' | 'MEDIUM' | 'HIGH' | (string & {})) | null;
	  } & Record<string, unknown>)
	| null;
type Out_nullable_issue_reference =
	| ({
			number?: number | null;
			title?: string | null;
			state?: string | null;
			state_reason?: string | null;
			repository?: Out_simple_repository | null;
			issue_type?:
				| ({
						id?: number | null;
						node_id?: string | null;
						name?: string | null;
						color?: string | null;
				  } & Record<string, unknown>)
				| null;
	  } & Record<string, unknown>)
	| null;
type Out_nullable_license_simple =
	| ({
			key?: string | null;
			name?: string | null;
			url?: string | null;
			spdx_id?: string | null;
			node_id?: string | null;
			html_url?: string | null;
	  } & Record<string, unknown>)
	| null;
type Out_nullable_milestone =
	| ({
			url?: string | null;
			html_url?: string | null;
			labels_url?: string | null;
			id?: number | null;
			node_id?: string | null;
			number?: number | null;
			state?: 'open' | 'closed' | (string & {}) | null;
			title?: string | null;
			description?: string | null;
			creator?: Out_nullable_simple_user | null;
			open_issues?: number | null;
			closed_issues?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			closed_at?: string | null;
			due_on?: string | null;
	  } & Record<string, unknown>)
	| null;
type Out_nullable_minimal_repository =
	| ({
			id?: number | null;
			node_id?: string | null;
			name?: string | null;
			full_name?: string | null;
			owner?: Out_simple_user | null;
			private?: boolean | null;
			html_url?: string | null;
			description?: string | null;
			fork?: boolean | null;
			url?: string | null;
			archive_url?: string | null;
			assignees_url?: string | null;
			blobs_url?: string | null;
			branches_url?: string | null;
			collaborators_url?: string | null;
			comments_url?: string | null;
			commits_url?: string | null;
			compare_url?: string | null;
			contents_url?: string | null;
			contributors_url?: string | null;
			deployments_url?: string | null;
			downloads_url?: string | null;
			events_url?: string | null;
			forks_url?: string | null;
			git_commits_url?: string | null;
			git_refs_url?: string | null;
			git_tags_url?: string | null;
			git_url?: string | null;
			issue_comment_url?: string | null;
			issue_events_url?: string | null;
			issues_url?: string | null;
			keys_url?: string | null;
			labels_url?: string | null;
			languages_url?: string | null;
			merges_url?: string | null;
			milestones_url?: string | null;
			notifications_url?: string | null;
			pulls_url?: string | null;
			releases_url?: string | null;
			ssh_url?: string | null;
			stargazers_url?: string | null;
			statuses_url?: string | null;
			subscribers_url?: string | null;
			subscription_url?: string | null;
			tags_url?: string | null;
			teams_url?: string | null;
			trees_url?: string | null;
			clone_url?: string | null;
			mirror_url?: string | null;
			hooks_url?: string | null;
			svn_url?: string | null;
			homepage?: string | null;
			language?: string | null;
			forks_count?: number | null;
			stargazers_count?: number | null;
			watchers_count?: number | null;
			size?: number | null;
			default_branch?: string | null;
			open_issues_count?: number | null;
			is_template?: boolean | null;
			topics?: Array<string | null> | null;
			has_issues?: boolean | null;
			has_projects?: boolean | null;
			has_wiki?: boolean | null;
			has_pages?: boolean | null;
			has_downloads?: boolean | null;
			has_discussions?: boolean | null;
			has_pull_requests?: boolean | null;
			pull_request_creation_policy?:
				| 'all'
				| 'collaborators_only'
				| (string & {})
				| null;
			archived?: boolean | null;
			disabled?: boolean | null;
			visibility?: string | null;
			pushed_at?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			permissions?:
				| ({
						admin?: boolean | null;
						maintain?: boolean | null;
						push?: boolean | null;
						triage?: boolean | null;
						pull?: boolean | null;
				  } & Record<string, unknown>)
				| null;
			role_name?: string | null;
			temp_clone_token?: string | null;
			delete_branch_on_merge?: boolean | null;
			subscribers_count?: number | null;
			network_count?: number | null;
			code_of_conduct?: Out_code_of_conduct | null;
			license?:
				| ({
						key?: string | null;
						name?: string | null;
						spdx_id?: string | null;
						url?: string | null;
						node_id?: string | null;
				  } & Record<string, unknown>)
				| null;
			forks?: number | null;
			open_issues?: number | null;
			watchers?: number | null;
			allow_forking?: boolean | null;
			web_commit_signoff_required?: boolean | null;
			security_and_analysis?: Out_security_and_analysis | null;
			custom_properties?: Record<string, unknown> | null;
	  } & Record<string, unknown>)
	| null;
type Out_nullable_organization_simple =
	| ({
			login?: string | null;
			id?: number | null;
			node_id?: string | null;
			url?: string | null;
			repos_url?: string | null;
			events_url?: string | null;
			hooks_url?: string | null;
			issues_url?: string | null;
			members_url?: string | null;
			public_members_url?: string | null;
			avatar_url?: string | null;
			description?: string | null;
	  } & Record<string, unknown>)
	| null;
type Out_nullable_pinned_issue_comment =
	| ({
			pinned_at?: string | null;
			pinned_by?: Out_nullable_simple_user | null;
	  } & Record<string, unknown>)
	| null;
type Out_nullable_projects_v2_status_update =
	| ({
			id?: number | null;
			node_id?: string | null;
			project_node_id?: string | null;
			creator?: Out_simple_user | null;
			created_at?: string | null;
			updated_at?: string | null;
			status?:
				| (
						| 'INACTIVE'
						| 'ON_TRACK'
						| 'AT_RISK'
						| 'OFF_TRACK'
						| 'COMPLETE'
						| (string & {})
				  )
				| null;
			start_date?: string | null;
			target_date?: string | null;
			body?: string | null;
	  } & Record<string, unknown>)
	| null;
type Out_nullable_repository =
	| ({
			id?: number | null;
			node_id?: string | null;
			name?: string | null;
			full_name?: string | null;
			license?: Out_nullable_license_simple | null;
			forks?: number | null;
			permissions?:
				| ({
						admin?: boolean | null;
						pull?: boolean | null;
						triage?: boolean | null;
						push?: boolean | null;
						maintain?: boolean | null;
				  } & Record<string, unknown>)
				| null;
			owner?: Out_simple_user | null;
			private?: boolean | null;
			html_url?: string | null;
			description?: string | null;
			fork?: boolean | null;
			url?: string | null;
			archive_url?: string | null;
			assignees_url?: string | null;
			blobs_url?: string | null;
			branches_url?: string | null;
			collaborators_url?: string | null;
			comments_url?: string | null;
			commits_url?: string | null;
			compare_url?: string | null;
			contents_url?: string | null;
			contributors_url?: string | null;
			deployments_url?: string | null;
			downloads_url?: string | null;
			events_url?: string | null;
			forks_url?: string | null;
			git_commits_url?: string | null;
			git_refs_url?: string | null;
			git_tags_url?: string | null;
			git_url?: string | null;
			issue_comment_url?: string | null;
			issue_events_url?: string | null;
			issues_url?: string | null;
			keys_url?: string | null;
			labels_url?: string | null;
			languages_url?: string | null;
			merges_url?: string | null;
			milestones_url?: string | null;
			notifications_url?: string | null;
			pulls_url?: string | null;
			releases_url?: string | null;
			ssh_url?: string | null;
			stargazers_url?: string | null;
			statuses_url?: string | null;
			subscribers_url?: string | null;
			subscription_url?: string | null;
			tags_url?: string | null;
			teams_url?: string | null;
			trees_url?: string | null;
			clone_url?: string | null;
			mirror_url?: string | null;
			hooks_url?: string | null;
			svn_url?: string | null;
			homepage?: string | null;
			language?: string | null;
			forks_count?: number | null;
			stargazers_count?: number | null;
			watchers_count?: number | null;
			size?: number | null;
			default_branch?: string | null;
			open_issues_count?: number | null;
			is_template?: boolean | null;
			topics?: Array<string | null> | null;
			has_issues?: boolean | null;
			has_projects?: boolean | null;
			has_wiki?: boolean | null;
			has_pages?: boolean | null;
			has_downloads?: boolean | null;
			has_discussions?: boolean | null;
			has_pull_requests?: boolean | null;
			pull_request_creation_policy?:
				| 'all'
				| 'collaborators_only'
				| (string & {})
				| null;
			archived?: boolean | null;
			disabled?: boolean | null;
			visibility?: string | null;
			pushed_at?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			allow_rebase_merge?: boolean | null;
			temp_clone_token?: string | null;
			allow_squash_merge?: boolean | null;
			allow_auto_merge?: boolean | null;
			delete_branch_on_merge?: boolean | null;
			allow_update_branch?: boolean | null;
			use_squash_pr_title_as_default?: boolean | null;
			squash_merge_commit_title?:
				| 'PR_TITLE'
				| 'COMMIT_OR_PR_TITLE'
				| (string & {})
				| null;
			squash_merge_commit_message?:
				| 'PR_BODY'
				| 'COMMIT_MESSAGES'
				| 'BLANK'
				| (string & {})
				| null;
			merge_commit_title?: 'PR_TITLE' | 'MERGE_MESSAGE' | (string & {}) | null;
			merge_commit_message?:
				| 'PR_BODY'
				| 'PR_TITLE'
				| 'BLANK'
				| (string & {})
				| null;
			allow_merge_commit?: boolean | null;
			allow_forking?: boolean | null;
			web_commit_signoff_required?: boolean | null;
			open_issues?: number | null;
			watchers?: number | null;
			master_branch?: string | null;
			starred_at?: string | null;
			anonymous_access_enabled?: boolean | null;
			code_search_index_status?:
				| ({
						lexical_search_ok?: boolean | null;
						lexical_commit_sha?: string | null;
				  } & Record<string, unknown>)
				| null;
	  } & Record<string, unknown>)
	| null;
type Out_nullable_scoped_installation =
	| ({
			permissions?: Out_app_permissions | null;
			repository_selection?: 'all' | 'selected' | (string & {}) | null;
			single_file_name?: string | null;
			has_multiple_single_files?: boolean | null;
			single_file_paths?: Array<string | null> | null;
			repositories_url?: string | null;
			account?: Out_simple_user | null;
	  } & Record<string, unknown>)
	| null;
type Out_nullable_secret_scanning_first_detected_location =
	| (
			| Out_secret_scanning_location_commit
			| Out_secret_scanning_location_wiki_commit
			| Out_secret_scanning_location_issue_title
			| Out_secret_scanning_location_issue_body
			| Out_secret_scanning_location_issue_comment
			| Out_secret_scanning_location_discussion_title
			| Out_secret_scanning_location_discussion_body
			| Out_secret_scanning_location_discussion_comment
			| Out_secret_scanning_location_pull_request_title
			| Out_secret_scanning_location_pull_request_body
			| Out_secret_scanning_location_pull_request_comment
			| Out_secret_scanning_location_pull_request_review
			| Out_secret_scanning_location_pull_request_review_comment
			| Out_secret_scanning_location_actions_log
	  )
	| null;
type Out_nullable_simple_commit =
	| ({
			id?: string | null;
			tree_id?: string | null;
			message?: string | null;
			timestamp?: string | null;
			author?:
				| ({
						name?: string | null;
						email?: string | null;
				  } & Record<string, unknown>)
				| null;
			committer?:
				| ({
						name?: string | null;
						email?: string | null;
				  } & Record<string, unknown>)
				| null;
	  } & Record<string, unknown>)
	| null;
type Out_nullable_simple_repository =
	| ({
			id?: number | null;
			node_id?: string | null;
			name?: string | null;
			full_name?: string | null;
			owner?: Out_simple_user | null;
			private?: boolean | null;
			html_url?: string | null;
			description?: string | null;
			fork?: boolean | null;
			url?: string | null;
			archive_url?: string | null;
			assignees_url?: string | null;
			blobs_url?: string | null;
			branches_url?: string | null;
			collaborators_url?: string | null;
			comments_url?: string | null;
			commits_url?: string | null;
			compare_url?: string | null;
			contents_url?: string | null;
			contributors_url?: string | null;
			deployments_url?: string | null;
			downloads_url?: string | null;
			events_url?: string | null;
			forks_url?: string | null;
			git_commits_url?: string | null;
			git_refs_url?: string | null;
			git_tags_url?: string | null;
			issue_comment_url?: string | null;
			issue_events_url?: string | null;
			issues_url?: string | null;
			keys_url?: string | null;
			labels_url?: string | null;
			languages_url?: string | null;
			merges_url?: string | null;
			milestones_url?: string | null;
			notifications_url?: string | null;
			pulls_url?: string | null;
			releases_url?: string | null;
			stargazers_url?: string | null;
			statuses_url?: string | null;
			subscribers_url?: string | null;
			subscription_url?: string | null;
			tags_url?: string | null;
			teams_url?: string | null;
			trees_url?: string | null;
			hooks_url?: string | null;
	  } & Record<string, unknown>)
	| null;
type Out_nullable_simple_user =
	| ({
			name?: string | null;
			email?: string | null;
			login?: string | null;
			id?: number | null;
			node_id?: string | null;
			avatar_url?: string | null;
			gravatar_id?: string | null;
			url?: string | null;
			html_url?: string | null;
			followers_url?: string | null;
			following_url?: string | null;
			gists_url?: string | null;
			starred_url?: string | null;
			subscriptions_url?: string | null;
			organizations_url?: string | null;
			repos_url?: string | null;
			events_url?: string | null;
			received_events_url?: string | null;
			type?: string | null;
			site_admin?: boolean | null;
			starred_at?: string | null;
			user_view_type?: string | null;
	  } & Record<string, unknown>)
	| null;
type Out_nullable_team_simple =
	| ({
			id?: number | null;
			node_id?: string | null;
			url?: string | null;
			members_url?: string | null;
			name?: string | null;
			description?: string | null;
			permission?: string | null;
			privacy?: string | null;
			notification_setting?: string | null;
			html_url?: string | null;
			repositories_url?: string | null;
			slug?: string | null;
			ldap_dn?: string | null;
			type?: 'enterprise' | 'organization' | (string & {}) | null;
			organization_id?: number | null;
			enterprise_id?: number | null;
	  } & Record<string, unknown>)
	| null;
type Out_oidc_custom_property_inclusion = {
	custom_property_name?: string | null;
	inclusion_source?: 'organization' | 'enterprise' | (string & {}) | null;
} & Record<string, unknown>;
type Out_oidc_custom_sub = {
	include_claim_keys?: Array<string | null> | null;
	use_immutable_subject?: boolean | null;
} & Record<string, unknown>;
type Out_oidc_custom_sub_repo = {
	use_default?: boolean | null;
	include_claim_keys?: Array<string | null> | null;
	use_immutable_subject?: boolean | null;
	sub_claim_prefix?: string | null;
} & Record<string, unknown>;
type Out_org_hook = {
	id?: number | null;
	url?: string | null;
	ping_url?: string | null;
	deliveries_url?: string | null;
	name?: string | null;
	events?: Array<string | null> | null;
	active?: boolean | null;
	config?:
		| ({
				url?: string | null;
				insecure_ssl?: string | null;
				content_type?: string | null;
				secret?: string | null;
		  } & Record<string, unknown>)
		| null;
	updated_at?: string | null;
	created_at?: string | null;
	type?: string | null;
} & Record<string, unknown>;
type Out_org_membership = {
	url?: string | null;
	state?: 'active' | 'pending' | (string & {}) | null;
	role?: 'admin' | 'member' | 'billing_manager' | (string & {}) | null;
	direct_membership?: boolean | null;
	enterprise_teams_providing_indirect_membership?: Array<string | null> | null;
	organization_url?: string | null;
	organization?: Out_organization_simple | null;
	user?: Out_nullable_simple_user | null;
	permissions?:
		| ({
				can_create_repository?: boolean | null;
		  } & Record<string, unknown>)
		| null;
} & Record<string, unknown>;
type Out_org_private_registry_configuration = {
	name?: string | null;
	registry_type?:
		| 'maven_repository'
		| 'nuget_feed'
		| 'goproxy_server'
		| 'npm_registry'
		| 'rubygems_server'
		| 'cargo_registry'
		| 'composer_repository'
		| 'docker_registry'
		| 'git_source'
		| 'helm_registry'
		| 'hex_organization'
		| 'hex_repository'
		| 'pub_repository'
		| 'python_index'
		| 'terraform_registry'
		| (string & {})
		| null;
	auth_type?:
		| 'token'
		| 'username_password'
		| 'oidc_azure'
		| 'oidc_aws'
		| 'oidc_jfrog'
		| 'oidc_cloudsmith'
		| 'oidc_gcp'
		| 'anonymous'
		| (string & {})
		| null;
	url?: string | null;
	username?: string | null;
	replaces_base?: boolean | null;
	visibility?: 'all' | 'private' | 'selected' | (string & {}) | null;
	tenant_id?: string | null;
	client_id?: string | null;
	aws_region?: string | null;
	account_id?: string | null;
	role_name?: string | null;
	domain?: string | null;
	domain_owner?: string | null;
	jfrog_oidc_provider_name?: string | null;
	audience?: string | null;
	identity_mapping_name?: string | null;
	namespace?: string | null;
	service_slug?: string | null;
	api_host?: string | null;
	workload_identity_provider?: string | null;
	service_account?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
} & Record<string, unknown>;
type Out_org_private_registry_configuration_with_selected_repositories = {
	name?: string | null;
	registry_type?:
		| 'maven_repository'
		| 'nuget_feed'
		| 'goproxy_server'
		| 'npm_registry'
		| 'rubygems_server'
		| 'cargo_registry'
		| 'composer_repository'
		| 'docker_registry'
		| 'git_source'
		| 'helm_registry'
		| 'hex_organization'
		| 'hex_repository'
		| 'pub_repository'
		| 'python_index'
		| 'terraform_registry'
		| (string & {})
		| null;
	auth_type?:
		| 'token'
		| 'username_password'
		| 'oidc_azure'
		| 'oidc_aws'
		| 'oidc_jfrog'
		| 'oidc_cloudsmith'
		| 'oidc_gcp'
		| 'anonymous'
		| (string & {})
		| null;
	url?: string | null;
	username?: string | null;
	replaces_base?: boolean | null;
	visibility?: 'all' | 'private' | 'selected' | (string & {}) | null;
	selected_repository_ids?: Array<number | null> | null;
	tenant_id?: string | null;
	client_id?: string | null;
	aws_region?: string | null;
	account_id?: string | null;
	role_name?: string | null;
	domain?: string | null;
	domain_owner?: string | null;
	jfrog_oidc_provider_name?: string | null;
	audience?: string | null;
	identity_mapping_name?: string | null;
	namespace?: string | null;
	service_slug?: string | null;
	api_host?: string | null;
	workload_identity_provider?: string | null;
	service_account?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
} & Record<string, unknown>;
type Out_org_repo_custom_property_values = {
	repository_id?: number | null;
	repository_name?: string | null;
	repository_full_name?: string | null;
	properties?: Array<Out_custom_property_value | null> | null;
} & Record<string, unknown>;
type Out_org_ruleset_conditions =
	| (Out_repository_ruleset_conditions &
			Out_repository_ruleset_conditions_repository_name_target)
	| (Out_repository_ruleset_conditions &
			Out_repository_ruleset_conditions_repository_id_target)
	| (Out_repository_ruleset_conditions &
			Out_repository_ruleset_conditions_repository_property_target);
type Out_organization_actions_secret = {
	name?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
	visibility?: 'all' | 'private' | 'selected' | (string & {}) | null;
	selected_repositories_url?: string | null;
} & Record<string, unknown>;
type Out_organization_actions_variable = {
	name?: string | null;
	value?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
	visibility?: 'all' | 'private' | 'selected' | (string & {}) | null;
	selected_repositories_url?: string | null;
} & Record<string, unknown>;
type Out_organization_copilot_code_review_policy = {
	configured_state?: ('enabled' | 'disabled' | null) | null;
	effective_state?: 'enabled' | 'disabled' | (string & {}) | null;
	editable?: boolean | null;
	managed_by?: 'enterprise' | 'organization' | (string & {}) | null;
} & Record<string, unknown>;
type Out_organization_copilot_code_review_runner = {
	runner_type?: 'standard' | 'labeled' | (string & {}) | null;
	runner_labels?: Array<string | null> | null;
	runner_group_name?: string | null;
	allow_repository_customization?: boolean | null;
	configured_by?: 'code_review' | 'coding_agent' | (string & {}) | null;
} & Record<string, unknown>;
type Out_organization_copilot_code_review_settings = {
	default_review_effort?:
		| ({
				configured?: string | null;
				effective?: string | null;
				github_default?: string | null;
				editable?: boolean | null;
				managed_by?: 'enterprise' | 'organization' | (string & {}) | null;
		  } & Record<string, unknown>)
		| null;
	available_review_efforts?: Array<string | null> | null;
} & Record<string, unknown>;
type Out_organization_dependabot_secret = {
	name?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
	visibility?: 'all' | 'private' | 'selected' | (string & {}) | null;
	selected_repositories_url?: string | null;
} & Record<string, unknown>;
type Out_organization_external_property_installation = {
	display_name?: string | null;
	installation?:
		| ({
				id?: number | null;
		  } & Record<string, unknown>)
		| null;
} & Record<string, unknown>;
type Out_organization_full = {
	login?: string | null;
	id?: number | null;
	node_id?: string | null;
	url?: string | null;
	repos_url?: string | null;
	events_url?: string | null;
	hooks_url?: string | null;
	issues_url?: string | null;
	members_url?: string | null;
	public_members_url?: string | null;
	avatar_url?: string | null;
	description?: string | null;
	name?: string | null;
	company?: string | null;
	blog?: string | null;
	location?: string | null;
	email?: string | null;
	twitter_username?: string | null;
	is_verified?: boolean | null;
	has_organization_projects?: boolean | null;
	has_repository_projects?: boolean | null;
	public_repos?: number | null;
	public_gists?: number | null;
	followers?: number | null;
	following?: number | null;
	html_url?: string | null;
	type?: string | null;
	total_private_repos?: number | null;
	owned_private_repos?: number | null;
	private_gists?: number | null;
	disk_usage?: number | null;
	collaborators?: number | null;
	billing_email?: string | null;
	plan?:
		| ({
				name?: string | null;
				space?: number | null;
				private_repos?: number | null;
				filled_seats?: number | null;
				seats?: number | null;
		  } & Record<string, unknown>)
		| null;
	default_repository_permission?: string | null;
	default_repository_branch?: string | null;
	members_can_create_repositories?: boolean | null;
	two_factor_requirement_enabled?: boolean | null;
	members_allowed_repository_creation_type?: string | null;
	members_can_create_public_repositories?: boolean | null;
	members_can_create_private_repositories?: boolean | null;
	members_can_create_internal_repositories?: boolean | null;
	members_can_create_pages?: boolean | null;
	members_can_create_public_pages?: boolean | null;
	members_can_create_private_pages?: boolean | null;
	members_can_delete_repositories?: boolean | null;
	members_can_change_repo_visibility?: boolean | null;
	members_can_invite_outside_collaborators?: boolean | null;
	members_can_delete_issues?: boolean | null;
	display_commenter_full_name_setting_enabled?: boolean | null;
	readers_can_create_discussions?: boolean | null;
	members_can_create_teams?: boolean | null;
	members_can_view_dependency_insights?: boolean | null;
	members_can_fork_private_repositories?: boolean | null;
	web_commit_signoff_required?: boolean | null;
	advanced_security_enabled_for_new_repositories?: boolean | null;
	dependabot_alerts_enabled_for_new_repositories?: boolean | null;
	dependabot_security_updates_enabled_for_new_repositories?: boolean | null;
	dependency_graph_enabled_for_new_repositories?: boolean | null;
	secret_scanning_enabled_for_new_repositories?: boolean | null;
	secret_scanning_push_protection_enabled_for_new_repositories?: boolean | null;
	secret_scanning_push_protection_custom_link_enabled?: boolean | null;
	secret_scanning_push_protection_custom_link?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
	archived_at?: string | null;
	deploy_keys_enabled_for_repositories?: boolean | null;
} & Record<string, unknown>;
type Out_organization_invitation = {
	id?: number | null;
	login?: string | null;
	email?: string | null;
	role?: string | null;
	created_at?: string | null;
	failed_at?: string | null;
	failed_reason?: string | null;
	inviter?: Out_simple_user | null;
	team_count?: number | null;
	node_id?: string | null;
	invitation_teams_url?: string | null;
	invitation_source?: string | null;
} & Record<string, unknown>;
type Out_organization_programmatic_access_grant = {
	id?: number | null;
	owner?: Out_simple_user | null;
	repository_selection?: 'none' | 'all' | 'subset' | (string & {}) | null;
	repositories_url?: string | null;
	permissions?:
		| ({
				organization?: Record<string, string> | null;
				repository?: Record<string, string> | null;
				other?: Record<string, string> | null;
		  } & Record<string, unknown>)
		| null;
	access_granted_at?: string | null;
	token_id?: number | null;
	token_name?: string | null;
	token_expired?: boolean | null;
	token_expires_at?: string | null;
	token_last_used_at?: string | null;
} & Record<string, unknown>;
type Out_organization_programmatic_access_grant_request = {
	id?: number | null;
	reason?: string | null;
	owner?: Out_simple_user | null;
	repository_selection?: 'none' | 'all' | 'subset' | (string & {}) | null;
	repositories_url?: string | null;
	permissions?:
		| ({
				organization?: Record<string, string> | null;
				repository?: Record<string, string> | null;
				other?: Record<string, string> | null;
		  } & Record<string, unknown>)
		| null;
	created_at?: string | null;
	token_id?: number | null;
	token_name?: string | null;
	token_expired?: boolean | null;
	token_expires_at?: string | null;
	token_last_used_at?: string | null;
} & Record<string, unknown>;
type Out_organization_role = {
	id?: number | null;
	name?: string | null;
	description?: string | null;
	base_role?:
		| (
				| 'read'
				| 'triage'
				| 'moderate'
				| 'write'
				| 'maintain'
				| 'admin'
				| (string & {})
		  )
		| null;
	source?:
		| ('Organization' | 'Enterprise' | 'Predefined' | (string & {}))
		| null;
	permissions?: Array<string | null> | null;
	organization?: Out_nullable_simple_user | null;
	created_at?: string | null;
	updated_at?: string | null;
} & Record<string, unknown>;
type Out_organization_secret_scanning_alert = {
	number?: Out_alert_number | null;
	created_at?: Out_alert_created_at | null;
	updated_at?: Out_nullable_alert_updated_at | null;
	url?: Out_alert_url | null;
	html_url?: Out_alert_html_url | null;
	locations_url?: string | null;
	state?: Out_secret_scanning_alert_state | null;
	resolution?: Out_secret_scanning_alert_resolution | null;
	resolved_at?: string | null;
	resolved_by?: Out_nullable_simple_user | null;
	secret_type?: string | null;
	secret_type_display_name?: string | null;
	provider?: string | null;
	provider_slug?: string | null;
	secret?: string | null;
	repository?: Out_simple_repository | null;
	push_protection_bypassed?: boolean | null;
	push_protection_bypassed_by?: Out_nullable_simple_user | null;
	push_protection_bypassed_at?: string | null;
	push_protection_bypass_request_reviewer?: Out_nullable_simple_user | null;
	push_protection_bypass_request_reviewer_comment?: string | null;
	push_protection_bypass_request_comment?: string | null;
	push_protection_bypass_request_html_url?: string | null;
	resolution_comment?: string | null;
	validity?: 'active' | 'inactive' | 'unknown' | (string & {}) | null;
	publicly_leaked?: boolean | null;
	multi_repo?: boolean | null;
	is_base64_encoded?: boolean | null;
	first_location_detected?: Out_nullable_secret_scanning_first_detected_location | null;
	has_more_locations?: boolean | null;
	assigned_to?: Out_nullable_simple_user | null;
	closure_request_comment?: string | null;
	closure_request_reviewer_comment?: string | null;
	closure_request_reviewer?: Out_nullable_simple_user | null;
} & Record<string, unknown>;
type Out_organization_simple = {
	login?: string | null;
	id?: number | null;
	node_id?: string | null;
	url?: string | null;
	repos_url?: string | null;
	events_url?: string | null;
	hooks_url?: string | null;
	issues_url?: string | null;
	members_url?: string | null;
	public_members_url?: string | null;
	avatar_url?: string | null;
	description?: string | null;
} & Record<string, unknown>;
type Out_package = {
	id?: number | null;
	name?: string | null;
	package_type?:
		| 'npm'
		| 'maven'
		| 'rubygems'
		| 'docker'
		| 'nuget'
		| 'container'
		| (string & {})
		| null;
	url?: string | null;
	html_url?: string | null;
	version_count?: number | null;
	visibility?: 'private' | 'public' | (string & {}) | null;
	owner?: Out_nullable_simple_user | null;
	repository?: Out_nullable_minimal_repository | null;
	created_at?: string | null;
	updated_at?: string | null;
} & Record<string, unknown>;
type Out_package_version = {
	id?: number | null;
	name?: string | null;
	url?: string | null;
	package_html_url?: string | null;
	html_url?: string | null;
	license?: string | null;
	description?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
	deleted_at?: string | null;
	metadata?:
		| ({
				package_type?:
					| 'npm'
					| 'maven'
					| 'rubygems'
					| 'docker'
					| 'nuget'
					| 'container'
					| (string & {})
					| null;
				container?:
					| ({
							tags?: Array<string | null> | null;
					  } & Record<string, unknown>)
					| null;
				docker?:
					| ({
							tag?: Array<string | null> | null;
					  } & Record<string, unknown>)
					| null;
		  } & Record<string, unknown>)
		| null;
} & Record<string, unknown>;
type Out_page = {
	url?: string | null;
	status?: ('built' | 'building' | 'errored' | (string & {})) | null;
	cname?: string | null;
	protected_domain_state?:
		| ('pending' | 'verified' | 'unverified' | (string & {}))
		| null;
	pending_domain_unverified_at?: string | null;
	custom_404?: boolean | null;
	html_url?: string | null;
	build_type?: ('legacy' | 'workflow' | (string & {})) | null;
	source?: Out_pages_source_hash | null;
	public?: boolean | null;
	https_certificate?: Out_pages_https_certificate | null;
	https_enforced?: boolean | null;
} & Record<string, unknown>;
type Out_page_build = {
	url?: string | null;
	status?: string | null;
	error?:
		| ({
				message?: string | null;
		  } & Record<string, unknown>)
		| null;
	pusher?: Out_nullable_simple_user | null;
	commit?: string | null;
	duration?: number | null;
	created_at?: string | null;
	updated_at?: string | null;
} & Record<string, unknown>;
type Out_page_build_status = {
	url?: string | null;
	status?: string | null;
} & Record<string, unknown>;
type Out_page_deployment = {
	id?: number | string | null;
	status_url?: string | null;
	page_url?: string | null;
	preview_url?: string | null;
} & Record<string, unknown>;
type Out_pages_deployment_status = {
	status?:
		| 'deployment_in_progress'
		| 'syncing_files'
		| 'finished_file_sync'
		| 'updating_pages'
		| 'purging_cdn'
		| 'deployment_cancelled'
		| 'deployment_failed'
		| 'deployment_content_failed'
		| 'deployment_attempt_error'
		| 'deployment_lost'
		| 'succeed'
		| (string & {})
		| null;
} & Record<string, unknown>;
type Out_pages_health_check = {
	domain?:
		| ({
				host?: string | null;
				uri?: string | null;
				nameservers?: string | null;
				dns_resolves?: boolean | null;
				is_proxied?: boolean | null;
				is_cloudflare_ip?: boolean | null;
				is_fastly_ip?: boolean | null;
				is_old_ip_address?: boolean | null;
				is_a_record?: boolean | null;
				has_cname_record?: boolean | null;
				has_mx_records_present?: boolean | null;
				is_valid_domain?: boolean | null;
				is_apex_domain?: boolean | null;
				should_be_a_record?: boolean | null;
				is_cname_to_github_user_domain?: boolean | null;
				is_cname_to_pages_dot_github_dot_com?: boolean | null;
				is_cname_to_fastly?: boolean | null;
				is_pointed_to_github_pages_ip?: boolean | null;
				is_non_github_pages_ip_present?: boolean | null;
				is_pages_domain?: boolean | null;
				is_served_by_pages?: boolean | null;
				is_valid?: boolean | null;
				reason?: string | null;
				responds_to_https?: boolean | null;
				enforces_https?: boolean | null;
				https_error?: string | null;
				is_https_eligible?: boolean | null;
				caa_error?: string | null;
		  } & Record<string, unknown>)
		| null;
	alt_domain?:
		| ({
				host?: string | null;
				uri?: string | null;
				nameservers?: string | null;
				dns_resolves?: boolean | null;
				is_proxied?: boolean | null;
				is_cloudflare_ip?: boolean | null;
				is_fastly_ip?: boolean | null;
				is_old_ip_address?: boolean | null;
				is_a_record?: boolean | null;
				has_cname_record?: boolean | null;
				has_mx_records_present?: boolean | null;
				is_valid_domain?: boolean | null;
				is_apex_domain?: boolean | null;
				should_be_a_record?: boolean | null;
				is_cname_to_github_user_domain?: boolean | null;
				is_cname_to_pages_dot_github_dot_com?: boolean | null;
				is_cname_to_fastly?: boolean | null;
				is_pointed_to_github_pages_ip?: boolean | null;
				is_non_github_pages_ip_present?: boolean | null;
				is_pages_domain?: boolean | null;
				is_served_by_pages?: boolean | null;
				is_valid?: boolean | null;
				reason?: string | null;
				responds_to_https?: boolean | null;
				enforces_https?: boolean | null;
				https_error?: string | null;
				is_https_eligible?: boolean | null;
				caa_error?: string | null;
		  } & Record<string, unknown>)
		| null;
} & Record<string, unknown>;
type Out_pages_https_certificate = {
	state?:
		| 'new'
		| 'authorization_created'
		| 'authorization_pending'
		| 'authorized'
		| 'authorization_revoked'
		| 'issued'
		| 'uploaded'
		| 'approved'
		| 'errored'
		| 'bad_authz'
		| 'destroy_pending'
		| 'dns_changed'
		| (string & {})
		| null;
	description?: string | null;
	domains?: Array<string | null> | null;
	expires_at?: string | null;
} & Record<string, unknown>;
type Out_pages_source_hash = {
	branch?: string | null;
	path?: string | null;
} & Record<string, unknown>;
type Out_parent_issue_added_issue_event = {
	id?: number | null;
	node_id?: string | null;
	url?: string | null;
	actor?: Out_simple_user | null;
	event?: string | null;
	commit_id?: string | null;
	commit_url?: string | null;
	created_at?: string | null;
	performed_via_github_app?: Out_nullable_integration | null;
	parent_issue?: Out_nullable_issue_reference | null;
} & Record<string, unknown>;
type Out_parent_issue_removed_issue_event = {
	id?: number | null;
	node_id?: string | null;
	url?: string | null;
	actor?: Out_simple_user | null;
	event?: string | null;
	commit_id?: string | null;
	commit_url?: string | null;
	created_at?: string | null;
	performed_via_github_app?: Out_nullable_integration | null;
	parent_issue?: Out_nullable_issue_reference | null;
} & Record<string, unknown>;
type Out_participation_stats = {
	all?: Array<number | null> | null;
	owner?: Array<number | null> | null;
} & Record<string, unknown>;
type Out_pending_deployment = {
	environment?:
		| ({
				id?: number | null;
				node_id?: string | null;
				name?: string | null;
				url?: string | null;
				html_url?: string | null;
		  } & Record<string, unknown>)
		| null;
	wait_timer?: number | null;
	wait_timer_started_at?: string | null;
	current_user_can_approve?: boolean | null;
	reviewers?: Array<
		| ({
				type?: Out_deployment_reviewer_type | null;
				reviewer?: Out_simple_user | Out_team | null;
		  } & Record<string, unknown>)
		| null
	> | null;
} & Record<string, unknown>;
type Out_planning_status = {
	id?: number | null;
	name?: string | null;
	category?: string | null;
} & Record<string, unknown>;
type Out_projects_v2 = {
	id?: number | null;
	node_id?: string | null;
	owner?: Out_simple_user | null;
	creator?: Out_simple_user | null;
	title?: string | null;
	description?: string | null;
	public?: boolean | null;
	closed_at?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
	number?: number | null;
	short_description?: string | null;
	deleted_at?: string | null;
	deleted_by?: Out_nullable_simple_user | null;
	state?: 'open' | 'closed' | (string & {}) | null;
	latest_status_update?: Out_nullable_projects_v2_status_update | null;
	is_template?: boolean | null;
} & Record<string, unknown>;
type Out_projects_v2_draft_issue = {
	id?: number | null;
	node_id?: string | null;
	title?: string | null;
	body?: string | null;
	user?: Out_nullable_simple_user | null;
	created_at?: string | null;
	updated_at?: string | null;
} & Record<string, unknown>;
type Out_projects_v2_field = {
	id?: number | null;
	issue_field_id?: number | null;
	node_id?: string | null;
	project_url?: string | null;
	name?: string | null;
	data_type?:
		| 'assignees'
		| 'linked_pull_requests'
		| 'reviewers'
		| 'labels'
		| 'milestone'
		| 'repository'
		| 'title'
		| 'text'
		| 'single_select'
		| 'number'
		| 'date'
		| 'iteration'
		| 'issue_type'
		| 'parent_issue'
		| 'sub_issues_progress'
		| (string & {})
		| null;
	options?: Array<Out_projects_v2_single_select_options | null> | null;
	configuration?:
		| ({
				start_day?: number | null;
				duration?: number | null;
				iterations?: Array<Out_projects_v2_iteration_settings | null> | null;
		  } & Record<string, unknown>)
		| null;
	created_at?: string | null;
	updated_at?: string | null;
} & Record<string, unknown>;
type Out_projects_v2_item_content_type =
	| 'Issue'
	| 'PullRequest'
	| 'DraftIssue'
	| (string & {});
type Out_projects_v2_item_simple = {
	id?: number | null;
	node_id?: string | null;
	content?:
		| Out_issue
		| Out_pull_request_simple
		| Out_projects_v2_draft_issue
		| null;
	content_type?: Out_projects_v2_item_content_type | null;
	creator?: Out_simple_user | null;
	created_at?: string | null;
	updated_at?: string | null;
	archived_at?: string | null;
	project_url?: string | null;
	item_url?: string | null;
} & Record<string, unknown>;
type Out_projects_v2_item_with_content = {
	id?: number | null;
	node_id?: string | null;
	project_url?: string | null;
	content_type?: Out_projects_v2_item_content_type | null;
	content?: Record<string, unknown> | null;
	creator?: Out_simple_user | null;
	created_at?: string | null;
	updated_at?: string | null;
	archived_at?: string | null;
	item_url?: string | null;
	fields?: Array<Record<string, unknown> | null> | null;
} & Record<string, unknown>;
type Out_projects_v2_iteration_settings = {
	id?: string | null;
	start_date?: string | null;
	duration?: number | null;
	title?:
		| ({
				raw?: string | null;
				html?: string | null;
		  } & Record<string, unknown>)
		| null;
	completed?: boolean | null;
} & Record<string, unknown>;
type Out_projects_v2_single_select_options = {
	id?: string | null;
	name?:
		| ({
				raw?: string | null;
				html?: string | null;
		  } & Record<string, unknown>)
		| null;
	description?:
		| ({
				raw?: string | null;
				html?: string | null;
		  } & Record<string, unknown>)
		| null;
	color?: string | null;
} & Record<string, unknown>;
type Out_projects_v2_view = {
	id?: number | null;
	number?: number | null;
	name?: string | null;
	layout?: 'table' | 'board' | 'roadmap' | (string & {}) | null;
	node_id?: string | null;
	project_url?: string | null;
	html_url?: string | null;
	creator?: Out_simple_user | null;
	created_at?: string | null;
	updated_at?: string | null;
	filter?: string | null;
	visible_fields?: Array<number | null> | null;
	sort_by?: Array<Array<number | string | null> | null> | null;
	group_by?: Array<number | null> | null;
	vertical_group_by?: Array<number | null> | null;
} & Record<string, unknown>;
type Out_protected_branch = {
	url?: string | null;
	required_status_checks?: Out_status_check_policy | null;
	required_pull_request_reviews?:
		| ({
				url?: string | null;
				dismiss_stale_reviews?: boolean | null;
				require_code_owner_reviews?: boolean | null;
				required_approving_review_count?: number | null;
				require_last_push_approval?: boolean | null;
				dismissal_restrictions?:
					| ({
							url?: string | null;
							users_url?: string | null;
							teams_url?: string | null;
							users?: Array<Out_simple_user | null> | null;
							teams?: Array<Out_team | null> | null;
							apps?: Array<Out_integration | null> | null;
					  } & Record<string, unknown>)
					| null;
				bypass_pull_request_allowances?:
					| ({
							users?: Array<Out_simple_user | null> | null;
							teams?: Array<Out_team | null> | null;
							apps?: Array<Out_integration | null> | null;
					  } & Record<string, unknown>)
					| null;
		  } & Record<string, unknown>)
		| null;
	required_signatures?:
		| ({
				url?: string | null;
				enabled?: boolean | null;
		  } & Record<string, unknown>)
		| null;
	enforce_admins?:
		| ({
				url?: string | null;
				enabled?: boolean | null;
		  } & Record<string, unknown>)
		| null;
	required_linear_history?:
		| ({
				enabled?: boolean | null;
		  } & Record<string, unknown>)
		| null;
	allow_force_pushes?:
		| ({
				enabled?: boolean | null;
		  } & Record<string, unknown>)
		| null;
	allow_deletions?:
		| ({
				enabled?: boolean | null;
		  } & Record<string, unknown>)
		| null;
	restrictions?: Out_branch_restriction_policy | null;
	required_conversation_resolution?:
		| ({
				enabled?: boolean | null;
		  } & Record<string, unknown>)
		| null;
	block_creations?:
		| ({
				enabled?: boolean | null;
		  } & Record<string, unknown>)
		| null;
	lock_branch?:
		| ({
				enabled?: boolean | null;
		  } & Record<string, unknown>)
		| null;
	allow_fork_syncing?:
		| ({
				enabled?: boolean | null;
		  } & Record<string, unknown>)
		| null;
} & Record<string, unknown>;
type Out_protected_branch_admin_enforced = {
	url?: string | null;
	enabled?: boolean | null;
} & Record<string, unknown>;
type Out_protected_branch_pull_request_review = {
	url?: string | null;
	dismissal_restrictions?:
		| ({
				users?: Array<Out_simple_user | null> | null;
				teams?: Array<Out_team | null> | null;
				apps?: Array<Out_integration | null> | null;
				url?: string | null;
				users_url?: string | null;
				teams_url?: string | null;
		  } & Record<string, unknown>)
		| null;
	bypass_pull_request_allowances?:
		| ({
				users?: Array<Out_simple_user | null> | null;
				teams?: Array<Out_team | null> | null;
				apps?: Array<Out_integration | null> | null;
		  } & Record<string, unknown>)
		| null;
	dismiss_stale_reviews?: boolean | null;
	require_code_owner_reviews?: boolean | null;
	required_approving_review_count?: number | null;
	require_last_push_approval?: boolean | null;
} & Record<string, unknown>;
type Out_protected_branch_required_status_check = {
	url?: string | null;
	enforcement_level?: string | null;
	contexts?: Array<string | null> | null;
	checks?: Array<
		| ({
				context?: string | null;
				app_id?: number | null;
		  } & Record<string, unknown>)
		| null
	> | null;
	contexts_url?: string | null;
	strict?: boolean | null;
} & Record<string, unknown>;
type Out_public_ip = {
	enabled?: boolean | null;
	prefix?: string | null;
	length?: number | null;
} & Record<string, unknown>;
type Out_public_user = {
	login?: string | null;
	id?: number | null;
	user_view_type?: string | null;
	node_id?: string | null;
	avatar_url?: string | null;
	gravatar_id?: string | null;
	url?: string | null;
	html_url?: string | null;
	followers_url?: string | null;
	following_url?: string | null;
	gists_url?: string | null;
	starred_url?: string | null;
	subscriptions_url?: string | null;
	organizations_url?: string | null;
	repos_url?: string | null;
	events_url?: string | null;
	received_events_url?: string | null;
	type?: string | null;
	site_admin?: boolean | null;
	name?: string | null;
	company?: string | null;
	blog?: string | null;
	location?: string | null;
	email?: string | null;
	notification_email?: string | null;
	hireable?: boolean | null;
	bio?: string | null;
	twitter_username?: string | null;
	public_repos?: number | null;
	public_gists?: number | null;
	followers?: number | null;
	following?: number | null;
	created_at?: string | null;
	updated_at?: string | null;
	plan?:
		| ({
				collaborators?: number | null;
				name?: string | null;
				space?: number | null;
				private_repos?: number | null;
		  } & Record<string, unknown>)
		| null;
	private_gists?: number | null;
	total_private_repos?: number | null;
	owned_private_repos?: number | null;
	disk_usage?: number | null;
	collaborators?: number | null;
} & Record<string, unknown>;
type Out_pull_request = {
	url?: string | null;
	id?: number | null;
	node_id?: string | null;
	html_url?: string | null;
	diff_url?: string | null;
	patch_url?: string | null;
	issue_url?: string | null;
	commits_url?: string | null;
	review_comments_url?: string | null;
	review_comment_url?: string | null;
	comments_url?: string | null;
	statuses_url?: string | null;
	number?: number | null;
	state?: 'open' | 'closed' | (string & {}) | null;
	locked?: boolean | null;
	title?: string | null;
	user?: Out_simple_user | null;
	body?: string | null;
	labels?: Array<
		| ({
				id?: number | null;
				node_id?: string | null;
				url?: string | null;
				name?: string | null;
				description?: string | null;
				color?: string | null;
				default?: boolean | null;
				archived_by?: Out_simple_user | null;
		  } & Record<string, unknown>)
		| null
	> | null;
	milestone?: Out_nullable_milestone | null;
	active_lock_reason?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
	closed_at?: string | null;
	merged_at?: string | null;
	merge_commit_sha?: string | null;
	assignee?: Out_nullable_simple_user | null;
	assignees?: Array<Out_simple_user | null> | null;
	requested_reviewers?: Array<Out_simple_user | null> | null;
	requested_teams?: Array<Out_team_simple | null> | null;
	head?:
		| ({
				label?: string | null;
				ref?: string | null;
				repo?: Out_repository | null;
				sha?: string | null;
				user?: Out_simple_user | null;
		  } & Record<string, unknown>)
		| null;
	base?:
		| ({
				label?: string | null;
				ref?: string | null;
				repo?: Out_repository | null;
				sha?: string | null;
				user?: Out_simple_user | null;
		  } & Record<string, unknown>)
		| null;
	_links?:
		| ({
				comments?: Out_link | null;
				commits?: Out_link | null;
				statuses?: Out_link | null;
				html?: Out_link | null;
				issue?: Out_link | null;
				review_comments?: Out_link | null;
				review_comment?: Out_link | null;
				self?: Out_link | null;
		  } & Record<string, unknown>)
		| null;
	author_association?: Out_author_association | null;
	auto_merge?: Out_auto_merge | null;
	stack?: Out_pull_request_stack | null;
	draft?: boolean | null;
	merged?: boolean | null;
	mergeable?: boolean | null;
	rebaseable?: boolean | null;
	mergeable_state?: string | null;
	merged_by?: Out_nullable_simple_user | null;
	comments?: number | null;
	review_comments?: number | null;
	maintainer_can_modify?: boolean | null;
	commits?: number | null;
	additions?: number | null;
	deletions?: number | null;
	changed_files?: number | null;
} & Record<string, unknown>;
type Out_pull_request_merge_async_result = {
	status?: 'pending' | 'merged' | 'enqueued' | 'failed' | (string & {}) | null;
	details?:
		| ({
				message?: string | null;
				uuid?: string | null;
				merge_method?:
					| 'default'
					| 'merge'
					| 'squash'
					| 'rebase'
					| (string & {})
					| null;
				merge_action?:
					| 'default'
					| 'merge_queue'
					| 'direct_merge'
					| (string & {})
					| null;
				expected_head_sha?: string | null;
				bypass_rules?: boolean | null;
		  } & Record<string, unknown>)
		| ({
				message?: string | null;
		  } & Record<string, unknown>)
		| ({
				message?: string | null;
		  } & Record<string, unknown>)
		| ({
				message?: string | null;
				sha?: string | null;
		  } & Record<string, unknown>)
		| null;
} & Record<string, unknown>;
type Out_pull_request_merge_result = {
	sha?: string | null;
	merged?: boolean | null;
	message?: string | null;
} & Record<string, unknown>;
type Out_pull_request_minimal = {
	id?: number | null;
	number?: number | null;
	url?: string | null;
	head?:
		| ({
				ref?: string | null;
				sha?: string | null;
				repo?:
					| ({
							id?: number | null;
							url?: string | null;
							name?: string | null;
					  } & Record<string, unknown>)
					| null;
		  } & Record<string, unknown>)
		| null;
	base?:
		| ({
				ref?: string | null;
				sha?: string | null;
				repo?:
					| ({
							id?: number | null;
							url?: string | null;
							name?: string | null;
					  } & Record<string, unknown>)
					| null;
		  } & Record<string, unknown>)
		| null;
} & Record<string, unknown>;
type Out_pull_request_review = {
	id?: number | null;
	node_id?: string | null;
	user?: Out_nullable_simple_user | null;
	body?: string | null;
	state?: string | null;
	is_copilot_code_review?: boolean | null;
	copilot_code_review_effort?: string | null;
	html_url?: string | null;
	pull_request_url?: string | null;
	_links?:
		| ({
				html?:
					| ({
							href?: string | null;
					  } & Record<string, unknown>)
					| null;
				pull_request?:
					| ({
							href?: string | null;
					  } & Record<string, unknown>)
					| null;
		  } & Record<string, unknown>)
		| null;
	submitted_at?: string | null;
	commit_id?: string | null;
	body_html?: string | null;
	body_text?: string | null;
	author_association?: Out_author_association | null;
} & Record<string, unknown>;
type Out_pull_request_review_comment = {
	is_copilot_code_review?: boolean | null;
	copilot_code_review_severity?: ('low' | 'medium' | 'high' | null) | null;
	copilot_code_review_sources?: Array<
		| ({
				kind?: 'SKILL' | 'MCP' | 'CUSTOM_INSTRUCTIONS' | (string & {}) | null;
				name?: string | null;
				path?: string | null;
		  } & Record<string, unknown>)
		| null
	> | null;
	url?: string | null;
	pull_request_review_id?: number | null;
	id?: number | null;
	node_id?: string | null;
	diff_hunk?: string | null;
	path?: string | null;
	position?: number | null;
	original_position?: number | null;
	commit_id?: string | null;
	original_commit_id?: string | null;
	in_reply_to_id?: number | null;
	user?: Out_nullable_simple_user | null;
	body?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
	html_url?: string | null;
	pull_request_url?: string | null;
	author_association?: Out_author_association | null;
	_links?:
		| ({
				self?:
					| ({
							href?: string | null;
					  } & Record<string, unknown>)
					| null;
				html?:
					| ({
							href?: string | null;
					  } & Record<string, unknown>)
					| null;
				pull_request?:
					| ({
							href?: string | null;
					  } & Record<string, unknown>)
					| null;
		  } & Record<string, unknown>)
		| null;
	start_line?: number | null;
	original_start_line?: number | null;
	start_side?: ('LEFT' | 'RIGHT' | (string & {})) | null;
	line?: number | null;
	original_line?: number | null;
	side?: 'LEFT' | 'RIGHT' | (string & {}) | null;
	subject_type?: 'line' | 'file' | (string & {}) | null;
	reactions?: Out_reaction_rollup | null;
	body_html?: string | null;
	body_text?: string | null;
} & Record<string, unknown>;
type Out_pull_request_review_request = {
	users?: Array<Out_simple_user | null> | null;
	teams?: Array<Out_team | null> | null;
} & Record<string, unknown>;
type Out_pull_request_simple = {
	url?: string | null;
	id?: number | null;
	node_id?: string | null;
	html_url?: string | null;
	diff_url?: string | null;
	patch_url?: string | null;
	issue_url?: string | null;
	commits_url?: string | null;
	review_comments_url?: string | null;
	review_comment_url?: string | null;
	comments_url?: string | null;
	statuses_url?: string | null;
	number?: number | null;
	state?: string | null;
	locked?: boolean | null;
	title?: string | null;
	user?: Out_nullable_simple_user | null;
	body?: string | null;
	labels?: Array<
		| ({
				id?: number | null;
				node_id?: string | null;
				url?: string | null;
				name?: string | null;
				description?: string | null;
				color?: string | null;
				default?: boolean | null;
				archived_by?: Out_simple_user | null;
		  } & Record<string, unknown>)
		| null
	> | null;
	milestone?: Out_nullable_milestone | null;
	active_lock_reason?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
	closed_at?: string | null;
	merged_at?: string | null;
	merge_commit_sha?: string | null;
	assignee?: Out_nullable_simple_user | null;
	assignees?: Array<Out_simple_user | null> | null;
	requested_reviewers?: Array<Out_simple_user | null> | null;
	requested_teams?: Array<Out_team | null> | null;
	head?:
		| ({
				label?: string | null;
				ref?: string | null;
				repo?: Out_repository | null;
				sha?: string | null;
				user?: Out_nullable_simple_user | null;
		  } & Record<string, unknown>)
		| null;
	base?:
		| ({
				label?: string | null;
				ref?: string | null;
				repo?: Out_repository | null;
				sha?: string | null;
				user?: Out_nullable_simple_user | null;
		  } & Record<string, unknown>)
		| null;
	_links?:
		| ({
				comments?: Out_link | null;
				commits?: Out_link | null;
				statuses?: Out_link | null;
				html?: Out_link | null;
				issue?: Out_link | null;
				review_comments?: Out_link | null;
				review_comment?: Out_link | null;
				self?: Out_link | null;
		  } & Record<string, unknown>)
		| null;
	author_association?: Out_author_association | null;
	auto_merge?: Out_auto_merge | null;
	stack?: Out_pull_request_stack | null;
	draft?: boolean | null;
} & Record<string, unknown>;
type Out_pull_request_stack =
	| ({
			base?:
				| ({
						ref?: string | null;
						sha?: string | null;
				  } & Record<string, unknown>)
				| null;
			size?: number | null;
			position?: number | null;
			id?: number | null;
			number?: number | null;
	  } & Record<string, unknown>)
	| null;
type Out_pull_request_stack_minimal = {
	id?: number | null;
	number?: number | null;
	node_id?: string | null;
	url?: string | null;
	base?:
		| ({
				ref?: string | null;
		  } & Record<string, unknown>)
		| null;
	open?: boolean | null;
	created_at?: string | null;
	pull_requests?: Array<
		| ({
				number?: number | null;
				state?: 'open' | 'closed' | (string & {}) | null;
				draft?: boolean | null;
				merged_at?: string | null;
				head?:
					| ({
							ref?: string | null;
							sha?: string | null;
					  } & Record<string, unknown>)
					| null;
		  } & Record<string, unknown>)
		| null
	> | null;
} & Record<string, unknown>;
type Out_pull_request_stack_pull_request = Out_pull_request_minimal &
	({
		node_id?: string | null;
		title?: string | null;
		state?: 'open' | 'closed' | (string & {}) | null;
		merged_at?: string | null;
		draft?: boolean | null;
		html_url?: string | null;
		user?: Out_nullable_simple_user | null;
	} & Record<string, unknown>);
type Out_pull_requests_on_alerts = {
	number?: number | null;
	id?: number | null;
	repository?: Out_simple_repository | null;
	title?: string | null;
	state?: 'open' | 'closed' | 'merged' | (string & {}) | null;
	merged_at?: string | null;
	html_url?: string | null;
	url?: string | null;
	draft?: boolean | null;
} & Record<string, unknown>;
type Out_rate_limit = {
	limit?: number | null;
	remaining?: number | null;
	reset?: number | null;
	used?: number | null;
} & Record<string, unknown>;
type Out_rate_limit_overview = {
	resources?:
		| ({
				core?: Out_rate_limit | null;
				graphql?: Out_rate_limit | null;
				search?: Out_rate_limit | null;
				code_search?: Out_rate_limit | null;
				source_import?: Out_rate_limit | null;
				integration_manifest?: Out_rate_limit | null;
				actions_runner_registration?: Out_rate_limit | null;
				scim?: Out_rate_limit | null;
				dependency_snapshots?: Out_rate_limit | null;
				dependency_sbom?: Out_rate_limit | null;
				code_scanning_autofix?: Out_rate_limit | null;
				copilot_usage_records?: Out_rate_limit | null;
		  } & Record<string, unknown>)
		| null;
	rate?: Out_rate_limit | null;
} & Record<string, unknown>;
type Out_reaction = {
	id?: number | null;
	node_id?: string | null;
	user?: Out_nullable_simple_user | null;
	content?:
		| '+1'
		| '-1'
		| 'laugh'
		| 'confused'
		| 'heart'
		| 'hooray'
		| 'rocket'
		| 'eyes'
		| (string & {})
		| null;
	created_at?: string | null;
} & Record<string, unknown>;
type Out_reaction_rollup = {
	url?: string | null;
	total_count?: number | null;
	'+1'?: number | null;
	'-1'?: number | null;
	laugh?: number | null;
	confused?: number | null;
	heart?: number | null;
	hooray?: number | null;
	eyes?: number | null;
	rocket?: number | null;
} & Record<string, unknown>;
type Out_referenced_workflow = {
	path?: string | null;
	sha?: string | null;
	ref?: string | null;
} & Record<string, unknown>;
type Out_referrer_traffic = {
	referrer?: string | null;
	count?: number | null;
	uniques?: number | null;
} & Record<string, unknown>;
type Out_release = {
	url?: string | null;
	html_url?: string | null;
	assets_url?: string | null;
	upload_url?: string | null;
	tarball_url?: string | null;
	zipball_url?: string | null;
	id?: number | null;
	node_id?: string | null;
	tag_name?: string | null;
	target_commitish?: string | null;
	name?: string | null;
	body?: string | null;
	draft?: boolean | null;
	prerelease?: boolean | null;
	immutable?: boolean | null;
	created_at?: string | null;
	published_at?: string | null;
	updated_at?: string | null;
	author?: Out_simple_user | null;
	assets?: Array<Out_release_asset | null> | null;
	body_html?: string | null;
	body_text?: string | null;
	mentions_count?: number | null;
	discussion_url?: string | null;
	reactions?: Out_reaction_rollup | null;
} & Record<string, unknown>;
type Out_release_asset = {
	url?: string | null;
	browser_download_url?: string | null;
	id?: number | null;
	node_id?: string | null;
	name?: string | null;
	label?: string | null;
	state?: 'uploaded' | 'open' | (string & {}) | null;
	content_type?: string | null;
	size?: number | null;
	digest?: string | null;
	download_count?: number | null;
	created_at?: string | null;
	updated_at?: string | null;
	uploader?: Out_nullable_simple_user | null;
} & Record<string, unknown>;
type Out_release_notes_content = {
	name?: string | null;
	body?: string | null;
} & Record<string, unknown>;
type Out_removed_from_project_issue_event = {
	id?: number | null;
	node_id?: string | null;
	url?: string | null;
	actor?: Out_simple_user | null;
	event?: string | null;
	commit_id?: string | null;
	commit_url?: string | null;
	created_at?: string | null;
	performed_via_github_app?: Out_nullable_integration | null;
	project_card?:
		| ({
				id?: number | null;
				url?: string | null;
				project_id?: number | null;
				project_url?: string | null;
				column_name?: string | null;
				previous_column_name?: string | null;
		  } & Record<string, unknown>)
		| null;
} & Record<string, unknown>;
type Out_renamed_issue_event = {
	id?: number | null;
	node_id?: string | null;
	url?: string | null;
	actor?: Out_simple_user | null;
	event?: string | null;
	commit_id?: string | null;
	commit_url?: string | null;
	created_at?: string | null;
	performed_via_github_app?: Out_nullable_integration | null;
	rename?:
		| ({
				from?: string | null;
				to?: string | null;
		  } & Record<string, unknown>)
		| null;
} & Record<string, unknown>;
type Out_repo_codespaces_secret = {
	name?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
} & Record<string, unknown>;
type Out_repository = {
	id?: number | null;
	node_id?: string | null;
	name?: string | null;
	full_name?: string | null;
	license?: Out_nullable_license_simple | null;
	forks?: number | null;
	permissions?:
		| ({
				admin?: boolean | null;
				pull?: boolean | null;
				triage?: boolean | null;
				push?: boolean | null;
				maintain?: boolean | null;
		  } & Record<string, unknown>)
		| null;
	owner?: Out_simple_user | null;
	private?: boolean | null;
	html_url?: string | null;
	description?: string | null;
	fork?: boolean | null;
	url?: string | null;
	archive_url?: string | null;
	assignees_url?: string | null;
	blobs_url?: string | null;
	branches_url?: string | null;
	collaborators_url?: string | null;
	comments_url?: string | null;
	commits_url?: string | null;
	compare_url?: string | null;
	contents_url?: string | null;
	contributors_url?: string | null;
	deployments_url?: string | null;
	downloads_url?: string | null;
	events_url?: string | null;
	forks_url?: string | null;
	git_commits_url?: string | null;
	git_refs_url?: string | null;
	git_tags_url?: string | null;
	git_url?: string | null;
	issue_comment_url?: string | null;
	issue_events_url?: string | null;
	issues_url?: string | null;
	keys_url?: string | null;
	labels_url?: string | null;
	languages_url?: string | null;
	merges_url?: string | null;
	milestones_url?: string | null;
	notifications_url?: string | null;
	pulls_url?: string | null;
	releases_url?: string | null;
	ssh_url?: string | null;
	stargazers_url?: string | null;
	statuses_url?: string | null;
	subscribers_url?: string | null;
	subscription_url?: string | null;
	tags_url?: string | null;
	teams_url?: string | null;
	trees_url?: string | null;
	clone_url?: string | null;
	mirror_url?: string | null;
	hooks_url?: string | null;
	svn_url?: string | null;
	homepage?: string | null;
	language?: string | null;
	forks_count?: number | null;
	stargazers_count?: number | null;
	watchers_count?: number | null;
	size?: number | null;
	default_branch?: string | null;
	open_issues_count?: number | null;
	is_template?: boolean | null;
	topics?: Array<string | null> | null;
	has_issues?: boolean | null;
	has_projects?: boolean | null;
	has_wiki?: boolean | null;
	has_pages?: boolean | null;
	has_downloads?: boolean | null;
	has_discussions?: boolean | null;
	has_pull_requests?: boolean | null;
	pull_request_creation_policy?:
		| 'all'
		| 'collaborators_only'
		| (string & {})
		| null;
	archived?: boolean | null;
	disabled?: boolean | null;
	visibility?: string | null;
	pushed_at?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
	allow_rebase_merge?: boolean | null;
	temp_clone_token?: string | null;
	allow_squash_merge?: boolean | null;
	allow_auto_merge?: boolean | null;
	delete_branch_on_merge?: boolean | null;
	allow_update_branch?: boolean | null;
	use_squash_pr_title_as_default?: boolean | null;
	squash_merge_commit_title?:
		| 'PR_TITLE'
		| 'COMMIT_OR_PR_TITLE'
		| (string & {})
		| null;
	squash_merge_commit_message?:
		| 'PR_BODY'
		| 'COMMIT_MESSAGES'
		| 'BLANK'
		| (string & {})
		| null;
	merge_commit_title?: 'PR_TITLE' | 'MERGE_MESSAGE' | (string & {}) | null;
	merge_commit_message?:
		| 'PR_BODY'
		| 'PR_TITLE'
		| 'BLANK'
		| (string & {})
		| null;
	allow_merge_commit?: boolean | null;
	allow_forking?: boolean | null;
	web_commit_signoff_required?: boolean | null;
	open_issues?: number | null;
	watchers?: number | null;
	master_branch?: string | null;
	starred_at?: string | null;
	anonymous_access_enabled?: boolean | null;
	code_search_index_status?:
		| ({
				lexical_search_ok?: boolean | null;
				lexical_commit_sha?: string | null;
		  } & Record<string, unknown>)
		| null;
} & Record<string, unknown>;
type Out_repository_advisory = {
	ghsa_id?: string | null;
	cve_id?: string | null;
	url?: string | null;
	html_url?: string | null;
	summary?: string | null;
	description?: string | null;
	severity?: ('critical' | 'high' | 'medium' | 'low' | (string & {})) | null;
	author?: Out_simple_user | null;
	publisher?: Out_simple_user | null;
	identifiers?: Array<
		| ({
				type?: 'CVE' | 'GHSA' | (string & {}) | null;
				value?: string | null;
		  } & Record<string, unknown>)
		| null
	> | null;
	state?:
		| 'published'
		| 'closed'
		| 'withdrawn'
		| 'draft'
		| 'triage'
		| (string & {})
		| null;
	created_at?: string | null;
	updated_at?: string | null;
	published_at?: string | null;
	closed_at?: string | null;
	withdrawn_at?: string | null;
	submission?:
		| ({
				accepted?: boolean | null;
		  } & Record<string, unknown>)
		| null;
	vulnerabilities?: Array<Out_repository_advisory_vulnerability | null> | null;
	cvss?:
		| ({
				vector_string?: string | null;
				score?: number | null;
		  } & Record<string, unknown>)
		| null;
	cvss_severities?: Out_cvss_severities | null;
	cwes?: Array<
		| ({
				cwe_id?: string | null;
				name?: string | null;
		  } & Record<string, unknown>)
		| null
	> | null;
	cwe_ids?: Array<string | null> | null;
	credits?: Array<
		| ({
				login?: string | null;
				type?: Out_security_advisory_credit_types | null;
		  } & Record<string, unknown>)
		| null
	> | null;
	credits_detailed?: Array<Out_repository_advisory_credit | null> | null;
	collaborating_users?: Array<Out_simple_user | null> | null;
	collaborating_teams?: Array<Out_team | null> | null;
	private_fork?: Out_simple_repository | null;
} & Record<string, unknown>;
type Out_repository_advisory_comment = {
	id?: number | null;
	node_id?: string | null;
	url?: string | null;
	html_url?: string | null;
	body?: string | null;
	user?: Out_nullable_simple_user | null;
	created_at?: string | null;
	updated_at?: string | null;
	advisory_url?: string | null;
	author_association?: Out_author_association | null;
} & Record<string, unknown>;
type Out_repository_advisory_credit = {
	user?: Out_simple_user | null;
	type?: Out_security_advisory_credit_types | null;
	state?: 'accepted' | 'declined' | 'pending' | (string & {}) | null;
} & Record<string, unknown>;
type Out_repository_advisory_vulnerability = {
	package?:
		| ({
				ecosystem?: Out_security_advisory_ecosystems | null;
				name?: string | null;
		  } & Record<string, unknown>)
		| null;
	vulnerable_version_range?: string | null;
	patched_versions?: string | null;
	vulnerable_functions?: Array<string | null> | null;
} & Record<string, unknown>;
type Out_repository_collaborator_permission = {
	permission?: string | null;
	role_name?: string | null;
	user?: Out_nullable_collaborator | null;
} & Record<string, unknown>;
type Out_repository_copilot_code_review_settings = {
	review_effort?:
		| ({
				configured?: string | null;
				effective?: string | null;
		  } & Record<string, unknown>)
		| null;
	available_review_efforts?: Array<string | null> | null;
	severity_filter?:
		| 'no_filter'
		| 'low'
		| 'low_and_medium'
		| (string & {})
		| null;
	custom_instructions_enabled?: boolean | null;
	mcp_enabled?: boolean | null;
	cross_repo_context_enabled?: boolean | null;
} & Record<string, unknown>;
type Out_repository_hash_algorithm = {
	hash_algorithm?: 'sha1' | 'sha256' | (string & {}) | null;
} & Record<string, unknown>;
type Out_repository_invitation = {
	id?: number | null;
	repository?: Out_minimal_repository | null;
	invitee?: Out_nullable_simple_user | null;
	inviter?: Out_nullable_simple_user | null;
	permissions?:
		| 'read'
		| 'write'
		| 'admin'
		| 'triage'
		| 'moderate'
		| 'maintain'
		| (string & {})
		| null;
	created_at?: string | null;
	expired?: boolean | null;
	url?: string | null;
	html_url?: string | null;
	node_id?: string | null;
} & Record<string, unknown>;
type Out_repository_rule =
	| Out_repository_rule_creation
	| Out_repository_rule_update
	| Out_repository_rule_deletion
	| Out_repository_rule_required_linear_history
	| Out_repository_rule_merge_queue
	| Out_repository_rule_required_deployments
	| Out_repository_rule_required_signatures
	| Out_repository_rule_pull_request
	| Out_repository_rule_required_status_checks
	| Out_repository_rule_non_fast_forward
	| Out_repository_rule_commit_message_pattern
	| Out_repository_rule_commit_author_email_pattern
	| Out_repository_rule_committer_email_pattern
	| Out_repository_rule_branch_name_pattern
	| Out_repository_rule_tag_name_pattern
	| Out_repository_rule_workflows
	| Out_repository_rule_code_scanning
	| Out_repository_rule_code_quality
	| Out_repository_rule_code_coverage
	| Out_repository_rule_copilot_code_review
	| Out_repository_rule_license_compliance_scanning
	| Out_repository_rule_file_path_restriction
	| Out_repository_rule_max_file_path_length
	| Out_repository_rule_file_extension_restriction
	| Out_repository_rule_max_file_size;
type Out_repository_rule_branch_name_pattern = {
	type?: 'branch_name_pattern' | (string & {}) | null;
	parameters?:
		| ({
				name?: string | null;
				negate?: boolean | null;
				operator?:
					| 'starts_with'
					| 'ends_with'
					| 'contains'
					| 'regex'
					| (string & {})
					| null;
				pattern?: string | null;
		  } & Record<string, unknown>)
		| null;
} & Record<string, unknown>;
type Out_repository_rule_code_coverage = {
	type?: 'code_coverage' | (string & {}) | null;
	parameters?:
		| ({
				max_coverage_drop?: number | null;
				minimum_coverage?: number | null;
		  } & Record<string, unknown>)
		| null;
} & Record<string, unknown>;
type Out_repository_rule_code_quality = {
	type?: 'code_quality' | (string & {}) | null;
	parameters?:
		| ({
				severity?:
					| 'errors'
					| 'warnings'
					| 'notes'
					| 'all'
					| (string & {})
					| null;
		  } & Record<string, unknown>)
		| null;
} & Record<string, unknown>;
type Out_repository_rule_code_scanning = {
	type?: 'code_scanning' | (string & {}) | null;
	parameters?:
		| ({
				code_scanning_tools?: Array<Out_repository_rule_params_code_scanning_tool | null> | null;
		  } & Record<string, unknown>)
		| null;
} & Record<string, unknown>;
type Out_repository_rule_commit_author_email_pattern = {
	type?: 'commit_author_email_pattern' | (string & {}) | null;
	parameters?:
		| ({
				name?: string | null;
				negate?: boolean | null;
				operator?:
					| 'starts_with'
					| 'ends_with'
					| 'contains'
					| 'regex'
					| (string & {})
					| null;
				pattern?: string | null;
		  } & Record<string, unknown>)
		| null;
} & Record<string, unknown>;
type Out_repository_rule_commit_message_pattern = {
	type?: 'commit_message_pattern' | (string & {}) | null;
	parameters?:
		| ({
				name?: string | null;
				negate?: boolean | null;
				operator?:
					| 'starts_with'
					| 'ends_with'
					| 'contains'
					| 'regex'
					| (string & {})
					| null;
				pattern?: string | null;
		  } & Record<string, unknown>)
		| null;
} & Record<string, unknown>;
type Out_repository_rule_committer_email_pattern = {
	type?: 'committer_email_pattern' | (string & {}) | null;
	parameters?:
		| ({
				name?: string | null;
				negate?: boolean | null;
				operator?:
					| 'starts_with'
					| 'ends_with'
					| 'contains'
					| 'regex'
					| (string & {})
					| null;
				pattern?: string | null;
		  } & Record<string, unknown>)
		| null;
} & Record<string, unknown>;
type Out_repository_rule_copilot_code_review = {
	type?: 'copilot_code_review' | (string & {}) | null;
	parameters?:
		| ({
				review_draft_pull_requests?: boolean | null;
				review_on_push?: boolean | null;
		  } & Record<string, unknown>)
		| null;
} & Record<string, unknown>;
type Out_repository_rule_creation = {
	type?: 'creation' | (string & {}) | null;
} & Record<string, unknown>;
type Out_repository_rule_deletion = {
	type?: 'deletion' | (string & {}) | null;
} & Record<string, unknown>;
type Out_repository_rule_detailed =
	| (Out_repository_rule_creation & Out_repository_rule_ruleset_info)
	| (Out_repository_rule_update & Out_repository_rule_ruleset_info)
	| (Out_repository_rule_deletion & Out_repository_rule_ruleset_info)
	| (Out_repository_rule_required_linear_history &
			Out_repository_rule_ruleset_info)
	| (Out_repository_rule_merge_queue & Out_repository_rule_ruleset_info)
	| (Out_repository_rule_required_deployments &
			Out_repository_rule_ruleset_info)
	| (Out_repository_rule_required_signatures & Out_repository_rule_ruleset_info)
	| (Out_repository_rule_pull_request & Out_repository_rule_ruleset_info)
	| (Out_repository_rule_required_status_checks &
			Out_repository_rule_ruleset_info)
	| (Out_repository_rule_non_fast_forward & Out_repository_rule_ruleset_info)
	| (Out_repository_rule_commit_message_pattern &
			Out_repository_rule_ruleset_info)
	| (Out_repository_rule_commit_author_email_pattern &
			Out_repository_rule_ruleset_info)
	| (Out_repository_rule_committer_email_pattern &
			Out_repository_rule_ruleset_info)
	| (Out_repository_rule_branch_name_pattern & Out_repository_rule_ruleset_info)
	| (Out_repository_rule_tag_name_pattern & Out_repository_rule_ruleset_info)
	| (Out_repository_rule_workflows & Out_repository_rule_ruleset_info)
	| (Out_repository_rule_code_scanning & Out_repository_rule_ruleset_info)
	| (Out_repository_rule_code_quality & Out_repository_rule_ruleset_info)
	| (Out_repository_rule_code_coverage & Out_repository_rule_ruleset_info)
	| (Out_repository_rule_copilot_code_review & Out_repository_rule_ruleset_info)
	| (Out_repository_rule_license_compliance_scanning &
			Out_repository_rule_ruleset_info)
	| (Out_repository_rule_file_path_restriction &
			Out_repository_rule_ruleset_info)
	| (Out_repository_rule_max_file_path_length &
			Out_repository_rule_ruleset_info)
	| (Out_repository_rule_file_extension_restriction &
			Out_repository_rule_ruleset_info)
	| (Out_repository_rule_max_file_size & Out_repository_rule_ruleset_info);
type Out_repository_rule_enforcement =
	| 'disabled'
	| 'active'
	| 'evaluate'
	| (string & {});
type Out_repository_rule_file_extension_restriction = {
	type?: 'file_extension_restriction' | (string & {}) | null;
	parameters?:
		| ({
				restricted_file_extensions?: Array<string | null> | null;
		  } & Record<string, unknown>)
		| null;
} & Record<string, unknown>;
type Out_repository_rule_file_path_restriction = {
	type?: 'file_path_restriction' | (string & {}) | null;
	parameters?:
		| ({
				ignored_file_paths?: Array<string | null> | null;
				restricted_file_paths?: Array<string | null> | null;
		  } & Record<string, unknown>)
		| null;
} & Record<string, unknown>;
type Out_repository_rule_license_compliance_scanning = {
	type?: 'license_compliance_scanning' | (string & {}) | null;
} & Record<string, unknown>;
type Out_repository_rule_max_file_path_length = {
	type?: 'max_file_path_length' | (string & {}) | null;
	parameters?:
		| ({
				max_file_path_length?: number | null;
		  } & Record<string, unknown>)
		| null;
} & Record<string, unknown>;
type Out_repository_rule_max_file_size = {
	type?: 'max_file_size' | (string & {}) | null;
	parameters?:
		| ({
				ignored_file_paths?: Array<string | null> | null;
				max_file_size?: number | null;
		  } & Record<string, unknown>)
		| null;
} & Record<string, unknown>;
type Out_repository_rule_merge_queue = {
	type?: 'merge_queue' | (string & {}) | null;
	parameters?:
		| ({
				check_response_timeout_minutes?: number | null;
				grouping_strategy?: 'ALLGREEN' | 'HEADGREEN' | (string & {}) | null;
				max_entries_to_build?: number | null;
				max_entries_to_merge?: number | null;
				merge_method?: 'MERGE' | 'SQUASH' | 'REBASE' | (string & {}) | null;
				min_entries_to_merge?: number | null;
				min_entries_to_merge_wait_minutes?: number | null;
		  } & Record<string, unknown>)
		| null;
} & Record<string, unknown>;
type Out_repository_rule_non_fast_forward = {
	type?: 'non_fast_forward' | (string & {}) | null;
} & Record<string, unknown>;
type Out_repository_rule_params_actor = {
	id?: number | null;
	type?:
		| 'User'
		| 'Team'
		| 'IntegrationInstallation'
		| 'RepositoryRole'
		| (string & {})
		| null;
} & Record<string, unknown>;
type Out_repository_rule_params_code_scanning_tool = {
	alerts_threshold?:
		| 'none'
		| 'errors'
		| 'errors_and_warnings'
		| 'all'
		| (string & {})
		| null;
	security_alerts_threshold?:
		| 'none'
		| 'critical'
		| 'high_or_higher'
		| 'medium_or_higher'
		| 'all'
		| (string & {})
		| null;
	tool?: string | null;
} & Record<string, unknown>;
type Out_repository_rule_params_dismissal_restriction = {
	allowed_actors?: Array<Out_repository_rule_params_actor | null> | null;
	enabled?: boolean | null;
} & Record<string, unknown>;
type Out_repository_rule_params_required_reviewer_configuration = {
	file_patterns?: Array<string | null> | null;
	minimum_approvals?: number | null;
	reviewer?: Out_repository_rule_params_reviewer | null;
} & Record<string, unknown>;
type Out_repository_rule_params_reviewer = {
	id?: number | null;
	type?: 'Team' | (string & {}) | null;
} & Record<string, unknown>;
type Out_repository_rule_params_status_check_configuration = {
	context?: string | null;
	integration_id?: number | null;
} & Record<string, unknown>;
type Out_repository_rule_params_workflow_file_reference = {
	path?: string | null;
	ref?: string | null;
	repository_id?: number | null;
	sha?: string | null;
} & Record<string, unknown>;
type Out_repository_rule_pull_request = {
	type?: 'pull_request' | (string & {}) | null;
	parameters?:
		| ({
				allowed_merge_methods?: Array<
					'merge' | 'squash' | 'rebase' | (string & {}) | null
				> | null;
				dismiss_stale_reviews_on_push?: boolean | null;
				dismissal_restriction?: Out_repository_rule_params_dismissal_restriction | null;
				require_code_owner_review?: boolean | null;
				require_extra_approval_for_unattributed_changes?: boolean | null;
				require_last_push_approval?: boolean | null;
				required_approving_review_count?: number | null;
				required_review_thread_resolution?: boolean | null;
				required_reviewers?: Array<Out_repository_rule_params_required_reviewer_configuration | null> | null;
		  } & Record<string, unknown>)
		| null;
} & Record<string, unknown>;
type Out_repository_rule_required_deployments = {
	type?: 'required_deployments' | (string & {}) | null;
	parameters?:
		| ({
				required_deployment_environments?: Array<string | null> | null;
		  } & Record<string, unknown>)
		| null;
} & Record<string, unknown>;
type Out_repository_rule_required_linear_history = {
	type?: 'required_linear_history' | (string & {}) | null;
} & Record<string, unknown>;
type Out_repository_rule_required_signatures = {
	type?: 'required_signatures' | (string & {}) | null;
} & Record<string, unknown>;
type Out_repository_rule_required_status_checks = {
	type?: 'required_status_checks' | (string & {}) | null;
	parameters?:
		| ({
				do_not_enforce_on_create?: boolean | null;
				required_status_checks?: Array<Out_repository_rule_params_status_check_configuration | null> | null;
				strict_required_status_checks_policy?: boolean | null;
		  } & Record<string, unknown>)
		| null;
} & Record<string, unknown>;
type Out_repository_rule_ruleset_info = {
	ruleset_source_type?: 'Repository' | 'Organization' | (string & {}) | null;
	ruleset_source?: string | null;
	ruleset_id?: number | null;
} & Record<string, unknown>;
type Out_repository_rule_tag_name_pattern = {
	type?: 'tag_name_pattern' | (string & {}) | null;
	parameters?:
		| ({
				name?: string | null;
				negate?: boolean | null;
				operator?:
					| 'starts_with'
					| 'ends_with'
					| 'contains'
					| 'regex'
					| (string & {})
					| null;
				pattern?: string | null;
		  } & Record<string, unknown>)
		| null;
} & Record<string, unknown>;
type Out_repository_rule_update = {
	type?: 'update' | (string & {}) | null;
	parameters?:
		| ({
				update_allows_fetch_and_merge?: boolean | null;
		  } & Record<string, unknown>)
		| null;
} & Record<string, unknown>;
type Out_repository_rule_workflows = {
	type?: 'workflows' | (string & {}) | null;
	parameters?:
		| ({
				do_not_enforce_on_create?: boolean | null;
				workflows?: Array<Out_repository_rule_params_workflow_file_reference | null> | null;
		  } & Record<string, unknown>)
		| null;
} & Record<string, unknown>;
type Out_repository_ruleset = {
	id?: number | null;
	name?: string | null;
	target?: 'branch' | 'tag' | 'push' | 'repository' | (string & {}) | null;
	source_type?:
		| 'Repository'
		| 'Organization'
		| 'Enterprise'
		| (string & {})
		| null;
	source?: string | null;
	enforcement?: Out_repository_rule_enforcement | null;
	bypass_actors?: Array<Out_repository_ruleset_bypass_actor | null> | null;
	current_user_can_bypass?:
		| 'always'
		| 'pull_requests_only'
		| 'never'
		| 'exempt'
		| (string & {})
		| null;
	node_id?: string | null;
	_links?:
		| ({
				self?:
					| ({
							href?: string | null;
					  } & Record<string, unknown>)
					| null;
				html?:
					| ({
							href?: string | null;
					  } & Record<string, unknown>)
					| null;
		  } & Record<string, unknown>)
		| null;
	conditions?:
		| (Out_repository_ruleset_conditions | Out_org_ruleset_conditions)
		| null;
	rules?: Array<Out_repository_rule | null> | null;
	created_at?: string | null;
	updated_at?: string | null;
} & Record<string, unknown>;
type Out_repository_ruleset_bypass_actor = {
	actor_id?: number | null;
	actor_type?:
		| 'Integration'
		| 'OrganizationAdmin'
		| 'RepositoryRole'
		| 'Team'
		| 'DeployKey'
		| 'User'
		| (string & {})
		| null;
	bypass_mode?: 'always' | 'pull_request' | 'exempt' | (string & {}) | null;
} & Record<string, unknown>;
type Out_repository_ruleset_conditions = {
	ref_name?:
		| ({
				include?: Array<string | null> | null;
				exclude?: Array<string | null> | null;
		  } & Record<string, unknown>)
		| null;
} & Record<string, unknown>;
type Out_repository_ruleset_conditions_repository_id_target = {
	repository_id?:
		| ({
				repository_ids?: Array<number | null> | null;
		  } & Record<string, unknown>)
		| null;
} & Record<string, unknown>;
type Out_repository_ruleset_conditions_repository_name_target = {
	repository_name?:
		| ({
				include?: Array<string | null> | null;
				exclude?: Array<string | null> | null;
				protected?: boolean | null;
		  } & Record<string, unknown>)
		| null;
} & Record<string, unknown>;
type Out_repository_ruleset_conditions_repository_property_spec = {
	name?: string | null;
	property_values?: Array<string | null> | null;
	source?: 'custom' | 'system' | (string & {}) | null;
} & Record<string, unknown>;
type Out_repository_ruleset_conditions_repository_property_target = {
	repository_property?:
		| ({
				include?: Array<Out_repository_ruleset_conditions_repository_property_spec | null> | null;
				exclude?: Array<Out_repository_ruleset_conditions_repository_property_spec | null> | null;
		  } & Record<string, unknown>)
		| null;
} & Record<string, unknown>;
type Out_repository_subscription = {
	subscribed?: boolean | null;
	ignored?: boolean | null;
	reason?: string | null;
	created_at?: string | null;
	url?: string | null;
	repository_url?: string | null;
} & Record<string, unknown>;
type Out_review_comment = {
	is_copilot_code_review?: boolean | null;
	copilot_code_review_severity?: ('low' | 'medium' | 'high' | null) | null;
	copilot_code_review_sources?: Array<
		| ({
				kind?: 'SKILL' | 'MCP' | 'CUSTOM_INSTRUCTIONS' | (string & {}) | null;
				name?: string | null;
				path?: string | null;
		  } & Record<string, unknown>)
		| null
	> | null;
	url?: string | null;
	pull_request_review_id?: number | null;
	id?: number | null;
	node_id?: string | null;
	diff_hunk?: string | null;
	path?: string | null;
	position?: number | null;
	original_position?: number | null;
	commit_id?: string | null;
	original_commit_id?: string | null;
	in_reply_to_id?: number | null;
	user?: Out_nullable_simple_user | null;
	body?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
	html_url?: string | null;
	pull_request_url?: string | null;
	author_association?: Out_author_association | null;
	_links?:
		| ({
				self?: Out_link | null;
				html?: Out_link | null;
				pull_request?: Out_link | null;
		  } & Record<string, unknown>)
		| null;
	body_text?: string | null;
	body_html?: string | null;
	reactions?: Out_reaction_rollup | null;
	side?: 'LEFT' | 'RIGHT' | (string & {}) | null;
	start_side?: ('LEFT' | 'RIGHT' | (string & {})) | null;
	line?: number | null;
	original_line?: number | null;
	start_line?: number | null;
	original_start_line?: number | null;
	subject_type?: 'line' | 'file' | (string & {}) | null;
} & Record<string, unknown>;
type Out_review_dismissed_issue_event = {
	id?: number | null;
	node_id?: string | null;
	url?: string | null;
	actor?: Out_simple_user | null;
	event?: string | null;
	commit_id?: string | null;
	commit_url?: string | null;
	created_at?: string | null;
	performed_via_github_app?: Out_nullable_integration | null;
	dismissed_review?:
		| ({
				state?: string | null;
				review_id?: number | null;
				dismissal_message?: string | null;
				dismissal_commit_id?: string | null;
		  } & Record<string, unknown>)
		| null;
} & Record<string, unknown>;
type Out_review_request_removed_issue_event = {
	id?: number | null;
	node_id?: string | null;
	url?: string | null;
	actor?: Out_simple_user | null;
	event?: string | null;
	commit_id?: string | null;
	commit_url?: string | null;
	created_at?: string | null;
	performed_via_github_app?: Out_nullable_integration | null;
	review_requester?: Out_simple_user | null;
	requested_team?: Out_team | null;
	requested_reviewer?: Out_simple_user | null;
} & Record<string, unknown>;
type Out_review_requested_issue_event = {
	id?: number | null;
	node_id?: string | null;
	url?: string | null;
	actor?: Out_simple_user | null;
	event?: string | null;
	commit_id?: string | null;
	commit_url?: string | null;
	created_at?: string | null;
	performed_via_github_app?: Out_nullable_integration | null;
	review_requester?: Out_simple_user | null;
	requested_team?: Out_team | null;
	requested_reviewer?: Out_simple_user | null;
} & Record<string, unknown>;
type Out_root = {
	current_user_url?: string | null;
	current_user_authorizations_html_url?: string | null;
	authorizations_url?: string | null;
	code_search_url?: string | null;
	commit_search_url?: string | null;
	emails_url?: string | null;
	emojis_url?: string | null;
	events_url?: string | null;
	feeds_url?: string | null;
	followers_url?: string | null;
	following_url?: string | null;
	gists_url?: string | null;
	hub_url?: string | null;
	issue_search_url?: string | null;
	issues_url?: string | null;
	keys_url?: string | null;
	label_search_url?: string | null;
	notifications_url?: string | null;
	organization_url?: string | null;
	organization_repositories_url?: string | null;
	organization_teams_url?: string | null;
	public_gists_url?: string | null;
	rate_limit_url?: string | null;
	repository_url?: string | null;
	repository_search_url?: string | null;
	current_user_repositories_url?: string | null;
	starred_url?: string | null;
	starred_gists_url?: string | null;
	topic_search_url?: string | null;
	user_url?: string | null;
	user_organizations_url?: string | null;
	user_repositories_url?: string | null;
	user_search_url?: string | null;
} & Record<string, unknown>;
type Out_rule_suite = {
	id?: number | null;
	actor_id?: number | null;
	actor_name?: string | null;
	before_sha?: string | null;
	after_sha?: string | null;
	ref?: string | null;
	repository_id?: number | null;
	repository_name?: string | null;
	pushed_at?: string | null;
	result?: 'pass' | 'fail' | 'bypass' | (string & {}) | null;
	evaluation_result?: ('pass' | 'fail' | 'bypass' | (string & {})) | null;
	rule_evaluations?: Array<
		| ({
				rule_source?:
					| ({
							type?: string | null;
							id?: number | null;
							name?: string | null;
					  } & Record<string, unknown>)
					| null;
				enforcement?:
					| 'active'
					| 'evaluate'
					| 'deleted ruleset'
					| (string & {})
					| null;
				result?: 'pass' | 'fail' | (string & {}) | null;
				rule_type?: string | null;
				metadata?:
					| (
							| Out_rule_suite_pull_request
							| Out_rule_suite_required_status_checks
					  )
					| null;
				details?: string | null;
		  } & Record<string, unknown>)
		| null
	> | null;
} & Record<string, unknown>;
type Out_rule_suite_pull_request = {
	pull_request?:
		| ({
				id?: number | null;
				number?: number | null;
				user?:
					| ({
							id?: number | null;
							login?: string | null;
							type?: string | null;
					  } & Record<string, unknown>)
					| null;
				reviews?: Array<
					| ({
							id?: number | null;
							user?:
								| ({
										id?: number | null;
										login?: string | null;
										type?: string | null;
								  } & Record<string, unknown>)
								| null;
							state?: string | null;
					  } & Record<string, unknown>)
					| null
				> | null;
				proof_of_presence?:
					| ({
							state?: string | null;
							code?: string | null;
							base_sha?: string | null;
							head_sha?: string | null;
							required_level?: string | null;
							verified_level?: string | null;
							verified_at?: string | null;
							verifier?:
								| ({
										id?: number | null;
										login?: string | null;
										type?: string | null;
								  } & Record<string, unknown>)
								| null;
					  } & Record<string, unknown>)
					| null;
		  } & Record<string, unknown>)
		| null;
} & Record<string, unknown>;
type Out_rule_suite_required_status_checks = {
	checks?: Array<
		| ({
				id?: number | null;
				context?: string | null;
				state?: string | null;
				type?: string | null;
				app?:
					| ({
							id?: number | null;
							slug?: string | null;
							name?: string | null;
					  } & Record<string, unknown>)
					| null;
		  } & Record<string, unknown>)
		| null
	> | null;
} & Record<string, unknown>;
type Out_rule_suites = Array<
	| ({
			id?: number | null;
			actor_id?: number | null;
			actor_name?: string | null;
			before_sha?: string | null;
			after_sha?: string | null;
			ref?: string | null;
			repository_id?: number | null;
			repository_name?: string | null;
			pushed_at?: string | null;
			result?: 'pass' | 'fail' | 'bypass' | (string & {}) | null;
			evaluation_result?: 'pass' | 'fail' | 'bypass' | (string & {}) | null;
	  } & Record<string, unknown>)
	| null
>;
type Out_ruleset_version = {
	version_id?: number | null;
	actor?:
		| ({
				id?: number | null;
				type?: string | null;
		  } & Record<string, unknown>)
		| null;
	updated_at?: string | null;
} & Record<string, unknown>;
type Out_ruleset_version_with_state = Out_ruleset_version &
	({
		state?: Record<string, unknown> | null;
	} & Record<string, unknown>);
type Out_runner = {
	id?: number | null;
	runner_group_id?: number | null;
	name?: string | null;
	os?: string | null;
	status?: string | null;
	busy?: boolean | null;
	labels?: Array<Out_runner_label | null> | null;
	ephemeral?: boolean | null;
	version?: string | null;
} & Record<string, unknown>;
type Out_runner_application = {
	os?: string | null;
	architecture?: string | null;
	download_url?: string | null;
	filename?: string | null;
	temp_download_token?: string | null;
	sha256_checksum?: string | null;
} & Record<string, unknown>;
type Out_runner_groups_org = {
	id?: number | null;
	name?: string | null;
	visibility?: string | null;
	default?: boolean | null;
	selected_repositories_url?: string | null;
	runners_url?: string | null;
	hosted_runners_url?: string | null;
	network_configuration_id?: string | null;
	inherited?: boolean | null;
	inherited_allows_public_repositories?: boolean | null;
	allows_public_repositories?: boolean | null;
	workflow_restrictions_read_only?: boolean | null;
	restricted_to_workflows?: boolean | null;
	selected_workflows?: Array<string | null> | null;
} & Record<string, unknown>;
type Out_runner_label = {
	id?: number | null;
	name?: string | null;
	type?: 'read-only' | 'custom' | (string & {}) | null;
} & Record<string, unknown>;
type Out_search_result_text_matches = Array<
	| ({
			object_url?: string | null;
			object_type?: string | null;
			property?: string | null;
			fragment?: string | null;
			matches?: Array<
				| ({
						text?: string | null;
						indices?: Array<number | null> | null;
				  } & Record<string, unknown>)
				| null
			> | null;
	  } & Record<string, unknown>)
	| null
>;
type Out_secret_scanning_alert = {
	number?: Out_alert_number | null;
	created_at?: Out_alert_created_at | null;
	updated_at?: Out_nullable_alert_updated_at | null;
	url?: Out_alert_url | null;
	html_url?: Out_alert_html_url | null;
	locations_url?: string | null;
	state?: Out_secret_scanning_alert_state | null;
	resolution?: Out_secret_scanning_alert_resolution | null;
	resolved_at?: string | null;
	resolved_by?: Out_nullable_simple_user | null;
	resolution_comment?: string | null;
	secret_type?: string | null;
	secret_type_display_name?: string | null;
	provider?: string | null;
	provider_slug?: string | null;
	secret?: string | null;
	push_protection_bypassed?: boolean | null;
	push_protection_bypassed_by?: Out_nullable_simple_user | null;
	push_protection_bypassed_at?: string | null;
	push_protection_bypass_request_reviewer?: Out_nullable_simple_user | null;
	push_protection_bypass_request_reviewer_comment?: string | null;
	push_protection_bypass_request_comment?: string | null;
	push_protection_bypass_request_html_url?: string | null;
	validity?: 'active' | 'inactive' | 'unknown' | (string & {}) | null;
	publicly_leaked?: boolean | null;
	multi_repo?: boolean | null;
	is_base64_encoded?: boolean | null;
	first_location_detected?: Out_nullable_secret_scanning_first_detected_location | null;
	has_more_locations?: boolean | null;
	assigned_to?: Out_nullable_simple_user | null;
	closure_request_comment?: string | null;
	closure_request_reviewer_comment?: string | null;
	closure_request_reviewer?: Out_nullable_simple_user | null;
} & Record<string, unknown>;
type Out_secret_scanning_alert_metadata = Array<
	| ({
			key?: string | null;
			value?: string | null;
	  } & Record<string, unknown>)
	| null
>;
type Out_secret_scanning_alert_resolution =
	| (
			| 'false_positive'
			| 'wont_fix'
			| 'revoked'
			| 'used_in_tests'
			| (string & {})
	  )
	| null;
type Out_secret_scanning_alert_state = 'open' | 'resolved' | (string & {});
type Out_secret_scanning_alert_with_metadata = {
	number?: Out_alert_number | null;
	created_at?: Out_alert_created_at | null;
	updated_at?: Out_nullable_alert_updated_at | null;
	url?: Out_alert_url | null;
	html_url?: Out_alert_html_url | null;
	locations_url?: string | null;
	state?: Out_secret_scanning_alert_state | null;
	resolution?: Out_secret_scanning_alert_resolution | null;
	resolved_at?: string | null;
	resolved_by?: Out_nullable_simple_user | null;
	resolution_comment?: string | null;
	secret_type?: string | null;
	secret_type_display_name?: string | null;
	provider?: string | null;
	provider_slug?: string | null;
	secret?: string | null;
	push_protection_bypassed?: boolean | null;
	push_protection_bypassed_by?: Out_nullable_simple_user | null;
	push_protection_bypassed_at?: string | null;
	push_protection_bypass_request_reviewer?: Out_nullable_simple_user | null;
	push_protection_bypass_request_reviewer_comment?: string | null;
	push_protection_bypass_request_comment?: string | null;
	push_protection_bypass_request_html_url?: string | null;
	validity?: 'active' | 'inactive' | 'unknown' | (string & {}) | null;
	publicly_leaked?: boolean | null;
	multi_repo?: boolean | null;
	is_base64_encoded?: boolean | null;
	first_location_detected?: Out_nullable_secret_scanning_first_detected_location | null;
	has_more_locations?: boolean | null;
	assigned_to?: Out_nullable_simple_user | null;
	closure_request_comment?: string | null;
	closure_request_reviewer_comment?: string | null;
	closure_request_reviewer?: Out_nullable_simple_user | null;
	metadata?: Out_secret_scanning_alert_metadata | null;
} & Record<string, unknown>;
type Out_secret_scanning_custom_pattern = {
	id?: number | null;
	name?: string | null;
	pattern?: string | null;
	slug?: string | null;
	state?: 'published' | 'unpublished' | (string & {}) | null;
	push_protection_enabled?: boolean | null;
	start_delimiter?: string | null;
	end_delimiter?: string | null;
	must_match?: Array<string | null> | null;
	must_not_match?: Array<string | null> | null;
	custom_pattern_version?: Out_secret_scanning_row_version | null;
	created_at?: string | null;
	updated_at?: string | null;
} & Record<string, unknown>;
type Out_secret_scanning_custom_pattern_with_dry_run = {
	id?: number | null;
	name?: string | null;
	pattern?: string | null;
	slug?: string | null;
	state?: 'published' | 'unpublished' | (string & {}) | null;
	push_protection_enabled?: boolean | null;
	start_delimiter?: string | null;
	end_delimiter?: string | null;
	must_match?: Array<string | null> | null;
	must_not_match?: Array<string | null> | null;
	custom_pattern_version?: Out_secret_scanning_row_version | null;
	created_at?: string | null;
	updated_at?: string | null;
} & Record<string, unknown>;
type Out_secret_scanning_location = {
	type?:
		| 'commit'
		| 'wiki_commit'
		| 'issue_title'
		| 'issue_body'
		| 'issue_comment'
		| 'discussion_title'
		| 'discussion_body'
		| 'discussion_comment'
		| 'pull_request_title'
		| 'pull_request_body'
		| 'pull_request_comment'
		| 'pull_request_review'
		| 'pull_request_review_comment'
		| 'actions_log'
		| (string & {})
		| null;
	details?:
		| Out_secret_scanning_location_commit
		| Out_secret_scanning_location_wiki_commit
		| Out_secret_scanning_location_issue_title
		| Out_secret_scanning_location_issue_body
		| Out_secret_scanning_location_issue_comment
		| Out_secret_scanning_location_discussion_title
		| Out_secret_scanning_location_discussion_body
		| Out_secret_scanning_location_discussion_comment
		| Out_secret_scanning_location_pull_request_title
		| Out_secret_scanning_location_pull_request_body
		| Out_secret_scanning_location_pull_request_comment
		| Out_secret_scanning_location_pull_request_review
		| Out_secret_scanning_location_pull_request_review_comment
		| Out_secret_scanning_location_actions_log
		| null;
} & Record<string, unknown>;
type Out_secret_scanning_location_actions_log = {
	path?: string | null;
	start_line?: number | null;
	end_line?: number | null;
	start_column?: number | null;
	end_column?: number | null;
} & Record<string, unknown>;
type Out_secret_scanning_location_commit = {
	path?: string | null;
	start_line?: number | null;
	end_line?: number | null;
	start_column?: number | null;
	end_column?: number | null;
	blob_sha?: string | null;
	blob_url?: string | null;
	commit_sha?: string | null;
	commit_url?: string | null;
	html_url?: string | null;
} & Record<string, unknown>;
type Out_secret_scanning_location_discussion_body = {
	discussion_body_url?: string | null;
} & Record<string, unknown>;
type Out_secret_scanning_location_discussion_comment = {
	discussion_comment_url?: string | null;
} & Record<string, unknown>;
type Out_secret_scanning_location_discussion_title = {
	discussion_title_url?: string | null;
} & Record<string, unknown>;
type Out_secret_scanning_location_issue_body = {
	issue_body_url?: string | null;
	html_url?: string | null;
} & Record<string, unknown>;
type Out_secret_scanning_location_issue_comment = {
	issue_comment_url?: string | null;
	html_url?: string | null;
} & Record<string, unknown>;
type Out_secret_scanning_location_issue_title = {
	issue_title_url?: string | null;
	html_url?: string | null;
} & Record<string, unknown>;
type Out_secret_scanning_location_pull_request_body = {
	pull_request_body_url?: string | null;
	html_url?: string | null;
} & Record<string, unknown>;
type Out_secret_scanning_location_pull_request_comment = {
	pull_request_comment_url?: string | null;
	html_url?: string | null;
} & Record<string, unknown>;
type Out_secret_scanning_location_pull_request_review = {
	pull_request_review_url?: string | null;
	html_url?: string | null;
} & Record<string, unknown>;
type Out_secret_scanning_location_pull_request_review_comment = {
	pull_request_review_comment_url?: string | null;
	html_url?: string | null;
} & Record<string, unknown>;
type Out_secret_scanning_location_pull_request_title = {
	pull_request_title_url?: string | null;
	html_url?: string | null;
} & Record<string, unknown>;
type Out_secret_scanning_location_wiki_commit = {
	path?: string | null;
	start_line?: number | null;
	end_line?: number | null;
	start_column?: number | null;
	end_column?: number | null;
	blob_sha?: string | null;
	page_url?: string | null;
	commit_sha?: string | null;
	commit_url?: string | null;
} & Record<string, unknown>;
type Out_secret_scanning_pattern_configuration = {
	pattern_config_version?: Out_secret_scanning_row_version | null;
	provider_pattern_overrides?: Array<Out_secret_scanning_pattern_override | null> | null;
	custom_pattern_overrides?: Array<Out_secret_scanning_pattern_override | null> | null;
} & Record<string, unknown>;
type Out_secret_scanning_pattern_override = {
	token_type?: string | null;
	custom_pattern_version?: string | null;
	slug?: string | null;
	display_name?: string | null;
	alert_total?: number | null;
	alert_total_percentage?: number | null;
	false_positives?: number | null;
	false_positive_rate?: number | null;
	bypass_rate?: number | null;
	default_setting?: 'disabled' | 'enabled' | (string & {}) | null;
	enterprise_setting?:
		| ('not-set' | 'disabled' | 'enabled' | (string & {}))
		| null;
	setting?: 'not-set' | 'disabled' | 'enabled' | (string & {}) | null;
} & Record<string, unknown>;
type Out_secret_scanning_push_protection_bypass = {
	reason?: Out_secret_scanning_push_protection_bypass_reason | null;
	expire_at?: string | null;
	token_type?: string | null;
} & Record<string, unknown>;
type Out_secret_scanning_push_protection_bypass_reason =
	| 'false_positive'
	| 'used_in_tests'
	| 'will_fix_later'
	| (string & {});
type Out_secret_scanning_row_version = string | null;
type Out_secret_scanning_scan = {
	type?: string | null;
	status?: string | null;
	completed_at?: string | null;
	started_at?: string | null;
} & Record<string, unknown>;
type Out_secret_scanning_scan_history = {
	incremental_scans?: Array<Out_secret_scanning_scan | null> | null;
	pattern_update_scans?: Array<Out_secret_scanning_scan | null> | null;
	backfill_scans?: Array<Out_secret_scanning_scan | null> | null;
	custom_pattern_backfill_scans?: Array<
		| (Out_secret_scanning_scan &
				({
					pattern_name?: string | null;
					pattern_scope?: string | null;
				} & Record<string, unknown>))
		| null
	> | null;
	generic_secrets_backfill_scans?: Array<Out_secret_scanning_scan | null> | null;
} & Record<string, unknown>;
type Out_security_advisory_credit_types =
	| 'analyst'
	| 'finder'
	| 'reporter'
	| 'coordinator'
	| 'remediation_developer'
	| 'remediation_reviewer'
	| 'remediation_verifier'
	| 'tool'
	| 'sponsor'
	| 'other'
	| (string & {});
type Out_security_advisory_ecosystems =
	| 'rubygems'
	| 'npm'
	| 'pip'
	| 'maven'
	| 'nuget'
	| 'composer'
	| 'go'
	| 'rust'
	| 'erlang'
	| 'actions'
	| 'pub'
	| 'other'
	| 'swift'
	| (string & {});
type Out_security_advisory_epss =
	| ({
			percentage?: number | null;
			percentile?: number | null;
	  } & Record<string, unknown>)
	| null;
type Out_security_and_analysis =
	| ({
			advanced_security?:
				| ({
						status?: 'enabled' | 'disabled' | (string & {}) | null;
				  } & Record<string, unknown>)
				| null;
			code_security?:
				| ({
						status?: 'enabled' | 'disabled' | (string & {}) | null;
				  } & Record<string, unknown>)
				| null;
			dependabot_security_updates?:
				| ({
						status?: 'enabled' | 'disabled' | (string & {}) | null;
				  } & Record<string, unknown>)
				| null;
			secret_scanning?:
				| ({
						status?: 'enabled' | 'disabled' | (string & {}) | null;
				  } & Record<string, unknown>)
				| null;
			secret_scanning_push_protection?:
				| ({
						status?: 'enabled' | 'disabled' | (string & {}) | null;
				  } & Record<string, unknown>)
				| null;
			secret_scanning_non_provider_patterns?:
				| ({
						status?: 'enabled' | 'disabled' | (string & {}) | null;
				  } & Record<string, unknown>)
				| null;
			secret_scanning_ai_detection?:
				| ({
						status?: 'enabled' | 'disabled' | (string & {}) | null;
				  } & Record<string, unknown>)
				| null;
			secret_scanning_delegated_alert_dismissal?:
				| ({
						status?: 'enabled' | 'disabled' | (string & {}) | null;
				  } & Record<string, unknown>)
				| null;
			secret_scanning_delegated_bypass?:
				| ({
						status?: 'enabled' | 'disabled' | (string & {}) | null;
				  } & Record<string, unknown>)
				| null;
			secret_scanning_delegated_bypass_options?:
				| ({
						reviewers?: Array<
							| ({
									reviewer_id?: number | null;
									reviewer_type?: 'TEAM' | 'ROLE' | (string & {}) | null;
									mode?: 'ALWAYS' | 'EXEMPT' | (string & {}) | null;
							  } & Record<string, unknown>)
							| null
						> | null;
				  } & Record<string, unknown>)
				| null;
	  } & Record<string, unknown>)
	| null;
type Out_selected_actions = {
	github_owned_allowed?: boolean | null;
	verified_allowed?: boolean | null;
	patterns_allowed?: Array<string | null> | null;
} & Record<string, unknown>;
type Out_selected_actions_url = string;
type Out_self_hosted_runners_settings = {
	enabled_repositories?: 'all' | 'selected' | 'none' | (string & {}) | null;
	selected_repositories_url?: string | null;
} & Record<string, unknown>;
type Out_sha_pinning_required = boolean;
type Out_short_blob = {
	url?: string | null;
	sha?: string | null;
} & Record<string, unknown>;
type Out_simple_commit = {
	id?: string | null;
	tree_id?: string | null;
	message?: string | null;
	timestamp?: string | null;
	author?:
		| ({
				name?: string | null;
				email?: string | null;
		  } & Record<string, unknown>)
		| null;
	committer?:
		| ({
				name?: string | null;
				email?: string | null;
		  } & Record<string, unknown>)
		| null;
} & Record<string, unknown>;
type Out_simple_commit_status = {
	description?: string | null;
	id?: number | null;
	node_id?: string | null;
	state?: string | null;
	context?: string | null;
	target_url?: string | null;
	required?: boolean | null;
	avatar_url?: string | null;
	url?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
} & Record<string, unknown>;
type Out_simple_repository = {
	id?: number | null;
	node_id?: string | null;
	name?: string | null;
	full_name?: string | null;
	owner?: Out_simple_user | null;
	private?: boolean | null;
	html_url?: string | null;
	description?: string | null;
	fork?: boolean | null;
	url?: string | null;
	archive_url?: string | null;
	assignees_url?: string | null;
	blobs_url?: string | null;
	branches_url?: string | null;
	collaborators_url?: string | null;
	comments_url?: string | null;
	commits_url?: string | null;
	compare_url?: string | null;
	contents_url?: string | null;
	contributors_url?: string | null;
	deployments_url?: string | null;
	downloads_url?: string | null;
	events_url?: string | null;
	forks_url?: string | null;
	git_commits_url?: string | null;
	git_refs_url?: string | null;
	git_tags_url?: string | null;
	issue_comment_url?: string | null;
	issue_events_url?: string | null;
	issues_url?: string | null;
	keys_url?: string | null;
	labels_url?: string | null;
	languages_url?: string | null;
	merges_url?: string | null;
	milestones_url?: string | null;
	notifications_url?: string | null;
	pulls_url?: string | null;
	releases_url?: string | null;
	stargazers_url?: string | null;
	statuses_url?: string | null;
	subscribers_url?: string | null;
	subscription_url?: string | null;
	tags_url?: string | null;
	teams_url?: string | null;
	trees_url?: string | null;
	hooks_url?: string | null;
} & Record<string, unknown>;
type Out_simple_user = {
	name?: string | null;
	email?: string | null;
	login?: string | null;
	id?: number | null;
	node_id?: string | null;
	avatar_url?: string | null;
	gravatar_id?: string | null;
	url?: string | null;
	html_url?: string | null;
	followers_url?: string | null;
	following_url?: string | null;
	gists_url?: string | null;
	starred_url?: string | null;
	subscriptions_url?: string | null;
	organizations_url?: string | null;
	repos_url?: string | null;
	events_url?: string | null;
	received_events_url?: string | null;
	type?: string | null;
	site_admin?: boolean | null;
	starred_at?: string | null;
	user_view_type?: string | null;
} & Record<string, unknown>;
type Out_social_account = {
	provider?: string | null;
	url?: string | null;
} & Record<string, unknown>;
type Out_ssh_signing_key = {
	key?: string | null;
	id?: number | null;
	title?: string | null;
	created_at?: string | null;
} & Record<string, unknown>;
type Out_stargazer_history = {
	days?: Array<number | null> | null;
	total?: number | null;
	week?: number | null;
} & Record<string, unknown>;
type Out_starred_repository = {
	starred_at?: string | null;
	repo?: Out_repository | null;
} & Record<string, unknown>;
type Out_state_change_issue_event = {
	id?: number | null;
	node_id?: string | null;
	url?: string | null;
	actor?: Out_simple_user | null;
	event?: string | null;
	commit_id?: string | null;
	commit_url?: string | null;
	created_at?: string | null;
	performed_via_github_app?: Out_nullable_integration | null;
	state_reason?: string | null;
	intent?: Out_nullable_issue_event_intent | null;
} & Record<string, unknown>;
type Out_status = {
	url?: string | null;
	avatar_url?: string | null;
	id?: number | null;
	node_id?: string | null;
	state?: string | null;
	description?: string | null;
	target_url?: string | null;
	context?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
	creator?: Out_nullable_simple_user | null;
} & Record<string, unknown>;
type Out_status_check_policy = {
	url?: string | null;
	strict?: boolean | null;
	contexts?: Array<string | null> | null;
	checks?: Array<
		| ({
				context?: string | null;
				app_id?: number | null;
		  } & Record<string, unknown>)
		| null
	> | null;
	contexts_url?: string | null;
} & Record<string, unknown>;
type Out_sub_issue_added_issue_event = {
	id?: number | null;
	node_id?: string | null;
	url?: string | null;
	actor?: Out_simple_user | null;
	event?: string | null;
	commit_id?: string | null;
	commit_url?: string | null;
	created_at?: string | null;
	performed_via_github_app?: Out_nullable_integration | null;
	sub_issue?: Out_nullable_issue_reference | null;
} & Record<string, unknown>;
type Out_sub_issue_removed_issue_event = {
	id?: number | null;
	node_id?: string | null;
	url?: string | null;
	actor?: Out_simple_user | null;
	event?: string | null;
	commit_id?: string | null;
	commit_url?: string | null;
	created_at?: string | null;
	performed_via_github_app?: Out_nullable_integration | null;
	sub_issue?: Out_nullable_issue_reference | null;
} & Record<string, unknown>;
type Out_sub_issues_summary = {
	total?: number | null;
	completed?: number | null;
	percent_completed?: number | null;
} & Record<string, unknown>;
type Out_tag = {
	name?: string | null;
	commit?:
		| ({
				sha?: string | null;
				url?: string | null;
		  } & Record<string, unknown>)
		| null;
	zipball_url?: string | null;
	tarball_url?: string | null;
	node_id?: string | null;
} & Record<string, unknown>;
type Out_team = {
	id?: number | null;
	node_id?: string | null;
	name?: string | null;
	slug?: string | null;
	description?: string | null;
	privacy?: string | null;
	notification_setting?: string | null;
	permission?: string | null;
	permissions?:
		| ({
				pull?: boolean | null;
				triage?: boolean | null;
				push?: boolean | null;
				maintain?: boolean | null;
				admin?: boolean | null;
		  } & Record<string, unknown>)
		| null;
	url?: string | null;
	html_url?: string | null;
	members_url?: string | null;
	repositories_url?: string | null;
	type?: 'enterprise' | 'organization' | (string & {}) | null;
	access_source?:
		| 'direct'
		| 'organization'
		| 'enterprise'
		| (string & {})
		| null;
	organization_id?: number | null;
	enterprise_id?: number | null;
	parent?: Out_nullable_team_simple | null;
} & Record<string, unknown>;
type Out_team_full = {
	id?: number | null;
	node_id?: string | null;
	url?: string | null;
	html_url?: string | null;
	name?: string | null;
	slug?: string | null;
	description?: string | null;
	privacy?: 'closed' | 'secret' | (string & {}) | null;
	notification_setting?:
		| 'notifications_enabled'
		| 'notifications_disabled'
		| (string & {})
		| null;
	permission?: string | null;
	members_url?: string | null;
	repositories_url?: string | null;
	parent?: Out_nullable_team_simple | null;
	members_count?: number | null;
	repos_count?: number | null;
	created_at?: string | null;
	updated_at?: string | null;
	organization?: Out_team_organization | null;
	ldap_dn?: Out_ldap_dn | null;
	type?: 'enterprise' | 'organization' | (string & {}) | null;
	organization_id?: number | null;
	enterprise_id?: number | null;
} & Record<string, unknown>;
type Out_team_member = {
	name?: string | null;
	email?: string | null;
	login?: string | null;
	id?: number | null;
	node_id?: string | null;
	avatar_url?: string | null;
	gravatar_id?: string | null;
	url?: string | null;
	html_url?: string | null;
	followers_url?: string | null;
	following_url?: string | null;
	gists_url?: string | null;
	starred_url?: string | null;
	subscriptions_url?: string | null;
	organizations_url?: string | null;
	repos_url?: string | null;
	events_url?: string | null;
	received_events_url?: string | null;
	type?: string | null;
	site_admin?: boolean | null;
	starred_at?: string | null;
	user_view_type?: string | null;
	role?: 'member' | 'maintainer' | (string & {}) | null;
	inherited?: boolean | null;
} & Record<string, unknown>;
type Out_team_membership = {
	url?: string | null;
	role?: 'member' | 'maintainer' | (string & {}) | null;
	state?: 'active' | 'pending' | (string & {}) | null;
} & Record<string, unknown>;
type Out_team_organization = {
	login?: string | null;
	id?: number | null;
	node_id?: string | null;
	url?: string | null;
	repos_url?: string | null;
	events_url?: string | null;
	hooks_url?: string | null;
	issues_url?: string | null;
	members_url?: string | null;
	public_members_url?: string | null;
	avatar_url?: string | null;
	description?: string | null;
	name?: string | null;
	company?: string | null;
	blog?: string | null;
	location?: string | null;
	email?: string | null;
	twitter_username?: string | null;
	is_verified?: boolean | null;
	has_organization_projects?: boolean | null;
	has_repository_projects?: boolean | null;
	public_repos?: number | null;
	public_gists?: number | null;
	followers?: number | null;
	following?: number | null;
	html_url?: string | null;
	created_at?: string | null;
	type?: string | null;
	total_private_repos?: number | null;
	owned_private_repos?: number | null;
	private_gists?: number | null;
	disk_usage?: number | null;
	collaborators?: number | null;
	billing_email?: string | null;
	plan?:
		| ({
				name?: string | null;
				space?: number | null;
				private_repos?: number | null;
				filled_seats?: number | null;
				seats?: number | null;
		  } & Record<string, unknown>)
		| null;
	default_repository_permission?: string | null;
	members_can_create_repositories?: boolean | null;
	two_factor_requirement_enabled?: boolean | null;
	members_allowed_repository_creation_type?: string | null;
	members_can_create_public_repositories?: boolean | null;
	members_can_create_private_repositories?: boolean | null;
	members_can_create_internal_repositories?: boolean | null;
	members_can_create_pages?: boolean | null;
	members_can_create_public_pages?: boolean | null;
	members_can_create_private_pages?: boolean | null;
	members_can_fork_private_repositories?: boolean | null;
	web_commit_signoff_required?: boolean | null;
	updated_at?: string | null;
	archived_at?: string | null;
} & Record<string, unknown>;
type Out_team_repository = {
	id?: number | null;
	node_id?: string | null;
	name?: string | null;
	full_name?: string | null;
	license?: Out_nullable_license_simple | null;
	forks?: number | null;
	permissions?:
		| ({
				admin?: boolean | null;
				pull?: boolean | null;
				triage?: boolean | null;
				push?: boolean | null;
				maintain?: boolean | null;
		  } & Record<string, unknown>)
		| null;
	role_name?: string | null;
	owner?: Out_nullable_simple_user | null;
	private?: boolean | null;
	html_url?: string | null;
	description?: string | null;
	fork?: boolean | null;
	url?: string | null;
	archive_url?: string | null;
	assignees_url?: string | null;
	blobs_url?: string | null;
	branches_url?: string | null;
	collaborators_url?: string | null;
	comments_url?: string | null;
	commits_url?: string | null;
	compare_url?: string | null;
	contents_url?: string | null;
	contributors_url?: string | null;
	deployments_url?: string | null;
	downloads_url?: string | null;
	events_url?: string | null;
	forks_url?: string | null;
	git_commits_url?: string | null;
	git_refs_url?: string | null;
	git_tags_url?: string | null;
	git_url?: string | null;
	issue_comment_url?: string | null;
	issue_events_url?: string | null;
	issues_url?: string | null;
	keys_url?: string | null;
	labels_url?: string | null;
	languages_url?: string | null;
	merges_url?: string | null;
	milestones_url?: string | null;
	notifications_url?: string | null;
	pulls_url?: string | null;
	releases_url?: string | null;
	ssh_url?: string | null;
	stargazers_url?: string | null;
	statuses_url?: string | null;
	subscribers_url?: string | null;
	subscription_url?: string | null;
	tags_url?: string | null;
	teams_url?: string | null;
	trees_url?: string | null;
	clone_url?: string | null;
	mirror_url?: string | null;
	hooks_url?: string | null;
	svn_url?: string | null;
	homepage?: string | null;
	language?: string | null;
	forks_count?: number | null;
	stargazers_count?: number | null;
	watchers_count?: number | null;
	size?: number | null;
	default_branch?: string | null;
	open_issues_count?: number | null;
	is_template?: boolean | null;
	topics?: Array<string | null> | null;
	has_issues?: boolean | null;
	has_projects?: boolean | null;
	has_wiki?: boolean | null;
	has_pages?: boolean | null;
	has_downloads?: boolean | null;
	archived?: boolean | null;
	disabled?: boolean | null;
	visibility?: string | null;
	pushed_at?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
	allow_rebase_merge?: boolean | null;
	temp_clone_token?: string | null;
	allow_squash_merge?: boolean | null;
	allow_auto_merge?: boolean | null;
	delete_branch_on_merge?: boolean | null;
	allow_merge_commit?: boolean | null;
	allow_forking?: boolean | null;
	web_commit_signoff_required?: boolean | null;
	subscribers_count?: number | null;
	network_count?: number | null;
	open_issues?: number | null;
	watchers?: number | null;
	master_branch?: string | null;
} & Record<string, unknown>;
type Out_team_role_assignment = {
	assignment?: 'direct' | 'indirect' | 'mixed' | (string & {}) | null;
	id?: number | null;
	node_id?: string | null;
	name?: string | null;
	slug?: string | null;
	description?: string | null;
	privacy?: string | null;
	notification_setting?: string | null;
	permission?: string | null;
	permissions?:
		| ({
				pull?: boolean | null;
				triage?: boolean | null;
				push?: boolean | null;
				maintain?: boolean | null;
				admin?: boolean | null;
		  } & Record<string, unknown>)
		| null;
	url?: string | null;
	html_url?: string | null;
	members_url?: string | null;
	repositories_url?: string | null;
	parent?: Out_nullable_team_simple | null;
	type?: 'enterprise' | 'organization' | (string & {}) | null;
	organization_id?: number | null;
	enterprise_id?: number | null;
} & Record<string, unknown>;
type Out_team_simple = {
	id?: number | null;
	node_id?: string | null;
	url?: string | null;
	members_url?: string | null;
	name?: string | null;
	description?: string | null;
	permission?: string | null;
	privacy?: string | null;
	notification_setting?: string | null;
	html_url?: string | null;
	repositories_url?: string | null;
	slug?: string | null;
	ldap_dn?: string | null;
	type?: 'enterprise' | 'organization' | (string & {}) | null;
	organization_id?: number | null;
	enterprise_id?: number | null;
} & Record<string, unknown>;
type Out_thread = {
	id?: string | null;
	repository?: Out_minimal_repository | null;
	subject?:
		| ({
				title?: string | null;
				url?: string | null;
				latest_comment_url?: string | null;
				type?: string | null;
		  } & Record<string, unknown>)
		| null;
	reason?: string | null;
	unread?: boolean | null;
	updated_at?: string | null;
	last_read_at?: string | null;
	url?: string | null;
	subscription_url?: string | null;
} & Record<string, unknown>;
type Out_thread_subscription = {
	subscribed?: boolean | null;
	ignored?: boolean | null;
	reason?: string | null;
	created_at?: string | null;
	url?: string | null;
	thread_url?: string | null;
	repository_url?: string | null;
} & Record<string, unknown>;
type Out_timeline_assigned_issue_event = {
	id?: number | null;
	node_id?: string | null;
	url?: string | null;
	actor?: Out_simple_user | null;
	event?: string | null;
	commit_id?: string | null;
	commit_url?: string | null;
	created_at?: string | null;
	performed_via_github_app?: Out_nullable_integration | null;
	assignee?: Out_simple_user | null;
	intent?: Out_nullable_issue_event_intent | null;
} & Record<string, unknown>;
type Out_timeline_comment_event = {
	event?: string | null;
	actor?: Out_simple_user | null;
	id?: number | null;
	node_id?: string | null;
	url?: string | null;
	body?: string | null;
	body_text?: string | null;
	body_html?: string | null;
	html_url?: string | null;
	user?: Out_simple_user | null;
	created_at?: string | null;
	updated_at?: string | null;
	issue_url?: string | null;
	author_association?: Out_author_association | null;
	performed_via_github_app?: Out_nullable_integration | null;
	reactions?: Out_reaction_rollup | null;
	pin?: Out_nullable_pinned_issue_comment | null;
	minimized?: Out_nullable_issue_comment_minimized | null;
} & Record<string, unknown>;
type Out_timeline_commit_commented_event = {
	event?: string | null;
	node_id?: string | null;
	commit_id?: string | null;
	comments?: Array<Out_commit_comment | null> | null;
} & Record<string, unknown>;
type Out_timeline_committed_event = {
	event?: string | null;
	sha?: string | null;
	node_id?: string | null;
	url?: string | null;
	author?:
		| ({
				date?: string | null;
				email?: string | null;
				name?: string | null;
		  } & Record<string, unknown>)
		| null;
	committer?:
		| ({
				date?: string | null;
				email?: string | null;
				name?: string | null;
		  } & Record<string, unknown>)
		| null;
	message?: string | null;
	tree?:
		| ({
				sha?: string | null;
				url?: string | null;
		  } & Record<string, unknown>)
		| null;
	parents?: Array<
		| ({
				sha?: string | null;
				url?: string | null;
				html_url?: string | null;
		  } & Record<string, unknown>)
		| null
	> | null;
	verification?:
		| ({
				verified?: boolean | null;
				reason?: string | null;
				signature?: string | null;
				payload?: string | null;
				verified_at?: string | null;
		  } & Record<string, unknown>)
		| null;
	html_url?: string | null;
} & Record<string, unknown>;
type Out_timeline_connected_event = {
	id?: number | null;
	node_id?: string | null;
	url?: string | null;
	actor?: Out_simple_user | null;
	event?: string | null;
	commit_id?: string | null;
	commit_url?: string | null;
	created_at?: string | null;
	performed_via_github_app?: Out_nullable_integration | null;
} & Record<string, unknown>;
type Out_timeline_cross_referenced_event = {
	event?: string | null;
	actor?: Out_simple_user | null;
	created_at?: string | null;
	updated_at?: string | null;
	source?:
		| ({
				type?: string | null;
				issue?: Out_issue | null;
		  } & Record<string, unknown>)
		| null;
} & Record<string, unknown>;
type Out_timeline_disconnected_event = {
	id?: number | null;
	node_id?: string | null;
	url?: string | null;
	actor?: Out_simple_user | null;
	event?: string | null;
	commit_id?: string | null;
	commit_url?: string | null;
	created_at?: string | null;
	performed_via_github_app?: Out_nullable_integration | null;
} & Record<string, unknown>;
type Out_timeline_issue_events =
	| Out_labeled_issue_event
	| Out_unlabeled_issue_event
	| Out_milestoned_issue_event
	| Out_demilestoned_issue_event
	| Out_renamed_issue_event
	| Out_review_requested_issue_event
	| Out_review_request_removed_issue_event
	| Out_review_dismissed_issue_event
	| Out_locked_issue_event
	| Out_added_to_project_issue_event
	| Out_moved_column_in_project_issue_event
	| Out_removed_from_project_issue_event
	| Out_converted_note_to_issue_issue_event
	| Out_timeline_comment_event
	| Out_timeline_cross_referenced_event
	| Out_timeline_committed_event
	| Out_timeline_reviewed_event
	| Out_timeline_line_commented_event
	| Out_timeline_commit_commented_event
	| Out_timeline_assigned_issue_event
	| Out_timeline_unassigned_issue_event
	| Out_state_change_issue_event
	| Out_issue_type_added_issue_event
	| Out_issue_type_removed_issue_event
	| Out_issue_type_changed_issue_event
	| Out_sub_issue_added_issue_event
	| Out_sub_issue_removed_issue_event
	| Out_parent_issue_added_issue_event
	| Out_parent_issue_removed_issue_event
	| Out_blocked_by_added_issue_event
	| Out_blocked_by_removed_issue_event
	| Out_blocking_added_issue_event
	| Out_blocking_removed_issue_event
	| Out_timeline_connected_event
	| Out_timeline_disconnected_event;
type Out_timeline_line_commented_event = {
	event?: string | null;
	node_id?: string | null;
	comments?: Array<Out_pull_request_review_comment | null> | null;
} & Record<string, unknown>;
type Out_timeline_reviewed_event = {
	event?: string | null;
	id?: number | null;
	node_id?: string | null;
	user?: Out_simple_user | null;
	body?: string | null;
	state?: string | null;
	html_url?: string | null;
	pull_request_url?: string | null;
	_links?:
		| ({
				html?:
					| ({
							href?: string | null;
					  } & Record<string, unknown>)
					| null;
				pull_request?:
					| ({
							href?: string | null;
					  } & Record<string, unknown>)
					| null;
		  } & Record<string, unknown>)
		| null;
	submitted_at?: string | null;
	updated_at?: string | null;
	commit_id?: string | null;
	body_html?: string | null;
	body_text?: string | null;
	author_association?: Out_author_association | null;
} & Record<string, unknown>;
type Out_timeline_unassigned_issue_event = {
	id?: number | null;
	node_id?: string | null;
	url?: string | null;
	actor?: Out_simple_user | null;
	event?: string | null;
	commit_id?: string | null;
	commit_url?: string | null;
	created_at?: string | null;
	performed_via_github_app?: Out_nullable_integration | null;
	assignee?: Out_simple_user | null;
} & Record<string, unknown>;
type Out_topic = {
	names?: Array<string | null> | null;
} & Record<string, unknown>;
type Out_topic_search_result_item = {
	name?: string | null;
	display_name?: string | null;
	short_description?: string | null;
	description?: string | null;
	created_by?: string | null;
	released?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
	featured?: boolean | null;
	curated?: boolean | null;
	score?: number | null;
	repository_count?: number | null;
	logo_url?: string | null;
	text_matches?: Out_search_result_text_matches | null;
	related?: Array<
		| ({
				topic_relation?:
					| ({
							id?: number | null;
							name?: string | null;
							topic_id?: number | null;
							relation_type?: string | null;
					  } & Record<string, unknown>)
					| null;
		  } & Record<string, unknown>)
		| null
	> | null;
	aliases?: Array<
		| ({
				topic_relation?:
					| ({
							id?: number | null;
							name?: string | null;
							topic_id?: number | null;
							relation_type?: string | null;
					  } & Record<string, unknown>)
					| null;
		  } & Record<string, unknown>)
		| null
	> | null;
} & Record<string, unknown>;
type Out_traffic = {
	timestamp?: string | null;
	uniques?: number | null;
	count?: number | null;
} & Record<string, unknown>;
type Out_unassigned_issue_event = {
	id?: number | null;
	node_id?: string | null;
	url?: string | null;
	actor?: Out_simple_user | null;
	event?: string | null;
	commit_id?: string | null;
	commit_url?: string | null;
	created_at?: string | null;
	performed_via_github_app?: Out_nullable_integration | null;
	assignee?: Out_simple_user | null;
	assigner?: Out_simple_user | null;
} & Record<string, unknown>;
type Out_unlabeled_issue_event = {
	id?: number | null;
	node_id?: string | null;
	url?: string | null;
	actor?: Out_simple_user | null;
	event?: string | null;
	commit_id?: string | null;
	commit_url?: string | null;
	created_at?: string | null;
	performed_via_github_app?: Out_nullable_integration | null;
	label?:
		| ({
				name?: string | null;
				color?: string | null;
		  } & Record<string, unknown>)
		| null;
	intent?: Out_nullable_issue_event_intent | null;
} & Record<string, unknown>;
type Out_update_budget = {
	message?: string | null;
	budget?:
		| ({
				id?: string | null;
				budget_scope?:
					| 'enterprise'
					| 'organization'
					| 'repository'
					| 'cost_center'
					| 'multi_user_customer'
					| 'multi_user_cost_center'
					| 'user'
					| (string & {})
					| null;
				budget_entity_name?: string | null;
				user?: string | null;
				consumed_amount?: number | null;
				budget_amount?: number | null;
				prevent_further_usage?: boolean | null;
				budget_product_sku?: string | null;
				budget_type?:
					| ('ProductPricing' | (string & {}))
					| ('SkuPricing' | (string & {}))
					| null;
				budget_alerting?:
					| ({
							will_alert?: boolean | null;
							alert_recipients?: Array<string | null> | null;
					  } & Record<string, unknown>)
					| null;
				expires_at?: string | null;
		  } & Record<string, unknown>)
		| null;
} & Record<string, unknown>;
type Out_user_issue_field =
	| ({
			id?: number | null;
			node_id?: string | null;
			name?: string | null;
			description?: string | null;
			data_type?:
				| 'text'
				| 'date'
				| 'single_select'
				| 'multi_select'
				| 'number'
				| (string & {})
				| null;
			visibility?: 'restricted' | 'all' | (string & {}) | null;
			options?: Array<
				| ({
						id?: number | null;
						name?: string | null;
						description?: string | null;
						color?:
							| (
									| 'gray'
									| 'blue'
									| 'green'
									| 'yellow'
									| 'orange'
									| 'red'
									| 'pink'
									| 'purple'
									| (string & {})
							  )
							| null;
						priority?: number | null;
						created_at?: string | null;
						updated_at?: string | null;
				  } & Record<string, unknown>)
				| null
			> | null;
			created_at?: string | null;
			updated_at?: string | null;
	  } & Record<string, unknown>)
	| null;
type Out_user_marketplace_purchase = {
	billing_cycle?: string | null;
	next_billing_date?: string | null;
	unit_count?: number | null;
	on_free_trial?: boolean | null;
	free_trial_ends_on?: string | null;
	updated_at?: string | null;
	account?: Out_marketplace_account | null;
	plan?: Out_marketplace_listing_plan | null;
} & Record<string, unknown>;
type Out_user_role_assignment = {
	assignment?: 'direct' | 'indirect' | 'mixed' | (string & {}) | null;
	inherited_from?: Array<Out_team_simple | null> | null;
	name?: string | null;
	email?: string | null;
	login?: string | null;
	id?: number | null;
	node_id?: string | null;
	avatar_url?: string | null;
	gravatar_id?: string | null;
	url?: string | null;
	html_url?: string | null;
	followers_url?: string | null;
	following_url?: string | null;
	gists_url?: string | null;
	starred_url?: string | null;
	subscriptions_url?: string | null;
	organizations_url?: string | null;
	repos_url?: string | null;
	events_url?: string | null;
	received_events_url?: string | null;
	type?: string | null;
	site_admin?: boolean | null;
	starred_at?: string | null;
	user_view_type?: string | null;
} & Record<string, unknown>;
type Out_verification = {
	verified?: boolean | null;
	reason?: string | null;
	payload?: string | null;
	signature?: string | null;
	verified_at?: string | null;
} & Record<string, unknown>;
type Out_view_traffic = {
	count?: number | null;
	uniques?: number | null;
	views?: Array<Out_traffic | null> | null;
} & Record<string, unknown>;
type Out_vulnerability = {
	package?:
		| ({
				ecosystem?: Out_security_advisory_ecosystems | null;
				name?: string | null;
		  } & Record<string, unknown>)
		| null;
	vulnerable_version_range?: string | null;
	first_patched_version?: string | null;
	vulnerable_functions?: Array<string | null> | null;
} & Record<string, unknown>;
type Out_wait_timer = number;
type Out_webhook_config = {
	url?: Out_webhook_config_url | null;
	content_type?: Out_webhook_config_content_type | null;
	secret?: Out_webhook_config_secret | null;
	insecure_ssl?: Out_webhook_config_insecure_ssl | null;
} & Record<string, unknown>;
type Out_webhook_config_content_type = string;
type Out_webhook_config_insecure_ssl = string | number;
type Out_webhook_config_secret = string;
type Out_webhook_config_url = string;
type Out_workflow_dispatch_response = {
	workflow_run_id?: Out_workflow_run_id | null;
	run_url?: string | null;
	html_url?: string | null;
} & Record<string, unknown>;
type Out_workflow_run = {
	id?: number | null;
	name?: string | null;
	node_id?: string | null;
	check_suite_id?: number | null;
	check_suite_node_id?: string | null;
	head_branch?: string | null;
	head_sha?: string | null;
	path?: string | null;
	run_number?: number | null;
	run_attempt?: number | null;
	referenced_workflows?: Array<Out_referenced_workflow | null> | null;
	event?: string | null;
	status?: string | null;
	conclusion?: string | null;
	workflow_id?: number | null;
	url?: string | null;
	html_url?: string | null;
	pull_requests?: Array<Out_pull_request_minimal | null> | null;
	created_at?: string | null;
	updated_at?: string | null;
	actor?: Out_simple_user | null;
	triggering_actor?: Out_simple_user | null;
	run_started_at?: string | null;
	jobs_url?: string | null;
	logs_url?: string | null;
	check_suite_url?: string | null;
	artifacts_url?: string | null;
	cancel_url?: string | null;
	rerun_url?: string | null;
	previous_attempt_url?: string | null;
	workflow_url?: string | null;
	head_commit?: Out_nullable_simple_commit | null;
	repository?: Out_minimal_repository | null;
	head_repository?: Out_minimal_repository | null;
	head_repository_id?: number | null;
	display_title?: string | null;
} & Record<string, unknown>;
type Out_workflow_run_id = number;
type Out_workflow_run_usage = {
	billable?:
		| ({
				UBUNTU?:
					| ({
							total_ms?: number | null;
							jobs?: number | null;
							job_runs?: Array<
								| ({
										job_id?: number | null;
										duration_ms?: number | null;
								  } & Record<string, unknown>)
								| null
							> | null;
					  } & Record<string, unknown>)
					| null;
				MACOS?:
					| ({
							total_ms?: number | null;
							jobs?: number | null;
							job_runs?: Array<
								| ({
										job_id?: number | null;
										duration_ms?: number | null;
								  } & Record<string, unknown>)
								| null
							> | null;
					  } & Record<string, unknown>)
					| null;
				WINDOWS?:
					| ({
							total_ms?: number | null;
							jobs?: number | null;
							job_runs?: Array<
								| ({
										job_id?: number | null;
										duration_ms?: number | null;
								  } & Record<string, unknown>)
								| null
							> | null;
					  } & Record<string, unknown>)
					| null;
		  } & Record<string, unknown>)
		| null;
	run_duration_ms?: number | null;
} & Record<string, unknown>;
type Out_workflow_usage = {
	billable?:
		| ({
				UBUNTU?:
					| ({
							total_ms?: number | null;
					  } & Record<string, unknown>)
					| null;
				MACOS?:
					| ({
							total_ms?: number | null;
					  } & Record<string, unknown>)
					| null;
				WINDOWS?:
					| ({
							total_ms?: number | null;
					  } & Record<string, unknown>)
					| null;
		  } & Record<string, unknown>)
		| null;
} & Record<string, unknown>;
export type GithubOperationInputs = {
	'actions.addCustomLabelsToSelfHostedRunnerForOrg': {
		org: string;
		runner_id: number | string;
		labels: Array<string>;
	};
	'actions.addCustomLabelsToSelfHostedRunnerForRepo': {
		owner: string;
		repo: string;
		runner_id: number | string;
		labels: Array<string>;
	};
	'actions.addRepoAccessToSelfHostedRunnerGroupInOrg': {
		org: string;
		runner_group_id: number | string;
		repository_id: number | string;
	};
	'actions.addSelectedRepoToOrgSecret': {
		org: string;
		secret_name: string;
		repository_id: number | string;
	};
	'actions.addSelectedRepoToOrgVariable': {
		org: string;
		name: string;
		repository_id: number | string;
	};
	'actions.addSelfHostedRunnerToGroupForOrg': {
		org: string;
		runner_group_id: number | string;
		runner_id: number | string;
	};
	'actions.approveWorkflowRun': {
		owner: string;
		repo: string;
		run_id: number | string;
	};
	'actions.cancelWorkflowRun': {
		owner: string;
		repo: string;
		run_id: number | string;
	};
	'actions.createEnvironmentVariable': {
		owner: string;
		repo: string;
		environment_name: string;
		name: string;
		value: string;
	};
	'actions.createHostedRunnerForOrg': {
		org: string;
		name: string;
		image: {
			id?: string;
			source?: 'github' | 'partner' | 'custom';
			version?: string | null;
		};
		size: string;
		runner_group_id: number;
		maximum_runners?: number;
		enable_static_ip?: boolean;
		image_gen?: boolean;
	};
	'actions.createOrUpdateEnvironmentSecret': {
		owner: string;
		repo: string;
		environment_name: string;
		secret_name: string;
		encrypted_value: string;
		key_id: string;
	};
	'actions.createOrUpdateOrgSecret': {
		org: string;
		secret_name: string;
		encrypted_value: string;
		key_id: string;
		visibility: 'all' | 'private' | 'selected';
		selected_repository_ids?: Array<number>;
	};
	'actions.createOrUpdateRepoSecret': {
		owner: string;
		repo: string;
		secret_name: string;
		encrypted_value: string;
		key_id: string;
	};
	'actions.createOrgActionsPolicy': {
		org: string;
		name: string;
		enforcement: In_repository_rule_enforcement;
		conditions?: In_actions_policy_org_conditions;
		rules?: Array<In_actions_rule>;
	};
	'actions.createOrgVariable': {
		org: string;
		name: string;
		value: string;
		visibility: 'all' | 'private' | 'selected';
		selected_repository_ids?: Array<number>;
	};
	'actions.createRegistrationTokenForOrg': {
		org: string;
	};
	'actions.createRegistrationTokenForRepo': {
		owner: string;
		repo: string;
	};
	'actions.createRemoveTokenForOrg': {
		org: string;
	};
	'actions.createRemoveTokenForRepo': {
		owner: string;
		repo: string;
	};
	'actions.createRepoActionsPolicy': {
		owner: string;
		repo: string;
		name: string;
		enforcement: In_repository_rule_enforcement;
		conditions?: In_actions_policy_repo_conditions;
		rules?: Array<In_actions_rule>;
	};
	'actions.createRepoVariable': {
		owner: string;
		repo: string;
		name: string;
		value: string;
	};
	'actions.createSelfHostedRunnerGroupForOrg': {
		org: string;
		name: string;
		visibility?: 'selected' | 'all' | 'private';
		selected_repository_ids?: Array<number>;
		runners?: Array<number>;
		allows_public_repositories?: boolean;
		restricted_to_workflows?: boolean;
		selected_workflows?: Array<string>;
		network_configuration_id?: string;
	};
	'actions.createWorkflowDispatch': {
		owner: string;
		repo: string;
		workflow_id: number | string;
		ref: string;
		inputs?: Record<string, unknown>;
		return_run_details?: boolean;
	};
	'actions.deleteActionsCacheById': {
		owner: string;
		repo: string;
		cache_id: number | string;
	};
	'actions.deleteActionsCacheByKey': {
		owner: string;
		repo: string;
		key: string;
		ref?: string;
	};
	'actions.deleteArtifact': {
		owner: string;
		repo: string;
		artifact_id: number | string;
	};
	'actions.deleteCustomImageFromOrg': {
		org: string;
		image_definition_id: number | string;
	};
	'actions.deleteCustomImageVersionFromOrg': {
		org: string;
		image_definition_id: number | string;
		version: string;
	};
	'actions.deleteEnvironmentSecret': {
		owner: string;
		repo: string;
		environment_name: string;
		secret_name: string;
	};
	'actions.deleteEnvironmentVariable': {
		owner: string;
		repo: string;
		name: string;
		environment_name: string;
	};
	'actions.deleteHostedRunnerForOrg': {
		org: string;
		hosted_runner_id: number | string;
	};
	'actions.deleteOrgActionsPolicy': {
		org: string;
		policy_id: number | string;
	};
	'actions.deleteOrgSecret': {
		org: string;
		secret_name: string;
	};
	'actions.deleteOrgVariable': {
		org: string;
		name: string;
	};
	'actions.deleteRepoActionsPolicy': {
		owner: string;
		repo: string;
		policy_id: number | string;
	};
	'actions.deleteRepoSecret': {
		owner: string;
		repo: string;
		secret_name: string;
	};
	'actions.deleteRepoVariable': {
		owner: string;
		repo: string;
		name: string;
	};
	'actions.deleteSelfHostedRunnerFromOrg': {
		org: string;
		runner_id: number | string;
	};
	'actions.deleteSelfHostedRunnerFromRepo': {
		owner: string;
		repo: string;
		runner_id: number | string;
	};
	'actions.deleteSelfHostedRunnerGroupFromOrg': {
		org: string;
		runner_group_id: number | string;
	};
	'actions.deleteWorkflowRun': {
		owner: string;
		repo: string;
		run_id: number | string;
	};
	'actions.deleteWorkflowRunLogs': {
		owner: string;
		repo: string;
		run_id: number | string;
	};
	'actions.disableSelectedRepositoryGithubActionsOrganization': {
		org: string;
		repository_id: number | string;
	};
	'actions.disableSelectedRepositorySelfHostedRunnersOrganization': {
		org: string;
		repository_id: number | string;
	};
	'actions.disableWorkflow': {
		owner: string;
		repo: string;
		workflow_id: number | string;
	};
	'actions.downloadArtifact': {
		owner: string;
		repo: string;
		artifact_id: number | string;
		archive_format: string;
	};
	'actions.downloadJobLogsForWorkflowRun': {
		owner: string;
		repo: string;
		job_id: number | string;
	};
	'actions.downloadStepLogsForWorkflowRunJob': {
		owner: string;
		repo: string;
		job_id: number | string;
		step_number: number | string;
	};
	'actions.downloadWorkflowRunAttemptLogs': {
		owner: string;
		repo: string;
		run_id: number | string;
		attempt_number: number | string;
	};
	'actions.downloadWorkflowRunLogs': {
		owner: string;
		repo: string;
		run_id: number | string;
	};
	'actions.enableSelectedRepositoryGithubActionsOrganization': {
		org: string;
		repository_id: number | string;
	};
	'actions.enableSelectedRepositorySelfHostedRunnersOrganization': {
		org: string;
		repository_id: number | string;
	};
	'actions.enableWorkflow': {
		owner: string;
		repo: string;
		workflow_id: number | string;
	};
	'actions.forceCancelWorkflowRun': {
		owner: string;
		repo: string;
		run_id: number | string;
	};
	'actions.generateRunnerJitconfigForOrg': {
		org: string;
		name: string;
		runner_group_id: number;
		labels: Array<string>;
		work_folder?: string;
	};
	'actions.generateRunnerJitconfigForRepo': {
		owner: string;
		repo: string;
		name: string;
		runner_group_id: number;
		labels: Array<string>;
		work_folder?: string;
	};
	'actions.getActionsCacheList': {
		owner: string;
		repo: string;
		per_page?: number;
		page?: number;
		ref?: string;
		key?: string;
		sort?: 'created_at' | 'last_accessed_at' | 'size_in_bytes';
		direction?: 'asc' | 'desc';
	};
	'actions.getActionsCacheRetentionLimitForEnterprise': {
		enterprise: string;
	};
	'actions.getActionsCacheRetentionLimitForOrganization': {
		org: string;
	};
	'actions.getActionsCacheRetentionLimitForRepository': {
		owner: string;
		repo: string;
	};
	'actions.getActionsCacheStorageLimitForEnterprise': {
		enterprise: string;
	};
	'actions.getActionsCacheStorageLimitForOrganization': {
		org: string;
	};
	'actions.getActionsCacheStorageLimitForRepository': {
		owner: string;
		repo: string;
	};
	'actions.getActionsCacheUsage': {
		owner: string;
		repo: string;
	};
	'actions.getActionsCacheUsageByRepoForOrg': {
		org: string;
		per_page?: number;
		page?: number;
	};
	'actions.getActionsCacheUsageForOrg': {
		org: string;
	};
	'actions.getAllowedActionsOrganization': {
		org: string;
	};
	'actions.getAllowedActionsRepository': {
		owner: string;
		repo: string;
	};
	'actions.getArtifact': {
		owner: string;
		repo: string;
		artifact_id: number | string;
	};
	'actions.getArtifactAndLogRetentionSettingsOrganization': {
		org: string;
	};
	'actions.getArtifactAndLogRetentionSettingsRepository': {
		owner: string;
		repo: string;
	};
	'actions.getConcurrencyGroupForRepository': {
		owner: string;
		repo: string;
		concurrency_group_name: string;
		ahead_of_run?: number;
		ahead_of_job?: number;
	};
	'actions.getCustomImageForOrg': {
		org: string;
		image_definition_id: number | string;
	};
	'actions.getCustomImageVersionForOrg': {
		org: string;
		image_definition_id: number | string;
		version: string;
	};
	'actions.getCustomOidcSubClaimForRepo': {
		owner: string;
		repo: string;
	};
	'actions.getEnvironmentPublicKey': {
		owner: string;
		repo: string;
		environment_name: string;
	};
	'actions.getEnvironmentSecret': {
		owner: string;
		repo: string;
		environment_name: string;
		secret_name: string;
	};
	'actions.getEnvironmentVariable': {
		owner: string;
		repo: string;
		environment_name: string;
		name: string;
	};
	'actions.getForkPrContributorApprovalPermissionsOrganization': {
		org: string;
	};
	'actions.getForkPrContributorApprovalPermissionsRepository': {
		owner: string;
		repo: string;
	};
	'actions.getGithubActionsDefaultWorkflowPermissionsOrganization': {
		org: string;
	};
	'actions.getGithubActionsDefaultWorkflowPermissionsRepository': {
		owner: string;
		repo: string;
	};
	'actions.getGithubActionsPermissionsOrganization': {
		org: string;
	};
	'actions.getGithubActionsPermissionsRepository': {
		owner: string;
		repo: string;
	};
	'actions.getHostedRunnerForOrg': {
		org: string;
		hosted_runner_id: number | string;
	};
	'actions.getHostedRunnersGithubOwnedImagesForOrg': {
		org: string;
	};
	'actions.getHostedRunnersLimitsForOrg': {
		org: string;
	};
	'actions.getHostedRunnersMachineSpecsForOrg': {
		org: string;
	};
	'actions.getHostedRunnersPartnerImagesForOrg': {
		org: string;
	};
	'actions.getHostedRunnersPlatformsForOrg': {
		org: string;
	};
	'actions.getJobForWorkflowRun': {
		owner: string;
		repo: string;
		job_id: number | string;
	};
	'actions.getOrgActionsPolicies': {
		org: string;
		per_page?: number;
		page?: number;
		has_parents?: boolean;
	};
	'actions.getOrgActionsPolicy': {
		org: string;
		policy_id: number | string;
	};
	'actions.getOrgPublicKey': {
		org: string;
	};
	'actions.getOrgSecret': {
		org: string;
		secret_name: string;
	};
	'actions.getOrgVariable': {
		org: string;
		name: string;
	};
	'actions.getPendingDeploymentsForRun': {
		owner: string;
		repo: string;
		run_id: number | string;
	};
	'actions.getPrivateRepoForkPrWorkflowsSettingsOrganization': {
		org: string;
	};
	'actions.getPrivateRepoForkPrWorkflowsSettingsRepository': {
		owner: string;
		repo: string;
	};
	'actions.getRepoActionsPolicies': {
		owner: string;
		repo: string;
		per_page?: number;
		page?: number;
		has_parents?: boolean;
	};
	'actions.getRepoActionsPolicy': {
		owner: string;
		repo: string;
		policy_id: number | string;
	};
	'actions.getRepoPublicKey': {
		owner: string;
		repo: string;
	};
	'actions.getRepoSecret': {
		owner: string;
		repo: string;
		secret_name: string;
	};
	'actions.getRepoVariable': {
		owner: string;
		repo: string;
		name: string;
	};
	'actions.getReviewsForRun': {
		owner: string;
		repo: string;
		run_id: number | string;
	};
	'actions.getRunnerVersionDeprecationForOrg': {
		org: string;
		version: string;
	};
	'actions.getRunnerVersionDeprecationForRepo': {
		owner: string;
		repo: string;
		version: string;
	};
	'actions.getSelfHostedRunnerForOrg': {
		org: string;
		runner_id: number | string;
	};
	'actions.getSelfHostedRunnerForRepo': {
		owner: string;
		repo: string;
		runner_id: number | string;
	};
	'actions.getSelfHostedRunnerGroupForOrg': {
		org: string;
		runner_group_id: number | string;
	};
	'actions.getSelfHostedRunnersPermissionsOrganization': {
		org: string;
	};
	'actions.getWorkflowAccessToRepository': {
		owner: string;
		repo: string;
	};
	'actions.getWorkflowRun': {
		owner: string;
		repo: string;
		run_id: number | string;
		exclude_pull_requests?: boolean;
	};
	'actions.getWorkflowRunAttempt': {
		owner: string;
		repo: string;
		run_id: number | string;
		attempt_number: number | string;
		exclude_pull_requests?: boolean;
	};
	'actions.getWorkflowRunUsage': {
		owner: string;
		repo: string;
		run_id: number | string;
	};
	'actions.getWorkflowUsage': {
		owner: string;
		repo: string;
		workflow_id: number | string;
	};
	'actions.listArtifactsForRepo': {
		owner: string;
		repo: string;
		per_page?: number;
		page?: number;
		name?: string;
	};
	'actions.listConcurrencyGroupsForRepository': {
		owner: string;
		repo: string;
		per_page?: number;
		after?: string;
	};
	'actions.listConcurrencyGroupsForWorkflowRun': {
		owner: string;
		repo: string;
		run_id: number | string;
		per_page?: number;
		before?: string;
		after?: string;
	};
	'actions.listCustomImageVersionsForOrg': {
		image_definition_id: number | string;
		org: string;
	};
	'actions.listCustomImagesForOrg': {
		org: string;
	};
	'actions.listEnvironmentSecrets': {
		owner: string;
		repo: string;
		environment_name: string;
		per_page?: number;
		page?: number;
	};
	'actions.listEnvironmentVariables': {
		owner: string;
		repo: string;
		environment_name: string;
		per_page?: number;
		page?: number;
	};
	'actions.listGithubHostedRunnersInGroupForOrg': {
		org: string;
		runner_group_id: number | string;
		per_page?: number;
		page?: number;
	};
	'actions.listHostedRunnersForOrg': {
		org: string;
		per_page?: number;
		page?: number;
	};
	'actions.listJobsForWorkflowRun': {
		owner: string;
		repo: string;
		run_id: number | string;
		filter?: 'latest' | 'all';
		per_page?: number;
		page?: number;
	};
	'actions.listJobsForWorkflowRunAttempt': {
		owner: string;
		repo: string;
		run_id: number | string;
		attempt_number: number | string;
		per_page?: number;
		page?: number;
	};
	'actions.listLabelsForSelfHostedRunnerForOrg': {
		org: string;
		runner_id: number | string;
	};
	'actions.listLabelsForSelfHostedRunnerForRepo': {
		owner: string;
		repo: string;
		runner_id: number | string;
	};
	'actions.listOrgSecrets': {
		org: string;
		per_page?: number;
		page?: number;
	};
	'actions.listOrgVariables': {
		org: string;
		per_page?: number;
		page?: number;
	};
	'actions.listRepoAccessToSelfHostedRunnerGroupInOrg': {
		org: string;
		runner_group_id: number | string;
		page?: number;
		per_page?: number;
	};
	'actions.listRepoOrganizationSecrets': {
		owner: string;
		repo: string;
		per_page?: number;
		page?: number;
	};
	'actions.listRepoOrganizationVariables': {
		owner: string;
		repo: string;
		per_page?: number;
		page?: number;
	};
	'actions.listRepoSecrets': {
		owner: string;
		repo: string;
		per_page?: number;
		page?: number;
	};
	'actions.listRepoVariables': {
		owner: string;
		repo: string;
		per_page?: number;
		page?: number;
	};
	'actions.listRunnerApplicationsForOrg': {
		org: string;
	};
	'actions.listRunnerApplicationsForRepo': {
		owner: string;
		repo: string;
	};
	'actions.listSelectedReposForOrgSecret': {
		org: string;
		secret_name: string;
		page?: number;
		per_page?: number;
	};
	'actions.listSelectedReposForOrgVariable': {
		org: string;
		name: string;
		page?: number;
		per_page?: number;
	};
	'actions.listSelectedRepositoriesEnabledGithubActionsOrganization': {
		org: string;
		per_page?: number;
		page?: number;
	};
	'actions.listSelectedRepositoriesSelfHostedRunnersOrganization': {
		org: string;
		per_page?: number;
		page?: number;
	};
	'actions.listSelfHostedRunnerGroupsForOrg': {
		org: string;
		per_page?: number;
		page?: number;
		visible_to_repository?: string;
	};
	'actions.listSelfHostedRunnersForOrg': {
		name?: string;
		org: string;
		per_page?: number;
		page?: number;
	};
	'actions.listSelfHostedRunnersForRepo': {
		name?: string;
		owner: string;
		repo: string;
		per_page?: number;
		page?: number;
	};
	'actions.listSelfHostedRunnersInGroupForOrg': {
		org: string;
		runner_group_id: number | string;
		per_page?: number;
		page?: number;
	};
	'actions.listWorkflowRunArtifacts': {
		owner: string;
		repo: string;
		run_id: number | string;
		per_page?: number;
		page?: number;
		name?: string;
		direction?: 'asc' | 'desc';
	};
	'actions.listWorkflowRuns': {
		owner: string;
		repo: string;
		workflow_id: number | string;
		actor?: string;
		branch?: string;
		event?: string;
		status?:
			| 'completed'
			| 'action_required'
			| 'cancelled'
			| 'failure'
			| 'neutral'
			| 'skipped'
			| 'stale'
			| 'success'
			| 'timed_out'
			| 'in_progress'
			| 'queued'
			| 'requested'
			| 'waiting'
			| 'pending';
		per_page?: number;
		page?: number;
		created?: string;
		exclude_pull_requests?: boolean;
		check_suite_id?: number;
		head_sha?: string;
	};
	'actions.reRunJobForWorkflowRun': {
		owner: string;
		repo: string;
		job_id: number | string;
		enable_debug_logging?: boolean;
		enable_debugger?: boolean;
	};
	'actions.reRunWorkflow': {
		owner: string;
		repo: string;
		run_id: number | string;
		enable_debug_logging?: boolean;
	};
	'actions.reRunWorkflowFailedJobs': {
		owner: string;
		repo: string;
		run_id: number | string;
		enable_debug_logging?: boolean;
	};
	'actions.removeAllCustomLabelsFromSelfHostedRunnerForOrg': {
		org: string;
		runner_id: number | string;
	};
	'actions.removeAllCustomLabelsFromSelfHostedRunnerForRepo': {
		owner: string;
		repo: string;
		runner_id: number | string;
	};
	'actions.removeCustomLabelFromSelfHostedRunnerForOrg': {
		org: string;
		runner_id: number | string;
		name: string;
	};
	'actions.removeCustomLabelFromSelfHostedRunnerForRepo': {
		owner: string;
		repo: string;
		runner_id: number | string;
		name: string;
	};
	'actions.removeRepoAccessToSelfHostedRunnerGroupInOrg': {
		org: string;
		runner_group_id: number | string;
		repository_id: number | string;
	};
	'actions.removeSelectedRepoFromOrgSecret': {
		org: string;
		secret_name: string;
		repository_id: number | string;
	};
	'actions.removeSelectedRepoFromOrgVariable': {
		org: string;
		name: string;
		repository_id: number | string;
	};
	'actions.removeSelfHostedRunnerFromGroupForOrg': {
		org: string;
		runner_group_id: number | string;
		runner_id: number | string;
	};
	'actions.reviewCustomGatesForRun': {
		owner: string;
		repo: string;
		run_id: number | string;
		environment_name: string;
		comment?: string | string;
		state?: 'approved' | 'rejected';
	};
	'actions.reviewPendingDeploymentsForRun': {
		owner: string;
		repo: string;
		run_id: number | string;
		environment_ids: Array<number>;
		state: 'approved' | 'rejected';
		comment: string;
	};
	'actions.setActionsCacheRetentionLimitForEnterprise': {
		enterprise: string;
		max_cache_retention_days?: number;
	};
	'actions.setActionsCacheRetentionLimitForOrganization': {
		org: string;
		max_cache_retention_days?: number;
	};
	'actions.setActionsCacheRetentionLimitForRepository': {
		owner: string;
		repo: string;
		max_cache_retention_days?: number;
	};
	'actions.setActionsCacheStorageLimitForEnterprise': {
		enterprise: string;
		max_cache_size_gb?: number;
	};
	'actions.setActionsCacheStorageLimitForOrganization': {
		org: string;
		max_cache_size_gb?: number;
	};
	'actions.setActionsCacheStorageLimitForRepository': {
		owner: string;
		repo: string;
		max_cache_size_gb?: number;
	};
	'actions.setAllowedActionsOrganization': {
		org: string;
		github_owned_allowed?: boolean;
		verified_allowed?: boolean;
		patterns_allowed?: Array<string>;
	};
	'actions.setAllowedActionsRepository': {
		owner: string;
		repo: string;
		github_owned_allowed?: boolean;
		verified_allowed?: boolean;
		patterns_allowed?: Array<string>;
	};
	'actions.setArtifactAndLogRetentionSettingsOrganization': {
		org: string;
		days: number;
	};
	'actions.setArtifactAndLogRetentionSettingsRepository': {
		owner: string;
		repo: string;
		days: number;
	};
	'actions.setCustomLabelsForSelfHostedRunnerForOrg': {
		org: string;
		runner_id: number | string;
		labels: Array<string>;
	};
	'actions.setCustomLabelsForSelfHostedRunnerForRepo': {
		owner: string;
		repo: string;
		runner_id: number | string;
		labels: Array<string>;
	};
	'actions.setCustomOidcSubClaimForRepo': {
		owner: string;
		repo: string;
		use_default: boolean;
		include_claim_keys?: Array<string>;
		use_immutable_subject?: boolean;
	};
	'actions.setForkPrContributorApprovalPermissionsOrganization': {
		org: string;
		approval_policy:
			| 'first_time_contributors_new_to_github'
			| 'first_time_contributors'
			| 'all_external_contributors';
	};
	'actions.setForkPrContributorApprovalPermissionsRepository': {
		owner: string;
		repo: string;
		approval_policy:
			| 'first_time_contributors_new_to_github'
			| 'first_time_contributors'
			| 'all_external_contributors';
	};
	'actions.setGithubActionsDefaultWorkflowPermissionsOrganization': {
		org: string;
		default_workflow_permissions?: In_actions_default_workflow_permissions;
		can_approve_pull_request_reviews?: In_actions_can_approve_pull_request_reviews;
	};
	'actions.setGithubActionsDefaultWorkflowPermissionsRepository': {
		owner: string;
		repo: string;
		default_workflow_permissions?: In_actions_default_workflow_permissions;
		can_approve_pull_request_reviews?: In_actions_can_approve_pull_request_reviews;
	};
	'actions.setGithubActionsPermissionsOrganization': {
		org: string;
		enabled_repositories: In_enabled_repositories;
		allowed_actions?: In_allowed_actions;
		sha_pinning_required?: In_sha_pinning_required;
	};
	'actions.setGithubActionsPermissionsRepository': {
		owner: string;
		repo: string;
		enabled: In_actions_enabled;
		allowed_actions?: In_allowed_actions;
		sha_pinning_required?: In_sha_pinning_required;
	};
	'actions.setPrivateRepoForkPrWorkflowsSettingsOrganization': {
		org: string;
		run_workflows_from_fork_pull_requests: boolean;
		send_write_tokens_to_workflows?: boolean;
		send_secrets_and_variables?: boolean;
		require_approval_for_fork_pr_workflows?: boolean;
	};
	'actions.setPrivateRepoForkPrWorkflowsSettingsRepository': {
		owner: string;
		repo: string;
		run_workflows_from_fork_pull_requests: boolean;
		send_write_tokens_to_workflows?: boolean;
		send_secrets_and_variables?: boolean;
		require_approval_for_fork_pr_workflows?: boolean;
	};
	'actions.setRepoAccessToSelfHostedRunnerGroupInOrg': {
		org: string;
		runner_group_id: number | string;
		selected_repository_ids: Array<number>;
	};
	'actions.setSelectedReposForOrgSecret': {
		org: string;
		secret_name: string;
		selected_repository_ids: Array<number>;
	};
	'actions.setSelectedReposForOrgVariable': {
		org: string;
		name: string;
		selected_repository_ids: Array<number>;
	};
	'actions.setSelectedRepositoriesEnabledGithubActionsOrganization': {
		org: string;
		selected_repository_ids: Array<number>;
	};
	'actions.setSelectedRepositoriesSelfHostedRunnersOrganization': {
		org: string;
		selected_repository_ids: Array<number>;
	};
	'actions.setSelfHostedRunnersInGroupForOrg': {
		org: string;
		runner_group_id: number | string;
		runners: Array<number>;
	};
	'actions.setSelfHostedRunnersPermissionsOrganization': {
		org: string;
		enabled_repositories: 'all' | 'selected' | 'none';
	};
	'actions.setWorkflowAccessToRepository': {
		owner: string;
		repo: string;
		access_level: 'none' | 'user' | 'organization';
	};
	'actions.updateEnvironmentVariable': {
		owner: string;
		repo: string;
		name: string;
		environment_name: string;
		new_name?: string;
		value?: string;
	};
	'actions.updateHostedRunnerForOrg': {
		org: string;
		hosted_runner_id: number | string;
		name?: string;
		runner_group_id?: number;
		maximum_runners?: number;
		enable_static_ip?: boolean;
		size?: string;
		image_source?: 'github' | 'partner' | 'custom';
		image_id?: string;
		image_version?: string | null;
		image_gen?: boolean;
	};
	'actions.updateOrgActionsPolicy': {
		org: string;
		policy_id: number | string;
		name?: string;
		enforcement?: In_repository_rule_enforcement;
		conditions?: In_actions_policy_org_conditions;
		rules?: Array<In_actions_rule>;
	};
	'actions.updateOrgVariable': {
		org: string;
		name: string;
		new_name?: string;
		value?: string;
		visibility?: 'all' | 'private' | 'selected';
		selected_repository_ids?: Array<number>;
	};
	'actions.updateRepoActionsPolicy': {
		owner: string;
		repo: string;
		policy_id: number | string;
		name?: string;
		enforcement?: In_repository_rule_enforcement;
		conditions?: In_actions_policy_repo_conditions;
		rules?: Array<In_actions_rule>;
	};
	'actions.updateRepoVariable': {
		owner: string;
		repo: string;
		name: string;
		new_name?: string;
		value?: string;
	};
	'actions.updateSelfHostedRunnerGroupForOrg': {
		org: string;
		runner_group_id: number | string;
		name: string;
		visibility?: 'selected' | 'all' | 'private';
		allows_public_repositories?: boolean;
		restricted_to_workflows?: boolean;
		selected_workflows?: Array<string>;
		network_configuration_id?: string | null;
	};
	'activity.deleteRepoSubscription': {
		owner: string;
		repo: string;
	};
	'activity.deleteThreadSubscription': {
		thread_id: number | string;
	};
	'activity.getFeeds': Record<string, unknown>;
	'activity.getRepoSubscription': {
		owner: string;
		repo: string;
	};
	'activity.getStargazerCountForRepo': {
		owner: string;
		repo: string;
	};
	'activity.getStargazerHistoryForRepo': {
		owner: string;
		repo: string;
		per_page?: number;
		page?: number;
	};
	'activity.getThread': {
		thread_id: number | string;
	};
	'activity.getThreadSubscriptionForAuthenticatedUser': {
		thread_id: number | string;
	};
	'activity.listNotificationsForAuthenticatedUser': {
		all?: boolean;
		is_done?: boolean;
		participating?: boolean;
		since?: string;
		before?: string;
		page?: number;
		per_page?: number;
	};
	'activity.listRepoNotificationsForAuthenticatedUser': {
		owner: string;
		repo: string;
		all?: boolean;
		is_done?: boolean;
		participating?: boolean;
		since?: string;
		before?: string;
		per_page?: number;
		page?: number;
	};
	'activity.listReposStarredByUser': {
		username: string;
		sort?: 'created' | 'updated';
		direction?: 'asc' | 'desc';
		per_page?: number;
		page?: number;
	};
	'activity.listReposWatchedByUser': {
		username: string;
		per_page?: number;
		page?: number;
	};
	'activity.listWatchedReposForAuthenticatedUser': {
		per_page?: number;
		page?: number;
	};
	'activity.listWatchersForRepo': {
		owner: string;
		repo: string;
		per_page?: number;
		page?: number;
	};
	'activity.markNotificationsAsRead': {
		last_read_at?: string;
		read?: boolean;
	};
	'activity.markRepoNotificationsAsRead': {
		owner: string;
		repo: string;
		last_read_at?: string;
	};
	'activity.markThreadAsDone': {
		thread_id: number | string;
	};
	'activity.markThreadAsRead': {
		thread_id: number | string;
	};
	'activity.setRepoSubscription': {
		owner: string;
		repo: string;
		subscribed?: boolean;
		ignored?: boolean;
	};
	'activity.setThreadSubscription': {
		thread_id: number | string;
		ignored?: boolean;
	};
	'agentAutomations.attachAutomationTag': {
		owner: string;
		repo: string;
		automation_id: string;
		tag_id: string;
		expected_tag_membership_version: string;
	};
	'agentAutomations.createRepoAutomation': {
		owner: string;
		repo: string;
		name: string;
		triggers?: {
			interval?: {
				cadence: Array<'hourly' | 'daily' | 'weekly'>;
				hour_utc?: number;
				day_of_week?: number;
				minute_utc?: 0 | 15 | 30 | 45;
				write_scope?: 'trigger' | 'repository';
				allow_copilot_triggers?: boolean;
			};
			issue_opened?: {
				query?: string;
				write_scope?: 'trigger' | 'repository';
				allow_copilot_triggers?: boolean;
			};
			issue_labeled?: {
				query?: string;
				labels?: Array<string>;
				write_scope?: 'trigger' | 'repository';
				allow_copilot_triggers?: boolean;
			};
			workflow_run?: {
				workflows: Array<string>;
				conclusions: Array<'failure'>;
				query?: string;
				write_scope?: 'trigger' | 'repository';
				allow_copilot_triggers?: boolean;
			};
			pull_request_opened?: {
				query?: string;
				paths?: Array<string>;
				write_scope?: 'trigger' | 'repository';
				allow_copilot_triggers?: boolean;
			};
			pull_request_synchronize?: {
				query?: string;
				paths?: Array<string>;
				write_scope?: 'trigger' | 'repository';
				allow_copilot_triggers?: boolean;
			};
			pull_request_merged?: {
				query?: string;
				paths?: Array<string>;
				write_scope?: 'trigger' | 'repository';
				allow_copilot_triggers?: boolean;
			};
			issue_comment?: {
				query?: string;
				body_substring?: string;
				write_scope?: 'trigger' | 'repository';
				allow_copilot_triggers?: boolean;
			};
			pull_request_comment?: {
				comment_types: Array<'timeline_comment' | 'review_comment'>;
				query?: string;
				paths?: Array<string>;
				body_substring?: string;
				write_scope?: 'trigger' | 'repository';
				allow_copilot_triggers?: boolean;
			};
			discussion_opened?: {
				categories?: Array<string>;
				body_substring?: string;
				write_scope?: 'trigger' | 'repository';
				allow_copilot_triggers?: boolean;
			};
			discussion_updated?: {
				categories?: Array<string>;
				body_substring?: string;
				write_scope?: 'trigger' | 'repository';
				allow_copilot_triggers?: boolean;
			};
			discussion_comment?: {
				comment_types?: Array<'comment' | 'reply'>;
				categories?: Array<string>;
				body_substring?: string;
				write_scope?: 'trigger' | 'repository';
				allow_copilot_triggers?: boolean;
			};
			issue_assigned?: {
				query?: string;
				assignees?: Array<string>;
				write_scope?: 'trigger' | 'repository';
				allow_copilot_triggers?: boolean;
			};
			pull_request_assigned?: {
				query?: string;
				paths?: Array<string>;
				assignees?: Array<string>;
				write_scope?: 'trigger' | 'repository';
				allow_copilot_triggers?: boolean;
			};
			sub_issue_added?: {
				query?: string;
				write_scope?: 'trigger' | 'repository';
				allow_copilot_triggers?: boolean;
			};
			pull_request_ready_for_review?: {
				query?: string;
				paths?: Array<string>;
				write_scope?: 'trigger' | 'repository';
				allow_copilot_triggers?: boolean;
			};
			pull_request_labeled?: {
				query?: string;
				paths?: Array<string>;
				labels?: Array<string>;
				write_scope?: 'trigger' | 'repository';
				allow_copilot_triggers?: boolean;
			};
			pull_request_merge_conflict?: {
				query?: string;
				paths?: Array<string>;
				write_scope?: 'trigger' | 'repository';
				allow_copilot_triggers?: boolean;
			};
			pull_request_review_submitted?: {
				query?: string;
				paths?: Array<string>;
				states: Array<'approved' | 'changes_requested' | 'commented'>;
				write_scope?: 'trigger' | 'repository';
				allow_copilot_triggers?: boolean;
			};
			pull_request_review_requested?: {
				query?: string;
				paths?: Array<string>;
				write_scope?: 'trigger' | 'repository';
				allow_copilot_triggers?: boolean;
			};
			issue_closed?: {
				query?: string;
				write_scope?: 'trigger' | 'repository';
				allow_copilot_triggers?: boolean;
			};
			issue_reopened?: {
				query?: string;
				write_scope?: 'trigger' | 'repository';
				allow_copilot_triggers?: boolean;
			};
			pull_request_closed?: {
				query?: string;
				paths?: Array<string>;
				write_scope?: 'trigger' | 'repository';
				allow_copilot_triggers?: boolean;
			};
			pull_request_reopened?: {
				query?: string;
				paths?: Array<string>;
				write_scope?: 'trigger' | 'repository';
				allow_copilot_triggers?: boolean;
			};
			pull_request_converted_to_draft?: {
				query?: string;
				paths?: Array<string>;
				write_scope?: 'trigger' | 'repository';
				allow_copilot_triggers?: boolean;
			};
			pull_request_review_dismissed?: {
				query?: string;
				paths?: Array<string>;
				write_scope?: 'trigger' | 'repository';
				allow_copilot_triggers?: boolean;
			};
			pull_request_review_thread_resolved?: {
				query?: string;
				paths?: Array<string>;
				write_scope?: 'trigger' | 'repository';
				allow_copilot_triggers?: boolean;
			};
			pull_request_review_thread_unresolved?: {
				query?: string;
				paths?: Array<string>;
				write_scope?: 'trigger' | 'repository';
				allow_copilot_triggers?: boolean;
			};
			automation_completed?: {
				automation_ids: Array<string>;
				write_scope?: 'trigger' | 'repository';
				allow_copilot_triggers?: boolean;
			};
			automation_failed?: {
				automation_ids: Array<string>;
				reasons?: Array<'reported' | 'crashed' | 'timed_out'>;
				write_scope?: 'trigger' | 'repository';
				allow_copilot_triggers?: boolean;
			};
			code_scanning_alert?: {
				write_scope?: 'trigger' | 'repository';
				allow_copilot_triggers?: boolean;
			};
			secret_scanning_alert?: {
				write_scope?: 'trigger' | 'repository';
				allow_copilot_triggers?: boolean;
			};
			dependabot_alert?: {
				write_scope?: 'trigger' | 'repository';
				allow_copilot_triggers?: boolean;
			};
		};
		prompt: string;
		model?: string;
		reasoning_effort?:
			| string
			| ('none' | 'low' | 'medium' | 'high' | 'xhigh' | 'max');
		tools?: Array<string>;
		enabled?: boolean;
		type?: 'personal' | 'shared';
		require_actor_write_permission?: boolean;
		continuous_history?: boolean;
	};
	'agentAutomations.createRepoAutomationTag': {
		owner: string;
		repo: string;
		name: string;
		description?: string;
		idempotency_key: string;
	};
	'agentAutomations.createRepoAutomationTask': {
		owner: string;
		repo: string;
		automation_id: string;
		event: 'manual';
		context?: string;
	};
	'agentAutomations.deleteRepoAutomation': {
		owner: string;
		repo: string;
		automation_id: string;
	};
	'agentAutomations.deleteRepoAutomationTag': {
		owner: string;
		repo: string;
		tag_id: string;
		expected_tag_version: string;
	};
	'agentAutomations.detachAutomationTag': {
		owner: string;
		repo: string;
		automation_id: string;
		tag_id: string;
		expected_tag_membership_version: string;
	};
	'agentAutomations.editRepoAutomation': {
		owner: string;
		repo: string;
		automation_id: string;
		name?: string;
		enabled?: boolean;
		require_actor_write_permission?: boolean;
		continuous_history?: boolean;
		model?: string;
		reasoning_effort?:
			| string
			| ('none' | 'low' | 'medium' | 'high' | 'xhigh' | 'max');
		triggers?: {
			interval?: {
				cadence: Array<'hourly' | 'daily' | 'weekly'>;
				hour_utc?: number;
				day_of_week?: number;
				minute_utc?: 0 | 15 | 30 | 45;
				write_scope?: 'trigger' | 'repository';
				allow_copilot_triggers?: boolean;
			};
			issue_opened?: {
				query?: string;
				write_scope?: 'trigger' | 'repository';
				allow_copilot_triggers?: boolean;
			};
			issue_labeled?: {
				query?: string;
				labels?: Array<string>;
				write_scope?: 'trigger' | 'repository';
				allow_copilot_triggers?: boolean;
			};
			workflow_run?: {
				workflows: Array<string>;
				conclusions: Array<'failure'>;
				query?: string;
				write_scope?: 'trigger' | 'repository';
				allow_copilot_triggers?: boolean;
			};
			pull_request_opened?: {
				query?: string;
				paths?: Array<string>;
				write_scope?: 'trigger' | 'repository';
				allow_copilot_triggers?: boolean;
			};
			pull_request_synchronize?: {
				query?: string;
				paths?: Array<string>;
				write_scope?: 'trigger' | 'repository';
				allow_copilot_triggers?: boolean;
			};
			pull_request_merged?: {
				query?: string;
				paths?: Array<string>;
				write_scope?: 'trigger' | 'repository';
				allow_copilot_triggers?: boolean;
			};
			issue_comment?: {
				query?: string;
				body_substring?: string;
				write_scope?: 'trigger' | 'repository';
				allow_copilot_triggers?: boolean;
			};
			pull_request_comment?: {
				comment_types: Array<'timeline_comment' | 'review_comment'>;
				query?: string;
				paths?: Array<string>;
				body_substring?: string;
				write_scope?: 'trigger' | 'repository';
				allow_copilot_triggers?: boolean;
			};
			discussion_opened?: {
				categories?: Array<string>;
				body_substring?: string;
				write_scope?: 'trigger' | 'repository';
				allow_copilot_triggers?: boolean;
			};
			discussion_updated?: {
				categories?: Array<string>;
				body_substring?: string;
				write_scope?: 'trigger' | 'repository';
				allow_copilot_triggers?: boolean;
			};
			discussion_comment?: {
				comment_types?: Array<'comment' | 'reply'>;
				categories?: Array<string>;
				body_substring?: string;
				write_scope?: 'trigger' | 'repository';
				allow_copilot_triggers?: boolean;
			};
			issue_assigned?: {
				query?: string;
				assignees?: Array<string>;
				write_scope?: 'trigger' | 'repository';
				allow_copilot_triggers?: boolean;
			};
			pull_request_assigned?: {
				query?: string;
				paths?: Array<string>;
				assignees?: Array<string>;
				write_scope?: 'trigger' | 'repository';
				allow_copilot_triggers?: boolean;
			};
			sub_issue_added?: {
				query?: string;
				write_scope?: 'trigger' | 'repository';
				allow_copilot_triggers?: boolean;
			};
			pull_request_ready_for_review?: {
				query?: string;
				paths?: Array<string>;
				write_scope?: 'trigger' | 'repository';
				allow_copilot_triggers?: boolean;
			};
			pull_request_labeled?: {
				query?: string;
				paths?: Array<string>;
				labels?: Array<string>;
				write_scope?: 'trigger' | 'repository';
				allow_copilot_triggers?: boolean;
			};
			pull_request_merge_conflict?: {
				query?: string;
				paths?: Array<string>;
				write_scope?: 'trigger' | 'repository';
				allow_copilot_triggers?: boolean;
			};
			pull_request_review_submitted?: {
				query?: string;
				paths?: Array<string>;
				states: Array<'approved' | 'changes_requested' | 'commented'>;
				write_scope?: 'trigger' | 'repository';
				allow_copilot_triggers?: boolean;
			};
			pull_request_review_requested?: {
				query?: string;
				paths?: Array<string>;
				write_scope?: 'trigger' | 'repository';
				allow_copilot_triggers?: boolean;
			};
			issue_closed?: {
				query?: string;
				write_scope?: 'trigger' | 'repository';
				allow_copilot_triggers?: boolean;
			};
			issue_reopened?: {
				query?: string;
				write_scope?: 'trigger' | 'repository';
				allow_copilot_triggers?: boolean;
			};
			pull_request_closed?: {
				query?: string;
				paths?: Array<string>;
				write_scope?: 'trigger' | 'repository';
				allow_copilot_triggers?: boolean;
			};
			pull_request_reopened?: {
				query?: string;
				paths?: Array<string>;
				write_scope?: 'trigger' | 'repository';
				allow_copilot_triggers?: boolean;
			};
			pull_request_converted_to_draft?: {
				query?: string;
				paths?: Array<string>;
				write_scope?: 'trigger' | 'repository';
				allow_copilot_triggers?: boolean;
			};
			pull_request_review_dismissed?: {
				query?: string;
				paths?: Array<string>;
				write_scope?: 'trigger' | 'repository';
				allow_copilot_triggers?: boolean;
			};
			pull_request_review_thread_resolved?: {
				query?: string;
				paths?: Array<string>;
				write_scope?: 'trigger' | 'repository';
				allow_copilot_triggers?: boolean;
			};
			pull_request_review_thread_unresolved?: {
				query?: string;
				paths?: Array<string>;
				write_scope?: 'trigger' | 'repository';
				allow_copilot_triggers?: boolean;
			};
			automation_completed?: {
				automation_ids: Array<string>;
				write_scope?: 'trigger' | 'repository';
				allow_copilot_triggers?: boolean;
			};
			automation_failed?: {
				automation_ids: Array<string>;
				reasons?: Array<'reported' | 'crashed' | 'timed_out'>;
				write_scope?: 'trigger' | 'repository';
				allow_copilot_triggers?: boolean;
			};
			code_scanning_alert?: {
				write_scope?: 'trigger' | 'repository';
				allow_copilot_triggers?: boolean;
			};
			secret_scanning_alert?: {
				write_scope?: 'trigger' | 'repository';
				allow_copilot_triggers?: boolean;
			};
			dependabot_alert?: {
				write_scope?: 'trigger' | 'repository';
				allow_copilot_triggers?: boolean;
			};
		};
		prompt?: string;
		tools?: Array<string>;
	};
	'agentAutomations.getAutomationRevision': {
		owner: string;
		repo: string;
		automation_id: string;
		revision_id: string;
	};
	'agentAutomations.getRepoAutomation': {
		owner: string;
		repo: string;
		automation_id: string;
		is_tag_membership_included?: boolean;
	};
	'agentAutomations.getRepoAutomationTag': {
		owner: string;
		repo: string;
		tag_id: string;
	};
	'agentAutomations.listAutomationRevisions': {
		owner: string;
		repo: string;
		automation_id: string;
		cursor?: string;
		per_page?: number;
	};
	'agentAutomations.listAutomations': {
		page?: number;
		per_page?: number;
		type?: 'personal' | 'shared';
	};
	'agentAutomations.listAvailableRepoAutomationTools': {
		owner: string;
		repo: string;
	};
	'agentAutomations.listAvailableRepoAutomationTriggers': {
		owner: string;
		repo: string;
	};
	'agentAutomations.listRepoAutomationTags': {
		owner: string;
		repo: string;
		page?: number;
		per_page?: number;
	};
	'agentAutomations.listRepoAutomationTasks': {
		owner: string;
		repo: string;
		automation_id: string;
		per_page?: number;
		page?: number;
		sort?: 'updated_at' | 'created_at';
		direction?: 'asc' | 'desc';
		state?: string;
		is_archived?: boolean;
	};
	'agentAutomations.listRepoAutomations': {
		owner: string;
		repo: string;
		page?: number;
		per_page?: number;
		type?: 'personal' | 'shared';
		tag_id?: string;
		is_tag_membership_included?: boolean;
	};
	'agentAutomations.updateRepoAutomationTag': {
		owner: string;
		repo: string;
		tag_id: string;
		name?: string;
		description?: string;
		expected_tag_version: string;
	};
	'agentMerge.deleteAgentMergeEnrollment': {
		owner: string;
		repo: string;
		pull_number: number | string;
	};
	'agentMerge.getAgentMergeEnrollment': {
		owner: string;
		repo: string;
		pull_number: number | string;
	};
	'agentMerge.putAgentMergeEnrollment': {
		owner: string;
		repo: string;
		pull_number: number | string;
		allowed_actions: Array<'fix_ci' | 'resolve_merge_conflicts'>;
	};
	'agentTasks.createTaskInRepo': {
		owner: string;
		repo: string;
		prompt: string;
		model?: string;
		custom_agent?: string;
		create_pull_request?: boolean;
		base_ref?: string;
		head_ref?: string;
	};
	'agentTasks.getTaskById': {
		task_id: string;
	};
	'agentTasks.getTaskByRepoAndId': {
		owner: string;
		repo: string;
		task_id: string;
	};
	'agentTasks.listTasks': {
		per_page?: number;
		page?: number;
		sort?: 'updated_at' | 'created_at';
		direction?: 'asc' | 'desc';
		state?: string;
		is_archived?: boolean;
		since?: string;
	};
	'agentTasks.listTasksForRepo': {
		owner: string;
		repo: string;
		per_page?: number;
		page?: number;
		sort?: 'updated_at' | 'created_at';
		direction?: 'asc' | 'desc';
		state?: string;
		is_archived?: boolean;
		since?: string;
		creator_id?: Array<number>;
	};
	'agents.addSelectedRepoToOrgSecret': {
		org: string;
		secret_name: string;
		repository_id: number | string;
	};
	'agents.addSelectedRepoToOrgVariable': {
		org: string;
		name: string;
		repository_id: number | string;
	};
	'agents.createOrUpdateOrgSecret': {
		org: string;
		secret_name: string;
		encrypted_value: string;
		key_id: string;
		visibility: 'all' | 'private' | 'selected';
		selected_repository_ids?: Array<number>;
	};
	'agents.createOrUpdateRepoSecret': {
		owner: string;
		repo: string;
		secret_name: string;
		encrypted_value: string;
		key_id: string;
	};
	'agents.createOrgVariable': {
		org: string;
		name: string;
		value: string;
		visibility: 'all' | 'private' | 'selected';
		selected_repository_ids?: Array<number>;
	};
	'agents.createRepoVariable': {
		owner: string;
		repo: string;
		name: string;
		value: string;
	};
	'agents.deleteOrgSecret': {
		org: string;
		secret_name: string;
	};
	'agents.deleteOrgVariable': {
		org: string;
		name: string;
	};
	'agents.deleteRepoSecret': {
		owner: string;
		repo: string;
		secret_name: string;
	};
	'agents.deleteRepoVariable': {
		owner: string;
		repo: string;
		name: string;
	};
	'agents.getOrgPublicKey': {
		org: string;
	};
	'agents.getOrgSecret': {
		org: string;
		secret_name: string;
	};
	'agents.getOrgVariable': {
		org: string;
		name: string;
	};
	'agents.getRepoPublicKey': {
		owner: string;
		repo: string;
	};
	'agents.getRepoSecret': {
		owner: string;
		repo: string;
		secret_name: string;
	};
	'agents.getRepoVariable': {
		owner: string;
		repo: string;
		name: string;
	};
	'agents.listOrgSecrets': {
		org: string;
		per_page?: number;
		page?: number;
	};
	'agents.listOrgVariables': {
		org: string;
		per_page?: number;
		page?: number;
	};
	'agents.listRepoOrganizationSecrets': {
		owner: string;
		repo: string;
		per_page?: number;
		page?: number;
	};
	'agents.listRepoOrganizationVariables': {
		owner: string;
		repo: string;
		per_page?: number;
		page?: number;
	};
	'agents.listRepoSecrets': {
		owner: string;
		repo: string;
		per_page?: number;
		page?: number;
	};
	'agents.listRepoVariables': {
		owner: string;
		repo: string;
		per_page?: number;
		page?: number;
	};
	'agents.listSelectedReposForOrgSecret': {
		org: string;
		secret_name: string;
		page?: number;
		per_page?: number;
	};
	'agents.listSelectedReposForOrgVariable': {
		org: string;
		name: string;
		page?: number;
		per_page?: number;
	};
	'agents.removeSelectedRepoFromOrgSecret': {
		org: string;
		secret_name: string;
		repository_id: number | string;
	};
	'agents.removeSelectedRepoFromOrgVariable': {
		org: string;
		name: string;
		repository_id: number | string;
	};
	'agents.setSelectedReposForOrgSecret': {
		org: string;
		secret_name: string;
		selected_repository_ids: Array<number>;
	};
	'agents.setSelectedReposForOrgVariable': {
		org: string;
		name: string;
		selected_repository_ids: Array<number>;
	};
	'agents.updateOrgVariable': {
		org: string;
		name: string;
		new_name?: string;
		value?: string;
		visibility?: 'all' | 'private' | 'selected';
		selected_repository_ids?: Array<number>;
	};
	'agents.updateRepoVariable': {
		owner: string;
		repo: string;
		name: string;
		new_name?: string;
		value?: string;
	};
	'apiInsights.getRouteStatsByActor': {
		org: string;
		actor_type:
			| 'installation'
			| 'classic_pat'
			| 'fine_grained_pat'
			| 'oauth_app'
			| 'github_app_user_to_server';
		actor_id: number | string;
		min_timestamp: string;
		max_timestamp?: string;
		page?: number;
		per_page?: number;
		direction?: 'asc' | 'desc';
		sort?: Array<
			| 'last_rate_limited_timestamp'
			| 'last_request_timestamp'
			| 'rate_limited_request_count'
			| 'http_method'
			| 'api_route'
			| 'total_request_count'
		>;
		api_route_substring?: string;
	};
	'apiInsights.getSubjectStats': {
		org: string;
		min_timestamp: string;
		max_timestamp?: string;
		page?: number;
		per_page?: number;
		direction?: 'asc' | 'desc';
		sort?: Array<
			| 'last_rate_limited_timestamp'
			| 'last_request_timestamp'
			| 'rate_limited_request_count'
			| 'subject_name'
			| 'total_request_count'
		>;
		subject_name_substring?: string;
	};
	'apiInsights.getSummaryStats': {
		org: string;
		min_timestamp: string;
		max_timestamp?: string;
	};
	'apiInsights.getSummaryStatsByActor': {
		org: string;
		min_timestamp: string;
		max_timestamp?: string;
		actor_type:
			| 'installation'
			| 'classic_pat'
			| 'fine_grained_pat'
			| 'oauth_app'
			| 'github_app_user_to_server';
		actor_id: number | string;
	};
	'apiInsights.getSummaryStatsByUser': {
		org: string;
		user_id: string;
		min_timestamp: string;
		max_timestamp?: string;
	};
	'apiInsights.getTimeStats': {
		org: string;
		min_timestamp: string;
		max_timestamp?: string;
		timestamp_increment: string;
	};
	'apiInsights.getTimeStatsByActor': {
		org: string;
		actor_type:
			| 'installation'
			| 'classic_pat'
			| 'fine_grained_pat'
			| 'oauth_app'
			| 'github_app_user_to_server';
		actor_id: number | string;
		min_timestamp: string;
		max_timestamp?: string;
		timestamp_increment: string;
	};
	'apiInsights.getTimeStatsByUser': {
		org: string;
		user_id: string;
		min_timestamp: string;
		max_timestamp?: string;
		timestamp_increment: string;
	};
	'apiInsights.getUserStats': {
		org: string;
		user_id: string;
		min_timestamp: string;
		max_timestamp?: string;
		page?: number;
		per_page?: number;
		direction?: 'asc' | 'desc';
		sort?: Array<
			| 'last_rate_limited_timestamp'
			| 'last_request_timestamp'
			| 'rate_limited_request_count'
			| 'subject_name'
			| 'total_request_count'
		>;
		actor_name_substring?: string;
	};
	'apps.addRepoToInstallationForAuthenticatedUser': {
		installation_id: number | string;
		repository_id: number | string;
	};
	'apps.checkToken': {
		client_id: string;
		access_token: string;
	};
	'apps.createFromManifest': {
		code: string;
	};
	'apps.createInstallationAccessToken': {
		installation_id: number | string;
		repositories?: Array<string>;
		repository_ids?: Array<number>;
		permissions?: In_app_permissions;
	};
	'apps.deleteAuthorization': {
		client_id: string;
		access_token: string;
	};
	'apps.deleteInstallation': {
		installation_id: number | string;
	};
	'apps.deleteToken': {
		client_id: string;
		access_token: string;
	};
	'apps.getAuthenticated': Record<string, unknown>;
	'apps.getBySlug': {
		app_slug: string;
	};
	'apps.getInstallation': {
		installation_id: number | string;
	};
	'apps.getOrgInstallation': {
		org: string;
	};
	'apps.getRepoInstallation': {
		owner: string;
		repo: string;
	};
	'apps.getSubscriptionPlanForAccount': {
		account_id: number | string;
	};
	'apps.getSubscriptionPlanForAccountStubbed': {
		account_id: number | string;
	};
	'apps.getUserInstallation': {
		username: string;
	};
	'apps.getWebhookConfigForApp': Record<string, unknown>;
	'apps.getWebhookDelivery': {
		delivery_id: number | string;
	};
	'apps.listAccountsForPlan': {
		plan_id: number | string;
		sort?: 'created' | 'updated';
		direction?: 'asc' | 'desc';
		per_page?: number;
		page?: number;
	};
	'apps.listAccountsForPlanStubbed': {
		plan_id: number | string;
		sort?: 'created' | 'updated';
		direction?: 'asc' | 'desc';
		per_page?: number;
		page?: number;
	};
	'apps.listInstallationReposForAuthenticatedUser': {
		installation_id: number | string;
		per_page?: number;
		page?: number;
	};
	'apps.listInstallationRequestsForAuthenticatedApp': {
		per_page?: number;
		page?: number;
	};
	'apps.listInstallations': {
		per_page?: number;
		page?: number;
		since?: string;
		outdated?: string;
	};
	'apps.listInstallationsForAuthenticatedUser': {
		per_page?: number;
		page?: number;
	};
	'apps.listPlans': {
		per_page?: number;
		page?: number;
	};
	'apps.listPlansStubbed': {
		per_page?: number;
		page?: number;
	};
	'apps.listReposAccessibleToInstallation': {
		per_page?: number;
		page?: number;
	};
	'apps.listSubscriptionsForAuthenticatedUser': {
		per_page?: number;
		page?: number;
	};
	'apps.listSubscriptionsForAuthenticatedUserStubbed': {
		per_page?: number;
		page?: number;
	};
	'apps.listWebhookDeliveries': {
		per_page?: number;
		cursor?: string;
		status?: 'success' | 'failure';
	};
	'apps.redeliverWebhookDelivery': {
		delivery_id: number | string;
	};
	'apps.removeRepoFromInstallationForAuthenticatedUser': {
		installation_id: number | string;
		repository_id: number | string;
	};
	'apps.resetToken': {
		client_id: string;
		access_token: string;
	};
	'apps.revokeInstallationAccessToken': Record<string, unknown>;
	'apps.scopeToken': {
		client_id: string;
		access_token: string;
		target?: string;
		target_id?: number;
		repositories?: Array<string>;
		repository_ids?: Array<number>;
		permissions?: In_app_permissions;
	};
	'apps.suspendInstallation': {
		installation_id: number | string;
	};
	'apps.unsuspendInstallation': {
		installation_id: number | string;
	};
	'apps.updateWebhookConfigForApp': {
		url?: In_webhook_config_url;
		content_type?: In_webhook_config_content_type;
		secret?: In_webhook_config_secret;
		insecure_ssl?: In_webhook_config_insecure_ssl;
	};
	'billing.createOrganizationBudget': {
		org: string;
		budget_amount?: number;
		prevent_further_usage?: boolean;
		budget_alerting?: {
			will_alert?: boolean;
			alert_recipients?: Array<string>;
		};
		budget_scope?:
			| 'organization'
			| 'repository'
			| 'multi_user_customer'
			| 'user';
		budget_entity_name?: string;
		budget_type?: 'BundlePricing' | 'ProductPricing' | 'SkuPricing';
		budget_product_sku?: string;
		user?: string;
		expires_at?: string;
	};
	'billing.deleteBudgetOrg': {
		org: string;
		budget_id: string;
	};
	'billing.getAllBudgetsOrg': {
		org: string;
		page?: number;
		per_page?: number;
		scope?:
			| 'enterprise'
			| 'organization'
			| 'repository'
			| 'cost_center'
			| 'multi_user_customer'
			| 'user';
		user?: string;
	};
	'billing.getBudgetOrg': {
		org: string;
		budget_id: string;
	};
	'billing.getGithubBillingAiCreditUsageReportOrg': {
		org: string;
		year?: number;
		month?: number;
		day?: number;
		user?: string;
		model?: string;
		product?: string;
	};
	'billing.getGithubBillingAiCreditUsageReportUser': {
		username: string;
		year?: number;
		month?: number;
		day?: number;
		model?: string;
		product?: string;
	};
	'billing.getGithubBillingPremiumRequestUsageReportOrg': {
		org: string;
		year?: number;
		month?: number;
		day?: number;
		user?: string;
		model?: string;
		product?: string;
	};
	'billing.getGithubBillingPremiumRequestUsageReportUser': {
		username: string;
		year?: number;
		month?: number;
		day?: number;
		model?: string;
		product?: string;
	};
	'billing.getGithubBillingUsageReportOrg': {
		org: string;
		year?: number;
		month?: number;
		day?: number;
	};
	'billing.getGithubBillingUsageReportUser': {
		username: string;
		year?: number;
		month?: number;
		day?: number;
	};
	'billing.getGithubBillingUsageSummaryReportOrg': {
		org: string;
		year?: number;
		month?: number;
		day?: number;
		repository?: string;
		product?: string;
		sku?: string;
	};
	'billing.getGithubBillingUsageSummaryReportUser': {
		username: string;
		year?: number;
		month?: number;
		day?: number;
		repository?: string;
		product?: string;
		sku?: string;
	};
	'billing.updateBudgetOrg': {
		org: string;
		budget_id: string;
		budget_amount?: number;
		prevent_further_usage?: boolean;
		budget_alerting?: {
			will_alert?: boolean;
			alert_recipients?: Array<string>;
		};
		expires_at?: (string | null) | 0;
	};
	'campaigns.createCampaign': {
		org: string;
		name: string;
		description: string;
		managers?: Array<string>;
		team_managers?: Array<string>;
		ends_at: string;
		contact_link?: string | null;
		code_scanning_alerts?: Array<{
			repository_id: number;
			alert_numbers: Array<number>;
		}> | null;
		generate_issues?: boolean;
		secret_scanning_alerts?: unknown;
	};
	'campaigns.deleteCampaign': {
		org: string;
		campaign_number: number | string;
	};
	'campaigns.getCampaignSummary': {
		org: string;
		campaign_number: number | string;
	};
	'campaigns.listOrgCampaigns': {
		org: string;
		page?: number;
		per_page?: number;
		direction?: 'asc' | 'desc';
		state?: In_campaign_state;
		sort?: 'created' | 'updated' | 'ends_at' | 'published';
	};
	'campaigns.updateCampaign': {
		org: string;
		campaign_number: number | string;
		name?: string;
		description?: string;
		managers?: Array<string>;
		team_managers?: Array<string>;
		ends_at?: string;
		contact_link?: string | null;
		state?: In_campaign_state;
	};
	'checks.create': {
		owner: string;
		repo: string;
		name: string;
		head_sha: string;
		details_url?: string;
		external_id?: string;
		status?:
			| (
					| 'queued'
					| 'in_progress'
					| 'completed'
					| 'waiting'
					| 'requested'
					| 'pending'
			  )
			| 'completed'
			| ('queued' | 'in_progress');
		started_at?: string;
		conclusion?:
			| 'action_required'
			| 'cancelled'
			| 'failure'
			| 'neutral'
			| 'success'
			| 'skipped'
			| 'stale'
			| 'timed_out';
		completed_at?: string;
		output?: {
			title: string;
			summary: string;
			text?: string;
			annotations?: Array<{
				path: string;
				start_line: number;
				end_line: number;
				start_column?: number;
				end_column?: number;
				annotation_level: 'notice' | 'warning' | 'failure';
				message: string;
				title?: string;
				raw_details?: string;
			}>;
			images?: Array<{
				alt: string;
				image_url: string;
				caption?: string;
			}>;
		};
		actions?: Array<{
			label: string;
			description: string;
			identifier: string;
		}>;
	};
	'checks.createSuite': {
		owner: string;
		repo: string;
		head_sha: string;
	};
	'checks.get': {
		owner: string;
		repo: string;
		check_run_id: number | string;
	};
	'checks.getSuite': {
		owner: string;
		repo: string;
		check_suite_id: number | string;
	};
	'checks.listAnnotations': {
		owner: string;
		repo: string;
		check_run_id: number | string;
		per_page?: number;
		page?: number;
	};
	'checks.listForRef': {
		owner: string;
		repo: string;
		ref: string;
		check_name?: string;
		status?: 'queued' | 'in_progress' | 'completed';
		filter?: 'latest' | 'all';
		per_page?: number;
		page?: number;
		app_id?: number;
	};
	'checks.listForSuite': {
		owner: string;
		repo: string;
		check_suite_id: number | string;
		check_name?: string;
		status?: 'queued' | 'in_progress' | 'completed';
		filter?: 'latest' | 'all';
		per_page?: number;
		page?: number;
	};
	'checks.listSuitesForRef': {
		owner: string;
		repo: string;
		ref: string;
		app_id?: number;
		check_name?: string;
		per_page?: number;
		page?: number;
	};
	'checks.rerequestRun': {
		owner: string;
		repo: string;
		check_run_id: number | string;
	};
	'checks.rerequestSuite': {
		owner: string;
		repo: string;
		check_suite_id: number | string;
	};
	'checks.setSuitesPreferences': {
		owner: string;
		repo: string;
		auto_trigger_checks?: Array<{
			app_id: number;
			setting: boolean;
		}>;
	};
	'checks.update': {
		owner: string;
		repo: string;
		check_run_id: number | string;
		name?: string;
		details_url?: string;
		external_id?: string;
		started_at?: string;
		status?:
			| (
					| 'queued'
					| 'in_progress'
					| 'completed'
					| 'waiting'
					| 'requested'
					| 'pending'
			  )
			| 'completed'
			| ('queued' | 'in_progress');
		conclusion?:
			| 'action_required'
			| 'cancelled'
			| 'failure'
			| 'neutral'
			| 'success'
			| 'skipped'
			| 'stale'
			| 'timed_out';
		completed_at?: string;
		output?: {
			title?: string;
			summary: string;
			text?: string;
			annotations?: Array<{
				path: string;
				start_line: number;
				end_line: number;
				start_column?: number;
				end_column?: number;
				annotation_level: 'notice' | 'warning' | 'failure';
				message: string;
				title?: string;
				raw_details?: string;
			}>;
			images?: Array<{
				alt: string;
				image_url: string;
				caption?: string;
			}>;
		};
		actions?: Array<{
			label: string;
			description: string;
			identifier: string;
		}>;
	};
	'codeQuality.getFinding': {
		owner: string;
		repo: string;
		finding_number: number | string;
	};
	'codeQuality.getSetup': {
		owner: string;
		repo: string;
	};
	'codeQuality.listFindingsForRepo': {
		owner: string;
		repo: string;
		per_page?: number;
		direction?: 'asc' | 'desc';
		before?: string;
		after?: string;
		state?: 'open' | 'dismissed';
	};
	'codeQuality.updateSetup': {
		owner: string;
		repo: string;
		state?: 'configured' | 'not-configured';
		runner_type?: 'standard' | 'labeled';
		runner_label?: string | null;
		languages?: Array<
			| 'csharp'
			| 'go'
			| 'java-kotlin'
			| 'javascript-typescript'
			| 'python'
			| 'ruby'
		>;
		ai_findings_option?: 'disabled' | 'on_push';
	};
	'codeScanning.commitAutofix': {
		owner: string;
		repo: string;
		alert_number: In_alert_number;
		target_ref?: string;
		message?: string;
	};
	'codeScanning.createAutofix': {
		owner: string;
		repo: string;
		alert_number: In_alert_number;
	};
	'codeScanning.createVariantAnalysis': {
		owner: string;
		repo: string;
		language: In_code_scanning_variant_analysis_language;
		query_pack: string;
		repositories?: Array<string>;
		repository_lists?: Array<string>;
		repository_owners?: Array<string>;
	};
	'codeScanning.deleteAnalysis': {
		owner: string;
		repo: string;
		analysis_id: number | string;
		confirm_delete?: string | null;
	};
	'codeScanning.deleteCodeqlDatabase': {
		owner: string;
		repo: string;
		language: string;
	};
	'codeScanning.getAiScanEnablement': {
		owner: string;
		repo: string;
	};
	'codeScanning.getAiScanEnablementForOrg': {
		org: string;
	};
	'codeScanning.getAlert': {
		owner: string;
		repo: string;
		alert_number: In_alert_number;
	};
	'codeScanning.getAnalysis': {
		owner: string;
		repo: string;
		analysis_id: number | string;
	};
	'codeScanning.getAutofix': {
		owner: string;
		repo: string;
		alert_number: In_alert_number;
	};
	'codeScanning.getCodeqlDatabase': {
		owner: string;
		repo: string;
		language: string;
	};
	'codeScanning.getDefaultSetup': {
		owner: string;
		repo: string;
	};
	'codeScanning.getSarif': {
		owner: string;
		repo: string;
		sarif_id: string;
	};
	'codeScanning.getVariantAnalysis': {
		owner: string;
		repo: string;
		codeql_variant_analysis_id: number | string;
	};
	'codeScanning.getVariantAnalysisRepoTask': {
		owner: string;
		repo: string;
		codeql_variant_analysis_id: number | string;
		repo_owner: string;
		repo_name: string;
	};
	'codeScanning.listAlertInstances': {
		owner: string;
		repo: string;
		alert_number: In_alert_number;
		page?: number;
		per_page?: number;
		ref?: In_code_scanning_ref;
		pr?: number;
	};
	'codeScanning.listAlertsForOrg': {
		org: string;
		tool_name?: In_code_scanning_analysis_tool_name;
		tool_guid?: In_code_scanning_analysis_tool_guid;
		before?: string;
		after?: string;
		page?: number;
		per_page?: number;
		direction?: 'asc' | 'desc';
		state?: In_code_scanning_alert_state_query;
		sort?: 'created' | 'updated';
		severity?: In_code_scanning_alert_severity;
		assignees?: string;
	};
	'codeScanning.listAlertsForRepo': {
		owner: string;
		repo: string;
		tool_name?: In_code_scanning_analysis_tool_name;
		tool_guid?: In_code_scanning_analysis_tool_guid;
		page?: number;
		per_page?: number;
		ref?: In_code_scanning_ref;
		pr?: number;
		direction?: 'asc' | 'desc';
		before?: string;
		after?: string;
		sort?: 'created' | 'updated';
		state?: In_code_scanning_alert_state_query;
		severity?: In_code_scanning_alert_severity;
		assignees?: string;
	};
	'codeScanning.listCodeqlDatabases': {
		owner: string;
		repo: string;
	};
	'codeScanning.listRecentAnalyses': {
		owner: string;
		repo: string;
		tool_name?: In_code_scanning_analysis_tool_name;
		tool_guid?: In_code_scanning_analysis_tool_guid;
		page?: number;
		per_page?: number;
		pr?: number;
		ref?: In_code_scanning_ref;
		sarif_id?: In_code_scanning_analysis_sarif_id;
		direction?: 'asc' | 'desc';
		sort?: 'created';
	};
	'codeScanning.updateAiScanEnablement': {
		owner: string;
		repo: string;
		pr_scan?: 'enabled' | 'disabled';
		repository_scan?: 'enabled' | 'disabled';
	};
	'codeScanning.updateAiScanEnablementForOrg': {
		org: string;
		pr_scan?: 'enabled' | 'disabled';
		repository_scan?: 'enabled' | 'disabled';
	};
	'codeScanning.updateAlert': {
		owner: string;
		repo: string;
		alert_number: In_alert_number;
		state?: In_code_scanning_alert_set_state;
		dismissed_reason?: In_code_scanning_alert_dismissed_reason;
		dismissed_comment?: In_code_scanning_alert_dismissed_comment;
		create_request?: In_code_scanning_alert_create_request;
		assignees?: In_code_scanning_alert_assignees;
	};
	'codeScanning.updateDefaultSetup': {
		owner: string;
		repo: string;
		state?: 'configured' | 'not-configured';
		runner_type?: 'standard' | 'labeled';
		runner_label?: string | null;
		query_suite?: 'default' | 'extended';
		threat_model?: 'remote' | 'remote_and_local';
		languages?: Array<
			| 'actions'
			| 'c-cpp'
			| 'csharp'
			| 'go'
			| 'java-kotlin'
			| 'javascript-typescript'
			| 'python'
			| 'ruby'
			| 'swift'
		>;
	};
	'codeScanning.uploadSarif': {
		owner: string;
		repo: string;
		commit_sha: In_code_scanning_analysis_commit_sha;
		ref: In_code_scanning_ref_full;
		sarif: In_code_scanning_analysis_sarif_file;
		checkout_uri?: string;
		started_at?: string;
		tool_name?: string;
		validate?: boolean;
	};
	'codeSecurity.attachConfiguration': {
		org: string;
		configuration_id: number | string;
		scope:
			| 'all'
			| 'all_without_configurations'
			| 'public'
			| 'private_or_internal'
			| 'selected';
		selected_repository_ids?: Array<number>;
	};
	'codeSecurity.attachEnterpriseConfiguration': {
		enterprise: string;
		configuration_id: number | string;
		scope: 'all' | 'all_without_configurations';
	};
	'codeSecurity.createConfiguration': {
		org: string;
		name: string;
		description?: string;
		advanced_security?:
			| 'enabled'
			| 'disabled'
			| 'code_security'
			| 'secret_protection';
		code_security?: 'enabled' | 'disabled' | 'not_set';
		dependency_graph?: 'enabled' | 'disabled' | 'not_set';
		dependency_graph_autosubmit_action?: 'enabled' | 'disabled' | 'not_set';
		dependency_graph_autosubmit_action_options?: {
			labeled_runners?: boolean;
		};
		dependabot_alerts?: 'enabled' | 'disabled' | 'not_set';
		dependabot_reachability?: 'enabled' | 'disabled' | 'not_set';
		dependabot_security_updates?: 'enabled' | 'disabled' | 'not_set';
		dependabot_delegated_alert_dismissal?: 'enabled' | 'disabled' | 'not_set';
		code_scanning_options?: In_code_scanning_options;
		code_scanning_default_setup?: 'enabled' | 'disabled' | 'not_set';
		code_scanning_default_setup_options?: In_code_scanning_default_setup_options;
		code_scanning_delegated_alert_dismissal?:
			| 'enabled'
			| 'disabled'
			| 'not_set';
		secret_protection?: 'enabled' | 'disabled' | 'not_set';
		secret_scanning?: 'enabled' | 'disabled' | 'not_set';
		secret_scanning_push_protection?: 'enabled' | 'disabled' | 'not_set';
		secret_scanning_delegated_bypass?: 'enabled' | 'disabled' | 'not_set';
		secret_scanning_delegated_bypass_options?: {
			reviewers?: Array<{
				reviewer_id: number;
				reviewer_type: 'TEAM' | 'ROLE';
				mode?: 'ALWAYS' | 'EXEMPT';
			}>;
		};
		secret_scanning_validity_checks?: 'enabled' | 'disabled' | 'not_set';
		secret_scanning_non_provider_patterns?: 'enabled' | 'disabled' | 'not_set';
		secret_scanning_generic_secrets?: 'enabled' | 'disabled' | 'not_set';
		secret_scanning_generic_secrets_push_protection?:
			| 'enabled'
			| 'disabled'
			| 'not_set';
		secret_scanning_delegated_alert_dismissal?:
			| 'enabled'
			| 'disabled'
			| 'not_set';
		secret_scanning_extended_metadata?: 'enabled' | 'disabled' | 'not_set';
		private_vulnerability_reporting?: 'enabled' | 'disabled' | 'not_set';
		enforcement?: 'enforced' | 'unenforced';
	};
	'codeSecurity.createConfigurationForEnterprise': {
		enterprise: string;
		name: string;
		description?: string;
		advanced_security?:
			| 'enabled'
			| 'disabled'
			| 'code_security'
			| 'secret_protection';
		code_security?: 'enabled' | 'disabled' | 'not_set';
		dependency_graph?: 'enabled' | 'disabled' | 'not_set';
		dependency_graph_autosubmit_action?: 'enabled' | 'disabled' | 'not_set';
		dependency_graph_autosubmit_action_options?: {
			labeled_runners?: boolean;
		};
		dependabot_alerts?: 'enabled' | 'disabled' | 'not_set';
		dependabot_reachability?: 'enabled' | 'disabled' | 'not_set';
		dependabot_security_updates?: 'enabled' | 'disabled' | 'not_set';
		code_scanning_options?: In_code_scanning_options;
		code_scanning_default_setup?: 'enabled' | 'disabled' | 'not_set';
		code_scanning_default_setup_options?: In_code_scanning_default_setup_options;
		code_scanning_delegated_alert_dismissal?:
			| 'enabled'
			| 'disabled'
			| 'not_set';
		secret_protection?: 'enabled' | 'disabled' | 'not_set';
		secret_scanning?: 'enabled' | 'disabled' | 'not_set';
		secret_scanning_push_protection?: 'enabled' | 'disabled' | 'not_set';
		secret_scanning_validity_checks?: 'enabled' | 'disabled' | 'not_set';
		secret_scanning_non_provider_patterns?: 'enabled' | 'disabled' | 'not_set';
		secret_scanning_generic_secrets?: 'enabled' | 'disabled' | 'not_set';
		secret_scanning_generic_secrets_push_protection?:
			| 'enabled'
			| 'disabled'
			| 'not_set';
		secret_scanning_delegated_alert_dismissal?:
			| 'enabled'
			| 'disabled'
			| 'not_set';
		secret_scanning_extended_metadata?: 'enabled' | 'disabled' | 'not_set';
		private_vulnerability_reporting?: 'enabled' | 'disabled' | 'not_set';
		enforcement?: 'enforced' | 'unenforced' | 'enterprise_enforced';
	};
	'codeSecurity.deleteConfiguration': {
		org: string;
		configuration_id: number | string;
	};
	'codeSecurity.deleteConfigurationForEnterprise': {
		enterprise: string;
		configuration_id: number | string;
	};
	'codeSecurity.detachConfiguration': {
		org: string;
		selected_repository_ids: Array<number>;
	};
	'codeSecurity.getConfiguration': {
		org: string;
		configuration_id: number | string;
	};
	'codeSecurity.getConfigurationForRepository': {
		owner: string;
		repo: string;
	};
	'codeSecurity.getConfigurationsForEnterprise': {
		enterprise: string;
		per_page?: number;
		before?: string;
		after?: string;
	};
	'codeSecurity.getConfigurationsForOrg': {
		org: string;
		target_type?: 'global' | 'all';
		per_page?: number;
		before?: string;
		after?: string;
	};
	'codeSecurity.getDefaultConfigurations': {
		org: string;
	};
	'codeSecurity.getDefaultConfigurationsForEnterprise': {
		enterprise: string;
	};
	'codeSecurity.getRepositoriesForConfiguration': {
		org: string;
		configuration_id: number | string;
		per_page?: number;
		before?: string;
		after?: string;
		status?: string;
	};
	'codeSecurity.getRepositoriesForEnterpriseConfiguration': {
		enterprise: string;
		configuration_id: number | string;
		per_page?: number;
		before?: string;
		after?: string;
		status?: string;
	};
	'codeSecurity.getSingleConfigurationForEnterprise': {
		enterprise: string;
		configuration_id: number | string;
	};
	'codeSecurity.setConfigurationAsDefault': {
		org: string;
		configuration_id: number | string;
		default_for_new_repos?: 'all' | 'none' | 'private_and_internal' | 'public';
	};
	'codeSecurity.setConfigurationAsDefaultForEnterprise': {
		enterprise: string;
		configuration_id: number | string;
		default_for_new_repos?: 'all' | 'none' | 'private_and_internal' | 'public';
	};
	'codeSecurity.updateConfiguration': {
		org: string;
		configuration_id: number | string;
		name?: string;
		description?: string;
		advanced_security?:
			| 'enabled'
			| 'disabled'
			| 'code_security'
			| 'secret_protection';
		code_security?: 'enabled' | 'disabled' | 'not_set';
		dependency_graph?: 'enabled' | 'disabled' | 'not_set';
		dependency_graph_autosubmit_action?: 'enabled' | 'disabled' | 'not_set';
		dependency_graph_autosubmit_action_options?: {
			labeled_runners?: boolean;
		};
		dependabot_alerts?: 'enabled' | 'disabled' | 'not_set';
		dependabot_reachability?: 'enabled' | 'disabled' | 'not_set';
		dependabot_security_updates?: 'enabled' | 'disabled' | 'not_set';
		dependabot_delegated_alert_dismissal?: 'enabled' | 'disabled' | 'not_set';
		code_scanning_default_setup?: 'enabled' | 'disabled' | 'not_set';
		code_scanning_default_setup_options?: In_code_scanning_default_setup_options;
		code_scanning_options?: In_code_scanning_options;
		code_scanning_delegated_alert_dismissal?:
			| 'enabled'
			| 'disabled'
			| 'not_set';
		secret_protection?: 'enabled' | 'disabled' | 'not_set';
		secret_scanning?: 'enabled' | 'disabled' | 'not_set';
		secret_scanning_push_protection?: 'enabled' | 'disabled' | 'not_set';
		secret_scanning_delegated_bypass?: 'enabled' | 'disabled' | 'not_set';
		secret_scanning_delegated_bypass_options?: {
			reviewers?: Array<{
				reviewer_id: number;
				reviewer_type: 'TEAM' | 'ROLE';
				mode?: 'ALWAYS' | 'EXEMPT';
			}>;
		};
		secret_scanning_validity_checks?: 'enabled' | 'disabled' | 'not_set';
		secret_scanning_non_provider_patterns?: 'enabled' | 'disabled' | 'not_set';
		secret_scanning_generic_secrets?: 'enabled' | 'disabled' | 'not_set';
		secret_scanning_generic_secrets_push_protection?:
			| 'enabled'
			| 'disabled'
			| 'not_set';
		secret_scanning_delegated_alert_dismissal?:
			| 'enabled'
			| 'disabled'
			| 'not_set';
		secret_scanning_extended_metadata?: 'enabled' | 'disabled' | 'not_set';
		private_vulnerability_reporting?: 'enabled' | 'disabled' | 'not_set';
		enforcement?: 'enforced' | 'unenforced';
	};
	'codeSecurity.updateEnterpriseConfiguration': {
		enterprise: string;
		configuration_id: number | string;
		name?: string;
		description?: string;
		advanced_security?:
			| 'enabled'
			| 'disabled'
			| 'code_security'
			| 'secret_protection';
		code_security?: 'enabled' | 'disabled' | 'not_set';
		dependency_graph?: 'enabled' | 'disabled' | 'not_set';
		dependency_graph_autosubmit_action?: 'enabled' | 'disabled' | 'not_set';
		dependency_graph_autosubmit_action_options?: {
			labeled_runners?: boolean;
		};
		dependabot_alerts?: 'enabled' | 'disabled' | 'not_set';
		dependabot_reachability?: 'enabled' | 'disabled' | 'not_set';
		dependabot_security_updates?: 'enabled' | 'disabled' | 'not_set';
		code_scanning_default_setup?: 'enabled' | 'disabled' | 'not_set';
		code_scanning_default_setup_options?: In_code_scanning_default_setup_options;
		code_scanning_options?: In_code_scanning_options;
		code_scanning_delegated_alert_dismissal?:
			| 'enabled'
			| 'disabled'
			| 'not_set';
		secret_protection?: 'enabled' | 'disabled' | 'not_set';
		secret_scanning?: 'enabled' | 'disabled' | 'not_set';
		secret_scanning_push_protection?: 'enabled' | 'disabled' | 'not_set';
		secret_scanning_validity_checks?: 'enabled' | 'disabled' | 'not_set';
		secret_scanning_non_provider_patterns?: 'enabled' | 'disabled' | 'not_set';
		secret_scanning_generic_secrets?: 'enabled' | 'disabled' | 'not_set';
		secret_scanning_generic_secrets_push_protection?:
			| 'enabled'
			| 'disabled'
			| 'not_set';
		secret_scanning_delegated_alert_dismissal?:
			| 'enabled'
			| 'disabled'
			| 'not_set';
		secret_scanning_extended_metadata?: 'enabled' | 'disabled' | 'not_set';
		private_vulnerability_reporting?: 'enabled' | 'disabled' | 'not_set';
		enforcement?: 'enforced' | 'unenforced' | 'enterprise_enforced';
	};
	'codesOfConduct.getAllCodesOfConduct': Record<string, unknown>;
	'codesOfConduct.getConductCode': {
		key: string;
	};
	'codespaces.addRepositoryForSecretForAuthenticatedUser': {
		secret_name: string;
		repository_id: number | string;
	};
	'codespaces.addSelectedRepoToOrgSecret': {
		org: string;
		secret_name: string;
		repository_id: number | string;
	};
	'codespaces.checkPermissionsForDevcontainer': {
		owner: string;
		repo: string;
		ref: string;
		devcontainer_path: string;
	};
	'codespaces.codespaceMachinesForAuthenticatedUser': {
		codespace_name: string;
	};
	'codespaces.createForAuthenticatedUser': {
		repository_id?: number;
		ref?: string;
		location?: string;
		geo?: 'EuropeWest' | 'SoutheastAsia' | 'UsEast' | 'UsWest';
		client_ip?: string;
		machine?: string;
		devcontainer_path?: string;
		multi_repo_permissions_opt_out?: boolean;
		working_directory?: string;
		idle_timeout_minutes?: number;
		display_name?: string;
		retention_period_minutes?: number;
		pull_request?: {
			pull_request_number: number;
			repository_id: number;
		};
	};
	'codespaces.createOrUpdateOrgSecret': {
		org: string;
		secret_name: string;
		encrypted_value?: string;
		key_id?: string;
		visibility: 'all' | 'private' | 'selected';
		selected_repository_ids?: Array<number>;
	};
	'codespaces.createOrUpdateRepoSecret': {
		owner: string;
		repo: string;
		secret_name: string;
		encrypted_value?: string;
		key_id?: string;
	};
	'codespaces.createOrUpdateSecretForAuthenticatedUser': {
		secret_name: string;
		encrypted_value?: string;
		key_id: string;
		selected_repository_ids?: Array<number | string>;
	};
	'codespaces.createWithPrForAuthenticatedUser': {
		owner: string;
		repo: string;
		pull_number: number | string;
		location?: string;
		geo?: 'EuropeWest' | 'SoutheastAsia' | 'UsEast' | 'UsWest';
		client_ip?: string;
		machine?: string;
		devcontainer_path?: string;
		multi_repo_permissions_opt_out?: boolean;
		working_directory?: string;
		idle_timeout_minutes?: number;
		display_name?: string;
		retention_period_minutes?: number;
	};
	'codespaces.createWithRepoForAuthenticatedUser': {
		owner: string;
		repo: string;
		ref?: string;
		location?: string;
		geo?: 'EuropeWest' | 'SoutheastAsia' | 'UsEast' | 'UsWest';
		client_ip?: string;
		machine?: string;
		devcontainer_path?: string;
		multi_repo_permissions_opt_out?: boolean;
		working_directory?: string;
		idle_timeout_minutes?: number;
		display_name?: string;
		retention_period_minutes?: number;
	};
	'codespaces.deleteForAuthenticatedUser': {
		codespace_name: string;
	};
	'codespaces.deleteFromOrganization': {
		org: string;
		username: string;
		codespace_name: string;
	};
	'codespaces.deleteOrgSecret': {
		org: string;
		secret_name: string;
	};
	'codespaces.deleteRepoSecret': {
		owner: string;
		repo: string;
		secret_name: string;
	};
	'codespaces.deleteSecretForAuthenticatedUser': {
		secret_name: string;
	};
	'codespaces.exportForAuthenticatedUser': {
		codespace_name: string;
	};
	'codespaces.getCodespacesForUserInOrg': {
		per_page?: number;
		page?: number;
		org: string;
		username: string;
	};
	'codespaces.getExportDetailsForAuthenticatedUser': {
		codespace_name: string;
		export_id: string;
	};
	'codespaces.getForAuthenticatedUser': {
		codespace_name: string;
	};
	'codespaces.getOrgPublicKey': {
		org: string;
	};
	'codespaces.getOrgSecret': {
		org: string;
		secret_name: string;
	};
	'codespaces.getPublicKeyForAuthenticatedUser': Record<string, unknown>;
	'codespaces.getRepoPublicKey': {
		owner: string;
		repo: string;
	};
	'codespaces.getRepoSecret': {
		owner: string;
		repo: string;
		secret_name: string;
	};
	'codespaces.getSecretForAuthenticatedUser': {
		secret_name: string;
	};
	'codespaces.listDevcontainersInRepositoryForAuthenticatedUser': {
		per_page?: number;
		page?: number;
		owner: string;
		repo: string;
	};
	'codespaces.listForAuthenticatedUser': {
		per_page?: number;
		page?: number;
		repository_id?: number;
	};
	'codespaces.listInOrganization': {
		per_page?: number;
		page?: number;
		org: string;
	};
	'codespaces.listInRepositoryForAuthenticatedUser': {
		per_page?: number;
		page?: number;
		owner: string;
		repo: string;
	};
	'codespaces.listOrgSecrets': {
		org: string;
		per_page?: number;
		page?: number;
	};
	'codespaces.listRepoSecrets': {
		owner: string;
		repo: string;
		per_page?: number;
		page?: number;
	};
	'codespaces.listRepositoriesForSecretForAuthenticatedUser': {
		secret_name: string;
	};
	'codespaces.listSecretsForAuthenticatedUser': {
		per_page?: number;
		page?: number;
	};
	'codespaces.listSelectedReposForOrgSecret': {
		org: string;
		secret_name: string;
		page?: number;
		per_page?: number;
	};
	'codespaces.preFlightWithRepoForAuthenticatedUser': {
		owner: string;
		repo: string;
		ref?: string;
		client_ip?: string;
	};
	'codespaces.publishForAuthenticatedUser': {
		codespace_name: string;
		name?: string;
		private?: boolean;
	};
	'codespaces.removeRepositoryForSecretForAuthenticatedUser': {
		secret_name: string;
		repository_id: number | string;
	};
	'codespaces.removeSelectedRepoFromOrgSecret': {
		org: string;
		secret_name: string;
		repository_id: number | string;
	};
	'codespaces.repoMachinesForAuthenticatedUser': {
		owner: string;
		repo: string;
		location?: string;
		client_ip?: string;
		ref?: string;
	};
	'codespaces.setRepositoriesForSecretForAuthenticatedUser': {
		secret_name: string;
		selected_repository_ids: Array<number>;
	};
	'codespaces.setSelectedReposForOrgSecret': {
		org: string;
		secret_name: string;
		selected_repository_ids: Array<number>;
	};
	'codespaces.startForAuthenticatedUser': {
		codespace_name: string;
	};
	'codespaces.stopForAuthenticatedUser': {
		codespace_name: string;
	};
	'codespaces.stopInOrganization': {
		org: string;
		username: string;
		codespace_name: string;
	};
	'codespaces.updateForAuthenticatedUser': {
		codespace_name: string;
		machine?: string;
		display_name?: string;
		recent_folders?: Array<string>;
	};
	'copilot.addCopilotSeatsForTeams': {
		org: string;
		selected_teams: Array<string>;
	};
	'copilot.addCopilotSeatsForUsers': {
		org: string;
		selected_usernames: Array<string>;
	};
	'copilot.addOrganizationsToEnterpriseCodingAgentPolicy': {
		enterprise: string;
		organizations?: Array<string>;
		custom_properties?: Array<{
			property_name: string;
			values: Array<string>;
		}>;
	};
	'copilot.cancelCopilotSeatAssignmentForTeams': {
		org: string;
		selected_teams: Array<string>;
	};
	'copilot.cancelCopilotSeatAssignmentForUsers': {
		org: string;
		selected_usernames: Array<string>;
	};
	'copilot.copilotContentExclusionForOrganization': {
		org: string;
	};
	'copilot.copilotEnterpriseOneDayUsageMetrics': {
		enterprise: string;
		day: string;
	};
	'copilot.copilotEnterpriseReposOneDayReport': {
		enterprise: string;
		day: string;
	};
	'copilot.copilotEnterpriseUsageMetrics': {
		enterprise: string;
	};
	'copilot.copilotEnterpriseUserTeamsOneDayReport': {
		enterprise: string;
		day: string;
	};
	'copilot.copilotOrganizationOneDayUsageMetrics': {
		org: string;
		day: string;
	};
	'copilot.copilotOrganizationReposOneDayReport': {
		org: string;
		day: string;
	};
	'copilot.copilotOrganizationUsageMetrics': {
		org: string;
	};
	'copilot.copilotOrganizationUserTeamsOneDayReport': {
		org: string;
		day: string;
	};
	'copilot.copilotOrganizationUsersOneDayUsageMetrics': {
		org: string;
		day: string;
	};
	'copilot.copilotOrganizationUsersUsageMetrics': {
		org: string;
	};
	'copilot.copilotUsersOneDayUsageMetrics': {
		enterprise: string;
		day: string;
	};
	'copilot.copilotUsersUsageMetrics': {
		enterprise: string;
	};
	'copilot.deleteCopilotTeamCustomizations': {
		org: string;
		team_slug: string;
	};
	'copilot.disableCopilotCodingAgentForRepositoryInOrganization': {
		org: string;
		repository_id: number | string;
	};
	'copilot.enableCopilotCodingAgentForRepositoryInOrganization': {
		org: string;
		repository_id: number | string;
	};
	'copilot.getCopilotCloudAgentConfiguration': {
		owner: string;
		repo: string;
	};
	'copilot.getCopilotCodingAgentPermissionsOrganization': {
		org: string;
	};
	'copilot.getCopilotOrganizationDetails': {
		org: string;
	};
	'copilot.getCopilotSeatDetailsForUser': {
		org: string;
		username: string;
	};
	'copilot.getCopilotTeamCustomizations': {
		org: string;
		team_slug: string;
	};
	'copilot.getEnterpriseCodeReviewPolicy': {
		enterprise: string;
	};
	'copilot.getOrganizationCodeReviewPolicy': {
		org: string;
	};
	'copilot.getOrganizationCodeReviewRunner': {
		org: string;
	};
	'copilot.getOrganizationCodeReviewSettings': {
		org: string;
	};
	'copilot.getRepositoryCodeReviewSettings': {
		owner: string;
		repo: string;
	};
	'copilot.listCopilotCodingAgentSelectedRepositoriesForOrganization': {
		org: string;
		per_page?: number;
		page?: number;
	};
	'copilot.listCopilotSeats': {
		org: string;
		page?: number;
		per_page?: number;
	};
	'copilot.removeOrganizationsFromEnterpriseCodingAgentPolicy': {
		enterprise: string;
		organizations?: Array<string>;
		custom_properties?: Array<{
			property_name: string;
			values: Array<string>;
		}>;
	};
	'copilot.setCopilotCodingAgentPermissionsOrganization': {
		org: string;
		enabled_repositories: 'all' | 'selected' | 'none';
	};
	'copilot.setCopilotCodingAgentSelectedRepositoriesForOrganization': {
		org: string;
		selected_repository_ids: Array<number>;
	};
	'copilot.setCopilotContentExclusionForOrganization': {
		org: string;
	};
	'copilot.setCopilotTeamCustomizations': {
		org: string;
		team_slug: string;
		pluginAssignments?: Record<
			string,
			{
				state?: 'defaultEnabled';
			}
		>;
		extraKnownMarketplaces?: Record<string, Record<string, unknown>>;
	};
	'copilot.setEnterpriseCodeReviewPolicy': {
		enterprise: string;
		policy_state:
			| 'enabled_for_all_organizations'
			| 'disabled_for_all_organizations'
			| 'configured_by_organization_admins';
	};
	'copilot.setEnterpriseCodingAgentPolicy': {
		enterprise: string;
		policy_state:
			| 'enabled_for_all_orgs'
			| 'disabled_for_all_orgs'
			| 'enabled_for_selected_orgs'
			| 'configured_by_org_admins';
	};
	'copilot.setOrganizationCodeReviewPolicy': {
		org: string;
		state: 'enabled' | 'disabled';
	};
	'copilot.setOrganizationCodeReviewRunner': {
		org: string;
		runner_type: 'standard' | 'labeled';
		runner_labels?: Array<string> | null;
		runner_group_name?: string | null;
		allow_repository_customization?: boolean;
	};
	'copilot.updateOrganizationCodeReviewSettings': {
		org: string;
		default_review_effort?: string;
	};
	'copilot.updateRepositoryCodeReviewSettings': {
		owner: string;
		repo: string;
		review_effort?: string;
		severity_filter?: 'no_filter' | 'low' | 'low_and_medium';
		custom_instructions_enabled?: boolean;
		mcp_enabled?: boolean;
		cross_repo_context_enabled?: boolean;
	};
	'copilotSpaces.addCollaboratorForOrg': {
		org: string;
		space_number: number | string;
		actor_type: 'User' | 'Team';
		actor_identifier: string;
		role: 'reader' | 'writer' | 'admin';
	};
	'copilotSpaces.addCollaboratorForUser': {
		username: string;
		space_number: number | string;
		actor_type: 'User' | 'Team';
		actor_identifier: string;
		role: 'reader' | 'writer' | 'admin';
	};
	'copilotSpaces.createForOrg': {
		org: string;
		name: string;
		description?: string;
		general_instructions?: string;
		base_role?: 'reader' | 'writer' | 'admin' | 'no_access';
		resources_attributes?: Array<{
			resource_type?:
				| 'repository'
				| 'github_file'
				| 'free_text'
				| 'github_issue'
				| 'github_pull_request'
				| 'media_content'
				| 'uploaded_text_file';
			metadata?: {
				repository_id?: number;
				file_path?: string;
				text?: string;
				name?: string;
				number?: number;
			};
		}>;
	};
	'copilotSpaces.createForUser': {
		username: string;
		name: string;
		description?: string;
		general_instructions?: string;
		base_role?: 'reader' | 'no_access';
		resources_attributes?: Array<{
			resource_type?:
				| 'repository'
				| 'github_file'
				| 'free_text'
				| 'github_issue'
				| 'github_pull_request'
				| 'media_content'
				| 'uploaded_text_file';
			metadata?: {
				repository_id?: number;
				file_path?: string;
				text?: string;
				name?: string;
				number?: number;
			};
		}>;
	};
	'copilotSpaces.createResourceForOrg': {
		org: string;
		space_number: number | string;
		resource_type:
			| 'repository'
			| 'github_file'
			| 'free_text'
			| 'github_issue'
			| 'github_pull_request';
		metadata: Record<string, unknown>;
	};
	'copilotSpaces.createResourceForUser': {
		username: string;
		space_number: number | string;
		resource_type:
			| 'repository'
			| 'github_file'
			| 'free_text'
			| 'github_issue'
			| 'github_pull_request';
		metadata: Record<string, unknown>;
	};
	'copilotSpaces.deleteForOrg': {
		org: string;
		space_number: number | string;
	};
	'copilotSpaces.deleteForUser': {
		username: string;
		space_number: number | string;
	};
	'copilotSpaces.deleteResourceForOrg': {
		org: string;
		space_number: number | string;
		space_resource_id: number | string;
	};
	'copilotSpaces.deleteResourceForUser': {
		username: string;
		space_number: number | string;
		space_resource_id: number | string;
	};
	'copilotSpaces.getForOrg': {
		org: string;
		space_number: number | string;
	};
	'copilotSpaces.getForUser': {
		username: string;
		space_number: number | string;
	};
	'copilotSpaces.getResourceForOrg': {
		org: string;
		space_number: number | string;
		space_resource_id: number | string;
	};
	'copilotSpaces.getResourceForUser': {
		username: string;
		space_number: number | string;
		space_resource_id: number | string;
	};
	'copilotSpaces.listCollaboratorsForOrg': {
		org: string;
		space_number: number | string;
	};
	'copilotSpaces.listCollaboratorsForUser': {
		username: string;
		space_number: number | string;
	};
	'copilotSpaces.listForOrg': {
		org: string;
		per_page?: number;
		before?: string;
		after?: string;
	};
	'copilotSpaces.listForUser': {
		username: string;
		per_page?: number;
		before?: string;
		after?: string;
	};
	'copilotSpaces.listResourcesForOrg': {
		org: string;
		space_number: number | string;
	};
	'copilotSpaces.listResourcesForUser': {
		username: string;
		space_number: number | string;
	};
	'copilotSpaces.removeCollaboratorForOrg': {
		org: string;
		space_number: number | string;
		actor_type: 'User' | 'Team';
		actor_identifier: string;
	};
	'copilotSpaces.removeCollaboratorForUser': {
		username: string;
		space_number: number | string;
		actor_type: 'User' | 'Team';
		actor_identifier: string;
	};
	'copilotSpaces.updateCollaboratorForOrg': {
		org: string;
		space_number: number | string;
		actor_type: 'User' | 'Team';
		actor_identifier: string;
		role: 'reader' | 'writer' | 'admin' | 'no_access';
	};
	'copilotSpaces.updateCollaboratorForUser': {
		username: string;
		space_number: number | string;
		actor_type: 'User' | 'Team';
		actor_identifier: string;
		role: 'reader' | 'writer' | 'admin' | 'no_access';
	};
	'copilotSpaces.updateForOrg': {
		org: string;
		space_number: number | string;
		name?: string;
		description?: string;
		general_instructions?: string;
		base_role?: 'reader' | 'writer' | 'admin' | 'no_access';
		resources_attributes?: Array<{
			resource_type?:
				| 'repository'
				| 'github_file'
				| 'free_text'
				| 'github_issue'
				| 'github_pull_request'
				| 'media_content'
				| 'uploaded_text_file';
			metadata?: {
				repository_id?: number;
				file_path?: string;
				text?: string;
				name?: string;
				number?: number;
			};
		}>;
	};
	'copilotSpaces.updateForUser': {
		username: string;
		space_number: number | string;
		name?: string;
		description?: string;
		general_instructions?: string;
		base_role?: 'reader' | 'no_access';
		resources_attributes?: Array<{
			resource_type?:
				| 'repository'
				| 'github_file'
				| 'free_text'
				| 'github_issue'
				| 'github_pull_request'
				| 'media_content'
				| 'uploaded_text_file';
			metadata?: {
				repository_id?: number;
				file_path?: string;
				text?: string;
				name?: string;
				number?: number;
			};
		}>;
	};
	'copilotSpaces.updateResourceForOrg': {
		org: string;
		space_number: number | string;
		space_resource_id: number | string;
		metadata?: Record<string, unknown>;
	};
	'copilotSpaces.updateResourceForUser': {
		username: string;
		space_number: number | string;
		space_resource_id: number | string;
		metadata?: Record<string, unknown>;
	};
	'credentials.revoke': {
		credentials: Array<string>;
	};
	'dependabot.addSelectedRepoToOrgSecret': {
		org: string;
		secret_name: string;
		repository_id: number | string;
	};
	'dependabot.createOrUpdateOrgSecret': {
		org: string;
		secret_name: string;
		encrypted_value?: string;
		key_id?: string;
		visibility: 'all' | 'private' | 'selected';
		selected_repository_ids?: Array<number | string>;
	};
	'dependabot.createOrUpdateRepoSecret': {
		owner: string;
		repo: string;
		secret_name: string;
		encrypted_value?: string;
		key_id?: string;
	};
	'dependabot.deleteOrgSecret': {
		org: string;
		secret_name: string;
	};
	'dependabot.deleteRepoSecret': {
		owner: string;
		repo: string;
		secret_name: string;
	};
	'dependabot.getAlert': {
		owner: string;
		repo: string;
		alert_number: In_alert_number;
	};
	'dependabot.getOrgPublicKey': {
		org: string;
	};
	'dependabot.getOrgSecret': {
		org: string;
		secret_name: string;
	};
	'dependabot.getRepoPublicKey': {
		owner: string;
		repo: string;
	};
	'dependabot.getRepoSecret': {
		owner: string;
		repo: string;
		secret_name: string;
	};
	'dependabot.getRepositoryRunnerSettings': {
		owner: string;
		repo: string;
	};
	'dependabot.listAlertsForEnterprise': {
		enterprise: string;
		classification?: string;
		state?: string;
		severity?: string;
		ecosystem?: string;
		package?: string;
		epss_percentage?: string;
		has?: string | Array<'patch'>;
		assignee?: string;
		scope?: 'development' | 'runtime';
		relationship?: string;
		sort?: 'created' | 'updated' | 'epss_percentage';
		direction?: 'asc' | 'desc';
		before?: string;
		after?: string;
		per_page?: number;
	};
	'dependabot.listAlertsForOrg': {
		org: string;
		classification?: string;
		state?: string;
		severity?: string;
		ecosystem?: string;
		package?: string;
		epss_percentage?: string;
		artifact_registry_url?: string;
		artifact_registry?: string;
		has?: string | Array<'patch' | 'deployment'>;
		assignee?: string;
		runtime_risk?: string;
		scope?: 'development' | 'runtime';
		relationship?: string;
		sort?: 'created' | 'updated' | 'epss_percentage';
		direction?: 'asc' | 'desc';
		before?: string;
		after?: string;
		per_page?: number;
	};
	'dependabot.listAlertsForRepo': {
		owner: string;
		repo: string;
		classification?: string;
		state?: string;
		severity?: string;
		ecosystem?: string;
		package?: string;
		manifest?: string;
		epss_percentage?: string;
		has?: string | Array<'patch'>;
		assignee?: string;
		scope?: 'development' | 'runtime';
		relationship?: string;
		sort?: 'created' | 'updated' | 'epss_percentage';
		direction?: 'asc' | 'desc';
		before?: string;
		after?: string;
		per_page?: number;
	};
	'dependabot.listOrgSecrets': {
		org: string;
		per_page?: number;
		page?: number;
	};
	'dependabot.listRepoSecrets': {
		owner: string;
		repo: string;
		per_page?: number;
		page?: number;
	};
	'dependabot.listSelectedReposForOrgSecret': {
		org: string;
		secret_name: string;
		page?: number;
		per_page?: number;
	};
	'dependabot.removeSelectedRepoFromOrgSecret': {
		org: string;
		secret_name: string;
		repository_id: number | string;
	};
	'dependabot.repositoryAccessForEnterprise': {
		enterprise: string;
		page?: number;
		per_page?: number;
	};
	'dependabot.repositoryAccessForOrg': {
		org: string;
		page?: number;
		per_page?: number;
	};
	'dependabot.setRepositoryAccessDefaultLevel': {
		org: string;
		default_level: 'public' | 'internal';
	};
	'dependabot.setRepositoryAccessDefaultLevelForEnterprise': {
		enterprise: string;
		default_level: 'public' | 'internal';
	};
	'dependabot.setRepositoryRunnerSettings': {
		owner: string;
		repo: string;
		runner_type: 'standard' | 'labeled';
		runner_labels?: Array<string>;
		runner_group?: string | null;
	};
	'dependabot.setSelectedReposForOrgSecret': {
		org: string;
		secret_name: string;
		selected_repository_ids: Array<number>;
	};
	'dependabot.updateAlert': {
		owner: string;
		repo: string;
		alert_number: In_alert_number;
		state?: 'dismissed' | 'open';
		dismissed_reason?:
			| 'fix_started'
			| 'inaccurate'
			| 'no_bandwidth'
			| 'not_used'
			| 'tolerable_risk';
		dismissed_comment?: string;
		assignees?: Array<string>;
		agent_assignment?: {
			custom_instructions?: string;
			custom_agent?: string;
			model?: string;
		};
	};
	'dependabot.updateRepositoryAccessForEnterprise': {
		enterprise: string;
		repository_ids_to_add?: Array<number>;
		repository_ids_to_remove?: Array<number>;
	};
	'dependabot.updateRepositoryAccessForOrg': {
		org: string;
		repository_ids_to_add?: Array<number>;
		repository_ids_to_remove?: Array<number>;
	};
	'dependencyGraph.createRepositorySnapshot': {
		owner: string;
		repo: string;
		version: number;
		job: {
			id: string;
			correlator: string;
			html_url?: string;
		};
		sha: string;
		ref: string;
		detector: {
			name: string;
			version: string;
			url: string;
		};
		metadata?: In_metadata;
		manifests?: Record<string, In_manifest>;
		scanned: string;
	};
	'dependencyGraph.diffRange': {
		owner: string;
		repo: string;
		basehead: string;
		name?: string;
	};
	'dependencyGraph.fetchSbomReport': {
		owner: string;
		repo: string;
		sbom_uuid: string;
	};
	'dependencyGraph.generateSbomReport': {
		owner: string;
		repo: string;
	};
	'emojis.get': Record<string, unknown>;
	'gists.checkIsStarred': {
		gist_id: string;
	};
	'gists.create': {
		description?: string;
		files: Record<
			string,
			{
				content: string;
			}
		>;
		public?: boolean | ('true' | 'false');
	};
	'gists.createComment': {
		gist_id: string;
		body: string;
	};
	'gists.delete': {
		gist_id: string;
	};
	'gists.deleteComment': {
		gist_id: string;
		comment_id: number | string;
	};
	'gists.fork': {
		gist_id: string;
	};
	'gists.get': {
		gist_id: string;
	};
	'gists.getComment': {
		gist_id: string;
		comment_id: number | string;
	};
	'gists.getRevision': {
		gist_id: string;
		sha: string;
	};
	'gists.list': {
		since?: string;
		per_page?: number;
		page?: number;
	};
	'gists.listComments': {
		gist_id: string;
		per_page?: number;
		page?: number;
	};
	'gists.listCommits': {
		gist_id: string;
		per_page?: number;
		page?: number;
	};
	'gists.listForUser': {
		username: string;
		since?: string;
		per_page?: number;
		page?: number;
	};
	'gists.listForks': {
		gist_id: string;
		per_page?: number;
		page?: number;
	};
	'gists.listPublic': {
		since?: string;
		per_page?: number;
		page?: number;
	};
	'gists.listStarred': {
		since?: string;
		per_page?: number;
		page?: number;
	};
	'gists.star': {
		gist_id: string;
	};
	'gists.unstar': {
		gist_id: string;
	};
	'gists.update': {
		gist_id: string;
		description?: string;
		files?: Record<
			string,
			{
				content?: string;
				filename?: string | null;
			} | null
		>;
	};
	'gists.updateComment': {
		gist_id: string;
		comment_id: number | string;
		body: string;
	};
	'git.createBlob': {
		owner: string;
		repo: string;
		content: string;
		encoding?: string;
	};
	'git.createCommit': {
		owner: string;
		repo: string;
		message: string;
		tree: string;
		parents?: Array<string>;
		author?: {
			name: string;
			email: string;
			date?: string;
		};
		committer?: {
			name?: string;
			email?: string;
			date?: string;
		};
		signature?: string;
	};
	'git.createRef': {
		owner: string;
		repo: string;
		ref: string;
		sha: string;
	};
	'git.createTag': {
		owner: string;
		repo: string;
		tag: string;
		message: string;
		object: string;
		type: 'commit' | 'tree' | 'blob';
		tagger?: {
			name: string;
			email: string;
			date?: string;
		};
	};
	'git.createTree': {
		owner: string;
		repo: string;
		tree: Array<{
			path?: string;
			mode?: '100644' | '100755' | '040000' | '160000' | '120000';
			type?: 'blob' | 'tree' | 'commit';
			sha?: string | null;
			content?: string;
		}>;
		base_tree?: string;
	};
	'git.deleteRef': {
		owner: string;
		repo: string;
		ref: string;
	};
	'git.getBlob': {
		owner: string;
		repo: string;
		file_sha: string;
	};
	'git.getCommit': {
		owner: string;
		repo: string;
		commit_sha: string;
	};
	'git.getRef': {
		owner: string;
		repo: string;
		ref: string;
	};
	'git.getTag': {
		owner: string;
		repo: string;
		tag_sha: string;
	};
	'git.getTree': {
		owner: string;
		repo: string;
		tree_sha: string;
		recursive?: string;
	};
	'git.listMatchingRefs': {
		owner: string;
		repo: string;
		ref: string;
	};
	'git.updateRef': {
		owner: string;
		repo: string;
		ref: string;
		sha: string;
		force?: boolean;
	};
	'gitignore.getAllTemplates': Record<string, unknown>;
	'gitignore.getTemplate': {
		name: string;
	};
	'hostedCompute.createNetworkConfigurationForOrg': {
		org: string;
		name: string;
		compute_service?: 'none' | 'actions';
		network_settings_ids: Array<string>;
		failover_network_settings_ids?: Array<string>;
		failover_network_enabled?: boolean;
	};
	'hostedCompute.deleteNetworkConfigurationFromOrg': {
		org: string;
		network_configuration_id: string;
	};
	'hostedCompute.getNetworkConfigurationForOrg': {
		org: string;
		network_configuration_id: string;
	};
	'hostedCompute.getNetworkSettingsForOrg': {
		org: string;
		network_settings_id: string;
	};
	'hostedCompute.listNetworkConfigurationsForOrg': {
		org: string;
		per_page?: number;
		page?: number;
	};
	'hostedCompute.updateNetworkConfigurationForOrg': {
		org: string;
		network_configuration_id: string;
		name?: string;
		compute_service?: 'none' | 'actions';
		network_settings_ids?: Array<string>;
		failover_network_settings_ids?: Array<string>;
		failover_network_enabled?: boolean;
	};
	'interactions.getPullRequestBypassListForRepo': {
		owner: string;
		repo: string;
	};
	'interactions.getPullRequestCreationCapForOrg': {
		org: string;
	};
	'interactions.getPullRequestCreationCapForRepo': {
		owner: string;
		repo: string;
	};
	'interactions.getRestrictionsForAuthenticatedUser': Record<string, unknown>;
	'interactions.getRestrictionsForOrg': {
		org: string;
	};
	'interactions.getRestrictionsForRepo': {
		owner: string;
		repo: string;
	};
	'interactions.removePullRequestBypassListForRepo': {
		owner: string;
		repo: string;
		users: Array<string>;
	};
	'interactions.removeRestrictionsForAuthenticatedUser': Record<
		string,
		unknown
	>;
	'interactions.removeRestrictionsForOrg': {
		org: string;
	};
	'interactions.removeRestrictionsForRepo': {
		owner: string;
		repo: string;
	};
	'interactions.setPullRequestBypassListForRepo': {
		owner: string;
		repo: string;
		users: Array<string>;
	};
	'interactions.setRestrictionsForAuthenticatedUser': {
		limit: In_interaction_group;
		expiry?: In_interaction_expiry;
	};
	'interactions.setRestrictionsForOrg': {
		org: string;
		limit: In_interaction_group;
		expiry?: In_interaction_expiry;
	};
	'interactions.setRestrictionsForRepo': {
		owner: string;
		repo: string;
		limit: In_interaction_group;
		expiry?: In_interaction_expiry;
	};
	'interactions.updatePullRequestCreationCapForOrg': {
		org: string;
		enabled: boolean;
		max_open_pull_requests?: number;
		include_drafts?: boolean;
	};
	'interactions.updatePullRequestCreationCapForRepo': {
		owner: string;
		repo: string;
		enabled: boolean;
		max_open_pull_requests?: number;
		include_drafts?: boolean;
	};
	'issues.addAssignees': {
		owner: string;
		repo: string;
		issue_number: number | string;
		assignees?: Array<
			| string
			| {
					login: string;
					rationale?: string;
					suggest?: boolean;
					confidence?: 'low' | 'medium' | 'high';
			  }
		>;
	};
	'issues.addBlockedByDependency': {
		owner: string;
		repo: string;
		issue_number: number | string;
		issue_id: number;
	};
	'issues.addIssueFieldValues': {
		owner: string;
		repo: string;
		issue_number: number | string;
		issue_field_values?: Array<{
			field_id: number;
			value: string | number | Array<string>;
		}>;
	};
	'issues.addLabels': {
		owner: string;
		repo: string;
		issue_number: number | string;
		labels?: Array<
			| string
			| {
					name: string;
					rationale?: string;
					suggest?: boolean;
					confidence?: 'low' | 'medium' | 'high';
			  }
		>;
	};
	'issues.addRelatesTo': {
		owner: string;
		repo: string;
		issue_number: number | string;
		issue_id: number;
	};
	'issues.addSubIssue': {
		owner: string;
		repo: string;
		issue_number: number | string;
		sub_issue_id: number;
		replace_parent?: boolean;
	};
	'issues.approveSuggestion': {
		owner: string;
		repo: string;
		issue_number: number | string;
		suggestion_id: number | string;
	};
	'issues.checkUserCanBeAssigned': {
		owner: string;
		repo: string;
		assignee: string;
	};
	'issues.checkUserCanBeAssignedToIssue': {
		owner: string;
		repo: string;
		issue_number: number | string;
		assignee: string;
	};
	'issues.createIssueArtifact': {
		owner: string;
		repo: string;
		issue_number: number | string;
		type?: 'generic' | 'link' | 'plan' | 'embedded_html';
		name: string;
		body: string;
	};
	'issues.createLabel': {
		owner: string;
		repo: string;
		name: string;
		color?: string;
		description?: string;
	};
	'issues.createMilestone': {
		owner: string;
		repo: string;
		title: string;
		state?: 'open' | 'closed';
		description?: string;
		due_on?: string;
	};
	'issues.deleteIssueArtifact': {
		owner: string;
		repo: string;
		issue_number: number | string;
		artifact_number: number | string;
	};
	'issues.deleteIssueFieldValue': {
		owner: string;
		repo: string;
		issue_number: number | string;
		issue_field_id: number | string;
	};
	'issues.deleteLabel': {
		owner: string;
		repo: string;
		name: string;
	};
	'issues.deleteMilestone': {
		owner: string;
		repo: string;
		milestone_number: number | string;
	};
	'issues.dismissSuggestion': {
		owner: string;
		repo: string;
		issue_number: number | string;
		suggestion_id: number | string;
	};
	'issues.getEvent': {
		owner: string;
		repo: string;
		event_id: number | string;
	};
	'issues.getIssueArtifact': {
		owner: string;
		repo: string;
		issue_number: number | string;
		artifact_number: number | string;
		per_page?: number;
		page?: number;
	};
	'issues.getLabel': {
		owner: string;
		repo: string;
		name: string;
	};
	'issues.getMilestone': {
		owner: string;
		repo: string;
		milestone_number: number | string;
	};
	'issues.getParent': {
		owner: string;
		repo: string;
		issue_number: number | string;
	};
	'issues.listAcrossRepositories': {
		filter?:
			| 'assigned'
			| 'created'
			| 'mentioned'
			| 'subscribed'
			| 'repos'
			| 'all';
		state?: 'open' | 'closed' | 'all';
		labels?: string;
		sort?: 'created' | 'updated' | 'comments';
		direction?: 'asc' | 'desc';
		since?: string;
		collab?: boolean;
		orgs?: boolean;
		owned?: boolean;
		pulls?: boolean;
		per_page?: number;
		page?: number;
	};
	'issues.listAssignees': {
		owner: string;
		repo: string;
		per_page?: number;
		page?: number;
	};
	'issues.listDependenciesBlockedBy': {
		owner: string;
		repo: string;
		issue_number: number | string;
		per_page?: number;
		page?: number;
	};
	'issues.listDependenciesBlocking': {
		owner: string;
		repo: string;
		issue_number: number | string;
		per_page?: number;
		page?: number;
	};
	'issues.listEvents': {
		owner: string;
		repo: string;
		issue_number: number | string;
		per_page?: number;
		page?: number;
	};
	'issues.listEventsForRepo': {
		owner: string;
		repo: string;
		per_page?: number;
		page?: number;
	};
	'issues.listEventsForTimeline': {
		owner: string;
		repo: string;
		issue_number: number | string;
		per_page?: number;
		page?: number;
		exclude?: string;
	};
	'issues.listForOrg': {
		org: string;
		filter?:
			| 'assigned'
			| 'created'
			| 'mentioned'
			| 'subscribed'
			| 'repos'
			| 'all';
		state?: 'open' | 'closed' | 'all';
		labels?: string;
		type?: string;
		sort?: 'created' | 'updated' | 'comments';
		direction?: 'asc' | 'desc';
		since?: string;
		per_page?: number;
		page?: number;
	};
	'issues.listIssueArtifacts': {
		owner: string;
		repo: string;
		issue_number: number | string;
		type?: 'generic' | 'link' | 'plan' | 'embedded_html';
		per_page?: number;
		page?: number;
	};
	'issues.listIssueFieldValuesForIssue': {
		owner: string;
		repo: string;
		issue_number: number | string;
		per_page?: number;
		page?: number;
	};
	'issues.listLabelsForMilestone': {
		owner: string;
		repo: string;
		milestone_number: number | string;
		per_page?: number;
		page?: number;
	};
	'issues.listLabelsForRepo': {
		owner: string;
		repo: string;
		per_page?: number;
		page?: number;
	};
	'issues.listLabelsOnIssue': {
		owner: string;
		repo: string;
		issue_number: number | string;
		per_page?: number;
		page?: number;
	};
	'issues.listMilestones': {
		owner: string;
		repo: string;
		state?: 'open' | 'closed' | 'all';
		sort?: 'due_on' | 'completeness';
		direction?: 'asc' | 'desc';
		per_page?: number;
		page?: number;
	};
	'issues.listRelatesTo': {
		owner: string;
		repo: string;
		issue_number: number | string;
		per_page?: number;
		page?: number;
	};
	'issues.listSubIssues': {
		owner: string;
		repo: string;
		issue_number: number | string;
		per_page?: number;
		page?: number;
	};
	'issues.listSuggestions': {
		owner: string;
		repo: string;
		issue_number: number | string;
		state?:
			| 'pending'
			| 'applied'
			| 'approved'
			| 'dismissed'
			| 'replaced'
			| 'invalidated'
			| 'all';
		action?:
			| 'set_type'
			| 'add_label'
			| 'add_field'
			| 'add_assignee'
			| 'close_issue';
		per_page?: number;
		page?: number;
	};
	'issues.lock': {
		owner: string;
		repo: string;
		issue_number: number | string;
		lock_reason?: 'off-topic' | 'too heated' | 'resolved' | 'spam';
	};
	'issues.pinComment': {
		owner: string;
		repo: string;
		comment_id: number | string;
	};
	'issues.removeAllLabels': {
		owner: string;
		repo: string;
		issue_number: number | string;
	};
	'issues.removeAssignees': {
		owner: string;
		repo: string;
		issue_number: number | string;
		assignees?: Array<string>;
	};
	'issues.removeDependencyBlockedBy': {
		owner: string;
		repo: string;
		issue_number: number | string;
		issue_id: number | string;
	};
	'issues.removeLabel': {
		owner: string;
		repo: string;
		issue_number: number | string;
		name: string;
	};
	'issues.removeRelatesTo': {
		owner: string;
		repo: string;
		issue_number: number | string;
		issue_id: number | string;
	};
	'issues.removeSubIssue': {
		owner: string;
		repo: string;
		issue_number: number | string;
		sub_issue_id: number;
	};
	'issues.reprioritizeSubIssue': {
		owner: string;
		repo: string;
		issue_number: number | string;
		sub_issue_id: number;
		after_id?: number;
		before_id?: number;
	};
	'issues.setIssueFieldValues': {
		owner: string;
		repo: string;
		issue_number: number | string;
		issue_field_values?: Array<{
			field_id: number;
			value: string | number;
		}>;
	};
	'issues.setLabels': {
		owner: string;
		repo: string;
		issue_number: number | string;
		labels?:
			| Array<string>
			| Array<{
					name: string;
			  }>;
	};
	'issues.unlock': {
		owner: string;
		repo: string;
		issue_number: number | string;
	};
	'issues.unpinComment': {
		owner: string;
		repo: string;
		comment_id: number | string;
	};
	'issues.updateIssueArtifact': {
		owner: string;
		repo: string;
		issue_number: number | string;
		artifact_number: number | string;
		name?: string;
		body?: string;
	};
	'issues.updateLabel': {
		owner: string;
		repo: string;
		name: string;
		new_name?: string;
		color?: string;
		description?: string;
		archived?: boolean;
	};
	'issues.updateMilestone': {
		owner: string;
		repo: string;
		milestone_number: number | string;
		title?: string;
		state?: 'open' | 'closed';
		description?: string;
		due_on?: string;
	};
	'licenses.get': {
		license: string;
	};
	'licenses.getAllCommonlyUsed': {
		featured?: boolean;
		per_page?: number;
		page?: number;
	};
	'licenses.getForRepo': {
		owner: string;
		repo: string;
		ref?: In_code_scanning_ref;
	};
	'markdown.render': {
		text: string;
		mode?: 'markdown' | 'gfm';
		context?: string;
	};
	'markdown.renderRaw': {
		text: string;
	};
	'meta.get': Record<string, unknown>;
	'meta.getAllVersions': Record<string, unknown>;
	'meta.getOctocat': {
		s?: string;
	};
	'meta.getZen': Record<string, unknown>;
	'meta.root': Record<string, unknown>;
	'migrations.deleteArchiveForAuthenticatedUser': {
		migration_id: number | string;
	};
	'migrations.deleteArchiveForOrg': {
		org: string;
		migration_id: number | string;
	};
	'migrations.downloadArchiveForOrg': {
		org: string;
		migration_id: number | string;
	};
	'migrations.getArchiveForAuthenticatedUser': {
		migration_id: number | string;
	};
	'migrations.getStatusForAuthenticatedUser': {
		migration_id: number | string;
		exclude?: Array<string>;
	};
	'migrations.getStatusForOrg': {
		org: string;
		migration_id: number | string;
		exclude?: Array<'repositories'>;
	};
	'migrations.listForAuthenticatedUser': {
		per_page?: number;
		page?: number;
	};
	'migrations.listForOrg': {
		org: string;
		per_page?: number;
		page?: number;
		exclude?: Array<'repositories'>;
	};
	'migrations.listReposForAuthenticatedUser': {
		migration_id: number | string;
		per_page?: number;
		page?: number;
	};
	'migrations.listReposForOrg': {
		org: string;
		migration_id: number | string;
		per_page?: number;
		page?: number;
	};
	'migrations.startForAuthenticatedUser': {
		lock_repositories?: boolean;
		exclude_metadata?: boolean;
		exclude_git_data?: boolean;
		exclude_attachments?: boolean;
		exclude_releases?: boolean;
		exclude_owner_projects?: boolean;
		org_metadata_only?: boolean;
		exclude?: Array<'repositories'>;
		repositories: Array<string>;
	};
	'migrations.startForOrg': {
		org: string;
		repositories: Array<string>;
		lock_repositories?: boolean;
		exclude_metadata?: boolean;
		exclude_git_data?: boolean;
		exclude_attachments?: boolean;
		exclude_releases?: boolean;
		exclude_owner_projects?: boolean;
		org_metadata_only?: boolean;
		exclude?: Array<'repositories'>;
	};
	'migrations.unlockRepoForAuthenticatedUser': {
		migration_id: number | string;
		repo_name: string;
	};
	'migrations.unlockRepoForOrg': {
		org: string;
		migration_id: number | string;
		repo_name: string;
	};
	'oidc.createOidcCustomPropertyInclusionForEnterprise': {
		enterprise: string;
		custom_property_name: string;
	};
	'oidc.createOidcCustomPropertyInclusionForOrg': {
		org: string;
		custom_property_name: string;
	};
	'oidc.deleteOidcCustomPropertyInclusionForEnterprise': {
		enterprise: string;
		custom_property_name: string;
	};
	'oidc.deleteOidcCustomPropertyInclusionForOrg': {
		org: string;
		custom_property_name: string;
	};
	'oidc.getOidcCustomSubTemplateForOrg': {
		org: string;
	};
	'oidc.listOidcCustomPropertyInclusionsForEnterprise': {
		enterprise: string;
	};
	'oidc.listOidcCustomPropertyInclusionsForOrg': {
		org: string;
	};
	'oidc.updateOidcCustomSubTemplateForOrg': {
		org: string;
		include_claim_keys?: Array<string>;
		use_immutable_subject?: boolean;
	};
	'orgs.assignTeamToOrgRole': {
		org: string;
		team_slug: string;
		role_id: number | string;
	};
	'orgs.assignUserToOrgRole': {
		org: string;
		username: string;
		role_id: number | string;
	};
	'orgs.blockUser': {
		org: string;
		username: string;
	};
	'orgs.cancelInvitation': {
		org: string;
		invitation_id: number | string;
	};
	'orgs.checkBlockedUser': {
		org: string;
		username: string;
	};
	'orgs.checkMembershipForUser': {
		org: string;
		username: string;
	};
	'orgs.checkPublicMembershipForUser': {
		org: string;
		username: string;
	};
	'orgs.convertMemberToOutsideCollaborator': {
		org: string;
		username: string;
		async?: boolean;
	};
	'orgs.createArtifactDeploymentRecord': {
		org: string;
		name: string;
		digest: string;
		version?: string;
		status: 'deployed' | 'decommissioned';
		logical_environment: string;
		physical_environment?: string;
		cluster?: string;
		deployment_name: string;
		tags?: Record<string, string>;
		runtime_risks?: Array<
			| 'critical-resource'
			| 'internet-exposed'
			| 'lateral-movement'
			| 'sensitive-data'
		>;
		github_repository?: string;
		return_records?: boolean;
	};
	'orgs.createArtifactStorageRecord': {
		org: string;
		name: string;
		digest: string;
		version?: string;
		artifact_url?: string;
		path?: string;
		registry_url: string;
		repository?: string;
		status?: 'active' | 'eol' | 'deleted';
		github_repository?: string;
		return_records?: boolean;
	};
	'orgs.createClusterDeploymentRecordsJob': {
		org: string;
		cluster: string;
		logical_environment: string;
		physical_environment?: string;
		deployments: Array<{
			name: string;
			digest: string;
			version?: string;
			status?: 'deployed' | 'decommissioned';
			deployment_name: string;
			github_repository?: string;
			tags?: Record<string, string>;
			runtime_risks?: Array<
				| 'critical-resource'
				| 'internet-exposed'
				| 'lateral-movement'
				| 'sensitive-data'
			>;
		}>;
	};
	'orgs.createInvitation': {
		org: string;
		invitee_id?: number;
		email?: string;
		role?: 'admin' | 'direct_member' | 'billing_manager' | 'reinstate';
		team_ids?: Array<number>;
	};
	'orgs.createIssueField': {
		org: string;
		name: string;
		description?: string | null;
		data_type: 'text' | 'date' | 'single_select' | 'multi_select' | 'number';
		visibility?: 'organization_members_only' | 'all' | 'restricted';
		options?: Array<{
			name: string;
			description?: string | null;
			color:
				| 'gray'
				| 'blue'
				| 'green'
				| 'yellow'
				| 'orange'
				| 'red'
				| 'pink'
				| 'purple';
			priority: number;
		}> | null;
	};
	'orgs.createIssueType': {
		org: string;
		name: string;
		is_enabled: boolean;
		description?: string | null;
		color?:
			| (
					| 'gray'
					| 'blue'
					| 'green'
					| 'yellow'
					| 'orange'
					| 'red'
					| 'pink'
					| 'purple'
			  )
			| null;
	};
	'orgs.createWebhook': {
		org: string;
		name: string;
		config: {
			url: In_webhook_config_url;
			content_type?: In_webhook_config_content_type;
			secret?: In_webhook_config_secret;
			insecure_ssl?: In_webhook_config_insecure_ssl;
			username?: string;
			password?: string;
		};
		events?: Array<string>;
		active?: boolean;
	};
	'orgs.customPropertiesForReposCreateOrUpdateOrganizationDefinition': {
		org: string;
		custom_property_name: string;
		value_type:
			| 'string'
			| 'single_select'
			| 'multi_select'
			| 'true_false'
			| 'url';
		required?: boolean;
		default_value?: ((string | null) | Array<string>) | null;
		description?: string | null;
		allowed_values?: Array<string> | null;
		values_editable_by?: ('org_actors' | 'org_and_repo_actors') | null;
		regex?: string | null;
		require_explicit_values?: boolean;
	};
	'orgs.customPropertiesForReposCreateOrUpdateOrganizationDefinitions': {
		org: string;
		properties: Array<In_custom_property_batch_item_payload>;
	};
	'orgs.customPropertiesForReposCreateOrUpdateOrganizationValues': {
		org: string;
		repository_names: Array<string>;
		properties: Array<In_custom_property_value>;
	};
	'orgs.customPropertiesForReposDeleteOrganizationDefinition': {
		org: string;
		custom_property_name: string;
	};
	'orgs.customPropertiesForReposGetOrganizationDefinition': {
		org: string;
		custom_property_name: string;
	};
	'orgs.customPropertiesForReposGetOrganizationDefinitions': {
		org: string;
	};
	'orgs.customPropertiesForReposGetOrganizationValues': {
		org: string;
		per_page?: number;
		page?: number;
		repository_query?: string;
	};
	'orgs.delete': {
		org: string;
	};
	'orgs.deleteAttestationsBulk': {
		org: string;
		subject_digests?: Array<string>;
		attestation_ids?: Array<number>;
	};
	'orgs.deleteAttestationsById': {
		org: string;
		attestation_id: number | string;
	};
	'orgs.deleteAttestationsBySubjectDigest': {
		org: string;
		subject_digest: string;
	};
	'orgs.deleteIssueField': {
		org: string;
		issue_field_id: number | string;
	};
	'orgs.deleteIssueType': {
		org: string;
		issue_type_id: number | string;
	};
	'orgs.deleteWebhook': {
		org: string;
		hook_id: number | string;
	};
	'orgs.disableSelectedRepositoryImmutableReleasesOrganization': {
		org: string;
		repository_id: number | string;
	};
	'orgs.enableSelectedRepositoryImmutableReleasesOrganization': {
		org: string;
		repository_id: number | string;
	};
	'orgs.externalPropertiesForReposCreateOrUpdateOrganizationValues': {
		org: string;
		repository_names: Array<string>;
		properties: Array<In_custom_property_value>;
	};
	'orgs.externalPropertiesForReposCreateOrUpdateValuesForOrganizationProperty': {
		org: string;
		property_name: string;
		repository_values: Array<In_repository_external_property_payload>;
	};
	'orgs.externalPropertiesForReposDeleteOrganizationValues': {
		org: string;
		property_name: string;
	};
	'orgs.externalPropertiesForReposGetOrganizationAppInstallations': {
		org: string;
	};
	'orgs.externalPropertiesForReposGetOrganizationDefinitions': {
		org: string;
	};
	'orgs.externalPropertiesForReposRegisterOrganizationAppInstallation': {
		org: string;
		installation_id?: number;
		display_name: string;
	};
	'orgs.get': {
		org: string;
	};
	'orgs.getClusterDeploymentRecordsJob': {
		org: string;
		cluster: string;
		job_id: number | string;
	};
	'orgs.getImmutableReleasesSettings': {
		org: string;
	};
	'orgs.getImmutableReleasesSettingsRepositories': {
		org: string;
		page?: number;
		per_page?: number;
	};
	'orgs.getMembershipForAuthenticatedUser': {
		org: string;
	};
	'orgs.getMembershipForUser': {
		org: string;
		username: string;
	};
	'orgs.getOrgRole': {
		org: string;
		role_id: number | string;
	};
	'orgs.getOrgRulesetHistory': {
		org: string;
		per_page?: number;
		page?: number;
		ruleset_id: number | string;
	};
	'orgs.getOrgRulesetVersion': {
		org: string;
		ruleset_id: number | string;
		version_id: number | string;
	};
	'orgs.getWebhook': {
		org: string;
		hook_id: number | string;
	};
	'orgs.getWebhookConfigForOrg': {
		org: string;
		hook_id: number | string;
	};
	'orgs.getWebhookDelivery': {
		org: string;
		hook_id: number | string;
		delivery_id: number | string;
	};
	'orgs.list': {
		since?: number;
		per_page?: number;
	};
	'orgs.listAppInstallations': {
		org: string;
		per_page?: number;
		page?: number;
	};
	'orgs.listArtifactDeploymentRecords': {
		org: string;
		subject_digest: string;
	};
	'orgs.listArtifactStorageRecords': {
		org: string;
		subject_digest: string;
	};
	'orgs.listAttestationRepositories': {
		per_page?: number;
		before?: string;
		after?: string;
		org: string;
		predicate_type?: string;
	};
	'orgs.listAttestations': {
		per_page?: number;
		before?: string;
		after?: string;
		org: string;
		subject_digest: string;
		predicate_type?: string;
	};
	'orgs.listAttestationsBulk': {
		per_page?: number;
		before?: string;
		after?: string;
		org: string;
		subject_digests: Array<string>;
		predicate_type?: string;
	};
	'orgs.listBlockedUsers': {
		org: string;
		per_page?: number;
		page?: number;
	};
	'orgs.listFailedInvitations': {
		org: string;
		per_page?: number;
		page?: number;
	};
	'orgs.listForAuthenticatedUser': {
		per_page?: number;
		page?: number;
	};
	'orgs.listForUser': {
		username: string;
		per_page?: number;
		page?: number;
	};
	'orgs.listInvitationTeams': {
		org: string;
		invitation_id: number | string;
		per_page?: number;
		page?: number;
	};
	'orgs.listIssueFields': {
		org: string;
	};
	'orgs.listIssueTypes': {
		org: string;
	};
	'orgs.listMembers': {
		org: string;
		filter?: '2fa_disabled' | '2fa_insecure' | 'all';
		role?: 'all' | 'admin' | 'member';
		per_page?: number;
		page?: number;
	};
	'orgs.listMembershipsForAuthenticatedUser': {
		state?: 'active' | 'pending';
		per_page?: number;
		page?: number;
	};
	'orgs.listOrgRoleTeams': {
		org: string;
		role_id: number | string;
		per_page?: number;
		page?: number;
	};
	'orgs.listOrgRoleUsers': {
		org: string;
		role_id: number | string;
		per_page?: number;
		page?: number;
	};
	'orgs.listOrgRoles': {
		org: string;
	};
	'orgs.listOutsideCollaborators': {
		org: string;
		filter?: '2fa_disabled' | '2fa_insecure' | 'all';
		per_page?: number;
		page?: number;
	};
	'orgs.listPatGrantRepositories': {
		org: string;
		pat_id: number | string;
		per_page?: number;
		page?: number;
	};
	'orgs.listPatGrantRequestRepositories': {
		org: string;
		pat_request_id: number | string;
		per_page?: number;
		page?: number;
	};
	'orgs.listPatGrantRequests': {
		org: string;
		per_page?: number;
		page?: number;
		sort?: 'created_at';
		direction?: 'asc' | 'desc';
		owner?: Array<string>;
		repository?: string;
		permission?: string;
		last_used_before?: string;
		last_used_after?: string;
		token_id?: Array<string>;
	};
	'orgs.listPatGrants': {
		org: string;
		per_page?: number;
		page?: number;
		sort?: 'created_at';
		direction?: 'asc' | 'desc';
		owner?: Array<string>;
		repository?: string;
		permission?: string;
		last_used_before?: string;
		last_used_after?: string;
		token_id?: Array<string>;
	};
	'orgs.listPendingInvitations': {
		org: string;
		per_page?: number;
		page?: number;
		role?:
			| 'all'
			| 'admin'
			| 'direct_member'
			| 'billing_manager'
			| 'hiring_manager';
		invitation_source?: 'all' | 'member' | 'scim';
	};
	'orgs.listPublicMembers': {
		org: string;
		per_page?: number;
		page?: number;
	};
	'orgs.listWebhookDeliveries': {
		org: string;
		hook_id: number | string;
		per_page?: number;
		cursor?: string;
		status?: 'success' | 'failure';
	};
	'orgs.listWebhooks': {
		org: string;
		per_page?: number;
		page?: number;
	};
	'orgs.pingWebhook': {
		org: string;
		hook_id: number | string;
	};
	'orgs.redeliverWebhookDelivery': {
		org: string;
		hook_id: number | string;
		delivery_id: number | string;
	};
	'orgs.removeMember': {
		org: string;
		username: string;
	};
	'orgs.removeMembershipForUser': {
		org: string;
		username: string;
	};
	'orgs.removeOutsideCollaborator': {
		org: string;
		username: string;
	};
	'orgs.removePublicMembershipForAuthenticatedUser': {
		org: string;
		username: string;
	};
	'orgs.reviewPatGrantRequest': {
		org: string;
		pat_request_id: number | string;
		action: 'approve' | 'deny';
		reason?: string | null;
	};
	'orgs.reviewPatGrantRequestsInBulk': {
		org: string;
		pat_request_ids?: Array<number>;
		action: 'approve' | 'deny';
		reason?: string | null;
	};
	'orgs.revokeAllOrgRolesTeam': {
		org: string;
		team_slug: string;
	};
	'orgs.revokeAllOrgRolesUser': {
		org: string;
		username: string;
	};
	'orgs.revokeOrgRoleTeam': {
		org: string;
		team_slug: string;
		role_id: number | string;
	};
	'orgs.revokeOrgRoleUser': {
		org: string;
		username: string;
		role_id: number | string;
	};
	'orgs.setClusterDeploymentRecords': {
		org: string;
		cluster: string;
		logical_environment: string;
		physical_environment?: string;
		deployments: Array<{
			name: string;
			digest: string;
			version?: string;
			status?: 'deployed' | 'decommissioned';
			deployment_name: string;
			github_repository?: string;
			tags?: Record<string, string>;
			runtime_risks?: Array<
				| 'critical-resource'
				| 'internet-exposed'
				| 'lateral-movement'
				| 'sensitive-data'
			>;
		}>;
		partial_success?: boolean;
		return_records?: boolean;
	};
	'orgs.setImmutableReleasesSettings': {
		org: string;
		enforced_repositories: 'all' | 'none' | 'selected';
		selected_repository_ids?: Array<number>;
	};
	'orgs.setImmutableReleasesSettingsRepositories': {
		org: string;
		selected_repository_ids: Array<number>;
	};
	'orgs.setMembershipForUser': {
		org: string;
		username: string;
		role?: 'admin' | 'member';
	};
	'orgs.setPublicMembershipForAuthenticatedUser': {
		org: string;
		username: string;
	};
	'orgs.unblockUser': {
		org: string;
		username: string;
	};
	'orgs.update': {
		org: string;
		billing_email?: string;
		company?: string;
		email?: string;
		twitter_username?: string;
		location?: string;
		name?: string;
		description?: string;
		has_organization_projects?: boolean;
		has_repository_projects?: boolean;
		default_repository_permission?: 'read' | 'write' | 'admin' | 'none';
		members_can_create_repositories?: boolean;
		members_can_create_internal_repositories?: boolean;
		members_can_create_private_repositories?: boolean;
		members_can_create_public_repositories?: boolean;
		members_allowed_repository_creation_type?: 'all' | 'private' | 'none';
		members_can_create_pages?: boolean;
		members_can_create_public_pages?: boolean;
		members_can_create_private_pages?: boolean;
		members_can_fork_private_repositories?: boolean;
		web_commit_signoff_required?: boolean;
		blog?: string;
		advanced_security_enabled_for_new_repositories?: boolean;
		dependabot_alerts_enabled_for_new_repositories?: boolean;
		dependabot_security_updates_enabled_for_new_repositories?: boolean;
		dependency_graph_enabled_for_new_repositories?: boolean;
		secret_scanning_enabled_for_new_repositories?: boolean;
		secret_scanning_push_protection_enabled_for_new_repositories?: boolean;
		secret_scanning_push_protection_custom_link_enabled?: boolean;
		secret_scanning_push_protection_custom_link?: string;
		deploy_keys_enabled_for_repositories?: boolean;
	};
	'orgs.updateIssueField': {
		org: string;
		issue_field_id: number | string;
		name?: string;
		description?: string | null;
		visibility?: 'organization_members_only' | 'all' | 'restricted';
		options?: Array<{
			id?: number;
			name: string;
			description?: string | null;
			color:
				| 'gray'
				| 'blue'
				| 'green'
				| 'yellow'
				| 'orange'
				| 'red'
				| 'pink'
				| 'purple';
			priority: number;
		}>;
	};
	'orgs.updateIssueType': {
		org: string;
		issue_type_id: number | string;
		name: string;
		is_enabled: boolean;
		description?: string | null;
		color?:
			| (
					| 'gray'
					| 'blue'
					| 'green'
					| 'yellow'
					| 'orange'
					| 'red'
					| 'pink'
					| 'purple'
			  )
			| null;
	};
	'orgs.updateMembershipForAuthenticatedUser': {
		org: string;
		state: 'active';
	};
	'orgs.updatePatAccess': {
		org: string;
		pat_id: number | string;
		action: 'revoke';
	};
	'orgs.updatePatAccesses': {
		org: string;
		action: 'revoke';
		pat_ids: Array<number>;
	};
	'orgs.updateWebhook': {
		org: string;
		hook_id: number | string;
		config?: {
			url: In_webhook_config_url;
			content_type?: In_webhook_config_content_type;
			secret?: In_webhook_config_secret;
			insecure_ssl?: In_webhook_config_insecure_ssl;
		};
		events?: Array<string>;
		active?: boolean;
		name?: string;
	};
	'orgs.updateWebhookConfigForOrg': {
		org: string;
		hook_id: number | string;
		url?: In_webhook_config_url;
		content_type?: In_webhook_config_content_type;
		secret?: In_webhook_config_secret;
		insecure_ssl?: In_webhook_config_insecure_ssl;
	};
	'packages.deletePackageForAuthenticatedUser': {
		package_type:
			| 'npm'
			| 'maven'
			| 'rubygems'
			| 'docker'
			| 'nuget'
			| 'container';
		package_name: string;
	};
	'packages.deletePackageForOrg': {
		package_type:
			| 'npm'
			| 'maven'
			| 'rubygems'
			| 'docker'
			| 'nuget'
			| 'container';
		package_name: string;
		org: string;
	};
	'packages.deletePackageForUser': {
		package_type:
			| 'npm'
			| 'maven'
			| 'rubygems'
			| 'docker'
			| 'nuget'
			| 'container';
		package_name: string;
		username: string;
	};
	'packages.deletePackageVersionForAuthenticatedUser': {
		package_type:
			| 'npm'
			| 'maven'
			| 'rubygems'
			| 'docker'
			| 'nuget'
			| 'container';
		package_name: string;
		package_version_id: number | string;
	};
	'packages.deletePackageVersionForOrg': {
		package_type:
			| 'npm'
			| 'maven'
			| 'rubygems'
			| 'docker'
			| 'nuget'
			| 'container';
		package_name: string;
		org: string;
		package_version_id: number | string;
	};
	'packages.deletePackageVersionForUser': {
		package_type:
			| 'npm'
			| 'maven'
			| 'rubygems'
			| 'docker'
			| 'nuget'
			| 'container';
		package_name: string;
		username: string;
		package_version_id: number | string;
	};
	'packages.getAllPackageVersionsForPackageOwnedByAuthenticatedUser': {
		package_type:
			| 'npm'
			| 'maven'
			| 'rubygems'
			| 'docker'
			| 'nuget'
			| 'container';
		package_name: string;
		page?: number;
		per_page?: number;
		state?: 'active' | 'deleted';
	};
	'packages.getAllPackageVersionsForPackageOwnedByOrg': {
		package_type:
			| 'npm'
			| 'maven'
			| 'rubygems'
			| 'docker'
			| 'nuget'
			| 'container';
		package_name: string;
		org: string;
		page?: number;
		per_page?: number;
		state?: 'active' | 'deleted';
	};
	'packages.getAllPackageVersionsForPackageOwnedByUser': {
		package_type:
			| 'npm'
			| 'maven'
			| 'rubygems'
			| 'docker'
			| 'nuget'
			| 'container';
		package_name: string;
		username: string;
	};
	'packages.getPackageForAuthenticatedUser': {
		package_type:
			| 'npm'
			| 'maven'
			| 'rubygems'
			| 'docker'
			| 'nuget'
			| 'container';
		package_name: string;
	};
	'packages.getPackageForOrganization': {
		package_type:
			| 'npm'
			| 'maven'
			| 'rubygems'
			| 'docker'
			| 'nuget'
			| 'container';
		package_name: string;
		org: string;
	};
	'packages.getPackageForUser': {
		package_type:
			| 'npm'
			| 'maven'
			| 'rubygems'
			| 'docker'
			| 'nuget'
			| 'container';
		package_name: string;
		username: string;
	};
	'packages.getPackageVersionForAuthenticatedUser': {
		package_type:
			| 'npm'
			| 'maven'
			| 'rubygems'
			| 'docker'
			| 'nuget'
			| 'container';
		package_name: string;
		package_version_id: number | string;
	};
	'packages.getPackageVersionForOrganization': {
		package_type:
			| 'npm'
			| 'maven'
			| 'rubygems'
			| 'docker'
			| 'nuget'
			| 'container';
		package_name: string;
		org: string;
		package_version_id: number | string;
	};
	'packages.getPackageVersionForUser': {
		package_type:
			| 'npm'
			| 'maven'
			| 'rubygems'
			| 'docker'
			| 'nuget'
			| 'container';
		package_name: string;
		package_version_id: number | string;
		username: string;
	};
	'packages.listDockerMigrationConflictingPackagesForAuthenticatedUser': Record<
		string,
		unknown
	>;
	'packages.listDockerMigrationConflictingPackagesForOrganization': {
		org: string;
	};
	'packages.listDockerMigrationConflictingPackagesForUser': {
		username: string;
	};
	'packages.listPackagesForAuthenticatedUser': {
		package_type:
			| 'npm'
			| 'maven'
			| 'rubygems'
			| 'docker'
			| 'nuget'
			| 'container';
		visibility?: 'public' | 'private' | 'internal';
		page?: number;
		per_page?: number;
	};
	'packages.listPackagesForOrganization': {
		package_type:
			| 'npm'
			| 'maven'
			| 'rubygems'
			| 'docker'
			| 'nuget'
			| 'container';
		org: string;
		visibility?: 'public' | 'private' | 'internal';
		page?: number;
		per_page?: number;
	};
	'packages.listPackagesForUser': {
		package_type:
			| 'npm'
			| 'maven'
			| 'rubygems'
			| 'docker'
			| 'nuget'
			| 'container';
		visibility?: 'public' | 'private' | 'internal';
		username: string;
		page?: number;
		per_page?: number;
	};
	'packages.restorePackageForAuthenticatedUser': {
		package_type:
			| 'npm'
			| 'maven'
			| 'rubygems'
			| 'docker'
			| 'nuget'
			| 'container';
		package_name: string;
		token?: string;
	};
	'packages.restorePackageForOrg': {
		package_type:
			| 'npm'
			| 'maven'
			| 'rubygems'
			| 'docker'
			| 'nuget'
			| 'container';
		package_name: string;
		org: string;
		token?: string;
	};
	'packages.restorePackageForUser': {
		package_type:
			| 'npm'
			| 'maven'
			| 'rubygems'
			| 'docker'
			| 'nuget'
			| 'container';
		package_name: string;
		username: string;
		token?: string;
	};
	'packages.restorePackageVersionForAuthenticatedUser': {
		package_type:
			| 'npm'
			| 'maven'
			| 'rubygems'
			| 'docker'
			| 'nuget'
			| 'container';
		package_name: string;
		package_version_id: number | string;
	};
	'packages.restorePackageVersionForOrg': {
		package_type:
			| 'npm'
			| 'maven'
			| 'rubygems'
			| 'docker'
			| 'nuget'
			| 'container';
		package_name: string;
		org: string;
		package_version_id: number | string;
	};
	'packages.restorePackageVersionForUser': {
		package_type:
			| 'npm'
			| 'maven'
			| 'rubygems'
			| 'docker'
			| 'nuget'
			| 'container';
		package_name: string;
		username: string;
		package_version_id: number | string;
	};
	'privateRegistries.createOrgPrivateRegistry': {
		org: string;
		registry_type:
			| 'maven_repository'
			| 'nuget_feed'
			| 'goproxy_server'
			| 'npm_registry'
			| 'rubygems_server'
			| 'cargo_registry'
			| 'composer_repository'
			| 'docker_registry'
			| 'git_source'
			| 'helm_registry'
			| 'hex_organization'
			| 'hex_repository'
			| 'pub_repository'
			| 'python_index'
			| 'terraform_registry';
		url: string;
		username?: string | null;
		replaces_base?: boolean;
		encrypted_value?: string;
		key_id?: string;
		visibility: 'all' | 'private' | 'selected';
		selected_repository_ids?: Array<number>;
		auth_type?:
			| 'token'
			| 'username_password'
			| 'oidc_azure'
			| 'oidc_aws'
			| 'oidc_jfrog'
			| 'oidc_cloudsmith'
			| 'oidc_gcp'
			| 'anonymous';
		tenant_id?: string;
		client_id?: string;
		aws_region?: string;
		account_id?: string;
		role_name?: string;
		domain?: string;
		domain_owner?: string;
		jfrog_oidc_provider_name?: string;
		audience?: string;
		identity_mapping_name?: string;
		namespace?: string;
		service_slug?: string;
		api_host?: string;
		workload_identity_provider?: string;
		service_account?: string;
	};
	'privateRegistries.deleteOrgPrivateRegistry': {
		org: string;
		secret_name: string;
	};
	'privateRegistries.getOrgPrivateRegistry': {
		org: string;
		secret_name: string;
	};
	'privateRegistries.getOrgPublicKey': {
		org: string;
	};
	'privateRegistries.listOrgPrivateRegistries': {
		org: string;
		per_page?: number;
		page?: number;
	};
	'privateRegistries.updateOrgPrivateRegistry': {
		org: string;
		secret_name: string;
		registry_type?:
			| 'maven_repository'
			| 'nuget_feed'
			| 'goproxy_server'
			| 'npm_registry'
			| 'rubygems_server'
			| 'cargo_registry'
			| 'composer_repository'
			| 'docker_registry'
			| 'git_source'
			| 'helm_registry'
			| 'hex_organization'
			| 'hex_repository'
			| 'pub_repository'
			| 'python_index'
			| 'terraform_registry';
		url?: string;
		username?: string | null;
		replaces_base?: boolean;
		encrypted_value?: string;
		key_id?: string;
		visibility?: 'all' | 'private' | 'selected';
		selected_repository_ids?: Array<number>;
		auth_type?:
			| 'token'
			| 'username_password'
			| 'oidc_azure'
			| 'oidc_aws'
			| 'oidc_jfrog'
			| 'oidc_cloudsmith'
			| 'oidc_gcp'
			| 'anonymous';
		tenant_id?: string;
		client_id?: string;
		aws_region?: string;
		account_id?: string;
		role_name?: string;
		domain?: string;
		domain_owner?: string;
		jfrog_oidc_provider_name?: string;
		audience?: string;
		identity_mapping_name?: string;
		namespace?: string;
		service_slug?: string;
		api_host?: string;
		workload_identity_provider?: string;
		service_account?: string;
	};
	'projects.addFieldForOrg': {
		project_number: number | string;
		org: string;
		issue_field_id?: number;
		name?: string;
		data_type?: ('text' | 'number' | 'date') | 'single_select' | 'iteration';
		single_select_options?: Array<In_projects_v2_field_single_select_option>;
		iteration_configuration?: In_projects_v2_field_iteration_configuration;
	};
	'projects.addFieldForUser': {
		username: string;
		project_number: number | string;
		name: string;
		data_type: ('text' | 'number' | 'date') | 'single_select' | 'iteration';
		single_select_options?: Array<In_projects_v2_field_single_select_option>;
		iteration_configuration?: In_projects_v2_field_iteration_configuration;
	};
	'projects.addItemForOrg': {
		org: string;
		project_number: number | string;
		type: 'Issue' | 'PullRequest';
		id?: number;
		owner?: string;
		repo?: string;
		number?: number;
	};
	'projects.addItemForUser': {
		username: string;
		project_number: number | string;
		type: 'Issue' | 'PullRequest';
		id?: number;
		owner?: string;
		repo?: string;
		number?: number;
	};
	'projects.createDraftItemForAuthenticatedUser': {
		user_id: string;
		project_number: number | string;
		title: string;
		body?: string;
	};
	'projects.createDraftItemForOrg': {
		org: string;
		project_number: number | string;
		title: string;
		body?: string;
	};
	'projects.createViewForOrg': {
		org: string;
		project_number: number | string;
		name: string;
		layout: 'table' | 'board' | 'roadmap';
		filter?: string;
		visible_fields?: Array<number>;
		sort_by?: Array<Array<number | string>>;
		group_by?: Array<number>;
		vertical_group_by?: Array<number>;
	};
	'projects.createViewForUser': {
		user_id: string;
		project_number: number | string;
		name: string;
		layout: 'table' | 'board' | 'roadmap';
		filter?: string;
		visible_fields?: Array<number>;
		sort_by?: Array<Array<number | string>>;
		group_by?: Array<number>;
		vertical_group_by?: Array<number>;
	};
	'projects.deleteItemForOrg': {
		project_number: number | string;
		org: string;
		item_id: number | string;
	};
	'projects.deleteItemForUser': {
		project_number: number | string;
		username: string;
		item_id: number | string;
	};
	'projects.getFieldForOrg': {
		project_number: number | string;
		field_id: number | string;
		org: string;
	};
	'projects.getFieldForUser': {
		project_number: number | string;
		field_id: number | string;
		username: string;
	};
	'projects.getForOrg': {
		project_number: number | string;
		org: string;
	};
	'projects.getForUser': {
		project_number: number | string;
		username: string;
	};
	'projects.getOrgItem': {
		project_number: number | string;
		org: string;
		item_id: number | string;
		fields?: string | Array<string>;
	};
	'projects.getUserItem': {
		project_number: number | string;
		username: string;
		item_id: number | string;
		fields?: string | Array<string>;
	};
	'projects.listFieldsForOrg': {
		project_number: number | string;
		org: string;
		per_page?: number;
		before?: string;
		after?: string;
	};
	'projects.listFieldsForUser': {
		project_number: number | string;
		username: string;
		per_page?: number;
		before?: string;
		after?: string;
	};
	'projects.listForOrg': {
		org: string;
		q?: string;
		before?: string;
		after?: string;
		per_page?: number;
	};
	'projects.listForUser': {
		username: string;
		q?: string;
		before?: string;
		after?: string;
		per_page?: number;
	};
	'projects.listItemsForOrg': {
		project_number: number | string;
		org: string;
		q?: string;
		fields?: string | Array<string>;
		before?: string;
		after?: string;
		per_page?: number;
	};
	'projects.listItemsForUser': {
		project_number: number | string;
		username: string;
		before?: string;
		after?: string;
		per_page?: number;
		q?: string;
		fields?: string | Array<string>;
	};
	'projects.listViewItemsForOrg': {
		project_number: number | string;
		org: string;
		view_number: number | string;
		fields?: string | Array<string>;
		before?: string;
		after?: string;
		per_page?: number;
	};
	'projects.listViewItemsForUser': {
		project_number: number | string;
		username: string;
		view_number: number | string;
		fields?: string | Array<string>;
		before?: string;
		after?: string;
		per_page?: number;
	};
	'projects.updateItemForOrg': {
		project_number: number | string;
		org: string;
		item_id: number | string;
		fields: Array<{
			id: number;
			value: (string | number) | null;
		}>;
	};
	'projects.updateItemForUser': {
		project_number: number | string;
		username: string;
		item_id: number | string;
		fields: Array<{
			id: number;
			value: (string | number) | null;
		}>;
	};
	'pullRequestStacks.add': {
		owner: string;
		repo: string;
		stack_number: number | string;
		pull_requests: Array<number>;
	};
	'pullRequestStacks.create': {
		owner: string;
		repo: string;
		pull_requests: Array<number>;
	};
	'pullRequestStacks.get': {
		owner: string;
		repo: string;
		stack_number: number | string;
	};
	'pullRequestStacks.list': {
		owner: string;
		repo: string;
		pull_request?: number;
		per_page?: number;
		page?: number;
	};
	'pullRequestStacks.unstack': {
		owner: string;
		repo: string;
		stack_number: number | string;
	};
	'pullRequests.checkIfMerged': {
		owner: string;
		repo: string;
		pull_number: number | string;
	};
	'pullRequests.create': {
		owner: string;
		repo: string;
		title?: string;
		head: string;
		head_repo?: string;
		base: string;
		body?: string;
		maintainer_can_modify?: boolean;
		draft?: boolean;
		issue?: number;
	};
	'pullRequests.createReplyForReviewComment': {
		owner: string;
		repo: string;
		pull_number: number | string;
		comment_id: number | string;
		body: string;
	};
	'pullRequests.createReviewComment': {
		owner: string;
		repo: string;
		pull_number: number | string;
		body: string;
		commit_id: string;
		path: string;
		position?: number;
		side?: 'LEFT' | 'RIGHT';
		line?: number;
		start_line?: number;
		start_side?: 'LEFT' | 'RIGHT' | 'side';
		in_reply_to?: number;
		subject_type?: 'line' | 'file';
	};
	'pullRequests.deletePendingReview': {
		owner: string;
		repo: string;
		pull_number: number | string;
		review_id: number | string;
	};
	'pullRequests.deleteReviewComment': {
		owner: string;
		repo: string;
		comment_id: number | string;
	};
	'pullRequests.dismissReview': {
		owner: string;
		repo: string;
		pull_number: number | string;
		review_id: number | string;
		message: string;
		event?: 'DISMISS';
	};
	'pullRequests.getMergeAsyncResult': {
		owner: string;
		repo: string;
		pull_number: number | string;
		uuid: string;
	};
	'pullRequests.getReview': {
		owner: string;
		repo: string;
		pull_number: number | string;
		review_id: number | string;
	};
	'pullRequests.getReviewComment': {
		owner: string;
		repo: string;
		comment_id: number | string;
	};
	'pullRequests.listCommentsForReview': {
		owner: string;
		repo: string;
		pull_number: number | string;
		review_id: number | string;
		per_page?: number;
		page?: number;
	};
	'pullRequests.listCommits': {
		owner: string;
		repo: string;
		pull_number: number | string;
		per_page?: number;
		page?: number;
	};
	'pullRequests.listFiles': {
		owner: string;
		repo: string;
		pull_number: number | string;
		per_page?: number;
		page?: number;
	};
	'pullRequests.listRequestedReviewers': {
		owner: string;
		repo: string;
		pull_number: number | string;
	};
	'pullRequests.listReviewComments': {
		owner: string;
		repo: string;
		pull_number: number | string;
		sort?: 'created' | 'updated';
		direction?: 'asc' | 'desc';
		since?: string;
		per_page?: number;
		page?: number;
	};
	'pullRequests.listReviewCommentsForRepo': {
		owner: string;
		repo: string;
		sort?: 'created' | 'updated' | 'created_at';
		direction?: 'asc' | 'desc';
		since?: string;
		per_page?: number;
		page?: number;
	};
	'pullRequests.merge': {
		owner: string;
		repo: string;
		pull_number: number | string;
		commit_title?: string;
		commit_message?: string;
		sha?: string;
		merge_method?: 'merge' | 'squash' | 'rebase';
	};
	'pullRequests.mergeAsync': {
		owner: string;
		repo: string;
		pull_number: number | string;
		commit_title?: string;
		commit_message?: string;
		sha?: string;
		merge_method?: 'merge' | 'squash' | 'rebase';
		merge_action?: 'default' | 'direct_merge' | 'merge_queue';
		bypass_rules?: boolean;
	};
	'pullRequests.removeRequestedReviewers': {
		owner: string;
		repo: string;
		pull_number: number | string;
		reviewers: Array<string>;
		team_reviewers?: Array<string>;
	};
	'pullRequests.requestCopilotCodeReview': {
		owner: string;
		repo: string;
		pull_number: number | string;
		review_effort?: string;
	};
	'pullRequests.requestReviewers': {
		owner: string;
		repo: string;
		pull_number: number | string;
		reviewers?: Array<string>;
		team_reviewers?: Array<string>;
	};
	'pullRequests.rerequestReviewers': {
		owner: string;
		repo: string;
		pull_number: number | string;
		reviewers?: Array<string>;
		team_reviewers?: Array<string>;
	};
	'pullRequests.submitReview': {
		owner: string;
		repo: string;
		pull_number: number | string;
		review_id: number | string;
		body?: string;
		event: 'APPROVE' | 'REQUEST_CHANGES' | 'COMMENT';
	};
	'pullRequests.update': {
		owner: string;
		repo: string;
		pull_number: number | string;
		title?: string;
		body?: string;
		state?: 'open' | 'closed';
		base?: string;
		maintainer_can_modify?: boolean;
	};
	'pullRequests.updateBranch': {
		owner: string;
		repo: string;
		pull_number: number | string;
		expected_head_sha?: string;
	};
	'pullRequests.updateReview': {
		owner: string;
		repo: string;
		pull_number: number | string;
		review_id: number | string;
		body: string;
	};
	'pullRequests.updateReviewComment': {
		owner: string;
		repo: string;
		comment_id: number | string;
		body: string;
	};
	'rateLimit.get': Record<string, unknown>;
	'reactions.createForCommitComment': {
		owner: string;
		repo: string;
		comment_id: number | string;
		content:
			| '+1'
			| '-1'
			| 'laugh'
			| 'confused'
			| 'heart'
			| 'hooray'
			| 'rocket'
			| 'eyes';
	};
	'reactions.createForIssue': {
		owner: string;
		repo: string;
		issue_number: number | string;
		content:
			| '+1'
			| '-1'
			| 'laugh'
			| 'confused'
			| 'heart'
			| 'hooray'
			| 'rocket'
			| 'eyes';
	};
	'reactions.createForIssueComment': {
		owner: string;
		repo: string;
		comment_id: number | string;
		content:
			| '+1'
			| '-1'
			| 'laugh'
			| 'confused'
			| 'heart'
			| 'hooray'
			| 'rocket'
			| 'eyes';
	};
	'reactions.createForPullRequestReviewComment': {
		owner: string;
		repo: string;
		comment_id: number | string;
		content:
			| '+1'
			| '-1'
			| 'laugh'
			| 'confused'
			| 'heart'
			| 'hooray'
			| 'rocket'
			| 'eyes';
	};
	'reactions.createForRelease': {
		owner: string;
		repo: string;
		release_id: number | string;
		content: '+1' | 'laugh' | 'heart' | 'hooray' | 'rocket' | 'eyes';
	};
	'reactions.deleteForCommitComment': {
		owner: string;
		repo: string;
		comment_id: number | string;
		reaction_id: number | string;
	};
	'reactions.deleteForIssue': {
		owner: string;
		repo: string;
		issue_number: number | string;
		reaction_id: number | string;
	};
	'reactions.deleteForIssueComment': {
		owner: string;
		repo: string;
		comment_id: number | string;
		reaction_id: number | string;
	};
	'reactions.deleteForPullRequestComment': {
		owner: string;
		repo: string;
		comment_id: number | string;
		reaction_id: number | string;
	};
	'reactions.deleteForRelease': {
		owner: string;
		repo: string;
		release_id: number | string;
		reaction_id: number | string;
	};
	'reactions.listForCommitComment': {
		owner: string;
		repo: string;
		comment_id: number | string;
		content?:
			| '+1'
			| '-1'
			| 'laugh'
			| 'confused'
			| 'heart'
			| 'hooray'
			| 'rocket'
			| 'eyes';
		per_page?: number;
		page?: number;
	};
	'reactions.listForIssue': {
		owner: string;
		repo: string;
		issue_number: number | string;
		content?:
			| '+1'
			| '-1'
			| 'laugh'
			| 'confused'
			| 'heart'
			| 'hooray'
			| 'rocket'
			| 'eyes';
		per_page?: number;
		page?: number;
	};
	'reactions.listForIssueComment': {
		owner: string;
		repo: string;
		comment_id: number | string;
		content?:
			| '+1'
			| '-1'
			| 'laugh'
			| 'confused'
			| 'heart'
			| 'hooray'
			| 'rocket'
			| 'eyes';
		per_page?: number;
		page?: number;
	};
	'reactions.listForPullRequestReviewComment': {
		owner: string;
		repo: string;
		comment_id: number | string;
		content?:
			| '+1'
			| '-1'
			| 'laugh'
			| 'confused'
			| 'heart'
			| 'hooray'
			| 'rocket'
			| 'eyes';
		per_page?: number;
		page?: number;
	};
	'reactions.listForRelease': {
		owner: string;
		repo: string;
		release_id: number | string;
		content?: '+1' | 'laugh' | 'heart' | 'hooray' | 'rocket' | 'eyes';
		per_page?: number;
		page?: number;
	};
	'repositories.acceptInvitationForAuthenticatedUser': {
		invitation_id: number | string;
	};
	'repositories.addAppAccessRestrictions': {
		owner: string;
		repo: string;
		branch: string;
		apps: Array<string>;
	};
	'repositories.addCollaborator': {
		owner: string;
		repo: string;
		username: string;
		permission?: string;
	};
	'repositories.addStatusCheckContexts': {
		owner: string;
		repo: string;
		branch: string;
		contexts: Array<string>;
	};
	'repositories.addTeamAccessRestrictions': {
		owner: string;
		repo: string;
		branch: string;
		teams: Array<string>;
	};
	'repositories.addUserAccessRestrictions': {
		owner: string;
		repo: string;
		branch: string;
		users: Array<string>;
	};
	'repositories.cancelPagesDeployment': {
		owner: string;
		repo: string;
		pages_deployment_id: number | string;
	};
	'repositories.checkAutomatedSecurityFixes': {
		owner: string;
		repo: string;
	};
	'repositories.checkCollaborator': {
		owner: string;
		repo: string;
		username: string;
	};
	'repositories.checkImmutableReleases': {
		owner: string;
		repo: string;
	};
	'repositories.checkPrivateVulnerabilityReporting': {
		owner: string;
		repo: string;
	};
	'repositories.checkVulnerabilityAlerts': {
		owner: string;
		repo: string;
	};
	'repositories.codeownersErrors': {
		owner: string;
		repo: string;
		ref?: string;
	};
	'repositories.compareCommits': {
		owner: string;
		repo: string;
		page?: number;
		per_page?: number;
		basehead: string;
	};
	'repositories.createAttestation': {
		owner: string;
		repo: string;
		bundle: {
			mediaType?: string;
			verificationMaterial?: Record<string, unknown>;
			dsseEnvelope?: Record<string, unknown>;
		};
	};
	'repositories.createAutolink': {
		owner: string;
		repo: string;
		key_prefix: string;
		url_template: string;
		is_alphanumeric?: boolean;
	};
	'repositories.createCommitComment': {
		owner: string;
		repo: string;
		commit_sha: string;
		body: string;
		path?: string;
		position?: number;
		line?: number;
	};
	'repositories.createCommitSignatureProtection': {
		owner: string;
		repo: string;
		branch: string;
	};
	'repositories.createCommitStatus': {
		owner: string;
		repo: string;
		sha: string;
		state: 'error' | 'failure' | 'pending' | 'success';
		target_url?: string | null;
		description?: string | null;
		context?: string;
	};
	'repositories.createDeployKey': {
		owner: string;
		repo: string;
		title?: string;
		key: string;
		read_only?: boolean;
	};
	'repositories.createDeployment': {
		owner: string;
		repo: string;
		ref: string;
		task?: string;
		auto_merge?: boolean;
		required_contexts?: Array<string>;
		payload?: Record<string, unknown> | string;
		environment?: string;
		description?: string | null;
		transient_environment?: boolean;
		production_environment?: boolean;
	};
	'repositories.createDeploymentBranchPolicy': {
		owner: string;
		repo: string;
		environment_name: string;
		name: string;
		type?: 'branch' | 'tag';
	};
	'repositories.createDeploymentProtectionRule': {
		environment_name: string;
		repo: string;
		owner: string;
		integration_id?: number;
	};
	'repositories.createDeploymentStatus': {
		owner: string;
		repo: string;
		deployment_id: number | string;
		state:
			| 'error'
			| 'failure'
			| 'inactive'
			| 'in_progress'
			| 'queued'
			| 'pending'
			| 'success';
		target_url?: string;
		log_url?: string;
		description?: string;
		environment?: string;
		environment_url?: string;
		auto_inactive?: boolean;
	};
	'repositories.createDispatchEvent': {
		owner: string;
		repo: string;
		event_type: string;
		client_payload?: Record<string, unknown>;
	};
	'repositories.createForAuthenticatedUser': {
		name: string;
		description?: string;
		homepage?: string;
		private?: boolean;
		has_issues?: boolean;
		has_projects?: boolean;
		has_wiki?: boolean;
		has_discussions?: boolean;
		team_id?: number;
		auto_init?: boolean;
		gitignore_template?: string;
		license_template?: string;
		allow_squash_merge?: boolean;
		allow_merge_commit?: boolean;
		allow_rebase_merge?: boolean;
		allow_auto_merge?: boolean;
		delete_branch_on_merge?: boolean;
		squash_merge_commit_title?: 'PR_TITLE' | 'COMMIT_OR_PR_TITLE';
		squash_merge_commit_message?: 'PR_BODY' | 'COMMIT_MESSAGES' | 'BLANK';
		merge_commit_title?: 'PR_TITLE' | 'MERGE_MESSAGE';
		merge_commit_message?: 'PR_BODY' | 'PR_TITLE' | 'BLANK';
		has_downloads?: boolean;
		is_template?: boolean;
		hash_algorithm?: 'sha1' | 'sha256';
	};
	'repositories.createInOrg': {
		org: string;
		name: string;
		description?: string;
		homepage?: string;
		private?: boolean;
		visibility?: 'public' | 'private';
		has_issues?: boolean;
		has_projects?: boolean;
		has_wiki?: boolean;
		has_downloads?: boolean;
		is_template?: boolean;
		team_id?: number;
		auto_init?: boolean;
		gitignore_template?: string;
		license_template?: string;
		allow_squash_merge?: boolean;
		allow_merge_commit?: boolean;
		allow_rebase_merge?: boolean;
		allow_auto_merge?: boolean;
		delete_branch_on_merge?: boolean;
		use_squash_pr_title_as_default?: boolean;
		squash_merge_commit_title?: 'PR_TITLE' | 'COMMIT_OR_PR_TITLE';
		squash_merge_commit_message?: 'PR_BODY' | 'COMMIT_MESSAGES' | 'BLANK';
		merge_commit_title?: 'PR_TITLE' | 'MERGE_MESSAGE';
		merge_commit_message?: 'PR_BODY' | 'PR_TITLE' | 'BLANK';
		hash_algorithm?: 'sha1' | 'sha256';
		custom_properties?: Record<string, unknown>;
	};
	'repositories.createOrUpdateEnvironment': {
		owner: string;
		repo: string;
		environment_name: string;
		wait_timer?: In_wait_timer;
		prevent_self_review?: In_prevent_self_review;
		reviewers?: Array<{
			type?: In_deployment_reviewer_type;
			id?: number;
		}> | null;
		deployment_branch_policy?: In_deployment_branch_policy_settings;
	};
	'repositories.createOrUpdateFileContents': {
		owner: string;
		repo: string;
		path: string;
		message: string;
		content: string;
		sha?: string;
		branch?: string;
		committer?: {
			name: string;
			email: string;
			date?: string;
		};
		author?: {
			name: string;
			email: string;
			date?: string;
		};
	};
	'repositories.createOrgRuleset': {
		org: string;
		name: string;
		target?: 'branch' | 'tag' | 'push' | 'repository';
		enforcement: In_repository_rule_enforcement;
		bypass_actors?: Array<In_repository_ruleset_bypass_actor>;
		conditions?: In_org_ruleset_conditions;
		rules?: Array<In_org_rules>;
	};
	'repositories.createPagesDeployment': {
		owner: string;
		repo: string;
		artifact_id?: number;
		artifact_url?: string;
		environment?: string;
		pages_build_version: string;
		oidc_token: string;
	};
	'repositories.createPagesSite': {
		owner: string;
		repo: string;
		build_type?: 'legacy' | 'workflow';
		source?: {
			branch: string;
			path?: '/' | '/docs';
		};
	};
	'repositories.createRepoRuleset': {
		owner: string;
		repo: string;
		name: string;
		target?: 'branch' | 'tag' | 'push';
		enforcement: In_repository_rule_enforcement;
		bypass_actors?: Array<In_repository_ruleset_bypass_actor>;
		conditions?: In_repository_ruleset_conditions;
		rules?: Array<In_repository_rule>;
	};
	'repositories.createUsingTemplate': {
		template_owner: string;
		template_repo: string;
		owner?: string;
		name: string;
		description?: string;
		include_all_branches?: boolean;
		private?: boolean;
		custom_properties?: Record<string, unknown>;
	};
	'repositories.createWebhook': {
		owner: string;
		repo: string;
		name?: string;
		config?: {
			url?: In_webhook_config_url;
			content_type?: In_webhook_config_content_type;
			secret?: In_webhook_config_secret;
			insecure_ssl?: In_webhook_config_insecure_ssl;
		};
		events?: Array<string>;
		active?: boolean;
	};
	'repositories.customPropertiesForReposCreateOrUpdateRepositoryValues': {
		owner: string;
		repo: string;
		properties: Array<In_custom_property_value>;
	};
	'repositories.customPropertiesForReposGetRepositoryValues': {
		owner: string;
		repo: string;
	};
	'repositories.declineInvitationForAuthenticatedUser': {
		invitation_id: number | string;
	};
	'repositories.delete': {
		owner: string;
		repo: string;
	};
	'repositories.deleteAccessRestrictions': {
		owner: string;
		repo: string;
		branch: string;
	};
	'repositories.deleteAdminBranchProtection': {
		owner: string;
		repo: string;
		branch: string;
	};
	'repositories.deleteAnEnvironment': {
		owner: string;
		repo: string;
		environment_name: string;
	};
	'repositories.deleteAutolink': {
		owner: string;
		repo: string;
		autolink_id: number | string;
	};
	'repositories.deleteBranchProtection': {
		owner: string;
		repo: string;
		branch: string;
	};
	'repositories.deleteCommitComment': {
		owner: string;
		repo: string;
		comment_id: number | string;
	};
	'repositories.deleteCommitSignatureProtection': {
		owner: string;
		repo: string;
		branch: string;
	};
	'repositories.deleteDeployKey': {
		owner: string;
		repo: string;
		key_id: number | string;
	};
	'repositories.deleteDeployment': {
		owner: string;
		repo: string;
		deployment_id: number | string;
	};
	'repositories.deleteDeploymentBranchPolicy': {
		owner: string;
		repo: string;
		environment_name: string;
		branch_policy_id: number | string;
	};
	'repositories.deleteFile': {
		owner: string;
		repo: string;
		path: string;
		message: string;
		sha: string;
		branch?: string;
		committer?: {
			name?: string;
			email?: string;
		};
		author?: {
			name?: string;
			email?: string;
		};
	};
	'repositories.deleteInvitation': {
		owner: string;
		repo: string;
		invitation_id: number | string;
	};
	'repositories.deleteOrgRuleset': {
		org: string;
		ruleset_id: number | string;
	};
	'repositories.deletePagesSite': {
		owner: string;
		repo: string;
	};
	'repositories.deletePullRequestReviewProtection': {
		owner: string;
		repo: string;
		branch: string;
	};
	'repositories.deleteRelease': {
		owner: string;
		repo: string;
		release_id: number | string;
	};
	'repositories.deleteReleaseAsset': {
		owner: string;
		repo: string;
		asset_id: number | string;
	};
	'repositories.deleteRepoRuleset': {
		owner: string;
		repo: string;
		ruleset_id: number | string;
	};
	'repositories.deleteWebhook': {
		owner: string;
		repo: string;
		hook_id: number | string;
	};
	'repositories.disableAutomatedSecurityFixes': {
		owner: string;
		repo: string;
	};
	'repositories.disableDeploymentProtectionRule': {
		environment_name: string;
		repo: string;
		owner: string;
		protection_rule_id: number | string;
	};
	'repositories.disableImmutableReleases': {
		owner: string;
		repo: string;
	};
	'repositories.disablePrivateVulnerabilityReporting': {
		owner: string;
		repo: string;
	};
	'repositories.disableVulnerabilityAlerts': {
		owner: string;
		repo: string;
	};
	'repositories.downloadTarballArchive': {
		owner: string;
		repo: string;
		ref: string;
	};
	'repositories.downloadZipballArchive': {
		owner: string;
		repo: string;
		ref: string;
	};
	'repositories.enableAutomatedSecurityFixes': {
		owner: string;
		repo: string;
	};
	'repositories.enableImmutableReleases': {
		owner: string;
		repo: string;
	};
	'repositories.enablePrivateVulnerabilityReporting': {
		owner: string;
		repo: string;
	};
	'repositories.enableVulnerabilityAlerts': {
		owner: string;
		repo: string;
	};
	'repositories.generateReleaseNotes': {
		owner: string;
		repo: string;
		tag_name: string;
		target_commitish?: string;
		previous_tag_name?: string;
		configuration_file_path?: string;
	};
	'repositories.getAccessRestrictions': {
		owner: string;
		repo: string;
		branch: string;
	};
	'repositories.getAdminBranchProtection': {
		owner: string;
		repo: string;
		branch: string;
	};
	'repositories.getAllDeploymentProtectionRules': {
		environment_name: string;
		repo: string;
		owner: string;
	};
	'repositories.getAllEnvironments': {
		owner: string;
		repo: string;
		per_page?: number;
		page?: number;
	};
	'repositories.getAllStatusCheckContexts': {
		owner: string;
		repo: string;
		branch: string;
	};
	'repositories.getAllTopics': {
		owner: string;
		repo: string;
		page?: number;
		per_page?: number;
	};
	'repositories.getAppsWithAccessToProtectedBranch': {
		owner: string;
		repo: string;
		branch: string;
	};
	'repositories.getAutolink': {
		owner: string;
		repo: string;
		autolink_id: number | string;
	};
	'repositories.getBranch': {
		owner: string;
		repo: string;
		branch: string;
	};
	'repositories.getBranchProtection': {
		owner: string;
		repo: string;
		branch: string;
	};
	'repositories.getBranchRules': {
		owner: string;
		repo: string;
		branch: string;
		per_page?: number;
		page?: number;
	};
	'repositories.getClones': {
		owner: string;
		repo: string;
		per?: 'day' | 'week';
	};
	'repositories.getCodeFrequencyStats': {
		owner: string;
		repo: string;
	};
	'repositories.getCollaboratorPermissionLevel': {
		owner: string;
		repo: string;
		username: string;
	};
	'repositories.getCombinedStatusForRef': {
		owner: string;
		repo: string;
		ref: string;
		per_page?: number;
		page?: number;
	};
	'repositories.getCommit': {
		owner: string;
		repo: string;
		page?: number;
		per_page?: number;
		ref: string;
	};
	'repositories.getCommitActivityStats': {
		owner: string;
		repo: string;
	};
	'repositories.getCommitComment': {
		owner: string;
		repo: string;
		comment_id: number | string;
	};
	'repositories.getCommitSignatureProtection': {
		owner: string;
		repo: string;
		branch: string;
	};
	'repositories.getCommunityProfileMetrics': {
		owner: string;
		repo: string;
	};
	'repositories.getContributorsStats': {
		owner: string;
		repo: string;
	};
	'repositories.getCustomDeploymentProtectionRule': {
		owner: string;
		repo: string;
		environment_name: string;
		protection_rule_id: number | string;
	};
	'repositories.getDeployKey': {
		owner: string;
		repo: string;
		key_id: number | string;
	};
	'repositories.getDeployment': {
		owner: string;
		repo: string;
		deployment_id: number | string;
	};
	'repositories.getDeploymentBranchPolicy': {
		owner: string;
		repo: string;
		environment_name: string;
		branch_policy_id: number | string;
	};
	'repositories.getDeploymentStatus': {
		owner: string;
		repo: string;
		deployment_id: number | string;
		status_id: number | string;
	};
	'repositories.getEnvironment': {
		owner: string;
		repo: string;
		environment_name: string;
	};
	'repositories.getHashAlgorithm': {
		owner: string;
		repo: string;
	};
	'repositories.getLatestPagesBuild': {
		owner: string;
		repo: string;
	};
	'repositories.getLatestRelease': {
		owner: string;
		repo: string;
	};
	'repositories.getOrgRuleSuite': {
		org: string;
		rule_suite_id: number | string;
		include_metadata?: boolean;
	};
	'repositories.getOrgRuleSuites': {
		org: string;
		ref?: string;
		repository_name?: string;
		time_period?: 'hour' | 'day' | 'week' | 'month';
		actor_name?: string;
		rule_suite_result?: 'pass' | 'fail' | 'bypass' | 'all';
		evaluate_status?: 'all' | 'active' | 'evaluate';
		per_page?: number;
		page?: number;
	};
	'repositories.getOrgRuleset': {
		org: string;
		ruleset_id: number | string;
	};
	'repositories.getOrgRulesets': {
		org: string;
		per_page?: number;
		page?: number;
		targets?: string;
	};
	'repositories.getPages': {
		owner: string;
		repo: string;
	};
	'repositories.getPagesBuild': {
		owner: string;
		repo: string;
		build_id: number | string;
	};
	'repositories.getPagesDeployment': {
		owner: string;
		repo: string;
		pages_deployment_id: number | string;
	};
	'repositories.getPagesHealthCheck': {
		owner: string;
		repo: string;
	};
	'repositories.getParticipationStats': {
		owner: string;
		repo: string;
	};
	'repositories.getPullRequestReviewProtection': {
		owner: string;
		repo: string;
		branch: string;
	};
	'repositories.getPunchCardStats': {
		owner: string;
		repo: string;
	};
	'repositories.getReadme': {
		owner: string;
		repo: string;
		ref?: string;
	};
	'repositories.getReadmeInDirectory': {
		owner: string;
		repo: string;
		dir: string;
		ref?: string;
	};
	'repositories.getReleaseAsset': {
		owner: string;
		repo: string;
		asset_id: number | string;
	};
	'repositories.getReleaseByTag': {
		owner: string;
		repo: string;
		tag: string;
	};
	'repositories.getRepoRuleSuite': {
		owner: string;
		repo: string;
		rule_suite_id: number | string;
		include_metadata?: boolean;
	};
	'repositories.getRepoRuleSuites': {
		owner: string;
		repo: string;
		ref?: string;
		time_period?: 'hour' | 'day' | 'week' | 'month';
		actor_name?: string;
		rule_suite_result?: 'pass' | 'fail' | 'bypass' | 'all';
		evaluate_status?: 'all' | 'active' | 'evaluate';
		per_page?: number;
		page?: number;
	};
	'repositories.getRepoRuleset': {
		owner: string;
		repo: string;
		ruleset_id: number | string;
		includes_parents?: boolean;
	};
	'repositories.getRepoRulesetHistory': {
		owner: string;
		repo: string;
		per_page?: number;
		page?: number;
		ruleset_id: number | string;
	};
	'repositories.getRepoRulesetVersion': {
		owner: string;
		repo: string;
		ruleset_id: number | string;
		version_id: number | string;
	};
	'repositories.getRepoRulesets': {
		owner: string;
		repo: string;
		per_page?: number;
		page?: number;
		includes_parents?: boolean;
		targets?: string;
	};
	'repositories.getStatusChecksProtection': {
		owner: string;
		repo: string;
		branch: string;
	};
	'repositories.getTeamsWithAccessToProtectedBranch': {
		owner: string;
		repo: string;
		branch: string;
	};
	'repositories.getTopPaths': {
		owner: string;
		repo: string;
	};
	'repositories.getTopReferrers': {
		owner: string;
		repo: string;
	};
	'repositories.getUsersWithAccessToProtectedBranch': {
		owner: string;
		repo: string;
		branch: string;
	};
	'repositories.getViews': {
		owner: string;
		repo: string;
		per?: 'day' | 'week';
	};
	'repositories.getWebhook': {
		owner: string;
		repo: string;
		hook_id: number | string;
	};
	'repositories.getWebhookConfigForRepo': {
		owner: string;
		repo: string;
		hook_id: number | string;
	};
	'repositories.getWebhookDelivery': {
		owner: string;
		repo: string;
		hook_id: number | string;
		delivery_id: number | string;
	};
	'repositories.listActivities': {
		owner: string;
		repo: string;
		direction?: 'asc' | 'desc';
		per_page?: number;
		before?: string;
		after?: string;
		ref?: string;
		actor?: string;
		time_period?: 'day' | 'week' | 'month' | 'quarter' | 'year';
		activity_type?:
			| 'push'
			| 'force_push'
			| 'branch_creation'
			| 'branch_deletion'
			| 'pr_merge'
			| 'merge_queue_merge';
	};
	'repositories.listAttestations': {
		owner: string;
		repo: string;
		per_page?: number;
		before?: string;
		after?: string;
		subject_digest: string;
		predicate_type?: string;
	};
	'repositories.listAutolinks': {
		owner: string;
		repo: string;
	};
	'repositories.listBranchesForHeadCommit': {
		owner: string;
		repo: string;
		commit_sha: string;
	};
	'repositories.listCollaborators': {
		owner: string;
		repo: string;
		affiliation?: 'outside' | 'direct' | 'all';
		permission?: 'pull' | 'triage' | 'moderate' | 'push' | 'maintain' | 'admin';
		per_page?: number;
		page?: number;
	};
	'repositories.listCommentsForCommit': {
		owner: string;
		repo: string;
		commit_sha: string;
		per_page?: number;
		page?: number;
	};
	'repositories.listCommitCommentsForRepo': {
		owner: string;
		repo: string;
		per_page?: number;
		page?: number;
	};
	'repositories.listCommitStatusesForRef': {
		owner: string;
		repo: string;
		ref: string;
		per_page?: number;
		page?: number;
	};
	'repositories.listContributors': {
		owner: string;
		repo: string;
		anon?: string;
		per_page?: number;
		page?: number;
	};
	'repositories.listCustomDeploymentRuleIntegrations': {
		environment_name: string;
		repo: string;
		owner: string;
		page?: number;
		per_page?: number;
	};
	'repositories.listDeployKeys': {
		owner: string;
		repo: string;
		per_page?: number;
		page?: number;
	};
	'repositories.listDeploymentBranchPolicies': {
		owner: string;
		repo: string;
		environment_name: string;
		per_page?: number;
		page?: number;
	};
	'repositories.listDeploymentStatuses': {
		owner: string;
		repo: string;
		deployment_id: number | string;
		per_page?: number;
		page?: number;
	};
	'repositories.listDeployments': {
		owner: string;
		repo: string;
		sha?: string;
		ref?: string;
		task?: string;
		environment?: string | null;
		per_page?: number;
		page?: number;
	};
	'repositories.listForOrg': {
		org: string;
		type?: 'all' | 'public' | 'private' | 'forks' | 'sources' | 'member';
		sort?: 'created' | 'updated' | 'pushed' | 'full_name';
		direction?: 'asc' | 'desc';
		per_page?: number;
		page?: number;
	};
	'repositories.listInvitations': {
		owner: string;
		repo: string;
		per_page?: number;
		page?: number;
	};
	'repositories.listInvitationsForAuthenticatedUser': {
		per_page?: number;
		page?: number;
	};
	'repositories.listIssueTypes': {
		owner: string;
		repo: string;
	};
	'repositories.listLanguages': {
		owner: string;
		repo: string;
	};
	'repositories.listPagesBuilds': {
		owner: string;
		repo: string;
		per_page?: number;
		page?: number;
	};
	'repositories.listPlanningStatuses': {
		owner: string;
		repo: string;
	};
	'repositories.listPublic': {
		since?: number;
	};
	'repositories.listPullRequestsAssociatedWithCommit': {
		owner: string;
		repo: string;
		commit_sha: string;
		per_page?: number;
		page?: number;
	};
	'repositories.listReleaseAssets': {
		owner: string;
		repo: string;
		release_id: number | string;
		per_page?: number;
		page?: number;
	};
	'repositories.listTags': {
		owner: string;
		repo: string;
		per_page?: number;
		page?: number;
	};
	'repositories.listTeams': {
		owner: string;
		repo: string;
		per_page?: number;
		page?: number;
	};
	'repositories.listWebhookDeliveries': {
		owner: string;
		repo: string;
		hook_id: number | string;
		per_page?: number;
		cursor?: string;
		status?: 'success' | 'failure';
	};
	'repositories.listWebhooks': {
		owner: string;
		repo: string;
		per_page?: number;
		page?: number;
	};
	'repositories.merge': {
		owner: string;
		repo: string;
		base: string;
		head: string;
		commit_message?: string;
	};
	'repositories.mergeUpstream': {
		owner: string;
		repo: string;
		branch: string;
	};
	'repositories.pingWebhook': {
		owner: string;
		repo: string;
		hook_id: number | string;
	};
	'repositories.redeliverWebhookDelivery': {
		owner: string;
		repo: string;
		hook_id: number | string;
		delivery_id: number | string;
	};
	'repositories.removeAppAccessRestrictions': {
		owner: string;
		repo: string;
		branch: string;
		apps: Array<string>;
	};
	'repositories.removeCollaborator': {
		owner: string;
		repo: string;
		username: string;
	};
	'repositories.removeStatusCheckContexts': {
		owner: string;
		repo: string;
		branch: string;
		contexts: Array<string>;
	};
	'repositories.removeStatusCheckProtection': {
		owner: string;
		repo: string;
		branch: string;
	};
	'repositories.removeTeamAccessRestrictions': {
		owner: string;
		repo: string;
		branch: string;
		teams: Array<string>;
	};
	'repositories.removeUserAccessRestrictions': {
		owner: string;
		repo: string;
		branch: string;
		users: Array<string>;
	};
	'repositories.renameBranch': {
		owner: string;
		repo: string;
		branch: string;
		new_name: string;
	};
	'repositories.replaceAllTopics': {
		owner: string;
		repo: string;
		names: Array<string>;
	};
	'repositories.requestPagesBuild': {
		owner: string;
		repo: string;
	};
	'repositories.setAdminBranchProtection': {
		owner: string;
		repo: string;
		branch: string;
	};
	'repositories.setAppAccessRestrictions': {
		owner: string;
		repo: string;
		branch: string;
		apps: Array<string>;
	};
	'repositories.setStatusCheckContexts': {
		owner: string;
		repo: string;
		branch: string;
		contexts: Array<string>;
	};
	'repositories.setTeamAccessRestrictions': {
		owner: string;
		repo: string;
		branch: string;
		teams: Array<string>;
	};
	'repositories.setUserAccessRestrictions': {
		owner: string;
		repo: string;
		branch: string;
		users: Array<string>;
	};
	'repositories.testPushWebhook': {
		owner: string;
		repo: string;
		hook_id: number | string;
	};
	'repositories.transfer': {
		owner: string;
		repo: string;
		new_owner: string;
		new_name?: string;
		team_ids?: Array<number>;
	};
	'repositories.update': {
		owner: string;
		repo: string;
		name?: string;
		description?: string;
		homepage?: string;
		private?: boolean;
		visibility?: 'public' | 'private';
		security_and_analysis?: {
			advanced_security?: {
				status?: string;
			};
			code_security?: {
				status?: string;
			};
			secret_scanning?: {
				status?: string;
			};
			secret_scanning_push_protection?: {
				status?: string;
			};
			secret_scanning_ai_detection?: {
				status?: string;
			};
			secret_scanning_non_provider_patterns?: {
				status?: string;
			};
			secret_scanning_delegated_alert_dismissal?: {
				status?: string;
			};
			secret_scanning_delegated_bypass?: {
				status?: string;
			};
			secret_scanning_delegated_bypass_options?: {
				reviewers?: Array<{
					reviewer_id: number;
					reviewer_type: 'TEAM' | 'ROLE';
					mode?: 'ALWAYS' | 'EXEMPT';
				}>;
			};
		} | null;
		has_issues?: boolean;
		has_projects?: boolean;
		has_wiki?: boolean;
		has_pull_requests?: boolean;
		pull_request_creation_policy?: 'all' | 'collaborators_only';
		is_template?: boolean;
		default_branch?: string;
		allow_squash_merge?: boolean;
		allow_merge_commit?: boolean;
		allow_rebase_merge?: boolean;
		allow_auto_merge?: boolean;
		delete_branch_on_merge?: boolean;
		allow_update_branch?: boolean;
		use_squash_pr_title_as_default?: boolean;
		squash_merge_commit_title?: 'PR_TITLE' | 'COMMIT_OR_PR_TITLE';
		squash_merge_commit_message?: 'PR_BODY' | 'COMMIT_MESSAGES' | 'BLANK';
		merge_commit_title?: 'PR_TITLE' | 'MERGE_MESSAGE';
		merge_commit_message?: 'PR_BODY' | 'PR_TITLE' | 'BLANK';
		archived?: boolean;
		allow_forking?: boolean;
		web_commit_signoff_required?: boolean;
	};
	'repositories.updateBranchProtection': {
		owner: string;
		repo: string;
		branch: string;
		required_status_checks: {
			strict: boolean;
			contexts: Array<string>;
			checks?: Array<{
				context: string;
				app_id?: number;
			}>;
		} | null;
		enforce_admins: boolean | null;
		required_pull_request_reviews: {
			dismissal_restrictions?: {
				users?: Array<string>;
				teams?: Array<string>;
				apps?: Array<string>;
			};
			dismiss_stale_reviews?: boolean;
			require_code_owner_reviews?: boolean;
			required_approving_review_count?: number;
			require_last_push_approval?: boolean;
			bypass_pull_request_allowances?: {
				users?: Array<string>;
				teams?: Array<string>;
				apps?: Array<string>;
			};
		} | null;
		restrictions: {
			users: Array<string>;
			teams: Array<string>;
			apps?: Array<string>;
		} | null;
		required_linear_history?: boolean;
		allow_force_pushes?: boolean | null;
		allow_deletions?: boolean;
		block_creations?: boolean;
		required_conversation_resolution?: boolean;
		lock_branch?: boolean;
		allow_fork_syncing?: boolean;
	};
	'repositories.updateCommitComment': {
		owner: string;
		repo: string;
		comment_id: number | string;
		body: string;
	};
	'repositories.updateDeploymentBranchPolicy': {
		owner: string;
		repo: string;
		environment_name: string;
		branch_policy_id: number | string;
		name: string;
	};
	'repositories.updateInformationAboutPagesSite': {
		owner: string;
		repo: string;
		cname?: string | null;
		https_enforced?: boolean;
		build_type?: 'legacy' | 'workflow';
		source?:
			| ('gh-pages' | 'master' | 'master /docs')
			| {
					branch: string;
					path: '/' | '/docs';
			  };
		public?: unknown;
	};
	'repositories.updateInvitation': {
		owner: string;
		repo: string;
		invitation_id: number | string;
		permissions?:
			| 'read'
			| 'write'
			| 'maintain'
			| 'triage'
			| 'moderate'
			| 'admin';
	};
	'repositories.updateOrgRuleset': {
		org: string;
		ruleset_id: number | string;
		name?: string;
		target?: 'branch' | 'tag' | 'push' | 'repository';
		enforcement?: In_repository_rule_enforcement;
		bypass_actors?: Array<In_repository_ruleset_bypass_actor>;
		conditions?: In_org_ruleset_conditions;
		rules?: Array<In_org_rules>;
	};
	'repositories.updatePullRequestReviewProtection': {
		owner: string;
		repo: string;
		branch: string;
		dismissal_restrictions?: {
			users?: Array<string>;
			teams?: Array<string>;
			apps?: Array<string>;
		};
		dismiss_stale_reviews?: boolean;
		require_code_owner_reviews?: boolean;
		required_approving_review_count?: number;
		require_last_push_approval?: boolean;
		bypass_pull_request_allowances?: {
			users?: Array<string>;
			teams?: Array<string>;
			apps?: Array<string>;
		};
	};
	'repositories.updateReleaseAsset': {
		owner: string;
		repo: string;
		asset_id: number | string;
		name?: string;
		label?: string;
		state?: string;
	};
	'repositories.updateRepoRuleset': {
		owner: string;
		repo: string;
		ruleset_id: number | string;
		name?: string;
		target?: 'branch' | 'tag' | 'push';
		enforcement?: In_repository_rule_enforcement;
		bypass_actors?: Array<In_repository_ruleset_bypass_actor>;
		conditions?: In_repository_ruleset_conditions;
		rules?: Array<In_repository_rule>;
	};
	'repositories.updateStatusCheckProtection': {
		owner: string;
		repo: string;
		branch: string;
		strict?: boolean;
		contexts?: Array<string>;
		checks?: Array<{
			context: string;
			app_id?: number;
		}>;
	};
	'repositories.updateWebhook': {
		owner: string;
		repo: string;
		hook_id: number | string;
		config?: In_webhook_config;
		events?: Array<string>;
		add_events?: Array<string>;
		remove_events?: Array<string>;
		active?: boolean;
	};
	'repositories.updateWebhookConfigForRepo': {
		owner: string;
		repo: string;
		hook_id: number | string;
		url?: In_webhook_config_url;
		content_type?: In_webhook_config_content_type;
		secret?: In_webhook_config_secret;
		insecure_ssl?: In_webhook_config_insecure_ssl;
	};
	'repositories.uploadReleaseAsset': {
		owner: string;
		repo: string;
		release_id: number | string;
		name: string;
		label?: string;
		file: FileInput;
	};
	'search.code': {
		q: string;
		sort?: 'indexed';
		order?: 'desc' | 'asc';
		per_page?: number;
		page?: number;
	};
	'search.commits': {
		q: string;
		sort?: 'author-date' | 'committer-date';
		order?: 'desc' | 'asc';
		per_page?: number;
		page?: number;
	};
	'search.labels': {
		repository_id: number;
		q: string;
		sort?: 'created' | 'updated';
		order?: 'desc' | 'asc';
		per_page?: number;
		page?: number;
	};
	'search.topics': {
		q: string;
		per_page?: number;
		page?: number;
	};
	'secretScanning.bulkCreateOrgCustomPatterns': {
		org: string;
		patterns: Array<In_secret_scanning_custom_pattern_to_create>;
	};
	'secretScanning.bulkCreateRepoCustomPatterns': {
		owner: string;
		repo: string;
		patterns: Array<In_secret_scanning_custom_pattern_to_create>;
	};
	'secretScanning.bulkDeleteOrgCustomPatterns': {
		org: string;
		patterns: Array<In_secret_scanning_custom_pattern_to_delete>;
		post_delete_action?: 'delete_alerts' | 'resolve_alerts';
	};
	'secretScanning.bulkDeleteRepoCustomPatterns': {
		owner: string;
		repo: string;
		patterns: Array<In_secret_scanning_custom_pattern_to_delete>;
		post_delete_action?: 'delete_alerts' | 'resolve_alerts';
	};
	'secretScanning.createPushProtectionBypass': {
		owner: string;
		repo: string;
		reason: In_secret_scanning_push_protection_bypass_reason;
		placeholder_id: In_secret_scanning_push_protection_bypass_placeholder_id;
	};
	'secretScanning.getAlert': {
		owner: string;
		repo: string;
		alert_number: In_alert_number;
		hide_secret?: boolean;
	};
	'secretScanning.getScanHistory': {
		owner: string;
		repo: string;
	};
	'secretScanning.listAlertsForOrg': {
		org: string;
		state?: 'open' | 'resolved';
		secret_type?: string;
		exclude_secret_types?: string;
		exclude_providers?: string;
		providers?: string;
		resolution?: string;
		assignee?: string;
		sort?: 'created' | 'updated';
		direction?: 'asc' | 'desc';
		page?: number;
		per_page?: number;
		before?: string;
		after?: string;
		validity?: string;
		is_publicly_leaked?: boolean;
		is_multi_repo?: boolean;
		hide_secret?: boolean;
		is_bypassed?: boolean;
		included_metadata?: string;
		owner_email_hash?: string;
	};
	'secretScanning.listAlertsForRepo': {
		owner: string;
		repo: string;
		state?: 'open' | 'resolved';
		secret_type?: string;
		exclude_secret_types?: string;
		exclude_providers?: string;
		providers?: string;
		resolution?: string;
		assignee?: string;
		sort?: 'created' | 'updated';
		direction?: 'asc' | 'desc';
		page?: number;
		per_page?: number;
		before?: string;
		after?: string;
		validity?: string;
		is_publicly_leaked?: boolean;
		is_multi_repo?: boolean;
		hide_secret?: boolean;
		is_bypassed?: boolean;
		included_metadata?: string;
		owner_email_hash?: string;
	};
	'secretScanning.listLocationsForAlert': {
		owner: string;
		repo: string;
		alert_number: In_alert_number;
		page?: number;
		per_page?: number;
	};
	'secretScanning.listOrgCustomPatterns': {
		org: string;
		state?: 'published' | 'unpublished';
		push_protection?: 'enabled' | 'disabled';
		sort?: 'created' | 'updated' | 'name';
		direction?: 'asc' | 'desc';
		before?: string;
		after?: string;
	};
	'secretScanning.listOrgPatternConfigs': {
		org: string;
	};
	'secretScanning.listRepoCustomPatterns': {
		owner: string;
		repo: string;
		state?: 'published' | 'unpublished';
		push_protection?: 'enabled' | 'disabled';
		sort?: 'created' | 'updated' | 'name';
		direction?: 'asc' | 'desc';
		before?: string;
		after?: string;
	};
	'secretScanning.updateAlert': {
		owner: string;
		repo: string;
		alert_number: In_alert_number;
		state?: In_secret_scanning_alert_state;
		resolution?: In_secret_scanning_alert_resolution;
		resolution_comment?: In_secret_scanning_alert_resolution_comment;
		assignee?: In_secret_scanning_alert_assignee;
		validity?: ('active' | 'inactive') | null;
	};
	'secretScanning.updateOrgCustomPattern': {
		org: string;
		pattern_id: number | string;
		pattern?: string;
		start_delimiter?: string;
		end_delimiter?: string;
		must_match?: Array<string>;
		must_not_match?: Array<string>;
		custom_pattern_version: In_secret_scanning_row_version;
	};
	'secretScanning.updateOrgPatternConfigs': {
		org: string;
		pattern_config_version?: In_secret_scanning_row_version;
		provider_pattern_settings?: Array<{
			token_type?: string;
			push_protection_setting?: 'not-set' | 'disabled' | 'enabled';
		}>;
		custom_pattern_settings?: Array<{
			token_type?: string;
			custom_pattern_version?: In_secret_scanning_row_version;
			push_protection_setting?: 'disabled' | 'enabled';
		}>;
	};
	'secretScanning.updateRepoCustomPattern': {
		owner: string;
		repo: string;
		pattern_id: number | string;
		pattern?: string;
		start_delimiter?: string;
		end_delimiter?: string;
		must_match?: Array<string>;
		must_not_match?: Array<string>;
		custom_pattern_version: In_secret_scanning_row_version;
	};
	'securityAdvisories.createFork': {
		owner: string;
		repo: string;
		ghsa_id: string;
	};
	'securityAdvisories.createPrivateVulnerabilityReport': {
		owner: string;
		repo: string;
		summary: string;
		description: string;
		vulnerabilities?: Array<{
			package: {
				ecosystem: In_security_advisory_ecosystems;
				name?: string | null;
			};
			vulnerable_version_range?: string | null;
			patched_versions?: string | null;
			vulnerable_functions?: Array<string> | null;
		}> | null;
		cwe_ids?: Array<string> | null;
		severity?: ('critical' | 'high' | 'medium' | 'low') | null;
		cvss_vector_string?: string | null;
		start_private_fork?: boolean;
	};
	'securityAdvisories.createRepositoryAdvisory': {
		owner: string;
		repo: string;
		summary: string;
		description: string;
		cve_id?: string | null;
		vulnerabilities: Array<{
			package: {
				ecosystem: In_security_advisory_ecosystems;
				name?: string | null;
			};
			vulnerable_version_range?: string | null;
			patched_versions?: string | null;
			vulnerable_functions?: Array<string> | null;
		}>;
		cwe_ids?: Array<string> | null;
		credits?: Array<{
			login: string;
			type: In_security_advisory_credit_types;
		}> | null;
		severity?: ('critical' | 'high' | 'medium' | 'low') | null;
		cvss_vector_string?: string | null;
		start_private_fork?: boolean;
	};
	'securityAdvisories.createRepositoryAdvisoryComment': {
		owner: string;
		repo: string;
		ghsa_id: string;
		body: string;
	};
	'securityAdvisories.createRepositoryAdvisoryCveRequest': {
		owner: string;
		repo: string;
		ghsa_id: string;
	};
	'securityAdvisories.getGlobalAdvisory': {
		ghsa_id: string;
	};
	'securityAdvisories.getRepositoryAdvisory': {
		owner: string;
		repo: string;
		ghsa_id: string;
	};
	'securityAdvisories.getRepositoryAdvisoryComment': {
		owner: string;
		repo: string;
		ghsa_id: string;
		comment_id: number | string;
	};
	'securityAdvisories.listGlobalAdvisories': {
		ghsa_id?: string;
		type?: 'reviewed' | 'malware' | 'unreviewed';
		cve_id?: string;
		ecosystem?: In_security_advisory_ecosystems;
		severity?: 'unknown' | 'low' | 'medium' | 'high' | 'critical';
		cwes?: string | Array<string>;
		is_withdrawn?: boolean;
		affects?: string | Array<string>;
		published?: string;
		updated?: string;
		modified?: string;
		epss_percentage?: string;
		epss_percentile?: string;
		before?: string;
		after?: string;
		direction?: 'asc' | 'desc';
		per_page?: number;
		sort?: 'updated' | 'published' | 'epss_percentage' | 'epss_percentile';
	};
	'securityAdvisories.listOrgRepositoryAdvisories': {
		org: string;
		direction?: 'asc' | 'desc';
		sort?: 'created' | 'updated' | 'published';
		before?: string;
		after?: string;
		per_page?: number;
		state?: 'triage' | 'draft' | 'published' | 'closed';
	};
	'securityAdvisories.listRepositoryAdvisories': {
		owner: string;
		repo: string;
		direction?: 'asc' | 'desc';
		sort?: 'created' | 'updated' | 'published';
		before?: string;
		after?: string;
		per_page?: number;
		state?: 'triage' | 'draft' | 'published' | 'closed';
	};
	'securityAdvisories.listRepositoryAdvisoryComments': {
		owner: string;
		repo: string;
		ghsa_id: string;
		since?: string;
		per_page?: number;
		page?: number;
	};
	'securityAdvisories.updateRepositoryAdvisory': {
		owner: string;
		repo: string;
		ghsa_id: string;
		summary?: string;
		description?: string;
		cve_id?: string | null;
		vulnerabilities?: Array<{
			package: {
				ecosystem: In_security_advisory_ecosystems;
				name?: string | null;
			};
			vulnerable_version_range?: string | null;
			patched_versions?: string | null;
			vulnerable_functions?: Array<string> | null;
		}>;
		cwe_ids?: Array<string> | null;
		credits?: Array<{
			login: string;
			type: In_security_advisory_credit_types;
		}> | null;
		severity?: ('critical' | 'high' | 'medium' | 'low') | null;
		cvss_vector_string?: string | null;
		state?: 'published' | 'closed' | 'draft';
		collaborating_users?: Array<string> | null;
		collaborating_teams?: Array<string> | null;
	};
	'securityAdvisories.updateRepositoryAdvisoryComment': {
		owner: string;
		repo: string;
		ghsa_id: string;
		comment_id: number | string;
		body: string;
	};
	'teams.addOrUpdateMembershipForUserInOrg': {
		org: string;
		team_slug: string;
		username: string;
		role?: 'member' | 'maintainer';
	};
	'teams.addOrUpdateRepoPermissionsInOrg': {
		org: string;
		team_slug: string;
		owner: string;
		repo: string;
		permission?: string;
	};
	'teams.checkPermissionsForRepoInOrg': {
		org: string;
		team_slug: string;
		owner: string;
		repo: string;
	};
	'teams.create': {
		org: string;
		name: string;
		description?: string;
		maintainers?: Array<string>;
		repo_names?: Array<string>;
		privacy?: 'secret' | 'closed';
		notification_setting?: 'notifications_enabled' | 'notifications_disabled';
		permission?: 'pull' | 'push';
		parent_team_id?: number;
		parent_team_slug?: string;
	};
	'teams.deleteInOrg': {
		org: string;
		team_slug: string;
	};
	'teams.getByName': {
		org: string;
		team_slug: string;
	};
	'teams.getMembershipForUserInOrg': {
		org: string;
		team_slug: string;
		username: string;
	};
	'teams.list': {
		org: string;
		per_page?: number;
		page?: number;
		team_type?: 'all' | 'enterprise' | 'organization';
	};
	'teams.listChildInOrg': {
		org: string;
		team_slug: string;
		per_page?: number;
		page?: number;
	};
	'teams.listForAuthenticatedUser': {
		per_page?: number;
		page?: number;
	};
	'teams.listMembersInOrg': {
		org: string;
		team_slug: string;
		role?: 'member' | 'maintainer' | 'all';
		per_page?: number;
		page?: number;
	};
	'teams.listPendingInvitationsInOrg': {
		org: string;
		team_slug: string;
		per_page?: number;
		page?: number;
	};
	'teams.listReposInOrg': {
		org: string;
		team_slug: string;
		per_page?: number;
		page?: number;
	};
	'teams.removeMembershipForUserInOrg': {
		org: string;
		team_slug: string;
		username: string;
	};
	'teams.removeRepoInOrg': {
		org: string;
		team_slug: string;
		owner: string;
		repo: string;
	};
	'teams.updateInOrg': {
		org: string;
		team_slug: string;
		name?: string;
		description?: string;
		privacy?: 'secret' | 'closed';
		notification_setting?: 'notifications_enabled' | 'notifications_disabled';
		permission?: 'pull' | 'push' | 'admin';
		parent_team_id?: number | null;
		parent_team_slug?: string | null;
	};
	'users.addEmailForAuthenticatedUser': {
		emails: Array<string>;
	};
	'users.addSocialAccountForAuthenticatedUser': {
		account_urls: Array<string>;
	};
	'users.block': {
		username: string;
	};
	'users.checkBlocked': {
		username: string;
	};
	'users.checkFollowingForUser': {
		username: string;
		target_user: string;
	};
	'users.checkPersonIsFollowedByAuthenticated': {
		username: string;
	};
	'users.createGpgKeyForAuthenticatedUser': {
		name?: string;
		armored_public_key: string;
	};
	'users.createIssueFieldForAuthenticatedUser': {
		name: string;
		description?: string | null;
		data_type: 'text' | 'date' | 'single_select' | 'multi_select' | 'number';
		visibility?: 'restricted' | 'all';
		options?: Array<{
			name: string;
			description?: string | null;
			color:
				| 'gray'
				| 'blue'
				| 'green'
				| 'yellow'
				| 'orange'
				| 'red'
				| 'pink'
				| 'purple';
			priority: number;
		}> | null;
	};
	'users.createIssueTypeForAuthenticatedUser': {
		name: string;
		is_enabled: boolean;
		description?: string | null;
		color?:
			| (
					| 'gray'
					| 'blue'
					| 'green'
					| 'yellow'
					| 'orange'
					| 'red'
					| 'pink'
					| 'purple'
			  )
			| null;
	};
	'users.createPublicSshKeyForAuthenticatedUser': {
		title?: string;
		key: string;
	};
	'users.createSshSigningKeyForAuthenticatedUser': {
		title?: string;
		key: string;
	};
	'users.deleteAttestationsBulk': {
		username: string;
		subject_digests?: Array<string>;
		attestation_ids?: Array<number>;
	};
	'users.deleteAttestationsById': {
		username: string;
		attestation_id: number | string;
	};
	'users.deleteAttestationsBySubjectDigest': {
		username: string;
		subject_digest: string;
	};
	'users.deleteEmailForAuthenticatedUser': {
		emails: Array<string>;
	};
	'users.deleteGpgKeyForAuthenticatedUser': {
		gpg_key_id: number | string;
	};
	'users.deleteIssueFieldForAuthenticatedUser': {
		issue_field_id: number | string;
	};
	'users.deleteIssueTypeForAuthenticatedUser': {
		issue_type_id: number | string;
	};
	'users.deletePublicSshKeyForAuthenticatedUser': {
		key_id: number | string;
	};
	'users.deleteSocialAccountForAuthenticatedUser': {
		account_urls: Array<string>;
	};
	'users.deleteSshSigningKeyForAuthenticatedUser': {
		ssh_signing_key_id: number | string;
	};
	'users.follow': {
		username: string;
	};
	'users.getGpgKeyForAuthenticatedUser': {
		gpg_key_id: number | string;
	};
	'users.getPublicSshKeyForAuthenticatedUser': {
		key_id: number | string;
	};
	'users.getSshSigningKeyForAuthenticatedUser': {
		ssh_signing_key_id: number | string;
	};
	'users.listAttestations': {
		per_page?: number;
		before?: string;
		after?: string;
		username: string;
		subject_digest: string;
		predicate_type?: string;
	};
	'users.listAttestationsBulk': {
		per_page?: number;
		before?: string;
		after?: string;
		username: string;
		subject_digests: Array<string>;
		predicate_type?: string;
	};
	'users.listBlockedByAuthenticatedUser': {
		per_page?: number;
		page?: number;
	};
	'users.listEmailsForAuthenticatedUser': {
		per_page?: number;
		page?: number;
	};
	'users.listFollowedByAuthenticatedUser': {
		per_page?: number;
		page?: number;
	};
	'users.listFollowersForAuthenticatedUser': {
		per_page?: number;
		page?: number;
	};
	'users.listFollowersForUser': {
		username: string;
		per_page?: number;
		page?: number;
	};
	'users.listFollowingForUser': {
		username: string;
		per_page?: number;
		page?: number;
	};
	'users.listGpgKeysForAuthenticatedUser': {
		per_page?: number;
		page?: number;
	};
	'users.listGpgKeysForUser': {
		username: string;
		per_page?: number;
		page?: number;
	};
	'users.listIssueFieldsForAuthenticatedUser': Record<string, unknown>;
	'users.listIssueTypesForAuthenticatedUser': Record<string, unknown>;
	'users.listPublicEmailsForAuthenticatedUser': {
		per_page?: number;
		page?: number;
	};
	'users.listPublicKeysForUser': {
		username: string;
		per_page?: number;
		page?: number;
	};
	'users.listPublicSshKeysForAuthenticatedUser': {
		per_page?: number;
		page?: number;
	};
	'users.listSocialAccountsForAuthenticatedUser': {
		per_page?: number;
		page?: number;
	};
	'users.listSocialAccountsForUser': {
		username: string;
		per_page?: number;
		page?: number;
	};
	'users.listSshSigningKeysForAuthenticatedUser': {
		per_page?: number;
		page?: number;
	};
	'users.listSshSigningKeysForUser': {
		username: string;
		per_page?: number;
		page?: number;
	};
	'users.setPrimaryEmailVisibilityForAuthenticatedUser': {
		visibility: 'public' | 'private';
	};
	'users.unblock': {
		username: string;
	};
	'users.unfollow': {
		username: string;
	};
	'users.updateIssueFieldForAuthenticatedUser': {
		issue_field_id: number | string;
		name?: string;
		description?: string | null;
		visibility?: 'restricted' | 'all';
		options?: Array<{
			id?: number;
			name: string;
			description?: string | null;
			color:
				| 'gray'
				| 'blue'
				| 'green'
				| 'yellow'
				| 'orange'
				| 'red'
				| 'pink'
				| 'purple';
			priority: number;
		}>;
	};
	'users.updateIssueTypeForAuthenticatedUser': {
		issue_type_id: number | string;
		name: string;
		is_enabled: boolean;
		description?: string | null;
		color?:
			| (
					| 'gray'
					| 'blue'
					| 'green'
					| 'yellow'
					| 'orange'
					| 'red'
					| 'pink'
					| 'purple'
			  )
			| null;
	};
};
export type GithubOperationOutputs = {
	'actions.addCustomLabelsToSelfHostedRunnerForOrg': {
		total_count?: number | null;
		labels?: Array<Out_runner_label | null> | null;
	} & Record<string, unknown>;
	'actions.addCustomLabelsToSelfHostedRunnerForRepo': {
		total_count?: number | null;
		labels?: Array<Out_runner_label | null> | null;
	} & Record<string, unknown>;
	'actions.addRepoAccessToSelfHostedRunnerGroupInOrg': undefined;
	'actions.addSelectedRepoToOrgSecret': undefined;
	'actions.addSelectedRepoToOrgVariable': undefined;
	'actions.addSelfHostedRunnerToGroupForOrg': undefined;
	'actions.approveWorkflowRun': Out_empty_object;
	'actions.cancelWorkflowRun': Out_empty_object;
	'actions.createEnvironmentVariable': Out_empty_object;
	'actions.createHostedRunnerForOrg': Out_actions_hosted_runner;
	'actions.createOrUpdateEnvironmentSecret': Out_empty_object | undefined;
	'actions.createOrUpdateOrgSecret': Out_empty_object | undefined;
	'actions.createOrUpdateRepoSecret': Out_empty_object | undefined;
	'actions.createOrgActionsPolicy': Out_actions_policy;
	'actions.createOrgVariable': Out_empty_object;
	'actions.createRegistrationTokenForOrg': Out_authentication_token;
	'actions.createRegistrationTokenForRepo': Out_authentication_token;
	'actions.createRemoveTokenForOrg': Out_authentication_token;
	'actions.createRemoveTokenForRepo': Out_authentication_token;
	'actions.createRepoActionsPolicy': Out_actions_policy;
	'actions.createRepoVariable': Out_empty_object;
	'actions.createSelfHostedRunnerGroupForOrg': Out_runner_groups_org;
	'actions.createWorkflowDispatch': Out_workflow_dispatch_response | undefined;
	'actions.deleteActionsCacheById': undefined;
	'actions.deleteActionsCacheByKey': Out_actions_cache_list;
	'actions.deleteArtifact': undefined;
	'actions.deleteCustomImageFromOrg': undefined;
	'actions.deleteCustomImageVersionFromOrg': undefined;
	'actions.deleteEnvironmentSecret': undefined;
	'actions.deleteEnvironmentVariable': undefined;
	'actions.deleteHostedRunnerForOrg': Out_actions_hosted_runner;
	'actions.deleteOrgActionsPolicy': undefined;
	'actions.deleteOrgSecret': undefined;
	'actions.deleteOrgVariable': undefined;
	'actions.deleteRepoActionsPolicy': undefined;
	'actions.deleteRepoSecret': undefined;
	'actions.deleteRepoVariable': undefined;
	'actions.deleteSelfHostedRunnerFromOrg': undefined;
	'actions.deleteSelfHostedRunnerFromRepo': undefined;
	'actions.deleteSelfHostedRunnerGroupFromOrg': undefined;
	'actions.deleteWorkflowRun': undefined;
	'actions.deleteWorkflowRunLogs': undefined;
	'actions.disableSelectedRepositoryGithubActionsOrganization': undefined;
	'actions.disableSelectedRepositorySelfHostedRunnersOrganization': undefined;
	'actions.disableWorkflow': undefined;
	'actions.downloadArtifact': FileOutput;
	'actions.downloadJobLogsForWorkflowRun': FileOutput;
	'actions.downloadStepLogsForWorkflowRunJob': FileOutput;
	'actions.downloadWorkflowRunAttemptLogs': FileOutput;
	'actions.downloadWorkflowRunLogs': FileOutput;
	'actions.enableSelectedRepositoryGithubActionsOrganization': undefined;
	'actions.enableSelectedRepositorySelfHostedRunnersOrganization': undefined;
	'actions.enableWorkflow': undefined;
	'actions.forceCancelWorkflowRun': Out_empty_object;
	'actions.generateRunnerJitconfigForOrg': {
		runner?: Out_runner | null;
		encoded_jit_config?: string | null;
	} & Record<string, unknown>;
	'actions.generateRunnerJitconfigForRepo': {
		runner?: Out_runner | null;
		encoded_jit_config?: string | null;
	} & Record<string, unknown>;
	'actions.getActionsCacheList': Out_actions_cache_list;
	'actions.getActionsCacheRetentionLimitForEnterprise': Out_actions_cache_retention_limit_for_enterprise;
	'actions.getActionsCacheRetentionLimitForOrganization': Out_actions_cache_retention_limit_for_organization;
	'actions.getActionsCacheRetentionLimitForRepository': Out_actions_cache_retention_limit_for_repository;
	'actions.getActionsCacheStorageLimitForEnterprise': Out_actions_cache_storage_limit_for_enterprise;
	'actions.getActionsCacheStorageLimitForOrganization': Out_actions_cache_storage_limit_for_organization;
	'actions.getActionsCacheStorageLimitForRepository': Out_actions_cache_storage_limit_for_repository;
	'actions.getActionsCacheUsage': Out_actions_cache_usage_by_repository;
	'actions.getActionsCacheUsageByRepoForOrg': {
		total_count?: number | null;
		repository_cache_usages?: Array<Out_actions_cache_usage_by_repository | null> | null;
	} & Record<string, unknown>;
	'actions.getActionsCacheUsageForOrg': Out_actions_cache_usage_org_enterprise;
	'actions.getAllowedActionsOrganization': Out_selected_actions;
	'actions.getAllowedActionsRepository': Out_selected_actions;
	'actions.getArtifact': Out_artifact;
	'actions.getArtifactAndLogRetentionSettingsOrganization': Out_actions_artifact_and_log_retention_response;
	'actions.getArtifactAndLogRetentionSettingsRepository': Out_actions_artifact_and_log_retention_response;
	'actions.getConcurrencyGroupForRepository': Out_concurrency_group;
	'actions.getCustomImageForOrg': Out_actions_hosted_runner_custom_image;
	'actions.getCustomImageVersionForOrg': Out_actions_hosted_runner_custom_image_version;
	'actions.getCustomOidcSubClaimForRepo': Out_oidc_custom_sub_repo;
	'actions.getEnvironmentPublicKey': Out_actions_public_key;
	'actions.getEnvironmentSecret': Out_actions_secret;
	'actions.getEnvironmentVariable': Out_actions_variable;
	'actions.getForkPrContributorApprovalPermissionsOrganization': Out_actions_fork_pr_contributor_approval;
	'actions.getForkPrContributorApprovalPermissionsRepository': Out_actions_fork_pr_contributor_approval;
	'actions.getGithubActionsDefaultWorkflowPermissionsOrganization': Out_actions_get_default_workflow_permissions;
	'actions.getGithubActionsDefaultWorkflowPermissionsRepository': Out_actions_get_default_workflow_permissions;
	'actions.getGithubActionsPermissionsOrganization': Out_actions_organization_permissions;
	'actions.getGithubActionsPermissionsRepository': Out_actions_repository_permissions;
	'actions.getHostedRunnerForOrg': Out_actions_hosted_runner;
	'actions.getHostedRunnersGithubOwnedImagesForOrg': {
		total_count?: number | null;
		images?: Array<Out_actions_hosted_runner_curated_image | null> | null;
	} & Record<string, unknown>;
	'actions.getHostedRunnersLimitsForOrg': Out_actions_hosted_runner_limits;
	'actions.getHostedRunnersMachineSpecsForOrg': {
		total_count?: number | null;
		machine_specs?: Array<Out_actions_hosted_runner_machine_spec | null> | null;
	} & Record<string, unknown>;
	'actions.getHostedRunnersPartnerImagesForOrg': {
		total_count?: number | null;
		images?: Array<Out_actions_hosted_runner_curated_image | null> | null;
	} & Record<string, unknown>;
	'actions.getHostedRunnersPlatformsForOrg': {
		total_count?: number | null;
		platforms?: Array<string | null> | null;
	} & Record<string, unknown>;
	'actions.getJobForWorkflowRun': Out_job;
	'actions.getOrgActionsPolicies': {
		total_count?: number | null;
		policies?: Array<Out_actions_policy | null> | null;
	} & Record<string, unknown>;
	'actions.getOrgActionsPolicy': Out_actions_policy;
	'actions.getOrgPublicKey': Out_actions_public_key;
	'actions.getOrgSecret': Out_organization_actions_secret;
	'actions.getOrgVariable': Out_organization_actions_variable;
	'actions.getPendingDeploymentsForRun': Array<Out_pending_deployment | null>;
	'actions.getPrivateRepoForkPrWorkflowsSettingsOrganization': Out_actions_fork_pr_workflows_private_repos;
	'actions.getPrivateRepoForkPrWorkflowsSettingsRepository': Out_actions_fork_pr_workflows_private_repos;
	'actions.getRepoActionsPolicies': {
		total_count?: number | null;
		policies?: Array<Out_actions_policy | null> | null;
	} & Record<string, unknown>;
	'actions.getRepoActionsPolicy': Out_actions_policy;
	'actions.getRepoPublicKey': Out_actions_public_key;
	'actions.getRepoSecret': Out_actions_secret;
	'actions.getRepoVariable': Out_actions_variable;
	'actions.getReviewsForRun': Array<Out_environment_approvals | null>;
	'actions.getRunnerVersionDeprecationForOrg': {
		runner_version?: string | null;
		registration_deprecates_at?: string | null;
		runtime_deprecates_at?: string | null;
	} & Record<string, unknown>;
	'actions.getRunnerVersionDeprecationForRepo': {
		runner_version?: string | null;
		registration_deprecates_at?: string | null;
		runtime_deprecates_at?: string | null;
	} & Record<string, unknown>;
	'actions.getSelfHostedRunnerForOrg': Out_runner;
	'actions.getSelfHostedRunnerForRepo': Out_runner;
	'actions.getSelfHostedRunnerGroupForOrg': Out_runner_groups_org;
	'actions.getSelfHostedRunnersPermissionsOrganization': Out_self_hosted_runners_settings;
	'actions.getWorkflowAccessToRepository': Out_actions_workflow_access_to_repository;
	'actions.getWorkflowRun': Out_workflow_run;
	'actions.getWorkflowRunAttempt': Out_workflow_run;
	'actions.getWorkflowRunUsage': Out_workflow_run_usage;
	'actions.getWorkflowUsage': Out_workflow_usage;
	'actions.listArtifactsForRepo': {
		total_count?: number | null;
		artifacts?: Array<Out_artifact | null> | null;
	} & Record<string, unknown>;
	'actions.listConcurrencyGroupsForRepository': Out_concurrency_group_list;
	'actions.listConcurrencyGroupsForWorkflowRun': Out_concurrency_group_run_list;
	'actions.listCustomImageVersionsForOrg': {
		total_count?: number | null;
		image_versions?: Array<Out_actions_hosted_runner_custom_image_version | null> | null;
	} & Record<string, unknown>;
	'actions.listCustomImagesForOrg': {
		total_count?: number | null;
		images?: Array<Out_actions_hosted_runner_custom_image | null> | null;
	} & Record<string, unknown>;
	'actions.listEnvironmentSecrets': {
		total_count?: number | null;
		secrets?: Array<Out_actions_secret | null> | null;
	} & Record<string, unknown>;
	'actions.listEnvironmentVariables': {
		total_count?: number | null;
		variables?: Array<Out_actions_variable | null> | null;
	} & Record<string, unknown>;
	'actions.listGithubHostedRunnersInGroupForOrg': {
		total_count?: number | null;
		runners?: Array<Out_actions_hosted_runner | null> | null;
	} & Record<string, unknown>;
	'actions.listHostedRunnersForOrg': {
		total_count?: number | null;
		runners?: Array<Out_actions_hosted_runner | null> | null;
	} & Record<string, unknown>;
	'actions.listJobsForWorkflowRun': {
		total_count?: number | null;
		jobs?: Array<Out_job | null> | null;
	} & Record<string, unknown>;
	'actions.listJobsForWorkflowRunAttempt': {
		total_count?: number | null;
		jobs?: Array<Out_job | null> | null;
	} & Record<string, unknown>;
	'actions.listLabelsForSelfHostedRunnerForOrg': {
		total_count?: number | null;
		labels?: Array<Out_runner_label | null> | null;
	} & Record<string, unknown>;
	'actions.listLabelsForSelfHostedRunnerForRepo': {
		total_count?: number | null;
		labels?: Array<Out_runner_label | null> | null;
	} & Record<string, unknown>;
	'actions.listOrgSecrets': {
		total_count?: number | null;
		secrets?: Array<Out_organization_actions_secret | null> | null;
	} & Record<string, unknown>;
	'actions.listOrgVariables': {
		total_count?: number | null;
		variables?: Array<Out_organization_actions_variable | null> | null;
	} & Record<string, unknown>;
	'actions.listRepoAccessToSelfHostedRunnerGroupInOrg': {
		total_count?: number | null;
		repositories?: Array<Out_minimal_repository | null> | null;
	} & Record<string, unknown>;
	'actions.listRepoOrganizationSecrets': {
		total_count?: number | null;
		secrets?: Array<Out_actions_secret | null> | null;
	} & Record<string, unknown>;
	'actions.listRepoOrganizationVariables': {
		total_count?: number | null;
		variables?: Array<Out_actions_variable | null> | null;
	} & Record<string, unknown>;
	'actions.listRepoSecrets': {
		total_count?: number | null;
		secrets?: Array<Out_actions_secret | null> | null;
	} & Record<string, unknown>;
	'actions.listRepoVariables': {
		total_count?: number | null;
		variables?: Array<Out_actions_variable | null> | null;
	} & Record<string, unknown>;
	'actions.listRunnerApplicationsForOrg': Array<Out_runner_application | null>;
	'actions.listRunnerApplicationsForRepo': Array<Out_runner_application | null>;
	'actions.listSelectedReposForOrgSecret': {
		total_count?: number | null;
		repositories?: Array<Out_minimal_repository | null> | null;
	} & Record<string, unknown>;
	'actions.listSelectedReposForOrgVariable': {
		total_count?: number | null;
		repositories?: Array<Out_minimal_repository | null> | null;
	} & Record<string, unknown>;
	'actions.listSelectedRepositoriesEnabledGithubActionsOrganization': {
		total_count?: number | null;
		repositories?: Array<Out_repository | null> | null;
	} & Record<string, unknown>;
	'actions.listSelectedRepositoriesSelfHostedRunnersOrganization': {
		total_count?: number | null;
		repositories?: Array<Out_repository | null> | null;
	} & Record<string, unknown>;
	'actions.listSelfHostedRunnerGroupsForOrg': {
		total_count?: number | null;
		runner_groups?: Array<Out_runner_groups_org | null> | null;
	} & Record<string, unknown>;
	'actions.listSelfHostedRunnersForOrg': {
		total_count?: number | null;
		runners?: Array<Out_runner | null> | null;
	} & Record<string, unknown>;
	'actions.listSelfHostedRunnersForRepo': {
		total_count?: number | null;
		runners?: Array<Out_runner | null> | null;
	} & Record<string, unknown>;
	'actions.listSelfHostedRunnersInGroupForOrg': {
		total_count?: number | null;
		runners?: Array<Out_runner | null> | null;
	} & Record<string, unknown>;
	'actions.listWorkflowRunArtifacts': {
		total_count?: number | null;
		artifacts?: Array<Out_artifact | null> | null;
	} & Record<string, unknown>;
	'actions.listWorkflowRuns': {
		total_count?: number | null;
		workflow_runs?: Array<Out_workflow_run | null> | null;
	} & Record<string, unknown>;
	'actions.reRunJobForWorkflowRun': Out_empty_object;
	'actions.reRunWorkflow': Out_empty_object;
	'actions.reRunWorkflowFailedJobs': Out_empty_object;
	'actions.removeAllCustomLabelsFromSelfHostedRunnerForOrg': {
		total_count?: number | null;
		labels?: Array<Out_runner_label | null> | null;
	} & Record<string, unknown>;
	'actions.removeAllCustomLabelsFromSelfHostedRunnerForRepo': {
		total_count?: number | null;
		labels?: Array<Out_runner_label | null> | null;
	} & Record<string, unknown>;
	'actions.removeCustomLabelFromSelfHostedRunnerForOrg': {
		total_count?: number | null;
		labels?: Array<Out_runner_label | null> | null;
	} & Record<string, unknown>;
	'actions.removeCustomLabelFromSelfHostedRunnerForRepo': {
		total_count?: number | null;
		labels?: Array<Out_runner_label | null> | null;
	} & Record<string, unknown>;
	'actions.removeRepoAccessToSelfHostedRunnerGroupInOrg': undefined;
	'actions.removeSelectedRepoFromOrgSecret': undefined;
	'actions.removeSelectedRepoFromOrgVariable': undefined;
	'actions.removeSelfHostedRunnerFromGroupForOrg': undefined;
	'actions.reviewCustomGatesForRun': undefined;
	'actions.reviewPendingDeploymentsForRun': Array<Out_deployment | null>;
	'actions.setActionsCacheRetentionLimitForEnterprise': undefined;
	'actions.setActionsCacheRetentionLimitForOrganization': undefined;
	'actions.setActionsCacheRetentionLimitForRepository': undefined;
	'actions.setActionsCacheStorageLimitForEnterprise': undefined;
	'actions.setActionsCacheStorageLimitForOrganization': undefined;
	'actions.setActionsCacheStorageLimitForRepository': undefined;
	'actions.setAllowedActionsOrganization': undefined;
	'actions.setAllowedActionsRepository': undefined;
	'actions.setArtifactAndLogRetentionSettingsOrganization': undefined;
	'actions.setArtifactAndLogRetentionSettingsRepository': undefined;
	'actions.setCustomLabelsForSelfHostedRunnerForOrg': {
		total_count?: number | null;
		labels?: Array<Out_runner_label | null> | null;
	} & Record<string, unknown>;
	'actions.setCustomLabelsForSelfHostedRunnerForRepo': {
		total_count?: number | null;
		labels?: Array<Out_runner_label | null> | null;
	} & Record<string, unknown>;
	'actions.setCustomOidcSubClaimForRepo': Out_empty_object;
	'actions.setForkPrContributorApprovalPermissionsOrganization': undefined;
	'actions.setForkPrContributorApprovalPermissionsRepository': undefined;
	'actions.setGithubActionsDefaultWorkflowPermissionsOrganization': undefined;
	'actions.setGithubActionsDefaultWorkflowPermissionsRepository': undefined;
	'actions.setGithubActionsPermissionsOrganization': undefined;
	'actions.setGithubActionsPermissionsRepository': undefined;
	'actions.setPrivateRepoForkPrWorkflowsSettingsOrganization': undefined;
	'actions.setPrivateRepoForkPrWorkflowsSettingsRepository': undefined;
	'actions.setRepoAccessToSelfHostedRunnerGroupInOrg': undefined;
	'actions.setSelectedReposForOrgSecret': undefined;
	'actions.setSelectedReposForOrgVariable': undefined;
	'actions.setSelectedRepositoriesEnabledGithubActionsOrganization': undefined;
	'actions.setSelectedRepositoriesSelfHostedRunnersOrganization': undefined;
	'actions.setSelfHostedRunnersInGroupForOrg': undefined;
	'actions.setSelfHostedRunnersPermissionsOrganization': undefined;
	'actions.setWorkflowAccessToRepository': undefined;
	'actions.updateEnvironmentVariable': undefined;
	'actions.updateHostedRunnerForOrg': Out_actions_hosted_runner;
	'actions.updateOrgActionsPolicy': Out_actions_policy;
	'actions.updateOrgVariable': undefined;
	'actions.updateRepoActionsPolicy': Out_actions_policy;
	'actions.updateRepoVariable': undefined;
	'actions.updateSelfHostedRunnerGroupForOrg': Out_runner_groups_org;
	'activity.deleteRepoSubscription': undefined;
	'activity.deleteThreadSubscription': undefined;
	'activity.getFeeds': Out_feed;
	'activity.getRepoSubscription': Out_repository_subscription;
	'activity.getStargazerCountForRepo': {
		count?: number | null;
	} & Record<string, unknown>;
	'activity.getStargazerHistoryForRepo': Array<Out_stargazer_history | null>;
	'activity.getThread': Out_thread;
	'activity.getThreadSubscriptionForAuthenticatedUser': Out_thread_subscription;
	'activity.listNotificationsForAuthenticatedUser': Array<Out_thread | null>;
	'activity.listRepoNotificationsForAuthenticatedUser': Array<Out_thread | null>;
	'activity.listReposStarredByUser':
		| Array<Out_starred_repository | null>
		| Array<Out_repository | null>;
	'activity.listReposWatchedByUser': Array<Out_minimal_repository | null>;
	'activity.listWatchedReposForAuthenticatedUser': Array<Out_minimal_repository | null>;
	'activity.listWatchersForRepo': Array<Out_simple_user | null>;
	'activity.markNotificationsAsRead':
		| ({
				message?: string | null;
		  } & Record<string, unknown>)
		| undefined;
	'activity.markRepoNotificationsAsRead':
		| ({
				message?: string | null;
				url?: string | null;
		  } & Record<string, unknown>)
		| undefined;
	'activity.markThreadAsDone': undefined;
	'activity.markThreadAsRead': undefined;
	'activity.setRepoSubscription': Out_repository_subscription;
	'activity.setThreadSubscription': Out_thread_subscription;
	'agentAutomations.attachAutomationTag': {
		automation_id?: string | null;
		tag_ids?: Array<string | null> | null;
		unavailable_tag_ids?: Array<string | null> | null;
		version?: string | null;
	} & Record<string, unknown>;
	'agentAutomations.createRepoAutomation': {
		id?: string | null;
		tag_ids?: Array<string | null> | null;
		unavailable_tag_ids?: Array<string | null> | null;
		tag_membership_version?: string | null;
		name?: string | null;
		enabled?: boolean | null;
		type?: 'personal' | 'shared' | (string & {}) | null;
		require_actor_write_permission?: boolean | null;
		continuous_history?: boolean | null;
		triggers?:
			| ({
					interval?:
						| ({
								cadence?: Array<
									'hourly' | 'daily' | 'weekly' | (string & {}) | null
								> | null;
								hour_utc?: number | null;
								day_of_week?: number | null;
								minute_utc?: 0 | 15 | 30 | 45 | null;
								write_scope?: 'trigger' | 'repository' | (string & {}) | null;
								allow_copilot_triggers?: boolean | null;
						  } & Record<string, unknown>)
						| null;
					issue_opened?:
						| ({
								query?: string | null;
								write_scope?: 'trigger' | 'repository' | (string & {}) | null;
								allow_copilot_triggers?: boolean | null;
						  } & Record<string, unknown>)
						| null;
					issue_labeled?:
						| ({
								query?: string | null;
								labels?: Array<string | null> | null;
								write_scope?: 'trigger' | 'repository' | (string & {}) | null;
								allow_copilot_triggers?: boolean | null;
						  } & Record<string, unknown>)
						| null;
					workflow_run?:
						| ({
								workflows?: Array<string | null> | null;
								conclusions?: Array<'failure' | (string & {}) | null> | null;
								query?: string | null;
								write_scope?: 'trigger' | 'repository' | (string & {}) | null;
								allow_copilot_triggers?: boolean | null;
						  } & Record<string, unknown>)
						| null;
					pull_request_opened?:
						| ({
								query?: string | null;
								paths?: Array<string | null> | null;
								write_scope?: 'trigger' | 'repository' | (string & {}) | null;
								allow_copilot_triggers?: boolean | null;
						  } & Record<string, unknown>)
						| null;
					pull_request_synchronize?:
						| ({
								query?: string | null;
								paths?: Array<string | null> | null;
								write_scope?: 'trigger' | 'repository' | (string & {}) | null;
								allow_copilot_triggers?: boolean | null;
						  } & Record<string, unknown>)
						| null;
					pull_request_merged?:
						| ({
								query?: string | null;
								paths?: Array<string | null> | null;
								write_scope?: 'trigger' | 'repository' | (string & {}) | null;
								allow_copilot_triggers?: boolean | null;
						  } & Record<string, unknown>)
						| null;
					issue_comment?:
						| ({
								query?: string | null;
								body_substring?: string | null;
								write_scope?: 'trigger' | 'repository' | (string & {}) | null;
								allow_copilot_triggers?: boolean | null;
						  } & Record<string, unknown>)
						| null;
					pull_request_comment?:
						| ({
								comment_types?: Array<
									'timeline_comment' | 'review_comment' | (string & {}) | null
								> | null;
								query?: string | null;
								paths?: Array<string | null> | null;
								body_substring?: string | null;
								write_scope?: 'trigger' | 'repository' | (string & {}) | null;
								allow_copilot_triggers?: boolean | null;
						  } & Record<string, unknown>)
						| null;
					discussion_opened?:
						| ({
								categories?: Array<string | null> | null;
								body_substring?: string | null;
								write_scope?: 'trigger' | 'repository' | (string & {}) | null;
								allow_copilot_triggers?: boolean | null;
						  } & Record<string, unknown>)
						| null;
					discussion_updated?:
						| ({
								categories?: Array<string | null> | null;
								body_substring?: string | null;
								write_scope?: 'trigger' | 'repository' | (string & {}) | null;
								allow_copilot_triggers?: boolean | null;
						  } & Record<string, unknown>)
						| null;
					discussion_comment?:
						| ({
								comment_types?: Array<
									'comment' | 'reply' | (string & {}) | null
								> | null;
								categories?: Array<string | null> | null;
								body_substring?: string | null;
								write_scope?: 'trigger' | 'repository' | (string & {}) | null;
								allow_copilot_triggers?: boolean | null;
						  } & Record<string, unknown>)
						| null;
					issue_assigned?:
						| ({
								query?: string | null;
								assignees?: Array<string | null> | null;
								write_scope?: 'trigger' | 'repository' | (string & {}) | null;
								allow_copilot_triggers?: boolean | null;
						  } & Record<string, unknown>)
						| null;
					pull_request_assigned?:
						| ({
								query?: string | null;
								paths?: Array<string | null> | null;
								assignees?: Array<string | null> | null;
								write_scope?: 'trigger' | 'repository' | (string & {}) | null;
								allow_copilot_triggers?: boolean | null;
						  } & Record<string, unknown>)
						| null;
					sub_issue_added?:
						| ({
								query?: string | null;
								write_scope?: 'trigger' | 'repository' | (string & {}) | null;
								allow_copilot_triggers?: boolean | null;
						  } & Record<string, unknown>)
						| null;
					pull_request_ready_for_review?:
						| ({
								query?: string | null;
								paths?: Array<string | null> | null;
								write_scope?: 'trigger' | 'repository' | (string & {}) | null;
								allow_copilot_triggers?: boolean | null;
						  } & Record<string, unknown>)
						| null;
					pull_request_labeled?:
						| ({
								query?: string | null;
								paths?: Array<string | null> | null;
								labels?: Array<string | null> | null;
								write_scope?: 'trigger' | 'repository' | (string & {}) | null;
								allow_copilot_triggers?: boolean | null;
						  } & Record<string, unknown>)
						| null;
					pull_request_merge_conflict?:
						| ({
								query?: string | null;
								paths?: Array<string | null> | null;
								write_scope?: 'trigger' | 'repository' | (string & {}) | null;
								allow_copilot_triggers?: boolean | null;
						  } & Record<string, unknown>)
						| null;
					pull_request_review_submitted?:
						| ({
								query?: string | null;
								paths?: Array<string | null> | null;
								states?: Array<
									| 'approved'
									| 'changes_requested'
									| 'commented'
									| (string & {})
									| null
								> | null;
								write_scope?: 'trigger' | 'repository' | (string & {}) | null;
								allow_copilot_triggers?: boolean | null;
						  } & Record<string, unknown>)
						| null;
					pull_request_review_requested?:
						| ({
								query?: string | null;
								paths?: Array<string | null> | null;
								write_scope?: 'trigger' | 'repository' | (string & {}) | null;
								allow_copilot_triggers?: boolean | null;
						  } & Record<string, unknown>)
						| null;
					issue_closed?:
						| ({
								query?: string | null;
								write_scope?: 'trigger' | 'repository' | (string & {}) | null;
								allow_copilot_triggers?: boolean | null;
						  } & Record<string, unknown>)
						| null;
					issue_reopened?:
						| ({
								query?: string | null;
								write_scope?: 'trigger' | 'repository' | (string & {}) | null;
								allow_copilot_triggers?: boolean | null;
						  } & Record<string, unknown>)
						| null;
					pull_request_closed?:
						| ({
								query?: string | null;
								paths?: Array<string | null> | null;
								write_scope?: 'trigger' | 'repository' | (string & {}) | null;
								allow_copilot_triggers?: boolean | null;
						  } & Record<string, unknown>)
						| null;
					pull_request_reopened?:
						| ({
								query?: string | null;
								paths?: Array<string | null> | null;
								write_scope?: 'trigger' | 'repository' | (string & {}) | null;
								allow_copilot_triggers?: boolean | null;
						  } & Record<string, unknown>)
						| null;
					pull_request_converted_to_draft?:
						| ({
								query?: string | null;
								paths?: Array<string | null> | null;
								write_scope?: 'trigger' | 'repository' | (string & {}) | null;
								allow_copilot_triggers?: boolean | null;
						  } & Record<string, unknown>)
						| null;
					pull_request_review_dismissed?:
						| ({
								query?: string | null;
								paths?: Array<string | null> | null;
								write_scope?: 'trigger' | 'repository' | (string & {}) | null;
								allow_copilot_triggers?: boolean | null;
						  } & Record<string, unknown>)
						| null;
					pull_request_review_thread_resolved?:
						| ({
								query?: string | null;
								paths?: Array<string | null> | null;
								write_scope?: 'trigger' | 'repository' | (string & {}) | null;
								allow_copilot_triggers?: boolean | null;
						  } & Record<string, unknown>)
						| null;
					pull_request_review_thread_unresolved?:
						| ({
								query?: string | null;
								paths?: Array<string | null> | null;
								write_scope?: 'trigger' | 'repository' | (string & {}) | null;
								allow_copilot_triggers?: boolean | null;
						  } & Record<string, unknown>)
						| null;
					automation_completed?:
						| ({
								automation_ids?: Array<string | null> | null;
								write_scope?: 'trigger' | 'repository' | (string & {}) | null;
								allow_copilot_triggers?: boolean | null;
						  } & Record<string, unknown>)
						| null;
					automation_failed?:
						| ({
								automation_ids?: Array<string | null> | null;
								reasons?: Array<
									'reported' | 'crashed' | 'timed_out' | (string & {}) | null
								> | null;
								write_scope?: 'trigger' | 'repository' | (string & {}) | null;
								allow_copilot_triggers?: boolean | null;
						  } & Record<string, unknown>)
						| null;
					code_scanning_alert?:
						| ({
								write_scope?: 'trigger' | 'repository' | (string & {}) | null;
								allow_copilot_triggers?: boolean | null;
						  } & Record<string, unknown>)
						| null;
					secret_scanning_alert?:
						| ({
								write_scope?: 'trigger' | 'repository' | (string & {}) | null;
								allow_copilot_triggers?: boolean | null;
						  } & Record<string, unknown>)
						| null;
					dependabot_alert?:
						| ({
								write_scope?: 'trigger' | 'repository' | (string & {}) | null;
								allow_copilot_triggers?: boolean | null;
						  } & Record<string, unknown>)
						| null;
			  } & Record<string, unknown>)
			| null;
		prompt?: string | null;
		tools?: Array<string | null> | null;
		model?: string | null;
		reasoning_effort?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
		created_by?:
			| ({
					id?: number | null;
			  } & Record<string, unknown>)
			| null;
	} & Record<string, unknown>;
	'agentAutomations.createRepoAutomationTag': {
		id?: string | null;
		name?: string | null;
		description?: string | null;
		version?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
	} & Record<string, unknown>;
	'agentAutomations.createRepoAutomationTask': {
		task_id?: string | null;
		automation_id?: string | null;
		event?: 'manual' | (string & {}) | null;
	} & Record<string, unknown>;
	'agentAutomations.deleteRepoAutomation': undefined;
	'agentAutomations.deleteRepoAutomationTag': undefined;
	'agentAutomations.detachAutomationTag': {
		automation_id?: string | null;
		tag_ids?: Array<string | null> | null;
		unavailable_tag_ids?: Array<string | null> | null;
		version?: string | null;
	} & Record<string, unknown>;
	'agentAutomations.editRepoAutomation': {
		id?: string | null;
		tag_ids?: Array<string | null> | null;
		unavailable_tag_ids?: Array<string | null> | null;
		tag_membership_version?: string | null;
		name?: string | null;
		enabled?: boolean | null;
		type?: 'personal' | 'shared' | (string & {}) | null;
		require_actor_write_permission?: boolean | null;
		continuous_history?: boolean | null;
		triggers?:
			| ({
					interval?:
						| ({
								cadence?: Array<
									'hourly' | 'daily' | 'weekly' | (string & {}) | null
								> | null;
								hour_utc?: number | null;
								day_of_week?: number | null;
								minute_utc?: 0 | 15 | 30 | 45 | null;
								write_scope?: 'trigger' | 'repository' | (string & {}) | null;
								allow_copilot_triggers?: boolean | null;
						  } & Record<string, unknown>)
						| null;
					issue_opened?:
						| ({
								query?: string | null;
								write_scope?: 'trigger' | 'repository' | (string & {}) | null;
								allow_copilot_triggers?: boolean | null;
						  } & Record<string, unknown>)
						| null;
					issue_labeled?:
						| ({
								query?: string | null;
								labels?: Array<string | null> | null;
								write_scope?: 'trigger' | 'repository' | (string & {}) | null;
								allow_copilot_triggers?: boolean | null;
						  } & Record<string, unknown>)
						| null;
					workflow_run?:
						| ({
								workflows?: Array<string | null> | null;
								conclusions?: Array<'failure' | (string & {}) | null> | null;
								query?: string | null;
								write_scope?: 'trigger' | 'repository' | (string & {}) | null;
								allow_copilot_triggers?: boolean | null;
						  } & Record<string, unknown>)
						| null;
					pull_request_opened?:
						| ({
								query?: string | null;
								paths?: Array<string | null> | null;
								write_scope?: 'trigger' | 'repository' | (string & {}) | null;
								allow_copilot_triggers?: boolean | null;
						  } & Record<string, unknown>)
						| null;
					pull_request_synchronize?:
						| ({
								query?: string | null;
								paths?: Array<string | null> | null;
								write_scope?: 'trigger' | 'repository' | (string & {}) | null;
								allow_copilot_triggers?: boolean | null;
						  } & Record<string, unknown>)
						| null;
					pull_request_merged?:
						| ({
								query?: string | null;
								paths?: Array<string | null> | null;
								write_scope?: 'trigger' | 'repository' | (string & {}) | null;
								allow_copilot_triggers?: boolean | null;
						  } & Record<string, unknown>)
						| null;
					issue_comment?:
						| ({
								query?: string | null;
								body_substring?: string | null;
								write_scope?: 'trigger' | 'repository' | (string & {}) | null;
								allow_copilot_triggers?: boolean | null;
						  } & Record<string, unknown>)
						| null;
					pull_request_comment?:
						| ({
								comment_types?: Array<
									'timeline_comment' | 'review_comment' | (string & {}) | null
								> | null;
								query?: string | null;
								paths?: Array<string | null> | null;
								body_substring?: string | null;
								write_scope?: 'trigger' | 'repository' | (string & {}) | null;
								allow_copilot_triggers?: boolean | null;
						  } & Record<string, unknown>)
						| null;
					discussion_opened?:
						| ({
								categories?: Array<string | null> | null;
								body_substring?: string | null;
								write_scope?: 'trigger' | 'repository' | (string & {}) | null;
								allow_copilot_triggers?: boolean | null;
						  } & Record<string, unknown>)
						| null;
					discussion_updated?:
						| ({
								categories?: Array<string | null> | null;
								body_substring?: string | null;
								write_scope?: 'trigger' | 'repository' | (string & {}) | null;
								allow_copilot_triggers?: boolean | null;
						  } & Record<string, unknown>)
						| null;
					discussion_comment?:
						| ({
								comment_types?: Array<
									'comment' | 'reply' | (string & {}) | null
								> | null;
								categories?: Array<string | null> | null;
								body_substring?: string | null;
								write_scope?: 'trigger' | 'repository' | (string & {}) | null;
								allow_copilot_triggers?: boolean | null;
						  } & Record<string, unknown>)
						| null;
					issue_assigned?:
						| ({
								query?: string | null;
								assignees?: Array<string | null> | null;
								write_scope?: 'trigger' | 'repository' | (string & {}) | null;
								allow_copilot_triggers?: boolean | null;
						  } & Record<string, unknown>)
						| null;
					pull_request_assigned?:
						| ({
								query?: string | null;
								paths?: Array<string | null> | null;
								assignees?: Array<string | null> | null;
								write_scope?: 'trigger' | 'repository' | (string & {}) | null;
								allow_copilot_triggers?: boolean | null;
						  } & Record<string, unknown>)
						| null;
					sub_issue_added?:
						| ({
								query?: string | null;
								write_scope?: 'trigger' | 'repository' | (string & {}) | null;
								allow_copilot_triggers?: boolean | null;
						  } & Record<string, unknown>)
						| null;
					pull_request_ready_for_review?:
						| ({
								query?: string | null;
								paths?: Array<string | null> | null;
								write_scope?: 'trigger' | 'repository' | (string & {}) | null;
								allow_copilot_triggers?: boolean | null;
						  } & Record<string, unknown>)
						| null;
					pull_request_labeled?:
						| ({
								query?: string | null;
								paths?: Array<string | null> | null;
								labels?: Array<string | null> | null;
								write_scope?: 'trigger' | 'repository' | (string & {}) | null;
								allow_copilot_triggers?: boolean | null;
						  } & Record<string, unknown>)
						| null;
					pull_request_merge_conflict?:
						| ({
								query?: string | null;
								paths?: Array<string | null> | null;
								write_scope?: 'trigger' | 'repository' | (string & {}) | null;
								allow_copilot_triggers?: boolean | null;
						  } & Record<string, unknown>)
						| null;
					pull_request_review_submitted?:
						| ({
								query?: string | null;
								paths?: Array<string | null> | null;
								states?: Array<
									| 'approved'
									| 'changes_requested'
									| 'commented'
									| (string & {})
									| null
								> | null;
								write_scope?: 'trigger' | 'repository' | (string & {}) | null;
								allow_copilot_triggers?: boolean | null;
						  } & Record<string, unknown>)
						| null;
					pull_request_review_requested?:
						| ({
								query?: string | null;
								paths?: Array<string | null> | null;
								write_scope?: 'trigger' | 'repository' | (string & {}) | null;
								allow_copilot_triggers?: boolean | null;
						  } & Record<string, unknown>)
						| null;
					issue_closed?:
						| ({
								query?: string | null;
								write_scope?: 'trigger' | 'repository' | (string & {}) | null;
								allow_copilot_triggers?: boolean | null;
						  } & Record<string, unknown>)
						| null;
					issue_reopened?:
						| ({
								query?: string | null;
								write_scope?: 'trigger' | 'repository' | (string & {}) | null;
								allow_copilot_triggers?: boolean | null;
						  } & Record<string, unknown>)
						| null;
					pull_request_closed?:
						| ({
								query?: string | null;
								paths?: Array<string | null> | null;
								write_scope?: 'trigger' | 'repository' | (string & {}) | null;
								allow_copilot_triggers?: boolean | null;
						  } & Record<string, unknown>)
						| null;
					pull_request_reopened?:
						| ({
								query?: string | null;
								paths?: Array<string | null> | null;
								write_scope?: 'trigger' | 'repository' | (string & {}) | null;
								allow_copilot_triggers?: boolean | null;
						  } & Record<string, unknown>)
						| null;
					pull_request_converted_to_draft?:
						| ({
								query?: string | null;
								paths?: Array<string | null> | null;
								write_scope?: 'trigger' | 'repository' | (string & {}) | null;
								allow_copilot_triggers?: boolean | null;
						  } & Record<string, unknown>)
						| null;
					pull_request_review_dismissed?:
						| ({
								query?: string | null;
								paths?: Array<string | null> | null;
								write_scope?: 'trigger' | 'repository' | (string & {}) | null;
								allow_copilot_triggers?: boolean | null;
						  } & Record<string, unknown>)
						| null;
					pull_request_review_thread_resolved?:
						| ({
								query?: string | null;
								paths?: Array<string | null> | null;
								write_scope?: 'trigger' | 'repository' | (string & {}) | null;
								allow_copilot_triggers?: boolean | null;
						  } & Record<string, unknown>)
						| null;
					pull_request_review_thread_unresolved?:
						| ({
								query?: string | null;
								paths?: Array<string | null> | null;
								write_scope?: 'trigger' | 'repository' | (string & {}) | null;
								allow_copilot_triggers?: boolean | null;
						  } & Record<string, unknown>)
						| null;
					automation_completed?:
						| ({
								automation_ids?: Array<string | null> | null;
								write_scope?: 'trigger' | 'repository' | (string & {}) | null;
								allow_copilot_triggers?: boolean | null;
						  } & Record<string, unknown>)
						| null;
					automation_failed?:
						| ({
								automation_ids?: Array<string | null> | null;
								reasons?: Array<
									'reported' | 'crashed' | 'timed_out' | (string & {}) | null
								> | null;
								write_scope?: 'trigger' | 'repository' | (string & {}) | null;
								allow_copilot_triggers?: boolean | null;
						  } & Record<string, unknown>)
						| null;
					code_scanning_alert?:
						| ({
								write_scope?: 'trigger' | 'repository' | (string & {}) | null;
								allow_copilot_triggers?: boolean | null;
						  } & Record<string, unknown>)
						| null;
					secret_scanning_alert?:
						| ({
								write_scope?: 'trigger' | 'repository' | (string & {}) | null;
								allow_copilot_triggers?: boolean | null;
						  } & Record<string, unknown>)
						| null;
					dependabot_alert?:
						| ({
								write_scope?: 'trigger' | 'repository' | (string & {}) | null;
								allow_copilot_triggers?: boolean | null;
						  } & Record<string, unknown>)
						| null;
			  } & Record<string, unknown>)
			| null;
		prompt?: string | null;
		tools?: Array<string | null> | null;
		model?: string | null;
		reasoning_effort?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
		created_by?:
			| ({
					id?: number | null;
			  } & Record<string, unknown>)
			| null;
	} & Record<string, unknown>;
	'agentAutomations.getAutomationRevision': {
		id?: string | null;
		automation_id?: string | null;
		revision_number?: number | null;
		change_type?:
			| 'created'
			| 'edited'
			| 'enabled'
			| 'disabled'
			| 'deleted'
			| 'rolled_back'
			| 'unknown'
			| (string & {})
			| null;
		creator?:
			| ({
					id?: number | null;
			  } & Record<string, unknown>)
			| null;
		editor?:
			| ({
					id?: number | null;
			  } & Record<string, unknown>)
			| null;
		editor_type?: 'user' | 'system' | 'unknown' | (string & {}) | null;
		changed_at?: string | null;
		restored_from_revision_id?: string | null;
		snapshot?:
			| ({
					id?: string | null;
					name?: string | null;
					enabled?: boolean | null;
					type?: 'personal' | 'shared' | (string & {}) | null;
					require_actor_write_permission?: boolean | null;
					triggers?:
						| ({
								interval?:
									| ({
											cadence?: Array<
												'hourly' | 'daily' | 'weekly' | (string & {}) | null
											> | null;
											hour_utc?: number | null;
											day_of_week?: number | null;
											minute_utc?: 0 | 15 | 30 | 45 | null;
											write_scope?:
												| 'trigger'
												| 'repository'
												| (string & {})
												| null;
											allow_copilot_triggers?: boolean | null;
									  } & Record<string, unknown>)
									| null;
								issue_opened?:
									| ({
											query?: string | null;
											write_scope?:
												| 'trigger'
												| 'repository'
												| (string & {})
												| null;
											allow_copilot_triggers?: boolean | null;
									  } & Record<string, unknown>)
									| null;
								issue_labeled?:
									| ({
											query?: string | null;
											labels?: Array<string | null> | null;
											write_scope?:
												| 'trigger'
												| 'repository'
												| (string & {})
												| null;
											allow_copilot_triggers?: boolean | null;
									  } & Record<string, unknown>)
									| null;
								workflow_run?:
									| ({
											workflows?: Array<string | null> | null;
											conclusions?: Array<
												'failure' | (string & {}) | null
											> | null;
											query?: string | null;
											write_scope?:
												| 'trigger'
												| 'repository'
												| (string & {})
												| null;
											allow_copilot_triggers?: boolean | null;
									  } & Record<string, unknown>)
									| null;
								pull_request_opened?:
									| ({
											query?: string | null;
											paths?: Array<string | null> | null;
											write_scope?:
												| 'trigger'
												| 'repository'
												| (string & {})
												| null;
											allow_copilot_triggers?: boolean | null;
									  } & Record<string, unknown>)
									| null;
								pull_request_synchronize?:
									| ({
											query?: string | null;
											paths?: Array<string | null> | null;
											write_scope?:
												| 'trigger'
												| 'repository'
												| (string & {})
												| null;
											allow_copilot_triggers?: boolean | null;
									  } & Record<string, unknown>)
									| null;
								pull_request_merged?:
									| ({
											query?: string | null;
											paths?: Array<string | null> | null;
											write_scope?:
												| 'trigger'
												| 'repository'
												| (string & {})
												| null;
											allow_copilot_triggers?: boolean | null;
									  } & Record<string, unknown>)
									| null;
								issue_comment?:
									| ({
											query?: string | null;
											body_substring?: string | null;
											write_scope?:
												| 'trigger'
												| 'repository'
												| (string & {})
												| null;
											allow_copilot_triggers?: boolean | null;
									  } & Record<string, unknown>)
									| null;
								pull_request_comment?:
									| ({
											comment_types?: Array<
												| 'timeline_comment'
												| 'review_comment'
												| (string & {})
												| null
											> | null;
											query?: string | null;
											paths?: Array<string | null> | null;
											body_substring?: string | null;
											write_scope?:
												| 'trigger'
												| 'repository'
												| (string & {})
												| null;
											allow_copilot_triggers?: boolean | null;
									  } & Record<string, unknown>)
									| null;
								discussion_opened?:
									| ({
											categories?: Array<string | null> | null;
											body_substring?: string | null;
											write_scope?:
												| 'trigger'
												| 'repository'
												| (string & {})
												| null;
											allow_copilot_triggers?: boolean | null;
									  } & Record<string, unknown>)
									| null;
								discussion_updated?:
									| ({
											categories?: Array<string | null> | null;
											body_substring?: string | null;
											write_scope?:
												| 'trigger'
												| 'repository'
												| (string & {})
												| null;
											allow_copilot_triggers?: boolean | null;
									  } & Record<string, unknown>)
									| null;
								discussion_comment?:
									| ({
											comment_types?: Array<
												'comment' | 'reply' | (string & {}) | null
											> | null;
											categories?: Array<string | null> | null;
											body_substring?: string | null;
											write_scope?:
												| 'trigger'
												| 'repository'
												| (string & {})
												| null;
											allow_copilot_triggers?: boolean | null;
									  } & Record<string, unknown>)
									| null;
								issue_assigned?:
									| ({
											query?: string | null;
											assignees?: Array<string | null> | null;
											write_scope?:
												| 'trigger'
												| 'repository'
												| (string & {})
												| null;
											allow_copilot_triggers?: boolean | null;
									  } & Record<string, unknown>)
									| null;
								pull_request_assigned?:
									| ({
											query?: string | null;
											paths?: Array<string | null> | null;
											assignees?: Array<string | null> | null;
											write_scope?:
												| 'trigger'
												| 'repository'
												| (string & {})
												| null;
											allow_copilot_triggers?: boolean | null;
									  } & Record<string, unknown>)
									| null;
								sub_issue_added?:
									| ({
											query?: string | null;
											write_scope?:
												| 'trigger'
												| 'repository'
												| (string & {})
												| null;
											allow_copilot_triggers?: boolean | null;
									  } & Record<string, unknown>)
									| null;
								pull_request_ready_for_review?:
									| ({
											query?: string | null;
											paths?: Array<string | null> | null;
											write_scope?:
												| 'trigger'
												| 'repository'
												| (string & {})
												| null;
											allow_copilot_triggers?: boolean | null;
									  } & Record<string, unknown>)
									| null;
								pull_request_labeled?:
									| ({
											query?: string | null;
											paths?: Array<string | null> | null;
											labels?: Array<string | null> | null;
											write_scope?:
												| 'trigger'
												| 'repository'
												| (string & {})
												| null;
											allow_copilot_triggers?: boolean | null;
									  } & Record<string, unknown>)
									| null;
								pull_request_merge_conflict?:
									| ({
											query?: string | null;
											paths?: Array<string | null> | null;
											write_scope?:
												| 'trigger'
												| 'repository'
												| (string & {})
												| null;
											allow_copilot_triggers?: boolean | null;
									  } & Record<string, unknown>)
									| null;
								pull_request_review_submitted?:
									| ({
											query?: string | null;
											paths?: Array<string | null> | null;
											states?: Array<
												| 'approved'
												| 'changes_requested'
												| 'commented'
												| (string & {})
												| null
											> | null;
											write_scope?:
												| 'trigger'
												| 'repository'
												| (string & {})
												| null;
											allow_copilot_triggers?: boolean | null;
									  } & Record<string, unknown>)
									| null;
								pull_request_review_requested?:
									| ({
											query?: string | null;
											paths?: Array<string | null> | null;
											write_scope?:
												| 'trigger'
												| 'repository'
												| (string & {})
												| null;
											allow_copilot_triggers?: boolean | null;
									  } & Record<string, unknown>)
									| null;
								issue_closed?:
									| ({
											query?: string | null;
											write_scope?:
												| 'trigger'
												| 'repository'
												| (string & {})
												| null;
											allow_copilot_triggers?: boolean | null;
									  } & Record<string, unknown>)
									| null;
								issue_reopened?:
									| ({
											query?: string | null;
											write_scope?:
												| 'trigger'
												| 'repository'
												| (string & {})
												| null;
											allow_copilot_triggers?: boolean | null;
									  } & Record<string, unknown>)
									| null;
								pull_request_closed?:
									| ({
											query?: string | null;
											paths?: Array<string | null> | null;
											write_scope?:
												| 'trigger'
												| 'repository'
												| (string & {})
												| null;
											allow_copilot_triggers?: boolean | null;
									  } & Record<string, unknown>)
									| null;
								pull_request_reopened?:
									| ({
											query?: string | null;
											paths?: Array<string | null> | null;
											write_scope?:
												| 'trigger'
												| 'repository'
												| (string & {})
												| null;
											allow_copilot_triggers?: boolean | null;
									  } & Record<string, unknown>)
									| null;
								pull_request_converted_to_draft?:
									| ({
											query?: string | null;
											paths?: Array<string | null> | null;
											write_scope?:
												| 'trigger'
												| 'repository'
												| (string & {})
												| null;
											allow_copilot_triggers?: boolean | null;
									  } & Record<string, unknown>)
									| null;
								pull_request_review_dismissed?:
									| ({
											query?: string | null;
											paths?: Array<string | null> | null;
											write_scope?:
												| 'trigger'
												| 'repository'
												| (string & {})
												| null;
											allow_copilot_triggers?: boolean | null;
									  } & Record<string, unknown>)
									| null;
								pull_request_review_thread_resolved?:
									| ({
											query?: string | null;
											paths?: Array<string | null> | null;
											write_scope?:
												| 'trigger'
												| 'repository'
												| (string & {})
												| null;
											allow_copilot_triggers?: boolean | null;
									  } & Record<string, unknown>)
									| null;
								pull_request_review_thread_unresolved?:
									| ({
											query?: string | null;
											paths?: Array<string | null> | null;
											write_scope?:
												| 'trigger'
												| 'repository'
												| (string & {})
												| null;
											allow_copilot_triggers?: boolean | null;
									  } & Record<string, unknown>)
									| null;
								automation_completed?:
									| ({
											automation_ids?: Array<string | null> | null;
											write_scope?:
												| 'trigger'
												| 'repository'
												| (string & {})
												| null;
											allow_copilot_triggers?: boolean | null;
									  } & Record<string, unknown>)
									| null;
								automation_failed?:
									| ({
											automation_ids?: Array<string | null> | null;
											reasons?: Array<
												| 'reported'
												| 'crashed'
												| 'timed_out'
												| (string & {})
												| null
											> | null;
											write_scope?:
												| 'trigger'
												| 'repository'
												| (string & {})
												| null;
											allow_copilot_triggers?: boolean | null;
									  } & Record<string, unknown>)
									| null;
								code_scanning_alert?:
									| ({
											write_scope?:
												| 'trigger'
												| 'repository'
												| (string & {})
												| null;
											allow_copilot_triggers?: boolean | null;
									  } & Record<string, unknown>)
									| null;
								secret_scanning_alert?:
									| ({
											write_scope?:
												| 'trigger'
												| 'repository'
												| (string & {})
												| null;
											allow_copilot_triggers?: boolean | null;
									  } & Record<string, unknown>)
									| null;
								dependabot_alert?:
									| ({
											write_scope?:
												| 'trigger'
												| 'repository'
												| (string & {})
												| null;
											allow_copilot_triggers?: boolean | null;
									  } & Record<string, unknown>)
									| null;
						  } & Record<string, unknown>)
						| null;
					prompt?: string | null;
					tools?: Array<string | null> | null;
					model?: string | null;
					reasoning_effort?: string | null;
					created_at?: string | null;
					updated_at?: string | null;
					created_by?:
						| ({
								id?: number | null;
						  } & Record<string, unknown>)
						| null;
			  } & Record<string, unknown>)
			| null;
	} & Record<string, unknown>;
	'agentAutomations.getRepoAutomation': {
		id?: string | null;
		tag_ids?: Array<string | null> | null;
		unavailable_tag_ids?: Array<string | null> | null;
		tag_membership_version?: string | null;
		name?: string | null;
		enabled?: boolean | null;
		type?: 'personal' | 'shared' | (string & {}) | null;
		require_actor_write_permission?: boolean | null;
		continuous_history?: boolean | null;
		triggers?:
			| ({
					interval?:
						| ({
								cadence?: Array<
									'hourly' | 'daily' | 'weekly' | (string & {}) | null
								> | null;
								hour_utc?: number | null;
								day_of_week?: number | null;
								minute_utc?: 0 | 15 | 30 | 45 | null;
								write_scope?: 'trigger' | 'repository' | (string & {}) | null;
								allow_copilot_triggers?: boolean | null;
						  } & Record<string, unknown>)
						| null;
					issue_opened?:
						| ({
								query?: string | null;
								write_scope?: 'trigger' | 'repository' | (string & {}) | null;
								allow_copilot_triggers?: boolean | null;
						  } & Record<string, unknown>)
						| null;
					issue_labeled?:
						| ({
								query?: string | null;
								labels?: Array<string | null> | null;
								write_scope?: 'trigger' | 'repository' | (string & {}) | null;
								allow_copilot_triggers?: boolean | null;
						  } & Record<string, unknown>)
						| null;
					workflow_run?:
						| ({
								workflows?: Array<string | null> | null;
								conclusions?: Array<'failure' | (string & {}) | null> | null;
								query?: string | null;
								write_scope?: 'trigger' | 'repository' | (string & {}) | null;
								allow_copilot_triggers?: boolean | null;
						  } & Record<string, unknown>)
						| null;
					pull_request_opened?:
						| ({
								query?: string | null;
								paths?: Array<string | null> | null;
								write_scope?: 'trigger' | 'repository' | (string & {}) | null;
								allow_copilot_triggers?: boolean | null;
						  } & Record<string, unknown>)
						| null;
					pull_request_synchronize?:
						| ({
								query?: string | null;
								paths?: Array<string | null> | null;
								write_scope?: 'trigger' | 'repository' | (string & {}) | null;
								allow_copilot_triggers?: boolean | null;
						  } & Record<string, unknown>)
						| null;
					pull_request_merged?:
						| ({
								query?: string | null;
								paths?: Array<string | null> | null;
								write_scope?: 'trigger' | 'repository' | (string & {}) | null;
								allow_copilot_triggers?: boolean | null;
						  } & Record<string, unknown>)
						| null;
					issue_comment?:
						| ({
								query?: string | null;
								body_substring?: string | null;
								write_scope?: 'trigger' | 'repository' | (string & {}) | null;
								allow_copilot_triggers?: boolean | null;
						  } & Record<string, unknown>)
						| null;
					pull_request_comment?:
						| ({
								comment_types?: Array<
									'timeline_comment' | 'review_comment' | (string & {}) | null
								> | null;
								query?: string | null;
								paths?: Array<string | null> | null;
								body_substring?: string | null;
								write_scope?: 'trigger' | 'repository' | (string & {}) | null;
								allow_copilot_triggers?: boolean | null;
						  } & Record<string, unknown>)
						| null;
					discussion_opened?:
						| ({
								categories?: Array<string | null> | null;
								body_substring?: string | null;
								write_scope?: 'trigger' | 'repository' | (string & {}) | null;
								allow_copilot_triggers?: boolean | null;
						  } & Record<string, unknown>)
						| null;
					discussion_updated?:
						| ({
								categories?: Array<string | null> | null;
								body_substring?: string | null;
								write_scope?: 'trigger' | 'repository' | (string & {}) | null;
								allow_copilot_triggers?: boolean | null;
						  } & Record<string, unknown>)
						| null;
					discussion_comment?:
						| ({
								comment_types?: Array<
									'comment' | 'reply' | (string & {}) | null
								> | null;
								categories?: Array<string | null> | null;
								body_substring?: string | null;
								write_scope?: 'trigger' | 'repository' | (string & {}) | null;
								allow_copilot_triggers?: boolean | null;
						  } & Record<string, unknown>)
						| null;
					issue_assigned?:
						| ({
								query?: string | null;
								assignees?: Array<string | null> | null;
								write_scope?: 'trigger' | 'repository' | (string & {}) | null;
								allow_copilot_triggers?: boolean | null;
						  } & Record<string, unknown>)
						| null;
					pull_request_assigned?:
						| ({
								query?: string | null;
								paths?: Array<string | null> | null;
								assignees?: Array<string | null> | null;
								write_scope?: 'trigger' | 'repository' | (string & {}) | null;
								allow_copilot_triggers?: boolean | null;
						  } & Record<string, unknown>)
						| null;
					sub_issue_added?:
						| ({
								query?: string | null;
								write_scope?: 'trigger' | 'repository' | (string & {}) | null;
								allow_copilot_triggers?: boolean | null;
						  } & Record<string, unknown>)
						| null;
					pull_request_ready_for_review?:
						| ({
								query?: string | null;
								paths?: Array<string | null> | null;
								write_scope?: 'trigger' | 'repository' | (string & {}) | null;
								allow_copilot_triggers?: boolean | null;
						  } & Record<string, unknown>)
						| null;
					pull_request_labeled?:
						| ({
								query?: string | null;
								paths?: Array<string | null> | null;
								labels?: Array<string | null> | null;
								write_scope?: 'trigger' | 'repository' | (string & {}) | null;
								allow_copilot_triggers?: boolean | null;
						  } & Record<string, unknown>)
						| null;
					pull_request_merge_conflict?:
						| ({
								query?: string | null;
								paths?: Array<string | null> | null;
								write_scope?: 'trigger' | 'repository' | (string & {}) | null;
								allow_copilot_triggers?: boolean | null;
						  } & Record<string, unknown>)
						| null;
					pull_request_review_submitted?:
						| ({
								query?: string | null;
								paths?: Array<string | null> | null;
								states?: Array<
									| 'approved'
									| 'changes_requested'
									| 'commented'
									| (string & {})
									| null
								> | null;
								write_scope?: 'trigger' | 'repository' | (string & {}) | null;
								allow_copilot_triggers?: boolean | null;
						  } & Record<string, unknown>)
						| null;
					pull_request_review_requested?:
						| ({
								query?: string | null;
								paths?: Array<string | null> | null;
								write_scope?: 'trigger' | 'repository' | (string & {}) | null;
								allow_copilot_triggers?: boolean | null;
						  } & Record<string, unknown>)
						| null;
					issue_closed?:
						| ({
								query?: string | null;
								write_scope?: 'trigger' | 'repository' | (string & {}) | null;
								allow_copilot_triggers?: boolean | null;
						  } & Record<string, unknown>)
						| null;
					issue_reopened?:
						| ({
								query?: string | null;
								write_scope?: 'trigger' | 'repository' | (string & {}) | null;
								allow_copilot_triggers?: boolean | null;
						  } & Record<string, unknown>)
						| null;
					pull_request_closed?:
						| ({
								query?: string | null;
								paths?: Array<string | null> | null;
								write_scope?: 'trigger' | 'repository' | (string & {}) | null;
								allow_copilot_triggers?: boolean | null;
						  } & Record<string, unknown>)
						| null;
					pull_request_reopened?:
						| ({
								query?: string | null;
								paths?: Array<string | null> | null;
								write_scope?: 'trigger' | 'repository' | (string & {}) | null;
								allow_copilot_triggers?: boolean | null;
						  } & Record<string, unknown>)
						| null;
					pull_request_converted_to_draft?:
						| ({
								query?: string | null;
								paths?: Array<string | null> | null;
								write_scope?: 'trigger' | 'repository' | (string & {}) | null;
								allow_copilot_triggers?: boolean | null;
						  } & Record<string, unknown>)
						| null;
					pull_request_review_dismissed?:
						| ({
								query?: string | null;
								paths?: Array<string | null> | null;
								write_scope?: 'trigger' | 'repository' | (string & {}) | null;
								allow_copilot_triggers?: boolean | null;
						  } & Record<string, unknown>)
						| null;
					pull_request_review_thread_resolved?:
						| ({
								query?: string | null;
								paths?: Array<string | null> | null;
								write_scope?: 'trigger' | 'repository' | (string & {}) | null;
								allow_copilot_triggers?: boolean | null;
						  } & Record<string, unknown>)
						| null;
					pull_request_review_thread_unresolved?:
						| ({
								query?: string | null;
								paths?: Array<string | null> | null;
								write_scope?: 'trigger' | 'repository' | (string & {}) | null;
								allow_copilot_triggers?: boolean | null;
						  } & Record<string, unknown>)
						| null;
					automation_completed?:
						| ({
								automation_ids?: Array<string | null> | null;
								write_scope?: 'trigger' | 'repository' | (string & {}) | null;
								allow_copilot_triggers?: boolean | null;
						  } & Record<string, unknown>)
						| null;
					automation_failed?:
						| ({
								automation_ids?: Array<string | null> | null;
								reasons?: Array<
									'reported' | 'crashed' | 'timed_out' | (string & {}) | null
								> | null;
								write_scope?: 'trigger' | 'repository' | (string & {}) | null;
								allow_copilot_triggers?: boolean | null;
						  } & Record<string, unknown>)
						| null;
					code_scanning_alert?:
						| ({
								write_scope?: 'trigger' | 'repository' | (string & {}) | null;
								allow_copilot_triggers?: boolean | null;
						  } & Record<string, unknown>)
						| null;
					secret_scanning_alert?:
						| ({
								write_scope?: 'trigger' | 'repository' | (string & {}) | null;
								allow_copilot_triggers?: boolean | null;
						  } & Record<string, unknown>)
						| null;
					dependabot_alert?:
						| ({
								write_scope?: 'trigger' | 'repository' | (string & {}) | null;
								allow_copilot_triggers?: boolean | null;
						  } & Record<string, unknown>)
						| null;
			  } & Record<string, unknown>)
			| null;
		prompt?: string | null;
		tools?: Array<string | null> | null;
		model?: string | null;
		reasoning_effort?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
		created_by?:
			| ({
					id?: number | null;
			  } & Record<string, unknown>)
			| null;
	} & Record<string, unknown>;
	'agentAutomations.getRepoAutomationTag': {
		id?: string | null;
		name?: string | null;
		description?: string | null;
		version?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
	} & Record<string, unknown>;
	'agentAutomations.listAutomationRevisions': {
		revisions?: Array<
			| ({
					id?: string | null;
					automation_id?: string | null;
					revision_number?: number | null;
					change_type?:
						| 'created'
						| 'edited'
						| 'enabled'
						| 'disabled'
						| 'deleted'
						| 'rolled_back'
						| 'unknown'
						| (string & {})
						| null;
					creator?:
						| ({
								id?: number | null;
						  } & Record<string, unknown>)
						| null;
					editor?:
						| ({
								id?: number | null;
						  } & Record<string, unknown>)
						| null;
					editor_type?: 'user' | 'system' | 'unknown' | (string & {}) | null;
					changed_at?: string | null;
					restored_from_revision_id?: string | null;
					snapshot?:
						| ({
								id?: string | null;
								name?: string | null;
								enabled?: boolean | null;
								type?: 'personal' | 'shared' | (string & {}) | null;
								require_actor_write_permission?: boolean | null;
								triggers?:
									| ({
											interval?:
												| ({
														cadence?: Array<
															| 'hourly'
															| 'daily'
															| 'weekly'
															| (string & {})
															| null
														> | null;
														hour_utc?: number | null;
														day_of_week?: number | null;
														minute_utc?: 0 | 15 | 30 | 45 | null;
														write_scope?:
															| 'trigger'
															| 'repository'
															| (string & {})
															| null;
														allow_copilot_triggers?: boolean | null;
												  } & Record<string, unknown>)
												| null;
											issue_opened?:
												| ({
														query?: string | null;
														write_scope?:
															| 'trigger'
															| 'repository'
															| (string & {})
															| null;
														allow_copilot_triggers?: boolean | null;
												  } & Record<string, unknown>)
												| null;
											issue_labeled?:
												| ({
														query?: string | null;
														labels?: Array<string | null> | null;
														write_scope?:
															| 'trigger'
															| 'repository'
															| (string & {})
															| null;
														allow_copilot_triggers?: boolean | null;
												  } & Record<string, unknown>)
												| null;
											workflow_run?:
												| ({
														workflows?: Array<string | null> | null;
														conclusions?: Array<
															'failure' | (string & {}) | null
														> | null;
														query?: string | null;
														write_scope?:
															| 'trigger'
															| 'repository'
															| (string & {})
															| null;
														allow_copilot_triggers?: boolean | null;
												  } & Record<string, unknown>)
												| null;
											pull_request_opened?:
												| ({
														query?: string | null;
														paths?: Array<string | null> | null;
														write_scope?:
															| 'trigger'
															| 'repository'
															| (string & {})
															| null;
														allow_copilot_triggers?: boolean | null;
												  } & Record<string, unknown>)
												| null;
											pull_request_synchronize?:
												| ({
														query?: string | null;
														paths?: Array<string | null> | null;
														write_scope?:
															| 'trigger'
															| 'repository'
															| (string & {})
															| null;
														allow_copilot_triggers?: boolean | null;
												  } & Record<string, unknown>)
												| null;
											pull_request_merged?:
												| ({
														query?: string | null;
														paths?: Array<string | null> | null;
														write_scope?:
															| 'trigger'
															| 'repository'
															| (string & {})
															| null;
														allow_copilot_triggers?: boolean | null;
												  } & Record<string, unknown>)
												| null;
											issue_comment?:
												| ({
														query?: string | null;
														body_substring?: string | null;
														write_scope?:
															| 'trigger'
															| 'repository'
															| (string & {})
															| null;
														allow_copilot_triggers?: boolean | null;
												  } & Record<string, unknown>)
												| null;
											pull_request_comment?:
												| ({
														comment_types?: Array<
															| 'timeline_comment'
															| 'review_comment'
															| (string & {})
															| null
														> | null;
														query?: string | null;
														paths?: Array<string | null> | null;
														body_substring?: string | null;
														write_scope?:
															| 'trigger'
															| 'repository'
															| (string & {})
															| null;
														allow_copilot_triggers?: boolean | null;
												  } & Record<string, unknown>)
												| null;
											discussion_opened?:
												| ({
														categories?: Array<string | null> | null;
														body_substring?: string | null;
														write_scope?:
															| 'trigger'
															| 'repository'
															| (string & {})
															| null;
														allow_copilot_triggers?: boolean | null;
												  } & Record<string, unknown>)
												| null;
											discussion_updated?:
												| ({
														categories?: Array<string | null> | null;
														body_substring?: string | null;
														write_scope?:
															| 'trigger'
															| 'repository'
															| (string & {})
															| null;
														allow_copilot_triggers?: boolean | null;
												  } & Record<string, unknown>)
												| null;
											discussion_comment?:
												| ({
														comment_types?: Array<
															'comment' | 'reply' | (string & {}) | null
														> | null;
														categories?: Array<string | null> | null;
														body_substring?: string | null;
														write_scope?:
															| 'trigger'
															| 'repository'
															| (string & {})
															| null;
														allow_copilot_triggers?: boolean | null;
												  } & Record<string, unknown>)
												| null;
											issue_assigned?:
												| ({
														query?: string | null;
														assignees?: Array<string | null> | null;
														write_scope?:
															| 'trigger'
															| 'repository'
															| (string & {})
															| null;
														allow_copilot_triggers?: boolean | null;
												  } & Record<string, unknown>)
												| null;
											pull_request_assigned?:
												| ({
														query?: string | null;
														paths?: Array<string | null> | null;
														assignees?: Array<string | null> | null;
														write_scope?:
															| 'trigger'
															| 'repository'
															| (string & {})
															| null;
														allow_copilot_triggers?: boolean | null;
												  } & Record<string, unknown>)
												| null;
											sub_issue_added?:
												| ({
														query?: string | null;
														write_scope?:
															| 'trigger'
															| 'repository'
															| (string & {})
															| null;
														allow_copilot_triggers?: boolean | null;
												  } & Record<string, unknown>)
												| null;
											pull_request_ready_for_review?:
												| ({
														query?: string | null;
														paths?: Array<string | null> | null;
														write_scope?:
															| 'trigger'
															| 'repository'
															| (string & {})
															| null;
														allow_copilot_triggers?: boolean | null;
												  } & Record<string, unknown>)
												| null;
											pull_request_labeled?:
												| ({
														query?: string | null;
														paths?: Array<string | null> | null;
														labels?: Array<string | null> | null;
														write_scope?:
															| 'trigger'
															| 'repository'
															| (string & {})
															| null;
														allow_copilot_triggers?: boolean | null;
												  } & Record<string, unknown>)
												| null;
											pull_request_merge_conflict?:
												| ({
														query?: string | null;
														paths?: Array<string | null> | null;
														write_scope?:
															| 'trigger'
															| 'repository'
															| (string & {})
															| null;
														allow_copilot_triggers?: boolean | null;
												  } & Record<string, unknown>)
												| null;
											pull_request_review_submitted?:
												| ({
														query?: string | null;
														paths?: Array<string | null> | null;
														states?: Array<
															| 'approved'
															| 'changes_requested'
															| 'commented'
															| (string & {})
															| null
														> | null;
														write_scope?:
															| 'trigger'
															| 'repository'
															| (string & {})
															| null;
														allow_copilot_triggers?: boolean | null;
												  } & Record<string, unknown>)
												| null;
											pull_request_review_requested?:
												| ({
														query?: string | null;
														paths?: Array<string | null> | null;
														write_scope?:
															| 'trigger'
															| 'repository'
															| (string & {})
															| null;
														allow_copilot_triggers?: boolean | null;
												  } & Record<string, unknown>)
												| null;
											issue_closed?:
												| ({
														query?: string | null;
														write_scope?:
															| 'trigger'
															| 'repository'
															| (string & {})
															| null;
														allow_copilot_triggers?: boolean | null;
												  } & Record<string, unknown>)
												| null;
											issue_reopened?:
												| ({
														query?: string | null;
														write_scope?:
															| 'trigger'
															| 'repository'
															| (string & {})
															| null;
														allow_copilot_triggers?: boolean | null;
												  } & Record<string, unknown>)
												| null;
											pull_request_closed?:
												| ({
														query?: string | null;
														paths?: Array<string | null> | null;
														write_scope?:
															| 'trigger'
															| 'repository'
															| (string & {})
															| null;
														allow_copilot_triggers?: boolean | null;
												  } & Record<string, unknown>)
												| null;
											pull_request_reopened?:
												| ({
														query?: string | null;
														paths?: Array<string | null> | null;
														write_scope?:
															| 'trigger'
															| 'repository'
															| (string & {})
															| null;
														allow_copilot_triggers?: boolean | null;
												  } & Record<string, unknown>)
												| null;
											pull_request_converted_to_draft?:
												| ({
														query?: string | null;
														paths?: Array<string | null> | null;
														write_scope?:
															| 'trigger'
															| 'repository'
															| (string & {})
															| null;
														allow_copilot_triggers?: boolean | null;
												  } & Record<string, unknown>)
												| null;
											pull_request_review_dismissed?:
												| ({
														query?: string | null;
														paths?: Array<string | null> | null;
														write_scope?:
															| 'trigger'
															| 'repository'
															| (string & {})
															| null;
														allow_copilot_triggers?: boolean | null;
												  } & Record<string, unknown>)
												| null;
											pull_request_review_thread_resolved?:
												| ({
														query?: string | null;
														paths?: Array<string | null> | null;
														write_scope?:
															| 'trigger'
															| 'repository'
															| (string & {})
															| null;
														allow_copilot_triggers?: boolean | null;
												  } & Record<string, unknown>)
												| null;
											pull_request_review_thread_unresolved?:
												| ({
														query?: string | null;
														paths?: Array<string | null> | null;
														write_scope?:
															| 'trigger'
															| 'repository'
															| (string & {})
															| null;
														allow_copilot_triggers?: boolean | null;
												  } & Record<string, unknown>)
												| null;
											automation_completed?:
												| ({
														automation_ids?: Array<string | null> | null;
														write_scope?:
															| 'trigger'
															| 'repository'
															| (string & {})
															| null;
														allow_copilot_triggers?: boolean | null;
												  } & Record<string, unknown>)
												| null;
											automation_failed?:
												| ({
														automation_ids?: Array<string | null> | null;
														reasons?: Array<
															| 'reported'
															| 'crashed'
															| 'timed_out'
															| (string & {})
															| null
														> | null;
														write_scope?:
															| 'trigger'
															| 'repository'
															| (string & {})
															| null;
														allow_copilot_triggers?: boolean | null;
												  } & Record<string, unknown>)
												| null;
											code_scanning_alert?:
												| ({
														write_scope?:
															| 'trigger'
															| 'repository'
															| (string & {})
															| null;
														allow_copilot_triggers?: boolean | null;
												  } & Record<string, unknown>)
												| null;
											secret_scanning_alert?:
												| ({
														write_scope?:
															| 'trigger'
															| 'repository'
															| (string & {})
															| null;
														allow_copilot_triggers?: boolean | null;
												  } & Record<string, unknown>)
												| null;
											dependabot_alert?:
												| ({
														write_scope?:
															| 'trigger'
															| 'repository'
															| (string & {})
															| null;
														allow_copilot_triggers?: boolean | null;
												  } & Record<string, unknown>)
												| null;
									  } & Record<string, unknown>)
									| null;
								prompt?: string | null;
								tools?: Array<string | null> | null;
								model?: string | null;
								reasoning_effort?: string | null;
								created_at?: string | null;
								updated_at?: string | null;
								created_by?:
									| ({
											id?: number | null;
									  } & Record<string, unknown>)
									| null;
						  } & Record<string, unknown>)
						| null;
			  } & Record<string, unknown>)
			| null
		> | null;
	} & Record<string, unknown>;
	'agentAutomations.listAutomations': Array<
		| ({
				tools?: Array<string | null> | null;
				id?: string | null;
				repository?:
					| ({
							id?: number | null;
							owner?: string | null;
							name?: string | null;
					  } & Record<string, unknown>)
					| null;
				name?: string | null;
				enabled?: boolean | null;
				type?: 'personal' | 'shared' | (string & {}) | null;
				require_actor_write_permission?: boolean | null;
				model?: string | null;
				reasoning_effort?: string | null;
				triggers?:
					| ({
							interval?:
								| ({
										cadence?: Array<
											'hourly' | 'daily' | 'weekly' | (string & {}) | null
										> | null;
										hour_utc?: number | null;
										day_of_week?: number | null;
										minute_utc?: 0 | 15 | 30 | 45 | null;
										write_scope?:
											| 'trigger'
											| 'repository'
											| (string & {})
											| null;
										allow_copilot_triggers?: boolean | null;
								  } & Record<string, unknown>)
								| null;
							issue_opened?:
								| ({
										query?: string | null;
										write_scope?:
											| 'trigger'
											| 'repository'
											| (string & {})
											| null;
										allow_copilot_triggers?: boolean | null;
								  } & Record<string, unknown>)
								| null;
							issue_labeled?:
								| ({
										query?: string | null;
										labels?: Array<string | null> | null;
										write_scope?:
											| 'trigger'
											| 'repository'
											| (string & {})
											| null;
										allow_copilot_triggers?: boolean | null;
								  } & Record<string, unknown>)
								| null;
							workflow_run?:
								| ({
										workflows?: Array<string | null> | null;
										conclusions?: Array<
											'failure' | (string & {}) | null
										> | null;
										query?: string | null;
										write_scope?:
											| 'trigger'
											| 'repository'
											| (string & {})
											| null;
										allow_copilot_triggers?: boolean | null;
								  } & Record<string, unknown>)
								| null;
							pull_request_opened?:
								| ({
										query?: string | null;
										paths?: Array<string | null> | null;
										write_scope?:
											| 'trigger'
											| 'repository'
											| (string & {})
											| null;
										allow_copilot_triggers?: boolean | null;
								  } & Record<string, unknown>)
								| null;
							pull_request_synchronize?:
								| ({
										query?: string | null;
										paths?: Array<string | null> | null;
										write_scope?:
											| 'trigger'
											| 'repository'
											| (string & {})
											| null;
										allow_copilot_triggers?: boolean | null;
								  } & Record<string, unknown>)
								| null;
							pull_request_merged?:
								| ({
										query?: string | null;
										paths?: Array<string | null> | null;
										write_scope?:
											| 'trigger'
											| 'repository'
											| (string & {})
											| null;
										allow_copilot_triggers?: boolean | null;
								  } & Record<string, unknown>)
								| null;
							issue_comment?:
								| ({
										query?: string | null;
										body_substring?: string | null;
										write_scope?:
											| 'trigger'
											| 'repository'
											| (string & {})
											| null;
										allow_copilot_triggers?: boolean | null;
								  } & Record<string, unknown>)
								| null;
							pull_request_comment?:
								| ({
										comment_types?: Array<
											| 'timeline_comment'
											| 'review_comment'
											| (string & {})
											| null
										> | null;
										query?: string | null;
										paths?: Array<string | null> | null;
										body_substring?: string | null;
										write_scope?:
											| 'trigger'
											| 'repository'
											| (string & {})
											| null;
										allow_copilot_triggers?: boolean | null;
								  } & Record<string, unknown>)
								| null;
							discussion_opened?:
								| ({
										categories?: Array<string | null> | null;
										body_substring?: string | null;
										write_scope?:
											| 'trigger'
											| 'repository'
											| (string & {})
											| null;
										allow_copilot_triggers?: boolean | null;
								  } & Record<string, unknown>)
								| null;
							discussion_updated?:
								| ({
										categories?: Array<string | null> | null;
										body_substring?: string | null;
										write_scope?:
											| 'trigger'
											| 'repository'
											| (string & {})
											| null;
										allow_copilot_triggers?: boolean | null;
								  } & Record<string, unknown>)
								| null;
							discussion_comment?:
								| ({
										comment_types?: Array<
											'comment' | 'reply' | (string & {}) | null
										> | null;
										categories?: Array<string | null> | null;
										body_substring?: string | null;
										write_scope?:
											| 'trigger'
											| 'repository'
											| (string & {})
											| null;
										allow_copilot_triggers?: boolean | null;
								  } & Record<string, unknown>)
								| null;
							issue_assigned?:
								| ({
										query?: string | null;
										assignees?: Array<string | null> | null;
										write_scope?:
											| 'trigger'
											| 'repository'
											| (string & {})
											| null;
										allow_copilot_triggers?: boolean | null;
								  } & Record<string, unknown>)
								| null;
							pull_request_assigned?:
								| ({
										query?: string | null;
										paths?: Array<string | null> | null;
										assignees?: Array<string | null> | null;
										write_scope?:
											| 'trigger'
											| 'repository'
											| (string & {})
											| null;
										allow_copilot_triggers?: boolean | null;
								  } & Record<string, unknown>)
								| null;
							sub_issue_added?:
								| ({
										query?: string | null;
										write_scope?:
											| 'trigger'
											| 'repository'
											| (string & {})
											| null;
										allow_copilot_triggers?: boolean | null;
								  } & Record<string, unknown>)
								| null;
							pull_request_ready_for_review?:
								| ({
										query?: string | null;
										paths?: Array<string | null> | null;
										write_scope?:
											| 'trigger'
											| 'repository'
											| (string & {})
											| null;
										allow_copilot_triggers?: boolean | null;
								  } & Record<string, unknown>)
								| null;
							pull_request_labeled?:
								| ({
										query?: string | null;
										paths?: Array<string | null> | null;
										labels?: Array<string | null> | null;
										write_scope?:
											| 'trigger'
											| 'repository'
											| (string & {})
											| null;
										allow_copilot_triggers?: boolean | null;
								  } & Record<string, unknown>)
								| null;
							pull_request_merge_conflict?:
								| ({
										query?: string | null;
										paths?: Array<string | null> | null;
										write_scope?:
											| 'trigger'
											| 'repository'
											| (string & {})
											| null;
										allow_copilot_triggers?: boolean | null;
								  } & Record<string, unknown>)
								| null;
							pull_request_review_submitted?:
								| ({
										query?: string | null;
										paths?: Array<string | null> | null;
										states?: Array<
											| 'approved'
											| 'changes_requested'
											| 'commented'
											| (string & {})
											| null
										> | null;
										write_scope?:
											| 'trigger'
											| 'repository'
											| (string & {})
											| null;
										allow_copilot_triggers?: boolean | null;
								  } & Record<string, unknown>)
								| null;
							pull_request_review_requested?:
								| ({
										query?: string | null;
										paths?: Array<string | null> | null;
										write_scope?:
											| 'trigger'
											| 'repository'
											| (string & {})
											| null;
										allow_copilot_triggers?: boolean | null;
								  } & Record<string, unknown>)
								| null;
							issue_closed?:
								| ({
										query?: string | null;
										write_scope?:
											| 'trigger'
											| 'repository'
											| (string & {})
											| null;
										allow_copilot_triggers?: boolean | null;
								  } & Record<string, unknown>)
								| null;
							issue_reopened?:
								| ({
										query?: string | null;
										write_scope?:
											| 'trigger'
											| 'repository'
											| (string & {})
											| null;
										allow_copilot_triggers?: boolean | null;
								  } & Record<string, unknown>)
								| null;
							pull_request_closed?:
								| ({
										query?: string | null;
										paths?: Array<string | null> | null;
										write_scope?:
											| 'trigger'
											| 'repository'
											| (string & {})
											| null;
										allow_copilot_triggers?: boolean | null;
								  } & Record<string, unknown>)
								| null;
							pull_request_reopened?:
								| ({
										query?: string | null;
										paths?: Array<string | null> | null;
										write_scope?:
											| 'trigger'
											| 'repository'
											| (string & {})
											| null;
										allow_copilot_triggers?: boolean | null;
								  } & Record<string, unknown>)
								| null;
							pull_request_converted_to_draft?:
								| ({
										query?: string | null;
										paths?: Array<string | null> | null;
										write_scope?:
											| 'trigger'
											| 'repository'
											| (string & {})
											| null;
										allow_copilot_triggers?: boolean | null;
								  } & Record<string, unknown>)
								| null;
							pull_request_review_dismissed?:
								| ({
										query?: string | null;
										paths?: Array<string | null> | null;
										write_scope?:
											| 'trigger'
											| 'repository'
											| (string & {})
											| null;
										allow_copilot_triggers?: boolean | null;
								  } & Record<string, unknown>)
								| null;
							pull_request_review_thread_resolved?:
								| ({
										query?: string | null;
										paths?: Array<string | null> | null;
										write_scope?:
											| 'trigger'
											| 'repository'
											| (string & {})
											| null;
										allow_copilot_triggers?: boolean | null;
								  } & Record<string, unknown>)
								| null;
							pull_request_review_thread_unresolved?:
								| ({
										query?: string | null;
										paths?: Array<string | null> | null;
										write_scope?:
											| 'trigger'
											| 'repository'
											| (string & {})
											| null;
										allow_copilot_triggers?: boolean | null;
								  } & Record<string, unknown>)
								| null;
							automation_completed?:
								| ({
										automation_ids?: Array<string | null> | null;
										write_scope?:
											| 'trigger'
											| 'repository'
											| (string & {})
											| null;
										allow_copilot_triggers?: boolean | null;
								  } & Record<string, unknown>)
								| null;
							automation_failed?:
								| ({
										automation_ids?: Array<string | null> | null;
										reasons?: Array<
											| 'reported'
											| 'crashed'
											| 'timed_out'
											| (string & {})
											| null
										> | null;
										write_scope?:
											| 'trigger'
											| 'repository'
											| (string & {})
											| null;
										allow_copilot_triggers?: boolean | null;
								  } & Record<string, unknown>)
								| null;
							code_scanning_alert?:
								| ({
										write_scope?:
											| 'trigger'
											| 'repository'
											| (string & {})
											| null;
										allow_copilot_triggers?: boolean | null;
								  } & Record<string, unknown>)
								| null;
							secret_scanning_alert?:
								| ({
										write_scope?:
											| 'trigger'
											| 'repository'
											| (string & {})
											| null;
										allow_copilot_triggers?: boolean | null;
								  } & Record<string, unknown>)
								| null;
							dependabot_alert?:
								| ({
										write_scope?:
											| 'trigger'
											| 'repository'
											| (string & {})
											| null;
										allow_copilot_triggers?: boolean | null;
								  } & Record<string, unknown>)
								| null;
					  } & Record<string, unknown>)
					| null;
				created_at?: string | null;
				updated_at?: string | null;
				created_by?:
					| ({
							id?: number | null;
					  } & Record<string, unknown>)
					| null;
		  } & Record<string, unknown>)
		| null
	>;
	'agentAutomations.listAvailableRepoAutomationTools': {
		tool_groups?: Array<
			| ({
					id?: string | null;
					title?: string | null;
					tools?: Array<
						| ({
								id?: string | null;
								title?: string | null;
								description?: string | null;
								scope?: 'read' | 'write' | (string & {}) | null;
						  } & Record<string, unknown>)
						| null
					> | null;
			  } & Record<string, unknown>)
			| null
		> | null;
		mcp_servers?: Array<
			| ({
					name?: string | null;
					tools?: Array<
						| ({
								id?: string | null;
						  } & Record<string, unknown>)
						| null
					> | null;
					supports_wildcard?: boolean | null;
			  } & Record<string, unknown>)
			| null
		> | null;
	} & Record<string, unknown>;
	'agentAutomations.listAvailableRepoAutomationTriggers': Array<
		| ({
				id?: string | null;
				title?: string | null;
				description?: string | null;
				fields?: Array<
					| ({
							id?: string | null;
							label?: string | null;
							required?: boolean | null;
							description?: string | null;
							schema?:
								| ({
										type?: 'string' | (string & {}) | null;
										enum?: Array<string | null> | null;
										minLength?: number | null;
								  } & Record<string, unknown>)
								| ({
										type?: 'array' | (string & {}) | null;
										items?:
											| ({
													type?: 'string' | (string & {}) | null;
													enum?: Array<string | null> | null;
													minLength?: number | null;
											  } & Record<string, unknown>)
											| null;
										minItems?: number | null;
										maxItems?: number | null;
										uniqueItems?: boolean | null;
								  } & Record<string, unknown>)
								| ({
										type?: 'integer' | (string & {}) | null;
										enum?: Array<number | null> | null;
										minimum?: number | null;
										maximum?: number | null;
								  } & Record<string, unknown>)
								| null;
					  } & Record<string, unknown>)
					| null
				> | null;
		  } & Record<string, unknown>)
		| null
	>;
	'agentAutomations.listRepoAutomationTags': {
		tags?: Array<
			| ({
					id?: string | null;
					name?: string | null;
					description?: string | null;
					version?: string | null;
					created_at?: string | null;
					updated_at?: string | null;
			  } & Record<string, unknown>)
			| null
		> | null;
		total_count?: number | null;
	} & Record<string, unknown>;
	'agentAutomations.listRepoAutomationTasks': {
		tasks?: Array<
			| ({
					id?: string | null;
					url?: string | null;
					html_url?: string | null;
					name?: string | null;
					clients?: Array<
						| ({
								integration_id?: string | null;
								slug?: string | null;
								creator?: boolean | null;
						  } & Record<string, unknown>)
						| null
					> | null;
					creator?:
						| ({
								id?: number | null;
						  } & Record<string, unknown>)
						| null;
					creator_type?: 'user' | 'organization' | (string & {}) | null;
					user_collaborators?: Array<
						| ({
								id?: number | null;
						  } & Record<string, unknown>)
						| null
					> | null;
					owner?:
						| ({
								id?: number | null;
						  } & Record<string, unknown>)
						| null;
					repository?:
						| ({
								id?: number | null;
						  } & Record<string, unknown>)
						| null;
					state?:
						| 'queued'
						| 'in_progress'
						| 'completed'
						| 'failed'
						| 'idle'
						| 'waiting_for_user'
						| 'timed_out'
						| 'cancelled'
						| (string & {})
						| null;
					session_count?: number | null;
					artifacts?: Array<
						| ({
								provider?: 'github' | (string & {}) | null;
								type?: 'pull' | 'branch' | (string & {}) | null;
								data?:
									| ({
											id?: number | null;
											global_id?: string | null;
									  } & Record<string, unknown>)
									| ({
											head_ref?: string | null;
											base_ref?: string | null;
									  } & Record<string, unknown>)
									| null;
						  } & Record<string, unknown>)
						| null
					> | null;
					archived_at?: string | null;
					updated_at?: string | null;
					created_at?: string | null;
					custom_agent?:
						| ({
								id?: string | null;
						  } & Record<string, unknown>)
						| null;
			  } & Record<string, unknown>)
			| null
		> | null;
	} & Record<string, unknown>;
	'agentAutomations.listRepoAutomations': {
		automations?: Array<
			| ({
					tools?: Array<string | null> | null;
					id?: string | null;
					tag_ids?: Array<string | null> | null;
					unavailable_tag_ids?: Array<string | null> | null;
					tag_membership_version?: string | null;
					name?: string | null;
					enabled?: boolean | null;
					type?: 'personal' | 'shared' | (string & {}) | null;
					require_actor_write_permission?: boolean | null;
					model?: string | null;
					reasoning_effort?: string | null;
					triggers?:
						| ({
								interval?:
									| ({
											cadence?: Array<
												'hourly' | 'daily' | 'weekly' | (string & {}) | null
											> | null;
											hour_utc?: number | null;
											day_of_week?: number | null;
											minute_utc?: 0 | 15 | 30 | 45 | null;
											write_scope?:
												| 'trigger'
												| 'repository'
												| (string & {})
												| null;
											allow_copilot_triggers?: boolean | null;
									  } & Record<string, unknown>)
									| null;
								issue_opened?:
									| ({
											query?: string | null;
											write_scope?:
												| 'trigger'
												| 'repository'
												| (string & {})
												| null;
											allow_copilot_triggers?: boolean | null;
									  } & Record<string, unknown>)
									| null;
								issue_labeled?:
									| ({
											query?: string | null;
											labels?: Array<string | null> | null;
											write_scope?:
												| 'trigger'
												| 'repository'
												| (string & {})
												| null;
											allow_copilot_triggers?: boolean | null;
									  } & Record<string, unknown>)
									| null;
								workflow_run?:
									| ({
											workflows?: Array<string | null> | null;
											conclusions?: Array<
												'failure' | (string & {}) | null
											> | null;
											query?: string | null;
											write_scope?:
												| 'trigger'
												| 'repository'
												| (string & {})
												| null;
											allow_copilot_triggers?: boolean | null;
									  } & Record<string, unknown>)
									| null;
								pull_request_opened?:
									| ({
											query?: string | null;
											paths?: Array<string | null> | null;
											write_scope?:
												| 'trigger'
												| 'repository'
												| (string & {})
												| null;
											allow_copilot_triggers?: boolean | null;
									  } & Record<string, unknown>)
									| null;
								pull_request_synchronize?:
									| ({
											query?: string | null;
											paths?: Array<string | null> | null;
											write_scope?:
												| 'trigger'
												| 'repository'
												| (string & {})
												| null;
											allow_copilot_triggers?: boolean | null;
									  } & Record<string, unknown>)
									| null;
								pull_request_merged?:
									| ({
											query?: string | null;
											paths?: Array<string | null> | null;
											write_scope?:
												| 'trigger'
												| 'repository'
												| (string & {})
												| null;
											allow_copilot_triggers?: boolean | null;
									  } & Record<string, unknown>)
									| null;
								issue_comment?:
									| ({
											query?: string | null;
											body_substring?: string | null;
											write_scope?:
												| 'trigger'
												| 'repository'
												| (string & {})
												| null;
											allow_copilot_triggers?: boolean | null;
									  } & Record<string, unknown>)
									| null;
								pull_request_comment?:
									| ({
											comment_types?: Array<
												| 'timeline_comment'
												| 'review_comment'
												| (string & {})
												| null
											> | null;
											query?: string | null;
											paths?: Array<string | null> | null;
											body_substring?: string | null;
											write_scope?:
												| 'trigger'
												| 'repository'
												| (string & {})
												| null;
											allow_copilot_triggers?: boolean | null;
									  } & Record<string, unknown>)
									| null;
								discussion_opened?:
									| ({
											categories?: Array<string | null> | null;
											body_substring?: string | null;
											write_scope?:
												| 'trigger'
												| 'repository'
												| (string & {})
												| null;
											allow_copilot_triggers?: boolean | null;
									  } & Record<string, unknown>)
									| null;
								discussion_updated?:
									| ({
											categories?: Array<string | null> | null;
											body_substring?: string | null;
											write_scope?:
												| 'trigger'
												| 'repository'
												| (string & {})
												| null;
											allow_copilot_triggers?: boolean | null;
									  } & Record<string, unknown>)
									| null;
								discussion_comment?:
									| ({
											comment_types?: Array<
												'comment' | 'reply' | (string & {}) | null
											> | null;
											categories?: Array<string | null> | null;
											body_substring?: string | null;
											write_scope?:
												| 'trigger'
												| 'repository'
												| (string & {})
												| null;
											allow_copilot_triggers?: boolean | null;
									  } & Record<string, unknown>)
									| null;
								issue_assigned?:
									| ({
											query?: string | null;
											assignees?: Array<string | null> | null;
											write_scope?:
												| 'trigger'
												| 'repository'
												| (string & {})
												| null;
											allow_copilot_triggers?: boolean | null;
									  } & Record<string, unknown>)
									| null;
								pull_request_assigned?:
									| ({
											query?: string | null;
											paths?: Array<string | null> | null;
											assignees?: Array<string | null> | null;
											write_scope?:
												| 'trigger'
												| 'repository'
												| (string & {})
												| null;
											allow_copilot_triggers?: boolean | null;
									  } & Record<string, unknown>)
									| null;
								sub_issue_added?:
									| ({
											query?: string | null;
											write_scope?:
												| 'trigger'
												| 'repository'
												| (string & {})
												| null;
											allow_copilot_triggers?: boolean | null;
									  } & Record<string, unknown>)
									| null;
								pull_request_ready_for_review?:
									| ({
											query?: string | null;
											paths?: Array<string | null> | null;
											write_scope?:
												| 'trigger'
												| 'repository'
												| (string & {})
												| null;
											allow_copilot_triggers?: boolean | null;
									  } & Record<string, unknown>)
									| null;
								pull_request_labeled?:
									| ({
											query?: string | null;
											paths?: Array<string | null> | null;
											labels?: Array<string | null> | null;
											write_scope?:
												| 'trigger'
												| 'repository'
												| (string & {})
												| null;
											allow_copilot_triggers?: boolean | null;
									  } & Record<string, unknown>)
									| null;
								pull_request_merge_conflict?:
									| ({
											query?: string | null;
											paths?: Array<string | null> | null;
											write_scope?:
												| 'trigger'
												| 'repository'
												| (string & {})
												| null;
											allow_copilot_triggers?: boolean | null;
									  } & Record<string, unknown>)
									| null;
								pull_request_review_submitted?:
									| ({
											query?: string | null;
											paths?: Array<string | null> | null;
											states?: Array<
												| 'approved'
												| 'changes_requested'
												| 'commented'
												| (string & {})
												| null
											> | null;
											write_scope?:
												| 'trigger'
												| 'repository'
												| (string & {})
												| null;
											allow_copilot_triggers?: boolean | null;
									  } & Record<string, unknown>)
									| null;
								pull_request_review_requested?:
									| ({
											query?: string | null;
											paths?: Array<string | null> | null;
											write_scope?:
												| 'trigger'
												| 'repository'
												| (string & {})
												| null;
											allow_copilot_triggers?: boolean | null;
									  } & Record<string, unknown>)
									| null;
								issue_closed?:
									| ({
											query?: string | null;
											write_scope?:
												| 'trigger'
												| 'repository'
												| (string & {})
												| null;
											allow_copilot_triggers?: boolean | null;
									  } & Record<string, unknown>)
									| null;
								issue_reopened?:
									| ({
											query?: string | null;
											write_scope?:
												| 'trigger'
												| 'repository'
												| (string & {})
												| null;
											allow_copilot_triggers?: boolean | null;
									  } & Record<string, unknown>)
									| null;
								pull_request_closed?:
									| ({
											query?: string | null;
											paths?: Array<string | null> | null;
											write_scope?:
												| 'trigger'
												| 'repository'
												| (string & {})
												| null;
											allow_copilot_triggers?: boolean | null;
									  } & Record<string, unknown>)
									| null;
								pull_request_reopened?:
									| ({
											query?: string | null;
											paths?: Array<string | null> | null;
											write_scope?:
												| 'trigger'
												| 'repository'
												| (string & {})
												| null;
											allow_copilot_triggers?: boolean | null;
									  } & Record<string, unknown>)
									| null;
								pull_request_converted_to_draft?:
									| ({
											query?: string | null;
											paths?: Array<string | null> | null;
											write_scope?:
												| 'trigger'
												| 'repository'
												| (string & {})
												| null;
											allow_copilot_triggers?: boolean | null;
									  } & Record<string, unknown>)
									| null;
								pull_request_review_dismissed?:
									| ({
											query?: string | null;
											paths?: Array<string | null> | null;
											write_scope?:
												| 'trigger'
												| 'repository'
												| (string & {})
												| null;
											allow_copilot_triggers?: boolean | null;
									  } & Record<string, unknown>)
									| null;
								pull_request_review_thread_resolved?:
									| ({
											query?: string | null;
											paths?: Array<string | null> | null;
											write_scope?:
												| 'trigger'
												| 'repository'
												| (string & {})
												| null;
											allow_copilot_triggers?: boolean | null;
									  } & Record<string, unknown>)
									| null;
								pull_request_review_thread_unresolved?:
									| ({
											query?: string | null;
											paths?: Array<string | null> | null;
											write_scope?:
												| 'trigger'
												| 'repository'
												| (string & {})
												| null;
											allow_copilot_triggers?: boolean | null;
									  } & Record<string, unknown>)
									| null;
								automation_completed?:
									| ({
											automation_ids?: Array<string | null> | null;
											write_scope?:
												| 'trigger'
												| 'repository'
												| (string & {})
												| null;
											allow_copilot_triggers?: boolean | null;
									  } & Record<string, unknown>)
									| null;
								automation_failed?:
									| ({
											automation_ids?: Array<string | null> | null;
											reasons?: Array<
												| 'reported'
												| 'crashed'
												| 'timed_out'
												| (string & {})
												| null
											> | null;
											write_scope?:
												| 'trigger'
												| 'repository'
												| (string & {})
												| null;
											allow_copilot_triggers?: boolean | null;
									  } & Record<string, unknown>)
									| null;
								code_scanning_alert?:
									| ({
											write_scope?:
												| 'trigger'
												| 'repository'
												| (string & {})
												| null;
											allow_copilot_triggers?: boolean | null;
									  } & Record<string, unknown>)
									| null;
								secret_scanning_alert?:
									| ({
											write_scope?:
												| 'trigger'
												| 'repository'
												| (string & {})
												| null;
											allow_copilot_triggers?: boolean | null;
									  } & Record<string, unknown>)
									| null;
								dependabot_alert?:
									| ({
											write_scope?:
												| 'trigger'
												| 'repository'
												| (string & {})
												| null;
											allow_copilot_triggers?: boolean | null;
									  } & Record<string, unknown>)
									| null;
						  } & Record<string, unknown>)
						| null;
					created_at?: string | null;
					updated_at?: string | null;
					created_by?:
						| ({
								id?: number | null;
						  } & Record<string, unknown>)
						| null;
			  } & Record<string, unknown>)
			| null
		> | null;
		total_count?: number | null;
	} & Record<string, unknown>;
	'agentAutomations.updateRepoAutomationTag': {
		id?: string | null;
		name?: string | null;
		description?: string | null;
		version?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
	} & Record<string, unknown>;
	'agentMerge.deleteAgentMergeEnrollment': undefined;
	'agentMerge.getAgentMergeEnrollment': {
		allowed_actions?: Array<
			'fix_ci' | 'resolve_merge_conflicts' | (string & {}) | null
		> | null;
		created_at?: string | null;
		updated_at?: string | null;
		user?:
			| ({
					id?: number | null;
			  } & Record<string, unknown>)
			| null;
	} & Record<string, unknown>;
	'agentMerge.putAgentMergeEnrollment': {
		allowed_actions?: Array<
			'fix_ci' | 'resolve_merge_conflicts' | (string & {}) | null
		> | null;
		created_at?: string | null;
		updated_at?: string | null;
		user?:
			| ({
					id?: number | null;
			  } & Record<string, unknown>)
			| null;
	} & Record<string, unknown>;
	'agentTasks.createTaskInRepo': {
		id?: string | null;
		url?: string | null;
		html_url?: string | null;
		name?: string | null;
		creator?:
			| ({
					id?: number | null;
			  } & Record<string, unknown>)
			| null;
		creator_type?: 'user' | 'organization' | (string & {}) | null;
		user_collaborators?: Array<
			| ({
					id?: number | null;
			  } & Record<string, unknown>)
			| null
		> | null;
		owner?:
			| ({
					id?: number | null;
			  } & Record<string, unknown>)
			| null;
		repository?:
			| ({
					id?: number | null;
			  } & Record<string, unknown>)
			| null;
		state?:
			| 'queued'
			| 'in_progress'
			| 'completed'
			| 'failed'
			| 'idle'
			| 'waiting_for_user'
			| 'timed_out'
			| 'cancelled'
			| (string & {})
			| null;
		session_count?: number | null;
		artifacts?: Array<
			| ({
					provider?: 'github' | (string & {}) | null;
					type?: 'pull' | 'branch' | (string & {}) | null;
					data?:
						| ({
								id?: number | null;
								global_id?: string | null;
						  } & Record<string, unknown>)
						| ({
								head_ref?: string | null;
								base_ref?: string | null;
						  } & Record<string, unknown>)
						| null;
			  } & Record<string, unknown>)
			| null
		> | null;
		archived_at?: string | null;
		updated_at?: string | null;
		created_at?: string | null;
		custom_agent?:
			| ({
					id?: string | null;
			  } & Record<string, unknown>)
			| null;
	} & Record<string, unknown>;
	'agentTasks.getTaskById': ({
		id?: string | null;
		url?: string | null;
		html_url?: string | null;
		name?: string | null;
		creator?:
			| ({
					id?: number | null;
			  } & Record<string, unknown>)
			| null;
		creator_type?: 'user' | 'organization' | (string & {}) | null;
		user_collaborators?: Array<
			| ({
					id?: number | null;
			  } & Record<string, unknown>)
			| null
		> | null;
		owner?:
			| ({
					id?: number | null;
			  } & Record<string, unknown>)
			| null;
		repository?:
			| ({
					id?: number | null;
			  } & Record<string, unknown>)
			| null;
		state?:
			| 'queued'
			| 'in_progress'
			| 'completed'
			| 'failed'
			| 'idle'
			| 'waiting_for_user'
			| 'timed_out'
			| 'cancelled'
			| (string & {})
			| null;
		session_count?: number | null;
		artifacts?: Array<
			| ({
					provider?: 'github' | (string & {}) | null;
					type?: 'pull' | 'branch' | (string & {}) | null;
					data?:
						| ({
								id?: number | null;
								global_id?: string | null;
						  } & Record<string, unknown>)
						| ({
								head_ref?: string | null;
								base_ref?: string | null;
						  } & Record<string, unknown>)
						| null;
			  } & Record<string, unknown>)
			| null
		> | null;
		archived_at?: string | null;
		updated_at?: string | null;
		created_at?: string | null;
		custom_agent?:
			| ({
					id?: string | null;
			  } & Record<string, unknown>)
			| null;
	} & Record<string, unknown>) &
		({
			sessions?: Array<
				| ({
						id?: string | null;
						name?: string | null;
						user?:
							| ({
									id?: number | null;
							  } & Record<string, unknown>)
							| null;
						owner?:
							| ({
									id?: number | null;
							  } & Record<string, unknown>)
							| null;
						repository?:
							| ({
									id?: number | null;
							  } & Record<string, unknown>)
							| null;
						task_id?: string | null;
						state?:
							| 'queued'
							| 'in_progress'
							| 'completed'
							| 'failed'
							| 'idle'
							| 'waiting_for_user'
							| 'timed_out'
							| 'cancelled'
							| (string & {})
							| null;
						created_at?: string | null;
						updated_at?: string | null;
						completed_at?: string | null;
						prompt?: string | null;
						head_ref?: string | null;
						base_ref?: string | null;
						model?: string | null;
						usage?:
							| ({
									type?:
										| 'ai_credits'
										| 'premium_requests'
										| (string & {})
										| null;
									amount?: number | null;
							  } & Record<string, unknown>)
							| null;
						error?:
							| ({
									message?: string | null;
							  } & Record<string, unknown>)
							| null;
				  } & Record<string, unknown>)
				| null
			> | null;
		} & Record<string, unknown>);
	'agentTasks.getTaskByRepoAndId': ({
		id?: string | null;
		url?: string | null;
		html_url?: string | null;
		name?: string | null;
		creator?:
			| ({
					id?: number | null;
			  } & Record<string, unknown>)
			| null;
		creator_type?: 'user' | 'organization' | (string & {}) | null;
		user_collaborators?: Array<
			| ({
					id?: number | null;
			  } & Record<string, unknown>)
			| null
		> | null;
		owner?:
			| ({
					id?: number | null;
			  } & Record<string, unknown>)
			| null;
		repository?:
			| ({
					id?: number | null;
			  } & Record<string, unknown>)
			| null;
		state?:
			| 'queued'
			| 'in_progress'
			| 'completed'
			| 'failed'
			| 'idle'
			| 'waiting_for_user'
			| 'timed_out'
			| 'cancelled'
			| (string & {})
			| null;
		session_count?: number | null;
		artifacts?: Array<
			| ({
					provider?: 'github' | (string & {}) | null;
					type?: 'pull' | 'branch' | (string & {}) | null;
					data?:
						| ({
								id?: number | null;
								global_id?: string | null;
						  } & Record<string, unknown>)
						| ({
								head_ref?: string | null;
								base_ref?: string | null;
						  } & Record<string, unknown>)
						| null;
			  } & Record<string, unknown>)
			| null
		> | null;
		archived_at?: string | null;
		updated_at?: string | null;
		created_at?: string | null;
		custom_agent?:
			| ({
					id?: string | null;
			  } & Record<string, unknown>)
			| null;
	} & Record<string, unknown>) &
		({
			sessions?: Array<
				| ({
						id?: string | null;
						name?: string | null;
						user?:
							| ({
									id?: number | null;
							  } & Record<string, unknown>)
							| null;
						owner?:
							| ({
									id?: number | null;
							  } & Record<string, unknown>)
							| null;
						repository?:
							| ({
									id?: number | null;
							  } & Record<string, unknown>)
							| null;
						task_id?: string | null;
						state?:
							| 'queued'
							| 'in_progress'
							| 'completed'
							| 'failed'
							| 'idle'
							| 'waiting_for_user'
							| 'timed_out'
							| 'cancelled'
							| (string & {})
							| null;
						created_at?: string | null;
						updated_at?: string | null;
						completed_at?: string | null;
						prompt?: string | null;
						head_ref?: string | null;
						base_ref?: string | null;
						model?: string | null;
						usage?:
							| ({
									type?:
										| 'ai_credits'
										| 'premium_requests'
										| (string & {})
										| null;
									amount?: number | null;
							  } & Record<string, unknown>)
							| null;
						error?:
							| ({
									message?: string | null;
							  } & Record<string, unknown>)
							| null;
				  } & Record<string, unknown>)
				| null
			> | null;
		} & Record<string, unknown>);
	'agentTasks.listTasks': {
		tasks?: Array<
			| ({
					id?: string | null;
					url?: string | null;
					html_url?: string | null;
					name?: string | null;
					creator?:
						| ({
								id?: number | null;
						  } & Record<string, unknown>)
						| null;
					creator_type?: 'user' | 'organization' | (string & {}) | null;
					user_collaborators?: Array<
						| ({
								id?: number | null;
						  } & Record<string, unknown>)
						| null
					> | null;
					owner?:
						| ({
								id?: number | null;
						  } & Record<string, unknown>)
						| null;
					repository?:
						| ({
								id?: number | null;
						  } & Record<string, unknown>)
						| null;
					state?:
						| 'queued'
						| 'in_progress'
						| 'completed'
						| 'failed'
						| 'idle'
						| 'waiting_for_user'
						| 'timed_out'
						| 'cancelled'
						| (string & {})
						| null;
					session_count?: number | null;
					artifacts?: Array<
						| ({
								provider?: 'github' | (string & {}) | null;
								type?: 'pull' | 'branch' | (string & {}) | null;
								data?:
									| ({
											id?: number | null;
											global_id?: string | null;
									  } & Record<string, unknown>)
									| ({
											head_ref?: string | null;
											base_ref?: string | null;
									  } & Record<string, unknown>)
									| null;
						  } & Record<string, unknown>)
						| null
					> | null;
					archived_at?: string | null;
					updated_at?: string | null;
					created_at?: string | null;
					custom_agent?:
						| ({
								id?: string | null;
						  } & Record<string, unknown>)
						| null;
			  } & Record<string, unknown>)
			| null
		> | null;
		total_active_count?: number | null;
		total_archived_count?: number | null;
	} & Record<string, unknown>;
	'agentTasks.listTasksForRepo': {
		tasks?: Array<
			| ({
					id?: string | null;
					url?: string | null;
					html_url?: string | null;
					name?: string | null;
					creator?:
						| ({
								id?: number | null;
						  } & Record<string, unknown>)
						| null;
					creator_type?: 'user' | 'organization' | (string & {}) | null;
					user_collaborators?: Array<
						| ({
								id?: number | null;
						  } & Record<string, unknown>)
						| null
					> | null;
					owner?:
						| ({
								id?: number | null;
						  } & Record<string, unknown>)
						| null;
					repository?:
						| ({
								id?: number | null;
						  } & Record<string, unknown>)
						| null;
					state?:
						| 'queued'
						| 'in_progress'
						| 'completed'
						| 'failed'
						| 'idle'
						| 'waiting_for_user'
						| 'timed_out'
						| 'cancelled'
						| (string & {})
						| null;
					session_count?: number | null;
					artifacts?: Array<
						| ({
								provider?: 'github' | (string & {}) | null;
								type?: 'pull' | 'branch' | (string & {}) | null;
								data?:
									| ({
											id?: number | null;
											global_id?: string | null;
									  } & Record<string, unknown>)
									| ({
											head_ref?: string | null;
											base_ref?: string | null;
									  } & Record<string, unknown>)
									| null;
						  } & Record<string, unknown>)
						| null
					> | null;
					archived_at?: string | null;
					updated_at?: string | null;
					created_at?: string | null;
					custom_agent?:
						| ({
								id?: string | null;
						  } & Record<string, unknown>)
						| null;
			  } & Record<string, unknown>)
			| null
		> | null;
		total_active_count?: number | null;
		total_archived_count?: number | null;
	} & Record<string, unknown>;
	'agents.addSelectedRepoToOrgSecret': undefined;
	'agents.addSelectedRepoToOrgVariable': undefined;
	'agents.createOrUpdateOrgSecret': Out_empty_object | undefined;
	'agents.createOrUpdateRepoSecret': Out_empty_object | undefined;
	'agents.createOrgVariable': Out_empty_object;
	'agents.createRepoVariable': Out_empty_object;
	'agents.deleteOrgSecret': undefined;
	'agents.deleteOrgVariable': undefined;
	'agents.deleteRepoSecret': undefined;
	'agents.deleteRepoVariable': undefined;
	'agents.getOrgPublicKey': Out_actions_public_key;
	'agents.getOrgSecret': Out_organization_actions_secret;
	'agents.getOrgVariable': Out_organization_actions_variable;
	'agents.getRepoPublicKey': Out_actions_public_key;
	'agents.getRepoSecret': Out_actions_secret;
	'agents.getRepoVariable': Out_actions_variable;
	'agents.listOrgSecrets': {
		total_count?: number | null;
		secrets?: Array<Out_organization_actions_secret | null> | null;
	} & Record<string, unknown>;
	'agents.listOrgVariables': {
		total_count?: number | null;
		variables?: Array<Out_organization_actions_variable | null> | null;
	} & Record<string, unknown>;
	'agents.listRepoOrganizationSecrets': {
		total_count?: number | null;
		secrets?: Array<Out_actions_secret | null> | null;
	} & Record<string, unknown>;
	'agents.listRepoOrganizationVariables': {
		total_count?: number | null;
		variables?: Array<Out_actions_variable | null> | null;
	} & Record<string, unknown>;
	'agents.listRepoSecrets': {
		total_count?: number | null;
		secrets?: Array<Out_actions_secret | null> | null;
	} & Record<string, unknown>;
	'agents.listRepoVariables': {
		total_count?: number | null;
		variables?: Array<Out_actions_variable | null> | null;
	} & Record<string, unknown>;
	'agents.listSelectedReposForOrgSecret': {
		total_count?: number | null;
		repositories?: Array<Out_minimal_repository | null> | null;
	} & Record<string, unknown>;
	'agents.listSelectedReposForOrgVariable': {
		total_count?: number | null;
		repositories?: Array<Out_minimal_repository | null> | null;
	} & Record<string, unknown>;
	'agents.removeSelectedRepoFromOrgSecret': undefined;
	'agents.removeSelectedRepoFromOrgVariable': undefined;
	'agents.setSelectedReposForOrgSecret': undefined;
	'agents.setSelectedReposForOrgVariable': undefined;
	'agents.updateOrgVariable': undefined;
	'agents.updateRepoVariable': undefined;
	'apiInsights.getRouteStatsByActor': Out_api_insights_route_stats;
	'apiInsights.getSubjectStats': Out_api_insights_subject_stats;
	'apiInsights.getSummaryStats': Out_api_insights_summary_stats;
	'apiInsights.getSummaryStatsByActor': Out_api_insights_summary_stats;
	'apiInsights.getSummaryStatsByUser': Out_api_insights_summary_stats;
	'apiInsights.getTimeStats': Out_api_insights_time_stats;
	'apiInsights.getTimeStatsByActor': Out_api_insights_time_stats;
	'apiInsights.getTimeStatsByUser': Out_api_insights_time_stats;
	'apiInsights.getUserStats': Out_api_insights_user_stats;
	'apps.addRepoToInstallationForAuthenticatedUser': undefined;
	'apps.checkToken': Out_authorization;
	'apps.createFromManifest': Out_integration &
		({
			client_id?: string | null;
			client_secret?: string | null;
			webhook_secret?: string | null;
			pem?: string | null;
		} & Record<string, unknown>);
	'apps.createInstallationAccessToken': Out_installation_token;
	'apps.deleteAuthorization': undefined;
	'apps.deleteInstallation': undefined;
	'apps.deleteToken': undefined;
	'apps.getAuthenticated': Out_integration;
	'apps.getBySlug': Out_integration;
	'apps.getInstallation': Out_installation;
	'apps.getOrgInstallation': Out_installation;
	'apps.getRepoInstallation': Out_installation;
	'apps.getSubscriptionPlanForAccount': Out_marketplace_purchase;
	'apps.getSubscriptionPlanForAccountStubbed': Out_marketplace_purchase;
	'apps.getUserInstallation': Out_installation;
	'apps.getWebhookConfigForApp': Out_webhook_config;
	'apps.getWebhookDelivery': Out_hook_delivery;
	'apps.listAccountsForPlan': Array<Out_marketplace_purchase | null>;
	'apps.listAccountsForPlanStubbed': Array<Out_marketplace_purchase | null>;
	'apps.listInstallationReposForAuthenticatedUser': {
		total_count?: number | null;
		repository_selection?: string | null;
		repositories?: Array<
			| (Out_repository &
					({
						custom_properties?: Record<string, unknown> | null;
					} & Record<string, unknown>))
			| null
		> | null;
	} & Record<string, unknown>;
	'apps.listInstallationRequestsForAuthenticatedApp': Array<Out_integration_installation_request | null>;
	'apps.listInstallations': Array<Out_installation | null>;
	'apps.listInstallationsForAuthenticatedUser': {
		total_count?: number | null;
		installations?: Array<Out_installation | null> | null;
	} & Record<string, unknown>;
	'apps.listPlans': Array<Out_marketplace_listing_plan | null>;
	'apps.listPlansStubbed': Array<Out_marketplace_listing_plan | null>;
	'apps.listReposAccessibleToInstallation': {
		total_count?: number | null;
		repositories?: Array<
			| (Out_repository &
					({
						custom_properties?: Record<string, unknown> | null;
					} & Record<string, unknown>))
			| null
		> | null;
		repository_selection?: string | null;
	} & Record<string, unknown>;
	'apps.listSubscriptionsForAuthenticatedUser': Array<Out_user_marketplace_purchase | null>;
	'apps.listSubscriptionsForAuthenticatedUserStubbed': Array<Out_user_marketplace_purchase | null>;
	'apps.listWebhookDeliveries': Array<Out_hook_delivery_item | null>;
	'apps.redeliverWebhookDelivery': Record<string, unknown>;
	'apps.removeRepoFromInstallationForAuthenticatedUser': undefined;
	'apps.resetToken': Out_authorization;
	'apps.revokeInstallationAccessToken': undefined;
	'apps.scopeToken': Out_authorization;
	'apps.suspendInstallation': undefined;
	'apps.unsuspendInstallation': undefined;
	'apps.updateWebhookConfigForApp': Out_webhook_config;
	'billing.createOrganizationBudget': Out_create_budget;
	'billing.deleteBudgetOrg': Out_delete_budget;
	'billing.getAllBudgetsOrg': Out_get_all_budgets;
	'billing.getBudgetOrg': Out_get_budget;
	'billing.getGithubBillingAiCreditUsageReportOrg': Out_billing_ai_credit_usage_report_org;
	'billing.getGithubBillingAiCreditUsageReportUser': Out_billing_ai_credit_usage_report_user;
	'billing.getGithubBillingPremiumRequestUsageReportOrg': Out_billing_premium_request_usage_report_org;
	'billing.getGithubBillingPremiumRequestUsageReportUser': Out_billing_premium_request_usage_report_user;
	'billing.getGithubBillingUsageReportOrg': Out_billing_usage_report;
	'billing.getGithubBillingUsageReportUser': Out_billing_usage_report_user;
	'billing.getGithubBillingUsageSummaryReportOrg': Out_billing_usage_summary_report_org;
	'billing.getGithubBillingUsageSummaryReportUser': Out_billing_usage_summary_report_user;
	'billing.updateBudgetOrg': Out_update_budget;
	'campaigns.createCampaign': Out_campaign_summary;
	'campaigns.deleteCampaign': undefined;
	'campaigns.getCampaignSummary': Out_campaign_summary;
	'campaigns.listOrgCampaigns': Array<Out_campaign_summary | null>;
	'campaigns.updateCampaign': Out_campaign_summary;
	'checks.create': Out_check_run;
	'checks.createSuite': Out_check_suite;
	'checks.get': Out_check_run;
	'checks.getSuite': Out_check_suite;
	'checks.listAnnotations': Array<Out_check_annotation | null>;
	'checks.listForRef': {
		total_count?: number | null;
		check_runs?: Array<Out_check_run | null> | null;
	} & Record<string, unknown>;
	'checks.listForSuite': {
		total_count?: number | null;
		check_runs?: Array<Out_check_run | null> | null;
	} & Record<string, unknown>;
	'checks.listSuitesForRef': {
		total_count?: number | null;
		check_suites?: Array<Out_check_suite | null> | null;
	} & Record<string, unknown>;
	'checks.rerequestRun': Out_empty_object;
	'checks.rerequestSuite': Out_empty_object;
	'checks.setSuitesPreferences': Out_check_suite_preference;
	'checks.update': Out_check_run;
	'codeQuality.getFinding': Out_code_quality_finding;
	'codeQuality.getSetup': Out_code_quality_setup;
	'codeQuality.listFindingsForRepo': Array<Out_code_quality_finding | null>;
	'codeQuality.updateSetup':
		| Out_empty_object
		| Out_code_quality_setup_update_response;
	'codeScanning.commitAutofix': Out_code_scanning_autofix_commits_response;
	'codeScanning.createAutofix': Out_code_scanning_autofix;
	'codeScanning.createVariantAnalysis': Out_code_scanning_variant_analysis;
	'codeScanning.deleteAnalysis': Out_code_scanning_analysis_deletion;
	'codeScanning.deleteCodeqlDatabase': undefined;
	'codeScanning.getAiScanEnablement': Out_code_scanning_ai_scan_enablement;
	'codeScanning.getAiScanEnablementForOrg': Out_code_scanning_ai_scan_org_settings;
	'codeScanning.getAlert': Out_code_scanning_alert;
	'codeScanning.getAnalysis': Out_code_scanning_analysis;
	'codeScanning.getAutofix': Out_code_scanning_autofix;
	'codeScanning.getCodeqlDatabase': Out_code_scanning_codeql_database;
	'codeScanning.getDefaultSetup': Out_code_scanning_default_setup;
	'codeScanning.getSarif': Out_code_scanning_sarifs_status;
	'codeScanning.getVariantAnalysis': Out_code_scanning_variant_analysis;
	'codeScanning.getVariantAnalysisRepoTask': Out_code_scanning_variant_analysis_repo_task;
	'codeScanning.listAlertInstances': Array<Out_code_scanning_alert_instance_list | null>;
	'codeScanning.listAlertsForOrg': Array<Out_code_scanning_organization_alert_items | null>;
	'codeScanning.listAlertsForRepo': Array<Out_code_scanning_alert_items | null>;
	'codeScanning.listCodeqlDatabases': Array<Out_code_scanning_codeql_database | null>;
	'codeScanning.listRecentAnalyses': Array<Out_code_scanning_analysis | null>;
	'codeScanning.updateAiScanEnablement': Out_code_scanning_ai_scan_enablement;
	'codeScanning.updateAiScanEnablementForOrg': Out_code_scanning_ai_scan_org_settings;
	'codeScanning.updateAlert': Out_code_scanning_alert;
	'codeScanning.updateDefaultSetup':
		| Out_empty_object
		| Out_code_scanning_default_setup_update_response;
	'codeScanning.uploadSarif': Out_code_scanning_sarifs_receipt;
	'codeSecurity.attachConfiguration': Record<string, unknown>;
	'codeSecurity.attachEnterpriseConfiguration': Record<string, unknown>;
	'codeSecurity.createConfiguration': Out_code_security_configuration;
	'codeSecurity.createConfigurationForEnterprise': Out_code_security_configuration;
	'codeSecurity.deleteConfiguration': undefined;
	'codeSecurity.deleteConfigurationForEnterprise': undefined;
	'codeSecurity.detachConfiguration': undefined;
	'codeSecurity.getConfiguration': Out_code_security_configuration;
	'codeSecurity.getConfigurationForRepository':
		| Out_code_security_configuration_for_repository
		| undefined;
	'codeSecurity.getConfigurationsForEnterprise': Array<Out_code_security_configuration | null>;
	'codeSecurity.getConfigurationsForOrg': Array<Out_code_security_configuration | null>;
	'codeSecurity.getDefaultConfigurations': Out_code_security_default_configurations;
	'codeSecurity.getDefaultConfigurationsForEnterprise': Out_code_security_default_configurations;
	'codeSecurity.getRepositoriesForConfiguration': Array<Out_code_security_configuration_repositories | null>;
	'codeSecurity.getRepositoriesForEnterpriseConfiguration': Array<Out_code_security_configuration_repositories | null>;
	'codeSecurity.getSingleConfigurationForEnterprise': Out_code_security_configuration;
	'codeSecurity.setConfigurationAsDefault': {
		default_for_new_repos?:
			| 'all'
			| 'none'
			| 'private_and_internal'
			| 'public'
			| (string & {})
			| null;
		configuration?: Out_code_security_configuration | null;
	} & Record<string, unknown>;
	'codeSecurity.setConfigurationAsDefaultForEnterprise': {
		default_for_new_repos?:
			| 'all'
			| 'none'
			| 'private_and_internal'
			| 'public'
			| (string & {})
			| null;
		configuration?: Out_code_security_configuration | null;
	} & Record<string, unknown>;
	'codeSecurity.updateConfiguration':
		| Out_code_security_configuration
		| undefined;
	'codeSecurity.updateEnterpriseConfiguration': Out_code_security_configuration;
	'codesOfConduct.getAllCodesOfConduct': Array<Out_code_of_conduct | null>;
	'codesOfConduct.getConductCode': Out_code_of_conduct;
	'codespaces.addRepositoryForSecretForAuthenticatedUser': undefined;
	'codespaces.addSelectedRepoToOrgSecret': undefined;
	'codespaces.checkPermissionsForDevcontainer': Out_codespaces_permissions_check_for_devcontainer;
	'codespaces.codespaceMachinesForAuthenticatedUser': {
		total_count?: number | null;
		machines?: Array<Out_codespace_machine | null> | null;
	} & Record<string, unknown>;
	'codespaces.createForAuthenticatedUser': Out_codespace;
	'codespaces.createOrUpdateOrgSecret': Out_empty_object | undefined;
	'codespaces.createOrUpdateRepoSecret': Out_empty_object | undefined;
	'codespaces.createOrUpdateSecretForAuthenticatedUser':
		| Out_empty_object
		| undefined;
	'codespaces.createWithPrForAuthenticatedUser': Out_codespace;
	'codespaces.createWithRepoForAuthenticatedUser': Out_codespace;
	'codespaces.deleteForAuthenticatedUser': Record<string, unknown>;
	'codespaces.deleteFromOrganization': Record<string, unknown>;
	'codespaces.deleteOrgSecret': undefined;
	'codespaces.deleteRepoSecret': undefined;
	'codespaces.deleteSecretForAuthenticatedUser': undefined;
	'codespaces.exportForAuthenticatedUser': Out_codespace_export_details;
	'codespaces.getCodespacesForUserInOrg': {
		total_count?: number | null;
		codespaces?: Array<Out_codespace | null> | null;
	} & Record<string, unknown>;
	'codespaces.getExportDetailsForAuthenticatedUser': Out_codespace_export_details;
	'codespaces.getForAuthenticatedUser': Out_codespace;
	'codespaces.getOrgPublicKey': Out_codespaces_public_key;
	'codespaces.getOrgSecret': Out_codespaces_org_secret;
	'codespaces.getPublicKeyForAuthenticatedUser': Out_codespaces_user_public_key;
	'codespaces.getRepoPublicKey': Out_codespaces_public_key;
	'codespaces.getRepoSecret': Out_repo_codespaces_secret;
	'codespaces.getSecretForAuthenticatedUser': Out_codespaces_secret;
	'codespaces.listDevcontainersInRepositoryForAuthenticatedUser': {
		total_count?: number | null;
		devcontainers?: Array<
			| ({
					path?: string | null;
					name?: string | null;
					display_name?: string | null;
			  } & Record<string, unknown>)
			| null
		> | null;
	} & Record<string, unknown>;
	'codespaces.listForAuthenticatedUser': {
		total_count?: number | null;
		codespaces?: Array<Out_codespace | null> | null;
	} & Record<string, unknown>;
	'codespaces.listInOrganization': {
		total_count?: number | null;
		codespaces?: Array<Out_codespace | null> | null;
	} & Record<string, unknown>;
	'codespaces.listInRepositoryForAuthenticatedUser': {
		total_count?: number | null;
		codespaces?: Array<Out_codespace | null> | null;
	} & Record<string, unknown>;
	'codespaces.listOrgSecrets': {
		total_count?: number | null;
		secrets?: Array<Out_codespaces_org_secret | null> | null;
	} & Record<string, unknown>;
	'codespaces.listRepoSecrets': {
		total_count?: number | null;
		secrets?: Array<Out_repo_codespaces_secret | null> | null;
	} & Record<string, unknown>;
	'codespaces.listRepositoriesForSecretForAuthenticatedUser': {
		total_count?: number | null;
		repositories?: Array<Out_minimal_repository | null> | null;
	} & Record<string, unknown>;
	'codespaces.listSecretsForAuthenticatedUser': {
		total_count?: number | null;
		secrets?: Array<Out_codespaces_secret | null> | null;
	} & Record<string, unknown>;
	'codespaces.listSelectedReposForOrgSecret': {
		total_count?: number | null;
		repositories?: Array<Out_minimal_repository | null> | null;
	} & Record<string, unknown>;
	'codespaces.preFlightWithRepoForAuthenticatedUser': {
		billable_owner?: Out_simple_user | null;
		defaults?:
			| ({
					location?: string | null;
					devcontainer_path?: string | null;
			  } & Record<string, unknown>)
			| null;
	} & Record<string, unknown>;
	'codespaces.publishForAuthenticatedUser': Out_codespace_with_full_repository;
	'codespaces.removeRepositoryForSecretForAuthenticatedUser': undefined;
	'codespaces.removeSelectedRepoFromOrgSecret': undefined;
	'codespaces.repoMachinesForAuthenticatedUser': {
		total_count?: number | null;
		machines?: Array<Out_codespace_machine | null> | null;
	} & Record<string, unknown>;
	'codespaces.setRepositoriesForSecretForAuthenticatedUser': undefined;
	'codespaces.setSelectedReposForOrgSecret': undefined;
	'codespaces.startForAuthenticatedUser': Out_codespace;
	'codespaces.stopForAuthenticatedUser': Out_codespace;
	'codespaces.stopInOrganization': Out_codespace;
	'codespaces.updateForAuthenticatedUser': Out_codespace;
	'copilot.addCopilotSeatsForTeams': {
		seats_created?: number | null;
	} & Record<string, unknown>;
	'copilot.addCopilotSeatsForUsers': {
		seats_created?: number | null;
	} & Record<string, unknown>;
	'copilot.addOrganizationsToEnterpriseCodingAgentPolicy': undefined;
	'copilot.cancelCopilotSeatAssignmentForTeams': {
		seats_cancelled?: number | null;
	} & Record<string, unknown>;
	'copilot.cancelCopilotSeatAssignmentForUsers': {
		seats_cancelled?: number | null;
	} & Record<string, unknown>;
	'copilot.copilotContentExclusionForOrganization': Out_copilot_organization_content_exclusion_details;
	'copilot.copilotEnterpriseOneDayUsageMetrics': Out_copilot_usage_metrics_1_day_report;
	'copilot.copilotEnterpriseReposOneDayReport':
		| Out_copilot_usage_metrics_1_day_report
		| undefined;
	'copilot.copilotEnterpriseUsageMetrics': Out_copilot_usage_metrics_28_day_report;
	'copilot.copilotEnterpriseUserTeamsOneDayReport': Out_copilot_usage_metrics_1_day_report;
	'copilot.copilotOrganizationOneDayUsageMetrics':
		| Out_copilot_usage_metrics_1_day_report
		| undefined;
	'copilot.copilotOrganizationReposOneDayReport':
		| Out_copilot_usage_metrics_1_day_report
		| undefined;
	'copilot.copilotOrganizationUsageMetrics': Out_copilot_usage_metrics_28_day_report;
	'copilot.copilotOrganizationUserTeamsOneDayReport':
		| Out_copilot_usage_metrics_1_day_report
		| undefined;
	'copilot.copilotOrganizationUsersOneDayUsageMetrics':
		| Out_copilot_usage_metrics_1_day_report
		| undefined;
	'copilot.copilotOrganizationUsersUsageMetrics': Out_copilot_usage_metrics_28_day_report;
	'copilot.copilotUsersOneDayUsageMetrics': Out_copilot_usage_metrics_1_day_report;
	'copilot.copilotUsersUsageMetrics': Out_copilot_usage_metrics_28_day_report;
	'copilot.deleteCopilotTeamCustomizations': undefined;
	'copilot.disableCopilotCodingAgentForRepositoryInOrganization': undefined;
	'copilot.enableCopilotCodingAgentForRepositoryInOrganization': undefined;
	'copilot.getCopilotCloudAgentConfiguration': {
		mcp_configuration?: Record<string, unknown> | null;
		enabled_tools?:
			| ({
					codeql?: boolean | null;
					copilot_code_review?: boolean | null;
					secret_scanning?: boolean | null;
					dependency_vulnerability_checks?: boolean | null;
			  } & Record<string, unknown>)
			| null;
		require_actions_workflow_approval?: boolean | null;
		is_firewall_enabled?: boolean | null;
		is_firewall_recommended_allowlist_enabled?: boolean | null;
		custom_allowlist?: Array<string | null> | null;
		is_automations_enabled?: boolean | null;
		require_write_access_for_automation_triggers?: boolean | null;
	} & Record<string, unknown>;
	'copilot.getCopilotCodingAgentPermissionsOrganization': {
		enabled_repositories?: 'all' | 'selected' | 'none' | (string & {}) | null;
		selected_repositories_url?: string | null;
	} & Record<string, unknown>;
	'copilot.getCopilotOrganizationDetails': Out_copilot_organization_details;
	'copilot.getCopilotSeatDetailsForUser': Out_copilot_seat_details;
	'copilot.getCopilotTeamCustomizations': {
		pluginAssignments?: Record<
			string,
			{
				state?: 'defaultEnabled' | (string & {}) | null;
			} & Record<string, unknown>
		> | null;
		extraKnownMarketplaces?: Record<string, Record<string, unknown>> | null;
	} & Record<string, unknown>;
	'copilot.getEnterpriseCodeReviewPolicy': Out_enterprise_copilot_code_review_policy;
	'copilot.getOrganizationCodeReviewPolicy': Out_organization_copilot_code_review_policy;
	'copilot.getOrganizationCodeReviewRunner': Out_organization_copilot_code_review_runner;
	'copilot.getOrganizationCodeReviewSettings': Out_organization_copilot_code_review_settings;
	'copilot.getRepositoryCodeReviewSettings': Out_repository_copilot_code_review_settings;
	'copilot.listCopilotCodingAgentSelectedRepositoriesForOrganization': {
		total_count?: number | null;
		repositories?: Array<Out_minimal_repository | null> | null;
	} & Record<string, unknown>;
	'copilot.listCopilotSeats': {
		total_seats?: number | null;
		seats?: Array<Out_copilot_seat_details | null> | null;
	} & Record<string, unknown>;
	'copilot.removeOrganizationsFromEnterpriseCodingAgentPolicy': undefined;
	'copilot.setCopilotCodingAgentPermissionsOrganization': undefined;
	'copilot.setCopilotCodingAgentSelectedRepositoriesForOrganization': undefined;
	'copilot.setCopilotContentExclusionForOrganization': {
		message?: string | null;
	} & Record<string, unknown>;
	'copilot.setCopilotTeamCustomizations': {
		pluginAssignments?: Record<
			string,
			{
				state?: 'defaultEnabled' | (string & {}) | null;
			} & Record<string, unknown>
		> | null;
		extraKnownMarketplaces?: Record<string, Record<string, unknown>> | null;
	} & Record<string, unknown>;
	'copilot.setEnterpriseCodeReviewPolicy': undefined;
	'copilot.setEnterpriseCodingAgentPolicy': undefined;
	'copilot.setOrganizationCodeReviewPolicy': undefined;
	'copilot.setOrganizationCodeReviewRunner': Out_organization_copilot_code_review_runner;
	'copilot.updateOrganizationCodeReviewSettings': Out_organization_copilot_code_review_settings;
	'copilot.updateRepositoryCodeReviewSettings': Out_repository_copilot_code_review_settings;
	'copilotSpaces.addCollaboratorForOrg': Out_copilot_space_collaborator;
	'copilotSpaces.addCollaboratorForUser': Out_copilot_space_collaborator;
	'copilotSpaces.createForOrg': Out_copilot_space;
	'copilotSpaces.createForUser': Out_copilot_space;
	'copilotSpaces.createResourceForOrg': Out_copilot_space_resource;
	'copilotSpaces.createResourceForUser': Out_copilot_space_resource;
	'copilotSpaces.deleteForOrg': undefined;
	'copilotSpaces.deleteForUser': undefined;
	'copilotSpaces.deleteResourceForOrg': undefined;
	'copilotSpaces.deleteResourceForUser': undefined;
	'copilotSpaces.getForOrg': Out_copilot_space;
	'copilotSpaces.getForUser': Out_copilot_space;
	'copilotSpaces.getResourceForOrg': Out_copilot_space_resource;
	'copilotSpaces.getResourceForUser': Out_copilot_space_resource;
	'copilotSpaces.listCollaboratorsForOrg': {
		collaborators?: Array<Out_copilot_space_collaborator | null> | null;
	} & Record<string, unknown>;
	'copilotSpaces.listCollaboratorsForUser': {
		collaborators?: Array<Out_copilot_space_collaborator | null> | null;
	} & Record<string, unknown>;
	'copilotSpaces.listForOrg': {
		spaces?: Array<Out_copilot_space | null> | null;
	} & Record<string, unknown>;
	'copilotSpaces.listForUser': {
		spaces?: Array<Out_copilot_space | null> | null;
	} & Record<string, unknown>;
	'copilotSpaces.listResourcesForOrg': {
		resources?: Array<Out_copilot_space_resource | null> | null;
	} & Record<string, unknown>;
	'copilotSpaces.listResourcesForUser': {
		resources?: Array<Out_copilot_space_resource | null> | null;
	} & Record<string, unknown>;
	'copilotSpaces.removeCollaboratorForOrg': undefined;
	'copilotSpaces.removeCollaboratorForUser': undefined;
	'copilotSpaces.updateCollaboratorForOrg':
		| Out_copilot_space_collaborator
		| undefined;
	'copilotSpaces.updateCollaboratorForUser':
		| Out_copilot_space_collaborator
		| undefined;
	'copilotSpaces.updateForOrg': Out_copilot_space;
	'copilotSpaces.updateForUser': Out_copilot_space;
	'copilotSpaces.updateResourceForOrg': Out_copilot_space_resource;
	'copilotSpaces.updateResourceForUser': Out_copilot_space_resource;
	'credentials.revoke': Record<string, unknown>;
	'dependabot.addSelectedRepoToOrgSecret': undefined;
	'dependabot.createOrUpdateOrgSecret': Out_empty_object | undefined;
	'dependabot.createOrUpdateRepoSecret': Out_empty_object | undefined;
	'dependabot.deleteOrgSecret': undefined;
	'dependabot.deleteRepoSecret': undefined;
	'dependabot.getAlert': Out_dependabot_alert;
	'dependabot.getOrgPublicKey': Out_dependabot_public_key;
	'dependabot.getOrgSecret': Out_organization_dependabot_secret;
	'dependabot.getRepoPublicKey': Out_dependabot_public_key;
	'dependabot.getRepoSecret': Out_dependabot_secret;
	'dependabot.getRepositoryRunnerSettings': Out_dependabot_runner_settings;
	'dependabot.listAlertsForEnterprise': Array<Out_dependabot_alert_with_repository | null>;
	'dependabot.listAlertsForOrg': Array<Out_dependabot_alert_with_repository | null>;
	'dependabot.listAlertsForRepo': Array<Out_dependabot_alert | null>;
	'dependabot.listOrgSecrets': {
		total_count?: number | null;
		secrets?: Array<Out_organization_dependabot_secret | null> | null;
	} & Record<string, unknown>;
	'dependabot.listRepoSecrets': {
		total_count?: number | null;
		secrets?: Array<Out_dependabot_secret | null> | null;
	} & Record<string, unknown>;
	'dependabot.listSelectedReposForOrgSecret': {
		total_count?: number | null;
		repositories?: Array<Out_minimal_repository | null> | null;
	} & Record<string, unknown>;
	'dependabot.removeSelectedRepoFromOrgSecret': undefined;
	'dependabot.repositoryAccessForEnterprise': Out_dependabot_repository_access_details;
	'dependabot.repositoryAccessForOrg': Out_dependabot_repository_access_details;
	'dependabot.setRepositoryAccessDefaultLevel': undefined;
	'dependabot.setRepositoryAccessDefaultLevelForEnterprise': undefined;
	'dependabot.setRepositoryRunnerSettings': Out_dependabot_runner_settings;
	'dependabot.setSelectedReposForOrgSecret': undefined;
	'dependabot.updateAlert': Out_dependabot_alert;
	'dependabot.updateRepositoryAccessForEnterprise': undefined;
	'dependabot.updateRepositoryAccessForOrg': undefined;
	'dependencyGraph.createRepositorySnapshot': {
		id?: number | null;
		created_at?: string | null;
		result?: string | null;
		message?: string | null;
	} & Record<string, unknown>;
	'dependencyGraph.diffRange': Out_dependency_graph_diff;
	'dependencyGraph.fetchSbomReport': FileOutput;
	'dependencyGraph.generateSbomReport': {
		sbom_url?: string | null;
	} & Record<string, unknown>;
	'emojis.get': Record<string, string>;
	'gists.checkIsStarred': {
		result?: boolean | null;
	} & Record<string, unknown>;
	'gists.create': Out_gist_simple;
	'gists.createComment': Out_gist_comment;
	'gists.delete': undefined;
	'gists.deleteComment': undefined;
	'gists.fork': Out_base_gist;
	'gists.get': Out_gist_simple;
	'gists.getComment': Out_gist_comment;
	'gists.getRevision': Out_gist_simple;
	'gists.list': Array<Out_base_gist | null>;
	'gists.listComments': Array<Out_gist_comment | null>;
	'gists.listCommits': Array<Out_gist_commit | null>;
	'gists.listForUser': Array<Out_base_gist | null>;
	'gists.listForks': Array<Out_gist_simple | null>;
	'gists.listPublic': Array<Out_base_gist | null>;
	'gists.listStarred': Array<Out_base_gist | null>;
	'gists.star': undefined;
	'gists.unstar': undefined;
	'gists.update': Out_gist_simple;
	'gists.updateComment': Out_gist_comment;
	'git.createBlob': Out_short_blob;
	'git.createCommit': Out_git_commit;
	'git.createRef': Out_git_ref;
	'git.createTag': Out_git_tag;
	'git.createTree': Out_git_tree;
	'git.deleteRef': undefined;
	'git.getBlob': Out_blob;
	'git.getCommit': Out_git_commit;
	'git.getRef': Out_git_ref;
	'git.getTag': Out_git_tag;
	'git.getTree': Out_git_tree;
	'git.listMatchingRefs': Array<Out_git_ref | null>;
	'git.updateRef': Out_git_ref;
	'gitignore.getAllTemplates': Array<string | null>;
	'gitignore.getTemplate': Out_gitignore_template;
	'hostedCompute.createNetworkConfigurationForOrg': Out_network_configuration;
	'hostedCompute.deleteNetworkConfigurationFromOrg': undefined;
	'hostedCompute.getNetworkConfigurationForOrg': Out_network_configuration;
	'hostedCompute.getNetworkSettingsForOrg': Out_network_settings;
	'hostedCompute.listNetworkConfigurationsForOrg': {
		total_count?: number | null;
		network_configurations?: Array<Out_network_configuration | null> | null;
	} & Record<string, unknown>;
	'hostedCompute.updateNetworkConfigurationForOrg': Out_network_configuration;
	'interactions.getPullRequestBypassListForRepo': Array<Out_simple_user | null>;
	'interactions.getPullRequestCreationCapForOrg': {
		enabled?: boolean | null;
		max_open_pull_requests?: number | null;
		include_drafts?: boolean | null;
	} & Record<string, unknown>;
	'interactions.getPullRequestCreationCapForRepo': {
		enabled?: boolean | null;
		max_open_pull_requests?: number | null;
		include_drafts?: boolean | null;
	} & Record<string, unknown>;
	'interactions.getRestrictionsForAuthenticatedUser':
		| Out_interaction_limit_response
		| Record<string, unknown>
		| undefined;
	'interactions.getRestrictionsForOrg':
		| Out_interaction_limit_response
		| Record<string, unknown>;
	'interactions.getRestrictionsForRepo':
		| Out_interaction_limit_response
		| Record<string, unknown>;
	'interactions.removePullRequestBypassListForRepo': undefined;
	'interactions.removeRestrictionsForAuthenticatedUser': undefined;
	'interactions.removeRestrictionsForOrg': undefined;
	'interactions.removeRestrictionsForRepo': undefined;
	'interactions.setPullRequestBypassListForRepo': undefined;
	'interactions.setRestrictionsForAuthenticatedUser': Out_interaction_limit_response;
	'interactions.setRestrictionsForOrg': Out_interaction_limit_response;
	'interactions.setRestrictionsForRepo': Out_interaction_limit_response;
	'interactions.updatePullRequestCreationCapForOrg': {
		enabled?: boolean | null;
		max_open_pull_requests?: number | null;
		include_drafts?: boolean | null;
	} & Record<string, unknown>;
	'interactions.updatePullRequestCreationCapForRepo': {
		enabled?: boolean | null;
		max_open_pull_requests?: number | null;
		include_drafts?: boolean | null;
	} & Record<string, unknown>;
	'issues.addAssignees': Out_issue;
	'issues.addBlockedByDependency': Out_issue;
	'issues.addIssueFieldValues': Array<Out_issue_field_value | null>;
	'issues.addLabels': Array<Out_label | null>;
	'issues.addRelatesTo': Out_issue;
	'issues.addSubIssue': Out_issue;
	'issues.approveSuggestion': Out_issue_suggestion;
	'issues.checkUserCanBeAssigned': {
		result?: boolean | null;
	} & Record<string, unknown>;
	'issues.checkUserCanBeAssignedToIssue': {
		result?: boolean | null;
	} & Record<string, unknown>;
	'issues.createIssueArtifact': Out_issue_artifact;
	'issues.createLabel': Out_label;
	'issues.createMilestone': Out_milestone;
	'issues.deleteIssueArtifact': undefined;
	'issues.deleteIssueFieldValue': undefined;
	'issues.deleteLabel': undefined;
	'issues.deleteMilestone': undefined;
	'issues.dismissSuggestion': Out_issue_suggestion;
	'issues.getEvent': Out_issue_event;
	'issues.getIssueArtifact':
		| Out_issue_artifact
		| ({
				artifact?: Out_issue_artifact | null;
				has_next_page?: boolean | null;
				total_count?: number | null;
				versions?: Array<
					| ({
							version?: number | null;
							name?: string | null;
							body?: string | null;
							body_html?: string | null;
							created_at?: string | null;
							actor?:
								| ({
										login?: string | null;
										id?: number | null;
								  } & Record<string, unknown>)
								| null;
					  } & Record<string, unknown>)
					| null
				> | null;
		  } & Record<string, unknown>);
	'issues.getLabel': Out_label;
	'issues.getMilestone': Out_milestone;
	'issues.getParent': Out_issue;
	'issues.listAcrossRepositories': Array<Out_issue | null>;
	'issues.listAssignees': Array<Out_simple_user | null>;
	'issues.listDependenciesBlockedBy': Array<Out_issue | null>;
	'issues.listDependenciesBlocking': Array<Out_issue | null>;
	'issues.listEvents': Array<Out_issue_event_for_issue | null>;
	'issues.listEventsForRepo': Array<Out_issue_event | null>;
	'issues.listEventsForTimeline': Array<Out_timeline_issue_events | null>;
	'issues.listForOrg': Array<Out_issue | null>;
	'issues.listIssueArtifacts': Array<Out_issue_artifact | null>;
	'issues.listIssueFieldValuesForIssue': Array<Out_issue_field_value | null>;
	'issues.listLabelsForMilestone': Array<Out_label | null>;
	'issues.listLabelsForRepo': Array<Out_label | null>;
	'issues.listLabelsOnIssue': Array<Out_label | null>;
	'issues.listMilestones': Array<Out_milestone | null>;
	'issues.listRelatesTo': Array<Out_issue | null>;
	'issues.listSubIssues': Array<Out_issue | null>;
	'issues.listSuggestions': Array<Out_issue_suggestion | null>;
	'issues.lock': undefined;
	'issues.pinComment': Out_issue_comment;
	'issues.removeAllLabels': undefined;
	'issues.removeAssignees': Out_issue;
	'issues.removeDependencyBlockedBy': Out_issue;
	'issues.removeLabel': Array<Out_label | null>;
	'issues.removeRelatesTo': Out_issue;
	'issues.removeSubIssue': Out_issue;
	'issues.reprioritizeSubIssue': Out_issue;
	'issues.setIssueFieldValues': Array<Out_issue_field_value | null>;
	'issues.setLabels': Array<Out_label | null>;
	'issues.unlock': undefined;
	'issues.unpinComment': undefined;
	'issues.updateIssueArtifact': Out_issue_artifact;
	'issues.updateLabel': Out_label;
	'issues.updateMilestone': Out_milestone;
	'licenses.get': Out_license;
	'licenses.getAllCommonlyUsed': Array<Out_license_simple | null>;
	'licenses.getForRepo': Out_license_content;
	'markdown.render': {
		text?: string | null;
	} & Record<string, unknown>;
	'markdown.renderRaw': {
		text?: string | null;
	} & Record<string, unknown>;
	'meta.get': Out_api_overview;
	'meta.getAllVersions': Array<string | null>;
	'meta.getOctocat': {
		text?: string | null;
	} & Record<string, unknown>;
	'meta.getZen': {
		text?: string | null;
	} & Record<string, unknown>;
	'meta.root': Out_root;
	'migrations.deleteArchiveForAuthenticatedUser': undefined;
	'migrations.deleteArchiveForOrg': undefined;
	'migrations.downloadArchiveForOrg': FileOutput;
	'migrations.getArchiveForAuthenticatedUser': FileOutput;
	'migrations.getStatusForAuthenticatedUser': Out_migration;
	'migrations.getStatusForOrg': Out_migration;
	'migrations.listForAuthenticatedUser': Array<Out_migration | null>;
	'migrations.listForOrg': Array<Out_migration | null>;
	'migrations.listReposForAuthenticatedUser': Array<Out_minimal_repository | null>;
	'migrations.listReposForOrg': Array<Out_minimal_repository | null>;
	'migrations.startForAuthenticatedUser': Out_migration;
	'migrations.startForOrg': Out_migration;
	'migrations.unlockRepoForAuthenticatedUser': undefined;
	'migrations.unlockRepoForOrg': undefined;
	'oidc.createOidcCustomPropertyInclusionForEnterprise': Out_oidc_custom_property_inclusion;
	'oidc.createOidcCustomPropertyInclusionForOrg': Out_oidc_custom_property_inclusion;
	'oidc.deleteOidcCustomPropertyInclusionForEnterprise': undefined;
	'oidc.deleteOidcCustomPropertyInclusionForOrg': undefined;
	'oidc.getOidcCustomSubTemplateForOrg': Out_oidc_custom_sub;
	'oidc.listOidcCustomPropertyInclusionsForEnterprise': Array<Out_oidc_custom_property_inclusion | null>;
	'oidc.listOidcCustomPropertyInclusionsForOrg': Array<Out_oidc_custom_property_inclusion | null>;
	'oidc.updateOidcCustomSubTemplateForOrg': Out_empty_object;
	'orgs.assignTeamToOrgRole': undefined;
	'orgs.assignUserToOrgRole': undefined;
	'orgs.blockUser': undefined;
	'orgs.cancelInvitation': undefined;
	'orgs.checkBlockedUser': {
		result?: boolean | null;
	} & Record<string, unknown>;
	'orgs.checkMembershipForUser': {
		result?: boolean | null;
	} & Record<string, unknown>;
	'orgs.checkPublicMembershipForUser': {
		result?: boolean | null;
	} & Record<string, unknown>;
	'orgs.convertMemberToOutsideCollaborator':
		| Record<string, unknown>
		| undefined;
	'orgs.createArtifactDeploymentRecord': {
		total_count?: number | null;
		deployment_records?: Array<Out_artifact_deployment_record | null> | null;
	} & Record<string, unknown>;
	'orgs.createArtifactStorageRecord': {
		total_count?: number | null;
		storage_records?: Array<
			| ({
					id?: number | null;
					name?: string | null;
					digest?: string | null;
					artifact_url?: string | null;
					registry_url?: string | null;
					repository?: string | null;
					status?: string | null;
					created_at?: string | null;
					updated_at?: string | null;
			  } & Record<string, unknown>)
			| null
		> | null;
	} & Record<string, unknown>;
	'orgs.createClusterDeploymentRecordsJob': {
		job_id?: number | null;
		errors?: Array<Record<string, unknown> | null> | null;
	} & Record<string, unknown>;
	'orgs.createInvitation': Out_organization_invitation;
	'orgs.createIssueField': Out_issue_field;
	'orgs.createIssueType': Out_issue_type;
	'orgs.createWebhook': Out_org_hook;
	'orgs.customPropertiesForReposCreateOrUpdateOrganizationDefinition': Out_custom_property;
	'orgs.customPropertiesForReposCreateOrUpdateOrganizationDefinitions': Array<Out_custom_property | null>;
	'orgs.customPropertiesForReposCreateOrUpdateOrganizationValues': undefined;
	'orgs.customPropertiesForReposDeleteOrganizationDefinition': undefined;
	'orgs.customPropertiesForReposGetOrganizationDefinition': Out_custom_property;
	'orgs.customPropertiesForReposGetOrganizationDefinitions': Array<Out_custom_property | null>;
	'orgs.customPropertiesForReposGetOrganizationValues': Array<Out_org_repo_custom_property_values | null>;
	'orgs.delete': Record<string, unknown>;
	'orgs.deleteAttestationsBulk': undefined;
	'orgs.deleteAttestationsById': undefined;
	'orgs.deleteAttestationsBySubjectDigest': undefined;
	'orgs.deleteIssueField': undefined;
	'orgs.deleteIssueType': undefined;
	'orgs.deleteWebhook': undefined;
	'orgs.disableSelectedRepositoryImmutableReleasesOrganization': undefined;
	'orgs.enableSelectedRepositoryImmutableReleasesOrganization': undefined;
	'orgs.externalPropertiesForReposCreateOrUpdateOrganizationValues': undefined;
	'orgs.externalPropertiesForReposCreateOrUpdateValuesForOrganizationProperty': undefined;
	'orgs.externalPropertiesForReposDeleteOrganizationValues': undefined;
	'orgs.externalPropertiesForReposGetOrganizationAppInstallations': Array<Out_organization_external_property_installation | null>;
	'orgs.externalPropertiesForReposGetOrganizationDefinitions': Array<Out_external_property | null>;
	'orgs.externalPropertiesForReposRegisterOrganizationAppInstallation': Out_organization_external_property_installation;
	'orgs.get': Out_organization_full;
	'orgs.getClusterDeploymentRecordsJob': {
		job_id?: number | null;
		status?:
			| 'pending'
			| 'processing'
			| 'completed'
			| 'failed'
			| (string & {})
			| null;
		started_at?: string | null;
		total_count?: number | null;
		errors?: Array<Record<string, unknown> | null> | null;
	} & Record<string, unknown>;
	'orgs.getImmutableReleasesSettings': Out_immutable_releases_organization_settings;
	'orgs.getImmutableReleasesSettingsRepositories': {
		total_count?: number | null;
		repositories?: Array<Out_minimal_repository | null> | null;
	} & Record<string, unknown>;
	'orgs.getMembershipForAuthenticatedUser': Out_org_membership;
	'orgs.getMembershipForUser': Out_org_membership;
	'orgs.getOrgRole': Out_organization_role;
	'orgs.getOrgRulesetHistory': Array<Out_ruleset_version | null>;
	'orgs.getOrgRulesetVersion': Out_ruleset_version_with_state;
	'orgs.getWebhook': Out_org_hook;
	'orgs.getWebhookConfigForOrg': Out_webhook_config;
	'orgs.getWebhookDelivery': Out_hook_delivery;
	'orgs.list': Array<Out_organization_simple | null>;
	'orgs.listAppInstallations': {
		total_count?: number | null;
		installations?: Array<Out_installation | null> | null;
	} & Record<string, unknown>;
	'orgs.listArtifactDeploymentRecords': {
		total_count?: number | null;
		deployment_records?: Array<Out_artifact_deployment_record | null> | null;
	} & Record<string, unknown>;
	'orgs.listArtifactStorageRecords': {
		total_count?: number | null;
		storage_records?: Array<
			| ({
					id?: number | null;
					name?: string | null;
					digest?: string | null;
					artifact_url?: string | null;
					registry_url?: string | null;
					repository?: string | null;
					status?: string | null;
					created_at?: string | null;
					updated_at?: string | null;
			  } & Record<string, unknown>)
			| null
		> | null;
	} & Record<string, unknown>;
	'orgs.listAttestationRepositories': Array<
		| ({
				id?: number | null;
				name?: string | null;
		  } & Record<string, unknown>)
		| null
	>;
	'orgs.listAttestations': {
		attestations?: Array<
			| ({
					bundle?:
						| ({
								mediaType?: string | null;
								verificationMaterial?: Record<string, unknown> | null;
								dsseEnvelope?: Record<string, unknown> | null;
						  } & Record<string, unknown>)
						| null;
					repository_id?: number | null;
					bundle_url?: string | null;
					initiator?: string | null;
			  } & Record<string, unknown>)
			| null
		> | null;
	} & Record<string, unknown>;
	'orgs.listAttestationsBulk': {
		attestations_subject_digests?: Record<
			string,
			Array<
				| ({
						bundle?:
							| ({
									mediaType?: string | null;
									verificationMaterial?: Record<string, unknown> | null;
									dsseEnvelope?: Record<string, unknown> | null;
							  } & Record<string, unknown>)
							| null;
						repository_id?: number | null;
						bundle_url?: string | null;
				  } & Record<string, unknown>)
				| null
			> | null
		> | null;
		page_info?:
			| ({
					has_next?: boolean | null;
					has_previous?: boolean | null;
					next?: string | null;
					previous?: string | null;
			  } & Record<string, unknown>)
			| null;
	} & Record<string, unknown>;
	'orgs.listBlockedUsers': Array<Out_simple_user | null>;
	'orgs.listFailedInvitations': Array<Out_organization_invitation | null>;
	'orgs.listForAuthenticatedUser': Array<Out_organization_simple | null>;
	'orgs.listForUser': Array<Out_organization_simple | null>;
	'orgs.listInvitationTeams': Array<Out_team | null>;
	'orgs.listIssueFields': Array<Out_issue_field | null>;
	'orgs.listIssueTypes': Array<Out_issue_type | null>;
	'orgs.listMembers': Array<Out_simple_user | null>;
	'orgs.listMembershipsForAuthenticatedUser': Array<Out_org_membership | null>;
	'orgs.listOrgRoleTeams': Array<Out_team_role_assignment | null>;
	'orgs.listOrgRoleUsers': Array<Out_user_role_assignment | null>;
	'orgs.listOrgRoles': {
		total_count?: number | null;
		roles?: Array<Out_organization_role | null> | null;
	} & Record<string, unknown>;
	'orgs.listOutsideCollaborators': Array<Out_simple_user | null>;
	'orgs.listPatGrantRepositories': Array<Out_minimal_repository | null>;
	'orgs.listPatGrantRequestRepositories': Array<Out_minimal_repository | null>;
	'orgs.listPatGrantRequests': Array<Out_organization_programmatic_access_grant_request | null>;
	'orgs.listPatGrants': Array<Out_organization_programmatic_access_grant | null>;
	'orgs.listPendingInvitations': Array<Out_organization_invitation | null>;
	'orgs.listPublicMembers': Array<Out_simple_user | null>;
	'orgs.listWebhookDeliveries': Array<Out_hook_delivery_item | null>;
	'orgs.listWebhooks': Array<Out_org_hook | null>;
	'orgs.pingWebhook': undefined;
	'orgs.redeliverWebhookDelivery': Record<string, unknown>;
	'orgs.removeMember': undefined;
	'orgs.removeMembershipForUser': undefined;
	'orgs.removeOutsideCollaborator': undefined;
	'orgs.removePublicMembershipForAuthenticatedUser': undefined;
	'orgs.reviewPatGrantRequest': undefined;
	'orgs.reviewPatGrantRequestsInBulk': Record<string, unknown>;
	'orgs.revokeAllOrgRolesTeam': undefined;
	'orgs.revokeAllOrgRolesUser': undefined;
	'orgs.revokeOrgRoleTeam': undefined;
	'orgs.revokeOrgRoleUser': undefined;
	'orgs.setClusterDeploymentRecords':
		| ({
				total_count?: number | null;
				deployment_records?: Array<Out_artifact_deployment_record | null> | null;
		  } & Record<string, unknown>)
		| ({
				total_count?: number | null;
				deployment_records?: Array<Out_artifact_deployment_record | null> | null;
				errors?: Array<
					| ({
							cause?: 'unauthorized' | 'not_found' | (string & {}) | null;
							deployment?:
								| ({
										name?: string | null;
										digest?: string | null;
										deployment_name?: string | null;
										version?: string | null;
										status?: string | null;
										github_repository?: string | null;
										tags?: Record<string, string> | null;
										runtime_risks?: Array<string | null> | null;
								  } & Record<string, unknown>)
								| null;
					  } & Record<string, unknown>)
					| null
				> | null;
		  } & Record<string, unknown>);
	'orgs.setImmutableReleasesSettings': undefined;
	'orgs.setImmutableReleasesSettingsRepositories': undefined;
	'orgs.setMembershipForUser': Out_org_membership;
	'orgs.setPublicMembershipForAuthenticatedUser': undefined;
	'orgs.unblockUser': undefined;
	'orgs.update': Out_organization_full;
	'orgs.updateIssueField': Out_issue_field;
	'orgs.updateIssueType': Out_issue_type;
	'orgs.updateMembershipForAuthenticatedUser': Out_org_membership;
	'orgs.updatePatAccess': undefined;
	'orgs.updatePatAccesses': Record<string, unknown>;
	'orgs.updateWebhook': Out_org_hook;
	'orgs.updateWebhookConfigForOrg': Out_webhook_config;
	'packages.deletePackageForAuthenticatedUser': undefined;
	'packages.deletePackageForOrg': undefined;
	'packages.deletePackageForUser': undefined;
	'packages.deletePackageVersionForAuthenticatedUser': undefined;
	'packages.deletePackageVersionForOrg': undefined;
	'packages.deletePackageVersionForUser': undefined;
	'packages.getAllPackageVersionsForPackageOwnedByAuthenticatedUser': Array<Out_package_version | null>;
	'packages.getAllPackageVersionsForPackageOwnedByOrg': Array<Out_package_version | null>;
	'packages.getAllPackageVersionsForPackageOwnedByUser': Array<Out_package_version | null>;
	'packages.getPackageForAuthenticatedUser': Out_package;
	'packages.getPackageForOrganization': Out_package;
	'packages.getPackageForUser': Out_package;
	'packages.getPackageVersionForAuthenticatedUser': Out_package_version;
	'packages.getPackageVersionForOrganization': Out_package_version;
	'packages.getPackageVersionForUser': Out_package_version;
	'packages.listDockerMigrationConflictingPackagesForAuthenticatedUser': Array<Out_package | null>;
	'packages.listDockerMigrationConflictingPackagesForOrganization': Array<Out_package | null>;
	'packages.listDockerMigrationConflictingPackagesForUser': Array<Out_package | null>;
	'packages.listPackagesForAuthenticatedUser': Array<Out_package | null>;
	'packages.listPackagesForOrganization': Array<Out_package | null>;
	'packages.listPackagesForUser': Array<Out_package | null>;
	'packages.restorePackageForAuthenticatedUser': undefined;
	'packages.restorePackageForOrg': undefined;
	'packages.restorePackageForUser': undefined;
	'packages.restorePackageVersionForAuthenticatedUser': undefined;
	'packages.restorePackageVersionForOrg': undefined;
	'packages.restorePackageVersionForUser': undefined;
	'privateRegistries.createOrgPrivateRegistry': Out_org_private_registry_configuration_with_selected_repositories;
	'privateRegistries.deleteOrgPrivateRegistry': undefined;
	'privateRegistries.getOrgPrivateRegistry': Out_org_private_registry_configuration;
	'privateRegistries.getOrgPublicKey': {
		key_id?: string | null;
		key?: string | null;
	} & Record<string, unknown>;
	'privateRegistries.listOrgPrivateRegistries': {
		total_count?: number | null;
		configurations?: Array<Out_org_private_registry_configuration | null> | null;
	} & Record<string, unknown>;
	'privateRegistries.updateOrgPrivateRegistry': undefined;
	'projects.addFieldForOrg': Out_projects_v2_field;
	'projects.addFieldForUser': Out_projects_v2_field;
	'projects.addItemForOrg': Out_projects_v2_item_simple;
	'projects.addItemForUser': Out_projects_v2_item_simple;
	'projects.createDraftItemForAuthenticatedUser': Out_projects_v2_item_simple;
	'projects.createDraftItemForOrg': Out_projects_v2_item_simple;
	'projects.createViewForOrg': Out_projects_v2_view;
	'projects.createViewForUser': Out_projects_v2_view;
	'projects.deleteItemForOrg': undefined;
	'projects.deleteItemForUser': undefined;
	'projects.getFieldForOrg': Out_projects_v2_field;
	'projects.getFieldForUser': Out_projects_v2_field;
	'projects.getForOrg': Out_projects_v2;
	'projects.getForUser': Out_projects_v2;
	'projects.getOrgItem': Out_projects_v2_item_with_content;
	'projects.getUserItem': Out_projects_v2_item_with_content;
	'projects.listFieldsForOrg': Array<Out_projects_v2_field | null>;
	'projects.listFieldsForUser': Array<Out_projects_v2_field | null>;
	'projects.listForOrg': Array<Out_projects_v2 | null>;
	'projects.listForUser': Array<Out_projects_v2 | null>;
	'projects.listItemsForOrg': Array<Out_projects_v2_item_with_content | null>;
	'projects.listItemsForUser': Array<Out_projects_v2_item_with_content | null>;
	'projects.listViewItemsForOrg': Array<Out_projects_v2_item_with_content | null>;
	'projects.listViewItemsForUser': Array<Out_projects_v2_item_with_content | null>;
	'projects.updateItemForOrg': Out_projects_v2_item_with_content;
	'projects.updateItemForUser': Out_projects_v2_item_with_content;
	'pullRequestStacks.add': {
		id?: number | null;
		number?: number | null;
		node_id?: string | null;
		url?: string | null;
		base?:
			| ({
					ref?: string | null;
			  } & Record<string, unknown>)
			| null;
		open?: boolean | null;
		created_at?: string | null;
		pull_requests?: Array<Out_pull_request_stack_pull_request | null> | null;
	} & Record<string, unknown>;
	'pullRequestStacks.create': {
		id?: number | null;
		number?: number | null;
		node_id?: string | null;
		url?: string | null;
		base?:
			| ({
					ref?: string | null;
			  } & Record<string, unknown>)
			| null;
		open?: boolean | null;
		created_at?: string | null;
		pull_requests?: Array<Out_pull_request_stack_pull_request | null> | null;
	} & Record<string, unknown>;
	'pullRequestStacks.get': {
		id?: number | null;
		number?: number | null;
		node_id?: string | null;
		url?: string | null;
		base?:
			| ({
					ref?: string | null;
			  } & Record<string, unknown>)
			| null;
		open?: boolean | null;
		created_at?: string | null;
		pull_requests?: Array<Out_pull_request_stack_pull_request | null> | null;
	} & Record<string, unknown>;
	'pullRequestStacks.list': Array<Out_pull_request_stack_minimal | null>;
	'pullRequestStacks.unstack':
		| ({
				id?: number | null;
				number?: number | null;
				node_id?: string | null;
				url?: string | null;
				base?:
					| ({
							ref?: string | null;
					  } & Record<string, unknown>)
					| null;
				open?: boolean | null;
				created_at?: string | null;
				pull_requests?: Array<Out_pull_request_stack_pull_request | null> | null;
		  } & Record<string, unknown>)
		| undefined;
	'pullRequests.checkIfMerged': {
		result?: boolean | null;
	} & Record<string, unknown>;
	'pullRequests.create': Out_pull_request;
	'pullRequests.createReplyForReviewComment': Out_pull_request_review_comment;
	'pullRequests.createReviewComment': Out_pull_request_review_comment;
	'pullRequests.deletePendingReview': Out_pull_request_review;
	'pullRequests.deleteReviewComment': undefined;
	'pullRequests.dismissReview': Out_pull_request_review;
	'pullRequests.getMergeAsyncResult': Out_pull_request_merge_async_result;
	'pullRequests.getReview': Out_pull_request_review;
	'pullRequests.getReviewComment': Out_pull_request_review_comment;
	'pullRequests.listCommentsForReview': Array<Out_review_comment | null>;
	'pullRequests.listCommits': Array<Out_commit | null>;
	'pullRequests.listFiles': Array<Out_diff_entry | null>;
	'pullRequests.listRequestedReviewers': Out_pull_request_review_request;
	'pullRequests.listReviewComments': Array<Out_pull_request_review_comment | null>;
	'pullRequests.listReviewCommentsForRepo': Array<Out_pull_request_review_comment | null>;
	'pullRequests.merge': Out_pull_request_merge_result;
	'pullRequests.mergeAsync': Out_pull_request_merge_async_result;
	'pullRequests.removeRequestedReviewers': Out_pull_request_simple;
	'pullRequests.requestCopilotCodeReview': Out_copilot_code_review_request;
	'pullRequests.requestReviewers': Out_pull_request_simple;
	'pullRequests.rerequestReviewers': Out_pull_request_simple;
	'pullRequests.submitReview': Out_pull_request_review;
	'pullRequests.update': Out_pull_request;
	'pullRequests.updateBranch': {
		message?: string | null;
		url?: string | null;
	} & Record<string, unknown>;
	'pullRequests.updateReview': Out_pull_request_review;
	'pullRequests.updateReviewComment': Out_pull_request_review_comment;
	'rateLimit.get': Out_rate_limit_overview;
	'reactions.createForCommitComment': Out_reaction;
	'reactions.createForIssue': Out_reaction;
	'reactions.createForIssueComment': Out_reaction;
	'reactions.createForPullRequestReviewComment': Out_reaction;
	'reactions.createForRelease': Out_reaction;
	'reactions.deleteForCommitComment': undefined;
	'reactions.deleteForIssue': undefined;
	'reactions.deleteForIssueComment': undefined;
	'reactions.deleteForPullRequestComment': undefined;
	'reactions.deleteForRelease': undefined;
	'reactions.listForCommitComment': Array<Out_reaction | null>;
	'reactions.listForIssue': Array<Out_reaction | null>;
	'reactions.listForIssueComment': Array<Out_reaction | null>;
	'reactions.listForPullRequestReviewComment': Array<Out_reaction | null>;
	'reactions.listForRelease': Array<Out_reaction | null>;
	'repositories.acceptInvitationForAuthenticatedUser': undefined;
	'repositories.addAppAccessRestrictions': Array<Out_integration | null>;
	'repositories.addCollaborator': Out_repository_invitation | undefined;
	'repositories.addStatusCheckContexts': Array<string | null>;
	'repositories.addTeamAccessRestrictions': Array<Out_team | null>;
	'repositories.addUserAccessRestrictions': Array<Out_simple_user | null>;
	'repositories.cancelPagesDeployment': undefined;
	'repositories.checkAutomatedSecurityFixes': Out_check_automated_security_fixes;
	'repositories.checkCollaborator': {
		result?: boolean | null;
	} & Record<string, unknown>;
	'repositories.checkImmutableReleases': Out_check_immutable_releases;
	'repositories.checkPrivateVulnerabilityReporting': {
		enabled?: boolean | null;
	} & Record<string, unknown>;
	'repositories.checkVulnerabilityAlerts': {
		result?: boolean | null;
	} & Record<string, unknown>;
	'repositories.codeownersErrors': Out_codeowners_errors;
	'repositories.compareCommits': Out_commit_comparison;
	'repositories.createAttestation': {
		id?: number | null;
	} & Record<string, unknown>;
	'repositories.createAutolink': Out_autolink;
	'repositories.createCommitComment': Out_commit_comment;
	'repositories.createCommitSignatureProtection': Out_protected_branch_admin_enforced;
	'repositories.createCommitStatus': Out_status;
	'repositories.createDeployKey': Out_deploy_key;
	'repositories.createDeployment':
		| Out_deployment
		| ({
				message?: string | null;
		  } & Record<string, unknown>);
	'repositories.createDeploymentBranchPolicy': Out_deployment_branch_policy;
	'repositories.createDeploymentProtectionRule': Out_deployment_protection_rule;
	'repositories.createDeploymentStatus': Out_deployment_status;
	'repositories.createDispatchEvent': undefined;
	'repositories.createForAuthenticatedUser': Out_full_repository;
	'repositories.createInOrg': Out_full_repository;
	'repositories.createOrUpdateEnvironment': Out_environment;
	'repositories.createOrUpdateFileContents': Out_file_commit;
	'repositories.createOrgRuleset': Out_repository_ruleset;
	'repositories.createPagesDeployment': Out_page_deployment;
	'repositories.createPagesSite': Out_page;
	'repositories.createRepoRuleset': Out_repository_ruleset;
	'repositories.createUsingTemplate': Out_full_repository;
	'repositories.createWebhook': Out_hook;
	'repositories.customPropertiesForReposCreateOrUpdateRepositoryValues': undefined;
	'repositories.customPropertiesForReposGetRepositoryValues': Array<Out_custom_property_value | null>;
	'repositories.declineInvitationForAuthenticatedUser': undefined;
	'repositories.delete': undefined;
	'repositories.deleteAccessRestrictions': undefined;
	'repositories.deleteAdminBranchProtection': undefined;
	'repositories.deleteAnEnvironment': undefined;
	'repositories.deleteAutolink': undefined;
	'repositories.deleteBranchProtection': undefined;
	'repositories.deleteCommitComment': undefined;
	'repositories.deleteCommitSignatureProtection': undefined;
	'repositories.deleteDeployKey': undefined;
	'repositories.deleteDeployment': undefined;
	'repositories.deleteDeploymentBranchPolicy': undefined;
	'repositories.deleteFile': Out_file_commit;
	'repositories.deleteInvitation': undefined;
	'repositories.deleteOrgRuleset': undefined;
	'repositories.deletePagesSite': undefined;
	'repositories.deletePullRequestReviewProtection': undefined;
	'repositories.deleteRelease': undefined;
	'repositories.deleteReleaseAsset': undefined;
	'repositories.deleteRepoRuleset': undefined;
	'repositories.deleteWebhook': undefined;
	'repositories.disableAutomatedSecurityFixes': undefined;
	'repositories.disableDeploymentProtectionRule': undefined;
	'repositories.disableImmutableReleases': undefined;
	'repositories.disablePrivateVulnerabilityReporting': undefined;
	'repositories.disableVulnerabilityAlerts': undefined;
	'repositories.downloadTarballArchive': FileOutput;
	'repositories.downloadZipballArchive': FileOutput;
	'repositories.enableAutomatedSecurityFixes': undefined;
	'repositories.enableImmutableReleases': undefined;
	'repositories.enablePrivateVulnerabilityReporting': undefined;
	'repositories.enableVulnerabilityAlerts': undefined;
	'repositories.generateReleaseNotes': Out_release_notes_content;
	'repositories.getAccessRestrictions': Out_branch_restriction_policy;
	'repositories.getAdminBranchProtection': Out_protected_branch_admin_enforced;
	'repositories.getAllDeploymentProtectionRules': {
		total_count?: number | null;
		custom_deployment_protection_rules?: Array<Out_deployment_protection_rule | null> | null;
	} & Record<string, unknown>;
	'repositories.getAllEnvironments': {
		total_count?: number | null;
		environments?: Array<Out_environment | null> | null;
	} & Record<string, unknown>;
	'repositories.getAllStatusCheckContexts': Array<string | null>;
	'repositories.getAllTopics': Out_topic;
	'repositories.getAppsWithAccessToProtectedBranch': Array<Out_integration | null>;
	'repositories.getAutolink': Out_autolink;
	'repositories.getBranch': Out_branch_with_protection;
	'repositories.getBranchProtection': Out_branch_protection;
	'repositories.getBranchRules': Array<Out_repository_rule_detailed | null>;
	'repositories.getClones': Out_clone_traffic;
	'repositories.getCodeFrequencyStats':
		| Array<Out_code_frequency_stat | null>
		| Record<string, unknown>
		| undefined;
	'repositories.getCollaboratorPermissionLevel': Out_repository_collaborator_permission;
	'repositories.getCombinedStatusForRef': Out_combined_commit_status;
	'repositories.getCommit': Out_commit;
	'repositories.getCommitActivityStats':
		| Array<Out_commit_activity | null>
		| Record<string, unknown>
		| undefined;
	'repositories.getCommitComment': Out_commit_comment;
	'repositories.getCommitSignatureProtection': Out_protected_branch_admin_enforced;
	'repositories.getCommunityProfileMetrics': Out_community_profile;
	'repositories.getContributorsStats':
		| Array<Out_contributor_activity | null>
		| Record<string, unknown>
		| undefined;
	'repositories.getCustomDeploymentProtectionRule': Out_deployment_protection_rule;
	'repositories.getDeployKey': Out_deploy_key;
	'repositories.getDeployment': Out_deployment;
	'repositories.getDeploymentBranchPolicy': Out_deployment_branch_policy;
	'repositories.getDeploymentStatus': Out_deployment_status;
	'repositories.getEnvironment': Out_environment;
	'repositories.getHashAlgorithm': Out_repository_hash_algorithm;
	'repositories.getLatestPagesBuild': Out_page_build;
	'repositories.getLatestRelease': Out_release;
	'repositories.getOrgRuleSuite': Out_rule_suite;
	'repositories.getOrgRuleSuites': Out_rule_suites;
	'repositories.getOrgRuleset': Out_repository_ruleset;
	'repositories.getOrgRulesets': Array<Out_repository_ruleset | null>;
	'repositories.getPages': Out_page;
	'repositories.getPagesBuild': Out_page_build;
	'repositories.getPagesDeployment': Out_pages_deployment_status;
	'repositories.getPagesHealthCheck': Out_pages_health_check | Out_empty_object;
	'repositories.getParticipationStats': Out_participation_stats;
	'repositories.getPullRequestReviewProtection': Out_protected_branch_pull_request_review;
	'repositories.getPunchCardStats':
		| Array<Out_code_frequency_stat | null>
		| undefined;
	'repositories.getReadme': Out_content_file;
	'repositories.getReadmeInDirectory': Out_content_file;
	'repositories.getReleaseAsset': Out_release_asset;
	'repositories.getReleaseByTag': Out_release;
	'repositories.getRepoRuleSuite': Out_rule_suite;
	'repositories.getRepoRuleSuites': Out_rule_suites;
	'repositories.getRepoRuleset': Out_repository_ruleset;
	'repositories.getRepoRulesetHistory': Array<Out_ruleset_version | null>;
	'repositories.getRepoRulesetVersion': Out_ruleset_version_with_state;
	'repositories.getRepoRulesets': Array<Out_repository_ruleset | null>;
	'repositories.getStatusChecksProtection': Out_status_check_policy;
	'repositories.getTeamsWithAccessToProtectedBranch': Array<Out_team | null>;
	'repositories.getTopPaths': Array<Out_content_traffic | null>;
	'repositories.getTopReferrers': Array<Out_referrer_traffic | null>;
	'repositories.getUsersWithAccessToProtectedBranch': Array<Out_simple_user | null>;
	'repositories.getViews': Out_view_traffic;
	'repositories.getWebhook': Out_hook;
	'repositories.getWebhookConfigForRepo': Out_webhook_config;
	'repositories.getWebhookDelivery': Out_hook_delivery;
	'repositories.listActivities': Array<Out_activity | null>;
	'repositories.listAttestations': {
		attestations?: Array<
			| ({
					bundle?:
						| ({
								mediaType?: string | null;
								verificationMaterial?: Record<string, unknown> | null;
								dsseEnvelope?: Record<string, unknown> | null;
						  } & Record<string, unknown>)
						| null;
					repository_id?: number | null;
					bundle_url?: string | null;
					initiator?: string | null;
			  } & Record<string, unknown>)
			| null
		> | null;
	} & Record<string, unknown>;
	'repositories.listAutolinks': Array<Out_autolink | null>;
	'repositories.listBranchesForHeadCommit': Array<Out_branch_short | null>;
	'repositories.listCollaborators': Array<Out_collaborator | null>;
	'repositories.listCommentsForCommit': Array<Out_commit_comment | null>;
	'repositories.listCommitCommentsForRepo': Array<Out_commit_comment | null>;
	'repositories.listCommitStatusesForRef': Array<Out_status | null>;
	'repositories.listContributors': Array<Out_contributor | null> | undefined;
	'repositories.listCustomDeploymentRuleIntegrations': {
		total_count?: number | null;
		available_custom_deployment_protection_rule_integrations?: Array<Out_custom_deployment_rule_app | null> | null;
	} & Record<string, unknown>;
	'repositories.listDeployKeys': Array<Out_deploy_key | null>;
	'repositories.listDeploymentBranchPolicies': {
		total_count?: number | null;
		branch_policies?: Array<Out_deployment_branch_policy | null> | null;
	} & Record<string, unknown>;
	'repositories.listDeploymentStatuses': Array<Out_deployment_status | null>;
	'repositories.listDeployments': Array<Out_deployment | null>;
	'repositories.listForOrg': Array<Out_minimal_repository | null>;
	'repositories.listInvitations': Array<Out_repository_invitation | null>;
	'repositories.listInvitationsForAuthenticatedUser': Array<Out_repository_invitation | null>;
	'repositories.listIssueTypes': Array<Out_issue_type | null>;
	'repositories.listLanguages': Out_language;
	'repositories.listPagesBuilds': Array<Out_page_build | null>;
	'repositories.listPlanningStatuses': Array<Out_planning_status | null>;
	'repositories.listPublic': Array<Out_minimal_repository | null>;
	'repositories.listPullRequestsAssociatedWithCommit': Array<Out_pull_request_simple | null>;
	'repositories.listReleaseAssets': Array<Out_release_asset | null>;
	'repositories.listTags': Array<Out_tag | null>;
	'repositories.listTeams': Array<Out_team | null>;
	'repositories.listWebhookDeliveries': Array<Out_hook_delivery_item | null>;
	'repositories.listWebhooks': Array<Out_hook | null>;
	'repositories.merge': Out_commit | undefined;
	'repositories.mergeUpstream': Out_merged_upstream;
	'repositories.pingWebhook': undefined;
	'repositories.redeliverWebhookDelivery': Record<string, unknown>;
	'repositories.removeAppAccessRestrictions': Array<Out_integration | null>;
	'repositories.removeCollaborator': undefined;
	'repositories.removeStatusCheckContexts': Array<string | null>;
	'repositories.removeStatusCheckProtection': undefined;
	'repositories.removeTeamAccessRestrictions': Array<Out_team | null>;
	'repositories.removeUserAccessRestrictions': Array<Out_simple_user | null>;
	'repositories.renameBranch': Out_branch_with_protection;
	'repositories.replaceAllTopics': Out_topic;
	'repositories.requestPagesBuild': Out_page_build_status;
	'repositories.setAdminBranchProtection': Out_protected_branch_admin_enforced;
	'repositories.setAppAccessRestrictions': Array<Out_integration | null>;
	'repositories.setStatusCheckContexts': Array<string | null>;
	'repositories.setTeamAccessRestrictions': Array<Out_team | null>;
	'repositories.setUserAccessRestrictions': Array<Out_simple_user | null>;
	'repositories.testPushWebhook': undefined;
	'repositories.transfer': Out_minimal_repository;
	'repositories.update': Out_full_repository;
	'repositories.updateBranchProtection': Out_protected_branch;
	'repositories.updateCommitComment': Out_commit_comment;
	'repositories.updateDeploymentBranchPolicy': Out_deployment_branch_policy;
	'repositories.updateInformationAboutPagesSite': undefined;
	'repositories.updateInvitation': Out_repository_invitation;
	'repositories.updateOrgRuleset': Out_repository_ruleset;
	'repositories.updatePullRequestReviewProtection': Out_protected_branch_pull_request_review;
	'repositories.updateReleaseAsset': Out_release_asset;
	'repositories.updateRepoRuleset': Out_repository_ruleset;
	'repositories.updateStatusCheckProtection': Out_status_check_policy;
	'repositories.updateWebhook': Out_hook;
	'repositories.updateWebhookConfigForRepo': Out_webhook_config;
	'repositories.uploadReleaseAsset': Out_release_asset;
	'search.code': {
		total_count?: number | null;
		incomplete_results?: boolean | null;
		items?: Array<Out_code_search_result_item | null> | null;
	} & Record<string, unknown>;
	'search.commits': {
		total_count?: number | null;
		incomplete_results?: boolean | null;
		items?: Array<Out_commit_search_result_item | null> | null;
	} & Record<string, unknown>;
	'search.labels': {
		total_count?: number | null;
		incomplete_results?: boolean | null;
		items?: Array<Out_label_search_result_item | null> | null;
	} & Record<string, unknown>;
	'search.topics': {
		total_count?: number | null;
		incomplete_results?: boolean | null;
		items?: Array<Out_topic_search_result_item | null> | null;
	} & Record<string, unknown>;
	'secretScanning.bulkCreateOrgCustomPatterns': {
		created_patterns?: Array<Out_secret_scanning_custom_pattern | null> | null;
	} & Record<string, unknown>;
	'secretScanning.bulkCreateRepoCustomPatterns': {
		created_patterns?: Array<Out_secret_scanning_custom_pattern | null> | null;
	} & Record<string, unknown>;
	'secretScanning.bulkDeleteOrgCustomPatterns': undefined;
	'secretScanning.bulkDeleteRepoCustomPatterns': undefined;
	'secretScanning.createPushProtectionBypass': Out_secret_scanning_push_protection_bypass;
	'secretScanning.getAlert': Out_secret_scanning_alert_with_metadata;
	'secretScanning.getScanHistory': Out_secret_scanning_scan_history;
	'secretScanning.listAlertsForOrg': Array<Out_organization_secret_scanning_alert | null>;
	'secretScanning.listAlertsForRepo': Array<Out_secret_scanning_alert | null>;
	'secretScanning.listLocationsForAlert': Array<Out_secret_scanning_location | null>;
	'secretScanning.listOrgCustomPatterns': Array<Out_secret_scanning_custom_pattern_with_dry_run | null>;
	'secretScanning.listOrgPatternConfigs': Out_secret_scanning_pattern_configuration;
	'secretScanning.listRepoCustomPatterns': Array<Out_secret_scanning_custom_pattern_with_dry_run | null>;
	'secretScanning.updateAlert': Out_secret_scanning_alert_with_metadata;
	'secretScanning.updateOrgCustomPattern': Out_secret_scanning_custom_pattern;
	'secretScanning.updateOrgPatternConfigs': {
		pattern_config_version?: string | null;
	} & Record<string, unknown>;
	'secretScanning.updateRepoCustomPattern': Out_secret_scanning_custom_pattern;
	'securityAdvisories.createFork': Out_full_repository;
	'securityAdvisories.createPrivateVulnerabilityReport': Out_repository_advisory;
	'securityAdvisories.createRepositoryAdvisory': Out_repository_advisory;
	'securityAdvisories.createRepositoryAdvisoryComment': Out_repository_advisory_comment;
	'securityAdvisories.createRepositoryAdvisoryCveRequest': Record<
		string,
		unknown
	>;
	'securityAdvisories.getGlobalAdvisory': Out_global_advisory;
	'securityAdvisories.getRepositoryAdvisory': Out_repository_advisory;
	'securityAdvisories.getRepositoryAdvisoryComment': Out_repository_advisory_comment;
	'securityAdvisories.listGlobalAdvisories': Array<Out_global_advisory | null>;
	'securityAdvisories.listOrgRepositoryAdvisories': Array<Out_repository_advisory | null>;
	'securityAdvisories.listRepositoryAdvisories': Array<Out_repository_advisory | null>;
	'securityAdvisories.listRepositoryAdvisoryComments': Array<Out_repository_advisory_comment | null>;
	'securityAdvisories.updateRepositoryAdvisory': Out_repository_advisory;
	'securityAdvisories.updateRepositoryAdvisoryComment': Out_repository_advisory_comment;
	'teams.addOrUpdateMembershipForUserInOrg': Out_team_membership;
	'teams.addOrUpdateRepoPermissionsInOrg': undefined;
	'teams.checkPermissionsForRepoInOrg': Out_team_repository | undefined;
	'teams.create': Out_team_full;
	'teams.deleteInOrg': undefined;
	'teams.getByName': Out_team_full;
	'teams.getMembershipForUserInOrg': Out_team_membership;
	'teams.list': Array<Out_team | null>;
	'teams.listChildInOrg': Array<Out_team | null>;
	'teams.listForAuthenticatedUser': Array<Out_team_full | null>;
	'teams.listMembersInOrg': Array<Out_team_member | null>;
	'teams.listPendingInvitationsInOrg': Array<Out_organization_invitation | null>;
	'teams.listReposInOrg': Array<Out_minimal_repository | null>;
	'teams.removeMembershipForUserInOrg': undefined;
	'teams.removeRepoInOrg': undefined;
	'teams.updateInOrg': Out_team_full;
	'users.addEmailForAuthenticatedUser': Array<Out_email | null>;
	'users.addSocialAccountForAuthenticatedUser': Array<Out_social_account | null>;
	'users.block': undefined;
	'users.checkBlocked': {
		result?: boolean | null;
	} & Record<string, unknown>;
	'users.checkFollowingForUser': {
		result?: boolean | null;
	} & Record<string, unknown>;
	'users.checkPersonIsFollowedByAuthenticated': {
		result?: boolean | null;
	} & Record<string, unknown>;
	'users.createGpgKeyForAuthenticatedUser': Out_gpg_key;
	'users.createIssueFieldForAuthenticatedUser': Out_user_issue_field;
	'users.createIssueTypeForAuthenticatedUser': Out_issue_type;
	'users.createPublicSshKeyForAuthenticatedUser': Out_key;
	'users.createSshSigningKeyForAuthenticatedUser': Out_ssh_signing_key;
	'users.deleteAttestationsBulk': undefined;
	'users.deleteAttestationsById': undefined;
	'users.deleteAttestationsBySubjectDigest': undefined;
	'users.deleteEmailForAuthenticatedUser': undefined;
	'users.deleteGpgKeyForAuthenticatedUser': undefined;
	'users.deleteIssueFieldForAuthenticatedUser': undefined;
	'users.deleteIssueTypeForAuthenticatedUser': undefined;
	'users.deletePublicSshKeyForAuthenticatedUser': undefined;
	'users.deleteSocialAccountForAuthenticatedUser': undefined;
	'users.deleteSshSigningKeyForAuthenticatedUser': undefined;
	'users.follow': undefined;
	'users.getGpgKeyForAuthenticatedUser': Out_gpg_key;
	'users.getPublicSshKeyForAuthenticatedUser': Out_key;
	'users.getSshSigningKeyForAuthenticatedUser': Out_ssh_signing_key;
	'users.listAttestations':
		| ({
				attestations?: Array<
					| ({
							bundle?:
								| ({
										mediaType?: string | null;
										verificationMaterial?: Record<string, unknown> | null;
										dsseEnvelope?: Record<string, unknown> | null;
								  } & Record<string, unknown>)
								| null;
							repository_id?: number | null;
							bundle_url?: string | null;
							initiator?: string | null;
					  } & Record<string, unknown>)
					| null
				> | null;
		  } & Record<string, unknown>)
		| Out_empty_object
		| undefined;
	'users.listAttestationsBulk': {
		attestations_subject_digests?: Record<
			string,
			Array<
				| ({
						bundle?:
							| ({
									mediaType?: string | null;
									verificationMaterial?: Record<string, unknown> | null;
									dsseEnvelope?: Record<string, unknown> | null;
							  } & Record<string, unknown>)
							| null;
						repository_id?: number | null;
						bundle_url?: string | null;
				  } & Record<string, unknown>)
				| null
			> | null
		> | null;
		page_info?:
			| ({
					has_next?: boolean | null;
					has_previous?: boolean | null;
					next?: string | null;
					previous?: string | null;
			  } & Record<string, unknown>)
			| null;
	} & Record<string, unknown>;
	'users.listBlockedByAuthenticatedUser': Array<Out_simple_user | null>;
	'users.listEmailsForAuthenticatedUser': Array<Out_email | null>;
	'users.listFollowedByAuthenticatedUser': Array<Out_simple_user | null>;
	'users.listFollowersForAuthenticatedUser': Array<Out_simple_user | null>;
	'users.listFollowersForUser': Array<Out_simple_user | null>;
	'users.listFollowingForUser': Array<Out_simple_user | null>;
	'users.listGpgKeysForAuthenticatedUser': Array<Out_gpg_key | null>;
	'users.listGpgKeysForUser': Array<Out_gpg_key | null>;
	'users.listIssueFieldsForAuthenticatedUser': Array<Out_user_issue_field | null>;
	'users.listIssueTypesForAuthenticatedUser': Array<Out_issue_type | null>;
	'users.listPublicEmailsForAuthenticatedUser': Array<Out_email | null>;
	'users.listPublicKeysForUser': Array<Out_key_simple | null>;
	'users.listPublicSshKeysForAuthenticatedUser': Array<Out_key | null>;
	'users.listSocialAccountsForAuthenticatedUser': Array<Out_social_account | null>;
	'users.listSocialAccountsForUser': Array<Out_social_account | null>;
	'users.listSshSigningKeysForAuthenticatedUser': Array<Out_ssh_signing_key | null>;
	'users.listSshSigningKeysForUser': Array<Out_ssh_signing_key | null>;
	'users.setPrimaryEmailVisibilityForAuthenticatedUser': Array<Out_email | null>;
	'users.unblock': undefined;
	'users.unfollow': undefined;
	'users.updateIssueFieldForAuthenticatedUser': Out_user_issue_field;
	'users.updateIssueTypeForAuthenticatedUser': Out_issue_type;
};
export type GithubOperationId = keyof GithubOperationInputs;
