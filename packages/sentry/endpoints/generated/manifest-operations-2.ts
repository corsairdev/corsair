// Generated from getsentry/sentry-api-schema@d8e95f7f3c95. Run the Sentry generator to update.
// Entries are SentryOperation values; manifest.ts reads them.
export const operationData2: Record<string, () => unknown> = {
	'replays.get': () => ({
		id: 'replays.get',
		method: 'GET',
		path: '/organizations/{organization_id_or_slug}/replays/{replay_id}/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: true,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['replay_id', 'path', 'replay_id'],
			['statsPeriod', 'query', 'statsPeriod'],
			['start', 'query', 'start'],
			['end', 'query', 'end'],
			['field', 'query', 'field'],
			['project', 'query', 'project'],
			['projectSlug', 'query', 'projectSlug'],
			['environment', 'query', 'environment'],
			['sort', 'query', 'sort'],
			['sortBy', 'query', 'sortBy'],
			['orderBy', 'query', 'orderBy'],
			['query', 'query', 'query'],
			['queryReferrer', 'query', 'queryReferrer'],
			['per_page', 'query', 'per_page'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				replay_id: {
					type: 'string',
					pattern: '^[0-9a-f]{32}$',
					description:
						"The ID of the replay you'd like to retrieve. It is a 32-character hexadecimal string.",
				},
				statsPeriod: { $ref: 'shared_ae9e3d64a9' },
				start: {
					type: 'string',
					description:
						'This defines the start of the time series range as an explicit datetime, either in UTC ISO8601 or epoch seconds. Use along with `end` instead of `statsPeriod`.',
				},
				end: {
					type: 'string',
					description:
						'This defines the inclusive end of the time series range as an explicit datetime, either in UTC ISO8601 or epoch seconds. Use along with `start` instead of `statsPeriod`.',
				},
				field: { $ref: 'shared_8f6487c510' },
				project: {
					anyOf: [
						{
							type: 'array',
							items: { anyOf: [{ type: 'integer' }, { type: 'string' }] },
						},
						{ anyOf: [{ type: 'integer' }, { type: 'string' }] },
					],
					description: 'A list of project IDs or slugs to filter by.',
				},
				projectSlug: {
					anyOf: [
						{ type: 'array', items: { type: 'string' } },
						{ type: 'string' },
					],
					description: 'A list of project slugs to filter your results by.',
				},
				environment: {
					anyOf: [
						{ type: 'array', items: { type: 'string' } },
						{ type: 'string' },
					],
					description: 'The environments to filter by.',
				},
				sort: {
					type: 'string',
					minLength: 1,
					description: 'The field to sort the output by.',
				},
				sortBy: {
					type: 'string',
					minLength: 1,
					description: 'The field to sort the output by.',
				},
				orderBy: {
					type: 'string',
					minLength: 1,
					description: 'The field to sort the output by.',
				},
				query: {
					type: 'string',
					minLength: 1,
					description: 'A structured query string to filter the output by.',
				},
				queryReferrer: {
					type: 'string',
					minLength: 1,
					description: 'Internal referrer identifier used for query tracing.',
				},
				per_page: {
					anyOf: [
						{ type: 'integer' },
						{ type: 'string', pattern: '^-?[0-9]+$' },
					],
					description: 'Limit the number of rows to return in the result.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					description:
						'The cursor parameter is used to paginate results. See here (https://docs.sentry.io/api/pagination/) for how to use this query parameter',
				},
			},
			required: ['organization_id_or_slug', 'replay_id'],
		},
		output: { allOf: [{ $ref: 'GetReplay' }, { $ref: 'shared_3111ede174' }] },
		empty: false,
	}),
	'replays.getDeletionJob': () => ({
		id: 'replays.getDeletionJob',
		method: 'GET',
		path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/replays/jobs/delete/{job_id}/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['project_id_or_slug', 'path', 'project_id_or_slug'],
			['job_id', 'path', 'job_id'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				project_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the project the resource belongs to. Project slugs are unique within each organization.',
				},
				job_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description:
						"The ID of the replay deletion job you'd like to retrieve.",
				},
			},
			required: ['job_id', 'organization_id_or_slug', 'project_id_or_slug'],
		},
		output: { $ref: 'CreateReplayDeletionJob' },
		empty: false,
	}),
	'replays.getRecordingSegment': () => ({
		id: 'replays.getRecordingSegment',
		method: 'GET',
		path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/replays/{replay_id}/recording-segments/{segment_id}/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['project_id_or_slug', 'path', 'project_id_or_slug'],
			['replay_id', 'path', 'replay_id'],
			['segment_id', 'path', 'segment_id'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				project_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the project the resource belongs to. Project slugs are unique within each organization.',
				},
				replay_id: {
					type: 'string',
					pattern: '^[0-9a-f]{32}$',
					description:
						"The ID of the replay you'd like to retrieve. It is a 32-character hexadecimal string.",
				},
				segment_id: {
					anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^[0-9]+$' }],
					description: "The ID of the segment you'd like to retrieve.",
				},
			},
			required: [
				'organization_id_or_slug',
				'project_id_or_slug',
				'replay_id',
				'segment_id',
			],
		},
		output: { $ref: 'GetReplayRecordingSegment' },
		empty: false,
	}),
	'replays.list': () => ({
		id: 'replays.list',
		method: 'GET',
		path: '/organizations/{organization_id_or_slug}/replays/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: true,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['statsPeriod', 'query', 'statsPeriod'],
			['start', 'query', 'start'],
			['end', 'query', 'end'],
			['field', 'query', 'field'],
			['project', 'query', 'project'],
			['projectSlug', 'query', 'projectSlug'],
			['environment', 'query', 'environment'],
			['sort', 'query', 'sort'],
			['sortBy', 'query', 'sortBy'],
			['orderBy', 'query', 'orderBy'],
			['query', 'query', 'query'],
			['queryReferrer', 'query', 'queryReferrer'],
			['per_page', 'query', 'per_page'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				statsPeriod: { $ref: 'shared_ae9e3d64a9' },
				start: {
					type: 'string',
					description:
						'This defines the start of the time series range as an explicit datetime, either in UTC ISO8601 or epoch seconds. Use along with `end` instead of `statsPeriod`.',
				},
				end: {
					type: 'string',
					description:
						'This defines the inclusive end of the time series range as an explicit datetime, either in UTC ISO8601 or epoch seconds. Use along with `start` instead of `statsPeriod`.',
				},
				field: { $ref: 'shared_8f6487c510' },
				project: {
					anyOf: [
						{
							type: 'array',
							items: { anyOf: [{ type: 'integer' }, { type: 'string' }] },
						},
						{ anyOf: [{ type: 'integer' }, { type: 'string' }] },
					],
					description: 'A list of project IDs or slugs to filter by.',
				},
				projectSlug: {
					anyOf: [
						{ type: 'array', items: { type: 'string' } },
						{ type: 'string' },
					],
					description: 'A list of project slugs to filter your results by.',
				},
				environment: {
					anyOf: [
						{ type: 'array', items: { type: 'string' } },
						{ type: 'string' },
					],
					description: 'The environments to filter by.',
				},
				sort: {
					type: 'string',
					minLength: 1,
					description: 'The field to sort the output by.',
				},
				sortBy: {
					type: 'string',
					minLength: 1,
					description: 'The field to sort the output by.',
				},
				orderBy: {
					type: 'string',
					minLength: 1,
					description: 'The field to sort the output by.',
				},
				query: {
					type: 'string',
					minLength: 1,
					description: 'A structured query string to filter the output by.',
				},
				queryReferrer: {
					type: 'string',
					minLength: 1,
					description: 'Internal referrer identifier used for query tracing.',
				},
				per_page: {
					anyOf: [
						{ type: 'integer' },
						{ type: 'string', pattern: '^-?[0-9]+$' },
					],
					description: 'Limit the number of rows to return in the result.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					description:
						'The cursor parameter is used to paginate results. See here (https://docs.sentry.io/api/pagination/) for how to use this query parameter',
				},
			},
			required: ['organization_id_or_slug'],
		},
		output: { allOf: [{ $ref: 'ListReplays' }, { $ref: 'shared_3111ede174' }] },
		empty: false,
	}),
	'replays.listClicks': () => ({
		id: 'replays.listClicks',
		method: 'GET',
		path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/replays/{replay_id}/clicks/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: true,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['project_id_or_slug', 'path', 'project_id_or_slug'],
			['replay_id', 'path', 'replay_id'],
			['cursor', 'query', 'cursor'],
			['environment', 'query', 'environment'],
			['per_page', 'query', 'per_page'],
			['query', 'query', 'query'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				project_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the project the resource belongs to. Project slugs are unique within each organization.',
				},
				replay_id: {
					type: 'string',
					pattern: '^[0-9a-f]{32}$',
					description:
						"The ID of the replay you'd like to retrieve. It is a 32-character hexadecimal string.",
				},
				cursor: {
					type: 'string',
					minLength: 1,
					description:
						'A pointer to the last object fetched and its sort order; used to retrieve the next or previous results.',
				},
				environment: {
					anyOf: [
						{ type: 'array', items: { type: 'string' } },
						{ type: 'string' },
					],
					description: 'The name of environments to filter by.',
				},
				per_page: {
					anyOf: [
						{ type: 'integer' },
						{ type: 'string', pattern: '^-?[0-9]+$' },
					],
					description:
						'Limit the number of rows to return in the result. Default and maximum allowed is 100.',
				},
				query: {
					type: 'string',
					description:
						'Filters results by using [query syntax](/product/sentry-basics/search/). Example: `query=(transaction:foo AND release:abc) OR (transaction:[bar,baz] AND release:def)`',
				},
			},
			required: ['organization_id_or_slug', 'project_id_or_slug', 'replay_id'],
		},
		output: {
			allOf: [{ $ref: 'ListReplayClicks' }, { $ref: 'shared_3111ede174' }],
		},
		empty: false,
	}),
	'replays.listDeletionJobs': () => ({
		id: 'replays.listDeletionJobs',
		method: 'GET',
		path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/replays/jobs/delete/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['project_id_or_slug', 'path', 'project_id_or_slug'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				project_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the project the resource belongs to. Project slugs are unique within each organization.',
				},
			},
			required: ['organization_id_or_slug', 'project_id_or_slug'],
		},
		output: { $ref: 'ListReplayDeletionJobs' },
		empty: false,
	}),
	'replays.listRecordingSegments': () => ({
		id: 'replays.listRecordingSegments',
		method: 'GET',
		path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/replays/{replay_id}/recording-segments/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: true,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['project_id_or_slug', 'path', 'project_id_or_slug'],
			['replay_id', 'path', 'replay_id'],
			['cursor', 'query', 'cursor'],
			['per_page', 'query', 'per_page'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				project_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the project the resource belongs to. Project slugs are unique within each organization.',
				},
				replay_id: {
					type: 'string',
					pattern: '^[0-9a-f]{32}$',
					description:
						"The ID of the replay you'd like to retrieve. It is a 32-character hexadecimal string.",
				},
				cursor: {
					type: 'string',
					minLength: 1,
					description:
						'A pointer to the last object fetched and its sort order; used to retrieve the next or previous results.',
				},
				per_page: {
					anyOf: [
						{ type: 'integer' },
						{ type: 'string', pattern: '^-?[0-9]+$' },
					],
					description:
						'Limit the number of rows to return in the result. Default and maximum allowed is 100.',
				},
			},
			required: ['organization_id_or_slug', 'project_id_or_slug', 'replay_id'],
		},
		output: {
			type: 'object',
			required: ['items', 'nextCursor', 'hasMore'],
			'x-page': true,
			properties: {
				items: {
					type: 'array',
					items: {
						type: 'array',
						items: { type: 'object', additionalProperties: {} },
					},
				},
				nextCursor: {
					type: 'string',
					nullable: true,
					description:
						'Pass as `cursor` to read the next page; null on the last page.',
				},
				hasMore: {
					type: 'boolean',
					description: 'True when Sentry has another page after this one.',
				},
			},
		},
		empty: false,
	}),
	'replays.listSelectors': () => ({
		id: 'replays.listSelectors',
		method: 'GET',
		path: '/organizations/{organization_id_or_slug}/replay-selectors/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: true,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['environment', 'query', 'environment'],
			['statsPeriod', 'query', 'statsPeriod'],
			['start', 'query', 'start'],
			['end', 'query', 'end'],
			['project', 'query', 'project'],
			['projectSlug', 'query', 'projectSlug'],
			['sort', 'query', 'sort'],
			['sortBy', 'query', 'sortBy'],
			['orderBy', 'query', 'orderBy'],
			['cursor', 'query', 'cursor'],
			['per_page', 'query', 'per_page'],
			['query', 'query', 'query'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				environment: {
					anyOf: [
						{ type: 'array', items: { type: 'string' } },
						{ type: 'string' },
					],
					description: 'The environment to filter by.',
				},
				statsPeriod: {
					type: 'string',
					minLength: 1,
					description:
						'This defines the range of the time series, relative to now. The range is given in a `` format. For example `1d` for a one day range. Possible units are `m` for minutes, `h` for hours, `d` for days and `w` for weeks.You must either provide a `statsPeriod`, or a `start` and `end`.',
				},
				start: {
					type: 'string',
					description:
						'This defines the start of the time series range as an explicit datetime, either in UTC ISO8601 or epoch seconds.Use along with `end` instead of `statsPeriod`.',
				},
				end: {
					type: 'string',
					description:
						'This defines the inclusive end of the time series range as an explicit datetime, either in UTC ISO8601 or epoch seconds.Use along with `start` instead of `statsPeriod`.',
				},
				project: {
					anyOf: [
						{
							type: 'array',
							items: { anyOf: [{ type: 'integer' }, { type: 'string' }] },
						},
						{ anyOf: [{ type: 'integer' }, { type: 'string' }] },
					],
					description: 'A list of project IDs or slugs to filter by.',
				},
				projectSlug: {
					anyOf: [
						{ type: 'array', items: { type: 'string' } },
						{ type: 'string' },
					],
					description: 'A list of project slugs to filter your results by.',
				},
				sort: {
					type: 'string',
					minLength: 1,
					description: 'The field to sort the output by.',
				},
				sortBy: {
					type: 'string',
					minLength: 1,
					description: 'The field to sort the output by.',
				},
				orderBy: {
					type: 'string',
					minLength: 1,
					description: 'The field to sort the output by.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					description:
						'A pointer to the last object fetched and its sort order; used to retrieve the next or previous results.',
				},
				per_page: {
					anyOf: [
						{ type: 'integer' },
						{ type: 'string', pattern: '^-?[0-9]+$' },
					],
					description:
						'Limit the number of rows to return in the result. Default and maximum allowed is 100.',
				},
				query: {
					type: 'string',
					description:
						'Filters results by using [query syntax](/product/sentry-basics/search/). Example: `query=(transaction:foo AND release:abc) OR (transaction:[bar,baz] AND release:def)`',
				},
			},
			required: ['organization_id_or_slug'],
		},
		output: {
			allOf: [{ $ref: 'ListSelectors' }, { $ref: 'shared_3111ede174' }],
		},
		empty: false,
	}),
	'replays.listViewedBy': () => ({
		id: 'replays.listViewedBy',
		method: 'GET',
		path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/replays/{replay_id}/viewed-by/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['project_id_or_slug', 'path', 'project_id_or_slug'],
			['replay_id', 'path', 'replay_id'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				project_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the project the resource belongs to. Project slugs are unique within each organization.',
				},
				replay_id: {
					type: 'string',
					pattern: '^[0-9a-f]{32}$',
					description:
						"The ID of the replay you'd like to retrieve. It is a 32-character hexadecimal string.",
				},
			},
			required: ['organization_id_or_slug', 'project_id_or_slug', 'replay_id'],
		},
		output: { $ref: 'GetReplayViewedBy' },
		empty: false,
	}),
	'repositories.linkToProject': () => ({
		id: 'repositories.linkToProject',
		method: 'POST',
		path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/repo/',
		auth: 'token',
		request: 'json',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['project_id_or_slug', 'path', 'project_id_or_slug'],
			['repositoryId', 'body', 'repositoryId'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				project_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the project the resource belongs to. Project slugs are unique within each organization.',
				},
				repositoryId: {
					type: 'integer',
					description: 'The ID of the repository to link.',
				},
			},
			required: [
				'organization_id_or_slug',
				'project_id_or_slug',
				'repositoryId',
			],
		},
		output: { $ref: 'ProjectRepoLinkResponse' },
		empty: false,
	}),
	'repositories.list': () => ({
		id: 'repositories.list',
		method: 'GET',
		path: '/organizations/{organization_id_or_slug}/repos/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: true,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['query', 'query', 'query'],
			['status', 'query', 'status'],
			['integration_id', 'query', 'integration_id'],
			['expand', 'query', 'expand'],
			['cursor', 'query', 'cursor'],
			['per_page', 'query', 'per_page'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				query: { type: 'string', description: 'Filter repositories by name.' },
				status: {
					type: 'string',
					enum: ['active', 'deleted'],
					description: 'Filter repositories by status. Defaults to `active`.',
				},
				integration_id: {
					type: 'string',
					description: 'Filter repositories by integration ID.',
				},
				expand: {
					anyOf: [
						{ type: 'array', items: { type: 'string' } },
						{ type: 'string' },
					],
					description:
						'Optional repository fields to expand, such as `settings`.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					description:
						'A pointer to the last object fetched and its sort order; used to retrieve the next or previous results.',
				},
				per_page: {
					anyOf: [
						{ type: 'integer' },
						{ type: 'string', pattern: '^-?[0-9]+$' },
					],
					description:
						'The maximum number of repositories to return per page (1–100).',
				},
			},
			required: ['organization_id_or_slug'],
		},
		output: {
			type: 'object',
			required: ['items', 'nextCursor', 'hasMore'],
			'x-page': true,
			properties: {
				items: { $ref: 'ListOrganizationRepositoriesResponse' },
				nextCursor: {
					type: 'string',
					nullable: true,
					description:
						'Pass as `cursor` to read the next page; null on the last page.',
				},
				hasMore: {
					type: 'boolean',
					description: 'True when Sentry has another page after this one.',
				},
			},
		},
		empty: false,
	}),
	'repositories.listCommits': () => ({
		id: 'repositories.listCommits',
		method: 'GET',
		path: '/organizations/{organization_id_or_slug}/repos/{repo_id}/commits/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: true,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['repo_id', 'path', 'repo_id'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				repo_id: { type: 'string', description: 'The repository ID.' },
				cursor: {
					type: 'string',
					minLength: 1,
					description:
						'A pointer to the last object fetched and its sort order; used to retrieve the next or previous results.',
				},
			},
			required: ['organization_id_or_slug', 'repo_id'],
		},
		output: {
			type: 'object',
			required: ['items', 'nextCursor', 'hasMore'],
			'x-page': true,
			properties: {
				items: { $ref: 'CommitSerializerResponse' },
				nextCursor: {
					type: 'string',
					nullable: true,
					description:
						'Pass as `cursor` to read the next page; null on the last page.',
				},
				hasMore: {
					type: 'boolean',
					description: 'True when Sentry has another page after this one.',
				},
			},
		},
		empty: false,
	}),
	'repositories.listForProject': () => ({
		id: 'repositories.listForProject',
		method: 'GET',
		path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/repo/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['project_id_or_slug', 'path', 'project_id_or_slug'],
			['includeMappingCount', 'query', 'includeMappingCount'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				project_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the project the resource belongs to. Project slugs are unique within each organization.',
				},
				includeMappingCount: {
					type: 'string',
					description:
						'When set to `1`, each row includes a `mappingCount` field with the number of code path mappings for that repository. Omitted by default to keep the response lightweight.',
				},
			},
			required: ['organization_id_or_slug', 'project_id_or_slug'],
		},
		output: { $ref: 'ProjectRepoListResponse' },
		empty: false,
	}),
	'repositories.updateSettings': () => ({
		id: 'repositories.updateSettings',
		method: 'PUT',
		path: '/organizations/{organization_id_or_slug}/repos/settings/',
		auth: 'token',
		request: 'json',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['repositoryIds', 'body', 'repositoryIds'],
			['enabledCodeReview', 'body', 'enabledCodeReview'],
			['codeReviewTriggers', 'body', 'codeReviewTriggers'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				repositoryIds: {
					type: 'array',
					description:
						'List of repository IDs to update settings for. Maximum 1000 repositories.',
					maxItems: 1000,
					items: { type: 'integer' },
				},
				enabledCodeReview: {
					type: 'boolean',
					description: 'Whether code review is enabled for these repositories',
				},
				codeReviewTriggers: {
					type: 'array',
					description: 'List of triggers for code review',
					items: {
						type: 'string',
						description:
							'A code review trigger to enable. * `on_new_commit` * `on_ready_for_review`',
						enum: ['on_new_commit', 'on_ready_for_review'],
					},
				},
			},
			required: ['organization_id_or_slug', 'repositoryIds'],
		},
		output: { $ref: 'ListOrganizationRepositoriesResponse' },
		empty: false,
	}),
	'scim.deleteGroup': () => ({
		id: 'scim.deleteGroup',
		method: 'DELETE',
		path: '/organizations/{organization_id_or_slug}/scim/v2/Groups/{team_id_or_slug}',
		auth: 'token',
		request: 'none',
		response: 'empty',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['team_id_or_slug', 'path', 'team_id_or_slug'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				team_id_or_slug: {
					type: 'string',
					description: 'The ID or slug of the team the resource belongs to.',
				},
			},
			required: ['organization_id_or_slug', 'team_id_or_slug'],
		},
		empty: true,
	}),
	'scim.deleteUser': () => ({
		id: 'scim.deleteUser',
		method: 'DELETE',
		path: '/organizations/{organization_id_or_slug}/scim/v2/Users/{member_id}',
		auth: 'token',
		request: 'none',
		response: 'empty',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['member_id', 'path', 'member_id'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				member_id: {
					type: 'string',
					description: 'The ID of the member to delete.',
				},
			},
			required: ['member_id', 'organization_id_or_slug'],
		},
		empty: true,
	}),
	'scim.getGroup': () => ({
		id: 'scim.getGroup',
		method: 'GET',
		path: '/organizations/{organization_id_or_slug}/scim/v2/Groups/{team_id_or_slug}',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['team_id_or_slug', 'path', 'team_id_or_slug'],
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
		],
		input: {
			type: 'object',
			properties: {
				team_id_or_slug: {
					type: 'string',
					description: 'The ID or slug of the team the resource belongs to.',
				},
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
			},
			required: ['organization_id_or_slug', 'team_id_or_slug'],
		},
		output: { $ref: 'TeamSCIM' },
		empty: false,
	}),
	'scim.getResourceType': () => ({
		id: 'scim.getResourceType',
		method: 'GET',
		path: '/organizations/{organization_id_or_slug}/scim/v2/ResourceTypes/{resource_type_name}',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['resource_type_name', 'path', 'resource_type_name'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				resource_type_name: {
					type: 'string',
					description: 'The SCIM resource type name: `User` or `Group`.',
				},
			},
			required: ['organization_id_or_slug', 'resource_type_name'],
		},
		output: { $ref: 'SCIMResourceTypeResponse' },
		empty: false,
	}),
	'scim.getSchema': () => ({
		id: 'scim.getSchema',
		method: 'GET',
		path: '/organizations/{organization_id_or_slug}/scim/v2/Schemas/{schema_uri}',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['schema_uri', 'path', 'schema_uri'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				schema_uri: {
					type: 'string',
					description:
						'The SCIM schema URI, e.g. `urn:ietf:params:scim:schemas:core:2.0:User`.',
				},
			},
			required: ['organization_id_or_slug', 'schema_uri'],
		},
		output: { $ref: 'SCIMSchemaResponse' },
		empty: false,
	}),
	'scim.getServiceProviderConfig': () => ({
		id: 'scim.getServiceProviderConfig',
		method: 'GET',
		path: '/organizations/{organization_id_or_slug}/scim/v2/ServiceProviderConfig',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [['organization_id_or_slug', 'path', 'organization_id_or_slug']],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
			},
			required: ['organization_id_or_slug'],
		},
		output: { $ref: 'SCIMServiceProviderConfigResponse' },
		empty: false,
	}),
	'scim.getUser': () => ({
		id: 'scim.getUser',
		method: 'GET',
		path: '/organizations/{organization_id_or_slug}/scim/v2/Users/{member_id}',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['member_id', 'path', 'member_id'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				member_id: {
					type: 'string',
					description: 'The ID of the member to query.',
				},
			},
			required: ['member_id', 'organization_id_or_slug'],
		},
		output: { $ref: 'OrganizationMemberSCIM' },
		empty: false,
	}),
	'scim.listGroups': () => ({
		id: 'scim.listGroups',
		method: 'GET',
		path: '/organizations/{organization_id_or_slug}/scim/v2/Groups',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['startIndex', 'query', 'startIndex'],
			['count', 'query', 'count'],
			['filter', 'query', 'filter'],
			['excludedAttributes', 'query', 'excludedAttributes'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				startIndex: {
					anyOf: [
						{ type: 'integer', minimum: 1 },
						{ type: 'string', pattern: '^-?[0-9]+$' },
					],
					description: 'SCIM 1-offset based index for pagination.',
				},
				count: {
					anyOf: [
						{ type: 'integer', minimum: 0 },
						{ type: 'string', pattern: '^-?[0-9]+$' },
					],
					description:
						'The maximum number of results the query should return, maximum of 100.',
				},
				filter: {
					type: 'string',
					minLength: 1,
					description:
						'A SCIM filter expression. The only operator currently supported is `eq`.',
				},
				excludedAttributes: {
					anyOf: [
						{ type: 'array', items: { type: 'string' } },
						{ type: 'string' },
					],
					description:
						'Fields that should be left off of return values. Right now the only supported field for this query is members.',
				},
			},
			required: ['organization_id_or_slug'],
		},
		output: { $ref: 'SCIMListResponseEnvelopeSCIMTeamIndexResponse' },
		empty: false,
	}),
	'scim.listResourceTypes': () => ({
		id: 'scim.listResourceTypes',
		method: 'GET',
		path: '/organizations/{organization_id_or_slug}/scim/v2/ResourceTypes',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [['organization_id_or_slug', 'path', 'organization_id_or_slug']],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
			},
			required: ['organization_id_or_slug'],
		},
		output: { $ref: 'SCIMListResourceTypesResponse' },
		empty: false,
	}),
	'scim.listUsers': () => ({
		id: 'scim.listUsers',
		method: 'GET',
		path: '/organizations/{organization_id_or_slug}/scim/v2/Users',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['startIndex', 'query', 'startIndex'],
			['count', 'query', 'count'],
			['filter', 'query', 'filter'],
			['excludedAttributes', 'query', 'excludedAttributes'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				startIndex: {
					anyOf: [
						{ type: 'integer', minimum: 1 },
						{ type: 'string', pattern: '^-?[0-9]+$' },
					],
					description: 'SCIM 1-offset based index for pagination.',
				},
				count: {
					anyOf: [
						{ type: 'integer', minimum: 0 },
						{ type: 'string', pattern: '^-?[0-9]+$' },
					],
					description:
						'The maximum number of results the query should return, maximum of 100.',
				},
				filter: {
					type: 'string',
					minLength: 1,
					description:
						'A SCIM filter expression. The only operator currently supported is `eq`.',
				},
				excludedAttributes: {
					anyOf: [
						{ type: 'array', items: { type: 'string' } },
						{ type: 'string' },
					],
					description:
						'Fields that should be left off of return values. Right now the only supported field for this query is members.',
				},
			},
			required: ['organization_id_or_slug'],
		},
		output: { $ref: 'SCIMListResponseEnvelopeSCIMMemberIndexResponse' },
		empty: false,
	}),
	'scim.provisionGroup': () => ({
		id: 'scim.provisionGroup',
		method: 'POST',
		path: '/organizations/{organization_id_or_slug}/scim/v2/Groups',
		auth: 'token',
		request: 'json',
		response: 'json',
		paginated: false,
		replayable: false,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['displayName', 'body', 'displayName'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				displayName: {
					type: 'string',
					description: 'The slug of the team that is shown in the UI.',
				},
			},
			required: ['displayName', 'organization_id_or_slug'],
		},
		output: { $ref: 'TeamSCIM' },
		empty: false,
	}),
	'scim.provisionUser': () => ({
		id: 'scim.provisionUser',
		method: 'POST',
		path: '/organizations/{organization_id_or_slug}/scim/v2/Users',
		auth: 'token',
		request: 'json',
		response: 'json',
		paginated: false,
		replayable: false,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['userName', 'body', 'userName'],
			['sentryOrgRole', 'body', 'sentryOrgRole'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				userName: {
					type: 'string',
					description: 'The SAML field used for email.',
				},
				sentryOrgRole: {
					type: 'string',
					description:
						"The organization role of the member. If unspecified, this will be set to the organization's default role. The options are: * `billing` - Can manage payment and compliance details. * `member` - Can view and act on events, as well as view most other data within the organization. * `manager` - Has full management access to all teams and projects. Can also manage the organization's membership. *...",
					enum: ['billing', 'member', 'manager', 'admin'],
				},
			},
			required: ['organization_id_or_slug', 'userName'],
		},
		output: { $ref: 'OrganizationMemberSCIM' },
		empty: false,
	}),
	'scim.updateGroup': () => ({
		id: 'scim.updateGroup',
		method: 'PATCH',
		path: '/organizations/{organization_id_or_slug}/scim/v2/Groups/{team_id_or_slug}',
		auth: 'token',
		request: 'json',
		response: 'empty',
		paginated: false,
		replayable: false,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['team_id_or_slug', 'path', 'team_id_or_slug'],
			['schemas', 'body', 'schemas'],
			['Operations', 'body', 'Operations'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				team_id_or_slug: {
					type: 'string',
					description: 'The ID or slug of the team the resource belongs to.',
				},
				schemas: {
					type: 'array',
					description:
						'SCIM schema URIs identifying the request format. Must be the PatchOp schema.',
					items: { type: 'string' },
				},
				Operations: {
					type: 'array',
					description:
						'The list of operations to perform. Valid operations are: * Renaming a team: ``json { "Operations": [{ "op": "replace", "value": { "id": 23, "displayName": "newName" } }] } `` * Adding a member to a team: ``json { "Operations": [{ "op": "add", "path": "members", "value": [ { "value": 23, "display": "testexample@example.com" } ] }] } `` * Removing a member from a team: ``json { "Operations": [{...',
					items: { $ref: 'SCIMTeamPatchOperation' },
				},
			},
			required: [
				'Operations',
				'organization_id_or_slug',
				'schemas',
				'team_id_or_slug',
			],
		},
		empty: true,
	}),
	'scim.updateUser': () => ({
		id: 'scim.updateUser',
		method: 'PATCH',
		path: '/organizations/{organization_id_or_slug}/scim/v2/Users/{member_id}',
		auth: 'token',
		request: 'json',
		response: 'empty',
		paginated: false,
		replayable: false,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['member_id', 'path', 'member_id'],
			['Operations', 'body', 'Operations'],
			['schemas', 'body', 'schemas'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				member_id: {
					type: 'string',
					description: 'The ID of the member to update.',
				},
				Operations: {
					type: 'array',
					description:
						'A list of operations to perform. Currently, the only valid operation is setting a member\'s `active` attribute to false, after which the member will be permanently deleted. ``json { "Operations": [{ "op": "replace", "path": "active", "value": False }] } ``',
					maxItems: 100,
					items: {
						type: 'object',
						required: ['op', 'value'],
						properties: {
							op: { type: 'string' },
							value: {},
							path: { type: 'string' },
						},
					},
				},
				schemas: {
					type: 'array',
					description:
						'SCIM schema URIs identifying the request format. Must be the PatchOp schema.',
					items: { type: 'string' },
				},
			},
			required: ['Operations', 'member_id', 'organization_id_or_slug'],
		},
		empty: true,
	}),
	'seer.addRepositories': () => ({
		id: 'seer.addRepositories',
		method: 'POST',
		path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/seer/repos/',
		auth: 'token',
		request: 'json',
		response: 'empty',
		paginated: false,
		replayable: false,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['project_id_or_slug', 'path', 'project_id_or_slug'],
			['repos', 'body', 'repos'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				project_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the project the resource belongs to. Project slugs are unique within each organization.',
				},
				repos: {
					type: 'array',
					description:
						'Repositories to link and configure for Seer in this project.',
					items: { $ref: 'SeerProjectRepoCreate' },
				},
			},
			required: ['organization_id_or_slug', 'project_id_or_slug', 'repos'],
		},
		empty: true,
	}),
	'seer.listModels': () => ({
		id: 'seer.listModels',
		method: 'GET',
		path: '/seer/models/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [],
		input: { type: 'object', properties: {} },
		output: { $ref: 'SeerModelsResponse' },
		empty: false,
	}),
	'seer.listRepositories': () => ({
		id: 'seer.listRepositories',
		method: 'GET',
		path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/seer/repos/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: true,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['project_id_or_slug', 'path', 'project_id_or_slug'],
			['query', 'query', 'query'],
			['sortBy', 'query', 'sortBy'],
			['cursor', 'query', 'cursor'],
			['per_page', 'query', 'per_page'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				project_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the project the resource belongs to. Project slugs are unique within each organization.',
				},
				query: {
					type: 'string',
					description:
						'Filter repositories using Sentry search syntax. `name` supports substring matching and is also the free-text key. `provider` supports `=`, `!=`, `IN`, and `NOT IN` operators, and matches with or without the `integrations:` prefix.',
				},
				sortBy: {
					type: 'string',
					enum: ['-name', '-provider', 'name', 'provider'],
					description:
						'Sort by repository name or provider. Defaults to `name`.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					description:
						'A pointer to the last object fetched and its sort order; used to retrieve the next or previous results.',
				},
				per_page: {
					anyOf: [
						{ type: 'integer' },
						{ type: 'string', pattern: '^-?[0-9]+$' },
					],
					description: 'The maximum number of results per page.',
				},
			},
			required: ['organization_id_or_slug', 'project_id_or_slug'],
		},
		output: {
			type: 'object',
			required: ['items', 'nextCursor', 'hasMore'],
			'x-page': true,
			properties: {
				items: { $ref: 'ProjectSeerRepositoriesResponse' },
				nextCursor: {
					type: 'string',
					nullable: true,
					description:
						'Pass as `cursor` to read the next page; null on the last page.',
				},
				hasMore: {
					type: 'boolean',
					description: 'True when Sentry has another page after this one.',
				},
			},
		},
		empty: false,
	}),
	'seer.replaceRepositories': () => ({
		id: 'seer.replaceRepositories',
		method: 'PUT',
		path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/seer/repos/',
		auth: 'token',
		request: 'json',
		response: 'empty',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['project_id_or_slug', 'path', 'project_id_or_slug'],
			['repos', 'body', 'repos'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				project_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the project the resource belongs to. Project slugs are unique within each organization.',
				},
				repos: {
					type: 'array',
					description:
						'Repositories to link and configure for Seer in this project.',
					items: { $ref: 'SeerProjectRepoCreate' },
				},
			},
			required: ['organization_id_or_slug', 'project_id_or_slug', 'repos'],
		},
		empty: true,
	}),
	'sentryAppInstallations.deleteExternalIssue': () => ({
		id: 'sentryAppInstallations.deleteExternalIssue',
		method: 'DELETE',
		path: '/sentry-app-installations/{uuid}/external-issues/{external_issue_id}/',
		auth: 'token',
		request: 'none',
		response: 'empty',
		paginated: false,
		replayable: true,
		fields: [
			['uuid', 'path', 'uuid'],
			['external_issue_id', 'path', 'external_issue_id'],
		],
		input: {
			type: 'object',
			properties: {
				uuid: {
					type: 'string',
					description: 'The uuid of the integration platform integration.',
				},
				external_issue_id: {
					type: 'string',
					description: 'The ID of the external issue.',
				},
			},
			required: ['external_issue_id', 'uuid'],
		},
		empty: true,
	}),
	'sentryAppInstallations.executeExternalIssueAction': () => ({
		id: 'sentryAppInstallations.executeExternalIssueAction',
		method: 'POST',
		path: '/sentry-app-installations/{uuid}/external-issue-actions/',
		auth: 'token',
		request: 'json',
		response: 'json',
		paginated: false,
		replayable: false,
		fields: [
			['uuid', 'path', 'uuid'],
			['expectedExternalIssueUrl', 'query', 'expectedExternalIssueUrl'],
			['groupId', 'body', 'groupId'],
			['action', 'body', 'action'],
			['uri', 'body', 'uri'],
		],
		input: {
			type: 'object',
			properties: {
				uuid: {
					type: 'string',
					description: 'The UUID of the Sentry App installation.',
				},
				expectedExternalIssueUrl: {
					type: 'string',
					minLength: 1,
					description:
						'The exact canonical webUrl of the external issue to link. Only supported for action=link. An existing matching association is a no-op; a different association or callback URL returns 409 without replacing the link.',
				},
				groupId: {
					type: 'string',
					description: 'The numeric Sentry issue ID.',
				},
				action: {
					type: 'string',
					description: 'The action to perform: `link` or `create`.',
					enum: ['link', 'create'],
				},
				uri: {
					type: 'string',
					description:
						"The relative callback URI from the app's issue-link form.",
				},
			},
			required: ['action', 'groupId', 'uri', 'uuid'],
		},
		output: { $ref: 'PlatformExternalIssueResponse' },
		empty: false,
	}),
	'sentryAppInstallations.getExternalRequestOptions': () => ({
		id: 'sentryAppInstallations.getExternalRequestOptions',
		method: 'GET',
		path: '/sentry-app-installations/{uuid}/external-requests/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['uuid', 'path', 'uuid'],
			['uri', 'query', 'uri'],
			['projectId', 'query', 'projectId'],
			['query', 'query', 'query'],
			['dependentData', 'query', 'dependentData'],
		],
		input: {
			type: 'object',
			properties: {
				uuid: {
					type: 'string',
					description: 'The UUID of the Sentry App installation.',
				},
				uri: {
					type: 'string',
					minLength: 1,
					description:
						"The relative URI of the select field's options callback.",
				},
				projectId: {
					anyOf: [
						{ type: 'integer' },
						{ type: 'string', pattern: '^-?[0-9]+$' },
					],
					description:
						'The Sentry project ID to include in the options request.',
				},
				query: {
					type: 'string',
					minLength: 1,
					description: 'The search text for select options.',
				},
				dependentData: {
					type: 'string',
					minLength: 1,
					description:
						'A JSON-encoded object containing the values of fields this select depends on.',
				},
			},
			required: ['uri', 'uuid'],
		},
		output: { $ref: 'SentryAppExternalRequestOptionsResponse' },
		empty: false,
	}),
	'sentryAppInstallations.upsertExternalIssue': () => ({
		id: 'sentryAppInstallations.upsertExternalIssue',
		method: 'POST',
		path: '/sentry-app-installations/{uuid}/external-issues/',
		auth: 'token',
		request: 'json',
		response: 'json',
		paginated: false,
		replayable: false,
		fields: [
			['uuid', 'path', 'uuid'],
			['issueId', 'body', 'issueId'],
			['webUrl', 'body', 'webUrl'],
			['project', 'body', 'project'],
			['identifier', 'body', 'identifier'],
		],
		input: {
			type: 'object',
			properties: {
				uuid: {
					type: 'string',
					description: 'The uuid of the integration platform integration.',
				},
				issueId: {
					type: 'integer',
					description:
						'The ID of the Sentry issue to link the external issue to.',
				},
				webUrl: {
					type: 'string',
					description: 'The URL of the external service to link the issue to.',
				},
				project: {
					type: 'string',
					description: "The external service's project.",
				},
				identifier: {
					type: 'string',
					description: 'A unique identifier of the external issue.',
				},
			},
			required: ['identifier', 'issueId', 'project', 'uuid', 'webUrl'],
		},
		output: {
			type: 'object',
			required: ['id', 'issueId', 'serviceType', 'displayName', 'webUrl'],
			properties: {
				id: { type: 'string', description: 'ID of the external issue link' },
				issueId: { type: 'string', description: 'ID of the Sentry issue' },
				serviceType: {
					type: 'string',
					description:
						'Slug of the custom integration that created the external issue',
				},
				displayName: {
					type: 'string',
					description: 'Display name of the external issue, such as ABC-123',
				},
				webUrl: { type: 'string', description: 'URL of the external issue' },
			},
		},
		empty: false,
	}),
	'sentryApps.delete': () => ({
		id: 'sentryApps.delete',
		method: 'DELETE',
		path: '/sentry-apps/{sentry_app_id_or_slug}/',
		auth: 'token',
		request: 'none',
		response: 'empty',
		paginated: false,
		replayable: true,
		fields: [['sentry_app_id_or_slug', 'path', 'sentry_app_id_or_slug']],
		input: {
			type: 'object',
			properties: {
				sentry_app_id_or_slug: {
					type: 'string',
					description: 'The ID or slug of the custom integration.',
				},
			},
			required: ['sentry_app_id_or_slug'],
		},
		empty: true,
	}),
	'sentryApps.get': () => ({
		id: 'sentryApps.get',
		method: 'GET',
		path: '/sentry-apps/{sentry_app_id_or_slug}/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [['sentry_app_id_or_slug', 'path', 'sentry_app_id_or_slug']],
		input: {
			type: 'object',
			properties: {
				sentry_app_id_or_slug: {
					type: 'string',
					description: 'The ID or slug of the custom integration.',
				},
			},
			required: ['sentry_app_id_or_slug'],
		},
		output: { $ref: 'SentryAppDetailsResponse' },
		empty: false,
	}),
	'sentryApps.list': () => ({
		id: 'sentryApps.list',
		method: 'GET',
		path: '/organizations/{organization_id_or_slug}/sentry-apps/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [['organization_id_or_slug', 'path', 'organization_id_or_slug']],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
			},
			required: ['organization_id_or_slug'],
		},
		output: { $ref: 'OrganizationSentryAppDetailsResponse' },
		empty: false,
	}),
	'sentryApps.listComponents': () => ({
		id: 'sentryApps.listComponents',
		method: 'GET',
		path: '/organizations/{organization_id_or_slug}/sentry-app-components/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: true,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['cursor', 'query', 'cursor'],
			['filter', 'query', 'filter'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					description:
						'A pointer to the last object fetched and its sort order; used to retrieve the next or previous results.',
				},
				filter: {
					type: 'string',
					description: 'Filter components by type, such as `issue-link`.',
				},
			},
			required: ['organization_id_or_slug'],
		},
		output: {
			type: 'object',
			required: ['items', 'nextCursor', 'hasMore'],
			'x-page': true,
			properties: {
				items: { $ref: 'SentryAppComponentsResponse' },
				nextCursor: {
					type: 'string',
					nullable: true,
					description:
						'Pass as `cursor` to read the next page; null on the last page.',
				},
				hasMore: {
					type: 'boolean',
					description: 'True when Sentry has another page after this one.',
				},
			},
		},
		empty: false,
	}),
	'sentryApps.listInstallations': () => ({
		id: 'sentryApps.listInstallations',
		method: 'GET',
		path: '/organizations/{organization_id_or_slug}/sentry-app-installations/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: true,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description: 'The organization short name.',
				},
				cursor: {
					type: 'string',
					description:
						'A pointer to the last object fetched and its sort order; used to retrieve the next or previous results.',
				},
			},
			required: ['organization_id_or_slug'],
		},
		output: {
			type: 'object',
			required: ['items', 'nextCursor', 'hasMore'],
			'x-page': true,
			properties: {
				items: {
					type: 'array',
					items: {
						type: 'object',
						required: ['app', 'organization', 'uuid', 'status'],
						properties: {
							app: {
								type: 'object',
								description: "Custom integration that's installed",
								required: ['uuid', 'slug', 'sentryAppId'],
								properties: {
									uuid: {
										type: 'string',
										description: 'UUID of the custom integration',
									},
									slug: {
										type: 'string',
										description: 'Slug of the custom integration',
									},
									sentryAppId: {
										type: 'integer',
										description: 'ID of the custom integration',
									},
								},
							},
							organization: {
								type: 'object',
								description: 'Organization the integration is installed in',
								required: ['slug'],
								properties: {
									slug: {
										type: 'string',
										description:
											'Slug of the organization the integration is installed in',
									},
								},
							},
							uuid: { type: 'string', description: 'UUID of the installation' },
							status: {
								type: 'string',
								description:
									'Status of the installation, such as pending or installed',
							},
						},
					},
				},
				nextCursor: {
					type: 'string',
					nullable: true,
					description:
						'Pass as `cursor` to read the next page; null on the last page.',
				},
				hasMore: {
					type: 'boolean',
					description: 'True when Sentry has another page after this one.',
				},
			},
		},
		empty: false,
	}),
	'sentryApps.update': () => ({
		id: 'sentryApps.update',
		method: 'PUT',
		path: '/sentry-apps/{sentry_app_id_or_slug}/',
		auth: 'token',
		request: 'json',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['sentry_app_id_or_slug', 'path', 'sentry_app_id_or_slug'],
			['name', 'body', 'name'],
			['scopes', 'body', 'scopes'],
			['author', 'body', 'author'],
			['events', 'body', 'events'],
			['features', 'body', 'features'],
			['schema', 'body', 'schema'],
			['webhookUrl', 'body', 'webhookUrl'],
			['redirectUrl', 'body', 'redirectUrl'],
			['isInternal', 'body', 'isInternal'],
			['isAlertable', 'body', 'isAlertable'],
			['overview', 'body', 'overview'],
			['verifyInstall', 'body', 'verifyInstall'],
			['allowedOrigins', 'body', 'allowedOrigins'],
			['webhookHeaders', 'body', 'webhookHeaders'],
		],
		input: {
			type: 'object',
			properties: {
				sentry_app_id_or_slug: {
					type: 'string',
					description: 'The ID or slug of the custom integration.',
				},
				name: {
					type: 'string',
					description: 'The name of the custom integration.',
				},
				scopes: {
					type: 'array',
					nullable: true,
					description:
						"The custom integration's permission scopes for API access.",
					items: { type: 'string' },
				},
				author: {
					type: 'string',
					nullable: true,
					description: "The custom integration's author.",
				},
				events: {
					type: 'array',
					nullable: true,
					description:
						'Webhook events the custom integration is subscribed to.',
					items: { type: 'string' },
				},
				features: {
					type: 'array',
					nullable: true,
					description:
						'The list of features that the custom integration supports.',
					items: {
						type: 'integer',
						description:
							'* `0` - integrations-api * `1` - integrations-issue-link * `2` - integrations-stacktrace-link * `3` - integrations-event-hooks * `4` - integrations-project-management * `5` - integrations-incident-management * `6` - integrations-feature-flag * `7` - integrations-alert-rule * `8` - integrations-release-management * `9` - integrations-visualization * `11` - integrations-chat * `12` -...',
						enum: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 12, '', null],
					},
				},
				schema: {
					type: 'object',
					nullable: true,
					description:
						"The UI components schema, used to render the custom integration's configuration UI elements. See our schema docs (https://docs.sentry.io/organization/integrations/integration-platform/ui-components/) for more information.",
					additionalProperties: {},
				},
				webhookUrl: {
					type: 'string',
					nullable: true,
					description: 'The webhook destination URL.',
					maxLength: 512,
				},
				redirectUrl: {
					type: 'string',
					nullable: true,
					description: 'The post-installation redirect URL.',
					maxLength: 200,
				},
				isInternal: {
					type: 'boolean',
					description:
						'Whether or not the integration is internal only. False means the integration is public.',
				},
				isAlertable: {
					type: 'boolean',
					description:
						'Marks whether or not the custom integration can be used in an alert rule.',
				},
				overview: {
					type: 'string',
					nullable: true,
					description: "The custom integration's description.",
				},
				verifyInstall: {
					type: 'boolean',
					description:
						'Whether or not an installation of the custom integration should be verified.',
				},
				allowedOrigins: {
					type: 'array',
					description: 'The list of allowed origins for CORS.',
					items: { type: 'string', maxLength: 255 },
				},
				webhookHeaders: {
					type: 'array',
					description:
						"Custom headers sent with every webhook request. Each entry is a single 'Header-Name: value' pair.",
					items: { type: 'string', maxLength: 1024 },
				},
			},
			required: ['name', 'scopes', 'sentry_app_id_or_slug'],
		},
		output: { $ref: 'SentryAppDetailsResponse' },
		empty: false,
	}),
	'serviceHooks.create': () => ({
		id: 'serviceHooks.create',
		method: 'POST',
		path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/hooks/',
		auth: 'token',
		request: 'json',
		response: 'json',
		paginated: false,
		replayable: false,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['project_id_or_slug', 'path', 'project_id_or_slug'],
			['url', 'body', 'url'],
			['events', 'body', 'events'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the client keys belong to.',
				},
				project_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the project the client keys belong to.',
				},
				url: { type: 'string', description: 'The URL for the webhook.' },
				events: {
					type: 'array',
					description: 'The events to subscribe to.',
					items: { type: 'string' },
				},
			},
			required: [
				'events',
				'organization_id_or_slug',
				'project_id_or_slug',
				'url',
			],
		},
		output: { $ref: 'shared_4cad3dfdf1' },
		empty: false,
	}),
	'serviceHooks.delete': () => ({
		id: 'serviceHooks.delete',
		method: 'DELETE',
		path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/hooks/{hook_id}/',
		auth: 'token',
		request: 'none',
		response: 'empty',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['project_id_or_slug', 'path', 'project_id_or_slug'],
			['hook_id', 'path', 'hook_id'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the client keys belong to.',
				},
				project_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the project the client keys belong to.',
				},
				hook_id: {
					type: 'string',
					description: 'The GUID of the service hook.',
				},
			},
			required: ['hook_id', 'organization_id_or_slug', 'project_id_or_slug'],
		},
		empty: true,
	}),
	'serviceHooks.get': () => ({
		id: 'serviceHooks.get',
		method: 'GET',
		path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/hooks/{hook_id}/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['project_id_or_slug', 'path', 'project_id_or_slug'],
			['hook_id', 'path', 'hook_id'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the client keys belong to.',
				},
				project_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the project the client keys belong to.',
				},
				hook_id: {
					type: 'string',
					description: 'The GUID of the service hook.',
				},
			},
			required: ['hook_id', 'organization_id_or_slug', 'project_id_or_slug'],
		},
		output: { $ref: 'shared_4cad3dfdf1' },
		empty: false,
	}),
	'serviceHooks.list': () => ({
		id: 'serviceHooks.list',
		method: 'GET',
		path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/hooks/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: true,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['project_id_or_slug', 'path', 'project_id_or_slug'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the client keys belong to.',
				},
				project_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the project the client keys belong to.',
				},
				cursor: {
					type: 'string',
					description:
						'A pointer to the last object fetched and its sort order; used to retrieve the next or previous results.',
				},
			},
			required: ['organization_id_or_slug', 'project_id_or_slug'],
		},
		output: {
			type: 'object',
			required: ['items', 'nextCursor', 'hasMore'],
			'x-page': true,
			properties: {
				items: { type: 'array', items: { $ref: 'shared_4cad3dfdf1' } },
				nextCursor: {
					type: 'string',
					nullable: true,
					description:
						'Pass as `cursor` to read the next page; null on the last page.',
				},
				hasMore: {
					type: 'boolean',
					description: 'True when Sentry has another page after this one.',
				},
			},
		},
		empty: false,
	}),
	'serviceHooks.update': () => ({
		id: 'serviceHooks.update',
		method: 'PUT',
		path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/hooks/{hook_id}/',
		auth: 'token',
		request: 'json',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['project_id_or_slug', 'path', 'project_id_or_slug'],
			['hook_id', 'path', 'hook_id'],
			['url', 'body', 'url'],
			['events', 'body', 'events'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the client keys belong to.',
				},
				project_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the project the client keys belong to.',
				},
				hook_id: {
					type: 'string',
					description: 'The GUID of the service hook.',
				},
				url: { type: 'string', description: 'The URL for the webhook.' },
				events: {
					type: 'array',
					description: 'The events to subscribe to.',
					items: { type: 'string' },
				},
			},
			required: [
				'events',
				'hook_id',
				'organization_id_or_slug',
				'project_id_or_slug',
				'url',
			],
		},
		output: { $ref: 'shared_4cad3dfdf1' },
		empty: false,
	}),
	'spikeProtection.disable': () => ({
		id: 'spikeProtection.disable',
		method: 'DELETE',
		path: '/organizations/{organization_id_or_slug}/spike-protections/',
		auth: 'token',
		request: 'json',
		response: 'empty',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['projects', 'body', 'projects'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the projects belong to',
				},
				projects: {
					type: 'array',
					description:
						'Slugs of projects to disable Spike Protection for. Set to `$all` to disable Spike Protection for all the projects in the organization.',
					items: { type: 'string' },
				},
			},
			required: ['organization_id_or_slug', 'projects'],
		},
		empty: true,
	}),
	'spikeProtection.enable': () => ({
		id: 'spikeProtection.enable',
		method: 'POST',
		path: '/organizations/{organization_id_or_slug}/spike-protections/',
		auth: 'token',
		request: 'json',
		response: 'empty',
		paginated: false,
		replayable: false,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['projects', 'body', 'projects'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the projects belong to',
				},
				projects: {
					type: 'array',
					description:
						'Slugs of projects to enable Spike Protection for. Set to `$all` to enable Spike Protection for all the projects in the organization.',
					items: { type: 'string' },
				},
			},
			required: ['organization_id_or_slug', 'projects'],
		},
		empty: true,
	}),
	'stats.getSessions': () => ({
		id: 'stats.getSessions',
		method: 'GET',
		path: '/organizations/{organization_id_or_slug}/sessions/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['field', 'query', 'field'],
			['start', 'query', 'start'],
			['end', 'query', 'end'],
			['environment', 'query', 'environment'],
			['statsPeriod', 'query', 'statsPeriod'],
			['project', 'query', 'project'],
			['per_page', 'query', 'per_page'],
			['interval', 'query', 'interval'],
			['groupBy', 'query', 'groupBy'],
			['orderBy', 'query', 'orderBy'],
			['includeTotals', 'query', 'includeTotals'],
			['includeSeries', 'query', 'includeSeries'],
			['query', 'query', 'query'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				field: {
					anyOf: [
						{ type: 'array', items: { type: 'string' } },
						{ type: 'string' },
					],
					description:
						'The list of fields to query. The available fields are - `sum(session)` - `count_unique(user)` - `avg`, `p50`, `p75`, `p90`, `p95`, `p99`, `max` applied to `session.duration`. For example, `p99(session.duration)`. Session duration is no longer being recorded (https://github.com/getsentry/sentry/discussions/42716) as of on Jan 12, 2023. Returned data may be incomplete. - `crash_rate`,...',
				},
				start: {
					type: 'string',
					description:
						'The start of the period of time for the query, expected in ISO-8601 format. For example, `2001-12-14T12:34:56.7890`.',
				},
				end: {
					type: 'string',
					description:
						'The end of the period of time for the query, expected in ISO-8601 format. For example, `2001-12-14T12:34:56.7890`.',
				},
				environment: {
					anyOf: [
						{ type: 'array', items: { type: 'string' } },
						{ type: 'string' },
					],
					description: 'The name of environments to filter by.',
				},
				statsPeriod: {
					type: 'string',
					description:
						'The period of time for the query, will override the start & end parameters, a number followed by one of: - `d` for days - `h` for hours - `m` for minutes - `s` for seconds - `w` for weeks For example, `24h`, to mean query data starting from 24 hours ago to now.',
				},
				project: { $ref: 'shared_40df67cc8a' },
				per_page: {
					anyOf: [
						{ type: 'integer' },
						{ type: 'string', pattern: '^-?[0-9]+$' },
					],
					description: 'The number of groups to return per request.',
				},
				interval: {
					type: 'string',
					description:
						'Resolution of the time series, given in the same format as `statsPeriod`. The default and the minimum interval is `1h`.',
				},
				groupBy: {
					anyOf: [
						{ type: 'array', items: { type: 'string' } },
						{ type: 'string' },
					],
					description:
						'The list of properties to group by. The available groupBy conditions are `project`, `release`, `environment` and `session.status`.',
				},
				orderBy: {
					type: 'string',
					description:
						'An optional field to order by, which must be one of the fields provided in `field`. Use `-` for descending order, for example, `-sum(session)`',
				},
				includeTotals: {
					anyOf: [
						{ type: 'integer' },
						{ type: 'string', pattern: '^-?[0-9]+$' },
					],
					description:
						'Specify `0` to exclude totals from the response. The default is `1`',
				},
				includeSeries: {
					anyOf: [
						{ type: 'integer' },
						{ type: 'string', pattern: '^-?[0-9]+$' },
					],
					description:
						'Specify `0` to exclude series from the response. The default is `1`',
				},
				query: {
					type: 'string',
					description:
						'Filters results by using [query syntax](/product/sentry-basics/search/). Example: `query=(transaction:foo AND release:abc) OR (transaction:[bar,baz] AND release:def)`',
				},
			},
			required: ['field', 'organization_id_or_slug'],
		},
		output: { $ref: 'SessionsQueryResult' },
		empty: false,
	}),
	'stats.getSummary': () => ({
		id: 'stats.getSummary',
		method: 'GET',
		path: '/organizations/{organization_id_or_slug}/stats-summary/',
		auth: 'token',
		request: 'none',
		response: 'jsonOrFile',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['field', 'query', 'field'],
			['statsPeriod', 'query', 'statsPeriod'],
			['interval', 'query', 'interval'],
			['start', 'query', 'start'],
			['end', 'query', 'end'],
			['project', 'query', 'project'],
			['category', 'query', 'category'],
			['outcome', 'query', 'outcome'],
			['reason', 'query', 'reason'],
			['download', 'query', 'download'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				field: { $ref: 'shared_05fc35c02f' },
				statsPeriod: { $ref: 'shared_ae9e3d64a9' },
				interval: { $ref: 'shared_55e473d73a' },
				start: {
					type: 'string',
					description:
						'This defines the start of the time series range as an explicit datetime, either in UTC ISO8601 or epoch seconds. Use along with `end` instead of `statsPeriod`.',
				},
				end: {
					type: 'string',
					description:
						'This defines the inclusive end of the time series range as an explicit datetime, either in UTC ISO8601 or epoch seconds. Use along with `start` instead of `statsPeriod`.',
				},
				project: {
					anyOf: [{ type: 'array', items: {} }, {}],
					description: 'The ID of the projects to filter by.',
				},
				category: {
					type: 'string',
					enum: ['error', 'transaction', 'attachment', 'replays', 'profiles'],
					minLength: 1,
					description:
						'If filtering by attachments, you cannot filter by any other category due to quantity values becoming nonsensical (combining bytes and event counts). If filtering by `error`, it will automatically add `default` and `security` as we currently roll those two categories into `error` for displaying. * `error` * `transaction` * `attachment` * `replays` * `profiles`',
				},
				outcome: { $ref: 'shared_366eddfc4f' },
				reason: {
					type: 'string',
					minLength: 1,
					description:
						'The reason field will contain why an event was filtered/dropped.',
				},
				download: {
					type: 'boolean',
					description: 'Download the API response in as a csv file',
				},
			},
			required: ['field', 'organization_id_or_slug'],
		},
		output: { $ref: 'OrganizationStatsSummaryResponse' },
		empty: false,
	}),
	'stats.listDroppedEvents': () => ({
		id: 'stats.listDroppedEvents',
		method: 'GET',
		path: '/organizations/{organization_id_or_slug}/events-dropped/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['dataset', 'query', 'dataset'],
			['end', 'query', 'end'],
			['environment', 'query', 'environment'],
			['project', 'query', 'project'],
			['start', 'query', 'start'],
			['statsPeriod', 'query', 'statsPeriod'],
			['interval', 'query', 'interval'],
			['outcome', 'query', 'outcome'],
			['reason', 'query', 'reason'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				dataset: { $ref: 'shared_002dbc6099' },
				end: {
					type: 'string',
					description:
						'The end of the period of time for the query, expected in ISO-8601 format. For example, `2001-12-14T12:34:56.7890`.',
				},
				environment: {
					anyOf: [
						{ type: 'array', items: { type: 'string' } },
						{ type: 'string' },
					],
					description: 'The name of environments to filter by.',
				},
				project: { $ref: 'shared_40df67cc8a' },
				start: {
					type: 'string',
					description:
						'The start of the period of time for the query, expected in ISO-8601 format. For example, `2001-12-14T12:34:56.7890`.',
				},
				statsPeriod: {
					type: 'string',
					description:
						'The period of time for the query, will override the start & end parameters, a number followed by one of: - `d` for days - `h` for hours - `m` for minutes - `s` for seconds - `w` for weeks For example, `24h`, to mean query data starting from 24 hours ago to now.',
				},
				interval: { $ref: 'shared_dc57ce2a79' },
				outcome: {
					type: 'string',
					enum: [
						'filtered',
						'rate_limited',
						'invalid',
						'abuse',
						'client_discard',
						'cardinality_limited',
					],
					minLength: 1,
					description:
						'Narrow the dropped events (only) to a single top-level drop classification (e.g. `rate_limited`, `filtered`). * `filtered` * `rate_limited` * `invalid` * `abuse` * `client_discard` * `cardinality_limited`',
				},
				reason: {
					type: 'string',
					minLength: 1,
					description:
						'Narrow the dropped events to a single reason, the sub-classification within an outcome (e.g. `spike_protection` within `rate_limited`). Should be combined with `outcome`.',
				},
			},
			required: ['dataset', 'organization_id_or_slug'],
		},
		output: { $ref: 'OrganizationEventsDroppedResponse' },
		empty: false,
	}),
	'stats.listForProject': () => ({
		id: 'stats.listForProject',
		method: 'GET',
		path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/stats/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['project_id_or_slug', 'path', 'project_id_or_slug'],
			['stat', 'query', 'stat'],
			['since', 'query', 'since'],
			['until', 'query', 'until'],
			['resolution', 'query', 'resolution'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				project_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the project the resource belongs to. Project slugs are unique within each organization.',
				},
				stat: {
					type: 'string',
					enum: ['blacklisted', 'generated', 'received', 'rejected'],
					description: 'The name of the stat to query. Defaults to `received`.',
				},
				since: {
					type: 'number',
					description:
						'A UNIX timestamp (in seconds) that sets the start of the query range.',
				},
				until: {
					type: 'number',
					description:
						'A UNIX timestamp (in seconds) that sets the end of the query range.',
				},
				resolution: {
					type: 'string',
					enum: ['10s', '1d', '1h'],
					description: 'An explicit time series resolution.',
				},
			},
			required: ['organization_id_or_slug', 'project_id_or_slug'],
		},
		output: {
			type: 'array',
			items: {
				type: 'array',
				minLength: 2,
				maxLength: 2,
				items: { type: 'integer' },
			},
		},
		empty: false,
	}),
	'stats.listRelayUsage': () => ({
		id: 'stats.listRelayUsage',
		method: 'GET',
		path: '/organizations/{organization_id_or_slug}/relay_usage/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [['organization_id_or_slug', 'path', 'organization_id_or_slug']],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
			},
			required: ['organization_id_or_slug'],
		},
		output: { $ref: 'OrganizationRelayResponse' },
		empty: false,
	}),
	'stats.query': () => ({
		id: 'stats.query',
		method: 'GET',
		path: '/organizations/{organization_id_or_slug}/stats_v2/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['groupBy', 'query', 'groupBy'],
			['field', 'query', 'field'],
			['statsPeriod', 'query', 'statsPeriod'],
			['interval', 'query', 'interval'],
			['start', 'query', 'start'],
			['end', 'query', 'end'],
			['project', 'query', 'project'],
			['category', 'query', 'category'],
			['outcome', 'query', 'outcome'],
			['reason', 'query', 'reason'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				groupBy: {
					anyOf: [
						{
							type: 'array',
							items: {
								type: 'string',
								description: '* `outcome` * `category` * `reason` * `project`',
								enum: ['outcome', 'category', 'reason', 'project'],
							},
						},
						{
							type: 'string',
							description: '* `outcome` * `category` * `reason` * `project`',
							enum: ['outcome', 'category', 'reason', 'project'],
						},
					],
					description:
						'can pass multiple groupBy parameters to group by multiple, e.g. `groupBy=project&groupBy=outcome` to group by multiple dimensions. Note that grouping by project can cause missing rows if the number of projects / interval is large. If you have a large number of projects, we recommend filtering and querying by them individually.Also note that grouping by projects does not currently support...',
				},
				field: { $ref: 'shared_05fc35c02f' },
				statsPeriod: { $ref: 'shared_ae9e3d64a9' },
				interval: { $ref: 'shared_55e473d73a' },
				start: {
					type: 'string',
					description:
						'This defines the start of the time series range as an explicit datetime, either in UTC ISO8601 or epoch seconds. Use along with `end` instead of `statsPeriod`.',
				},
				end: {
					type: 'string',
					description:
						'This defines the inclusive end of the time series range as an explicit datetime, either in UTC ISO8601 or epoch seconds. Use along with `start` instead of `statsPeriod`.',
				},
				project: {
					anyOf: [{ type: 'array', items: {} }, {}],
					description:
						'The ID of the projects to filter by. Use `-1` to include all accessible projects.',
				},
				category: {
					type: 'string',
					enum: [
						'error',
						'transaction',
						'attachment',
						'replay',
						'profile',
						'profile_duration',
						'profile_duration_ui',
						'profile_chunk',
						'profile_chunk_ui',
						'monitor',
					],
					minLength: 1,
					description:
						'Filter by data category. Each category represents a different type of data: - `error`: Error events (includes `default` and `security` categories) - `transaction`: Transaction events - `attachment`: File attachments (note: cannot be combined with other categories since quantity represents bytes) - `replay`: Session replay events - `profile`: Performance profiles - `profile_duration`: Profile...',
				},
				outcome: { $ref: 'shared_366eddfc4f' },
				reason: {
					type: 'string',
					minLength: 1,
					description:
						'The reason field will contain why an event was filtered/dropped.',
				},
			},
			required: ['field', 'groupBy', 'organization_id_or_slug'],
		},
		output: { $ref: 'OutcomesResponse' },
		empty: false,
	}),
	'symbolSources.add': () => ({
		id: 'symbolSources.add',
		method: 'POST',
		path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/symbol-sources/',
		auth: 'token',
		request: 'json',
		response: 'json',
		paginated: false,
		replayable: false,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['project_id_or_slug', 'path', 'project_id_or_slug'],
			['type', 'body', 'type'],
			['name', 'body', 'name'],
			['id', 'body', 'id'],
			['layout', 'body', 'layout'],
			['filters', 'body', 'filters'],
			['url', 'body', 'url'],
			['username', 'body', 'username'],
			['password', 'body', 'password'],
			['bucket', 'body', 'bucket'],
			['region', 'body', 'region'],
			['access_key', 'body', 'access_key'],
			['secret_key', 'body', 'secret_key'],
			['prefix', 'body', 'prefix'],
			['client_email', 'body', 'client_email'],
			['private_key', 'body', 'private_key'],
			['account', 'body', 'account'],
			['container', 'body', 'container'],
			['tenant_id', 'body', 'tenant_id'],
			['client_id', 'body', 'client_id'],
			['client_secret', 'body', 'client_secret'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				project_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the project the resource belongs to. Project slugs are unique within each organization.',
				},
				type: {
					type: 'string',
					description:
						'The type of the source. * `http` - SymbolServer (HTTP) * `gcs` - Google Cloud Storage * `s3` - Amazon S3 * `azure` - Azure Blob Storage',
					enum: ['http', 'gcs', 's3', 'azure'],
				},
				name: {
					type: 'string',
					description: 'The human-readable name of the source.',
				},
				id: {
					type: 'string',
					description:
						"The internal ID of the source. Must be distinct from all other source IDs and cannot start with '`sentry:`'. If this is not provided, a new UUID will be generated.",
				},
				layout: { $ref: 'Layout' },
				filters: { $ref: 'Filters' },
				url: {
					type: 'string',
					description:
						"The source's URL. Optional for HTTP sources, invalid for all others.",
				},
				username: {
					type: 'string',
					description:
						'The user name for accessing the source. Optional for HTTP sources, invalid for all others.',
				},
				password: {
					type: 'string',
					description:
						'The password for accessing the source. Optional for HTTP sources, invalid for all others.',
				},
				bucket: {
					type: 'string',
					description:
						'The GCS or S3 bucket where the source resides. Required for GCS and S3 source, invalid for HTTP sources.',
				},
				region: { $ref: 'shared_450e6fd42e' },
				access_key: {
					type: 'string',
					description:
						'The AWS Access Key (https://docs.aws.amazon.com/IAM/latest/UserGuide/security-creds.html#access-keys-and-secret-access-keys).Required for S3 sources, invalid for all others.',
				},
				secret_key: {
					type: 'string',
					description:
						'The AWS Secret Access Key (https://docs.aws.amazon.com/IAM/latest/UserGuide/security-creds.html#access-keys-and-secret-access-keys).Required for S3 sources, invalid for all others.',
				},
				prefix: {
					type: 'string',
					description:
						'The GCS, Azure or S3 (https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-prefixes.html) prefix. Optional for GCS, Azure and S3 sources, invalid for HTTP.',
				},
				client_email: {
					type: 'string',
					description:
						'The GCS email address for authentication. Required for GCS sources, invalid for all others.',
				},
				private_key: {
					type: 'string',
					description:
						'The GCS private key. Required for GCS sources if not using impersonated tokens. Invalid for all others.',
				},
				account: {
					type: 'string',
					description:
						'The Azure storage account name. Required for Azure sources, invalid for all others.',
				},
				container: {
					type: 'string',
					description:
						'The Azure blob container name. Required for Azure sources, invalid for all others.',
				},
				tenant_id: {
					type: 'string',
					description:
						'The Microsoft Entra tenant ID. Required for Azure sources, invalid for all others.',
				},
				client_id: {
					type: 'string',
					description:
						'The Microsoft Entra application (client) ID. Required for Azure sources, invalid for all others.',
				},
				client_secret: {
					type: 'string',
					description:
						'The Microsoft Entra client secret. Required for Azure sources, invalid for all others.',
				},
			},
			required: [
				'name',
				'organization_id_or_slug',
				'project_id_or_slug',
				'type',
			],
		},
		output: { $ref: 'shared_09421ff68f' },
		empty: false,
	}),
	'symbolSources.delete': () => ({
		id: 'symbolSources.delete',
		method: 'DELETE',
		path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/symbol-sources/',
		auth: 'token',
		request: 'none',
		response: 'empty',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['project_id_or_slug', 'path', 'project_id_or_slug'],
			['id', 'query', 'id'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				project_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the project the resource belongs to. Project slugs are unique within each organization.',
				},
				id: { type: 'string', description: 'The ID of the source to delete.' },
			},
			required: ['id', 'organization_id_or_slug', 'project_id_or_slug'],
		},
		empty: true,
	}),
	'symbolSources.list': () => ({
		id: 'symbolSources.list',
		method: 'GET',
		path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/symbol-sources/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['project_id_or_slug', 'path', 'project_id_or_slug'],
			['id', 'query', 'id'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				project_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the project the resource belongs to. Project slugs are unique within each organization.',
				},
				id: {
					type: 'string',
					description:
						'The ID of the source to look up. If this is not provided, all sources are returned.',
				},
			},
			required: ['organization_id_or_slug', 'project_id_or_slug'],
		},
		output: { type: 'array', items: { $ref: 'shared_09421ff68f' } },
		empty: false,
	}),
	'symbolSources.update': () => ({
		id: 'symbolSources.update',
		method: 'PUT',
		path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/symbol-sources/',
		auth: 'token',
		request: 'json',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['project_id_or_slug', 'path', 'project_id_or_slug'],
			['id', 'query', 'id'],
			['type', 'body', 'type'],
			['name', 'body', 'name'],
			['body_id', 'body', 'id'],
			['layout', 'body', 'layout'],
			['filters', 'body', 'filters'],
			['url', 'body', 'url'],
			['username', 'body', 'username'],
			['password', 'body', 'password'],
			['bucket', 'body', 'bucket'],
			['region', 'body', 'region'],
			['access_key', 'body', 'access_key'],
			['secret_key', 'body', 'secret_key'],
			['prefix', 'body', 'prefix'],
			['client_email', 'body', 'client_email'],
			['private_key', 'body', 'private_key'],
			['account', 'body', 'account'],
			['container', 'body', 'container'],
			['tenant_id', 'body', 'tenant_id'],
			['client_id', 'body', 'client_id'],
			['client_secret', 'body', 'client_secret'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				project_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the project the resource belongs to. Project slugs are unique within each organization.',
				},
				id: { type: 'string', description: 'The ID of the source to update.' },
				type: {
					type: 'string',
					description:
						'The type of the source. * `http` - SymbolServer (HTTP) * `gcs` - Google Cloud Storage * `s3` - Amazon S3 * `azure` - Azure Blob Storage',
					enum: ['http', 'gcs', 's3', 'azure'],
				},
				name: {
					type: 'string',
					description: 'The human-readable name of the source.',
				},
				body_id: {
					type: 'string',
					description:
						"The internal ID of the source. Must be distinct from all other source IDs and cannot start with '`sentry:`'. If this is not provided, a new UUID will be generated.",
				},
				layout: { $ref: 'Layout' },
				filters: { $ref: 'Filters' },
				url: {
					type: 'string',
					description:
						"The source's URL. Optional for HTTP sources, invalid for all others.",
				},
				username: {
					type: 'string',
					description:
						'The user name for accessing the source. Optional for HTTP sources, invalid for all others.',
				},
				password: {
					type: 'string',
					description:
						'The password for accessing the source. Optional for HTTP sources, invalid for all others.',
				},
				bucket: {
					type: 'string',
					description:
						'The GCS or S3 bucket where the source resides. Required for GCS and S3 source, invalid for HTTP sources.',
				},
				region: { $ref: 'shared_450e6fd42e' },
				access_key: {
					type: 'string',
					description:
						'The AWS Access Key (https://docs.aws.amazon.com/IAM/latest/UserGuide/security-creds.html#access-keys-and-secret-access-keys).Required for S3 sources, invalid for all others.',
				},
				secret_key: {
					type: 'string',
					description:
						'The AWS Secret Access Key (https://docs.aws.amazon.com/IAM/latest/UserGuide/security-creds.html#access-keys-and-secret-access-keys).Required for S3 sources, invalid for all others.',
				},
				prefix: {
					type: 'string',
					description:
						'The GCS, Azure or S3 (https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-prefixes.html) prefix. Optional for GCS, Azure and S3 sources, invalid for HTTP.',
				},
				client_email: {
					type: 'string',
					description:
						'The GCS email address for authentication. Required for GCS sources, invalid for all others.',
				},
				private_key: {
					type: 'string',
					description:
						'The GCS private key. Required for GCS sources if not using impersonated tokens. Invalid for all others.',
				},
				account: {
					type: 'string',
					description:
						'The Azure storage account name. Required for Azure sources, invalid for all others.',
				},
				container: {
					type: 'string',
					description:
						'The Azure blob container name. Required for Azure sources, invalid for all others.',
				},
				tenant_id: {
					type: 'string',
					description:
						'The Microsoft Entra tenant ID. Required for Azure sources, invalid for all others.',
				},
				client_id: {
					type: 'string',
					description:
						'The Microsoft Entra application (client) ID. Required for Azure sources, invalid for all others.',
				},
				client_secret: {
					type: 'string',
					description:
						'The Microsoft Entra client secret. Required for Azure sources, invalid for all others.',
				},
			},
			required: [
				'id',
				'name',
				'organization_id_or_slug',
				'project_id_or_slug',
				'type',
			],
		},
		output: { $ref: 'shared_09421ff68f' },
		empty: false,
	}),
	'tags.list': () => ({
		id: 'tags.list',
		method: 'GET',
		path: '/organizations/{organization_id_or_slug}/tags/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['project', 'query', 'project'],
			['environment', 'query', 'environment'],
			['statsPeriod', 'query', 'statsPeriod'],
			['start', 'query', 'start'],
			['end', 'query', 'end'],
			['dataset', 'query', 'dataset'],
			['use_cache', 'query', 'use_cache'],
			['useFlagsBackend', 'query', 'useFlagsBackend'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				project: { $ref: 'shared_40df67cc8a' },
				environment: {
					anyOf: [
						{ type: 'array', items: { type: 'string' } },
						{ type: 'string' },
					],
					description: 'The name of environments to filter by.',
				},
				statsPeriod: {
					type: 'string',
					description:
						'The period of time for the query, will override the start & end parameters, a number followed by one of: - `d` for days - `h` for hours - `m` for minutes - `s` for seconds - `w` for weeks For example, `24h`, to mean query data starting from 24 hours ago to now.',
				},
				start: {
					type: 'string',
					description:
						'The start of the period of time for the query, expected in ISO-8601 format. For example, `2001-12-14T12:34:56.7890`.',
				},
				end: {
					type: 'string',
					description:
						'The end of the period of time for the query, expected in ISO-8601 format. For example, `2001-12-14T12:34:56.7890`.',
				},
				dataset: {
					type: 'string',
					enum: ['discover', 'events', 'replays', 'search_issues'],
					description: 'The dataset to query. Defaults to `discover`.',
				},
				use_cache: {
					type: 'string',
					enum: ['0', '1'],
					description: 'Set to `"1"` to enable caching for the tag key query.',
				},
				useFlagsBackend: {
					type: 'string',
					enum: ['0', '1'],
					description: 'Set to `"1"` to query feature flags instead of tags.',
				},
			},
			required: ['organization_id_or_slug'],
		},
		output: { $ref: 'ListOrganizationTagsResponse' },
		empty: false,
	}),
	'tags.listValues': () => ({
		id: 'tags.listValues',
		method: 'GET',
		path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/tags/{key}/values/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: true,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['project_id_or_slug', 'path', 'project_id_or_slug'],
			['key', 'path', 'key'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description: 'The ID or slug of the organization.',
				},
				project_id_or_slug: {
					type: 'string',
					description: 'The ID or slug of the project.',
				},
				key: { type: 'string', description: 'The tag key to look up.' },
				cursor: {
					type: 'string',
					description:
						'A pointer to the last object fetched and its sort order; used to retrieve the next or previous results.',
				},
			},
			required: ['key', 'organization_id_or_slug', 'project_id_or_slug'],
		},
		output: {
			type: 'object',
			required: ['items', 'nextCursor', 'hasMore'],
			'x-page': true,
			properties: {
				items: {
					type: 'array',
					items: {
						type: 'object',
						required: ['name'],
						properties: {
							name: {
								type: 'string',
								description:
									'The display label of the tag value. For the `sentry:user` tag, the `id:`, `email:`, `username:` or `ip:` prefix is removed.',
							},
						},
					},
				},
				nextCursor: {
					type: 'string',
					nullable: true,
					description:
						'Pass as `cursor` to read the next page; null on the last page.',
				},
				hasMore: {
					type: 'boolean',
					description: 'True when Sentry has another page after this one.',
				},
			},
		},
		empty: false,
	}),
	'teams.listMembers': () => ({
		id: 'teams.listMembers',
		method: 'GET',
		path: '/teams/{organization_id_or_slug}/{team_id_or_slug}/members/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: true,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['team_id_or_slug', 'path', 'team_id_or_slug'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				team_id_or_slug: {
					type: 'string',
					description: 'The ID or slug of the team the resource belongs to.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					description:
						'A pointer to the last object fetched and its sort order; used to retrieve the next or previous results.',
				},
			},
			required: ['organization_id_or_slug', 'team_id_or_slug'],
		},
		output: {
			type: 'object',
			required: ['items', 'nextCursor', 'hasMore'],
			'x-page': true,
			properties: {
				items: { $ref: 'ListMemberOnTeamResponse' },
				nextCursor: {
					type: 'string',
					nullable: true,
					description:
						'Pass as `cursor` to read the next page; null on the last page.',
				},
				hasMore: {
					type: 'boolean',
					description: 'True when Sentry has another page after this one.',
				},
			},
		},
		empty: false,
	}),
	'teams.listMine': () => ({
		id: 'teams.listMine',
		method: 'GET',
		path: '/organizations/{organization_id_or_slug}/user-teams/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [['organization_id_or_slug', 'path', 'organization_id_or_slug']],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
			},
			required: ['organization_id_or_slug'],
		},
		output: { $ref: 'ListOrgTeamResponse' },
		empty: false,
	}),
	'teams.listProjects': () => ({
		id: 'teams.listProjects',
		method: 'GET',
		path: '/teams/{organization_id_or_slug}/{team_id_or_slug}/projects/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: true,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['team_id_or_slug', 'path', 'team_id_or_slug'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				team_id_or_slug: {
					type: 'string',
					description: 'The ID or slug of the team the resource belongs to.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					description:
						'A pointer to the last object fetched and its sort order; used to retrieve the next or previous results.',
				},
			},
			required: ['organization_id_or_slug', 'team_id_or_slug'],
		},
		output: {
			type: 'object',
			required: ['items', 'nextCursor', 'hasMore'],
			'x-page': true,
			properties: {
				items: { $ref: 'ListTeamProjectResponse' },
				nextCursor: {
					type: 'string',
					nullable: true,
					description:
						'Pass as `cursor` to read the next page; null on the last page.',
				},
				hasMore: {
					type: 'boolean',
					description: 'True when Sentry has another page after this one.',
				},
			},
		},
		empty: false,
	}),
	'traces.get': () => ({
		id: 'traces.get',
		method: 'GET',
		path: '/organizations/{organization_id_or_slug}/trace/{trace_id}/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['trace_id', 'path', 'trace_id'],
			['statsPeriod', 'query', 'statsPeriod'],
			['start', 'query', 'start'],
			['end', 'query', 'end'],
			['referrer', 'query', 'referrer'],
			['timestamp', 'query', 'timestamp'],
			['errorId', 'query', 'errorId'],
			['additional_attributes', 'query', 'additional_attributes'],
			['include_uptime', 'query', 'include_uptime'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				trace_id: {
					type: 'string',
					description:
						'The ID of the trace, a 32-character hexadecimal string.',
				},
				statsPeriod: {
					type: 'string',
					description:
						'The period of time for the query, will override the start & end parameters, a number followed by one of: - `d` for days - `h` for hours - `m` for minutes - `s` for seconds - `w` for weeks For example, `24h`, to mean query data starting from 24 hours ago to now.',
				},
				start: {
					type: 'string',
					description:
						'The start of the period of time for the query, expected in ISO-8601 format. For example, `2001-12-14T12:34:56.7890`.',
				},
				end: {
					type: 'string',
					description:
						'The end of the period of time for the query, expected in ISO-8601 format. For example, `2001-12-14T12:34:56.7890`.',
				},
				referrer: {
					type: 'string',
					description:
						'Internal referrer identifier used for query tracing. Most clients can omit this.',
				},
				timestamp: {
					type: 'string',
					description:
						'The timestamp of an event in the trace, as an ISO 8601 string or Unix timestamp in seconds. When passed, the query is narrowed to a window around this time, which is faster than searching the full time range.',
				},
				errorId: {
					type: 'string',
					description:
						'A 32-character hexadecimal event ID to bias the trace results toward including.',
				},
				additional_attributes: {
					anyOf: [
						{ type: 'array', items: { type: 'string' } },
						{ type: 'string' },
					],
					description:
						'Additional span attributes to include on each event. Repeat to request multiple.',
				},
				include_uptime: {
					type: 'string',
					enum: ['0', '1'],
					description:
						'Set to `1` to include uptime check results in the trace. Defaults to `0`.',
				},
			},
			required: ['organization_id_or_slug', 'trace_id'],
		},
		output: { $ref: 'OrganizationTraceResponse' },
		empty: false,
	}),
	'traces.getItem': () => ({
		id: 'traces.getItem',
		method: 'GET',
		path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/trace-items/{item_id}/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['project_id_or_slug', 'path', 'project_id_or_slug'],
			['item_id', 'path', 'item_id'],
			['trace_id', 'query', 'trace_id'],
			['item_type', 'query', 'item_type'],
			['routing_hint', 'query', 'routing_hint'],
			['timestamp', 'query', 'timestamp'],
			['statsPeriod', 'query', 'statsPeriod'],
			['start', 'query', 'start'],
			['end', 'query', 'end'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				project_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the project the resource belongs to. Project slugs are unique within each organization.',
				},
				item_id: {
					type: 'string',
					description:
						'The hexadecimal ID of the item: the 16-character span ID for a span, or the 32-character item ID for other item types',
				},
				trace_id: {
					type: 'string',
					description: 'The 32-character ID of the trace the item belongs to',
				},
				item_type: {
					type: 'string',
					enum: [
						'attachments',
						'logs',
						'occurrences',
						'preprod',
						'processing_errors',
						'profile_functions',
						'spans',
						'tracemetrics',
						'uptime_results',
					],
					description: 'The type of the item',
				},
				routing_hint: {
					type: 'string',
					description:
						"The opaque `meta.routingHint` of the events response that contained the item. Pass it unchanged to look the item up in the same storage. When it's omitted or empty, the default storage is used",
				},
				timestamp: {
					type: 'string',
					description:
						'When the item happened, as an ISO 8601 timestamp or Unix seconds. The lookup is narrowed to a few minutes around it, which makes it faster',
				},
				statsPeriod: {
					type: 'string',
					description:
						'The period of time for the query, will override the start & end parameters, a number followed by one of: - `d` for days - `h` for hours - `m` for minutes - `s` for seconds - `w` for weeks For example, `24h`, to mean query data starting from 24 hours ago to now.',
				},
				start: {
					type: 'string',
					description:
						'The start of the period of time for the query, expected in ISO-8601 format. For example, `2001-12-14T12:34:56.7890`.',
				},
				end: {
					type: 'string',
					description:
						'The end of the period of time for the query, expected in ISO-8601 format. For example, `2001-12-14T12:34:56.7890`.',
				},
			},
			required: [
				'item_id',
				'item_type',
				'organization_id_or_slug',
				'project_id_or_slug',
				'trace_id',
			],
		},
		output: { $ref: 'TraceItemDetailsResponse' },
		empty: false,
	}),
	'traces.getItemStats': () => ({
		id: 'traces.getItemStats',
		method: 'GET',
		path: '/organizations/{organization_id_or_slug}/trace-items/stats/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: true,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['statsType', 'query', 'statsType'],
			['project', 'query', 'project'],
			['environment', 'query', 'environment'],
			['statsPeriod', 'query', 'statsPeriod'],
			['start', 'query', 'start'],
			['end', 'query', 'end'],
			['query', 'query', 'query'],
			['substringMatch', 'query', 'substringMatch'],
			['traceItemsLimit', 'query', 'traceItemsLimit'],
			['itemType', 'query', 'itemType'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				statsType: {
					anyOf: [
						{
							type: 'array',
							items: {
								type: 'string',
								description: '* `attributeDistributions`',
								enum: ['attributeDistributions'],
							},
						},
						{
							type: 'string',
							description: '* `attributeDistributions`',
							enum: ['attributeDistributions'],
						},
					],
					description:
						'The statistics to compute over the matching trace items.',
				},
				project: { $ref: 'shared_40df67cc8a' },
				environment: {
					anyOf: [
						{ type: 'array', items: { type: 'string' } },
						{ type: 'string' },
					],
					description: 'The name of environments to filter by.',
				},
				statsPeriod: {
					type: 'string',
					description:
						'The period of time for the query, will override the start & end parameters, a number followed by one of: - `d` for days - `h` for hours - `m` for minutes - `s` for seconds - `w` for weeks For example, `24h`, to mean query data starting from 24 hours ago to now.',
				},
				start: {
					type: 'string',
					description:
						'The start of the period of time for the query, expected in ISO-8601 format. For example, `2001-12-14T12:34:56.7890`.',
				},
				end: {
					type: 'string',
					description:
						'The end of the period of time for the query, expected in ISO-8601 format. For example, `2001-12-14T12:34:56.7890`.',
				},
				query: {
					type: 'string',
					minLength: 1,
					description:
						'Sentry search syntax (https://docs.sentry.io/concepts/search/) to filter trace items before computing statistics.',
				},
				substringMatch: {
					type: 'string',
					minLength: 1,
					description:
						'Restrict results to attribute names containing this substring (case-sensitive).',
				},
				traceItemsLimit: {
					anyOf: [
						{ type: 'integer', maximum: 1000 },
						{ type: 'string', pattern: '^-?[0-9]+$' },
					],
					description:
						'Maximum number of trace items to sample when computing statistics. Defaults to `1000`, which is also the maximum.',
				},
				itemType: {
					type: 'string',
					enum: ['spans', 'occurrences'],
					minLength: 1,
					description:
						'The trace item dataset to compute statistics for. Defaults to `spans`. * `spans` * `occurrences`',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					description:
						'A pointer to the last object fetched and its sort order; used to retrieve the next or previous results.',
				},
			},
			required: ['organization_id_or_slug', 'statsType'],
		},
		output: {
			allOf: [
				{ $ref: 'TraceItemStatsResponse' },
				{ $ref: 'shared_3111ede174' },
			],
		},
		empty: false,
	}),
	'traces.getMeta': () => ({
		id: 'traces.getMeta',
		method: 'GET',
		path: '/organizations/{organization_id_or_slug}/trace-meta/{trace_id}/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['trace_id', 'path', 'trace_id'],
			['statsPeriod', 'query', 'statsPeriod'],
			['start', 'query', 'start'],
			['end', 'query', 'end'],
			['timestamp', 'query', 'timestamp'],
			['include_uptime', 'query', 'include_uptime'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				trace_id: {
					type: 'string',
					description:
						'The ID of the trace, a 32-character hexadecimal string.',
				},
				statsPeriod: {
					type: 'string',
					description:
						'The period of time for the query, will override the start & end parameters, a number followed by one of: - `d` for days - `h` for hours - `m` for minutes - `s` for seconds - `w` for weeks For example, `24h`, to mean query data starting from 24 hours ago to now.',
				},
				start: {
					type: 'string',
					description:
						'The start of the period of time for the query, expected in ISO-8601 format. For example, `2001-12-14T12:34:56.7890`.',
				},
				end: {
					type: 'string',
					description:
						'The end of the period of time for the query, expected in ISO-8601 format. For example, `2001-12-14T12:34:56.7890`.',
				},
				timestamp: {
					type: 'string',
					description:
						'The timestamp of an event in the trace, as an ISO 8601 string or Unix timestamp in seconds. When passed, the query is narrowed to a window around this time, which is faster than searching the full time range.',
				},
				include_uptime: {
					type: 'string',
					enum: ['0', '1'],
					description:
						'Set to `1` to include uptime check counts in the response. Defaults to `0` (disabled).',
				},
			},
			required: ['organization_id_or_slug', 'trace_id'],
		},
		output: { $ref: 'OrganizationTraceMetaResponse' },
		empty: false,
	}),
	'traces.listItemAttributes': () => ({
		id: 'traces.listItemAttributes',
		method: 'GET',
		path: '/organizations/{organization_id_or_slug}/trace-items/attributes/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: true,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['statsPeriod', 'query', 'statsPeriod'],
			['start', 'query', 'start'],
			['end', 'query', 'end'],
			['environment', 'query', 'environment'],
			['project', 'query', 'project'],
			['dataset', 'query', 'dataset'],
			['attributeType', 'query', 'attributeType'],
			['substringMatch', 'query', 'substringMatch'],
			['query', 'query', 'query'],
			['expand', 'query', 'expand'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				statsPeriod: {
					type: 'string',
					description:
						'The period of time for the query, will override the start & end parameters, a number followed by one of: - `d` for days - `h` for hours - `m` for minutes - `s` for seconds - `w` for weeks For example, `24h`, to mean query data starting from 24 hours ago to now.',
				},
				start: {
					type: 'string',
					description:
						'The start of the period of time for the query, expected in ISO-8601 format. For example, `2001-12-14T12:34:56.7890`.',
				},
				end: {
					type: 'string',
					description:
						'The end of the period of time for the query, expected in ISO-8601 format. For example, `2001-12-14T12:34:56.7890`.',
				},
				environment: {
					anyOf: [
						{ type: 'array', items: { type: 'string' } },
						{ type: 'string' },
					],
					description: 'The name of environments to filter by.',
				},
				project: { $ref: 'shared_40df67cc8a' },
				dataset: {
					type: 'string',
					enum: [
						'logs',
						'preprod',
						'processing_errors',
						'spans',
						'tracemetrics',
					],
					description:
						'The trace item dataset to list attributes for. One of `itemType` or `dataset` is required.',
				},
				attributeType: {
					anyOf: [
						{
							type: 'array',
							items: {
								type: 'string',
								enum: ['array', 'boolean', 'number', 'string'],
							},
						},
						{ type: 'string', enum: ['array', 'boolean', 'number', 'string'] },
					],
					description:
						'Filter to attributes of one or more types. Defaults to all types.',
				},
				substringMatch: {
					type: 'string',
					description:
						'Restrict results to attribute names containing this substring (case-sensitive).',
				},
				query: {
					type: 'string',
					description:
						'Sentry search syntax (https://docs.sentry.io/concepts/search/) to filter trace items before computing attributes.',
				},
				expand: {
					anyOf: [
						{ type: 'array', items: { type: 'string', enum: ['context'] } },
						{ type: 'string', enum: ['context'] },
					],
					description:
						'**Experimental:** This parameter is under active development and may change. Optional fields to expand. Pass `context` to include attribute metadata (brief, examples, deprecation, etc.).',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					description:
						'A pointer to the last object fetched and its sort order; used to retrieve the next or previous results.',
				},
			},
			required: ['organization_id_or_slug'],
		},
		output: {
			type: 'object',
			required: ['items', 'nextCursor', 'hasMore'],
			'x-page': true,
			properties: {
				items: { $ref: 'ListTraceItemAttributesResponse' },
				nextCursor: {
					type: 'string',
					nullable: true,
					description:
						'Pass as `cursor` to read the next page; null on the last page.',
				},
				hasMore: {
					type: 'boolean',
					description: 'True when Sentry has another page after this one.',
				},
			},
		},
		empty: false,
	}),
	'traces.listLogs': () => ({
		id: 'traces.listLogs',
		method: 'GET',
		path: '/organizations/{organization_id_or_slug}/trace-logs/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: true,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['statsPeriod', 'query', 'statsPeriod'],
			['start', 'query', 'start'],
			['end', 'query', 'end'],
			['traceId', 'query', 'traceId'],
			['replayId', 'query', 'replayId'],
			['query', 'query', 'query'],
			['sort', 'query', 'sort'],
			['timestamp', 'query', 'timestamp'],
			['per_page', 'query', 'per_page'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				statsPeriod: {
					type: 'string',
					description:
						'The period of time for the query, will override the start & end parameters, a number followed by one of: - `d` for days - `h` for hours - `m` for minutes - `s` for seconds - `w` for weeks For example, `24h`, to mean query data starting from 24 hours ago to now.',
				},
				start: {
					type: 'string',
					description:
						'The start of the period of time for the query, expected in ISO-8601 format. For example, `2001-12-14T12:34:56.7890`.',
				},
				end: {
					type: 'string',
					description:
						'The end of the period of time for the query, expected in ISO-8601 format. For example, `2001-12-14T12:34:56.7890`.',
				},
				traceId: {
					anyOf: [
						{ type: 'array', items: { type: 'string' } },
						{ type: 'string' },
					],
					description:
						'The 32-character ID of a trace to list logs for. Can be repeated. At least one `traceId` or a `replayId` is required.',
				},
				replayId: {
					type: 'string',
					description:
						'The 32-character ID of a replay to list logs for. Logs matching either a `traceId` or the `replayId` are returned.',
				},
				query: {
					type: 'string',
					description:
						'Additional search query (https://docs.sentry.io/concepts/search/) to filter the logs.',
				},
				sort: {
					anyOf: [
						{ type: 'array', items: { type: 'string' } },
						{ type: 'string' },
					],
					description:
						'Columns to sort by, prefixed with `-` for descending. Must be one of `id`, `project.id`, `trace`, `severity_number`, `severity`, `timestamp`, `timestamp_precise`, `message`. Defaults to `-timestamp` then `-timestamp_precise`.',
				},
				timestamp: {
					type: 'string',
					description:
						'An ISO 8601 timestamp of an event in the trace. When passed, the query is narrowed to a window around this time, which is faster than searching the full time range.',
				},
				per_page: {
					anyOf: [
						{ type: 'integer' },
						{ type: 'string', pattern: '^-?[0-9]+$' },
					],
					description: 'The number of logs to return per page, up to 9999.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					description:
						'A pointer to the last object fetched and its sort order; used to retrieve the next or previous results.',
				},
			},
			required: ['organization_id_or_slug'],
		},
		output: {
			allOf: [{ $ref: 'TraceLogsResponse' }, { $ref: 'shared_3111ede174' }],
		},
		empty: false,
	}),
	'traces.listMetrics': () => ({
		id: 'traces.listMetrics',
		method: 'GET',
		path: '/organizations/{organization_id_or_slug}/trace-items/metrics/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['project', 'query', 'project'],
			['environment', 'query', 'environment'],
			['statsPeriod', 'query', 'statsPeriod'],
			['start', 'query', 'start'],
			['end', 'query', 'end'],
			['query', 'query', 'query'],
			['sort', 'query', 'sort'],
			['expand', 'query', 'expand'],
			['contextOnly', 'query', 'contextOnly'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				project: { $ref: 'shared_40df67cc8a' },
				environment: {
					anyOf: [
						{ type: 'array', items: { type: 'string' } },
						{ type: 'string' },
					],
					description: 'The name of environments to filter by.',
				},
				statsPeriod: {
					type: 'string',
					description:
						'The period of time for the query, will override the start & end parameters, a number followed by one of: - `d` for days - `h` for hours - `m` for minutes - `s` for seconds - `w` for weeks For example, `24h`, to mean query data starting from 24 hours ago to now.',
				},
				start: {
					type: 'string',
					description:
						'The start of the period of time for the query, expected in ISO-8601 format. For example, `2001-12-14T12:34:56.7890`.',
				},
				end: {
					type: 'string',
					description:
						'The end of the period of time for the query, expected in ISO-8601 format. For example, `2001-12-14T12:34:56.7890`.',
				},
				query: {
					type: 'string',
					description:
						'Search query to filter metrics, using the same syntax as the metrics dataset.',
				},
				sort: {
					type: 'string',
					enum: [
						'-count',
						'-lastSeen',
						'-name',
						'-type',
						'-unit',
						'count',
						'lastSeen',
						'name',
						'type',
						'unit',
					],
					description:
						'Response field to sort by, prefixed with `-` for descending. Defaults to metric name ascending.',
				},
				expand: {
					anyOf: [
						{ type: 'array', items: { type: 'string', enum: ['context'] } },
						{ type: 'string', enum: ['context'] },
					],
					description:
						"Optional fields to expand. Pass `context` to include each metric's authored context (brief and details), which describes what the metric measures. Requires the `data-browsing-attribute-context` feature; without it the `context` field is omitted.",
				},
				contextOnly: {
					type: 'boolean',
					description:
						'Return only metrics that have authored context, and include that context in the response. Use this to discover the metrics that are described well enough to query confidently. Requires the `data-browsing-attribute-context` feature; without it this is a no-op.',
				},
			},
			required: ['organization_id_or_slug'],
		},
		output: { $ref: 'ListOrganizationTraceMetricsResponse' },
		empty: false,
	}),
	'userFeedback.list': () => ({
		id: 'userFeedback.list',
		method: 'GET',
		path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/user-feedback/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: true,
		replayable: true,
		fields: [
			['organization_id_or_slug', 'path', 'organization_id_or_slug'],
			['project_id_or_slug', 'path', 'project_id_or_slug'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				organization_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the organization the resource belongs to.',
				},
				project_id_or_slug: {
					type: 'string',
					description:
						'The ID or slug of the project the resource belongs to. Project slugs are unique within each organization.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					description:
						'A pointer to the last object fetched and its sort order; used to retrieve the next or previous results.',
				},
			},
			required: ['organization_id_or_slug', 'project_id_or_slug'],
		},
		output: {
			type: 'object',
			required: ['items', 'nextCursor', 'hasMore'],
			'x-page': true,
			properties: {
				items: { $ref: 'ListProjectUserFeedbackResponse' },
				nextCursor: {
					type: 'string',
					nullable: true,
					description:
						'Pass as `cursor` to read the next page; null on the last page.',
				},
				hasMore: {
					type: 'boolean',
					description: 'True when Sentry has another page after this one.',
				},
			},
		},
		empty: false,
	}),
	'users.get': () => ({
		id: 'users.get',
		method: 'GET',
		path: '/users/{user_id}/',
		auth: 'token',
		request: 'none',
		response: 'json',
		paginated: false,
		replayable: true,
		fields: [['user_id', 'path', 'user_id']],
		input: {
			type: 'object',
			properties: {
				user_id: {
					type: 'string',
					description:
						'The ID of the user, or `me` for the authenticated user.',
				},
			},
			required: ['user_id'],
		},
		output: { $ref: 'DetailedSelfUser' },
		empty: false,
	}),
};
