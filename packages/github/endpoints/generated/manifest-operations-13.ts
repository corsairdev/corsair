// Generated from github/rest-api-description@cc4c0f2eadf3 (2022-11-28). Run the GitHub generator to update.
// Entries are GithubOperation values; manifest.ts reads them.
export const operationData13: Record<string, () => unknown> = {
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
	'search.labels': () => ({
		id: 'search.labels',
		method: 'GET',
		path: '/search/labels',
		request: 'none',
		response: 'json',
		fields: [
			['repository_id', 'query', 'repository_id'],
			['q', 'query', 'q'],
			['sort', 'query', 'sort'],
			['order', 'query', 'order'],
			['per_page', 'query', 'per_page'],
			['page', 'query', 'page'],
		],
		input: {
			type: 'object',
			properties: {
				repository_id: {
					type: 'integer',
					description: 'The id of the repository.',
				},
				q: {
					type: 'string',
					description:
						'The search keywords. This endpoint does not accept qualifiers in the query. To learn more about the format of the query, see [Constructing a search query](https://docs.github.com/rest/search/search#constructing-a-search-query).',
				},
				sort: {
					type: 'string',
					enum: ['created', 'updated'],
					description:
						'Sorts the results of your query by when the label was `created` or `updated`. Default: [best match](https://docs.github.com/rest/search/search#ranking-search-results)',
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
			required: ['q', 'repository_id'],
		},
		output: {
			type: 'object',
			required: ['total_count', 'incomplete_results', 'items'],
			properties: {
				total_count: { type: 'integer' },
				incomplete_results: { type: 'boolean' },
				items: { type: 'array', items: { $ref: 'label-search-result-item' } },
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'search.topics': () => ({
		id: 'search.topics',
		method: 'GET',
		path: '/search/topics',
		request: 'none',
		response: 'json',
		fields: [
			['q', 'query', 'q'],
			['per_page', 'query', 'per_page'],
			['page', 'query', 'page'],
		],
		input: {
			type: 'object',
			properties: {
				q: {
					type: 'string',
					description:
						'The query contains one or more search keywords and qualifiers. Qualifiers allow you to limit your search to specific areas of GitHub. The REST API supports the same qualifiers as the web interface for GitHub. To learn more about the format of the query, see [Constructing a search query](https://docs.github.com/rest/search/search#constructing-a-search-query).',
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
				items: { type: 'array', items: { $ref: 'topic-search-result-item' } },
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'secretScanning.bulkCreateOrgCustomPatterns': () => ({
		id: 'secretScanning.bulkCreateOrgCustomPatterns',
		method: 'POST',
		path: '/orgs/{org}/secret-scanning/custom-patterns',
		request: 'json',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['patterns', 'body', 'patterns'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				patterns: {
					type: 'array',
					description: 'The list of custom patterns to create (maximum 100).',
					maxItems: 100,
					items: { $ref: 'secret-scanning-custom-pattern-to-create' },
				},
			},
			required: ['org', 'patterns'],
		},
		output: {
			type: 'object',
			properties: {
				created_patterns: {
					type: 'array',
					description: 'The list of successfully created custom patterns.',
					items: { $ref: 'secret-scanning-custom-pattern' },
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'secretScanning.bulkCreateRepoCustomPatterns': () => ({
		id: 'secretScanning.bulkCreateRepoCustomPatterns',
		method: 'POST',
		path: '/repos/{owner}/{repo}/secret-scanning/custom-patterns',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['patterns', 'body', 'patterns'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository without the `.git` extension. The name is not case sensitive.',
				},
				patterns: {
					type: 'array',
					description: 'The list of custom patterns to create (maximum 100).',
					maxItems: 100,
					items: { $ref: 'secret-scanning-custom-pattern-to-create' },
				},
			},
			required: ['owner', 'patterns', 'repo'],
		},
		output: {
			type: 'object',
			properties: {
				created_patterns: {
					type: 'array',
					description: 'The list of successfully created custom patterns.',
					items: { $ref: 'secret-scanning-custom-pattern' },
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'secretScanning.bulkDeleteOrgCustomPatterns': () => ({
		id: 'secretScanning.bulkDeleteOrgCustomPatterns',
		method: 'DELETE',
		path: '/orgs/{org}/secret-scanning/custom-patterns',
		request: 'json',
		response: 'empty',
		fields: [
			['org', 'path', 'org'],
			['patterns', 'body', 'patterns'],
			['post_delete_action', 'body', 'post_delete_action'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				patterns: {
					type: 'array',
					description: 'The list of custom patterns to delete.',
					maxItems: 500,
					items: { $ref: 'secret-scanning-custom-pattern-to-delete' },
				},
				post_delete_action: {
					type: 'string',
					description:
						'What to do with alerts associated with the deleted patterns. `delete_alerts` permanently removes the alerts. `resolve_alerts` resolves the alerts as "pattern deleted". Defaults to `delete_alerts` when not specified.',
					enum: ['delete_alerts', 'resolve_alerts'],
				},
			},
			required: ['org', 'patterns'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'secretScanning.bulkDeleteRepoCustomPatterns': () => ({
		id: 'secretScanning.bulkDeleteRepoCustomPatterns',
		method: 'DELETE',
		path: '/repos/{owner}/{repo}/secret-scanning/custom-patterns',
		request: 'json',
		response: 'empty',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['patterns', 'body', 'patterns'],
			['post_delete_action', 'body', 'post_delete_action'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository without the `.git` extension. The name is not case sensitive.',
				},
				patterns: {
					type: 'array',
					description: 'The list of custom patterns to delete.',
					maxItems: 500,
					items: { $ref: 'secret-scanning-custom-pattern-to-delete' },
				},
				post_delete_action: {
					type: 'string',
					description:
						'What to do with alerts associated with the deleted patterns. `delete_alerts` permanently removes the alerts. `resolve_alerts` resolves the alerts as "pattern deleted". Defaults to `delete_alerts` when not specified.',
					enum: ['delete_alerts', 'resolve_alerts'],
				},
			},
			required: ['owner', 'patterns', 'repo'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'secretScanning.createPushProtectionBypass': () => ({
		id: 'secretScanning.createPushProtectionBypass',
		method: 'POST',
		path: '/repos/{owner}/{repo}/secret-scanning/push-protection-bypasses',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['reason', 'body', 'reason'],
			['placeholder_id', 'body', 'placeholder_id'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository without the `.git` extension. The name is not case sensitive.',
				},
				reason: { $ref: 'secret-scanning-push-protection-bypass-reason' },
				placeholder_id: {
					$ref: 'secret-scanning-push-protection-bypass-placeholder-id',
				},
			},
			required: ['owner', 'placeholder_id', 'reason', 'repo'],
		},
		output: { $ref: 'secret-scanning-push-protection-bypass' },
		empty: false,
		bodyAlternatives: [],
	}),
	'secretScanning.getAlert': () => ({
		id: 'secretScanning.getAlert',
		method: 'GET',
		path: '/repos/{owner}/{repo}/secret-scanning/alerts/{alert_number}',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['alert_number', 'path', 'alert_number'],
			['hide_secret', 'query', 'hide_secret'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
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
						'The number that identifies an alert. You can find this at the end of the URL for a code scanning alert within GitHub, and in the `number` field in the response from the `GET /repos/{owner}/{repo}/code-scanning/alerts` operation.',
				},
				hide_secret: {
					type: 'boolean',
					description:
						'A boolean value representing whether or not to hide literal secrets in the results.',
				},
			},
			required: ['alert_number', 'owner', 'repo'],
		},
		output: { $ref: 'secret-scanning-alert-with-metadata' },
		empty: false,
		bodyAlternatives: [],
	}),
	'secretScanning.getScanHistory': () => ({
		id: 'secretScanning.getScanHistory',
		method: 'GET',
		path: '/repos/{owner}/{repo}/secret-scanning/scan-history',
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
		output: { $ref: 'secret-scanning-scan-history' },
		empty: false,
		bodyAlternatives: [],
	}),
	'secretScanning.listAlertsForOrg': () => ({
		id: 'secretScanning.listAlertsForOrg',
		method: 'GET',
		path: '/orgs/{org}/secret-scanning/alerts',
		request: 'none',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['state', 'query', 'state'],
			['secret_type', 'query', 'secret_type'],
			['exclude_secret_types', 'query', 'exclude_secret_types'],
			['exclude_providers', 'query', 'exclude_providers'],
			['providers', 'query', 'providers'],
			['resolution', 'query', 'resolution'],
			['assignee', 'query', 'assignee'],
			['sort', 'query', 'sort'],
			['direction', 'query', 'direction'],
			['page', 'query', 'page'],
			['per_page', 'query', 'per_page'],
			['before', 'query', 'before'],
			['after', 'query', 'after'],
			['validity', 'query', 'validity'],
			['is_publicly_leaked', 'query', 'is_publicly_leaked'],
			['is_multi_repo', 'query', 'is_multi_repo'],
			['hide_secret', 'query', 'hide_secret'],
			['is_bypassed', 'query', 'is_bypassed'],
			['included_metadata', 'query', 'included_metadata'],
			['owner_email_hash', 'query', 'owner_email_hash'],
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
					enum: ['open', 'resolved'],
					description:
						'Set to `open` or `resolved` to only list secret scanning alerts in a specific state.',
				},
				secret_type: {
					type: 'string',
					description:
						'A comma-separated list of secret types to return. All default secret patterns are returned. To return generic patterns, pass the token name(s) in the parameter. See "[Supported secret scanning patterns](https://docs.github.com/code-security/secret-scanning/introduction/supported-secret-scanning-patterns#supported-secrets)" for a complete list of secret types.',
				},
				exclude_secret_types: {
					type: 'string',
					description:
						'A comma-separated list of secret types to exclude from the results. All default secret patterns are returned except those matching the specified types. Cannot be combined with the `secret_type` parameter. See "[Supported secret scanning patterns](https://docs.github.com/code-security/secret-scanning/introduction/supported-secret-scanning-patterns#supported-secrets)" for a complete list of secret types.',
				},
				exclude_providers: {
					type: 'string',
					description:
						'A comma-separated list of provider slugs to exclude from the results. Provider slugs use lowercase with underscores (e.g., `github_secret_scanning`, `clojars`). You can find the provider slug in the `provider_slug` field of each alert. Cannot be combined with the `providers` parameter.',
				},
				providers: {
					type: 'string',
					description:
						'A comma-separated list of provider slugs to filter by. Provider slugs use lowercase with underscores (e.g., `github_secret_scanning`, `clojars`). You can find the provider slug in the `provider_slug` field of each alert. Cannot be combined with the `exclude_providers` parameter.',
				},
				resolution: {
					type: 'string',
					description:
						'A comma-separated list of resolutions. Only secret scanning alerts with one of these resolutions are listed. Valid resolutions are `false_positive`, `wont_fix`, `revoked`, `pattern_edited`, `pattern_deleted` or `used_in_tests`.',
				},
				assignee: {
					type: 'string',
					description:
						'Filters alerts by assignee. Use `*` to get all assigned alerts, `none` to get all unassigned alerts, or a GitHub username to get alerts assigned to a specific user.',
				},
				sort: {
					type: 'string',
					enum: ['created', 'updated'],
					description:
						'The property to sort the results by. `created` means when the alert was created. `updated` means when the alert was updated or resolved.',
				},
				direction: {
					type: 'string',
					enum: ['asc', 'desc'],
					description: 'The direction to sort the results by.',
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
				before: {
					type: 'string',
					description:
						'A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for events before this cursor. To receive an initial cursor on your first request, include an empty "before" query string.',
				},
				after: {
					type: 'string',
					description:
						'A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for events after this cursor. To receive an initial cursor on your first request, include an empty "after" query string.',
				},
				validity: {
					type: 'string',
					description:
						'A comma-separated list of validities that, when present, will return alerts that match the validities in this list. Valid options are `active`, `inactive`, and `unknown`.',
				},
				is_publicly_leaked: {
					type: 'boolean',
					description:
						'A boolean value representing whether or not to filter alerts by the publicly-leaked tag being present.',
				},
				is_multi_repo: {
					type: 'boolean',
					description:
						'A boolean value representing whether or not to filter alerts by the multi-repo tag being present.',
				},
				hide_secret: {
					type: 'boolean',
					description:
						'A boolean value representing whether or not to hide literal secrets in the results.',
				},
				is_bypassed: {
					type: 'boolean',
					description:
						'A boolean value (`true` or `false`) indicating whether to filter alerts by their push protection bypass status. When set to `true`, only alerts that were created because a push protection rule was bypassed will be returned. When set to `false`, only alerts that were not caused by a push protection bypass will be returned.',
				},
				included_metadata: {
					type: 'string',
					description:
						'A comma-separated list of metadata fields to filter alerts by. Only alerts that have all of the specified metadata fields attached will be returned. Possible values are: `owner-email`, `owner-id`, `owner-name`, `secret-id`, `secret-name`, `secret-issued-date`, `secret-expiration-date`, `organization-name`, `organization-id`, `last-used-date`, and `has-organization-access`.',
				},
				owner_email_hash: {
					type: 'string',
					description:
						'Filters alerts to only those whose attached `owner_email` metadata field matches the provided value. The value must be the lowercase hex-encoded SHA-256 hash of the email address to match (for example, the SHA-256 of `user@example.com`). Only alerts that have an `owner_email` metadata value whose SHA-256 hash equals this parameter are returned.',
				},
			},
			required: ['org'],
		},
		output: {
			type: 'array',
			items: { $ref: 'organization-secret-scanning-alert' },
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'secretScanning.listAlertsForRepo': () => ({
		id: 'secretScanning.listAlertsForRepo',
		method: 'GET',
		path: '/repos/{owner}/{repo}/secret-scanning/alerts',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['state', 'query', 'state'],
			['secret_type', 'query', 'secret_type'],
			['exclude_secret_types', 'query', 'exclude_secret_types'],
			['exclude_providers', 'query', 'exclude_providers'],
			['providers', 'query', 'providers'],
			['resolution', 'query', 'resolution'],
			['assignee', 'query', 'assignee'],
			['sort', 'query', 'sort'],
			['direction', 'query', 'direction'],
			['page', 'query', 'page'],
			['per_page', 'query', 'per_page'],
			['before', 'query', 'before'],
			['after', 'query', 'after'],
			['validity', 'query', 'validity'],
			['is_publicly_leaked', 'query', 'is_publicly_leaked'],
			['is_multi_repo', 'query', 'is_multi_repo'],
			['hide_secret', 'query', 'hide_secret'],
			['is_bypassed', 'query', 'is_bypassed'],
			['included_metadata', 'query', 'included_metadata'],
			['owner_email_hash', 'query', 'owner_email_hash'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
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
					enum: ['open', 'resolved'],
					description:
						'Set to `open` or `resolved` to only list secret scanning alerts in a specific state.',
				},
				secret_type: {
					type: 'string',
					description:
						'A comma-separated list of secret types to return. All default secret patterns are returned. To return generic patterns, pass the token name(s) in the parameter. See "[Supported secret scanning patterns](https://docs.github.com/code-security/secret-scanning/introduction/supported-secret-scanning-patterns#supported-secrets)" for a complete list of secret types.',
				},
				exclude_secret_types: {
					type: 'string',
					description:
						'A comma-separated list of secret types to exclude from the results. All default secret patterns are returned except those matching the specified types. Cannot be combined with the `secret_type` parameter. See "[Supported secret scanning patterns](https://docs.github.com/code-security/secret-scanning/introduction/supported-secret-scanning-patterns#supported-secrets)" for a complete list of secret types.',
				},
				exclude_providers: {
					type: 'string',
					description:
						'A comma-separated list of provider slugs to exclude from the results. Provider slugs use lowercase with underscores (e.g., `github_secret_scanning`, `clojars`). You can find the provider slug in the `provider_slug` field of each alert. Cannot be combined with the `providers` parameter.',
				},
				providers: {
					type: 'string',
					description:
						'A comma-separated list of provider slugs to filter by. Provider slugs use lowercase with underscores (e.g., `github_secret_scanning`, `clojars`). You can find the provider slug in the `provider_slug` field of each alert. Cannot be combined with the `exclude_providers` parameter.',
				},
				resolution: {
					type: 'string',
					description:
						'A comma-separated list of resolutions. Only secret scanning alerts with one of these resolutions are listed. Valid resolutions are `false_positive`, `wont_fix`, `revoked`, `pattern_edited`, `pattern_deleted` or `used_in_tests`.',
				},
				assignee: {
					type: 'string',
					description:
						'Filters alerts by assignee. Use `*` to get all assigned alerts, `none` to get all unassigned alerts, or a GitHub username to get alerts assigned to a specific user.',
				},
				sort: {
					type: 'string',
					enum: ['created', 'updated'],
					description:
						'The property to sort the results by. `created` means when the alert was created. `updated` means when the alert was updated or resolved.',
				},
				direction: {
					type: 'string',
					enum: ['asc', 'desc'],
					description: 'The direction to sort the results by.',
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
				before: {
					type: 'string',
					description:
						'A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for events before this cursor. To receive an initial cursor on your first request, include an empty "before" query string.',
				},
				after: {
					type: 'string',
					description:
						'A cursor, as given in the [Link header](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api#using-link-headers). If specified, the query only searches for events after this cursor. To receive an initial cursor on your first request, include an empty "after" query string.',
				},
				validity: {
					type: 'string',
					description:
						'A comma-separated list of validities that, when present, will return alerts that match the validities in this list. Valid options are `active`, `inactive`, and `unknown`.',
				},
				is_publicly_leaked: {
					type: 'boolean',
					description:
						'A boolean value representing whether or not to filter alerts by the publicly-leaked tag being present.',
				},
				is_multi_repo: {
					type: 'boolean',
					description:
						'A boolean value representing whether or not to filter alerts by the multi-repo tag being present.',
				},
				hide_secret: {
					type: 'boolean',
					description:
						'A boolean value representing whether or not to hide literal secrets in the results.',
				},
				is_bypassed: {
					type: 'boolean',
					description:
						'A boolean value (`true` or `false`) indicating whether to filter alerts by their push protection bypass status. When set to `true`, only alerts that were created because a push protection rule was bypassed will be returned. When set to `false`, only alerts that were not caused by a push protection bypass will be returned.',
				},
				included_metadata: {
					type: 'string',
					description:
						'A comma-separated list of metadata fields to filter alerts by. Only alerts that have all of the specified metadata fields attached will be returned. Possible values are: `owner-email`, `owner-id`, `owner-name`, `secret-id`, `secret-name`, `secret-issued-date`, `secret-expiration-date`, `organization-name`, `organization-id`, `last-used-date`, and `has-organization-access`.',
				},
				owner_email_hash: {
					type: 'string',
					description:
						'Filters alerts to only those whose attached `owner_email` metadata field matches the provided value. The value must be the lowercase hex-encoded SHA-256 hash of the email address to match (for example, the SHA-256 of `user@example.com`). Only alerts that have an `owner_email` metadata value whose SHA-256 hash equals this parameter are returned.',
				},
			},
			required: ['owner', 'repo'],
		},
		output: { type: 'array', items: { $ref: 'secret-scanning-alert' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'secretScanning.listLocationsForAlert': () => ({
		id: 'secretScanning.listLocationsForAlert',
		method: 'GET',
		path: '/repos/{owner}/{repo}/secret-scanning/alerts/{alert_number}/locations',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['alert_number', 'path', 'alert_number'],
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
				alert_number: {
					$ref: 'alert-number',
					description:
						'The number that identifies an alert. You can find this at the end of the URL for a code scanning alert within GitHub, and in the `number` field in the response from the `GET /repos/{owner}/{repo}/code-scanning/alerts` operation.',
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
			required: ['alert_number', 'owner', 'repo'],
		},
		output: {
			type: 'array',
			description: 'List of locations where the secret was detected',
			items: { $ref: 'secret-scanning-location' },
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'secretScanning.listOrgCustomPatterns': () => ({
		id: 'secretScanning.listOrgCustomPatterns',
		method: 'GET',
		path: '/orgs/{org}/secret-scanning/custom-patterns',
		request: 'none',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['state', 'query', 'state'],
			['push_protection', 'query', 'push_protection'],
			['sort', 'query', 'sort'],
			['direction', 'query', 'direction'],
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
				state: {
					type: 'string',
					enum: ['published', 'unpublished'],
					description:
						'Filter custom patterns by state. When absent, returns patterns in all states.',
				},
				push_protection: {
					type: 'string',
					enum: ['enabled', 'disabled'],
					description:
						'Filter custom patterns by whether push protection is enabled. When absent, returns patterns regardless of push protection status.',
				},
				sort: {
					type: 'string',
					enum: ['created', 'updated', 'name'],
					description: 'The property to sort the results by.',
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
			},
			required: ['org'],
		},
		output: {
			type: 'array',
			items: { $ref: 'secret-scanning-custom-pattern-with-dry-run' },
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'secretScanning.listOrgPatternConfigs': () => ({
		id: 'secretScanning.listOrgPatternConfigs',
		method: 'GET',
		path: '/orgs/{org}/secret-scanning/pattern-configurations',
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
		output: { $ref: 'secret-scanning-pattern-configuration' },
		empty: false,
		bodyAlternatives: [],
	}),
	'secretScanning.listRepoCustomPatterns': () => ({
		id: 'secretScanning.listRepoCustomPatterns',
		method: 'GET',
		path: '/repos/{owner}/{repo}/secret-scanning/custom-patterns',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['state', 'query', 'state'],
			['push_protection', 'query', 'push_protection'],
			['sort', 'query', 'sort'],
			['direction', 'query', 'direction'],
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
				state: {
					type: 'string',
					enum: ['published', 'unpublished'],
					description:
						'Filter custom patterns by state. When absent, returns patterns in all states.',
				},
				push_protection: {
					type: 'string',
					enum: ['enabled', 'disabled'],
					description:
						'Filter custom patterns by whether push protection is enabled. When absent, returns patterns regardless of push protection status.',
				},
				sort: {
					type: 'string',
					enum: ['created', 'updated', 'name'],
					description: 'The property to sort the results by.',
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
			},
			required: ['owner', 'repo'],
		},
		output: {
			type: 'array',
			items: { $ref: 'secret-scanning-custom-pattern-with-dry-run' },
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'secretScanning.updateAlert': () => ({
		id: 'secretScanning.updateAlert',
		method: 'PATCH',
		path: '/repos/{owner}/{repo}/secret-scanning/alerts/{alert_number}',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['alert_number', 'path', 'alert_number'],
			['state', 'body', 'state'],
			['resolution', 'body', 'resolution'],
			['resolution_comment', 'body', 'resolution_comment'],
			['assignee', 'body', 'assignee'],
			['validity', 'body', 'validity'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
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
						'The number that identifies an alert. You can find this at the end of the URL for a code scanning alert within GitHub, and in the `number` field in the response from the `GET /repos/{owner}/{repo}/code-scanning/alerts` operation.',
				},
				state: { $ref: 'secret-scanning-alert-state' },
				resolution: { $ref: 'secret-scanning-alert-resolution' },
				resolution_comment: {
					$ref: 'secret-scanning-alert-resolution-comment',
				},
				assignee: { $ref: 'secret-scanning-alert-assignee' },
				validity: {
					type: 'string',
					nullable: true,
					description:
						'Sets the validity of the secret scanning alert. Can be `active`, `inactive`, or `null` to clear the override.',
					enum: ['active', 'inactive'],
				},
			},
			required: ['alert_number', 'owner', 'repo'],
		},
		output: { $ref: 'secret-scanning-alert-with-metadata' },
		empty: false,
		bodyAlternatives: [['state'], ['assignee'], ['validity']],
	}),
	'secretScanning.updateOrgCustomPattern': () => ({
		id: 'secretScanning.updateOrgCustomPattern',
		method: 'PATCH',
		path: '/orgs/{org}/secret-scanning/custom-patterns/{pattern_id}',
		request: 'json',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['pattern_id', 'path', 'pattern_id'],
			['pattern', 'body', 'pattern'],
			['start_delimiter', 'body', 'start_delimiter'],
			['end_delimiter', 'body', 'end_delimiter'],
			['must_match', 'body', 'must_match'],
			['must_not_match', 'body', 'must_not_match'],
			['custom_pattern_version', 'body', 'custom_pattern_version'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				pattern_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The ID of the custom pattern.',
				},
				pattern: {
					type: 'string',
					description: 'The updated regular expression of the custom pattern.',
				},
				start_delimiter: {
					type: 'string',
					description:
						'The updated start delimiter regex for the custom pattern.',
				},
				end_delimiter: {
					type: 'string',
					description:
						'The updated end delimiter regex for the custom pattern.',
				},
				must_match: {
					type: 'array',
					description: 'Updated list of regexes that the secret must match.',
					items: { type: 'string' },
				},
				must_not_match: {
					type: 'array',
					description:
						'Updated list of regexes that the secret must not match.',
					items: { type: 'string' },
				},
				custom_pattern_version: { $ref: 'secret-scanning-row-version' },
			},
			required: ['custom_pattern_version', 'org', 'pattern_id'],
		},
		output: { $ref: 'secret-scanning-custom-pattern' },
		empty: false,
		bodyAlternatives: [
			['pattern'],
			['start_delimiter'],
			['end_delimiter'],
			['must_match'],
			['must_not_match'],
		],
	}),
	'secretScanning.updateOrgPatternConfigs': () => ({
		id: 'secretScanning.updateOrgPatternConfigs',
		method: 'PATCH',
		path: '/orgs/{org}/secret-scanning/pattern-configurations',
		request: 'json',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['pattern_config_version', 'body', 'pattern_config_version'],
			['provider_pattern_settings', 'body', 'provider_pattern_settings'],
			['custom_pattern_settings', 'body', 'custom_pattern_settings'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				pattern_config_version: { $ref: 'secret-scanning-row-version' },
				provider_pattern_settings: {
					type: 'array',
					description: 'Pattern settings for provider patterns.',
					items: {
						type: 'object',
						properties: {
							token_type: {
								type: 'string',
								description: 'The ID of the pattern to configure.',
							},
							push_protection_setting: {
								type: 'string',
								description: 'Push protection setting to set for the pattern.',
								enum: ['not-set', 'disabled', 'enabled'],
							},
						},
					},
				},
				custom_pattern_settings: {
					type: 'array',
					description: 'Pattern settings for custom patterns.',
					items: {
						type: 'object',
						properties: {
							token_type: {
								type: 'string',
								description: 'The ID of the pattern to configure.',
							},
							custom_pattern_version: { $ref: 'secret-scanning-row-version' },
							push_protection_setting: {
								type: 'string',
								description: 'Push protection setting to set for the pattern.',
								enum: ['disabled', 'enabled'],
							},
						},
					},
				},
			},
			required: ['org'],
		},
		output: {
			type: 'object',
			properties: {
				pattern_config_version: {
					type: 'string',
					description: 'The updated pattern configuration version.',
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'secretScanning.updateRepoCustomPattern': () => ({
		id: 'secretScanning.updateRepoCustomPattern',
		method: 'PATCH',
		path: '/repos/{owner}/{repo}/secret-scanning/custom-patterns/{pattern_id}',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['pattern_id', 'path', 'pattern_id'],
			['pattern', 'body', 'pattern'],
			['start_delimiter', 'body', 'start_delimiter'],
			['end_delimiter', 'body', 'end_delimiter'],
			['must_match', 'body', 'must_match'],
			['must_not_match', 'body', 'must_not_match'],
			['custom_pattern_version', 'body', 'custom_pattern_version'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository without the `.git` extension. The name is not case sensitive.',
				},
				pattern_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The ID of the custom pattern.',
				},
				pattern: {
					type: 'string',
					description: 'The updated regular expression of the custom pattern.',
				},
				start_delimiter: {
					type: 'string',
					description:
						'The updated start delimiter regex for the custom pattern.',
				},
				end_delimiter: {
					type: 'string',
					description:
						'The updated end delimiter regex for the custom pattern.',
				},
				must_match: {
					type: 'array',
					description: 'Updated list of regexes that the secret must match.',
					items: { type: 'string' },
				},
				must_not_match: {
					type: 'array',
					description:
						'Updated list of regexes that the secret must not match.',
					items: { type: 'string' },
				},
				custom_pattern_version: { $ref: 'secret-scanning-row-version' },
			},
			required: ['custom_pattern_version', 'owner', 'pattern_id', 'repo'],
		},
		output: { $ref: 'secret-scanning-custom-pattern' },
		empty: false,
		bodyAlternatives: [
			['pattern'],
			['start_delimiter'],
			['end_delimiter'],
			['must_match'],
			['must_not_match'],
		],
	}),
	'securityAdvisories.createFork': () => ({
		id: 'securityAdvisories.createFork',
		method: 'POST',
		path: '/repos/{owner}/{repo}/security-advisories/{ghsa_id}/forks',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['ghsa_id', 'path', 'ghsa_id'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository without the `.git` extension. The name is not case sensitive.',
				},
				ghsa_id: {
					type: 'string',
					description:
						'The GHSA (GitHub Security Advisory) identifier of the advisory.',
				},
			},
			required: ['ghsa_id', 'owner', 'repo'],
		},
		output: { $ref: 'full-repository' },
		empty: false,
		bodyAlternatives: [],
	}),
	'securityAdvisories.createPrivateVulnerabilityReport': () => ({
		id: 'securityAdvisories.createPrivateVulnerabilityReport',
		method: 'POST',
		path: '/repos/{owner}/{repo}/security-advisories/reports',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['summary', 'body', 'summary'],
			['description', 'body', 'description'],
			['vulnerabilities', 'body', 'vulnerabilities'],
			['cwe_ids', 'body', 'cwe_ids'],
			['severity', 'body', 'severity'],
			['cvss_vector_string', 'body', 'cvss_vector_string'],
			['start_private_fork', 'body', 'start_private_fork'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository without the `.git` extension. The name is not case sensitive.',
				},
				summary: {
					type: 'string',
					description: 'A short summary of the advisory.',
					maxLength: 1024,
				},
				description: {
					type: 'string',
					description: 'A detailed description of what the advisory impacts.',
					maxLength: 65535,
				},
				vulnerabilities: {
					type: 'array',
					nullable: true,
					description:
						'An array of products affected by the vulnerability detailed in a repository security advisory.',
					items: {
						type: 'object',
						required: ['package'],
						additionalProperties: false,
						properties: {
							package: {
								type: 'object',
								description:
									'The name of the package affected by the vulnerability.',
								required: ['ecosystem'],
								properties: {
									ecosystem: { $ref: 'security-advisory-ecosystems' },
									name: {
										type: 'string',
										nullable: true,
										description:
											'The unique package name within its ecosystem.',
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
								description:
									'The package version(s) that resolve the vulnerability.',
							},
							vulnerable_functions: {
								type: 'array',
								nullable: true,
								description: 'The functions in the package that are affected.',
								items: { type: 'string' },
							},
						},
					},
				},
				cwe_ids: {
					type: 'array',
					nullable: true,
					description: 'A list of Common Weakness Enumeration (CWE) IDs.',
					items: { type: 'string' },
				},
				severity: {
					type: 'string',
					nullable: true,
					description:
						'The severity of the advisory. You must choose between setting this field or `cvss_vector_string`.',
					enum: ['critical', 'high', 'medium', 'low'],
				},
				cvss_vector_string: {
					type: 'string',
					nullable: true,
					description:
						'The CVSS vector that calculates the severity of the advisory. You must choose between setting this field or `severity`.',
				},
				start_private_fork: {
					type: 'boolean',
					description:
						'Whether to create a temporary private fork of the repository to collaborate on a fix. The fork is created only if you are permitted to create one; otherwise, this parameter is ignored and the report is still created.',
				},
			},
			required: ['description', 'owner', 'repo', 'summary'],
		},
		output: { $ref: 'repository-advisory' },
		empty: false,
		bodyAlternatives: [],
	}),
	'securityAdvisories.createRepositoryAdvisory': () => ({
		id: 'securityAdvisories.createRepositoryAdvisory',
		method: 'POST',
		path: '/repos/{owner}/{repo}/security-advisories',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['summary', 'body', 'summary'],
			['description', 'body', 'description'],
			['cve_id', 'body', 'cve_id'],
			['vulnerabilities', 'body', 'vulnerabilities'],
			['cwe_ids', 'body', 'cwe_ids'],
			['credits', 'body', 'credits'],
			['severity', 'body', 'severity'],
			['cvss_vector_string', 'body', 'cvss_vector_string'],
			['start_private_fork', 'body', 'start_private_fork'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository without the `.git` extension. The name is not case sensitive.',
				},
				summary: {
					type: 'string',
					description: 'A short summary of the advisory.',
					maxLength: 1024,
				},
				description: {
					type: 'string',
					description: 'A detailed description of what the advisory impacts.',
					maxLength: 65535,
				},
				cve_id: {
					type: 'string',
					nullable: true,
					description: 'The Common Vulnerabilities and Exposures (CVE) ID.',
				},
				vulnerabilities: {
					type: 'array',
					description:
						'A product affected by the vulnerability detailed in a repository security advisory.',
					items: {
						type: 'object',
						required: ['package'],
						additionalProperties: false,
						properties: {
							package: {
								type: 'object',
								description:
									'The name of the package affected by the vulnerability.',
								required: ['ecosystem'],
								properties: {
									ecosystem: { $ref: 'security-advisory-ecosystems' },
									name: {
										type: 'string',
										nullable: true,
										description:
											'The unique package name within its ecosystem.',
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
								description:
									'The package version(s) that resolve the vulnerability.',
							},
							vulnerable_functions: {
								type: 'array',
								nullable: true,
								description: 'The functions in the package that are affected.',
								items: { type: 'string' },
							},
						},
					},
				},
				cwe_ids: {
					type: 'array',
					nullable: true,
					description: 'A list of Common Weakness Enumeration (CWE) IDs.',
					items: { type: 'string' },
				},
				credits: {
					type: 'array',
					nullable: true,
					description:
						'A list of users receiving credit for their participation in the security advisory.',
					items: {
						type: 'object',
						required: ['login', 'type'],
						additionalProperties: false,
						properties: {
							login: {
								type: 'string',
								description: 'The username of the user credited.',
							},
							type: { $ref: 'security-advisory-credit-types' },
						},
					},
				},
				severity: {
					type: 'string',
					nullable: true,
					description:
						'The severity of the advisory. You must choose between setting this field or `cvss_vector_string`.',
					enum: ['critical', 'high', 'medium', 'low'],
				},
				cvss_vector_string: {
					type: 'string',
					nullable: true,
					description:
						'The CVSS vector that calculates the severity of the advisory. You must choose between setting this field or `severity`.',
				},
				start_private_fork: {
					type: 'boolean',
					description:
						'Whether to create a temporary private fork of the repository to collaborate on a fix.',
				},
			},
			required: ['description', 'owner', 'repo', 'summary', 'vulnerabilities'],
		},
		output: { $ref: 'repository-advisory' },
		empty: false,
		bodyAlternatives: [],
	}),
	'securityAdvisories.createRepositoryAdvisoryComment': () => ({
		id: 'securityAdvisories.createRepositoryAdvisoryComment',
		method: 'POST',
		path: '/repos/{owner}/{repo}/security-advisories/{ghsa_id}/comments',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['ghsa_id', 'path', 'ghsa_id'],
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
				ghsa_id: {
					type: 'string',
					description:
						'The GHSA (GitHub Security Advisory) identifier of the advisory.',
				},
				body: { type: 'string', description: 'The contents of the comment.' },
			},
			required: ['body', 'ghsa_id', 'owner', 'repo'],
		},
		output: { $ref: 'repository-advisory-comment' },
		empty: false,
		bodyAlternatives: [],
	}),
	'securityAdvisories.createRepositoryAdvisoryCveRequest': () => ({
		id: 'securityAdvisories.createRepositoryAdvisoryCveRequest',
		method: 'POST',
		path: '/repos/{owner}/{repo}/security-advisories/{ghsa_id}/cve',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['ghsa_id', 'path', 'ghsa_id'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository without the `.git` extension. The name is not case sensitive.',
				},
				ghsa_id: {
					type: 'string',
					description:
						'The GHSA (GitHub Security Advisory) identifier of the advisory.',
				},
			},
			required: ['ghsa_id', 'owner', 'repo'],
		},
		output: { type: 'object' },
		empty: false,
		bodyAlternatives: [],
	}),
	'securityAdvisories.getGlobalAdvisory': () => ({
		id: 'securityAdvisories.getGlobalAdvisory',
		method: 'GET',
		path: '/advisories/{ghsa_id}',
		request: 'none',
		response: 'json',
		fields: [['ghsa_id', 'path', 'ghsa_id']],
		input: {
			type: 'object',
			properties: {
				ghsa_id: {
					type: 'string',
					description:
						'The GHSA (GitHub Security Advisory) identifier of the advisory.',
				},
			},
			required: ['ghsa_id'],
		},
		output: { $ref: 'global-advisory' },
		empty: false,
		bodyAlternatives: [],
	}),
	'securityAdvisories.getRepositoryAdvisory': () => ({
		id: 'securityAdvisories.getRepositoryAdvisory',
		method: 'GET',
		path: '/repos/{owner}/{repo}/security-advisories/{ghsa_id}',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['ghsa_id', 'path', 'ghsa_id'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository without the `.git` extension. The name is not case sensitive.',
				},
				ghsa_id: {
					type: 'string',
					description:
						'The GHSA (GitHub Security Advisory) identifier of the advisory.',
				},
			},
			required: ['ghsa_id', 'owner', 'repo'],
		},
		output: { $ref: 'repository-advisory' },
		empty: false,
		bodyAlternatives: [],
	}),
	'securityAdvisories.getRepositoryAdvisoryComment': () => ({
		id: 'securityAdvisories.getRepositoryAdvisoryComment',
		method: 'GET',
		path: '/repos/{owner}/{repo}/security-advisories/{ghsa_id}/comments/{comment_id}',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['ghsa_id', 'path', 'ghsa_id'],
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
				ghsa_id: {
					type: 'string',
					description:
						'The GHSA (GitHub Security Advisory) identifier of the advisory.',
				},
				comment_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the comment.',
				},
			},
			required: ['comment_id', 'ghsa_id', 'owner', 'repo'],
		},
		output: { $ref: 'repository-advisory-comment' },
		empty: false,
		bodyAlternatives: [],
	}),
	'securityAdvisories.listGlobalAdvisories': () => ({
		id: 'securityAdvisories.listGlobalAdvisories',
		method: 'GET',
		path: '/advisories',
		request: 'none',
		response: 'json',
		fields: [
			['ghsa_id', 'query', 'ghsa_id'],
			['type', 'query', 'type'],
			['cve_id', 'query', 'cve_id'],
			['ecosystem', 'query', 'ecosystem'],
			['severity', 'query', 'severity'],
			['cwes', 'query', 'cwes'],
			['is_withdrawn', 'query', 'is_withdrawn'],
			['affects', 'query', 'affects'],
			['published', 'query', 'published'],
			['updated', 'query', 'updated'],
			['modified', 'query', 'modified'],
			['epss_percentage', 'query', 'epss_percentage'],
			['epss_percentile', 'query', 'epss_percentile'],
			['before', 'query', 'before'],
			['after', 'query', 'after'],
			['direction', 'query', 'direction'],
			['per_page', 'query', 'per_page'],
			['sort', 'query', 'sort'],
		],
		input: {
			type: 'object',
			properties: {
				ghsa_id: {
					type: 'string',
					description:
						'If specified, only advisories with this GHSA (GitHub Security Advisory) identifier will be returned.',
				},
				type: {
					type: 'string',
					enum: ['reviewed', 'malware', 'unreviewed'],
					description:
						'If specified, only advisories of this type will be returned. By default, a request with no other parameters defined will only return reviewed advisories that are not malware.',
				},
				cve_id: {
					type: 'string',
					description:
						'If specified, only advisories with this CVE (Common Vulnerabilities and Exposures) identifier will be returned.',
				},
				ecosystem: {
					$ref: 'security-advisory-ecosystems',
					description:
						'If specified, only advisories for these ecosystems will be returned.',
				},
				severity: {
					type: 'string',
					enum: ['unknown', 'low', 'medium', 'high', 'critical'],
					description:
						'If specified, only advisories with these severities will be returned.',
				},
				cwes: {
					oneOf: [
						{ type: 'string' },
						{ type: 'array', items: { type: 'string' } },
					],
					description:
						'If specified, only advisories with these Common Weakness Enumerations (CWEs) will be returned. Example: `cwes=79,284,22` or `cwes[]=79&cwes[]=284&cwes[]=22`',
				},
				is_withdrawn: {
					type: 'boolean',
					description:
						'Whether to only return advisories that have been withdrawn.',
				},
				affects: {
					oneOf: [
						{ type: 'string' },
						{ type: 'array', maxItems: 1000, items: { type: 'string' } },
					],
					description:
						'If specified, only return advisories that affect any of `package` or `package@version`. A maximum of 1000 packages can be specified. If the query parameter causes the URL to exceed the maximum URL length supported by your client, you must specify fewer packages. Example: `affects=package1,package2@1.0.0,package3@2.0.0` or `affects[]=package1&affects[]=package2@1.0.0`',
				},
				published: {
					type: 'string',
					description:
						'If specified, only return advisories that were published on a date or date range. For more information on the syntax of the date range, see "[Understanding the search syntax](https://docs.github.com/search-github/getting-started-with-searching-on-github/understanding-the-search-syntax#query-for-dates)."',
				},
				updated: {
					type: 'string',
					description:
						'If specified, only return advisories that were updated on a date or date range. For more information on the syntax of the date range, see "[Understanding the search syntax](https://docs.github.com/search-github/getting-started-with-searching-on-github/understanding-the-search-syntax#query-for-dates)."',
				},
				modified: {
					type: 'string',
					description:
						'If specified, only show advisories that were updated or published on a date or date range. For more information on the syntax of the date range, see "[Understanding the search syntax](https://docs.github.com/search-github/getting-started-with-searching-on-github/understanding-the-search-syntax#query-for-dates)."',
				},
				epss_percentage: {
					type: 'string',
					description:
						'If specified, only return advisories that have an EPSS percentage score that matches the provided value. The EPSS percentage represents the likelihood of a CVE being exploited.',
				},
				epss_percentile: {
					type: 'string',
					description:
						"If specified, only return advisories that have an EPSS percentile score that matches the provided value. The EPSS percentile represents the relative rank of the CVE's likelihood of being exploited compared to other CVEs.",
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
				direction: {
					type: 'string',
					enum: ['asc', 'desc'],
					description: 'The direction to sort the results by.',
				},
				per_page: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description:
						'The number of results per page (max 100). For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
				},
				sort: {
					type: 'string',
					enum: ['updated', 'published', 'epss_percentage', 'epss_percentile'],
					description: 'The property to sort the results by.',
				},
			},
			required: [],
		},
		output: { type: 'array', items: { $ref: 'global-advisory' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'securityAdvisories.listOrgRepositoryAdvisories': () => ({
		id: 'securityAdvisories.listOrgRepositoryAdvisories',
		method: 'GET',
		path: '/orgs/{org}/security-advisories',
		request: 'none',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['direction', 'query', 'direction'],
			['sort', 'query', 'sort'],
			['before', 'query', 'before'],
			['after', 'query', 'after'],
			['per_page', 'query', 'per_page'],
			['state', 'query', 'state'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				direction: {
					type: 'string',
					enum: ['asc', 'desc'],
					description: 'The direction to sort the results by.',
				},
				sort: {
					type: 'string',
					enum: ['created', 'updated', 'published'],
					description: 'The property to sort the results by.',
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
					minimum: 1,
					maximum: 100,
					description:
						'The number of advisories to return per page. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
				},
				state: {
					type: 'string',
					enum: ['triage', 'draft', 'published', 'closed'],
					description:
						'Filter by the state of the repository advisories. Only advisories of this state will be returned.',
				},
			},
			required: ['org'],
		},
		output: { type: 'array', items: { $ref: 'repository-advisory' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'securityAdvisories.listRepositoryAdvisories': () => ({
		id: 'securityAdvisories.listRepositoryAdvisories',
		method: 'GET',
		path: '/repos/{owner}/{repo}/security-advisories',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['direction', 'query', 'direction'],
			['sort', 'query', 'sort'],
			['before', 'query', 'before'],
			['after', 'query', 'after'],
			['per_page', 'query', 'per_page'],
			['state', 'query', 'state'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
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
				sort: {
					type: 'string',
					enum: ['created', 'updated', 'published'],
					description: 'The property to sort the results by.',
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
					minimum: 1,
					maximum: 100,
					description:
						'The number of advisories to return per page. For more information, see "[Using pagination in the REST API](https://docs.github.com/rest/using-the-rest-api/using-pagination-in-the-rest-api)."',
				},
				state: {
					type: 'string',
					enum: ['triage', 'draft', 'published', 'closed'],
					description:
						'Filter by state of the repository advisories. Only advisories of this state will be returned.',
				},
			},
			required: ['owner', 'repo'],
		},
		output: { type: 'array', items: { $ref: 'repository-advisory' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'securityAdvisories.listRepositoryAdvisoryComments': () => ({
		id: 'securityAdvisories.listRepositoryAdvisoryComments',
		method: 'GET',
		path: '/repos/{owner}/{repo}/security-advisories/{ghsa_id}/comments',
		request: 'none',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['ghsa_id', 'path', 'ghsa_id'],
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
				ghsa_id: {
					type: 'string',
					description:
						'The GHSA (GitHub Security Advisory) identifier of the advisory.',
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
			required: ['ghsa_id', 'owner', 'repo'],
		},
		output: { type: 'array', items: { $ref: 'repository-advisory-comment' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'securityAdvisories.updateRepositoryAdvisory': () => ({
		id: 'securityAdvisories.updateRepositoryAdvisory',
		method: 'PATCH',
		path: '/repos/{owner}/{repo}/security-advisories/{ghsa_id}',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['ghsa_id', 'path', 'ghsa_id'],
			['summary', 'body', 'summary'],
			['description', 'body', 'description'],
			['cve_id', 'body', 'cve_id'],
			['vulnerabilities', 'body', 'vulnerabilities'],
			['cwe_ids', 'body', 'cwe_ids'],
			['credits', 'body', 'credits'],
			['severity', 'body', 'severity'],
			['cvss_vector_string', 'body', 'cvss_vector_string'],
			['state', 'body', 'state'],
			['collaborating_users', 'body', 'collaborating_users'],
			['collaborating_teams', 'body', 'collaborating_teams'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository without the `.git` extension. The name is not case sensitive.',
				},
				ghsa_id: {
					type: 'string',
					description:
						'The GHSA (GitHub Security Advisory) identifier of the advisory.',
				},
				summary: {
					type: 'string',
					description: 'A short summary of the advisory.',
					maxLength: 1024,
				},
				description: {
					type: 'string',
					description: 'A detailed description of what the advisory impacts.',
					maxLength: 65535,
				},
				cve_id: {
					type: 'string',
					nullable: true,
					description: 'The Common Vulnerabilities and Exposures (CVE) ID.',
				},
				vulnerabilities: {
					type: 'array',
					description:
						'A product affected by the vulnerability detailed in a repository security advisory.',
					items: {
						type: 'object',
						required: ['package'],
						additionalProperties: false,
						properties: {
							package: {
								type: 'object',
								description:
									'The name of the package affected by the vulnerability.',
								required: ['ecosystem'],
								properties: {
									ecosystem: { $ref: 'security-advisory-ecosystems' },
									name: {
										type: 'string',
										nullable: true,
										description:
											'The unique package name within its ecosystem.',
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
								description:
									'The package version(s) that resolve the vulnerability.',
							},
							vulnerable_functions: {
								type: 'array',
								nullable: true,
								description: 'The functions in the package that are affected.',
								items: { type: 'string' },
							},
						},
					},
				},
				cwe_ids: {
					type: 'array',
					nullable: true,
					description: 'A list of Common Weakness Enumeration (CWE) IDs.',
					items: { type: 'string' },
				},
				credits: {
					type: 'array',
					nullable: true,
					description:
						'A list of users receiving credit for their participation in the security advisory.',
					items: {
						type: 'object',
						required: ['login', 'type'],
						additionalProperties: false,
						properties: {
							login: {
								type: 'string',
								description: 'The username of the user credited.',
							},
							type: { $ref: 'security-advisory-credit-types' },
						},
					},
				},
				severity: {
					type: 'string',
					nullable: true,
					description:
						'The severity of the advisory. You must choose between setting this field or `cvss_vector_string`.',
					enum: ['critical', 'high', 'medium', 'low'],
				},
				cvss_vector_string: {
					type: 'string',
					nullable: true,
					description:
						'The CVSS vector that calculates the severity of the advisory. You must choose between setting this field or `severity`.',
				},
				state: {
					type: 'string',
					description: 'The state of the advisory.',
					enum: ['published', 'closed', 'draft'],
				},
				collaborating_users: {
					type: 'array',
					nullable: true,
					description:
						'A list of usernames who have been granted write access to the advisory.',
					items: { type: 'string' },
				},
				collaborating_teams: {
					type: 'array',
					nullable: true,
					description:
						'A list of team slugs which have been granted write access to the advisory.',
					items: { type: 'string' },
				},
			},
			required: ['ghsa_id', 'owner', 'repo'],
		},
		output: { $ref: 'repository-advisory' },
		empty: false,
		bodyAlternatives: [],
	}),
	'securityAdvisories.updateRepositoryAdvisoryComment': () => ({
		id: 'securityAdvisories.updateRepositoryAdvisoryComment',
		method: 'PATCH',
		path: '/repos/{owner}/{repo}/security-advisories/{ghsa_id}/comments/{comment_id}',
		request: 'json',
		response: 'json',
		fields: [
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['ghsa_id', 'path', 'ghsa_id'],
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
				ghsa_id: {
					type: 'string',
					description:
						'The GHSA (GitHub Security Advisory) identifier of the advisory.',
				},
				comment_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the comment.',
				},
				body: { type: 'string', description: 'The contents of the comment.' },
			},
			required: ['body', 'comment_id', 'ghsa_id', 'owner', 'repo'],
		},
		output: { $ref: 'repository-advisory-comment' },
		empty: false,
		bodyAlternatives: [],
	}),
	'teams.addOrUpdateMembershipForUserInOrg': () => ({
		id: 'teams.addOrUpdateMembershipForUserInOrg',
		method: 'PUT',
		path: '/orgs/{org}/teams/{team_slug}/memberships/{username}',
		request: 'json',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['team_slug', 'path', 'team_slug'],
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
				team_slug: {
					type: 'string',
					description: 'The slug of the team name.',
				},
				username: {
					type: 'string',
					description: 'The handle for the GitHub user account.',
				},
				role: {
					type: 'string',
					description: 'The role that this user should have in the team.',
					enum: ['member', 'maintainer'],
				},
			},
			required: ['org', 'team_slug', 'username'],
		},
		output: { $ref: 'team-membership' },
		empty: false,
		bodyAlternatives: [],
	}),
	'teams.addOrUpdateRepoPermissionsInOrg': () => ({
		id: 'teams.addOrUpdateRepoPermissionsInOrg',
		method: 'PUT',
		path: '/orgs/{org}/teams/{team_slug}/repos/{owner}/{repo}',
		request: 'json',
		response: 'empty',
		fields: [
			['org', 'path', 'org'],
			['team_slug', 'path', 'team_slug'],
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
			['permission', 'body', 'permission'],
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
				owner: {
					type: 'string',
					description:
						'The account owner of the repository. The name is not case sensitive.',
				},
				repo: {
					type: 'string',
					description:
						'The name of the repository without the `.git` extension. The name is not case sensitive.',
				},
				permission: {
					type: 'string',
					description:
						"The permission to grant the team on this repository. We accept the following permissions to be set: `pull`, `triage`, `moderate`, `push`, `maintain`, `admin` and you can also specify a custom repository role name, if the owning organization has defined any. If no permission is specified, the team's `permission` attribute will be used to determine what permission to grant the team on this repository.",
				},
			},
			required: ['org', 'owner', 'repo', 'team_slug'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'teams.checkPermissionsForRepoInOrg': () => ({
		id: 'teams.checkPermissionsForRepoInOrg',
		method: 'GET',
		path: '/orgs/{org}/teams/{team_slug}/repos/{owner}/{repo}',
		request: 'none',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['team_slug', 'path', 'team_slug'],
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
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
				owner: {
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
			required: ['org', 'owner', 'repo', 'team_slug'],
		},
		output: { $ref: 'team-repository' },
		empty: true,
		bodyAlternatives: [],
	}),
	'teams.create': () => ({
		id: 'teams.create',
		method: 'POST',
		path: '/orgs/{org}/teams',
		request: 'json',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['name', 'body', 'name'],
			['description', 'body', 'description'],
			['maintainers', 'body', 'maintainers'],
			['repo_names', 'body', 'repo_names'],
			['privacy', 'body', 'privacy'],
			['notification_setting', 'body', 'notification_setting'],
			['permission', 'body', 'permission'],
			['parent_team_id', 'body', 'parent_team_id'],
			['parent_team_slug', 'body', 'parent_team_slug'],
		],
		input: {
			type: 'object',
			properties: {
				org: {
					type: 'string',
					description: 'The organization name. The name is not case sensitive.',
				},
				name: { type: 'string', description: 'The name of the team.' },
				description: {
					type: 'string',
					description: 'The description of the team.',
				},
				maintainers: {
					type: 'array',
					description:
						'List GitHub usernames for organization members who will become team maintainers.',
					items: { type: 'string' },
				},
				repo_names: {
					type: 'array',
					description:
						'The full name (e.g., "organization-name/repository-name") of repositories to add the team to.',
					items: { type: 'string' },
				},
				privacy: {
					type: 'string',
					description:
						'The level of privacy this team should have. The options are: **For a non-nested team:** * `secret` - only visible to organization owners and members of this team. * `closed` - visible to all members of this organization. Default: `secret` **For a parent or child team:** * `closed` - visible to all members of this organization. Default for child team: `closed`',
					enum: ['secret', 'closed'],
				},
				notification_setting: {
					type: 'string',
					description:
						'The notification setting the team has chosen. The options are: * `notifications_enabled` - team members receive notifications when the team is @mentioned. * `notifications_disabled` - no one receives notifications. Default: `notifications_enabled`',
					enum: ['notifications_enabled', 'notifications_disabled'],
				},
				permission: {
					type: 'string',
					description:
						'**Closing down notice**. The permission that new repositories will be added to the team with when none is specified.',
					enum: ['pull', 'push'],
				},
				parent_team_id: {
					type: 'integer',
					description: 'The ID of a team to set as the parent team.',
				},
				parent_team_slug: {
					type: 'string',
					description:
						'The slug of a team to set as the parent team. Ignored when `parent_team_id` is also provided.',
				},
			},
			required: ['name', 'org'],
		},
		output: { $ref: 'team-full' },
		empty: false,
		bodyAlternatives: [],
	}),
	'teams.deleteInOrg': () => ({
		id: 'teams.deleteInOrg',
		method: 'DELETE',
		path: '/orgs/{org}/teams/{team_slug}',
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
	'teams.getByName': () => ({
		id: 'teams.getByName',
		method: 'GET',
		path: '/orgs/{org}/teams/{team_slug}',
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
		output: { $ref: 'team-full' },
		empty: false,
		bodyAlternatives: [],
	}),
	'teams.getMembershipForUserInOrg': () => ({
		id: 'teams.getMembershipForUserInOrg',
		method: 'GET',
		path: '/orgs/{org}/teams/{team_slug}/memberships/{username}',
		request: 'none',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['team_slug', 'path', 'team_slug'],
			['username', 'path', 'username'],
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
				username: {
					type: 'string',
					description: 'The handle for the GitHub user account.',
				},
			},
			required: ['org', 'team_slug', 'username'],
		},
		output: { $ref: 'team-membership' },
		empty: false,
		bodyAlternatives: [],
	}),
	'teams.list': () => ({
		id: 'teams.list',
		method: 'GET',
		path: '/orgs/{org}/teams',
		request: 'none',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['per_page', 'query', 'per_page'],
			['page', 'query', 'page'],
			['team_type', 'query', 'team_type'],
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
				team_type: {
					type: 'string',
					enum: ['all', 'enterprise', 'organization'],
					description:
						'Filter team results by their type. For more information, see "[What kind of team should I use?](https://docs.github.com/admin/concepts/enterprise-fundamentals/teams-in-an-enterprise#what-kind-of-team-should-i-use)"',
				},
			},
			required: ['org'],
		},
		output: { type: 'array', items: { $ref: 'team' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'teams.listChildInOrg': () => ({
		id: 'teams.listChildInOrg',
		method: 'GET',
		path: '/orgs/{org}/teams/{team_slug}/teams',
		request: 'none',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['team_slug', 'path', 'team_slug'],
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
				team_slug: {
					type: 'string',
					description: 'The slug of the team name.',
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
			required: ['org', 'team_slug'],
		},
		output: { type: 'array', items: { $ref: 'team' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'teams.listForAuthenticatedUser': () => ({
		id: 'teams.listForAuthenticatedUser',
		method: 'GET',
		path: '/user/teams',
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
		output: { type: 'array', items: { $ref: 'team-full' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'teams.listMembersInOrg': () => ({
		id: 'teams.listMembersInOrg',
		method: 'GET',
		path: '/orgs/{org}/teams/{team_slug}/members',
		request: 'none',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['team_slug', 'path', 'team_slug'],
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
				team_slug: {
					type: 'string',
					description: 'The slug of the team name.',
				},
				role: {
					type: 'string',
					enum: ['member', 'maintainer', 'all'],
					description: 'Filters members returned by their role in the team.',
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
			required: ['org', 'team_slug'],
		},
		output: { type: 'array', items: { $ref: 'team-member' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'teams.listPendingInvitationsInOrg': () => ({
		id: 'teams.listPendingInvitationsInOrg',
		method: 'GET',
		path: '/orgs/{org}/teams/{team_slug}/invitations',
		request: 'none',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['team_slug', 'path', 'team_slug'],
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
				team_slug: {
					type: 'string',
					description: 'The slug of the team name.',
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
			required: ['org', 'team_slug'],
		},
		output: { type: 'array', items: { $ref: 'organization-invitation' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'teams.listReposInOrg': () => ({
		id: 'teams.listReposInOrg',
		method: 'GET',
		path: '/orgs/{org}/teams/{team_slug}/repos',
		request: 'none',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['team_slug', 'path', 'team_slug'],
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
				team_slug: {
					type: 'string',
					description: 'The slug of the team name.',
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
			required: ['org', 'team_slug'],
		},
		output: { type: 'array', items: { $ref: 'minimal-repository' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'teams.removeMembershipForUserInOrg': () => ({
		id: 'teams.removeMembershipForUserInOrg',
		method: 'DELETE',
		path: '/orgs/{org}/teams/{team_slug}/memberships/{username}',
		request: 'none',
		response: 'empty',
		fields: [
			['org', 'path', 'org'],
			['team_slug', 'path', 'team_slug'],
			['username', 'path', 'username'],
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
				username: {
					type: 'string',
					description: 'The handle for the GitHub user account.',
				},
			},
			required: ['org', 'team_slug', 'username'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'teams.removeRepoInOrg': () => ({
		id: 'teams.removeRepoInOrg',
		method: 'DELETE',
		path: '/orgs/{org}/teams/{team_slug}/repos/{owner}/{repo}',
		request: 'none',
		response: 'empty',
		fields: [
			['org', 'path', 'org'],
			['team_slug', 'path', 'team_slug'],
			['owner', 'path', 'owner'],
			['repo', 'path', 'repo'],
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
				owner: {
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
			required: ['org', 'owner', 'repo', 'team_slug'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'teams.updateInOrg': () => ({
		id: 'teams.updateInOrg',
		method: 'PATCH',
		path: '/orgs/{org}/teams/{team_slug}',
		request: 'json',
		response: 'json',
		fields: [
			['org', 'path', 'org'],
			['team_slug', 'path', 'team_slug'],
			['name', 'body', 'name'],
			['description', 'body', 'description'],
			['privacy', 'body', 'privacy'],
			['notification_setting', 'body', 'notification_setting'],
			['permission', 'body', 'permission'],
			['parent_team_id', 'body', 'parent_team_id'],
			['parent_team_slug', 'body', 'parent_team_slug'],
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
				name: { type: 'string', description: 'The name of the team.' },
				description: {
					type: 'string',
					description: 'The description of the team.',
				},
				privacy: {
					type: 'string',
					description:
						'The level of privacy this team should have. Editing teams without specifying this parameter leaves `privacy` intact. When a team is nested, the `privacy` for parent teams cannot be `secret`. The options are: **For a non-nested team:** * `secret` - only visible to organization owners and members of this team. * `closed` - visible to all members of this organization. **For a parent or child team:** * `closed` - visible to all members of this organization.',
					enum: ['secret', 'closed'],
				},
				notification_setting: {
					type: 'string',
					description:
						'The notification setting the team has chosen. Editing teams without specifying this parameter leaves `notification_setting` intact. The options are: * `notifications_enabled` - team members receive notifications when the team is @mentioned. * `notifications_disabled` - no one receives notifications.',
					enum: ['notifications_enabled', 'notifications_disabled'],
				},
				permission: {
					type: 'string',
					description:
						'**Closing down notice**. The permission that new repositories will be added to the team with when none is specified.',
					enum: ['pull', 'push', 'admin'],
				},
				parent_team_id: {
					type: 'integer',
					nullable: true,
					description: 'The ID of a team to set as the parent team.',
				},
				parent_team_slug: {
					type: 'string',
					nullable: true,
					description:
						'The slug of a team to set as the parent team. Ignored when `parent_team_id` is also provided.',
				},
			},
			required: ['org', 'team_slug'],
		},
		output: { $ref: 'team-full' },
		empty: false,
		bodyAlternatives: [],
	}),
	'users.addEmailForAuthenticatedUser': () => ({
		id: 'users.addEmailForAuthenticatedUser',
		method: 'POST',
		path: '/user/emails',
		request: 'json',
		response: 'json',
		fields: [['emails', 'body', 'emails']],
		input: {
			type: 'object',
			properties: {
				emails: {
					type: 'array',
					description:
						'Adds one or more email addresses to your GitHub account. Must contain at least one email address. **Note:** Alternatively, you can pass a single email address or an `array` of emails addresses directly, but we recommend that you pass an object using the `emails` key.',
					minItems: 1,
					items: { type: 'string' },
				},
			},
			required: ['emails'],
		},
		output: { type: 'array', items: { $ref: 'email' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'users.addSocialAccountForAuthenticatedUser': () => ({
		id: 'users.addSocialAccountForAuthenticatedUser',
		method: 'POST',
		path: '/user/social_accounts',
		request: 'json',
		response: 'json',
		fields: [['account_urls', 'body', 'account_urls']],
		input: {
			type: 'object',
			properties: {
				account_urls: {
					type: 'array',
					description: 'Full URLs for the social media profiles to add.',
					items: { type: 'string' },
				},
			},
			required: ['account_urls'],
		},
		output: { type: 'array', items: { $ref: 'social-account' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'users.block': () => ({
		id: 'users.block',
		method: 'PUT',
		path: '/user/blocks/{username}',
		request: 'none',
		response: 'empty',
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
		empty: true,
		bodyAlternatives: [],
	}),
	'users.checkBlocked': () => ({
		id: 'users.checkBlocked',
		method: 'GET',
		path: '/user/blocks/{username}',
		request: 'none',
		response: 'boolean',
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
	'users.checkFollowingForUser': () => ({
		id: 'users.checkFollowingForUser',
		method: 'GET',
		path: '/users/{username}/following/{target_user}',
		request: 'none',
		response: 'boolean',
		fields: [
			['username', 'path', 'username'],
			['target_user', 'path', 'target_user'],
		],
		input: {
			type: 'object',
			properties: {
				username: {
					type: 'string',
					description: 'The handle for the GitHub user account.',
				},
				target_user: { type: 'string' },
			},
			required: ['target_user', 'username'],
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
	'users.checkPersonIsFollowedByAuthenticated': () => ({
		id: 'users.checkPersonIsFollowedByAuthenticated',
		method: 'GET',
		path: '/user/following/{username}',
		request: 'none',
		response: 'boolean',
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
	'users.createGpgKeyForAuthenticatedUser': () => ({
		id: 'users.createGpgKeyForAuthenticatedUser',
		method: 'POST',
		path: '/user/gpg_keys',
		request: 'json',
		response: 'json',
		fields: [
			['name', 'body', 'name'],
			['armored_public_key', 'body', 'armored_public_key'],
		],
		input: {
			type: 'object',
			properties: {
				name: {
					type: 'string',
					description: 'A descriptive name for the new key.',
				},
				armored_public_key: {
					type: 'string',
					description: 'A GPG key in ASCII-armored format.',
				},
			},
			required: ['armored_public_key'],
		},
		output: { $ref: 'gpg-key' },
		empty: false,
		bodyAlternatives: [],
	}),
	'users.createIssueFieldForAuthenticatedUser': () => ({
		id: 'users.createIssueFieldForAuthenticatedUser',
		method: 'POST',
		path: '/user/issue-fields',
		request: 'json',
		response: 'json',
		fields: [
			['name', 'body', 'name'],
			['description', 'body', 'description'],
			['data_type', 'body', 'data_type'],
			['visibility', 'body', 'visibility'],
			['options', 'body', 'options'],
		],
		input: {
			type: 'object',
			properties: {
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
						'The visibility of the issue field. Can be `restricted` (visible only to the owner and to collaborators on the repository the field is read through) or `all` (visible to all users who can see issues). Defaults to `restricted`.',
					enum: ['restricted', 'all'],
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
			required: ['data_type', 'name'],
		},
		output: { $ref: 'user-issue-field' },
		empty: false,
		bodyAlternatives: [],
	}),
	'users.createIssueTypeForAuthenticatedUser': () => ({
		id: 'users.createIssueTypeForAuthenticatedUser',
		method: 'POST',
		path: '/user/issue-types',
		request: 'json',
		response: 'json',
		fields: [
			['name', 'body', 'name'],
			['is_enabled', 'body', 'is_enabled'],
			['description', 'body', 'description'],
			['color', 'body', 'color'],
		],
		input: {
			type: 'object',
			properties: {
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
			required: ['is_enabled', 'name'],
		},
		output: { $ref: 'issue-type' },
		empty: false,
		bodyAlternatives: [],
	}),
	'users.createPublicSshKeyForAuthenticatedUser': () => ({
		id: 'users.createPublicSshKeyForAuthenticatedUser',
		method: 'POST',
		path: '/user/keys',
		request: 'json',
		response: 'json',
		fields: [
			['title', 'body', 'title'],
			['key', 'body', 'key'],
		],
		input: {
			type: 'object',
			properties: {
				title: {
					type: 'string',
					description: 'A descriptive name for the new key.',
				},
				key: {
					type: 'string',
					description: 'The public SSH key to add to your GitHub account.',
					pattern: '^ssh-(rsa|dss|ed25519) |^ecdsa-sha2-nistp(256|384|521) ',
				},
			},
			required: ['key'],
		},
		output: { $ref: 'key' },
		empty: false,
		bodyAlternatives: [],
	}),
	'users.createSshSigningKeyForAuthenticatedUser': () => ({
		id: 'users.createSshSigningKeyForAuthenticatedUser',
		method: 'POST',
		path: '/user/ssh_signing_keys',
		request: 'json',
		response: 'json',
		fields: [
			['title', 'body', 'title'],
			['key', 'body', 'key'],
		],
		input: {
			type: 'object',
			properties: {
				title: {
					type: 'string',
					description: 'A descriptive name for the new key.',
				},
				key: {
					type: 'string',
					description:
						'The public SSH key to add to your GitHub account. For more information, see "[Checking for existing SSH keys](https://docs.github.com/authentication/connecting-to-github-with-ssh/checking-for-existing-ssh-keys)."',
					pattern:
						'^ssh-(rsa|dss|ed25519) |^ecdsa-sha2-nistp(256|384|521) |^(sk-ssh-ed25519|sk-ecdsa-sha2-nistp256)@openssh.com ',
				},
			},
			required: ['key'],
		},
		output: { $ref: 'ssh-signing-key' },
		empty: false,
		bodyAlternatives: [],
	}),
	'users.deleteAttestationsBulk': () => ({
		id: 'users.deleteAttestationsBulk',
		method: 'POST',
		path: '/users/{username}/attestations/delete-request',
		request: 'json',
		response: 'empty',
		fields: [
			['username', 'path', 'username'],
			['subject_digests', 'body', 'subject_digests'],
			['attestation_ids', 'body', 'attestation_ids'],
		],
		input: {
			type: 'object',
			properties: {
				username: {
					type: 'string',
					description: 'The handle for the GitHub user account.',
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
			required: ['username'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'users.deleteAttestationsById': () => ({
		id: 'users.deleteAttestationsById',
		method: 'DELETE',
		path: '/users/{username}/attestations/{attestation_id}',
		request: 'none',
		response: 'empty',
		fields: [
			['username', 'path', 'username'],
			['attestation_id', 'path', 'attestation_id'],
		],
		input: {
			type: 'object',
			properties: {
				username: {
					type: 'string',
					description: 'The handle for the GitHub user account.',
				},
				attestation_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'Attestation ID',
				},
			},
			required: ['attestation_id', 'username'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'users.deleteAttestationsBySubjectDigest': () => ({
		id: 'users.deleteAttestationsBySubjectDigest',
		method: 'DELETE',
		path: '/users/{username}/attestations/digest/{subject_digest}',
		request: 'none',
		response: 'empty',
		fields: [
			['username', 'path', 'username'],
			['subject_digest', 'path', 'subject_digest'],
		],
		input: {
			type: 'object',
			properties: {
				username: {
					type: 'string',
					description: 'The handle for the GitHub user account.',
				},
				subject_digest: { type: 'string', description: 'Subject Digest' },
			},
			required: ['subject_digest', 'username'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'users.deleteEmailForAuthenticatedUser': () => ({
		id: 'users.deleteEmailForAuthenticatedUser',
		method: 'DELETE',
		path: '/user/emails',
		request: 'json',
		response: 'empty',
		fields: [['emails', 'body', 'emails']],
		input: {
			type: 'object',
			properties: {
				emails: {
					type: 'array',
					description:
						'Email addresses associated with the GitHub user account.',
					minItems: 1,
					items: { type: 'string' },
				},
			},
			required: ['emails'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'users.deleteGpgKeyForAuthenticatedUser': () => ({
		id: 'users.deleteGpgKeyForAuthenticatedUser',
		method: 'DELETE',
		path: '/user/gpg_keys/{gpg_key_id}',
		request: 'none',
		response: 'empty',
		fields: [['gpg_key_id', 'path', 'gpg_key_id']],
		input: {
			type: 'object',
			properties: {
				gpg_key_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the GPG key.',
				},
			},
			required: ['gpg_key_id'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'users.deleteIssueFieldForAuthenticatedUser': () => ({
		id: 'users.deleteIssueFieldForAuthenticatedUser',
		method: 'DELETE',
		path: '/user/issue-fields/{issue_field_id}',
		request: 'none',
		response: 'empty',
		fields: [['issue_field_id', 'path', 'issue_field_id']],
		input: {
			type: 'object',
			properties: {
				issue_field_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the issue field.',
				},
			},
			required: ['issue_field_id'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'users.deleteIssueTypeForAuthenticatedUser': () => ({
		id: 'users.deleteIssueTypeForAuthenticatedUser',
		method: 'DELETE',
		path: '/user/issue-types/{issue_type_id}',
		request: 'none',
		response: 'empty',
		fields: [['issue_type_id', 'path', 'issue_type_id']],
		input: {
			type: 'object',
			properties: {
				issue_type_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the issue type.',
				},
			},
			required: ['issue_type_id'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'users.deletePublicSshKeyForAuthenticatedUser': () => ({
		id: 'users.deletePublicSshKeyForAuthenticatedUser',
		method: 'DELETE',
		path: '/user/keys/{key_id}',
		request: 'none',
		response: 'empty',
		fields: [['key_id', 'path', 'key_id']],
		input: {
			type: 'object',
			properties: {
				key_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the key.',
				},
			},
			required: ['key_id'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'users.deleteSocialAccountForAuthenticatedUser': () => ({
		id: 'users.deleteSocialAccountForAuthenticatedUser',
		method: 'DELETE',
		path: '/user/social_accounts',
		request: 'json',
		response: 'empty',
		fields: [['account_urls', 'body', 'account_urls']],
		input: {
			type: 'object',
			properties: {
				account_urls: {
					type: 'array',
					description: 'Full URLs for the social media profiles to delete.',
					items: { type: 'string' },
				},
			},
			required: ['account_urls'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'users.deleteSshSigningKeyForAuthenticatedUser': () => ({
		id: 'users.deleteSshSigningKeyForAuthenticatedUser',
		method: 'DELETE',
		path: '/user/ssh_signing_keys/{ssh_signing_key_id}',
		request: 'none',
		response: 'empty',
		fields: [['ssh_signing_key_id', 'path', 'ssh_signing_key_id']],
		input: {
			type: 'object',
			properties: {
				ssh_signing_key_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the SSH signing key.',
				},
			},
			required: ['ssh_signing_key_id'],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'users.follow': () => ({
		id: 'users.follow',
		method: 'PUT',
		path: '/user/following/{username}',
		request: 'none',
		response: 'empty',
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
		empty: true,
		bodyAlternatives: [],
	}),
	'users.getGpgKeyForAuthenticatedUser': () => ({
		id: 'users.getGpgKeyForAuthenticatedUser',
		method: 'GET',
		path: '/user/gpg_keys/{gpg_key_id}',
		request: 'none',
		response: 'json',
		fields: [['gpg_key_id', 'path', 'gpg_key_id']],
		input: {
			type: 'object',
			properties: {
				gpg_key_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the GPG key.',
				},
			},
			required: ['gpg_key_id'],
		},
		output: { $ref: 'gpg-key' },
		empty: false,
		bodyAlternatives: [],
	}),
	'users.getPublicSshKeyForAuthenticatedUser': () => ({
		id: 'users.getPublicSshKeyForAuthenticatedUser',
		method: 'GET',
		path: '/user/keys/{key_id}',
		request: 'none',
		response: 'json',
		fields: [['key_id', 'path', 'key_id']],
		input: {
			type: 'object',
			properties: {
				key_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the key.',
				},
			},
			required: ['key_id'],
		},
		output: { $ref: 'key' },
		empty: false,
		bodyAlternatives: [],
	}),
	'users.getSshSigningKeyForAuthenticatedUser': () => ({
		id: 'users.getSshSigningKeyForAuthenticatedUser',
		method: 'GET',
		path: '/user/ssh_signing_keys/{ssh_signing_key_id}',
		request: 'none',
		response: 'json',
		fields: [['ssh_signing_key_id', 'path', 'ssh_signing_key_id']],
		input: {
			type: 'object',
			properties: {
				ssh_signing_key_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: 'The unique identifier of the SSH signing key.',
				},
			},
			required: ['ssh_signing_key_id'],
		},
		output: { $ref: 'ssh-signing-key' },
		empty: false,
		bodyAlternatives: [],
	}),
	'users.listAttestations': () => ({
		id: 'users.listAttestations',
		method: 'GET',
		path: '/users/{username}/attestations/{subject_digest}',
		request: 'none',
		response: 'json',
		fields: [
			['per_page', 'query', 'per_page'],
			['before', 'query', 'before'],
			['after', 'query', 'after'],
			['username', 'path', 'username'],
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
				username: {
					type: 'string',
					description: 'The handle for the GitHub user account.',
				},
				subject_digest: { type: 'string', description: 'Subject Digest' },
				predicate_type: {
					type: 'string',
					description:
						'Optional filter for fetching attestations with a given predicate type. This option accepts `provenance`, `sbom`, `release`, or freeform text for custom predicate types.',
				},
			},
			required: ['subject_digest', 'username'],
		},
		output: {
			anyOf: [
				{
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
				{ $ref: 'empty-object' },
			],
		},
		empty: true,
		bodyAlternatives: [],
	}),
	'users.listAttestationsBulk': () => ({
		id: 'users.listAttestationsBulk',
		method: 'POST',
		path: '/users/{username}/attestations/bulk-list',
		request: 'json',
		response: 'json',
		fields: [
			['per_page', 'query', 'per_page'],
			['before', 'query', 'before'],
			['after', 'query', 'after'],
			['username', 'path', 'username'],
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
				username: {
					type: 'string',
					description: 'The handle for the GitHub user account.',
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
			required: ['subject_digests', 'username'],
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
	'users.listBlockedByAuthenticatedUser': () => ({
		id: 'users.listBlockedByAuthenticatedUser',
		method: 'GET',
		path: '/user/blocks',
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
		output: { type: 'array', items: { $ref: 'simple-user' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'users.listEmailsForAuthenticatedUser': () => ({
		id: 'users.listEmailsForAuthenticatedUser',
		method: 'GET',
		path: '/user/emails',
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
		output: { type: 'array', items: { $ref: 'email' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'users.listFollowedByAuthenticatedUser': () => ({
		id: 'users.listFollowedByAuthenticatedUser',
		method: 'GET',
		path: '/user/following',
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
		output: { type: 'array', items: { $ref: 'simple-user' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'users.listFollowersForAuthenticatedUser': () => ({
		id: 'users.listFollowersForAuthenticatedUser',
		method: 'GET',
		path: '/user/followers',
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
		output: { type: 'array', items: { $ref: 'simple-user' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'users.listFollowersForUser': () => ({
		id: 'users.listFollowersForUser',
		method: 'GET',
		path: '/users/{username}/followers',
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
		output: { type: 'array', items: { $ref: 'simple-user' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'users.listFollowingForUser': () => ({
		id: 'users.listFollowingForUser',
		method: 'GET',
		path: '/users/{username}/following',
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
		output: { type: 'array', items: { $ref: 'simple-user' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'users.listGpgKeysForAuthenticatedUser': () => ({
		id: 'users.listGpgKeysForAuthenticatedUser',
		method: 'GET',
		path: '/user/gpg_keys',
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
		output: { type: 'array', items: { $ref: 'gpg-key' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'users.listGpgKeysForUser': () => ({
		id: 'users.listGpgKeysForUser',
		method: 'GET',
		path: '/users/{username}/gpg_keys',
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
		output: { type: 'array', items: { $ref: 'gpg-key' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'users.listIssueFieldsForAuthenticatedUser': () => ({
		id: 'users.listIssueFieldsForAuthenticatedUser',
		method: 'GET',
		path: '/user/issue-fields',
		request: 'none',
		response: 'json',
		fields: [],
		input: { type: 'object', properties: {}, required: [] },
		output: { type: 'array', items: { $ref: 'user-issue-field' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'users.listIssueTypesForAuthenticatedUser': () => ({
		id: 'users.listIssueTypesForAuthenticatedUser',
		method: 'GET',
		path: '/user/issue-types',
		request: 'none',
		response: 'json',
		fields: [],
		input: { type: 'object', properties: {}, required: [] },
		output: { type: 'array', items: { $ref: 'issue-type' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'users.listPublicEmailsForAuthenticatedUser': () => ({
		id: 'users.listPublicEmailsForAuthenticatedUser',
		method: 'GET',
		path: '/user/public_emails',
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
		output: { type: 'array', items: { $ref: 'email' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'users.listPublicKeysForUser': () => ({
		id: 'users.listPublicKeysForUser',
		method: 'GET',
		path: '/users/{username}/keys',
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
		output: { type: 'array', items: { $ref: 'key-simple' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'users.listPublicSshKeysForAuthenticatedUser': () => ({
		id: 'users.listPublicSshKeysForAuthenticatedUser',
		method: 'GET',
		path: '/user/keys',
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
		output: { type: 'array', items: { $ref: 'key' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'users.listSocialAccountsForAuthenticatedUser': () => ({
		id: 'users.listSocialAccountsForAuthenticatedUser',
		method: 'GET',
		path: '/user/social_accounts',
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
		output: { type: 'array', items: { $ref: 'social-account' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'users.listSocialAccountsForUser': () => ({
		id: 'users.listSocialAccountsForUser',
		method: 'GET',
		path: '/users/{username}/social_accounts',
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
		output: { type: 'array', items: { $ref: 'social-account' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'users.listSshSigningKeysForAuthenticatedUser': () => ({
		id: 'users.listSshSigningKeysForAuthenticatedUser',
		method: 'GET',
		path: '/user/ssh_signing_keys',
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
		output: { type: 'array', items: { $ref: 'ssh-signing-key' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'users.listSshSigningKeysForUser': () => ({
		id: 'users.listSshSigningKeysForUser',
		method: 'GET',
		path: '/users/{username}/ssh_signing_keys',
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
		output: { type: 'array', items: { $ref: 'ssh-signing-key' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'users.setPrimaryEmailVisibilityForAuthenticatedUser': () => ({
		id: 'users.setPrimaryEmailVisibilityForAuthenticatedUser',
		method: 'PATCH',
		path: '/user/email/visibility',
		request: 'json',
		response: 'json',
		fields: [['visibility', 'body', 'visibility']],
		input: {
			type: 'object',
			properties: {
				visibility: {
					type: 'string',
					description: 'Denotes whether an email is publicly visible.',
					enum: ['public', 'private'],
				},
			},
			required: ['visibility'],
		},
		output: { type: 'array', items: { $ref: 'email' } },
		empty: false,
		bodyAlternatives: [],
	}),
	'users.unblock': () => ({
		id: 'users.unblock',
		method: 'DELETE',
		path: '/user/blocks/{username}',
		request: 'none',
		response: 'empty',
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
		empty: true,
		bodyAlternatives: [],
	}),
	'users.unfollow': () => ({
		id: 'users.unfollow',
		method: 'DELETE',
		path: '/user/following/{username}',
		request: 'none',
		response: 'empty',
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
		empty: true,
		bodyAlternatives: [],
	}),
	'users.updateIssueFieldForAuthenticatedUser': () => ({
		id: 'users.updateIssueFieldForAuthenticatedUser',
		method: 'PATCH',
		path: '/user/issue-fields/{issue_field_id}',
		request: 'json',
		response: 'json',
		fields: [
			['issue_field_id', 'path', 'issue_field_id'],
			['name', 'body', 'name'],
			['description', 'body', 'description'],
			['visibility', 'body', 'visibility'],
			['options', 'body', 'options'],
		],
		input: {
			type: 'object',
			properties: {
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
						'The visibility of the issue field. Can be `restricted` (visible only to the owner and to collaborators on the repository the field is read through) or `all` (visible to all users who can see issues).',
					enum: ['restricted', 'all'],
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
			required: ['issue_field_id'],
		},
		output: { $ref: 'user-issue-field' },
		empty: false,
		bodyAlternatives: [],
	}),
	'users.updateIssueTypeForAuthenticatedUser': () => ({
		id: 'users.updateIssueTypeForAuthenticatedUser',
		method: 'PUT',
		path: '/user/issue-types/{issue_type_id}',
		request: 'json',
		response: 'json',
		fields: [
			['issue_type_id', 'path', 'issue_type_id'],
			['name', 'body', 'name'],
			['is_enabled', 'body', 'is_enabled'],
			['description', 'body', 'description'],
			['color', 'body', 'color'],
		],
		input: {
			type: 'object',
			properties: {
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
			required: ['is_enabled', 'issue_type_id', 'name'],
		},
		output: { $ref: 'issue-type' },
		empty: false,
		bodyAlternatives: [],
	}),
};
