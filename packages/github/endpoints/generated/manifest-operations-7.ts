// Generated from github/rest-api-description@cc4c0f2eadf3 (2022-11-28). Run the GitHub generator to update.
// Entries are GithubOperation values; manifest.ts reads them.
export const operationData7: Record<string, () => unknown> = {
	'codeSecurity.updateConfiguration': () => ({
		id: 'codeSecurity.updateConfiguration',
		method: 'PATCH',
		path: '/orgs/{org}/code-security/configurations/{configuration_id}',
		request: 'json',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['configuration_id', 'path', 'configuration_id'],
			['name', 'body', 'name'],
			['description', 'body', 'description'],
			['advanced_security', 'body', 'advanced_security'],
			['code_security', 'body', 'code_security'],
			['dependency_graph', 'body', 'dependency_graph'],
			[
				'dependency_graph_autosubmit_action',
				'body',
				'dependency_graph_autosubmit_action',
			],
			[
				'dependency_graph_autosubmit_action_options',
				'body',
				'dependency_graph_autosubmit_action_options',
			],
			['dependabot_alerts', 'body', 'dependabot_alerts'],
			['dependabot_reachability', 'body', 'dependabot_reachability'],
			['dependabot_security_updates', 'body', 'dependabot_security_updates'],
			[
				'dependabot_delegated_alert_dismissal',
				'body',
				'dependabot_delegated_alert_dismissal',
			],
			['code_scanning_default_setup', 'body', 'code_scanning_default_setup'],
			[
				'code_scanning_default_setup_options',
				'body',
				'code_scanning_default_setup_options',
			],
			['code_scanning_options', 'body', 'code_scanning_options'],
			[
				'code_scanning_delegated_alert_dismissal',
				'body',
				'code_scanning_delegated_alert_dismissal',
			],
			['secret_protection', 'body', 'secret_protection'],
			['secret_scanning', 'body', 'secret_scanning'],
			[
				'secret_scanning_push_protection',
				'body',
				'secret_scanning_push_protection',
			],
			[
				'secret_scanning_delegated_bypass',
				'body',
				'secret_scanning_delegated_bypass',
			],
			[
				'secret_scanning_delegated_bypass_options',
				'body',
				'secret_scanning_delegated_bypass_options',
			],
			[
				'secret_scanning_validity_checks',
				'body',
				'secret_scanning_validity_checks',
			],
			[
				'secret_scanning_non_provider_patterns',
				'body',
				'secret_scanning_non_provider_patterns',
			],
			[
				'secret_scanning_generic_secrets',
				'body',
				'secret_scanning_generic_secrets',
			],
			[
				'secret_scanning_generic_secrets_push_protection',
				'body',
				'secret_scanning_generic_secrets_push_protection',
			],
			[
				'secret_scanning_delegated_alert_dismissal',
				'body',
				'secret_scanning_delegated_alert_dismissal',
			],
			[
				'secret_scanning_extended_metadata',
				'body',
				'secret_scanning_extended_metadata',
			],
			[
				'private_vulnerability_reporting',
				'body',
				'private_vulnerability_reporting',
			],
			['enforcement', 'body', 'enforcement'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				configuration_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description:
						'The unique identifier of the code security configuration.',
				},
				name: {
					type: 'string',
					description:
						'The name of the code security configuration. Must be unique within the organization.',
				},
				description: {
					type: 'string',
					description: 'A description of the code security configuration',
					maxLength: 255,
				},
				advanced_security: {
					type: 'string',
					description:
						'The enablement status of GitHub Advanced Security features. `enabled` will enable both Code Security and Secret Protection features. > [!WARNING] > `code_security` and `secret_protection` are deprecated values for this field. Prefer the individual `code_security` and `secret_protection` fields to set the status of these features.',
					enum: ['enabled', 'disabled', 'code_security', 'secret_protection'],
				},
				code_security: {
					type: 'string',
					description:
						'The enablement status of GitHub Code Security features.',
					enum: ['enabled', 'disabled', 'not_set'],
				},
				dependency_graph: {
					type: 'string',
					description: 'The enablement status of Dependency Graph',
					enum: ['enabled', 'disabled', 'not_set'],
				},
				dependency_graph_autosubmit_action: {
					type: 'string',
					description:
						'The enablement status of Automatic dependency submission',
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
						"The enablement status of reachability analysis for Dependabot. Only available for organizations with access to reachability analysis. Requires Dependabot alerts to be enabled when set to `enabled`. Must be `disabled` when Dependabot alerts is `disabled`. `not_set` leaves existing repository settings unchanged. Omit this field to preserve the configuration's current value.",
					enum: ['enabled', 'disabled', 'not_set'],
				},
				dependabot_security_updates: {
					type: 'string',
					description: 'The enablement status of Dependabot security updates',
					enum: ['enabled', 'disabled', 'not_set'],
				},
				dependabot_delegated_alert_dismissal: {
					type: 'string',
					description:
						'The enablement status of Dependabot delegated alert dismissal. Requires Dependabot alerts to be enabled.',
					enum: ['enabled', 'disabled', 'not_set'],
				},
				code_scanning_default_setup: {
					type: 'string',
					description: 'The enablement status of code scanning default setup',
					enum: ['enabled', 'disabled', 'not_set'],
				},
				code_scanning_default_setup_options: {
					$ref: 'code-scanning-default-setup-options',
				},
				code_scanning_options: { $ref: 'code-scanning-options' },
				code_scanning_delegated_alert_dismissal: {
					type: 'string',
					description:
						'The enablement status of code scanning delegated alert dismissal',
					enum: ['enabled', 'disabled', 'not_set'],
				},
				secret_protection: {
					type: 'string',
					description:
						'The enablement status of GitHub Secret Protection features.',
					enum: ['enabled', 'disabled', 'not_set'],
				},
				secret_scanning: {
					type: 'string',
					description: 'The enablement status of secret scanning',
					enum: ['enabled', 'disabled', 'not_set'],
				},
				secret_scanning_push_protection: {
					type: 'string',
					description:
						'The enablement status of secret scanning push protection',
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
								},
							},
						},
					},
				},
				secret_scanning_validity_checks: {
					type: 'string',
					description:
						'The enablement status of secret scanning validity checks',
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
					description:
						'The enablement status of generic secrets push protection',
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
					description:
						'The enablement status of private vulnerability reporting',
					enum: ['enabled', 'disabled', 'not_set'],
				},
				enforcement: {
					type: 'string',
					description: 'The enforcement status for a security configuration',
					enum: ['enforced', 'unenforced'],
				},
			},
			required: ['configuration_id', 'org'],
		},
		output: { $ref: 'code-security-configuration' },
		empty: true,
		bodyAlternatives: [],
	}),
	'codeSecurity.updateEnterpriseConfiguration': () => ({
		id: 'codeSecurity.updateEnterpriseConfiguration',
		method: 'PATCH',
		path: '/enterprises/{enterprise}/code-security/configurations/{configuration_id}',
		request: 'json',
		response: 'json',
		fields: [
			['enterprise', 'path', 'enterprise'],
			['configuration_id', 'path', 'configuration_id'],
			['name', 'body', 'name'],
			['description', 'body', 'description'],
			['advanced_security', 'body', 'advanced_security'],
			['code_security', 'body', 'code_security'],
			['dependency_graph', 'body', 'dependency_graph'],
			[
				'dependency_graph_autosubmit_action',
				'body',
				'dependency_graph_autosubmit_action',
			],
			[
				'dependency_graph_autosubmit_action_options',
				'body',
				'dependency_graph_autosubmit_action_options',
			],
			['dependabot_alerts', 'body', 'dependabot_alerts'],
			['dependabot_reachability', 'body', 'dependabot_reachability'],
			['dependabot_security_updates', 'body', 'dependabot_security_updates'],
			['code_scanning_default_setup', 'body', 'code_scanning_default_setup'],
			[
				'code_scanning_default_setup_options',
				'body',
				'code_scanning_default_setup_options',
			],
			['code_scanning_options', 'body', 'code_scanning_options'],
			[
				'code_scanning_delegated_alert_dismissal',
				'body',
				'code_scanning_delegated_alert_dismissal',
			],
			['secret_protection', 'body', 'secret_protection'],
			['secret_scanning', 'body', 'secret_scanning'],
			[
				'secret_scanning_push_protection',
				'body',
				'secret_scanning_push_protection',
			],
			[
				'secret_scanning_validity_checks',
				'body',
				'secret_scanning_validity_checks',
			],
			[
				'secret_scanning_non_provider_patterns',
				'body',
				'secret_scanning_non_provider_patterns',
			],
			[
				'secret_scanning_generic_secrets',
				'body',
				'secret_scanning_generic_secrets',
			],
			[
				'secret_scanning_generic_secrets_push_protection',
				'body',
				'secret_scanning_generic_secrets_push_protection',
			],
			[
				'secret_scanning_delegated_alert_dismissal',
				'body',
				'secret_scanning_delegated_alert_dismissal',
			],
			[
				'secret_scanning_extended_metadata',
				'body',
				'secret_scanning_extended_metadata',
			],
			[
				'private_vulnerability_reporting',
				'body',
				'private_vulnerability_reporting',
			],
			['enforcement', 'body', 'enforcement'],
		],
		input: {
			type: 'object',
			properties: {
				enterprise: {
					type: 'string',
					description: 'The slug version of the enterprise name.',
				},
				configuration_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description:
						'The unique identifier of the code security configuration.',
				},
				name: {
					type: 'string',
					description:
						'The name of the code security configuration. Must be unique across the enterprise.',
				},
				description: {
					type: 'string',
					description: 'A description of the code security configuration',
					maxLength: 255,
				},
				advanced_security: {
					type: 'string',
					description:
						'The enablement status of GitHub Advanced Security features. `enabled` will enable both Code Security and Secret Protection features. > [!WARNING] > `code_security` and `secret_protection` are deprecated values for this field. Prefer the individual `code_security` and `secret_protection` fields to set the status of these features.',
					enum: ['enabled', 'disabled', 'code_security', 'secret_protection'],
				},
				code_security: {
					type: 'string',
					description:
						'The enablement status of GitHub Code Security features.',
					enum: ['enabled', 'disabled', 'not_set'],
				},
				dependency_graph: {
					type: 'string',
					description: 'The enablement status of Dependency Graph',
					enum: ['enabled', 'disabled', 'not_set'],
				},
				dependency_graph_autosubmit_action: {
					type: 'string',
					description:
						'The enablement status of Automatic dependency submission',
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
						"The enablement status of reachability analysis for Dependabot. Only available for enterprises with access to reachability analysis. Requires Dependabot alerts to be enabled when set to `enabled`. Must be `disabled` when Dependabot alerts is `disabled`. `not_set` leaves existing repository settings unchanged. Omit this field to preserve the configuration's current value.",
					enum: ['enabled', 'disabled', 'not_set'],
				},
				dependabot_security_updates: {
					type: 'string',
					description: 'The enablement status of Dependabot security updates',
					enum: ['enabled', 'disabled', 'not_set'],
				},
				code_scanning_default_setup: {
					type: 'string',
					description: 'The enablement status of code scanning default setup',
					enum: ['enabled', 'disabled', 'not_set'],
				},
				code_scanning_default_setup_options: {
					$ref: 'code-scanning-default-setup-options',
				},
				code_scanning_options: { $ref: 'code-scanning-options' },
				code_scanning_delegated_alert_dismissal: {
					type: 'string',
					description:
						'The enablement status of code scanning delegated alert dismissal',
					enum: ['enabled', 'disabled', 'not_set'],
				},
				secret_protection: {
					type: 'string',
					description:
						'The enablement status of GitHub Secret Protection features.',
					enum: ['enabled', 'disabled', 'not_set'],
				},
				secret_scanning: {
					type: 'string',
					description: 'The enablement status of secret scanning',
					enum: ['enabled', 'disabled', 'not_set'],
				},
				secret_scanning_push_protection: {
					type: 'string',
					description:
						'The enablement status of secret scanning push protection',
					enum: ['enabled', 'disabled', 'not_set'],
				},
				secret_scanning_validity_checks: {
					type: 'string',
					description:
						'The enablement status of secret scanning validity checks',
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
					description:
						'The enablement status of generic secrets push protection',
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
					description:
						'The enablement status of private vulnerability reporting',
					enum: ['enabled', 'disabled', 'not_set'],
				},
				enforcement: {
					type: 'string',
					description: 'The enforcement status for a security configuration',
					enum: ['enforced', 'unenforced', 'enterprise_enforced'],
				},
			},
			required: ['configuration_id', 'enterprise'],
		},
		output: { $ref: 'code-security-configuration' },
		empty: false,
		bodyAlternatives: [],
	}),
	'codesOfConduct.getAllCodesOfConduct': () => ({
		id: 'codesOfConduct.getAllCodesOfConduct',
		method: 'GET',
		path: '/codes_of_conduct',
		request: 'none',
		response: 'json',
		fields: [],
		input: { type: 'object', properties: {}, required: [] },
		output: { type: 'array', items: { $ref: 'code-of-conduct' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'codesOfConduct.getConductCode': () => ({
		id: 'codesOfConduct.getConductCode',
		method: 'GET',
		path: '/codes_of_conduct/{key}',
		request: 'none',
		response: 'json',
		fields: [['key', 'path', 'key']],
		input: {
			type: 'object',
			properties: { key: { type: 'string' } },
			required: ['key'],
		},
		output: { $ref: 'code-of-conduct' },
		empty: false,
		bodyAlternatives: [],
	}),
	'codespaces.addRepositoryForSecretForAuthenticatedUser': () => ({
		id: 'codespaces.addRepositoryForSecretForAuthenticatedUser',
		method: 'PUT',
		path: '/user/codespaces/secrets/{secret_name}/repositories/{repository_id}',
		request: 'none',
		response: 'empty',
		fields: [
			['secret_name', 'path', 'secret_name'],
			['repository_id', 'path', 'repository_id'],
		],
		input: {
			type: 'object',
			properties: {
				secret_name: { type: 'string', description: 'The name of the secret.' },
				repository_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
				},
			},
			required: ['repository_id', 'secret_name'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'codespaces.addSelectedRepoToOrgSecret': () => ({
		id: 'codespaces.addSelectedRepoToOrgSecret',
		method: 'PUT',
		path: '/orgs/{org}/codespaces/secrets/{secret_name}/repositories/{repository_id}',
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
	'codespaces.checkPermissionsForDevcontainer': () => ({
		id: 'codespaces.checkPermissionsForDevcontainer',
		method: 'GET',
		path: '/repos/{owner}/{repo}/codespaces/permissions_check',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['ref', 'query', 'ref'],
			['devcontainer_path', 'query', 'devcontainer_path'],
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
						'The git reference that points to the location of the devcontainer configuration to use for the permission check. The value of `ref` will typically be a branch name (`heads/BRANCH_NAME`). For more information, see "[Git References](https://git-scm.com/book/en/v2/Git-Internals-Git-References)" in the Git documentation.',
				},
				devcontainer_path: {
					type: 'string',
					description:
						'Path to the devcontainer.json configuration to use for the permission check.',
				},
			},
			required: ['devcontainer_path', 'owner', 'ref', 'repo'],
		},
		output: { $ref: 'codespaces-permissions-check-for-devcontainer' },
		empty: false,
		bodyAlternatives: [],
	}),
	'codespaces.codespaceMachinesForAuthenticatedUser': () => ({
		id: 'codespaces.codespaceMachinesForAuthenticatedUser',
		method: 'GET',
		path: '/user/codespaces/{codespace_name}/machines',
		request: 'none',
		response: 'json',
		fields: [['codespace_name', 'path', 'codespace_name']],
		input: {
			type: 'object',
			properties: {
				codespace_name: {
					type: 'string',
					description: 'The name of the codespace.',
				},
			},
			required: ['codespace_name'],
		},
		output: {
			type: 'object',
			required: ['total_count', 'machines'],
			properties: {
				total_count: { type: 'integer' },
				machines: { type: 'array', items: { $ref: 'codespace-machine' } },
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'codespaces.createForAuthenticatedUser': () => ({
		id: 'codespaces.createForAuthenticatedUser',
		method: 'POST',
		path: '/user/codespaces',
		request: 'json',
		response: 'json',
		fields: [
			['repository_id', 'body', 'repository_id'],
			['ref', 'body', 'ref'],
			['location', 'body', 'location'],
			['geo', 'body', 'geo'],
			['client_ip', 'body', 'client_ip'],
			['machine', 'body', 'machine'],
			['devcontainer_path', 'body', 'devcontainer_path'],
			[
				'multi_repo_permissions_opt_out',
				'body',
				'multi_repo_permissions_opt_out',
			],
			['working_directory', 'body', 'working_directory'],
			['idle_timeout_minutes', 'body', 'idle_timeout_minutes'],
			['display_name', 'body', 'display_name'],
			['retention_period_minutes', 'body', 'retention_period_minutes'],
			['pull_request', 'body', 'pull_request'],
		],
		input: {
			type: 'object',
			properties: {
				repository_id: {
					type: 'integer',
					description: 'Repository id for this codespace',
				},
				ref: {
					type: 'string',
					description: 'Git ref (typically a branch name) for this codespace',
				},
				location: {
					type: 'string',
					description:
						'The requested location for a new codespace. Best efforts are made to respect this upon creation. Assigned by IP if not provided.',
				},
				geo: {
					type: 'string',
					description:
						'The geographic area for this codespace. If not specified, the value is assigned by IP. This property replaces `location`, which is closing down.',
					enum: ['EuropeWest', 'SoutheastAsia', 'UsEast', 'UsWest'],
				},
				client_ip: {
					type: 'string',
					description: 'IP for location auto-detection when proxying a request',
				},
				machine: {
					type: 'string',
					description: 'Machine type to use for this codespace',
				},
				devcontainer_path: {
					type: 'string',
					description:
						'Path to devcontainer.json config to use for this codespace',
				},
				multi_repo_permissions_opt_out: {
					type: 'boolean',
					description:
						'Whether to authorize requested permissions from devcontainer.json',
				},
				working_directory: {
					type: 'string',
					description: 'Working directory for this codespace',
				},
				idle_timeout_minutes: {
					type: 'integer',
					description: 'Time in minutes before codespace stops from inactivity',
				},
				display_name: {
					type: 'string',
					description: 'Display name for this codespace',
				},
				retention_period_minutes: {
					type: 'integer',
					description:
						'Duration in minutes after codespace has gone idle in which it will be deleted. Must be integer minutes between 0 and 43200 (30 days).',
				},
				pull_request: {
					type: 'object',
					description: 'Pull request number for this codespace',
					required: ['pull_request_number', 'repository_id'],
					properties: {
						pull_request_number: {
							type: 'integer',
							description: 'Pull request number',
						},
						repository_id: {
							type: 'integer',
							description: 'Repository id for this codespace',
						},
					},
				},
			},
			required: [],
		},
		output: { $ref: 'codespace' },
		empty: false,
		bodyAlternatives: [],
	}),
	'codespaces.createOrUpdateOrgSecret': () => ({
		id: 'codespaces.createOrUpdateOrgSecret',
		method: 'PUT',
		path: '/orgs/{org}/codespaces/secrets/{secret_name}',
		request: 'json',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['secret_name', 'path', 'secret_name'],
			['encrypted_value', 'body', 'encrypted_value'],
			['key_id', 'body', 'key_id'],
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
				secret_name: { type: 'string', description: 'The name of the secret.' },
				encrypted_value: {
					type: 'string',
					description:
						'The value for your secret, encrypted with [LibSodium](https://libsodium.gitbook.io/doc/bindings_for_other_languages) using the public key retrieved from the [Get an organization public key](https://docs.github.com/rest/codespaces/organization-secrets#get-an-organization-public-key) endpoint.',
					pattern:
						'^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=|[A-Za-z0-9+/]{4})$',
				},
				key_id: {
					type: 'string',
					description: 'The ID of the key you used to encrypt the secret.',
				},
				visibility: {
					type: 'string',
					description:
						'Which type of organization repositories have access to the organization secret. `selected` means only the repositories specified by `selected_repository_ids` can access the secret.',
					enum: ['all', 'private', 'selected'],
				},
				selected_repository_ids: {
					type: 'array',
					description:
						'An array of repository IDs that can access the organization secret. You can only provide a list of repository IDs when the `visibility` is set to `selected`. You can manage the list of selected repositories using the [List selected repositories for an organization secret](https://docs.github.com/rest/codespaces/organization-secrets#list-selected-repositories-for-an-organization-secret), [Set selected repositories for an organization secret](https://docs.github.com/rest/codespaces/organization-secrets#set-selected-repositories-for-an-organization-secret), and [Remove selected repository...',
					items: { type: 'integer' },
				},
			},
			required: ['org', 'secret_name', 'visibility'],
		},
		output: { $ref: 'empty-object' },
		empty: true,
		bodyAlternatives: [],
	}),
	'codespaces.createOrUpdateRepoSecret': () => ({
		id: 'codespaces.createOrUpdateRepoSecret',
		method: 'PUT',
		path: '/repos/{owner}/{repo}/codespaces/secrets/{secret_name}',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['secret_name', 'path', 'secret_name'],
			['encrypted_value', 'body', 'encrypted_value'],
			['key_id', 'body', 'key_id'],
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
				encrypted_value: {
					type: 'string',
					description:
						'Value for your secret, encrypted with [LibSodium](https://libsodium.gitbook.io/doc/bindings_for_other_languages) using the public key retrieved from the [Get a repository public key](https://docs.github.com/rest/codespaces/repository-secrets#get-a-repository-public-key) endpoint.',
					pattern:
						'^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=|[A-Za-z0-9+/]{4})$',
				},
				key_id: {
					type: 'string',
					description: 'ID of the key you used to encrypt the secret.',
				},
			},
			required: ['owner', 'repo', 'secret_name'],
		},
		output: { $ref: 'empty-object' },
		empty: true,
		bodyAlternatives: [],
	}),
	'codespaces.createOrUpdateSecretForAuthenticatedUser': () => ({
		id: 'codespaces.createOrUpdateSecretForAuthenticatedUser',
		method: 'PUT',
		path: '/user/codespaces/secrets/{secret_name}',
		request: 'json',
		response: 'json',
		fields: [
			['secret_name', 'path', 'secret_name'],
			['encrypted_value', 'body', 'encrypted_value'],
			['key_id', 'body', 'key_id'],
			['selected_repository_ids', 'body', 'selected_repository_ids'],
		],
		input: {
			type: 'object',
			properties: {
				secret_name: { type: 'string', description: 'The name of the secret.' },
				encrypted_value: {
					type: 'string',
					description:
						'Value for your secret, encrypted with [LibSodium](https://libsodium.gitbook.io/doc/bindings_for_other_languages) using the public key retrieved from the [Get the public key for the authenticated user](https://docs.github.com/rest/codespaces/secrets#get-public-key-for-the-authenticated-user) endpoint.',
					pattern:
						'^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=|[A-Za-z0-9+/]{4})$',
				},
				key_id: {
					type: 'string',
					description: 'ID of the key you used to encrypt the secret.',
				},
				selected_repository_ids: {
					type: 'array',
					description:
						'An array of repository ids that can access the user secret. You can manage the list of selected repositories using the [List selected repositories for a user secret](https://docs.github.com/rest/codespaces/secrets#list-selected-repositories-for-a-user-secret), [Set selected repositories for a user secret](https://docs.github.com/rest/codespaces/secrets#set-selected-repositories-for-a-user-secret), and [Remove a selected repository from a user secret](https://docs.github.com/rest/codespaces/secrets#remove-a-selected-repository-from-a-user-secret) endpoints.',
					items: { anyOf: [{ type: 'integer' }, { type: 'string' }] },
				},
			},
			required: ['key_id', 'secret_name'],
		},
		output: { $ref: 'empty-object' },
		empty: true,
		bodyAlternatives: [],
	}),
	'codespaces.createWithPrForAuthenticatedUser': () => ({
		id: 'codespaces.createWithPrForAuthenticatedUser',
		method: 'POST',
		path: '/repos/{owner}/{repo}/pulls/{pull_number}/codespaces',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['pull_number', 'path', 'pull_number'],
			['location', 'body', 'location'],
			['geo', 'body', 'geo'],
			['client_ip', 'body', 'client_ip'],
			['machine', 'body', 'machine'],
			['devcontainer_path', 'body', 'devcontainer_path'],
			[
				'multi_repo_permissions_opt_out',
				'body',
				'multi_repo_permissions_opt_out',
			],
			['working_directory', 'body', 'working_directory'],
			['idle_timeout_minutes', 'body', 'idle_timeout_minutes'],
			['display_name', 'body', 'display_name'],
			['retention_period_minutes', 'body', 'retention_period_minutes'],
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
				pull_number: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The number that identifies the pull request.',
				},
				location: {
					type: 'string',
					description:
						'The requested location for a new codespace. Best efforts are made to respect this upon creation. Assigned by IP if not provided.',
				},
				geo: {
					type: 'string',
					description:
						'The geographic area for this codespace. If not specified, the value is assigned by IP. This property replaces `location`, which is closing down.',
					enum: ['EuropeWest', 'SoutheastAsia', 'UsEast', 'UsWest'],
				},
				client_ip: {
					type: 'string',
					description: 'IP for location auto-detection when proxying a request',
				},
				machine: {
					type: 'string',
					description: 'Machine type to use for this codespace',
				},
				devcontainer_path: {
					type: 'string',
					description:
						'Path to devcontainer.json config to use for this codespace',
				},
				multi_repo_permissions_opt_out: {
					type: 'boolean',
					description:
						'Whether to authorize requested permissions from devcontainer.json',
				},
				working_directory: {
					type: 'string',
					description: 'Working directory for this codespace',
				},
				idle_timeout_minutes: {
					type: 'integer',
					description: 'Time in minutes before codespace stops from inactivity',
				},
				display_name: {
					type: 'string',
					description: 'Display name for this codespace',
				},
				retention_period_minutes: {
					type: 'integer',
					description:
						'Duration in minutes after codespace has gone idle in which it will be deleted. Must be integer minutes between 0 and 43200 (30 days).',
				},
			},
			required: ['owner', 'pull_number', 'repo'],
		},
		output: { $ref: 'codespace' },
		empty: false,
		bodyAlternatives: [],
	}),
	'codespaces.createWithRepoForAuthenticatedUser': () => ({
		id: 'codespaces.createWithRepoForAuthenticatedUser',
		method: 'POST',
		path: '/repos/{owner}/{repo}/codespaces',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['ref', 'body', 'ref'],
			['location', 'body', 'location'],
			['geo', 'body', 'geo'],
			['client_ip', 'body', 'client_ip'],
			['machine', 'body', 'machine'],
			['devcontainer_path', 'body', 'devcontainer_path'],
			[
				'multi_repo_permissions_opt_out',
				'body',
				'multi_repo_permissions_opt_out',
			],
			['working_directory', 'body', 'working_directory'],
			['idle_timeout_minutes', 'body', 'idle_timeout_minutes'],
			['display_name', 'body', 'display_name'],
			['retention_period_minutes', 'body', 'retention_period_minutes'],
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
					description: 'Git ref (typically a branch name) for this codespace',
				},
				location: {
					type: 'string',
					description:
						'The requested location for a new codespace. Best efforts are made to respect this upon creation. Assigned by IP if not provided.',
				},
				geo: {
					type: 'string',
					description:
						'The geographic area for this codespace. If not specified, the value is assigned by IP. This property replaces `location`, which is closing down.',
					enum: ['EuropeWest', 'SoutheastAsia', 'UsEast', 'UsWest'],
				},
				client_ip: {
					type: 'string',
					description: 'IP for location auto-detection when proxying a request',
				},
				machine: {
					type: 'string',
					description: 'Machine type to use for this codespace',
				},
				devcontainer_path: {
					type: 'string',
					description:
						'Path to devcontainer.json config to use for this codespace',
				},
				multi_repo_permissions_opt_out: {
					type: 'boolean',
					description:
						'Whether to authorize requested permissions from devcontainer.json',
				},
				working_directory: {
					type: 'string',
					description: 'Working directory for this codespace',
				},
				idle_timeout_minutes: {
					type: 'integer',
					description: 'Time in minutes before codespace stops from inactivity',
				},
				display_name: {
					type: 'string',
					description: 'Display name for this codespace',
				},
				retention_period_minutes: {
					type: 'integer',
					description:
						'Duration in minutes after codespace has gone idle in which it will be deleted. Must be integer minutes between 0 and 43200 (30 days).',
				},
			},
			required: ['owner', 'repo'],
		},
		output: { $ref: 'codespace' },
		empty: false,
		bodyAlternatives: [],
	}),
	'codespaces.deleteForAuthenticatedUser': () => ({
		id: 'codespaces.deleteForAuthenticatedUser',
		method: 'DELETE',
		path: '/user/codespaces/{codespace_name}',
		request: 'none',
		response: 'json',
		fields: [['codespace_name', 'path', 'codespace_name']],
		input: {
			type: 'object',
			properties: {
				codespace_name: {
					type: 'string',
					description: 'The name of the codespace.',
				},
			},
			required: ['codespace_name'],
		},
		output: { type: 'object' },
		empty: false,
		bodyAlternatives: [],
	}),
	'codespaces.deleteFromOrganization': () => ({
		id: 'codespaces.deleteFromOrganization',
		method: 'DELETE',
		path: '/orgs/{org}/members/{username}/codespaces/{codespace_name}',
		request: 'none',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['username', 'path', 'username'],
			['codespace_name', 'path', 'codespace_name'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				username: {
					type: 'string',
					description: 'The handle for the GitHub user account.',
				},
				codespace_name: {
					type: 'string',
					description: 'The name of the codespace.',
				},
			},
			required: ['codespace_name', 'org', 'username'],
		},
		output: { type: 'object' },
		empty: false,
		bodyAlternatives: [],
	}),
	'codespaces.deleteOrgSecret': () => ({
		id: 'codespaces.deleteOrgSecret',
		method: 'DELETE',
		path: '/orgs/{org}/codespaces/secrets/{secret_name}',
		request: 'none',
		response: 'empty',
		fields: [
			['org', 'path', 'org'],
			['secret_name', 'path', 'secret_name'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				secret_name: { type: 'string', description: 'The name of the secret.' },
			},
			required: ['org', 'secret_name'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'codespaces.deleteRepoSecret': () => ({
		id: 'codespaces.deleteRepoSecret',
		method: 'DELETE',
		path: '/repos/{owner}/{repo}/codespaces/secrets/{secret_name}',
		request: 'none',
		response: 'empty',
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
		empty: true,
		bodyAlternatives: [],
	}),
	'codespaces.deleteSecretForAuthenticatedUser': () => ({
		id: 'codespaces.deleteSecretForAuthenticatedUser',
		method: 'DELETE',
		path: '/user/codespaces/secrets/{secret_name}',
		request: 'none',
		response: 'empty',
		fields: [['secret_name', 'path', 'secret_name']],
		input: {
			type: 'object',
			properties: {
				secret_name: { type: 'string', description: 'The name of the secret.' },
			},
			required: ['secret_name'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'codespaces.exportForAuthenticatedUser': () => ({
		id: 'codespaces.exportForAuthenticatedUser',
		method: 'POST',
		path: '/user/codespaces/{codespace_name}/exports',
		request: 'none',
		response: 'json',
		fields: [['codespace_name', 'path', 'codespace_name']],
		input: {
			type: 'object',
			properties: {
				codespace_name: {
					type: 'string',
					description: 'The name of the codespace.',
				},
			},
			required: ['codespace_name'],
		},
		output: { $ref: 'codespace-export-details' },
		empty: false,
		bodyAlternatives: [],
	}),
	'codespaces.getCodespacesForUserInOrg': () => ({
		id: 'codespaces.getCodespacesForUserInOrg',
		method: 'GET',
		path: '/orgs/{org}/members/{username}/codespaces',
		request: 'none',
		response: 'json',
		fields: [
			['per_page', 'query', 'per_page'],
			['page', 'query', 'page'],
			['org', 'path', 'org'],
			['username', 'path', 'username'],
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
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				username: {
					type: 'string',
					description: 'The handle for the GitHub user account.',
				},
			},
			required: ['org', 'username'],
		},
		output: {
			type: 'object',
			required: ['total_count', 'codespaces'],
			properties: {
				total_count: { type: 'integer' },
				codespaces: { type: 'array', items: { $ref: 'codespace' } },
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'codespaces.getExportDetailsForAuthenticatedUser': () => ({
		id: 'codespaces.getExportDetailsForAuthenticatedUser',
		method: 'GET',
		path: '/user/codespaces/{codespace_name}/exports/{export_id}',
		request: 'none',
		response: 'json',
		fields: [
			['codespace_name', 'path', 'codespace_name'],
			['export_id', 'path', 'export_id'],
		],
		input: {
			type: 'object',
			properties: {
				codespace_name: {
					type: 'string',
					description: 'The name of the codespace.',
				},
				export_id: {
					type: 'string',
					description:
						'The ID of the export operation, or `latest`. Currently only `latest` is currently supported.',
				},
			},
			required: ['codespace_name', 'export_id'],
		},
		output: { $ref: 'codespace-export-details' },
		empty: false,
		bodyAlternatives: [],
	}),
	'codespaces.getForAuthenticatedUser': () => ({
		id: 'codespaces.getForAuthenticatedUser',
		method: 'GET',
		path: '/user/codespaces/{codespace_name}',
		request: 'none',
		response: 'json',
		fields: [['codespace_name', 'path', 'codespace_name']],
		input: {
			type: 'object',
			properties: {
				codespace_name: {
					type: 'string',
					description: 'The name of the codespace.',
				},
			},
			required: ['codespace_name'],
		},
		output: { $ref: 'codespace' },
		empty: false,
		bodyAlternatives: [],
	}),
	'codespaces.getOrgPublicKey': () => ({
		id: 'codespaces.getOrgPublicKey',
		method: 'GET',
		path: '/orgs/{org}/codespaces/secrets/public-key',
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
		output: { $ref: 'codespaces-public-key' },
		empty: false,
		bodyAlternatives: [],
	}),
	'codespaces.getOrgSecret': () => ({
		id: 'codespaces.getOrgSecret',
		method: 'GET',
		path: '/orgs/{org}/codespaces/secrets/{secret_name}',
		request: 'none',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['secret_name', 'path', 'secret_name'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				secret_name: { type: 'string', description: 'The name of the secret.' },
			},
			required: ['org', 'secret_name'],
		},
		output: { $ref: 'codespaces-org-secret' },
		empty: false,
		bodyAlternatives: [],
	}),
	'codespaces.getPublicKeyForAuthenticatedUser': () => ({
		id: 'codespaces.getPublicKeyForAuthenticatedUser',
		method: 'GET',
		path: '/user/codespaces/secrets/public-key',
		request: 'none',
		response: 'json',
		fields: [],
		input: { type: 'object', properties: {}, required: [] },
		output: { $ref: 'codespaces-user-public-key' },
		empty: false,
		bodyAlternatives: [],
	}),
	'codespaces.getRepoPublicKey': () => ({
		id: 'codespaces.getRepoPublicKey',
		method: 'GET',
		path: '/repos/{owner}/{repo}/codespaces/secrets/public-key',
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
		output: { $ref: 'codespaces-public-key' },
		empty: false,
		bodyAlternatives: [],
	}),
	'codespaces.getRepoSecret': () => ({
		id: 'codespaces.getRepoSecret',
		method: 'GET',
		path: '/repos/{owner}/{repo}/codespaces/secrets/{secret_name}',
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
		output: { $ref: 'repo-codespaces-secret' },
		empty: false,
		bodyAlternatives: [],
	}),
	'codespaces.getSecretForAuthenticatedUser': () => ({
		id: 'codespaces.getSecretForAuthenticatedUser',
		method: 'GET',
		path: '/user/codespaces/secrets/{secret_name}',
		request: 'none',
		response: 'json',
		fields: [['secret_name', 'path', 'secret_name']],
		input: {
			type: 'object',
			properties: {
				secret_name: { type: 'string', description: 'The name of the secret.' },
			},
			required: ['secret_name'],
		},
		output: { $ref: 'codespaces-secret' },
		empty: false,
		bodyAlternatives: [],
	}),
	'codespaces.listDevcontainersInRepositoryForAuthenticatedUser': () => ({
		id: 'codespaces.listDevcontainersInRepositoryForAuthenticatedUser',
		method: 'GET',
		path: '/repos/{owner}/{repo}/codespaces/devcontainers',
		request: 'none',
		response: 'json',
		fields: [
			['per_page', 'query', 'per_page'],
			['page', 'query', 'page'],
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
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
			required: ['total_count', 'devcontainers'],
			properties: {
				total_count: { type: 'integer' },
				devcontainers: {
					type: 'array',
					items: {
						type: 'object',
						required: ['path'],
						properties: {
							path: { type: 'string' },
							name: { type: 'string' },
							display_name: { type: 'string' },
						},
					},
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'codespaces.listForAuthenticatedUser': () => ({
		id: 'codespaces.listForAuthenticatedUser',
		method: 'GET',
		path: '/user/codespaces',
		request: 'none',
		response: 'json',
		fields: [
			['per_page', 'query', 'per_page'],
			['page', 'query', 'page'],
			['repository_id', 'query', 'repository_id'],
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
				repository_id: {
					type: 'integer',
					description: 'ID of the Repository to filter on',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			required: ['total_count', 'codespaces'],
			properties: {
				total_count: { type: 'integer' },
				codespaces: { type: 'array', items: { $ref: 'codespace' } },
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'codespaces.listInOrganization': () => ({
		id: 'codespaces.listInOrganization',
		method: 'GET',
		path: '/orgs/{org}/codespaces',
		request: 'none',
		response: 'json',
		fields: [
			['per_page', 'query', 'per_page'],
			['page', 'query', 'page'],
			['org', 'path', 'org'],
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
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
			},
			required: ['org'],
		},
		output: {
			type: 'object',
			required: ['total_count', 'codespaces'],
			properties: {
				total_count: { type: 'integer' },
				codespaces: { type: 'array', items: { $ref: 'codespace' } },
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'codespaces.listInRepositoryForAuthenticatedUser': () => ({
		id: 'codespaces.listInRepositoryForAuthenticatedUser',
		method: 'GET',
		path: '/repos/{owner}/{repo}/codespaces',
		request: 'none',
		response: 'json',
		fields: [
			['per_page', 'query', 'per_page'],
			['page', 'query', 'page'],
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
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
			required: ['total_count', 'codespaces'],
			properties: {
				total_count: { type: 'integer' },
				codespaces: { type: 'array', items: { $ref: 'codespace' } },
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'codespaces.listOrgSecrets': () => ({
		id: 'codespaces.listOrgSecrets',
		method: 'GET',
		path: '/orgs/{org}/codespaces/secrets',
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
				secrets: { type: 'array', items: { $ref: 'codespaces-org-secret' } },
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'codespaces.listRepoSecrets': () => ({
		id: 'codespaces.listRepoSecrets',
		method: 'GET',
		path: '/repos/{owner}/{repo}/codespaces/secrets',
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
				secrets: { type: 'array', items: { $ref: 'repo-codespaces-secret' } },
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'codespaces.listRepositoriesForSecretForAuthenticatedUser': () => ({
		id: 'codespaces.listRepositoriesForSecretForAuthenticatedUser',
		method: 'GET',
		path: '/user/codespaces/secrets/{secret_name}/repositories',
		request: 'none',
		response: 'json',
		fields: [['secret_name', 'path', 'secret_name']],
		input: {
			type: 'object',
			properties: {
				secret_name: { type: 'string', description: 'The name of the secret.' },
			},
			required: ['secret_name'],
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
	'codespaces.listSecretsForAuthenticatedUser': () => ({
		id: 'codespaces.listSecretsForAuthenticatedUser',
		method: 'GET',
		path: '/user/codespaces/secrets',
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
		output: {
			type: 'object',
			required: ['total_count', 'secrets'],
			properties: {
				total_count: { type: 'integer' },
				secrets: { type: 'array', items: { $ref: 'codespaces-secret' } },
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'codespaces.listSelectedReposForOrgSecret': () => ({
		id: 'codespaces.listSelectedReposForOrgSecret',
		method: 'GET',
		path: '/orgs/{org}/codespaces/secrets/{secret_name}/repositories',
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
	'codespaces.preFlightWithRepoForAuthenticatedUser': () => ({
		id: 'codespaces.preFlightWithRepoForAuthenticatedUser',
		method: 'GET',
		path: '/repos/{owner}/{repo}/codespaces/new',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['ref', 'query', 'ref'],
			['client_ip', 'query', 'client_ip'],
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
						'The branch or commit to check for a default devcontainer path. If not specified, the default branch will be checked.',
				},
				client_ip: {
					type: 'string',
					description:
						'An alternative IP for default location auto-detection, such as when proxying a request.',
				},
			},
			required: ['owner', 'repo'],
		},
		output: {
			type: 'object',
			properties: {
				billable_owner: { $ref: 'simple-user' },
				defaults: {
					type: 'object',
					required: ['location', 'devcontainer_path'],
					properties: {
						location: { type: 'string' },
						devcontainer_path: { type: 'string', nullable: true },
					},
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'codespaces.publishForAuthenticatedUser': () => ({
		id: 'codespaces.publishForAuthenticatedUser',
		method: 'POST',
		path: '/user/codespaces/{codespace_name}/publish',
		request: 'json',
		response: 'json',
		fields: [
			['codespace_name', 'path', 'codespace_name'],
			['name', 'body', 'name'],
			['private', 'body', 'private'],
		],
		input: {
			type: 'object',
			properties: {
				codespace_name: {
					type: 'string',
					description: 'The name of the codespace.',
				},
				name: { type: 'string', description: 'A name for the new repository.' },
				private: {
					type: 'boolean',
					description: 'Whether the new repository should be private.',
				},
			},
			required: ['codespace_name'],
		},
		output: { $ref: 'codespace-with-full-repository' },
		empty: false,
		bodyAlternatives: [],
	}),
	'codespaces.removeRepositoryForSecretForAuthenticatedUser': () => ({
		id: 'codespaces.removeRepositoryForSecretForAuthenticatedUser',
		method: 'DELETE',
		path: '/user/codespaces/secrets/{secret_name}/repositories/{repository_id}',
		request: 'none',
		response: 'empty',
		fields: [
			['secret_name', 'path', 'secret_name'],
			['repository_id', 'path', 'repository_id'],
		],
		input: {
			type: 'object',
			properties: {
				secret_name: { type: 'string', description: 'The name of the secret.' },
				repository_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
				},
			},
			required: ['repository_id', 'secret_name'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'codespaces.removeSelectedRepoFromOrgSecret': () => ({
		id: 'codespaces.removeSelectedRepoFromOrgSecret',
		method: 'DELETE',
		path: '/orgs/{org}/codespaces/secrets/{secret_name}/repositories/{repository_id}',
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
	'codespaces.repoMachinesForAuthenticatedUser': () => ({
		id: 'codespaces.repoMachinesForAuthenticatedUser',
		method: 'GET',
		path: '/repos/{owner}/{repo}/codespaces/machines',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['location', 'query', 'location'],
			['client_ip', 'query', 'client_ip'],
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
				location: {
					type: 'string',
					description:
						'The location to check for available machines. Assigned by IP if not provided.',
				},
				client_ip: {
					type: 'string',
					description: 'IP for location auto-detection when proxying a request',
				},
				ref: {
					type: 'string',
					description:
						'The branch or commit to check for prebuild availability and devcontainer restrictions.',
				},
			},
			required: ['owner', 'repo'],
		},
		output: {
			type: 'object',
			required: ['total_count', 'machines'],
			properties: {
				total_count: { type: 'integer' },
				machines: { type: 'array', items: { $ref: 'codespace-machine' } },
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'codespaces.setRepositoriesForSecretForAuthenticatedUser': () => ({
		id: 'codespaces.setRepositoriesForSecretForAuthenticatedUser',
		method: 'PUT',
		path: '/user/codespaces/secrets/{secret_name}/repositories',
		request: 'json',
		response: 'empty',
		fields: [
			['secret_name', 'path', 'secret_name'],
			['selected_repository_ids', 'body', 'selected_repository_ids'],
		],
		input: {
			type: 'object',
			properties: {
				secret_name: { type: 'string', description: 'The name of the secret.' },
				selected_repository_ids: {
					type: 'array',
					description:
						'An array of repository ids for which a codespace can access the secret. You can manage the list of selected repositories using the [List selected repositories for a user secret](https://docs.github.com/rest/codespaces/secrets#list-selected-repositories-for-a-user-secret), [Add a selected repository to a user secret](https://docs.github.com/rest/codespaces/secrets#add-a-selected-repository-to-a-user-secret), and [Remove a selected repository from a user secret](https://docs.github.com/rest/codespaces/secrets#remove-a-selected-repository-from-a-user-secret) endpoints.',
					items: { type: 'integer' },
				},
			},
			required: ['secret_name', 'selected_repository_ids'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'codespaces.setSelectedReposForOrgSecret': () => ({
		id: 'codespaces.setSelectedReposForOrgSecret',
		method: 'PUT',
		path: '/orgs/{org}/codespaces/secrets/{secret_name}/repositories',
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
						'An array of repository ids that can access the organization secret. You can only provide a list of repository ids when the `visibility` is set to `selected`. You can add and remove individual repositories using the [Set selected repositories for an organization secret](https://docs.github.com/rest/codespaces/organization-secrets#set-selected-repositories-for-an-organization-secret) and [Remove selected repository from an organization secret](https://docs.github.com/rest/codespaces/organization-secrets#remove-selected-repository-from-an-organization-secret) endpoints.',
					items: { type: 'integer' },
				},
			},
			required: ['org', 'secret_name', 'selected_repository_ids'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'codespaces.startForAuthenticatedUser': () => ({
		id: 'codespaces.startForAuthenticatedUser',
		method: 'POST',
		path: '/user/codespaces/{codespace_name}/start',
		request: 'none',
		response: 'json',
		fields: [['codespace_name', 'path', 'codespace_name']],
		input: {
			type: 'object',
			properties: {
				codespace_name: {
					type: 'string',
					description: 'The name of the codespace.',
				},
			},
			required: ['codespace_name'],
		},
		output: { $ref: 'codespace' },
		empty: false,
		bodyAlternatives: [],
	}),
	'codespaces.stopForAuthenticatedUser': () => ({
		id: 'codespaces.stopForAuthenticatedUser',
		method: 'POST',
		path: '/user/codespaces/{codespace_name}/stop',
		request: 'none',
		response: 'json',
		fields: [['codespace_name', 'path', 'codespace_name']],
		input: {
			type: 'object',
			properties: {
				codespace_name: {
					type: 'string',
					description: 'The name of the codespace.',
				},
			},
			required: ['codespace_name'],
		},
		output: { $ref: 'codespace' },
		empty: false,
		bodyAlternatives: [],
	}),
	'codespaces.stopInOrganization': () => ({
		id: 'codespaces.stopInOrganization',
		method: 'POST',
		path: '/orgs/{org}/members/{username}/codespaces/{codespace_name}/stop',
		request: 'none',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['username', 'path', 'username'],
			['codespace_name', 'path', 'codespace_name'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				username: {
					type: 'string',
					description: 'The handle for the GitHub user account.',
				},
				codespace_name: {
					type: 'string',
					description: 'The name of the codespace.',
				},
			},
			required: ['codespace_name', 'org', 'username'],
		},
		output: { $ref: 'codespace' },
		empty: false,
		bodyAlternatives: [],
	}),
	'codespaces.updateForAuthenticatedUser': () => ({
		id: 'codespaces.updateForAuthenticatedUser',
		method: 'PATCH',
		path: '/user/codespaces/{codespace_name}',
		request: 'json',
		response: 'json',
		fields: [
			['codespace_name', 'path', 'codespace_name'],
			['machine', 'body', 'machine'],
			['display_name', 'body', 'display_name'],
			['recent_folders', 'body', 'recent_folders'],
		],
		input: {
			type: 'object',
			properties: {
				codespace_name: {
					type: 'string',
					description: 'The name of the codespace.',
				},
				machine: {
					type: 'string',
					description: 'A valid machine to transition this codespace to.',
				},
				display_name: {
					type: 'string',
					description: 'Display name for this codespace',
				},
				recent_folders: {
					type: 'array',
					description:
						'Recently opened folders inside the codespace. It is currently used by the clients to determine the folder path to load the codespace in.',
					items: { type: 'string' },
				},
			},
			required: ['codespace_name'],
		},
		output: { $ref: 'codespace' },
		empty: false,
		bodyAlternatives: [],
	}),
	'copilot.addCopilotSeatsForTeams': () => ({
		id: 'copilot.addCopilotSeatsForTeams',
		method: 'POST',
		path: '/orgs/{org}/copilot/billing/selected_teams',
		request: 'json',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['selected_teams', 'body', 'selected_teams'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				selected_teams: {
					type: 'array',
					description:
						'List of team names within the organization to which to grant access to GitHub Copilot.',
					minItems: 1,
					items: { type: 'string' },
				},
			},
			required: ['org', 'selected_teams'],
		},
		output: {
			type: 'object',
			description:
				'The total number of seats created for members of the specified team(s).',
			required: ['seats_created'],
			properties: { seats_created: { type: 'integer' } },
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'copilot.addCopilotSeatsForUsers': () => ({
		id: 'copilot.addCopilotSeatsForUsers',
		method: 'POST',
		path: '/orgs/{org}/copilot/billing/selected_users',
		request: 'json',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['selected_usernames', 'body', 'selected_usernames'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				selected_usernames: {
					type: 'array',
					description:
						'The usernames of the organization members to be granted access to GitHub Copilot.',
					minItems: 1,
					items: { type: 'string' },
				},
			},
			required: ['org', 'selected_usernames'],
		},
		output: {
			type: 'object',
			description:
				'The total number of seats created for the specified user(s).',
			required: ['seats_created'],
			properties: { seats_created: { type: 'integer' } },
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'copilot.addOrganizationsToEnterpriseCodingAgentPolicy': () => ({
		id: 'copilot.addOrganizationsToEnterpriseCodingAgentPolicy',
		method: 'POST',
		path: '/enterprises/{enterprise}/copilot/policies/coding_agent/organizations',
		request: 'json',
		response: 'empty',
		fields: [
			['enterprise', 'path', 'enterprise'],
			['organizations', 'body', 'organizations'],
			['custom_properties', 'body', 'custom_properties'],
		],
		input: {
			type: 'object',
			properties: {
				enterprise: {
					type: 'string',
					description: 'The slug version of the enterprise name.',
				},
				organizations: {
					type: 'array',
					description:
						'List of organization logins within the enterprise to enable Copilot cloud agent for.',
					items: { type: 'string' },
				},
				custom_properties: {
					type: 'array',
					description:
						'List of custom property filters to match organizations. Organizations matching any of the specified property name/value pairs will be included. This is a one-time operation, setting the property on an organization in the future will not automatically update its coding agent policy.',
					items: {
						type: 'object',
						required: ['property_name', 'values'],
						properties: {
							property_name: {
								type: 'string',
								description: 'The name of the custom property to filter by.',
							},
							values: {
								type: 'array',
								description: 'The values of the custom property to match.',
								items: { type: 'string' },
							},
						},
					},
				},
			},
			required: ['enterprise'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'copilot.cancelCopilotSeatAssignmentForTeams': () => ({
		id: 'copilot.cancelCopilotSeatAssignmentForTeams',
		method: 'DELETE',
		path: '/orgs/{org}/copilot/billing/selected_teams',
		request: 'json',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['selected_teams', 'body', 'selected_teams'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				selected_teams: {
					type: 'array',
					description:
						'The names of teams from which to revoke access to GitHub Copilot.',
					minItems: 1,
					items: { type: 'string' },
				},
			},
			required: ['org', 'selected_teams'],
		},
		output: {
			type: 'object',
			description:
				'The total number of seats set to "pending cancellation" for members of the specified team(s).',
			required: ['seats_cancelled'],
			properties: { seats_cancelled: { type: 'integer' } },
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'copilot.cancelCopilotSeatAssignmentForUsers': () => ({
		id: 'copilot.cancelCopilotSeatAssignmentForUsers',
		method: 'DELETE',
		path: '/orgs/{org}/copilot/billing/selected_users',
		request: 'json',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['selected_usernames', 'body', 'selected_usernames'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				selected_usernames: {
					type: 'array',
					description:
						'The usernames of the organization members for which to revoke access to GitHub Copilot.',
					minItems: 1,
					items: { type: 'string' },
				},
			},
			required: ['org', 'selected_usernames'],
		},
		output: {
			type: 'object',
			description:
				'The total number of seats set to "pending cancellation" for the specified users.',
			required: ['seats_cancelled'],
			properties: { seats_cancelled: { type: 'integer' } },
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'copilot.copilotContentExclusionForOrganization': () => ({
		id: 'copilot.copilotContentExclusionForOrganization',
		method: 'GET',
		path: '/orgs/{org}/copilot/content_exclusion',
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
		output: { $ref: 'copilot-organization-content-exclusion-details' },
		empty: false,
		bodyAlternatives: [],
	}),
	'copilot.copilotEnterpriseOneDayUsageMetrics': () => ({
		id: 'copilot.copilotEnterpriseOneDayUsageMetrics',
		method: 'GET',
		path: '/enterprises/{enterprise}/copilot/metrics/reports/enterprise-1-day',
		request: 'none',
		response: 'json',
		fields: [
			['enterprise', 'path', 'enterprise'],
			['day', 'query', 'day'],
		],
		input: {
			type: 'object',
			properties: {
				enterprise: {
					type: 'string',
					description: 'The slug version of the enterprise name.',
				},
				day: {
					type: 'string',
					format: 'date',
					description: 'The day to request data for, in `YYYY-MM-DD` format.',
				},
			},
			required: ['day', 'enterprise'],
		},
		output: { $ref: 'copilot-usage-metrics-1-day-report' },
		empty: false,
		bodyAlternatives: [],
	}),
	'copilot.copilotEnterpriseReposOneDayReport': () => ({
		id: 'copilot.copilotEnterpriseReposOneDayReport',
		method: 'GET',
		path: '/enterprises/{enterprise}/copilot/metrics/reports/repos-1-day',
		request: 'none',
		response: 'json',
		fields: [
			['enterprise', 'path', 'enterprise'],
			['day', 'query', 'day'],
		],
		input: {
			type: 'object',
			properties: {
				enterprise: {
					type: 'string',
					description: 'The slug version of the enterprise name.',
				},
				day: {
					type: 'string',
					format: 'date',
					description: 'The day to request data for, in `YYYY-MM-DD` format.',
				},
			},
			required: ['day', 'enterprise'],
		},
		output: { $ref: 'copilot-usage-metrics-1-day-report' },
		empty: true,
		bodyAlternatives: [],
	}),
	'copilot.copilotEnterpriseUsageMetrics': () => ({
		id: 'copilot.copilotEnterpriseUsageMetrics',
		method: 'GET',
		path: '/enterprises/{enterprise}/copilot/metrics/reports/enterprise-28-day/latest',
		request: 'none',
		response: 'json',
		fields: [['enterprise', 'path', 'enterprise']],
		input: {
			type: 'object',
			properties: {
				enterprise: {
					type: 'string',
					description: 'The slug version of the enterprise name.',
				},
			},
			required: ['enterprise'],
		},
		output: { $ref: 'copilot-usage-metrics-28-day-report' },
		empty: false,
		bodyAlternatives: [],
	}),
	'copilot.copilotEnterpriseUserTeamsOneDayReport': () => ({
		id: 'copilot.copilotEnterpriseUserTeamsOneDayReport',
		method: 'GET',
		path: '/enterprises/{enterprise}/copilot/metrics/reports/user-teams-1-day',
		request: 'none',
		response: 'json',
		fields: [
			['enterprise', 'path', 'enterprise'],
			['day', 'query', 'day'],
		],
		input: {
			type: 'object',
			properties: {
				enterprise: {
					type: 'string',
					description: 'The slug version of the enterprise name.',
				},
				day: {
					type: 'string',
					format: 'date',
					description: 'The day to request data for, in `YYYY-MM-DD` format.',
				},
			},
			required: ['day', 'enterprise'],
		},
		output: { $ref: 'copilot-usage-metrics-1-day-report' },
		empty: false,
		bodyAlternatives: [],
	}),
	'copilot.copilotOrganizationOneDayUsageMetrics': () => ({
		id: 'copilot.copilotOrganizationOneDayUsageMetrics',
		method: 'GET',
		path: '/orgs/{org}/copilot/metrics/reports/organization-1-day',
		request: 'none',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['day', 'query', 'day'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				day: {
					type: 'string',
					format: 'date',
					description: 'The day to request data for, in `YYYY-MM-DD` format.',
				},
			},
			required: ['day', 'org'],
		},
		output: { $ref: 'copilot-usage-metrics-1-day-report' },
		empty: true,
		bodyAlternatives: [],
	}),
	'copilot.copilotOrganizationReposOneDayReport': () => ({
		id: 'copilot.copilotOrganizationReposOneDayReport',
		method: 'GET',
		path: '/orgs/{org}/copilot/metrics/reports/repos-1-day',
		request: 'none',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['day', 'query', 'day'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				day: {
					type: 'string',
					format: 'date',
					description: 'The day to request data for, in `YYYY-MM-DD` format.',
				},
			},
			required: ['day', 'org'],
		},
		output: { $ref: 'copilot-usage-metrics-1-day-report' },
		empty: true,
		bodyAlternatives: [],
	}),
	'copilot.copilotOrganizationUsageMetrics': () => ({
		id: 'copilot.copilotOrganizationUsageMetrics',
		method: 'GET',
		path: '/orgs/{org}/copilot/metrics/reports/organization-28-day/latest',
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
		output: { $ref: 'copilot-usage-metrics-28-day-report' },
		empty: false,
		bodyAlternatives: [],
	}),
	'copilot.copilotOrganizationUserTeamsOneDayReport': () => ({
		id: 'copilot.copilotOrganizationUserTeamsOneDayReport',
		method: 'GET',
		path: '/orgs/{org}/copilot/metrics/reports/user-teams-1-day',
		request: 'none',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['day', 'query', 'day'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				day: {
					type: 'string',
					format: 'date',
					description: 'The day to request data for, in `YYYY-MM-DD` format.',
				},
			},
			required: ['day', 'org'],
		},
		output: { $ref: 'copilot-usage-metrics-1-day-report' },
		empty: true,
		bodyAlternatives: [],
	}),
	'copilot.copilotOrganizationUsersOneDayUsageMetrics': () => ({
		id: 'copilot.copilotOrganizationUsersOneDayUsageMetrics',
		method: 'GET',
		path: '/orgs/{org}/copilot/metrics/reports/users-1-day',
		request: 'none',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['day', 'query', 'day'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				day: {
					type: 'string',
					format: 'date',
					description: 'The day to request data for, in `YYYY-MM-DD` format.',
				},
			},
			required: ['day', 'org'],
		},
		output: { $ref: 'copilot-usage-metrics-1-day-report' },
		empty: true,
		bodyAlternatives: [],
	}),
	'copilot.copilotOrganizationUsersUsageMetrics': () => ({
		id: 'copilot.copilotOrganizationUsersUsageMetrics',
		method: 'GET',
		path: '/orgs/{org}/copilot/metrics/reports/users-28-day/latest',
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
		output: { $ref: 'copilot-usage-metrics-28-day-report' },
		empty: false,
		bodyAlternatives: [],
	}),
	'copilot.copilotUsersOneDayUsageMetrics': () => ({
		id: 'copilot.copilotUsersOneDayUsageMetrics',
		method: 'GET',
		path: '/enterprises/{enterprise}/copilot/metrics/reports/users-1-day',
		request: 'none',
		response: 'json',
		fields: [
			['enterprise', 'path', 'enterprise'],
			['day', 'query', 'day'],
		],
		input: {
			type: 'object',
			properties: {
				enterprise: {
					type: 'string',
					description: 'The slug version of the enterprise name.',
				},
				day: {
					type: 'string',
					format: 'date',
					description: 'The day to request data for, in `YYYY-MM-DD` format.',
				},
			},
			required: ['day', 'enterprise'],
		},
		output: { $ref: 'copilot-usage-metrics-1-day-report' },
		empty: false,
		bodyAlternatives: [],
	}),
	'copilot.copilotUsersUsageMetrics': () => ({
		id: 'copilot.copilotUsersUsageMetrics',
		method: 'GET',
		path: '/enterprises/{enterprise}/copilot/metrics/reports/users-28-day/latest',
		request: 'none',
		response: 'json',
		fields: [['enterprise', 'path', 'enterprise']],
		input: {
			type: 'object',
			properties: {
				enterprise: {
					type: 'string',
					description: 'The slug version of the enterprise name.',
				},
			},
			required: ['enterprise'],
		},
		output: { $ref: 'copilot-usage-metrics-28-day-report' },
		empty: false,
		bodyAlternatives: [],
	}),
	'copilot.deleteCopilotTeamCustomizations': () => ({
		id: 'copilot.deleteCopilotTeamCustomizations',
		method: 'DELETE',
		path: '/orgs/{org}/teams/{team_slug}/copilot/customizations',
		request: 'none',
		response: 'empty',
		fields: [
			['org', 'path', 'org'],
			['team_slug', 'path', 'team_slug'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				team_slug: {
					type: 'string',
					description: 'The slug of the team name.',
				},
			},
			required: ['org', 'team_slug'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'copilot.disableCopilotCodingAgentForRepositoryInOrganization': () => ({
		id: 'copilot.disableCopilotCodingAgentForRepositoryInOrganization',
		method: 'DELETE',
		path: '/orgs/{org}/copilot/coding-agent/permissions/repositories/{repository_id}',
		request: 'none',
		response: 'empty',
		fields: [
			['org', 'path', 'org'],
			['repository_id', 'path', 'repository_id'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				repository_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the repository.',
				},
			},
			required: ['org', 'repository_id'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'copilot.enableCopilotCodingAgentForRepositoryInOrganization': () => ({
		id: 'copilot.enableCopilotCodingAgentForRepositoryInOrganization',
		method: 'PUT',
		path: '/orgs/{org}/copilot/coding-agent/permissions/repositories/{repository_id}',
		request: 'none',
		response: 'empty',
		fields: [
			['org', 'path', 'org'],
			['repository_id', 'path', 'repository_id'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				repository_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the repository.',
				},
			},
			required: ['org', 'repository_id'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'copilot.getCopilotCloudAgentConfiguration': () => ({
		id: 'copilot.getCopilotCloudAgentConfiguration',
		method: 'GET',
		path: '/repos/{owner}/{repo}/copilot/cloud-agent/configuration',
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
			required: [
				'mcp_configuration',
				'enabled_tools',
				'require_actions_workflow_approval',
				'is_firewall_enabled',
				'is_firewall_recommended_allowlist_enabled',
				'custom_allowlist',
				'is_automations_enabled',
				'require_write_access_for_automation_triggers',
			],
			properties: {
				mcp_configuration: {
					type: 'object',
					nullable: true,
					description:
						'The user-supplied MCP server configuration for the repository, as a free-form JSON object. This will be set to `null` if no configuration has been set. The shape of a valid MCP configuration may evolve over time, so this property is intentionally not strictly typed. Clients should not assume a fixed schema.',
					additionalProperties: true,
				},
				enabled_tools: {
					type: 'object',
					description: 'The enabled review tools for Copilot cloud agent.',
					required: [
						'codeql',
						'copilot_code_review',
						'secret_scanning',
						'dependency_vulnerability_checks',
					],
					properties: {
						codeql: {
							type: 'boolean',
							description:
								'Whether the CodeQL tool is enabled for the Copilot cloud agent.',
						},
						copilot_code_review: {
							type: 'boolean',
							description:
								'Whether the Copilot code review tool is enabled for the Copilot cloud agent.',
						},
						secret_scanning: {
							type: 'boolean',
							description:
								'Whether the secret scanning tool is enabled for the Copilot cloud agent.',
						},
						dependency_vulnerability_checks: {
							type: 'boolean',
							description:
								'Whether the dependency vulnerability checks tool is enabled for the Copilot cloud agent.',
						},
					},
				},
				require_actions_workflow_approval: {
					type: 'boolean',
					description:
						'Whether Actions workflow approval is required for Copilot cloud agent pull requests.',
				},
				is_firewall_enabled: {
					type: 'boolean',
					description: 'Whether the firewall is enabled.',
				},
				is_firewall_recommended_allowlist_enabled: {
					type: 'boolean',
					description: 'Whether the firewall recommended allowlist is enabled.',
				},
				custom_allowlist: {
					type: 'array',
					description:
						'A list of custom allowlist entries, as hosts or URLs, that the firewall will allow the Copilot cloud agent to access.',
					items: {
						type: 'string',
						description:
							'A custom allowlist entry, as a host or URL, that the firewall will allow the Copilot cloud agent to access.',
					},
				},
				is_automations_enabled: {
					type: 'boolean',
					description:
						'Whether automations are enabled in this repository. When true, users can create automations that automatically run agents on a schedule or in response to events like new issues or updated pull requests.',
				},
				require_write_access_for_automation_triggers: {
					type: 'boolean',
					description:
						'Whether write access is required for automation triggers. When true, automations will only run if the user triggering the event has write access to the repository. When false, users can create automations that listen for events triggered by users without write access.',
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'copilot.getCopilotCodingAgentPermissionsOrganization': () => ({
		id: 'copilot.getCopilotCodingAgentPermissionsOrganization',
		method: 'GET',
		path: '/orgs/{org}/copilot/coding-agent/permissions',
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
			required: ['enabled_repositories'],
			properties: {
				enabled_repositories: {
					type: 'string',
					description:
						'The policy for which repositories can use Copilot cloud agent. Can be one of `all`, `selected`, or `none`.',
					enum: ['all', 'selected', 'none'],
				},
				selected_repositories_url: {
					type: 'string',
					description:
						'The URL for the selected repositories endpoint. Only present when `enabled_repositories` is `selected`.',
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'copilot.getCopilotOrganizationDetails': () => ({
		id: 'copilot.getCopilotOrganizationDetails',
		method: 'GET',
		path: '/orgs/{org}/copilot/billing',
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
		output: { $ref: 'copilot-organization-details' },
		empty: false,
		bodyAlternatives: [],
	}),
	'copilot.getCopilotSeatDetailsForUser': () => ({
		id: 'copilot.getCopilotSeatDetailsForUser',
		method: 'GET',
		path: '/orgs/{org}/members/{username}/copilot',
		request: 'none',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['username', 'path', 'username'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				username: {
					type: 'string',
					description: 'The handle for the GitHub user account.',
				},
			},
			required: ['org', 'username'],
		},
		output: { $ref: 'copilot-seat-details' },
		empty: false,
		bodyAlternatives: [],
	}),
	'copilot.getCopilotTeamCustomizations': () => ({
		id: 'copilot.getCopilotTeamCustomizations',
		method: 'GET',
		path: '/orgs/{org}/teams/{team_slug}/copilot/customizations',
		request: 'none',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['team_slug', 'path', 'team_slug'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				team_slug: {
					type: 'string',
					description: 'The slug of the team name.',
				},
			},
			required: ['org', 'team_slug'],
		},
		output: {
			type: 'object',
			description:
				"The team's customization document. Only the keys `pluginAssignments` and `extraKnownMarketplaces` are supported.",
			additionalProperties: true,
			properties: {
				pluginAssignments: {
					type: 'object',
					description:
						'Plugins assigned to the team, keyed by `PLUGIN@MARKETPLACE`.',
					additionalProperties: {
						type: 'object',
						properties: {
							state: {
								type: 'string',
								description: 'The assignment state.',
								enum: ['defaultEnabled'],
							},
						},
					},
				},
				extraKnownMarketplaces: {
					type: 'object',
					description:
						'Additional plugin marketplaces available to the team, keyed by marketplace name.',
					additionalProperties: { type: 'object' },
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'copilot.getEnterpriseCodeReviewPolicy': () => ({
		id: 'copilot.getEnterpriseCodeReviewPolicy',
		method: 'GET',
		path: '/enterprises/{enterprise}/copilot/policies/code-review',
		request: 'none',
		response: 'json',
		fields: [['enterprise', 'path', 'enterprise']],
		input: {
			type: 'object',
			properties: {
				enterprise: {
					type: 'string',
					description: 'The slug version of the enterprise name.',
				},
			},
			required: ['enterprise'],
		},
		output: { $ref: 'enterprise-copilot-code-review-policy' },
		empty: false,
		bodyAlternatives: [],
	}),
	'copilot.getOrganizationCodeReviewPolicy': () => ({
		id: 'copilot.getOrganizationCodeReviewPolicy',
		method: 'GET',
		path: '/orgs/{org}/copilot/policies/code-review',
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
		output: { $ref: 'organization-copilot-code-review-policy' },
		empty: false,
		bodyAlternatives: [],
	}),
	'copilot.getOrganizationCodeReviewRunner': () => ({
		id: 'copilot.getOrganizationCodeReviewRunner',
		method: 'GET',
		path: '/orgs/{org}/copilot/code-review/runner',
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
		output: { $ref: 'organization-copilot-code-review-runner' },
		empty: false,
		bodyAlternatives: [],
	}),
	'copilot.getOrganizationCodeReviewSettings': () => ({
		id: 'copilot.getOrganizationCodeReviewSettings',
		method: 'GET',
		path: '/orgs/{org}/copilot/code-review/settings',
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
		output: { $ref: 'organization-copilot-code-review-settings' },
		empty: false,
		bodyAlternatives: [],
	}),
	'copilot.getRepositoryCodeReviewSettings': () => ({
		id: 'copilot.getRepositoryCodeReviewSettings',
		method: 'GET',
		path: '/repos/{owner}/{repo}/copilot/code-review/settings',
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
		output: { $ref: 'repository-copilot-code-review-settings' },
		empty: false,
		bodyAlternatives: [],
	}),
	'copilot.listCopilotCodingAgentSelectedRepositoriesForOrganization': () => ({
		id: 'copilot.listCopilotCodingAgentSelectedRepositoriesForOrganization',
		method: 'GET',
		path: '/orgs/{org}/copilot/coding-agent/permissions/repositories',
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
			required: ['total_count', 'repositories'],
			properties: {
				total_count: { type: 'integer' },
				repositories: { type: 'array', items: { $ref: 'minimal-repository' } },
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'copilot.listCopilotSeats': () => ({
		id: 'copilot.listCopilotSeats',
		method: 'GET',
		path: '/orgs/{org}/copilot/billing/seats',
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
					description:
						'The page number of the results to fetch. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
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
			type: 'object',
			properties: {
				total_seats: {
					type: 'integer',
					description:
						'Total number of Copilot seats for the organization currently being billed.',
				},
				seats: { type: 'array', items: { $ref: 'copilot-seat-details' } },
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'copilot.removeOrganizationsFromEnterpriseCodingAgentPolicy': () => ({
		id: 'copilot.removeOrganizationsFromEnterpriseCodingAgentPolicy',
		method: 'DELETE',
		path: '/enterprises/{enterprise}/copilot/policies/coding_agent/organizations',
		request: 'json',
		response: 'empty',
		fields: [
			['enterprise', 'path', 'enterprise'],
			['organizations', 'body', 'organizations'],
			['custom_properties', 'body', 'custom_properties'],
		],
		input: {
			type: 'object',
			properties: {
				enterprise: {
					type: 'string',
					description: 'The slug version of the enterprise name.',
				},
				organizations: {
					type: 'array',
					description:
						'List of organization logins within the enterprise to disable Copilot cloud agent for.',
					items: { type: 'string' },
				},
				custom_properties: {
					type: 'array',
					description:
						'List of custom property filters to match organizations. Organizations matching any of the specified property name/value pairs will be included. This is a one-time operation, setting the property on an organization in the future will not automatically update its coding agent policy.',
					items: {
						type: 'object',
						required: ['property_name', 'values'],
						properties: {
							property_name: {
								type: 'string',
								description: 'The name of the custom property to filter by.',
							},
							values: {
								type: 'array',
								description: 'The values of the custom property to match.',
								items: { type: 'string' },
							},
						},
					},
				},
			},
			required: ['enterprise'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'copilot.setCopilotCodingAgentPermissionsOrganization': () => ({
		id: 'copilot.setCopilotCodingAgentPermissionsOrganization',
		method: 'PUT',
		path: '/orgs/{org}/copilot/coding-agent/permissions',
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
						'The policy for which repositories can use Copilot cloud agent. Can be one of `all`, `selected`, or `none`.',
					enum: ['all', 'selected', 'none'],
				},
			},
			required: ['enabled_repositories', 'org'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'copilot.setCopilotCodingAgentSelectedRepositoriesForOrganization': () => ({
		id: 'copilot.setCopilotCodingAgentSelectedRepositoriesForOrganization',
		method: 'PUT',
		path: '/orgs/{org}/copilot/coding-agent/permissions/repositories',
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
						'List of repository IDs to enable for Copilot cloud agent.',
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
	'copilot.setCopilotContentExclusionForOrganization': () => ({
		id: 'copilot.setCopilotContentExclusionForOrganization',
		method: 'PUT',
		path: '/orgs/{org}/copilot/content_exclusion',
		request: 'json',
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
		output: { type: 'object', properties: { message: { type: 'string' } } },
		empty: false,
		bodyAlternatives: [],
	}),
	'copilot.setCopilotTeamCustomizations': () => ({
		id: 'copilot.setCopilotTeamCustomizations',
		method: 'PUT',
		path: '/orgs/{org}/teams/{team_slug}/copilot/customizations',
		request: 'json',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['team_slug', 'path', 'team_slug'],
			['pluginAssignments', 'body', 'pluginAssignments'],
			['extraKnownMarketplaces', 'body', 'extraKnownMarketplaces'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				team_slug: {
					type: 'string',
					description: 'The slug of the team name.',
				},
				pluginAssignments: {
					type: 'object',
					description:
						'Plugins assigned to the team, keyed by `PLUGIN@MARKETPLACE`.',
					additionalProperties: {
						type: 'object',
						properties: {
							state: {
								type: 'string',
								description: 'The assignment state.',
								enum: ['defaultEnabled'],
							},
						},
					},
				},
				extraKnownMarketplaces: {
					type: 'object',
					description:
						'Additional plugin marketplaces available to the team, keyed by marketplace name.',
					additionalProperties: { type: 'object' },
				},
			},
			required: ['org', 'team_slug'],
		},
		output: {
			type: 'object',
			description:
				"The team's customization document. Only the keys `pluginAssignments` and `extraKnownMarketplaces` are supported.",
			additionalProperties: true,
			properties: {
				pluginAssignments: {
					type: 'object',
					description:
						'Plugins assigned to the team, keyed by `PLUGIN@MARKETPLACE`.',
					additionalProperties: {
						type: 'object',
						properties: {
							state: {
								type: 'string',
								description: 'The assignment state.',
								enum: ['defaultEnabled'],
							},
						},
					},
				},
				extraKnownMarketplaces: {
					type: 'object',
					description:
						'Additional plugin marketplaces available to the team, keyed by marketplace name.',
					additionalProperties: { type: 'object' },
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'copilot.setEnterpriseCodeReviewPolicy': () => ({
		id: 'copilot.setEnterpriseCodeReviewPolicy',
		method: 'PUT',
		path: '/enterprises/{enterprise}/copilot/policies/code-review',
		request: 'json',
		response: 'empty',
		fields: [
			['enterprise', 'path', 'enterprise'],
			['policy_state', 'body', 'policy_state'],
		],
		input: {
			type: 'object',
			properties: {
				enterprise: {
					type: 'string',
					description: 'The slug version of the enterprise name.',
				},
				policy_state: {
					type: 'string',
					description: "The enterprise's Copilot code review policy.",
					enum: [
						'enabled_for_all_organizations',
						'disabled_for_all_organizations',
						'configured_by_organization_admins',
					],
				},
			},
			required: ['enterprise', 'policy_state'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'copilot.setEnterpriseCodingAgentPolicy': () => ({
		id: 'copilot.setEnterpriseCodingAgentPolicy',
		method: 'PUT',
		path: '/enterprises/{enterprise}/copilot/policies/coding_agent',
		request: 'json',
		response: 'empty',
		fields: [
			['enterprise', 'path', 'enterprise'],
			['policy_state', 'body', 'policy_state'],
		],
		input: {
			type: 'object',
			properties: {
				enterprise: {
					type: 'string',
					description: 'The slug version of the enterprise name.',
				},
				policy_state: {
					type: 'string',
					description:
						'The policy state for Copilot cloud agent in the enterprise. Can be one of `enabled_for_all_orgs`, `disabled_for_all_orgs`, `enabled_for_selected_orgs`, or `configured_by_org_admins`.',
					enum: [
						'enabled_for_all_orgs',
						'disabled_for_all_orgs',
						'enabled_for_selected_orgs',
						'configured_by_org_admins',
					],
				},
			},
			required: ['enterprise', 'policy_state'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'copilot.setOrganizationCodeReviewPolicy': () => ({
		id: 'copilot.setOrganizationCodeReviewPolicy',
		method: 'PUT',
		path: '/orgs/{org}/copilot/policies/code-review',
		request: 'json',
		response: 'empty',
		fields: [
			['org', 'path', 'org'],
			['state', 'body', 'state'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				state: {
					type: 'string',
					description: "The organization's Copilot code review policy.",
					enum: ['enabled', 'disabled'],
				},
			},
			required: ['org', 'state'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'copilot.setOrganizationCodeReviewRunner': () => ({
		id: 'copilot.setOrganizationCodeReviewRunner',
		method: 'PUT',
		path: '/orgs/{org}/copilot/code-review/runner',
		request: 'json',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['runner_type', 'body', 'runner_type'],
			['runner_labels', 'body', 'runner_labels'],
			['runner_group_name', 'body', 'runner_group_name'],
			[
				'allow_repository_customization',
				'body',
				'allow_repository_customization',
			],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				runner_type: {
					type: 'string',
					description:
						'The type of runner. `standard` uses GitHub-hosted runners. `labeled` uses runners that match the labels or runner group.',
					enum: ['standard', 'labeled'],
				},
				runner_labels: {
					type: 'array',
					nullable: true,
					description: 'The runner labels for a labeled runner.',
					items: { type: 'string' },
				},
				runner_group_name: {
					type: 'string',
					nullable: true,
					description: 'The runner group for a labeled runner.',
				},
				allow_repository_customization: {
					type: 'boolean',
					description:
						'Whether repositories can use their own runner configuration.',
				},
			},
			required: ['org', 'runner_type'],
		},
		output: { $ref: 'organization-copilot-code-review-runner' },
		empty: false,
		bodyAlternatives: [],
	}),
	'copilot.updateOrganizationCodeReviewSettings': () => ({
		id: 'copilot.updateOrganizationCodeReviewSettings',
		method: 'PATCH',
		path: '/orgs/{org}/copilot/code-review/settings',
		request: 'json',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['default_review_effort', 'body', 'default_review_effort'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				default_review_effort: {
					type: 'string',
					description:
						"The default review effort for repositories that do not choose their own. Use `inherit` to clear the organization's value. Only efforts listed in the settings' `available_review_efforts` are accepted, and a rejected effort's error message lists them. For more information, see [Review effort level](https://docs.github.com/copilot/concepts/agent-capabilities/agent-powered-workflows-and-operations/code-review#review-effort-level).",
				},
			},
			required: ['org'],
		},
		output: { $ref: 'organization-copilot-code-review-settings' },
		empty: false,
		bodyAlternatives: [],
	}),
	'copilot.updateRepositoryCodeReviewSettings': () => ({
		id: 'copilot.updateRepositoryCodeReviewSettings',
		method: 'PATCH',
		path: '/repos/{owner}/{repo}/copilot/code-review/settings',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['review_effort', 'body', 'review_effort'],
			['severity_filter', 'body', 'severity_filter'],
			['custom_instructions_enabled', 'body', 'custom_instructions_enabled'],
			['mcp_enabled', 'body', 'mcp_enabled'],
			['cross_repo_context_enabled', 'body', 'cross_repo_context_enabled'],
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
				review_effort: {
					type: 'string',
					description:
						"The review effort for the repository. Use `inherit` to clear the repository's value. Only efforts listed in the settings' `available_review_efforts` are accepted, and a rejected effort's error message lists them. For more information, see [Review effort level](https://docs.github.com/copilot/concepts/agent-capabilities/agent-powered-workflows-and-operations/code-review#review-effort-level).",
				},
				severity_filter: {
					type: 'string',
					description:
						'Which review comment severities Copilot code review leaves out. Can only be set when the severity filter is available for the repository.',
					enum: ['no_filter', 'low', 'low_and_medium'],
				},
				custom_instructions_enabled: {
					type: 'boolean',
					description:
						"Whether reviews use the repository's custom instructions.",
				},
				mcp_enabled: {
					type: 'boolean',
					description: 'Whether reviews can use MCP servers.',
				},
				cross_repo_context_enabled: {
					type: 'boolean',
					description:
						'Whether reviews can use public repository search. Can only be set when the public repository search setting is available for the repository.',
				},
			},
			required: ['owner', 'repo'],
		},
		output: { $ref: 'repository-copilot-code-review-settings' },
		empty: false,
		bodyAlternatives: [],
	}),
	'copilotSpaces.addCollaboratorForOrg': () => ({
		id: 'copilotSpaces.addCollaboratorForOrg',
		method: 'POST',
		path: '/orgs/{org}/copilot-spaces/{space_number}/collaborators',
		request: 'json',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['space_number', 'path', 'space_number'],
			['actor_type', 'body', 'actor_type'],
			['actor_identifier', 'body', 'actor_identifier'],
			['role', 'body', 'role'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				space_number: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the Copilot Space.',
				},
				actor_type: {
					type: 'string',
					description: 'The type of actor (user or team).',
					enum: ['User', 'Team'],
				},
				actor_identifier: {
					type: 'string',
					description:
						'The username (for users) or team slug (for teams). The numeric ID of a user or team is also accepted.',
				},
				role: {
					type: 'string',
					description: 'The role to grant to the collaborator.',
					enum: ['reader', 'writer', 'admin'],
				},
			},
			required: [
				'actor_identifier',
				'actor_type',
				'org',
				'role',
				'space_number',
			],
		},
		output: { $ref: 'copilot-space-collaborator' },
		empty: false,
		bodyAlternatives: [],
	}),
	'copilotSpaces.addCollaboratorForUser': () => ({
		id: 'copilotSpaces.addCollaboratorForUser',
		method: 'POST',
		path: '/users/{username}/copilot-spaces/{space_number}/collaborators',
		request: 'json',
		response: 'json',
		fields: [
			['username', 'path', 'username'],
			['space_number', 'path', 'space_number'],
			['actor_type', 'body', 'actor_type'],
			['actor_identifier', 'body', 'actor_identifier'],
			['role', 'body', 'role'],
		],
		input: {
			type: 'object',
			properties: {
				username: {
					type: 'string',
					description: 'The handle for the GitHub user account.',
				},
				space_number: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the Copilot Space.',
				},
				actor_type: {
					type: 'string',
					description:
						'The type of actor (must be `User` for user-owned spaces; `Team` will be rejected).',
					enum: ['User', 'Team'],
				},
				actor_identifier: {
					type: 'string',
					description:
						'The username of the collaborator. The numeric user ID is also accepted.',
				},
				role: {
					type: 'string',
					description: 'The role to grant to the collaborator.',
					enum: ['reader', 'writer', 'admin'],
				},
			},
			required: [
				'actor_identifier',
				'actor_type',
				'role',
				'space_number',
				'username',
			],
		},
		output: { $ref: 'copilot-space-collaborator' },
		empty: false,
		bodyAlternatives: [],
	}),
	'copilotSpaces.createForOrg': () => ({
		id: 'copilotSpaces.createForOrg',
		method: 'POST',
		path: '/orgs/{org}/copilot-spaces',
		request: 'json',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['name', 'body', 'name'],
			['description', 'body', 'description'],
			['general_instructions', 'body', 'general_instructions'],
			['base_role', 'body', 'base_role'],
			['resources_attributes', 'body', 'resources_attributes'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				name: { type: 'string', description: 'The name of the Copilot Space.' },
				description: {
					type: 'string',
					description: 'A description of the Copilot Space.',
				},
				general_instructions: {
					type: 'string',
					description: 'General instructions for the Copilot Space.',
					maxLength: 4000,
				},
				base_role: {
					type: 'string',
					description:
						'The base role that determines default permissions for organization members. - `no_access`: No default access (default) - `reader`: Organization members can read the space - `writer`: Organization members can read and edit the space - `admin`: Organization members have full admin access to the space',
					enum: ['reader', 'writer', 'admin', 'no_access'],
				},
				resources_attributes: {
					type: 'array',
					description: 'Resources to attach to the space.',
					items: {
						type: 'object',
						properties: {
							resource_type: {
								type: 'string',
								description: 'The type of resource.',
								enum: [
									'repository',
									'github_file',
									'free_text',
									'github_issue',
									'github_pull_request',
									'media_content',
									'uploaded_text_file',
								],
							},
							metadata: {
								type: 'object',
								description: 'Metadata specific to the resource type.',
								properties: {
									repository_id: {
										type: 'integer',
										description:
											'Repository ID for repository or file resources.',
									},
									file_path: {
										type: 'string',
										description: 'File path for file resources.',
									},
									text: {
										type: 'string',
										description: 'Text content for free text resources.',
									},
									name: {
										type: 'string',
										description: 'Name for the resource.',
									},
									number: {
										type: 'integer',
										description: 'Issue or PR number.',
									},
								},
							},
						},
					},
				},
			},
			required: ['name', 'org'],
		},
		output: { $ref: 'copilot-space' },
		empty: false,
		bodyAlternatives: [],
	}),
	'copilotSpaces.createForUser': () => ({
		id: 'copilotSpaces.createForUser',
		method: 'POST',
		path: '/users/{username}/copilot-spaces',
		request: 'json',
		response: 'json',
		fields: [
			['username', 'path', 'username'],
			['name', 'body', 'name'],
			['description', 'body', 'description'],
			['general_instructions', 'body', 'general_instructions'],
			['base_role', 'body', 'base_role'],
			['resources_attributes', 'body', 'resources_attributes'],
		],
		input: {
			type: 'object',
			properties: {
				username: {
					type: 'string',
					description: 'The handle for the GitHub user account.',
				},
				name: { type: 'string', description: 'The name of the Copilot Space.' },
				description: {
					type: 'string',
					description: 'A description of the Copilot Space.',
				},
				general_instructions: {
					type: 'string',
					description: 'General instructions for the Copilot Space.',
					maxLength: 4000,
				},
				base_role: {
					type: 'string',
					description:
						'The base role that determines default permissions for the space. - `no_access`: No default access (default) - `reader`: Makes the space publicly readable Note: User spaces do not support writer or admin base roles.',
					enum: ['reader', 'no_access'],
				},
				resources_attributes: {
					type: 'array',
					description: 'Resources to attach to the space.',
					items: {
						type: 'object',
						properties: {
							resource_type: {
								type: 'string',
								description: 'The type of resource.',
								enum: [
									'repository',
									'github_file',
									'free_text',
									'github_issue',
									'github_pull_request',
									'media_content',
									'uploaded_text_file',
								],
							},
							metadata: {
								type: 'object',
								description: 'Metadata specific to the resource type.',
								properties: {
									repository_id: {
										type: 'integer',
										description:
											'Repository ID for repository or file resources.',
									},
									file_path: {
										type: 'string',
										description: 'File path for file resources.',
									},
									text: {
										type: 'string',
										description: 'Text content for free text resources.',
									},
									name: {
										type: 'string',
										description: 'Name for the resource.',
									},
									number: {
										type: 'integer',
										description: 'Issue or PR number.',
									},
								},
							},
						},
					},
				},
			},
			required: ['name', 'username'],
		},
		output: { $ref: 'copilot-space' },
		empty: false,
		bodyAlternatives: [],
	}),
	'copilotSpaces.createResourceForOrg': () => ({
		id: 'copilotSpaces.createResourceForOrg',
		method: 'POST',
		path: '/orgs/{org}/copilot-spaces/{space_number}/resources',
		request: 'json',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['space_number', 'path', 'space_number'],
			['resource_type', 'body', 'resource_type'],
			['metadata', 'body', 'metadata'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				space_number: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the Copilot Space.',
				},
				resource_type: {
					type: 'string',
					description: 'The type of resource to create.',
					enum: [
						'repository',
						'github_file',
						'free_text',
						'github_issue',
						'github_pull_request',
					],
				},
				metadata: {
					type: 'object',
					description: 'Resource-specific metadata.',
					additionalProperties: true,
				},
			},
			required: ['metadata', 'org', 'resource_type', 'space_number'],
		},
		output: { $ref: 'copilot-space-resource' },
		empty: false,
		bodyAlternatives: [],
	}),
	'copilotSpaces.createResourceForUser': () => ({
		id: 'copilotSpaces.createResourceForUser',
		method: 'POST',
		path: '/users/{username}/copilot-spaces/{space_number}/resources',
		request: 'json',
		response: 'json',
		fields: [
			['username', 'path', 'username'],
			['space_number', 'path', 'space_number'],
			['resource_type', 'body', 'resource_type'],
			['metadata', 'body', 'metadata'],
		],
		input: {
			type: 'object',
			properties: {
				username: {
					type: 'string',
					description: 'The handle for the GitHub user account.',
				},
				space_number: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the Copilot Space.',
				},
				resource_type: {
					type: 'string',
					description: 'The type of resource to create.',
					enum: [
						'repository',
						'github_file',
						'free_text',
						'github_issue',
						'github_pull_request',
					],
				},
				metadata: {
					type: 'object',
					description: 'Resource-specific metadata.',
					additionalProperties: true,
				},
			},
			required: ['metadata', 'resource_type', 'space_number', 'username'],
		},
		output: { $ref: 'copilot-space-resource' },
		empty: false,
		bodyAlternatives: [],
	}),
	'copilotSpaces.deleteForOrg': () => ({
		id: 'copilotSpaces.deleteForOrg',
		method: 'DELETE',
		path: '/orgs/{org}/copilot-spaces/{space_number}',
		request: 'none',
		response: 'empty',
		fields: [
			['org', 'path', 'org'],
			['space_number', 'path', 'space_number'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				space_number: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the Copilot Space.',
				},
			},
			required: ['org', 'space_number'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'copilotSpaces.deleteForUser': () => ({
		id: 'copilotSpaces.deleteForUser',
		method: 'DELETE',
		path: '/users/{username}/copilot-spaces/{space_number}',
		request: 'none',
		response: 'empty',
		fields: [
			['username', 'path', 'username'],
			['space_number', 'path', 'space_number'],
		],
		input: {
			type: 'object',
			properties: {
				username: {
					type: 'string',
					description: 'The handle for the GitHub user account.',
				},
				space_number: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the Copilot Space.',
				},
			},
			required: ['space_number', 'username'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'copilotSpaces.deleteResourceForOrg': () => ({
		id: 'copilotSpaces.deleteResourceForOrg',
		method: 'DELETE',
		path: '/orgs/{org}/copilot-spaces/{space_number}/resources/{space_resource_id}',
		request: 'none',
		response: 'empty',
		fields: [
			['org', 'path', 'org'],
			['space_number', 'path', 'space_number'],
			['space_resource_id', 'path', 'space_resource_id'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				space_number: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the Copilot Space.',
				},
				space_resource_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the resource.',
				},
			},
			required: ['org', 'space_number', 'space_resource_id'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'copilotSpaces.deleteResourceForUser': () => ({
		id: 'copilotSpaces.deleteResourceForUser',
		method: 'DELETE',
		path: '/users/{username}/copilot-spaces/{space_number}/resources/{space_resource_id}',
		request: 'none',
		response: 'empty',
		fields: [
			['username', 'path', 'username'],
			['space_number', 'path', 'space_number'],
			['space_resource_id', 'path', 'space_resource_id'],
		],
		input: {
			type: 'object',
			properties: {
				username: {
					type: 'string',
					description: 'The handle for the GitHub user account.',
				},
				space_number: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the Copilot Space.',
				},
				space_resource_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the resource.',
				},
			},
			required: ['space_number', 'space_resource_id', 'username'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'copilotSpaces.getForOrg': () => ({
		id: 'copilotSpaces.getForOrg',
		method: 'GET',
		path: '/orgs/{org}/copilot-spaces/{space_number}',
		request: 'none',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['space_number', 'path', 'space_number'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				space_number: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the Copilot Space.',
				},
			},
			required: ['org', 'space_number'],
		},
		output: { $ref: 'copilot-space' },
		empty: false,
		bodyAlternatives: [],
	}),
	'copilotSpaces.getForUser': () => ({
		id: 'copilotSpaces.getForUser',
		method: 'GET',
		path: '/users/{username}/copilot-spaces/{space_number}',
		request: 'none',
		response: 'json',
		fields: [
			['username', 'path', 'username'],
			['space_number', 'path', 'space_number'],
		],
		input: {
			type: 'object',
			properties: {
				username: {
					type: 'string',
					description: 'The handle for the GitHub user account.',
				},
				space_number: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the Copilot Space.',
				},
			},
			required: ['space_number', 'username'],
		},
		output: { $ref: 'copilot-space' },
		empty: false,
		bodyAlternatives: [],
	}),
	'copilotSpaces.getResourceForOrg': () => ({
		id: 'copilotSpaces.getResourceForOrg',
		method: 'GET',
		path: '/orgs/{org}/copilot-spaces/{space_number}/resources/{space_resource_id}',
		request: 'none',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['space_number', 'path', 'space_number'],
			['space_resource_id', 'path', 'space_resource_id'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				space_number: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the Copilot Space.',
				},
				space_resource_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the resource.',
				},
			},
			required: ['org', 'space_number', 'space_resource_id'],
		},
		output: { $ref: 'copilot-space-resource' },
		empty: false,
		bodyAlternatives: [],
	}),
	'copilotSpaces.getResourceForUser': () => ({
		id: 'copilotSpaces.getResourceForUser',
		method: 'GET',
		path: '/users/{username}/copilot-spaces/{space_number}/resources/{space_resource_id}',
		request: 'none',
		response: 'json',
		fields: [
			['username', 'path', 'username'],
			['space_number', 'path', 'space_number'],
			['space_resource_id', 'path', 'space_resource_id'],
		],
		input: {
			type: 'object',
			properties: {
				username: {
					type: 'string',
					description: 'The handle for the GitHub user account.',
				},
				space_number: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the Copilot Space.',
				},
				space_resource_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the resource.',
				},
			},
			required: ['space_number', 'space_resource_id', 'username'],
		},
		output: { $ref: 'copilot-space-resource' },
		empty: false,
		bodyAlternatives: [],
	}),
	'copilotSpaces.listCollaboratorsForOrg': () => ({
		id: 'copilotSpaces.listCollaboratorsForOrg',
		method: 'GET',
		path: '/orgs/{org}/copilot-spaces/{space_number}/collaborators',
		request: 'none',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['space_number', 'path', 'space_number'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				space_number: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the Copilot Space.',
				},
			},
			required: ['org', 'space_number'],
		},
		output: {
			type: 'object',
			required: ['collaborators'],
			properties: {
				collaborators: {
					type: 'array',
					description: 'The list of collaborators for this Copilot Space.',
					items: { $ref: 'copilot-space-collaborator' },
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'copilotSpaces.listCollaboratorsForUser': () => ({
		id: 'copilotSpaces.listCollaboratorsForUser',
		method: 'GET',
		path: '/users/{username}/copilot-spaces/{space_number}/collaborators',
		request: 'none',
		response: 'json',
		fields: [
			['username', 'path', 'username'],
			['space_number', 'path', 'space_number'],
		],
		input: {
			type: 'object',
			properties: {
				username: {
					type: 'string',
					description: 'The handle for the GitHub user account.',
				},
				space_number: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the Copilot Space.',
				},
			},
			required: ['space_number', 'username'],
		},
		output: {
			type: 'object',
			required: ['collaborators'],
			properties: {
				collaborators: {
					type: 'array',
					description: 'The list of collaborators for this Copilot Space.',
					items: { $ref: 'copilot-space-collaborator' },
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'copilotSpaces.listForOrg': () => ({
		id: 'copilotSpaces.listForOrg',
		method: 'GET',
		path: '/orgs/{org}/copilot-spaces',
		request: 'none',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['per_page', 'query', 'per_page'],
			['before', 'query', 'before'],
			['after', 'query', 'after'],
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
					minimum: 1,
					maximum: 100,
					description: 'The number of results per page (max 100).',
				},
				before: {
					type: 'string',
					description:
						'A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for results before this cursor.',
				},
				after: {
					type: 'string',
					description:
						'A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for results after this cursor.',
				},
			},
			required: ['org'],
		},
		output: {
			type: 'object',
			required: ['spaces'],
			properties: {
				spaces: {
					type: 'array',
					description: 'The list of Copilot Spaces on this page of results.',
					items: { $ref: 'copilot-space' },
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'copilotSpaces.listForUser': () => ({
		id: 'copilotSpaces.listForUser',
		method: 'GET',
		path: '/users/{username}/copilot-spaces',
		request: 'none',
		response: 'json',
		fields: [
			['username', 'path', 'username'],
			['per_page', 'query', 'per_page'],
			['before', 'query', 'before'],
			['after', 'query', 'after'],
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
					minimum: 1,
					maximum: 100,
					description: 'The number of results per page (max 100).',
				},
				before: {
					type: 'string',
					description:
						'A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for results before this cursor.',
				},
				after: {
					type: 'string',
					description:
						'A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for results after this cursor.',
				},
			},
			required: ['username'],
		},
		output: {
			type: 'object',
			required: ['spaces'],
			properties: {
				spaces: {
					type: 'array',
					description: 'The list of Copilot Spaces on this page of results.',
					items: { $ref: 'copilot-space' },
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'copilotSpaces.listResourcesForOrg': () => ({
		id: 'copilotSpaces.listResourcesForOrg',
		method: 'GET',
		path: '/orgs/{org}/copilot-spaces/{space_number}/resources',
		request: 'none',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['space_number', 'path', 'space_number'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				space_number: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the Copilot Space.',
				},
			},
			required: ['org', 'space_number'],
		},
		output: {
			type: 'object',
			required: ['resources'],
			properties: {
				resources: {
					type: 'array',
					description: 'The list of resources attached to this Copilot Space.',
					items: { $ref: 'copilot-space-resource' },
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'copilotSpaces.listResourcesForUser': () => ({
		id: 'copilotSpaces.listResourcesForUser',
		method: 'GET',
		path: '/users/{username}/copilot-spaces/{space_number}/resources',
		request: 'none',
		response: 'json',
		fields: [
			['username', 'path', 'username'],
			['space_number', 'path', 'space_number'],
		],
		input: {
			type: 'object',
			properties: {
				username: {
					type: 'string',
					description: 'The handle for the GitHub user account.',
				},
				space_number: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the Copilot Space.',
				},
			},
			required: ['space_number', 'username'],
		},
		output: {
			type: 'object',
			required: ['resources'],
			properties: {
				resources: {
					type: 'array',
					description: 'The list of resources attached to this Copilot Space.',
					items: { $ref: 'copilot-space-resource' },
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'copilotSpaces.removeCollaboratorForOrg': () => ({
		id: 'copilotSpaces.removeCollaboratorForOrg',
		method: 'DELETE',
		path: '/orgs/{org}/copilot-spaces/{space_number}/collaborators/{actor_type}/{actor_identifier}',
		request: 'none',
		response: 'empty',
		fields: [
			['org', 'path', 'org'],
			['space_number', 'path', 'space_number'],
			['actor_type', 'path', 'actor_type'],
			['actor_identifier', 'path', 'actor_identifier'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				space_number: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the Copilot Space.',
				},
				actor_type: {
					type: 'string',
					enum: ['User', 'Team'],
					description: 'The type of actor (user or team).',
				},
				actor_identifier: {
					type: 'string',
					description:
						'The username (for users) or team slug (for teams). The numeric ID of a user or team is also accepted.',
				},
			},
			required: ['actor_identifier', 'actor_type', 'org', 'space_number'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'copilotSpaces.removeCollaboratorForUser': () => ({
		id: 'copilotSpaces.removeCollaboratorForUser',
		method: 'DELETE',
		path: '/users/{username}/copilot-spaces/{space_number}/collaborators/{actor_type}/{actor_identifier}',
		request: 'none',
		response: 'empty',
		fields: [
			['username', 'path', 'username'],
			['space_number', 'path', 'space_number'],
			['actor_type', 'path', 'actor_type'],
			['actor_identifier', 'path', 'actor_identifier'],
		],
		input: {
			type: 'object',
			properties: {
				username: {
					type: 'string',
					description: 'The handle for the GitHub user account.',
				},
				space_number: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the Copilot Space.',
				},
				actor_type: {
					type: 'string',
					enum: ['User', 'Team'],
					description:
						'The type of actor (must be `User` for user-owned spaces; `Team` will be rejected).',
				},
				actor_identifier: {
					type: 'string',
					description:
						'The username of the collaborator. The numeric user ID is also accepted.',
				},
			},
			required: ['actor_identifier', 'actor_type', 'space_number', 'username'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'copilotSpaces.updateCollaboratorForOrg': () => ({
		id: 'copilotSpaces.updateCollaboratorForOrg',
		method: 'PUT',
		path: '/orgs/{org}/copilot-spaces/{space_number}/collaborators/{actor_type}/{actor_identifier}',
		request: 'json',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['space_number', 'path', 'space_number'],
			['actor_type', 'path', 'actor_type'],
			['actor_identifier', 'path', 'actor_identifier'],
			['role', 'body', 'role'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				space_number: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the Copilot Space.',
				},
				actor_type: {
					type: 'string',
					enum: ['User', 'Team'],
					description: 'The type of actor (user or team).',
				},
				actor_identifier: {
					type: 'string',
					description:
						'The username (for users) or team slug (for teams). The numeric ID of a user or team is also accepted.',
				},
				role: {
					type: 'string',
					description:
						'The new role to grant to the collaborator. Use `no_access` to remove the collaborator.',
					enum: ['reader', 'writer', 'admin', 'no_access'],
				},
			},
			required: [
				'actor_identifier',
				'actor_type',
				'org',
				'role',
				'space_number',
			],
		},
		output: { $ref: 'copilot-space-collaborator' },
		empty: true,
		bodyAlternatives: [],
	}),
	'copilotSpaces.updateCollaboratorForUser': () => ({
		id: 'copilotSpaces.updateCollaboratorForUser',
		method: 'PUT',
		path: '/users/{username}/copilot-spaces/{space_number}/collaborators/{actor_type}/{actor_identifier}',
		request: 'json',
		response: 'json',
		fields: [
			['username', 'path', 'username'],
			['space_number', 'path', 'space_number'],
			['actor_type', 'path', 'actor_type'],
			['actor_identifier', 'path', 'actor_identifier'],
			['role', 'body', 'role'],
		],
		input: {
			type: 'object',
			properties: {
				username: {
					type: 'string',
					description: 'The handle for the GitHub user account.',
				},
				space_number: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the Copilot Space.',
				},
				actor_type: {
					type: 'string',
					enum: ['User', 'Team'],
					description:
						'The type of actor (must be `User` for user-owned spaces; `Team` will be rejected).',
				},
				actor_identifier: {
					type: 'string',
					description:
						'The username of the collaborator. The numeric user ID is also accepted.',
				},
				role: {
					type: 'string',
					description:
						'The new role to grant to the collaborator. Use `no_access` to remove the collaborator.',
					enum: ['reader', 'writer', 'admin', 'no_access'],
				},
			},
			required: [
				'actor_identifier',
				'actor_type',
				'role',
				'space_number',
				'username',
			],
		},
		output: { $ref: 'copilot-space-collaborator' },
		empty: true,
		bodyAlternatives: [],
	}),
	'copilotSpaces.updateForOrg': () => ({
		id: 'copilotSpaces.updateForOrg',
		method: 'PUT',
		path: '/orgs/{org}/copilot-spaces/{space_number}',
		request: 'json',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['space_number', 'path', 'space_number'],
			['name', 'body', 'name'],
			['description', 'body', 'description'],
			['general_instructions', 'body', 'general_instructions'],
			['base_role', 'body', 'base_role'],
			['resources_attributes', 'body', 'resources_attributes'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				space_number: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the Copilot Space.',
				},
				name: { type: 'string', description: 'The name of the Copilot Space.' },
				description: {
					type: 'string',
					description: 'A description of the Copilot Space.',
				},
				general_instructions: {
					type: 'string',
					description: 'General instructions for the Copilot Space.',
					maxLength: 4000,
				},
				base_role: {
					type: 'string',
					description:
						'The base role that determines default permissions for organization members. Changing this field requires admin permissions. - `no_access`: No default access (default) - `reader`: Organization members can read the space - `writer`: Organization members can read and edit the space - `admin`: Organization members have full admin access to the space',
					enum: ['reader', 'writer', 'admin', 'no_access'],
				},
				resources_attributes: {
					type: 'array',
					description: 'Resources to attach to the space.',
					items: {
						type: 'object',
						properties: {
							resource_type: {
								type: 'string',
								description: 'The type of resource.',
								enum: [
									'repository',
									'github_file',
									'free_text',
									'github_issue',
									'github_pull_request',
									'media_content',
									'uploaded_text_file',
								],
							},
							metadata: {
								type: 'object',
								description: 'Metadata specific to the resource type.',
								properties: {
									repository_id: {
										type: 'integer',
										description:
											'Repository ID for repository or file resources.',
									},
									file_path: {
										type: 'string',
										description: 'File path for file resources.',
									},
									text: {
										type: 'string',
										description: 'Text content for free text resources.',
									},
									name: {
										type: 'string',
										description: 'Name for the resource.',
									},
									number: {
										type: 'integer',
										description: 'Issue or PR number.',
									},
								},
							},
						},
					},
				},
			},
			required: ['org', 'space_number'],
		},
		output: { $ref: 'copilot-space' },
		empty: false,
		bodyAlternatives: [],
	}),
	'copilotSpaces.updateForUser': () => ({
		id: 'copilotSpaces.updateForUser',
		method: 'PUT',
		path: '/users/{username}/copilot-spaces/{space_number}',
		request: 'json',
		response: 'json',
		fields: [
			['username', 'path', 'username'],
			['space_number', 'path', 'space_number'],
			['name', 'body', 'name'],
			['description', 'body', 'description'],
			['general_instructions', 'body', 'general_instructions'],
			['base_role', 'body', 'base_role'],
			['resources_attributes', 'body', 'resources_attributes'],
		],
		input: {
			type: 'object',
			properties: {
				username: {
					type: 'string',
					description: 'The handle for the GitHub user account.',
				},
				space_number: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the Copilot Space.',
				},
				name: { type: 'string', description: 'The name of the Copilot Space.' },
				description: {
					type: 'string',
					description: 'A description of the Copilot Space.',
				},
				general_instructions: {
					type: 'string',
					description: 'General instructions for the Copilot Space.',
					maxLength: 4000,
				},
				base_role: {
					type: 'string',
					description:
						'The base role that determines default permissions for the space. Changing this field requires admin permissions. - `no_access`: No default access (default) - `reader`: Makes the space publicly readable Note: User spaces do not support writer or admin base roles.',
					enum: ['reader', 'no_access'],
				},
				resources_attributes: {
					type: 'array',
					description: 'Resources to attach to the space.',
					items: {
						type: 'object',
						properties: {
							resource_type: {
								type: 'string',
								description: 'The type of resource.',
								enum: [
									'repository',
									'github_file',
									'free_text',
									'github_issue',
									'github_pull_request',
									'media_content',
									'uploaded_text_file',
								],
							},
							metadata: {
								type: 'object',
								description: 'Metadata specific to the resource type.',
								properties: {
									repository_id: {
										type: 'integer',
										description:
											'Repository ID for repository or file resources.',
									},
									file_path: {
										type: 'string',
										description: 'File path for file resources.',
									},
									text: {
										type: 'string',
										description: 'Text content for free text resources.',
									},
									name: {
										type: 'string',
										description: 'Name for the resource.',
									},
									number: {
										type: 'integer',
										description: 'Issue or PR number.',
									},
								},
							},
						},
					},
				},
			},
			required: ['space_number', 'username'],
		},
		output: { $ref: 'copilot-space' },
		empty: false,
		bodyAlternatives: [],
	}),
	'copilotSpaces.updateResourceForOrg': () => ({
		id: 'copilotSpaces.updateResourceForOrg',
		method: 'PUT',
		path: '/orgs/{org}/copilot-spaces/{space_number}/resources/{space_resource_id}',
		request: 'json',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['space_number', 'path', 'space_number'],
			['space_resource_id', 'path', 'space_resource_id'],
			['metadata', 'body', 'metadata'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				space_number: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the Copilot Space.',
				},
				space_resource_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the resource.',
				},
				metadata: {
					type: 'object',
					description: 'Updated resource-specific metadata.',
					additionalProperties: true,
				},
			},
			required: ['org', 'space_number', 'space_resource_id'],
		},
		output: { $ref: 'copilot-space-resource' },
		empty: false,
		bodyAlternatives: [],
	}),
	'copilotSpaces.updateResourceForUser': () => ({
		id: 'copilotSpaces.updateResourceForUser',
		method: 'PUT',
		path: '/users/{username}/copilot-spaces/{space_number}/resources/{space_resource_id}',
		request: 'json',
		response: 'json',
		fields: [
			['username', 'path', 'username'],
			['space_number', 'path', 'space_number'],
			['space_resource_id', 'path', 'space_resource_id'],
			['metadata', 'body', 'metadata'],
		],
		input: {
			type: 'object',
			properties: {
				username: {
					type: 'string',
					description: 'The handle for the GitHub user account.',
				},
				space_number: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the Copilot Space.',
				},
				space_resource_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the resource.',
				},
				metadata: {
					type: 'object',
					description: 'Updated resource-specific metadata.',
					additionalProperties: true,
				},
			},
			required: ['space_number', 'space_resource_id', 'username'],
		},
		output: { $ref: 'copilot-space-resource' },
		empty: false,
		bodyAlternatives: [],
	}),
	'credentials.revoke': () => ({
		id: 'credentials.revoke',
		method: 'POST',
		path: '/credentials/revoke',
		request: 'json',
		response: 'json',
		fields: [['credentials', 'body', 'credentials']],
		input: {
			type: 'object',
			properties: {
				credentials: {
					type: 'array',
					description:
						'A list of credentials to be revoked, up to 1000 per request.',
					minItems: 1,
					maxItems: 1000,
					items: { type: 'string' },
				},
			},
			required: ['credentials'],
		},
		output: { type: 'object' },
		empty: false,
		bodyAlternatives: [],
	}),
	'dependabot.addSelectedRepoToOrgSecret': () => ({
		id: 'dependabot.addSelectedRepoToOrgSecret',
		method: 'PUT',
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
	'dependabot.createOrUpdateOrgSecret': () => ({
		id: 'dependabot.createOrUpdateOrgSecret',
		method: 'PUT',
		path: '/orgs/{org}/dependabot/secrets/{secret_name}',
		request: 'json',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['secret_name', 'path', 'secret_name'],
			['encrypted_value', 'body', 'encrypted_value'],
			['key_id', 'body', 'key_id'],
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
				secret_name: { type: 'string', description: 'The name of the secret.' },
				encrypted_value: {
					type: 'string',
					description:
						'Value for your secret, encrypted with [LibSodium](https://libsodium.gitbook.io/doc/bindings_for_other_languages) using the public key retrieved from the [Get an organization public key](https://docs.github.com/rest/dependabot/secrets#get-an-organization-public-key) endpoint.',
					pattern:
						'^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=|[A-Za-z0-9+/]{4})$',
				},
				key_id: {
					type: 'string',
					description: 'ID of the key you used to encrypt the secret.',
				},
				visibility: {
					type: 'string',
					description:
						'Which type of organization repositories have access to the organization secret. `selected` means only the repositories specified by `selected_repository_ids` can access the secret.',
					enum: ['all', 'private', 'selected'],
				},
				selected_repository_ids: {
					type: 'array',
					description:
						'An array of repository ids that can access the organization secret. You can only provide a list of repository ids when the `visibility` is set to `selected`. You can manage the list of selected repositories using the [List selected repositories for an organization secret](https://docs.github.com/rest/dependabot/secrets#list-selected-repositories-for-an-organization-secret), [Set selected repositories for an organization secret](https://docs.github.com/rest/dependabot/secrets#set-selected-repositories-for-an-organization-secret), and [Remove selected repository from an organization...',
					items: { anyOf: [{ type: 'integer' }, { type: 'string' }] },
				},
			},
			required: ['org', 'secret_name', 'visibility'],
		},
		output: { $ref: 'empty-object' },
		empty: true,
		bodyAlternatives: [],
	}),
	'dependabot.createOrUpdateRepoSecret': () => ({
		id: 'dependabot.createOrUpdateRepoSecret',
		method: 'PUT',
		path: '/repos/{owner}/{repo}/dependabot/secrets/{secret_name}',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['secret_name', 'path', 'secret_name'],
			['encrypted_value', 'body', 'encrypted_value'],
			['key_id', 'body', 'key_id'],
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
				encrypted_value: {
					type: 'string',
					description:
						'Value for your secret, encrypted with [LibSodium](https://libsodium.gitbook.io/doc/bindings_for_other_languages) using the public key retrieved from the [Get a repository public key](https://docs.github.com/rest/dependabot/secrets#get-a-repository-public-key) endpoint.',
					pattern:
						'^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=|[A-Za-z0-9+/]{4})$',
				},
				key_id: {
					type: 'string',
					description: 'ID of the key you used to encrypt the secret.',
				},
			},
			required: ['owner', 'repo', 'secret_name'],
		},
		output: { $ref: 'empty-object' },
		empty: true,
		bodyAlternatives: [],
	}),
	'dependabot.deleteOrgSecret': () => ({
		id: 'dependabot.deleteOrgSecret',
		method: 'DELETE',
		path: '/orgs/{org}/dependabot/secrets/{secret_name}',
		request: 'none',
		response: 'empty',
		fields: [
			['org', 'path', 'org'],
			['secret_name', 'path', 'secret_name'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				secret_name: { type: 'string', description: 'The name of the secret.' },
			},
			required: ['org', 'secret_name'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'dependabot.deleteRepoSecret': () => ({
		id: 'dependabot.deleteRepoSecret',
		method: 'DELETE',
		path: '/repos/{owner}/{repo}/dependabot/secrets/{secret_name}',
		request: 'none',
		response: 'empty',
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
		empty: true,
		bodyAlternatives: [],
	}),
	'dependabot.getAlert': () => ({
		id: 'dependabot.getAlert',
		method: 'GET',
		path: '/repos/{owner}/{repo}/dependabot/alerts/{alert_number}',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['alert_number', 'path', 'alert_number'],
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
			},
			required: ['alert_number', 'owner', 'repo'],
		},
		output: { $ref: 'dependabot-alert' },
		empty: false,
		bodyAlternatives: [],
	}),
	'dependabot.getOrgPublicKey': () => ({
		id: 'dependabot.getOrgPublicKey',
		method: 'GET',
		path: '/orgs/{org}/dependabot/secrets/public-key',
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
		output: { $ref: 'dependabot-public-key' },
		empty: false,
		bodyAlternatives: [],
	}),
	'dependabot.getOrgSecret': () => ({
		id: 'dependabot.getOrgSecret',
		method: 'GET',
		path: '/orgs/{org}/dependabot/secrets/{secret_name}',
		request: 'none',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['secret_name', 'path', 'secret_name'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				secret_name: { type: 'string', description: 'The name of the secret.' },
			},
			required: ['org', 'secret_name'],
		},
		output: { $ref: 'organization-dependabot-secret' },
		empty: false,
		bodyAlternatives: [],
	}),
	'dependabot.getRepoPublicKey': () => ({
		id: 'dependabot.getRepoPublicKey',
		method: 'GET',
		path: '/repos/{owner}/{repo}/dependabot/secrets/public-key',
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
		output: { $ref: 'dependabot-public-key' },
		empty: false,
		bodyAlternatives: [],
	}),
};
