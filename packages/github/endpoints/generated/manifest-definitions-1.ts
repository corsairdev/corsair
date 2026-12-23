// Generated from github/rest-api-description@cc4c0f2eadf3 (2022-11-28). Run the GitHub generator to update.
// Entries are OpenApiSchema values; manifest.ts reads them.
export const definitionData1: Record<string, () => unknown> = {
	commit: () => ({
		type: 'object',
		description: 'Commit',
		required: [
			'url',
			'sha',
			'node_id',
			'html_url',
			'comments_url',
			'commit',
			'author',
			'committer',
			'parents',
		],
		properties: {
			url: { type: 'string', format: 'uri' },
			sha: { type: 'string' },
			node_id: { type: 'string' },
			html_url: { type: 'string', format: 'uri' },
			comments_url: { type: 'string', format: 'uri' },
			commit: {
				type: 'object',
				required: [
					'author',
					'committer',
					'comment_count',
					'message',
					'tree',
					'url',
				],
				properties: {
					url: { type: 'string', format: 'uri' },
					author: { $ref: 'nullable-git-user' },
					committer: { $ref: 'nullable-git-user' },
					message: { type: 'string' },
					comment_count: { type: 'integer' },
					tree: {
						type: 'object',
						required: ['sha', 'url'],
						properties: {
							sha: { type: 'string' },
							url: { type: 'string', format: 'uri' },
						},
					},
					verification: { $ref: 'verification' },
				},
			},
			author: {
				nullable: true,
				oneOf: [{ $ref: 'simple-user' }, { $ref: 'empty-object' }],
			},
			committer: {
				nullable: true,
				oneOf: [{ $ref: 'simple-user' }, { $ref: 'empty-object' }],
			},
			parents: {
				type: 'array',
				items: {
					type: 'object',
					required: ['sha', 'url'],
					properties: {
						sha: { type: 'string' },
						url: { type: 'string', format: 'uri' },
						html_url: { type: 'string', format: 'uri' },
					},
				},
			},
			stats: {
				type: 'object',
				properties: {
					additions: { type: 'integer' },
					deletions: { type: 'integer' },
					total: { type: 'integer' },
				},
			},
			files: { type: 'array', items: { $ref: 'diff-entry' } },
		},
	}),
	'commit-activity': () => ({
		type: 'object',
		description: 'Commit Activity',
		required: ['days', 'total', 'week'],
		properties: {
			days: { type: 'array', items: { type: 'integer' } },
			total: { type: 'integer' },
			week: { type: 'integer' },
		},
	}),
	'commit-comment': () => ({
		type: 'object',
		description: 'Commit Comment',
		required: [
			'url',
			'html_url',
			'id',
			'node_id',
			'user',
			'position',
			'line',
			'path',
			'commit_id',
			'body',
			'author_association',
			'created_at',
			'updated_at',
		],
		properties: {
			html_url: { type: 'string', format: 'uri' },
			url: { type: 'string', format: 'uri' },
			id: { type: 'integer' },
			node_id: { type: 'string' },
			body: { type: 'string' },
			path: { type: 'string', nullable: true },
			position: { type: 'integer', nullable: true },
			line: { type: 'integer', nullable: true },
			commit_id: { type: 'string' },
			user: { $ref: 'nullable-simple-user' },
			created_at: { type: 'string', format: 'date-time' },
			updated_at: { type: 'string', format: 'date-time' },
			author_association: { $ref: 'author-association' },
			reactions: { $ref: 'reaction-rollup' },
		},
	}),
	'commit-comparison': () => ({
		type: 'object',
		description: 'Commit Comparison',
		required: [
			'url',
			'html_url',
			'permalink_url',
			'diff_url',
			'patch_url',
			'base_commit',
			'merge_base_commit',
			'status',
			'ahead_by',
			'behind_by',
			'total_commits',
			'commits',
		],
		properties: {
			url: { type: 'string', format: 'uri' },
			html_url: { type: 'string', format: 'uri' },
			permalink_url: { type: 'string', format: 'uri' },
			diff_url: { type: 'string', format: 'uri' },
			patch_url: { type: 'string', format: 'uri' },
			base_commit: { $ref: 'commit' },
			merge_base_commit: { $ref: 'commit' },
			status: {
				type: 'string',
				enum: ['diverged', 'ahead', 'behind', 'identical'],
			},
			ahead_by: { type: 'integer' },
			behind_by: { type: 'integer' },
			total_commits: { type: 'integer' },
			commits: { type: 'array', items: { $ref: 'commit' } },
			files: { type: 'array', items: { $ref: 'diff-entry' } },
		},
	}),
	'commit-search-result-item': () => ({
		type: 'object',
		description: 'Commit Search Result Item',
		required: [
			'sha',
			'node_id',
			'url',
			'html_url',
			'author',
			'committer',
			'parents',
			'comments_url',
			'commit',
			'repository',
			'score',
		],
		properties: {
			url: { type: 'string', format: 'uri' },
			sha: { type: 'string' },
			html_url: { type: 'string', format: 'uri' },
			comments_url: { type: 'string', format: 'uri' },
			commit: {
				type: 'object',
				required: [
					'author',
					'committer',
					'comment_count',
					'message',
					'tree',
					'url',
				],
				properties: {
					author: {
						type: 'object',
						required: ['name', 'email', 'date'],
						properties: {
							name: { type: 'string' },
							email: { type: 'string' },
							date: { type: 'string', format: 'date-time' },
						},
					},
					committer: { $ref: 'nullable-git-user' },
					comment_count: { type: 'integer' },
					message: { type: 'string' },
					tree: {
						type: 'object',
						required: ['sha', 'url'],
						properties: {
							sha: { type: 'string' },
							url: { type: 'string', format: 'uri' },
						},
					},
					url: { type: 'string', format: 'uri' },
					verification: { $ref: 'verification' },
				},
			},
			author: { $ref: 'nullable-simple-user' },
			committer: { $ref: 'nullable-git-user' },
			parents: {
				type: 'array',
				items: {
					type: 'object',
					properties: {
						url: { type: 'string' },
						html_url: { type: 'string' },
						sha: { type: 'string' },
					},
				},
			},
			repository: { $ref: 'minimal-repository' },
			score: { type: 'number' },
			node_id: { type: 'string' },
			text_matches: { $ref: 'search-result-text-matches' },
		},
	}),
	'community-profile': () => ({
		type: 'object',
		description: 'Community Profile',
		required: [
			'health_percentage',
			'description',
			'documentation',
			'files',
			'updated_at',
		],
		properties: {
			health_percentage: { type: 'integer' },
			description: { type: 'string', nullable: true },
			documentation: { type: 'string', nullable: true },
			files: {
				type: 'object',
				required: [
					'code_of_conduct',
					'code_of_conduct_file',
					'license',
					'contributing',
					'readme',
					'issue_template',
					'pull_request_template',
				],
				properties: {
					code_of_conduct: { $ref: 'nullable-code-of-conduct-simple' },
					code_of_conduct_file: { $ref: 'nullable-community-health-file' },
					license: { $ref: 'nullable-license-simple' },
					contributing: { $ref: 'nullable-community-health-file' },
					readme: { $ref: 'nullable-community-health-file' },
					issue_template: { $ref: 'nullable-community-health-file' },
					pull_request_template: { $ref: 'nullable-community-health-file' },
				},
			},
			updated_at: { type: 'string', format: 'date-time', nullable: true },
			content_reports_enabled: { type: 'boolean' },
		},
	}),
	'concurrency-group': () => ({
		type: 'object',
		description:
			'A concurrency group with the workflow runs and jobs that are either currently holding or waiting for the concurrency group lease.',
		required: ['group_name', 'group_url', 'total_count', 'group_members'],
		properties: {
			group_name: {
				type: 'string',
				description: 'The name of the concurrency group.',
			},
			group_url: {
				type: 'string',
				format: 'uri',
				description: 'API URL for this concurrency group.',
			},
			total_count: { type: 'integer' },
			group_members: {
				type: 'array',
				items: {
					type: 'object',
					required: ['run_id', 'run_name', 'run_url', 'run_html_url', 'status'],
					properties: {
						run_id: {
							type: 'integer',
							description: 'The ID of the workflow run.',
						},
						run_name: {
							type: 'string',
							description: 'The name of the workflow run.',
						},
						run_url: {
							type: 'string',
							format: 'uri',
							nullable: true,
							description: 'API URL for the workflow run.',
						},
						run_html_url: {
							type: 'string',
							format: 'uri',
							nullable: true,
							description: 'Web URL for the workflow run.',
						},
						job_id: {
							type: 'integer',
							description:
								'The ID of the job, when the item represents a job-level or reusable-workflow-level lease.',
						},
						job_name: {
							type: 'string',
							description:
								'The display name of the job, when the item represents a job-level or reusable-workflow-level lease.',
						},
						job_url: {
							type: 'string',
							format: 'uri',
							nullable: true,
							description: 'API URL for the job.',
						},
						job_html_url: {
							type: 'string',
							format: 'uri',
							nullable: true,
							description: 'Web URL for the job.',
						},
						status: { type: 'string', enum: ['in_progress', 'pending'] },
					},
				},
			},
		},
	}),
	'concurrency-group-list': () => ({
		type: 'object',
		description: 'A list of active concurrency groups for a repository.',
		required: ['total_count', 'concurrency_groups'],
		properties: {
			total_count: { type: 'integer' },
			concurrency_groups: {
				type: 'array',
				items: {
					type: 'object',
					required: ['group_name', 'group_url', 'last_acquired_at'],
					properties: {
						group_name: {
							type: 'string',
							description: 'The name of the concurrency group.',
						},
						group_url: {
							type: 'string',
							format: 'uri',
							description: 'API URL for this concurrency group.',
						},
						last_acquired_at: {
							type: 'string',
							format: 'date-time',
							nullable: true,
						},
					},
				},
			},
		},
	}),
	'concurrency-group-run-list': () => ({
		type: 'object',
		description: 'A list of concurrency groups associated with a workflow run.',
		required: ['total_count', 'concurrency_groups'],
		properties: {
			total_count: {
				type: 'integer',
				description:
					"The total number of concurrency groups this workflow run participates in, derived from the run's configuration. This count is not filtered by whether the run currently holds or is waiting in each group, so it can include groups whose `group_members` array is empty (for example, when the run has already released its lease in that group).",
			},
			concurrency_groups: {
				type: 'array',
				items: {
					type: 'object',
					required: ['group_name', 'group_url', 'group_members'],
					properties: {
						group_name: {
							type: 'string',
							description: 'The name of the concurrency group.',
						},
						group_url: {
							type: 'string',
							format: 'uri',
							description:
								'API URL for this concurrency group. May return 404 if the group has no active items at the time it is requested, since the get-by-name endpoint reports the live repo-wide state of a group while this endpoint lists groups associated with a run by configuration.',
						},
						group_members: {
							type: 'array',
							description:
								'Items belonging to this workflow run that are either currently holding or waiting for the concurrency group lease. May be empty if the run no longer has any active or queued items in this group.',
							items: {
								type: 'object',
								required: [
									'run_id',
									'run_name',
									'run_url',
									'run_html_url',
									'status',
									'position',
									'position_url',
								],
								properties: {
									run_id: {
										type: 'integer',
										description: 'The ID of the workflow run.',
									},
									run_name: {
										type: 'string',
										description: 'The name of the workflow run.',
									},
									run_url: {
										type: 'string',
										format: 'uri',
										nullable: true,
										description: 'API URL for the workflow run.',
									},
									run_html_url: {
										type: 'string',
										format: 'uri',
										nullable: true,
										description: 'Web URL for the workflow run.',
									},
									position: {
										type: 'integer',
										description:
											'Queue position. 0 means the item holds the concurrency lease (in_progress), 1 or higher means queued (pending).',
									},
									position_url: {
										type: 'string',
										format: 'uri',
										description:
											'API URL to get items ahead of this item in the concurrency group.',
									},
									job_id: {
										type: 'integer',
										nullable: true,
										description:
											'The ID of the job, when the item represents a job-level or reusable-workflow-level lease.',
									},
									job_name: {
										type: 'string',
										nullable: true,
										description:
											'The display name of the job, when the item represents a job-level or reusable-workflow-level lease.',
									},
									job_url: {
										type: 'string',
										format: 'uri',
										nullable: true,
										description: 'API URL for the job.',
									},
									job_html_url: {
										type: 'string',
										format: 'uri',
										nullable: true,
										description: 'Web URL for the job.',
									},
									status: { type: 'string', enum: ['in_progress', 'pending'] },
								},
							},
						},
					},
				},
			},
		},
	}),
	'content-file': () => ({
		type: 'object',
		description: 'Content File',
		required: [
			'_links',
			'git_url',
			'html_url',
			'download_url',
			'name',
			'path',
			'sha',
			'size',
			'type',
			'url',
			'content',
			'encoding',
		],
		properties: {
			type: { type: 'string', enum: ['file'] },
			encoding: { type: 'string' },
			size: { type: 'integer' },
			name: { type: 'string' },
			path: { type: 'string' },
			content: { type: 'string' },
			sha: { type: 'string' },
			url: { type: 'string', format: 'uri' },
			git_url: { type: 'string', format: 'uri', nullable: true },
			html_url: { type: 'string', format: 'uri', nullable: true },
			download_url: { type: 'string', format: 'uri', nullable: true },
			_links: {
				type: 'object',
				required: ['git', 'html', 'self'],
				properties: {
					git: { type: 'string', format: 'uri', nullable: true },
					html: { type: 'string', format: 'uri', nullable: true },
					self: { type: 'string', format: 'uri' },
				},
			},
			target: { type: 'string' },
			submodule_git_url: { type: 'string' },
		},
	}),
	'content-traffic': () => ({
		type: 'object',
		description: 'Content Traffic',
		required: ['path', 'title', 'uniques', 'count'],
		properties: {
			path: { type: 'string' },
			title: { type: 'string' },
			count: { type: 'integer' },
			uniques: { type: 'integer' },
		},
	}),
	contributor: () => ({
		type: 'object',
		description: 'Contributor',
		required: ['contributions', 'type'],
		properties: {
			login: { type: 'string' },
			id: { type: 'integer' },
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
			contributions: { type: 'integer' },
			email: { type: 'string' },
			name: { type: 'string' },
			user_view_type: { type: 'string' },
		},
	}),
	'contributor-activity': () => ({
		type: 'object',
		description: 'Contributor Activity',
		required: ['author', 'total', 'weeks'],
		properties: {
			author: { $ref: 'nullable-simple-user' },
			total: { type: 'integer' },
			weeks: {
				type: 'array',
				items: {
					type: 'object',
					properties: {
						w: { type: 'integer' },
						a: { type: 'integer' },
						d: { type: 'integer' },
						c: { type: 'integer' },
					},
				},
			},
		},
	}),
	'converted-note-to-issue-issue-event': () => ({
		type: 'object',
		description: 'Converted Note to Issue Issue Event',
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
			performed_via_github_app: { $ref: 'integration' },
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
	'copilot-code-review-request': () => ({
		type: 'object',
		description: 'A request for Copilot to review a pull request.',
		required: ['node_id', 'state'],
		properties: {
			node_id: {
				type: 'string',
				description: 'The global node ID of the review request.',
			},
			state: {
				type: 'string',
				description: 'The current state of the review request.',
				enum: ['PENDING'],
			},
		},
	}),
	'copilot-organization-content-exclusion-details': () => ({
		type: 'object',
		description:
			'List all Copilot Content Exclusion rules for an organization.',
		additionalProperties: {
			type: 'array',
			items: {
				type: 'string',
				description: 'The path to the file that will be excluded.',
			},
		},
	}),
	'copilot-organization-details': () => ({
		type: 'object',
		description:
			'Information about the seat breakdown and policies set for an organization with a Copilot Business or Copilot Enterprise subscription.',
		required: [
			'seat_breakdown',
			'public_code_suggestions',
			'seat_management_setting',
		],
		additionalProperties: true,
		properties: {
			seat_breakdown: { $ref: 'copilot-organization-seat-breakdown' },
			public_code_suggestions: {
				type: 'string',
				description:
					'The organization policy for allowing or blocking suggestions matching public code (duplication detection filter).',
				enum: ['allow', 'block', 'unconfigured'],
			},
			ide_chat: {
				type: 'string',
				description:
					'The organization policy for allowing or disallowing Copilot Chat in the IDE.',
				enum: ['enabled', 'disabled', 'unconfigured'],
			},
			platform_chat: {
				type: 'string',
				description:
					'The organization policy for allowing or disallowing Copilot features on GitHub.com.',
				enum: ['enabled', 'disabled', 'unconfigured'],
			},
			cli: {
				type: 'string',
				description:
					'The organization policy for allowing or disallowing Copilot CLI.',
				enum: ['enabled', 'disabled', 'unconfigured'],
			},
			seat_management_setting: {
				type: 'string',
				description: 'The mode of assigning new seats.',
				enum: ['assign_all', 'assign_selected', 'disabled', 'unconfigured'],
			},
			plan_type: {
				type: 'string',
				description:
					'The Copilot plan of the organization, or the parent enterprise, when applicable.',
				enum: ['business', 'enterprise', 'access'],
			},
		},
	}),
	'copilot-organization-seat-breakdown': () => ({
		type: 'object',
		description:
			'The breakdown of Copilot Business seats for the organization.',
		properties: {
			total: {
				type: 'integer',
				description:
					'The total number of seats being billed for the organization as of the current billing cycle.',
			},
			added_this_cycle: {
				type: 'integer',
				description: 'Seats added during the current billing cycle.',
			},
			pending_cancellation: {
				type: 'integer',
				description:
					'The number of seats that are pending cancellation at the end of the current billing cycle.',
			},
			pending_invitation: {
				type: 'integer',
				description:
					'The number of users who have been invited to receive a Copilot seat through this organization.',
			},
			active_this_cycle: {
				type: 'integer',
				description:
					'The number of seats that have used Copilot during the current billing cycle.',
			},
			inactive_this_cycle: {
				type: 'integer',
				description:
					'The number of seats that have not used Copilot during the current billing cycle.',
			},
		},
	}),
	'copilot-seat-details': () => ({
		type: 'object',
		description:
			'Information about a Copilot Business seat assignment for a user, team, or organization.',
		required: ['created_at'],
		additionalProperties: false,
		properties: {
			assignee: { $ref: 'nullable-simple-user' },
			organization: { $ref: 'nullable-organization-simple' },
			assigning_team: {
				nullable: true,
				description:
					'The team through which the assignee is granted access to GitHub Copilot, if applicable.',
				oneOf: [{ $ref: 'team' }, { $ref: 'enterprise-team' }],
			},
			pending_cancellation_date: {
				type: 'string',
				format: 'date',
				nullable: true,
				description:
					"The pending cancellation date for the seat, in `YYYY-MM-DD` format. This will be null unless the assignee's Copilot access has been canceled during the current billing cycle. If the seat has been cancelled, this corresponds to the start of the organization's next billing cycle.",
			},
			last_activity_at: {
				type: 'string',
				format: 'date-time',
				nullable: true,
				description:
					"Timestamp of user's last GitHub Copilot activity, in ISO 8601 format.",
			},
			last_activity_editor: {
				type: 'string',
				nullable: true,
				description:
					'Last editor that was used by the user for a GitHub Copilot completion.',
			},
			last_authenticated_at: {
				type: 'string',
				format: 'date-time',
				nullable: true,
				description:
					'Timestamp of the last time the user authenticated with GitHub Copilot, in ISO 8601 format.',
			},
			created_at: {
				type: 'string',
				format: 'date-time',
				description:
					'Timestamp of when the assignee was last granted access to GitHub Copilot, in ISO 8601 format.',
			},
			updated_at: {
				type: 'string',
				format: 'date-time',
				description:
					"**Closing down notice:** This field is no longer relevant and is closing down. Use the `created_at` field to determine when the assignee was last granted access to GitHub Copilot. Timestamp of when the assignee's GitHub Copilot access was last updated, in ISO 8601 format.",
			},
			plan_type: {
				type: 'string',
				description:
					'The Copilot plan of the organization, or the parent enterprise, when applicable.',
				enum: ['business', 'enterprise', 'unknown', 'access'],
			},
		},
	}),
	'copilot-space': () => ({
		type: 'object',
		description:
			'A GitHub Copilot Space represents an interactive AI workspace where users can ask questions and get assistance.',
		required: [
			'id',
			'number',
			'name',
			'base_role',
			'owner',
			'creator',
			'created_at',
			'updated_at',
			'html_url',
			'api_url',
		],
		additionalProperties: false,
		properties: {
			id: {
				type: 'integer',
				format: 'int64',
				description: 'The unique identifier of the space.',
			},
			number: {
				type: 'integer',
				description: 'The number that identifies the space within its owner.',
			},
			name: { type: 'string', description: 'The display name of the space.' },
			description: {
				type: 'string',
				nullable: true,
				description: 'A description of the space.',
			},
			general_instructions: {
				type: 'string',
				nullable: true,
				description: 'General instructions for the Copilot Space.',
				maxLength: 4000,
			},
			base_role: {
				type: 'string',
				description:
					'The base role that determines default permissions. - `no_access`: No default access - `reader`: Default read permissions - `writer`: Default write permissions (organization spaces only) - `admin`: Default admin permissions (organization spaces only)',
				enum: ['reader', 'writer', 'admin', 'no_access'],
			},
			owner: {
				description: 'The user or organization that owns this space.',
				anyOf: [{ $ref: 'simple-user' }, { $ref: 'organization-simple' }],
			},
			creator: { $ref: 'simple-user' },
			created_at: {
				type: 'string',
				format: 'date-time',
				description: 'The date and time the space was created.',
			},
			updated_at: {
				type: 'string',
				format: 'date-time',
				description: 'The date and time the space was last updated.',
			},
			html_url: {
				type: 'string',
				format: 'uri',
				description: 'The HTML URL of the space.',
			},
			api_url: {
				type: 'string',
				format: 'uri',
				description: 'The API URL of the space.',
			},
			resources_attributes: {
				type: 'array',
				description: 'Resources attached to the space.',
				items: {
					type: 'object',
					properties: {
						id: {
							type: 'integer',
							format: 'int64',
							description: 'The unique identifier of the resource.',
						},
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
						copilot_chat_attachment_id: {
							type: 'integer',
							format: 'int64',
							nullable: true,
							description:
								'The unique identifier of the chat attachment for uploaded files or media content.',
						},
						created_at: {
							type: 'string',
							format: 'date-time',
							description: 'The date and time the resource was created.',
						},
						updated_at: {
							type: 'string',
							format: 'date-time',
							description: 'The date and time the resource was last updated.',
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
								name: { type: 'string', description: 'Name for the resource.' },
								number: { type: 'integer', description: 'Issue or PR number.' },
								copilot_chat_attachment_id: {
									type: 'integer',
									description:
										'Chat attachment ID for uploaded files or media.',
								},
								media_type: {
									type: 'string',
									description: 'Media type for media content resources.',
								},
								url: {
									type: 'string',
									description: 'URL for media content resources.',
								},
								height: {
									type: 'integer',
									description: 'Height for media content resources.',
								},
								width: {
									type: 'integer',
									description: 'Width for media content resources.',
								},
							},
						},
					},
				},
			},
		},
	}),
	'copilot-space-collaborator': () => ({
		type: 'object',
		description: 'A collaborator (user or team) of a Copilot Space',
		anyOf: [
			{
				allOf: [
					{ $ref: 'simple-user' },
					{
						type: 'object',
						required: ['actor_type', 'role'],
						properties: {
							actor_type: {
								type: 'string',
								description: 'The collaborator actor type.',
								enum: ['User'],
							},
							role: {
								type: 'string',
								description: 'The role granted to the collaborator',
								enum: ['reader', 'writer', 'admin'],
							},
						},
					},
				],
			},
			{
				type: 'object',
				required: [
					'actor_type',
					'role',
					'id',
					'node_id',
					'name',
					'slug',
					'type',
				],
				properties: {
					actor_type: {
						type: 'string',
						description: 'The collaborator actor type.',
						enum: ['Team'],
					},
					role: {
						type: 'string',
						description: 'The role granted to the collaborator',
						enum: ['reader', 'writer', 'admin'],
					},
					id: { type: 'integer' },
					node_id: { type: 'string' },
					name: { type: 'string' },
					slug: { type: 'string' },
					type: { type: 'string', enum: ['Team'] },
					description: { type: 'string', nullable: true },
					privacy: { type: 'string' },
					notification_setting: { type: 'string' },
					url: { type: 'string', format: 'uri' },
					html_url: { type: 'string', format: 'uri' },
					members_url: { type: 'string' },
					repositories_url: { type: 'string', format: 'uri' },
					organization_id: { type: 'integer' },
					parent: { nullable: true },
				},
			},
		],
	}),
	'copilot-space-resource': () => ({
		type: 'object',
		description: 'A resource attached to a Copilot Space.',
		required: ['id', 'resource_type', 'metadata', 'created_at', 'updated_at'],
		properties: {
			id: {
				type: 'integer',
				description: 'The unique identifier of the resource.',
			},
			resource_type: {
				type: 'string',
				description: 'The type of the resource.',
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
			copilot_chat_attachment_id: {
				type: 'integer',
				nullable: true,
				description: 'The ID of the associated chat attachment, if any.',
			},
			metadata: {
				type: 'object',
				description:
					'Resource-specific metadata. The keys and values depend on the resource type.',
				additionalProperties: true,
			},
			created_at: {
				type: 'string',
				format: 'date-time',
				description: 'The date and time the resource was created.',
			},
			updated_at: {
				type: 'string',
				format: 'date-time',
				description: 'The date and time the resource was last updated.',
			},
		},
	}),
	'copilot-usage-metrics-1-day-report': () => ({
		type: 'object',
		description:
			'Links to download the Copilot usage metrics report for an enterprise/organization for a specific day.',
		required: ['download_links', 'report_day'],
		properties: {
			download_links: {
				type: 'array',
				description:
					'The URLs to download the Copilot usage metrics report for the enterprise/organization for the specified day.',
				items: { type: 'string', format: 'uri' },
			},
			report_day: {
				type: 'string',
				format: 'date',
				description: 'The day of the report in `YYYY-MM-DD` format.',
			},
		},
	}),
	'copilot-usage-metrics-28-day-report': () => ({
		type: 'object',
		description:
			'Links to download the latest Copilot usage metrics report for an enterprise/organization.',
		required: ['download_links', 'report_start_day', 'report_end_day'],
		properties: {
			download_links: {
				type: 'array',
				description:
					'The URLs to download the latest Copilot usage metrics report for the enterprise/organization.',
				items: { type: 'string', format: 'uri' },
			},
			report_start_day: {
				type: 'string',
				format: 'date',
				description:
					'The start date of the report period in `YYYY-MM-DD` format.',
			},
			report_end_day: {
				type: 'string',
				format: 'date',
				description:
					'The end date of the report period in `YYYY-MM-DD` format.',
			},
		},
	}),
	'create-budget': () => ({
		type: 'object',
		required: ['message', 'budget'],
		properties: {
			message: {
				type: 'string',
				description: 'A message indicating the result of the create operation',
			},
			budget: {
				type: 'object',
				properties: {
					id: { type: 'string', description: 'ID of the budget.' },
					budget_scope: {
						type: 'string',
						description: 'The type of scope for the budget',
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
						description: 'The name of the entity to apply the budget to',
					},
					user: {
						type: 'string',
						description:
							'The user login when the budget is scoped to a single user (`user` scope).',
					},
					consumed_amount: {
						type: 'number',
						description:
							'The consumed amount for the specified user within the budget. Only included for `user`-scoped budgets.',
					},
					budget_amount: {
						type: 'integer',
						description:
							'The budget amount in whole dollars. For license-based products, this represents the number of licenses.',
						minimum: 0,
					},
					prevent_further_usage: {
						type: 'boolean',
						description:
							'Whether to prevent additional spending once the budget is exceeded',
					},
					budget_product_sku: {
						type: 'string',
						description: 'A single product or sku to apply the budget to.',
					},
					budget_type: {
						description: 'The type of pricing for the budget',
						oneOf: [
							{ type: 'string', enum: ['ProductPricing'] },
							{ type: 'string', enum: ['SkuPricing'] },
						],
					},
					budget_alerting: {
						type: 'object',
						properties: {
							will_alert: {
								type: 'boolean',
								description:
									'Whether alerts are enabled for this budget. Rejected for user-scope as alerting is always disabled for them.',
							},
							alert_recipients: {
								type: 'array',
								description:
									'Array of user login names who will receive alerts. Rejected for user-scope as alerting is always disabled for them.',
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
			},
		},
	}),
	'custom-deployment-rule-app': () => ({
		type: 'object',
		description:
			'A GitHub App that is providing a custom deployment protection rule.',
		required: ['id', 'slug', 'integration_url', 'node_id'],
		properties: {
			id: {
				type: 'integer',
				description:
					'The unique identifier of the deployment protection rule integration.',
			},
			slug: {
				type: 'string',
				description:
					'The slugified name of the deployment protection rule integration.',
			},
			integration_url: {
				type: 'string',
				description: 'The URL for the endpoint to get details about the app.',
			},
			node_id: {
				type: 'string',
				description:
					'The node ID for the deployment protection rule integration.',
			},
		},
	}),
	'custom-property': () => ({
		type: 'object',
		description: 'Custom property defined on an organization',
		required: ['property_name', 'value_type'],
		properties: {
			property_name: {
				type: 'string',
				description: 'The name of the property',
			},
			url: {
				type: 'string',
				format: 'uri',
				description:
					'The URL that can be used to fetch, update, or delete info about this property via the API.',
			},
			source_type: {
				type: 'string',
				description: 'The source type of the property',
				enum: ['organization', 'enterprise'],
			},
			value_type: {
				type: 'string',
				description: 'The type of the value for the property',
				enum: ['string', 'single_select', 'multi_select', 'true_false', 'url'],
			},
			required: {
				type: 'boolean',
				description: 'Whether the property is required.',
			},
			default_value: {
				nullable: true,
				description: 'Default value of the property',
				oneOf: [
					{ type: 'string' },
					{ type: 'array', items: { type: 'string' } },
				],
			},
			description: {
				type: 'string',
				nullable: true,
				description: 'Short description of the property',
			},
			allowed_values: {
				type: 'array',
				nullable: true,
				description:
					'An ordered list of the allowed values of the property. The property can have up to 200 allowed values.',
				items: { type: 'string' },
			},
			values_editable_by: {
				type: 'string',
				nullable: true,
				description: 'Who can edit the values of the property',
				enum: ['org_actors', 'org_and_repo_actors'],
			},
			regex: {
				type: 'string',
				nullable: true,
				description:
					'A regular expression (RE2 syntax) that values of the property must match. Only present for properties with a `value_type` of `string` that define a regular expression.',
			},
			require_explicit_values: {
				type: 'boolean',
				description: 'Whether setting properties values is mandatory',
			},
		},
	}),
	'custom-property-batch-item-payload': () => ({
		type: 'object',
		description:
			'Payload for a single custom property definition when creating or updating custom properties in a batch',
		required: ['property_name', 'value_type'],
		additionalProperties: false,
		properties: {
			property_name: {
				type: 'string',
				description: 'The name of the property',
			},
			value_type: {
				type: 'string',
				description: 'The type of the value for the property',
				enum: ['string', 'single_select', 'multi_select', 'true_false', 'url'],
			},
			required: {
				type: 'boolean',
				description: 'Whether the property is required.',
			},
			default_value: {
				nullable: true,
				description: 'Default value of the property',
				oneOf: [
					{ type: 'string', nullable: true },
					{ type: 'array', items: { type: 'string' } },
				],
			},
			description: {
				type: 'string',
				nullable: true,
				description: 'Short description of the property',
			},
			allowed_values: {
				type: 'array',
				nullable: true,
				description:
					'An ordered list of the allowed values of the property. The property can have up to 200 allowed values.',
				items: { type: 'string' },
			},
			values_editable_by: {
				type: 'string',
				nullable: true,
				description: 'Who can edit the values of the property',
				enum: ['org_actors', 'org_and_repo_actors'],
			},
			regex: {
				type: 'string',
				nullable: true,
				description:
					'A regular expression (RE2 syntax) that values of the property must match. Only supported for properties with a `value_type` of `string`.',
			},
			require_explicit_values: {
				type: 'boolean',
				description: 'Whether setting properties values is mandatory',
			},
		},
	}),
	'custom-property-value': () => ({
		type: 'object',
		description: 'Custom property name and associated value',
		required: ['property_name', 'value'],
		properties: {
			property_name: {
				type: 'string',
				description: 'The name of the property',
			},
			value: {
				nullable: true,
				description: 'The value assigned to the property',
				oneOf: [
					{ type: 'string', nullable: true },
					{ type: 'array', items: { type: 'string' } },
				],
			},
		},
	}),
	'cvss-severities': () => ({
		type: 'object',
		nullable: true,
		properties: {
			cvss_v3: {
				type: 'object',
				nullable: true,
				required: ['vector_string', 'score'],
				properties: {
					vector_string: {
						type: 'string',
						nullable: true,
						description: 'The CVSS 3 vector string.',
					},
					score: {
						type: 'number',
						nullable: true,
						description: 'The CVSS 3 score.',
						minimum: 0,
						maximum: 10,
					},
				},
			},
			cvss_v4: {
				type: 'object',
				nullable: true,
				required: ['vector_string', 'score'],
				properties: {
					vector_string: {
						type: 'string',
						nullable: true,
						description: 'The CVSS 4 vector string.',
					},
					score: {
						type: 'number',
						nullable: true,
						description: 'The CVSS 4 score.',
						minimum: 0,
						maximum: 10,
					},
				},
			},
		},
	}),
	'delete-budget': () => ({
		type: 'object',
		required: ['message', 'id'],
		properties: {
			message: {
				type: 'string',
				description:
					'A message indicating the result of the deletion operation',
			},
			id: { type: 'string', description: 'The ID of the deleted budget' },
		},
	}),
	'demilestoned-issue-event': () => ({
		type: 'object',
		description: 'Demilestoned Issue Event',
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
	'dependabot-alert': () => ({
		type: 'object',
		description: 'A Dependabot alert.',
		required: [
			'number',
			'state',
			'dependency',
			'security_advisory',
			'security_vulnerability',
			'url',
			'html_url',
			'created_at',
			'updated_at',
			'dismissed_at',
			'dismissed_by',
			'dismissed_reason',
			'dismissed_comment',
			'fixed_at',
		],
		additionalProperties: false,
		properties: {
			number: { $ref: 'alert-number' },
			state: {
				type: 'string',
				description: 'The state of the Dependabot alert.',
				enum: ['auto_dismissed', 'dismissed', 'fixed', 'open'],
			},
			dependency: {
				type: 'object',
				description: 'Details for the vulnerable dependency.',
				properties: {
					package: { $ref: 'dependabot-alert-package' },
					manifest_path: {
						type: 'string',
						description:
							'The full path to the dependency manifest file, relative to the root of the repository.',
					},
					version_requirement: {
						type: 'string',
						nullable: true,
						description:
							'The dependency version or version constraint last recorded for the dependency associated with this alert. For dependencies detected from a lockfile, this can be the resolved version. For manifest-only dependencies, it can be the declared version constraint. Returns `null` when unavailable. An empty string can indicate an unconstrained dependency. The stored value is limited to 64 bytes; longer requirements may have been truncated and may no longer form a complete, valid version constraint. When multiple vulnerable versions of a dependency correspond to the same alert, this field contains...',
					},
					scope: {
						type: 'string',
						nullable: true,
						description: 'The execution scope of the vulnerable dependency.',
						enum: ['development', 'runtime'],
					},
					relationship: {
						type: 'string',
						nullable: true,
						description:
							'The vulnerable dependency\'s relationship to your project. > [!NOTE] > We are rolling out support for dependency relationship across ecosystems. This value will be "unknown" for all dependencies in unsupported ecosystems.',
						enum: ['unknown', 'direct', 'transitive', 'inconclusive'],
					},
				},
			},
			security_advisory: { $ref: 'dependabot-alert-security-advisory' },
			security_vulnerability: {
				$ref: 'dependabot-alert-security-vulnerability',
			},
			url: { $ref: 'alert-url' },
			html_url: { $ref: 'alert-html-url' },
			created_at: { $ref: 'alert-created-at' },
			updated_at: { $ref: 'alert-updated-at' },
			dismissed_at: { $ref: 'alert-dismissed-at' },
			dismissed_by: { $ref: 'nullable-simple-user' },
			dismissed_reason: {
				type: 'string',
				nullable: true,
				description: 'The reason that the alert was dismissed.',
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
				nullable: true,
				description:
					"An optional comment associated with the alert's dismissal.",
				maxLength: 280,
			},
			fixed_at: { $ref: 'alert-fixed-at' },
			auto_dismissed_at: { $ref: 'alert-auto-dismissed-at' },
			dismissal_request: { $ref: 'dependabot-alert-dismissal-request-simple' },
			assignees: {
				type: 'array',
				description: 'The users assigned to this alert.',
				items: { $ref: 'simple-user' },
			},
			reachability: {
				type: 'object',
				description:
					"The reachability result for the vulnerability that triggered the alert, indicating whether a vulnerable function is reachable from the repository's own code.",
				required: ['verdict'],
				additionalProperties: false,
				properties: {
					verdict: {
						type: 'string',
						description:
							"The reachability verdict for the alert. - `reachable`: a path from the repository's code reaches a vulnerable function. - `unreachable`: no path from the repository's code reaches a vulnerable function. - `potentially_reachable`: reachability could not be determined with confidence; review manually. - `unavailable`: no verdict has been computed for the alert yet. - `disabled`: reachability analysis is not enabled for the repository.",
						enum: [
							'reachable',
							'unreachable',
							'potentially_reachable',
							'unavailable',
							'disabled',
						],
					},
					reason: {
						type: 'string',
						nullable: false,
						description:
							'The reason for the reachability verdict. This field is omitted when reachability analysis is disabled or no result has been computed.',
						enum: [
							'unknown',
							'unavailable_unsupported_ecosystem',
							'unavailable_analysis_timed_out',
							'potentially_reachable_invalid_manifest_path',
							'potentially_reachable_missing_vulnerable_function_annotation',
							'potentially_reachable_dependency_not_found',
							'potentially_reachable_dependency_analysis_incomplete',
							'potentially_reachable_repository_analysis_incomplete',
							'potentially_reachable_call_found_outside_manifest_scope',
							'potentially_reachable_unclassified_analysis_state',
							'reachable_vulnerable_function_called',
							'unreachable_vulnerable_function_not_called',
							'potentially_reachable_unresolved_dynamic_call',
						],
					},
				},
			},
		},
	}),
	'dependabot-alert-dismissal-request-simple': () => ({
		type: 'object',
		nullable: true,
		description:
			'Information about an active dismissal request for this Dependabot alert.',
		properties: {
			id: {
				type: 'integer',
				description: 'The unique identifier of the dismissal request.',
			},
			status: {
				type: 'string',
				description: 'The current status of the dismissal request.',
				enum: ['pending', 'approved', 'rejected', 'cancelled'],
			},
			requester: {
				type: 'object',
				description: 'The user who requested the dismissal.',
				properties: {
					id: {
						type: 'integer',
						description: 'The unique identifier of the user.',
					},
					login: { type: 'string', description: 'The login name of the user.' },
				},
			},
			created_at: {
				type: 'string',
				format: 'date-time',
				description:
					'The date and time when the dismissal request was created.',
			},
			url: {
				type: 'string',
				format: 'uri',
				description:
					'The API URL to get more information about this dismissal request.',
			},
		},
	}),
	'dependabot-alert-package': () => ({
		type: 'object',
		description: 'Details for the vulnerable package.',
		required: ['ecosystem', 'name'],
		additionalProperties: false,
		properties: {
			ecosystem: {
				type: 'string',
				description: "The package's language or package management ecosystem.",
			},
			name: {
				type: 'string',
				description: 'The unique package name within its ecosystem.',
			},
		},
	}),
	'dependabot-alert-security-advisory': () => ({
		type: 'object',
		description: 'Details for the GitHub Security Advisory.',
		required: [
			'ghsa_id',
			'cve_id',
			'summary',
			'description',
			'vulnerabilities',
			'severity',
			'cvss',
			'cwes',
			'identifiers',
			'references',
			'published_at',
			'updated_at',
			'withdrawn_at',
		],
		additionalProperties: false,
		properties: {
			ghsa_id: {
				type: 'string',
				description:
					'The unique GitHub Security Advisory ID assigned to the advisory.',
			},
			cve_id: {
				type: 'string',
				nullable: true,
				description: 'The unique CVE ID assigned to the advisory.',
			},
			summary: {
				type: 'string',
				description: 'A short, plain text summary of the advisory.',
				maxLength: 1024,
			},
			description: {
				type: 'string',
				description:
					'A long-form Markdown-supported description of the advisory.',
			},
			vulnerabilities: {
				type: 'array',
				description: 'Vulnerable version range information for the advisory.',
				items: { $ref: 'dependabot-alert-security-vulnerability' },
			},
			severity: {
				type: 'string',
				description: 'The severity of the advisory.',
				enum: ['low', 'medium', 'high', 'critical'],
			},
			classification: {
				type: 'string',
				description: 'The classification of the advisory.',
				enum: ['general', 'malware'],
			},
			cvss: {
				type: 'object',
				description:
					'Details for the advisory pertaining to the Common Vulnerability Scoring System.',
				required: ['score', 'vector_string'],
				additionalProperties: false,
				properties: {
					score: {
						type: 'number',
						description: 'The overall CVSS score of the advisory.',
						minimum: 0,
						maximum: 10,
					},
					vector_string: {
						type: 'string',
						nullable: true,
						description: 'The full CVSS vector string for the advisory.',
					},
				},
			},
			cvss_severities: { $ref: 'cvss-severities' },
			epss: { $ref: 'security-advisory-epss' },
			cwes: {
				type: 'array',
				description:
					'Details for the advisory pertaining to Common Weakness Enumeration.',
				items: {
					type: 'object',
					description: 'A CWE weakness assigned to the advisory.',
					required: ['cwe_id', 'name'],
					additionalProperties: false,
					properties: {
						cwe_id: { type: 'string', description: 'The unique CWE ID.' },
						name: {
							type: 'string',
							description: 'The short, plain text name of the CWE.',
						},
					},
				},
			},
			identifiers: {
				type: 'array',
				description:
					'Values that identify this advisory among security information sources.',
				items: {
					type: 'object',
					description: 'An advisory identifier.',
					required: ['value', 'type'],
					additionalProperties: false,
					properties: {
						type: {
							type: 'string',
							description: 'The type of advisory identifier.',
							enum: ['CVE', 'GHSA'],
						},
						value: {
							type: 'string',
							description: 'The value of the advisory identifer.',
						},
					},
				},
			},
			references: {
				type: 'array',
				description: 'Links to additional advisory information.',
				items: {
					type: 'object',
					description: 'A link to additional advisory information.',
					required: ['url'],
					additionalProperties: false,
					properties: {
						url: {
							type: 'string',
							format: 'uri',
							description: 'The URL of the reference.',
						},
					},
				},
			},
			published_at: {
				type: 'string',
				format: 'date-time',
				description:
					'The time that the advisory was published in ISO 8601 format: `YYYY-MM-DDTHH:MM:SSZ`.',
			},
			updated_at: {
				type: 'string',
				format: 'date-time',
				description:
					'The time that the advisory was last modified in ISO 8601 format: `YYYY-MM-DDTHH:MM:SSZ`.',
			},
			withdrawn_at: {
				type: 'string',
				format: 'date-time',
				nullable: true,
				description:
					'The time that the advisory was withdrawn in ISO 8601 format: `YYYY-MM-DDTHH:MM:SSZ`.',
			},
		},
	}),
	'dependabot-alert-security-vulnerability': () => ({
		type: 'object',
		description:
			'Details pertaining to one vulnerable version range for the advisory.',
		required: [
			'package',
			'severity',
			'vulnerable_version_range',
			'first_patched_version',
		],
		additionalProperties: false,
		properties: {
			package: { $ref: 'dependabot-alert-package' },
			severity: {
				type: 'string',
				description: 'The severity of the vulnerability.',
				enum: ['low', 'medium', 'high', 'critical'],
			},
			vulnerable_version_range: {
				type: 'string',
				description:
					"Conditions that identify vulnerable versions of this vulnerability's package.",
			},
			first_patched_version: {
				type: 'object',
				nullable: true,
				description:
					'Details pertaining to the package version that patches this vulnerability.',
				required: ['identifier'],
				additionalProperties: false,
				properties: {
					identifier: {
						type: 'string',
						description: 'The package version that patches this vulnerability.',
					},
				},
			},
		},
	}),
	'dependabot-alert-with-repository': () => ({
		type: 'object',
		description: 'A Dependabot alert.',
		required: [
			'number',
			'state',
			'dependency',
			'security_advisory',
			'security_vulnerability',
			'url',
			'html_url',
			'created_at',
			'updated_at',
			'dismissed_at',
			'dismissed_by',
			'dismissed_reason',
			'dismissed_comment',
			'fixed_at',
			'repository',
		],
		additionalProperties: false,
		properties: {
			number: { $ref: 'alert-number' },
			state: {
				type: 'string',
				description: 'The state of the Dependabot alert.',
				enum: ['auto_dismissed', 'dismissed', 'fixed', 'open'],
			},
			dependency: {
				type: 'object',
				description: 'Details for the vulnerable dependency.',
				properties: {
					package: { $ref: 'dependabot-alert-package' },
					manifest_path: {
						type: 'string',
						description:
							'The full path to the dependency manifest file, relative to the root of the repository.',
					},
					version_requirement: {
						type: 'string',
						nullable: true,
						description:
							'The dependency version or version constraint last recorded for the dependency associated with this alert. For dependencies detected from a lockfile, this can be the resolved version. For manifest-only dependencies, it can be the declared version constraint. Returns `null` when unavailable. An empty string can indicate an unconstrained dependency. The stored value is limited to 64 bytes; longer requirements may have been truncated and may no longer form a complete, valid version constraint. When multiple vulnerable versions of a dependency correspond to the same alert, this field contains...',
					},
					scope: {
						type: 'string',
						nullable: true,
						description: 'The execution scope of the vulnerable dependency.',
						enum: ['development', 'runtime'],
					},
					relationship: {
						type: 'string',
						nullable: true,
						description:
							'The vulnerable dependency\'s relationship to your project. > [!NOTE] > We are rolling out support for dependency relationship across ecosystems. This value will be "unknown" for all dependencies in unsupported ecosystems.',
						enum: ['unknown', 'direct', 'transitive', 'inconclusive'],
					},
				},
			},
			security_advisory: { $ref: 'dependabot-alert-security-advisory' },
			security_vulnerability: {
				$ref: 'dependabot-alert-security-vulnerability',
			},
			url: { $ref: 'alert-url' },
			html_url: { $ref: 'alert-html-url' },
			created_at: { $ref: 'alert-created-at' },
			updated_at: { $ref: 'alert-updated-at' },
			dismissed_at: { $ref: 'alert-dismissed-at' },
			dismissed_by: { $ref: 'nullable-simple-user' },
			dismissed_reason: {
				type: 'string',
				nullable: true,
				description: 'The reason that the alert was dismissed.',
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
				nullable: true,
				description:
					"An optional comment associated with the alert's dismissal.",
				maxLength: 280,
			},
			fixed_at: { $ref: 'alert-fixed-at' },
			auto_dismissed_at: { $ref: 'alert-auto-dismissed-at' },
			dismissal_request: { $ref: 'dependabot-alert-dismissal-request-simple' },
			assignees: {
				type: 'array',
				description: 'The users assigned to this alert.',
				items: { $ref: 'simple-user' },
			},
			reachability: {
				type: 'object',
				description:
					"The reachability result for the vulnerability that triggered the alert, indicating whether a vulnerable function is reachable from the repository's own code.",
				required: ['verdict'],
				additionalProperties: false,
				properties: {
					verdict: {
						type: 'string',
						description:
							"The reachability verdict for the alert. - `reachable`: a path from the repository's code reaches a vulnerable function. - `unreachable`: no path from the repository's code reaches a vulnerable function. - `potentially_reachable`: reachability could not be determined with confidence; review manually. - `unavailable`: no verdict has been computed for the alert yet. - `disabled`: reachability analysis is not enabled for the repository.",
						enum: [
							'reachable',
							'unreachable',
							'potentially_reachable',
							'unavailable',
							'disabled',
						],
					},
					reason: {
						type: 'string',
						nullable: false,
						description:
							'The reason for the reachability verdict. This field is omitted when reachability analysis is disabled or no result has been computed.',
						enum: [
							'unknown',
							'unavailable_unsupported_ecosystem',
							'unavailable_analysis_timed_out',
							'potentially_reachable_invalid_manifest_path',
							'potentially_reachable_missing_vulnerable_function_annotation',
							'potentially_reachable_dependency_not_found',
							'potentially_reachable_dependency_analysis_incomplete',
							'potentially_reachable_repository_analysis_incomplete',
							'potentially_reachable_call_found_outside_manifest_scope',
							'potentially_reachable_unclassified_analysis_state',
							'reachable_vulnerable_function_called',
							'unreachable_vulnerable_function_not_called',
							'potentially_reachable_unresolved_dynamic_call',
						],
					},
				},
			},
			repository: { $ref: 'simple-repository' },
		},
	}),
	'dependabot-public-key': () => ({
		type: 'object',
		description: 'The public key used for setting Dependabot Secrets.',
		required: ['key_id', 'key'],
		properties: {
			key_id: { type: 'string', description: 'The identifier for the key.' },
			key: { type: 'string', description: 'The Base64 encoded public key.' },
		},
	}),
	'dependabot-repository-access-details': () => ({
		type: 'object',
		description:
			'Information about repositories that Dependabot is able to access in an organization',
		additionalProperties: false,
		properties: {
			default_level: {
				type: 'string',
				nullable: true,
				description:
					'The default repository access level for Dependabot updates.',
				enum: ['public', 'internal'],
			},
			accessible_repositories: {
				type: 'array',
				items: { $ref: 'nullable-simple-repository' },
			},
		},
	}),
	'dependabot-runner-settings': () => ({
		type: 'object',
		description:
			'The runner Dependabot uses for this repository, as shown in the repository settings.',
		required: ['runner_type', 'runner_labels', 'runner_group'],
		properties: {
			runner_type: {
				type: 'string',
				description:
					'`labeled` when Dependabot runs on labeled runners. Otherwise `standard`.',
				enum: ['standard', 'labeled'],
			},
			runner_labels: {
				type: 'array',
				description: 'Runner labels Dependabot uses. Empty for `standard`.',
				items: { type: 'string' },
			},
			runner_group: {
				type: 'string',
				nullable: true,
				description: 'Runner group Dependabot uses, or `null` for no group.',
			},
		},
	}),
	'dependabot-secret': () => ({
		type: 'object',
		description: 'Set secrets for Dependabot.',
		required: ['name', 'created_at', 'updated_at'],
		properties: {
			name: { type: 'string', description: 'The name of the secret.' },
			created_at: { type: 'string', format: 'date-time' },
			updated_at: { type: 'string', format: 'date-time' },
		},
	}),
	dependency: () => ({
		type: 'object',
		additionalProperties: false,
		properties: {
			package_url: {
				type: 'string',
				description:
					'Package-url (PURL) of dependency. See https://github.com/package-url/purl-spec for more details.',
				pattern: '^pkg',
			},
			metadata: { $ref: 'metadata' },
			relationship: {
				type: 'string',
				description:
					'A notation of whether a dependency is requested directly by this manifest or is a dependency of another dependency.',
				enum: ['direct', 'indirect'],
			},
			scope: {
				type: 'string',
				description:
					'A notation of whether the dependency is required for the primary build artifact (runtime) or is only used for development. Future versions of this specification may allow for more granular scopes.',
				enum: ['runtime', 'development'],
			},
			dependencies: {
				type: 'array',
				description:
					'Array of package-url (PURLs) of direct child dependencies.',
				items: { type: 'string' },
			},
		},
	}),
	'dependency-graph-diff': () => ({
		type: 'array',
		description: 'A diff of the dependencies between two commits.',
		items: {
			type: 'object',
			required: [
				'change_type',
				'manifest',
				'ecosystem',
				'name',
				'version',
				'package_url',
				'license',
				'source_repository_url',
				'vulnerabilities',
				'scope',
			],
			properties: {
				change_type: { type: 'string', enum: ['added', 'removed'] },
				manifest: { type: 'string' },
				ecosystem: { type: 'string' },
				name: { type: 'string' },
				version: { type: 'string' },
				package_url: { type: 'string', nullable: true },
				license: { type: 'string', nullable: true },
				source_repository_url: { type: 'string', nullable: true },
				vulnerabilities: {
					type: 'array',
					items: {
						type: 'object',
						required: [
							'severity',
							'advisory_ghsa_id',
							'advisory_summary',
							'advisory_url',
						],
						properties: {
							severity: { type: 'string' },
							advisory_ghsa_id: { type: 'string' },
							advisory_summary: { type: 'string' },
							advisory_url: { type: 'string' },
						},
					},
				},
				scope: {
					type: 'string',
					description:
						'Where the dependency is utilized. `development` means that the dependency is only utilized in the development environment. `runtime` means that the dependency is utilized at runtime and in the development environment.',
					enum: ['unknown', 'runtime', 'development'],
				},
			},
		},
	}),
	'deploy-key': () => ({
		type: 'object',
		description: 'An SSH key granting access to a single repository.',
		required: [
			'id',
			'key',
			'url',
			'title',
			'verified',
			'created_at',
			'read_only',
		],
		properties: {
			id: { type: 'integer' },
			key: { type: 'string' },
			url: { type: 'string' },
			title: { type: 'string' },
			verified: { type: 'boolean' },
			created_at: { type: 'string' },
			read_only: { type: 'boolean' },
			added_by: { type: 'string', nullable: true },
			last_used: { type: 'string', format: 'date-time', nullable: true },
			enabled: { type: 'boolean' },
		},
	}),
	deployment: () => ({
		type: 'object',
		description: 'A request for a specific ref(branch,sha,tag) to be deployed',
		required: [
			'id',
			'node_id',
			'sha',
			'ref',
			'task',
			'environment',
			'creator',
			'payload',
			'description',
			'statuses_url',
			'repository_url',
			'url',
			'created_at',
			'updated_at',
		],
		properties: {
			url: { type: 'string', format: 'uri' },
			id: {
				type: 'integer',
				format: 'int64',
				description: 'Unique identifier of the deployment',
			},
			node_id: { type: 'string' },
			sha: { type: 'string' },
			ref: {
				type: 'string',
				description: 'The ref to deploy. This can be a branch, tag, or sha.',
			},
			task: {
				type: 'string',
				description: 'Parameter to specify a task to execute',
			},
			payload: {
				oneOf: [
					{ type: 'object', additionalProperties: true },
					{ type: 'string' },
				],
			},
			original_environment: { type: 'string' },
			environment: {
				type: 'string',
				description: 'Name for the target deployment environment.',
			},
			description: { type: 'string', nullable: true },
			creator: { $ref: 'nullable-simple-user' },
			created_at: { type: 'string', format: 'date-time' },
			updated_at: { type: 'string', format: 'date-time' },
			statuses_url: { type: 'string', format: 'uri' },
			repository_url: { type: 'string', format: 'uri' },
			transient_environment: {
				type: 'boolean',
				description:
					'Specifies if the given environment is will no longer exist at some point in the future. Default: false.',
			},
			production_environment: {
				type: 'boolean',
				description:
					'Specifies if the given environment is one that end-users directly interact with. Default: false.',
			},
			performed_via_github_app: { $ref: 'nullable-integration' },
		},
	}),
	'deployment-branch-policy': () => ({
		type: 'object',
		description: 'Details of a deployment branch or tag policy.',
		properties: {
			id: {
				type: 'integer',
				description: 'The unique identifier of the branch or tag policy.',
			},
			node_id: { type: 'string' },
			name: {
				type: 'string',
				description:
					'The name pattern that branches or tags must match in order to deploy to the environment.',
			},
			type: {
				type: 'string',
				description: 'Whether this rule targets a branch or tag.',
				enum: ['branch', 'tag'],
			},
		},
	}),
	'deployment-branch-policy-settings': () => ({
		type: 'object',
		nullable: true,
		description:
			'The type of deployment branch policy for this environment. To allow all branches to deploy, set to `null`.',
		required: ['protected_branches', 'custom_branch_policies'],
		properties: {
			protected_branches: {
				type: 'boolean',
				description:
					'Whether only branches with branch protection rules can deploy to this environment. If `protected_branches` is `true`, `custom_branch_policies` must be `false`; if `protected_branches` is `false`, `custom_branch_policies` must be `true`.',
			},
			custom_branch_policies: {
				type: 'boolean',
				description:
					'Whether only branches that match the specified name patterns can deploy to this environment. If `custom_branch_policies` is `true`, `protected_branches` must be `false`; if `custom_branch_policies` is `false`, `protected_branches` must be `true`.',
			},
		},
	}),
	'deployment-protection-rule': () => ({
		type: 'object',
		description: 'Deployment protection rule',
		required: ['id', 'node_id', 'enabled', 'app'],
		properties: {
			id: {
				type: 'integer',
				description:
					'The unique identifier for the deployment protection rule.',
			},
			node_id: {
				type: 'string',
				description: 'The node ID for the deployment protection rule.',
			},
			enabled: {
				type: 'boolean',
				description:
					'Whether the deployment protection rule is enabled for the environment.',
			},
			app: { $ref: 'custom-deployment-rule-app' },
		},
	}),
	'deployment-reviewer-type': () => ({
		type: 'string',
		description: 'The type of reviewer.',
		enum: ['User', 'Team'],
	}),
	'deployment-simple': () => ({
		type: 'object',
		description:
			'A deployment created as the result of an Actions check run from a workflow that references an environment',
		required: [
			'id',
			'node_id',
			'task',
			'environment',
			'description',
			'statuses_url',
			'repository_url',
			'url',
			'created_at',
			'updated_at',
		],
		properties: {
			url: { type: 'string', format: 'uri' },
			id: {
				type: 'integer',
				description: 'Unique identifier of the deployment',
			},
			node_id: { type: 'string' },
			task: {
				type: 'string',
				description: 'Parameter to specify a task to execute',
			},
			original_environment: { type: 'string' },
			environment: {
				type: 'string',
				description: 'Name for the target deployment environment.',
			},
			description: { type: 'string', nullable: true },
			created_at: { type: 'string', format: 'date-time' },
			updated_at: { type: 'string', format: 'date-time' },
			statuses_url: { type: 'string', format: 'uri' },
			repository_url: { type: 'string', format: 'uri' },
			transient_environment: {
				type: 'boolean',
				description:
					'Specifies if the given environment is will no longer exist at some point in the future. Default: false.',
			},
			production_environment: {
				type: 'boolean',
				description:
					'Specifies if the given environment is one that end-users directly interact with. Default: false.',
			},
			performed_via_github_app: { $ref: 'nullable-integration' },
		},
	}),
	'deployment-status': () => ({
		type: 'object',
		description: 'The status of a deployment.',
		required: [
			'id',
			'node_id',
			'state',
			'creator',
			'description',
			'deployment_url',
			'target_url',
			'repository_url',
			'url',
			'created_at',
			'updated_at',
		],
		properties: {
			url: { type: 'string', format: 'uri' },
			id: { type: 'integer', format: 'int64' },
			node_id: { type: 'string' },
			state: {
				type: 'string',
				description: 'The state of the status.',
				enum: [
					'error',
					'failure',
					'inactive',
					'pending',
					'success',
					'queued',
					'in_progress',
				],
			},
			creator: { $ref: 'nullable-simple-user' },
			description: {
				type: 'string',
				description: 'A short description of the status.',
				maxLength: 140,
			},
			environment: {
				type: 'string',
				description:
					'The environment of the deployment that the status is for.',
			},
			target_url: {
				type: 'string',
				format: 'uri',
				description:
					'Closing down notice: the URL to associate with this status.',
			},
			created_at: { type: 'string', format: 'date-time' },
			updated_at: { type: 'string', format: 'date-time' },
			deployment_url: { type: 'string', format: 'uri' },
			repository_url: { type: 'string', format: 'uri' },
			environment_url: {
				type: 'string',
				format: 'uri',
				description: 'The URL for accessing your environment.',
			},
			log_url: {
				type: 'string',
				format: 'uri',
				description: 'The URL to associate with this status.',
			},
			performed_via_github_app: { $ref: 'nullable-integration' },
		},
	}),
	'diff-entry': () => ({
		type: 'object',
		description: 'Diff Entry',
		required: [
			'additions',
			'blob_url',
			'changes',
			'contents_url',
			'deletions',
			'filename',
			'raw_url',
			'sha',
			'status',
		],
		properties: {
			sha: { type: 'string', nullable: true },
			filename: { type: 'string' },
			status: {
				type: 'string',
				enum: [
					'added',
					'removed',
					'modified',
					'renamed',
					'copied',
					'changed',
					'unchanged',
				],
			},
			additions: { type: 'integer' },
			deletions: { type: 'integer' },
			changes: { type: 'integer' },
			blob_url: { type: 'string', format: 'uri' },
			raw_url: { type: 'string', format: 'uri' },
			contents_url: { type: 'string', format: 'uri' },
			patch: { type: 'string' },
			previous_filename: { type: 'string' },
		},
	}),
	email: () => ({
		type: 'object',
		description: 'Email',
		required: ['email', 'primary', 'verified', 'visibility'],
		properties: {
			email: { type: 'string', format: 'email' },
			primary: { type: 'boolean' },
			verified: { type: 'boolean' },
			visibility: { type: 'string', nullable: true },
		},
	}),
	'empty-object': () => ({
		type: 'object',
		description: 'An object without any properties.',
		additionalProperties: false,
		properties: {},
	}),
	'enabled-repositories': () => ({
		type: 'string',
		description:
			'The policy that controls the repositories in the organization that are allowed to run GitHub Actions.',
		enum: ['all', 'none', 'selected'],
	}),
	enterprise: () => ({
		type: 'object',
		description: 'An enterprise on GitHub.',
		required: [
			'id',
			'node_id',
			'name',
			'slug',
			'html_url',
			'created_at',
			'updated_at',
			'avatar_url',
		],
		properties: {
			description: {
				type: 'string',
				nullable: true,
				description: 'A short description of the enterprise.',
			},
			html_url: { type: 'string', format: 'uri' },
			website_url: {
				type: 'string',
				format: 'uri',
				nullable: true,
				description: "The enterprise's website URL.",
			},
			id: {
				type: 'integer',
				description: 'Unique identifier of the enterprise',
			},
			node_id: { type: 'string' },
			name: { type: 'string', description: 'The name of the enterprise.' },
			slug: {
				type: 'string',
				description: 'The slug url identifier for the enterprise.',
			},
			created_at: { type: 'string', format: 'date-time', nullable: true },
			updated_at: { type: 'string', format: 'date-time', nullable: true },
			avatar_url: { type: 'string', format: 'uri' },
		},
	}),
	'enterprise-copilot-code-review-policy': () => ({
		type: 'object',
		description:
			"The configured enterprise policy, rather than a user's effective Copilot code review access.",
		required: ['policy_state'],
		properties: {
			policy_state: {
				type: 'string',
				nullable: true,
				description:
					'The configured policy. Null means the enterprise has not configured a policy.',
				enum: [
					'enabled_for_all_organizations',
					'disabled_for_all_organizations',
					'configured_by_organization_admins',
					null,
				],
			},
		},
	}),
	'enterprise-ruleset-conditions-organization-id-target': () => ({
		type: 'object',
		description: 'Parameters for an organization ID condition',
		required: ['organization_id'],
		properties: {
			organization_id: {
				type: 'object',
				properties: {
					organization_ids: {
						type: 'array',
						description:
							'The organization IDs that the ruleset applies to. One of these IDs must match for the condition to pass.',
						items: { type: 'integer' },
					},
				},
			},
		},
	}),
	'enterprise-ruleset-conditions-organization-name-target': () => ({
		type: 'object',
		description: 'Parameters for an organization name condition',
		required: ['organization_name'],
		properties: {
			organization_name: {
				type: 'object',
				properties: {
					include: {
						type: 'array',
						description:
							'Array of organization names or patterns to include. One of these patterns must match for the condition to pass. Also accepts `~ALL` to include all organizations and ~EMUS to target all enterprise managed user accounts.',
						items: { type: 'string' },
					},
					exclude: {
						type: 'array',
						description:
							'Array of organization names or patterns to exclude. The condition will not pass if any of these patterns match.',
						items: { type: 'string' },
					},
				},
			},
		},
	}),
	'enterprise-ruleset-conditions-organization-property-spec': () => ({
		type: 'object',
		description: 'Parameters for a targeting a organization property',
		required: ['name', 'property_values'],
		properties: {
			name: {
				type: 'string',
				description: 'The name of the organization property to target',
			},
			property_values: {
				type: 'array',
				description: 'The values to match for the organization property',
				items: { type: 'string' },
			},
		},
	}),
	'enterprise-ruleset-conditions-organization-property-target': () => ({
		type: 'object',
		description: 'Parameters for a organization property condition',
		required: ['organization_property'],
		properties: {
			organization_property: {
				type: 'object',
				properties: {
					include: {
						type: 'array',
						description:
							'The organization properties and values to include. All of these properties must match for the condition to pass.',
						items: {
							$ref: 'enterprise-ruleset-conditions-organization-property-spec',
						},
					},
					exclude: {
						type: 'array',
						description:
							'The organization properties and values to exclude. The condition will not pass if any of these properties match.',
						items: {
							$ref: 'enterprise-ruleset-conditions-organization-property-spec',
						},
					},
				},
			},
		},
	}),
	'enterprise-team': () => ({
		type: 'object',
		description: 'Group of enterprise owners and/or members',
		required: [
			'id',
			'url',
			'members_url',
			'name',
			'html_url',
			'slug',
			'created_at',
			'updated_at',
			'group_id',
		],
		properties: {
			id: { type: 'integer', format: 'int64' },
			name: { type: 'string' },
			description: { type: 'string' },
			slug: { type: 'string' },
			url: { type: 'string', format: 'uri' },
			sync_to_organizations: {
				type: 'string',
				description:
					'Retired: this field will not be returned with GHEC enterprise teams.',
			},
			organization_selection_type: { type: 'string' },
			group_id: { type: 'string', nullable: true },
			group_name: {
				type: 'string',
				nullable: true,
				description:
					'Retired: this field will not be returned with GHEC enterprise teams.',
			},
			html_url: { type: 'string', format: 'uri' },
			members_url: { type: 'string' },
			created_at: { type: 'string', format: 'date-time' },
			updated_at: { type: 'string', format: 'date-time' },
			notification_setting: {
				type: 'string',
				description:
					'Whether team members will receive notifications when the team is mentioned.',
				enum: ['notifications_enabled', 'notifications_disabled'],
			},
		},
	}),
	environment: () => ({
		type: 'object',
		description: 'Details of a deployment environment',
		required: [
			'id',
			'node_id',
			'name',
			'url',
			'html_url',
			'created_at',
			'updated_at',
		],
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
			created_at: {
				type: 'string',
				format: 'date-time',
				description:
					'The time that the environment was created, in ISO 8601 format.',
			},
			updated_at: {
				type: 'string',
				format: 'date-time',
				description:
					'The time that the environment was last updated, in ISO 8601 format.',
			},
			protection_rules: {
				type: 'array',
				description:
					'Built-in deployment protection rules for the environment.',
				items: {
					anyOf: [
						{
							type: 'object',
							required: ['id', 'node_id', 'type'],
							properties: {
								id: { type: 'integer' },
								node_id: { type: 'string' },
								type: { type: 'string' },
								wait_timer: { $ref: 'wait-timer' },
							},
						},
						{
							type: 'object',
							required: ['id', 'node_id', 'type'],
							properties: {
								id: { type: 'integer' },
								node_id: { type: 'string' },
								prevent_self_review: {
									type: 'boolean',
									description:
										'Whether deployments to this environment can be approved by the user who created the deployment.',
								},
								type: { type: 'string' },
								reviewers: {
									type: 'array',
									description:
										'The people or teams that may approve jobs that reference the environment. You can list up to six users or teams as reviewers. The reviewers must have at least read access to the repository. Only one of the required reviewers needs to approve the job for it to proceed.',
									items: {
										type: 'object',
										properties: {
											type: { $ref: 'deployment-reviewer-type' },
											reviewer: {
												anyOf: [{ $ref: 'simple-user' }, { $ref: 'team' }],
											},
										},
									},
								},
							},
						},
						{
							type: 'object',
							required: ['id', 'node_id', 'type'],
							properties: {
								id: { type: 'integer' },
								node_id: { type: 'string' },
								type: { type: 'string' },
							},
						},
					],
				},
			},
			deployment_branch_policy: { $ref: 'deployment-branch-policy-settings' },
		},
	}),
	'environment-approvals': () => ({
		type: 'object',
		description: 'An entry in the reviews log for environment deployments',
		required: ['environments', 'state', 'user', 'comment'],
		properties: {
			environments: {
				type: 'array',
				description: 'The list of environments that were approved or rejected',
				items: {
					type: 'object',
					properties: {
						id: { type: 'integer', description: 'The id of the environment.' },
						node_id: { type: 'string' },
						name: {
							type: 'string',
							description: 'The name of the environment.',
						},
						url: { type: 'string' },
						html_url: { type: 'string' },
						created_at: {
							type: 'string',
							format: 'date-time',
							description:
								'The time that the environment was created, in ISO 8601 format.',
						},
						updated_at: {
							type: 'string',
							format: 'date-time',
							description:
								'The time that the environment was last updated, in ISO 8601 format.',
						},
					},
				},
			},
			state: {
				type: 'string',
				description:
					'Whether deployment to the environment(s) was approved or rejected or pending (with comments)',
				enum: ['approved', 'rejected', 'pending'],
			},
			user: { $ref: 'simple-user' },
			comment: {
				type: 'string',
				description: 'The comment submitted with the deployment review',
			},
		},
	}),
	'external-property': () => ({
		type: 'object',
		description:
			'External custom property defined for a GitHub App installation',
		required: ['property_name'],
		properties: {
			property_name: {
				type: 'string',
				description: 'The name of the external property',
			},
		},
	}),
	feed: () => ({
		type: 'object',
		description: 'Feed',
		required: ['_links', 'timeline_url', 'user_url'],
		properties: {
			timeline_url: { type: 'string' },
			user_url: { type: 'string' },
			current_user_public_url: { type: 'string' },
			current_user_url: { type: 'string' },
			current_user_actor_url: { type: 'string' },
			current_user_organization_url: { type: 'string' },
			current_user_organization_urls: {
				type: 'array',
				items: { type: 'string', format: 'uri' },
			},
			security_advisories_url: { type: 'string' },
			repository_discussions_url: {
				type: 'string',
				description: 'A feed of discussions for a given repository.',
			},
			repository_discussions_category_url: {
				type: 'string',
				description:
					'A feed of discussions for a given repository and category.',
			},
			_links: {
				type: 'object',
				required: ['timeline', 'user'],
				properties: {
					timeline: { $ref: 'link-with-type' },
					user: { $ref: 'link-with-type' },
					security_advisories: { $ref: 'link-with-type' },
					current_user: { $ref: 'link-with-type' },
					current_user_public: { $ref: 'link-with-type' },
					current_user_actor: { $ref: 'link-with-type' },
					current_user_organization: { $ref: 'link-with-type' },
					current_user_organizations: {
						type: 'array',
						items: { $ref: 'link-with-type' },
					},
					repository_discussions: { $ref: 'link-with-type' },
					repository_discussions_category: { $ref: 'link-with-type' },
				},
			},
		},
	}),
	'file-commit': () => ({
		type: 'object',
		description: 'File Commit',
		required: ['content', 'commit'],
		properties: {
			content: {
				type: 'object',
				nullable: true,
				properties: {
					name: { type: 'string' },
					path: { type: 'string' },
					sha: { type: 'string' },
					size: { type: 'integer' },
					url: { type: 'string' },
					html_url: { type: 'string' },
					git_url: { type: 'string' },
					download_url: { type: 'string' },
					type: { type: 'string' },
					_links: {
						type: 'object',
						properties: {
							self: { type: 'string' },
							git: { type: 'string' },
							html: { type: 'string' },
						},
					},
				},
			},
			commit: {
				type: 'object',
				properties: {
					sha: { type: 'string' },
					node_id: { type: 'string' },
					url: { type: 'string' },
					html_url: { type: 'string' },
					author: {
						type: 'object',
						properties: {
							date: { type: 'string' },
							name: { type: 'string' },
							email: { type: 'string' },
						},
					},
					committer: {
						type: 'object',
						properties: {
							date: { type: 'string' },
							name: { type: 'string' },
							email: { type: 'string' },
						},
					},
					message: { type: 'string' },
					tree: {
						type: 'object',
						properties: { url: { type: 'string' }, sha: { type: 'string' } },
					},
					parents: {
						type: 'array',
						items: {
							type: 'object',
							properties: {
								url: { type: 'string' },
								html_url: { type: 'string' },
								sha: { type: 'string' },
							},
						},
					},
					verification: {
						type: 'object',
						properties: {
							verified: { type: 'boolean' },
							reason: { type: 'string' },
							signature: { type: 'string', nullable: true },
							payload: { type: 'string', nullable: true },
							verified_at: { type: 'string', nullable: true },
						},
					},
				},
			},
		},
	}),
	'full-repository': () => ({
		type: 'object',
		description: 'Full Repository',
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
			'has_issues',
			'has_projects',
			'has_wiki',
			'has_pages',
			'has_discussions',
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
			'network_count',
			'subscribers_count',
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
			disabled: {
				type: 'boolean',
				description: 'Returns whether or not this repository disabled.',
			},
			visibility: {
				type: 'string',
				description: 'The repository visibility: public, private, or internal.',
			},
			pushed_at: { type: 'string', format: 'date-time' },
			created_at: { type: 'string', format: 'date-time' },
			updated_at: { type: 'string', format: 'date-time' },
			permissions: {
				type: 'object',
				required: ['admin', 'pull', 'push'],
				properties: {
					admin: { type: 'boolean' },
					maintain: { type: 'boolean' },
					push: { type: 'boolean' },
					triage: { type: 'boolean' },
					pull: { type: 'boolean' },
				},
			},
			allow_rebase_merge: { type: 'boolean' },
			template_repository: { $ref: 'nullable-repository' },
			temp_clone_token: {
				type: 'string',
				nullable: true,
				description:
					'When present and non-empty, a temporary credential for read-only Git access to this repository. It expires five minutes after generation and cannot be used to push changes. Treat this value as sensitive and avoid recording it in logs.',
			},
			allow_squash_merge: { type: 'boolean' },
			allow_auto_merge: { type: 'boolean' },
			delete_branch_on_merge: { type: 'boolean' },
			allow_merge_commit: { type: 'boolean' },
			allow_update_branch: { type: 'boolean' },
			use_squash_pr_title_as_default: { type: 'boolean' },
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
			allow_forking: { type: 'boolean' },
			web_commit_signoff_required: { type: 'boolean' },
			subscribers_count: { type: 'integer' },
			network_count: { type: 'integer' },
			license: { $ref: 'nullable-license-simple' },
			organization: { $ref: 'nullable-simple-user' },
			parent: { $ref: 'repository' },
			source: { $ref: 'repository' },
			forks: { type: 'integer' },
			master_branch: { type: 'string' },
			open_issues: { type: 'integer' },
			watchers: { type: 'integer' },
			anonymous_access_enabled: {
				type: 'boolean',
				description: 'Whether anonymous git access is allowed.',
			},
			code_of_conduct: { $ref: 'code-of-conduct-simple' },
			security_and_analysis: { $ref: 'security-and-analysis' },
			custom_properties: {
				type: 'object',
				description:
					'The custom properties that were defined for the repository. The keys are the custom property names, and the values are the corresponding custom property values.',
				additionalProperties: true,
			},
		},
	}),
	'get-budget': () => ({
		type: 'object',
		required: [
			'id',
			'budget_amount',
			'prevent_further_usage',
			'budget_product_sku',
			'budget_type',
			'budget_alerting',
			'budget_scope',
			'budget_entity_name',
		],
		properties: {
			id: { type: 'string', description: 'ID of the budget.' },
			budget_scope: {
				type: 'string',
				description: 'The type of scope for the budget',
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
				description: 'The name of the entity to apply the budget to',
			},
			user: {
				type: 'string',
				description:
					'The user login when the budget is scoped to a single user (`user` scope).',
			},
			budget_amount: {
				type: 'integer',
				description:
					'The budget amount in whole dollars. For license-based products, this represents the number of licenses.',
			},
			prevent_further_usage: {
				type: 'boolean',
				description:
					'Whether to prevent additional spending once the budget is exceeded',
			},
			budget_product_sku: {
				type: 'string',
				description: 'A single product or sku to apply the budget to.',
			},
			budget_type: {
				description: 'The type of pricing for the budget',
				oneOf: [
					{ type: 'string', enum: ['ProductPricing'] },
					{ type: 'string', enum: ['SkuPricing'] },
				],
			},
			budget_alerting: {
				type: 'object',
				properties: {
					will_alert: {
						type: 'boolean',
						description:
							'Whether alerts are enabled for this budget. Present but not applicable for user-scope as alerting is always disabled for them.',
					},
					alert_recipients: {
						type: 'array',
						description:
							'Array of user login names who will receive alerts. Present but not applicable for user-scope as alerting is always disabled for them.',
						items: { type: 'string' },
					},
				},
			},
			consumed_amount: {
				type: 'number',
				description:
					'The current usage amount counted toward the budget. How usage is calculated may vary by budget type.',
			},
		},
	}),
	get_all_budgets: () => ({
		type: 'object',
		required: ['budgets'],
		properties: {
			budgets: {
				type: 'array',
				description: 'Array of budget objects for the enterprise',
				items: { $ref: 'budget' },
			},
			user: {
				type: 'string',
				description:
					'User login included when the response is scoped with the `user` query parameter.',
			},
			effective_budget: {
				type: 'object',
				description:
					'Effective user-level budget details returned when the response is scoped with the `user` query parameter.',
				required: ['id', 'budget_amount', 'consumed_amount'],
				properties: {
					id: {
						type: 'string',
						description: 'The unique identifier of the effective budget.',
					},
					budget_amount: {
						type: 'integer',
						description: 'The budget amount for the effective budget.',
					},
					consumed_amount: {
						type: 'number',
						description:
							'The consumed amount for the specified user within the effective budget.',
					},
				},
			},
			has_next_page: {
				type: 'boolean',
				description: 'Indicates if there are more pages of results available',
			},
			total_count: {
				type: 'integer',
				description: 'Total number of budgets matching the query',
			},
		},
	}),
	'gist-comment': () => ({
		type: 'object',
		description: 'A comment made to a gist.',
		required: [
			'url',
			'id',
			'node_id',
			'user',
			'body',
			'author_association',
			'created_at',
			'updated_at',
		],
		properties: {
			id: { type: 'integer' },
			node_id: { type: 'string' },
			url: { type: 'string', format: 'uri' },
			body: {
				type: 'string',
				description: 'The comment text.',
				maxLength: 65535,
			},
			user: { $ref: 'nullable-simple-user' },
			created_at: { type: 'string', format: 'date-time' },
			updated_at: { type: 'string', format: 'date-time' },
			author_association: { $ref: 'author-association' },
		},
	}),
	'gist-commit': () => ({
		type: 'object',
		description: 'Gist Commit',
		required: ['url', 'user', 'version', 'committed_at', 'change_status'],
		properties: {
			url: { type: 'string', format: 'uri' },
			version: { type: 'string' },
			user: { $ref: 'nullable-simple-user' },
			change_status: {
				type: 'object',
				properties: {
					total: { type: 'integer' },
					additions: { type: 'integer' },
					deletions: { type: 'integer' },
				},
			},
			committed_at: { type: 'string', format: 'date-time' },
		},
	}),
	'gist-history': () => ({
		type: 'object',
		description: 'Gist History',
		properties: {
			user: { $ref: 'nullable-simple-user' },
			version: { type: 'string' },
			committed_at: { type: 'string', format: 'date-time' },
			change_status: {
				type: 'object',
				properties: {
					total: { type: 'integer' },
					additions: { type: 'integer' },
					deletions: { type: 'integer' },
				},
			},
			url: { type: 'string', format: 'uri' },
		},
	}),
	'gist-simple': () => ({
		type: 'object',
		description: 'Gist Simple',
		properties: {
			forks: {
				type: 'array',
				nullable: true,
				items: {
					type: 'object',
					properties: {
						id: { type: 'string' },
						url: { type: 'string', format: 'uri' },
						user: { $ref: 'public-user' },
						created_at: { type: 'string', format: 'date-time' },
						updated_at: { type: 'string', format: 'date-time' },
					},
				},
			},
			history: {
				type: 'array',
				nullable: true,
				items: { $ref: 'gist-history' },
			},
			fork_of: {
				type: 'object',
				nullable: true,
				description: 'Gist',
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
					owner: { $ref: 'nullable-simple-user' },
					truncated: { type: 'boolean' },
					forks: { type: 'array', items: {} },
					history: { type: 'array', items: {} },
				},
			},
			url: { type: 'string' },
			forks_url: { type: 'string' },
			commits_url: { type: 'string' },
			id: { type: 'string' },
			node_id: { type: 'string' },
			git_pull_url: { type: 'string' },
			git_push_url: { type: 'string' },
			html_url: { type: 'string' },
			files: {
				type: 'object',
				additionalProperties: {
					type: 'object',
					nullable: true,
					properties: {
						filename: { type: 'string' },
						type: { type: 'string' },
						language: { type: 'string' },
						raw_url: { type: 'string' },
						size: { type: 'integer' },
						truncated: { type: 'boolean' },
						content: { type: 'string' },
						encoding: {
							type: 'string',
							description:
								'The encoding used for `content`. Currently, `"utf-8"` and `"base64"` are supported.',
						},
					},
				},
			},
			public: { type: 'boolean' },
			created_at: { type: 'string' },
			updated_at: { type: 'string' },
			description: { type: 'string', nullable: true },
			comments: { type: 'integer' },
			comments_enabled: { type: 'boolean' },
			user: { type: 'string', nullable: true },
			comments_url: { type: 'string' },
			owner: { $ref: 'simple-user' },
			truncated: { type: 'boolean' },
		},
	}),
	'git-commit': () => ({
		type: 'object',
		description: 'Low-level Git commit operations within a repository',
		required: [
			'sha',
			'node_id',
			'url',
			'html_url',
			'author',
			'committer',
			'tree',
			'message',
			'parents',
			'verification',
		],
		properties: {
			sha: { type: 'string', description: 'SHA for the commit' },
			node_id: { type: 'string' },
			url: { type: 'string', format: 'uri' },
			author: {
				type: 'object',
				description: 'Identifying information for the git-user',
				required: ['email', 'name', 'date'],
				properties: {
					date: {
						type: 'string',
						format: 'date-time',
						description: 'Timestamp of the commit',
					},
					email: {
						type: 'string',
						description: 'Git email address of the user',
					},
					name: { type: 'string', description: 'Name of the git user' },
				},
			},
			committer: {
				type: 'object',
				description: 'Identifying information for the git-user',
				required: ['email', 'name', 'date'],
				properties: {
					date: {
						type: 'string',
						format: 'date-time',
						description: 'Timestamp of the commit',
					},
					email: {
						type: 'string',
						description: 'Git email address of the user',
					},
					name: { type: 'string', description: 'Name of the git user' },
				},
			},
			message: {
				type: 'string',
				description: 'Message describing the purpose of the commit',
			},
			tree: {
				type: 'object',
				required: ['sha', 'url'],
				properties: {
					sha: { type: 'string', description: 'SHA for the commit' },
					url: { type: 'string', format: 'uri' },
				},
			},
			parents: {
				type: 'array',
				items: {
					type: 'object',
					required: ['sha', 'url', 'html_url'],
					properties: {
						sha: { type: 'string', description: 'SHA for the commit' },
						url: { type: 'string', format: 'uri' },
						html_url: { type: 'string', format: 'uri' },
					},
				},
			},
			verification: {
				type: 'object',
				required: ['verified', 'reason', 'signature', 'payload', 'verified_at'],
				properties: {
					verified: { type: 'boolean' },
					reason: { type: 'string' },
					signature: { type: 'string', nullable: true },
					payload: { type: 'string', nullable: true },
					verified_at: { type: 'string', nullable: true },
				},
			},
			html_url: { type: 'string', format: 'uri' },
		},
	}),
	'git-ref': () => ({
		type: 'object',
		description: 'Git references within a repository',
		required: ['ref', 'node_id', 'url', 'object'],
		properties: {
			ref: { type: 'string' },
			node_id: { type: 'string' },
			url: { type: 'string', format: 'uri' },
			object: {
				type: 'object',
				required: ['type', 'sha', 'url'],
				properties: {
					type: { type: 'string' },
					sha: {
						type: 'string',
						description: 'SHA for the reference',
						minLength: 40,
						maxLength: 40,
					},
					url: { type: 'string', format: 'uri' },
				},
			},
		},
	}),
	'git-tag': () => ({
		type: 'object',
		description: 'Metadata for a Git tag',
		required: ['sha', 'url', 'node_id', 'tagger', 'object', 'tag', 'message'],
		properties: {
			node_id: { type: 'string' },
			tag: { type: 'string', description: 'Name of the tag' },
			sha: { type: 'string' },
			url: { type: 'string', format: 'uri', description: 'URL for the tag' },
			message: {
				type: 'string',
				description: 'Message describing the purpose of the tag',
			},
			tagger: {
				type: 'object',
				required: ['date', 'email', 'name'],
				properties: {
					date: { type: 'string' },
					email: { type: 'string' },
					name: { type: 'string' },
				},
			},
			object: {
				type: 'object',
				required: ['sha', 'type', 'url'],
				properties: {
					sha: { type: 'string' },
					type: { type: 'string' },
					url: { type: 'string', format: 'uri' },
				},
			},
			verification: { $ref: 'verification' },
		},
	}),
	'git-tree': () => ({
		type: 'object',
		description: 'The hierarchy between files in a Git repository.',
		required: ['sha', 'tree', 'truncated'],
		properties: {
			sha: { type: 'string' },
			url: { type: 'string', format: 'uri' },
			truncated: { type: 'boolean' },
			tree: {
				type: 'array',
				description: 'Objects specifying a tree structure',
				items: {
					type: 'object',
					required: ['path', 'mode', 'type', 'sha'],
					properties: {
						path: { type: 'string' },
						mode: { type: 'string' },
						type: { type: 'string' },
						sha: { type: 'string' },
						size: { type: 'integer' },
						url: { type: 'string' },
					},
				},
			},
		},
	}),
	'gitignore-template': () => ({
		type: 'object',
		description: 'Gitignore Template',
		required: ['name', 'source'],
		properties: { name: { type: 'string' }, source: { type: 'string' } },
	}),
	'global-advisory': () => ({
		type: 'object',
		description: 'A GitHub Security Advisory.',
		required: [
			'ghsa_id',
			'cve_id',
			'url',
			'html_url',
			'repository_advisory_url',
			'summary',
			'description',
			'type',
			'severity',
			'source_code_location',
			'identifiers',
			'references',
			'published_at',
			'updated_at',
			'github_reviewed_at',
			'nvd_published_at',
			'withdrawn_at',
			'vulnerabilities',
			'cvss',
			'cwes',
			'credits',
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
			url: { type: 'string', description: 'The API URL for the advisory.' },
			html_url: {
				type: 'string',
				format: 'uri',
				description: 'The URL for the advisory.',
			},
			repository_advisory_url: {
				type: 'string',
				format: 'uri',
				nullable: true,
				description: 'The API URL for the repository advisory.',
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
			type: {
				type: 'string',
				description: 'The type of advisory.',
				enum: ['reviewed', 'unreviewed', 'malware'],
			},
			severity: {
				type: 'string',
				description: 'The severity of the advisory.',
				enum: ['critical', 'high', 'medium', 'low', 'unknown'],
			},
			source_code_location: {
				type: 'string',
				format: 'uri',
				nullable: true,
				description: "The URL of the advisory's source code.",
			},
			identifiers: {
				type: 'array',
				nullable: true,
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
			references: {
				type: 'array',
				nullable: true,
				items: {
					type: 'string',
					description: 'URLs with more information regarding the advisory.',
				},
			},
			published_at: {
				type: 'string',
				format: 'date-time',
				description:
					'The date and time of when the advisory was published, in ISO 8601 format.',
			},
			updated_at: {
				type: 'string',
				format: 'date-time',
				description:
					'The date and time of when the advisory was last updated, in ISO 8601 format.',
			},
			github_reviewed_at: {
				type: 'string',
				format: 'date-time',
				nullable: true,
				description:
					'The date and time of when the advisory was reviewed by GitHub, in ISO 8601 format.',
			},
			nvd_published_at: {
				type: 'string',
				format: 'date-time',
				nullable: true,
				description:
					'The date and time when the advisory was published in the National Vulnerability Database, in ISO 8601 format. This field is only populated when the advisory is imported from the National Vulnerability Database.',
			},
			withdrawn_at: {
				type: 'string',
				format: 'date-time',
				nullable: true,
				description:
					'The date and time of when the advisory was withdrawn, in ISO 8601 format.',
			},
			vulnerabilities: {
				type: 'array',
				nullable: true,
				description:
					'The products and respective version ranges affected by the advisory.',
				items: { $ref: 'vulnerability' },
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
			epss: { $ref: 'security-advisory-epss' },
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
			credits: {
				type: 'array',
				nullable: true,
				description: 'The users who contributed to the advisory.',
				items: {
					type: 'object',
					required: ['user', 'type'],
					properties: {
						user: { $ref: 'simple-user' },
						type: { $ref: 'security-advisory-credit-types' },
					},
				},
			},
		},
	}),
	'gpg-key': () => ({
		type: 'object',
		description: 'A unique encryption key',
		required: [
			'id',
			'primary_key_id',
			'key_id',
			'raw_key',
			'public_key',
			'created_at',
			'expires_at',
			'can_sign',
			'can_encrypt_comms',
			'can_encrypt_storage',
			'can_certify',
			'emails',
			'subkeys',
			'revoked',
		],
		properties: {
			id: { type: 'integer', format: 'int64' },
			name: { type: 'string', nullable: true },
			primary_key_id: { type: 'integer', nullable: true },
			key_id: { type: 'string' },
			public_key: { type: 'string' },
			emails: {
				type: 'array',
				items: {
					type: 'object',
					properties: {
						email: { type: 'string' },
						verified: { type: 'boolean' },
					},
				},
			},
			subkeys: {
				type: 'array',
				items: {
					type: 'object',
					properties: {
						id: { type: 'integer', format: 'int64' },
						primary_key_id: { type: 'integer' },
						key_id: { type: 'string' },
						public_key: { type: 'string' },
						emails: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									email: { type: 'string' },
									verified: { type: 'boolean' },
								},
							},
						},
						subkeys: { type: 'array', items: {} },
						can_sign: { type: 'boolean' },
						can_encrypt_comms: { type: 'boolean' },
						can_encrypt_storage: { type: 'boolean' },
						can_certify: { type: 'boolean' },
						created_at: { type: 'string' },
						expires_at: { type: 'string', nullable: true },
						raw_key: { type: 'string', nullable: true },
						revoked: { type: 'boolean' },
					},
				},
			},
			can_sign: { type: 'boolean' },
			can_encrypt_comms: { type: 'boolean' },
			can_encrypt_storage: { type: 'boolean' },
			can_certify: { type: 'boolean' },
			created_at: { type: 'string', format: 'date-time' },
			expires_at: { type: 'string', format: 'date-time', nullable: true },
			revoked: { type: 'boolean' },
			raw_key: { type: 'string', nullable: true },
		},
	}),
	hook: () => ({
		type: 'object',
		description: 'Webhooks for repositories.',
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
			'last_response',
			'test_url',
		],
		properties: {
			type: { type: 'string' },
			id: { type: 'integer', description: 'Unique identifier of the webhook.' },
			name: {
				type: 'string',
				description: "The name of a valid service, use 'web' for a webhook.",
			},
			active: {
				type: 'boolean',
				description:
					'Determines whether the hook is actually triggered on pushes.',
			},
			events: {
				type: 'array',
				description:
					"Determines what events the hook is triggered for. Default: ['push'].",
				items: { type: 'string' },
			},
			config: { $ref: 'webhook-config' },
			updated_at: { type: 'string', format: 'date-time' },
			created_at: { type: 'string', format: 'date-time' },
			url: { type: 'string', format: 'uri' },
			test_url: { type: 'string', format: 'uri' },
			ping_url: { type: 'string', format: 'uri' },
			deliveries_url: { type: 'string', format: 'uri' },
			last_response: { $ref: 'hook-response' },
		},
	}),
	'hook-delivery': () => ({
		type: 'object',
		description: 'Delivery made by a webhook.',
		required: [
			'id',
			'guid',
			'delivered_at',
			'redelivery',
			'duration',
			'status',
			'status_code',
			'event',
			'action',
			'installation_id',
			'repository_id',
			'request',
			'response',
		],
		properties: {
			id: {
				type: 'integer',
				description: 'Unique identifier of the delivery.',
			},
			guid: {
				type: 'string',
				description:
					'Unique identifier for the event (shared with all deliveries for all webhooks that subscribe to this event).',
			},
			delivered_at: {
				type: 'string',
				format: 'date-time',
				description: 'Time when the delivery was delivered.',
			},
			redelivery: {
				type: 'boolean',
				description: 'Whether the delivery is a redelivery.',
			},
			duration: { type: 'number', description: 'Time spent delivering.' },
			status: {
				type: 'string',
				description: 'Description of the status of the attempted delivery',
			},
			status_code: {
				type: 'integer',
				description: 'Status code received when delivery was made.',
			},
			event: {
				type: 'string',
				description: 'The event that triggered the delivery.',
			},
			action: {
				type: 'string',
				nullable: true,
				description:
					'The type of activity for the event that triggered the delivery.',
			},
			installation_id: {
				type: 'integer',
				nullable: true,
				description:
					'The id of the GitHub App installation associated with this event.',
			},
			repository_id: {
				type: 'integer',
				nullable: true,
				description: 'The id of the repository associated with this event.',
			},
			throttled_at: {
				type: 'string',
				format: 'date-time',
				nullable: true,
				description: 'Time when the webhook delivery was throttled.',
			},
			url: { type: 'string', description: 'The URL target of the delivery.' },
			request: {
				type: 'object',
				required: ['headers', 'payload'],
				properties: {
					headers: {
						type: 'object',
						nullable: true,
						description: 'The request headers sent with the webhook delivery.',
						additionalProperties: true,
					},
					payload: {
						type: 'object',
						nullable: true,
						description: 'The webhook payload.',
						additionalProperties: true,
					},
				},
			},
			response: {
				type: 'object',
				required: ['headers', 'payload'],
				properties: {
					headers: {
						type: 'object',
						nullable: true,
						description:
							'The response headers received when the delivery was made.',
						additionalProperties: true,
					},
					payload: {
						type: 'string',
						nullable: true,
						description: 'The response payload received.',
						additionalProperties: true,
					},
				},
			},
		},
	}),
	'hook-delivery-item': () => ({
		type: 'object',
		description:
			'Delivery made by a webhook, without request and response information.',
		required: [
			'id',
			'guid',
			'delivered_at',
			'redelivery',
			'duration',
			'status',
			'status_code',
			'event',
			'action',
			'installation_id',
			'repository_id',
		],
		properties: {
			id: {
				type: 'integer',
				format: 'int64',
				description: 'Unique identifier of the webhook delivery.',
			},
			guid: {
				type: 'string',
				description:
					'Unique identifier for the event (shared with all deliveries for all webhooks that subscribe to this event).',
			},
			delivered_at: {
				type: 'string',
				format: 'date-time',
				description: 'Time when the webhook delivery occurred.',
			},
			redelivery: {
				type: 'boolean',
				description: 'Whether the webhook delivery is a redelivery.',
			},
			duration: { type: 'number', description: 'Time spent delivering.' },
			status: {
				type: 'string',
				description:
					'Describes the response returned after attempting the delivery.',
			},
			status_code: {
				type: 'integer',
				description: 'Status code received when delivery was made.',
			},
			event: {
				type: 'string',
				description: 'The event that triggered the delivery.',
			},
			action: {
				type: 'string',
				nullable: true,
				description:
					'The type of activity for the event that triggered the delivery.',
			},
			installation_id: {
				type: 'integer',
				format: 'int64',
				nullable: true,
				description:
					'The id of the GitHub App installation associated with this event.',
			},
			repository_id: {
				type: 'integer',
				format: 'int64',
				nullable: true,
				description: 'The id of the repository associated with this event.',
			},
			throttled_at: {
				type: 'string',
				format: 'date-time',
				nullable: true,
				description: 'Time when the webhook delivery was throttled.',
			},
		},
	}),
	'hook-response': () => ({
		type: 'object',
		required: ['code', 'status', 'message'],
		properties: {
			code: { type: 'integer', nullable: true },
			status: { type: 'string', nullable: true },
			message: { type: 'string', nullable: true },
		},
	}),
	'immutable-releases-organization-settings': () => ({
		type: 'object',
		description: 'Check immutable releases settings for an organization.',
		required: ['enforced_repositories'],
		properties: {
			enforced_repositories: {
				type: 'string',
				description:
					'The policy that controls how immutable releases are enforced in the organization.',
				enum: ['all', 'none', 'selected'],
			},
			selected_repositories_url: {
				type: 'string',
				description:
					'The API URL to use to get or set the selected repositories for immutable releases enforcement, when `enforced_repositories` is set to `selected`.',
			},
		},
	}),
	installation: () => ({
		type: 'object',
		description: 'Installation',
		required: [
			'id',
			'app_id',
			'app_slug',
			'target_id',
			'target_type',
			'single_file_name',
			'repository_selection',
			'access_tokens_url',
			'html_url',
			'repositories_url',
			'events',
			'account',
			'permissions',
			'created_at',
			'updated_at',
			'suspended_by',
			'suspended_at',
		],
		properties: {
			id: { type: 'integer', description: 'The ID of the installation.' },
			account: {
				nullable: true,
				anyOf: [{ $ref: 'simple-user' }, { $ref: 'enterprise' }],
			},
			repository_selection: {
				type: 'string',
				description:
					"Describe whether all repositories have been selected or there's a selection involved",
				enum: ['all', 'selected'],
			},
			access_tokens_url: { type: 'string', format: 'uri' },
			repositories_url: { type: 'string', format: 'uri' },
			html_url: { type: 'string', format: 'uri' },
			app_id: { type: 'integer' },
			client_id: { type: 'string' },
			target_id: {
				type: 'integer',
				description:
					'The ID of the user or organization this token is being scoped to.',
			},
			target_type: { type: 'string' },
			permissions: { $ref: 'app-permissions' },
			events: { type: 'array', items: { type: 'string' } },
			created_at: { type: 'string', format: 'date-time' },
			updated_at: { type: 'string', format: 'date-time' },
			single_file_name: { type: 'string', nullable: true },
			has_multiple_single_files: { type: 'boolean' },
			single_file_paths: { type: 'array', items: { type: 'string' } },
			app_slug: { type: 'string' },
			suspended_by: { $ref: 'nullable-simple-user' },
			suspended_at: { type: 'string', format: 'date-time', nullable: true },
			contact_email: { type: 'string', nullable: true },
		},
	}),
	'installation-token': () => ({
		type: 'object',
		description:
			'Authentication token for a GitHub App installed on a user or org.',
		required: ['token', 'expires_at'],
		properties: {
			token: { type: 'string' },
			expires_at: { type: 'string' },
			permissions: { $ref: 'app-permissions' },
			repository_selection: { type: 'string', enum: ['all', 'selected'] },
			repositories: { type: 'array', items: { $ref: 'repository' } },
			single_file: { type: 'string' },
			has_multiple_single_files: { type: 'boolean' },
			single_file_paths: { type: 'array', items: { type: 'string' } },
		},
	}),
	integration: () => ({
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
	'integration-installation-request': () => ({
		type: 'object',
		description: 'Request to install an integration on a target',
		required: ['id', 'account', 'requester', 'created_at'],
		properties: {
			id: {
				type: 'integer',
				description: 'Unique identifier of the request installation.',
			},
			node_id: { type: 'string' },
			account: { anyOf: [{ $ref: 'simple-user' }, { $ref: 'enterprise' }] },
			requester: { $ref: 'simple-user' },
			created_at: { type: 'string', format: 'date-time' },
		},
	}),
	'interaction-expiry': () => ({
		type: 'string',
		description:
			'The duration of the interaction restriction. Default: `one_day`.',
		enum: ['one_day', 'three_days', 'one_week', 'one_month', 'six_months'],
	}),
	'interaction-group': () => ({
		type: 'string',
		description:
			'The type of GitHub user that can comment, open issues, or create pull requests while the interaction limit is in effect.',
		enum: ['existing_users', 'contributors_only', 'collaborators_only'],
	}),
	'interaction-limit-response': () => ({
		type: 'object',
		description: 'Interaction limit settings.',
		required: ['limit', 'origin', 'expires_at'],
		properties: {
			limit: { $ref: 'interaction-group' },
			origin: { type: 'string' },
			expires_at: { type: 'string', format: 'date-time' },
		},
	}),
	issue: () => ({
		type: 'object',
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
	'issue-artifact': () => ({
		type: 'object',
		description:
			'Issue artifacts are named, typed pieces of content attached to an issue. They give people and agents a durable place to preserve context and supporting material alongside the work. Each artifact has a number unique within the issue.',
		required: [
			'id',
			'number',
			'type',
			'name',
			'body',
			'body_html',
			'creator',
			'updated_by_actor',
			'created_at',
			'updated_at',
			'description',
		],
		properties: {
			id: {
				type: 'integer',
				format: 'int64',
				description: 'The globally unique identifier of the artifact.',
			},
			html_url: {
				type: 'string',
				format: 'uri',
				description:
					'The canonical browser URL for the artifact in its issue context.',
			},
			number: {
				type: 'integer',
				description: 'The artifact number within the issue.',
			},
			type: {
				type: 'string',
				description:
					'The artifact type. The types supported for external creation and filtering are: - `generic` is a general-purpose Markdown document. - `link` represents a named link. - `plan` is a Markdown plan. - `embedded_html` is a self-contained HTML document. Its `body` contains the HTML source.',
			},
			name: {
				type: 'string',
				description: 'The human-readable name of the artifact.',
			},
			body: {
				type: 'string',
				description:
					'The artifact content. For `embedded_html` artifacts, this is the HTML source.',
			},
			body_html: {
				type: 'string',
				nullable: true,
				description:
					"The artifact content rendered as HTML, or `null` if rendering times out or is skipped to protect the response's time budget. The raw content remains available in `body`.",
			},
			description: {
				type: 'string',
				description: 'A short, generated summary of the artifact.',
			},
			creator: {
				type: 'object',
				nullable: true,
				description: 'The user or integration that created the artifact.',
				required: ['login', 'id'],
				properties: {
					login: { type: 'string' },
					id: { type: 'integer', format: 'int64' },
				},
			},
			updated_by_actor: {
				type: 'object',
				nullable: true,
				description:
					'The user or integration that most recently updated the artifact.',
				required: ['login', 'id'],
				properties: {
					login: { type: 'string' },
					id: { type: 'integer', format: 'int64' },
				},
			},
			created_at: {
				type: 'string',
				format: 'date-time',
				nullable: true,
				description: 'The time the artifact was created.',
			},
			updated_at: {
				type: 'string',
				format: 'date-time',
				nullable: true,
				description: 'The time the artifact was last updated.',
			},
		},
	}),
	'issue-comment': () => ({
		type: 'object',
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
	'issue-dependencies-summary': () => ({
		type: 'object',
		required: ['blocked_by', 'blocking', 'total_blocked_by', 'total_blocking'],
		properties: {
			blocked_by: { type: 'integer' },
			blocking: { type: 'integer' },
			total_blocked_by: { type: 'integer' },
			total_blocking: { type: 'integer' },
		},
	}),
	'issue-event': () => ({
		type: 'object',
		description: 'Issue Event',
		required: [
			'id',
			'node_id',
			'url',
			'actor',
			'event',
			'commit_id',
			'commit_url',
			'created_at',
		],
		properties: {
			id: { type: 'integer', format: 'int64' },
			node_id: { type: 'string' },
			url: { type: 'string', format: 'uri' },
			actor: { $ref: 'nullable-simple-user' },
			event: { type: 'string' },
			commit_id: { type: 'string', nullable: true },
			commit_url: { type: 'string', nullable: true },
			created_at: { type: 'string', format: 'date-time' },
			issue: { $ref: 'nullable-issue' },
			label: { $ref: 'issue-event-label' },
			assignee: { $ref: 'nullable-simple-user' },
			assigner: { $ref: 'nullable-simple-user' },
			review_requester: { $ref: 'nullable-simple-user' },
			requested_reviewer: { $ref: 'nullable-simple-user' },
			requested_team: { $ref: 'team' },
			dismissed_review: { $ref: 'issue-event-dismissed-review' },
			milestone: { $ref: 'issue-event-milestone' },
			project_card: { $ref: 'issue-event-project-card' },
			rename: { $ref: 'issue-event-rename' },
			issue_type: { $ref: 'issue-type-webhook' },
			prev_issue_type: { $ref: 'issue-type-webhook' },
			sub_issue: { $ref: 'nullable-issue-reference' },
			parent_issue: { $ref: 'nullable-issue-reference' },
			blocked_by: { $ref: 'nullable-issue-reference' },
			blocking: { $ref: 'nullable-issue-reference' },
			intent: { $ref: 'nullable-issue-event-intent' },
			author_association: { $ref: 'author-association' },
			lock_reason: { type: 'string', nullable: true },
			performed_via_github_app: { $ref: 'nullable-integration' },
		},
	}),
	'issue-event-dismissed-review': () => ({
		type: 'object',
		required: ['state', 'review_id', 'dismissal_message'],
		properties: {
			state: { type: 'string' },
			review_id: { type: 'integer' },
			dismissal_message: { type: 'string', nullable: true },
			dismissal_commit_id: { type: 'string', nullable: true },
		},
	}),
	'issue-event-for-issue': () => ({
		description: 'Issue Event for Issue',
		anyOf: [
			{ $ref: 'labeled-issue-event' },
			{ $ref: 'unlabeled-issue-event' },
			{ $ref: 'assigned-issue-event' },
			{ $ref: 'unassigned-issue-event' },
			{ $ref: 'milestoned-issue-event' },
			{ $ref: 'demilestoned-issue-event' },
			{ $ref: 'renamed-issue-event' },
			{ $ref: 'review-requested-issue-event' },
			{ $ref: 'review-request-removed-issue-event' },
			{ $ref: 'review-dismissed-issue-event' },
			{ $ref: 'locked-issue-event' },
			{ $ref: 'added-to-project-issue-event' },
			{ $ref: 'moved-column-in-project-issue-event' },
			{ $ref: 'removed-from-project-issue-event' },
			{ $ref: 'converted-note-to-issue-issue-event' },
			{ $ref: 'issue-type-added-issue-event' },
			{ $ref: 'issue-type-removed-issue-event' },
			{ $ref: 'issue-type-changed-issue-event' },
			{ $ref: 'sub-issue-added-issue-event' },
			{ $ref: 'sub-issue-removed-issue-event' },
			{ $ref: 'parent-issue-added-issue-event' },
			{ $ref: 'parent-issue-removed-issue-event' },
			{ $ref: 'blocked-by-added-issue-event' },
			{ $ref: 'blocked-by-removed-issue-event' },
			{ $ref: 'blocking-added-issue-event' },
			{ $ref: 'blocking-removed-issue-event' },
		],
	}),
	'issue-event-label': () => ({
		type: 'object',
		description: 'Issue Event Label',
		required: ['name', 'color'],
		properties: {
			name: { type: 'string', nullable: true },
			color: { type: 'string', nullable: true },
		},
	}),
	'issue-event-milestone': () => ({
		type: 'object',
		description: 'Issue Event Milestone',
		required: ['title'],
		properties: { title: { type: 'string' } },
	}),
	'issue-event-project-card': () => ({
		type: 'object',
		description: 'Issue Event Project Card',
		required: ['url', 'id', 'project_url', 'project_id', 'column_name'],
		properties: {
			url: { type: 'string', format: 'uri' },
			id: { type: 'integer' },
			project_url: { type: 'string', format: 'uri' },
			project_id: { type: 'integer' },
			column_name: { type: 'string' },
			previous_column_name: { type: 'string' },
		},
	}),
	'issue-event-rename': () => ({
		type: 'object',
		description: 'Issue Event Rename',
		required: ['from', 'to'],
		properties: { from: { type: 'string' }, to: { type: 'string' } },
	}),
	'issue-field': () => ({
		type: 'object',
		nullable: true,
		description:
			'A custom attribute defined by a repository owner for attaching structured data to issues.',
		required: ['id', 'node_id', 'name', 'data_type'],
		properties: {
			id: {
				type: 'integer',
				description: 'The unique identifier of the issue field.',
			},
			node_id: {
				type: 'string',
				description: 'The node identifier of the issue field.',
			},
			name: { type: 'string', description: 'The name of the issue field.' },
			description: {
				type: 'string',
				nullable: true,
				description: 'The description of the issue field.',
			},
			data_type: {
				type: 'string',
				description: 'The data type of the issue field.',
				enum: ['text', 'date', 'single_select', 'multi_select', 'number'],
			},
			visibility: {
				type: 'string',
				description:
					'The visibility of the issue field. Organization-owned fields return `organization_members_only` for restricted visibility (visible to organization members and to collaborators on the repository the field is read through), or `all` (visible to all users who can see issues). For create and update requests, use `restricted` instead of the deprecated `organization_members_only` input. Existing REST API versions continue to return `organization_members_only` for restricted organization-owned fields, even when a request uses `restricted`. Any change to this response spelling will be introduced...',
				enum: ['organization_members_only', 'all', 'restricted'],
			},
			options: {
				type: 'array',
				nullable: true,
				description:
					'Available options for single select and multi select fields.',
				items: {
					type: 'object',
					required: ['id', 'name'],
					properties: {
						id: {
							type: 'integer',
							description: 'The unique identifier of the option.',
						},
						name: { type: 'string', description: 'The name of the option.' },
						description: {
							type: 'string',
							nullable: true,
							description: 'The description of the option.',
						},
						color: {
							type: 'string',
							nullable: true,
							description: 'The color of the option.',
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
							nullable: true,
							description: 'The priority of the option for ordering.',
						},
						created_at: {
							type: 'string',
							format: 'date-time',
							description: 'The time the option was created.',
						},
						updated_at: {
							type: 'string',
							format: 'date-time',
							description: 'The time the option was last updated.',
						},
					},
				},
			},
			created_at: {
				type: 'string',
				format: 'date-time',
				description: 'The time the issue field was created.',
			},
			updated_at: {
				type: 'string',
				format: 'date-time',
				description: 'The time the issue field was last updated.',
			},
		},
	}),
	'issue-field-value': () => ({
		type: 'object',
		description: 'A value assigned to an issue field',
		required: ['issue_field_id', 'node_id', 'data_type', 'value'],
		properties: {
			issue_field_id: {
				type: 'integer',
				format: 'int64',
				description: 'Unique identifier for the issue field.',
			},
			issue_field_name: {
				type: 'string',
				description: 'The human-readable name of the issue field.',
			},
			node_id: { type: 'string' },
			data_type: {
				type: 'string',
				description: 'The data type of the issue field',
				enum: ['text', 'single_select', 'multi_select', 'number', 'date'],
			},
			value: {
				nullable: true,
				description: 'The value of the issue field',
				anyOf: [{ type: 'string' }, { type: 'number' }, { type: 'integer' }],
			},
			single_select_option: {
				type: 'object',
				nullable: true,
				description:
					'Details about the selected option (only present for single_select fields)',
				required: ['id', 'name', 'color'],
				properties: {
					id: {
						type: 'integer',
						format: 'int64',
						description: 'Unique identifier for the option.',
					},
					name: { type: 'string', description: 'The name of the option' },
					color: { type: 'string', description: 'The color of the option' },
				},
			},
			multi_select_options: {
				type: 'array',
				nullable: true,
				description: 'Details about the selected options',
				items: {
					type: 'object',
					required: ['id', 'name', 'color'],
					properties: {
						id: {
							type: 'integer',
							format: 'int64',
							description: 'Unique identifier for the option.',
						},
						name: { type: 'string', description: 'The name of the option' },
						color: { type: 'string', description: 'The color of the option' },
					},
				},
			},
		},
	}),
	'issue-suggestion': () => ({
		type: 'object',
		description:
			'An agent-proposed change to an issue that a maintainer can approve or dismiss.',
		required: [
			'id',
			'issue_id',
			'action',
			'state',
			'target_id',
			'target_value',
			'rationale',
			'confidence',
			'actor_id',
			'issue_event_id',
			'resolved_by',
			'created_at',
			'updated_at',
		],
		properties: {
			id: {
				type: 'integer',
				description: 'The unique identifier of the suggestion.',
			},
			issue_id: {
				type: 'integer',
				description:
					'The unique identifier of the issue the suggestion applies to.',
			},
			action: {
				type: 'string',
				description: 'The kind of change proposed.',
				enum: [
					'set_type',
					'add_label',
					'add_field',
					'add_assignee',
					'close_issue',
				],
			},
			state: {
				type: 'string',
				description: "The suggestion's lifecycle state.",
				enum: [
					'pending',
					'applied',
					'approved',
					'dismissed',
					'replaced',
					'invalidated',
				],
			},
			target_id: {
				type: 'integer',
				nullable: true,
				description:
					'The identifier of the target the change applies to (issue type, label, field, assignee, or duplicate issue), when applicable.',
			},
			target_value: {
				nullable: true,
				description:
					'The proposed value, when applicable. An array for multi-select field suggestions.',
				oneOf: [
					{ type: 'string' },
					{ type: 'number' },
					{ type: 'boolean' },
					{ type: 'array', items: { type: 'string' } },
				],
			},
			rationale: {
				type: 'string',
				nullable: true,
				description: 'The rationale the actor provided for the suggestion.',
			},
			confidence: {
				type: 'string',
				nullable: true,
				description: "The actor's confidence level in the suggestion.",
				enum: ['LOW', 'MEDIUM', 'HIGH'],
			},
			actor_id: {
				type: 'integer',
				nullable: true,
				description:
					'The unique identifier of the actor that proposed the suggestion.',
			},
			issue_event_id: {
				type: 'integer',
				nullable: true,
				description:
					'The identifier of the timeline event created when the suggestion was approved, when applicable.',
			},
			resolved_by: {
				type: 'integer',
				nullable: true,
				description:
					'The unique identifier of the user who approved or dismissed the suggestion.',
			},
			created_at: {
				type: 'string',
				format: 'date-time',
				description: 'The time the suggestion was created.',
			},
			updated_at: {
				type: 'string',
				format: 'date-time',
				description: 'The time the suggestion was last updated.',
			},
		},
	}),
	'issue-type': () => ({
		type: 'object',
		nullable: true,
		description:
			'The type assigned to the issue. This is only present for issues in repositories where issue types are supported.',
		required: ['id', 'node_id', 'name', 'description'],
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
			description: {
				type: 'string',
				nullable: true,
				description: 'The description of the issue type.',
			},
			color: {
				type: 'string',
				nullable: true,
				description: 'The color of the issue type.',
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
			created_at: {
				type: 'string',
				format: 'date-time',
				description: 'The time the issue type created.',
			},
			updated_at: {
				type: 'string',
				format: 'date-time',
				description: 'The time the issue type last updated.',
			},
			is_enabled: {
				type: 'boolean',
				description: 'The enabled state of the issue type.',
			},
		},
	}),
	'issue-type-added-issue-event': () => ({
		type: 'object',
		description: 'Issue Type Added Issue Event',
		required: [
			'issue_type',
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
			issue_type: { $ref: 'issue-type-webhook' },
			intent: { $ref: 'nullable-issue-event-intent' },
		},
	}),
	'issue-type-changed-issue-event': () => ({
		type: 'object',
		description: 'Issue Type Changed Issue Event',
		required: [
			'issue_type',
			'prev_issue_type',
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
			issue_type: { $ref: 'issue-type-webhook' },
			prev_issue_type: { $ref: 'issue-type-webhook' },
			intent: { $ref: 'nullable-issue-event-intent' },
		},
	}),
	'issue-type-removed-issue-event': () => ({
		type: 'object',
		description: 'Issue Type Removed Issue Event',
		required: [
			'prev_issue_type',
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
			prev_issue_type: { $ref: 'issue-type-webhook' },
			intent: { $ref: 'nullable-issue-event-intent' },
		},
	}),
	'issue-type-webhook': () => ({
		type: 'object',
		nullable: true,
		description: 'The type of issue.',
		required: ['id', 'name'],
		properties: {
			id: {
				type: 'integer',
				description: 'The unique identifier of the issue type.',
			},
			name: { type: 'string', description: 'The name of the issue type.' },
			color: {
				type: 'string',
				nullable: true,
				description: 'The color of the issue type.',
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
	}),
	job: () => ({
		type: 'object',
		description: 'Information of a job execution in a workflow run',
		required: [
			'id',
			'node_id',
			'run_id',
			'run_url',
			'head_sha',
			'workflow_name',
			'head_branch',
			'name',
			'url',
			'html_url',
			'status',
			'conclusion',
			'started_at',
			'completed_at',
			'check_run_url',
			'labels',
			'runner_id',
			'runner_name',
			'runner_group_id',
			'runner_group_name',
			'created_at',
		],
		properties: {
			id: {
				type: 'integer',
				format: 'int64',
				description: 'The id of the job.',
			},
			run_id: {
				type: 'integer',
				format: 'int64',
				description: 'The id of the associated workflow run.',
			},
			run_url: { type: 'string' },
			run_attempt: {
				type: 'integer',
				description:
					'Attempt number of the associated workflow run, 1 for first attempt and higher if the workflow was re-run.',
			},
			node_id: { type: 'string' },
			head_sha: {
				type: 'string',
				description: 'The SHA of the commit that is being run.',
			},
			url: { type: 'string' },
			html_url: { type: 'string', nullable: true },
			status: {
				type: 'string',
				description: 'The phase of the lifecycle that the job is currently in.',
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
				description: 'The outcome of the job.',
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
			created_at: {
				type: 'string',
				format: 'date-time',
				description: 'The time that the job created, in ISO 8601 format.',
			},
			started_at: {
				type: 'string',
				format: 'date-time',
				description: 'The time that the job started, in ISO 8601 format.',
			},
			completed_at: {
				type: 'string',
				format: 'date-time',
				nullable: true,
				description: 'The time that the job finished, in ISO 8601 format.',
			},
			name: { type: 'string', description: 'The name of the job.' },
			steps: {
				type: 'array',
				description: 'Steps in this job.',
				items: {
					type: 'object',
					required: ['name', 'status', 'conclusion', 'number'],
					properties: {
						status: {
							type: 'string',
							description:
								'The phase of the lifecycle that the job is currently in.',
							enum: ['queued', 'in_progress', 'completed'],
						},
						conclusion: {
							type: 'string',
							nullable: true,
							description: 'The outcome of the job.',
						},
						name: { type: 'string', description: 'The name of the job.' },
						number: { type: 'integer' },
						started_at: {
							type: 'string',
							format: 'date-time',
							nullable: true,
							description:
								'The time that the step started, in ISO 8601 format.',
						},
						completed_at: {
							type: 'string',
							format: 'date-time',
							nullable: true,
							description:
								'The time that the job finished, in ISO 8601 format.',
						},
					},
				},
			},
			check_run_url: { type: 'string' },
			labels: {
				type: 'array',
				description:
					'Labels for the workflow job. Specified by the "runs_on" attribute in the action\'s workflow file.',
				items: { type: 'string' },
			},
			runner_id: {
				type: 'integer',
				nullable: true,
				description:
					"The ID of the runner to which this job has been assigned. (If a runner hasn't yet been assigned, this will be null.)",
			},
			runner_name: {
				type: 'string',
				nullable: true,
				description:
					"The name of the runner to which this job has been assigned. (If a runner hasn't yet been assigned, this will be null.)",
			},
			runner_group_id: {
				type: 'integer',
				nullable: true,
				description:
					"The ID of the runner group to which this job has been assigned. (If a runner hasn't yet been assigned, this will be null.)",
			},
			runner_group_name: {
				type: 'string',
				nullable: true,
				description:
					"The name of the runner group to which this job has been assigned. (If a runner hasn't yet been assigned, this will be null.)",
			},
			workflow_name: {
				type: 'string',
				nullable: true,
				description: 'The name of the workflow.',
			},
			head_branch: {
				type: 'string',
				nullable: true,
				description: 'The name of the current branch.',
			},
		},
	}),
	key: () => ({
		type: 'object',
		description: 'Key',
		required: [
			'key',
			'id',
			'url',
			'title',
			'created_at',
			'verified',
			'read_only',
		],
		properties: {
			key: { type: 'string' },
			id: { type: 'integer', format: 'int64' },
			url: { type: 'string' },
			title: { type: 'string' },
			created_at: { type: 'string', format: 'date-time' },
			verified: { type: 'boolean' },
			read_only: { type: 'boolean' },
			last_used: { type: 'string', format: 'date-time', nullable: true },
		},
	}),
	'key-simple': () => ({
		type: 'object',
		description: 'Key Simple',
		required: ['key', 'id'],
		properties: {
			id: { type: 'integer' },
			key: { type: 'string' },
			created_at: { type: 'string', format: 'date-time' },
			last_used: { type: 'string', format: 'date-time', nullable: true },
		},
	}),
	label: () => ({
		type: 'object',
		description:
			'Color-coded labels help you categorize and filter your issues (just like labels in Gmail).',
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
			id: {
				type: 'integer',
				format: 'int64',
				description: 'Unique identifier for the label.',
			},
			node_id: { type: 'string' },
			url: { type: 'string', format: 'uri', description: 'URL for the label' },
			name: { type: 'string', description: 'The name of the label.' },
			description: {
				type: 'string',
				nullable: true,
				description: 'Optional description of the label, such as its purpose.',
			},
			color: {
				type: 'string',
				description:
					'6-character hex code, without the leading #, identifying the color',
			},
			default: {
				type: 'boolean',
				description: 'Whether this label comes by default in a new repository.',
			},
			archived_at: {
				type: 'string',
				format: 'date-time',
				nullable: true,
				description:
					'Timestamp indicating when the label was archived, or `null` if it has not been archived.',
			},
			archived_by: {
				nullable: true,
				description:
					'The user who archived the label, or `null` if it has not been archived.',
				allOf: [{ $ref: 'simple-user' }],
			},
		},
	}),
	'label-search-result-item': () => ({
		type: 'object',
		description: 'Label Search Result Item',
		required: [
			'id',
			'node_id',
			'url',
			'name',
			'color',
			'default',
			'description',
			'archived_at',
			'archived_by',
			'score',
		],
		properties: {
			id: { type: 'integer' },
			node_id: { type: 'string' },
			url: { type: 'string', format: 'uri' },
			name: { type: 'string' },
			color: { type: 'string' },
			default: { type: 'boolean' },
			description: { type: 'string', nullable: true },
			archived_at: {
				type: 'string',
				format: 'date-time',
				nullable: true,
				description:
					'Timestamp indicating when the label was archived, or `null` if it has not been archived.',
			},
			archived_by: {
				nullable: true,
				description:
					'The user who archived the label, or `null` if it has not been archived.',
				allOf: [{ $ref: 'simple-user' }],
			},
			score: { type: 'number' },
			text_matches: { $ref: 'search-result-text-matches' },
		},
	}),
	'labeled-issue-event': () => ({
		type: 'object',
		description: 'Labeled Issue Event',
		required: [
			'label',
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
			label: {
				type: 'object',
				required: ['name', 'color'],
				properties: { name: { type: 'string' }, color: { type: 'string' } },
			},
			intent: { $ref: 'nullable-issue-event-intent' },
		},
	}),
	language: () => ({
		type: 'object',
		description: 'Language',
		additionalProperties: { type: 'integer' },
	}),
	'ldap-dn': () => ({
		type: 'string',
		description:
			'The [distinguished name](https://www.ldap.com/ldap-dns-and-rdns) (DN) of the LDAP entry to map to a team.',
	}),
	license: () => ({
		type: 'object',
		description: 'License',
		required: [
			'key',
			'name',
			'url',
			'spdx_id',
			'node_id',
			'html_url',
			'description',
			'implementation',
			'permissions',
			'conditions',
			'limitations',
			'body',
			'featured',
		],
		properties: {
			key: { type: 'string' },
			name: { type: 'string' },
			spdx_id: { type: 'string', nullable: true },
			url: { type: 'string', format: 'uri', nullable: true },
			node_id: { type: 'string' },
			html_url: { type: 'string', format: 'uri' },
			description: { type: 'string' },
			implementation: { type: 'string' },
			permissions: { type: 'array', items: { type: 'string' } },
			conditions: { type: 'array', items: { type: 'string' } },
			limitations: { type: 'array', items: { type: 'string' } },
			body: { type: 'string' },
			featured: { type: 'boolean' },
		},
	}),
	'license-content': () => ({
		type: 'object',
		description: 'License Content',
		required: [
			'_links',
			'git_url',
			'html_url',
			'download_url',
			'name',
			'path',
			'sha',
			'size',
			'type',
			'url',
			'content',
			'encoding',
			'license',
		],
		properties: {
			name: { type: 'string' },
			path: { type: 'string' },
			sha: { type: 'string' },
			size: { type: 'integer' },
			url: { type: 'string', format: 'uri' },
			html_url: { type: 'string', format: 'uri', nullable: true },
			git_url: { type: 'string', format: 'uri', nullable: true },
			download_url: { type: 'string', format: 'uri', nullable: true },
			type: { type: 'string' },
			content: { type: 'string' },
			encoding: { type: 'string' },
			_links: {
				type: 'object',
				required: ['git', 'html', 'self'],
				properties: {
					git: { type: 'string', format: 'uri', nullable: true },
					html: { type: 'string', format: 'uri', nullable: true },
					self: { type: 'string', format: 'uri' },
				},
			},
			license: { $ref: 'nullable-license-simple' },
		},
	}),
	'license-simple': () => ({
		type: 'object',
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
	link: () => ({
		type: 'object',
		description: 'Hypermedia Link',
		required: ['href'],
		properties: { href: { type: 'string' } },
	}),
	'link-with-type': () => ({
		type: 'object',
		description: 'Hypermedia Link with Type',
		required: ['href', 'type'],
		properties: { href: { type: 'string' }, type: { type: 'string' } },
	}),
	'locked-issue-event': () => ({
		type: 'object',
		description: 'Locked Issue Event',
		required: [
			'lock_reason',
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
			lock_reason: { type: 'string', nullable: true },
		},
	}),
	manifest: () => ({
		type: 'object',
		required: ['name'],
		additionalProperties: false,
		properties: {
			name: { type: 'string', description: 'The name of the manifest.' },
			file: {
				type: 'object',
				additionalProperties: false,
				properties: {
					source_location: {
						type: 'string',
						description:
							'The path of the manifest file relative to the root of the Git repository.',
					},
				},
			},
			metadata: { $ref: 'metadata' },
			resolved: {
				type: 'object',
				description: 'A collection of resolved package dependencies.',
				additionalProperties: { $ref: 'dependency' },
			},
		},
	}),
	'marketplace-account': () => ({
		type: 'object',
		required: ['url', 'id', 'type', 'login'],
		properties: {
			url: { type: 'string', format: 'uri' },
			id: { type: 'integer' },
			type: { type: 'string' },
			node_id: { type: 'string' },
			login: { type: 'string' },
			email: { type: 'string', format: 'email', nullable: true },
			organization_billing_email: {
				type: 'string',
				format: 'email',
				nullable: true,
			},
		},
	}),
	'marketplace-listing-plan': () => ({
		type: 'object',
		description: 'Marketplace Listing Plan',
		required: [
			'url',
			'accounts_url',
			'id',
			'number',
			'name',
			'description',
			'has_free_trial',
			'price_model',
			'unit_name',
			'monthly_price_in_cents',
			'state',
			'yearly_price_in_cents',
			'bullets',
		],
		properties: {
			url: { type: 'string', format: 'uri' },
			accounts_url: { type: 'string', format: 'uri' },
			id: { type: 'integer' },
			number: { type: 'integer' },
			name: { type: 'string' },
			description: { type: 'string' },
			monthly_price_in_cents: { type: 'integer' },
			yearly_price_in_cents: { type: 'integer' },
			price_model: { type: 'string', enum: ['FREE', 'FLAT_RATE', 'PER_UNIT'] },
			has_free_trial: { type: 'boolean' },
			unit_name: { type: 'string', nullable: true },
			state: { type: 'string' },
			bullets: { type: 'array', items: { type: 'string' } },
		},
	}),
	'marketplace-purchase': () => ({
		type: 'object',
		description: 'Marketplace Purchase',
		required: ['url', 'id', 'type', 'login', 'marketplace_purchase'],
		properties: {
			url: { type: 'string' },
			type: { type: 'string' },
			id: { type: 'integer' },
			login: { type: 'string' },
			organization_billing_email: { type: 'string' },
			email: { type: 'string', nullable: true },
			marketplace_pending_change: {
				type: 'object',
				nullable: true,
				properties: {
					is_installed: { type: 'boolean' },
					effective_date: { type: 'string' },
					unit_count: { type: 'integer', nullable: true },
					id: { type: 'integer' },
					plan: { $ref: 'marketplace-listing-plan' },
				},
			},
			marketplace_purchase: {
				type: 'object',
				properties: {
					billing_cycle: { type: 'string' },
					next_billing_date: { type: 'string', nullable: true },
					is_installed: { type: 'boolean' },
					unit_count: { type: 'integer', nullable: true },
					on_free_trial: { type: 'boolean' },
					free_trial_ends_on: { type: 'string', nullable: true },
					updated_at: { type: 'string' },
					plan: { $ref: 'marketplace-listing-plan' },
				},
			},
		},
	}),
};
