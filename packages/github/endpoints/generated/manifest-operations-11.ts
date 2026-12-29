// Generated from github/rest-api-description@cc4c0f2eadf3 (2022-11-28). Run the GitHub generator to update.
// Entries are GithubOperation values; manifest.ts reads them.
export const operationData11: Record<string, () => unknown> = {
	'pullRequests.listReviewComments': () => ({
		id: 'pullRequests.listReviewComments',
		method: 'GET',
		path: '/repos/{owner}/{repo}/pulls/{pull_number}/comments',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['pull_number', 'path', 'pull_number'],
			['sort', 'query', 'sort'],
			['direction', 'query', 'direction'],
			['since', 'query', 'since'],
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
				sort: {
					type: 'string',
					enum: ['created', 'updated'],
					description: 'The property to sort the results by.',
				},
				direction: {
					type: 'string',
					enum: ['asc', 'desc'],
					description:
						'The direction to sort results. Ignored without `sort` parameter.',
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
			required: ['owner', 'pull_number', 'repo'],
		},
		output: { type: 'array', items: { $ref: 'pull-request-review-comment' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'pullRequests.listReviewCommentsForRepo': () => ({
		id: 'pullRequests.listReviewCommentsForRepo',
		method: 'GET',
		path: '/repos/{owner}/{repo}/pulls/comments',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['sort', 'query', 'sort'],
			['direction', 'query', 'direction'],
			['since', 'query', 'since'],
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
				sort: { type: 'string', enum: ['created', 'updated', 'created_at'] },
				direction: {
					type: 'string',
					enum: ['asc', 'desc'],
					description:
						'The direction to sort results. Ignored without `sort` parameter.',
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
			required: ['owner', 'repo'],
		},
		output: { type: 'array', items: { $ref: 'pull-request-review-comment' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'pullRequests.merge': () => ({
		id: 'pullRequests.merge',
		method: 'PUT',
		path: '/repos/{owner}/{repo}/pulls/{pull_number}/merge',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['pull_number', 'path', 'pull_number'],
			['commit_title', 'body', 'commit_title'],
			['commit_message', 'body', 'commit_message'],
			['sha', 'body', 'sha'],
			['merge_method', 'body', 'merge_method'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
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
				commit_title: {
					type: 'string',
					description: 'Title for the automatic commit message.',
				},
				commit_message: {
					type: 'string',
					description: 'Extra detail to append to automatic commit message.',
				},
				sha: {
					type: 'string',
					description: 'SHA that pull request head must match to allow merge.',
				},
				merge_method: {
					type: 'string',
					description: 'The merge method to use.',
					enum: ['merge', 'squash', 'rebase'],
				},
			},
			required: ['owner', 'pull_number', 'repo'],
		},
		output: { $ref: 'pull-request-merge-result' },
		empty: false,
		bodyAlternatives: [],
	}),
	'pullRequests.mergeAsync': () => ({
		id: 'pullRequests.mergeAsync',
		method: 'PUT',
		path: '/repos/{owner}/{repo}/pulls/{pull_number}/merge-async',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['pull_number', 'path', 'pull_number'],
			['commit_title', 'body', 'commit_title'],
			['commit_message', 'body', 'commit_message'],
			['sha', 'body', 'sha'],
			['merge_method', 'body', 'merge_method'],
			['merge_action', 'body', 'merge_action'],
			['bypass_rules', 'body', 'bypass_rules'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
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
				commit_title: {
					type: 'string',
					description:
						'Title for the automatic commit message. Only supported for direct merges.',
				},
				commit_message: {
					type: 'string',
					description:
						'Extra detail to append to automatic commit message. Only supported for direct merges.',
				},
				sha: {
					type: 'string',
					description:
						'SHA that pull request head must match to allow merge. If not provided, the current head of the PR at the time of the request will be used; if the PR is pushed in between the merge being requested and being executed, the merge will be cancelled.',
				},
				merge_method: {
					type: 'string',
					description:
						'The merge method to use for a direct merge. Only supported for direct merges.',
					enum: ['merge', 'squash', 'rebase'],
				},
				merge_action: {
					type: 'string',
					description:
						'The action that will be taken to merge the pull request. `direct_merge` merges the pull request directly without using a merge queue; `merge_queue` adds the pull request to a merge queue; `default` uses a merge queue if one is configured for the target branch, or merges directly otherwise. If omitted, defaults to `default`.',
					enum: ['default', 'direct_merge', 'merge_queue'],
				},
				bypass_rules: {
					type: 'boolean',
					description:
						'Whether to bypass repository rules that the authenticated actor is permitted to bypass.',
				},
			},
			required: ['owner', 'pull_number', 'repo'],
		},
		output: { $ref: 'pull-request-merge-async-result' },
		empty: false,
		bodyAlternatives: [],
	}),
	'pullRequests.removeRequestedReviewers': () => ({
		id: 'pullRequests.removeRequestedReviewers',
		method: 'DELETE',
		path: '/repos/{owner}/{repo}/pulls/{pull_number}/requested_reviewers',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['pull_number', 'path', 'pull_number'],
			['reviewers', 'body', 'reviewers'],
			['team_reviewers', 'body', 'team_reviewers'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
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
				reviewers: {
					type: 'array',
					description: 'An array of user `login`s that will be removed.',
					items: { type: 'string' },
				},
				team_reviewers: {
					type: 'array',
					description: 'An array of team `slug`s that will be removed.',
					items: { type: 'string' },
				},
			},
			required: ['owner', 'pull_number', 'repo', 'reviewers'],
		},
		output: { $ref: 'pull-request-simple' },
		empty: false,
		bodyAlternatives: [],
	}),
	'pullRequests.requestCopilotCodeReview': () => ({
		id: 'pullRequests.requestCopilotCodeReview',
		method: 'POST',
		path: '/repos/{owner}/{repo}/pulls/{pull_number}/copilot-code-review',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['pull_number', 'path', 'pull_number'],
			['review_effort', 'body', 'review_effort'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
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
				review_effort: {
					type: 'string',
					description:
						'The effort level to use for the Copilot code review. Omit to use the default effort level. Only effort levels available for the repository and actor are accepted. For more information, see [Review effort level](https://docs.github.com/copilot/concepts/agent-capabilities/agent-powered-workflows-and-operations/code-review#review-effort-level).',
				},
			},
			required: ['owner', 'pull_number', 'repo'],
		},
		output: { $ref: 'copilot-code-review-request' },
		empty: false,
		bodyAlternatives: [],
	}),
	'pullRequests.requestReviewers': () => ({
		id: 'pullRequests.requestReviewers',
		method: 'POST',
		path: '/repos/{owner}/{repo}/pulls/{pull_number}/requested_reviewers',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['pull_number', 'path', 'pull_number'],
			['reviewers', 'body', 'reviewers'],
			['team_reviewers', 'body', 'team_reviewers'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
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
				reviewers: {
					type: 'array',
					description: 'An array of user `login`s that will be requested.',
					items: { type: 'string' },
				},
				team_reviewers: {
					type: 'array',
					description: 'An array of team `slug`s that will be requested.',
					items: { type: 'string' },
				},
			},
			required: ['owner', 'pull_number', 'repo'],
		},
		output: { $ref: 'pull-request-simple' },
		empty: false,
		bodyAlternatives: [['reviewers'], ['team_reviewers']],
	}),
	'pullRequests.rerequestReviewers': () => ({
		id: 'pullRequests.rerequestReviewers',
		method: 'POST',
		path: '/repos/{owner}/{repo}/pulls/{pull_number}/requested_reviewers/rerequest',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['pull_number', 'path', 'pull_number'],
			['reviewers', 'body', 'reviewers'],
			['team_reviewers', 'body', 'team_reviewers'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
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
				reviewers: {
					type: 'array',
					description:
						'An array of user `login`s whose reviews will be rerequested.',
					items: { type: 'string' },
				},
				team_reviewers: {
					type: 'array',
					description:
						'An array of team `slug`s whose reviews will be rerequested.',
					items: { type: 'string' },
				},
			},
			required: ['owner', 'pull_number', 'repo'],
		},
		output: { $ref: 'pull-request-simple' },
		empty: false,
		bodyAlternatives: [['reviewers'], ['team_reviewers']],
	}),
	'pullRequests.submitReview': () => ({
		id: 'pullRequests.submitReview',
		method: 'POST',
		path: '/repos/{owner}/{repo}/pulls/{pull_number}/reviews/{review_id}/events',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['pull_number', 'path', 'pull_number'],
			['review_id', 'path', 'review_id'],
			['body', 'body', 'body'],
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
				body: {
					type: 'string',
					description: 'The body text of the pull request review',
				},
				event: {
					type: 'string',
					description:
						'The review action you want to perform. The review actions include: `APPROVE`, `REQUEST_CHANGES`, or `COMMENT`. When you leave this blank, the API returns _HTTP 422 (Unrecognizable entity)_ and sets the review action state to `PENDING`, which means you will need to re-submit the pull request review using a review action.',
					enum: ['APPROVE', 'REQUEST_CHANGES', 'COMMENT'],
				},
			},
			required: ['event', 'owner', 'pull_number', 'repo', 'review_id'],
		},
		output: { $ref: 'pull-request-review' },
		empty: false,
		bodyAlternatives: [],
	}),
	'pullRequests.update': () => ({
		id: 'pullRequests.update',
		method: 'PATCH',
		path: '/repos/{owner}/{repo}/pulls/{pull_number}',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['pull_number', 'path', 'pull_number'],
			['title', 'body', 'title'],
			['body', 'body', 'body'],
			['state', 'body', 'state'],
			['base', 'body', 'base'],
			['maintainer_can_modify', 'body', 'maintainer_can_modify'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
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
				title: {
					type: 'string',
					description: 'The title of the pull request.',
				},
				body: {
					type: 'string',
					description: 'The contents of the pull request.',
				},
				state: {
					type: 'string',
					description: 'State of this Pull Request. Either `open` or `closed`.',
					enum: ['open', 'closed'],
				},
				base: {
					type: 'string',
					description:
						'The name of the branch you want your changes pulled into. This should be an existing branch on the current repository. You cannot update the base branch on a pull request to point to another repository.',
				},
				maintainer_can_modify: {
					type: 'boolean',
					description:
						'Indicates whether [maintainers can modify](https://docs.github.com/articles/allowing-changes-to-a-pull-request-branch-created-from-a-fork/) the pull request.',
				},
			},
			required: ['owner', 'pull_number', 'repo'],
		},
		output: { $ref: 'pull-request' },
		empty: false,
		bodyAlternatives: [],
	}),
	'pullRequests.updateBranch': () => ({
		id: 'pullRequests.updateBranch',
		method: 'PUT',
		path: '/repos/{owner}/{repo}/pulls/{pull_number}/update-branch',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['pull_number', 'path', 'pull_number'],
			['expected_head_sha', 'body', 'expected_head_sha'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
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
				expected_head_sha: {
					type: 'string',
					description:
						"The expected SHA of the pull request's HEAD ref. This is the most recent commit on the pull request's branch. If the expected SHA does not match the pull request's HEAD, you will receive a `422 Unprocessable Entity` status. You can use the \"[List commits](https://docs.github.com/rest/commits/commits#list-commits)\" endpoint to find the most recent commit SHA. Default: SHA of the pull request's current HEAD ref.",
				},
			},
			required: ['owner', 'pull_number', 'repo'],
		},
		output: {
			type: 'object',
			properties: { message: { type: 'string' }, url: { type: 'string' } },
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'pullRequests.updateReview': () => ({
		id: 'pullRequests.updateReview',
		method: 'PUT',
		path: '/repos/{owner}/{repo}/pulls/{pull_number}/reviews/{review_id}',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['pull_number', 'path', 'pull_number'],
			['review_id', 'path', 'review_id'],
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
				review_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the review.',
				},
				body: {
					type: 'string',
					description: 'The body text of the pull request review.',
				},
			},
			required: ['body', 'owner', 'pull_number', 'repo', 'review_id'],
		},
		output: { $ref: 'pull-request-review' },
		empty: false,
		bodyAlternatives: [],
	}),
	'pullRequests.updateReviewComment': () => ({
		id: 'pullRequests.updateReviewComment',
		method: 'PATCH',
		path: '/repos/{owner}/{repo}/pulls/comments/{comment_id}',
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
				body: {
					type: 'string',
					description: 'The text of the reply to the review comment.',
				},
			},
			required: ['body', 'comment_id', 'owner', 'repo'],
		},
		output: { $ref: 'pull-request-review-comment' },
		empty: false,
		bodyAlternatives: [],
	}),
	'rateLimit.get': () => ({
		id: 'rateLimit.get',
		method: 'GET',
		path: '/rate_limit',
		request: 'none',
		response: 'json',
		fields: [],
		input: { type: 'object', properties: {}, required: [] },
		output: { $ref: 'rate-limit-overview' },
		empty: false,
		bodyAlternatives: [],
	}),
	'reactions.createForCommitComment': () => ({
		id: 'reactions.createForCommitComment',
		method: 'POST',
		path: '/repos/{owner}/{repo}/comments/{comment_id}/reactions',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['comment_id', 'path', 'comment_id'],
			['content', 'body', 'content'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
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
				content: {
					type: 'string',
					description:
						'The [reaction type](https://docs.github.com/rest/reactions/reactions#about-reactions) to add to the commit comment.',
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
			},
			required: ['comment_id', 'content', 'owner', 'repo'],
		},
		output: { $ref: 'reaction' },
		empty: false,
		bodyAlternatives: [],
	}),
	'reactions.createForIssue': () => ({
		id: 'reactions.createForIssue',
		method: 'POST',
		path: '/repos/{owner}/{repo}/issues/{issue_number}/reactions',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['issue_number', 'path', 'issue_number'],
			['content', 'body', 'content'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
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
				content: {
					type: 'string',
					description:
						'The [reaction type](https://docs.github.com/rest/reactions/reactions#about-reactions) to add to the issue.',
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
			},
			required: ['content', 'issue_number', 'owner', 'repo'],
		},
		output: { $ref: 'reaction' },
		empty: false,
		bodyAlternatives: [],
	}),
	'reactions.createForIssueComment': () => ({
		id: 'reactions.createForIssueComment',
		method: 'POST',
		path: '/repos/{owner}/{repo}/issues/comments/{comment_id}/reactions',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['comment_id', 'path', 'comment_id'],
			['content', 'body', 'content'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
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
				content: {
					type: 'string',
					description:
						'The [reaction type](https://docs.github.com/rest/reactions/reactions#about-reactions) to add to the issue comment.',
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
			},
			required: ['comment_id', 'content', 'owner', 'repo'],
		},
		output: { $ref: 'reaction' },
		empty: false,
		bodyAlternatives: [],
	}),
	'reactions.createForPullRequestReviewComment': () => ({
		id: 'reactions.createForPullRequestReviewComment',
		method: 'POST',
		path: '/repos/{owner}/{repo}/pulls/comments/{comment_id}/reactions',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['comment_id', 'path', 'comment_id'],
			['content', 'body', 'content'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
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
				content: {
					type: 'string',
					description:
						'The [reaction type](https://docs.github.com/rest/reactions/reactions#about-reactions) to add to the pull request review comment.',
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
			},
			required: ['comment_id', 'content', 'owner', 'repo'],
		},
		output: { $ref: 'reaction' },
		empty: false,
		bodyAlternatives: [],
	}),
	'reactions.createForRelease': () => ({
		id: 'reactions.createForRelease',
		method: 'POST',
		path: '/repos/{owner}/{repo}/releases/{release_id}/reactions',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['release_id', 'path', 'release_id'],
			['content', 'body', 'content'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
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
				content: {
					type: 'string',
					description:
						'The [reaction type](https://docs.github.com/rest/reactions/reactions#about-reactions) to add to the release.',
					enum: ['+1', 'laugh', 'heart', 'hooray', 'rocket', 'eyes'],
				},
			},
			required: ['content', 'owner', 'release_id', 'repo'],
		},
		output: { $ref: 'reaction' },
		empty: false,
		bodyAlternatives: [],
	}),
	'reactions.deleteForCommitComment': () => ({
		id: 'reactions.deleteForCommitComment',
		method: 'DELETE',
		path: '/repos/{owner}/{repo}/comments/{comment_id}/reactions/{reaction_id}',
		request: 'none',
		response: 'empty',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['comment_id', 'path', 'comment_id'],
			['reaction_id', 'path', 'reaction_id'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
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
				reaction_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the reaction.',
				},
			},
			required: ['comment_id', 'owner', 'reaction_id', 'repo'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'reactions.deleteForIssue': () => ({
		id: 'reactions.deleteForIssue',
		method: 'DELETE',
		path: '/repos/{owner}/{repo}/issues/{issue_number}/reactions/{reaction_id}',
		request: 'none',
		response: 'empty',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['issue_number', 'path', 'issue_number'],
			['reaction_id', 'path', 'reaction_id'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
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
				reaction_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the reaction.',
				},
			},
			required: ['issue_number', 'owner', 'reaction_id', 'repo'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'reactions.deleteForIssueComment': () => ({
		id: 'reactions.deleteForIssueComment',
		method: 'DELETE',
		path: '/repos/{owner}/{repo}/issues/comments/{comment_id}/reactions/{reaction_id}',
		request: 'none',
		response: 'empty',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['comment_id', 'path', 'comment_id'],
			['reaction_id', 'path', 'reaction_id'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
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
				reaction_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the reaction.',
				},
			},
			required: ['comment_id', 'owner', 'reaction_id', 'repo'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'reactions.deleteForPullRequestComment': () => ({
		id: 'reactions.deleteForPullRequestComment',
		method: 'DELETE',
		path: '/repos/{owner}/{repo}/pulls/comments/{comment_id}/reactions/{reaction_id}',
		request: 'none',
		response: 'empty',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['comment_id', 'path', 'comment_id'],
			['reaction_id', 'path', 'reaction_id'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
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
				reaction_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the reaction.',
				},
			},
			required: ['comment_id', 'owner', 'reaction_id', 'repo'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'reactions.deleteForRelease': () => ({
		id: 'reactions.deleteForRelease',
		method: 'DELETE',
		path: '/repos/{owner}/{repo}/releases/{release_id}/reactions/{reaction_id}',
		request: 'none',
		response: 'empty',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['release_id', 'path', 'release_id'],
			['reaction_id', 'path', 'reaction_id'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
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
				reaction_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the reaction.',
				},
			},
			required: ['owner', 'reaction_id', 'release_id', 'repo'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'reactions.listForCommitComment': () => ({
		id: 'reactions.listForCommitComment',
		method: 'GET',
		path: '/repos/{owner}/{repo}/comments/{comment_id}/reactions',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['comment_id', 'path', 'comment_id'],
			['content', 'query', 'content'],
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
				comment_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the comment.',
				},
				content: {
					type: 'string',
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
					description:
						'Returns a single [reaction type](https://docs.github.com/rest/reactions/reactions#about-reactions). Omit this parameter to list all reactions to a commit comment.',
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
			required: ['comment_id', 'owner', 'repo'],
		},
		output: { type: 'array', items: { $ref: 'reaction' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'reactions.listForIssue': () => ({
		id: 'reactions.listForIssue',
		method: 'GET',
		path: '/repos/{owner}/{repo}/issues/{issue_number}/reactions',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['issue_number', 'path', 'issue_number'],
			['content', 'query', 'content'],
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
				content: {
					type: 'string',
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
					description:
						'Returns a single [reaction type](https://docs.github.com/rest/reactions/reactions#about-reactions). Omit this parameter to list all reactions to an issue.',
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
		output: { type: 'array', items: { $ref: 'reaction' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'reactions.listForIssueComment': () => ({
		id: 'reactions.listForIssueComment',
		method: 'GET',
		path: '/repos/{owner}/{repo}/issues/comments/{comment_id}/reactions',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['comment_id', 'path', 'comment_id'],
			['content', 'query', 'content'],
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
				comment_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the comment.',
				},
				content: {
					type: 'string',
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
					description:
						'Returns a single [reaction type](https://docs.github.com/rest/reactions/reactions#about-reactions). Omit this parameter to list all reactions to an issue comment.',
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
			required: ['comment_id', 'owner', 'repo'],
		},
		output: { type: 'array', items: { $ref: 'reaction' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'reactions.listForPullRequestReviewComment': () => ({
		id: 'reactions.listForPullRequestReviewComment',
		method: 'GET',
		path: '/repos/{owner}/{repo}/pulls/comments/{comment_id}/reactions',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['comment_id', 'path', 'comment_id'],
			['content', 'query', 'content'],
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
				comment_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the comment.',
				},
				content: {
					type: 'string',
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
					description:
						'Returns a single [reaction type](https://docs.github.com/rest/reactions/reactions#about-reactions). Omit this parameter to list all reactions to a pull request review comment.',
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
			required: ['comment_id', 'owner', 'repo'],
		},
		output: { type: 'array', items: { $ref: 'reaction' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'reactions.listForRelease': () => ({
		id: 'reactions.listForRelease',
		method: 'GET',
		path: '/repos/{owner}/{repo}/releases/{release_id}/reactions',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['release_id', 'path', 'release_id'],
			['content', 'query', 'content'],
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
				content: {
					type: 'string',
					enum: ['+1', 'laugh', 'heart', 'hooray', 'rocket', 'eyes'],
					description:
						'Returns a single [reaction type](https://docs.github.com/rest/reactions/reactions#about-reactions). Omit this parameter to list all reactions to a release.',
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
		output: { type: 'array', items: { $ref: 'reaction' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.acceptInvitationForAuthenticatedUser': () => ({
		id: 'repositories.acceptInvitationForAuthenticatedUser',
		method: 'PATCH',
		path: '/user/repository_invitations/{invitation_id}',
		request: 'none',
		response: 'empty',
		fields: [['invitation_id', 'path', 'invitation_id']],
		input: {
			type: 'object',
			properties: {
				invitation_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the invitation.',
				},
			},
			required: ['invitation_id'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'repositories.addAppAccessRestrictions': () => ({
		id: 'repositories.addAppAccessRestrictions',
		method: 'POST',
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
	'repositories.addCollaborator': () => ({
		id: 'repositories.addCollaborator',
		method: 'PUT',
		path: '/repos/{owner}/{repo}/collaborators/{username}',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['username', 'path', 'username'],
			['permission', 'body', 'permission'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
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
				permission: {
					type: 'string',
					description:
						'The permission to grant the collaborator. **Only valid on organization-owned repositories.** We accept the following permissions to be set: `pull`, `triage`, `moderate`, `push`, `maintain`, `admin` and you can also specify a custom repository role name, if the owning organization has defined any.',
				},
			},
			required: ['owner', 'repo', 'username'],
		},
		output: { $ref: 'repository-invitation' },
		empty: true,
		bodyAlternatives: [],
	}),
	'repositories.addStatusCheckContexts': () => ({
		id: 'repositories.addStatusCheckContexts',
		method: 'POST',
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
	'repositories.addTeamAccessRestrictions': () => ({
		id: 'repositories.addTeamAccessRestrictions',
		method: 'POST',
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
	'repositories.addUserAccessRestrictions': () => ({
		id: 'repositories.addUserAccessRestrictions',
		method: 'POST',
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
	'repositories.cancelPagesDeployment': () => ({
		id: 'repositories.cancelPagesDeployment',
		method: 'POST',
		path: '/repos/{owner}/{repo}/pages/deployments/{pages_deployment_id}/cancel',
		request: 'none',
		response: 'empty',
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
		empty: true,
		bodyAlternatives: [],
	}),
	'repositories.checkAutomatedSecurityFixes': () => ({
		id: 'repositories.checkAutomatedSecurityFixes',
		method: 'GET',
		path: '/repos/{owner}/{repo}/automated-security-fixes',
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
		output: { $ref: 'check-automated-security-fixes' },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.checkCollaborator': () => ({
		id: 'repositories.checkCollaborator',
		method: 'GET',
		path: '/repos/{owner}/{repo}/collaborators/{username}',
		request: 'none',
		response: 'boolean',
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
	'repositories.checkImmutableReleases': () => ({
		id: 'repositories.checkImmutableReleases',
		method: 'GET',
		path: '/repos/{owner}/{repo}/immutable-releases',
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
		output: { $ref: 'check-immutable-releases' },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.checkPrivateVulnerabilityReporting': () => ({
		id: 'repositories.checkPrivateVulnerabilityReporting',
		method: 'GET',
		path: '/repos/{owner}/{repo}/private-vulnerability-reporting',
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
			required: ['enabled'],
			properties: {
				enabled: {
					type: 'boolean',
					description:
						'Whether or not private vulnerability reporting is enabled for the repository.',
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.checkVulnerabilityAlerts': () => ({
		id: 'repositories.checkVulnerabilityAlerts',
		method: 'GET',
		path: '/repos/{owner}/{repo}/vulnerability-alerts',
		request: 'none',
		response: 'boolean',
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
	'repositories.codeownersErrors': () => ({
		id: 'repositories.codeownersErrors',
		method: 'GET',
		path: '/repos/{owner}/{repo}/codeowners/errors',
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
						"A branch, tag or commit name used to determine which version of the CODEOWNERS file to use. Default: the repository's default branch (e.g. `main`)",
				},
			},
			required: ['owner', 'repo'],
		},
		output: { $ref: 'codeowners-errors' },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.compareCommits': () => ({
		id: 'repositories.compareCommits',
		method: 'GET',
		path: '/repos/{owner}/{repo}/compare/{basehead}',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['page', 'query', 'page'],
			['per_page', 'query', 'per_page'],
			['basehead', 'path', 'basehead'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository without the `.git` extension. The name is not case sensitive.',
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
				basehead: {
					type: 'string',
					description:
						'The base branch and head branch to compare. This parameter expects the format `BASE...HEAD`. Both must be branch names in `repo`. To compare with a branch that exists in a different repository in the same network as `repo`, the `basehead` parameter expects the format `USERNAME:BASE...USERNAME:HEAD`.',
				},
			},
			required: ['basehead', 'owner', 'repo'],
		},
		output: { $ref: 'commit-comparison' },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.createAttestation': () => ({
		id: 'repositories.createAttestation',
		method: 'POST',
		path: '/repos/{owner}/{repo}/attestations',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['bundle', 'body', 'bundle'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository without the `.git` extension. The name is not case sensitive.',
				},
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
			},
			required: ['bundle', 'owner', 'repo'],
		},
		output: {
			type: 'object',
			properties: {
				id: { type: 'integer', description: 'The ID of the attestation.' },
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.createAutolink': () => ({
		id: 'repositories.createAutolink',
		method: 'POST',
		path: '/repos/{owner}/{repo}/autolinks',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['key_prefix', 'body', 'key_prefix'],
			['url_template', 'body', 'url_template'],
			['is_alphanumeric', 'body', 'is_alphanumeric'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository without the `.git` extension. The name is not case sensitive.',
				},
				key_prefix: {
					type: 'string',
					description:
						'This prefix appended by certain characters will generate a link any time it is found in an issue, pull request, or commit.',
				},
				url_template: {
					type: 'string',
					description:
						'The URL must contain `` for the reference number. `` matches different characters depending on the value of `is_alphanumeric`.',
				},
				is_alphanumeric: {
					type: 'boolean',
					description:
						'Whether this autolink reference matches alphanumeric characters. If true, the `` parameter of the `url_template` matches alphanumeric characters `A-Z` (case insensitive), `0-9`, and `-`. If false, this autolink reference only matches numeric characters.',
				},
			},
			required: ['key_prefix', 'owner', 'repo', 'url_template'],
		},
		output: { $ref: 'autolink' },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.createCommitComment': () => ({
		id: 'repositories.createCommitComment',
		method: 'POST',
		path: '/repos/{owner}/{repo}/commits/{commit_sha}/comments',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['commit_sha', 'path', 'commit_sha'],
			['body', 'body', 'body'],
			['path', 'body', 'path'],
			['position', 'body', 'position'],
			['line', 'body', 'line'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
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
				body: { type: 'string', description: 'The contents of the comment.' },
				path: {
					type: 'string',
					description: 'Relative path of the file to comment on.',
				},
				position: {
					type: 'integer',
					description: 'Line index in the diff to comment on.',
				},
				line: {
					type: 'integer',
					description:
						'**Closing down notice**. Use **position** parameter instead. Line number in the file to comment on.',
				},
			},
			required: ['body', 'commit_sha', 'owner', 'repo'],
		},
		output: { $ref: 'commit-comment' },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.createCommitSignatureProtection': () => ({
		id: 'repositories.createCommitSignatureProtection',
		method: 'POST',
		path: '/repos/{owner}/{repo}/branches/{branch}/protection/required_signatures',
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
	'repositories.createCommitStatus': () => ({
		id: 'repositories.createCommitStatus',
		method: 'POST',
		path: '/repos/{owner}/{repo}/statuses/{sha}',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['sha', 'path', 'sha'],
			['state', 'body', 'state'],
			['target_url', 'body', 'target_url'],
			['description', 'body', 'description'],
			['context', 'body', 'context'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository without the `.git` extension. The name is not case sensitive.',
				},
				sha: { type: 'string' },
				state: {
					type: 'string',
					description: 'The state of the status.',
					enum: ['error', 'failure', 'pending', 'success'],
				},
				target_url: {
					type: 'string',
					nullable: true,
					description:
						'The target URL to associate with this status. This URL will be linked from the GitHub UI to allow users to easily see the source of the status. For example, if your continuous integration system is posting build status, you would want to provide the deep link for the build output for this specific SHA: `http://ci.example.com/user/repo/build/sha`',
				},
				description: {
					type: 'string',
					nullable: true,
					description: 'A short description of the status.',
				},
				context: {
					type: 'string',
					description:
						'A string label to differentiate this status from the status of other systems. This field is case-insensitive.',
				},
			},
			required: ['owner', 'repo', 'sha', 'state'],
		},
		output: { $ref: 'status' },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.createDeployKey': () => ({
		id: 'repositories.createDeployKey',
		method: 'POST',
		path: '/repos/{owner}/{repo}/keys',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['title', 'body', 'title'],
			['key', 'body', 'key'],
			['read_only', 'body', 'read_only'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository without the `.git` extension. The name is not case sensitive.',
				},
				title: { type: 'string', description: 'A name for the key.' },
				key: { type: 'string', description: 'The contents of the key.' },
				read_only: {
					type: 'boolean',
					description:
						'If `true`, the key will only be able to read repository contents. Otherwise, the key will be able to read and write. Deploy keys with write access can perform the same actions as an organization member with admin access, or a collaborator on a personal repository. For more information, see "[Repository permission levels for an organization](https://docs.github.com/articles/repository-permission-levels-for-an-organization/)" and "[Permission levels for a user account repository](https://docs.github.com/articles/permission-levels-for-a-user-account-repository/)."',
				},
			},
			required: ['key', 'owner', 'repo'],
		},
		output: { $ref: 'deploy-key' },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.createDeployment': () => ({
		id: 'repositories.createDeployment',
		method: 'POST',
		path: '/repos/{owner}/{repo}/deployments',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['ref', 'body', 'ref'],
			['task', 'body', 'task'],
			['auto_merge', 'body', 'auto_merge'],
			['required_contexts', 'body', 'required_contexts'],
			['payload', 'body', 'payload'],
			['environment', 'body', 'environment'],
			['description', 'body', 'description'],
			['transient_environment', 'body', 'transient_environment'],
			['production_environment', 'body', 'production_environment'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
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
					description: 'The ref to deploy. This can be a branch, tag, or SHA.',
				},
				task: {
					type: 'string',
					description:
						'Specifies a task to execute (e.g., `deploy` or `deploy:migrations`).',
				},
				auto_merge: {
					type: 'boolean',
					description:
						"Attempts to automatically merge the default branch into the requested ref, if it's behind the default branch.",
				},
				required_contexts: {
					type: 'array',
					description:
						'The [status](https://docs.github.com/rest/commits/statuses) contexts to verify against commit status checks. If you omit this parameter, GitHub verifies all unique contexts before creating a deployment. To bypass checking entirely, pass an empty array. Defaults to all unique contexts.',
					items: { type: 'string' },
				},
				payload: {
					oneOf: [
						{ type: 'object', additionalProperties: true },
						{
							type: 'string',
							description:
								'JSON payload with extra information about the deployment.',
						},
					],
				},
				environment: {
					type: 'string',
					description:
						'Name for the target deployment environment (e.g., `production`, `staging`, `qa`).',
				},
				description: {
					type: 'string',
					nullable: true,
					description: 'Short description of the deployment.',
				},
				transient_environment: {
					type: 'boolean',
					description:
						'Specifies if the given environment is specific to the deployment and will no longer exist at some point in the future. Default: `false`',
				},
				production_environment: {
					type: 'boolean',
					description:
						'Specifies if the given environment is one that end-users directly interact with. Default: `true` when `environment` is `production` and `false` otherwise.',
				},
			},
			required: ['owner', 'ref', 'repo'],
		},
		output: {
			anyOf: [
				{ $ref: 'deployment' },
				{ type: 'object', properties: { message: { type: 'string' } } },
			],
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.createDeploymentBranchPolicy': () => ({
		id: 'repositories.createDeploymentBranchPolicy',
		method: 'POST',
		path: '/repos/{owner}/{repo}/environments/{environment_name}/deployment-branch-policies',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['environment_name', 'path', 'environment_name'],
			['name', 'body', 'name'],
			['type', 'body', 'type'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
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
				name: {
					type: 'string',
					description:
						'The name pattern that branches or tags must match in order to deploy to the environment. Wildcard characters will not match `/`. For example, to match branches that begin with `release/` and contain an additional single slash, use `release/*/*`. For more information about pattern matching syntax, see the [Ruby File.fnmatch documentation](https://ruby-doc.org/core-2.5.1/File.html#method-c-fnmatch).',
				},
				type: {
					type: 'string',
					description: 'Whether this rule targets a branch or tag',
					enum: ['branch', 'tag'],
				},
			},
			required: ['environment_name', 'name', 'owner', 'repo'],
		},
		output: { $ref: 'deployment-branch-policy' },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.createDeploymentProtectionRule': () => ({
		id: 'repositories.createDeploymentProtectionRule',
		method: 'POST',
		path: '/repos/{owner}/{repo}/environments/{environment_name}/deployment_protection_rules',
		request: 'json',
		response: 'json',
		fields: [
			['environment_name', 'path', 'environment_name'],
			['repo', 'path', 'repo'],
			['owner', 'path', 'owner'],
			['integration_id', 'body', 'integration_id'],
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
				integration_id: {
					type: 'integer',
					description:
						'The ID of the custom app that will be enabled on the environment.',
				},
			},
			required: ['environment_name', 'owner', 'repo'],
		},
		output: { $ref: 'deployment-protection-rule' },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.createDeploymentStatus': () => ({
		id: 'repositories.createDeploymentStatus',
		method: 'POST',
		path: '/repos/{owner}/{repo}/deployments/{deployment_id}/statuses',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['deployment_id', 'path', 'deployment_id'],
			['state', 'body', 'state'],
			['target_url', 'body', 'target_url'],
			['log_url', 'body', 'log_url'],
			['description', 'body', 'description'],
			['environment', 'body', 'environment'],
			['environment_url', 'body', 'environment_url'],
			['auto_inactive', 'body', 'auto_inactive'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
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
				state: {
					type: 'string',
					description:
						'The state of the status. When you set a transient deployment to `inactive`, the deployment will be shown as `destroyed` in GitHub.',
					enum: [
						'error',
						'failure',
						'inactive',
						'in_progress',
						'queued',
						'pending',
						'success',
					],
				},
				target_url: {
					type: 'string',
					description:
						"The target URL to associate with this status. This URL should contain output to keep the user updated while the task is running or serve as historical information for what happened in the deployment. > [!NOTE] > It's recommended to use the `log_url` parameter, which replaces `target_url`.",
				},
				log_url: {
					type: 'string',
					description:
						'The full URL of the deployment\'s output. This parameter replaces `target_url`. We will continue to accept `target_url` to support legacy uses, but we recommend replacing `target_url` with `log_url`. Setting `log_url` will automatically set `target_url` to the same value. Default: `""`',
				},
				description: {
					type: 'string',
					description:
						'A short description of the status. The maximum description length is 140 characters.',
				},
				environment: {
					type: 'string',
					description:
						'Name for the target deployment environment, which can be changed when setting a deploy status. For example, `production`, `staging`, or `qa`. If not defined, the environment of the previous status on the deployment will be used, if it exists. Otherwise, the environment of the deployment will be used.',
				},
				environment_url: {
					type: 'string',
					description:
						'Sets the URL for accessing your environment. Default: `""`',
				},
				auto_inactive: {
					type: 'boolean',
					description:
						"Adds a new `inactive` status to all prior non-transient, non-production environment deployments with the same repository and `environment` name as the created status's deployment. An `inactive` status is only added to deployments that had a `success` state. Default: `true`",
				},
			},
			required: ['deployment_id', 'owner', 'repo', 'state'],
		},
		output: { $ref: 'deployment-status' },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.createDispatchEvent': () => ({
		id: 'repositories.createDispatchEvent',
		method: 'POST',
		path: '/repos/{owner}/{repo}/dispatches',
		request: 'json',
		response: 'empty',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['event_type', 'body', 'event_type'],
			['client_payload', 'body', 'client_payload'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository without the `.git` extension. The name is not case sensitive.',
				},
				event_type: {
					type: 'string',
					description:
						'A custom webhook event name. Must be 100 characters or fewer.',
					minLength: 1,
					maxLength: 100,
				},
				client_payload: {
					type: 'object',
					description:
						'JSON payload with extra information about the webhook event that your action or workflow may use. The maximum number of top-level properties is 10. The total size of the JSON payload must be less than 64KB.',
					additionalProperties: true,
				},
			},
			required: ['event_type', 'owner', 'repo'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'repositories.createForAuthenticatedUser': () => ({
		id: 'repositories.createForAuthenticatedUser',
		method: 'POST',
		path: '/user/repos',
		request: 'json',
		response: 'json',
		fields: [
			['name', 'body', 'name'],
			['description', 'body', 'description'],
			['homepage', 'body', 'homepage'],
			['private', 'body', 'private'],
			['has_issues', 'body', 'has_issues'],
			['has_projects', 'body', 'has_projects'],
			['has_wiki', 'body', 'has_wiki'],
			['has_discussions', 'body', 'has_discussions'],
			['team_id', 'body', 'team_id'],
			['auto_init', 'body', 'auto_init'],
			['gitignore_template', 'body', 'gitignore_template'],
			['license_template', 'body', 'license_template'],
			['allow_squash_merge', 'body', 'allow_squash_merge'],
			['allow_merge_commit', 'body', 'allow_merge_commit'],
			['allow_rebase_merge', 'body', 'allow_rebase_merge'],
			['allow_auto_merge', 'body', 'allow_auto_merge'],
			['delete_branch_on_merge', 'body', 'delete_branch_on_merge'],
			['squash_merge_commit_title', 'body', 'squash_merge_commit_title'],
			['squash_merge_commit_message', 'body', 'squash_merge_commit_message'],
			['merge_commit_title', 'body', 'merge_commit_title'],
			['merge_commit_message', 'body', 'merge_commit_message'],
			['has_downloads', 'body', 'has_downloads'],
			['is_template', 'body', 'is_template'],
			['hash_algorithm', 'body', 'hash_algorithm'],
		],
		input: {
			type: 'object',
			properties: {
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
					description: 'Whether the repository is private.',
				},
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
				has_discussions: {
					type: 'boolean',
					description: 'Whether discussions are enabled.',
				},
				team_id: {
					type: 'integer',
					description:
						'The id of the team that will be granted access to this repository. This is only valid when creating a repository in an organization.',
				},
				auto_init: {
					type: 'boolean',
					description:
						'Whether the repository is initialized with a minimal README.',
				},
				gitignore_template: {
					type: 'string',
					description:
						'The desired language or platform to apply to the .gitignore.',
				},
				license_template: {
					type: 'string',
					description:
						'The license keyword of the open source license for this repository.',
				},
				allow_squash_merge: {
					type: 'boolean',
					description: 'Whether to allow squash merges for pull requests.',
				},
				allow_merge_commit: {
					type: 'boolean',
					description: 'Whether to allow merge commits for pull requests.',
				},
				allow_rebase_merge: {
					type: 'boolean',
					description: 'Whether to allow rebase merges for pull requests.',
				},
				allow_auto_merge: {
					type: 'boolean',
					description:
						'Whether to allow Auto-merge to be used on pull requests.',
				},
				delete_branch_on_merge: {
					type: 'boolean',
					description:
						'Whether to delete head branches when pull requests are merged',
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
				has_downloads: {
					type: 'boolean',
					description: 'Whether downloads are enabled.',
				},
				is_template: {
					type: 'boolean',
					description:
						'Whether this repository acts as a template that can be used to generate new repositories.',
				},
				hash_algorithm: {
					type: 'string',
					description:
						'The hash algorithm to be used for this repository. This value cannot be changed after repository creation. - `sha1` - Use the SHA-1 hash algorithm. - `sha256` - Use the SHA-256 hash algorithm, which requires Git 2.30 or newer. > [!NOTE] > Repositories with the SHA-256 hash algorithm are in preview and subject to change.',
					enum: ['sha1', 'sha256'],
				},
			},
			required: ['name'],
		},
		output: { $ref: 'full-repository' },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.createInOrg': () => ({
		id: 'repositories.createInOrg',
		method: 'POST',
		path: '/orgs/{org}/repos',
		request: 'json',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['name', 'body', 'name'],
			['description', 'body', 'description'],
			['homepage', 'body', 'homepage'],
			['private', 'body', 'private'],
			['visibility', 'body', 'visibility'],
			['has_issues', 'body', 'has_issues'],
			['has_projects', 'body', 'has_projects'],
			['has_wiki', 'body', 'has_wiki'],
			['has_downloads', 'body', 'has_downloads'],
			['is_template', 'body', 'is_template'],
			['team_id', 'body', 'team_id'],
			['auto_init', 'body', 'auto_init'],
			['gitignore_template', 'body', 'gitignore_template'],
			['license_template', 'body', 'license_template'],
			['allow_squash_merge', 'body', 'allow_squash_merge'],
			['allow_merge_commit', 'body', 'allow_merge_commit'],
			['allow_rebase_merge', 'body', 'allow_rebase_merge'],
			['allow_auto_merge', 'body', 'allow_auto_merge'],
			['delete_branch_on_merge', 'body', 'delete_branch_on_merge'],
			[
				'use_squash_pr_title_as_default',
				'body',
				'use_squash_pr_title_as_default',
			],
			['squash_merge_commit_title', 'body', 'squash_merge_commit_title'],
			['squash_merge_commit_message', 'body', 'squash_merge_commit_message'],
			['merge_commit_title', 'body', 'merge_commit_title'],
			['merge_commit_message', 'body', 'merge_commit_message'],
			['hash_algorithm', 'body', 'hash_algorithm'],
			['custom_properties', 'body', 'custom_properties'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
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
					description: 'Whether the repository is private.',
				},
				visibility: {
					type: 'string',
					description: 'The visibility of the repository.',
					enum: ['public', 'private'],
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
				has_downloads: {
					type: 'boolean',
					description: 'Whether downloads are enabled.',
				},
				is_template: {
					type: 'boolean',
					description:
						'Either `true` to make this repo available as a template repository or `false` to prevent it.',
				},
				team_id: {
					type: 'integer',
					description:
						'The id of the team that will be granted access to this repository. This is only valid when creating a repository in an organization.',
				},
				auto_init: {
					type: 'boolean',
					description:
						'Pass `true` to create an initial commit with empty README.',
				},
				gitignore_template: {
					type: 'string',
					description:
						'Desired language or platform [.gitignore template](https://github.com/github/gitignore) to apply. Use the name of the template without the extension. For example, "Haskell".',
				},
				license_template: {
					type: 'string',
					description:
						'Choose an [open source license template](https://choosealicense.com/) that best suits your needs, and then use the [license keyword](https://docs.github.com/articles/licensing-a-repository/#searching-github-by-license-type) as the `license_template` string. For example, "mit" or "mpl-2.0".',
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
						'Either `true` to allow automatically deleting head branches when pull requests are merged, or `false` to prevent automatic deletion. **The authenticated user must be an organization owner to set this property to `true`.**',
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
				hash_algorithm: {
					type: 'string',
					description:
						'The hash algorithm to be used for this repository. This value cannot be changed after repository creation. - `sha1` - Use the SHA-1 hash algorithm. - `sha256` - Use the SHA-256 hash algorithm, which requires Git 2.30 or newer. > [!NOTE] > Repositories with the SHA-256 hash algorithm are in preview and subject to change.',
					enum: ['sha1', 'sha256'],
				},
				custom_properties: {
					type: 'object',
					description:
						'The custom properties for the new repository. The keys are the custom property names, and the values are the corresponding custom property values.',
					additionalProperties: true,
				},
			},
			required: ['name', 'org'],
		},
		output: { $ref: 'full-repository' },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.createOrUpdateEnvironment': () => ({
		id: 'repositories.createOrUpdateEnvironment',
		method: 'PUT',
		path: '/repos/{owner}/{repo}/environments/{environment_name}',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['environment_name', 'path', 'environment_name'],
			['wait_timer', 'body', 'wait_timer'],
			['prevent_self_review', 'body', 'prevent_self_review'],
			['reviewers', 'body', 'reviewers'],
			['deployment_branch_policy', 'body', 'deployment_branch_policy'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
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
				wait_timer: { $ref: 'wait-timer' },
				prevent_self_review: { $ref: 'prevent-self-review' },
				reviewers: {
					type: 'array',
					nullable: true,
					description:
						'The people or teams that may review jobs that reference the environment. You can list up to six users or teams as reviewers. The reviewers must have at least read access to the repository. Only one of the required reviewers needs to approve the job for it to proceed.',
					items: {
						type: 'object',
						properties: {
							type: { $ref: 'deployment-reviewer-type' },
							id: {
								type: 'integer',
								description:
									'The id of the user or team who can review the deployment',
							},
						},
					},
				},
				deployment_branch_policy: { $ref: 'deployment-branch-policy-settings' },
			},
			required: ['environment_name', 'owner', 'repo'],
		},
		output: { $ref: 'environment' },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.createOrUpdateFileContents': () => ({
		id: 'repositories.createOrUpdateFileContents',
		method: 'PUT',
		path: '/repos/{owner}/{repo}/contents/{path}',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['path', 'path', 'path'],
			['message', 'body', 'message'],
			['content', 'body', 'content'],
			['sha', 'body', 'sha'],
			['branch', 'body', 'branch'],
			['committer', 'body', 'committer'],
			['author', 'body', 'author'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository without the `.git` extension. The name is not case sensitive.',
				},
				path: { type: 'string', description: 'path parameter' },
				message: { type: 'string', description: 'The commit message.' },
				content: {
					type: 'string',
					description: 'The new file content, using Base64 encoding.',
				},
				sha: {
					type: 'string',
					description:
						'**Required if you are updating a file**. The blob SHA of the file being replaced.',
				},
				branch: {
					type: 'string',
					description:
						'The branch name. Default: the repository’s default branch.',
				},
				committer: {
					type: 'object',
					description:
						'The person that committed the file. Default: the authenticated user.',
					required: ['name', 'email'],
					properties: {
						name: {
							type: 'string',
							description:
								"The name of the author or committer of the commit. You'll receive a `422` status code if `name` is omitted.",
						},
						email: {
							type: 'string',
							description:
								"The email of the author or committer of the commit. You'll receive a `422` status code if `email` is omitted.",
						},
						date: { type: 'string' },
					},
				},
				author: {
					type: 'object',
					description:
						'The author of the file. Default: The `committer` or the authenticated user if you omit `committer`.',
					required: ['name', 'email'],
					properties: {
						name: {
							type: 'string',
							description:
								"The name of the author or committer of the commit. You'll receive a `422` status code if `name` is omitted.",
						},
						email: {
							type: 'string',
							description:
								"The email of the author or committer of the commit. You'll receive a `422` status code if `email` is omitted.",
						},
						date: { type: 'string' },
					},
				},
			},
			required: ['content', 'message', 'owner', 'path', 'repo'],
		},
		output: { $ref: 'file-commit' },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.createOrgRuleset': () => ({
		id: 'repositories.createOrgRuleset',
		method: 'POST',
		path: '/orgs/{org}/rulesets',
		request: 'json',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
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
			required: ['enforcement', 'name', 'org'],
		},
		output: { $ref: 'repository-ruleset' },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.createPagesDeployment': () => ({
		id: 'repositories.createPagesDeployment',
		method: 'POST',
		path: '/repos/{owner}/{repo}/pages/deployments',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['artifact_id', 'body', 'artifact_id'],
			['artifact_url', 'body', 'artifact_url'],
			['environment', 'body', 'environment'],
			['pages_build_version', 'body', 'pages_build_version'],
			['oidc_token', 'body', 'oidc_token'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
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
					type: 'number',
					description:
						'The ID of an artifact that contains the .zip or .tar of static assets to deploy. The artifact belongs to the repository. Either `artifact_id` or `artifact_url` are required.',
				},
				artifact_url: {
					type: 'string',
					description:
						'The URL of an artifact that contains the .zip or .tar of static assets to deploy. The artifact belongs to the repository. Either `artifact_id` or `artifact_url` are required.',
				},
				environment: {
					type: 'string',
					description:
						'The target environment for this GitHub Pages deployment.',
				},
				pages_build_version: {
					type: 'string',
					description:
						'A unique string that represents the version of the build for this deployment.',
				},
				oidc_token: {
					type: 'string',
					description:
						'The OIDC token issued by GitHub Actions certifying the origin of the deployment.',
				},
			},
			required: ['oidc_token', 'owner', 'pages_build_version', 'repo'],
		},
		output: { $ref: 'page-deployment' },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.createPagesSite': () => ({
		id: 'repositories.createPagesSite',
		method: 'POST',
		path: '/repos/{owner}/{repo}/pages',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['build_type', 'body', 'build_type'],
			['source', 'body', 'source'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository without the `.git` extension. The name is not case sensitive.',
				},
				build_type: {
					type: 'string',
					description:
						'The process in which the Page will be built. Possible values are `"legacy"` and `"workflow"`.',
					enum: ['legacy', 'workflow'],
				},
				source: {
					type: 'object',
					description:
						'The source branch and directory used to publish your Pages site.',
					required: ['branch'],
					properties: {
						branch: {
							type: 'string',
							description:
								"The repository branch used to publish your site's source files.",
						},
						path: {
							type: 'string',
							description:
								'The repository directory that includes the source files for the Pages site. Allowed paths are `/` or `/docs`. Default: `/`',
							enum: ['/', '/docs'],
						},
					},
				},
			},
			required: ['owner', 'repo'],
		},
		output: { $ref: 'page' },
		empty: false,
		bodyAlternatives: [['source'], ['build_type']],
	}),
	'repositories.createRepoRuleset': () => ({
		id: 'repositories.createRepoRuleset',
		method: 'POST',
		path: '/repos/{owner}/{repo}/rulesets',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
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
			required: ['enforcement', 'name', 'owner', 'repo'],
		},
		output: { $ref: 'repository-ruleset' },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.createUsingTemplate': () => ({
		id: 'repositories.createUsingTemplate',
		method: 'POST',
		path: '/repos/{template_owner}/{template_repo}/generate',
		request: 'json',
		response: 'json',
		fields: [
			['template_owner', 'path', 'template_owner'],
			['template_repo', 'path', 'template_repo'],
			['owner', 'body', 'owner'],
			['name', 'body', 'name'],
			['description', 'body', 'description'],
			['include_all_branches', 'body', 'include_all_branches'],
			['private', 'body', 'private'],
			['custom_properties', 'body', 'custom_properties'],
		],
		input: {
			type: 'object',
			properties: {
				template_owner: {
					type: 'string',
					description:
						'The account owner of the template repository. The name is not case sensitive.',
				},
				template_repo: {
					type: 'string',
					description:
						'The name of the template repository without the `.git` extension. The name is not case sensitive.',
				},
				owner: {
					type: 'string',
					description:
						'The organization or person who will own the new repository. To create a new repository in an organization, the authenticated user must be a member of the specified organization.',
				},
				name: {
					type: 'string',
					description: 'The name of the new repository.',
				},
				description: {
					type: 'string',
					description: 'A short description of the new repository.',
				},
				include_all_branches: {
					type: 'boolean',
					description:
						'Set to `true` to include the directory structure and files from all branches in the template repository, and not just the default branch. Default: `false`.',
				},
				private: {
					type: 'boolean',
					description:
						'Either `true` to create a new private repository or `false` to create a new public one.',
				},
				custom_properties: {
					type: 'object',
					description:
						'The custom properties for the new repository. The keys are the custom property names, and the values are the corresponding custom property values. During rollout, this parameter is available only for organization-owned repositories when template repository custom properties support has been enabled for the destination organization. Otherwise, providing this parameter returns HTTP 422.',
					additionalProperties: true,
				},
			},
			required: ['name', 'template_owner', 'template_repo'],
		},
		output: { $ref: 'full-repository' },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.createWebhook': () => ({
		id: 'repositories.createWebhook',
		method: 'POST',
		path: '/repos/{owner}/{repo}/hooks',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['name', 'body', 'name'],
			['config', 'body', 'config'],
			['events', 'body', 'events'],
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
				name: {
					type: 'string',
					description:
						'Use `web` to create a webhook. Default: `web`. This parameter only accepts the value `web`.',
				},
				config: {
					type: 'object',
					description: 'Key/value pairs to provide settings for this webhook.',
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
			},
			required: ['owner', 'repo'],
		},
		output: { $ref: 'hook' },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.customPropertiesForReposCreateOrUpdateRepositoryValues':
		() => ({
			id: 'repositories.customPropertiesForReposCreateOrUpdateRepositoryValues',
			method: 'PATCH',
			path: '/repos/{owner}/{repo}/properties/values',
			request: 'json',
			response: 'empty',
			fields: [
				['owner', 'path', 'owner'],
				['repo', 'path', 'repo'],
				['properties', 'body', 'properties'],
			],
			input: {
				type: 'object',
				properties: {
					owner: {
						type: 'string',
						description:
							'The account owner of the repository. The name is not case sensitive.',
					},
					repo: {
						type: 'string',
						description:
							'The name of the repository without the `.git` extension. The name is not case sensitive.',
					},
					properties: {
						type: 'array',
						description:
							'A list of custom property names and associated values to apply to the repositories.',
						items: { $ref: 'custom-property-value' },
					},
				},
				required: ['owner', 'properties', 'repo'],
			},
			empty: true,
			bodyAlternatives: [],
		}),
	'repositories.customPropertiesForReposGetRepositoryValues': () => ({
		id: 'repositories.customPropertiesForReposGetRepositoryValues',
		method: 'GET',
		path: '/repos/{owner}/{repo}/properties/values',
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
		output: { type: 'array', items: { $ref: 'custom-property-value' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.declineInvitationForAuthenticatedUser': () => ({
		id: 'repositories.declineInvitationForAuthenticatedUser',
		method: 'DELETE',
		path: '/user/repository_invitations/{invitation_id}',
		request: 'none',
		response: 'empty',
		fields: [['invitation_id', 'path', 'invitation_id']],
		input: {
			type: 'object',
			properties: {
				invitation_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the invitation.',
				},
			},
			required: ['invitation_id'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'repositories.delete': () => ({
		id: 'repositories.delete',
		method: 'DELETE',
		path: '/repos/{owner}/{repo}',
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
	'repositories.deleteAccessRestrictions': () => ({
		id: 'repositories.deleteAccessRestrictions',
		method: 'DELETE',
		path: '/repos/{owner}/{repo}/branches/{branch}/protection/restrictions',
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
	'repositories.deleteAdminBranchProtection': () => ({
		id: 'repositories.deleteAdminBranchProtection',
		method: 'DELETE',
		path: '/repos/{owner}/{repo}/branches/{branch}/protection/enforce_admins',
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
	'repositories.deleteAnEnvironment': () => ({
		id: 'repositories.deleteAnEnvironment',
		method: 'DELETE',
		path: '/repos/{owner}/{repo}/environments/{environment_name}',
		request: 'none',
		response: 'empty',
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
		empty: true,
		bodyAlternatives: [],
	}),
	'repositories.deleteAutolink': () => ({
		id: 'repositories.deleteAutolink',
		method: 'DELETE',
		path: '/repos/{owner}/{repo}/autolinks/{autolink_id}',
		request: 'none',
		response: 'empty',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['autolink_id', 'path', 'autolink_id'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository without the `.git` extension. The name is not case sensitive.',
				},
				autolink_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the autolink.',
				},
			},
			required: ['autolink_id', 'owner', 'repo'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'repositories.deleteBranchProtection': () => ({
		id: 'repositories.deleteBranchProtection',
		method: 'DELETE',
		path: '/repos/{owner}/{repo}/branches/{branch}/protection',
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
	'repositories.deleteCommitComment': () => ({
		id: 'repositories.deleteCommitComment',
		method: 'DELETE',
		path: '/repos/{owner}/{repo}/comments/{comment_id}',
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
	'repositories.deleteCommitSignatureProtection': () => ({
		id: 'repositories.deleteCommitSignatureProtection',
		method: 'DELETE',
		path: '/repos/{owner}/{repo}/branches/{branch}/protection/required_signatures',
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
	'repositories.deleteDeployKey': () => ({
		id: 'repositories.deleteDeployKey',
		method: 'DELETE',
		path: '/repos/{owner}/{repo}/keys/{key_id}',
		request: 'none',
		response: 'empty',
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
		empty: true,
		bodyAlternatives: [],
	}),
	'repositories.deleteDeployment': () => ({
		id: 'repositories.deleteDeployment',
		method: 'DELETE',
		path: '/repos/{owner}/{repo}/deployments/{deployment_id}',
		request: 'none',
		response: 'empty',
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
		empty: true,
		bodyAlternatives: [],
	}),
	'repositories.deleteDeploymentBranchPolicy': () => ({
		id: 'repositories.deleteDeploymentBranchPolicy',
		method: 'DELETE',
		path: '/repos/{owner}/{repo}/environments/{environment_name}/deployment-branch-policies/{branch_policy_id}',
		request: 'none',
		response: 'empty',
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
		empty: true,
		bodyAlternatives: [],
	}),
	'repositories.deleteFile': () => ({
		id: 'repositories.deleteFile',
		method: 'DELETE',
		path: '/repos/{owner}/{repo}/contents/{path}',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['path', 'path', 'path'],
			['message', 'body', 'message'],
			['sha', 'body', 'sha'],
			['branch', 'body', 'branch'],
			['committer', 'body', 'committer'],
			['author', 'body', 'author'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository without the `.git` extension. The name is not case sensitive.',
				},
				path: { type: 'string', description: 'path parameter' },
				message: { type: 'string', description: 'The commit message.' },
				sha: {
					type: 'string',
					description: 'The blob SHA of the file being deleted.',
				},
				branch: {
					type: 'string',
					description:
						'The branch name. Default: the repository’s default branch',
				},
				committer: {
					type: 'object',
					description: 'object containing information about the committer.',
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
					},
				},
				author: {
					type: 'object',
					description: 'object containing information about the author.',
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
					},
				},
			},
			required: ['message', 'owner', 'path', 'repo', 'sha'],
		},
		output: { $ref: 'file-commit' },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.deleteInvitation': () => ({
		id: 'repositories.deleteInvitation',
		method: 'DELETE',
		path: '/repos/{owner}/{repo}/invitations/{invitation_id}',
		request: 'none',
		response: 'empty',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['invitation_id', 'path', 'invitation_id'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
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
			},
			required: ['invitation_id', 'owner', 'repo'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'repositories.deleteOrgRuleset': () => ({
		id: 'repositories.deleteOrgRuleset',
		method: 'DELETE',
		path: '/orgs/{org}/rulesets/{ruleset_id}',
		request: 'none',
		response: 'empty',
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
		empty: true,
		bodyAlternatives: [],
	}),
	'repositories.deletePagesSite': () => ({
		id: 'repositories.deletePagesSite',
		method: 'DELETE',
		path: '/repos/{owner}/{repo}/pages',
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
	'repositories.deletePullRequestReviewProtection': () => ({
		id: 'repositories.deletePullRequestReviewProtection',
		method: 'DELETE',
		path: '/repos/{owner}/{repo}/branches/{branch}/protection/required_pull_request_reviews',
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
	'repositories.deleteRelease': () => ({
		id: 'repositories.deleteRelease',
		method: 'DELETE',
		path: '/repos/{owner}/{repo}/releases/{release_id}',
		request: 'none',
		response: 'empty',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['release_id', 'path', 'release_id'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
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
			},
			required: ['owner', 'release_id', 'repo'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'repositories.deleteReleaseAsset': () => ({
		id: 'repositories.deleteReleaseAsset',
		method: 'DELETE',
		path: '/repos/{owner}/{repo}/releases/assets/{asset_id}',
		request: 'none',
		response: 'empty',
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
		empty: true,
		bodyAlternatives: [],
	}),
	'repositories.deleteRepoRuleset': () => ({
		id: 'repositories.deleteRepoRuleset',
		method: 'DELETE',
		path: '/repos/{owner}/{repo}/rulesets/{ruleset_id}',
		request: 'none',
		response: 'empty',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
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
				ruleset_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The ID of the ruleset.',
				},
			},
			required: ['owner', 'repo', 'ruleset_id'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'repositories.deleteWebhook': () => ({
		id: 'repositories.deleteWebhook',
		method: 'DELETE',
		path: '/repos/{owner}/{repo}/hooks/{hook_id}',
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
	'repositories.disableAutomatedSecurityFixes': () => ({
		id: 'repositories.disableAutomatedSecurityFixes',
		method: 'DELETE',
		path: '/repos/{owner}/{repo}/automated-security-fixes',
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
	'repositories.disableDeploymentProtectionRule': () => ({
		id: 'repositories.disableDeploymentProtectionRule',
		method: 'DELETE',
		path: '/repos/{owner}/{repo}/environments/{environment_name}/deployment_protection_rules/{protection_rule_id}',
		request: 'none',
		response: 'empty',
		fields: [
			['environment_name', 'path', 'environment_name'],
			['repo', 'path', 'repo'],
			['owner', 'path', 'owner'],
			['protection_rule_id', 'path', 'protection_rule_id'],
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
				protection_rule_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the protection rule.',
				},
			},
			required: ['environment_name', 'owner', 'protection_rule_id', 'repo'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'repositories.disableImmutableReleases': () => ({
		id: 'repositories.disableImmutableReleases',
		method: 'DELETE',
		path: '/repos/{owner}/{repo}/immutable-releases',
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
	'repositories.disablePrivateVulnerabilityReporting': () => ({
		id: 'repositories.disablePrivateVulnerabilityReporting',
		method: 'DELETE',
		path: '/repos/{owner}/{repo}/private-vulnerability-reporting',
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
	'repositories.disableVulnerabilityAlerts': () => ({
		id: 'repositories.disableVulnerabilityAlerts',
		method: 'DELETE',
		path: '/repos/{owner}/{repo}/vulnerability-alerts',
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
	'repositories.downloadTarballArchive': () => ({
		id: 'repositories.downloadTarballArchive',
		method: 'GET',
		path: '/repos/{owner}/{repo}/tarball/{ref}',
		request: 'none',
		response: 'file',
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
				ref: { type: 'string' },
			},
			required: ['owner', 'ref', 'repo'],
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.downloadZipballArchive': () => ({
		id: 'repositories.downloadZipballArchive',
		method: 'GET',
		path: '/repos/{owner}/{repo}/zipball/{ref}',
		request: 'none',
		response: 'file',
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
				ref: { type: 'string' },
			},
			required: ['owner', 'ref', 'repo'],
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.enableAutomatedSecurityFixes': () => ({
		id: 'repositories.enableAutomatedSecurityFixes',
		method: 'PUT',
		path: '/repos/{owner}/{repo}/automated-security-fixes',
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
	'repositories.enableImmutableReleases': () => ({
		id: 'repositories.enableImmutableReleases',
		method: 'PUT',
		path: '/repos/{owner}/{repo}/immutable-releases',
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
	'repositories.enablePrivateVulnerabilityReporting': () => ({
		id: 'repositories.enablePrivateVulnerabilityReporting',
		method: 'PUT',
		path: '/repos/{owner}/{repo}/private-vulnerability-reporting',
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
	'repositories.enableVulnerabilityAlerts': () => ({
		id: 'repositories.enableVulnerabilityAlerts',
		method: 'PUT',
		path: '/repos/{owner}/{repo}/vulnerability-alerts',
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
	'repositories.generateReleaseNotes': () => ({
		id: 'repositories.generateReleaseNotes',
		method: 'POST',
		path: '/repos/{owner}/{repo}/releases/generate-notes',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['tag_name', 'body', 'tag_name'],
			['target_commitish', 'body', 'target_commitish'],
			['previous_tag_name', 'body', 'previous_tag_name'],
			['configuration_file_path', 'body', 'configuration_file_path'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository without the `.git` extension. The name is not case sensitive.',
				},
				tag_name: {
					type: 'string',
					description:
						'The tag name for the release. This can be an existing tag or a new one.',
				},
				target_commitish: {
					type: 'string',
					description:
						"Specifies the commitish value that will be the target for the release's tag. Required if the supplied tag_name does not reference an existing tag. Ignored if the tag_name already exists.",
				},
				previous_tag_name: {
					type: 'string',
					description:
						'The name of the previous tag to use as the starting point for the release notes. Use to manually specify the range for the set of changes considered as part this release.',
				},
				configuration_file_path: {
					type: 'string',
					description:
						"Specifies a path to a file in the repository containing configuration settings used for generating the release notes. If unspecified, the configuration file located in the repository at '.github/release.yml' or '.github/release.yaml' will be used. If that is not present, the default configuration will be used.",
				},
			},
			required: ['owner', 'repo', 'tag_name'],
		},
		output: { $ref: 'release-notes-content' },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.getAccessRestrictions': () => ({
		id: 'repositories.getAccessRestrictions',
		method: 'GET',
		path: '/repos/{owner}/{repo}/branches/{branch}/protection/restrictions',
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
		output: { $ref: 'branch-restriction-policy' },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.getAdminBranchProtection': () => ({
		id: 'repositories.getAdminBranchProtection',
		method: 'GET',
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
	'repositories.getAllDeploymentProtectionRules': () => ({
		id: 'repositories.getAllDeploymentProtectionRules',
		method: 'GET',
		path: '/repos/{owner}/{repo}/environments/{environment_name}/deployment_protection_rules',
		request: 'none',
		response: 'json',
		fields: [
			['environment_name', 'path', 'environment_name'],
			['repo', 'path', 'repo'],
			['owner', 'path', 'owner'],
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
			},
			required: ['environment_name', 'owner', 'repo'],
		},
		output: {
			type: 'object',
			properties: {
				total_count: {
					type: 'integer',
					description:
						'The number of enabled custom deployment protection rules for this environment',
				},
				custom_deployment_protection_rules: {
					type: 'array',
					items: { $ref: 'deployment-protection-rule' },
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.getAllEnvironments': () => ({
		id: 'repositories.getAllEnvironments',
		method: 'GET',
		path: '/repos/{owner}/{repo}/environments',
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
			properties: {
				total_count: {
					type: 'integer',
					description: 'The number of environments in this repository',
				},
				environments: { type: 'array', items: { $ref: 'environment' } },
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.getAllStatusCheckContexts': () => ({
		id: 'repositories.getAllStatusCheckContexts',
		method: 'GET',
		path: '/repos/{owner}/{repo}/branches/{branch}/protection/required_status_checks/contexts',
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
		output: { type: 'array', items: { type: 'string' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.getAllTopics': () => ({
		id: 'repositories.getAllTopics',
		method: 'GET',
		path: '/repos/{owner}/{repo}/topics',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['page', 'query', 'page'],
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
			required: ['owner', 'repo'],
		},
		output: { $ref: 'topic' },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.getAppsWithAccessToProtectedBranch': () => ({
		id: 'repositories.getAppsWithAccessToProtectedBranch',
		method: 'GET',
		path: '/repos/{owner}/{repo}/branches/{branch}/protection/restrictions/apps',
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
		output: { type: 'array', items: { $ref: 'integration' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.getAutolink': () => ({
		id: 'repositories.getAutolink',
		method: 'GET',
		path: '/repos/{owner}/{repo}/autolinks/{autolink_id}',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['autolink_id', 'path', 'autolink_id'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository without the `.git` extension. The name is not case sensitive.',
				},
				autolink_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the autolink.',
				},
			},
			required: ['autolink_id', 'owner', 'repo'],
		},
		output: { $ref: 'autolink' },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.getBranch': () => ({
		id: 'repositories.getBranch',
		method: 'GET',
		path: '/repos/{owner}/{repo}/branches/{branch}',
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
		output: { $ref: 'branch-with-protection' },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.getBranchProtection': () => ({
		id: 'repositories.getBranchProtection',
		method: 'GET',
		path: '/repos/{owner}/{repo}/branches/{branch}/protection',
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
		output: { $ref: 'branch-protection' },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.getBranchRules': () => ({
		id: 'repositories.getBranchRules',
		method: 'GET',
		path: '/repos/{owner}/{repo}/rules/branches/{branch}',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['branch', 'path', 'branch'],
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
				branch: {
					type: 'string',
					description:
						'The name of the branch. Cannot contain wildcard characters. To use wildcard characters in branch names, use [the GraphQL API](https://docs.github.com/graphql).',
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
			required: ['branch', 'owner', 'repo'],
		},
		output: { type: 'array', items: { $ref: 'repository-rule-detailed' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.getClones': () => ({
		id: 'repositories.getClones',
		method: 'GET',
		path: '/repos/{owner}/{repo}/traffic/clones',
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
		output: { $ref: 'clone-traffic' },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.getCodeFrequencyStats': () => ({
		id: 'repositories.getCodeFrequencyStats',
		method: 'GET',
		path: '/repos/{owner}/{repo}/stats/code_frequency',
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
				{ type: 'array', items: { $ref: 'code-frequency-stat' } },
				{ type: 'object' },
			],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'repositories.getCollaboratorPermissionLevel': () => ({
		id: 'repositories.getCollaboratorPermissionLevel',
		method: 'GET',
		path: '/repos/{owner}/{repo}/collaborators/{username}/permission',
		request: 'none',
		response: 'json',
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
		output: { $ref: 'repository-collaborator-permission' },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.getCombinedStatusForRef': () => ({
		id: 'repositories.getCombinedStatusForRef',
		method: 'GET',
		path: '/repos/{owner}/{repo}/commits/{ref}/status',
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
		output: { $ref: 'combined-commit-status' },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.getCommit': () => ({
		id: 'repositories.getCommit',
		method: 'GET',
		path: '/repos/{owner}/{repo}/commits/{ref}',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['page', 'query', 'page'],
			['per_page', 'query', 'per_page'],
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
				ref: {
					type: 'string',
					description:
						'The commit reference. Can be a commit SHA, branch name (`heads/BRANCH_NAME`), or tag name (`tags/TAG_NAME`). For more information, see "[Git References](https://git-scm.com/book/en/v2/Git-Internals-Git-References)" in the Git documentation.',
				},
			},
			required: ['owner', 'ref', 'repo'],
		},
		output: { $ref: 'commit' },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.getCommitActivityStats': () => ({
		id: 'repositories.getCommitActivityStats',
		method: 'GET',
		path: '/repos/{owner}/{repo}/stats/commit_activity',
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
				{ type: 'array', items: { $ref: 'commit-activity' } },
				{ type: 'object' },
			],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'repositories.getCommitComment': () => ({
		id: 'repositories.getCommitComment',
		method: 'GET',
		path: '/repos/{owner}/{repo}/comments/{comment_id}',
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
		output: { $ref: 'commit-comment' },
		empty: false,
		bodyAlternatives: [],
	}),
	'repositories.getCommitSignatureProtection': () => ({
		id: 'repositories.getCommitSignatureProtection',
		method: 'GET',
		path: '/repos/{owner}/{repo}/branches/{branch}/protection/required_signatures',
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
};
