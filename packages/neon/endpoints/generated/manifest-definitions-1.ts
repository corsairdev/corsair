// Generated from Neon's OpenAPI v2 (neon.com/api_spec/release/v2.json). Run the Neon generator (corsair-brain kits/plugin-gen/neon) to update.
// Entries are OpenApiSchema values; manifest.ts reads them.
export const definitionData1: Record<string, () => unknown> = {
	SpendingLimitResponse: () => ({
		required: ['spending_limit_cents'],
		type: 'object',
		properties: {
			spending_limit_cents: {
				format: 'int64',
				nullable: true,
				description:
					'Monthly spending notification threshold in cents. `null` indicates that no threshold is currently configured.',
				type: 'integer',
			},
			spending_limit_enabled: {
				description:
					"Whether service suspension is enabled for the organization's spending limit.",
				type: 'boolean',
			},
			current_usage_cents: {
				format: 'int64',
				nullable: true,
				description:
					'Latest observed cost of the current open invoice; null when unavailable.',
				type: 'integer',
			},
			usage_observed_at: {
				format: 'date-time',
				nullable: true,
				description:
					'When the current invoice cost was last successfully observed.',
				type: 'string',
			},
			invoice_period_id: {
				description: "The current invoice's consumption-period identifier.",
				type: 'string',
			},
			status: { $ref: 'SpendingLimitStatus' },
			enforcement_status: { $ref: 'SpendingLimitEnforcementStatus' },
			period_ends_at: {
				format: 'date-time',
				description:
					'Next UTC calendar-month boundary, when Console evaluates and explicitly clears or replaces the restriction.',
				type: 'string',
			},
			monitoring_delay: {
				description: 'Expected usage detection delay, currently 1-2 hours.',
				type: 'string',
			},
			warning: {
				description:
					'Explains when observed usage already reaches the proposed enforced limit.',
				type: 'string',
			},
		},
	}),
	SpendingLimitStatus: () => ({
		description:
			'off means suspension is disabled; pending awaits usable current-invoice usage. active means usage is below 80% of the limit, or a previous block can safely be released without fresh usage. approaching means usage is at least 80% and below the limit. reached means the observed limit was reached or an unexpired block is retained. Unavailable is a UI condition for failed or incomplete status reads, not a wire value. See the spending-limit runbook for recovery and state transitions.',
		enum: ['off', 'pending', 'active', 'approaching', 'reached'],
		type: 'string',
	}),
	StandardEmailServerResponse: () => ({
		required: [
			'host',
			'port',
			'username',
			'password',
			'sender_email',
			'sender_name',
		],
		type: 'object',
		properties: {
			host: { description: 'Hostname of the email server.', type: 'string' },
			port: {
				description:
					'TCP port of the SMTP server. Common values: 25 (SMTP), 465 (SMTPS), 587 (submission).',
				type: 'integer',
			},
			username: {
				description: 'Username for authenticating with the SMTP server.',
				type: 'string',
			},
			password: {
				description:
					'On GET, returned redacted (empty) for ordinary callers, while callers with project-credential read permission receive the stored password — do not assume this field is empty. Update (PATCH) responses always return it redacted (empty) regardless of permission. Provide a value on update to set or rotate the password.',
				type: 'string',
			},
			sender_email: {
				description:
					'Email address used as the From address on outgoing auth emails.',
				type: 'string',
			},
			sender_name: {
				description: 'Display name shown as the sender in outgoing emails.',
				type: 'string',
			},
		},
	}),
	StorageObjectCreatedTrigger: () => ({
		description:
			'A branch-effective trigger that invokes a Function after a successful upload matching its exact bucket and optional object-key prefix.',
		required: [
			'type',
			'trigger_id',
			'function_slug',
			'name',
			'function_path',
			'storage_object_created',
			'enabled',
			'version',
			'inherited',
		],
		additionalProperties: false,
		type: 'object',
		properties: {
			type: {
				description: 'Trigger type discriminator.',
				enum: ['storage_object_created'],
				type: 'string',
			},
			trigger_id: { $ref: 'TriggerID' },
			function_slug: {
				description:
					'The branch-local Function slug resolved when an invocation is consumed.',
				type: 'string',
			},
			name: { description: 'Human-readable trigger name.', type: 'string' },
			function_path: {
				description: 'Path passed to the target Function.',
				type: 'string',
			},
			storage_object_created: { $ref: 'FunctionTriggerStorageObjectCreated' },
			enabled: { type: 'boolean' },
			version: {
				format: 'int64',
				description: 'Monotonic configuration version.',
				minimum: 1,
				type: 'integer',
			},
			inherited: {
				description:
					'True when the effective configuration was authored on an ancestor branch.',
				type: 'boolean',
			},
		},
	}),
	SuspendTimeoutSeconds: () => ({
		format: 'int64',
		description:
			'Duration of inactivity in seconds after which the compute endpoint is automatically suspended. The value `0` means use the default value. The value `-1` means never suspend. The default value is `300` seconds (5 minutes). The minimum value is `60` seconds (1 minute). The maximum value is `604800` seconds (1 week). For more information, see [Scale to zero configuration](https://neon.com/docs/manage/endpoints#scale-to-zero-configuration).',
		minimum: -1,
		maximum: 604800,
		type: 'integer',
	}),
	Trigger: () => ({
		description:
			'A branch-effective trigger discriminated by `type`. The supported trigger types are `schedule` and `storage_object_created`.',
		type: 'object',
		oneOf: [
			{ $ref: 'ScheduleTrigger' },
			{ $ref: 'StorageObjectCreatedTrigger' },
		],
	}),
	TriggerID: () => ({
		description: 'Opaque, server-minted project-wide trigger identifier.',
		minLength: 1,
		maxLength: 128,
		pattern: '^[A-Za-z0-9][A-Za-z0-9_.\\-]{0,127}$',
		type: 'string',
	}),
	TriggerResponse: () => ({
		required: ['trigger'],
		type: 'object',
		properties: { trigger: { $ref: 'Trigger' } },
	}),
	TriggersListResponse: () => ({
		required: ['triggers'],
		type: 'object',
		properties: { triggers: { type: 'array', items: { $ref: 'Trigger' } } },
	}),
	UpdateNeonAuthUserRoleResponse: () => ({
		required: ['id'],
		type: 'object',
		properties: {
			id: { description: 'ID of the updated user', type: 'string' },
		},
	}),
	VPCEndpoint: () => ({
		required: ['vpc_endpoint_id', 'label'],
		type: 'object',
		properties: {
			vpc_endpoint_id: {
				description: 'Cloud provider identifier for the VPC endpoint.',
				type: 'string',
			},
			label: {
				description: 'A descriptive label for the VPC endpoint',
				type: 'string',
			},
		},
	}),
	VPCEndpointDetails: () => ({
		required: [
			'vpc_endpoint_id',
			'label',
			'state',
			'num_restricted_projects',
			'example_restricted_projects',
		],
		type: 'object',
		properties: {
			vpc_endpoint_id: {
				description: 'Cloud provider identifier for the VPC endpoint.',
				type: 'string',
			},
			label: {
				description: 'A descriptive label for the VPC endpoint',
				type: 'string',
			},
			state: {
				description:
					'The current state of the VPC endpoint. `new` means the endpoint has just been configured and is pending acceptance by Neon. `accepted` means the VPC connection has been accepted by Neon.',
				type: 'string',
			},
			num_restricted_projects: {
				description:
					'The number of projects that are restricted to use this VPC endpoint.',
				type: 'integer',
			},
			example_restricted_projects: {
				description:
					'A list of example projects that are restricted to use this VPC endpoint. There are at most 3 projects in the list, even if more projects are restricted.',
				type: 'array',
				items: { type: 'string' },
			},
		},
	}),
	VPCEndpointWithRegion: () => ({
		allOf: [
			{ $ref: 'VPCEndpoint' },
			{
				required: ['region_id'],
				type: 'object',
				properties: {
					region_id: {
						description: 'The region where the VPC endpoint is located',
						type: 'string',
					},
				},
			},
		],
	}),
	VPCEndpointsResponse: () => ({
		required: ['endpoints'],
		type: 'object',
		properties: {
			endpoints: {
				description: 'List of VPC endpoints returned by the request.',
				type: 'array',
				items: { $ref: 'VPCEndpoint' },
			},
		},
	}),
	VPCEndpointsWithRegionResponse: () => ({
		required: ['endpoints'],
		type: 'object',
		properties: {
			endpoints: {
				description: 'VPC endpoints associated with the region.',
				type: 'array',
				items: { $ref: 'VPCEndpointWithRegion' },
			},
		},
	}),
};
