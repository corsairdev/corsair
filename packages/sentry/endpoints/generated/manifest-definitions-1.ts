// Generated from getsentry/sentry-api-schema@d8e95f7f3c95. Run the Sentry generator to update.
// Entries are OpenApiSchema values; manifest.ts reads them.
export const definitionData1: Record<string, () => unknown> = {
	ListAvailableActionResponse: () => ({
		type: 'array',
		items: {
			type: 'object',
			required: ['configSchema', 'dataSchema', 'handlerGroup', 'type'],
			properties: {
				type: { type: 'string', description: 'Type of the action' },
				handlerGroup: {
					type: 'string',
					description:
						'Group the action belongs to, such as notification or ticket_creation',
				},
				configSchema: {
					type: 'object',
					description: "JSON schema of the action's config",
					properties: {
						$schema: {
							type: 'string',
							description: 'URI of the JSON Schema dialect',
						},
						type: {
							description: 'JSON type or types the value has',
							anyOf: [
								{ type: 'string' },
								{ type: 'array', items: { type: 'string' } },
							],
						},
						description: { type: 'string', description: 'What the value is' },
						properties: { $ref: 'shared_45cb9a40be' },
						required: {
							type: 'array',
							description: 'Properties the object must have',
							items: { type: 'string' },
						},
						additionalProperties: {
							type: 'boolean',
							description:
								"Whether the object can have properties that aren't listed",
						},
						enum: {
							type: 'array',
							description: 'Values the value can be',
							items: {
								anyOf: [
									{ type: 'string' },
									{ type: 'integer' },
									{ type: 'number' },
									{ type: 'boolean' },
									{ type: 'null' },
								],
							},
						},
						default: {
							description: 'Value used when none is given',
							anyOf: [
								{ type: 'string' },
								{ type: 'integer' },
								{ type: 'number' },
								{ type: 'boolean' },
								{ type: 'array', items: { type: 'string' } },
								{ type: 'object', additionalProperties: { type: 'string' } },
								{ type: 'null' },
							],
						},
						items: {
							type: 'object',
							description: "Schema of the array's items",
						},
						allOf: {
							type: 'array',
							description: 'Schemas that the value must all match',
							items: {
								type: 'object',
								description:
									"Same as the JsonSchemaDocument this is inside. Its fields are left out here so it doesn't repeat forever.",
							},
						},
						if: {
							type: 'object',
							description: 'Schema that decides whether then applies',
						},
						then: {
							type: 'object',
							description: 'Schema the value must match when if matches',
						},
						pattern: {
							type: 'string',
							description: 'Regular expression the string must match',
						},
					},
				},
				dataSchema: {
					type: 'object',
					description: "JSON schema of the action's data",
					properties: {
						$schema: {
							type: 'string',
							description: 'URI of the JSON Schema dialect',
						},
						type: {
							description: 'JSON type or types the value has',
							anyOf: [
								{ type: 'string' },
								{ type: 'array', items: { type: 'string' } },
							],
						},
						description: { type: 'string', description: 'What the value is' },
						properties: { $ref: 'shared_45cb9a40be' },
						required: {
							type: 'array',
							description: 'Properties the object must have',
							items: { type: 'string' },
						},
						additionalProperties: {
							type: 'boolean',
							description:
								"Whether the object can have properties that aren't listed",
						},
						enum: {
							type: 'array',
							description: 'Values the value can be',
							items: {
								anyOf: [
									{ type: 'string' },
									{ type: 'integer' },
									{ type: 'number' },
									{ type: 'boolean' },
									{ type: 'null' },
								],
							},
						},
						default: {
							description: 'Value used when none is given',
							anyOf: [
								{ type: 'string' },
								{ type: 'integer' },
								{ type: 'number' },
								{ type: 'boolean' },
								{ type: 'array', items: { type: 'string' } },
								{ type: 'object', additionalProperties: { type: 'string' } },
								{ type: 'null' },
							],
						},
						items: {
							type: 'object',
							description: "Schema of the array's items",
						},
						allOf: {
							type: 'array',
							description: 'Schemas that the value must all match',
							items: {
								type: 'object',
								description:
									"Same as the JsonSchemaDocument this is inside. Its fields are left out here so it doesn't repeat forever.",
							},
						},
						if: {
							type: 'object',
							description: 'Schema that decides whether then applies',
						},
						then: {
							type: 'object',
							description: 'Schema the value must match when if matches',
						},
						pattern: {
							type: 'string',
							description: 'Regular expression the string must match',
						},
					},
				},
				sentryApp: {
					type: 'object',
					description:
						'Sentry app that provides the action. Only set for Sentry app actions',
					required: [
						'id',
						'installationId',
						'installationUuid',
						'name',
						'status',
					],
					properties: {
						id: { type: 'string', description: 'ID of the Sentry app' },
						name: { type: 'string', description: 'Name of the Sentry app' },
						installationId: {
							type: 'string',
							description: 'ID of the Sentry app installation',
						},
						installationUuid: {
							type: 'string',
							description: 'UUID of the Sentry app installation',
						},
						status: {
							type: 'string',
							description: 'Status of the Sentry app',
							enum: [
								'unpublished',
								'published',
								'internal',
								'publish_request_inprogress',
								'deletion_in_progress',
							],
						},
						settings: {
							type: 'object',
							description:
								"Settings form for the action, from the app's alert rule action component",
							required: ['type', 'uri', 'required_fields'],
							properties: {
								type: {
									type: 'string',
									description: 'Type of the element',
									enum: ['alert-rule-settings'],
								},
								description: {
									type: 'string',
									description: 'Text shown above the settings form',
									minLength: 1,
									maxLength: 140,
								},
								uri: {
									type: 'string',
									format: 'uri-reference',
									description:
										"Path on the integration's server that Sentry sends requests to",
									pattern: '^\\/',
								},
								required_fields: { $ref: 'shared_5390bc8ce6' },
								optional_fields: { $ref: 'shared_ffef97a11f' },
							},
						},
						title: {
							type: 'string',
							description: "Title of the app's alert rule action component",
						},
					},
				},
				integrations: {
					type: 'array',
					description: 'Integrations the action can use',
					items: {
						type: 'object',
						required: ['id', 'name'],
						properties: {
							id: { type: 'string', description: 'ID of the integration' },
							name: { type: 'string', description: 'Name of the integration' },
							services: {
								type: 'array',
								description:
									'Services available in the integration, such as PagerDuty services',
								items: {
									type: 'object',
									required: ['id', 'name'],
									properties: {
										id: { type: 'string', description: 'ID of the service' },
										name: {
											type: 'string',
											description: 'Name of the service',
										},
									},
								},
							},
						},
					},
				},
				services: {
					type: 'array',
					description: 'Webhook services the action can send to',
					items: {
						type: 'object',
						required: ['name', 'slug'],
						properties: {
							slug: {
								type: 'string',
								description: 'Slug of the webhook service',
							},
							name: {
								type: 'string',
								description: 'Name of the webhook service',
							},
						},
					},
				},
				disabledReason: {
					type: 'string',
					description:
						"Why the action can't be used, such as plan. Omitted when it can be used",
					enum: ['plan'],
				},
			},
		},
	}),
	ListClientKeysResponse: () => ({
		type: 'array',
		items: { $ref: 'ProjectKey' },
	}),
	ListDataForwarderResponse: () => ({
		type: 'array',
		items: { $ref: 'DataForwarderResponse' },
	}),
	ListDetectorSerializerResponse: () => ({
		type: 'array',
		items: { $ref: 'Detector' },
	}),
	ListEventAttachmentsResponse: () => ({
		type: 'array',
		items: { $ref: 'EventAttachmentDetailsResponse' },
	}),
	ListFlagLogsResponse: () => ({
		type: 'object',
		required: ['data'],
		properties: {
			data: {
				type: 'array',
				description: 'Audit log entries',
				items: {
					type: 'object',
					required: [
						'action',
						'createdAt',
						'createdBy',
						'createdByType',
						'flag',
						'id',
						'provider',
						'tags',
					],
					properties: {
						id: { type: 'integer', description: 'ID of the audit log entry' },
						action: {
							type: 'string',
							description:
								'What happened to the flag: created, deleted or updated',
							enum: ['created', 'deleted', 'updated'],
						},
						createdAt: {
							type: 'string',
							description: 'When the change happened (ISO 8601)',
						},
						createdBy: {
							type: 'string',
							nullable: true,
							description: 'Who made the change, such as an email address',
						},
						createdByType: {
							type: 'string',
							nullable: true,
							description: 'Kind of value in createdBy: email, id or name',
							enum: ['email', 'id', 'name', null],
						},
						flag: { type: 'string', description: 'Name of the flag' },
						provider: {
							type: 'string',
							nullable: true,
							description:
								'Feature flag provider that sent the change: generic, flagpole, launchdarkly, unleash or statsig',
							enum: [
								'generic',
								'flagpole',
								'launchdarkly',
								'unleash',
								'statsig',
								null,
							],
						},
						tags: {
							type: 'object',
							description: 'Tags of the change, such as the environment',
							additionalProperties: {},
						},
					},
				},
			},
		},
	}),
	ListMemberOnTeamResponse: () => ({
		type: 'array',
		items: {
			type: 'object',
			required: [
				'dateCreated',
				'email',
				'expired',
				'flags',
				'id',
				'inviteStatus',
				'inviterName',
				'name',
				'orgRole',
				'pending',
				'teamRole',
				'teamSlug',
				'user',
			],
			properties: {
				externalUsers: {
					type: 'array',
					description:
						"Users in external providers, such as Slack or GitHub, linked to the member's user. Included only when requested",
					items: { $ref: 'ExternalActor' },
				},
				role: { type: 'string', description: 'Deprecated. Use orgRole' },
				roleName: {
					type: 'string',
					description: "Deprecated. Name of the member's organization role",
				},
				id: { type: 'string', description: 'Organization member ID' },
				email: {
					type: 'string',
					description:
						"Email address of the member's user, or the invited email address if they have no account yet",
				},
				name: {
					type: 'string',
					description:
						"Display name of the member's user, or their email address if they have no account yet",
				},
				user: {
					type: 'object',
					description: "The member's user",
					required: [
						'avatarUrl',
						'dateJoined',
						'email',
						'emails',
						'experiments',
						'has2fa',
						'hasPasswordAuth',
						'id',
						'isActive',
						'isManaged',
						'isStaff',
						'isSuperuser',
						'isSuspended',
						'lastActive',
						'lastLogin',
						'name',
						'username',
					],
					properties: {
						identities: { $ref: 'shared_764260911b' },
						avatar: { $ref: 'shared_038aa9ad73' },
						authenticators: { $ref: 'shared_df4c1a5c20' },
						canReset2fa: {
							type: 'boolean',
							description:
								"Whether the organization can reset the user's two-factor authentication. True only if the user is a member of exactly one active organization",
						},
						id: { type: 'string', description: 'User ID', pattern: '^[0-9]+$' },
						name: {
							type: 'string',
							description:
								"Display name: the user's name, or their email or username if no name is set",
						},
						username: { type: 'string', description: 'Username' },
						email: { type: 'string', description: 'Primary email address' },
						avatarUrl: {
							type: 'string',
							description: 'Gravatar URL for the primary email address',
						},
						isActive: {
							type: 'boolean',
							description: 'Whether the account is active',
						},
						isSuspended: {
							type: 'boolean',
							description:
								"Whether the account is suspended. Suspended users can't sign in",
						},
						hasPasswordAuth: {
							type: 'boolean',
							description: 'Whether the user has a password set',
						},
						isManaged: {
							type: 'boolean',
							description:
								'Whether the account is managed, which stops the user from changing their username, password and similar details',
						},
						dateJoined: {
							type: 'string',
							description: 'When the account was created',
						},
						lastLogin: {
							type: 'string',
							nullable: true,
							description: 'When the user last signed in, or null',
						},
						has2fa: {
							type: 'boolean',
							description:
								'Whether the user has two-factor authentication enabled',
						},
						lastActive: {
							type: 'string',
							nullable: true,
							description: 'When the user was last active, or null',
						},
						isSuperuser: {
							type: 'boolean',
							description: 'Whether the user is a superuser',
						},
						isStaff: {
							type: 'boolean',
							description: 'Whether the user has staff status',
						},
						experiments: {
							type: 'object',
							description: 'Deprecated. Always an empty object',
							additionalProperties: { type: 'string' },
						},
						emails: { $ref: 'shared_3a50c791f6' },
					},
				},
				orgRole: {
					type: 'string',
					description: "ID of the member's organization role",
				},
				pending: {
					type: 'boolean',
					description:
						"Whether the member has no user account linked yet, as with an invite that hasn't been accepted",
				},
				expired: {
					type: 'boolean',
					description: "Whether the member's invite has expired",
				},
				flags: { $ref: 'shared_7e9b6157ef' },
				dateCreated: {
					type: 'string',
					description: 'When the member was added or invited',
				},
				inviteStatus: {
					type: 'string',
					nullable: true,
					description: 'Invite status',
					enum: [
						'approved',
						'requested_to_be_invited',
						'requested_to_join',
						null,
					],
				},
				inviterName: {
					type: 'string',
					nullable: true,
					description: 'Name of the user who invited the member, or null',
				},
				teamRole: {
					type: 'string',
					nullable: true,
					description:
						"ID of the member's team role, or null if the member has the minimum team role from their organization role",
				},
				teamSlug: { type: 'string', description: 'Slug of the team' },
			},
		},
	}),
	ListOrgMembersResponse: () => ({
		type: 'array',
		items: { $ref: 'OrganizationMember' },
	}),
	ListOrgTeamResponse: () => ({ type: 'array', items: { $ref: 'Team' } }),
	ListOrganizationAIConversationsResponse: () => ({
		type: 'array',
		items: {
			type: 'object',
			required: [
				'conversationId',
				'endTimestamp',
				'errors',
				'firstInput',
				'flow',
				'generationDuration',
				'inputTokens',
				'lastOutput',
				'llmCalls',
				'outputTokens',
				'projectId',
				'projects',
				'startTimestamp',
				'timeSpan',
				'title',
				'toolCalls',
				'toolErrors',
				'toolNames',
				'totalCost',
				'totalTokens',
				'traceCount',
				'traceIds',
				'user',
				'webUrl',
			],
			properties: {
				endTimestamp: {
					type: 'integer',
					description:
						"When the conversation's last AI span happened, as a Unix timestamp in milliseconds",
				},
				errors: {
					type: 'integer',
					description:
						"Number of spans whose status isn't ok, cancelled or unknown",
				},
				generationDuration: {
					type: 'number',
					description:
						"Total duration of the conversation's LLM calls in milliseconds",
				},
				inputTokens: {
					type: 'integer',
					description: 'Number of input tokens used by LLM calls',
				},
				llmCalls: { type: 'integer', description: 'Number of LLM calls' },
				outputTokens: {
					type: 'integer',
					description: 'Number of output tokens used by LLM calls',
				},
				startTimestamp: {
					type: 'integer',
					description:
						"When the conversation's first AI span happened, as a Unix timestamp in milliseconds",
				},
				toolCalls: { type: 'integer', description: 'Number of tool calls' },
				toolErrors: {
					type: 'integer',
					description: 'Number of failed tool calls',
				},
				toolNames: {
					type: 'array',
					description: 'Names of the tools called, sorted',
					items: { type: 'string' },
				},
				totalCost: { type: 'number', description: 'Total cost of LLM calls' },
				totalTokens: {
					type: 'integer',
					description: 'Total number of tokens used by LLM calls',
				},
				conversationId: {
					type: 'string',
					description: 'ID of the conversation',
				},
				timeSpan: {
					type: 'number',
					description:
						'Elapsed time between the first and last AI spans in milliseconds',
				},
				title: {
					type: 'string',
					nullable: true,
					description:
						'Stored title of the conversation. Null when it has none yet',
				},
				projectId: {
					type: 'integer',
					nullable: true,
					description: 'ID of the project the conversation belongs to',
				},
				flow: {
					type: 'array',
					description: 'Names of the agents in the conversation',
					items: { type: 'string' },
				},
				traceCount: {
					type: 'integer',
					description: 'Number of traces in the conversation',
				},
				traceIds: {
					type: 'array',
					description: 'IDs of the traces in the conversation',
					items: { type: 'string' },
				},
				firstInput: {
					type: 'string',
					nullable: true,
					description: 'First input message of the conversation',
				},
				lastOutput: {
					type: 'string',
					nullable: true,
					description: 'Last output message of the conversation',
				},
				user: {
					type: 'object',
					nullable: true,
					description: 'User who started the conversation',
					required: ['email', 'id', 'ip_address', 'username'],
					properties: {
						id: {
							type: 'string',
							nullable: true,
							description: 'ID of the user who started the conversation',
						},
						email: {
							type: 'string',
							nullable: true,
							description: 'Email of the user',
						},
						username: {
							type: 'string',
							nullable: true,
							description: 'Username of the user',
						},
						ip_address: {
							type: 'string',
							nullable: true,
							description: 'IP address of the user',
						},
					},
				},
				projects: { $ref: 'shared_bd16ad9d87' },
				webUrl: {
					type: 'string',
					description: 'URL of the conversation in Sentry',
				},
			},
		},
	}),
	ListOrganizationCodeMappingsResponse: () => ({
		type: 'array',
		items: { $ref: 'OrganizationCodeMappingResponse' },
	}),
	ListOrganizationIntegrationResponse: () => ({
		type: 'array',
		items: { $ref: 'OrganizationIntegrationResponse' },
	}),
	ListOrganizationReleaseCommitsResponse: () => ({
		type: 'array',
		items: {
			type: 'object',
			required: [
				'dateCreated',
				'id',
				'message',
				'pullRequest',
				'releases',
				'suspectCommitType',
			],
			properties: {
				id: { type: 'string', description: 'Commit SHA' },
				message: {
					type: 'string',
					nullable: true,
					description: 'Commit message',
				},
				dateCreated: {
					type: 'string',
					description: 'When the commit was made (ISO 8601)',
				},
				pullRequest: { $ref: 'shared_91611e50e1' },
				suspectCommitType: {
					type: 'string',
					description:
						'How the commit was found as a suspect commit: via commit in release or via SCM integration. Empty for other commits',
				},
				repository: { $ref: 'shared_6b9c87ff9a' },
				author: { $ref: 'shared_f0261a7352' },
				releases: {
					type: 'array',
					description: 'Releases that contain the commit',
					items: {
						type: 'object',
						required: [
							'dateCreated',
							'dateReleased',
							'ref',
							'shortVersion',
							'url',
							'version',
						],
						properties: {
							version: {
								type: 'string',
								description: 'Version of the release',
							},
							shortVersion: {
								type: 'string',
								description: 'Short version of the release',
							},
							ref: {
								type: 'string',
								nullable: true,
								description: 'Commit ref of the release',
							},
							url: {
								type: 'string',
								nullable: true,
								description: 'URL of the release',
							},
							dateReleased: {
								type: 'string',
								nullable: true,
								description: 'When the release was released (ISO 8601)',
							},
							dateCreated: {
								type: 'string',
								description: 'When the release was created (ISO 8601)',
							},
						},
					},
				},
			},
		},
	}),
	ListOrganizationReleasesResponse: () => ({
		type: 'array',
		items: { $ref: 'CreateOrganizationReleaseResponse' },
	}),
	ListOrganizationRepositoriesResponse: () => ({
		type: 'array',
		items: {
			type: 'object',
			required: ['dateCreated', 'id', 'name'],
			properties: {
				url: {
					type: 'string',
					nullable: true,
					description: 'URL of the repository',
				},
				provider: {
					type: 'object',
					description: 'Provider of the repository, with its id and name',
					additionalProperties: { type: 'string' },
				},
				status: {
					type: 'string',
					description: 'Status of the repository',
					enum: [
						'active',
						'disabled',
						'pending_deletion',
						'deletion_in_progress',
					],
				},
				integrationId: {
					type: 'string',
					nullable: true,
					description:
						"ID of the repository's integration. Null for repositories added without an integration",
				},
				externalSlug: {
					type: 'string',
					nullable: true,
					description:
						'Identifier of the repository in the provider, such as owner/name',
				},
				externalId: {
					type: 'string',
					nullable: true,
					description: 'ID of the repository in the provider',
				},
				settings: { $ref: 'shared_a8f931f5c9' },
				id: { type: 'string', description: 'ID of the repository' },
				name: {
					type: 'string',
					description: 'Name of the repository, such as owner/name',
				},
				dateCreated: {
					type: 'string',
					description: 'When the repository was added to Sentry (ISO 8601)',
				},
			},
		},
	}),
	ListOrganizationTagsResponse: () => ({
		type: 'array',
		items: { $ref: 'TagKeyDetailsDict' },
	}),
	ListOrganizationTraceMetricsResponse: () => ({
		type: 'array',
		items: {
			type: 'object',
			required: ['count', 'lastSeen', 'name', 'type', 'unit'],
			properties: {
				name: { type: 'string', description: 'Name of the metric' },
				type: {
					type: 'string',
					description: 'Type of the metric: counter, gauge or distribution',
					enum: ['counter', 'gauge', 'distribution'],
				},
				unit: {
					type: 'string',
					nullable: true,
					description: 'Unit of the metric. Null when it has none',
				},
				count: {
					type: 'number',
					description: 'Number of data points of the metric in the time range',
				},
				lastSeen: {
					type: 'number',
					nullable: true,
					description:
						'When the metric was last seen, as a Unix timestamp. Null when not known',
				},
				context: {
					type: 'object',
					description:
						'Description of the metric. Only set when expand includes context',
					properties: {
						brief: {
							type: 'string',
							description: 'Short description of the metric',
						},
						details: {
							type: 'array',
							description: 'Longer notes about the metric',
							items: { type: 'string' },
						},
					},
				},
			},
		},
	}),
	ListProjectDebugFilesResponse: () => ({
		type: 'array',
		items: {
			type: 'object',
			required: [
				'codeId',
				'cpuName',
				'data',
				'dateCreated',
				'debugId',
				'headers',
				'id',
				'objectName',
				'sha1',
				'size',
				'symbolType',
				'uuid',
			],
			properties: {
				id: { type: 'string', description: 'ID of the debug file' },
				uuid: {
					type: 'string',
					description: 'Debug ID without the age suffix, as a UUID',
				},
				debugId: { type: 'string', description: 'Debug ID of the file' },
				codeId: {
					type: 'string',
					nullable: true,
					description:
						'Code ID of the file, such as the GNU build ID. Null when the file has none',
				},
				cpuName: {
					type: 'string',
					description: 'CPU architecture of the file, such as x86_64 or arm64',
				},
				objectName: { type: 'string', description: 'Name of the object file' },
				symbolType: {
					type: 'string',
					description:
						'Format of the file, such as macho, elf, pe, pdb, breakpad or proguard',
				},
				headers: {
					type: 'object',
					description:
						'HTTP headers to download the file with, such as Content-Type',
					additionalProperties: { type: 'string' },
				},
				size: { type: 'integer', description: 'Size of the file in bytes' },
				sha1: { type: 'string', description: 'SHA-1 checksum of the file' },
				dateCreated: {
					type: 'string',
					description: 'When the file was uploaded (ISO 8601)',
				},
				data: { $ref: 'shared_99a9b919d4' },
			},
		},
	}),
	ListProjectUserFeedbackResponse: () => ({
		type: 'array',
		items: { $ref: 'SubmitUserFeedbackResponse' },
	}),
	ListProjectUsersResponse: () => ({
		type: 'array',
		items: {
			type: 'object',
			required: [
				'avatarUrl',
				'dateCreated',
				'email',
				'hash',
				'id',
				'identifier',
				'ipAddress',
				'name',
				'tagValue',
				'username',
			],
			properties: {
				id: {
					type: 'string',
					nullable: true,
					description:
						'ID of the legacy EventUser record. Null for users built from events',
				},
				tagValue: {
					type: 'string',
					nullable: true,
					description:
						'Value of the user tag that matches the user, such as id:123 or email:jane@example.com',
				},
				identifier: {
					description: 'ID the SDK sent for the user',
					anyOf: [{ type: 'integer' }, { type: 'string' }, { type: 'null' }],
				},
				username: {
					type: 'string',
					nullable: true,
					description: 'Username the SDK sent for the user',
				},
				email: {
					type: 'string',
					nullable: true,
					description: 'Email address the SDK sent for the user',
				},
				name: {
					type: 'string',
					nullable: true,
					description: 'Display name of the user',
				},
				ipAddress: {
					type: 'string',
					nullable: true,
					description: 'IP address of the user',
				},
				avatarUrl: {
					type: 'string',
					description: "Gravatar URL of the user's email address",
				},
				hash: {
					type: 'string',
					nullable: true,
					description:
						'MD5 hash of the first set user attribute: id, username, email or IP address',
				},
				dateCreated: {
					type: 'string',
					nullable: true,
					description: 'Legacy field, always null',
				},
			},
		},
	}),
	ListReleaseFiles: () => ({
		type: 'array',
		items: { $ref: 'ReleaseFileResponse' },
	}),
	ListReleaseSetupSteps: () => ({
		type: 'array',
		items: {
			type: 'object',
			required: ['complete', 'step'],
			properties: {
				step: {
					type: 'string',
					description: 'Setup step: tag, repo, commit or deploy',
					enum: ['tag', 'repo', 'commit', 'deploy'],
				},
				complete: {
					type: 'boolean',
					description: 'Whether the project completed the step',
				},
			},
		},
	}),
	ListReplayClicks: () => ({
		type: 'object',
		required: ['data'],
		properties: {
			data: {
				type: 'array',
				description: 'Clicks that match the query, in time order',
				items: {
					type: 'object',
					required: ['node_id', 'timestamp'],
					properties: {
						node_id: {
							type: 'integer',
							description: 'RRWeb DOM node ID of the clicked element',
						},
						timestamp: {
							type: 'string',
							description: 'When the element was clicked',
						},
					},
				},
			},
		},
	}),
	ListReplayDeletionJobs: () => ({
		type: 'object',
		required: ['data'],
		properties: {
			data: {
				type: 'array',
				description: 'Deletion jobs of the project',
				items: {
					type: 'object',
					required: [
						'countDeleted',
						'dateCreated',
						'dateUpdated',
						'environments',
						'id',
						'query',
						'rangeEnd',
						'rangeStart',
						'status',
					],
					properties: {
						id: { type: 'integer', description: 'ID of the deletion job' },
						dateCreated: {
							type: 'string',
							description: 'When the job was created',
						},
						dateUpdated: {
							type: 'string',
							description: 'When the job was last updated',
						},
						rangeStart: {
							type: 'string',
							description: 'Earliest UTC timestamp in the deletion range',
						},
						rangeEnd: {
							type: 'string',
							description: 'Latest UTC timestamp in the deletion range',
						},
						environments: {
							type: 'array',
							description:
								'Environments of the replays to delete. Empty means all environments',
							items: { type: 'string' },
						},
						status: {
							type: 'string',
							description:
								'Status of the job: `pending`, `in-progress`, `completed` or `failed`',
						},
						query: {
							type: 'string',
							description: 'Search query that matches the replays to delete',
						},
						countDeleted: {
							type: 'integer',
							description: 'Number of replays the job has deleted',
						},
					},
				},
			},
		},
	}),
	ListReplays: () => ({
		type: 'object',
		required: ['data'],
		properties: {
			data: {
				type: 'array',
				description: 'Replays that match the query',
				items: {
					type: 'object',
					properties: {
						id: { type: 'string', description: 'Replay ID' },
						project_id: {
							type: 'string',
							description: 'ID of the project the replay belongs to',
						},
						trace_ids: {
							type: 'array',
							description: 'IDs of traces linked to the replay',
							items: { type: 'string' },
						},
						error_ids: {
							type: 'array',
							description: 'IDs of errors linked to the replay',
							items: { type: 'string' },
						},
						environment: {
							type: 'string',
							nullable: true,
							description: 'Environment of the replay',
						},
						tags: {
							description: 'Replay tags',
							anyOf: [
								{
									type: 'object',
									additionalProperties: {
										type: 'array',
										items: { type: 'string' },
									},
								},
								{ type: 'array', items: { type: 'string' } },
							],
						},
						user: { $ref: 'shared_4d897727a6' },
						sdk: {
							type: 'object',
							description: 'SDK metadata',
							properties: {
								name: {
									type: 'string',
									nullable: true,
									description: 'Name of the SDK that recorded the replay',
								},
								version: {
									type: 'string',
									nullable: true,
									description: 'Version of the SDK that recorded the replay',
								},
							},
						},
						os: {
							type: 'object',
							description: 'Operating system metadata',
							properties: {
								name: {
									type: 'string',
									nullable: true,
									description: 'Name of the operating system',
								},
								version: {
									type: 'string',
									nullable: true,
									description: 'Version of the operating system',
								},
							},
						},
						browser: {
							type: 'object',
							description: 'Browser metadata',
							properties: {
								name: {
									type: 'string',
									nullable: true,
									description: 'Name of the browser',
								},
								version: {
									type: 'string',
									nullable: true,
									description: 'Version of the browser',
								},
							},
						},
						device: { $ref: 'shared_8b969cda4a' },
						ota_updates: { $ref: 'shared_da0045edf2' },
						is_archived: {
							type: 'boolean',
							nullable: true,
							description: 'Whether the replay is archived',
						},
						urls: {
							type: 'array',
							nullable: true,
							description: 'URLs visited during the replay',
							items: { type: 'string' },
						},
						segment_names: {
							type: 'array',
							nullable: true,
							description: "Names of the replay's segments",
							items: { type: 'string' },
						},
						clicks: { $ref: 'shared_79a53b5c7b' },
						count_dead_clicks: {
							type: 'integer',
							nullable: true,
							description: 'Number of dead clicks',
						},
						count_rage_clicks: {
							type: 'integer',
							nullable: true,
							description: 'Number of rage clicks',
						},
						count_errors: {
							type: 'integer',
							nullable: true,
							description: 'Number of errors linked to the replay',
						},
						duration: {
							type: 'integer',
							nullable: true,
							description: 'Replay duration in seconds',
						},
						finished_at: {
							type: 'string',
							nullable: true,
							description: 'When the replay finished (ISO 8601)',
						},
						started_at: {
							type: 'string',
							nullable: true,
							description: 'When the replay started (ISO 8601)',
						},
						activity: {
							type: 'integer',
							nullable: true,
							description: 'Replay activity score',
						},
						count_urls: {
							type: 'integer',
							nullable: true,
							description: 'Number of URLs visited during the replay',
						},
						replay_type: {
							type: 'string',
							description:
								'Recording mode of the replay, such as session or buffer',
						},
						count_segments: {
							type: 'integer',
							nullable: true,
							description: 'Number of recording segments',
						},
						platform: {
							type: 'string',
							nullable: true,
							description: 'Platform of the replay',
						},
						releases: {
							type: 'array',
							description: 'Releases associated with the replay',
							items: { type: 'string' },
						},
						dist: {
							type: 'string',
							nullable: true,
							description: 'Distribution of the replay',
						},
						count_warnings: {
							type: 'integer',
							nullable: true,
							description: 'Number of warning events linked to the replay',
						},
						count_infos: {
							type: 'integer',
							nullable: true,
							description: 'Number of info events linked to the replay',
						},
						has_viewed: {
							type: 'boolean',
							description: 'Whether the requesting user has viewed the replay',
						},
					},
				},
			},
		},
	}),
	ListSelectors: () => ({
		type: 'object',
		required: ['data'],
		properties: {
			data: {
				type: 'array',
				description: 'Selectors of clicked elements that match the query',
				items: {
					type: 'object',
					properties: {
						count_dead_clicks: {
							type: 'integer',
							description: 'Number of dead clicks on the element',
						},
						count_rage_clicks: {
							type: 'integer',
							description: 'Number of rage clicks on the element',
						},
						dom_element: {
							type: 'string',
							description:
								'CSS selector of the element, built from its tag, ID and classes',
						},
						element: {
							type: 'object',
							description: 'Attributes of the clicked element',
							required: [
								'alt',
								'aria_label',
								'class',
								'component_name',
								'id',
								'role',
								'tag',
								'testid',
								'title',
							],
							properties: {
								alt: {
									type: 'string',
									description: '`alt` attribute of the element',
								},
								aria_label: {
									type: 'string',
									description: '`aria-label` attribute of the element',
								},
								class: {
									type: 'array',
									description: 'CSS classes of the element',
									items: { type: 'string' },
								},
								component_name: {
									type: 'string',
									description:
										'`data-sentry-component` attribute of the element',
								},
								id: {
									type: 'string',
									description: '`id` attribute of the element',
								},
								role: {
									type: 'string',
									description: '`role` attribute of the element',
								},
								tag: { type: 'string', description: 'HTML tag of the element' },
								testid: {
									type: 'string',
									description: '`data-testid` attribute of the element',
								},
								title: {
									type: 'string',
									description: '`title` attribute of the element',
								},
							},
						},
						project_id: {
							type: 'string',
							description: 'ID of the project the clicks were recorded in',
						},
					},
				},
			},
		},
	}),
	ListTeamProjectResponse: () => ({
		type: 'array',
		items: { $ref: 'ProjectSummary' },
	}),
	ListTraceItemAttributesResponse: () => ({
		type: 'array',
		items: {
			type: 'object',
			required: ['attributeSource', 'attributeType', 'key', 'name'],
			properties: {
				key: {
					type: 'string',
					description: 'Key to use when querying the attribute',
				},
				name: { type: 'string', description: 'Display name of the attribute' },
				secondaryAliases: {
					type: 'array',
					description: 'Other names the attribute can be queried by',
					items: { type: 'string' },
				},
				attributeSource: {
					type: 'object',
					description: 'Where the attribute comes from',
					required: ['source_type'],
					properties: {
						source_type: {
							type: 'string',
							description:
								'Who set the attribute: `sentry` for attributes Sentry defines, or `user` for custom attributes',
							enum: ['sentry', 'user'],
						},
						is_transformed_alias: {
							type: 'boolean',
							description:
								'Whether the attribute name is an alias Sentry maps to an internal column',
						},
					},
				},
				attributeType: {
					type: 'string',
					description:
						'Type of the attribute: `string`, `number`, `boolean` or `array`',
					enum: ['string', 'number', 'boolean', 'array'],
				},
				context: {
					type: 'object',
					description:
						"Additional, mostly-static metadata about an attribute. When `expand=context` is requested, context is attached to every attribute. Metadata comes from the sentry conventions, Sentry's own column definitions, or user-authored context (gated behind `data-browsing-attribute-context`), in that precedence order. Only the fields available are included, so an attribute with no metadata gets an empty...",
					properties: {
						isConvention: {
							type: 'boolean',
							description:
								'Whether this context comes from a known Sentry convention',
						},
						isCustom: {
							type: 'boolean',
							description: 'Whether this context was written by a user',
						},
						brief: {
							type: 'string',
							description: 'Short description of the attribute',
						},
						isDeprecated: {
							type: 'boolean',
							description: 'Whether the convention is deprecated',
						},
						details: {
							type: 'array',
							description: 'Longer notes about the attribute, such as caveats',
							items: { type: 'string' },
						},
						examples: {
							type: 'array',
							description: 'Example values for the attribute',
							items: {
								anyOf: [
									{ type: 'string' },
									{ type: 'integer' },
									{ type: 'number' },
									{ type: 'boolean' },
								],
							},
						},
						replacementAttribute: {
							type: 'string',
							description:
								'Attribute that replaces this one, when it is deprecated',
						},
						isInOtel: {
							type: 'boolean',
							description:
								"Whether this Sentry convention is part of the OpenTelemetry semantic conventions. Present (and true) only for such conventions; OpenTelemetry attributes that aren't Sentry conventions are never marked",
						},
						unit: {
							type: 'string',
							description:
								"Unit of a number attribute, from the dataset's Sentry-defined attributes or from Sentry conventions, which apply in every dataset",
							enum: ['byte', 'currency', 'millisecond', 'percentage', 'second'],
						},
					},
				},
			},
		},
	}),
	ListWorkflow: () => ({ type: 'array', items: { $ref: 'Workflow' } }),
	MappingItem: () => ({
		type: 'object',
		required: ['source_root', 'stack_root'],
		properties: {
			stack_root: {
				type: 'string',
				description:
					'The path prefix to strip from matching stack frame filenames before adding sourceRoot.',
				pattern: '^[^\\s\'\\"]+$',
			},
			source_root: {
				type: 'string',
				description:
					'The repository path prefix that replaces stackRoot. For example, /app/pkg/file.py with stackRoot=/app/ and sourceRoot=src/ resolves to src/pkg/file.py.',
				pattern: '^[^\\s\'\\"]+$',
			},
		},
	}),
	Monitor: () => ({
		type: 'object',
		required: [
			'config',
			'dateCreated',
			'environments',
			'id',
			'isMuted',
			'isUpserting',
			'name',
			'owner',
			'project',
			'slug',
			'status',
		],
		properties: {
			id: { type: 'string', description: 'ID of the monitor' },
			name: { type: 'string', description: 'Name of the monitor' },
			slug: {
				type: 'string',
				description: 'Slug that identifies the monitor in the organization',
			},
			status: {
				type: 'string',
				description:
					"Status of the monitor. Disabled monitors don't accept check-ins",
				enum: [
					'active',
					'disabled',
					'pending_deletion',
					'deletion_in_progress',
				],
			},
			isMuted: {
				type: 'boolean',
				description:
					"Whether incidents are muted in all of the monitor's environments",
			},
			isUpserting: {
				type: 'boolean',
				description: 'Whether the most recent check-in was an upsert check-in',
			},
			config: {
				type: 'object',
				description: 'Configuration of the monitor',
				required: [
					'alert_rule_id',
					'checkin_margin',
					'failure_issue_threshold',
					'max_runtime',
					'recovery_threshold',
					'schedule',
					'schedule_type',
					'timezone',
				],
				properties: {
					schedule_type: {
						type: 'string',
						description: 'Type of schedule: crontab or interval',
						enum: ['crontab', 'interval'],
					},
					schedule: { $ref: 'shared_e7c36b9aae' },
					checkin_margin: {
						type: 'integer',
						nullable: true,
						description:
							'How long in minutes after the expected check-in time to wait before the check-in counts as missed',
					},
					max_runtime: {
						type: 'integer',
						nullable: true,
						description:
							'How long in minutes a check-in can stay in progress before it counts as failed',
					},
					timezone: {
						type: 'string',
						nullable: true,
						description:
							'Timezone the schedule is evaluated in, as a tz database name',
					},
					failure_issue_threshold: {
						type: 'integer',
						nullable: true,
						description:
							'Number of consecutive missed or failed check-ins before an issue is created',
					},
					recovery_threshold: {
						type: 'integer',
						nullable: true,
						description:
							'Number of consecutive successful check-ins before the issue is resolved',
					},
					alert_rule_id: {
						type: 'integer',
						nullable: true,
						description: 'ID of the alert rule linked to the monitor',
					},
				},
			},
			dateCreated: {
				type: 'string',
				description: 'When the monitor was created (ISO 8601)',
			},
			project: {
				type: 'object',
				description: 'Project the monitor belongs to',
				required: [
					'access',
					'avatar',
					'color',
					'dateCreated',
					'features',
					'firstEvent',
					'firstTransactionEvent',
					'hasAccess',
					'hasFeedbacks',
					'hasFlags',
					'hasInsightsAgentMonitoring',
					'hasInsightsAppStart',
					'hasInsightsAssets',
					'hasInsightsCaches',
					'hasInsightsDb',
					'hasInsightsHttp',
					'hasInsightsMCP',
					'hasInsightsQueues',
					'hasInsightsScreenLoad',
					'hasInsightsVitals',
					'hasLogs',
					'hasMinifiedStackTrace',
					'hasMonitors',
					'hasNewFeedbacks',
					'hasProfiles',
					'hasReplays',
					'hasSessions',
					'hasTraceMetrics',
					'id',
					'isBookmarked',
					'isInternal',
					'isMember',
					'isPublic',
					'name',
					'platform',
					'slug',
					'status',
				],
				properties: {
					stats: { $ref: 'shared_1facdc9ad1' },
					transactionStats: {
						type: 'array',
						description:
							'Counts of transactions per interval over the requested stats period, as [timestamp, count] pairs. Only included when transaction stats are requested',
						items: {
							type: 'array',
							minLength: 2,
							maxLength: 2,
							items: { type: 'integer' },
						},
					},
					sessionStats: { $ref: 'shared_a4b9c754f9' },
					id: {
						type: 'string',
						description: 'ID of the project',
						pattern: '^[0-9]+$',
					},
					slug: {
						type: 'string',
						description: 'Slug of the project',
						pattern: '^[-a-zA-Z0-9_]+$',
					},
					name: { type: 'string', description: 'Name of the project' },
					platform: {
						type: 'string',
						nullable: true,
						description: 'Platform of the project',
					},
					dateCreated: {
						type: 'string',
						description: 'When the project was created (ISO 8601)',
					},
					isBookmarked: {
						type: 'boolean',
						description: 'Whether the requesting user bookmarked the project',
					},
					isMember: {
						type: 'boolean',
						description:
							'Whether the requesting user is a member of a team with access to the project',
					},
					features: {
						type: 'array',
						description: 'Features enabled for the project',
						items: { type: 'string' },
					},
					firstEvent: {
						type: 'string',
						nullable: true,
						description: 'When the project received its first event (ISO 8601)',
					},
					firstTransactionEvent: {
						type: 'boolean',
						description: 'Whether the project has sent transactions',
					},
					access: {
						type: 'array',
						description:
							'Scopes the requesting user has on the project through team membership and organization role',
						items: { type: 'string' },
					},
					hasAccess: {
						type: 'boolean',
						description:
							'Whether the requesting user has access to the project',
					},
					hasFeedbacks: {
						type: 'boolean',
						description: 'Whether the project has sent user feedback',
					},
					hasFlags: {
						type: 'boolean',
						description: 'Whether the project has sent feature flags',
					},
					hasMinifiedStackTrace: {
						type: 'boolean',
						description:
							'Whether the project has sent an event with a minified stack trace',
					},
					hasMonitors: {
						type: 'boolean',
						description: 'Whether the project has cron monitors',
					},
					hasNewFeedbacks: {
						type: 'boolean',
						description:
							'Whether the project has sent user feedback from the user feedback widget',
					},
					hasProfiles: {
						type: 'boolean',
						description: 'Whether the project has sent profiles',
					},
					hasReplays: {
						type: 'boolean',
						description: 'Whether the project has sent replays',
					},
					hasSessions: {
						type: 'boolean',
						description: 'Whether the project has sent sessions',
					},
					hasInsightsHttp: {
						type: 'boolean',
						description:
							'Whether the project has sent HTTP request spans used by Insights',
					},
					hasInsightsDb: {
						type: 'boolean',
						description:
							'Whether the project has sent database spans used by Insights',
					},
					hasInsightsAssets: {
						type: 'boolean',
						description:
							'Whether the project has sent asset spans used by Insights',
					},
					hasInsightsAppStart: {
						type: 'boolean',
						description:
							'Whether the project has sent app start spans used by Insights',
					},
					hasInsightsScreenLoad: {
						type: 'boolean',
						description:
							'Whether the project has sent screen load spans used by Insights',
					},
					hasInsightsVitals: {
						type: 'boolean',
						description:
							'Whether the project has sent web vitals spans used by Insights',
					},
					hasInsightsCaches: {
						type: 'boolean',
						description:
							'Whether the project has sent cache spans used by Insights',
					},
					hasInsightsQueues: {
						type: 'boolean',
						description:
							'Whether the project has sent queue spans used by Insights',
					},
					hasInsightsAgentMonitoring: {
						type: 'boolean',
						description:
							'Whether the project has sent AI agent spans used by Insights',
					},
					hasInsightsMCP: {
						type: 'boolean',
						description:
							'Whether the project has sent MCP spans used by Insights',
					},
					hasLogs: {
						type: 'boolean',
						description:
							'Whether the project has sent logs. Always true outside sentry.io',
					},
					hasTraceMetrics: {
						type: 'boolean',
						description:
							'Whether the project has sent trace metrics. Always true outside sentry.io',
					},
					isInternal: {
						type: 'boolean',
						description:
							"Whether this is the Sentry install's own internal project",
					},
					isPublic: {
						type: 'boolean',
						description: 'Whether the project is public',
					},
					avatar: { $ref: 'shared_79dc882322' },
					color: {
						type: 'string',
						description:
							'Hex color code for the project, derived from its slug unless set explicitly',
					},
					status: {
						type: 'string',
						description: 'Status of the project: active, deleted, or unknown',
					},
				},
			},
			environments: {
				type: 'array',
				description: 'Environments the monitor has received check-ins for',
				items: {
					type: 'object',
					required: [
						'activeIncident',
						'dateCreated',
						'isMuted',
						'lastCheckIn',
						'name',
						'nextCheckIn',
						'nextCheckInLatest',
						'status',
					],
					properties: {
						name: { type: 'string', description: 'Name of the environment' },
						status: {
							type: 'string',
							description: 'Status of the monitor in the environment',
							enum: [
								'active',
								'disabled',
								'pending_deletion',
								'deletion_in_progress',
								'ok',
								'error',
							],
						},
						isMuted: {
							type: 'boolean',
							description:
								'Whether incidents are muted for the monitor in the environment',
						},
						dateCreated: {
							type: 'string',
							description: 'When the monitor was created (ISO 8601)',
						},
						lastCheckIn: {
							type: 'string',
							nullable: true,
							description:
								'When the most recent check-in was received, not counting missed check-ins (ISO 8601)',
						},
						nextCheckIn: {
							type: 'string',
							nullable: true,
							description: 'When the next check-in is expected (ISO 8601)',
						},
						nextCheckInLatest: {
							type: 'string',
							nullable: true,
							description:
								'Latest time the next check-in can arrive before it counts as missed (ISO 8601)',
						},
						activeIncident: {
							type: 'object',
							nullable: true,
							description:
								"Unresolved incident for the monitor in the environment. Null when there's none",
							required: [
								'brokenNotice',
								'resolvingTimestamp',
								'startingTimestamp',
							],
							properties: {
								startingTimestamp: {
									type: 'string',
									nullable: true,
									description: 'When the incident started (ISO 8601)',
								},
								resolvingTimestamp: {
									type: 'string',
									nullable: true,
									description: 'When the incident was resolved (ISO 8601)',
								},
								brokenNotice: {
									type: 'object',
									nullable: true,
									description:
										"Details of the broken monitor notice for the incident. Null when there's none",
									required: [
										'environmentMutedTimestamp',
										'userNotifiedTimestamp',
									],
									properties: {
										userNotifiedTimestamp: {
											type: 'string',
											nullable: true,
											description:
												'When users were notified that the monitor environment looks broken (ISO 8601)',
										},
										environmentMutedTimestamp: {
											type: 'string',
											nullable: true,
											description:
												'When the broken monitor environment was muted (ISO 8601)',
										},
									},
								},
							},
						},
					},
				},
			},
			owner: {
				type: 'object',
				nullable: true,
				description:
					"Team or user that owns the monitor. Null when there's no owner",
				required: ['id', 'name', 'type'],
				properties: {
					type: {
						type: 'string',
						description: 'Whether the actor is a user or a team',
						enum: ['user', 'team'],
					},
					id: { type: 'string', description: 'ID of the user or team' },
					name: {
						type: 'string',
						description: 'Display name of the user, or slug of the team',
					},
					email: {
						type: 'string',
						description: 'Email address of the user. Only set for users',
					},
				},
			},
		},
	}),
	MonitorDataSourceValidator: () => ({
		type: 'object',
		description:
			'Data source validator for cron monitors. This handles creating/updating the Monitor when a detector is created/updated.',
		required: ['config'],
		properties: {
			name: {
				type: 'string',
				description: 'Name of the monitor. Used for notifications.',
				maxLength: 128,
			},
			slug: {
				type: 'string',
				description:
					'Uniquely identifies your monitor within your organization.',
				maxLength: 50,
				pattern: '^[-a-zA-Z0-9_]+$',
			},
			status: { type: 'string' },
			owner: { type: 'string', nullable: true },
			is_muted: { type: 'boolean' },
			config: { type: 'object', additionalProperties: {} },
		},
	}),
	MonitorList: () => ({ type: 'array', items: { $ref: 'Monitor' } }),
	NotebookBlockResponse: () => ({
		type: 'object',
		description:
			'Notebook block. version is the block concurrency token; dependencies are block IDs and parameterKeys reference notebook parameters. output is the latest successful result and may remain available during a rerun; currentExecution describes the latest attempt. Poll execution details for transcript and pending input. producerKey and producerRevision are set on blocks a producer wrote.',
		required: [
			'config',
			'content',
			'createdBy',
			'currentExecution',
			'dependencies',
			'display',
			'generatedContent',
			'generationPrompt',
			'id',
			'kind',
			'lastEditedBy',
			'output',
			'outputStatus',
			'parameterKeys',
			'position',
			'producerKey',
			'producerRevision',
			'staleAt',
			'title',
			'version',
		],
		properties: {
			id: { type: 'string', description: 'The block ID' },
			position: {
				type: 'integer',
				description: "The block's position in the notebook, starting at 0",
			},
			kind: {
				type: 'string',
				description: 'text for Markdown, or query for a data query',
			},
			title: { type: 'string', description: 'The block title. May be empty' },
			content: {
				type: 'string',
				description:
					"The block's content: Markdown for text, the query for query",
			},
			generationPrompt: {
				type: 'string',
				description: 'Instructions used when running the block',
			},
			generatedContent: {
				type: 'string',
				description: 'The latest generated content, before anyone edited it',
			},
			output: {
				description:
					'The latest successful result. Text blocks have schemaVersion and markdown',
				anyOf: [
					{ type: 'object', nullable: true, additionalProperties: true },
					{ type: 'array', items: {} },
					{ type: 'string' },
					{ type: 'number' },
					{ type: 'boolean' },
				],
			},
			outputStatus: {
				type: 'string',
				description: 'available, notRun, or the status of the latest execution',
			},
			currentExecution: {
				type: 'object',
				nullable: true,
				description: 'The latest execution, if the block has run',
				required: [
					'completedAt',
					'error',
					'executor',
					'id',
					'schemaVersion',
					'startedAt',
					'status',
				],
				properties: {
					id: { type: 'string', description: 'The execution ID' },
					status: { type: 'string', description: 'The execution status' },
					executor: { type: 'string', description: 'What ran the block' },
					schemaVersion: {
						type: 'integer',
						description: "The version of the result's schema",
					},
					startedAt: {
						type: 'string',
						nullable: true,
						description: 'When the execution started',
					},
					completedAt: {
						type: 'string',
						nullable: true,
						description: 'When the execution finished, if it has',
					},
					error: {
						description: 'What went wrong, if the execution failed',
						anyOf: [
							{ type: 'object', nullable: true, additionalProperties: true },
							{ type: 'array', items: {} },
							{ type: 'string' },
							{ type: 'number' },
							{ type: 'boolean' },
						],
					},
				},
			},
			config: {
				type: 'object',
				description: 'How the block runs, such as auto-run',
				additionalProperties: {
					description: 'Any JSON value',
					anyOf: [
						{ type: 'object', nullable: true, additionalProperties: true },
						{ type: 'array', items: {} },
						{ type: 'string' },
						{ type: 'number' },
						{ type: 'boolean' },
					],
				},
			},
			display: {
				type: 'object',
				description:
					'How the block is shown. Text uses type markdown; query uses table, line, bar, or area',
				additionalProperties: {
					description: 'Any JSON value',
					anyOf: [
						{ type: 'object', nullable: true, additionalProperties: true },
						{ type: 'array', items: {} },
						{ type: 'string' },
						{ type: 'number' },
						{ type: 'boolean' },
					],
				},
			},
			dependencies: {
				type: 'array',
				description: 'The IDs of blocks this block depends on',
				items: { type: 'string' },
			},
			parameterKeys: {
				type: 'array',
				description: 'The keys of the parameters the block uses',
				items: { type: 'string' },
			},
			version: {
				type: 'integer',
				description:
					"The block's concurrency token. Send it as version with a change",
			},
			staleAt: {
				type: 'string',
				nullable: true,
				description:
					'When an input changed after the output was made, if one did',
			},
			createdBy: {
				type: 'string',
				nullable: true,
				description: 'The ID of the user who added the block, if a user did',
			},
			lastEditedBy: {
				type: 'string',
				nullable: true,
				description:
					'The ID of the user who last edited the block, if a user did',
			},
			producerKey: {
				type: 'string',
				nullable: true,
				description: "The producer's key for the block, if a producer wrote it",
			},
			producerRevision: {
				type: 'integer',
				nullable: true,
				description:
					"The producer's revision for the block, if a producer wrote it",
			},
		},
	}),
	NotebookDetailsResponse: () => ({
		type: 'object',
		description:
			"Full notebook with ordered active blocks, parameter definitions and saved values, project IDs, and source context. source.snapshot is present only for source-backed investigations. actionRequests has Seer's action requests that aren't superseded, plus stale ones while Seer re-checks them, newest report first, with that report's primary at the top.",
		required: [
			'actionRequests',
			'blockCount',
			'blocks',
			'createdBy',
			'creator',
			'dateCreated',
			'dateUpdated',
			'filters',
			'id',
			'isFavorited',
			'orchestration',
			'parameters',
			'projectIds',
			'source',
			'sourceType',
			'status',
			'summary',
			'summaryDescription',
			'template',
			'title',
			'titleGeneration',
			'version',
		],
		properties: {
			id: { type: 'string', description: 'The notebook ID' },
			title: { type: 'string', description: 'The notebook title' },
			summary: {
				type: 'string',
				nullable: true,
				description: 'A one-line summary of the notebook, if one was generated',
			},
			summaryDescription: {
				type: 'string',
				nullable: true,
				description: 'A longer summary of the notebook, if one was generated',
			},
			status: {
				type: 'string',
				description: 'active or archived. Archived notebooks are read-only',
			},
			sourceType: {
				type: 'string',
				description: 'What the notebook is about: manual, or a source type',
			},
			createdBy: {
				type: 'string',
				nullable: true,
				description:
					'The ID of the user who created the notebook, if a user did',
			},
			creator: {
				type: 'object',
				nullable: true,
				description: 'The user or service account that created the notebook',
				required: ['id', 'type'],
				properties: {
					type: {
						type: 'string',
						description:
							'Whether a user or a service account created the notebook',
						enum: [
							'user',
							'service_account',
							'system',
							'integration',
							'agent',
							'unknown',
						],
					},
					id: {
						type: 'string',
						description:
							'The ID of the user or service account that created the notebook',
					},
				},
			},
			dateCreated: {
				type: 'string',
				description: 'When the notebook was created',
			},
			dateUpdated: {
				type: 'string',
				description: 'When the notebook last changed',
			},
			version: {
				type: 'integer',
				description:
					"The notebook's concurrency token. Send it as notebookVersion with a change",
			},
			blockCount: {
				type: 'integer',
				description: 'The number of blocks the notebook has',
			},
			isFavorited: {
				type: 'boolean',
				description: 'Whether the requesting user favorited the notebook',
			},
			titleGeneration: {
				type: 'object',
				description: 'The state of automatic title generation',
				required: ['status'],
				properties: {
					status: {
						type: 'string',
						nullable: true,
						description:
							"The state of automatic title generation, or null if it hasn't run",
					},
				},
			},
			orchestration: {
				type: 'object',
				nullable: true,
				description: "The agent's run for the notebook, if it has one",
				required: ['heartbeatAt', 'notebookRevision', 'phase', 'status'],
				properties: {
					phase: {
						type: 'string',
						description: "The phase the agent's run is in",
					},
					status: {
						type: 'string',
						description: "The status of the agent's run",
					},
					heartbeatAt: {
						type: 'string',
						nullable: true,
						description: 'When the run last reported progress',
					},
					notebookRevision: {
						type: 'integer',
						description:
							"How many times the run has changed the notebook's report",
					},
				},
			},
			template: {
				type: 'object',
				nullable: true,
				description: 'The template the notebook started from, if any',
				required: ['key', 'version'],
				properties: {
					key: {
						type: 'string',
						nullable: true,
						description:
							'The key of the template the notebook started from, if any',
					},
					version: {
						type: 'integer',
						nullable: true,
						description: 'The version of that template, if any',
					},
				},
			},
			source: {
				type: 'object',
				description: 'What the notebook is about',
				required: ['ref', 'revision', 'type'],
				properties: {
					snapshot: {
						type: 'object',
						description:
							'What Sentry knew about the source when the notebook started. Only on source-backed notebooks',
						additionalProperties: {
							description: 'Any JSON value',
							anyOf: [
								{ type: 'object', nullable: true, additionalProperties: true },
								{ type: 'array', items: {} },
								{ type: 'string' },
								{ type: 'number' },
								{ type: 'boolean' },
							],
						},
					},
					type: {
						type: 'string',
						description:
							'The source type: manual, or the type of what the notebook is about',
					},
					ref: {
						type: 'object',
						description:
							'The identifying fields of the source, such as an issue ID. Empty for a manual notebook',
						additionalProperties: {
							description: 'Any JSON value',
							anyOf: [
								{ type: 'object', nullable: true, additionalProperties: true },
								{ type: 'array', items: {} },
								{ type: 'string' },
								{ type: 'number' },
								{ type: 'boolean' },
							],
						},
					},
					revision: {
						type: 'integer',
						nullable: true,
						description:
							"The notebook's revision for its source. A new revision starts once the previous one is archived. Null for a manual notebook",
					},
				},
			},
			filters: {
				type: 'object',
				description: 'Saved filters, stored with their original keys',
				additionalProperties: {
					description: 'Any JSON value',
					anyOf: [
						{ type: 'object', nullable: true, additionalProperties: true },
						{ type: 'array', items: {} },
						{ type: 'string' },
						{ type: 'number' },
						{ type: 'boolean' },
					],
				},
			},
			projectIds: {
				type: 'array',
				description: 'The IDs of the projects the notebook covers',
				items: { type: 'integer' },
			},
			parameters: {
				type: 'array',
				description: "The notebook's parameters, in order",
				items: {
					type: 'object',
					description:
						'Parameter definition and saved override. type and constraints govern accepted values; defaultValue and savedValue may be null. Use key in the parameter-values update request.',
					required: [
						'constraints',
						'defaultValue',
						'description',
						'id',
						'key',
						'label',
						'position',
						'required',
						'savedValue',
						'source',
						'type',
						'version',
					],
					properties: {
						id: { type: 'string', description: 'The parameter ID' },
						key: {
							type: 'string',
							description: 'The key blocks use to refer to the parameter',
						},
						label: {
							type: 'string',
							description: "The parameter's display name",
						},
						description: {
							type: 'string',
							description: 'What the parameter is for',
						},
						type: {
							type: 'string',
							description: 'The type of value the parameter takes',
						},
						required: {
							type: 'boolean',
							description: 'Whether the parameter needs a value',
						},
						constraints: {
							type: 'object',
							description: "Limits on the parameter's value, by type",
							additionalProperties: {
								description: 'Any JSON value',
								anyOf: [
									{
										type: 'object',
										nullable: true,
										additionalProperties: true,
									},
									{ type: 'array', items: {} },
									{ type: 'string' },
									{ type: 'number' },
									{ type: 'boolean' },
								],
							},
						},
						defaultValue: {
							description: 'The value used when none is saved',
							anyOf: [
								{ type: 'object', nullable: true, additionalProperties: true },
								{ type: 'array', items: {} },
								{ type: 'string' },
								{ type: 'number' },
								{ type: 'boolean' },
							],
						},
						savedValue: {
							description: 'The saved value, or null',
							anyOf: [
								{ type: 'object', nullable: true, additionalProperties: true },
								{ type: 'array', items: {} },
								{ type: 'string' },
								{ type: 'number' },
								{ type: 'boolean' },
							],
						},
						source: {
							type: 'string',
							description: 'Who defined the parameter',
						},
						position: {
							type: 'integer',
							description: "The parameter's position in the notebook",
						},
						version: {
							type: 'integer',
							description: "The parameter's concurrency token",
						},
					},
				},
			},
			blocks: {
				type: 'array',
				description: "The notebook's blocks, in order",
				items: { $ref: 'NotebookBlockResponse' },
			},
			actionRequests: {
				type: 'array',
				description: 'Steps the agent suggests, newest report first',
				items: {
					type: 'object',
					description:
						"A step Seer suggests. `primary` marks the recommended next step after a run, and `anchor` puts a request under a block or hypothesis. `action` is Seer's payload, or null when it's only advice. `canApply` says whether this viewer can apply it now, and `cannotApplyReason` says why not. What's in `appliedDetails` depends on the action kind, and `appliedBy` is null when Sentry applied it...",
					required: [
						'action',
						'anchor',
						'appliedBy',
						'appliedDetails',
						'canApply',
						'cannotApplyReason',
						'dateApplied',
						'dateCreated',
						'error',
						'followUp',
						'id',
						'impact',
						'key',
						'primary',
						'rationale',
						'reason',
						'reportRevision',
						'state',
						'title',
					],
					properties: {
						id: { type: 'string', description: 'The action request ID' },
						key: {
							type: 'string',
							description: "The agent's key for the request",
						},
						reportRevision: {
							type: 'integer',
							description: 'The report revision that suggested it',
						},
						primary: {
							type: 'boolean',
							description: "Whether it's the recommended next step",
						},
						anchor: {
							type: 'object',
							nullable: true,
							description:
								'The block or hypothesis the request is under, if any',
							required: ['blockId', 'id', 'type'],
							properties: {
								type: { type: 'string', description: 'block or hypothesis' },
								id: {
									type: 'string',
									description: "The agent's ID for the block or hypothesis",
								},
								blockId: {
									type: 'string',
									nullable: true,
									description:
										'The ID of the block the request is under, if it still exists',
								},
							},
						},
						title: {
							type: 'string',
							description: 'A short title for the step',
						},
						rationale: {
							type: 'string',
							description: 'Why the agent suggests it',
						},
						impact: {
							type: 'string',
							nullable: true,
							description: 'What the step would change, if the agent said',
						},
						state: {
							type: 'string',
							description:
								'suggested, applied, failed, superseded, or withdrawn',
						},
						reason: {
							type: 'string',
							nullable: true,
							description:
								"Why the request is in its state, if there's a reason",
						},
						action: {
							type: 'object',
							nullable: true,
							description:
								"The agent's action payload, or null when the request is only advice",
							additionalProperties: {
								description: 'Any JSON value',
								anyOf: [
									{
										type: 'object',
										nullable: true,
										additionalProperties: true,
									},
									{ type: 'array', items: {} },
									{ type: 'string' },
									{ type: 'number' },
									{ type: 'boolean' },
								],
							},
						},
						canApply: {
							type: 'boolean',
							description: 'Whether the requesting user can apply it now',
						},
						cannotApplyReason: {
							type: 'string',
							nullable: true,
							description:
								"Why the requesting user can't apply it, if they can't",
							enum: [
								'investigation_archived',
								'not_suggested',
								'unsupported_action',
								'no_access',
								'not_target_detector',
								'detector_not_found',
								'permission_denied',
								'dynamic_detector',
								null,
							],
						},
						appliedBy: {
							type: 'object',
							nullable: true,
							description:
								'The user who applied it. Null when Sentry applied it',
							required: [
								'avatarUrl',
								'dateJoined',
								'email',
								'emails',
								'experiments',
								'has2fa',
								'hasPasswordAuth',
								'id',
								'isActive',
								'isManaged',
								'isStaff',
								'isSuperuser',
								'isSuspended',
								'lastActive',
								'lastLogin',
								'name',
								'username',
							],
							properties: {
								identities: { $ref: 'shared_764260911b' },
								avatar: { $ref: 'shared_038aa9ad73' },
								authenticators: { $ref: 'shared_df4c1a5c20' },
								canReset2fa: {
									type: 'boolean',
									description:
										"Whether the organization can reset the user's two-factor authentication. True only if the user is a member of exactly one active organization",
								},
								id: {
									type: 'string',
									description: 'User ID',
									pattern: '^[0-9]+$',
								},
								name: {
									type: 'string',
									description:
										"Display name: the user's name, or their email or username if no name is set",
								},
								username: { type: 'string', description: 'Username' },
								email: { type: 'string', description: 'Primary email address' },
								avatarUrl: {
									type: 'string',
									description: 'Gravatar URL for the primary email address',
								},
								isActive: {
									type: 'boolean',
									description: 'Whether the account is active',
								},
								isSuspended: {
									type: 'boolean',
									description:
										"Whether the account is suspended. Suspended users can't sign in",
								},
								hasPasswordAuth: {
									type: 'boolean',
									description: 'Whether the user has a password set',
								},
								isManaged: {
									type: 'boolean',
									description:
										'Whether the account is managed, which stops the user from changing their username, password and similar details',
								},
								dateJoined: {
									type: 'string',
									description: 'When the account was created',
								},
								lastLogin: {
									type: 'string',
									nullable: true,
									description: 'When the user last signed in, or null',
								},
								has2fa: {
									type: 'boolean',
									description:
										'Whether the user has two-factor authentication enabled',
								},
								lastActive: {
									type: 'string',
									nullable: true,
									description: 'When the user was last active, or null',
								},
								isSuperuser: {
									type: 'boolean',
									description: 'Whether the user is a superuser',
								},
								isStaff: {
									type: 'boolean',
									description: 'Whether the user has staff status',
								},
								experiments: {
									type: 'object',
									description: 'Deprecated. Always an empty object',
									additionalProperties: { type: 'string' },
								},
								emails: { $ref: 'shared_3a50c791f6' },
							},
						},
						appliedDetails: {
							description:
								'What applying it changed. The fields depend on the action',
							anyOf: [
								{
									type: 'object',
									required: ['detectorId', 'detectorName', 'fields'],
									properties: {
										detectorId: {
											type: 'string',
											description: 'The ID of the monitor that was changed',
										},
										detectorName: {
											type: 'string',
											description: 'The name of the monitor that was changed',
										},
										fields: {
											type: 'array',
											description: 'The monitor settings that were changed',
											items: { type: 'string' },
										},
									},
								},
								{
									type: 'object',
									required: ['provider'],
									properties: {
										provider: {
											type: 'string',
											description: 'The telemetry provider that was connected',
											enum: ['datadog', 'gcp'],
										},
									},
								},
								{ type: 'null' },
							],
						},
						dateApplied: {
							type: 'string',
							nullable: true,
							description: 'When it was applied',
						},
						error: {
							type: 'object',
							nullable: true,
							description: 'What went wrong, if applying it failed',
							required: ['code'],
							properties: {
								code: {
									type: 'string',
									description: 'The error code',
									enum: [
										'already_applied',
										'withdrawn',
										'stale',
										'validation_failed',
										'action_changed',
										'not_stale',
										'not_retryable',
									],
								},
								current: {
									type: 'object',
									description:
										'The current values of the settings the action would change',
									additionalProperties: {
										anyOf: [
											{ type: 'integer' },
											{ type: 'number' },
											{ type: 'string' },
											{ type: 'null' },
										],
									},
								},
								messages: {
									type: 'array',
									description: 'Messages that explain the error',
									items: { type: 'string' },
								},
							},
						},
						followUp: {
							type: 'object',
							nullable: true,
							description:
								'The re-check or re-run Sentry sent the agent, if any',
							required: ['reason', 'rerun', 'retryable', 'status'],
							properties: {
								status: {
									type: 'string',
									description: 'Where the follow-up is',
									enum: ['accepted', 'dispatched', 'acknowledged', 'failed'],
								},
								reason: {
									type: 'string',
									nullable: true,
									description:
										'Why the agent turned down or dropped the follow-up, if it did',
									enum: [
										'workflow_version_conflict',
										'idempotency_conflict',
										'invalid_command_target',
										'action_requests_report_changed',
										'run_cancelled',
										'run_failed',
										'provider_not_connected',
										'provider_already_used',
										null,
									],
								},
								rerun: {
									type: 'string',
									nullable: true,
									description:
										'What the agent did with a re-run. Null for a re-check',
									enum: ['started', 'held', 'skipped', null],
								},
								retryable: {
									type: 'boolean',
									description: 'Whether the requesting user can send it again',
								},
							},
						},
						dateCreated: {
							type: 'string',
							description: 'When the agent suggested it',
						},
					},
				},
			},
		},
	}),
	OrgAuthToken: () => ({
		type: 'object',
		required: [
			'dateCreated',
			'dateLastUsed',
			'id',
			'name',
			'projectLastUsedId',
			'scopes',
			'tokenLastCharacters',
		],
		properties: {
			id: { type: 'string', description: 'ID of the org auth token' },
			name: { type: 'string', description: 'Name of the org auth token' },
			scopes: {
				type: 'array',
				description: 'Scopes granted to the token, such as org:ci',
				items: { type: 'string' },
			},
			tokenLastCharacters: {
				type: 'string',
				nullable: true,
				description:
					'Last four characters of the token, to tell tokens apart, or null',
			},
			dateCreated: {
				type: 'string',
				description: 'When the token was created',
			},
			dateLastUsed: {
				type: 'string',
				nullable: true,
				description: 'When the token last authenticated a request, or null',
			},
			projectLastUsedId: {
				type: 'string',
				nullable: true,
				description: 'ID of the project the token was last used with, or null',
			},
			token: {
				type: 'string',
				description:
					"The full token. Only included in the response that creates the token, and can't be retrieved again",
			},
		},
	}),
	OrgAuthTokenListResponse: () => ({
		type: 'array',
		items: { $ref: 'OrgAuthToken' },
	}),
	OrganizationCodeMappingResponse: () => ({
		type: 'object',
		required: [
			'automaticallyGenerated',
			'defaultBranch',
			'hasCodeOwner',
			'id',
			'integrationId',
			'projectId',
			'projectSlug',
			'provider',
			'repoId',
			'repoName',
			'sourceRoot',
			'stackRoot',
		],
		properties: {
			id: { type: 'string', description: 'ID of the code mapping' },
			projectId: { type: 'string', description: 'ID of the project' },
			projectSlug: { type: 'string', description: 'Slug of the project' },
			repoId: { type: 'string', description: 'ID of the repository' },
			repoName: { type: 'string', description: 'Name of the repository' },
			integrationId: {
				type: 'string',
				nullable: true,
				description: "ID of the repository's integration",
			},
			provider: { $ref: 'shared_c2c9fdab64' },
			stackRoot: {
				type: 'string',
				description: 'Stack trace path prefix that the mapping replaces',
			},
			sourceRoot: {
				type: 'string',
				description: 'Repository path prefix that replaces the stack root',
			},
			defaultBranch: {
				type: 'string',
				nullable: true,
				description: 'Branch to link source files on',
			},
			automaticallyGenerated: {
				type: 'boolean',
				description: 'Whether Sentry created the mapping automatically',
			},
			hasCodeOwner: {
				type: 'boolean',
				description: 'Whether the mapping has a CODEOWNERS file linked',
			},
		},
	}),
	OrganizationCodeOwnersAssociationsResponse: () => ({
		type: 'object',
		additionalProperties: {
			type: 'object',
			required: ['associations', 'errors'],
			properties: {
				associations: {
					type: 'object',
					description:
						"Sentry user or team for each owner in the CODEOWNERS file, keyed by the owner's name in the file",
					additionalProperties: { type: 'string' },
				},
				errors: {
					type: 'object',
					description:
						"Owners in the CODEOWNERS file that couldn't be associated, by reason",
					required: [
						'missing_external_teams',
						'missing_external_users',
						'missing_user_emails',
						'teams_without_access',
						'users_without_access',
					],
					properties: {
						missing_user_emails: {
							type: 'array',
							description:
								'Email owners in the CODEOWNERS file with no matching Sentry user',
							items: { type: 'string' },
						},
						missing_external_users: {
							type: 'array',
							description:
								'User owners in the CODEOWNERS file with no external user mapping',
							items: { type: 'string' },
						},
						missing_external_teams: {
							type: 'array',
							description:
								'Team owners in the CODEOWNERS file with no external team mapping',
							items: { type: 'string' },
						},
						teams_without_access: {
							type: 'array',
							description:
								"Teams in the CODEOWNERS file that don't have access to the project",
							items: { type: 'string' },
						},
						users_without_access: {
							type: 'array',
							description:
								"Users in the CODEOWNERS file who aren't members of a team with access to the project",
							items: { type: 'string' },
						},
					},
				},
			},
		},
	}),
	OrganizationConfigIntegrationsEndpointResponse: () => ({
		type: 'object',
		required: ['providers'],
		properties: {
			providers: {
				type: 'array',
				description: 'Integration providers available to the organization',
				items: {
					type: 'object',
					required: [
						'canAdd',
						'canDisable',
						'features',
						'key',
						'metadata',
						'name',
						'slug',
					],
					properties: {
						key: {
							type: 'string',
							description: 'Key of the integration provider, such as github',
						},
						slug: {
							type: 'string',
							description: 'Slug of the integration provider, same as key',
						},
						name: {
							type: 'string',
							description: 'Display name of the integration provider',
						},
						metadata: {
							type: 'object',
							nullable: true,
							description:
								'Provider metadata, such as description, author, source URL and setup details',
							required: [
								'aspects',
								'author',
								'description',
								'features',
								'issue_url',
								'noun',
								'source_url',
							],
							properties: {
								description: {
									type: 'string',
									description: 'Description of the integration, in Markdown',
								},
								features: {
									type: 'array',
									description: 'Features the integration provides',
									items: {
										type: 'object',
										required: ['description', 'featureGate'],
										properties: {
											description: {
												type: 'string',
												description: 'Description of the feature, in Markdown',
											},
											featureGate: {
												type: 'string',
												nullable: true,
												description:
													'Organization feature flag that gates the feature, such as integrations-commits',
											},
										},
									},
								},
								author: {
									type: 'string',
									description: 'Author of the integration',
								},
								noun: {
									type: 'string',
									description:
										'Noun for one installation, such as Installation or Account',
								},
								issue_url: {
									type: 'string',
									description: 'URL to report problems with the integration',
								},
								source_url: {
									type: 'string',
									description: "URL of the integration's source or docs",
								},
								aspects: { $ref: 'shared_b9c25a1c72' },
							},
						},
						canAdd: {
							type: 'boolean',
							description:
								'Whether the integration can be installed from Sentry',
						},
						canDisable: {
							type: 'boolean',
							description:
								'Whether the integration must be uninstalled from the provider instead of in Sentry',
						},
						features: {
							type: 'array',
							description:
								'Features the integration provider supports, such as issue-basic or commits',
							items: { type: 'string' },
						},
					},
				},
			},
		},
	}),
	OrganizationEnvironmentResponse: () => ({
		type: 'array',
		items: {
			type: 'object',
			required: ['id', 'name'],
			properties: {
				id: {
					type: 'string',
					description: 'ID of the environment',
					pattern: '^[0-9]+$',
				},
				name: { type: 'string', description: 'Name of the environment' },
			},
		},
	}),
	OrganizationEventsDroppedResponse: () => ({
		type: 'object',
		required: ['acceptedEvents', 'droppedEvents', 'meta'],
		properties: {
			meta: {
				type: 'object',
				description: 'Metadata about the query',
				required: ['dataset', 'end', 'interval', 'start', 'suppressedDrops'],
				properties: {
					dataset: { type: 'string', description: 'Dataset that was queried' },
					start: {
						type: 'number',
						description:
							'Start of the queried time range, in milliseconds since the Unix epoch',
					},
					end: {
						type: 'number',
						description:
							'End of the queried time range, in milliseconds since the Unix epoch',
					},
					interval: {
						type: 'number',
						description: 'Width of each bucket, in milliseconds',
					},
					suppressedDrops: {
						type: 'array',
						description:
							'Dropped volume withheld from `droppedEvents` because it is a known SDK misreport',
						items: {
							type: 'object',
							description:
								'Drop volume withheld from the dropped annotations as a known misreport.',
							required: ['category', 'cause', 'count', 'outcome', 'reason'],
							properties: {
								cause: {
									type: 'string',
									description:
										'Why the drop volume was withheld, such as `js_sdk_below_11`',
								},
								category: {
									type: 'string',
									description: 'Data category of the withheld events',
								},
								outcome: {
									type: 'string',
									description: 'Outcome of the withheld events',
								},
								reason: {
									type: 'string',
									description: 'Reason for the outcome of the withheld events',
								},
								count: {
									type: 'integer',
									description: 'Number of withheld events',
								},
							},
						},
					},
				},
			},
			droppedEvents: {
				type: 'array',
				description:
					'Dropped event volume, one entry per bucket, outcome and reason',
				items: { $ref: 'shared_9ce5818f47' },
			},
			acceptedEvents: {
				type: 'array',
				description: 'Accepted event volume, one entry per bucket',
				items: { $ref: 'shared_9ce5818f47' },
			},
		},
	}),
	OrganizationEventsResponseDict: () => ({
		type: 'object',
		required: ['data', 'meta'],
		properties: {
			data: {
				type: 'array',
				description:
					'Rows returned by the query, keyed by the requested fields',
				items: { type: 'object', additionalProperties: {} },
			},
			meta: {
				type: 'object',
				description:
					'Meta envelope emitted by `handle_results_with_meta` and the empty-projects short-circuit. Every key is optional because the path that emits it depends on flags (`standard_meta`, debug, dataset) — the no-projects path only carries `tips`, the standard path carries everything below.',
				properties: {
					fields: {
						type: 'object',
						description: 'Type of each returned field, keyed by field name',
						additionalProperties: { type: 'string' },
					},
					units: {
						type: 'object',
						description:
							'Unit of each returned field, keyed by field name, or null if the field has no unit',
						additionalProperties: { type: 'string', nullable: true },
					},
					tips: {
						type: 'object',
						description:
							'Suggestions for improving the query, under the `query` and `columns` keys',
						additionalProperties: { type: 'string' },
					},
					datasetReason: {
						type: 'string',
						description:
							'Why the query ran on a different dataset than requested, or unchanged',
					},
					isMetricsData: {
						type: 'boolean',
						description: 'Whether the results came from metrics data',
					},
					isMetricsExtractedData: {
						type: 'boolean',
						description:
							'Whether the results came from metrics extracted on demand',
					},
					dataset: { type: 'string', description: 'Dataset that was queried' },
					discoverSplitDecision: {
						type: 'string',
						description:
							'Dataset the results were taken from when a Discover dashboard widget query was split between errors and transactions',
						enum: ['error-events', 'transaction-like'],
					},
					dataScanned: {
						type: 'string',
						description:
							'Whether the query scanned the `full` data set or only a `partial` sample',
					},
					bytesScanned: {
						type: 'integer',
						description: 'Number of bytes the query scanned',
					},
					routingHint: {
						type: 'string',
						description:
							'Opaque routing hint of an EAP table query. Pass it unchanged as routing_hint when fetching item details for a row',
					},
					debug_info: {
						description:
							'Debug information about the query. Only present when `debug` is passed',
					},
					ingestion: { $ref: 'shared_ee1e22223c' },
				},
			},
		},
	}),
	OrganizationEventsTimeseriesResponse: () => ({
		type: 'object',
		required: ['timeSeries'],
		properties: {
			meta: {
				type: 'object',
				description: 'Metadata about the query',
				required: ['dataset', 'end', 'start'],
				properties: {
					dataset: { type: 'string', description: 'Dataset that was queried' },
					start: {
						type: 'number',
						description:
							'Start of the queried time range, in milliseconds since the Unix epoch',
					},
					end: {
						type: 'number',
						description:
							'End of the queried time range, in milliseconds since the Unix epoch',
					},
					ingestion: { $ref: 'shared_ee1e22223c' },
				},
			},
			timeSeries: {
				type: 'array',
				description: 'Series returned by the query, one per y-axis and group',
				items: {
					type: 'object',
					required: ['meta', 'values', 'yAxis'],
					properties: {
						values: {
							type: 'array',
							description: 'Buckets in the series, in time order',
							items: {
								type: 'object',
								required: ['incomplete', 'timestamp', 'value'],
								properties: {
									timestamp: {
										type: 'number',
										description:
											'Start of the bucket, in milliseconds since the Unix epoch',
									},
									value: {
										type: 'number',
										nullable: true,
										description:
											'Value of the aggregate for this bucket, or null if there is no data',
									},
									incomplete: {
										type: 'boolean',
										description: 'Whether this bucket may hold incomplete data',
									},
									comparisonValue: {
										type: 'number',
										nullable: true,
										description:
											'Value of the aggregate for the same bucket in the comparison period',
									},
									filled: {
										type: 'boolean',
										description:
											'Whether this value was filled in by a fill transformation',
									},
									smoothed: {
										type: 'boolean',
										description:
											'Whether this value was produced by a smoothing transformation',
									},
									comparisonFilled: {
										type: 'boolean',
										description:
											'Whether the comparison value was filled in by a fill transformation',
									},
									comparisonSmoothed: {
										type: 'boolean',
										description:
											'Whether the comparison value was produced by a smoothing transformation',
									},
									sampleCount: {
										type: 'number',
										description:
											'Number of sampled rows that make up this bucket',
									},
									sampleRate: {
										type: 'number',
										nullable: true,
										description:
											'Sampling rate of the data in this bucket, or null if the bucket has no data',
									},
									confidence: {
										type: 'string',
										nullable: true,
										description:
											'Confidence in the extrapolated value: `low` or `high`',
										enum: ['low', 'high', null],
									},
									incompleteReason: {
										type: 'string',
										description:
											'Why the bucket is incomplete: `NOT_ELAPSED`, `INGESTION_PENDING` or `OUTSIDE_RETENTION`',
									},
								},
							},
						},
						yAxis: {
							type: 'string',
							description: 'Aggregate this series plots, such as `count()`',
						},
						groupBy: {
							type: 'array',
							description:
								'Fields and values that identify this series when results are grouped',
							items: {
								type: 'object',
								required: ['key', 'value'],
								properties: {
									key: {
										type: 'string',
										description: 'Name of the field this series is grouped by',
									},
									value: {
										description: 'Value of the grouped field for this series',
										anyOf: [
											{ type: 'string' },
											{ type: 'number' },
											{ type: 'null' },
										],
									},
								},
							},
						},
						meta: {
							type: 'object',
							description: 'Metadata about the series',
							required: ['interval', 'valueType', 'valueUnit'],
							properties: {
								order: {
									type: 'integer',
									description:
										'Position of this series among the top events series',
								},
								isOther: {
									type: 'boolean',
									description:
										'Whether this series aggregates all events outside the top events',
								},
								valueUnit: {
									type: 'string',
									nullable: true,
									description:
										'Unit of the values, such as `millisecond` or `byte`, or null if they have no unit',
								},
								dataScanned: {
									type: 'string',
									description:
										'Whether the query scanned the `full` data set or only a `partial` sample',
									enum: ['partial', 'full'],
								},
								valueType: {
									type: 'string',
									description:
										'Type of the values, such as `integer`, `duration` or `size`',
								},
								interval: {
									type: 'number',
									description: 'Width of each bucket, in milliseconds',
								},
							},
						},
					},
				},
			},
		},
	}),
	OrganizationGroupIndexGetResponse: () => ({
		type: 'array',
		items: {
			type: 'object',
			required: ['id'],
			properties: {
				id: { type: 'string', description: 'ID of the issue' },
				shareId: {
					type: 'string',
					nullable: true,
					description:
						"ID used in the issue's public share URL. Null when the issue isn't shared",
				},
				shortId: {
					type: 'string',
					nullable: true,
					description: 'Short ID of the issue, such as PROJECT-1A',
				},
				title: { type: 'string', description: 'Title of the issue' },
				culprit: {
					type: 'string',
					nullable: true,
					description: 'Function or module where the issue occurs',
				},
				permalink: {
					type: 'string',
					description: 'URL of the issue in Sentry',
				},
				logger: {
					type: 'string',
					nullable: true,
					description: "Logger of the issue's events",
				},
				level: {
					type: 'string',
					description: 'Severity level of the issue',
					enum: [
						'sample',
						'debug',
						'info',
						'warning',
						'error',
						'fatal',
						'unknown',
					],
				},
				status: {
					type: 'string',
					description: 'Issue status',
					enum: [
						'resolved',
						'ignored',
						'pending_deletion',
						'pending_merge',
						'reprocessing',
						'unresolved',
					],
				},
				statusDetails: { $ref: 'shared_124f75f5e3' },
				substatus: {
					type: 'string',
					nullable: true,
					description:
						'Substatus of the issue, such as ongoing, regressed or escalating',
					enum: [
						'archived_until_escalating',
						'archived_until_condition_met',
						'archived_forever',
						'escalating',
						'ongoing',
						'regressed',
						'new',
						null,
					],
				},
				isPublic: {
					type: 'boolean',
					description: 'Whether the issue is shared publicly',
				},
				platform: {
					type: 'string',
					nullable: true,
					description: "Platform of the issue's events",
				},
				priority: {
					type: 'string',
					nullable: true,
					description: 'Priority of the issue: high, medium or low',
					enum: ['low', 'medium', 'high', null],
				},
				priorityLockedAt: {
					type: 'string',
					nullable: true,
					description:
						'When the priority was last set manually, which stops automatic priority updates (ISO 8601)',
				},
				seerFixabilityScore: {
					type: 'number',
					nullable: true,
					description: "Seer's score for how likely the issue is to be fixable",
				},
				seerAutofixLastTriggered: {
					type: 'string',
					nullable: true,
					description:
						'When Seer Autofix was last triggered for the issue (ISO 8601)',
				},
				seerExplorerAutofixLastTriggered: {
					type: 'string',
					nullable: true,
					description:
						'When the Seer explorer agent last completed an Autofix step for the issue (ISO 8601)',
				},
				project: { $ref: 'shared_e65a978438' },
				type: {
					type: 'string',
					description: 'Event type of the issue, such as error or default',
					enum: [
						'default',
						'error',
						'csp',
						'nel',
						'hpkp',
						'expectct',
						'expectstaple',
						'transaction',
						'generic',
						'feedback',
					],
				},
				issueType: {
					type: 'string',
					description:
						'Issue type, such as error or performance_n_plus_one_db_queries',
				},
				issueCategory: {
					type: 'string',
					description: 'Issue category, such as error or performance',
				},
				metadata: { $ref: 'shared_3966510f6f' },
				numComments: {
					type: 'integer',
					description: 'Number of comments on the issue',
				},
				assignedTo: { $ref: 'shared_c5d83cb76d' },
				isBookmarked: {
					type: 'boolean',
					description: 'Whether the requesting user bookmarked the issue',
				},
				isSubscribed: {
					type: 'boolean',
					description: 'Whether the requesting user is subscribed to the issue',
				},
				subscriptionDetails: { $ref: 'shared_b6728e06a4' },
				hasSeen: {
					type: 'boolean',
					description:
						'Whether the requesting user has seen the issue since it last occurred',
				},
				annotations: { $ref: 'shared_ef85edd8a3' },
				isUnhandled: {
					type: 'boolean',
					description: 'Whether the issue includes unhandled events',
				},
				count: {
					type: 'string',
					description: 'Total number of events in the issue',
				},
				userCount: {
					type: 'integer',
					description: 'Number of users affected by the issue',
				},
				firstSeen: {
					type: 'string',
					nullable: true,
					description: 'When the issue was first seen (ISO 8601)',
				},
				lastSeen: {
					type: 'string',
					nullable: true,
					description: 'When the issue was last seen (ISO 8601)',
				},
				derivedData: { $ref: 'shared_a06a1397bb' },
				stats: {
					type: 'object',
					description:
						'Event counts over the requested stats period, keyed by the period, as [timestamp, count] pairs. Omitted when stats is collapsed',
					additionalProperties: {
						type: 'array',
						items: { type: 'array', items: { type: 'number' } },
					},
				},
				lifetime: {
					type: 'object',
					description:
						"Event count, user count, and first and last seen times over the issue's lifetime. Omitted when stats or lifetime is collapsed",
					required: ['count', 'firstSeen', 'lastSeen', 'userCount'],
					properties: {
						count: {
							type: 'string',
							description: 'Number of events in the issue',
						},
						userCount: {
							type: 'integer',
							description: 'Number of users affected by the issue',
						},
						firstSeen: {
							type: 'string',
							nullable: true,
							description: 'When the issue was first seen (ISO 8601)',
						},
						lastSeen: {
							type: 'string',
							nullable: true,
							description: 'When the issue was last seen (ISO 8601)',
						},
						stats: { type: 'null' },
					},
				},
				filtered: {
					type: 'object',
					nullable: true,
					description:
						"Event count, user count, and first and last seen times for events that match the search query. Null when there's no query; omitted when stats or filtered is collapsed",
					required: ['count', 'firstSeen', 'lastSeen', 'userCount'],
					properties: {
						count: {
							type: 'string',
							description:
								"Number of the issue's events that match the search query",
						},
						userCount: {
							type: 'integer',
							description:
								"Number of users affected by the issue's events that match the search query",
						},
						firstSeen: {
							type: 'string',
							nullable: true,
							description:
								'When an event matching the search query was first seen (ISO 8601)',
						},
						lastSeen: {
							type: 'string',
							nullable: true,
							description:
								'When an event matching the search query was last seen (ISO 8601)',
						},
						stats: {
							type: 'object',
							description:
								'Counts of matching events over the requested stats period, keyed by the period, as [timestamp, count] pairs',
							additionalProperties: {
								type: 'array',
								items: { type: 'array', items: { type: 'number' } },
							},
						},
					},
				},
				sessionCount: {
					type: 'integer',
					nullable: true,
					description:
						"Number of sessions in the issue's project over the query time range. Null when session data is unavailable. Only included with expand=sessions when a stats period is enabled and stats is not collapsed",
				},
				inbox: {
					type: 'object',
					description:
						'Why the issue is in the inbox. Only included when requested with expand',
					required: ['date_added', 'reason', 'reason_details'],
					properties: {
						reason: {
							type: 'integer',
							description:
								'Why the issue is in the inbox: 0 new, 1 unignored, 2 regression, 3 manual, 4 reprocessed, 5 escalating or 6 ongoing',
						},
						reason_details: {
							type: 'object',
							nullable: true,
							description:
								'Details of the ignore that ended when the issue came back to the inbox. Null otherwise',
							required: [
								'count',
								'until',
								'user_count',
								'user_window',
								'window',
							],
							properties: {
								until: {
									type: 'string',
									nullable: true,
									description:
										'When the ignore that ended was set to expire (ISO 8601)',
								},
								count: {
									type: 'integer',
									nullable: true,
									description:
										'Number of occurrences the ignore that ended was set to wait for',
								},
								window: {
									type: 'integer',
									nullable: true,
									description: 'Window in minutes for count',
								},
								user_count: {
									type: 'integer',
									nullable: true,
									description:
										'Number of affected users the ignore that ended was set to wait for',
								},
								user_window: {
									type: 'integer',
									nullable: true,
									description: 'Window in minutes for user_count',
								},
							},
						},
						date_added: {
							type: 'string',
							description: 'When the issue was added to the inbox (ISO 8601)',
						},
					},
				},
				owners: {
					type: 'array',
					nullable: true,
					description:
						'Suggested owners of the issue. Only included when requested with expand',
					items: {
						type: 'object',
						required: ['date_added', 'owner', 'type'],
						properties: {
							type: {
								type: 'string',
								description:
									'How the owner was found: suspectCommit, ownershipRule, codeowners or seerSuggested',
							},
							owner: {
								type: 'string',
								description:
									'Owner as an actor identifier, such as user:1 or team:1',
							},
							date_added: {
								type: 'string',
								description: 'When the owner was suggested (ISO 8601)',
							},
						},
					},
				},
				integrationIssues: {
					type: 'array',
					description:
						'External issues linked through integrations. Only included when requested with expand',
					items: {
						type: 'object',
						properties: {
							id: {
								type: 'string',
								description: 'ID of the external issue link in Sentry',
							},
							key: {
								type: 'string',
								description:
									'Key of the issue in the integration, such as APP-123',
							},
							title: {
								type: 'string',
								nullable: true,
								description: 'Title of the issue in the integration',
							},
							description: {
								type: 'string',
								nullable: true,
								description: 'Description of the issue in the integration',
							},
							displayName: {
								type: 'string',
								description: 'Name of the issue to display',
							},
							integrationKey: {
								type: 'string',
								description: 'Provider of the integration, such as jira',
							},
							integrationName: {
								type: 'string',
								description: 'Name of the integration',
							},
						},
					},
				},
				sentryAppIssues: {
					type: 'array',
					description:
						'External issues linked through Sentry apps. Only included when requested with expand',
					items: { $ref: 'PlatformExternalIssueResponse' },
				},
				latestEventHasAttachments: {
					type: 'boolean',
					description:
						"Whether the issue's latest event has attachments. Only included when requested with expand",
				},
				matchingEventId: {
					type: 'string',
					nullable: true,
					description:
						'ID of the event the search query matched. Only included when the query matches an event ID',
				},
				matchingEventEnvironment: {
					type: 'string',
					nullable: true,
					description:
						'Environment of the event the search query matched. Only included when the query matches an event ID',
				},
			},
		},
	}),
	OrganizationGroupIndexPutResponse: () => ({
		type: 'object',
		properties: {
			assignedTo: {
				type: 'object',
				description: 'User or team the issues are now assigned to',
				required: ['id', 'name', 'type'],
				properties: {
					type: {
						type: 'string',
						description: 'Whether the actor is a user or a team',
						enum: ['user', 'team'],
					},
					id: { type: 'string', description: 'ID of the user or team' },
					name: {
						type: 'string',
						description: 'Display name of the user, or slug of the team',
					},
					email: {
						type: 'string',
						description: 'Email address of the user. Only set for users',
					},
				},
			},
			discard: {
				type: 'boolean',
				description: 'Whether the issues were discarded',
			},
			hasSeen: {
				type: 'boolean',
				description: 'Whether the requesting user has now seen the issues',
			},
			inbox: {
				type: 'boolean',
				description: 'Whether the issues are now in the inbox',
			},
			isBookmarked: {
				type: 'boolean',
				description:
					'Whether the requesting user has now bookmarked the issues',
			},
			isPublic: {
				type: 'boolean',
				description: 'Whether the issues are now shared publicly',
			},
			isSubscribed: {
				type: 'boolean',
				description:
					'Whether the requesting user is now subscribed to the issues',
			},
			merge: {
				type: 'object',
				description:
					'Result of merging the issues: the issue they were merged into and the merged issues',
				required: ['children', 'parent'],
				properties: {
					parent: {
						type: 'string',
						description: 'ID of the issue the other issues were merged into',
					},
					children: {
						type: 'array',
						description:
							'IDs of the issues that were merged into the parent issue',
						items: { type: 'string' },
					},
				},
			},
			priority: {
				type: 'string',
				description: 'New priority of the issues: high, medium or low',
			},
			shareId: {
				type: 'string',
				description:
					'ID used in the public share URL. Set when the issue is now shared',
			},
			status: { type: 'string', description: 'New status of the issues' },
			statusDetails: {
				type: 'object',
				description:
					'Details of the new status, such as the release that resolves the issues or when an ignore expires',
				properties: {
					inNextRelease: {
						type: 'boolean',
						description: 'Whether the issues are resolved in the next release',
					},
					inRelease: {
						type: 'string',
						description: 'Version of the release the issues are resolved in',
					},
					inCommit: {
						type: 'object',
						description: 'Commit that resolves the issues',
						required: ['commit', 'repository'],
						properties: {
							commit: {
								type: 'string',
								description: 'SHA of the resolving commit',
							},
							repository: {
								type: 'string',
								description:
									'Name of the repository the commit belongs to, as it appears in Sentry',
							},
						},
					},
					ignoreDuration: {
						type: 'integer',
						description: 'Minutes the issues are ignored for',
					},
					ignoreCount: {
						type: 'integer',
						description:
							'Number of occurrences, within ignoreWindow minutes, after which the issues stop being ignored',
					},
					ignoreWindow: {
						type: 'integer',
						description: 'Window in minutes for ignoreCount',
					},
					ignoreUserCount: {
						type: 'integer',
						description:
							'Number of affected users, within ignoreUserWindow minutes, after which the issues stop being ignored',
					},
					ignoreUserWindow: {
						type: 'integer',
						description: 'Window in minutes for ignoreUserCount',
					},
				},
			},
			subscriptionDetails: {
				type: 'object',
				description: 'Why the requesting user is now subscribed to the issues',
				properties: {
					disabled: {
						type: 'boolean',
						description:
							'Whether the requesting user turned off notifications for the issue',
					},
					reason: {
						type: 'string',
						description:
							'Why the requesting user is subscribed: commented, assigned, bookmarked, changed_status, mentioned or unknown',
					},
				},
			},
			substatus: {
				type: 'string',
				description:
					'New substatus of the issues, such as ongoing or archived_until_escalating',
			},
		},
	}),
	OrganizationIntegrationResponse: () => ({
		type: 'object',
		required: [
			'accountType',
			'configData',
			'configOrganization',
			'domainName',
			'externalId',
			'gracePeriodEnd',
			'icon',
			'id',
			'missingFeatures',
			'name',
			'organizationId',
			'organizationIntegrationStatus',
			'outOfDate',
			'provider',
			'scopes',
			'status',
		],
		properties: {
			id: { type: 'string', description: 'ID of the integration' },
			name: {
				type: 'string',
				description:
					'Name of the integration, usually the connected account or workspace',
			},
			icon: {
				type: 'string',
				nullable: true,
				description: "URL of the connected account's icon",
			},
			domainName: {
				type: 'string',
				nullable: true,
				description:
					'Domain of the connected account, such as github.com/example-org',
			},
			accountType: {
				type: 'string',
				nullable: true,
				description:
					'Type of the connected account, such as Organization or User',
			},
			scopes: {
				type: 'array',
				nullable: true,
				description: 'Permission scopes granted to the integration',
				items: { type: 'string' },
			},
			outOfDate: {
				type: 'boolean',
				nullable: true,
				description:
					'Whether the installation lacks permissions the latest version of the integration needs. Null for providers without a permissions model',
			},
			missingFeatures: { $ref: 'shared_db2ccc29ed' },
			status: {
				type: 'string',
				description: 'Status of the integration',
				enum: [
					'active',
					'disabled',
					'pending_deletion',
					'deletion_in_progress',
				],
			},
			provider: { $ref: 'shared_269acca8a1' },
			configOrganization: {
				description:
					'Organization-level configuration fields of the integration',
			},
			configData: {
				description:
					'Configuration values the organization set for the integration',
			},
			externalId: {
				type: 'string',
				description: 'ID of the connected account in the provider',
			},
			organizationId: {
				type: 'integer',
				description: 'ID of the organization the integration is installed in',
			},
			organizationIntegrationStatus: {
				type: 'string',
				description: 'Status of the integration in this organization',
				enum: [
					'active',
					'disabled',
					'pending_deletion',
					'deletion_in_progress',
				],
			},
			gracePeriodEnd: {
				type: 'string',
				nullable: true,
				description:
					"When the integration's grace period ends (ISO 8601). Null when there's no grace period",
			},
		},
	}),
	OrganizationIssueView: () => ({
		type: 'object',
		required: [
			'createdBy',
			'dateCreated',
			'dateUpdated',
			'environments',
			'id',
			'lastVisited',
			'name',
			'projects',
			'query',
			'querySort',
			'starred',
			'stars',
			'timeFilters',
		],
		properties: {
			id: { type: 'string', description: 'ID of the issue view' },
			createdBy: {
				type: 'object',
				nullable: true,
				description: 'User who created the issue view',
				required: [
					'avatarUrl',
					'dateJoined',
					'email',
					'emails',
					'experiments',
					'has2fa',
					'hasPasswordAuth',
					'id',
					'isActive',
					'isManaged',
					'isStaff',
					'isSuperuser',
					'isSuspended',
					'lastActive',
					'lastLogin',
					'name',
					'username',
				],
				properties: {
					identities: { $ref: 'shared_764260911b' },
					avatar: { $ref: 'shared_038aa9ad73' },
					authenticators: { $ref: 'shared_df4c1a5c20' },
					canReset2fa: {
						type: 'boolean',
						description:
							"Whether the organization can reset the user's two-factor authentication. True only if the user is a member of exactly one active organization",
					},
					id: { type: 'string', description: 'User ID', pattern: '^[0-9]+$' },
					name: {
						type: 'string',
						description:
							"Display name: the user's name, or their email or username if no name is set",
					},
					username: { type: 'string', description: 'Username' },
					email: { type: 'string', description: 'Primary email address' },
					avatarUrl: {
						type: 'string',
						description: 'Gravatar URL for the primary email address',
					},
					isActive: {
						type: 'boolean',
						description: 'Whether the account is active',
					},
					isSuspended: {
						type: 'boolean',
						description:
							"Whether the account is suspended. Suspended users can't sign in",
					},
					hasPasswordAuth: {
						type: 'boolean',
						description: 'Whether the user has a password set',
					},
					isManaged: {
						type: 'boolean',
						description:
							'Whether the account is managed, which stops the user from changing their username, password and similar details',
					},
					dateJoined: {
						type: 'string',
						description: 'When the account was created',
					},
					lastLogin: {
						type: 'string',
						nullable: true,
						description: 'When the user last signed in, or null',
					},
					has2fa: {
						type: 'boolean',
						description:
							'Whether the user has two-factor authentication enabled',
					},
					lastActive: {
						type: 'string',
						nullable: true,
						description: 'When the user was last active, or null',
					},
					isSuperuser: {
						type: 'boolean',
						description: 'Whether the user is a superuser',
					},
					isStaff: {
						type: 'boolean',
						description: 'Whether the user has staff status',
					},
					experiments: {
						type: 'object',
						description: 'Deprecated. Always an empty object',
						additionalProperties: { type: 'string' },
					},
					emails: { $ref: 'shared_3a50c791f6' },
				},
			},
			name: { type: 'string', description: 'Name of the issue view' },
			query: { type: 'string', description: 'Search query of the issue view' },
			querySort: {
				type: 'string',
				description: 'How issues in the view are sorted',
				enum: ['date', 'new', 'trends', 'freq', 'user', 'inbox', 'recommended'],
			},
			projects: {
				type: 'array',
				description: 'IDs of the projects in the view. [-1] means all projects',
				items: { type: 'integer' },
			},
			environments: {
				type: 'array',
				description:
					'Names of the environments in the view. An empty list means all environments',
				items: { type: 'string' },
			},
			timeFilters: {
				type: 'object',
				description: 'Time range of the issue view',
				properties: {
					start: {
						type: 'string',
						nullable: true,
						description: 'Start of the time range (ISO 8601)',
					},
					end: {
						type: 'string',
						nullable: true,
						description: 'End of the time range (ISO 8601)',
					},
					period: {
						type: 'string',
						nullable: true,
						description: 'Relative time period, such as 14d',
					},
					utc: {
						type: 'boolean',
						nullable: true,
						description: 'Whether the time range is in UTC',
					},
				},
			},
			lastVisited: {
				type: 'string',
				nullable: true,
				description:
					'When the requesting user last viewed the issue view (ISO 8601)',
			},
			dateCreated: {
				type: 'string',
				nullable: true,
				description: 'When the issue view was created (ISO 8601)',
			},
			dateUpdated: {
				type: 'string',
				description: 'When the issue view was last updated (ISO 8601)',
			},
			starred: {
				type: 'boolean',
				description: 'Whether the requesting user starred the issue view',
			},
			stars: {
				type: 'integer',
				description: 'Number of users who starred the issue view',
			},
		},
	}),
	OrganizationIssueViewList: () => ({
		type: 'array',
		items: { $ref: 'OrganizationIssueView' },
	}),
	OrganizationMember: () => ({
		type: 'object',
		required: [
			'dateCreated',
			'email',
			'expired',
			'flags',
			'id',
			'inviteStatus',
			'inviterName',
			'name',
			'orgRole',
			'pending',
			'user',
		],
		properties: {
			externalUsers: {
				type: 'array',
				description:
					"Users in external providers, such as Slack or GitHub, linked to the member's user. Included only when requested",
				items: { $ref: 'ExternalActor' },
			},
			id: { type: 'string', description: 'Organization member ID' },
			email: {
				type: 'string',
				description:
					"Email address of the member's user, or the invited email address if they have no account yet",
			},
			name: {
				type: 'string',
				description:
					"Display name of the member's user, or their email address if they have no account yet",
			},
			user: { $ref: 'shared_379483ba90' },
			orgRole: {
				type: 'string',
				description: "ID of the member's organization role",
			},
			pending: {
				type: 'boolean',
				description:
					"Whether the member has no user account linked yet, as with an invite that hasn't been accepted",
			},
			expired: {
				type: 'boolean',
				description: "Whether the member's invite has expired",
			},
			flags: { $ref: 'shared_7e9b6157ef' },
			dateCreated: {
				type: 'string',
				description: 'When the member was added or invited',
			},
			inviteStatus: {
				type: 'string',
				nullable: true,
				description: 'Invite status',
				enum: [
					'approved',
					'requested_to_be_invited',
					'requested_to_join',
					null,
				],
			},
			inviterName: {
				type: 'string',
				nullable: true,
				description: 'Name of the user who invited the member, or null',
			},
		},
	}),
	OrganizationMemberSCIM: () => ({
		type: 'object',
		description:
			'Conforming to the SCIM RFC, this represents a Sentry Org Member as a SCIM user object.',
		required: [
			'emails',
			'id',
			'meta',
			'name',
			'schemas',
			'sentryOrgRole',
			'userName',
		],
		properties: {
			active: {
				type: 'boolean',
				description:
					"Always true when included. Sentry doesn't use this field, but SCIM expects it",
			},
			schemas: {
				type: 'array',
				description: 'SCIM schema URIs of the resource',
				items: { type: 'string' },
			},
			id: { type: 'string', description: 'Organization member ID' },
			userName: { type: 'string', description: 'Email address of the member' },
			name: {
				type: 'object',
				description: 'Name of the member',
				required: ['familyName', 'givenName'],
				properties: {
					givenName: {
						type: 'string',
						description:
							"Given name. Always N/A, because Sentry doesn't store it",
					},
					familyName: {
						type: 'string',
						description:
							"Family name. Always N/A, because Sentry doesn't store it",
					},
				},
			},
			emails: {
				type: 'array',
				description: 'Email addresses of the member',
				items: {
					type: 'object',
					required: ['primary', 'type', 'value'],
					properties: {
						primary: {
							type: 'boolean',
							description:
								'Whether this is the primary email address. Always true',
						},
						value: { type: 'string', description: 'Email address' },
						type: { type: 'string', description: 'Email type. Always work' },
					},
				},
			},
			meta: {
				type: 'object',
				description: 'SCIM resource metadata',
				required: ['resourceType'],
				properties: {
					resourceType: {
						type: 'string',
						description: 'SCIM resource type, such as User or Group',
					},
				},
			},
			sentryOrgRole: {
				type: 'string',
				description: "ID of the member's organization role",
			},
		},
	}),
	OrganizationMemberTeamDetails: () => ({
		type: 'object',
		required: ['isActive', 'teamRole'],
		properties: {
			isActive: {
				type: 'boolean',
				description:
					"Whether the team membership is active. An inactive membership removes the team from the member's default list, but the member can rejoin without a request",
			},
			teamRole: {
				type: 'string',
				description: "ID of the member's team role",
				enum: ['contributor', 'admin'],
			},
		},
	}),
	OrganizationMemberWithRoles: () => ({
		type: 'object',
		required: [
			'dateCreated',
			'email',
			'expired',
			'flags',
			'id',
			'inviteStatus',
			'inviterName',
			'isOnlyOwner',
			'name',
			'orgRole',
			'orgRoleList',
			'pending',
			'teamRoleList',
			'teamRoles',
			'teams',
			'user',
		],
		properties: {
			externalUsers: {
				type: 'array',
				description:
					"Users in external providers, such as Slack or GitHub, linked to the member's user. Included only when requested",
				items: { $ref: 'ExternalActor' },
			},
			role: { type: 'string', description: 'Deprecated. Use orgRole' },
			roleName: {
				type: 'string',
				description: "Deprecated. Name of the member's organization role",
			},
			id: { type: 'string', description: 'Organization member ID' },
			email: {
				type: 'string',
				description:
					"Email address of the member's user, or the invited email address if they have no account yet",
			},
			name: {
				type: 'string',
				description:
					"Display name of the member's user, or their email address if they have no account yet",
			},
			user: { $ref: 'shared_379483ba90' },
			orgRole: {
				type: 'string',
				description: "ID of the member's organization role",
			},
			pending: {
				type: 'boolean',
				description:
					"Whether the member has no user account linked yet, as with an invite that hasn't been accepted",
			},
			expired: {
				type: 'boolean',
				description: "Whether the member's invite has expired",
			},
			flags: { $ref: 'shared_7e9b6157ef' },
			dateCreated: {
				type: 'string',
				description: 'When the member was added or invited',
			},
			inviteStatus: {
				type: 'string',
				nullable: true,
				description: 'Invite status',
				enum: [
					'approved',
					'requested_to_be_invited',
					'requested_to_join',
					null,
				],
			},
			inviterName: {
				type: 'string',
				nullable: true,
				description: 'Name of the user who invited the member, or null',
			},
			teams: {
				type: 'array',
				description:
					'Deprecated. Slugs of the active teams the member belongs to. Use teamRoles',
				items: { type: 'string' },
			},
			teamRoles: {
				type: 'array',
				description:
					"Active teams the member belongs to, with the member's role in each",
				items: {
					type: 'object',
					required: ['role', 'teamSlug'],
					properties: {
						teamSlug: { type: 'string', description: 'Team slug' },
						role: {
							type: 'string',
							nullable: true,
							description:
								"ID of the member's team role, or null if the member has the minimum team role from their organization role",
						},
					},
				},
			},
			isOnlyOwner: {
				type: 'boolean',
				description: 'Whether the member is the only owner of the organization',
			},
			orgRoleList: {
				type: 'array',
				description:
					'Organization roles, with whether the requesting user can assign each one',
				items: {
					type: 'object',
					required: [
						'allowed',
						'desc',
						'id',
						'isAllowed',
						'isGlobal',
						'isRetired',
						'isTeamRolesAllowed',
						'is_global',
						'minimumTeamRole',
						'name',
						'scopes',
					],
					properties: {
						id: {
							type: 'string',
							description: 'Role ID, such as member or admin',
						},
						name: { type: 'string', description: 'Display name of the role' },
						desc: {
							type: 'string',
							description: 'Description of what the role can do',
						},
						scopes: {
							type: 'array',
							description: 'Scopes the role grants in this organization',
							items: { type: 'string' },
						},
						allowed: {
							type: 'boolean',
							description: 'Deprecated alias of isAllowed',
						},
						isAllowed: {
							type: 'boolean',
							description: 'Whether the requesting user can assign this role',
						},
						isRetired: {
							type: 'boolean',
							description:
								"Whether the role is retired and shouldn't be assigned to more members",
						},
						isTeamRolesAllowed: {
							type: 'boolean',
							description:
								'Whether members with this role can have team-level roles',
						},
						is_global: {
							type: 'boolean',
							description: 'Deprecated alias of isGlobal',
						},
						isGlobal: {
							type: 'boolean',
							description:
								'Whether the role gives access to all teams and projects in the organization',
						},
						minimumTeamRole: {
							type: 'string',
							description:
								'ID of the lowest team role that members with this organization role hold on every team',
						},
					},
				},
			},
			teamRoleList: {
				type: 'array',
				description: 'Team roles available in the organization',
				items: {
					type: 'object',
					required: [
						'allowed',
						'desc',
						'id',
						'isAllowed',
						'isMinimumRoleFor',
						'isRetired',
						'isTeamRolesAllowed',
						'name',
						'scopes',
					],
					properties: {
						id: {
							type: 'string',
							description: 'Role ID, such as member or admin',
						},
						name: { type: 'string', description: 'Display name of the role' },
						desc: {
							type: 'string',
							description: 'Description of what the role can do',
						},
						scopes: {
							type: 'array',
							description: 'Scopes the role grants in this organization',
							items: { type: 'string' },
						},
						allowed: {
							type: 'boolean',
							description: 'Deprecated alias of isAllowed',
						},
						isAllowed: {
							type: 'boolean',
							description: 'Whether the requesting user can assign this role',
						},
						isRetired: {
							type: 'boolean',
							description:
								"Whether the role is retired and shouldn't be assigned to more members",
						},
						isTeamRolesAllowed: {
							type: 'boolean',
							description:
								'Whether members with this role can have team-level roles',
						},
						isMinimumRoleFor: {
							type: 'string',
							nullable: true,
							description:
								'ID of the organization role whose members hold at least this team role on every team, or null',
						},
					},
				},
			},
		},
	}),
	OrganizationRelayResponse: () => ({
		type: 'array',
		items: {
			type: 'object',
			required: ['firstSeen', 'lastSeen', 'publicKey', 'relayId', 'version'],
			properties: {
				relayId: { type: 'string', description: 'ID of the Relay' },
				version: { type: 'string', description: 'Version of the Relay' },
				publicKey: {
					type: 'string',
					nullable: true,
					description: 'Public key of the Relay',
				},
				firstSeen: {
					type: 'string',
					description: 'When the Relay first connected (ISO 8601)',
				},
				lastSeen: {
					type: 'string',
					description: 'When the Relay last connected (ISO 8601)',
				},
			},
		},
	}),
	OrganizationSentryAppDetailsResponse: () => ({
		type: 'array',
		items: { $ref: 'SentryAppDetailsResponse' },
	}),
	OrganizationStatsSummaryResponse: () => ({
		type: 'object',
		required: ['end', 'projects', 'start'],
		properties: {
			start: {
				type: 'string',
				description: 'Start of the queried time range (ISO 8601)',
			},
			end: {
				type: 'string',
				description: 'End of the queried time range (ISO 8601)',
			},
			projects: {
				type: 'array',
				description: 'Outcome stats of each project',
				items: {
					type: 'object',
					required: ['id', 'slug', 'stats'],
					properties: {
						id: { type: 'integer', description: 'ID of the project' },
						slug: { type: 'string', description: 'Slug of the project' },
						stats: {
							type: 'array',
							description: 'Outcome counts of the project by data category',
							items: {
								type: 'object',
								required: ['category', 'outcomes', 'totals'],
								properties: {
									category: {
										type: 'string',
										description: 'Data category of the counts, such as error',
									},
									outcomes: {
										type: 'object',
										description:
											'Quantity of each outcome, such as accepted or rate_limited',
										additionalProperties: { type: 'integer' },
									},
									totals: {
										type: 'object',
										description:
											'Totals of the requested fields, such as sum(quantity). Also has dropped, the quantity of the dropped outcomes, unless the outcome filter leaves them all out',
										additionalProperties: { type: 'integer' },
									},
									reason: {
										type: 'string',
										description:
											'Reason for the outcomes. Only present when grouped by reason',
									},
								},
							},
						},
					},
				},
			},
		},
	}),
	OrganizationTraceMetaResponse: () => ({
		type: 'object',
		required: [
			'errorsCount',
			'logsCount',
			'metricsCount',
			'performanceIssuesCount',
			'spansCount',
			'spansCountMap',
			'transactionChildCountMap',
		],
		properties: {
			uptimeCount: {
				type: 'integer',
				description:
					'Number of uptime checks in the trace. Only present when `include_uptime=1`',
			},
			errorsCount: {
				type: 'integer',
				description: 'Number of errors in the trace',
			},
			logsCount: { type: 'number', description: 'Number of logs in the trace' },
			metricsCount: {
				type: 'number',
				description:
					'Number of metric samples in the trace, excluding metrics derived from spans',
			},
			performanceIssuesCount: {
				type: 'integer',
				description: 'Number of performance issues in the trace',
			},
			spansCount: {
				type: 'number',
				description: 'Number of spans in the trace',
			},
			transactionChildCountMap: {
				type: 'array',
				description: 'Number of child spans of each transaction',
				items: {
					type: 'object',
					required: ['count()', 'transaction.event_id'],
					properties: {
						'transaction.event_id': {
							type: 'string',
							nullable: true,
							description:
								'ID of the transaction. Null for spans that belong to no transaction',
						},
						'count()': {
							type: 'number',
							description: 'Number of child spans of the transaction',
						},
					},
				},
			},
			spansCountMap: {
				type: 'object',
				description:
					'Number of spans in the trace for each span operation, keyed by `span.op`',
				additionalProperties: { type: 'number' },
			},
		},
	}),
	OrganizationTraceResponse: () => ({
		type: 'array',
		items: {
			anyOf: [
				{
					type: 'object',
					required: [
						'browser_web_vital',
						'children',
						'description',
						'duration',
						'end_timestamp',
						'errors',
						'event_id',
						'event_type',
						'is_transaction',
						'measurements',
						'mobile_app_vital',
						'name',
						'occurrences',
						'op',
						'parent_span_id',
						'profile_id',
						'profiler_id',
						'project_id',
						'project_slug',
						'sdk_name',
						'start_timestamp',
						'transaction',
						'transaction_id',
					],
					properties: {
						description: {
							type: 'string',
							description:
								'Description of the item: the span description, the issue title or the error message',
						},
						event_id: { type: 'string', description: 'ID of the item' },
						project_id: {
							type: 'integer',
							description: 'ID of the project the item belongs to',
						},
						project_slug: {
							type: 'string',
							description: 'Slug of the project the item belongs to',
						},
						transaction: {
							type: 'string',
							description: 'Name of the transaction the item belongs to',
						},
						event_type: {
							type: 'string',
							description: 'Kind of item, always span',
							enum: ['span'],
						},
						children: { $ref: 'shared_8b3c4e2a50' },
						errors: { $ref: 'shared_b498489c2f' },
						occurrences: { $ref: 'shared_74f5de4be8' },
						duration: {
							type: 'number',
							description: 'Duration of the span in milliseconds',
						},
						end_timestamp: {
							type: 'number',
							description:
								'When the span ended, as a Unix timestamp in seconds',
						},
						measurements: {
							type: 'object',
							description:
								'Measurements recorded on the span, keyed by measurements.',
							additionalProperties: { type: 'number' },
						},
						browser_web_vital: {
							type: 'object',
							description:
								'Browser web vitals recorded on the span, keyed by browser.web_vital.',
							additionalProperties: { type: 'number' },
						},
						mobile_app_vital: {
							type: 'object',
							description:
								'Mobile app vitals recorded on the span, keyed by app.vitals.',
							additionalProperties: { type: 'number' },
						},
						op: {
							type: 'string',
							description: 'Operation of the span, such as http.client or db',
						},
						name: { type: 'string', description: 'Name of the span' },
						parent_span_id: {
							type: 'string',
							nullable: true,
							description: 'ID of the parent span. Null for root spans',
						},
						profile_id: {
							type: 'string',
							description: 'ID of the transaction profile linked to the span',
						},
						profiler_id: {
							type: 'string',
							description:
								'ID of the continuous profiling session linked to the span',
						},
						sdk_name: {
							type: 'string',
							description: 'Name of the SDK that sent the span',
						},
						start_timestamp: {
							type: 'number',
							description:
								'When the span started, as a Unix timestamp in seconds',
						},
						is_transaction: {
							type: 'boolean',
							description: 'Whether the span is a transaction (segment) span',
						},
						transaction_id: {
							type: 'string',
							description: 'ID of the transaction event the span belongs to',
						},
						additional_attributes: {
							type: 'object',
							description:
								'Extra span attributes requested with additional_attributes, keyed by attribute name',
							additionalProperties: {
								anyOf: [
									{ type: 'string' },
									{ type: 'integer' },
									{ type: 'number' },
									{ type: 'boolean' },
								],
							},
						},
					},
				},
				{ $ref: 'shared_6ad4fd791b' },
				{
					type: 'object',
					required: [
						'additional_attributes',
						'children',
						'description',
						'duration',
						'end_timestamp',
						'errors',
						'event_id',
						'event_type',
						'name',
						'occurrences',
						'op',
						'project_id',
						'project_slug',
						'region_name',
						'start_timestamp',
						'transaction',
						'transaction_id',
					],
					properties: {
						description: {
							type: 'string',
							description:
								'Description of the item: the span description, the issue title or the error message',
						},
						event_id: { type: 'string', description: 'ID of the item' },
						project_id: {
							type: 'integer',
							description: 'ID of the project the item belongs to',
						},
						project_slug: {
							type: 'string',
							description: 'Slug of the project the item belongs to',
						},
						transaction: {
							type: 'string',
							description: 'Name of the transaction the item belongs to',
						},
						event_type: {
							type: 'string',
							description: 'Kind of item, always uptime_check',
							enum: ['uptime_check'],
						},
						children: { $ref: 'shared_8b3c4e2a50' },
						errors: { $ref: 'shared_b498489c2f' },
						occurrences: { $ref: 'shared_74f5de4be8' },
						transaction_id: {
							type: 'string',
							description: 'ID of the trace the uptime check belongs to',
						},
						op: {
							type: 'string',
							description:
								'Operation of the uptime check, always uptime.request',
						},
						start_timestamp: {
							type: 'number',
							description:
								'When the uptime check started, as a Unix timestamp in seconds',
						},
						end_timestamp: {
							type: 'number',
							description:
								'When the uptime check ended, as a Unix timestamp in seconds',
						},
						duration: {
							type: 'number',
							description: 'Duration of the uptime check in milliseconds',
						},
						name: {
							type: 'string',
							description: 'URL the uptime check requested',
						},
						region_name: {
							type: 'string',
							description: 'Region the uptime check ran from',
						},
						additional_attributes: {
							type: 'object',
							description:
								'Extra uptime check attributes, keyed by attribute name',
							properties: {
								id: { type: 'string', description: 'ID of the uptime result' },
								trace: {
									type: 'string',
									description: 'ID of the trace the uptime check belongs to',
								},
								span_id: {
									type: 'string',
									description:
										'ID of the span the uptime checker made up for the check',
								},
								environment: {
									type: 'string',
									description: 'Environment of the uptime monitor',
								},
								guid: {
									type: 'string',
									description: 'Unique ID of the uptime check',
								},
								subscription_id: {
									type: 'string',
									description:
										'ID of the uptime subscription the check ran for',
								},
								check_id: {
									type: 'string',
									description: 'ID of the uptime check',
								},
								check_status: {
									type: 'string',
									description: 'Outcome of the check',
									enum: [
										'success',
										'failure',
										'missed_window',
										'disallowed_by_robots',
									],
								},
								region: {
									type: 'string',
									description: 'Slug of the region the check ran from',
								},
								scheduled_check_time_us: {
									type: 'integer',
									description:
										'When the check was scheduled to run, in microseconds',
								},
								actual_check_time_us: {
									type: 'integer',
									description: 'When the check ran, in microseconds',
								},
								check_duration_us: {
									type: 'integer',
									description: 'Duration of the check in microseconds',
								},
								status_reason_type: {
									type: 'string',
									description: 'Kind of failure',
									enum: [
										'timeout',
										'dns_error',
										'failure',
										'tls_error',
										'connection_error',
										'redirect_error',
										'miss_produced',
										'miss_backfill',
										'assertion_compilation_error',
										'assertion_evaluation_error',
									],
								},
								status_reason_description: {
									type: 'string',
									description: 'Description of why the check failed',
								},
								assertion_failure_data: {
									type: 'string',
									description: 'Assertion that failed, as JSON',
								},
								method: {
									type: 'string',
									description: 'HTTP method of the first request of the check',
									enum: [
										'GET',
										'POST',
										'HEAD',
										'PUT',
										'DELETE',
										'PATCH',
										'OPTIONS',
									],
								},
								original_url: {
									type: 'string',
									description:
										'URL of the first request of the check, before redirects',
								},
								request_sequence: {
									type: 'integer',
									description:
										'Position of the request in the redirect chain, starting at 0',
								},
								request_type: {
									type: 'string',
									description: 'HTTP method of the request',
									enum: [
										'GET',
										'POST',
										'HEAD',
										'PUT',
										'DELETE',
										'PATCH',
										'OPTIONS',
									],
								},
								request_url: {
									type: 'string',
									description: 'URL of the request',
								},
								http_status_code: {
									type: 'integer',
									description: 'HTTP status code of the response',
								},
								request_body_size_bytes: {
									type: 'integer',
									description: 'Size of the request body in bytes',
								},
								response_body_size_bytes: {
									type: 'integer',
									description: 'Size of the response body in bytes',
								},
								request_duration_us: {
									type: 'integer',
									description: 'Duration of the request in microseconds',
								},
								dns_lookup_start_us: {
									type: 'integer',
									description: 'When the DNS lookup started, in microseconds',
								},
								dns_lookup_duration_us: {
									type: 'integer',
									description: 'Duration of the DNS lookup in microseconds',
								},
								tcp_connection_start_us: {
									type: 'integer',
									description:
										'When the TCP connection started, in microseconds',
								},
								tcp_connection_duration_us: {
									type: 'integer',
									description: 'Duration of the TCP connection in microseconds',
								},
								tls_handshake_start_us: {
									type: 'integer',
									description:
										'When the TLS handshake started, in microseconds',
								},
								tls_handshake_duration_us: {
									type: 'integer',
									description: 'Duration of the TLS handshake in microseconds',
								},
								time_to_first_byte_start_us: {
									type: 'integer',
									description:
										'When the wait for the first response byte started, in microseconds',
								},
								time_to_first_byte_duration_us: {
									type: 'integer',
									description:
										'Time to the first response byte in microseconds',
								},
								send_request_start_us: {
									type: 'integer',
									description:
										'When sending the request started, in microseconds',
								},
								send_request_duration_us: {
									type: 'integer',
									description:
										'Duration of sending the request in microseconds',
								},
								receive_response_start_us: {
									type: 'integer',
									description:
										'When receiving the response started, in microseconds',
								},
								receive_response_duration_us: {
									type: 'integer',
									description:
										'Duration of receiving the response in microseconds',
								},
								incident_status: {
									type: 'integer',
									description:
										'Whether the check is part of an incident: 1 if it is, 0 if not',
								},
							},
						},
					},
				},
			],
		},
	}),
	OutcomesResponse: () => ({
		type: 'object',
		required: ['end', 'groups', 'start'],
		properties: {
			start: {
				type: 'string',
				description: 'Start of the queried time range (ISO 8601)',
			},
			end: {
				type: 'string',
				description: 'End of the queried time range (ISO 8601)',
			},
			intervals: {
				type: 'array',
				description: 'Start of each interval in the series (ISO 8601)',
				items: { type: 'string' },
			},
			groups: {
				type: 'array',
				description: 'Result for each group',
				items: {
					type: 'object',
					required: ['by', 'totals'],
					properties: {
						by: {
							type: 'object',
							description: 'Values of the group-by columns of the group',
							additionalProperties: {
								anyOf: [{ type: 'string' }, { type: 'integer' }],
							},
						},
						totals: {
							type: 'object',
							description:
								'Value of each requested field over the whole time range, by field',
							additionalProperties: { type: 'integer' },
						},
						series: {
							type: 'object',
							description:
								'Value of each requested field for each interval, by field',
							additionalProperties: {
								type: 'array',
								items: { type: 'integer' },
							},
						},
					},
				},
			},
		},
	}),
	OutgoingNotificationAction: () => ({
		type: 'object',
		required: [
			'id',
			'integrationId',
			'organizationId',
			'projects',
			'sentryAppId',
			'serviceType',
			'targetDisplay',
			'targetIdentifier',
			'targetType',
			'triggerType',
		],
		properties: {
			id: { type: 'integer', description: 'ID of the notification action' },
			organizationId: {
				type: 'integer',
				description: 'ID of the organization',
			},
			integrationId: {
				type: 'integer',
				nullable: true,
				description:
					'ID of the integration that sends the notification. Null when none is used',
			},
			sentryAppId: {
				type: 'integer',
				nullable: true,
				description:
					'ID of the Sentry app that receives the notification. Null when none is used',
			},
			projects: {
				type: 'array',
				description: 'IDs of the projects the action applies to',
				items: { type: 'integer' },
			},
			serviceType: {
				type: 'string',
				nullable: true,
				description:
					'Service that sends the notification, such as email, slack or pagerduty',
			},
			triggerType: {
				type: 'string',
				description:
					'What triggers the action, such as audit-log or spike-protection',
			},
			targetType: {
				type: 'string',
				nullable: true,
				description:
					'Kind of target: specific, user, team, sentry_app or issue_owners',
			},
			targetIdentifier: {
				type: 'string',
				nullable: true,
				description:
					'ID of the target in the service, such as a Slack channel ID',
			},
			targetDisplay: {
				type: 'string',
				nullable: true,
				description: 'Name of the target, such as #alerts',
			},
		},
	}),
	PlatformExternalIssueResponse: () => ({
		type: 'object',
		required: ['displayName', 'id', 'issueId', 'serviceType', 'webUrl'],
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
	}),
	PreprodArtifactAssembleResponse: () => ({
		type: 'object',
		required: ['missingChunks', 'state'],
		properties: {
			state: {
				type: 'string',
				description:
					'State of the build file: not_found if chunks are missing or none were sent, created once the build is queued for assembly',
			},
			missingChunks: {
				type: 'array',
				description: "Checksums of the chunks the server doesn't have yet",
				items: { type: 'string' },
			},
			artifactUrl: {
				type: 'string',
				description:
					'URL of the build in Sentry. Only set when the state is created',
			},
		},
	}),
	PreviousReleaseWithCommitsResponse: () => ({
		anyOf: [
			{ $ref: 'CreateOrganizationReleaseResponse' },
			{ type: 'object', description: 'No release with commits was found.' },
		],
	}),
	ProjectCodeOwners: () => ({
		type: 'object',
		required: [
			'codeMappingId',
			'dateCreated',
			'dateSynced',
			'dateUpdated',
			'id',
			'provider',
			'raw',
		],
		properties: {
			codeMapping: {
				type: 'object',
				description:
					'Code mapping of the CODEOWNERS file. Only set when expand includes codeMapping',
				required: [
					'automaticallyGenerated',
					'defaultBranch',
					'hasCodeOwner',
					'id',
					'integrationId',
					'projectId',
					'projectSlug',
					'provider',
					'repoId',
					'repoName',
					'sourceRoot',
					'stackRoot',
				],
				properties: {
					id: { type: 'string', description: 'ID of the code mapping' },
					projectId: { type: 'string', description: 'ID of the project' },
					projectSlug: { type: 'string', description: 'Slug of the project' },
					repoId: { type: 'string', description: 'ID of the repository' },
					repoName: { type: 'string', description: 'Name of the repository' },
					integrationId: {
						type: 'string',
						nullable: true,
						description: "ID of the repository's integration",
					},
					provider: { $ref: 'shared_c2c9fdab64' },
					stackRoot: {
						type: 'string',
						description: 'Stack trace path prefix that the mapping replaces',
					},
					sourceRoot: {
						type: 'string',
						description: 'Repository path prefix that replaces the stack root',
					},
					defaultBranch: {
						type: 'string',
						nullable: true,
						description: 'Branch to link source files on',
					},
					automaticallyGenerated: {
						type: 'boolean',
						description: 'Whether Sentry created the mapping automatically',
					},
					hasCodeOwner: {
						type: 'boolean',
						description: 'Whether the mapping has a CODEOWNERS file linked',
					},
				},
			},
			ownershipSyntax: {
				type: 'string',
				description:
					'CODEOWNERS rules translated to Sentry ownership rules. Only set when expand includes ownershipSyntax',
			},
			errors: {
				type: 'object',
				description:
					"Owners that couldn't be associated, by reason. Only set when expand includes errors",
				required: [
					'missing_external_teams',
					'missing_external_users',
					'missing_user_emails',
					'teams_without_access',
					'users_without_access',
				],
				properties: {
					missing_user_emails: {
						type: 'array',
						description:
							'Email owners in the CODEOWNERS file with no matching Sentry user',
						items: { type: 'string' },
					},
					missing_external_users: {
						type: 'array',
						description:
							'User owners in the CODEOWNERS file with no external user mapping',
						items: { type: 'string' },
					},
					missing_external_teams: {
						type: 'array',
						description:
							'Team owners in the CODEOWNERS file with no external team mapping',
						items: { type: 'string' },
					},
					teams_without_access: {
						type: 'array',
						description:
							"Teams in the CODEOWNERS file that don't have access to the project",
						items: { type: 'string' },
					},
					users_without_access: {
						type: 'array',
						description:
							"Users in the CODEOWNERS file who aren't members of a team with access to the project",
						items: { type: 'string' },
					},
				},
			},
			schema: {
				description:
					'Parsed rules of the CODEOWNERS file. Only set when expand includes hasTargetingContext',
				anyOf: [
					{
						type: 'object',
						required: ['$version', 'rules'],
						properties: {
							$version: {
								type: 'integer',
								description: 'Version of the ownership rules schema',
							},
							rules: { $ref: 'shared_47ba6b90bc' },
						},
					},
					{
						type: 'object',
						description:
							'Legacy CODEOWNERS records can have an empty schema before it is built.',
					},
				],
			},
			codeOwnersUrl: {
				type: 'string',
				description:
					'URL of the CODEOWNERS file in the repository, or unknown. Only set when expand includes hasTargetingContext',
			},
			id: { type: 'string', description: 'ID of the CODEOWNERS record' },
			raw: { type: 'string', description: 'Contents of the CODEOWNERS file' },
			dateCreated: {
				type: 'string',
				description: 'When the CODEOWNERS file was added (ISO 8601)',
			},
			dateUpdated: {
				type: 'string',
				description: 'When the record was last updated (ISO 8601)',
			},
			dateSynced: {
				type: 'string',
				nullable: true,
				description:
					'When the file was last synced from the repository (ISO 8601). Null when it was never synced',
			},
			codeMappingId: {
				type: 'string',
				description: 'ID of the code mapping of the CODEOWNERS file',
			},
			provider: {
				type: 'string',
				description:
					"Provider of the repository's integration, such as github, or unknown",
			},
		},
	}),
	ProjectCodeOwnersList: () => ({
		type: 'array',
		items: { $ref: 'ProjectCodeOwners' },
	}),
	ProjectFilterResponse: () => ({
		type: 'array',
		items: {
			type: 'object',
			required: ['active', 'id'],
			properties: {
				id: {
					type: 'string',
					description:
						'ID of the inbound filter, such as browser-extensions or legacy-browsers',
				},
				active: {
					description:
						'Whether the filter is on. For legacy-browsers, the list of browsers it filters',
					anyOf: [
						{ type: 'boolean' },
						{ type: 'array', items: { type: 'string' } },
					],
				},
			},
		},
	}),
	ProjectKey: () => ({
		type: 'object',
		description: 'This represents a Sentry Project Client Key.',
		required: [
			'browserSdk',
			'browserSdkVersion',
			'dateCreated',
			'dsn',
			'dynamicSdkLoaderOptions',
			'id',
			'isActive',
			'label',
			'name',
			'projectId',
			'public',
			'rateLimit',
			'secret',
		],
		properties: {
			id: {
				type: 'string',
				description: 'ID of the client key, same as its public key',
			},
			name: { type: 'string', description: 'Name of the client key' },
			label: {
				type: 'string',
				description: 'Name of the client key, same as name',
			},
			public: { type: 'string', nullable: true, description: 'Public key' },
			secret: { type: 'string', nullable: true, description: 'Secret key' },
			projectId: {
				type: 'integer',
				description: 'ID of the project the key belongs to',
			},
			isActive: {
				type: 'boolean',
				description: 'Whether the client key accepts events',
			},
			rateLimit: {
				type: 'object',
				nullable: true,
				description:
					"Rate limit for events sent with the key. Null when there's none",
				required: ['count', 'window'],
				properties: {
					window: {
						type: 'integer',
						description: 'Rate limit window in seconds',
					},
					count: {
						type: 'integer',
						description: 'Number of events accepted per window',
					},
				},
			},
			dsn: {
				type: 'object',
				description: 'DSN and ingestion endpoints for the key',
				required: [
					'cdn',
					'crons',
					'csp',
					'integration',
					'minidump',
					'nel',
					'otlp_logs',
					'otlp_traces',
					'playstation',
					'public',
					'secret',
					'security',
					'unreal',
				],
				properties: {
					secret: {
						type: 'string',
						description: 'DSN that includes the secret key',
					},
					public: {
						type: 'string',
						description: 'Public DSN to configure SDKs with',
					},
					csp: {
						type: 'string',
						description: 'Endpoint for Content Security Policy reports',
					},
					security: {
						type: 'string',
						description: 'Endpoint for security reports',
					},
					minidump: {
						type: 'string',
						description: 'Endpoint for minidump crash reports',
					},
					nel: {
						type: 'string',
						description: 'Endpoint for Network Error Logging reports',
					},
					unreal: {
						type: 'string',
						description: 'Endpoint for Unreal Engine crash reports',
					},
					crons: {
						type: 'string',
						description: 'Endpoint for cron monitor check-ins',
					},
					cdn: {
						type: 'string',
						description: 'URL of the JavaScript SDK Loader script',
					},
					playstation: {
						type: 'string',
						description: 'Endpoint for PlayStation crash reports',
					},
					integration: {
						type: 'string',
						description:
							'Base URL for integration endpoints, such as the OpenTelemetry endpoints',
					},
					otlp_traces: {
						type: 'string',
						description: 'OpenTelemetry (OTLP) endpoint for traces',
					},
					otlp_logs: {
						type: 'string',
						description: 'OpenTelemetry (OTLP) endpoint for logs',
					},
				},
			},
			browserSdkVersion: {
				type: 'string',
				description: 'JavaScript SDK version the Loader serves',
			},
			browserSdk: {
				type: 'object',
				description: 'JavaScript SDK versions the Loader can serve',
				required: ['choices'],
				properties: {
					choices: {
						type: 'array',
						description:
							'JavaScript SDK versions the Loader can serve, as [value, label] pairs',
						items: { type: 'array', items: { type: 'string' } },
					},
				},
			},
			dateCreated: {
				type: 'string',
				nullable: true,
				description: 'When the client key was created (ISO 8601)',
			},
			dynamicSdkLoaderOptions: {
				type: 'object',
				description: 'Features the JavaScript SDK Loader enables',
				required: [
					'hasDebug',
					'hasFeedback',
					'hasLogsAndMetrics',
					'hasPerformance',
					'hasReplay',
				],
				properties: {
					hasReplay: {
						type: 'boolean',
						description: 'Whether the Loader enables Session Replay',
					},
					hasPerformance: {
						type: 'boolean',
						description: 'Whether the Loader enables tracing',
					},
					hasDebug: {
						type: 'boolean',
						description: 'Whether the Loader loads the debug bundle',
					},
					hasFeedback: {
						type: 'boolean',
						description: 'Whether the Loader enables User Feedback',
					},
					hasLogsAndMetrics: {
						type: 'boolean',
						description: 'Whether the Loader enables logs and metrics',
					},
				},
			},
			useCase: {
				type: 'string',
				description:
					'What the key is used for, such as user or profiling. Only included for superusers',
			},
		},
	}),
	ProjectOwnership: () => ({
		type: 'object',
		required: [
			'autoAssignment',
			'codeownersAutoSync',
			'dateCreated',
			'fallthrough',
			'isActive',
			'lastUpdated',
			'raw',
		],
		properties: {
			schema: {
				type: 'object',
				nullable: true,
				description: 'Parsed ownership rules. Null when there are no rules',
				required: ['$version', 'rules'],
				properties: {
					$version: {
						type: 'integer',
						description: 'Version of the ownership rules schema',
					},
					rules: { $ref: 'shared_47ba6b90bc' },
				},
			},
			raw: {
				type: 'string',
				nullable: true,
				description: 'Ownership rules as text',
			},
			fallthrough: {
				type: 'boolean',
				description:
					'Whether issues that match no rule are assigned to all project members',
			},
			dateCreated: {
				type: 'string',
				nullable: true,
				description: 'When the ownership rules were created (ISO 8601)',
			},
			lastUpdated: {
				type: 'string',
				nullable: true,
				description: 'When the ownership rules were last updated (ISO 8601)',
			},
			isActive: {
				type: 'boolean',
				description: 'Whether the ownership rules are active',
			},
			autoAssignment: {
				type: 'string',
				description:
					'Auto-assignment setting: Auto Assign to Suspect Commits, Auto Assign to Issue Owner or Turn off Auto-Assignment',
			},
			codeownersAutoSync: {
				type: 'boolean',
				nullable: true,
				description:
					'Whether CODEOWNERS files sync automatically when they change',
			},
		},
	}),
	ProjectRepoLinkResponse: () => ({
		type: 'object',
		required: ['created', 'id', 'projectId', 'repositoryId', 'source'],
		properties: {
			id: {
				type: 'string',
				description: 'ID of the link between the project and the repository.',
			},
			projectId: { type: 'string', description: 'ID of the project.' },
			repositoryId: { type: 'string', description: 'ID of the repository.' },
			source: {
				type: 'string',
				description:
					'How the link was made: manual, scm_onboarding, auto_event, auto_name_match or seer_preference.',
			},
			created: {
				type: 'boolean',
				description:
					'Whether the request created the link. False when it already existed.',
			},
		},
	}),
	ProjectRepoListResponse: () => ({
		type: 'array',
		items: {
			type: 'object',
			required: [
				'externalId',
				'id',
				'integrationId',
				'projectId',
				'providerKey',
				'repoName',
				'repositoryId',
				'source',
			],
			properties: {
				id: {
					type: 'string',
					description: 'ID of the link between the project and the repository',
				},
				integrationId: {
					type: 'string',
					nullable: true,
					description: "ID of the repository's integration",
				},
				externalId: {
					type: 'string',
					nullable: true,
					description: 'ID of the repository in the provider',
				},
				projectId: { type: 'string', description: 'ID of the project' },
				repositoryId: { type: 'string', description: 'ID of the repository' },
				repoName: { type: 'string', description: 'Name of the repository' },
				source: {
					type: 'string',
					description:
						'How the link was made: manual, scm_onboarding, auto_event, auto_name_match or seer_preference',
				},
				providerKey: {
					type: 'string',
					nullable: true,
					description: "Key of the repository's provider, such as github",
				},
				mappingCount: {
					type: 'integer',
					description:
						'Number of code mappings between the project and the repository',
				},
			},
		},
	}),
	ProjectSeerRepositoriesResponse: () => ({
		type: 'array',
		items: {
			type: 'object',
			required: [
				'branchName',
				'branchOverrides',
				'externalId',
				'id',
				'instructions',
				'integrationId',
				'name',
				'organizationId',
				'owner',
				'provider',
				'repositoryId',
			],
			properties: {
				id: {
					type: 'string',
					description: 'ID of the link between the project and the repository',
				},
				repositoryId: { type: 'string', description: 'ID of the repository' },
				organizationId: {
					type: 'string',
					description: 'ID of the organization',
				},
				provider: {
					type: 'string',
					description:
						'Provider of the repository, such as integrations:github',
				},
				owner: { type: 'string', description: 'Owner of the repository' },
				name: {
					type: 'string',
					description: 'Name of the repository, without the owner',
				},
				externalId: {
					type: 'string',
					description: 'ID of the repository in the provider',
				},
				integrationId: {
					type: 'string',
					nullable: true,
					description: "ID of the repository's integration",
				},
				branchName: {
					type: 'string',
					nullable: true,
					description:
						'Branch Seer uses instead of the default branch. Null when not set',
				},
				branchOverrides: {
					type: 'array',
					description:
						'Deprecated. Branches Seer uses for issues with matching event tags',
					items: {
						type: 'object',
						required: ['branchName', 'id', 'tagName', 'tagValue'],
						properties: {
							id: { type: 'string', description: 'ID of the branch override' },
							tagName: {
								type: 'string',
								description: 'Event tag key to match',
							},
							tagValue: {
								type: 'string',
								description: 'Event tag value to match',
							},
							branchName: {
								type: 'string',
								description:
									'Branch Seer uses for issues whose events have this tag value',
							},
						},
					},
				},
				instructions: {
					type: 'string',
					nullable: true,
					description:
						'Instructions Seer follows when working with the repository',
				},
			},
		},
	}),
	ProjectSizeStatusCheckRulesResponse: () => ({
		type: 'object',
		required: ['enabled', 'rules'],
		properties: {
			enabled: {
				type: 'boolean',
				description: 'Whether size status checks are enabled for the project',
			},
			rules: {
				type: 'array',
				description: 'Rules that make the size status check fail',
				items: {
					type: 'object',
					required: [
						'artifactType',
						'filterQuery',
						'filters',
						'id',
						'measurement',
						'metric',
						'value',
					],
					properties: {
						id: { type: 'string', description: 'ID of the rule' },
						metric: {
							type: 'string',
							description:
								'Size metric the rule checks: install_size or download_size',
							enum: ['install_size', 'download_size'],
						},
						measurement: {
							type: 'string',
							description:
								'How the rule measures size: absolute (size in bytes), absolute_diff (increase in bytes) or relative_diff (increase in percent)',
							enum: ['absolute', 'absolute_diff', 'relative_diff'],
						},
						value: {
							type: 'string',
							description:
								'Threshold that makes the status check fail, in bytes or percent depending on measurement',
						},
						filterQuery: {
							type: 'string',
							description:
								'Search query that selects the builds the rule applies to',
						},
						filters: {
							type: 'array',
							nullable: true,
							description:
								"filterQuery parsed into filters. Null when the query can't be parsed",
							items: {
								type: 'object',
								required: ['conditions', 'key'],
								properties: {
									key: {
										type: 'string',
										description:
											'Build field the filter checks: app_id, build_configuration_name, git_head_ref or platform_name',
										enum: [
											'app_id',
											'build_configuration_name',
											'git_head_ref',
											'platform_name',
										],
									},
									conditions: {
										type: 'array',
										description: 'Conditions on the field',
										items: {
											type: 'object',
											required: ['operator', 'values'],
											properties: {
												operator: {
													type: 'string',
													description:
														"How the condition compares the build's value, such as equals or startsWith",
													enum: [
														'contains',
														'endsWith',
														'equals',
														'in',
														'matches',
														'notContains',
														'notEndsWith',
														'notEquals',
														'notIn',
														'notMatches',
														'notStartsWith',
														'startsWith',
													],
												},
												values: {
													type: 'array',
													description: 'Values the condition compares against',
													items: { type: 'string' },
												},
											},
										},
									},
								},
							},
						},
						artifactType: {
							type: 'string',
							description:
								'Components the rule applies to, such as main_artifact or all_artifacts',
							enum: [
								'main_artifact',
								'watch_artifact',
								'android_dynamic_feature_artifact',
								'app_clip_artifact',
								'all_artifacts',
							],
						},
					},
				},
			},
		},
	}),
	ProjectSnapshotStatusCheckRulesResponse: () => ({
		type: 'object',
		required: ['enabled', 'rules'],
		properties: {
			enabled: {
				type: 'boolean',
				description:
					'Whether snapshot status checks are enabled for the project',
			},
			rules: {
				type: 'object',
				description: 'Which snapshot changes make the status check fail',
				required: [
					'failOnAdded',
					'failOnChanged',
					'failOnRemoved',
					'failOnRenamed',
				],
				properties: {
					failOnAdded: {
						type: 'boolean',
						description:
							'Whether the snapshot status check fails when snapshots are added',
					},
					failOnRemoved: {
						type: 'boolean',
						description:
							'Whether the snapshot status check fails when snapshots are removed',
					},
					failOnChanged: {
						type: 'boolean',
						description:
							'Whether the snapshot status check fails when snapshots change',
					},
					failOnRenamed: {
						type: 'boolean',
						description:
							'Whether the snapshot status check fails when snapshots are renamed',
					},
				},
			},
		},
	}),
	ProjectSummary: () => ({
		type: 'object',
		required: [
			'access',
			'dateCreated',
			'environments',
			'features',
			'firstEvent',
			'firstTransactionEvent',
			'hasAccess',
			'hasFeedbacks',
			'hasFlags',
			'hasInsightsAgentMonitoring',
			'hasInsightsAppStart',
			'hasInsightsAssets',
			'hasInsightsCaches',
			'hasInsightsDb',
			'hasInsightsHttp',
			'hasInsightsMCP',
			'hasInsightsQueues',
			'hasInsightsScreenLoad',
			'hasInsightsVitals',
			'hasLogs',
			'hasMinifiedStackTrace',
			'hasMonitors',
			'hasNewFeedbacks',
			'hasProfiles',
			'hasReplays',
			'hasSessions',
			'hasTraceMetrics',
			'hasUserReports',
			'id',
			'isBookmarked',
			'isMember',
			'latestRelease',
			'name',
			'platform',
			'platforms',
			'slug',
			'team',
			'teams',
		],
		properties: {
			latestDeploys: {
				type: 'object',
				nullable: true,
				description:
					'Latest deploy for each environment, keyed by environment name, with its release version and finish time. Omitted when collapsed',
				additionalProperties: {
					type: 'object',
					additionalProperties: { type: 'string' },
				},
			},
			options: {
				type: 'object',
				description:
					'Requested project options, keyed by option name. Only included when options are requested',
				additionalProperties: {},
			},
			stats: { $ref: 'shared_1facdc9ad1' },
			transactionStats: {
				type: 'array',
				description:
					'Counts of transactions per interval over the requested stats period, as [timestamp, count] pairs. Only included when transaction stats are requested',
				items: {
					type: 'array',
					minLength: 2,
					maxLength: 2,
					items: { type: 'integer' },
				},
			},
			sessionStats: { $ref: 'shared_a4b9c754f9' },
			id: {
				type: 'string',
				description: 'ID of the project',
				pattern: '^[0-9]+$',
			},
			slug: {
				type: 'string',
				description: 'Slug of the project',
				pattern: '^[-a-zA-Z0-9_]+$',
			},
			name: { type: 'string', description: 'Name of the project' },
			platform: {
				type: 'string',
				nullable: true,
				description: 'Platform of the project',
			},
			dateCreated: {
				type: 'string',
				description: 'When the project was created (ISO 8601)',
			},
			isBookmarked: {
				type: 'boolean',
				description: 'Whether the requesting user bookmarked the project',
			},
			isMember: {
				type: 'boolean',
				description:
					'Whether the requesting user is a member of a team with access to the project',
			},
			features: {
				type: 'array',
				description: 'Features enabled for the project',
				items: { type: 'string' },
			},
			firstEvent: {
				type: 'string',
				nullable: true,
				description: 'When the project received its first event (ISO 8601)',
			},
			firstTransactionEvent: {
				type: 'boolean',
				description: 'Whether the project has sent transactions',
			},
			access: {
				type: 'array',
				description:
					'Scopes the requesting user has on the project through team membership and organization role',
				items: { type: 'string' },
			},
			hasAccess: {
				type: 'boolean',
				description: 'Whether the requesting user has access to the project',
			},
			hasFeedbacks: {
				type: 'boolean',
				description: 'Whether the project has sent user feedback',
			},
			hasFlags: {
				type: 'boolean',
				description: 'Whether the project has sent feature flags',
			},
			hasMinifiedStackTrace: {
				type: 'boolean',
				description:
					'Whether the project has sent an event with a minified stack trace',
			},
			hasMonitors: {
				type: 'boolean',
				description: 'Whether the project has cron monitors',
			},
			hasNewFeedbacks: {
				type: 'boolean',
				description:
					'Whether the project has sent user feedback from the user feedback widget',
			},
			hasProfiles: {
				type: 'boolean',
				description: 'Whether the project has sent profiles',
			},
			hasReplays: {
				type: 'boolean',
				description: 'Whether the project has sent replays',
			},
			hasSessions: {
				type: 'boolean',
				description: 'Whether the project has sent sessions',
			},
			hasInsightsHttp: {
				type: 'boolean',
				description:
					'Whether the project has sent HTTP request spans used by Insights',
			},
			hasInsightsDb: {
				type: 'boolean',
				description:
					'Whether the project has sent database spans used by Insights',
			},
			hasInsightsAssets: {
				type: 'boolean',
				description:
					'Whether the project has sent asset spans used by Insights',
			},
			hasInsightsAppStart: {
				type: 'boolean',
				description:
					'Whether the project has sent app start spans used by Insights',
			},
			hasInsightsScreenLoad: {
				type: 'boolean',
				description:
					'Whether the project has sent screen load spans used by Insights',
			},
			hasInsightsVitals: {
				type: 'boolean',
				description:
					'Whether the project has sent web vitals spans used by Insights',
			},
			hasInsightsCaches: {
				type: 'boolean',
				description:
					'Whether the project has sent cache spans used by Insights',
			},
			hasInsightsQueues: {
				type: 'boolean',
				description:
					'Whether the project has sent queue spans used by Insights',
			},
			hasInsightsAgentMonitoring: {
				type: 'boolean',
				description:
					'Whether the project has sent AI agent spans used by Insights',
			},
			hasInsightsMCP: {
				type: 'boolean',
				description: 'Whether the project has sent MCP spans used by Insights',
			},
			hasLogs: {
				type: 'boolean',
				description:
					'Whether the project has sent logs. Always true outside sentry.io',
			},
			hasTraceMetrics: {
				type: 'boolean',
				description:
					'Whether the project has sent trace metrics. Always true outside sentry.io',
			},
			team: {
				type: 'object',
				nullable: true,
				description: 'First team with access to the project; use teams instead',
				required: ['id', 'name', 'slug'],
				properties: {
					id: {
						type: 'string',
						description: 'ID of the team',
						pattern: '^[0-9]+$',
					},
					name: { type: 'string', description: 'Name of the team' },
					slug: {
						type: 'string',
						description: 'Slug of the team',
						pattern: '^[-a-zA-Z0-9_]+$',
					},
				},
			},
			teams: { $ref: 'shared_8043f4f9a0' },
			platforms: {
				type: 'array',
				description: "Platforms seen in the project's events",
				items: { type: 'string' },
			},
			hasUserReports: {
				type: 'boolean',
				description: 'Whether the project has received user reports',
			},
			environments: {
				type: 'array',
				description: "Environments seen in the project's events",
				items: { type: 'string' },
			},
			latestRelease: {
				type: 'object',
				nullable: true,
				description: 'Latest release of the project',
				required: ['version'],
				properties: {
					version: { type: 'string', description: 'Version of the release' },
				},
			},
		},
	}),
	ProjectTeamsResponse: () => ({ type: 'array', items: { $ref: 'BaseTeam' } }),
};
