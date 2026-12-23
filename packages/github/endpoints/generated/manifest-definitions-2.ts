// Generated from github/rest-api-description@cc4c0f2eadf3 (2022-11-28). Run the GitHub generator to update.
// Entries are OpenApiSchema values; manifest.ts reads them.
export const definitionData2: Record<string, () => unknown> = {
	'merged-upstream': () => ({
		type: 'object',
		description: 'Results of a successful merge upstream request',
		properties: {
			message: { type: 'string' },
			merge_type: { type: 'string', enum: ['merge', 'fast-forward', 'none'] },
			base_branch: { type: 'string' },
		},
	}),
	metadata: () => ({
		type: 'object',
		description:
			'User-defined metadata to store domain-specific information limited to 8 keys with scalar values.',
		additionalProperties: {
			nullable: true,
			anyOf: [{ type: 'string' }, { type: 'number' }, { type: 'boolean' }],
		},
	}),
	migration: () => ({
		type: 'object',
		description: 'A migration.',
		required: [
			'id',
			'node_id',
			'owner',
			'guid',
			'state',
			'lock_repositories',
			'exclude_metadata',
			'exclude_git_data',
			'exclude_attachments',
			'exclude_releases',
			'exclude_owner_projects',
			'org_metadata_only',
			'repositories',
			'url',
			'created_at',
			'updated_at',
		],
		properties: {
			id: { type: 'integer', format: 'int64' },
			owner: { $ref: 'nullable-simple-user' },
			guid: { type: 'string' },
			state: { type: 'string' },
			lock_repositories: { type: 'boolean' },
			exclude_metadata: { type: 'boolean' },
			exclude_git_data: { type: 'boolean' },
			exclude_attachments: { type: 'boolean' },
			exclude_releases: { type: 'boolean' },
			exclude_owner_projects: { type: 'boolean' },
			org_metadata_only: { type: 'boolean' },
			repositories: {
				type: 'array',
				description:
					'The repositories included in the migration. Only returned for export migrations.',
				items: { $ref: 'repository' },
			},
			url: { type: 'string', format: 'uri' },
			created_at: { type: 'string', format: 'date-time' },
			updated_at: { type: 'string', format: 'date-time' },
			node_id: { type: 'string' },
			archive_url: { type: 'string', format: 'uri' },
			exclude: {
				type: 'array',
				description:
					'Exclude related items from being returned in the response in order to improve performance of the request. The array can include any of: `"repositories"`.',
				items: {
					type: 'string',
					description:
						'Allowed values that can be passed to the exclude parameter. The array can include any of: `"repositories"`.',
				},
			},
		},
	}),
	milestone: () => ({
		type: 'object',
		description: 'A collection of related issues and pull requests.',
		required: [
			'closed_issues',
			'creator',
			'description',
			'due_on',
			'closed_at',
			'id',
			'node_id',
			'labels_url',
			'html_url',
			'number',
			'open_issues',
			'state',
			'title',
			'url',
			'created_at',
			'updated_at',
		],
		properties: {
			url: { type: 'string', format: 'uri' },
			html_url: { type: 'string', format: 'uri' },
			labels_url: { type: 'string', format: 'uri' },
			id: { type: 'integer' },
			node_id: { type: 'string' },
			number: { type: 'integer', description: 'The number of the milestone.' },
			state: {
				type: 'string',
				description: 'The state of the milestone.',
				enum: ['open', 'closed'],
			},
			title: { type: 'string', description: 'The title of the milestone.' },
			description: { type: 'string', nullable: true },
			creator: { $ref: 'nullable-simple-user' },
			open_issues: { type: 'integer' },
			closed_issues: { type: 'integer' },
			created_at: { type: 'string', format: 'date-time' },
			updated_at: { type: 'string', format: 'date-time' },
			closed_at: { type: 'string', format: 'date-time', nullable: true },
			due_on: { type: 'string', format: 'date-time', nullable: true },
		},
	}),
	'milestoned-issue-event': () => ({
		type: 'object',
		description: 'Milestoned Issue Event',
		required: [
			'milestone',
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
			milestone: {
				type: 'object',
				required: ['title'],
				properties: { title: { type: 'string' } },
			},
		},
	}),
	'minimal-repository': () => ({
		type: 'object',
		description: 'Minimal Repository',
		required: [
			'archive_url',
			'assignees_url',
			'blobs_url',
			'branches_url',
			'collaborators_url',
			'comments_url',
			'commits_url',
			'compare_url',
			'contents_url',
			'contributors_url',
			'deployments_url',
			'description',
			'downloads_url',
			'events_url',
			'fork',
			'forks_url',
			'full_name',
			'git_commits_url',
			'git_refs_url',
			'git_tags_url',
			'hooks_url',
			'html_url',
			'id',
			'node_id',
			'issue_comment_url',
			'issue_events_url',
			'issues_url',
			'keys_url',
			'labels_url',
			'languages_url',
			'merges_url',
			'milestones_url',
			'name',
			'notifications_url',
			'owner',
			'private',
			'pulls_url',
			'releases_url',
			'stargazers_url',
			'statuses_url',
			'subscribers_url',
			'subscription_url',
			'tags_url',
			'teams_url',
			'trees_url',
			'url',
		],
		properties: {
			id: { type: 'integer', format: 'int64' },
			node_id: { type: 'string' },
			name: { type: 'string' },
			full_name: { type: 'string' },
			owner: { $ref: 'simple-user' },
			private: { type: 'boolean' },
			html_url: { type: 'string', format: 'uri' },
			description: { type: 'string', nullable: true },
			fork: { type: 'boolean' },
			url: { type: 'string', format: 'uri' },
			archive_url: { type: 'string' },
			assignees_url: { type: 'string' },
			blobs_url: { type: 'string' },
			branches_url: { type: 'string' },
			collaborators_url: { type: 'string' },
			comments_url: { type: 'string' },
			commits_url: { type: 'string' },
			compare_url: { type: 'string' },
			contents_url: { type: 'string' },
			contributors_url: { type: 'string', format: 'uri' },
			deployments_url: { type: 'string', format: 'uri' },
			downloads_url: { type: 'string', format: 'uri' },
			events_url: { type: 'string', format: 'uri' },
			forks_url: { type: 'string', format: 'uri' },
			git_commits_url: { type: 'string' },
			git_refs_url: { type: 'string' },
			git_tags_url: { type: 'string' },
			git_url: { type: 'string' },
			issue_comment_url: { type: 'string' },
			issue_events_url: { type: 'string' },
			issues_url: { type: 'string' },
			keys_url: { type: 'string' },
			labels_url: { type: 'string' },
			languages_url: { type: 'string', format: 'uri' },
			merges_url: { type: 'string', format: 'uri' },
			milestones_url: { type: 'string' },
			notifications_url: { type: 'string' },
			pulls_url: { type: 'string' },
			releases_url: { type: 'string' },
			ssh_url: { type: 'string' },
			stargazers_url: { type: 'string', format: 'uri' },
			statuses_url: { type: 'string' },
			subscribers_url: { type: 'string', format: 'uri' },
			subscription_url: { type: 'string', format: 'uri' },
			tags_url: { type: 'string', format: 'uri' },
			teams_url: { type: 'string', format: 'uri' },
			trees_url: { type: 'string' },
			clone_url: { type: 'string' },
			mirror_url: { type: 'string', nullable: true },
			hooks_url: { type: 'string', format: 'uri' },
			svn_url: { type: 'string' },
			homepage: { type: 'string', nullable: true },
			language: { type: 'string', nullable: true },
			forks_count: { type: 'integer' },
			stargazers_count: { type: 'integer' },
			watchers_count: { type: 'integer' },
			size: {
				type: 'integer',
				description:
					'The size of the repository, in kilobytes. Size is calculated hourly. When a repository is initially created, the size is 0.',
			},
			default_branch: { type: 'string' },
			open_issues_count: { type: 'integer' },
			is_template: { type: 'boolean' },
			topics: { type: 'array', items: { type: 'string' } },
			has_issues: { type: 'boolean' },
			has_projects: { type: 'boolean' },
			has_wiki: { type: 'boolean' },
			has_pages: { type: 'boolean' },
			has_downloads: { type: 'boolean' },
			has_discussions: { type: 'boolean' },
			has_pull_requests: { type: 'boolean' },
			pull_request_creation_policy: {
				type: 'string',
				description:
					'The policy controlling who can create pull requests: all or collaborators_only.',
				enum: ['all', 'collaborators_only'],
			},
			archived: { type: 'boolean' },
			disabled: { type: 'boolean' },
			visibility: { type: 'string' },
			pushed_at: { type: 'string', format: 'date-time', nullable: true },
			created_at: { type: 'string', format: 'date-time', nullable: true },
			updated_at: { type: 'string', format: 'date-time', nullable: true },
			permissions: {
				type: 'object',
				properties: {
					admin: { type: 'boolean' },
					maintain: { type: 'boolean' },
					push: { type: 'boolean' },
					triage: { type: 'boolean' },
					pull: { type: 'boolean' },
				},
			},
			role_name: { type: 'string' },
			temp_clone_token: {
				type: 'string',
				description:
					'When present and non-empty, a temporary credential for read-only Git access to this repository. It expires five minutes after generation and cannot be used to push changes. Treat this value as sensitive and avoid recording it in logs.',
			},
			delete_branch_on_merge: { type: 'boolean' },
			subscribers_count: { type: 'integer' },
			network_count: { type: 'integer' },
			code_of_conduct: { $ref: 'code-of-conduct' },
			license: {
				type: 'object',
				nullable: true,
				properties: {
					key: { type: 'string' },
					name: { type: 'string' },
					spdx_id: { type: 'string' },
					url: { type: 'string', nullable: true },
					node_id: { type: 'string' },
				},
			},
			forks: { type: 'integer' },
			open_issues: { type: 'integer' },
			watchers: { type: 'integer' },
			allow_forking: { type: 'boolean' },
			web_commit_signoff_required: { type: 'boolean' },
			security_and_analysis: { $ref: 'security-and-analysis' },
			custom_properties: {
				type: 'object',
				description:
					'The custom properties that were defined for the repository. The keys are the custom property names, and the values are the corresponding custom property values.',
				additionalProperties: true,
			},
		},
	}),
	'moved-column-in-project-issue-event': () => ({
		type: 'object',
		description: 'Moved Column in Project Issue Event',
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
	'network-configuration': () => ({
		type: 'object',
		description: 'A hosted compute network configuration.',
		required: ['id', 'name', 'created_on'],
		properties: {
			id: {
				type: 'string',
				description: 'The unique identifier of the network configuration.',
			},
			name: {
				type: 'string',
				description: 'The name of the network configuration.',
			},
			compute_service: {
				type: 'string',
				description:
					'The hosted compute service the network configuration supports.',
				enum: ['none', 'actions', 'codespaces'],
			},
			network_settings_ids: {
				type: 'array',
				description:
					'The unique identifier of each network settings in the configuration.',
				items: { type: 'string' },
			},
			failover_network_settings_ids: {
				type: 'array',
				description:
					'The unique identifier of each failover network settings in the configuration.',
				items: { type: 'string' },
			},
			failover_network_enabled: {
				type: 'boolean',
				description:
					'Indicates whether the failover network resource is enabled.',
			},
			created_on: {
				type: 'string',
				format: 'date-time',
				nullable: true,
				description:
					'The time at which the network configuration was created, in ISO 8601 format.',
			},
		},
	}),
	'network-settings': () => ({
		type: 'object',
		description: 'A hosted compute network settings resource.',
		required: ['id', 'name', 'subnet_id', 'region'],
		properties: {
			id: {
				type: 'string',
				description: 'The unique identifier of the network settings resource.',
			},
			network_configuration_id: {
				type: 'string',
				description:
					'The identifier of the network configuration that is using this settings resource.',
			},
			name: {
				type: 'string',
				description: 'The name of the network settings resource.',
			},
			subnet_id: {
				type: 'string',
				description:
					'The subnet this network settings resource is configured for.',
			},
			region: {
				type: 'string',
				description:
					'The location of the subnet this network settings resource is configured for.',
			},
		},
	}),
	'nullable-actions-hosted-runner-pool-image': () => ({
		type: 'object',
		nullable: true,
		description: 'Provides details of a hosted runner image',
		required: ['id', 'size_gb', 'display_name', 'source'],
		properties: {
			id: {
				type: 'string',
				description:
					'The ID of the image. Use this ID for the `image` parameter when creating a new larger runner.',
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
			version: {
				type: 'string',
				description: 'The image version of the hosted runner pool.',
			},
		},
	}),
	'nullable-alert-updated-at': () => ({
		type: 'string',
		format: 'date-time',
		nullable: true,
		description:
			'The time that the alert was last updated in ISO 8601 format: `YYYY-MM-DDTHH:MM:SSZ`.',
	}),
	'nullable-code-of-conduct-simple': () => ({
		type: 'object',
		nullable: true,
		description: 'Code of Conduct Simple',
		required: ['url', 'key', 'name', 'html_url'],
		properties: {
			url: { type: 'string', format: 'uri' },
			key: { type: 'string' },
			name: { type: 'string' },
			html_url: { type: 'string', format: 'uri', nullable: true },
		},
	}),
	'nullable-codespace-machine': () => ({
		type: 'object',
		nullable: true,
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
	'nullable-collaborator': () => ({
		type: 'object',
		nullable: true,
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
	'nullable-community-health-file': () => ({
		type: 'object',
		nullable: true,
		required: ['url', 'html_url'],
		properties: {
			url: { type: 'string', format: 'uri' },
			html_url: { type: 'string', format: 'uri' },
		},
	}),
	'nullable-git-user': () => ({
		type: 'object',
		nullable: true,
		description: 'Metaproperties for Git author/committer information.',
		properties: {
			name: { type: 'string' },
			email: { type: 'string' },
			date: { type: 'string', format: 'date-time' },
		},
	}),
	'nullable-integration': () => ({
		type: 'object',
		nullable: true,
		description:
			'GitHub apps are a new way to extend GitHub. They can be installed directly on organizations and user accounts and granted access to specific repositories. They come with granular permissions and built-in webhooks. GitHub apps are first class actors within GitHub.',
		required: [
			'id',
			'node_id',
			'owner',
			'name',
			'description',
			'external_url',
			'html_url',
			'created_at',
			'updated_at',
			'permissions',
			'events',
		],
		properties: {
			id: {
				type: 'integer',
				description: 'Unique identifier of the GitHub app',
			},
			slug: { type: 'string', description: 'The slug name of the GitHub app' },
			node_id: { type: 'string' },
			client_id: { type: 'string' },
			owner: { oneOf: [{ $ref: 'simple-user' }, { $ref: 'enterprise' }] },
			name: { type: 'string', description: 'The name of the GitHub app' },
			description: { type: 'string', nullable: true },
			external_url: { type: 'string', format: 'uri' },
			html_url: { type: 'string', format: 'uri' },
			created_at: { type: 'string', format: 'date-time' },
			updated_at: { type: 'string', format: 'date-time' },
			permissions: {
				type: 'object',
				description: 'The set of permissions for the GitHub app',
				additionalProperties: { type: 'string' },
				properties: {
					issues: { type: 'string' },
					checks: { type: 'string' },
					metadata: { type: 'string' },
					contents: { type: 'string' },
					deployments: { type: 'string' },
				},
			},
			events: {
				type: 'array',
				description:
					'The list of events for the GitHub app. Note that the `installation_target`, `security_advisory`, and `meta` events are not included because they are global events and not specific to an installation.',
				items: { type: 'string' },
			},
			installations_count: {
				type: 'integer',
				description:
					'The number of installations associated with the GitHub app. Only returned when the integration is requesting details about itself.',
			},
		},
	}),
	'nullable-issue': () => ({
		type: 'object',
		nullable: true,
		description:
			'Issues are a great way to keep track of tasks, enhancements, and bugs for your projects.',
		required: [
			'assignee',
			'closed_at',
			'comments',
			'comments_url',
			'events_url',
			'html_url',
			'id',
			'node_id',
			'labels',
			'labels_url',
			'milestone',
			'number',
			'repository_url',
			'state',
			'locked',
			'title',
			'url',
			'user',
			'created_at',
			'updated_at',
		],
		properties: {
			id: { type: 'integer', format: 'int64' },
			node_id: { type: 'string' },
			url: { type: 'string', format: 'uri', description: 'URL for the issue' },
			repository_url: { type: 'string', format: 'uri' },
			labels_url: { type: 'string' },
			comments_url: { type: 'string', format: 'uri' },
			events_url: { type: 'string', format: 'uri' },
			html_url: { type: 'string', format: 'uri' },
			number: {
				type: 'integer',
				description:
					'Number uniquely identifying the issue within its repository',
			},
			state: {
				type: 'string',
				description: "State of the issue; either 'open' or 'closed'",
			},
			status: {
				type: 'object',
				nullable: true,
				description:
					'The status of the issue, or `null` if it has none. Issue statuses are in public preview and subject to change.',
				required: ['id', 'name', 'category'],
				properties: {
					id: {
						type: 'integer',
						format: 'int64',
						description: 'The stable identifier of the planning status.',
					},
					name: {
						type: 'string',
						description:
							'The display name of the planning status, which may change in the future.',
					},
					category: {
						type: 'string',
						description:
							'A stable identifier for the category, such as `backlog`, `planned`, `started`, `completed`, `not_planned` or `duplicate`. Clients should expect new keys to be added.',
					},
				},
			},
			state_reason: {
				type: 'string',
				nullable: true,
				description: 'The reason for the current state',
				enum: ['completed', 'reopened', 'not_planned', 'duplicate'],
			},
			title: { type: 'string', description: 'Title of the issue' },
			body: {
				type: 'string',
				nullable: true,
				description: 'Contents of the issue',
			},
			user: { $ref: 'nullable-simple-user' },
			labels: {
				type: 'array',
				description:
					'Labels to associate with this issue; pass one or more label names to replace the set of labels on this issue; send an empty array to clear all labels from the issue; note that the labels are silently dropped for users without push access to the repository',
				items: {
					oneOf: [
						{ type: 'string' },
						{
							type: 'object',
							properties: {
								id: { type: 'integer', format: 'int64' },
								node_id: { type: 'string' },
								url: { type: 'string', format: 'uri' },
								name: { type: 'string' },
								description: { type: 'string', nullable: true },
								color: { type: 'string', nullable: true },
								default: { type: 'boolean' },
								archived_by: {
									nullable: true,
									description:
										'The user who archived the label, or `null` if it has not been archived.',
									allOf: [{ $ref: 'simple-user' }],
								},
							},
						},
					],
				},
			},
			assignee: { $ref: 'nullable-simple-user' },
			assignees: { type: 'array', items: { $ref: 'simple-user' } },
			milestone: { $ref: 'nullable-milestone' },
			locked: { type: 'boolean' },
			active_lock_reason: { type: 'string', nullable: true },
			comments: { type: 'integer' },
			pull_request: {
				type: 'object',
				required: ['diff_url', 'html_url', 'patch_url', 'url'],
				properties: {
					merged_at: { type: 'string', format: 'date-time', nullable: true },
					diff_url: { type: 'string', format: 'uri', nullable: true },
					html_url: { type: 'string', format: 'uri', nullable: true },
					patch_url: { type: 'string', format: 'uri', nullable: true },
					url: { type: 'string', format: 'uri', nullable: true },
				},
			},
			closed_at: { type: 'string', format: 'date-time', nullable: true },
			created_at: { type: 'string', format: 'date-time' },
			updated_at: { type: 'string', format: 'date-time' },
			draft: { type: 'boolean' },
			closed_by: { $ref: 'nullable-simple-user' },
			body_html: { type: 'string' },
			body_text: { type: 'string' },
			timeline_url: { type: 'string', format: 'uri' },
			type: { $ref: 'issue-type' },
			repository: { $ref: 'repository' },
			performed_via_github_app: { $ref: 'nullable-integration' },
			author_association: { $ref: 'author-association' },
			reactions: { $ref: 'reaction-rollup' },
			sub_issues_summary: { $ref: 'sub-issues-summary' },
			parent_issue_url: {
				type: 'string',
				format: 'uri',
				nullable: true,
				description:
					'URL to get the parent issue of this issue, if it is a sub-issue',
			},
			pinned_comment: { $ref: 'nullable-issue-comment' },
			issue_dependencies_summary: { $ref: 'issue-dependencies-summary' },
			issue_field_values: {
				type: 'array',
				items: { $ref: 'issue-field-value' },
			},
		},
	}),
	'nullable-issue-comment': () => ({
		type: 'object',
		nullable: true,
		description:
			'Comments provide a way for people to collaborate on an issue.',
		required: [
			'id',
			'node_id',
			'html_url',
			'issue_url',
			'user',
			'url',
			'created_at',
			'updated_at',
		],
		properties: {
			id: {
				type: 'integer',
				format: 'int64',
				description: 'Unique identifier of the issue comment',
			},
			node_id: { type: 'string' },
			url: {
				type: 'string',
				format: 'uri',
				description: 'URL for the issue comment',
			},
			body: { type: 'string', description: 'Contents of the issue comment' },
			body_text: { type: 'string' },
			body_html: { type: 'string' },
			html_url: { type: 'string', format: 'uri' },
			user: { $ref: 'nullable-simple-user' },
			created_at: { type: 'string', format: 'date-time' },
			updated_at: { type: 'string', format: 'date-time' },
			issue_url: { type: 'string', format: 'uri' },
			author_association: { $ref: 'author-association' },
			performed_via_github_app: { $ref: 'nullable-integration' },
			reactions: { $ref: 'reaction-rollup' },
			pin: { $ref: 'nullable-pinned-issue-comment' },
			minimized: { $ref: 'nullable-issue-comment-minimized' },
		},
	}),
	'nullable-issue-comment-minimized': () => ({
		type: 'object',
		nullable: true,
		description: 'Details about why an issue comment was minimized.',
		required: ['reason'],
		properties: {
			reason: {
				type: 'string',
				nullable: true,
				description: 'The reason the comment was minimized.',
			},
		},
	}),
	'nullable-issue-event-intent': () => ({
		type: 'object',
		nullable: true,
		description:
			"The intent behind an agent's action on an issue, including the rationale and confidence. Present (and `null` when the event carried no agent intent) on supported event types while the issue suggestions feature is enabled for the repository; the property is omitted entirely when the feature is disabled or the event type does not support intent.",
		properties: {
			rationale: {
				type: 'string',
				nullable: true,
				description: 'The reasoning the agent provided for the change.',
			},
			confidence: {
				type: 'string',
				nullable: true,
				description:
					'The confidence level the agent had when performing this action.',
				enum: ['LOW', 'MEDIUM', 'HIGH'],
			},
		},
	}),
	'nullable-issue-reference': () => ({
		type: 'object',
		nullable: true,
		description:
			'A minimal reference to an issue linked from a timeline event (e.g. sub-issue, parent-issue, or dependency events).',
		required: ['number', 'title', 'state', 'repository', 'issue_type'],
		properties: {
			number: {
				type: 'integer',
				description: 'The number of the referenced issue.',
			},
			title: {
				type: 'string',
				description: 'The title of the referenced issue.',
			},
			state: {
				type: 'string',
				description: 'The state of the referenced issue.',
			},
			state_reason: {
				type: 'string',
				nullable: true,
				description: "The reason for the referenced issue's state.",
			},
			repository: { $ref: 'simple-repository' },
			issue_type: {
				type: 'object',
				nullable: true,
				description: 'The type of the referenced issue.',
				required: ['id', 'node_id', 'name'],
				properties: {
					id: {
						type: 'integer',
						description: 'The unique identifier of the issue type.',
					},
					node_id: {
						type: 'string',
						description: 'The node identifier of the issue type.',
					},
					name: { type: 'string', description: 'The name of the issue type.' },
					color: {
						type: 'string',
						nullable: true,
						description: 'The color of the issue type.',
					},
				},
			},
		},
	}),
	'nullable-license-simple': () => ({
		type: 'object',
		nullable: true,
		description: 'License Simple',
		required: ['key', 'name', 'url', 'spdx_id', 'node_id'],
		properties: {
			key: { type: 'string' },
			name: { type: 'string' },
			url: { type: 'string', format: 'uri', nullable: true },
			spdx_id: { type: 'string', nullable: true },
			node_id: { type: 'string' },
			html_url: { type: 'string', format: 'uri' },
		},
	}),
	'nullable-milestone': () => ({
		type: 'object',
		nullable: true,
		description: 'A collection of related issues and pull requests.',
		required: [
			'closed_issues',
			'creator',
			'description',
			'due_on',
			'closed_at',
			'id',
			'node_id',
			'labels_url',
			'html_url',
			'number',
			'open_issues',
			'state',
			'title',
			'url',
			'created_at',
			'updated_at',
		],
		properties: {
			url: { type: 'string', format: 'uri' },
			html_url: { type: 'string', format: 'uri' },
			labels_url: { type: 'string', format: 'uri' },
			id: { type: 'integer' },
			node_id: { type: 'string' },
			number: { type: 'integer', description: 'The number of the milestone.' },
			state: {
				type: 'string',
				description: 'The state of the milestone.',
				enum: ['open', 'closed'],
			},
			title: { type: 'string', description: 'The title of the milestone.' },
			description: { type: 'string', nullable: true },
			creator: { $ref: 'nullable-simple-user' },
			open_issues: { type: 'integer' },
			closed_issues: { type: 'integer' },
			created_at: { type: 'string', format: 'date-time' },
			updated_at: { type: 'string', format: 'date-time' },
			closed_at: { type: 'string', format: 'date-time', nullable: true },
			due_on: { type: 'string', format: 'date-time', nullable: true },
		},
	}),
	'nullable-minimal-repository': () => ({
		type: 'object',
		nullable: true,
		description: 'Minimal Repository',
		required: [
			'archive_url',
			'assignees_url',
			'blobs_url',
			'branches_url',
			'collaborators_url',
			'comments_url',
			'commits_url',
			'compare_url',
			'contents_url',
			'contributors_url',
			'deployments_url',
			'description',
			'downloads_url',
			'events_url',
			'fork',
			'forks_url',
			'full_name',
			'git_commits_url',
			'git_refs_url',
			'git_tags_url',
			'hooks_url',
			'html_url',
			'id',
			'node_id',
			'issue_comment_url',
			'issue_events_url',
			'issues_url',
			'keys_url',
			'labels_url',
			'languages_url',
			'merges_url',
			'milestones_url',
			'name',
			'notifications_url',
			'owner',
			'private',
			'pulls_url',
			'releases_url',
			'stargazers_url',
			'statuses_url',
			'subscribers_url',
			'subscription_url',
			'tags_url',
			'teams_url',
			'trees_url',
			'url',
		],
		properties: {
			id: { type: 'integer', format: 'int64' },
			node_id: { type: 'string' },
			name: { type: 'string' },
			full_name: { type: 'string' },
			owner: { $ref: 'simple-user' },
			private: { type: 'boolean' },
			html_url: { type: 'string', format: 'uri' },
			description: { type: 'string', nullable: true },
			fork: { type: 'boolean' },
			url: { type: 'string', format: 'uri' },
			archive_url: { type: 'string' },
			assignees_url: { type: 'string' },
			blobs_url: { type: 'string' },
			branches_url: { type: 'string' },
			collaborators_url: { type: 'string' },
			comments_url: { type: 'string' },
			commits_url: { type: 'string' },
			compare_url: { type: 'string' },
			contents_url: { type: 'string' },
			contributors_url: { type: 'string', format: 'uri' },
			deployments_url: { type: 'string', format: 'uri' },
			downloads_url: { type: 'string', format: 'uri' },
			events_url: { type: 'string', format: 'uri' },
			forks_url: { type: 'string', format: 'uri' },
			git_commits_url: { type: 'string' },
			git_refs_url: { type: 'string' },
			git_tags_url: { type: 'string' },
			git_url: { type: 'string' },
			issue_comment_url: { type: 'string' },
			issue_events_url: { type: 'string' },
			issues_url: { type: 'string' },
			keys_url: { type: 'string' },
			labels_url: { type: 'string' },
			languages_url: { type: 'string', format: 'uri' },
			merges_url: { type: 'string', format: 'uri' },
			milestones_url: { type: 'string' },
			notifications_url: { type: 'string' },
			pulls_url: { type: 'string' },
			releases_url: { type: 'string' },
			ssh_url: { type: 'string' },
			stargazers_url: { type: 'string', format: 'uri' },
			statuses_url: { type: 'string' },
			subscribers_url: { type: 'string', format: 'uri' },
			subscription_url: { type: 'string', format: 'uri' },
			tags_url: { type: 'string', format: 'uri' },
			teams_url: { type: 'string', format: 'uri' },
			trees_url: { type: 'string' },
			clone_url: { type: 'string' },
			mirror_url: { type: 'string', nullable: true },
			hooks_url: { type: 'string', format: 'uri' },
			svn_url: { type: 'string' },
			homepage: { type: 'string', nullable: true },
			language: { type: 'string', nullable: true },
			forks_count: { type: 'integer' },
			stargazers_count: { type: 'integer' },
			watchers_count: { type: 'integer' },
			size: {
				type: 'integer',
				description:
					'The size of the repository, in kilobytes. Size is calculated hourly. When a repository is initially created, the size is 0.',
			},
			default_branch: { type: 'string' },
			open_issues_count: { type: 'integer' },
			is_template: { type: 'boolean' },
			topics: { type: 'array', items: { type: 'string' } },
			has_issues: { type: 'boolean' },
			has_projects: { type: 'boolean' },
			has_wiki: { type: 'boolean' },
			has_pages: { type: 'boolean' },
			has_downloads: { type: 'boolean' },
			has_discussions: { type: 'boolean' },
			has_pull_requests: { type: 'boolean' },
			pull_request_creation_policy: {
				type: 'string',
				description:
					'The policy controlling who can create pull requests: all or collaborators_only.',
				enum: ['all', 'collaborators_only'],
			},
			archived: { type: 'boolean' },
			disabled: { type: 'boolean' },
			visibility: { type: 'string' },
			pushed_at: { type: 'string', format: 'date-time', nullable: true },
			created_at: { type: 'string', format: 'date-time', nullable: true },
			updated_at: { type: 'string', format: 'date-time', nullable: true },
			permissions: {
				type: 'object',
				properties: {
					admin: { type: 'boolean' },
					maintain: { type: 'boolean' },
					push: { type: 'boolean' },
					triage: { type: 'boolean' },
					pull: { type: 'boolean' },
				},
			},
			role_name: { type: 'string' },
			temp_clone_token: {
				type: 'string',
				description:
					'When present and non-empty, a temporary credential for read-only Git access to this repository. It expires five minutes after generation and cannot be used to push changes. Treat this value as sensitive and avoid recording it in logs.',
			},
			delete_branch_on_merge: { type: 'boolean' },
			subscribers_count: { type: 'integer' },
			network_count: { type: 'integer' },
			code_of_conduct: { $ref: 'code-of-conduct' },
			license: {
				type: 'object',
				nullable: true,
				properties: {
					key: { type: 'string' },
					name: { type: 'string' },
					spdx_id: { type: 'string' },
					url: { type: 'string', nullable: true },
					node_id: { type: 'string' },
				},
			},
			forks: { type: 'integer' },
			open_issues: { type: 'integer' },
			watchers: { type: 'integer' },
			allow_forking: { type: 'boolean' },
			web_commit_signoff_required: { type: 'boolean' },
			security_and_analysis: { $ref: 'security-and-analysis' },
			custom_properties: {
				type: 'object',
				description:
					'The custom properties that were defined for the repository. The keys are the custom property names, and the values are the corresponding custom property values.',
				additionalProperties: true,
			},
		},
	}),
	'nullable-organization-simple': () => ({
		type: 'object',
		nullable: true,
		description: 'A GitHub organization.',
		required: [
			'login',
			'url',
			'id',
			'node_id',
			'repos_url',
			'events_url',
			'hooks_url',
			'issues_url',
			'members_url',
			'public_members_url',
			'avatar_url',
			'description',
		],
		properties: {
			login: { type: 'string' },
			id: { type: 'integer' },
			node_id: { type: 'string' },
			url: { type: 'string', format: 'uri' },
			repos_url: { type: 'string', format: 'uri' },
			events_url: { type: 'string', format: 'uri' },
			hooks_url: { type: 'string' },
			issues_url: { type: 'string' },
			members_url: { type: 'string' },
			public_members_url: { type: 'string' },
			avatar_url: { type: 'string' },
			description: { type: 'string', nullable: true },
		},
	}),
	'nullable-pinned-issue-comment': () => ({
		type: 'object',
		nullable: true,
		description:
			'Context around who pinned an issue comment and when it was pinned.',
		required: ['pinned_at', 'pinned_by'],
		properties: {
			pinned_at: { type: 'string', format: 'date-time' },
			pinned_by: { $ref: 'nullable-simple-user' },
		},
	}),
	'nullable-projects-v2-status-update': () => ({
		type: 'object',
		nullable: true,
		description: 'An status update belonging to a project',
		required: ['id', 'node_id', 'created_at', 'updated_at'],
		properties: {
			id: {
				type: 'number',
				description: 'The unique identifier of the status update.',
			},
			node_id: {
				type: 'string',
				description: 'The node ID of the status update.',
			},
			project_node_id: {
				type: 'string',
				description:
					'The node ID of the project that this status update belongs to.',
			},
			creator: { $ref: 'simple-user' },
			created_at: {
				type: 'string',
				format: 'date-time',
				description: 'The time when the status update was created.',
			},
			updated_at: {
				type: 'string',
				format: 'date-time',
				description: 'The time when the status update was last updated.',
			},
			status: {
				type: 'string',
				nullable: true,
				description: 'The current status.',
				enum: ['INACTIVE', 'ON_TRACK', 'AT_RISK', 'OFF_TRACK', 'COMPLETE'],
			},
			start_date: {
				type: 'string',
				format: 'date',
				description: 'The start date of the period covered by the update.',
			},
			target_date: {
				type: 'string',
				format: 'date',
				description: 'The target date associated with the update.',
			},
			body: {
				type: 'string',
				nullable: true,
				description: 'Body of the status update',
			},
		},
	}),
	'nullable-repository': () => ({
		type: 'object',
		nullable: true,
		description: 'A repository on GitHub.',
		required: [
			'archive_url',
			'assignees_url',
			'blobs_url',
			'branches_url',
			'collaborators_url',
			'comments_url',
			'commits_url',
			'compare_url',
			'contents_url',
			'contributors_url',
			'deployments_url',
			'description',
			'downloads_url',
			'events_url',
			'fork',
			'forks_url',
			'full_name',
			'git_commits_url',
			'git_refs_url',
			'git_tags_url',
			'hooks_url',
			'html_url',
			'id',
			'node_id',
			'issue_comment_url',
			'issue_events_url',
			'issues_url',
			'keys_url',
			'labels_url',
			'languages_url',
			'merges_url',
			'milestones_url',
			'name',
			'notifications_url',
			'owner',
			'private',
			'pulls_url',
			'releases_url',
			'stargazers_url',
			'statuses_url',
			'subscribers_url',
			'subscription_url',
			'tags_url',
			'teams_url',
			'trees_url',
			'url',
			'clone_url',
			'default_branch',
			'forks',
			'forks_count',
			'git_url',
			'has_downloads',
			'has_issues',
			'has_projects',
			'has_wiki',
			'has_pages',
			'homepage',
			'language',
			'archived',
			'disabled',
			'mirror_url',
			'open_issues',
			'open_issues_count',
			'license',
			'pushed_at',
			'size',
			'ssh_url',
			'stargazers_count',
			'svn_url',
			'watchers',
			'watchers_count',
			'created_at',
			'updated_at',
		],
		properties: {
			id: {
				type: 'integer',
				format: 'int64',
				description: 'Unique identifier of the repository',
			},
			node_id: { type: 'string' },
			name: { type: 'string', description: 'The name of the repository.' },
			full_name: { type: 'string' },
			license: { $ref: 'nullable-license-simple' },
			forks: { type: 'integer' },
			permissions: {
				type: 'object',
				required: ['admin', 'pull', 'push'],
				properties: {
					admin: { type: 'boolean' },
					pull: { type: 'boolean' },
					triage: { type: 'boolean' },
					push: { type: 'boolean' },
					maintain: { type: 'boolean' },
				},
			},
			owner: { $ref: 'simple-user' },
			private: {
				type: 'boolean',
				description: 'Whether the repository is private or public.',
			},
			html_url: { type: 'string', format: 'uri' },
			description: { type: 'string', nullable: true },
			fork: { type: 'boolean' },
			url: { type: 'string', format: 'uri' },
			archive_url: { type: 'string' },
			assignees_url: { type: 'string' },
			blobs_url: { type: 'string' },
			branches_url: { type: 'string' },
			collaborators_url: { type: 'string' },
			comments_url: { type: 'string' },
			commits_url: { type: 'string' },
			compare_url: { type: 'string' },
			contents_url: { type: 'string' },
			contributors_url: { type: 'string', format: 'uri' },
			deployments_url: { type: 'string', format: 'uri' },
			downloads_url: { type: 'string', format: 'uri' },
			events_url: { type: 'string', format: 'uri' },
			forks_url: { type: 'string', format: 'uri' },
			git_commits_url: { type: 'string' },
			git_refs_url: { type: 'string' },
			git_tags_url: { type: 'string' },
			git_url: { type: 'string' },
			issue_comment_url: { type: 'string' },
			issue_events_url: { type: 'string' },
			issues_url: { type: 'string' },
			keys_url: { type: 'string' },
			labels_url: { type: 'string' },
			languages_url: { type: 'string', format: 'uri' },
			merges_url: { type: 'string', format: 'uri' },
			milestones_url: { type: 'string' },
			notifications_url: { type: 'string' },
			pulls_url: { type: 'string' },
			releases_url: { type: 'string' },
			ssh_url: { type: 'string' },
			stargazers_url: { type: 'string', format: 'uri' },
			statuses_url: { type: 'string' },
			subscribers_url: { type: 'string', format: 'uri' },
			subscription_url: { type: 'string', format: 'uri' },
			tags_url: { type: 'string', format: 'uri' },
			teams_url: { type: 'string', format: 'uri' },
			trees_url: { type: 'string' },
			clone_url: { type: 'string' },
			mirror_url: { type: 'string', format: 'uri', nullable: true },
			hooks_url: { type: 'string', format: 'uri' },
			svn_url: { type: 'string', format: 'uri' },
			homepage: { type: 'string', format: 'uri', nullable: true },
			language: { type: 'string', nullable: true },
			forks_count: { type: 'integer' },
			stargazers_count: { type: 'integer' },
			watchers_count: { type: 'integer' },
			size: {
				type: 'integer',
				description:
					'The size of the repository, in kilobytes. Size is calculated hourly. When a repository is initially created, the size is 0.',
			},
			default_branch: {
				type: 'string',
				description: 'The default branch of the repository.',
			},
			open_issues_count: { type: 'integer' },
			is_template: {
				type: 'boolean',
				description:
					'Whether this repository acts as a template that can be used to generate new repositories.',
			},
			topics: { type: 'array', items: { type: 'string' } },
			has_issues: {
				type: 'boolean',
				description: 'Whether issues are enabled.',
			},
			has_projects: {
				type: 'boolean',
				description: 'Whether projects are enabled.',
			},
			has_wiki: {
				type: 'boolean',
				description: 'Whether the wiki is enabled.',
			},
			has_pages: { type: 'boolean' },
			has_downloads: {
				type: 'boolean',
				description: 'Whether downloads are enabled.',
			},
			has_discussions: {
				type: 'boolean',
				description: 'Whether discussions are enabled.',
			},
			has_pull_requests: {
				type: 'boolean',
				description: 'Whether pull requests are enabled.',
			},
			pull_request_creation_policy: {
				type: 'string',
				description:
					'The policy controlling who can create pull requests: all or collaborators_only.',
				enum: ['all', 'collaborators_only'],
			},
			archived: {
				type: 'boolean',
				description: 'Whether the repository is archived.',
			},
			disabled: {
				type: 'boolean',
				description: 'Returns whether or not this repository disabled.',
			},
			visibility: {
				type: 'string',
				description: 'The repository visibility: public, private, or internal.',
			},
			pushed_at: { type: 'string', format: 'date-time', nullable: true },
			created_at: { type: 'string', format: 'date-time', nullable: true },
			updated_at: { type: 'string', format: 'date-time', nullable: true },
			allow_rebase_merge: {
				type: 'boolean',
				description: 'Whether to allow rebase merges for pull requests.',
			},
			temp_clone_token: {
				type: 'string',
				description:
					'When present and non-empty, a temporary credential for read-only Git access to this repository. It expires five minutes after generation and cannot be used to push changes. Treat this value as sensitive and avoid recording it in logs.',
			},
			allow_squash_merge: {
				type: 'boolean',
				description: 'Whether to allow squash merges for pull requests.',
			},
			allow_auto_merge: {
				type: 'boolean',
				description: 'Whether to allow Auto-merge to be used on pull requests.',
			},
			delete_branch_on_merge: {
				type: 'boolean',
				description:
					'Whether to delete head branches when pull requests are merged',
			},
			allow_update_branch: {
				type: 'boolean',
				description:
					'Whether or not a pull request head branch that is behind its base branch can always be updated even if it is not required to be up to date before merging.',
			},
			use_squash_pr_title_as_default: {
				type: 'boolean',
				description:
					'Whether a squash merge commit can use the pull request title as default. **This property is closing down. Please use `squash_merge_commit_title` instead.',
			},
			squash_merge_commit_title: {
				type: 'string',
				description:
					"The default value for a squash merge commit title: - `PR_TITLE` - default to the pull request's title. - `COMMIT_OR_PR_TITLE` - default to the commit's title (if only one commit) or the pull request's title (when more than one commit).",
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
					"The default value for a merge commit title. - `PR_TITLE` - default to the pull request's title. - `MERGE_MESSAGE` - default to the classic title for a merge message (e.g., Merge pull request #123 from branch-name).",
				enum: ['PR_TITLE', 'MERGE_MESSAGE'],
			},
			merge_commit_message: {
				type: 'string',
				description:
					"The default value for a merge commit message. - `PR_TITLE` - default to the pull request's title. - `PR_BODY` - default to the pull request's body. - `BLANK` - default to a blank commit message.",
				enum: ['PR_BODY', 'PR_TITLE', 'BLANK'],
			},
			allow_merge_commit: {
				type: 'boolean',
				description: 'Whether to allow merge commits for pull requests.',
			},
			allow_forking: {
				type: 'boolean',
				description: 'Whether to allow forking this repo',
			},
			web_commit_signoff_required: {
				type: 'boolean',
				description:
					'Whether to require contributors to sign off on web-based commits',
			},
			open_issues: { type: 'integer' },
			watchers: { type: 'integer' },
			master_branch: { type: 'string' },
			starred_at: { type: 'string' },
			anonymous_access_enabled: {
				type: 'boolean',
				description:
					'Whether anonymous git access is enabled for this repository',
			},
			code_search_index_status: {
				type: 'object',
				description: 'The status of the code search index for this repository',
				properties: {
					lexical_search_ok: { type: 'boolean' },
					lexical_commit_sha: { type: 'string' },
				},
			},
		},
	}),
	'nullable-scoped-installation': () => ({
		type: 'object',
		nullable: true,
		required: [
			'permissions',
			'repository_selection',
			'single_file_name',
			'repositories_url',
			'account',
		],
		properties: {
			permissions: { $ref: 'app-permissions' },
			repository_selection: {
				type: 'string',
				description:
					"Describe whether all repositories have been selected or there's a selection involved",
				enum: ['all', 'selected'],
			},
			single_file_name: { type: 'string', nullable: true },
			has_multiple_single_files: { type: 'boolean' },
			single_file_paths: { type: 'array', items: { type: 'string' } },
			repositories_url: { type: 'string', format: 'uri' },
			account: { $ref: 'simple-user' },
		},
	}),
	'nullable-secret-scanning-first-detected-location': () => ({
		nullable: true,
		description:
			'Details on the location where the token was initially detected. This can be a commit, wiki commit, issue, discussion, pull request, or Actions job log.',
		anyOf: [
			{ $ref: 'secret-scanning-location-commit' },
			{ $ref: 'secret-scanning-location-wiki-commit' },
			{ $ref: 'secret-scanning-location-issue-title' },
			{ $ref: 'secret-scanning-location-issue-body' },
			{ $ref: 'secret-scanning-location-issue-comment' },
			{ $ref: 'secret-scanning-location-discussion-title' },
			{ $ref: 'secret-scanning-location-discussion-body' },
			{ $ref: 'secret-scanning-location-discussion-comment' },
			{ $ref: 'secret-scanning-location-pull-request-title' },
			{ $ref: 'secret-scanning-location-pull-request-body' },
			{ $ref: 'secret-scanning-location-pull-request-comment' },
			{ $ref: 'secret-scanning-location-pull-request-review' },
			{ $ref: 'secret-scanning-location-pull-request-review-comment' },
			{ $ref: 'secret-scanning-location-actions-log' },
		],
	}),
	'nullable-simple-commit': () => ({
		type: 'object',
		nullable: true,
		description: 'A commit.',
		required: ['id', 'tree_id', 'message', 'timestamp', 'author', 'committer'],
		properties: {
			id: { type: 'string', description: 'SHA for the commit' },
			tree_id: { type: 'string', description: "SHA for the commit's tree" },
			message: {
				type: 'string',
				description: 'Message describing the purpose of the commit',
			},
			timestamp: {
				type: 'string',
				format: 'date-time',
				description: 'Timestamp of the commit',
			},
			author: {
				type: 'object',
				nullable: true,
				description: 'Information about the Git author',
				required: ['name', 'email'],
				properties: {
					name: { type: 'string', description: "Name of the commit's author" },
					email: {
						type: 'string',
						format: 'email',
						description: "Git email address of the commit's author",
					},
				},
			},
			committer: {
				type: 'object',
				nullable: true,
				description: 'Information about the Git committer',
				required: ['name', 'email'],
				properties: {
					name: {
						type: 'string',
						description: "Name of the commit's committer",
					},
					email: {
						type: 'string',
						format: 'email',
						description: "Git email address of the commit's committer",
					},
				},
			},
		},
	}),
	'nullable-simple-repository': () => ({
		type: 'object',
		nullable: true,
		description: 'A GitHub repository.',
		required: [
			'archive_url',
			'assignees_url',
			'blobs_url',
			'branches_url',
			'collaborators_url',
			'comments_url',
			'commits_url',
			'compare_url',
			'contents_url',
			'contributors_url',
			'deployments_url',
			'description',
			'downloads_url',
			'events_url',
			'fork',
			'forks_url',
			'full_name',
			'git_commits_url',
			'git_refs_url',
			'git_tags_url',
			'hooks_url',
			'html_url',
			'id',
			'node_id',
			'issue_comment_url',
			'issue_events_url',
			'issues_url',
			'keys_url',
			'labels_url',
			'languages_url',
			'merges_url',
			'milestones_url',
			'name',
			'notifications_url',
			'owner',
			'private',
			'pulls_url',
			'releases_url',
			'stargazers_url',
			'statuses_url',
			'subscribers_url',
			'subscription_url',
			'tags_url',
			'teams_url',
			'trees_url',
			'url',
		],
		properties: {
			id: {
				type: 'integer',
				format: 'int64',
				description: 'A unique identifier of the repository.',
			},
			node_id: {
				type: 'string',
				description: 'The GraphQL identifier of the repository.',
			},
			name: { type: 'string', description: 'The name of the repository.' },
			full_name: {
				type: 'string',
				description: 'The full, globally unique, name of the repository.',
			},
			owner: { $ref: 'simple-user' },
			private: {
				type: 'boolean',
				description: 'Whether the repository is private.',
			},
			html_url: {
				type: 'string',
				format: 'uri',
				description: 'The URL to view the repository on GitHub.com.',
			},
			description: {
				type: 'string',
				nullable: true,
				description: 'The repository description.',
			},
			fork: {
				type: 'boolean',
				description: 'Whether the repository is a fork.',
			},
			url: {
				type: 'string',
				format: 'uri',
				description:
					'The URL to get more information about the repository from the GitHub API.',
			},
			archive_url: {
				type: 'string',
				description:
					'A template for the API URL to download the repository as an archive.',
			},
			assignees_url: {
				type: 'string',
				description:
					'A template for the API URL to list the available assignees for issues in the repository.',
			},
			blobs_url: {
				type: 'string',
				description:
					'A template for the API URL to create or retrieve a raw Git blob in the repository.',
			},
			branches_url: {
				type: 'string',
				description:
					'A template for the API URL to get information about branches in the repository.',
			},
			collaborators_url: {
				type: 'string',
				description:
					'A template for the API URL to get information about collaborators of the repository.',
			},
			comments_url: {
				type: 'string',
				description:
					'A template for the API URL to get information about comments on the repository.',
			},
			commits_url: {
				type: 'string',
				description:
					'A template for the API URL to get information about commits on the repository.',
			},
			compare_url: {
				type: 'string',
				description:
					'A template for the API URL to compare two commits or refs.',
			},
			contents_url: {
				type: 'string',
				description:
					'A template for the API URL to get the contents of the repository.',
			},
			contributors_url: {
				type: 'string',
				format: 'uri',
				description:
					'A template for the API URL to list the contributors to the repository.',
			},
			deployments_url: {
				type: 'string',
				format: 'uri',
				description: 'The API URL to list the deployments of the repository.',
			},
			downloads_url: {
				type: 'string',
				format: 'uri',
				description: 'The API URL to list the downloads on the repository.',
			},
			events_url: {
				type: 'string',
				format: 'uri',
				description: 'The API URL to list the events of the repository.',
			},
			forks_url: {
				type: 'string',
				format: 'uri',
				description: 'The API URL to list the forks of the repository.',
			},
			git_commits_url: {
				type: 'string',
				description:
					'A template for the API URL to get information about Git commits of the repository.',
			},
			git_refs_url: {
				type: 'string',
				description:
					'A template for the API URL to get information about Git refs of the repository.',
			},
			git_tags_url: {
				type: 'string',
				description:
					'A template for the API URL to get information about Git tags of the repository.',
			},
			issue_comment_url: {
				type: 'string',
				description:
					'A template for the API URL to get information about issue comments on the repository.',
			},
			issue_events_url: {
				type: 'string',
				description:
					'A template for the API URL to get information about issue events on the repository.',
			},
			issues_url: {
				type: 'string',
				description:
					'A template for the API URL to get information about issues on the repository.',
			},
			keys_url: {
				type: 'string',
				description:
					'A template for the API URL to get information about deploy keys on the repository.',
			},
			labels_url: {
				type: 'string',
				description:
					'A template for the API URL to get information about labels of the repository.',
			},
			languages_url: {
				type: 'string',
				format: 'uri',
				description:
					'The API URL to get information about the languages of the repository.',
			},
			merges_url: {
				type: 'string',
				format: 'uri',
				description: 'The API URL to merge branches in the repository.',
			},
			milestones_url: {
				type: 'string',
				description:
					'A template for the API URL to get information about milestones of the repository.',
			},
			notifications_url: {
				type: 'string',
				description:
					'A template for the API URL to get information about notifications on the repository.',
			},
			pulls_url: {
				type: 'string',
				description:
					'A template for the API URL to get information about pull requests on the repository.',
			},
			releases_url: {
				type: 'string',
				description:
					'A template for the API URL to get information about releases on the repository.',
			},
			stargazers_url: {
				type: 'string',
				format: 'uri',
				description: 'The API URL to list the stargazers on the repository.',
			},
			statuses_url: {
				type: 'string',
				description:
					'A template for the API URL to get information about statuses of a commit.',
			},
			subscribers_url: {
				type: 'string',
				format: 'uri',
				description: 'The API URL to list the subscribers on the repository.',
			},
			subscription_url: {
				type: 'string',
				format: 'uri',
				description:
					'The API URL to subscribe to notifications for this repository.',
			},
			tags_url: {
				type: 'string',
				format: 'uri',
				description:
					'The API URL to get information about tags on the repository.',
			},
			teams_url: {
				type: 'string',
				format: 'uri',
				description: 'The API URL to list the teams on the repository.',
			},
			trees_url: {
				type: 'string',
				description:
					'A template for the API URL to create or retrieve a raw Git tree of the repository.',
			},
			hooks_url: {
				type: 'string',
				format: 'uri',
				description: 'The API URL to list the hooks on the repository.',
			},
		},
	}),
	'nullable-simple-user': () => ({
		type: 'object',
		nullable: true,
		description: 'A GitHub user.',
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
		],
		properties: {
			name: { type: 'string', nullable: true },
			email: { type: 'string', nullable: true },
			login: { type: 'string' },
			id: { type: 'integer', format: 'int64' },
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
			starred_at: { type: 'string' },
			user_view_type: { type: 'string' },
		},
	}),
	'nullable-team-simple': () => ({
		type: 'object',
		nullable: true,
		description:
			'Groups of organization members that gives permissions on specified repositories.',
		required: [
			'id',
			'node_id',
			'url',
			'members_url',
			'name',
			'description',
			'permission',
			'html_url',
			'repositories_url',
			'slug',
			'type',
		],
		properties: {
			id: { type: 'integer', description: 'Unique identifier of the team' },
			node_id: { type: 'string' },
			url: { type: 'string', format: 'uri', description: 'URL for the team' },
			members_url: { type: 'string' },
			name: { type: 'string', description: 'Name of the team' },
			description: {
				type: 'string',
				nullable: true,
				description: 'Description of the team',
			},
			permission: {
				type: 'string',
				description: 'Permission that the team will have for its repositories',
			},
			privacy: {
				type: 'string',
				description: 'The level of privacy this team should have',
			},
			notification_setting: {
				type: 'string',
				description: 'The notification setting the team has set',
			},
			html_url: { type: 'string', format: 'uri' },
			repositories_url: { type: 'string', format: 'uri' },
			slug: { type: 'string' },
			ldap_dn: {
				type: 'string',
				description:
					'Distinguished Name (DN) that team maps to within LDAP environment',
			},
			type: {
				type: 'string',
				description: 'The ownership type of the team',
				enum: ['enterprise', 'organization'],
			},
			organization_id: {
				type: 'integer',
				description:
					'Unique identifier of the organization to which this team belongs',
			},
			enterprise_id: {
				type: 'integer',
				description:
					'Unique identifier of the enterprise to which this team belongs',
			},
		},
	}),
	'oidc-custom-property-inclusion': () => ({
		type: 'object',
		description: 'An OIDC custom property inclusion for repository properties',
		required: ['custom_property_name', 'inclusion_source'],
		properties: {
			custom_property_name: {
				type: 'string',
				description:
					'The name of the custom property that is included in the OIDC token',
			},
			inclusion_source: {
				type: 'string',
				description:
					'Whether the inclusion was defined at the organization or enterprise level',
				enum: ['organization', 'enterprise'],
			},
		},
	}),
	'oidc-custom-sub': () => ({
		type: 'object',
		description: 'Actions OIDC Subject customization',
		required: ['include_claim_keys'],
		properties: {
			include_claim_keys: {
				type: 'array',
				description:
					'Array of unique strings. Each claim key can only contain alphanumeric characters and underscores.',
				items: { type: 'string' },
			},
			use_immutable_subject: {
				type: 'boolean',
				description:
					'Whether to opt in to the immutable OIDC subject claim format for the organization. When `true`, new OIDC tokens will use a stable, repository-ID-based `sub` claim instead of the name-based format.',
			},
		},
	}),
	'oidc-custom-sub-repo': () => ({
		type: 'object',
		description: 'Actions OIDC subject customization for a repository',
		required: ['use_default'],
		properties: {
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
					'Whether the repository has opted in to the immutable OIDC subject claim format. When `true`, OIDC tokens will use a stable, repository-ID-based `sub` claim. If not set at the repository level, falls back to the organization-level setting.',
			},
			sub_claim_prefix: {
				type: 'string',
				description: 'The current `sub` claim prefix for this repository.',
			},
		},
	}),
	'org-hook': () => ({
		type: 'object',
		description: 'Org Hook',
		required: [
			'id',
			'url',
			'type',
			'name',
			'active',
			'events',
			'config',
			'ping_url',
			'created_at',
			'updated_at',
		],
		properties: {
			id: { type: 'integer' },
			url: { type: 'string', format: 'uri' },
			ping_url: { type: 'string', format: 'uri' },
			deliveries_url: { type: 'string', format: 'uri' },
			name: { type: 'string' },
			events: { type: 'array', items: { type: 'string' } },
			active: { type: 'boolean' },
			config: {
				type: 'object',
				properties: {
					url: { type: 'string' },
					insecure_ssl: { type: 'string' },
					content_type: { type: 'string' },
					secret: { type: 'string' },
				},
			},
			updated_at: { type: 'string', format: 'date-time' },
			created_at: { type: 'string', format: 'date-time' },
			type: { type: 'string' },
		},
	}),
	'org-membership': () => ({
		type: 'object',
		description: 'Org Membership',
		required: [
			'state',
			'role',
			'organization_url',
			'url',
			'organization',
			'user',
		],
		properties: {
			url: { type: 'string', format: 'uri' },
			state: {
				type: 'string',
				description:
					'The state of the member in the organization. The `pending` state indicates the user has not yet accepted an invitation.',
				enum: ['active', 'pending'],
			},
			role: {
				type: 'string',
				description: "The user's membership type in the organization.",
				enum: ['admin', 'member', 'billing_manager'],
			},
			direct_membership: {
				type: 'boolean',
				description:
					'Whether the user has direct membership in the organization.',
			},
			enterprise_teams_providing_indirect_membership: {
				type: 'array',
				description:
					'The slugs of the enterprise teams providing the user with indirect membership in the organization. A limit of 100 enterprise team slugs is returned.',
				maxItems: 100,
				items: { type: 'string' },
			},
			organization_url: { type: 'string', format: 'uri' },
			organization: { $ref: 'organization-simple' },
			user: { $ref: 'nullable-simple-user' },
			permissions: {
				type: 'object',
				required: ['can_create_repository'],
				properties: { can_create_repository: { type: 'boolean' } },
			},
		},
	}),
	'org-private-registry-configuration': () => ({
		type: 'object',
		description: 'Private registry configuration for an organization',
		required: [
			'name',
			'registry_type',
			'visibility',
			'created_at',
			'updated_at',
		],
		properties: {
			name: {
				type: 'string',
				description: 'The name of the private registry configuration.',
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
			auth_type: {
				type: 'string',
				description: 'The authentication type for the private registry.',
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
			url: {
				type: 'string',
				format: 'uri',
				description: 'The URL of the private registry.',
			},
			username: {
				type: 'string',
				nullable: true,
				description:
					'The username to use when authenticating with the private registry.',
			},
			replaces_base: {
				type: 'boolean',
				description:
					'Whether this private registry replaces the base registry (e.g., npmjs.org for npm, rubygems.org for rubygems). When `true`, Dependabot will only use this registry and will not fall back to the public registry. When `false` (default), Dependabot will use this registry for scoped packages but may fall back to the public registry for other packages.',
			},
			visibility: {
				type: 'string',
				description:
					'Which type of organization repositories have access to the private registry.',
				enum: ['all', 'private', 'selected'],
			},
			tenant_id: {
				type: 'string',
				description: 'The tenant ID of the Azure AD application.',
			},
			client_id: {
				type: 'string',
				description: 'The client ID of the Azure AD application.',
			},
			aws_region: { type: 'string', description: 'The AWS region.' },
			account_id: { type: 'string', description: 'The AWS account ID.' },
			role_name: { type: 'string', description: 'The AWS IAM role name.' },
			domain: { type: 'string', description: 'The CodeArtifact domain.' },
			domain_owner: {
				type: 'string',
				description: 'The CodeArtifact domain owner.',
			},
			jfrog_oidc_provider_name: {
				type: 'string',
				description: 'The JFrog OIDC provider name.',
			},
			audience: { type: 'string', description: 'The OIDC audience.' },
			identity_mapping_name: {
				type: 'string',
				description: 'The JFrog identity mapping name.',
			},
			namespace: {
				type: 'string',
				description: 'The Cloudsmith organization namespace.',
			},
			service_slug: {
				type: 'string',
				description: 'The Cloudsmith service account slug.',
			},
			api_host: { type: 'string', description: 'The Cloudsmith API host.' },
			workload_identity_provider: {
				type: 'string',
				description:
					'The full resource name of the GCP Workload Identity Provider (e.g. `projects//locations/global/workloadIdentityPools//providers/`).',
			},
			service_account: {
				type: 'string',
				description:
					'The GCP service account email to impersonate. If omitted, the federated token is used directly (direct WIF).',
			},
			created_at: { type: 'string', format: 'date-time' },
			updated_at: { type: 'string', format: 'date-time' },
		},
	}),
	'org-private-registry-configuration-with-selected-repositories': () => ({
		type: 'object',
		description: 'Private registry configuration for an organization',
		required: [
			'name',
			'registry_type',
			'visibility',
			'created_at',
			'updated_at',
		],
		properties: {
			name: {
				type: 'string',
				description: 'The name of the private registry configuration.',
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
			auth_type: {
				type: 'string',
				description: 'The authentication type for the private registry.',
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
			url: {
				type: 'string',
				format: 'uri',
				description: 'The URL of the private registry.',
			},
			username: {
				type: 'string',
				description:
					'The username to use when authenticating with the private registry.',
			},
			replaces_base: {
				type: 'boolean',
				description:
					'Whether this private registry replaces the base registry (e.g., npmjs.org for npm, rubygems.org for rubygems). When `true`, Dependabot will only use this registry and will not fall back to the public registry. When `false` (default), Dependabot will use this registry for scoped packages but may fall back to the public registry for other packages.',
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
					'An array of repository IDs that can access the organization private registry when `visibility` is set to `selected`.',
				items: { type: 'integer' },
			},
			tenant_id: {
				type: 'string',
				description: 'The tenant ID of the Azure AD application.',
			},
			client_id: {
				type: 'string',
				description: 'The client ID of the Azure AD application.',
			},
			aws_region: { type: 'string', description: 'The AWS region.' },
			account_id: { type: 'string', description: 'The AWS account ID.' },
			role_name: { type: 'string', description: 'The AWS IAM role name.' },
			domain: { type: 'string', description: 'The CodeArtifact domain.' },
			domain_owner: {
				type: 'string',
				description: 'The CodeArtifact domain owner.',
			},
			jfrog_oidc_provider_name: {
				type: 'string',
				description: 'The JFrog OIDC provider name.',
			},
			audience: { type: 'string', description: 'The OIDC audience.' },
			identity_mapping_name: {
				type: 'string',
				description: 'The JFrog identity mapping name.',
			},
			namespace: {
				type: 'string',
				description: 'The Cloudsmith organization namespace.',
			},
			service_slug: {
				type: 'string',
				description: 'The Cloudsmith service account slug.',
			},
			api_host: { type: 'string', description: 'The Cloudsmith API host.' },
			workload_identity_provider: {
				type: 'string',
				description:
					'The full resource name of the GCP Workload Identity Provider (e.g. `projects//locations/global/workloadIdentityPools//providers/`).',
			},
			service_account: {
				type: 'string',
				description:
					'The GCP service account email to impersonate. If omitted, the federated token is used directly (direct WIF).',
			},
			created_at: { type: 'string', format: 'date-time' },
			updated_at: { type: 'string', format: 'date-time' },
		},
	}),
	'org-repo-custom-property-values': () => ({
		type: 'object',
		description: 'List of custom property values for a repository',
		required: [
			'repository_id',
			'repository_name',
			'repository_full_name',
			'properties',
		],
		properties: {
			repository_id: { type: 'integer' },
			repository_name: { type: 'string' },
			repository_full_name: { type: 'string' },
			properties: {
				type: 'array',
				description: 'List of custom property names and associated values',
				items: { $ref: 'custom-property-value' },
			},
		},
	}),
	'org-rules': () => ({
		type: 'object',
		description: 'A repository rule.',
		oneOf: [
			{ $ref: 'repository-rule-creation' },
			{ $ref: 'repository-rule-update' },
			{ $ref: 'repository-rule-deletion' },
			{ $ref: 'repository-rule-required-linear-history' },
			{ $ref: 'repository-rule-required-deployments' },
			{ $ref: 'repository-rule-required-signatures' },
			{ $ref: 'repository-rule-pull-request' },
			{ $ref: 'repository-rule-required-status-checks' },
			{ $ref: 'repository-rule-non-fast-forward' },
			{ $ref: 'repository-rule-commit-message-pattern' },
			{ $ref: 'repository-rule-commit-author-email-pattern' },
			{ $ref: 'repository-rule-committer-email-pattern' },
			{ $ref: 'repository-rule-branch-name-pattern' },
			{ $ref: 'repository-rule-tag-name-pattern' },
			{ $ref: 'repository-rule-file-path-restriction' },
			{ $ref: 'repository-rule-max-file-path-length' },
			{ $ref: 'repository-rule-file-extension-restriction' },
			{ $ref: 'repository-rule-max-file-size' },
			{ $ref: 'repository-rule-workflows' },
			{ $ref: 'repository-rule-code-scanning' },
			{ $ref: 'repository-rule-copilot-code-review' },
		],
	}),
	'org-ruleset-conditions': () => ({
		type: 'object',
		description:
			'Conditions for an organization ruleset. The branch and tag rulesets conditions object should contain both `repository_name` and `ref_name` properties, or both `repository_id` and `ref_name` properties, or both `repository_property` and `ref_name` properties. The push rulesets conditions object does not require the `ref_name` property. For repository policy rulesets, the conditions object should only contain the `repository_name`, the `repository_id`, or the `repository_property`.',
		oneOf: [
			{
				type: 'object',
				description:
					'Conditions to target repositories by name and refs by name',
				allOf: [
					{ $ref: 'repository-ruleset-conditions' },
					{ $ref: 'repository-ruleset-conditions-repository-name-target' },
				],
			},
			{
				type: 'object',
				description: 'Conditions to target repositories by id and refs by name',
				allOf: [
					{ $ref: 'repository-ruleset-conditions' },
					{ $ref: 'repository-ruleset-conditions-repository-id-target' },
				],
			},
			{
				type: 'object',
				description:
					'Conditions to target repositories by property and refs by name',
				allOf: [
					{ $ref: 'repository-ruleset-conditions' },
					{ $ref: 'repository-ruleset-conditions-repository-property-target' },
				],
			},
		],
	}),
	'organization-actions-secret': () => ({
		type: 'object',
		description: 'Secrets for GitHub Actions for an organization.',
		required: ['name', 'created_at', 'updated_at', 'visibility'],
		properties: {
			name: { type: 'string', description: 'The name of the secret.' },
			created_at: { type: 'string', format: 'date-time' },
			updated_at: { type: 'string', format: 'date-time' },
			visibility: {
				type: 'string',
				description: 'Visibility of a secret',
				enum: ['all', 'private', 'selected'],
			},
			selected_repositories_url: { type: 'string', format: 'uri' },
		},
	}),
	'organization-actions-variable': () => ({
		type: 'object',
		description: 'Organization variable for GitHub Actions.',
		required: ['name', 'value', 'created_at', 'updated_at', 'visibility'],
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
			visibility: {
				type: 'string',
				description: 'Visibility of a variable',
				enum: ['all', 'private', 'selected'],
			},
			selected_repositories_url: { type: 'string', format: 'uri' },
		},
	}),
	'organization-copilot-code-review-policy': () => ({
		type: 'object',
		description:
			"The organization's configured and effective Copilot code review policy.",
		required: ['configured_state', 'effective_state', 'editable', 'managed_by'],
		properties: {
			configured_state: {
				type: 'string',
				nullable: true,
				description:
					'The policy stored for the organization. Null means the organization has not configured a policy.',
				enum: ['enabled', 'disabled', null],
			},
			effective_state: {
				type: 'string',
				description:
					'The policy that applies to the organization after enterprise policy is considered.',
				enum: ['enabled', 'disabled'],
			},
			editable: {
				type: 'boolean',
				description:
					'Whether organization administrators can update the policy.',
			},
			managed_by: {
				type: 'string',
				description:
					'Whether the enterprise or the organization controls the policy.',
				enum: ['enterprise', 'organization'],
			},
		},
	}),
	'organization-copilot-code-review-runner': () => ({
		type: 'object',
		description:
			'The effective runner configuration that Copilot code review uses for the organization.',
		required: [
			'runner_type',
			'runner_labels',
			'runner_group_name',
			'allow_repository_customization',
			'configured_by',
		],
		properties: {
			runner_type: {
				type: 'string',
				description:
					'The type of runner. `standard` uses GitHub-hosted runners. `labeled` uses runners that match the configured labels or runner group.',
				enum: ['standard', 'labeled'],
			},
			runner_labels: {
				type: 'array',
				description: 'The runner labels used for a labeled runner.',
				items: { type: 'string' },
			},
			runner_group_name: {
				type: 'string',
				nullable: true,
				description:
					'The runner group used for a labeled runner, or null when none is set.',
			},
			allow_repository_customization: {
				type: 'boolean',
				description:
					'Whether repositories can use their own runner configuration.',
			},
			configured_by: {
				type: 'string',
				description:
					"Which configuration the values come from. `code_review` means the organization has saved a Copilot code review runner configuration. `coding_agent` means it has not, and the values are inherited from the organization's Copilot coding agent runner configuration.",
				enum: ['code_review', 'coding_agent'],
			},
		},
	}),
	'organization-copilot-code-review-settings': () => ({
		type: 'object',
		description: "The organization's Copilot code review settings.",
		required: ['default_review_effort', 'available_review_efforts'],
		properties: {
			default_review_effort: {
				type: 'object',
				description:
					'The default review effort for repositories in the organization that do not choose their own. For more information, see [Review effort level](https://docs.github.com/copilot/concepts/agent-capabilities/agent-powered-workflows-and-operations/code-review#review-effort-level).',
				required: [
					'configured',
					'effective',
					'github_default',
					'editable',
					'managed_by',
				],
				properties: {
					configured: {
						type: 'string',
						nullable: true,
						description:
							'The review effort stored for the organization. Null means the organization inherits the default, or has stored a value that is not currently available.',
					},
					effective: {
						type: 'string',
						description:
							'The review effort that repositories without their own setting use. When that effort is not currently available for the organization, this reports the fallback effort instead.',
					},
					github_default: {
						type: 'string',
						description:
							"The review effort the organization inherits when it does not configure one. This is the enterprise default when one applies, otherwise GitHub's default.",
					},
					editable: {
						type: 'boolean',
						description:
							'Whether organization administrators can update the setting.',
					},
					managed_by: {
						type: 'string',
						description:
							'Whether the enterprise or the organization controls the setting.',
						enum: ['enterprise', 'organization'],
					},
				},
			},
			available_review_efforts: {
				type: 'array',
				description:
					'The review efforts that can currently be set for this organization, in display order.',
				items: { type: 'string' },
			},
		},
	}),
	'organization-dependabot-secret': () => ({
		type: 'object',
		description: 'Secrets for GitHub Dependabot for an organization.',
		required: ['name', 'created_at', 'updated_at', 'visibility'],
		properties: {
			name: { type: 'string', description: 'The name of the secret.' },
			created_at: { type: 'string', format: 'date-time' },
			updated_at: { type: 'string', format: 'date-time' },
			visibility: {
				type: 'string',
				description: 'Visibility of a secret',
				enum: ['all', 'private', 'selected'],
			},
			selected_repositories_url: { type: 'string', format: 'uri' },
		},
	}),
	'organization-external-property-installation': () => ({
		type: 'object',
		description:
			"A GitHub App installation that has been registered to read and write an organization's external custom properties, together with the display name assigned to it.",
		required: ['display_name', 'installation'],
		properties: {
			display_name: {
				type: 'string',
				description:
					"The display name assigned to the app installation's external custom properties in the organization.",
			},
			installation: {
				type: 'object',
				description: 'The GitHub App installation that was registered.',
				required: ['id'],
				properties: {
					id: {
						type: 'integer',
						description:
							'The unique identifier of the GitHub App installation.',
					},
				},
			},
		},
	}),
	'organization-full': () => ({
		type: 'object',
		description: 'Organization Full',
		required: [
			'login',
			'url',
			'id',
			'node_id',
			'repos_url',
			'events_url',
			'hooks_url',
			'issues_url',
			'members_url',
			'public_members_url',
			'avatar_url',
			'description',
			'html_url',
			'has_organization_projects',
			'has_repository_projects',
			'public_repos',
			'public_gists',
			'followers',
			'following',
			'type',
			'created_at',
			'updated_at',
			'archived_at',
		],
		properties: {
			login: { type: 'string' },
			id: { type: 'integer' },
			node_id: { type: 'string' },
			url: { type: 'string', format: 'uri' },
			repos_url: { type: 'string', format: 'uri' },
			events_url: { type: 'string', format: 'uri' },
			hooks_url: { type: 'string' },
			issues_url: { type: 'string' },
			members_url: { type: 'string' },
			public_members_url: { type: 'string' },
			avatar_url: { type: 'string' },
			description: { type: 'string', nullable: true },
			name: { type: 'string' },
			company: { type: 'string', nullable: true },
			blog: { type: 'string', format: 'uri', nullable: true },
			location: { type: 'string', nullable: true },
			email: { type: 'string', format: 'email', nullable: true },
			twitter_username: { type: 'string', nullable: true },
			is_verified: { type: 'boolean' },
			has_organization_projects: { type: 'boolean' },
			has_repository_projects: { type: 'boolean' },
			public_repos: { type: 'integer' },
			public_gists: { type: 'integer' },
			followers: { type: 'integer' },
			following: { type: 'integer' },
			html_url: { type: 'string', format: 'uri' },
			type: { type: 'string' },
			total_private_repos: { type: 'integer' },
			owned_private_repos: { type: 'integer' },
			private_gists: { type: 'integer', nullable: true },
			disk_usage: { type: 'integer', nullable: true },
			collaborators: {
				type: 'integer',
				nullable: true,
				description:
					'The number of collaborators on private repositories. This field may be null if the number of private repositories is over 50,000.',
			},
			billing_email: { type: 'string', format: 'email', nullable: true },
			plan: {
				type: 'object',
				required: ['name', 'space', 'private_repos'],
				properties: {
					name: { type: 'string' },
					space: { type: 'integer' },
					private_repos: { type: 'integer' },
					filled_seats: { type: 'integer' },
					seats: { type: 'integer' },
				},
			},
			default_repository_permission: { type: 'string', nullable: true },
			default_repository_branch: {
				type: 'string',
				nullable: true,
				description:
					'The default branch for repositories created in this organization.',
			},
			members_can_create_repositories: { type: 'boolean', nullable: true },
			two_factor_requirement_enabled: { type: 'boolean', nullable: true },
			members_allowed_repository_creation_type: { type: 'string' },
			members_can_create_public_repositories: { type: 'boolean' },
			members_can_create_private_repositories: { type: 'boolean' },
			members_can_create_internal_repositories: { type: 'boolean' },
			members_can_create_pages: { type: 'boolean' },
			members_can_create_public_pages: { type: 'boolean' },
			members_can_create_private_pages: { type: 'boolean' },
			members_can_delete_repositories: { type: 'boolean' },
			members_can_change_repo_visibility: { type: 'boolean' },
			members_can_invite_outside_collaborators: { type: 'boolean' },
			members_can_delete_issues: { type: 'boolean' },
			display_commenter_full_name_setting_enabled: { type: 'boolean' },
			readers_can_create_discussions: { type: 'boolean' },
			members_can_create_teams: { type: 'boolean' },
			members_can_view_dependency_insights: { type: 'boolean' },
			members_can_fork_private_repositories: {
				type: 'boolean',
				nullable: true,
			},
			web_commit_signoff_required: { type: 'boolean' },
			advanced_security_enabled_for_new_repositories: {
				type: 'boolean',
				description:
					'**Endpoint closing down notice.** Please use [code security configurations](https://docs.github.com/rest/code-security/configurations) instead. Whether GitHub Advanced Security is enabled for new repositories and repositories transferred to this organization. This field is only visible to organization owners or members of a team with the security manager role.',
			},
			dependabot_alerts_enabled_for_new_repositories: {
				type: 'boolean',
				description:
					'**Endpoint closing down notice.** Please use [code security configurations](https://docs.github.com/rest/code-security/configurations) instead. Whether Dependabot alerts are automatically enabled for new repositories and repositories transferred to this organization. This field is only visible to organization owners or members of a team with the security manager role.',
			},
			dependabot_security_updates_enabled_for_new_repositories: {
				type: 'boolean',
				description:
					'**Endpoint closing down notice.** Please use [code security configurations](https://docs.github.com/rest/code-security/configurations) instead. Whether Dependabot security updates are automatically enabled for new repositories and repositories transferred to this organization. This field is only visible to organization owners or members of a team with the security manager role.',
			},
			dependency_graph_enabled_for_new_repositories: {
				type: 'boolean',
				description:
					'**Endpoint closing down notice.** Please use [code security configurations](https://docs.github.com/rest/code-security/configurations) instead. Whether dependency graph is automatically enabled for new repositories and repositories transferred to this organization. This field is only visible to organization owners or members of a team with the security manager role.',
			},
			secret_scanning_enabled_for_new_repositories: {
				type: 'boolean',
				description:
					'**Endpoint closing down notice.** Please use [code security configurations](https://docs.github.com/rest/code-security/configurations) instead. Whether secret scanning is automatically enabled for new repositories and repositories transferred to this organization. This field is only visible to organization owners or members of a team with the security manager role.',
			},
			secret_scanning_push_protection_enabled_for_new_repositories: {
				type: 'boolean',
				description:
					'**Endpoint closing down notice.** Please use [code security configurations](https://docs.github.com/rest/code-security/configurations) instead. Whether secret scanning push protection is automatically enabled for new repositories and repositories transferred to this organization. This field is only visible to organization owners or members of a team with the security manager role.',
			},
			secret_scanning_push_protection_custom_link_enabled: {
				type: 'boolean',
				description:
					'Whether a custom link is shown to contributors who are blocked from pushing a secret by push protection.',
			},
			secret_scanning_push_protection_custom_link: {
				type: 'string',
				nullable: true,
				description:
					'An optional URL string to display to contributors who are blocked from pushing a secret.',
			},
			created_at: { type: 'string', format: 'date-time' },
			updated_at: { type: 'string', format: 'date-time' },
			archived_at: { type: 'string', format: 'date-time', nullable: true },
			deploy_keys_enabled_for_repositories: {
				type: 'boolean',
				description:
					'Controls whether or not deploy keys may be added and used for repositories in the organization.',
			},
		},
	}),
	'organization-invitation': () => ({
		type: 'object',
		description: 'Organization Invitation',
		required: [
			'id',
			'login',
			'email',
			'role',
			'created_at',
			'inviter',
			'team_count',
			'invitation_teams_url',
			'node_id',
		],
		properties: {
			id: { type: 'integer', format: 'int64' },
			login: { type: 'string', nullable: true },
			email: { type: 'string', nullable: true },
			role: { type: 'string' },
			created_at: { type: 'string' },
			failed_at: { type: 'string', nullable: true },
			failed_reason: { type: 'string', nullable: true },
			inviter: { $ref: 'simple-user' },
			team_count: { type: 'integer' },
			node_id: { type: 'string' },
			invitation_teams_url: { type: 'string' },
			invitation_source: { type: 'string' },
		},
	}),
	'organization-programmatic-access-grant': () => ({
		type: 'object',
		description:
			'Minimal representation of an organization programmatic access grant for enumerations',
		required: [
			'id',
			'owner',
			'repository_selection',
			'repositories_url',
			'permissions',
			'access_granted_at',
			'token_id',
			'token_name',
			'token_expired',
			'token_expires_at',
			'token_last_used_at',
		],
		properties: {
			id: {
				type: 'integer',
				description:
					'Unique identifier of the fine-grained personal access token grant. The `pat_id` used to get details about an approved fine-grained personal access token.',
			},
			owner: { $ref: 'simple-user' },
			repository_selection: {
				type: 'string',
				description: 'Type of repository selection requested.',
				enum: ['none', 'all', 'subset'],
			},
			repositories_url: {
				type: 'string',
				description:
					'URL to the list of repositories the fine-grained personal access token can access. Only follow when `repository_selection` is `subset`.',
			},
			permissions: {
				type: 'object',
				description:
					'Permissions requested, categorized by type of permission.',
				properties: {
					organization: {
						type: 'object',
						additionalProperties: { type: 'string' },
					},
					repository: {
						type: 'object',
						additionalProperties: { type: 'string' },
					},
					other: { type: 'object', additionalProperties: { type: 'string' } },
				},
			},
			access_granted_at: {
				type: 'string',
				description:
					'Date and time when the fine-grained personal access token was approved to access the organization.',
			},
			token_id: {
				type: 'integer',
				description:
					"Unique identifier of the user's token. This field can also be found in audit log events and the organization's settings for their PAT grants.",
			},
			token_name: {
				type: 'string',
				description:
					"The name given to the user's token. This field can also be found in an organization's settings page for Active Tokens.",
			},
			token_expired: {
				type: 'boolean',
				description:
					'Whether the associated fine-grained personal access token has expired.',
			},
			token_expires_at: {
				type: 'string',
				nullable: true,
				description:
					'Date and time when the associated fine-grained personal access token expires.',
			},
			token_last_used_at: {
				type: 'string',
				nullable: true,
				description:
					'Date and time when the associated fine-grained personal access token was last used for authentication.',
			},
		},
	}),
	'organization-programmatic-access-grant-request': () => ({
		type: 'object',
		description:
			'Minimal representation of an organization programmatic access grant request for enumerations',
		required: [
			'id',
			'reason',
			'owner',
			'repository_selection',
			'repositories_url',
			'permissions',
			'created_at',
			'token_id',
			'token_name',
			'token_expired',
			'token_expires_at',
			'token_last_used_at',
		],
		properties: {
			id: {
				type: 'integer',
				description:
					'Unique identifier of the request for access via fine-grained personal access token. The `pat_request_id` used to review PAT requests.',
			},
			reason: {
				type: 'string',
				nullable: true,
				description: 'Reason for requesting access.',
			},
			owner: { $ref: 'simple-user' },
			repository_selection: {
				type: 'string',
				description: 'Type of repository selection requested.',
				enum: ['none', 'all', 'subset'],
			},
			repositories_url: {
				type: 'string',
				description:
					'URL to the list of repositories requested to be accessed via fine-grained personal access token. Should only be followed when `repository_selection` is `subset`.',
			},
			permissions: {
				type: 'object',
				description:
					'Permissions requested, categorized by type of permission.',
				properties: {
					organization: {
						type: 'object',
						additionalProperties: { type: 'string' },
					},
					repository: {
						type: 'object',
						additionalProperties: { type: 'string' },
					},
					other: { type: 'object', additionalProperties: { type: 'string' } },
				},
			},
			created_at: {
				type: 'string',
				description: 'Date and time when the request for access was created.',
			},
			token_id: {
				type: 'integer',
				description:
					"Unique identifier of the user's token. This field can also be found in audit log events and the organization's settings for their PAT grants.",
			},
			token_name: {
				type: 'string',
				description:
					"The name given to the user's token. This field can also be found in an organization's settings page for Active Tokens.",
			},
			token_expired: {
				type: 'boolean',
				description:
					'Whether the associated fine-grained personal access token has expired.',
			},
			token_expires_at: {
				type: 'string',
				nullable: true,
				description:
					'Date and time when the associated fine-grained personal access token expires.',
			},
			token_last_used_at: {
				type: 'string',
				nullable: true,
				description:
					'Date and time when the associated fine-grained personal access token was last used for authentication.',
			},
		},
	}),
	'organization-role': () => ({
		type: 'object',
		description: 'Organization roles',
		required: [
			'id',
			'name',
			'permissions',
			'organization',
			'created_at',
			'updated_at',
		],
		properties: {
			id: {
				type: 'integer',
				format: 'int64',
				description: 'The unique identifier of the role.',
			},
			name: { type: 'string', description: 'The name of the role.' },
			description: {
				type: 'string',
				nullable: true,
				description:
					'A short description about who this role is for or what permissions it grants.',
			},
			base_role: {
				type: 'string',
				nullable: true,
				description:
					'The system role from which this role inherits permissions.',
				enum: ['read', 'triage', 'moderate', 'write', 'maintain', 'admin'],
			},
			source: {
				type: 'string',
				nullable: true,
				description:
					'Source answers the question, "where did this role come from?"',
				enum: ['Organization', 'Enterprise', 'Predefined'],
			},
			permissions: {
				type: 'array',
				description: 'A list of permissions included in this role.',
				items: { type: 'string' },
			},
			organization: { $ref: 'nullable-simple-user' },
			created_at: {
				type: 'string',
				format: 'date-time',
				description: 'The date and time the role was created.',
			},
			updated_at: {
				type: 'string',
				format: 'date-time',
				description: 'The date and time the role was last updated.',
			},
		},
	}),
	'organization-secret-scanning-alert': () => ({
		type: 'object',
		properties: {
			number: { $ref: 'alert-number' },
			created_at: { $ref: 'alert-created-at' },
			updated_at: { $ref: 'nullable-alert-updated-at' },
			url: { $ref: 'alert-url' },
			html_url: { $ref: 'alert-html-url' },
			locations_url: {
				type: 'string',
				format: 'uri',
				description: 'The REST API URL of the code locations for this alert.',
			},
			state: { $ref: 'secret-scanning-alert-state' },
			resolution: { $ref: 'secret-scanning-alert-resolution' },
			resolved_at: {
				type: 'string',
				format: 'date-time',
				nullable: true,
				description:
					'The time that the alert was resolved in ISO 8601 format: `YYYY-MM-DDTHH:MM:SSZ`.',
			},
			resolved_by: { $ref: 'nullable-simple-user' },
			secret_type: {
				type: 'string',
				description: 'The type of secret that secret scanning detected.',
			},
			secret_type_display_name: {
				type: 'string',
				description:
					'User-friendly name for the detected secret, matching the `secret_type`. For a list of built-in patterns, see "[Supported secret scanning patterns](https://docs.github.com/code-security/secret-scanning/introduction/supported-secret-scanning-patterns#supported-secrets)."',
			},
			provider: {
				type: 'string',
				nullable: true,
				description: 'The provider of the secret that was detected.',
			},
			provider_slug: {
				type: 'string',
				nullable: true,
				description:
					'The slug identifier for the provider of the secret that was detected. Use this value for filtering by provider with the `providers` or `exclude_providers` parameters.',
			},
			secret: { type: 'string', description: 'The secret that was detected.' },
			repository: { $ref: 'simple-repository' },
			push_protection_bypassed: {
				type: 'boolean',
				nullable: true,
				description:
					'Whether push protection was bypassed for the detected secret.',
			},
			push_protection_bypassed_by: { $ref: 'nullable-simple-user' },
			push_protection_bypassed_at: {
				type: 'string',
				format: 'date-time',
				nullable: true,
				description:
					'The time that push protection was bypassed in ISO 8601 format: `YYYY-MM-DDTHH:MM:SSZ`.',
			},
			push_protection_bypass_request_reviewer: { $ref: 'nullable-simple-user' },
			push_protection_bypass_request_reviewer_comment: {
				type: 'string',
				nullable: true,
				description:
					'An optional comment when reviewing a push protection bypass.',
			},
			push_protection_bypass_request_comment: {
				type: 'string',
				nullable: true,
				description:
					'An optional comment when requesting a push protection bypass.',
			},
			push_protection_bypass_request_html_url: {
				type: 'string',
				format: 'uri',
				nullable: true,
				description: 'The URL to a push protection bypass request.',
			},
			resolution_comment: {
				type: 'string',
				nullable: true,
				description:
					'The comment that was optionally added when this alert was closed',
			},
			validity: {
				type: 'string',
				description: 'The token status as of the latest validity check.',
				enum: ['active', 'inactive', 'unknown'],
			},
			publicly_leaked: {
				type: 'boolean',
				nullable: true,
				description: 'Whether the secret was publicly leaked.',
			},
			multi_repo: {
				type: 'boolean',
				nullable: true,
				description:
					'Whether the detected secret was found in multiple repositories in the same organization or enterprise.',
			},
			is_base64_encoded: {
				type: 'boolean',
				nullable: true,
				description:
					'A boolean value representing whether or not alert is base64 encoded',
			},
			first_location_detected: {
				$ref: 'nullable-secret-scanning-first-detected-location',
			},
			has_more_locations: {
				type: 'boolean',
				description:
					'A boolean value representing whether or not the token in the alert was detected in more than one location.',
			},
			assigned_to: { $ref: 'nullable-simple-user' },
			closure_request_comment: {
				type: 'string',
				nullable: true,
				description: 'An optional comment from the closure request author.',
			},
			closure_request_reviewer_comment: {
				type: 'string',
				nullable: true,
				description: 'An optional comment from the closure request reviewer.',
			},
			closure_request_reviewer: { $ref: 'nullable-simple-user' },
		},
	}),
	'organization-simple': () => ({
		type: 'object',
		description: 'A GitHub organization.',
		required: [
			'login',
			'url',
			'id',
			'node_id',
			'repos_url',
			'events_url',
			'hooks_url',
			'issues_url',
			'members_url',
			'public_members_url',
			'avatar_url',
			'description',
		],
		properties: {
			login: { type: 'string' },
			id: { type: 'integer' },
			node_id: { type: 'string' },
			url: { type: 'string', format: 'uri' },
			repos_url: { type: 'string', format: 'uri' },
			events_url: { type: 'string', format: 'uri' },
			hooks_url: { type: 'string' },
			issues_url: { type: 'string' },
			members_url: { type: 'string' },
			public_members_url: { type: 'string' },
			avatar_url: { type: 'string' },
			description: { type: 'string', nullable: true },
		},
	}),
	package: () => ({
		type: 'object',
		description: 'A software package',
		required: [
			'id',
			'name',
			'package_type',
			'visibility',
			'url',
			'html_url',
			'version_count',
			'created_at',
			'updated_at',
		],
		properties: {
			id: { type: 'integer', description: 'Unique identifier of the package.' },
			name: { type: 'string', description: 'The name of the package.' },
			package_type: {
				type: 'string',
				enum: ['npm', 'maven', 'rubygems', 'docker', 'nuget', 'container'],
			},
			url: { type: 'string' },
			html_url: { type: 'string' },
			version_count: {
				type: 'integer',
				description: 'The number of versions of the package.',
			},
			visibility: { type: 'string', enum: ['private', 'public'] },
			owner: { $ref: 'nullable-simple-user' },
			repository: { $ref: 'nullable-minimal-repository' },
			created_at: { type: 'string', format: 'date-time' },
			updated_at: { type: 'string', format: 'date-time' },
		},
	}),
	'package-version': () => ({
		type: 'object',
		description: 'A version of a software package',
		required: [
			'id',
			'name',
			'url',
			'package_html_url',
			'created_at',
			'updated_at',
		],
		properties: {
			id: {
				type: 'integer',
				description: 'Unique identifier of the package version.',
			},
			name: { type: 'string', description: 'The name of the package version.' },
			url: { type: 'string' },
			package_html_url: { type: 'string' },
			html_url: { type: 'string' },
			license: { type: 'string' },
			description: { type: 'string' },
			created_at: { type: 'string', format: 'date-time' },
			updated_at: { type: 'string', format: 'date-time' },
			deleted_at: { type: 'string', format: 'date-time' },
			metadata: {
				type: 'object',
				required: ['package_type'],
				properties: {
					package_type: {
						type: 'string',
						enum: ['npm', 'maven', 'rubygems', 'docker', 'nuget', 'container'],
					},
					container: {
						type: 'object',
						required: ['tags'],
						properties: { tags: { type: 'array', items: { type: 'string' } } },
					},
					docker: {
						type: 'object',
						required: ['tags'],
						properties: { tag: { type: 'array', items: { type: 'string' } } },
					},
				},
			},
		},
	}),
	page: () => ({
		type: 'object',
		description: 'The configuration for GitHub Pages for a repository.',
		required: ['url', 'status', 'cname', 'custom_404', 'public'],
		properties: {
			url: {
				type: 'string',
				format: 'uri',
				description: 'The API address for accessing this Page resource.',
			},
			status: {
				type: 'string',
				nullable: true,
				description: 'The status of the most recent build of the Page.',
				enum: ['built', 'building', 'errored'],
			},
			cname: {
				type: 'string',
				nullable: true,
				description: "The Pages site's custom domain",
			},
			protected_domain_state: {
				type: 'string',
				nullable: true,
				description: 'The state if the domain is verified',
				enum: ['pending', 'verified', 'unverified'],
			},
			pending_domain_unverified_at: {
				type: 'string',
				format: 'date-time',
				nullable: true,
				description: 'The timestamp when a pending domain becomes unverified.',
			},
			custom_404: {
				type: 'boolean',
				description: 'Whether the Page has a custom 404 page.',
			},
			html_url: {
				type: 'string',
				format: 'uri',
				description: 'The web address the Page can be accessed from.',
			},
			build_type: {
				type: 'string',
				nullable: true,
				description: 'The process in which the Page will be built.',
				enum: ['legacy', 'workflow'],
			},
			source: { $ref: 'pages-source-hash' },
			public: {
				type: 'boolean',
				description:
					'Whether the GitHub Pages site is publicly visible. If set to `true`, the site is accessible to anyone on the internet. If set to `false`, the site will only be accessible to users who have at least `read` access to the repository that published the site.',
			},
			https_certificate: { $ref: 'pages-https-certificate' },
			https_enforced: {
				type: 'boolean',
				description: 'Whether https is enabled on the domain',
			},
		},
	}),
	'page-build': () => ({
		type: 'object',
		description: 'Page Build',
		required: [
			'url',
			'status',
			'error',
			'pusher',
			'commit',
			'duration',
			'created_at',
			'updated_at',
		],
		properties: {
			url: { type: 'string', format: 'uri' },
			status: { type: 'string' },
			error: {
				type: 'object',
				required: ['message'],
				properties: { message: { type: 'string', nullable: true } },
			},
			pusher: { $ref: 'nullable-simple-user' },
			commit: { type: 'string' },
			duration: { type: 'integer' },
			created_at: { type: 'string', format: 'date-time' },
			updated_at: { type: 'string', format: 'date-time' },
		},
	}),
	'page-build-status': () => ({
		type: 'object',
		description: 'Page Build Status',
		required: ['url', 'status'],
		properties: {
			url: { type: 'string', format: 'uri' },
			status: { type: 'string' },
		},
	}),
	'page-deployment': () => ({
		type: 'object',
		description: 'The GitHub Pages deployment status.',
		required: ['id', 'status_url', 'page_url'],
		properties: {
			id: {
				description:
					'The ID of the GitHub Pages deployment. This is the Git SHA of the deployed commit.',
				oneOf: [{ type: 'integer' }, { type: 'string' }],
			},
			status_url: {
				type: 'string',
				format: 'uri',
				description: 'The URI to monitor GitHub Pages deployment status.',
			},
			page_url: {
				type: 'string',
				format: 'uri',
				description: 'The URI to the deployed GitHub Pages.',
			},
			preview_url: {
				type: 'string',
				format: 'uri',
				description: 'The URI to the deployed GitHub Pages preview.',
			},
		},
	}),
	'pages-deployment-status': () => ({
		type: 'object',
		properties: {
			status: {
				type: 'string',
				description: 'The current status of the deployment.',
				enum: [
					'deployment_in_progress',
					'syncing_files',
					'finished_file_sync',
					'updating_pages',
					'purging_cdn',
					'deployment_cancelled',
					'deployment_failed',
					'deployment_content_failed',
					'deployment_attempt_error',
					'deployment_lost',
					'succeed',
				],
			},
		},
	}),
	'pages-health-check': () => ({
		type: 'object',
		description: 'Pages Health Check Status',
		properties: {
			domain: {
				type: 'object',
				properties: {
					host: { type: 'string' },
					uri: { type: 'string' },
					nameservers: { type: 'string' },
					dns_resolves: { type: 'boolean' },
					is_proxied: { type: 'boolean', nullable: true },
					is_cloudflare_ip: { type: 'boolean', nullable: true },
					is_fastly_ip: { type: 'boolean', nullable: true },
					is_old_ip_address: { type: 'boolean', nullable: true },
					is_a_record: { type: 'boolean', nullable: true },
					has_cname_record: { type: 'boolean', nullable: true },
					has_mx_records_present: { type: 'boolean', nullable: true },
					is_valid_domain: { type: 'boolean' },
					is_apex_domain: { type: 'boolean' },
					should_be_a_record: { type: 'boolean', nullable: true },
					is_cname_to_github_user_domain: { type: 'boolean', nullable: true },
					is_cname_to_pages_dot_github_dot_com: {
						type: 'boolean',
						nullable: true,
					},
					is_cname_to_fastly: { type: 'boolean', nullable: true },
					is_pointed_to_github_pages_ip: { type: 'boolean', nullable: true },
					is_non_github_pages_ip_present: { type: 'boolean', nullable: true },
					is_pages_domain: { type: 'boolean' },
					is_served_by_pages: { type: 'boolean', nullable: true },
					is_valid: { type: 'boolean' },
					reason: { type: 'string', nullable: true },
					responds_to_https: { type: 'boolean' },
					enforces_https: { type: 'boolean' },
					https_error: { type: 'string', nullable: true },
					is_https_eligible: { type: 'boolean', nullable: true },
					caa_error: { type: 'string', nullable: true },
				},
			},
			alt_domain: {
				type: 'object',
				nullable: true,
				properties: {
					host: { type: 'string' },
					uri: { type: 'string' },
					nameservers: { type: 'string' },
					dns_resolves: { type: 'boolean' },
					is_proxied: { type: 'boolean', nullable: true },
					is_cloudflare_ip: { type: 'boolean', nullable: true },
					is_fastly_ip: { type: 'boolean', nullable: true },
					is_old_ip_address: { type: 'boolean', nullable: true },
					is_a_record: { type: 'boolean', nullable: true },
					has_cname_record: { type: 'boolean', nullable: true },
					has_mx_records_present: { type: 'boolean', nullable: true },
					is_valid_domain: { type: 'boolean' },
					is_apex_domain: { type: 'boolean' },
					should_be_a_record: { type: 'boolean', nullable: true },
					is_cname_to_github_user_domain: { type: 'boolean', nullable: true },
					is_cname_to_pages_dot_github_dot_com: {
						type: 'boolean',
						nullable: true,
					},
					is_cname_to_fastly: { type: 'boolean', nullable: true },
					is_pointed_to_github_pages_ip: { type: 'boolean', nullable: true },
					is_non_github_pages_ip_present: { type: 'boolean', nullable: true },
					is_pages_domain: { type: 'boolean' },
					is_served_by_pages: { type: 'boolean', nullable: true },
					is_valid: { type: 'boolean' },
					reason: { type: 'string', nullable: true },
					responds_to_https: { type: 'boolean' },
					enforces_https: { type: 'boolean' },
					https_error: { type: 'string', nullable: true },
					is_https_eligible: { type: 'boolean', nullable: true },
					caa_error: { type: 'string', nullable: true },
				},
			},
		},
	}),
	'pages-https-certificate': () => ({
		type: 'object',
		required: ['state', 'description', 'domains'],
		properties: {
			state: {
				type: 'string',
				enum: [
					'new',
					'authorization_created',
					'authorization_pending',
					'authorized',
					'authorization_revoked',
					'issued',
					'uploaded',
					'approved',
					'errored',
					'bad_authz',
					'destroy_pending',
					'dns_changed',
				],
			},
			description: { type: 'string' },
			domains: {
				type: 'array',
				description:
					'Array of the domain set and its alternate name (if it is configured)',
				items: { type: 'string' },
			},
			expires_at: { type: 'string', format: 'date' },
		},
	}),
	'pages-source-hash': () => ({
		type: 'object',
		required: ['branch', 'path'],
		properties: { branch: { type: 'string' }, path: { type: 'string' } },
	}),
	'parent-issue-added-issue-event': () => ({
		type: 'object',
		description: 'Parent-issue Added Issue Event',
		required: [
			'parent_issue',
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
			parent_issue: { $ref: 'nullable-issue-reference' },
		},
	}),
	'parent-issue-removed-issue-event': () => ({
		type: 'object',
		description: 'Parent-issue Removed Issue Event',
		required: [
			'parent_issue',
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
			parent_issue: { $ref: 'nullable-issue-reference' },
		},
	}),
	'participation-stats': () => ({
		type: 'object',
		required: ['all', 'owner'],
		properties: {
			all: { type: 'array', items: { type: 'integer' } },
			owner: { type: 'array', items: { type: 'integer' } },
		},
	}),
	'pending-deployment': () => ({
		type: 'object',
		description:
			'Details of a deployment that is waiting for protection rules to pass',
		required: [
			'environment',
			'wait_timer',
			'wait_timer_started_at',
			'current_user_can_approve',
			'reviewers',
		],
		properties: {
			environment: {
				type: 'object',
				properties: {
					id: {
						type: 'integer',
						format: 'int64',
						description: 'The id of the environment.',
					},
					node_id: { type: 'string' },
					name: { type: 'string', description: 'The name of the environment.' },
					url: { type: 'string' },
					html_url: { type: 'string' },
				},
			},
			wait_timer: {
				type: 'integer',
				description: 'The set duration of the wait timer',
			},
			wait_timer_started_at: {
				type: 'string',
				format: 'date-time',
				nullable: true,
				description: 'The time that the wait timer began.',
			},
			current_user_can_approve: {
				type: 'boolean',
				description:
					'Whether the currently authenticated user can approve the deployment',
			},
			reviewers: {
				type: 'array',
				description:
					'The people or teams that may approve jobs that reference the environment. You can list up to six users or teams as reviewers. The reviewers must have at least read access to the repository. Only one of the required reviewers needs to approve the job for it to proceed.',
				items: {
					type: 'object',
					properties: {
						type: { $ref: 'deployment-reviewer-type' },
						reviewer: { anyOf: [{ $ref: 'simple-user' }, { $ref: 'team' }] },
					},
				},
			},
		},
	}),
	'planning-status': () => ({
		type: 'object',
		description: 'A planning status and its lifecycle category.',
		required: ['id', 'name', 'category'],
		properties: {
			id: {
				type: 'integer',
				format: 'int64',
				description: 'The stable identifier of the planning status.',
			},
			name: {
				type: 'string',
				description:
					'The display name of the planning status, which may change in the future.',
			},
			category: {
				type: 'string',
				description:
					'A stable identifier for the category, such as `backlog`, `planned`, `started`, `completed`, `not_planned` or `duplicate`. Clients should expect new keys to be added.',
			},
		},
	}),
	'prevent-self-review': () => ({
		type: 'boolean',
		description:
			'Whether or not a user who created the job is prevented from approving their own job.',
	}),
	'projects-v2': () => ({
		type: 'object',
		description: 'A projects v2 project',
		required: [
			'id',
			'node_id',
			'owner',
			'creator',
			'title',
			'description',
			'public',
			'closed_at',
			'created_at',
			'updated_at',
			'number',
			'short_description',
			'deleted_at',
			'deleted_by',
		],
		properties: {
			id: {
				type: 'number',
				description: 'The unique identifier of the project.',
			},
			node_id: { type: 'string', description: 'The node ID of the project.' },
			owner: { $ref: 'simple-user' },
			creator: { $ref: 'simple-user' },
			title: { type: 'string', description: 'The project title.' },
			description: {
				type: 'string',
				nullable: true,
				description: 'A short description of the project.',
			},
			public: {
				type: 'boolean',
				description:
					'Whether the project is visible to anyone with access to the owner.',
			},
			closed_at: {
				type: 'string',
				format: 'date-time',
				nullable: true,
				description: 'The time when the project was closed.',
			},
			created_at: {
				type: 'string',
				format: 'date-time',
				description: 'The time when the project was created.',
			},
			updated_at: {
				type: 'string',
				format: 'date-time',
				description: 'The time when the project was last updated.',
			},
			number: { type: 'integer', description: 'The project number.' },
			short_description: {
				type: 'string',
				nullable: true,
				description: 'A concise summary of the project.',
			},
			deleted_at: {
				type: 'string',
				format: 'date-time',
				nullable: true,
				description: 'The time when the project was deleted.',
			},
			deleted_by: { $ref: 'nullable-simple-user' },
			state: {
				type: 'string',
				description: 'The current state of the project.',
				enum: ['open', 'closed'],
			},
			latest_status_update: { $ref: 'nullable-projects-v2-status-update' },
			is_template: {
				type: 'boolean',
				description: 'Whether this project is a template',
			},
		},
	}),
	'projects-v2-draft-issue': () => ({
		type: 'object',
		description: 'A draft issue in a project',
		required: ['id', 'node_id', 'title', 'user', 'created_at', 'updated_at'],
		properties: {
			id: { type: 'number', description: 'The ID of the draft issue' },
			node_id: {
				type: 'string',
				description: 'The node ID of the draft issue',
			},
			title: { type: 'string', description: 'The title of the draft issue' },
			body: {
				type: 'string',
				nullable: true,
				description: 'The body content of the draft issue',
			},
			user: { $ref: 'nullable-simple-user' },
			created_at: {
				type: 'string',
				format: 'date-time',
				description: 'The time the draft issue was created',
			},
			updated_at: {
				type: 'string',
				format: 'date-time',
				description: 'The time the draft issue was last updated',
			},
		},
	}),
	'projects-v2-field': () => ({
		type: 'object',
		description: 'A field inside a projects v2 project',
		required: [
			'id',
			'name',
			'data_type',
			'created_at',
			'updated_at',
			'project_url',
		],
		properties: {
			id: {
				type: 'integer',
				description: 'The unique identifier of the field.',
			},
			issue_field_id: {
				type: 'integer',
				description: 'The ID of the issue field.',
			},
			node_id: { type: 'string', description: 'The node ID of the field.' },
			project_url: {
				type: 'string',
				description: 'The API URL of the project that contains the field.',
			},
			name: { type: 'string', description: 'The name of the field.' },
			data_type: {
				type: 'string',
				description: "The field's data type.",
				enum: [
					'assignees',
					'linked_pull_requests',
					'reviewers',
					'labels',
					'milestone',
					'repository',
					'title',
					'text',
					'single_select',
					'number',
					'date',
					'iteration',
					'issue_type',
					'parent_issue',
					'sub_issues_progress',
				],
			},
			options: {
				type: 'array',
				description: 'The options available for single select fields.',
				items: { $ref: 'projects-v2-single-select-options' },
			},
			configuration: {
				type: 'object',
				description: 'Configuration for iteration fields.',
				properties: {
					start_day: {
						type: 'integer',
						description: 'The day of the week when the iteration starts.',
					},
					duration: {
						type: 'integer',
						description: 'The duration of the iteration in days.',
					},
					iterations: {
						type: 'array',
						items: { $ref: 'projects-v2-iteration-settings' },
					},
				},
			},
			created_at: {
				type: 'string',
				format: 'date-time',
				description: 'The time when the field was created.',
			},
			updated_at: {
				type: 'string',
				format: 'date-time',
				description: 'The time when the field was last updated.',
			},
		},
	}),
	'projects-v2-field-iteration-configuration': () => ({
		type: 'object',
		description: 'The configuration for iteration fields.',
		required: ['start_date', 'duration'],
		properties: {
			start_date: {
				type: 'string',
				format: 'date',
				description: 'The start date of the first iteration.',
			},
			duration: {
				type: 'integer',
				description:
					'The default duration for iterations in days. Individual iterations can override this value.',
			},
			iterations: {
				type: 'array',
				description: 'Zero or more iterations for the field.',
				items: {
					type: 'object',
					required: ['title', 'start_date', 'duration'],
					additionalProperties: false,
					properties: {
						title: {
							type: 'string',
							description: 'The title of the iteration.',
						},
						start_date: {
							type: 'string',
							format: 'date',
							description: 'The start date of the iteration.',
						},
						duration: {
							type: 'integer',
							description: 'The duration of the iteration in days.',
						},
					},
				},
			},
		},
	}),
	'projects-v2-field-single-select-option': () => ({
		type: 'object',
		additionalProperties: false,
		properties: {
			name: { type: 'string', description: 'The display name of the option.' },
			color: {
				type: 'string',
				description: 'The color associated with the option.',
				enum: [
					'BLUE',
					'GRAY',
					'GREEN',
					'ORANGE',
					'PINK',
					'PURPLE',
					'RED',
					'YELLOW',
				],
			},
			description: {
				type: 'string',
				description: 'The description of the option.',
			},
		},
	}),
	'projects-v2-item-content-type': () => ({
		type: 'string',
		description: 'The type of content tracked in a project item',
		enum: ['Issue', 'PullRequest', 'DraftIssue'],
	}),
	'projects-v2-item-simple': () => ({
		type: 'object',
		description: 'An item belonging to a project',
		required: ['id', 'content_type', 'created_at', 'updated_at', 'archived_at'],
		properties: {
			id: {
				type: 'number',
				description: 'The unique identifier of the project item.',
			},
			node_id: {
				type: 'string',
				description: 'The node ID of the project item.',
			},
			content: {
				description: 'The content represented by the item.',
				oneOf: [
					{ $ref: 'issue' },
					{ $ref: 'pull-request-simple' },
					{ $ref: 'projects-v2-draft-issue' },
				],
			},
			content_type: { $ref: 'projects-v2-item-content-type' },
			creator: { $ref: 'simple-user' },
			created_at: {
				type: 'string',
				format: 'date-time',
				description: 'The time when the item was created.',
			},
			updated_at: {
				type: 'string',
				format: 'date-time',
				description: 'The time when the item was last updated.',
			},
			archived_at: {
				type: 'string',
				format: 'date-time',
				nullable: true,
				description: 'The time when the item was archived.',
			},
			project_url: {
				type: 'string',
				format: 'uri',
				description: 'The URL of the project this item belongs to.',
			},
			item_url: {
				type: 'string',
				format: 'uri',
				description: 'The URL of the item in the project.',
			},
		},
	}),
	'projects-v2-item-with-content': () => ({
		type: 'object',
		description: 'An item belonging to a project',
		required: ['id', 'content_type', 'created_at', 'updated_at', 'archived_at'],
		properties: {
			id: {
				type: 'number',
				description: 'The unique identifier of the project item.',
			},
			node_id: {
				type: 'string',
				description: 'The node ID of the project item.',
			},
			project_url: {
				type: 'string',
				format: 'uri',
				description: 'The API URL of the project that contains this item.',
			},
			content_type: { $ref: 'projects-v2-item-content-type' },
			content: {
				type: 'object',
				nullable: true,
				description: 'The content of the item, which varies by content type.',
				additionalProperties: true,
			},
			creator: { $ref: 'simple-user' },
			created_at: {
				type: 'string',
				format: 'date-time',
				description: 'The time when the item was created.',
			},
			updated_at: {
				type: 'string',
				format: 'date-time',
				description: 'The time when the item was last updated.',
			},
			archived_at: {
				type: 'string',
				format: 'date-time',
				nullable: true,
				description: 'The time when the item was archived.',
			},
			item_url: {
				type: 'string',
				format: 'uri',
				nullable: true,
				description: 'The API URL of this item.',
			},
			fields: {
				type: 'array',
				description: 'The fields and values associated with this item.',
				items: { type: 'object', additionalProperties: true },
			},
		},
	}),
	'projects-v2-iteration-settings': () => ({
		type: 'object',
		description: 'An iteration setting for an iteration field',
		required: ['id', 'start_date', 'duration', 'title', 'completed'],
		properties: {
			id: {
				type: 'string',
				description: 'The unique identifier of the iteration setting.',
			},
			start_date: {
				type: 'string',
				format: 'date',
				description: 'The start date of the iteration.',
			},
			duration: {
				type: 'integer',
				description: 'The duration of the iteration in days.',
			},
			title: {
				type: 'object',
				description: 'The iteration title, in raw text and HTML formats.',
				required: ['raw', 'html'],
				properties: { raw: { type: 'string' }, html: { type: 'string' } },
			},
			completed: {
				type: 'boolean',
				description: 'Whether the iteration has been completed.',
			},
		},
	}),
	'projects-v2-single-select-options': () => ({
		type: 'object',
		description: 'An option for a single select field',
		required: ['id', 'name', 'description', 'color'],
		properties: {
			id: {
				type: 'string',
				description: 'The unique identifier of the option.',
			},
			name: {
				type: 'object',
				description:
					'The display name of the option, in raw text and HTML formats.',
				required: ['raw', 'html'],
				properties: { raw: { type: 'string' }, html: { type: 'string' } },
			},
			description: {
				type: 'object',
				description:
					'The description of the option, in raw text and HTML formats.',
				required: ['raw', 'html'],
				properties: { raw: { type: 'string' }, html: { type: 'string' } },
			},
			color: {
				type: 'string',
				description: 'The color associated with the option.',
			},
		},
	}),
	'projects-v2-view': () => ({
		type: 'object',
		description: 'A view inside a projects v2 project',
		required: [
			'id',
			'number',
			'name',
			'layout',
			'node_id',
			'project_url',
			'html_url',
			'creator',
			'created_at',
			'updated_at',
			'visible_fields',
			'sort_by',
			'group_by',
			'vertical_group_by',
		],
		properties: {
			id: {
				type: 'integer',
				description: 'The unique identifier of the view.',
			},
			number: {
				type: 'integer',
				description: 'The number of the view within the project.',
			},
			name: { type: 'string', description: 'The name of the view.' },
			layout: {
				type: 'string',
				description: 'The layout of the view.',
				enum: ['table', 'board', 'roadmap'],
			},
			node_id: { type: 'string', description: 'The node ID of the view.' },
			project_url: {
				type: 'string',
				description: 'The API URL of the project that contains the view.',
			},
			html_url: {
				type: 'string',
				format: 'uri',
				description: 'The web URL of the view.',
			},
			creator: { allOf: [{ $ref: 'simple-user' }] },
			created_at: {
				type: 'string',
				format: 'date-time',
				description: 'The time when the view was created.',
			},
			updated_at: {
				type: 'string',
				format: 'date-time',
				description: 'The time when the view was last updated.',
			},
			filter: {
				type: 'string',
				nullable: true,
				description: 'The filter query for the view.',
			},
			visible_fields: {
				type: 'array',
				description: 'The list of field IDs that are visible in the view.',
				items: { type: 'integer' },
			},
			sort_by: {
				type: 'array',
				description:
					'The sorting configuration for the view. Each element is a tuple of [field_id, direction] where direction is "asc" or "desc".',
				items: {
					type: 'array',
					minItems: 2,
					maxItems: 2,
					items: { oneOf: [{ type: 'integer' }, { type: 'string' }] },
				},
			},
			group_by: {
				type: 'array',
				description: 'The list of field IDs used for horizontal grouping.',
				items: { type: 'integer' },
			},
			vertical_group_by: {
				type: 'array',
				description:
					'The list of field IDs used for vertical grouping (board layout).',
				items: { type: 'integer' },
			},
		},
	}),
	'protected-branch': () => ({
		type: 'object',
		description: 'Branch protections protect branches',
		required: ['url'],
		properties: {
			url: { type: 'string', format: 'uri' },
			required_status_checks: { $ref: 'status-check-policy' },
			required_pull_request_reviews: {
				type: 'object',
				required: ['url'],
				properties: {
					url: { type: 'string', format: 'uri' },
					dismiss_stale_reviews: { type: 'boolean' },
					require_code_owner_reviews: { type: 'boolean' },
					required_approving_review_count: { type: 'integer' },
					require_last_push_approval: {
						type: 'boolean',
						description:
							'Whether the most recent push must be approved by someone other than the person who pushed it.',
					},
					dismissal_restrictions: {
						type: 'object',
						required: ['url', 'users_url', 'teams_url', 'users', 'teams'],
						properties: {
							url: { type: 'string', format: 'uri' },
							users_url: { type: 'string', format: 'uri' },
							teams_url: { type: 'string', format: 'uri' },
							users: { type: 'array', items: { $ref: 'simple-user' } },
							teams: { type: 'array', items: { $ref: 'team' } },
							apps: { type: 'array', items: { $ref: 'integration' } },
						},
					},
					bypass_pull_request_allowances: {
						type: 'object',
						required: ['users', 'teams'],
						properties: {
							users: { type: 'array', items: { $ref: 'simple-user' } },
							teams: { type: 'array', items: { $ref: 'team' } },
							apps: { type: 'array', items: { $ref: 'integration' } },
						},
					},
				},
			},
			required_signatures: {
				type: 'object',
				required: ['url', 'enabled'],
				properties: {
					url: { type: 'string', format: 'uri' },
					enabled: { type: 'boolean' },
				},
			},
			enforce_admins: {
				type: 'object',
				required: ['url', 'enabled'],
				additionalProperties: false,
				properties: {
					url: { type: 'string', format: 'uri' },
					enabled: { type: 'boolean' },
				},
			},
			required_linear_history: {
				type: 'object',
				required: ['enabled'],
				additionalProperties: false,
				properties: { enabled: { type: 'boolean' } },
			},
			allow_force_pushes: {
				type: 'object',
				required: ['enabled'],
				additionalProperties: false,
				properties: { enabled: { type: 'boolean' } },
			},
			allow_deletions: {
				type: 'object',
				required: ['enabled'],
				additionalProperties: false,
				properties: { enabled: { type: 'boolean' } },
			},
			restrictions: { $ref: 'branch-restriction-policy' },
			required_conversation_resolution: {
				type: 'object',
				additionalProperties: false,
				properties: { enabled: { type: 'boolean' } },
			},
			block_creations: {
				type: 'object',
				required: ['enabled'],
				additionalProperties: false,
				properties: { enabled: { type: 'boolean' } },
			},
			lock_branch: {
				type: 'object',
				description:
					'Whether to set the branch as read-only. If this is true, users will not be able to push to the branch.',
				additionalProperties: false,
				properties: { enabled: { type: 'boolean' } },
			},
			allow_fork_syncing: {
				type: 'object',
				description:
					'Whether users can pull changes from upstream when the branch is locked. Set to `true` to allow fork syncing. Set to `false` to prevent fork syncing.',
				additionalProperties: false,
				properties: { enabled: { type: 'boolean' } },
			},
		},
	}),
	'protected-branch-admin-enforced': () => ({
		type: 'object',
		description: 'Protected Branch Admin Enforced',
		required: ['url', 'enabled'],
		properties: {
			url: { type: 'string', format: 'uri' },
			enabled: { type: 'boolean' },
		},
	}),
	'protected-branch-pull-request-review': () => ({
		type: 'object',
		description: 'Protected Branch Pull Request Review',
		required: ['dismiss_stale_reviews', 'require_code_owner_reviews'],
		properties: {
			url: { type: 'string', format: 'uri' },
			dismissal_restrictions: {
				type: 'object',
				properties: {
					users: {
						type: 'array',
						description: 'The list of users with review dismissal access.',
						items: { $ref: 'simple-user' },
					},
					teams: {
						type: 'array',
						description: 'The list of teams with review dismissal access.',
						items: { $ref: 'team' },
					},
					apps: {
						type: 'array',
						description: 'The list of apps with review dismissal access.',
						items: { $ref: 'integration' },
					},
					url: { type: 'string' },
					users_url: { type: 'string' },
					teams_url: { type: 'string' },
				},
			},
			bypass_pull_request_allowances: {
				type: 'object',
				description:
					'Allow specific users, teams, or apps to bypass pull request requirements.',
				properties: {
					users: {
						type: 'array',
						description:
							'The list of users allowed to bypass pull request requirements.',
						items: { $ref: 'simple-user' },
					},
					teams: {
						type: 'array',
						description:
							'The list of teams allowed to bypass pull request requirements.',
						items: { $ref: 'team' },
					},
					apps: {
						type: 'array',
						description:
							'The list of apps allowed to bypass pull request requirements.',
						items: { $ref: 'integration' },
					},
				},
			},
			dismiss_stale_reviews: { type: 'boolean' },
			require_code_owner_reviews: { type: 'boolean' },
			required_approving_review_count: {
				type: 'integer',
				minimum: 0,
				maximum: 6,
			},
			require_last_push_approval: {
				type: 'boolean',
				description:
					'Whether the most recent push must be approved by someone other than the person who pushed it.',
			},
		},
	}),
	'protected-branch-required-status-check': () => ({
		type: 'object',
		description: 'Protected Branch Required Status Check',
		required: ['contexts', 'checks'],
		properties: {
			url: { type: 'string' },
			enforcement_level: { type: 'string' },
			contexts: { type: 'array', items: { type: 'string' } },
			checks: {
				type: 'array',
				items: {
					type: 'object',
					required: ['context', 'app_id'],
					properties: {
						context: { type: 'string' },
						app_id: { type: 'integer', nullable: true },
					},
				},
			},
			contexts_url: { type: 'string' },
			strict: { type: 'boolean' },
		},
	}),
	'public-ip': () => ({
		type: 'object',
		description:
			'Provides details of Public IP for a GitHub-hosted larger runners',
		properties: {
			enabled: {
				type: 'boolean',
				description: 'Whether public IP is enabled.',
			},
			prefix: { type: 'string', description: 'The prefix for the public IP.' },
			length: { type: 'integer', description: 'The length of the IP prefix.' },
		},
	}),
	'public-user': () => ({
		type: 'object',
		description: 'Public User',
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
			'bio',
			'blog',
			'company',
			'email',
			'followers',
			'following',
			'hireable',
			'location',
			'name',
			'public_gists',
			'public_repos',
			'created_at',
			'updated_at',
		],
		additionalProperties: false,
		properties: {
			login: { type: 'string' },
			id: { type: 'integer', format: 'int64' },
			user_view_type: { type: 'string' },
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
			name: { type: 'string', nullable: true },
			company: { type: 'string', nullable: true },
			blog: { type: 'string', nullable: true },
			location: { type: 'string', nullable: true },
			email: { type: 'string', format: 'email', nullable: true },
			notification_email: { type: 'string', format: 'email', nullable: true },
			hireable: { type: 'boolean', nullable: true },
			bio: { type: 'string', nullable: true },
			twitter_username: { type: 'string', nullable: true },
			public_repos: { type: 'integer' },
			public_gists: { type: 'integer' },
			followers: { type: 'integer' },
			following: { type: 'integer' },
			created_at: { type: 'string', format: 'date-time' },
			updated_at: { type: 'string', format: 'date-time' },
			plan: {
				type: 'object',
				required: ['collaborators', 'name', 'space', 'private_repos'],
				properties: {
					collaborators: { type: 'integer' },
					name: { type: 'string' },
					space: { type: 'integer' },
					private_repos: { type: 'integer' },
				},
			},
			private_gists: { type: 'integer' },
			total_private_repos: { type: 'integer' },
			owned_private_repos: { type: 'integer' },
			disk_usage: { type: 'integer' },
			collaborators: { type: 'integer' },
		},
	}),
	'pull-request': () => ({
		type: 'object',
		description:
			"Pull requests let you tell others about changes you've pushed to a repository on GitHub. Once a pull request is sent, interested parties can review the set of changes, discuss potential modifications, and even push follow-up commits if necessary.",
		required: [
			'_links',
			'assignee',
			'labels',
			'base',
			'body',
			'closed_at',
			'comments_url',
			'commits_url',
			'created_at',
			'diff_url',
			'head',
			'html_url',
			'id',
			'node_id',
			'issue_url',
			'merge_commit_sha',
			'merged_at',
			'milestone',
			'number',
			'patch_url',
			'review_comment_url',
			'review_comments_url',
			'statuses_url',
			'state',
			'locked',
			'title',
			'updated_at',
			'url',
			'user',
			'author_association',
			'auto_merge',
			'additions',
			'changed_files',
			'comments',
			'commits',
			'deletions',
			'mergeable',
			'mergeable_state',
			'merged',
			'maintainer_can_modify',
			'merged_by',
			'review_comments',
		],
		properties: {
			url: { type: 'string', format: 'uri' },
			id: { type: 'integer', format: 'int64' },
			node_id: { type: 'string' },
			html_url: { type: 'string', format: 'uri' },
			diff_url: { type: 'string', format: 'uri' },
			patch_url: { type: 'string', format: 'uri' },
			issue_url: { type: 'string', format: 'uri' },
			commits_url: { type: 'string', format: 'uri' },
			review_comments_url: { type: 'string', format: 'uri' },
			review_comment_url: { type: 'string' },
			comments_url: { type: 'string', format: 'uri' },
			statuses_url: { type: 'string', format: 'uri' },
			number: {
				type: 'integer',
				description:
					'Number uniquely identifying the pull request within its repository.',
			},
			state: {
				type: 'string',
				description: 'State of this Pull Request. Either `open` or `closed`.',
				enum: ['open', 'closed'],
			},
			locked: { type: 'boolean' },
			title: { type: 'string', description: 'The title of the pull request.' },
			user: { $ref: 'simple-user' },
			body: { type: 'string', nullable: true },
			labels: {
				type: 'array',
				items: {
					type: 'object',
					required: [
						'id',
						'node_id',
						'url',
						'name',
						'description',
						'color',
						'default',
						'archived_at',
						'archived_by',
					],
					properties: {
						id: { type: 'integer', format: 'int64' },
						node_id: { type: 'string' },
						url: { type: 'string' },
						name: { type: 'string' },
						description: { type: 'string', nullable: true },
						color: { type: 'string' },
						default: { type: 'boolean' },
						archived_by: {
							nullable: true,
							description:
								'The user who archived the label, or `null` if it has not been archived.',
							allOf: [{ $ref: 'simple-user' }],
						},
					},
				},
			},
			milestone: { $ref: 'nullable-milestone' },
			active_lock_reason: { type: 'string', nullable: true },
			created_at: { type: 'string', format: 'date-time' },
			updated_at: { type: 'string', format: 'date-time' },
			closed_at: { type: 'string', format: 'date-time', nullable: true },
			merged_at: { type: 'string', format: 'date-time', nullable: true },
			merge_commit_sha: { type: 'string', nullable: true },
			assignee: { $ref: 'nullable-simple-user' },
			assignees: { type: 'array', items: { $ref: 'simple-user' } },
			requested_reviewers: { type: 'array', items: { $ref: 'simple-user' } },
			requested_teams: { type: 'array', items: { $ref: 'team-simple' } },
			head: {
				type: 'object',
				required: ['label', 'ref', 'repo', 'sha', 'user'],
				properties: {
					label: { type: 'string' },
					ref: { type: 'string' },
					repo: { $ref: 'repository' },
					sha: { type: 'string' },
					user: { $ref: 'simple-user' },
				},
			},
			base: {
				type: 'object',
				required: ['label', 'ref', 'repo', 'sha', 'user'],
				properties: {
					label: { type: 'string' },
					ref: { type: 'string' },
					repo: { $ref: 'repository' },
					sha: { type: 'string' },
					user: { $ref: 'simple-user' },
				},
			},
			_links: {
				type: 'object',
				required: [
					'comments',
					'commits',
					'statuses',
					'html',
					'issue',
					'review_comments',
					'review_comment',
					'self',
				],
				properties: {
					comments: { $ref: 'link' },
					commits: { $ref: 'link' },
					statuses: { $ref: 'link' },
					html: { $ref: 'link' },
					issue: { $ref: 'link' },
					review_comments: { $ref: 'link' },
					review_comment: { $ref: 'link' },
					self: { $ref: 'link' },
				},
			},
			author_association: { $ref: 'author-association' },
			auto_merge: { $ref: 'auto-merge' },
			stack: { $ref: 'pull-request-stack' },
			draft: {
				type: 'boolean',
				description: 'Indicates whether or not the pull request is a draft.',
			},
			merged: { type: 'boolean' },
			mergeable: { type: 'boolean', nullable: true },
			rebaseable: { type: 'boolean', nullable: true },
			mergeable_state: { type: 'string' },
			merged_by: { $ref: 'nullable-simple-user' },
			comments: { type: 'integer' },
			review_comments: { type: 'integer' },
			maintainer_can_modify: {
				type: 'boolean',
				description:
					'Indicates whether maintainers can modify the pull request.',
			},
			commits: { type: 'integer' },
			additions: { type: 'integer' },
			deletions: { type: 'integer' },
			changed_files: { type: 'integer' },
		},
	}),
	'pull-request-merge-async-result': () => ({
		type: 'object',
		description: 'Pull Request Merge Async Result',
		required: ['status', 'details'],
		additionalProperties: false,
		properties: {
			status: {
				type: 'string',
				enum: ['pending', 'merged', 'enqueued', 'failed'],
			},
			details: {
				anyOf: [
					{
						type: 'object',
						description: 'When the asynchronous merge request is pending',
						required: [
							'message',
							'uuid',
							'merge_method',
							'merge_action',
							'expected_head_sha',
						],
						additionalProperties: false,
						properties: {
							message: { type: 'string' },
							uuid: { type: 'string' },
							merge_method: {
								type: 'string',
								enum: ['default', 'merge', 'squash', 'rebase'],
							},
							merge_action: {
								type: 'string',
								enum: ['default', 'merge_queue', 'direct_merge'],
							},
							expected_head_sha: {
								type: 'string',
								description:
									'SHA that the pull request head must match for the enqueued merge to proceed.',
							},
							bypass_rules: {
								type: 'boolean',
								description:
									'Whether the asynchronous merge request will attempt to bypass repository rules that the authenticated actor is permitted to bypass.',
							},
						},
					},
					{
						type: 'object',
						description: 'When the pull request is in a merge queue',
						required: ['message'],
						additionalProperties: false,
						properties: { message: { type: 'string' } },
					},
					{
						type: 'object',
						description: 'When the asynchronous merge request failed',
						required: ['message'],
						additionalProperties: false,
						properties: { message: { type: 'string' } },
					},
					{
						type: 'object',
						description: 'When the pull request has been merged',
						required: ['message', 'sha'],
						additionalProperties: false,
						properties: {
							message: { type: 'string' },
							sha: { type: 'string' },
						},
					},
				],
			},
		},
	}),
	'pull-request-merge-result': () => ({
		type: 'object',
		description: 'Pull Request Merge Result',
		required: ['merged', 'message', 'sha'],
		properties: {
			sha: { type: 'string' },
			merged: { type: 'boolean' },
			message: { type: 'string' },
		},
	}),
	'pull-request-minimal': () => ({
		type: 'object',
		required: ['id', 'number', 'url', 'head', 'base'],
		properties: {
			id: { type: 'integer', format: 'int64' },
			number: { type: 'integer' },
			url: { type: 'string' },
			head: {
				type: 'object',
				required: ['ref', 'sha', 'repo'],
				properties: {
					ref: { type: 'string' },
					sha: { type: 'string' },
					repo: {
						type: 'object',
						required: ['id', 'url', 'name'],
						properties: {
							id: { type: 'integer', format: 'int64' },
							url: { type: 'string' },
							name: { type: 'string' },
						},
					},
				},
			},
			base: {
				type: 'object',
				required: ['ref', 'sha', 'repo'],
				properties: {
					ref: { type: 'string' },
					sha: { type: 'string' },
					repo: {
						type: 'object',
						required: ['id', 'url', 'name'],
						properties: {
							id: { type: 'integer', format: 'int64' },
							url: { type: 'string' },
							name: { type: 'string' },
						},
					},
				},
			},
		},
	}),
	'pull-request-review': () => ({
		type: 'object',
		description: 'Pull Request Reviews are reviews on pull requests.',
		required: [
			'id',
			'node_id',
			'user',
			'body',
			'state',
			'commit_id',
			'html_url',
			'pull_request_url',
			'_links',
			'author_association',
		],
		properties: {
			id: {
				type: 'integer',
				format: 'int64',
				description: 'Unique identifier of the review',
			},
			node_id: { type: 'string' },
			user: { $ref: 'nullable-simple-user' },
			body: { type: 'string', description: 'The text of the review.' },
			state: { type: 'string' },
			is_copilot_code_review: {
				type: 'boolean',
				description:
					'Whether this review was produced by Copilot code review. Bot authorship alone does not establish provenance.',
			},
			copilot_code_review_effort: {
				type: 'string',
				nullable: true,
				description:
					'The persisted effective effort used to produce this Copilot code review, or null if unavailable. For more information, see [Review effort level](https://docs.github.com/copilot/concepts/agent-capabilities/agent-powered-workflows-and-operations/code-review#review-effort-level).',
			},
			html_url: { type: 'string', format: 'uri' },
			pull_request_url: { type: 'string', format: 'uri' },
			_links: {
				type: 'object',
				required: ['html', 'pull_request'],
				properties: {
					html: {
						type: 'object',
						required: ['href'],
						properties: { href: { type: 'string' } },
					},
					pull_request: {
						type: 'object',
						required: ['href'],
						properties: { href: { type: 'string' } },
					},
				},
			},
			submitted_at: { type: 'string', format: 'date-time' },
			commit_id: {
				type: 'string',
				nullable: true,
				description:
					'A commit SHA for the review. If the commit object was garbage collected or forcibly deleted, then it no longer exists in Git and this value will be `null`.',
			},
			body_html: { type: 'string' },
			body_text: { type: 'string' },
			author_association: { $ref: 'author-association' },
		},
	}),
	'pull-request-review-comment': () => ({
		type: 'object',
		description:
			"Pull Request Review Comments are comments on a portion of the Pull Request's diff.",
		required: [
			'url',
			'id',
			'node_id',
			'pull_request_review_id',
			'diff_hunk',
			'path',
			'commit_id',
			'original_commit_id',
			'user',
			'body',
			'created_at',
			'updated_at',
			'html_url',
			'pull_request_url',
			'author_association',
			'_links',
		],
		properties: {
			is_copilot_code_review: {
				type: 'boolean',
				description:
					'Whether this comment was produced by Copilot code review. Not returned for issue timeline events.',
			},
			copilot_code_review_severity: {
				type: 'string',
				nullable: true,
				description:
					'The Copilot code review severity of this comment, or null if unavailable.',
				enum: ['low', 'medium', 'high', null],
			},
			copilot_code_review_sources: {
				type: 'array',
				description:
					'Sources reported as contributing to this comment; may be incomplete. Not returned for issue timeline events.',
				maxItems: 16,
				items: {
					type: 'object',
					required: ['kind', 'name'],
					properties: {
						kind: {
							type: 'string',
							description: 'The kind of contributing source.',
							enum: ['SKILL', 'MCP', 'CUSTOM_INSTRUCTIONS'],
						},
						name: {
							type: 'string',
							description:
								'The reported source name, or "custom instructions" for CUSTOM_INSTRUCTIONS. Copilot Dreaming\'s reviewer agent and checks skill are reported as one SKILL source named "Copilot dreaming".',
						},
						path: {
							type: 'string',
							description:
								'The validated repository-relative source path, if available. Commit OIDs are not exposed.',
						},
					},
				},
			},
			url: {
				type: 'string',
				description: 'URL for the pull request review comment',
			},
			pull_request_review_id: {
				type: 'integer',
				format: 'int64',
				nullable: true,
				description:
					'The ID of the pull request review to which the comment belongs.',
			},
			id: {
				type: 'integer',
				format: 'int64',
				description: 'The ID of the pull request review comment.',
			},
			node_id: {
				type: 'string',
				description: 'The node ID of the pull request review comment.',
			},
			diff_hunk: {
				type: 'string',
				description: 'The diff of the line that the comment refers to.',
			},
			path: {
				type: 'string',
				description:
					'The relative path of the file to which the comment applies.',
			},
			position: {
				type: 'integer',
				description:
					'The line index in the diff to which the comment applies. This field is closing down; use `line` instead.',
			},
			original_position: {
				type: 'integer',
				description:
					'The index of the original line in the diff to which the comment applies. This field is closing down; use `original_line` instead.',
			},
			commit_id: {
				type: 'string',
				description: 'The SHA of the commit to which the comment applies.',
			},
			original_commit_id: {
				type: 'string',
				description:
					'The SHA of the original commit to which the comment applies.',
			},
			in_reply_to_id: {
				type: 'integer',
				description: 'The comment ID to reply to.',
			},
			user: { $ref: 'nullable-simple-user' },
			body: { type: 'string', description: 'The text of the comment.' },
			created_at: { type: 'string', format: 'date-time' },
			updated_at: { type: 'string', format: 'date-time' },
			html_url: {
				type: 'string',
				format: 'uri',
				description: 'HTML URL for the pull request review comment.',
			},
			pull_request_url: {
				type: 'string',
				format: 'uri',
				description:
					'URL for the pull request that the review comment belongs to.',
			},
			author_association: { $ref: 'author-association' },
			_links: {
				type: 'object',
				required: ['self', 'html', 'pull_request'],
				properties: {
					self: {
						type: 'object',
						required: ['href'],
						properties: { href: { type: 'string', format: 'uri' } },
					},
					html: {
						type: 'object',
						required: ['href'],
						properties: { href: { type: 'string', format: 'uri' } },
					},
					pull_request: {
						type: 'object',
						required: ['href'],
						properties: { href: { type: 'string', format: 'uri' } },
					},
				},
			},
			start_line: {
				type: 'integer',
				nullable: true,
				description: 'The first line of the range for a multi-line comment.',
			},
			original_start_line: {
				type: 'integer',
				nullable: true,
				description: 'The first line of the range for a multi-line comment.',
			},
			start_side: {
				type: 'string',
				nullable: true,
				description:
					'The side of the first line of the range for a multi-line comment.',
				enum: ['LEFT', 'RIGHT'],
			},
			line: {
				type: 'integer',
				description:
					'The line of the blob to which the comment applies. The last line of the range for a multi-line comment',
			},
			original_line: {
				type: 'integer',
				description:
					'The line of the blob to which the comment applies. The last line of the range for a multi-line comment',
			},
			side: {
				type: 'string',
				description:
					'The side of the diff to which the comment applies. The side of the last line of the range for a multi-line comment',
				enum: ['LEFT', 'RIGHT'],
			},
			subject_type: {
				type: 'string',
				description:
					'The level at which the comment is targeted, can be a diff line or a file.',
				enum: ['line', 'file'],
			},
			reactions: { $ref: 'reaction-rollup' },
			body_html: { type: 'string' },
			body_text: { type: 'string' },
		},
	}),
	'pull-request-review-request': () => ({
		type: 'object',
		description: 'Pull Request Review Request',
		required: ['users', 'teams'],
		properties: {
			users: { type: 'array', items: { $ref: 'simple-user' } },
			teams: { type: 'array', items: { $ref: 'team' } },
		},
	}),
};
