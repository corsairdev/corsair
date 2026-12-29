// Generated from Resend's OpenAPI 1.5.1 (github.com/resend/resend-openapi resend.yaml). Run the Resend generator (corsair-brain kits/plugin-gen/resend) to update.
// Entries are ResendOperation values; manifest.ts reads them.
export const operationData0: Record<string, () => unknown> = {
	'apiKeys.create': () => ({
		id: 'apiKeys.create',
		method: 'POST',
		path: '/api-keys',
		request: 'json',
		fields: [
			['name', 'body', 'name'],
			['permission', 'body', 'permission'],
			['domain_id', 'body', 'domain_id'],
		],
		input: {
			type: 'object',
			properties: {
				name: { description: 'The API key name.', type: 'string' },
				permission: {
					description:
						'The API key can have full access to Resend’s API or be only restricted to send emails. * full_access - Can create, delete, get, and update any resource. * sending_access - Can only send emails.',
					enum: ['full_access', 'sending_access'],
					type: 'string',
				},
				domain_id: {
					description:
						'Restrict an API key to send emails only from a specific domain. Only used when the permission is sending_access.',
					type: 'string',
				},
			},
			required: ['name'],
		},
		output: { $ref: 'CreateApiKeyResponse' },
	}),
	'apiKeys.delete': () => ({
		id: 'apiKeys.delete',
		method: 'DELETE',
		path: '/api-keys/{api_key_id}',
		request: 'none',
		fields: [['api_key_id', 'path', 'api_key_id']],
		input: {
			type: 'object',
			properties: {
				api_key_id: { type: 'string', description: 'The API key ID.' },
			},
			required: ['api_key_id'],
		},
		output: { $ref: 'DeleteApiKeyResponse' },
	}),
	'apiKeys.list': () => ({
		id: 'apiKeys.list',
		method: 'GET',
		path: '/api-keys',
		request: 'none',
		fields: [
			['limit', 'query', 'limit'],
			['after', 'query', 'after'],
			['before', 'query', 'before'],
		],
		input: {
			type: 'object',
			properties: {
				limit: {
					minimum: 1,
					maximum: 100,
					type: 'integer',
					description: 'Number of items to return.',
				},
				after: {
					type: 'string',
					description: 'Return items after this cursor.',
				},
				before: {
					type: 'string',
					description: 'Return items before this cursor.',
				},
			},
			required: [],
		},
		output: { $ref: 'ListApiKeysResponse' },
	}),
	'apiKeys.update': () => ({
		id: 'apiKeys.update',
		method: 'PATCH',
		path: '/api-keys/{api_key_id}',
		request: 'json',
		fields: [
			['api_key_id', 'path', 'api_key_id'],
			['name', 'body', 'name'],
		],
		input: {
			type: 'object',
			properties: {
				api_key_id: { type: 'string', description: 'The API key ID.' },
				name: { description: 'The API key name.', type: 'string' },
			},
			required: ['api_key_id', 'name'],
		},
		output: { $ref: 'UpdateApiKeyResponse' },
	}),
	'automations.cancelRun': () => ({
		id: 'automations.cancelRun',
		method: 'POST',
		path: '/automations/{automation_id}/runs/{run_id}/cancel',
		request: 'none',
		fields: [
			['automation_id', 'path', 'automation_id'],
			['run_id', 'path', 'run_id'],
		],
		input: {
			type: 'object',
			properties: {
				automation_id: {
					type: 'string',
					description: 'The ID of the automation.',
				},
				run_id: {
					type: 'string',
					description: 'The ID of the automation run.',
				},
			},
			required: ['automation_id', 'run_id'],
		},
		output: { $ref: 'CancelAutomationRunResponse' },
	}),
	'automations.create': () => ({
		id: 'automations.create',
		method: 'POST',
		path: '/automations',
		request: 'json',
		fields: [
			['name', 'body', 'name'],
			['status', 'body', 'status'],
			['steps', 'body', 'steps'],
			['connections', 'body', 'connections'],
		],
		input: {
			type: 'object',
			properties: {
				name: {
					description: 'The name of the automation.',
					minLength: 1,
					type: 'string',
				},
				status: {
					description:
						'The initial status of the automation. Defaults to `disabled`.',
					enum: ['enabled', 'disabled'],
					type: 'string',
				},
				steps: {
					description:
						'The steps that compose the automation workflow. Must include at least one `trigger` step.',
					minItems: 1,
					maxItems: 150,
					type: 'array',
					items: { $ref: 'AutomationStep' },
				},
				connections: {
					description: 'The connections between steps in the automation graph.',
					type: 'array',
					items: { $ref: 'AutomationConnection' },
				},
			},
			required: ['connections', 'name', 'steps'],
		},
		output: { $ref: 'CreateAutomationResponse' },
	}),
	'automations.delete': () => ({
		id: 'automations.delete',
		method: 'DELETE',
		path: '/automations/{automation_id}',
		request: 'none',
		fields: [['automation_id', 'path', 'automation_id']],
		input: {
			type: 'object',
			properties: {
				automation_id: {
					type: 'string',
					description: 'The ID of the automation.',
				},
			},
			required: ['automation_id'],
		},
		output: { $ref: 'DeleteAutomationResponse' },
	}),
	'automations.duplicate': () => ({
		id: 'automations.duplicate',
		method: 'POST',
		path: '/automations/{automation_id}/duplicate',
		request: 'none',
		fields: [['automation_id', 'path', 'automation_id']],
		input: {
			type: 'object',
			properties: {
				automation_id: {
					type: 'string',
					description: 'The ID of the automation.',
				},
			},
			required: ['automation_id'],
		},
		output: { $ref: 'DuplicateAutomationResponse' },
	}),
	'automations.get': () => ({
		id: 'automations.get',
		method: 'GET',
		path: '/automations/{automation_id}',
		request: 'none',
		fields: [['automation_id', 'path', 'automation_id']],
		input: {
			type: 'object',
			properties: {
				automation_id: {
					type: 'string',
					description: 'The ID of the automation.',
				},
			},
			required: ['automation_id'],
		},
		output: { $ref: 'Automation' },
	}),
	'automations.getRun': () => ({
		id: 'automations.getRun',
		method: 'GET',
		path: '/automations/{automation_id}/runs/{run_id}',
		request: 'none',
		fields: [
			['automation_id', 'path', 'automation_id'],
			['run_id', 'path', 'run_id'],
		],
		input: {
			type: 'object',
			properties: {
				automation_id: {
					type: 'string',
					description: 'The ID of the automation.',
				},
				run_id: {
					type: 'string',
					description: 'The ID of the automation run.',
				},
			},
			required: ['automation_id', 'run_id'],
		},
		output: { $ref: 'AutomationRun' },
	}),
	'automations.list': () => ({
		id: 'automations.list',
		method: 'GET',
		path: '/automations',
		request: 'none',
		fields: [
			['status', 'query', 'status'],
			['limit', 'query', 'limit'],
			['after', 'query', 'after'],
			['before', 'query', 'before'],
		],
		input: {
			type: 'object',
			properties: {
				status: {
					enum: ['enabled', 'disabled', 'draining'],
					type: 'string',
					description:
						'Filter automations by status. - `enabled`: the automation is on, and new runs start when its trigger event is received. - `disabled`: the automation is off, and no runs start or are in progress. - `draining`: the automation was stopped while runs were in progress. No new runs start, the running ones finish, and it becomes `disabled` when its last run ends.',
				},
				limit: {
					minimum: 1,
					maximum: 100,
					type: 'integer',
					description: 'Number of items to return.',
				},
				after: {
					type: 'string',
					description: 'Return items after this cursor.',
				},
				before: {
					type: 'string',
					description: 'Return items before this cursor.',
				},
			},
			required: [],
		},
		output: { $ref: 'ListAutomationsResponse' },
	}),
	'automations.listRuns': () => ({
		id: 'automations.listRuns',
		method: 'GET',
		path: '/automations/{automation_id}/runs',
		request: 'none',
		fields: [
			['automation_id', 'path', 'automation_id'],
			['status', 'query', 'status'],
			['limit', 'query', 'limit'],
			['after', 'query', 'after'],
			['before', 'query', 'before'],
		],
		input: {
			type: 'object',
			properties: {
				automation_id: {
					type: 'string',
					description: 'The ID of the automation.',
				},
				status: {
					type: 'string',
					description:
						'Filter runs by status. Comma-separated list of: running, completed, failed, cancelled, quota_exceeded, skipped.',
				},
				limit: {
					minimum: 1,
					maximum: 100,
					type: 'integer',
					description: 'Number of items to return.',
				},
				after: {
					type: 'string',
					description: 'Return items after this cursor.',
				},
				before: {
					type: 'string',
					description: 'Return items before this cursor.',
				},
			},
			required: ['automation_id'],
		},
		output: { $ref: 'ListAutomationRunsResponse' },
	}),
	'automations.stop': () => ({
		id: 'automations.stop',
		method: 'POST',
		path: '/automations/{automation_id}/stop',
		request: 'none',
		fields: [['automation_id', 'path', 'automation_id']],
		input: {
			type: 'object',
			properties: {
				automation_id: {
					type: 'string',
					description: 'The ID of the automation.',
				},
			},
			required: ['automation_id'],
		},
		output: { $ref: 'StopAutomationResponse' },
	}),
	'automations.update': () => ({
		id: 'automations.update',
		method: 'PATCH',
		path: '/automations/{automation_id}',
		request: 'json',
		fields: [
			['automation_id', 'path', 'automation_id'],
			['name', 'body', 'name'],
			['status', 'body', 'status'],
			['steps', 'body', 'steps'],
			['connections', 'body', 'connections'],
		],
		input: {
			type: 'object',
			properties: {
				automation_id: {
					type: 'string',
					description: 'The ID of the automation.',
				},
				name: {
					description: 'The name of the automation.',
					minLength: 1,
					type: 'string',
				},
				status: {
					description:
						'The status of the automation. Setting `enabled` checks the send email steps first.',
					enum: ['enabled', 'disabled'],
					type: 'string',
				},
				steps: {
					description:
						'The steps that compose the automation workflow. Must be provided together with `connections`.',
					minItems: 1,
					maxItems: 150,
					type: 'array',
					items: { $ref: 'AutomationStep' },
				},
				connections: {
					description:
						'The connections between steps in the automation graph. Must be provided together with `steps`.',
					type: 'array',
					items: { $ref: 'AutomationConnection' },
				},
			},
			required: ['automation_id'],
		},
		output: { $ref: 'PatchAutomationResponse' },
	}),
	'broadcasts.cancel': () => ({
		id: 'broadcasts.cancel',
		method: 'POST',
		path: '/broadcasts/{id}/cancel',
		request: 'none',
		fields: [['id', 'path', 'id']],
		input: {
			type: 'object',
			properties: { id: { type: 'string', description: 'The Broadcast ID.' } },
			required: ['id'],
		},
		output: { $ref: 'CancelBroadcastResponseSuccess' },
	}),
	'broadcasts.create': () => ({
		id: 'broadcasts.create',
		method: 'POST',
		path: '/broadcasts',
		request: 'json',
		fields: [
			['name', 'body', 'name'],
			['segment_id', 'body', 'segment_id'],
			['from', 'body', 'from'],
			['subject', 'body', 'subject'],
			['reply_to', 'body', 'reply_to'],
			['preview_text', 'body', 'preview_text'],
			['html', 'body', 'html'],
			['text', 'body', 'text'],
			['topic_id', 'body', 'topic_id'],
			['send', 'body', 'send'],
			['scheduled_at', 'body', 'scheduled_at'],
		],
		input: {
			type: 'object',
			properties: {
				name: { description: 'Name of the broadcast.', type: 'string' },
				segment_id: {
					description:
						'Unique identifier of the segment this broadcast will be sent to.',
					type: 'string',
				},
				from: {
					description: 'The email address of the sender.',
					type: 'string',
				},
				subject: {
					description: 'The subject line of the email.',
					type: 'string',
				},
				reply_to: {
					description: 'The email addresses to which replies should be sent.',
					type: 'array',
					items: { type: 'string' },
				},
				preview_text: {
					description: 'The preview text of the email.',
					type: 'string',
				},
				html: {
					description: 'The HTML version of the message.',
					type: 'string',
				},
				text: {
					description: 'The plain text version of the message.',
					type: 'string',
				},
				topic_id: {
					description: 'The topic ID that the broadcast will be scoped to.',
					type: 'string',
				},
				send: {
					description:
						'Whether to send the broadcast immediately or keep it as a draft.',
					type: 'boolean',
				},
				scheduled_at: {
					description:
						'Schedule time to send the broadcast. Can only be used if `send` is true.',
					type: 'string',
				},
			},
			required: ['from', 'segment_id', 'subject'],
		},
		output: { $ref: 'CreateBroadcastResponseSuccess' },
	}),
	'broadcasts.delete': () => ({
		id: 'broadcasts.delete',
		method: 'DELETE',
		path: '/broadcasts/{id}',
		request: 'none',
		fields: [['id', 'path', 'id']],
		input: {
			type: 'object',
			properties: { id: { type: 'string', description: 'The Broadcast ID.' } },
			required: ['id'],
		},
		output: { $ref: 'RemoveBroadcastResponseSuccess' },
	}),
	'broadcasts.duplicate': () => ({
		id: 'broadcasts.duplicate',
		method: 'POST',
		path: '/broadcasts/{id}/duplicate',
		request: 'none',
		fields: [['id', 'path', 'id']],
		input: {
			type: 'object',
			properties: { id: { type: 'string', description: 'The Broadcast ID.' } },
			required: ['id'],
		},
		output: { $ref: 'DuplicateBroadcastResponseSuccess' },
	}),
	'broadcasts.get': () => ({
		id: 'broadcasts.get',
		method: 'GET',
		path: '/broadcasts/{id}',
		request: 'none',
		fields: [['id', 'path', 'id']],
		input: {
			type: 'object',
			properties: { id: { type: 'string', description: 'The Broadcast ID.' } },
			required: ['id'],
		},
		output: { $ref: 'GetBroadcastResponseSuccess' },
	}),
	'broadcasts.list': () => ({
		id: 'broadcasts.list',
		method: 'GET',
		path: '/broadcasts',
		request: 'none',
		fields: [
			['limit', 'query', 'limit'],
			['after', 'query', 'after'],
			['before', 'query', 'before'],
		],
		input: {
			type: 'object',
			properties: {
				limit: {
					minimum: 1,
					maximum: 100,
					type: 'integer',
					description: 'Number of items to return.',
				},
				after: {
					type: 'string',
					description: 'Return items after this cursor.',
				},
				before: {
					type: 'string',
					description: 'Return items before this cursor.',
				},
			},
			required: [],
		},
		output: { $ref: 'ListBroadcastsResponseSuccess' },
	}),
	'broadcasts.listClickedLinks': () => ({
		id: 'broadcasts.listClickedLinks',
		method: 'GET',
		path: '/broadcasts/{id}/clicked-links',
		request: 'none',
		fields: [
			['id', 'path', 'id'],
			['limit', 'query', 'limit'],
			['after', 'query', 'after'],
			['before', 'query', 'before'],
		],
		input: {
			type: 'object',
			properties: {
				id: { type: 'string', description: 'The Broadcast ID.' },
				limit: {
					minimum: 1,
					maximum: 100,
					type: 'integer',
					description: 'Number of items to return.',
				},
				after: {
					type: 'string',
					description: 'Return items after this cursor.',
				},
				before: {
					type: 'string',
					description: 'Return items before this cursor.',
				},
			},
			required: ['id'],
		},
		output: { $ref: 'ListBroadcastClickedLinksResponseSuccess' },
	}),
	'broadcasts.listRecipients': () => ({
		id: 'broadcasts.listRecipients',
		method: 'GET',
		path: '/broadcasts/{id}/recipients',
		request: 'none',
		fields: [
			['id', 'path', 'id'],
			['type', 'query', 'type'],
			['email', 'query', 'email'],
			['bounce_type', 'query', 'bounce_type'],
			['limit', 'query', 'limit'],
			['after', 'query', 'after'],
			['before', 'query', 'before'],
		],
		input: {
			type: 'object',
			properties: {
				id: { type: 'string', description: 'The Broadcast ID.' },
				type: {
					enum: [
						'sent',
						'delivered',
						'opened',
						'clicked',
						'bounced',
						'complained',
						'unsubscribed',
						'suppressed',
					],
					type: 'string',
					description: 'The recipient event type to filter by.',
				},
				email: {
					type: 'string',
					description:
						'Filter recipients whose email address contains this value.',
				},
				bounce_type: {
					enum: ['permanent', 'transient', 'undetermined'],
					type: 'string',
					description:
						'Filter bounced recipients by bounce type. Only valid when `type` is `bounced`.',
				},
				limit: {
					minimum: 1,
					maximum: 100,
					type: 'integer',
					description: 'Number of items to return.',
				},
				after: {
					type: 'string',
					description: 'Return items after this cursor.',
				},
				before: {
					type: 'string',
					description: 'Return items before this cursor.',
				},
			},
			required: ['id', 'type'],
		},
		output: { $ref: 'ListBroadcastRecipientsResponseSuccess' },
	}),
	'broadcasts.send': () => ({
		id: 'broadcasts.send',
		method: 'POST',
		path: '/broadcasts/{id}/send',
		request: 'json',
		fields: [
			['id', 'path', 'id'],
			['scheduled_at', 'body', 'scheduled_at'],
		],
		input: {
			type: 'object',
			properties: {
				id: { type: 'string', description: 'The Broadcast ID.' },
				scheduled_at: {
					description:
						'Schedule email to be sent later. The date should be in ISO 8601 format.',
					type: 'string',
				},
			},
			required: ['id'],
		},
		output: { $ref: 'SendBroadcastResponseSuccess' },
	}),
	'broadcasts.update': () => ({
		id: 'broadcasts.update',
		method: 'PATCH',
		path: '/broadcasts/{id}',
		request: 'json',
		fields: [
			['id', 'path', 'id'],
			['name', 'body', 'name'],
			['segment_id', 'body', 'segment_id'],
			['from', 'body', 'from'],
			['subject', 'body', 'subject'],
			['reply_to', 'body', 'reply_to'],
			['preview_text', 'body', 'preview_text'],
			['html', 'body', 'html'],
			['text', 'body', 'text'],
			['topic_id', 'body', 'topic_id'],
		],
		input: {
			type: 'object',
			properties: {
				id: { type: 'string', description: 'The Broadcast ID.' },
				name: { description: 'Name of the broadcast.', type: 'string' },
				segment_id: {
					description:
						'Unique identifier of the segment this broadcast will be sent to.',
					type: 'string',
				},
				from: {
					description: 'The email address of the sender.',
					type: 'string',
				},
				subject: {
					description: 'The subject line of the email.',
					type: 'string',
				},
				reply_to: {
					description: 'The email addresses to which replies should be sent.',
					type: 'array',
					items: { type: 'string' },
				},
				preview_text: {
					description: 'The preview text of the email.',
					type: 'string',
				},
				html: {
					description: 'The HTML version of the message.',
					type: 'string',
				},
				text: {
					description: 'The plain text version of the message.',
					type: 'string',
				},
				topic_id: {
					description: 'The topic ID that the broadcast will be scoped to.',
					type: 'string',
				},
			},
			required: ['id'],
		},
		output: { $ref: 'UpdateBroadcastResponseSuccess' },
	}),
	'contactProperties.create': () => ({
		id: 'contactProperties.create',
		method: 'POST',
		path: '/contact-properties',
		request: 'json',
		fields: [
			['key', 'body', 'key'],
			['type', 'body', 'type'],
			['fallback_value', 'body', 'fallback_value'],
		],
		input: {
			type: 'object',
			properties: {
				key: {
					description:
						'The property key. Max length is 50 characters. Only alphanumeric characters and underscores are allowed. The keys `first_name`, `last_name`, `email`, `unsubscribed`, `created_at` and `updated_at` are reserved.',
					type: 'string',
				},
				type: {
					description: 'The property type.',
					enum: ['string', 'number', 'boolean'],
					type: 'string',
				},
				fallback_value: {
					description:
						'The default value to use when the property is not set for a contact. Must match the type specified in the type field.',
					oneOf: [
						{ type: 'string' },
						{ type: 'number' },
						{ type: 'boolean' },
						{ type: 'null' },
					],
				},
			},
			required: ['key', 'type'],
		},
		output: { $ref: 'CreateContactPropertyResponseSuccess' },
	}),
	'contactProperties.delete': () => ({
		id: 'contactProperties.delete',
		method: 'DELETE',
		path: '/contact-properties/{id}',
		request: 'none',
		fields: [['id', 'path', 'id']],
		input: {
			type: 'object',
			properties: {
				id: { type: 'string', description: 'The Contact Property ID.' },
			},
			required: ['id'],
		},
		output: { $ref: 'RemoveContactPropertyResponseSuccess' },
	}),
	'contactProperties.get': () => ({
		id: 'contactProperties.get',
		method: 'GET',
		path: '/contact-properties/{id}',
		request: 'none',
		fields: [['id', 'path', 'id']],
		input: {
			type: 'object',
			properties: {
				id: { type: 'string', description: 'The Contact Property ID.' },
			},
			required: ['id'],
		},
		output: { $ref: 'GetContactPropertyResponseSuccess' },
	}),
	'contactProperties.list': () => ({
		id: 'contactProperties.list',
		method: 'GET',
		path: '/contact-properties',
		request: 'none',
		fields: [
			['limit', 'query', 'limit'],
			['after', 'query', 'after'],
			['before', 'query', 'before'],
		],
		input: {
			type: 'object',
			properties: {
				limit: {
					minimum: 1,
					maximum: 100,
					type: 'integer',
					description: 'Number of items to return.',
				},
				after: {
					type: 'string',
					description: 'Return items after this cursor.',
				},
				before: {
					type: 'string',
					description: 'Return items before this cursor.',
				},
			},
			required: [],
		},
		output: { $ref: 'ListContactPropertiesResponseSuccess' },
	}),
	'contactProperties.update': () => ({
		id: 'contactProperties.update',
		method: 'PATCH',
		path: '/contact-properties/{id}',
		request: 'json',
		fields: [
			['id', 'path', 'id'],
			['fallback_value', 'body', 'fallback_value'],
		],
		input: {
			type: 'object',
			properties: {
				id: { type: 'string', description: 'The Contact Property ID.' },
				fallback_value: {
					description:
						'The default value to use when the property is not set for a contact. Must match the type of the property. Set it to `null` to remove the fallback value.',
					oneOf: [
						{ type: 'string' },
						{ type: 'number' },
						{ type: 'boolean' },
						{ type: 'null' },
					],
				},
			},
			required: ['id'],
		},
		output: { $ref: 'UpdateContactPropertyResponseSuccess' },
	}),
	'contacts.addToSegment': () => ({
		id: 'contacts.addToSegment',
		method: 'POST',
		path: '/contacts/{contact_id}/segments/{segment_id}',
		request: 'none',
		fields: [
			['contact_id', 'path', 'contact_id'],
			['segment_id', 'path', 'segment_id'],
		],
		input: {
			type: 'object',
			properties: {
				contact_id: {
					type: 'string',
					description: 'The Contact ID or email address.',
				},
				segment_id: { type: 'string', description: 'The Segment ID.' },
			},
			required: ['contact_id', 'segment_id'],
		},
		output: { $ref: 'AddContactToSegmentResponseSuccess' },
	}),
	'contacts.createImport': () => ({
		id: 'contacts.createImport',
		method: 'POST',
		path: '/contacts/imports',
		request: 'multipart',
		fields: [
			['file', 'form', 'file'],
			['column_map', 'form', 'column_map'],
			['on_conflict', 'form', 'on_conflict'],
			['segments', 'form', 'segments'],
			['topics', 'form', 'topics'],
		],
		input: {
			type: 'object',
			properties: {
				file: {
					format: 'binary',
					description:
						'CSV file to import. Maximum size is 50MB. The file: a public URL, {url, filename?, contentType?}, or {base64, filename?, contentType?}.',
				},
				column_map: {
					description:
						'JSON-encoded object mapping contact fields and custom property keys to CSV column names. Supports `email`, `first_name`, `last_name`, `unsubscribed`, and `properties`. Custom property mappings can include `type` as `string`, `number`, or `boolean`; defaults to `string`.',
					type: 'string',
				},
				on_conflict: {
					description:
						'Strategy to use when an imported contact already exists.',
					enum: ['upsert', 'skip'],
					type: 'string',
				},
				segments: {
					description:
						'JSON-encoded array of segments to add imported contacts to.',
					type: 'string',
				},
				topics: {
					description:
						'JSON-encoded array of topic subscriptions to apply to imported contacts. Each `subscription` must be `opt_in` or `opt_out`.',
					type: 'string',
				},
			},
			required: ['file'],
		},
		output: { $ref: 'CreateContactImportResponseSuccess' },
	}),
	'contacts.getImport': () => ({
		id: 'contacts.getImport',
		method: 'GET',
		path: '/contacts/imports/{id}',
		request: 'none',
		fields: [['id', 'path', 'id']],
		input: {
			type: 'object',
			properties: {
				id: { type: 'string', description: 'The Contact Import ID.' },
			},
			required: ['id'],
		},
		output: { $ref: 'GetContactImportResponseSuccess' },
	}),
	'contacts.listImports': () => ({
		id: 'contacts.listImports',
		method: 'GET',
		path: '/contacts/imports',
		request: 'none',
		fields: [
			['status', 'query', 'status'],
			['limit', 'query', 'limit'],
			['after', 'query', 'after'],
			['before', 'query', 'before'],
		],
		input: {
			type: 'object',
			properties: {
				status: {
					enum: ['queued', 'in_progress', 'completed', 'failed'],
					type: 'string',
					description: 'Filter contact imports by status.',
				},
				limit: {
					minimum: 1,
					maximum: 100,
					type: 'integer',
					description: 'Number of items to return.',
				},
				after: {
					type: 'string',
					description: 'Return items after this cursor.',
				},
				before: {
					type: 'string',
					description: 'Return items before this cursor.',
				},
			},
			required: [],
		},
		output: { $ref: 'ListContactImportsResponseSuccess' },
	}),
	'contacts.listSegments': () => ({
		id: 'contacts.listSegments',
		method: 'GET',
		path: '/contacts/{contact_id}/segments',
		request: 'none',
		fields: [
			['contact_id', 'path', 'contact_id'],
			['limit', 'query', 'limit'],
			['after', 'query', 'after'],
			['before', 'query', 'before'],
		],
		input: {
			type: 'object',
			properties: {
				contact_id: {
					type: 'string',
					description: 'The Contact ID or email address.',
				},
				limit: {
					minimum: 1,
					maximum: 100,
					type: 'integer',
					description: 'Number of items to return.',
				},
				after: {
					type: 'string',
					description: 'Return items after this cursor.',
				},
				before: {
					type: 'string',
					description: 'Return items before this cursor.',
				},
			},
			required: ['contact_id'],
		},
		output: { $ref: 'ListContactSegmentsResponseSuccess' },
	}),
	'contacts.listTopics': () => ({
		id: 'contacts.listTopics',
		method: 'GET',
		path: '/contacts/{contact_id}/topics',
		request: 'none',
		fields: [
			['contact_id', 'path', 'contact_id'],
			['limit', 'query', 'limit'],
			['after', 'query', 'after'],
			['before', 'query', 'before'],
		],
		input: {
			type: 'object',
			properties: {
				contact_id: {
					type: 'string',
					description: 'The Contact ID or email address.',
				},
				limit: {
					minimum: 1,
					maximum: 100,
					type: 'integer',
					description: 'Number of items to return.',
				},
				after: {
					type: 'string',
					description: 'Return items after this cursor.',
				},
				before: {
					type: 'string',
					description: 'Return items before this cursor.',
				},
			},
			required: ['contact_id'],
		},
		output: { $ref: 'GetContactTopicsResponseSuccess' },
	}),
	'contacts.removeFromSegment': () => ({
		id: 'contacts.removeFromSegment',
		method: 'DELETE',
		path: '/contacts/{contact_id}/segments/{segment_id}',
		request: 'none',
		fields: [
			['contact_id', 'path', 'contact_id'],
			['segment_id', 'path', 'segment_id'],
		],
		input: {
			type: 'object',
			properties: {
				contact_id: {
					type: 'string',
					description: 'The Contact ID or email address.',
				},
				segment_id: { type: 'string', description: 'The Segment ID.' },
			},
			required: ['contact_id', 'segment_id'],
		},
		output: { $ref: 'RemoveContactFromSegmentResponseSuccess' },
	}),
	'contacts.updateTopics': () => ({
		id: 'contacts.updateTopics',
		method: 'PATCH',
		path: '/contacts/{contact_id}/topics',
		request: 'json',
		fields: [
			['contact_id', 'path', 'contact_id'],
			['topics', 'root', 'topics'],
		],
		input: {
			type: 'object',
			properties: {
				contact_id: {
					type: 'string',
					description: 'The Contact ID or email address.',
				},
				topics: {
					description: 'The topic subscriptions to update for the contact.',
					type: 'array',
					items: {
						required: ['id', 'subscription'],
						type: 'object',
						properties: {
							id: { description: 'The ID of the topic.', type: 'string' },
							subscription: {
								description: 'The subscription status (opt_in or opt_out).',
								enum: ['opt_in', 'opt_out'],
								type: 'string',
							},
						},
					},
				},
			},
			required: ['contact_id'],
		},
		output: { $ref: 'UpdateContactTopicsResponseSuccess' },
	}),
	'domains.createClaim': () => ({
		id: 'domains.createClaim',
		method: 'POST',
		path: '/domains/claim',
		request: 'json',
		fields: [
			['name', 'body', 'name'],
			['region', 'body', 'region'],
			['custom_return_path', 'body', 'custom_return_path'],
			['open_tracking', 'body', 'open_tracking'],
			['click_tracking', 'body', 'click_tracking'],
			['tracking_subdomain', 'body', 'tracking_subdomain'],
		],
		input: {
			type: 'object',
			properties: {
				name: {
					description: 'The name of the domain you want to claim.',
					type: 'string',
				},
				region: {
					description:
						'The region where emails will be sent from. Possible values are us-east-1 | eu-west-1 | sa-east-1 | ap-northeast-1',
					enum: ['us-east-1', 'eu-west-1', 'sa-east-1', 'ap-northeast-1'],
					type: 'string',
				},
				custom_return_path: {
					description:
						"For advanced use cases, choose a subdomain for the Return-Path address. Defaults to 'send' (i.e., send.yourdomain.tld).",
					type: 'string',
				},
				open_tracking: {
					description: 'Track the open rate of each email.',
					type: 'boolean',
				},
				click_tracking: {
					description: 'Track clicks within the body of each HTML email.',
					type: 'boolean',
				},
				tracking_subdomain: {
					description: 'The subdomain to use for click and open tracking.',
					type: 'string',
				},
			},
			required: ['name'],
		},
		output: { $ref: 'DomainClaim' },
	}),
	'domains.enableForge': () => ({
		id: 'domains.enableForge',
		method: 'POST',
		path: '/domains/{domain_id}/forge',
		request: 'json',
		fields: [
			['domain_id', 'path', 'domain_id'],
			['custom_return_path', 'body', 'custom_return_path'],
		],
		input: {
			type: 'object',
			properties: {
				domain_id: { type: 'string', description: 'The ID of the domain.' },
				custom_return_path: {
					description:
						'The subdomain for the Forge Return-Path address, for example `forge` on `example.com` produces a `CNAME` record for `forge.example.com`. It must start with a letter, end with a letter or digit, and contain only letters, digits, and hyphens, and is stored lowercased. When omitted, Resend picks a subdomain that is free in your DNS. It is set once, when Forge is enabled, and cannot be changed afterwards.',
					minLength: 2,
					maxLength: 63,
					pattern: '^[a-zA-Z][a-zA-Z0-9-]*[a-zA-Z0-9]$',
					type: 'string',
				},
			},
			required: ['domain_id'],
		},
		output: { $ref: 'Domain' },
	}),
	'domains.getClaim': () => ({
		id: 'domains.getClaim',
		method: 'GET',
		path: '/domains/{domain_id}/claim',
		request: 'none',
		fields: [['domain_id', 'path', 'domain_id']],
		input: {
			type: 'object',
			properties: {
				domain_id: {
					type: 'string',
					description: 'The ID of the placeholder domain created by the claim.',
				},
			},
			required: ['domain_id'],
		},
		output: { $ref: 'DomainClaim' },
	}),
	'domains.getConnectLink': () => ({
		id: 'domains.getConnectLink',
		method: 'GET',
		path: '/domains/{domain_id}/connect-link',
		request: 'none',
		fields: [['domain_id', 'path', 'domain_id']],
		input: {
			type: 'object',
			properties: {
				domain_id: { type: 'string', description: 'The ID of the domain.' },
			},
			required: ['domain_id'],
		},
		output: { $ref: 'DomainConnectLinkResponse' },
	}),
	'domains.update': () => ({
		id: 'domains.update',
		method: 'PATCH',
		path: '/domains/{domain_id}',
		request: 'json',
		fields: [
			['domain_id', 'path', 'domain_id'],
			['open_tracking', 'body', 'open_tracking'],
			['click_tracking', 'body', 'click_tracking'],
			['tls', 'body', 'tls'],
			['capabilities', 'body', 'capabilities'],
			['tracking_subdomain', 'body', 'tracking_subdomain'],
		],
		input: {
			type: 'object',
			properties: {
				domain_id: { type: 'string', description: 'The ID of the domain.' },
				open_tracking: {
					description: 'Track the open rate of each email.',
					type: 'boolean',
				},
				click_tracking: {
					description: 'Track clicks within the body of each HTML email.',
					type: 'boolean',
				},
				tls: {
					description: 'enforced | opportunistic.',
					enum: ['opportunistic', 'enforced'],
					type: 'string',
				},
				capabilities: { $ref: 'DomainCapabilities' },
				tracking_subdomain: {
					description: 'The subdomain to use for click and open tracking.',
					type: 'string',
				},
			},
			required: ['domain_id'],
		},
		output: { $ref: 'UpdateDomainResponseSuccess' },
	}),
	'domains.verifyClaim': () => ({
		id: 'domains.verifyClaim',
		method: 'POST',
		path: '/domains/{domain_id}/claim/verify',
		request: 'none',
		fields: [['domain_id', 'path', 'domain_id']],
		input: {
			type: 'object',
			properties: {
				domain_id: {
					type: 'string',
					description: 'The ID of the placeholder domain created by the claim.',
				},
			},
			required: ['domain_id'],
		},
		output: { $ref: 'DomainClaim' },
	}),
	'emails.getAttachment': () => ({
		id: 'emails.getAttachment',
		method: 'GET',
		path: '/emails/{email_id}/attachments/{attachment_id}',
		request: 'none',
		fields: [
			['email_id', 'path', 'email_id'],
			['attachment_id', 'path', 'attachment_id'],
		],
		input: {
			type: 'object',
			properties: {
				email_id: { type: 'string', description: 'The ID of the email.' },
				attachment_id: {
					type: 'string',
					description: 'The ID of the attachment.',
				},
			},
			required: ['attachment_id', 'email_id'],
		},
		output: { $ref: 'RetrievedAttachment' },
	}),
	'emails.listAttachments': () => ({
		id: 'emails.listAttachments',
		method: 'GET',
		path: '/emails/{email_id}/attachments',
		request: 'none',
		fields: [
			['email_id', 'path', 'email_id'],
			['limit', 'query', 'limit'],
			['after', 'query', 'after'],
			['before', 'query', 'before'],
		],
		input: {
			type: 'object',
			properties: {
				email_id: { type: 'string', description: 'The ID of the email.' },
				limit: {
					type: 'integer',
					description: 'Maximum number of attachments to return.',
				},
				after: {
					type: 'string',
					description:
						"Pagination cursor to fetch results after this attachment ID. Cannot be used with 'before'.",
				},
				before: {
					type: 'string',
					description:
						"Pagination cursor to fetch results before this attachment ID. Cannot be used with 'after'.",
				},
			},
			required: ['email_id'],
		},
		output: { $ref: 'ListAttachmentsResponse' },
	}),
	'emails.metrics': () => ({
		id: 'emails.metrics',
		method: 'GET',
		path: '/emails/metrics',
		request: 'none',
		fields: [
			['start_date', 'query', 'start_date'],
			['end_date', 'query', 'end_date'],
			['timezone', 'query', 'timezone'],
			['granularity', 'query', 'granularity'],
			['metrics', 'csv', 'metrics'],
			['dimensions', 'csv', 'dimensions'],
			['domain_id', 'csv', 'domain_id'],
			['email_id', 'csv', 'email_id'],
			['broadcast_id', 'csv', 'broadcast_id'],
		],
		input: {
			type: 'object',
			properties: {
				start_date: {
					type: 'string',
					description:
						'The start of the date range, as an ISO 8601 date or datetime. Must be on or before `end_date`. Defaults to 6 days before `end_date`.',
				},
				end_date: {
					type: 'string',
					description:
						'The end of the date range, as an ISO 8601 date or datetime. Values in the future are clamped to the current time. Defaults to now.',
				},
				timezone: {
					type: 'string',
					description:
						'The IANA timezone (e.g. `America/New_York`) used to bucket periods when `period` is in `dimensions`.',
				},
				granularity: {
					enum: ['hourly', 'daily', 'weekly', 'monthly'],
					type: 'string',
					description:
						"The bucket size used when `period` is in `dimensions`. The date range can't produce more than 10,000 periods at the chosen granularity.",
				},
				metrics: {
					anyOf: [
						{
							type: 'array',
							items: {
								enum: [
									'received',
									'delivered',
									'complained',
									'suppressed',
									'bounced',
									'bounced_transient',
									'bounced_permanent',
									'bounced_undetermined',
									'opened',
									'clicked',
									'unsubscribed',
									'delivery_delayed',
									'failed',
									'sent',
									'unique_opened',
									'unique_clicked',
									'delivery_rate',
									'open_rate',
									'click_rate',
									'bounce_rate',
									'complaint_rate',
									'unsubscribe_rate',
								],
								type: 'string',
							},
						},
						{ type: 'string' },
					],
					description:
						'List of metrics to include in the response. Defaults to all metrics. Accepts a comma-separated value, the parameter repeated, or a mix of both.',
				},
				dimensions: {
					anyOf: [
						{
							type: 'array',
							items: {
								enum: ['period', 'domain', 'email', 'broadcast'],
								type: 'string',
							},
						},
						{ type: 'string' },
					],
					description:
						'List of dimensions to break the response down by. `email` cannot be combined with `broadcast`. Defaults to `[]`, returning a single `totals` row for the whole range, with no `data`. Accepts a comma-separated value, the parameter repeated, or a mix of both.',
				},
				domain_id: {
					anyOf: [
						{ type: 'array', items: { type: 'string' } },
						{ type: 'string' },
					],
					description:
						'List of sending domain IDs to restrict the response to, up to 100. Accepts a comma-separated value, the parameter repeated, or a mix of both.',
				},
				email_id: {
					anyOf: [
						{ type: 'array', items: { type: 'string' } },
						{ type: 'string' },
					],
					description:
						'List of email IDs to restrict the response to, up to 100. Cannot be combined with the `broadcast` dimension or `broadcast_id`. Accepts a comma-separated value, the parameter repeated, or a mix of both.',
				},
				broadcast_id: {
					anyOf: [
						{ type: 'array', items: { type: 'string' } },
						{ type: 'string' },
					],
					description:
						'List of broadcast IDs to restrict the response to, up to 100. Cannot be combined with the `email` dimension or `email_id`. Accepts a comma-separated value, the parameter repeated, or a mix of both.',
				},
			},
			required: [],
		},
		output: { $ref: 'GetEmailsMetricsResponse' },
	}),
	'emails.share': () => ({
		id: 'emails.share',
		method: 'POST',
		path: '/emails/{email_id}/share',
		request: 'json',
		fields: [
			['email_id', 'path', 'email_id'],
			['expires_in', 'body', 'expires_in'],
		],
		input: {
			type: 'object',
			properties: {
				email_id: { type: 'string', description: 'The ID of the email.' },
				expires_in: {
					description:
						'How long the link stays valid for, as a duration like `10m`, `2 hours`, or `1 day`. Defaults to `48h` and cannot exceed 48 hours.',
					type: 'string',
				},
			},
			required: ['email_id'],
		},
		output: { $ref: 'ShareEmailResponse' },
	}),
	'emails.update': () => ({
		id: 'emails.update',
		method: 'PATCH',
		path: '/emails/{email_id}',
		request: 'json',
		fields: [
			['email_id', 'path', 'email_id'],
			['scheduled_at', 'body', 'scheduled_at'],
		],
		input: {
			type: 'object',
			properties: {
				email_id: { type: 'string', description: 'The ID of the email.' },
				scheduled_at: {
					description:
						'Schedule email to be sent later. The date should be in ISO 8601 format.',
					type: 'string',
				},
			},
			required: ['email_id', 'scheduled_at'],
		},
		output: { $ref: 'UpdateEmailResponse' },
	}),
	'events.create': () => ({
		id: 'events.create',
		method: 'POST',
		path: '/events',
		request: 'json',
		fields: [
			['name', 'body', 'name'],
			['schema', 'body', 'schema'],
		],
		input: {
			type: 'object',
			properties: {
				name: {
					description:
						'The name of the event. Cannot start with the reserved `resend:` prefix.',
					type: 'string',
				},
				schema: {
					description:
						'An optional flat key/type map defining the event payload schema. Supported types are `string`, `number`, `boolean`, and `date`.',
					nullable: true,
					type: 'object',
				},
			},
			required: ['name'],
		},
		output: { $ref: 'CreateEventResponse' },
	}),
	'events.delete': () => ({
		id: 'events.delete',
		method: 'DELETE',
		path: '/events/{identifier}',
		request: 'none',
		fields: [['identifier', 'path', 'identifier']],
		input: {
			type: 'object',
			properties: {
				identifier: {
					type: 'string',
					description: 'The event ID (UUID) or event name.',
				},
			},
			required: ['identifier'],
		},
		output: { $ref: 'RemoveEventResponse' },
	}),
	'events.get': () => ({
		id: 'events.get',
		method: 'GET',
		path: '/events/{identifier}',
		request: 'none',
		fields: [['identifier', 'path', 'identifier']],
		input: {
			type: 'object',
			properties: {
				identifier: {
					type: 'string',
					description: 'The event ID (UUID) or event name.',
				},
			},
			required: ['identifier'],
		},
		output: { $ref: 'Event' },
	}),
	'events.list': () => ({
		id: 'events.list',
		method: 'GET',
		path: '/events',
		request: 'none',
		fields: [
			['limit', 'query', 'limit'],
			['after', 'query', 'after'],
			['before', 'query', 'before'],
		],
		input: {
			type: 'object',
			properties: {
				limit: {
					minimum: 1,
					maximum: 100,
					type: 'integer',
					description: 'Number of items to return.',
				},
				after: {
					type: 'string',
					description: 'Return items after this cursor.',
				},
				before: {
					type: 'string',
					description: 'Return items before this cursor.',
				},
			},
			required: [],
		},
		output: { $ref: 'ListEventsResponse' },
	}),
	'events.send': () => ({
		id: 'events.send',
		method: 'POST',
		path: '/events/send',
		request: 'json',
		fields: [
			['idempotency_key', 'header', 'Idempotency-Key'],
			['event', 'body', 'event'],
			['contact_id', 'body', 'contact_id'],
			['email', 'body', 'email'],
			['payload', 'body', 'payload'],
		],
		input: {
			type: 'object',
			properties: {
				idempotency_key: {
					minLength: 1,
					maxLength: 256,
					type: 'string',
					description:
						'A unique key for the request, so the event starts Automation runs only once. Keys are scoped to the event name and the contact (`contact_id` or `email`, compared case-insensitively), so the same key with another event or contact is a separate request, and the same contact sent once by `contact_id` and once by `email` counts as two requests.',
				},
				event: {
					description: 'The name of the event to send.',
					type: 'string',
				},
				contact_id: {
					description:
						'The ID of the contact to associate with this event. Exactly one of `contact_id` or `email` must be provided.',
					type: 'string',
				},
				email: {
					description:
						'The email address to associate with this event. Exactly one of `contact_id` or `email` must be provided.',
					type: 'string',
				},
				payload: {
					description:
						'An optional payload of key/value pairs to include with the event.',
					additionalProperties: true,
					type: 'object',
				},
			},
			required: ['event'],
		},
		output: { $ref: 'SendEventResponse' },
	}),
	'events.update': () => ({
		id: 'events.update',
		method: 'PATCH',
		path: '/events/{identifier}',
		request: 'json',
		fields: [
			['identifier', 'path', 'identifier'],
			['schema', 'body', 'schema'],
		],
		input: {
			type: 'object',
			properties: {
				identifier: {
					type: 'string',
					description: 'The event ID (UUID) or event name.',
				},
				schema: {
					description:
						'A flat key/type map defining the event payload schema. Set to `null` to clear the schema. Supported types are `string`, `number`, `boolean`, and `date`.',
					nullable: true,
					type: 'object',
				},
			},
			required: ['identifier', 'schema'],
		},
		output: { $ref: 'UpdateEventResponse' },
	}),
	'inboxes.addThreadLabels': () => ({
		id: 'inboxes.addThreadLabels',
		method: 'POST',
		path: '/inboxes/{inbox_id}/threads/{thread_id}/labels',
		request: 'json',
		fields: [
			['inbox_id', 'path', 'inbox_id'],
			['thread_id', 'path', 'thread_id'],
			['labels', 'body', 'labels'],
		],
		input: {
			type: 'object',
			properties: {
				inbox_id: {
					type: 'string',
					description:
						'The Inbox ID or the inbox email address, such as `support@acme.com`. A value that contains `@` must be a valid email address, and any other value must be a UUID, or the request returns a 422. The address match is case-insensitive and never falls back to the inbox `name`. An address that matches no inbox returns a 404.',
				},
				thread_id: { type: 'string', description: 'The Thread ID.' },
				labels: {
					description:
						'The IDs of the labels to apply to the thread. Between 1 and 10 IDs, each a label of the inbox.',
					minItems: 1,
					maxItems: 10,
					type: 'array',
					items: { type: 'string' },
				},
			},
			required: ['inbox_id', 'labels', 'thread_id'],
		},
		output: { $ref: 'AddInboxThreadLabelsResponseSuccess' },
	}),
	'inboxes.create': () => ({
		id: 'inboxes.create',
		method: 'POST',
		path: '/inboxes',
		request: 'json',
		fields: [
			['email_address', 'body', 'email_address'],
			['name', 'body', 'name'],
			['from_name', 'body', 'from_name'],
			['forwarding', 'body', 'forwarding'],
		],
		input: {
			type: 'object',
			properties: {
				email_address: {
					description:
						'The inbox email address on one of your domains. The API trims and lowercases it. The part before the `@` is at most 64 characters and contains only letters, numbers, and `. _ % -`. A `+` returns a 422. It cannot start or end with a dot or contain two dots in a row.',
					type: 'string',
				},
				name: {
					description:
						'Internal name for the inbox. Recipients do not see it. Max 64 characters. Defaults to `email_address`.',
					maxLength: 64,
					type: 'string',
				},
				from_name: {
					description:
						'The name recipients see when mail is sent from this inbox. A plain name, not a `Name <email>` address. Max 78 characters. It cannot contain a colon, `<`, `>`, line breaks, or other control characters. An email address inside the name must be on a domain the team has verified for sending. An empty string leaves it unset.',
					maxLength: 78,
					type: 'string',
				},
				forwarding: {
					description:
						'When `true`, Resend provisions a receiving address so you can receive mail without adding an MX record. The address is returned in `receiving_address`.',
					type: 'boolean',
				},
			},
			required: ['email_address'],
		},
		output: { $ref: 'CreateInboxResponseSuccess' },
	}),
	'inboxes.createDraft': () => ({
		id: 'inboxes.createDraft',
		method: 'POST',
		path: '/inboxes/{inbox_id}/drafts',
		request: 'json',
		fields: [
			['idempotency_key', 'header', 'Idempotency-Key'],
			['inbox_id', 'path', 'inbox_id'],
			['to', 'body', 'to'],
			['cc', 'body', 'cc'],
			['bcc', 'body', 'bcc'],
			['subject', 'body', 'subject'],
			['html', 'body', 'html'],
			['text', 'body', 'text'],
			['attachments', 'body', 'attachments'],
			['thread_id', 'body', 'thread_id'],
			['reply_to_email_id', 'body', 'reply_to_email_id'],
		],
		input: {
			type: 'object',
			properties: {
				idempotency_key: {
					minLength: 1,
					maxLength: 256,
					type: 'string',
					description:
						'A unique key for the request, so the draft is created only once. A retry with the same key within 24 hours returns the first successful (2xx) response, with the `idempotent-replayed: true` header. A failed request is not stored, so it can be retried with the same key. Reusing the key with a different body, or while the first request is still running, returns a 409. An empty key, or one longer than 256 characters, returns a 400 `invalid_idempotency_key`.',
				},
				inbox_id: {
					type: 'string',
					description:
						'The Inbox ID or the inbox email address, such as `support@acme.com`. A value that contains `@` must be a valid email address, and any other value must be a UUID, or the request returns a 422. The address match is case-insensitive and never falls back to the inbox `name`. An address that matches no inbox returns a 404.',
				},
				to: {
					description:
						'The recipients. For multiple addresses, send an array of strings. Each value can include a friendly name, for example `Ada Lovelace <ada@example.org>`. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422.',
					oneOf: [
						{ type: 'string' },
						{ maxItems: 50, type: 'array', items: { type: 'string' } },
						{ type: 'null' },
					],
				},
				cc: {
					description:
						'The CC recipients. For multiple addresses, send an array of strings. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422.',
					oneOf: [
						{ type: 'string' },
						{ maxItems: 50, type: 'array', items: { type: 'string' } },
						{ type: 'null' },
					],
				},
				bcc: {
					description:
						'The BCC recipients. For multiple addresses, send an array of strings. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422.',
					oneOf: [
						{ type: 'string' },
						{ maxItems: 50, type: 'array', items: { type: 'string' } },
						{ type: 'null' },
					],
				},
				subject: {
					description:
						'The subject. Max 2000 characters. A string that is only whitespace, or that contains a line break, is rejected.',
					minLength: 1,
					maxLength: 2000,
					nullable: true,
					type: 'string',
				},
				html: { description: 'The HTML body.', nullable: true, type: 'string' },
				text: {
					description: 'The plain text body.',
					nullable: true,
					type: 'string',
				},
				attachments: {
					description:
						'Files to store on the draft. Each one needs a `filename` and either `content` or a `path` URL. A `path` file is downloaded when the request is made and stored on the draft. When both are sent, `path` is ignored. A `content_id` returns a 422. The files on a draft, downloaded ones included, can total at most 25 MB. A `path` that does not start with `http` or `https`, or that cannot be downloaded, returns a 422, and so does a request whose downloads take more than 20 seconds together.',
					nullable: true,
					type: 'array',
					items: { $ref: 'InboxDraftAttachmentInput' },
				},
				thread_id: {
					description:
						'The Thread ID to reply in. Must be sent with `reply_to_email_id`.',
					type: 'string',
				},
				reply_to_email_id: {
					description:
						'The Email ID to reply to, as returned in `data[].id` by the list thread emails endpoint. Must be sent with `thread_id`.',
					type: 'string',
				},
			},
			required: ['inbox_id'],
		},
		output: { $ref: 'CreateInboxDraftResponseSuccess' },
	}),
	'inboxes.createLabel': () => ({
		id: 'inboxes.createLabel',
		method: 'POST',
		path: '/inboxes/{inbox_id}/labels',
		request: 'json',
		fields: [
			['inbox_id', 'path', 'inbox_id'],
			['name', 'body', 'name'],
			['color', 'body', 'color'],
		],
		input: {
			type: 'object',
			properties: {
				inbox_id: {
					type: 'string',
					description:
						'The Inbox ID or the inbox email address, such as `support@acme.com`. A value that contains `@` must be a valid email address, and any other value must be a UUID, or the request returns a 422. The address match is case-insensitive and never falls back to the inbox `name`. An address that matches no inbox returns a 404.',
				},
				name: {
					description:
						'The name of the label. Max 64 characters. Leading and trailing whitespace is trimmed. Must not match another label on the inbox, compared without case.',
					minLength: 1,
					maxLength: 64,
					type: 'string',
				},
				color: {
					description:
						'The color of the label, as a `#RRGGBB` hex color. It is stored in uppercase. When omitted, a random color from the dashboard palette is used.',
					pattern: '^#[0-9A-Fa-f]{6}$',
					type: 'string',
				},
			},
			required: ['inbox_id', 'name'],
		},
		output: { $ref: 'CreateInboxLabelResponseSuccess' },
	}),
	'inboxes.delete': () => ({
		id: 'inboxes.delete',
		method: 'DELETE',
		path: '/inboxes/{inbox_id}',
		request: 'none',
		fields: [['inbox_id', 'path', 'inbox_id']],
		input: {
			type: 'object',
			properties: {
				inbox_id: {
					type: 'string',
					description:
						'The Inbox ID or the inbox email address, such as `support@acme.com`. A value that contains `@` must be a valid email address, and any other value must be a UUID, or the request returns a 422. The address match is case-insensitive and never falls back to the inbox `name`. An address that matches no inbox returns a 404.',
				},
			},
			required: ['inbox_id'],
		},
		output: { $ref: 'RemoveInboxResponseSuccess' },
	}),
	'inboxes.deleteDraft': () => ({
		id: 'inboxes.deleteDraft',
		method: 'DELETE',
		path: '/inboxes/{inbox_id}/drafts/{draft_id}',
		request: 'none',
		fields: [
			['inbox_id', 'path', 'inbox_id'],
			['draft_id', 'path', 'draft_id'],
		],
		input: {
			type: 'object',
			properties: {
				inbox_id: {
					type: 'string',
					description:
						'The Inbox ID or the inbox email address, such as `support@acme.com`. A value that contains `@` must be a valid email address, and any other value must be a UUID, or the request returns a 422. The address match is case-insensitive and never falls back to the inbox `name`. An address that matches no inbox returns a 404.',
				},
				draft_id: { type: 'string', description: 'The Draft ID.' },
			},
			required: ['draft_id', 'inbox_id'],
		},
		output: { $ref: 'RemoveInboxDraftResponseSuccess' },
	}),
	'inboxes.deleteLabel': () => ({
		id: 'inboxes.deleteLabel',
		method: 'DELETE',
		path: '/inboxes/{inbox_id}/labels/{label_id}',
		request: 'none',
		fields: [
			['inbox_id', 'path', 'inbox_id'],
			['label_id', 'path', 'label_id'],
		],
		input: {
			type: 'object',
			properties: {
				inbox_id: {
					type: 'string',
					description:
						'The Inbox ID or the inbox email address, such as `support@acme.com`. A value that contains `@` must be a valid email address, and any other value must be a UUID, or the request returns a 422. The address match is case-insensitive and never falls back to the inbox `name`. An address that matches no inbox returns a 404.',
				},
				label_id: { type: 'string', description: 'The Label ID.' },
			},
			required: ['inbox_id', 'label_id'],
		},
		output: { $ref: 'RemoveInboxLabelResponseSuccess' },
	}),
	'inboxes.forwardThreadEmail': () => ({
		id: 'inboxes.forwardThreadEmail',
		method: 'POST',
		path: '/inboxes/{inbox_id}/threads/{thread_id}/emails/{email_id}/forward',
		request: 'json',
		fields: [
			['idempotency_key', 'header', 'Idempotency-Key'],
			['inbox_id', 'path', 'inbox_id'],
			['thread_id', 'path', 'thread_id'],
			['email_id', 'path', 'email_id'],
			['to', 'body', 'to'],
			['cc', 'body', 'cc'],
			['bcc', 'body', 'bcc'],
			['html', 'body', 'html'],
			['text', 'body', 'text'],
			['subject', 'body', 'subject'],
			['attachments', 'body', 'attachments'],
			['headers', 'body', 'headers'],
		],
		input: {
			type: 'object',
			properties: {
				idempotency_key: {
					minLength: 1,
					maxLength: 256,
					type: 'string',
					description:
						'A unique key for the request, so the forward is sent only once. A retry with the same key within 24 hours returns the first successful (2xx) response, with the `idempotent-replayed: true` header. A failed request is not stored, so it can be retried with the same key. Reusing the key with a different body, or while the first request is still running, returns a 409. An empty key, or one longer than 256 characters, returns a 400 `invalid_idempotency_key`.',
				},
				inbox_id: {
					type: 'string',
					description:
						'The Inbox ID or the inbox email address, such as `support@acme.com`. A value that contains `@` must be a valid email address, and any other value must be a UUID, or the request returns a 422. The address match is case-insensitive and never falls back to the inbox `name`. An address that matches no inbox returns a 404.',
				},
				thread_id: { type: 'string', description: 'The Thread ID.' },
				email_id: {
					type: 'string',
					description:
						'The Email ID of the message to forward, as returned in `data[].id` by the list thread emails endpoint.',
				},
				to: {
					description:
						'Recipient email address. For multiple addresses, send as an array of strings. Must name at least one address. `to`, `cc` and `bcc` combined cannot exceed 50 recipients. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422.',
					oneOf: [
						{ type: 'string' },
						{
							minItems: 1,
							maxItems: 50,
							type: 'array',
							items: { type: 'string' },
						},
					],
				},
				cc: {
					description:
						'CC recipient email address. For multiple addresses, send as an array of strings. Counts toward the 50-recipient limit. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422.',
					oneOf: [
						{ type: 'string' },
						{ maxItems: 50, type: 'array', items: { type: 'string' } },
						{ type: 'null' },
					],
				},
				bcc: {
					description:
						'BCC recipient email address. For multiple addresses, send as an array of strings. Counts toward the 50-recipient limit. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422.',
					oneOf: [
						{ type: 'string' },
						{ maxItems: 50, type: 'array', items: { type: 'string' } },
						{ type: 'null' },
					],
				},
				html: {
					description: 'An HTML note sent above the quoted original.',
					type: 'string',
				},
				text: {
					description: 'A plain-text note sent above the quoted original.',
					type: 'string',
				},
				subject: {
					description:
						'The subject of the forward. Cannot be only whitespace or contain a line break. When omitted, the thread subject is used, prefixed with `Fwd:` if it does not already start with it.',
					minLength: 1,
					maxLength: 2000,
					type: 'string',
				},
				attachments: {
					description:
						'Files to attach, as on `POST /emails`. Each one needs `content` or `path`. They share one limit with the attachments of the original message, which the forward also sends. Together they can have at most 25 MB of `content`. A `path` file does not count toward the 25 MB, because it is fetched when the email is sent. An empty file, a blocked file type, a `path` that does not start with `http` or that starts with `http://localhost:`, or a `content_type` that is not a valid MIME type returns a 422.',
					nullable: true,
					type: 'array',
					items: { $ref: 'Attachment' },
				},
				headers: {
					description:
						'Custom headers to add to the email. The `In-Reply-To`, `References` and `Reply-To` headers are set by Resend and cannot be set here. Sending one of them, in any letter case, returns a 422. Header names cannot be empty, and names and values cannot contain line breaks or null characters, or the request returns a 422. `null` means no custom headers.',
					additionalProperties: { type: 'string' },
					nullable: true,
					type: 'object',
				},
			},
			required: ['email_id', 'inbox_id', 'thread_id', 'to'],
		},
		output: { $ref: 'ForwardInboxThreadEmailResponseSuccess' },
	}),
	'inboxes.get': () => ({
		id: 'inboxes.get',
		method: 'GET',
		path: '/inboxes/{inbox_id}',
		request: 'none',
		fields: [['inbox_id', 'path', 'inbox_id']],
		input: {
			type: 'object',
			properties: {
				inbox_id: {
					type: 'string',
					description:
						'The Inbox ID or the inbox email address, such as `support@acme.com`. A value that contains `@` must be a valid email address, and any other value must be a UUID, or the request returns a 422. The address match is case-insensitive and never falls back to the inbox `name`. An address that matches no inbox returns a 404.',
				},
			},
			required: ['inbox_id'],
		},
		output: { $ref: 'GetInboxResponseSuccess' },
	}),
	'inboxes.getAgent': () => ({
		id: 'inboxes.getAgent',
		method: 'GET',
		path: '/inboxes/{inbox_id}/agent',
		request: 'none',
		fields: [['inbox_id', 'path', 'inbox_id']],
		input: {
			type: 'object',
			properties: {
				inbox_id: {
					type: 'string',
					description:
						'The Inbox ID or the inbox email address, such as `support@acme.com`. A value that contains `@` must be a valid email address, and any other value must be a UUID, or the request returns a 422. The address match is case-insensitive and never falls back to the inbox `name`. An address that matches no inbox returns a 404.',
				},
			},
			required: ['inbox_id'],
		},
		output: { $ref: 'GetInboxAgentResponseSuccess' },
	}),
	'inboxes.getDraft': () => ({
		id: 'inboxes.getDraft',
		method: 'GET',
		path: '/inboxes/{inbox_id}/drafts/{draft_id}',
		request: 'none',
		fields: [
			['inbox_id', 'path', 'inbox_id'],
			['draft_id', 'path', 'draft_id'],
		],
		input: {
			type: 'object',
			properties: {
				inbox_id: {
					type: 'string',
					description:
						'The Inbox ID or the inbox email address, such as `support@acme.com`. A value that contains `@` must be a valid email address, and any other value must be a UUID, or the request returns a 422. The address match is case-insensitive and never falls back to the inbox `name`. An address that matches no inbox returns a 404.',
				},
				draft_id: { type: 'string', description: 'The Draft ID.' },
			},
			required: ['draft_id', 'inbox_id'],
		},
		output: { $ref: 'GetInboxDraftResponseSuccess' },
	}),
	'inboxes.getThread': () => ({
		id: 'inboxes.getThread',
		method: 'GET',
		path: '/inboxes/{inbox_id}/threads/{thread_id}',
		request: 'none',
		fields: [
			['inbox_id', 'path', 'inbox_id'],
			['thread_id', 'path', 'thread_id'],
		],
		input: {
			type: 'object',
			properties: {
				inbox_id: {
					type: 'string',
					description:
						'The Inbox ID or the inbox email address, such as `support@acme.com`. A value that contains `@` must be a valid email address, and any other value must be a UUID, or the request returns a 422. The address match is case-insensitive and never falls back to the inbox `name`. An address that matches no inbox returns a 404.',
				},
				thread_id: { type: 'string', description: 'The Thread ID.' },
			},
			required: ['inbox_id', 'thread_id'],
		},
		output: { $ref: 'GetInboxThreadResponseSuccess' },
	}),
	'inboxes.getThreadEmail': () => ({
		id: 'inboxes.getThreadEmail',
		method: 'GET',
		path: '/inboxes/{inbox_id}/threads/{thread_id}/emails/{email_id}',
		request: 'none',
		fields: [
			['inbox_id', 'path', 'inbox_id'],
			['thread_id', 'path', 'thread_id'],
			['email_id', 'path', 'email_id'],
		],
		input: {
			type: 'object',
			properties: {
				inbox_id: {
					type: 'string',
					description:
						'The Inbox ID or the inbox email address, such as `support@acme.com`. A value that contains `@` must be a valid email address, and any other value must be a UUID, or the request returns a 422. The address match is case-insensitive and never falls back to the inbox `name`. An address that matches no inbox returns a 404.',
				},
				thread_id: { type: 'string', description: 'The Thread ID.' },
				email_id: {
					type: 'string',
					description:
						'The Email ID, as returned in `data[].id` by the list thread emails endpoint.',
				},
			},
			required: ['email_id', 'inbox_id', 'thread_id'],
		},
		output: { $ref: 'GetInboxThreadEmailResponseSuccess' },
	}),
	'inboxes.list': () => ({
		id: 'inboxes.list',
		method: 'GET',
		path: '/inboxes',
		request: 'none',
		fields: [
			['limit', 'query', 'limit'],
			['after', 'query', 'after'],
			['before', 'query', 'before'],
		],
		input: {
			type: 'object',
			properties: {
				limit: {
					minimum: 1,
					maximum: 100,
					type: 'integer',
					description: 'Number of items to return.',
				},
				after: {
					type: 'string',
					description: 'Return items after this cursor.',
				},
				before: {
					type: 'string',
					description: 'Return items before this cursor.',
				},
			},
			required: [],
		},
		output: { $ref: 'ListInboxesResponseSuccess' },
	}),
	'inboxes.listDrafts': () => ({
		id: 'inboxes.listDrafts',
		method: 'GET',
		path: '/inboxes/{inbox_id}/drafts',
		request: 'none',
		fields: [
			['inbox_id', 'path', 'inbox_id'],
			['limit', 'query', 'limit'],
			['after', 'query', 'after'],
			['before', 'query', 'before'],
		],
		input: {
			type: 'object',
			properties: {
				inbox_id: {
					type: 'string',
					description:
						'The Inbox ID or the inbox email address, such as `support@acme.com`. A value that contains `@` must be a valid email address, and any other value must be a UUID, or the request returns a 422. The address match is case-insensitive and never falls back to the inbox `name`. An address that matches no inbox returns a 404.',
				},
				limit: {
					minimum: 1,
					maximum: 100,
					type: 'integer',
					description: 'Number of items to return.',
				},
				after: {
					type: 'string',
					description: 'Return items after this cursor.',
				},
				before: {
					type: 'string',
					description: 'Return items before this cursor.',
				},
			},
			required: ['inbox_id'],
		},
		output: { $ref: 'ListInboxDraftsResponseSuccess' },
	}),
	'inboxes.listLabels': () => ({
		id: 'inboxes.listLabels',
		method: 'GET',
		path: '/inboxes/{inbox_id}/labels',
		request: 'none',
		fields: [['inbox_id', 'path', 'inbox_id']],
		input: {
			type: 'object',
			properties: {
				inbox_id: {
					type: 'string',
					description:
						'The Inbox ID or the inbox email address, such as `support@acme.com`. A value that contains `@` must be a valid email address, and any other value must be a UUID, or the request returns a 422. The address match is case-insensitive and never falls back to the inbox `name`. An address that matches no inbox returns a 404.',
				},
			},
			required: ['inbox_id'],
		},
		output: { $ref: 'ListInboxLabelsResponseSuccess' },
	}),
	'inboxes.listThreadEmails': () => ({
		id: 'inboxes.listThreadEmails',
		method: 'GET',
		path: '/inboxes/{inbox_id}/threads/{thread_id}/emails',
		request: 'none',
		fields: [
			['inbox_id', 'path', 'inbox_id'],
			['thread_id', 'path', 'thread_id'],
			['limit', 'query', 'limit'],
			['after', 'query', 'after'],
			['before', 'query', 'before'],
		],
		input: {
			type: 'object',
			properties: {
				inbox_id: {
					type: 'string',
					description:
						'The Inbox ID or the inbox email address, such as `support@acme.com`. A value that contains `@` must be a valid email address, and any other value must be a UUID, or the request returns a 422. The address match is case-insensitive and never falls back to the inbox `name`. An address that matches no inbox returns a 404.',
				},
				thread_id: { type: 'string', description: 'The Thread ID.' },
				limit: {
					minimum: 1,
					maximum: 100,
					type: 'integer',
					description: 'Number of items to return.',
				},
				after: {
					type: 'string',
					description: 'Return items after this cursor.',
				},
				before: {
					type: 'string',
					description: 'Return items before this cursor.',
				},
			},
			required: ['inbox_id', 'thread_id'],
		},
		output: { $ref: 'ListInboxThreadEmailsResponseSuccess' },
	}),
	'inboxes.listThreads': () => ({
		id: 'inboxes.listThreads',
		method: 'GET',
		path: '/inboxes/{inbox_id}/threads',
		request: 'none',
		fields: [
			['inbox_id', 'path', 'inbox_id'],
			['folders', 'csv', 'folders'],
			['labels', 'csv', 'labels'],
			['read', 'query', 'read'],
			['limit', 'query', 'limit'],
			['after', 'query', 'after'],
			['before', 'query', 'before'],
		],
		input: {
			type: 'object',
			properties: {
				inbox_id: {
					type: 'string',
					description:
						'The Inbox ID or the inbox email address, such as `support@acme.com`. A value that contains `@` must be a valid email address, and any other value must be a UUID, or the request returns a 422. The address match is case-insensitive and never falls back to the inbox `name`. An address that matches no inbox returns a 404.',
				},
				folders: {
					anyOf: [
						{
							type: 'array',
							items: {
								enum: ['inbox', 'archive', 'spam', 'sent', 'trash'],
								type: 'string',
							},
						},
						{ type: 'string' },
					],
					description:
						'Comma-separated folders to list, for example `inbox,sent`. Repeating the parameter returns a 422 validation_error. A thread is returned when any of its emails is in one of the folders, so a thread in `inbox` with an email you sent matches both `inbox` and `sent`. Defaults to `inbox`, or to `inbox,archive,sent` when `labels` is set. `spam` and `trash` are only included when you name them.',
				},
				labels: {
					anyOf: [
						{ maxItems: 50, type: 'array', items: { type: 'string' } },
						{ type: 'string' },
					],
					description:
						'Comma-separated label IDs. Returns threads with any of these labels. Up to 50 IDs. An ID that does not exist in the inbox returns a 404. Repeating the parameter returns a 422 validation_error.',
				},
				read: {
					type: 'boolean',
					description:
						'`true` returns threads where every email is read. `false` returns threads with at least one unread email. Only the literal values `true` and `false` are accepted.',
				},
				limit: {
					minimum: 1,
					maximum: 100,
					type: 'integer',
					description: 'Number of items to return.',
				},
				after: {
					type: 'string',
					description: 'Return items after this cursor.',
				},
				before: {
					type: 'string',
					description: 'Return items before this cursor.',
				},
			},
			required: ['inbox_id'],
		},
		output: { $ref: 'ListInboxThreadsResponseSuccess' },
	}),
	'inboxes.removeThreadLabel': () => ({
		id: 'inboxes.removeThreadLabel',
		method: 'DELETE',
		path: '/inboxes/{inbox_id}/threads/{thread_id}/labels/{label_id}',
		request: 'none',
		fields: [
			['inbox_id', 'path', 'inbox_id'],
			['thread_id', 'path', 'thread_id'],
			['label_id', 'path', 'label_id'],
		],
		input: {
			type: 'object',
			properties: {
				inbox_id: {
					type: 'string',
					description:
						'The Inbox ID or the inbox email address, such as `support@acme.com`. A value that contains `@` must be a valid email address, and any other value must be a UUID, or the request returns a 422. The address match is case-insensitive and never falls back to the inbox `name`. An address that matches no inbox returns a 404.',
				},
				thread_id: { type: 'string', description: 'The Thread ID.' },
				label_id: { type: 'string', description: 'The Label ID.' },
			},
			required: ['inbox_id', 'label_id', 'thread_id'],
		},
		output: { $ref: 'RemoveInboxThreadLabelResponseSuccess' },
	}),
	'inboxes.replyToThreadEmail': () => ({
		id: 'inboxes.replyToThreadEmail',
		method: 'POST',
		path: '/inboxes/{inbox_id}/threads/{thread_id}/emails/{email_id}/reply',
		request: 'json',
		fields: [
			['idempotency_key', 'header', 'Idempotency-Key'],
			['inbox_id', 'path', 'inbox_id'],
			['thread_id', 'path', 'thread_id'],
			['email_id', 'path', 'email_id'],
			['cc', 'body', 'cc'],
			['bcc', 'body', 'bcc'],
			['html', 'body', 'html'],
			['text', 'body', 'text'],
			['subject', 'body', 'subject'],
			['reply_all', 'body', 'reply_all'],
			['attachments', 'body', 'attachments'],
			['headers', 'body', 'headers'],
		],
		input: {
			type: 'object',
			properties: {
				idempotency_key: {
					minLength: 1,
					maxLength: 256,
					type: 'string',
					description:
						'A unique key for the request, so the reply is sent only once. A retry with the same key within 24 hours returns the first successful (2xx) response, with the `idempotent-replayed: true` header. A failed request is not stored, so it can be retried with the same key. Reusing the key with a different body, or while the first request is still running, returns a 409. An empty key, or one longer than 256 characters, returns a 400 `invalid_idempotency_key`.',
				},
				inbox_id: {
					type: 'string',
					description:
						'The Inbox ID or the inbox email address, such as `support@acme.com`. A value that contains `@` must be a valid email address, and any other value must be a UUID, or the request returns a 422. The address match is case-insensitive and never falls back to the inbox `name`. An address that matches no inbox returns a 404.',
				},
				thread_id: { type: 'string', description: 'The Thread ID.' },
				email_id: {
					type: 'string',
					description:
						'The Email ID of the message to reply to, as returned in `data[].id` by the list thread emails endpoint.',
				},
				cc: {
					description:
						'CC recipient email address. For multiple addresses, send as an array of strings. Without `reply_all`, the reply copies only these addresses. With `reply_all`, these addresses are merged with the copied recipients, without duplicates. `cc` and `bcc` combined must be fewer than 50 addresses. After the `to` recipients are added, the reply cannot exceed 50 recipients. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422.',
					oneOf: [
						{ type: 'string' },
						{ maxItems: 49, type: 'array', items: { type: 'string' } },
						{ type: 'null' },
					],
				},
				bcc: {
					description:
						'BCC recipient email address. For multiple addresses, send as an array of strings. BCC recipients of the original message are never copied. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422.',
					oneOf: [
						{ type: 'string' },
						{ maxItems: 49, type: 'array', items: { type: 'string' } },
						{ type: 'null' },
					],
				},
				html: { description: 'The HTML body of the reply.', type: 'string' },
				text: {
					description: 'The plain-text body of the reply.',
					type: 'string',
				},
				subject: {
					description:
						'The subject of the reply. Cannot be only whitespace or contain a line break. When omitted, the thread subject is used, prefixed with `Re:` if it does not already start with it.',
					minLength: 1,
					maxLength: 2000,
					type: 'string',
				},
				reply_all: {
					description:
						"Reply to everyone on the original message. For a message the inbox received, the reply goes to its `Reply-To` addresses, or to its sender when it has none, and copies the other addresses of its `To` header and its `cc` recipients in `cc`. For a message the inbox sent, the reply goes to that message's `Reply-To` addresses when they are not the inbox address, otherwise to its `to` recipients, and copies its `cc` recipients. The inbox address is always excluded, and duplicates are removed.",
					type: 'boolean',
				},
				attachments: {
					description:
						'Files to attach, as on `POST /emails`. Each one needs `content` or `path`. The `content` of all files can total at most 25 MB. A `path` file does not count toward the 25 MB, because it is fetched when the email is sent. An empty file, a blocked file type, a `path` that does not start with `http` or that starts with `http://localhost:`, or a `content_type` that is not a valid MIME type returns a 422. Other `path` problems fail the email when it is sent, not the request.',
					nullable: true,
					type: 'array',
					items: { $ref: 'Attachment' },
				},
				headers: {
					description:
						'Custom headers to add to the email. The `In-Reply-To`, `References` and `Reply-To` headers are set by Resend and cannot be set here. Sending one of them, in any letter case, returns a 422. Header names cannot be empty, and names and values cannot contain line breaks or null characters, or the request returns a 422. `null` means no custom headers.',
					additionalProperties: { type: 'string' },
					nullable: true,
					type: 'object',
				},
			},
			required: ['email_id', 'inbox_id', 'thread_id'],
		},
		output: { $ref: 'ReplyInboxThreadEmailResponseSuccess' },
	}),
	'inboxes.searchThreads': () => ({
		id: 'inboxes.searchThreads',
		method: 'GET',
		path: '/inboxes/{inbox_id}/threads/search',
		request: 'none',
		fields: [
			['inbox_id', 'path', 'inbox_id'],
			['query', 'query', 'query'],
			['from', 'csv', 'from'],
			['to', 'csv', 'to'],
			['cc', 'csv', 'cc'],
			['bcc', 'csv', 'bcc'],
			['has_attachment', 'query', 'has_attachment'],
			['start_date', 'query', 'start_date'],
			['end_date', 'query', 'end_date'],
			['folders', 'csv', 'folders'],
			['labels', 'csv', 'labels'],
			['read', 'query', 'read'],
			['limit', 'query', 'limit'],
			['after', 'query', 'after'],
			['before', 'query', 'before'],
		],
		input: {
			type: 'object',
			properties: {
				inbox_id: {
					type: 'string',
					description:
						'The Inbox ID or the inbox email address, such as `support@acme.com`. A value that contains `@` must be a valid email address, and any other value must be a UUID, or the request returns a 422. The address match is case-insensitive and never falls back to the inbox `name`. An address that matches no inbox returns a 404.',
				},
				query: {
					maxLength: 256,
					type: 'string',
					description:
						'Free text to search for in the subject, body, sender, recipients, and attachment names. Every word must match. Wrap words in double quotes to match an exact phrase. Start a word or quoted phrase with `-` to exclude it. Max 256 characters and 32 words.',
				},
				from: {
					anyOf: [
						{ maxItems: 20, type: 'array', items: { type: 'string' } },
						{ type: 'string' },
					],
					description:
						"Comma-separated senders. Each value matches part of the sender's address or name, without case. Returns threads that match any of them. Up to 20 values. Repeating the parameter returns a 422 validation_error.",
				},
				to: {
					anyOf: [
						{ maxItems: 20, type: 'array', items: { type: 'string' } },
						{ type: 'string' },
					],
					description:
						'Comma-separated recipients, matched the same way as `from`. Up to 20 values. Repeating the parameter returns a 422 validation_error.',
				},
				cc: {
					anyOf: [
						{ maxItems: 20, type: 'array', items: { type: 'string' } },
						{ type: 'string' },
					],
					description:
						'Comma-separated CC recipients, matched the same way as `from`. Up to 20 values. Repeating the parameter returns a 422 validation_error.',
				},
				bcc: {
					anyOf: [
						{ maxItems: 20, type: 'array', items: { type: 'string' } },
						{ type: 'string' },
					],
					description:
						'Comma-separated BCC recipients, matched the same way as `from`. Up to 20 values. Repeating the parameter returns a 422 validation_error.',
				},
				has_attachment: {
					type: 'boolean',
					description:
						'`true` matches emails with an attachment. `false` matches emails without one. Only the literal values `true` and `false` are accepted.',
				},
				start_date: {
					type: 'string',
					description:
						'Matches emails sent on or after this date. Accepts a date like `2026-09-01` or an ISO 8601 timestamp, in UTC unless the timestamp has an offset. An empty value returns a 422.',
				},
				end_date: {
					type: 'string',
					description:
						'Matches emails sent on or before this date. Same formats as `start_date`. A date covers that whole day, so `start_date=2026-09-01&end_date=2026-09-30` covers all of September. A timestamp is used as given. An `end_date` before `start_date` returns a 422 validation_error. An empty value returns a 422.',
				},
				folders: {
					anyOf: [
						{
							type: 'array',
							items: {
								enum: ['inbox', 'archive', 'spam', 'sent', 'trash'],
								type: 'string',
							},
						},
						{ type: 'string' },
					],
					description:
						'Comma-separated folders to search, for example `inbox,sent`. Repeating the parameter returns a 422 validation_error. A thread is returned when any of its emails is in one of the folders. Defaults to `inbox`, or to `inbox,archive,sent` when `labels` is set. `spam` and `trash` are only included when you name them.',
				},
				labels: {
					anyOf: [
						{ maxItems: 50, type: 'array', items: { type: 'string' } },
						{ type: 'string' },
					],
					description:
						'Comma-separated label IDs. Returns threads with any of these labels. Up to 50 IDs. An ID that does not exist in the inbox returns a 404. Repeating the parameter returns a 422 validation_error.',
				},
				read: {
					type: 'boolean',
					description:
						'`true` returns threads where every email is read. `false` returns threads with at least one unread email. Only the literal values `true` and `false` are accepted.',
				},
				limit: {
					minimum: 1,
					maximum: 100,
					type: 'integer',
					description: 'Number of items to return.',
				},
				after: {
					type: 'string',
					description: 'Return items after this cursor.',
				},
				before: {
					type: 'string',
					description: 'Return items before this cursor.',
				},
			},
			required: ['inbox_id'],
		},
		output: { $ref: 'SearchInboxThreadsResponseSuccess' },
	}),
	'inboxes.sendDraft': () => ({
		id: 'inboxes.sendDraft',
		method: 'POST',
		path: '/inboxes/{inbox_id}/drafts/{draft_id}/send',
		request: 'json',
		fields: [
			['idempotency_key', 'header', 'Idempotency-Key'],
			['inbox_id', 'path', 'inbox_id'],
			['draft_id', 'path', 'draft_id'],
			['headers', 'body', 'headers'],
		],
		input: {
			type: 'object',
			properties: {
				idempotency_key: {
					minLength: 1,
					maxLength: 256,
					type: 'string',
					description:
						'A unique key for the request, so the draft is sent only once. A retry with the same key within 24 hours returns the first successful (2xx) response, with the `idempotent-replayed: true` header. A failed request is not stored, so it can be retried with the same key. Reusing the key with a different body, or while the first request is still running, returns a 409. An empty key, or one longer than 256 characters, returns a 400 `invalid_idempotency_key`.',
				},
				inbox_id: {
					type: 'string',
					description:
						'The Inbox ID or the inbox email address, such as `support@acme.com`. A value that contains `@` must be a valid email address, and any other value must be a UUID, or the request returns a 422. The address match is case-insensitive and never falls back to the inbox `name`. An address that matches no inbox returns a 404.',
				},
				draft_id: { type: 'string', description: 'The Draft ID.' },
				headers: {
					description:
						'Custom headers to add to the email. The `In-Reply-To`, `References` and `Reply-To` headers are set by Resend and cannot be set here. Sending one of them, in any letter case, returns a 422. Header names cannot be empty, and names and values cannot contain line breaks or null characters, or the request returns a 422. `null` means no custom headers.',
					additionalProperties: { type: 'string' },
					nullable: true,
					type: 'object',
				},
			},
			required: ['draft_id', 'inbox_id'],
		},
		output: { $ref: 'SendInboxDraftResponseSuccess' },
	}),
	'inboxes.setThreadLabels': () => ({
		id: 'inboxes.setThreadLabels',
		method: 'PUT',
		path: '/inboxes/{inbox_id}/threads/{thread_id}/labels',
		request: 'json',
		fields: [
			['inbox_id', 'path', 'inbox_id'],
			['thread_id', 'path', 'thread_id'],
			['labels', 'body', 'labels'],
		],
		input: {
			type: 'object',
			properties: {
				inbox_id: {
					type: 'string',
					description:
						'The Inbox ID or the inbox email address, such as `support@acme.com`. A value that contains `@` must be a valid email address, and any other value must be a UUID, or the request returns a 422. The address match is case-insensitive and never falls back to the inbox `name`. An address that matches no inbox returns a 404.',
				},
				thread_id: { type: 'string', description: 'The Thread ID.' },
				labels: {
					description:
						'The IDs of the labels the thread carries after the change. Up to 100 IDs, each a label of the inbox. Pass an empty array to take every label off the thread.',
					maxItems: 100,
					type: 'array',
					items: { type: 'string' },
				},
			},
			required: ['inbox_id', 'labels', 'thread_id'],
		},
		output: { $ref: 'SetInboxThreadLabelsResponseSuccess' },
	}),
	'inboxes.trashThread': () => ({
		id: 'inboxes.trashThread',
		method: 'DELETE',
		path: '/inboxes/{inbox_id}/threads/{thread_id}',
		request: 'none',
		fields: [
			['inbox_id', 'path', 'inbox_id'],
			['thread_id', 'path', 'thread_id'],
		],
		input: {
			type: 'object',
			properties: {
				inbox_id: {
					type: 'string',
					description:
						'The Inbox ID or the inbox email address, such as `support@acme.com`. A value that contains `@` must be a valid email address, and any other value must be a UUID, or the request returns a 422. The address match is case-insensitive and never falls back to the inbox `name`. An address that matches no inbox returns a 404.',
				},
				thread_id: { type: 'string', description: 'The Thread ID.' },
			},
			required: ['inbox_id', 'thread_id'],
		},
		output: { $ref: 'RemoveInboxThreadResponseSuccess' },
	}),
	'inboxes.update': () => ({
		id: 'inboxes.update',
		method: 'PATCH',
		path: '/inboxes/{inbox_id}',
		request: 'json',
		fields: [
			['inbox_id', 'path', 'inbox_id'],
			['name', 'body', 'name'],
			['from_name', 'body', 'from_name'],
		],
		input: {
			type: 'object',
			properties: {
				inbox_id: {
					type: 'string',
					description:
						'The Inbox ID or the inbox email address, such as `support@acme.com`. A value that contains `@` must be a valid email address, and any other value must be a UUID, or the request returns a 422. The address match is case-insensitive and never falls back to the inbox `name`. An address that matches no inbox returns a 404.',
				},
				name: {
					description:
						'New internal name for the inbox. Recipients do not see it. Between 1 and 64 characters after trimming.',
					minLength: 1,
					maxLength: 64,
					type: 'string',
				},
				from_name: {
					description:
						'The name recipients see when mail is sent from this inbox. A plain name, not a `Name <email>` address. Max 78 characters. It cannot contain a colon, `<`, `>`, line breaks, or other control characters. An email address inside the name must be on a domain the team has verified for sending. An empty string removes it.',
					maxLength: 78,
					type: 'string',
				},
			},
			required: ['inbox_id'],
		},
		output: { $ref: 'UpdateInboxResponseSuccess' },
	}),
	'inboxes.updateAgent': () => ({
		id: 'inboxes.updateAgent',
		method: 'PATCH',
		path: '/inboxes/{inbox_id}/agent',
		request: 'json',
		fields: [
			['inbox_id', 'path', 'inbox_id'],
			['instructions', 'body', 'instructions'],
			['tone', 'body', 'tone'],
			['actions', 'body', 'actions'],
		],
		input: {
			type: 'object',
			properties: {
				inbox_id: {
					type: 'string',
					description:
						'The Inbox ID or the inbox email address, such as `support@acme.com`. A value that contains `@` must be a valid email address, and any other value must be a UUID, or the request returns a 422. The address match is case-insensitive and never falls back to the inbox `name`. An address that matches no inbox returns a 404.',
				},
				instructions: {
					description:
						'Instructions the agent follows when it handles the threads of the inbox. Max 4000 characters. Leading and trailing whitespace is trimmed, and the trimmed value must not be empty. Send null to clear the instructions.',
					minLength: 1,
					maxLength: 4000,
					nullable: true,
					type: 'string',
				},
				tone: {
					description:
						'The tone the agent writes in. Send null to clear the tone.',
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
						'The actions the agent can take. Replaces the whole set. Duplicates are removed. Send an empty array to disable all actions. The old names `archive_thread` and `delete_thread` return a 422. Use `archive` and `move_to_trash`.',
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
			required: ['inbox_id'],
		},
		output: { $ref: 'UpdateInboxAgentResponseSuccess' },
	}),
	'inboxes.updateDraft': () => ({
		id: 'inboxes.updateDraft',
		method: 'PATCH',
		path: '/inboxes/{inbox_id}/drafts/{draft_id}',
		request: 'json',
		fields: [
			['inbox_id', 'path', 'inbox_id'],
			['draft_id', 'path', 'draft_id'],
			['to', 'body', 'to'],
			['cc', 'body', 'cc'],
			['bcc', 'body', 'bcc'],
			['subject', 'body', 'subject'],
			['html', 'body', 'html'],
			['text', 'body', 'text'],
			['attachments', 'body', 'attachments'],
		],
		input: {
			type: 'object',
			properties: {
				inbox_id: {
					type: 'string',
					description:
						'The Inbox ID or the inbox email address, such as `support@acme.com`. A value that contains `@` must be a valid email address, and any other value must be a UUID, or the request returns a 422. The address match is case-insensitive and never falls back to the inbox `name`. An address that matches no inbox returns a 404.',
				},
				draft_id: { type: 'string', description: 'The Draft ID.' },
				to: {
					description:
						'The recipients. For multiple addresses, send an array of strings. Each value can include a friendly name. Pass `null` to clear. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422.',
					oneOf: [
						{ type: 'string' },
						{ maxItems: 50, type: 'array', items: { type: 'string' } },
						{ type: 'null' },
					],
				},
				cc: {
					description:
						'The CC recipients. Pass `null` or `[]` to clear. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422.',
					oneOf: [
						{ type: 'string' },
						{ maxItems: 50, type: 'array', items: { type: 'string' } },
						{ type: 'null' },
					],
				},
				bcc: {
					description:
						'The BCC recipients. Pass `null` or `[]` to clear. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422.',
					oneOf: [
						{ type: 'string' },
						{ maxItems: 50, type: 'array', items: { type: 'string' } },
						{ type: 'null' },
					],
				},
				subject: {
					description:
						'The subject. Max 2000 characters. Cannot be only whitespace or contain a line break. Pass `null` to clear.',
					minLength: 1,
					maxLength: 2000,
					nullable: true,
					type: 'string',
				},
				html: {
					description: 'The HTML body. Pass `null` to clear.',
					nullable: true,
					type: 'string',
				},
				text: {
					description: 'The plain text body. Pass `null` to clear.',
					nullable: true,
					type: 'string',
				},
				attachments: {
					description:
						'Files to store on the draft. Each one needs a `filename` and either `content` or a `path` URL. A `path` file is downloaded when the request is made and stored on the draft. When both are sent, `path` is ignored. A `content_id` returns a 422. The files on a draft, downloaded ones included, can total at most 25 MB. A `path` that does not start with `http` or `https`, or that cannot be downloaded, returns a 422, and so does a request whose downloads take more than 20 seconds together.',
					nullable: true,
					type: 'array',
					items: { $ref: 'InboxDraftAttachmentInput' },
				},
			},
			required: ['draft_id', 'inbox_id'],
		},
		output: { $ref: 'UpdateInboxDraftResponseSuccess' },
	}),
	'inboxes.updateLabel': () => ({
		id: 'inboxes.updateLabel',
		method: 'PATCH',
		path: '/inboxes/{inbox_id}/labels/{label_id}',
		request: 'json',
		fields: [
			['inbox_id', 'path', 'inbox_id'],
			['label_id', 'path', 'label_id'],
			['name', 'body', 'name'],
			['color', 'body', 'color'],
		],
		input: {
			type: 'object',
			properties: {
				inbox_id: {
					type: 'string',
					description:
						'The Inbox ID or the inbox email address, such as `support@acme.com`. A value that contains `@` must be a valid email address, and any other value must be a UUID, or the request returns a 422. The address match is case-insensitive and never falls back to the inbox `name`. An address that matches no inbox returns a 404.',
				},
				label_id: { type: 'string', description: 'The Label ID.' },
				name: {
					description:
						'A new name for the label. Max 64 characters. Leading and trailing whitespace is trimmed. Must not match another label on the inbox, compared without case.',
					minLength: 1,
					maxLength: 64,
					type: 'string',
				},
				color: {
					description:
						'A new color for the label, as a `#RRGGBB` hex color. It is stored in uppercase.',
					pattern: '^#[0-9A-Fa-f]{6}$',
					type: 'string',
				},
			},
			required: ['inbox_id', 'label_id'],
		},
		output: { $ref: 'UpdateInboxLabelResponseSuccess' },
	}),
	'inboxes.updateThread': () => ({
		id: 'inboxes.updateThread',
		method: 'PATCH',
		path: '/inboxes/{inbox_id}/threads/{thread_id}',
		request: 'json',
		fields: [
			['inbox_id', 'path', 'inbox_id'],
			['thread_id', 'path', 'thread_id'],
			['read', 'body', 'read'],
			['folder', 'body', 'folder'],
		],
		input: {
			type: 'object',
			properties: {
				inbox_id: {
					type: 'string',
					description:
						'The Inbox ID or the inbox email address, such as `support@acme.com`. A value that contains `@` must be a valid email address, and any other value must be a UUID, or the request returns a 422. The address match is case-insensitive and never falls back to the inbox `name`. An address that matches no inbox returns a 404.',
				},
				thread_id: { type: 'string', description: 'The Thread ID.' },
				read: {
					description: 'Marks every email in the thread read or unread.',
					type: 'boolean',
				},
				folder: {
					description:
						'Moves the thread to this folder. `sent` is assigned automatically and cannot be set.',
					enum: ['inbox', 'archive', 'spam', 'trash'],
					type: 'string',
				},
			},
			required: ['inbox_id', 'thread_id'],
		},
		output: { $ref: 'UpdateInboxThreadResponseSuccess' },
	}),
	'logs.get': () => ({
		id: 'logs.get',
		method: 'GET',
		path: '/logs/{log_id}',
		request: 'none',
		fields: [['log_id', 'path', 'log_id']],
		input: {
			type: 'object',
			properties: {
				log_id: { type: 'string', description: 'The ID of the log.' },
			},
			required: ['log_id'],
		},
		output: { $ref: 'Log' },
	}),
	'logs.list': () => ({
		id: 'logs.list',
		method: 'GET',
		path: '/logs',
		request: 'none',
		fields: [
			['limit', 'query', 'limit'],
			['after', 'query', 'after'],
			['before', 'query', 'before'],
		],
		input: {
			type: 'object',
			properties: {
				limit: {
					minimum: 1,
					maximum: 100,
					type: 'integer',
					description: 'Number of items to return.',
				},
				after: {
					type: 'string',
					description: 'Return items after this cursor.',
				},
				before: {
					type: 'string',
					description: 'Return items before this cursor.',
				},
			},
			required: [],
		},
		output: { $ref: 'ListLogsResponse' },
	}),
	'oauthGrants.list': () => ({
		id: 'oauthGrants.list',
		method: 'GET',
		path: '/oauth/grants',
		request: 'none',
		fields: [
			['limit', 'query', 'limit'],
			['after', 'query', 'after'],
			['before', 'query', 'before'],
		],
		input: {
			type: 'object',
			properties: {
				limit: {
					minimum: 1,
					maximum: 100,
					type: 'integer',
					description: 'Number of items to return.',
				},
				after: {
					type: 'string',
					description: 'Return items after this cursor.',
				},
				before: {
					type: 'string',
					description: 'Return items before this cursor.',
				},
			},
			required: [],
		},
		output: { $ref: 'ListOAuthGrantsResponse' },
	}),
	'oauthGrants.revoke': () => ({
		id: 'oauthGrants.revoke',
		method: 'DELETE',
		path: '/oauth/grants/{oauth_grant_id}',
		request: 'none',
		fields: [['oauth_grant_id', 'path', 'oauth_grant_id']],
		input: {
			type: 'object',
			properties: {
				oauth_grant_id: { type: 'string', description: 'The OAuth grant ID.' },
			},
			required: ['oauth_grant_id'],
		},
		output: { $ref: 'RevokeOAuthGrantResponse' },
	}),
	'receivedEmails.get': () => ({
		id: 'receivedEmails.get',
		method: 'GET',
		path: '/emails/receiving/{email_id}',
		request: 'none',
		fields: [
			['email_id', 'path', 'email_id'],
			['html_format', 'query', 'html_format'],
		],
		input: {
			type: 'object',
			properties: {
				email_id: {
					type: 'string',
					description: 'The ID of the received email.',
				},
				html_format: {
					enum: ['data_uri', 'cid'],
					type: 'string',
					description:
						'How inline images appear in `html`. `data_uri` embeds them as base64 `data:` URIs. `cid` keeps the `cid:` references, which match the `content_id` of the attachments. Check `html_format` in the response for the form the API returned.',
				},
			},
			required: ['email_id'],
		},
		output: { $ref: 'GetReceivedEmailResponse' },
	}),
	'receivedEmails.getAttachment': () => ({
		id: 'receivedEmails.getAttachment',
		method: 'GET',
		path: '/emails/receiving/{email_id}/attachments/{attachment_id}',
		request: 'none',
		fields: [
			['email_id', 'path', 'email_id'],
			['attachment_id', 'path', 'attachment_id'],
		],
		input: {
			type: 'object',
			properties: {
				email_id: {
					type: 'string',
					description: 'The ID of the received email.',
				},
				attachment_id: {
					type: 'string',
					description: 'The ID of the attachment.',
				},
			},
			required: ['attachment_id', 'email_id'],
		},
		output: { $ref: 'RetrievedAttachment' },
	}),
	'receivedEmails.list': () => ({
		id: 'receivedEmails.list',
		method: 'GET',
		path: '/emails/receiving',
		request: 'none',
		fields: [
			['limit', 'query', 'limit'],
			['after', 'query', 'after'],
			['before', 'query', 'before'],
			['to', 'csv', 'to'],
			['start_date', 'query', 'start_date'],
			['end_date', 'query', 'end_date'],
		],
		input: {
			type: 'object',
			properties: {
				limit: {
					type: 'integer',
					description: 'Maximum number of received emails to return.',
				},
				after: {
					type: 'string',
					description:
						"Pagination cursor to fetch results after this email ID. Cannot be used with 'before'.",
				},
				before: {
					type: 'string',
					description:
						"Pagination cursor to fetch results before this email ID. Cannot be used with 'after'.",
				},
				to: {
					anyOf: [
						{ maxItems: 20, type: 'array', items: { type: 'string' } },
						{ type: 'string' },
					],
					description:
						'Comma-separated recipient addresses. Each value must exactly match the envelope recipient, with case. Returns emails that match any of them. Up to 20 values. Repeating the parameter returns a 422 validation_error.',
				},
				start_date: {
					type: 'string',
					description:
						'Matches emails received on or after this date. Accepts a date like `2026-09-01` or an ISO 8601 timestamp, in UTC unless the timestamp has an offset.',
				},
				end_date: {
					type: 'string',
					description:
						'Matches emails received on or before this date. Same formats as `start_date`. A date covers that whole day, so `start_date=2026-09-01&end_date=2026-09-30` covers all of September. A timestamp is used as given. An `end_date` before `start_date` returns a 422 validation_error. A range entirely outside your data retention also returns a 422.',
				},
			},
			required: [],
		},
		output: { $ref: 'ListReceivedEmailsResponse' },
	}),
	'receivedEmails.listAttachments': () => ({
		id: 'receivedEmails.listAttachments',
		method: 'GET',
		path: '/emails/receiving/{email_id}/attachments',
		request: 'none',
		fields: [
			['email_id', 'path', 'email_id'],
			['limit', 'query', 'limit'],
			['after', 'query', 'after'],
			['before', 'query', 'before'],
		],
		input: {
			type: 'object',
			properties: {
				email_id: {
					type: 'string',
					description: 'The ID of the received email.',
				},
				limit: {
					type: 'integer',
					description: 'Maximum number of attachments to return.',
				},
				after: {
					type: 'string',
					description:
						"Pagination cursor to fetch results after this attachment ID. Cannot be used with 'before'.",
				},
				before: {
					type: 'string',
					description:
						"Pagination cursor to fetch results before this attachment ID. Cannot be used with 'after'.",
				},
			},
			required: ['email_id'],
		},
		output: { $ref: 'ListAttachmentsResponse' },
	}),
	'segments.create': () => ({
		id: 'segments.create',
		method: 'POST',
		path: '/segments',
		request: 'json',
		fields: [
			['name', 'body', 'name'],
			['filter', 'body', 'filter'],
		],
		input: {
			type: 'object',
			properties: {
				name: { description: 'The name of the segment.', type: 'string' },
				filter: {
					description: 'Filter conditions for the segment.',
					type: 'object',
				},
			},
			required: ['name'],
		},
		output: { $ref: 'CreateSegmentResponseSuccess' },
	}),
	'segments.delete': () => ({
		id: 'segments.delete',
		method: 'DELETE',
		path: '/segments/{id}',
		request: 'none',
		fields: [['id', 'path', 'id']],
		input: {
			type: 'object',
			properties: { id: { type: 'string', description: 'The Segment ID.' } },
			required: ['id'],
		},
		output: { $ref: 'RemoveSegmentResponseSuccess' },
	}),
	'segments.get': () => ({
		id: 'segments.get',
		method: 'GET',
		path: '/segments/{id}',
		request: 'none',
		fields: [['id', 'path', 'id']],
		input: {
			type: 'object',
			properties: { id: { type: 'string', description: 'The Segment ID.' } },
			required: ['id'],
		},
		output: { $ref: 'GetSegmentResponseSuccess' },
	}),
	'segments.list': () => ({
		id: 'segments.list',
		method: 'GET',
		path: '/segments',
		request: 'none',
		fields: [
			['limit', 'query', 'limit'],
			['after', 'query', 'after'],
			['before', 'query', 'before'],
		],
		input: {
			type: 'object',
			properties: {
				limit: {
					minimum: 1,
					maximum: 100,
					type: 'integer',
					description: 'Number of items to return.',
				},
				after: {
					type: 'string',
					description: 'Return items after this cursor.',
				},
				before: {
					type: 'string',
					description: 'Return items before this cursor.',
				},
			},
			required: [],
		},
		output: { $ref: 'ListSegmentsResponseSuccess' },
	}),
	'segments.listContacts': () => ({
		id: 'segments.listContacts',
		method: 'GET',
		path: '/segments/{id}/contacts',
		request: 'none',
		fields: [
			['id', 'path', 'id'],
			['limit', 'query', 'limit'],
			['after', 'query', 'after'],
			['before', 'query', 'before'],
		],
		input: {
			type: 'object',
			properties: {
				id: { type: 'string', description: 'The Segment ID.' },
				limit: {
					minimum: 1,
					maximum: 100,
					type: 'integer',
					description: 'Number of items to return.',
				},
				after: {
					type: 'string',
					description: 'Return items after this cursor.',
				},
				before: {
					type: 'string',
					description: 'Return items before this cursor.',
				},
			},
			required: ['id'],
		},
		output: { $ref: 'ListContactsResponseSuccess' },
	}),
	'segments.update': () => ({
		id: 'segments.update',
		method: 'PATCH',
		path: '/segments/{id}',
		request: 'json',
		fields: [
			['id', 'path', 'id'],
			['name', 'body', 'name'],
		],
		input: {
			type: 'object',
			properties: {
				id: { type: 'string', description: 'The Segment ID.' },
				name: { description: 'The name of the segment.', type: 'string' },
			},
			required: ['id', 'name'],
		},
		output: { $ref: 'UpdateSegmentResponseSuccess' },
	}),
	'suppressions.add': () => ({
		id: 'suppressions.add',
		method: 'POST',
		path: '/suppressions',
		request: 'json',
		fields: [['email', 'body', 'email']],
		input: {
			type: 'object',
			properties: {
				email: { description: 'Email address to suppress.', type: 'string' },
			},
			required: ['email'],
		},
		output: { $ref: 'CreateSuppressionResponseSuccess' },
	}),
	'suppressions.batchAdd': () => ({
		id: 'suppressions.batchAdd',
		method: 'POST',
		path: '/suppressions/batch/add',
		request: 'json',
		fields: [['emails', 'body', 'emails']],
		input: {
			type: 'object',
			properties: {
				emails: {
					description: 'Email addresses to suppress.',
					minItems: 1,
					maxItems: 100,
					type: 'array',
					items: { type: 'string' },
				},
			},
			required: ['emails'],
		},
		output: { $ref: 'BatchAddSuppressionsResponseSuccess' },
	}),
	'suppressions.batchRemove': () => ({
		id: 'suppressions.batchRemove',
		method: 'POST',
		path: '/suppressions/batch/remove',
		request: 'json',
		fields: [
			['emails', 'body', 'emails'],
			['ids', 'body', 'ids'],
		],
		input: {
			type: 'object',
			properties: {
				emails: {
					description: 'Email addresses to remove from the suppression list.',
					minItems: 1,
					maxItems: 100,
					type: 'array',
					items: { type: 'string' },
				},
				ids: {
					description: 'Suppression IDs to remove from the suppression list.',
					minItems: 1,
					maxItems: 100,
					type: 'array',
					items: { type: 'string' },
				},
			},
			required: [],
		},
		output: { $ref: 'BatchRemoveSuppressionsResponseSuccess' },
	}),
	'suppressions.get': () => ({
		id: 'suppressions.get',
		method: 'GET',
		path: '/suppressions/{suppression}',
		request: 'none',
		fields: [['suppression', 'path', 'suppression']],
		input: {
			type: 'object',
			properties: {
				suppression: {
					type: 'string',
					description: 'The Suppression ID or email address.',
				},
			},
			required: ['suppression'],
		},
		output: { $ref: 'GetSuppressionResponseSuccess' },
	}),
	'suppressions.list': () => ({
		id: 'suppressions.list',
		method: 'GET',
		path: '/suppressions',
		request: 'none',
		fields: [
			['origin', 'query', 'origin'],
			['limit', 'query', 'limit'],
			['after', 'query', 'after'],
			['before', 'query', 'before'],
		],
		input: {
			type: 'object',
			properties: {
				origin: {
					enum: ['bounce', 'complaint', 'manual'],
					type: 'string',
					description: 'Filter suppressions by origin.',
				},
				limit: {
					minimum: 1,
					maximum: 100,
					type: 'integer',
					description: 'Number of items to return.',
				},
				after: {
					type: 'string',
					description: 'Return items after this cursor.',
				},
				before: {
					type: 'string',
					description: 'Return items before this cursor.',
				},
			},
			required: [],
		},
		output: { $ref: 'ListSuppressionsResponseSuccess' },
	}),
	'suppressions.remove': () => ({
		id: 'suppressions.remove',
		method: 'DELETE',
		path: '/suppressions/{suppression}',
		request: 'none',
		fields: [['suppression', 'path', 'suppression']],
		input: {
			type: 'object',
			properties: {
				suppression: {
					type: 'string',
					description: 'The Suppression ID or email address.',
				},
			},
			required: ['suppression'],
		},
		output: { $ref: 'RemoveSuppressionResponseSuccess' },
	}),
	'templates.create': () => ({
		id: 'templates.create',
		method: 'POST',
		path: '/templates',
		request: 'json',
		fields: [
			['name', 'body', 'name'],
			['alias', 'body', 'alias'],
			['from', 'body', 'from'],
			['subject', 'body', 'subject'],
			['reply_to', 'body', 'reply_to'],
			['html', 'body', 'html'],
			['text', 'body', 'text'],
			['variables', 'body', 'variables'],
		],
		input: {
			type: 'object',
			properties: {
				name: { description: 'The name of the template.', type: 'string' },
				alias: { description: 'The alias of the template.', type: 'string' },
				from: {
					description:
						'Sender email address. To include a friendly name, use the format "Your Name <sender@domain.com>".',
					type: 'string',
				},
				subject: { description: 'Email subject.', type: 'string' },
				reply_to: {
					description: 'Reply-to email addresses.',
					type: 'array',
					items: { type: 'string' },
				},
				html: {
					description: 'The HTML version of the template.',
					type: 'string',
				},
				text: {
					description: 'The plain text version of the template.',
					type: 'string',
				},
				variables: { type: 'array', items: { $ref: 'TemplateVariableInput' } },
			},
			required: ['html', 'name'],
		},
		output: { $ref: 'CreateTemplateResponseSuccess' },
	}),
	'templates.delete': () => ({
		id: 'templates.delete',
		method: 'DELETE',
		path: '/templates/{id}',
		request: 'none',
		fields: [['id', 'path', 'id']],
		input: {
			type: 'object',
			properties: {
				id: { type: 'string', description: 'The Template ID or alias.' },
			},
			required: ['id'],
		},
		output: { $ref: 'RemoveTemplateResponseSuccess' },
	}),
	'templates.duplicate': () => ({
		id: 'templates.duplicate',
		method: 'POST',
		path: '/templates/{id}/duplicate',
		request: 'none',
		fields: [['id', 'path', 'id']],
		input: {
			type: 'object',
			properties: {
				id: { type: 'string', description: 'The Template ID or alias.' },
			},
			required: ['id'],
		},
		output: { $ref: 'DuplicateTemplateResponseSuccess' },
	}),
	'templates.get': () => ({
		id: 'templates.get',
		method: 'GET',
		path: '/templates/{id}',
		request: 'none',
		fields: [['id', 'path', 'id']],
		input: {
			type: 'object',
			properties: {
				id: { type: 'string', description: 'The Template ID or alias.' },
			},
			required: ['id'],
		},
		output: { $ref: 'Template' },
	}),
	'templates.list': () => ({
		id: 'templates.list',
		method: 'GET',
		path: '/templates',
		request: 'none',
		fields: [
			['limit', 'query', 'limit'],
			['after', 'query', 'after'],
			['before', 'query', 'before'],
		],
		input: {
			type: 'object',
			properties: {
				limit: {
					minimum: 1,
					maximum: 100,
					type: 'integer',
					description: 'Number of items to return.',
				},
				after: {
					type: 'string',
					description: 'Return items after this cursor.',
				},
				before: {
					type: 'string',
					description: 'Return items before this cursor.',
				},
			},
			required: [],
		},
		output: { $ref: 'ListTemplatesResponseSuccess' },
	}),
	'templates.publish': () => ({
		id: 'templates.publish',
		method: 'POST',
		path: '/templates/{id}/publish',
		request: 'none',
		fields: [['id', 'path', 'id']],
		input: {
			type: 'object',
			properties: {
				id: { type: 'string', description: 'The Template ID or alias.' },
			},
			required: ['id'],
		},
		output: { $ref: 'PublishTemplateResponseSuccess' },
	}),
	'templates.update': () => ({
		id: 'templates.update',
		method: 'PATCH',
		path: '/templates/{id}',
		request: 'json',
		fields: [
			['id', 'path', 'id'],
			['name', 'body', 'name'],
			['alias', 'body', 'alias'],
			['from', 'body', 'from'],
			['subject', 'body', 'subject'],
			['reply_to', 'body', 'reply_to'],
			['html', 'body', 'html'],
			['text', 'body', 'text'],
			['variables', 'body', 'variables'],
		],
		input: {
			type: 'object',
			properties: {
				id: { type: 'string', description: 'The Template ID or alias.' },
				name: { description: 'The name of the template.', type: 'string' },
				alias: { description: 'The alias of the template.', type: 'string' },
				from: {
					description:
						'Sender email address. To include a friendly name, use the format "Your Name <sender@domain.com>".',
					type: 'string',
				},
				subject: { description: 'Email subject.', type: 'string' },
				reply_to: {
					description: 'Reply-to email addresses.',
					type: 'array',
					items: { type: 'string' },
				},
				html: {
					description: 'The HTML version of the template.',
					type: 'string',
				},
				text: {
					description: 'The plain text version of the template.',
					type: 'string',
				},
				variables: { type: 'array', items: { $ref: 'TemplateVariableInput' } },
			},
			required: ['id'],
		},
		output: { $ref: 'UpdateTemplateResponseSuccess' },
	}),
	'topics.create': () => ({
		id: 'topics.create',
		method: 'POST',
		path: '/topics',
		request: 'json',
		fields: [
			['name', 'body', 'name'],
			['default_subscription', 'body', 'default_subscription'],
			['description', 'body', 'description'],
			['visibility', 'body', 'visibility'],
		],
		input: {
			type: 'object',
			properties: {
				name: {
					description: 'The name of the topic. Max 50 characters.',
					maxLength: 50,
					type: 'string',
				},
				default_subscription: {
					description:
						'The default subscription status for the topic. Cannot be changed after creation.',
					enum: ['opt_in', 'opt_out'],
					type: 'string',
				},
				description: {
					description: 'A description of the topic. Max 200 characters.',
					maxLength: 200,
					type: 'string',
				},
				visibility: {
					description:
						'The visibility of the topic. Public topics are visible to all contacts on the unsubscribe page. Private topics are only visible to opted-in contacts.',
					enum: ['public', 'private'],
					type: 'string',
				},
			},
			required: ['default_subscription', 'name'],
		},
		output: { $ref: 'CreateTopicResponseSuccess' },
	}),
	'topics.delete': () => ({
		id: 'topics.delete',
		method: 'DELETE',
		path: '/topics/{id}',
		request: 'none',
		fields: [['id', 'path', 'id']],
		input: {
			type: 'object',
			properties: { id: { type: 'string', description: 'The Topic ID.' } },
			required: ['id'],
		},
		output: { $ref: 'RemoveTopicResponseSuccess' },
	}),
	'topics.get': () => ({
		id: 'topics.get',
		method: 'GET',
		path: '/topics/{id}',
		request: 'none',
		fields: [['id', 'path', 'id']],
		input: {
			type: 'object',
			properties: { id: { type: 'string', description: 'The Topic ID.' } },
			required: ['id'],
		},
		output: { $ref: 'GetTopicResponseSuccess' },
	}),
	'topics.list': () => ({
		id: 'topics.list',
		method: 'GET',
		path: '/topics',
		request: 'none',
		fields: [
			['limit', 'query', 'limit'],
			['after', 'query', 'after'],
			['before', 'query', 'before'],
		],
		input: {
			type: 'object',
			properties: {
				limit: {
					minimum: 1,
					maximum: 100,
					type: 'integer',
					description: 'Number of items to return.',
				},
				after: {
					type: 'string',
					description: 'Return items after this cursor.',
				},
				before: {
					type: 'string',
					description: 'Return items before this cursor.',
				},
			},
			required: [],
		},
		output: { $ref: 'ListTopicsResponseSuccess' },
	}),
	'topics.update': () => ({
		id: 'topics.update',
		method: 'PATCH',
		path: '/topics/{id}',
		request: 'json',
		fields: [
			['id', 'path', 'id'],
			['name', 'body', 'name'],
			['description', 'body', 'description'],
			['visibility', 'body', 'visibility'],
		],
		input: {
			type: 'object',
			properties: {
				id: { type: 'string', description: 'The Topic ID.' },
				name: {
					description: 'The name of the topic. Max 50 characters.',
					maxLength: 50,
					type: 'string',
				},
				description: {
					description: 'A description of the topic. Max 200 characters.',
					maxLength: 200,
					type: 'string',
				},
				visibility: {
					description: 'The visibility of the topic.',
					enum: ['public', 'private'],
					type: 'string',
				},
			},
			required: ['id'],
		},
		output: { $ref: 'UpdateTopicResponseSuccess' },
	}),
	'usage.get': () => ({
		id: 'usage.get',
		method: 'GET',
		path: '/usage',
		request: 'none',
		fields: [],
		input: { type: 'object', properties: {}, required: [] },
		output: { $ref: 'GetUsageResponseSuccess' },
	}),
	'webhooks.create': () => ({
		id: 'webhooks.create',
		method: 'POST',
		path: '/webhooks',
		request: 'json',
		fields: [
			['endpoint', 'body', 'endpoint'],
			['events', 'body', 'events'],
		],
		input: {
			type: 'object',
			properties: {
				endpoint: {
					description: 'The URL where webhook events will be sent.',
					type: 'string',
				},
				events: {
					description: 'Array of event types to subscribe to.',
					minItems: 1,
					type: 'array',
					items: { type: 'string' },
				},
			},
			required: ['endpoint', 'events'],
		},
		output: { $ref: 'CreateWebhookResponse' },
	}),
	'webhooks.delete': () => ({
		id: 'webhooks.delete',
		method: 'DELETE',
		path: '/webhooks/{webhook_id}',
		request: 'none',
		fields: [['webhook_id', 'path', 'webhook_id']],
		input: {
			type: 'object',
			properties: {
				webhook_id: { type: 'string', description: 'The Webhook ID.' },
			},
			required: ['webhook_id'],
		},
		output: { $ref: 'DeleteWebhookResponse' },
	}),
	'webhooks.get': () => ({
		id: 'webhooks.get',
		method: 'GET',
		path: '/webhooks/{webhook_id}',
		request: 'none',
		fields: [['webhook_id', 'path', 'webhook_id']],
		input: {
			type: 'object',
			properties: {
				webhook_id: { type: 'string', description: 'The Webhook ID.' },
			},
			required: ['webhook_id'],
		},
		output: { $ref: 'GetWebhookResponse' },
	}),
	'webhooks.getEvent': () => ({
		id: 'webhooks.getEvent',
		method: 'GET',
		path: '/webhooks/{webhook_id}/events/{event_id}',
		request: 'none',
		fields: [
			['webhook_id', 'path', 'webhook_id'],
			['event_id', 'path', 'event_id'],
		],
		input: {
			type: 'object',
			properties: {
				webhook_id: { type: 'string', description: 'The Webhook ID.' },
				event_id: { type: 'string', description: 'The Webhook Event ID.' },
			},
			required: ['event_id', 'webhook_id'],
		},
		output: { $ref: 'GetWebhookEventResponse' },
	}),
	'webhooks.list': () => ({
		id: 'webhooks.list',
		method: 'GET',
		path: '/webhooks',
		request: 'none',
		fields: [
			['limit', 'query', 'limit'],
			['after', 'query', 'after'],
			['before', 'query', 'before'],
		],
		input: {
			type: 'object',
			properties: {
				limit: {
					type: 'integer',
					description: 'Maximum number of webhooks to return.',
				},
				after: {
					type: 'string',
					description:
						"Pagination cursor to fetch results after this webhook ID. Cannot be used with 'before'.",
				},
				before: {
					type: 'string',
					description:
						"Pagination cursor to fetch results before this webhook ID. Cannot be used with 'after'.",
				},
			},
			required: [],
		},
		output: { $ref: 'ListWebhooksResponse' },
	}),
	'webhooks.listEventAttempts': () => ({
		id: 'webhooks.listEventAttempts',
		method: 'GET',
		path: '/webhooks/{webhook_id}/events/{event_id}/attempts',
		request: 'none',
		fields: [
			['webhook_id', 'path', 'webhook_id'],
			['event_id', 'path', 'event_id'],
			['limit', 'query', 'limit'],
			['after', 'query', 'after'],
		],
		input: {
			type: 'object',
			properties: {
				webhook_id: { type: 'string', description: 'The Webhook ID.' },
				event_id: { type: 'string', description: 'The Webhook Event ID.' },
				limit: {
					minimum: 1,
					maximum: 100,
					type: 'integer',
					description: 'Number of items to return.',
				},
				after: {
					type: 'string',
					description: 'Return items after this cursor.',
				},
			},
			required: ['event_id', 'webhook_id'],
		},
		output: { $ref: 'ListWebhookEventAttemptsResponse' },
	}),
	'webhooks.listEvents': () => ({
		id: 'webhooks.listEvents',
		method: 'GET',
		path: '/webhooks/{webhook_id}/events',
		request: 'none',
		fields: [
			['webhook_id', 'path', 'webhook_id'],
			['limit', 'query', 'limit'],
			['after', 'query', 'after'],
		],
		input: {
			type: 'object',
			properties: {
				webhook_id: { type: 'string', description: 'The Webhook ID.' },
				limit: {
					minimum: 1,
					maximum: 100,
					type: 'integer',
					description: 'Number of items to return.',
				},
				after: {
					type: 'string',
					description: 'Return items after this cursor.',
				},
			},
			required: ['webhook_id'],
		},
		output: { $ref: 'ListWebhookEventsResponse' },
	}),
	'webhooks.replayEvent': () => ({
		id: 'webhooks.replayEvent',
		method: 'POST',
		path: '/webhooks/{webhook_id}/events/{event_id}/replay',
		request: 'none',
		fields: [
			['webhook_id', 'path', 'webhook_id'],
			['event_id', 'path', 'event_id'],
		],
		input: {
			type: 'object',
			properties: {
				webhook_id: { type: 'string', description: 'The Webhook ID.' },
				event_id: { type: 'string', description: 'The Webhook Event ID.' },
			},
			required: ['event_id', 'webhook_id'],
		},
		output: { $ref: 'ReplayWebhookEventResponse' },
	}),
	'webhooks.rotateSigningSecret': () => ({
		id: 'webhooks.rotateSigningSecret',
		method: 'POST',
		path: '/webhooks/{webhook_id}/signing-secret/rotate',
		request: 'none',
		fields: [['webhook_id', 'path', 'webhook_id']],
		input: {
			type: 'object',
			properties: {
				webhook_id: { type: 'string', description: 'The Webhook ID.' },
			},
			required: ['webhook_id'],
		},
		output: { $ref: 'RotateWebhookSigningSecretResponse' },
	}),
	'webhooks.update': () => ({
		id: 'webhooks.update',
		method: 'PATCH',
		path: '/webhooks/{webhook_id}',
		request: 'json',
		fields: [
			['webhook_id', 'path', 'webhook_id'],
			['endpoint', 'body', 'endpoint'],
			['events', 'body', 'events'],
			['status', 'body', 'status'],
		],
		input: {
			type: 'object',
			properties: {
				webhook_id: { type: 'string', description: 'The Webhook ID.' },
				endpoint: {
					description: 'The URL where webhook events will be sent.',
					type: 'string',
				},
				events: {
					description: 'Array of event types to subscribe to.',
					minItems: 1,
					type: 'array',
					items: { type: 'string' },
				},
				status: {
					description: 'The status of the webhook.',
					enum: ['enabled', 'disabled'],
					type: 'string',
				},
			},
			required: ['webhook_id'],
		},
		output: { $ref: 'UpdateWebhookResponse' },
	}),
};
