// Generated from AgentMail's OpenAPI 1.0.0 (docs.agentmail.to/openapi.json). Run the AgentMail generator (corsair-brain kits/plugin-gen/agentmail) to update.
// Entries are OpenApiSchema values; manifest.ts reads them.
export const definitionData1: Record<string, () => unknown> = {
	metrics_UsageType: () => ({
		description:
			'Type of usage metric. Inbox-scoped queries carry `storage_bytes`, `message_count`, and `thread_count`; pod-scoped queries add `inbox_count` and `domain_count`; organization-scoped queries add `pod_count`.',
		enum: [
			'storage_bytes',
			'message_count',
			'thread_count',
			'inbox_count',
			'pod_count',
			'domain_count',
		],
		type: 'string',
	}),
	metrics_UsageTypes: () => ({
		description:
			'List of usage metric types to query. Omit to query every type valid for the scope.',
		type: 'array',
		items: { $ref: 'metrics_UsageType' },
	}),
	metrics_Window: () => ({
		description:
			'How far back each point looks, as a whole number of seconds. Must be a whole multiple of `period`, at most 30 days (2592000). Defaults to 86400 (a rolling 24-hour rate).',
		type: 'integer',
	}),
	organizations_Organization: () => ({
		description: 'Organization details with usage limits and counts.',
		required: [
			'organization_id',
			'inbox_count',
			'domain_count',
			'updated_at',
			'created_at',
		],
		type: 'object',
		properties: {
			organization_id: { $ref: 'OrganizationId' },
			inbox_count: {
				description: 'Current number of inboxes.',
				type: 'integer',
			},
			domain_count: {
				description: 'Current number of domains.',
				type: 'integer',
			},
			inbox_limit: {
				description: 'Maximum number of inboxes allowed.',
				type: 'integer',
			},
			domain_limit: {
				description: 'Maximum number of domains allowed.',
				type: 'integer',
			},
			billing_id: {
				description: 'Provider-agnostic billing customer ID.',
				type: 'string',
			},
			billing_type: {
				description: 'Billing provider type (e.g. "stripe").',
				type: 'string',
			},
			billing_subscription_id: {
				description: 'Active billing subscription ID.',
				type: 'string',
			},
			authentication_id: {
				description: 'Provider-agnostic authentication ID.',
				type: 'string',
			},
			authentication_type: {
				description: 'Authentication provider type.',
				type: 'string',
			},
			suspended_at: {
				description:
					'Time at which the organization was suspended. Absent when it is not suspended. A suspended organization cannot send, but it still receives mail, its webhooks and WebSocket events still fire, and API reads keep working. See [account_suspended](https://docs.agentmail.to/errors#account_suspended).',
				type: 'string',
			},
			suspended_reason: {
				description:
					'Why the organization is suspended, in a short machine-readable form such as `message.bounced` or `message.complained`. Absent when it is not suspended. Email support@agentmail.cc to resolve a suspension.',
				type: 'string',
			},
			updated_at: {
				description: 'Time at which organization was last updated.',
				type: 'string',
			},
			created_at: {
				description: 'Time at which organization was created.',
				type: 'string',
			},
		},
	}),
	organizations_OrganizationLabs: () => ({
		description:
			'Whether the organization is in AgentMail Labs, and whether Labs is offered in this deployment.',
		required: ['enabled', 'enabled_at', 'available'],
		type: 'object',
		properties: {
			enabled: {
				description: 'Whether the organization is in AgentMail Labs.',
				type: 'boolean',
			},
			enabled_at: {
				description:
					'Time at which the organization joined Labs. `null` when it is not in Labs.',
				nullable: true,
				type: 'string',
			},
			available: {
				description:
					'Whether Labs is offered in this deployment. Labs is available in US production (`api.agentmail.to`), not yet in EU production (`api.agentmail.eu`).',
				type: 'boolean',
			},
		},
	}),
	pods_ClientId: () => ({ description: 'Client ID of pod.', type: 'string' }),
	pods_ListPodsResponse: () => ({
		required: ['count', 'pods'],
		type: 'object',
		properties: {
			count: { $ref: 'Count' },
			limit: { $ref: 'Limit' },
			next_page_token: { $ref: 'PageToken' },
			pods: { type: 'array', items: { $ref: 'pods_Pod' } },
		},
	}),
	pods_Name: () => ({ description: 'Name of pod.', type: 'string' }),
	pods_Pod: () => ({
		required: ['pod_id', 'name', 'updated_at', 'created_at'],
		type: 'object',
		properties: {
			pod_id: { $ref: 'pods_PodId' },
			name: { $ref: 'pods_Name' },
			updated_at: {
				description: 'Time at which pod was last updated.',
				type: 'string',
			},
			created_at: {
				description: 'Time at which pod was created.',
				type: 'string',
			},
			client_id: { $ref: 'pods_ClientId' },
		},
	}),
	pods_PodId: () => ({ description: 'ID of pod.', type: 'string' }),
	smartLabels_InheritedSmartLabel: () => ({
		required: ['name', 'description', 'threshold', 'scope', 'overridden'],
		type: 'object',
		properties: {
			name: { $ref: 'smartLabels_SmartLabelName' },
			description: {
				description:
					'The yes/no question asked about each email this level receives, in plain language, for example "Is this an invoice or a receipt?". 1 to 1000 characters.',
				type: 'string',
			},
			threshold: {
				description:
					'How sure the answer must be to add the label: a match is a score at or over this value. Greater than 0 and less than 1. Defaults to 0.7 when left out.',
				type: 'number',
			},
			scope: {
				description: 'The level that defines this smart label.',
				$ref: 'smartLabels_SmartLabelScope',
			},
			overridden: {
				description:
					'`true` when a narrower level (this one, or the pod between it and the organization) defines the same name, so that definition is used instead of this one.',
				type: 'boolean',
			},
		},
	}),
	smartLabels_SmartLabel: () => ({
		required: ['name', 'description', 'threshold'],
		type: 'object',
		properties: {
			name: { $ref: 'smartLabels_SmartLabelName' },
			description: {
				description:
					'The yes/no question asked about each email this level receives, in plain language, for example "Is this an invoice or a receipt?". 1 to 1000 characters.',
				type: 'string',
			},
			threshold: {
				description:
					'How sure the answer must be to add the label: a match is a score at or over this value. Greater than 0 and less than 1. Defaults to 0.7 when left out.',
				type: 'number',
			},
		},
	}),
	smartLabels_SmartLabelInput: () => ({
		required: ['name', 'description'],
		type: 'object',
		properties: {
			name: { $ref: 'smartLabels_SmartLabelName' },
			description: {
				description:
					'The yes/no question asked about each email this level receives, in plain language, for example "Is this an invoice or a receipt?". 1 to 1000 characters.',
				type: 'string',
			},
			threshold: {
				description:
					'How sure the answer must be to add the label: a match is a score at or over this value. Greater than 0 and less than 1. Defaults to 0.7.',
				type: 'number',
			},
		},
	}),
	smartLabels_SmartLabelName: () => ({
		description:
			"The label a match adds to the message, which is also the smart label's name. Follows the label rules: stored trimmed and lowercased, at most 256 characters. It can't be a system label such as `received` or `sent`, a label that hides mail (`spam`, `blocked`, `unauthenticated`, `trash`), or `unread`.",
		type: 'string',
	}),
	smartLabels_SmartLabelScope: () => ({
		required: ['type', 'id'],
		type: 'object',
		properties: {
			type: { $ref: 'smartLabels_SmartLabelScopeType' },
			id: {
				description: "ID of the organization or pod, or the inbox's address.",
				type: 'string',
			},
		},
	}),
	smartLabels_SmartLabelScopeType: () => ({
		description: 'The level a set of smart labels belongs to.',
		enum: ['organization', 'pod', 'inbox'],
		type: 'string',
	}),
	smartLabels_SmartLabelScore: () => ({
		required: ['smart_label', 'scope', 'score', 'threshold'],
		type: 'object',
		properties: {
			smart_label: { description: 'Name of the smart label.', type: 'string' },
			scope: {
				description:
					'The level whose definition was asked, the narrowest level that defines the name.',
				$ref: 'smartLabels_SmartLabelScopeType',
			},
			score: {
				description:
					'How likely the answer to the question is yes, from 0 to 1.',
				type: 'number',
			},
			threshold: {
				description:
					"The smart label's threshold when it was asked. The label was added when `score` is at or over it.",
				type: 'number',
			},
		},
	}),
	smartLabels_SmartLabels: () => ({
		required: ['scope', 'smart_labels'],
		type: 'object',
		properties: {
			scope: {
				description: 'The level these smart labels belong to.',
				$ref: 'smartLabels_SmartLabelScope',
			},
			smart_labels: {
				description:
					'The smart labels this level defines. Empty when it defines none.',
				type: 'array',
				items: { $ref: 'smartLabels_SmartLabel' },
			},
			inherited: {
				description:
					'On Get Smart Labels for a pod or an inbox only: the smart labels it inherits from the levels above, narrowest level first.',
				type: 'array',
				items: { $ref: 'smartLabels_InheritedSmartLabel' },
			},
			created_at: {
				description:
					"On Get only: time at which this level's smart labels were first saved. Absent when it has never saved any.",
				type: 'string',
			},
			updated_at: {
				description:
					"On Get and Update: time at which this level's smart labels were last saved. Absent on Get when it has never saved any.",
				type: 'string',
			},
		},
	}),
	threads_ListThreadsResponse: () => ({
		required: ['count', 'threads'],
		type: 'object',
		properties: {
			count: { $ref: 'Count' },
			limit: { $ref: 'Limit' },
			next_page_token: { $ref: 'PageToken' },
			threads: {
				description: 'Ordered by `timestamp` descending.',
				type: 'array',
				items: { $ref: 'threads_ThreadItem' },
			},
		},
	}),
	threads_SearchThreadHighlights: () => ({
		description:
			'Matched fragments per field on a thread search result, with matched terms wrapped in `**`. A field key is present only when the query matched that field, so the present keys also tell you which fields produced the hit.',
		type: 'object',
		properties: {
			from: {
				description: 'Matched fragments from a sender address in the thread.',
				type: 'array',
				items: { type: 'string' },
			},
			recipients: {
				description:
					'Matched fragments from a recipient address in the thread (to, cc, or bcc).',
				type: 'array',
				items: { type: 'string' },
			},
			subject: {
				description: 'Matched fragments from the subject.',
				type: 'array',
				items: { type: 'string' },
			},
			text: {
				description: 'Matched fragments from a message body in the thread.',
				type: 'array',
				items: { type: 'string' },
			},
		},
	}),
	threads_SearchThreadItem: () => ({
		required: [
			'inbox_id',
			'thread_id',
			'labels',
			'timestamp',
			'senders',
			'recipients',
			'last_message_id',
			'message_count',
			'size',
			'updated_at',
			'created_at',
		],
		type: 'object',
		properties: {
			inbox_id: { $ref: 'inboxes_InboxId' },
			thread_id: { $ref: 'threads_ThreadId' },
			labels: { $ref: 'threads_ThreadLabels' },
			smart_labels: { $ref: 'threads_ThreadSmartLabels' },
			timestamp: { $ref: 'threads_ThreadTimestamp' },
			received_timestamp: { $ref: 'threads_ThreadReceivedTimestamp' },
			sent_timestamp: { $ref: 'threads_ThreadSentTimestamp' },
			senders: { $ref: 'threads_ThreadSenders' },
			recipients: { $ref: 'threads_ThreadRecipients' },
			subject: { $ref: 'threads_ThreadSubject' },
			preview: { $ref: 'threads_ThreadPreview' },
			attachments: { $ref: 'threads_ThreadAttachments' },
			last_message_id: { $ref: 'threads_ThreadLastMessageId' },
			message_count: { $ref: 'threads_ThreadMessageCount' },
			size: { $ref: 'threads_ThreadSize' },
			updated_at: { $ref: 'threads_ThreadUpdatedAt' },
			created_at: { $ref: 'threads_ThreadCreatedAt' },
			highlights: {
				description:
					'Matched fragments per field. Present only when the query matched an indexed field.',
				$ref: 'threads_SearchThreadHighlights',
			},
		},
	}),
	threads_SearchThreadsResponse: () => ({
		required: ['count', 'threads'],
		type: 'object',
		properties: {
			count: { $ref: 'Count' },
			limit: { $ref: 'Limit' },
			next_page_token: { $ref: 'PageToken' },
			threads: {
				description: 'Ordered by relevance, best match first.',
				type: 'array',
				items: { $ref: 'threads_SearchThreadItem' },
			},
		},
	}),
	threads_Thread: () => ({
		required: [
			'inbox_id',
			'thread_id',
			'labels',
			'timestamp',
			'senders',
			'recipients',
			'last_message_id',
			'message_count',
			'size',
			'updated_at',
			'created_at',
			'count',
			'messages',
		],
		type: 'object',
		properties: {
			inbox_id: { $ref: 'inboxes_InboxId' },
			thread_id: { $ref: 'threads_ThreadId' },
			labels: { $ref: 'threads_ThreadLabels' },
			smart_labels: { $ref: 'threads_ThreadSmartLabels' },
			timestamp: { $ref: 'threads_ThreadTimestamp' },
			received_timestamp: { $ref: 'threads_ThreadReceivedTimestamp' },
			sent_timestamp: { $ref: 'threads_ThreadSentTimestamp' },
			senders: { $ref: 'threads_ThreadSenders' },
			recipients: { $ref: 'threads_ThreadRecipients' },
			subject: { $ref: 'threads_ThreadSubject' },
			preview: { $ref: 'threads_ThreadPreview' },
			attachments: { $ref: 'threads_ThreadAttachments' },
			last_message_id: { $ref: 'threads_ThreadLastMessageId' },
			message_count: { $ref: 'threads_ThreadMessageCount' },
			size: { $ref: 'threads_ThreadSize' },
			updated_at: { $ref: 'threads_ThreadUpdatedAt' },
			created_at: { $ref: 'threads_ThreadCreatedAt' },
			count: {
				description: 'Number of messages in this response page.',
				$ref: 'Count',
			},
			limit: {
				description: 'Maximum number of messages requested for this page.',
				$ref: 'Limit',
			},
			next_page_token: {
				description:
					'Token for the next, older page of messages. Omitted when this page completes the thread.',
				$ref: 'PageToken',
			},
			messages: {
				description:
					'Messages in this page, ordered by `timestamp` ascending. The first page contains the newest messages; follow `next_page_token` to retrieve older pages.',
				type: 'array',
				items: { $ref: 'messages_Message' },
			},
		},
	}),
	threads_ThreadAttachments: () => ({
		description: 'Attachments in thread.',
		type: 'array',
		items: { $ref: 'attachments_Attachment' },
	}),
	threads_ThreadCreatedAt: () => ({
		description: 'Time at which thread was created.',
		type: 'string',
	}),
	threads_ThreadId: () => ({ description: 'ID of thread.', type: 'string' }),
	threads_ThreadItem: () => ({
		required: [
			'inbox_id',
			'thread_id',
			'labels',
			'timestamp',
			'senders',
			'recipients',
			'last_message_id',
			'message_count',
			'size',
			'updated_at',
			'created_at',
		],
		type: 'object',
		properties: {
			inbox_id: { $ref: 'inboxes_InboxId' },
			thread_id: { $ref: 'threads_ThreadId' },
			labels: { $ref: 'threads_ThreadLabels' },
			smart_labels: { $ref: 'threads_ThreadSmartLabels' },
			timestamp: { $ref: 'threads_ThreadTimestamp' },
			received_timestamp: { $ref: 'threads_ThreadReceivedTimestamp' },
			sent_timestamp: { $ref: 'threads_ThreadSentTimestamp' },
			senders: { $ref: 'threads_ThreadSenders' },
			recipients: { $ref: 'threads_ThreadRecipients' },
			subject: { $ref: 'threads_ThreadSubject' },
			preview: { $ref: 'threads_ThreadPreview' },
			attachments: { $ref: 'threads_ThreadAttachments' },
			last_message_id: { $ref: 'threads_ThreadLastMessageId' },
			message_count: { $ref: 'threads_ThreadMessageCount' },
			size: { $ref: 'threads_ThreadSize' },
			updated_at: { $ref: 'threads_ThreadUpdatedAt' },
			created_at: { $ref: 'threads_ThreadCreatedAt' },
		},
	}),
	threads_ThreadLabels: () => ({
		description: 'Labels of thread.',
		type: 'array',
		items: { type: 'string' },
	}),
	threads_ThreadLastMessageId: () => ({
		description: 'ID of last message in thread.',
		type: 'string',
	}),
	threads_ThreadMessageCount: () => ({
		description: 'Number of messages in thread.',
		type: 'integer',
	}),
	threads_ThreadPreview: () => ({
		description: 'Text preview of last message in thread.',
		type: 'string',
	}),
	threads_ThreadReceivedTimestamp: () => ({
		description: 'Timestamp of last received message.',
		type: 'string',
	}),
	threads_ThreadRecipients: () => ({
		description:
			'Recipients in thread. In format `username@domain.com` or `Display Name <username@domain.com>`.',
		type: 'array',
		items: { type: 'string' },
	}),
	threads_ThreadSenders: () => ({
		description:
			'Senders in thread. In format `username@domain.com` or `Display Name <username@domain.com>`.',
		type: 'array',
		items: { type: 'string' },
	}),
	threads_ThreadSentTimestamp: () => ({
		description: 'Timestamp of last sent message.',
		type: 'string',
	}),
	threads_ThreadSize: () => ({
		description: 'Size of thread in bytes.',
		type: 'integer',
	}),
	threads_ThreadSmartLabels: () => ({
		description:
			"Which of `labels` a smart label matched on one of the thread's messages. A label here may also have been set by hand. Always a subset of `labels`: a label removed from the thread leaves this list too. Empty when no smart label matched. Absent on threads last written before smart labels recorded this, where it is unknown. See [Smart labels](https://docs.agentmail.to/smart-labels).",
		type: 'array',
		items: { type: 'string' },
	}),
	threads_ThreadSubject: () => ({
		description: 'Subject of thread.',
		type: 'string',
	}),
	threads_ThreadTimestamp: () => ({
		description: 'Timestamp of last sent or received message.',
		type: 'string',
	}),
	threads_ThreadUpdatedAt: () => ({
		description: 'Time at which thread was last updated.',
		type: 'string',
	}),
	threads_UpdateThreadResponse: () => ({
		required: ['thread_id', 'labels'],
		type: 'object',
		properties: {
			thread_id: { $ref: 'threads_ThreadId' },
			labels: { $ref: 'threads_ThreadLabels' },
		},
	}),
	webhooks_ClientId: () => ({
		description: 'Client ID of webhook.',
		type: 'string',
	}),
	webhooks_CreateWebhookEventTypes: () => ({
		description:
			'Full list of event types this webhook should receive. Required: omitting it or sending an empty array returns a `400`, and there is no "all events" default. Send every type you want in this array (not incremental). See [Webhooks overview](https://docs.agentmail.to/webhooks-overview) for spam, blocked, and unauthenticated events and required permissions.',
		$ref: 'events_EventTypes',
	}),
	webhooks_ListWebhooksResponse: () => ({
		required: ['count', 'webhooks'],
		type: 'object',
		properties: {
			count: { $ref: 'Count' },
			limit: { $ref: 'Limit' },
			next_page_token: { $ref: 'PageToken' },
			webhooks: {
				description: 'Ordered by `created_at` descending.',
				type: 'array',
				items: { $ref: 'webhooks_WebhookItem' },
			},
		},
	}),
	webhooks_UpdateWebhookEventTypes: () => ({
		description:
			'When you send a non-empty list, it replaces the webhook\'s subscribed event types in full (the same "set the list" behavior as create). It is not a merge or diff: include every event type you want after the update. Sending a one-element array means the webhook will only receive that one type afterward. Omit this field to leave event types unchanged. An empty array is rejected with a `400`: a webhook always has at least one event type.',
		$ref: 'events_EventTypes',
	}),
	webhooks_Url: () => ({
		description: 'URL of webhook endpoint.',
		type: 'string',
	}),
	webhooks_Webhook: () => ({
		required: [
			'webhook_id',
			'url',
			'enabled',
			'updated_at',
			'created_at',
			'secret',
		],
		type: 'object',
		properties: {
			webhook_id: { $ref: 'webhooks_WebhookId' },
			description: { $ref: 'webhooks_WebhookDescription' },
			url: { $ref: 'webhooks_Url' },
			event_types: { $ref: 'events_EventTypes' },
			pod_ids: { $ref: 'events_PodIds' },
			inbox_ids: { $ref: 'events_InboxIds' },
			pod_id: {
				description:
					'ID of the pod the webhook belongs to: the pod it was created in, or the pod of the inbox it belongs to. Absent for an organization webhook and on some inbox webhooks. This is not the list of pods it receives events for; see `pod_ids`.',
				type: 'string',
			},
			inbox_id: {
				description:
					'ID of the inbox the webhook belongs to, if it was created for an inbox. This is not the list of inboxes it receives events for; see `inbox_ids`.',
				type: 'string',
			},
			enabled: {
				description:
					'Whether the webhook is enabled. It becomes false when you disable it, and also when deliveries to the URL have failed for 5 days, in which case AgentMail sends no notification. Re-enable it with update and `enabled` set to true.',
				type: 'boolean',
			},
			updated_at: {
				description: 'Time at which webhook was last updated.',
				type: 'string',
			},
			created_at: {
				description: 'Time at which webhook was created.',
				type: 'string',
			},
			client_id: { $ref: 'webhooks_ClientId' },
			secret: {
				description: 'Secret for webhook signature verification.',
				type: 'string',
			},
		},
	}),
	webhooks_WebhookDescription: () => ({
		description: 'Description of the webhook, up to 256 characters.',
		type: 'string',
	}),
	webhooks_WebhookHeaderNamesResponse: () => ({
		required: ['header_names'],
		type: 'object',
		properties: {
			header_names: {
				description:
					'Names of the custom delivery headers configured for this webhook. Header values are never returned.',
				type: 'array',
				items: { type: 'string' },
			},
		},
	}),
	webhooks_WebhookHeaders: () => ({
		description:
			'Custom HTTP headers to include with every delivery to this webhook. Header values are write-only: AgentMail never returns them from webhook read endpoints. The map must contain at least one entry when provided, and every name and value must be a valid HTTP header.',
		additionalProperties: { type: 'string' },
		type: 'object',
	}),
	webhooks_WebhookId: () => ({ description: 'ID of webhook.', type: 'string' }),
	webhooks_WebhookItem: () => ({
		required: ['webhook_id', 'url', 'enabled', 'updated_at', 'created_at'],
		type: 'object',
		properties: {
			webhook_id: { $ref: 'webhooks_WebhookId' },
			description: { $ref: 'webhooks_WebhookDescription' },
			url: { $ref: 'webhooks_Url' },
			event_types: { $ref: 'events_EventTypes' },
			pod_ids: { $ref: 'events_PodIds' },
			inbox_ids: { $ref: 'events_InboxIds' },
			pod_id: {
				description:
					'ID of the pod the webhook belongs to: the pod it was created in, or the pod of the inbox it belongs to. Absent for an organization webhook and on some inbox webhooks. This is not the list of pods it receives events for; see `pod_ids`.',
				type: 'string',
			},
			inbox_id: {
				description:
					'ID of the inbox the webhook belongs to, if it was created for an inbox. This is not the list of inboxes it receives events for; see `inbox_ids`.',
				type: 'string',
			},
			enabled: {
				description:
					'Whether the webhook is enabled. It becomes false when you disable it, and also when deliveries to the URL have failed for 5 days, in which case AgentMail sends no notification. Re-enable it with update and `enabled` set to true.',
				type: 'boolean',
			},
			updated_at: {
				description: 'Time at which webhook was last updated.',
				type: 'string',
			},
			created_at: {
				description: 'Time at which webhook was created.',
				type: 'string',
			},
			client_id: { $ref: 'webhooks_ClientId' },
		},
	}),
	webhooks_polling_CreatePollingWebhookResponse: () => ({
		description: 'The subscription plus the one-time `token` that reads it.',
		required: [
			'webhook_id',
			'client_id',
			'event_types',
			'enabled',
			'updated_at',
			'created_at',
			'token',
		],
		type: 'object',
		properties: {
			webhook_id: { $ref: 'webhooks_WebhookId' },
			client_id: { $ref: 'webhooks_polling_PollingClientId' },
			event_types: { $ref: 'events_EventTypes' },
			pod_ids: { $ref: 'events_PodIds' },
			inbox_ids: { $ref: 'events_InboxIds' },
			pod_id: {
				description:
					'ID of the pod the subscription belongs to: the pod it was created in, or the pod of the inbox it belongs to. Absent for an organization subscription. This is not the list of pods it receives events for; see `pod_ids`.',
				type: 'string',
			},
			inbox_id: {
				description:
					'ID of the inbox the subscription belongs to, if it was created for an inbox. This is not the list of inboxes it receives events for; see `inbox_ids`.',
				type: 'string',
			},
			enabled: {
				description:
					'Whether the subscription hands out events. A disabled one keeps the events that arrive and has no working token until it is enabled again; see Update Polling Webhook.',
				type: 'boolean',
			},
			updated_at: {
				description: 'Time at which the subscription was last updated.',
				type: 'string',
			},
			created_at: {
				description: 'Time at which the subscription was created.',
				type: 'string',
			},
			token: { $ref: 'webhooks_polling_PollingToken' },
		},
	}),
	webhooks_polling_ListPollingWebhooksResponse: () => ({
		required: ['count', 'polling_webhooks'],
		type: 'object',
		properties: {
			count: { $ref: 'Count' },
			limit: { $ref: 'Limit' },
			next_page_token: { $ref: 'PageToken' },
			polling_webhooks: {
				description:
					'Ordered by `created_at` descending. Lists the subscriptions created through this route (organization, pod, or inbox); subscriptions created through a pod or inbox route are listed through that route.',
				type: 'array',
				items: { $ref: 'webhooks_polling_PollingWebhook' },
			},
		},
	}),
	webhooks_polling_PollingClientId: () => ({
		description:
			'Required. Idempotency key of the subscription: creating again with the same `client_id` through the same route returns the existing subscription with a fresh token instead of a second subscription, so a restarted agent resumes where it left off. Also accepted in place of `webhook_id` on get, update and delete.',
		$ref: 'webhooks_ClientId',
	}),
	webhooks_polling_PollingToken: () => ({
		description:
			"Credential for reading this subscription's events. Hand it to the Svix AutoConfig consumer (`AutoConfigConsumer` in the `svix` package for TypeScript and Python): `receive` returns the events queued since your last commit, `commit` marks them as processed. Returned by create only and never readable afterward. Create again with the same `client_id` to get a new token; the previous one stops working immediately. Disabling the polling webhook also stops the current token.",
		type: 'string',
	}),
	webhooks_polling_PollingWebhook: () => ({
		description:
			'A subscription the agent polls for events instead of receiving them at a URL. Same event types, channels (pods and inboxes) and permissions as a webhook; no public endpoint is needed.',
		required: [
			'webhook_id',
			'client_id',
			'event_types',
			'enabled',
			'updated_at',
			'created_at',
		],
		type: 'object',
		properties: {
			webhook_id: { $ref: 'webhooks_WebhookId' },
			client_id: { $ref: 'webhooks_polling_PollingClientId' },
			event_types: { $ref: 'events_EventTypes' },
			pod_ids: { $ref: 'events_PodIds' },
			inbox_ids: { $ref: 'events_InboxIds' },
			pod_id: {
				description:
					'ID of the pod the subscription belongs to: the pod it was created in, or the pod of the inbox it belongs to. Absent for an organization subscription. This is not the list of pods it receives events for; see `pod_ids`.',
				type: 'string',
			},
			inbox_id: {
				description:
					'ID of the inbox the subscription belongs to, if it was created for an inbox. This is not the list of inboxes it receives events for; see `inbox_ids`.',
				type: 'string',
			},
			enabled: {
				description:
					'Whether the subscription hands out events. A disabled one keeps the events that arrive and has no working token until it is enabled again; see Update Polling Webhook.',
				type: 'boolean',
			},
			updated_at: {
				description: 'Time at which the subscription was last updated.',
				type: 'string',
			},
			created_at: {
				description: 'Time at which the subscription was created.',
				type: 'string',
			},
		},
	}),
};
