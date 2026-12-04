// Generated from github/rest-api-description@cc4c0f2eadf3 (2022-11-28). Run the GitHub generator to update.
// Entries are GithubOperation values; manifest.ts reads them.
export const operationData8: Record<string, () => unknown> = {
	'dependabot.getRepoSecret': () => ({
		id: 'dependabot.getRepoSecret',
		method: 'GET',
		path: '/repos/{owner}/{repo}/dependabot/secrets/{secret_name}',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['secret_name', 'path', 'secret_name'],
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
				secret_name: { type: 'string', description: 'The name of the secret.' },
			},
			required: ['owner', 'repo', 'secret_name'],
		},
		output: { $ref: 'dependabot-secret' },
		empty: false,
		bodyAlternatives: [],
	}),
	'dependabot.getRepositoryRunnerSettings': () => ({
		id: 'dependabot.getRepositoryRunnerSettings',
		method: 'GET',
		path: '/repos/{owner}/{repo}/dependabot/runner-settings',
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
		output: { $ref: 'dependabot-runner-settings' },
		empty: false,
		bodyAlternatives: [],
	}),
	'dependabot.listAlertsForEnterprise': () => ({
		id: 'dependabot.listAlertsForEnterprise',
		method: 'GET',
		path: '/enterprises/{enterprise}/dependabot/alerts',
		request: 'none',
		response: 'json',
		fields: [
			['enterprise', 'path', 'enterprise'],
			['classification', 'query', 'classification'],
			['state', 'query', 'state'],
			['severity', 'query', 'severity'],
			['ecosystem', 'query', 'ecosystem'],
			['package', 'query', 'package'],
			['epss_percentage', 'query', 'epss_percentage'],
			['has', 'query', 'has'],
			['assignee', 'query', 'assignee'],
			['scope', 'query', 'scope'],
			['relationship', 'query', 'relationship'],
			['sort', 'query', 'sort'],
			['direction', 'query', 'direction'],
			['before', 'query', 'before'],
			['after', 'query', 'after'],
			['per_page', 'query', 'per_page'],
		],
		input: {
			type: 'object',
			properties: {
				enterprise: {
					type: 'string',
					description: 'The slug version of the enterprise name.',
				},
				classification: {
					type: 'string',
					description:
						'A comma-separated list of vulnerability classifications. If specified, only alerts for vulnerabilities with these classifications will be returned. Can be: `malware`, `general`',
				},
				state: {
					type: 'string',
					description:
						'A comma-separated list of states. If specified, only alerts with these states will be returned. Can be: `auto_dismissed`, `dismissed`, `fixed`, `open`',
				},
				severity: {
					type: 'string',
					description:
						'A comma-separated list of severities. If specified, only alerts with these severities will be returned. Can be: `low`, `medium`, `high`, `critical`',
				},
				ecosystem: {
					type: 'string',
					description:
						'A comma-separated list of ecosystems. If specified, only alerts for these ecosystems will be returned. Can be: `composer`, `go`, `maven`, `npm`, `nuget`, `pip`, `pub`, `rubygems`, `rust`',
				},
				package: {
					type: 'string',
					description:
						'A comma-separated list of package names. If specified, only alerts for these packages will be returned.',
				},
				epss_percentage: {
					type: 'string',
					description:
						'CVE Exploit Prediction Scoring System (EPSS) percentage. Can be specified as: - An exact number (`n`) - Comparators such as `>n`, `=n`, `<=n` - A range like `n..n`, where `n` is a number from 0.0 to 1.0 Filters the list of alerts based on EPSS percentages. If specified, only alerts with the provided EPSS percentages will be returned.',
				},
				has: {
					oneOf: [
						{ type: 'string' },
						{ type: 'array', items: { type: 'string', enum: ['patch'] } },
					],
					description:
						'Filters the list of alerts based on whether the alert has the given value. If specified, only alerts meeting this criterion will be returned. Multiple `has` filters can be passed to filter for alerts that have all of the values. Currently, only `patch` is supported.',
				},
				assignee: {
					type: 'string',
					description:
						'Filter alerts by assignees. Provide a comma-separated list of user handles (e.g., `octocat` or `octocat,hubot`) to return alerts assigned to any of the specified users. Use `*` to list alerts with at least one assignee or `none` to list alerts with no assignees.',
				},
				scope: {
					type: 'string',
					enum: ['development', 'runtime'],
					description:
						'The scope of the vulnerable dependency. If specified, only alerts with this scope will be returned.',
				},
				relationship: {
					type: 'string',
					description:
						'A comma-separated list of relationships of the vulnerable dependency to your project. If specified, only alerts with these relationships will be returned. > [!NOTE] > We are rolling out support for dependency relationship across ecosystems. This value will be "unknown" for all dependencies in unsupported ecosystems.',
				},
				sort: {
					type: 'string',
					enum: ['created', 'updated', 'epss_percentage'],
					description:
						"The property by which to sort the results. `created` means when the alert was created. `updated` means when the alert's state last changed. `epss_percentage` sorts alerts by the Exploit Prediction Scoring System (EPSS) percentage.",
				},
				direction: {
					type: 'string',
					enum: ['asc', 'desc'],
					description: 'The direction to sort the results by.',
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
				per_page: {
					type: 'integer',
					description:
						'The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
				},
			},
			required: ['enterprise'],
		},
		output: {
			type: 'array',
			items: { $ref: 'dependabot-alert-with-repository' },
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'dependabot.listAlertsForOrg': () => ({
		id: 'dependabot.listAlertsForOrg',
		method: 'GET',
		path: '/orgs/{org}/dependabot/alerts',
		request: 'none',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['classification', 'query', 'classification'],
			['state', 'query', 'state'],
			['severity', 'query', 'severity'],
			['ecosystem', 'query', 'ecosystem'],
			['package', 'query', 'package'],
			['epss_percentage', 'query', 'epss_percentage'],
			['artifact_registry_url', 'query', 'artifact_registry_url'],
			['artifact_registry', 'query', 'artifact_registry'],
			['has', 'query', 'has'],
			['assignee', 'query', 'assignee'],
			['runtime_risk', 'query', 'runtime_risk'],
			['scope', 'query', 'scope'],
			['relationship', 'query', 'relationship'],
			['sort', 'query', 'sort'],
			['direction', 'query', 'direction'],
			['before', 'query', 'before'],
			['after', 'query', 'after'],
			['per_page', 'query', 'per_page'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				classification: {
					type: 'string',
					description:
						'A comma-separated list of vulnerability classifications. If specified, only alerts for vulnerabilities with these classifications will be returned. Can be: `malware`, `general`',
				},
				state: {
					type: 'string',
					description:
						'A comma-separated list of states. If specified, only alerts with these states will be returned. Can be: `auto_dismissed`, `dismissed`, `fixed`, `open`',
				},
				severity: {
					type: 'string',
					description:
						'A comma-separated list of severities. If specified, only alerts with these severities will be returned. Can be: `low`, `medium`, `high`, `critical`',
				},
				ecosystem: {
					type: 'string',
					description:
						'A comma-separated list of ecosystems. If specified, only alerts for these ecosystems will be returned. Can be: `composer`, `go`, `maven`, `npm`, `nuget`, `pip`, `pub`, `rubygems`, `rust`',
				},
				package: {
					type: 'string',
					description:
						'A comma-separated list of package names. If specified, only alerts for these packages will be returned.',
				},
				epss_percentage: {
					type: 'string',
					description:
						'CVE Exploit Prediction Scoring System (EPSS) percentage. Can be specified as: - An exact number (`n`) - Comparators such as `>n`, `=n`, `<=n` - A range like `n..n`, where `n` is a number from 0.0 to 1.0 Filters the list of alerts based on EPSS percentages. If specified, only alerts with the provided EPSS percentages will be returned.',
				},
				artifact_registry_url: {
					type: 'string',
					description:
						'A comma-separated list of artifact registry URLs. If specified, only alerts for repositories with storage records matching these URLs will be returned.',
				},
				artifact_registry: {
					type: 'string',
					description:
						'A comma-separated list of Artifact Registry name strings. If specified, only alerts for repositories with storage records matching these registries will be returned. Can be: `jfrog-artifactory`',
				},
				has: {
					oneOf: [
						{ type: 'string' },
						{
							type: 'array',
							items: { type: 'string', enum: ['patch', 'deployment'] },
						},
					],
					description:
						'Filters the list of alerts based on whether the alert has the given value. If specified, only alerts meeting this criterion will be returned. Multiple `has` filters can be passed to filter for alerts that have all of the values.',
				},
				assignee: {
					type: 'string',
					description:
						'Filter alerts by assignees. Provide a comma-separated list of user handles (e.g., `octocat` or `octocat,hubot`) to return alerts assigned to any of the specified users. Use `*` to list alerts with at least one assignee or `none` to list alerts with no assignees.',
				},
				runtime_risk: {
					type: 'string',
					description:
						'A comma-separated list of runtime risk strings. If specified, only alerts for repositories with deployment records matching these risks will be returned. Can be: `critical-resource`, `internet-exposed`, `sensitive-data`, `lateral-movement`',
				},
				scope: {
					type: 'string',
					enum: ['development', 'runtime'],
					description:
						'The scope of the vulnerable dependency. If specified, only alerts with this scope will be returned.',
				},
				relationship: {
					type: 'string',
					description:
						'A comma-separated list of relationships of the vulnerable dependency to your project. If specified, only alerts with these relationships will be returned. > [!NOTE] > We are rolling out support for dependency relationship across ecosystems. This value will be "unknown" for all dependencies in unsupported ecosystems.',
				},
				sort: {
					type: 'string',
					enum: ['created', 'updated', 'epss_percentage'],
					description:
						"The property by which to sort the results. `created` means when the alert was created. `updated` means when the alert's state last changed. `epss_percentage` sorts alerts by the Exploit Prediction Scoring System (EPSS) percentage.",
				},
				direction: {
					type: 'string',
					enum: ['asc', 'desc'],
					description: 'The direction to sort the results by.',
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
				per_page: {
					type: 'integer',
					description:
						'The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
				},
			},
			required: ['org'],
		},
		output: {
			type: 'array',
			items: { $ref: 'dependabot-alert-with-repository' },
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'dependabot.listAlertsForRepo': () => ({
		id: 'dependabot.listAlertsForRepo',
		method: 'GET',
		path: '/repos/{owner}/{repo}/dependabot/alerts',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['classification', 'query', 'classification'],
			['state', 'query', 'state'],
			['severity', 'query', 'severity'],
			['ecosystem', 'query', 'ecosystem'],
			['package', 'query', 'package'],
			['manifest', 'query', 'manifest'],
			['epss_percentage', 'query', 'epss_percentage'],
			['has', 'query', 'has'],
			['assignee', 'query', 'assignee'],
			['scope', 'query', 'scope'],
			['relationship', 'query', 'relationship'],
			['sort', 'query', 'sort'],
			['direction', 'query', 'direction'],
			['before', 'query', 'before'],
			['after', 'query', 'after'],
			['per_page', 'query', 'per_page'],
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
				classification: {
					type: 'string',
					description:
						'A comma-separated list of vulnerability classifications. If specified, only alerts for vulnerabilities with these classifications will be returned. Can be: `malware`, `general`',
				},
				state: {
					type: 'string',
					description:
						'A comma-separated list of states. If specified, only alerts with these states will be returned. Can be: `auto_dismissed`, `dismissed`, `fixed`, `open`',
				},
				severity: {
					type: 'string',
					description:
						'A comma-separated list of severities. If specified, only alerts with these severities will be returned. Can be: `low`, `medium`, `high`, `critical`',
				},
				ecosystem: {
					type: 'string',
					description:
						'A comma-separated list of ecosystems. If specified, only alerts for these ecosystems will be returned. Can be: `composer`, `go`, `maven`, `npm`, `nuget`, `pip`, `pub`, `rubygems`, `rust`',
				},
				package: {
					type: 'string',
					description:
						'A comma-separated list of package names. If specified, only alerts for these packages will be returned.',
				},
				manifest: {
					type: 'string',
					description:
						'A comma-separated list of full manifest paths. If specified, only alerts for these manifests will be returned.',
				},
				epss_percentage: {
					type: 'string',
					description:
						'CVE Exploit Prediction Scoring System (EPSS) percentage. Can be specified as: - An exact number (`n`) - Comparators such as `>n`, `=n`, `<=n` - A range like `n..n`, where `n` is a number from 0.0 to 1.0 Filters the list of alerts based on EPSS percentages. If specified, only alerts with the provided EPSS percentages will be returned.',
				},
				has: {
					oneOf: [
						{ type: 'string' },
						{ type: 'array', items: { type: 'string', enum: ['patch'] } },
					],
					description:
						'Filters the list of alerts based on whether the alert has the given value. If specified, only alerts meeting this criterion will be returned. Multiple `has` filters can be passed to filter for alerts that have all of the values. Currently, only `patch` is supported.',
				},
				assignee: {
					type: 'string',
					description:
						'Filter alerts by assignees. Provide a comma-separated list of user handles (e.g., `octocat` or `octocat,hubot`) to return alerts assigned to any of the specified users. Use `*` to list alerts with at least one assignee or `none` to list alerts with no assignees.',
				},
				scope: {
					type: 'string',
					enum: ['development', 'runtime'],
					description:
						'The scope of the vulnerable dependency. If specified, only alerts with this scope will be returned.',
				},
				relationship: {
					type: 'string',
					description:
						'A comma-separated list of relationships of the vulnerable dependency to your project. If specified, only alerts with these relationships will be returned. > [!NOTE] > We are rolling out support for dependency relationship across ecosystems. This value will be "unknown" for all dependencies in unsupported ecosystems.',
				},
				sort: {
					type: 'string',
					enum: ['created', 'updated', 'epss_percentage'],
					description:
						"The property by which to sort the results. `created` means when the alert was created. `updated` means when the alert's state last changed. `epss_percentage` sorts alerts by the Exploit Prediction Scoring System (EPSS) percentage.",
				},
				direction: {
					type: 'string',
					enum: ['asc', 'desc'],
					description: 'The direction to sort the results by.',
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
				per_page: {
					type: 'integer',
					description:
						'The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
				},
			},
			required: ['owner', 'repo'],
		},
		output: { type: 'array', items: { $ref: 'dependabot-alert' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'dependabot.listOrgSecrets': () => ({
		id: 'dependabot.listOrgSecrets',
		method: 'GET',
		path: '/orgs/{org}/dependabot/secrets',
		request: 'none',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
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
		output: {
			type: 'object',
			required: ['total_count', 'secrets'],
			properties: {
				total_count: { type: 'integer' },
				secrets: {
					type: 'array',
					items: { $ref: 'organization-dependabot-secret' },
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'dependabot.listRepoSecrets': () => ({
		id: 'dependabot.listRepoSecrets',
		method: 'GET',
		path: '/repos/{owner}/{repo}/dependabot/secrets',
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
		output: {
			type: 'object',
			required: ['total_count', 'secrets'],
			properties: {
				total_count: { type: 'integer' },
				secrets: { type: 'array', items: { $ref: 'dependabot-secret' } },
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'dependabot.listSelectedReposForOrgSecret': () => ({
		id: 'dependabot.listSelectedReposForOrgSecret',
		method: 'GET',
		path: '/orgs/{org}/dependabot/secrets/{secret_name}/repositories',
		request: 'none',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['secret_name', 'path', 'secret_name'],
			['page', 'query', 'page'],
			['per_page', 'query', 'per_page'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				secret_name: { type: 'string', description: 'The name of the secret.' },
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
			required: ['org', 'secret_name'],
		},
		output: {
			type: 'object',
			required: ['total_count', 'repositories'],
			properties: {
				total_count: { type: 'integer' },
				repositories: { type: 'array', items: { $ref: 'minimal-repository' } },
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'dependabot.removeSelectedRepoFromOrgSecret': () => ({
		id: 'dependabot.removeSelectedRepoFromOrgSecret',
		method: 'DELETE',
		path: '/orgs/{org}/dependabot/secrets/{secret_name}/repositories/{repository_id}',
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
	'dependabot.repositoryAccessForEnterprise': () => ({
		id: 'dependabot.repositoryAccessForEnterprise',
		method: 'GET',
		path: '/enterprises/{enterprise}/dependabot/repository-access',
		request: 'none',
		response: 'json',
		fields: [
			['enterprise', 'path', 'enterprise'],
			['page', 'query', 'page'],
			['per_page', 'query', 'per_page'],
		],
		input: {
			type: 'object',
			properties: {
				enterprise: {
					type: 'string',
					description: 'The slug version of the enterprise name.',
				},
				page: {
					type: 'integer',
					minimum: 1,
					description: 'The page number of results to fetch.',
				},
				per_page: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description: 'Number of results per page.',
				},
			},
			required: ['enterprise'],
		},
		output: { $ref: 'dependabot-repository-access-details' },
		empty: false,
		bodyAlternatives: [],
	}),
	'dependabot.repositoryAccessForOrg': () => ({
		id: 'dependabot.repositoryAccessForOrg',
		method: 'GET',
		path: '/orgs/{org}/dependabot/repository-access',
		request: 'none',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['page', 'query', 'page'],
			['per_page', 'query', 'per_page'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				page: {
					type: 'integer',
					minimum: 1,
					description: 'The page number of results to fetch.',
				},
				per_page: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description: 'Number of results per page.',
				},
			},
			required: ['org'],
		},
		output: { $ref: 'dependabot-repository-access-details' },
		empty: false,
		bodyAlternatives: [],
	}),
	'dependabot.setRepositoryAccessDefaultLevel': () => ({
		id: 'dependabot.setRepositoryAccessDefaultLevel',
		method: 'PUT',
		path: '/orgs/{org}/dependabot/repository-access/default-level',
		request: 'json',
		response: 'empty',
		fields: [
			['org', 'path', 'org'],
			['default_level', 'body', 'default_level'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				default_level: {
					type: 'string',
					description:
						'The default repository access level for Dependabot updates.',
					enum: ['public', 'internal'],
				},
			},
			required: ['default_level', 'org'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'dependabot.setRepositoryAccessDefaultLevelForEnterprise': () => ({
		id: 'dependabot.setRepositoryAccessDefaultLevelForEnterprise',
		method: 'PUT',
		path: '/enterprises/{enterprise}/dependabot/repository-access/default-level',
		request: 'json',
		response: 'empty',
		fields: [
			['enterprise', 'path', 'enterprise'],
			['default_level', 'body', 'default_level'],
		],
		input: {
			type: 'object',
			properties: {
				enterprise: {
					type: 'string',
					description: 'The slug version of the enterprise name.',
				},
				default_level: {
					type: 'string',
					description:
						'The default repository access level for Dependabot updates.',
					enum: ['public', 'internal'],
				},
			},
			required: ['default_level', 'enterprise'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'dependabot.setRepositoryRunnerSettings': () => ({
		id: 'dependabot.setRepositoryRunnerSettings',
		method: 'PUT',
		path: '/repos/{owner}/{repo}/dependabot/runner-settings',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['runner_type', 'body', 'runner_type'],
			['runner_labels', 'body', 'runner_labels'],
			['runner_group', 'body', 'runner_group'],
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
				runner_type: {
					type: 'string',
					description:
						'`labeled` for labeled runners, `standard` for standard GitHub-hosted runners.',
					enum: ['standard', 'labeled'],
				},
				runner_labels: {
					type: 'array',
					description:
						'Required for `labeled`. Exactly one non-blank runner label. Not allowed for `standard`.',
					minItems: 1,
					maxItems: 1,
					items: { type: 'string' },
				},
				runner_group: {
					type: 'string',
					nullable: true,
					description:
						'Optional for `labeled`. Omitted, `null` or blank means no group. Not allowed for `standard`.',
				},
			},
			required: ['owner', 'repo', 'runner_type'],
		},
		output: { $ref: 'dependabot-runner-settings' },
		empty: false,
		bodyAlternatives: [],
	}),
	'dependabot.setSelectedReposForOrgSecret': () => ({
		id: 'dependabot.setSelectedReposForOrgSecret',
		method: 'PUT',
		path: '/orgs/{org}/dependabot/secrets/{secret_name}/repositories',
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
						'An array of repository ids that can access the organization secret. You can only provide a list of repository ids when the `visibility` is set to `selected`. You can add and remove individual repositories using the [Set selected repositories for an organization secret](https://docs.github.com/rest/dependabot/secrets#set-selected-repositories-for-an-organization-secret) and [Remove selected repository from an organization secret](https://docs.github.com/rest/dependabot/secrets#remove-selected-repository-from-an-organization-secret) endpoints.',
					items: { type: 'integer' },
				},
			},
			required: ['org', 'secret_name', 'selected_repository_ids'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'dependabot.updateAlert': () => ({
		id: 'dependabot.updateAlert',
		method: 'PATCH',
		path: '/repos/{owner}/{repo}/dependabot/alerts/{alert_number}',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['alert_number', 'path', 'alert_number'],
			['state', 'body', 'state'],
			['dismissed_reason', 'body', 'dismissed_reason'],
			['dismissed_comment', 'body', 'dismissed_comment'],
			['assignees', 'body', 'assignees'],
			['agent_assignment', 'body', 'agent_assignment'],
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
				alert_number: {
					$ref: 'alert-number',
					description:
						'The number that identifies a Dependabot alert in its repository. You can find this at the end of the URL for a Dependabot alert within GitHub, or in `number` fields in the response from the `GET /repos/{owner}/{repo}/dependabot/alerts` operation.',
				},
				state: {
					type: 'string',
					description:
						'The state of the Dependabot alert. A `dismissed_reason` must be provided when setting the state to `dismissed`.',
					enum: ['dismissed', 'open'],
				},
				dismissed_reason: {
					type: 'string',
					description:
						'**Required when `state` is `dismissed`.** A reason for dismissing the alert.',
					enum: [
						'fix_started',
						'inaccurate',
						'no_bandwidth',
						'not_used',
						'tolerable_risk',
					],
				},
				dismissed_comment: {
					type: 'string',
					description:
						'An optional comment associated with dismissing the alert.',
					maxLength: 280,
				},
				assignees: {
					type: 'array',
					description:
						'Usernames to assign to this Dependabot Alert. Pass one or more user logins to _replace_ the set of assignees on this alert. Send an empty array (`[]`) to clear all assignees from the alert. To assign an AI agent, include the bot login (for example, `copilot-swe-agent[bot]`).',
					items: { type: 'string' },
				},
				agent_assignment: {
					type: 'object',
					description:
						'Parameters for AI agent assignment. Only used when an agent bot login is included in `assignees`. Ignored when no agent is being assigned.',
					additionalProperties: false,
					properties: {
						custom_instructions: {
							type: 'string',
							description: 'Custom instructions for the agent.',
						},
						custom_agent: {
							type: 'string',
							description: 'A custom agent identifier.',
						},
						model: {
							type: 'string',
							description: 'The model to use for the agent.',
						},
					},
				},
			},
			required: ['alert_number', 'owner', 'repo'],
		},
		output: { $ref: 'dependabot-alert' },
		empty: false,
		bodyAlternatives: [['state'], ['assignees']],
	}),
	'dependabot.updateRepositoryAccessForEnterprise': () => ({
		id: 'dependabot.updateRepositoryAccessForEnterprise',
		method: 'PATCH',
		path: '/enterprises/{enterprise}/dependabot/repository-access',
		request: 'json',
		response: 'empty',
		fields: [
			['enterprise', 'path', 'enterprise'],
			['repository_ids_to_add', 'body', 'repository_ids_to_add'],
			['repository_ids_to_remove', 'body', 'repository_ids_to_remove'],
		],
		input: {
			type: 'object',
			properties: {
				enterprise: {
					type: 'string',
					description: 'The slug version of the enterprise name.',
				},
				repository_ids_to_add: {
					type: 'array',
					description: 'List of repository IDs to add.',
					items: { type: 'integer' },
				},
				repository_ids_to_remove: {
					type: 'array',
					description: 'List of repository IDs to remove.',
					items: { type: 'integer' },
				},
			},
			required: ['enterprise'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'dependabot.updateRepositoryAccessForOrg': () => ({
		id: 'dependabot.updateRepositoryAccessForOrg',
		method: 'PATCH',
		path: '/orgs/{org}/dependabot/repository-access',
		request: 'json',
		response: 'empty',
		fields: [
			['org', 'path', 'org'],
			['repository_ids_to_add', 'body', 'repository_ids_to_add'],
			['repository_ids_to_remove', 'body', 'repository_ids_to_remove'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				repository_ids_to_add: {
					type: 'array',
					description: 'List of repository IDs to add.',
					items: { type: 'integer' },
				},
				repository_ids_to_remove: {
					type: 'array',
					description: 'List of repository IDs to remove.',
					items: { type: 'integer' },
				},
			},
			required: ['org'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'dependencyGraph.createRepositorySnapshot': () => ({
		id: 'dependencyGraph.createRepositorySnapshot',
		method: 'POST',
		path: '/repos/{owner}/{repo}/dependency-graph/snapshots',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['version', 'body', 'version'],
			['job', 'body', 'job'],
			['sha', 'body', 'sha'],
			['ref', 'body', 'ref'],
			['detector', 'body', 'detector'],
			['metadata', 'body', 'metadata'],
			['manifests', 'body', 'manifests'],
			['scanned', 'body', 'scanned'],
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
				version: {
					type: 'integer',
					description: 'The version of the repository snapshot submission.',
				},
				job: {
					type: 'object',
					required: ['id', 'correlator'],
					additionalProperties: false,
					properties: {
						id: { type: 'string', description: 'The external ID of the job.' },
						correlator: {
							type: 'string',
							description:
								'Correlator provides a key that is used to group snapshots submitted over time. Only the "latest" submitted snapshot for a given combination of `job.correlator` and `detector.name` will be considered when calculating a repository\'s current dependencies. Correlator should be as unique as it takes to distinguish all detection runs for a given "wave" of CI workflow you run. If you\'re using GitHub Actions, a good default value for this could be the environment variables GITHUB_WORKFLOW and GITHUB_JOB concatenated together. If you\'re using a build matrix, then you\'ll also need to add additional...',
						},
						html_url: { type: 'string', description: 'The url for the job.' },
					},
				},
				sha: {
					type: 'string',
					description:
						'The commit SHA associated with this dependency snapshot. Maximum length: 64 characters.',
					minLength: 40,
					maxLength: 64,
				},
				ref: {
					type: 'string',
					description: 'The repository branch that triggered this snapshot.',
					pattern: '^refs/',
				},
				detector: {
					type: 'object',
					description: 'A description of the detector used.',
					required: ['name', 'version', 'url'],
					additionalProperties: false,
					properties: {
						name: {
							type: 'string',
							description: 'The name of the detector used.',
						},
						version: {
							type: 'string',
							description: 'The version of the detector used.',
						},
						url: {
							type: 'string',
							description: 'The url of the detector used.',
						},
					},
				},
				metadata: { $ref: 'metadata' },
				manifests: {
					type: 'object',
					description:
						'A collection of package manifests, which are a collection of related dependencies declared in a file or representing a logical group of dependencies.',
					additionalProperties: { $ref: 'manifest' },
				},
				scanned: {
					type: 'string',
					format: 'date-time',
					description: 'The time at which the snapshot was scanned.',
				},
			},
			required: [
				'detector',
				'job',
				'owner',
				'ref',
				'repo',
				'scanned',
				'sha',
				'version',
			],
		},
		output: {
			type: 'object',
			required: ['id', 'created_at', 'result', 'message'],
			properties: {
				id: { type: 'integer', description: 'ID of the created snapshot.' },
				created_at: {
					type: 'string',
					description: 'The time at which the snapshot was created.',
				},
				result: {
					type: 'string',
					description:
						'Either "SUCCESS", "ACCEPTED", or "INVALID". "SUCCESS" indicates that the snapshot was successfully created and the repository\'s dependencies were updated. "ACCEPTED" indicates that the snapshot was successfully created, but the repository\'s dependencies were not updated. "INVALID" indicates that the snapshot was malformed.',
				},
				message: {
					type: 'string',
					description:
						'A message providing further details about the result, such as why the dependencies were not updated.',
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'dependencyGraph.diffRange': () => ({
		id: 'dependencyGraph.diffRange',
		method: 'GET',
		path: '/repos/{owner}/{repo}/dependency-graph/compare/{basehead}',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['basehead', 'path', 'basehead'],
			['name', 'query', 'name'],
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
				basehead: {
					type: 'string',
					description:
						'The base and head Git revisions to compare. The Git revisions will be resolved to commit SHAs. Named revisions will be resolved to their corresponding HEAD commits, and an appropriate merge base will be determined. This parameter expects the format `{base}...{head}`.',
				},
				name: {
					type: 'string',
					description:
						'The full path, relative to the repository root, of the dependency manifest file.',
				},
			},
			required: ['basehead', 'owner', 'repo'],
		},
		output: { $ref: 'dependency-graph-diff' },
		empty: false,
		bodyAlternatives: [],
	}),
	'dependencyGraph.fetchSbomReport': () => ({
		id: 'dependencyGraph.fetchSbomReport',
		method: 'GET',
		path: '/repos/{owner}/{repo}/dependency-graph/sbom/fetch-report/{sbom_uuid}',
		request: 'none',
		response: 'file',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['sbom_uuid', 'path', 'sbom_uuid'],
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
				sbom_uuid: {
					type: 'string',
					description: 'The unique identifier of the SBOM export.',
				},
			},
			required: ['owner', 'repo', 'sbom_uuid'],
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'dependencyGraph.generateSbomReport': () => ({
		id: 'dependencyGraph.generateSbomReport',
		method: 'GET',
		path: '/repos/{owner}/{repo}/dependency-graph/sbom/generate-report',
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
			properties: {
				sbom_url: {
					type: 'string',
					description: 'URL to poll for the SBOM export result.',
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'emojis.get': () => ({
		id: 'emojis.get',
		method: 'GET',
		path: '/emojis',
		request: 'none',
		response: 'json',
		fields: [],
		input: { type: 'object', properties: {}, required: [] },
		output: { type: 'object', additionalProperties: { type: 'string' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'gists.checkIsStarred': () => ({
		id: 'gists.checkIsStarred',
		method: 'GET',
		path: '/gists/{gist_id}/star',
		request: 'none',
		response: 'boolean',
		fields: [['gist_id', 'path', 'gist_id']],
		input: {
			type: 'object',
			properties: {
				gist_id: {
					type: 'string',
					description: 'The unique identifier of the gist.',
				},
			},
			required: ['gist_id'],
		},
		output: {
			type: 'object',
			required: ['result'],
			properties: {
				result: {
					type: 'boolean',
					description:
						'True when GitHub answered 204, false when it answered 404.',
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'gists.create': () => ({
		id: 'gists.create',
		method: 'POST',
		path: '/gists',
		request: 'json',
		response: 'json',
		fields: [
			['description', 'body', 'description'],
			['files', 'body', 'files'],
			['public', 'body', 'public'],
		],
		input: {
			type: 'object',
			properties: {
				description: { type: 'string', description: 'Description of the gist' },
				files: {
					type: 'object',
					description: 'Names and content for the files that make up the gist',
					additionalProperties: {
						type: 'object',
						required: ['content'],
						properties: {
							content: { type: 'string', description: 'Content of the file' },
						},
					},
				},
				public: {
					oneOf: [
						{
							type: 'boolean',
							description: 'Flag indicating whether the gist is public',
						},
						{ type: 'string', enum: ['true', 'false'] },
					],
				},
			},
			required: ['files'],
		},
		output: { $ref: 'gist-simple' },
		empty: false,
		bodyAlternatives: [],
	}),
	'gists.createComment': () => ({
		id: 'gists.createComment',
		method: 'POST',
		path: '/gists/{gist_id}/comments',
		request: 'json',
		response: 'json',
		fields: [
			['gist_id', 'path', 'gist_id'],
			['body', 'body', 'body'],
		],
		input: {
			type: 'object',
			properties: {
				gist_id: {
					type: 'string',
					description: 'The unique identifier of the gist.',
				},
				body: {
					type: 'string',
					description: 'The comment text.',
					maxLength: 65535,
				},
			},
			required: ['body', 'gist_id'],
		},
		output: { $ref: 'gist-comment' },
		empty: false,
		bodyAlternatives: [],
	}),
	'gists.delete': () => ({
		id: 'gists.delete',
		method: 'DELETE',
		path: '/gists/{gist_id}',
		request: 'none',
		response: 'empty',
		fields: [['gist_id', 'path', 'gist_id']],
		input: {
			type: 'object',
			properties: {
				gist_id: {
					type: 'string',
					description: 'The unique identifier of the gist.',
				},
			},
			required: ['gist_id'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'gists.deleteComment': () => ({
		id: 'gists.deleteComment',
		method: 'DELETE',
		path: '/gists/{gist_id}/comments/{comment_id}',
		request: 'none',
		response: 'empty',
		fields: [
			['gist_id', 'path', 'gist_id'],
			['comment_id', 'path', 'comment_id'],
		],
		input: {
			type: 'object',
			properties: {
				gist_id: {
					type: 'string',
					description: 'The unique identifier of the gist.',
				},
				comment_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the comment.',
				},
			},
			required: ['comment_id', 'gist_id'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'gists.fork': () => ({
		id: 'gists.fork',
		method: 'POST',
		path: '/gists/{gist_id}/forks',
		request: 'none',
		response: 'json',
		fields: [['gist_id', 'path', 'gist_id']],
		input: {
			type: 'object',
			properties: {
				gist_id: {
					type: 'string',
					description: 'The unique identifier of the gist.',
				},
			},
			required: ['gist_id'],
		},
		output: { $ref: 'base-gist' },
		empty: false,
		bodyAlternatives: [],
	}),
	'gists.get': () => ({
		id: 'gists.get',
		method: 'GET',
		path: '/gists/{gist_id}',
		request: 'none',
		response: 'json',
		fields: [['gist_id', 'path', 'gist_id']],
		input: {
			type: 'object',
			properties: {
				gist_id: {
					type: 'string',
					description: 'The unique identifier of the gist.',
				},
			},
			required: ['gist_id'],
		},
		output: { $ref: 'gist-simple' },
		empty: false,
		bodyAlternatives: [],
	}),
	'gists.getComment': () => ({
		id: 'gists.getComment',
		method: 'GET',
		path: '/gists/{gist_id}/comments/{comment_id}',
		request: 'none',
		response: 'json',
		fields: [
			['gist_id', 'path', 'gist_id'],
			['comment_id', 'path', 'comment_id'],
		],
		input: {
			type: 'object',
			properties: {
				gist_id: {
					type: 'string',
					description: 'The unique identifier of the gist.',
				},
				comment_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the comment.',
				},
			},
			required: ['comment_id', 'gist_id'],
		},
		output: { $ref: 'gist-comment' },
		empty: false,
		bodyAlternatives: [],
	}),
	'gists.getRevision': () => ({
		id: 'gists.getRevision',
		method: 'GET',
		path: '/gists/{gist_id}/{sha}',
		request: 'none',
		response: 'json',
		fields: [
			['gist_id', 'path', 'gist_id'],
			['sha', 'path', 'sha'],
		],
		input: {
			type: 'object',
			properties: {
				gist_id: {
					type: 'string',
					description: 'The unique identifier of the gist.',
				},
				sha: { type: 'string' },
			},
			required: ['gist_id', 'sha'],
		},
		output: { $ref: 'gist-simple' },
		empty: false,
		bodyAlternatives: [],
	}),
	'gists.list': () => ({
		id: 'gists.list',
		method: 'GET',
		path: '/gists',
		request: 'none',
		response: 'json',
		fields: [
			['since', 'query', 'since'],
			['per_page', 'query', 'per_page'],
			['page', 'query', 'page'],
		],
		input: {
			type: 'object',
			properties: {
				since: {
					type: 'string',
					format: 'date-time',
					description:
						'Only show results that were last updated after the given time. This is a timestamp in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format: `YYYY-MM-DDTHH:MM:SSZ`.',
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
			required: [],
		},
		output: { type: 'array', items: { $ref: 'base-gist' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'gists.listComments': () => ({
		id: 'gists.listComments',
		method: 'GET',
		path: '/gists/{gist_id}/comments',
		request: 'none',
		response: 'json',
		fields: [
			['gist_id', 'path', 'gist_id'],
			['per_page', 'query', 'per_page'],
			['page', 'query', 'page'],
		],
		input: {
			type: 'object',
			properties: {
				gist_id: {
					type: 'string',
					description: 'The unique identifier of the gist.',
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
			required: ['gist_id'],
		},
		output: { type: 'array', items: { $ref: 'gist-comment' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'gists.listCommits': () => ({
		id: 'gists.listCommits',
		method: 'GET',
		path: '/gists/{gist_id}/commits',
		request: 'none',
		response: 'json',
		fields: [
			['gist_id', 'path', 'gist_id'],
			['per_page', 'query', 'per_page'],
			['page', 'query', 'page'],
		],
		input: {
			type: 'object',
			properties: {
				gist_id: {
					type: 'string',
					description: 'The unique identifier of the gist.',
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
			required: ['gist_id'],
		},
		output: { type: 'array', items: { $ref: 'gist-commit' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'gists.listForUser': () => ({
		id: 'gists.listForUser',
		method: 'GET',
		path: '/users/{username}/gists',
		request: 'none',
		response: 'json',
		fields: [
			['username', 'path', 'username'],
			['since', 'query', 'since'],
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
				since: {
					type: 'string',
					format: 'date-time',
					description:
						'Only show results that were last updated after the given time. This is a timestamp in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format: `YYYY-MM-DDTHH:MM:SSZ`.',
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
		output: { type: 'array', items: { $ref: 'base-gist' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'gists.listForks': () => ({
		id: 'gists.listForks',
		method: 'GET',
		path: '/gists/{gist_id}/forks',
		request: 'none',
		response: 'json',
		fields: [
			['gist_id', 'path', 'gist_id'],
			['per_page', 'query', 'per_page'],
			['page', 'query', 'page'],
		],
		input: {
			type: 'object',
			properties: {
				gist_id: {
					type: 'string',
					description: 'The unique identifier of the gist.',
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
			required: ['gist_id'],
		},
		output: { type: 'array', items: { $ref: 'gist-simple' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'gists.listPublic': () => ({
		id: 'gists.listPublic',
		method: 'GET',
		path: '/gists/public',
		request: 'none',
		response: 'json',
		fields: [
			['since', 'query', 'since'],
			['per_page', 'query', 'per_page'],
			['page', 'query', 'page'],
		],
		input: {
			type: 'object',
			properties: {
				since: {
					type: 'string',
					format: 'date-time',
					description:
						'Only show results that were last updated after the given time. This is a timestamp in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format: `YYYY-MM-DDTHH:MM:SSZ`.',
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
			required: [],
		},
		output: { type: 'array', items: { $ref: 'base-gist' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'gists.listStarred': () => ({
		id: 'gists.listStarred',
		method: 'GET',
		path: '/gists/starred',
		request: 'none',
		response: 'json',
		fields: [
			['since', 'query', 'since'],
			['per_page', 'query', 'per_page'],
			['page', 'query', 'page'],
		],
		input: {
			type: 'object',
			properties: {
				since: {
					type: 'string',
					format: 'date-time',
					description:
						'Only show results that were last updated after the given time. This is a timestamp in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format: `YYYY-MM-DDTHH:MM:SSZ`.',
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
			required: [],
		},
		output: { type: 'array', items: { $ref: 'base-gist' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'gists.star': () => ({
		id: 'gists.star',
		method: 'PUT',
		path: '/gists/{gist_id}/star',
		request: 'none',
		response: 'empty',
		fields: [['gist_id', 'path', 'gist_id']],
		input: {
			type: 'object',
			properties: {
				gist_id: {
					type: 'string',
					description: 'The unique identifier of the gist.',
				},
			},
			required: ['gist_id'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'gists.unstar': () => ({
		id: 'gists.unstar',
		method: 'DELETE',
		path: '/gists/{gist_id}/star',
		request: 'none',
		response: 'empty',
		fields: [['gist_id', 'path', 'gist_id']],
		input: {
			type: 'object',
			properties: {
				gist_id: {
					type: 'string',
					description: 'The unique identifier of the gist.',
				},
			},
			required: ['gist_id'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'gists.update': () => ({
		id: 'gists.update',
		method: 'PATCH',
		path: '/gists/{gist_id}',
		request: 'json',
		response: 'json',
		fields: [
			['gist_id', 'path', 'gist_id'],
			['description', 'body', 'description'],
			['files', 'body', 'files'],
		],
		input: {
			type: 'object',
			properties: {
				gist_id: {
					type: 'string',
					description: 'The unique identifier of the gist.',
				},
				description: {
					type: 'string',
					description: 'The description of the gist.',
				},
				files: {
					type: 'object',
					description:
						'The gist files to be updated, renamed, or deleted. Each `key` must match the current filename (including extension) of the targeted gist file. For example: `hello.py`. To delete a file, set the whole file to null. For example: `hello.py : null`. The file will also be deleted if the specified object does not contain at least one of `content` or `filename`.',
					additionalProperties: {
						type: 'object',
						nullable: true,
						properties: {
							content: {
								type: 'string',
								description: 'The new content of the file.',
							},
							filename: {
								type: 'string',
								nullable: true,
								description: 'The new filename for the file.',
							},
						},
					},
				},
			},
			required: ['gist_id'],
		},
		output: { $ref: 'gist-simple' },
		empty: false,
		bodyAlternatives: [],
	}),
	'gists.updateComment': () => ({
		id: 'gists.updateComment',
		method: 'PATCH',
		path: '/gists/{gist_id}/comments/{comment_id}',
		request: 'json',
		response: 'json',
		fields: [
			['gist_id', 'path', 'gist_id'],
			['comment_id', 'path', 'comment_id'],
			['body', 'body', 'body'],
		],
		input: {
			type: 'object',
			properties: {
				gist_id: {
					type: 'string',
					description: 'The unique identifier of the gist.',
				},
				comment_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the comment.',
				},
				body: {
					type: 'string',
					description: 'The comment text.',
					maxLength: 65535,
				},
			},
			required: ['body', 'comment_id', 'gist_id'],
		},
		output: { $ref: 'gist-comment' },
		empty: false,
		bodyAlternatives: [],
	}),
	'git.createBlob': () => ({
		id: 'git.createBlob',
		method: 'POST',
		path: '/repos/{owner}/{repo}/git/blobs',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['content', 'body', 'content'],
			['encoding', 'body', 'encoding'],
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
				content: { type: 'string', description: "The new blob's content." },
				encoding: {
					type: 'string',
					description:
						'The encoding used for `content`. Currently, `"utf-8"` and `"base64"` are supported.',
				},
			},
			required: ['content', 'owner', 'repo'],
		},
		output: { $ref: 'short-blob' },
		empty: false,
		bodyAlternatives: [],
	}),
	'git.createCommit': () => ({
		id: 'git.createCommit',
		method: 'POST',
		path: '/repos/{owner}/{repo}/git/commits',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['message', 'body', 'message'],
			['tree', 'body', 'tree'],
			['parents', 'body', 'parents'],
			['author', 'body', 'author'],
			['committer', 'body', 'committer'],
			['signature', 'body', 'signature'],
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
				message: { type: 'string', description: 'The commit message' },
				tree: {
					type: 'string',
					description: 'The SHA of the tree object this commit points to',
				},
				parents: {
					type: 'array',
					description:
						'The full SHAs of the commits that were the parents of this commit. If omitted or empty, the commit will be written as a root commit. For a single parent, an array of one SHA should be provided; for a merge commit, an array of more than one should be provided.',
					items: { type: 'string' },
				},
				author: {
					type: 'object',
					description:
						'Information about the author of the commit. By default, the `author` will be the authenticated user and the current date. See the `author` and `committer` object below for details.',
					required: ['name', 'email'],
					properties: {
						name: {
							type: 'string',
							description:
								'The name of the author (or committer) of the commit',
						},
						email: {
							type: 'string',
							description:
								'The email of the author (or committer) of the commit',
						},
						date: {
							type: 'string',
							format: 'date-time',
							description:
								'Indicates when this commit was authored (or committed). This is a timestamp in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format: `YYYY-MM-DDTHH:MM:SSZ`.',
						},
					},
				},
				committer: {
					type: 'object',
					description:
						'Information about the person who is making the commit. By default, `committer` will use the information set in `author`. See the `author` and `committer` object below for details.',
					properties: {
						name: {
							type: 'string',
							description:
								'The name of the author (or committer) of the commit',
						},
						email: {
							type: 'string',
							description:
								'The email of the author (or committer) of the commit',
						},
						date: {
							type: 'string',
							format: 'date-time',
							description:
								'Indicates when this commit was authored (or committed). This is a timestamp in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format: `YYYY-MM-DDTHH:MM:SSZ`.',
						},
					},
				},
				signature: {
					type: 'string',
					description:
						'The [PGP signature](https://en.wikipedia.org/wiki/Pretty_Good_Privacy) of the commit. GitHub adds the signature to the `gpgsig` header of the created commit. For a commit signature to be verifiable by Git or GitHub, it must be an ASCII-armored detached PGP signature over the string commit as it would be written to the object database. To pass a `signature` parameter, you need to first manually create a valid PGP signature, which can be complicated. You may find it easier to [use the command line](https://git-scm.com/book/id/v2/Git-Tools-Signing-Your-Work) to create signed commits.',
				},
			},
			required: ['message', 'owner', 'repo', 'tree'],
		},
		output: { $ref: 'git-commit' },
		empty: false,
		bodyAlternatives: [],
	}),
	'git.createRef': () => ({
		id: 'git.createRef',
		method: 'POST',
		path: '/repos/{owner}/{repo}/git/refs',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['ref', 'body', 'ref'],
			['sha', 'body', 'sha'],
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
						"The name of the fully qualified reference (ie: `refs/heads/master`). If it doesn't start with 'refs' and have at least two slashes, it will be rejected.",
				},
				sha: {
					type: 'string',
					description: 'The SHA1 value for this reference.',
				},
			},
			required: ['owner', 'ref', 'repo', 'sha'],
		},
		output: { $ref: 'git-ref' },
		empty: false,
		bodyAlternatives: [],
	}),
	'git.createTag': () => ({
		id: 'git.createTag',
		method: 'POST',
		path: '/repos/{owner}/{repo}/git/tags',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['tag', 'body', 'tag'],
			['message', 'body', 'message'],
			['object', 'body', 'object'],
			['type', 'body', 'type'],
			['tagger', 'body', 'tagger'],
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
				tag: {
					type: 'string',
					description:
						'The tag\'s name. This is typically a version (e.g., "v0.0.1").',
				},
				message: { type: 'string', description: 'The tag message.' },
				object: {
					type: 'string',
					description: 'The SHA of the git object this is tagging.',
				},
				type: {
					type: 'string',
					description:
						"The type of the object we're tagging. Normally this is a `commit` but it can also be a `tree` or a `blob`.",
					enum: ['commit', 'tree', 'blob'],
				},
				tagger: {
					type: 'object',
					description:
						'An object with information about the individual creating the tag.',
					required: ['name', 'email'],
					properties: {
						name: {
							type: 'string',
							description: 'The name of the author of the tag',
						},
						email: {
							type: 'string',
							description: 'The email of the author of the tag',
						},
						date: {
							type: 'string',
							format: 'date-time',
							description:
								'When this object was tagged. This is a timestamp in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format: `YYYY-MM-DDTHH:MM:SSZ`.',
						},
					},
				},
			},
			required: ['message', 'object', 'owner', 'repo', 'tag', 'type'],
		},
		output: { $ref: 'git-tag' },
		empty: false,
		bodyAlternatives: [],
	}),
	'git.createTree': () => ({
		id: 'git.createTree',
		method: 'POST',
		path: '/repos/{owner}/{repo}/git/trees',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['tree', 'body', 'tree'],
			['base_tree', 'body', 'base_tree'],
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
				tree: {
					type: 'array',
					description:
						'Objects (of `path`, `mode`, `type`, and `sha`) specifying a tree structure.',
					items: {
						type: 'object',
						properties: {
							path: {
								type: 'string',
								description: 'The file referenced in the tree.',
							},
							mode: {
								type: 'string',
								description:
									'The file mode; one of `100644` for file (blob), `100755` for executable (blob), `040000` for subdirectory (tree), `160000` for submodule (commit), or `120000` for a blob that specifies the path of a symlink.',
								enum: ['100644', '100755', '040000', '160000', '120000'],
							},
							type: {
								type: 'string',
								description: 'Either `blob`, `tree`, or `commit`.',
								enum: ['blob', 'tree', 'commit'],
							},
							sha: {
								type: 'string',
								nullable: true,
								description:
									'The SHA1 checksum ID of the object in the tree. Also called `tree.sha`. If the value is `null` then the file will be deleted. **Note:** Use either `tree.sha` or `content` to specify the contents of the entry. Using both `tree.sha` and `content` will return an error.',
							},
							content: {
								type: 'string',
								description:
									'The content you want this file to have. GitHub will write this blob out and use that SHA for this entry. Use either this, or `tree.sha`. **Note:** Use either `tree.sha` or `content` to specify the contents of the entry. Using both `tree.sha` and `content` will return an error.',
							},
						},
					},
				},
				base_tree: {
					type: 'string',
					description:
						"The SHA1 of an existing Git tree object which will be used as the base for the new tree. If provided, a new Git tree object will be created from entries in the Git tree object pointed to by `base_tree` and entries defined in the `tree` parameter. Entries defined in the `tree` parameter will overwrite items from `base_tree` with the same `path`. If you're creating new changes on a branch, then normally you'd set `base_tree` to the SHA1 of the Git tree object of the current latest commit on the branch you're working on. If not provided, GitHub will create a new Git tree object from only the...",
				},
			},
			required: ['owner', 'repo', 'tree'],
		},
		output: { $ref: 'git-tree' },
		empty: false,
		bodyAlternatives: [],
	}),
	'git.deleteRef': () => ({
		id: 'git.deleteRef',
		method: 'DELETE',
		path: '/repos/{owner}/{repo}/git/refs/{ref}',
		request: 'none',
		response: 'empty',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['ref', 'path', 'ref'],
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
						'The Git reference. For more information, see "[Git References](https://git-scm.com/book/en/v2/Git-Internals-Git-References)" in the Git documentation.',
				},
			},
			required: ['owner', 'ref', 'repo'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'git.getBlob': () => ({
		id: 'git.getBlob',
		method: 'GET',
		path: '/repos/{owner}/{repo}/git/blobs/{file_sha}',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['file_sha', 'path', 'file_sha'],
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
				file_sha: { type: 'string' },
			},
			required: ['file_sha', 'owner', 'repo'],
		},
		output: { $ref: 'blob' },
		empty: false,
		bodyAlternatives: [],
	}),
	'git.getCommit': () => ({
		id: 'git.getCommit',
		method: 'GET',
		path: '/repos/{owner}/{repo}/git/commits/{commit_sha}',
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
		output: { $ref: 'git-commit' },
		empty: false,
		bodyAlternatives: [],
	}),
	'git.getRef': () => ({
		id: 'git.getRef',
		method: 'GET',
		path: '/repos/{owner}/{repo}/git/ref/{ref}',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['ref', 'path', 'ref'],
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
						'The Git reference. For more information, see "[Git References](https://git-scm.com/book/en/v2/Git-Internals-Git-References)" in the Git documentation.',
				},
			},
			required: ['owner', 'ref', 'repo'],
		},
		output: { $ref: 'git-ref' },
		empty: false,
		bodyAlternatives: [],
	}),
	'git.getTag': () => ({
		id: 'git.getTag',
		method: 'GET',
		path: '/repos/{owner}/{repo}/git/tags/{tag_sha}',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['tag_sha', 'path', 'tag_sha'],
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
				tag_sha: { type: 'string' },
			},
			required: ['owner', 'repo', 'tag_sha'],
		},
		output: { $ref: 'git-tag' },
		empty: false,
		bodyAlternatives: [],
	}),
	'git.getTree': () => ({
		id: 'git.getTree',
		method: 'GET',
		path: '/repos/{owner}/{repo}/git/trees/{tree_sha}',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['tree_sha', 'path', 'tree_sha'],
			['recursive', 'query', 'recursive'],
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
				tree_sha: {
					type: 'string',
					description:
						'The SHA1 value or ref (branch or tag) name of the tree.',
				},
				recursive: {
					type: 'string',
					description:
						'Setting this parameter to any value returns the objects or subtrees referenced by the tree specified in `:tree_sha`. For example, setting `recursive` to any of the following will enable returning objects or subtrees: `0`, `1`, `"true"`, and `"false"`. Omit this parameter to prevent recursively returning objects or subtrees.',
				},
			},
			required: ['owner', 'repo', 'tree_sha'],
		},
		output: { $ref: 'git-tree' },
		empty: false,
		bodyAlternatives: [],
	}),
	'git.listMatchingRefs': () => ({
		id: 'git.listMatchingRefs',
		method: 'GET',
		path: '/repos/{owner}/{repo}/git/matching-refs/{ref}',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['ref', 'path', 'ref'],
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
						'The Git reference. For more information, see "[Git References](https://git-scm.com/book/en/v2/Git-Internals-Git-References)" in the Git documentation.',
				},
			},
			required: ['owner', 'ref', 'repo'],
		},
		output: { type: 'array', items: { $ref: 'git-ref' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'git.updateRef': () => ({
		id: 'git.updateRef',
		method: 'PATCH',
		path: '/repos/{owner}/{repo}/git/refs/{ref}',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['ref', 'path', 'ref'],
			['sha', 'body', 'sha'],
			['force', 'body', 'force'],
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
						'The Git reference. For more information, see "[Git References](https://git-scm.com/book/en/v2/Git-Internals-Git-References)" in the Git documentation.',
				},
				sha: {
					type: 'string',
					description: 'The SHA1 value to set this reference to',
				},
				force: {
					type: 'boolean',
					description:
						"Indicates whether to force the update or to make sure the update is a fast-forward update. Leaving this out or setting it to `false` will make sure you're not overwriting work.",
				},
			},
			required: ['owner', 'ref', 'repo', 'sha'],
		},
		output: { $ref: 'git-ref' },
		empty: false,
		bodyAlternatives: [],
	}),
	'gitignore.getAllTemplates': () => ({
		id: 'gitignore.getAllTemplates',
		method: 'GET',
		path: '/gitignore/templates',
		request: 'none',
		response: 'json',
		fields: [],
		input: { type: 'object', properties: {}, required: [] },
		output: { type: 'array', items: { type: 'string' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'gitignore.getTemplate': () => ({
		id: 'gitignore.getTemplate',
		method: 'GET',
		path: '/gitignore/templates/{name}',
		request: 'none',
		response: 'json',
		fields: [['name', 'path', 'name']],
		input: {
			type: 'object',
			properties: { name: { type: 'string' } },
			required: ['name'],
		},
		output: { $ref: 'gitignore-template' },
		empty: false,
		bodyAlternatives: [],
	}),
	'hostedCompute.createNetworkConfigurationForOrg': () => ({
		id: 'hostedCompute.createNetworkConfigurationForOrg',
		method: 'POST',
		path: '/orgs/{org}/settings/network-configurations',
		request: 'json',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['name', 'body', 'name'],
			['compute_service', 'body', 'compute_service'],
			['network_settings_ids', 'body', 'network_settings_ids'],
			[
				'failover_network_settings_ids',
				'body',
				'failover_network_settings_ids',
			],
			['failover_network_enabled', 'body', 'failover_network_enabled'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				name: {
					type: 'string',
					description:
						"Name of the network configuration. Must be between 1 and 100 characters and may only contain upper and lowercase letters a-z, numbers 0-9, '.', '-', and '_'.",
				},
				compute_service: {
					type: 'string',
					description:
						'The hosted compute service to use for the network configuration.',
					enum: ['none', 'actions'],
				},
				network_settings_ids: {
					type: 'array',
					description:
						'A list of identifiers of the network settings resources to use for the network configuration. Exactly one resource identifier must be specified in the list.',
					minItems: 1,
					maxItems: 1,
					items: { type: 'string' },
				},
				failover_network_settings_ids: {
					type: 'array',
					description:
						'A list of identifiers of the failover network settings resources to use for the network configuration. Exactly one resource identifier must be specified in the list.',
					minItems: 0,
					maxItems: 1,
					items: { type: 'string' },
				},
				failover_network_enabled: {
					type: 'boolean',
					description:
						'Indicates whether the failover network resource is enabled.',
				},
			},
			required: ['name', 'network_settings_ids', 'org'],
		},
		output: { $ref: 'network-configuration' },
		empty: false,
		bodyAlternatives: [],
	}),
	'hostedCompute.deleteNetworkConfigurationFromOrg': () => ({
		id: 'hostedCompute.deleteNetworkConfigurationFromOrg',
		method: 'DELETE',
		path: '/orgs/{org}/settings/network-configurations/{network_configuration_id}',
		request: 'none',
		response: 'empty',
		fields: [
			['org', 'path', 'org'],
			['network_configuration_id', 'path', 'network_configuration_id'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				network_configuration_id: {
					type: 'string',
					description:
						'Unique identifier of the hosted compute network configuration.',
				},
			},
			required: ['network_configuration_id', 'org'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'hostedCompute.getNetworkConfigurationForOrg': () => ({
		id: 'hostedCompute.getNetworkConfigurationForOrg',
		method: 'GET',
		path: '/orgs/{org}/settings/network-configurations/{network_configuration_id}',
		request: 'none',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['network_configuration_id', 'path', 'network_configuration_id'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				network_configuration_id: {
					type: 'string',
					description:
						'Unique identifier of the hosted compute network configuration.',
				},
			},
			required: ['network_configuration_id', 'org'],
		},
		output: { $ref: 'network-configuration' },
		empty: false,
		bodyAlternatives: [],
	}),
	'hostedCompute.getNetworkSettingsForOrg': () => ({
		id: 'hostedCompute.getNetworkSettingsForOrg',
		method: 'GET',
		path: '/orgs/{org}/settings/network-settings/{network_settings_id}',
		request: 'none',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['network_settings_id', 'path', 'network_settings_id'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				network_settings_id: {
					type: 'string',
					description:
						'Unique identifier of the hosted compute network settings.',
				},
			},
			required: ['network_settings_id', 'org'],
		},
		output: { $ref: 'network-settings' },
		empty: false,
		bodyAlternatives: [],
	}),
	'hostedCompute.listNetworkConfigurationsForOrg': () => ({
		id: 'hostedCompute.listNetworkConfigurationsForOrg',
		method: 'GET',
		path: '/orgs/{org}/settings/network-configurations',
		request: 'none',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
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
		output: {
			type: 'object',
			required: ['total_count', 'network_configurations'],
			properties: {
				total_count: { type: 'integer' },
				network_configurations: {
					type: 'array',
					items: { $ref: 'network-configuration' },
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'hostedCompute.updateNetworkConfigurationForOrg': () => ({
		id: 'hostedCompute.updateNetworkConfigurationForOrg',
		method: 'PATCH',
		path: '/orgs/{org}/settings/network-configurations/{network_configuration_id}',
		request: 'json',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['network_configuration_id', 'path', 'network_configuration_id'],
			['name', 'body', 'name'],
			['compute_service', 'body', 'compute_service'],
			['network_settings_ids', 'body', 'network_settings_ids'],
			[
				'failover_network_settings_ids',
				'body',
				'failover_network_settings_ids',
			],
			['failover_network_enabled', 'body', 'failover_network_enabled'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				network_configuration_id: {
					type: 'string',
					description:
						'Unique identifier of the hosted compute network configuration.',
				},
				name: {
					type: 'string',
					description:
						"Name of the network configuration. Must be between 1 and 100 characters and may only contain upper and lowercase letters a-z, numbers 0-9, '.', '-', and '_'.",
				},
				compute_service: {
					type: 'string',
					description:
						'The hosted compute service to use for the network configuration.',
					enum: ['none', 'actions'],
				},
				network_settings_ids: {
					type: 'array',
					description:
						'A list of identifiers of the network settings resources to use for the network configuration. Exactly one resource identifier must be specified in the list.',
					minItems: 0,
					maxItems: 1,
					items: { type: 'string' },
				},
				failover_network_settings_ids: {
					type: 'array',
					description:
						'A list of identifiers of the failover network settings resources to use for the network configuration. Exactly one resource identifier must be specified in the list.',
					minItems: 0,
					maxItems: 1,
					items: { type: 'string' },
				},
				failover_network_enabled: {
					type: 'boolean',
					description:
						'Indicates whether the failover network resource is enabled.',
				},
			},
			required: ['network_configuration_id', 'org'],
		},
		output: { $ref: 'network-configuration' },
		empty: false,
		bodyAlternatives: [],
	}),
	'interactions.getPullRequestBypassListForRepo': () => ({
		id: 'interactions.getPullRequestBypassListForRepo',
		method: 'GET',
		path: '/repos/{owner}/{repo}/interaction-limits/pulls/bypass-list',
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
		output: { type: 'array', items: { $ref: 'simple-user' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'interactions.getPullRequestCreationCapForOrg': () => ({
		id: 'interactions.getPullRequestCreationCapForOrg',
		method: 'GET',
		path: '/orgs/{org}/interaction-limits/pulls/creation-cap',
		request: 'none',
		response: 'json',
		fields: [['org', 'path', 'org']],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
			},
			required: ['org'],
		},
		output: {
			type: 'object',
			required: ['enabled', 'max_open_pull_requests', 'include_drafts'],
			properties: {
				enabled: {
					type: 'boolean',
					description: 'Whether the pull request creation cap is enabled',
				},
				max_open_pull_requests: {
					type: 'integer',
					description:
						'The maximum number of open pull requests a user can have at one time',
					minimum: 1,
					maximum: 1000,
				},
				include_drafts: {
					type: 'boolean',
					description:
						'Whether draft pull requests count toward the pull request creation cap',
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'interactions.getPullRequestCreationCapForRepo': () => ({
		id: 'interactions.getPullRequestCreationCapForRepo',
		method: 'GET',
		path: '/repos/{owner}/{repo}/interaction-limits/pulls/creation-cap',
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
			required: ['enabled', 'max_open_pull_requests', 'include_drafts'],
			properties: {
				enabled: {
					type: 'boolean',
					description: 'Whether the pull request creation cap is enabled',
				},
				max_open_pull_requests: {
					type: 'integer',
					description:
						'The maximum number of open pull requests a user can have at one time',
					minimum: 1,
					maximum: 1000,
				},
				include_drafts: {
					type: 'boolean',
					description:
						'Whether draft pull requests count toward the pull request creation cap',
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'interactions.getRestrictionsForAuthenticatedUser': () => ({
		id: 'interactions.getRestrictionsForAuthenticatedUser',
		method: 'GET',
		path: '/user/interaction-limits',
		request: 'none',
		response: 'json',
		fields: [],
		input: { type: 'object', properties: {}, required: [] },
		output: {
			anyOf: [
				{ $ref: 'interaction-limit-response' },
				{ type: 'object', additionalProperties: false, properties: {} },
			],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'interactions.getRestrictionsForOrg': () => ({
		id: 'interactions.getRestrictionsForOrg',
		method: 'GET',
		path: '/orgs/{org}/interaction-limits',
		request: 'none',
		response: 'json',
		fields: [['org', 'path', 'org']],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
			},
			required: ['org'],
		},
		output: {
			anyOf: [
				{ $ref: 'interaction-limit-response' },
				{ type: 'object', additionalProperties: false, properties: {} },
			],
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'interactions.getRestrictionsForRepo': () => ({
		id: 'interactions.getRestrictionsForRepo',
		method: 'GET',
		path: '/repos/{owner}/{repo}/interaction-limits',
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
				{ $ref: 'interaction-limit-response' },
				{ type: 'object', additionalProperties: false, properties: {} },
			],
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'interactions.removePullRequestBypassListForRepo': () => ({
		id: 'interactions.removePullRequestBypassListForRepo',
		method: 'DELETE',
		path: '/repos/{owner}/{repo}/interaction-limits/pulls/bypass-list',
		request: 'json',
		response: 'empty',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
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
				users: {
					type: 'array',
					description:
						'A list of user logins to add or remove from the bypass list.',
					items: { type: 'string' },
				},
			},
			required: ['owner', 'repo', 'users'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'interactions.removeRestrictionsForAuthenticatedUser': () => ({
		id: 'interactions.removeRestrictionsForAuthenticatedUser',
		method: 'DELETE',
		path: '/user/interaction-limits',
		request: 'none',
		response: 'empty',
		fields: [],
		input: { type: 'object', properties: {}, required: [] },
		empty: true,
		bodyAlternatives: [],
	}),
	'interactions.removeRestrictionsForOrg': () => ({
		id: 'interactions.removeRestrictionsForOrg',
		method: 'DELETE',
		path: '/orgs/{org}/interaction-limits',
		request: 'none',
		response: 'empty',
		fields: [['org', 'path', 'org']],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
			},
			required: ['org'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'interactions.removeRestrictionsForRepo': () => ({
		id: 'interactions.removeRestrictionsForRepo',
		method: 'DELETE',
		path: '/repos/{owner}/{repo}/interaction-limits',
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
	'interactions.setPullRequestBypassListForRepo': () => ({
		id: 'interactions.setPullRequestBypassListForRepo',
		method: 'PUT',
		path: '/repos/{owner}/{repo}/interaction-limits/pulls/bypass-list',
		request: 'json',
		response: 'empty',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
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
				users: {
					type: 'array',
					description:
						'A list of user logins to add or remove from the bypass list.',
					items: { type: 'string' },
				},
			},
			required: ['owner', 'repo', 'users'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'interactions.setRestrictionsForAuthenticatedUser': () => ({
		id: 'interactions.setRestrictionsForAuthenticatedUser',
		method: 'PUT',
		path: '/user/interaction-limits',
		request: 'json',
		response: 'json',
		fields: [
			['limit', 'body', 'limit'],
			['expiry', 'body', 'expiry'],
		],
		input: {
			type: 'object',
			properties: {
				limit: { $ref: 'interaction-group' },
				expiry: { $ref: 'interaction-expiry' },
			},
			required: ['limit'],
		},
		output: { $ref: 'interaction-limit-response' },
		empty: false,
		bodyAlternatives: [],
	}),
	'interactions.setRestrictionsForOrg': () => ({
		id: 'interactions.setRestrictionsForOrg',
		method: 'PUT',
		path: '/orgs/{org}/interaction-limits',
		request: 'json',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['limit', 'body', 'limit'],
			['expiry', 'body', 'expiry'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				limit: { $ref: 'interaction-group' },
				expiry: { $ref: 'interaction-expiry' },
			},
			required: ['limit', 'org'],
		},
		output: { $ref: 'interaction-limit-response' },
		empty: false,
		bodyAlternatives: [],
	}),
	'interactions.setRestrictionsForRepo': () => ({
		id: 'interactions.setRestrictionsForRepo',
		method: 'PUT',
		path: '/repos/{owner}/{repo}/interaction-limits',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['limit', 'body', 'limit'],
			['expiry', 'body', 'expiry'],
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
				limit: { $ref: 'interaction-group' },
				expiry: { $ref: 'interaction-expiry' },
			},
			required: ['limit', 'owner', 'repo'],
		},
		output: { $ref: 'interaction-limit-response' },
		empty: false,
		bodyAlternatives: [],
	}),
	'interactions.updatePullRequestCreationCapForOrg': () => ({
		id: 'interactions.updatePullRequestCreationCapForOrg',
		method: 'PATCH',
		path: '/orgs/{org}/interaction-limits/pulls/creation-cap',
		request: 'json',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['enabled', 'body', 'enabled'],
			['max_open_pull_requests', 'body', 'max_open_pull_requests'],
			['include_drafts', 'body', 'include_drafts'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				enabled: {
					type: 'boolean',
					description: 'Whether the pull request creation cap is enabled',
				},
				max_open_pull_requests: {
					type: 'integer',
					description:
						'The maximum number of open pull requests a user can have at one time',
					minimum: 1,
					maximum: 1000,
				},
				include_drafts: {
					type: 'boolean',
					description:
						'Whether draft pull requests count toward the pull request creation cap',
				},
			},
			required: ['enabled', 'org'],
		},
		output: {
			type: 'object',
			required: ['enabled', 'max_open_pull_requests', 'include_drafts'],
			properties: {
				enabled: {
					type: 'boolean',
					description: 'Whether the pull request creation cap is enabled',
				},
				max_open_pull_requests: {
					type: 'integer',
					description:
						'The maximum number of open pull requests a user can have at one time',
					minimum: 1,
					maximum: 1000,
				},
				include_drafts: {
					type: 'boolean',
					description:
						'Whether draft pull requests count toward the pull request creation cap',
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'interactions.updatePullRequestCreationCapForRepo': () => ({
		id: 'interactions.updatePullRequestCreationCapForRepo',
		method: 'PATCH',
		path: '/repos/{owner}/{repo}/interaction-limits/pulls/creation-cap',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['enabled', 'body', 'enabled'],
			['max_open_pull_requests', 'body', 'max_open_pull_requests'],
			['include_drafts', 'body', 'include_drafts'],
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
				enabled: {
					type: 'boolean',
					description: 'Whether the pull request creation cap is enabled',
				},
				max_open_pull_requests: {
					type: 'integer',
					description:
						'The maximum number of open pull requests a user can have at one time',
					minimum: 1,
					maximum: 1000,
				},
				include_drafts: {
					type: 'boolean',
					description:
						'Whether draft pull requests count toward the pull request creation cap',
				},
			},
			required: ['enabled', 'owner', 'repo'],
		},
		output: {
			type: 'object',
			required: ['enabled', 'max_open_pull_requests', 'include_drafts'],
			properties: {
				enabled: {
					type: 'boolean',
					description: 'Whether the pull request creation cap is enabled',
				},
				max_open_pull_requests: {
					type: 'integer',
					description:
						'The maximum number of open pull requests a user can have at one time',
					minimum: 1,
					maximum: 1000,
				},
				include_drafts: {
					type: 'boolean',
					description:
						'Whether draft pull requests count toward the pull request creation cap',
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'issues.addAssignees': () => ({
		id: 'issues.addAssignees',
		method: 'POST',
		path: '/repos/{owner}/{repo}/issues/{issue_number}/assignees',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['issue_number', 'path', 'issue_number'],
			['assignees', 'body', 'assignees'],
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
				issue_number: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The number that identifies the issue.',
				},
				assignees: {
					type: 'array',
					description:
						'Usernames of people to assign this issue to. _NOTE: Only users with push access can add assignees to an issue. Assignees are silently ignored otherwise._',
					items: {
						oneOf: [
							{ type: 'string' },
							{
								type: 'object',
								required: ['login'],
								properties: {
									login: {
										type: 'string',
										description: 'The login of the user to assign.',
									},
									rationale: {
										type: 'string',
										description: 'Optional reasoning for adding this assignee.',
									},
									suggest: {
										type: 'boolean',
										description:
											'If `true`, the assignee is stored as a pending suggestion for human review rather than applied directly.',
									},
									confidence: {
										type: 'string',
										description:
											'The confidence level for this assignee choice.',
										enum: ['low', 'medium', 'high'],
									},
								},
							},
						],
					},
				},
			},
			required: ['issue_number', 'owner', 'repo'],
		},
		output: { $ref: 'issue' },
		empty: false,
		bodyAlternatives: [],
	}),
	'issues.addBlockedByDependency': () => ({
		id: 'issues.addBlockedByDependency',
		method: 'POST',
		path: '/repos/{owner}/{repo}/issues/{issue_number}/dependencies/blocked_by',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['issue_number', 'path', 'issue_number'],
			['issue_id', 'body', 'issue_id'],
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
				issue_number: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The number that identifies the issue.',
				},
				issue_id: {
					type: 'integer',
					description: 'The id of the issue that blocks the current issue',
				},
			},
			required: ['issue_id', 'issue_number', 'owner', 'repo'],
		},
		output: { $ref: 'issue' },
		empty: false,
		bodyAlternatives: [],
	}),
	'issues.addIssueFieldValues': () => ({
		id: 'issues.addIssueFieldValues',
		method: 'POST',
		path: '/repos/{owner}/{repo}/issues/{issue_number}/issue-field-values',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['issue_number', 'path', 'issue_number'],
			['issue_field_values', 'body', 'issue_field_values'],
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
				issue_number: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The number that identifies the issue.',
				},
				issue_field_values: {
					type: 'array',
					description:
						'An array of issue field values to add to this issue. Each field value must include the field ID and the value to set.',
					maxItems: 25,
					items: {
						type: 'object',
						required: ['field_id', 'value'],
						additionalProperties: false,
						properties: {
							field_id: {
								type: 'integer',
								description: 'The ID of the issue field to set',
							},
							value: {
								description:
									"The value to set for the field. The type depends on the field's data type: - For text fields: provide a string value - For single_select fields: provide the option name as a string (must match an existing option) - For number fields: provide a numeric value - For multi_select fields: provide an array of option names (must match existing options) - For date fields: provide an ISO 8601 date string",
								oneOf: [
									{
										type: 'string',
										description:
											'The value to set for text, single_select, or date fields',
									},
									{
										type: 'number',
										description: 'The value to set for number fields',
									},
									{
										type: 'array',
										description:
											'The value to set for multi_select fields (array of option names)',
										items: { type: 'string' },
									},
								],
							},
						},
					},
				},
			},
			required: ['issue_number', 'owner', 'repo'],
		},
		output: {
			type: 'array',
			description:
				'The current issue field values for this issue after adding the new values',
			items: { $ref: 'issue-field-value' },
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'issues.addLabels': () => ({
		id: 'issues.addLabels',
		method: 'POST',
		path: '/repos/{owner}/{repo}/issues/{issue_number}/labels',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['issue_number', 'path', 'issue_number'],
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
				issue_number: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The number that identifies the issue.',
				},
				labels: {
					type: 'array',
					description:
						'The labels to add to the issue\'s existing labels. You can also pass an `array` of labels directly, but GitHub recommends passing an object with the `labels` key. To replace all of the labels for an issue, use "[Set labels for an issue](https://docs.github.com/rest/issues/labels#set-labels-for-an-issue)."',
					minItems: 1,
					items: {
						oneOf: [
							{ type: 'string' },
							{
								type: 'object',
								required: ['name'],
								properties: {
									name: {
										type: 'string',
										description: 'The name of the label to add.',
									},
									rationale: {
										type: 'string',
										description: 'Optional reasoning for adding this label.',
									},
									suggest: {
										type: 'boolean',
										description:
											'If `true`, the label is stored as a pending suggestion for human review rather than applied directly.',
									},
									confidence: {
										type: 'string',
										description: 'The confidence level for this label choice.',
										enum: ['low', 'medium', 'high'],
									},
								},
							},
						],
					},
				},
			},
			required: ['issue_number', 'owner', 'repo'],
		},
		output: { type: 'array', items: { $ref: 'label' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'issues.addRelatesTo': () => ({
		id: 'issues.addRelatesTo',
		method: 'POST',
		path: '/repos/{owner}/{repo}/issues/{issue_number}/relates_to',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['issue_number', 'path', 'issue_number'],
			['issue_id', 'body', 'issue_id'],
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
				issue_number: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The number that identifies the issue.',
				},
				issue_id: {
					type: 'integer',
					description:
						'The id of the issue to mark as related to the current issue',
				},
			},
			required: ['issue_id', 'issue_number', 'owner', 'repo'],
		},
		output: { $ref: 'issue' },
		empty: false,
		bodyAlternatives: [],
	}),
	'issues.addSubIssue': () => ({
		id: 'issues.addSubIssue',
		method: 'POST',
		path: '/repos/{owner}/{repo}/issues/{issue_number}/sub_issues',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['issue_number', 'path', 'issue_number'],
			['sub_issue_id', 'body', 'sub_issue_id'],
			['replace_parent', 'body', 'replace_parent'],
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
				issue_number: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The number that identifies the issue.',
				},
				sub_issue_id: {
					type: 'integer',
					description:
						'The id of the sub-issue to add. The sub-issue must belong to the same repository owner as the parent issue',
				},
				replace_parent: {
					type: 'boolean',
					description:
						'Option that, when true, instructs the operation to replace the sub-issues current parent issue',
				},
			},
			required: ['issue_number', 'owner', 'repo', 'sub_issue_id'],
		},
		output: { $ref: 'issue' },
		empty: false,
		bodyAlternatives: [],
	}),
	'issues.approveSuggestion': () => ({
		id: 'issues.approveSuggestion',
		method: 'POST',
		path: '/repos/{owner}/{repo}/issues/{issue_number}/suggestions/{suggestion_id}/approve',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['issue_number', 'path', 'issue_number'],
			['suggestion_id', 'path', 'suggestion_id'],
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
				issue_number: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The number that identifies the issue.',
				},
				suggestion_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the suggestion.',
				},
			},
			required: ['issue_number', 'owner', 'repo', 'suggestion_id'],
		},
		output: { $ref: 'issue-suggestion' },
		empty: false,
		bodyAlternatives: [],
	}),
	'issues.checkUserCanBeAssigned': () => ({
		id: 'issues.checkUserCanBeAssigned',
		method: 'GET',
		path: '/repos/{owner}/{repo}/assignees/{assignee}',
		request: 'none',
		response: 'boolean',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['assignee', 'path', 'assignee'],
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
				assignee: { type: 'string' },
			},
			required: ['assignee', 'owner', 'repo'],
		},
		output: {
			type: 'object',
			required: ['result'],
			properties: {
				result: {
					type: 'boolean',
					description:
						'True when GitHub answered 204, false when it answered 404.',
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'issues.checkUserCanBeAssignedToIssue': () => ({
		id: 'issues.checkUserCanBeAssignedToIssue',
		method: 'GET',
		path: '/repos/{owner}/{repo}/issues/{issue_number}/assignees/{assignee}',
		request: 'none',
		response: 'boolean',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['issue_number', 'path', 'issue_number'],
			['assignee', 'path', 'assignee'],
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
				issue_number: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The number that identifies the issue.',
				},
				assignee: { type: 'string' },
			},
			required: ['assignee', 'issue_number', 'owner', 'repo'],
		},
		output: {
			type: 'object',
			required: ['result'],
			properties: {
				result: {
					type: 'boolean',
					description:
						'True when GitHub answered 204, false when it answered 404.',
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'issues.createIssueArtifact': () => ({
		id: 'issues.createIssueArtifact',
		method: 'POST',
		path: '/repos/{owner}/{repo}/issues/{issue_number}/artifacts',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['issue_number', 'path', 'issue_number'],
			['type', 'body', 'type'],
			['name', 'body', 'name'],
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
				issue_number: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The number that identifies the issue.',
				},
				type: {
					type: 'string',
					description: 'The artifact type.',
					enum: ['generic', 'link', 'plan', 'embedded_html'],
				},
				name: {
					type: 'string',
					description: 'The human-readable name of the artifact.',
					minLength: 1,
				},
				body: {
					type: 'string',
					description:
						'The artifact content. For `embedded_html` artifacts, provide the HTML source.',
					minLength: 1,
				},
			},
			required: ['body', 'issue_number', 'name', 'owner', 'repo'],
		},
		output: { $ref: 'issue-artifact' },
		empty: false,
		bodyAlternatives: [],
	}),
	'issues.createLabel': () => ({
		id: 'issues.createLabel',
		method: 'POST',
		path: '/repos/{owner}/{repo}/labels',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['name', 'body', 'name'],
			['color', 'body', 'color'],
			['description', 'body', 'description'],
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
				name: {
					type: 'string',
					description:
						'The name of the label. Emoji can be added to label names, using either native emoji or colon-style markup. For example, typing `:strawberry:` will render the emoji ![:strawberry:](https://github.githubassets.com/images/icons/emoji/unicode/1f353.png ":strawberry:"). For a full list of available emoji and codes, see "[Emoji cheat sheet](https://github.com/ikatyang/emoji-cheat-sheet)."',
				},
				color: {
					type: 'string',
					description:
						'The [hexadecimal color code](http://www.color-hex.com/) for the label, without the leading `#`.',
				},
				description: {
					type: 'string',
					description:
						'A short description of the label. Must be 100 characters or fewer.',
				},
			},
			required: ['name', 'owner', 'repo'],
		},
		output: { $ref: 'label' },
		empty: false,
		bodyAlternatives: [],
	}),
	'issues.createMilestone': () => ({
		id: 'issues.createMilestone',
		method: 'POST',
		path: '/repos/{owner}/{repo}/milestones',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['title', 'body', 'title'],
			['state', 'body', 'state'],
			['description', 'body', 'description'],
			['due_on', 'body', 'due_on'],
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
				title: { type: 'string', description: 'The title of the milestone.' },
				state: {
					type: 'string',
					description: 'The state of the milestone. Either `open` or `closed`.',
					enum: ['open', 'closed'],
				},
				description: {
					type: 'string',
					description: 'A description of the milestone.',
				},
				due_on: {
					type: 'string',
					format: 'date-time',
					description:
						'The milestone due date. This is a timestamp in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format: `YYYY-MM-DDTHH:MM:SSZ`.',
				},
			},
			required: ['owner', 'repo', 'title'],
		},
		output: { $ref: 'milestone' },
		empty: false,
		bodyAlternatives: [],
	}),
	'issues.deleteIssueArtifact': () => ({
		id: 'issues.deleteIssueArtifact',
		method: 'DELETE',
		path: '/repos/{owner}/{repo}/issues/{issue_number}/artifacts/{artifact_number}',
		request: 'none',
		response: 'empty',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['issue_number', 'path', 'issue_number'],
			['artifact_number', 'path', 'artifact_number'],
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
				issue_number: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The number that identifies the issue.',
				},
				artifact_number: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The artifact number within the issue.',
				},
			},
			required: ['artifact_number', 'issue_number', 'owner', 'repo'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'issues.deleteIssueFieldValue': () => ({
		id: 'issues.deleteIssueFieldValue',
		method: 'DELETE',
		path: '/repos/{owner}/{repo}/issues/{issue_number}/issue-field-values/{issue_field_id}',
		request: 'none',
		response: 'empty',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['issue_number', 'path', 'issue_number'],
			['issue_field_id', 'path', 'issue_field_id'],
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
				issue_number: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The number that identifies the issue.',
				},
				issue_field_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the issue field.',
				},
			},
			required: ['issue_field_id', 'issue_number', 'owner', 'repo'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'issues.deleteLabel': () => ({
		id: 'issues.deleteLabel',
		method: 'DELETE',
		path: '/repos/{owner}/{repo}/labels/{name}',
		request: 'none',
		response: 'empty',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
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
				name: { type: 'string' },
			},
			required: ['name', 'owner', 'repo'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'issues.deleteMilestone': () => ({
		id: 'issues.deleteMilestone',
		method: 'DELETE',
		path: '/repos/{owner}/{repo}/milestones/{milestone_number}',
		request: 'none',
		response: 'empty',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['milestone_number', 'path', 'milestone_number'],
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
				milestone_number: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The number that identifies the milestone.',
				},
			},
			required: ['milestone_number', 'owner', 'repo'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'issues.dismissSuggestion': () => ({
		id: 'issues.dismissSuggestion',
		method: 'POST',
		path: '/repos/{owner}/{repo}/issues/{issue_number}/suggestions/{suggestion_id}/dismiss',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['issue_number', 'path', 'issue_number'],
			['suggestion_id', 'path', 'suggestion_id'],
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
				issue_number: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The number that identifies the issue.',
				},
				suggestion_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the suggestion.',
				},
			},
			required: ['issue_number', 'owner', 'repo', 'suggestion_id'],
		},
		output: { $ref: 'issue-suggestion' },
		empty: false,
		bodyAlternatives: [],
	}),
	'issues.getEvent': () => ({
		id: 'issues.getEvent',
		method: 'GET',
		path: '/repos/{owner}/{repo}/issues/events/{event_id}',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['event_id', 'path', 'event_id'],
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
				event_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
				},
			},
			required: ['event_id', 'owner', 'repo'],
		},
		output: { $ref: 'issue-event' },
		empty: false,
		bodyAlternatives: [],
	}),
	'issues.getIssueArtifact': () => ({
		id: 'issues.getIssueArtifact',
		method: 'GET',
		path: '/repos/{owner}/{repo}/issues/{issue_number}/artifacts/{artifact_number}',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['issue_number', 'path', 'issue_number'],
			['artifact_number', 'path', 'artifact_number'],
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
				issue_number: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The number that identifies the issue.',
				},
				artifact_number: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The artifact number within the issue.',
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
			required: ['artifact_number', 'issue_number', 'owner', 'repo'],
		},
		output: {
			oneOf: [
				{ $ref: 'issue-artifact' },
				{
					type: 'object',
					required: ['artifact', 'versions', 'has_next_page', 'total_count'],
					properties: {
						artifact: { $ref: 'issue-artifact' },
						has_next_page: {
							type: 'boolean',
							description:
								'Whether another page of retained versions is available.',
						},
						total_count: {
							type: 'integer',
							description: 'The number of retained artifact versions.',
							minimum: 0,
						},
						versions: {
							type: 'array',
							description:
								'The artifact version history, ordered from newest to oldest.',
							items: {
								type: 'object',
								required: [
									'version',
									'name',
									'body',
									'body_html',
									'created_at',
									'actor',
								],
								properties: {
									version: {
										type: 'integer',
										description: 'The sequential version number.',
									},
									name: {
										type: 'string',
										description: 'The artifact name at this version.',
									},
									body: {
										type: 'string',
										description: 'The artifact content at this version.',
									},
									body_html: {
										type: 'string',
										nullable: true,
										description:
											"The artifact content at this version rendered as HTML, or `null` if rendering times out or is skipped to protect the response's time budget. The raw content remains available in `body`.",
									},
									created_at: {
										type: 'string',
										format: 'date-time',
										nullable: true,
										description: 'The time this version was created.',
									},
									actor: {
										type: 'object',
										nullable: true,
										description:
											'The user or integration that created this version.',
										required: ['login', 'id'],
										properties: {
											login: { type: 'string' },
											id: { type: 'integer', format: 'int64' },
										},
									},
								},
							},
						},
					},
				},
			],
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'issues.getLabel': () => ({
		id: 'issues.getLabel',
		method: 'GET',
		path: '/repos/{owner}/{repo}/labels/{name}',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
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
				name: { type: 'string' },
			},
			required: ['name', 'owner', 'repo'],
		},
		output: { $ref: 'label' },
		empty: false,
		bodyAlternatives: [],
	}),
	'issues.getMilestone': () => ({
		id: 'issues.getMilestone',
		method: 'GET',
		path: '/repos/{owner}/{repo}/milestones/{milestone_number}',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['milestone_number', 'path', 'milestone_number'],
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
				milestone_number: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The number that identifies the milestone.',
				},
			},
			required: ['milestone_number', 'owner', 'repo'],
		},
		output: { $ref: 'milestone' },
		empty: false,
		bodyAlternatives: [],
	}),
	'issues.getParent': () => ({
		id: 'issues.getParent',
		method: 'GET',
		path: '/repos/{owner}/{repo}/issues/{issue_number}/parent',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['issue_number', 'path', 'issue_number'],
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
				issue_number: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The number that identifies the issue.',
				},
			},
			required: ['issue_number', 'owner', 'repo'],
		},
		output: { $ref: 'issue' },
		empty: false,
		bodyAlternatives: [],
	}),
	'issues.listAcrossRepositories': () => ({
		id: 'issues.listAcrossRepositories',
		method: 'GET',
		path: '/issues',
		request: 'none',
		response: 'json',
		fields: [
			['filter', 'query', 'filter'],
			['state', 'query', 'state'],
			['labels', 'query', 'labels'],
			['sort', 'query', 'sort'],
			['direction', 'query', 'direction'],
			['since', 'query', 'since'],
			['collab', 'query', 'collab'],
			['orgs', 'query', 'orgs'],
			['owned', 'query', 'owned'],
			['pulls', 'query', 'pulls'],
			['per_page', 'query', 'per_page'],
			['page', 'query', 'page'],
		],
		input: {
			type: 'object',
			properties: {
				filter: {
					type: 'string',
					enum: [
						'assigned',
						'created',
						'mentioned',
						'subscribed',
						'repos',
						'all',
					],
					description:
						"Indicates which sorts of issues to return. `assigned` means issues assigned to you. `created` means issues created by you. `mentioned` means issues mentioning you. `subscribed` means issues you're subscribed to updates for. `all` or `repos` means all issues you can see, regardless of participation or creation.",
				},
				state: {
					type: 'string',
					enum: ['open', 'closed', 'all'],
					description: 'Indicates the state of the issues to return.',
				},
				labels: {
					type: 'string',
					description:
						'A list of comma separated label names. Example: `bug,ui,@high`',
				},
				sort: {
					type: 'string',
					enum: ['created', 'updated', 'comments'],
					description: 'What to sort results by.',
				},
				direction: {
					type: 'string',
					enum: ['asc', 'desc'],
					description: 'The direction to sort the results by.',
				},
				since: {
					type: 'string',
					format: 'date-time',
					description:
						'Only show results that were last updated after the given time. This is a timestamp in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format: `YYYY-MM-DDTHH:MM:SSZ`.',
				},
				collab: { type: 'boolean' },
				orgs: { type: 'boolean' },
				owned: { type: 'boolean' },
				pulls: { type: 'boolean' },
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
		output: { type: 'array', items: { $ref: 'issue' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'issues.listAssignees': () => ({
		id: 'issues.listAssignees',
		method: 'GET',
		path: '/repos/{owner}/{repo}/assignees',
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
	'issues.listDependenciesBlockedBy': () => ({
		id: 'issues.listDependenciesBlockedBy',
		method: 'GET',
		path: '/repos/{owner}/{repo}/issues/{issue_number}/dependencies/blocked_by',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['issue_number', 'path', 'issue_number'],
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
				issue_number: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The number that identifies the issue.',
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
			required: ['issue_number', 'owner', 'repo'],
		},
		output: { type: 'array', items: { $ref: 'issue' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'issues.listDependenciesBlocking': () => ({
		id: 'issues.listDependenciesBlocking',
		method: 'GET',
		path: '/repos/{owner}/{repo}/issues/{issue_number}/dependencies/blocking',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['issue_number', 'path', 'issue_number'],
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
				issue_number: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The number that identifies the issue.',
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
			required: ['issue_number', 'owner', 'repo'],
		},
		output: { type: 'array', items: { $ref: 'issue' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'issues.listEvents': () => ({
		id: 'issues.listEvents',
		method: 'GET',
		path: '/repos/{owner}/{repo}/issues/{issue_number}/events',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['issue_number', 'path', 'issue_number'],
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
				issue_number: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The number that identifies the issue.',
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
			required: ['issue_number', 'owner', 'repo'],
		},
		output: { type: 'array', items: { $ref: 'issue-event-for-issue' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'issues.listEventsForRepo': () => ({
		id: 'issues.listEventsForRepo',
		method: 'GET',
		path: '/repos/{owner}/{repo}/issues/events',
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
		output: { type: 'array', items: { $ref: 'issue-event' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'issues.listEventsForTimeline': () => ({
		id: 'issues.listEventsForTimeline',
		method: 'GET',
		path: '/repos/{owner}/{repo}/issues/{issue_number}/timeline',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['issue_number', 'path', 'issue_number'],
			['per_page', 'query', 'per_page'],
			['page', 'query', 'page'],
			['exclude', 'query', 'exclude'],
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
				issue_number: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The number that identifies the issue.',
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
				exclude: {
					type: 'string',
					description:
						'A comma-separated list of timeline event names to exclude from the response.',
				},
			},
			required: ['issue_number', 'owner', 'repo'],
		},
		output: { type: 'array', items: { $ref: 'timeline-issue-events' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'issues.listForOrg': () => ({
		id: 'issues.listForOrg',
		method: 'GET',
		path: '/orgs/{org}/issues',
		request: 'none',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['filter', 'query', 'filter'],
			['state', 'query', 'state'],
			['labels', 'query', 'labels'],
			['type', 'query', 'type'],
			['sort', 'query', 'sort'],
			['direction', 'query', 'direction'],
			['since', 'query', 'since'],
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
				filter: {
					type: 'string',
					enum: [
						'assigned',
						'created',
						'mentioned',
						'subscribed',
						'repos',
						'all',
					],
					description:
						"Indicates which sorts of issues to return. `assigned` means issues assigned to you. `created` means issues created by you. `mentioned` means issues mentioning you. `subscribed` means issues you're subscribed to updates for. `all` or `repos` means all issues you can see, regardless of participation or creation.",
				},
				state: {
					type: 'string',
					enum: ['open', 'closed', 'all'],
					description: 'Indicates the state of the issues to return.',
				},
				labels: {
					type: 'string',
					description:
						'A list of comma separated label names. Example: `bug,ui,@high`',
				},
				type: {
					type: 'string',
					description: 'Can be the name of an issue type.',
				},
				sort: {
					type: 'string',
					enum: ['created', 'updated', 'comments'],
					description: 'What to sort results by.',
				},
				direction: {
					type: 'string',
					enum: ['asc', 'desc'],
					description: 'The direction to sort the results by.',
				},
				since: {
					type: 'string',
					format: 'date-time',
					description:
						'Only show results that were last updated after the given time. This is a timestamp in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format: `YYYY-MM-DDTHH:MM:SSZ`.',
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
		output: { type: 'array', items: { $ref: 'issue' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'issues.listIssueArtifacts': () => ({
		id: 'issues.listIssueArtifacts',
		method: 'GET',
		path: '/repos/{owner}/{repo}/issues/{issue_number}/artifacts',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['issue_number', 'path', 'issue_number'],
			['type', 'query', 'type'],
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
				issue_number: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The number that identifies the issue.',
				},
				type: {
					type: 'string',
					enum: ['generic', 'link', 'plan', 'embedded_html'],
					description: 'The artifact type to return.',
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
			required: ['issue_number', 'owner', 'repo'],
		},
		output: { type: 'array', items: { $ref: 'issue-artifact' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'issues.listIssueFieldValuesForIssue': () => ({
		id: 'issues.listIssueFieldValuesForIssue',
		method: 'GET',
		path: '/repos/{owner}/{repo}/issues/{issue_number}/issue-field-values',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['issue_number', 'path', 'issue_number'],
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
				issue_number: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The number that identifies the issue.',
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
			required: ['issue_number', 'owner', 'repo'],
		},
		output: { type: 'array', items: { $ref: 'issue-field-value' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'issues.listLabelsForMilestone': () => ({
		id: 'issues.listLabelsForMilestone',
		method: 'GET',
		path: '/repos/{owner}/{repo}/milestones/{milestone_number}/labels',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['milestone_number', 'path', 'milestone_number'],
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
				milestone_number: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The number that identifies the milestone.',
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
			required: ['milestone_number', 'owner', 'repo'],
		},
		output: { type: 'array', items: { $ref: 'label' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'issues.listLabelsForRepo': () => ({
		id: 'issues.listLabelsForRepo',
		method: 'GET',
		path: '/repos/{owner}/{repo}/labels',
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
		output: { type: 'array', items: { $ref: 'label' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'issues.listLabelsOnIssue': () => ({
		id: 'issues.listLabelsOnIssue',
		method: 'GET',
		path: '/repos/{owner}/{repo}/issues/{issue_number}/labels',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['issue_number', 'path', 'issue_number'],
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
				issue_number: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The number that identifies the issue.',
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
			required: ['issue_number', 'owner', 'repo'],
		},
		output: { type: 'array', items: { $ref: 'label' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'issues.listMilestones': () => ({
		id: 'issues.listMilestones',
		method: 'GET',
		path: '/repos/{owner}/{repo}/milestones',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['state', 'query', 'state'],
			['sort', 'query', 'sort'],
			['direction', 'query', 'direction'],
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
				state: {
					type: 'string',
					enum: ['open', 'closed', 'all'],
					description:
						'The state of the milestone. Either `open`, `closed`, or `all`.',
				},
				sort: {
					type: 'string',
					enum: ['due_on', 'completeness'],
					description:
						'What to sort results by. Either `due_on` or `completeness`.',
				},
				direction: {
					type: 'string',
					enum: ['asc', 'desc'],
					description: 'The direction of the sort. Either `asc` or `desc`.',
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
		output: { type: 'array', items: { $ref: 'milestone' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'issues.listRelatesTo': () => ({
		id: 'issues.listRelatesTo',
		method: 'GET',
		path: '/repos/{owner}/{repo}/issues/{issue_number}/relates_to',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['issue_number', 'path', 'issue_number'],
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
				issue_number: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The number that identifies the issue.',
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
			required: ['issue_number', 'owner', 'repo'],
		},
		output: { type: 'array', items: { $ref: 'issue' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'issues.listSubIssues': () => ({
		id: 'issues.listSubIssues',
		method: 'GET',
		path: '/repos/{owner}/{repo}/issues/{issue_number}/sub_issues',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['issue_number', 'path', 'issue_number'],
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
				issue_number: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The number that identifies the issue.',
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
			required: ['issue_number', 'owner', 'repo'],
		},
		output: { type: 'array', items: { $ref: 'issue' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'issues.listSuggestions': () => ({
		id: 'issues.listSuggestions',
		method: 'GET',
		path: '/repos/{owner}/{repo}/issues/{issue_number}/suggestions',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['issue_number', 'path', 'issue_number'],
			['state', 'query', 'state'],
			['action', 'query', 'action'],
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
				issue_number: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The number that identifies the issue.',
				},
				state: {
					type: 'string',
					enum: [
						'pending',
						'applied',
						'approved',
						'dismissed',
						'replaced',
						'invalidated',
						'all',
					],
					description: 'Filter suggestions by their state.',
				},
				action: {
					type: 'string',
					enum: [
						'set_type',
						'add_label',
						'add_field',
						'add_assignee',
						'close_issue',
					],
					description: 'Filter suggestions by the change they propose.',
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
			required: ['issue_number', 'owner', 'repo'],
		},
		output: { type: 'array', items: { $ref: 'issue-suggestion' } },
		empty: false,
		bodyAlternatives: [],
	}),
};
