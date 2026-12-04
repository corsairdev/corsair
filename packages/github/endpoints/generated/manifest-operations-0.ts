// Generated from github/rest-api-description@cc4c0f2eadf3 (2022-11-28). Run the GitHub generator to update.
// Entries are GithubOperation values; manifest.ts reads them.
export const operationData0: Record<string, () => unknown> = {
	'actions.addCustomLabelsToSelfHostedRunnerForOrg': () => ({
		id: 'actions.addCustomLabelsToSelfHostedRunnerForOrg',
		method: 'POST',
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
					description: 'The names of the custom labels to add to the runner.',
					minItems: 1,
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
	'actions.addCustomLabelsToSelfHostedRunnerForRepo': () => ({
		id: 'actions.addCustomLabelsToSelfHostedRunnerForRepo',
		method: 'POST',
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
					description: 'The names of the custom labels to add to the runner.',
					minItems: 1,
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
	'actions.addRepoAccessToSelfHostedRunnerGroupInOrg': () => ({
		id: 'actions.addRepoAccessToSelfHostedRunnerGroupInOrg',
		method: 'PUT',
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
	'actions.addSelectedRepoToOrgSecret': () => ({
		id: 'actions.addSelectedRepoToOrgSecret',
		method: 'PUT',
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
	'actions.addSelectedRepoToOrgVariable': () => ({
		id: 'actions.addSelectedRepoToOrgVariable',
		method: 'PUT',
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
	'actions.addSelfHostedRunnerToGroupForOrg': () => ({
		id: 'actions.addSelfHostedRunnerToGroupForOrg',
		method: 'PUT',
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
	'actions.approveWorkflowRun': () => ({
		id: 'actions.approveWorkflowRun',
		method: 'POST',
		path: '/repos/{owner}/{repo}/actions/runs/{run_id}/approve',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['run_id', 'path', 'run_id'],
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
			},
			required: ['owner', 'repo', 'run_id'],
		},
		output: { $ref: 'empty-object' },
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.cancelWorkflowRun': () => ({
		id: 'actions.cancelWorkflowRun',
		method: 'POST',
		path: '/repos/{owner}/{repo}/actions/runs/{run_id}/cancel',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['run_id', 'path', 'run_id'],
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
			},
			required: ['owner', 'repo', 'run_id'],
		},
		output: { $ref: 'empty-object' },
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.createEnvironmentVariable': () => ({
		id: 'actions.createEnvironmentVariable',
		method: 'POST',
		path: '/repos/{owner}/{repo}/environments/{environment_name}/variables',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['environment_name', 'path', 'environment_name'],
			['name', 'body', 'name'],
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
				environment_name: {
					type: 'string',
					description:
						'The name of the environment. The name must be URL encoded. For example, any slashes in the name must be replaced with `%2F`.',
				},
				name: { type: 'string', description: 'The name of the variable.' },
				value: { type: 'string', description: 'The value of the variable.' },
			},
			required: ['environment_name', 'name', 'owner', 'repo', 'value'],
		},
		output: { $ref: 'empty-object' },
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.createHostedRunnerForOrg': () => ({
		id: 'actions.createHostedRunnerForOrg',
		method: 'POST',
		path: '/orgs/{org}/actions/hosted-runners',
		request: 'json',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['name', 'body', 'name'],
			['image', 'body', 'image'],
			['size', 'body', 'size'],
			['runner_group_id', 'body', 'runner_group_id'],
			['maximum_runners', 'body', 'maximum_runners'],
			['enable_static_ip', 'body', 'enable_static_ip'],
			['image_gen', 'body', 'image_gen'],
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
						"Name of the runner. Must be between 1 and 64 characters and may only contain upper and lowercase letters a-z, numbers 0-9, '.', '-', and '_'.",
				},
				image: {
					type: 'object',
					description:
						'The image of runner. To list all available images, use `GET /actions/hosted-runners/images/github-owned` or `GET /actions/hosted-runners/images/partner`.',
					properties: {
						id: {
							type: 'string',
							description: 'The unique identifier of the runner image.',
						},
						source: {
							type: 'string',
							description: 'The source of the runner image.',
							enum: ['github', 'partner', 'custom'],
						},
						version: {
							type: 'string',
							nullable: true,
							description:
								'The version of the runner image to deploy. This is relevant only for runners using custom images.',
						},
					},
				},
				size: {
					type: 'string',
					description:
						'The machine size of the runner. To list available sizes, use `GET actions/hosted-runners/machine-sizes`',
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
						'Whether this runner should be created with a static public IP. Note limit on account. To list limits on account, use `GET actions/hosted-runners/limits`',
				},
				image_gen: {
					type: 'boolean',
					description:
						'Whether this runner should be used to generate custom images.',
				},
			},
			required: ['image', 'name', 'org', 'runner_group_id', 'size'],
		},
		output: { $ref: 'actions-hosted-runner' },
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.createOrUpdateEnvironmentSecret': () => ({
		id: 'actions.createOrUpdateEnvironmentSecret',
		method: 'PUT',
		path: '/repos/{owner}/{repo}/environments/{environment_name}/secrets/{secret_name}',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['environment_name', 'path', 'environment_name'],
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
				environment_name: {
					type: 'string',
					description:
						'The name of the environment. The name must be URL encoded. For example, any slashes in the name must be replaced with `%2F`.',
				},
				secret_name: { type: 'string', description: 'The name of the secret.' },
				encrypted_value: {
					type: 'string',
					description:
						'Value for your secret, encrypted with [LibSodium](https://libsodium.gitbook.io/doc/bindings_for_other_languages) using the public key retrieved from the [Get an environment public key](https://docs.github.com/rest/actions/secrets#get-an-environment-public-key) endpoint.',
					pattern:
						'^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=|[A-Za-z0-9+/]{4})$',
				},
				key_id: {
					type: 'string',
					description: 'ID of the key you used to encrypt the secret.',
				},
			},
			required: [
				'encrypted_value',
				'environment_name',
				'key_id',
				'owner',
				'repo',
				'secret_name',
			],
		},
		output: { $ref: 'empty-object' },
		empty: true,
		bodyAlternatives: [],
	}),
	'actions.createOrUpdateOrgSecret': () => ({
		id: 'actions.createOrUpdateOrgSecret',
		method: 'PUT',
		path: '/orgs/{org}/actions/secrets/{secret_name}',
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
						'Value for your secret, encrypted with [LibSodium](https://libsodium.gitbook.io/doc/bindings_for_other_languages) using the public key retrieved from the [Get an organization public key](https://docs.github.com/rest/actions/secrets#get-an-organization-public-key) endpoint.',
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
						'An array of repository ids that can access the organization secret. You can only provide a list of repository ids when the `visibility` is set to `selected`. You can manage the list of selected repositories using the [List selected repositories for an organization secret](https://docs.github.com/rest/actions/secrets#list-selected-repositories-for-an-organization-secret), [Set selected repositories for an organization secret](https://docs.github.com/rest/actions/secrets#set-selected-repositories-for-an-organization-secret), and [Remove selected repository from an organization...',
					items: { type: 'integer' },
				},
			},
			required: [
				'encrypted_value',
				'key_id',
				'org',
				'secret_name',
				'visibility',
			],
		},
		output: { $ref: 'empty-object' },
		empty: true,
		bodyAlternatives: [],
	}),
	'actions.createOrUpdateRepoSecret': () => ({
		id: 'actions.createOrUpdateRepoSecret',
		method: 'PUT',
		path: '/repos/{owner}/{repo}/actions/secrets/{secret_name}',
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
						'Value for your secret, encrypted with [LibSodium](https://libsodium.gitbook.io/doc/bindings_for_other_languages) using the public key retrieved from the [Get a repository public key](https://docs.github.com/rest/actions/secrets#get-a-repository-public-key) endpoint.',
					pattern:
						'^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=|[A-Za-z0-9+/]{4})$',
				},
				key_id: {
					type: 'string',
					description: 'ID of the key you used to encrypt the secret.',
				},
			},
			required: ['encrypted_value', 'key_id', 'owner', 'repo', 'secret_name'],
		},
		output: { $ref: 'empty-object' },
		empty: true,
		bodyAlternatives: [],
	}),
	'actions.createOrgActionsPolicy': () => ({
		id: 'actions.createOrgActionsPolicy',
		method: 'POST',
		path: '/orgs/{org}/actions/policies',
		request: 'json',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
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
				name: { type: 'string', description: 'The name of the policy.' },
				enforcement: { $ref: 'repository-rule-enforcement' },
				conditions: { $ref: 'actions-policy-org-conditions' },
				rules: {
					type: 'array',
					description: 'An array of rules within the policy.',
					items: { $ref: 'actions-rule' },
				},
			},
			required: ['enforcement', 'name', 'org'],
		},
		output: { $ref: 'actions-policy' },
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.createOrgVariable': () => ({
		id: 'actions.createOrgVariable',
		method: 'POST',
		path: '/orgs/{org}/actions/variables',
		request: 'json',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['name', 'body', 'name'],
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
			required: ['name', 'org', 'value', 'visibility'],
		},
		output: { $ref: 'empty-object' },
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.createRegistrationTokenForOrg': () => ({
		id: 'actions.createRegistrationTokenForOrg',
		method: 'POST',
		path: '/orgs/{org}/actions/runners/registration-token',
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
		output: { $ref: 'authentication-token' },
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.createRegistrationTokenForRepo': () => ({
		id: 'actions.createRegistrationTokenForRepo',
		method: 'POST',
		path: '/repos/{owner}/{repo}/actions/runners/registration-token',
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
		output: { $ref: 'authentication-token' },
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.createRemoveTokenForOrg': () => ({
		id: 'actions.createRemoveTokenForOrg',
		method: 'POST',
		path: '/orgs/{org}/actions/runners/remove-token',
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
		output: { $ref: 'authentication-token' },
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.createRemoveTokenForRepo': () => ({
		id: 'actions.createRemoveTokenForRepo',
		method: 'POST',
		path: '/repos/{owner}/{repo}/actions/runners/remove-token',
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
		output: { $ref: 'authentication-token' },
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.createRepoActionsPolicy': () => ({
		id: 'actions.createRepoActionsPolicy',
		method: 'POST',
		path: '/repos/{owner}/{repo}/actions/policies',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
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
				name: { type: 'string', description: 'The name of the policy.' },
				enforcement: { $ref: 'repository-rule-enforcement' },
				conditions: { $ref: 'actions-policy-repo-conditions' },
				rules: {
					type: 'array',
					description: 'An array of rules within the policy.',
					items: { $ref: 'actions-rule' },
				},
			},
			required: ['enforcement', 'name', 'owner', 'repo'],
		},
		output: { $ref: 'actions-policy' },
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.createRepoVariable': () => ({
		id: 'actions.createRepoVariable',
		method: 'POST',
		path: '/repos/{owner}/{repo}/actions/variables',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['name', 'body', 'name'],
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
				value: { type: 'string', description: 'The value of the variable.' },
			},
			required: ['name', 'owner', 'repo', 'value'],
		},
		output: { $ref: 'empty-object' },
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.createSelfHostedRunnerGroupForOrg': () => ({
		id: 'actions.createSelfHostedRunnerGroupForOrg',
		method: 'POST',
		path: '/orgs/{org}/actions/runner-groups',
		request: 'json',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['name', 'body', 'name'],
			['visibility', 'body', 'visibility'],
			['selected_repository_ids', 'body', 'selected_repository_ids'],
			['runners', 'body', 'runners'],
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
				name: { type: 'string', description: 'Name of the runner group.' },
				visibility: {
					type: 'string',
					description:
						'Visibility of a runner group. You can select all repositories, select individual repositories, or limit access to private repositories.',
					enum: ['selected', 'all', 'private'],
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
				runners: {
					type: 'array',
					description: 'List of runner IDs to add to the runner group.',
					items: {
						type: 'integer',
						description: 'Unique identifier of the runner.',
					},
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
					description:
						'The identifier of a hosted compute network configuration.',
				},
			},
			required: ['name', 'org'],
		},
		output: { $ref: 'runner-groups-org' },
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.createWorkflowDispatch': () => ({
		id: 'actions.createWorkflowDispatch',
		method: 'POST',
		path: '/repos/{owner}/{repo}/actions/workflows/{workflow_id}/dispatches',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['workflow_id', 'path', 'workflow_id'],
			['ref', 'body', 'ref'],
			['inputs', 'body', 'inputs'],
			['return_run_details', 'body', 'return_run_details'],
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
				ref: {
					type: 'string',
					description:
						'The git reference for the workflow. The reference can be a branch or tag name.',
				},
				inputs: {
					type: 'object',
					description:
						'Input keys and values configured in the workflow file. The maximum number of properties is 25. Any default properties configured in the workflow file will be used when `inputs` are omitted.',
					additionalProperties: true,
				},
				return_run_details: {
					type: 'boolean',
					description:
						'Whether the response should include the workflow run ID and URLs.',
				},
			},
			required: ['owner', 'ref', 'repo', 'workflow_id'],
		},
		output: { $ref: 'workflow-dispatch-response' },
		empty: true,
		bodyAlternatives: [],
	}),
	'actions.deleteActionsCacheById': () => ({
		id: 'actions.deleteActionsCacheById',
		method: 'DELETE',
		path: '/repos/{owner}/{repo}/actions/caches/{cache_id}',
		request: 'none',
		response: 'empty',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['cache_id', 'path', 'cache_id'],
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
				cache_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the GitHub Actions cache.',
				},
			},
			required: ['cache_id', 'owner', 'repo'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'actions.deleteActionsCacheByKey': () => ({
		id: 'actions.deleteActionsCacheByKey',
		method: 'DELETE',
		path: '/repos/{owner}/{repo}/actions/caches',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['key', 'query', 'key'],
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
				key: {
					type: 'string',
					description: 'A key for identifying the cache.',
				},
				ref: {
					type: 'string',
					description:
						'The full Git reference for narrowing down the cache. The `ref` for a branch should be formatted as `refs/heads/`. To reference a pull request use `refs/pull//merge`.',
				},
			},
			required: ['key', 'owner', 'repo'],
		},
		output: { $ref: 'actions-cache-list' },
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.deleteArtifact': () => ({
		id: 'actions.deleteArtifact',
		method: 'DELETE',
		path: '/repos/{owner}/{repo}/actions/artifacts/{artifact_id}',
		request: 'none',
		response: 'empty',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['artifact_id', 'path', 'artifact_id'],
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
				artifact_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the artifact.',
				},
			},
			required: ['artifact_id', 'owner', 'repo'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'actions.deleteCustomImageFromOrg': () => ({
		id: 'actions.deleteCustomImageFromOrg',
		method: 'DELETE',
		path: '/orgs/{org}/actions/hosted-runners/images/custom/{image_definition_id}',
		request: 'none',
		response: 'empty',
		fields: [
			['org', 'path', 'org'],
			['image_definition_id', 'path', 'image_definition_id'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				image_definition_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'Image definition ID of custom image',
				},
			},
			required: ['image_definition_id', 'org'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'actions.deleteCustomImageVersionFromOrg': () => ({
		id: 'actions.deleteCustomImageVersionFromOrg',
		method: 'DELETE',
		path: '/orgs/{org}/actions/hosted-runners/images/custom/{image_definition_id}/versions/{version}',
		request: 'none',
		response: 'empty',
		fields: [
			['org', 'path', 'org'],
			['image_definition_id', 'path', 'image_definition_id'],
			['version', 'path', 'version'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				image_definition_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'Image definition ID of custom image',
				},
				version: {
					type: 'string',
					pattern: '^\\d+\\.\\d+\\.\\d+$',
					description: 'Version of a custom image',
				},
			},
			required: ['image_definition_id', 'org', 'version'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'actions.deleteEnvironmentSecret': () => ({
		id: 'actions.deleteEnvironmentSecret',
		method: 'DELETE',
		path: '/repos/{owner}/{repo}/environments/{environment_name}/secrets/{secret_name}',
		request: 'none',
		response: 'empty',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['environment_name', 'path', 'environment_name'],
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
				environment_name: {
					type: 'string',
					description:
						'The name of the environment. The name must be URL encoded. For example, any slashes in the name must be replaced with `%2F`.',
				},
				secret_name: { type: 'string', description: 'The name of the secret.' },
			},
			required: ['environment_name', 'owner', 'repo', 'secret_name'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'actions.deleteEnvironmentVariable': () => ({
		id: 'actions.deleteEnvironmentVariable',
		method: 'DELETE',
		path: '/repos/{owner}/{repo}/environments/{environment_name}/variables/{name}',
		request: 'none',
		response: 'empty',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['name', 'path', 'name'],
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
				name: { type: 'string', description: 'The name of the variable.' },
				environment_name: {
					type: 'string',
					description:
						'The name of the environment. The name must be URL encoded. For example, any slashes in the name must be replaced with `%2F`.',
				},
			},
			required: ['environment_name', 'name', 'owner', 'repo'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'actions.deleteHostedRunnerForOrg': () => ({
		id: 'actions.deleteHostedRunnerForOrg',
		method: 'DELETE',
		path: '/orgs/{org}/actions/hosted-runners/{hosted_runner_id}',
		request: 'none',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['hosted_runner_id', 'path', 'hosted_runner_id'],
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
			},
			required: ['hosted_runner_id', 'org'],
		},
		output: { $ref: 'actions-hosted-runner' },
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.deleteOrgActionsPolicy': () => ({
		id: 'actions.deleteOrgActionsPolicy',
		method: 'DELETE',
		path: '/orgs/{org}/actions/policies/{policy_id}',
		request: 'none',
		response: 'empty',
		fields: [
			['org', 'path', 'org'],
			['policy_id', 'path', 'policy_id'],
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
			},
			required: ['org', 'policy_id'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'actions.deleteOrgSecret': () => ({
		id: 'actions.deleteOrgSecret',
		method: 'DELETE',
		path: '/orgs/{org}/actions/secrets/{secret_name}',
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
	'actions.deleteOrgVariable': () => ({
		id: 'actions.deleteOrgVariable',
		method: 'DELETE',
		path: '/orgs/{org}/actions/variables/{name}',
		request: 'none',
		response: 'empty',
		fields: [
			['org', 'path', 'org'],
			['name', 'path', 'name'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				name: { type: 'string', description: 'The name of the variable.' },
			},
			required: ['name', 'org'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'actions.deleteRepoActionsPolicy': () => ({
		id: 'actions.deleteRepoActionsPolicy',
		method: 'DELETE',
		path: '/repos/{owner}/{repo}/actions/policies/{policy_id}',
		request: 'none',
		response: 'empty',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['policy_id', 'path', 'policy_id'],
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
			},
			required: ['owner', 'policy_id', 'repo'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'actions.deleteRepoSecret': () => ({
		id: 'actions.deleteRepoSecret',
		method: 'DELETE',
		path: '/repos/{owner}/{repo}/actions/secrets/{secret_name}',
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
	'actions.deleteRepoVariable': () => ({
		id: 'actions.deleteRepoVariable',
		method: 'DELETE',
		path: '/repos/{owner}/{repo}/actions/variables/{name}',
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
				name: { type: 'string', description: 'The name of the variable.' },
			},
			required: ['name', 'owner', 'repo'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'actions.deleteSelfHostedRunnerFromOrg': () => ({
		id: 'actions.deleteSelfHostedRunnerFromOrg',
		method: 'DELETE',
		path: '/orgs/{org}/actions/runners/{runner_id}',
		request: 'none',
		response: 'empty',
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
		empty: true,
		bodyAlternatives: [],
	}),
	'actions.deleteSelfHostedRunnerFromRepo': () => ({
		id: 'actions.deleteSelfHostedRunnerFromRepo',
		method: 'DELETE',
		path: '/repos/{owner}/{repo}/actions/runners/{runner_id}',
		request: 'none',
		response: 'empty',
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
		empty: true,
		bodyAlternatives: [],
	}),
	'actions.deleteSelfHostedRunnerGroupFromOrg': () => ({
		id: 'actions.deleteSelfHostedRunnerGroupFromOrg',
		method: 'DELETE',
		path: '/orgs/{org}/actions/runner-groups/{runner_group_id}',
		request: 'none',
		response: 'empty',
		fields: [
			['org', 'path', 'org'],
			['runner_group_id', 'path', 'runner_group_id'],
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
			},
			required: ['org', 'runner_group_id'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'actions.deleteWorkflowRun': () => ({
		id: 'actions.deleteWorkflowRun',
		method: 'DELETE',
		path: '/repos/{owner}/{repo}/actions/runs/{run_id}',
		request: 'none',
		response: 'empty',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['run_id', 'path', 'run_id'],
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
			},
			required: ['owner', 'repo', 'run_id'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'actions.deleteWorkflowRunLogs': () => ({
		id: 'actions.deleteWorkflowRunLogs',
		method: 'DELETE',
		path: '/repos/{owner}/{repo}/actions/runs/{run_id}/logs',
		request: 'none',
		response: 'empty',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['run_id', 'path', 'run_id'],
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
			},
			required: ['owner', 'repo', 'run_id'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'actions.disableSelectedRepositoryGithubActionsOrganization': () => ({
		id: 'actions.disableSelectedRepositoryGithubActionsOrganization',
		method: 'DELETE',
		path: '/orgs/{org}/actions/permissions/repositories/{repository_id}',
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
	'actions.disableSelectedRepositorySelfHostedRunnersOrganization': () => ({
		id: 'actions.disableSelectedRepositorySelfHostedRunnersOrganization',
		method: 'DELETE',
		path: '/orgs/{org}/actions/permissions/self-hosted-runners/repositories/{repository_id}',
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
	'actions.disableWorkflow': () => ({
		id: 'actions.disableWorkflow',
		method: 'PUT',
		path: '/repos/{owner}/{repo}/actions/workflows/{workflow_id}/disable',
		request: 'none',
		response: 'empty',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['workflow_id', 'path', 'workflow_id'],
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
			},
			required: ['owner', 'repo', 'workflow_id'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'actions.downloadArtifact': () => ({
		id: 'actions.downloadArtifact',
		method: 'GET',
		path: '/repos/{owner}/{repo}/actions/artifacts/{artifact_id}/{archive_format}',
		request: 'none',
		response: 'file',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['artifact_id', 'path', 'artifact_id'],
			['archive_format', 'path', 'archive_format'],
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
				artifact_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the artifact.',
				},
				archive_format: { type: 'string' },
			},
			required: ['archive_format', 'artifact_id', 'owner', 'repo'],
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.downloadJobLogsForWorkflowRun': () => ({
		id: 'actions.downloadJobLogsForWorkflowRun',
		method: 'GET',
		path: '/repos/{owner}/{repo}/actions/jobs/{job_id}/logs',
		request: 'none',
		response: 'file',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['job_id', 'path', 'job_id'],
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
			},
			required: ['job_id', 'owner', 'repo'],
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.downloadStepLogsForWorkflowRunJob': () => ({
		id: 'actions.downloadStepLogsForWorkflowRunJob',
		method: 'GET',
		path: '/repos/{owner}/{repo}/actions/jobs/{job_id}/steps/{step_number}/logs',
		request: 'none',
		response: 'file',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['job_id', 'path', 'job_id'],
			['step_number', 'path', 'step_number'],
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
				step_number: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description:
						"The number assigned to the step, as shown in the `number` field of the workflow job's `steps` array.",
				},
			},
			required: ['job_id', 'owner', 'repo', 'step_number'],
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.downloadWorkflowRunAttemptLogs': () => ({
		id: 'actions.downloadWorkflowRunAttemptLogs',
		method: 'GET',
		path: '/repos/{owner}/{repo}/actions/runs/{run_id}/attempts/{attempt_number}/logs',
		request: 'none',
		response: 'file',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['run_id', 'path', 'run_id'],
			['attempt_number', 'path', 'attempt_number'],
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
				attempt_number: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The attempt number of the workflow run.',
				},
			},
			required: ['attempt_number', 'owner', 'repo', 'run_id'],
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.downloadWorkflowRunLogs': () => ({
		id: 'actions.downloadWorkflowRunLogs',
		method: 'GET',
		path: '/repos/{owner}/{repo}/actions/runs/{run_id}/logs',
		request: 'none',
		response: 'file',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['run_id', 'path', 'run_id'],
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
			},
			required: ['owner', 'repo', 'run_id'],
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.enableSelectedRepositoryGithubActionsOrganization': () => ({
		id: 'actions.enableSelectedRepositoryGithubActionsOrganization',
		method: 'PUT',
		path: '/orgs/{org}/actions/permissions/repositories/{repository_id}',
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
	'actions.enableSelectedRepositorySelfHostedRunnersOrganization': () => ({
		id: 'actions.enableSelectedRepositorySelfHostedRunnersOrganization',
		method: 'PUT',
		path: '/orgs/{org}/actions/permissions/self-hosted-runners/repositories/{repository_id}',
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
	'actions.enableWorkflow': () => ({
		id: 'actions.enableWorkflow',
		method: 'PUT',
		path: '/repos/{owner}/{repo}/actions/workflows/{workflow_id}/enable',
		request: 'none',
		response: 'empty',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['workflow_id', 'path', 'workflow_id'],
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
			},
			required: ['owner', 'repo', 'workflow_id'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'actions.forceCancelWorkflowRun': () => ({
		id: 'actions.forceCancelWorkflowRun',
		method: 'POST',
		path: '/repos/{owner}/{repo}/actions/runs/{run_id}/force-cancel',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['run_id', 'path', 'run_id'],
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
			},
			required: ['owner', 'repo', 'run_id'],
		},
		output: { $ref: 'empty-object' },
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.generateRunnerJitconfigForOrg': () => ({
		id: 'actions.generateRunnerJitconfigForOrg',
		method: 'POST',
		path: '/orgs/{org}/actions/runners/generate-jitconfig',
		request: 'json',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['name', 'body', 'name'],
			['runner_group_id', 'body', 'runner_group_id'],
			['labels', 'body', 'labels'],
			['work_folder', 'body', 'work_folder'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				name: { type: 'string', description: 'The name of the new runner.' },
				runner_group_id: {
					type: 'integer',
					description: 'The ID of the runner group to register the runner to.',
				},
				labels: {
					type: 'array',
					description:
						'The names of the custom labels to add to the runner. **Minimum items**: 1. **Maximum items**: 100.',
					minItems: 1,
					maxItems: 100,
					items: { type: 'string' },
				},
				work_folder: {
					type: 'string',
					description:
						'The working directory to be used for job execution, relative to the runner install directory.',
				},
			},
			required: ['labels', 'name', 'org', 'runner_group_id'],
		},
		output: {
			type: 'object',
			required: ['runner', 'encoded_jit_config'],
			properties: {
				runner: { $ref: 'runner' },
				encoded_jit_config: {
					type: 'string',
					description: 'The base64 encoded runner configuration.',
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.generateRunnerJitconfigForRepo': () => ({
		id: 'actions.generateRunnerJitconfigForRepo',
		method: 'POST',
		path: '/repos/{owner}/{repo}/actions/runners/generate-jitconfig',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['name', 'body', 'name'],
			['runner_group_id', 'body', 'runner_group_id'],
			['labels', 'body', 'labels'],
			['work_folder', 'body', 'work_folder'],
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
				name: { type: 'string', description: 'The name of the new runner.' },
				runner_group_id: {
					type: 'integer',
					description: 'The ID of the runner group to register the runner to.',
				},
				labels: {
					type: 'array',
					description:
						'The names of the custom labels to add to the runner. **Minimum items**: 1. **Maximum items**: 100.',
					minItems: 1,
					maxItems: 100,
					items: { type: 'string' },
				},
				work_folder: {
					type: 'string',
					description:
						'The working directory to be used for job execution, relative to the runner install directory.',
				},
			},
			required: ['labels', 'name', 'owner', 'repo', 'runner_group_id'],
		},
		output: {
			type: 'object',
			required: ['runner', 'encoded_jit_config'],
			properties: {
				runner: { $ref: 'runner' },
				encoded_jit_config: {
					type: 'string',
					description: 'The base64 encoded runner configuration.',
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.getActionsCacheList': () => ({
		id: 'actions.getActionsCacheList',
		method: 'GET',
		path: '/repos/{owner}/{repo}/actions/caches',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['per_page', 'query', 'per_page'],
			['page', 'query', 'page'],
			['ref', 'query', 'ref'],
			['key', 'query', 'key'],
			['sort', 'query', 'sort'],
			['direction', 'query', 'direction'],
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
				ref: {
					type: 'string',
					description:
						'The full Git reference for narrowing down the cache. The `ref` for a branch should be formatted as `refs/heads/`. To reference a pull request use `refs/pull//merge`.',
				},
				key: {
					type: 'string',
					description: 'An explicit key or prefix for identifying the cache',
				},
				sort: {
					type: 'string',
					enum: ['created_at', 'last_accessed_at', 'size_in_bytes'],
					description:
						'The property to sort the results by. `created_at` means when the cache was created. `last_accessed_at` means when the cache was last accessed. `size_in_bytes` is the size of the cache in bytes.',
				},
				direction: {
					type: 'string',
					enum: ['asc', 'desc'],
					description: 'The direction to sort the results by.',
				},
			},
			required: ['owner', 'repo'],
		},
		output: { $ref: 'actions-cache-list' },
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.getActionsCacheRetentionLimitForEnterprise': () => ({
		id: 'actions.getActionsCacheRetentionLimitForEnterprise',
		method: 'GET',
		path: '/enterprises/{enterprise}/actions/cache/retention-limit',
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
		output: { $ref: 'actions-cache-retention-limit-for-enterprise' },
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.getActionsCacheRetentionLimitForOrganization': () => ({
		id: 'actions.getActionsCacheRetentionLimitForOrganization',
		method: 'GET',
		path: '/organizations/{org}/actions/cache/retention-limit',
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
		output: { $ref: 'actions-cache-retention-limit-for-organization' },
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.getActionsCacheRetentionLimitForRepository': () => ({
		id: 'actions.getActionsCacheRetentionLimitForRepository',
		method: 'GET',
		path: '/repos/{owner}/{repo}/actions/cache/retention-limit',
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
		output: { $ref: 'actions-cache-retention-limit-for-repository' },
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.getActionsCacheStorageLimitForEnterprise': () => ({
		id: 'actions.getActionsCacheStorageLimitForEnterprise',
		method: 'GET',
		path: '/enterprises/{enterprise}/actions/cache/storage-limit',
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
		output: { $ref: 'actions-cache-storage-limit-for-enterprise' },
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.getActionsCacheStorageLimitForOrganization': () => ({
		id: 'actions.getActionsCacheStorageLimitForOrganization',
		method: 'GET',
		path: '/organizations/{org}/actions/cache/storage-limit',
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
		output: { $ref: 'actions-cache-storage-limit-for-organization' },
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.getActionsCacheStorageLimitForRepository': () => ({
		id: 'actions.getActionsCacheStorageLimitForRepository',
		method: 'GET',
		path: '/repos/{owner}/{repo}/actions/cache/storage-limit',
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
		output: { $ref: 'actions-cache-storage-limit-for-repository' },
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.getActionsCacheUsage': () => ({
		id: 'actions.getActionsCacheUsage',
		method: 'GET',
		path: '/repos/{owner}/{repo}/actions/cache/usage',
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
		output: { $ref: 'actions-cache-usage-by-repository' },
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.getActionsCacheUsageByRepoForOrg': () => ({
		id: 'actions.getActionsCacheUsageByRepoForOrg',
		method: 'GET',
		path: '/orgs/{org}/actions/cache/usage-by-repository',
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
			required: ['total_count', 'repository_cache_usages'],
			properties: {
				total_count: { type: 'integer' },
				repository_cache_usages: {
					type: 'array',
					items: { $ref: 'actions-cache-usage-by-repository' },
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.getActionsCacheUsageForOrg': () => ({
		id: 'actions.getActionsCacheUsageForOrg',
		method: 'GET',
		path: '/orgs/{org}/actions/cache/usage',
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
		output: { $ref: 'actions-cache-usage-org-enterprise' },
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.getAllowedActionsOrganization': () => ({
		id: 'actions.getAllowedActionsOrganization',
		method: 'GET',
		path: '/orgs/{org}/actions/permissions/selected-actions',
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
		output: { $ref: 'selected-actions' },
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.getAllowedActionsRepository': () => ({
		id: 'actions.getAllowedActionsRepository',
		method: 'GET',
		path: '/repos/{owner}/{repo}/actions/permissions/selected-actions',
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
		output: { $ref: 'selected-actions' },
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.getArtifact': () => ({
		id: 'actions.getArtifact',
		method: 'GET',
		path: '/repos/{owner}/{repo}/actions/artifacts/{artifact_id}',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['artifact_id', 'path', 'artifact_id'],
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
				artifact_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the artifact.',
				},
			},
			required: ['artifact_id', 'owner', 'repo'],
		},
		output: { $ref: 'artifact' },
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.getArtifactAndLogRetentionSettingsOrganization': () => ({
		id: 'actions.getArtifactAndLogRetentionSettingsOrganization',
		method: 'GET',
		path: '/orgs/{org}/actions/permissions/artifact-and-log-retention',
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
		output: { $ref: 'actions-artifact-and-log-retention-response' },
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.getArtifactAndLogRetentionSettingsRepository': () => ({
		id: 'actions.getArtifactAndLogRetentionSettingsRepository',
		method: 'GET',
		path: '/repos/{owner}/{repo}/actions/permissions/artifact-and-log-retention',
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
		output: { $ref: 'actions-artifact-and-log-retention-response' },
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.getConcurrencyGroupForRepository': () => ({
		id: 'actions.getConcurrencyGroupForRepository',
		method: 'GET',
		path: '/repos/{owner}/{repo}/actions/concurrency_groups/{concurrency_group_name}',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['concurrency_group_name', 'path', 'concurrency_group_name'],
			['ahead_of_run', 'query', 'ahead_of_run'],
			['ahead_of_job', 'query', 'ahead_of_job'],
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
				concurrency_group_name: {
					type: 'string',
					description: 'The name of the concurrency group.',
				},
				ahead_of_run: {
					type: 'integer',
					minimum: 1,
					description:
						'Filter to items ahead of this workflow run ID in the queue, plus the run itself. Matches workflow-level concurrency and reusable-workflow leases held on behalf of the run. Mutually exclusive with `ahead_of_job`.',
				},
				ahead_of_job: {
					type: 'integer',
					minimum: 1,
					description:
						"Filter to items ahead of this job ID in the queue, plus the job itself. Matches job-level concurrency and reusable-workflow leases on the job's ancestor paths. Mutually exclusive with `ahead_of_run`.",
				},
			},
			required: ['concurrency_group_name', 'owner', 'repo'],
		},
		output: { $ref: 'concurrency-group' },
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.getCustomImageForOrg': () => ({
		id: 'actions.getCustomImageForOrg',
		method: 'GET',
		path: '/orgs/{org}/actions/hosted-runners/images/custom/{image_definition_id}',
		request: 'none',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['image_definition_id', 'path', 'image_definition_id'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				image_definition_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'Image definition ID of custom image',
				},
			},
			required: ['image_definition_id', 'org'],
		},
		output: { $ref: 'actions-hosted-runner-custom-image' },
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.getCustomImageVersionForOrg': () => ({
		id: 'actions.getCustomImageVersionForOrg',
		method: 'GET',
		path: '/orgs/{org}/actions/hosted-runners/images/custom/{image_definition_id}/versions/{version}',
		request: 'none',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['image_definition_id', 'path', 'image_definition_id'],
			['version', 'path', 'version'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				image_definition_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'Image definition ID of custom image',
				},
				version: {
					type: 'string',
					pattern: '^\\d+\\.\\d+\\.\\d+$',
					description: 'Version of a custom image',
				},
			},
			required: ['image_definition_id', 'org', 'version'],
		},
		output: { $ref: 'actions-hosted-runner-custom-image-version' },
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.getCustomOidcSubClaimForRepo': () => ({
		id: 'actions.getCustomOidcSubClaimForRepo',
		method: 'GET',
		path: '/repos/{owner}/{repo}/actions/oidc/customization/sub',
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
		output: { $ref: 'oidc-custom-sub-repo' },
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.getEnvironmentPublicKey': () => ({
		id: 'actions.getEnvironmentPublicKey',
		method: 'GET',
		path: '/repos/{owner}/{repo}/environments/{environment_name}/secrets/public-key',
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
						'The name of the environment. The name must be URL encoded. For example, any slashes in the name must be replaced with `%2F`.',
				},
			},
			required: ['environment_name', 'owner', 'repo'],
		},
		output: { $ref: 'actions-public-key' },
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.getEnvironmentSecret': () => ({
		id: 'actions.getEnvironmentSecret',
		method: 'GET',
		path: '/repos/{owner}/{repo}/environments/{environment_name}/secrets/{secret_name}',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['environment_name', 'path', 'environment_name'],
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
				environment_name: {
					type: 'string',
					description:
						'The name of the environment. The name must be URL encoded. For example, any slashes in the name must be replaced with `%2F`.',
				},
				secret_name: { type: 'string', description: 'The name of the secret.' },
			},
			required: ['environment_name', 'owner', 'repo', 'secret_name'],
		},
		output: { $ref: 'actions-secret' },
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.getEnvironmentVariable': () => ({
		id: 'actions.getEnvironmentVariable',
		method: 'GET',
		path: '/repos/{owner}/{repo}/environments/{environment_name}/variables/{name}',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['environment_name', 'path', 'environment_name'],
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
				environment_name: {
					type: 'string',
					description:
						'The name of the environment. The name must be URL encoded. For example, any slashes in the name must be replaced with `%2F`.',
				},
				name: { type: 'string', description: 'The name of the variable.' },
			},
			required: ['environment_name', 'name', 'owner', 'repo'],
		},
		output: { $ref: 'actions-variable' },
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.getForkPrContributorApprovalPermissionsOrganization': () => ({
		id: 'actions.getForkPrContributorApprovalPermissionsOrganization',
		method: 'GET',
		path: '/orgs/{org}/actions/permissions/fork-pr-contributor-approval',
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
		output: { $ref: 'actions-fork-pr-contributor-approval' },
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.getForkPrContributorApprovalPermissionsRepository': () => ({
		id: 'actions.getForkPrContributorApprovalPermissionsRepository',
		method: 'GET',
		path: '/repos/{owner}/{repo}/actions/permissions/fork-pr-contributor-approval',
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
		output: { $ref: 'actions-fork-pr-contributor-approval' },
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.getGithubActionsDefaultWorkflowPermissionsOrganization': () => ({
		id: 'actions.getGithubActionsDefaultWorkflowPermissionsOrganization',
		method: 'GET',
		path: '/orgs/{org}/actions/permissions/workflow',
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
		output: { $ref: 'actions-get-default-workflow-permissions' },
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.getGithubActionsDefaultWorkflowPermissionsRepository': () => ({
		id: 'actions.getGithubActionsDefaultWorkflowPermissionsRepository',
		method: 'GET',
		path: '/repos/{owner}/{repo}/actions/permissions/workflow',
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
		output: { $ref: 'actions-get-default-workflow-permissions' },
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.getGithubActionsPermissionsOrganization': () => ({
		id: 'actions.getGithubActionsPermissionsOrganization',
		method: 'GET',
		path: '/orgs/{org}/actions/permissions',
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
		output: { $ref: 'actions-organization-permissions' },
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.getGithubActionsPermissionsRepository': () => ({
		id: 'actions.getGithubActionsPermissionsRepository',
		method: 'GET',
		path: '/repos/{owner}/{repo}/actions/permissions',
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
		output: { $ref: 'actions-repository-permissions' },
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.getHostedRunnerForOrg': () => ({
		id: 'actions.getHostedRunnerForOrg',
		method: 'GET',
		path: '/orgs/{org}/actions/hosted-runners/{hosted_runner_id}',
		request: 'none',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['hosted_runner_id', 'path', 'hosted_runner_id'],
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
			},
			required: ['hosted_runner_id', 'org'],
		},
		output: { $ref: 'actions-hosted-runner' },
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.getHostedRunnersGithubOwnedImagesForOrg': () => ({
		id: 'actions.getHostedRunnersGithubOwnedImagesForOrg',
		method: 'GET',
		path: '/orgs/{org}/actions/hosted-runners/images/github-owned',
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
			required: ['total_count', 'images'],
			properties: {
				total_count: { type: 'integer' },
				images: {
					type: 'array',
					items: { $ref: 'actions-hosted-runner-curated-image' },
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.getHostedRunnersLimitsForOrg': () => ({
		id: 'actions.getHostedRunnersLimitsForOrg',
		method: 'GET',
		path: '/orgs/{org}/actions/hosted-runners/limits',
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
		output: { $ref: 'actions-hosted-runner-limits' },
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.getHostedRunnersMachineSpecsForOrg': () => ({
		id: 'actions.getHostedRunnersMachineSpecsForOrg',
		method: 'GET',
		path: '/orgs/{org}/actions/hosted-runners/machine-sizes',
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
			required: ['total_count', 'machine_specs'],
			properties: {
				total_count: { type: 'integer' },
				machine_specs: {
					type: 'array',
					items: { $ref: 'actions-hosted-runner-machine-spec' },
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.getHostedRunnersPartnerImagesForOrg': () => ({
		id: 'actions.getHostedRunnersPartnerImagesForOrg',
		method: 'GET',
		path: '/orgs/{org}/actions/hosted-runners/images/partner',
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
			required: ['total_count', 'images'],
			properties: {
				total_count: { type: 'integer' },
				images: {
					type: 'array',
					items: { $ref: 'actions-hosted-runner-curated-image' },
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.getHostedRunnersPlatformsForOrg': () => ({
		id: 'actions.getHostedRunnersPlatformsForOrg',
		method: 'GET',
		path: '/orgs/{org}/actions/hosted-runners/platforms',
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
			required: ['total_count', 'platforms'],
			properties: {
				total_count: { type: 'integer' },
				platforms: { type: 'array', items: { type: 'string' } },
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.getJobForWorkflowRun': () => ({
		id: 'actions.getJobForWorkflowRun',
		method: 'GET',
		path: '/repos/{owner}/{repo}/actions/jobs/{job_id}',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['job_id', 'path', 'job_id'],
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
			},
			required: ['job_id', 'owner', 'repo'],
		},
		output: { $ref: 'job' },
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.getOrgActionsPolicies': () => ({
		id: 'actions.getOrgActionsPolicies',
		method: 'GET',
		path: '/orgs/{org}/actions/policies',
		request: 'none',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['per_page', 'query', 'per_page'],
			['page', 'query', 'page'],
			['has_parents', 'query', 'has_parents'],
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
				has_parents: {
					type: 'boolean',
					description:
						'Include policies configured at higher levels that apply to this organization',
				},
			},
			required: ['org'],
		},
		output: {
			type: 'object',
			required: ['total_count', 'policies'],
			properties: {
				total_count: {
					type: 'integer',
					description: 'The total number of Actions policies.',
				},
				policies: {
					type: 'array',
					description: 'An array of Actions policies.',
					items: { $ref: 'actions-policy' },
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.getOrgActionsPolicy': () => ({
		id: 'actions.getOrgActionsPolicy',
		method: 'GET',
		path: '/orgs/{org}/actions/policies/{policy_id}',
		request: 'none',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['policy_id', 'path', 'policy_id'],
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
			},
			required: ['org', 'policy_id'],
		},
		output: { $ref: 'actions-policy' },
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.getOrgPublicKey': () => ({
		id: 'actions.getOrgPublicKey',
		method: 'GET',
		path: '/orgs/{org}/actions/secrets/public-key',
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
		output: { $ref: 'actions-public-key' },
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.getOrgSecret': () => ({
		id: 'actions.getOrgSecret',
		method: 'GET',
		path: '/orgs/{org}/actions/secrets/{secret_name}',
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
		output: { $ref: 'organization-actions-secret' },
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.getOrgVariable': () => ({
		id: 'actions.getOrgVariable',
		method: 'GET',
		path: '/orgs/{org}/actions/variables/{name}',
		request: 'none',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['name', 'path', 'name'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				name: { type: 'string', description: 'The name of the variable.' },
			},
			required: ['name', 'org'],
		},
		output: { $ref: 'organization-actions-variable' },
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.getPendingDeploymentsForRun': () => ({
		id: 'actions.getPendingDeploymentsForRun',
		method: 'GET',
		path: '/repos/{owner}/{repo}/actions/runs/{run_id}/pending_deployments',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['run_id', 'path', 'run_id'],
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
			},
			required: ['owner', 'repo', 'run_id'],
		},
		output: { type: 'array', items: { $ref: 'pending-deployment' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.getPrivateRepoForkPrWorkflowsSettingsOrganization': () => ({
		id: 'actions.getPrivateRepoForkPrWorkflowsSettingsOrganization',
		method: 'GET',
		path: '/orgs/{org}/actions/permissions/fork-pr-workflows-private-repos',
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
		output: { $ref: 'actions-fork-pr-workflows-private-repos' },
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.getPrivateRepoForkPrWorkflowsSettingsRepository': () => ({
		id: 'actions.getPrivateRepoForkPrWorkflowsSettingsRepository',
		method: 'GET',
		path: '/repos/{owner}/{repo}/actions/permissions/fork-pr-workflows-private-repos',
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
		output: { $ref: 'actions-fork-pr-workflows-private-repos' },
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.getRepoActionsPolicies': () => ({
		id: 'actions.getRepoActionsPolicies',
		method: 'GET',
		path: '/repos/{owner}/{repo}/actions/policies',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['per_page', 'query', 'per_page'],
			['page', 'query', 'page'],
			['has_parents', 'query', 'has_parents'],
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
				has_parents: {
					type: 'boolean',
					description:
						'Include policies configured at higher levels that apply to this repository',
				},
			},
			required: ['owner', 'repo'],
		},
		output: {
			type: 'object',
			required: ['total_count', 'policies'],
			properties: {
				total_count: {
					type: 'integer',
					description: 'The total number of Actions policies.',
				},
				policies: {
					type: 'array',
					description: 'An array of Actions policies.',
					items: { $ref: 'actions-policy' },
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.getRepoActionsPolicy': () => ({
		id: 'actions.getRepoActionsPolicy',
		method: 'GET',
		path: '/repos/{owner}/{repo}/actions/policies/{policy_id}',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['policy_id', 'path', 'policy_id'],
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
			},
			required: ['owner', 'policy_id', 'repo'],
		},
		output: { $ref: 'actions-policy' },
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.getRepoPublicKey': () => ({
		id: 'actions.getRepoPublicKey',
		method: 'GET',
		path: '/repos/{owner}/{repo}/actions/secrets/public-key',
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
		output: { $ref: 'actions-public-key' },
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.getRepoSecret': () => ({
		id: 'actions.getRepoSecret',
		method: 'GET',
		path: '/repos/{owner}/{repo}/actions/secrets/{secret_name}',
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
		output: { $ref: 'actions-secret' },
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.getRepoVariable': () => ({
		id: 'actions.getRepoVariable',
		method: 'GET',
		path: '/repos/{owner}/{repo}/actions/variables/{name}',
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
				name: { type: 'string', description: 'The name of the variable.' },
			},
			required: ['name', 'owner', 'repo'],
		},
		output: { $ref: 'actions-variable' },
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.getReviewsForRun': () => ({
		id: 'actions.getReviewsForRun',
		method: 'GET',
		path: '/repos/{owner}/{repo}/actions/runs/{run_id}/approvals',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['run_id', 'path', 'run_id'],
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
			},
			required: ['owner', 'repo', 'run_id'],
		},
		output: { type: 'array', items: { $ref: 'environment-approvals' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.getRunnerVersionDeprecationForOrg': () => ({
		id: 'actions.getRunnerVersionDeprecationForOrg',
		method: 'GET',
		path: '/orgs/{org}/actions/runners/deprecations/{version}',
		request: 'none',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['version', 'path', 'version'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				version: {
					type: 'string',
					description: 'The runner version to look up.',
				},
			},
			required: ['org', 'version'],
		},
		output: {
			type: 'object',
			required: ['runner_version'],
			properties: {
				runner_version: {
					type: 'string',
					description: 'The runner version string.',
				},
				registration_deprecates_at: {
					type: 'string',
					format: 'date-time',
					nullable: true,
					description:
						'The date after which this runner version can no longer register. Only set for runner versions below the minimum version required to register (currently 2.329.0); `null` for versions with no registration end date.',
				},
				runtime_deprecates_at: {
					type: 'string',
					format: 'date-time',
					nullable: true,
					description:
						'The date after which jobs will no longer be dispatched to runners on this version. `null` when no newer runner release exists yet.',
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.getRunnerVersionDeprecationForRepo': () => ({
		id: 'actions.getRunnerVersionDeprecationForRepo',
		method: 'GET',
		path: '/repos/{owner}/{repo}/actions/runners/deprecations/{version}',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['version', 'path', 'version'],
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
					type: 'string',
					description: 'The runner version to look up.',
				},
			},
			required: ['owner', 'repo', 'version'],
		},
		output: {
			type: 'object',
			required: ['runner_version'],
			properties: {
				runner_version: {
					type: 'string',
					description: 'The runner version string.',
				},
				registration_deprecates_at: {
					type: 'string',
					format: 'date-time',
					nullable: true,
					description:
						'The date after which this runner version can no longer register. Only set for runner versions below the minimum version required to register (currently 2.329.0); `null` for versions with no registration end date.',
				},
				runtime_deprecates_at: {
					type: 'string',
					format: 'date-time',
					nullable: true,
					description:
						'The date after which jobs will no longer be dispatched to runners on this version. `null` when no newer runner release exists yet.',
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.getSelfHostedRunnerForOrg': () => ({
		id: 'actions.getSelfHostedRunnerForOrg',
		method: 'GET',
		path: '/orgs/{org}/actions/runners/{runner_id}',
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
		output: { $ref: 'runner' },
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.getSelfHostedRunnerForRepo': () => ({
		id: 'actions.getSelfHostedRunnerForRepo',
		method: 'GET',
		path: '/repos/{owner}/{repo}/actions/runners/{runner_id}',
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
		output: { $ref: 'runner' },
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.getSelfHostedRunnerGroupForOrg': () => ({
		id: 'actions.getSelfHostedRunnerGroupForOrg',
		method: 'GET',
		path: '/orgs/{org}/actions/runner-groups/{runner_group_id}',
		request: 'none',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['runner_group_id', 'path', 'runner_group_id'],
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
			},
			required: ['org', 'runner_group_id'],
		},
		output: { $ref: 'runner-groups-org' },
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.getSelfHostedRunnersPermissionsOrganization': () => ({
		id: 'actions.getSelfHostedRunnersPermissionsOrganization',
		method: 'GET',
		path: '/orgs/{org}/actions/permissions/self-hosted-runners',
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
		output: { $ref: 'self-hosted-runners-settings' },
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.getWorkflowAccessToRepository': () => ({
		id: 'actions.getWorkflowAccessToRepository',
		method: 'GET',
		path: '/repos/{owner}/{repo}/actions/permissions/access',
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
		output: { $ref: 'actions-workflow-access-to-repository' },
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.getWorkflowRun': () => ({
		id: 'actions.getWorkflowRun',
		method: 'GET',
		path: '/repos/{owner}/{repo}/actions/runs/{run_id}',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['run_id', 'path', 'run_id'],
			['exclude_pull_requests', 'query', 'exclude_pull_requests'],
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
				exclude_pull_requests: {
					type: 'boolean',
					description:
						'If `true` pull requests are omitted from the response (empty array).',
				},
			},
			required: ['owner', 'repo', 'run_id'],
		},
		output: { $ref: 'workflow-run' },
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.getWorkflowRunAttempt': () => ({
		id: 'actions.getWorkflowRunAttempt',
		method: 'GET',
		path: '/repos/{owner}/{repo}/actions/runs/{run_id}/attempts/{attempt_number}',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['run_id', 'path', 'run_id'],
			['attempt_number', 'path', 'attempt_number'],
			['exclude_pull_requests', 'query', 'exclude_pull_requests'],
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
				attempt_number: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The attempt number of the workflow run.',
				},
				exclude_pull_requests: {
					type: 'boolean',
					description:
						'If `true` pull requests are omitted from the response (empty array).',
				},
			},
			required: ['attempt_number', 'owner', 'repo', 'run_id'],
		},
		output: { $ref: 'workflow-run' },
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.getWorkflowRunUsage': () => ({
		id: 'actions.getWorkflowRunUsage',
		method: 'GET',
		path: '/repos/{owner}/{repo}/actions/runs/{run_id}/timing',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['run_id', 'path', 'run_id'],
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
			},
			required: ['owner', 'repo', 'run_id'],
		},
		output: { $ref: 'workflow-run-usage' },
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.getWorkflowUsage': () => ({
		id: 'actions.getWorkflowUsage',
		method: 'GET',
		path: '/repos/{owner}/{repo}/actions/workflows/{workflow_id}/timing',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['workflow_id', 'path', 'workflow_id'],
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
			},
			required: ['owner', 'repo', 'workflow_id'],
		},
		output: { $ref: 'workflow-usage' },
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.listArtifactsForRepo': () => ({
		id: 'actions.listArtifactsForRepo',
		method: 'GET',
		path: '/repos/{owner}/{repo}/actions/artifacts',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['per_page', 'query', 'per_page'],
			['page', 'query', 'page'],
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
				name: {
					type: 'string',
					description:
						'The name field of an artifact. When specified, only artifacts with this name will be returned.',
				},
			},
			required: ['owner', 'repo'],
		},
		output: {
			type: 'object',
			required: ['total_count', 'artifacts'],
			properties: {
				total_count: { type: 'integer' },
				artifacts: { type: 'array', items: { $ref: 'artifact' } },
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.listConcurrencyGroupsForRepository': () => ({
		id: 'actions.listConcurrencyGroupsForRepository',
		method: 'GET',
		path: '/repos/{owner}/{repo}/actions/concurrency_groups',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['per_page', 'query', 'per_page'],
			['after', 'query', 'after'],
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
				after: {
					type: 'string',
					description:
						'A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for results after this cursor. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
				},
			},
			required: ['owner', 'repo'],
		},
		output: { $ref: 'concurrency-group-list' },
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.listConcurrencyGroupsForWorkflowRun': () => ({
		id: 'actions.listConcurrencyGroupsForWorkflowRun',
		method: 'GET',
		path: '/repos/{owner}/{repo}/actions/runs/{run_id}/concurrency_groups',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['run_id', 'path', 'run_id'],
			['per_page', 'query', 'per_page'],
			['before', 'query', 'before'],
			['after', 'query', 'after'],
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
			},
			required: ['owner', 'repo', 'run_id'],
		},
		output: { $ref: 'concurrency-group-run-list' },
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.listCustomImageVersionsForOrg': () => ({
		id: 'actions.listCustomImageVersionsForOrg',
		method: 'GET',
		path: '/orgs/{org}/actions/hosted-runners/images/custom/{image_definition_id}/versions',
		request: 'none',
		response: 'json',
		fields: [
			['image_definition_id', 'path', 'image_definition_id'],
			['org', 'path', 'org'],
		],
		input: {
			type: 'object',
			properties: {
				image_definition_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'Image definition ID of custom image',
				},
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
			},
			required: ['image_definition_id', 'org'],
		},
		output: {
			type: 'object',
			required: ['total_count', 'image_versions'],
			properties: {
				total_count: { type: 'integer' },
				image_versions: {
					type: 'array',
					items: { $ref: 'actions-hosted-runner-custom-image-version' },
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.listCustomImagesForOrg': () => ({
		id: 'actions.listCustomImagesForOrg',
		method: 'GET',
		path: '/orgs/{org}/actions/hosted-runners/images/custom',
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
			required: ['total_count', 'images'],
			properties: {
				total_count: { type: 'integer' },
				images: {
					type: 'array',
					items: { $ref: 'actions-hosted-runner-custom-image' },
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.listEnvironmentSecrets': () => ({
		id: 'actions.listEnvironmentSecrets',
		method: 'GET',
		path: '/repos/{owner}/{repo}/environments/{environment_name}/secrets',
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
						'The name of the environment. The name must be URL encoded. For example, any slashes in the name must be replaced with `%2F`.',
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
			required: ['total_count', 'secrets'],
			properties: {
				total_count: { type: 'integer' },
				secrets: { type: 'array', items: { $ref: 'actions-secret' } },
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.listEnvironmentVariables': () => ({
		id: 'actions.listEnvironmentVariables',
		method: 'GET',
		path: '/repos/{owner}/{repo}/environments/{environment_name}/variables',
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
						'The name of the environment. The name must be URL encoded. For example, any slashes in the name must be replaced with `%2F`.',
				},
				per_page: {
					type: 'integer',
					description:
						'The number of results per page (max 30). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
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
			required: ['total_count', 'variables'],
			properties: {
				total_count: { type: 'integer' },
				variables: { type: 'array', items: { $ref: 'actions-variable' } },
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.listGithubHostedRunnersInGroupForOrg': () => ({
		id: 'actions.listGithubHostedRunnersInGroupForOrg',
		method: 'GET',
		path: '/orgs/{org}/actions/runner-groups/{runner_group_id}/hosted-runners',
		request: 'none',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['runner_group_id', 'path', 'runner_group_id'],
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
				runner_group_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'Unique identifier of the self-hosted runner group.',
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
			required: ['org', 'runner_group_id'],
		},
		output: {
			type: 'object',
			required: ['total_count', 'runners'],
			properties: {
				total_count: { type: 'number' },
				runners: { type: 'array', items: { $ref: 'actions-hosted-runner' } },
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.listHostedRunnersForOrg': () => ({
		id: 'actions.listHostedRunnersForOrg',
		method: 'GET',
		path: '/orgs/{org}/actions/hosted-runners',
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
			required: ['total_count', 'runners'],
			properties: {
				total_count: { type: 'integer' },
				runners: { type: 'array', items: { $ref: 'actions-hosted-runner' } },
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.listJobsForWorkflowRun': () => ({
		id: 'actions.listJobsForWorkflowRun',
		method: 'GET',
		path: '/repos/{owner}/{repo}/actions/runs/{run_id}/jobs',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['run_id', 'path', 'run_id'],
			['filter', 'query', 'filter'],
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
				run_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the workflow run.',
				},
				filter: {
					type: 'string',
					enum: ['latest', 'all'],
					description:
						'Filters jobs by their `completed_at` timestamp. `latest` returns jobs from the most recent execution of the workflow run. `all` returns all jobs for a workflow run, including from old executions of the workflow run.',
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
			required: ['owner', 'repo', 'run_id'],
		},
		output: {
			type: 'object',
			required: ['total_count', 'jobs'],
			properties: {
				total_count: { type: 'integer' },
				jobs: { type: 'array', items: { $ref: 'job' } },
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.listJobsForWorkflowRunAttempt': () => ({
		id: 'actions.listJobsForWorkflowRunAttempt',
		method: 'GET',
		path: '/repos/{owner}/{repo}/actions/runs/{run_id}/attempts/{attempt_number}/jobs',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['run_id', 'path', 'run_id'],
			['attempt_number', 'path', 'attempt_number'],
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
				run_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the workflow run.',
				},
				attempt_number: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The attempt number of the workflow run.',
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
			required: ['attempt_number', 'owner', 'repo', 'run_id'],
		},
		output: {
			type: 'object',
			required: ['total_count', 'jobs'],
			properties: {
				total_count: { type: 'integer' },
				jobs: { type: 'array', items: { $ref: 'job' } },
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.listLabelsForSelfHostedRunnerForOrg': () => ({
		id: 'actions.listLabelsForSelfHostedRunnerForOrg',
		method: 'GET',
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
	'actions.listLabelsForSelfHostedRunnerForRepo': () => ({
		id: 'actions.listLabelsForSelfHostedRunnerForRepo',
		method: 'GET',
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
	'actions.listOrgSecrets': () => ({
		id: 'actions.listOrgSecrets',
		method: 'GET',
		path: '/orgs/{org}/actions/secrets',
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
					items: { $ref: 'organization-actions-secret' },
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.listOrgVariables': () => ({
		id: 'actions.listOrgVariables',
		method: 'GET',
		path: '/orgs/{org}/actions/variables',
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
						'The number of results per page (max 30). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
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
			required: ['total_count', 'variables'],
			properties: {
				total_count: { type: 'integer' },
				variables: {
					type: 'array',
					items: { $ref: 'organization-actions-variable' },
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.listRepoAccessToSelfHostedRunnerGroupInOrg': () => ({
		id: 'actions.listRepoAccessToSelfHostedRunnerGroupInOrg',
		method: 'GET',
		path: '/orgs/{org}/actions/runner-groups/{runner_group_id}/repositories',
		request: 'none',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['runner_group_id', 'path', 'runner_group_id'],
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
				runner_group_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'Unique identifier of the self-hosted runner group.',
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
			required: ['org', 'runner_group_id'],
		},
		output: {
			type: 'object',
			required: ['total_count', 'repositories'],
			properties: {
				total_count: { type: 'number' },
				repositories: { type: 'array', items: { $ref: 'minimal-repository' } },
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.listRepoOrganizationSecrets': () => ({
		id: 'actions.listRepoOrganizationSecrets',
		method: 'GET',
		path: '/repos/{owner}/{repo}/actions/organization-secrets',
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
				secrets: { type: 'array', items: { $ref: 'actions-secret' } },
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.listRepoOrganizationVariables': () => ({
		id: 'actions.listRepoOrganizationVariables',
		method: 'GET',
		path: '/repos/{owner}/{repo}/actions/organization-variables',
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
						'The number of results per page (max 30). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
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
			required: ['total_count', 'variables'],
			properties: {
				total_count: { type: 'integer' },
				variables: { type: 'array', items: { $ref: 'actions-variable' } },
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.listRepoSecrets': () => ({
		id: 'actions.listRepoSecrets',
		method: 'GET',
		path: '/repos/{owner}/{repo}/actions/secrets',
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
				secrets: { type: 'array', items: { $ref: 'actions-secret' } },
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.listRepoVariables': () => ({
		id: 'actions.listRepoVariables',
		method: 'GET',
		path: '/repos/{owner}/{repo}/actions/variables',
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
						'The number of results per page (max 30). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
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
			required: ['total_count', 'variables'],
			properties: {
				total_count: { type: 'integer' },
				variables: { type: 'array', items: { $ref: 'actions-variable' } },
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.listRunnerApplicationsForOrg': () => ({
		id: 'actions.listRunnerApplicationsForOrg',
		method: 'GET',
		path: '/orgs/{org}/actions/runners/downloads',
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
		output: { type: 'array', items: { $ref: 'runner-application' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.listRunnerApplicationsForRepo': () => ({
		id: 'actions.listRunnerApplicationsForRepo',
		method: 'GET',
		path: '/repos/{owner}/{repo}/actions/runners/downloads',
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
		output: { type: 'array', items: { $ref: 'runner-application' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.listSelectedReposForOrgSecret': () => ({
		id: 'actions.listSelectedReposForOrgSecret',
		method: 'GET',
		path: '/orgs/{org}/actions/secrets/{secret_name}/repositories',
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
	'actions.listSelectedReposForOrgVariable': () => ({
		id: 'actions.listSelectedReposForOrgVariable',
		method: 'GET',
		path: '/orgs/{org}/actions/variables/{name}/repositories',
		request: 'none',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['name', 'path', 'name'],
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
				name: { type: 'string', description: 'The name of the variable.' },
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
			required: ['name', 'org'],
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
	'actions.listSelectedRepositoriesEnabledGithubActionsOrganization': () => ({
		id: 'actions.listSelectedRepositoriesEnabledGithubActionsOrganization',
		method: 'GET',
		path: '/orgs/{org}/actions/permissions/repositories',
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
				total_count: { type: 'number' },
				repositories: { type: 'array', items: { $ref: 'repository' } },
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.listSelectedRepositoriesSelfHostedRunnersOrganization': () => ({
		id: 'actions.listSelectedRepositoriesSelfHostedRunnersOrganization',
		method: 'GET',
		path: '/orgs/{org}/actions/permissions/self-hosted-runners/repositories',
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
			properties: {
				total_count: { type: 'integer' },
				repositories: { type: 'array', items: { $ref: 'repository' } },
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.listSelfHostedRunnerGroupsForOrg': () => ({
		id: 'actions.listSelfHostedRunnerGroupsForOrg',
		method: 'GET',
		path: '/orgs/{org}/actions/runner-groups',
		request: 'none',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['per_page', 'query', 'per_page'],
			['page', 'query', 'page'],
			['visible_to_repository', 'query', 'visible_to_repository'],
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
				visible_to_repository: {
					type: 'string',
					description:
						'Only return runner groups that are allowed to be used by this repository.',
				},
			},
			required: ['org'],
		},
		output: {
			type: 'object',
			required: ['total_count', 'runner_groups'],
			properties: {
				total_count: { type: 'number' },
				runner_groups: { type: 'array', items: { $ref: 'runner-groups-org' } },
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.listSelfHostedRunnersForOrg': () => ({
		id: 'actions.listSelfHostedRunnersForOrg',
		method: 'GET',
		path: '/orgs/{org}/actions/runners',
		request: 'none',
		response: 'json',
		fields: [
			['name', 'query', 'name'],
			['org', 'path', 'org'],
			['per_page', 'query', 'per_page'],
			['page', 'query', 'page'],
		],
		input: {
			type: 'object',
			properties: {
				name: {
					type: 'string',
					description: 'The name of a self-hosted runner.',
				},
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
			required: ['total_count', 'runners'],
			properties: {
				total_count: { type: 'integer' },
				runners: { type: 'array', items: { $ref: 'runner' } },
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.listSelfHostedRunnersForRepo': () => ({
		id: 'actions.listSelfHostedRunnersForRepo',
		method: 'GET',
		path: '/repos/{owner}/{repo}/actions/runners',
		request: 'none',
		response: 'json',
		fields: [
			['name', 'query', 'name'],
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['per_page', 'query', 'per_page'],
			['page', 'query', 'page'],
		],
		input: {
			type: 'object',
			properties: {
				name: {
					type: 'string',
					description: 'The name of a self-hosted runner.',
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
			required: ['total_count', 'runners'],
			properties: {
				total_count: { type: 'integer' },
				runners: { type: 'array', items: { $ref: 'runner' } },
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.listSelfHostedRunnersInGroupForOrg': () => ({
		id: 'actions.listSelfHostedRunnersInGroupForOrg',
		method: 'GET',
		path: '/orgs/{org}/actions/runner-groups/{runner_group_id}/runners',
		request: 'none',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['runner_group_id', 'path', 'runner_group_id'],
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
				runner_group_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'Unique identifier of the self-hosted runner group.',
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
			required: ['org', 'runner_group_id'],
		},
		output: {
			type: 'object',
			required: ['total_count', 'runners'],
			properties: {
				total_count: { type: 'number' },
				runners: { type: 'array', items: { $ref: 'runner' } },
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'actions.listWorkflowRunArtifacts': () => ({
		id: 'actions.listWorkflowRunArtifacts',
		method: 'GET',
		path: '/repos/{owner}/{repo}/actions/runs/{run_id}/artifacts',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['run_id', 'path', 'run_id'],
			['per_page', 'query', 'per_page'],
			['page', 'query', 'page'],
			['name', 'query', 'name'],
			['direction', 'query', 'direction'],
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
				name: {
					type: 'string',
					description:
						'The name field of an artifact. When specified, only artifacts with this name will be returned.',
				},
				direction: {
					type: 'string',
					enum: ['asc', 'desc'],
					description: 'The direction to sort the results by.',
				},
			},
			required: ['owner', 'repo', 'run_id'],
		},
		output: {
			type: 'object',
			required: ['total_count', 'artifacts'],
			properties: {
				total_count: { type: 'integer' },
				artifacts: { type: 'array', items: { $ref: 'artifact' } },
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
};
