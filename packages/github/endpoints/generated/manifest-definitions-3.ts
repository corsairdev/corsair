// Generated from github/rest-api-description@cc4c0f2eadf3 (2022-11-28). Run the GitHub generator to update.
// Entries are OpenApiSchema values; manifest.ts reads them.
export const definitionData3: Record<string, () => unknown> = {
	'pull-request-simple': () => ({
		type: 'object',
		description: 'Pull Request Simple',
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
			number: { type: 'integer' },
			state: { type: 'string' },
			locked: { type: 'boolean' },
			title: { type: 'string' },
			user: { $ref: 'nullable-simple-user' },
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
						description: { type: 'string' },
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
			requested_teams: { type: 'array', items: { $ref: 'team' } },
			head: {
				type: 'object',
				required: ['label', 'ref', 'repo', 'sha', 'user'],
				properties: {
					label: { type: 'string' },
					ref: { type: 'string' },
					repo: { $ref: 'repository' },
					sha: { type: 'string' },
					user: { $ref: 'nullable-simple-user' },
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
					user: { $ref: 'nullable-simple-user' },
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
		},
	}),
	'pull-request-stack': () => ({
		type: 'object',
		nullable: true,
		description: 'The stack information associated with a pull request.',
		required: ['base'],
		properties: {
			base: {
				type: 'object',
				required: ['ref', 'sha'],
				properties: {
					ref: {
						type: 'string',
						description:
							'The base ref of the stack this pull request belongs to.',
					},
					sha: {
						type: 'string',
						description:
							'The base SHA of the stack this pull request belongs to.',
					},
				},
			},
			size: {
				type: 'integer',
				description: 'The total number of pull requests in the stack.',
			},
			position: {
				type: 'integer',
				description:
					'The one-based position of this pull request within the stack, where 1 is the bottom of the stack.',
			},
			id: {
				type: 'integer',
				description: 'The ID of the stack that this pull request belongs to.',
			},
			number: {
				type: 'integer',
				description:
					'The number of the stack that this pull request belongs to.',
			},
		},
	}),
	'pull-request-stack-minimal': () => ({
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
				items: {
					type: 'object',
					required: ['number', 'state', 'draft', 'merged_at', 'head'],
					properties: {
						number: { type: 'integer' },
						state: { type: 'string', enum: ['open', 'closed'] },
						draft: { type: 'boolean' },
						merged_at: { type: 'string', format: 'date-time', nullable: true },
						head: {
							type: 'object',
							required: ['ref', 'sha'],
							properties: { ref: { type: 'string' }, sha: { type: 'string' } },
						},
					},
				},
			},
		},
	}),
	'pull-request-stack-pull-request': () => ({
		type: 'object',
		allOf: [
			{ $ref: 'pull-request-minimal' },
			{
				type: 'object',
				required: [
					'node_id',
					'title',
					'state',
					'merged_at',
					'draft',
					'html_url',
					'user',
				],
				properties: {
					node_id: { type: 'string' },
					title: { type: 'string' },
					state: { type: 'string', enum: ['open', 'closed'] },
					merged_at: { type: 'string', format: 'date-time', nullable: true },
					draft: { type: 'boolean' },
					html_url: { type: 'string', format: 'uri' },
					user: { $ref: 'nullable-simple-user' },
				},
			},
		],
	}),
	'pull-requests-on-alerts': () => ({
		type: 'object',
		description: 'A pull request linked to a code scanning alert.',
		required: [
			'number',
			'id',
			'repository',
			'title',
			'state',
			'merged_at',
			'html_url',
			'url',
			'draft',
		],
		properties: {
			number: {
				type: 'integer',
				description: 'The number of the linked pull request.',
			},
			id: {
				type: 'integer',
				format: 'int64',
				description: 'The ID of the linked pull request.',
			},
			repository: { $ref: 'simple-repository' },
			title: {
				type: 'string',
				description: 'The title of the linked pull request.',
			},
			state: {
				type: 'string',
				description: 'The state of the referenced pull request.',
				enum: ['open', 'closed', 'merged'],
			},
			merged_at: {
				type: 'string',
				format: 'date-time',
				nullable: true,
				description:
					'The time the linked pull request was merged. Null if it has not been merged.',
			},
			html_url: {
				type: 'string',
				format: 'uri',
				description: 'The URL of the linked pull request on GitHub.',
			},
			url: {
				type: 'string',
				format: 'uri',
				description: 'The REST API URL for the linked pull request.',
			},
			draft: {
				type: 'boolean',
				description: 'Whether the linked pull request is a draft.',
			},
		},
	}),
	'rate-limit': () => ({
		type: 'object',
		required: ['limit', 'remaining', 'reset', 'used'],
		properties: {
			limit: { type: 'integer' },
			remaining: { type: 'integer' },
			reset: { type: 'integer' },
			used: { type: 'integer' },
		},
	}),
	'rate-limit-overview': () => ({
		type: 'object',
		description:
			"Rate limit status for the applicable requester and resource category. Requests authenticated as a user share the user's rate limit across credentials. Requests without authentication use the requesting IP address. API requests routed through either an API hostname or a web hostname can count against the same applicable limit.",
		required: ['rate', 'resources'],
		properties: {
			resources: {
				type: 'object',
				required: ['core', 'search'],
				properties: {
					core: { $ref: 'rate-limit' },
					graphql: { $ref: 'rate-limit' },
					search: { $ref: 'rate-limit' },
					code_search: { $ref: 'rate-limit' },
					source_import: { $ref: 'rate-limit' },
					integration_manifest: { $ref: 'rate-limit' },
					actions_runner_registration: { $ref: 'rate-limit' },
					scim: { $ref: 'rate-limit' },
					dependency_snapshots: { $ref: 'rate-limit' },
					dependency_sbom: { $ref: 'rate-limit' },
					code_scanning_autofix: { $ref: 'rate-limit' },
					copilot_usage_records: { $ref: 'rate-limit' },
				},
			},
			rate: { $ref: 'rate-limit' },
		},
	}),
	reaction: () => ({
		type: 'object',
		description:
			'Reactions to conversations provide a way to help people express their feelings more simply and effectively.',
		required: ['id', 'node_id', 'user', 'content', 'created_at'],
		properties: {
			id: { type: 'integer' },
			node_id: { type: 'string' },
			user: { $ref: 'nullable-simple-user' },
			content: {
				type: 'string',
				description: 'The reaction to use',
				enum: [
					'+1',
					'-1',
					'laugh',
					'confused',
					'heart',
					'hooray',
					'rocket',
					'eyes',
				],
			},
			created_at: { type: 'string', format: 'date-time' },
		},
	}),
	'reaction-rollup': () => ({
		type: 'object',
		required: [
			'url',
			'total_count',
			'+1',
			'-1',
			'laugh',
			'confused',
			'heart',
			'hooray',
			'eyes',
			'rocket',
		],
		properties: {
			url: { type: 'string', format: 'uri' },
			total_count: { type: 'integer' },
			'+1': { type: 'integer' },
			'-1': { type: 'integer' },
			laugh: { type: 'integer' },
			confused: { type: 'integer' },
			heart: { type: 'integer' },
			hooray: { type: 'integer' },
			eyes: { type: 'integer' },
			rocket: { type: 'integer' },
		},
	}),
	'referenced-workflow': () => ({
		type: 'object',
		description: 'A workflow referenced/reused by the initial caller workflow',
		required: ['path', 'sha'],
		properties: {
			path: { type: 'string' },
			sha: { type: 'string' },
			ref: { type: 'string' },
		},
	}),
	'referrer-traffic': () => ({
		type: 'object',
		description: 'Referrer Traffic',
		required: ['referrer', 'uniques', 'count'],
		properties: {
			referrer: { type: 'string' },
			count: { type: 'integer' },
			uniques: { type: 'integer' },
		},
	}),
	release: () => ({
		type: 'object',
		description: 'A release.',
		required: [
			'assets_url',
			'upload_url',
			'tarball_url',
			'zipball_url',
			'created_at',
			'published_at',
			'draft',
			'id',
			'node_id',
			'author',
			'html_url',
			'name',
			'prerelease',
			'tag_name',
			'target_commitish',
			'assets',
			'url',
		],
		properties: {
			url: { type: 'string', format: 'uri' },
			html_url: { type: 'string', format: 'uri' },
			assets_url: { type: 'string', format: 'uri' },
			upload_url: { type: 'string' },
			tarball_url: { type: 'string', format: 'uri', nullable: true },
			zipball_url: { type: 'string', format: 'uri', nullable: true },
			id: { type: 'integer' },
			node_id: { type: 'string' },
			tag_name: { type: 'string', description: 'The name of the tag.' },
			target_commitish: {
				type: 'string',
				description:
					'Specifies the commitish value that determines where the Git tag is created from.',
			},
			name: { type: 'string', nullable: true },
			body: { type: 'string', nullable: true },
			draft: {
				type: 'boolean',
				description:
					'true to create a draft (unpublished) release, false to create a published one.',
			},
			prerelease: {
				type: 'boolean',
				description:
					'Whether to identify the release as a prerelease or a full release.',
			},
			immutable: {
				type: 'boolean',
				description: 'Whether or not the release is immutable.',
			},
			created_at: { type: 'string', format: 'date-time' },
			published_at: { type: 'string', format: 'date-time', nullable: true },
			updated_at: { type: 'string', format: 'date-time', nullable: true },
			author: { $ref: 'simple-user' },
			assets: { type: 'array', items: { $ref: 'release-asset' } },
			body_html: { type: 'string' },
			body_text: { type: 'string' },
			mentions_count: { type: 'integer' },
			discussion_url: {
				type: 'string',
				format: 'uri',
				description: 'The URL of the release discussion.',
			},
			reactions: { $ref: 'reaction-rollup' },
		},
	}),
	'release-asset': () => ({
		type: 'object',
		description: 'Data related to a release.',
		required: [
			'id',
			'name',
			'content_type',
			'size',
			'digest',
			'state',
			'url',
			'node_id',
			'download_count',
			'label',
			'uploader',
			'browser_download_url',
			'created_at',
			'updated_at',
		],
		properties: {
			url: { type: 'string', format: 'uri' },
			browser_download_url: { type: 'string', format: 'uri' },
			id: { type: 'integer' },
			node_id: { type: 'string' },
			name: { type: 'string', description: 'The file name of the asset.' },
			label: { type: 'string', nullable: true },
			state: {
				type: 'string',
				description: 'State of the release asset.',
				enum: ['uploaded', 'open'],
			},
			content_type: { type: 'string' },
			size: { type: 'integer' },
			digest: { type: 'string', nullable: true },
			download_count: { type: 'integer' },
			created_at: { type: 'string', format: 'date-time' },
			updated_at: { type: 'string', format: 'date-time' },
			uploader: { $ref: 'nullable-simple-user' },
		},
	}),
	'release-notes-content': () => ({
		type: 'object',
		description: 'Generated name and body describing a release',
		required: ['name', 'body'],
		properties: {
			name: {
				type: 'string',
				description: 'The generated name of the release',
			},
			body: {
				type: 'string',
				description:
					'The generated body describing the contents of the release supporting markdown formatting',
			},
		},
	}),
	'removed-from-project-issue-event': () => ({
		type: 'object',
		description: 'Removed from Project Issue Event',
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
	'renamed-issue-event': () => ({
		type: 'object',
		description: 'Renamed Issue Event',
		required: [
			'rename',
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
			rename: {
				type: 'object',
				required: ['from', 'to'],
				properties: { from: { type: 'string' }, to: { type: 'string' } },
			},
		},
	}),
	'repo-codespaces-secret': () => ({
		type: 'object',
		description: 'Set repository secrets for GitHub Codespaces.',
		required: ['name', 'created_at', 'updated_at'],
		properties: {
			name: { type: 'string', description: 'The name of the secret.' },
			created_at: { type: 'string', format: 'date-time' },
			updated_at: { type: 'string', format: 'date-time' },
		},
	}),
	repository: () => ({
		type: 'object',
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
	'repository-advisory': () => ({
		type: 'object',
		description: 'A repository security advisory.',
		required: [
			'ghsa_id',
			'cve_id',
			'url',
			'html_url',
			'summary',
			'description',
			'severity',
			'author',
			'publisher',
			'identifiers',
			'state',
			'created_at',
			'updated_at',
			'published_at',
			'closed_at',
			'withdrawn_at',
			'submission',
			'vulnerabilities',
			'cvss',
			'cwes',
			'cwe_ids',
			'credits',
			'credits_detailed',
			'collaborating_users',
			'collaborating_teams',
			'private_fork',
		],
		additionalProperties: false,
		properties: {
			ghsa_id: {
				type: 'string',
				description: 'The GitHub Security Advisory ID.',
			},
			cve_id: {
				type: 'string',
				nullable: true,
				description: 'The Common Vulnerabilities and Exposures (CVE) ID.',
			},
			url: {
				type: 'string',
				format: 'uri',
				description: 'The API URL for the advisory.',
			},
			html_url: {
				type: 'string',
				format: 'uri',
				description: 'The URL for the advisory.',
			},
			summary: {
				type: 'string',
				description: 'A short summary of the advisory.',
				maxLength: 1024,
			},
			description: {
				type: 'string',
				nullable: true,
				description: 'A detailed description of what the advisory entails.',
				maxLength: 65535,
			},
			severity: {
				type: 'string',
				nullable: true,
				description: 'The severity of the advisory.',
				enum: ['critical', 'high', 'medium', 'low'],
			},
			author: {
				nullable: true,
				description: 'The author of the advisory.',
				allOf: [{ $ref: 'simple-user' }],
			},
			publisher: {
				nullable: true,
				description: 'The publisher of the advisory.',
				allOf: [{ $ref: 'simple-user' }],
			},
			identifiers: {
				type: 'array',
				items: {
					type: 'object',
					required: ['type', 'value'],
					properties: {
						type: {
							type: 'string',
							description: 'The type of identifier.',
							enum: ['CVE', 'GHSA'],
						},
						value: { type: 'string', description: 'The identifier value.' },
					},
				},
			},
			state: {
				type: 'string',
				description: 'The state of the advisory.',
				enum: ['published', 'closed', 'withdrawn', 'draft', 'triage'],
			},
			created_at: {
				type: 'string',
				format: 'date-time',
				nullable: true,
				description:
					'The date and time of when the advisory was created, in ISO 8601 format.',
			},
			updated_at: {
				type: 'string',
				format: 'date-time',
				nullable: true,
				description:
					'The date and time of when the advisory was last updated, in ISO 8601 format.',
			},
			published_at: {
				type: 'string',
				format: 'date-time',
				nullable: true,
				description:
					'The date and time of when the advisory was published, in ISO 8601 format.',
			},
			closed_at: {
				type: 'string',
				format: 'date-time',
				nullable: true,
				description:
					'The date and time of when the advisory was closed, in ISO 8601 format.',
			},
			withdrawn_at: {
				type: 'string',
				format: 'date-time',
				nullable: true,
				description:
					'The date and time of when the advisory was withdrawn, in ISO 8601 format.',
			},
			submission: {
				type: 'object',
				nullable: true,
				required: ['accepted'],
				properties: {
					accepted: {
						type: 'boolean',
						description:
							"Whether a private vulnerability report was accepted by the repository's administrators.",
					},
				},
			},
			vulnerabilities: {
				type: 'array',
				nullable: true,
				items: { $ref: 'repository-advisory-vulnerability' },
			},
			cvss: {
				type: 'object',
				nullable: true,
				required: ['vector_string', 'score'],
				properties: {
					vector_string: {
						type: 'string',
						nullable: true,
						description: 'The CVSS vector.',
					},
					score: {
						type: 'number',
						nullable: true,
						description: 'The CVSS score.',
						minimum: 0,
						maximum: 10,
					},
				},
			},
			cvss_severities: { $ref: 'cvss-severities' },
			cwes: {
				type: 'array',
				nullable: true,
				items: {
					type: 'object',
					required: ['cwe_id', 'name'],
					properties: {
						cwe_id: {
							type: 'string',
							description: 'The Common Weakness Enumeration (CWE) identifier.',
						},
						name: { type: 'string', description: 'The name of the CWE.' },
					},
				},
			},
			cwe_ids: {
				type: 'array',
				nullable: true,
				description: 'A list of only the CWE IDs.',
				items: { type: 'string' },
			},
			credits: {
				type: 'array',
				nullable: true,
				items: {
					type: 'object',
					properties: {
						login: {
							type: 'string',
							description: 'The username of the user credited.',
						},
						type: { $ref: 'security-advisory-credit-types' },
					},
				},
			},
			credits_detailed: {
				type: 'array',
				nullable: true,
				items: { $ref: 'repository-advisory-credit' },
			},
			collaborating_users: {
				type: 'array',
				nullable: true,
				description: 'A list of users that collaborate on the advisory.',
				items: { $ref: 'simple-user' },
			},
			collaborating_teams: {
				type: 'array',
				nullable: true,
				description: 'A list of teams that collaborate on the advisory.',
				items: { $ref: 'team' },
			},
			private_fork: {
				nullable: true,
				description:
					"A temporary private fork of the advisory's repository for collaborating on a fix.",
				allOf: [{ $ref: 'simple-repository' }],
			},
		},
	}),
	'repository-advisory-comment': () => ({
		type: 'object',
		description: 'A comment on a repository security advisory.',
		required: [
			'id',
			'node_id',
			'url',
			'html_url',
			'body',
			'user',
			'created_at',
			'updated_at',
			'advisory_url',
			'author_association',
		],
		additionalProperties: false,
		properties: {
			id: {
				type: 'integer',
				format: 'int64',
				description: 'Unique identifier of the advisory comment.',
			},
			node_id: { type: 'string' },
			url: {
				type: 'string',
				format: 'uri',
				description: 'API URL for the advisory comment.',
			},
			html_url: {
				type: 'string',
				format: 'uri',
				description: 'Web URL for the advisory comment.',
			},
			body: {
				type: 'string',
				description: 'Contents of the advisory comment.',
			},
			user: { $ref: 'nullable-simple-user' },
			created_at: { type: 'string', format: 'date-time' },
			updated_at: { type: 'string', format: 'date-time' },
			advisory_url: { type: 'string', format: 'uri' },
			author_association: { $ref: 'author-association' },
		},
	}),
	'repository-advisory-credit': () => ({
		type: 'object',
		description: 'A credit given to a user for a repository security advisory.',
		required: ['user', 'type', 'state'],
		additionalProperties: false,
		properties: {
			user: { $ref: 'simple-user' },
			type: { $ref: 'security-advisory-credit-types' },
			state: {
				type: 'string',
				description: "The state of the user's acceptance of the credit.",
				enum: ['accepted', 'declined', 'pending'],
			},
		},
	}),
	'repository-advisory-vulnerability': () => ({
		type: 'object',
		description:
			'A product affected by the vulnerability detailed in a repository security advisory.',
		required: [
			'package',
			'vulnerable_version_range',
			'patched_versions',
			'vulnerable_functions',
		],
		additionalProperties: false,
		properties: {
			package: {
				type: 'object',
				nullable: true,
				description: 'The name of the package affected by the vulnerability.',
				required: ['ecosystem', 'name'],
				properties: {
					ecosystem: { $ref: 'security-advisory-ecosystems' },
					name: {
						type: 'string',
						nullable: true,
						description: 'The unique package name within its ecosystem.',
					},
				},
			},
			vulnerable_version_range: {
				type: 'string',
				nullable: true,
				description:
					'The range of the package versions affected by the vulnerability.',
			},
			patched_versions: {
				type: 'string',
				nullable: true,
				description: 'The package version(s) that resolve the vulnerability.',
			},
			vulnerable_functions: {
				type: 'array',
				nullable: true,
				description: 'The functions in the package that are affected.',
				items: { type: 'string' },
			},
		},
	}),
	'repository-collaborator-permission': () => ({
		type: 'object',
		description: 'Repository Collaborator Permission',
		required: ['permission', 'role_name', 'user'],
		properties: {
			permission: { type: 'string' },
			role_name: { type: 'string' },
			user: { $ref: 'nullable-collaborator' },
		},
	}),
	'repository-copilot-code-review-settings': () => ({
		type: 'object',
		description:
			"The repository's Copilot code review settings. These settings tune reviews; they do not enable Copilot code review.",
		required: [
			'review_effort',
			'available_review_efforts',
			'severity_filter',
			'custom_instructions_enabled',
			'mcp_enabled',
			'cross_repo_context_enabled',
		],
		properties: {
			review_effort: {
				type: 'object',
				description:
					'The review effort for the repository. For more information, see [Review effort level](https://docs.github.com/copilot/concepts/agent-capabilities/agent-powered-workflows-and-operations/code-review#review-effort-level).',
				required: ['configured', 'effective'],
				properties: {
					configured: {
						type: 'string',
						nullable: true,
						description:
							'The review effort stored for the repository. Null means the repository inherits the default, or has stored a value that is not currently available.',
					},
					effective: {
						type: 'string',
						description:
							'The review effort reviews use when the requester and the pull request do not choose one. When that effort is not currently available for the repository, this reports the effort reviews would use without it.',
					},
				},
			},
			available_review_efforts: {
				type: 'array',
				description:
					'The review efforts that can currently be set for this repository, in display order.',
				items: { type: 'string' },
			},
			severity_filter: {
				type: 'string',
				description:
					'Which review comment severities Copilot code review leaves out. `no_filter` keeps every comment, `low` leaves out low-severity comments, and `low_and_medium` leaves out low- and medium-severity comments.',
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
				description: 'Whether reviews can use public repository search.',
			},
		},
	}),
	'repository-external-property-payload': () => ({
		type: 'object',
		description:
			'Repository name and associated external custom property value',
		required: ['repository_name', 'value'],
		properties: {
			repository_name: {
				type: 'string',
				description: 'The name of the repository',
			},
			value: {
				type: 'string',
				nullable: true,
				description:
					'The value assigned to the repository. Set to `null` to unset the value for this repository.',
			},
		},
	}),
	'repository-hash-algorithm': () => ({
		type: 'object',
		description: 'Repository hash algorithm',
		required: ['hash_algorithm'],
		properties: {
			hash_algorithm: {
				type: 'string',
				description: 'The Git hash algorithm used by this repository.',
				enum: ['sha1', 'sha256'],
			},
		},
	}),
	'repository-invitation': () => ({
		type: 'object',
		description:
			'Repository invitations let you manage who you collaborate with.',
		required: [
			'id',
			'node_id',
			'permissions',
			'inviter',
			'invitee',
			'repository',
			'url',
			'html_url',
			'created_at',
		],
		properties: {
			id: {
				type: 'integer',
				format: 'int64',
				description: 'Unique identifier of the repository invitation.',
			},
			repository: { $ref: 'minimal-repository' },
			invitee: { $ref: 'nullable-simple-user' },
			inviter: { $ref: 'nullable-simple-user' },
			permissions: {
				type: 'string',
				description: 'The permission associated with the invitation.',
				enum: ['read', 'write', 'admin', 'triage', 'moderate', 'maintain'],
			},
			created_at: { type: 'string', format: 'date-time' },
			expired: {
				type: 'boolean',
				description: 'Whether or not the invitation has expired',
			},
			url: { type: 'string', description: 'URL for the repository invitation' },
			html_url: { type: 'string' },
			node_id: { type: 'string' },
		},
	}),
	'repository-rule': () => ({
		type: 'object',
		description: 'A repository rule.',
		oneOf: [
			{ $ref: 'repository-rule-creation' },
			{ $ref: 'repository-rule-update' },
			{ $ref: 'repository-rule-deletion' },
			{ $ref: 'repository-rule-required-linear-history' },
			{ $ref: 'repository-rule-merge-queue' },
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
			{ $ref: 'repository-rule-workflows' },
			{ $ref: 'repository-rule-code-scanning' },
			{ $ref: 'repository-rule-code-quality' },
			{ $ref: 'repository-rule-code-coverage' },
			{ $ref: 'repository-rule-copilot-code-review' },
			{ $ref: 'repository-rule-license-compliance-scanning' },
			{ $ref: 'repository-rule-file-path-restriction' },
			{ $ref: 'repository-rule-max-file-path-length' },
			{ $ref: 'repository-rule-file-extension-restriction' },
			{ $ref: 'repository-rule-max-file-size' },
		],
	}),
	'repository-rule-branch-name-pattern': () => ({
		type: 'object',
		description: 'Parameters to be used for the branch_name_pattern rule',
		required: ['type'],
		properties: {
			type: { type: 'string', enum: ['branch_name_pattern'] },
			parameters: {
				type: 'object',
				required: ['operator', 'pattern'],
				properties: {
					name: {
						type: 'string',
						description: 'How this rule appears when configuring it.',
					},
					negate: {
						type: 'boolean',
						description: 'If true, the rule will fail if the pattern matches.',
					},
					operator: {
						type: 'string',
						description: 'The operator to use for matching.',
						enum: ['starts_with', 'ends_with', 'contains', 'regex'],
					},
					pattern: {
						type: 'string',
						description: 'The pattern to match with.',
					},
				},
			},
		},
	}),
	'repository-rule-code-coverage': () => ({
		type: 'object',
		description:
			'Enforce minimum line coverage thresholds on pull requests. This rule evaluates uploaded coverage data but does not wait for coverage uploads. To ensure coverage is evaluated before merging, make each status check associated with a coverage upload a required status check.',
		required: ['type'],
		properties: {
			type: { type: 'string', enum: ['code_coverage'] },
			parameters: {
				type: 'object',
				properties: {
					max_coverage_drop: {
						type: 'number',
						format: 'float',
						description:
							'The maximum percentage points that line coverage may drop relative to the default branch. Pull requests that reduce line coverage by more than this amount will be blocked.',
						minimum: 0.0,
						maximum: 100.0,
					},
					minimum_coverage: {
						type: 'number',
						format: 'float',
						description:
							'The absolute minimum line coverage percentage required. Pull requests with line coverage below this threshold will be blocked.',
						minimum: 0.0,
						maximum: 100.0,
					},
				},
			},
		},
	}),
	'repository-rule-code-quality': () => ({
		type: 'object',
		description:
			'Choose which severity levels of code quality results should block pull request merges. When configured, a code quality analysis must be done on the pull request before the changes can be merged.',
		required: ['type'],
		properties: {
			type: { type: 'string', enum: ['code_quality'] },
			parameters: {
				type: 'object',
				required: ['severity'],
				properties: {
					severity: {
						type: 'string',
						description:
							'The lowest severity level at which code quality reviews need to be resolved before commits can be merged.',
						enum: ['errors', 'warnings', 'notes', 'all'],
					},
				},
			},
		},
	}),
	'repository-rule-code-scanning': () => ({
		type: 'object',
		description:
			'Choose which tools must provide code scanning results before the reference is updated. When configured, code scanning must be enabled and have results for both the commit and the reference being updated.',
		required: ['type'],
		properties: {
			type: { type: 'string', enum: ['code_scanning'] },
			parameters: {
				type: 'object',
				required: ['code_scanning_tools'],
				properties: {
					code_scanning_tools: {
						type: 'array',
						description:
							'Tools that must provide code scanning results for this rule to pass.',
						items: { $ref: 'repository-rule-params-code-scanning-tool' },
					},
				},
			},
		},
	}),
	'repository-rule-commit-author-email-pattern': () => ({
		type: 'object',
		description:
			'Parameters to be used for the commit_author_email_pattern rule',
		required: ['type'],
		properties: {
			type: { type: 'string', enum: ['commit_author_email_pattern'] },
			parameters: {
				type: 'object',
				required: ['operator', 'pattern'],
				properties: {
					name: {
						type: 'string',
						description: 'How this rule appears when configuring it.',
					},
					negate: {
						type: 'boolean',
						description: 'If true, the rule will fail if the pattern matches.',
					},
					operator: {
						type: 'string',
						description: 'The operator to use for matching.',
						enum: ['starts_with', 'ends_with', 'contains', 'regex'],
					},
					pattern: {
						type: 'string',
						description: 'The pattern to match with.',
					},
				},
			},
		},
	}),
	'repository-rule-commit-message-pattern': () => ({
		type: 'object',
		description: 'Parameters to be used for the commit_message_pattern rule',
		required: ['type'],
		properties: {
			type: { type: 'string', enum: ['commit_message_pattern'] },
			parameters: {
				type: 'object',
				required: ['operator', 'pattern'],
				properties: {
					name: {
						type: 'string',
						description: 'How this rule appears when configuring it.',
					},
					negate: {
						type: 'boolean',
						description: 'If true, the rule will fail if the pattern matches.',
					},
					operator: {
						type: 'string',
						description: 'The operator to use for matching.',
						enum: ['starts_with', 'ends_with', 'contains', 'regex'],
					},
					pattern: {
						type: 'string',
						description: 'The pattern to match with.',
					},
				},
			},
		},
	}),
	'repository-rule-committer-email-pattern': () => ({
		type: 'object',
		description: 'Parameters to be used for the committer_email_pattern rule',
		required: ['type'],
		properties: {
			type: { type: 'string', enum: ['committer_email_pattern'] },
			parameters: {
				type: 'object',
				required: ['operator', 'pattern'],
				properties: {
					name: {
						type: 'string',
						description: 'How this rule appears when configuring it.',
					},
					negate: {
						type: 'boolean',
						description: 'If true, the rule will fail if the pattern matches.',
					},
					operator: {
						type: 'string',
						description: 'The operator to use for matching.',
						enum: ['starts_with', 'ends_with', 'contains', 'regex'],
					},
					pattern: {
						type: 'string',
						description: 'The pattern to match with.',
					},
				},
			},
		},
	}),
	'repository-rule-copilot-code-review': () => ({
		type: 'object',
		description:
			'Request Copilot code review for new pull requests automatically if the author has access to Copilot code review and AI credits.',
		required: ['type'],
		properties: {
			type: { type: 'string', enum: ['copilot_code_review'] },
			parameters: {
				type: 'object',
				properties: {
					review_draft_pull_requests: {
						type: 'boolean',
						description:
							'Copilot automatically reviews draft pull requests before they are marked as ready for review.',
					},
					review_on_push: {
						type: 'boolean',
						description:
							'Copilot automatically reviews each new push to the pull request.',
					},
				},
			},
		},
	}),
	'repository-rule-creation': () => ({
		type: 'object',
		description:
			'Only allow users with bypass permission to create matching refs.',
		required: ['type'],
		properties: { type: { type: 'string', enum: ['creation'] } },
	}),
	'repository-rule-deletion': () => ({
		type: 'object',
		description:
			'Only allow users with bypass permissions to delete matching refs.',
		required: ['type'],
		properties: { type: { type: 'string', enum: ['deletion'] } },
	}),
	'repository-rule-detailed': () => ({
		type: 'object',
		description: 'A repository rule with ruleset details.',
		oneOf: [
			{
				allOf: [
					{ $ref: 'repository-rule-creation' },
					{ $ref: 'repository-rule-ruleset-info' },
				],
			},
			{
				allOf: [
					{ $ref: 'repository-rule-update' },
					{ $ref: 'repository-rule-ruleset-info' },
				],
			},
			{
				allOf: [
					{ $ref: 'repository-rule-deletion' },
					{ $ref: 'repository-rule-ruleset-info' },
				],
			},
			{
				allOf: [
					{ $ref: 'repository-rule-required-linear-history' },
					{ $ref: 'repository-rule-ruleset-info' },
				],
			},
			{
				allOf: [
					{ $ref: 'repository-rule-merge-queue' },
					{ $ref: 'repository-rule-ruleset-info' },
				],
			},
			{
				allOf: [
					{ $ref: 'repository-rule-required-deployments' },
					{ $ref: 'repository-rule-ruleset-info' },
				],
			},
			{
				allOf: [
					{ $ref: 'repository-rule-required-signatures' },
					{ $ref: 'repository-rule-ruleset-info' },
				],
			},
			{
				allOf: [
					{ $ref: 'repository-rule-pull-request' },
					{ $ref: 'repository-rule-ruleset-info' },
				],
			},
			{
				allOf: [
					{ $ref: 'repository-rule-required-status-checks' },
					{ $ref: 'repository-rule-ruleset-info' },
				],
			},
			{
				allOf: [
					{ $ref: 'repository-rule-non-fast-forward' },
					{ $ref: 'repository-rule-ruleset-info' },
				],
			},
			{
				allOf: [
					{ $ref: 'repository-rule-commit-message-pattern' },
					{ $ref: 'repository-rule-ruleset-info' },
				],
			},
			{
				allOf: [
					{ $ref: 'repository-rule-commit-author-email-pattern' },
					{ $ref: 'repository-rule-ruleset-info' },
				],
			},
			{
				allOf: [
					{ $ref: 'repository-rule-committer-email-pattern' },
					{ $ref: 'repository-rule-ruleset-info' },
				],
			},
			{
				allOf: [
					{ $ref: 'repository-rule-branch-name-pattern' },
					{ $ref: 'repository-rule-ruleset-info' },
				],
			},
			{
				allOf: [
					{ $ref: 'repository-rule-tag-name-pattern' },
					{ $ref: 'repository-rule-ruleset-info' },
				],
			},
			{
				allOf: [
					{ $ref: 'repository-rule-workflows' },
					{ $ref: 'repository-rule-ruleset-info' },
				],
			},
			{
				allOf: [
					{ $ref: 'repository-rule-code-scanning' },
					{ $ref: 'repository-rule-ruleset-info' },
				],
			},
			{
				allOf: [
					{ $ref: 'repository-rule-code-quality' },
					{ $ref: 'repository-rule-ruleset-info' },
				],
			},
			{
				allOf: [
					{ $ref: 'repository-rule-code-coverage' },
					{ $ref: 'repository-rule-ruleset-info' },
				],
			},
			{
				allOf: [
					{ $ref: 'repository-rule-copilot-code-review' },
					{ $ref: 'repository-rule-ruleset-info' },
				],
			},
			{
				allOf: [
					{ $ref: 'repository-rule-license-compliance-scanning' },
					{ $ref: 'repository-rule-ruleset-info' },
				],
			},
			{
				allOf: [
					{ $ref: 'repository-rule-file-path-restriction' },
					{ $ref: 'repository-rule-ruleset-info' },
				],
			},
			{
				allOf: [
					{ $ref: 'repository-rule-max-file-path-length' },
					{ $ref: 'repository-rule-ruleset-info' },
				],
			},
			{
				allOf: [
					{ $ref: 'repository-rule-file-extension-restriction' },
					{ $ref: 'repository-rule-ruleset-info' },
				],
			},
			{
				allOf: [
					{ $ref: 'repository-rule-max-file-size' },
					{ $ref: 'repository-rule-ruleset-info' },
				],
			},
		],
	}),
	'repository-rule-enforcement': () => ({
		type: 'string',
		description:
			'The enforcement level of the ruleset. `evaluate` allows admins to test rules before enforcing them. Admins can view insights on the Rule Insights page (`evaluate` is only available with GitHub Enterprise).',
		enum: ['disabled', 'active', 'evaluate'],
	}),
	'repository-rule-file-extension-restriction': () => ({
		type: 'object',
		description:
			'Prevent commits that include files with specified file extensions from being pushed to the commit graph.',
		required: ['type'],
		properties: {
			type: { type: 'string', enum: ['file_extension_restriction'] },
			parameters: {
				type: 'object',
				required: ['restricted_file_extensions'],
				properties: {
					restricted_file_extensions: {
						type: 'array',
						description:
							'The file extensions that are restricted from being pushed to the commit graph.',
						items: { type: 'string' },
					},
				},
			},
		},
	}),
	'repository-rule-file-path-restriction': () => ({
		type: 'object',
		description:
			'Prevent commits that include changes in specified file and folder paths from being pushed to the commit graph. This includes absolute paths that contain file names.',
		required: ['type'],
		properties: {
			type: { type: 'string', enum: ['file_path_restriction'] },
			parameters: {
				type: 'object',
				required: ['restricted_file_paths'],
				properties: {
					ignored_file_paths: {
						type: 'array',
						description:
							'Files matching these patterns are allowed even when they also match a restricted path.',
						items: { type: 'string' },
					},
					restricted_file_paths: {
						type: 'array',
						description:
							'The file paths that are restricted from being pushed to the commit graph.',
						items: { type: 'string' },
					},
				},
			},
		},
	}),
	'repository-rule-license-compliance-scanning': () => ({
		type: 'object',
		description:
			"Enforce any added or changed dependencies to comply with the organization's license policy.",
		required: ['type'],
		properties: {
			type: { type: 'string', enum: ['license_compliance_scanning'] },
		},
	}),
	'repository-rule-max-file-path-length': () => ({
		type: 'object',
		description:
			'Prevent commits that include file paths that exceed the specified character limit from being pushed to the commit graph.',
		required: ['type'],
		properties: {
			type: { type: 'string', enum: ['max_file_path_length'] },
			parameters: {
				type: 'object',
				required: ['max_file_path_length'],
				properties: {
					max_file_path_length: {
						type: 'integer',
						description:
							'The maximum amount of characters allowed in file paths.',
						minimum: 1,
						maximum: 32767,
					},
				},
			},
		},
	}),
	'repository-rule-max-file-size': () => ({
		type: 'object',
		description:
			'Prevent commits with individual files that exceed the specified limit from being pushed to the commit graph.',
		required: ['type'],
		properties: {
			type: { type: 'string', enum: ['max_file_size'] },
			parameters: {
				type: 'object',
				required: ['max_file_size'],
				properties: {
					ignored_file_paths: {
						type: 'array',
						description:
							'Files matching these patterns may exceed the maximum size.',
						items: { type: 'string' },
					},
					max_file_size: {
						type: 'integer',
						description:
							'The maximum file size allowed in megabytes. This limit does not apply to Git Large File Storage (Git LFS).',
						minimum: 1,
						maximum: 100,
					},
				},
			},
		},
	}),
	'repository-rule-merge-queue': () => ({
		type: 'object',
		description: 'Merges must be performed via a merge queue.',
		required: ['type'],
		properties: {
			type: { type: 'string', enum: ['merge_queue'] },
			parameters: {
				type: 'object',
				required: [
					'check_response_timeout_minutes',
					'grouping_strategy',
					'max_entries_to_build',
					'max_entries_to_merge',
					'merge_method',
					'min_entries_to_merge',
					'min_entries_to_merge_wait_minutes',
				],
				properties: {
					check_response_timeout_minutes: {
						type: 'integer',
						description:
							'Maximum time for a required status check to report a conclusion. After this much time has elapsed, checks that have not reported a conclusion will be assumed to have failed',
						minimum: 1,
						maximum: 360,
					},
					grouping_strategy: {
						type: 'string',
						description:
							'When set to ALLGREEN, the merge commit created by merge queue for each PR in the group must pass all required checks to merge. When set to HEADGREEN, only the commit at the head of the merge group, i.e. the commit containing changes from all of the PRs in the group, must pass its required checks to merge.',
						enum: ['ALLGREEN', 'HEADGREEN'],
					},
					max_entries_to_build: {
						type: 'integer',
						description:
							'Limit the number of queued pull requests requesting checks and workflow runs at the same time.',
						minimum: 0,
						maximum: 100,
					},
					max_entries_to_merge: {
						type: 'integer',
						description:
							'The maximum number of PRs that will be merged together in a group.',
						minimum: 0,
						maximum: 100,
					},
					merge_method: {
						type: 'string',
						description:
							'Method to use when merging changes from queued pull requests.',
						enum: ['MERGE', 'SQUASH', 'REBASE'],
					},
					min_entries_to_merge: {
						type: 'integer',
						description:
							'The minimum number of PRs that will be merged together in a group.',
						minimum: 0,
						maximum: 100,
					},
					min_entries_to_merge_wait_minutes: {
						type: 'integer',
						description:
							'The time merge queue should wait after the first PR is added to the queue for the minimum group size to be met. After this time has elapsed, the minimum group size will be ignored and a smaller group will be merged.',
						minimum: 0,
						maximum: 360,
					},
				},
			},
		},
	}),
	'repository-rule-non-fast-forward': () => ({
		type: 'object',
		description: 'Prevent users with push access from force pushing to refs.',
		required: ['type'],
		properties: { type: { type: 'string', enum: ['non_fast_forward'] } },
	}),
	'repository-rule-params-actor': () => ({
		type: 'object',
		description: 'An actor allowed to dismiss pull request reviews',
		required: ['id', 'type'],
		properties: {
			id: {
				type: 'integer',
				description: 'ID of the actor that can dismiss reviews.',
			},
			type: {
				type: 'string',
				description: 'The type of the actor',
				enum: ['User', 'Team', 'IntegrationInstallation', 'RepositoryRole'],
			},
		},
	}),
	'repository-rule-params-code-scanning-tool': () => ({
		type: 'object',
		description:
			'A tool that must provide code scanning results for this rule to pass.',
		required: ['alerts_threshold', 'security_alerts_threshold', 'tool'],
		properties: {
			alerts_threshold: {
				type: 'string',
				description:
					'The severity level at which code scanning results that raise alerts block a reference update. For more information on alert severity levels, see "[About code scanning alerts](https://docs.github.com/code-security/code-scanning/managing-code-scanning-alerts/about-code-scanning-alerts#about-alert-severity-and-security-severity-levels)."',
				enum: ['none', 'errors', 'errors_and_warnings', 'all'],
			},
			security_alerts_threshold: {
				type: 'string',
				description:
					'The severity level at which code scanning results that raise security alerts block a reference update. For more information on security severity levels, see "[About code scanning alerts](https://docs.github.com/code-security/code-scanning/managing-code-scanning-alerts/about-code-scanning-alerts#about-alert-severity-and-security-severity-levels)."',
				enum: ['none', 'critical', 'high_or_higher', 'medium_or_higher', 'all'],
			},
			tool: { type: 'string', description: 'The name of a code scanning tool' },
		},
	}),
	'repository-rule-params-dismissal-restriction': () => ({
		type: 'object',
		description:
			'Specify people, teams, or apps allowed to dismiss pull request reviews.',
		required: ['enabled'],
		properties: {
			allowed_actors: {
				type: 'array',
				description:
					'Specify people, teams, or apps allowed to dismiss pull request reviews.',
				items: { $ref: 'repository-rule-params-actor' },
			},
			enabled: {
				type: 'boolean',
				description: 'Whether to restrict review dismissal to specific actors.',
			},
		},
	}),
	'repository-rule-params-required-reviewer-configuration': () => ({
		type: 'object',
		description:
			'A reviewing team, and file patterns describing which files they must approve changes to.',
		required: ['file_patterns', 'minimum_approvals', 'reviewer'],
		properties: {
			file_patterns: {
				type: 'array',
				description:
					'Array of file patterns. Pull requests which change matching files must be approved by the specified team. File patterns use fnmatch syntax.',
				items: { type: 'string' },
			},
			minimum_approvals: {
				type: 'integer',
				description:
					'Minimum number of approvals required from the specified team. If set to zero, the team will be added to the pull request but approval is optional.',
			},
			reviewer: { $ref: 'repository-rule-params-reviewer' },
		},
	}),
	'repository-rule-params-reviewer': () => ({
		type: 'object',
		description: 'A required reviewing team',
		required: ['id', 'type'],
		properties: {
			id: {
				type: 'integer',
				description:
					'ID of the reviewer which must review changes to matching files.',
			},
			type: {
				type: 'string',
				description: 'The type of the reviewer',
				enum: ['Team'],
			},
		},
	}),
	'repository-rule-params-status-check-configuration': () => ({
		type: 'object',
		description: 'Required status check',
		required: ['context'],
		properties: {
			context: {
				type: 'string',
				description:
					'The status check context name that must be present on the commit.',
			},
			integration_id: {
				type: 'integer',
				description:
					'The optional integration ID that this status check must originate from.',
			},
		},
	}),
	'repository-rule-params-workflow-file-reference': () => ({
		type: 'object',
		description: 'A workflow that must run for this rule to pass',
		required: ['path', 'repository_id'],
		properties: {
			path: { type: 'string', description: 'The path to the workflow file' },
			ref: {
				type: 'string',
				description: 'The ref (branch or tag) of the workflow file to use',
			},
			repository_id: {
				type: 'integer',
				description: 'The ID of the repository where the workflow is defined',
			},
			sha: {
				type: 'string',
				description: 'The commit SHA of the workflow file to use',
			},
		},
	}),
	'repository-rule-pull-request': () => ({
		type: 'object',
		description:
			'Require all commits be made to a non-target branch and submitted via a pull request before they can be merged.',
		required: ['type'],
		properties: {
			type: { type: 'string', enum: ['pull_request'] },
			parameters: {
				type: 'object',
				required: [
					'dismiss_stale_reviews_on_push',
					'require_code_owner_review',
					'require_last_push_approval',
					'required_approving_review_count',
					'required_review_thread_resolution',
				],
				properties: {
					allowed_merge_methods: {
						type: 'array',
						description:
							'Array of allowed merge methods. Allowed values include `merge`, `squash`, and `rebase`. At least one option must be enabled.',
						items: { type: 'string', enum: ['merge', 'squash', 'rebase'] },
					},
					dismiss_stale_reviews_on_push: {
						type: 'boolean',
						description:
							'New, reviewable commits pushed will dismiss previous pull request review approvals.',
					},
					dismissal_restriction: {
						$ref: 'repository-rule-params-dismissal-restriction',
					},
					require_code_owner_review: {
						type: 'boolean',
						description:
							'Require an approving review in pull requests that modify files that have a designated code owner.',
					},
					require_extra_approval_for_unattributed_changes: {
						type: 'boolean',
						description:
							'When Copilot opens a pull request without a human collaborator, require one more approving review if a non-zero approval count is required.',
					},
					require_last_push_approval: {
						type: 'boolean',
						description:
							'Whether the most recent reviewable push must be approved by someone other than the person who pushed it.',
					},
					required_approving_review_count: {
						type: 'integer',
						description:
							'The number of approving reviews that are required before a pull request can be merged.',
						minimum: 0,
						maximum: 10,
					},
					required_review_thread_resolution: {
						type: 'boolean',
						description:
							'All conversations on code must be resolved before a pull request can be merged.',
					},
					required_reviewers: {
						type: 'array',
						description:
							'A collection of reviewers and associated file patterns. Each reviewer has a list of file patterns which determine the files that reviewer is required to review.',
						items: {
							$ref: 'repository-rule-params-required-reviewer-configuration',
						},
					},
				},
			},
		},
	}),
	'repository-rule-required-deployments': () => ({
		type: 'object',
		description:
			'Choose which environments must be successfully deployed to before refs can be pushed into a ref that matches this rule.',
		required: ['type'],
		properties: {
			type: { type: 'string', enum: ['required_deployments'] },
			parameters: {
				type: 'object',
				required: ['required_deployment_environments'],
				properties: {
					required_deployment_environments: {
						type: 'array',
						description:
							'The environments that must be successfully deployed to before branches can be merged.',
						items: { type: 'string' },
					},
				},
			},
		},
	}),
	'repository-rule-required-linear-history': () => ({
		type: 'object',
		description: 'Prevent merge commits from being pushed to matching refs.',
		required: ['type'],
		properties: { type: { type: 'string', enum: ['required_linear_history'] } },
	}),
	'repository-rule-required-signatures': () => ({
		type: 'object',
		description:
			'Commits pushed to matching refs must have verified signatures.',
		required: ['type'],
		properties: { type: { type: 'string', enum: ['required_signatures'] } },
	}),
	'repository-rule-required-status-checks': () => ({
		type: 'object',
		description:
			'Choose which status checks must pass before the ref is updated. When enabled, commits must first be pushed to another ref where the checks pass.',
		required: ['type'],
		properties: {
			type: { type: 'string', enum: ['required_status_checks'] },
			parameters: {
				type: 'object',
				required: [
					'required_status_checks',
					'strict_required_status_checks_policy',
				],
				properties: {
					do_not_enforce_on_create: {
						type: 'boolean',
						description:
							'Allow repositories and branches to be created if a check would otherwise prohibit it.',
					},
					required_status_checks: {
						type: 'array',
						description: 'Status checks that are required.',
						items: {
							$ref: 'repository-rule-params-status-check-configuration',
						},
					},
					strict_required_status_checks_policy: {
						type: 'boolean',
						description:
							'Whether pull requests targeting a matching branch must be tested with the latest code. This setting will not take effect unless at least one status check is enabled.',
					},
				},
			},
		},
	}),
	'repository-rule-ruleset-info': () => ({
		description:
			'User-defined metadata to store domain-specific information limited to 8 keys with scalar values.',
		properties: {
			ruleset_source_type: {
				type: 'string',
				description:
					'The type of source for the ruleset that includes this rule.',
				enum: ['Repository', 'Organization'],
			},
			ruleset_source: {
				type: 'string',
				description:
					'The name of the source of the ruleset that includes this rule.',
			},
			ruleset_id: {
				type: 'integer',
				description: 'The ID of the ruleset that includes this rule.',
			},
		},
	}),
	'repository-rule-tag-name-pattern': () => ({
		type: 'object',
		description: 'Parameters to be used for the tag_name_pattern rule',
		required: ['type'],
		properties: {
			type: { type: 'string', enum: ['tag_name_pattern'] },
			parameters: {
				type: 'object',
				required: ['operator', 'pattern'],
				properties: {
					name: {
						type: 'string',
						description: 'How this rule appears when configuring it.',
					},
					negate: {
						type: 'boolean',
						description: 'If true, the rule will fail if the pattern matches.',
					},
					operator: {
						type: 'string',
						description: 'The operator to use for matching.',
						enum: ['starts_with', 'ends_with', 'contains', 'regex'],
					},
					pattern: {
						type: 'string',
						description: 'The pattern to match with.',
					},
				},
			},
		},
	}),
	'repository-rule-update': () => ({
		type: 'object',
		description:
			'Only allow users with bypass permission to update matching refs.',
		required: ['type'],
		properties: {
			type: { type: 'string', enum: ['update'] },
			parameters: {
				type: 'object',
				required: ['update_allows_fetch_and_merge'],
				properties: {
					update_allows_fetch_and_merge: {
						type: 'boolean',
						description: 'Branch can pull changes from its upstream repository',
					},
				},
			},
		},
	}),
	'repository-rule-workflows': () => ({
		type: 'object',
		description:
			'Require all changes made to a targeted branch to pass the specified workflows before they can be merged.',
		required: ['type'],
		properties: {
			type: { type: 'string', enum: ['workflows'] },
			parameters: {
				type: 'object',
				required: ['workflows'],
				properties: {
					do_not_enforce_on_create: {
						type: 'boolean',
						description:
							'Allow repositories and branches to be created if a check would otherwise prohibit it.',
					},
					workflows: {
						type: 'array',
						description: 'Workflows that must pass for this rule to pass.',
						items: { $ref: 'repository-rule-params-workflow-file-reference' },
					},
				},
			},
		},
	}),
	'repository-ruleset': () => ({
		type: 'object',
		description: 'A set of rules to apply when specified conditions are met.',
		required: ['id', 'name', 'source', 'enforcement'],
		properties: {
			id: { type: 'integer', description: 'The ID of the ruleset' },
			name: { type: 'string', description: 'The name of the ruleset' },
			target: {
				type: 'string',
				description: 'The target of the ruleset',
				enum: ['branch', 'tag', 'push', 'repository'],
			},
			source_type: {
				type: 'string',
				description: 'The type of the source of the ruleset',
				enum: ['Repository', 'Organization', 'Enterprise'],
			},
			source: { type: 'string', description: 'The name of the source' },
			enforcement: { $ref: 'repository-rule-enforcement' },
			bypass_actors: {
				type: 'array',
				description: 'The actors that can bypass the rules in this ruleset',
				items: { $ref: 'repository-ruleset-bypass-actor' },
			},
			current_user_can_bypass: {
				type: 'string',
				description:
					'The bypass type of the user making the API request for this ruleset. This field is only returned when querying the repository-level endpoint.',
				enum: ['always', 'pull_requests_only', 'never', 'exempt'],
			},
			node_id: { type: 'string' },
			_links: {
				type: 'object',
				properties: {
					self: {
						type: 'object',
						properties: {
							href: { type: 'string', description: 'The URL of the ruleset' },
						},
					},
					html: {
						type: 'object',
						nullable: true,
						properties: {
							href: {
								type: 'string',
								description: 'The html URL of the ruleset',
							},
						},
					},
				},
			},
			conditions: {
				nullable: true,
				anyOf: [
					{ $ref: 'repository-ruleset-conditions' },
					{ $ref: 'org-ruleset-conditions' },
				],
			},
			rules: { type: 'array', items: { $ref: 'repository-rule' } },
			created_at: { type: 'string', format: 'date-time' },
			updated_at: { type: 'string', format: 'date-time' },
		},
	}),
	'repository-ruleset-bypass-actor': () => ({
		type: 'object',
		description: 'An actor that can bypass rules in a ruleset',
		required: ['actor_type'],
		properties: {
			actor_id: {
				type: 'integer',
				nullable: true,
				description:
					'The ID of the actor that can bypass a ruleset. Required for `Integration`, `RepositoryRole`, `Team`, and `User` actor types. If `actor_type` is `OrganizationAdmin`, `actor_id` is ignored. If `actor_type` is `DeployKey`, this should be null. `OrganizationAdmin` is not applicable for personal repositories.',
			},
			actor_type: {
				type: 'string',
				description: 'The type of actor that can bypass a ruleset.',
				enum: [
					'Integration',
					'OrganizationAdmin',
					'RepositoryRole',
					'Team',
					'DeployKey',
					'User',
				],
			},
			bypass_mode: {
				type: 'string',
				description:
					'When the specified actor can bypass the ruleset. `pull_request` means that an actor can only bypass rules on pull requests. `pull_request` is not applicable for the `DeployKey` actor type. Also, `pull_request` is only applicable to branch rulesets. When `bypass_mode` is `exempt`, rules will not be run for that actor and a bypass audit entry will not be created.',
				enum: ['always', 'pull_request', 'exempt'],
			},
		},
	}),
	'repository-ruleset-conditions': () => ({
		type: 'object',
		description: 'Parameters for a repository ruleset ref name condition',
		properties: {
			ref_name: {
				type: 'object',
				properties: {
					include: {
						type: 'array',
						description:
							'Array of ref names or patterns to include. One of these patterns must match for the condition to pass. Also accepts `~DEFAULT_BRANCH` to include the default branch or `~ALL` to include all branches.',
						items: { type: 'string' },
					},
					exclude: {
						type: 'array',
						description:
							'Array of ref names or patterns to exclude. The condition will not pass if any of these patterns match.',
						items: { type: 'string' },
					},
				},
			},
		},
	}),
	'repository-ruleset-conditions-repository-id-target': () => ({
		type: 'object',
		description: 'Parameters for a repository ID condition',
		required: ['repository_id'],
		properties: {
			repository_id: {
				type: 'object',
				properties: {
					repository_ids: {
						type: 'array',
						description:
							'The repository IDs that the ruleset applies to. One of these IDs must match for the condition to pass.',
						items: { type: 'integer' },
					},
				},
			},
		},
	}),
	'repository-ruleset-conditions-repository-name-target': () => ({
		type: 'object',
		description: 'Parameters for a repository name condition',
		required: ['repository_name'],
		properties: {
			repository_name: {
				type: 'object',
				properties: {
					include: {
						type: 'array',
						description:
							'Array of repository names or patterns to include. One of these patterns must match for the condition to pass. Also accepts `~ALL` to include all repositories.',
						items: { type: 'string' },
					},
					exclude: {
						type: 'array',
						description:
							'Array of repository names or patterns to exclude. The condition will not pass if any of these patterns match.',
						items: { type: 'string' },
					},
					protected: {
						type: 'boolean',
						description:
							'Whether renaming of target repositories is prevented.',
					},
				},
			},
		},
	}),
	'repository-ruleset-conditions-repository-property-spec': () => ({
		type: 'object',
		description: 'Parameters for a targeting a repository property',
		required: ['name', 'property_values'],
		properties: {
			name: {
				type: 'string',
				description: 'The name of the repository property to target',
			},
			property_values: {
				type: 'array',
				description: 'The values to match for the repository property',
				items: { type: 'string' },
			},
			source: {
				type: 'string',
				description:
					"The source of the repository property. Defaults to 'custom' if not specified.",
				enum: ['custom', 'system'],
			},
		},
	}),
	'repository-ruleset-conditions-repository-property-target': () => ({
		type: 'object',
		description: 'Parameters for a repository property condition',
		required: ['repository_property'],
		properties: {
			repository_property: {
				type: 'object',
				properties: {
					include: {
						type: 'array',
						description:
							'The repository properties and values to include. All of these properties must match for the condition to pass.',
						items: {
							$ref: 'repository-ruleset-conditions-repository-property-spec',
						},
					},
					exclude: {
						type: 'array',
						description:
							'The repository properties and values to exclude. The condition will not pass if any of these properties match.',
						items: {
							$ref: 'repository-ruleset-conditions-repository-property-spec',
						},
					},
				},
			},
		},
	}),
	'repository-subscription': () => ({
		type: 'object',
		description:
			'Repository invitations let you manage who you collaborate with.',
		required: [
			'created_at',
			'ignored',
			'reason',
			'subscribed',
			'url',
			'repository_url',
		],
		properties: {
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
			reason: { type: 'string', nullable: true },
			created_at: { type: 'string', format: 'date-time' },
			url: { type: 'string', format: 'uri' },
			repository_url: { type: 'string', format: 'uri' },
		},
	}),
	'review-comment': () => ({
		type: 'object',
		description: 'Legacy Review Comment',
		required: [
			'id',
			'node_id',
			'url',
			'body',
			'diff_hunk',
			'path',
			'position',
			'original_position',
			'commit_id',
			'original_commit_id',
			'user',
			'pull_request_review_id',
			'html_url',
			'pull_request_url',
			'_links',
			'author_association',
			'created_at',
			'updated_at',
		],
		properties: {
			is_copilot_code_review: {
				type: 'boolean',
				description:
					'Whether this comment was produced by Copilot code review.',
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
					'Sources reported as contributing to this comment; may be incomplete.',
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
			url: { type: 'string', format: 'uri' },
			pull_request_review_id: {
				type: 'integer',
				format: 'int64',
				nullable: true,
			},
			id: { type: 'integer', format: 'int64' },
			node_id: { type: 'string' },
			diff_hunk: { type: 'string' },
			path: { type: 'string' },
			position: { type: 'integer', nullable: true },
			original_position: { type: 'integer' },
			commit_id: { type: 'string' },
			original_commit_id: { type: 'string' },
			in_reply_to_id: { type: 'integer' },
			user: { $ref: 'nullable-simple-user' },
			body: { type: 'string' },
			created_at: { type: 'string', format: 'date-time' },
			updated_at: { type: 'string', format: 'date-time' },
			html_url: { type: 'string', format: 'uri' },
			pull_request_url: { type: 'string', format: 'uri' },
			author_association: { $ref: 'author-association' },
			_links: {
				type: 'object',
				required: ['self', 'html', 'pull_request'],
				properties: {
					self: { $ref: 'link' },
					html: { $ref: 'link' },
					pull_request: { $ref: 'link' },
				},
			},
			body_text: { type: 'string' },
			body_html: { type: 'string' },
			reactions: { $ref: 'reaction-rollup' },
			side: {
				type: 'string',
				description:
					'The side of the first line of the range for a multi-line comment.',
				enum: ['LEFT', 'RIGHT'],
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
					'The original line of the blob to which the comment applies. The last line of the range for a multi-line comment',
			},
			start_line: {
				type: 'integer',
				nullable: true,
				description: 'The first line of the range for a multi-line comment.',
			},
			original_start_line: {
				type: 'integer',
				nullable: true,
				description:
					'The original first line of the range for a multi-line comment.',
			},
			subject_type: {
				type: 'string',
				description:
					'The level at which the comment is targeted, can be a diff line or a file.',
				enum: ['line', 'file'],
			},
		},
	}),
	'review-dismissed-issue-event': () => ({
		type: 'object',
		description: 'Review Dismissed Issue Event',
		required: [
			'dismissed_review',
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
			dismissed_review: {
				type: 'object',
				required: ['state', 'review_id', 'dismissal_message'],
				properties: {
					state: { type: 'string' },
					review_id: { type: 'integer' },
					dismissal_message: { type: 'string', nullable: true },
					dismissal_commit_id: { type: 'string' },
				},
			},
		},
	}),
	'review-request-removed-issue-event': () => ({
		type: 'object',
		description: 'Review Request Removed Issue Event',
		required: [
			'review_requester',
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
			review_requester: { $ref: 'simple-user' },
			requested_team: { $ref: 'team' },
			requested_reviewer: { $ref: 'simple-user' },
		},
	}),
	'review-requested-issue-event': () => ({
		type: 'object',
		description: 'Review Requested Issue Event',
		required: [
			'review_requester',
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
			review_requester: { $ref: 'simple-user' },
			requested_team: { $ref: 'team' },
			requested_reviewer: { $ref: 'simple-user' },
		},
	}),
	root: () => ({
		type: 'object',
		required: [
			'current_user_url',
			'current_user_authorizations_html_url',
			'authorizations_url',
			'code_search_url',
			'commit_search_url',
			'emails_url',
			'emojis_url',
			'events_url',
			'feeds_url',
			'followers_url',
			'following_url',
			'gists_url',
			'issue_search_url',
			'issues_url',
			'keys_url',
			'label_search_url',
			'notifications_url',
			'organization_url',
			'organization_repositories_url',
			'organization_teams_url',
			'public_gists_url',
			'rate_limit_url',
			'repository_url',
			'repository_search_url',
			'current_user_repositories_url',
			'starred_url',
			'starred_gists_url',
			'user_url',
			'user_organizations_url',
			'user_repositories_url',
			'user_search_url',
		],
		properties: {
			current_user_url: { type: 'string', format: 'uri-template' },
			current_user_authorizations_html_url: {
				type: 'string',
				format: 'uri-template',
			},
			authorizations_url: { type: 'string', format: 'uri-template' },
			code_search_url: { type: 'string', format: 'uri-template' },
			commit_search_url: { type: 'string', format: 'uri-template' },
			emails_url: { type: 'string', format: 'uri-template' },
			emojis_url: { type: 'string', format: 'uri-template' },
			events_url: { type: 'string', format: 'uri-template' },
			feeds_url: { type: 'string', format: 'uri-template' },
			followers_url: { type: 'string', format: 'uri-template' },
			following_url: { type: 'string', format: 'uri-template' },
			gists_url: { type: 'string', format: 'uri-template' },
			hub_url: { type: 'string', format: 'uri-template' },
			issue_search_url: { type: 'string', format: 'uri-template' },
			issues_url: { type: 'string', format: 'uri-template' },
			keys_url: { type: 'string', format: 'uri-template' },
			label_search_url: { type: 'string', format: 'uri-template' },
			notifications_url: { type: 'string', format: 'uri-template' },
			organization_url: { type: 'string', format: 'uri-template' },
			organization_repositories_url: { type: 'string', format: 'uri-template' },
			organization_teams_url: { type: 'string', format: 'uri-template' },
			public_gists_url: { type: 'string', format: 'uri-template' },
			rate_limit_url: { type: 'string', format: 'uri-template' },
			repository_url: { type: 'string', format: 'uri-template' },
			repository_search_url: { type: 'string', format: 'uri-template' },
			current_user_repositories_url: { type: 'string', format: 'uri-template' },
			starred_url: { type: 'string', format: 'uri-template' },
			starred_gists_url: { type: 'string', format: 'uri-template' },
			topic_search_url: { type: 'string', format: 'uri-template' },
			user_url: { type: 'string', format: 'uri-template' },
			user_organizations_url: { type: 'string', format: 'uri-template' },
			user_repositories_url: { type: 'string', format: 'uri-template' },
			user_search_url: { type: 'string', format: 'uri-template' },
		},
	}),
	'rule-suite': () => ({
		type: 'object',
		description: 'Response',
		properties: {
			id: {
				type: 'integer',
				description: 'The unique identifier of the rule insight.',
			},
			actor_id: {
				type: 'integer',
				nullable: true,
				description: 'The number that identifies the user.',
			},
			actor_name: {
				type: 'string',
				nullable: true,
				description: 'The handle for the GitHub user account.',
			},
			before_sha: {
				type: 'string',
				description: 'The previous commit SHA of the ref.',
			},
			after_sha: {
				type: 'string',
				description: 'The new commit SHA of the ref.',
			},
			ref: {
				type: 'string',
				description: 'The ref name that the evaluation ran on.',
			},
			repository_id: {
				type: 'integer',
				description:
					'The ID of the repository associated with the rule evaluation.',
			},
			repository_name: {
				type: 'string',
				description: 'The name of the repository without the `.git` extension.',
			},
			pushed_at: { type: 'string', format: 'date-time' },
			result: {
				type: 'string',
				description:
					'The result of the rule evaluations for rules with the `active` enforcement status.',
				enum: ['pass', 'fail', 'bypass'],
			},
			evaluation_result: {
				type: 'string',
				nullable: true,
				description:
					'The result of the rule evaluations for rules with the `active` and `evaluate` enforcement statuses, demonstrating whether rules would pass or fail if all rules in the rule suite were `active`. Null if no rules with `evaluate` enforcement status were run.',
				enum: ['pass', 'fail', 'bypass'],
			},
			rule_evaluations: {
				type: 'array',
				description: 'Details on the evaluated rules.',
				items: {
					type: 'object',
					properties: {
						rule_source: {
							type: 'object',
							properties: {
								type: {
									type: 'string',
									description: 'The type of rule source.',
								},
								id: {
									type: 'integer',
									nullable: true,
									description: 'The ID of the rule source.',
								},
								name: {
									type: 'string',
									nullable: true,
									description: 'The name of the rule source.',
								},
							},
						},
						enforcement: {
							type: 'string',
							description: 'The enforcement level of this rule source.',
							enum: ['active', 'evaluate', 'deleted ruleset'],
						},
						result: {
							type: 'string',
							description:
								'The result of the evaluation of the individual rule.',
							enum: ['pass', 'fail'],
						},
						rule_type: { type: 'string', description: 'The type of rule.' },
						metadata: {
							type: 'object',
							nullable: true,
							description: 'Additional metadata about the rule evaluation.',
							oneOf: [
								{ $ref: 'rule-suite-pull-request' },
								{ $ref: 'rule-suite-required-status-checks' },
							],
						},
						details: {
							type: 'string',
							nullable: true,
							description:
								'The detailed failure message for the rule. Null if the rule passed.',
						},
					},
				},
			},
		},
	}),
	'rule-suite-pull-request': () => ({
		type: 'object',
		description: 'Metadata for a pull request rule evaluation result.',
		properties: {
			pull_request: {
				type: 'object',
				description: 'The pull request associated with the rule evaluation.',
				properties: {
					id: {
						type: 'integer',
						description: 'The unique identifier of the pull request.',
					},
					number: {
						type: 'integer',
						description: 'The number of the pull request.',
					},
					user: {
						type: 'object',
						description: 'The user who created the pull request.',
						properties: {
							id: {
								type: 'integer',
								description: 'The unique identifier of the user.',
							},
							login: {
								type: 'string',
								description: 'The handle for the GitHub user account.',
							},
							type: { type: 'string', description: 'The type of the user.' },
						},
					},
					reviews: {
						type: 'array',
						description: 'The reviews associated with the pull request.',
						items: {
							type: 'object',
							properties: {
								id: {
									type: 'integer',
									description: 'The unique identifier of the review.',
								},
								user: {
									type: 'object',
									description: 'The user who submitted the review.',
									properties: {
										id: {
											type: 'integer',
											description: 'The unique identifier of the user.',
										},
										login: {
											type: 'string',
											description: 'The handle for the GitHub user account.',
										},
										type: {
											type: 'string',
											description: 'The type of the user.',
										},
									},
								},
								state: {
									type: 'string',
									description: 'The state of the review.',
								},
							},
						},
					},
					proof_of_presence: {
						type: 'object',
						nullable: true,
						description:
							'The proof of presence evaluation for the pull request. Null if proof of presence was not evaluated.',
						properties: {
							state: {
								type: 'string',
								description: 'The state of the proof of presence evaluation.',
							},
							code: {
								type: 'string',
								description:
									'A code describing the reason for the proof of presence state.',
							},
							base_sha: {
								type: 'string',
								description:
									'The base commit SHA the proof of presence evaluation applies to. Empty if unavailable.',
							},
							head_sha: {
								type: 'string',
								description:
									'The head commit SHA the proof of presence evaluation applies to. Empty if unavailable.',
							},
							required_level: {
								type: 'string',
								description:
									'The authentication level required by the rule. Empty if unavailable.',
							},
							verified_level: {
								type: 'string',
								description:
									'The authentication level that was verified. Empty if proof of presence has not been completed.',
							},
							verified_at: {
								type: 'string',
								description:
									'The time proof of presence was verified, in ISO 8601 format. Empty if proof of presence has not been completed.',
							},
							verifier: {
								type: 'object',
								nullable: true,
								description:
									'The user who provided proof of presence. Null if no proof of presence was recorded.',
								properties: {
									id: {
										type: 'integer',
										description: 'The unique identifier of the user.',
									},
									login: {
										type: 'string',
										description: 'The handle for the GitHub user account.',
									},
									type: {
										type: 'string',
										description: 'The type of the user.',
									},
								},
							},
						},
					},
				},
			},
		},
	}),
	'rule-suite-required-status-checks': () => ({
		type: 'object',
		description:
			'Metadata for a required status checks rule evaluation result.',
		properties: {
			checks: {
				type: 'array',
				description: 'The status checks associated with the rule evaluation.',
				items: {
					type: 'object',
					properties: {
						id: {
							type: 'integer',
							description: 'The unique identifier of the status check.',
						},
						context: {
							type: 'string',
							description: 'The context name of the status check.',
						},
						state: {
							type: 'string',
							description: 'The state of the status check.',
						},
						type: {
							type: 'string',
							description: 'The type of the status check.',
						},
						app: {
							type: 'object',
							nullable: true,
							description: 'The GitHub App associated with the status check.',
							properties: {
								id: {
									type: 'integer',
									description: 'The unique identifier of the GitHub App.',
								},
								slug: {
									type: 'string',
									description: 'The slug of the GitHub App.',
								},
								name: {
									type: 'string',
									description: 'The name of the GitHub App.',
								},
							},
						},
					},
				},
			},
		},
	}),
	'rule-suites': () => ({
		type: 'array',
		description: 'Response',
		items: {
			type: 'object',
			properties: {
				id: {
					type: 'integer',
					description: 'The unique identifier of the rule insight.',
				},
				actor_id: {
					type: 'integer',
					description: 'The number that identifies the user.',
				},
				actor_name: {
					type: 'string',
					description: 'The handle for the GitHub user account.',
				},
				before_sha: {
					type: 'string',
					description: 'The first commit sha before the push evaluation.',
				},
				after_sha: {
					type: 'string',
					description: 'The last commit sha in the push evaluation.',
				},
				ref: {
					type: 'string',
					description: 'The ref name that the evaluation ran on.',
				},
				repository_id: {
					type: 'integer',
					description:
						'The ID of the repository associated with the rule evaluation.',
				},
				repository_name: {
					type: 'string',
					description:
						'The name of the repository without the `.git` extension.',
				},
				pushed_at: { type: 'string', format: 'date-time' },
				result: {
					type: 'string',
					description:
						'The result of the rule evaluations for rules with the `active` enforcement status.',
					enum: ['pass', 'fail', 'bypass'],
				},
				evaluation_result: {
					type: 'string',
					description:
						'The result of the rule evaluations for rules with the `active` and `evaluate` enforcement statuses, demonstrating whether rules would pass or fail if all rules in the rule suite were `active`.',
					enum: ['pass', 'fail', 'bypass'],
				},
			},
		},
	}),
	'ruleset-version': () => ({
		type: 'object',
		description: 'The historical version of a ruleset',
		required: ['version_id', 'actor', 'updated_at'],
		properties: {
			version_id: {
				type: 'integer',
				description: 'The ID of the previous version of the ruleset',
			},
			actor: {
				type: 'object',
				description: 'The actor who updated the ruleset',
				properties: { id: { type: 'integer' }, type: { type: 'string' } },
			},
			updated_at: { type: 'string', format: 'date-time' },
		},
	}),
	'ruleset-version-with-state': () => ({
		allOf: [
			{ $ref: 'ruleset-version' },
			{
				type: 'object',
				required: ['state'],
				properties: {
					state: {
						type: 'object',
						description: 'The state of the ruleset version',
					},
				},
			},
		],
	}),
	runner: () => ({
		type: 'object',
		description: 'A self hosted runner',
		required: ['id', 'name', 'os', 'status', 'busy', 'labels'],
		properties: {
			id: { type: 'integer', description: 'The ID of the runner.' },
			runner_group_id: {
				type: 'integer',
				description: 'The ID of the runner group.',
			},
			name: { type: 'string', description: 'The name of the runner.' },
			os: {
				type: 'string',
				description: 'The Operating System of the runner.',
			},
			status: { type: 'string', description: 'The status of the runner.' },
			busy: { type: 'boolean' },
			labels: { type: 'array', items: { $ref: 'runner-label' } },
			ephemeral: { type: 'boolean' },
			version: {
				type: 'string',
				nullable: true,
				description:
					'The version of the GitHub Actions Runner software. This is only set if the runner has connected to the service at least once.',
			},
		},
	}),
	'runner-application': () => ({
		type: 'object',
		description: 'Runner Application',
		required: ['os', 'architecture', 'download_url', 'filename'],
		properties: {
			os: { type: 'string' },
			architecture: { type: 'string' },
			download_url: { type: 'string' },
			filename: { type: 'string' },
			temp_download_token: {
				type: 'string',
				description:
					'A short lived bearer token used to download the runner, if needed.',
			},
			sha256_checksum: { type: 'string' },
		},
	}),
	'runner-groups-org': () => ({
		type: 'object',
		required: [
			'id',
			'name',
			'visibility',
			'default',
			'runners_url',
			'inherited',
			'allows_public_repositories',
		],
		properties: {
			id: { type: 'number' },
			name: { type: 'string' },
			visibility: { type: 'string' },
			default: { type: 'boolean' },
			selected_repositories_url: {
				type: 'string',
				description:
					'Link to the selected repositories resource for this runner group. Not present unless visibility was set to `selected`',
			},
			runners_url: { type: 'string' },
			hosted_runners_url: { type: 'string' },
			network_configuration_id: {
				type: 'string',
				description:
					'The identifier of a hosted compute network configuration.',
			},
			inherited: { type: 'boolean' },
			inherited_allows_public_repositories: { type: 'boolean' },
			allows_public_repositories: { type: 'boolean' },
			workflow_restrictions_read_only: {
				type: 'boolean',
				description:
					'If `true`, the `restricted_to_workflows` and `selected_workflows` fields cannot be modified.',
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
		},
	}),
	'runner-label': () => ({
		type: 'object',
		description: 'A label for a self hosted runner',
		required: ['name'],
		properties: {
			id: { type: 'integer', description: 'Unique identifier of the label.' },
			name: { type: 'string', description: 'Name of the label.' },
			type: {
				type: 'string',
				description:
					'The type of label. Read-only labels are applied automatically when the runner is configured.',
				enum: ['read-only', 'custom'],
			},
		},
	}),
	'search-result-text-matches': () => ({
		type: 'array',
		items: {
			type: 'object',
			properties: {
				object_url: { type: 'string' },
				object_type: { type: 'string', nullable: true },
				property: { type: 'string' },
				fragment: { type: 'string' },
				matches: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							text: { type: 'string' },
							indices: { type: 'array', items: { type: 'integer' } },
						},
					},
				},
			},
		},
	}),
	'secret-scanning-alert': () => ({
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
			resolution_comment: {
				type: 'string',
				nullable: true,
				description: 'An optional comment to resolve an alert.',
			},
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
			validity: {
				type: 'string',
				description: 'The token status as of the latest validity check.',
				enum: ['active', 'inactive', 'unknown'],
			},
			publicly_leaked: {
				type: 'boolean',
				nullable: true,
				description: 'Whether the detected secret was publicly leaked.',
			},
			multi_repo: {
				type: 'boolean',
				nullable: true,
				description:
					'Whether the detected secret was found in multiple repositories under the same organization or enterprise.',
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
	'secret-scanning-alert-assignee': () => ({
		type: 'string',
		nullable: true,
		description:
			'The username of the user to assign to the alert. Set to `null` to unassign the alert.',
	}),
	'secret-scanning-alert-metadata': () => ({
		type: 'array',
		description:
			'A list of metadata key/value pairs associated with the secret scanning alert.',
		items: {
			type: 'object',
			required: ['key', 'value'],
			properties: {
				key: { type: 'string', description: 'The metadata key.' },
				value: { type: 'string', description: 'The metadata value.' },
			},
		},
	}),
	'secret-scanning-alert-resolution': () => ({
		type: 'string',
		nullable: true,
		description:
			'**Required when the `state` is `resolved`.** The reason for resolving the alert.',
		enum: ['false_positive', 'wont_fix', 'revoked', 'used_in_tests'],
	}),
	'secret-scanning-alert-resolution-comment': () => ({
		type: 'string',
		nullable: true,
		description:
			'An optional comment when closing or reopening an alert. Cannot be updated or deleted.',
	}),
	'secret-scanning-alert-state': () => ({
		type: 'string',
		description:
			'Sets the state of the secret scanning alert. You must provide `resolution` when you set the state to `resolved`.',
		enum: ['open', 'resolved'],
	}),
	'secret-scanning-alert-with-metadata': () => ({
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
			resolution_comment: {
				type: 'string',
				nullable: true,
				description: 'An optional comment to resolve an alert.',
			},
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
			validity: {
				type: 'string',
				description: 'The token status as of the latest validity check.',
				enum: ['active', 'inactive', 'unknown'],
			},
			publicly_leaked: {
				type: 'boolean',
				nullable: true,
				description: 'Whether the detected secret was publicly leaked.',
			},
			multi_repo: {
				type: 'boolean',
				nullable: true,
				description:
					'Whether the detected secret was found in multiple repositories under the same organization or enterprise.',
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
			metadata: { $ref: 'secret-scanning-alert-metadata' },
		},
	}),
	'secret-scanning-custom-pattern': () => ({
		type: 'object',
		description: 'A custom pattern for secret scanning.',
		required: [
			'id',
			'name',
			'pattern',
			'slug',
			'state',
			'push_protection_enabled',
		],
		properties: {
			id: { type: 'integer', description: 'The ID of the custom pattern.' },
			name: { type: 'string', description: 'The name of the custom pattern.' },
			pattern: {
				type: 'string',
				description: 'The regular expression of the custom pattern.',
			},
			slug: {
				type: 'string',
				description:
					'A URL-friendly identifier for the custom pattern, derived from its name.',
			},
			state: {
				type: 'string',
				description: 'The state of the custom pattern.',
				enum: ['published', 'unpublished'],
			},
			push_protection_enabled: {
				type: 'boolean',
				description:
					'Whether push protection is enabled for this custom pattern.',
			},
			start_delimiter: {
				type: 'string',
				nullable: true,
				description: 'The start delimiter regex for the custom pattern.',
			},
			end_delimiter: {
				type: 'string',
				nullable: true,
				description: 'The end delimiter regex for the custom pattern.',
			},
			must_match: {
				type: 'array',
				nullable: true,
				description: 'List of regexes that the secret must match.',
				items: { type: 'string' },
			},
			must_not_match: {
				type: 'array',
				nullable: true,
				description: 'List of regexes that the secret must not match.',
				items: { type: 'string' },
			},
			custom_pattern_version: { $ref: 'secret-scanning-row-version' },
			created_at: {
				type: 'string',
				format: 'date-time',
				description:
					'The date and time the custom pattern was created in ISO 8601 format.',
			},
			updated_at: {
				type: 'string',
				format: 'date-time',
				description:
					'The date and time the custom pattern was last updated in ISO 8601 format.',
			},
		},
	}),
	'secret-scanning-custom-pattern-to-create': () => ({
		type: 'object',
		description: 'A custom pattern to create in a bulk operation.',
		required: ['name', 'pattern'],
		properties: {
			name: { type: 'string', description: 'The name of the custom pattern.' },
			pattern: {
				type: 'string',
				description: 'The regular expression of the custom pattern.',
			},
			start_delimiter: {
				type: 'string',
				description:
					'The start delimiter regex for the custom pattern. Defaults to `\\A|[^0-9A-Za-z]` when not specified.',
			},
			end_delimiter: {
				type: 'string',
				description:
					'The end delimiter regex for the custom pattern. Defaults to `\\z|[^0-9A-Za-z]` when not specified.',
			},
			must_match: {
				type: 'array',
				description: 'List of regexes that the secret must match.',
				items: { type: 'string' },
			},
			must_not_match: {
				type: 'array',
				description: 'List of regexes that the secret must not match.',
				items: { type: 'string' },
			},
		},
	}),
	'secret-scanning-custom-pattern-to-delete': () => ({
		type: 'object',
		description: 'A custom pattern to delete in a bulk operation.',
		required: ['pattern_id'],
		properties: {
			pattern_id: {
				type: 'integer',
				description: 'The ID of the custom pattern to delete.',
			},
			custom_pattern_version: { $ref: 'secret-scanning-row-version' },
		},
	}),
	'secret-scanning-custom-pattern-with-dry-run': () => ({
		type: 'object',
		description: 'A custom pattern for secret scanning.',
		required: [
			'id',
			'name',
			'pattern',
			'slug',
			'state',
			'push_protection_enabled',
		],
		properties: {
			id: { type: 'integer', description: 'The ID of the custom pattern.' },
			name: { type: 'string', description: 'The name of the custom pattern.' },
			pattern: {
				type: 'string',
				description: 'The regular expression of the custom pattern.',
			},
			slug: {
				type: 'string',
				description:
					'A URL-friendly identifier for the custom pattern, derived from its name.',
			},
			state: {
				type: 'string',
				description: 'The state of the custom pattern.',
				enum: ['published', 'unpublished'],
			},
			push_protection_enabled: {
				type: 'boolean',
				description:
					'Whether push protection is enabled for this custom pattern.',
			},
			start_delimiter: {
				type: 'string',
				nullable: true,
				description: 'The start delimiter regex for the custom pattern.',
			},
			end_delimiter: {
				type: 'string',
				nullable: true,
				description: 'The end delimiter regex for the custom pattern.',
			},
			must_match: {
				type: 'array',
				nullable: true,
				description: 'List of regexes that the secret must match.',
				items: { type: 'string' },
			},
			must_not_match: {
				type: 'array',
				nullable: true,
				description: 'List of regexes that the secret must not match.',
				items: { type: 'string' },
			},
			custom_pattern_version: { $ref: 'secret-scanning-row-version' },
			created_at: {
				type: 'string',
				format: 'date-time',
				description:
					'The date and time the custom pattern was created in ISO 8601 format.',
			},
			updated_at: {
				type: 'string',
				format: 'date-time',
				description:
					'The date and time the custom pattern was last updated in ISO 8601 format.',
			},
		},
	}),
	'secret-scanning-location': () => ({
		type: 'object',
		properties: {
			type: {
				type: 'string',
				description:
					'The location type. Because secrets may be found in different types of resources (ie. code, comments, issues, pull requests, discussions), this field identifies the type of resource where the secret was found.',
				enum: [
					'commit',
					'wiki_commit',
					'issue_title',
					'issue_body',
					'issue_comment',
					'discussion_title',
					'discussion_body',
					'discussion_comment',
					'pull_request_title',
					'pull_request_body',
					'pull_request_comment',
					'pull_request_review',
					'pull_request_review_comment',
					'actions_log',
				],
			},
			details: {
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
			},
		},
	}),
	'secret-scanning-location-actions-log': () => ({
		type: 'object',
		description:
			"Represents an 'actions_log' secret scanning location type. The path identifies the workflow definition, while line and column positions identify the secret in the raw job log, not in the workflow file.",
		required: ['path', 'start_line', 'end_line', 'start_column', 'end_column'],
		properties: {
			path: {
				type: 'string',
				description:
					'The workflow definition path. Dynamically generated workflows can have a synthetic path.',
			},
			start_line: {
				type: 'number',
				description:
					'Line number at which the secret starts in the raw job log.',
			},
			end_line: {
				type: 'number',
				description: 'Line number at which the secret ends in the raw job log.',
			},
			start_column: {
				type: 'number',
				description:
					'The one-based column at which the secret starts within the start line of the raw job log.',
			},
			end_column: {
				type: 'number',
				description:
					'The one-based column at which the secret ends within the end line of the raw job log.',
			},
		},
	}),
	'secret-scanning-location-commit': () => ({
		type: 'object',
		description:
			"Represents a 'commit' secret scanning location type. This location type shows that a secret was detected inside a commit to a repository.",
		required: [
			'path',
			'start_line',
			'end_line',
			'start_column',
			'end_column',
			'blob_sha',
			'blob_url',
			'commit_sha',
			'commit_url',
		],
		properties: {
			path: { type: 'string', description: 'The file path in the repository' },
			start_line: {
				type: 'number',
				description: 'Line number at which the secret starts in the file',
			},
			end_line: {
				type: 'number',
				description: 'Line number at which the secret ends in the file',
			},
			start_column: {
				type: 'number',
				description:
					'The column at which the secret starts within the start line when the file is interpreted as 8BIT ASCII',
			},
			end_column: {
				type: 'number',
				description:
					'The column at which the secret ends within the end line when the file is interpreted as 8BIT ASCII',
			},
			blob_sha: {
				type: 'string',
				description: 'Object ID of the associated blob',
			},
			blob_url: {
				type: 'string',
				description: 'The API URL to get the associated blob resource',
			},
			commit_sha: {
				type: 'string',
				description: 'Object ID of the associated commit',
			},
			commit_url: {
				type: 'string',
				description: 'The API URL to get the associated commit resource',
			},
			html_url: {
				type: 'string',
				format: 'uri',
				description: 'The GitHub URL to get the associated commit resource.',
			},
		},
	}),
	'secret-scanning-location-discussion-body': () => ({
		type: 'object',
		description:
			"Represents a 'discussion_body' secret scanning location type. This location type shows that a secret was detected in the body of a discussion.",
		required: ['discussion_body_url'],
		properties: {
			discussion_body_url: {
				type: 'string',
				format: 'uri',
				description: 'The URL to the discussion where the secret was detected.',
			},
		},
	}),
	'secret-scanning-location-discussion-comment': () => ({
		type: 'object',
		description:
			"Represents a 'discussion_comment' secret scanning location type. This location type shows that a secret was detected in a comment on a discussion.",
		required: ['discussion_comment_url'],
		properties: {
			discussion_comment_url: {
				type: 'string',
				format: 'uri',
				description:
					'The API URL to get the discussion comment where the secret was detected.',
			},
		},
	}),
	'secret-scanning-location-discussion-title': () => ({
		type: 'object',
		description:
			"Represents a 'discussion_title' secret scanning location type. This location type shows that a secret was detected in the title of a discussion.",
		required: ['discussion_title_url'],
		properties: {
			discussion_title_url: {
				type: 'string',
				format: 'uri',
				description: 'The URL to the discussion where the secret was detected.',
			},
		},
	}),
	'secret-scanning-location-issue-body': () => ({
		type: 'object',
		description:
			"Represents an 'issue_body' secret scanning location type. This location type shows that a secret was detected in the body of an issue.",
		required: ['issue_body_url'],
		properties: {
			issue_body_url: {
				type: 'string',
				format: 'uri',
				description:
					'The API URL to get the issue where the secret was detected.',
			},
			html_url: {
				type: 'string',
				format: 'uri',
				description:
					'The GitHub URL for the issue where the secret was detected.',
			},
		},
	}),
	'secret-scanning-location-issue-comment': () => ({
		type: 'object',
		description:
			"Represents an 'issue_comment' secret scanning location type. This location type shows that a secret was detected in a comment on an issue.",
		required: ['issue_comment_url'],
		properties: {
			issue_comment_url: {
				type: 'string',
				format: 'uri',
				description:
					'The API URL to get the issue comment where the secret was detected.',
			},
			html_url: {
				type: 'string',
				format: 'uri',
				description:
					'The GitHub URL for the issue comment where the secret was detected.',
			},
		},
	}),
	'secret-scanning-location-issue-title': () => ({
		type: 'object',
		description:
			"Represents an 'issue_title' secret scanning location type. This location type shows that a secret was detected in the title of an issue.",
		required: ['issue_title_url'],
		properties: {
			issue_title_url: {
				type: 'string',
				format: 'uri',
				description:
					'The API URL to get the issue where the secret was detected.',
			},
			html_url: {
				type: 'string',
				format: 'uri',
				description:
					'The GitHub URL for the issue where the secret was detected.',
			},
		},
	}),
	'secret-scanning-location-pull-request-body': () => ({
		type: 'object',
		description:
			"Represents a 'pull_request_body' secret scanning location type. This location type shows that a secret was detected in the body of a pull request.",
		required: ['pull_request_body_url'],
		properties: {
			pull_request_body_url: {
				type: 'string',
				format: 'uri',
				description:
					'The API URL to get the pull request where the secret was detected.',
			},
			html_url: {
				type: 'string',
				format: 'uri',
				description:
					'The GitHub URL for the pull request where the secret was detected.',
			},
		},
	}),
	'secret-scanning-location-pull-request-comment': () => ({
		type: 'object',
		description:
			"Represents a 'pull_request_comment' secret scanning location type. This location type shows that a secret was detected in a comment on a pull request.",
		required: ['pull_request_comment_url'],
		properties: {
			pull_request_comment_url: {
				type: 'string',
				format: 'uri',
				description:
					'The API URL to get the pull request comment where the secret was detected.',
			},
			html_url: {
				type: 'string',
				format: 'uri',
				description:
					'The GitHub URL for the pull request comment where the secret was detected.',
			},
		},
	}),
	'secret-scanning-location-pull-request-review': () => ({
		type: 'object',
		description:
			"Represents a 'pull_request_review' secret scanning location type. This location type shows that a secret was detected in a review on a pull request.",
		required: ['pull_request_review_url'],
		properties: {
			pull_request_review_url: {
				type: 'string',
				format: 'uri',
				description:
					'The API URL to get the pull request review where the secret was detected.',
			},
			html_url: {
				type: 'string',
				format: 'uri',
				description:
					'The GitHub URL for the pull request review where the secret was detected.',
			},
		},
	}),
	'secret-scanning-location-pull-request-review-comment': () => ({
		type: 'object',
		description:
			"Represents a 'pull_request_review_comment' secret scanning location type. This location type shows that a secret was detected in a review comment on a pull request.",
		required: ['pull_request_review_comment_url'],
		properties: {
			pull_request_review_comment_url: {
				type: 'string',
				format: 'uri',
				description:
					'The API URL to get the pull request review comment where the secret was detected.',
			},
			html_url: {
				type: 'string',
				format: 'uri',
				description:
					'The GitHub URL for the pull request review comment where the secret was detected.',
			},
		},
	}),
	'secret-scanning-location-pull-request-title': () => ({
		type: 'object',
		description:
			"Represents a 'pull_request_title' secret scanning location type. This location type shows that a secret was detected in the title of a pull request.",
		required: ['pull_request_title_url'],
		properties: {
			pull_request_title_url: {
				type: 'string',
				format: 'uri',
				description:
					'The API URL to get the pull request where the secret was detected.',
			},
			html_url: {
				type: 'string',
				format: 'uri',
				description:
					'The GitHub URL for the pull request where the secret was detected.',
			},
		},
	}),
	'secret-scanning-location-wiki-commit': () => ({
		type: 'object',
		description:
			"Represents a 'wiki_commit' secret scanning location type. This location type shows that a secret was detected inside a commit to a repository wiki.",
		required: [
			'path',
			'start_line',
			'end_line',
			'start_column',
			'end_column',
			'blob_sha',
			'page_url',
			'commit_sha',
			'commit_url',
		],
		properties: {
			path: { type: 'string', description: 'The file path of the wiki page' },
			start_line: {
				type: 'number',
				description: 'Line number at which the secret starts in the file',
			},
			end_line: {
				type: 'number',
				description: 'Line number at which the secret ends in the file',
			},
			start_column: {
				type: 'number',
				description:
					'The column at which the secret starts within the start line when the file is interpreted as 8-bit ASCII.',
			},
			end_column: {
				type: 'number',
				description:
					'The column at which the secret ends within the end line when the file is interpreted as 8-bit ASCII.',
			},
			blob_sha: {
				type: 'string',
				description: 'Object ID of the associated blob',
			},
			page_url: {
				type: 'string',
				description: 'The GitHub URL to get the associated wiki page',
			},
			commit_sha: {
				type: 'string',
				description: 'Object ID of the associated commit',
			},
			commit_url: {
				type: 'string',
				description: 'The GitHub URL to get the associated wiki commit',
			},
		},
	}),
	'secret-scanning-pattern-configuration': () => ({
		type: 'object',
		description:
			'A collection of secret scanning patterns and their settings related to push protection.',
		properties: {
			pattern_config_version: { $ref: 'secret-scanning-row-version' },
			provider_pattern_overrides: {
				type: 'array',
				description: 'Overrides for partner patterns.',
				items: { $ref: 'secret-scanning-pattern-override' },
			},
			custom_pattern_overrides: {
				type: 'array',
				description:
					'Overrides for custom patterns defined by the organization.',
				items: { $ref: 'secret-scanning-pattern-override' },
			},
		},
	}),
	'secret-scanning-pattern-override': () => ({
		type: 'object',
		properties: {
			token_type: { type: 'string', description: 'The ID of the pattern.' },
			custom_pattern_version: {
				type: 'string',
				nullable: true,
				description: "The version of this pattern if it's a custom pattern.",
			},
			slug: { type: 'string', description: 'The slug of the pattern.' },
			display_name: {
				type: 'string',
				description: 'The user-friendly name for the pattern.',
			},
			alert_total: {
				type: 'integer',
				description: 'The total number of alerts generated by this pattern.',
			},
			alert_total_percentage: {
				type: 'integer',
				description:
					'The percentage of all alerts that this pattern represents, rounded to the nearest integer.',
			},
			false_positives: {
				type: 'integer',
				description:
					'The number of false positive alerts generated by this pattern.',
			},
			false_positive_rate: {
				type: 'integer',
				description:
					'The percentage of alerts from this pattern that are false positives, rounded to the nearest integer.',
			},
			bypass_rate: {
				type: 'integer',
				description:
					'The percentage of blocks for this pattern that were bypassed, rounded to the nearest integer.',
			},
			default_setting: {
				type: 'string',
				description: 'The default push protection setting for this pattern.',
				enum: ['disabled', 'enabled'],
			},
			enterprise_setting: {
				type: 'string',
				nullable: true,
				description:
					'The push protection setting for this pattern set at the enterprise level. Only present for partner patterns when the organization has a parent enterprise.',
				enum: ['not-set', 'disabled', 'enabled'],
			},
			setting: {
				type: 'string',
				description:
					'The current push protection setting for this pattern. If this is `not-set`, then it inherits either the enterprise setting if it exists or the default setting.',
				enum: ['not-set', 'disabled', 'enabled'],
			},
		},
	}),
	'secret-scanning-push-protection-bypass': () => ({
		type: 'object',
		properties: {
			reason: { $ref: 'secret-scanning-push-protection-bypass-reason' },
			expire_at: {
				type: 'string',
				format: 'date-time',
				nullable: true,
				description:
					'The time that the bypass will expire in ISO 8601 format: `YYYY-MM-DDTHH:MM:SSZ`.',
			},
			token_type: {
				type: 'string',
				description: 'The token type this bypass is for.',
			},
		},
	}),
	'secret-scanning-push-protection-bypass-placeholder-id': () => ({
		type: 'string',
		description:
			'The ID of the push protection bypass placeholder. This value is returned on any push protected routes.',
	}),
	'secret-scanning-push-protection-bypass-reason': () => ({
		type: 'string',
		description: 'The reason for bypassing push protection.',
		enum: ['false_positive', 'used_in_tests', 'will_fix_later'],
	}),
	'secret-scanning-row-version': () => ({
		type: 'string',
		nullable: true,
		description:
			"The version of the entity. This is used to confirm you're updating the current version of the entity and mitigate unintentionally overriding someone else's update.",
	}),
	'secret-scanning-scan': () => ({
		type: 'object',
		description:
			'Information on a single scan performed by secret scanning on the repository',
		properties: {
			type: { type: 'string', description: 'The type of scan' },
			status: {
				type: 'string',
				description:
					'The state of the scan. Either "completed", "running", "pending", "failed", or "unknown". "failed": this scan type has hit its retry limit and has been marked permanently failed. This usually resolves on its own at the next scheduled scan attempt. If "failed" persists, contact Support. "unknown": the scan is in an unrecognized or currently unhandled state.',
			},
			completed_at: {
				type: 'string',
				format: 'date-time',
				nullable: true,
				description:
					'The time that the scan was completed. Empty if the scan is running',
			},
			started_at: {
				type: 'string',
				format: 'date-time',
				nullable: true,
				description:
					'The time that the scan was started. Empty if the scan is pending',
			},
		},
	}),
	'secret-scanning-scan-history': () => ({
		type: 'object',
		properties: {
			incremental_scans: {
				type: 'array',
				items: { $ref: 'secret-scanning-scan' },
			},
			pattern_update_scans: {
				type: 'array',
				items: { $ref: 'secret-scanning-scan' },
			},
			backfill_scans: {
				type: 'array',
				items: { $ref: 'secret-scanning-scan' },
			},
			custom_pattern_backfill_scans: {
				type: 'array',
				items: {
					allOf: [
						{ $ref: 'secret-scanning-scan' },
						{
							type: 'object',
							properties: {
								pattern_name: {
									type: 'string',
									description:
										'Name of the custom pattern for custom pattern scans',
								},
								pattern_scope: {
									type: 'string',
									description:
										'Level at which the custom pattern is defined, one of "repository", "organization", or "enterprise"',
								},
							},
						},
					],
				},
			},
			generic_secrets_backfill_scans: {
				type: 'array',
				items: { $ref: 'secret-scanning-scan' },
			},
		},
	}),
	'security-advisory-credit-types': () => ({
		type: 'string',
		description: 'The type of credit the user is receiving.',
		enum: [
			'analyst',
			'finder',
			'reporter',
			'coordinator',
			'remediation_developer',
			'remediation_reviewer',
			'remediation_verifier',
			'tool',
			'sponsor',
			'other',
		],
	}),
	'security-advisory-ecosystems': () => ({
		type: 'string',
		description: "The package's language or package management ecosystem.",
		enum: [
			'rubygems',
			'npm',
			'pip',
			'maven',
			'nuget',
			'composer',
			'go',
			'rust',
			'erlang',
			'actions',
			'pub',
			'other',
			'swift',
		],
	}),
	'security-advisory-epss': () => ({
		type: 'object',
		nullable: true,
		description:
			'The EPSS scores as calculated by the [Exploit Prediction Scoring System](https://www.first.org/epss).',
		properties: {
			percentage: { type: 'number', minimum: 0, maximum: 100 },
			percentile: { type: 'number', minimum: 0, maximum: 100 },
		},
	}),
	'security-and-analysis': () => ({
		type: 'object',
		nullable: true,
		properties: {
			advanced_security: {
				type: 'object',
				description:
					'Enable or disable GitHub Advanced Security for the repository. For standalone Code Scanning or Secret Protection products, this parameter cannot be used.',
				properties: {
					status: { type: 'string', enum: ['enabled', 'disabled'] },
				},
			},
			code_security: {
				type: 'object',
				properties: {
					status: { type: 'string', enum: ['enabled', 'disabled'] },
				},
			},
			dependabot_security_updates: {
				type: 'object',
				description:
					'Enable or disable Dependabot security updates for the repository.',
				properties: {
					status: {
						type: 'string',
						description:
							'The enablement status of Dependabot security updates for the repository.',
						enum: ['enabled', 'disabled'],
					},
				},
			},
			secret_scanning: {
				type: 'object',
				properties: {
					status: { type: 'string', enum: ['enabled', 'disabled'] },
				},
			},
			secret_scanning_push_protection: {
				type: 'object',
				properties: {
					status: { type: 'string', enum: ['enabled', 'disabled'] },
				},
			},
			secret_scanning_non_provider_patterns: {
				type: 'object',
				properties: {
					status: { type: 'string', enum: ['enabled', 'disabled'] },
				},
			},
			secret_scanning_ai_detection: {
				type: 'object',
				properties: {
					status: { type: 'string', enum: ['enabled', 'disabled'] },
				},
			},
			secret_scanning_delegated_alert_dismissal: {
				type: 'object',
				properties: {
					status: { type: 'string', enum: ['enabled', 'disabled'] },
				},
			},
			secret_scanning_delegated_bypass: {
				type: 'object',
				properties: {
					status: { type: 'string', enum: ['enabled', 'disabled'] },
				},
			},
			secret_scanning_delegated_bypass_options: {
				type: 'object',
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
		},
	}),
	'selected-actions': () => ({
		type: 'object',
		properties: {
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
	}),
	'selected-actions-url': () => ({
		type: 'string',
		description:
			'The API URL to use to get or set the actions and reusable workflows that are allowed to run, when `allowed_actions` is set to `selected`.',
	}),
	'self-hosted-runners-settings': () => ({
		type: 'object',
		required: ['enabled_repositories'],
		properties: {
			enabled_repositories: {
				type: 'string',
				description:
					'The policy that controls whether self-hosted runners can be used by repositories in the organization',
				enum: ['all', 'selected', 'none'],
			},
			selected_repositories_url: {
				type: 'string',
				description:
					'The URL to the endpoint for managing selected repositories for self-hosted runners in the organization',
			},
		},
	}),
	'sha-pinning-required': () => ({
		type: 'boolean',
		description: 'Whether actions must be pinned to a full-length commit SHA.',
	}),
	'short-blob': () => ({
		type: 'object',
		description: 'Short Blob',
		required: ['url', 'sha'],
		properties: { url: { type: 'string' }, sha: { type: 'string' } },
	}),
	'simple-commit': () => ({
		type: 'object',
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
	'simple-commit-status': () => ({
		type: 'object',
		required: [
			'description',
			'id',
			'node_id',
			'state',
			'context',
			'target_url',
			'avatar_url',
			'url',
			'created_at',
			'updated_at',
		],
		properties: {
			description: { type: 'string', nullable: true },
			id: { type: 'integer' },
			node_id: { type: 'string' },
			state: { type: 'string' },
			context: { type: 'string' },
			target_url: { type: 'string', format: 'uri', nullable: true },
			required: { type: 'boolean', nullable: true },
			avatar_url: { type: 'string', format: 'uri', nullable: true },
			url: { type: 'string', format: 'uri' },
			created_at: { type: 'string', format: 'date-time' },
			updated_at: { type: 'string', format: 'date-time' },
		},
	}),
	'simple-repository': () => ({
		type: 'object',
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
	'simple-user': () => ({
		type: 'object',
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
	'social-account': () => ({
		type: 'object',
		description: 'Social media account',
		required: ['provider', 'url'],
		properties: { provider: { type: 'string' }, url: { type: 'string' } },
	}),
	'ssh-signing-key': () => ({
		type: 'object',
		description: 'A public SSH key used to sign Git commits',
		required: ['key', 'id', 'title', 'created_at'],
		properties: {
			key: { type: 'string' },
			id: { type: 'integer' },
			title: { type: 'string' },
			created_at: { type: 'string', format: 'date-time' },
		},
	}),
	'stargazer-history': () => ({
		type: 'object',
		description: 'Stargazer History',
		required: ['days', 'total', 'week'],
		properties: {
			days: {
				type: 'array',
				description:
					'The number of stars created on each day of the week, starting on Sunday.',
				items: { type: 'integer' },
			},
			total: {
				type: 'integer',
				description: 'The number of stars created during the week.',
			},
			week: {
				type: 'integer',
				description: 'The start of the week, given as a Unix timestamp.',
			},
		},
	}),
	'starred-repository': () => ({
		type: 'object',
		description: 'Starred Repository',
		required: ['starred_at', 'repo'],
		properties: {
			starred_at: { type: 'string', format: 'date-time' },
			repo: { $ref: 'repository' },
		},
	}),
	'state-change-issue-event': () => ({
		type: 'object',
		description: 'State Change Issue Event',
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
			state_reason: { type: 'string', nullable: true },
			intent: { $ref: 'nullable-issue-event-intent' },
		},
	}),
	status: () => ({
		type: 'object',
		description: 'The status of a commit.',
		required: [
			'url',
			'avatar_url',
			'id',
			'node_id',
			'state',
			'description',
			'target_url',
			'context',
			'created_at',
			'updated_at',
			'creator',
		],
		properties: {
			url: { type: 'string' },
			avatar_url: { type: 'string', nullable: true },
			id: { type: 'integer' },
			node_id: { type: 'string' },
			state: { type: 'string' },
			description: { type: 'string', nullable: true },
			target_url: { type: 'string', nullable: true },
			context: { type: 'string' },
			created_at: { type: 'string' },
			updated_at: { type: 'string' },
			creator: { $ref: 'nullable-simple-user' },
		},
	}),
	'status-check-policy': () => ({
		type: 'object',
		description: 'Status Check Policy',
		required: ['url', 'contexts_url', 'strict', 'contexts', 'checks'],
		properties: {
			url: { type: 'string', format: 'uri' },
			strict: { type: 'boolean' },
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
			contexts_url: { type: 'string', format: 'uri' },
		},
	}),
	'sub-issue-added-issue-event': () => ({
		type: 'object',
		description: 'Sub-issue Added Issue Event',
		required: [
			'sub_issue',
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
			sub_issue: { $ref: 'nullable-issue-reference' },
		},
	}),
	'sub-issue-removed-issue-event': () => ({
		type: 'object',
		description: 'Sub-issue Removed Issue Event',
		required: [
			'sub_issue',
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
			sub_issue: { $ref: 'nullable-issue-reference' },
		},
	}),
	'sub-issues-summary': () => ({
		type: 'object',
		required: ['total', 'completed', 'percent_completed'],
		properties: {
			total: { type: 'integer' },
			completed: { type: 'integer' },
			percent_completed: { type: 'integer' },
		},
	}),
	tag: () => ({
		type: 'object',
		description: 'Tag',
		required: ['name', 'node_id', 'commit', 'zipball_url', 'tarball_url'],
		properties: {
			name: { type: 'string' },
			commit: {
				type: 'object',
				required: ['sha', 'url'],
				properties: {
					sha: { type: 'string' },
					url: { type: 'string', format: 'uri' },
				},
			},
			zipball_url: { type: 'string', format: 'uri' },
			tarball_url: { type: 'string', format: 'uri' },
			node_id: { type: 'string' },
		},
	}),
	team: () => ({
		type: 'object',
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
			'parent',
			'type',
		],
		properties: {
			id: { type: 'integer' },
			node_id: { type: 'string' },
			name: { type: 'string' },
			slug: { type: 'string' },
			description: { type: 'string', nullable: true },
			privacy: { type: 'string' },
			notification_setting: { type: 'string' },
			permission: { type: 'string' },
			permissions: {
				type: 'object',
				required: ['pull', 'triage', 'push', 'maintain', 'admin'],
				properties: {
					pull: { type: 'boolean' },
					triage: { type: 'boolean' },
					push: { type: 'boolean' },
					maintain: { type: 'boolean' },
					admin: { type: 'boolean' },
				},
			},
			url: { type: 'string', format: 'uri' },
			html_url: { type: 'string', format: 'uri' },
			members_url: { type: 'string' },
			repositories_url: { type: 'string', format: 'uri' },
			type: {
				type: 'string',
				description: 'The ownership type of the team',
				enum: ['enterprise', 'organization'],
			},
			access_source: {
				type: 'string',
				description:
					"How the team's access to the repository was granted. This property is only present when the team is returned in a repository context, such as `GET /repos/{owner}/{repo}/teams`.",
				enum: ['direct', 'organization', 'enterprise'],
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
			parent: { $ref: 'nullable-team-simple' },
		},
	}),
	'team-full': () => ({
		type: 'object',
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
			'created_at',
			'updated_at',
			'members_count',
			'repos_count',
			'organization',
		],
		properties: {
			id: { type: 'integer', description: 'Unique identifier of the team' },
			node_id: { type: 'string' },
			url: { type: 'string', format: 'uri', description: 'URL for the team' },
			html_url: { type: 'string', format: 'uri' },
			name: { type: 'string', description: 'Name of the team' },
			slug: { type: 'string' },
			description: { type: 'string', nullable: true },
			privacy: {
				type: 'string',
				description: 'The level of privacy this team should have',
				enum: ['closed', 'secret'],
			},
			notification_setting: {
				type: 'string',
				description: 'The notification setting the team has set',
				enum: ['notifications_enabled', 'notifications_disabled'],
			},
			permission: {
				type: 'string',
				description: 'Permission that the team will have for its repositories',
			},
			members_url: { type: 'string' },
			repositories_url: { type: 'string', format: 'uri' },
			parent: { $ref: 'nullable-team-simple' },
			members_count: { type: 'integer' },
			repos_count: { type: 'integer' },
			created_at: { type: 'string', format: 'date-time' },
			updated_at: { type: 'string', format: 'date-time' },
			organization: { $ref: 'team-organization' },
			ldap_dn: { $ref: 'ldap-dn' },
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
	'team-member': () => ({
		type: 'object',
		description:
			'A user that is a member of a team, including their role on the team and whether the membership is inherited from a child team.',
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
			role: {
				type: 'string',
				description:
					"The member's role on the team. Only present on the `List team members` endpoint, and only when the feature is enabled for the organization.",
				enum: ['member', 'maintainer'],
			},
			inherited: {
				type: 'boolean',
				description:
					'Whether the user is a member of the team only through a child team. `true` means the membership is inherited from a child team; `false` means the user is a direct (immediate) member of the team. Only present on the `List team members` endpoint, and only when the feature is enabled for the organization.',
			},
		},
	}),
	'team-membership': () => ({
		type: 'object',
		description: 'Team Membership',
		required: ['role', 'state', 'url'],
		properties: {
			url: { type: 'string', format: 'uri' },
			role: {
				type: 'string',
				description: 'The role of the user in the team.',
				enum: ['member', 'maintainer'],
			},
			state: {
				type: 'string',
				description: "The state of the user's membership in the team.",
				enum: ['active', 'pending'],
			},
		},
	}),
};
