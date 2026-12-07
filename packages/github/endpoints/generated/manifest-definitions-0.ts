// Generated from github/rest-api-description@cc4c0f2eadf3 (2022-11-28). Run the GitHub generator to update.
// Entries are OpenApiSchema values; manifest.ts reads them.
export const definitionData0: Record<string, () => unknown> = {
	'actions-artifact-and-log-retention-response': () => ({
		type: 'object',
		required: ['days', 'maximum_allowed_days'],
		properties: {
			days: {
				type: 'integer',
				description:
					'The number of days checks, workflow runs, commit statuses, artifacts, and logs are retained',
			},
			maximum_allowed_days: {
				type: 'integer',
				description: 'The maximum number of days that can be configured',
			},
		},
	}),
	'actions-cache-list': () => ({
		type: 'object',
		description: 'Repository actions caches',
		required: ['total_count', 'actions_caches'],
		properties: {
			total_count: { type: 'integer', description: 'Total number of caches' },
			actions_caches: {
				type: 'array',
				description: 'Array of caches',
				items: {
					type: 'object',
					properties: {
						id: { type: 'integer' },
						ref: { type: 'string' },
						key: { type: 'string' },
						version: { type: 'string' },
						last_accessed_at: { type: 'string', format: 'date-time' },
						created_at: { type: 'string', format: 'date-time' },
						size_in_bytes: { type: 'integer' },
					},
				},
			},
		},
	}),
	'actions-cache-retention-limit-for-enterprise': () => ({
		type: 'object',
		description: 'GitHub Actions cache retention policy for an enterprise.',
		properties: {
			max_cache_retention_days: {
				type: 'integer',
				description:
					'For repositories & organizations in an enterprise, the maximum duration, in days, for which caches in a repository may be retained.',
			},
		},
	}),
	'actions-cache-retention-limit-for-organization': () => ({
		type: 'object',
		description: 'GitHub Actions cache retention policy for an organization.',
		properties: {
			max_cache_retention_days: {
				type: 'integer',
				description:
					'For repositories in this organization, the maximum duration, in days, for which caches in a repository may be retained.',
			},
		},
	}),
	'actions-cache-retention-limit-for-repository': () => ({
		type: 'object',
		description: 'GitHub Actions cache retention policy for a repository.',
		properties: {
			max_cache_retention_days: {
				type: 'integer',
				description:
					'The maximum number of days to keep caches in this repository.',
			},
		},
	}),
	'actions-cache-storage-limit-for-enterprise': () => ({
		type: 'object',
		description: 'GitHub Actions cache storage policy for an enterprise.',
		properties: {
			max_cache_size_gb: {
				type: 'integer',
				description:
					'For repositories & organizations in an enterprise, the maximum size limit for the sum of all caches in a repository, in gigabytes.',
			},
		},
	}),
	'actions-cache-storage-limit-for-organization': () => ({
		type: 'object',
		description: 'GitHub Actions cache storage policy for an organization.',
		properties: {
			max_cache_size_gb: {
				type: 'integer',
				description:
					'For repositories in the organization, the maximum size limit for the sum of all caches in a repository, in gigabytes.',
			},
		},
	}),
	'actions-cache-storage-limit-for-repository': () => ({
		type: 'object',
		description: 'GitHub Actions cache storage policy for a repository.',
		properties: {
			max_cache_size_gb: {
				type: 'integer',
				description:
					'The maximum total cache size for this repository, in gigabytes.',
			},
		},
	}),
	'actions-cache-usage-by-repository': () => ({
		type: 'object',
		description: 'GitHub Actions Cache Usage by repository.',
		required: [
			'full_name',
			'active_caches_size_in_bytes',
			'active_caches_count',
		],
		properties: {
			full_name: {
				type: 'string',
				description:
					'The repository owner and name for the cache usage being shown.',
			},
			active_caches_size_in_bytes: {
				type: 'integer',
				description:
					'The sum of the size in bytes of all the active cache items in the repository.',
			},
			active_caches_count: {
				type: 'integer',
				description: 'The number of active caches in the repository.',
			},
		},
	}),
	'actions-cache-usage-org-enterprise': () => ({
		type: 'object',
		required: [
			'total_active_caches_count',
			'total_active_caches_size_in_bytes',
		],
		properties: {
			total_active_caches_count: {
				type: 'integer',
				description:
					'The count of active caches across all repositories of an enterprise or an organization.',
			},
			total_active_caches_size_in_bytes: {
				type: 'integer',
				description:
					'The total size in bytes of all active cache items across all repositories of an enterprise or an organization.',
			},
		},
	}),
	'actions-can-approve-pull-request-reviews': () => ({
		type: 'boolean',
		description:
			'Whether GitHub Actions can approve pull requests. Enabling this can be a security risk.',
	}),
	'actions-default-workflow-permissions': () => ({
		type: 'string',
		description:
			'The default workflow permissions granted to the GITHUB_TOKEN when running workflows.',
		enum: ['read', 'write'],
	}),
	'actions-enabled': () => ({
		type: 'boolean',
		description: 'Whether GitHub Actions is enabled on the repository.',
	}),
	'actions-fork-pr-contributor-approval': () => ({
		type: 'object',
		required: ['approval_policy'],
		properties: {
			approval_policy: {
				type: 'string',
				description:
					'The policy that controls when fork PR workflows require approval from a maintainer.',
				enum: [
					'first_time_contributors_new_to_github',
					'first_time_contributors',
					'all_external_contributors',
				],
			},
		},
	}),
	'actions-fork-pr-workflows-private-repos': () => ({
		type: 'object',
		required: [
			'run_workflows_from_fork_pull_requests',
			'send_write_tokens_to_workflows',
			'send_secrets_and_variables',
			'require_approval_for_fork_pr_workflows',
		],
		properties: {
			run_workflows_from_fork_pull_requests: {
				type: 'boolean',
				description:
					'Whether workflows triggered by pull requests from forks are allowed to run on private repositories.',
			},
			send_write_tokens_to_workflows: {
				type: 'boolean',
				description:
					'Whether GitHub Actions can create pull requests or submit approving pull request reviews from a workflow triggered by a fork pull request.',
			},
			send_secrets_and_variables: {
				type: 'boolean',
				description:
					'Whether to make secrets and variables available to workflows triggered by pull requests from forks.',
			},
			require_approval_for_fork_pr_workflows: {
				type: 'boolean',
				description:
					'Whether workflows triggered by pull requests from forks require approval from a repository administrator to run.',
			},
		},
	}),
	'actions-get-default-workflow-permissions': () => ({
		type: 'object',
		required: [
			'default_workflow_permissions',
			'can_approve_pull_request_reviews',
		],
		properties: {
			default_workflow_permissions: {
				$ref: 'actions-default-workflow-permissions',
			},
			can_approve_pull_request_reviews: {
				$ref: 'actions-can-approve-pull-request-reviews',
			},
		},
	}),
	'actions-hosted-runner': () => ({
		type: 'object',
		description: 'A Github-hosted hosted runner.',
		required: [
			'id',
			'name',
			'image_details',
			'machine_size_details',
			'status',
			'public_ip_enabled',
			'platform',
		],
		properties: {
			id: {
				type: 'integer',
				description: 'The unique identifier of the hosted runner.',
			},
			name: { type: 'string', description: 'The name of the hosted runner.' },
			runner_group_id: {
				type: 'integer',
				description:
					'The unique identifier of the group that the hosted runner belongs to.',
			},
			image_details: { $ref: 'nullable-actions-hosted-runner-pool-image' },
			machine_size_details: { $ref: 'actions-hosted-runner-machine-spec' },
			status: {
				type: 'string',
				description: 'The status of the runner.',
				enum: ['Ready', 'Provisioning', 'Shutdown', 'Deleting', 'Stuck'],
			},
			platform: {
				type: 'string',
				description: 'The operating system of the image.',
			},
			maximum_runners: {
				type: 'integer',
				description:
					'The maximum amount of hosted runners. Runners will not scale automatically above this number. Use this setting to limit your cost.',
			},
			public_ip_enabled: {
				type: 'boolean',
				description: 'Whether public IP is enabled for the hosted runners.',
			},
			public_ips: {
				type: 'array',
				description:
					'The public IP ranges when public IP is enabled for the hosted runners.',
				items: { $ref: 'public-ip' },
			},
			last_active_on: {
				type: 'string',
				format: 'date-time',
				nullable: true,
				description:
					'The time at which the runner was last used, in ISO 8601 format.',
			},
			image_gen: {
				type: 'boolean',
				description:
					'Whether custom image generation is enabled for the hosted runners.',
			},
		},
	}),
	'actions-hosted-runner-curated-image': () => ({
		type: 'object',
		description: 'Provides details of a hosted runner image',
		required: ['id', 'platform', 'size_gb', 'display_name', 'source'],
		properties: {
			id: {
				type: 'string',
				description:
					'The ID of the image. Use this ID for the `image` parameter when creating a new larger runner.',
			},
			platform: {
				type: 'string',
				description: 'The operating system of the image.',
			},
			size_gb: { type: 'integer', description: 'Image size in GB.' },
			display_name: {
				type: 'string',
				description: 'Display name for this image.',
			},
			source: {
				type: 'string',
				description: 'The image provider.',
				enum: ['github', 'partner', 'custom'],
			},
		},
	}),
	'actions-hosted-runner-custom-image': () => ({
		type: 'object',
		description: 'Provides details of a custom runner image',
		required: [
			'id',
			'platform',
			'name',
			'source',
			'versions_count',
			'total_versions_size',
			'latest_version',
			'state',
		],
		properties: {
			id: {
				type: 'integer',
				description:
					'The ID of the image. Use this ID for the `image` parameter when creating a new larger runner.',
			},
			platform: {
				type: 'string',
				description: 'The operating system of the image.',
			},
			total_versions_size: {
				type: 'integer',
				description: 'Total size of all the image versions in GB.',
			},
			name: { type: 'string', description: 'Display name for this image.' },
			source: { type: 'string', description: 'The image provider.' },
			versions_count: {
				type: 'integer',
				description: 'The number of image versions associated with the image.',
			},
			latest_version: {
				type: 'string',
				description: 'The latest image version associated with the image.',
			},
			state: {
				type: 'string',
				description: 'The number of image versions associated with the image.',
			},
		},
	}),
	'actions-hosted-runner-custom-image-version': () => ({
		type: 'object',
		description: 'Provides details of a hosted runner custom image version',
		required: ['version', 'state', 'size_gb', 'created_on', 'state_details'],
		properties: {
			version: { type: 'string', description: 'The version of image.' },
			state: { type: 'string', description: 'The state of image version.' },
			size_gb: { type: 'integer', description: 'Image version size in GB.' },
			created_on: {
				type: 'string',
				description: 'The creation date time of the image version.',
			},
			state_details: {
				type: 'string',
				description: 'The image version status details.',
			},
		},
	}),
	'actions-hosted-runner-limits': () => ({
		type: 'object',
		required: ['public_ips'],
		properties: {
			public_ips: {
				type: 'object',
				description:
					'Provides details of static public IP limits for GitHub-hosted Hosted Runners',
				required: ['maximum', 'current_usage'],
				properties: {
					maximum: {
						type: 'integer',
						description:
							'The maximum number of static public IP addresses that can be used for Hosted Runners.',
					},
					current_usage: {
						type: 'integer',
						description:
							'The current number of static public IP addresses in use by Hosted Runners.',
					},
				},
			},
		},
	}),
	'actions-hosted-runner-machine-spec': () => ({
		type: 'object',
		description: 'Provides details of a particular machine spec.',
		required: ['id', 'cpu_cores', 'memory_gb', 'storage_gb'],
		properties: {
			id: {
				type: 'string',
				description:
					'The ID used for the `size` parameter when creating a new runner.',
			},
			cpu_cores: { type: 'integer', description: 'The number of cores.' },
			memory_gb: {
				type: 'integer',
				description: 'The available RAM for the machine spec.',
			},
			storage_gb: {
				type: 'integer',
				description: 'The available SSD storage for the machine spec.',
			},
		},
	}),
	'actions-organization-permissions': () => ({
		type: 'object',
		required: ['enabled_repositories'],
		properties: {
			enabled_repositories: { $ref: 'enabled-repositories' },
			selected_repositories_url: {
				type: 'string',
				description:
					'The API URL to use to get or set the selected repositories that are allowed to run GitHub Actions, when `enabled_repositories` is set to `selected`.',
			},
			allowed_actions: { $ref: 'allowed-actions' },
			selected_actions_url: { $ref: 'selected-actions-url' },
			sha_pinning_required: { $ref: 'sha-pinning-required' },
		},
	}),
	'actions-policy': () => ({
		type: 'object',
		description:
			'An Actions policy defines rules for workflow execution protection.',
		required: ['id', 'name', 'target', 'source_type', 'source', 'enforcement'],
		properties: {
			id: { type: 'integer', description: 'The ID of the policy' },
			name: { type: 'string', description: 'The name of the policy' },
			target: {
				type: 'string',
				description: 'The target of the policy',
				enum: ['actions'],
			},
			source_type: {
				type: 'string',
				description: 'The type of the source of the policy',
				enum: ['Repository', 'Organization', 'Enterprise'],
			},
			source: { type: 'string', description: 'The name of the source' },
			enforcement: { $ref: 'repository-rule-enforcement' },
			conditions: {
				nullable: true,
				description:
					'When workflow path targeting is available, detailed responses represent an omitted stored workflow condition as `workflow_path` with `include` set to `["~ALL"]` and `exclude` set to `[]`. When workflow path targeting is unavailable, an omitted stored condition remains omitted.',
				anyOf: [
					{ $ref: 'actions-policy-repo-conditions' },
					{ $ref: 'actions-policy-org-conditions' },
					{ $ref: 'actions-policy-enterprise-conditions' },
				],
			},
			rules: {
				type: 'array',
				description: 'An array of rules within the policy',
				items: { $ref: 'actions-rule' },
			},
			node_id: { type: 'string' },
			_links: {
				type: 'object',
				properties: {
					self: {
						type: 'object',
						properties: {
							href: { type: 'string', description: 'The URL of the policy' },
						},
					},
					html: {
						type: 'object',
						properties: {
							href: {
								type: 'string',
								description: 'The html URL of the policy',
							},
						},
					},
				},
			},
			created_at: { type: 'string', format: 'date-time' },
			updated_at: { type: 'string', format: 'date-time' },
		},
	}),
	'actions-policy-enterprise-conditions': () => ({
		type: 'object',
		description:
			'Conditions for an enterprise Actions policy. The conditions object supports one organization target (`organization_name`, `organization_id`, or `organization_property`) combined with one repository target (`repository_name` or `repository_property`), and may also contain `workflow_path`.',
		oneOf: [
			{
				type: 'object',
				description:
					'Conditions to target organizations by name and repositories by name',
				allOf: [
					{ $ref: 'enterprise-ruleset-conditions-organization-name-target' },
					{ $ref: 'repository-ruleset-conditions-repository-name-target' },
					{ $ref: 'actions-policy-workflow-path-condition' },
				],
			},
			{
				type: 'object',
				description:
					'Conditions to target organizations by name and repositories by property',
				allOf: [
					{ $ref: 'enterprise-ruleset-conditions-organization-name-target' },
					{ $ref: 'repository-ruleset-conditions-repository-property-target' },
					{ $ref: 'actions-policy-workflow-path-condition' },
				],
			},
			{
				type: 'object',
				description:
					'Conditions to target organizations by id and repositories by name',
				allOf: [
					{ $ref: 'enterprise-ruleset-conditions-organization-id-target' },
					{ $ref: 'repository-ruleset-conditions-repository-name-target' },
					{ $ref: 'actions-policy-workflow-path-condition' },
				],
			},
			{
				type: 'object',
				description:
					'Conditions to target organizations by id and repositories by property',
				allOf: [
					{ $ref: 'enterprise-ruleset-conditions-organization-id-target' },
					{ $ref: 'repository-ruleset-conditions-repository-property-target' },
					{ $ref: 'actions-policy-workflow-path-condition' },
				],
			},
			{
				type: 'object',
				description:
					'Conditions to target organizations by property and repositories by name',
				allOf: [
					{
						$ref: 'enterprise-ruleset-conditions-organization-property-target',
					},
					{ $ref: 'repository-ruleset-conditions-repository-name-target' },
					{ $ref: 'actions-policy-workflow-path-condition' },
				],
			},
			{
				type: 'object',
				description:
					'Conditions to target organizations by property and repositories by property',
				allOf: [
					{
						$ref: 'enterprise-ruleset-conditions-organization-property-target',
					},
					{ $ref: 'repository-ruleset-conditions-repository-property-target' },
					{ $ref: 'actions-policy-workflow-path-condition' },
				],
			},
		],
	}),
	'actions-policy-org-conditions': () => ({
		type: 'object',
		description:
			'Conditions for an organization Actions policy. The conditions object should contain one of `repository_name`, `repository_id`, or `repository_property`, and may also contain `workflow_path`.',
		oneOf: [
			{
				allOf: [
					{ $ref: 'repository-ruleset-conditions-repository-name-target' },
					{ $ref: 'actions-policy-workflow-path-condition' },
				],
			},
			{
				allOf: [
					{ $ref: 'repository-ruleset-conditions-repository-id-target' },
					{ $ref: 'actions-policy-workflow-path-condition' },
				],
			},
			{
				allOf: [
					{ $ref: 'repository-ruleset-conditions-repository-property-target' },
					{ $ref: 'actions-policy-workflow-path-condition' },
				],
			},
		],
	}),
	'actions-policy-repo-conditions': () => ({
		type: 'object',
		description:
			'Conditions for a repository Actions policy. The object may be empty to preserve or use the default workflow targeting, or contain only `workflow_path`.',
		oneOf: [
			{ type: 'object' },
			{
				required: ['workflow_path'],
				allOf: [{ $ref: 'actions-policy-workflow-path-condition' }],
			},
		],
	}),
	'actions-policy-workflow-path-condition': () => ({
		type: 'object',
		description:
			'Parameters for an Actions policy workflow path condition. Omitting `workflow_path` when creating a policy targets all workflows without storing an explicit condition. Omitting it when updating a policy preserves the existing workflow targeting. For new or changed workflow conditions, the API requires at least one included or excluded pattern. This is validated server-side rather than by this schema, which can also describe existing stored conditions.',
		properties: {
			workflow_path: {
				type: 'object',
				required: ['include', 'exclude'],
				properties: {
					include: {
						type: 'array',
						description:
							'Array of workflow file paths or glob patterns to include. An empty array includes all workflows not matched by an excluded pattern. Use `~ALL` by itself to include all workflows. `~ALL` cannot be combined with other included patterns.',
						items: { type: 'string' },
					},
					exclude: {
						type: 'array',
						description:
							'Array of workflow file paths or glob patterns to exclude. The condition will not pass if any of these patterns match. `~ALL` is not allowed in this array.',
						items: { type: 'string' },
					},
				},
			},
		},
	}),
	'actions-public-key': () => ({
		type: 'object',
		description: 'The public key used for setting Actions Secrets.',
		required: ['key_id', 'key'],
		properties: {
			key_id: { type: 'string', description: 'The identifier for the key.' },
			key: { type: 'string', description: 'The Base64 encoded public key.' },
			id: { type: 'integer' },
			url: { type: 'string' },
			title: { type: 'string' },
			created_at: { type: 'string' },
		},
	}),
	'actions-repository-permissions': () => ({
		type: 'object',
		required: ['enabled'],
		properties: {
			enabled: { $ref: 'actions-enabled' },
			allowed_actions: { $ref: 'allowed-actions' },
			selected_actions_url: { $ref: 'selected-actions-url' },
			sha_pinning_required: { $ref: 'sha-pinning-required' },
		},
	}),
	'actions-rule': () => ({
		type: 'object',
		description: 'An actions rule.',
		oneOf: [
			{ $ref: 'actions-rule-restrict-actions-actors' },
			{ $ref: 'actions-rule-restrict-action-events' },
			{ $ref: 'actions-rule-require-lockfile' },
		],
	}),
	'actions-rule-params-actor': () => ({
		type: 'object',
		description: 'An actor authorized to trigger Actions workflows',
		required: ['id', 'type'],
		properties: {
			id: {
				type: 'integer',
				description: 'ID of the actor authorized to trigger Actions workflows.',
			},
			type: {
				type: 'string',
				description: 'The type of the actor',
				enum: [
					'User',
					'Bot',
					'Team',
					'BusinessTeam',
					'EnterpriseTeam',
					'IntegrationInstallation',
					'App',
					'RepositoryRole',
				],
			},
		},
	}),
	'actions-rule-require-lockfile': () => ({
		type: 'object',
		description:
			'> [!NOTE] > `require_lockfile` is in beta and subject to change. Require workflows to use a lockfile.',
		required: ['type'],
		properties: { type: { type: 'string', enum: ['require_lockfile'] } },
	}),
	'actions-rule-restrict-action-events': () => ({
		type: 'object',
		description:
			'Choose specific GitHub events that will trigger Actions workflows.',
		required: ['type'],
		properties: {
			type: { type: 'string', enum: ['restrict_action_events'] },
			parameters: {
				type: 'object',
				required: ['allowed_events'],
				properties: {
					allowed_events: {
						type: 'array',
						description:
							'Select the events that can trigger Actions workflows.',
						items: {
							type: 'string',
							enum: [
								'branch_protection_rule',
								'check_run',
								'check_suite',
								'create',
								'delete',
								'deployment',
								'deployment_status',
								'discussion',
								'discussion_comment',
								'fork',
								'gollum',
								'image_version',
								'issue_comment',
								'issues',
								'label',
								'merge_group',
								'milestone',
								'page_build',
								'project',
								'project_card',
								'project_column',
								'public',
								'pull_request',
								'pull_request_review',
								'pull_request_review_comment',
								'pull_request_target',
								'push',
								'registry_package',
								'release',
								'repository_dispatch',
								'schedule',
								'status',
								'watch',
								'workflow_call',
								'workflow_dispatch',
								'workflow_run',
							],
						},
					},
				},
			},
		},
	}),
	'actions-rule-restrict-actions-actors': () => ({
		type: 'object',
		description:
			'Choose specific actors that are authorized to trigger Actions workflows.',
		required: ['type'],
		properties: {
			type: { type: 'string', enum: ['restrict_actions_actors'] },
			parameters: {
				type: 'object',
				required: ['allowed_actors'],
				properties: {
					allowed_actors: {
						type: 'array',
						description: 'Select the actors who can run Actions workflows.',
						items: { $ref: 'actions-rule-params-actor' },
					},
				},
			},
		},
	}),
	'actions-secret': () => ({
		type: 'object',
		description: 'Set secrets for GitHub Actions.',
		required: ['name', 'created_at', 'updated_at'],
		properties: {
			name: { type: 'string', description: 'The name of the secret.' },
			created_at: { type: 'string', format: 'date-time' },
			updated_at: { type: 'string', format: 'date-time' },
		},
	}),
	'actions-variable': () => ({
		type: 'object',
		required: ['name', 'value', 'created_at', 'updated_at'],
		properties: {
			name: { type: 'string', description: 'The name of the variable.' },
			value: { type: 'string', description: 'The value of the variable.' },
			created_at: {
				type: 'string',
				format: 'date-time',
				description:
					"The date and time at which the variable was created, in ISO 8601 format':' YYYY-MM-DDTHH:MM:SSZ.",
			},
			updated_at: {
				type: 'string',
				format: 'date-time',
				description:
					"The date and time at which the variable was last updated, in ISO 8601 format':' YYYY-MM-DDTHH:MM:SSZ.",
			},
		},
	}),
	'actions-workflow-access-to-repository': () => ({
		type: 'object',
		required: ['access_level'],
		properties: {
			access_level: {
				type: 'string',
				description:
					'Defines the level of access that workflows outside of the repository have to actions and reusable workflows within the repository. `none` means the access is only possible from workflows in this repository. `user` level access allows sharing across user owned private repositories only. `organization` level access allows sharing across the organization.',
				enum: ['none', 'user', 'organization'],
			},
		},
	}),
	activity: () => ({
		type: 'object',
		description: 'Activity',
		required: [
			'id',
			'node_id',
			'before',
			'after',
			'ref',
			'timestamp',
			'activity_type',
			'actor',
		],
		properties: {
			id: { type: 'integer' },
			node_id: { type: 'string' },
			before: {
				type: 'string',
				description: 'The SHA of the commit before the activity.',
			},
			after: {
				type: 'string',
				description: 'The SHA of the commit after the activity.',
			},
			ref: {
				type: 'string',
				description: 'The full Git reference, formatted as `refs/heads/`.',
			},
			timestamp: {
				type: 'string',
				format: 'date-time',
				description: 'The time when the activity occurred.',
			},
			activity_type: {
				type: 'string',
				description: 'The type of the activity that was performed.',
				enum: [
					'push',
					'force_push',
					'branch_deletion',
					'branch_creation',
					'pr_merge',
					'merge_queue_merge',
				],
			},
			actor: { $ref: 'nullable-simple-user' },
		},
	}),
	'added-to-project-issue-event': () => ({
		type: 'object',
		description: 'Added to Project Issue Event',
		required: [
			'id',
			'node_id',
			'url',
			'actor',
			'event',
			'commit_id',
			'commit_url',
			'created_at',
			'performed_via_github_app',
		],
		properties: {
			id: { type: 'integer' },
			node_id: { type: 'string' },
			url: { type: 'string' },
			actor: { $ref: 'simple-user' },
			event: { type: 'string' },
			commit_id: { type: 'string', nullable: true },
			commit_url: { type: 'string', nullable: true },
			created_at: { type: 'string' },
			performed_via_github_app: { $ref: 'nullable-integration' },
			project_card: {
				type: 'object',
				required: ['id', 'url', 'project_id', 'project_url', 'column_name'],
				properties: {
					id: { type: 'integer' },
					url: { type: 'string', format: 'uri' },
					project_id: { type: 'integer' },
					project_url: { type: 'string', format: 'uri' },
					column_name: { type: 'string' },
					previous_column_name: { type: 'string' },
				},
			},
		},
	}),
	'alert-auto-dismissed-at': () => ({
		type: 'string',
		format: 'date-time',
		nullable: true,
		description:
			'The time that the alert was auto-dismissed in ISO 8601 format: `YYYY-MM-DDTHH:MM:SSZ`.',
	}),
	'alert-created-at': () => ({
		type: 'string',
		format: 'date-time',
		description:
			'The time that the alert was created in ISO 8601 format: `YYYY-MM-DDTHH:MM:SSZ`.',
	}),
	'alert-dismissed-at': () => ({
		type: 'string',
		format: 'date-time',
		nullable: true,
		description:
			'The time that the alert was dismissed in ISO 8601 format: `YYYY-MM-DDTHH:MM:SSZ`.',
	}),
	'alert-fixed-at': () => ({
		type: 'string',
		format: 'date-time',
		nullable: true,
		description:
			'The time that the alert was no longer detected and was considered fixed in ISO 8601 format: `YYYY-MM-DDTHH:MM:SSZ`.',
	}),
	'alert-html-url': () => ({
		type: 'string',
		format: 'uri',
		description: 'The GitHub URL of the alert resource.',
	}),
	'alert-instances-url': () => ({
		type: 'string',
		format: 'uri',
		description:
			'The REST API URL for fetching the list of instances for an alert.',
	}),
	'alert-number': () => ({
		type: 'integer',
		description: 'The security alert number.',
	}),
	'alert-updated-at': () => ({
		type: 'string',
		format: 'date-time',
		description:
			'The time that the alert was last updated in ISO 8601 format: `YYYY-MM-DDTHH:MM:SSZ`.',
	}),
	'alert-url': () => ({
		type: 'string',
		format: 'uri',
		description: 'The REST API URL of the alert resource.',
	}),
	'allowed-actions': () => ({
		type: 'string',
		description:
			'The permissions policy that controls the actions and reusable workflows that are allowed to run.',
		enum: ['all', 'local_only', 'selected'],
	}),
	'api-insights-route-stats': () => ({
		type: 'array',
		description: 'API Insights usage route stats for an actor',
		items: {
			type: 'object',
			properties: {
				http_method: { type: 'string', description: 'The HTTP method' },
				api_route: {
					type: 'string',
					description: "The API path's route template",
				},
				total_request_count: {
					type: 'integer',
					format: 'int64',
					description:
						'The total number of requests within the queried time period',
				},
				rate_limited_request_count: {
					type: 'integer',
					format: 'int64',
					description:
						'The total number of requests that were rate limited within the queried time period',
				},
				last_rate_limited_timestamp: { type: 'string', nullable: true },
				last_request_timestamp: { type: 'string' },
			},
		},
	}),
	'api-insights-subject-stats': () => ({
		type: 'array',
		description: 'API Insights usage subject stats for an organization',
		items: {
			type: 'object',
			properties: {
				subject_type: { type: 'string' },
				subject_name: { type: 'string' },
				subject_id: { type: 'integer', format: 'int64' },
				total_request_count: { type: 'integer' },
				rate_limited_request_count: { type: 'integer' },
				last_rate_limited_timestamp: { type: 'string', nullable: true },
				last_request_timestamp: { type: 'string' },
			},
		},
	}),
	'api-insights-summary-stats': () => ({
		type: 'object',
		description: 'API Insights usage summary stats for an organization',
		properties: {
			total_request_count: {
				type: 'integer',
				format: 'int64',
				description:
					'The total number of requests within the queried time period',
			},
			rate_limited_request_count: {
				type: 'integer',
				format: 'int64',
				description:
					'The total number of requests that were rate limited within the queried time period',
			},
		},
	}),
	'api-insights-time-stats': () => ({
		type: 'array',
		description: 'API Insights usage time stats for an organization',
		items: {
			type: 'object',
			properties: {
				timestamp: { type: 'string' },
				total_request_count: { type: 'integer', format: 'int64' },
				rate_limited_request_count: { type: 'integer', format: 'int64' },
			},
		},
	}),
	'api-insights-user-stats': () => ({
		type: 'array',
		description: 'API Insights usage stats for a user',
		items: {
			type: 'object',
			properties: {
				actor_type: { type: 'string' },
				actor_name: { type: 'string' },
				actor_id: { type: 'integer', format: 'int64' },
				integration_id: { type: 'integer', format: 'int64', nullable: true },
				oauth_application_id: {
					type: 'integer',
					format: 'int64',
					nullable: true,
				},
				total_request_count: { type: 'integer' },
				rate_limited_request_count: { type: 'integer' },
				last_rate_limited_timestamp: { type: 'string', nullable: true },
				last_request_timestamp: { type: 'string' },
			},
		},
	}),
	'api-overview': () => ({
		type: 'object',
		description: 'Api Overview',
		required: ['verifiable_password_authentication'],
		properties: {
			verifiable_password_authentication: { type: 'boolean' },
			ssh_key_fingerprints: {
				type: 'object',
				properties: {
					SHA256_RSA: { type: 'string' },
					SHA256_DSA: { type: 'string' },
					SHA256_ECDSA: { type: 'string' },
					SHA256_ED25519: { type: 'string' },
				},
			},
			ssh_keys: { type: 'array', items: { type: 'string' } },
			hooks: { type: 'array', items: { type: 'string' } },
			github_enterprise_importer: { type: 'array', items: { type: 'string' } },
			web: { type: 'array', items: { type: 'string' } },
			shared_ingress: {
				type: 'array',
				description:
					'Public destination IP ranges in CIDR notation for shared GitHub-managed ingress infrastructure. These ranges may serve multiple GitHub services and are not outbound source ranges. Use them alongside the relevant product-specific network requirements. Omitted when no ranges are available.',
				items: { type: 'string' },
			},
			api: { type: 'array', items: { type: 'string' } },
			git: { type: 'array', items: { type: 'string' } },
			packages: { type: 'array', items: { type: 'string' } },
			pages: { type: 'array', items: { type: 'string' } },
			importer: { type: 'array', items: { type: 'string' } },
			actions: { type: 'array', items: { type: 'string' } },
			actions_macos: { type: 'array', items: { type: 'string' } },
			codespaces: { type: 'array', items: { type: 'string' } },
			dependabot: { type: 'array', items: { type: 'string' } },
			copilot: { type: 'array', items: { type: 'string' } },
			commit_signing_keys: { type: 'array', items: { type: 'string' } },
			domains: {
				type: 'object',
				properties: {
					website: { type: 'array', items: { type: 'string' } },
					codespaces: { type: 'array', items: { type: 'string' } },
					copilot: { type: 'array', items: { type: 'string' } },
					packages: { type: 'array', items: { type: 'string' } },
					storage: { type: 'array', items: { type: 'string' } },
					actions: { type: 'array', items: { type: 'string' } },
					actions_inbound: {
						type: 'object',
						properties: {
							full_domains: { type: 'array', items: { type: 'string' } },
							wildcard_domains: { type: 'array', items: { type: 'string' } },
						},
					},
					artifact_attestations: {
						type: 'object',
						properties: {
							trust_domain: { type: 'string' },
							services: { type: 'array', items: { type: 'string' } },
						},
					},
				},
			},
		},
	}),
	'app-permissions': () => ({
		type: 'object',
		description: 'The permissions granted to the fine-grained access token.',
		properties: {
			actions: {
				type: 'string',
				description:
					'The level of permission to grant the access token for GitHub Actions workflows, workflow runs, and artifacts.',
				enum: ['read', 'write'],
			},
			administration: {
				type: 'string',
				description:
					'The level of permission to grant the access token for repository creation, deletion, settings, teams, and collaborators creation.',
				enum: ['read', 'write'],
			},
			artifact_metadata: {
				type: 'string',
				description:
					'The level of permission to grant the access token to create and retrieve build artifact metadata records.',
				enum: ['read', 'write'],
			},
			attestations: {
				type: 'string',
				description:
					'The level of permission to create and retrieve the access token for repository attestations.',
				enum: ['read', 'write'],
			},
			checks: {
				type: 'string',
				description:
					'The level of permission to grant the access token for checks on code.',
				enum: ['read', 'write'],
			},
			code_quality: {
				type: 'string',
				description:
					'The level of permission to grant the access token to view and manage code quality data.',
				enum: ['read', 'write'],
			},
			codespaces: {
				type: 'string',
				description:
					'The level of permission to grant the access token to create, edit, delete, and list Codespaces.',
				enum: ['read', 'write'],
			},
			contents: {
				type: 'string',
				description:
					'The level of permission to grant the access token for repository contents, commits, branches, downloads, releases, and merges.',
				enum: ['read', 'write'],
			},
			dependabot_secrets: {
				type: 'string',
				description:
					'The level of permission to grant the access token to manage Dependabot secrets.',
				enum: ['read', 'write'],
			},
			deployments: {
				type: 'string',
				description:
					'The level of permission to grant the access token for deployments and deployment statuses.',
				enum: ['read', 'write'],
			},
			discussions: {
				type: 'string',
				description:
					'The level of permission to grant the access token for discussions and related comments and labels.',
				enum: ['read', 'write'],
			},
			environments: {
				type: 'string',
				description:
					'The level of permission to grant the access token for managing repository environments.',
				enum: ['read', 'write'],
			},
			issues: {
				type: 'string',
				description:
					'The level of permission to grant the access token for issues and related comments, assignees, labels, and milestones.',
				enum: ['read', 'write'],
			},
			merge_queues: {
				type: 'string',
				description:
					'The level of permission to grant the access token to manage the merge queues for a repository.',
				enum: ['read', 'write'],
			},
			metadata: {
				type: 'string',
				description:
					'The level of permission to grant the access token to search repositories, list collaborators, and access repository metadata.',
				enum: ['read', 'write'],
			},
			packages: {
				type: 'string',
				description:
					'The level of permission to grant the access token for packages published to GitHub Packages.',
				enum: ['read', 'write'],
			},
			pages: {
				type: 'string',
				description:
					'The level of permission to grant the access token to retrieve Pages statuses, configuration, and builds, as well as create new builds.',
				enum: ['read', 'write'],
			},
			pull_requests: {
				type: 'string',
				description:
					'The level of permission to grant the access token for pull requests and related comments, assignees, labels, milestones, and merges.',
				enum: ['read', 'write'],
			},
			repository_custom_properties: {
				type: 'string',
				description:
					'The level of permission to grant the access token to view and edit custom properties for a repository, when allowed by the property.',
				enum: ['read', 'write'],
			},
			repository_hooks: {
				type: 'string',
				description:
					'The level of permission to grant the access token to manage the post-receive hooks for a repository.',
				enum: ['read', 'write'],
			},
			repository_projects: {
				type: 'string',
				description:
					'The level of permission to grant the access token to manage repository projects, columns, and cards.',
				enum: ['read', 'write', 'admin'],
			},
			secret_scanning_alerts: {
				type: 'string',
				description:
					'The level of permission to grant the access token to view and manage secret scanning alerts.',
				enum: ['read', 'write'],
			},
			secrets: {
				type: 'string',
				description:
					'The level of permission to grant the access token to manage repository secrets.',
				enum: ['read', 'write'],
			},
			security_events: {
				type: 'string',
				description:
					'The level of permission to grant the access token to view and manage security events like code scanning alerts.',
				enum: ['read', 'write'],
			},
			single_file: {
				type: 'string',
				description:
					'The level of permission to grant the access token to manage just a single file.',
				enum: ['read', 'write'],
			},
			statuses: {
				type: 'string',
				description:
					'The level of permission to grant the access token for commit statuses.',
				enum: ['read', 'write'],
			},
			vulnerability_alerts: {
				type: 'string',
				description:
					'The level of permission to grant the access token to manage Dependabot alerts.',
				enum: ['read', 'write'],
			},
			workflows: {
				type: 'string',
				description:
					'The level of permission to grant the access token to update GitHub Actions workflow files.',
				enum: ['write'],
			},
			custom_properties_for_organizations: {
				type: 'string',
				description:
					'The level of permission to grant the access token to view and edit custom properties for an organization, when allowed by the property.',
				enum: ['read', 'write'],
			},
			members: {
				type: 'string',
				description:
					'The level of permission to grant the access token for organization teams and members.',
				enum: ['read', 'write'],
			},
			organization_administration: {
				type: 'string',
				description:
					'The level of permission to grant the access token to manage access to an organization.',
				enum: ['read', 'write'],
			},
			organization_custom_roles: {
				type: 'string',
				description:
					'The level of permission to grant the access token for custom repository roles management.',
				enum: ['read', 'write'],
			},
			organization_custom_org_roles: {
				type: 'string',
				description:
					'The level of permission to grant the access token for custom organization roles management.',
				enum: ['read', 'write'],
			},
			organization_custom_properties: {
				type: 'string',
				description:
					'The level of permission to grant the access token for repository custom properties management at the organization level.',
				enum: ['read', 'write', 'admin'],
			},
			organization_copilot_seat_management: {
				type: 'string',
				description:
					'The level of permission to grant the access token for managing access to GitHub Copilot for members of an organization with a Copilot Business subscription. This property is in public preview and is subject to change.',
				enum: ['read', 'write'],
			},
			organization_copilot_agent_settings: {
				type: 'string',
				description:
					'The level of permission to grant the access token to view and manage Copilot cloud agent settings for an organization.',
				enum: ['read', 'write'],
			},
			organization_copilot_requests: {
				type: 'string',
				description:
					'The level of permission to grant the access token to make Copilot requests billed to the organization where the app is installed. This property is in public preview and is subject to change.',
				enum: ['read'],
			},
			organization_external_properties_for_repos: {
				type: 'string',
				description:
					'The level of permission to grant the access token for managing external custom properties for repositories in an organization.',
				enum: ['read', 'write', 'admin'],
			},
			organization_announcement_banners: {
				type: 'string',
				description:
					'The level of permission to grant the access token to view and manage announcement banners for an organization.',
				enum: ['read', 'write'],
			},
			organization_events: {
				type: 'string',
				description:
					'The level of permission to grant the access token to view events triggered by an activity in an organization.',
				enum: ['read'],
			},
			organization_hooks: {
				type: 'string',
				description:
					'The level of permission to grant the access token to manage the post-receive hooks for an organization.',
				enum: ['read', 'write'],
			},
			organization_personal_access_tokens: {
				type: 'string',
				description:
					'The level of permission to grant the access token for viewing and managing fine-grained personal access token requests to an organization.',
				enum: ['read', 'write'],
			},
			organization_personal_access_token_requests: {
				type: 'string',
				description:
					'The level of permission to grant the access token for viewing and managing fine-grained personal access tokens that have been approved by an organization.',
				enum: ['read', 'write'],
			},
			organization_plan: {
				type: 'string',
				description:
					"The level of permission to grant the access token for viewing an organization's plan.",
				enum: ['read'],
			},
			organization_projects: {
				type: 'string',
				description:
					'The level of permission to grant the access token to manage organization projects and projects public preview (where available).',
				enum: ['read', 'write', 'admin'],
			},
			organization_packages: {
				type: 'string',
				description:
					'The level of permission to grant the access token for organization packages published to GitHub Packages.',
				enum: ['read', 'write'],
			},
			organization_secrets: {
				type: 'string',
				description:
					'The level of permission to grant the access token to manage organization secrets.',
				enum: ['read', 'write'],
			},
			organization_self_hosted_runners: {
				type: 'string',
				description:
					'The level of permission to grant the access token to view and manage GitHub Actions self-hosted runners available to an organization.',
				enum: ['read', 'write'],
			},
			organization_user_blocking: {
				type: 'string',
				description:
					'The level of permission to grant the access token to view and manage users blocked by the organization.',
				enum: ['read', 'write'],
			},
			email_addresses: {
				type: 'string',
				description:
					'The level of permission to grant the access token to manage the email addresses belonging to a user.',
				enum: ['read', 'write'],
			},
			followers: {
				type: 'string',
				description:
					'The level of permission to grant the access token to manage the followers belonging to a user.',
				enum: ['read', 'write'],
			},
			git_ssh_keys: {
				type: 'string',
				description:
					'The level of permission to grant the access token to manage git SSH keys.',
				enum: ['read', 'write'],
			},
			gpg_keys: {
				type: 'string',
				description:
					'The level of permission to grant the access token to view and manage GPG keys belonging to a user.',
				enum: ['read', 'write'],
			},
			interaction_limits: {
				type: 'string',
				description:
					'The level of permission to grant the access token to view and manage interaction limits on a repository.',
				enum: ['read', 'write'],
			},
			profile: {
				type: 'string',
				description:
					'The level of permission to grant the access token to manage the profile settings belonging to a user.',
				enum: ['write'],
			},
			starring: {
				type: 'string',
				description:
					'The level of permission to grant the access token to list and manage repositories a user is starring.',
				enum: ['read', 'write'],
			},
			enterprise_custom_properties_for_organizations: {
				type: 'string',
				description:
					'The level of permission to grant the access token for organization custom properties management at the enterprise level.',
				enum: ['read', 'write', 'admin'],
			},
		},
	}),
	artifact: () => ({
		type: 'object',
		description: 'An artifact',
		required: [
			'id',
			'node_id',
			'name',
			'size_in_bytes',
			'url',
			'archive_download_url',
			'expired',
			'created_at',
			'expires_at',
			'updated_at',
		],
		properties: {
			id: { type: 'integer' },
			node_id: { type: 'string' },
			name: { type: 'string', description: 'The name of the artifact.' },
			size_in_bytes: {
				type: 'integer',
				description: 'The size in bytes of the artifact.',
			},
			url: { type: 'string' },
			archive_download_url: { type: 'string' },
			expired: {
				type: 'boolean',
				description: 'Whether or not the artifact has expired.',
			},
			created_at: { type: 'string', format: 'date-time', nullable: true },
			expires_at: { type: 'string', format: 'date-time', nullable: true },
			updated_at: { type: 'string', format: 'date-time', nullable: true },
			digest: {
				type: 'string',
				nullable: true,
				description:
					'The SHA256 digest of the artifact. This field will only be populated on artifacts uploaded with upload-artifact v4 or newer. For older versions, this field will be null.',
			},
			workflow_run: {
				type: 'object',
				nullable: true,
				properties: {
					id: { type: 'integer' },
					repository_id: { type: 'integer' },
					head_repository_id: { type: 'integer' },
					head_branch: { type: 'string' },
					head_sha: { type: 'string' },
				},
			},
		},
	}),
	'artifact-deployment-record': () => ({
		type: 'object',
		description: 'Artifact Metadata Deployment Record',
		properties: {
			id: { type: 'integer' },
			digest: { type: 'string' },
			logical_environment: { type: 'string' },
			physical_environment: { type: 'string' },
			cluster: { type: 'string' },
			deployment_name: { type: 'string' },
			tags: { type: 'object', additionalProperties: { type: 'string' } },
			runtime_risks: {
				type: 'array',
				description: 'A list of runtime risks associated with the deployment.',
				maxItems: 4,
				uniqueItems: true,
				items: {
					type: 'string',
					enum: [
						'critical-resource',
						'internet-exposed',
						'lateral-movement',
						'sensitive-data',
					],
				},
			},
			created_at: { type: 'string' },
			updated_at: { type: 'string' },
			attestation_id: {
				type: 'integer',
				nullable: true,
				description:
					'The ID of the provenance attestation associated with the deployment record.',
			},
		},
	}),
	'assigned-issue-event': () => ({
		type: 'object',
		description: 'Assigned Issue Event',
		required: [
			'id',
			'node_id',
			'url',
			'actor',
			'event',
			'commit_id',
			'commit_url',
			'created_at',
			'performed_via_github_app',
			'assignee',
			'assigner',
		],
		properties: {
			id: { type: 'integer' },
			node_id: { type: 'string' },
			url: { type: 'string' },
			actor: { $ref: 'simple-user' },
			event: { type: 'string' },
			commit_id: { type: 'string', nullable: true },
			commit_url: { type: 'string', nullable: true },
			created_at: { type: 'string' },
			performed_via_github_app: { $ref: 'integration' },
			assignee: { $ref: 'simple-user' },
			assigner: { $ref: 'simple-user' },
			intent: { $ref: 'nullable-issue-event-intent' },
		},
	}),
	'authentication-token': () => ({
		type: 'object',
		description: 'Authentication Token',
		required: ['token', 'expires_at'],
		properties: {
			token: {
				type: 'string',
				description: 'The token used for authentication',
			},
			expires_at: {
				type: 'string',
				format: 'date-time',
				description: 'The time this token expires',
			},
			permissions: { type: 'object' },
			repositories: {
				type: 'array',
				description: 'The repositories this token has access to',
				items: { $ref: 'repository' },
			},
			single_file: { type: 'string', nullable: true },
			repository_selection: {
				type: 'string',
				description:
					"Describe whether all repositories have been selected or there's a selection involved",
				enum: ['all', 'selected'],
			},
		},
	}),
	'author-association': () => ({
		type: 'string',
		description: 'How the author is associated with the repository.',
		enum: [
			'COLLABORATOR',
			'CONTRIBUTOR',
			'FIRST_TIMER',
			'FIRST_TIME_CONTRIBUTOR',
			'MANNEQUIN',
			'MEMBER',
			'NONE',
			'OWNER',
		],
	}),
	authorization: () => ({
		type: 'object',
		description:
			'The authorization for an OAuth app, GitHub App, or a Personal Access Token.',
		required: [
			'app',
			'id',
			'note',
			'note_url',
			'scopes',
			'token',
			'hashed_token',
			'token_last_eight',
			'fingerprint',
			'url',
			'created_at',
			'updated_at',
			'expires_at',
		],
		properties: {
			id: { type: 'integer', format: 'int64' },
			url: { type: 'string', format: 'uri' },
			scopes: {
				type: 'array',
				nullable: true,
				description: 'A list of scopes that this authorization is in.',
				items: { type: 'string' },
			},
			token: { type: 'string' },
			token_last_eight: { type: 'string', nullable: true },
			hashed_token: { type: 'string', nullable: true },
			app: {
				type: 'object',
				required: ['client_id', 'name', 'url'],
				properties: {
					client_id: { type: 'string' },
					name: { type: 'string' },
					url: { type: 'string', format: 'uri' },
				},
			},
			note: { type: 'string', nullable: true },
			note_url: { type: 'string', format: 'uri', nullable: true },
			updated_at: { type: 'string', format: 'date-time' },
			created_at: { type: 'string', format: 'date-time' },
			fingerprint: { type: 'string', nullable: true },
			user: { $ref: 'nullable-simple-user' },
			installation: { $ref: 'nullable-scoped-installation' },
			expires_at: { type: 'string', format: 'date-time', nullable: true },
		},
	}),
	'auto-merge': () => ({
		type: 'object',
		nullable: true,
		description: 'The status of auto merging a pull request.',
		required: ['enabled_by', 'merge_method', 'commit_title', 'commit_message'],
		properties: {
			enabled_by: { $ref: 'simple-user' },
			merge_method: {
				type: 'string',
				description: 'The merge method to use.',
				enum: ['merge', 'squash', 'rebase'],
			},
			commit_title: {
				type: 'string',
				description: 'Title for the merge commit message.',
			},
			commit_message: {
				type: 'string',
				description: 'Commit message for the merge commit.',
			},
		},
	}),
	autolink: () => ({
		type: 'object',
		description: 'An autolink reference.',
		required: ['id', 'key_prefix', 'url_template', 'is_alphanumeric'],
		properties: {
			id: { type: 'integer' },
			key_prefix: {
				type: 'string',
				description: 'The prefix of a key that is linkified.',
			},
			url_template: {
				type: 'string',
				description:
					'A template for the target URL that is generated if a key was found.',
			},
			is_alphanumeric: {
				type: 'boolean',
				description:
					'Whether this autolink reference matches alphanumeric characters. If false, this autolink reference only matches numeric characters.',
			},
			updated_at: { type: 'string', format: 'date-time', nullable: true },
		},
	}),
	'base-gist': () => ({
		type: 'object',
		description: 'Base Gist',
		required: [
			'id',
			'node_id',
			'url',
			'forks_url',
			'commits_url',
			'git_pull_url',
			'git_push_url',
			'html_url',
			'comments_url',
			'public',
			'description',
			'comments',
			'user',
			'files',
			'created_at',
			'updated_at',
		],
		properties: {
			url: { type: 'string', format: 'uri' },
			forks_url: { type: 'string', format: 'uri' },
			commits_url: { type: 'string', format: 'uri' },
			id: { type: 'string' },
			node_id: { type: 'string' },
			git_pull_url: { type: 'string', format: 'uri' },
			git_push_url: { type: 'string', format: 'uri' },
			html_url: { type: 'string', format: 'uri' },
			files: {
				type: 'object',
				additionalProperties: {
					type: 'object',
					properties: {
						filename: { type: 'string' },
						type: { type: 'string' },
						language: { type: 'string' },
						raw_url: { type: 'string' },
						size: { type: 'integer' },
						encoding: {
							type: 'string',
							description:
								'The encoding used for `content`. Currently, `"utf-8"` and `"base64"` are supported.',
						},
					},
				},
			},
			public: { type: 'boolean' },
			created_at: { type: 'string', format: 'date-time' },
			updated_at: { type: 'string', format: 'date-time' },
			description: { type: 'string', nullable: true },
			comments: { type: 'integer' },
			comments_enabled: { type: 'boolean' },
			user: { $ref: 'nullable-simple-user' },
			comments_url: { type: 'string', format: 'uri' },
			owner: { $ref: 'simple-user' },
			truncated: { type: 'boolean' },
			forks: { type: 'array', items: {} },
			history: { type: 'array', items: {} },
		},
	}),
	'billing-ai-credit-usage-report-org': () => ({
		type: 'object',
		required: ['timePeriod', 'organization', 'usageItems'],
		properties: {
			timePeriod: {
				type: 'object',
				required: ['year'],
				properties: {
					year: {
						type: 'integer',
						description: 'The year for the usage report.',
					},
					month: {
						type: 'integer',
						description: 'The month for the usage report.',
					},
					day: {
						type: 'integer',
						description: 'The day for the usage report.',
					},
				},
			},
			organization: {
				type: 'string',
				description: 'The unique identifier of the organization.',
			},
			user: {
				type: 'string',
				description: 'The name of the user for the usage report.',
			},
			product: {
				type: 'string',
				description: 'The product for the usage report.',
			},
			model: { type: 'string', description: 'The model for the usage report.' },
			usageItems: {
				type: 'array',
				items: {
					type: 'object',
					required: [
						'product',
						'sku',
						'model',
						'unitType',
						'pricePerUnit',
						'grossQuantity',
						'grossAmount',
						'discountQuantity',
						'discountAmount',
						'netQuantity',
						'netAmount',
					],
					properties: {
						product: { type: 'string', description: 'Product name.' },
						sku: { type: 'string', description: 'SKU name.' },
						model: { type: 'string', description: 'Model name.' },
						unitType: {
							type: 'string',
							description: 'Unit type of the usage line item.',
						},
						pricePerUnit: {
							type: 'number',
							description: 'Price per unit of the usage line item.',
						},
						grossQuantity: {
							type: 'number',
							description: 'Gross quantity of the usage line item.',
						},
						grossAmount: {
							type: 'number',
							description: 'Gross amount of the usage line item.',
						},
						discountQuantity: {
							type: 'number',
							description: 'Discount quantity of the usage line item.',
						},
						discountAmount: {
							type: 'number',
							description: 'Discount amount of the usage line item.',
						},
						netQuantity: {
							type: 'number',
							description: 'Net quantity of the usage line item.',
						},
						netAmount: {
							type: 'number',
							description: 'Net amount of the usage line item.',
						},
						tokenInput: {
							type: 'integer',
							format: 'int64',
							description:
								'Raw input tokens, without pricing or discount adjustments.',
							minimum: 0,
						},
						tokenOutput: {
							type: 'integer',
							format: 'int64',
							description:
								'Raw output tokens, without pricing or discount adjustments.',
							minimum: 0,
						},
						tokenImageInput: {
							type: 'integer',
							format: 'int64',
							description:
								'Raw image input tokens, without pricing or discount adjustments.',
							minimum: 0,
						},
						tokenImageOutput: {
							type: 'integer',
							format: 'int64',
							description:
								'Raw image output tokens, without pricing or discount adjustments.',
							minimum: 0,
						},
						tokenCacheRead: {
							type: 'integer',
							format: 'int64',
							description:
								'Raw cache read tokens, without pricing or discount adjustments.',
							minimum: 0,
						},
						tokenCacheWrite: {
							type: 'integer',
							format: 'int64',
							description:
								'Raw cache creation tokens, excluding extended cache creation.',
							minimum: 0,
						},
					},
				},
			},
		},
	}),
	'billing-ai-credit-usage-report-user': () => ({
		type: 'object',
		required: ['timePeriod', 'user', 'usageItems'],
		properties: {
			timePeriod: {
				type: 'object',
				required: ['year'],
				properties: {
					year: {
						type: 'integer',
						description: 'The year for the usage report.',
					},
					month: {
						type: 'integer',
						description: 'The month for the usage report.',
					},
					day: {
						type: 'integer',
						description: 'The day for the usage report.',
					},
				},
			},
			user: {
				type: 'string',
				description: 'The unique identifier of the user.',
			},
			product: {
				type: 'string',
				description: 'The product for the usage report.',
			},
			model: { type: 'string', description: 'The model for the usage report.' },
			usageItems: {
				type: 'array',
				items: {
					type: 'object',
					required: [
						'product',
						'sku',
						'model',
						'unitType',
						'pricePerUnit',
						'grossQuantity',
						'grossAmount',
						'discountQuantity',
						'discountAmount',
						'netQuantity',
						'netAmount',
					],
					properties: {
						product: { type: 'string', description: 'Product name.' },
						sku: { type: 'string', description: 'SKU name.' },
						model: { type: 'string', description: 'Model name.' },
						unitType: {
							type: 'string',
							description: 'Unit type of the usage line item.',
						},
						pricePerUnit: {
							type: 'number',
							description: 'Price per unit of the usage line item.',
						},
						grossQuantity: {
							type: 'number',
							description: 'Gross quantity of the usage line item.',
						},
						grossAmount: {
							type: 'number',
							description: 'Gross amount of the usage line item.',
						},
						discountQuantity: {
							type: 'number',
							description: 'Discount quantity of the usage line item.',
						},
						discountAmount: {
							type: 'number',
							description: 'Discount amount of the usage line item.',
						},
						netQuantity: {
							type: 'number',
							description: 'Net quantity of the usage line item.',
						},
						netAmount: {
							type: 'number',
							description: 'Net amount of the usage line item.',
						},
						tokenInput: {
							type: 'integer',
							format: 'int64',
							description:
								'Raw input tokens, without pricing or discount adjustments.',
							minimum: 0,
						},
						tokenOutput: {
							type: 'integer',
							format: 'int64',
							description:
								'Raw output tokens, without pricing or discount adjustments.',
							minimum: 0,
						},
						tokenImageInput: {
							type: 'integer',
							format: 'int64',
							description:
								'Raw image input tokens, without pricing or discount adjustments.',
							minimum: 0,
						},
						tokenImageOutput: {
							type: 'integer',
							format: 'int64',
							description:
								'Raw image output tokens, without pricing or discount adjustments.',
							minimum: 0,
						},
						tokenCacheRead: {
							type: 'integer',
							format: 'int64',
							description:
								'Raw cache read tokens, without pricing or discount adjustments.',
							minimum: 0,
						},
						tokenCacheWrite: {
							type: 'integer',
							format: 'int64',
							description:
								'Raw cache creation tokens, excluding extended cache creation.',
							minimum: 0,
						},
					},
				},
			},
		},
	}),
	'billing-premium-request-usage-report-org': () => ({
		type: 'object',
		required: ['timePeriod', 'organization', 'usageItems'],
		properties: {
			timePeriod: {
				type: 'object',
				required: ['year'],
				properties: {
					year: {
						type: 'integer',
						description: 'The year for the usage report.',
					},
					month: {
						type: 'integer',
						description: 'The month for the usage report.',
					},
					day: {
						type: 'integer',
						description: 'The day for the usage report.',
					},
				},
			},
			organization: {
				type: 'string',
				description: 'The unique identifier of the organization.',
			},
			user: {
				type: 'string',
				description: 'The name of the user for the usage report.',
			},
			product: {
				type: 'string',
				description: 'The product for the usage report.',
			},
			model: { type: 'string', description: 'The model for the usage report.' },
			usageItems: {
				type: 'array',
				items: {
					type: 'object',
					required: [
						'product',
						'sku',
						'model',
						'unitType',
						'pricePerUnit',
						'grossQuantity',
						'grossAmount',
						'discountQuantity',
						'discountAmount',
						'netQuantity',
						'netAmount',
					],
					properties: {
						product: { type: 'string', description: 'Product name.' },
						sku: { type: 'string', description: 'SKU name.' },
						model: { type: 'string', description: 'Model name.' },
						unitType: {
							type: 'string',
							description: 'Unit type of the usage line item.',
						},
						pricePerUnit: {
							type: 'number',
							description: 'Price per unit of the usage line item.',
						},
						grossQuantity: {
							type: 'number',
							description: 'Gross quantity of the usage line item.',
						},
						grossAmount: {
							type: 'number',
							description: 'Gross amount of the usage line item.',
						},
						discountQuantity: {
							type: 'number',
							description: 'Discount quantity of the usage line item.',
						},
						discountAmount: {
							type: 'number',
							description: 'Discount amount of the usage line item.',
						},
						netQuantity: {
							type: 'number',
							description: 'Net quantity of the usage line item.',
						},
						netAmount: {
							type: 'number',
							description: 'Net amount of the usage line item.',
						},
					},
				},
			},
		},
	}),
	'billing-premium-request-usage-report-user': () => ({
		type: 'object',
		required: ['timePeriod', 'user', 'usageItems'],
		properties: {
			timePeriod: {
				type: 'object',
				required: ['year'],
				properties: {
					year: {
						type: 'integer',
						description: 'The year for the usage report.',
					},
					month: {
						type: 'integer',
						description: 'The month for the usage report.',
					},
					day: {
						type: 'integer',
						description: 'The day for the usage report.',
					},
				},
			},
			user: {
				type: 'string',
				description: 'The unique identifier of the user.',
			},
			product: {
				type: 'string',
				description: 'The product for the usage report.',
			},
			model: { type: 'string', description: 'The model for the usage report.' },
			usageItems: {
				type: 'array',
				items: {
					type: 'object',
					required: [
						'product',
						'sku',
						'model',
						'unitType',
						'pricePerUnit',
						'grossQuantity',
						'grossAmount',
						'discountQuantity',
						'discountAmount',
						'netQuantity',
						'netAmount',
					],
					properties: {
						product: { type: 'string', description: 'Product name.' },
						sku: { type: 'string', description: 'SKU name.' },
						model: { type: 'string', description: 'Model name.' },
						unitType: {
							type: 'string',
							description: 'Unit type of the usage line item.',
						},
						pricePerUnit: {
							type: 'number',
							description: 'Price per unit of the usage line item.',
						},
						grossQuantity: {
							type: 'number',
							description: 'Gross quantity of the usage line item.',
						},
						grossAmount: {
							type: 'number',
							description: 'Gross amount of the usage line item.',
						},
						discountQuantity: {
							type: 'number',
							description: 'Discount quantity of the usage line item.',
						},
						discountAmount: {
							type: 'number',
							description: 'Discount amount of the usage line item.',
						},
						netQuantity: {
							type: 'number',
							description: 'Net quantity of the usage line item.',
						},
						netAmount: {
							type: 'number',
							description: 'Net amount of the usage line item.',
						},
					},
				},
			},
		},
	}),
	'billing-usage-report': () => ({
		type: 'object',
		properties: {
			usageItems: {
				type: 'array',
				items: {
					type: 'object',
					required: [
						'date',
						'product',
						'sku',
						'quantity',
						'unitType',
						'pricePerUnit',
						'grossAmount',
						'discountAmount',
						'netAmount',
						'organizationName',
					],
					properties: {
						date: {
							type: 'string',
							description: 'Date of the usage line item.',
						},
						product: { type: 'string', description: 'Product name.' },
						sku: { type: 'string', description: 'SKU name.' },
						quantity: {
							type: 'integer',
							description: 'Quantity of the usage line item.',
						},
						unitType: {
							type: 'string',
							description: 'Unit type of the usage line item.',
						},
						pricePerUnit: {
							type: 'number',
							description: 'Price per unit of the usage line item.',
						},
						grossAmount: {
							type: 'number',
							description: 'Gross amount of the usage line item.',
						},
						discountAmount: {
							type: 'number',
							description: 'Discount amount of the usage line item.',
						},
						netAmount: {
							type: 'number',
							description: 'Net amount of the usage line item.',
						},
						organizationName: {
							type: 'string',
							description: 'Name of the organization.',
						},
						repositoryName: {
							type: 'string',
							description: 'Name of the repository.',
						},
					},
				},
			},
		},
	}),
	'billing-usage-report-user': () => ({
		type: 'object',
		properties: {
			usageItems: {
				type: 'array',
				items: {
					type: 'object',
					required: [
						'date',
						'product',
						'sku',
						'quantity',
						'unitType',
						'pricePerUnit',
						'grossAmount',
						'discountAmount',
						'netAmount',
					],
					properties: {
						date: {
							type: 'string',
							description: 'Date of the usage line item.',
						},
						product: { type: 'string', description: 'Product name.' },
						sku: { type: 'string', description: 'SKU name.' },
						quantity: {
							type: 'integer',
							description: 'Quantity of the usage line item.',
						},
						unitType: {
							type: 'string',
							description: 'Unit type of the usage line item.',
						},
						pricePerUnit: {
							type: 'number',
							description: 'Price per unit of the usage line item.',
						},
						grossAmount: {
							type: 'number',
							description: 'Gross amount of the usage line item.',
						},
						discountAmount: {
							type: 'number',
							description: 'Discount amount of the usage line item.',
						},
						netAmount: {
							type: 'number',
							description: 'Net amount of the usage line item.',
						},
						repositoryName: {
							type: 'string',
							description: 'Name of the repository.',
						},
					},
				},
			},
		},
	}),
	'billing-usage-summary-report-org': () => ({
		type: 'object',
		required: ['timePeriod', 'organization', 'usageItems'],
		properties: {
			timePeriod: {
				type: 'object',
				required: ['year'],
				properties: {
					year: {
						type: 'integer',
						description: 'The year for the usage report.',
					},
					month: {
						type: 'integer',
						description: 'The month for the usage report.',
					},
					day: {
						type: 'integer',
						description: 'The day for the usage report.',
					},
				},
			},
			organization: {
				type: 'string',
				description: 'The unique identifier of the organization.',
			},
			repository: {
				type: 'string',
				description: 'The name of the repository for the usage report.',
			},
			product: {
				type: 'string',
				description: 'The product for the usage report.',
			},
			sku: { type: 'string', description: 'The SKU for the usage report.' },
			usageItems: {
				type: 'array',
				items: {
					type: 'object',
					required: [
						'product',
						'sku',
						'unitType',
						'pricePerUnit',
						'grossQuantity',
						'grossAmount',
						'discountQuantity',
						'discountAmount',
						'netQuantity',
						'netAmount',
					],
					properties: {
						product: { type: 'string', description: 'Product name.' },
						sku: { type: 'string', description: 'SKU name.' },
						unitType: {
							type: 'string',
							description: 'Unit type of the usage line item.',
						},
						pricePerUnit: {
							type: 'number',
							description: 'Price per unit of the usage line item.',
						},
						grossQuantity: {
							type: 'number',
							description: 'Gross quantity of the usage line item.',
						},
						grossAmount: {
							type: 'number',
							description: 'Gross amount of the usage line item.',
						},
						discountQuantity: {
							type: 'number',
							description: 'Discount quantity of the usage line item.',
						},
						discountAmount: {
							type: 'number',
							description: 'Discount amount of the usage line item.',
						},
						netQuantity: {
							type: 'number',
							description: 'Net quantity of the usage line item.',
						},
						netAmount: {
							type: 'number',
							description: 'Net amount of the usage line item.',
						},
					},
				},
			},
		},
	}),
	'billing-usage-summary-report-user': () => ({
		type: 'object',
		required: ['timePeriod', 'user', 'usageItems'],
		properties: {
			timePeriod: {
				type: 'object',
				required: ['year'],
				properties: {
					year: {
						type: 'integer',
						description: 'The year for the usage report.',
					},
					month: {
						type: 'integer',
						description: 'The month for the usage report.',
					},
					day: {
						type: 'integer',
						description: 'The day for the usage report.',
					},
				},
			},
			user: {
				type: 'string',
				description: 'The unique identifier of the user.',
			},
			repository: {
				type: 'string',
				description: 'The name of the repository for the usage report.',
			},
			product: {
				type: 'string',
				description: 'The product for the usage report.',
			},
			sku: { type: 'string', description: 'The SKU for the usage report.' },
			usageItems: {
				type: 'array',
				items: {
					type: 'object',
					required: [
						'product',
						'sku',
						'unitType',
						'pricePerUnit',
						'grossQuantity',
						'grossAmount',
						'discountQuantity',
						'discountAmount',
						'netQuantity',
						'netAmount',
					],
					properties: {
						product: { type: 'string', description: 'Product name.' },
						sku: { type: 'string', description: 'SKU name.' },
						unitType: {
							type: 'string',
							description: 'Unit type of the usage line item.',
						},
						pricePerUnit: {
							type: 'number',
							description: 'Price per unit of the usage line item.',
						},
						grossQuantity: {
							type: 'number',
							description: 'Gross quantity of the usage line item.',
						},
						grossAmount: {
							type: 'number',
							description: 'Gross amount of the usage line item.',
						},
						discountQuantity: {
							type: 'number',
							description: 'Discount quantity of the usage line item.',
						},
						discountAmount: {
							type: 'number',
							description: 'Discount amount of the usage line item.',
						},
						netQuantity: {
							type: 'number',
							description: 'Net quantity of the usage line item.',
						},
						netAmount: {
							type: 'number',
							description: 'Net amount of the usage line item.',
						},
					},
				},
			},
		},
	}),
	blob: () => ({
		type: 'object',
		description: 'Blob',
		required: ['sha', 'url', 'node_id', 'size', 'content', 'encoding'],
		properties: {
			content: { type: 'string' },
			encoding: { type: 'string' },
			url: { type: 'string', format: 'uri' },
			sha: { type: 'string' },
			size: { type: 'integer', nullable: true },
			node_id: { type: 'string' },
			highlighted_content: { type: 'string' },
		},
	}),
	'blocked-by-added-issue-event': () => ({
		type: 'object',
		description: 'Blocked-by Added Issue Event',
		required: [
			'blocked_by',
			'id',
			'node_id',
			'url',
			'actor',
			'event',
			'commit_id',
			'commit_url',
			'created_at',
			'performed_via_github_app',
		],
		properties: {
			id: { type: 'integer' },
			node_id: { type: 'string' },
			url: { type: 'string' },
			actor: { $ref: 'simple-user' },
			event: { type: 'string' },
			commit_id: { type: 'string', nullable: true },
			commit_url: { type: 'string', nullable: true },
			created_at: { type: 'string' },
			performed_via_github_app: { $ref: 'nullable-integration' },
			blocked_by: { $ref: 'nullable-issue-reference' },
		},
	}),
	'blocked-by-removed-issue-event': () => ({
		type: 'object',
		description: 'Blocked-by Removed Issue Event',
		required: [
			'blocked_by',
			'id',
			'node_id',
			'url',
			'actor',
			'event',
			'commit_id',
			'commit_url',
			'created_at',
			'performed_via_github_app',
		],
		properties: {
			id: { type: 'integer' },
			node_id: { type: 'string' },
			url: { type: 'string' },
			actor: { $ref: 'simple-user' },
			event: { type: 'string' },
			commit_id: { type: 'string', nullable: true },
			commit_url: { type: 'string', nullable: true },
			created_at: { type: 'string' },
			performed_via_github_app: { $ref: 'nullable-integration' },
			blocked_by: { $ref: 'nullable-issue-reference' },
		},
	}),
	'blocking-added-issue-event': () => ({
		type: 'object',
		description: 'Blocking Added Issue Event',
		required: [
			'blocking',
			'id',
			'node_id',
			'url',
			'actor',
			'event',
			'commit_id',
			'commit_url',
			'created_at',
			'performed_via_github_app',
		],
		properties: {
			id: { type: 'integer' },
			node_id: { type: 'string' },
			url: { type: 'string' },
			actor: { $ref: 'simple-user' },
			event: { type: 'string' },
			commit_id: { type: 'string', nullable: true },
			commit_url: { type: 'string', nullable: true },
			created_at: { type: 'string' },
			performed_via_github_app: { $ref: 'nullable-integration' },
			blocking: { $ref: 'nullable-issue-reference' },
		},
	}),
	'blocking-removed-issue-event': () => ({
		type: 'object',
		description: 'Blocking Removed Issue Event',
		required: [
			'blocking',
			'id',
			'node_id',
			'url',
			'actor',
			'event',
			'commit_id',
			'commit_url',
			'created_at',
			'performed_via_github_app',
		],
		properties: {
			id: { type: 'integer' },
			node_id: { type: 'string' },
			url: { type: 'string' },
			actor: { $ref: 'simple-user' },
			event: { type: 'string' },
			commit_id: { type: 'string', nullable: true },
			commit_url: { type: 'string', nullable: true },
			created_at: { type: 'string' },
			performed_via_github_app: { $ref: 'nullable-integration' },
			blocking: { $ref: 'nullable-issue-reference' },
		},
	}),
	'branch-protection': () => ({
		type: 'object',
		description: 'Branch Protection',
		properties: {
			url: { type: 'string' },
			enabled: { type: 'boolean' },
			required_status_checks: {
				$ref: 'protected-branch-required-status-check',
			},
			enforce_admins: { $ref: 'protected-branch-admin-enforced' },
			required_pull_request_reviews: {
				$ref: 'protected-branch-pull-request-review',
			},
			restrictions: { $ref: 'branch-restriction-policy' },
			required_linear_history: {
				type: 'object',
				properties: { enabled: { type: 'boolean' } },
			},
			allow_force_pushes: {
				type: 'object',
				properties: { enabled: { type: 'boolean' } },
			},
			allow_deletions: {
				type: 'object',
				properties: { enabled: { type: 'boolean' } },
			},
			block_creations: {
				type: 'object',
				properties: { enabled: { type: 'boolean' } },
			},
			required_conversation_resolution: {
				type: 'object',
				properties: { enabled: { type: 'boolean' } },
			},
			name: { type: 'string' },
			protection_url: { type: 'string' },
			required_signatures: {
				type: 'object',
				required: ['url', 'enabled'],
				properties: {
					url: { type: 'string', format: 'uri' },
					enabled: { type: 'boolean' },
				},
			},
			lock_branch: {
				type: 'object',
				description:
					'Whether to set the branch as read-only. If this is true, users will not be able to push to the branch.',
				properties: { enabled: { type: 'boolean' } },
			},
			allow_fork_syncing: {
				type: 'object',
				description:
					'Whether users can pull changes from upstream when the branch is locked. Set to `true` to allow fork syncing. Set to `false` to prevent fork syncing.',
				properties: { enabled: { type: 'boolean' } },
			},
		},
	}),
	'branch-restriction-policy': () => ({
		type: 'object',
		description: 'Branch Restriction Policy',
		required: [
			'url',
			'users_url',
			'teams_url',
			'apps_url',
			'users',
			'teams',
			'apps',
		],
		properties: {
			url: { type: 'string', format: 'uri' },
			users_url: { type: 'string', format: 'uri' },
			teams_url: { type: 'string', format: 'uri' },
			apps_url: { type: 'string', format: 'uri' },
			users: {
				type: 'array',
				items: {
					type: 'object',
					properties: {
						login: { type: 'string' },
						id: { type: 'integer', format: 'int64' },
						node_id: { type: 'string' },
						avatar_url: { type: 'string' },
						gravatar_id: { type: 'string' },
						url: { type: 'string' },
						html_url: { type: 'string' },
						followers_url: { type: 'string' },
						following_url: { type: 'string' },
						gists_url: { type: 'string' },
						starred_url: { type: 'string' },
						subscriptions_url: { type: 'string' },
						organizations_url: { type: 'string' },
						repos_url: { type: 'string' },
						events_url: { type: 'string' },
						received_events_url: { type: 'string' },
						type: { type: 'string' },
						site_admin: { type: 'boolean' },
						user_view_type: { type: 'string' },
					},
				},
			},
			teams: { type: 'array', items: { $ref: 'team' } },
			apps: {
				type: 'array',
				items: {
					type: 'object',
					properties: {
						id: { type: 'integer' },
						slug: { type: 'string' },
						node_id: { type: 'string' },
						owner: {
							type: 'object',
							properties: {
								login: { type: 'string' },
								id: { type: 'integer' },
								node_id: { type: 'string' },
								url: { type: 'string' },
								repos_url: { type: 'string' },
								events_url: { type: 'string' },
								hooks_url: { type: 'string' },
								issues_url: { type: 'string' },
								members_url: { type: 'string' },
								public_members_url: { type: 'string' },
								avatar_url: { type: 'string' },
								description: { type: 'string' },
								gravatar_id: { type: 'string' },
								html_url: { type: 'string' },
								followers_url: { type: 'string' },
								following_url: { type: 'string' },
								gists_url: { type: 'string' },
								starred_url: { type: 'string' },
								subscriptions_url: { type: 'string' },
								organizations_url: { type: 'string' },
								received_events_url: { type: 'string' },
								type: { type: 'string' },
								site_admin: { type: 'boolean' },
								user_view_type: { type: 'string' },
							},
						},
						name: { type: 'string' },
						client_id: { type: 'string' },
						description: { type: 'string' },
						external_url: { type: 'string' },
						html_url: { type: 'string' },
						created_at: { type: 'string' },
						updated_at: { type: 'string' },
						permissions: {
							type: 'object',
							properties: {
								metadata: { type: 'string' },
								contents: { type: 'string' },
								issues: { type: 'string' },
								single_file: { type: 'string' },
							},
						},
						events: { type: 'array', items: { type: 'string' } },
					},
				},
			},
		},
	}),
	'branch-short': () => ({
		type: 'object',
		description: 'Branch Short',
		required: ['name', 'commit', 'protected'],
		properties: {
			name: { type: 'string' },
			commit: {
				type: 'object',
				required: ['sha', 'url'],
				properties: { sha: { type: 'string' }, url: { type: 'string' } },
			},
			protected: { type: 'boolean' },
		},
	}),
	'branch-with-protection': () => ({
		type: 'object',
		description: 'Branch With Protection',
		required: [
			'name',
			'commit',
			'_links',
			'protection',
			'protected',
			'protection_url',
		],
		properties: {
			name: { type: 'string' },
			commit: { $ref: 'commit' },
			_links: {
				type: 'object',
				required: ['html', 'self'],
				properties: {
					html: { type: 'string' },
					self: { type: 'string', format: 'uri' },
				},
			},
			protected: { type: 'boolean' },
			protection: { $ref: 'branch-protection' },
			protection_url: { type: 'string', format: 'uri' },
			pattern: { type: 'string' },
			required_approving_review_count: { type: 'integer' },
		},
	}),
	budget: () => ({
		type: 'object',
		required: [
			'id',
			'budget_type',
			'budget_product_sku',
			'budget_scope',
			'budget_amount',
			'prevent_further_usage',
			'budget_alerting',
		],
		properties: {
			id: {
				type: 'string',
				description: 'The unique identifier for the budget',
			},
			budget_type: {
				description: 'The type of pricing for the budget',
				oneOf: [
					{ type: 'string', enum: ['SkuPricing'] },
					{ type: 'string', enum: ['ProductPricing'] },
				],
			},
			budget_amount: {
				type: 'integer',
				description:
					'The budget amount limit in whole dollars. For license-based products, this represents the number of licenses.',
			},
			prevent_further_usage: {
				type: 'boolean',
				description: 'The type of limit enforcement for the budget',
			},
			budget_scope: {
				type: 'string',
				description: 'The scope of the budget',
				enum: [
					'enterprise',
					'organization',
					'repository',
					'cost_center',
					'multi_user_customer',
					'multi_user_cost_center',
					'user',
				],
			},
			budget_entity_name: {
				type: 'string',
				description:
					'The name of the entity for the budget (enterprise does not require a name).',
			},
			user: {
				type: 'string',
				description:
					'The user login when the budget is scoped to a single user (`user` scope).',
			},
			consumed_amount: {
				type: 'number',
				description:
					'The amount consumed for a user-scoped budget, or for a multi-user budget when filtering by user.',
			},
			budget_product_sku: {
				type: 'string',
				description: 'A single product or sku to apply the budget to.',
			},
			budget_alerting: {
				type: 'object',
				required: ['will_alert', 'alert_recipients'],
				properties: {
					will_alert: {
						type: 'boolean',
						description:
							'Whether alerts are enabled for this budget. Ignored for user-scope as alerting is disabled for them.',
					},
					alert_recipients: {
						type: 'array',
						description:
							'Array of user login names who will receive alerts. Ignored for user-scope as alerting is disabled for them.',
						items: { type: 'string' },
					},
				},
			},
			expires_at: {
				type: 'string',
				format: 'date',
				description:
					'The date the budget will expire in `YYYY-MM-DD` format. Only dates in the future are accepted. If not provided, the budget will not expire. Only supported for budgets with `budget_scope` of `user`',
			},
		},
	}),
	'campaign-state': () => ({
		type: 'string',
		description: 'Indicates whether a campaign is open or closed',
		enum: ['open', 'closed'],
	}),
	'campaign-summary': () => ({
		type: 'object',
		description: 'The campaign metadata and alert stats.',
		required: [
			'number',
			'created_at',
			'updated_at',
			'description',
			'managers',
			'ends_at',
			'state',
			'contact_link',
		],
		properties: {
			number: {
				type: 'integer',
				description: 'The number of the newly created campaign',
			},
			created_at: {
				type: 'string',
				format: 'date-time',
				description:
					"The date and time the campaign was created, in ISO 8601 format':' YYYY-MM-DDTHH:MM:SSZ.",
			},
			updated_at: {
				type: 'string',
				format: 'date-time',
				description:
					"The date and time the campaign was last updated, in ISO 8601 format':' YYYY-MM-DDTHH:MM:SSZ.",
			},
			name: { type: 'string', description: 'The campaign name' },
			description: { type: 'string', description: 'The campaign description' },
			managers: {
				type: 'array',
				description: 'The campaign managers',
				items: { $ref: 'simple-user' },
			},
			team_managers: {
				type: 'array',
				description: 'The campaign team managers',
				items: { $ref: 'team' },
			},
			published_at: {
				type: 'string',
				format: 'date-time',
				description:
					"The date and time the campaign was published, in ISO 8601 format':' YYYY-MM-DDTHH:MM:SSZ.",
			},
			ends_at: {
				type: 'string',
				format: 'date-time',
				description:
					"The date and time the campaign has ended, in ISO 8601 format':' YYYY-MM-DDTHH:MM:SSZ.",
			},
			closed_at: {
				type: 'string',
				format: 'date-time',
				nullable: true,
				description:
					"The date and time the campaign was closed, in ISO 8601 format':' YYYY-MM-DDTHH:MM:SSZ. Will be null if the campaign is still open.",
			},
			state: { $ref: 'campaign-state' },
			contact_link: {
				type: 'string',
				format: 'uri',
				nullable: true,
				description: 'The contact link of the campaign.',
			},
			alert_stats: {
				type: 'object',
				required: ['open_count', 'closed_count', 'in_progress_count'],
				additionalProperties: false,
				properties: {
					open_count: {
						type: 'integer',
						description: 'The number of open alerts',
					},
					closed_count: {
						type: 'integer',
						description: 'The number of closed alerts',
					},
					in_progress_count: {
						type: 'integer',
						description: 'The number of in-progress alerts',
					},
				},
			},
		},
	}),
	'check-annotation': () => ({
		type: 'object',
		description: 'Check Annotation',
		required: [
			'path',
			'blob_href',
			'start_line',
			'end_line',
			'start_column',
			'end_column',
			'annotation_level',
			'title',
			'message',
			'raw_details',
		],
		properties: {
			path: { type: 'string' },
			start_line: { type: 'integer' },
			end_line: { type: 'integer' },
			start_column: { type: 'integer', nullable: true },
			end_column: { type: 'integer', nullable: true },
			annotation_level: { type: 'string', nullable: true },
			title: { type: 'string', nullable: true },
			message: { type: 'string', nullable: true },
			raw_details: { type: 'string', nullable: true },
			blob_href: { type: 'string' },
		},
	}),
	'check-automated-security-fixes': () => ({
		type: 'object',
		description: 'Check Dependabot security updates',
		required: ['enabled', 'paused'],
		properties: {
			enabled: {
				type: 'boolean',
				description:
					'Whether Dependabot security updates are enabled for the repository.',
			},
			paused: {
				type: 'boolean',
				description:
					'Whether Dependabot security updates are paused for the repository.',
			},
		},
	}),
	'check-immutable-releases': () => ({
		type: 'object',
		description: 'Check immutable releases',
		required: ['enabled', 'enforced_by_owner'],
		properties: {
			enabled: {
				type: 'boolean',
				description:
					'Whether immutable releases are enabled for the repository.',
			},
			enforced_by_owner: {
				type: 'boolean',
				description:
					'Whether immutable releases are enforced by the repository owner.',
			},
		},
	}),
	'check-run': () => ({
		type: 'object',
		description: 'A check performed on the code of a given code change',
		required: [
			'id',
			'node_id',
			'head_sha',
			'name',
			'url',
			'html_url',
			'details_url',
			'status',
			'conclusion',
			'started_at',
			'completed_at',
			'external_id',
			'check_suite',
			'output',
			'app',
			'pull_requests',
		],
		properties: {
			id: {
				type: 'integer',
				format: 'int64',
				description: 'The id of the check.',
			},
			head_sha: {
				type: 'string',
				description: 'The SHA of the commit that is being checked.',
			},
			node_id: { type: 'string' },
			external_id: { type: 'string', nullable: true },
			url: { type: 'string' },
			html_url: { type: 'string', nullable: true },
			details_url: { type: 'string', nullable: true },
			status: {
				type: 'string',
				description:
					'The phase of the lifecycle that the check is currently in. Statuses of waiting, requested, and pending are reserved for GitHub Actions check runs.',
				enum: [
					'queued',
					'in_progress',
					'completed',
					'waiting',
					'requested',
					'pending',
				],
			},
			conclusion: {
				type: 'string',
				nullable: true,
				enum: [
					'success',
					'failure',
					'neutral',
					'cancelled',
					'skipped',
					'timed_out',
					'action_required',
				],
			},
			started_at: { type: 'string', format: 'date-time', nullable: true },
			completed_at: { type: 'string', format: 'date-time', nullable: true },
			output: {
				type: 'object',
				required: [
					'title',
					'summary',
					'text',
					'annotations_count',
					'annotations_url',
				],
				properties: {
					title: { type: 'string', nullable: true },
					summary: { type: 'string', nullable: true },
					text: { type: 'string', nullable: true },
					annotations_count: { type: 'integer' },
					annotations_url: { type: 'string', format: 'uri' },
				},
			},
			name: { type: 'string', description: 'The name of the check.' },
			check_suite: {
				type: 'object',
				nullable: true,
				required: ['id'],
				properties: { id: { type: 'integer' } },
			},
			app: { $ref: 'nullable-integration' },
			pull_requests: {
				type: 'array',
				description:
					'Pull requests that are open with a `head_sha` or `head_branch` that matches the check. The returned pull requests do not necessarily indicate pull requests that triggered the check.',
				items: { $ref: 'pull-request-minimal' },
			},
			deployment: { $ref: 'deployment-simple' },
		},
	}),
	'check-suite': () => ({
		type: 'object',
		description:
			'A suite of checks performed on the code of a given code change',
		required: [
			'id',
			'node_id',
			'head_branch',
			'status',
			'conclusion',
			'head_sha',
			'url',
			'before',
			'after',
			'created_at',
			'updated_at',
			'app',
			'head_commit',
			'repository',
			'latest_check_runs_count',
			'check_runs_url',
			'pull_requests',
		],
		properties: {
			id: { type: 'integer', format: 'int64' },
			node_id: { type: 'string' },
			head_branch: { type: 'string', nullable: true },
			head_sha: {
				type: 'string',
				description: 'The SHA of the head commit that is being checked.',
			},
			status: {
				type: 'string',
				nullable: true,
				description:
					'The phase of the lifecycle that the check suite is currently in. Statuses of waiting, requested, and pending are reserved for GitHub Actions check suites.',
				enum: [
					'queued',
					'in_progress',
					'completed',
					'waiting',
					'requested',
					'pending',
				],
			},
			conclusion: {
				type: 'string',
				nullable: true,
				enum: [
					'success',
					'failure',
					'neutral',
					'cancelled',
					'skipped',
					'timed_out',
					'action_required',
					'startup_failure',
					'stale',
					null,
				],
			},
			url: { type: 'string', nullable: true },
			before: { type: 'string', nullable: true },
			after: { type: 'string', nullable: true },
			pull_requests: {
				type: 'array',
				nullable: true,
				items: { $ref: 'pull-request-minimal' },
			},
			app: { $ref: 'nullable-integration' },
			repository: { $ref: 'minimal-repository' },
			created_at: { type: 'string', format: 'date-time', nullable: true },
			updated_at: { type: 'string', format: 'date-time', nullable: true },
			head_commit: { $ref: 'simple-commit' },
			latest_check_runs_count: { type: 'integer' },
			check_runs_url: { type: 'string' },
			rerequestable: { type: 'boolean' },
			runs_rerequestable: { type: 'boolean' },
		},
	}),
	'check-suite-preference': () => ({
		type: 'object',
		description: 'Check suite configuration preferences for a repository.',
		required: ['preferences', 'repository'],
		properties: {
			preferences: {
				type: 'object',
				properties: {
					auto_trigger_checks: {
						type: 'array',
						items: {
							type: 'object',
							required: ['app_id', 'setting'],
							properties: {
								app_id: { type: 'integer' },
								setting: { type: 'boolean' },
							},
						},
					},
				},
			},
			repository: { $ref: 'minimal-repository' },
		},
	}),
	'clone-traffic': () => ({
		type: 'object',
		description: 'Clone Traffic',
		required: ['uniques', 'count', 'clones'],
		properties: {
			count: { type: 'integer' },
			uniques: { type: 'integer' },
			clones: { type: 'array', items: { $ref: 'traffic' } },
		},
	}),
	'code-frequency-stat': () => ({
		type: 'array',
		description: 'Code Frequency Stat',
		items: { type: 'integer' },
	}),
	'code-of-conduct': () => ({
		type: 'object',
		description: 'Code Of Conduct',
		required: ['url', 'html_url', 'key', 'name'],
		properties: {
			key: { type: 'string' },
			name: { type: 'string' },
			url: { type: 'string', format: 'uri' },
			body: { type: 'string' },
			html_url: { type: 'string', format: 'uri', nullable: true },
		},
	}),
	'code-of-conduct-simple': () => ({
		type: 'object',
		description: 'Code of Conduct Simple',
		required: ['url', 'key', 'name', 'html_url'],
		properties: {
			url: { type: 'string', format: 'uri' },
			key: { type: 'string' },
			name: { type: 'string' },
			html_url: { type: 'string', format: 'uri', nullable: true },
		},
	}),
	'code-quality-finding': () => ({
		type: 'object',
		description: 'Code quality finding',
		required: ['number', 'state', 'url', 'rule', 'location', 'message'],
		properties: {
			number: { type: 'integer', description: 'The finding number.' },
			state: {
				type: 'string',
				description: 'State of the code quality finding.',
				enum: ['open', 'dismissed'],
			},
			url: {
				type: 'string',
				format: 'uri',
				description: 'The REST API URL of the code quality finding resource.',
			},
			rule: { $ref: 'code-quality-finding-rule' },
			location: { $ref: 'code-quality-finding-location' },
			message: { $ref: 'code-quality-finding-message' },
			created_at: {
				type: 'string',
				format: 'date-time',
				description: 'The time the code quality finding was created.',
			},
		},
	}),
	'code-quality-finding-location': () => ({
		type: 'object',
		description: 'Code quality file location',
		required: ['path'],
		properties: {
			path: {
				type: 'string',
				description: 'The file path where the finding was detected.',
			},
			start_line: {
				type: 'integer',
				description: 'The line number where the finding starts.',
			},
			start_column: {
				type: 'integer',
				description: 'The column number where the finding starts.',
			},
			end_line: {
				type: 'integer',
				description: 'The line number where the finding ends.',
			},
			end_column: {
				type: 'integer',
				description: 'The column number where the finding ends.',
			},
		},
	}),
	'code-quality-finding-message': () => ({
		type: 'object',
		description: 'Code quality finding message',
		required: ['text', 'markdown'],
		properties: {
			text: {
				type: 'string',
				description: 'The message text of the code quality finding.',
			},
			markdown: {
				type: 'string',
				description:
					'The message text of the code quality finding in markdown format.',
			},
		},
	}),
	'code-quality-finding-rule': () => ({
		type: 'object',
		description: 'Code quality rule',
		required: ['id', 'title', 'description', 'severity', 'category'],
		properties: {
			id: {
				type: 'string',
				description:
					'A unique identifier for the rule used to detect the finding.',
			},
			title: {
				type: 'string',
				description: 'The name of the rule used to detect the finding.',
			},
			description: {
				type: 'string',
				description:
					'A short description of the rule used to detect the finding.',
			},
			help: {
				type: 'string',
				description:
					'A detailed description of the rule used to detect the finding.',
			},
			severity: {
				type: 'string',
				description: 'The severity of the rule used to detect the finding.',
				enum: ['error', 'warning', 'note', 'none'],
			},
			category: {
				type: 'string',
				description: 'The category of the rule used to detect the finding.',
				enum: ['none', 'maintainability', 'reliability'],
			},
		},
	}),
	'code-quality-setup': () => ({
		type: 'object',
		description: 'Configuration for code quality setup.',
		properties: {
			state: {
				type: 'string',
				description: 'Code quality setup has been configured or not.',
				enum: ['configured', 'not-configured'],
			},
			languages: {
				type: 'array',
				description: 'Languages to be analyzed.',
				items: {
					type: 'string',
					enum: [
						'csharp',
						'go',
						'java-kotlin',
						'javascript-typescript',
						'python',
						'ruby',
						'rust',
					],
				},
			},
			runner_type: {
				type: 'string',
				nullable: true,
				description: 'Runner type to be used.',
				enum: ['standard', 'labeled'],
			},
			runner_label: {
				type: 'string',
				nullable: true,
				description: 'Runner label to be used if the runner type is labeled.',
			},
			updated_at: {
				type: 'string',
				format: 'date-time',
				nullable: true,
				description: 'Timestamp of latest configuration update.',
			},
			schedule: {
				type: 'string',
				nullable: true,
				description: 'The frequency of the periodic analysis.',
				enum: ['weekly'],
			},
			ai_findings_option: {
				type: 'string',
				nullable: true,
				description: 'The AI findings configuration for the repository.',
				enum: ['disabled', 'on_push'],
			},
		},
	}),
	'code-quality-setup-update-response': () => ({
		type: 'object',
		description:
			'You can use `run_url` to track the status of the run. This includes a property status and conclusion. You should not rely on this always being an actions workflow run object.',
		properties: {
			run_id: { type: 'integer', description: 'ID of the corresponding run.' },
			run_url: { type: 'string', description: 'URL of the corresponding run.' },
		},
	}),
	'code-scanning-ai-scan-enablement': () => ({
		type: 'object',
		description: 'AI Scan enablement for a repository.',
		required: ['pr_scan'],
		properties: {
			pr_scan: {
				type: 'string',
				description:
					'Whether AI Scan on pull requests is enabled for the repository.',
				enum: ['enabled', 'disabled'],
			},
			repository_scan: {
				type: 'string',
				description:
					'Whether the full repository AI Scan is enabled for the repository.',
				enum: ['enabled', 'disabled'],
			},
		},
	}),
	'code-scanning-ai-scan-org-settings': () => ({
		type: 'object',
		description: 'The AI Scan organization setting',
		required: ['pr_scan'],
		properties: {
			pr_scan: {
				type: 'string',
				description:
					'Whether AI Scan on pull requests is enabled for the organization. The organization setting respects enterprise policy, and repositories inherit it: when disabled, repositories cannot enable AI Scan; when enabled, repositories can still opt out.',
				enum: ['enabled', 'disabled'],
			},
			repository_scan: {
				type: 'string',
				description:
					'Whether the full repository AI Scan is enabled for the organization. The organization setting respects enterprise policy, and repositories inherit it: when disabled, repositories cannot enable the full repository AI Scan; when enabled, repositories can still opt out.',
				enum: ['enabled', 'disabled'],
			},
		},
	}),
	'code-scanning-alert': () => ({
		type: 'object',
		required: [
			'number',
			'created_at',
			'url',
			'html_url',
			'instances_url',
			'state',
			'dismissed_by',
			'dismissed_at',
			'dismissed_reason',
			'rule',
			'tool',
			'most_recent_instance',
		],
		properties: {
			number: { $ref: 'alert-number' },
			created_at: { $ref: 'alert-created-at' },
			updated_at: { $ref: 'alert-updated-at' },
			url: { $ref: 'alert-url' },
			html_url: { $ref: 'alert-html-url' },
			instances_url: { $ref: 'alert-instances-url' },
			state: { $ref: 'code-scanning-alert-state' },
			fixed_at: { $ref: 'alert-fixed-at' },
			dismissed_by: { $ref: 'nullable-simple-user' },
			dismissed_at: { $ref: 'alert-dismissed-at' },
			dismissed_reason: { $ref: 'code-scanning-alert-dismissed-reason' },
			dismissed_comment: { $ref: 'code-scanning-alert-dismissed-comment' },
			rule: { $ref: 'code-scanning-alert-rule' },
			tool: { $ref: 'code-scanning-analysis-tool' },
			most_recent_instance: { $ref: 'code-scanning-alert-instance' },
			dismissal_approved_by: { $ref: 'nullable-simple-user' },
			assignees: { type: 'array', items: { $ref: 'simple-user' } },
			linked_pull_requests: {
				type: 'array',
				description: 'Pull requests linked to this alert.',
				items: { $ref: 'pull-request-simple' },
			},
			linked_issues: {
				type: 'array',
				description: 'Issues linked to this alert.',
				items: { $ref: 'code-scanning-alert-linked-issue' },
			},
		},
	}),
	'code-scanning-alert-assignees': () => ({
		type: 'array',
		description:
			'The list of users to assign to the code scanning alert. An empty array unassigns all previous assignees from the alert.',
		items: { type: 'string' },
	}),
	'code-scanning-alert-classification': () => ({
		type: 'string',
		nullable: true,
		description:
			'A classification of the file. For example to identify it as generated.',
		enum: ['source', 'generated', 'test', 'library'],
	}),
	'code-scanning-alert-create-request': () => ({
		type: 'boolean',
		description: 'If `true`, attempt to create an alert dismissal request.',
	}),
	'code-scanning-alert-dismissed-comment': () => ({
		type: 'string',
		nullable: true,
		description:
			'The dismissal comment associated with the dismissal of the alert.',
		maxLength: 280,
	}),
	'code-scanning-alert-dismissed-reason': () => ({
		type: 'string',
		nullable: true,
		description:
			'**Required when the state is dismissed.** The reason for dismissing or closing the alert.',
		enum: ['false positive', "won't fix", 'used in tests', 'mitigated'],
	}),
	'code-scanning-alert-environment': () => ({
		type: 'string',
		description:
			'Identifies the variable values associated with the environment in which the analysis that generated this alert instance was performed, such as the language that was analyzed.',
	}),
	'code-scanning-alert-instance': () => ({
		type: 'object',
		properties: {
			ref: { $ref: 'code-scanning-ref' },
			analysis_key: { $ref: 'code-scanning-analysis-analysis-key' },
			environment: { $ref: 'code-scanning-alert-environment' },
			category: { $ref: 'code-scanning-analysis-category' },
			state: { $ref: 'code-scanning-alert-state' },
			commit_sha: { type: 'string' },
			message: {
				type: 'object',
				properties: {
					text: { type: 'string' },
					markdown: {
						type: 'string',
						description:
							'The message text as GitHub-flavored Markdown, with placeholder links for related locations replaced by links to the relevant code. Only populated when related locations are available for the alert instance.',
					},
				},
			},
			location: { $ref: 'code-scanning-alert-location' },
			html_url: { type: 'string' },
			classifications: {
				type: 'array',
				description:
					'Classifications that have been applied to the file that triggered the alert. For example identifying it as documentation, or a generated file.',
				items: { $ref: 'code-scanning-alert-classification' },
			},
		},
	}),
	'code-scanning-alert-instance-list': () => ({
		type: 'object',
		properties: {
			ref: { $ref: 'code-scanning-ref' },
			analysis_key: { $ref: 'code-scanning-analysis-analysis-key' },
			environment: { $ref: 'code-scanning-alert-environment' },
			category: { $ref: 'code-scanning-analysis-category' },
			state: { $ref: 'code-scanning-alert-instance-state' },
			commit_sha: { type: 'string' },
			message: { type: 'object', properties: { text: { type: 'string' } } },
			location: { $ref: 'code-scanning-alert-location' },
			html_url: { type: 'string' },
			classifications: {
				type: 'array',
				description:
					'Classifications that have been applied to the file that triggered the alert. For example identifying it as documentation, or a generated file.',
				items: { $ref: 'code-scanning-alert-classification' },
			},
		},
	}),
	'code-scanning-alert-instance-state': () => ({
		type: 'string',
		nullable: true,
		description: 'State of a code scanning alert instance.',
		enum: ['open', 'fixed'],
	}),
	'code-scanning-alert-items': () => ({
		type: 'object',
		required: [
			'number',
			'created_at',
			'url',
			'html_url',
			'instances_url',
			'state',
			'dismissed_by',
			'dismissed_at',
			'dismissed_reason',
			'rule',
			'tool',
			'most_recent_instance',
		],
		properties: {
			number: { $ref: 'alert-number' },
			created_at: { $ref: 'alert-created-at' },
			updated_at: { $ref: 'alert-updated-at' },
			url: { $ref: 'alert-url' },
			html_url: { $ref: 'alert-html-url' },
			instances_url: { $ref: 'alert-instances-url' },
			state: { $ref: 'code-scanning-alert-state' },
			fixed_at: { $ref: 'alert-fixed-at' },
			dismissed_by: { $ref: 'nullable-simple-user' },
			dismissed_at: { $ref: 'alert-dismissed-at' },
			dismissed_reason: { $ref: 'code-scanning-alert-dismissed-reason' },
			dismissed_comment: { $ref: 'code-scanning-alert-dismissed-comment' },
			rule: { $ref: 'code-scanning-alert-rule-summary' },
			tool: { $ref: 'code-scanning-analysis-tool' },
			most_recent_instance: { $ref: 'code-scanning-alert-instance' },
			dismissal_approved_by: { $ref: 'nullable-simple-user' },
			assignees: { type: 'array', items: { $ref: 'simple-user' } },
			linked_pull_requests: {
				type: 'array',
				description: 'Pull requests linked to this alert.',
				items: { $ref: 'pull-requests-on-alerts' },
			},
			linked_issues: {
				type: 'array',
				description: 'Issues linked to this alert.',
				items: { $ref: 'code-scanning-alert-linked-issue' },
			},
		},
	}),
	'code-scanning-alert-linked-issue': () => ({
		type: 'object',
		description:
			'A GitHub issue linked to a code scanning alert. The issue may belong to a different repository.',
		required: [
			'number',
			'title',
			'state',
			'url',
			'html_url',
			'repository',
			'issue_type',
		],
		properties: {
			number: { type: 'integer', description: 'The issue number.' },
			title: { type: 'string', description: 'The title of the issue.' },
			state: { type: 'string', description: 'The state of the issue.' },
			url: {
				type: 'string',
				format: 'uri',
				description: 'The REST API URL of the issue.',
			},
			html_url: {
				type: 'string',
				format: 'uri',
				description: 'The URL to view the issue on GitHub.',
			},
			repository: { $ref: 'simple-repository' },
			issue_type: { $ref: 'issue-type' },
		},
	}),
	'code-scanning-alert-location': () => ({
		type: 'object',
		description: 'Describe a region within a file for the alert.',
		properties: {
			path: { type: 'string' },
			start_line: { type: 'integer' },
			end_line: { type: 'integer' },
			start_column: { type: 'integer' },
			end_column: { type: 'integer' },
		},
	}),
	'code-scanning-alert-rule': () => ({
		type: 'object',
		properties: {
			id: {
				type: 'string',
				nullable: true,
				description:
					'A unique identifier for the rule used to detect the alert.',
			},
			name: {
				type: 'string',
				description: 'The name of the rule used to detect the alert.',
			},
			severity: {
				type: 'string',
				nullable: true,
				description: 'The severity of the alert.',
				enum: ['none', 'note', 'warning', 'error'],
			},
			security_severity_level: {
				type: 'string',
				nullable: true,
				description: 'The security severity of the alert.',
				enum: ['low', 'medium', 'high', 'critical'],
			},
			description: {
				type: 'string',
				description:
					'A short description of the rule used to detect the alert.',
			},
			full_description: {
				type: 'string',
				description: 'A description of the rule used to detect the alert.',
			},
			tags: {
				type: 'array',
				nullable: true,
				description: 'A set of tags applicable for the rule.',
				items: { type: 'string' },
			},
			help: {
				type: 'string',
				nullable: true,
				description:
					'Detailed documentation for the rule as GitHub Flavored Markdown.',
			},
			help_uri: {
				type: 'string',
				nullable: true,
				description:
					'A link to the documentation for the rule used to detect the alert.',
			},
		},
	}),
	'code-scanning-alert-rule-summary': () => ({
		type: 'object',
		properties: {
			id: {
				type: 'string',
				nullable: true,
				description:
					'A unique identifier for the rule used to detect the alert.',
			},
			name: {
				type: 'string',
				description: 'The name of the rule used to detect the alert.',
			},
			severity: {
				type: 'string',
				nullable: true,
				description: 'The severity of the alert.',
				enum: ['none', 'note', 'warning', 'error'],
			},
			security_severity_level: {
				type: 'string',
				nullable: true,
				description: 'The security severity of the alert.',
				enum: ['low', 'medium', 'high', 'critical'],
			},
			description: {
				type: 'string',
				description:
					'A short description of the rule used to detect the alert.',
			},
			full_description: {
				type: 'string',
				description: 'A description of the rule used to detect the alert.',
			},
			tags: {
				type: 'array',
				nullable: true,
				description: 'A set of tags applicable for the rule.',
				items: { type: 'string' },
			},
			help: {
				type: 'string',
				nullable: true,
				description:
					'Detailed documentation for the rule as GitHub Flavored Markdown.',
			},
			help_uri: {
				type: 'string',
				nullable: true,
				description:
					'A link to the documentation for the rule used to detect the alert.',
			},
		},
	}),
	'code-scanning-alert-set-state': () => ({
		type: 'string',
		description:
			'Sets the state of the code scanning alert. You must provide `dismissed_reason` when you set the state to `dismissed`.',
		enum: ['open', 'dismissed'],
	}),
	'code-scanning-alert-severity': () => ({
		type: 'string',
		description: 'Severity of a code scanning alert.',
		enum: ['critical', 'high', 'medium', 'low', 'warning', 'note', 'error'],
	}),
	'code-scanning-alert-state': () => ({
		type: 'string',
		nullable: true,
		description: 'State of a code scanning alert.',
		enum: ['open', 'dismissed', 'fixed'],
	}),
	'code-scanning-alert-state-query': () => ({
		type: 'string',
		description: 'State of a code scanning alert.',
		enum: ['open', 'closed', 'dismissed', 'fixed'],
	}),
	'code-scanning-analysis': () => ({
		type: 'object',
		required: [
			'ref',
			'commit_sha',
			'analysis_key',
			'environment',
			'error',
			'created_at',
			'results_count',
			'rules_count',
			'id',
			'url',
			'sarif_id',
			'tool',
			'deletable',
			'warning',
		],
		properties: {
			ref: { $ref: 'code-scanning-ref' },
			commit_sha: { $ref: 'code-scanning-analysis-commit-sha' },
			analysis_key: { $ref: 'code-scanning-analysis-analysis-key' },
			environment: { $ref: 'code-scanning-analysis-environment' },
			category: { $ref: 'code-scanning-analysis-category' },
			error: { type: 'string' },
			created_at: { $ref: 'code-scanning-analysis-created-at' },
			results_count: {
				type: 'integer',
				description: 'The total number of results in the analysis.',
			},
			rules_count: {
				type: 'integer',
				description: 'The total number of rules used in the analysis.',
			},
			id: {
				type: 'integer',
				description: 'Unique identifier for this analysis.',
			},
			url: { $ref: 'code-scanning-analysis-url' },
			sarif_id: { $ref: 'code-scanning-analysis-sarif-id' },
			tool: { $ref: 'code-scanning-analysis-tool' },
			deletable: { type: 'boolean' },
			warning: {
				type: 'string',
				description: 'Warning generated when processing the analysis',
			},
		},
	}),
	'code-scanning-analysis-analysis-key': () => ({
		type: 'string',
		description:
			'Identifies the configuration under which the analysis was executed. For example, in GitHub Actions this includes the workflow filename and job name.',
	}),
	'code-scanning-analysis-category': () => ({
		type: 'string',
		description:
			'Identifies the configuration under which the analysis was executed. Used to distinguish between multiple analyses for the same tool and commit, but performed on different languages or different parts of the code.',
	}),
	'code-scanning-analysis-commit-sha': () => ({
		type: 'string',
		description:
			'The SHA of the commit to which the analysis you are uploading relates.',
		minLength: 40,
		maxLength: 64,
		pattern: '^([0-9a-fA-F]{40}(?:[0-9a-fA-F]{24})?)$',
	}),
	'code-scanning-analysis-created-at': () => ({
		type: 'string',
		format: 'date-time',
		description:
			'The time that the analysis was created in ISO 8601 format: `YYYY-MM-DDTHH:MM:SSZ`.',
	}),
	'code-scanning-analysis-deletion': () => ({
		type: 'object',
		description: 'Successful deletion of a code scanning analysis',
		required: ['next_analysis_url', 'confirm_delete_url'],
		properties: {
			next_analysis_url: {
				type: 'string',
				format: 'uri',
				nullable: true,
				description:
					'Next deletable analysis in chain, without last analysis deletion confirmation',
			},
			confirm_delete_url: {
				type: 'string',
				format: 'uri',
				nullable: true,
				description:
					'Next deletable analysis in chain, with last analysis deletion confirmation',
			},
		},
	}),
	'code-scanning-analysis-environment': () => ({
		type: 'string',
		description:
			'Identifies the variable values associated with the environment in which this analysis was performed.',
	}),
	'code-scanning-analysis-sarif-file': () => ({
		type: 'string',
		description:
			'A Base64 string representing the SARIF file to upload. You must first compress your SARIF file using [`gzip`](http://www.gnu.org/software/gzip/manual/gzip.html) and then translate the contents of the file into a Base64 encoding string. For more information, see "[SARIF support for code scanning](https://docs.github.com/code-security/secure-coding/sarif-support-for-code-scanning)."',
	}),
	'code-scanning-analysis-sarif-id': () => ({
		type: 'string',
		description: 'An identifier for the upload.',
	}),
	'code-scanning-analysis-tool': () => ({
		type: 'object',
		properties: {
			name: { $ref: 'code-scanning-analysis-tool-name' },
			version: { $ref: 'code-scanning-analysis-tool-version' },
			guid: { $ref: 'code-scanning-analysis-tool-guid' },
		},
	}),
	'code-scanning-analysis-tool-guid': () => ({
		type: 'string',
		nullable: true,
		description:
			'The GUID of the tool used to generate the code scanning analysis, if provided in the uploaded SARIF data.',
	}),
	'code-scanning-analysis-tool-name': () => ({
		type: 'string',
		description:
			'The name of the tool used to generate the code scanning analysis.',
	}),
	'code-scanning-analysis-tool-version': () => ({
		type: 'string',
		nullable: true,
		description:
			'The version of the tool used to generate the code scanning analysis.',
	}),
	'code-scanning-analysis-url': () => ({
		type: 'string',
		format: 'uri',
		description: 'The REST API URL of the analysis resource.',
	}),
	'code-scanning-autofix': () => ({
		type: 'object',
		required: ['status', 'description', 'started_at'],
		properties: {
			status: { $ref: 'code-scanning-autofix-status' },
			description: { $ref: 'code-scanning-autofix-description' },
			started_at: { $ref: 'code-scanning-autofix-started-at' },
		},
	}),
	'code-scanning-autofix-commits-response': () => ({
		type: 'object',
		properties: {
			target_ref: {
				type: 'string',
				description:
					'The Git reference of target branch for the commit. For more information, see "[Git References](https://git-scm.com/book/en/v2/Git-Internals-Git-References)" in the Git documentation.',
			},
			sha: { type: 'string', description: 'SHA of commit with autofix.' },
		},
	}),
	'code-scanning-autofix-description': () => ({
		type: 'string',
		nullable: true,
		description: 'The description of an autofix.',
	}),
	'code-scanning-autofix-started-at': () => ({
		type: 'string',
		format: 'date-time',
		description:
			'The start time of an autofix in ISO 8601 format: `YYYY-MM-DDTHH:MM:SSZ`.',
	}),
	'code-scanning-autofix-status': () => ({
		type: 'string',
		description: 'The status of an autofix.',
		enum: ['pending', 'error', 'success', 'outdated'],
	}),
	'code-scanning-codeql-database': () => ({
		type: 'object',
		description: 'A CodeQL database.',
		required: [
			'id',
			'name',
			'language',
			'uploader',
			'content_type',
			'size',
			'created_at',
			'updated_at',
			'url',
		],
		properties: {
			id: { type: 'integer', description: 'The ID of the CodeQL database.' },
			name: { type: 'string', description: 'The name of the CodeQL database.' },
			language: {
				type: 'string',
				description: 'The language of the CodeQL database.',
			},
			uploader: { $ref: 'simple-user' },
			content_type: {
				type: 'string',
				description: 'The MIME type of the CodeQL database file.',
			},
			size: {
				type: 'integer',
				description: 'The size of the CodeQL database file in bytes.',
			},
			created_at: {
				type: 'string',
				format: 'date-time',
				description:
					"The date and time at which the CodeQL database was created, in ISO 8601 format':' YYYY-MM-DDTHH:MM:SSZ.",
			},
			updated_at: {
				type: 'string',
				format: 'date-time',
				description:
					"The date and time at which the CodeQL database was last updated, in ISO 8601 format':' YYYY-MM-DDTHH:MM:SSZ.",
			},
			url: {
				type: 'string',
				format: 'uri',
				description:
					'The URL at which to download the CodeQL database. The `Accept` header must be set to the value of the `content_type` property.',
			},
			commit_oid: {
				type: 'string',
				nullable: true,
				description:
					'The commit SHA of the repository at the time the CodeQL database was created.',
			},
		},
	}),
	'code-scanning-default-setup': () => ({
		type: 'object',
		description: 'Configuration for code scanning default setup.',
		properties: {
			state: {
				type: 'string',
				description: 'Code scanning default setup has been configured or not.',
				enum: ['configured', 'not-configured'],
			},
			languages: {
				type: 'array',
				description: 'Languages to be analyzed.',
				items: {
					type: 'string',
					enum: [
						'actions',
						'c-cpp',
						'csharp',
						'go',
						'java-kotlin',
						'javascript-typescript',
						'javascript',
						'python',
						'ruby',
						'typescript',
						'swift',
					],
				},
			},
			runner_type: {
				type: 'string',
				nullable: true,
				description: 'Runner type to be used.',
				enum: ['standard', 'labeled'],
			},
			runner_label: {
				type: 'string',
				nullable: true,
				description: 'Runner label to be used if the runner type is labeled.',
			},
			query_suite: {
				type: 'string',
				description: 'CodeQL query suite to be used.',
				enum: ['default', 'extended'],
			},
			threat_model: {
				type: 'string',
				description:
					'Threat model to be used for code scanning analysis. Use `remote` to analyze only network sources and `remote_and_local` to include local sources like filesystem access, command-line arguments, database reads, environment variable and standard input.',
				enum: ['remote', 'remote_and_local'],
			},
			updated_at: {
				type: 'string',
				format: 'date-time',
				nullable: true,
				description: 'Timestamp of latest configuration update.',
			},
			schedule: {
				type: 'string',
				nullable: true,
				description: 'The frequency of the periodic analysis.',
				enum: ['weekly'],
			},
		},
	}),
	'code-scanning-default-setup-options': () => ({
		type: 'object',
		nullable: true,
		description: 'Feature options for code scanning default setup',
		properties: {
			runner_type: {
				type: 'string',
				description:
					'Whether to use labeled runners or standard GitHub runners.',
				enum: ['standard', 'labeled', 'not_set'],
			},
			runner_label: {
				type: 'string',
				nullable: true,
				description:
					"The label of the runner to use for code scanning default setup when runner_type is 'labeled'.",
			},
		},
	}),
	'code-scanning-default-setup-update-response': () => ({
		type: 'object',
		description:
			'You can use `run_url` to track the status of the run. This includes a property status and conclusion. You should not rely on this always being an actions workflow run object.',
		properties: {
			run_id: { type: 'integer', description: 'ID of the corresponding run.' },
			run_url: { type: 'string', description: 'URL of the corresponding run.' },
		},
	}),
	'code-scanning-options': () => ({
		type: 'object',
		nullable: true,
		description: 'Security Configuration feature options for code scanning',
		properties: {
			allow_advanced: {
				type: 'boolean',
				nullable: true,
				description: 'Whether to allow repos which use advanced setup',
			},
		},
	}),
	'code-scanning-organization-alert-items': () => ({
		type: 'object',
		required: [
			'number',
			'created_at',
			'url',
			'html_url',
			'instances_url',
			'state',
			'dismissed_by',
			'dismissed_at',
			'dismissed_reason',
			'rule',
			'tool',
			'most_recent_instance',
			'repository',
		],
		properties: {
			number: { $ref: 'alert-number' },
			created_at: { $ref: 'alert-created-at' },
			updated_at: { $ref: 'alert-updated-at' },
			url: { $ref: 'alert-url' },
			html_url: { $ref: 'alert-html-url' },
			instances_url: { $ref: 'alert-instances-url' },
			state: { $ref: 'code-scanning-alert-state' },
			fixed_at: { $ref: 'alert-fixed-at' },
			dismissed_by: { $ref: 'nullable-simple-user' },
			dismissed_at: { $ref: 'alert-dismissed-at' },
			dismissed_reason: { $ref: 'code-scanning-alert-dismissed-reason' },
			dismissed_comment: { $ref: 'code-scanning-alert-dismissed-comment' },
			rule: { $ref: 'code-scanning-alert-rule-summary' },
			tool: { $ref: 'code-scanning-analysis-tool' },
			most_recent_instance: { $ref: 'code-scanning-alert-instance' },
			repository: { $ref: 'simple-repository' },
			dismissal_approved_by: { $ref: 'nullable-simple-user' },
			assignees: { type: 'array', items: { $ref: 'simple-user' } },
		},
	}),
	'code-scanning-ref': () => ({
		type: 'string',
		description:
			'The Git reference, formatted as `refs/pull//merge`, `refs/pull//head`, `refs/heads/` or simply ``.',
	}),
	'code-scanning-ref-full': () => ({
		type: 'string',
		description:
			'The full Git reference, formatted as `refs/heads/`, `refs/tags/`, `refs/pull//merge`, or `refs/pull//head`.',
		pattern: '^refs/(heads|tags|pull)/.*$',
	}),
	'code-scanning-sarifs-receipt': () => ({
		type: 'object',
		properties: {
			id: { $ref: 'code-scanning-analysis-sarif-id' },
			url: {
				type: 'string',
				format: 'uri',
				description: 'The REST API URL for checking the status of the upload.',
			},
		},
	}),
	'code-scanning-sarifs-status': () => ({
		type: 'object',
		properties: {
			processing_status: {
				type: 'string',
				description:
					'`pending` files have not yet been processed, while `complete` means results from the SARIF have been stored. `failed` files have either not been processed at all, or could only be partially processed.',
				enum: ['pending', 'complete', 'failed'],
			},
			analyses_url: {
				type: 'string',
				format: 'uri',
				nullable: true,
				description:
					'The REST API URL for getting the analyses associated with the upload.',
			},
			errors: {
				type: 'array',
				nullable: true,
				description:
					'Any errors that ocurred during processing of the delivery.',
				items: { type: 'string' },
			},
		},
	}),
	'code-scanning-variant-analysis': () => ({
		type: 'object',
		description: 'A run of a CodeQL query against one or more repositories.',
		required: [
			'id',
			'controller_repo',
			'actor',
			'query_language',
			'query_pack_url',
			'status',
		],
		properties: {
			id: { type: 'integer', description: 'The ID of the variant analysis.' },
			controller_repo: { $ref: 'simple-repository' },
			actor: { $ref: 'simple-user' },
			query_language: { $ref: 'code-scanning-variant-analysis-language' },
			query_pack_url: {
				type: 'string',
				description: 'The download url for the query pack.',
			},
			created_at: {
				type: 'string',
				format: 'date-time',
				description:
					"The date and time at which the variant analysis was created, in ISO 8601 format':' YYYY-MM-DDTHH:MM:SSZ.",
			},
			updated_at: {
				type: 'string',
				format: 'date-time',
				description:
					"The date and time at which the variant analysis was last updated, in ISO 8601 format':' YYYY-MM-DDTHH:MM:SSZ.",
			},
			completed_at: {
				type: 'string',
				format: 'date-time',
				nullable: true,
				description:
					"The date and time at which the variant analysis was completed, in ISO 8601 format':' YYYY-MM-DDTHH:MM:SSZ. Will be null if the variant analysis has not yet completed or this information is not available.",
			},
			status: {
				type: 'string',
				enum: ['in_progress', 'succeeded', 'failed', 'cancelled'],
			},
			actions_workflow_run_id: {
				type: 'integer',
				description:
					'The GitHub Actions workflow run used to execute this variant analysis. This is only available if the workflow run has started.',
			},
			failure_reason: {
				type: 'string',
				description:
					'The reason for a failure of the variant analysis. This is only available if the variant analysis has failed.',
				enum: [
					'no_repos_queried',
					'actions_workflow_run_failed',
					'internal_error',
				],
			},
			scanned_repositories: {
				type: 'array',
				items: {
					type: 'object',
					required: ['repository', 'analysis_status'],
					properties: {
						repository: { $ref: 'code-scanning-variant-analysis-repository' },
						analysis_status: { $ref: 'code-scanning-variant-analysis-status' },
						result_count: {
							type: 'integer',
							description:
								'The number of results in the case of a successful analysis. This is only available for successful analyses.',
						},
						artifact_size_in_bytes: {
							type: 'integer',
							description:
								'The size of the artifact. This is only available for successful analyses.',
						},
						failure_message: {
							type: 'string',
							description:
								'The reason of the failure of this repo task. This is only available if the repository task has failed.',
						},
					},
				},
			},
			skipped_repositories: {
				type: 'object',
				description:
					'Information about repositories that were skipped from processing. This information is only available to the user that initiated the variant analysis.',
				required: [
					'access_mismatch_repos',
					'not_found_repos',
					'no_codeql_db_repos',
					'over_limit_repos',
				],
				properties: {
					access_mismatch_repos: {
						$ref: 'code-scanning-variant-analysis-skipped-repo-group',
					},
					not_found_repos: {
						type: 'object',
						required: ['repository_count', 'repository_full_names'],
						properties: {
							repository_count: {
								type: 'integer',
								description:
									'The total number of repositories that were skipped for this reason.',
							},
							repository_full_names: {
								type: 'array',
								description:
									'A list of full repository names that were skipped. This list may not include all repositories that were skipped.',
								items: { type: 'string' },
							},
						},
					},
					no_codeql_db_repos: {
						$ref: 'code-scanning-variant-analysis-skipped-repo-group',
					},
					over_limit_repos: {
						$ref: 'code-scanning-variant-analysis-skipped-repo-group',
					},
				},
			},
		},
	}),
	'code-scanning-variant-analysis-language': () => ({
		type: 'string',
		description: 'The language targeted by the CodeQL query',
		enum: [
			'actions',
			'cpp',
			'csharp',
			'go',
			'java',
			'javascript',
			'python',
			'ruby',
			'rust',
			'swift',
		],
	}),
	'code-scanning-variant-analysis-repo-task': () => ({
		type: 'object',
		required: ['repository', 'analysis_status'],
		properties: {
			repository: { $ref: 'simple-repository' },
			analysis_status: { $ref: 'code-scanning-variant-analysis-status' },
			artifact_size_in_bytes: {
				type: 'integer',
				description:
					'The size of the artifact. This is only available for successful analyses.',
			},
			result_count: {
				type: 'integer',
				description:
					'The number of results in the case of a successful analysis. This is only available for successful analyses.',
			},
			failure_message: {
				type: 'string',
				description:
					'The reason of the failure of this repo task. This is only available if the repository task has failed.',
			},
			database_commit_sha: {
				type: 'string',
				description:
					'The SHA of the commit the CodeQL database was built against. This is only available for successful analyses.',
			},
			source_location_prefix: {
				type: 'string',
				description:
					'The source location prefix to use. This is only available for successful analyses.',
			},
			artifact_url: {
				type: 'string',
				description:
					'The URL of the artifact. This is only available for successful analyses.',
			},
		},
	}),
	'code-scanning-variant-analysis-repository': () => ({
		type: 'object',
		description: 'Repository Identifier',
		required: [
			'full_name',
			'id',
			'name',
			'private',
			'stargazers_count',
			'updated_at',
		],
		properties: {
			id: {
				type: 'integer',
				description: 'A unique identifier of the repository.',
			},
			name: { type: 'string', description: 'The name of the repository.' },
			full_name: {
				type: 'string',
				description: 'The full, globally unique, name of the repository.',
			},
			private: {
				type: 'boolean',
				description: 'Whether the repository is private.',
			},
			stargazers_count: { type: 'integer' },
			updated_at: { type: 'string', format: 'date-time', nullable: true },
		},
	}),
	'code-scanning-variant-analysis-skipped-repo-group': () => ({
		type: 'object',
		required: ['repository_count', 'repositories'],
		properties: {
			repository_count: {
				type: 'integer',
				description:
					'The total number of repositories that were skipped for this reason.',
			},
			repositories: {
				type: 'array',
				description:
					'A list of repositories that were skipped. This list may not include all repositories that were skipped. This is only available when the repository was found and the user has access to it.',
				items: { $ref: 'code-scanning-variant-analysis-repository' },
			},
		},
	}),
	'code-scanning-variant-analysis-status': () => ({
		type: 'string',
		description:
			'The new status of the CodeQL variant analysis repository task.',
		enum: [
			'pending',
			'in_progress',
			'succeeded',
			'failed',
			'canceled',
			'timed_out',
		],
	}),
	'code-search-result-item': () => ({
		type: 'object',
		description: 'Code Search Result Item',
		required: [
			'score',
			'name',
			'path',
			'sha',
			'git_url',
			'html_url',
			'url',
			'repository',
		],
		properties: {
			name: { type: 'string' },
			path: { type: 'string' },
			sha: { type: 'string' },
			url: { type: 'string', format: 'uri' },
			git_url: { type: 'string', format: 'uri' },
			html_url: { type: 'string', format: 'uri' },
			repository: { $ref: 'minimal-repository' },
			score: { type: 'number' },
			file_size: { type: 'integer' },
			language: { type: 'string', nullable: true },
			last_modified_at: { type: 'string', format: 'date-time' },
			line_numbers: { type: 'array', items: { type: 'string' } },
			text_matches: { $ref: 'search-result-text-matches' },
		},
	}),
	'code-security-configuration': () => ({
		type: 'object',
		description: 'A code security configuration',
		properties: {
			id: {
				type: 'integer',
				description: 'The ID of the code security configuration',
			},
			name: {
				type: 'string',
				description:
					'The name of the code security configuration. Must be unique within the organization.',
			},
			target_type: {
				type: 'string',
				description: 'The type of the code security configuration.',
				enum: ['global', 'organization', 'enterprise'],
			},
			description: {
				type: 'string',
				nullable: true,
				description: 'A description of the code security configuration',
			},
			advanced_security: {
				type: 'string',
				description: 'The enablement status of GitHub Advanced Security',
				enum: ['enabled', 'disabled', 'code_security', 'secret_protection'],
			},
			dependency_graph: {
				type: 'string',
				description: 'The enablement status of Dependency Graph',
				enum: ['enabled', 'disabled', 'not_set'],
			},
			dependency_graph_autosubmit_action: {
				type: 'string',
				description: 'The enablement status of Automatic dependency submission',
				enum: ['enabled', 'disabled', 'not_set'],
			},
			dependency_graph_autosubmit_action_options: {
				type: 'object',
				description: 'Feature options for Automatic dependency submission',
				properties: {
					labeled_runners: {
						type: 'boolean',
						description:
							"Whether to use runners labeled with 'dependency-submission' or standard GitHub runners.",
					},
				},
			},
			dependabot_alerts: {
				type: 'string',
				description: 'The enablement status of Dependabot alerts',
				enum: ['enabled', 'disabled', 'not_set'],
			},
			dependabot_reachability: {
				type: 'string',
				description:
					'The enablement status of reachability analysis for Dependabot. Only returned for organizations and enterprises with access to reachability analysis.',
				enum: ['enabled', 'disabled', 'not_set'],
			},
			dependabot_security_updates: {
				type: 'string',
				description: 'The enablement status of Dependabot security updates',
				enum: ['enabled', 'disabled', 'not_set'],
			},
			dependabot_delegated_alert_dismissal: {
				type: 'string',
				nullable: true,
				description:
					'The enablement status of Dependabot delegated alert dismissal',
				enum: ['enabled', 'disabled', 'not_set'],
			},
			code_scanning_options: {
				type: 'object',
				nullable: true,
				description: 'Feature options for code scanning',
				properties: {
					allow_advanced: {
						type: 'boolean',
						nullable: true,
						description: 'Whether to allow repos which use advanced setup',
					},
				},
			},
			code_scanning_default_setup: {
				type: 'string',
				description: 'The enablement status of code scanning default setup',
				enum: ['enabled', 'disabled', 'not_set'],
			},
			code_scanning_default_setup_options: {
				type: 'object',
				nullable: true,
				description: 'Feature options for code scanning default setup',
				properties: {
					runner_type: {
						type: 'string',
						nullable: true,
						description:
							'Whether to use labeled runners or standard GitHub runners.',
						enum: ['standard', 'labeled', 'not_set'],
					},
					runner_label: {
						type: 'string',
						nullable: true,
						description:
							"The label of the runner to use for code scanning when runner_type is 'labeled'.",
					},
				},
			},
			code_scanning_delegated_alert_dismissal: {
				type: 'string',
				description:
					'The enablement status of code scanning delegated alert dismissal',
				enum: ['enabled', 'disabled', 'not_set'],
			},
			secret_scanning: {
				type: 'string',
				description: 'The enablement status of secret scanning',
				enum: ['enabled', 'disabled', 'not_set'],
			},
			secret_scanning_push_protection: {
				type: 'string',
				description: 'The enablement status of secret scanning push protection',
				enum: ['enabled', 'disabled', 'not_set'],
			},
			secret_scanning_delegated_bypass: {
				type: 'string',
				description:
					'The enablement status of secret scanning delegated bypass',
				enum: ['enabled', 'disabled', 'not_set'],
			},
			secret_scanning_delegated_bypass_options: {
				type: 'object',
				description: 'Feature options for secret scanning delegated bypass',
				properties: {
					reviewers: {
						type: 'array',
						description:
							'The bypass reviewers for secret scanning delegated bypass',
						items: {
							type: 'object',
							required: ['reviewer_id', 'reviewer_type'],
							properties: {
								reviewer_id: {
									type: 'integer',
									description:
										'The ID of the team or role selected as a bypass reviewer',
								},
								reviewer_type: {
									type: 'string',
									description: 'The type of the bypass reviewer',
									enum: ['TEAM', 'ROLE'],
								},
								mode: {
									type: 'string',
									description: 'The bypass mode for the reviewer',
									enum: ['ALWAYS', 'EXEMPT'],
								},
								security_configuration_id: {
									type: 'integer',
									description:
										'The ID of the security configuration associated with this bypass reviewer',
								},
							},
						},
					},
				},
			},
			secret_scanning_validity_checks: {
				type: 'string',
				description: 'The enablement status of secret scanning validity checks',
				enum: ['enabled', 'disabled', 'not_set'],
			},
			secret_scanning_non_provider_patterns: {
				type: 'string',
				description:
					'The enablement status of secret scanning non-provider patterns',
				enum: ['enabled', 'disabled', 'not_set'],
			},
			secret_scanning_generic_secrets: {
				type: 'string',
				description: 'The enablement status of Copilot secret scanning',
				enum: ['enabled', 'disabled', 'not_set'],
			},
			secret_scanning_generic_secrets_push_protection: {
				type: 'string',
				description: 'The enablement status of generic secrets push protection',
				enum: ['enabled', 'disabled', 'not_set'],
			},
			secret_scanning_delegated_alert_dismissal: {
				type: 'string',
				description:
					'The enablement status of secret scanning delegated alert dismissal',
				enum: ['enabled', 'disabled', 'not_set'],
			},
			secret_scanning_extended_metadata: {
				type: 'string',
				description:
					'The enablement status of secret scanning extended metadata',
				enum: ['enabled', 'disabled', 'not_set'],
			},
			private_vulnerability_reporting: {
				type: 'string',
				description: 'The enablement status of private vulnerability reporting',
				enum: ['enabled', 'disabled', 'not_set'],
			},
			enforcement: {
				type: 'string',
				description: 'The enforcement status for a security configuration',
				enum: ['enforced', 'unenforced', 'enterprise_enforced'],
			},
			url: {
				type: 'string',
				format: 'uri',
				description: 'The URL of the configuration',
			},
			html_url: {
				type: 'string',
				format: 'uri',
				description: 'The URL of the configuration',
			},
			created_at: { type: 'string', format: 'date-time' },
			updated_at: { type: 'string', format: 'date-time' },
		},
	}),
	'code-security-configuration-for-repository': () => ({
		type: 'object',
		description:
			'Code security configuration associated with a repository and attachment status',
		properties: {
			status: {
				type: 'string',
				description:
					'The attachment status of the code security configuration on the repository.',
				enum: [
					'attached',
					'attaching',
					'detached',
					'removed',
					'enforced',
					'failed',
					'updating',
					'removed_by_enterprise',
					'enterprise_enforced',
				],
			},
			configuration: { $ref: 'code-security-configuration' },
		},
	}),
	'code-security-configuration-repositories': () => ({
		type: 'object',
		description:
			'Repositories associated with a code security configuration and attachment status',
		properties: {
			status: {
				type: 'string',
				description:
					'The attachment status of the code security configuration on the repository.',
				enum: [
					'attached',
					'attaching',
					'detached',
					'removed',
					'enforced',
					'failed',
					'updating',
					'removed_by_enterprise',
					'enterprise_enforced',
				],
			},
			repository: { $ref: 'simple-repository' },
		},
	}),
	'code-security-default-configurations': () => ({
		type: 'array',
		description: 'A list of default code security configurations',
		items: {
			type: 'object',
			properties: {
				default_for_new_repos: {
					description:
						'The visibility of newly created repositories for which the code security configuration will be applied to by default',
					enum: ['public', 'private_and_internal', 'all'],
				},
				configuration: { $ref: 'code-security-configuration' },
			},
		},
	}),
	'codeowners-errors': () => ({
		type: 'object',
		description: "A list of errors found in a repo's CODEOWNERS file",
		required: ['errors'],
		properties: {
			errors: {
				type: 'array',
				items: {
					type: 'object',
					required: ['line', 'column', 'kind', 'message', 'path'],
					properties: {
						line: {
							type: 'integer',
							description: 'The line number where this errors occurs.',
						},
						column: {
							type: 'integer',
							description: 'The column number where this errors occurs.',
						},
						source: {
							type: 'string',
							description: 'The contents of the line where the error occurs.',
						},
						kind: { type: 'string', description: 'The type of error.' },
						suggestion: {
							type: 'string',
							nullable: true,
							description:
								'Suggested action to fix the error. This will usually be `null`, but is provided for some common errors.',
						},
						message: {
							type: 'string',
							description:
								'A human-readable description of the error, combining information from multiple fields, laid out for display in a monospaced typeface (for example, a command-line setting).',
						},
						path: {
							type: 'string',
							description: 'The path of the file where the error occured.',
						},
					},
				},
			},
		},
	}),
	codespace: () => ({
		type: 'object',
		description: 'A codespace.',
		required: [
			'id',
			'name',
			'environment_id',
			'owner',
			'billable_owner',
			'repository',
			'machine',
			'prebuild',
			'created_at',
			'updated_at',
			'last_used_at',
			'state',
			'url',
			'git_status',
			'location',
			'idle_timeout_minutes',
			'web_url',
			'machines_url',
			'start_url',
			'stop_url',
			'pulls_url',
			'recent_folders',
		],
		properties: {
			id: { type: 'integer', format: 'int64' },
			name: {
				type: 'string',
				description: 'Automatically generated name of this codespace.',
			},
			display_name: {
				type: 'string',
				nullable: true,
				description: 'Display name for this codespace.',
			},
			environment_id: {
				type: 'string',
				nullable: true,
				description: "UUID identifying this codespace's environment.",
			},
			owner: { $ref: 'simple-user' },
			billable_owner: { $ref: 'simple-user' },
			repository: { $ref: 'minimal-repository' },
			machine: { $ref: 'nullable-codespace-machine' },
			devcontainer_path: {
				type: 'string',
				nullable: true,
				description:
					'Path to devcontainer.json from repo root used to create Codespace.',
			},
			prebuild: {
				type: 'boolean',
				nullable: true,
				description: 'Whether the codespace was created from a prebuild.',
			},
			created_at: { type: 'string', format: 'date-time' },
			updated_at: { type: 'string', format: 'date-time' },
			last_used_at: {
				type: 'string',
				format: 'date-time',
				description: 'Last known time this codespace was started.',
			},
			state: {
				type: 'string',
				description: 'State of this codespace.',
				enum: [
					'Unknown',
					'Created',
					'Queued',
					'Provisioning',
					'Available',
					'Awaiting',
					'Unavailable',
					'Deleted',
					'Moved',
					'Shutdown',
					'Archived',
					'Starting',
					'ShuttingDown',
					'Failed',
					'Exporting',
					'Updating',
					'Rebuilding',
				],
			},
			url: {
				type: 'string',
				format: 'uri',
				description: 'API URL for this codespace.',
			},
			git_status: {
				type: 'object',
				description: "Details about the codespace's git repository.",
				properties: {
					ahead: {
						type: 'integer',
						description:
							'The number of commits the local repository is ahead of the remote.',
					},
					behind: {
						type: 'integer',
						description:
							'The number of commits the local repository is behind the remote.',
					},
					has_unpushed_changes: {
						type: 'boolean',
						description: 'Whether the local repository has unpushed changes.',
					},
					has_uncommitted_changes: {
						type: 'boolean',
						description:
							'Whether the local repository has uncommitted changes.',
					},
					ref: {
						type: 'string',
						description:
							'The current branch (or SHA if in detached HEAD state) of the local repository.',
					},
				},
			},
			location: {
				type: 'string',
				description: 'The initally assigned location of a new codespace.',
				enum: ['EastUs', 'SouthEastAsia', 'WestEurope', 'WestUs2'],
			},
			idle_timeout_minutes: {
				type: 'integer',
				nullable: true,
				description:
					'The number of minutes of inactivity after which this codespace will be automatically stopped.',
			},
			web_url: {
				type: 'string',
				format: 'uri',
				description: 'URL to access this codespace on the web.',
			},
			machines_url: {
				type: 'string',
				format: 'uri',
				description:
					'API URL to access available alternate machine types for this codespace.',
			},
			start_url: {
				type: 'string',
				format: 'uri',
				description: 'API URL to start this codespace.',
			},
			stop_url: {
				type: 'string',
				format: 'uri',
				description: 'API URL to stop this codespace.',
			},
			publish_url: {
				type: 'string',
				format: 'uri',
				nullable: true,
				description: 'API URL to publish this codespace to a new repository.',
			},
			pulls_url: {
				type: 'string',
				format: 'uri',
				nullable: true,
				description:
					'API URL for the Pull Request associated with this codespace, if any.',
			},
			recent_folders: { type: 'array', items: { type: 'string' } },
			runtime_constraints: {
				type: 'object',
				properties: {
					allowed_port_privacy_settings: {
						type: 'array',
						nullable: true,
						description:
							'The privacy settings a user can select from when forwarding a port.',
						items: { type: 'string' },
					},
				},
			},
			pending_operation: {
				type: 'boolean',
				nullable: true,
				description:
					'Whether or not a codespace has a pending async operation. This would mean that the codespace is temporarily unavailable. The only thing that you can do with a codespace in this state is delete it.',
			},
			pending_operation_disabled_reason: {
				type: 'string',
				nullable: true,
				description:
					'Text to show user when codespace is disabled by a pending operation',
			},
			idle_timeout_notice: {
				type: 'string',
				nullable: true,
				description:
					'Text to show user when codespace idle timeout minutes has been overriden by an organization policy',
			},
			retention_period_minutes: {
				type: 'integer',
				nullable: true,
				description:
					'Duration in minutes after codespace has gone idle in which it will be deleted. Must be integer minutes between 0 and 43200 (30 days).',
			},
			retention_expires_at: {
				type: 'string',
				format: 'date-time',
				nullable: true,
				description:
					'When a codespace will be auto-deleted based on the "retention_period_minutes" and "last_used_at"',
			},
			last_known_stop_notice: {
				type: 'string',
				nullable: true,
				description:
					'The text to display to a user when a codespace has been stopped for a potentially actionable reason.',
			},
		},
	}),
	'codespace-export-details': () => ({
		type: 'object',
		description:
			'An export of a codespace. Also, latest export details for a codespace can be fetched with id = latest',
		properties: {
			state: {
				type: 'string',
				nullable: true,
				description: 'State of the latest export',
			},
			completed_at: {
				type: 'string',
				format: 'date-time',
				nullable: true,
				description: 'Completion time of the last export operation',
			},
			branch: {
				type: 'string',
				nullable: true,
				description: 'Name of the exported branch',
			},
			sha: {
				type: 'string',
				nullable: true,
				description: 'Git commit SHA of the exported branch',
			},
			id: { type: 'string', description: 'Id for the export details' },
			export_url: {
				type: 'string',
				description: 'Url for fetching export details',
			},
			html_url: {
				type: 'string',
				nullable: true,
				description: 'Web url for the exported branch',
			},
		},
	}),
	'codespace-machine': () => ({
		type: 'object',
		description: 'A description of the machine powering a codespace.',
		required: [
			'name',
			'display_name',
			'operating_system',
			'storage_in_bytes',
			'memory_in_bytes',
			'cpus',
			'prebuild_availability',
		],
		properties: {
			name: { type: 'string', description: 'The name of the machine.' },
			display_name: {
				type: 'string',
				description:
					'The display name of the machine includes cores, memory, and storage.',
			},
			operating_system: {
				type: 'string',
				description: 'The operating system of the machine.',
			},
			storage_in_bytes: {
				type: 'integer',
				description: 'How much storage is available to the codespace.',
			},
			memory_in_bytes: {
				type: 'integer',
				description: 'How much memory is available to the codespace.',
			},
			cpus: {
				type: 'integer',
				description: 'How many cores are available to the codespace.',
			},
			prebuild_availability: {
				type: 'string',
				nullable: true,
				description:
					'Whether a prebuild is currently available when creating a codespace for this machine and repository. If a branch was not specified as a ref, the default branch will be assumed. Value will be "null" if prebuilds are not supported or prebuild availability could not be determined. Value will be "none" if no prebuild is available. Latest values "ready" and "in_progress" indicate the prebuild availability status.',
				enum: ['none', 'ready', 'in_progress'],
			},
		},
	}),
	'codespace-with-full-repository': () => ({
		type: 'object',
		description: 'A codespace.',
		required: [
			'id',
			'name',
			'environment_id',
			'owner',
			'billable_owner',
			'repository',
			'machine',
			'prebuild',
			'created_at',
			'updated_at',
			'last_used_at',
			'state',
			'url',
			'git_status',
			'location',
			'idle_timeout_minutes',
			'web_url',
			'machines_url',
			'start_url',
			'stop_url',
			'pulls_url',
			'recent_folders',
		],
		properties: {
			id: { type: 'integer', format: 'int64' },
			name: {
				type: 'string',
				description: 'Automatically generated name of this codespace.',
			},
			display_name: {
				type: 'string',
				nullable: true,
				description: 'Display name for this codespace.',
			},
			environment_id: {
				type: 'string',
				nullable: true,
				description: "UUID identifying this codespace's environment.",
			},
			owner: { $ref: 'simple-user' },
			billable_owner: { $ref: 'simple-user' },
			repository: { $ref: 'full-repository' },
			machine: { $ref: 'nullable-codespace-machine' },
			devcontainer_path: {
				type: 'string',
				nullable: true,
				description:
					'Path to devcontainer.json from repo root used to create Codespace.',
			},
			prebuild: {
				type: 'boolean',
				nullable: true,
				description: 'Whether the codespace was created from a prebuild.',
			},
			created_at: { type: 'string', format: 'date-time' },
			updated_at: { type: 'string', format: 'date-time' },
			last_used_at: {
				type: 'string',
				format: 'date-time',
				description: 'Last known time this codespace was started.',
			},
			state: {
				type: 'string',
				description: 'State of this codespace.',
				enum: [
					'Unknown',
					'Created',
					'Queued',
					'Provisioning',
					'Available',
					'Awaiting',
					'Unavailable',
					'Deleted',
					'Moved',
					'Shutdown',
					'Archived',
					'Starting',
					'ShuttingDown',
					'Failed',
					'Exporting',
					'Updating',
					'Rebuilding',
				],
			},
			url: {
				type: 'string',
				format: 'uri',
				description: 'API URL for this codespace.',
			},
			git_status: {
				type: 'object',
				description: "Details about the codespace's git repository.",
				properties: {
					ahead: {
						type: 'integer',
						description:
							'The number of commits the local repository is ahead of the remote.',
					},
					behind: {
						type: 'integer',
						description:
							'The number of commits the local repository is behind the remote.',
					},
					has_unpushed_changes: {
						type: 'boolean',
						description: 'Whether the local repository has unpushed changes.',
					},
					has_uncommitted_changes: {
						type: 'boolean',
						description:
							'Whether the local repository has uncommitted changes.',
					},
					ref: {
						type: 'string',
						description:
							'The current branch (or SHA if in detached HEAD state) of the local repository.',
					},
				},
			},
			location: {
				type: 'string',
				description: 'The initally assigned location of a new codespace.',
				enum: ['EastUs', 'SouthEastAsia', 'WestEurope', 'WestUs2'],
			},
			idle_timeout_minutes: {
				type: 'integer',
				nullable: true,
				description:
					'The number of minutes of inactivity after which this codespace will be automatically stopped.',
			},
			web_url: {
				type: 'string',
				format: 'uri',
				description: 'URL to access this codespace on the web.',
			},
			machines_url: {
				type: 'string',
				format: 'uri',
				description:
					'API URL to access available alternate machine types for this codespace.',
			},
			start_url: {
				type: 'string',
				format: 'uri',
				description: 'API URL to start this codespace.',
			},
			stop_url: {
				type: 'string',
				format: 'uri',
				description: 'API URL to stop this codespace.',
			},
			publish_url: {
				type: 'string',
				format: 'uri',
				nullable: true,
				description: 'API URL to publish this codespace to a new repository.',
			},
			pulls_url: {
				type: 'string',
				format: 'uri',
				nullable: true,
				description:
					'API URL for the Pull Request associated with this codespace, if any.',
			},
			recent_folders: { type: 'array', items: { type: 'string' } },
			runtime_constraints: {
				type: 'object',
				properties: {
					allowed_port_privacy_settings: {
						type: 'array',
						nullable: true,
						description:
							'The privacy settings a user can select from when forwarding a port.',
						items: { type: 'string' },
					},
				},
			},
			pending_operation: {
				type: 'boolean',
				nullable: true,
				description:
					'Whether or not a codespace has a pending async operation. This would mean that the codespace is temporarily unavailable. The only thing that you can do with a codespace in this state is delete it.',
			},
			pending_operation_disabled_reason: {
				type: 'string',
				nullable: true,
				description:
					'Text to show user when codespace is disabled by a pending operation',
			},
			idle_timeout_notice: {
				type: 'string',
				nullable: true,
				description:
					'Text to show user when codespace idle timeout minutes has been overriden by an organization policy',
			},
			retention_period_minutes: {
				type: 'integer',
				nullable: true,
				description:
					'Duration in minutes after codespace has gone idle in which it will be deleted. Must be integer minutes between 0 and 43200 (30 days).',
			},
			retention_expires_at: {
				type: 'string',
				format: 'date-time',
				nullable: true,
				description:
					'When a codespace will be auto-deleted based on the "retention_period_minutes" and "last_used_at"',
			},
		},
	}),
	'codespaces-org-secret': () => ({
		type: 'object',
		description: 'Secrets for a GitHub Codespace.',
		required: ['name', 'created_at', 'updated_at', 'visibility'],
		properties: {
			name: { type: 'string', description: 'The name of the secret' },
			created_at: {
				type: 'string',
				format: 'date-time',
				description:
					"The date and time at which the secret was created, in ISO 8601 format':' YYYY-MM-DDTHH:MM:SSZ.",
			},
			updated_at: {
				type: 'string',
				format: 'date-time',
				description:
					"The date and time at which the secret was created, in ISO 8601 format':' YYYY-MM-DDTHH:MM:SSZ.",
			},
			visibility: {
				type: 'string',
				description:
					'The type of repositories in the organization that the secret is visible to',
				enum: ['all', 'private', 'selected'],
			},
			selected_repositories_url: {
				type: 'string',
				format: 'uri',
				description:
					'The API URL at which the list of repositories this secret is visible to can be retrieved',
			},
		},
	}),
	'codespaces-permissions-check-for-devcontainer': () => ({
		type: 'object',
		description: 'Permission check result for a given devcontainer config.',
		required: ['accepted'],
		properties: {
			accepted: {
				type: 'boolean',
				description:
					'Whether the user has accepted the permissions defined by the devcontainer config',
			},
		},
	}),
	'codespaces-public-key': () => ({
		type: 'object',
		description: 'The public key used for setting Codespaces secrets.',
		required: ['key_id', 'key'],
		properties: {
			key_id: { type: 'string', description: 'The identifier for the key.' },
			key: { type: 'string', description: 'The Base64 encoded public key.' },
			id: { type: 'integer' },
			url: { type: 'string' },
			title: { type: 'string' },
			created_at: { type: 'string' },
		},
	}),
	'codespaces-secret': () => ({
		type: 'object',
		description: 'Secrets for a GitHub Codespace.',
		required: [
			'name',
			'created_at',
			'updated_at',
			'visibility',
			'selected_repositories_url',
		],
		properties: {
			name: { type: 'string', description: 'The name of the secret' },
			created_at: {
				type: 'string',
				format: 'date-time',
				description:
					"The date and time at which the secret was created, in ISO 8601 format':' YYYY-MM-DDTHH:MM:SSZ.",
			},
			updated_at: {
				type: 'string',
				format: 'date-time',
				description:
					"The date and time at which the secret was last updated, in ISO 8601 format':' YYYY-MM-DDTHH:MM:SSZ.",
			},
			visibility: {
				type: 'string',
				description:
					'The type of repositories in the organization that the secret is visible to',
				enum: ['all', 'private', 'selected'],
			},
			selected_repositories_url: {
				type: 'string',
				format: 'uri',
				description:
					'The API URL at which the list of repositories this secret is visible to can be retrieved',
			},
		},
	}),
	'codespaces-user-public-key': () => ({
		type: 'object',
		description: "The public key used for setting user Codespaces' Secrets.",
		required: ['key_id', 'key'],
		properties: {
			key_id: { type: 'string', description: 'The identifier for the key.' },
			key: { type: 'string', description: 'The Base64 encoded public key.' },
		},
	}),
	collaborator: () => ({
		type: 'object',
		description: 'Collaborator',
		required: [
			'avatar_url',
			'events_url',
			'followers_url',
			'following_url',
			'gists_url',
			'gravatar_id',
			'html_url',
			'id',
			'node_id',
			'login',
			'organizations_url',
			'received_events_url',
			'repos_url',
			'site_admin',
			'starred_url',
			'subscriptions_url',
			'type',
			'url',
			'role_name',
		],
		properties: {
			login: { type: 'string' },
			id: { type: 'integer', format: 'int64' },
			email: { type: 'string', nullable: true },
			name: { type: 'string', nullable: true },
			node_id: { type: 'string' },
			avatar_url: { type: 'string', format: 'uri' },
			gravatar_id: { type: 'string', nullable: true },
			url: { type: 'string', format: 'uri' },
			html_url: { type: 'string', format: 'uri' },
			followers_url: { type: 'string', format: 'uri' },
			following_url: { type: 'string' },
			gists_url: { type: 'string' },
			starred_url: { type: 'string' },
			subscriptions_url: { type: 'string', format: 'uri' },
			organizations_url: { type: 'string', format: 'uri' },
			repos_url: { type: 'string', format: 'uri' },
			events_url: { type: 'string' },
			received_events_url: { type: 'string', format: 'uri' },
			type: { type: 'string' },
			site_admin: { type: 'boolean' },
			permissions: {
				type: 'object',
				required: ['pull', 'push', 'admin'],
				properties: {
					pull: { type: 'boolean' },
					triage: { type: 'boolean' },
					push: { type: 'boolean' },
					maintain: { type: 'boolean' },
					admin: { type: 'boolean' },
				},
			},
			role_name: { type: 'string' },
			user_view_type: { type: 'string' },
		},
	}),
	'combined-commit-status': () => ({
		type: 'object',
		description: 'Combined Commit Status',
		required: [
			'state',
			'sha',
			'total_count',
			'statuses',
			'repository',
			'commit_url',
			'url',
		],
		properties: {
			state: { type: 'string' },
			statuses: { type: 'array', items: { $ref: 'simple-commit-status' } },
			sha: { type: 'string' },
			total_count: { type: 'integer' },
			repository: { $ref: 'minimal-repository' },
			commit_url: { type: 'string', format: 'uri' },
			url: { type: 'string', format: 'uri' },
		},
	}),
};
