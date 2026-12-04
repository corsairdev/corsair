// Generated from github/rest-api-description@cc4c0f2eadf3 (2022-11-28). Run the GitHub generator to update.
// Entries are GithubOperation values; manifest.ts reads them.
export const operationData1: Record<string, () => unknown> = {
	'actions.listWorkflowRuns': () => ({
		id: 'actions.listWorkflowRuns',
		method: 'GET',
		path: '/repos/{owner}/{repo}/actions/workflows/{workflow_id}/runs',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['workflow_id', 'path', 'workflow_id'],
			['actor', 'query', 'actor'],
			['branch', 'query', 'branch'],
			['event', 'query', 'event'],
			['status', 'query', 'status'],
			['per_page', 'query', 'per_page'],
			['page', 'query', 'page'],
			['created', 'query', 'created'],
			['exclude_pull_requests', 'query', 'exclude_pull_requests'],
			['check_suite_id', 'query', 'check_suite_id'],
			['head_sha', 'query', 'head_sha'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository without the `.git` extension. The name is not case sensitive.',
				},
				workflow_id: {
					oneOf: [{ type: 'integer' }, { type: 'string' }],
					description:
						'The ID of the workflow. You can also pass the workflow file name as a string.',
				},
				actor: {
					type: 'string',
					description:
						"Returns someone's workflow runs. Use the login for the user who created the `push` associated with the check suite or workflow run.",
				},
				branch: {
					type: 'string',
					description:
						'Returns workflow runs associated with a branch. Use the name of the branch of the `push`.',
				},
				event: {
					type: 'string',
					description:
						'Returns workflow run triggered by the event you specify. For example, `push`, `pull_request` or `issue`. For more information, see "[Events that trigger workflows](https://docs.github.com/actions/automating-your-workflow-with-github-actions/events-that-trigger-workflows)."',
				},
				status: {
					type: 'string',
					enum: [
						'completed',
						'action_required',
						'cancelled',
						'failure',
						'neutral',
						'skipped',
						'stale',
						'success',
						'timed_out',
						'in_progress',
						'queued',
						'requested',
						'waiting',
						'pending',
					],
					description:
						'Returns workflow runs with the check run `status` or `conclusion` that you specify. For example, a conclusion can be `success` or a status can be `in_progress`. Only GitHub Actions can set a status of `waiting`, `pending`, or `requested`.',
				},
				per_page: {
					type: 'integer',
					description:
						'The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
				},
				page: {
					type: 'integer',
					description:
						'The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
				},
				created: {
					type: 'string',
					format: 'date-time',
					description:
						'Returns workflow runs created within the given date-time range. For more information on the syntax, see "[Understanding the search syntax](https://docs.github.com/search-github/getting-started-with-searching-on-github/understanding-the-search-syntax#query-for-dates)."',
				},
				exclude_pull_requests: {
					type: 'boolean',
					description:
						'If `true` pull requests are omitted from the response (empty array).',
				},
				check_suite_id: {
					type: 'integer',
					format: 'int64',
					description:
						'Returns workflow runs with the `check_suite_id` that you specify.',
				},
				head_sha: {
					type: 'string',
					description:
						'Only returns workflow runs that are associated with the specified `head_sha`.',
				},
			},
			required: ['owner', 'repo', 'workflow_id'],
		},
		output: {
			type: 'object',
			required: ['total_count', 'workflow_runs'],
			properties: {
				total_count: { type: 'integer' },
				workflow_runs: { type: 'array', items: { $ref: 'workflow-run' } },
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.reRunJobForWorkflowRun': () => ({
		id: 'actions.reRunJobForWorkflowRun',
		method: 'POST',
		path: '/repos/{owner}/{repo}/actions/jobs/{job_id}/rerun',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['job_id', 'path', 'job_id'],
			['enable_debug_logging', 'body', 'enable_debug_logging'],
			['enable_debugger', 'body', 'enable_debugger'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository without the `.git` extension. The name is not case sensitive.',
				},
				job_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the job.',
				},
				enable_debug_logging: {
					type: 'boolean',
					description: 'Whether to enable debug logging for the re-run.',
				},
				enable_debugger: {
					type: 'boolean',
					description:
						'Whether to enable the debugger for the re-run of this job.',
				},
			},
			required: ['job_id', 'owner', 'repo'],
		},
		output: { $ref: 'empty-object' },
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.reRunWorkflow': () => ({
		id: 'actions.reRunWorkflow',
		method: 'POST',
		path: '/repos/{owner}/{repo}/actions/runs/{run_id}/rerun',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['run_id', 'path', 'run_id'],
			['enable_debug_logging', 'body', 'enable_debug_logging'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository without the `.git` extension. The name is not case sensitive.',
				},
				run_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the workflow run.',
				},
				enable_debug_logging: {
					type: 'boolean',
					description: 'Whether to enable debug logging for the re-run.',
				},
			},
			required: ['owner', 'repo', 'run_id'],
		},
		output: { $ref: 'empty-object' },
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.reRunWorkflowFailedJobs': () => ({
		id: 'actions.reRunWorkflowFailedJobs',
		method: 'POST',
		path: '/repos/{owner}/{repo}/actions/runs/{run_id}/rerun-failed-jobs',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['run_id', 'path', 'run_id'],
			['enable_debug_logging', 'body', 'enable_debug_logging'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository without the `.git` extension. The name is not case sensitive.',
				},
				run_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the workflow run.',
				},
				enable_debug_logging: {
					type: 'boolean',
					description: 'Whether to enable debug logging for the re-run.',
				},
			},
			required: ['owner', 'repo', 'run_id'],
		},
		output: { $ref: 'empty-object' },
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.removeAllCustomLabelsFromSelfHostedRunnerForOrg': () => ({
		id: 'actions.removeAllCustomLabelsFromSelfHostedRunnerForOrg',
		method: 'DELETE',
		path: '/orgs/{org}/actions/runners/{runner_id}/labels',
		request: 'none',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['runner_id', 'path', 'runner_id'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				runner_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'Unique identifier of the self-hosted runner.',
				},
			},
			required: ['org', 'runner_id'],
		},
		output: {
			type: 'object',
			required: ['total_count', 'labels'],
			properties: {
				total_count: { type: 'integer' },
				labels: { type: 'array', items: { $ref: 'runner-label' } },
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.removeAllCustomLabelsFromSelfHostedRunnerForRepo': () => ({
		id: 'actions.removeAllCustomLabelsFromSelfHostedRunnerForRepo',
		method: 'DELETE',
		path: '/repos/{owner}/{repo}/actions/runners/{runner_id}/labels',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['runner_id', 'path', 'runner_id'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository without the `.git` extension. The name is not case sensitive.',
				},
				runner_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'Unique identifier of the self-hosted runner.',
				},
			},
			required: ['owner', 'repo', 'runner_id'],
		},
		output: {
			type: 'object',
			required: ['total_count', 'labels'],
			properties: {
				total_count: { type: 'integer' },
				labels: { type: 'array', items: { $ref: 'runner-label' } },
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.removeCustomLabelFromSelfHostedRunnerForOrg': () => ({
		id: 'actions.removeCustomLabelFromSelfHostedRunnerForOrg',
		method: 'DELETE',
		path: '/orgs/{org}/actions/runners/{runner_id}/labels/{name}',
		request: 'none',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['runner_id', 'path', 'runner_id'],
			['name', 'path', 'name'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				runner_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'Unique identifier of the self-hosted runner.',
				},
				name: {
					type: 'string',
					description: "The name of a self-hosted runner's custom label.",
				},
			},
			required: ['name', 'org', 'runner_id'],
		},
		output: {
			type: 'object',
			required: ['total_count', 'labels'],
			properties: {
				total_count: { type: 'integer' },
				labels: { type: 'array', items: { $ref: 'runner-label' } },
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.removeCustomLabelFromSelfHostedRunnerForRepo': () => ({
		id: 'actions.removeCustomLabelFromSelfHostedRunnerForRepo',
		method: 'DELETE',
		path: '/repos/{owner}/{repo}/actions/runners/{runner_id}/labels/{name}',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['runner_id', 'path', 'runner_id'],
			['name', 'path', 'name'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository without the `.git` extension. The name is not case sensitive.',
				},
				runner_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'Unique identifier of the self-hosted runner.',
				},
				name: {
					type: 'string',
					description: "The name of a self-hosted runner's custom label.",
				},
			},
			required: ['name', 'owner', 'repo', 'runner_id'],
		},
		output: {
			type: 'object',
			required: ['total_count', 'labels'],
			properties: {
				total_count: { type: 'integer' },
				labels: { type: 'array', items: { $ref: 'runner-label' } },
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.removeRepoAccessToSelfHostedRunnerGroupInOrg': () => ({
		id: 'actions.removeRepoAccessToSelfHostedRunnerGroupInOrg',
		method: 'DELETE',
		path: '/orgs/{org}/actions/runner-groups/{runner_group_id}/repositories/{repository_id}',
		request: 'none',
		response: 'empty',
		fields: [
			['org', 'path', 'org'],
			['runner_group_id', 'path', 'runner_group_id'],
			['repository_id', 'path', 'repository_id'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				runner_group_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'Unique identifier of the self-hosted runner group.',
				},
				repository_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the repository.',
				},
			},
			required: ['org', 'repository_id', 'runner_group_id'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'actions.removeSelectedRepoFromOrgSecret': () => ({
		id: 'actions.removeSelectedRepoFromOrgSecret',
		method: 'DELETE',
		path: '/orgs/{org}/actions/secrets/{secret_name}/repositories/{repository_id}',
		request: 'none',
		response: 'empty',
		fields: [
			['org', 'path', 'org'],
			['secret_name', 'path', 'secret_name'],
			['repository_id', 'path', 'repository_id'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				secret_name: { type: 'string', description: 'The name of the secret.' },
				repository_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
				},
			},
			required: ['org', 'repository_id', 'secret_name'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'actions.removeSelectedRepoFromOrgVariable': () => ({
		id: 'actions.removeSelectedRepoFromOrgVariable',
		method: 'DELETE',
		path: '/orgs/{org}/actions/variables/{name}/repositories/{repository_id}',
		request: 'none',
		response: 'empty',
		fields: [
			['org', 'path', 'org'],
			['name', 'path', 'name'],
			['repository_id', 'path', 'repository_id'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				name: { type: 'string', description: 'The name of the variable.' },
				repository_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
				},
			},
			required: ['name', 'org', 'repository_id'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'actions.removeSelfHostedRunnerFromGroupForOrg': () => ({
		id: 'actions.removeSelfHostedRunnerFromGroupForOrg',
		method: 'DELETE',
		path: '/orgs/{org}/actions/runner-groups/{runner_group_id}/runners/{runner_id}',
		request: 'none',
		response: 'empty',
		fields: [
			['org', 'path', 'org'],
			['runner_group_id', 'path', 'runner_group_id'],
			['runner_id', 'path', 'runner_id'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				runner_group_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'Unique identifier of the self-hosted runner group.',
				},
				runner_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'Unique identifier of the self-hosted runner.',
				},
			},
			required: ['org', 'runner_group_id', 'runner_id'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'actions.reviewCustomGatesForRun': () => ({
		id: 'actions.reviewCustomGatesForRun',
		method: 'POST',
		path: '/repos/{owner}/{repo}/actions/runs/{run_id}/deployment_protection_rule',
		request: 'json',
		response: 'empty',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['run_id', 'path', 'run_id'],
			['environment_name', 'body', 'environment_name'],
			['comment', 'body', 'comment'],
			['state', 'body', 'state'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository without the `.git` extension. The name is not case sensitive.',
				},
				run_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the workflow run.',
				},
				environment_name: {
					type: 'string',
					description: 'The name of the environment to approve or reject.',
				},
				comment: {
					anyOf: [
						{
							type: 'string',
							description:
								'Comment associated with the pending deployment protection rule. **Required when state is not provided.**',
						},
						{
							type: 'string',
							description: 'Optional comment to include with the review.',
						},
					],
				},
				state: {
					type: 'string',
					description:
						'Whether to approve or reject deployment to the specified environments.',
					enum: ['approved', 'rejected'],
				},
			},
			required: ['environment_name', 'owner', 'repo', 'run_id'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'actions.reviewPendingDeploymentsForRun': () => ({
		id: 'actions.reviewPendingDeploymentsForRun',
		method: 'POST',
		path: '/repos/{owner}/{repo}/actions/runs/{run_id}/pending_deployments',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['run_id', 'path', 'run_id'],
			['environment_ids', 'body', 'environment_ids'],
			['state', 'body', 'state'],
			['comment', 'body', 'comment'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository without the `.git` extension. The name is not case sensitive.',
				},
				run_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the workflow run.',
				},
				environment_ids: {
					type: 'array',
					description: 'The list of environment ids to approve or reject',
					items: { type: 'integer' },
				},
				state: {
					type: 'string',
					description:
						'Whether to approve or reject deployment to the specified environments.',
					enum: ['approved', 'rejected'],
				},
				comment: {
					type: 'string',
					description: 'A comment to accompany the deployment review',
				},
			},
			required: [
				'comment',
				'environment_ids',
				'owner',
				'repo',
				'run_id',
				'state',
			],
		},
		output: { type: 'array', items: { $ref: 'deployment' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.setActionsCacheRetentionLimitForEnterprise': () => ({
		id: 'actions.setActionsCacheRetentionLimitForEnterprise',
		method: 'PUT',
		path: '/enterprises/{enterprise}/actions/cache/retention-limit',
		request: 'json',
		response: 'empty',
		fields: [
			['enterprise', 'path', 'enterprise'],
			['max_cache_retention_days', 'body', 'max_cache_retention_days'],
		],
		input: {
			type: 'object',
			properties: {
				enterprise: {
					type: 'string',
					description: 'The slug version of the enterprise name.',
				},
				max_cache_retention_days: {
					type: 'integer',
					description:
						'For repositories & organizations in an enterprise, the maximum duration, in days, for which caches in a repository may be retained.',
				},
			},
			required: ['enterprise'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'actions.setActionsCacheRetentionLimitForOrganization': () => ({
		id: 'actions.setActionsCacheRetentionLimitForOrganization',
		method: 'PUT',
		path: '/organizations/{org}/actions/cache/retention-limit',
		request: 'json',
		response: 'empty',
		fields: [
			['org', 'path', 'org'],
			['max_cache_retention_days', 'body', 'max_cache_retention_days'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				max_cache_retention_days: {
					type: 'integer',
					description:
						'For repositories in this organization, the maximum duration, in days, for which caches in a repository may be retained.',
				},
			},
			required: ['org'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'actions.setActionsCacheRetentionLimitForRepository': () => ({
		id: 'actions.setActionsCacheRetentionLimitForRepository',
		method: 'PUT',
		path: '/repos/{owner}/{repo}/actions/cache/retention-limit',
		request: 'json',
		response: 'empty',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['max_cache_retention_days', 'body', 'max_cache_retention_days'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository without the `.git` extension. The name is not case sensitive.',
				},
				max_cache_retention_days: {
					type: 'integer',
					description:
						'The maximum number of days to keep caches in this repository.',
				},
			},
			required: ['owner', 'repo'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'actions.setActionsCacheStorageLimitForEnterprise': () => ({
		id: 'actions.setActionsCacheStorageLimitForEnterprise',
		method: 'PUT',
		path: '/enterprises/{enterprise}/actions/cache/storage-limit',
		request: 'json',
		response: 'empty',
		fields: [
			['enterprise', 'path', 'enterprise'],
			['max_cache_size_gb', 'body', 'max_cache_size_gb'],
		],
		input: {
			type: 'object',
			properties: {
				enterprise: {
					type: 'string',
					description: 'The slug version of the enterprise name.',
				},
				max_cache_size_gb: {
					type: 'integer',
					description:
						'For repositories & organizations in an enterprise, the maximum size limit for the sum of all caches in a repository, in gigabytes.',
				},
			},
			required: ['enterprise'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'actions.setActionsCacheStorageLimitForOrganization': () => ({
		id: 'actions.setActionsCacheStorageLimitForOrganization',
		method: 'PUT',
		path: '/organizations/{org}/actions/cache/storage-limit',
		request: 'json',
		response: 'empty',
		fields: [
			['org', 'path', 'org'],
			['max_cache_size_gb', 'body', 'max_cache_size_gb'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				max_cache_size_gb: {
					type: 'integer',
					description:
						'For repositories in the organization, the maximum size limit for the sum of all caches in a repository, in gigabytes.',
				},
			},
			required: ['org'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'actions.setActionsCacheStorageLimitForRepository': () => ({
		id: 'actions.setActionsCacheStorageLimitForRepository',
		method: 'PUT',
		path: '/repos/{owner}/{repo}/actions/cache/storage-limit',
		request: 'json',
		response: 'empty',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['max_cache_size_gb', 'body', 'max_cache_size_gb'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository without the `.git` extension. The name is not case sensitive.',
				},
				max_cache_size_gb: {
					type: 'integer',
					description:
						'The maximum total cache size for this repository, in gigabytes.',
				},
			},
			required: ['owner', 'repo'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'actions.setAllowedActionsOrganization': () => ({
		id: 'actions.setAllowedActionsOrganization',
		method: 'PUT',
		path: '/orgs/{org}/actions/permissions/selected-actions',
		request: 'json',
		response: 'empty',
		fields: [
			['org', 'path', 'org'],
			['github_owned_allowed', 'body', 'github_owned_allowed'],
			['verified_allowed', 'body', 'verified_allowed'],
			['patterns_allowed', 'body', 'patterns_allowed'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				github_owned_allowed: {
					type: 'boolean',
					description:
						'Whether GitHub-owned actions are allowed. For example, this includes the actions in the `actions` organization.',
				},
				verified_allowed: {
					type: 'boolean',
					description:
						'Whether actions from GitHub Marketplace verified creators are allowed. Set to `true` to allow all actions by GitHub Marketplace verified creators.',
				},
				patterns_allowed: {
					type: 'array',
					description:
						'Specifies a list of string-matching patterns to allow specific action(s) and reusable workflow(s). Wildcards, tags, and SHAs are allowed. For example, `monalisa/octocat@*`, `monalisa/octocat@v2`, `monalisa/*`. > [!NOTE] > The `patterns_allowed` setting only applies to public repositories.',
					items: { type: 'string' },
				},
			},
			required: ['org'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'actions.setAllowedActionsRepository': () => ({
		id: 'actions.setAllowedActionsRepository',
		method: 'PUT',
		path: '/repos/{owner}/{repo}/actions/permissions/selected-actions',
		request: 'json',
		response: 'empty',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['github_owned_allowed', 'body', 'github_owned_allowed'],
			['verified_allowed', 'body', 'verified_allowed'],
			['patterns_allowed', 'body', 'patterns_allowed'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository without the `.git` extension. The name is not case sensitive.',
				},
				github_owned_allowed: {
					type: 'boolean',
					description:
						'Whether GitHub-owned actions are allowed. For example, this includes the actions in the `actions` organization.',
				},
				verified_allowed: {
					type: 'boolean',
					description:
						'Whether actions from GitHub Marketplace verified creators are allowed. Set to `true` to allow all actions by GitHub Marketplace verified creators.',
				},
				patterns_allowed: {
					type: 'array',
					description:
						'Specifies a list of string-matching patterns to allow specific action(s) and reusable workflow(s). Wildcards, tags, and SHAs are allowed. For example, `monalisa/octocat@*`, `monalisa/octocat@v2`, `monalisa/*`. > [!NOTE] > The `patterns_allowed` setting only applies to public repositories.',
					items: { type: 'string' },
				},
			},
			required: ['owner', 'repo'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'actions.setArtifactAndLogRetentionSettingsOrganization': () => ({
		id: 'actions.setArtifactAndLogRetentionSettingsOrganization',
		method: 'PUT',
		path: '/orgs/{org}/actions/permissions/artifact-and-log-retention',
		request: 'json',
		response: 'empty',
		fields: [
			['org', 'path', 'org'],
			['days', 'body', 'days'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				days: {
					type: 'integer',
					description:
						'The number of days to retain checks, workflow runs, commit statuses, artifacts, and logs',
				},
			},
			required: ['days', 'org'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'actions.setArtifactAndLogRetentionSettingsRepository': () => ({
		id: 'actions.setArtifactAndLogRetentionSettingsRepository',
		method: 'PUT',
		path: '/repos/{owner}/{repo}/actions/permissions/artifact-and-log-retention',
		request: 'json',
		response: 'empty',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['days', 'body', 'days'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository without the `.git` extension. The name is not case sensitive.',
				},
				days: {
					type: 'integer',
					description:
						'The number of days to retain checks, workflow runs, commit statuses, artifacts, and logs',
				},
			},
			required: ['days', 'owner', 'repo'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'actions.setCustomLabelsForSelfHostedRunnerForOrg': () => ({
		id: 'actions.setCustomLabelsForSelfHostedRunnerForOrg',
		method: 'PUT',
		path: '/orgs/{org}/actions/runners/{runner_id}/labels',
		request: 'json',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['runner_id', 'path', 'runner_id'],
			['labels', 'body', 'labels'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				runner_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'Unique identifier of the self-hosted runner.',
				},
				labels: {
					type: 'array',
					description:
						'The names of the custom labels to set for the runner. You can pass an empty array to remove all custom labels.',
					minItems: 0,
					maxItems: 100,
					items: { type: 'string' },
				},
			},
			required: ['labels', 'org', 'runner_id'],
		},
		output: {
			type: 'object',
			required: ['total_count', 'labels'],
			properties: {
				total_count: { type: 'integer' },
				labels: { type: 'array', items: { $ref: 'runner-label' } },
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.setCustomLabelsForSelfHostedRunnerForRepo': () => ({
		id: 'actions.setCustomLabelsForSelfHostedRunnerForRepo',
		method: 'PUT',
		path: '/repos/{owner}/{repo}/actions/runners/{runner_id}/labels',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['runner_id', 'path', 'runner_id'],
			['labels', 'body', 'labels'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository without the `.git` extension. The name is not case sensitive.',
				},
				runner_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'Unique identifier of the self-hosted runner.',
				},
				labels: {
					type: 'array',
					description:
						'The names of the custom labels to set for the runner. You can pass an empty array to remove all custom labels.',
					minItems: 0,
					maxItems: 100,
					items: { type: 'string' },
				},
			},
			required: ['labels', 'owner', 'repo', 'runner_id'],
		},
		output: {
			type: 'object',
			required: ['total_count', 'labels'],
			properties: {
				total_count: { type: 'integer' },
				labels: { type: 'array', items: { $ref: 'runner-label' } },
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.setCustomOidcSubClaimForRepo': () => ({
		id: 'actions.setCustomOidcSubClaimForRepo',
		method: 'PUT',
		path: '/repos/{owner}/{repo}/actions/oidc/customization/sub',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['use_default', 'body', 'use_default'],
			['include_claim_keys', 'body', 'include_claim_keys'],
			['use_immutable_subject', 'body', 'use_immutable_subject'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository without the `.git` extension. The name is not case sensitive.',
				},
				use_default: {
					type: 'boolean',
					description:
						'Whether to use the default template or not. If `true`, the `include_claim_keys` field is ignored.',
				},
				include_claim_keys: {
					type: 'array',
					description:
						'Array of unique strings. Each claim key can only contain alphanumeric characters and underscores.',
					items: { type: 'string' },
				},
				use_immutable_subject: {
					type: 'boolean',
					description:
						'Whether to opt in to the immutable OIDC subject claim format for this repository. When `true`, OIDC tokens will use a stable, repository-ID-based `sub` claim.',
				},
			},
			required: ['owner', 'repo', 'use_default'],
		},
		output: { $ref: 'empty-object' },
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.setForkPrContributorApprovalPermissionsOrganization': () => ({
		id: 'actions.setForkPrContributorApprovalPermissionsOrganization',
		method: 'PUT',
		path: '/orgs/{org}/actions/permissions/fork-pr-contributor-approval',
		request: 'json',
		response: 'empty',
		fields: [
			['org', 'path', 'org'],
			['approval_policy', 'body', 'approval_policy'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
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
			required: ['approval_policy', 'org'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'actions.setForkPrContributorApprovalPermissionsRepository': () => ({
		id: 'actions.setForkPrContributorApprovalPermissionsRepository',
		method: 'PUT',
		path: '/repos/{owner}/{repo}/actions/permissions/fork-pr-contributor-approval',
		request: 'json',
		response: 'empty',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['approval_policy', 'body', 'approval_policy'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository without the `.git` extension. The name is not case sensitive.',
				},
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
			required: ['approval_policy', 'owner', 'repo'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'actions.setGithubActionsDefaultWorkflowPermissionsOrganization': () => ({
		id: 'actions.setGithubActionsDefaultWorkflowPermissionsOrganization',
		method: 'PUT',
		path: '/orgs/{org}/actions/permissions/workflow',
		request: 'json',
		response: 'empty',
		fields: [
			['org', 'path', 'org'],
			['default_workflow_permissions', 'body', 'default_workflow_permissions'],
			[
				'can_approve_pull_request_reviews',
				'body',
				'can_approve_pull_request_reviews',
			],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				default_workflow_permissions: {
					$ref: 'actions-default-workflow-permissions',
				},
				can_approve_pull_request_reviews: {
					$ref: 'actions-can-approve-pull-request-reviews',
				},
			},
			required: ['org'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'actions.setGithubActionsDefaultWorkflowPermissionsRepository': () => ({
		id: 'actions.setGithubActionsDefaultWorkflowPermissionsRepository',
		method: 'PUT',
		path: '/repos/{owner}/{repo}/actions/permissions/workflow',
		request: 'json',
		response: 'empty',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['default_workflow_permissions', 'body', 'default_workflow_permissions'],
			[
				'can_approve_pull_request_reviews',
				'body',
				'can_approve_pull_request_reviews',
			],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository without the `.git` extension. The name is not case sensitive.',
				},
				default_workflow_permissions: {
					$ref: 'actions-default-workflow-permissions',
				},
				can_approve_pull_request_reviews: {
					$ref: 'actions-can-approve-pull-request-reviews',
				},
			},
			required: ['owner', 'repo'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'actions.setGithubActionsPermissionsOrganization': () => ({
		id: 'actions.setGithubActionsPermissionsOrganization',
		method: 'PUT',
		path: '/orgs/{org}/actions/permissions',
		request: 'json',
		response: 'empty',
		fields: [
			['org', 'path', 'org'],
			['enabled_repositories', 'body', 'enabled_repositories'],
			['allowed_actions', 'body', 'allowed_actions'],
			['sha_pinning_required', 'body', 'sha_pinning_required'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				enabled_repositories: { $ref: 'enabled-repositories' },
				allowed_actions: { $ref: 'allowed-actions' },
				sha_pinning_required: { $ref: 'sha-pinning-required' },
			},
			required: ['enabled_repositories', 'org'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'actions.setGithubActionsPermissionsRepository': () => ({
		id: 'actions.setGithubActionsPermissionsRepository',
		method: 'PUT',
		path: '/repos/{owner}/{repo}/actions/permissions',
		request: 'json',
		response: 'empty',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['enabled', 'body', 'enabled'],
			['allowed_actions', 'body', 'allowed_actions'],
			['sha_pinning_required', 'body', 'sha_pinning_required'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository without the `.git` extension. The name is not case sensitive.',
				},
				enabled: { $ref: 'actions-enabled' },
				allowed_actions: { $ref: 'allowed-actions' },
				sha_pinning_required: { $ref: 'sha-pinning-required' },
			},
			required: ['enabled', 'owner', 'repo'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'actions.setPrivateRepoForkPrWorkflowsSettingsOrganization': () => ({
		id: 'actions.setPrivateRepoForkPrWorkflowsSettingsOrganization',
		method: 'PUT',
		path: '/orgs/{org}/actions/permissions/fork-pr-workflows-private-repos',
		request: 'json',
		response: 'empty',
		fields: [
			['org', 'path', 'org'],
			[
				'run_workflows_from_fork_pull_requests',
				'body',
				'run_workflows_from_fork_pull_requests',
			],
			[
				'send_write_tokens_to_workflows',
				'body',
				'send_write_tokens_to_workflows',
			],
			['send_secrets_and_variables', 'body', 'send_secrets_and_variables'],
			[
				'require_approval_for_fork_pr_workflows',
				'body',
				'require_approval_for_fork_pr_workflows',
			],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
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
			required: ['org', 'run_workflows_from_fork_pull_requests'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'actions.setPrivateRepoForkPrWorkflowsSettingsRepository': () => ({
		id: 'actions.setPrivateRepoForkPrWorkflowsSettingsRepository',
		method: 'PUT',
		path: '/repos/{owner}/{repo}/actions/permissions/fork-pr-workflows-private-repos',
		request: 'json',
		response: 'empty',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			[
				'run_workflows_from_fork_pull_requests',
				'body',
				'run_workflows_from_fork_pull_requests',
			],
			[
				'send_write_tokens_to_workflows',
				'body',
				'send_write_tokens_to_workflows',
			],
			['send_secrets_and_variables', 'body', 'send_secrets_and_variables'],
			[
				'require_approval_for_fork_pr_workflows',
				'body',
				'require_approval_for_fork_pr_workflows',
			],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository without the `.git` extension. The name is not case sensitive.',
				},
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
			required: ['owner', 'repo', 'run_workflows_from_fork_pull_requests'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'actions.setRepoAccessToSelfHostedRunnerGroupInOrg': () => ({
		id: 'actions.setRepoAccessToSelfHostedRunnerGroupInOrg',
		method: 'PUT',
		path: '/orgs/{org}/actions/runner-groups/{runner_group_id}/repositories',
		request: 'json',
		response: 'empty',
		fields: [
			['org', 'path', 'org'],
			['runner_group_id', 'path', 'runner_group_id'],
			['selected_repository_ids', 'body', 'selected_repository_ids'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				runner_group_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'Unique identifier of the self-hosted runner group.',
				},
				selected_repository_ids: {
					type: 'array',
					description:
						'List of repository IDs that can access the runner group.',
					items: {
						type: 'integer',
						description: 'Unique identifier of the repository.',
					},
				},
			},
			required: ['org', 'runner_group_id', 'selected_repository_ids'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'actions.setSelectedReposForOrgSecret': () => ({
		id: 'actions.setSelectedReposForOrgSecret',
		method: 'PUT',
		path: '/orgs/{org}/actions/secrets/{secret_name}/repositories',
		request: 'json',
		response: 'empty',
		fields: [
			['org', 'path', 'org'],
			['secret_name', 'path', 'secret_name'],
			['selected_repository_ids', 'body', 'selected_repository_ids'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				secret_name: { type: 'string', description: 'The name of the secret.' },
				selected_repository_ids: {
					type: 'array',
					description:
						'An array of repository ids that can access the organization secret. You can only provide a list of repository ids when the `visibility` is set to `selected`. You can add and remove individual repositories using the [Add selected repository to an organization secret](https://docs.github.com/rest/actions/secrets#add-selected-repository-to-an-organization-secret) and [Remove selected repository from an organization secret](https://docs.github.com/rest/actions/secrets#remove-selected-repository-from-an-organization-secret) endpoints.',
					items: { type: 'integer' },
				},
			},
			required: ['org', 'secret_name', 'selected_repository_ids'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'actions.setSelectedReposForOrgVariable': () => ({
		id: 'actions.setSelectedReposForOrgVariable',
		method: 'PUT',
		path: '/orgs/{org}/actions/variables/{name}/repositories',
		request: 'json',
		response: 'empty',
		fields: [
			['org', 'path', 'org'],
			['name', 'path', 'name'],
			['selected_repository_ids', 'body', 'selected_repository_ids'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				name: { type: 'string', description: 'The name of the variable.' },
				selected_repository_ids: {
					type: 'array',
					description:
						'The IDs of the repositories that can access the organization variable.',
					items: { type: 'integer' },
				},
			},
			required: ['name', 'org', 'selected_repository_ids'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'actions.setSelectedRepositoriesEnabledGithubActionsOrganization': () => ({
		id: 'actions.setSelectedRepositoriesEnabledGithubActionsOrganization',
		method: 'PUT',
		path: '/orgs/{org}/actions/permissions/repositories',
		request: 'json',
		response: 'empty',
		fields: [
			['org', 'path', 'org'],
			['selected_repository_ids', 'body', 'selected_repository_ids'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				selected_repository_ids: {
					type: 'array',
					description: 'List of repository IDs to enable for GitHub Actions.',
					items: {
						type: 'integer',
						description: 'Unique identifier of the repository.',
					},
				},
			},
			required: ['org', 'selected_repository_ids'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'actions.setSelectedRepositoriesSelfHostedRunnersOrganization': () => ({
		id: 'actions.setSelectedRepositoriesSelfHostedRunnersOrganization',
		method: 'PUT',
		path: '/orgs/{org}/actions/permissions/self-hosted-runners/repositories',
		request: 'json',
		response: 'empty',
		fields: [
			['org', 'path', 'org'],
			['selected_repository_ids', 'body', 'selected_repository_ids'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				selected_repository_ids: {
					type: 'array',
					description:
						'IDs of repositories that can use repository-level self-hosted runners',
					items: { type: 'integer' },
				},
			},
			required: ['org', 'selected_repository_ids'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'actions.setSelfHostedRunnersInGroupForOrg': () => ({
		id: 'actions.setSelfHostedRunnersInGroupForOrg',
		method: 'PUT',
		path: '/orgs/{org}/actions/runner-groups/{runner_group_id}/runners',
		request: 'json',
		response: 'empty',
		fields: [
			['org', 'path', 'org'],
			['runner_group_id', 'path', 'runner_group_id'],
			['runners', 'body', 'runners'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				runner_group_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'Unique identifier of the self-hosted runner group.',
				},
				runners: {
					type: 'array',
					description: 'List of runner IDs to add to the runner group.',
					items: {
						type: 'integer',
						description: 'Unique identifier of the runner.',
					},
				},
			},
			required: ['org', 'runner_group_id', 'runners'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'actions.setSelfHostedRunnersPermissionsOrganization': () => ({
		id: 'actions.setSelfHostedRunnersPermissionsOrganization',
		method: 'PUT',
		path: '/orgs/{org}/actions/permissions/self-hosted-runners',
		request: 'json',
		response: 'empty',
		fields: [
			['org', 'path', 'org'],
			['enabled_repositories', 'body', 'enabled_repositories'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				enabled_repositories: {
					type: 'string',
					description:
						'The policy that controls whether self-hosted runners can be used in the organization',
					enum: ['all', 'selected', 'none'],
				},
			},
			required: ['enabled_repositories', 'org'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'actions.setWorkflowAccessToRepository': () => ({
		id: 'actions.setWorkflowAccessToRepository',
		method: 'PUT',
		path: '/repos/{owner}/{repo}/actions/permissions/access',
		request: 'json',
		response: 'empty',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['access_level', 'body', 'access_level'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository without the `.git` extension. The name is not case sensitive.',
				},
				access_level: {
					type: 'string',
					description:
						'Defines the level of access that workflows outside of the repository have to actions and reusable workflows within the repository. `none` means the access is only possible from workflows in this repository. `user` level access allows sharing across user owned private repositories only. `organization` level access allows sharing across the organization.',
					enum: ['none', 'user', 'organization'],
				},
			},
			required: ['access_level', 'owner', 'repo'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'actions.updateEnvironmentVariable': () => ({
		id: 'actions.updateEnvironmentVariable',
		method: 'PATCH',
		path: '/repos/{owner}/{repo}/environments/{environment_name}/variables/{name}',
		request: 'json',
		response: 'empty',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['name', 'path', 'name'],
			['environment_name', 'path', 'environment_name'],
			['new_name', 'body', 'name'],
			['value', 'body', 'value'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository without the `.git` extension. The name is not case sensitive.',
				},
				name: { type: 'string', description: 'The name of the variable.' },
				environment_name: {
					type: 'string',
					description:
						'The name of the environment. The name must be URL encoded. For example, any slashes in the name must be replaced with `%2F`.',
				},
				new_name: { type: 'string', description: 'The name of the variable.' },
				value: { type: 'string', description: 'The value of the variable.' },
			},
			required: ['environment_name', 'name', 'owner', 'repo'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'actions.updateHostedRunnerForOrg': () => ({
		id: 'actions.updateHostedRunnerForOrg',
		method: 'PATCH',
		path: '/orgs/{org}/actions/hosted-runners/{hosted_runner_id}',
		request: 'json',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['hosted_runner_id', 'path', 'hosted_runner_id'],
			['name', 'body', 'name'],
			['runner_group_id', 'body', 'runner_group_id'],
			['maximum_runners', 'body', 'maximum_runners'],
			['enable_static_ip', 'body', 'enable_static_ip'],
			['size', 'body', 'size'],
			['image_source', 'body', 'image_source'],
			['image_id', 'body', 'image_id'],
			['image_version', 'body', 'image_version'],
			['image_gen', 'body', 'image_gen'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				hosted_runner_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'Unique identifier of the GitHub-hosted runner.',
				},
				name: {
					type: 'string',
					description:
						"Name of the runner. Must be between 1 and 64 characters and may only contain upper and lowercase letters a-z, numbers 0-9, '.', '-', and '_'.",
				},
				runner_group_id: {
					type: 'integer',
					description: 'The existing runner group to add this runner to.',
				},
				maximum_runners: {
					type: 'integer',
					description:
						'The maximum amount of runners to scale up to. Runners will not auto-scale above this number. Use this setting to limit your cost.',
				},
				enable_static_ip: {
					type: 'boolean',
					description:
						'Whether this runner should be updated with a static public IP. Note limit on account. To list limits on account, use `GET actions/hosted-runners/limits`',
				},
				size: {
					type: 'string',
					description:
						'The machine size of the runner. To list available sizes, use `GET actions/hosted-runners/machine-sizes`',
				},
				image_source: {
					type: 'string',
					description:
						'The source type of the runner image to use. Must match the source of the image specified by `image_id`. Can be one of `github`, `partner`, or `custom`.',
					enum: ['github', 'partner', 'custom'],
				},
				image_id: {
					type: 'string',
					description:
						'The unique identifier of the runner image. To list available images, use `GET /actions/hosted-runners/images/github-owned`, `GET /actions/hosted-runners/images/partner`, or `GET /actions/hosted-runners/images/custom`.',
				},
				image_version: {
					type: 'string',
					nullable: true,
					description:
						'The version of the runner image to deploy. This is relevant only for runners using custom images.',
				},
				image_gen: {
					type: 'boolean',
					description:
						'Whether to enable image generation for this runner pool. When enabled, the runner pool is used to build and publish custom runner images.',
				},
			},
			required: ['hosted_runner_id', 'org'],
		},
		output: { $ref: 'actions-hosted-runner' },
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.updateOrgActionsPolicy': () => ({
		id: 'actions.updateOrgActionsPolicy',
		method: 'PUT',
		path: '/orgs/{org}/actions/policies/{policy_id}',
		request: 'json',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['policy_id', 'path', 'policy_id'],
			['name', 'body', 'name'],
			['enforcement', 'body', 'enforcement'],
			['conditions', 'body', 'conditions'],
			['rules', 'body', 'rules'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				policy_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The ID of the policy.',
				},
				name: { type: 'string', description: 'The name of the policy.' },
				enforcement: { $ref: 'repository-rule-enforcement' },
				conditions: { $ref: 'actions-policy-org-conditions' },
				rules: {
					type: 'array',
					description: 'An array of rules within the policy.',
					items: { $ref: 'actions-rule' },
				},
			},
			required: ['org', 'policy_id'],
		},
		output: { $ref: 'actions-policy' },
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.updateOrgVariable': () => ({
		id: 'actions.updateOrgVariable',
		method: 'PATCH',
		path: '/orgs/{org}/actions/variables/{name}',
		request: 'json',
		response: 'empty',
		fields: [
			['org', 'path', 'org'],
			['name', 'path', 'name'],
			['new_name', 'body', 'name'],
			['value', 'body', 'value'],
			['visibility', 'body', 'visibility'],
			['selected_repository_ids', 'body', 'selected_repository_ids'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				name: { type: 'string', description: 'The name of the variable.' },
				new_name: { type: 'string', description: 'The name of the variable.' },
				value: { type: 'string', description: 'The value of the variable.' },
				visibility: {
					type: 'string',
					description:
						'The type of repositories in the organization that can access the variable. `selected` means only the repositories specified by `selected_repository_ids` can access the variable.',
					enum: ['all', 'private', 'selected'],
				},
				selected_repository_ids: {
					type: 'array',
					description:
						'An array of repository ids that can access the organization variable. You can only provide a list of repository ids when the `visibility` is set to `selected`.',
					items: { type: 'integer' },
				},
			},
			required: ['name', 'org'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'actions.updateRepoActionsPolicy': () => ({
		id: 'actions.updateRepoActionsPolicy',
		method: 'PUT',
		path: '/repos/{owner}/{repo}/actions/policies/{policy_id}',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['policy_id', 'path', 'policy_id'],
			['name', 'body', 'name'],
			['enforcement', 'body', 'enforcement'],
			['conditions', 'body', 'conditions'],
			['rules', 'body', 'rules'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository without the `.git` extension. The name is not case sensitive.',
				},
				policy_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The ID of the policy.',
				},
				name: { type: 'string', description: 'The name of the policy.' },
				enforcement: { $ref: 'repository-rule-enforcement' },
				conditions: { $ref: 'actions-policy-repo-conditions' },
				rules: {
					type: 'array',
					description: 'An array of rules within the policy.',
					items: { $ref: 'actions-rule' },
				},
			},
			required: ['owner', 'policy_id', 'repo'],
		},
		output: { $ref: 'actions-policy' },
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.updateRepoVariable': () => ({
		id: 'actions.updateRepoVariable',
		method: 'PATCH',
		path: '/repos/{owner}/{repo}/actions/variables/{name}',
		request: 'json',
		response: 'empty',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['name', 'path', 'name'],
			['new_name', 'body', 'name'],
			['value', 'body', 'value'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository without the `.git` extension. The name is not case sensitive.',
				},
				name: { type: 'string', description: 'The name of the variable.' },
				new_name: { type: 'string', description: 'The name of the variable.' },
				value: { type: 'string', description: 'The value of the variable.' },
			},
			required: ['name', 'owner', 'repo'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'actions.updateSelfHostedRunnerGroupForOrg': () => ({
		id: 'actions.updateSelfHostedRunnerGroupForOrg',
		method: 'PATCH',
		path: '/orgs/{org}/actions/runner-groups/{runner_group_id}',
		request: 'json',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['runner_group_id', 'path', 'runner_group_id'],
			['name', 'body', 'name'],
			['visibility', 'body', 'visibility'],
			['allows_public_repositories', 'body', 'allows_public_repositories'],
			['restricted_to_workflows', 'body', 'restricted_to_workflows'],
			['selected_workflows', 'body', 'selected_workflows'],
			['network_configuration_id', 'body', 'network_configuration_id'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				runner_group_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'Unique identifier of the self-hosted runner group.',
				},
				name: { type: 'string', description: 'Name of the runner group.' },
				visibility: {
					type: 'string',
					description:
						'Visibility of a runner group. You can select all repositories, select individual repositories, or all private repositories.',
					enum: ['selected', 'all', 'private'],
				},
				allows_public_repositories: {
					type: 'boolean',
					description:
						'Whether the runner group can be used by `public` repositories.',
				},
				restricted_to_workflows: {
					type: 'boolean',
					description:
						'If `true`, the runner group will be restricted to running only the workflows specified in the `selected_workflows` array.',
				},
				selected_workflows: {
					type: 'array',
					description:
						'List of workflows the runner group should be allowed to run. This setting will be ignored unless `restricted_to_workflows` is set to `true`.',
					items: {
						type: 'string',
						description:
							'Name of workflow the runner group should be allowed to run. Note that a ref, tag, or long SHA is required.',
					},
				},
				network_configuration_id: {
					type: 'string',
					nullable: true,
					description:
						'The identifier of a hosted compute network configuration.',
				},
			},
			required: ['name', 'org', 'runner_group_id'],
		},
		output: { $ref: 'runner-groups-org' },
		empty: false,
		bodyAlternatives: [],
	}),
	'activity.deleteRepoSubscription': () => ({
		id: 'activity.deleteRepoSubscription',
		method: 'DELETE',
		path: '/repos/{owner}/{repo}/subscription',
		request: 'none',
		response: 'empty',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository without the `.git` extension. The name is not case sensitive.',
				},
			},
			required: ['owner', 'repo'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'activity.deleteThreadSubscription': () => ({
		id: 'activity.deleteThreadSubscription',
		method: 'DELETE',
		path: '/notifications/threads/{thread_id}/subscription',
		request: 'none',
		response: 'empty',
		fields: [['thread_id', 'path', 'thread_id']],
		input: {
			type: 'object',
			properties: {
				thread_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description:
						'The unique identifier of the notification thread. This corresponds to the value returned in the `id` field when you retrieve notifications (for example with the [`GET /notifications` operation](https://docs.github.com/rest/activity/notifications#list-notifications-for-the-authenticated-user)).',
				},
			},
			required: ['thread_id'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'activity.getFeeds': () => ({
		id: 'activity.getFeeds',
		method: 'GET',
		path: '/feeds',
		request: 'none',
		response: 'json',
		fields: [],
		input: { type: 'object', properties: {}, required: [] },
		output: { $ref: 'feed' },
		empty: false,
		bodyAlternatives: [],
	}),
	'activity.getRepoSubscription': () => ({
		id: 'activity.getRepoSubscription',
		method: 'GET',
		path: '/repos/{owner}/{repo}/subscription',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository without the `.git` extension. The name is not case sensitive.',
				},
			},
			required: ['owner', 'repo'],
		},
		output: { $ref: 'repository-subscription' },
		empty: false,
		bodyAlternatives: [],
	}),
	'activity.getStargazerCountForRepo': () => ({
		id: 'activity.getStargazerCountForRepo',
		method: 'GET',
		path: '/repos/{owner}/{repo}/stargazers/count',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository without the `.git` extension. The name is not case sensitive.',
				},
			},
			required: ['owner', 'repo'],
		},
		output: {
			type: 'object',
			required: ['count'],
			properties: { count: { type: 'integer', minimum: 0 } },
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'activity.getStargazerHistoryForRepo': () => ({
		id: 'activity.getStargazerHistoryForRepo',
		method: 'GET',
		path: '/repos/{owner}/{repo}/stargazers/history',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['per_page', 'query', 'per_page'],
			['page', 'query', 'page'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository without the `.git` extension. The name is not case sensitive.',
				},
				per_page: {
					type: 'integer',
					minimum: 1,
					maximum: 30,
					description:
						'The number of results per page (max 30). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description:
						'The page number of the results to fetch (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
				},
			},
			required: ['owner', 'repo'],
		},
		output: {
			type: 'array',
			maxItems: 30,
			items: { $ref: 'stargazer-history' },
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'activity.getThread': () => ({
		id: 'activity.getThread',
		method: 'GET',
		path: '/notifications/threads/{thread_id}',
		request: 'none',
		response: 'json',
		fields: [['thread_id', 'path', 'thread_id']],
		input: {
			type: 'object',
			properties: {
				thread_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description:
						'The unique identifier of the notification thread. This corresponds to the value returned in the `id` field when you retrieve notifications (for example with the [`GET /notifications` operation](https://docs.github.com/rest/activity/notifications#list-notifications-for-the-authenticated-user)).',
				},
			},
			required: ['thread_id'],
		},
		output: { $ref: 'thread' },
		empty: false,
		bodyAlternatives: [],
	}),
	'activity.getThreadSubscriptionForAuthenticatedUser': () => ({
		id: 'activity.getThreadSubscriptionForAuthenticatedUser',
		method: 'GET',
		path: '/notifications/threads/{thread_id}/subscription',
		request: 'none',
		response: 'json',
		fields: [['thread_id', 'path', 'thread_id']],
		input: {
			type: 'object',
			properties: {
				thread_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description:
						'The unique identifier of the notification thread. This corresponds to the value returned in the `id` field when you retrieve notifications (for example with the [`GET /notifications` operation](https://docs.github.com/rest/activity/notifications#list-notifications-for-the-authenticated-user)).',
				},
			},
			required: ['thread_id'],
		},
		output: { $ref: 'thread-subscription' },
		empty: false,
		bodyAlternatives: [],
	}),
	'activity.listNotificationsForAuthenticatedUser': () => ({
		id: 'activity.listNotificationsForAuthenticatedUser',
		method: 'GET',
		path: '/notifications',
		request: 'none',
		response: 'json',
		fields: [
			['all', 'query', 'all'],
			['is_done', 'query', 'is_done'],
			['participating', 'query', 'participating'],
			['since', 'query', 'since'],
			['before', 'query', 'before'],
			['page', 'query', 'page'],
			['per_page', 'query', 'per_page'],
		],
		input: {
			type: 'object',
			properties: {
				all: {
					type: 'boolean',
					description: 'If `true`, show notifications marked as read.',
				},
				is_done: {
					type: 'boolean',
					description:
						'Whether to return only done notifications (`true`) or exclude them (`false`). When omitted, notifications are not filtered by done status. Use `all=true&is_done=true` for done notifications or `all=true&is_done=false` for both read and unread inbox notifications. If `all` is omitted or `false`, `is_done=true` returns no notifications.',
				},
				participating: {
					type: 'boolean',
					description:
						'If `true`, only shows notifications in which the user is directly participating or mentioned.',
				},
				since: {
					type: 'string',
					format: 'date-time',
					description:
						'Only show results that were last updated after the given time. This is a timestamp in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format: `YYYY-MM-DDTHH:MM:SSZ`.',
				},
				before: {
					type: 'string',
					format: 'date-time',
					description:
						'Only show notifications updated before the given time. This is a timestamp in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format: `YYYY-MM-DDTHH:MM:SSZ`.',
				},
				page: {
					type: 'integer',
					description:
						'The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
				},
				per_page: {
					type: 'integer',
					description:
						'The number of results per page (max 50). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
				},
			},
			required: [],
		},
		output: { type: 'array', items: { $ref: 'thread' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'activity.listRepoNotificationsForAuthenticatedUser': () => ({
		id: 'activity.listRepoNotificationsForAuthenticatedUser',
		method: 'GET',
		path: '/repos/{owner}/{repo}/notifications',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['all', 'query', 'all'],
			['is_done', 'query', 'is_done'],
			['participating', 'query', 'participating'],
			['since', 'query', 'since'],
			['before', 'query', 'before'],
			['per_page', 'query', 'per_page'],
			['page', 'query', 'page'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository without the `.git` extension. The name is not case sensitive.',
				},
				all: {
					type: 'boolean',
					description: 'If `true`, show notifications marked as read.',
				},
				is_done: {
					type: 'boolean',
					description:
						'Whether to return only done notifications (`true`) or exclude them (`false`). When omitted, notifications are not filtered by done status. Use `all=true&is_done=true` for done notifications or `all=true&is_done=false` for both read and unread inbox notifications. If `all` is omitted or `false`, `is_done=true` returns no notifications.',
				},
				participating: {
					type: 'boolean',
					description:
						'If `true`, only shows notifications in which the user is directly participating or mentioned.',
				},
				since: {
					type: 'string',
					format: 'date-time',
					description:
						'Only show results that were last updated after the given time. This is a timestamp in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format: `YYYY-MM-DDTHH:MM:SSZ`.',
				},
				before: {
					type: 'string',
					format: 'date-time',
					description:
						'Only show notifications updated before the given time. This is a timestamp in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format: `YYYY-MM-DDTHH:MM:SSZ`.',
				},
				per_page: {
					type: 'integer',
					description:
						'The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
				},
				page: {
					type: 'integer',
					description:
						'The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
				},
			},
			required: ['owner', 'repo'],
		},
		output: { type: 'array', items: { $ref: 'thread' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'activity.listReposStarredByUser': () => ({
		id: 'activity.listReposStarredByUser',
		method: 'GET',
		path: '/users/{username}/starred',
		request: 'none',
		response: 'json',
		fields: [
			['username', 'path', 'username'],
			['sort', 'query', 'sort'],
			['direction', 'query', 'direction'],
			['per_page', 'query', 'per_page'],
			['page', 'query', 'page'],
		],
		input: {
			type: 'object',
			properties: {
				username: {
					type: 'string',
					description: 'The handle for the GitHub user account.',
				},
				sort: {
					type: 'string',
					enum: ['created', 'updated'],
					description:
						'The property to sort the results by. `created` means when the repository was starred. `updated` means when the repository was last pushed to.',
				},
				direction: {
					type: 'string',
					enum: ['asc', 'desc'],
					description: 'The direction to sort the results by.',
				},
				per_page: {
					type: 'integer',
					description:
						'The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
				},
				page: {
					type: 'integer',
					description:
						'The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
				},
			},
			required: ['username'],
		},
		output: {
			anyOf: [
				{ type: 'array', items: { $ref: 'starred-repository' } },
				{ type: 'array', items: { $ref: 'repository' } },
			],
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'activity.listReposWatchedByUser': () => ({
		id: 'activity.listReposWatchedByUser',
		method: 'GET',
		path: '/users/{username}/subscriptions',
		request: 'none',
		response: 'json',
		fields: [
			['username', 'path', 'username'],
			['per_page', 'query', 'per_page'],
			['page', 'query', 'page'],
		],
		input: {
			type: 'object',
			properties: {
				username: {
					type: 'string',
					description: 'The handle for the GitHub user account.',
				},
				per_page: {
					type: 'integer',
					description:
						'The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
				},
				page: {
					type: 'integer',
					description:
						'The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
				},
			},
			required: ['username'],
		},
		output: { type: 'array', items: { $ref: 'minimal-repository' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'activity.listWatchedReposForAuthenticatedUser': () => ({
		id: 'activity.listWatchedReposForAuthenticatedUser',
		method: 'GET',
		path: '/user/subscriptions',
		request: 'none',
		response: 'json',
		fields: [
			['per_page', 'query', 'per_page'],
			['page', 'query', 'page'],
		],
		input: {
			type: 'object',
			properties: {
				per_page: {
					type: 'integer',
					description:
						'The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
				},
				page: {
					type: 'integer',
					description:
						'The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
				},
			},
			required: [],
		},
		output: { type: 'array', items: { $ref: 'minimal-repository' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'activity.listWatchersForRepo': () => ({
		id: 'activity.listWatchersForRepo',
		method: 'GET',
		path: '/repos/{owner}/{repo}/subscribers',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['per_page', 'query', 'per_page'],
			['page', 'query', 'page'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository without the `.git` extension. The name is not case sensitive.',
				},
				per_page: {
					type: 'integer',
					description:
						'The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
				},
				page: {
					type: 'integer',
					description:
						'The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
				},
			},
			required: ['owner', 'repo'],
		},
		output: { type: 'array', items: { $ref: 'simple-user' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'activity.markNotificationsAsRead': () => ({
		id: 'activity.markNotificationsAsRead',
		method: 'PUT',
		path: '/notifications',
		request: 'json',
		response: 'json',
		fields: [
			['last_read_at', 'body', 'last_read_at'],
			['read', 'body', 'read'],
		],
		input: {
			type: 'object',
			properties: {
				last_read_at: {
					type: 'string',
					format: 'date-time',
					description:
						'Describes the last point that notifications were checked. Anything updated since this time will not be marked as read. If you omit this parameter, all notifications are marked as read. This is a timestamp in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format: `YYYY-MM-DDTHH:MM:SSZ`. Default: The current timestamp.',
				},
				read: {
					type: 'boolean',
					description: 'Whether the notification has been read.',
				},
			},
			required: [],
		},
		output: { type: 'object', properties: { message: { type: 'string' } } },
		empty: true,
		bodyAlternatives: [],
	}),
	'activity.markRepoNotificationsAsRead': () => ({
		id: 'activity.markRepoNotificationsAsRead',
		method: 'PUT',
		path: '/repos/{owner}/{repo}/notifications',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['last_read_at', 'body', 'last_read_at'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository without the `.git` extension. The name is not case sensitive.',
				},
				last_read_at: {
					type: 'string',
					format: 'date-time',
					description:
						'Describes the last point that notifications were checked. Anything updated since this time will not be marked as read. If you omit this parameter, all notifications are marked as read. This is a timestamp in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format: `YYYY-MM-DDTHH:MM:SSZ`. Default: The current timestamp.',
				},
			},
			required: ['owner', 'repo'],
		},
		output: {
			type: 'object',
			properties: { message: { type: 'string' }, url: { type: 'string' } },
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'activity.markThreadAsDone': () => ({
		id: 'activity.markThreadAsDone',
		method: 'DELETE',
		path: '/notifications/threads/{thread_id}',
		request: 'none',
		response: 'empty',
		fields: [['thread_id', 'path', 'thread_id']],
		input: {
			type: 'object',
			properties: {
				thread_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description:
						'The unique identifier of the notification thread. This corresponds to the value returned in the `id` field when you retrieve notifications (for example with the [`GET /notifications` operation](https://docs.github.com/rest/activity/notifications#list-notifications-for-the-authenticated-user)).',
				},
			},
			required: ['thread_id'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'activity.markThreadAsRead': () => ({
		id: 'activity.markThreadAsRead',
		method: 'PATCH',
		path: '/notifications/threads/{thread_id}',
		request: 'none',
		response: 'empty',
		fields: [['thread_id', 'path', 'thread_id']],
		input: {
			type: 'object',
			properties: {
				thread_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description:
						'The unique identifier of the notification thread. This corresponds to the value returned in the `id` field when you retrieve notifications (for example with the [`GET /notifications` operation](https://docs.github.com/rest/activity/notifications#list-notifications-for-the-authenticated-user)).',
				},
			},
			required: ['thread_id'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'activity.setRepoSubscription': () => ({
		id: 'activity.setRepoSubscription',
		method: 'PUT',
		path: '/repos/{owner}/{repo}/subscription',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['subscribed', 'body', 'subscribed'],
			['ignored', 'body', 'ignored'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository without the `.git` extension. The name is not case sensitive.',
				},
				subscribed: {
					type: 'boolean',
					description:
						'Determines if notifications should be received from this repository.',
				},
				ignored: {
					type: 'boolean',
					description:
						'Determines if all notifications should be blocked from this repository.',
				},
			},
			required: ['owner', 'repo'],
		},
		output: { $ref: 'repository-subscription' },
		empty: false,
		bodyAlternatives: [],
	}),
	'activity.setThreadSubscription': () => ({
		id: 'activity.setThreadSubscription',
		method: 'PUT',
		path: '/notifications/threads/{thread_id}/subscription',
		request: 'json',
		response: 'json',
		fields: [
			['thread_id', 'path', 'thread_id'],
			['ignored', 'body', 'ignored'],
		],
		input: {
			type: 'object',
			properties: {
				thread_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description:
						'The unique identifier of the notification thread. This corresponds to the value returned in the `id` field when you retrieve notifications (for example with the [`GET /notifications` operation](https://docs.github.com/rest/activity/notifications#list-notifications-for-the-authenticated-user)).',
				},
				ignored: {
					type: 'boolean',
					description: 'Whether to block all notifications from a thread.',
				},
			},
			required: ['thread_id'],
		},
		output: { $ref: 'thread-subscription' },
		empty: false,
		bodyAlternatives: [],
	}),
	'agentAutomations.attachAutomationTag': () => ({
		id: 'agentAutomations.attachAutomationTag',
		method: 'PUT',
		path: '/agents/repos/{owner}/{repo}/automations/{automation_id}/tags/{tag_id}',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['automation_id', 'path', 'automation_id'],
			['tag_id', 'path', 'tag_id'],
			[
				'expected_tag_membership_version',
				'body',
				'expected_tag_membership_version',
			],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository. The name is not case sensitive.',
				},
				automation_id: {
					type: 'string',
					description: 'The unique identifier of the automation.',
				},
				tag_id: {
					type: 'string',
					minLength: 1,
					description:
						'Stable opaque tag ID in the repository authoring scope, not a display name.',
				},
				expected_tag_membership_version: {
					type: 'string',
					description:
						"The tag_membership_version from the caller's automation read, or version from its membership read, copied unchanged. Empty or stale versions return 409 without a write.",
				},
			},
			required: [
				'automation_id',
				'expected_tag_membership_version',
				'owner',
				'repo',
				'tag_id',
			],
		},
		output: {
			type: 'object',
			description:
				'Stored membership for an accessible automation, split into active and unavailable IDs. Missing stored membership makes both arrays empty. The version covers membership writes only: catalog changes can move IDs between the arrays without changing this version. Reads are not cross-record snapshots. Unavailable IDs disclose only references already stored on this accessible automation, not names or catalog existence.',
			required: ['automation_id', 'tag_ids', 'unavailable_tag_ids', 'version'],
			properties: {
				automation_id: { type: 'string', description: 'Stable automation ID.' },
				tag_ids: {
					type: 'array',
					description:
						'Active stable tag IDs. An empty array does not exclude unavailable stored references.',
					uniqueItems: true,
					items: { type: 'string' },
				},
				unavailable_tag_ids: {
					type: 'array',
					description:
						'Stored IDs with no active same-scope catalog entry. These references still count toward the one-group limit and can be explicitly detached. No names or other catalog metadata are returned.',
					uniqueItems: true,
					items: { type: 'string' },
				},
				version: {
					type: 'string',
					description:
						'Opaque membership version for the next attach or detach.',
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
};
