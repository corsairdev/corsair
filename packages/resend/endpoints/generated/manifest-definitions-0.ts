// Generated from Resend's OpenAPI 1.5.1 (github.com/resend/resend-openapi resend.yaml). Run the Resend generator (corsair-brain kits/plugin-gen/resend) to update.
// Entries are OpenApiSchema values; manifest.ts reads them.
export const definitionData0: Record<string, () => unknown> = {
	AddContactToSegmentResponseSuccess: () => ({
		type: 'object',
		properties: {
			id: { description: 'The ID of the contact.', type: 'string' },
			audienceId: { description: 'The ID of the segment.', type: 'string' },
		},
	}),
	AddInboxThreadLabelsResponseSuccess: () => ({ $ref: 'InboxThreadLabelList' }),
	ApiKey: () => ({
		type: 'object',
		properties: {
			id: { description: 'The ID of the API key.', type: 'string' },
			name: { description: 'The name of the API key.', type: 'string' },
			created_at: {
				description: 'The date and time the API key was created.',
				type: 'string',
			},
			last_used_at: {
				description: 'The date and time the API key was last used.',
				nullable: true,
				type: 'string',
			},
		},
	}),
	Attachment: () => ({
		type: 'object',
		properties: {
			content: {
				description: 'Content of an attached file. Base64-encoded.',
				type: 'string',
			},
			filename: { description: 'Name of attached file.', type: 'string' },
			path: {
				description: 'Path where the attachment file is hosted',
				type: 'string',
			},
			content_type: {
				description:
					'Optional content type for the attachment, if not set it will be derived from the filename property',
				type: 'string',
			},
			content_id: {
				description:
					'Content ID for embedding inline images using cid references (e.g., cid:image001).',
				type: 'string',
			},
		},
	}),
	Automation: () => ({
		type: 'object',
		properties: {
			object: { description: 'Type of the response object.', type: 'string' },
			id: { description: 'The ID of the automation.', type: 'string' },
			name: { description: 'The name of the automation.', type: 'string' },
			status: {
				description:
					'The current status of the automation. - `enabled`: the automation is on, and new runs start when its trigger event is received. - `disabled`: the automation is off, and no runs start or are in progress. - `draining`: the automation was stopped while runs were in progress. No new runs start, the running ones finish, and it becomes `disabled` when its last run ends.',
				enum: ['enabled', 'disabled', 'draining'],
				type: 'string',
			},
			created_at: {
				description: 'The date and time the automation was created.',
				type: 'string',
			},
			updated_at: {
				description: 'The date and time the automation was last updated.',
				nullable: true,
				type: 'string',
			},
			steps: {
				description: 'The steps in the active version of the automation.',
				type: 'array',
				items: { $ref: 'AutomationStepResponse' },
			},
			connections: {
				description:
					'The connections between steps in the active version of the automation.',
				type: 'array',
				items: { $ref: 'AutomationConnection' },
			},
		},
	}),
	AutomationConnection: () => ({
		description: 'A connection between two steps in the automation graph.',
		required: ['from', 'to'],
		type: 'object',
		properties: {
			from: { description: 'The `key` of the source step.', type: 'string' },
			to: { description: 'The `key` of the target step.', type: 'string' },
			type: {
				description: 'The type of connection. Defaults to `default`.',
				enum: [
					'default',
					'condition_met',
					'condition_not_met',
					'timeout',
					'event_received',
				],
				type: 'string',
			},
		},
	}),
	AutomationContactUpdateStep: () => ({
		description:
			'A step that updates the contact the automation is running for.',
		required: ['key', 'type', 'config'],
		type: 'object',
		properties: {
			key: {
				description: 'A unique key for this step within the automation graph.',
				type: 'string',
			},
			type: {
				description: 'The type of automation step.',
				enum: ['contact_update'],
				type: 'string',
			},
			config: { $ref: 'AutomationContactUpdateStepConfig' },
		},
	}),
	AutomationContactUpdateStepConfig: () => ({
		description:
			'Configuration for a `contact_update` step. Each field takes a fixed value or a `VariableRef` (`{ "var": "<path>" }` with a path that starts with `event.`, `contact.` or `wait_events.`).',
		additionalProperties: false,
		type: 'object',
		properties: {
			first_name: {
				description: "The contact's first name.",
				oneOf: [{ nullable: true, type: 'string' }, { $ref: 'VariableRef' }],
			},
			last_name: {
				description: "The contact's last name.",
				oneOf: [{ nullable: true, type: 'string' }, { $ref: 'VariableRef' }],
			},
			unsubscribed: {
				description: 'Whether the contact is unsubscribed from all broadcasts.',
				oneOf: [{ type: 'boolean' }, { $ref: 'VariableRef' }],
			},
			properties: {
				description: 'Contact property values, keyed by property key.',
				additionalProperties: {
					oneOf: [
						{
							nullable: true,
							anyOf: [
								{ type: 'string' },
								{ type: 'number' },
								{ type: 'boolean' },
							],
						},
						{ $ref: 'VariableRef' },
					],
				},
				type: 'object',
			},
		},
	}),
	AutomationGenericStep: () => ({
		description:
			'A `trigger`, `delay`, `wait_for_event`, `condition`, `contact_delete` or `add_to_segment` step.',
		required: ['key', 'type', 'config'],
		type: 'object',
		properties: {
			key: {
				description: 'A unique key for this step within the automation graph.',
				type: 'string',
			},
			type: {
				description: 'The type of automation step.',
				enum: [
					'trigger',
					'delay',
					'wait_for_event',
					'condition',
					'contact_delete',
					'add_to_segment',
				],
				type: 'string',
			},
			config: {
				description:
					'Configuration for the step. Shape depends on `type`: - **trigger**: `{ event_name: string }` - **delay**: `{ duration: string }` — a human-readable duration (e.g. `"30 minutes"`) - **wait_for_event**: `{ event_name: string, timeout?: string, filter_rule?: object }` — `timeout` is a human-readable duration (e.g. `"1 hour"`) - **condition**: A rule tree with `type` (`rule`, `and`, `or`), `field`, `operator`, and `value` - **contact_delete**: `{}` - **add_to_segment**: `{ segment_id: string }`',
				additionalProperties: true,
				type: 'object',
			},
		},
	}),
	AutomationListItem: () => ({
		type: 'object',
		properties: {
			id: { description: 'The ID of the automation.', type: 'string' },
			name: { description: 'The name of the automation.', type: 'string' },
			status: {
				description:
					'The current status of the automation. - `enabled`: the automation is on, and new runs start when its trigger event is received. - `disabled`: the automation is off, and no runs start or are in progress. - `draining`: the automation was stopped while runs were in progress. No new runs start, the running ones finish, and it becomes `disabled` when its last run ends.',
				enum: ['enabled', 'disabled', 'draining'],
				type: 'string',
			},
			created_at: {
				description: 'The date and time the automation was created.',
				type: 'string',
			},
			updated_at: {
				description: 'The date and time the automation was last updated.',
				nullable: true,
				type: 'string',
			},
		},
	}),
	AutomationRun: () => ({
		type: 'object',
		properties: {
			object: { description: 'Type of the response object.', type: 'string' },
			id: { description: 'The ID of the automation run.', type: 'string' },
			status: {
				description:
					'The current status of the automation run. `cancelled` runs were stopped on purpose, `skipped` runs ended on their own.',
				enum: [
					'running',
					'completed',
					'failed',
					'cancelled',
					'quota_exceeded',
					'skipped',
				],
				type: 'string',
			},
			status_reason: {
				description:
					"The reason behind the run's status, for example `missing_variable` or `contact_deleted`. Only present on `failed` and `skipped` runs.",
				type: 'string',
			},
			started_at: {
				description: 'The date and time the run started.',
				nullable: true,
				type: 'string',
			},
			completed_at: {
				description: 'The date and time the run completed.',
				nullable: true,
				type: 'string',
			},
			created_at: {
				description: 'The date and time the run was created.',
				type: 'string',
			},
			steps: {
				description: 'The steps executed in this run, sorted in graph order.',
				type: 'array',
				items: { $ref: 'AutomationRunStep' },
			},
		},
	}),
	AutomationRunListItem: () => ({
		type: 'object',
		properties: {
			id: { description: 'The ID of the automation run.', type: 'string' },
			status: {
				description:
					'The current status of the automation run. `cancelled` runs were stopped on purpose, `skipped` runs ended on their own.',
				enum: [
					'running',
					'completed',
					'failed',
					'cancelled',
					'quota_exceeded',
					'skipped',
				],
				type: 'string',
			},
			status_reason: {
				description:
					"The reason behind the run's status, for example `missing_variable` or `contact_deleted`. Only present on `failed` and `skipped` runs.",
				type: 'string',
			},
			started_at: {
				description: 'The date and time the run started.',
				nullable: true,
				type: 'string',
			},
			completed_at: {
				description: 'The date and time the run completed.',
				nullable: true,
				type: 'string',
			},
			created_at: {
				description: 'The date and time the run was created.',
				type: 'string',
			},
		},
	}),
	AutomationRunStep: () => ({
		description: 'A step execution within an automation run.',
		type: 'object',
		properties: {
			key: { description: 'The key of the automation step.', type: 'string' },
			type: {
				description: 'The type of automation step.',
				enum: [
					'trigger',
					'send_email',
					'delay',
					'wait_for_event',
					'condition',
					'contact_update',
					'contact_delete',
					'add_to_segment',
				],
				type: 'string',
			},
			status: {
				description: 'The execution status of this step.',
				type: 'string',
			},
			started_at: {
				description: 'The date and time the step started executing.',
				nullable: true,
				type: 'string',
			},
			completed_at: {
				description: 'The date and time the step completed executing.',
				nullable: true,
				type: 'string',
			},
			output: {
				description: 'The output produced by the step, if any.',
				nullable: true,
				type: 'object',
			},
			error: {
				description: 'The error produced by the step, if any.',
				nullable: true,
				type: 'object',
			},
			created_at: {
				description: 'The date and time the step record was created.',
				type: 'string',
			},
		},
	}),
	AutomationSendEmailStep: () => ({
		description: 'A step that sends an email from a template.',
		required: ['key', 'type', 'config'],
		type: 'object',
		properties: {
			key: {
				description: 'A unique key for this step within the automation graph.',
				type: 'string',
			},
			type: {
				description: 'The type of automation step.',
				enum: ['send_email'],
				type: 'string',
			},
			config: { $ref: 'AutomationSendEmailStepConfig' },
		},
	}),
	AutomationSendEmailStepConfig: () => ({
		description: 'Configuration for a `send_email` step.',
		required: ['template'],
		type: 'object',
		properties: {
			template: {
				required: ['id'],
				type: 'object',
				properties: {
					id: {
						description: 'The ID of the template to send.',
						type: 'string',
					},
					variables: {
						description:
							'Values for the template variables. Each key is the name of a template variable. Each value is either `{ "var": "<path>" }` to read data when the step runs, or a fixed value. A `var` path must start with `event.`, `contact.` or `wait_events.`; other paths are rejected with a 422.',
						additionalProperties: { $ref: 'TemplateVariableValue' },
						type: 'object',
					},
				},
			},
			subject: { description: 'The email subject.', type: 'string' },
			from: { description: 'The sender email address.', type: 'string' },
			reply_to: { description: 'The reply-to email address.', type: 'string' },
			topic_id: {
				description: 'The ID of the topic the email belongs to.',
				type: 'string',
			},
		},
	}),
	AutomationStep: () => ({
		description:
			'A step in an automation workflow. The `config` object varies based on the step `type`. `send_email` and `contact_update` steps have their own schemas; the other step types share `AutomationGenericStep`.',
		oneOf: [
			{ $ref: 'AutomationSendEmailStep' },
			{ $ref: 'AutomationContactUpdateStep' },
			{ $ref: 'AutomationGenericStep' },
		],
	}),
	AutomationStepResponse: () => ({
		description: 'A step as returned when retrieving an automation.',
		type: 'object',
		properties: {
			key: {
				description: 'The unique key of this step within the automation graph.',
				type: 'string',
			},
			type: {
				description: 'The type of automation step.',
				enum: [
					'trigger',
					'send_email',
					'delay',
					'wait_for_event',
					'condition',
					'contact_update',
					'contact_delete',
					'add_to_segment',
				],
				type: 'string',
			},
			config: {
				description:
					'Configuration for the step. Shape depends on `type`. For `delay` steps, config contains `{ duration: string }` with a human-readable duration (e.g. `"30 minutes"`). For `wait_for_event` steps, config contains `{ event_name: string, timeout?: string, filter_rule?: object }` where `timeout` is a human-readable duration.',
				type: 'object',
			},
		},
	}),
	BatchAddSuppressionsResponseSuccess: () => ({
		type: 'object',
		properties: {
			data: {
				description: 'Array containing the created suppressions.',
				type: 'array',
				items: {
					type: 'object',
					properties: {
						object: { description: 'Type of the object.', type: 'string' },
						id: {
							description: 'Unique identifier for the suppression.',
							type: 'string',
						},
					},
				},
			},
		},
	}),
	BatchRemoveSuppressionsResponseSuccess: () => ({
		type: 'object',
		properties: {
			data: {
				description: 'Array containing the removed suppressions.',
				type: 'array',
				items: {
					type: 'object',
					properties: {
						object: { description: 'Type of the object.', type: 'string' },
						id: {
							description: 'Unique identifier for the suppression.',
							type: 'string',
						},
						deleted: {
							description:
								'Indicates whether the suppression was successfully deleted.',
							type: 'boolean',
						},
					},
				},
			},
		},
	}),
	CancelAutomationRunResponse: () => ({
		type: 'object',
		properties: {
			object: { description: 'Type of the response object.', type: 'string' },
			id: {
				description: 'The ID of the cancelled automation run.',
				type: 'string',
			},
			status: {
				description: 'The status of the automation run after cancelling.',
				type: 'string',
			},
		},
	}),
	CancelBroadcastResponseSuccess: () => ({
		type: 'object',
		properties: {
			id: { description: 'The ID of the broadcast.', type: 'string' },
			object: {
				description: 'The object type of the response.',
				type: 'string',
			},
		},
	}),
	ContactImport: () => ({
		type: 'object',
		properties: {
			object: { description: 'Type of the response object.', type: 'string' },
			id: {
				description: 'Unique identifier for the contact import.',
				type: 'string',
			},
			status: {
				description: 'Current status of the contact import.',
				enum: ['queued', 'in_progress', 'completed', 'failed'],
				type: 'string',
			},
			created_at: {
				description:
					'Timestamp indicating when the contact import was created.',
				type: 'string',
			},
			completed_at: {
				description: 'Timestamp indicating when the contact import completed.',
				nullable: true,
				type: 'string',
			},
			counts: { $ref: 'ContactImportCounts' },
		},
	}),
	ContactImportCounts: () => ({
		type: 'object',
		properties: {
			total: {
				description: 'Total number of rows processed by the import.',
				type: 'integer',
			},
			created: {
				description: 'Number of contacts created by the import.',
				type: 'integer',
			},
			updated: {
				description: 'Number of contacts updated by the import.',
				type: 'integer',
			},
			skipped: {
				description: 'Number of rows skipped by the import.',
				type: 'integer',
			},
			failed: {
				description: 'Number of rows that failed during the import.',
				type: 'integer',
			},
		},
	}),
	CreateApiKeyResponse: () => ({
		type: 'object',
		properties: {
			object: { description: 'The object type.', type: 'string' },
			id: { description: 'The ID of the API key.', type: 'string' },
			token: { description: 'The token of the API key.', type: 'string' },
		},
	}),
	CreateAutomationResponse: () => ({
		type: 'object',
		properties: {
			object: { description: 'Type of the response object.', type: 'string' },
			id: { description: 'The ID of the created automation.', type: 'string' },
		},
	}),
	CreateBroadcastResponseSuccess: () => ({
		type: 'object',
		properties: {
			id: { description: 'The ID of the broadcast.', type: 'string' },
			object: {
				description: 'The object type of the response.',
				type: 'string',
			},
		},
	}),
	CreateContactImportResponseSuccess: () => ({
		type: 'object',
		properties: {
			object: { description: 'Type of the response object.', type: 'string' },
			id: {
				description: 'Unique identifier for the created contact import.',
				type: 'string',
			},
		},
	}),
	CreateContactPropertyResponseSuccess: () => ({
		type: 'object',
		properties: {
			id: { description: 'The ID of the contact property.', type: 'string' },
			object: {
				description: 'The object type of the response.',
				type: 'string',
			},
		},
	}),
	CreateEventResponse: () => ({
		type: 'object',
		properties: {
			object: { description: 'Type of the response object.', type: 'string' },
			id: { description: 'The ID of the created event.', type: 'string' },
		},
	}),
	CreateInboxDraftResponseSuccess: () => ({
		required: ['object', 'id'],
		type: 'object',
		properties: {
			object: { description: 'Type of the response object.', type: 'string' },
			id: { description: 'The ID of the draft.', type: 'string' },
		},
	}),
	CreateInboxLabelResponseSuccess: () => ({
		required: ['object', 'id'],
		type: 'object',
		properties: {
			object: { description: 'Type of the response object.', type: 'string' },
			id: { description: 'The ID of the label.', type: 'string' },
		},
	}),
	CreateInboxResponseSuccess: () => ({
		required: ['object', 'id'],
		type: 'object',
		properties: {
			object: { description: 'Type of the response object.', type: 'string' },
			id: { description: 'The ID of the inbox.', type: 'string' },
		},
	}),
	CreateSegmentResponseSuccess: () => ({
		type: 'object',
		properties: {
			id: { description: 'The ID of the segment.', type: 'string' },
			name: { description: 'The name of the segment.', type: 'string' },
			object: {
				description: 'The object type of the response.',
				type: 'string',
			},
		},
	}),
	CreateSuppressionResponseSuccess: () => ({
		type: 'object',
		properties: {
			object: { description: 'Type of the response object.', type: 'string' },
			id: {
				description: 'Unique identifier for the created suppression.',
				type: 'string',
			},
		},
	}),
	CreateTemplateResponseSuccess: () => ({
		type: 'object',
		properties: {
			id: { description: 'The ID of the template.', type: 'string' },
			object: {
				description: 'The object type of the response.',
				type: 'string',
			},
		},
	}),
	CreateTopicResponseSuccess: () => ({
		type: 'object',
		properties: {
			id: { description: 'The ID of the topic.', type: 'string' },
			object: {
				description: 'The object type of the response.',
				type: 'string',
			},
		},
	}),
	CreateWebhookResponse: () => ({
		type: 'object',
		properties: {
			object: { description: 'The type of object.', type: 'string' },
			id: { description: 'The ID of the webhook.', type: 'string' },
			signing_secret: {
				description: 'The secret key used to verify webhook payloads.',
				type: 'string',
			},
		},
	}),
	DeleteApiKeyResponse: () => ({
		type: 'object',
		properties: {
			object: { description: 'The type of object.', type: 'string' },
			id: { description: 'The ID of the API key.', type: 'string' },
			deleted: {
				description: 'Indicates whether the API key was successfully deleted.',
				type: 'boolean',
			},
		},
	}),
	DeleteAutomationResponse: () => ({
		type: 'object',
		properties: {
			object: { description: 'Type of the response object.', type: 'string' },
			id: { description: 'The ID of the deleted automation.', type: 'string' },
			deleted: {
				description:
					'Indicates whether the automation was successfully deleted.',
				type: 'boolean',
			},
		},
	}),
	DeleteWebhookResponse: () => ({
		type: 'object',
		properties: {
			object: { description: 'The type of object.', type: 'string' },
			id: { description: 'The ID of the deleted webhook.', type: 'string' },
			deleted: {
				description: 'Indicates whether the webhook was successfully deleted.',
				type: 'boolean',
			},
		},
	}),
	Domain: () => ({
		type: 'object',
		properties: {
			object: { description: 'The type of object.', type: 'string' },
			id: { description: 'The ID of the domain.', type: 'string' },
			name: { description: 'The name of the domain.', type: 'string' },
			status: {
				description: 'The status of the domain.',
				enum: [
					'pending',
					'verified',
					'failed',
					'not_started',
					'partially_verified',
					'partially_failed',
				],
				type: 'string',
			},
			created_at: {
				description: 'The date and time the domain was created.',
				type: 'string',
			},
			region: {
				description: 'The region where the domain is hosted.',
				type: 'string',
			},
			open_tracking: {
				description: 'Whether open tracking is enabled for this domain.',
				type: 'boolean',
			},
			click_tracking: {
				description: 'Whether click tracking is enabled for this domain.',
				type: 'boolean',
			},
			tracking_subdomain: {
				description: 'The subdomain used for click and open tracking.',
				type: 'string',
			},
			capabilities: { $ref: 'DomainCapabilities' },
			records: { type: 'array', items: { $ref: 'DomainRecord' } },
		},
	}),
	DomainCapabilities: () => ({
		description:
			'Configure the domain capabilities for sending and receiving emails. At least one capability must be enabled.',
		type: 'object',
		properties: {
			sending: {
				description: 'Enable or disable sending emails from this domain.',
				enum: ['enabled', 'disabled'],
				type: 'string',
			},
			receiving: {
				description: 'Enable or disable receiving emails to this domain.',
				enum: ['enabled', 'disabled'],
				type: 'string',
			},
		},
	}),
	DomainClaim: () => ({
		type: 'object',
		properties: {
			object: { description: 'The type of object.', type: 'string' },
			id: { description: 'The ID of the claim.', type: 'string' },
			name: {
				description: 'The name of the domain being claimed.',
				type: 'string',
			},
			status: {
				description: 'The status of the claim.',
				enum: [
					'pending',
					'verified',
					'completed',
					'blocked',
					'expired',
					'superseded',
					'canceled',
					'failed',
				],
				type: 'string',
			},
			domain_id: {
				description: 'The ID of the placeholder domain created for the claim.',
				nullable: true,
				type: 'string',
			},
			region: {
				description: 'The region where the claimed domain will send from.',
				enum: ['us-east-1', 'eu-west-1', 'sa-east-1', 'ap-northeast-1', null],
				nullable: true,
				type: 'string',
			},
			record: { $ref: 'DomainClaimRecord' },
			blocked_reason: {
				description: 'Why the claim is currently blocked, if applicable.',
				enum: [
					'grace_period',
					'recent_owner_activity',
					'pending_scheduled_emails',
					null,
				],
				nullable: true,
				type: 'string',
			},
			failure_reason: {
				description: 'Why the claim failed, if applicable.',
				nullable: true,
				type: 'string',
			},
			created_at: {
				description: 'The date and time the claim was created.',
				type: 'string',
			},
			expires_at: {
				description: 'The date and time the claim expires if not verified.',
				type: 'string',
			},
		},
	}),
	DomainClaimRecord: () => ({
		description:
			'The TXT record to add to your DNS to prove ownership of the claimed domain.',
		type: 'object',
		properties: {
			type: {
				description: 'The DNS record type. Always TXT for domain claims.',
				enum: ['TXT'],
				type: 'string',
			},
			name: {
				description: 'The name of the DNS record (the domain being claimed).',
				type: 'string',
			},
			value: { description: 'The value of the TXT record.', type: 'string' },
			ttl: { description: 'The time to live for the record.', type: 'string' },
		},
	}),
	DomainConnectLink: () => ({
		required: ['purpose', 'url'],
		type: 'object',
		properties: {
			purpose: {
				description:
					"What the link sets up. `mail` adds the domain's DNS records. `tracking` allows the SSL certificate for the domain's tracking subdomain.",
				enum: ['mail', 'tracking'],
				type: 'string',
			},
			url: {
				description:
					'The URL that opens the DNS provider to approve the records.',
				type: 'string',
			},
		},
	}),
	DomainConnectLinkResponse: () => ({
		required: ['object', 'supported'],
		type: 'object',
		properties: {
			object: { description: 'The type of object.', type: 'string' },
			supported: {
				description:
					'Whether Domain Connect can set up the domain at its DNS provider.',
				type: 'boolean',
			},
			dns_provider: {
				description:
					"The name of the domain's DNS provider. Only present when `supported` is `true`.",
				type: 'string',
			},
			links: {
				description:
					'The Domain Connect links. Only present when `supported` is `true`.',
				type: 'array',
				items: { $ref: 'DomainConnectLink' },
			},
		},
	}),
	DomainRecord: () => ({
		type: 'object',
		properties: {
			record: {
				description:
					'The type of record (SPF for sending, DKIM for sending, Receiving for inbound emails, Tracking & TrackingCAA for click and open tracking).',
				enum: ['SPF', 'DKIM', 'Receiving', 'Tracking', 'TrackingCAA'],
				type: 'string',
			},
			name: { description: 'The name of the DNS record.', type: 'string' },
			type: {
				description: 'The DNS record type.',
				enum: ['MX', 'TXT', 'CNAME', 'CAA'],
				type: 'string',
			},
			ttl: { description: 'The time to live for the record.', type: 'string' },
			status: {
				description: 'The status of the record.',
				enum: [
					'pending',
					'verified',
					'failed',
					'temporary_failure',
					'not_started',
				],
				type: 'string',
			},
			value: { description: 'The value of the record.', type: 'string' },
			priority: {
				description:
					'The priority of the record (only applicable for MX records).',
				type: 'integer',
			},
		},
	}),
	DuplicateAutomationResponse: () => ({
		type: 'object',
		properties: {
			object: { description: 'Type of the response object.', type: 'string' },
			id: {
				description: 'The ID of the duplicated automation.',
				type: 'string',
			},
		},
	}),
	DuplicateBroadcastResponseSuccess: () => ({
		type: 'object',
		properties: {
			id: {
				description: 'The ID of the duplicated broadcast.',
				type: 'string',
			},
			object: {
				description: 'The object type of the response.',
				type: 'string',
			},
		},
	}),
	DuplicateTemplateResponseSuccess: () => ({
		type: 'object',
		properties: {
			id: { description: 'The ID of the duplicated template.', type: 'string' },
			object: {
				description: 'The object type of the response.',
				type: 'string',
			},
		},
	}),
	EmailMetricsDataRow: () => ({
		description:
			'A single breakdown row. Which dimension fields are present depends on the requested `dimensions`; which metric fields are present depends on the requested `metrics`.',
		additionalProperties: { type: 'number' },
		type: 'object',
		properties: {
			period: {
				description: 'Present when `period` is in `dimensions`.',
				type: 'string',
			},
			domain_id: {
				description: 'Present when `domain` is in `dimensions`.',
				type: 'string',
			},
			domain_name: {
				description: 'Present when `domain` is in `dimensions`.',
				type: 'string',
			},
			email_id: {
				description: 'Present when `email` is in `dimensions`.',
				type: 'string',
			},
			broadcast_id: {
				description: 'Present when `broadcast` is in `dimensions`.',
				type: 'string',
			},
			broadcast_name: {
				description: 'Present when `broadcast` is in `dimensions`.',
				type: 'string',
			},
		},
	}),
	Event: () => ({
		type: 'object',
		properties: {
			object: { description: 'Type of the response object.', type: 'string' },
			id: { description: 'The event ID.', type: 'string' },
			name: { description: 'The event name.', type: 'string' },
			schema: {
				description:
					'A flat key/type map defining the event payload schema. Supported types are `string`, `number`, `boolean`, and `date`.',
				nullable: true,
				type: 'object',
			},
			created_at: {
				description: 'The date and time the event was created.',
				type: 'string',
			},
			updated_at: {
				description: 'The date and time the event was last updated.',
				nullable: true,
				type: 'string',
			},
		},
	}),
	EventSummary: () => ({
		type: 'object',
		properties: {
			id: { description: 'The event ID.', type: 'string' },
			name: { description: 'The event name.', type: 'string' },
			schema: {
				description:
					'A flat key/type map defining the event payload schema. Supported types are `string`, `number`, `boolean`, and `date`.',
				nullable: true,
				type: 'object',
			},
			created_at: {
				description: 'The date and time the event was created.',
				type: 'string',
			},
			updated_at: {
				description: 'The date and time the event was last updated.',
				nullable: true,
				type: 'string',
			},
		},
	}),
	ForwardInboxThreadEmailResponseSuccess: () => ({
		required: ['id'],
		type: 'object',
		properties: {
			id: {
				description:
					'The ID of the sent email. Use it with the emails endpoints.',
				type: 'string',
			},
		},
	}),
	GetBroadcastResponseSuccess: () => ({
		type: 'object',
		properties: {
			object: { description: 'The object type.', type: 'string' },
			id: {
				description: 'Unique identifier for the broadcast.',
				type: 'string',
			},
			name: { description: 'Name of the broadcast.', type: 'string' },
			segment_id: {
				description:
					'Unique identifier of the segment this broadcast will be sent to.',
				nullable: true,
				type: 'string',
			},
			from: {
				description: 'The email address of the sender.',
				nullable: true,
				type: 'string',
			},
			subject: {
				description: 'The subject line of the email.',
				nullable: true,
				type: 'string',
			},
			reply_to: {
				description: 'The email addresses to which replies should be sent.',
				nullable: true,
				type: 'array',
				items: { type: 'string' },
			},
			preview_text: {
				description: 'The preview text of the email.',
				nullable: true,
				type: 'string',
			},
			status: { description: 'The status of the broadcast.', type: 'string' },
			created_at: {
				description: 'Timestamp indicating when the broadcast was created.',
				type: 'string',
			},
			scheduled_at: {
				description:
					'Timestamp indicating when the broadcast is scheduled to be sent.',
				nullable: true,
				type: 'string',
			},
			sent_at: {
				description: 'Timestamp indicating when the broadcast was sent.',
				nullable: true,
				type: 'string',
			},
			text: {
				description: 'The plain text version of the broadcast content.',
				nullable: true,
				type: 'string',
			},
			html: {
				description: 'The HTML version of the broadcast content.',
				nullable: true,
				type: 'string',
			},
			topic_id: {
				description: 'The topic ID that the broadcast is scoped to.',
				nullable: true,
				type: 'string',
			},
		},
	}),
	GetContactImportResponseSuccess: () => ({
		allOf: [{ $ref: 'ContactImport' }],
	}),
	GetContactPropertyResponseSuccess: () => ({
		type: 'object',
		properties: {
			object: { description: 'The object type.', type: 'string' },
			id: { description: 'The ID of the contact property.', type: 'string' },
			key: { description: 'The property key.', type: 'string' },
			type: { description: 'The property type.', type: 'string' },
			fallback_value: {
				description:
					'The default value when the property is not set for a contact.',
				oneOf: [
					{ type: 'string' },
					{ type: 'number' },
					{ type: 'boolean' },
					{ type: 'null' },
				],
			},
			created_at: {
				description:
					'Timestamp indicating when the contact property was created.',
				type: 'string',
			},
		},
	}),
	GetContactTopicsResponseSuccess: () => ({
		type: 'object',
		properties: {
			object: { description: 'Type of the response object.', type: 'string' },
			has_more: {
				description: 'Indicates if there are more results available.',
				type: 'boolean',
			},
			data: {
				description: 'Array containing topic subscriptions for this contact.',
				type: 'array',
				items: {
					type: 'object',
					properties: {
						id: {
							description: 'Unique identifier for the topic.',
							type: 'string',
						},
						name: { description: 'Name of the topic.', type: 'string' },
						description: {
							description: 'Description of the topic.',
							nullable: true,
							type: 'string',
						},
						subscription: {
							description: 'The subscription status for this topic.',
							enum: ['opt_in', 'opt_out'],
							type: 'string',
						},
						created_at: {
							description: 'Timestamp indicating when the topic was created.',
							type: 'string',
						},
					},
				},
			},
		},
	}),
	GetEmailsMetricsResponse: () => ({
		type: 'object',
		properties: {
			object: { description: 'Type of the response object.', type: 'string' },
			start_date: {
				description:
					'The start of the requested date range, as an ISO 8601 datetime.',
				type: 'string',
			},
			end_date: {
				description:
					'The end of the requested date range, as an ISO 8601 datetime.',
				type: 'string',
			},
			metrics: {
				description: 'The metrics included in the response.',
				type: 'array',
				items: { type: 'string' },
			},
			dimensions: {
				description: 'The dimensions the response is broken down by.',
				type: 'array',
				items: {
					enum: ['period', 'domain', 'email', 'broadcast'],
					type: 'string',
				},
			},
			granularity: {
				description: 'The bucket size used when `period` is in `dimensions`.',
				enum: ['hourly', 'daily', 'weekly', 'monthly'],
				type: 'string',
			},
			totals: {
				description:
					'The requested metrics, totaled over the whole date range.',
				additionalProperties: { type: 'number' },
				type: 'object',
			},
			data: {
				description:
					'One row per unique combination of the requested `dimensions`. Omitted when `dimensions` is empty.',
				type: 'array',
				items: { $ref: 'EmailMetricsDataRow' },
			},
		},
	}),
	GetInboxAgentResponseSuccess: () => ({ $ref: 'InboxAgent' }),
	GetInboxDraftResponseSuccess: () => ({ $ref: 'InboxDraft' }),
	GetInboxResponseSuccess: () => ({ $ref: 'Inbox' }),
	GetInboxThreadEmailResponseSuccess: () => ({ $ref: 'InboxThreadEmail' }),
	GetInboxThreadResponseSuccess: () => ({ $ref: 'InboxThreadSummary' }),
	GetReceivedEmailResponse: () => ({
		type: 'object',
		properties: {
			object: { description: 'The type of object.', type: 'string' },
			id: { description: 'The ID of the received email.', type: 'string' },
			to: {
				description: 'The recipient email addresses.',
				type: 'array',
				items: { type: 'string' },
			},
			from: { description: 'The sender email address.', type: 'string' },
			subject: { description: 'The email subject.', type: 'string' },
			message_id: {
				description: 'The unique message ID from the email headers.',
				type: 'string',
			},
			bcc: {
				description: 'The BCC recipients.',
				nullable: true,
				type: 'array',
				items: { type: 'string' },
			},
			cc: {
				description: 'The CC recipients.',
				nullable: true,
				type: 'array',
				items: { type: 'string' },
			},
			reply_to: {
				description: 'The reply-to addresses.',
				nullable: true,
				type: 'array',
				items: { type: 'string' },
			},
			received_for: {
				description:
					"The recipient addresses the email was forwarded for, taken from the `for` clause of the message's `Received` headers.",
				type: 'array',
				items: { type: 'string' },
			},
			authentication: {
				description:
					'The SPF, DKIM and DMARC verdicts for the email, or null for emails received before verdicts were recorded.',
				nullable: true,
				type: 'object',
				properties: {
					spf: {
						description: 'The SPF verdict.',
						enum: [
							'pass',
							'fail',
							'gray',
							'processing_failed',
							'disabled',
							'unknown',
						],
						type: 'string',
					},
					dkim: {
						description: 'The DKIM verdict.',
						enum: [
							'pass',
							'fail',
							'gray',
							'processing_failed',
							'disabled',
							'unknown',
						],
						type: 'string',
					},
					dmarc: {
						description: 'The DMARC verdict.',
						enum: [
							'pass',
							'fail',
							'gray',
							'processing_failed',
							'disabled',
							'unknown',
						],
						type: 'string',
					},
				},
			},
			raw: {
				description:
					'A signed link to download the raw message, or null when the raw message is not available.',
				nullable: true,
				type: 'object',
				properties: {
					download_url: {
						description: 'A signed URL to the raw message (.eml).',
						type: 'string',
					},
					expires_at: {
						description: 'When the download URL expires.',
						type: 'string',
					},
				},
			},
			html: {
				description: 'The HTML content of the email.',
				nullable: true,
				type: 'string',
			},
			html_format: {
				description:
					'How inline images appear in `html`, as base64 `data:` URIs or as `cid:` references.',
				enum: ['data_uri', 'cid'],
				type: 'string',
			},
			text: {
				description: 'The plain text content of the email.',
				nullable: true,
				type: 'string',
			},
			headers: {
				description: 'The email headers, keyed by lowercase header name.',
				additionalProperties: { type: 'string' },
				nullable: true,
				type: 'object',
			},
			created_at: {
				description: 'Timestamp when the email was received.',
				type: 'string',
			},
			attachments: {
				description: 'Array of attachments.',
				type: 'array',
				items: {
					type: 'object',
					properties: {
						id: { description: 'The ID of the attachment.', type: 'string' },
						filename: {
							description: 'The filename of the attachment.',
							nullable: true,
							type: 'string',
						},
						content_type: {
							description: 'The MIME type of the attachment.',
							type: 'string',
						},
						content_id: {
							description: 'The content ID for inline attachments.',
							nullable: true,
							type: 'string',
						},
						content_disposition: {
							description: 'How the attachment should be displayed.',
							enum: ['inline', 'attachment', null],
							nullable: true,
							type: 'string',
						},
						size: {
							description: 'Size of the attachment in bytes.',
							type: 'integer',
						},
					},
				},
			},
		},
	}),
	GetSegmentResponseSuccess: () => ({
		type: 'object',
		properties: {
			id: { description: 'The ID of the segment.', type: 'string' },
			object: { description: 'The object type.', type: 'string' },
			name: { description: 'The name of the segment.', type: 'string' },
			filter: {
				description: 'Filter conditions for the segment.',
				type: 'object',
			},
			created_at: {
				description: 'Timestamp indicating when the segment was created.',
				type: 'string',
			},
		},
	}),
	GetSuppressionResponseSuccess: () => ({
		type: 'object',
		properties: {
			object: { description: 'Type of the response object.', type: 'string' },
			id: {
				description: 'Unique identifier for the suppression.',
				type: 'string',
			},
			email: {
				description: 'Email address that is suppressed.',
				type: 'string',
			},
			origin: {
				description: 'Origin of the suppression.',
				enum: ['bounce', 'complaint', 'manual'],
				type: 'string',
			},
			source_id: {
				description:
					'Identifier of the event that caused the suppression, such as the email that bounced or complained.',
				nullable: true,
				type: 'string',
			},
			created_at: {
				description: 'Timestamp indicating when the suppression was created.',
				type: 'string',
			},
		},
	}),
	GetTopicResponseSuccess: () => ({
		type: 'object',
		properties: {
			id: { description: 'The ID of the topic.', type: 'string' },
			object: { description: 'The object type.', type: 'string' },
			name: { description: 'The name of the topic.', type: 'string' },
			description: {
				description: 'A description of the topic.',
				nullable: true,
				type: 'string',
			},
			default_subscription: {
				description: 'The default subscription status for the topic.',
				enum: ['opt_in', 'opt_out'],
				type: 'string',
			},
			visibility: {
				description: 'The visibility of the topic.',
				enum: ['public', 'private'],
				type: 'string',
			},
			created_at: {
				description: 'Timestamp indicating when the topic was created.',
				type: 'string',
			},
		},
	}),
	GetUsageResponseSuccess: () => ({
		type: 'object',
		properties: {
			object: { description: 'The type of object.', type: 'string' },
			emails: {
				type: 'object',
				properties: {
					daily: {
						type: 'object',
						properties: {
							used: {
								description: 'Emails sent and received in the current day.',
								type: 'integer',
							},
							limit: {
								description:
									'The daily plan limit, or `null` when the account has a monthly sending subscription.',
								nullable: true,
								type: 'integer',
							},
							sent: { description: 'Emails sent today.', type: 'integer' },
							received: {
								description: 'Emails received today.',
								type: 'integer',
							},
							resets_at: {
								description:
									'When the daily counter resets, as an ISO 8601 datetime.',
								type: 'string',
							},
						},
					},
					monthly: {
						type: 'object',
						properties: {
							used: {
								description:
									'Emails sent and received in the current billing period.',
								type: 'integer',
							},
							limit: {
								description: 'The monthly plan limit.',
								type: 'integer',
							},
							sent: {
								description: 'Emails sent this billing period.',
								type: 'integer',
							},
							received: {
								description: 'Emails received this billing period.',
								type: 'integer',
							},
							resets_at: {
								description:
									'When the monthly counter resets, as an ISO 8601 datetime.',
								type: 'string',
							},
						},
					},
				},
			},
			contacts: {
				type: 'object',
				properties: {
					used: { description: 'Contacts currently stored.', type: 'integer' },
					limit: { description: 'The plan limit.', type: 'integer' },
				},
			},
			segments: {
				type: 'object',
				properties: {
					used: { description: 'Segments currently created.', type: 'integer' },
					limit: {
						description:
							'The plan limit, or `null` when the account has a contacts subscription.',
						nullable: true,
						type: 'integer',
					},
				},
			},
			broadcasts: {
				type: 'object',
				properties: {
					used: { description: 'Broadcasts sent.', type: 'integer' },
					limit: {
						description: "Always `null`; broadcasts aren't limited.",
						type: 'null',
					},
				},
			},
			ai_credits: {
				type: 'object',
				properties: {
					used: {
						description: 'AI credits consumed in the current period.',
						type: 'integer',
					},
					limit: {
						description: 'The plan limit, or `null` when unlimited.',
						nullable: true,
						type: 'integer',
					},
					next_increase_at: {
						description:
							'When the AI credit balance next increases, as an ISO 8601 datetime, or `null` when unknown.',
						nullable: true,
						type: 'string',
					},
				},
			},
			automation_runs: {
				type: 'object',
				properties: {
					used: {
						description: 'Automation runs in the current billing period.',
						type: 'integer',
					},
					limit: { description: 'The plan limit.', type: 'integer' },
					resets_at: {
						description: 'When the counter resets, as an ISO 8601 datetime.',
						type: 'string',
					},
				},
			},
			domains: {
				type: 'object',
				properties: {
					used: { description: 'Domains currently added.', type: 'integer' },
					limit: {
						description: 'The plan limit, or `null` when unlimited.',
						nullable: true,
						type: 'integer',
					},
				},
			},
			rate_limit: {
				type: 'object',
				properties: {
					limit: {
						description: 'The number of requests allowed per `duration`.',
						type: 'integer',
					},
					duration: {
						description: "The rate-limit window, e.g. `'1000ms'`.",
						type: 'string',
					},
				},
			},
		},
	}),
	GetWebhookEventResponse: () => ({
		type: 'object',
		properties: {
			object: { description: 'The type of object.', type: 'string' },
			id: { description: 'The ID of the webhook event.', type: 'string' },
			type: { description: 'The type of the event.', type: 'string' },
			created_at: {
				description: 'Timestamp indicating when the event was created.',
				type: 'string',
			},
			status: {
				description: 'The delivery status of the event for this webhook.',
				enum: ['pending', 'attempting', 'success', 'failed'],
				type: 'string',
			},
			next_attempt_at: {
				description:
					'Timestamp of the next scheduled delivery attempt, or null when none is scheduled. Always null once the event has succeeded or permanently failed.',
				nullable: true,
				type: 'string',
			},
			payload: {
				description: 'The event payload sent to the webhook endpoint.',
				type: 'object',
			},
		},
	}),
	GetWebhookResponse: () => ({
		type: 'object',
		properties: {
			object: { description: 'The type of object.', type: 'string' },
			id: { description: 'The ID of the webhook.', type: 'string' },
			endpoint: {
				description: 'The URL where webhook events are sent.',
				type: 'string',
			},
			events: {
				description: 'Array of event types subscribed to.',
				nullable: true,
				type: 'array',
				items: { type: 'string' },
			},
			status: {
				description: 'The status of the webhook.',
				enum: ['enabled', 'disabled'],
				type: 'string',
			},
			created_at: {
				description: 'Timestamp indicating when the webhook was created.',
				type: 'string',
			},
			signing_secret: {
				description: 'The secret key used to verify webhook payloads.',
				type: 'string',
			},
		},
	}),
	Inbox: () => ({
		required: [
			'object',
			'id',
			'name',
			'email_address',
			'domain_id',
			'receiving_address',
			'from_name',
			'unread',
			'drafts',
			'last_received',
			'created_at',
			'updated_at',
		],
		type: 'object',
		properties: {
			object: {
				description: 'The object type. Always `inbox`.',
				type: 'string',
			},
			id: { description: 'The ID of the inbox.', type: 'string' },
			name: {
				description:
					'Internal name for the inbox. Recipients do not see it. Falls back to the inbox email address.',
				type: 'string',
			},
			email_address: {
				description: 'The address of the inbox.',
				type: 'string',
			},
			domain_id: {
				description: 'The ID of the domain that owns the address.',
				type: 'string',
			},
			receiving_address: {
				description:
					'The address to forward mail to when forwarding is enabled. `null` otherwise.',
				nullable: true,
				type: 'string',
			},
			from_name: {
				description:
					'The name recipients see when mail is sent from this inbox. `null` when not set.',
				nullable: true,
				type: 'string',
			},
			unread: {
				description: 'The number of unread threads in the Inbox folder.',
				type: 'integer',
			},
			drafts: { description: 'The number of unsent drafts.', type: 'integer' },
			last_received: {
				description:
					'ISO 8601 timestamp of the newest received email in the Inbox folder. `null` when the folder has no received email.',
				nullable: true,
				type: 'string',
			},
			created_at: {
				description: 'ISO 8601 timestamp when the inbox was created.',
				type: 'string',
			},
			updated_at: {
				description: 'ISO 8601 timestamp when the inbox was last updated.',
				type: 'string',
			},
		},
	}),
	InboxAgent: () => ({
		required: ['object', 'instructions', 'tone', 'actions'],
		type: 'object',
		properties: {
			object: {
				description: 'The object type. Always `inbox_agent`.',
				type: 'string',
			},
			instructions: {
				description:
					'Instructions the agent follows when it handles the threads of the inbox. Null when no instructions are set.',
				nullable: true,
				type: 'string',
			},
			tone: {
				description: 'The tone the agent writes in. Null when no tone is set.',
				enum: [
					'concise_professional',
					'concise_casual',
					'expanded_professional',
					'expanded_casual',
					null,
				],
				nullable: true,
				type: 'string',
			},
			actions: {
				description:
					'The actions the agent can take, in the order of the enum. Empty when no actions are enabled.',
				type: 'array',
				items: {
					enum: [
						'draft_reply',
						'forward_thread',
						'add_labels',
						'assign_thread',
						'mark_as_spam',
						'archive',
						'move_to_trash',
					],
					type: 'string',
				},
			},
		},
	}),
	InboxDraft: () => ({
		required: [
			'object',
			'id',
			'type',
			'to',
			'cc',
			'bcc',
			'subject',
			'html',
			'text',
			'thread_id',
			'reply_to_email_id',
			'email_id',
			'created_at',
			'updated_at',
			'attachments',
		],
		type: 'object',
		properties: {
			object: { description: 'The object type.', type: 'string' },
			id: { description: 'The ID of the draft.', type: 'string' },
			type: {
				description:
					'`reply` when the draft replies to an email in an existing thread. `standalone` when the draft starts a new thread.',
				enum: ['standalone', 'reply'],
				type: 'string',
			},
			to: {
				description:
					'The recipients. `null` or empty when no recipients are set.',
				nullable: true,
				type: 'array',
				items: { type: 'string' },
			},
			cc: {
				description: 'The CC recipients.',
				type: 'array',
				items: { type: 'string' },
			},
			bcc: {
				description: 'The BCC recipients.',
				type: 'array',
				items: { type: 'string' },
			},
			subject: { description: 'The subject.', nullable: true, type: 'string' },
			html: { description: 'The HTML body.', nullable: true, type: 'string' },
			text: {
				description:
					'The plain text body. A reply draft created without a body has an empty string.',
				nullable: true,
				type: 'string',
			},
			thread_id: {
				description:
					'The Thread ID when the draft is a reply. `null` otherwise.',
				nullable: true,
				type: 'string',
			},
			reply_to_email_id: {
				description: 'The Email ID the draft replies to. `null` otherwise.',
				nullable: true,
				type: 'string',
			},
			email_id: {
				description:
					'The ID of the outbound email queued when the draft was sent. `null` until the draft is sent.',
				nullable: true,
				type: 'string',
			},
			created_at: {
				description: 'Timestamp when the draft was created.',
				type: 'string',
			},
			updated_at: {
				description: 'Timestamp when the draft was last saved.',
				type: 'string',
			},
			attachments: {
				description: 'The files stored on the draft.',
				type: 'array',
				items: { $ref: 'InboxDraftAttachment' },
			},
		},
	}),
	InboxDraftAttachment: () => ({
		description: 'A file stored on a draft.',
		required: ['id', 'filename', 'content_type', 'size'],
		type: 'object',
		properties: {
			id: { description: 'The ID of the attachment.', type: 'string' },
			filename: {
				description: 'The filename of the attachment.',
				type: 'string',
			},
			content_type: {
				description: 'The MIME type of the attachment.',
				type: 'string',
			},
			size: {
				description: 'The size of the attachment in bytes.',
				type: 'integer',
			},
		},
	}),
	InboxDraftAttachmentInput: () => ({
		description:
			'A file to store on a draft. Send either `content` or a `path` URL. Unlike `POST /emails` attachments, a `path` file is downloaded when the request is made, not when the draft is sent, and a draft attachment cannot use `content_id`. When both `content` and `path` are sent, `path` is ignored.',
		required: ['filename'],
		type: 'object',
		properties: {
			content: {
				description:
					'The content of the file, encoded in base64. It cannot be empty. Required without `path`.',
				type: 'string',
			},
			path: {
				description:
					'A URL to download the file from, starting with `http` or `https`. Required without `content`. A file that cannot be downloaded returns a 422, and so does a request whose downloads take more than 20 seconds together.',
				type: 'string',
			},
			filename: {
				description:
					'The filename of the attachment. A blocked file type returns a 422.',
				minLength: 1,
				type: 'string',
			},
			content_type: {
				description:
					'The MIME type of the attachment. It must be a valid MIME type, such as `application/pdf`, or the request returns a 422. Required with `content`. With `path`, it defaults to the content type of the downloaded file.',
				minLength: 1,
				type: 'string',
			},
		},
	}),
	InboxDraftListItem: () => ({
		required: [
			'id',
			'type',
			'to',
			'cc',
			'bcc',
			'subject',
			'snippet',
			'thread_id',
			'reply_to_email_id',
			'updated_at',
			'attachments',
		],
		type: 'object',
		properties: {
			id: { description: 'The ID of the draft.', type: 'string' },
			type: {
				description:
					'`reply` when the draft replies to an email in an existing thread. `standalone` when the draft starts a new thread.',
				enum: ['standalone', 'reply'],
				type: 'string',
			},
			to: {
				description:
					'The recipients. `null` or empty when no recipients are set.',
				nullable: true,
				type: 'array',
				items: { type: 'string' },
			},
			cc: {
				description: 'The CC recipients.',
				type: 'array',
				items: { type: 'string' },
			},
			bcc: {
				description: 'The BCC recipients.',
				type: 'array',
				items: { type: 'string' },
			},
			subject: { description: 'The subject.', nullable: true, type: 'string' },
			snippet: {
				description: 'A short preview of the body.',
				nullable: true,
				type: 'string',
			},
			thread_id: {
				description:
					'The Thread ID when the draft is a reply. `null` otherwise.',
				nullable: true,
				type: 'string',
			},
			reply_to_email_id: {
				description: 'The Email ID the draft replies to. `null` otherwise.',
				nullable: true,
				type: 'string',
			},
			updated_at: {
				description: 'Timestamp when the draft was last saved.',
				type: 'string',
			},
			attachments: {
				description: 'The files stored on the draft.',
				type: 'array',
				items: { $ref: 'InboxDraftAttachment' },
			},
		},
	}),
	InboxLabel: () => ({
		required: ['id', 'name', 'color', 'created_at'],
		type: 'object',
		properties: {
			id: { description: 'The ID of the label.', type: 'string' },
			name: { description: 'The name of the label.', type: 'string' },
			color: {
				description:
					'The color of the label, as a `#RRGGBB` hex color in uppercase.',
				pattern: '^#[0-9A-Fa-f]{6}$',
				type: 'string',
			},
			created_at: {
				description: 'Timestamp when the label was created.',
				type: 'string',
			},
		},
	}),
	InboxThread: () => ({
		description: "A thread as it appears in the list of an inbox's threads.",
		required: [
			'id',
			'subject',
			'from',
			'to',
			'cc',
			'bcc',
			'labels',
			'email_count',
			'has_attachment',
			'has_draft',
			'read',
			'received_at',
			'folder',
		],
		type: 'object',
		properties: {
			id: { description: 'The ID of the thread.', type: 'string' },
			subject: {
				description: 'The subject of the thread.',
				nullable: true,
				type: 'string',
			},
			from: {
				description: 'The sender email address. Can include the display name.',
				nullable: true,
				type: 'string',
			},
			to: {
				description:
					'The recipients of the most recent email. For a received email, these are the addresses it was delivered to, not the full `To` header.',
				type: 'array',
				items: { type: 'string' },
			},
			cc: {
				description: 'The CC recipients of the most recent email.',
				type: 'array',
				items: { type: 'string' },
			},
			bcc: {
				description:
					'The BCC recipients of the most recent email. Always empty for a received email.',
				type: 'array',
				items: { type: 'string' },
			},
			labels: {
				description: 'The labels attached to the thread.',
				type: 'array',
				items: { $ref: 'InboxThreadLabel' },
			},
			email_count: {
				description: 'The number of emails in the thread.',
				type: 'integer',
			},
			has_attachment: {
				description:
					'Whether the most recent email in the thread has an attachment.',
				type: 'boolean',
			},
			has_draft: {
				description: 'Whether the thread has an unsent draft.',
				type: 'boolean',
			},
			read: {
				description: 'True only when every email in the thread is read.',
				type: 'boolean',
			},
			received_at: {
				description: 'Timestamp when the thread was last active.',
				type: 'string',
			},
			folder: {
				description:
					'The folder the thread is in. Every thread is in exactly one folder. `inbox` holds threads with at least one received email. `archive` and `spam` hold threads moved there. `trash` holds threads scheduled for deletion in 30 days. `sent` holds threads whose emails are all outbound, and is assigned automatically.',
				enum: ['inbox', 'archive', 'spam', 'sent', 'trash'],
				type: 'string',
			},
		},
	}),
	InboxThreadEmail: () => ({
		required: [
			'id',
			'direction',
			'from',
			'to',
			'cc',
			'bcc',
			'reply_to',
			'subject',
			'message_id',
			'html',
			'text',
			'attachments',
			'read',
			'received_at',
		],
		type: 'object',
		properties: {
			id: { description: 'The ID of the message.', type: 'string' },
			direction: {
				description:
					'Whether the inbox received the message (`inbound`) or sent it (`outbound`). A message the inbox sent to itself is `inbound`, so a reply to it goes to its sender.',
				enum: ['inbound', 'outbound'],
				type: 'string',
			},
			from: {
				description:
					'Sender email address. Includes the display name when the sender has one, in the format "Name <sender@domain.com>".',
				type: 'string',
			},
			to: {
				description:
					'The recipients of the message. For a received message, these are the addresses it was delivered to, not the full `To` header.',
				type: 'array',
				items: { type: 'string' },
			},
			cc: {
				description: 'The CC recipients of the message.',
				type: 'array',
				items: { type: 'string' },
			},
			bcc: {
				description:
					'The BCC recipients of the message. Always empty for a received message.',
				type: 'array',
				items: { type: 'string' },
			},
			reply_to: {
				description: 'The Reply-To addresses of the message.',
				type: 'array',
				items: { type: 'string' },
			},
			subject: {
				description: 'The subject of the message.',
				nullable: true,
				type: 'string',
			},
			message_id: {
				description: 'The Message-ID header of the message.',
				nullable: true,
				type: 'string',
			},
			html: { description: 'The HTML body.', nullable: true, type: 'string' },
			text: {
				description: 'The plain-text body.',
				nullable: true,
				type: 'string',
			},
			attachments: {
				description: 'The attachments of the message.',
				type: 'array',
				items: { $ref: 'InboxThreadEmailAttachment' },
			},
			read: {
				description: 'Whether the message has been read.',
				type: 'boolean',
			},
			received_at: {
				description:
					'Timestamp when the inbox received the message, or when the inbox sent it.',
				type: 'string',
			},
		},
	}),
	InboxThreadEmailAttachment: () => ({
		required: ['id', 'filename', 'size'],
		type: 'object',
		properties: {
			id: { description: 'The ID of the attachment.', type: 'string' },
			filename: {
				description: 'The filename of the attachment.',
				nullable: true,
				type: 'string',
			},
			size: {
				description: 'The size of the attachment in bytes.',
				nullable: true,
				type: 'integer',
			},
		},
	}),
	InboxThreadLabel: () => ({
		required: ['id', 'name', 'color'],
		type: 'object',
		properties: {
			id: { description: 'The ID of the label.', type: 'string' },
			name: { description: 'The name of the label.', type: 'string' },
			color: {
				description:
					'The color of the label, as a `#RRGGBB` hex color in uppercase.',
				pattern: '^#[0-9A-Fa-f]{6}$',
				type: 'string',
			},
		},
	}),
	InboxThreadLabelList: () => ({
		required: ['object', 'data'],
		type: 'object',
		properties: {
			object: { description: 'Type of the response object.', type: 'string' },
			data: {
				description: 'Every label on the thread after the change.',
				type: 'array',
				items: { $ref: 'InboxThreadLabel' },
			},
		},
	}),
	InboxThreadSearchResult: () => ({
		allOf: [
			{ $ref: 'InboxThread' },
			{
				required: ['matched_email_id'],
				type: 'object',
				properties: {
					matched_email_id: {
						description:
							'The ID of the email in the thread that matched the search. When `query` has words or phrases, it is the most relevant match. Otherwise, it is the newest. It is the same `id` that the list thread emails endpoint returns, so use it as `email_id` with the get, reply and forward endpoints. Null when the search index returns no matched email for the thread.',
						nullable: true,
						type: 'string',
					},
				},
			},
		],
	}),
	InboxThreadSummary: () => ({
		description: 'The summary of a single thread.',
		required: ['object', 'id', 'subject', 'folder', 'labels', 'read'],
		type: 'object',
		properties: {
			object: { description: 'The object type.', type: 'string' },
			id: { description: 'The ID of the thread.', type: 'string' },
			subject: {
				description: 'The subject of the thread.',
				nullable: true,
				type: 'string',
			},
			folder: {
				description: 'The folder the thread is in.',
				enum: ['inbox', 'archive', 'spam', 'sent', 'trash'],
				type: 'string',
			},
			labels: {
				description: 'The labels attached to the thread.',
				type: 'array',
				items: { $ref: 'InboxThreadLabel' },
			},
			read: {
				description: 'True only when every email in the thread is read.',
				type: 'boolean',
			},
		},
	}),
	ListApiKeysResponse: () => ({
		type: 'object',
		properties: {
			object: { description: 'Type of the response object.', type: 'string' },
			has_more: {
				description: 'Indicates if there are more results available.',
				type: 'boolean',
			},
			data: { type: 'array', items: { $ref: 'ApiKey' } },
		},
	}),
	ListAttachmentsResponse: () => ({
		type: 'object',
		properties: {
			object: { description: 'Type of the response object.', type: 'string' },
			has_more: {
				description: 'Indicates if there are more results available.',
				type: 'boolean',
			},
			data: {
				description: 'Array containing attachment information.',
				type: 'array',
				items: {
					type: 'object',
					properties: {
						id: { description: 'The ID of the attachment.', type: 'string' },
						filename: {
							description: 'The filename of the attachment.',
							nullable: true,
							type: 'string',
						},
						content_type: {
							description: 'The MIME type of the attachment.',
							type: 'string',
						},
						content_id: {
							description: 'The content ID for inline attachments.',
							type: 'string',
						},
						content_disposition: {
							description: 'How the attachment should be displayed.',
							enum: ['inline', 'attachment', null],
							nullable: true,
							type: 'string',
						},
						download_url: {
							description: 'Signed URL to download the attachment content.',
							type: 'string',
						},
						expires_at: {
							description: 'Timestamp when the download URL expires.',
							type: 'string',
						},
						size: {
							description: 'Size of the attachment in bytes.',
							type: 'integer',
						},
					},
				},
			},
		},
	}),
	ListAutomationRunsResponse: () => ({
		type: 'object',
		properties: {
			object: { description: 'Type of the response object.', type: 'string' },
			has_more: {
				description: 'Indicates if there are more results available.',
				type: 'boolean',
			},
			data: {
				description: 'Array of automation runs.',
				type: 'array',
				items: { $ref: 'AutomationRunListItem' },
			},
		},
	}),
	ListAutomationsResponse: () => ({
		type: 'object',
		properties: {
			object: { description: 'Type of the response object.', type: 'string' },
			has_more: {
				description: 'Indicates if there are more results available.',
				type: 'boolean',
			},
			data: {
				description: 'Array of automations.',
				type: 'array',
				items: { $ref: 'AutomationListItem' },
			},
		},
	}),
	ListBroadcastClickedLinksResponseSuccess: () => ({
		type: 'object',
		properties: {
			object: { description: 'Type of the response object.', type: 'string' },
			has_more: {
				description: 'Indicates if there are more results available.',
				type: 'boolean',
			},
			data: {
				description: "Array containing the broadcast's clicked links.",
				type: 'array',
				items: {
					type: 'object',
					properties: {
						id: {
							description:
								'An opaque cursor for this row, used only for pagination. It does not identify any entity in Resend.',
							type: 'string',
						},
						url: { description: 'The URL that was clicked.', type: 'string' },
						clicks: {
							description: 'Total number of clicks on this URL.',
							type: 'integer',
						},
						unique_clicks: {
							description: 'Number of unique clicks on this URL.',
							type: 'integer',
						},
					},
				},
			},
		},
	}),
	ListBroadcastRecipientsResponseSuccess: () => ({
		type: 'object',
		properties: {
			object: { description: 'Type of the response object.', type: 'string' },
			has_more: {
				description: 'Indicates if there are more results available.',
				type: 'boolean',
			},
			data: {
				description: 'Array containing broadcast recipients.',
				type: 'array',
				items: {
					type: 'object',
					properties: {
						id: {
							description:
								'Opaque cursor identifying this row, used for pagination.',
							type: 'string',
						},
						contact_id: {
							description:
								'The ID of the contact associated with this recipient, if one exists.',
							nullable: true,
							type: 'string',
						},
						email: {
							description: "The recipient's email address.",
							type: 'string',
						},
						count: {
							description:
								'The number of times this recipient triggered the event. Only present when `type` is `opened` or `clicked`.',
							type: 'integer',
						},
						bounce_type: {
							description:
								'The type of bounce. Only present when `type` is `bounced`.',
							enum: ['permanent', 'transient', 'undetermined'],
							type: 'string',
						},
						clicked_links: {
							description:
								'The links this recipient clicked. Only present when `type` is `clicked`.',
							type: 'array',
							items: {
								type: 'object',
								properties: {
									url: { description: 'The clicked URL.', type: 'string' },
									clicks: {
										description:
											'The number of times this recipient clicked this URL.',
										type: 'integer',
									},
								},
							},
						},
					},
				},
			},
		},
	}),
	ListBroadcastsResponseSuccess: () => ({
		type: 'object',
		properties: {
			object: { description: 'Type of the response object.', type: 'string' },
			has_more: {
				description: 'Indicates if there are more results available.',
				type: 'boolean',
			},
			data: {
				description: 'Array containing broadcast information.',
				type: 'array',
				items: {
					type: 'object',
					properties: {
						id: {
							description: 'Unique identifier for the broadcast.',
							type: 'string',
						},
						name: { description: 'Name of the broadcast.', type: 'string' },
						segment_id: {
							description:
								'Unique identifier of the segment this broadcast will be sent to.',
							nullable: true,
							type: 'string',
						},
						status: {
							description: 'The status of the broadcast.',
							type: 'string',
						},
						created_at: {
							description:
								'Timestamp indicating when the broadcast was created.',
							type: 'string',
						},
						scheduled_at: {
							description:
								'Timestamp indicating when the broadcast is scheduled to be sent.',
							nullable: true,
							type: 'string',
						},
						sent_at: {
							description: 'Timestamp indicating when the broadcast was sent.',
							nullable: true,
							type: 'string',
						},
					},
				},
			},
		},
	}),
	ListContactImportsResponseSuccess: () => ({
		type: 'object',
		properties: {
			object: { description: 'Type of the response object.', type: 'string' },
			has_more: {
				description: 'Indicates if there are more results available.',
				type: 'boolean',
			},
			data: {
				description: 'Array containing contact imports.',
				type: 'array',
				items: { $ref: 'ContactImport' },
			},
		},
	}),
	ListContactPropertiesResponseSuccess: () => ({
		type: 'object',
		properties: {
			object: { description: 'Type of the response object.', type: 'string' },
			has_more: {
				description: 'Indicates if there are more results available.',
				type: 'boolean',
			},
			data: {
				description: 'Array containing contact property information.',
				type: 'array',
				items: {
					type: 'object',
					properties: {
						id: {
							description: 'Unique identifier for the contact property.',
							type: 'string',
						},
						key: { description: 'The property key.', type: 'string' },
						type: { description: 'The property type.', type: 'string' },
						fallback_value: {
							description:
								'The default value when the property is not set for a contact.',
							oneOf: [
								{ type: 'string' },
								{ type: 'number' },
								{ type: 'boolean' },
								{ type: 'null' },
							],
						},
						created_at: {
							description:
								'Timestamp indicating when the contact property was created.',
							type: 'string',
						},
					},
				},
			},
		},
	}),
	ListContactSegmentsResponseSuccess: () => ({
		type: 'object',
		properties: {
			object: { description: 'Type of the response object.', type: 'string' },
			has_more: {
				description: 'Indicates if there are more results available.',
				type: 'boolean',
			},
			data: {
				description: 'Array containing segment information for this contact.',
				type: 'array',
				items: {
					type: 'object',
					properties: {
						id: {
							description: 'Unique identifier for the segment.',
							type: 'string',
						},
						name: { description: 'Name of the segment.', type: 'string' },
						created_at: {
							description:
								'Timestamp indicating when the contact was added to the segment.',
							type: 'string',
						},
					},
				},
			},
		},
	}),
	ListContactsResponseSuccess: () => ({
		type: 'object',
		properties: {
			object: { description: 'Type of the response object.', type: 'string' },
			has_more: {
				description: 'Indicates if there are more results available.',
				type: 'boolean',
			},
			data: {
				description: 'Array containing contact information.',
				type: 'array',
				items: {
					type: 'object',
					properties: {
						id: {
							description: 'Unique identifier for the contact.',
							type: 'string',
						},
						email: {
							description: 'Email address of the contact.',
							type: 'string',
						},
						first_name: {
							description: 'First name of the contact.',
							nullable: true,
							type: 'string',
						},
						last_name: {
							description: 'Last name of the contact.',
							nullable: true,
							type: 'string',
						},
						created_at: {
							description: 'Timestamp indicating when the contact was created.',
							type: 'string',
						},
						unsubscribed: {
							description: 'Indicates if the contact is unsubscribed.',
							type: 'boolean',
						},
					},
				},
			},
		},
	}),
	ListEventsResponse: () => ({
		type: 'object',
		properties: {
			object: { description: 'Type of the response object.', type: 'string' },
			has_more: {
				description: 'Indicates if there are more results available.',
				type: 'boolean',
			},
			data: {
				description: 'Array containing event information.',
				type: 'array',
				items: { $ref: 'EventSummary' },
			},
		},
	}),
	ListInboxDraftsResponseSuccess: () => ({
		required: ['object', 'has_more', 'data'],
		type: 'object',
		properties: {
			object: { description: 'Type of the response object.', type: 'string' },
			has_more: {
				description: 'Indicates if there are more results available.',
				type: 'boolean',
			},
			data: {
				description:
					'The unsent drafts on this page, most recently updated first.',
				type: 'array',
				items: { $ref: 'InboxDraftListItem' },
			},
		},
	}),
	ListInboxLabelsResponseSuccess: () => ({
		required: ['object', 'data'],
		type: 'object',
		properties: {
			object: { description: 'Type of the response object.', type: 'string' },
			data: {
				description: 'The labels on the inbox, oldest first.',
				type: 'array',
				items: { $ref: 'InboxLabel' },
			},
		},
	}),
	ListInboxThreadEmailsResponseSuccess: () => ({
		required: ['object', 'has_more', 'data'],
		type: 'object',
		properties: {
			object: { description: 'Type of the response object.', type: 'string' },
			has_more: {
				description: 'Indicates if there are more results available.',
				type: 'boolean',
			},
			data: {
				description: 'The messages of the thread on this page, oldest first.',
				type: 'array',
				items: { $ref: 'InboxThreadEmail' },
			},
		},
	}),
	ListInboxThreadsResponseSuccess: () => ({
		required: ['object', 'has_more', 'data'],
		type: 'object',
		properties: {
			object: { description: 'Type of the response object.', type: 'string' },
			has_more: {
				description: 'Indicates if there are more results available.',
				type: 'boolean',
			},
			data: {
				description: 'The matching threads, most recently active first.',
				type: 'array',
				items: { $ref: 'InboxThread' },
			},
		},
	}),
	ListInboxesResponseSuccess: () => ({
		required: ['object', 'has_more', 'data'],
		type: 'object',
		properties: {
			object: { description: 'Type of the response object.', type: 'string' },
			has_more: {
				description: 'Indicates if there are more results available.',
				type: 'boolean',
			},
			data: {
				description: 'Array containing inbox information.',
				type: 'array',
				items: {
					required: [
						'id',
						'name',
						'email_address',
						'from_name',
						'unread',
						'last_received',
						'created_at',
						'updated_at',
					],
					type: 'object',
					properties: {
						id: { description: 'The ID of the inbox.', type: 'string' },
						name: {
							description:
								'Internal name for the inbox. Recipients do not see it.',
							nullable: true,
							type: 'string',
						},
						email_address: {
							description: 'The address of the inbox.',
							type: 'string',
						},
						from_name: {
							description:
								'The name recipients see when mail is sent from this inbox. `null` when not set.',
							nullable: true,
							type: 'string',
						},
						unread: {
							description: 'The number of unread threads in the Inbox folder.',
							type: 'integer',
						},
						last_received: {
							description:
								'ISO 8601 timestamp of the newest received email in the Inbox folder. `null` when the folder has no received email.',
							nullable: true,
							type: 'string',
						},
						created_at: {
							description: 'ISO 8601 timestamp when the inbox was created.',
							type: 'string',
						},
						updated_at: {
							description:
								'ISO 8601 timestamp when the inbox was last updated.',
							type: 'string',
						},
					},
				},
			},
		},
	}),
	ListLogsResponse: () => ({
		type: 'object',
		properties: {
			object: { description: 'Type of the response object.', type: 'string' },
			has_more: {
				description: 'Indicates if there are more results available.',
				type: 'boolean',
			},
			data: {
				description: 'Array containing log information.',
				type: 'array',
				items: { $ref: 'LogSummary' },
			},
		},
	}),
	ListOAuthGrantsResponse: () => ({
		type: 'object',
		properties: {
			object: { description: 'Type of the response object.', type: 'string' },
			has_more: {
				description: 'Indicates if there are more results available.',
				type: 'boolean',
			},
			data: { type: 'array', items: { $ref: 'OAuthGrant' } },
		},
	}),
	ListReceivedEmailsResponse: () => ({
		type: 'object',
		properties: {
			object: { description: 'Type of the response object.', type: 'string' },
			has_more: {
				description: 'Indicates if there are more results available.',
				type: 'boolean',
			},
			data: {
				description: 'Array containing received email information.',
				type: 'array',
				items: {
					type: 'object',
					properties: {
						id: {
							description: 'The ID of the received email.',
							type: 'string',
						},
						to: {
							description: 'The recipient email addresses.',
							type: 'array',
							items: { type: 'string' },
						},
						from: { description: 'The sender email address.', type: 'string' },
						subject: { description: 'The email subject.', type: 'string' },
						message_id: {
							description: 'The unique message ID from the email headers.',
							type: 'string',
						},
						bcc: {
							description: 'The BCC recipients.',
							nullable: true,
							type: 'array',
							items: { type: 'string' },
						},
						cc: {
							description: 'The CC recipients.',
							nullable: true,
							type: 'array',
							items: { type: 'string' },
						},
						reply_to: {
							description: 'The reply-to addresses.',
							nullable: true,
							type: 'array',
							items: { type: 'string' },
						},
						created_at: {
							description: 'Timestamp when the email was received.',
							type: 'string',
						},
						attachments: {
							description: 'Array of attachments for this email.',
							type: 'array',
							items: {
								type: 'object',
								properties: {
									id: {
										description: 'The ID of the attachment.',
										type: 'string',
									},
									filename: {
										description: 'The filename of the attachment.',
										nullable: true,
										type: 'string',
									},
									content_type: {
										description: 'The MIME type of the attachment.',
										type: 'string',
									},
									content_id: {
										description: 'The content ID for inline attachments.',
										nullable: true,
										type: 'string',
									},
									content_disposition: {
										description: 'How the attachment should be displayed.',
										enum: ['inline', 'attachment', null],
										nullable: true,
										type: 'string',
									},
									size: {
										description: 'Size of the attachment in bytes.',
										nullable: true,
										type: 'integer',
									},
								},
							},
						},
					},
				},
			},
		},
	}),
	ListSegmentsResponseSuccess: () => ({
		type: 'object',
		properties: {
			object: { description: 'Type of the response object.', type: 'string' },
			has_more: {
				description: 'Indicates if there are more results available.',
				type: 'boolean',
			},
			data: {
				description: 'Array containing segment information.',
				type: 'array',
				items: {
					type: 'object',
					properties: {
						id: {
							description: 'Unique identifier for the segment.',
							type: 'string',
						},
						name: { description: 'Name of the segment.', type: 'string' },
						created_at: {
							description: 'Timestamp indicating when the segment was created.',
							type: 'string',
						},
					},
				},
			},
		},
	}),
	ListSuppressionsResponseSuccess: () => ({
		type: 'object',
		properties: {
			object: { description: 'Type of the response object.', type: 'string' },
			has_more: {
				description: 'Indicates if there are more results available.',
				type: 'boolean',
			},
			data: {
				description: 'Array containing suppression information.',
				type: 'array',
				items: {
					type: 'object',
					properties: {
						id: {
							description: 'Unique identifier for the suppression.',
							type: 'string',
						},
						email: {
							description: 'Email address that is suppressed.',
							type: 'string',
						},
						origin: {
							description: 'Origin of the suppression.',
							enum: ['bounce', 'complaint', 'manual'],
							type: 'string',
						},
						source_id: {
							description:
								'Identifier of the event that caused the suppression, such as the email that bounced or complained.',
							nullable: true,
							type: 'string',
						},
						created_at: {
							description:
								'Timestamp indicating when the suppression was created.',
							type: 'string',
						},
					},
				},
			},
		},
	}),
	ListTemplatesResponseSuccess: () => ({
		type: 'object',
		properties: {
			object: { description: 'Type of the response object.', type: 'string' },
			data: {
				description: 'Array containing templates information.',
				type: 'array',
				items: { $ref: 'TemplateListItem' },
			},
			has_more: {
				description: 'Indicates if there are more templates to retrieve.',
				type: 'boolean',
			},
		},
	}),
	ListTopicsResponseSuccess: () => ({
		type: 'object',
		properties: {
			object: { description: 'Type of the response object.', type: 'string' },
			has_more: {
				description: 'Indicates if there are more results available.',
				type: 'boolean',
			},
			data: {
				description: 'Array containing topic information.',
				type: 'array',
				items: {
					type: 'object',
					properties: {
						id: {
							description: 'Unique identifier for the topic.',
							type: 'string',
						},
						name: { description: 'Name of the topic.', type: 'string' },
						description: {
							description: 'A description of the topic.',
							nullable: true,
							type: 'string',
						},
						default_subscription: {
							description: 'The default subscription status for the topic.',
							enum: ['opt_in', 'opt_out'],
							type: 'string',
						},
						visibility: {
							description: 'The visibility of the topic.',
							enum: ['public', 'private'],
							type: 'string',
						},
						created_at: {
							description: 'Timestamp indicating when the topic was created.',
							type: 'string',
						},
					},
				},
			},
		},
	}),
	ListWebhookEventAttemptsResponse: () => ({
		type: 'object',
		properties: {
			object: { description: 'Type of the response object.', type: 'string' },
			has_more: {
				description: 'Indicates if there are more results available.',
				type: 'boolean',
			},
			data: {
				description: 'Array containing webhook event attempt information.',
				type: 'array',
				items: {
					type: 'object',
					properties: {
						id: {
							description: 'The ID of the webhook event attempt.',
							type: 'string',
						},
						http_status_code: {
							description:
								'The HTTP status code returned by the webhook endpoint.',
							type: 'integer',
						},
						response: {
							description:
								'The response body returned by the webhook endpoint.',
							type: 'string',
						},
						sent_at: {
							description: 'Timestamp indicating when the attempt was sent.',
							type: 'string',
						},
					},
				},
			},
		},
	}),
	ListWebhookEventsResponse: () => ({
		type: 'object',
		properties: {
			object: { description: 'Type of the response object.', type: 'string' },
			has_more: {
				description: 'Indicates if there are more results available.',
				type: 'boolean',
			},
			data: {
				description: 'Array containing webhook event information.',
				type: 'array',
				items: {
					type: 'object',
					properties: {
						id: { description: 'The ID of the webhook event.', type: 'string' },
						type: { description: 'The type of the event.', type: 'string' },
						created_at: {
							description: 'Timestamp indicating when the event was created.',
							type: 'string',
						},
						status: {
							description: 'The delivery status of the event for this webhook.',
							enum: ['pending', 'attempting', 'success', 'failed'],
							type: 'string',
						},
					},
				},
			},
		},
	}),
	ListWebhooksResponse: () => ({
		type: 'object',
		properties: {
			object: { description: 'Type of the response object.', type: 'string' },
			has_more: {
				description: 'Indicates if there are more results available.',
				type: 'boolean',
			},
			data: {
				description: 'Array containing webhook information.',
				type: 'array',
				items: {
					type: 'object',
					properties: {
						id: { description: 'The ID of the webhook.', type: 'string' },
						endpoint: {
							description: 'The URL where webhook events are sent.',
							type: 'string',
						},
						events: {
							description: 'Array of event types subscribed to.',
							nullable: true,
							type: 'array',
							items: { type: 'string' },
						},
						status: {
							description: 'The status of the webhook.',
							enum: ['enabled', 'disabled'],
							type: 'string',
						},
						created_at: {
							description: 'Timestamp indicating when the webhook was created.',
							type: 'string',
						},
					},
				},
			},
		},
	}),
	Log: () => ({
		type: 'object',
		properties: {
			object: { description: 'Type of the response object.', type: 'string' },
			id: { description: 'The log ID.', type: 'string' },
			created_at: {
				description: 'The date the log was created.',
				type: 'string',
			},
			endpoint: {
				description: 'The API endpoint that was called.',
				type: 'string',
			},
			method: {
				description: 'The HTTP method used.',
				enum: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
				type: 'string',
			},
			response_status: {
				description: 'The HTTP status code of the response.',
				type: 'integer',
			},
			user_agent: {
				description: 'The user agent of the request.',
				nullable: true,
				type: 'string',
			},
			request_body: {
				description: 'The request body sent to the API.',
				nullable: true,
				type: 'object',
			},
			response_body: {
				description: 'The response body returned by the API.',
				nullable: true,
				type: 'object',
			},
		},
	}),
	LogSummary: () => ({
		type: 'object',
		properties: {
			id: { description: 'The log ID.', type: 'string' },
			created_at: {
				description: 'The date the log was created.',
				type: 'string',
			},
			endpoint: {
				description: 'The API endpoint that was called.',
				type: 'string',
			},
			method: {
				description: 'The HTTP method used.',
				enum: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
				type: 'string',
			},
			response_status: {
				description: 'The HTTP status code of the response.',
				type: 'integer',
			},
			user_agent: {
				description: 'The user agent of the request.',
				nullable: true,
				type: 'string',
			},
		},
	}),
	OAuthGrant: () => ({
		type: 'object',
		properties: {
			id: { description: 'The ID of the OAuth grant.', type: 'string' },
			client_id: {
				description: 'The ID of the OAuth client the grant was issued to.',
				type: 'string',
			},
			scopes: {
				description: 'The scopes granted to the OAuth client.',
				type: 'array',
				items: { type: 'string' },
			},
			created_at: {
				description: 'The date and time the OAuth grant was created.',
				type: 'string',
			},
			revoked_at: {
				description:
					'The date and time the OAuth grant was revoked, or null if it is still active.',
				nullable: true,
				type: 'string',
			},
			revoked_reason: {
				description:
					'The reason the OAuth grant was revoked, or null if it is still active.',
				nullable: true,
				type: 'string',
			},
			client: {
				description: 'The OAuth client the grant was issued to.',
				type: 'object',
				properties: {
					name: {
						description: 'The name of the OAuth client.',
						type: 'string',
					},
					logo_uri: {
						description: "The URL of the OAuth client's logo.",
						nullable: true,
						type: 'string',
					},
				},
			},
		},
	}),
	PatchAutomationResponse: () => ({
		type: 'object',
		properties: {
			object: { description: 'Type of the response object.', type: 'string' },
			id: { description: 'The ID of the updated automation.', type: 'string' },
		},
	}),
	PublishTemplateResponseSuccess: () => ({
		type: 'object',
		properties: {
			id: { description: 'The ID of the template.', type: 'string' },
			object: {
				description: 'The object type of the response.',
				type: 'string',
			},
		},
	}),
	RemoveBroadcastResponseSuccess: () => ({
		type: 'object',
		properties: {
			id: { description: 'The ID of the broadcast.', type: 'string' },
			object: { description: 'Type of the response object.', type: 'string' },
			deleted: {
				description:
					'The deleted attribute indicates that the corresponding broadcast has been deleted.',
				type: 'boolean',
			},
		},
	}),
	RemoveContactFromSegmentResponseSuccess: () => ({
		type: 'object',
		properties: {
			object: { description: 'The object type.', type: 'string' },
			id: { description: 'The ID of the contact.', type: 'string' },
			audienceId: { description: 'The ID of the segment.', type: 'string' },
			deleted: {
				description:
					'Indicates whether the contact was successfully removed from the segment.',
				type: 'boolean',
			},
		},
	}),
	RemoveContactPropertyResponseSuccess: () => ({
		type: 'object',
		properties: {
			id: { description: 'The ID of the contact property.', type: 'string' },
			object: { description: 'The object type.', type: 'string' },
			deleted: {
				description:
					'Indicates whether the contact property was successfully deleted.',
				type: 'boolean',
			},
		},
	}),
	RemoveEventResponse: () => ({
		type: 'object',
		properties: {
			object: { description: 'Type of the response object.', type: 'string' },
			id: { description: 'The ID of the deleted event.', type: 'string' },
			deleted: {
				description: 'Indicates whether the event was deleted.',
				type: 'boolean',
			},
		},
	}),
	RemoveInboxDraftResponseSuccess: () => ({
		required: ['object', 'id', 'deleted'],
		type: 'object',
		properties: {
			object: { description: 'The object type.', type: 'string' },
			id: { description: 'The ID of the draft.', type: 'string' },
			deleted: {
				description: 'Indicates whether the draft was successfully deleted.',
				enum: [true],
				type: 'boolean',
			},
		},
	}),
	RemoveInboxLabelResponseSuccess: () => ({
		required: ['object', 'id', 'deleted'],
		type: 'object',
		properties: {
			object: { description: 'Type of the response object.', type: 'string' },
			id: { description: 'The ID of the removed label.', type: 'string' },
			deleted: {
				description: 'Indicates whether the label was deleted.',
				type: 'boolean',
			},
		},
	}),
	RemoveInboxResponseSuccess: () => ({
		required: ['object', 'id', 'deleted'],
		type: 'object',
		properties: {
			object: { description: 'The object type.', type: 'string' },
			id: { description: 'The ID of the inbox.', type: 'string' },
			deleted: {
				description: 'Indicates whether the inbox was successfully deleted.',
				type: 'boolean',
			},
		},
	}),
	RemoveInboxThreadLabelResponseSuccess: () => ({
		$ref: 'InboxThreadLabelList',
	}),
	RemoveInboxThreadResponseSuccess: () => ({
		required: ['object', 'id', 'deleted'],
		type: 'object',
		properties: {
			object: { description: 'The object type.', type: 'string' },
			id: { description: 'The ID of the thread.', type: 'string' },
			deleted: {
				description:
					'True when this call moved the thread to `trash`. False when the thread was already there.',
				type: 'boolean',
			},
		},
	}),
	RemoveSegmentResponseSuccess: () => ({
		type: 'object',
		properties: {
			id: { description: 'The ID of the segment.', type: 'string' },
			object: { description: 'The object type.', type: 'string' },
			deleted: {
				description: 'Indicates whether the segment was successfully deleted.',
				type: 'boolean',
			},
		},
	}),
	RemoveSuppressionResponseSuccess: () => ({
		type: 'object',
		properties: {
			object: { description: 'Type of the response object.', type: 'string' },
			id: {
				description: 'Unique identifier for the removed suppression.',
				type: 'string',
			},
			deleted: {
				description:
					'Indicates whether the suppression was successfully deleted.',
				type: 'boolean',
			},
		},
	}),
	RemoveTemplateResponseSuccess: () => ({
		type: 'object',
		properties: {
			object: { description: 'Type of the response object.', type: 'string' },
			id: { description: 'The ID of the template.', type: 'string' },
			deleted: {
				description: 'Indicates whether the template was successfully deleted.',
				type: 'boolean',
			},
		},
	}),
	RemoveTopicResponseSuccess: () => ({
		type: 'object',
		properties: {
			id: { description: 'The ID of the topic.', type: 'string' },
			object: { description: 'The object type.', type: 'string' },
			deleted: {
				description: 'Indicates whether the topic was successfully deleted.',
				type: 'boolean',
			},
		},
	}),
	ReplayWebhookEventResponse: () => ({
		type: 'object',
		properties: {
			object: { description: 'The type of object.', type: 'string' },
			id: {
				description: 'The ID of the replayed webhook event.',
				type: 'string',
			},
		},
	}),
	ReplyInboxThreadEmailResponseSuccess: () => ({
		required: ['id'],
		type: 'object',
		properties: {
			id: {
				description:
					'The ID of the sent email. Use it with the emails endpoints.',
				type: 'string',
			},
		},
	}),
	RetrievedAttachment: () => ({
		type: 'object',
		properties: {
			object: { description: 'The type of object.', type: 'string' },
			id: { description: 'The ID of the attachment.', type: 'string' },
			filename: {
				description: 'The filename of the attachment.',
				nullable: true,
				type: 'string',
			},
			content_type: {
				description: 'The MIME type of the attachment.',
				type: 'string',
			},
			content_id: {
				description: 'The content ID for inline attachments.',
				type: 'string',
			},
			content_disposition: {
				description: 'How the attachment should be displayed.',
				enum: ['inline', 'attachment', null],
				nullable: true,
				type: 'string',
			},
			download_url: {
				description: 'Signed URL to download the attachment content.',
				type: 'string',
			},
			expires_at: {
				description: 'Timestamp when the download URL expires.',
				type: 'string',
			},
			size: {
				description: 'Size of the attachment in bytes.',
				type: 'integer',
			},
		},
	}),
	RevokeOAuthGrantResponse: () => ({
		type: 'object',
		properties: {
			object: { description: 'The type of object.', type: 'string' },
			id: { description: 'The ID of the OAuth grant.', type: 'string' },
			revoked_at: {
				description: 'The date and time the OAuth grant was revoked.',
				type: 'string',
			},
			revoked_reason: {
				description: 'The reason the OAuth grant was revoked.',
				type: 'string',
			},
		},
	}),
	RotateWebhookSigningSecretResponse: () => ({
		type: 'object',
		properties: {
			object: { description: 'The type of object.', type: 'string' },
			id: { description: 'The ID of the webhook.', type: 'string' },
			signing_secret: {
				description: 'The new secret key used to verify webhook payloads.',
				type: 'string',
			},
		},
	}),
	SearchInboxThreadsResponseSuccess: () => ({
		required: ['object', 'has_more', 'data'],
		type: 'object',
		properties: {
			object: { description: 'Type of the response object.', type: 'string' },
			has_more: {
				description: 'Indicates if there are more results available.',
				type: 'boolean',
			},
			data: {
				description: 'The matching threads, most recently active first.',
				type: 'array',
				items: { $ref: 'InboxThreadSearchResult' },
			},
		},
	}),
	SendBroadcastResponseSuccess: () => ({
		type: 'object',
		properties: {
			object: { description: 'The object type.', type: 'string' },
			id: { description: 'The ID of the broadcast.', type: 'string' },
		},
	}),
	SendEventResponse: () => ({
		type: 'object',
		properties: {
			object: { description: 'Type of the response object.', type: 'string' },
			event: {
				description: 'The name of the event that was sent.',
				type: 'string',
			},
		},
	}),
	SendInboxDraftResponseSuccess: () => ({
		required: ['id'],
		type: 'object',
		properties: {
			id: {
				description:
					'The ID of the sent email. Use it with the emails endpoints.',
				type: 'string',
			},
		},
	}),
	SetInboxThreadLabelsResponseSuccess: () => ({ $ref: 'InboxThreadLabelList' }),
	ShareEmailResponse: () => ({
		type: 'object',
		properties: {
			object: { description: 'The type of object.', type: 'string' },
			id: { description: 'The ID of the email.', type: 'string' },
			url: {
				description: 'The shareable link, valid until it expires.',
				type: 'string',
			},
		},
	}),
	StopAutomationResponse: () => ({
		type: 'object',
		properties: {
			object: { description: 'Type of the response object.', type: 'string' },
			id: { description: 'The ID of the stopped automation.', type: 'string' },
			status: {
				description: 'The status of the automation after stopping.',
				type: 'string',
			},
		},
	}),
	Template: () => ({
		type: 'object',
		properties: {
			object: { description: 'The type of object.', type: 'string' },
			id: { description: 'The ID of the template.', type: 'string' },
			current_version_id: {
				description: 'The ID of the current version of the template.',
				type: 'string',
			},
			name: { description: 'The name of the template.', type: 'string' },
			alias: { description: 'The alias of the template.', type: 'string' },
			from: {
				description:
					'Sender email address. To include a friendly name, use the format "Your Name <sender@domain.com>".',
				nullable: true,
				type: 'string',
			},
			subject: {
				description: 'Email subject.',
				nullable: true,
				type: 'string',
			},
			reply_to: {
				description: 'Reply-to email addresses.',
				nullable: true,
				type: 'array',
				items: { type: 'string' },
			},
			html: {
				description: 'The HTML version of the template.',
				nullable: true,
				type: 'string',
			},
			text: {
				description: 'The plain text version of the template.',
				nullable: true,
				type: 'string',
			},
			variables: { type: 'array', items: { $ref: 'TemplateVariable' } },
			created_at: {
				description: 'Timestamp indicating when the template was created.',
				type: 'string',
			},
			updated_at: {
				description: 'Timestamp indicating when the template was last updated.',
				nullable: true,
				type: 'string',
			},
			status: {
				description: 'The publication status of the template.',
				enum: ['draft', 'published'],
				type: 'string',
			},
			published_at: {
				description: 'Timestamp indicating when the template was published.',
				nullable: true,
				type: 'string',
			},
			has_unpublished_versions: {
				description: 'Indicates whether the template has unpublished versions.',
				type: 'boolean',
			},
		},
	}),
	TemplateListItem: () => ({
		type: 'object',
		properties: {
			id: { description: 'The ID of the template.', type: 'string' },
			name: { description: 'The name of the template.', type: 'string' },
			status: {
				description: 'The publication status of the template.',
				enum: ['draft', 'published'],
				type: 'string',
			},
			published_at: {
				description: 'Timestamp indicating when the template was published.',
				nullable: true,
				type: 'string',
			},
			created_at: {
				description: 'Timestamp indicating when the template was created.',
				type: 'string',
			},
			updated_at: {
				description: 'Timestamp indicating when the template was last updated.',
				nullable: true,
				type: 'string',
			},
			alias: { description: 'The alias of the template.', type: 'string' },
		},
	}),
	TemplateVariable: () => ({
		required: ['key', 'type'],
		type: 'object',
		properties: {
			id: { description: 'The ID of the template variable.', type: 'string' },
			key: { description: 'The key of the variable.', type: 'string' },
			type: {
				description: 'The type of the variable.',
				enum: ['string', 'number', 'boolean', 'object', 'list'],
				type: 'string',
			},
			fallback_value: {
				description:
					'The fallback value of the variable. The API returns it as a string, whatever the variable type.',
				nullable: true,
				type: 'string',
			},
			created_at: {
				description: 'Timestamp indicating when the variable was created.',
				type: 'string',
			},
			updated_at: {
				description: 'Timestamp indicating when the variable was last updated.',
				nullable: true,
				type: 'string',
			},
		},
	}),
	TemplateVariableInput: () => ({
		required: ['key', 'type'],
		type: 'object',
		properties: {
			key: { description: 'The key of the variable.', type: 'string' },
			type: {
				description: 'The type of the variable.',
				enum: ['string', 'number', 'boolean', 'object', 'list'],
				type: 'string',
			},
			fallback_value: {
				description: 'The fallback value of the variable.',
				oneOf: [
					{ type: 'string' },
					{ type: 'number' },
					{ type: 'boolean' },
					{ type: 'object' },
					{ type: 'array', items: {} },
				],
			},
		},
	}),
	TemplateVariableValue: () => ({
		description:
			'The value of one template variable in a `send_email` step. The key in `variables` is the name of the template variable; the value says where its data comes from. To read the value from data when the step runs, pass `{ "var": "<path>" }`, where the path starts with `event.`, `contact.` or `wait_events.` (see `VariableRef`). `var` is a path to data, not the name of the template variable and not a fixed value. To send a fixed value, pass it directly, for example `"plan": "pro"`.',
		oneOf: [
			{ anyOf: [{ type: 'string' }, { type: 'number' }, { type: 'boolean' }] },
			{ $ref: 'VariableRef' },
			{
				description:
					'A fixed object of string, number or boolean values. It must not have a `var` key.',
				additionalProperties: {
					anyOf: [{ type: 'string' }, { type: 'number' }, { type: 'boolean' }],
				},
				type: 'object',
			},
			{
				description:
					'A fixed list of strings, numbers, booleans, or objects of those values.',
				type: 'array',
				items: {
					oneOf: [
						{
							anyOf: [
								{ type: 'string' },
								{ type: 'number' },
								{ type: 'boolean' },
							],
						},
						{
							additionalProperties: {
								anyOf: [
									{ type: 'string' },
									{ type: 'number' },
									{ type: 'boolean' },
								],
							},
							type: 'object',
						},
					],
				},
			},
		],
	}),
	UpdateApiKeyResponse: () => ({
		type: 'object',
		properties: {
			object: { description: 'The type of object.', type: 'string' },
			id: { description: 'The ID of the API key.', type: 'string' },
		},
	}),
	UpdateBroadcastResponseSuccess: () => ({
		type: 'object',
		properties: {
			id: { description: 'The ID of the broadcast.', type: 'string' },
			object: {
				description: 'The object type of the response.',
				type: 'string',
			},
		},
	}),
	UpdateContactPropertyResponseSuccess: () => ({
		type: 'object',
		properties: {
			id: { description: 'The ID of the contact property.', type: 'string' },
			object: { description: 'The object type.', type: 'string' },
		},
	}),
	UpdateContactTopicsResponseSuccess: () => ({
		type: 'object',
		properties: {
			object: { description: 'The object type.', type: 'string' },
			id: { description: 'The ID of the contact.', type: 'string' },
		},
	}),
	UpdateDomainResponseSuccess: () => ({
		type: 'object',
		properties: {
			id: { description: 'The ID of the updated domain.', type: 'string' },
			object: {
				description: 'The object type representing the updated domain.',
				type: 'string',
			},
		},
	}),
	UpdateEmailResponse: () => ({
		type: 'object',
		properties: {
			object: { description: 'The type of object.', type: 'string' },
			id: { description: 'The ID of the updated email.', type: 'string' },
		},
	}),
	UpdateEventResponse: () => ({
		type: 'object',
		properties: {
			object: { description: 'Type of the response object.', type: 'string' },
			id: { description: 'The ID of the updated event.', type: 'string' },
		},
	}),
	UpdateInboxAgentResponseSuccess: () => ({
		required: ['object', 'id'],
		type: 'object',
		properties: {
			object: {
				description: 'The object type. Always `inbox_agent`.',
				type: 'string',
			},
			id: { description: 'The ID of the inbox agent.', type: 'string' },
		},
	}),
	UpdateInboxDraftResponseSuccess: () => ({
		required: ['object', 'id'],
		type: 'object',
		properties: {
			object: {
				description: 'The object type. Always `inbox_draft`.',
				type: 'string',
			},
			id: { description: 'The ID of the draft.', type: 'string' },
		},
	}),
	UpdateInboxLabelResponseSuccess: () => ({
		required: ['object', 'id'],
		type: 'object',
		properties: {
			object: { description: 'Type of the response object.', type: 'string' },
			id: { description: 'The ID of the updated label.', type: 'string' },
		},
	}),
	UpdateInboxResponseSuccess: () => ({
		required: ['object', 'id'],
		type: 'object',
		properties: {
			object: { description: 'The object type.', type: 'string' },
			id: { description: 'The ID of the inbox.', type: 'string' },
		},
	}),
	UpdateInboxThreadResponseSuccess: () => ({ $ref: 'InboxThreadSummary' }),
	UpdateSegmentResponseSuccess: () => ({
		type: 'object',
		properties: {
			id: { description: 'The ID of the segment.', type: 'string' },
			object: { description: 'The object type.', type: 'string' },
		},
	}),
	UpdateTemplateResponseSuccess: () => ({
		type: 'object',
		properties: {
			id: { description: 'The ID of the template.', type: 'string' },
			object: {
				description: 'The object type of the response.',
				type: 'string',
			},
		},
	}),
	UpdateTopicResponseSuccess: () => ({
		type: 'object',
		properties: {
			id: { description: 'The ID of the topic.', type: 'string' },
			object: { description: 'The object type.', type: 'string' },
		},
	}),
	UpdateWebhookResponse: () => ({
		type: 'object',
		properties: {
			object: { description: 'The type of object.', type: 'string' },
			id: { description: 'The ID of the updated webhook.', type: 'string' },
		},
	}),
	VariableRef: () => ({
		description:
			'A path to data that the automation reads when the step runs. Use it in place of a fixed value. `event.<field>` reads a field of the event that triggered the automation: an event sent with `payload: { "firstName": "Ana" }` is read as `event.firstName`, not `event.payload.firstName` or `payload.firstName`. `contact.<field>` reads a field of the contact, for example `contact.first_name`.',
		required: ['var'],
		additionalProperties: false,
		type: 'object',
		properties: {
			var: {
				description:
					'The path to the data, starting with `event.`, `contact.` or `wait_events.`.',
				pattern: '^(event|contact|wait_events)\\.',
				type: 'string',
			},
		},
	}),
};
