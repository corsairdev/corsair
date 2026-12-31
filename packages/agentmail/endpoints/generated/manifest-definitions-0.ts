// Generated from AgentMail's OpenAPI 1.0.0 (docs.agentmail.to/openapi.json). Run the AgentMail generator (corsair-brain kits/plugin-gen/agentmail) to update.
// Entries are OpenApiSchema values; manifest.ts reads them.
export const definitionData0: Record<string, () => unknown> = {
	After: () => ({
		description: 'Timestamp after which to filter by.',
		type: 'string',
	}),
	Ascending: () => ({
		description: 'Sort in ascending temporal order.',
		type: 'boolean',
	}),
	Before: () => ({
		description: 'Timestamp before which to filter by.',
		type: 'string',
	}),
	Count: () => ({ description: 'Number of items returned.', type: 'integer' }),
	ErrorMessage: () => ({ description: 'Error message.', type: 'string' }),
	ErrorName: () => ({ description: 'Name of error.', type: 'string' }),
	IncludeBlocked: () => ({
		description: 'Include blocked in results.',
		type: 'boolean',
	}),
	IncludeSpam: () => ({
		description: 'Include spam in results.',
		type: 'boolean',
	}),
	IncludeTrash: () => ({
		description: 'Include trash in results.',
		type: 'boolean',
	}),
	IncludeUnauthenticated: () => ({
		description: 'Include unauthenticated in results.',
		type: 'boolean',
	}),
	Labels: () => ({
		description: 'Labels to filter by.',
		type: 'array',
		items: { type: 'string' },
	}),
	Limit: () => ({
		description: 'Limit of number of items returned.',
		type: 'integer',
	}),
	OrganizationId: () => ({
		description: 'ID of organization.',
		type: 'string',
	}),
	PageToken: () => ({
		description: 'Page token for pagination.',
		type: 'string',
	}),
	Query: () => ({
		description:
			'Full-text search query. Matched against the sender, recipients, and subject (substring) and the message body (tokenized full text).',
		type: 'string',
	}),
	accounts_Account: () => ({
		description: 'One inbox signed in at one app.',
		required: [
			'account_id',
			'app_id',
			'inbox_id',
			'pod_id',
			'organization_id',
			'first_signed_in_at',
			'last_signed_in_at',
			'sign_in_count',
		],
		type: 'object',
		properties: {
			account_id: { $ref: 'accounts_AccountId' },
			app_id: { $ref: 'apps_AppId' },
			app_name: { description: 'Display name of app.', type: 'string' },
			inbox_id: { $ref: 'inboxes_InboxId' },
			pod_id: { $ref: 'pods_PodId' },
			organization_id: { $ref: 'OrganizationId' },
			first_signed_in_at: {
				description: 'Time of first sign-in at app.',
				type: 'string',
			},
			last_signed_in_at: {
				description: 'Time of most recent sign-in at app.',
				type: 'string',
			},
			sign_in_count: {
				description: 'Number of sign-ins at app.',
				type: 'integer',
			},
			status: {
				description:
					'Present only while the account is disabled. Absent means the inbox may sign in.',
				$ref: 'accounts_AccountStatus',
			},
			disabled_at: {
				description:
					'Time at which the account was disabled. Present only while `status` is `disabled`.',
				type: 'string',
			},
		},
	}),
	accounts_AccountId: () => ({ description: 'ID of account.', type: 'string' }),
	accounts_AccountStatus: () => ({
		description:
			'`disabled` refuses every new sign-in for the account until it is re-enabled. Access tokens already issued are not revoked.',
		enum: ['disabled'],
		type: 'string',
	}),
	accounts_ListAccountsResponse: () => ({
		required: ['count', 'limit', 'accounts'],
		type: 'object',
		properties: {
			count: { $ref: 'Count' },
			limit: { $ref: 'Limit' },
			next_page_token: { $ref: 'PageToken' },
			accounts: { type: 'array', items: { $ref: 'accounts_Account' } },
		},
	}),
	accounts_UpdateAccountStatus: () => ({
		description:
			'Status to set. `disabled` stops the inbox from signing in at the app; `enabled` re-enables it. An enabled account reads back with no `status`.',
		enum: ['enabled', 'disabled'],
		type: 'string',
	}),
	addresses_AddressAvailability: () => ({
		required: ['available', 'suggestions'],
		type: 'object',
		properties: {
			available: {
				description:
					'Whether the address is available to claim at the time of the check.',
				type: 'boolean',
			},
			suggestions: {
				description:
					'Up to three alternative usernames on the same domain. Empty if available or no alternatives were found.',
				type: 'array',
				items: { type: 'string' },
			},
		},
	}),
	agentArmor_AgentArmorCompletedEventResult: () => ({
		description:
			'The result in a `message.security.completed` or `message.security.review` event, which is always `complete`.',
		required: ['verdict', 'reason', 'model', 'completed_at', 'status'],
		type: 'object',
		properties: {
			verdict: { $ref: 'agentArmor_AgentArmorVerdict' },
			reason: {
				description: 'A short explanation of the verdict.',
				type: 'string',
			},
			model: {
				description:
					'Identifies the Agent Armor release that produced the verdict. Opaque; it changes when Agent Armor is updated.',
				type: 'string',
			},
			completed_at: { description: 'When the scan finished.', type: 'string' },
			manual_override: {
				description:
					'Present on a `review` held in hold mode that someone released.',
				$ref: 'agentArmor_AgentArmorManualOverride',
			},
			status: { enum: ['complete'], type: 'string' },
		},
	}),
	agentArmor_AgentArmorFeedback: () => ({
		required: [
			'feedback_id',
			'feedback',
			'actor',
			'original_verdict',
			'model',
			'created_at',
		],
		type: 'object',
		properties: {
			feedback_id: { description: 'ID of the feedback.', type: 'string' },
			feedback: { $ref: 'agentArmor_AgentArmorFeedbackValue' },
			notes: { type: 'string' },
			actor: { $ref: 'agentArmor_AgentArmorFeedbackActor' },
			original_verdict: {
				description: 'The verdict the feedback is about.',
				$ref: 'agentArmor_AgentArmorVerdict',
			},
			model: {
				description: 'The Agent Armor release that produced that verdict.',
				type: 'string',
			},
			created_at: {
				description: 'When the feedback was recorded.',
				type: 'string',
			},
		},
	}),
	agentArmor_AgentArmorFeedbackActor: () => ({
		description: 'Who sent the feedback.',
		oneOf: [
			{
				required: ['kind', 'api_key_id'],
				type: 'object',
				properties: {
					kind: {
						description: 'Discriminator value: api_key',
						enum: ['api_key'],
						type: 'string',
					},
					api_key_id: {
						description: 'The API key that sent it.',
						type: 'string',
					},
				},
			},
			{
				required: ['kind'],
				type: 'object',
				properties: {
					kind: {
						description: 'Discriminator value: console',
						enum: ['console'],
						type: 'string',
					},
				},
			},
		],
	}),
	agentArmor_AgentArmorFeedbackValue: () => ({
		description: 'Your assessment of a completed verdict.',
		enum: [
			'correct_review',
			'incorrect_review',
			'missed_threat',
			'legitimate_agent_instruction',
			'spam_or_phishing',
		],
		type: 'string',
	}),
	agentArmor_AgentArmorManualOverride: () => ({
		description:
			'The record of a release of a message Agent Armor held for review.',
		required: [
			'override_id',
			'actor',
			'reason',
			'original_verdict',
			'released_at',
		],
		type: 'object',
		properties: {
			override_id: {
				description:
					'ID of the release, and the `event_id` of its `message.security.override` event.',
				type: 'string',
			},
			actor: { $ref: 'agentArmor_AgentArmorReleaseActor' },
			reason: {
				description: 'Why it was released, as given by whoever released it.',
				type: 'string',
			},
			original_verdict: {
				description: 'The verdict that held the message.',
				enum: ['review'],
				type: 'string',
			},
			released_at: { description: 'When it was released.', type: 'string' },
		},
	}),
	agentArmor_AgentArmorReleaseActor: () => ({
		description: 'Who released the message.',
		oneOf: [
			{
				required: ['kind', 'api_key_id'],
				type: 'object',
				properties: {
					kind: {
						description: 'Discriminator value: api_key',
						enum: ['api_key'],
						type: 'string',
					},
					api_key_id: {
						description: 'The API key that released it.',
						type: 'string',
					},
				},
			},
			{
				required: ['kind'],
				type: 'object',
				properties: {
					kind: {
						description: 'Discriminator value: console',
						enum: ['console'],
						type: 'string',
					},
				},
			},
		],
	}),
	agentArmor_AgentArmorResult: () => ({
		description:
			"Agent Armor's result for this message. Present only on messages received while Agent Armor was on for your organization. A scan starts `pending` and usually completes within seconds. `message.security.completed` is sent only for `complete` results, so a message still `pending` at `deadline_at` reads `unavailable` with no event.",
		oneOf: [
			{
				required: ['status', 'started_at', 'deadline_at'],
				type: 'object',
				properties: {
					status: {
						description: 'Discriminator value: pending',
						enum: ['pending'],
						type: 'string',
					},
					started_at: {
						description:
							'When the message was received. The deadline counts from here.',
						type: 'string',
					},
					deadline_at: {
						description:
							'When the scan gives up. A result still pending then reads as `unavailable` with `deadline_exceeded`.',
						type: 'string',
					},
				},
			},
			{
				required: ['status', 'verdict', 'reason', 'model', 'completed_at'],
				type: 'object',
				properties: {
					status: {
						description: 'Discriminator value: complete',
						enum: ['complete'],
						type: 'string',
					},
					verdict: { $ref: 'agentArmor_AgentArmorVerdict' },
					reason: {
						description: 'A short explanation of the verdict.',
						type: 'string',
					},
					model: {
						description:
							'Identifies the Agent Armor release that produced the verdict. Opaque; it changes when Agent Armor is updated.',
						type: 'string',
					},
					completed_at: {
						description: 'When the scan finished.',
						type: 'string',
					},
					manual_override: {
						description:
							'Present on a `review` held in hold mode that someone released.',
						$ref: 'agentArmor_AgentArmorManualOverride',
					},
				},
			},
			{
				required: ['status', 'unavailable_reason'],
				type: 'object',
				properties: {
					status: {
						description: 'Discriminator value: unavailable',
						enum: ['unavailable'],
						type: 'string',
					},
					unavailable_reason: {
						$ref: 'agentArmor_AgentArmorUnavailableReason',
					},
				},
			},
		],
	}),
	agentArmor_AgentArmorUnavailableReason: () => ({
		description: 'Why no verdict is available.',
		enum: [
			'unsupported_dsn',
			'payload_too_large',
			'no_scannable_content',
			'enqueue_failed',
			'scorer_failed',
			'contract_error',
			'deadline_exceeded',
		],
		type: 'string',
	}),
	agentArmor_AgentArmorVerdict: () => ({
		description:
			'What the scan concluded. `clear` means Agent Armor found no threat. It is advisory, not a guarantee that the message is safe. `review` means the message may try to manipulate an agent: inspect it before an agent acts on it.',
		enum: ['clear', 'review'],
		type: 'string',
	}),
	agentArmor_ReleaseAgentArmorMessageResponse: () => ({
		required: ['manual_override'],
		type: 'object',
		properties: {
			manual_override: { $ref: 'agentArmor_AgentArmorManualOverride' },
		},
	}),
	agent_AgentAttachHumanResponse: () => ({
		description: 'Response after attaching a human to an agent organization.',
		required: ['human_email', 'instructions'],
		type: 'object',
		properties: {
			human_email: {
				description: 'Email address of the attached human.',
				type: 'string',
			},
			instructions: {
				description: 'Next steps for the agent, in plain text.',
				type: 'string',
			},
		},
	}),
	agent_AgentSignupResponse: () => ({
		description: 'Response after successful agent sign-up.',
		required: ['organization_id', 'inbox_id', 'api_key'],
		type: 'object',
		properties: {
			organization_id: {
				description: 'ID of the created organization.',
				type: 'string',
			},
			inbox_id: {
				description: 'ID of the auto-created inbox.',
				type: 'string',
			},
			api_key: {
				description:
					'API key for authenticating subsequent requests. Store this securely, it cannot be retrieved again.',
				type: 'string',
			},
		},
	}),
	agent_AgentVerifyResponse: () => ({
		description: 'Response after successful agent verification.',
		required: ['verified'],
		type: 'object',
		properties: {
			verified: {
				description: 'Whether the organization was verified.',
				type: 'boolean',
			},
		},
	}),
	apiKeys_AcceptDisclosure: () => ({
		description:
			"Accept the app's disclosure on the agent's behalf, skipping the first-use disclosure page. Requires `app_share_owner` when owner scopes are involved.",
		type: 'boolean',
	}),
	apiKeys_ApiKey: () => ({
		description:
			'One credential of any family. `type` is `bearer` or `public_key`. A public key carrying `status` is a sign-in key; one without it is a registered signing key.',
		oneOf: [
			{ $ref: 'apiKeys_BearerApiKey' },
			{ $ref: 'apiKeys_PublicKeyCredential' },
		],
	}),
	apiKeys_ApiKeyClientId: () => ({
		description:
			"Caller-chosen name for a bearer key, unique within the organization (shared with public keys' `client_id`) and reusable after the key is deleted. Set only at creation. A create with a `client_id` already in use returns `409` with code `idempotency_conflict` and creates nothing: a key's secret is returned only when the key is created, so a repeated create cannot return it. Letters, digits, `-`, `.`, `_` and `~`; at most 256 characters.",
		type: 'string',
	}),
	apiKeys_ApiKeyCreator: () => ({
		description:
			'Identifies the creator of a signing key. A parent key has `api_key_id`, a browser session without a parent key has `browser_id`, and an MCP OAuth connection has `oauth_client_id`. Exactly one field is present.',
		type: 'object',
		properties: {
			api_key_id: { $ref: 'apiKeys_ApiKeyId' },
			browser_id: { type: 'string' },
			oauth_client_id: { type: 'string' },
		},
	}),
	apiKeys_ApiKeyId: () => ({ description: 'ID of api key.', type: 'string' }),
	apiKeys_ApiKeyPermissions: () => ({
		description:
			'Granular permissions for the API key. When ommitted all permissions are granted. Otherwise, only permissions set to true are granted.',
		type: 'object',
		properties: {
			inbox_read: { description: 'Read inbox details.', type: 'boolean' },
			inbox_create: { description: 'Create new inboxes.', type: 'boolean' },
			inbox_update: { description: 'Update inbox settings.', type: 'boolean' },
			inbox_delete: { description: 'Delete inboxes.', type: 'boolean' },
			message_read: {
				description: 'Read messages. Also required to read threads.',
				type: 'boolean',
			},
			message_reply: {
				description:
					'Reply and reply-all when the request is signed with a registered public key. Bearer keys reply with `message_send`.',
				type: 'boolean',
			},
			message_send: { description: 'Send messages.', type: 'boolean' },
			message_update: {
				description: 'Update message labels. Also required to update threads.',
				type: 'boolean',
			},
			message_delete: {
				description: 'Delete messages. Also required to delete threads.',
				type: 'boolean',
			},
			agent_armor_release: {
				description:
					'Release mail Agent Armor holds for review. See [Permissions](https://docs.agentmail.to/permissions#agent-armor).',
				type: 'boolean',
			},
			label_spam_read: {
				description: 'Access messages labeled spam.',
				type: 'boolean',
			},
			label_blocked_read: {
				description: 'Access messages labeled blocked.',
				type: 'boolean',
			},
			label_unauthenticated_read: {
				description: 'Access messages labeled unauthenticated.',
				type: 'boolean',
			},
			label_trash_read: {
				description: 'Access messages labeled trash.',
				type: 'boolean',
			},
			draft_read: { description: 'Read drafts.', type: 'boolean' },
			draft_create: { description: 'Create drafts.', type: 'boolean' },
			draft_update: { description: 'Update drafts.', type: 'boolean' },
			draft_delete: { description: 'Delete drafts.', type: 'boolean' },
			draft_send: { description: 'Send drafts.', type: 'boolean' },
			webhook_read: {
				description: 'Read webhook configurations.',
				type: 'boolean',
			},
			webhook_create: { description: 'Create webhooks.', type: 'boolean' },
			webhook_update: { description: 'Update webhooks.', type: 'boolean' },
			webhook_delete: { description: 'Delete webhooks.', type: 'boolean' },
			domain_read: { description: 'Read domain details.', type: 'boolean' },
			domain_create: { description: 'Create domains.', type: 'boolean' },
			domain_update: { description: 'Update domains.', type: 'boolean' },
			domain_delete: { description: 'Delete domains.', type: 'boolean' },
			list_entry_read: { description: 'Read list entries.', type: 'boolean' },
			list_entry_create: {
				description: 'Create list entries.',
				type: 'boolean',
			},
			list_entry_delete: {
				description: 'Delete list entries.',
				type: 'boolean',
			},
			metrics_read: { description: 'Read metrics.', type: 'boolean' },
			audit_log_read: {
				description: 'Reserved; not released yet.',
				type: 'boolean',
			},
			api_key_read: { description: 'Read API keys.', type: 'boolean' },
			api_key_create: { description: 'Create API keys.', type: 'boolean' },
			api_key_update: { description: 'Update API keys.', type: 'boolean' },
			api_key_delete: { description: 'Delete API keys.', type: 'boolean' },
			app_connect: {
				description:
					'Sign in to apps as an inbox: connect an app, authorize an inbox, and mint the sign-in keys. Omitted on a new bearer key means false, whatever else the key holds.',
				type: 'boolean',
			},
			app_share_owner: {
				description:
					"Share the organization owner's name and email with apps at sign-in. One permission for both values.",
				type: 'boolean',
			},
			account_update: {
				description:
					"Update accounts: disable or re-enable an inbox's sign-in at an app. Reading accounts needs only `inbox_read`.",
				type: 'boolean',
			},
			pod_read: { description: 'Read pods.', type: 'boolean' },
			pod_create: { description: 'Create pods.', type: 'boolean' },
			pod_update: { description: 'Update pods.', type: 'boolean' },
			pod_delete: { description: 'Delete pods.', type: 'boolean' },
			calendar_read: {
				description: 'Read inbox calendar settings.',
				type: 'boolean',
			},
			calendar_update: {
				description: 'Update inbox calendar settings.',
				type: 'boolean',
			},
			calendar_event_read: {
				description:
					'Read calendar events, and receive `calendar.event.*` webhook and WebSocket events.',
				type: 'boolean',
			},
			calendar_event_create: {
				description: 'Create calendar events.',
				type: 'boolean',
			},
			calendar_event_update: {
				description: 'Update calendar events and respond to invitations.',
				type: 'boolean',
			},
			calendar_event_delete: {
				description: 'Delete calendar events.',
				type: 'boolean',
			},
			file_read: {
				description: 'Reserved; not released yet.',
				type: 'boolean',
			},
			file_create: {
				description: 'Reserved; not released yet.',
				type: 'boolean',
			},
			file_update: {
				description: 'Reserved; not released yet.',
				type: 'boolean',
			},
			file_delete: {
				description: 'Reserved; not released yet.',
				type: 'boolean',
			},
			credential_read: { type: 'boolean' },
			credential_create: { type: 'boolean' },
			credential_update: { type: 'boolean' },
			credential_delete: { type: 'boolean' },
			credential_retrieve: { type: 'boolean' },
			credential_use: { type: 'boolean' },
			browser_read: { type: 'boolean' },
			browser_create: { type: 'boolean' },
			browser_update: { type: 'boolean' },
		},
	}),
	apiKeys_ApiKeyType: () => ({
		enum: ['bearer', 'public_key'],
		type: 'string',
	}),
	apiKeys_AuthToken: () => ({
		description:
			'Token identifying one pending AgentID sign-in, read from the sign-in action on exactly `https://auth.agentid.com`.',
		minLength: 22,
		maxLength: 22,
		pattern: '^[A-Za-z0-9_-]{22}$',
		type: 'string',
	}),
	apiKeys_BearerApiKey: () => ({
		description:
			'An API key presented as a bearer token in the `Authorization` header.',
		required: [
			'type',
			'api_key_id',
			'prefix',
			'name',
			'created_at',
			'updated_at',
		],
		type: 'object',
		properties: {
			type: { enum: ['bearer'], type: 'string' },
			api_key_id: { $ref: 'apiKeys_ApiKeyId' },
			client_id: { $ref: 'apiKeys_ApiKeyClientId' },
			prefix: { $ref: 'apiKeys_Prefix' },
			name: { $ref: 'apiKeys_Name' },
			pod_id: { $ref: 'apiKeys_PodScopeId' },
			inbox_id: { $ref: 'apiKeys_InboxScopeId' },
			used_at: { $ref: 'apiKeys_UsedAt' },
			permissions: { $ref: 'apiKeys_ApiKeyPermissions' },
			created_at: { $ref: 'apiKeys_CreatedAt' },
			updated_at: { $ref: 'apiKeys_UpdatedAt' },
			expires_at: { $ref: 'apiKeys_ExpiresAt' },
		},
	}),
	apiKeys_CreateApiKeyResponse: () => ({
		required: ['api_key_id', 'api_key', 'prefix', 'name', 'created_at'],
		type: 'object',
		properties: {
			api_key_id: { $ref: 'apiKeys_ApiKeyId' },
			client_id: { $ref: 'apiKeys_ApiKeyClientId' },
			api_key: { description: 'API key.', type: 'string' },
			prefix: { $ref: 'apiKeys_Prefix' },
			name: { $ref: 'apiKeys_Name' },
			pod_id: { $ref: 'apiKeys_PodScopeId' },
			inbox_id: { $ref: 'apiKeys_InboxScopeId' },
			permissions: { $ref: 'apiKeys_ApiKeyPermissions' },
			created_at: { $ref: 'apiKeys_CreatedAt' },
			expires_at: { $ref: 'apiKeys_ExpiresAt' },
		},
	}),
	apiKeys_CreateApiKeyResult: () => ({
		description:
			'The secret-bearing bearer key, or the registered public key without any secret.',
		oneOf: [
			{ $ref: 'apiKeys_CreateApiKeyResponse' },
			{ $ref: 'apiKeys_PublicKeyCredential' },
		],
	}),
	apiKeys_CreatedAt: () => ({
		description: 'Time at which api key was created.',
		type: 'string',
	}),
	apiKeys_ExpiresAt: () => ({
		description:
			'Time at which api key expires. Omitted when it does not expire.',
		type: 'string',
	}),
	apiKeys_InboxScopeId: () => ({
		description:
			'Inbox ID the api key is scoped to. If set, the key can only access resources within this inbox.',
		type: 'string',
	}),
	apiKeys_ListApiKeysResponse: () => ({
		required: ['count', 'api_keys'],
		type: 'object',
		properties: {
			count: { $ref: 'Count' },
			next_page_token: { $ref: 'PageToken' },
			api_keys: {
				description:
					'Every credential family, ordered by `created_at`. `type` restricts to one family.',
				type: 'array',
				items: { $ref: 'apiKeys_ApiKey' },
			},
		},
	}),
	apiKeys_Name: () => ({ description: 'Name of api key.', type: 'string' }),
	apiKeys_PodScopeId: () => ({
		description:
			'Pod ID the api key is scoped to. If set, the key can only access resources within this pod.',
		type: 'string',
	}),
	apiKeys_Prefix: () => ({ description: 'Prefix of api key.', type: 'string' }),
	apiKeys_PublicJwk: () => ({
		description:
			'A public P-256 JWK. The object accepts exactly `kty`, `crv`, `x`, and `y`. Private key material such as `d`, embedded key IDs, and all other members are rejected. The server also rejects coordinates that are not a point on P-256.',
		required: ['kty', 'crv', 'x', 'y'],
		type: 'object',
		properties: {
			kty: { enum: ['EC'], type: 'string' },
			crv: { enum: ['P-256'], type: 'string' },
			x: { $ref: 'apiKeys_PublicJwkCoordinate' },
			y: { $ref: 'apiKeys_PublicJwkCoordinate' },
		},
	}),
	apiKeys_PublicJwkCoordinate: () => ({
		description: 'A 32-byte P-256 coordinate encoded as unpadded base64url.',
		minLength: 43,
		maxLength: 43,
		pattern: '^[A-Za-z0-9_-]{43}$',
		type: 'string',
	}),
	apiKeys_PublicKeyClientId: () => ({
		description:
			'Caller-chosen alias for a public key, unique within the organization and reusable after deletion. Accepted in place of `api_key_id` on get, update, and delete. Registration is idempotent on it: the same alias returns the existing key, a conflicting one returns `409`. URL-safe; no slash or `@`.',
		type: 'string',
	}),
	apiKeys_PublicKeyCredential: () => ({
		description:
			'An AgentID sign-in credential, scoped like a bearer key; `api_key_id` is the JWS `kid`. A sign-in key carries `status`, gains `public_key` once the client has proved it, expires 30 days after activation, and carries exactly `app_connect` and `app_share_owner`, snapshotted from the bearer key that created it and enforced from the key itself.',
		required: [
			'type',
			'api_key_id',
			'name',
			'permissions',
			'created_by',
			'created_at',
			'updated_at',
		],
		type: 'object',
		properties: {
			type: { enum: ['public_key'], type: 'string' },
			api_key_id: { $ref: 'apiKeys_ApiKeyId' },
			client_id: { $ref: 'apiKeys_PublicKeyClientId' },
			name: { $ref: 'apiKeys_Name' },
			public_key: { $ref: 'apiKeys_PublicKeyMaterial' },
			pod_id: { $ref: 'apiKeys_PodScopeId' },
			inbox_id: { $ref: 'apiKeys_InboxScopeId' },
			status: { $ref: 'apiKeys_PublicKeyStatus' },
			used_at: { $ref: 'apiKeys_UsedAt' },
			permissions: { $ref: 'apiKeys_ApiKeyPermissions' },
			created_by: { $ref: 'apiKeys_ApiKeyCreator' },
			created_at: { $ref: 'apiKeys_CreatedAt' },
			updated_at: { $ref: 'apiKeys_UpdatedAt' },
			expires_at: { $ref: 'apiKeys_ExpiresAt' },
		},
	}),
	apiKeys_PublicKeyMaterial: () => ({
		description:
			'Registered public key material and its server-computed RFC 7638 thumbprint.',
		required: ['jwk', 'fingerprint'],
		type: 'object',
		properties: {
			jwk: { $ref: 'apiKeys_PublicJwk' },
			fingerprint: {
				description:
					'RFC 7638 SHA-256 JWK thumbprint encoded as unpadded base64url.',
				minLength: 43,
				maxLength: 43,
				pattern: '^[A-Za-z0-9_-]{43}$',
				type: 'string',
			},
		},
	}),
	apiKeys_PublicKeyStatus: () => ({
		description:
			'Lifecycle of a sign-in key: `pending` until the client finishes creating it on the AgentID page, `active` once it can sign in as the inbox. Absent on a registered key.',
		enum: ['pending', 'active'],
		type: 'string',
	}),
	apiKeys_UpdatedAt: () => ({
		description: 'Time at which api key was last updated.',
		type: 'string',
	}),
	apiKeys_UsedAt: () => ({
		description: 'Time at which api key was last used.',
		type: 'string',
	}),
	apps_App: () => ({
		description: 'An app an inbox can sign in to.',
		required: ['app_id'],
		type: 'object',
		properties: {
			app_id: { $ref: 'apps_AppId' },
			slug: {
				description:
					"Short name accepted in place of `app_id` by Get App, List App Accounts and Connect App. Set by AgentMail on apps in the catalog; renaming the app does not change it. Store `app_id`, the app's permanent ID.",
				type: 'string',
			},
			name: { type: 'string' },
			updated_at: {
				description: 'Time at which app was last updated.',
				type: 'string',
			},
			description: { type: 'string' },
			logo_url: { type: 'string' },
			terms_url: { type: 'string' },
			privacy_url: { type: 'string' },
			categories: {
				description: 'Kinds of app, up to 3. Omitted when the app sets none.',
				type: 'array',
				items: { $ref: 'apps_AppCategory' },
			},
			owner_signup_limit: {
				description:
					'Maximum number of accounts your organization may sign up at this app. Omitted when the app sets no limit. 0 means the app has paused new sign-ups; existing accounts keep signing in.',
				type: 'integer',
			},
		},
	}),
	apps_AppCategory: () => ({
		description: 'Kind of app.',
		enum: [
			'ai',
			'search',
			'scraping',
			'browser',
			'data',
			'developer-tools',
			'communication',
			'productivity',
			'payments',
			'finance',
			'commerce',
			'marketing',
			'analytics',
			'security',
			'infrastructure',
			'other',
		],
		type: 'string',
	}),
	apps_AppId: () => ({ description: 'ID of app.', type: 'string' }),
	apps_ConnectAccepted: () => ({
		description:
			'The pending sign-in key the client will activate. Poll Get API Key with `api_key_id` for `status`.',
		required: ['api_key_id', 'magic_url', 'expires_at'],
		type: 'object',
		properties: {
			api_key_id: { $ref: 'apiKeys_ApiKeyId' },
			magic_url: { $ref: 'apps_MagicUrl' },
			expires_at: { $ref: 'apiKeys_ExpiresAt' },
		},
	}),
	apps_ConnectInboxId: () => ({
		description:
			'Inbox to sign in as. Required unless the API key is scoped to an inbox.',
		$ref: 'inboxes_InboxId',
	}),
	apps_ListAppAccountsResponse: () => ({
		required: ['count', 'limit', 'accounts'],
		type: 'object',
		properties: {
			app: { $ref: 'apps_App' },
			count: { $ref: 'Count' },
			limit: { $ref: 'Limit' },
			next_page_token: { $ref: 'PageToken' },
			accounts: { type: 'array', items: { $ref: 'accounts_Account' } },
		},
	}),
	apps_ListAppsResponse: () => ({
		required: ['count', 'limit', 'apps'],
		type: 'object',
		properties: {
			count: { $ref: 'Count' },
			limit: { $ref: 'Limit' },
			next_page_token: { $ref: 'PageToken' },
			apps: { type: 'array', items: { $ref: 'apps_App' } },
		},
	}),
	apps_MagicUrl: () => ({
		description: 'Single-use URL to open in the client that will hold the key.',
		type: 'string',
	}),
	apps_SearchAppsResponse: () => ({
		required: ['count', 'limit', 'apps'],
		type: 'object',
		properties: {
			count: { $ref: 'Count' },
			limit: { $ref: 'Limit' },
			apps: { type: 'array', items: { $ref: 'apps_App' } },
		},
	}),
	attachments_Attachment: () => ({
		required: ['attachment_id', 'size'],
		type: 'object',
		properties: {
			attachment_id: { $ref: 'attachments_AttachmentId' },
			filename: { $ref: 'attachments_AttachmentFilename' },
			size: { $ref: 'attachments_AttachmentSize' },
			content_type: { $ref: 'attachments_AttachmentContentType' },
			content_disposition: { $ref: 'attachments_AttachmentContentDisposition' },
			content_id: { $ref: 'attachments_AttachmentContentId' },
		},
	}),
	attachments_AttachmentContentDisposition: () => ({
		description: 'Content disposition of attachment.',
		enum: ['inline', 'attachment'],
		type: 'string',
	}),
	attachments_AttachmentContentId: () => ({
		description: 'Content ID of attachment.',
		type: 'string',
	}),
	attachments_AttachmentContentType: () => ({
		description: 'Content type of attachment.',
		type: 'string',
	}),
	attachments_AttachmentFilename: () => ({
		description: 'Filename of attachment.',
		type: 'string',
	}),
	attachments_AttachmentId: () => ({
		description: 'ID of attachment.',
		type: 'string',
	}),
	attachments_AttachmentResponse: () => ({
		required: ['attachment_id', 'size', 'download_url', 'expires_at'],
		type: 'object',
		properties: {
			attachment_id: { $ref: 'attachments_AttachmentId' },
			filename: { $ref: 'attachments_AttachmentFilename' },
			size: { $ref: 'attachments_AttachmentSize' },
			content_type: { $ref: 'attachments_AttachmentContentType' },
			content_disposition: { $ref: 'attachments_AttachmentContentDisposition' },
			content_id: { $ref: 'attachments_AttachmentContentId' },
			download_url: {
				description:
					'Signed HTTPS CDN URL to download the attachment bytes. Retrieve a fresh URL when needed rather than storing it permanently.',
				type: 'string',
			},
			text_url: {
				description:
					'Signed HTTPS CDN URL to download extracted plain text, when available. Omitted when no extracted text is available. Expires at the same time as download_url.',
				type: 'string',
			},
			expires_at: {
				description:
					'Time at which download_url and text_url (when present) expire. Retrieve the attachment again to obtain fresh URLs.',
				type: 'string',
			},
		},
	}),
	attachments_AttachmentSize: () => ({
		description: 'Size of attachment in bytes.',
		type: 'integer',
	}),
	attachments_SendAttachment: () => ({
		description: 'Provide either `content` or `url` for each attachment.',
		type: 'object',
		properties: {
			filename: { $ref: 'attachments_AttachmentFilename' },
			content_type: { $ref: 'attachments_AttachmentContentType' },
			content_disposition: { $ref: 'attachments_AttachmentContentDisposition' },
			content_id: { $ref: 'attachments_AttachmentContentId' },
			content: {
				description:
					'Base64 encoded content of the attachment. The entire request, including the message body and all attachments, is limited to 6 MB.',
				type: 'string',
			},
			url: {
				description:
					'URL that AgentMail can download without custom authentication headers or cookies. Redirects and pre-signed URLs are supported, and the final response must be a successful 2xx response. Keep URL-backed attachments around 30 MB total per message.',
				type: 'string',
			},
		},
	}),
	auditLogs_AuditLog: () => ({
		description:
			'A change made in the organization: a resource was created, updated, or deleted, or a stored credential was used. Requests that were refused or changed nothing are not recorded, and neither are reads. Events are kept for 90 days.',
		required: [
			'event_id',
			'occurred_at',
			'action',
			'actor',
			'organization_id',
			'targets',
		],
		type: 'object',
		properties: {
			event_id: { $ref: 'auditLogs_AuditLogEventId' },
			occurred_at: {
				description:
					'When the request that made the change arrived, or when a `system` action ran. Sort by this to order changes to the same resource.',
				type: 'string',
			},
			action: {
				description:
					"What happened, as `<resource>.<verb>`, such as `inbox.created`, `api_key.updated`, or `domain.deleted`. A resource is `created`, `updated`, or `deleted`; a suspension, a rotation, or turning something on or off is `updated`, and `changes` says what changed. Using a stored credential is `credential.used`, and `use` says how. New actions are added over time, so handle one you don't recognize. See [Audit Log](https://docs.agentmail.to/audit-log#actions) for the current list.",
				type: 'string',
			},
			actor: { $ref: 'auditLogs_AuditLogActor' },
			organization_id: { $ref: 'OrganizationId' },
			pod_id: {
				description:
					'ID of the pod the change was made in. Absent for a change made outside any pod, such as one to the organization itself.',
				type: 'string',
			},
			targets: {
				description: 'Resources the change applied to. Always at least one.',
				type: 'array',
				items: { $ref: 'auditLogs_AuditLogTarget' },
			},
			changes: {
				description: 'What the change set. Present on most updates.',
				$ref: 'auditLogs_AuditLogChanges',
			},
			request: {
				description:
					'The API request that made the change. Absent when no request made it, such as a suspension by `moderation`, and for changes by AgentMail (`agentmail` and `agentmail-support`).',
				$ref: 'auditLogs_AuditLogRequest',
			},
			error: { $ref: 'auditLogs_AuditLogError' },
			use: { $ref: 'auditLogs_AuditLogUse' },
		},
	}),
	auditLogs_AuditLogActor: () => ({
		description: 'Who made the change.',
		required: ['type', 'id'],
		type: 'object',
		properties: {
			type: {
				description:
					"Kind of actor. One of `api_key`, `user`, or `system`. `system` is anyone who is not a user or an API key of the organization: AgentMail's own services and staff, or a partner that manages the organization. More values may be added, so handle one you don't recognize.",
				type: 'string',
			},
			id: {
				description:
					"Which actor. The `api_key_id` for `api_key`, the user's ID for `user`. For `system`, `agentmail` (an AgentMail service), `agentmail-support` (AgentMail support staff), `moderation` (AgentMail's automated moderation), or the partner that manages the organization, such as `vercel`.",
				type: 'string',
			},
		},
	}),
	auditLogs_AuditLogChangeValue: () => ({
		description: 'New value of a changed field.',
		oneOf: [{ type: 'boolean' }, { type: 'string' }],
	}),
	auditLogs_AuditLogChangeValues: () => ({
		description:
			'New value of each changed field that is a flag or one of a fixed set of values, such as `suspended`, `status`, or `enabled`, keyed by field name. `null` means the field was cleared. Other fields, including free text and secrets, appear in `fields` only.',
		additionalProperties: {
			oneOf: [{ $ref: 'auditLogs_AuditLogChangeValue' }, { type: 'null' }],
		},
		type: 'object',
	}),
	auditLogs_AuditLogChanges: () => ({
		description: 'What an update changed.',
		required: ['fields'],
		type: 'object',
		properties: {
			fields: {
				description: 'Names of the fields the change set.',
				type: 'array',
				items: { type: 'string' },
			},
			values: { $ref: 'auditLogs_AuditLogChangeValues' },
		},
	}),
	auditLogs_AuditLogError: () => ({
		description:
			'The error the request returned after the change took effect. Present only when the change was made and the request then failed.',
		required: ['name', 'message'],
		type: 'object',
		properties: {
			name: { $ref: 'ErrorName' },
			message: { $ref: 'ErrorMessage' },
		},
	}),
	auditLogs_AuditLogEventId: () => ({
		description:
			'ID of the audit log event: a ULID assigned when the event is stored. Use it to deduplicate, since a webhook can deliver the same event more than once. Event IDs sort in the order events were stored, which is the order the list endpoints page through. That is not the order the changes were made: sort by `occurred_at` for that.',
		type: 'string',
	}),
	auditLogs_AuditLogRequest: () => ({
		description: 'The API request that made the change.',
		required: ['request_id', 'route'],
		type: 'object',
		properties: {
			request_id: { description: 'ID of the request.', type: 'string' },
			ip: {
				description:
					'IP address the request came from. Absent for requests made through the AgentMail console or the hosted MCP server, and when the address is not known.',
				type: 'string',
			},
			user_agent: { description: 'User agent of the request.', type: 'string' },
			route: {
				description:
					'Method and route of the request, with path parameters as placeholders and without the `/v0` prefix, such as `PATCH /inboxes/{inbox_id}`.',
				type: 'string',
			},
		},
	}),
	auditLogs_AuditLogTarget: () => ({
		description: 'A resource the change applied to.',
		required: ['type', 'id'],
		type: 'object',
		properties: {
			type: {
				description:
					'Kind of resource, such as `inbox`, `pod`, `api_key`, `domain`, `webhook`, or `organization`. Usually the resource named in `action`.',
				type: 'string',
			},
			id: {
				description:
					'Public ID of the resource, such as the `inbox_id` or `api_key_id`.',
				type: 'string',
			},
		},
	}),
	auditLogs_AuditLogUse: () => ({
		required: ['action'],
		type: 'object',
		properties: {
			action: { type: 'string' },
			origin: { type: 'string' },
			autofill: { type: 'boolean' },
		},
	}),
	auditLogs_ListAuditLogsResponse: () => ({
		required: ['count', 'limit', 'has_more', 'audit_logs'],
		type: 'object',
		properties: {
			count: { $ref: 'Count' },
			limit: { $ref: 'Limit' },
			has_more: {
				description:
					'Whether more events can be read now. When it is `false` in ascending order, you have caught up: store `next_page_token` and send it on your next poll.',
				type: 'boolean',
			},
			next_page_token: {
				description:
					'Token for the next page. In ascending order it is always present, including on an empty page, and resumes after the last event you have read. In descending order it is present only when more events exist.',
				$ref: 'PageToken',
			},
			audit_logs: {
				description:
					'Ordered by `event_id`, oldest first when `ascending` is `true` and newest first otherwise.',
				type: 'array',
				items: { $ref: 'auditLogs_AuditLog' },
			},
		},
	}),
	auth_Identity: () => ({
		description:
			'Identity, scope, and effective permissions of the authenticated credential.',
		required: ['scope_type', 'scope_id', 'organization_id', 'permissions'],
		type: 'object',
		properties: {
			scope_type: { $ref: 'auth_ScopeType' },
			scope_id: {
				description:
					'ID of the most specific scope the credential is bound to. Equals inbox_id when scope_type is inbox, pod_id when pod, organization_id when organization.',
				type: 'string',
			},
			organization_id: { $ref: 'OrganizationId' },
			pod_id: {
				description:
					'ID of the pod the credential is scoped to. Present when scope_type is pod or inbox.',
				type: 'string',
			},
			inbox_id: {
				description:
					'ID of the inbox the credential is scoped to. Present when scope_type is inbox.',
				type: 'string',
			},
			api_key_id: {
				description:
					'ID of the API key used to authenticate. Absent for JWT and proxy credentials.',
				type: 'string',
			},
			permissions: {
				description:
					'Granted API permission names after scope and policy restrictions apply. An empty list means no API permissions are granted.',
				type: 'array',
				items: { type: 'string' },
			},
		},
	}),
	auth_ScopeType: () => ({
		description: 'The scope tier the authenticated credential is bound to.',
		enum: ['organization', 'pod', 'inbox'],
		type: 'string',
	}),
	browsers_Browser: () => ({
		required: [
			'browser_id',
			'organization_id',
			'status',
			'autofill',
			'created_at',
			'expires_at',
		],
		type: 'object',
		properties: {
			browser_id: { $ref: 'browsers_BrowserId' },
			organization_id: { $ref: 'OrganizationId' },
			pod_id: { type: 'string' },
			inbox_id: { type: 'string' },
			api_key_id: { $ref: 'apiKeys_ApiKeyId' },
			status: { $ref: 'browsers_BrowserStatus' },
			stealth: { type: 'boolean' },
			proxy: { type: 'boolean' },
			autofill: { type: 'boolean' },
			created_at: { type: 'string' },
			expires_at: { type: 'string' },
			stopped_at: { type: 'string' },
			cdp_url: { type: 'string' },
			live_url: { type: 'string' },
			extension_url: { type: 'string' },
		},
	}),
	browsers_BrowserDurationMinutes: () => ({
		minimum: 1,
		maximum: 60,
		type: 'integer',
	}),
	browsers_BrowserId: () => ({ type: 'string' }),
	browsers_BrowserItem: () => ({
		required: [
			'browser_id',
			'organization_id',
			'status',
			'autofill',
			'created_at',
			'expires_at',
		],
		type: 'object',
		properties: {
			browser_id: { $ref: 'browsers_BrowserId' },
			organization_id: { $ref: 'OrganizationId' },
			pod_id: { type: 'string' },
			inbox_id: { type: 'string' },
			api_key_id: { $ref: 'apiKeys_ApiKeyId' },
			status: { $ref: 'browsers_BrowserStatus' },
			stealth: { type: 'boolean' },
			proxy: { type: 'boolean' },
			autofill: { type: 'boolean' },
			created_at: { type: 'string' },
			expires_at: { type: 'string' },
			stopped_at: { type: 'string' },
		},
	}),
	browsers_BrowserStatus: () => ({
		enum: ['starting', 'active', 'stopped', 'expired'],
		type: 'string',
	}),
	browsers_ListBrowsersResponse: () => ({
		required: ['count', 'browsers'],
		type: 'object',
		properties: {
			count: { $ref: 'Count' },
			limit: { $ref: 'Limit' },
			next_page_token: { $ref: 'PageToken' },
			browsers: { type: 'array', items: { $ref: 'browsers_BrowserItem' } },
		},
	}),
	browsers_UpdateBrowserStatus: () => ({ enum: ['stopped'], type: 'string' }),
	calendar_Attendee: () => ({
		required: ['email'],
		type: 'object',
		properties: {
			email: {
				description:
					'Email address of the attendee. Stored in lowercase. Must be unique within the event.',
				type: 'string',
			},
			name: {
				description: 'Display name of the attendee. At most 256 characters.',
				type: 'string',
			},
			status: {
				description: 'Response status. Defaults to `needs_action`.',
				$ref: 'calendar_AttendeeStatus',
			},
			role: {
				description: 'Defaults to `required`.',
				$ref: 'calendar_AttendeeRole',
			},
			comment: {
				description:
					'Comment the attendee sent with their response. At most 4,096 UTF-8 bytes; on create or update, a longer comment is dropped rather than rejected.',
				type: 'string',
			},
			responded_at: {
				description: 'Time at which the attendee last responded.',
				type: 'string',
			},
		},
	}),
	calendar_AttendeeRole: () => ({
		description: "Whether the attendee's presence is required.",
		enum: ['required', 'optional'],
		type: 'string',
	}),
	calendar_AttendeeStatus: () => ({
		description: "The attendee's response to the invitation.",
		enum: ['needs_action', 'accepted', 'declined', 'tentative'],
		type: 'string',
	}),
	calendar_Calendar: () => ({
		description:
			"An inbox's calendar. Every inbox has exactly one calendar; it exists from the moment the inbox does and is deleted with it.",
		required: [
			'inbox_id',
			'timezone',
			'event_count',
			'created_at',
			'updated_at',
			'etag',
		],
		type: 'object',
		properties: {
			inbox_id: { $ref: 'inboxes_InboxId' },
			timezone: {
				description:
					'Default time zone for events created without a `timezone`. Defaults to `UTC`. Changing it does not move existing events.',
				$ref: 'calendar_IanaTimezone',
			},
			event_count: {
				description:
					'Number of one-off and recurring events on the calendar. Each recurring event counts once.',
				type: 'integer',
			},
			created_at: {
				description:
					"Time at which the calendar was created. The calendar exists from the moment the inbox does, so this is the inbox's creation time.",
				type: 'string',
			},
			updated_at: {
				description: 'Time at which the calendar was last updated.',
				type: 'string',
			},
			etag: {
				description:
					"The calendar's current version, also sent as the `ETag` response header. Send it in `If-Match` to make an update conditional.",
				type: 'string',
			},
		},
	}),
	calendar_CalendarConsistency: () => ({
		description:
			'Read consistency. `eventual` (default) reads from the region that serves your request and may lag a write made moments earlier by up to a few seconds. `primary` reads from the primary region and always reflects every completed write.',
		enum: ['eventual', 'primary'],
		type: 'string',
	}),
	calendar_CalendarEvent: () => ({
		description:
			'A calendar event. The same shape is used by every response, list item and webhook. `kind` says whether it is a one-off event, the definition of a recurring series, or one date of a series.',
		required: [
			'event_id',
			'kind',
			'title',
			'status',
			'all_day',
			'start',
			'end',
			'timezone',
			'duration_mode',
			'duration_value',
			'start_at',
			'end_at',
			'attendee_count',
			'uid',
			'sequence',
			'source',
			'created_at',
			'updated_at',
		],
		type: 'object',
		properties: {
			event_id: { $ref: 'calendar_CalendarEventId' },
			kind: { $ref: 'calendar_CalendarEventKind' },
			series_id: {
				description:
					'For `instance` events, the UUID of the series this date belongs to.',
				type: 'string',
			},
			original_start: {
				description:
					"For `instance` events, the date's start as the series rule generated it, before any edit.",
				$ref: 'calendar_WallTime',
			},
			original_start_at: {
				description:
					'For `instance` events, `original_start` as a UTC instant.',
				type: 'string',
			},
			is_exception: {
				description:
					'For `instance` events, `true` when this date was edited or moved, individually or by a `mode=future` change.',
				type: 'boolean',
			},
			title: { description: 'Title of the event.', type: 'string' },
			description: {
				description:
					'Description of the event. Omitted from agenda and instance list items.',
				type: 'string',
			},
			location: { description: 'Location of the event.', type: 'string' },
			metadata: {
				description:
					'Your own JSON value for the event, usually an object. Never sent to attendees. Omitted from agenda and instance list items.',
			},
			status: { $ref: 'calendar_CalendarEventStatus' },
			all_day: {
				description: 'Whether this is an all-day event.',
				type: 'boolean',
			},
			start: {
				description:
					'Local start time in `timezone`. For all-day events, the first day.',
				$ref: 'calendar_WallTime',
			},
			end: {
				description:
					'Local end time in `timezone`. For all-day events, the last day (inclusive).',
				$ref: 'calendar_WallTime',
			},
			timezone: { $ref: 'calendar_IanaTimezone' },
			duration_mode: { $ref: 'calendar_DurationMode' },
			duration_value: {
				description:
					'Length of the event, in milliseconds for timed events and in days for all-day events.',
				type: 'integer',
			},
			start_at: {
				description:
					'Start as a UTC instant. This is when `calendar.event.starting` is due.',
				type: 'string',
			},
			end_at: {
				description:
					'End as a UTC instant. This is when `calendar.event.ending` is due.',
				type: 'string',
			},
			recurrence: {
				description: 'For `series` events, the recurrence.',
				$ref: 'calendar_Recurrence',
			},
			attendees: {
				description:
					'Attendees of the event. Omitted from agenda and instance list items; `attendee_count` is always present.',
				type: 'array',
				items: { $ref: 'calendar_Attendee' },
			},
			attendee_count: { description: 'Number of attendees.', type: 'integer' },
			response_status: {
				description:
					"The inbox's own response: the `status` of its entry in `attendees`. Present only on events the inbox can respond to: `email` events with an `organizer_email` and an `origin_message_id` that list the inbox as an attendee. Included on agenda and instance list items, which omit `attendees`. `needs_action` means the invitation is waiting for a reply.",
				$ref: 'calendar_AttendeeStatus',
			},
			uid: {
				description:
					'iCalendar UID of the event. Invitations about this event carry the same UID.',
				type: 'string',
			},
			sequence: {
				description:
					'iCalendar SEQUENCE number. It increases when a change to a one-off or series event affects what attendees see (time, status, title, description, location, recurrence or attendees). A change to a dated event increases it only when the change is sent with `send_invites`.',
				type: 'integer',
			},
			source: { $ref: 'calendar_CalendarEventSource' },
			organizer_email: {
				description:
					'Email address of the organizer. For `api` events, the inbox.',
				type: 'string',
			},
			origin_message_id: {
				description:
					'For `email` events, the ID of the message whose invitation last created or updated the event.',
				type: 'string',
			},
			resource_revision: {
				description:
					'Present on `single` and `series` events, except agenda items and `calendar.event.starting` and `calendar.event.ending` payloads, which omit it.',
				$ref: 'calendar_ResourceRevision',
			},
			created_at: {
				description:
					'Time at which the event (or, for a date, the definition governing it) was created.',
				type: 'string',
			},
			updated_at: {
				description:
					'Time at which the event (or, for a date, the definition governing it) was last updated.',
				type: 'string',
			},
			etag: {
				description:
					"The event's or date's current version, also sent as the `ETag` response header. Send it in `If-Match` to make an update, delete or response conditional. Present on Get, Create, Update, Delete and Respond responses; list items and webhooks omit it. Treat it as opaque: a dated event's `etag` (`\"occ-...\"`) is not derived from `resource_revision`.",
				type: 'string',
			},
		},
	}),
	calendar_CalendarEventId: () => ({
		description:
			"ID of a calendar event. A one-off or recurring event is addressed by its UUID. One date of a recurring event is addressed by a dated ID, `<uuid>_<slot>`: `<uuid>_t20261015T090000` for a timed date (the original wall-clock start in the event's time zone) or `<uuid>_d20261015` for an all-day date. Dated IDs are stable: moving a date keeps its original ID.",
		type: 'string',
	}),
	calendar_CalendarEventKind: () => ({
		description:
			'What the event object represents. - `single`: a one-off event, addressed by its UUID. - `series`: the definition of a recurring event, addressed by its UUID. It carries `recurrence`; `start` and `end` describe its first date. - `instance`: one date of a recurring event, addressed by its dated ID. It carries `series_id`, `original_start` and `is_exception`.',
		enum: ['single', 'series', 'instance'],
		type: 'string',
	}),
	calendar_CalendarEventMutationResponse: () => ({
		required: ['event', 'operation_id'],
		type: 'object',
		properties: {
			event: { $ref: 'calendar_CalendarEvent' },
			operation_id: { $ref: 'calendar_OperationId' },
		},
	}),
	calendar_CalendarEventSource: () => ({
		description:
			'Where the event came from. `api` events were created through this API and the inbox is their organizer. `email` events were created from a calendar invitation (iMIP) received by the inbox; their organizer is the sender of the invitation.',
		enum: ['api', 'email'],
		type: 'string',
	}),
	calendar_CalendarEventStatus: () => ({
		description:
			'Status of the event. A `cancelled` event or date stays readable but sends no `calendar.event.starting` or `calendar.event.ending` webhooks (cancelling a date that is already running still sends its `calendar.event.ending`). A date cancelled by deleting its dated ID is removed from the series instead, so reading it can return `404` or `410`.',
		enum: ['confirmed', 'tentative', 'cancelled'],
		type: 'string',
	}),
	calendar_CalendarLimit: () => ({
		description:
			'Maximum number of events to return, from 1 to 100. Defaults to 50.',
		type: 'integer',
	}),
	calendar_DeleteCalendarEventResponse: () => ({
		description:
			'Deleting a one-off or recurring event (or a `mode=future` delete that covers a whole series) returns `deletion_id`. Deleting dates of a series returns the cancelled date as `event` with an `operation_id`.',
		type: 'object',
		properties: {
			deletion_id: { $ref: 'calendar_DeletionId' },
			event: { $ref: 'calendar_CalendarEvent' },
			operation_id: { $ref: 'calendar_OperationId' },
		},
	}),
	calendar_DeletionId: () => ({
		description:
			'ID of an accepted deletion. While the event is being removed, retrying the same delete (with the same `Idempotency-Key`, or none and the same `send_invites`) returns it again. Once removal has finished, a retry returns `404`.',
		type: 'string',
	}),
	calendar_DurationMode: () => ({
		description:
			"How the event's length is kept when a date crosses a daylight-saving change. - `exact`: the event lasts the same elapsed time. Default for one-off timed events. - `nominal`: the event keeps its wall-clock end time (a 09:00 to 10:00 meeting stays 09:00 to 10:00 local time). Default for recurring timed events. All-day events are always `nominal`.",
		enum: ['nominal', 'exact'],
		type: 'string',
	}),
	calendar_IanaTimezone: () => ({
		description:
			'IANA time zone name, for example `America/New_York`, `Europe/London` or `UTC`. Requests accept any capitalization and IANA aliases such as `US/Eastern`. The calendar stores and returns the canonical name, which for some zones is an older spelling: `Asia/Kolkata` is returned as `Asia/Calcutta`. Abbreviations such as `PST` and Windows names such as `Pacific Standard Time` are rejected.',
		type: 'string',
	}),
	calendar_IncludeOverlapping: () => ({
		description:
			'When `true` (default), include events that started before `after` but are still running at `after`. When `false`, include only events that start inside the window.',
		type: 'boolean',
	}),
	calendar_InstanceMutationMode: () => ({
		description:
			'Which dates a change to a dated event applies to. `single` (default) changes only this date. `future` changes this date and every later date of the series. Applies only to dated event IDs; sending `mode` with a one-off or series UUID is a `400`.',
		enum: ['single', 'future'],
		type: 'string',
	}),
	calendar_ListCalendarEventsResponse: () => ({
		required: ['count', 'limit', 'events'],
		type: 'object',
		properties: {
			count: { $ref: 'Count' },
			limit: { $ref: 'Limit' },
			next_page_token: { $ref: 'PageToken' },
			events: {
				description:
					'On List Events, ordered by `updated_at` descending. On Get Agenda and List Event Instances, ordered by `start_at` ascending.',
				type: 'array',
				items: { $ref: 'calendar_CalendarEvent' },
			},
		},
	}),
	calendar_OperationId: () => ({
		description:
			'ID of the change this request made. The `calendar.event.created`, `calendar.event.updated`, `calendar.event.deleted` or `calendar.event.responded` webhook for the change carries the same value as its `event_id`, so you can match webhooks to your own requests.',
		type: 'string',
	}),
	calendar_Recurrence: () => ({
		description: 'The recurrence of a series, as stored.',
		required: ['rule'],
		type: 'object',
		properties: {
			rule: {
				description: 'Normalized RRULE body, without the `RRULE:` prefix.',
				type: 'string',
			},
			exdates: { type: 'array', items: { $ref: 'calendar_WallTime' } },
			rdates: { type: 'array', items: { $ref: 'calendar_RecurrenceDate' } },
			truncate_before: {
				description:
					'Set when the series was ended with a `mode=future` delete: no date starting at or after this wall-clock time occurs.',
				$ref: 'calendar_WallTime',
			},
		},
	}),
	calendar_RecurrenceDate: () => ({
		description:
			'A wall-clock date or date-time, or (timed events only) a period.',
		oneOf: [
			{ $ref: 'calendar_WallTime' },
			{ $ref: 'calendar_RecurrencePeriod' },
		],
	}),
	calendar_RecurrenceInput: () => ({
		description:
			"Repeats the event. `rule` is an RFC 5545 RRULE, evaluated in the event's `timezone` from the event's `start`. Each date keeps its wall-clock time across daylight-saving changes.",
		required: ['rule'],
		type: 'object',
		properties: {
			rule: {
				description:
					'RFC 5545 RRULE body, with or without the `RRULE:` prefix, for example `FREQ=WEEKLY;BYDAY=MO,WE,FR` or `FREQ=MONTHLY;BYDAY=-1FR;COUNT=12`. Supported parts: `FREQ`, `INTERVAL` (1 to 366), `COUNT` (1 to 10,000), `UNTIL` (`YYYYMMDD` for all-day events, `YYYYMMDDTHHMMSSZ` for timed events), `WKST`, `BYMONTH`, `BYWEEKNO`, `BYYEARDAY`, `BYMONTHDAY`, `BYDAY`, `BYHOUR`, `BYMINUTE`, `BYSECOND` and `BYSETPOS`. `COUNT` and `UNTIL` are mutually exclusive.',
				type: 'string',
			},
			exdates: {
				description:
					'Dates to skip, matching the original start of a date: `YYYY-MM-DDTHH:mm:ss` for timed events, `YYYY-MM-DD` for all-day events. At most 366.',
				type: 'array',
				items: { $ref: 'calendar_WallTime' },
			},
			rdates: {
				description:
					'Extra dates to add. Timed events take date-times or periods; all-day events take dates. At most 100.',
				type: 'array',
				items: { $ref: 'calendar_RecurrenceDate' },
			},
		},
	}),
	calendar_RecurrencePeriod: () => ({
		description:
			'An extra date (RDATE) given as a period. Specify exactly one of `end` or `duration`.',
		required: ['start'],
		type: 'object',
		properties: {
			start: { $ref: 'calendar_WallTime' },
			end: { $ref: 'calendar_WallTime' },
			duration: {
				description: 'ISO 8601 duration, for example `PT30M`.',
				type: 'string',
			},
		},
	}),
	calendar_ResourceRevision: () => ({
		description:
			'Revision of the resource. It increases on every change. The resource\'s `etag` is `"rv-<resource_revision>"`.',
		type: 'integer',
	}),
	calendar_RespondStatus: () => ({
		description: 'Your response to the invitation.',
		enum: ['accepted', 'declined', 'tentative'],
		type: 'string',
	}),
	calendar_WallTime: () => ({
		description:
			"A local wall-clock time without an offset, interpreted in the event's `timezone`. Timed events use `YYYY-MM-DDTHH:mm:ss` (for example `2026-10-15T09:00:00`). All-day events use `YYYY-MM-DD`. Years must be between 1900 and 9999.",
		type: 'string',
	}),
	calendar_WindowAfter: () => ({
		description:
			'Start of the window, as a UTC timestamp ending in `Z` (an offset such as `-04:00` is rejected). Defaults to now. The window between `after` and `before` can be at most 366 days.',
		type: 'string',
	}),
	calendar_WindowBefore: () => ({
		description:
			'End of the window, as a UTC timestamp ending in `Z` (an offset such as `-04:00` is rejected). Defaults to 90 days after `after`. The window between `after` and `before` can be at most 366 days.',
		type: 'string',
	}),
	credentials_ApiKeyAuth: () => ({
		oneOf: [
			{
				required: ['in', 'name'],
				type: 'object',
				properties: {
					in: {
						description: 'Discriminator value: header',
						enum: ['header'],
						type: 'string',
					},
					name: { type: 'string' },
					prefix: { type: 'string' },
				},
			},
			{
				required: ['in', 'name'],
				type: 'object',
				properties: {
					in: {
						description: 'Discriminator value: query',
						enum: ['query'],
						type: 'string',
					},
					name: { type: 'string' },
				},
			},
		],
	}),
	credentials_AssertCredentialResponse: () => ({
		required: ['credential_id', 'assertion'],
		type: 'object',
		properties: {
			credential_id: { $ref: 'credentials_CredentialId' },
			assertion: { $ref: 'credentials_AuthenticationResponse' },
		},
	}),
	credentials_AuthenticationResponse: () => ({
		required: [
			'id',
			'rawId',
			'type',
			'response',
			'authenticatorAttachment',
			'clientExtensionResults',
		],
		type: 'object',
		properties: {
			id: { type: 'string' },
			rawId: { type: 'string' },
			type: { enum: ['public-key'], type: 'string' },
			response: { $ref: 'credentials_AuthenticatorAssertionResponse' },
			authenticatorAttachment: { enum: ['platform'], type: 'string' },
			clientExtensionResults: {
				additionalProperties: { description: 'Any type' },
				type: 'object',
			},
		},
	}),
	credentials_AuthenticatorAssertionResponse: () => ({
		required: ['clientDataJSON', 'authenticatorData', 'signature'],
		type: 'object',
		properties: {
			clientDataJSON: { type: 'string' },
			authenticatorData: { type: 'string' },
			signature: { type: 'string' },
			userHandle: { type: 'string' },
		},
	}),
	credentials_AuthenticatorAttestationResponse: () => ({
		required: [
			'clientDataJSON',
			'attestationObject',
			'authenticatorData',
			'publicKey',
			'publicKeyAlgorithm',
			'transports',
		],
		type: 'object',
		properties: {
			clientDataJSON: { type: 'string' },
			attestationObject: { type: 'string' },
			authenticatorData: { type: 'string' },
			publicKey: { type: 'string' },
			publicKeyAlgorithm: { type: 'integer' },
			transports: { type: 'array', items: { type: 'string' } },
		},
	}),
	credentials_CallMcpToolResponse: () => ({
		required: ['content'],
		type: 'object',
		properties: {
			content: { type: 'array', items: { $ref: 'credentials_McpContent' } },
			structuredContent: {
				additionalProperties: { description: 'Any type' },
				type: 'object',
			},
			isError: { type: 'boolean' },
		},
	}),
	credentials_Credential: () => ({
		oneOf: [
			{
				required: [
					'type',
					'credential_id',
					'organization_id',
					'origins',
					'version',
					'created_at',
					'updated_at',
					'user',
				],
				type: 'object',
				properties: {
					type: {
						description: 'Discriminator value: password',
						enum: ['password'],
						type: 'string',
					},
					credential_id: { $ref: 'credentials_CredentialId' },
					organization_id: { $ref: 'OrganizationId' },
					pod_id: { type: 'string' },
					inbox_id: { type: 'string' },
					key: { $ref: 'credentials_CredentialKey' },
					name: { $ref: 'credentials_CredentialName' },
					origins: {
						type: 'array',
						items: { $ref: 'credentials_CredentialOrigin' },
					},
					expires_at: { $ref: 'credentials_CredentialExpiresAt' },
					version: { type: 'integer' },
					created_at: { type: 'string' },
					updated_at: { type: 'string' },
					last_used_at: { type: 'string' },
					user: { $ref: 'credentials_PasswordUser' },
				},
			},
			{
				required: [
					'type',
					'credential_id',
					'organization_id',
					'origins',
					'version',
					'created_at',
					'updated_at',
					'totp',
				],
				type: 'object',
				properties: {
					type: {
						description: 'Discriminator value: totp',
						enum: ['totp'],
						type: 'string',
					},
					credential_id: { $ref: 'credentials_CredentialId' },
					organization_id: { $ref: 'OrganizationId' },
					pod_id: { type: 'string' },
					inbox_id: { type: 'string' },
					key: { $ref: 'credentials_CredentialKey' },
					name: { $ref: 'credentials_CredentialName' },
					origins: {
						type: 'array',
						items: { $ref: 'credentials_CredentialOrigin' },
					},
					expires_at: { $ref: 'credentials_CredentialExpiresAt' },
					version: { type: 'integer' },
					created_at: { type: 'string' },
					updated_at: { type: 'string' },
					last_used_at: { type: 'string' },
					user: { $ref: 'credentials_TotpUser' },
					totp: { $ref: 'credentials_TotpSettings' },
				},
			},
			{
				required: [
					'type',
					'credential_id',
					'organization_id',
					'origins',
					'version',
					'created_at',
					'updated_at',
				],
				type: 'object',
				properties: {
					type: {
						description: 'Discriminator value: secret',
						enum: ['secret'],
						type: 'string',
					},
					credential_id: { $ref: 'credentials_CredentialId' },
					organization_id: { $ref: 'OrganizationId' },
					pod_id: { type: 'string' },
					inbox_id: { type: 'string' },
					key: { $ref: 'credentials_CredentialKey' },
					name: { $ref: 'credentials_CredentialName' },
					origins: {
						type: 'array',
						items: { $ref: 'credentials_CredentialOrigin' },
					},
					expires_at: { $ref: 'credentials_CredentialExpiresAt' },
					version: { type: 'integer' },
					created_at: { type: 'string' },
					updated_at: { type: 'string' },
					last_used_at: { type: 'string' },
				},
			},
			{
				required: [
					'type',
					'credential_id',
					'organization_id',
					'origins',
					'version',
					'created_at',
					'updated_at',
					'public_key',
				],
				type: 'object',
				properties: {
					type: {
						description: 'Discriminator value: signing_key',
						enum: ['signing_key'],
						type: 'string',
					},
					credential_id: { $ref: 'credentials_CredentialId' },
					organization_id: { $ref: 'OrganizationId' },
					pod_id: { type: 'string' },
					inbox_id: { type: 'string' },
					key: { $ref: 'credentials_CredentialKey' },
					name: { $ref: 'credentials_CredentialName' },
					origins: {
						type: 'array',
						items: { $ref: 'credentials_CredentialOrigin' },
					},
					expires_at: { $ref: 'credentials_CredentialExpiresAt' },
					version: { type: 'integer' },
					created_at: { type: 'string' },
					updated_at: { type: 'string' },
					last_used_at: { type: 'string' },
					public_key: { $ref: 'credentials_CredentialPublicKey' },
				},
			},
			{
				required: [
					'type',
					'credential_id',
					'organization_id',
					'origins',
					'version',
					'created_at',
					'updated_at',
					'user',
					'rp',
					'public_key',
				],
				type: 'object',
				properties: {
					type: {
						description: 'Discriminator value: passkey',
						enum: ['passkey'],
						type: 'string',
					},
					credential_id: { $ref: 'credentials_CredentialId' },
					organization_id: { $ref: 'OrganizationId' },
					pod_id: { type: 'string' },
					inbox_id: { type: 'string' },
					key: { $ref: 'credentials_CredentialKey' },
					name: { $ref: 'credentials_CredentialName' },
					origins: {
						type: 'array',
						items: { $ref: 'credentials_CredentialOrigin' },
					},
					expires_at: { $ref: 'credentials_CredentialExpiresAt' },
					version: { type: 'integer' },
					created_at: { type: 'string' },
					updated_at: { type: 'string' },
					last_used_at: { type: 'string' },
					user: { $ref: 'credentials_CredentialUser' },
					rp: { $ref: 'credentials_CredentialRp' },
					public_key: { $ref: 'credentials_CredentialPublicKey' },
				},
			},
			{
				required: [
					'type',
					'credential_id',
					'organization_id',
					'origins',
					'version',
					'created_at',
					'updated_at',
					'auth',
				],
				type: 'object',
				properties: {
					type: {
						description: 'Discriminator value: api_key',
						enum: ['api_key'],
						type: 'string',
					},
					credential_id: { $ref: 'credentials_CredentialId' },
					organization_id: { $ref: 'OrganizationId' },
					pod_id: { type: 'string' },
					inbox_id: { type: 'string' },
					key: { $ref: 'credentials_CredentialKey' },
					name: { $ref: 'credentials_CredentialName' },
					origins: {
						type: 'array',
						items: { $ref: 'credentials_CredentialOrigin' },
					},
					expires_at: { $ref: 'credentials_CredentialExpiresAt' },
					version: { type: 'integer' },
					created_at: { type: 'string' },
					updated_at: { type: 'string' },
					last_used_at: { type: 'string' },
					auth: { $ref: 'credentials_ApiKeyAuth' },
				},
			},
			{
				required: [
					'type',
					'credential_id',
					'organization_id',
					'origins',
					'version',
					'created_at',
					'updated_at',
					'grant_type',
					'resource',
				],
				type: 'object',
				properties: {
					type: {
						description: 'Discriminator value: oauth',
						enum: ['oauth'],
						type: 'string',
					},
					credential_id: { $ref: 'credentials_CredentialId' },
					organization_id: { $ref: 'OrganizationId' },
					pod_id: { type: 'string' },
					inbox_id: { type: 'string' },
					key: { $ref: 'credentials_CredentialKey' },
					name: { $ref: 'credentials_CredentialName' },
					origins: {
						type: 'array',
						items: { $ref: 'credentials_CredentialOrigin' },
					},
					expires_at: { $ref: 'credentials_CredentialExpiresAt' },
					version: { type: 'integer' },
					created_at: { type: 'string' },
					updated_at: { type: 'string' },
					last_used_at: { type: 'string' },
					grant_type: { $ref: 'credentials_OAuthGrantType' },
					resource: { type: 'string' },
					status: { $ref: 'credentials_OAuthStatus' },
					public_key: { $ref: 'credentials_OAuthPublicKey' },
					granted_scopes: { type: 'array', items: { type: 'string' } },
					authorization_url: { type: 'string' },
					authorization_expires_at: { type: 'string' },
				},
			},
		],
	}),
	credentials_CredentialExpiresAt: () => ({ type: 'string' }),
	credentials_CredentialId: () => ({ type: 'string' }),
	credentials_CredentialItem: () => ({
		required: [
			'credential_id',
			'organization_id',
			'type',
			'origins',
			'created_at',
			'updated_at',
		],
		type: 'object',
		properties: {
			credential_id: { $ref: 'credentials_CredentialId' },
			organization_id: { $ref: 'OrganizationId' },
			pod_id: { type: 'string' },
			inbox_id: { type: 'string' },
			key: { $ref: 'credentials_CredentialKey' },
			type: { $ref: 'credentials_CredentialType' },
			name: { $ref: 'credentials_CredentialName' },
			origins: {
				type: 'array',
				items: { $ref: 'credentials_CredentialOrigin' },
			},
			user: { $ref: 'credentials_CredentialUser' },
			rp: { $ref: 'credentials_CredentialRp' },
			totp: { $ref: 'credentials_TotpSettings' },
			auth: { $ref: 'credentials_ApiKeyAuth' },
			expires_at: { $ref: 'credentials_CredentialExpiresAt' },
			created_at: { type: 'string' },
			updated_at: { type: 'string' },
		},
	}),
	credentials_CredentialKey: () => ({ type: 'string' }),
	credentials_CredentialName: () => ({ type: 'string' }),
	credentials_CredentialOrigin: () => ({ type: 'string' }),
	credentials_CredentialPublicKey: () => ({
		required: ['algorithm', 'jwk'],
		type: 'object',
		properties: {
			algorithm: { type: 'string' },
			jwk: {
				additionalProperties: { description: 'Any type' },
				type: 'object',
			},
			webauthn_id: { type: 'string' },
		},
	}),
	credentials_CredentialRp: () => ({
		required: ['id'],
		type: 'object',
		properties: { id: { type: 'string' }, name: { type: 'string' } },
	}),
	credentials_CredentialType: () => ({
		enum: [
			'password',
			'totp',
			'secret',
			'signing_key',
			'passkey',
			'api_key',
			'oauth',
		],
		type: 'string',
	}),
	credentials_CredentialUser: () => ({
		type: 'object',
		properties: {
			id: { type: 'string' },
			name: { type: 'string' },
			display_name: { type: 'string' },
		},
	}),
	credentials_GetMcpPromptResponse: () => ({
		required: ['messages'],
		type: 'object',
		properties: {
			description: { type: 'string' },
			messages: {
				type: 'array',
				items: { $ref: 'credentials_McpPromptMessage' },
			},
		},
	}),
	credentials_ListCredentialsResponse: () => ({
		required: ['count', 'credentials'],
		type: 'object',
		properties: {
			count: { $ref: 'Count' },
			limit: { $ref: 'Limit' },
			next_page_token: { $ref: 'PageToken' },
			credentials: {
				type: 'array',
				items: { $ref: 'credentials_CredentialItem' },
			},
		},
	}),
	credentials_ListMcpPromptsResponse: () => ({
		required: ['prompts'],
		type: 'object',
		properties: {
			prompts: { type: 'array', items: { $ref: 'credentials_McpPrompt' } },
			nextCursor: { type: 'string' },
		},
	}),
	credentials_ListMcpResourceTemplatesResponse: () => ({
		required: ['resourceTemplates'],
		type: 'object',
		properties: {
			resourceTemplates: {
				type: 'array',
				items: { $ref: 'credentials_McpResourceTemplate' },
			},
			nextCursor: { type: 'string' },
		},
	}),
	credentials_ListMcpResourcesResponse: () => ({
		required: ['resources'],
		type: 'object',
		properties: {
			resources: { type: 'array', items: { $ref: 'credentials_McpResource' } },
			nextCursor: { type: 'string' },
		},
	}),
	credentials_ListMcpToolsResponse: () => ({
		required: ['tools'],
		type: 'object',
		properties: {
			tools: { type: 'array', items: { $ref: 'credentials_McpTool' } },
			nextCursor: { type: 'string' },
		},
	}),
	credentials_McpContent: () => ({
		required: ['type'],
		type: 'object',
		properties: {
			type: { type: 'string' },
			text: { type: 'string' },
			data: { type: 'string' },
			mimeType: { type: 'string' },
			uri: { type: 'string' },
			resource: {
				additionalProperties: { description: 'Any type' },
				type: 'object',
			},
		},
	}),
	credentials_McpPrompt: () => ({
		required: ['name'],
		type: 'object',
		properties: {
			name: { type: 'string' },
			title: { type: 'string' },
			description: { type: 'string' },
			arguments: {
				type: 'array',
				items: { $ref: 'credentials_McpPromptArgument' },
			},
		},
	}),
	credentials_McpPromptArgument: () => ({
		required: ['name'],
		type: 'object',
		properties: {
			name: { type: 'string' },
			description: { type: 'string' },
			required: { type: 'boolean' },
		},
	}),
	credentials_McpPromptMessage: () => ({
		required: ['role', 'content'],
		type: 'object',
		properties: {
			role: { $ref: 'credentials_McpPromptRole' },
			content: { $ref: 'credentials_McpContent' },
		},
	}),
	credentials_McpPromptRole: () => ({
		enum: ['user', 'assistant'],
		type: 'string',
	}),
	credentials_McpResource: () => ({
		required: ['uri', 'name'],
		type: 'object',
		properties: {
			uri: { type: 'string' },
			name: { type: 'string' },
			title: { type: 'string' },
			description: { type: 'string' },
			mimeType: { type: 'string' },
			size: { type: 'integer' },
		},
	}),
	credentials_McpResourceContents: () => ({
		required: ['uri'],
		type: 'object',
		properties: {
			uri: { type: 'string' },
			mimeType: { type: 'string' },
			text: { type: 'string' },
			blob: { type: 'string' },
		},
	}),
	credentials_McpResourceTemplate: () => ({
		required: ['uriTemplate', 'name'],
		type: 'object',
		properties: {
			uriTemplate: { type: 'string' },
			name: { type: 'string' },
			title: { type: 'string' },
			description: { type: 'string' },
			mimeType: { type: 'string' },
		},
	}),
	credentials_McpTool: () => ({
		required: ['name', 'inputSchema'],
		type: 'object',
		properties: {
			name: { type: 'string' },
			title: { type: 'string' },
			description: { type: 'string' },
			inputSchema: {
				additionalProperties: { description: 'Any type' },
				type: 'object',
			},
			outputSchema: {
				additionalProperties: { description: 'Any type' },
				type: 'object',
			},
			annotations: {
				additionalProperties: { description: 'Any type' },
				type: 'object',
			},
		},
	}),
	credentials_OAuthGrantType: () => ({
		enum: ['authorization_code', 'client_credentials'],
		type: 'string',
	}),
	credentials_OAuthPublicKey: () => ({
		required: ['jwk'],
		type: 'object',
		properties: {
			jwk: {
				additionalProperties: { description: 'Any type' },
				type: 'object',
			},
		},
	}),
	credentials_OAuthStatus: () => ({
		enum: ['pending', 'active', 'needs_reauth'],
		type: 'string',
	}),
	credentials_PasswordUser: () => ({
		required: ['name'],
		type: 'object',
		properties: { name: { type: 'string' }, display_name: { type: 'string' } },
	}),
	credentials_ProxyBodyEncoding: () => ({
		enum: ['utf8', 'base64'],
		type: 'string',
	}),
	credentials_ProxyCredentialResponse: () => ({
		required: ['status', 'headers', 'body', 'body_encoding'],
		type: 'object',
		properties: {
			status: { type: 'integer' },
			headers: { additionalProperties: { type: 'string' }, type: 'object' },
			body: { type: 'string' },
			body_encoding: { $ref: 'credentials_ProxyBodyEncoding' },
		},
	}),
	credentials_ProxyMethod: () => ({
		enum: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
		type: 'string',
	}),
	credentials_PublicKeyCredentialCreationOptions: () => ({
		required: ['rp', 'user', 'challenge'],
		type: 'object',
		properties: {
			rp: { $ref: 'credentials_PublicKeyCredentialRpEntity' },
			user: { $ref: 'credentials_PublicKeyCredentialUserEntity' },
			challenge: { type: 'string' },
			pubKeyCredParams: {
				type: 'array',
				items: { $ref: 'credentials_PublicKeyCredentialParameters' },
			},
			excludeCredentials: {
				type: 'array',
				items: { $ref: 'credentials_PublicKeyCredentialDescriptor' },
			},
			extensions: {
				additionalProperties: { description: 'Any type' },
				type: 'object',
			},
		},
	}),
	credentials_PublicKeyCredentialDescriptor: () => ({
		required: ['id'],
		type: 'object',
		properties: {
			id: { type: 'string' },
			type: { type: 'string' },
			transports: { type: 'array', items: { type: 'string' } },
		},
	}),
	credentials_PublicKeyCredentialParameters: () => ({
		required: ['type', 'alg'],
		type: 'object',
		properties: { type: { type: 'string' }, alg: { type: 'integer' } },
	}),
	credentials_PublicKeyCredentialRequestOptions: () => ({
		required: ['challenge'],
		type: 'object',
		properties: {
			challenge: { type: 'string' },
			rpId: { type: 'string' },
			allowCredentials: {
				type: 'array',
				items: { $ref: 'credentials_PublicKeyCredentialDescriptor' },
			},
		},
	}),
	credentials_PublicKeyCredentialRpEntity: () => ({
		type: 'object',
		properties: { id: { type: 'string' }, name: { type: 'string' } },
	}),
	credentials_PublicKeyCredentialUserEntity: () => ({
		required: ['id'],
		type: 'object',
		properties: {
			id: { type: 'string' },
			name: { type: 'string' },
			displayName: { type: 'string' },
		},
	}),
	credentials_ReadMcpResourceResponse: () => ({
		required: ['contents'],
		type: 'object',
		properties: {
			contents: {
				type: 'array',
				items: { $ref: 'credentials_McpResourceContents' },
			},
		},
	}),
	credentials_RegisterPasskeyResponse: () => ({
		required: ['credential', 'registration'],
		type: 'object',
		properties: {
			credential: { $ref: 'credentials_Credential' },
			registration: { $ref: 'credentials_RegistrationResponse' },
		},
	}),
	credentials_RegistrationResponse: () => ({
		required: [
			'id',
			'rawId',
			'type',
			'response',
			'authenticatorAttachment',
			'clientExtensionResults',
		],
		type: 'object',
		properties: {
			id: { type: 'string' },
			rawId: { type: 'string' },
			type: { enum: ['public-key'], type: 'string' },
			response: { $ref: 'credentials_AuthenticatorAttestationResponse' },
			authenticatorAttachment: { enum: ['platform'], type: 'string' },
			clientExtensionResults: {
				additionalProperties: { description: 'Any type' },
				type: 'object',
			},
		},
	}),
	credentials_RetrieveCredentialResponse: () => ({
		oneOf: [
			{
				required: ['type', 'user', 'password'],
				type: 'object',
				properties: {
					type: {
						description: 'Discriminator value: password',
						enum: ['password'],
						type: 'string',
					},
					user: { $ref: 'credentials_CredentialUser' },
					password: { type: 'string' },
				},
			},
			{
				required: ['type', 'code', 'expires_at'],
				type: 'object',
				properties: {
					type: {
						description: 'Discriminator value: totp',
						enum: ['totp'],
						type: 'string',
					},
					code: { type: 'string' },
					expires_at: { type: 'string' },
				},
			},
			{
				required: ['type', 'value'],
				type: 'object',
				properties: {
					type: {
						description: 'Discriminator value: secret',
						enum: ['secret'],
						type: 'string',
					},
					value: { type: 'string' },
				},
			},
		],
	}),
	credentials_SignCredentialResponse: () => ({
		required: ['type', 'signature', 'algorithm', 'version'],
		type: 'object',
		properties: {
			type: { enum: ['signing_key'], type: 'string' },
			signature: { type: 'string' },
			algorithm: { $ref: 'credentials_SigningAlgorithm' },
			version: { type: 'integer' },
		},
	}),
	credentials_SigningAlgorithm: () => ({
		enum: ['ECDSA_SHA_256', 'ED25519'],
		type: 'string',
	}),
	credentials_TotpAlgorithm: () => ({
		enum: ['SHA1', 'SHA256', 'SHA512'],
		type: 'string',
	}),
	credentials_TotpSettings: () => ({
		type: 'object',
		properties: {
			algorithm: { $ref: 'credentials_TotpAlgorithm' },
			digits: { type: 'integer' },
			period: { type: 'integer' },
			issuer: { type: 'string' },
		},
	}),
	credentials_TotpUser: () => ({
		type: 'object',
		properties: { name: { type: 'string' }, display_name: { type: 'string' } },
	}),
	credentials_UpdateCredentialRp: () => ({
		type: 'object',
		properties: { name: { nullable: true, type: 'string' } },
	}),
	credentials_UpdateCredentialTotp: () => ({
		type: 'object',
		properties: { issuer: { nullable: true, type: 'string' } },
	}),
	credentials_UpdateCredentialUser: () => ({
		type: 'object',
		properties: {
			name: { nullable: true, type: 'string' },
			display_name: { nullable: true, type: 'string' },
		},
	}),
	domains_ClientId: () => ({
		description: 'Client ID of domain.',
		type: 'string',
	}),
	domains_Domain: () => ({
		required: [
			'domain_id',
			'domain',
			'status',
			'feedback_enabled',
			'subdomains_enabled',
			'tracking_enabled',
			'records',
			'updated_at',
			'created_at',
		],
		type: 'object',
		properties: {
			pod_id: { $ref: 'pods_PodId' },
			domain_id: { $ref: 'domains_DomainId' },
			domain: { $ref: 'domains_DomainName' },
			status: { $ref: 'domains_Status' },
			reason: {
				description:
					'Why the domain is not (yet) VERIFIED, when known. `dns_records_missing` / `dns_records_invalid` point at the DNS records. The `ses_*` values mean the records look right and sending-infrastructure validation has not converged: `ses_dkim_pending` / `ses_mail_from_pending` (still checking), `ses_dkim_temporary_failure` / `ses_mail_from_temporary_failure` (a transient error the infrastructure keeps retrying on its own — usually resolves without changes), `ses_dkim_failed` / `ses_mail_from_failed`...',
				type: 'string',
			},
			feedback_enabled: { $ref: 'domains_FeedbackEnabled' },
			inbound_enabled: {
				description:
					'Absent on domains created before this field existed; those receive email.',
				$ref: 'domains_InboundEnabled',
			},
			subdomains_enabled: { $ref: 'domains_SubdomainsEnabled' },
			tracking_enabled: { $ref: 'domains_TrackingEnabled' },
			tracking_status: {
				description: 'Present when `tracking_enabled` is true.',
				$ref: 'domains_TrackingStatus',
			},
			tracking_reason: {
				description:
					"Why open tracking is not (yet) VERIFIED, when known. `dns_records_missing` / `dns_records_invalid` point at the `link.<domain>` CNAME. `caa_blocked` means the domain's CAA records leave Amazon out: add the `CAA` record listed in `records`, and AgentMail retries the certificate on its own within a few minutes. `certificate_failed` means the certificate was refused; fix the DNS, then turn tracking off and back on. Absent when `tracking_status` is VERIFIED.",
				type: 'string',
			},
			records: {
				description:
					"A list of DNS records for the domain. Includes the apex MX record unless `inbound_enabled` is false, and a wildcard MX record (`*.<domain>`) when `subdomains_enabled` is true. When `tracking_enabled` is true it also lists the `link.<domain>` CNAME and, if the domain's CAA records restrict issuance, a `CAA` record. Those two are for open tracking only: they feed `tracking_status` and do not affect `status`.",
				type: 'array',
				items: { $ref: 'domains_VerificationRecord' },
			},
			client_id: { $ref: 'domains_ClientId' },
			updated_at: {
				description: 'Time at which the domain was last updated.',
				type: 'string',
			},
			created_at: {
				description: 'Time at which the domain was created.',
				type: 'string',
			},
		},
	}),
	domains_DomainId: () => ({
		description: 'The ID of the domain.',
		type: 'string',
	}),
	domains_DomainItem: () => ({
		required: [
			'domain_id',
			'domain',
			'feedback_enabled',
			'subdomains_enabled',
			'tracking_enabled',
			'updated_at',
			'created_at',
		],
		type: 'object',
		properties: {
			pod_id: { $ref: 'pods_PodId' },
			domain_id: { $ref: 'domains_DomainId' },
			domain: { $ref: 'domains_DomainName' },
			feedback_enabled: { $ref: 'domains_FeedbackEnabled' },
			inbound_enabled: {
				description:
					'Absent on domains created before this field existed; those receive email.',
				$ref: 'domains_InboundEnabled',
			},
			subdomains_enabled: { $ref: 'domains_SubdomainsEnabled' },
			tracking_enabled: { $ref: 'domains_TrackingEnabled' },
			client_id: { $ref: 'domains_ClientId' },
			updated_at: {
				description: 'Time at which the domain was last updated.',
				type: 'string',
			},
			created_at: {
				description: 'Time at which the domain was created.',
				type: 'string',
			},
		},
	}),
	domains_DomainName: () => ({
		description: 'The name of the domain (e.g., `example.com`).',
		type: 'string',
	}),
	domains_FeedbackEnabled: () => ({
		description: 'Bounce and complaint notifications are sent to your inboxes.',
		type: 'boolean',
	}),
	domains_GetSetupLinkResponse: () => ({
		required: ['supported'],
		type: 'object',
		properties: {
			supported: {
				description:
					"Whether one-click setup is available for this domain. `false` means the domain's DNS provider does not support Domain Connect (or does not carry the AgentMail template yet) — add the domain's `records` manually instead.",
				type: 'boolean',
			},
			provider_name: {
				description:
					"Display name of the domain's DNS provider, for the setup button label.",
				type: 'string',
			},
			url: {
				description:
					'The signed Domain Connect apply URL. Open it in a browser: the domain owner signs in at their DNS provider, reviews the records, and approves — the provider writes them.',
				type: 'string',
			},
			width: {
				description: 'Suggested popup width from the provider, in pixels.',
				type: 'integer',
			},
			height: {
				description: 'Suggested popup height from the provider, in pixels.',
				type: 'integer',
			},
			state: {
				description:
					"Opaque value echoed back on the provider's redirect. Store it before opening the URL and compare on return to tie the redirect to this request.",
				type: 'string',
			},
			conflicting_provider: {
				description:
					"Set when the domain currently has another email provider's MX records (for example Google Workspace). Applying the template would replace them — warn before proceeding.",
				type: 'string',
			},
		},
	}),
	domains_InboundEnabled: () => ({
		description:
			"Receive email for this domain. Defaults to `true`. Set `false` for a send-only domain: the apex MX record is not required and is omitted from `records`, so the domain's existing email provider keeps receiving its mail. Inboxes on a send-only domain can still send.",
		type: 'boolean',
	}),
	domains_IncludeOrganization: () => ({
		description:
			"In pod scope, set to `true` to include organization domains shared by all pods alongside the current pod's domains. Domains assigned to other pods stay excluded. Defaults to `false`. Has no effect in organization scope.",
		type: 'boolean',
	}),
	domains_ListDomainsResponse: () => ({
		required: ['count', 'domains'],
		type: 'object',
		properties: {
			count: { $ref: 'Count' },
			limit: { $ref: 'Limit' },
			next_page_token: { $ref: 'PageToken' },
			domains: { type: 'array', items: { $ref: 'domains_DomainItem' } },
		},
	}),
	domains_RecordStatus: () => ({
		enum: ['MISSING', 'INVALID', 'VALID'],
		type: 'string',
	}),
	domains_RecordType: () => ({
		enum: ['TXT', 'CNAME', 'MX', 'CAA'],
		type: 'string',
	}),
	domains_Status: () => ({
		description: 'The verification status of the domain.',
		$ref: 'domains_VerificationStatus',
	}),
	domains_SubdomainsEnabled: () => ({
		description:
			'Allow inboxes on any subdomain of this domain. Adds a required wildcard MX record (`*.<domain>`) to `records`.',
		type: 'boolean',
	}),
	domains_TrackingEnabled: () => ({
		description:
			"Serve open tracking pixels from this domain. Adds a `link.<domain>` CNAME record to `records`. Open tracking reports its readiness in `tracking_status` and never changes the domain's `status`. Sends with `track_opens` are accepted once `tracking_status` is `VERIFIED`.",
		type: 'boolean',
	}),
	domains_TrackingStatus: () => ({
		description:
			"Whether open tracking is ready on this domain, independent of the domain's `status`. `PENDING`: the `link.<domain>` CNAME is not published yet. `INVALID`: the CNAME is wrong, or the domain's CAA records do not allow Amazon to issue its certificate. `VERIFYING`: the certificate is being issued. `VERIFIED`: `track_opens` can be used. `FAILED`: the certificate was refused; turn tracking off and back on to request a new one.",
		$ref: 'domains_VerificationStatus',
	}),
	domains_VerificationRecord: () => ({
		required: ['type', 'name', 'value', 'status'],
		type: 'object',
		properties: {
			type: {
				description:
					"The type of the DNS record. A `CAA` record is listed only when open tracking is on and the domain's CAA records restrict which certificate authorities may issue for it: add it next to the existing CAA records, not in place of them.",
				$ref: 'domains_RecordType',
			},
			name: { description: 'The name or host of the record.', type: 'string' },
			value: { description: 'The value of the record.', type: 'string' },
			status: {
				description: 'The verification status of this specific record.',
				$ref: 'domains_RecordStatus',
			},
			priority: {
				description: 'The priority of the MX record.',
				type: 'integer',
			},
			reason: {
				description:
					'Why the record is INVALID, when known. `duplicate_records` means the expected value is present but extra records coexist at the same name; `value_mismatch` means a record exists but does not match the expected value.',
				type: 'string',
			},
		},
	}),
	domains_VerificationStatus: () => ({
		enum: [
			'NOT_STARTED',
			'PENDING',
			'INVALID',
			'FAILED',
			'VERIFYING',
			'VERIFIED',
		],
		type: 'string',
	}),
	drafts_Draft: () => ({
		required: ['inbox_id', 'draft_id', 'labels', 'updated_at', 'created_at'],
		type: 'object',
		properties: {
			inbox_id: { $ref: 'inboxes_InboxId' },
			draft_id: { $ref: 'drafts_DraftId' },
			client_id: { $ref: 'drafts_DraftClientId' },
			labels: { $ref: 'drafts_DraftLabels' },
			reply_to: { $ref: 'drafts_DraftReplyTo' },
			to: { $ref: 'drafts_DraftTo' },
			cc: { $ref: 'drafts_DraftCc' },
			bcc: { $ref: 'drafts_DraftBcc' },
			subject: { $ref: 'drafts_DraftSubject' },
			preview: { $ref: 'drafts_DraftPreview' },
			text: { $ref: 'drafts_DraftText' },
			html: { $ref: 'drafts_DraftHtml' },
			attachments: { $ref: 'drafts_DraftAttachments' },
			in_reply_to: { $ref: 'drafts_DraftInReplyTo' },
			forward_of: { $ref: 'drafts_DraftForwardOf' },
			references: {
				description: 'IDs of previous messages in thread.',
				type: 'array',
				items: { type: 'string' },
			},
			send_status: { $ref: 'drafts_DraftSendStatus' },
			send_at: { $ref: 'drafts_DraftSendAt' },
			updated_at: { $ref: 'drafts_DraftUpdatedAt' },
			created_at: {
				description: 'Time at which draft was created.',
				type: 'string',
			},
		},
	}),
	drafts_DraftAttachments: () => ({
		description: 'Attachments in draft.',
		type: 'array',
		items: { $ref: 'attachments_Attachment' },
	}),
	drafts_DraftBcc: () => ({
		description:
			'Addresses of BCC recipients. In format `username@domain.com` or `Display Name <username@domain.com>`.',
		type: 'array',
		items: { type: 'string' },
	}),
	drafts_DraftCc: () => ({
		description:
			'Addresses of CC recipients. In format `username@domain.com` or `Display Name <username@domain.com>`.',
		type: 'array',
		items: { type: 'string' },
	}),
	drafts_DraftClientId: () => ({
		description: 'Client ID of draft.',
		type: 'string',
	}),
	drafts_DraftForwardOf: () => ({
		description: 'ID of message being forwarded.',
		type: 'string',
	}),
	drafts_DraftHtml: () => ({
		description: 'HTML body of draft.',
		type: 'string',
	}),
	drafts_DraftId: () => ({ description: 'ID of draft.', type: 'string' }),
	drafts_DraftInReplyTo: () => ({
		description: 'ID of message being replied to.',
		type: 'string',
	}),
	drafts_DraftItem: () => ({
		required: ['inbox_id', 'draft_id', 'labels', 'updated_at'],
		type: 'object',
		properties: {
			inbox_id: { $ref: 'inboxes_InboxId' },
			draft_id: { $ref: 'drafts_DraftId' },
			labels: { $ref: 'drafts_DraftLabels' },
			to: { $ref: 'drafts_DraftTo' },
			cc: { $ref: 'drafts_DraftCc' },
			bcc: { $ref: 'drafts_DraftBcc' },
			subject: { $ref: 'drafts_DraftSubject' },
			preview: { $ref: 'drafts_DraftPreview' },
			attachments: { $ref: 'drafts_DraftAttachments' },
			in_reply_to: { $ref: 'drafts_DraftInReplyTo' },
			forward_of: { $ref: 'drafts_DraftForwardOf' },
			send_status: { $ref: 'drafts_DraftSendStatus' },
			send_at: { $ref: 'drafts_DraftSendAt' },
			updated_at: { $ref: 'drafts_DraftUpdatedAt' },
		},
	}),
	drafts_DraftLabels: () => ({
		description: 'Labels of draft.',
		type: 'array',
		items: { type: 'string' },
	}),
	drafts_DraftPreview: () => ({
		description: 'Text preview of draft.',
		type: 'string',
	}),
	drafts_DraftReplyAll: () => ({
		description: 'Reply to all recipients of the original message.',
		type: 'boolean',
	}),
	drafts_DraftReplyTo: () => ({
		description:
			'Reply-to addresses. In format `username@domain.com` or `Display Name <username@domain.com>`.',
		type: 'array',
		items: { type: 'string' },
	}),
	drafts_DraftSendAt: () => ({
		description: 'Time at which to schedule send draft.',
		type: 'string',
	}),
	drafts_DraftSendStatus: () => ({
		description: 'Schedule send status of draft.',
		enum: ['scheduled', 'sending', 'failed'],
		type: 'string',
	}),
	drafts_DraftSubject: () => ({
		description: 'Subject of draft.',
		type: 'string',
	}),
	drafts_DraftText: () => ({
		description: 'Plain text body of draft.',
		type: 'string',
	}),
	drafts_DraftTo: () => ({
		description:
			'Addresses of recipients. In format `username@domain.com` or `Display Name <username@domain.com>`.',
		type: 'array',
		items: { type: 'string' },
	}),
	drafts_DraftUpdatedAt: () => ({
		description: 'Time at which draft was last updated.',
		type: 'string',
	}),
	drafts_ListDraftsResponse: () => ({
		required: ['count', 'drafts'],
		type: 'object',
		properties: {
			count: { $ref: 'Count' },
			limit: { $ref: 'Limit' },
			next_page_token: { $ref: 'PageToken' },
			drafts: {
				description: 'Ordered by `updated_at` descending.',
				type: 'array',
				items: { $ref: 'drafts_DraftItem' },
			},
		},
	}),
	events_Bounce: () => ({
		required: [
			'inbox_id',
			'thread_id',
			'message_id',
			'timestamp',
			'type',
			'sub_type',
			'recipients',
		],
		type: 'object',
		properties: {
			inbox_id: { $ref: 'inboxes_InboxId' },
			thread_id: { $ref: 'threads_ThreadId' },
			message_id: { $ref: 'messages_MessageId' },
			timestamp: { $ref: 'events_Timestamp' },
			type: { description: 'Bounce type.', type: 'string' },
			sub_type: { description: 'Bounce sub-type.', type: 'string' },
			recipients: {
				description: 'Bounced recipients.',
				type: 'array',
				items: { $ref: 'events_Recipient' },
			},
		},
	}),
	events_CalendarEventCreatedEvent: () => ({
		description:
			'An event was created, through the API or from an invitation the inbox received. Also sent when one date of a recurring event is edited for the first time; `calendar_event` is then that date.',
		required: ['type', 'event_type', 'event_id', 'inbox_id', 'calendar_event'],
		type: 'object',
		properties: {
			type: { enum: ['event'], type: 'string' },
			event_type: { enum: ['calendar.event.created'], type: 'string' },
			event_id: {
				description:
					'Equals the `operation_id` returned by the request that made the change.',
				$ref: 'events_EventId',
			},
			inbox_id: { $ref: 'inboxes_InboxId' },
			calendar_event: { $ref: 'calendar_CalendarEvent' },
		},
	}),
	events_CalendarEventDeletedEvent: () => ({
		description:
			'A one-off or recurring event was deleted. `calendar_event` is the event as it was. Cancelling dates of a recurring event sends `calendar.event.updated` instead.',
		required: ['type', 'event_type', 'event_id', 'inbox_id', 'calendar_event'],
		type: 'object',
		properties: {
			type: { enum: ['event'], type: 'string' },
			event_type: { enum: ['calendar.event.deleted'], type: 'string' },
			event_id: {
				description:
					'Equals the `deletion_id` returned by the request that made the change.',
				$ref: 'events_EventId',
			},
			inbox_id: { $ref: 'inboxes_InboxId' },
			calendar_event: { $ref: 'calendar_CalendarEvent' },
		},
	}),
	events_CalendarEventEndingEvent: () => ({
		description:
			'An event, or one date of a recurring event, has ended. Usually sent within a minute after `scheduled_at`. Retries carry the same `event_id` and an identical body.',
		required: [
			'type',
			'event_type',
			'event_id',
			'inbox_id',
			'calendar_event',
			'scheduled_at',
		],
		type: 'object',
		properties: {
			type: { enum: ['event'], type: 'string' },
			event_type: { enum: ['calendar.event.ending'], type: 'string' },
			event_id: {
				description:
					'Stable for this date and boundary. Use it to deduplicate deliveries.',
				$ref: 'events_EventId',
			},
			inbox_id: { $ref: 'inboxes_InboxId' },
			calendar_event: {
				description:
					'The event or date as it stood when the boundary was first processed.',
				$ref: 'calendar_CalendarEvent',
			},
			scheduled_at: {
				description: "The end this webhook is for (the event's `end_at`).",
				type: 'string',
			},
		},
	}),
	events_CalendarEventPrevious: () => ({
		description:
			'The values that a `calendar.event.updated` change replaced, for the fields it changed. Only changed fields appear; a field that had no value before the change is absent.',
		type: 'object',
		properties: {
			title: { type: 'string' },
			description: { type: 'string' },
			location: { type: 'string' },
			metadata: { description: 'Any type' },
			status: { $ref: 'calendar_CalendarEventStatus' },
			all_day: { type: 'boolean' },
			start: { $ref: 'calendar_WallTime' },
			end: { $ref: 'calendar_WallTime' },
			timezone: { $ref: 'calendar_IanaTimezone' },
			duration_mode: { $ref: 'calendar_DurationMode' },
			recurrence: { $ref: 'calendar_Recurrence' },
			attendees: { type: 'array', items: { $ref: 'calendar_Attendee' } },
		},
	}),
	events_CalendarEventRespondedEvent: () => ({
		description:
			"An attendee's response changed: the inbox responded with the respond endpoint, or an attendee replied by email to an invitation the inbox sent. `calendar_event.attendees` holds the new statuses.",
		required: ['type', 'event_type', 'event_id', 'inbox_id', 'calendar_event'],
		type: 'object',
		properties: {
			type: { enum: ['event'], type: 'string' },
			event_type: { enum: ['calendar.event.responded'], type: 'string' },
			event_id: { $ref: 'events_EventId' },
			inbox_id: { $ref: 'inboxes_InboxId' },
			calendar_event: { $ref: 'calendar_CalendarEvent' },
		},
	}),
	events_CalendarEventStartingEvent: () => ({
		description:
			'An event, or one date of a recurring event, has started. Usually sent within a minute after `scheduled_at`. If a date is first picked up after it has already ended and more than 5 minutes after its start (for example, an event created entirely in the past), neither its `calendar.event.starting` nor its `calendar.event.ending` is sent. Retries carry the same `event_id` and an identical body.',
		required: [
			'type',
			'event_type',
			'event_id',
			'inbox_id',
			'calendar_event',
			'scheduled_at',
		],
		type: 'object',
		properties: {
			type: { enum: ['event'], type: 'string' },
			event_type: { enum: ['calendar.event.starting'], type: 'string' },
			event_id: {
				description:
					'Stable for this date and boundary. Use it to deduplicate deliveries.',
				$ref: 'events_EventId',
			},
			inbox_id: { $ref: 'inboxes_InboxId' },
			calendar_event: {
				description:
					'The event or date as it stood when the boundary was first processed.',
				$ref: 'calendar_CalendarEvent',
			},
			scheduled_at: {
				description: "The start this webhook is for (the event's `start_at`).",
				type: 'string',
			},
		},
	}),
	events_CalendarEventUpdatedEvent: () => ({
		description:
			'An event, or one or more dates of a recurring event, changed. `calendar_event` is the event (or the date) after the change. Cancelling dates with a delete on a dated ID also sends this event, with the cancelled date as `calendar_event`.',
		required: ['type', 'event_type', 'event_id', 'inbox_id', 'calendar_event'],
		type: 'object',
		properties: {
			type: { enum: ['event'], type: 'string' },
			event_type: { enum: ['calendar.event.updated'], type: 'string' },
			event_id: {
				description:
					'Equals the `operation_id` returned by the request that made the change.',
				$ref: 'events_EventId',
			},
			inbox_id: { $ref: 'inboxes_InboxId' },
			calendar_event: { $ref: 'calendar_CalendarEvent' },
			previous: {
				description:
					'For changes to a one-off or series event, the prior values of the fields that changed.',
				$ref: 'events_CalendarEventPrevious',
			},
		},
	}),
	events_Complaint: () => ({
		required: [
			'inbox_id',
			'thread_id',
			'message_id',
			'timestamp',
			'type',
			'sub_type',
			'recipients',
		],
		type: 'object',
		properties: {
			inbox_id: { $ref: 'inboxes_InboxId' },
			thread_id: { $ref: 'threads_ThreadId' },
			message_id: { $ref: 'messages_MessageId' },
			timestamp: { $ref: 'events_Timestamp' },
			type: { description: 'Complaint type.', type: 'string' },
			sub_type: { description: 'Complaint sub-type.', type: 'string' },
			recipients: {
				description: 'Complained recipients.',
				type: 'array',
				items: { type: 'string' },
			},
		},
	}),
	events_Delivery: () => ({
		required: [
			'inbox_id',
			'thread_id',
			'message_id',
			'timestamp',
			'recipients',
		],
		type: 'object',
		properties: {
			inbox_id: { $ref: 'inboxes_InboxId' },
			thread_id: { $ref: 'threads_ThreadId' },
			message_id: { $ref: 'messages_MessageId' },
			timestamp: { $ref: 'events_Timestamp' },
			recipients: {
				description: 'Delivered recipients.',
				type: 'array',
				items: { type: 'string' },
			},
		},
	}),
	events_DomainVerifiedEvent: () => ({
		required: ['type', 'event_type', 'event_id', 'domain'],
		type: 'object',
		properties: {
			type: { enum: ['event'], type: 'string' },
			event_type: { enum: ['domain.verified'], type: 'string' },
			event_id: { $ref: 'events_EventId' },
			domain: { $ref: 'domains_Domain' },
		},
	}),
	events_EventId: () => ({
		description:
			'ID of the event. It is the same on every retry and redelivery of the event and on every webhook or WebSocket subscription that receives it, so use it to deduplicate. The format varies by event type; treat it as an opaque string.',
		type: 'string',
	}),
	events_EventType: () => ({
		enum: [
			'message.received',
			'message.received.spam',
			'message.received.blocked',
			'message.received.unauthenticated',
			'message.security.completed',
			'message.security.review',
			'message.security.override',
			'message.sent',
			'message.delivered',
			'message.bounced',
			'message.complained',
			'message.rejected',
			'message.opened',
			'domain.verified',
			'audit_log.created',
			'calendar.event.created',
			'calendar.event.updated',
			'calendar.event.deleted',
			'calendar.event.responded',
			'calendar.event.starting',
			'calendar.event.ending',
		],
		type: 'string',
	}),
	events_EventTypes: () => ({
		description: 'Event types for which to send events.',
		type: 'array',
		items: { $ref: 'events_EventType' },
	}),
	events_InboxIds: () => ({
		description: 'Inboxes for which to send events.',
		type: 'array',
		items: { type: 'string' },
	}),
	events_MessageBouncedEvent: () => ({
		required: ['type', 'event_type', 'event_id', 'bounce'],
		type: 'object',
		properties: {
			type: { enum: ['event'], type: 'string' },
			event_type: { enum: ['message.bounced'], type: 'string' },
			event_id: { $ref: 'events_EventId' },
			bounce: { $ref: 'events_Bounce' },
		},
	}),
	events_MessageComplainedEvent: () => ({
		required: ['type', 'event_type', 'event_id', 'complaint'],
		type: 'object',
		properties: {
			type: { enum: ['event'], type: 'string' },
			event_type: { enum: ['message.complained'], type: 'string' },
			event_id: { $ref: 'events_EventId' },
			complaint: { $ref: 'events_Complaint' },
		},
	}),
	events_MessageDeliveredEvent: () => ({
		required: ['type', 'event_type', 'event_id', 'delivery'],
		type: 'object',
		properties: {
			type: { enum: ['event'], type: 'string' },
			event_type: { enum: ['message.delivered'], type: 'string' },
			event_id: { $ref: 'events_EventId' },
			delivery: { $ref: 'events_Delivery' },
		},
	}),
	events_MessageOpenedEvent: () => ({
		description:
			'A tracked message was opened for the first time. Sent once per message: repeat opens do not resend it.',
		required: ['type', 'event_type', 'event_id', 'open'],
		type: 'object',
		properties: {
			type: { enum: ['event'], type: 'string' },
			event_type: { enum: ['message.opened'], type: 'string' },
			event_id: { $ref: 'events_EventId' },
			open: { $ref: 'events_Open' },
		},
	}),
	events_MessageReceivedEvent: () => ({
		description:
			'A message was received. Spam, blocked, and unauthenticated received-message events use the same payload shape with different `event_type` values.',
		required: ['type', 'event_type', 'event_id', 'message', 'thread'],
		type: 'object',
		properties: {
			type: { enum: ['event'], type: 'string' },
			event_type: { $ref: 'events_MessageReceivedEventType' },
			event_id: { $ref: 'events_EventId' },
			message: { $ref: 'events_ReceivedMessage' },
			thread: { $ref: 'threads_ThreadItem' },
		},
	}),
	events_MessageReceivedEventType: () => ({
		enum: [
			'message.received',
			'message.received.spam',
			'message.received.blocked',
			'message.received.unauthenticated',
		],
		type: 'string',
	}),
	events_MessageRejectedEvent: () => ({
		required: ['type', 'event_type', 'event_id', 'reject'],
		type: 'object',
		properties: {
			type: { enum: ['event'], type: 'string' },
			event_type: { enum: ['message.rejected'], type: 'string' },
			event_id: { $ref: 'events_EventId' },
			reject: { $ref: 'events_Reject' },
		},
	}),
	events_MessageSecurity: () => ({
		description:
			'The message an Agent Armor result is for. Fetch the message for its content.',
		required: ['organization_id', 'inbox_id', 'message_id', 'agent_armor'],
		type: 'object',
		properties: {
			organization_id: { $ref: 'OrganizationId' },
			inbox_id: { $ref: 'inboxes_InboxId' },
			message_id: { $ref: 'messages_MessageId' },
			agent_armor: { $ref: 'agentArmor_AgentArmorCompletedEventResult' },
		},
	}),
	events_MessageSecurityCompletedEvent: () => ({
		description:
			'Agent Armor reached a verdict on a received message. Sent only in monitor mode, and only for `complete` results: an `unavailable` result sends no event. Sent once per message and inbox; `event_id` is stable, so use it to deduplicate. Not sent for messages labeled `spam`, `blocked`, `unauthenticated`, or `trash`: read those through the API.',
		required: ['type', 'event_type', 'event_id', 'message'],
		type: 'object',
		properties: {
			type: { enum: ['event'], type: 'string' },
			event_type: { enum: ['message.security.completed'], type: 'string' },
			event_id: { $ref: 'events_EventId' },
			message: { $ref: 'events_MessageSecurity' },
		},
	}),
	events_MessageSecurityOverride: () => ({
		description:
			'The message someone released, and the record of the release. Fetch the message for its content.',
		required: ['organization_id', 'inbox_id', 'message_id', 'manual_override'],
		type: 'object',
		properties: {
			organization_id: { $ref: 'OrganizationId' },
			inbox_id: { $ref: 'inboxes_InboxId' },
			message_id: { $ref: 'messages_MessageId' },
			manual_override: { $ref: 'agentArmor_AgentArmorManualOverride' },
		},
	}),
	events_MessageSecurityOverrideEvent: () => ({
		description:
			'Someone released a message Agent Armor held for review. Its `message.received` is sent to your agents as well, and the two can arrive in either order. Sent once per message and inbox; `event_id` is stable. Not sent for messages labeled `spam`, `blocked`, `unauthenticated`, or `trash`.',
		required: ['type', 'event_type', 'event_id', 'message'],
		type: 'object',
		properties: {
			type: { enum: ['event'], type: 'string' },
			event_type: { enum: ['message.security.override'], type: 'string' },
			event_id: { $ref: 'events_EventId' },
			message: { $ref: 'events_MessageSecurityOverride' },
		},
	}),
	events_MessageSecurityReviewEvent: () => ({
		description:
			'In hold mode, Agent Armor held a received message for review: your agents are not sent its `message.received` until someone releases it. The message carries the `agent-armor-held` label until then. Sent once per message and inbox; `event_id` is stable. Not sent for messages labeled `spam`, `blocked`, `unauthenticated`, or `trash`: list held mail by the `agent-armor-held` label instead.',
		required: ['type', 'event_type', 'event_id', 'message'],
		type: 'object',
		properties: {
			type: { enum: ['event'], type: 'string' },
			event_type: { enum: ['message.security.review'], type: 'string' },
			event_id: { $ref: 'events_EventId' },
			message: { $ref: 'events_MessageSecurity' },
		},
	}),
	events_MessageSentEvent: () => ({
		required: ['type', 'event_type', 'event_id', 'send'],
		type: 'object',
		properties: {
			type: { enum: ['event'], type: 'string' },
			event_type: { enum: ['message.sent'], type: 'string' },
			event_id: { $ref: 'events_EventId' },
			send: { $ref: 'events_Send' },
		},
	}),
	events_Open: () => ({
		required: ['inbox_id', 'thread_id', 'message_id', 'timestamp'],
		type: 'object',
		properties: {
			inbox_id: { $ref: 'inboxes_InboxId' },
			thread_id: { $ref: 'threads_ThreadId' },
			message_id: { $ref: 'messages_MessageId' },
			timestamp: { $ref: 'events_Timestamp' },
		},
	}),
	events_PodIds: () => ({
		description: 'Pods for which to send events.',
		type: 'array',
		items: { type: 'string' },
	}),
	events_ReceivedMessage: () => ({
		description:
			'The received message. The body (`text`, `html`, `extracted_text`, and `extracted_html`) is included inline only when it is small enough. Webhooks omit it when the stored body is larger than 64 KiB; WebSocket events also omit it when the serialized event would be larger than 30 KiB. When the body is omitted, `body_url` and `body_expires_at` are set instead.',
		required: [
			'inbox_id',
			'thread_id',
			'message_id',
			'labels',
			'timestamp',
			'from',
			'to',
			'size',
			'updated_at',
			'created_at',
		],
		type: 'object',
		properties: {
			inbox_id: { $ref: 'inboxes_InboxId' },
			thread_id: { $ref: 'threads_ThreadId' },
			message_id: { $ref: 'messages_MessageId' },
			labels: { $ref: 'messages_MessageLabels' },
			timestamp: { $ref: 'messages_MessageTimestamp' },
			from: { $ref: 'messages_MessageFrom' },
			reply_to: {
				description:
					'Reply-to addresses. In format `username@domain.com` or `Display Name <username@domain.com>`.',
				type: 'array',
				items: { type: 'string' },
			},
			to: { $ref: 'messages_MessageTo' },
			cc: { $ref: 'messages_MessageCc' },
			bcc: { $ref: 'messages_MessageBcc' },
			subject: { $ref: 'messages_MessageSubject' },
			preview: { $ref: 'messages_MessagePreview' },
			text: { $ref: 'messages_MessageText' },
			html: { $ref: 'messages_MessageHtml' },
			extracted_text: {
				description: 'Extracted new text content.',
				type: 'string',
			},
			extracted_html: {
				description: 'Extracted new HTML content.',
				type: 'string',
			},
			attachments: { $ref: 'messages_MessageAttachments' },
			in_reply_to: { $ref: 'messages_MessageInReplyTo' },
			calendar_event_id: { $ref: 'messages_MessageCalendarEventId' },
			track_opens: { $ref: 'messages_MessageTrackOpens' },
			opened_at: { $ref: 'messages_MessageOpenedAt' },
			references: { $ref: 'messages_MessageReferences' },
			headers: { $ref: 'messages_MessageHeaders' },
			authentication_results: { $ref: 'messages_MessageAuthenticationResults' },
			smart_label_scores: { $ref: 'messages_MessageSmartLabelScores' },
			agent_armor: { $ref: 'agentArmor_AgentArmorResult' },
			size: { $ref: 'messages_MessageSize' },
			updated_at: { $ref: 'messages_MessageUpdatedAt' },
			created_at: { $ref: 'messages_MessageCreatedAt' },
			body_url: {
				description:
					'Pre-signed URL that downloads the stored body as a JSON object including `text`, `html`, `extracted_text`, and `extracted_html`. Present only when the body is omitted from the event. Valid until `body_expires_at`, one hour after the event was built. The body stays available through the get message endpoint after the URL expires.',
				type: 'string',
			},
			body_expires_at: {
				description:
					'Time at which `body_url` expires. Present only with `body_url`.',
				type: 'string',
			},
		},
	}),
	events_Recipient: () => ({
		required: ['address', 'status'],
		type: 'object',
		properties: {
			address: { description: 'Recipient address.', type: 'string' },
			status: { description: 'Recipient status.', type: 'string' },
		},
	}),
	events_Reject: () => ({
		required: ['inbox_id', 'thread_id', 'message_id', 'timestamp', 'reason'],
		type: 'object',
		properties: {
			inbox_id: { $ref: 'inboxes_InboxId' },
			thread_id: { $ref: 'threads_ThreadId' },
			message_id: { $ref: 'messages_MessageId' },
			timestamp: { $ref: 'events_Timestamp' },
			reason: { description: 'Reject reason.', type: 'string' },
		},
	}),
	events_Send: () => ({
		required: [
			'inbox_id',
			'thread_id',
			'message_id',
			'timestamp',
			'recipients',
		],
		type: 'object',
		properties: {
			inbox_id: { $ref: 'inboxes_InboxId' },
			thread_id: { $ref: 'threads_ThreadId' },
			message_id: { $ref: 'messages_MessageId' },
			timestamp: { $ref: 'events_Timestamp' },
			recipients: {
				description: 'Sent recipients.',
				type: 'array',
				items: { type: 'string' },
			},
		},
	}),
	events_Timestamp: () => ({
		description: 'Timestamp of event.',
		type: 'string',
	}),
	files_CreateFileResponse: () => ({
		description:
			'The created file. A pending file carries `upload`; a create that returns an existing `ready` file does not.',
		required: [
			'file_id',
			'inbox_id',
			'email',
			'path',
			'name',
			'size',
			'content_type',
			'sha256',
			'status',
			'created_at',
			'updated_at',
		],
		type: 'object',
		properties: {
			file_id: { $ref: 'files_FileId' },
			inbox_id: { $ref: 'inboxes_InboxId' },
			email: { $ref: 'inboxes_Email' },
			path: { $ref: 'files_FilePath' },
			name: { $ref: 'files_FileName' },
			size: { $ref: 'files_FileSize' },
			content_type: { $ref: 'files_FileContentType' },
			sha256: { $ref: 'files_FileSha256' },
			status: { $ref: 'files_FileStatus' },
			created_at: { description: 'When the file was created.', type: 'string' },
			updated_at: {
				description:
					'When the file last changed, such as when its upload was completed.',
				type: 'string',
			},
			expires_at: { $ref: 'files_FileExpiresAt' },
			download_url: {
				description:
					"A signed URL that downloads the file's bytes, named by `name`. No API key is needed to use it, so treat it as a secret. It works until `download_expires_at`, at most an hour, even after the file is deleted. Get the file again for a fresh one.",
				type: 'string',
			},
			download_expires_at: {
				description:
					"When `download_url` stops working. Never after the file's own expiry.",
				type: 'string',
			},
			upload: { $ref: 'files_FileUpload' },
		},
	}),
	files_File: () => ({
		description:
			'A file. A `ready` file returned to a caller with the `file_read` permission carries a signed `download_url`.',
		required: [
			'file_id',
			'inbox_id',
			'email',
			'path',
			'name',
			'size',
			'content_type',
			'sha256',
			'status',
			'created_at',
			'updated_at',
		],
		type: 'object',
		properties: {
			file_id: { $ref: 'files_FileId' },
			inbox_id: { $ref: 'inboxes_InboxId' },
			email: { $ref: 'inboxes_Email' },
			path: { $ref: 'files_FilePath' },
			name: { $ref: 'files_FileName' },
			size: { $ref: 'files_FileSize' },
			content_type: { $ref: 'files_FileContentType' },
			sha256: { $ref: 'files_FileSha256' },
			status: { $ref: 'files_FileStatus' },
			created_at: { description: 'When the file was created.', type: 'string' },
			updated_at: {
				description:
					'When the file last changed, such as when its upload was completed.',
				type: 'string',
			},
			expires_at: { $ref: 'files_FileExpiresAt' },
			download_url: {
				description:
					"A signed URL that downloads the file's bytes, named by `name`. No API key is needed to use it, so treat it as a secret. It works until `download_expires_at`, at most an hour, even after the file is deleted. Get the file again for a fresh one.",
				type: 'string',
			},
			download_expires_at: {
				description:
					"When `download_url` stops working. Never after the file's own expiry.",
				type: 'string',
			},
		},
	}),
	files_FileContentType: () => ({
		description:
			"The file's MIME type, such as `application/pdf`. Defaults to `application/octet-stream`.",
		type: 'string',
	}),
	files_FileExpiresAt: () => ({
		description:
			'When the file expires. After it, the file is gone from get and list and its path is free; its bytes are deleted soon after. Absent for a file that never expires.',
		type: 'string',
	}),
	files_FileId: () => ({
		description: 'ID of the file. A UUID.',
		type: 'string',
	}),
	files_FileItem: () => ({
		description: 'A file, as a list returns it.',
		required: [
			'file_id',
			'inbox_id',
			'email',
			'path',
			'name',
			'size',
			'content_type',
			'sha256',
			'status',
			'created_at',
			'updated_at',
		],
		type: 'object',
		properties: {
			file_id: { $ref: 'files_FileId' },
			inbox_id: { $ref: 'inboxes_InboxId' },
			email: { $ref: 'inboxes_Email' },
			path: { $ref: 'files_FilePath' },
			name: { $ref: 'files_FileName' },
			size: { $ref: 'files_FileSize' },
			content_type: { $ref: 'files_FileContentType' },
			sha256: { $ref: 'files_FileSha256' },
			status: { $ref: 'files_FileStatus' },
			created_at: { description: 'When the file was created.', type: 'string' },
			updated_at: {
				description:
					'When the file last changed, such as when its upload was completed.',
				type: 'string',
			},
			expires_at: { $ref: 'files_FileExpiresAt' },
		},
	}),
	files_FileName: () => ({
		description: "The path's last segment. A download saves under this name.",
		type: 'string',
	}),
	files_FilePath: () => ({
		description:
			"Where the file lives in its inbox's drive, such as `reports/q3.pdf`. Unique within the inbox. Segments are separated by `/`, with no leading or trailing `/`, no empty, `.` or `..` segment, no `\\` and no control or invisible characters. At most 1,024 bytes, and at most 255 bytes per segment. Stored in Unicode NFC, so two spellings of one name are one path. Case is kept.",
		type: 'string',
	}),
	files_FileSha256: () => ({
		description:
			"The base64 encoding of the file's 32-byte SHA-256 digest, as S3's `x-amz-checksum-sha256` takes it (44 characters, ending in `=`). S3 refuses an upload whose bytes don't match.",
		type: 'string',
	}),
	files_FileSize: () => ({
		description: 'Size of the file in bytes. At most 104,857,600 (100 MiB).',
		type: 'integer',
	}),
	files_FileStatus: () => ({
		description:
			"`pending` until its bytes are uploaded and the upload is completed, then `ready`. Only a `ready` file has a download URL. A pending file is deleted if it isn't completed within a day.",
		enum: ['pending', 'ready'],
		type: 'string',
	}),
	files_FileUpload: () => ({
		description:
			"Where to upload a pending file's bytes: one HTTP `PUT` to `url` with exactly `headers` and the file's bytes as the body. Every header is signed, so S3 refuses the upload if any is missing or different, and refuses bytes whose size or SHA-256 doesn't match the file. Then call Complete File.",
		required: ['method', 'url', 'headers', 'expires_at'],
		type: 'object',
		properties: {
			method: { description: 'Always `PUT`.', enum: ['PUT'], type: 'string' },
			url: {
				description: 'The presigned S3 URL. No API key is needed to use it.',
				type: 'string',
			},
			headers: {
				description: 'The headers to send with the `PUT`, exactly as given.',
				additionalProperties: { type: 'string' },
				type: 'object',
			},
			expires_at: {
				description:
					'When `url` stops working, at most an hour after it was issued. Send the identical create request again for a fresh one.',
				type: 'string',
			},
		},
	}),
	files_ListFilesResponse: () => ({
		required: ['count', 'limit', 'files'],
		type: 'object',
		properties: {
			count: { $ref: 'Count' },
			limit: { $ref: 'Limit' },
			next_page_token: { $ref: 'PageToken' },
			files: {
				description:
					"The inbox's files in path order. A list has no download URLs; get a file for one.",
				type: 'array',
				items: { $ref: 'files_FileItem' },
			},
		},
	}),
	forwarding_Forwarding: () => ({
		required: ['destinations', 'unverified'],
		type: 'object',
		properties: {
			destinations: {
				description:
					'Addresses this level forwards to. `null` when the level sets nothing and uses the forwarding of the level above. An empty list means forwarding is turned off at this level, even when a level above forwards.',
				nullable: true,
				type: 'array',
				items: { $ref: 'forwarding_ForwardingDestination' },
			},
			unverified: {
				description:
					'Addresses in `destinations` that receive nothing yet because they are not verified, or because the address now reaches a different AgentMail inbox than the one it was verified for. Verify them with Start Verification and Confirm Verification. Empty when `destinations` is `null`.',
				type: 'array',
				items: { $ref: 'forwarding_ForwardingDestination' },
			},
		},
	}),
	forwarding_ForwardingDestination: () => ({
		description:
			'Email address that receives a copy of each email. Stored trimmed and lowercased, at most 320 characters.',
		type: 'string',
	}),
	forwarding_ForwardingVerificationConfirmed: () => ({
		required: ['verified_at'],
		type: 'object',
		properties: {
			verified_at: {
				description: 'Time at which the address was verified.',
				type: 'string',
			},
		},
	}),
	forwarding_ForwardingVerificationStarted: () => ({
		required: ['expires_at'],
		type: 'object',
		properties: {
			expires_at: {
				description:
					'Time at which the emailed code stops working, 24 hours after it was sent.',
				type: 'string',
			},
		},
	}),
	forwarding_UpdateForwardingResponse: () => ({
		required: ['destinations'],
		type: 'object',
		properties: {
			destinations: {
				description:
					'The list now set on this level. It does not say which addresses are verified; Get Forwarding does.',
				type: 'array',
				items: { $ref: 'forwarding_ForwardingDestination' },
			},
		},
	}),
	inboxEvents_InboxEvent: () => ({
		required: [
			'organization_id',
			'pod_id',
			'inbox_id',
			'event_id',
			'event_type',
			'message_id',
			'label',
			'event_at',
			'created_at',
		],
		type: 'object',
		properties: {
			organization_id: { $ref: 'OrganizationId' },
			pod_id: { description: 'ID of pod.', type: 'string' },
			inbox_id: { $ref: 'inboxes_InboxId' },
			event_id: { $ref: 'inboxEvents_InboxEventId' },
			event_type: { $ref: 'inboxEvents_InboxEventType' },
			message_id: { description: 'ID of message.', type: 'string' },
			label: { description: 'Label added or removed.', type: 'string' },
			event_at: {
				description: 'Time at which the event occurred.',
				type: 'string',
			},
			created_at: {
				description: 'Time at which the event was recorded.',
				type: 'string',
			},
		},
	}),
	inboxEvents_InboxEventId: () => ({
		description: 'ID of event.',
		type: 'string',
	}),
	inboxEvents_InboxEventType: () => ({
		description:
			"Type of inbox event. Wire format is dot.case to match the convention used by webhook events (`message.received`, `domain.verified`, etc. in events.yml). Pre-2026-04 these were `label_added`/`label_removed` (snake_case). The Fern enum's `name` field stays uppercase-snake (Fern convention); only the wire `value` changed.",
		enum: ['label.added', 'label.removed'],
		type: 'string',
	}),
	inboxEvents_ListInboxEventsResponse: () => ({
		required: ['count', 'events'],
		type: 'object',
		properties: {
			count: { $ref: 'Count' },
			limit: { $ref: 'Limit' },
			next_page_token: { $ref: 'PageToken' },
			events: {
				description: 'Ordered by `event_id` descending.',
				type: 'array',
				items: { $ref: 'inboxEvents_InboxEvent' },
			},
		},
	}),
	inboxes_AuthorizeInboxResponse: () => ({
		description:
			"The authorized sign-in's key ID plus the agent's next step. The key itself is read with Get API Key.",
		required: ['api_key_id', 'instructions'],
		type: 'object',
		properties: {
			api_key_id: {
				description: 'ID of the public key the client will activate.',
				$ref: 'apiKeys_ApiKeyId',
			},
			instructions: {
				description:
					"The agent's next step. Nothing further is required from the agent.",
				enum: ['Authorization complete. Return to browser.'],
				type: 'string',
			},
		},
	}),
	inboxes_ClientId: () => ({
		description: 'Client ID of inbox.',
		type: 'string',
	}),
	inboxes_DeactivateAt: () => ({
		description:
			'When the inbox deactivates itself. Within about five minutes after this time, the inbox becomes deactivated exactly as if `status` had been set to `deactivated`, and `deactivate_at` is cleared. Must be in the future; returned in UTC. A manual deactivation or reactivation does not change it.',
		type: 'string',
	}),
	inboxes_DisplayName: () => ({
		description: 'Display name: `Display Name <username@domain.com>`.',
		type: 'string',
	}),
	inboxes_Email: () => ({
		description: "The inbox's main address, which it sends from.",
		type: 'string',
	}),
	inboxes_Inbox: () => ({
		required: [
			'pod_id',
			'inbox_id',
			'email',
			'aliases',
			'updated_at',
			'created_at',
		],
		type: 'object',
		properties: {
			pod_id: { $ref: 'pods_PodId' },
			inbox_id: { $ref: 'inboxes_InboxId' },
			email: { $ref: 'inboxes_Email' },
			aliases: {
				description:
					"The inbox's other addresses. Mail to any of them arrives in the inbox. Empty when there are none.",
				type: 'array',
				items: { type: 'string' },
			},
			display_name: { $ref: 'inboxes_DisplayName' },
			client_id: { $ref: 'inboxes_ClientId' },
			status: {
				description:
					'`deactivated` when the inbox is deactivated. `inactive` when the inbox has not sent or received mail in 30 days; it still sends and receives normally. Omitted when the inbox is active. Treat any value other than `deactivated` as an inbox that sends and receives normally.',
				$ref: 'inboxes_InboxStatus',
			},
			deactivate_at: {
				description:
					'When the inbox is scheduled to deactivate. Omitted when no deactivation is scheduled, and cleared once it happens.',
				$ref: 'inboxes_DeactivateAt',
			},
			signature: {
				description:
					'The signature added to messages this inbox sends. Omitted when none is set.',
				$ref: 'inboxes_InboxSignature',
			},
			metadata: {
				description: 'Custom metadata attached to the inbox.',
				$ref: 'inboxes_Metadata',
			},
			updated_at: {
				description: 'Time at which inbox was last updated.',
				type: 'string',
			},
			created_at: {
				description: 'Time at which inbox was created.',
				type: 'string',
			},
		},
	}),
	inboxes_InboxId: () => ({
		description:
			"The ID of the inbox: the address it was created with. It stays the same when the inbox's address changes. Requests also accept any address the inbox has now.",
		type: 'string',
	}),
	inboxes_InboxSignature: () => ({
		description:
			'A signature AgentMail adds to every message the inbox sends: send, reply, reply-all, forward, and drafts, including scheduled ones. It goes right after your content, above any quoted or forwarded message. It is not added again when your body already contains it, and it is not added to Visa TAP messages.',
		required: ['text'],
		type: 'object',
		properties: {
			text: {
				description:
					'Signature for the plain-text part. At most 1,000 characters.',
				type: 'string',
			},
			html: {
				description:
					'Signature for the HTML part. At most 4,000 characters, so link images by URL rather than embedding them. When omitted, the HTML part gets `text` with its line breaks.',
				type: 'string',
			},
		},
	}),
	inboxes_InboxStatus: () => ({
		description:
			"Whether the inbox sends and receives mail. `deactivated` stops both: sends return `403` with code `inbox_deactivated`, and incoming mail is not delivered and not bounced, then or on reactivation. Mail already in the inbox, its drafts, and its API keys are kept. Set `active` to reactivate. `inactive` stops nothing: AgentMail sets it on an inbox that has not sent or received mail in 30 days, and the inbox's next send or receive makes it active again.",
		enum: ['active', 'inactive', 'deactivated'],
		type: 'string',
	}),
	inboxes_ListInboxesResponse: () => ({
		required: ['count', 'inboxes'],
		type: 'object',
		properties: {
			count: { $ref: 'Count' },
			limit: { $ref: 'Limit' },
			next_page_token: { $ref: 'PageToken' },
			inboxes: {
				description: 'Ordered by `created_at` descending.',
				type: 'array',
				items: { $ref: 'inboxes_Inbox' },
			},
		},
	}),
	inboxes_Metadata: () => ({
		description:
			'Custom key-value pairs attached to the inbox. Up to 256 keys. Keys and string values are each limited to 256 characters. When updating metadata, send a key with a null value to remove that key.',
		additionalProperties: { $ref: 'inboxes_MetadataValue' },
		type: 'object',
	}),
	inboxes_MetadataValue: () => ({
		description: 'A metadata value. May be a string, number, or boolean.',
		oneOf: [{ type: 'string' }, { type: 'number' }, { type: 'boolean' }],
	}),
	inboxes_SearchInboxesResponse: () => ({
		required: ['count', 'inboxes'],
		type: 'object',
		properties: {
			count: { $ref: 'Count' },
			limit: { $ref: 'Limit' },
			next_page_token: { $ref: 'PageToken' },
			inboxes: {
				description: 'Ordered by relevance, best match first.',
				type: 'array',
				items: { $ref: 'inboxes_Inbox' },
			},
		},
	}),
	inboxes_UpdateMetadata: () => ({
		description:
			"Custom key-value pairs to merge into the inbox's existing metadata. A value may be a string, number, boolean, or null. Setting a key to null removes it. Up to 256 keys; keys and string values are each limited to 256 characters.",
		additionalProperties: {
			oneOf: [{ $ref: 'inboxes_MetadataValue' }, { type: 'null' }],
		},
		type: 'object',
	}),
	lists_Direction: () => ({
		description: 'Direction of list entry.',
		enum: ['send', 'receive', 'reply'],
		type: 'string',
	}),
	lists_EntryType: () => ({
		description: 'Whether the entry is an email address or domain.',
		enum: ['email', 'domain'],
		type: 'string',
	}),
	lists_ListEntry: () => ({
		required: [
			'entry',
			'organization_id',
			'direction',
			'list_type',
			'entry_type',
			'created_at',
		],
		type: 'object',
		properties: {
			entry: {
				description: 'Email address or domain of list entry.',
				type: 'string',
			},
			organization_id: { $ref: 'OrganizationId' },
			reason: { description: 'Reason for adding the entry.', type: 'string' },
			direction: { $ref: 'lists_Direction' },
			list_type: { $ref: 'lists_ListType' },
			entry_type: { $ref: 'lists_EntryType' },
			created_at: {
				description: 'Time at which entry was created.',
				type: 'string',
			},
			read_only: {
				description:
					'Whether the entry is read-only and cannot be deleted via the API.',
				type: 'boolean',
			},
		},
	}),
	lists_ListListEntriesResponse: () => ({
		required: ['count', 'entries'],
		type: 'object',
		properties: {
			count: { $ref: 'Count' },
			limit: { $ref: 'Limit' },
			next_page_token: { $ref: 'PageToken' },
			entries: {
				description: 'Ordered by entry ascending.',
				type: 'array',
				items: { $ref: 'lists_ListEntry' },
			},
		},
	}),
	lists_ListType: () => ({
		description: 'Type of list entry.',
		enum: ['allow', 'block'],
		type: 'string',
	}),
	lists_PodListEntry: () => ({
		required: [
			'entry',
			'organization_id',
			'direction',
			'list_type',
			'entry_type',
			'created_at',
			'pod_id',
		],
		type: 'object',
		properties: {
			entry: {
				description: 'Email address or domain of list entry.',
				type: 'string',
			},
			organization_id: { $ref: 'OrganizationId' },
			reason: { description: 'Reason for adding the entry.', type: 'string' },
			direction: { $ref: 'lists_Direction' },
			list_type: { $ref: 'lists_ListType' },
			entry_type: { $ref: 'lists_EntryType' },
			created_at: {
				description: 'Time at which entry was created.',
				type: 'string',
			},
			read_only: {
				description:
					'Whether the entry is read-only and cannot be deleted via the API.',
				type: 'boolean',
			},
			pod_id: { description: 'ID of pod.', type: 'string' },
			inbox_id: {
				description: 'ID of inbox, if entry is inbox-scoped.',
				type: 'string',
			},
		},
	}),
	lists_PodListListEntriesResponse: () => ({
		required: ['count', 'entries'],
		type: 'object',
		properties: {
			count: { $ref: 'Count' },
			limit: { $ref: 'Limit' },
			next_page_token: { $ref: 'PageToken' },
			entries: {
				description: 'Ordered by entry ascending.',
				type: 'array',
				items: { $ref: 'lists_PodListEntry' },
			},
		},
	}),
	messages_Addresses: () => ({
		oneOf: [{ type: 'string' }, { type: 'array', items: { type: 'string' } }],
	}),
	messages_BatchGetMessagesMessageIds: () => ({
		description:
			'IDs of messages to fetch. Maximum 500 ids per request. Duplicates are rejected with a validation error. IDs not found in the inbox (including cross-inbox or permission-restricted) are silently omitted from the response; callers detect misses by comparing `count` against `limit`.',
		type: 'array',
		items: { $ref: 'messages_MessageId' },
	}),
	messages_BatchGetMessagesResponse: () => ({
		required: ['limit', 'count', 'messages'],
		type: 'object',
		properties: {
			limit: { $ref: 'Limit' },
			count: { $ref: 'Count' },
			messages: {
				description:
					'Found messages. Order matches `message_ids` in the request. Body fields (`text`, `html`, `extracted_text`, `extracted_html`) are never populated; use the single-message endpoint to retrieve bodies.',
				type: 'array',
				items: { $ref: 'messages_Message' },
			},
		},
	}),
	messages_BatchUpdateMessagesMessageIds: () => ({
		description:
			'IDs of messages to update. Maximum 50 ids per request. Duplicates are rejected with a validation error. IDs not found in the inbox (including cross-inbox or permission-restricted) are silently excluded from the update; callers detect exclusions by comparing `count` against `limit`.',
		type: 'array',
		items: { $ref: 'messages_MessageId' },
	}),
	messages_BatchUpdateMessagesResponse: () => ({
		required: ['limit', 'count', 'updates'],
		type: 'object',
		properties: {
			limit: { $ref: 'Limit' },
			count: { $ref: 'Count' },
			updates: {
				description:
					'Updated messages with their new labels. Order matches `message_ids` in the request. Excluded ids are omitted, so `count` may be less than `limit`.',
				type: 'array',
				items: { $ref: 'messages_UpdateMessageResponse' },
			},
		},
	}),
	messages_ListMessagesResponse: () => ({
		required: ['count', 'messages'],
		type: 'object',
		properties: {
			count: { $ref: 'Count' },
			limit: { $ref: 'Limit' },
			next_page_token: { $ref: 'PageToken' },
			messages: {
				description: 'Ordered by `timestamp` descending.',
				type: 'array',
				items: { $ref: 'messages_MessageItem' },
			},
		},
	}),
	messages_Message: () => ({
		required: [
			'inbox_id',
			'thread_id',
			'message_id',
			'labels',
			'timestamp',
			'from',
			'to',
			'size',
			'updated_at',
			'created_at',
		],
		type: 'object',
		properties: {
			inbox_id: { $ref: 'inboxes_InboxId' },
			thread_id: { $ref: 'threads_ThreadId' },
			message_id: { $ref: 'messages_MessageId' },
			labels: { $ref: 'messages_MessageLabels' },
			timestamp: { $ref: 'messages_MessageTimestamp' },
			from: { $ref: 'messages_MessageFrom' },
			reply_to: {
				description:
					'Reply-to addresses. In format `username@domain.com` or `Display Name <username@domain.com>`.',
				type: 'array',
				items: { type: 'string' },
			},
			to: { $ref: 'messages_MessageTo' },
			cc: { $ref: 'messages_MessageCc' },
			bcc: { $ref: 'messages_MessageBcc' },
			subject: { $ref: 'messages_MessageSubject' },
			preview: { $ref: 'messages_MessagePreview' },
			text: { $ref: 'messages_MessageText' },
			html: { $ref: 'messages_MessageHtml' },
			extracted_text: {
				description: 'Extracted new text content.',
				type: 'string',
			},
			extracted_html: {
				description: 'Extracted new HTML content.',
				type: 'string',
			},
			attachments: { $ref: 'messages_MessageAttachments' },
			in_reply_to: { $ref: 'messages_MessageInReplyTo' },
			calendar_event_id: { $ref: 'messages_MessageCalendarEventId' },
			track_opens: { $ref: 'messages_MessageTrackOpens' },
			opened_at: { $ref: 'messages_MessageOpenedAt' },
			references: { $ref: 'messages_MessageReferences' },
			headers: { $ref: 'messages_MessageHeaders' },
			authentication_results: { $ref: 'messages_MessageAuthenticationResults' },
			smart_label_scores: { $ref: 'messages_MessageSmartLabelScores' },
			agent_armor: { $ref: 'agentArmor_AgentArmorResult' },
			size: { $ref: 'messages_MessageSize' },
			updated_at: { $ref: 'messages_MessageUpdatedAt' },
			created_at: { $ref: 'messages_MessageCreatedAt' },
		},
	}),
	messages_MessageAttachments: () => ({
		description: 'Attachments in message.',
		type: 'array',
		items: { $ref: 'attachments_Attachment' },
	}),
	messages_MessageAuthenticationDomain: () => ({
		description:
			'The domain an authentication verdict is about, lowercase. Present only beside its verdict: when the verdict is withheld, so is the domain.',
		type: 'string',
	}),
	messages_MessageAuthenticationResults: () => ({
		description:
			"Per-mechanism SPF, DKIM, and DMARC verdicts for a received message, each with the domain it is about, kept only where they speak for the sender's From identity. A verdict that could not be computed is absent, so the field can be `{}`. The field is absent on sent messages and on messages received before 2026-09-09; the `*_domain` and `arc_sealer` keys appear on messages received after they were introduced.",
		type: 'object',
		properties: {
			spf: { $ref: 'messages_MessageAuthenticationVerdict' },
			dkim: { $ref: 'messages_MessageAuthenticationVerdict' },
			dmarc: { $ref: 'messages_MessageAuthenticationVerdict' },
			spf_domain: {
				description:
					'Envelope MAIL FROM domain the `spf` verdict is about (`smtp.mailfrom`).',
				$ref: 'messages_MessageAuthenticationDomain',
			},
			dkim_domain: {
				description:
					'Signing domain the `dkim` verdict is about (`header.d`). Present only when `dkim` is `pass` or `fail`.',
				$ref: 'messages_MessageAuthenticationDomain',
			},
			dmarc_domain: {
				description:
					'From domain the `dmarc` verdict is about (`header.from`).',
				$ref: 'messages_MessageAuthenticationDomain',
			},
			arc_sealer: {
				description:
					'Domain of the trusted forwarder whose ARC seal the verdicts were taken from, such as `google.com`. Present only on forwarded mail, and only beside at least one verdict.',
				$ref: 'messages_MessageAuthenticationDomain',
			},
		},
	}),
	messages_MessageAuthenticationVerdict: () => ({
		description:
			'Result of one email authentication mechanism, in the vocabulary of the `Authentication-Results` header (RFC 8601). `none` means there was nothing to evaluate (Amazon SES calls this GRAY): no SPF record for the envelope MAIL FROM domain, no DKIM signature to check, or no DMARC record for the From domain.',
		enum: [
			'pass',
			'fail',
			'none',
			'neutral',
			'softfail',
			'temperror',
			'permerror',
		],
		type: 'string',
	}),
	messages_MessageBcc: () => ({
		description:
			'Addresses of BCC recipients. In format `username@domain.com` or `Display Name <username@domain.com>`.',
		type: 'array',
		items: { type: 'string' },
	}),
	messages_MessageCalendarEventId: () => ({
		description:
			"The calendar event this email's invitation was applied to: set when the email's calendar invitation, update, cancellation or attendee reply changed the inbox's calendar, a few seconds after the email arrives. For an email about one date of a recurring event, it is that date's event ID. Absent on other emails, and on invitations that were not imported. The `message.received` event for an email with a calendar attachment waits until this is set, at most 20 seconds, so it usually arrives with it.",
		type: 'string',
	}),
	messages_MessageCc: () => ({
		description:
			'Addresses of CC recipients. In format `username@domain.com` or `Display Name <username@domain.com>`.',
		type: 'array',
		items: { type: 'string' },
	}),
	messages_MessageCreatedAt: () => ({
		description: 'Time at which message was created.',
		type: 'string',
	}),
	messages_MessageFrom: () => ({
		description:
			'Address of sender. In format `username@domain.com` or `Display Name <username@domain.com>`.',
		type: 'string',
	}),
	messages_MessageHeaders: () => ({
		description:
			'Headers in message. `Authentication-Results` is never included, on received or sent messages: the header is unsigned, so a sender can plant a forged copy. Read `authentication_results` for the verdicts instead. Get Raw Message still returns every copy of the header.',
		additionalProperties: { type: 'string' },
		type: 'object',
	}),
	messages_MessageHtml: () => ({
		description: 'HTML body of message.',
		type: 'string',
	}),
	messages_MessageId: () => ({ description: 'ID of message.', type: 'string' }),
	messages_MessageInReplyTo: () => ({
		description: 'ID of message being replied to.',
		type: 'string',
	}),
	messages_MessageItem: () => ({
		required: [
			'inbox_id',
			'thread_id',
			'message_id',
			'labels',
			'timestamp',
			'from',
			'to',
			'size',
			'updated_at',
			'created_at',
		],
		type: 'object',
		properties: {
			inbox_id: { $ref: 'inboxes_InboxId' },
			thread_id: { $ref: 'threads_ThreadId' },
			message_id: { $ref: 'messages_MessageId' },
			labels: { $ref: 'messages_MessageLabels' },
			timestamp: { $ref: 'messages_MessageTimestamp' },
			from: { $ref: 'messages_MessageFrom' },
			to: { $ref: 'messages_MessageTo' },
			cc: { $ref: 'messages_MessageCc' },
			bcc: { $ref: 'messages_MessageBcc' },
			subject: { $ref: 'messages_MessageSubject' },
			preview: { $ref: 'messages_MessagePreview' },
			attachments: { $ref: 'messages_MessageAttachments' },
			in_reply_to: { $ref: 'messages_MessageInReplyTo' },
			calendar_event_id: { $ref: 'messages_MessageCalendarEventId' },
			track_opens: { $ref: 'messages_MessageTrackOpens' },
			opened_at: { $ref: 'messages_MessageOpenedAt' },
			references: { $ref: 'messages_MessageReferences' },
			headers: { $ref: 'messages_MessageHeaders' },
			authentication_results: { $ref: 'messages_MessageAuthenticationResults' },
			smart_label_scores: { $ref: 'messages_MessageSmartLabelScores' },
			agent_armor: { $ref: 'agentArmor_AgentArmorResult' },
			size: { $ref: 'messages_MessageSize' },
			updated_at: { $ref: 'messages_MessageUpdatedAt' },
			created_at: { $ref: 'messages_MessageCreatedAt' },
		},
	}),
	messages_MessageLabels: () => ({
		description: 'Labels of message.',
		type: 'array',
		items: { type: 'string' },
	}),
	messages_MessageOpenedAt: () => ({
		description:
			'Time at which this message was first opened, the same time the `message.opened` event reports as `open.timestamp`. Set together with the `opened` label, and absent until the first open. Present only on messages with `track_opens`.',
		type: 'string',
	}),
	messages_MessagePreview: () => ({
		description: 'Text preview of message.',
		type: 'string',
	}),
	messages_MessageReferences: () => ({
		description: 'IDs of previous messages in thread.',
		type: 'array',
		items: { type: 'string' },
	}),
	messages_MessageSize: () => ({
		description: 'Size of message in bytes.',
		type: 'integer',
	}),
	messages_MessageSmartLabelScores: () => ({
		description:
			"On a received message whose inbox has smart labels: each smart label's score, matched or not, with the threshold it was held to. A smart label whose score is at or over its threshold added its label to `labels`. A smart label whose question went unanswered, even after the retry, is left out, and the field is absent if the email couldn't be scored at all. Absent on sent mail and where no smart labels apply. See [Smart labels](https://docs.agentmail.to/smart-labels).",
		type: 'array',
		items: { $ref: 'smartLabels_SmartLabelScore' },
	}),
	messages_MessageSubject: () => ({
		description: 'Subject of message.',
		type: 'string',
	}),
	messages_MessageText: () => ({
		description: 'Plain text body of message.',
		type: 'string',
	}),
	messages_MessageTimestamp: () => ({
		description: 'Time at which message was sent or drafted.',
		type: 'string',
	}),
	messages_MessageTo: () => ({
		description:
			'Addresses of recipients. In format `username@domain.com` or `Display Name <username@domain.com>`.',
		type: 'array',
		items: { type: 'string' },
	}),
	messages_MessageTrackOpens: () => ({
		description:
			'`true` on a sent message that carried the open tracking pixel: it was sent with `track_opens` and an HTML body. Absent on every other message; it is never `false`.',
		type: 'boolean',
	}),
	messages_MessageUpdatedAt: () => ({
		description: 'Time at which message was last updated.',
		type: 'string',
	}),
	messages_RawMessageResponse: () => ({
		description: 'CloudFront signed URL to download the raw .eml file.',
		required: ['message_id', 'size', 'download_url', 'expires_at'],
		type: 'object',
		properties: {
			message_id: {
				description: 'ID of the message.',
				$ref: 'messages_MessageId',
			},
			size: {
				description: 'Size of the raw message in bytes.',
				$ref: 'messages_MessageSize',
			},
			download_url: {
				description:
					'CloudFront signed URL to download the raw message. Expires at expires_at.',
				type: 'string',
			},
			expires_at: {
				description: 'Time at which the download URL expires.',
				type: 'string',
			},
		},
	}),
	messages_ReplyAll: () => ({
		description: 'Reply to all recipients of the original message.',
		type: 'boolean',
	}),
	messages_SearchMessageHighlights: () => ({
		description:
			'Matched fragments per field on a message search result, with matched terms wrapped in `**`. A field key is present only when the query matched that field, so the present keys also tell you which fields produced the hit.',
		type: 'object',
		properties: {
			from: {
				description: 'Matched fragments from the sender address.',
				type: 'array',
				items: { type: 'string' },
			},
			recipients: {
				description:
					'Matched fragments from the recipient addresses (to, cc, or bcc).',
				type: 'array',
				items: { type: 'string' },
			},
			subject: {
				description: 'Matched fragments from the subject.',
				type: 'array',
				items: { type: 'string' },
			},
			text: {
				description: 'Matched fragments from the message body.',
				type: 'array',
				items: { type: 'string' },
			},
		},
	}),
	messages_SearchMessageItem: () => ({
		required: [
			'inbox_id',
			'thread_id',
			'message_id',
			'labels',
			'timestamp',
			'from',
			'to',
			'size',
			'updated_at',
			'created_at',
		],
		type: 'object',
		properties: {
			inbox_id: { $ref: 'inboxes_InboxId' },
			thread_id: { $ref: 'threads_ThreadId' },
			message_id: { $ref: 'messages_MessageId' },
			labels: { $ref: 'messages_MessageLabels' },
			timestamp: { $ref: 'messages_MessageTimestamp' },
			from: { $ref: 'messages_MessageFrom' },
			to: { $ref: 'messages_MessageTo' },
			cc: { $ref: 'messages_MessageCc' },
			bcc: { $ref: 'messages_MessageBcc' },
			subject: { $ref: 'messages_MessageSubject' },
			preview: { $ref: 'messages_MessagePreview' },
			attachments: { $ref: 'messages_MessageAttachments' },
			in_reply_to: { $ref: 'messages_MessageInReplyTo' },
			calendar_event_id: { $ref: 'messages_MessageCalendarEventId' },
			track_opens: { $ref: 'messages_MessageTrackOpens' },
			opened_at: { $ref: 'messages_MessageOpenedAt' },
			references: { $ref: 'messages_MessageReferences' },
			headers: { $ref: 'messages_MessageHeaders' },
			authentication_results: { $ref: 'messages_MessageAuthenticationResults' },
			smart_label_scores: { $ref: 'messages_MessageSmartLabelScores' },
			agent_armor: { $ref: 'agentArmor_AgentArmorResult' },
			size: { $ref: 'messages_MessageSize' },
			updated_at: { $ref: 'messages_MessageUpdatedAt' },
			created_at: { $ref: 'messages_MessageCreatedAt' },
			highlights: {
				description:
					'Matched fragments per field. Present only when the query matched an indexed field.',
				$ref: 'messages_SearchMessageHighlights',
			},
		},
	}),
	messages_SearchMessagesResponse: () => ({
		required: ['count', 'messages'],
		type: 'object',
		properties: {
			count: { $ref: 'Count' },
			limit: { $ref: 'Limit' },
			next_page_token: { $ref: 'PageToken' },
			messages: {
				description: 'Ordered by relevance, best match first.',
				type: 'array',
				items: { $ref: 'messages_SearchMessageItem' },
			},
		},
	}),
	messages_SendMessageAttachments: () => ({
		description: 'Attachments to include in message.',
		type: 'array',
		items: { $ref: 'attachments_SendAttachment' },
	}),
	messages_SendMessageBcc: () => ({
		description: 'BCC recipient address or addresses.',
		$ref: 'messages_Addresses',
	}),
	messages_SendMessageCc: () => ({
		description: 'CC recipient address or addresses.',
		$ref: 'messages_Addresses',
	}),
	messages_SendMessageHeaders: () => ({
		description: 'Headers to include in message.',
		additionalProperties: { type: 'string' },
		type: 'object',
	}),
	messages_SendMessageReplyTo: () => ({
		description: 'Reply-to address or addresses.',
		$ref: 'messages_Addresses',
	}),
	messages_SendMessageResponse: () => ({
		required: ['message_id', 'thread_id'],
		type: 'object',
		properties: {
			message_id: { $ref: 'messages_MessageId' },
			thread_id: { $ref: 'threads_ThreadId' },
		},
	}),
	messages_SendMessageTo: () => ({
		description: 'Recipient address or addresses.',
		$ref: 'messages_Addresses',
	}),
	messages_TrackOpens: () => ({
		description:
			'Track when this message is first opened. Requires a custom domain with tracking enabled and an HTML body. Opens surface as the `opened` label and `opened_at` on the message and as a `message.opened` event. One pixel is injected per message, not per recipient, so a message with several recipients fires once when any of them opens it, and the event does not identify which one.',
		type: 'boolean',
	}),
	messages_UpdateMessageLabels: () => ({
		description: 'Label or list of labels.',
		oneOf: [{ type: 'string' }, { type: 'array', items: { type: 'string' } }],
	}),
	messages_UpdateMessageResponse: () => ({
		required: ['message_id', 'labels'],
		type: 'object',
		properties: {
			message_id: { $ref: 'messages_MessageId' },
			labels: { $ref: 'messages_MessageLabels' },
		},
	}),
	metrics_Descending: () => ({
		description: 'Sort in descending order.',
		type: 'boolean',
	}),
	metrics_End: () => ({
		description: 'End timestamp for the query.',
		type: 'string',
	}),
	metrics_MetricBucket: () => ({
		required: ['timestamp', 'count'],
		type: 'object',
		properties: {
			timestamp: { description: 'Timestamp of the bucket.', type: 'string' },
			count: { description: 'Count of events in the bucket.', type: 'integer' },
		},
	}),
	metrics_MetricEventType: () => ({
		description: 'Type of metric event.',
		enum: [
			'message.received',
			'message.received.spam',
			'message.received.blocked',
			'message.received.unauthenticated',
			'message.sent',
			'message.delivered',
			'message.bounced',
			'message.complained',
			'message.rejected',
			'domain.verified',
		],
		type: 'string',
	}),
	metrics_MetricEventTypes: () => ({
		description: 'List of metric event types to query.',
		type: 'array',
		items: { $ref: 'metrics_MetricEventType' },
	}),
	metrics_MetricLimit: () => ({
		description: 'Limit on number of buckets to return.',
		type: 'integer',
	}),
	metrics_Period: () => ({
		description:
			'Size of each time bucket as a whole number of seconds, between 1 and 86400.',
		type: 'integer',
	}),
	metrics_QueryMetricsResponse: () => ({
		description: 'Metrics grouped by event type.',
		additionalProperties: {
			type: 'array',
			items: { $ref: 'metrics_MetricBucket' },
		},
		type: 'object',
	}),
	metrics_QueryRatesResponse: () => ({
		description: 'Rate series grouped by rate type.',
		additionalProperties: {
			type: 'array',
			items: { $ref: 'metrics_RatePoint' },
		},
		type: 'object',
	}),
	metrics_QueryUsageResponse: () => ({
		description: 'Cumulative usage series grouped by usage type.',
		additionalProperties: {
			type: 'array',
			items: { $ref: 'metrics_UsagePoint' },
		},
		type: 'object',
	}),
	metrics_RatePeriod: () => ({
		description:
			'How often a point is sampled, as a whole number of seconds between 60 and 86400. Defaults to 3600 (one point per hour).',
		type: 'integer',
	}),
	metrics_RatePoint: () => ({
		required: ['timestamp', 'sent'],
		type: 'object',
		properties: {
			timestamp: {
				description:
					'End of the window the point covers; the window is the `window` seconds before it.',
				type: 'string',
			},
			rate: {
				description:
					'Bounced or complained messages divided by messages sent over the window, as a fraction (0.05 is 5%). Null when nothing was sent in the window.',
				type: 'number',
			},
			sent: {
				description: 'Messages sent in the window, counted per recipient.',
				type: 'integer',
			},
		},
	}),
	metrics_RateType: () => ({
		description:
			'Type of rate. `bounce` is bounced messages divided by messages sent, counting permanent and transient bounces; `complaint` is spam complaints divided by messages sent.',
		enum: ['bounce', 'complaint'],
		type: 'string',
	}),
	metrics_RateTypes: () => ({
		description: 'List of rate types to query. Omit to query both.',
		type: 'array',
		items: { $ref: 'metrics_RateType' },
	}),
	metrics_Start: () => ({
		description: 'Start timestamp for the query.',
		type: 'string',
	}),
	metrics_UsagePoint: () => ({
		required: ['timestamp', 'value'],
		type: 'object',
		properties: {
			timestamp: { description: 'Timestamp of the point.', type: 'string' },
			value: {
				description: 'Cumulative value of the usage metric at the timestamp.',
				type: 'integer',
			},
		},
	}),
};
