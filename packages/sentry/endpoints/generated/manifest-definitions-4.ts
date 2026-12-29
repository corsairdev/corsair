// Generated from getsentry/sentry-api-schema@d8e95f7f3c95. Run the Sentry generator to update.
// Entries are OpenApiSchema values; manifest.ts reads them.
export const definitionData4: Record<string, () => unknown> = {
	shared_ef85edd8a3: () => ({
		type: 'array',
		description: 'External issues linked to the issue',
		items: {
			type: 'object',
			required: ['displayName', 'url'],
			properties: {
				displayName: {
					type: 'string',
					description: 'Display name of the linked external issue',
				},
				url: {
					type: 'string',
					description: 'URL of the linked external issue',
				},
			},
		},
	}),
	shared_f01a436bba: () => ({
		type: 'object',
		nullable: true,
		description: 'Parsed version information',
		required: ['buildHash', 'package', 'version'],
		properties: {
			description: {
				type: 'string',
				description: 'Human-readable version, such as 1.0.0 (123)',
			},
			package: {
				type: 'string',
				nullable: true,
				description:
					'Package name parsed from the release version, such as com.example.app',
			},
			version: {
				type: 'object',
				description:
					"Parsed version: the raw string, plus major, minor, patch, pre, buildCode and components when it's a semantic version",
				required: ['raw'],
				properties: {
					major: { type: 'integer', description: 'Major version' },
					minor: { type: 'integer', description: 'Minor version' },
					patch: { type: 'integer', description: 'Patch version' },
					pre: {
						type: 'string',
						nullable: true,
						description: 'Pre-release identifier, such as rc1',
					},
					buildCode: {
						type: 'string',
						nullable: true,
						description: 'Build code, such as 123',
					},
					components: {
						type: 'integer',
						description: 'Number of version components given',
					},
					raw: {
						type: 'string',
						description: 'Version string the release was created with',
					},
				},
			},
			buildHash: {
				type: 'string',
				nullable: true,
				description: 'Build hash parsed from the release version',
			},
		},
	}),
	shared_f0261a7352: () => ({
		description:
			'Author of the commit: a Sentry user when the email matches one, otherwise the name and email from the commit',
		anyOf: [
			{ $ref: 'shared_3c90cceb49' },
			{
				type: 'object',
				required: ['email', 'name'],
				properties: {
					name: {
						type: 'string',
						nullable: true,
						description: 'Commit author name',
					},
					email: { type: 'string', description: 'Commit author email' },
				},
			},
			{
				type: 'object',
				description:
					"The commit and pull request serializers emit `{}` for `author` when there's no mapped author, so the published schema must allow an empty object alongside a populated `Author`.",
			},
		],
	}),
	shared_f18ac7809e: () => ({
		description:
			'Issue detection configuration for when to create an issue and at what priority level. - `logicType`: `any` - `type`: Any of `gt` (greater than), `gte` (greater than or equal), `lt` (less than), `lte` (less than or equal), or `anomaly_detection` (dynamic) - `comparison`: Any positive integer. This is threshold that must be crossed for the monitor to create an issue, e.g. "Create a metric issue...',
		allOf: [{ $ref: 'BaseDataConditionGroupValidator' }],
	}),
	shared_f4e54157f9: () => ({
		type: 'object',
		additionalProperties: false,
		properties: {
			key: { type: 'string', pattern: '^[a-zA-Z0-9_\\.:-]+$' },
			match: {
				type: 'string',
				enum: [
					'co',
					'ew',
					'eq',
					'is',
					'in',
					'nc',
					'new',
					'ne',
					'ns',
					'nsw',
					'nin',
					'sw',
				],
			},
			value: { type: 'string' },
		},
		oneOf: [
			{
				required: ['key', 'match'],
				properties: {
					key: { type: 'string', pattern: '^[a-zA-Z0-9_\\.:-]+$' },
					match: { enum: ['is', 'ns'] },
				},
			},
			{
				required: ['key', 'match', 'value'],
				properties: {
					key: { type: 'string', pattern: '^[a-zA-Z0-9_\\.:-]+$' },
					match: {},
					value: { type: 'string' },
				},
			},
		],
	}),
	shared_f5bbd715f1: () => ({
		type: 'object',
		nullable: true,
		description:
			"User recorded on the feedback's event. Null when the event isn't found or has no user",
		required: ['avatarUrl', 'email', 'id', 'ipAddress', 'name', 'username'],
		properties: {
			id: {
				type: 'string',
				description: 'ID of the user, as sent with the event',
			},
			username: {
				type: 'string',
				nullable: true,
				description: 'Username sent with the event',
			},
			email: {
				type: 'string',
				nullable: true,
				description: 'Email address sent with the event',
			},
			name: {
				type: 'string',
				nullable: true,
				description:
					'Display name of the user: the name, email address or username sent with the event, whichever is set first',
			},
			ipAddress: {
				type: 'string',
				nullable: true,
				description: 'IP address sent with the event',
			},
			avatarUrl: {
				type: 'string',
				nullable: true,
				description: "Gravatar URL for the user's email address",
			},
		},
	}),
	shared_f835bf4df0: () => ({
		type: 'object',
		description: 'Event metadata',
		properties: {
			title: {
				type: 'string',
				description: 'Title of default and issue platform events',
			},
			value: {
				type: 'string',
				description: 'Exception value, or the subtitle of an issue',
			},
			type: { type: 'string', description: 'Exception type of error events' },
			synthetic: {
				type: 'boolean',
				description:
					'Whether the SDK fabricated the exception to carry a stacktrace, so its type is a platform label rather than what went wrong',
			},
			filename: {
				type: 'string',
				description: 'File of the frame where the error happened',
			},
			function: {
				type: 'string',
				description: 'Function of the frame where the error happened',
			},
			message: {
				type: 'string',
				description: 'Message of default, security and feedback events',
			},
			uri: { type: 'string', description: 'URI that a CSP report blocked' },
			directive: {
				type: 'string',
				description: 'CSP directive that was violated',
			},
			origin: {
				type: 'string',
				description: 'Host name of HPKP, Expect-CT and Expect-Staple reports',
			},
			name: {
				type: 'string',
				description: 'Name of the person who sent user feedback',
			},
			contact_email: {
				type: 'string',
				description: 'Email of the person who sent user feedback',
			},
			source: {
				type: 'string',
				description: 'Where user feedback came from, such as a widget',
			},
			in_app_frame_mix: {
				type: 'string',
				description:
					'Whether the stacktrace has in-app frames, system frames or both',
			},
			stripped_crash: {
				type: 'boolean',
				description:
					'Whether a crash report was dropped because the issue already stores the most allowed',
			},
			sdk: {
				type: 'object',
				description: "SDK of the issue's first event",
				required: ['name', 'name_normalized'],
				properties: {
					name: { type: 'string', description: 'Name of the SDK, or unknown' },
					name_normalized: {
						type: 'string',
						description: 'Name of the SDK, normalized for grouping',
					},
				},
			},
			severity: {
				type: 'number',
				description: "Severity score of the issue's first event",
			},
			severity_reason: {
				type: 'string',
				description: 'Why the severity score is what it is',
			},
			initial_priority: {
				type: 'integer',
				description: 'Priority the issue was created with',
			},
		},
	}),
	shared_f9f196c725: () => ({
		type: 'object',
		description: 'The directory layout the source uses to store debug files.',
		required: ['type'],
		additionalProperties: false,
		properties: {
			type: {
				type: 'string',
				description:
					'The directory layout, for example `native` or `symstore`.',
				enum: [
					'native',
					'symstore',
					'symstore_index2',
					'ssqp',
					'unified',
					'debuginfod',
					'slashsymbols',
					'nnsymstore',
				],
			},
			casing: {
				type: 'string',
				description: 'The casing applied to file paths on the source.',
				enum: ['lowercase', 'uppercase', 'default'],
			},
		},
	}),
	shared_fa3adab816: () => ({
		oneOf: [
			{
				type: 'object',
				description: 'A representation of a metric detector config dict',
				required: ['detectionType'],
				additionalProperties: false,
				properties: {
					comparisonDelta: {
						type: 'integer',
						enum: [300, 900, 3600, 86400, 604800, 2592000],
					},
					detectionType: { type: 'string', enum: ['static'] },
				},
			},
			{
				type: 'object',
				description: 'A representation of a metric detector config dict',
				required: ['detectionType'],
				additionalProperties: false,
				properties: {
					comparisonDelta: {
						type: 'integer',
						enum: [300, 900, 3600, 86400, 604800, 2592000],
					},
					detectionType: { type: 'string', enum: ['percent'] },
				},
			},
			{
				type: 'object',
				description: 'A representation of a metric detector config dict',
				required: ['detectionType'],
				additionalProperties: false,
				properties: {
					comparisonDelta: {
						type: 'integer',
						enum: [300, 900, 3600, 86400, 604800, 2592000],
					},
					detectionType: { type: 'string', enum: ['dynamic'] },
				},
			},
		],
	}),
	shared_fe5beda48f: () => ({
		type: 'object',
		required: ['type', 'id', 'bucket', 'client_email', 'private_key', 'layout'],
		additionalProperties: false,
		properties: {
			type: {
				type: 'string',
				description: 'The source type, always `gcs`.',
				enum: ['gcs'],
			},
			bucket: {
				type: 'string',
				description: 'The name of the Google Cloud Storage bucket.',
			},
			client_email: {
				type: 'string',
				description:
					'The email address of the service account used for authentication.',
			},
			private_key: {
				type: 'object',
				description: 'A secret that is set. Its value is never returned.',
				properties: {
					'hidden-secret': {
						type: 'boolean',
						description:
							'Always `true`. Marks a stored secret whose value is hidden.',
						enum: [true],
					},
				},
			},
			prefix: {
				type: 'string',
				description:
					'The path prefix under which debug files are stored in the bucket or container.',
			},
			id: {
				type: 'string',
				description: 'The ID of the source.',
				minLength: 1,
			},
			name: {
				type: 'string',
				description: 'The human-readable name of the source.',
			},
			layout: { $ref: 'shared_f9f196c725' },
			filters: { $ref: 'shared_d9b9d1804e' },
			is_public: {
				type: 'boolean',
				description: 'Whether the source is a public symbol server.',
			},
			has_index: {
				type: 'boolean',
				description:
					'Whether the source provides an index of its debug files to Symbolicator.',
			},
			platforms: {
				type: 'array',
				description:
					'The platforms an organization needs access to before the source is used.',
				items: { type: 'string' },
			},
		},
	}),
	shared_ff2c5949df: () => ({
		type: 'string',
		description:
			'* `activity` * `browser` * `clicks` * `count_dead_clicks` * `count_errors` * `count_infos` * `count_rage_clicks` * `count_segments` * `count_urls` * `count_warnings` * `device` * `dist` * `duration` * `environment` * `error_ids` * `finished_at` * `has_viewed` * `id` * `is_archived` * `os` * `ota_updates` * `platform` * `project_id` * `releases` * `replay_type` * `sdk` * `segment_names` *...',
		enum: [
			'activity',
			'browser',
			'clicks',
			'count_dead_clicks',
			'count_errors',
			'count_infos',
			'count_rage_clicks',
			'count_segments',
			'count_urls',
			'count_warnings',
			'device',
			'dist',
			'duration',
			'environment',
			'error_ids',
			'finished_at',
			'has_viewed',
			'id',
			'is_archived',
			'os',
			'ota_updates',
			'platform',
			'project_id',
			'releases',
			'replay_type',
			'sdk',
			'segment_names',
			'started_at',
			'tags',
			'trace_ids',
			'urls',
			'user',
		],
	}),
	shared_ffef97a11f: () => ({
		type: 'array',
		description: 'Fields that the user can fill in',
		minItems: 1,
		items: { $ref: 'shared_1d463371bb' },
	}),
};
