// Generated from github/rest-api-description@cc4c0f2eadf3 (2022-11-28). Run the GitHub generator to update.
// Entries are GithubOperation values; manifest.ts reads them.
export const operationData12: Record<string, () => unknown> = {
	'repositories.getCommunityProfileMetrics': () => ({
		id: 'repositories.getCommunityProfileMetrics',
		method: 'GET',
		path: '/repos/{owner}/{repo}/community/profile',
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
		output: { $ref: 'community-profile' },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.getContributorsStats': () => ({
		id: 'repositories.getContributorsStats',
		method: 'GET',
		path: '/repos/{owner}/{repo}/stats/contributors',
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
			anyOf: [
				{ type: 'array', items: { $ref: 'contributor-activity' } },
				{ type: 'object' },
			],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'repositories.getCustomDeploymentProtectionRule': () => ({
		id: 'repositories.getCustomDeploymentProtectionRule',
		method: 'GET',
		path: '/repos/{owner}/{repo}/environments/{environment_name}/deployment_protection_rules/{protection_rule_id}',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['environment_name', 'path', 'environment_name'],
			['protection_rule_id', 'path', 'protection_rule_id'],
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
				environment_name: {
					type: 'string',
					description:
						'The name of the environment, as it is (`staging/eu`): the plugin encodes it.',
				},
				protection_rule_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the protection rule.',
				},
			},
			required: ['environment_name', 'owner', 'protection_rule_id', 'repo'],
		},
		output: { $ref: 'deployment-protection-rule' },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.getDeployKey': () => ({
		id: 'repositories.getDeployKey',
		method: 'GET',
		path: '/repos/{owner}/{repo}/keys/{key_id}',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['key_id', 'path', 'key_id'],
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
				key_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the key.',
				},
			},
			required: ['key_id', 'owner', 'repo'],
		},
		output: { $ref: 'deploy-key' },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.getDeployment': () => ({
		id: 'repositories.getDeployment',
		method: 'GET',
		path: '/repos/{owner}/{repo}/deployments/{deployment_id}',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['deployment_id', 'path', 'deployment_id'],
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
				deployment_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'deployment_id parameter',
				},
			},
			required: ['deployment_id', 'owner', 'repo'],
		},
		output: { $ref: 'deployment' },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.getDeploymentBranchPolicy': () => ({
		id: 'repositories.getDeploymentBranchPolicy',
		method: 'GET',
		path: '/repos/{owner}/{repo}/environments/{environment_name}/deployment-branch-policies/{branch_policy_id}',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['environment_name', 'path', 'environment_name'],
			['branch_policy_id', 'path', 'branch_policy_id'],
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
				environment_name: {
					type: 'string',
					description:
						'The name of the environment, as it is (`staging/eu`): the plugin encodes it.',
				},
				branch_policy_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the branch policy.',
				},
			},
			required: ['branch_policy_id', 'environment_name', 'owner', 'repo'],
		},
		output: { $ref: 'deployment-branch-policy' },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.getDeploymentStatus': () => ({
		id: 'repositories.getDeploymentStatus',
		method: 'GET',
		path: '/repos/{owner}/{repo}/deployments/{deployment_id}/statuses/{status_id}',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['deployment_id', 'path', 'deployment_id'],
			['status_id', 'path', 'status_id'],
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
				deployment_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'deployment_id parameter',
				},
				status_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
				},
			},
			required: ['deployment_id', 'owner', 'repo', 'status_id'],
		},
		output: { $ref: 'deployment-status' },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.getEnvironment': () => ({
		id: 'repositories.getEnvironment',
		method: 'GET',
		path: '/repos/{owner}/{repo}/environments/{environment_name}',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['environment_name', 'path', 'environment_name'],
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
				environment_name: {
					type: 'string',
					description:
						'The name of the environment, as it is (`staging/eu`): the plugin encodes it.',
				},
			},
			required: ['environment_name', 'owner', 'repo'],
		},
		output: { $ref: 'environment' },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.getHashAlgorithm': () => ({
		id: 'repositories.getHashAlgorithm',
		method: 'GET',
		path: '/repos/{owner}/{repo}/hash-algorithm',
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
		output: { $ref: 'repository-hash-algorithm' },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.getLatestPagesBuild': () => ({
		id: 'repositories.getLatestPagesBuild',
		method: 'GET',
		path: '/repos/{owner}/{repo}/pages/builds/latest',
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
		output: { $ref: 'page-build' },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.getLatestRelease': () => ({
		id: 'repositories.getLatestRelease',
		method: 'GET',
		path: '/repos/{owner}/{repo}/releases/latest',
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
		output: { $ref: 'release' },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.getOrgRuleSuite': () => ({
		id: 'repositories.getOrgRuleSuite',
		method: 'GET',
		path: '/orgs/{org}/rulesets/rule-suites/{rule_suite_id}',
		request: 'none',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['rule_suite_id', 'path', 'rule_suite_id'],
			['include_metadata', 'query', 'include_metadata'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				rule_suite_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description:
						'The unique identifier of the rule suite result. To get this ID, you can use [GET /repos/{owner}/{repo}/rulesets/rule-suites](https://docs.github.com/rest/repos/rule-suites#list-repository-rule-suites) for repositories and [GET /orgs/{org}/rulesets/rule-suites](https://docs.github.com/rest/orgs/rule-suites#list-organization-rule-suites) for organizations.',
				},
				include_metadata: {
					type: 'boolean',
					description:
						'When set to `true`, the response will include additional metadata for pull request and required status check rule evaluation. Results are capped at 50 entries.',
				},
			},
			required: ['org', 'rule_suite_id'],
		},
		output: { $ref: 'rule-suite' },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.getOrgRuleSuites': () => ({
		id: 'repositories.getOrgRuleSuites',
		method: 'GET',
		path: '/orgs/{org}/rulesets/rule-suites',
		request: 'none',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['ref', 'query', 'ref'],
			['repository_name', 'query', 'repository_name'],
			['time_period', 'query', 'time_period'],
			['actor_name', 'query', 'actor_name'],
			['rule_suite_result', 'query', 'rule_suite_result'],
			['evaluate_status', 'query', 'evaluate_status'],
			['per_page', 'query', 'per_page'],
			['page', 'query', 'page'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				ref: {
					type: 'string',
					description:
						'The name of the ref. Cannot contain wildcard characters. Optionally prefix with `refs/heads/` to limit to branches or `refs/tags/` to limit to tags. Omit the prefix to search across all refs. When specified, only rule evaluations triggered for this ref will be returned.',
				},
				repository_name: {
					type: 'string',
					description: 'The name of the repository to filter on.',
				},
				time_period: {
					type: 'string',
					enum: ['hour', 'day', 'week', 'month'],
					description:
						'The time period to filter by. For example, `day` will filter for rule suites that occurred in the past 24 hours, and `week` will filter for rule suites that occurred in the past 7 days (168 hours).',
				},
				actor_name: {
					type: 'string',
					description:
						'The handle for the GitHub user account to filter on. When specified, only rule evaluations triggered by this actor will be returned.',
				},
				rule_suite_result: {
					type: 'string',
					enum: ['pass', 'fail', 'bypass', 'all'],
					description:
						'The rule suite results to filter on. When specified, only suites with this result will be returned.',
				},
				evaluate_status: {
					type: 'string',
					enum: ['all', 'active', 'evaluate'],
					description:
						'The evaluate status to filter on. When specified, only rule suites resulting from rulesets with the specified evaluate status will be returned. - `all` - all rule suites will be returned. - `active` - only rule suites resulting from rulesets in active (non-evaluate) mode will be returned. - `evaluate` - only rule suites resulting from rulesets in evaluate mode will be returned.',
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
			required: ['org'],
		},
		output: { $ref: 'rule-suites' },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.getOrgRuleset': () => ({
		id: 'repositories.getOrgRuleset',
		method: 'GET',
		path: '/orgs/{org}/rulesets/{ruleset_id}',
		request: 'none',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['ruleset_id', 'path', 'ruleset_id'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				ruleset_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The ID of the ruleset.',
				},
			},
			required: ['org', 'ruleset_id'],
		},
		output: { $ref: 'repository-ruleset' },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.getOrgRulesets': () => ({
		id: 'repositories.getOrgRulesets',
		method: 'GET',
		path: '/orgs/{org}/rulesets',
		request: 'none',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['per_page', 'query', 'per_page'],
			['page', 'query', 'page'],
			['targets', 'query', 'targets'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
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
				targets: {
					type: 'string',
					description:
						'A comma-separated list of rule targets to filter by. If provided, only rulesets that apply to the specified targets will be returned. For example, `branch,tag,push`.',
				},
			},
			required: ['org'],
		},
		output: { type: 'array', items: { $ref: 'repository-ruleset' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.getPages': () => ({
		id: 'repositories.getPages',
		method: 'GET',
		path: '/repos/{owner}/{repo}/pages',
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
		output: { $ref: 'page' },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.getPagesBuild': () => ({
		id: 'repositories.getPagesBuild',
		method: 'GET',
		path: '/repos/{owner}/{repo}/pages/builds/{build_id}',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['build_id', 'path', 'build_id'],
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
				build_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
				},
			},
			required: ['build_id', 'owner', 'repo'],
		},
		output: { $ref: 'page-build' },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.getPagesDeployment': () => ({
		id: 'repositories.getPagesDeployment',
		method: 'GET',
		path: '/repos/{owner}/{repo}/pages/deployments/{pages_deployment_id}',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['pages_deployment_id', 'path', 'pages_deployment_id'],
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
				pages_deployment_id: {
					oneOf: [{ type: 'integer' }, { type: 'string' }],
					description:
						'The ID of the Pages deployment. You can also give the commit SHA of the deployment.',
				},
			},
			required: ['owner', 'pages_deployment_id', 'repo'],
		},
		output: { $ref: 'pages-deployment-status' },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.getPagesHealthCheck': () => ({
		id: 'repositories.getPagesHealthCheck',
		method: 'GET',
		path: '/repos/{owner}/{repo}/pages/health',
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
			anyOf: [{ $ref: 'pages-health-check' }, { $ref: 'empty-object' }],
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.getParticipationStats': () => ({
		id: 'repositories.getParticipationStats',
		method: 'GET',
		path: '/repos/{owner}/{repo}/stats/participation',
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
		output: { $ref: 'participation-stats' },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.getPullRequestReviewProtection': () => ({
		id: 'repositories.getPullRequestReviewProtection',
		method: 'GET',
		path: '/repos/{owner}/{repo}/branches/{branch}/protection/required_pull_request_reviews',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['branch', 'path', 'branch'],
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
				branch: {
					type: 'string',
					description:
						'The name of the branch. Cannot contain wildcard characters. To use wildcard characters in branch names, use [the GraphQL API](https://docs.github.com/graphql).',
				},
			},
			required: ['branch', 'owner', 'repo'],
		},
		output: { $ref: 'protected-branch-pull-request-review' },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.getPunchCardStats': () => ({
		id: 'repositories.getPunchCardStats',
		method: 'GET',
		path: '/repos/{owner}/{repo}/stats/punch_card',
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
		output: { type: 'array', items: { $ref: 'code-frequency-stat' } },
		empty: true,
		bodyAlternatives: [],
	}),
	'repositories.getReadme': () => ({
		id: 'repositories.getReadme',
		method: 'GET',
		path: '/repos/{owner}/{repo}/readme',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['ref', 'query', 'ref'],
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
				ref: {
					type: 'string',
					description:
						'The name of the commit/branch/tag. Default: the repository’s default branch.',
				},
			},
			required: ['owner', 'repo'],
		},
		output: { $ref: 'content-file' },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.getReadmeInDirectory': () => ({
		id: 'repositories.getReadmeInDirectory',
		method: 'GET',
		path: '/repos/{owner}/{repo}/readme/{dir}',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['dir', 'path', 'dir'],
			['ref', 'query', 'ref'],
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
				dir: {
					type: 'string',
					description: 'The alternate path to look for a README file',
				},
				ref: {
					type: 'string',
					description:
						'The name of the commit/branch/tag. Default: the repository’s default branch.',
				},
			},
			required: ['dir', 'owner', 'repo'],
		},
		output: { $ref: 'content-file' },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.getReleaseAsset': () => ({
		id: 'repositories.getReleaseAsset',
		method: 'GET',
		path: '/repos/{owner}/{repo}/releases/assets/{asset_id}',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['asset_id', 'path', 'asset_id'],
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
				asset_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the asset.',
				},
			},
			required: ['asset_id', 'owner', 'repo'],
		},
		output: { $ref: 'release-asset' },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.getReleaseByTag': () => ({
		id: 'repositories.getReleaseByTag',
		method: 'GET',
		path: '/repos/{owner}/{repo}/releases/tags/{tag}',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['tag', 'path', 'tag'],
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
				tag: { type: 'string', description: 'tag parameter' },
			},
			required: ['owner', 'repo', 'tag'],
		},
		output: { $ref: 'release' },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.getRepoRuleSuite': () => ({
		id: 'repositories.getRepoRuleSuite',
		method: 'GET',
		path: '/repos/{owner}/{repo}/rulesets/rule-suites/{rule_suite_id}',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['rule_suite_id', 'path', 'rule_suite_id'],
			['include_metadata', 'query', 'include_metadata'],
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
				rule_suite_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description:
						'The unique identifier of the rule suite result. To get this ID, you can use [GET /repos/{owner}/{repo}/rulesets/rule-suites](https://docs.github.com/rest/repos/rule-suites#list-repository-rule-suites) for repositories and [GET /orgs/{org}/rulesets/rule-suites](https://docs.github.com/rest/orgs/rule-suites#list-organization-rule-suites) for organizations.',
				},
				include_metadata: {
					type: 'boolean',
					description:
						'When set to `true`, the response will include additional metadata for pull request and required status check rule evaluation. Results are capped at 50 entries.',
				},
			},
			required: ['owner', 'repo', 'rule_suite_id'],
		},
		output: { $ref: 'rule-suite' },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.getRepoRuleSuites': () => ({
		id: 'repositories.getRepoRuleSuites',
		method: 'GET',
		path: '/repos/{owner}/{repo}/rulesets/rule-suites',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['ref', 'query', 'ref'],
			['time_period', 'query', 'time_period'],
			['actor_name', 'query', 'actor_name'],
			['rule_suite_result', 'query', 'rule_suite_result'],
			['evaluate_status', 'query', 'evaluate_status'],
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
				ref: {
					type: 'string',
					description:
						'The name of the ref. Cannot contain wildcard characters. Optionally prefix with `refs/heads/` to limit to branches or `refs/tags/` to limit to tags. Omit the prefix to search across all refs. When specified, only rule evaluations triggered for this ref will be returned.',
				},
				time_period: {
					type: 'string',
					enum: ['hour', 'day', 'week', 'month'],
					description:
						'The time period to filter by. For example, `day` will filter for rule suites that occurred in the past 24 hours, and `week` will filter for rule suites that occurred in the past 7 days (168 hours).',
				},
				actor_name: {
					type: 'string',
					description:
						'The handle for the GitHub user account to filter on. When specified, only rule evaluations triggered by this actor will be returned.',
				},
				rule_suite_result: {
					type: 'string',
					enum: ['pass', 'fail', 'bypass', 'all'],
					description:
						'The rule suite results to filter on. When specified, only suites with this result will be returned.',
				},
				evaluate_status: {
					type: 'string',
					enum: ['all', 'active', 'evaluate'],
					description:
						'The evaluate status to filter on. When specified, only rule suites resulting from rulesets with the specified evaluate status will be returned. - `all` - all rule suites will be returned. - `active` - only rule suites resulting from rulesets in active (non-evaluate) mode will be returned. - `evaluate` - only rule suites resulting from rulesets in evaluate mode will be returned.',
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
		output: { $ref: 'rule-suites' },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.getRepoRuleset': () => ({
		id: 'repositories.getRepoRuleset',
		method: 'GET',
		path: '/repos/{owner}/{repo}/rulesets/{ruleset_id}',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['ruleset_id', 'path', 'ruleset_id'],
			['includes_parents', 'query', 'includes_parents'],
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
				ruleset_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The ID of the ruleset.',
				},
				includes_parents: {
					type: 'boolean',
					description:
						'Include rulesets configured at higher levels that apply to this repository',
				},
			},
			required: ['owner', 'repo', 'ruleset_id'],
		},
		output: { $ref: 'repository-ruleset' },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.getRepoRulesetHistory': () => ({
		id: 'repositories.getRepoRulesetHistory',
		method: 'GET',
		path: '/repos/{owner}/{repo}/rulesets/{ruleset_id}/history',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['per_page', 'query', 'per_page'],
			['page', 'query', 'page'],
			['ruleset_id', 'path', 'ruleset_id'],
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
				ruleset_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The ID of the ruleset.',
				},
			},
			required: ['owner', 'repo', 'ruleset_id'],
		},
		output: { type: 'array', items: { $ref: 'ruleset-version' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.getRepoRulesetVersion': () => ({
		id: 'repositories.getRepoRulesetVersion',
		method: 'GET',
		path: '/repos/{owner}/{repo}/rulesets/{ruleset_id}/history/{version_id}',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['ruleset_id', 'path', 'ruleset_id'],
			['version_id', 'path', 'version_id'],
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
				ruleset_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The ID of the ruleset.',
				},
				version_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The ID of the version',
				},
			},
			required: ['owner', 'repo', 'ruleset_id', 'version_id'],
		},
		output: { $ref: 'ruleset-version-with-state' },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.getRepoRulesets': () => ({
		id: 'repositories.getRepoRulesets',
		method: 'GET',
		path: '/repos/{owner}/{repo}/rulesets',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['per_page', 'query', 'per_page'],
			['page', 'query', 'page'],
			['includes_parents', 'query', 'includes_parents'],
			['targets', 'query', 'targets'],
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
				includes_parents: {
					type: 'boolean',
					description:
						'Include rulesets configured at higher levels that apply to this repository',
				},
				targets: {
					type: 'string',
					description:
						'A comma-separated list of rule targets to filter by. If provided, only rulesets that apply to the specified targets will be returned. For example, `branch,tag,push`.',
				},
			},
			required: ['owner', 'repo'],
		},
		output: { type: 'array', items: { $ref: 'repository-ruleset' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.getStatusChecksProtection': () => ({
		id: 'repositories.getStatusChecksProtection',
		method: 'GET',
		path: '/repos/{owner}/{repo}/branches/{branch}/protection/required_status_checks',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['branch', 'path', 'branch'],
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
				branch: {
					type: 'string',
					description:
						'The name of the branch. Cannot contain wildcard characters. To use wildcard characters in branch names, use [the GraphQL API](https://docs.github.com/graphql).',
				},
			},
			required: ['branch', 'owner', 'repo'],
		},
		output: { $ref: 'status-check-policy' },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.getTeamsWithAccessToProtectedBranch': () => ({
		id: 'repositories.getTeamsWithAccessToProtectedBranch',
		method: 'GET',
		path: '/repos/{owner}/{repo}/branches/{branch}/protection/restrictions/teams',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['branch', 'path', 'branch'],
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
				branch: {
					type: 'string',
					description:
						'The name of the branch. Cannot contain wildcard characters. To use wildcard characters in branch names, use [the GraphQL API](https://docs.github.com/graphql).',
				},
			},
			required: ['branch', 'owner', 'repo'],
		},
		output: { type: 'array', items: { $ref: 'team' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.getTopPaths': () => ({
		id: 'repositories.getTopPaths',
		method: 'GET',
		path: '/repos/{owner}/{repo}/traffic/popular/paths',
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
		output: { type: 'array', items: { $ref: 'content-traffic' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.getTopReferrers': () => ({
		id: 'repositories.getTopReferrers',
		method: 'GET',
		path: '/repos/{owner}/{repo}/traffic/popular/referrers',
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
		output: { type: 'array', items: { $ref: 'referrer-traffic' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.getUsersWithAccessToProtectedBranch': () => ({
		id: 'repositories.getUsersWithAccessToProtectedBranch',
		method: 'GET',
		path: '/repos/{owner}/{repo}/branches/{branch}/protection/restrictions/users',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['branch', 'path', 'branch'],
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
				branch: {
					type: 'string',
					description:
						'The name of the branch. Cannot contain wildcard characters. To use wildcard characters in branch names, use [the GraphQL API](https://docs.github.com/graphql).',
				},
			},
			required: ['branch', 'owner', 'repo'],
		},
		output: { type: 'array', items: { $ref: 'simple-user' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.getViews': () => ({
		id: 'repositories.getViews',
		method: 'GET',
		path: '/repos/{owner}/{repo}/traffic/views',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['per', 'query', 'per'],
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
				per: {
					type: 'string',
					enum: ['day', 'week'],
					description: 'The time frame to display results for.',
				},
			},
			required: ['owner', 'repo'],
		},
		output: { $ref: 'view-traffic' },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.getWebhook': () => ({
		id: 'repositories.getWebhook',
		method: 'GET',
		path: '/repos/{owner}/{repo}/hooks/{hook_id}',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['hook_id', 'path', 'hook_id'],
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
				hook_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description:
						'The unique identifier of the hook. You can find this value in the `X-GitHub-Hook-ID` header of a webhook delivery.',
				},
			},
			required: ['hook_id', 'owner', 'repo'],
		},
		output: { $ref: 'hook' },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.getWebhookConfigForRepo': () => ({
		id: 'repositories.getWebhookConfigForRepo',
		method: 'GET',
		path: '/repos/{owner}/{repo}/hooks/{hook_id}/config',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['hook_id', 'path', 'hook_id'],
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
				hook_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description:
						'The unique identifier of the hook. You can find this value in the `X-GitHub-Hook-ID` header of a webhook delivery.',
				},
			},
			required: ['hook_id', 'owner', 'repo'],
		},
		output: { $ref: 'webhook-config' },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.getWebhookDelivery': () => ({
		id: 'repositories.getWebhookDelivery',
		method: 'GET',
		path: '/repos/{owner}/{repo}/hooks/{hook_id}/deliveries/{delivery_id}',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['hook_id', 'path', 'hook_id'],
			['delivery_id', 'path', 'delivery_id'],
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
				hook_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description:
						'The unique identifier of the hook. You can find this value in the `X-GitHub-Hook-ID` header of a webhook delivery.',
				},
				delivery_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
				},
			},
			required: ['delivery_id', 'hook_id', 'owner', 'repo'],
		},
		output: { $ref: 'hook-delivery' },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.listActivities': () => ({
		id: 'repositories.listActivities',
		method: 'GET',
		path: '/repos/{owner}/{repo}/activity',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['direction', 'query', 'direction'],
			['per_page', 'query', 'per_page'],
			['before', 'query', 'before'],
			['after', 'query', 'after'],
			['ref', 'query', 'ref'],
			['actor', 'query', 'actor'],
			['time_period', 'query', 'time_period'],
			['activity_type', 'query', 'activity_type'],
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
				before: {
					type: 'string',
					description:
						'A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for results before this cursor. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
				},
				after: {
					type: 'string',
					description:
						'A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for results after this cursor. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
				},
				ref: {
					type: 'string',
					description:
						'The Git reference for the activities you want to list. The `ref` for a branch can be formatted either as `refs/heads/BRANCH_NAME` or `BRANCH_NAME`, where `BRANCH_NAME` is the name of your branch.',
				},
				actor: {
					type: 'string',
					description:
						'The GitHub username to use to filter by the actor who performed the activity.',
				},
				time_period: {
					type: 'string',
					enum: ['day', 'week', 'month', 'quarter', 'year'],
					description:
						'The time period to filter by. For example, `day` will filter for activity that occurred in the past 24 hours, and `week` will filter for activity that occurred in the past 7 days (168 hours).',
				},
				activity_type: {
					type: 'string',
					enum: [
						'push',
						'force_push',
						'branch_creation',
						'branch_deletion',
						'pr_merge',
						'merge_queue_merge',
					],
					description:
						'The activity type to filter by. For example, you can choose to filter by "force_push", to see all force pushes to the repository.',
				},
			},
			required: ['owner', 'repo'],
		},
		output: { type: 'array', items: { $ref: 'activity' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.listAttestations': () => ({
		id: 'repositories.listAttestations',
		method: 'GET',
		path: '/repos/{owner}/{repo}/attestations/{subject_digest}',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['per_page', 'query', 'per_page'],
			['before', 'query', 'before'],
			['after', 'query', 'after'],
			['subject_digest', 'path', 'subject_digest'],
			['predicate_type', 'query', 'predicate_type'],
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
				before: {
					type: 'string',
					description:
						'A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for results before this cursor. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
				},
				after: {
					type: 'string',
					description:
						'A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for results after this cursor. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
				},
				subject_digest: {
					type: 'string',
					description:
						"The parameter should be set to the attestation's subject's SHA256 digest, in the form `sha256:HEX_DIGEST`.",
				},
				predicate_type: {
					type: 'string',
					description:
						'Optional filter for fetching attestations with a given predicate type. This option accepts `provenance`, `sbom`, `release`, or freeform text for custom predicate types.',
				},
			},
			required: ['owner', 'repo', 'subject_digest'],
		},
		output: {
			type: 'object',
			properties: {
				attestations: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							bundle: {
								type: 'object',
								description:
									"The attestation's Sigstore Bundle. Refer to the [Sigstore Bundle Specification](https://github.com/sigstore/protobuf-specs/blob/main/protos/sigstore_bundle.proto) for more information.",
								properties: {
									mediaType: { type: 'string' },
									verificationMaterial: {
										type: 'object',
										additionalProperties: true,
										properties: {},
									},
									dsseEnvelope: {
										type: 'object',
										additionalProperties: true,
										properties: {},
									},
								},
							},
							repository_id: { type: 'integer' },
							bundle_url: { type: 'string' },
							initiator: { type: 'string' },
						},
					},
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.listAutolinks': () => ({
		id: 'repositories.listAutolinks',
		method: 'GET',
		path: '/repos/{owner}/{repo}/autolinks',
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
		output: { type: 'array', items: { $ref: 'autolink' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.listBranchesForHeadCommit': () => ({
		id: 'repositories.listBranchesForHeadCommit',
		method: 'GET',
		path: '/repos/{owner}/{repo}/commits/{commit_sha}/branches-where-head',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['commit_sha', 'path', 'commit_sha'],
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
				commit_sha: { type: 'string', description: 'The SHA of the commit.' },
			},
			required: ['commit_sha', 'owner', 'repo'],
		},
		output: { type: 'array', items: { $ref: 'branch-short' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.listCollaborators': () => ({
		id: 'repositories.listCollaborators',
		method: 'GET',
		path: '/repos/{owner}/{repo}/collaborators',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['affiliation', 'query', 'affiliation'],
			['permission', 'query', 'permission'],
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
				affiliation: {
					type: 'string',
					enum: ['outside', 'direct', 'all'],
					description:
						'Filter collaborators returned by their affiliation. `outside` means all outside collaborators of an organization-owned repository. `direct` means all collaborators with permissions to an organization-owned repository, regardless of organization membership status. `all` means all collaborators the authenticated user can see.',
				},
				permission: {
					type: 'string',
					enum: ['pull', 'triage', 'moderate', 'push', 'maintain', 'admin'],
					description:
						'Filter collaborators by the permissions they have on the repository. If not specified, all collaborators will be returned.',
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
		output: { type: 'array', items: { $ref: 'collaborator' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.listCommentsForCommit': () => ({
		id: 'repositories.listCommentsForCommit',
		method: 'GET',
		path: '/repos/{owner}/{repo}/commits/{commit_sha}/comments',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['commit_sha', 'path', 'commit_sha'],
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
				commit_sha: { type: 'string', description: 'The SHA of the commit.' },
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
			required: ['commit_sha', 'owner', 'repo'],
		},
		output: { type: 'array', items: { $ref: 'commit-comment' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.listCommitCommentsForRepo': () => ({
		id: 'repositories.listCommitCommentsForRepo',
		method: 'GET',
		path: '/repos/{owner}/{repo}/comments',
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
		output: { type: 'array', items: { $ref: 'commit-comment' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.listCommitStatusesForRef': () => ({
		id: 'repositories.listCommitStatusesForRef',
		method: 'GET',
		path: '/repos/{owner}/{repo}/commits/{ref}/statuses',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['ref', 'path', 'ref'],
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
				ref: {
					type: 'string',
					description:
						'The commit reference. Can be a commit SHA, branch name (`heads/BRANCH_NAME`), or tag name (`tags/TAG_NAME`). For more information, see "[Git References](https://git-scm.com/book/en/v2/Git-Internals-Git-References)" in the Git documentation.',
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
			required: ['owner', 'ref', 'repo'],
		},
		output: { type: 'array', items: { $ref: 'status' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.listContributors': () => ({
		id: 'repositories.listContributors',
		method: 'GET',
		path: '/repos/{owner}/{repo}/contributors',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['anon', 'query', 'anon'],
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
				anon: {
					type: 'string',
					description:
						'Set to `1` or `true` to include anonymous contributors in results.',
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
		output: { type: 'array', items: { $ref: 'contributor' } },
		empty: true,
		bodyAlternatives: [],
	}),
	'repositories.listCustomDeploymentRuleIntegrations': () => ({
		id: 'repositories.listCustomDeploymentRuleIntegrations',
		method: 'GET',
		path: '/repos/{owner}/{repo}/environments/{environment_name}/deployment_protection_rules/apps',
		request: 'none',
		response: 'json',
		fields: [
			['environment_name', 'path', 'environment_name'],
			['repo', 'path', 'repo'],
			['owner', 'path', 'owner'],
			['page', 'query', 'page'],
			['per_page', 'query', 'per_page'],
		],
		input: {
			type: 'object',
			properties: {
				environment_name: {
					type: 'string',
					description:
						'The name of the environment, as it is (`staging/eu`): the plugin encodes it.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository without the `.git` extension. The name is not case sensitive.',
				},
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				page: {
					type: 'integer',
					description:
						'The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
				},
				per_page: {
					type: 'integer',
					description:
						'The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
				},
			},
			required: ['environment_name', 'owner', 'repo'],
		},
		output: {
			type: 'object',
			properties: {
				total_count: {
					type: 'integer',
					description:
						'The total number of custom deployment protection rule integrations available for this environment.',
				},
				available_custom_deployment_protection_rule_integrations: {
					type: 'array',
					items: { $ref: 'custom-deployment-rule-app' },
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.listDeployKeys': () => ({
		id: 'repositories.listDeployKeys',
		method: 'GET',
		path: '/repos/{owner}/{repo}/keys',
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
		output: { type: 'array', items: { $ref: 'deploy-key' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.listDeploymentBranchPolicies': () => ({
		id: 'repositories.listDeploymentBranchPolicies',
		method: 'GET',
		path: '/repos/{owner}/{repo}/environments/{environment_name}/deployment-branch-policies',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['environment_name', 'path', 'environment_name'],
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
				environment_name: {
					type: 'string',
					description:
						'The name of the environment, as it is (`staging/eu`): the plugin encodes it.',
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
			required: ['environment_name', 'owner', 'repo'],
		},
		output: {
			type: 'object',
			required: ['total_count', 'branch_policies'],
			properties: {
				total_count: {
					type: 'integer',
					description:
						'The number of deployment branch policies for the environment.',
				},
				branch_policies: {
					type: 'array',
					items: { $ref: 'deployment-branch-policy' },
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.listDeploymentStatuses': () => ({
		id: 'repositories.listDeploymentStatuses',
		method: 'GET',
		path: '/repos/{owner}/{repo}/deployments/{deployment_id}/statuses',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['deployment_id', 'path', 'deployment_id'],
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
				deployment_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'deployment_id parameter',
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
			required: ['deployment_id', 'owner', 'repo'],
		},
		output: { type: 'array', items: { $ref: 'deployment-status' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.listDeployments': () => ({
		id: 'repositories.listDeployments',
		method: 'GET',
		path: '/repos/{owner}/{repo}/deployments',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['sha', 'query', 'sha'],
			['ref', 'query', 'ref'],
			['task', 'query', 'task'],
			['environment', 'query', 'environment'],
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
				sha: {
					type: 'string',
					description: 'The SHA recorded at creation time.',
				},
				ref: {
					type: 'string',
					description:
						'The name of the ref. This can be a branch, tag, or SHA.',
				},
				task: {
					type: 'string',
					description:
						'The name of the task for the deployment (e.g., `deploy` or `deploy:migrations`).',
				},
				environment: {
					type: 'string',
					nullable: true,
					description:
						'The name of the environment that was deployed to (e.g., `staging` or `production`).',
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
		output: { type: 'array', items: { $ref: 'deployment' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.listForOrg': () => ({
		id: 'repositories.listForOrg',
		method: 'GET',
		path: '/orgs/{org}/repos',
		request: 'none',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['type', 'query', 'type'],
			['sort', 'query', 'sort'],
			['direction', 'query', 'direction'],
			['per_page', 'query', 'per_page'],
			['page', 'query', 'page'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				type: {
					type: 'string',
					enum: ['all', 'public', 'private', 'forks', 'sources', 'member'],
					description:
						'Specifies the types of repositories you want returned. - `all`: All repositories the caller can access in the organization. - `public`: Public repositories. - `private`: Private repositories. - `forks`: Repositories that are forks of another repository. - `sources`: Repositories that are not forks. - `member`: Repositories that the authenticated user has access to through direct collaboration or organization permissions, such as team membership or organization ownership. These filters can overlap. For example, a fork can be public or private, and either a fork or a source repository can be...',
				},
				sort: {
					type: 'string',
					enum: ['created', 'updated', 'pushed', 'full_name'],
					description: 'The property to sort the results by.',
				},
				direction: {
					type: 'string',
					enum: ['asc', 'desc'],
					description:
						'The order to sort by. Default: `asc` when using `full_name`, otherwise `desc`.',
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
			required: ['org'],
		},
		output: { type: 'array', items: { $ref: 'minimal-repository' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.listInvitations': () => ({
		id: 'repositories.listInvitations',
		method: 'GET',
		path: '/repos/{owner}/{repo}/invitations',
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
		output: { type: 'array', items: { $ref: 'repository-invitation' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.listInvitationsForAuthenticatedUser': () => ({
		id: 'repositories.listInvitationsForAuthenticatedUser',
		method: 'GET',
		path: '/user/repository_invitations',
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
		output: { type: 'array', items: { $ref: 'repository-invitation' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.listIssueTypes': () => ({
		id: 'repositories.listIssueTypes',
		method: 'GET',
		path: '/repos/{owner}/{repo}/issue-types',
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
		output: { type: 'array', items: { $ref: 'issue-type' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.listLanguages': () => ({
		id: 'repositories.listLanguages',
		method: 'GET',
		path: '/repos/{owner}/{repo}/languages',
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
		output: { $ref: 'language' },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.listPagesBuilds': () => ({
		id: 'repositories.listPagesBuilds',
		method: 'GET',
		path: '/repos/{owner}/{repo}/pages/builds',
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
		output: { type: 'array', items: { $ref: 'page-build' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.listPlanningStatuses': () => ({
		id: 'repositories.listPlanningStatuses',
		method: 'GET',
		path: '/repos/{owner}/{repo}/planning-statuses',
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
		output: { type: 'array', items: { $ref: 'planning-status' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.listPublic': () => ({
		id: 'repositories.listPublic',
		method: 'GET',
		path: '/repositories',
		request: 'none',
		response: 'json',
		fields: [['since', 'query', 'since']],
		input: {
			type: 'object',
			properties: {
				since: {
					type: 'integer',
					description:
						'A repository ID. Only return repositories with an ID greater than this ID.',
				},
			},
			required: [],
		},
		output: { type: 'array', items: { $ref: 'minimal-repository' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.listPullRequestsAssociatedWithCommit': () => ({
		id: 'repositories.listPullRequestsAssociatedWithCommit',
		method: 'GET',
		path: '/repos/{owner}/{repo}/commits/{commit_sha}/pulls',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['commit_sha', 'path', 'commit_sha'],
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
				commit_sha: { type: 'string', description: 'The SHA of the commit.' },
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
			required: ['commit_sha', 'owner', 'repo'],
		},
		output: { type: 'array', items: { $ref: 'pull-request-simple' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.listReleaseAssets': () => ({
		id: 'repositories.listReleaseAssets',
		method: 'GET',
		path: '/repos/{owner}/{repo}/releases/{release_id}/assets',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['release_id', 'path', 'release_id'],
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
				release_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the release.',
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
			required: ['owner', 'release_id', 'repo'],
		},
		output: { type: 'array', items: { $ref: 'release-asset' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.listTags': () => ({
		id: 'repositories.listTags',
		method: 'GET',
		path: '/repos/{owner}/{repo}/tags',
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
		output: { type: 'array', items: { $ref: 'tag' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.listTeams': () => ({
		id: 'repositories.listTeams',
		method: 'GET',
		path: '/repos/{owner}/{repo}/teams',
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
		output: { type: 'array', items: { $ref: 'team' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.listWebhookDeliveries': () => ({
		id: 'repositories.listWebhookDeliveries',
		method: 'GET',
		path: '/repos/{owner}/{repo}/hooks/{hook_id}/deliveries',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['hook_id', 'path', 'hook_id'],
			['per_page', 'query', 'per_page'],
			['cursor', 'query', 'cursor'],
			['status', 'query', 'status'],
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
				hook_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description:
						'The unique identifier of the hook. You can find this value in the `X-GitHub-Hook-ID` header of a webhook delivery.',
				},
				per_page: {
					type: 'integer',
					description:
						'The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
				},
				cursor: {
					type: 'string',
					description:
						'Used for pagination: the starting delivery from which the page of deliveries is fetched. Refer to the `link` header for the next and previous page cursors.',
				},
				status: {
					type: 'string',
					enum: ['success', 'failure'],
					description:
						'Returns webhook deliveries filtered by delivery outcome classification based on `status_code` range. A `status` of `success` returns deliveries with a `status_code` in the 200-399 range (inclusive). A `status` of `failure` returns deliveries with a `status_code` in the 400-599 range (inclusive).',
				},
			},
			required: ['hook_id', 'owner', 'repo'],
		},
		output: { type: 'array', items: { $ref: 'hook-delivery-item' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.listWebhooks': () => ({
		id: 'repositories.listWebhooks',
		method: 'GET',
		path: '/repos/{owner}/{repo}/hooks',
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
		output: { type: 'array', items: { $ref: 'hook' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.merge': () => ({
		id: 'repositories.merge',
		method: 'POST',
		path: '/repos/{owner}/{repo}/merges',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['base', 'body', 'base'],
			['head', 'body', 'head'],
			['commit_message', 'body', 'commit_message'],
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
				base: {
					type: 'string',
					description:
						'The name of the base branch that the head will be merged into.',
				},
				head: {
					type: 'string',
					description:
						'The head to merge. This can be a branch name or a commit SHA1.',
				},
				commit_message: {
					type: 'string',
					description:
						'Commit message to use for the merge commit. If omitted, a default message will be used.',
				},
			},
			required: ['base', 'head', 'owner', 'repo'],
		},
		output: { $ref: 'commit' },
		empty: true,
		bodyAlternatives: [],
	}),
	'repositories.mergeUpstream': () => ({
		id: 'repositories.mergeUpstream',
		method: 'POST',
		path: '/repos/{owner}/{repo}/merge-upstream',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['branch', 'body', 'branch'],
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
				branch: {
					type: 'string',
					description:
						'The name of the branch which should be updated to match upstream.',
				},
			},
			required: ['branch', 'owner', 'repo'],
		},
		output: { $ref: 'merged-upstream' },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.pingWebhook': () => ({
		id: 'repositories.pingWebhook',
		method: 'POST',
		path: '/repos/{owner}/{repo}/hooks/{hook_id}/pings',
		request: 'none',
		response: 'empty',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['hook_id', 'path', 'hook_id'],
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
				hook_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description:
						'The unique identifier of the hook. You can find this value in the `X-GitHub-Hook-ID` header of a webhook delivery.',
				},
			},
			required: ['hook_id', 'owner', 'repo'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'repositories.redeliverWebhookDelivery': () => ({
		id: 'repositories.redeliverWebhookDelivery',
		method: 'POST',
		path: '/repos/{owner}/{repo}/hooks/{hook_id}/deliveries/{delivery_id}/attempts',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['hook_id', 'path', 'hook_id'],
			['delivery_id', 'path', 'delivery_id'],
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
				hook_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description:
						'The unique identifier of the hook. You can find this value in the `X-GitHub-Hook-ID` header of a webhook delivery.',
				},
				delivery_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
				},
			},
			required: ['delivery_id', 'hook_id', 'owner', 'repo'],
		},
		output: { type: 'object' },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.removeAppAccessRestrictions': () => ({
		id: 'repositories.removeAppAccessRestrictions',
		method: 'DELETE',
		path: '/repos/{owner}/{repo}/branches/{branch}/protection/restrictions/apps',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['branch', 'path', 'branch'],
			['apps', 'body', 'apps'],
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
				branch: {
					type: 'string',
					description:
						'The name of the branch. Cannot contain wildcard characters. To use wildcard characters in branch names, use [the GraphQL API](https://docs.github.com/graphql).',
				},
				apps: {
					type: 'array',
					description:
						'The GitHub Apps that have push access to this branch. Use the slugified version of the app name. **Note**: The list of users, apps, and teams in total is limited to 100 items.',
					items: { type: 'string' },
				},
			},
			required: ['apps', 'branch', 'owner', 'repo'],
		},
		output: { type: 'array', items: { $ref: 'integration' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.removeCollaborator': () => ({
		id: 'repositories.removeCollaborator',
		method: 'DELETE',
		path: '/repos/{owner}/{repo}/collaborators/{username}',
		request: 'none',
		response: 'empty',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['username', 'path', 'username'],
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
				username: {
					type: 'string',
					description: 'The handle for the GitHub user account.',
				},
			},
			required: ['owner', 'repo', 'username'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'repositories.removeStatusCheckContexts': () => ({
		id: 'repositories.removeStatusCheckContexts',
		method: 'DELETE',
		path: '/repos/{owner}/{repo}/branches/{branch}/protection/required_status_checks/contexts',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['branch', 'path', 'branch'],
			['contexts', 'body', 'contexts'],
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
				branch: {
					type: 'string',
					description:
						'The name of the branch. Cannot contain wildcard characters. To use wildcard characters in branch names, use [the GraphQL API](https://docs.github.com/graphql).',
				},
				contexts: {
					type: 'array',
					description: 'The name of the status checks',
					items: { type: 'string' },
				},
			},
			required: ['branch', 'contexts', 'owner', 'repo'],
		},
		output: { type: 'array', items: { type: 'string' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.removeStatusCheckProtection': () => ({
		id: 'repositories.removeStatusCheckProtection',
		method: 'DELETE',
		path: '/repos/{owner}/{repo}/branches/{branch}/protection/required_status_checks',
		request: 'none',
		response: 'empty',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['branch', 'path', 'branch'],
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
				branch: {
					type: 'string',
					description:
						'The name of the branch. Cannot contain wildcard characters. To use wildcard characters in branch names, use [the GraphQL API](https://docs.github.com/graphql).',
				},
			},
			required: ['branch', 'owner', 'repo'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'repositories.removeTeamAccessRestrictions': () => ({
		id: 'repositories.removeTeamAccessRestrictions',
		method: 'DELETE',
		path: '/repos/{owner}/{repo}/branches/{branch}/protection/restrictions/teams',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['branch', 'path', 'branch'],
			['teams', 'body', 'teams'],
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
				branch: {
					type: 'string',
					description:
						'The name of the branch. Cannot contain wildcard characters. To use wildcard characters in branch names, use [the GraphQL API](https://docs.github.com/graphql).',
				},
				teams: {
					type: 'array',
					description: 'The slug values for teams',
					items: { type: 'string' },
				},
			},
			required: ['branch', 'owner', 'repo', 'teams'],
		},
		output: { type: 'array', items: { $ref: 'team' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.removeUserAccessRestrictions': () => ({
		id: 'repositories.removeUserAccessRestrictions',
		method: 'DELETE',
		path: '/repos/{owner}/{repo}/branches/{branch}/protection/restrictions/users',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['branch', 'path', 'branch'],
			['users', 'body', 'users'],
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
				branch: {
					type: 'string',
					description:
						'The name of the branch. Cannot contain wildcard characters. To use wildcard characters in branch names, use [the GraphQL API](https://docs.github.com/graphql).',
				},
				users: {
					type: 'array',
					description: 'The username for users',
					items: { type: 'string' },
				},
			},
			required: ['branch', 'owner', 'repo', 'users'],
		},
		output: { type: 'array', items: { $ref: 'simple-user' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.renameBranch': () => ({
		id: 'repositories.renameBranch',
		method: 'POST',
		path: '/repos/{owner}/{repo}/branches/{branch}/rename',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['branch', 'path', 'branch'],
			['new_name', 'body', 'new_name'],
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
				branch: {
					type: 'string',
					description:
						'The name of the branch. Cannot contain wildcard characters. To use wildcard characters in branch names, use [the GraphQL API](https://docs.github.com/graphql).',
				},
				new_name: {
					type: 'string',
					description: 'The new name of the branch.',
				},
			},
			required: ['branch', 'new_name', 'owner', 'repo'],
		},
		output: { $ref: 'branch-with-protection' },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.replaceAllTopics': () => ({
		id: 'repositories.replaceAllTopics',
		method: 'PUT',
		path: '/repos/{owner}/{repo}/topics',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['names', 'body', 'names'],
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
				names: {
					type: 'array',
					description:
						'An array of topics to add to the repository. Pass one or more topics to _replace_ the set of existing topics. Send an empty array (`[]`) to clear all topics from the repository. **Note:** Topic `names` will be saved as lowercase.',
					items: { type: 'string' },
				},
			},
			required: ['names', 'owner', 'repo'],
		},
		output: { $ref: 'topic' },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.requestPagesBuild': () => ({
		id: 'repositories.requestPagesBuild',
		method: 'POST',
		path: '/repos/{owner}/{repo}/pages/builds',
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
		output: { $ref: 'page-build-status' },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.setAdminBranchProtection': () => ({
		id: 'repositories.setAdminBranchProtection',
		method: 'POST',
		path: '/repos/{owner}/{repo}/branches/{branch}/protection/enforce_admins',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['branch', 'path', 'branch'],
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
				branch: {
					type: 'string',
					description:
						'The name of the branch. Cannot contain wildcard characters. To use wildcard characters in branch names, use [the GraphQL API](https://docs.github.com/graphql).',
				},
			},
			required: ['branch', 'owner', 'repo'],
		},
		output: { $ref: 'protected-branch-admin-enforced' },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.setAppAccessRestrictions': () => ({
		id: 'repositories.setAppAccessRestrictions',
		method: 'PUT',
		path: '/repos/{owner}/{repo}/branches/{branch}/protection/restrictions/apps',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['branch', 'path', 'branch'],
			['apps', 'body', 'apps'],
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
				branch: {
					type: 'string',
					description:
						'The name of the branch. Cannot contain wildcard characters. To use wildcard characters in branch names, use [the GraphQL API](https://docs.github.com/graphql).',
				},
				apps: {
					type: 'array',
					description:
						'The GitHub Apps that have push access to this branch. Use the slugified version of the app name. **Note**: The list of users, apps, and teams in total is limited to 100 items.',
					items: { type: 'string' },
				},
			},
			required: ['apps', 'branch', 'owner', 'repo'],
		},
		output: { type: 'array', items: { $ref: 'integration' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.setStatusCheckContexts': () => ({
		id: 'repositories.setStatusCheckContexts',
		method: 'PUT',
		path: '/repos/{owner}/{repo}/branches/{branch}/protection/required_status_checks/contexts',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['branch', 'path', 'branch'],
			['contexts', 'body', 'contexts'],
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
				branch: {
					type: 'string',
					description:
						'The name of the branch. Cannot contain wildcard characters. To use wildcard characters in branch names, use [the GraphQL API](https://docs.github.com/graphql).',
				},
				contexts: {
					type: 'array',
					description: 'The name of the status checks',
					items: { type: 'string' },
				},
			},
			required: ['branch', 'contexts', 'owner', 'repo'],
		},
		output: { type: 'array', items: { type: 'string' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.setTeamAccessRestrictions': () => ({
		id: 'repositories.setTeamAccessRestrictions',
		method: 'PUT',
		path: '/repos/{owner}/{repo}/branches/{branch}/protection/restrictions/teams',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['branch', 'path', 'branch'],
			['teams', 'body', 'teams'],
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
				branch: {
					type: 'string',
					description:
						'The name of the branch. Cannot contain wildcard characters. To use wildcard characters in branch names, use [the GraphQL API](https://docs.github.com/graphql).',
				},
				teams: {
					type: 'array',
					description: 'The slug values for teams',
					items: { type: 'string' },
				},
			},
			required: ['branch', 'owner', 'repo', 'teams'],
		},
		output: { type: 'array', items: { $ref: 'team' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.setUserAccessRestrictions': () => ({
		id: 'repositories.setUserAccessRestrictions',
		method: 'PUT',
		path: '/repos/{owner}/{repo}/branches/{branch}/protection/restrictions/users',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['branch', 'path', 'branch'],
			['users', 'body', 'users'],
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
				branch: {
					type: 'string',
					description:
						'The name of the branch. Cannot contain wildcard characters. To use wildcard characters in branch names, use [the GraphQL API](https://docs.github.com/graphql).',
				},
				users: {
					type: 'array',
					description: 'The username for users',
					items: { type: 'string' },
				},
			},
			required: ['branch', 'owner', 'repo', 'users'],
		},
		output: { type: 'array', items: { $ref: 'simple-user' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.testPushWebhook': () => ({
		id: 'repositories.testPushWebhook',
		method: 'POST',
		path: '/repos/{owner}/{repo}/hooks/{hook_id}/tests',
		request: 'none',
		response: 'empty',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['hook_id', 'path', 'hook_id'],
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
				hook_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description:
						'The unique identifier of the hook. You can find this value in the `X-GitHub-Hook-ID` header of a webhook delivery.',
				},
			},
			required: ['hook_id', 'owner', 'repo'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'repositories.transfer': () => ({
		id: 'repositories.transfer',
		method: 'POST',
		path: '/repos/{owner}/{repo}/transfer',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['new_owner', 'body', 'new_owner'],
			['new_name', 'body', 'new_name'],
			['team_ids', 'body', 'team_ids'],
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
				new_owner: {
					type: 'string',
					description:
						'The username or organization name the repository will be transferred to.',
				},
				new_name: {
					type: 'string',
					description: 'The new name to be given to the repository.',
				},
				team_ids: {
					type: 'array',
					description:
						'ID of the team or teams to add to the repository. Teams can only be added to organization-owned repositories.',
					items: { type: 'integer' },
				},
			},
			required: ['new_owner', 'owner', 'repo'],
		},
		output: { $ref: 'minimal-repository' },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.update': () => ({
		id: 'repositories.update',
		method: 'PATCH',
		path: '/repos/{owner}/{repo}',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['name', 'body', 'name'],
			['description', 'body', 'description'],
			['homepage', 'body', 'homepage'],
			['private', 'body', 'private'],
			['visibility', 'body', 'visibility'],
			['security_and_analysis', 'body', 'security_and_analysis'],
			['has_issues', 'body', 'has_issues'],
			['has_projects', 'body', 'has_projects'],
			['has_wiki', 'body', 'has_wiki'],
			['has_pull_requests', 'body', 'has_pull_requests'],
			['pull_request_creation_policy', 'body', 'pull_request_creation_policy'],
			['is_template', 'body', 'is_template'],
			['default_branch', 'body', 'default_branch'],
			['allow_squash_merge', 'body', 'allow_squash_merge'],
			['allow_merge_commit', 'body', 'allow_merge_commit'],
			['allow_rebase_merge', 'body', 'allow_rebase_merge'],
			['allow_auto_merge', 'body', 'allow_auto_merge'],
			['delete_branch_on_merge', 'body', 'delete_branch_on_merge'],
			['allow_update_branch', 'body', 'allow_update_branch'],
			[
				'use_squash_pr_title_as_default',
				'body',
				'use_squash_pr_title_as_default',
			],
			['squash_merge_commit_title', 'body', 'squash_merge_commit_title'],
			['squash_merge_commit_message', 'body', 'squash_merge_commit_message'],
			['merge_commit_title', 'body', 'merge_commit_title'],
			['merge_commit_message', 'body', 'merge_commit_message'],
			['archived', 'body', 'archived'],
			['allow_forking', 'body', 'allow_forking'],
			['web_commit_signoff_required', 'body', 'web_commit_signoff_required'],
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
				name: { type: 'string', description: 'The name of the repository.' },
				description: {
					type: 'string',
					description: 'A short description of the repository.',
				},
				homepage: {
					type: 'string',
					description: 'A URL with more information about the repository.',
				},
				private: {
					type: 'boolean',
					description:
						'Either `true` to make the repository private or `false` to make it public. Default: `false`. **Note**: You will get a `422` error if the organization restricts [changing repository visibility](https://docs.github.com/articles/repository-permission-levels-for-an-organization#changing-the-visibility-of-repositories) to organization owners and a non-owner tries to change the value of private.',
				},
				visibility: {
					type: 'string',
					description: 'The visibility of the repository.',
					enum: ['public', 'private'],
				},
				security_and_analysis: {
					type: 'object',
					nullable: true,
					description:
						'Specify which security and analysis features to enable or disable for the repository. To use this parameter, you must have admin permissions for the repository or be an owner or security manager for the organization that owns the repository. For more information, see "[Managing security managers in your organization](https://docs.github.com/organizations/managing-peoples-access-to-your-organization-with-roles/managing-security-managers-in-your-organization)." For example, to enable GitHub Advanced Security, use this data in the body of the `PATCH` request: `{ "security_and_analysis":...',
					properties: {
						advanced_security: {
							type: 'object',
							description:
								'Use the `status` property to enable or disable GitHub Advanced Security for this repository. For more information, see "[About GitHub Advanced Security](https://docs.github.com/github/getting-started-with-github/learning-about-github/about-github-advanced-security)." For standalone Code Scanning or Secret Protection products, this parameter cannot be used.',
							properties: {
								status: {
									type: 'string',
									description: 'Can be `enabled` or `disabled`.',
								},
							},
						},
						code_security: {
							type: 'object',
							description:
								'Use the `status` property to enable or disable GitHub Code Security for this repository.',
							properties: {
								status: {
									type: 'string',
									description: 'Can be `enabled` or `disabled`.',
								},
							},
						},
						secret_scanning: {
							type: 'object',
							description:
								'Use the `status` property to enable or disable secret scanning for this repository. For more information, see "[About secret scanning](https://docs.github.com/code-security/secret-security/about-secret-scanning)."',
							properties: {
								status: {
									type: 'string',
									description: 'Can be `enabled` or `disabled`.',
								},
							},
						},
						secret_scanning_push_protection: {
							type: 'object',
							description:
								'Use the `status` property to enable or disable secret scanning push protection for this repository. For more information, see "[Protecting pushes with secret scanning](https://docs.github.com/code-security/secret-scanning/protecting-pushes-with-secret-scanning)."',
							properties: {
								status: {
									type: 'string',
									description: 'Can be `enabled` or `disabled`.',
								},
							},
						},
						secret_scanning_ai_detection: {
							type: 'object',
							description:
								'Use the `status` property to enable or disable secret scanning AI detection for this repository. For more information, see "[Responsible detection of generic secrets with AI](https://docs.github.com/code-security/secret-scanning/using-advanced-secret-scanning-and-push-protection-features/generic-secret-detection/responsible-ai-generic-secrets)."',
							properties: {
								status: {
									type: 'string',
									description: 'Can be `enabled` or `disabled`.',
								},
							},
						},
						secret_scanning_non_provider_patterns: {
							type: 'object',
							description:
								'Use the `status` property to enable or disable secret scanning non-provider patterns for this repository. For more information, see "[Supported secret scanning patterns](https://docs.github.com/code-security/secret-scanning/introduction/supported-secret-scanning-patterns#supported-secrets)."',
							properties: {
								status: {
									type: 'string',
									description: 'Can be `enabled` or `disabled`.',
								},
							},
						},
						secret_scanning_delegated_alert_dismissal: {
							type: 'object',
							description:
								'Use the `status` property to enable or disable secret scanning delegated alert dismissal for this repository.',
							properties: {
								status: {
									type: 'string',
									description: 'Can be `enabled` or `disabled`.',
								},
							},
						},
						secret_scanning_delegated_bypass: {
							type: 'object',
							description:
								'Use the `status` property to enable or disable secret scanning delegated bypass for this repository.',
							properties: {
								status: {
									type: 'string',
									description: 'Can be `enabled` or `disabled`.',
								},
							},
						},
						secret_scanning_delegated_bypass_options: {
							type: 'object',
							description:
								'Feature options for secret scanning delegated bypass. This object is only honored when `security_and_analysis.secret_scanning_delegated_bypass.status` is set to `enabled`. You can send this object in the same request as `secret_scanning_delegated_bypass`, or update just the options in a separate request.',
							properties: {
								reviewers: {
									type: 'array',
									description:
										'The bypass reviewers for secret scanning delegated bypass. If you omit this field, the existing set of reviewers is unchanged.',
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
										},
									},
								},
							},
						},
					},
				},
				has_issues: {
					type: 'boolean',
					description:
						'Either `true` to enable issues for this repository or `false` to disable them.',
				},
				has_projects: {
					type: 'boolean',
					description:
						"Either `true` to enable projects for this repository or `false` to disable them. **Note:** If you're creating a repository in an organization that has disabled repository projects, the default is `false`, and if you pass `true`, the API returns an error.",
				},
				has_wiki: {
					type: 'boolean',
					description:
						'Either `true` to enable the wiki for this repository or `false` to disable it.',
				},
				has_pull_requests: {
					type: 'boolean',
					description:
						'Either `true` to allow pull requests for this repository or `false` to prevent pull requests.',
				},
				pull_request_creation_policy: {
					type: 'string',
					description:
						'The policy that controls who can create pull requests for this repository: `all` or `collaborators_only`.',
					enum: ['all', 'collaborators_only'],
				},
				is_template: {
					type: 'boolean',
					description:
						'Either `true` to make this repo available as a template repository or `false` to prevent it.',
				},
				default_branch: {
					type: 'string',
					description: 'Updates the default branch for this repository.',
				},
				allow_squash_merge: {
					type: 'boolean',
					description:
						'Either `true` to allow squash-merging pull requests, or `false` to prevent squash-merging.',
				},
				allow_merge_commit: {
					type: 'boolean',
					description:
						'Either `true` to allow merging pull requests with a merge commit, or `false` to prevent merging pull requests with merge commits.',
				},
				allow_rebase_merge: {
					type: 'boolean',
					description:
						'Either `true` to allow rebase-merging pull requests, or `false` to prevent rebase-merging.',
				},
				allow_auto_merge: {
					type: 'boolean',
					description:
						'Either `true` to allow auto-merge on pull requests, or `false` to disallow auto-merge.',
				},
				delete_branch_on_merge: {
					type: 'boolean',
					description:
						'Either `true` to allow automatically deleting head branches when pull requests are merged, or `false` to prevent automatic deletion.',
				},
				allow_update_branch: {
					type: 'boolean',
					description:
						'Either `true` to always allow a pull request head branch that is behind its base branch to be updated even if it is not required to be up to date before merging, or false otherwise.',
				},
				use_squash_pr_title_as_default: {
					type: 'boolean',
					description:
						'Either `true` to allow squash-merge commits to use pull request title, or `false` to use commit message. **This property is closing down. Please use `squash_merge_commit_title` instead.**',
				},
				squash_merge_commit_title: {
					type: 'string',
					description:
						"Required when using `squash_merge_commit_message`. The default value for a squash merge commit title: - `PR_TITLE` - default to the pull request's title. - `COMMIT_OR_PR_TITLE` - default to the commit's title (if only one commit) or the pull request's title (when more than one commit).",
					enum: ['PR_TITLE', 'COMMIT_OR_PR_TITLE'],
				},
				squash_merge_commit_message: {
					type: 'string',
					description:
						"The default value for a squash merge commit message: - `PR_BODY` - default to the pull request's body. - `COMMIT_MESSAGES` - default to the branch's commit messages. - `BLANK` - default to a blank commit message.",
					enum: ['PR_BODY', 'COMMIT_MESSAGES', 'BLANK'],
				},
				merge_commit_title: {
					type: 'string',
					description:
						"Required when using `merge_commit_message`. The default value for a merge commit title. - `PR_TITLE` - default to the pull request's title. - `MERGE_MESSAGE` - default to the classic title for a merge message (e.g., Merge pull request #123 from branch-name).",
					enum: ['PR_TITLE', 'MERGE_MESSAGE'],
				},
				merge_commit_message: {
					type: 'string',
					description:
						"The default value for a merge commit message. - `PR_TITLE` - default to the pull request's title. - `PR_BODY` - default to the pull request's body. - `BLANK` - default to a blank commit message.",
					enum: ['PR_BODY', 'PR_TITLE', 'BLANK'],
				},
				archived: {
					type: 'boolean',
					description:
						'Whether to archive this repository. `false` will unarchive a previously archived repository.',
				},
				allow_forking: {
					type: 'boolean',
					description:
						'Either `true` to allow private forks, or `false` to prevent private forks.',
				},
				web_commit_signoff_required: {
					type: 'boolean',
					description:
						'Either `true` to require contributors to sign off on web-based commits, or `false` to not require contributors to sign off on web-based commits.',
				},
			},
			required: ['owner', 'repo'],
		},
		output: { $ref: 'full-repository' },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.updateBranchProtection': () => ({
		id: 'repositories.updateBranchProtection',
		method: 'PUT',
		path: '/repos/{owner}/{repo}/branches/{branch}/protection',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['branch', 'path', 'branch'],
			['required_status_checks', 'body', 'required_status_checks'],
			['enforce_admins', 'body', 'enforce_admins'],
			[
				'required_pull_request_reviews',
				'body',
				'required_pull_request_reviews',
			],
			['restrictions', 'body', 'restrictions'],
			['required_linear_history', 'body', 'required_linear_history'],
			['allow_force_pushes', 'body', 'allow_force_pushes'],
			['allow_deletions', 'body', 'allow_deletions'],
			['block_creations', 'body', 'block_creations'],
			[
				'required_conversation_resolution',
				'body',
				'required_conversation_resolution',
			],
			['lock_branch', 'body', 'lock_branch'],
			['allow_fork_syncing', 'body', 'allow_fork_syncing'],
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
				branch: {
					type: 'string',
					description:
						'The name of the branch. Cannot contain wildcard characters. To use wildcard characters in branch names, use [the GraphQL API](https://docs.github.com/graphql).',
				},
				required_status_checks: {
					type: 'object',
					nullable: true,
					description:
						'Require status checks to pass before merging. Set to `null` to disable.',
					required: ['strict', 'contexts'],
					properties: {
						strict: {
							type: 'boolean',
							description: 'Require branches to be up to date before merging.',
						},
						contexts: {
							type: 'array',
							description:
								'**Closing down notice**: The list of status checks to require in order to merge into this branch. If any of these checks have recently been set by a particular GitHub App, they will be required to come from that app in future for the branch to merge. Use `checks` instead of `contexts` for more fine-grained control.',
							items: { type: 'string' },
						},
						checks: {
							type: 'array',
							description:
								'The list of status checks to require in order to merge into this branch.',
							items: {
								type: 'object',
								required: ['context'],
								properties: {
									context: {
										type: 'string',
										description: 'The name of the required check',
									},
									app_id: {
										type: 'integer',
										description:
											'The ID of the GitHub App that must provide this check. Omit this field to automatically select the GitHub App that has recently provided this check, or any app if it was not set by a GitHub App. Pass -1 to explicitly allow any app to set the status.',
									},
								},
							},
						},
					},
				},
				enforce_admins: {
					type: 'boolean',
					nullable: true,
					description:
						'Enforce all configured restrictions for administrators. Set to `true` to enforce required status checks for repository administrators. Set to `null` to disable.',
				},
				required_pull_request_reviews: {
					type: 'object',
					nullable: true,
					description:
						'Require at least one approving review on a pull request, before merging. Set to `null` to disable.',
					properties: {
						dismissal_restrictions: {
							type: 'object',
							description:
								'Specify which users, teams, and apps can dismiss pull request reviews. Pass an empty `dismissal_restrictions` object to disable. User and team `dismissal_restrictions` are only available for organization-owned repositories. Omit this parameter for personal repositories.',
							properties: {
								users: {
									type: 'array',
									description:
										'The list of user `login`s with dismissal access',
									items: { type: 'string' },
								},
								teams: {
									type: 'array',
									description: 'The list of team `slug`s with dismissal access',
									items: { type: 'string' },
								},
								apps: {
									type: 'array',
									description: 'The list of app `slug`s with dismissal access',
									items: { type: 'string' },
								},
							},
						},
						dismiss_stale_reviews: {
							type: 'boolean',
							description:
								'Set to `true` if you want to automatically dismiss approving reviews when someone pushes a new commit.',
						},
						require_code_owner_reviews: {
							type: 'boolean',
							description:
								'Blocks merging pull requests until [code owners](https://docs.github.com/articles/about-code-owners/) review them.',
						},
						required_approving_review_count: {
							type: 'integer',
							description:
								'Specify the number of reviewers required to approve pull requests. Use a number between 1 and 6 or 0 to not require reviewers.',
						},
						require_last_push_approval: {
							type: 'boolean',
							description:
								'Whether the most recent push must be approved by someone other than the person who pushed it. Default: `false`.',
						},
						bypass_pull_request_allowances: {
							type: 'object',
							description:
								'Allow specific users, teams, or apps to bypass pull request requirements.',
							properties: {
								users: {
									type: 'array',
									description:
										'The list of user `login`s allowed to bypass pull request requirements.',
									items: { type: 'string' },
								},
								teams: {
									type: 'array',
									description:
										'The list of team `slug`s allowed to bypass pull request requirements.',
									items: { type: 'string' },
								},
								apps: {
									type: 'array',
									description:
										'The list of app `slug`s allowed to bypass pull request requirements.',
									items: { type: 'string' },
								},
							},
						},
					},
				},
				restrictions: {
					type: 'object',
					nullable: true,
					description:
						'Restrict who can push to the protected branch. User, app, and team `restrictions` are only available for organization-owned repositories. Set to `null` to disable.',
					required: ['users', 'teams'],
					properties: {
						users: {
							type: 'array',
							description: 'The list of user `login`s with push access',
							items: { type: 'string' },
						},
						teams: {
							type: 'array',
							description: 'The list of team `slug`s with push access',
							items: { type: 'string' },
						},
						apps: {
							type: 'array',
							description: 'The list of app `slug`s with push access',
							items: { type: 'string' },
						},
					},
				},
				required_linear_history: {
					type: 'boolean',
					description:
						'Enforces a linear commit Git history, which prevents anyone from pushing merge commits to a branch. Set to `true` to enforce a linear commit history. Set to `false` to disable a linear commit Git history. Your repository must allow squash merging or rebase merging before you can enable a linear commit history. Default: `false`. For more information, see "[Requiring a linear commit history](https://docs.github.com/github/administering-a-repository/requiring-a-linear-commit-history)" in the GitHub Help documentation.',
				},
				allow_force_pushes: {
					type: 'boolean',
					nullable: true,
					description:
						'Permits force pushes to the protected branch by anyone with write access to the repository. Set to `true` to allow force pushes. Set to `false` or `null` to block force pushes. Default: `false`. For more information, see "[Enabling force pushes to a protected branch](https://docs.github.com/github/administering-a-repository/enabling-force-pushes-to-a-protected-branch)" in the GitHub Help documentation."',
				},
				allow_deletions: {
					type: 'boolean',
					description:
						'Allows deletion of the protected branch by anyone with write access to the repository. Set to `false` to prevent deletion of the protected branch. Default: `false`. For more information, see "[Enabling force pushes to a protected branch](https://docs.github.com/github/administering-a-repository/enabling-force-pushes-to-a-protected-branch)" in the GitHub Help documentation.',
				},
				block_creations: {
					type: 'boolean',
					description:
						'If set to `true`, the `restrictions` branch protection settings which limits who can push will also block pushes which create new branches, unless the push is initiated by a user, team, or app which has the ability to push. Set to `true` to restrict new branch creation. Default: `false`.',
				},
				required_conversation_resolution: {
					type: 'boolean',
					description:
						'Requires all conversations on code to be resolved before a pull request can be merged into a branch that matches this rule. Set to `false` to disable. Default: `false`.',
				},
				lock_branch: {
					type: 'boolean',
					description:
						'Whether to set the branch as read-only. If this is true, users will not be able to push to the branch. Default: `false`.',
				},
				allow_fork_syncing: {
					type: 'boolean',
					description:
						'Whether users can pull changes from upstream when the branch is locked. Set to `true` to allow fork syncing. Set to `false` to prevent fork syncing. Default: `false`.',
				},
			},
			required: [
				'branch',
				'enforce_admins',
				'owner',
				'repo',
				'required_pull_request_reviews',
				'required_status_checks',
				'restrictions',
			],
		},
		output: { $ref: 'protected-branch' },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.updateCommitComment': () => ({
		id: 'repositories.updateCommitComment',
		method: 'PATCH',
		path: '/repos/{owner}/{repo}/comments/{comment_id}',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['comment_id', 'path', 'comment_id'],
			['body', 'body', 'body'],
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
				comment_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the comment.',
				},
				body: { type: 'string', description: 'The contents of the comment' },
			},
			required: ['body', 'comment_id', 'owner', 'repo'],
		},
		output: { $ref: 'commit-comment' },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.updateDeploymentBranchPolicy': () => ({
		id: 'repositories.updateDeploymentBranchPolicy',
		method: 'PUT',
		path: '/repos/{owner}/{repo}/environments/{environment_name}/deployment-branch-policies/{branch_policy_id}',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['environment_name', 'path', 'environment_name'],
			['branch_policy_id', 'path', 'branch_policy_id'],
			['name', 'body', 'name'],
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
				environment_name: {
					type: 'string',
					description:
						'The name of the environment, as it is (`staging/eu`): the plugin encodes it.',
				},
				branch_policy_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the branch policy.',
				},
				name: {
					type: 'string',
					description:
						'The name pattern that branches must match in order to deploy to the environment. Wildcard characters will not match `/`. For example, to match branches that begin with `release/` and contain an additional single slash, use `release/*/*`. For more information about pattern matching syntax, see the [Ruby File.fnmatch documentation](https://ruby-doc.org/core-2.5.1/File.html#method-c-fnmatch).',
				},
			},
			required: [
				'branch_policy_id',
				'environment_name',
				'name',
				'owner',
				'repo',
			],
		},
		output: { $ref: 'deployment-branch-policy' },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.updateInformationAboutPagesSite': () => ({
		id: 'repositories.updateInformationAboutPagesSite',
		method: 'PUT',
		path: '/repos/{owner}/{repo}/pages',
		request: 'json',
		response: 'empty',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['cname', 'body', 'cname'],
			['https_enforced', 'body', 'https_enforced'],
			['build_type', 'body', 'build_type'],
			['source', 'body', 'source'],
			['public', 'body', 'public'],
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
				cname: {
					type: 'string',
					nullable: true,
					description:
						'Specify a custom domain for the repository. Sending a `null` value will remove the custom domain. For more about custom domains, see "[Using a custom domain with GitHub Pages](https://docs.github.com/pages/configuring-a-custom-domain-for-your-github-pages-site)."',
				},
				https_enforced: {
					type: 'boolean',
					description:
						'Specify whether HTTPS should be enforced for the repository.',
				},
				build_type: {
					type: 'string',
					description:
						'The process by which the GitHub Pages site will be built. `workflow` means that the site is built by a custom GitHub Actions workflow. `legacy` means that the site is built by GitHub when changes are pushed to a specific branch.',
					enum: ['legacy', 'workflow'],
				},
				source: {
					anyOf: [
						{
							type: 'string',
							description:
								'Update the source for the repository. Must include the branch name, and may optionally specify the subdirectory `/docs`. Possible values are `"gh-pages"`, `"master"`, and `"master /docs"`.',
							enum: ['gh-pages', 'master', 'master /docs'],
						},
						{
							type: 'object',
							description:
								'Update the source for the repository. Must include the branch name and path.',
							required: ['branch', 'path'],
							properties: {
								branch: {
									type: 'string',
									description:
										"The repository branch used to publish your site's source files.",
								},
								path: {
									type: 'string',
									description:
										'The repository directory that includes the source files for the Pages site. Allowed paths are `/` or `/docs`.',
									enum: ['/', '/docs'],
								},
							},
						},
					],
				},
				public: {
					description:
						'Not described in the REST description; GitHub checks its value.',
				},
			},
			required: ['owner', 'repo'],
		},
		empty: true,
		bodyAlternatives: [
			['build_type'],
			['source'],
			['cname'],
			['public'],
			['https_enforced'],
		],
	}),
	'repositories.updateInvitation': () => ({
		id: 'repositories.updateInvitation',
		method: 'PATCH',
		path: '/repos/{owner}/{repo}/invitations/{invitation_id}',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['invitation_id', 'path', 'invitation_id'],
			['permissions', 'body', 'permissions'],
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
				invitation_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the invitation.',
				},
				permissions: {
					type: 'string',
					description:
						'The permissions that the associated user will have on the repository. Valid values are `read`, `write`, `maintain`, `triage`, `moderate`, and `admin`.',
					enum: ['read', 'write', 'maintain', 'triage', 'moderate', 'admin'],
				},
			},
			required: ['invitation_id', 'owner', 'repo'],
		},
		output: { $ref: 'repository-invitation' },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.updateOrgRuleset': () => ({
		id: 'repositories.updateOrgRuleset',
		method: 'PUT',
		path: '/orgs/{org}/rulesets/{ruleset_id}',
		request: 'json',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['ruleset_id', 'path', 'ruleset_id'],
			['name', 'body', 'name'],
			['target', 'body', 'target'],
			['enforcement', 'body', 'enforcement'],
			['bypass_actors', 'body', 'bypass_actors'],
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
				ruleset_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The ID of the ruleset.',
				},
				name: { type: 'string', description: 'The name of the ruleset.' },
				target: {
					type: 'string',
					description: 'The target of the ruleset',
					enum: ['branch', 'tag', 'push', 'repository'],
				},
				enforcement: { $ref: 'repository-rule-enforcement' },
				bypass_actors: {
					type: 'array',
					description: 'The actors that can bypass the rules in this ruleset',
					items: { $ref: 'repository-ruleset-bypass-actor' },
				},
				conditions: { $ref: 'org-ruleset-conditions' },
				rules: {
					type: 'array',
					description: 'An array of rules within the ruleset.',
					items: { $ref: 'org-rules' },
				},
			},
			required: ['org', 'ruleset_id'],
		},
		output: { $ref: 'repository-ruleset' },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.updatePullRequestReviewProtection': () => ({
		id: 'repositories.updatePullRequestReviewProtection',
		method: 'PATCH',
		path: '/repos/{owner}/{repo}/branches/{branch}/protection/required_pull_request_reviews',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['branch', 'path', 'branch'],
			['dismissal_restrictions', 'body', 'dismissal_restrictions'],
			['dismiss_stale_reviews', 'body', 'dismiss_stale_reviews'],
			['require_code_owner_reviews', 'body', 'require_code_owner_reviews'],
			[
				'required_approving_review_count',
				'body',
				'required_approving_review_count',
			],
			['require_last_push_approval', 'body', 'require_last_push_approval'],
			[
				'bypass_pull_request_allowances',
				'body',
				'bypass_pull_request_allowances',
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
				branch: {
					type: 'string',
					description:
						'The name of the branch. Cannot contain wildcard characters. To use wildcard characters in branch names, use [the GraphQL API](https://docs.github.com/graphql).',
				},
				dismissal_restrictions: {
					type: 'object',
					description:
						'Specify which users, teams, and apps can dismiss pull request reviews. Pass an empty `dismissal_restrictions` object to disable. User and team `dismissal_restrictions` are only available for organization-owned repositories. Omit this parameter for personal repositories.',
					properties: {
						users: {
							type: 'array',
							description: 'The list of user `login`s with dismissal access',
							items: { type: 'string' },
						},
						teams: {
							type: 'array',
							description: 'The list of team `slug`s with dismissal access',
							items: { type: 'string' },
						},
						apps: {
							type: 'array',
							description: 'The list of app `slug`s with dismissal access',
							items: { type: 'string' },
						},
					},
				},
				dismiss_stale_reviews: {
					type: 'boolean',
					description:
						'Set to `true` if you want to automatically dismiss approving reviews when someone pushes a new commit.',
				},
				require_code_owner_reviews: {
					type: 'boolean',
					description:
						'Blocks merging pull requests until [code owners](https://docs.github.com/articles/about-code-owners/) have reviewed.',
				},
				required_approving_review_count: {
					type: 'integer',
					description:
						'Specifies the number of reviewers required to approve pull requests. Use a number between 1 and 6 or 0 to not require reviewers.',
				},
				require_last_push_approval: {
					type: 'boolean',
					description:
						'Whether the most recent push must be approved by someone other than the person who pushed it. Default: `false`',
				},
				bypass_pull_request_allowances: {
					type: 'object',
					description:
						'Allow specific users, teams, or apps to bypass pull request requirements.',
					properties: {
						users: {
							type: 'array',
							description:
								'The list of user `login`s allowed to bypass pull request requirements.',
							items: { type: 'string' },
						},
						teams: {
							type: 'array',
							description:
								'The list of team `slug`s allowed to bypass pull request requirements.',
							items: { type: 'string' },
						},
						apps: {
							type: 'array',
							description:
								'The list of app `slug`s allowed to bypass pull request requirements.',
							items: { type: 'string' },
						},
					},
				},
			},
			required: ['branch', 'owner', 'repo'],
		},
		output: { $ref: 'protected-branch-pull-request-review' },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.updateReleaseAsset': () => ({
		id: 'repositories.updateReleaseAsset',
		method: 'PATCH',
		path: '/repos/{owner}/{repo}/releases/assets/{asset_id}',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['asset_id', 'path', 'asset_id'],
			['name', 'body', 'name'],
			['label', 'body', 'label'],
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
				asset_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the asset.',
				},
				name: { type: 'string', description: 'The file name of the asset.' },
				label: {
					type: 'string',
					description:
						'An alternate short description of the asset. Used in place of the filename.',
				},
				state: { type: 'string' },
			},
			required: ['asset_id', 'owner', 'repo'],
		},
		output: { $ref: 'release-asset' },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.updateRepoRuleset': () => ({
		id: 'repositories.updateRepoRuleset',
		method: 'PUT',
		path: '/repos/{owner}/{repo}/rulesets/{ruleset_id}',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['ruleset_id', 'path', 'ruleset_id'],
			['name', 'body', 'name'],
			['target', 'body', 'target'],
			['enforcement', 'body', 'enforcement'],
			['bypass_actors', 'body', 'bypass_actors'],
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
				ruleset_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The ID of the ruleset.',
				},
				name: { type: 'string', description: 'The name of the ruleset.' },
				target: {
					type: 'string',
					description: 'The target of the ruleset',
					enum: ['branch', 'tag', 'push'],
				},
				enforcement: { $ref: 'repository-rule-enforcement' },
				bypass_actors: {
					type: 'array',
					description: 'The actors that can bypass the rules in this ruleset',
					items: { $ref: 'repository-ruleset-bypass-actor' },
				},
				conditions: { $ref: 'repository-ruleset-conditions' },
				rules: {
					type: 'array',
					description: 'An array of rules within the ruleset.',
					items: { $ref: 'repository-rule' },
				},
			},
			required: ['owner', 'repo', 'ruleset_id'],
		},
		output: { $ref: 'repository-ruleset' },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.updateStatusCheckProtection': () => ({
		id: 'repositories.updateStatusCheckProtection',
		method: 'PATCH',
		path: '/repos/{owner}/{repo}/branches/{branch}/protection/required_status_checks',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['branch', 'path', 'branch'],
			['strict', 'body', 'strict'],
			['contexts', 'body', 'contexts'],
			['checks', 'body', 'checks'],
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
				branch: {
					type: 'string',
					description:
						'The name of the branch. Cannot contain wildcard characters. To use wildcard characters in branch names, use [the GraphQL API](https://docs.github.com/graphql).',
				},
				strict: {
					type: 'boolean',
					description: 'Require branches to be up to date before merging.',
				},
				contexts: {
					type: 'array',
					description:
						'**Closing down notice**: The list of status checks to require in order to merge into this branch. If any of these checks have recently been set by a particular GitHub App, they will be required to come from that app in future for the branch to merge. Use `checks` instead of `contexts` for more fine-grained control.',
					items: { type: 'string' },
				},
				checks: {
					type: 'array',
					description:
						'The list of status checks to require in order to merge into this branch.',
					items: {
						type: 'object',
						required: ['context'],
						properties: {
							context: {
								type: 'string',
								description: 'The name of the required check',
							},
							app_id: {
								type: 'integer',
								description:
									'The ID of the GitHub App that must provide this check. Omit this field to automatically select the GitHub App that has recently provided this check, or any app if it was not set by a GitHub App. Pass -1 to explicitly allow any app to set the status.',
							},
						},
					},
				},
			},
			required: ['branch', 'owner', 'repo'],
		},
		output: { $ref: 'status-check-policy' },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.updateWebhook': () => ({
		id: 'repositories.updateWebhook',
		method: 'PATCH',
		path: '/repos/{owner}/{repo}/hooks/{hook_id}',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['hook_id', 'path', 'hook_id'],
			['config', 'body', 'config'],
			['events', 'body', 'events'],
			['add_events', 'body', 'add_events'],
			['remove_events', 'body', 'remove_events'],
			['active', 'body', 'active'],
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
				hook_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description:
						'The unique identifier of the hook. You can find this value in the `X-GitHub-Hook-ID` header of a webhook delivery.',
				},
				config: { $ref: 'webhook-config' },
				events: {
					type: 'array',
					description:
						'Determines what [events](https://docs.github.com/webhooks/event-payloads) the hook is triggered for. This replaces the entire array of events.',
					items: { type: 'string' },
				},
				add_events: {
					type: 'array',
					description:
						'Determines a list of events to be added to the list of events that the Hook triggers for.',
					items: { type: 'string' },
				},
				remove_events: {
					type: 'array',
					description:
						'Determines a list of events to be removed from the list of events that the Hook triggers for.',
					items: { type: 'string' },
				},
				active: {
					type: 'boolean',
					description:
						'Determines if notifications are sent when the webhook is triggered. Set to `true` to send notifications.',
				},
			},
			required: ['hook_id', 'owner', 'repo'],
		},
		output: { $ref: 'hook' },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.updateWebhookConfigForRepo': () => ({
		id: 'repositories.updateWebhookConfigForRepo',
		method: 'PATCH',
		path: '/repos/{owner}/{repo}/hooks/{hook_id}/config',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['hook_id', 'path', 'hook_id'],
			['url', 'body', 'url'],
			['content_type', 'body', 'content_type'],
			['secret', 'body', 'secret'],
			['insecure_ssl', 'body', 'insecure_ssl'],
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
				hook_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description:
						'The unique identifier of the hook. You can find this value in the `X-GitHub-Hook-ID` header of a webhook delivery.',
				},
				url: { $ref: 'webhook-config-url' },
				content_type: { $ref: 'webhook-config-content-type' },
				secret: { $ref: 'webhook-config-secret' },
				insecure_ssl: { $ref: 'webhook-config-insecure-ssl' },
			},
			required: ['hook_id', 'owner', 'repo'],
		},
		output: { $ref: 'webhook-config' },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.uploadReleaseAsset': () => ({
		id: 'repositories.uploadReleaseAsset',
		method: 'POST',
		path: '/repos/{owner}/{repo}/releases/{release_id}/assets',
		host: 'https://uploads.github.com',
		request: 'binary',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['release_id', 'path', 'release_id'],
			['name', 'query', 'name'],
			['label', 'query', 'label'],
			['file', 'raw', ''],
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
				release_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the release.',
				},
				name: { type: 'string' },
				label: { type: 'string' },
				file: {
					format: 'binary',
					description:
						'The file to upload: a URL, a base64 string with a filename, or a path the host can read.',
				},
			},
			required: ['file', 'name', 'owner', 'release_id', 'repo'],
		},
		output: { $ref: 'release-asset' },
		empty: false,
		bodyAlternatives: [],
	}),
	'search.code': () => ({
		id: 'search.code',
		method: 'GET',
		path: '/search/code',
		request: 'none',
		response: 'json',
		fields: [
			['q', 'query', 'q'],
			['sort', 'query', 'sort'],
			['order', 'query', 'order'],
			['per_page', 'query', 'per_page'],
			['page', 'query', 'page'],
		],
		input: {
			type: 'object',
			properties: {
				q: {
					type: 'string',
					description:
						'The query contains one or more search keywords and qualifiers. Qualifiers allow you to limit your search to specific areas of GitHub. The REST API supports the same qualifiers as the web interface for GitHub. To learn more about the format of the query, see [Constructing a search query](https://docs.github.com/rest/search/search#constructing-a-search-query). See "[Searching code](https://docs.github.com/search-github/searching-on-github/searching-code)" for a detailed list of qualifiers.',
				},
				sort: {
					type: 'string',
					enum: ['indexed'],
					description:
						'**This field is closing down.** Sorts the results of your query. Can only be `indexed`, which indicates how recently a file has been indexed by the GitHub search infrastructure. Default: [best match](https://docs.github.com/rest/search/search#ranking-search-results)',
				},
				order: {
					type: 'string',
					enum: ['desc', 'asc'],
					description:
						'**This field is closing down.** Determines whether the first search result returned is the highest number of matches (`desc`) or lowest number of matches (`asc`). This parameter is ignored unless you provide `sort`.',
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
			required: ['q'],
		},
		output: {
			type: 'object',
			required: ['total_count', 'incomplete_results', 'items'],
			properties: {
				total_count: { type: 'integer' },
				incomplete_results: { type: 'boolean' },
				items: { type: 'array', items: { $ref: 'code-search-result-item' } },
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'search.commits': () => ({
		id: 'search.commits',
		method: 'GET',
		path: '/search/commits',
		request: 'none',
		response: 'json',
		fields: [
			['q', 'query', 'q'],
			['sort', 'query', 'sort'],
			['order', 'query', 'order'],
			['per_page', 'query', 'per_page'],
			['page', 'query', 'page'],
		],
		input: {
			type: 'object',
			properties: {
				q: {
					type: 'string',
					description:
						'The query contains one or more search keywords and qualifiers. Qualifiers allow you to limit your search to specific areas of GitHub. The REST API supports the same qualifiers as the web interface for GitHub. To learn more about the format of the query, see [Constructing a search query](https://docs.github.com/rest/search/search#constructing-a-search-query). See "[Searching commits](https://docs.github.com/search-github/searching-on-github/searching-commits)" for a detailed list of qualifiers.',
				},
				sort: {
					type: 'string',
					enum: ['author-date', 'committer-date'],
					description:
						'Sorts the results of your query by `author-date` or `committer-date`. Default: [best match](https://docs.github.com/rest/search/search#ranking-search-results)',
				},
				order: {
					type: 'string',
					enum: ['desc', 'asc'],
					description:
						'Determines whether the first search result returned is the highest number of matches (`desc`) or lowest number of matches (`asc`). This parameter is ignored unless you provide `sort`.',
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
			required: ['q'],
		},
		output: {
			type: 'object',
			required: ['total_count', 'incomplete_results', 'items'],
			properties: {
				total_count: { type: 'integer' },
				incomplete_results: { type: 'boolean' },
				items: { type: 'array', items: { $ref: 'commit-search-result-item' } },
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
};
