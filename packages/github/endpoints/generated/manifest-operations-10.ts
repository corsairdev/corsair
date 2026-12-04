// Generated from github/rest-api-description@cc4c0f2eadf3 (2022-11-28). Run the GitHub generator to update.
// Entries are GithubOperation values; manifest.ts reads them.
export const operationData10: Record<string, () => unknown> = {
	'orgs.setImmutableReleasesSettings': () => ({
		id: 'orgs.setImmutableReleasesSettings',
		method: 'PUT',
		path: '/orgs/{org}/settings/immutable-releases',
		request: 'json',
		response: 'empty',
		fields: [
			['org', 'path', 'org'],
			['enforced_repositories', 'body', 'enforced_repositories'],
			['selected_repository_ids', 'body', 'selected_repository_ids'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				enforced_repositories: {
					type: 'string',
					description:
						'The policy that controls how immutable releases are enforced in the organization.',
					enum: ['all', 'none', 'selected'],
				},
				selected_repository_ids: {
					type: 'array',
					description:
						'An array of repository ids for which immutable releases enforcement should be applied. You can only provide a list of repository ids when the `enforced_repositories` is set to `selected`. You can add and remove individual repositories using the [Enable a selected repository for immutable releases in an organization](https://docs.github.com/rest/orgs/orgs#enable-a-selected-repository-for-immutable-releases-in-an-organization) and [Disable a selected repository for immutable releases in an...',
					items: { type: 'integer' },
				},
			},
			required: ['enforced_repositories', 'org'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'orgs.setImmutableReleasesSettingsRepositories': () => ({
		id: 'orgs.setImmutableReleasesSettingsRepositories',
		method: 'PUT',
		path: '/orgs/{org}/settings/immutable-releases/repositories',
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
						'An array of repository ids for which immutable releases enforcement should be applied. You can only provide a list of repository ids when the `enforced_repositories` is set to `selected`. You can add and remove individual repositories using the [Enable a selected repository for immutable releases in an organization](https://docs.github.com/rest/orgs/orgs#enable-a-selected-repository-for-immutable-releases-in-an-organization) and [Disable a selected repository for immutable releases in an...',
					items: { type: 'integer' },
				},
			},
			required: ['org', 'selected_repository_ids'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'orgs.setMembershipForUser': () => ({
		id: 'orgs.setMembershipForUser',
		method: 'PUT',
		path: '/orgs/{org}/memberships/{username}',
		request: 'json',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['username', 'path', 'username'],
			['role', 'body', 'role'],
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
				role: {
					type: 'string',
					description:
						'The role to give the user in the organization. Can be one of: * `admin` - The user will become an owner of the organization. * `member` - The user will become a non-owner member of the organization.',
					enum: ['admin', 'member'],
				},
			},
			required: ['org', 'username'],
		},
		output: { $ref: 'org-membership' },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgs.setPublicMembershipForAuthenticatedUser': () => ({
		id: 'orgs.setPublicMembershipForAuthenticatedUser',
		method: 'PUT',
		path: '/orgs/{org}/public_members/{username}',
		request: 'none',
		response: 'empty',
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
		empty: true,
		bodyAlternatives: [],
	}),
	'orgs.unblockUser': () => ({
		id: 'orgs.unblockUser',
		method: 'DELETE',
		path: '/orgs/{org}/blocks/{username}',
		request: 'none',
		response: 'empty',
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
		empty: true,
		bodyAlternatives: [],
	}),
	'orgs.update': () => ({
		id: 'orgs.update',
		method: 'PATCH',
		path: '/orgs/{org}',
		request: 'json',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['billing_email', 'body', 'billing_email'],
			['company', 'body', 'company'],
			['email', 'body', 'email'],
			['twitter_username', 'body', 'twitter_username'],
			['location', 'body', 'location'],
			['name', 'body', 'name'],
			['description', 'body', 'description'],
			['has_organization_projects', 'body', 'has_organization_projects'],
			['has_repository_projects', 'body', 'has_repository_projects'],
			[
				'default_repository_permission',
				'body',
				'default_repository_permission',
			],
			[
				'members_can_create_repositories',
				'body',
				'members_can_create_repositories',
			],
			[
				'members_can_create_internal_repositories',
				'body',
				'members_can_create_internal_repositories',
			],
			[
				'members_can_create_private_repositories',
				'body',
				'members_can_create_private_repositories',
			],
			[
				'members_can_create_public_repositories',
				'body',
				'members_can_create_public_repositories',
			],
			[
				'members_allowed_repository_creation_type',
				'body',
				'members_allowed_repository_creation_type',
			],
			['members_can_create_pages', 'body', 'members_can_create_pages'],
			[
				'members_can_create_public_pages',
				'body',
				'members_can_create_public_pages',
			],
			[
				'members_can_create_private_pages',
				'body',
				'members_can_create_private_pages',
			],
			[
				'members_can_fork_private_repositories',
				'body',
				'members_can_fork_private_repositories',
			],
			['web_commit_signoff_required', 'body', 'web_commit_signoff_required'],
			['blog', 'body', 'blog'],
			[
				'advanced_security_enabled_for_new_repositories',
				'body',
				'advanced_security_enabled_for_new_repositories',
			],
			[
				'dependabot_alerts_enabled_for_new_repositories',
				'body',
				'dependabot_alerts_enabled_for_new_repositories',
			],
			[
				'dependabot_security_updates_enabled_for_new_repositories',
				'body',
				'dependabot_security_updates_enabled_for_new_repositories',
			],
			[
				'dependency_graph_enabled_for_new_repositories',
				'body',
				'dependency_graph_enabled_for_new_repositories',
			],
			[
				'secret_scanning_enabled_for_new_repositories',
				'body',
				'secret_scanning_enabled_for_new_repositories',
			],
			[
				'secret_scanning_push_protection_enabled_for_new_repositories',
				'body',
				'secret_scanning_push_protection_enabled_for_new_repositories',
			],
			[
				'secret_scanning_push_protection_custom_link_enabled',
				'body',
				'secret_scanning_push_protection_custom_link_enabled',
			],
			[
				'secret_scanning_push_protection_custom_link',
				'body',
				'secret_scanning_push_protection_custom_link',
			],
			[
				'deploy_keys_enabled_for_repositories',
				'body',
				'deploy_keys_enabled_for_repositories',
			],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				billing_email: {
					type: 'string',
					description: 'Billing email address. This address is not publicized.',
				},
				company: { type: 'string', description: 'The company name.' },
				email: {
					type: 'string',
					description: 'The publicly visible email address.',
				},
				twitter_username: {
					type: 'string',
					description: 'The Twitter username of the company.',
				},
				location: { type: 'string', description: 'The location.' },
				name: {
					type: 'string',
					description: 'The shorthand name of the company.',
				},
				description: {
					type: 'string',
					description:
						'The description of the company. The maximum size is 160 characters.',
				},
				has_organization_projects: {
					type: 'boolean',
					description: 'Whether an organization can use organization projects.',
				},
				has_repository_projects: {
					type: 'boolean',
					description:
						'Whether repositories that belong to the organization can use repository projects.',
				},
				default_repository_permission: {
					type: 'string',
					description:
						'Default permission level members have for organization repositories.',
					enum: ['read', 'write', 'admin', 'none'],
				},
				members_can_create_repositories: {
					type: 'boolean',
					description:
						'Whether of non-admin organization members can create repositories. **Note:** A parameter can override this parameter. See `members_allowed_repository_creation_type` in this table for details.',
				},
				members_can_create_internal_repositories: {
					type: 'boolean',
					description:
						'Whether organization members can create internal repositories, which are visible to all enterprise members. You can only allow members to create internal repositories if your organization is associated with an enterprise account using GitHub Enterprise Cloud or GitHub Enterprise Server 2.20+. For more information, see "[Restricting repository creation in your organization](https://docs.github.com/github/setting-up-and-managing-organizations-and-teams/restricting-repository-creation-in-your-organization)" in the GitHub Help documentation.',
				},
				members_can_create_private_repositories: {
					type: 'boolean',
					description:
						'Whether organization members can create private repositories, which are visible to organization members with permission. For more information, see "[Restricting repository creation in your organization](https://docs.github.com/github/setting-up-and-managing-organizations-and-teams/restricting-repository-creation-in-your-organization)" in the GitHub Help documentation.',
				},
				members_can_create_public_repositories: {
					type: 'boolean',
					description:
						'Whether organization members can create public repositories, which are visible to anyone. For more information, see "[Restricting repository creation in your organization](https://docs.github.com/github/setting-up-and-managing-organizations-and-teams/restricting-repository-creation-in-your-organization)" in the GitHub Help documentation.',
				},
				members_allowed_repository_creation_type: {
					type: 'string',
					description:
						'Specifies which types of repositories non-admin organization members can create. `private` is only available to repositories that are part of an organization on GitHub Enterprise Cloud. **Note:** This parameter is closing down and will be removed in the future. Its return value ignores internal repositories. Using this parameter overrides values set in `members_can_create_repositories`. See the parameter deprecation notice in the operation description for details.',
					enum: ['all', 'private', 'none'],
				},
				members_can_create_pages: {
					type: 'boolean',
					description:
						'Whether organization members can create GitHub Pages sites. Existing published sites will not be impacted.',
				},
				members_can_create_public_pages: {
					type: 'boolean',
					description:
						'Whether organization members can create public GitHub Pages sites. Existing published sites will not be impacted.',
				},
				members_can_create_private_pages: {
					type: 'boolean',
					description:
						'Whether organization members can create private GitHub Pages sites. Existing published sites will not be impacted.',
				},
				members_can_fork_private_repositories: {
					type: 'boolean',
					description:
						'Whether organization members can fork private organization repositories.',
				},
				web_commit_signoff_required: {
					type: 'boolean',
					description:
						"Whether contributors to organization repositories are required to sign off on commits they make through GitHub's web interface.",
				},
				blog: { type: 'string' },
				advanced_security_enabled_for_new_repositories: {
					type: 'boolean',
					description:
						'**Endpoint closing down notice.** Please use [code security configurations](https://docs.github.com/rest/code-security/configurations) instead. Whether GitHub Advanced Security is automatically enabled for new repositories and repositories transferred to this organization. To use this parameter, you must have admin permissions for the repository or be an owner or security manager for the organization that owns the repository. For more information, see "[Managing security managers in your...',
				},
				dependabot_alerts_enabled_for_new_repositories: {
					type: 'boolean',
					description:
						'**Endpoint closing down notice.** Please use [code security configurations](https://docs.github.com/rest/code-security/configurations) instead. Whether Dependabot alerts are automatically enabled for new repositories and repositories transferred to this organization. To use this parameter, you must have admin permissions for the repository or be an owner or security manager for the organization that owns the repository. For more information, see "[Managing security managers in your...',
				},
				dependabot_security_updates_enabled_for_new_repositories: {
					type: 'boolean',
					description:
						'**Endpoint closing down notice.** Please use [code security configurations](https://docs.github.com/rest/code-security/configurations) instead. Whether Dependabot security updates are automatically enabled for new repositories and repositories transferred to this organization. To use this parameter, you must have admin permissions for the repository or be an owner or security manager for the organization that owns the repository. For more information, see "[Managing security managers in your...',
				},
				dependency_graph_enabled_for_new_repositories: {
					type: 'boolean',
					description:
						'**Endpoint closing down notice.** Please use [code security configurations](https://docs.github.com/rest/code-security/configurations) instead. Whether dependency graph is automatically enabled for new repositories and repositories transferred to this organization. To use this parameter, you must have admin permissions for the repository or be an owner or security manager for the organization that owns the repository. For more information, see "[Managing security managers in your...',
				},
				secret_scanning_enabled_for_new_repositories: {
					type: 'boolean',
					description:
						'**Endpoint closing down notice.** Please use [code security configurations](https://docs.github.com/rest/code-security/configurations) instead. Whether secret scanning is automatically enabled for new repositories and repositories transferred to this organization. To use this parameter, you must have admin permissions for the repository or be an owner or security manager for the organization that owns the repository. For more information, see "[Managing security managers in your...',
				},
				secret_scanning_push_protection_enabled_for_new_repositories: {
					type: 'boolean',
					description:
						'**Endpoint closing down notice.** Please use [code security configurations](https://docs.github.com/rest/code-security/configurations) instead. Whether secret scanning push protection is automatically enabled for new repositories and repositories transferred to this organization. To use this parameter, you must have admin permissions for the repository or be an owner or security manager for the organization that owns the repository. For more information, see "[Managing security managers in your...',
				},
				secret_scanning_push_protection_custom_link_enabled: {
					type: 'boolean',
					description:
						'Whether a custom link is shown to contributors who are blocked from pushing a secret by push protection.',
				},
				secret_scanning_push_protection_custom_link: {
					type: 'string',
					description:
						'If `secret_scanning_push_protection_custom_link_enabled` is true, the URL that will be displayed to contributors who are blocked from pushing a secret.',
				},
				deploy_keys_enabled_for_repositories: {
					type: 'boolean',
					description:
						'Controls whether or not deploy keys may be added and used for repositories in the organization.',
				},
			},
			required: ['org'],
		},
		output: { $ref: 'organization-full' },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgs.updateIssueField': () => ({
		id: 'orgs.updateIssueField',
		method: 'PATCH',
		path: '/orgs/{org}/issue-fields/{issue_field_id}',
		request: 'json',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['issue_field_id', 'path', 'issue_field_id'],
			['name', 'body', 'name'],
			['description', 'body', 'description'],
			['visibility', 'body', 'visibility'],
			['options', 'body', 'options'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				issue_field_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the issue field.',
				},
				name: { type: 'string', description: 'Name of the issue field.' },
				description: {
					type: 'string',
					nullable: true,
					description: 'Description of the issue field.',
				},
				visibility: {
					type: 'string',
					description:
						'The visibility of the issue field. Can be `restricted` (visible to organization members and to collaborators on the repository the field is read through) or `all` (visible to all users who can see issues). `organization_members_only` is deprecated. Use `restricted` instead. Removal will be announced for a future REST API version; existing REST API versions will continue to support this value. Only used when the visibility settings feature is enabled.',
					enum: ['organization_members_only', 'all', 'restricted'],
				},
				options: {
					type: 'array',
					description:
						'Options for select fields. Only applicable when updating single_select or multi_select fields. When provided, this array **replaces** the entire existing set of options rather than adding to or updating individual options. To retain or update an existing option, include it in the array with its `id`. Options sent without an `id` are treated as new options and may cause existing options to be deleted and recreated.',
					items: {
						type: 'object',
						required: ['name', 'color', 'priority'],
						properties: {
							id: {
								type: 'integer',
								description:
									'The id of an existing option to retain or update. Omit this when creating a new option.',
							},
							name: { type: 'string', description: 'Name of the option.' },
							description: {
								type: 'string',
								nullable: true,
								description: 'Description of the option.',
							},
							color: {
								type: 'string',
								description: 'Color for the option.',
								enum: [
									'gray',
									'blue',
									'green',
									'yellow',
									'orange',
									'red',
									'pink',
									'purple',
								],
							},
							priority: {
								type: 'integer',
								description: 'Priority of the option for ordering.',
							},
						},
					},
				},
			},
			required: ['issue_field_id', 'org'],
		},
		output: { $ref: 'issue-field' },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgs.updateIssueType': () => ({
		id: 'orgs.updateIssueType',
		method: 'PUT',
		path: '/orgs/{org}/issue-types/{issue_type_id}',
		request: 'json',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['issue_type_id', 'path', 'issue_type_id'],
			['name', 'body', 'name'],
			['is_enabled', 'body', 'is_enabled'],
			['description', 'body', 'description'],
			['color', 'body', 'color'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				issue_type_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the issue type.',
				},
				name: { type: 'string', description: 'Name of the issue type.' },
				is_enabled: {
					type: 'boolean',
					description: 'Whether or not the issue type is enabled.',
				},
				description: {
					type: 'string',
					nullable: true,
					description: 'Description of the issue type.',
				},
				color: {
					type: 'string',
					nullable: true,
					description: 'Color for the issue type.',
					enum: [
						'gray',
						'blue',
						'green',
						'yellow',
						'orange',
						'red',
						'pink',
						'purple',
					],
				},
			},
			required: ['is_enabled', 'issue_type_id', 'name', 'org'],
		},
		output: { $ref: 'issue-type' },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgs.updateMembershipForAuthenticatedUser': () => ({
		id: 'orgs.updateMembershipForAuthenticatedUser',
		method: 'PATCH',
		path: '/user/memberships/orgs/{org}',
		request: 'json',
		response: 'json',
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
					description:
						'The state that the membership should be in. Only `"active"` will be accepted.',
					enum: ['active'],
				},
			},
			required: ['org', 'state'],
		},
		output: { $ref: 'org-membership' },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgs.updatePatAccess': () => ({
		id: 'orgs.updatePatAccess',
		method: 'POST',
		path: '/orgs/{org}/personal-access-tokens/{pat_id}',
		request: 'json',
		response: 'empty',
		fields: [
			['org', 'path', 'org'],
			['pat_id', 'path', 'pat_id'],
			['action', 'body', 'action'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				pat_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description:
						'The unique identifier of the fine-grained personal access token.',
				},
				action: {
					type: 'string',
					description:
						'Action to apply to the fine-grained personal access token.',
					enum: ['revoke'],
				},
			},
			required: ['action', 'org', 'pat_id'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'orgs.updatePatAccesses': () => ({
		id: 'orgs.updatePatAccesses',
		method: 'POST',
		path: '/orgs/{org}/personal-access-tokens',
		request: 'json',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['action', 'body', 'action'],
			['pat_ids', 'body', 'pat_ids'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				action: {
					type: 'string',
					description:
						'Action to apply to the fine-grained personal access token.',
					enum: ['revoke'],
				},
				pat_ids: {
					type: 'array',
					description: 'The IDs of the fine-grained personal access tokens.',
					minItems: 1,
					maxItems: 100,
					items: {
						type: 'integer',
						description:
							'Unique identifier of the fine-grained personal access token.',
					},
				},
			},
			required: ['action', 'org', 'pat_ids'],
		},
		output: { type: 'object' },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgs.updateWebhook': () => ({
		id: 'orgs.updateWebhook',
		method: 'PATCH',
		path: '/orgs/{org}/hooks/{hook_id}',
		request: 'json',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['hook_id', 'path', 'hook_id'],
			['config', 'body', 'config'],
			['events', 'body', 'events'],
			['active', 'body', 'active'],
			['name', 'body', 'name'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				hook_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description:
						'The unique identifier of the hook. You can find this value in the `X-GitHub-Hook-ID` header of a webhook delivery.',
				},
				config: {
					type: 'object',
					description: 'Key/value pairs to provide settings for this webhook.',
					required: ['url'],
					properties: {
						url: { $ref: 'webhook-config-url' },
						content_type: { $ref: 'webhook-config-content-type' },
						secret: { $ref: 'webhook-config-secret' },
						insecure_ssl: { $ref: 'webhook-config-insecure-ssl' },
					},
				},
				events: {
					type: 'array',
					description:
						'Determines what [events](https://docs.github.com/webhooks/event-payloads) the hook is triggered for.',
					items: { type: 'string' },
				},
				active: {
					type: 'boolean',
					description:
						'Determines if notifications are sent when the webhook is triggered. Set to `true` to send notifications.',
				},
				name: { type: 'string' },
			},
			required: ['hook_id', 'org'],
		},
		output: { $ref: 'org-hook' },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgs.updateWebhookConfigForOrg': () => ({
		id: 'orgs.updateWebhookConfigForOrg',
		method: 'PATCH',
		path: '/orgs/{org}/hooks/{hook_id}/config',
		request: 'json',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['hook_id', 'path', 'hook_id'],
			['url', 'body', 'url'],
			['content_type', 'body', 'content_type'],
			['secret', 'body', 'secret'],
			['insecure_ssl', 'body', 'insecure_ssl'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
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
			required: ['hook_id', 'org'],
		},
		output: { $ref: 'webhook-config' },
		empty: false,
		bodyAlternatives: [],
	}),
	'packages.deletePackageForAuthenticatedUser': () => ({
		id: 'packages.deletePackageForAuthenticatedUser',
		method: 'DELETE',
		path: '/user/packages/{package_type}/{package_name}',
		request: 'none',
		response: 'empty',
		fields: [
			['package_type', 'path', 'package_type'],
			['package_name', 'path', 'package_name'],
		],
		input: {
			type: 'object',
			properties: {
				package_type: {
					type: 'string',
					enum: ['npm', 'maven', 'rubygems', 'docker', 'nuget', 'container'],
					description:
						"The type of supported package. Packages in GitHub's Gradle registry have the type `maven`. Docker images pushed to GitHub's Container registry (`ghcr.io`) have the type `container`. You can use the type `docker` to find images that were pushed to GitHub's Docker registry (`docker.pkg.github.com`), even if these have now been migrated to the Container registry.",
				},
				package_name: {
					type: 'string',
					description: 'The name of the package.',
				},
			},
			required: ['package_name', 'package_type'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'packages.deletePackageForOrg': () => ({
		id: 'packages.deletePackageForOrg',
		method: 'DELETE',
		path: '/orgs/{org}/packages/{package_type}/{package_name}',
		request: 'none',
		response: 'empty',
		fields: [
			['package_type', 'path', 'package_type'],
			['package_name', 'path', 'package_name'],
			['org', 'path', 'org'],
		],
		input: {
			type: 'object',
			properties: {
				package_type: {
					type: 'string',
					enum: ['npm', 'maven', 'rubygems', 'docker', 'nuget', 'container'],
					description:
						"The type of supported package. Packages in GitHub's Gradle registry have the type `maven`. Docker images pushed to GitHub's Container registry (`ghcr.io`) have the type `container`. You can use the type `docker` to find images that were pushed to GitHub's Docker registry (`docker.pkg.github.com`), even if these have now been migrated to the Container registry.",
				},
				package_name: {
					type: 'string',
					description: 'The name of the package.',
				},
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
			},
			required: ['org', 'package_name', 'package_type'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'packages.deletePackageForUser': () => ({
		id: 'packages.deletePackageForUser',
		method: 'DELETE',
		path: '/users/{username}/packages/{package_type}/{package_name}',
		request: 'none',
		response: 'empty',
		fields: [
			['package_type', 'path', 'package_type'],
			['package_name', 'path', 'package_name'],
			['username', 'path', 'username'],
		],
		input: {
			type: 'object',
			properties: {
				package_type: {
					type: 'string',
					enum: ['npm', 'maven', 'rubygems', 'docker', 'nuget', 'container'],
					description:
						"The type of supported package. Packages in GitHub's Gradle registry have the type `maven`. Docker images pushed to GitHub's Container registry (`ghcr.io`) have the type `container`. You can use the type `docker` to find images that were pushed to GitHub's Docker registry (`docker.pkg.github.com`), even if these have now been migrated to the Container registry.",
				},
				package_name: {
					type: 'string',
					description: 'The name of the package.',
				},
				username: {
					type: 'string',
					description: 'The handle for the GitHub user account.',
				},
			},
			required: ['package_name', 'package_type', 'username'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'packages.deletePackageVersionForAuthenticatedUser': () => ({
		id: 'packages.deletePackageVersionForAuthenticatedUser',
		method: 'DELETE',
		path: '/user/packages/{package_type}/{package_name}/versions/{package_version_id}',
		request: 'none',
		response: 'empty',
		fields: [
			['package_type', 'path', 'package_type'],
			['package_name', 'path', 'package_name'],
			['package_version_id', 'path', 'package_version_id'],
		],
		input: {
			type: 'object',
			properties: {
				package_type: {
					type: 'string',
					enum: ['npm', 'maven', 'rubygems', 'docker', 'nuget', 'container'],
					description:
						"The type of supported package. Packages in GitHub's Gradle registry have the type `maven`. Docker images pushed to GitHub's Container registry (`ghcr.io`) have the type `container`. You can use the type `docker` to find images that were pushed to GitHub's Docker registry (`docker.pkg.github.com`), even if these have now been migrated to the Container registry.",
				},
				package_name: {
					type: 'string',
					description: 'The name of the package.',
				},
				package_version_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'Unique identifier of the package version.',
				},
			},
			required: ['package_name', 'package_type', 'package_version_id'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'packages.deletePackageVersionForOrg': () => ({
		id: 'packages.deletePackageVersionForOrg',
		method: 'DELETE',
		path: '/orgs/{org}/packages/{package_type}/{package_name}/versions/{package_version_id}',
		request: 'none',
		response: 'empty',
		fields: [
			['package_type', 'path', 'package_type'],
			['package_name', 'path', 'package_name'],
			['org', 'path', 'org'],
			['package_version_id', 'path', 'package_version_id'],
		],
		input: {
			type: 'object',
			properties: {
				package_type: {
					type: 'string',
					enum: ['npm', 'maven', 'rubygems', 'docker', 'nuget', 'container'],
					description:
						"The type of supported package. Packages in GitHub's Gradle registry have the type `maven`. Docker images pushed to GitHub's Container registry (`ghcr.io`) have the type `container`. You can use the type `docker` to find images that were pushed to GitHub's Docker registry (`docker.pkg.github.com`), even if these have now been migrated to the Container registry.",
				},
				package_name: {
					type: 'string',
					description: 'The name of the package.',
				},
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				package_version_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'Unique identifier of the package version.',
				},
			},
			required: ['org', 'package_name', 'package_type', 'package_version_id'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'packages.deletePackageVersionForUser': () => ({
		id: 'packages.deletePackageVersionForUser',
		method: 'DELETE',
		path: '/users/{username}/packages/{package_type}/{package_name}/versions/{package_version_id}',
		request: 'none',
		response: 'empty',
		fields: [
			['package_type', 'path', 'package_type'],
			['package_name', 'path', 'package_name'],
			['username', 'path', 'username'],
			['package_version_id', 'path', 'package_version_id'],
		],
		input: {
			type: 'object',
			properties: {
				package_type: {
					type: 'string',
					enum: ['npm', 'maven', 'rubygems', 'docker', 'nuget', 'container'],
					description:
						"The type of supported package. Packages in GitHub's Gradle registry have the type `maven`. Docker images pushed to GitHub's Container registry (`ghcr.io`) have the type `container`. You can use the type `docker` to find images that were pushed to GitHub's Docker registry (`docker.pkg.github.com`), even if these have now been migrated to the Container registry.",
				},
				package_name: {
					type: 'string',
					description: 'The name of the package.',
				},
				username: {
					type: 'string',
					description: 'The handle for the GitHub user account.',
				},
				package_version_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'Unique identifier of the package version.',
				},
			},
			required: [
				'package_name',
				'package_type',
				'package_version_id',
				'username',
			],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'packages.getAllPackageVersionsForPackageOwnedByAuthenticatedUser': () => ({
		id: 'packages.getAllPackageVersionsForPackageOwnedByAuthenticatedUser',
		method: 'GET',
		path: '/user/packages/{package_type}/{package_name}/versions',
		request: 'none',
		response: 'json',
		fields: [
			['package_type', 'path', 'package_type'],
			['package_name', 'path', 'package_name'],
			['page', 'query', 'page'],
			['per_page', 'query', 'per_page'],
			['state', 'query', 'state'],
		],
		input: {
			type: 'object',
			properties: {
				package_type: {
					type: 'string',
					enum: ['npm', 'maven', 'rubygems', 'docker', 'nuget', 'container'],
					description:
						"The type of supported package. Packages in GitHub's Gradle registry have the type `maven`. Docker images pushed to GitHub's Container registry (`ghcr.io`) have the type `container`. You can use the type `docker` to find images that were pushed to GitHub's Docker registry (`docker.pkg.github.com`), even if these have now been migrated to the Container registry.",
				},
				package_name: {
					type: 'string',
					description: 'The name of the package.',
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
				state: {
					type: 'string',
					enum: ['active', 'deleted'],
					description: 'The state of the package, either active or deleted.',
				},
			},
			required: ['package_name', 'package_type'],
		},
		output: { type: 'array', items: { $ref: 'package-version' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'packages.getAllPackageVersionsForPackageOwnedByOrg': () => ({
		id: 'packages.getAllPackageVersionsForPackageOwnedByOrg',
		method: 'GET',
		path: '/orgs/{org}/packages/{package_type}/{package_name}/versions',
		request: 'none',
		response: 'json',
		fields: [
			['package_type', 'path', 'package_type'],
			['package_name', 'path', 'package_name'],
			['org', 'path', 'org'],
			['page', 'query', 'page'],
			['per_page', 'query', 'per_page'],
			['state', 'query', 'state'],
		],
		input: {
			type: 'object',
			properties: {
				package_type: {
					type: 'string',
					enum: ['npm', 'maven', 'rubygems', 'docker', 'nuget', 'container'],
					description:
						"The type of supported package. Packages in GitHub's Gradle registry have the type `maven`. Docker images pushed to GitHub's Container registry (`ghcr.io`) have the type `container`. You can use the type `docker` to find images that were pushed to GitHub's Docker registry (`docker.pkg.github.com`), even if these have now been migrated to the Container registry.",
				},
				package_name: {
					type: 'string',
					description: 'The name of the package.',
				},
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
				state: {
					type: 'string',
					enum: ['active', 'deleted'],
					description: 'The state of the package, either active or deleted.',
				},
			},
			required: ['org', 'package_name', 'package_type'],
		},
		output: { type: 'array', items: { $ref: 'package-version' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'packages.getAllPackageVersionsForPackageOwnedByUser': () => ({
		id: 'packages.getAllPackageVersionsForPackageOwnedByUser',
		method: 'GET',
		path: '/users/{username}/packages/{package_type}/{package_name}/versions',
		request: 'none',
		response: 'json',
		fields: [
			['package_type', 'path', 'package_type'],
			['package_name', 'path', 'package_name'],
			['username', 'path', 'username'],
		],
		input: {
			type: 'object',
			properties: {
				package_type: {
					type: 'string',
					enum: ['npm', 'maven', 'rubygems', 'docker', 'nuget', 'container'],
					description:
						"The type of supported package. Packages in GitHub's Gradle registry have the type `maven`. Docker images pushed to GitHub's Container registry (`ghcr.io`) have the type `container`. You can use the type `docker` to find images that were pushed to GitHub's Docker registry (`docker.pkg.github.com`), even if these have now been migrated to the Container registry.",
				},
				package_name: {
					type: 'string',
					description: 'The name of the package.',
				},
				username: {
					type: 'string',
					description: 'The handle for the GitHub user account.',
				},
			},
			required: ['package_name', 'package_type', 'username'],
		},
		output: { type: 'array', items: { $ref: 'package-version' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'packages.getPackageForAuthenticatedUser': () => ({
		id: 'packages.getPackageForAuthenticatedUser',
		method: 'GET',
		path: '/user/packages/{package_type}/{package_name}',
		request: 'none',
		response: 'json',
		fields: [
			['package_type', 'path', 'package_type'],
			['package_name', 'path', 'package_name'],
		],
		input: {
			type: 'object',
			properties: {
				package_type: {
					type: 'string',
					enum: ['npm', 'maven', 'rubygems', 'docker', 'nuget', 'container'],
					description:
						"The type of supported package. Packages in GitHub's Gradle registry have the type `maven`. Docker images pushed to GitHub's Container registry (`ghcr.io`) have the type `container`. You can use the type `docker` to find images that were pushed to GitHub's Docker registry (`docker.pkg.github.com`), even if these have now been migrated to the Container registry.",
				},
				package_name: {
					type: 'string',
					description: 'The name of the package.',
				},
			},
			required: ['package_name', 'package_type'],
		},
		output: { $ref: 'package' },
		empty: false,
		bodyAlternatives: [],
	}),
	'packages.getPackageForOrganization': () => ({
		id: 'packages.getPackageForOrganization',
		method: 'GET',
		path: '/orgs/{org}/packages/{package_type}/{package_name}',
		request: 'none',
		response: 'json',
		fields: [
			['package_type', 'path', 'package_type'],
			['package_name', 'path', 'package_name'],
			['org', 'path', 'org'],
		],
		input: {
			type: 'object',
			properties: {
				package_type: {
					type: 'string',
					enum: ['npm', 'maven', 'rubygems', 'docker', 'nuget', 'container'],
					description:
						"The type of supported package. Packages in GitHub's Gradle registry have the type `maven`. Docker images pushed to GitHub's Container registry (`ghcr.io`) have the type `container`. You can use the type `docker` to find images that were pushed to GitHub's Docker registry (`docker.pkg.github.com`), even if these have now been migrated to the Container registry.",
				},
				package_name: {
					type: 'string',
					description: 'The name of the package.',
				},
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
			},
			required: ['org', 'package_name', 'package_type'],
		},
		output: { $ref: 'package' },
		empty: false,
		bodyAlternatives: [],
	}),
	'packages.getPackageForUser': () => ({
		id: 'packages.getPackageForUser',
		method: 'GET',
		path: '/users/{username}/packages/{package_type}/{package_name}',
		request: 'none',
		response: 'json',
		fields: [
			['package_type', 'path', 'package_type'],
			['package_name', 'path', 'package_name'],
			['username', 'path', 'username'],
		],
		input: {
			type: 'object',
			properties: {
				package_type: {
					type: 'string',
					enum: ['npm', 'maven', 'rubygems', 'docker', 'nuget', 'container'],
					description:
						"The type of supported package. Packages in GitHub's Gradle registry have the type `maven`. Docker images pushed to GitHub's Container registry (`ghcr.io`) have the type `container`. You can use the type `docker` to find images that were pushed to GitHub's Docker registry (`docker.pkg.github.com`), even if these have now been migrated to the Container registry.",
				},
				package_name: {
					type: 'string',
					description: 'The name of the package.',
				},
				username: {
					type: 'string',
					description: 'The handle for the GitHub user account.',
				},
			},
			required: ['package_name', 'package_type', 'username'],
		},
		output: { $ref: 'package' },
		empty: false,
		bodyAlternatives: [],
	}),
	'packages.getPackageVersionForAuthenticatedUser': () => ({
		id: 'packages.getPackageVersionForAuthenticatedUser',
		method: 'GET',
		path: '/user/packages/{package_type}/{package_name}/versions/{package_version_id}',
		request: 'none',
		response: 'json',
		fields: [
			['package_type', 'path', 'package_type'],
			['package_name', 'path', 'package_name'],
			['package_version_id', 'path', 'package_version_id'],
		],
		input: {
			type: 'object',
			properties: {
				package_type: {
					type: 'string',
					enum: ['npm', 'maven', 'rubygems', 'docker', 'nuget', 'container'],
					description:
						"The type of supported package. Packages in GitHub's Gradle registry have the type `maven`. Docker images pushed to GitHub's Container registry (`ghcr.io`) have the type `container`. You can use the type `docker` to find images that were pushed to GitHub's Docker registry (`docker.pkg.github.com`), even if these have now been migrated to the Container registry.",
				},
				package_name: {
					type: 'string',
					description: 'The name of the package.',
				},
				package_version_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'Unique identifier of the package version.',
				},
			},
			required: ['package_name', 'package_type', 'package_version_id'],
		},
		output: { $ref: 'package-version' },
		empty: false,
		bodyAlternatives: [],
	}),
	'packages.getPackageVersionForOrganization': () => ({
		id: 'packages.getPackageVersionForOrganization',
		method: 'GET',
		path: '/orgs/{org}/packages/{package_type}/{package_name}/versions/{package_version_id}',
		request: 'none',
		response: 'json',
		fields: [
			['package_type', 'path', 'package_type'],
			['package_name', 'path', 'package_name'],
			['org', 'path', 'org'],
			['package_version_id', 'path', 'package_version_id'],
		],
		input: {
			type: 'object',
			properties: {
				package_type: {
					type: 'string',
					enum: ['npm', 'maven', 'rubygems', 'docker', 'nuget', 'container'],
					description:
						"The type of supported package. Packages in GitHub's Gradle registry have the type `maven`. Docker images pushed to GitHub's Container registry (`ghcr.io`) have the type `container`. You can use the type `docker` to find images that were pushed to GitHub's Docker registry (`docker.pkg.github.com`), even if these have now been migrated to the Container registry.",
				},
				package_name: {
					type: 'string',
					description: 'The name of the package.',
				},
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				package_version_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'Unique identifier of the package version.',
				},
			},
			required: ['org', 'package_name', 'package_type', 'package_version_id'],
		},
		output: { $ref: 'package-version' },
		empty: false,
		bodyAlternatives: [],
	}),
	'packages.getPackageVersionForUser': () => ({
		id: 'packages.getPackageVersionForUser',
		method: 'GET',
		path: '/users/{username}/packages/{package_type}/{package_name}/versions/{package_version_id}',
		request: 'none',
		response: 'json',
		fields: [
			['package_type', 'path', 'package_type'],
			['package_name', 'path', 'package_name'],
			['package_version_id', 'path', 'package_version_id'],
			['username', 'path', 'username'],
		],
		input: {
			type: 'object',
			properties: {
				package_type: {
					type: 'string',
					enum: ['npm', 'maven', 'rubygems', 'docker', 'nuget', 'container'],
					description:
						"The type of supported package. Packages in GitHub's Gradle registry have the type `maven`. Docker images pushed to GitHub's Container registry (`ghcr.io`) have the type `container`. You can use the type `docker` to find images that were pushed to GitHub's Docker registry (`docker.pkg.github.com`), even if these have now been migrated to the Container registry.",
				},
				package_name: {
					type: 'string',
					description: 'The name of the package.',
				},
				package_version_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'Unique identifier of the package version.',
				},
				username: {
					type: 'string',
					description: 'The handle for the GitHub user account.',
				},
			},
			required: [
				'package_name',
				'package_type',
				'package_version_id',
				'username',
			],
		},
		output: { $ref: 'package-version' },
		empty: false,
		bodyAlternatives: [],
	}),
	'packages.listDockerMigrationConflictingPackagesForAuthenticatedUser':
		() => ({
			id: 'packages.listDockerMigrationConflictingPackagesForAuthenticatedUser',
			method: 'GET',
			path: '/user/docker/conflicts',
			request: 'none',
			response: 'json',
			fields: [],
			input: { type: 'object', properties: {}, required: [] },
			output: { type: 'array', items: { $ref: 'package' } },
			empty: false,
			bodyAlternatives: [],
		}),
	'packages.listDockerMigrationConflictingPackagesForOrganization': () => ({
		id: 'packages.listDockerMigrationConflictingPackagesForOrganization',
		method: 'GET',
		path: '/orgs/{org}/docker/conflicts',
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
		output: { type: 'array', items: { $ref: 'package' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'packages.listDockerMigrationConflictingPackagesForUser': () => ({
		id: 'packages.listDockerMigrationConflictingPackagesForUser',
		method: 'GET',
		path: '/users/{username}/docker/conflicts',
		request: 'none',
		response: 'json',
		fields: [['username', 'path', 'username']],
		input: {
			type: 'object',
			properties: {
				username: {
					type: 'string',
					description: 'The handle for the GitHub user account.',
				},
			},
			required: ['username'],
		},
		output: { type: 'array', items: { $ref: 'package' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'packages.listPackagesForAuthenticatedUser': () => ({
		id: 'packages.listPackagesForAuthenticatedUser',
		method: 'GET',
		path: '/user/packages',
		request: 'none',
		response: 'json',
		fields: [
			['package_type', 'query', 'package_type'],
			['visibility', 'query', 'visibility'],
			['page', 'query', 'page'],
			['per_page', 'query', 'per_page'],
		],
		input: {
			type: 'object',
			properties: {
				package_type: {
					type: 'string',
					enum: ['npm', 'maven', 'rubygems', 'docker', 'nuget', 'container'],
					description:
						"The type of supported package. Packages in GitHub's Gradle registry have the type `maven`. Docker images pushed to GitHub's Container registry (`ghcr.io`) have the type `container`. You can use the type `docker` to find images that were pushed to GitHub's Docker registry (`docker.pkg.github.com`), even if these have now been migrated to the Container registry.",
				},
				visibility: {
					type: 'string',
					enum: ['public', 'private', 'internal'],
					description:
						'The selected visibility of the packages. This parameter is optional and only filters an existing result set. The `internal` visibility is only supported for GitHub Packages registries that allow for granular permissions. For other ecosystems `internal` is synonymous with `private`. For the list of GitHub Packages registries that support granular permissions, see "[About permissions for GitHub Packages](https://docs.github.com/packages/learn-github-packages/about-permissions-for-github-packages#granular-permissions-for-userorganization-scoped-packages)."',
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
			required: ['package_type'],
		},
		output: { type: 'array', items: { $ref: 'package' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'packages.listPackagesForOrganization': () => ({
		id: 'packages.listPackagesForOrganization',
		method: 'GET',
		path: '/orgs/{org}/packages',
		request: 'none',
		response: 'json',
		fields: [
			['package_type', 'query', 'package_type'],
			['org', 'path', 'org'],
			['visibility', 'query', 'visibility'],
			['page', 'query', 'page'],
			['per_page', 'query', 'per_page'],
		],
		input: {
			type: 'object',
			properties: {
				package_type: {
					type: 'string',
					enum: ['npm', 'maven', 'rubygems', 'docker', 'nuget', 'container'],
					description:
						"The type of supported package. Packages in GitHub's Gradle registry have the type `maven`. Docker images pushed to GitHub's Container registry (`ghcr.io`) have the type `container`. You can use the type `docker` to find images that were pushed to GitHub's Docker registry (`docker.pkg.github.com`), even if these have now been migrated to the Container registry.",
				},
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				visibility: {
					type: 'string',
					enum: ['public', 'private', 'internal'],
					description:
						'The selected visibility of the packages. This parameter is optional and only filters an existing result set. The `internal` visibility is only supported for GitHub Packages registries that allow for granular permissions. For other ecosystems `internal` is synonymous with `private`. For the list of GitHub Packages registries that support granular permissions, see "[About permissions for GitHub Packages](https://docs.github.com/packages/learn-github-packages/about-permissions-for-github-packages#granular-permissions-for-userorganization-scoped-packages)."',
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
			required: ['org', 'package_type'],
		},
		output: { type: 'array', items: { $ref: 'package' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'packages.listPackagesForUser': () => ({
		id: 'packages.listPackagesForUser',
		method: 'GET',
		path: '/users/{username}/packages',
		request: 'none',
		response: 'json',
		fields: [
			['package_type', 'query', 'package_type'],
			['visibility', 'query', 'visibility'],
			['username', 'path', 'username'],
			['page', 'query', 'page'],
			['per_page', 'query', 'per_page'],
		],
		input: {
			type: 'object',
			properties: {
				package_type: {
					type: 'string',
					enum: ['npm', 'maven', 'rubygems', 'docker', 'nuget', 'container'],
					description:
						"The type of supported package. Packages in GitHub's Gradle registry have the type `maven`. Docker images pushed to GitHub's Container registry (`ghcr.io`) have the type `container`. You can use the type `docker` to find images that were pushed to GitHub's Docker registry (`docker.pkg.github.com`), even if these have now been migrated to the Container registry.",
				},
				visibility: {
					type: 'string',
					enum: ['public', 'private', 'internal'],
					description:
						'The selected visibility of the packages. This parameter is optional and only filters an existing result set. The `internal` visibility is only supported for GitHub Packages registries that allow for granular permissions. For other ecosystems `internal` is synonymous with `private`. For the list of GitHub Packages registries that support granular permissions, see "[About permissions for GitHub Packages](https://docs.github.com/packages/learn-github-packages/about-permissions-for-github-packages#granular-permissions-for-userorganization-scoped-packages)."',
				},
				username: {
					type: 'string',
					description: 'The handle for the GitHub user account.',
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
			required: ['package_type', 'username'],
		},
		output: { type: 'array', items: { $ref: 'package' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'packages.restorePackageForAuthenticatedUser': () => ({
		id: 'packages.restorePackageForAuthenticatedUser',
		method: 'POST',
		path: '/user/packages/{package_type}/{package_name}/restore',
		request: 'none',
		response: 'empty',
		fields: [
			['package_type', 'path', 'package_type'],
			['package_name', 'path', 'package_name'],
			['token', 'query', 'token'],
		],
		input: {
			type: 'object',
			properties: {
				package_type: {
					type: 'string',
					enum: ['npm', 'maven', 'rubygems', 'docker', 'nuget', 'container'],
					description:
						"The type of supported package. Packages in GitHub's Gradle registry have the type `maven`. Docker images pushed to GitHub's Container registry (`ghcr.io`) have the type `container`. You can use the type `docker` to find images that were pushed to GitHub's Docker registry (`docker.pkg.github.com`), even if these have now been migrated to the Container registry.",
				},
				package_name: {
					type: 'string',
					description: 'The name of the package.',
				},
				token: { type: 'string', description: 'package token' },
			},
			required: ['package_name', 'package_type'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'packages.restorePackageForOrg': () => ({
		id: 'packages.restorePackageForOrg',
		method: 'POST',
		path: '/orgs/{org}/packages/{package_type}/{package_name}/restore',
		request: 'none',
		response: 'empty',
		fields: [
			['package_type', 'path', 'package_type'],
			['package_name', 'path', 'package_name'],
			['org', 'path', 'org'],
			['token', 'query', 'token'],
		],
		input: {
			type: 'object',
			properties: {
				package_type: {
					type: 'string',
					enum: ['npm', 'maven', 'rubygems', 'docker', 'nuget', 'container'],
					description:
						"The type of supported package. Packages in GitHub's Gradle registry have the type `maven`. Docker images pushed to GitHub's Container registry (`ghcr.io`) have the type `container`. You can use the type `docker` to find images that were pushed to GitHub's Docker registry (`docker.pkg.github.com`), even if these have now been migrated to the Container registry.",
				},
				package_name: {
					type: 'string',
					description: 'The name of the package.',
				},
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				token: { type: 'string', description: 'package token' },
			},
			required: ['org', 'package_name', 'package_type'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'packages.restorePackageForUser': () => ({
		id: 'packages.restorePackageForUser',
		method: 'POST',
		path: '/users/{username}/packages/{package_type}/{package_name}/restore',
		request: 'none',
		response: 'empty',
		fields: [
			['package_type', 'path', 'package_type'],
			['package_name', 'path', 'package_name'],
			['username', 'path', 'username'],
			['token', 'query', 'token'],
		],
		input: {
			type: 'object',
			properties: {
				package_type: {
					type: 'string',
					enum: ['npm', 'maven', 'rubygems', 'docker', 'nuget', 'container'],
					description:
						"The type of supported package. Packages in GitHub's Gradle registry have the type `maven`. Docker images pushed to GitHub's Container registry (`ghcr.io`) have the type `container`. You can use the type `docker` to find images that were pushed to GitHub's Docker registry (`docker.pkg.github.com`), even if these have now been migrated to the Container registry.",
				},
				package_name: {
					type: 'string',
					description: 'The name of the package.',
				},
				username: {
					type: 'string',
					description: 'The handle for the GitHub user account.',
				},
				token: { type: 'string', description: 'package token' },
			},
			required: ['package_name', 'package_type', 'username'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'packages.restorePackageVersionForAuthenticatedUser': () => ({
		id: 'packages.restorePackageVersionForAuthenticatedUser',
		method: 'POST',
		path: '/user/packages/{package_type}/{package_name}/versions/{package_version_id}/restore',
		request: 'none',
		response: 'empty',
		fields: [
			['package_type', 'path', 'package_type'],
			['package_name', 'path', 'package_name'],
			['package_version_id', 'path', 'package_version_id'],
		],
		input: {
			type: 'object',
			properties: {
				package_type: {
					type: 'string',
					enum: ['npm', 'maven', 'rubygems', 'docker', 'nuget', 'container'],
					description:
						"The type of supported package. Packages in GitHub's Gradle registry have the type `maven`. Docker images pushed to GitHub's Container registry (`ghcr.io`) have the type `container`. You can use the type `docker` to find images that were pushed to GitHub's Docker registry (`docker.pkg.github.com`), even if these have now been migrated to the Container registry.",
				},
				package_name: {
					type: 'string',
					description: 'The name of the package.',
				},
				package_version_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'Unique identifier of the package version.',
				},
			},
			required: ['package_name', 'package_type', 'package_version_id'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'packages.restorePackageVersionForOrg': () => ({
		id: 'packages.restorePackageVersionForOrg',
		method: 'POST',
		path: '/orgs/{org}/packages/{package_type}/{package_name}/versions/{package_version_id}/restore',
		request: 'none',
		response: 'empty',
		fields: [
			['package_type', 'path', 'package_type'],
			['package_name', 'path', 'package_name'],
			['org', 'path', 'org'],
			['package_version_id', 'path', 'package_version_id'],
		],
		input: {
			type: 'object',
			properties: {
				package_type: {
					type: 'string',
					enum: ['npm', 'maven', 'rubygems', 'docker', 'nuget', 'container'],
					description:
						"The type of supported package. Packages in GitHub's Gradle registry have the type `maven`. Docker images pushed to GitHub's Container registry (`ghcr.io`) have the type `container`. You can use the type `docker` to find images that were pushed to GitHub's Docker registry (`docker.pkg.github.com`), even if these have now been migrated to the Container registry.",
				},
				package_name: {
					type: 'string',
					description: 'The name of the package.',
				},
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				package_version_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'Unique identifier of the package version.',
				},
			},
			required: ['org', 'package_name', 'package_type', 'package_version_id'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'packages.restorePackageVersionForUser': () => ({
		id: 'packages.restorePackageVersionForUser',
		method: 'POST',
		path: '/users/{username}/packages/{package_type}/{package_name}/versions/{package_version_id}/restore',
		request: 'none',
		response: 'empty',
		fields: [
			['package_type', 'path', 'package_type'],
			['package_name', 'path', 'package_name'],
			['username', 'path', 'username'],
			['package_version_id', 'path', 'package_version_id'],
		],
		input: {
			type: 'object',
			properties: {
				package_type: {
					type: 'string',
					enum: ['npm', 'maven', 'rubygems', 'docker', 'nuget', 'container'],
					description:
						"The type of supported package. Packages in GitHub's Gradle registry have the type `maven`. Docker images pushed to GitHub's Container registry (`ghcr.io`) have the type `container`. You can use the type `docker` to find images that were pushed to GitHub's Docker registry (`docker.pkg.github.com`), even if these have now been migrated to the Container registry.",
				},
				package_name: {
					type: 'string',
					description: 'The name of the package.',
				},
				username: {
					type: 'string',
					description: 'The handle for the GitHub user account.',
				},
				package_version_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'Unique identifier of the package version.',
				},
			},
			required: [
				'package_name',
				'package_type',
				'package_version_id',
				'username',
			],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'privateRegistries.createOrgPrivateRegistry': () => ({
		id: 'privateRegistries.createOrgPrivateRegistry',
		method: 'POST',
		path: '/orgs/{org}/private-registries',
		request: 'json',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['registry_type', 'body', 'registry_type'],
			['url', 'body', 'url'],
			['username', 'body', 'username'],
			['replaces_base', 'body', 'replaces_base'],
			['encrypted_value', 'body', 'encrypted_value'],
			['key_id', 'body', 'key_id'],
			['visibility', 'body', 'visibility'],
			['selected_repository_ids', 'body', 'selected_repository_ids'],
			['auth_type', 'body', 'auth_type'],
			['tenant_id', 'body', 'tenant_id'],
			['client_id', 'body', 'client_id'],
			['aws_region', 'body', 'aws_region'],
			['account_id', 'body', 'account_id'],
			['role_name', 'body', 'role_name'],
			['domain', 'body', 'domain'],
			['domain_owner', 'body', 'domain_owner'],
			['jfrog_oidc_provider_name', 'body', 'jfrog_oidc_provider_name'],
			['audience', 'body', 'audience'],
			['identity_mapping_name', 'body', 'identity_mapping_name'],
			['namespace', 'body', 'namespace'],
			['service_slug', 'body', 'service_slug'],
			['api_host', 'body', 'api_host'],
			['workload_identity_provider', 'body', 'workload_identity_provider'],
			['service_account', 'body', 'service_account'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				registry_type: {
					type: 'string',
					description: 'The registry type.',
					enum: [
						'maven_repository',
						'nuget_feed',
						'goproxy_server',
						'npm_registry',
						'rubygems_server',
						'cargo_registry',
						'composer_repository',
						'docker_registry',
						'git_source',
						'helm_registry',
						'hex_organization',
						'hex_repository',
						'pub_repository',
						'python_index',
						'terraform_registry',
					],
				},
				url: {
					type: 'string',
					format: 'uri',
					description: 'The URL of the private registry.',
				},
				username: {
					type: 'string',
					nullable: true,
					description:
						'The username to use when authenticating with the private registry. This field should be omitted if the private registry does not require a username for authentication.',
				},
				replaces_base: {
					type: 'boolean',
					description:
						'Whether this private registry should replace the base registry (e.g., npmjs.org for npm, rubygems.org for rubygems). When set to `true`, Dependabot will only use this registry and will not fall back to the public registry. When set to `false` (default), Dependabot will use this registry for scoped packages but may fall back to the public registry for other packages.',
				},
				encrypted_value: {
					type: 'string',
					description:
						'The value for your secret, encrypted with [LibSodium](https://libsodium.gitbook.io/doc/bindings_for_other_languages) using the public key retrieved from the [Get private registries public key for an organization](https://docs.github.com/rest/private-registries/organization-configurations#get-private-registries-public-key-for-an-organization) endpoint. Required when `auth_type` is `token` or `username_password`. Should be omitted for OIDC auth types.',
					pattern:
						'^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=|[A-Za-z0-9+/]{4})$',
				},
				key_id: {
					type: 'string',
					description:
						'The ID of the key you used to encrypt the secret. Required when `auth_type` is `token` or `username_password`. Should be omitted for OIDC auth types.',
				},
				visibility: {
					type: 'string',
					description:
						'Which type of organization repositories have access to the private registry. `selected` means only the repositories specified by `selected_repository_ids` can access the private registry.',
					enum: ['all', 'private', 'selected'],
				},
				selected_repository_ids: {
					type: 'array',
					description:
						'An array of repository IDs that can access the organization private registry. You can only provide a list of repository IDs when `visibility` is set to `selected`. You can manage the list of selected repositories using the [Update a private registry for an organization](https://docs.github.com/rest/private-registries/organization-configurations#update-a-private-registry-for-an-organization) endpoint. This field should be omitted if `visibility` is set to `all` or `private`.',
					items: { type: 'integer' },
				},
				auth_type: {
					type: 'string',
					description:
						'The authentication type for the private registry. Defaults to `token` if not specified. Use `oidc_azure`, `oidc_aws`, `oidc_jfrog`, `oidc_cloudsmith`, or `oidc_gcp` for OIDC authentication. Use `anonymous` for registries that do not require authentication; `username`, `encrypted_value`, and `key_id` must be omitted.',
					enum: [
						'token',
						'username_password',
						'oidc_azure',
						'oidc_aws',
						'oidc_jfrog',
						'oidc_cloudsmith',
						'oidc_gcp',
						'anonymous',
					],
				},
				tenant_id: {
					type: 'string',
					description:
						'The tenant ID of the Azure AD application. Required when `auth_type` is `oidc_azure`.',
				},
				client_id: {
					type: 'string',
					description:
						'The client ID of the Azure AD application. Required when `auth_type` is `oidc_azure`.',
				},
				aws_region: {
					type: 'string',
					description:
						'The AWS region. Required when `auth_type` is `oidc_aws`.',
				},
				account_id: {
					type: 'string',
					description:
						'The AWS account ID. Required when `auth_type` is `oidc_aws`.',
				},
				role_name: {
					type: 'string',
					description:
						'The AWS IAM role name. Required when `auth_type` is `oidc_aws`.',
				},
				domain: {
					type: 'string',
					description:
						'The CodeArtifact domain. Required when `auth_type` is `oidc_aws`.',
				},
				domain_owner: {
					type: 'string',
					description:
						'The CodeArtifact domain owner (AWS account ID). Required when `auth_type` is `oidc_aws`.',
				},
				jfrog_oidc_provider_name: {
					type: 'string',
					description:
						'The JFrog OIDC provider name. Required when `auth_type` is `oidc_jfrog`.',
				},
				audience: {
					type: 'string',
					description:
						'The OIDC audience. Optional for `oidc_aws`, `oidc_jfrog`, and `oidc_gcp`, and required for `oidc_cloudsmith` auth types.',
				},
				identity_mapping_name: {
					type: 'string',
					description:
						'The JFrog identity mapping name. Optional for `oidc_jfrog` auth type.',
				},
				namespace: {
					type: 'string',
					description:
						'The Cloudsmith organization namespace. Required when `auth_type` is `oidc_cloudsmith`.',
				},
				service_slug: {
					type: 'string',
					description:
						'The Cloudsmith service account slug. Required when `auth_type` is `oidc_cloudsmith`.',
				},
				api_host: {
					type: 'string',
					description:
						'The Cloudsmith API host. Optional for `oidc_cloudsmith` auth type. If omitted, `api.cloudsmith.io` is used by default.',
				},
				workload_identity_provider: {
					type: 'string',
					description:
						'The full resource name of the GCP Workload Identity Provider (e.g. `projects//locations/global/workloadIdentityPools//providers/`). Required when `auth_type` is `oidc_gcp`.',
				},
				service_account: {
					type: 'string',
					description:
						'The GCP service account email to impersonate. Optional for `oidc_gcp` auth type. If omitted, the federated token is used directly (direct WIF).',
				},
			},
			required: ['org', 'registry_type', 'url', 'visibility'],
		},
		output: {
			$ref: 'org-private-registry-configuration-with-selected-repositories',
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'privateRegistries.deleteOrgPrivateRegistry': () => ({
		id: 'privateRegistries.deleteOrgPrivateRegistry',
		method: 'DELETE',
		path: '/orgs/{org}/private-registries/{secret_name}',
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
	'privateRegistries.getOrgPrivateRegistry': () => ({
		id: 'privateRegistries.getOrgPrivateRegistry',
		method: 'GET',
		path: '/orgs/{org}/private-registries/{secret_name}',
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
		output: { $ref: 'org-private-registry-configuration' },
		empty: false,
		bodyAlternatives: [],
	}),
	'privateRegistries.getOrgPublicKey': () => ({
		id: 'privateRegistries.getOrgPublicKey',
		method: 'GET',
		path: '/orgs/{org}/private-registries/public-key',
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
			required: ['key_id', 'key'],
			properties: {
				key_id: { type: 'string', description: 'The identifier for the key.' },
				key: { type: 'string', description: 'The Base64 encoded public key.' },
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'privateRegistries.listOrgPrivateRegistries': () => ({
		id: 'privateRegistries.listOrgPrivateRegistries',
		method: 'GET',
		path: '/orgs/{org}/private-registries',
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
			required: ['total_count', 'configurations'],
			properties: {
				total_count: { type: 'integer' },
				configurations: {
					type: 'array',
					items: { $ref: 'org-private-registry-configuration' },
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'privateRegistries.updateOrgPrivateRegistry': () => ({
		id: 'privateRegistries.updateOrgPrivateRegistry',
		method: 'PATCH',
		path: '/orgs/{org}/private-registries/{secret_name}',
		request: 'json',
		response: 'empty',
		fields: [
			['org', 'path', 'org'],
			['secret_name', 'path', 'secret_name'],
			['registry_type', 'body', 'registry_type'],
			['url', 'body', 'url'],
			['username', 'body', 'username'],
			['replaces_base', 'body', 'replaces_base'],
			['encrypted_value', 'body', 'encrypted_value'],
			['key_id', 'body', 'key_id'],
			['visibility', 'body', 'visibility'],
			['selected_repository_ids', 'body', 'selected_repository_ids'],
			['auth_type', 'body', 'auth_type'],
			['tenant_id', 'body', 'tenant_id'],
			['client_id', 'body', 'client_id'],
			['aws_region', 'body', 'aws_region'],
			['account_id', 'body', 'account_id'],
			['role_name', 'body', 'role_name'],
			['domain', 'body', 'domain'],
			['domain_owner', 'body', 'domain_owner'],
			['jfrog_oidc_provider_name', 'body', 'jfrog_oidc_provider_name'],
			['audience', 'body', 'audience'],
			['identity_mapping_name', 'body', 'identity_mapping_name'],
			['namespace', 'body', 'namespace'],
			['service_slug', 'body', 'service_slug'],
			['api_host', 'body', 'api_host'],
			['workload_identity_provider', 'body', 'workload_identity_provider'],
			['service_account', 'body', 'service_account'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				secret_name: { type: 'string', description: 'The name of the secret.' },
				registry_type: {
					type: 'string',
					description: 'The registry type.',
					enum: [
						'maven_repository',
						'nuget_feed',
						'goproxy_server',
						'npm_registry',
						'rubygems_server',
						'cargo_registry',
						'composer_repository',
						'docker_registry',
						'git_source',
						'helm_registry',
						'hex_organization',
						'hex_repository',
						'pub_repository',
						'python_index',
						'terraform_registry',
					],
				},
				url: {
					type: 'string',
					format: 'uri',
					description: 'The URL of the private registry.',
				},
				username: {
					type: 'string',
					nullable: true,
					description:
						'The username to use when authenticating with the private registry. This field should be omitted if the private registry does not require a username for authentication.',
				},
				replaces_base: {
					type: 'boolean',
					description:
						'Whether this private registry should replace the base registry (e.g., npmjs.org for npm, rubygems.org for rubygems). When set to `true`, Dependabot will only use this registry and will not fall back to the public registry. When set to `false` (default), Dependabot will use this registry for scoped packages but may fall back to the public registry for other packages.',
				},
				encrypted_value: {
					type: 'string',
					description:
						'The value for your secret, encrypted with [LibSodium](https://libsodium.gitbook.io/doc/bindings_for_other_languages) using the public key retrieved from the [Get private registries public key for an organization](https://docs.github.com/rest/private-registries/organization-configurations#get-private-registries-public-key-for-an-organization) endpoint.',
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
						'Which type of organization repositories have access to the private registry. `selected` means only the repositories specified by `selected_repository_ids` can access the private registry.',
					enum: ['all', 'private', 'selected'],
				},
				selected_repository_ids: {
					type: 'array',
					description:
						'An array of repository IDs that can access the organization private registry. You can only provide a list of repository IDs when `visibility` is set to `selected`. This field should be omitted if `visibility` is set to `all` or `private`.',
					items: { type: 'integer' },
				},
				auth_type: {
					type: 'string',
					description:
						'The authentication type for the private registry. This field cannot be changed after creation. If provided, it must match the existing `auth_type` of the configuration. To change the authentication type, delete and recreate the configuration.',
					enum: [
						'token',
						'username_password',
						'oidc_azure',
						'oidc_aws',
						'oidc_jfrog',
						'oidc_cloudsmith',
						'oidc_gcp',
						'anonymous',
					],
				},
				tenant_id: {
					type: 'string',
					description:
						'The tenant ID of the Azure AD application. Required when `auth_type` is `oidc_azure`.',
				},
				client_id: {
					type: 'string',
					description:
						'The client ID of the Azure AD application. Required when `auth_type` is `oidc_azure`.',
				},
				aws_region: {
					type: 'string',
					description:
						'The AWS region. Required when `auth_type` is `oidc_aws`.',
				},
				account_id: {
					type: 'string',
					description:
						'The AWS account ID. Required when `auth_type` is `oidc_aws`.',
				},
				role_name: {
					type: 'string',
					description:
						'The AWS IAM role name. Required when `auth_type` is `oidc_aws`.',
				},
				domain: {
					type: 'string',
					description:
						'The CodeArtifact domain. Required when `auth_type` is `oidc_aws`.',
				},
				domain_owner: {
					type: 'string',
					description:
						'The CodeArtifact domain owner (AWS account ID). Required when `auth_type` is `oidc_aws`.',
				},
				jfrog_oidc_provider_name: {
					type: 'string',
					description:
						'The JFrog OIDC provider name. Required when `auth_type` is `oidc_jfrog`.',
				},
				audience: {
					type: 'string',
					description:
						'The OIDC audience. Optional for `oidc_aws`, `oidc_jfrog`, and `oidc_gcp`, and required for `oidc_cloudsmith` auth types.',
				},
				identity_mapping_name: {
					type: 'string',
					description:
						'The JFrog identity mapping name. Optional for `oidc_jfrog` auth type.',
				},
				namespace: {
					type: 'string',
					description:
						'The Cloudsmith organization namespace. Required when `auth_type` is `oidc_cloudsmith`.',
				},
				service_slug: {
					type: 'string',
					description:
						'The Cloudsmith service account slug. Required when `auth_type` is `oidc_cloudsmith`.',
				},
				api_host: {
					type: 'string',
					description:
						'The Cloudsmith API host. Optional for `oidc_cloudsmith` auth type. If omitted, `api.cloudsmith.io` is used by default.',
				},
				workload_identity_provider: {
					type: 'string',
					description:
						'The full resource name of the GCP Workload Identity Provider (e.g. `projects//locations/global/workloadIdentityPools//providers/`). Required when `auth_type` is `oidc_gcp`.',
				},
				service_account: {
					type: 'string',
					description:
						'The GCP service account email to impersonate. Optional for `oidc_gcp` auth type. If omitted, the federated token is used directly (direct WIF).',
				},
			},
			required: ['org', 'secret_name'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'projects.addFieldForOrg': () => ({
		id: 'projects.addFieldForOrg',
		method: 'POST',
		path: '/orgs/{org}/projectsV2/{project_number}/fields',
		request: 'json',
		response: 'json',
		fields: [
			['project_number', 'path', 'project_number'],
			['org', 'path', 'org'],
			['issue_field_id', 'body', 'issue_field_id'],
			['name', 'body', 'name'],
			['data_type', 'body', 'data_type'],
			['single_select_options', 'body', 'single_select_options'],
			['iteration_configuration', 'body', 'iteration_configuration'],
		],
		input: {
			type: 'object',
			properties: {
				project_number: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: "The project's number.",
				},
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				issue_field_id: {
					type: 'integer',
					description: 'The ID of the IssueField to create the field for.',
				},
				name: { type: 'string', description: 'The name of the field.' },
				data_type: {
					anyOf: [
						{
							type: 'string',
							description: "The field's data type.",
							enum: ['text', 'number', 'date'],
						},
						{
							type: 'string',
							description: "The field's data type.",
							enum: ['single_select'],
						},
						{
							type: 'string',
							description: "The field's data type.",
							enum: ['iteration'],
						},
					],
				},
				single_select_options: {
					type: 'array',
					description:
						'The options available for single select fields. At least one option must be provided when creating a single select field.',
					items: { $ref: 'projects-v2-field-single-select-option' },
				},
				iteration_configuration: {
					$ref: 'projects-v2-field-iteration-configuration',
				},
			},
			required: ['org', 'project_number'],
		},
		output: { $ref: 'projects-v2-field' },
		empty: false,
		bodyAlternatives: [],
	}),
	'projects.addFieldForUser': () => ({
		id: 'projects.addFieldForUser',
		method: 'POST',
		path: '/users/{username}/projectsV2/{project_number}/fields',
		request: 'json',
		response: 'json',
		fields: [
			['username', 'path', 'username'],
			['project_number', 'path', 'project_number'],
			['name', 'body', 'name'],
			['data_type', 'body', 'data_type'],
			['single_select_options', 'body', 'single_select_options'],
			['iteration_configuration', 'body', 'iteration_configuration'],
		],
		input: {
			type: 'object',
			properties: {
				username: {
					type: 'string',
					description: 'The handle for the GitHub user account.',
				},
				project_number: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: "The project's number.",
				},
				name: { type: 'string', description: 'The name of the field.' },
				data_type: {
					anyOf: [
						{
							type: 'string',
							description: "The field's data type.",
							enum: ['text', 'number', 'date'],
						},
						{
							type: 'string',
							description: "The field's data type.",
							enum: ['single_select'],
						},
						{
							type: 'string',
							description: "The field's data type.",
							enum: ['iteration'],
						},
					],
				},
				single_select_options: {
					type: 'array',
					description:
						'The options available for single select fields. At least one option must be provided when creating a single select field.',
					items: { $ref: 'projects-v2-field-single-select-option' },
				},
				iteration_configuration: {
					$ref: 'projects-v2-field-iteration-configuration',
				},
			},
			required: ['data_type', 'name', 'project_number', 'username'],
		},
		output: { $ref: 'projects-v2-field' },
		empty: false,
		bodyAlternatives: [],
	}),
	'projects.addItemForOrg': () => ({
		id: 'projects.addItemForOrg',
		method: 'POST',
		path: '/orgs/{org}/projectsV2/{project_number}/items',
		request: 'json',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['project_number', 'path', 'project_number'],
			['type', 'body', 'type'],
			['id', 'body', 'id'],
			['owner', 'body', 'owner'],
			['repo', 'body', 'repo'],
			['number', 'body', 'number'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				project_number: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: "The project's number.",
				},
				type: {
					type: 'string',
					description:
						'The type of item to add to the project. Must be either Issue or PullRequest.',
					enum: ['Issue', 'PullRequest'],
				},
				id: {
					type: 'integer',
					description:
						'The unique identifier of the issue or pull request to add to the project.',
				},
				owner: { type: 'string', description: 'The repository owner login.' },
				repo: { type: 'string', description: 'The repository name.' },
				number: {
					type: 'integer',
					description: 'The issue or pull request number.',
				},
			},
			required: ['org', 'project_number', 'type'],
		},
		output: { $ref: 'projects-v2-item-simple' },
		empty: false,
		bodyAlternatives: [['id'], ['owner', 'repo', 'number']],
	}),
	'projects.addItemForUser': () => ({
		id: 'projects.addItemForUser',
		method: 'POST',
		path: '/users/{username}/projectsV2/{project_number}/items',
		request: 'json',
		response: 'json',
		fields: [
			['username', 'path', 'username'],
			['project_number', 'path', 'project_number'],
			['type', 'body', 'type'],
			['id', 'body', 'id'],
			['owner', 'body', 'owner'],
			['repo', 'body', 'repo'],
			['number', 'body', 'number'],
		],
		input: {
			type: 'object',
			properties: {
				username: {
					type: 'string',
					description: 'The handle for the GitHub user account.',
				},
				project_number: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: "The project's number.",
				},
				type: {
					type: 'string',
					description:
						'The type of item to add to the project. Must be either Issue or PullRequest.',
					enum: ['Issue', 'PullRequest'],
				},
				id: {
					type: 'integer',
					description:
						'The unique identifier of the issue or pull request to add to the project.',
				},
				owner: { type: 'string', description: 'The repository owner login.' },
				repo: { type: 'string', description: 'The repository name.' },
				number: {
					type: 'integer',
					description: 'The issue or pull request number.',
				},
			},
			required: ['project_number', 'type', 'username'],
		},
		output: { $ref: 'projects-v2-item-simple' },
		empty: false,
		bodyAlternatives: [['id'], ['owner', 'repo', 'number']],
	}),
	'projects.createDraftItemForAuthenticatedUser': () => ({
		id: 'projects.createDraftItemForAuthenticatedUser',
		method: 'POST',
		path: '/user/{user_id}/projectsV2/{project_number}/drafts',
		request: 'json',
		response: 'json',
		fields: [
			['user_id', 'path', 'user_id'],
			['project_number', 'path', 'project_number'],
			['title', 'body', 'title'],
			['body', 'body', 'body'],
		],
		input: {
			type: 'object',
			properties: {
				user_id: {
					type: 'string',
					description: 'The unique identifier of the user.',
				},
				project_number: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: "The project's number.",
				},
				title: {
					type: 'string',
					description:
						'The title of the draft issue item to create in the project.',
				},
				body: {
					type: 'string',
					description:
						'The body content of the draft issue item to create in the project.',
				},
			},
			required: ['project_number', 'title', 'user_id'],
		},
		output: { $ref: 'projects-v2-item-simple' },
		empty: false,
		bodyAlternatives: [],
	}),
	'projects.createDraftItemForOrg': () => ({
		id: 'projects.createDraftItemForOrg',
		method: 'POST',
		path: '/orgs/{org}/projectsV2/{project_number}/drafts',
		request: 'json',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['project_number', 'path', 'project_number'],
			['title', 'body', 'title'],
			['body', 'body', 'body'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				project_number: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: "The project's number.",
				},
				title: {
					type: 'string',
					description:
						'The title of the draft issue item to create in the project.',
				},
				body: {
					type: 'string',
					description:
						'The body content of the draft issue item to create in the project.',
				},
			},
			required: ['org', 'project_number', 'title'],
		},
		output: { $ref: 'projects-v2-item-simple' },
		empty: false,
		bodyAlternatives: [],
	}),
	'projects.createViewForOrg': () => ({
		id: 'projects.createViewForOrg',
		method: 'POST',
		path: '/orgs/{org}/projectsV2/{project_number}/views',
		request: 'json',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['project_number', 'path', 'project_number'],
			['name', 'body', 'name'],
			['layout', 'body', 'layout'],
			['filter', 'body', 'filter'],
			['visible_fields', 'body', 'visible_fields'],
			['sort_by', 'body', 'sort_by'],
			['group_by', 'body', 'group_by'],
			['vertical_group_by', 'body', 'vertical_group_by'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				project_number: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: "The project's number.",
				},
				name: { type: 'string', description: 'The name of the view.' },
				layout: {
					type: 'string',
					description: 'The layout of the view.',
					enum: ['table', 'board', 'roadmap'],
				},
				filter: {
					type: 'string',
					description:
						'The filter query for the view. See [Filtering projects](https://docs.github.com/issues/planning-and-tracking-with-projects/customizing-views-in-your-project/filtering-projects) for more information.',
				},
				visible_fields: {
					type: 'array',
					description:
						'`visible_fields` is not applicable to `roadmap` layout views. For `table` and `board` layouts, this represents the field IDs that should be visible in the view. If not provided, the default visible fields will be used.',
					items: { type: 'integer' },
				},
				sort_by: {
					type: 'array',
					description:
						'Sorting configuration for the view. Each element is a two-element array of `[field_id, direction]` where `direction` is `"asc"` or `"desc"`. Supports multiple sort criteria applied in order.',
					items: {
						type: 'array',
						minItems: 2,
						maxItems: 2,
						items: { oneOf: [{ type: 'integer' }, { type: 'string' }] },
					},
				},
				group_by: {
					type: 'array',
					description:
						'The field IDs to group items by (horizontal grouping). Supports a single field. The field must support grouping; fields such as `Title`, `Reviewers`, `Linked pull requests`, `Sub-issues progress`, `Tracked by`, and `Tracks` cannot be grouped on.',
					maxItems: 1,
					items: { type: 'integer' },
				},
				vertical_group_by: {
					type: 'array',
					description:
						'The field IDs to use as columns in `board` layout (vertical grouping). Supports a single field. The field must support grouping; fields such as `Title`, `Reviewers`, `Linked pull requests`, `Sub-issues progress`, `Tracked by`, and `Tracks` cannot be grouped on.',
					maxItems: 1,
					items: { type: 'integer' },
				},
			},
			required: ['layout', 'name', 'org', 'project_number'],
		},
		output: { $ref: 'projects-v2-view' },
		empty: false,
		bodyAlternatives: [],
	}),
	'projects.createViewForUser': () => ({
		id: 'projects.createViewForUser',
		method: 'POST',
		path: '/users/{user_id}/projectsV2/{project_number}/views',
		request: 'json',
		response: 'json',
		fields: [
			['user_id', 'path', 'user_id'],
			['project_number', 'path', 'project_number'],
			['name', 'body', 'name'],
			['layout', 'body', 'layout'],
			['filter', 'body', 'filter'],
			['visible_fields', 'body', 'visible_fields'],
			['sort_by', 'body', 'sort_by'],
			['group_by', 'body', 'group_by'],
			['vertical_group_by', 'body', 'vertical_group_by'],
		],
		input: {
			type: 'object',
			properties: {
				user_id: {
					type: 'string',
					description: 'The unique identifier of the user.',
				},
				project_number: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: "The project's number.",
				},
				name: { type: 'string', description: 'The name of the view.' },
				layout: {
					type: 'string',
					description: 'The layout of the view.',
					enum: ['table', 'board', 'roadmap'],
				},
				filter: {
					type: 'string',
					description:
						'The filter query for the view. See [Filtering projects](https://docs.github.com/issues/planning-and-tracking-with-projects/customizing-views-in-your-project/filtering-projects) for more information.',
				},
				visible_fields: {
					type: 'array',
					description:
						'`visible_fields` is not applicable to `roadmap` layout views. For `table` and `board` layouts, this represents the field IDs that should be visible in the view. If not provided, the default visible fields will be used.',
					items: { type: 'integer' },
				},
				sort_by: {
					type: 'array',
					description:
						'Sorting configuration for the view. Each element is a two-element array of `[field_id, direction]` where `direction` is `"asc"` or `"desc"`. Supports multiple sort criteria applied in order.',
					items: {
						type: 'array',
						minItems: 2,
						maxItems: 2,
						items: { oneOf: [{ type: 'integer' }, { type: 'string' }] },
					},
				},
				group_by: {
					type: 'array',
					description:
						'The field IDs to group items by (horizontal grouping). Supports a single field. The field must support grouping; fields such as `Title`, `Reviewers`, `Linked pull requests`, `Sub-issues progress`, `Tracked by`, and `Tracks` cannot be grouped on.',
					maxItems: 1,
					items: { type: 'integer' },
				},
				vertical_group_by: {
					type: 'array',
					description:
						'The field IDs to use as columns in `board` layout (vertical grouping). Supports a single field. The field must support grouping; fields such as `Title`, `Reviewers`, `Linked pull requests`, `Sub-issues progress`, `Tracked by`, and `Tracks` cannot be grouped on.',
					maxItems: 1,
					items: { type: 'integer' },
				},
			},
			required: ['layout', 'name', 'project_number', 'user_id'],
		},
		output: { $ref: 'projects-v2-view' },
		empty: false,
		bodyAlternatives: [],
	}),
	'projects.deleteItemForOrg': () => ({
		id: 'projects.deleteItemForOrg',
		method: 'DELETE',
		path: '/orgs/{org}/projectsV2/{project_number}/items/{item_id}',
		request: 'none',
		response: 'empty',
		fields: [
			['project_number', 'path', 'project_number'],
			['org', 'path', 'org'],
			['item_id', 'path', 'item_id'],
		],
		input: {
			type: 'object',
			properties: {
				project_number: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: "The project's number.",
				},
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				item_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the project item.',
				},
			},
			required: ['item_id', 'org', 'project_number'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'projects.deleteItemForUser': () => ({
		id: 'projects.deleteItemForUser',
		method: 'DELETE',
		path: '/users/{username}/projectsV2/{project_number}/items/{item_id}',
		request: 'none',
		response: 'empty',
		fields: [
			['project_number', 'path', 'project_number'],
			['username', 'path', 'username'],
			['item_id', 'path', 'item_id'],
		],
		input: {
			type: 'object',
			properties: {
				project_number: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: "The project's number.",
				},
				username: {
					type: 'string',
					description: 'The handle for the GitHub user account.',
				},
				item_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the project item.',
				},
			},
			required: ['item_id', 'project_number', 'username'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'projects.getFieldForOrg': () => ({
		id: 'projects.getFieldForOrg',
		method: 'GET',
		path: '/orgs/{org}/projectsV2/{project_number}/fields/{field_id}',
		request: 'none',
		response: 'json',
		fields: [
			['project_number', 'path', 'project_number'],
			['field_id', 'path', 'field_id'],
			['org', 'path', 'org'],
		],
		input: {
			type: 'object',
			properties: {
				project_number: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: "The project's number.",
				},
				field_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the field.',
				},
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
			},
			required: ['field_id', 'org', 'project_number'],
		},
		output: { $ref: 'projects-v2-field' },
		empty: false,
		bodyAlternatives: [],
	}),
	'projects.getFieldForUser': () => ({
		id: 'projects.getFieldForUser',
		method: 'GET',
		path: '/users/{username}/projectsV2/{project_number}/fields/{field_id}',
		request: 'none',
		response: 'json',
		fields: [
			['project_number', 'path', 'project_number'],
			['field_id', 'path', 'field_id'],
			['username', 'path', 'username'],
		],
		input: {
			type: 'object',
			properties: {
				project_number: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: "The project's number.",
				},
				field_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the field.',
				},
				username: {
					type: 'string',
					description: 'The handle for the GitHub user account.',
				},
			},
			required: ['field_id', 'project_number', 'username'],
		},
		output: { $ref: 'projects-v2-field' },
		empty: false,
		bodyAlternatives: [],
	}),
	'projects.getForOrg': () => ({
		id: 'projects.getForOrg',
		method: 'GET',
		path: '/orgs/{org}/projectsV2/{project_number}',
		request: 'none',
		response: 'json',
		fields: [
			['project_number', 'path', 'project_number'],
			['org', 'path', 'org'],
		],
		input: {
			type: 'object',
			properties: {
				project_number: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: "The project's number.",
				},
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
			},
			required: ['org', 'project_number'],
		},
		output: { $ref: 'projects-v2' },
		empty: false,
		bodyAlternatives: [],
	}),
	'projects.getForUser': () => ({
		id: 'projects.getForUser',
		method: 'GET',
		path: '/users/{username}/projectsV2/{project_number}',
		request: 'none',
		response: 'json',
		fields: [
			['project_number', 'path', 'project_number'],
			['username', 'path', 'username'],
		],
		input: {
			type: 'object',
			properties: {
				project_number: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: "The project's number.",
				},
				username: {
					type: 'string',
					description: 'The handle for the GitHub user account.',
				},
			},
			required: ['project_number', 'username'],
		},
		output: { $ref: 'projects-v2' },
		empty: false,
		bodyAlternatives: [],
	}),
	'projects.getOrgItem': () => ({
		id: 'projects.getOrgItem',
		method: 'GET',
		path: '/orgs/{org}/projectsV2/{project_number}/items/{item_id}',
		request: 'none',
		response: 'json',
		fields: [
			['project_number', 'path', 'project_number'],
			['org', 'path', 'org'],
			['item_id', 'path', 'item_id'],
			['fields', 'query', 'fields'],
		],
		input: {
			type: 'object',
			properties: {
				project_number: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: "The project's number.",
				},
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				item_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the project item.',
				},
				fields: {
					oneOf: [
						{ type: 'string' },
						{ type: 'array', maxItems: 50, items: { type: 'string' } },
					],
					description:
						'Limit results to specific fields, by their IDs. If not specified, the title field will be returned. Example: fields[]=123&fields[]=456&fields[]=789 or fields=123,456,789',
				},
			},
			required: ['item_id', 'org', 'project_number'],
		},
		output: { $ref: 'projects-v2-item-with-content' },
		empty: false,
		bodyAlternatives: [],
	}),
	'projects.getUserItem': () => ({
		id: 'projects.getUserItem',
		method: 'GET',
		path: '/users/{username}/projectsV2/{project_number}/items/{item_id}',
		request: 'none',
		response: 'json',
		fields: [
			['project_number', 'path', 'project_number'],
			['username', 'path', 'username'],
			['item_id', 'path', 'item_id'],
			['fields', 'query', 'fields'],
		],
		input: {
			type: 'object',
			properties: {
				project_number: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: "The project's number.",
				},
				username: {
					type: 'string',
					description: 'The handle for the GitHub user account.',
				},
				item_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the project item.',
				},
				fields: {
					oneOf: [
						{ type: 'string' },
						{ type: 'array', maxItems: 50, items: { type: 'string' } },
					],
					description:
						'Limit results to specific fields, by their IDs. If not specified, the title field will be returned. Example: fields[]=123&fields[]=456&fields[]=789 or fields=123,456,789',
				},
			},
			required: ['item_id', 'project_number', 'username'],
		},
		output: { $ref: 'projects-v2-item-with-content' },
		empty: false,
		bodyAlternatives: [],
	}),
	'projects.listFieldsForOrg': () => ({
		id: 'projects.listFieldsForOrg',
		method: 'GET',
		path: '/orgs/{org}/projectsV2/{project_number}/fields',
		request: 'none',
		response: 'json',
		fields: [
			['project_number', 'path', 'project_number'],
			['org', 'path', 'org'],
			['per_page', 'query', 'per_page'],
			['before', 'query', 'before'],
			['after', 'query', 'after'],
		],
		input: {
			type: 'object',
			properties: {
				project_number: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: "The project's number.",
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
			required: ['org', 'project_number'],
		},
		output: { type: 'array', items: { $ref: 'projects-v2-field' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'projects.listFieldsForUser': () => ({
		id: 'projects.listFieldsForUser',
		method: 'GET',
		path: '/users/{username}/projectsV2/{project_number}/fields',
		request: 'none',
		response: 'json',
		fields: [
			['project_number', 'path', 'project_number'],
			['username', 'path', 'username'],
			['per_page', 'query', 'per_page'],
			['before', 'query', 'before'],
			['after', 'query', 'after'],
		],
		input: {
			type: 'object',
			properties: {
				project_number: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: "The project's number.",
				},
				username: {
					type: 'string',
					description: 'The handle for the GitHub user account.',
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
			required: ['project_number', 'username'],
		},
		output: { type: 'array', items: { $ref: 'projects-v2-field' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'projects.listForOrg': () => ({
		id: 'projects.listForOrg',
		method: 'GET',
		path: '/orgs/{org}/projectsV2',
		request: 'none',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['q', 'query', 'q'],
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
				q: {
					type: 'string',
					description: 'Limit results to projects of the specified type.',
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
		output: { type: 'array', items: { $ref: 'projects-v2' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'projects.listForUser': () => ({
		id: 'projects.listForUser',
		method: 'GET',
		path: '/users/{username}/projectsV2',
		request: 'none',
		response: 'json',
		fields: [
			['username', 'path', 'username'],
			['q', 'query', 'q'],
			['before', 'query', 'before'],
			['after', 'query', 'after'],
			['per_page', 'query', 'per_page'],
		],
		input: {
			type: 'object',
			properties: {
				username: {
					type: 'string',
					description: 'The handle for the GitHub user account.',
				},
				q: {
					type: 'string',
					description: 'Limit results to projects of the specified type.',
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
			required: ['username'],
		},
		output: { type: 'array', items: { $ref: 'projects-v2' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'projects.listItemsForOrg': () => ({
		id: 'projects.listItemsForOrg',
		method: 'GET',
		path: '/orgs/{org}/projectsV2/{project_number}/items',
		request: 'none',
		response: 'json',
		fields: [
			['project_number', 'path', 'project_number'],
			['org', 'path', 'org'],
			['q', 'query', 'q'],
			['fields', 'query', 'fields'],
			['before', 'query', 'before'],
			['after', 'query', 'after'],
			['per_page', 'query', 'per_page'],
		],
		input: {
			type: 'object',
			properties: {
				project_number: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: "The project's number.",
				},
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				q: {
					type: 'string',
					description:
						'Search query to filter items, see [Filtering projects](https://docs.github.com/issues/planning-and-tracking-with-projects/customizing-views-in-your-project/filtering-projects) for more information.',
				},
				fields: {
					oneOf: [
						{ type: 'string' },
						{ type: 'array', maxItems: 50, items: { type: 'string' } },
					],
					description:
						'Limit results to specific fields, by their IDs. If not specified, the title field will be returned. Example: `fields[]=123&fields[]=456&fields[]=789` or `fields=123,456,789`',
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
			required: ['org', 'project_number'],
		},
		output: { type: 'array', items: { $ref: 'projects-v2-item-with-content' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'projects.listItemsForUser': () => ({
		id: 'projects.listItemsForUser',
		method: 'GET',
		path: '/users/{username}/projectsV2/{project_number}/items',
		request: 'none',
		response: 'json',
		fields: [
			['project_number', 'path', 'project_number'],
			['username', 'path', 'username'],
			['before', 'query', 'before'],
			['after', 'query', 'after'],
			['per_page', 'query', 'per_page'],
			['q', 'query', 'q'],
			['fields', 'query', 'fields'],
		],
		input: {
			type: 'object',
			properties: {
				project_number: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: "The project's number.",
				},
				username: {
					type: 'string',
					description: 'The handle for the GitHub user account.',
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
				q: {
					type: 'string',
					description:
						'Search query to filter items, see [Filtering projects](https://docs.github.com/issues/planning-and-tracking-with-projects/customizing-views-in-your-project/filtering-projects) for more information.',
				},
				fields: {
					oneOf: [
						{ type: 'string' },
						{ type: 'array', maxItems: 50, items: { type: 'string' } },
					],
					description:
						'Limit results to specific fields, by their IDs. If not specified, the title field will be returned. Example: `fields[]=123&fields[]=456&fields[]=789` or `fields=123,456,789`',
				},
			},
			required: ['project_number', 'username'],
		},
		output: { type: 'array', items: { $ref: 'projects-v2-item-with-content' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'projects.listViewItemsForOrg': () => ({
		id: 'projects.listViewItemsForOrg',
		method: 'GET',
		path: '/orgs/{org}/projectsV2/{project_number}/views/{view_number}/items',
		request: 'none',
		response: 'json',
		fields: [
			['project_number', 'path', 'project_number'],
			['org', 'path', 'org'],
			['view_number', 'path', 'view_number'],
			['fields', 'query', 'fields'],
			['before', 'query', 'before'],
			['after', 'query', 'after'],
			['per_page', 'query', 'per_page'],
		],
		input: {
			type: 'object',
			properties: {
				project_number: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: "The project's number.",
				},
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				view_number: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The number that identifies the project view.',
				},
				fields: {
					oneOf: [
						{ type: 'string' },
						{ type: 'array', maxItems: 50, items: { type: 'string' } },
					],
					description:
						'Limit results to specific fields, by their IDs. If not specified, the title field will be returned. Example: `fields[]=123&fields[]=456&fields[]=789` or `fields=123,456,789`',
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
			required: ['org', 'project_number', 'view_number'],
		},
		output: { type: 'array', items: { $ref: 'projects-v2-item-with-content' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'projects.listViewItemsForUser': () => ({
		id: 'projects.listViewItemsForUser',
		method: 'GET',
		path: '/users/{username}/projectsV2/{project_number}/views/{view_number}/items',
		request: 'none',
		response: 'json',
		fields: [
			['project_number', 'path', 'project_number'],
			['username', 'path', 'username'],
			['view_number', 'path', 'view_number'],
			['fields', 'query', 'fields'],
			['before', 'query', 'before'],
			['after', 'query', 'after'],
			['per_page', 'query', 'per_page'],
		],
		input: {
			type: 'object',
			properties: {
				project_number: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: "The project's number.",
				},
				username: {
					type: 'string',
					description: 'The handle for the GitHub user account.',
				},
				view_number: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The number that identifies the project view.',
				},
				fields: {
					oneOf: [
						{ type: 'string' },
						{ type: 'array', maxItems: 50, items: { type: 'string' } },
					],
					description:
						'Limit results to specific fields, by their IDs. If not specified, the title field will be returned. Example: `fields[]=123&fields[]=456&fields[]=789` or `fields=123,456,789`',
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
			required: ['project_number', 'username', 'view_number'],
		},
		output: { type: 'array', items: { $ref: 'projects-v2-item-with-content' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'projects.updateItemForOrg': () => ({
		id: 'projects.updateItemForOrg',
		method: 'PATCH',
		path: '/orgs/{org}/projectsV2/{project_number}/items/{item_id}',
		request: 'json',
		response: 'json',
		fields: [
			['project_number', 'path', 'project_number'],
			['org', 'path', 'org'],
			['item_id', 'path', 'item_id'],
			['fields', 'body', 'fields'],
		],
		input: {
			type: 'object',
			properties: {
				project_number: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: "The project's number.",
				},
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				item_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the project item.',
				},
				fields: {
					type: 'array',
					description: 'A list of field updates to apply.',
					items: {
						type: 'object',
						required: ['id', 'value'],
						properties: {
							id: {
								type: 'integer',
								description: 'The ID of the project field to update.',
							},
							value: {
								nullable: true,
								description:
									'The new value for the field: - For text, number, and date fields, provide the new value directly. - For single select and iteration fields, provide the ID of the option or iteration. - To clear the field, set this to null.',
								oneOf: [{ type: 'string' }, { type: 'number' }],
							},
						},
					},
				},
			},
			required: ['fields', 'item_id', 'org', 'project_number'],
		},
		output: { $ref: 'projects-v2-item-with-content' },
		empty: false,
		bodyAlternatives: [],
	}),
	'projects.updateItemForUser': () => ({
		id: 'projects.updateItemForUser',
		method: 'PATCH',
		path: '/users/{username}/projectsV2/{project_number}/items/{item_id}',
		request: 'json',
		response: 'json',
		fields: [
			['project_number', 'path', 'project_number'],
			['username', 'path', 'username'],
			['item_id', 'path', 'item_id'],
			['fields', 'body', 'fields'],
		],
		input: {
			type: 'object',
			properties: {
				project_number: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: "The project's number.",
				},
				username: {
					type: 'string',
					description: 'The handle for the GitHub user account.',
				},
				item_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the project item.',
				},
				fields: {
					type: 'array',
					description: 'A list of field updates to apply.',
					items: {
						type: 'object',
						required: ['id', 'value'],
						properties: {
							id: {
								type: 'integer',
								description: 'The ID of the project field to update.',
							},
							value: {
								nullable: true,
								description:
									'The new value for the field: - For text, number, and date fields, provide the new value directly. - For single select and iteration fields, provide the ID of the option or iteration. - To clear the field, set this to null.',
								oneOf: [{ type: 'string' }, { type: 'number' }],
							},
						},
					},
				},
			},
			required: ['fields', 'item_id', 'project_number', 'username'],
		},
		output: { $ref: 'projects-v2-item-with-content' },
		empty: false,
		bodyAlternatives: [],
	}),
	'pullRequestStacks.add': () => ({
		id: 'pullRequestStacks.add',
		method: 'POST',
		path: '/repos/{owner}/{repo}/stacks/{stack_number}/add',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['stack_number', 'path', 'stack_number'],
			['pull_requests', 'body', 'pull_requests'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository without the `.git` extension. The name is not case sensitive.',
				},
				stack_number: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The number that identifies the pull request stack.',
				},
				pull_requests: {
					type: 'array',
					description:
						'An ordered list of pull request numbers to append to the stack, from the current top upward.',
					minItems: 1,
					maxItems: 100,
					items: { type: 'integer' },
				},
			},
			required: ['owner', 'pull_requests', 'repo', 'stack_number'],
		},
		output: {
			type: 'object',
			required: [
				'id',
				'number',
				'node_id',
				'url',
				'base',
				'open',
				'created_at',
				'pull_requests',
			],
			properties: {
				id: { type: 'integer' },
				number: { type: 'integer' },
				node_id: { type: 'string' },
				url: { type: 'string', format: 'uri' },
				base: {
					type: 'object',
					required: ['ref'],
					properties: { ref: { type: 'string' } },
				},
				open: {
					type: 'boolean',
					description:
						'Whether the stack has any open pull request. False when all pull requests are merged or closed.',
				},
				created_at: { type: 'string', format: 'date-time' },
				pull_requests: {
					type: 'array',
					items: { $ref: 'pull-request-stack-pull-request' },
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'pullRequestStacks.create': () => ({
		id: 'pullRequestStacks.create',
		method: 'POST',
		path: '/repos/{owner}/{repo}/stacks',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['pull_requests', 'body', 'pull_requests'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository without the `.git` extension. The name is not case sensitive.',
				},
				pull_requests: {
					type: 'array',
					description:
						'An ordered list of pull request numbers forming the stack from bottom to top.',
					minItems: 2,
					maxItems: 100,
					items: { type: 'integer' },
				},
			},
			required: ['owner', 'pull_requests', 'repo'],
		},
		output: {
			type: 'object',
			required: [
				'id',
				'number',
				'node_id',
				'url',
				'base',
				'open',
				'created_at',
				'pull_requests',
			],
			properties: {
				id: { type: 'integer' },
				number: { type: 'integer' },
				node_id: { type: 'string' },
				url: { type: 'string', format: 'uri' },
				base: {
					type: 'object',
					required: ['ref'],
					properties: { ref: { type: 'string' } },
				},
				open: {
					type: 'boolean',
					description:
						'Whether the stack has any open pull request. False when all pull requests are merged or closed.',
				},
				created_at: { type: 'string', format: 'date-time' },
				pull_requests: {
					type: 'array',
					items: { $ref: 'pull-request-stack-pull-request' },
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'pullRequestStacks.get': () => ({
		id: 'pullRequestStacks.get',
		method: 'GET',
		path: '/repos/{owner}/{repo}/stacks/{stack_number}',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['stack_number', 'path', 'stack_number'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository without the `.git` extension. The name is not case sensitive.',
				},
				stack_number: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The number that identifies the pull request stack.',
				},
			},
			required: ['owner', 'repo', 'stack_number'],
		},
		output: {
			type: 'object',
			required: [
				'id',
				'number',
				'node_id',
				'url',
				'base',
				'open',
				'created_at',
				'pull_requests',
			],
			properties: {
				id: { type: 'integer' },
				number: { type: 'integer' },
				node_id: { type: 'string' },
				url: { type: 'string', format: 'uri' },
				base: {
					type: 'object',
					required: ['ref'],
					properties: { ref: { type: 'string' } },
				},
				open: {
					type: 'boolean',
					description:
						'Whether the stack has any open pull request. False when all pull requests are merged or closed.',
				},
				created_at: { type: 'string', format: 'date-time' },
				pull_requests: {
					type: 'array',
					items: { $ref: 'pull-request-stack-pull-request' },
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'pullRequestStacks.list': () => ({
		id: 'pullRequestStacks.list',
		method: 'GET',
		path: '/repos/{owner}/{repo}/stacks',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['pull_request', 'query', 'pull_request'],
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
				pull_request: {
					type: 'integer',
					description:
						'Filter to the stack containing this repository pull request number.',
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
		output: { type: 'array', items: { $ref: 'pull-request-stack-minimal' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'pullRequestStacks.unstack': () => ({
		id: 'pullRequestStacks.unstack',
		method: 'POST',
		path: '/repos/{owner}/{repo}/stacks/{stack_number}/unstack',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['stack_number', 'path', 'stack_number'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository without the `.git` extension. The name is not case sensitive.',
				},
				stack_number: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The number that identifies the pull request stack.',
				},
			},
			required: ['owner', 'repo', 'stack_number'],
		},
		output: {
			type: 'object',
			required: [
				'id',
				'number',
				'node_id',
				'url',
				'base',
				'open',
				'created_at',
				'pull_requests',
			],
			properties: {
				id: { type: 'integer' },
				number: { type: 'integer' },
				node_id: { type: 'string' },
				url: { type: 'string', format: 'uri' },
				base: {
					type: 'object',
					required: ['ref'],
					properties: { ref: { type: 'string' } },
				},
				open: {
					type: 'boolean',
					description:
						'Whether the stack has any open pull request. False when all pull requests are merged or closed.',
				},
				created_at: { type: 'string', format: 'date-time' },
				pull_requests: {
					type: 'array',
					items: { $ref: 'pull-request-stack-pull-request' },
				},
			},
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'pullRequests.checkIfMerged': () => ({
		id: 'pullRequests.checkIfMerged',
		method: 'GET',
		path: '/repos/{owner}/{repo}/pulls/{pull_number}/merge',
		request: 'none',
		response: 'boolean',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['pull_number', 'path', 'pull_number'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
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
			},
			required: ['owner', 'pull_number', 'repo'],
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
	'pullRequests.create': () => ({
		id: 'pullRequests.create',
		method: 'POST',
		path: '/repos/{owner}/{repo}/pulls',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['title', 'body', 'title'],
			['head', 'body', 'head'],
			['head_repo', 'body', 'head_repo'],
			['base', 'body', 'base'],
			['body', 'body', 'body'],
			['maintainer_can_modify', 'body', 'maintainer_can_modify'],
			['draft', 'body', 'draft'],
			['issue', 'body', 'issue'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository without the `.git` extension. The name is not case sensitive.',
				},
				title: {
					type: 'string',
					description:
						'The title of the new pull request. Required unless `issue` is specified.',
				},
				head: {
					type: 'string',
					description:
						'The name of the branch where your changes are implemented. For cross-repository pull requests in the same network, namespace `head` with a user like this: `username:branch`.',
				},
				head_repo: {
					type: 'string',
					format: 'repo.nwo',
					description:
						'The name of the repository where the changes in the pull request were made. This field is required for cross-repository pull requests if both repositories are owned by the same organization.',
				},
				base: {
					type: 'string',
					description:
						'The name of the branch you want the changes pulled into. This should be an existing branch on the current repository. You cannot submit a pull request to one repository that requests a merge to a base of another repository.',
				},
				body: {
					type: 'string',
					description: 'The contents of the pull request.',
				},
				maintainer_can_modify: {
					type: 'boolean',
					description:
						'Indicates whether [maintainers can modify](https://docs.github.com/articles/allowing-changes-to-a-pull-request-branch-created-from-a-fork/) the pull request.',
				},
				draft: {
					type: 'boolean',
					description:
						'Indicates whether the pull request is a draft. See "[Draft Pull Requests](https://docs.github.com/articles/about-pull-requests#draft-pull-requests)" in the GitHub Help documentation to learn more.',
				},
				issue: {
					type: 'integer',
					format: 'int64',
					description:
						'An issue in the repository to convert to a pull request. The issue title, body, and comments will become the title, body, and comments on the new pull request. Required unless `title` is specified.',
				},
			},
			required: ['base', 'head', 'owner', 'repo'],
		},
		output: { $ref: 'pull-request' },
		empty: false,
		bodyAlternatives: [],
	}),
	'pullRequests.createReplyForReviewComment': () => ({
		id: 'pullRequests.createReplyForReviewComment',
		method: 'POST',
		path: '/repos/{owner}/{repo}/pulls/{pull_number}/comments/{comment_id}/replies',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['pull_number', 'path', 'pull_number'],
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
				pull_number: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The number that identifies the pull request.',
				},
				comment_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the comment.',
				},
				body: {
					type: 'string',
					description: 'The text of the review comment.',
				},
			},
			required: ['body', 'comment_id', 'owner', 'pull_number', 'repo'],
		},
		output: { $ref: 'pull-request-review-comment' },
		empty: false,
		bodyAlternatives: [],
	}),
	'pullRequests.createReviewComment': () => ({
		id: 'pullRequests.createReviewComment',
		method: 'POST',
		path: '/repos/{owner}/{repo}/pulls/{pull_number}/comments',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['pull_number', 'path', 'pull_number'],
			['body', 'body', 'body'],
			['commit_id', 'body', 'commit_id'],
			['path', 'body', 'path'],
			['position', 'body', 'position'],
			['side', 'body', 'side'],
			['line', 'body', 'line'],
			['start_line', 'body', 'start_line'],
			['start_side', 'body', 'start_side'],
			['in_reply_to', 'body', 'in_reply_to'],
			['subject_type', 'body', 'subject_type'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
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
				body: {
					type: 'string',
					description: 'The text of the review comment.',
				},
				commit_id: {
					type: 'string',
					description:
						'The SHA of the commit needing a comment. Not using the latest commit SHA may render your comment outdated if a subsequent commit modifies the line you specify as the `position`.',
				},
				path: {
					type: 'string',
					description:
						'The relative path to the file that necessitates a comment.',
				},
				position: {
					type: 'integer',
					description:
						'**This parameter is closing down. Use `line` instead**. The position in the diff where you want to add a review comment. Note this value is not the same as the line number in the file. The position value equals the number of lines down from the first "@@" hunk header in the file you want to add a comment. The line just below the "@@" line is position 1, the next line is position 2, and so on. The position in the diff continues to increase through lines of whitespace and additional hunks until the beginning of a new file.',
				},
				side: {
					type: 'string',
					description:
						'In a split diff view, the side of the diff that the pull request\'s changes appear on. Can be `LEFT` or `RIGHT`. Use `LEFT` for deletions that appear in red. Use `RIGHT` for additions that appear in green or unchanged lines that appear in white and are shown for context. For a multi-line comment, side represents whether the last line of the comment range is a deletion or addition. For more information, see "[Diff view options](https://docs.github.com/articles/about-comparing-branches-in-pull-requests#diff-view-options)" in the GitHub Help documentation.',
					enum: ['LEFT', 'RIGHT'],
				},
				line: {
					type: 'integer',
					description:
						'**Required unless using `subject_type:file`**. The line of the blob in the pull request diff that the comment applies to. For a multi-line comment, the last line of the range that your comment applies to.',
				},
				start_line: {
					type: 'integer',
					description:
						'**Required when using multi-line comments unless using `in_reply_to`**. The `start_line` is the first line in the pull request diff that your multi-line comment applies to. To learn more about multi-line comments, see "[Commenting on a pull request](https://docs.github.com/articles/commenting-on-a-pull-request#adding-line-comments-to-a-pull-request)" in the GitHub Help documentation.',
				},
				start_side: {
					type: 'string',
					description:
						'**Required when using multi-line comments unless using `in_reply_to`**. The `start_side` is the starting side of the diff that the comment applies to. Can be `LEFT` or `RIGHT`. To learn more about multi-line comments, see "[Commenting on a pull request](https://docs.github.com/articles/commenting-on-a-pull-request#adding-line-comments-to-a-pull-request)" in the GitHub Help documentation. See `side` in this table for additional context.',
					enum: ['LEFT', 'RIGHT', 'side'],
				},
				in_reply_to: {
					type: 'integer',
					description:
						'The ID of the review comment to reply to. To find the ID of a review comment with ["List review comments on a pull request"](#list-review-comments-on-a-pull-request). When specified, all parameters other than `body` in the request body are ignored.',
				},
				subject_type: {
					type: 'string',
					description: 'The level at which the comment is targeted.',
					enum: ['line', 'file'],
				},
			},
			required: ['body', 'commit_id', 'owner', 'path', 'pull_number', 'repo'],
		},
		output: { $ref: 'pull-request-review-comment' },
		empty: false,
		bodyAlternatives: [],
	}),
	'pullRequests.deletePendingReview': () => ({
		id: 'pullRequests.deletePendingReview',
		method: 'DELETE',
		path: '/repos/{owner}/{repo}/pulls/{pull_number}/reviews/{review_id}',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['pull_number', 'path', 'pull_number'],
			['review_id', 'path', 'review_id'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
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
				review_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the review.',
				},
			},
			required: ['owner', 'pull_number', 'repo', 'review_id'],
		},
		output: { $ref: 'pull-request-review' },
		empty: false,
		bodyAlternatives: [],
	}),
	'pullRequests.deleteReviewComment': () => ({
		id: 'pullRequests.deleteReviewComment',
		method: 'DELETE',
		path: '/repos/{owner}/{repo}/pulls/comments/{comment_id}',
		request: 'none',
		response: 'empty',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['comment_id', 'path', 'comment_id'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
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
			},
			required: ['comment_id', 'owner', 'repo'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'pullRequests.dismissReview': () => ({
		id: 'pullRequests.dismissReview',
		method: 'PUT',
		path: '/repos/{owner}/{repo}/pulls/{pull_number}/reviews/{review_id}/dismissals',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['pull_number', 'path', 'pull_number'],
			['review_id', 'path', 'review_id'],
			['message', 'body', 'message'],
			['event', 'body', 'event'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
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
				review_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the review.',
				},
				message: {
					type: 'string',
					description: 'The message for the pull request review dismissal',
				},
				event: { type: 'string', enum: ['DISMISS'] },
			},
			required: ['message', 'owner', 'pull_number', 'repo', 'review_id'],
		},
		output: { $ref: 'pull-request-review' },
		empty: false,
		bodyAlternatives: [],
	}),
	'pullRequests.getMergeAsyncResult': () => ({
		id: 'pullRequests.getMergeAsyncResult',
		method: 'GET',
		path: '/repos/{owner}/{repo}/pulls/{pull_number}/merge-async/{uuid}',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['pull_number', 'path', 'pull_number'],
			['uuid', 'path', 'uuid'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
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
				uuid: {
					type: 'string',
					description:
						'The UUID of the asynchronous merge request, as returned when the merge was requested.',
				},
			},
			required: ['owner', 'pull_number', 'repo', 'uuid'],
		},
		output: { $ref: 'pull-request-merge-async-result' },
		empty: false,
		bodyAlternatives: [],
	}),
	'pullRequests.getReview': () => ({
		id: 'pullRequests.getReview',
		method: 'GET',
		path: '/repos/{owner}/{repo}/pulls/{pull_number}/reviews/{review_id}',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['pull_number', 'path', 'pull_number'],
			['review_id', 'path', 'review_id'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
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
				review_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the review.',
				},
			},
			required: ['owner', 'pull_number', 'repo', 'review_id'],
		},
		output: { $ref: 'pull-request-review' },
		empty: false,
		bodyAlternatives: [],
	}),
	'pullRequests.getReviewComment': () => ({
		id: 'pullRequests.getReviewComment',
		method: 'GET',
		path: '/repos/{owner}/{repo}/pulls/comments/{comment_id}',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['comment_id', 'path', 'comment_id'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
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
			},
			required: ['comment_id', 'owner', 'repo'],
		},
		output: { $ref: 'pull-request-review-comment' },
		empty: false,
		bodyAlternatives: [],
	}),
	'pullRequests.listCommentsForReview': () => ({
		id: 'pullRequests.listCommentsForReview',
		method: 'GET',
		path: '/repos/{owner}/{repo}/pulls/{pull_number}/reviews/{review_id}/comments',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['pull_number', 'path', 'pull_number'],
			['review_id', 'path', 'review_id'],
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
				pull_number: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The number that identifies the pull request.',
				},
				review_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the review.',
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
			required: ['owner', 'pull_number', 'repo', 'review_id'],
		},
		output: { type: 'array', items: { $ref: 'review-comment' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'pullRequests.listCommits': () => ({
		id: 'pullRequests.listCommits',
		method: 'GET',
		path: '/repos/{owner}/{repo}/pulls/{pull_number}/commits',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['pull_number', 'path', 'pull_number'],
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
				pull_number: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The number that identifies the pull request.',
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
			required: ['owner', 'pull_number', 'repo'],
		},
		output: { type: 'array', items: { $ref: 'commit' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'pullRequests.listFiles': () => ({
		id: 'pullRequests.listFiles',
		method: 'GET',
		path: '/repos/{owner}/{repo}/pulls/{pull_number}/files',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['pull_number', 'path', 'pull_number'],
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
				pull_number: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The number that identifies the pull request.',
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
			required: ['owner', 'pull_number', 'repo'],
		},
		output: { type: 'array', items: { $ref: 'diff-entry' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'pullRequests.listRequestedReviewers': () => ({
		id: 'pullRequests.listRequestedReviewers',
		method: 'GET',
		path: '/repos/{owner}/{repo}/pulls/{pull_number}/requested_reviewers',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['pull_number', 'path', 'pull_number'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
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
			},
			required: ['owner', 'pull_number', 'repo'],
		},
		output: { $ref: 'pull-request-review-request' },
		empty: false,
		bodyAlternatives: [],
	}),
};
