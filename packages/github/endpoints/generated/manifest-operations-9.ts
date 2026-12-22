// Generated from github/rest-api-description@cc4c0f2eadf3 (2022-11-28). Run the GitHub generator to update.
// Entries are GithubOperation values; manifest.ts reads them.
export const operationData9: Record<string, () => unknown> = {
	'issues.lock': () => ({
		id: 'issues.lock',
		method: 'PUT',
		path: '/repos/{owner}/{repo}/issues/{issue_number}/lock',
		request: 'json',
		response: 'empty',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['issue_number', 'path', 'issue_number'],
			['lock_reason', 'body', 'lock_reason'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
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
				lock_reason: {
					type: 'string',
					description:
						"The reason for locking the issue or pull request conversation. Lock will fail if you don't use one of these reasons: * `off-topic` * `too heated` * `resolved` * `spam`",
					enum: ['off-topic', 'too heated', 'resolved', 'spam'],
				},
			},
			required: ['issue_number', 'owner', 'repo'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'issues.pinComment': () => ({
		id: 'issues.pinComment',
		method: 'PUT',
		path: '/repos/{owner}/{repo}/issues/comments/{comment_id}/pin',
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
		output: { $ref: 'issue-comment' },
		empty: false,
		bodyAlternatives: [],
	}),
	'issues.removeAllLabels': () => ({
		id: 'issues.removeAllLabels',
		method: 'DELETE',
		path: '/repos/{owner}/{repo}/issues/{issue_number}/labels',
		request: 'none',
		response: 'empty',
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
		empty: true,
		bodyAlternatives: [],
	}),
	'issues.removeAssignees': () => ({
		id: 'issues.removeAssignees',
		method: 'DELETE',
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
						'Usernames of assignees to remove from an issue. _NOTE: Only users with push access can remove assignees from an issue. Assignees are silently ignored otherwise._',
					items: { type: 'string' },
				},
			},
			required: ['issue_number', 'owner', 'repo'],
		},
		output: { $ref: 'issue' },
		empty: false,
		bodyAlternatives: [],
	}),
	'issues.removeDependencyBlockedBy': () => ({
		id: 'issues.removeDependencyBlockedBy',
		method: 'DELETE',
		path: '/repos/{owner}/{repo}/issues/{issue_number}/dependencies/blocked_by/{issue_id}',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['issue_number', 'path', 'issue_number'],
			['issue_id', 'path', 'issue_id'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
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
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The id of the blocking issue to remove as a dependency',
				},
			},
			required: ['issue_id', 'issue_number', 'owner', 'repo'],
		},
		output: { $ref: 'issue' },
		empty: false,
		bodyAlternatives: [],
	}),
	'issues.removeLabel': () => ({
		id: 'issues.removeLabel',
		method: 'DELETE',
		path: '/repos/{owner}/{repo}/issues/{issue_number}/labels/{name}',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['issue_number', 'path', 'issue_number'],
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
				issue_number: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The number that identifies the issue.',
				},
				name: { type: 'string' },
			},
			required: ['issue_number', 'name', 'owner', 'repo'],
		},
		output: { type: 'array', items: { $ref: 'label' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'issues.removeRelatesTo': () => ({
		id: 'issues.removeRelatesTo',
		method: 'DELETE',
		path: '/repos/{owner}/{repo}/issues/{issue_number}/relates_to/{issue_id}',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['issue_number', 'path', 'issue_number'],
			['issue_id', 'path', 'issue_id'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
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
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The id of the related issue to remove',
				},
			},
			required: ['issue_id', 'issue_number', 'owner', 'repo'],
		},
		output: { $ref: 'issue' },
		empty: false,
		bodyAlternatives: [],
	}),
	'issues.removeSubIssue': () => ({
		id: 'issues.removeSubIssue',
		method: 'DELETE',
		path: '/repos/{owner}/{repo}/issues/{issue_number}/sub_issue',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['issue_number', 'path', 'issue_number'],
			['sub_issue_id', 'body', 'sub_issue_id'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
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
					description: 'The id of the sub-issue to remove',
				},
			},
			required: ['issue_number', 'owner', 'repo', 'sub_issue_id'],
		},
		output: { $ref: 'issue' },
		empty: false,
		bodyAlternatives: [],
	}),
	'issues.reprioritizeSubIssue': () => ({
		id: 'issues.reprioritizeSubIssue',
		method: 'PATCH',
		path: '/repos/{owner}/{repo}/issues/{issue_number}/sub_issues/priority',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['issue_number', 'path', 'issue_number'],
			['sub_issue_id', 'body', 'sub_issue_id'],
			['after_id', 'body', 'after_id'],
			['before_id', 'body', 'before_id'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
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
					description: 'The id of the sub-issue to reprioritize',
				},
				after_id: {
					type: 'integer',
					description:
						'The id of the sub-issue to be prioritized after (either positional argument after OR before should be specified).',
				},
				before_id: {
					type: 'integer',
					description:
						'The id of the sub-issue to be prioritized before (either positional argument after OR before should be specified).',
				},
			},
			required: ['issue_number', 'owner', 'repo', 'sub_issue_id'],
		},
		output: { $ref: 'issue' },
		empty: false,
		bodyAlternatives: [],
	}),
	'issues.setIssueFieldValues': () => ({
		id: 'issues.setIssueFieldValues',
		method: 'PUT',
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
						'An array of issue field values to set for this issue. Each field value must include the field ID and the value to set. All existing field values will be replaced.',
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
									"The value to set for the field. The type depends on the field's data type: - For text fields: provide a string value - For single_select fields: provide the option name as a string (must match an existing option) - For number fields: provide a numeric value - For date fields: provide an ISO 8601 date string",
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
				'The current issue field values for this issue after setting the new values',
			items: { $ref: 'issue-field-value' },
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'issues.setLabels': () => ({
		id: 'issues.setLabels',
		method: 'PUT',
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
					anyOf: [
						{
							type: 'array',
							description:
								'The names of the labels to set for the issue. The labels you set replace any existing labels. You can pass an empty array to remove all labels. Alternatively, you can pass a single label as a `string` or an `array` of labels directly, but GitHub recommends passing an object with the `labels` key. You can also add labels to the existing labels for an issue. For more information, see "[Add labels to an issue](https://docs.github.com/rest/issues/labels#add-labels-to-an-issue)."',
							minItems: 1,
							items: { type: 'string' },
						},
						{
							type: 'array',
							minItems: 1,
							items: {
								type: 'object',
								required: ['name'],
								properties: { name: { type: 'string' } },
							},
						},
					],
				},
			},
			required: ['issue_number', 'owner', 'repo'],
		},
		output: { type: 'array', items: { $ref: 'label' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'issues.unlock': () => ({
		id: 'issues.unlock',
		method: 'DELETE',
		path: '/repos/{owner}/{repo}/issues/{issue_number}/lock',
		request: 'none',
		response: 'empty',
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
		empty: true,
		bodyAlternatives: [],
	}),
	'issues.unpinComment': () => ({
		id: 'issues.unpinComment',
		method: 'DELETE',
		path: '/repos/{owner}/{repo}/issues/comments/{comment_id}/pin',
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
	'issues.updateIssueArtifact': () => ({
		id: 'issues.updateIssueArtifact',
		method: 'PATCH',
		path: '/repos/{owner}/{repo}/issues/{issue_number}/artifacts/{artifact_number}',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['issue_number', 'path', 'issue_number'],
			['artifact_number', 'path', 'artifact_number'],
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
				artifact_number: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The artifact number within the issue.',
				},
				name: {
					type: 'string',
					description: 'The new human-readable name of the artifact.',
					minLength: 1,
				},
				body: {
					type: 'string',
					description: 'The new artifact content.',
					minLength: 1,
				},
			},
			required: ['artifact_number', 'issue_number', 'owner', 'repo'],
		},
		output: { $ref: 'issue-artifact' },
		empty: false,
		bodyAlternatives: [['name'], ['body']],
	}),
	'issues.updateLabel': () => ({
		id: 'issues.updateLabel',
		method: 'PATCH',
		path: '/repos/{owner}/{repo}/labels/{name}',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['name', 'path', 'name'],
			['new_name', 'body', 'new_name'],
			['color', 'body', 'color'],
			['description', 'body', 'description'],
			['archived', 'body', 'archived'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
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
				new_name: {
					type: 'string',
					description:
						'The new name of the label. Emoji can be added to label names, using either native emoji or colon-style markup. For example, typing `:strawberry:` will render the emoji ![:strawberry:](https://github.githubassets.com/images/icons/emoji/unicode/1f353.png ":strawberry:"). For a full list of available emoji and codes, see "[Emoji cheat sheet](https://github.com/ikatyang/emoji-cheat-sheet)."',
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
				archived: {
					type: 'boolean',
					description:
						'Whether to archive or unarchive the label. Archived labels cannot be added to issues or pull requests. For more information, see "[Archiving labels](https://docs.github.com/issues/organizing-your-work-with-labels/managing-labels)."',
				},
			},
			required: ['name', 'owner', 'repo'],
		},
		output: { $ref: 'label' },
		empty: false,
		bodyAlternatives: [],
	}),
	'issues.updateMilestone': () => ({
		id: 'issues.updateMilestone',
		method: 'PATCH',
		path: '/repos/{owner}/{repo}/milestones/{milestone_number}',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['milestone_number', 'path', 'milestone_number'],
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
				milestone_number: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The number that identifies the milestone.',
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
			required: ['milestone_number', 'owner', 'repo'],
		},
		output: { $ref: 'milestone' },
		empty: false,
		bodyAlternatives: [],
	}),
	'licenses.get': () => ({
		id: 'licenses.get',
		method: 'GET',
		path: '/licenses/{license}',
		request: 'none',
		response: 'json',
		fields: [['license', 'path', 'license']],
		input: {
			type: 'object',
			properties: { license: { type: 'string' } },
			required: ['license'],
		},
		output: { $ref: 'license' },
		empty: false,
		bodyAlternatives: [],
	}),
	'licenses.getAllCommonlyUsed': () => ({
		id: 'licenses.getAllCommonlyUsed',
		method: 'GET',
		path: '/licenses',
		request: 'none',
		response: 'json',
		fields: [
			['featured', 'query', 'featured'],
			['per_page', 'query', 'per_page'],
			['page', 'query', 'page'],
		],
		input: {
			type: 'object',
			properties: {
				featured: { type: 'boolean' },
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
		output: { type: 'array', items: { $ref: 'license-simple' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'licenses.getForRepo': () => ({
		id: 'licenses.getForRepo',
		method: 'GET',
		path: '/repos/{owner}/{repo}/license',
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
					$ref: 'code-scanning-ref',
					description:
						'The Git reference for the results you want to list. The `ref` for a branch can be formatted either as `refs/heads/` or simply ``. To reference a pull request use `refs/pull//merge`.',
				},
			},
			required: ['owner', 'repo'],
		},
		output: { $ref: 'license-content' },
		empty: false,
		bodyAlternatives: [],
	}),
	'markdown.render': () => ({
		id: 'markdown.render',
		method: 'POST',
		path: '/markdown',
		request: 'json',
		response: 'text',
		fields: [
			['text', 'body', 'text'],
			['mode', 'body', 'mode'],
			['context', 'body', 'context'],
		],
		input: {
			type: 'object',
			properties: {
				text: {
					type: 'string',
					description: 'The Markdown text to render in HTML.',
				},
				mode: {
					type: 'string',
					description: 'The rendering mode.',
					enum: ['markdown', 'gfm'],
				},
				context: {
					type: 'string',
					description:
						'The repository context to use when creating references in `gfm` mode. For example, setting `context` to `octo-org/octo-repo` will change the text `#42` into an HTML link to issue 42 in the `octo-org/octo-repo` repository.',
				},
			},
			required: ['text'],
		},
		output: {
			type: 'object',
			required: ['text'],
			properties: {
				text: { type: 'string', description: 'The response body as text.' },
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'markdown.renderRaw': () => ({
		id: 'markdown.renderRaw',
		method: 'POST',
		path: '/markdown/raw',
		request: 'text',
		response: 'text',
		fields: [['text', 'raw', '']],
		input: {
			type: 'object',
			properties: {
				text: { type: 'string', description: 'The Markdown to render.' },
			},
			required: ['text'],
		},
		output: {
			type: 'object',
			required: ['text'],
			properties: {
				text: { type: 'string', description: 'The response body as text.' },
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'meta.get': () => ({
		id: 'meta.get',
		method: 'GET',
		path: '/meta',
		request: 'none',
		response: 'json',
		fields: [],
		input: { type: 'object', properties: {}, required: [] },
		output: { $ref: 'api-overview' },
		empty: false,
		bodyAlternatives: [],
	}),
	'meta.getAllVersions': () => ({
		id: 'meta.getAllVersions',
		method: 'GET',
		path: '/versions',
		request: 'none',
		response: 'json',
		fields: [],
		input: { type: 'object', properties: {}, required: [] },
		output: { type: 'array', items: { type: 'string', format: 'date' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'meta.getOctocat': () => ({
		id: 'meta.getOctocat',
		method: 'GET',
		path: '/octocat',
		request: 'none',
		response: 'text',
		fields: [['s', 'query', 's']],
		input: {
			type: 'object',
			properties: {
				s: {
					type: 'string',
					description: "The words to show in Octocat's speech bubble",
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			required: ['text'],
			properties: {
				text: { type: 'string', description: 'The response body as text.' },
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'meta.getZen': () => ({
		id: 'meta.getZen',
		method: 'GET',
		path: '/zen',
		request: 'none',
		response: 'text',
		fields: [],
		input: { type: 'object', properties: {}, required: [] },
		output: {
			type: 'object',
			required: ['text'],
			properties: {
				text: { type: 'string', description: 'The response body as text.' },
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'meta.root': () => ({
		id: 'meta.root',
		method: 'GET',
		path: '/',
		request: 'none',
		response: 'json',
		fields: [],
		input: { type: 'object', properties: {}, required: [] },
		output: { $ref: 'root' },
		empty: false,
		bodyAlternatives: [],
	}),
	'migrations.deleteArchiveForAuthenticatedUser': () => ({
		id: 'migrations.deleteArchiveForAuthenticatedUser',
		method: 'DELETE',
		path: '/user/migrations/{migration_id}/archive',
		request: 'none',
		response: 'empty',
		fields: [['migration_id', 'path', 'migration_id']],
		input: {
			type: 'object',
			properties: {
				migration_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the migration.',
				},
			},
			required: ['migration_id'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'migrations.deleteArchiveForOrg': () => ({
		id: 'migrations.deleteArchiveForOrg',
		method: 'DELETE',
		path: '/orgs/{org}/migrations/{migration_id}/archive',
		request: 'none',
		response: 'empty',
		fields: [
			['org', 'path', 'org'],
			['migration_id', 'path', 'migration_id'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				migration_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the migration.',
				},
			},
			required: ['migration_id', 'org'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'migrations.downloadArchiveForOrg': () => ({
		id: 'migrations.downloadArchiveForOrg',
		method: 'GET',
		path: '/orgs/{org}/migrations/{migration_id}/archive',
		request: 'none',
		response: 'file',
		fields: [
			['org', 'path', 'org'],
			['migration_id', 'path', 'migration_id'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				migration_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the migration.',
				},
			},
			required: ['migration_id', 'org'],
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'migrations.getArchiveForAuthenticatedUser': () => ({
		id: 'migrations.getArchiveForAuthenticatedUser',
		method: 'GET',
		path: '/user/migrations/{migration_id}/archive',
		request: 'none',
		response: 'file',
		fields: [['migration_id', 'path', 'migration_id']],
		input: {
			type: 'object',
			properties: {
				migration_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the migration.',
				},
			},
			required: ['migration_id'],
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'migrations.getStatusForAuthenticatedUser': () => ({
		id: 'migrations.getStatusForAuthenticatedUser',
		method: 'GET',
		path: '/user/migrations/{migration_id}',
		request: 'none',
		response: 'json',
		fields: [
			['migration_id', 'path', 'migration_id'],
			['exclude', 'query', 'exclude'],
		],
		input: {
			type: 'object',
			properties: {
				migration_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the migration.',
				},
				exclude: { type: 'array', items: { type: 'string' } },
			},
			required: ['migration_id'],
		},
		output: { $ref: 'migration' },
		empty: false,
		bodyAlternatives: [],
	}),
	'migrations.getStatusForOrg': () => ({
		id: 'migrations.getStatusForOrg',
		method: 'GET',
		path: '/orgs/{org}/migrations/{migration_id}',
		request: 'none',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['migration_id', 'path', 'migration_id'],
			['exclude', 'query', 'exclude'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				migration_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the migration.',
				},
				exclude: {
					type: 'array',
					items: {
						type: 'string',
						description:
							'Allowed values that can be passed to the exclude param.',
						enum: ['repositories'],
					},
					description:
						'Exclude attributes from the API response to improve performance',
				},
			},
			required: ['migration_id', 'org'],
		},
		output: { $ref: 'migration' },
		empty: false,
		bodyAlternatives: [],
	}),
	'migrations.listForAuthenticatedUser': () => ({
		id: 'migrations.listForAuthenticatedUser',
		method: 'GET',
		path: '/user/migrations',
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
		output: { type: 'array', items: { $ref: 'migration' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'migrations.listForOrg': () => ({
		id: 'migrations.listForOrg',
		method: 'GET',
		path: '/orgs/{org}/migrations',
		request: 'none',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['per_page', 'query', 'per_page'],
			['page', 'query', 'page'],
			['exclude', 'query', 'exclude'],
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
				exclude: {
					type: 'array',
					items: {
						type: 'string',
						description:
							'Allowed values that can be passed to the exclude param.',
						enum: ['repositories'],
					},
					description:
						'Exclude attributes from the API response to improve performance',
				},
			},
			required: ['org'],
		},
		output: { type: 'array', items: { $ref: 'migration' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'migrations.listReposForAuthenticatedUser': () => ({
		id: 'migrations.listReposForAuthenticatedUser',
		method: 'GET',
		path: '/user/migrations/{migration_id}/repositories',
		request: 'none',
		response: 'json',
		fields: [
			['migration_id', 'path', 'migration_id'],
			['per_page', 'query', 'per_page'],
			['page', 'query', 'page'],
		],
		input: {
			type: 'object',
			properties: {
				migration_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the migration.',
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
			required: ['migration_id'],
		},
		output: { type: 'array', items: { $ref: 'minimal-repository' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'migrations.listReposForOrg': () => ({
		id: 'migrations.listReposForOrg',
		method: 'GET',
		path: '/orgs/{org}/migrations/{migration_id}/repositories',
		request: 'none',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['migration_id', 'path', 'migration_id'],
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
				migration_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the migration.',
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
			required: ['migration_id', 'org'],
		},
		output: { type: 'array', items: { $ref: 'minimal-repository' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'migrations.startForAuthenticatedUser': () => ({
		id: 'migrations.startForAuthenticatedUser',
		method: 'POST',
		path: '/user/migrations',
		request: 'json',
		response: 'json',
		fields: [
			['lock_repositories', 'body', 'lock_repositories'],
			['exclude_metadata', 'body', 'exclude_metadata'],
			['exclude_git_data', 'body', 'exclude_git_data'],
			['exclude_attachments', 'body', 'exclude_attachments'],
			['exclude_releases', 'body', 'exclude_releases'],
			['exclude_owner_projects', 'body', 'exclude_owner_projects'],
			['org_metadata_only', 'body', 'org_metadata_only'],
			['exclude', 'body', 'exclude'],
			['repositories', 'body', 'repositories'],
		],
		input: {
			type: 'object',
			properties: {
				lock_repositories: {
					type: 'boolean',
					description:
						'Lock the repositories being migrated at the start of the migration',
				},
				exclude_metadata: {
					type: 'boolean',
					description:
						'Indicates whether metadata should be excluded and only git source should be included for the migration.',
				},
				exclude_git_data: {
					type: 'boolean',
					description:
						'Indicates whether the repository git data should be excluded from the migration.',
				},
				exclude_attachments: {
					type: 'boolean',
					description: 'Do not include attachments in the migration',
				},
				exclude_releases: {
					type: 'boolean',
					description: 'Do not include releases in the migration',
				},
				exclude_owner_projects: {
					type: 'boolean',
					description:
						'Indicates whether projects owned by the organization or users should be excluded.',
				},
				org_metadata_only: {
					type: 'boolean',
					description:
						'Indicates whether this should only include organization metadata (repositories array should be empty and will ignore other flags).',
				},
				exclude: {
					type: 'array',
					description:
						'Exclude attributes from the API response to improve performance',
					items: {
						type: 'string',
						description:
							'Allowed values that can be passed to the exclude param.',
						enum: ['repositories'],
					},
				},
				repositories: {
					type: 'array',
					items: {
						type: 'string',
						description: 'Repository path, owner and name',
					},
				},
			},
			required: ['repositories'],
		},
		output: { $ref: 'migration' },
		empty: false,
		bodyAlternatives: [],
	}),
	'migrations.startForOrg': () => ({
		id: 'migrations.startForOrg',
		method: 'POST',
		path: '/orgs/{org}/migrations',
		request: 'json',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['repositories', 'body', 'repositories'],
			['lock_repositories', 'body', 'lock_repositories'],
			['exclude_metadata', 'body', 'exclude_metadata'],
			['exclude_git_data', 'body', 'exclude_git_data'],
			['exclude_attachments', 'body', 'exclude_attachments'],
			['exclude_releases', 'body', 'exclude_releases'],
			['exclude_owner_projects', 'body', 'exclude_owner_projects'],
			['org_metadata_only', 'body', 'org_metadata_only'],
			['exclude', 'body', 'exclude'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				repositories: {
					type: 'array',
					description:
						'A list of arrays indicating which repositories should be migrated.',
					items: { type: 'string' },
				},
				lock_repositories: {
					type: 'boolean',
					description:
						'Indicates whether repositories should be locked (to prevent manipulation) while migrating data.',
				},
				exclude_metadata: {
					type: 'boolean',
					description:
						'Indicates whether metadata should be excluded and only git source should be included for the migration.',
				},
				exclude_git_data: {
					type: 'boolean',
					description:
						'Indicates whether the repository git data should be excluded from the migration.',
				},
				exclude_attachments: {
					type: 'boolean',
					description:
						'Indicates whether attachments should be excluded from the migration (to reduce migration archive file size).',
				},
				exclude_releases: {
					type: 'boolean',
					description:
						'Indicates whether releases should be excluded from the migration (to reduce migration archive file size).',
				},
				exclude_owner_projects: {
					type: 'boolean',
					description:
						'Indicates whether projects owned by the organization or users should be excluded. from the migration.',
				},
				org_metadata_only: {
					type: 'boolean',
					description:
						'Indicates whether this should only include organization metadata (repositories array should be empty and will ignore other flags).',
				},
				exclude: {
					type: 'array',
					description:
						'Exclude related items from being returned in the response in order to improve performance of the request.',
					items: { type: 'string', enum: ['repositories'] },
				},
			},
			required: ['org', 'repositories'],
		},
		output: { $ref: 'migration' },
		empty: false,
		bodyAlternatives: [],
	}),
	'migrations.unlockRepoForAuthenticatedUser': () => ({
		id: 'migrations.unlockRepoForAuthenticatedUser',
		method: 'DELETE',
		path: '/user/migrations/{migration_id}/repos/{repo_name}/lock',
		request: 'none',
		response: 'empty',
		fields: [
			['migration_id', 'path', 'migration_id'],
			['repo_name', 'path', 'repo_name'],
		],
		input: {
			type: 'object',
			properties: {
				migration_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the migration.',
				},
				repo_name: { type: 'string', description: 'repo_name parameter' },
			},
			required: ['migration_id', 'repo_name'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'migrations.unlockRepoForOrg': () => ({
		id: 'migrations.unlockRepoForOrg',
		method: 'DELETE',
		path: '/orgs/{org}/migrations/{migration_id}/repos/{repo_name}/lock',
		request: 'none',
		response: 'empty',
		fields: [
			['org', 'path', 'org'],
			['migration_id', 'path', 'migration_id'],
			['repo_name', 'path', 'repo_name'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				migration_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the migration.',
				},
				repo_name: { type: 'string', description: 'repo_name parameter' },
			},
			required: ['migration_id', 'org', 'repo_name'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'oidc.createOidcCustomPropertyInclusionForEnterprise': () => ({
		id: 'oidc.createOidcCustomPropertyInclusionForEnterprise',
		method: 'POST',
		path: '/enterprises/{enterprise}/actions/oidc/customization/properties/repo',
		request: 'json',
		response: 'json',
		fields: [
			['enterprise', 'path', 'enterprise'],
			['custom_property_name', 'body', 'custom_property_name'],
		],
		input: {
			type: 'object',
			properties: {
				enterprise: {
					type: 'string',
					description: 'The slug version of the enterprise name.',
				},
				custom_property_name: {
					type: 'string',
					description:
						'The name of the custom property to include in the OIDC token',
				},
			},
			required: ['custom_property_name', 'enterprise'],
		},
		output: { $ref: 'oidc-custom-property-inclusion' },
		empty: false,
		bodyAlternatives: [],
	}),
	'oidc.createOidcCustomPropertyInclusionForOrg': () => ({
		id: 'oidc.createOidcCustomPropertyInclusionForOrg',
		method: 'POST',
		path: '/orgs/{org}/actions/oidc/customization/properties/repo',
		request: 'json',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['custom_property_name', 'body', 'custom_property_name'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				custom_property_name: {
					type: 'string',
					description:
						'The name of the custom property to include in the OIDC token',
				},
			},
			required: ['custom_property_name', 'org'],
		},
		output: { $ref: 'oidc-custom-property-inclusion' },
		empty: false,
		bodyAlternatives: [],
	}),
	'oidc.deleteOidcCustomPropertyInclusionForEnterprise': () => ({
		id: 'oidc.deleteOidcCustomPropertyInclusionForEnterprise',
		method: 'DELETE',
		path: '/enterprises/{enterprise}/actions/oidc/customization/properties/repo/{custom_property_name}',
		request: 'none',
		response: 'empty',
		fields: [
			['enterprise', 'path', 'enterprise'],
			['custom_property_name', 'path', 'custom_property_name'],
		],
		input: {
			type: 'object',
			properties: {
				enterprise: {
					type: 'string',
					description: 'The slug version of the enterprise name.',
				},
				custom_property_name: {
					type: 'string',
					description:
						'The name of the custom property to remove from OIDC token inclusion',
				},
			},
			required: ['custom_property_name', 'enterprise'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'oidc.deleteOidcCustomPropertyInclusionForOrg': () => ({
		id: 'oidc.deleteOidcCustomPropertyInclusionForOrg',
		method: 'DELETE',
		path: '/orgs/{org}/actions/oidc/customization/properties/repo/{custom_property_name}',
		request: 'none',
		response: 'empty',
		fields: [
			['org', 'path', 'org'],
			['custom_property_name', 'path', 'custom_property_name'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				custom_property_name: {
					type: 'string',
					description:
						'The name of the custom property to remove from OIDC token inclusion',
				},
			},
			required: ['custom_property_name', 'org'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'oidc.getOidcCustomSubTemplateForOrg': () => ({
		id: 'oidc.getOidcCustomSubTemplateForOrg',
		method: 'GET',
		path: '/orgs/{org}/actions/oidc/customization/sub',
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
		output: { $ref: 'oidc-custom-sub' },
		empty: false,
		bodyAlternatives: [],
	}),
	'oidc.listOidcCustomPropertyInclusionsForEnterprise': () => ({
		id: 'oidc.listOidcCustomPropertyInclusionsForEnterprise',
		method: 'GET',
		path: '/enterprises/{enterprise}/actions/oidc/customization/properties/repo',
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
		output: {
			type: 'array',
			items: { $ref: 'oidc-custom-property-inclusion' },
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'oidc.listOidcCustomPropertyInclusionsForOrg': () => ({
		id: 'oidc.listOidcCustomPropertyInclusionsForOrg',
		method: 'GET',
		path: '/orgs/{org}/actions/oidc/customization/properties/repo',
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
			type: 'array',
			items: { $ref: 'oidc-custom-property-inclusion' },
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'oidc.updateOidcCustomSubTemplateForOrg': () => ({
		id: 'oidc.updateOidcCustomSubTemplateForOrg',
		method: 'PUT',
		path: '/orgs/{org}/actions/oidc/customization/sub',
		request: 'json',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['include_claim_keys', 'body', 'include_claim_keys'],
			['use_immutable_subject', 'body', 'use_immutable_subject'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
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
						'Whether to opt in to the immutable OIDC subject claim format for the organization. When `true`, new OIDC tokens will use a stable, repository-ID-based `sub` claim instead of the name-based format.',
				},
			},
			required: ['org'],
		},
		output: { $ref: 'empty-object' },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgs.assignTeamToOrgRole': () => ({
		id: 'orgs.assignTeamToOrgRole',
		method: 'PUT',
		path: '/orgs/{org}/organization-roles/teams/{team_slug}/{role_id}',
		request: 'none',
		response: 'empty',
		fields: [
			['org', 'path', 'org'],
			['team_slug', 'path', 'team_slug'],
			['role_id', 'path', 'role_id'],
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
				role_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the role.',
				},
			},
			required: ['org', 'role_id', 'team_slug'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'orgs.assignUserToOrgRole': () => ({
		id: 'orgs.assignUserToOrgRole',
		method: 'PUT',
		path: '/orgs/{org}/organization-roles/users/{username}/{role_id}',
		request: 'none',
		response: 'empty',
		fields: [
			['org', 'path', 'org'],
			['username', 'path', 'username'],
			['role_id', 'path', 'role_id'],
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
				role_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the role.',
				},
			},
			required: ['org', 'role_id', 'username'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'orgs.blockUser': () => ({
		id: 'orgs.blockUser',
		method: 'PUT',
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
	'orgs.cancelInvitation': () => ({
		id: 'orgs.cancelInvitation',
		method: 'DELETE',
		path: '/orgs/{org}/invitations/{invitation_id}',
		request: 'none',
		response: 'empty',
		fields: [
			['org', 'path', 'org'],
			['invitation_id', 'path', 'invitation_id'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				invitation_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the invitation.',
				},
			},
			required: ['invitation_id', 'org'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'orgs.checkBlockedUser': () => ({
		id: 'orgs.checkBlockedUser',
		method: 'GET',
		path: '/orgs/{org}/blocks/{username}',
		request: 'none',
		response: 'boolean',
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
	'orgs.checkMembershipForUser': () => ({
		id: 'orgs.checkMembershipForUser',
		method: 'GET',
		path: '/orgs/{org}/members/{username}',
		request: 'none',
		response: 'boolean',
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
	'orgs.checkPublicMembershipForUser': () => ({
		id: 'orgs.checkPublicMembershipForUser',
		method: 'GET',
		path: '/orgs/{org}/public_members/{username}',
		request: 'none',
		response: 'boolean',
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
	'orgs.convertMemberToOutsideCollaborator': () => ({
		id: 'orgs.convertMemberToOutsideCollaborator',
		method: 'PUT',
		path: '/orgs/{org}/outside_collaborators/{username}',
		request: 'json',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['username', 'path', 'username'],
			['async', 'body', 'async'],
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
				async: {
					type: 'boolean',
					description:
						'When set to `true`, the request will be performed asynchronously. Returns a 202 status code when the job is successfully queued.',
				},
			},
			required: ['org', 'username'],
		},
		output: { type: 'object', additionalProperties: false, properties: {} },
		empty: true,
		bodyAlternatives: [],
	}),
	'orgs.createArtifactDeploymentRecord': () => ({
		id: 'orgs.createArtifactDeploymentRecord',
		method: 'POST',
		path: '/orgs/{org}/artifacts/metadata/deployment-record',
		request: 'json',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['name', 'body', 'name'],
			['digest', 'body', 'digest'],
			['version', 'body', 'version'],
			['status', 'body', 'status'],
			['logical_environment', 'body', 'logical_environment'],
			['physical_environment', 'body', 'physical_environment'],
			['cluster', 'body', 'cluster'],
			['deployment_name', 'body', 'deployment_name'],
			['tags', 'body', 'tags'],
			['runtime_risks', 'body', 'runtime_risks'],
			['github_repository', 'body', 'github_repository'],
			['return_records', 'body', 'return_records'],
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
					description: 'The name of the artifact.',
					minLength: 1,
					maxLength: 256,
				},
				digest: {
					type: 'string',
					description: 'The hex encoded digest of the artifact.',
					minLength: 71,
					maxLength: 71,
					pattern: '^sha256:[a-f0-9]{64}$',
				},
				version: {
					type: 'string',
					description: 'The artifact version.',
					minLength: 1,
					maxLength: 100,
				},
				status: {
					type: 'string',
					description:
						'The status of the artifact. Can be either deployed or decommissioned.',
					enum: ['deployed', 'decommissioned'],
				},
				logical_environment: {
					type: 'string',
					description: 'The stage of the deployment.',
					minLength: 1,
					maxLength: 128,
				},
				physical_environment: {
					type: 'string',
					description: 'The physical region of the deployment.',
					maxLength: 128,
				},
				cluster: {
					type: 'string',
					description: 'The deployment cluster.',
					maxLength: 128,
				},
				deployment_name: {
					type: 'string',
					description:
						'The unique identifier for the deployment represented by the new record. To accommodate differing containers and namespaces within a cluster, the following format is recommended: {namespaceName}-{deploymentName}-{containerName}.',
					maxLength: 256,
				},
				tags: {
					type: 'object',
					description: 'The tags associated with the deployment.',
					additionalProperties: { type: 'string' },
				},
				runtime_risks: {
					type: 'array',
					description:
						'A list of runtime risks associated with the deployment.',
					maxItems: 4,
					uniqueItems: true,
					items: {
						type: 'string',
						enum: [
							'critical-resource',
							'internet-exposed',
							'lateral-movement',
							'sensitive-data',
						],
					},
				},
				github_repository: {
					type: 'string',
					description:
						'The name of the GitHub repository associated with the artifact. This should be used when there are no provenance attestations available for the artifact. The repository must belong to the organization specified in the path parameter. If a provenance attestation is available for the artifact, the API will use the repository information from the attestation instead of this parameter.',
					minLength: 1,
					maxLength: 100,
					pattern: '^[A-Za-z0-9.\\-_]+$',
				},
				return_records: {
					type: 'boolean',
					description:
						'If true, the endpoint will return the created or updated record in the response body.',
				},
			},
			required: [
				'deployment_name',
				'digest',
				'logical_environment',
				'name',
				'org',
				'status',
			],
		},
		output: {
			type: 'object',
			required: ['total_count'],
			properties: {
				total_count: {
					type: 'integer',
					description: 'The number of deployment records created',
				},
				deployment_records: {
					type: 'array',
					items: { $ref: 'artifact-deployment-record' },
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'orgs.createArtifactStorageRecord': () => ({
		id: 'orgs.createArtifactStorageRecord',
		method: 'POST',
		path: '/orgs/{org}/artifacts/metadata/storage-record',
		request: 'json',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['name', 'body', 'name'],
			['digest', 'body', 'digest'],
			['version', 'body', 'version'],
			['artifact_url', 'body', 'artifact_url'],
			['path', 'body', 'path'],
			['registry_url', 'body', 'registry_url'],
			['repository', 'body', 'repository'],
			['status', 'body', 'status'],
			['github_repository', 'body', 'github_repository'],
			['return_records', 'body', 'return_records'],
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
					description: 'The name of the artifact.',
					minLength: 1,
					maxLength: 256,
				},
				digest: {
					type: 'string',
					description:
						'The digest of the artifact (algorithm:hex-encoded-digest).',
					minLength: 71,
					maxLength: 71,
					pattern: '^sha256:[a-f0-9]{64}$',
				},
				version: {
					type: 'string',
					description: 'The artifact version.',
					minLength: 1,
					maxLength: 100,
				},
				artifact_url: {
					type: 'string',
					format: 'uri',
					description: 'The URL where the artifact is stored.',
					maxLength: 152,
					pattern: '^https://',
				},
				path: {
					type: 'string',
					format: 'uri',
					description: 'The path of the artifact.',
					maxLength: 512,
				},
				registry_url: {
					type: 'string',
					format: 'uri',
					description: 'The base URL of the artifact registry.',
					minLength: 1,
					maxLength: 256,
					pattern: '^https://',
				},
				repository: {
					type: 'string',
					description: 'The repository name within the registry.',
					maxLength: 128,
				},
				status: {
					type: 'string',
					description: 'The status of the artifact (e.g., active, inactive).',
					enum: ['active', 'eol', 'deleted'],
				},
				github_repository: {
					type: 'string',
					description:
						'The name of the GitHub repository associated with the artifact. This should be used when there are no provenance attestations available for the artifact. The repository must belong to the organization specified in the path parameter. If a provenance attestation is available for the artifact, the API will use the repository information from the attestation instead of this parameter.',
					minLength: 1,
					maxLength: 100,
					pattern: '^[A-Za-z0-9.\\-_]+$',
				},
				return_records: {
					type: 'boolean',
					description:
						'If true, the endpoint will return the created record in the response body.',
				},
			},
			required: ['digest', 'name', 'org', 'registry_url'],
		},
		output: {
			type: 'object',
			required: ['total_count'],
			properties: {
				total_count: { type: 'integer' },
				storage_records: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'integer' },
							name: { type: 'string' },
							digest: { type: 'string' },
							artifact_url: { type: 'string', nullable: true },
							registry_url: { type: 'string' },
							repository: { type: 'string', nullable: true },
							status: { type: 'string' },
							created_at: { type: 'string' },
							updated_at: { type: 'string' },
						},
					},
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'orgs.createClusterDeploymentRecordsJob': () => ({
		id: 'orgs.createClusterDeploymentRecordsJob',
		method: 'POST',
		path: '/orgs/{org}/artifacts/metadata/deployment-record/cluster/{cluster}/jobs',
		request: 'json',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['cluster', 'path', 'cluster'],
			['logical_environment', 'body', 'logical_environment'],
			['physical_environment', 'body', 'physical_environment'],
			['deployments', 'body', 'deployments'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				cluster: {
					type: 'string',
					minLength: 1,
					maxLength: 128,
					pattern: '^[a-zA-Z0-9._-]+$',
					description: 'The cluster name.',
				},
				logical_environment: {
					type: 'string',
					description: 'The stage of the deployment.',
					minLength: 1,
					maxLength: 128,
				},
				physical_environment: {
					type: 'string',
					description: 'The physical region of the deployment.',
					maxLength: 128,
				},
				deployments: {
					type: 'array',
					description: 'The list of deployments to record.',
					maxItems: 5000,
					items: {
						type: 'object',
						required: ['name', 'deployment_name', 'digest'],
						properties: {
							name: {
								type: 'string',
								description: 'The name of the artifact.',
								minLength: 1,
								maxLength: 256,
							},
							digest: {
								type: 'string',
								description: 'The hex encoded digest of the artifact.',
								minLength: 71,
								maxLength: 71,
								pattern: '^sha256:[a-f0-9]{64}$',
							},
							version: {
								type: 'string',
								description: 'The artifact version.',
								maxLength: 100,
							},
							status: {
								type: 'string',
								description: 'The deployment status of the artifact.',
								enum: ['deployed', 'decommissioned'],
							},
							deployment_name: {
								type: 'string',
								description:
									'The unique identifier for the deployment represented by the new record.',
								minLength: 1,
								maxLength: 256,
							},
							github_repository: {
								type: 'string',
								description:
									'The name of the GitHub repository associated with the artifact.',
								maxLength: 100,
								pattern: '^[A-Za-z0-9.\\-_]+$',
							},
							tags: {
								type: 'object',
								description: 'Key-value pairs to tag the deployment record.',
								additionalProperties: { type: 'string' },
							},
							runtime_risks: {
								type: 'array',
								description:
									'A list of runtime risks associated with the deployment.',
								maxItems: 4,
								uniqueItems: true,
								items: {
									type: 'string',
									enum: [
										'critical-resource',
										'internet-exposed',
										'lateral-movement',
										'sensitive-data',
									],
								},
							},
						},
					},
				},
			},
			required: ['cluster', 'deployments', 'logical_environment', 'org'],
		},
		output: {
			type: 'object',
			required: ['job_id'],
			properties: {
				job_id: { type: 'integer', description: 'The ID of the created job.' },
				errors: {
					type: 'array',
					description: 'Deployments that were rejected during authorization.',
					items: { type: 'object' },
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'orgs.createInvitation': () => ({
		id: 'orgs.createInvitation',
		method: 'POST',
		path: '/orgs/{org}/invitations',
		request: 'json',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['invitee_id', 'body', 'invitee_id'],
			['email', 'body', 'email'],
			['role', 'body', 'role'],
			['team_ids', 'body', 'team_ids'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				invitee_id: {
					type: 'integer',
					description:
						'**Required unless you provide `email`**. GitHub user ID for the person you are inviting.',
				},
				email: {
					type: 'string',
					description:
						'**Required unless you provide `invitee_id`**. Email address of the person you are inviting, which can be an existing GitHub user.',
				},
				role: {
					type: 'string',
					description:
						'The role for the new member. * `admin` - Organization owners with full administrative rights to the organization and complete access to all repositories and teams. * `direct_member` - Non-owner organization members with ability to see other members and join teams by invitation. * `billing_manager` - Non-owner organization members with ability to manage the billing settings of your organization. * `reinstate` - The previous role assigned to the invitee before they were removed from your organization. Can be one of the roles listed above. Only works if the invitee was previously part of your...',
					enum: ['admin', 'direct_member', 'billing_manager', 'reinstate'],
				},
				team_ids: {
					type: 'array',
					description:
						'Specify IDs for the teams you want to invite new members to.',
					items: { type: 'integer' },
				},
			},
			required: ['org'],
		},
		output: { $ref: 'organization-invitation' },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgs.createIssueField': () => ({
		id: 'orgs.createIssueField',
		method: 'POST',
		path: '/orgs/{org}/issue-fields',
		request: 'json',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['name', 'body', 'name'],
			['description', 'body', 'description'],
			['data_type', 'body', 'data_type'],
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
				name: { type: 'string', description: 'Name of the issue field.' },
				description: {
					type: 'string',
					nullable: true,
					description: 'Description of the issue field.',
				},
				data_type: {
					type: 'string',
					description: 'The data type of the issue field.',
					enum: ['text', 'date', 'single_select', 'multi_select', 'number'],
				},
				visibility: {
					type: 'string',
					description:
						'The visibility of the issue field. Can be `restricted` (visible to organization members and to collaborators on the repository the field is read through) or `all` (visible to all users who can see issues). `organization_members_only` is deprecated. Use `restricted` instead. Removal will be announced for a future REST API version; existing REST API versions will continue to support this value. Only used when the visibility settings feature is enabled. Defaults to `organization_members_only`.',
					enum: ['organization_members_only', 'all', 'restricted'],
				},
				options: {
					type: 'array',
					nullable: true,
					description:
						"Options for select fields. Required when data_type is 'single_select' or 'multi_select'.",
					items: {
						type: 'object',
						required: ['name', 'color', 'priority'],
						properties: {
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
			required: ['data_type', 'name', 'org'],
		},
		output: { $ref: 'issue-field' },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgs.createIssueType': () => ({
		id: 'orgs.createIssueType',
		method: 'POST',
		path: '/orgs/{org}/issue-types',
		request: 'json',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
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
			required: ['is_enabled', 'name', 'org'],
		},
		output: { $ref: 'issue-type' },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgs.createWebhook': () => ({
		id: 'orgs.createWebhook',
		method: 'POST',
		path: '/orgs/{org}/hooks',
		request: 'json',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['name', 'body', 'name'],
			['config', 'body', 'config'],
			['events', 'body', 'events'],
			['active', 'body', 'active'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				name: { type: 'string', description: 'Must be passed as "web".' },
				config: {
					type: 'object',
					description: 'Key/value pairs to provide settings for this webhook.',
					required: ['url'],
					properties: {
						url: { $ref: 'webhook-config-url' },
						content_type: { $ref: 'webhook-config-content-type' },
						secret: { $ref: 'webhook-config-secret' },
						insecure_ssl: { $ref: 'webhook-config-insecure-ssl' },
						username: { type: 'string' },
						password: { type: 'string' },
					},
				},
				events: {
					type: 'array',
					description:
						'Determines what [events](https://docs.github.com/webhooks/event-payloads) the hook is triggered for. Set to `["*"]` to receive all possible events.',
					items: { type: 'string' },
				},
				active: {
					type: 'boolean',
					description:
						'Determines if notifications are sent when the webhook is triggered. Set to `true` to send notifications.',
				},
			},
			required: ['config', 'name', 'org'],
		},
		output: { $ref: 'org-hook' },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgs.customPropertiesForReposCreateOrUpdateOrganizationDefinition': () => ({
		id: 'orgs.customPropertiesForReposCreateOrUpdateOrganizationDefinition',
		method: 'PUT',
		path: '/orgs/{org}/properties/schema/{custom_property_name}',
		request: 'json',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['custom_property_name', 'path', 'custom_property_name'],
			['value_type', 'body', 'value_type'],
			['required', 'body', 'required'],
			['default_value', 'body', 'default_value'],
			['description', 'body', 'description'],
			['allowed_values', 'body', 'allowed_values'],
			['values_editable_by', 'body', 'values_editable_by'],
			['regex', 'body', 'regex'],
			['require_explicit_values', 'body', 'require_explicit_values'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				custom_property_name: {
					type: 'string',
					description: 'The custom property name',
				},
				value_type: {
					type: 'string',
					description: 'The type of the value for the property',
					enum: [
						'string',
						'single_select',
						'multi_select',
						'true_false',
						'url',
					],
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
			required: ['custom_property_name', 'org', 'value_type'],
		},
		output: { $ref: 'custom-property' },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgs.customPropertiesForReposCreateOrUpdateOrganizationDefinitions': () => ({
		id: 'orgs.customPropertiesForReposCreateOrUpdateOrganizationDefinitions',
		method: 'PATCH',
		path: '/orgs/{org}/properties/schema',
		request: 'json',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['properties', 'body', 'properties'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				properties: {
					type: 'array',
					description: 'The array of custom properties to create or update.',
					minItems: 1,
					maxItems: 100,
					items: { $ref: 'custom-property-batch-item-payload' },
				},
			},
			required: ['org', 'properties'],
		},
		output: { type: 'array', items: { $ref: 'custom-property' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgs.customPropertiesForReposCreateOrUpdateOrganizationValues': () => ({
		id: 'orgs.customPropertiesForReposCreateOrUpdateOrganizationValues',
		method: 'PATCH',
		path: '/orgs/{org}/properties/values',
		request: 'json',
		response: 'empty',
		fields: [
			['org', 'path', 'org'],
			['repository_names', 'body', 'repository_names'],
			['properties', 'body', 'properties'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				repository_names: {
					type: 'array',
					description:
						'The names of repositories that the custom property values will be applied to.',
					minItems: 1,
					maxItems: 30,
					items: { type: 'string' },
				},
				properties: {
					type: 'array',
					description:
						'List of custom property names and associated values to apply to the repositories.',
					items: { $ref: 'custom-property-value' },
				},
			},
			required: ['org', 'properties', 'repository_names'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'orgs.customPropertiesForReposDeleteOrganizationDefinition': () => ({
		id: 'orgs.customPropertiesForReposDeleteOrganizationDefinition',
		method: 'DELETE',
		path: '/orgs/{org}/properties/schema/{custom_property_name}',
		request: 'none',
		response: 'empty',
		fields: [
			['org', 'path', 'org'],
			['custom_property_name', 'path', 'custom_property_name'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				custom_property_name: {
					type: 'string',
					description: 'The custom property name',
				},
			},
			required: ['custom_property_name', 'org'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'orgs.customPropertiesForReposGetOrganizationDefinition': () => ({
		id: 'orgs.customPropertiesForReposGetOrganizationDefinition',
		method: 'GET',
		path: '/orgs/{org}/properties/schema/{custom_property_name}',
		request: 'none',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['custom_property_name', 'path', 'custom_property_name'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				custom_property_name: {
					type: 'string',
					description: 'The custom property name',
				},
			},
			required: ['custom_property_name', 'org'],
		},
		output: { $ref: 'custom-property' },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgs.customPropertiesForReposGetOrganizationDefinitions': () => ({
		id: 'orgs.customPropertiesForReposGetOrganizationDefinitions',
		method: 'GET',
		path: '/orgs/{org}/properties/schema',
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
		output: { type: 'array', items: { $ref: 'custom-property' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgs.customPropertiesForReposGetOrganizationValues': () => ({
		id: 'orgs.customPropertiesForReposGetOrganizationValues',
		method: 'GET',
		path: '/orgs/{org}/properties/values',
		request: 'none',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['per_page', 'query', 'per_page'],
			['page', 'query', 'page'],
			['repository_query', 'query', 'repository_query'],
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
				repository_query: {
					type: 'string',
					description:
						'Finds repositories in the organization with a query containing one or more search keywords and qualifiers. Qualifiers allow you to limit your search to specific areas of GitHub. The REST API supports the same qualifiers as the web interface for GitHub. To learn more about the format of the query, see [Constructing a search query](https://docs.github.com/rest/search/search#constructing-a-search-query). See "[Searching for repositories](https://docs.github.com/articles/searching-for-repositories/)" for a detailed list of qualifiers.',
				},
			},
			required: ['org'],
		},
		output: {
			type: 'array',
			items: { $ref: 'org-repo-custom-property-values' },
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'orgs.delete': () => ({
		id: 'orgs.delete',
		method: 'DELETE',
		path: '/orgs/{org}',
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
		output: { type: 'object' },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgs.deleteAttestationsBulk': () => ({
		id: 'orgs.deleteAttestationsBulk',
		method: 'POST',
		path: '/orgs/{org}/attestations/delete-request',
		request: 'json',
		response: 'empty',
		fields: [
			['org', 'path', 'org'],
			['subject_digests', 'body', 'subject_digests'],
			['attestation_ids', 'body', 'attestation_ids'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				subject_digests: {
					type: 'array',
					description:
						'List of subject digests associated with the artifact attestations to delete.',
					minItems: 1,
					maxItems: 1024,
					items: { type: 'string' },
				},
				attestation_ids: {
					type: 'array',
					description:
						'List of unique IDs associated with the artifact attestations to delete.',
					minItems: 1,
					maxItems: 1024,
					items: { type: 'integer' },
				},
			},
			required: ['org'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'orgs.deleteAttestationsById': () => ({
		id: 'orgs.deleteAttestationsById',
		method: 'DELETE',
		path: '/orgs/{org}/attestations/{attestation_id}',
		request: 'none',
		response: 'empty',
		fields: [
			['org', 'path', 'org'],
			['attestation_id', 'path', 'attestation_id'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				attestation_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'Attestation ID',
				},
			},
			required: ['attestation_id', 'org'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'orgs.deleteAttestationsBySubjectDigest': () => ({
		id: 'orgs.deleteAttestationsBySubjectDigest',
		method: 'DELETE',
		path: '/orgs/{org}/attestations/digest/{subject_digest}',
		request: 'none',
		response: 'empty',
		fields: [
			['org', 'path', 'org'],
			['subject_digest', 'path', 'subject_digest'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				subject_digest: { type: 'string', description: 'Subject Digest' },
			},
			required: ['org', 'subject_digest'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'orgs.deleteIssueField': () => ({
		id: 'orgs.deleteIssueField',
		method: 'DELETE',
		path: '/orgs/{org}/issue-fields/{issue_field_id}',
		request: 'none',
		response: 'empty',
		fields: [
			['org', 'path', 'org'],
			['issue_field_id', 'path', 'issue_field_id'],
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
			},
			required: ['issue_field_id', 'org'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'orgs.deleteIssueType': () => ({
		id: 'orgs.deleteIssueType',
		method: 'DELETE',
		path: '/orgs/{org}/issue-types/{issue_type_id}',
		request: 'none',
		response: 'empty',
		fields: [
			['org', 'path', 'org'],
			['issue_type_id', 'path', 'issue_type_id'],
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
			},
			required: ['issue_type_id', 'org'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'orgs.deleteWebhook': () => ({
		id: 'orgs.deleteWebhook',
		method: 'DELETE',
		path: '/orgs/{org}/hooks/{hook_id}',
		request: 'none',
		response: 'empty',
		fields: [
			['org', 'path', 'org'],
			['hook_id', 'path', 'hook_id'],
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
			},
			required: ['hook_id', 'org'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'orgs.disableSelectedRepositoryImmutableReleasesOrganization': () => ({
		id: 'orgs.disableSelectedRepositoryImmutableReleasesOrganization',
		method: 'DELETE',
		path: '/orgs/{org}/settings/immutable-releases/repositories/{repository_id}',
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
	'orgs.enableSelectedRepositoryImmutableReleasesOrganization': () => ({
		id: 'orgs.enableSelectedRepositoryImmutableReleasesOrganization',
		method: 'PUT',
		path: '/orgs/{org}/settings/immutable-releases/repositories/{repository_id}',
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
	'orgs.externalPropertiesForReposCreateOrUpdateOrganizationValues': () => ({
		id: 'orgs.externalPropertiesForReposCreateOrUpdateOrganizationValues',
		method: 'PATCH',
		path: '/orgs/{org}/properties/installations/values',
		request: 'json',
		response: 'empty',
		fields: [
			['org', 'path', 'org'],
			['repository_names', 'body', 'repository_names'],
			['properties', 'body', 'properties'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				repository_names: {
					type: 'array',
					description:
						'The names of repositories that the external custom property values will be applied to.',
					minItems: 1,
					maxItems: 30,
					items: { type: 'string' },
				},
				properties: {
					type: 'array',
					description:
						'List of external custom property names and associated values to apply to the repositories.',
					items: { $ref: 'custom-property-value' },
				},
			},
			required: ['org', 'properties', 'repository_names'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'orgs.externalPropertiesForReposCreateOrUpdateValuesForOrganizationProperty':
		() => ({
			id: 'orgs.externalPropertiesForReposCreateOrUpdateValuesForOrganizationProperty',
			method: 'PATCH',
			path: '/orgs/{org}/properties/installations/values/{property_name}',
			request: 'json',
			response: 'empty',
			fields: [
				['org', 'path', 'org'],
				['property_name', 'path', 'property_name'],
				['repository_values', 'body', 'repository_values'],
			],
			input: {
				type: 'object',
				properties: {
					org: {
						type: 'string',
						description:
							'The organization name. The name is not case sensitive.',
					},
					property_name: {
						type: 'string',
						description: 'The name of the external custom property',
					},
					repository_values: {
						type: 'array',
						description:
							'The names of repositories and the values that the named external custom property will be set to.',
						minItems: 1,
						maxItems: 100,
						items: { $ref: 'repository-external-property-payload' },
					},
				},
				required: ['org', 'property_name', 'repository_values'],
			},
			empty: true,
			bodyAlternatives: [],
		}),
	'orgs.externalPropertiesForReposDeleteOrganizationValues': () => ({
		id: 'orgs.externalPropertiesForReposDeleteOrganizationValues',
		method: 'DELETE',
		path: '/orgs/{org}/properties/installations/values/{property_name}',
		request: 'none',
		response: 'empty',
		fields: [
			['org', 'path', 'org'],
			['property_name', 'path', 'property_name'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				property_name: {
					type: 'string',
					description: 'The name of the external custom property',
				},
			},
			required: ['org', 'property_name'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'orgs.externalPropertiesForReposGetOrganizationAppInstallations': () => ({
		id: 'orgs.externalPropertiesForReposGetOrganizationAppInstallations',
		method: 'GET',
		path: '/orgs/{org}/properties/installations',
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
			type: 'array',
			items: { $ref: 'organization-external-property-installation' },
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'orgs.externalPropertiesForReposGetOrganizationDefinitions': () => ({
		id: 'orgs.externalPropertiesForReposGetOrganizationDefinitions',
		method: 'GET',
		path: '/orgs/{org}/properties/installations/schema',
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
		output: { type: 'array', items: { $ref: 'external-property' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgs.externalPropertiesForReposRegisterOrganizationAppInstallation': () => ({
		id: 'orgs.externalPropertiesForReposRegisterOrganizationAppInstallation',
		method: 'POST',
		path: '/orgs/{org}/properties/installations',
		request: 'json',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['installation_id', 'body', 'installation_id'],
			['display_name', 'body', 'display_name'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				installation_id: {
					type: 'integer',
					description:
						'The unique identifier of the GitHub App installation to register for managing external custom properties. When authenticating as a GitHub App installation, this defaults to the authenticated installation and can be omitted. It is required for all other callers (users and fine-grained personal access tokens).',
				},
				display_name: {
					type: 'string',
					description:
						"The display name for this app installation's external custom properties in the organization. Must be 1 to 15 characters and contain only letters and numbers. Capitalization is preserved as entered. This can't be changed after the app installation is registered.",
					minLength: 1,
					maxLength: 15,
					pattern: '^[a-zA-Z0-9]+$',
				},
			},
			required: ['display_name', 'org'],
		},
		output: { $ref: 'organization-external-property-installation' },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgs.get': () => ({
		id: 'orgs.get',
		method: 'GET',
		path: '/orgs/{org}',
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
		output: { $ref: 'organization-full' },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgs.getClusterDeploymentRecordsJob': () => ({
		id: 'orgs.getClusterDeploymentRecordsJob',
		method: 'GET',
		path: '/orgs/{org}/artifacts/metadata/deployment-record/cluster/{cluster}/jobs/{job_id}',
		request: 'none',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['cluster', 'path', 'cluster'],
			['job_id', 'path', 'job_id'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				cluster: {
					type: 'string',
					minLength: 1,
					maxLength: 128,
					pattern: '^[a-zA-Z0-9._-]+$',
					description: 'The cluster name.',
				},
				job_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The ID of the job.',
				},
			},
			required: ['cluster', 'job_id', 'org'],
		},
		output: {
			type: 'object',
			required: ['job_id', 'status'],
			properties: {
				job_id: { type: 'integer', description: 'The ID of the job.' },
				status: {
					type: 'string',
					description: 'The current status of the job.',
					enum: ['pending', 'processing', 'completed', 'failed'],
				},
				started_at: {
					type: 'string',
					format: 'date-time',
					description:
						'When the job started processing (only present when processing, completed, or failed).',
				},
				total_count: {
					type: 'integer',
					description:
						'The number of records successfully mutated (only present when completed).',
				},
				errors: {
					type: 'array',
					description:
						'Processing errors (only present when completed or failed).',
					items: { type: 'object' },
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'orgs.getImmutableReleasesSettings': () => ({
		id: 'orgs.getImmutableReleasesSettings',
		method: 'GET',
		path: '/orgs/{org}/settings/immutable-releases',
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
		output: { $ref: 'immutable-releases-organization-settings' },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgs.getImmutableReleasesSettingsRepositories': () => ({
		id: 'orgs.getImmutableReleasesSettingsRepositories',
		method: 'GET',
		path: '/orgs/{org}/settings/immutable-releases/repositories',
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
			required: ['total_count', 'repositories'],
			properties: {
				total_count: { type: 'integer' },
				repositories: { type: 'array', items: { $ref: 'minimal-repository' } },
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'orgs.getMembershipForAuthenticatedUser': () => ({
		id: 'orgs.getMembershipForAuthenticatedUser',
		method: 'GET',
		path: '/user/memberships/orgs/{org}',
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
		output: { $ref: 'org-membership' },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgs.getMembershipForUser': () => ({
		id: 'orgs.getMembershipForUser',
		method: 'GET',
		path: '/orgs/{org}/memberships/{username}',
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
		output: { $ref: 'org-membership' },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgs.getOrgRole': () => ({
		id: 'orgs.getOrgRole',
		method: 'GET',
		path: '/orgs/{org}/organization-roles/{role_id}',
		request: 'none',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['role_id', 'path', 'role_id'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				role_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the role.',
				},
			},
			required: ['org', 'role_id'],
		},
		output: { $ref: 'organization-role' },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgs.getOrgRulesetHistory': () => ({
		id: 'orgs.getOrgRulesetHistory',
		method: 'GET',
		path: '/orgs/{org}/rulesets/{ruleset_id}/history',
		request: 'none',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['per_page', 'query', 'per_page'],
			['page', 'query', 'page'],
			['ruleset_id', 'path', 'ruleset_id'],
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
				ruleset_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The ID of the ruleset.',
				},
			},
			required: ['org', 'ruleset_id'],
		},
		output: { type: 'array', items: { $ref: 'ruleset-version' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgs.getOrgRulesetVersion': () => ({
		id: 'orgs.getOrgRulesetVersion',
		method: 'GET',
		path: '/orgs/{org}/rulesets/{ruleset_id}/history/{version_id}',
		request: 'none',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['ruleset_id', 'path', 'ruleset_id'],
			['version_id', 'path', 'version_id'],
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
				version_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The ID of the version',
				},
			},
			required: ['org', 'ruleset_id', 'version_id'],
		},
		output: { $ref: 'ruleset-version-with-state' },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgs.getWebhook': () => ({
		id: 'orgs.getWebhook',
		method: 'GET',
		path: '/orgs/{org}/hooks/{hook_id}',
		request: 'none',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['hook_id', 'path', 'hook_id'],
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
			},
			required: ['hook_id', 'org'],
		},
		output: { $ref: 'org-hook' },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgs.getWebhookConfigForOrg': () => ({
		id: 'orgs.getWebhookConfigForOrg',
		method: 'GET',
		path: '/orgs/{org}/hooks/{hook_id}/config',
		request: 'none',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['hook_id', 'path', 'hook_id'],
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
			},
			required: ['hook_id', 'org'],
		},
		output: { $ref: 'webhook-config' },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgs.getWebhookDelivery': () => ({
		id: 'orgs.getWebhookDelivery',
		method: 'GET',
		path: '/orgs/{org}/hooks/{hook_id}/deliveries/{delivery_id}',
		request: 'none',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['hook_id', 'path', 'hook_id'],
			['delivery_id', 'path', 'delivery_id'],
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
				delivery_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
				},
			},
			required: ['delivery_id', 'hook_id', 'org'],
		},
		output: { $ref: 'hook-delivery' },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgs.list': () => ({
		id: 'orgs.list',
		method: 'GET',
		path: '/organizations',
		request: 'none',
		response: 'json',
		fields: [
			['since', 'query', 'since'],
			['per_page', 'query', 'per_page'],
		],
		input: {
			type: 'object',
			properties: {
				since: {
					type: 'integer',
					description:
						'An organization ID. Only return organizations with an ID greater than this ID.',
				},
				per_page: {
					type: 'integer',
					description:
						'The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
				},
			},
			required: [],
		},
		output: { type: 'array', items: { $ref: 'organization-simple' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgs.listAppInstallations': () => ({
		id: 'orgs.listAppInstallations',
		method: 'GET',
		path: '/orgs/{org}/installations',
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
			required: ['total_count', 'installations'],
			properties: {
				total_count: { type: 'integer' },
				installations: { type: 'array', items: { $ref: 'installation' } },
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'orgs.listArtifactDeploymentRecords': () => ({
		id: 'orgs.listArtifactDeploymentRecords',
		method: 'GET',
		path: '/orgs/{org}/artifacts/{subject_digest}/metadata/deployment-records',
		request: 'none',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['subject_digest', 'path', 'subject_digest'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				subject_digest: {
					type: 'string',
					minLength: 71,
					maxLength: 71,
					pattern: '^sha256:[a-f0-9]{64}$',
					description:
						'The SHA256 digest of the artifact, in the form `sha256:HEX_DIGEST`.',
				},
			},
			required: ['org', 'subject_digest'],
		},
		output: {
			type: 'object',
			properties: {
				total_count: {
					type: 'integer',
					description:
						'The number of deployment records for this digest and organization',
				},
				deployment_records: {
					type: 'array',
					items: { $ref: 'artifact-deployment-record' },
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'orgs.listArtifactStorageRecords': () => ({
		id: 'orgs.listArtifactStorageRecords',
		method: 'GET',
		path: '/orgs/{org}/artifacts/{subject_digest}/metadata/storage-records',
		request: 'none',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['subject_digest', 'path', 'subject_digest'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				subject_digest: {
					type: 'string',
					minLength: 71,
					maxLength: 71,
					pattern: '^sha256:[a-f0-9]{64}$',
					description:
						"The parameter should be set to the attestation's subject's SHA256 digest, in the form `sha256:HEX_DIGEST`.",
				},
			},
			required: ['org', 'subject_digest'],
		},
		output: {
			type: 'object',
			properties: {
				total_count: {
					type: 'integer',
					description:
						'The number of storage records for this digest and organization',
				},
				storage_records: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'integer' },
							name: { type: 'string' },
							digest: { type: 'string' },
							artifact_url: { type: 'string' },
							registry_url: { type: 'string' },
							repository: { type: 'string' },
							status: { type: 'string' },
							created_at: { type: 'string' },
							updated_at: { type: 'string' },
						},
					},
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'orgs.listAttestationRepositories': () => ({
		id: 'orgs.listAttestationRepositories',
		method: 'GET',
		path: '/orgs/{org}/attestations/repositories',
		request: 'none',
		response: 'json',
		fields: [
			['per_page', 'query', 'per_page'],
			['before', 'query', 'before'],
			['after', 'query', 'after'],
			['org', 'path', 'org'],
			['predicate_type', 'query', 'predicate_type'],
		],
		input: {
			type: 'object',
			properties: {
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
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				predicate_type: {
					type: 'string',
					description:
						'Optional filter for fetching attestations with a given predicate type. This option accepts `provenance`, `sbom`, `release`, or freeform text for custom predicate types.',
				},
			},
			required: ['org'],
		},
		output: {
			type: 'array',
			items: {
				type: 'object',
				properties: { id: { type: 'integer' }, name: { type: 'string' } },
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'orgs.listAttestations': () => ({
		id: 'orgs.listAttestations',
		method: 'GET',
		path: '/orgs/{org}/attestations/{subject_digest}',
		request: 'none',
		response: 'json',
		fields: [
			['per_page', 'query', 'per_page'],
			['before', 'query', 'before'],
			['after', 'query', 'after'],
			['org', 'path', 'org'],
			['subject_digest', 'path', 'subject_digest'],
			['predicate_type', 'query', 'predicate_type'],
		],
		input: {
			type: 'object',
			properties: {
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
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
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
			required: ['org', 'subject_digest'],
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
								nullable: true,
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
	'orgs.listAttestationsBulk': () => ({
		id: 'orgs.listAttestationsBulk',
		method: 'POST',
		path: '/orgs/{org}/attestations/bulk-list',
		request: 'json',
		response: 'json',
		fields: [
			['per_page', 'query', 'per_page'],
			['before', 'query', 'before'],
			['after', 'query', 'after'],
			['org', 'path', 'org'],
			['subject_digests', 'body', 'subject_digests'],
			['predicate_type', 'body', 'predicate_type'],
		],
		input: {
			type: 'object',
			properties: {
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
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				subject_digests: {
					type: 'array',
					description: 'List of subject digests to fetch attestations for.',
					minItems: 1,
					maxItems: 1024,
					items: { type: 'string' },
				},
				predicate_type: {
					type: 'string',
					description:
						'Optional filter for fetching attestations with a given predicate type. This option accepts `provenance`, `sbom`, `release`, or freeform text for custom predicate types.',
				},
			},
			required: ['org', 'subject_digests'],
		},
		output: {
			type: 'object',
			properties: {
				attestations_subject_digests: {
					type: 'object',
					description: 'Mapping of subject digest to bundles.',
					additionalProperties: {
						type: 'array',
						nullable: true,
						items: {
							type: 'object',
							properties: {
								bundle: {
									type: 'object',
									description: 'The bundle of the attestation.',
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
							},
						},
					},
				},
				page_info: {
					type: 'object',
					description: 'Information about the current page.',
					properties: {
						has_next: {
							type: 'boolean',
							description: 'Indicates whether there is a next page.',
						},
						has_previous: {
							type: 'boolean',
							description: 'Indicates whether there is a previous page.',
						},
						next: {
							type: 'string',
							description: 'The cursor to the next page.',
						},
						previous: {
							type: 'string',
							description: 'The cursor to the previous page.',
						},
					},
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'orgs.listBlockedUsers': () => ({
		id: 'orgs.listBlockedUsers',
		method: 'GET',
		path: '/orgs/{org}/blocks',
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
		output: { type: 'array', items: { $ref: 'simple-user' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgs.listFailedInvitations': () => ({
		id: 'orgs.listFailedInvitations',
		method: 'GET',
		path: '/orgs/{org}/failed_invitations',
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
		output: { type: 'array', items: { $ref: 'organization-invitation' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgs.listForAuthenticatedUser': () => ({
		id: 'orgs.listForAuthenticatedUser',
		method: 'GET',
		path: '/user/orgs',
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
		output: { type: 'array', items: { $ref: 'organization-simple' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgs.listForUser': () => ({
		id: 'orgs.listForUser',
		method: 'GET',
		path: '/users/{username}/orgs',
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
		output: { type: 'array', items: { $ref: 'organization-simple' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgs.listInvitationTeams': () => ({
		id: 'orgs.listInvitationTeams',
		method: 'GET',
		path: '/orgs/{org}/invitations/{invitation_id}/teams',
		request: 'none',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['invitation_id', 'path', 'invitation_id'],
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
				invitation_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the invitation.',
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
			required: ['invitation_id', 'org'],
		},
		output: { type: 'array', items: { $ref: 'team' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgs.listIssueFields': () => ({
		id: 'orgs.listIssueFields',
		method: 'GET',
		path: '/orgs/{org}/issue-fields',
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
		output: { type: 'array', items: { $ref: 'issue-field' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgs.listIssueTypes': () => ({
		id: 'orgs.listIssueTypes',
		method: 'GET',
		path: '/orgs/{org}/issue-types',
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
		output: { type: 'array', items: { $ref: 'issue-type' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgs.listMembers': () => ({
		id: 'orgs.listMembers',
		method: 'GET',
		path: '/orgs/{org}/members',
		request: 'none',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['filter', 'query', 'filter'],
			['role', 'query', 'role'],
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
					enum: ['2fa_disabled', '2fa_insecure', 'all'],
					description:
						'Filter members returned in the list. `2fa_disabled` means that only members without [two-factor authentication](https://github.com/blog/1614-two-factor-authentication) enabled will be returned. `2fa_insecure` means that only members with [insecure 2FA methods](https://docs.github.com/organizations/keeping-your-organization-secure/managing-two-factor-authentication-for-your-organization/requiring-two-factor-authentication-in-your-organization#requiring-secure-methods-of-two-factor-authentication-in-your-organization) will be returned. These options are only available for organization owners.',
				},
				role: {
					type: 'string',
					enum: ['all', 'admin', 'member'],
					description: 'Filter members returned by their role.',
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
		output: { type: 'array', items: { $ref: 'simple-user' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgs.listMembershipsForAuthenticatedUser': () => ({
		id: 'orgs.listMembershipsForAuthenticatedUser',
		method: 'GET',
		path: '/user/memberships/orgs',
		request: 'none',
		response: 'json',
		fields: [
			['state', 'query', 'state'],
			['per_page', 'query', 'per_page'],
			['page', 'query', 'page'],
		],
		input: {
			type: 'object',
			properties: {
				state: {
					type: 'string',
					enum: ['active', 'pending'],
					description:
						'Indicates the state of the memberships to return. If not specified, the API returns both active and pending memberships.',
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
		output: { type: 'array', items: { $ref: 'org-membership' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgs.listOrgRoleTeams': () => ({
		id: 'orgs.listOrgRoleTeams',
		method: 'GET',
		path: '/orgs/{org}/organization-roles/{role_id}/teams',
		request: 'none',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['role_id', 'path', 'role_id'],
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
				role_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the role.',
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
			required: ['org', 'role_id'],
		},
		output: {
			type: 'array',
			description: 'List of teams assigned to the organization role',
			items: { $ref: 'team-role-assignment' },
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'orgs.listOrgRoleUsers': () => ({
		id: 'orgs.listOrgRoleUsers',
		method: 'GET',
		path: '/orgs/{org}/organization-roles/{role_id}/users',
		request: 'none',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['role_id', 'path', 'role_id'],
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
				role_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the role.',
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
			required: ['org', 'role_id'],
		},
		output: {
			type: 'array',
			description: 'List of users assigned to the organization role',
			items: { $ref: 'user-role-assignment' },
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'orgs.listOrgRoles': () => ({
		id: 'orgs.listOrgRoles',
		method: 'GET',
		path: '/orgs/{org}/organization-roles',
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
			properties: {
				total_count: {
					type: 'integer',
					description:
						'The total number of organization roles available to the organization.',
				},
				roles: {
					type: 'array',
					description:
						'The list of organization roles available to the organization.',
					items: { $ref: 'organization-role' },
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'orgs.listOutsideCollaborators': () => ({
		id: 'orgs.listOutsideCollaborators',
		method: 'GET',
		path: '/orgs/{org}/outside_collaborators',
		request: 'none',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['filter', 'query', 'filter'],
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
					enum: ['2fa_disabled', '2fa_insecure', 'all'],
					description:
						'Filter the list of outside collaborators. `2fa_disabled` means that only outside collaborators without [two-factor authentication](https://github.com/blog/1614-two-factor-authentication) enabled will be returned. `2fa_insecure` means that only outside collaborators with [insecure 2FA methods](https://docs.github.com/organizations/keeping-your-organization-secure/managing-two-factor-authentication-for-your-organization/requiring-two-factor-authentication-in-your-organization#requiring-secure-methods-of-two-factor-authentication-in-your-organization) will be returned.',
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
		output: { type: 'array', items: { $ref: 'simple-user' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgs.listPatGrantRepositories': () => ({
		id: 'orgs.listPatGrantRepositories',
		method: 'GET',
		path: '/orgs/{org}/personal-access-tokens/{pat_id}/repositories',
		request: 'none',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['pat_id', 'path', 'pat_id'],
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
				pat_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description:
						'Unique identifier of the fine-grained personal access token.',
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
			required: ['org', 'pat_id'],
		},
		output: { type: 'array', items: { $ref: 'minimal-repository' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgs.listPatGrantRequestRepositories': () => ({
		id: 'orgs.listPatGrantRequestRepositories',
		method: 'GET',
		path: '/orgs/{org}/personal-access-token-requests/{pat_request_id}/repositories',
		request: 'none',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['pat_request_id', 'path', 'pat_request_id'],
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
				pat_request_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description:
						'Unique identifier of the request for access via fine-grained personal access token.',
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
			required: ['org', 'pat_request_id'],
		},
		output: { type: 'array', items: { $ref: 'minimal-repository' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgs.listPatGrantRequests': () => ({
		id: 'orgs.listPatGrantRequests',
		method: 'GET',
		path: '/orgs/{org}/personal-access-token-requests',
		request: 'none',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['per_page', 'query', 'per_page'],
			['page', 'query', 'page'],
			['sort', 'query', 'sort'],
			['direction', 'query', 'direction'],
			['owner', 'query', 'owner'],
			['repository', 'query', 'repository'],
			['permission', 'query', 'permission'],
			['last_used_before', 'query', 'last_used_before'],
			['last_used_after', 'query', 'last_used_after'],
			['token_id', 'query', 'token_id'],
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
				sort: {
					type: 'string',
					enum: ['created_at'],
					description: 'The property by which to sort the results.',
				},
				direction: {
					type: 'string',
					enum: ['asc', 'desc'],
					description: 'The direction to sort the results by.',
				},
				owner: {
					type: 'array',
					maxItems: 10,
					items: { type: 'string' },
					description:
						'A list of owner usernames to use to filter the results.',
				},
				repository: {
					type: 'string',
					description:
						'The name of the repository to use to filter the results.',
				},
				permission: {
					type: 'string',
					description: 'The permission to use to filter the results.',
				},
				last_used_before: {
					type: 'string',
					format: 'date-time',
					description:
						'Only show fine-grained personal access tokens used before the given time. This is a timestamp in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format: `YYYY-MM-DDTHH:MM:SSZ`.',
				},
				last_used_after: {
					type: 'string',
					format: 'date-time',
					description:
						'Only show fine-grained personal access tokens used after the given time. This is a timestamp in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format: `YYYY-MM-DDTHH:MM:SSZ`.',
				},
				token_id: {
					type: 'array',
					maxItems: 50,
					items: { type: 'string' },
					description: 'The ID of the token',
				},
			},
			required: ['org'],
		},
		output: {
			type: 'array',
			items: { $ref: 'organization-programmatic-access-grant-request' },
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'orgs.listPatGrants': () => ({
		id: 'orgs.listPatGrants',
		method: 'GET',
		path: '/orgs/{org}/personal-access-tokens',
		request: 'none',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['per_page', 'query', 'per_page'],
			['page', 'query', 'page'],
			['sort', 'query', 'sort'],
			['direction', 'query', 'direction'],
			['owner', 'query', 'owner'],
			['repository', 'query', 'repository'],
			['permission', 'query', 'permission'],
			['last_used_before', 'query', 'last_used_before'],
			['last_used_after', 'query', 'last_used_after'],
			['token_id', 'query', 'token_id'],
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
				sort: {
					type: 'string',
					enum: ['created_at'],
					description: 'The property by which to sort the results.',
				},
				direction: {
					type: 'string',
					enum: ['asc', 'desc'],
					description: 'The direction to sort the results by.',
				},
				owner: {
					type: 'array',
					maxItems: 10,
					items: { type: 'string' },
					description:
						'A list of owner usernames to use to filter the results.',
				},
				repository: {
					type: 'string',
					description:
						'The name of the repository to use to filter the results.',
				},
				permission: {
					type: 'string',
					description: 'The permission to use to filter the results.',
				},
				last_used_before: {
					type: 'string',
					format: 'date-time',
					description:
						'Only show fine-grained personal access tokens used before the given time. This is a timestamp in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format: `YYYY-MM-DDTHH:MM:SSZ`.',
				},
				last_used_after: {
					type: 'string',
					format: 'date-time',
					description:
						'Only show fine-grained personal access tokens used after the given time. This is a timestamp in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format: `YYYY-MM-DDTHH:MM:SSZ`.',
				},
				token_id: {
					type: 'array',
					maxItems: 50,
					items: { type: 'string' },
					description: 'The ID of the token',
				},
			},
			required: ['org'],
		},
		output: {
			type: 'array',
			items: { $ref: 'organization-programmatic-access-grant' },
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'orgs.listPendingInvitations': () => ({
		id: 'orgs.listPendingInvitations',
		method: 'GET',
		path: '/orgs/{org}/invitations',
		request: 'none',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['per_page', 'query', 'per_page'],
			['page', 'query', 'page'],
			['role', 'query', 'role'],
			['invitation_source', 'query', 'invitation_source'],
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
				role: {
					type: 'string',
					enum: [
						'all',
						'admin',
						'direct_member',
						'billing_manager',
						'hiring_manager',
					],
					description: 'Filter invitations by their member role.',
				},
				invitation_source: {
					type: 'string',
					enum: ['all', 'member', 'scim'],
					description: 'Filter invitations by their invitation source.',
				},
			},
			required: ['org'],
		},
		output: { type: 'array', items: { $ref: 'organization-invitation' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgs.listPublicMembers': () => ({
		id: 'orgs.listPublicMembers',
		method: 'GET',
		path: '/orgs/{org}/public_members',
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
		output: { type: 'array', items: { $ref: 'simple-user' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgs.listWebhookDeliveries': () => ({
		id: 'orgs.listWebhookDeliveries',
		method: 'GET',
		path: '/orgs/{org}/hooks/{hook_id}/deliveries',
		request: 'none',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['hook_id', 'path', 'hook_id'],
			['per_page', 'query', 'per_page'],
			['cursor', 'query', 'cursor'],
			['status', 'query', 'status'],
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
			required: ['hook_id', 'org'],
		},
		output: { type: 'array', items: { $ref: 'hook-delivery-item' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgs.listWebhooks': () => ({
		id: 'orgs.listWebhooks',
		method: 'GET',
		path: '/orgs/{org}/hooks',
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
		output: { type: 'array', items: { $ref: 'org-hook' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgs.pingWebhook': () => ({
		id: 'orgs.pingWebhook',
		method: 'POST',
		path: '/orgs/{org}/hooks/{hook_id}/pings',
		request: 'none',
		response: 'empty',
		fields: [
			['org', 'path', 'org'],
			['hook_id', 'path', 'hook_id'],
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
			},
			required: ['hook_id', 'org'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'orgs.redeliverWebhookDelivery': () => ({
		id: 'orgs.redeliverWebhookDelivery',
		method: 'POST',
		path: '/orgs/{org}/hooks/{hook_id}/deliveries/{delivery_id}/attempts',
		request: 'none',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['hook_id', 'path', 'hook_id'],
			['delivery_id', 'path', 'delivery_id'],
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
				delivery_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
				},
			},
			required: ['delivery_id', 'hook_id', 'org'],
		},
		output: { type: 'object' },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgs.removeMember': () => ({
		id: 'orgs.removeMember',
		method: 'DELETE',
		path: '/orgs/{org}/members/{username}',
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
	'orgs.removeMembershipForUser': () => ({
		id: 'orgs.removeMembershipForUser',
		method: 'DELETE',
		path: '/orgs/{org}/memberships/{username}',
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
	'orgs.removeOutsideCollaborator': () => ({
		id: 'orgs.removeOutsideCollaborator',
		method: 'DELETE',
		path: '/orgs/{org}/outside_collaborators/{username}',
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
	'orgs.removePublicMembershipForAuthenticatedUser': () => ({
		id: 'orgs.removePublicMembershipForAuthenticatedUser',
		method: 'DELETE',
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
	'orgs.reviewPatGrantRequest': () => ({
		id: 'orgs.reviewPatGrantRequest',
		method: 'POST',
		path: '/orgs/{org}/personal-access-token-requests/{pat_request_id}',
		request: 'json',
		response: 'empty',
		fields: [
			['org', 'path', 'org'],
			['pat_request_id', 'path', 'pat_request_id'],
			['action', 'body', 'action'],
			['reason', 'body', 'reason'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				pat_request_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description:
						'Unique identifier of the request for access via fine-grained personal access token.',
				},
				action: {
					type: 'string',
					description: 'Action to apply to the request.',
					enum: ['approve', 'deny'],
				},
				reason: {
					type: 'string',
					nullable: true,
					description:
						'Reason for approving or denying the request. Max 1024 characters.',
					maxLength: 1024,
				},
			},
			required: ['action', 'org', 'pat_request_id'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'orgs.reviewPatGrantRequestsInBulk': () => ({
		id: 'orgs.reviewPatGrantRequestsInBulk',
		method: 'POST',
		path: '/orgs/{org}/personal-access-token-requests',
		request: 'json',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['pat_request_ids', 'body', 'pat_request_ids'],
			['action', 'body', 'action'],
			['reason', 'body', 'reason'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				pat_request_ids: {
					type: 'array',
					description:
						'Unique identifiers of the requests for access via fine-grained personal access token. Must be formed of between 1 and 100 `pat_request_id` values.',
					minItems: 1,
					maxItems: 100,
					items: { type: 'integer' },
				},
				action: {
					type: 'string',
					description: 'Action to apply to the requests.',
					enum: ['approve', 'deny'],
				},
				reason: {
					type: 'string',
					nullable: true,
					description:
						'Reason for approving or denying the requests. Max 1024 characters.',
					maxLength: 1024,
				},
			},
			required: ['action', 'org'],
		},
		output: { type: 'object' },
		empty: false,
		bodyAlternatives: [],
	}),
	'orgs.revokeAllOrgRolesTeam': () => ({
		id: 'orgs.revokeAllOrgRolesTeam',
		method: 'DELETE',
		path: '/orgs/{org}/organization-roles/teams/{team_slug}',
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
	'orgs.revokeAllOrgRolesUser': () => ({
		id: 'orgs.revokeAllOrgRolesUser',
		method: 'DELETE',
		path: '/orgs/{org}/organization-roles/users/{username}',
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
	'orgs.revokeOrgRoleTeam': () => ({
		id: 'orgs.revokeOrgRoleTeam',
		method: 'DELETE',
		path: '/orgs/{org}/organization-roles/teams/{team_slug}/{role_id}',
		request: 'none',
		response: 'empty',
		fields: [
			['org', 'path', 'org'],
			['team_slug', 'path', 'team_slug'],
			['role_id', 'path', 'role_id'],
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
				role_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the role.',
				},
			},
			required: ['org', 'role_id', 'team_slug'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'orgs.revokeOrgRoleUser': () => ({
		id: 'orgs.revokeOrgRoleUser',
		method: 'DELETE',
		path: '/orgs/{org}/organization-roles/users/{username}/{role_id}',
		request: 'none',
		response: 'empty',
		fields: [
			['org', 'path', 'org'],
			['username', 'path', 'username'],
			['role_id', 'path', 'role_id'],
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
				role_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the role.',
				},
			},
			required: ['org', 'role_id', 'username'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'orgs.setClusterDeploymentRecords': () => ({
		id: 'orgs.setClusterDeploymentRecords',
		method: 'POST',
		path: '/orgs/{org}/artifacts/metadata/deployment-record/cluster/{cluster}',
		request: 'json',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['cluster', 'path', 'cluster'],
			['logical_environment', 'body', 'logical_environment'],
			['physical_environment', 'body', 'physical_environment'],
			['deployments', 'body', 'deployments'],
			['partial_success', 'body', 'partial_success'],
			['return_records', 'body', 'return_records'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				cluster: {
					type: 'string',
					minLength: 1,
					maxLength: 128,
					pattern: '^[a-zA-Z0-9._-]+$',
					description: 'The cluster name.',
				},
				logical_environment: {
					type: 'string',
					description: 'The stage of the deployment.',
					minLength: 1,
					maxLength: 128,
				},
				physical_environment: {
					type: 'string',
					description: 'The physical region of the deployment.',
					maxLength: 128,
				},
				deployments: {
					type: 'array',
					description: 'The list of deployments to record.',
					maxItems: 1000,
					items: {
						type: 'object',
						required: ['name', 'deployment_name', 'digest'],
						properties: {
							name: {
								type: 'string',
								description: 'The name of the artifact.',
								minLength: 1,
								maxLength: 256,
							},
							digest: {
								type: 'string',
								description: 'The hex encoded digest of the artifact.',
								minLength: 71,
								maxLength: 71,
								pattern: '^sha256:[a-f0-9]{64}$',
							},
							version: {
								type: 'string',
								description: 'The artifact version.',
								maxLength: 100,
							},
							status: {
								type: 'string',
								description: 'The deployment status of the artifact.',
								enum: ['deployed', 'decommissioned'],
							},
							deployment_name: {
								type: 'string',
								description:
									'The unique identifier for the deployment represented by the new record. To accommodate differing containers and namespaces within a record set, the following format is recommended: {namespaceName}-{deploymentName}-{containerName}. The deployment_name must be unique across all entries in the deployments array.',
								minLength: 1,
								maxLength: 256,
							},
							github_repository: {
								type: 'string',
								description:
									'The name of the GitHub repository associated with the artifact. This should be used when there are no provenance attestations available for the artifact. The repository must belong to the organization specified in the path parameter. If a provenance attestation is available for the artifact, the API will use the repository information from the attestation instead of this parameter.',
								maxLength: 100,
								pattern: '^[A-Za-z0-9.\\-_]+$',
							},
							tags: {
								type: 'object',
								description: 'Key-value pairs to tag the deployment record.',
								additionalProperties: { type: 'string' },
							},
							runtime_risks: {
								type: 'array',
								description:
									'A list of runtime risks associated with the deployment.',
								maxItems: 4,
								uniqueItems: true,
								items: {
									type: 'string',
									enum: [
										'critical-resource',
										'internet-exposed',
										'lateral-movement',
										'sensitive-data',
									],
								},
							},
						},
					},
				},
				partial_success: {
					type: 'boolean',
					description:
						'When enabled, deployments associated with repositories the actor can write to are processed while deployments associated with repositories that cannot be resolved or written to by the actor are skipped and reported in the `errors` array. When false (the default), the endpoint returns an error if any targeted repository cannot be resolved, the actor lacks write access, or no matching attestation can be found.',
				},
				return_records: {
					type: 'boolean',
					description:
						'If true, the endpoint will return the set records in the response body',
				},
			},
			required: ['cluster', 'deployments', 'logical_environment', 'org'],
		},
		output: {
			anyOf: [
				{
					type: 'object',
					required: ['total_count'],
					properties: {
						total_count: {
							type: 'integer',
							description: 'The number of deployment records created',
						},
						deployment_records: {
							type: 'array',
							items: { $ref: 'artifact-deployment-record' },
						},
					},
				},
				{
					type: 'object',
					required: ['total_count'],
					properties: {
						total_count: {
							type: 'integer',
							description:
								'The number of deployment records created or updated.',
						},
						deployment_records: {
							type: 'array',
							items: { $ref: 'artifact-deployment-record' },
						},
						errors: {
							type: 'array',
							description:
								'A list of errors for deployments that could not be processed.',
							items: {
								type: 'object',
								properties: {
									cause: {
										type: 'string',
										description: 'The reason the deployment failed processing.',
										enum: ['unauthorized', 'not_found'],
									},
									deployment: {
										type: 'object',
										description:
											'The deployment payload that could not be processed.',
										properties: {
											name: {
												type: 'string',
												description: 'The name of the artifact.',
											},
											digest: {
												type: 'string',
												description: 'The digest of the artifact.',
											},
											deployment_name: {
												type: 'string',
												description:
													'The name of the deployment that failed processing.',
											},
											version: {
												type: 'string',
												nullable: true,
												description: 'The version of the deployment.',
											},
											status: {
												type: 'string',
												description: 'The deployment status.',
											},
											github_repository: {
												type: 'string',
												nullable: true,
												description:
													'The repository associated with the deployment.',
											},
											tags: {
												type: 'object',
												description: 'Custom metadata tags for the deployment.',
												additionalProperties: { type: 'string' },
											},
											runtime_risks: {
												type: 'array',
												description:
													'Runtime risk classifications for the deployment.',
												items: { type: 'string' },
											},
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
};
