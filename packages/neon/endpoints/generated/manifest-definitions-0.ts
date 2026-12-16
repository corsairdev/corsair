// Generated from Neon's OpenAPI v2 (neon.com/api_spec/release/v2.json). Run the Neon generator (corsair-brain kits/plugin-gen/neon) to update.
// Entries are OpenApiSchema values; manifest.ts reads them.
export const definitionData0: Record<string, () => unknown> = {
	ActiveRegionsResponse: () => ({
		required: ['regions'],
		type: 'object',
		properties: {
			regions: {
				description: 'The list of active regions',
				type: 'array',
				items: { $ref: 'RegionResponse' },
			},
		},
	}),
	AdvisorCategory: () => ({
		description: 'Category of an advisor issue',
		enum: ['SECURITY', 'PERFORMANCE'],
		type: 'string',
	}),
	AdvisorIssue: () => ({
		required: [
			'name',
			'title',
			'level',
			'facing',
			'categories',
			'description',
			'detail',
			'remediation',
			'metadata',
			'cache_key',
		],
		type: 'object',
		properties: {
			name: {
				description: 'Unique identifier for the issue type',
				type: 'string',
			},
			title: { description: 'Human-readable title', type: 'string' },
			level: { description: 'Severity level of the issue', type: 'string' },
			facing: {
				description:
					'Whether this issue affects external API exposure or is internal only',
				enum: ['EXTERNAL', 'INTERNAL'],
				type: 'string',
			},
			categories: {
				description: 'Categories this issue belongs to',
				type: 'array',
				items: { $ref: 'AdvisorCategory' },
			},
			description: {
				description: 'Detailed description of what this check detects',
				type: 'string',
			},
			detail: {
				description: 'Specific details about this instance of the issue',
				type: 'string',
			},
			remediation: {
				description: 'URL to documentation on how to fix this issue',
				type: 'string',
			},
			metadata: {
				description: 'Additional context-specific metadata',
				additionalProperties: true,
				type: 'object',
			},
			cache_key: {
				description: 'Unique key for caching this issue result',
				type: 'string',
			},
		},
	}),
	AllowedIps: () => ({
		description:
			'A list of IP addresses that are allowed to connect to the compute endpoint. If the list is empty or not set, all IP addresses are allowed. If protected_branches_only is true, the list will be applied only to protected branches.',
		type: 'object',
		properties: {
			ips: {
				description:
					'A list of IP addresses that are allowed to connect to the endpoint.',
				type: 'array',
				items: { type: 'string' },
			},
			protected_branches_only: {
				description:
					'If true, the list will be applied only to protected branches.',
				type: 'boolean',
			},
		},
	}),
	AnnotationData: () => ({
		required: ['object', 'value'],
		type: 'object',
		properties: {
			object: {
				description: 'Resource that this annotation is attached to.',
				$ref: 'AnnotationObjectData',
			},
			value: { $ref: 'AnnotationValueData' },
			created_at: {
				format: 'date-time',
				description:
					'Timestamp when the annotation was created, in RFC 3339 format (UTC).',
				type: 'string',
			},
			updated_at: {
				format: 'date-time',
				description:
					'Timestamp of the most recent update to the annotation, in RFC 3339 format (UTC).',
				type: 'string',
			},
		},
	}),
	AnnotationObjectData: () => ({
		required: ['type', 'id'],
		type: 'object',
		properties: {
			type: {
				description:
					'Kind of resource the annotation is attached to, for example "branch" or "endpoint".',
				type: 'string',
			},
			id: { description: "The annotated object's ID.", type: 'string' },
		},
	}),
	AnnotationResponse: () => ({
		required: ['annotation'],
		type: 'object',
		properties: {
			annotation: {
				description: 'Annotation data associated with the annotated object.',
				$ref: 'AnnotationData',
			},
		},
	}),
	AnnotationValueData: () => ({
		description:
			'A free-form map of string key-value pairs for attaching metadata to a resource (for example, a git commit reference). Maximum 50 entries.',
		additionalProperties: { type: 'string' },
		type: 'object',
	}),
	AnnotationsMapResponse: () => ({
		required: ['annotations'],
		type: 'object',
		properties: {
			annotations: {
				description:
					'Map of annotations keyed by resource identifier, where each value contains the annotation data for that resource.',
				additionalProperties: { $ref: 'AnnotationData' },
				type: 'object',
			},
		},
	}),
	AnonymizationRunMetadata: () => ({
		description:
			'Metadata about the most recent anonymization attempt for the branch.',
		type: 'object',
		properties: {
			started_at: {
				format: 'date-time',
				description:
					'Timestamp indicating when the latest anonymization attempt started.',
				type: 'string',
			},
			completed_at: {
				format: 'date-time',
				description:
					'Timestamp indicating when the latest anonymization attempt completed. Populated even if the attempt failed.',
				type: 'string',
			},
			triggered_by: {
				format: 'uuid',
				description:
					'UUID of the user who triggered the latest anonymization attempt.',
				type: 'string',
			},
			triggered_by_username: {
				description:
					'Username of the user who triggered the latest anonymization attempt.',
				type: 'string',
			},
			masked_columns: {
				description:
					'Number of columns that had masking rules applied during the attempt.',
				type: 'integer',
			},
		},
	}),
	AnonymizedBranchStatusResponse: () => ({
		required: ['project_id', 'branch_id', 'state', 'created_at', 'updated_at'],
		type: 'object',
		properties: {
			project_id: {
				description: 'The ID of the project this branch belongs to.',
				pattern: '^[a-z0-9-]{1,60}$',
				type: 'string',
			},
			branch_id: {
				description: 'The ID of the anonymized branch.',
				pattern: '^[a-z0-9-]{1,60}$',
				type: 'string',
			},
			state: {
				description:
					'The current state of the anonymized branch. `created`: branch record exists but setup has not started. `initialized`: setup is complete and the branch is ready for anonymization. `initialization_error`: an error occurred during setup. `anonymizing`: the anonymization process is currently running. `anonymized`: anonymization completed successfully. `error`: an error occurred during anonymization.',
				type: 'string',
			},
			status_message: {
				description:
					'A descriptive message about the current status or any errors',
				type: 'string',
			},
			created_at: {
				format: 'date-time',
				description:
					'A timestamp indicating when the anonymized branch was created',
				type: 'string',
			},
			updated_at: {
				format: 'date-time',
				description:
					'A timestamp indicating when the anonymized branch status was last updated',
				type: 'string',
			},
			failed_at: {
				format: 'date-time',
				description:
					'A timestamp indicating when the anonymized branch operation failed (if applicable)',
				type: 'string',
			},
			last_run: { $ref: 'AnonymizationRunMetadata' },
		},
	}),
	ApiKeyCreateResponse: () => ({
		required: ['key', 'id', 'name', 'created_at', 'created_by'],
		type: 'object',
		properties: {
			id: {
				format: 'int64',
				description:
					"The API key's unique numeric ID. Distinct from the API key token (`key`).",
				type: 'integer',
			},
			key: {
				description:
					'The generated 64-bit token required to access the Neon API',
				type: 'string',
			},
			name: { description: 'The user-specified API key name', type: 'string' },
			created_at: {
				format: 'date-time',
				description: 'A timestamp indicating when the API key was created',
				type: 'string',
			},
			created_by: {
				format: 'uuid',
				description: 'ID of the user who created this API key',
				type: 'string',
			},
		},
	}),
	ApiKeyCreatorData: () => ({
		description: 'The user data of the user that created this API key.',
		required: ['id', 'name', 'image'],
		type: 'object',
		properties: {
			id: {
				format: 'uuid',
				description: 'ID of the user who created this API key',
				type: 'string',
			},
			name: {
				description: 'Display name of the user who created the API key.',
				type: 'string',
			},
			image: {
				description: "The URL to the user's avatar image.",
				type: 'string',
			},
		},
	}),
	ApiKeyRevokeResponse: () => ({
		required: [
			'id',
			'name',
			'created_at',
			'created_by',
			'last_used_from_addr',
			'revoked',
		],
		type: 'object',
		properties: {
			id: {
				format: 'int64',
				description:
					"The API key's unique numeric ID. Distinct from the API key token (`key`).",
				type: 'integer',
			},
			name: { description: 'The user-specified API key name', type: 'string' },
			created_at: {
				format: 'date-time',
				description: 'A timestamp indicating when the API key was created',
				type: 'string',
			},
			created_by: {
				format: 'uuid',
				description: 'ID of the user who created this API key',
				type: 'string',
			},
			last_used_at: {
				format: 'date-time',
				nullable: true,
				description: 'A timestamp indicating when the API was last used',
				type: 'string',
			},
			last_used_from_addr: {
				description: 'The IP address from which the API key was last used',
				type: 'string',
			},
			revoked: {
				description:
					'A `true` or `false` value indicating whether the API key is revoked',
				type: 'boolean',
			},
		},
	}),
	ApiKeysListResponseItem: () => ({
		required: ['id', 'name', 'created_at', 'created_by', 'last_used_from_addr'],
		type: 'object',
		properties: {
			id: {
				format: 'int64',
				description:
					"The API key's unique numeric ID. Distinct from the API key token (`key`).",
				type: 'integer',
			},
			name: { description: 'The user-specified API key name', type: 'string' },
			created_at: {
				format: 'date-time',
				description: 'A timestamp indicating when the API key was created',
				type: 'string',
			},
			created_by: { $ref: 'ApiKeyCreatorData' },
			last_used_at: {
				format: 'date-time',
				nullable: true,
				description: 'A timestamp indicating when the API was last used',
				type: 'string',
			},
			last_used_from_addr: {
				description: 'The IP address from which the API key was last used',
				type: 'string',
			},
		},
	}),
	ApplicationType: () => ({
		description: 'Type of application integration',
		enum: ['vercel', 'github', 'datadog', 'opentelemetry'],
		type: 'string',
	}),
	AuthDetailsResponse: () => ({
		required: ['account_id', 'auth_method'],
		type: 'object',
		properties: {
			account_id: {
				description:
					'The ID of the account associated with this authentication record.',
				type: 'string',
			},
			auth_method: {
				description:
					'Authentication method used for the request: - `keycloak`: Keycloak identity provider authentication. - `session_cookie`: Browser session cookie authentication. - `api_key_user`: API key scoped to a user account. - `api_key_org`: API key scoped to an organization. - `oauth`: OAuth-based authentication.',
				enum: [
					'keycloak',
					'session_cookie',
					'api_key_user',
					'api_key_org',
					'oauth',
				],
				type: 'string',
			},
			auth_data: { type: 'string' },
		},
	}),
	AvailablePreloadLibraries: () => ({
		type: 'object',
		properties: {
			libraries: {
				description:
					"Preload libraries available for the project's Postgres version. Each entry includes `library_name`, `description`, `is_default`, `is_experimental`, and `version`.",
				type: 'array',
				items: { $ref: 'AvailablePreloadLibrary' },
			},
		},
	}),
	AvailablePreloadLibrary: () => ({
		required: [
			'library_name',
			'description',
			'is_default',
			'is_experimental',
			'version',
		],
		type: 'object',
		properties: {
			library_name: {
				description:
					'Name of the Postgres shared preload library as it appears in the `shared_preload_libraries` parameter (for example, `pg_stat_statements`).',
				type: 'string',
			},
			description: {
				description:
					"Human-readable explanation of the library's purpose and behavior.",
				type: 'string',
			},
			is_default: {
				description:
					'Whether this library is loaded by default in the `shared_preload_libraries` configuration for new compute endpoints.',
				type: 'boolean',
			},
			is_experimental: {
				description:
					'Marks the library as experimental. Experimental libraries may be unstable, subject to breaking changes, or not recommended for production use.',
				type: 'boolean',
			},
			version: {
				description: 'Version of the preload library.',
				type: 'string',
			},
		},
	}),
	BackupSchedule: () => ({
		required: ['schedule'],
		type: 'object',
		properties: {
			schedule: {
				description:
					'List of schedule entries defining the backup frequency. At least one entry is required.',
				type: 'array',
				items: { $ref: 'BackupScheduleItem' },
			},
		},
	}),
	BackupScheduleItem: () => ({
		required: ['frequency'],
		type: 'object',
		properties: {
			frequency: {
				description:
					'How often to take snapshots. Known values: `daily`, `weekly`, `monthly`.',
				type: 'string',
			},
			hour: {
				description:
					'The hour of the day to take the snapshot (if applicable).',
				minimum: 0,
				maximum: 23,
				type: 'integer',
			},
			day: {
				description:
					'The day of the week or month to take the snapshot (if applicable).',
				minimum: 1,
				maximum: 31,
				type: 'integer',
			},
			month: {
				description:
					'The month of the year to take the snapshot (if applicable).',
				minimum: 1,
				maximum: 12,
				type: 'integer',
			},
			retention_seconds: {
				description:
					"How long to keep a scheduled snapshot (in seconds) before it's automatically deleted. The default is 3024000 seconds (35 days), which is also the maximum. Manually created snapshots have no maximum retention: set their `expires_at` instead.",
				minimum: 3600,
				maximum: 3024000,
				type: 'integer',
			},
		},
	}),
	BillingAccount: () => ({
		required: [
			'state',
			'payment_source',
			'subscription_type',
			'payment_method',
			'quota_reset_at_last',
			'name',
			'email',
			'address_city',
			'address_country',
			'address_line1',
			'address_line2',
			'address_postal_code',
			'address_state',
		],
		type: 'object',
		properties: {
			state: {
				description:
					'State of the billing account. `UNKNOWN`: state is not determined. `active`: the account is active and in normal operation. `suspended`: the account has been suspended. `deactivated`: the account has been deactivated. `deleted`: the account has been deleted.',
				$ref: 'BillingAccountState',
			},
			payment_source: {
				description:
					'Payment source attached to the billing account, such as a credit card on file.',
				$ref: 'PaymentSource',
			},
			subscription_type: { $ref: 'BillingSubscriptionType' },
			payment_method: { $ref: 'BillingPaymentMethod' },
			quota_reset_at_last: {
				format: 'date-time',
				description:
					'Timestamp of the last quota reset. Set to the account creation time when the account is first created.',
				type: 'string',
			},
			name: {
				description:
					'The full name of the individual or entity that owns the billing account. This name appears on invoices.',
				type: 'string',
			},
			email: {
				format: 'email',
				description:
					'Billing email, to receive emails related to invoices and subscriptions.',
				minLength: 1,
				maxLength: 256,
				type: 'string',
			},
			address_city: { description: 'Billing address city.', type: 'string' },
			address_country: {
				description:
					'Billing address country code defined by ISO 3166-1 alpha-2.',
				type: 'string',
			},
			address_country_name: {
				description: 'Billing address country name.',
				type: 'string',
			},
			address_line1: { description: 'Billing address line 1.', type: 'string' },
			address_line2: { description: 'Billing address line 2.', type: 'string' },
			address_postal_code: {
				description: 'Billing address postal code.',
				type: 'string',
			},
			address_state: {
				description: 'Billing address state or region.',
				type: 'string',
			},
			orb_portal_url: { description: 'Orb user portal url', type: 'string' },
			tax_id: {
				description:
					'The tax identification number for the billing account, displayed on invoices.',
				type: 'string',
			},
			tax_id_type: {
				description:
					'The type of the tax identification number based on the country.',
				type: 'string',
			},
			plan_details: {
				description:
					'Details of the subscription plan associated with the billing account.',
				$ref: 'PlanDetails',
			},
			spending_limit_cents: {
				format: 'int64',
				nullable: true,
				description:
					'Monthly spending limit in cents for non-free plans. When set, notifications are sent at 80% and 100% of this limit. `null` means no limit is configured. Service suspension follows the saved spending limit setting.',
				type: 'integer',
			},
		},
	}),
	BillingAccountState: () => ({
		description: 'State of the billing account.',
		enum: ['UNKNOWN', 'active', 'suspended', 'deactivated', 'deleted'],
		type: 'string',
	}),
	BillingPaymentMethod: () => ({
		description: 'Indicates whether and how an account makes payments.',
		enum: [
			'UNKNOWN',
			'none',
			'stripe',
			'direct_payment',
			'aws_mp',
			'azure_mp',
			'vercel_mp',
			'staff',
			'trial',
			'sponsorship',
			'shared_payment_token',
		],
		type: 'string',
	}),
	BillingSubscriptionType: () => ({
		description:
			'Type of subscription to Neon Cloud. Notice that for users without billing account this will be "UNKNOWN"',
		enum: [
			'UNKNOWN',
			'direct_sales',
			'direct_sales_v3',
			'aws_marketplace',
			'free_v2',
			'free_v3',
			'build',
			'launch',
			'launch_v3',
			'scale',
			'scale_v3',
			'business',
			'vercel_pg_legacy',
		],
		type: 'string',
	}),
	Branch: () => ({
		required: [
			'id',
			'project_id',
			'name',
			'current_state',
			'state_changed_at',
			'creation_source',
			'created_at',
			'updated_at',
			'default',
			'protected',
			'active_time_seconds',
			'compute_time_seconds',
			'written_data_bytes',
			'data_transfer_bytes',
		],
		type: 'object',
		properties: {
			id: {
				description:
					'The branch ID. This value is generated when a branch is created. A `branch_id` value has a `br` prefix. For example: `br-small-term-683261`.',
				pattern: '^[a-z0-9-]{1,60}$',
				type: 'string',
			},
			project_id: {
				description: 'The ID of the project this branch belongs to.',
				pattern: '^[a-z0-9-]{1,60}$',
				type: 'string',
			},
			parent_id: {
				description: 'The `branch_id` of the parent branch',
				pattern: '^[a-z0-9-]{1,60}$',
				type: 'string',
			},
			parent_lsn: {
				description:
					'The Log Sequence Number (LSN) on the parent branch from which this branch was created. When restoring a branch using the `POST /projects/{project_id}/branches/{branch_id}/restore` endpoint, this value isn’t finalized until all operations related to the restore have completed successfully.',
				type: 'string',
			},
			parent_timestamp: {
				format: 'date-time',
				description:
					'The point in time on the parent branch from which this branch was created. When restoring a branch using the `POST /projects/{project_id}/branches/{branch_id}/restore` endpoint, this value isn’t finalized until all operations related to the restore have completed successfully. After all the operations completed, this value might stay empty.',
				type: 'string',
			},
			name: { description: 'The branch name', type: 'string' },
			current_state: { $ref: 'BranchState' },
			pending_state: { $ref: 'BranchState' },
			state_changed_at: {
				format: 'date-time',
				description:
					'A UTC timestamp indicating when the `current_state` began',
				type: 'string',
			},
			logical_size: {
				format: 'int64',
				description: 'The logical size of the branch, in bytes',
				type: 'integer',
			},
			creation_source: {
				description: 'The branch creation source',
				type: 'string',
			},
			default: {
				description: "Whether the branch is the project's default branch",
				type: 'boolean',
			},
			protected: {
				description:
					'Whether the branch is protected. Protected branches (and their computes) cannot be deleted, archived, or reset, and block deletion of the project.',
				type: 'boolean',
			},
			compute_time_seconds: {
				format: 'int64',
				description:
					'Total Postgres compute time consumed by this branch during the current billing period, in CU-seconds (weighted by compute size). Divide by 3600 for CU-hours. Not intended for billing or metering. For billing, use `/consumption_history/v2/branches`.',
				type: 'integer',
			},
			active_time_seconds: {
				format: 'int64',
				description:
					"Total time this branch's compute has been active during the current billing period, in seconds (not weighted by compute size). Distinct from `compute_time_seconds`, which is CU-weighted. Not intended for billing or metering. For billing, use `/consumption_history/v2/branches`.",
				type: 'integer',
			},
			written_data_bytes: {
				format: 'int64',
				description:
					'Data written by this branch during the current billing period, in bytes. Not intended for billing or metering. For billing, use `/consumption_history/v2/branches`.',
				type: 'integer',
			},
			data_transfer_bytes: {
				format: 'int64',
				description:
					'Total data transferred out of the branch, in bytes. Used as a consumption metric. Not intended for billing or metering. For billing, use `/consumption_history/v2/branches`.',
				type: 'integer',
			},
			created_at: {
				format: 'date-time',
				description: 'A timestamp indicating when the branch was created',
				type: 'string',
			},
			updated_at: {
				format: 'date-time',
				description: 'A timestamp indicating when the branch was last updated',
				type: 'string',
			},
			ttl_interval_seconds: {
				description:
					'The time-to-live (TTL) duration originally configured for the branch, in seconds. This read-only value represents the interval between the time `expires_at` was set and the expiration timestamp itself. It is preserved to ensure the same TTL duration is reapplied when resetting the branch from its parent, and only updates when a new `expires_at` value is set. Access to this feature is currently limited to participants in the Early Access Program.',
				type: 'integer',
			},
			expires_at: {
				format: 'date-time',
				description:
					'The timestamp when the branch is scheduled to expire and be automatically deleted. Must be set by the client following the [RFC 3339, section 5.6](https://tools.ietf.org/html/rfc3339#section-5.6) format with precision up to seconds (such as 2025-06-09T18:02:16Z). Deletion is performed by a background job and may not occur exactly at the specified time. Access to this feature is currently limited to participants in the Early Access Program.',
				type: 'string',
			},
			last_reset_at: {
				format: 'date-time',
				description: 'A timestamp indicating when the branch was last reset',
				type: 'string',
			},
			created_by: {
				description:
					'The resolved user model that contains details of the user/org/integration/api_key used for branch creation. This field is filled only in listing/get/create/get/update/delete methods, if it is empty when calling other handlers, it does not mean that it is empty in the system.',
				type: 'object',
				properties: {
					name: {
						description: 'Display name of the user who created the branch.',
						type: 'string',
					},
					image: {
						description: "The URL to the user's avatar image.",
						type: 'string',
					},
				},
			},
			init_source: {
				description:
					'Source of initialization for the branch. `parent-data` (default) copies schema and data from the parent. `parent-schema` copies schema only from the parent. `schema-only` creates a root branch with schema only. `import` initializes from an external import.',
				type: 'string',
			},
			restore_status: { $ref: 'BranchRestoreStatus' },
			restored_from: {
				description:
					'ID of the snapshot that was the restore source for this branch',
				type: 'string',
			},
			restored_as: {
				description:
					'ID of the target branch which was replaced when this branch was restored',
				type: 'string',
			},
			restricted_actions: {
				description:
					'A list of actions that are currently restricted for this branch and the reason why.',
				type: 'array',
				items: { $ref: 'BranchRestrictedAction' },
			},
			recovery: { $ref: 'BranchRecoveryInfo' },
		},
	}),
	BranchAiGateway: () => ({
		required: ['enabled', 'base_url'],
		type: 'object',
		properties: {
			enabled: {
				description:
					'Always `true` in 200 responses. Present for forward compatibility, mirroring BranchStorage.enabled.',
				type: 'boolean',
			},
			base_url: {
				format: 'uri',
				description:
					'The AI-gateway endpoint root for this branch — an OpenAI-compatible base URL. No dialect path is included; clients append the route (e.g. `/ai-gateway/openai/v1/responses`) themselves.',
				type: 'string',
			},
		},
	}),
	BranchCreateRequest: () => ({
		type: 'object',
		properties: {
			endpoints: {
				description:
					'Compute endpoints to create together with the branch. If omitted, the branch is created without any compute endpoint. Endpoints can be added to the branch separately after creation.',
				type: 'array',
				items: { $ref: 'BranchCreateRequestEndpointOptions' },
			},
			branch: {
				description:
					'Optional configuration for the new branch, for example `name`, `parent_id` (fork from a branch), `parent_lsn` or `parent_timestamp` (point-in-time branching), and `protected`.',
				type: 'object',
				properties: {
					parent_id: {
						description:
							"The `branch_id` of the parent branch. If omitted or empty, the branch will be created from the project's default branch.",
						pattern: '^[a-z0-9-]{1,60}$',
						type: 'string',
					},
					name: {
						description: 'The branch name',
						minLength: 1,
						maxLength: 256,
						type: 'string',
					},
					parent_lsn: {
						description:
							'A Log Sequence Number (LSN) on the parent branch. The branch will be created with data from this LSN.',
						type: 'string',
					},
					parent_timestamp: {
						format: 'date-time',
						description:
							'A timestamp identifying a point in time on the parent branch. The branch will be created with data starting from this point in time. RFC 3339 format.',
						type: 'string',
					},
					protected: {
						description:
							'Whether the branch is protected. Protected branches (and their computes) cannot be deleted, archived, or reset, and block deletion of the project. Can be gated by `protected_branches_only` in the IP allowlist. Paid plans only.',
						type: 'boolean',
					},
					realtime: {
						description:
							'Enable Realtime for the branch with these options. A child of a Realtime branch is enabled even when this is omitted.',
						$ref: 'RealtimeOptions',
					},
					archived: {
						description:
							'Whether to create the branch in the archived state. When omitted, the branch is created as a normal (non-archived) branch.',
						type: 'boolean',
					},
					init_source: {
						description:
							'Source of initialization for the branch. `parent-data` copies schema and data from the parent branch. `parent-schema` copies schema only from the parent branch. `schema-only` creates a new root branch containing schema only, using `parent_id` as the source; optionally, `parent_lsn` or `parent_timestamp` can narrow the source point. `import` initializes the branch from an external import.',
						type: 'string',
					},
					expires_at: {
						format: 'date-time',
						description:
							'The timestamp when the branch is scheduled to expire and be automatically deleted. Must be set by the client following the [RFC 3339, section 5.6](https://tools.ietf.org/html/rfc3339#section-5.6) format with precision up to seconds (such as 2025-06-09T18:02:16Z). Deletion is performed by a background job and may not occur exactly at the specified time. Access to this feature is currently limited to participants in the Early Access Program.',
						type: 'string',
					},
				},
			},
		},
	}),
	BranchCreateRequestEndpointOptions: () => ({
		required: ['type'],
		type: 'object',
		properties: {
			type: { $ref: 'EndpointType' },
			settings: {
				description:
					'Compute endpoint settings: `pg_settings` (Postgres parameter overrides such as `work_mem`, `max_connections`) and `preload_libraries`.',
				$ref: 'EndpointSettingsData',
			},
			autoscaling_limit_min_cu: {
				description:
					'Minimum number of Compute Units the endpoint can scale down to. Minimum 0.25.',
				$ref: 'ComputeUnit',
			},
			autoscaling_limit_max_cu: {
				description:
					'Maximum number of Compute Units the endpoint can scale up to. Minimum 0.25.',
				$ref: 'ComputeUnit',
			},
			provisioner: {
				description:
					'Compute provisioner. `k8s-neonvm` (default) supports Autoscaling; `k8s-pod` is fixed-size compute. Also `docker` and `serverless-platform`.',
				$ref: 'Provisioner',
			},
			suspend_timeout_seconds: {
				description:
					'Scale-to-zero idle timeout, in seconds, before the compute suspends. `0` uses the plan default; `-1` disables scale-to-zero (never suspends). Minimum is plan-dependent (Scale: 60); maximum 604800 (one week). Free cannot change it; Launch can only enable or disable; Scale can set any value.',
				$ref: 'SuspendTimeoutSeconds',
			},
		},
	}),
	BranchOperations: () => ({
		allOf: [{ $ref: 'BranchResponse' }, { $ref: 'OperationsResponse' }],
	}),
	BranchRecoveryInfo: () => ({
		description:
			'Recovery information for a deleted branch. Only present when listing deleted branches with `include_deleted=true`. This is part of the Branch Recovery feature, which is in preview and not available to all users.',
		required: ['deleted_at', 'recoverable_until', 'deletion_method'],
		type: 'object',
		properties: {
			deleted_at: {
				format: 'date-time',
				description: 'Timestamp when the branch was deleted',
				type: 'string',
			},
			recoverable_until: {
				format: 'date-time',
				description:
					'Timestamp when the recovery window expires and the branch will be permanently deleted',
				type: 'string',
			},
			deletion_method: {
				description:
					"How the branch was deleted: 'user' for manual deletion, 'ttl' for TTL expiration",
				enum: ['user', 'ttl'],
				type: 'string',
			},
		},
	}),
	BranchResponse: () => ({
		required: ['branch'],
		type: 'object',
		properties: {
			branch: {
				description: 'Branch returned by the request.',
				$ref: 'Branch',
			},
		},
	}),
	BranchRestoreStatus: () => ({
		description:
			'Could be `restored`, `finalized` or `detaching`. A `restored` branch becomes permanently `finalized` when you call `finalizeRestoreBranch` A `restored` or `finalized` branch may begin `detaching` as a one-time performance optimisation, after which it will continue in its original state',
		type: 'string',
	}),
	BranchRestrictedAction: () => ({
		description:
			'An action that is currently restricted for the branch and the reason why.',
		required: ['name', 'reason'],
		type: 'object',
		properties: {
			name: {
				description:
					'The name of a restricted action on a branch. `restore`: the branch cannot be used as a restore target. `delete-rw-endpoint`: the read-write endpoint for the branch cannot be deleted.',
				type: 'string',
			},
			reason: {
				description:
					'A human-readable explanation of why the action is restricted.',
				type: 'string',
			},
		},
	}),
	BranchSchemaCompareResponse: () => ({
		type: 'object',
		properties: {
			diff: {
				description:
					'Unified diff of the SQL schema changes between the compared branches.',
				type: 'string',
			},
		},
	}),
	BranchSchemaJSON: () => ({
		required: ['tables'],
		type: 'object',
		properties: {
			tables: {
				description: 'Tables present in the branch schema.',
				type: 'array',
				items: {
					required: ['schema', 'name', 'columns'],
					type: 'object',
					properties: {
						schema: {
							description:
								'Postgres schema (namespace) that contains the table, for example `public`.',
							type: 'string',
						},
						name: {
							description: 'Name of the table within the schema.',
							type: 'string',
						},
						columns: {
							description:
								"Columns belonging to this table, each describing a column's name and attributes.",
							type: 'array',
							items: {
								required: ['name', 'type'],
								type: 'object',
								properties: {
									name: { description: 'Name of the column.', type: 'string' },
									type: {
										description:
											'Postgres data type of the column, for example "integer" or "text".',
										type: 'string',
									},
									nullable: {
										description: 'Whether the column allows NULL values',
										type: 'boolean',
									},
									generated: {
										description:
											'Whether the column is a generated (computed) column',
										type: 'boolean',
									},
								},
							},
						},
						constraints: {
							description:
								'Table constraints defined in the branch schema, such as primary key, foreign key, unique, and check constraints.',
							type: 'array',
							items: {
								required: ['type', 'columns'],
								type: 'object',
								properties: {
									type: {
										description:
											'Type of constraint. Possible values: `primary_key`, `unique`, `foreign_key`',
										type: 'string',
									},
									columns: {
										description:
											'Column names participating in this constraint',
										minItems: 1,
										type: 'array',
										items: { type: 'string' },
									},
									name: {
										description: 'Optional name of the constraint',
										type: 'string',
									},
									referenced_table: {
										description:
											'For foreign keys - the referenced table information',
										required: ['schema', 'table', 'columns'],
										type: 'object',
										properties: {
											schema: {
												description: 'Schema of the referenced table',
												type: 'string',
											},
											table: {
												description: 'Name of the referenced table',
												type: 'string',
											},
											columns: {
												description: 'Names of the referenced columns',
												type: 'array',
												items: { type: 'string' },
											},
										},
									},
								},
							},
						},
					},
				},
			},
		},
	}),
	BranchSchemaResponse: () => ({
		type: 'object',
		properties: {
			sql: {
				description: 'Branch schema expressed as SQL DDL statements.',
				type: 'string',
			},
			json: {
				description:
					'Branch schema represented as a structured JSON object, parallel to the SQL DDL in `sql`.',
				$ref: 'BranchSchemaJSON',
			},
		},
	}),
	BranchState: () => ({
		description:
			"The branch’s state, indicating if it is initializing, ready for use, or archived. * 'init' - the branch is being created but is not available for querying. * 'resetting' - the branch is being reset to a specific point in time or LSN and is not yet available for querying. * 'ready' - the branch is fully operational and ready for querying. Expect normal query response times. * 'archived' - the branch is stored in cost-effective archival Postgres storage. Expect slow query response times.",
		type: 'string',
	}),
	BranchStorage: () => ({
		required: ['enabled', 's3_endpoint', 'region', 'force_path_style'],
		type: 'object',
		properties: {
			enabled: {
				description:
					'Always `true` in 200 responses. Present for forward compatibility: a future version may add intermediate states; callers should treat `true` as "object storage is usable for this branch right now."',
				type: 'boolean',
			},
			s3_endpoint: {
				format: 'uri',
				description: 'The S3-compatible endpoint URL for this branch.',
				type: 'string',
			},
			region: {
				description:
					'The AWS region for this branch\'s object storage. The platform normalizes the us-east-1 convention server-side: a non-empty region string is always returned in 200 responses (e.g. `"us-east-1"` for the S3 default region).',
				type: 'string',
			},
			force_path_style: {
				description:
					"Whether the S3 client must use path-style addressing (bucket-in-path rather than virtual-hosted subdomain). Always true: the wildcard TLS cert covers one level of subdomain (*.storage.<suffix>), so the branch ID occupies that label and the bucket name must travel in the request path, not as a further subdomain. Callers must set the S3 SDK's ForcePathStyle (or equivalent) to true.",
				type: 'boolean',
			},
		},
	}),
	BranchesCountResponse: () => ({
		required: ['count'],
		type: 'object',
		properties: {
			count: {
				format: 'int',
				description: 'Total number of branches in the project.',
				type: 'integer',
			},
		},
	}),
	BranchesResponse: () => ({
		required: ['branches'],
		type: 'object',
		properties: {
			branches: {
				description:
					'Branches in the project. Each includes `id`, `name`, `current_state`, and `created_at`.',
				type: 'array',
				items: { $ref: 'Branch' },
			},
		},
	}),
	Bucket: () => ({
		required: ['name', 'access_level', 'created_at'],
		type: 'object',
		properties: {
			name: {
				description: 'The bucket name (unique within a branch).',
				type: 'string',
			},
			access_level: { $ref: 'BucketAccessLevel' },
			created_at: {
				format: 'date-time',
				description:
					"When the bucket was created. For a bucket inherited from an ancestor branch this is the ancestor's creation time (the branch fork never re-creates the bucket).",
				type: 'string',
			},
		},
	}),
	BucketAccessLevel: () => ({
		description:
			'Controls anonymous access to objects in the bucket. - `private`: all reads and writes require authenticated requests (default). - `public_read`: anonymous `GetObject`/`HeadObject` requests succeed; listing, writes, and deletes still require authenticated requests.',
		enum: ['private', 'public_read'],
		type: 'string',
	}),
	BucketObject: () => ({
		required: ['key', 'size', 'last_modified', 'etag'],
		type: 'object',
		properties: {
			key: { description: 'The full object key.', type: 'string' },
			size: {
				format: 'int64',
				description: 'The object size in bytes.',
				type: 'integer',
			},
			last_modified: {
				format: 'date-time',
				description: 'The time the object was last modified.',
				type: 'string',
			},
			etag: {
				description: "The object's entity tag (content hash).",
				type: 'string',
			},
		},
	}),
	BucketObjectsDeletePrefixResponse: () => ({
		required: ['deleted'],
		type: 'object',
		properties: {
			deleted: {
				format: 'int64',
				description:
					'The number of objects soft-deleted under the prefix. 0 when no live object matched the prefix on this branch.',
				type: 'integer',
			},
		},
	}),
	BucketObjectsListResponse: () => ({
		required: ['folders', 'objects', 'prefix', 'is_truncated'],
		type: 'object',
		properties: {
			folders: {
				description:
					'Common prefixes (folder names) collapsed under the requested `delimiter`. Empty when no `delimiter` was supplied.',
				type: 'array',
				items: { type: 'string' },
			},
			objects: {
				description: 'Objects whose keys did not collapse into a folder.',
				type: 'array',
				items: { $ref: 'BucketObject' },
			},
			prefix: {
				description:
					'The prefix that was applied to this listing (echoed back).',
				type: 'string',
			},
			next_cursor: {
				description:
					'Pagination cursor to pass as `cursor` on the next request. Empty when the listing is not truncated.',
				type: 'string',
			},
			is_truncated: {
				description: 'True when more results exist beyond this page.',
				type: 'boolean',
			},
		},
	}),
	BucketResponse: () => ({
		required: ['bucket'],
		type: 'object',
		properties: { bucket: { $ref: 'Bucket' } },
	}),
	BucketsListResponse: () => ({
		required: ['buckets'],
		type: 'object',
		properties: { buckets: { type: 'array', items: { $ref: 'Bucket' } } },
	}),
	ComputeUnit: () => ({ minimum: 0.25, type: 'number' }),
	ConnectionDetails: () => ({
		required: ['connection_uri', 'connection_parameters'],
		type: 'object',
		properties: {
			connection_uri: {
				description:
					'The connection URI is defined as specified here: [Connection URIs](https://www.postgresql.org/docs/current/libpq-connect.html#LIBPQ-CONNSTRING-URIS) The connection URI can be used to connect to a Postgres database with psql or defined in a DATABASE_URL environment variable. When creating a branch from a parent with more than one role or database, the response body does not include a connection URI.',
				type: 'string',
			},
			connection_parameters: {
				description:
					'Individual components of the connection URI (host, port, database, role, and password) as discrete fields, for programmatic use rather than parsing the sibling `connection_uri` string.',
				$ref: 'ConnectionParameters',
			},
		},
	}),
	ConnectionParameters: () => ({
		required: ['database', 'password', 'role', 'host', 'pooler_host'],
		type: 'object',
		properties: {
			database: {
				description:
					'Name of the Postgres database used in the connection URI.',
				type: 'string',
			},
			password: {
				description:
					'Authentication password for the role, used in the connection URI.',
				type: 'string',
			},
			role: {
				description:
					'Postgres role used to authenticate the database connection.',
				type: 'string',
			},
			host: {
				description:
					'Hostname of the compute endpoint. Use `pooler_host` for the pooled connection hostname.',
				type: 'string',
			},
			pooler_host: {
				description:
					'PgBouncer (transaction mode) pooled host, the `-pooler` variant of `host`. Connect through it to work around the Postgres `max_connections` limit for serverless or connection-per-request workloads.',
				type: 'string',
			},
		},
	}),
	ConnectionURIResponse: () => ({
		required: ['uri'],
		type: 'object',
		properties: { uri: { description: 'The connection URI.', type: 'string' } },
	}),
	ConnectionURIsOptionalResponse: () => ({
		type: 'object',
		properties: {
			connection_uris: {
				description:
					'Connection URIs for the compute endpoint, including credentials.',
				type: 'array',
				items: { $ref: 'ConnectionDetails' },
			},
		},
	}),
	ConnectionURIsResponse: () => ({
		required: ['connection_uris'],
		type: 'object',
		properties: {
			connection_uris: {
				description:
					'Connection URIs for the project. Each entry contains credentials and should be treated as sensitive.',
				type: 'array',
				items: { $ref: 'ConnectionDetails' },
			},
		},
	}),
	ConsumptionHistoryDegradedSources: () => ({
		description:
			'Sources whose data is missing from this response because their read failed or their feature flag could not be evaluated. Only `ai_gateway` is reported today; failures of other sources are not listed here. When a source is listed, the absence of its metrics means the read failed, not that there was no usage, so retry the request before treating the usage as zero.',
		type: 'array',
		items: { enum: ['ai_gateway'], type: 'string' },
	}),
	ConsumptionHistoryGranularity: () => ({
		enum: ['hourly', 'daily', 'monthly'],
		type: 'string',
	}),
	ConsumptionHistoryGroupBy: () => ({
		description:
			'Dimension to split AI Gateway metrics by. `model` returns one value per model. Only available to organizations that have it enabled.',
		enum: ['model'],
		type: 'string',
	}),
	ConsumptionHistoryPerBranchV2: () => ({
		required: ['project_id', 'branch_id', 'periods'],
		type: 'object',
		properties: {
			project_id: {
				description: 'The ID of the project that owns this branch.',
				pattern: '^[a-z0-9-]{1,60}$',
				type: 'string',
			},
			branch_id: {
				description:
					'The Neon branch ID. Returned as `id` from `GET /projects/{project_id}/branches`.',
				pattern: '^[a-z0-9-]{1,60}$',
				type: 'string',
			},
			periods: {
				description:
					'Consumption history records for the branch, grouped by billing period.',
				type: 'array',
				items: { $ref: 'ConsumptionHistoryPerPeriodV2' },
			},
		},
	}),
	ConsumptionHistoryPerBranchV2Response: () => ({
		required: ['branches'],
		type: 'object',
		properties: {
			branches: {
				description:
					'Per-branch consumption history records returned for the requested time range.',
				type: 'array',
				items: { $ref: 'ConsumptionHistoryPerBranchV2' },
			},
			degraded_sources: { $ref: 'ConsumptionHistoryDegradedSources' },
		},
	}),
	ConsumptionHistoryPerPeriod: () => ({
		required: ['period_id', 'period_plan', 'period_start', 'consumption'],
		type: 'object',
		properties: {
			period_id: {
				format: 'uuid',
				description: 'The ID assigned to the specified billing period.',
				type: 'string',
			},
			period_plan: {
				description: 'The billing plan applicable during the billing period.',
				type: 'string',
			},
			period_start: {
				format: 'date-time',
				description: 'The start date-time of the billing period.',
				type: 'string',
			},
			period_end: {
				format: 'date-time',
				description:
					'The end date-time of the billing period, available for the past periods only.',
				type: 'string',
			},
			consumption: {
				description: 'Consumption metric records for the billing period.',
				type: 'array',
				items: { $ref: 'ConsumptionHistoryPerTimeframe' },
			},
		},
	}),
	ConsumptionHistoryPerPeriodV2: () => ({
		required: ['period_id', 'period_plan', 'period_start', 'consumption'],
		type: 'object',
		properties: {
			period_id: {
				format: 'uuid',
				description: 'The ID assigned to the specified billing period.',
				type: 'string',
			},
			period_plan: {
				description: 'The billing plan applicable during the billing period.',
				type: 'string',
			},
			period_start: {
				format: 'date-time',
				description: 'The start date-time of the billing period.',
				type: 'string',
			},
			period_end: {
				format: 'date-time',
				description:
					'The end date-time of the billing period, available for the past periods only.',
				type: 'string',
			},
			consumption: {
				description: 'Consumption metric records for the billing period.',
				type: 'array',
				items: { $ref: 'ConsumptionHistoryPerTimeframeV2' },
			},
		},
	}),
	ConsumptionHistoryPerProject: () => ({
		required: ['project_id', 'periods'],
		type: 'object',
		properties: {
			project_id: {
				description:
					'The Neon project ID. Returned as `id` from `GET /projects`.',
				pattern: '^[a-z0-9-]{1,60}$',
				type: 'string',
			},
			periods: {
				description:
					'Consumption periods for the project, each covering a discrete billing interval.',
				type: 'array',
				items: { $ref: 'ConsumptionHistoryPerPeriod' },
			},
		},
	}),
	ConsumptionHistoryPerProjectResponse: () => ({
		required: ['projects'],
		type: 'object',
		properties: {
			projects: {
				description:
					'Per-project consumption history records included in the response.',
				type: 'array',
				items: { $ref: 'ConsumptionHistoryPerProject' },
			},
		},
	}),
	ConsumptionHistoryPerProjectV2: () => ({
		required: ['project_id', 'periods'],
		type: 'object',
		properties: {
			project_id: {
				description:
					'The Neon project ID. Returned as `id` from `GET /projects`.',
				pattern: '^[a-z0-9-]{1,60}$',
				type: 'string',
			},
			periods: {
				description: 'Consumption periods recorded for this project.',
				type: 'array',
				items: { $ref: 'ConsumptionHistoryPerPeriodV2' },
			},
		},
	}),
	ConsumptionHistoryPerProjectV2Response: () => ({
		required: ['projects'],
		type: 'object',
		properties: {
			projects: {
				description:
					'Per-project consumption history entries for the requested time range.',
				type: 'array',
				items: { $ref: 'ConsumptionHistoryPerProjectV2' },
			},
			degraded_sources: { $ref: 'ConsumptionHistoryDegradedSources' },
		},
	}),
	ConsumptionHistoryPerTimeframe: () => ({
		required: [
			'timeframe_start',
			'timeframe_end',
			'active_time_seconds',
			'compute_time_seconds',
			'written_data_bytes',
		],
		type: 'object',
		properties: {
			timeframe_start: {
				format: 'date-time',
				description:
					'The specified start date-time for the reported consumption.',
				type: 'string',
			},
			timeframe_end: {
				format: 'date-time',
				description:
					'The specified end date-time for the reported consumption.',
				type: 'string',
			},
			active_time_seconds: {
				format: 'uint64',
				description:
					'Seconds. The amount of time the compute endpoints have been active.',
				type: 'integer',
			},
			compute_time_seconds: {
				format: 'uint64',
				description:
					'Seconds. The number of CPU seconds used by compute endpoints, including compute endpoints that have been deleted.',
				type: 'integer',
			},
			written_data_bytes: {
				format: 'uint64',
				description: 'Bytes. The amount of written data for all branches.',
				type: 'integer',
			},
			logical_size_bytes: {
				format: 'uint64',
				description: 'Bytes. The amount of logical size consumed.',
				type: 'integer',
			},
			logical_size_bytes_hour: {
				format: 'uint64',
				description: 'Bytes-Hour. The amount of logical size consumed hourly.',
				type: 'integer',
			},
		},
	}),
	ConsumptionHistoryPerTimeframeV2: () => ({
		type: 'object',
		properties: {
			timeframe_start: {
				format: 'date-time',
				description:
					'The specified start date-time for the reported consumption.',
				type: 'string',
			},
			timeframe_end: {
				format: 'date-time',
				description:
					'The specified end date-time for the reported consumption.',
				type: 'string',
			},
			metrics: {
				description: 'Consumption metric values recorded for the timeframe.',
				type: 'array',
				items: { $ref: 'ConsumptionMetricValue' },
			},
		},
	}),
	ConsumptionHistoryQueryMetrics: () => ({
		type: 'array',
		items: { type: 'string' },
	}),
	ConsumptionMetricValue: () => ({
		required: ['metric_name', 'value'],
		type: 'object',
		properties: {
			metric_name: {
				description:
					'Name of the consumption metric, such as compute_time or data_storage_bytes_hour.',
				type: 'string',
			},
			value: {
				description: 'Measured quantity for the metric named by `metric_name`.',
				type: 'integer',
			},
			model: {
				description:
					"AI Gateway model the value belongs to, as the model's short id listed by `/v1/models` (for example `claude-opus-4-8`). Present only when the request sets `group_by=model`. Usage that has no model name is reported as `unknown`.",
				type: 'string',
			},
		},
	}),
	CreateCredentialResponse: () => ({
		required: [
			'token_id',
			'token_id_short',
			'api_token',
			's3_secret_access_key',
			'scopes',
			'branch_id',
			'created_at',
		],
		type: 'object',
		properties: {
			token_id: {
				description: 'Opaque credential id (e.g. nak_live_<32hex>).',
				type: 'string',
			},
			token_id_short: {
				description: 'First 12 hex chars of token_id; safe to log.',
				type: 'string',
			},
			name: {
				description:
					'Customer-supplied label, echoed back from the request. Absent when not provided.',
				type: 'string',
			},
			api_token: {
				description: 'Bearer token; returned exactly once.',
				type: 'string',
			},
			s3_secret_access_key: {
				description:
					'nsk_live_<64 hex>; the AWS_SECRET_ACCESS_KEY, returned exactly once.',
				type: 'string',
			},
			scopes: { type: 'array', items: { $ref: 'GrantedCredentialScope' } },
			branch_id: { pattern: '^[a-z0-9-]{1,60}$', type: 'string' },
			created_at: { format: 'date-time', type: 'string' },
			expires_at: {
				format: 'date-time',
				description: 'When the credential expires; absent means never expires.',
				type: 'string',
			},
		},
	}),
	CredentialMeta: () => ({
		required: [
			'token_id',
			'token_id_short',
			'scopes',
			'principal_type',
			'created_at',
		],
		type: 'object',
		properties: {
			token_id: {
				description: 'Opaque credential id (e.g. nak_live_<32hex>).',
				type: 'string',
			},
			token_id_short: { type: 'string' },
			name: {
				description:
					'Customer-supplied label; absent when not provided at issuance.',
				type: 'string',
			},
			scopes: { type: 'array', items: { $ref: 'GrantedCredentialScope' } },
			branch_id: { pattern: '^[a-z0-9-]{1,60}$', type: 'string' },
			principal_type: { type: 'string' },
			function_id: { type: 'string' },
			created_at: { format: 'date-time', type: 'string' },
			last_used_at: { format: 'date-time', type: 'string' },
			revoked_at: { format: 'date-time', type: 'string' },
			expires_at: {
				format: 'date-time',
				description:
					'When the credential expires; absent means never expires. The verifier refuses to authenticate after `expires_at <= now()`.',
				type: 'string',
			},
		},
	}),
	CredentialScope: () => ({
		description:
			'A single capability you may request when issuing a credential. A credential is granted a set of these; it may only perform actions explicitly listed in its scopes. This is the *requestable* set. Responses describing an existing credential use `GrantedCredentialScope`, which is deliberately wider: a credential may have been granted a scope that this endpoint does not offer, and a response must be able to report it.',
		enum: [
			'storage:read',
			'storage:write',
			'ai_gateway:invoke',
			'functions:invoke',
		],
		type: 'string',
	}),
	CredentialSecret: () => ({
		description:
			'The live secrets of an existing credential, recovered on demand by the reveal endpoint. `api_token` and `s3_secret_access_key` are the same values handed back once at issuance. The field set is deliberately narrower than `CreateCredentialResponse`: it carries only what reveal can actually recover. `token_id_short`, `scopes`, `principal_type`, `created_at` and `expires_at` are metadata, not secrets — read them from the list endpoint instead. No `branch_id` is returned.',
		required: ['token_id', 'api_token', 's3_secret_access_key'],
		type: 'object',
		properties: {
			token_id: {
				description: 'Opaque credential id (e.g. nak_live_<32hex>).',
				type: 'string',
			},
			api_token: { description: 'Bearer token.', type: 'string' },
			s3_secret_access_key: {
				description: 'nsk_live_<64 hex>; the AWS_SECRET_ACCESS_KEY.',
				type: 'string',
			},
		},
	}),
	CurrentUserAuthAccount: () => ({
		required: ['provider', 'email', 'name', 'image'],
		type: 'object',
		properties: {
			email: {
				format: 'email',
				description: 'Email address associated with this auth account.',
				minLength: 1,
				maxLength: 256,
				type: 'string',
			},
			image: {
				description:
					"URL of the user's profile picture as provided by the identity provider.",
				type: 'string',
			},
			name: {
				description:
					'Display name of the account as provided by the identity provider.',
				type: 'string',
			},
			provider: { $ref: 'IdentityProviderId' },
		},
	}),
	CurrentUserInfoResponse: () => ({
		required: [
			'active_seconds_limit',
			'id',
			'email',
			'name',
			'last_name',
			'image',
			'projects_limit',
			'branches_limit',
			'max_autoscaling_limit',
			'auth_accounts',
			'plan',
		],
		type: 'object',
		properties: {
			active_seconds_limit: {
				format: 'int64',
				description:
					'Control plane observes active endpoints of a user this amount of wall-clock time.',
				type: 'integer',
			},
			billing_account: {
				description:
					'Billing account associated with the current user, including plan and subscription details.',
				$ref: 'BillingAccount',
			},
			auth_accounts: {
				description:
					'Authentication provider accounts linked to the current user.',
				type: 'array',
				items: { $ref: 'CurrentUserAuthAccount' },
			},
			email: {
				format: 'email',
				description: 'Email address of the authenticated user.',
				minLength: 1,
				maxLength: 256,
				type: 'string',
			},
			id: { description: 'The Neon user ID.', type: 'string' },
			image: {
				description: "URL of the user's profile avatar image.",
				type: 'string',
			},
			name: { description: 'First name of the current user.', type: 'string' },
			last_name: {
				description: 'Last name of the current user.',
				type: 'string',
			},
			projects_limit: {
				format: 'int64',
				description:
					'Maximum number of projects the account is allowed to create under the current plan.',
				type: 'integer',
			},
			branches_limit: {
				format: 'int64',
				description:
					'Maximum number of branches allowed for the account under the current plan.',
				type: 'integer',
			},
			max_autoscaling_limit: {
				format: 'double',
				description:
					'The maximum autoscaling limit in Compute Units. A value of 0 indicates no limit is configured.',
				type: 'number',
			},
			compute_seconds_limit: {
				format: 'int64',
				description:
					"Maximum Postgres compute time, in seconds, allowed under the account's current plan.",
				type: 'integer',
			},
			plan: {
				description: "Current billing plan for the user's account.",
				type: 'string',
			},
		},
	}),
	CursorPagination: () => ({
		description:
			'To paginate the response, issue an initial request with `limit` value. Then, add the value returned in the response `.pagination.next` attribute into the request under the `cursor` query parameter to the subsequent request to retrieve next page in pagination. The contents on cursor `next` are opaque, clients are not expected to make any assumptions on the format of the data inside the cursor.',
		type: 'object',
		properties: {
			next: {
				description:
					'Cursor for the next page of results. Pass it as the `cursor` query parameter on the next request. Absent on the last page.',
				type: 'string',
			},
			sort_by: {
				description:
					"Field by which the results were sorted, echoing the request's sort_by parameter.",
				type: 'string',
			},
			sort_order: {
				description:
					'Sort order active for this page. Pass back as `sort_order` in the next request to maintain consistent ordering. Valid values are `asc` and `desc`.',
				type: 'string',
			},
		},
	}),
	CursorPaginationResponse: () => ({
		type: 'object',
		properties: { pagination: { $ref: 'CursorPagination' } },
	}),
	CustomDomain: () => ({
		required: ['domain', 'entity_type', 'entity_id', 'cname_target'],
		type: 'object',
		properties: {
			domain: {
				description: 'The registered custom domain (normalized, lowercase).',
				type: 'string',
			},
			entity_type: {
				description:
					'The kind of branch entity the domain targets. Possible values: `function` (v1 supports only `function`). Not an `enum`: new values may ship in later spec versions — treat any undocumented value as unknown.',
				type: 'string',
			},
			entity_id: {
				description:
					"The target entity's identifier within the branch. For `function` this is the function slug.",
				type: 'string',
			},
			cname_target: {
				description:
					'The hostname the customer must point their custom domain at with a CNAME record. Empty when the serving region has no custom-domains front door configured. This is the activation input: point DNS here and the domain goes live (see `status`) once a certificate is issued on the first request.',
				type: 'string',
			},
			status: {
				description:
					"The domain's current validity, computed by a background check: `pending` (still converging — point your CNAME at `cname_target` and wait), `active` (live: DNS resolves to the edge, the CA is authorized, and routing is published), or `error` (a fixable problem — see `status_reason`). Not an `enum`: treat any undocumented value as unknown. May be absent briefly right after registration.",
				type: 'string',
			},
			dns_status: {
				description:
					"The DNS + CAA portion of the check: `pending` (no records yet), `ok` (resolves to our edge and the CA is authorized), `misconfigured` (your CNAME does not resolve to our edge), or `caa_blocked` (your CAA records forbid Let's Encrypt). Not an `enum`.",
				type: 'string',
			},
			binding_status: {
				description:
					"Whether Neon's internal routing for the domain is published: `pending`, `present`, or `missing`. `missing` is an internal fault surfaced for support. Not an `enum`.",
				type: 'string',
			},
			status_reason: {
				description:
					'A short, stable machine-readable reason for a non-active `status` (e.g. `cname-not-pointing-at-edge`, `caa-blocks-lets-encrypt`, `binding-missing`), suitable for keying an actionable hint. Empty when active or pending.',
				type: 'string',
			},
		},
	}),
	CustomDomainsListResponse: () => ({
		required: ['custom_domains'],
		type: 'object',
		properties: {
			custom_domains: { type: 'array', items: { $ref: 'CustomDomain' } },
		},
	}),
	DataAPICreateResponse: () => ({
		description: 'Neon Data API created successfully',
		required: ['url'],
		type: 'object',
		properties: {
			url: {
				format: 'uri',
				description: 'URL of the created Data API endpoint.',
				type: 'string',
			},
		},
	}),
	DataAPIReponse: () => ({
		description: 'Neon Data API response',
		required: ['url', 'status'],
		type: 'object',
		properties: {
			url: {
				format: 'uri',
				description: 'The URL of the Neon Data API',
				type: 'string',
			},
			status: {
				description: 'The status of the Neon Data API deployment',
				type: 'string',
			},
			settings: {
				nullable: true,
				description: 'Configuration settings for the Data API (SubZero only)',
				type: 'object',
				allOf: [{ $ref: 'DataAPISettings' }],
			},
			available_schemas: {
				nullable: true,
				description: 'List of available database schemas (SubZero only)',
				type: 'array',
				items: { type: 'string' },
			},
			observed_at: {
				format: 'date-time',
				description:
					'When `settings` and `available_schemas` were read from the database. While the compute is suspended they are served from that read, so a change made directly in the database since then shows up in the first response served while the compute is active.',
				type: 'string',
			},
			auth_provider: {
				description:
					"How this Data API verifies JWTs, as recorded by the last create that named a provider. `neon_auth` verifies Neon Auth tokens; `external` verifies tokens from a third-party identity provider via `jwks_url`. Absent when no provider is recorded: the Data API was created before providers were recorded, or it was created without naming one. Treat an absent value as unknown and fall back to the branch's Neon Auth state (`GET /projects/{project_id}/branches/{branch_id}/auth`).",
				enum: ['neon_auth', 'external'],
				type: 'string',
			},
			jwks_url: {
				format: 'uri',
				description:
					'URL of the JWKS endpoint the Data API verifies JWTs against. Only set when `auth_provider` is `external`.',
				type: 'string',
			},
			provider_name: {
				description:
					'Display name of the external authentication provider, as given at creation (for example "Clerk"). Only set when `auth_provider` is `external` and a name was given.',
				type: 'string',
			},
			jwt_audience: {
				description:
					'Expected `aud` claim in incoming JWTs, as given at creation. Only set when `auth_provider` is `external` and an audience was given.',
				type: 'string',
			},
		},
	}),
	DataAPISettings: () => ({
		description: 'Configuration settings for the Neon Data API',
		type: 'object',
		properties: {
			db_aggregates_enabled: {
				description: 'Enable aggregates feature',
				type: 'boolean',
			},
			db_anon_role: {
				description: 'Database role to use for anonymous requests',
				type: 'string',
			},
			db_extra_search_path: {
				description: 'Extra schemas to add to the search path',
				type: 'string',
			},
			db_max_rows: {
				description:
					'Hard limit on the number of rows returned in a single Data API response. No limit when unset.',
				type: 'integer',
			},
			db_schemas: {
				description:
					'List of schemas to expose via the API. Default: ["public"]',
				type: 'array',
				items: { type: 'string' },
			},
			jwt_role_claim_key: {
				description:
					'JSON path to the JWT claim that holds the database role: `$` followed by `.name`, `["key"]` or `[n]` segments, such as `$.role` or `$.user.role`.',
				type: 'string',
			},
			jwt_cache_max_lifetime: {
				description:
					"Maximum lifetime of the Data API's JWT cache, in seconds.",
				type: 'integer',
			},
			openapi_mode: {
				description: 'OpenAPI specification mode (ignore-privileges, disabled)',
				type: 'string',
			},
			server_cors_allowed_origins: {
				description: 'CORS allowed origins',
				type: 'string',
			},
			server_timing_enabled: {
				description:
					'When enabled, the Data API adds `Server-Timing` headers to each response showing database execution and internal processing time. Default: disabled.',
				type: 'boolean',
			},
		},
	}),
	Database: () => ({
		required: [
			'id',
			'branch_id',
			'name',
			'owner_name',
			'created_at',
			'updated_at',
		],
		type: 'object',
		properties: {
			id: { format: 'int64', description: 'The database ID', type: 'integer' },
			branch_id: {
				description: 'The ID of the branch this database belongs to.',
				pattern: '^[a-z0-9-]{1,60}$',
				type: 'string',
			},
			name: { description: 'The database name', type: 'string' },
			owner_name: {
				description: 'The name of role that owns the database',
				type: 'string',
			},
			created_at: {
				format: 'date-time',
				description: 'A timestamp indicating when the database was created',
				type: 'string',
			},
			updated_at: {
				format: 'date-time',
				description:
					'A timestamp indicating when the database was last updated',
				type: 'string',
			},
		},
	}),
	DatabaseOperations: () => ({
		allOf: [{ $ref: 'DatabaseResponse' }, { $ref: 'OperationsResponse' }],
	}),
	DatabaseResponse: () => ({
		required: ['database'],
		type: 'object',
		properties: {
			database: {
				description: 'Database object returned by the operation.',
				$ref: 'Database',
			},
		},
	}),
	DatabasesResponse: () => ({
		required: ['databases'],
		type: 'object',
		properties: {
			databases: {
				description:
					'Databases on the branch. Each includes `id`, `name`, `owner_name`, and `created_at`.',
				type: 'array',
				items: { $ref: 'Database' },
			},
		},
	}),
	DefaultEndpointSettings: () => ({
		description: 'A collection of settings for a Neon endpoint',
		type: 'object',
		properties: {
			pg_settings: { $ref: 'PgSettingsData' },
			autoscaling_limit_min_cu: {
				description:
					'Minimum number of Compute Units for this endpoint. At least 0.25 and no greater than `autoscaling_limit_max_cu`.',
				$ref: 'ComputeUnit',
			},
			autoscaling_limit_max_cu: {
				description:
					'Default maximum number of Compute Units for endpoints created under this account. At least 0.25.',
				$ref: 'ComputeUnit',
			},
			suspend_timeout_seconds: {
				description:
					'Scale-to-zero idle timeout, in seconds, before the compute suspends. `0` uses the plan default; `-1` disables scale-to-zero (never suspends). Minimum is plan-dependent (Scale: 60); maximum 604800 (one week). Free cannot change it; Launch can only enable or disable; Scale can set any value.',
				$ref: 'SuspendTimeoutSeconds',
			},
		},
	}),
	EmptyResponse: () => ({
		description: 'Empty response.',
		type: 'object',
		properties: {},
	}),
	Endpoint: () => ({
		required: [
			'host',
			'id',
			'project_id',
			'branch_id',
			'region_id',
			'autoscaling_limit_max_cu',
			'autoscaling_limit_min_cu',
			'type',
			'current_state',
			'disabled',
			'passwordless_access',
			'creation_source',
			'created_at',
			'updated_at',
			'settings',
			'proxy_host',
			'suspend_timeout_seconds',
			'provisioner',
		],
		type: 'object',
		properties: {
			host: {
				description:
					'The hostname of the compute endpoint. This is the hostname specified when connecting to a Neon database.',
				type: 'string',
			},
			id: {
				description:
					'The compute endpoint ID. Compute endpoint IDs have an `ep-` prefix. For example: `ep-little-smoke-851426`',
				pattern: '^[a-z0-9-]{1,60}$',
				type: 'string',
			},
			name: {
				description: 'Optional name of the compute endpoint',
				type: 'string',
			},
			project_id: {
				description: 'The ID of the project this compute endpoint belongs to.',
				pattern: '^[a-z0-9-]{1,60}$',
				type: 'string',
			},
			branch_id: {
				description: 'The ID of the branch this compute endpoint belongs to.',
				pattern: '^[a-z0-9-]{1,60}$',
				type: 'string',
			},
			autoscaling_limit_min_cu: {
				description: 'The minimum number of Compute Units',
				$ref: 'ComputeUnit',
			},
			autoscaling_limit_max_cu: {
				description: 'The maximum number of Compute Units',
				$ref: 'ComputeUnit',
			},
			region_id: {
				description:
					"Cloud region where the resource's Postgres compute and storage reside (for example, `aws-us-east-1`). Valid values are returned by `GET /regions`.",
				type: 'string',
			},
			type: { $ref: 'EndpointType' },
			current_state: { $ref: 'EndpointState' },
			pending_state: {
				description:
					'Target state the compute endpoint is transitioning to. Omitted when no transition is in progress.',
				$ref: 'EndpointState',
			},
			settings: { $ref: 'EndpointSettingsData' },
			disabled: {
				description:
					'Whether to restrict connections to the compute endpoint. Enabling this option schedules a suspend compute operation. A disabled compute endpoint cannot be enabled by a connection or console action.',
				type: 'boolean',
			},
			passwordless_access: {
				description:
					'Whether to permit passwordless access to the compute endpoint',
				type: 'boolean',
			},
			last_active: {
				format: 'date-time',
				description:
					'A timestamp indicating when the compute endpoint was last active',
				type: 'string',
			},
			creation_source: {
				description: 'The compute endpoint creation source',
				type: 'string',
			},
			created_at: {
				format: 'date-time',
				description:
					'A timestamp indicating when the compute endpoint was created',
				type: 'string',
			},
			updated_at: {
				format: 'date-time',
				description:
					'A timestamp indicating when the compute endpoint was last updated',
				type: 'string',
			},
			started_at: {
				format: 'date-time',
				description:
					'A timestamp indicating when the compute endpoint was last started',
				type: 'string',
			},
			suspended_at: {
				format: 'date-time',
				description:
					'A timestamp indicating when the compute endpoint was last suspended',
				type: 'string',
			},
			proxy_host: {
				description: 'Deprecated. Use the `host` property instead.',
				type: 'string',
			},
			suspend_timeout_seconds: {
				description:
					'Scale-to-zero idle timeout, in seconds, before the compute suspends. `0` means the plan default applies; `-1` means scale-to-zero is disabled (never suspends).',
				$ref: 'SuspendTimeoutSeconds',
			},
			provisioner: {
				description:
					'Compute provisioner. `k8s-neonvm` (default) supports Autoscaling; `k8s-pod` is fixed-size compute. Also `docker` and `serverless-platform`.',
				$ref: 'Provisioner',
			},
			compute_release_version: {
				description: "Attached compute's release version number.",
				type: 'string',
			},
		},
	}),
	EndpointOperations: () => ({
		allOf: [{ $ref: 'EndpointResponse' }, { $ref: 'OperationsResponse' }],
	}),
	EndpointResponse: () => ({
		required: ['endpoint'],
		type: 'object',
		properties: {
			endpoint: {
				description:
					'Compute endpoint created or retrieved, including its current lifecycle state.',
				$ref: 'Endpoint',
			},
		},
	}),
	EndpointSettingsData: () => ({
		description: 'A collection of settings for a compute endpoint',
		type: 'object',
		properties: {
			pg_settings: { $ref: 'PgSettingsData' },
			preload_libraries: { $ref: 'PreloadLibraries' },
		},
	}),
	EndpointState: () => ({
		description:
			'Lifecycle state of the compute endpoint. `init`: being initialized. `active`: running and accepting connections. `idle`: suspended (scaled to zero).',
		enum: ['init', 'active', 'idle'],
		type: 'string',
	}),
	EndpointType: () => ({
		description:
			'Compute endpoint type. `read_write`: the primary read-write endpoint (one per branch). `read_only`: a read replica endpoint (multiple allowed per branch).',
		enum: ['read_only', 'read_write'],
		type: 'string',
	}),
	EndpointsOptionalResponse: () => ({
		type: 'object',
		properties: {
			endpoints: {
				description: 'Compute endpoints associated with the project.',
				type: 'array',
				items: { $ref: 'Endpoint' },
			},
		},
	}),
	EndpointsResponse: () => ({
		required: ['endpoints'],
		type: 'object',
		properties: {
			endpoints: {
				description:
					'Compute endpoints in the project. Each includes `id`, `branch_id`, `host`, and `type`.',
				type: 'array',
				items: { $ref: 'Endpoint' },
			},
		},
	}),
	FunctionTriggerSchedule: () => ({
		description: 'A numeric five-field cron schedule interpreted in UTC.',
		required: ['cron'],
		additionalProperties: false,
		type: 'object',
		properties: {
			cron: {
				description:
					'Numeric five-field cron expression (minute through day-of-week), interpreted in UTC.',
				minLength: 1,
				maxLength: 1024,
				type: 'string',
			},
		},
	}),
	FunctionTriggerStorageObjectCreated: () => ({
		description:
			'Matches successful uploads to one exact bucket and, when configured, an object-key prefix. The Function receives a JSON request body with `type` set to `storage_object_created` and a `data` object containing exactly `bucket_name` and `object_key`.',
		required: ['bucket_name'],
		additionalProperties: false,
		type: 'object',
		properties: {
			bucket_name: {
				description: 'The exact object-storage bucket name to watch.',
				minLength: 3,
				maxLength: 63,
				type: 'string',
			},
			prefix: {
				description:
					'Optional object-key prefix of at most 1024 UTF-8 bytes. When omitted, every key in the bucket matches. When present, the full object key must start with these exact bytes; matching is case-sensitive and does not normalize paths or require a path-segment boundary. Match-all responses omit this field rather than returning an empty string.',
				minLength: 1,
				maxLength: 1024,
				pattern: '^[^\\x00-\\x1f\\x7f-\\x9f]+$',
				type: 'string',
			},
		},
	}),
	GrantedCredentialScope: () => ({
		description:
			"A single capability a credential actually carries, as reported by responses that describe an existing credential. This set is a superset of `CredentialScope` (the requestable set) because a credential's scopes are not limited to what this API offers: the platform accepts additional scopes for customer-managed (`user`) credentials, so one may exist on your branch that was not issued through this endpoint.",
		enum: [
			'storage:read',
			'storage:write',
			'ai_gateway:invoke',
			'telemetry:write',
			'functions:invoke',
		],
		type: 'string',
	}),
	IdentityProviderId: () => ({
		description: 'Identity provider id from keycloak',
		enum: [
			'github',
			'google',
			'hasura',
			'microsoft',
			'microsoftv2',
			'chatgpt',
			'vercelmp',
			'keycloak',
		],
		type: 'string',
	}),
	Invitation: () => ({
		required: ['id', 'email', 'org_id', 'invited_by', 'invited_at', 'role'],
		type: 'object',
		properties: {
			id: { format: 'uuid', description: 'The invitation ID.', type: 'string' },
			email: {
				format: 'email',
				description: 'Email of the invited user',
				minLength: 1,
				maxLength: 256,
				type: 'string',
			},
			org_id: {
				description: 'Organization id as it is stored in Neon',
				pattern: '^[a-z0-9-]{1,60}$',
				type: 'string',
			},
			invited_by: {
				format: 'uuid',
				description: 'UUID for the user_id who extended the invitation',
				type: 'string',
			},
			invited_at: {
				format: 'date-time',
				description: 'Timestamp when the invitation was created',
				type: 'string',
			},
			role: { $ref: 'MemberRole' },
		},
	}),
	JWKS: () => ({
		required: [
			'id',
			'project_id',
			'jwks_url',
			'provider_name',
			'created_at',
			'updated_at',
		],
		type: 'object',
		properties: {
			id: { description: "The JWKS configuration's ID.", type: 'string' },
			project_id: {
				description:
					'The Neon project ID. Returned as `id` from `GET /projects`.',
				pattern: '^[a-z0-9-]{1,60}$',
				type: 'string',
			},
			branch_id: {
				description:
					'The Neon branch ID. Returned as `id` from `GET /projects/{project_id}/branches`.',
				pattern: '^[a-z0-9-]{1,60}$',
				type: 'string',
			},
			jwks_url: {
				description: "URL of the provider's JWKS endpoint used to verify JWTs.",
				type: 'string',
			},
			provider_name: {
				description:
					'The name of the authentication provider (e.g., Clerk, Stytch, Auth0)',
				type: 'string',
			},
			created_at: {
				format: 'date-time',
				description: 'The date and time when the JWKS was created',
				type: 'string',
			},
			updated_at: {
				format: 'date-time',
				description: 'The date and time when the JWKS was last modified',
				type: 'string',
			},
			jwt_audience: {
				description: 'Expected JWT `aud` claim value configured for this JWKS.',
				type: 'string',
			},
			role_names: {
				description:
					'Database role names that are permitted to authenticate using this JWKS configuration.',
				type: 'array',
				items: { type: 'string' },
			},
		},
	}),
	JWKSCreationOperation: () => ({
		allOf: [{ $ref: 'JWKSResponse' }, { $ref: 'OperationsResponse' }],
	}),
	JWKSResponse: () => ({
		required: ['jwks'],
		type: 'object',
		properties: {
			jwks: {
				description: 'JWKS configuration associated with the project.',
				$ref: 'JWKS',
			},
		},
	}),
	ListCredentialsResponse: () => ({
		required: ['credentials'],
		type: 'object',
		properties: {
			credentials: { type: 'array', items: { $ref: 'CredentialMeta' } },
		},
	}),
	ListNeonAuthOAuthClientsResponse: () => ({
		required: ['clients'],
		type: 'object',
		properties: {
			clients: {
				description: 'OAuth clients registered for the branch.',
				type: 'array',
				items: { $ref: 'NeonAuthOAuthClient' },
			},
		},
	}),
	ListNeonAuthOauthProvidersResponse: () => ({
		required: ['providers'],
		type: 'object',
		properties: {
			providers: {
				description: 'OAuth providers configured for Neon Auth on the project.',
				type: 'array',
				items: { $ref: 'NeonAuthOauthProvider' },
			},
		},
	}),
	MaintenanceWindow: () => ({
		description:
			"A maintenance window is a time period during which Neon may perform maintenance on the project's infrastructure. During this time, the project's compute endpoints may be unavailable and existing connections can be interrupted.",
		required: ['weekdays', 'start_time', 'end_time'],
		type: 'object',
		properties: {
			weekdays: {
				description:
					'A list of weekdays when the maintenance window is active. Encoded as ints, where 1 - Monday, and 7 - Sunday.',
				type: 'array',
				items: { type: 'integer' },
			},
			start_time: {
				description:
					'Start time of the maintenance window, in the format of "HH:MM". Uses UTC.',
				type: 'string',
			},
			end_time: {
				description:
					'End time of the maintenance window, in the format of "HH:MM". Uses UTC.',
				type: 'string',
			},
		},
	}),
	MaskingRule: () => ({
		required: ['database_name', 'schema_name', 'table_name', 'column_name'],
		type: 'object',
		properties: {
			database_name: {
				description:
					'The name of the database containing the table to be masked',
				type: 'string',
			},
			schema_name: {
				description: 'The name of the schema containing the table to be masked',
				type: 'string',
			},
			table_name: {
				description: 'The name of the table containing the column to be masked',
				type: 'string',
			},
			column_name: {
				description: 'The name of the column to be masked',
				type: 'string',
			},
			masking_function: {
				description:
					"The PostgreSQL Anonymizer masking function to apply. Can be a predefined function (e.g., 'anon.random_string(10)', 'anon.fake_email()') or a custom function definition (e.g., 'anon.hash(column_name)')",
				type: 'string',
			},
			masking_value: {
				description: 'A literal value to set on the column when masking.',
				type: 'string',
			},
		},
	}),
	MaskingRulesResponse: () => ({
		required: ['masking_rules'],
		type: 'object',
		properties: {
			masking_rules: {
				description: 'List of masking rules for the branch',
				type: 'array',
				items: { $ref: 'MaskingRule' },
			},
		},
	}),
	Member: () => ({
		required: ['id', 'user_id', 'org_id', 'role'],
		type: 'object',
		properties: {
			id: {
				format: 'uuid',
				description: "The organization member's ID.",
				type: 'string',
			},
			user_id: {
				format: 'uuid',
				description: 'The Neon user ID.',
				type: 'string',
			},
			org_id: {
				description:
					'The Neon organization ID. Returned as `id` from `GET /users/me/organizations`.',
				pattern: '^[a-z0-9-]{1,60}$',
				type: 'string',
			},
			role: { $ref: 'MemberRole' },
			joined_at: {
				format: 'date-time',
				description: 'Timestamp when the user joined the organization.',
				type: 'string',
			},
		},
	}),
	MemberRole: () => ({
		description:
			"Organization member's role. `admin`: full administrative access. `editor` (and its legacy alias `member`): standard access governed by project permissions. `viewer` and `collaborator`: additional scoped project roles. Some values may not be available for all organizations.",
		enum: ['admin', 'member', 'editor', 'viewer', 'collaborator'],
		type: 'string',
	}),
	MemberUserInfo: () => ({
		required: ['email'],
		type: 'object',
		properties: {
			email: {
				format: 'email',
				description: "Email address of the organization member's user account.",
				minLength: 1,
				maxLength: 256,
				type: 'string',
			},
			has_mfa: {
				description: 'Whether the member has MFA (TOTP) enabled',
				type: 'boolean',
			},
			deactivated_at: {
				format: 'date-time',
				description:
					'Timestamp of when the user account was deactivated. Absent for active users. When present, the UI should render a "Deactivated" badge inline next to the member.',
				type: 'string',
			},
		},
	}),
	MemberWithUser: () => ({
		required: ['member', 'user'],
		type: 'object',
		properties: {
			member: {
				description: 'Membership record for the user in the organization.',
				$ref: 'Member',
			},
			user: {
				description: 'Profile information for the organization member.',
				$ref: 'MemberUserInfo',
			},
		},
	}),
	NeonAuthAllowLocalhostResponse: () => ({
		required: ['allow_localhost'],
		type: 'object',
		properties: {
			allow_localhost: {
				description: 'Whether to allow localhost connections',
				type: 'boolean',
			},
		},
	}),
	NeonAuthCreateIntegrationResponse: () => ({
		required: [
			'auth_provider',
			'auth_provider_project_id',
			'pub_client_key',
			'secret_server_key',
			'jwks_url',
			'schema_name',
			'table_name',
		],
		type: 'object',
		properties: {
			auth_provider: { $ref: 'NeonAuthSupportedAuthProvider' },
			auth_provider_project_id: {
				description:
					'Project ID assigned by the auth provider for this integration.',
				type: 'string',
			},
			pub_client_key: {
				description:
					'Publishable SDK key from the auth provider. Populated only for Stack Auth (deprecated); empty for Better Auth.',
				type: 'string',
			},
			secret_server_key: {
				description:
					'Secret server-side SDK key from the auth provider. Populated only for Stack Auth (deprecated); empty for Better Auth. Treat as a credential.',
				type: 'string',
			},
			jwks_url: {
				description: "URL of the provider's JWKS endpoint used to verify JWTs.",
				type: 'string',
			},
			schema_name: {
				description:
					'Postgres schema containing the auth integration tables. Defaults to `neon_auth`.',
				type: 'string',
			},
			table_name: {
				description:
					'Postgres table in the integration schema where synced user records are stored.',
				type: 'string',
			},
			base_url: {
				description:
					'Base URL of the Neon Auth service for this integration. Set as the NEON_AUTH_BASE_URL environment variable in your application.',
				type: 'string',
			},
		},
	}),
	NeonAuthCreateNewUserResponse: () => ({
		required: ['id'],
		type: 'object',
		properties: {
			id: { description: 'ID of newly created user', type: 'string' },
		},
	}),
	NeonAuthDeleteDomainFromRedirectURIWhitelistItem: () => ({
		required: ['domain'],
		type: 'object',
		properties: {
			domain: {
				format: 'uri',
				description: 'URI to remove from the redirect URI whitelist.',
				type: 'string',
			},
		},
	}),
	NeonAuthEmailAndPasswordConfig: () => ({
		required: [
			'enabled',
			'email_verification_method',
			'require_email_verification',
			'auto_sign_in_after_verification',
			'send_verification_email_on_sign_up',
			'send_verification_email_on_sign_in',
			'disable_sign_up',
			'revoke_sessions_on_password_reset',
		],
		type: 'object',
		properties: {
			enabled: {
				description: 'Whether email and password authentication is enabled',
				type: 'boolean',
			},
			email_verification_method: {
				description:
					"Controls how email addresses are verified during sign-up or sign-in. - `link`: sends a verification link to the user's email address - `otp`: sends a one-time password to the user's email address",
				$ref: 'NeonAuthEmailVerificationMethod',
			},
			require_email_verification: {
				description:
					'Whether email verification is required before users can sign in',
				type: 'boolean',
			},
			auto_sign_in_after_verification: {
				description:
					'Whether users are automatically signed in after verifying their email',
				type: 'boolean',
			},
			send_verification_email_on_sign_up: {
				description: 'Whether to send a verification email when users sign up',
				type: 'boolean',
			},
			send_verification_email_on_sign_in: {
				description: 'Whether to send a verification email when users sign in',
				type: 'boolean',
			},
			disable_sign_up: {
				description:
					'Whether to disable new user sign ups. When true, email and password sign-up is rejected, and an email OTP sign-in for an email with no account returns the same response as for a known account but sends no OTP, so the subsequent verification fails with `INVALID_OTP`. Existing users are unaffected.',
				type: 'boolean',
			},
			revoke_sessions_on_password_reset: {
				description:
					"Whether all of a user's sessions are revoked when their password is reset",
				type: 'boolean',
			},
		},
	}),
	NeonAuthEmailServerConfigResponse: () => ({
		type: 'object',
		oneOf: [
			{ $ref: 'StandardEmailServerResponse' },
			{ $ref: 'SharedEmailServer' },
		],
	}),
	NeonAuthEmailVerificationMethod: () => ({
		description:
			'The email verification method to use. - `link`: Sends a verification link via email - `otp`: Sends a one-time password (OTP) via email',
		enum: ['link', 'otp'],
		type: 'string',
	}),
	NeonAuthIntegration: () => ({
		required: [
			'auth_provider',
			'auth_provider_project_id',
			'branch_id',
			'db_name',
			'created_at',
			'owned_by',
			'jwks_url',
		],
		type: 'object',
		properties: {
			auth_provider: { $ref: 'NeonAuthSupportedAuthProvider' },
			auth_provider_project_id: {
				description:
					'Project identifier assigned by the auth provider for this integration.',
				type: 'string',
			},
			branch_id: {
				description:
					'The Neon branch ID. Returned as `id` from `GET /projects/{project_id}/branches`.',
				pattern: '^[a-z0-9-]{1,60}$',
				type: 'string',
			},
			db_name: {
				description: 'Name of the database used by the Neon Auth integration.',
				type: 'string',
			},
			created_at: {
				format: 'date-time',
				description:
					'Timestamp when the Neon Auth integration was created, in RFC 3339 format (UTC).',
				type: 'string',
			},
			owned_by: {
				description:
					'Owner of the auth provider project. `neon` means the project is created and managed by Neon on your behalf. `user` means the project was created in your own auth provider account and is self-managed.',
				$ref: 'NeonAuthProviderProjectOwnedBy',
			},
			transfer_status: {
				description:
					'Ownership transfer state for the auth provider project. `initiated` means a transfer was requested but not completed. `finished` means it completed successfully.',
				$ref: 'NeonAuthProviderProjectTransferStatus',
			},
			jwks_url: {
				description: "URL of the provider's JWKS endpoint used to verify JWTs.",
				type: 'string',
			},
			base_url: {
				description:
					'Base URL of the Neon Auth service endpoint for this integration. Injected into the project environment as `NEON_AUTH_BASE_URL`.',
				type: 'string',
			},
			name: {
				description:
					'Application name shown in auth emails and communications. Defaults to the project name.',
				minLength: 1,
				maxLength: 256,
				type: 'string',
			},
		},
	}),
	NeonAuthLogsExportConfig: () => ({
		required: ['enabled'],
		type: 'object',
		properties: {
			enabled: {
				description:
					'Whether Neon Auth events are exported to Neon Platform logs.',
				type: 'boolean',
			},
		},
	}),
	NeonAuthMagicLinkConfig: () => ({
		required: ['enabled', 'expires_in', 'disable_sign_up'],
		type: 'object',
		properties: {
			enabled: {
				description: 'Whether the magic link plugin is enabled.',
				type: 'boolean',
			},
			expires_in: {
				format: 'int32',
				description: 'Minutes until the magic link expires.',
				minimum: 5,
				maximum: 1440,
				type: 'integer',
			},
			disable_sign_up: {
				description: 'Whether to disable sign-up via magic link.',
				type: 'boolean',
			},
		},
	}),
	NeonAuthOAuthClient: () => ({
		required: [
			'client_id',
			'name',
			'type',
			'redirect_uris',
			'resources',
			'skip_consent',
			'disabled',
		],
		type: 'object',
		properties: {
			client_id: { description: 'The OAuth client ID.', type: 'string' },
			name: { description: 'Display name of the client.', type: 'string' },
			type: { $ref: 'NeonAuthOAuthClientType' },
			redirect_uris: {
				description: 'Redirect URIs the client may use.',
				type: 'array',
				items: { type: 'string' },
			},
			resources: {
				description:
					'Identifiers of the protected resources the client is linked to.',
				type: 'array',
				items: { type: 'string' },
			},
			skip_consent: {
				description:
					'Whether users are not asked for consent when authorizing this client.',
				type: 'boolean',
			},
			disabled: {
				description: 'Whether the client is disabled.',
				type: 'boolean',
			},
			created_at: {
				format: 'date-time',
				description: 'When the client was created.',
				type: 'string',
			},
		},
	}),
	NeonAuthOAuthClientCreated: () => ({
		allOf: [
			{ $ref: 'NeonAuthOAuthClient' },
			{
				type: 'object',
				properties: {
					client_secret: {
						description:
							'The client secret. Returned only for confidential clients and only in this response.',
						type: 'string',
					},
				},
			},
		],
	}),
	NeonAuthOAuthClientSecret: () => ({
		required: ['client_id', 'client_secret'],
		type: 'object',
		properties: {
			client_id: { description: 'The OAuth client ID.', type: 'string' },
			client_secret: {
				description: 'The new client secret. Shown only once.',
				type: 'string',
			},
		},
	}),
	NeonAuthOAuthClientType: () => ({
		description:
			'Confidential clients authenticate with a client secret. Public clients have no secret.',
		enum: ['confidential', 'public'],
		type: 'string',
	}),
	NeonAuthOAuthProviderConfig: () => ({
		required: ['enabled'],
		type: 'object',
		properties: {
			enabled: {
				description: 'Whether the OAuth provider plugin is enabled.',
				type: 'boolean',
			},
			login_page: {
				description:
					'URL of the page that authorization requests redirect to for sign-in.',
				type: 'string',
			},
			consent_page: {
				description:
					'URL of the page that authorization requests redirect to for consent.',
				type: 'string',
			},
			mcp: {
				description: 'MCP resource configuration.',
				$ref: 'NeonAuthOAuthProviderMcp',
			},
			resources: {
				description: 'Protected resources that clients can be linked to.',
				type: 'array',
				items: { $ref: 'NeonAuthOAuthProviderResource' },
			},
		},
	}),
	NeonAuthOAuthProviderMcp: () => ({
		type: 'object',
		properties: {
			resource: {
				description:
					'The MCP server URL that MCP clients (Client ID Metadata Document and dynamically registered) are linked to. Required for either to be accepted.',
				type: 'string',
			},
			dynamic_registration: {
				description:
					'Legacy: whether MCP clients may register themselves via dynamic client registration (RFC 7591). Deprecated in favor of Client ID Metadata Documents (CIMD), which are controlled by `client_id_metadata_documents`. Defaults to false, and takes effect only when an MCP resource is configured; reads report false otherwise. When false, only CIMD clients and clients created through the OAuth clients API can be used, and they can still be linked to the MCP resource.',
				type: 'boolean',
			},
			client_id_metadata_documents: {
				description:
					'Whether MCP clients may identify themselves with an https Client ID Metadata Document (CIMD) URL. Recommended over dynamic registration. When false, new CIMD clients are rejected and existing CIMD clients fail closed.',
				type: 'boolean',
			},
		},
	}),
	NeonAuthOAuthProviderMcpUpdate: () => ({
		required: ['resource'],
		type: 'object',
		properties: {
			resource: {
				description:
					'The MCP server URL that MCP clients (Client ID Metadata Document and dynamically registered) are linked to. Required for either to be accepted.',
				type: 'string',
			},
			dynamic_registration: {
				description:
					'Whether MCP clients may register themselves via dynamic client registration (RFC 7591). When omitted, the stored value is kept.',
				type: 'boolean',
			},
			client_id_metadata_documents: {
				description:
					'Whether MCP clients may identify themselves with an https Client ID Metadata Document (CIMD) URL. When omitted, the stored value is kept.',
				type: 'boolean',
			},
		},
	}),
	NeonAuthOAuthProviderResource: () => ({
		required: ['identifier'],
		type: 'object',
		properties: {
			identifier: {
				description:
					'Absolute URL identifying a protected resource. Issued access tokens carry it as their audience.',
				type: 'string',
			},
		},
	}),
	NeonAuthOauthProvider: () => ({
		required: ['id', 'type'],
		type: 'object',
		properties: {
			id: {
				description: "The OAuth provider's ID.",
				$ref: 'NeonAuthOauthProviderId',
			},
			type: {
				description:
					'OAuth provider key type. `standard` uses your own OAuth credentials. `shared` uses Neon-managed keys intended for development only; they display Neon branding on the OAuth consent screen and must not be used in production.',
				$ref: 'NeonAuthOauthProviderType',
			},
			client_id: {
				description:
					'Public identifier for the OAuth application, issued by the provider when the application is registered.',
				type: 'string',
			},
			client_secret: {
				description:
					'Masked OAuth client secret for the provider. For `apple`, a masked fingerprint of the Sign in with Apple `.p8` private key; the key itself is never returned.',
				type: 'string',
			},
			microsoft_tenant_id: {
				description:
					'Tenant ID of the Microsoft OAuth provider. Present only for the Microsoft OAuth provider when a tenant is configured.',
				type: 'string',
			},
			apple_team_id: {
				description:
					'Apple Developer Team ID. Present only for the Apple OAuth provider.',
				type: 'string',
			},
			apple_key_id: {
				description:
					'Key ID of the Sign in with Apple private key. Present only for the Apple OAuth provider.',
				type: 'string',
			},
		},
	}),
	NeonAuthOauthProviderId: () => ({
		enum: ['google', 'github', 'microsoft', 'vercel', 'apple', 'discord'],
		type: 'string',
	}),
	NeonAuthOauthProviderType: () => ({
		enum: ['standard', 'shared'],
		type: 'string',
	}),
	NeonAuthOrganizationConfig: () => ({
		required: [
			'enabled',
			'organization_limit',
			'membership_limit',
			'creator_role',
			'send_invitation_email',
		],
		type: 'object',
		properties: {
			enabled: {
				description: 'Whether the organization plugin is enabled.',
				type: 'boolean',
			},
			organization_limit: {
				format: 'int32',
				description:
					'Maximum organizations a user can belong to (created or joined). At the limit, the user cannot create or join more.',
				minimum: 1,
				type: 'integer',
			},
			membership_limit: {
				format: 'int32',
				description: 'Maximum number of members per organization.',
				minimum: 1,
				type: 'integer',
			},
			creator_role: {
				description:
					"Role of the organization's creator. `owner`: full control, including deleting the org and transferring ownership. `admin`: manage members and settings only.",
				enum: ['admin', 'owner'],
				type: 'string',
			},
			send_invitation_email: {
				description:
					'Whether to send invitation emails when inviting members to an organization.',
				type: 'boolean',
			},
		},
	}),
	NeonAuthPhoneNumberConfig: () => ({
		required: ['enabled'],
		type: 'object',
		properties: {
			enabled: {
				description: 'Whether the phone number plugin is enabled.',
				type: 'boolean',
			},
			otp_expires_in: {
				description: 'Time in seconds before the OTP expires',
				minimum: 60,
				maximum: 600,
				type: 'integer',
			},
		},
	}),
	NeonAuthPluginConfigs: () => ({
		description: 'Aggregated plugin configurations for Neon Auth',
		type: 'object',
		properties: {
			organization: {
				description:
					'Configuration for the Neon Auth organization plugin, which enables user organizations within the authentication system. This is distinct from a Neon platform organization.',
				$ref: 'NeonAuthOrganizationConfig',
			},
			magic_link: {
				description:
					'Configuration for passwordless magic-link email authentication.',
				$ref: 'NeonAuthMagicLinkConfig',
			},
			phone_number: {
				description:
					'Configuration for the phone number authentication plugin.',
				$ref: 'NeonAuthPhoneNumberConfig',
			},
			oauth_provider: {
				description:
					'Configuration for the OAuth provider plugin, which lets Neon Auth act as an OAuth authorization server for your own clients.',
				$ref: 'NeonAuthOAuthProviderConfig',
			},
			email_provider: {
				description:
					'Email server configuration used to send authentication emails.',
				$ref: 'NeonAuthEmailServerConfigResponse',
			},
			email_and_password: {
				description: 'Configuration for email and password authentication.',
				$ref: 'NeonAuthEmailAndPasswordConfig',
			},
			oauth_providers: {
				description:
					'OAuth provider configurations enabled for this auth setup.',
				type: 'array',
				items: { $ref: 'NeonAuthOauthProvider' },
			},
			allow_localhost: {
				description:
					'Permits authentication requests from localhost origins when true. Intended for local development; disable in production environments.',
				type: 'boolean',
			},
			logs_export: {
				description:
					'Whether Neon Auth events for the branch are exported to Neon Platform logs.',
				$ref: 'NeonAuthLogsExportConfig',
			},
		},
	}),
	NeonAuthProviderProjectOwnedBy: () => ({
		enum: ['user', 'neon'],
		type: 'string',
	}),
	NeonAuthProviderProjectTransferStatus: () => ({
		enum: ['initiated', 'finished'],
		type: 'string',
	}),
	NeonAuthRedirectURIWhitelistDomain: () => ({
		required: ['domain', 'auth_provider'],
		type: 'object',
		properties: {
			domain: {
				description: 'Allowed redirect URI domain for the auth provider.',
				type: 'string',
			},
			auth_provider: { $ref: 'NeonAuthSupportedAuthProvider' },
		},
	}),
	NeonAuthRedirectURIWhitelistResponse: () => ({
		required: ['domains'],
		type: 'object',
		properties: {
			domains: {
				description:
					'Domains permitted as redirect URI targets in the whitelist.',
				type: 'array',
				items: { $ref: 'NeonAuthRedirectURIWhitelistDomain' },
			},
		},
	}),
	NeonAuthSupportedAuthProvider: () => ({
		description:
			'Authentication provider integrated with this Neon Auth configuration. `better_auth` integrates with Better Auth (the current, recommended provider). `stack` integrates with Stack Auth (deprecated). `mock` is a simulated provider for local development and testing only.',
		enum: ['mock', 'stack', 'better_auth'],
		type: 'string',
	}),
	NeonAuthTransferAuthProviderProjectResponse: () => ({
		required: ['url'],
		type: 'object',
		properties: {
			url: {
				description: 'URL for completing the process of ownership transfer',
				type: 'string',
			},
		},
	}),
	NeonAuthWebhookConfig: () => ({
		description:
			'Webhook configuration for Neon Auth. Each delivery is an HTTPS POST carrying the headers `Neon-Better-Auth-Signature`, `Neon-Better-Auth-Signature-Kid`, `Neon-Better-Auth-Timestamp`, `Neon-Better-Auth-Event-Type`, `Neon-Better-Auth-Event-Id` and `Neon-Better-Auth-Delivery-Attempt`. The `X-Neon-*` headers (`X-Neon-Signature`, `X-Neon-Signature-Kid`, and so on) carry identical values and are deprecated.',
		required: ['enabled'],
		type: 'object',
		properties: {
			enabled: {
				description: 'Whether the webhook is active.',
				type: 'boolean',
			},
			webhook_url: {
				description:
					'Destination URL that receives webhook event payloads. Must use `https://` and a public hostname: `localhost`, IP-address literals, hostnames that resolve to private or link-local addresses, URLs with embedded credentials, and Neon-hosted domains are rejected. The one exception under the Neon domains is a Neon Functions invocation URL (`https://br-<branch_id>-<slug>.compute.c-<N>.<region>.aws.neon.tech/...`), which is accepted.',
				type: 'string',
			},
			enabled_events: {
				description:
					'Event types that trigger this webhook. Covers user lifecycle, email/OTP delivery, organization invitations, and phone verification events; see the enum for exact values. `send.otp` fires whenever an email OTP is sent and, when the phone number plugin is enabled, whenever a phone OTP is sent (`delivery_preference: "sms"`).',
				type: 'array',
				items: {
					enum: [
						'user.before_create',
						'user.created',
						'send.otp',
						'send.magic_link',
						'organization.invitation.created',
						'organization.invitation.accepted',
						'phone_number.verified',
					],
					type: 'string',
				},
			},
			timeout_seconds: {
				description:
					'Maximum time, in seconds, to wait for a response from the webhook endpoint.',
				minimum: 1,
				maximum: 10,
				type: 'integer',
			},
		},
	}),
	NeonFunction: () => ({
		required: ['id', 'slug', 'name', 'invocation_url', 'created_at'],
		type: 'object',
		properties: {
			id: {
				description: 'Opaque, stable function identifier.',
				type: 'string',
			},
			slug: {
				description:
					"Branch-unique, lowercase DNS-label. Forms the invocation URL's host together with the branch id. Immutable.",
				type: 'string',
			},
			name: { description: 'Free-form display name.', type: 'string' },
			invocation_url: {
				description:
					'URL at which the function is invoked. The host carries `<branch_id>-<slug>` as its first DNS label under a Neon-managed functions domain, and the URL ends with a trailing slash so paths concatenate onto it. Empty string when the function has no servable invoke host (e.g. a deployment without an invocation front-door).',
				type: 'string',
			},
			current_deployment: {
				description:
					'The most recent deployment, regardless of build status. It may still be building or it may have failed. Omitted until the first deployment is created.',
				allOf: [{ $ref: 'NeonFunctionDeployment' }],
			},
			active_deployment: {
				description:
					'The most recent deployment whose build completed successfully. This is the deployment that serves invocations. Omitted until a deployment succeeds.',
				allOf: [{ $ref: 'NeonFunctionDeployment' }],
			},
			created_at: { type: 'string' },
		},
	}),
	NeonFunctionDeployment: () => ({
		required: ['id', 'status', 'memory_mib', 'runtime', 'created_at'],
		type: 'object',
		properties: {
			id: {
				format: 'int32',
				description:
					'The deployment id, which is the platform version number (monotonic per function).',
				type: 'integer',
			},
			status: {
				description: 'Build lifecycle status of the deployment.',
				enum: ['pending', 'building', 'completed', 'failed'],
				type: 'string',
			},
			memory_mib: { format: 'int32', type: 'integer' },
			concurrency: {
				format: 'int32',
				description:
					"The ceiling set for this deployment, the most WebSocket connections one instance holds at once. Absent means Neon's default applies.",
				type: 'integer',
			},
			runtime: { type: 'string' },
			created_at: { type: 'string' },
			environment: {
				description:
					"The NAMES of ALL the deployment's environment variables, secrets and config alike, sorted. Omitted when there are none. `secrets` and `config` split the same names by class.",
				type: 'array',
				items: { type: 'string' },
			},
			secrets: {
				description:
					"The NAMES of the deployment's secret variables, sorted. Omitted when there are none. Secret values are encrypted at rest and are never returned — they are write-only. To change a value, deploy the variable with the new value in `environment`; to remove it, deploy it with an empty value in `environment`. A secret can never become config.",
				type: 'array',
				items: { type: 'string' },
			},
			config: {
				description:
					"The deployment's config variables, name to value. Omitted when there are none. Config values are encrypted at rest but are returned here. To change one, deploy it in `config`; to remove it, deploy it with an empty value in `config`; to make it a secret, deploy it with a value in `environment`.",
				additionalProperties: { type: 'string' },
				type: 'object',
			},
			error: {
				description:
					'Human-readable reason the deployment build failed. Present only when `status` is `failed`.',
				type: 'string',
			},
		},
	}),
	NeonFunctionDeploymentResponse: () => ({
		required: ['deployment'],
		type: 'object',
		properties: { deployment: { $ref: 'NeonFunctionDeployment' } },
	}),
	NeonFunctionResponse: () => ({
		required: ['function'],
		type: 'object',
		properties: { function: { $ref: 'NeonFunction' } },
	}),
	NeonFunctionsListResponse: () => ({
		required: ['functions'],
		type: 'object',
		properties: {
			functions: { type: 'array', items: { $ref: 'NeonFunction' } },
		},
	}),
	Operation: () => ({
		description:
			'An asynchronous action Neon performs on your resources (for example, starting a compute or creating a branch). Fields such as `action`, `status`, and `total_duration_ms` describe the operation and its progress.',
		required: [
			'id',
			'project_id',
			'action',
			'status',
			'failures_count',
			'created_at',
			'updated_at',
			'total_duration_ms',
		],
		type: 'object',
		properties: {
			id: { format: 'uuid', description: 'The operation ID', type: 'string' },
			project_id: {
				description: 'The ID of the project this operation ran on.',
				pattern: '^[a-z0-9-]{1,60}$',
				type: 'string',
			},
			branch_id: {
				description: 'The ID of the branch this operation ran on.',
				pattern: '^[a-z0-9-]{1,60}$',
				type: 'string',
			},
			endpoint_id: {
				description: 'The ID of the compute endpoint this operation ran on.',
				pattern: '^[a-z0-9-]{1,60}$',
				type: 'string',
			},
			action: { $ref: 'OperationAction' },
			status: {
				description:
					'Current lifecycle state of the operation. On `failed`, see `failures_count` and `retry_at` for retry detail.',
				$ref: 'OperationStatus',
			},
			error: {
				description:
					'Human-readable message describing why the operation failed.',
				type: 'string',
			},
			failures_count: {
				format: 'int32',
				description: 'The number of times the operation failed',
				type: 'integer',
			},
			retry_at: {
				format: 'date-time',
				description:
					'A timestamp indicating when the operation was last retried',
				type: 'string',
			},
			created_at: {
				format: 'date-time',
				description: 'A timestamp indicating when the operation was created',
				type: 'string',
			},
			updated_at: {
				format: 'date-time',
				description:
					'A timestamp indicating when the operation status was last updated',
				type: 'string',
			},
			total_duration_ms: {
				format: 'int32',
				description: 'The total duration of the operation in milliseconds',
				type: 'integer',
			},
		},
	}),
	OperationAction: () => ({
		description: 'The action performed by the operation',
		enum: [
			'create_compute',
			'create_timeline',
			'start_compute',
			'suspend_compute',
			'apply_config',
			'check_availability',
			'delete_timeline',
			'create_branch',
			'import_data',
			'tenant_ignore',
			'tenant_attach',
			'tenant_detach',
			'tenant_detach_safekeepers',
			'tenant_attach_safekeepers',
			'tenant_reattach',
			'replace_safekeeper',
			'disable_maintenance',
			'apply_storage_config',
			'prepare_secondary_pageserver',
			'switch_pageserver',
			'detach_parent_branch',
			'timeline_archive',
			'timeline_unarchive',
			'start_reserved_compute',
			'sync_dbs_and_roles_from_compute',
			'apply_schema_from_branch',
			'timeline_mark_invisible',
			'timeline_update_protected_config',
			'prewarm_replica',
			'promote_replica',
			'set_storage_non_dirty',
			'swap_binding_id',
			'finalize_migration',
			'mark_migration_prepared',
			'update_catalog',
			'epc_sync',
			'epc_endpoint_intent',
		],
		type: 'string',
	}),
	OperationResponse: () => ({
		required: ['operation'],
		type: 'object',
		properties: { operation: { $ref: 'Operation' } },
	}),
	OperationStatus: () => ({
		description:
			'Lifecycle state of the operation. `scheduling`: queued, not yet started. `running`: actively executing. `finished`: completed successfully. `failed`: ended with a failure. `error`: ended with a terminal error. `cancelling`: cancellation requested but not yet complete. `cancelled`: stopped before completion. `skipped`: bypassed without executing.',
		enum: [
			'scheduling',
			'running',
			'finished',
			'failed',
			'error',
			'cancelling',
			'cancelled',
			'skipped',
		],
		type: 'string',
	}),
	OperationsResponse: () => ({
		required: ['operations'],
		type: 'object',
		properties: { operations: { type: 'array', items: { $ref: 'Operation' } } },
	}),
	OrgApiKeyCreateResponse: () => ({
		allOf: [
			{ $ref: 'ApiKeyCreateResponse' },
			{
				type: 'object',
				properties: {
					project_id: {
						description: 'If set, the API key can access only this project',
						pattern: '^[a-z0-9-]{1,60}$',
						type: 'string',
					},
				},
			},
		],
	}),
	OrgApiKeyRevokeResponse: () => ({
		allOf: [
			{ $ref: 'ApiKeyRevokeResponse' },
			{
				type: 'object',
				properties: {
					project_id: {
						description: 'If set, the API key can access only this project',
						pattern: '^[a-z0-9-]{1,60}$',
						type: 'string',
					},
				},
			},
		],
	}),
	OrgApiKeysListResponseItem: () => ({
		allOf: [
			{ $ref: 'ApiKeysListResponseItem' },
			{
				type: 'object',
				properties: {
					project_id: {
						description: 'If set, the API key can access only this project',
						pattern: '^[a-z0-9-]{1,60}$',
						type: 'string',
					},
				},
			},
		],
	}),
	Organization: () => ({
		required: [
			'id',
			'name',
			'handle',
			'plan',
			'created_at',
			'updated_at',
			'managed_by',
		],
		type: 'object',
		properties: {
			id: {
				description:
					'The Neon organization ID. Use as the `org_id` path parameter in other endpoints.',
				pattern: '^[a-z0-9-]{1,60}$',
				type: 'string',
			},
			name: {
				description: 'Human-readable display name of the organization.',
				type: 'string',
			},
			handle: {
				description:
					'URL-safe identifier for the organization, used in API paths. Distinct from the display name.',
				type: 'string',
			},
			plan: {
				description:
					'Billing plan for the organization, for example `free`, `launch`, or `scale`.',
				type: 'string',
			},
			created_at: {
				format: 'date-time',
				description: 'A timestamp indicting when the organization was created',
				type: 'string',
			},
			managed_by: {
				description:
					"Organizations created via the Console or the API are managed by `console`. Organizations created by other methods can't be deleted via the Console or the API.",
				type: 'string',
			},
			updated_at: {
				format: 'date-time',
				description: 'A timestamp indicating when the organization was updated',
				type: 'string',
			},
			allow_hipaa_projects: {
				description: 'If true, allow account to mark projects as HIPAA',
				type: 'boolean',
			},
			require_mfa: {
				description:
					'If true, all members must have MFA enabled to access this organization',
				type: 'boolean',
			},
			sso_enforcement_grace_until: {
				format: 'date-time',
				nullable: true,
				description:
					"When this organization's SSO enforcement grace period ends, if enforcement was recently enabled. Present only while the grace window is still open — sessions established before enforcement keep working until then. Lets members see the deadline for signing in through the organization's identity provider before enforcement applies to them. Omitted for browser sessions that already satisfy the organization's SSO requirements. An absent value does not mean that SSO enforcement is disabled.",
				type: 'string',
			},
		},
	}),
	OrganizationInvitationsResponse: () => ({
		required: ['invitations'],
		type: 'object',
		properties: {
			invitations: {
				description: 'List of pending invitations for the organization.',
				type: 'array',
				items: { $ref: 'Invitation' },
			},
		},
	}),
	OrganizationInviteCreateRequest: () => ({
		required: ['email', 'role'],
		type: 'object',
		properties: {
			email: {
				format: 'email',
				description:
					'Email address of the person to invite to the organization.',
				minLength: 1,
				maxLength: 256,
				type: 'string',
			},
			role: { $ref: 'MemberRole' },
		},
	}),
	OrganizationMembersResponse: () => ({
		required: ['members'],
		type: 'object',
		properties: {
			members: {
				description:
					"Members of the organization, each combining membership details (role, status) with the associated user's identity.",
				type: 'array',
				items: { $ref: 'MemberWithUser' },
			},
		},
	}),
	OrganizationsResponse: () => ({
		required: ['organizations'],
		type: 'object',
		properties: {
			organizations: {
				description:
					'Organizations returned by the request. Each includes `id`, `name`, `handle`, and `plan`.',
				type: 'array',
				items: { $ref: 'Organization' },
			},
		},
	}),
	Pagination: () => ({
		description:
			"Cursor-based pagination. The `cursor` value reflects the endpoint's sort field (for example, an ID or timestamp), so pass it back unchanged.",
		required: ['cursor'],
		type: 'object',
		properties: {
			cursor: {
				description:
					'Cursor marking the last item in this response. Pass it unchanged as the `cursor` query parameter to fetch the next page.',
				minLength: 1,
				type: 'string',
			},
		},
	}),
	PaginationResponse: () => ({
		type: 'object',
		properties: { pagination: { $ref: 'Pagination' } },
	}),
	PaymentSource: () => ({
		required: ['type'],
		type: 'object',
		properties: {
			type: {
				description: 'Type of payment source. E.g. "card".',
				type: 'string',
			},
			card: {
				description: 'Bank card details for this payment source.',
				$ref: 'PaymentSourceBankCard',
			},
		},
	}),
	PaymentSourceBankCard: () => ({
		required: ['last4'],
		type: 'object',
		properties: {
			last4: { description: 'Last 4 digits of the card.', type: 'string' },
			brand: {
				description:
					'Card network reported by the payment processor. Set to `unknown` when the network cannot be determined.',
				enum: [
					'amex',
					'diners',
					'discover',
					'jcb',
					'mastercard',
					'unionpay',
					'unknown',
					'visa',
				],
				type: 'string',
			},
			exp_month: {
				format: 'int64',
				description: 'Credit card expiration month',
				type: 'integer',
			},
			exp_year: {
				format: 'int64',
				description: 'Credit card expiration year',
				type: 'integer',
			},
		},
	}),
	PgSettingsData: () => ({
		description: 'A raw representation of Postgres settings',
		additionalProperties: { type: 'string' },
		type: 'object',
	}),
	PgVersion: () => ({
		description:
			'The major Postgres version number. Supported versions are `14`, `15`, `16`, `17`, and `18`. `19` is rolling out and is accepted only in regions where it is enabled; requesting it elsewhere returns an error.',
		minimum: 14,
		maximum: 19,
		type: 'integer',
	}),
	PlanDetails: () => ({
		required: ['name'],
		type: 'object',
		properties: {
			name: {
				description: 'Plan name, for example `free`, `launch`, or `scale`.',
				type: 'string',
			},
			version: {
				description:
					'Version of the plan, expressed as `major` and `minor` components.',
				$ref: 'PlanVersion',
			},
		},
	}),
	PlanVersion: () => ({
		required: ['major', 'minor'],
		type: 'object',
		properties: { major: { type: 'integer' }, minor: { type: 'integer' } },
	}),
	PreloadLibraries: () => ({
		description:
			"The shared libraries to preload into the project's compute instances.",
		type: 'object',
		properties: {
			use_defaults: {
				description:
					"When true, the project's preload libraries include the platform default set in addition to any libraries listed in `enabled_libraries`.",
				type: 'boolean',
			},
			enabled_libraries: {
				description:
					'Names of shared preload libraries to enable for the project.',
				type: 'array',
				items: { type: 'string' },
			},
		},
	}),
	PresignResponse: () => ({
		required: ['url', 'method', 'headers', 'expires_at'],
		type: 'object',
		properties: {
			url: {
				description:
					'The presigned URL. Transfer the object bytes by issuing `method url` with the returned `headers`.',
				type: 'string',
			},
			method: {
				description:
					'The HTTP method to use against `url`: `PUT` for an upload, `GET` for a download.',
				type: 'string',
			},
			headers: {
				description:
					'Headers the caller MUST send verbatim on the request (e.g. `Content-Type` when it was signed on an upload). May be empty.',
				additionalProperties: { type: 'string' },
				type: 'object',
			},
			expires_at: {
				format: 'date-time',
				description: 'When the presigned URL stops being valid.',
				type: 'string',
			},
		},
	}),
	Project: () => ({
		required: [
			'consumption_period_end',
			'consumption_period_start',
			'active_time_seconds',
			'compute_time_seconds',
			'written_data_bytes',
			'data_transfer_bytes',
			'id',
			'platform_id',
			'region_id',
			'name',
			'pg_version',
			'proxy_host',
			'branch_logical_size_limit',
			'branch_logical_size_limit_bytes',
			'store_passwords',
			'provisioner',
			'creation_source',
			'history_retention_seconds',
			'created_at',
			'updated_at',
			'owner_id',
		],
		type: 'object',
		properties: {
			data_transfer_bytes: {
				format: 'int64',
				description:
					'Bytes. Egress traffic from the Neon cloud to the client for given project over the billing period. Includes deleted endpoints. The value has some lag. The value is reset at the beginning of each billing period. Not intended for billing or metering. For billing, use `/consumption_history/v2/projects`.',
				minimum: 0,
				type: 'integer',
			},
			written_data_bytes: {
				format: 'int64',
				description:
					'Bytes. Amount of WAL that travelled through Postgres storage for given project across all branches. The value has some lag. The value is reset at the beginning of each billing period. Not intended for billing or metering. For billing, use `/consumption_history/v2/projects`.',
				minimum: 0,
				type: 'integer',
			},
			compute_time_seconds: {
				format: 'int64',
				description:
					"Seconds. The number of CPU seconds used by the project's compute endpoints, including compute endpoints that have been deleted. The value has some lag. The value is reset at the beginning of each billing period. Examples: 1. An endpoint that uses 1 CPU for 1 second is equal to `compute_time=1`. 2. An endpoint that uses 2 CPUs simultaneously for 1 second is equal to `compute_time=2`. Not intended for billing or metering. For billing, use `/consumption_history/v2/projects`.",
				minimum: 0,
				type: 'integer',
			},
			active_time_seconds: {
				format: 'int64',
				description:
					'Seconds. Control plane observed endpoints of this project being active this amount of wall-clock time. The value has some lag. The value is reset at the beginning of each billing period. Not intended for billing or metering. For billing, use `/consumption_history/v2/projects`.',
				minimum: 0,
				type: 'integer',
			},
			id: {
				description:
					'The Neon project ID. Use as the `project_id` path parameter in other endpoints.',
				pattern: '^[a-z0-9-]{1,60}$',
				type: 'string',
			},
			platform_id: {
				description:
					'The cloud platform identifier. Currently, only AWS is supported, for which the identifier is `aws`.',
				type: 'string',
			},
			region_id: {
				description:
					"Cloud region where the resource's Postgres compute and storage reside (for example, `aws-us-east-1`). Valid values are returned by `GET /regions`.",
				type: 'string',
			},
			name: { description: 'The project name', type: 'string' },
			provisioner: {
				description:
					'Compute provisioner. `k8s-neonvm` (default) supports Autoscaling; `k8s-pod` is fixed-size compute. Also `docker` and `serverless-platform`.',
				$ref: 'Provisioner',
			},
			default_endpoint_settings: { $ref: 'DefaultEndpointSettings' },
			settings: {
				description:
					'Project-level settings, for example `quota`, `allowed_ips`, `enable_logical_replication`, and `maintenance_window`.',
				$ref: 'ProjectSettingsData',
			},
			pg_version: { $ref: 'PgVersion' },
			proxy_host: {
				description:
					'The proxy host for the project. This value combines the `region_id`, the `platform_id`, and the Neon domain (`neon.tech`).',
				type: 'string',
			},
			branch_logical_size_limit: {
				format: 'int64',
				description:
					'The logical size limit for a branch. The value is in MiB.',
				type: 'integer',
			},
			branch_logical_size_limit_bytes: {
				format: 'int64',
				description: 'The logical size limit for a branch. The value is in B.',
				type: 'integer',
			},
			store_passwords: {
				description:
					'Whether or not passwords are stored for roles in the Neon project. Storing passwords facilitates access to Neon features that require authorization.',
				type: 'boolean',
			},
			maintenance_starts_at: {
				format: 'date-time',
				description:
					'A timestamp indicating when project maintenance begins. If set, the project is placed into maintenance mode at this time.',
				type: 'string',
			},
			creation_source: {
				description: 'The project creation source',
				type: 'string',
			},
			history_retention_seconds: {
				format: 'int32',
				description:
					'The number of seconds to retain the shared history for all branches in this project.',
				type: 'integer',
			},
			created_at: {
				format: 'date-time',
				description: 'A timestamp indicating when the project was created',
				type: 'string',
			},
			updated_at: {
				format: 'date-time',
				description: 'A timestamp indicating when the project was last updated',
				type: 'string',
			},
			consumption_period_start: {
				format: 'date-time',
				description:
					'A date-time indicating when Neon Cloud started measuring consumption for current consumption period.',
				type: 'string',
			},
			consumption_period_end: {
				format: 'date-time',
				description:
					'A date-time indicating when Neon Cloud plans to stop measuring consumption for current consumption period.',
				type: 'string',
			},
			owner_id: {
				description: 'ID of the organization that owns the project.',
				type: 'string',
			},
			owner: {
				description:
					"Ownership details for the project, including the owner's name and email.",
				$ref: 'ProjectOwnerData',
			},
			compute_last_active_at: {
				format: 'date-time',
				description:
					'The most recent time when any endpoint of this project was active. Omitted when observed no activity for endpoints of this project.',
				type: 'string',
			},
			org_id: {
				description:
					'The Neon organization ID. Returned as `id` from `GET /users/me/organizations`.',
				pattern: '^[a-z0-9-]{1,60}$',
				type: 'string',
			},
			maintenance_scheduled_for: {
				format: 'date-time',
				description:
					'A timestamp indicating when project update begins. If set, computes might experience a brief restart around this time.',
				type: 'string',
			},
			hipaa_enabled_at: {
				format: 'date-time',
				description:
					'A timestamp indicating when HIPAA was enabled for this project',
				type: 'string',
			},
			effective_project_permission: {
				nullable: true,
				type: 'string',
				allOf: [{ $ref: 'ProjectPermissionLevel' }],
			},
		},
	}),
	ProjectAuditLogLevel: () => ({
		enum: ['base', 'extended', 'full'],
		type: 'string',
	}),
	ProjectBranchLogDuration: () => ({
		description:
			'A length of time as a count and a unit, for example `30m`, `6h`, or `7d`. Valid units are `ms`, `s`, `m`, `h`, and `d`.',
		pattern: '^[0-9]{1,6}(ms|s|m|h|d)$',
		type: 'string',
	}),
	ProjectBranchLogFieldValuesResponse: () => ({
		required: ['values', 'is_truncated'],
		type: 'object',
		properties: {
			values: { type: 'array', items: { type: 'string' } },
			is_truncated: {
				description:
					"True when more distinct values exist than were returned, because either the requested `limit` or the server's own scan cap was reached. A caller that filters on a partial list is choosing from an arbitrary subset, so narrow `since` or `source` and ask again when this is `true`.",
				type: 'boolean',
			},
		},
	}),
	ProjectBranchLogFieldsResponse: () => ({
		required: ['fields'],
		type: 'object',
		properties: {
			fields: {
				description:
					'The low-cardinality stream-label names currently returned for value discovery include `service_name`, `severity_text`, `scope_name`, and `entity_type`. Read this array to discover names available for value lookup; it does not enumerate every stored log attribute.',
				type: 'array',
				items: { type: 'string' },
			},
		},
	}),
	ProjectBranchLogRecord: () => ({
		required: ['timestamp', 'message', 'attributes'],
		type: 'object',
		properties: {
			timestamp: {
				format: 'date-time',
				description: 'The OpenTelemetry record timestamp in UTC.',
				type: 'string',
			},
			message: {
				description:
					'The OpenTelemetry log body rendered as text. A body that is already a string is returned verbatim. Any other OpenTelemetry `AnyValue` body — notably the structured key/value body that `storage` records always carry — is rendered as compact JSON with its keys sorted alphabetically, for example `{"bytes":1024,"operation":"GET","object_key":"a/b.png"}`.',
				type: 'string',
			},
			source: { $ref: 'ProjectBranchLogSource' },
			entity_id: {
				description:
					'The Neon identifier of the service instance that emitted the record.',
				type: 'string',
			},
			service_name: {
				description: 'The OpenTelemetry `service.name` resource attribute.',
				type: 'string',
			},
			scope_name: {
				description: 'The OpenTelemetry instrumentation scope name.',
				type: 'string',
			},
			severity_number: {
				description:
					'The numeric OpenTelemetry severity, when valid and available from the backend.',
				minimum: 0,
				maximum: 24,
				type: 'integer',
			},
			severity_text: {
				description: 'The original OpenTelemetry severity text.',
				type: 'string',
			},
			trace_id: {
				description:
					'The OpenTelemetry trace ID, when the record belongs to a trace.',
				type: 'string',
			},
			span_id: {
				description:
					'The OpenTelemetry span ID, when the record belongs to a span.',
				type: 'string',
			},
			attributes: {
				description:
					'Original OpenTelemetry log and resource attributes when available from the backend, preserving their keys and JSON types. Empty when no attributes are available.',
				additionalProperties: true,
				type: 'object',
			},
		},
	}),
	ProjectBranchLogSeverity: () => ({
		description:
			'An OpenTelemetry severity level. A minimum severity includes every higher level in this order: `trace`, `debug`, `info`, `warn`, `error`, `fatal`.',
		enum: ['trace', 'debug', 'info', 'warn', 'error', 'fatal'],
		type: 'string',
	}),
	ProjectBranchLogSource: () => ({
		description: 'The Neon service that emitted the log record.',
		enum: ['function', 'storage', 'pg_endpoint', 'neon_auth', 'ai_gateway'],
		type: 'string',
	}),
	ProjectBranchLogsQueryResponse: () => ({
		description:
			'A response contains at most 2,000 records. Each read used to construct a page has a 10 MiB encoded-response limit and a 1 MiB aggregate limit on serialized original attributes, including records fetched to determine the page boundary and cursor. Every page request, including a request with `cursor`, starts by reading records for that page. If this first read exceeds a budget, the request returns HTTP 400 with `response_too_large`.',
		required: ['logs', 'is_truncated'],
		type: 'object',
		properties: {
			logs: { type: 'array', items: { $ref: 'ProjectBranchLogRecord' } },
			next_cursor: {
				description:
					'Pagination cursor to pass as `cursor` on the next request when safe continuation is possible. It can be absent even when `is_truncated` is true, including when a timestamp group exceeds a read budget. Without a cursor, that query cannot resume the remaining group.',
				type: 'string',
			},
			is_truncated: {
				description:
					'True when more records may remain; a continuation request can be empty. This does not guarantee resumability: `next_cursor` can be absent when a timestamp group cannot fit within a read budget.',
				type: 'boolean',
			},
		},
	}),
	ProjectJWKSResponse: () => ({
		description: 'The list of configured JWKS definitions for a project',
		required: ['jwks'],
		type: 'object',
		properties: {
			jwks: {
				description: 'JWKS configurations associated with the project.',
				type: 'array',
				items: { $ref: 'JWKS' },
			},
		},
	}),
	ProjectListItem: () => ({
		description:
			'Essential data about the project. Full data is available at `GET /projects/{project_id}`.',
		required: [
			'active_time',
			'id',
			'platform_id',
			'region_id',
			'name',
			'pg_version',
			'proxy_host',
			'branch_logical_size_limit',
			'branch_logical_size_limit_bytes',
			'provisioner',
			'store_passwords',
			'creation_source',
			'created_at',
			'updated_at',
			'owner_id',
		],
		type: 'object',
		properties: {
			id: {
				description:
					'The Neon project ID. Use as the `project_id` path parameter in other endpoints.',
				pattern: '^[a-z0-9-]{1,60}$',
				type: 'string',
			},
			platform_id: {
				description:
					'The cloud platform identifier. Currently, only AWS is supported, for which the identifier is `aws`.',
				type: 'string',
			},
			region_id: {
				description:
					"Cloud region where the project's Postgres compute and storage reside (for example, `aws-us-east-2`). Valid values are returned by `GET /regions`.",
				type: 'string',
			},
			name: { description: 'The project name', type: 'string' },
			provisioner: {
				description:
					'Compute provisioner. `k8s-neonvm` (default) supports Autoscaling; `k8s-pod` is fixed-size compute. Also `docker` and `serverless-platform`.',
				$ref: 'Provisioner',
			},
			default_endpoint_settings: { $ref: 'DefaultEndpointSettings' },
			settings: {
				description:
					'Project-level settings, for example `quota`, `allowed_ips`, `enable_logical_replication`, and `maintenance_window`.',
				$ref: 'ProjectSettingsData',
			},
			pg_version: { $ref: 'PgVersion' },
			proxy_host: {
				description:
					'The proxy host for the project. This value combines the `region_id`, the `platform_id`, and the Neon domain (`neon.tech`).',
				type: 'string',
			},
			branch_logical_size_limit: {
				format: 'int64',
				description:
					'The logical size limit for a branch. The value is in MiB.',
				type: 'integer',
			},
			branch_logical_size_limit_bytes: {
				format: 'int64',
				description: 'The logical size limit for a branch. The value is in B.',
				type: 'integer',
			},
			store_passwords: {
				description:
					'Whether or not passwords are stored for roles in the Neon project. Storing passwords facilitates access to Neon features that require authorization.',
				type: 'boolean',
			},
			active_time: {
				format: 'int64',
				description:
					'Control plane observed endpoints of this project being active this amount of wall-clock time. Not intended for billing or metering. For billing, use `/consumption_history/v2/projects`.',
				minimum: 0,
				type: 'integer',
			},
			maintenance_starts_at: {
				format: 'date-time',
				description:
					'A timestamp indicating when project maintenance begins. If set, the project is placed into maintenance mode at this time.',
				type: 'string',
			},
			creation_source: {
				description: 'The project creation source',
				type: 'string',
			},
			created_at: {
				format: 'date-time',
				description: 'A timestamp indicating when the project was created',
				type: 'string',
			},
			updated_at: {
				format: 'date-time',
				description: 'A timestamp indicating when the project was last updated',
				type: 'string',
			},
			owner_id: {
				description: 'ID of the organization that owns the project.',
				type: 'string',
			},
			compute_last_active_at: {
				format: 'date-time',
				description:
					'The most recent time when any endpoint of this project was active. Omitted when observed no activity for endpoints of this project.',
				type: 'string',
			},
			org_id: {
				description:
					"ID of the organization that owns the project. Project permissions are granted to organization members as configured by the organization's admins, independent of which member created the project.",
				pattern: '^[a-z0-9-]{1,60}$',
				type: 'string',
			},
			org_name: {
				description: 'Name of the organization that owns the project.',
				type: 'string',
			},
			history_retention_seconds: {
				format: 'int32',
				description:
					'The number of seconds to retain the shared history for all branches in this project.',
				type: 'integer',
			},
			hipaa_enabled_at: {
				format: 'date-time',
				description:
					'A timestamp indicating when HIPAA was enabled for this project',
				type: 'string',
			},
			deleted_at: {
				format: 'date-time',
				description: 'A timestamp indicating when the project was deleted',
				type: 'string',
			},
			recoverable_until: {
				format: 'date-time',
				description:
					'A timestamp indicating the project will be recoverable until this date and time.',
				type: 'string',
			},
			effective_project_permission: {
				nullable: true,
				type: 'string',
				allOf: [{ $ref: 'ProjectPermissionLevel' }],
			},
		},
	}),
	ProjectMember: () => ({
		required: ['member_id', 'user_id', 'org_role'],
		type: 'object',
		properties: {
			member_id: {
				format: 'uuid',
				description: 'The organization member ID.',
				type: 'string',
			},
			user_id: {
				format: 'uuid',
				description: 'The user ID for the organization member.',
				type: 'string',
			},
			email: {
				format: 'email',
				description:
					'Email address of the user who has been granted access to the project.',
				minLength: 1,
				maxLength: 256,
				type: 'string',
			},
			name: { description: "The user's display name.", type: 'string' },
			org_role: { $ref: 'ProjectMemberOrgRole' },
			project_role: { $ref: 'ProjectRole' },
			org_default_project_permission: { $ref: 'ProjectPermissionLevel' },
			explicit_project_permission: { $ref: 'ProjectPermissionLevel' },
			effective_project_permission: { $ref: 'ProjectPermissionLevel' },
			grant_source: { $ref: 'ProjectMemberGrantSource' },
		},
	}),
	ProjectMemberGrantSource: () => ({
		description: "How a member's project access is granted.",
		enum: ['explicit', 'org_role_default', 'org_admin_override', 'unassigned'],
		type: 'string',
	}),
	ProjectMemberOrgRole: () => ({
		description:
			'Organization-level role used by project member role management.',
		enum: ['admin', 'member', 'editor', 'viewer', 'collaborator'],
		type: 'string',
	}),
	ProjectMemberRoleResponse: () => ({
		required: ['project_id', 'member_id', 'user_id', 'org_role'],
		type: 'object',
		properties: {
			project_id: { pattern: '^[a-z0-9-]{1,60}$', type: 'string' },
			member_id: { format: 'uuid', type: 'string' },
			user_id: { format: 'uuid', type: 'string' },
			email: {
				format: 'email',
				description:
					'Email address of the user who has been granted access to the project.',
				minLength: 1,
				maxLength: 256,
				type: 'string',
			},
			name: { description: "The user's display name.", type: 'string' },
			org_role: { $ref: 'ProjectMemberOrgRole' },
			project_role: {
				description:
					'The resulting effective project role after applying org-admin default access, explicit grants, and creator fallback. Null only when the member has no remaining effective project access.',
				$ref: 'ProjectRole',
			},
			org_default_project_permission: { $ref: 'ProjectPermissionLevel' },
			explicit_project_permission: { $ref: 'ProjectPermissionLevel' },
			effective_project_permission: { $ref: 'ProjectPermissionLevel' },
			credential_rotation_recommended: {
				description:
					'Hint that database credentials may need rotation after the role change.',
				type: 'boolean',
			},
			org_api_key_rotation_recommended: {
				description:
					'Hint that project-scoped org API keys created by the target user may need rotation.',
				type: 'boolean',
			},
		},
	}),
	ProjectMembers: () => ({
		required: ['project_members'],
		type: 'object',
		properties: {
			project_members: { type: 'array', items: { $ref: 'ProjectMember' } },
			pagination: { $ref: 'CursorPagination' },
		},
	}),
	ProjectOwnerData: () => ({
		required: ['email', 'name', 'branches_limit', 'subscription_type'],
		type: 'object',
		properties: {
			email: {
				format: 'email',
				description: 'Email address of the project owner.',
				minLength: 1,
				maxLength: 256,
				type: 'string',
			},
			name: {
				description: 'Display name of the project owner.',
				type: 'string',
			},
			branches_limit: {
				description:
					'Maximum number of branches the owner is allowed to create across their projects.',
				type: 'integer',
			},
			subscription_type: { $ref: 'BillingSubscriptionType' },
		},
	}),
	ProjectPermission: () => ({
		required: ['id', 'granted_to_email', 'granted_at'],
		type: 'object',
		properties: {
			id: { description: "The project permission's ID.", type: 'string' },
			granted_to_email: {
				format: 'email',
				description:
					'Email address of the user who has been granted access to the project.',
				minLength: 1,
				maxLength: 256,
				type: 'string',
			},
			granted_at: {
				format: 'date-time',
				description: 'Timestamp when the permission was granted.',
				type: 'string',
			},
			revoked_at: {
				format: 'date-time',
				description:
					'Timestamp when the permission was revoked. Null if the permission is still active.',
				type: 'string',
			},
		},
	}),
	ProjectPermissionLevel: () => ({
		description:
			"The caller's effective permission for a project when per-project permissions are enabled. `VIEWER` grants read access, `EDITOR` adds update access, and `ADMIN` grants full management. Omitted for personal projects, flag-off organizations, and non-user subjects.",
		enum: ['VIEWER', 'EDITOR', 'ADMIN'],
		type: 'string',
	}),
	ProjectPermissions: () => ({
		required: ['project_permissions'],
		type: 'object',
		properties: {
			project_permissions: {
				type: 'array',
				items: { $ref: 'ProjectPermission' },
			},
		},
	}),
	ProjectQuota: () => ({
		description:
			'Per-project consumption quotas. If a quota is exceeded, all active computes are automatically suspended and cannot be started via API calls or incoming connections. The exception is `logical_size_bytes`, which is enforced per branch. If a branch exceeds its `logical_size_bytes` quota, computes can still be started, but write operations will fail—allowing data to be deleted to free up space. Computes on other branches are not affected.',
		type: 'object',
		properties: {
			active_time_seconds: {
				format: 'int64',
				description:
					"The total amount of wall-clock time allowed to be spent by the project's compute endpoints.",
				minimum: 0,
				type: 'integer',
			},
			compute_time_seconds: {
				format: 'int64',
				description:
					"The total amount of CPU seconds allowed to be spent by the project's compute endpoints.",
				minimum: 0,
				type: 'integer',
			},
			written_data_bytes: {
				format: 'int64',
				description:
					"Total amount of data written to all of a project's branches.",
				minimum: 0,
				type: 'integer',
			},
			data_transfer_bytes: {
				format: 'int64',
				description:
					"Total amount of data transferred from all of a project's branches using the proxy.",
				minimum: 0,
				type: 'integer',
			},
			logical_size_bytes: {
				format: 'int64',
				description:
					"Limit on the logical size of every project's branch. If a branch exceeds its `logical_size_bytes` quota, computes can still be started, but write operations will fail—allowing data to be deleted to free up space. Computes on other branches are not affected. Setting `logical_size_bytes` overrides any lower value set by the `neon.max_cluster_size` Postgres setting.",
				minimum: 0,
				type: 'integer',
			},
		},
	}),
	ProjectRecoverResponse: () => ({
		allOf: [{ $ref: 'ProjectResponse' }, { $ref: 'BranchesResponse' }],
	}),
	ProjectResponse: () => ({
		required: ['project'],
		type: 'object',
		properties: {
			project: {
				description:
					'Full details of the project, including configuration, consumption metrics, and ownership.',
				$ref: 'Project',
			},
		},
	}),
	ProjectRole: () => ({
		description:
			'Per-project role. `viewer` maps to `VIEWER`, `editor` maps to `EDITOR`, and `admin` maps to `ADMIN`.',
		enum: ['viewer', 'editor', 'admin'],
		type: 'string',
	}),
	ProjectSettingsData: () => ({
		type: 'object',
		properties: {
			postgres_telemetry_enabled: {
				description:
					'Postgres telemetry preference for the project. Saving this preference in a project update restarts active computes, even when the value is unchanged.',
				type: 'boolean',
			},
			quota: { $ref: 'ProjectQuota' },
			allowed_ips: { $ref: 'AllowedIps' },
			enable_logical_replication: {
				description:
					'Sets wal_level=logical for all compute endpoints in this project. All active endpoints will be suspended. Once enabled, logical replication cannot be disabled.',
				type: 'boolean',
			},
			maintenance_window: { $ref: 'MaintenanceWindow' },
			block_public_connections: {
				description:
					'When set, connections from the public internet are disallowed. This supersedes the AllowedIPs list. This parameter is under active development and its semantics may change in the future.',
				type: 'boolean',
			},
			block_vpc_connections: {
				description:
					'When set, connections using VPC endpoints are disallowed. This parameter is under active development and its semantics may change in the future.',
				type: 'boolean',
			},
			audit_log_level: {
				description:
					'Audit logging level, set only on HIPAA-enabled organizations (absent otherwise). Values: `base`, `extended`, `full`; HIPAA defaults to `extended`. Cannot be lowered back to `base` once `extended` or `full`.',
				$ref: 'ProjectAuditLogLevel',
			},
			hipaa: {
				description:
					'Enables HIPAA compliance mode for the project, including audit logging.',
				type: 'boolean',
			},
			preload_libraries: { $ref: 'PreloadLibraries' },
		},
	}),
	ProjectTransferRequestResponse: () => ({
		required: ['id', 'project_id', 'created_at', 'expires_at'],
		type: 'object',
		properties: {
			id: {
				format: 'uuid',
				description: 'The unique identifier for the transfer request',
				type: 'string',
			},
			project_id: {
				description: 'The ID of the project that is being transferred',
				pattern: '^[a-z0-9-]{1,60}$',
				type: 'string',
			},
			created_at: {
				format: 'date-time',
				description: 'The timestamp when the transfer request was created',
				type: 'string',
			},
			expires_at: {
				format: 'date-time',
				description: 'The timestamp when the transfer request will expire',
				type: 'string',
			},
		},
	}),
	ProjectsApplicationsMapResponse: () => ({
		description:
			'A map where key is a project ID and a value is a list of installed applications.',
		required: ['applications'],
		type: 'object',
		properties: {
			applications: {
				description:
					'Map of project IDs to their installed applications. Each key is a project ID; each value is an array of application types (for example, `vercel`, `github`).',
				additionalProperties: {
					type: 'array',
					items: { type: 'string', $ref: 'ApplicationType' },
				},
				type: 'object',
			},
		},
	}),
	ProjectsCountResponse: () => ({
		required: ['count'],
		type: 'object',
		properties: {
			count: {
				description:
					'The total number of projects matching the query criteria.',
				minimum: 0,
				type: 'integer',
			},
		},
	}),
	ProjectsIntegrationsMapResponse: () => ({
		description:
			'A map where key is a project ID and a value is a list of installed integrations.',
		required: ['integrations'],
		type: 'object',
		properties: {
			integrations: {
				description:
					'Map of project IDs to their associated integration details.',
				additionalProperties: {
					type: 'array',
					items: { $ref: 'ApplicationType' },
				},
				type: 'object',
			},
		},
	}),
	ProjectsResponse: () => ({
		required: ['projects'],
		type: 'object',
		properties: {
			projects: {
				description:
					'List of projects accessible to the caller. Projects that exist but could not be retrieved are identified in `unavailable_project_ids`.',
				type: 'array',
				items: { $ref: 'ProjectListItem' },
			},
			unavailable_project_ids: {
				description:
					'A list of project IDs indicating which projects are known to exist, but whose details could not be fetched within the requested (or implicit) time limit',
				type: 'array',
				items: { pattern: '^[a-z0-9-]{1,60}$', type: 'string' },
			},
		},
	}),
	Provisioner: () => ({ type: 'string' }),
	Realtime: () => ({
		required: ['enabled', 'pending'],
		type: 'object',
		properties: {
			enabled: {
				description: 'Whether Realtime is enabled for the branch.',
				type: 'boolean',
			},
			pending: {
				description:
					'Whether a provisioning, settings, rotation or deprovisioning change is still being applied.',
				type: 'boolean',
			},
			invocation_url: { type: 'string' },
			revision: { format: 'int32', minimum: 1, type: 'integer' },
			allowed_origins: { type: 'array', items: { type: 'string' } },
		},
	}),
	RealtimeOptions: () => ({
		additionalProperties: false,
		type: 'object',
		properties: {
			allowed_origins: {
				description:
					'The browser origins allowed to connect, each `http` or `https` with a host and optional port and no path. An empty list, or `*` alone, allows any origin. Omitted keeps the current or inherited value.',
				maxItems: 16,
				type: 'array',
				items: {
					minLength: 1,
					maxLength: 2048,
					pattern: '^(\\*|https?://[^/?#@,*\\s]+)$',
					type: 'string',
				},
			},
		},
	}),
	RealtimeSecret: () => ({
		required: ['secret', 'pending'],
		type: 'object',
		properties: {
			secret: {
				description:
					'The key the application backend issues Realtime tokens with, `nrt_live_1` followed by the unpadded base64url 32-byte AES-256-GCM key.',
				minLength: 1,
				type: 'string',
			},
			pending: {
				description:
					'Whether a change is still being applied. After a rotation, the secret changes when this becomes false.',
				type: 'boolean',
			},
		},
	}),
	RegionResponse: () => ({
		required: ['region_id', 'name', 'default', 'geo_lat', 'geo_long'],
		type: 'object',
		properties: {
			region_id: {
				description:
					"Cloud region where the resource's Postgres compute and storage reside (for example, `aws-us-east-1`). Valid values are returned by `GET /regions`.",
				type: 'string',
			},
			name: {
				description: 'A short description of the region.',
				type: 'string',
			},
			default: {
				description:
					'True if this region is selected by default when no region is specified during project creation.',
				type: 'boolean',
			},
			geo_lat: {
				description:
					'The geographical latitude (approximate) for the region. Empty if unknown.',
				type: 'string',
			},
			geo_long: {
				description:
					'The geographical longitude (approximate) for the region. Empty if unknown.',
				type: 'string',
			},
		},
	}),
	RegionVPCEndpointServicesResponse: () => ({
		required: ['region_id', 'vpc_endpoint_service_names'],
		type: 'object',
		properties: {
			region_id: { type: 'string' },
			vpc_endpoint_service_names: {
				description:
					'Fully-qualified AWS VPC endpoint service names. Always empty for non-AWS regions, and for AWS regions without PrivateLink.',
				type: 'array',
				items: { type: 'string' },
			},
		},
	}),
	Role: () => ({
		required: ['branch_id', 'name', 'created_at', 'updated_at'],
		type: 'object',
		properties: {
			branch_id: {
				description: 'The ID of the branch this role belongs to.',
				pattern: '^[a-z0-9-]{1,60}$',
				type: 'string',
			},
			name: {
				description: 'Postgres role name within the branch.',
				type: 'string',
			},
			password: { description: 'The role password', type: 'string' },
			protected: {
				description: 'Whether or not the role is system-protected',
				type: 'boolean',
			},
			authentication_method: {
				description:
					'Authentication method configured for this role: `password`, `oauth`, `oidc`, or `no_login`.',
				type: 'string',
			},
			created_at: {
				format: 'date-time',
				description: 'A timestamp indicating when the role was created',
				type: 'string',
			},
			updated_at: {
				format: 'date-time',
				description: 'A timestamp indicating when the role was last updated',
				type: 'string',
			},
		},
	}),
	RoleOperations: () => ({
		allOf: [{ $ref: 'RoleResponse' }, { $ref: 'OperationsResponse' }],
	}),
	RolePasswordResponse: () => ({
		required: ['password'],
		type: 'object',
		properties: {
			password: { description: 'The role password', type: 'string' },
		},
	}),
	RoleResponse: () => ({
		required: ['role'],
		type: 'object',
		properties: {
			role: {
				description:
					'Role details for the requested database role. The `password` field is included in the response when a role is created or its password is reset, and is not returned in subsequent read requests. Store it securely at that time.',
				$ref: 'Role',
			},
		},
	}),
	RolesResponse: () => ({
		required: ['roles'],
		type: 'object',
		properties: {
			roles: {
				description:
					'Roles belonging to the branch. Each role includes fields such as `branch_id`, `name`, `protected`, `created_at`, and `updated_at`.',
				type: 'array',
				items: { $ref: 'Role' },
			},
		},
	}),
	RotateCredentialResponse: () => ({
		description:
			'The replacement secret material for an existing credential, returned exactly once. `token_id`, `scopes`, `branch_id` and `created_at` are unchanged by the rotation — only `api_token` and `s3_secret_access_key` are new.',
		required: [
			'token_id',
			'token_id_short',
			'api_token',
			's3_secret_access_key',
			'scopes',
			'branch_id',
			'principal_type',
			'created_at',
		],
		type: 'object',
		properties: {
			token_id: {
				description:
					'Opaque credential id (e.g. nak_live_<32hex>), unchanged by the rotation. Doubles as the `AWS_ACCESS_KEY_ID` for SigV4.',
				type: 'string',
			},
			token_id_short: {
				description: 'First 12 hex chars of token_id; safe to log.',
				type: 'string',
			},
			name: {
				description:
					'Customer-supplied label carried on the credential. Absent when none was set at issuance.',
				type: 'string',
			},
			api_token: {
				description: 'The new Bearer token; returned exactly once.',
				type: 'string',
			},
			s3_secret_access_key: {
				description:
					'The new nsk_live_<64 hex> AWS_SECRET_ACCESS_KEY; returned exactly once.',
				type: 'string',
			},
			scopes: { type: 'array', items: { $ref: 'GrantedCredentialScope' } },
			branch_id: { pattern: '^[a-z0-9-]{1,60}$', type: 'string' },
			principal_type: {
				description:
					'Always `user`: only customer-managed credentials are rotatable through this endpoint.',
				enum: ['user'],
				type: 'string',
			},
			created_at: {
				format: 'date-time',
				description:
					'When the credential was originally issued. Rotation replaces the secrets in place and does not reset this.',
				type: 'string',
			},
			expires_at: {
				format: 'date-time',
				description:
					'When the credential expires; absent means never expires. Rotation does not extend it.',
				type: 'string',
			},
		},
	}),
	ScheduleTrigger: () => ({
		description: 'A branch-effective schedule trigger for a Function.',
		required: [
			'type',
			'trigger_id',
			'function_slug',
			'name',
			'function_path',
			'schedule',
			'enabled',
			'version',
			'next_run_at',
			'inherited',
		],
		additionalProperties: false,
		type: 'object',
		properties: {
			type: {
				description: 'Trigger type discriminator.',
				enum: ['schedule'],
				type: 'string',
			},
			trigger_id: { $ref: 'TriggerID' },
			function_slug: {
				description:
					'The branch-local Function slug resolved when an occurrence is consumed.',
				type: 'string',
			},
			name: { description: 'Human-readable trigger name.', type: 'string' },
			function_path: {
				description: 'Path passed to the target Function.',
				type: 'string',
			},
			schedule: { $ref: 'FunctionTriggerSchedule' },
			enabled: { type: 'boolean' },
			version: {
				format: 'int64',
				description: 'Monotonic configuration version.',
				minimum: 1,
				type: 'integer',
			},
			next_run_at: {
				nullable: true,
				description:
					'Next scheduled occurrence as an RFC 3339 UTC timestamp, or null while disabled or inherited and not explicitly enabled on this branch.',
				type: 'string',
			},
			inherited: {
				description:
					'True when the effective configuration was authored on an ancestor branch.',
				type: 'boolean',
			},
		},
	}),
	SendNeonAuthTestEmailResponse: () => ({
		required: ['success'],
		type: 'object',
		properties: {
			success: {
				description: 'Whether the test email was sent successfully.',
				type: 'boolean',
			},
			error_message: {
				description: 'The error message from the email server.',
				type: 'string',
			},
		},
	}),
	SharedEmailServer: () => ({
		type: 'object',
		properties: {
			sender_email: {
				description:
					'Email address used as the sender for outgoing messages from this shared email server.',
				type: 'string',
			},
			sender_name: {
				description: 'Display name shown as the sender in outgoing emails.',
				type: 'string',
			},
		},
	}),
	Snapshot: () => ({
		required: ['id', 'name', 'created_at'],
		type: 'object',
		properties: {
			id: {
				description: 'The snapshot ID.',
				pattern: '^[a-z0-9-]{1,60}$',
				type: 'string',
			},
			name: {
				description: 'Human-readable label for the snapshot.',
				type: 'string',
			},
			lsn: {
				description:
					'WAL position (Log Sequence Number) at which the snapshot was captured, in Postgres LSN format (for example, `0/3000000`).',
				type: 'string',
			},
			timestamp: {
				description:
					'Point in time captured by the snapshot, in RFC 3339 format (UTC).',
				type: 'string',
			},
			source_branch_id: {
				description: 'Branch from which this snapshot was created.',
				pattern: '^[a-z0-9-]{1,60}$',
				type: 'string',
			},
			created_at: {
				description:
					'Timestamp when the snapshot was created, in RFC 3339 format (UTC).',
				type: 'string',
			},
			expires_at: {
				description:
					'RFC 3339 timestamp when the snapshot expires and is eligible for deletion. Null if the snapshot does not have an expiry.',
				type: 'string',
			},
			manual: {
				description:
					'True if the snapshot was created manually rather than by a schedule.',
				type: 'boolean',
			},
			full_size: {
				format: 'int64',
				description:
					'Full logical size of the snapshot in bytes at the time it was taken. When absent, the logical size has not been calculated yet and the snapshot is not being charged. When present, a value of 0 means the snapshot is not being charged.',
				type: 'integer',
			},
			diff_size: {
				format: 'int64',
				description:
					'Incremental Postgres storage size in bytes since the previous scheduled snapshot, when the snapshot is billed on incremental (diff) usage. When absent, either the incremental size has not been calculated yet and the snapshot is not being charged, or the snapshot is charged at full logical size (in that case `full_size` is set).',
				type: 'integer',
			},
		},
	}),
	SpendingLimitEnforcementStatus: () => ({
		description:
			'off means suspension is disabled and no recovery acknowledgement is pending; pending means evaluation or target acknowledgement is outstanding, including recovery; applied means every known target acknowledged the current enabled decision. It does not confirm that every workload finished stopping.',
		enum: ['off', 'pending', 'applied'],
		type: 'string',
	}),
};
