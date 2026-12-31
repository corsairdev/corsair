// Generated from AgentMail's OpenAPI 1.0.0 (docs.agentmail.to/openapi.json). Run the AgentMail generator (corsair-brain kits/plugin-gen/agentmail) to update.
// Entries are AgentMailOperation values; manifest.ts reads them.
export const operationData0: Record<string, () => unknown> = {
	'accounts.get': () => ({
		id: 'accounts.get',
		method: 'GET',
		path: '/v0/accounts/{account_id}',
		scopes: {
			inbox_id: '/v0/inboxes/{inbox_id}/accounts/{account_id}',
			pod_id: '/v0/pods/{pod_id}/accounts/{account_id}',
		},
		request: 'none',
		response: 'json',
		fields: [
			['pod_id', 'path', 'pod_id'],
			['inbox_id', 'path', 'inbox_id'],
			['account_id', 'path', 'account_id'],
		],
		input: {
			type: 'object',
			properties: {
				pod_id: {
					type: 'string',
					description:
						'Only this pod. Leave it out for everything the key can reach. Give inbox_id or pod_id, not both.',
				},
				inbox_id: {
					type: 'string',
					description:
						'Only this inbox: its inbox_id, an address such as support@agentmail.to. Leave it out for everything the key can reach.',
				},
				account_id: { $ref: 'accounts_AccountId' },
			},
			required: ['account_id'],
		},
		output: { $ref: 'accounts_Account' },
	}),
	'accounts.list': () => ({
		id: 'accounts.list',
		method: 'GET',
		path: '/v0/accounts',
		scopes: {
			inbox_id: '/v0/inboxes/{inbox_id}/accounts',
			pod_id: '/v0/pods/{pod_id}/accounts',
		},
		request: 'none',
		response: 'json',
		fields: [
			['pod_id', 'path', 'pod_id'],
			['inbox_id', 'path', 'inbox_id'],
			['limit', 'query', 'limit'],
			['page_token', 'query', 'page_token'],
			['ascending', 'query', 'ascending'],
		],
		input: {
			type: 'object',
			properties: {
				pod_id: {
					type: 'string',
					description:
						'Only this pod. Leave it out for everything the key can reach. Give inbox_id or pod_id, not both.',
				},
				inbox_id: {
					type: 'string',
					description:
						'Only this inbox: its inbox_id, an address such as support@agentmail.to. Leave it out for everything the key can reach.',
				},
				limit: { $ref: 'Limit' },
				page_token: { $ref: 'PageToken' },
				ascending: { $ref: 'Ascending' },
			},
			required: [],
		},
		output: { $ref: 'accounts_ListAccountsResponse' },
	}),
	'accounts.update': () => ({
		id: 'accounts.update',
		method: 'PATCH',
		path: '/v0/accounts/{account_id}/update',
		request: 'json',
		response: 'json',
		fields: [
			['account_id', 'path', 'account_id'],
			['status', 'body', 'status'],
		],
		input: {
			type: 'object',
			properties: {
				account_id: { $ref: 'accounts_AccountId' },
				status: { $ref: 'accounts_UpdateAccountStatus' },
			},
			required: ['account_id'],
		},
		output: { $ref: 'accounts_Account' },
	}),
	'addresses.checkAvailability': () => ({
		id: 'addresses.checkAvailability',
		method: 'GET',
		path: '/v0/addresses/availability',
		scopes: { pod_id: '/v0/pods/{pod_id}/addresses/availability' },
		request: 'none',
		response: 'json',
		fields: [
			['pod_id', 'path', 'pod_id'],
			['username', 'query', 'username'],
			['domain', 'query', 'domain'],
		],
		input: {
			type: 'object',
			properties: {
				pod_id: {
					type: 'string',
					description:
						'Only this pod. Leave it out for everything the key can reach.',
				},
				username: {
					type: 'string',
					description: 'The part before the @ sign, from 1 to 64 characters.',
				},
				domain: {
					type: 'string',
					description:
						'Defaults to the shared AgentMail domain. Custom domains follow the same verification and ownership rules as inbox creation.',
				},
			},
			required: ['username'],
		},
		output: { $ref: 'addresses_AddressAvailability' },
	}),
	'agent.attachHuman': () => ({
		id: 'agent.attachHuman',
		method: 'POST',
		path: '/v0/agent/human',
		request: 'json',
		response: 'json',
		fields: [['human_email', 'body', 'human_email']],
		input: {
			type: 'object',
			properties: {
				human_email: {
					description:
						'Email address of the human who owns the agent. A 6-digit OTP will be sent to this address.',
					type: 'string',
				},
			},
			required: ['human_email'],
		},
		output: { $ref: 'agent_AgentAttachHumanResponse' },
	}),
	'agent.signUp': () => ({
		id: 'agent.signUp',
		method: 'POST',
		path: '/v0/agent/sign-up',
		request: 'json',
		response: 'json',
		fields: [
			['human_email', 'body', 'human_email'],
			['username', 'body', 'username'],
			['source', 'body', 'source'],
			['referrer', 'body', 'referrer'],
		],
		input: {
			type: 'object',
			properties: {
				human_email: {
					description:
						'Email address of the human who owns the agent. A 6-digit OTP will be sent to this address. Omit it to get a receive-only inbox: it can receive email but cannot send until a human is attached with the attach human endpoint.',
					type: 'string',
				},
				username: {
					description:
						'Username for the auto-created inbox (e.g. "my-agent" creates my-agent@agentmail.to).',
					type: 'string',
				},
				source: {
					description:
						'The SDK, framework, or platform issuing this sign-up (e.g. `agentmail-python`, `agentmail-cli`, `agentmail-mcp`). Identifies the caller — answers "who is signing up". Max 2048 characters.',
					type: 'string',
				},
				referrer: {
					description:
						'The channel that drove this sign-up — where the agent or its developer discovered AgentMail (e.g. `agent.email`, a partner URL, a campaign tag). Answers "where did this sign-up come from". Max 2048 characters.',
					type: 'string',
				},
			},
			required: ['username'],
		},
		output: { $ref: 'agent_AgentSignupResponse' },
	}),
	'agent.verify': () => ({
		id: 'agent.verify',
		method: 'POST',
		path: '/v0/agent/verify',
		request: 'json',
		response: 'json',
		fields: [['otp_code', 'body', 'otp_code']],
		input: {
			type: 'object',
			properties: {
				otp_code: {
					description:
						"6-digit verification code sent to the human's email address.",
					type: 'string',
				},
			},
			required: ['otp_code'],
		},
		output: { $ref: 'agent_AgentVerifyResponse' },
	}),
	'apiKeys.create': () => ({
		id: 'apiKeys.create',
		method: 'POST',
		path: '/v0/api-keys',
		scopes: {
			inbox_id: '/v0/inboxes/{inbox_id}/api-keys',
			pod_id: '/v0/pods/{pod_id}/api-keys',
		},
		request: 'json',
		response: 'json',
		fields: [
			['pod_id', 'path', 'pod_id'],
			['inbox_id', 'path', 'inbox_id'],
			['name', 'body', 'name'],
			['permissions', 'body', 'permissions'],
			['client_id', 'body', 'client_id'],
			['expires_at', 'body', 'expires_at'],
			['public_key', 'body', 'public_key'],
		],
		input: {
			type: 'object',
			properties: {
				pod_id: {
					type: 'string',
					description:
						'Only this pod. Leave it out for everything the key can reach. Give inbox_id or pod_id, not both.',
				},
				inbox_id: {
					type: 'string',
					description:
						'Only this inbox: its inbox_id, an address such as support@agentmail.to. Leave it out for everything the key can reach.',
				},
				name: { $ref: 'apiKeys_Name' },
				permissions: { $ref: 'apiKeys_ApiKeyPermissions' },
				client_id: {
					anyOf: [
						{ $ref: 'apiKeys_ApiKeyClientId' },
						{ $ref: 'apiKeys_PublicKeyClientId' },
					],
				},
				expires_at: { $ref: 'apiKeys_ExpiresAt' },
				public_key: { $ref: 'apiKeys_PublicJwk' },
			},
			required: [],
		},
		output: {
			anyOf: [
				{ $ref: 'apiKeys_CreateApiKeyResult' },
				{ $ref: 'apiKeys_CreateApiKeyResponse' },
			],
		},
	}),
	'apiKeys.delete': () => ({
		id: 'apiKeys.delete',
		method: 'DELETE',
		path: '/v0/api-keys/{api_key_id}',
		scopes: {
			inbox_id: '/v0/inboxes/{inbox_id}/api-keys/{api_key_id}',
			pod_id: '/v0/pods/{pod_id}/api-keys/{api_key_id}',
		},
		request: 'none',
		response: 'empty',
		fields: [
			['pod_id', 'path', 'pod_id'],
			['inbox_id', 'path', 'inbox_id'],
			['api_key_id', 'path', 'api_key_id'],
		],
		input: {
			type: 'object',
			properties: {
				pod_id: {
					type: 'string',
					description:
						'Only this pod. Leave it out for everything the key can reach. Give inbox_id or pod_id, not both.',
				},
				inbox_id: {
					type: 'string',
					description:
						'Only this inbox: its inbox_id, an address such as support@agentmail.to. Leave it out for everything the key can reach.',
				},
				api_key_id: { $ref: 'apiKeys_ApiKeyId' },
			},
			required: ['api_key_id'],
		},
		output: {
			type: 'object',
			properties: {
				ok: {
					type: 'boolean',
					description:
						'AgentMail accepted the request. Its answer has no details.',
				},
			},
		},
	}),
	'apiKeys.get': () => ({
		id: 'apiKeys.get',
		method: 'GET',
		path: '/v0/api-keys/{api_key_id}',
		request: 'none',
		response: 'json',
		fields: [['api_key_id', 'path', 'api_key_id']],
		input: {
			type: 'object',
			properties: { api_key_id: { $ref: 'apiKeys_ApiKeyId' } },
			required: ['api_key_id'],
		},
		output: { $ref: 'apiKeys_ApiKey' },
	}),
	'apiKeys.list': () => ({
		id: 'apiKeys.list',
		method: 'GET',
		path: '/v0/api-keys',
		scopes: {
			inbox_id: '/v0/inboxes/{inbox_id}/api-keys',
			pod_id: '/v0/pods/{pod_id}/api-keys',
		},
		request: 'none',
		response: 'json',
		fields: [
			['pod_id', 'path', 'pod_id'],
			['inbox_id', 'path', 'inbox_id'],
			['type', 'query', 'type'],
			['limit', 'query', 'limit'],
			['page_token', 'query', 'page_token'],
			['ascending', 'query', 'ascending'],
		],
		input: {
			type: 'object',
			properties: {
				pod_id: {
					type: 'string',
					description:
						'Only this pod. Leave it out for everything the key can reach. Give inbox_id or pod_id, not both.',
				},
				inbox_id: {
					type: 'string',
					description:
						'Only this inbox: its inbox_id, an address such as support@agentmail.to. Leave it out for everything the key can reach.',
				},
				type: {
					$ref: 'apiKeys_ApiKeyType',
					description:
						'Restrict the list to one credential family. Omit for every family.',
				},
				limit: { $ref: 'Limit' },
				page_token: { $ref: 'PageToken' },
				ascending: { $ref: 'Ascending' },
			},
			required: [],
		},
		output: { $ref: 'apiKeys_ListApiKeysResponse' },
	}),
	'apiKeys.update': () => ({
		id: 'apiKeys.update',
		method: 'PATCH',
		path: '/v0/api-keys/{api_key_id}',
		scopes: {
			inbox_id: '/v0/inboxes/{inbox_id}/api-keys/{api_key_id}',
			pod_id: '/v0/pods/{pod_id}/api-keys/{api_key_id}',
		},
		request: 'json',
		response: 'json',
		fields: [
			['pod_id', 'path', 'pod_id'],
			['inbox_id', 'path', 'inbox_id'],
			['api_key_id', 'path', 'api_key_id'],
			['name', 'body', 'name'],
			['permissions', 'body', 'permissions'],
		],
		input: {
			type: 'object',
			properties: {
				pod_id: {
					type: 'string',
					description:
						'Only this pod. Leave it out for everything the key can reach. Give inbox_id or pod_id, not both.',
				},
				inbox_id: {
					type: 'string',
					description:
						'Only this inbox: its inbox_id, an address such as support@agentmail.to. Leave it out for everything the key can reach.',
				},
				api_key_id: { $ref: 'apiKeys_ApiKeyId' },
				name: { $ref: 'apiKeys_Name' },
				permissions: { $ref: 'apiKeys_ApiKeyPermissions' },
			},
			required: ['api_key_id'],
		},
		output: { $ref: 'apiKeys_ApiKey' },
	}),
	'apps.connect': () => ({
		id: 'apps.connect',
		method: 'POST',
		path: '/v0/apps/{app_id}/connect',
		request: 'json',
		response: 'json',
		fields: [
			['app_id', 'path', 'app_id'],
			['inbox_id', 'body', 'inbox_id'],
			['accept_disclosure', 'body', 'accept_disclosure'],
		],
		input: {
			type: 'object',
			properties: {
				app_id: {
					type: 'string',
					description:
						'ID of app, or the `slug` of an app in the catalog. A slug ignores case, spaces and punctuation.',
				},
				inbox_id: { $ref: 'apps_ConnectInboxId' },
				accept_disclosure: { $ref: 'apiKeys_AcceptDisclosure' },
			},
			required: ['app_id'],
		},
		output: { $ref: 'apps_ConnectAccepted' },
	}),
	'apps.get': () => ({
		id: 'apps.get',
		method: 'GET',
		path: '/v0/apps/{app_id}',
		request: 'none',
		response: 'json',
		fields: [['app_id', 'path', 'app_id']],
		input: {
			type: 'object',
			properties: {
				app_id: {
					type: 'string',
					description:
						'ID of app, or the `slug` of an app in the catalog. A slug ignores case, spaces and punctuation.',
				},
			},
			required: ['app_id'],
		},
		output: { $ref: 'apps_App' },
	}),
	'apps.list': () => ({
		id: 'apps.list',
		method: 'GET',
		path: '/v0/apps',
		request: 'none',
		response: 'json',
		fields: [
			['limit', 'query', 'limit'],
			['page_token', 'query', 'page_token'],
			['category', 'query', 'category'],
		],
		input: {
			type: 'object',
			properties: {
				limit: { $ref: 'Limit' },
				page_token: { $ref: 'PageToken' },
				category: {
					$ref: 'apps_AppCategory',
					description:
						'Only apps in this category. A filtered page can hold fewer than `limit` apps while more remain, so page until `next_page_token` is absent. A `page_token` works only with the `category` it was returned for.',
				},
			},
			required: [],
		},
		output: { $ref: 'apps_ListAppsResponse' },
	}),
	'apps.listAccounts': () => ({
		id: 'apps.listAccounts',
		method: 'GET',
		path: '/v0/apps/{app_id}/accounts',
		request: 'none',
		response: 'json',
		fields: [
			['app_id', 'path', 'app_id'],
			['limit', 'query', 'limit'],
			['page_token', 'query', 'page_token'],
		],
		input: {
			type: 'object',
			properties: {
				app_id: {
					type: 'string',
					description:
						'ID of app, or the `slug` of an app in the catalog. A slug ignores case, spaces and punctuation.',
				},
				limit: { $ref: 'Limit' },
				page_token: { $ref: 'PageToken' },
			},
			required: ['app_id'],
		},
		output: { $ref: 'apps_ListAppAccountsResponse' },
	}),
	'apps.search': () => ({
		id: 'apps.search',
		method: 'GET',
		path: '/v0/apps/search',
		request: 'none',
		response: 'json',
		fields: [
			['q', 'query', 'q'],
			['limit', 'query', 'limit'],
		],
		input: {
			type: 'object',
			properties: {
				q: { type: 'string', description: 'Name prefix to search for.' },
				limit: { $ref: 'Limit' },
			},
			required: ['q'],
		},
		output: { $ref: 'apps_SearchAppsResponse' },
	}),
	'auditLogs.list': () => ({
		id: 'auditLogs.list',
		method: 'GET',
		path: '/v0/audit-logs',
		scopes: { pod_id: '/v0/pods/{pod_id}/audit-logs' },
		request: 'none',
		response: 'json',
		fields: [
			['pod_id', 'path', 'pod_id'],
			['limit', 'query', 'limit'],
			['page_token', 'query', 'page_token'],
			['ascending', 'query', 'ascending'],
			['after', 'query', 'after'],
			['before', 'query', 'before'],
		],
		input: {
			type: 'object',
			properties: {
				pod_id: {
					type: 'string',
					description:
						'Only this pod. Leave it out for everything the key can reach.',
				},
				limit: { $ref: 'Limit' },
				page_token: { $ref: 'PageToken' },
				ascending: {
					$ref: 'Ascending',
					description:
						'Read oldest first. Use `true` to poll: the page ends 60 seconds before now, and `next_page_token` is always returned.',
				},
				after: {
					$ref: 'After',
					description:
						'Return events stored at or after this time, in UTC. Without `after` or a `page_token`, an ascending read starts at the oldest event kept.',
				},
				before: {
					$ref: 'Before',
					description:
						'Return events stored before this time, in UTC. Must be later than `after`.',
				},
			},
			required: [],
		},
		output: { $ref: 'auditLogs_ListAuditLogsResponse' },
	}),
	'auth.me': () => ({
		id: 'auth.me',
		method: 'GET',
		path: '/v0/auth/me',
		request: 'none',
		response: 'json',
		fields: [],
		input: { type: 'object', properties: {}, required: [] },
		output: { $ref: 'auth_Identity' },
	}),
	'browsers.create': () => ({
		id: 'browsers.create',
		method: 'POST',
		path: '/v0/browsers',
		scopes: {
			inbox_id: '/v0/inboxes/{inbox_id}/browsers',
			pod_id: '/v0/pods/{pod_id}/browsers',
		},
		request: 'json',
		response: 'json',
		fields: [
			['pod_id', 'path', 'pod_id'],
			['inbox_id', 'path', 'inbox_id'],
			['duration_minutes', 'body', 'duration_minutes'],
			['stealth', 'body', 'stealth'],
			['proxy', 'body', 'proxy'],
			['autofill', 'body', 'autofill'],
		],
		input: {
			type: 'object',
			properties: {
				pod_id: {
					type: 'string',
					description:
						'Only this pod. Leave it out for everything the key can reach. Give inbox_id or pod_id, not both.',
				},
				inbox_id: {
					type: 'string',
					description:
						'Only this inbox: its inbox_id, an address such as support@agentmail.to. Leave it out for everything the key can reach.',
				},
				duration_minutes: { $ref: 'browsers_BrowserDurationMinutes' },
				stealth: { type: 'boolean' },
				proxy: { type: 'boolean' },
				autofill: { type: 'boolean' },
			},
			required: [],
		},
		output: { $ref: 'browsers_Browser' },
	}),
	'browsers.get': () => ({
		id: 'browsers.get',
		method: 'GET',
		path: '/v0/browsers/{browser_id}',
		scopes: {
			inbox_id: '/v0/inboxes/{inbox_id}/browsers/{browser_id}',
			pod_id: '/v0/pods/{pod_id}/browsers/{browser_id}',
		},
		request: 'none',
		response: 'json',
		fields: [
			['pod_id', 'path', 'pod_id'],
			['inbox_id', 'path', 'inbox_id'],
			['browser_id', 'path', 'browser_id'],
		],
		input: {
			type: 'object',
			properties: {
				pod_id: {
					type: 'string',
					description:
						'Only this pod. Leave it out for everything the key can reach. Give inbox_id or pod_id, not both.',
				},
				inbox_id: {
					type: 'string',
					description:
						'Only this inbox: its inbox_id, an address such as support@agentmail.to. Leave it out for everything the key can reach.',
				},
				browser_id: { $ref: 'browsers_BrowserId' },
			},
			required: ['browser_id'],
		},
		output: { $ref: 'browsers_Browser' },
	}),
	'browsers.list': () => ({
		id: 'browsers.list',
		method: 'GET',
		path: '/v0/browsers',
		scopes: {
			inbox_id: '/v0/inboxes/{inbox_id}/browsers',
			pod_id: '/v0/pods/{pod_id}/browsers',
		},
		request: 'none',
		response: 'json',
		fields: [
			['pod_id', 'path', 'pod_id'],
			['inbox_id', 'path', 'inbox_id'],
			['limit', 'query', 'limit'],
			['page_token', 'query', 'page_token'],
			['ascending', 'query', 'ascending'],
			['status', 'query', 'status'],
		],
		input: {
			type: 'object',
			properties: {
				pod_id: {
					type: 'string',
					description:
						'Only this pod. Leave it out for everything the key can reach. Give inbox_id or pod_id, not both.',
				},
				inbox_id: {
					type: 'string',
					description:
						'Only this inbox: its inbox_id, an address such as support@agentmail.to. Leave it out for everything the key can reach.',
				},
				limit: { $ref: 'Limit' },
				page_token: { $ref: 'PageToken' },
				ascending: { $ref: 'Ascending' },
				status: { $ref: 'browsers_BrowserStatus' },
			},
			required: [],
		},
		output: { $ref: 'browsers_ListBrowsersResponse' },
	}),
	'browsers.update': () => ({
		id: 'browsers.update',
		method: 'PATCH',
		path: '/v0/browsers/{browser_id}',
		scopes: {
			inbox_id: '/v0/inboxes/{inbox_id}/browsers/{browser_id}',
			pod_id: '/v0/pods/{pod_id}/browsers/{browser_id}',
		},
		request: 'json',
		response: 'json',
		fields: [
			['pod_id', 'path', 'pod_id'],
			['inbox_id', 'path', 'inbox_id'],
			['browser_id', 'path', 'browser_id'],
			['status', 'body', 'status'],
		],
		input: {
			type: 'object',
			properties: {
				pod_id: {
					type: 'string',
					description:
						'Only this pod. Leave it out for everything the key can reach. Give inbox_id or pod_id, not both.',
				},
				inbox_id: {
					type: 'string',
					description:
						'Only this inbox: its inbox_id, an address such as support@agentmail.to. Leave it out for everything the key can reach.',
				},
				browser_id: { $ref: 'browsers_BrowserId' },
				status: { $ref: 'browsers_UpdateBrowserStatus' },
			},
			required: ['browser_id', 'status'],
		},
		output: { $ref: 'browsers_BrowserItem' },
	}),
	'calendar.createEvent': () => ({
		id: 'calendar.createEvent',
		method: 'POST',
		path: '/v0/inboxes/{inbox_id}/calendar/events',
		request: 'json',
		response: 'json',
		fields: [
			['inbox_id', 'path', 'inbox_id'],
			['client_id', 'body', 'client_id'],
			['title', 'body', 'title'],
			['description', 'body', 'description'],
			['location', 'body', 'location'],
			['metadata', 'body', 'metadata'],
			['status', 'body', 'status'],
			['all_day', 'body', 'all_day'],
			['start', 'body', 'start'],
			['end', 'body', 'end'],
			['timezone', 'body', 'timezone'],
			['duration_mode', 'body', 'duration_mode'],
			['recurrence', 'body', 'recurrence'],
			['attendees', 'body', 'attendees'],
			['send_invites', 'body', 'send_invites'],
		],
		input: {
			type: 'object',
			properties: {
				inbox_id: { $ref: 'inboxes_InboxId' },
				client_id: {
					description:
						'Your idempotency key for this create. Retrying with the same `client_id` and the same body returns the original event with `200` instead of creating a second one, for as long as the event exists (`404` once it has been deleted). Reusing it with a different body is a `409` `idempotency_conflict`.',
					type: 'string',
				},
				title: {
					description: 'Title of the event. 1 to 1,000 characters.',
					type: 'string',
				},
				description: {
					description: 'Description of the event. At most 65,536 bytes.',
					type: 'string',
				},
				location: {
					description: 'Location of the event. At most 1,024 characters.',
					type: 'string',
				},
				metadata: {
					description:
						'Your own JSON value (usually an object), returned on reads and in webhooks (except agenda and instance list items, and the webhook for a date cancelled with `DELETE`). Never sent to attendees. At most 16,384 bytes serialized.',
				},
				status: {
					description: 'Defaults to `confirmed`.',
					$ref: 'calendar_CalendarEventStatus',
				},
				all_day: {
					description:
						'Set to `true` for an all-day event. Defaults to `false`.',
					type: 'boolean',
				},
				start: {
					description:
						'Local start time in `timezone`: `YYYY-MM-DDTHH:mm:ss` for timed events, `YYYY-MM-DD` for all-day events. For a recurring event, this is the first date.',
					$ref: 'calendar_WallTime',
				},
				end: {
					description:
						'Local end time in `timezone`, in the same format as `start`. For timed events it must be after `start`; for all-day events it is the last day (inclusive) and can equal `start`. One-off events can last up to 366 days; each date of a recurring event up to 31 days.',
					$ref: 'calendar_WallTime',
				},
				timezone: {
					description:
						"Time zone of `start` and `end`. Defaults to the calendar's `timezone`.",
					$ref: 'calendar_IanaTimezone',
				},
				duration_mode: {
					description:
						'Timed events only. Defaults to `exact` for one-off events and `nominal` for recurring events.',
					$ref: 'calendar_DurationMode',
				},
				recurrence: {
					description: 'Makes this a recurring event.',
					$ref: 'calendar_RecurrenceInput',
				},
				attendees: {
					description: 'Attendees of the event. At most 100.',
					type: 'array',
					items: { $ref: 'calendar_Attendee' },
				},
				send_invites: {
					description:
						'When `true`, the inbox emails an invitation (iCalendar `REQUEST`) to every attendee. Defaults to `false`.',
					type: 'boolean',
				},
			},
			required: ['end', 'inbox_id', 'start', 'title'],
		},
		output: { $ref: 'calendar_CalendarEventMutationResponse' },
	}),
	'calendar.deleteEvent': () => ({
		id: 'calendar.deleteEvent',
		method: 'DELETE',
		path: '/v0/inboxes/{inbox_id}/calendar/events/{event_id}',
		request: 'none',
		response: 'json',
		fields: [
			['inbox_id', 'path', 'inbox_id'],
			['event_id', 'path', 'event_id'],
			['mode', 'query', 'mode'],
			['send_invites', 'query', 'send_invites'],
			['if_match', 'header', 'If-Match'],
			['idempotency_key', 'header', 'Idempotency-Key'],
		],
		input: {
			type: 'object',
			properties: {
				inbox_id: { $ref: 'inboxes_InboxId' },
				event_id: { $ref: 'calendar_CalendarEventId' },
				mode: {
					$ref: 'calendar_InstanceMutationMode',
					description:
						'For a dated ID, use `single` (default) for that occurrence or `future` for that occurrence and all later ones. Omit `mode` for a one-off or series UUID. Supplying it with a UUID returns `400`, even for `mode=single`.',
				},
				send_invites: {
					type: 'boolean',
					description:
						'When `true`, emails a cancellation (iCalendar `CANCEL`) to every attendee. Only the organizer can send. Defaults to `false`.',
				},
				if_match: {
					type: 'string',
					description:
						"The event's or date's current `etag`. Optional; makes the delete conditional; `*` matches any current version.",
				},
				idempotency_key: {
					type: 'string',
					description:
						'1 to 128 visible ASCII characters. Optional. Retrying a delete with the same key returns the original result; without a key, retries of the same delete share one derived from the event and `send_invites`, so a keyless retry that changes `send_invites` is a different delete and returns `404` while removal runs. Keys are unique across your organization: reusing one to delete a different event returns `409` `idempotency_conflict`.',
				},
			},
			required: ['event_id', 'inbox_id'],
		},
		output: { $ref: 'calendar_DeleteCalendarEventResponse' },
	}),
	'calendar.get': () => ({
		id: 'calendar.get',
		method: 'GET',
		path: '/v0/inboxes/{inbox_id}/calendar',
		request: 'none',
		response: 'json',
		fields: [
			['inbox_id', 'path', 'inbox_id'],
			['consistency', 'query', 'consistency'],
		],
		input: {
			type: 'object',
			properties: {
				inbox_id: { $ref: 'inboxes_InboxId' },
				consistency: { $ref: 'calendar_CalendarConsistency' },
			},
			required: ['inbox_id'],
		},
		output: { $ref: 'calendar_Calendar' },
	}),
	'calendar.getAgenda': () => ({
		id: 'calendar.getAgenda',
		method: 'GET',
		path: '/v0/inboxes/{inbox_id}/calendar/agenda',
		request: 'none',
		response: 'json',
		fields: [
			['inbox_id', 'path', 'inbox_id'],
			['consistency', 'query', 'consistency'],
			['after', 'query', 'after'],
			['before', 'query', 'before'],
			['include_overlapping', 'query', 'include_overlapping'],
			['limit', 'query', 'limit'],
			['page_token', 'query', 'page_token'],
		],
		input: {
			type: 'object',
			properties: {
				inbox_id: { $ref: 'inboxes_InboxId' },
				consistency: { $ref: 'calendar_CalendarConsistency' },
				after: { $ref: 'calendar_WindowAfter' },
				before: { $ref: 'calendar_WindowBefore' },
				include_overlapping: { $ref: 'calendar_IncludeOverlapping' },
				limit: { $ref: 'calendar_CalendarLimit' },
				page_token: { $ref: 'PageToken' },
			},
			required: ['inbox_id'],
		},
		output: { $ref: 'calendar_ListCalendarEventsResponse' },
	}),
	'calendar.getEvent': () => ({
		id: 'calendar.getEvent',
		method: 'GET',
		path: '/v0/inboxes/{inbox_id}/calendar/events/{event_id}',
		request: 'none',
		response: 'json',
		fields: [
			['inbox_id', 'path', 'inbox_id'],
			['event_id', 'path', 'event_id'],
			['consistency', 'query', 'consistency'],
		],
		input: {
			type: 'object',
			properties: {
				inbox_id: { $ref: 'inboxes_InboxId' },
				event_id: { $ref: 'calendar_CalendarEventId' },
				consistency: { $ref: 'calendar_CalendarConsistency' },
			},
			required: ['event_id', 'inbox_id'],
		},
		output: { $ref: 'calendar_CalendarEvent' },
	}),
	'calendar.listEventInstances': () => ({
		id: 'calendar.listEventInstances',
		method: 'GET',
		path: '/v0/inboxes/{inbox_id}/calendar/events/{event_id}/instances',
		request: 'none',
		response: 'json',
		fields: [
			['inbox_id', 'path', 'inbox_id'],
			['event_id', 'path', 'event_id'],
			['consistency', 'query', 'consistency'],
			['after', 'query', 'after'],
			['before', 'query', 'before'],
			['include_overlapping', 'query', 'include_overlapping'],
			['limit', 'query', 'limit'],
			['page_token', 'query', 'page_token'],
		],
		input: {
			type: 'object',
			properties: {
				inbox_id: { $ref: 'inboxes_InboxId' },
				event_id: {
					type: 'string',
					description: 'UUID of the recurring event.',
				},
				consistency: { $ref: 'calendar_CalendarConsistency' },
				after: { $ref: 'calendar_WindowAfter' },
				before: { $ref: 'calendar_WindowBefore' },
				include_overlapping: { $ref: 'calendar_IncludeOverlapping' },
				limit: { $ref: 'calendar_CalendarLimit' },
				page_token: { $ref: 'PageToken' },
			},
			required: ['event_id', 'inbox_id'],
		},
		output: { $ref: 'calendar_ListCalendarEventsResponse' },
	}),
	'calendar.listEvents': () => ({
		id: 'calendar.listEvents',
		method: 'GET',
		path: '/v0/inboxes/{inbox_id}/calendar/events',
		request: 'none',
		response: 'json',
		fields: [
			['inbox_id', 'path', 'inbox_id'],
			['limit', 'query', 'limit'],
			['page_token', 'query', 'page_token'],
		],
		input: {
			type: 'object',
			properties: {
				inbox_id: { $ref: 'inboxes_InboxId' },
				limit: { $ref: 'calendar_CalendarLimit' },
				page_token: { $ref: 'PageToken' },
			},
			required: ['inbox_id'],
		},
		output: { $ref: 'calendar_ListCalendarEventsResponse' },
	}),
	'calendar.respondToEvent': () => ({
		id: 'calendar.respondToEvent',
		method: 'POST',
		path: '/v0/inboxes/{inbox_id}/calendar/events/{event_id}/respond',
		request: 'json',
		response: 'json',
		fields: [
			['inbox_id', 'path', 'inbox_id'],
			['event_id', 'path', 'event_id'],
			['if_match', 'header', 'If-Match'],
			['status', 'body', 'status'],
			['comment', 'body', 'comment'],
			['send_reply', 'body', 'send_reply'],
		],
		input: {
			type: 'object',
			properties: {
				inbox_id: { $ref: 'inboxes_InboxId' },
				event_id: { $ref: 'calendar_CalendarEventId' },
				if_match: {
					type: 'string',
					description:
						"The event's or date's current `etag`. Optional; makes the response conditional; `*` matches any current version.",
				},
				status: { $ref: 'calendar_RespondStatus' },
				comment: {
					description:
						"Comment to include with the response. At most 4,096 UTF-8 bytes, with no control characters other than tab, line feed and carriage return; a longer comment returns `400`. It is stored as the inbox's attendee `comment`.",
					type: 'string',
				},
				send_reply: {
					description:
						'When `true` (default), emails the response (iCalendar `REPLY`) to the organizer.',
					type: 'boolean',
				},
			},
			required: ['event_id', 'inbox_id', 'status'],
		},
		output: { $ref: 'calendar_CalendarEventMutationResponse' },
	}),
	'calendar.update': () => ({
		id: 'calendar.update',
		method: 'PATCH',
		path: '/v0/inboxes/{inbox_id}/calendar',
		request: 'json',
		response: 'json',
		fields: [
			['inbox_id', 'path', 'inbox_id'],
			['if_match', 'header', 'If-Match'],
			['timezone', 'body', 'timezone'],
		],
		input: {
			type: 'object',
			properties: {
				inbox_id: { $ref: 'inboxes_InboxId' },
				if_match: {
					type: 'string',
					description:
						'The calendar\'s current `etag`, for example `"rv-0"`. Optional; makes the update conditional; `*` matches any current version.',
				},
				timezone: {
					description:
						'New default time zone for events created without a `timezone`.',
					$ref: 'calendar_IanaTimezone',
				},
			},
			required: ['inbox_id', 'timezone'],
		},
		output: { $ref: 'calendar_Calendar' },
	}),
	'calendar.updateEvent': () => ({
		id: 'calendar.updateEvent',
		method: 'PATCH',
		path: '/v0/inboxes/{inbox_id}/calendar/events/{event_id}',
		request: 'json',
		response: 'json',
		fields: [
			['inbox_id', 'path', 'inbox_id'],
			['event_id', 'path', 'event_id'],
			['mode', 'query', 'mode'],
			['if_match', 'header', 'If-Match'],
			['title', 'body', 'title'],
			['description', 'body', 'description'],
			['location', 'body', 'location'],
			['metadata', 'body', 'metadata'],
			['status', 'body', 'status'],
			['all_day', 'body', 'all_day'],
			['start', 'body', 'start'],
			['end', 'body', 'end'],
			['timezone', 'body', 'timezone'],
			['duration_mode', 'body', 'duration_mode'],
			['recurrence', 'body', 'recurrence'],
			['attendees', 'body', 'attendees'],
			['send_invites', 'body', 'send_invites'],
		],
		input: {
			type: 'object',
			properties: {
				inbox_id: { $ref: 'inboxes_InboxId' },
				event_id: { $ref: 'calendar_CalendarEventId' },
				mode: {
					$ref: 'calendar_InstanceMutationMode',
					description:
						'For a dated ID, use `single` (default) for that occurrence or `future` for that occurrence and all later ones. Omit `mode` for a one-off or series UUID. Supplying it with a UUID returns `400`, even for `mode=single`.',
				},
				if_match: {
					type: 'string',
					description:
						"The event's or date's current `etag`, from the latest read or write response. Optional; makes the update conditional; `*` matches any current version.",
				},
				title: { type: 'string' },
				description: {
					description: 'Set to `null` to clear.',
					nullable: true,
					type: 'string',
				},
				location: {
					description: 'Set to `null` to clear.',
					nullable: true,
					type: 'string',
				},
				metadata: {
					description:
						'Replaces the metadata (any JSON value, usually an object). Set to `null` to clear.',
					oneOf: [{ description: 'Any type' }, { type: 'null' }],
				},
				status: { $ref: 'calendar_CalendarEventStatus' },
				all_day: {
					description:
						'Changing `all_day` requires `start`, `end` and `timezone` in the same request. Not accepted for dated event IDs.',
					type: 'boolean',
				},
				start: {
					description:
						'New start. For a one-off or series UUID, send it together with `end`. Not accepted with `mode=future`.',
					$ref: 'calendar_WallTime',
				},
				end: {
					description:
						'New end. For a one-off or series UUID, send it together with `start`. A dated ID accepts `end` alone.',
					$ref: 'calendar_WallTime',
				},
				timezone: {
					description: 'New time zone. Not accepted for dated event IDs.',
					$ref: 'calendar_IanaTimezone',
				},
				duration_mode: { $ref: 'calendar_DurationMode' },
				recurrence: {
					description:
						'Replaces the recurrence. Set to `null` to turn a series into a one-off event (only when no date of it has been edited). Not accepted for dated event IDs. A series ended with a `mode=future` delete stays ended: the new rule keeps its `truncate_before`.',
					oneOf: [{ $ref: 'calendar_RecurrenceInput' }, { type: 'null' }],
				},
				attendees: {
					description: 'Replaces the attendee list.',
					type: 'array',
					items: { $ref: 'calendar_Attendee' },
				},
				send_invites: {
					description:
						'When `true`, emails the updated invitation to every attendee. Only the organizer (an `api` event) can send. Defaults to `false`.',
					type: 'boolean',
				},
			},
			required: ['event_id', 'inbox_id'],
		},
		output: { $ref: 'calendar_CalendarEventMutationResponse' },
	}),
	'credentialMcp.callTool': () => ({
		id: 'credentialMcp.callTool',
		method: 'POST',
		path: '/v0/credentials/{credential_id}/mcp/tools/call',
		scopes: {
			inbox_id:
				'/v0/inboxes/{inbox_id}/credentials/{credential_id}/mcp/tools/call',
			pod_id: '/v0/pods/{pod_id}/credentials/{credential_id}/mcp/tools/call',
		},
		request: 'json',
		response: 'json',
		fields: [
			['pod_id', 'path', 'pod_id'],
			['inbox_id', 'path', 'inbox_id'],
			['credential_id', 'path', 'credential_id'],
			['name', 'body', 'name'],
			['arguments', 'body', 'arguments'],
		],
		input: {
			type: 'object',
			properties: {
				pod_id: {
					type: 'string',
					description:
						'Only this pod. Leave it out for everything the key can reach. Give inbox_id or pod_id, not both.',
				},
				inbox_id: {
					type: 'string',
					description:
						'Only this inbox: its inbox_id, an address such as support@agentmail.to. Leave it out for everything the key can reach.',
				},
				credential_id: { $ref: 'credentials_CredentialId' },
				name: { type: 'string' },
				arguments: {
					additionalProperties: { description: 'Any type' },
					type: 'object',
				},
			},
			required: ['credential_id', 'name'],
		},
		output: { $ref: 'credentials_CallMcpToolResponse' },
	}),
	'credentialMcp.getPrompt': () => ({
		id: 'credentialMcp.getPrompt',
		method: 'POST',
		path: '/v0/credentials/{credential_id}/mcp/prompts/get',
		scopes: {
			inbox_id:
				'/v0/inboxes/{inbox_id}/credentials/{credential_id}/mcp/prompts/get',
			pod_id: '/v0/pods/{pod_id}/credentials/{credential_id}/mcp/prompts/get',
		},
		request: 'json',
		response: 'json',
		fields: [
			['pod_id', 'path', 'pod_id'],
			['inbox_id', 'path', 'inbox_id'],
			['credential_id', 'path', 'credential_id'],
			['name', 'body', 'name'],
			['arguments', 'body', 'arguments'],
		],
		input: {
			type: 'object',
			properties: {
				pod_id: {
					type: 'string',
					description:
						'Only this pod. Leave it out for everything the key can reach. Give inbox_id or pod_id, not both.',
				},
				inbox_id: {
					type: 'string',
					description:
						'Only this inbox: its inbox_id, an address such as support@agentmail.to. Leave it out for everything the key can reach.',
				},
				credential_id: { $ref: 'credentials_CredentialId' },
				name: { type: 'string' },
				arguments: { additionalProperties: { type: 'string' }, type: 'object' },
			},
			required: ['credential_id', 'name'],
		},
		output: { $ref: 'credentials_GetMcpPromptResponse' },
	}),
	'credentialMcp.listPrompts': () => ({
		id: 'credentialMcp.listPrompts',
		method: 'GET',
		path: '/v0/credentials/{credential_id}/mcp/prompts/list',
		scopes: {
			inbox_id:
				'/v0/inboxes/{inbox_id}/credentials/{credential_id}/mcp/prompts/list',
			pod_id: '/v0/pods/{pod_id}/credentials/{credential_id}/mcp/prompts/list',
		},
		request: 'none',
		response: 'json',
		fields: [
			['pod_id', 'path', 'pod_id'],
			['inbox_id', 'path', 'inbox_id'],
			['credential_id', 'path', 'credential_id'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				pod_id: {
					type: 'string',
					description:
						'Only this pod. Leave it out for everything the key can reach. Give inbox_id or pod_id, not both.',
				},
				inbox_id: {
					type: 'string',
					description:
						'Only this inbox: its inbox_id, an address such as support@agentmail.to. Leave it out for everything the key can reach.',
				},
				credential_id: { $ref: 'credentials_CredentialId' },
				cursor: { type: 'string' },
			},
			required: ['credential_id'],
		},
		output: { $ref: 'credentials_ListMcpPromptsResponse' },
	}),
	'credentialMcp.listResourceTemplates': () => ({
		id: 'credentialMcp.listResourceTemplates',
		method: 'GET',
		path: '/v0/credentials/{credential_id}/mcp/resources/templates/list',
		scopes: {
			inbox_id:
				'/v0/inboxes/{inbox_id}/credentials/{credential_id}/mcp/resources/templates/list',
			pod_id:
				'/v0/pods/{pod_id}/credentials/{credential_id}/mcp/resources/templates/list',
		},
		request: 'none',
		response: 'json',
		fields: [
			['pod_id', 'path', 'pod_id'],
			['inbox_id', 'path', 'inbox_id'],
			['credential_id', 'path', 'credential_id'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				pod_id: {
					type: 'string',
					description:
						'Only this pod. Leave it out for everything the key can reach. Give inbox_id or pod_id, not both.',
				},
				inbox_id: {
					type: 'string',
					description:
						'Only this inbox: its inbox_id, an address such as support@agentmail.to. Leave it out for everything the key can reach.',
				},
				credential_id: { $ref: 'credentials_CredentialId' },
				cursor: { type: 'string' },
			},
			required: ['credential_id'],
		},
		output: { $ref: 'credentials_ListMcpResourceTemplatesResponse' },
	}),
	'credentialMcp.listResources': () => ({
		id: 'credentialMcp.listResources',
		method: 'GET',
		path: '/v0/credentials/{credential_id}/mcp/resources/list',
		scopes: {
			inbox_id:
				'/v0/inboxes/{inbox_id}/credentials/{credential_id}/mcp/resources/list',
			pod_id:
				'/v0/pods/{pod_id}/credentials/{credential_id}/mcp/resources/list',
		},
		request: 'none',
		response: 'json',
		fields: [
			['pod_id', 'path', 'pod_id'],
			['inbox_id', 'path', 'inbox_id'],
			['credential_id', 'path', 'credential_id'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				pod_id: {
					type: 'string',
					description:
						'Only this pod. Leave it out for everything the key can reach. Give inbox_id or pod_id, not both.',
				},
				inbox_id: {
					type: 'string',
					description:
						'Only this inbox: its inbox_id, an address such as support@agentmail.to. Leave it out for everything the key can reach.',
				},
				credential_id: { $ref: 'credentials_CredentialId' },
				cursor: { type: 'string' },
			},
			required: ['credential_id'],
		},
		output: { $ref: 'credentials_ListMcpResourcesResponse' },
	}),
	'credentialMcp.listTools': () => ({
		id: 'credentialMcp.listTools',
		method: 'GET',
		path: '/v0/credentials/{credential_id}/mcp/tools/list',
		scopes: {
			inbox_id:
				'/v0/inboxes/{inbox_id}/credentials/{credential_id}/mcp/tools/list',
			pod_id: '/v0/pods/{pod_id}/credentials/{credential_id}/mcp/tools/list',
		},
		request: 'none',
		response: 'json',
		fields: [
			['pod_id', 'path', 'pod_id'],
			['inbox_id', 'path', 'inbox_id'],
			['credential_id', 'path', 'credential_id'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				pod_id: {
					type: 'string',
					description:
						'Only this pod. Leave it out for everything the key can reach. Give inbox_id or pod_id, not both.',
				},
				inbox_id: {
					type: 'string',
					description:
						'Only this inbox: its inbox_id, an address such as support@agentmail.to. Leave it out for everything the key can reach.',
				},
				credential_id: { $ref: 'credentials_CredentialId' },
				cursor: { type: 'string' },
			},
			required: ['credential_id'],
		},
		output: { $ref: 'credentials_ListMcpToolsResponse' },
	}),
	'credentialMcp.readResource': () => ({
		id: 'credentialMcp.readResource',
		method: 'POST',
		path: '/v0/credentials/{credential_id}/mcp/resources/read',
		scopes: {
			inbox_id:
				'/v0/inboxes/{inbox_id}/credentials/{credential_id}/mcp/resources/read',
			pod_id:
				'/v0/pods/{pod_id}/credentials/{credential_id}/mcp/resources/read',
		},
		request: 'json',
		response: 'json',
		fields: [
			['pod_id', 'path', 'pod_id'],
			['inbox_id', 'path', 'inbox_id'],
			['credential_id', 'path', 'credential_id'],
			['uri', 'body', 'uri'],
		],
		input: {
			type: 'object',
			properties: {
				pod_id: {
					type: 'string',
					description:
						'Only this pod. Leave it out for everything the key can reach. Give inbox_id or pod_id, not both.',
				},
				inbox_id: {
					type: 'string',
					description:
						'Only this inbox: its inbox_id, an address such as support@agentmail.to. Leave it out for everything the key can reach.',
				},
				credential_id: { $ref: 'credentials_CredentialId' },
				uri: { type: 'string' },
			},
			required: ['credential_id', 'uri'],
		},
		output: { $ref: 'credentials_ReadMcpResourceResponse' },
	}),
	'credentials.assert': () => ({
		id: 'credentials.assert',
		method: 'POST',
		path: '/v0/credentials/assert',
		scopes: {
			inbox_id: '/v0/inboxes/{inbox_id}/credentials/assert',
			pod_id: '/v0/pods/{pod_id}/credentials/assert',
		},
		request: 'json',
		response: 'json',
		fields: [
			['pod_id', 'path', 'pod_id'],
			['inbox_id', 'path', 'inbox_id'],
			['origin', 'body', 'origin'],
			['options', 'body', 'options'],
			['credential_id', 'body', 'credential_id'],
		],
		input: {
			type: 'object',
			properties: {
				pod_id: {
					type: 'string',
					description:
						'Only this pod. Leave it out for everything the key can reach. Give inbox_id or pod_id, not both.',
				},
				inbox_id: {
					type: 'string',
					description:
						'Only this inbox: its inbox_id, an address such as support@agentmail.to. Leave it out for everything the key can reach.',
				},
				origin: { type: 'string' },
				options: { $ref: 'credentials_PublicKeyCredentialRequestOptions' },
				credential_id: { $ref: 'credentials_CredentialId' },
			},
			required: ['options', 'origin'],
		},
		output: { $ref: 'credentials_AssertCredentialResponse' },
	}),
	'credentials.create': () => ({
		id: 'credentials.create',
		method: 'POST',
		path: '/v0/credentials',
		scopes: {
			inbox_id: '/v0/inboxes/{inbox_id}/credentials',
			pod_id: '/v0/pods/{pod_id}/credentials',
		},
		request: 'json',
		response: 'json',
		fields: [
			['pod_id', 'path', 'pod_id'],
			['inbox_id', 'path', 'inbox_id'],
			['type', 'body', 'type'],
			['name', 'body', 'name'],
			['key', 'body', 'key'],
			['origins', 'body', 'origins'],
			['user', 'body', 'user'],
			['password', 'body', 'password'],
			['expires_at', 'body', 'expires_at'],
			['seed', 'body', 'seed'],
			['otpauth_uri', 'body', 'otpauth_uri'],
			['totp', 'body', 'totp'],
			['value', 'body', 'value'],
			['algorithm', 'body', 'algorithm'],
			['private_key', 'body', 'private_key'],
			['auth', 'body', 'auth'],
			['grant_type', 'body', 'grant_type'],
			['resource', 'body', 'resource'],
			['scopes', 'body', 'scopes'],
		],
		input: {
			type: 'object',
			properties: {
				pod_id: {
					type: 'string',
					description:
						'Only this pod. Leave it out for everything the key can reach. Give inbox_id or pod_id, not both.',
				},
				inbox_id: {
					type: 'string',
					description:
						'Only this inbox: its inbox_id, an address such as support@agentmail.to. Leave it out for everything the key can reach.',
				},
				type: {
					anyOf: [
						{
							description: 'Discriminator value: password',
							enum: ['password'],
							type: 'string',
						},
						{
							description: 'Discriminator value: totp',
							enum: ['totp'],
							type: 'string',
						},
						{
							description: 'Discriminator value: secret',
							enum: ['secret'],
							type: 'string',
						},
						{
							description: 'Discriminator value: signing_key',
							enum: ['signing_key'],
							type: 'string',
						},
						{
							description: 'Discriminator value: api_key',
							enum: ['api_key'],
							type: 'string',
						},
						{
							description: 'Discriminator value: oauth',
							enum: ['oauth'],
							type: 'string',
						},
					],
				},
				name: { $ref: 'credentials_CredentialName' },
				key: { $ref: 'credentials_CredentialKey' },
				origins: {
					type: 'array',
					items: { $ref: 'credentials_CredentialOrigin' },
				},
				user: {
					anyOf: [
						{ $ref: 'credentials_PasswordUser' },
						{ $ref: 'credentials_TotpUser' },
					],
				},
				password: { type: 'string' },
				expires_at: { $ref: 'credentials_CredentialExpiresAt' },
				seed: { type: 'string' },
				otpauth_uri: { type: 'string' },
				totp: { $ref: 'credentials_TotpSettings' },
				value: { type: 'string' },
				algorithm: { $ref: 'credentials_SigningAlgorithm' },
				private_key: { type: 'string' },
				auth: { $ref: 'credentials_ApiKeyAuth' },
				grant_type: { $ref: 'credentials_OAuthGrantType' },
				resource: { type: 'string' },
				scopes: { type: 'array', items: { type: 'string' } },
			},
			required: ['type'],
		},
		output: { $ref: 'credentials_Credential' },
	}),
	'credentials.delete': () => ({
		id: 'credentials.delete',
		method: 'DELETE',
		path: '/v0/credentials/{credential_id}',
		scopes: {
			inbox_id: '/v0/inboxes/{inbox_id}/credentials/{credential_id}',
			pod_id: '/v0/pods/{pod_id}/credentials/{credential_id}',
		},
		request: 'none',
		response: 'empty',
		fields: [
			['pod_id', 'path', 'pod_id'],
			['inbox_id', 'path', 'inbox_id'],
			['credential_id', 'path', 'credential_id'],
		],
		input: {
			type: 'object',
			properties: {
				pod_id: {
					type: 'string',
					description:
						'Only this pod. Leave it out for everything the key can reach. Give inbox_id or pod_id, not both.',
				},
				inbox_id: {
					type: 'string',
					description:
						'Only this inbox: its inbox_id, an address such as support@agentmail.to. Leave it out for everything the key can reach.',
				},
				credential_id: { $ref: 'credentials_CredentialId' },
			},
			required: ['credential_id'],
		},
		output: {
			type: 'object',
			properties: {
				ok: {
					type: 'boolean',
					description:
						'AgentMail accepted the request. Its answer has no details.',
				},
			},
		},
	}),
	'credentials.get': () => ({
		id: 'credentials.get',
		method: 'GET',
		path: '/v0/credentials/{credential_id}',
		scopes: {
			inbox_id: '/v0/inboxes/{inbox_id}/credentials/{credential_id}',
			pod_id: '/v0/pods/{pod_id}/credentials/{credential_id}',
		},
		request: 'none',
		response: 'json',
		fields: [
			['pod_id', 'path', 'pod_id'],
			['inbox_id', 'path', 'inbox_id'],
			['credential_id', 'path', 'credential_id'],
		],
		input: {
			type: 'object',
			properties: {
				pod_id: {
					type: 'string',
					description:
						'Only this pod. Leave it out for everything the key can reach. Give inbox_id or pod_id, not both.',
				},
				inbox_id: {
					type: 'string',
					description:
						'Only this inbox: its inbox_id, an address such as support@agentmail.to. Leave it out for everything the key can reach.',
				},
				credential_id: { $ref: 'credentials_CredentialId' },
			},
			required: ['credential_id'],
		},
		output: { $ref: 'credentials_Credential' },
	}),
	'credentials.list': () => ({
		id: 'credentials.list',
		method: 'GET',
		path: '/v0/credentials',
		scopes: {
			inbox_id: '/v0/inboxes/{inbox_id}/credentials',
			pod_id: '/v0/pods/{pod_id}/credentials',
		},
		request: 'none',
		response: 'json',
		fields: [
			['pod_id', 'path', 'pod_id'],
			['inbox_id', 'path', 'inbox_id'],
			['limit', 'query', 'limit'],
			['page_token', 'query', 'page_token'],
			['ascending', 'query', 'ascending'],
			['origin', 'query', 'origin'],
			['rp_id', 'query', 'rp_id'],
			['site', 'query', 'site'],
			['name', 'query', 'name'],
		],
		input: {
			type: 'object',
			properties: {
				pod_id: {
					type: 'string',
					description:
						'Only this pod. Leave it out for everything the key can reach. Give inbox_id or pod_id, not both.',
				},
				inbox_id: {
					type: 'string',
					description:
						'Only this inbox: its inbox_id, an address such as support@agentmail.to. Leave it out for everything the key can reach.',
				},
				limit: { $ref: 'Limit' },
				page_token: { $ref: 'PageToken' },
				ascending: { type: 'boolean' },
				origin: { type: 'string' },
				rp_id: { type: 'string' },
				site: { type: 'string' },
				name: { type: 'string' },
			},
			required: [],
		},
		output: { $ref: 'credentials_ListCredentialsResponse' },
	}),
	'credentials.proxy': () => ({
		id: 'credentials.proxy',
		method: 'POST',
		path: '/v0/credentials/{credential_id}/proxy',
		scopes: {
			inbox_id: '/v0/inboxes/{inbox_id}/credentials/{credential_id}/proxy',
			pod_id: '/v0/pods/{pod_id}/credentials/{credential_id}/proxy',
		},
		request: 'json',
		response: 'json',
		fields: [
			['pod_id', 'path', 'pod_id'],
			['inbox_id', 'path', 'inbox_id'],
			['credential_id', 'path', 'credential_id'],
			['method', 'body', 'method'],
			['url', 'body', 'url'],
			['headers', 'body', 'headers'],
			['body', 'body', 'body'],
		],
		input: {
			type: 'object',
			properties: {
				pod_id: {
					type: 'string',
					description:
						'Only this pod. Leave it out for everything the key can reach. Give inbox_id or pod_id, not both.',
				},
				inbox_id: {
					type: 'string',
					description:
						'Only this inbox: its inbox_id, an address such as support@agentmail.to. Leave it out for everything the key can reach.',
				},
				credential_id: { $ref: 'credentials_CredentialId' },
				method: { $ref: 'credentials_ProxyMethod' },
				url: { type: 'string' },
				headers: { additionalProperties: { type: 'string' }, type: 'object' },
				body: { type: 'string' },
			},
			required: ['credential_id', 'url'],
		},
		output: { $ref: 'credentials_ProxyCredentialResponse' },
	}),
	'credentials.register': () => ({
		id: 'credentials.register',
		method: 'POST',
		path: '/v0/credentials/register',
		scopes: {
			inbox_id: '/v0/inboxes/{inbox_id}/credentials/register',
			pod_id: '/v0/pods/{pod_id}/credentials/register',
		},
		request: 'json',
		response: 'json',
		fields: [
			['pod_id', 'path', 'pod_id'],
			['inbox_id', 'path', 'inbox_id'],
			['name', 'body', 'name'],
			['key', 'body', 'key'],
			['origin', 'body', 'origin'],
			['options', 'body', 'options'],
		],
		input: {
			type: 'object',
			properties: {
				pod_id: {
					type: 'string',
					description:
						'Only this pod. Leave it out for everything the key can reach. Give inbox_id or pod_id, not both.',
				},
				inbox_id: {
					type: 'string',
					description:
						'Only this inbox: its inbox_id, an address such as support@agentmail.to. Leave it out for everything the key can reach.',
				},
				name: { $ref: 'credentials_CredentialName' },
				key: { $ref: 'credentials_CredentialKey' },
				origin: { type: 'string' },
				options: { $ref: 'credentials_PublicKeyCredentialCreationOptions' },
			},
			required: ['options', 'origin'],
		},
		output: { $ref: 'credentials_RegisterPasskeyResponse' },
	}),
	'credentials.retrieve': () => ({
		id: 'credentials.retrieve',
		method: 'POST',
		path: '/v0/credentials/{credential_id}/retrieve',
		scopes: {
			inbox_id: '/v0/inboxes/{inbox_id}/credentials/{credential_id}/retrieve',
			pod_id: '/v0/pods/{pod_id}/credentials/{credential_id}/retrieve',
		},
		request: 'json',
		response: 'json',
		fields: [
			['pod_id', 'path', 'pod_id'],
			['inbox_id', 'path', 'inbox_id'],
			['credential_id', 'path', 'credential_id'],
			['origin', 'body', 'origin'],
		],
		input: {
			type: 'object',
			properties: {
				pod_id: {
					type: 'string',
					description:
						'Only this pod. Leave it out for everything the key can reach. Give inbox_id or pod_id, not both.',
				},
				inbox_id: {
					type: 'string',
					description:
						'Only this inbox: its inbox_id, an address such as support@agentmail.to. Leave it out for everything the key can reach.',
				},
				credential_id: { $ref: 'credentials_CredentialId' },
				origin: { type: 'string' },
			},
			required: ['credential_id'],
		},
		output: { $ref: 'credentials_RetrieveCredentialResponse' },
	}),
	'credentials.rotate': () => ({
		id: 'credentials.rotate',
		method: 'POST',
		path: '/v0/credentials/{credential_id}/rotate',
		scopes: {
			inbox_id: '/v0/inboxes/{inbox_id}/credentials/{credential_id}/rotate',
			pod_id: '/v0/pods/{pod_id}/credentials/{credential_id}/rotate',
		},
		request: 'json',
		response: 'json',
		fields: [
			['pod_id', 'path', 'pod_id'],
			['inbox_id', 'path', 'inbox_id'],
			['credential_id', 'path', 'credential_id'],
			['password', 'body', 'password'],
			['seed', 'body', 'seed'],
			['otpauth_uri', 'body', 'otpauth_uri'],
			['totp', 'body', 'totp'],
			['value', 'body', 'value'],
			['private_key', 'body', 'private_key'],
			['expires_at', 'body', 'expires_at'],
		],
		input: {
			type: 'object',
			properties: {
				pod_id: {
					type: 'string',
					description:
						'Only this pod. Leave it out for everything the key can reach. Give inbox_id or pod_id, not both.',
				},
				inbox_id: {
					type: 'string',
					description:
						'Only this inbox: its inbox_id, an address such as support@agentmail.to. Leave it out for everything the key can reach.',
				},
				credential_id: { $ref: 'credentials_CredentialId' },
				password: { type: 'string' },
				seed: { type: 'string' },
				otpauth_uri: { type: 'string' },
				totp: { $ref: 'credentials_TotpSettings' },
				value: { type: 'string' },
				private_key: { type: 'string' },
				expires_at: { $ref: 'credentials_CredentialExpiresAt' },
			},
			required: ['credential_id'],
		},
		output: { $ref: 'credentials_Credential' },
	}),
	'credentials.search': () => ({
		id: 'credentials.search',
		method: 'GET',
		path: '/v0/credentials/search',
		scopes: {
			inbox_id: '/v0/inboxes/{inbox_id}/credentials/search',
			pod_id: '/v0/pods/{pod_id}/credentials/search',
		},
		request: 'none',
		response: 'json',
		fields: [
			['pod_id', 'path', 'pod_id'],
			['inbox_id', 'path', 'inbox_id'],
			['q', 'query', 'q'],
			['limit', 'query', 'limit'],
			['page_token', 'query', 'page_token'],
		],
		input: {
			type: 'object',
			properties: {
				pod_id: {
					type: 'string',
					description:
						'Only this pod. Leave it out for everything the key can reach. Give inbox_id or pod_id, not both.',
				},
				inbox_id: {
					type: 'string',
					description:
						'Only this inbox: its inbox_id, an address such as support@agentmail.to. Leave it out for everything the key can reach.',
				},
				q: { type: 'string' },
				limit: { $ref: 'Limit' },
				page_token: { $ref: 'PageToken' },
			},
			required: ['q'],
		},
		output: { $ref: 'credentials_ListCredentialsResponse' },
	}),
	'credentials.sign': () => ({
		id: 'credentials.sign',
		method: 'POST',
		path: '/v0/credentials/{credential_id}/sign',
		scopes: {
			inbox_id: '/v0/inboxes/{inbox_id}/credentials/{credential_id}/sign',
			pod_id: '/v0/pods/{pod_id}/credentials/{credential_id}/sign',
		},
		request: 'json',
		response: 'json',
		fields: [
			['pod_id', 'path', 'pod_id'],
			['inbox_id', 'path', 'inbox_id'],
			['credential_id', 'path', 'credential_id'],
			['data', 'body', 'data'],
		],
		input: {
			type: 'object',
			properties: {
				pod_id: {
					type: 'string',
					description:
						'Only this pod. Leave it out for everything the key can reach. Give inbox_id or pod_id, not both.',
				},
				inbox_id: {
					type: 'string',
					description:
						'Only this inbox: its inbox_id, an address such as support@agentmail.to. Leave it out for everything the key can reach.',
				},
				credential_id: { $ref: 'credentials_CredentialId' },
				data: { type: 'string' },
			},
			required: ['credential_id', 'data'],
		},
		output: { $ref: 'credentials_SignCredentialResponse' },
	}),
	'credentials.update': () => ({
		id: 'credentials.update',
		method: 'PATCH',
		path: '/v0/credentials/{credential_id}',
		scopes: {
			inbox_id: '/v0/inboxes/{inbox_id}/credentials/{credential_id}',
			pod_id: '/v0/pods/{pod_id}/credentials/{credential_id}',
		},
		request: 'json',
		response: 'json',
		fields: [
			['pod_id', 'path', 'pod_id'],
			['inbox_id', 'path', 'inbox_id'],
			['credential_id', 'path', 'credential_id'],
			['oauth_client_id', 'body', 'oauth_client_id'],
			['origins', 'body', 'origins'],
			['add_origins', 'body', 'add_origins'],
			['remove_origins', 'body', 'remove_origins'],
			['name', 'body', 'name'],
			['user', 'body', 'user'],
			['rp', 'body', 'rp'],
			['totp', 'body', 'totp'],
			['expires_at', 'body', 'expires_at'],
		],
		input: {
			type: 'object',
			properties: {
				pod_id: {
					type: 'string',
					description:
						'Only this pod. Leave it out for everything the key can reach. Give inbox_id or pod_id, not both.',
				},
				inbox_id: {
					type: 'string',
					description:
						'Only this inbox: its inbox_id, an address such as support@agentmail.to. Leave it out for everything the key can reach.',
				},
				credential_id: { $ref: 'credentials_CredentialId' },
				oauth_client_id: { type: 'string' },
				origins: {
					type: 'array',
					items: { $ref: 'credentials_CredentialOrigin' },
				},
				add_origins: {
					type: 'array',
					items: { $ref: 'credentials_CredentialOrigin' },
				},
				remove_origins: {
					type: 'array',
					items: { $ref: 'credentials_CredentialOrigin' },
				},
				name: {
					oneOf: [{ $ref: 'credentials_CredentialName' }, { type: 'null' }],
				},
				user: { $ref: 'credentials_UpdateCredentialUser' },
				rp: { $ref: 'credentials_UpdateCredentialRp' },
				totp: { $ref: 'credentials_UpdateCredentialTotp' },
				expires_at: {
					oneOf: [
						{ $ref: 'credentials_CredentialExpiresAt' },
						{ type: 'null' },
					],
				},
			},
			required: ['credential_id'],
		},
		output: { $ref: 'credentials_Credential' },
	}),
	'domains.create': () => ({
		id: 'domains.create',
		method: 'POST',
		path: '/v0/domains',
		scopes: { pod_id: '/v0/pods/{pod_id}/domains' },
		request: 'json',
		response: 'json',
		fields: [
			['pod_id', 'path', 'pod_id'],
			['domain', 'body', 'domain'],
			['client_id', 'body', 'client_id'],
			['allow_conflicting_provider', 'body', 'allow_conflicting_provider'],
			['feedback_enabled', 'body', 'feedback_enabled'],
			['inbound_enabled', 'body', 'inbound_enabled'],
			['subdomains_enabled', 'body', 'subdomains_enabled'],
			['tracking_enabled', 'body', 'tracking_enabled'],
		],
		input: {
			type: 'object',
			properties: {
				pod_id: {
					type: 'string',
					description:
						'Only this pod. Leave it out for everything the key can reach.',
				},
				domain: { $ref: 'domains_DomainName' },
				client_id: { $ref: 'domains_ClientId' },
				allow_conflicting_provider: {
					description:
						'Allow registration when the domain already has Google Workspace MX records. Defaults to false; registration otherwise returns 422 when a conflicting provider is detected. This flag does not configure DNS or inbound routing. For shared Google Workspace domains, follow the [Google Workspace guide](https://docs.agentmail.to/google-workspace). Only checked when `inbound_enabled` is true; a send-only domain skips the check.',
					type: 'boolean',
				},
				feedback_enabled: { $ref: 'domains_FeedbackEnabled' },
				inbound_enabled: { $ref: 'domains_InboundEnabled' },
				subdomains_enabled: { $ref: 'domains_SubdomainsEnabled' },
				tracking_enabled: { $ref: 'domains_TrackingEnabled' },
			},
			required: ['domain'],
		},
		output: { $ref: 'domains_Domain' },
	}),
	'domains.delete': () => ({
		id: 'domains.delete',
		method: 'DELETE',
		path: '/v0/domains/{domain_id}',
		scopes: { pod_id: '/v0/pods/{pod_id}/domains/{domain_id}' },
		request: 'none',
		response: 'empty',
		fields: [
			['pod_id', 'path', 'pod_id'],
			['domain_id', 'path', 'domain_id'],
		],
		input: {
			type: 'object',
			properties: {
				pod_id: {
					type: 'string',
					description:
						'Only this pod. Leave it out for everything the key can reach.',
				},
				domain_id: { $ref: 'domains_DomainId' },
			},
			required: ['domain_id'],
		},
		output: {
			type: 'object',
			properties: {
				ok: {
					type: 'boolean',
					description:
						'AgentMail accepted the request. Its answer has no details.',
				},
			},
		},
	}),
	'domains.get': () => ({
		id: 'domains.get',
		method: 'GET',
		path: '/v0/domains/{domain_id}',
		scopes: { pod_id: '/v0/pods/{pod_id}/domains/{domain_id}' },
		request: 'none',
		response: 'json',
		fields: [
			['pod_id', 'path', 'pod_id'],
			['domain_id', 'path', 'domain_id'],
		],
		input: {
			type: 'object',
			properties: {
				pod_id: {
					type: 'string',
					description:
						'Only this pod. Leave it out for everything the key can reach.',
				},
				domain_id: { $ref: 'domains_DomainId' },
			},
			required: ['domain_id'],
		},
		output: { $ref: 'domains_Domain' },
	}),
	'domains.getSetupLink': () => ({
		id: 'domains.getSetupLink',
		method: 'GET',
		path: '/v0/domains/{domain_id}/setup-link',
		request: 'none',
		response: 'json',
		fields: [['domain_id', 'path', 'domain_id']],
		input: {
			type: 'object',
			properties: { domain_id: { $ref: 'domains_DomainId' } },
			required: ['domain_id'],
		},
		output: { $ref: 'domains_GetSetupLinkResponse' },
	}),
	'domains.getZoneFile': () => ({
		id: 'domains.getZoneFile',
		method: 'GET',
		path: '/v0/domains/{domain_id}/zone-file',
		scopes: { pod_id: '/v0/pods/{pod_id}/domains/{domain_id}/zone-file' },
		request: 'none',
		response: 'text',
		fields: [
			['pod_id', 'path', 'pod_id'],
			['domain_id', 'path', 'domain_id'],
		],
		input: {
			type: 'object',
			properties: {
				pod_id: {
					type: 'string',
					description:
						'Only this pod. Leave it out for everything the key can reach.',
				},
				domain_id: { $ref: 'domains_DomainId' },
			},
			required: ['domain_id'],
		},
		output: { type: 'object', properties: { text: { type: 'string' } } },
	}),
	'domains.list': () => ({
		id: 'domains.list',
		method: 'GET',
		path: '/v0/domains',
		scopes: { pod_id: '/v0/pods/{pod_id}/domains' },
		request: 'none',
		response: 'json',
		fields: [
			['pod_id', 'path', 'pod_id'],
			['limit', 'query', 'limit'],
			['page_token', 'query', 'page_token'],
			['ascending', 'query', 'ascending'],
			['include_organization', 'query', 'include_organization'],
		],
		input: {
			type: 'object',
			properties: {
				pod_id: {
					type: 'string',
					description:
						'Only this pod. Leave it out for everything the key can reach.',
				},
				limit: { $ref: 'Limit' },
				page_token: { $ref: 'PageToken' },
				ascending: { $ref: 'Ascending' },
				include_organization: { $ref: 'domains_IncludeOrganization' },
			},
			required: [],
		},
		output: { $ref: 'domains_ListDomainsResponse' },
	}),
	'domains.search': () => ({
		id: 'domains.search',
		method: 'GET',
		path: '/v0/domains/search',
		scopes: { pod_id: '/v0/pods/{pod_id}/domains/search' },
		request: 'none',
		response: 'json',
		fields: [
			['pod_id', 'path', 'pod_id'],
			['q', 'query', 'q'],
			['limit', 'query', 'limit'],
			['page_token', 'query', 'page_token'],
			['include_organization', 'query', 'include_organization'],
		],
		input: {
			type: 'object',
			properties: {
				pod_id: {
					type: 'string',
					description:
						'Only this pod. Leave it out for everything the key can reach.',
				},
				q: { type: 'string' },
				limit: { $ref: 'Limit' },
				page_token: { $ref: 'PageToken' },
				include_organization: { $ref: 'domains_IncludeOrganization' },
			},
			required: ['q'],
		},
		output: { $ref: 'domains_ListDomainsResponse' },
	}),
	'domains.update': () => ({
		id: 'domains.update',
		method: 'PATCH',
		path: '/v0/domains/{domain_id}',
		scopes: { pod_id: '/v0/pods/{pod_id}/domains/{domain_id}' },
		request: 'json',
		response: 'json',
		fields: [
			['pod_id', 'path', 'pod_id'],
			['domain_id', 'path', 'domain_id'],
			['feedback_enabled', 'body', 'feedback_enabled'],
			['inbound_enabled', 'body', 'inbound_enabled'],
			['subdomains_enabled', 'body', 'subdomains_enabled'],
			['tracking_enabled', 'body', 'tracking_enabled'],
		],
		input: {
			type: 'object',
			properties: {
				pod_id: {
					type: 'string',
					description:
						'Only this pod. Leave it out for everything the key can reach.',
				},
				domain_id: { $ref: 'domains_DomainId' },
				feedback_enabled: { $ref: 'domains_FeedbackEnabled' },
				inbound_enabled: { $ref: 'domains_InboundEnabled' },
				subdomains_enabled: { $ref: 'domains_SubdomainsEnabled' },
				tracking_enabled: { $ref: 'domains_TrackingEnabled' },
			},
			required: ['domain_id'],
		},
		output: { $ref: 'domains_Domain' },
	}),
	'domains.verify': () => ({
		id: 'domains.verify',
		method: 'POST',
		path: '/v0/domains/{domain_id}/verify',
		scopes: { pod_id: '/v0/pods/{pod_id}/domains/{domain_id}/verify' },
		request: 'none',
		response: 'empty',
		fields: [
			['pod_id', 'path', 'pod_id'],
			['domain_id', 'path', 'domain_id'],
		],
		input: {
			type: 'object',
			properties: {
				pod_id: {
					type: 'string',
					description:
						'Only this pod. Leave it out for everything the key can reach.',
				},
				domain_id: { $ref: 'domains_DomainId' },
			},
			required: ['domain_id'],
		},
		output: {
			type: 'object',
			properties: {
				ok: {
					type: 'boolean',
					description:
						'AgentMail accepted the request. Its answer has no details.',
				},
			},
		},
	}),
	'drafts.create': () => ({
		id: 'drafts.create',
		method: 'POST',
		path: '/v0/inboxes/{inbox_id}/drafts',
		request: 'json',
		response: 'json',
		fields: [
			['inbox_id', 'path', 'inbox_id'],
			['labels', 'body', 'labels'],
			['reply_to', 'body', 'reply_to'],
			['to', 'body', 'to'],
			['cc', 'body', 'cc'],
			['bcc', 'body', 'bcc'],
			['subject', 'body', 'subject'],
			['text', 'body', 'text'],
			['html', 'body', 'html'],
			['attachments', 'body', 'attachments'],
			['in_reply_to', 'body', 'in_reply_to'],
			['forward_of', 'body', 'forward_of'],
			['reply_all', 'body', 'reply_all'],
			['client_id', 'body', 'client_id'],
		],
		input: {
			type: 'object',
			properties: {
				inbox_id: { $ref: 'inboxes_InboxId' },
				labels: { $ref: 'drafts_DraftLabels' },
				reply_to: { $ref: 'drafts_DraftReplyTo' },
				to: { $ref: 'drafts_DraftTo' },
				cc: { $ref: 'drafts_DraftCc' },
				bcc: { $ref: 'drafts_DraftBcc' },
				subject: { $ref: 'drafts_DraftSubject' },
				text: { $ref: 'drafts_DraftText' },
				html: { $ref: 'drafts_DraftHtml' },
				attachments: {
					description: 'Attachments to include in draft.',
					type: 'array',
					items: { $ref: 'attachments_SendAttachment' },
				},
				in_reply_to: { $ref: 'drafts_DraftInReplyTo' },
				forward_of: { $ref: 'drafts_DraftForwardOf' },
				reply_all: { $ref: 'drafts_DraftReplyAll' },
				client_id: { $ref: 'drafts_DraftClientId' },
			},
			required: ['inbox_id'],
		},
		output: { $ref: 'drafts_Draft' },
	}),
	'drafts.delete': () => ({
		id: 'drafts.delete',
		method: 'DELETE',
		path: '/v0/inboxes/{inbox_id}/drafts/{draft_id}',
		request: 'none',
		response: 'empty',
		fields: [
			['inbox_id', 'path', 'inbox_id'],
			['draft_id', 'path', 'draft_id'],
		],
		input: {
			type: 'object',
			properties: {
				inbox_id: { $ref: 'inboxes_InboxId' },
				draft_id: { $ref: 'drafts_DraftId' },
			},
			required: ['draft_id', 'inbox_id'],
		},
		output: {
			type: 'object',
			properties: {
				ok: {
					type: 'boolean',
					description:
						'AgentMail accepted the request. Its answer has no details.',
				},
			},
		},
	}),
	'drafts.get': () => ({
		id: 'drafts.get',
		method: 'GET',
		path: '/v0/drafts/{draft_id}',
		scopes: {
			inbox_id: '/v0/inboxes/{inbox_id}/drafts/{draft_id}',
			pod_id: '/v0/pods/{pod_id}/drafts/{draft_id}',
		},
		request: 'none',
		response: 'json',
		fields: [
			['pod_id', 'path', 'pod_id'],
			['inbox_id', 'path', 'inbox_id'],
			['draft_id', 'path', 'draft_id'],
		],
		input: {
			type: 'object',
			properties: {
				pod_id: {
					type: 'string',
					description:
						'Only this pod. Leave it out for everything the key can reach. Give inbox_id or pod_id, not both.',
				},
				inbox_id: {
					type: 'string',
					description:
						'Only this inbox: its inbox_id, an address such as support@agentmail.to. Leave it out for everything the key can reach.',
				},
				draft_id: { $ref: 'drafts_DraftId' },
			},
			required: ['draft_id'],
		},
		output: { $ref: 'drafts_Draft' },
	}),
	'drafts.getAttachment': () => ({
		id: 'drafts.getAttachment',
		method: 'GET',
		path: '/v0/drafts/{draft_id}/attachments/{attachment_id}',
		scopes: {
			inbox_id:
				'/v0/inboxes/{inbox_id}/drafts/{draft_id}/attachments/{attachment_id}',
			pod_id: '/v0/pods/{pod_id}/drafts/{draft_id}/attachments/{attachment_id}',
		},
		request: 'none',
		response: 'json',
		fields: [
			['pod_id', 'path', 'pod_id'],
			['inbox_id', 'path', 'inbox_id'],
			['draft_id', 'path', 'draft_id'],
			['attachment_id', 'path', 'attachment_id'],
		],
		input: {
			type: 'object',
			properties: {
				pod_id: {
					type: 'string',
					description:
						'Only this pod. Leave it out for everything the key can reach. Give inbox_id or pod_id, not both.',
				},
				inbox_id: {
					type: 'string',
					description:
						'Only this inbox: its inbox_id, an address such as support@agentmail.to. Leave it out for everything the key can reach.',
				},
				draft_id: { $ref: 'drafts_DraftId' },
				attachment_id: { $ref: 'attachments_AttachmentId' },
			},
			required: ['attachment_id', 'draft_id'],
		},
		output: { $ref: 'attachments_AttachmentResponse' },
	}),
	'drafts.list': () => ({
		id: 'drafts.list',
		method: 'GET',
		path: '/v0/drafts',
		scopes: {
			inbox_id: '/v0/inboxes/{inbox_id}/drafts',
			pod_id: '/v0/pods/{pod_id}/drafts',
		},
		request: 'none',
		response: 'json',
		fields: [
			['pod_id', 'path', 'pod_id'],
			['inbox_id', 'path', 'inbox_id'],
			['limit', 'query', 'limit'],
			['page_token', 'query', 'page_token'],
			['labels', 'query', 'labels'],
			['before', 'query', 'before'],
			['after', 'query', 'after'],
			['ascending', 'query', 'ascending'],
		],
		input: {
			type: 'object',
			properties: {
				pod_id: {
					type: 'string',
					description:
						'Only this pod. Leave it out for everything the key can reach. Give inbox_id or pod_id, not both.',
				},
				inbox_id: {
					type: 'string',
					description:
						'Only this inbox: its inbox_id, an address such as support@agentmail.to. Leave it out for everything the key can reach.',
				},
				limit: { $ref: 'Limit' },
				page_token: { $ref: 'PageToken' },
				labels: { $ref: 'Labels' },
				before: { $ref: 'Before' },
				after: { $ref: 'After' },
				ascending: { $ref: 'Ascending' },
			},
			required: [],
		},
		output: { $ref: 'drafts_ListDraftsResponse' },
	}),
	'drafts.schedule': () => ({
		id: 'drafts.schedule',
		method: 'PATCH',
		path: '/v0/inboxes/{inbox_id}/drafts/{draft_id}',
		request: 'json',
		response: 'json',
		fields: [
			['inbox_id', 'path', 'inbox_id'],
			['draft_id', 'path', 'draft_id'],
			['send_at', 'body', 'send_at'],
		],
		input: {
			type: 'object',
			properties: {
				inbox_id: { $ref: 'inboxes_InboxId' },
				draft_id: { $ref: 'drafts_DraftId' },
				send_at: {
					oneOf: [{ $ref: 'drafts_DraftSendAt' }, { type: 'null' }],
					description:
						'When to send the draft (ISO 8601). null cancels the schedule.',
				},
			},
			required: ['draft_id', 'inbox_id', 'send_at'],
		},
		output: { $ref: 'drafts_Draft' },
	}),
	'drafts.send': () => ({
		id: 'drafts.send',
		method: 'POST',
		path: '/v0/inboxes/{inbox_id}/drafts/{draft_id}/send',
		request: 'json',
		response: 'json',
		fields: [
			['inbox_id', 'path', 'inbox_id'],
			['draft_id', 'path', 'draft_id'],
			['idempotency_key', 'header', 'Idempotency-Key'],
			['add_labels', 'body', 'add_labels'],
			['remove_labels', 'body', 'remove_labels'],
		],
		input: {
			type: 'object',
			properties: {
				inbox_id: { $ref: 'inboxes_InboxId' },
				draft_id: { $ref: 'drafts_DraftId' },
				idempotency_key: {
					minLength: 1,
					maxLength: 256,
					pattern: '^[A-Za-z0-9._~-]+$',
					type: 'string',
					description:
						'A key of your own, new for each email: 1 to 256 letters, digits or . _ ~ - characters. Sending again with the same key within 24 hours returns the first email and sends no second one.',
				},
				add_labels: {
					description: 'Label or labels to add to message.',
					$ref: 'messages_UpdateMessageLabels',
				},
				remove_labels: {
					description: 'Label or labels to remove from message.',
					$ref: 'messages_UpdateMessageLabels',
				},
			},
			required: ['draft_id', 'inbox_id'],
		},
		output: { $ref: 'messages_SendMessageResponse' },
	}),
	'drafts.update': () => ({
		id: 'drafts.update',
		method: 'PATCH',
		path: '/v0/inboxes/{inbox_id}/drafts/{draft_id}',
		request: 'json',
		response: 'json',
		fields: [
			['inbox_id', 'path', 'inbox_id'],
			['draft_id', 'path', 'draft_id'],
			['reply_to', 'body', 'reply_to'],
			['to', 'body', 'to'],
			['cc', 'body', 'cc'],
			['bcc', 'body', 'bcc'],
			['subject', 'body', 'subject'],
			['text', 'body', 'text'],
			['html', 'body', 'html'],
			['add_attachments', 'body', 'add_attachments'],
			['remove_attachments', 'body', 'remove_attachments'],
			['add_labels', 'body', 'add_labels'],
			['remove_labels', 'body', 'remove_labels'],
		],
		input: {
			type: 'object',
			properties: {
				inbox_id: { $ref: 'inboxes_InboxId' },
				draft_id: { $ref: 'drafts_DraftId' },
				reply_to: {
					oneOf: [{ $ref: 'drafts_DraftReplyTo' }, { type: 'null' }],
				},
				to: { oneOf: [{ $ref: 'drafts_DraftTo' }, { type: 'null' }] },
				cc: { oneOf: [{ $ref: 'drafts_DraftCc' }, { type: 'null' }] },
				bcc: { oneOf: [{ $ref: 'drafts_DraftBcc' }, { type: 'null' }] },
				subject: { oneOf: [{ $ref: 'drafts_DraftSubject' }, { type: 'null' }] },
				text: { oneOf: [{ $ref: 'drafts_DraftText' }, { type: 'null' }] },
				html: { oneOf: [{ $ref: 'drafts_DraftHtml' }, { type: 'null' }] },
				add_attachments: {
					description: 'Attachments to add to the draft.',
					type: 'array',
					items: { $ref: 'attachments_SendAttachment' },
				},
				remove_attachments: {
					description: 'IDs of attachments to remove from the draft.',
					type: 'array',
					items: { $ref: 'attachments_AttachmentId' },
				},
				add_labels: {
					description: 'Label or labels to add to the draft.',
					$ref: 'drafts_DraftLabels',
				},
				remove_labels: {
					description: 'Label or labels to remove from the draft.',
					$ref: 'drafts_DraftLabels',
				},
			},
			required: ['draft_id', 'inbox_id'],
		},
		output: { $ref: 'drafts_Draft' },
	}),
	'events.list': () => ({
		id: 'events.list',
		method: 'GET',
		path: '/v0/inboxes/{inbox_id}/events',
		request: 'none',
		response: 'json',
		fields: [
			['inbox_id', 'path', 'inbox_id'],
			['limit', 'query', 'limit'],
			['page_token', 'query', 'page_token'],
			['ascending', 'query', 'ascending'],
		],
		input: {
			type: 'object',
			properties: {
				inbox_id: { $ref: 'inboxes_InboxId' },
				limit: { $ref: 'Limit' },
				page_token: { $ref: 'PageToken' },
				ascending: { $ref: 'Ascending' },
			},
			required: ['inbox_id'],
		},
		output: { $ref: 'inboxEvents_ListInboxEventsResponse' },
	}),
	'files.complete': () => ({
		id: 'files.complete',
		method: 'POST',
		path: '/v0/inboxes/{inbox_id}/files/{file_id}/complete',
		request: 'none',
		response: 'json',
		fields: [
			['inbox_id', 'path', 'inbox_id'],
			['file_id', 'path', 'file_id'],
		],
		input: {
			type: 'object',
			properties: {
				inbox_id: { $ref: 'inboxes_InboxId' },
				file_id: { $ref: 'files_FileId' },
			},
			required: ['file_id', 'inbox_id'],
		},
		output: { $ref: 'files_File' },
	}),
	'files.create': () => ({
		id: 'files.create',
		method: 'POST',
		path: '/v0/inboxes/{inbox_id}/files',
		request: 'json',
		response: 'json',
		fields: [
			['inbox_id', 'path', 'inbox_id'],
			['path', 'body', 'path'],
			['size', 'body', 'size'],
			['sha256', 'body', 'sha256'],
			['content_type', 'body', 'content_type'],
			['expires_at', 'body', 'expires_at'],
		],
		input: {
			type: 'object',
			properties: {
				inbox_id: { $ref: 'inboxes_InboxId' },
				path: { $ref: 'files_FilePath' },
				size: { $ref: 'files_FileSize' },
				sha256: { $ref: 'files_FileSha256' },
				content_type: { $ref: 'files_FileContentType' },
				expires_at: {
					description:
						'When the file expires, in the future. Rounded up to a whole second and returned in UTC. On a retry, send the `expires_at` the first response returned.',
					$ref: 'files_FileExpiresAt',
				},
			},
			required: ['inbox_id', 'path', 'sha256', 'size'],
		},
		output: { $ref: 'files_CreateFileResponse' },
	}),
	'files.delete': () => ({
		id: 'files.delete',
		method: 'DELETE',
		path: '/v0/inboxes/{inbox_id}/files/{file_id}',
		request: 'none',
		response: 'empty',
		fields: [
			['inbox_id', 'path', 'inbox_id'],
			['file_id', 'path', 'file_id'],
		],
		input: {
			type: 'object',
			properties: {
				inbox_id: { $ref: 'inboxes_InboxId' },
				file_id: { $ref: 'files_FileId' },
			},
			required: ['file_id', 'inbox_id'],
		},
		output: {
			type: 'object',
			properties: {
				ok: {
					type: 'boolean',
					description:
						'AgentMail accepted the request. Its answer has no details.',
				},
			},
		},
	}),
	'files.get': () => ({
		id: 'files.get',
		method: 'GET',
		path: '/v0/inboxes/{inbox_id}/files/{file_id}',
		request: 'none',
		response: 'json',
		fields: [
			['inbox_id', 'path', 'inbox_id'],
			['file_id', 'path', 'file_id'],
		],
		input: {
			type: 'object',
			properties: {
				inbox_id: { $ref: 'inboxes_InboxId' },
				file_id: { $ref: 'files_FileId' },
			},
			required: ['file_id', 'inbox_id'],
		},
		output: { $ref: 'files_File' },
	}),
	'files.list': () => ({
		id: 'files.list',
		method: 'GET',
		path: '/v0/inboxes/{inbox_id}/files',
		request: 'none',
		response: 'json',
		fields: [
			['inbox_id', 'path', 'inbox_id'],
			['path_prefix', 'query', 'path_prefix'],
			['limit', 'query', 'limit'],
			['page_token', 'query', 'page_token'],
			['ascending', 'query', 'ascending'],
		],
		input: {
			type: 'object',
			properties: {
				inbox_id: { $ref: 'inboxes_InboxId' },
				path_prefix: {
					type: 'string',
					description:
						'Only files whose path starts with this. Held to the path rules, except it may stop partway.',
				},
				limit: {
					$ref: 'Limit',
					description: 'Page size, 100 by default and at most 500.',
				},
				page_token: { $ref: 'PageToken' },
				ascending: {
					type: 'boolean',
					description:
						'Path order, `true` by default. `false` lists in reverse.',
				},
			},
			required: ['inbox_id'],
		},
		output: { $ref: 'files_ListFilesResponse' },
	}),
	'forwarding.confirmVerification': () => ({
		id: 'forwarding.confirmVerification',
		method: 'POST',
		path: '/v0/forwarding/verifications/confirm',
		request: 'json',
		response: 'json',
		fields: [
			['destination', 'body', 'destination'],
			['code', 'body', 'code'],
		],
		input: {
			type: 'object',
			properties: {
				destination: {
					description: 'Address the code was sent to.',
					$ref: 'forwarding_ForwardingDestination',
				},
				code: {
					description:
						'The 10-character code from the email, shown as `XXXXX-XXXXX`. Case, spaces and the dash are ignored.',
					type: 'string',
				},
			},
			required: ['code', 'destination'],
		},
		output: { $ref: 'forwarding_ForwardingVerificationConfirmed' },
	}),
	'forwarding.delete': () => ({
		id: 'forwarding.delete',
		method: 'DELETE',
		path: '/v0/forwarding',
		scopes: {
			inbox_id: '/v0/inboxes/{inbox_id}/forwarding',
			pod_id: '/v0/pods/{pod_id}/forwarding',
		},
		request: 'none',
		response: 'json',
		fields: [
			['pod_id', 'path', 'pod_id'],
			['inbox_id', 'path', 'inbox_id'],
		],
		input: {
			type: 'object',
			properties: {
				pod_id: {
					type: 'string',
					description:
						'Only this pod. Leave it out for everything the key can reach. Give inbox_id or pod_id, not both.',
				},
				inbox_id: {
					type: 'string',
					description:
						'Only this inbox: its inbox_id, an address such as support@agentmail.to. Leave it out for everything the key can reach.',
				},
			},
			required: [],
		},
		output: { $ref: 'forwarding_Forwarding' },
	}),
	'forwarding.get': () => ({
		id: 'forwarding.get',
		method: 'GET',
		path: '/v0/forwarding',
		scopes: {
			inbox_id: '/v0/inboxes/{inbox_id}/forwarding',
			pod_id: '/v0/pods/{pod_id}/forwarding',
		},
		request: 'none',
		response: 'json',
		fields: [
			['pod_id', 'path', 'pod_id'],
			['inbox_id', 'path', 'inbox_id'],
		],
		input: {
			type: 'object',
			properties: {
				pod_id: {
					type: 'string',
					description:
						'Only this pod. Leave it out for everything the key can reach. Give inbox_id or pod_id, not both.',
				},
				inbox_id: {
					type: 'string',
					description:
						'Only this inbox: its inbox_id, an address such as support@agentmail.to. Leave it out for everything the key can reach.',
				},
			},
			required: [],
		},
		output: { $ref: 'forwarding_Forwarding' },
	}),
	'forwarding.startVerification': () => ({
		id: 'forwarding.startVerification',
		method: 'POST',
		path: '/v0/forwarding/verifications',
		request: 'json',
		response: 'json',
		fields: [['destination', 'body', 'destination']],
		input: {
			type: 'object',
			properties: {
				destination: {
					description:
						'Address to verify. AgentMail emails it a confirmation code.',
					$ref: 'forwarding_ForwardingDestination',
				},
			},
			required: ['destination'],
		},
		output: { $ref: 'forwarding_ForwardingVerificationStarted' },
	}),
	'forwarding.update': () => ({
		id: 'forwarding.update',
		method: 'PUT',
		path: '/v0/forwarding',
		scopes: {
			inbox_id: '/v0/inboxes/{inbox_id}/forwarding',
			pod_id: '/v0/pods/{pod_id}/forwarding',
		},
		request: 'json',
		response: 'json',
		fields: [
			['pod_id', 'path', 'pod_id'],
			['inbox_id', 'path', 'inbox_id'],
			['destinations', 'body', 'destinations'],
		],
		input: {
			type: 'object',
			properties: {
				pod_id: {
					type: 'string',
					description:
						'Only this pod. Leave it out for everything the key can reach. Give inbox_id or pod_id, not both.',
				},
				inbox_id: {
					type: 'string',
					description:
						'Only this inbox: its inbox_id, an address such as support@agentmail.to. Leave it out for everything the key can reach.',
				},
				destinations: {
					description:
						"The full list of addresses this level forwards to. It replaces the level's current list. At most 5, with no repeats. Send an empty list to turn forwarding off at this level, even when a level above forwards.",
					type: 'array',
					items: { $ref: 'forwarding_ForwardingDestination' },
				},
			},
			required: ['destinations'],
		},
		output: { $ref: 'forwarding_UpdateForwardingResponse' },
	}),
	'inboxes.authorize': () => ({
		id: 'inboxes.authorize',
		method: 'POST',
		path: '/v0/inboxes/{inbox_id}/authorize',
		request: 'json',
		response: 'json',
		fields: [
			['inbox_id', 'path', 'inbox_id'],
			['auth_token', 'body', 'auth_token'],
			['accept_disclosure', 'body', 'accept_disclosure'],
		],
		input: {
			type: 'object',
			properties: {
				inbox_id: { $ref: 'inboxes_InboxId' },
				auth_token: { $ref: 'apiKeys_AuthToken' },
				accept_disclosure: { $ref: 'apiKeys_AcceptDisclosure' },
			},
			required: ['auth_token', 'inbox_id'],
		},
		output: { $ref: 'inboxes_AuthorizeInboxResponse' },
	}),
	'inboxes.create': () => ({
		id: 'inboxes.create',
		method: 'POST',
		path: '/v0/inboxes',
		scopes: { pod_id: '/v0/pods/{pod_id}/inboxes' },
		request: 'json',
		response: 'json',
		fields: [
			['pod_id', 'path', 'pod_id'],
			['username', 'body', 'username'],
			['domain', 'body', 'domain'],
			['display_name', 'body', 'display_name'],
			['client_id', 'body', 'client_id'],
			['status', 'body', 'status'],
			['deactivate_at', 'body', 'deactivate_at'],
			['signature', 'body', 'signature'],
			['metadata', 'body', 'metadata'],
		],
		input: {
			type: 'object',
			properties: {
				pod_id: {
					type: 'string',
					description:
						'Only this pod. Leave it out for everything the key can reach.',
				},
				username: {
					description:
						'Username of address. Randomly generated if not specified.',
					type: 'string',
				},
				domain: {
					description:
						'Domain of address. Must be a verified domain, or any subdomain of a verified domain that has subdomains enabled (e.g., `bot.example.com`). Defaults to `agentmail.to`.',
					type: 'string',
				},
				display_name: { $ref: 'inboxes_DisplayName' },
				client_id: { $ref: 'inboxes_ClientId' },
				status: {
					description: 'Set `deactivated` to create the inbox deactivated.',
					$ref: 'inboxes_InboxStatus',
				},
				deactivate_at: {
					description:
						'Schedule the inbox to deactivate at this time, for example when a fixed term ends.',
					$ref: 'inboxes_DeactivateAt',
				},
				signature: {
					description: 'Signature to add to every message the inbox sends.',
					$ref: 'inboxes_InboxSignature',
				},
				metadata: {
					description: 'Custom metadata to attach to the inbox.',
					$ref: 'inboxes_Metadata',
				},
			},
			required: [],
		},
		output: { $ref: 'inboxes_Inbox' },
	}),
	'inboxes.delete': () => ({
		id: 'inboxes.delete',
		method: 'DELETE',
		path: '/v0/inboxes/{inbox_id}',
		scopes: { pod_id: '/v0/pods/{pod_id}/inboxes/{inbox_id}' },
		request: 'none',
		response: 'empty',
		fields: [
			['pod_id', 'path', 'pod_id'],
			['inbox_id', 'path', 'inbox_id'],
		],
		input: {
			type: 'object',
			properties: {
				pod_id: {
					type: 'string',
					description:
						'Only this pod. Leave it out for everything the key can reach.',
				},
				inbox_id: { $ref: 'inboxes_InboxId' },
			},
			required: ['inbox_id'],
		},
		output: {
			type: 'object',
			properties: {
				ok: {
					type: 'boolean',
					description:
						'AgentMail accepted the request. Its answer has no details.',
				},
			},
		},
	}),
	'inboxes.get': () => ({
		id: 'inboxes.get',
		method: 'GET',
		path: '/v0/inboxes/{inbox_id}',
		scopes: { pod_id: '/v0/pods/{pod_id}/inboxes/{inbox_id}' },
		request: 'none',
		response: 'json',
		fields: [
			['pod_id', 'path', 'pod_id'],
			['inbox_id', 'path', 'inbox_id'],
		],
		input: {
			type: 'object',
			properties: {
				pod_id: {
					type: 'string',
					description:
						'Only this pod. Leave it out for everything the key can reach.',
				},
				inbox_id: { $ref: 'inboxes_InboxId' },
			},
			required: ['inbox_id'],
		},
		output: { $ref: 'inboxes_Inbox' },
	}),
	'inboxes.list': () => ({
		id: 'inboxes.list',
		method: 'GET',
		path: '/v0/inboxes',
		scopes: { pod_id: '/v0/pods/{pod_id}/inboxes' },
		request: 'none',
		response: 'json',
		fields: [
			['pod_id', 'path', 'pod_id'],
			['limit', 'query', 'limit'],
			['page_token', 'query', 'page_token'],
			['ascending', 'query', 'ascending'],
		],
		input: {
			type: 'object',
			properties: {
				pod_id: {
					type: 'string',
					description:
						'Only this pod. Leave it out for everything the key can reach.',
				},
				limit: { $ref: 'Limit' },
				page_token: { $ref: 'PageToken' },
				ascending: { $ref: 'Ascending' },
			},
			required: [],
		},
		output: { $ref: 'inboxes_ListInboxesResponse' },
	}),
	'inboxes.search': () => ({
		id: 'inboxes.search',
		method: 'GET',
		path: '/v0/inboxes/search',
		scopes: { pod_id: '/v0/pods/{pod_id}/inboxes/search' },
		request: 'none',
		response: 'json',
		fields: [
			['pod_id', 'path', 'pod_id'],
			['q', 'query', 'q'],
			['limit', 'query', 'limit'],
			['page_token', 'query', 'page_token'],
		],
		input: {
			type: 'object',
			properties: {
				pod_id: {
					type: 'string',
					description:
						'Only this pod. Leave it out for everything the key can reach.',
				},
				q: {
					type: 'string',
					description:
						'Address, display name or client ID to search for. Must be 2 to 256 characters.',
				},
				limit: { $ref: 'Limit' },
				page_token: { $ref: 'PageToken' },
			},
			required: ['q'],
		},
		output: { $ref: 'inboxes_SearchInboxesResponse' },
	}),
	'inboxes.update': () => ({
		id: 'inboxes.update',
		method: 'PATCH',
		path: '/v0/inboxes/{inbox_id}',
		scopes: { pod_id: '/v0/pods/{pod_id}/inboxes/{inbox_id}' },
		request: 'json',
		response: 'json',
		fields: [
			['pod_id', 'path', 'pod_id'],
			['inbox_id', 'path', 'inbox_id'],
			['email', 'body', 'email'],
			['add_aliases', 'body', 'add_aliases'],
			['remove_aliases', 'body', 'remove_aliases'],
			['display_name', 'body', 'display_name'],
			['status', 'body', 'status'],
			['deactivate_at', 'body', 'deactivate_at'],
			['signature', 'body', 'signature'],
			['metadata', 'body', 'metadata'],
		],
		input: {
			type: 'object',
			properties: {
				pod_id: {
					type: 'string',
					description:
						'Only this pod. Leave it out for everything the key can reach.',
				},
				inbox_id: { $ref: 'inboxes_InboxId' },
				email: {
					description:
						'New main address, on `agentmail.to` or on a verified domain of yours. The old one stays as an alias, and `inbox_id` does not change. To switch between addresses the inbox already has, send one of its aliases. Only an organization- or pod-scoped API key can change it; an inbox-scoped key gets `403`.',
					$ref: 'inboxes_Email',
				},
				add_aliases: {
					description:
						'Addresses to add as aliases, on `agentmail.to` or on a verified domain of yours that receives mail. They cannot contain a `+`. An inbox can have at most 5 aliases, and adding one on `agentmail.to` needs a paid plan. Adding an address the inbox already has changes nothing. Only an organization- or pod-scoped API key can add them; an inbox-scoped key gets `403`.',
					type: 'array',
					items: { type: 'string' },
				},
				remove_aliases: {
					description:
						'Aliases to remove. Mail sent to them no longer arrives. The main address and the address the inbox was created with cannot be removed. Removing an address the inbox does not have changes nothing. An address cannot be in both `add_aliases` and `remove_aliases`. Only an organization- or pod-scoped API key can remove them; an inbox-scoped key gets `403`.',
					type: 'array',
					items: { type: 'string' },
				},
				display_name: { $ref: 'inboxes_DisplayName' },
				status: {
					description:
						'`deactivated` stops the inbox sending and receiving mail; `active` reactivates it. Mail that arrived while the inbox was deactivated is not delivered on reactivation.',
					$ref: 'inboxes_InboxStatus',
				},
				deactivate_at: {
					description:
						'Schedule a deactivation, or move one already scheduled. Send null to cancel it. Only an organization- or pod-scoped API key can change it; an inbox-scoped key gets `403`.',
					oneOf: [{ $ref: 'inboxes_DeactivateAt' }, { type: 'null' }],
				},
				signature: {
					description:
						"Set or replace the inbox's signature. Send null to remove it.",
					oneOf: [{ $ref: 'inboxes_InboxSignature' }, { type: 'null' }],
				},
				metadata: {
					description:
						"Metadata to merge into the inbox's existing metadata. Keys you include are added or overwritten; keys you omit are left unchanged. To remove a single key, send it with a null value. To clear all metadata, send `metadata` as null. Sending an empty object is rejected; use null to clear. Each update must include at least one of `email`, `add_aliases`, `remove_aliases`, `display_name`, `status`, `deactivate_at`, `signature`, or `metadata`.",
					oneOf: [{ $ref: 'inboxes_UpdateMetadata' }, { type: 'null' }],
				},
			},
			required: ['inbox_id'],
		},
		output: { $ref: 'inboxes_Inbox' },
	}),
	'lists.create': () => ({
		id: 'lists.create',
		method: 'POST',
		path: '/v0/lists/{direction}/{type}',
		scopes: {
			inbox_id: '/v0/inboxes/{inbox_id}/lists/{direction}/{type}',
			pod_id: '/v0/pods/{pod_id}/lists/{direction}/{type}',
		},
		request: 'json',
		response: 'json',
		fields: [
			['pod_id', 'path', 'pod_id'],
			['inbox_id', 'path', 'inbox_id'],
			['direction', 'path', 'direction'],
			['type', 'path', 'type'],
			['entry', 'body', 'entry'],
			['reason', 'body', 'reason'],
		],
		input: {
			type: 'object',
			properties: {
				pod_id: {
					type: 'string',
					description:
						'Only this pod. Leave it out for everything the key can reach. Give inbox_id or pod_id, not both.',
				},
				inbox_id: {
					type: 'string',
					description:
						'Only this inbox: its inbox_id, an address such as support@agentmail.to. Leave it out for everything the key can reach.',
				},
				direction: { $ref: 'lists_Direction' },
				type: { $ref: 'lists_ListType' },
				entry: {
					description: 'Email address or domain to add.',
					type: 'string',
				},
				reason: { description: 'Reason for adding the entry.', type: 'string' },
			},
			required: ['direction', 'entry', 'type'],
		},
		output: {
			anyOf: [{ $ref: 'lists_ListEntry' }, { $ref: 'lists_PodListEntry' }],
		},
	}),
	'lists.delete': () => ({
		id: 'lists.delete',
		method: 'DELETE',
		path: '/v0/lists/{direction}/{type}/{entry}',
		scopes: {
			inbox_id: '/v0/inboxes/{inbox_id}/lists/{direction}/{type}/{entry}',
			pod_id: '/v0/pods/{pod_id}/lists/{direction}/{type}/{entry}',
		},
		request: 'none',
		response: 'empty',
		fields: [
			['pod_id', 'path', 'pod_id'],
			['inbox_id', 'path', 'inbox_id'],
			['direction', 'path', 'direction'],
			['type', 'path', 'type'],
			['entry', 'path', 'entry'],
		],
		input: {
			type: 'object',
			properties: {
				pod_id: {
					type: 'string',
					description:
						'Only this pod. Leave it out for everything the key can reach. Give inbox_id or pod_id, not both.',
				},
				inbox_id: {
					type: 'string',
					description:
						'Only this inbox: its inbox_id, an address such as support@agentmail.to. Leave it out for everything the key can reach.',
				},
				direction: { $ref: 'lists_Direction' },
				type: { $ref: 'lists_ListType' },
				entry: { type: 'string', description: 'Email address or domain.' },
			},
			required: ['direction', 'entry', 'type'],
		},
		output: {
			type: 'object',
			properties: {
				ok: {
					type: 'boolean',
					description:
						'AgentMail accepted the request. Its answer has no details.',
				},
			},
		},
	}),
	'lists.get': () => ({
		id: 'lists.get',
		method: 'GET',
		path: '/v0/lists/{direction}/{type}/{entry}',
		scopes: {
			inbox_id: '/v0/inboxes/{inbox_id}/lists/{direction}/{type}/{entry}',
			pod_id: '/v0/pods/{pod_id}/lists/{direction}/{type}/{entry}',
		},
		request: 'none',
		response: 'json',
		fields: [
			['pod_id', 'path', 'pod_id'],
			['inbox_id', 'path', 'inbox_id'],
			['direction', 'path', 'direction'],
			['type', 'path', 'type'],
			['entry', 'path', 'entry'],
		],
		input: {
			type: 'object',
			properties: {
				pod_id: {
					type: 'string',
					description:
						'Only this pod. Leave it out for everything the key can reach. Give inbox_id or pod_id, not both.',
				},
				inbox_id: {
					type: 'string',
					description:
						'Only this inbox: its inbox_id, an address such as support@agentmail.to. Leave it out for everything the key can reach.',
				},
				direction: { $ref: 'lists_Direction' },
				type: { $ref: 'lists_ListType' },
				entry: { type: 'string', description: 'Email address or domain.' },
			},
			required: ['direction', 'entry', 'type'],
		},
		output: {
			anyOf: [{ $ref: 'lists_ListEntry' }, { $ref: 'lists_PodListEntry' }],
		},
	}),
	'lists.list': () => ({
		id: 'lists.list',
		method: 'GET',
		path: '/v0/lists/{direction}/{type}',
		scopes: {
			inbox_id: '/v0/inboxes/{inbox_id}/lists/{direction}/{type}',
			pod_id: '/v0/pods/{pod_id}/lists/{direction}/{type}',
		},
		request: 'none',
		response: 'json',
		fields: [
			['pod_id', 'path', 'pod_id'],
			['inbox_id', 'path', 'inbox_id'],
			['direction', 'path', 'direction'],
			['type', 'path', 'type'],
			['limit', 'query', 'limit'],
			['page_token', 'query', 'page_token'],
		],
		input: {
			type: 'object',
			properties: {
				pod_id: {
					type: 'string',
					description:
						'Only this pod. Leave it out for everything the key can reach. Give inbox_id or pod_id, not both.',
				},
				inbox_id: {
					type: 'string',
					description:
						'Only this inbox: its inbox_id, an address such as support@agentmail.to. Leave it out for everything the key can reach.',
				},
				direction: { $ref: 'lists_Direction' },
				type: { $ref: 'lists_ListType' },
				limit: { $ref: 'Limit' },
				page_token: { $ref: 'PageToken' },
			},
			required: ['direction', 'type'],
		},
		output: {
			anyOf: [
				{ $ref: 'lists_ListListEntriesResponse' },
				{ $ref: 'lists_PodListListEntriesResponse' },
			],
		},
	}),
	'messages.batchGet': () => ({
		id: 'messages.batchGet',
		method: 'POST',
		path: '/v0/inboxes/{inbox_id}/messages/batch-get',
		request: 'json',
		response: 'json',
		fields: [
			['inbox_id', 'path', 'inbox_id'],
			['message_ids', 'body', 'message_ids'],
		],
		input: {
			type: 'object',
			properties: {
				inbox_id: { $ref: 'inboxes_InboxId' },
				message_ids: { $ref: 'messages_BatchGetMessagesMessageIds' },
			},
			required: ['inbox_id', 'message_ids'],
		},
		output: { $ref: 'messages_BatchGetMessagesResponse' },
	}),
	'messages.batchUpdate': () => ({
		id: 'messages.batchUpdate',
		method: 'POST',
		path: '/v0/inboxes/{inbox_id}/messages/batch-update',
		request: 'json',
		response: 'json',
		fields: [
			['inbox_id', 'path', 'inbox_id'],
			['message_ids', 'body', 'message_ids'],
			['add_labels', 'body', 'add_labels'],
			['remove_labels', 'body', 'remove_labels'],
		],
		input: {
			type: 'object',
			properties: {
				inbox_id: { $ref: 'inboxes_InboxId' },
				message_ids: { $ref: 'messages_BatchUpdateMessagesMessageIds' },
				add_labels: {
					description: 'Label or labels to add to every message.',
					$ref: 'messages_UpdateMessageLabels',
				},
				remove_labels: {
					description: 'Label or labels to remove from every message.',
					$ref: 'messages_UpdateMessageLabels',
				},
			},
			required: ['inbox_id', 'message_ids'],
		},
		output: { $ref: 'messages_BatchUpdateMessagesResponse' },
	}),
	'messages.delete': () => ({
		id: 'messages.delete',
		method: 'DELETE',
		path: '/v0/inboxes/{inbox_id}/messages/{message_id}',
		request: 'none',
		response: 'empty',
		fields: [
			['inbox_id', 'path', 'inbox_id'],
			['message_id', 'path', 'message_id'],
		],
		input: {
			type: 'object',
			properties: {
				inbox_id: { $ref: 'inboxes_InboxId' },
				message_id: { $ref: 'messages_MessageId' },
			},
			required: ['inbox_id', 'message_id'],
		},
		output: {
			type: 'object',
			properties: {
				ok: {
					type: 'boolean',
					description:
						'AgentMail accepted the request. Its answer has no details.',
				},
			},
		},
	}),
	'messages.forward': () => ({
		id: 'messages.forward',
		method: 'POST',
		path: '/v0/inboxes/{inbox_id}/messages/{message_id}/forward',
		request: 'json',
		response: 'json',
		fields: [
			['inbox_id', 'path', 'inbox_id'],
			['message_id', 'path', 'message_id'],
			['idempotency_key', 'header', 'Idempotency-Key'],
			['labels', 'body', 'labels'],
			['reply_to', 'body', 'reply_to'],
			['to', 'body', 'to'],
			['cc', 'body', 'cc'],
			['bcc', 'body', 'bcc'],
			['subject', 'body', 'subject'],
			['text', 'body', 'text'],
			['html', 'body', 'html'],
			['attachments', 'body', 'attachments'],
			['headers', 'body', 'headers'],
			['track_opens', 'body', 'track_opens'],
		],
		input: {
			type: 'object',
			properties: {
				inbox_id: { $ref: 'inboxes_InboxId' },
				message_id: { $ref: 'messages_MessageId' },
				idempotency_key: {
					minLength: 1,
					maxLength: 256,
					pattern: '^[A-Za-z0-9._~-]+$',
					type: 'string',
					description:
						'A key of your own, new for each email: 1 to 256 letters, digits or . _ ~ - characters. Sending again with the same key within 24 hours returns the first email and sends no second one.',
				},
				labels: { $ref: 'messages_MessageLabels' },
				reply_to: { $ref: 'messages_SendMessageReplyTo' },
				to: { $ref: 'messages_SendMessageTo' },
				cc: { $ref: 'messages_SendMessageCc' },
				bcc: { $ref: 'messages_SendMessageBcc' },
				subject: { $ref: 'messages_MessageSubject' },
				text: { $ref: 'messages_MessageText' },
				html: { $ref: 'messages_MessageHtml' },
				attachments: { $ref: 'messages_SendMessageAttachments' },
				headers: { $ref: 'messages_SendMessageHeaders' },
				track_opens: { $ref: 'messages_TrackOpens' },
			},
			required: ['inbox_id', 'message_id'],
		},
		output: { $ref: 'messages_SendMessageResponse' },
	}),
	'messages.get': () => ({
		id: 'messages.get',
		method: 'GET',
		path: '/v0/inboxes/{inbox_id}/messages/{message_id}',
		request: 'none',
		response: 'json',
		fields: [
			['inbox_id', 'path', 'inbox_id'],
			['message_id', 'path', 'message_id'],
		],
		input: {
			type: 'object',
			properties: {
				inbox_id: { $ref: 'inboxes_InboxId' },
				message_id: { $ref: 'messages_MessageId' },
			},
			required: ['inbox_id', 'message_id'],
		},
		output: { $ref: 'messages_Message' },
	}),
	'messages.getAttachment': () => ({
		id: 'messages.getAttachment',
		method: 'GET',
		path: '/v0/inboxes/{inbox_id}/messages/{message_id}/attachments/{attachment_id}',
		request: 'none',
		response: 'json',
		fields: [
			['inbox_id', 'path', 'inbox_id'],
			['message_id', 'path', 'message_id'],
			['attachment_id', 'path', 'attachment_id'],
		],
		input: {
			type: 'object',
			properties: {
				inbox_id: { $ref: 'inboxes_InboxId' },
				message_id: { $ref: 'messages_MessageId' },
				attachment_id: { $ref: 'attachments_AttachmentId' },
			},
			required: ['attachment_id', 'inbox_id', 'message_id'],
		},
		output: { $ref: 'attachments_AttachmentResponse' },
	}),
	'messages.getRaw': () => ({
		id: 'messages.getRaw',
		method: 'GET',
		path: '/v0/inboxes/{inbox_id}/messages/{message_id}/raw',
		request: 'none',
		response: 'json',
		fields: [
			['inbox_id', 'path', 'inbox_id'],
			['message_id', 'path', 'message_id'],
		],
		input: {
			type: 'object',
			properties: {
				inbox_id: { $ref: 'inboxes_InboxId' },
				message_id: { $ref: 'messages_MessageId' },
			},
			required: ['inbox_id', 'message_id'],
		},
		output: { $ref: 'messages_RawMessageResponse' },
	}),
	'messages.list': () => ({
		id: 'messages.list',
		method: 'GET',
		path: '/v0/inboxes/{inbox_id}/messages',
		request: 'none',
		response: 'json',
		fields: [
			['inbox_id', 'path', 'inbox_id'],
			['limit', 'query', 'limit'],
			['page_token', 'query', 'page_token'],
			['labels', 'query', 'labels'],
			['before', 'query', 'before'],
			['after', 'query', 'after'],
			['ascending', 'query', 'ascending'],
			['include_spam', 'query', 'include_spam'],
			['include_blocked', 'query', 'include_blocked'],
			['include_unauthenticated', 'query', 'include_unauthenticated'],
			['include_trash', 'query', 'include_trash'],
			['from', 'query', 'from'],
			['to', 'query', 'to'],
			['subject', 'query', 'subject'],
		],
		input: {
			type: 'object',
			properties: {
				inbox_id: { $ref: 'inboxes_InboxId' },
				limit: { $ref: 'Limit' },
				page_token: { $ref: 'PageToken' },
				labels: { $ref: 'Labels' },
				before: { $ref: 'Before' },
				after: { $ref: 'After' },
				ascending: { $ref: 'Ascending' },
				include_spam: { $ref: 'IncludeSpam' },
				include_blocked: { $ref: 'IncludeBlocked' },
				include_unauthenticated: { $ref: 'IncludeUnauthenticated' },
				include_trash: { $ref: 'IncludeTrash' },
				from: {
					type: 'array',
					items: { type: 'string' },
					description:
						'Filter to messages whose sender contains this value (substring match). Repeatable; all values must match.',
				},
				to: {
					type: 'array',
					items: { type: 'string' },
					description:
						'Filter to messages whose recipients (to, cc, or bcc) contain this value (substring match). Repeatable; all values must match.',
				},
				subject: {
					type: 'array',
					items: { type: 'string' },
					description:
						'Filter to messages whose subject contains this value (substring match). Repeatable; all values must match.',
				},
			},
			required: ['inbox_id'],
		},
		output: { $ref: 'messages_ListMessagesResponse' },
	}),
	'messages.releaseHeldMessage': () => ({
		id: 'messages.releaseHeldMessage',
		method: 'POST',
		path: '/v0/inboxes/{inbox_id}/messages/{message_id}/agent-armor/release',
		request: 'json',
		response: 'json',
		fields: [
			['inbox_id', 'path', 'inbox_id'],
			['message_id', 'path', 'message_id'],
			['reason', 'body', 'reason'],
		],
		input: {
			type: 'object',
			properties: {
				inbox_id: { $ref: 'inboxes_InboxId' },
				message_id: { $ref: 'messages_MessageId' },
				reason: {
					description:
						'Why the message is safe to release, up to 2,048 characters and not blank. Recorded on the message.',
					type: 'string',
				},
			},
			required: ['inbox_id', 'message_id', 'reason'],
		},
		output: { $ref: 'agentArmor_ReleaseAgentArmorMessageResponse' },
	}),
	'messages.reply': () => ({
		id: 'messages.reply',
		method: 'POST',
		path: '/v0/inboxes/{inbox_id}/messages/{message_id}/reply',
		request: 'json',
		response: 'json',
		fields: [
			['inbox_id', 'path', 'inbox_id'],
			['message_id', 'path', 'message_id'],
			['idempotency_key', 'header', 'Idempotency-Key'],
			['labels', 'body', 'labels'],
			['reply_to', 'body', 'reply_to'],
			['to', 'body', 'to'],
			['cc', 'body', 'cc'],
			['bcc', 'body', 'bcc'],
			['reply_all', 'body', 'reply_all'],
			['text', 'body', 'text'],
			['html', 'body', 'html'],
			['attachments', 'body', 'attachments'],
			['headers', 'body', 'headers'],
			['track_opens', 'body', 'track_opens'],
		],
		input: {
			type: 'object',
			properties: {
				inbox_id: { $ref: 'inboxes_InboxId' },
				message_id: { $ref: 'messages_MessageId' },
				idempotency_key: {
					minLength: 1,
					maxLength: 256,
					pattern: '^[A-Za-z0-9._~-]+$',
					type: 'string',
					description:
						'A key of your own, new for each email: 1 to 256 letters, digits or . _ ~ - characters. Sending again with the same key within 24 hours returns the first email and sends no second one.',
				},
				labels: { $ref: 'messages_MessageLabels' },
				reply_to: { $ref: 'messages_SendMessageReplyTo' },
				to: { $ref: 'messages_SendMessageTo' },
				cc: { $ref: 'messages_SendMessageCc' },
				bcc: { $ref: 'messages_SendMessageBcc' },
				reply_all: { $ref: 'messages_ReplyAll' },
				text: { $ref: 'messages_MessageText' },
				html: { $ref: 'messages_MessageHtml' },
				attachments: { $ref: 'messages_SendMessageAttachments' },
				headers: { $ref: 'messages_SendMessageHeaders' },
				track_opens: { $ref: 'messages_TrackOpens' },
			},
			required: ['inbox_id', 'message_id'],
		},
		output: { $ref: 'messages_SendMessageResponse' },
	}),
	'messages.replyAll': () => ({
		id: 'messages.replyAll',
		method: 'POST',
		path: '/v0/inboxes/{inbox_id}/messages/{message_id}/reply-all',
		request: 'json',
		response: 'json',
		fields: [
			['inbox_id', 'path', 'inbox_id'],
			['message_id', 'path', 'message_id'],
			['idempotency_key', 'header', 'Idempotency-Key'],
			['labels', 'body', 'labels'],
			['reply_to', 'body', 'reply_to'],
			['text', 'body', 'text'],
			['html', 'body', 'html'],
			['attachments', 'body', 'attachments'],
			['headers', 'body', 'headers'],
			['track_opens', 'body', 'track_opens'],
		],
		input: {
			type: 'object',
			properties: {
				inbox_id: { $ref: 'inboxes_InboxId' },
				message_id: { $ref: 'messages_MessageId' },
				idempotency_key: {
					minLength: 1,
					maxLength: 256,
					pattern: '^[A-Za-z0-9._~-]+$',
					type: 'string',
					description:
						'A key of your own, new for each email: 1 to 256 letters, digits or . _ ~ - characters. Sending again with the same key within 24 hours returns the first email and sends no second one.',
				},
				labels: { $ref: 'messages_MessageLabels' },
				reply_to: { $ref: 'messages_SendMessageReplyTo' },
				text: { $ref: 'messages_MessageText' },
				html: { $ref: 'messages_MessageHtml' },
				attachments: { $ref: 'messages_SendMessageAttachments' },
				headers: { $ref: 'messages_SendMessageHeaders' },
				track_opens: { $ref: 'messages_TrackOpens' },
			},
			required: ['inbox_id', 'message_id'],
		},
		output: { $ref: 'messages_SendMessageResponse' },
	}),
	'messages.search': () => ({
		id: 'messages.search',
		method: 'GET',
		path: '/v0/inboxes/{inbox_id}/messages/search',
		request: 'none',
		response: 'json',
		fields: [
			['inbox_id', 'path', 'inbox_id'],
			['q', 'query', 'q'],
			['limit', 'query', 'limit'],
			['page_token', 'query', 'page_token'],
			['before', 'query', 'before'],
			['after', 'query', 'after'],
		],
		input: {
			type: 'object',
			properties: {
				inbox_id: { $ref: 'inboxes_InboxId' },
				q: { $ref: 'Query' },
				limit: { $ref: 'Limit' },
				page_token: { $ref: 'PageToken' },
				before: { $ref: 'Before' },
				after: { $ref: 'After' },
			},
			required: ['inbox_id', 'q'],
		},
		output: { $ref: 'messages_SearchMessagesResponse' },
	}),
	'messages.send': () => ({
		id: 'messages.send',
		method: 'POST',
		path: '/v0/inboxes/{inbox_id}/messages/send',
		request: 'json',
		response: 'json',
		fields: [
			['inbox_id', 'path', 'inbox_id'],
			['idempotency_key', 'header', 'Idempotency-Key'],
			['labels', 'body', 'labels'],
			['reply_to', 'body', 'reply_to'],
			['to', 'body', 'to'],
			['cc', 'body', 'cc'],
			['bcc', 'body', 'bcc'],
			['subject', 'body', 'subject'],
			['text', 'body', 'text'],
			['html', 'body', 'html'],
			['attachments', 'body', 'attachments'],
			['headers', 'body', 'headers'],
			['track_opens', 'body', 'track_opens'],
		],
		input: {
			type: 'object',
			properties: {
				inbox_id: { $ref: 'inboxes_InboxId' },
				idempotency_key: {
					minLength: 1,
					maxLength: 256,
					pattern: '^[A-Za-z0-9._~-]+$',
					type: 'string',
					description:
						'A key of your own, new for each email: 1 to 256 letters, digits or . _ ~ - characters. Sending again with the same key within 24 hours returns the first email and sends no second one.',
				},
				labels: { $ref: 'messages_MessageLabels' },
				reply_to: { $ref: 'messages_SendMessageReplyTo' },
				to: { $ref: 'messages_SendMessageTo' },
				cc: { $ref: 'messages_SendMessageCc' },
				bcc: { $ref: 'messages_SendMessageBcc' },
				subject: { $ref: 'messages_MessageSubject' },
				text: { $ref: 'messages_MessageText' },
				html: { $ref: 'messages_MessageHtml' },
				attachments: { $ref: 'messages_SendMessageAttachments' },
				headers: { $ref: 'messages_SendMessageHeaders' },
				track_opens: { $ref: 'messages_TrackOpens' },
			},
			required: ['inbox_id'],
		},
		output: { $ref: 'messages_SendMessageResponse' },
	}),
	'messages.sendAgentArmorFeedback': () => ({
		id: 'messages.sendAgentArmorFeedback',
		method: 'POST',
		path: '/v0/inboxes/{inbox_id}/messages/{message_id}/agent-armor/feedback',
		request: 'json',
		response: 'json',
		fields: [
			['inbox_id', 'path', 'inbox_id'],
			['message_id', 'path', 'message_id'],
			['feedback', 'body', 'feedback'],
			['notes', 'body', 'notes'],
		],
		input: {
			type: 'object',
			properties: {
				inbox_id: { $ref: 'inboxes_InboxId' },
				message_id: { $ref: 'messages_MessageId' },
				feedback: { $ref: 'agentArmor_AgentArmorFeedbackValue' },
				notes: {
					description:
						'Anything else about the verdict, up to 2,048 characters.',
					type: 'string',
				},
			},
			required: ['feedback', 'inbox_id', 'message_id'],
		},
		output: { $ref: 'agentArmor_AgentArmorFeedback' },
	}),
	'messages.update': () => ({
		id: 'messages.update',
		method: 'PATCH',
		path: '/v0/inboxes/{inbox_id}/messages/{message_id}',
		request: 'json',
		response: 'json',
		fields: [
			['inbox_id', 'path', 'inbox_id'],
			['message_id', 'path', 'message_id'],
			['add_labels', 'body', 'add_labels'],
			['remove_labels', 'body', 'remove_labels'],
		],
		input: {
			type: 'object',
			properties: {
				inbox_id: { $ref: 'inboxes_InboxId' },
				message_id: { $ref: 'messages_MessageId' },
				add_labels: {
					description: 'Label or labels to add to message.',
					$ref: 'messages_UpdateMessageLabels',
				},
				remove_labels: {
					description: 'Label or labels to remove from message.',
					$ref: 'messages_UpdateMessageLabels',
				},
			},
			required: ['inbox_id', 'message_id'],
		},
		output: { $ref: 'messages_UpdateMessageResponse' },
	}),
	'metrics.queryEvents': () => ({
		id: 'metrics.queryEvents',
		method: 'GET',
		path: '/v0/metrics/events',
		scopes: {
			inbox_id: '/v0/inboxes/{inbox_id}/metrics/events',
			pod_id: '/v0/pods/{pod_id}/metrics/events',
		},
		request: 'none',
		response: 'json',
		fields: [
			['pod_id', 'path', 'pod_id'],
			['inbox_id', 'path', 'inbox_id'],
			['event_types', 'query', 'event_types'],
			['start', 'query', 'start'],
			['end', 'query', 'end'],
			['period', 'query', 'period'],
			['limit', 'query', 'limit'],
			['descending', 'query', 'descending'],
		],
		input: {
			type: 'object',
			properties: {
				pod_id: {
					type: 'string',
					description:
						'Only this pod. Leave it out for everything the key can reach. Give inbox_id or pod_id, not both.',
				},
				inbox_id: {
					type: 'string',
					description:
						'Only this inbox: its inbox_id, an address such as support@agentmail.to. Leave it out for everything the key can reach.',
				},
				event_types: { $ref: 'metrics_MetricEventTypes' },
				start: { $ref: 'metrics_Start' },
				end: { $ref: 'metrics_End' },
				period: { $ref: 'metrics_Period' },
				limit: { $ref: 'metrics_MetricLimit' },
				descending: { $ref: 'metrics_Descending' },
			},
			required: [],
		},
		output: { $ref: 'metrics_QueryMetricsResponse' },
	}),
	'metrics.queryRates': () => ({
		id: 'metrics.queryRates',
		method: 'GET',
		path: '/v0/metrics/rates',
		scopes: {
			inbox_id: '/v0/inboxes/{inbox_id}/metrics/rates',
			pod_id: '/v0/pods/{pod_id}/metrics/rates',
		},
		request: 'none',
		response: 'json',
		fields: [
			['pod_id', 'path', 'pod_id'],
			['inbox_id', 'path', 'inbox_id'],
			['rate_types', 'query', 'rate_types'],
			['start', 'query', 'start'],
			['end', 'query', 'end'],
			['period', 'query', 'period'],
			['window', 'query', 'window'],
			['limit', 'query', 'limit'],
			['descending', 'query', 'descending'],
		],
		input: {
			type: 'object',
			properties: {
				pod_id: {
					type: 'string',
					description:
						'Only this pod. Leave it out for everything the key can reach. Give inbox_id or pod_id, not both.',
				},
				inbox_id: {
					type: 'string',
					description:
						'Only this inbox: its inbox_id, an address such as support@agentmail.to. Leave it out for everything the key can reach.',
				},
				rate_types: { $ref: 'metrics_RateTypes' },
				start: { $ref: 'metrics_Start' },
				end: { $ref: 'metrics_End' },
				period: { $ref: 'metrics_RatePeriod' },
				window: { $ref: 'metrics_Window' },
				limit: { $ref: 'metrics_MetricLimit' },
				descending: { $ref: 'metrics_Descending' },
			},
			required: [],
		},
		output: { $ref: 'metrics_QueryRatesResponse' },
	}),
	'metrics.queryUsage': () => ({
		id: 'metrics.queryUsage',
		method: 'GET',
		path: '/v0/metrics/usage',
		scopes: {
			inbox_id: '/v0/inboxes/{inbox_id}/metrics/usage',
			pod_id: '/v0/pods/{pod_id}/metrics/usage',
		},
		request: 'none',
		response: 'json',
		fields: [
			['pod_id', 'path', 'pod_id'],
			['inbox_id', 'path', 'inbox_id'],
			['usage_types', 'query', 'usage_types'],
			['start', 'query', 'start'],
			['end', 'query', 'end'],
			['period', 'query', 'period'],
			['limit', 'query', 'limit'],
			['descending', 'query', 'descending'],
		],
		input: {
			type: 'object',
			properties: {
				pod_id: {
					type: 'string',
					description:
						'Only this pod. Leave it out for everything the key can reach. Give inbox_id or pod_id, not both.',
				},
				inbox_id: {
					type: 'string',
					description:
						'Only this inbox: its inbox_id, an address such as support@agentmail.to. Leave it out for everything the key can reach.',
				},
				usage_types: { $ref: 'metrics_UsageTypes' },
				start: { $ref: 'metrics_Start' },
				end: { $ref: 'metrics_End' },
				period: { $ref: 'metrics_Period' },
				limit: { $ref: 'metrics_MetricLimit' },
				descending: { $ref: 'metrics_Descending' },
			},
			required: [],
		},
		output: { $ref: 'metrics_QueryUsageResponse' },
	}),
	'organizations.get': () => ({
		id: 'organizations.get',
		method: 'GET',
		path: '/v0/organizations',
		request: 'none',
		response: 'json',
		fields: [],
		input: { type: 'object', properties: {}, required: [] },
		output: { $ref: 'organizations_Organization' },
	}),
	'organizations.getLabs': () => ({
		id: 'organizations.getLabs',
		method: 'GET',
		path: '/v0/organizations/labs',
		request: 'none',
		response: 'json',
		fields: [],
		input: { type: 'object', properties: {}, required: [] },
		output: { $ref: 'organizations_OrganizationLabs' },
	}),
	'organizations.joinLabs': () => ({
		id: 'organizations.joinLabs',
		method: 'POST',
		path: '/v0/organizations/labs',
		request: 'none',
		response: 'json',
		fields: [],
		input: { type: 'object', properties: {}, required: [] },
		output: { $ref: 'organizations_OrganizationLabs' },
	}),
	'pods.create': () => ({
		id: 'pods.create',
		method: 'POST',
		path: '/v0/pods',
		request: 'json',
		response: 'json',
		fields: [
			['name', 'body', 'name'],
			['client_id', 'body', 'client_id'],
		],
		input: {
			type: 'object',
			properties: {
				name: { $ref: 'pods_Name' },
				client_id: { $ref: 'pods_ClientId' },
			},
			required: [],
		},
		output: { $ref: 'pods_Pod' },
	}),
	'pods.delete': () => ({
		id: 'pods.delete',
		method: 'DELETE',
		path: '/v0/pods/{pod_id}',
		request: 'none',
		response: 'empty',
		fields: [['pod_id', 'path', 'pod_id']],
		input: {
			type: 'object',
			properties: { pod_id: { $ref: 'pods_PodId' } },
			required: ['pod_id'],
		},
		output: {
			type: 'object',
			properties: {
				ok: {
					type: 'boolean',
					description:
						'AgentMail accepted the request. Its answer has no details.',
				},
			},
		},
	}),
	'pods.get': () => ({
		id: 'pods.get',
		method: 'GET',
		path: '/v0/pods/{pod_id}',
		request: 'none',
		response: 'json',
		fields: [['pod_id', 'path', 'pod_id']],
		input: {
			type: 'object',
			properties: { pod_id: { $ref: 'pods_PodId' } },
			required: ['pod_id'],
		},
		output: { $ref: 'pods_Pod' },
	}),
	'pods.list': () => ({
		id: 'pods.list',
		method: 'GET',
		path: '/v0/pods',
		request: 'none',
		response: 'json',
		fields: [
			['limit', 'query', 'limit'],
			['page_token', 'query', 'page_token'],
			['ascending', 'query', 'ascending'],
		],
		input: {
			type: 'object',
			properties: {
				limit: { $ref: 'Limit' },
				page_token: { $ref: 'PageToken' },
				ascending: { $ref: 'Ascending' },
			},
			required: [],
		},
		output: { $ref: 'pods_ListPodsResponse' },
	}),
	'pods.search': () => ({
		id: 'pods.search',
		method: 'GET',
		path: '/v0/pods/search',
		request: 'none',
		response: 'json',
		fields: [
			['q', 'query', 'q'],
			['limit', 'query', 'limit'],
			['page_token', 'query', 'page_token'],
		],
		input: {
			type: 'object',
			properties: {
				q: { type: 'string' },
				limit: { $ref: 'Limit' },
				page_token: { $ref: 'PageToken' },
			},
			required: ['q'],
		},
		output: { $ref: 'pods_ListPodsResponse' },
	}),
	'pollingWebhooks.create': () => ({
		id: 'pollingWebhooks.create',
		method: 'POST',
		path: '/v0/webhooks/polling',
		scopes: {
			inbox_id: '/v0/inboxes/{inbox_id}/webhooks/polling',
			pod_id: '/v0/pods/{pod_id}/webhooks/polling',
		},
		request: 'json',
		response: 'json',
		fields: [
			['pod_id', 'path', 'pod_id'],
			['inbox_id', 'path', 'inbox_id'],
			['client_id', 'body', 'client_id'],
			['event_types', 'body', 'event_types'],
			['inbox_ids', 'body', 'inbox_ids'],
			['pod_ids', 'body', 'pod_ids'],
		],
		input: {
			type: 'object',
			properties: {
				pod_id: {
					type: 'string',
					description:
						'Only this pod. Leave it out for everything the key can reach. Give inbox_id or pod_id, not both.',
				},
				inbox_id: {
					type: 'string',
					description:
						'Only this inbox: its inbox_id, an address such as support@agentmail.to. Leave it out for everything the key can reach.',
				},
				client_id: { $ref: 'webhooks_polling_PollingClientId' },
				event_types: { $ref: 'webhooks_CreateWebhookEventTypes' },
				inbox_ids: { $ref: 'events_InboxIds' },
				pod_ids: {
					description:
						'Pods for which to receive events. Maximum 10 channels (pods plus inboxes) per subscription. The subscription receives an event that matches any listed pod or inbox, so a listed pod already covers every inbox in it.',
					$ref: 'events_PodIds',
				},
			},
			required: ['client_id', 'event_types'],
		},
		output: { $ref: 'webhooks_polling_CreatePollingWebhookResponse' },
	}),
	'pollingWebhooks.delete': () => ({
		id: 'pollingWebhooks.delete',
		method: 'DELETE',
		path: '/v0/webhooks/polling/{webhook_id}',
		scopes: {
			inbox_id: '/v0/inboxes/{inbox_id}/webhooks/polling/{webhook_id}',
			pod_id: '/v0/pods/{pod_id}/webhooks/polling/{webhook_id}',
		},
		request: 'none',
		response: 'empty',
		fields: [
			['pod_id', 'path', 'pod_id'],
			['inbox_id', 'path', 'inbox_id'],
			['webhook_id', 'path', 'webhook_id'],
		],
		input: {
			type: 'object',
			properties: {
				pod_id: {
					type: 'string',
					description:
						'Only this pod. Leave it out for everything the key can reach. Give inbox_id or pod_id, not both.',
				},
				inbox_id: {
					type: 'string',
					description:
						'Only this inbox: its inbox_id, an address such as support@agentmail.to. Leave it out for everything the key can reach.',
				},
				webhook_id: { $ref: 'webhooks_WebhookId' },
			},
			required: ['webhook_id'],
		},
		output: {
			type: 'object',
			properties: {
				ok: {
					type: 'boolean',
					description:
						'AgentMail accepted the request. Its answer has no details.',
				},
			},
		},
	}),
	'pollingWebhooks.get': () => ({
		id: 'pollingWebhooks.get',
		method: 'GET',
		path: '/v0/webhooks/polling/{webhook_id}',
		scopes: {
			inbox_id: '/v0/inboxes/{inbox_id}/webhooks/polling/{webhook_id}',
			pod_id: '/v0/pods/{pod_id}/webhooks/polling/{webhook_id}',
		},
		request: 'none',
		response: 'json',
		fields: [
			['pod_id', 'path', 'pod_id'],
			['inbox_id', 'path', 'inbox_id'],
			['webhook_id', 'path', 'webhook_id'],
		],
		input: {
			type: 'object',
			properties: {
				pod_id: {
					type: 'string',
					description:
						'Only this pod. Leave it out for everything the key can reach. Give inbox_id or pod_id, not both.',
				},
				inbox_id: {
					type: 'string',
					description:
						'Only this inbox: its inbox_id, an address such as support@agentmail.to. Leave it out for everything the key can reach.',
				},
				webhook_id: { $ref: 'webhooks_WebhookId' },
			},
			required: ['webhook_id'],
		},
		output: { $ref: 'webhooks_polling_PollingWebhook' },
	}),
	'pollingWebhooks.list': () => ({
		id: 'pollingWebhooks.list',
		method: 'GET',
		path: '/v0/webhooks/polling',
		scopes: {
			inbox_id: '/v0/inboxes/{inbox_id}/webhooks/polling',
			pod_id: '/v0/pods/{pod_id}/webhooks/polling',
		},
		request: 'none',
		response: 'json',
		fields: [
			['pod_id', 'path', 'pod_id'],
			['inbox_id', 'path', 'inbox_id'],
			['limit', 'query', 'limit'],
			['page_token', 'query', 'page_token'],
			['ascending', 'query', 'ascending'],
		],
		input: {
			type: 'object',
			properties: {
				pod_id: {
					type: 'string',
					description:
						'Only this pod. Leave it out for everything the key can reach. Give inbox_id or pod_id, not both.',
				},
				inbox_id: {
					type: 'string',
					description:
						'Only this inbox: its inbox_id, an address such as support@agentmail.to. Leave it out for everything the key can reach.',
				},
				limit: { $ref: 'Limit' },
				page_token: { $ref: 'PageToken' },
				ascending: { $ref: 'Ascending' },
			},
			required: [],
		},
		output: { $ref: 'webhooks_polling_ListPollingWebhooksResponse' },
	}),
	'pollingWebhooks.update': () => ({
		id: 'pollingWebhooks.update',
		method: 'PATCH',
		path: '/v0/webhooks/polling/{webhook_id}',
		scopes: {
			inbox_id: '/v0/inboxes/{inbox_id}/webhooks/polling/{webhook_id}',
			pod_id: '/v0/pods/{pod_id}/webhooks/polling/{webhook_id}',
		},
		request: 'json',
		response: 'json',
		fields: [
			['pod_id', 'path', 'pod_id'],
			['inbox_id', 'path', 'inbox_id'],
			['webhook_id', 'path', 'webhook_id'],
			['enabled', 'body', 'enabled'],
		],
		input: {
			type: 'object',
			properties: {
				pod_id: {
					type: 'string',
					description:
						'Only this pod. Leave it out for everything the key can reach. Give inbox_id or pod_id, not both.',
				},
				inbox_id: {
					type: 'string',
					description:
						'Only this inbox: its inbox_id, an address such as support@agentmail.to. Leave it out for everything the key can reach.',
				},
				webhook_id: { $ref: 'webhooks_WebhookId' },
				enabled: {
					description:
						'Set to false to pause the subscription: its token stops working at once, and the events that arrive while it is disabled are kept. While it is disabled, a create with its `client_id` returns `409`. Set to true to resume it, then create again with the same `client_id` to get a new token, which reads the kept events from where your consumer left off.',
					type: 'boolean',
				},
			},
			required: ['webhook_id'],
		},
		output: { $ref: 'webhooks_polling_PollingWebhook' },
	}),
	'smartLabels.delete': () => ({
		id: 'smartLabels.delete',
		method: 'DELETE',
		path: '/v0/smart-labels',
		scopes: {
			inbox_id: '/v0/inboxes/{inbox_id}/smart-labels',
			pod_id: '/v0/pods/{pod_id}/smart-labels',
		},
		request: 'none',
		response: 'json',
		fields: [
			['pod_id', 'path', 'pod_id'],
			['inbox_id', 'path', 'inbox_id'],
		],
		input: {
			type: 'object',
			properties: {
				pod_id: {
					type: 'string',
					description:
						'Only this pod. Leave it out for everything the key can reach. Give inbox_id or pod_id, not both.',
				},
				inbox_id: {
					type: 'string',
					description:
						'Only this inbox: its inbox_id, an address such as support@agentmail.to. Leave it out for everything the key can reach.',
				},
			},
			required: [],
		},
		output: { $ref: 'smartLabels_SmartLabels' },
	}),
	'smartLabels.get': () => ({
		id: 'smartLabels.get',
		method: 'GET',
		path: '/v0/smart-labels',
		scopes: {
			inbox_id: '/v0/inboxes/{inbox_id}/smart-labels',
			pod_id: '/v0/pods/{pod_id}/smart-labels',
		},
		request: 'none',
		response: 'json',
		fields: [
			['pod_id', 'path', 'pod_id'],
			['inbox_id', 'path', 'inbox_id'],
		],
		input: {
			type: 'object',
			properties: {
				pod_id: {
					type: 'string',
					description:
						'Only this pod. Leave it out for everything the key can reach. Give inbox_id or pod_id, not both.',
				},
				inbox_id: {
					type: 'string',
					description:
						'Only this inbox: its inbox_id, an address such as support@agentmail.to. Leave it out for everything the key can reach.',
				},
			},
			required: [],
		},
		output: { $ref: 'smartLabels_SmartLabels' },
	}),
	'smartLabels.update': () => ({
		id: 'smartLabels.update',
		method: 'PUT',
		path: '/v0/smart-labels',
		scopes: {
			inbox_id: '/v0/inboxes/{inbox_id}/smart-labels',
			pod_id: '/v0/pods/{pod_id}/smart-labels',
		},
		request: 'json',
		response: 'json',
		fields: [
			['pod_id', 'path', 'pod_id'],
			['inbox_id', 'path', 'inbox_id'],
			['smart_labels', 'body', 'smart_labels'],
		],
		input: {
			type: 'object',
			properties: {
				pod_id: {
					type: 'string',
					description:
						'Only this pod. Leave it out for everything the key can reach. Give inbox_id or pod_id, not both.',
				},
				inbox_id: {
					type: 'string',
					description:
						'Only this inbox: its inbox_id, an address such as support@agentmail.to. Leave it out for everything the key can reach.',
				},
				smart_labels: {
					description:
						"The full set of smart labels for this level. It replaces the level's current set. At most 12, with no repeated names. Send an empty list to define none.",
					type: 'array',
					items: { $ref: 'smartLabels_SmartLabelInput' },
				},
			},
			required: ['smart_labels'],
		},
		output: { $ref: 'smartLabels_SmartLabels' },
	}),
	'threads.delete': () => ({
		id: 'threads.delete',
		method: 'DELETE',
		path: '/v0/threads/{thread_id}',
		scopes: {
			inbox_id: '/v0/inboxes/{inbox_id}/threads/{thread_id}',
			pod_id: '/v0/pods/{pod_id}/threads/{thread_id}',
		},
		request: 'none',
		response: 'empty',
		fields: [
			['pod_id', 'path', 'pod_id'],
			['inbox_id', 'path', 'inbox_id'],
			['thread_id', 'path', 'thread_id'],
		],
		input: {
			type: 'object',
			properties: {
				pod_id: {
					type: 'string',
					description:
						'Only this pod. Leave it out for everything the key can reach. Give inbox_id or pod_id, not both.',
				},
				inbox_id: {
					type: 'string',
					description:
						'Only this inbox: its inbox_id, an address such as support@agentmail.to. Leave it out for everything the key can reach.',
				},
				thread_id: { $ref: 'threads_ThreadId' },
			},
			required: ['thread_id'],
		},
		output: {
			type: 'object',
			properties: {
				ok: {
					type: 'boolean',
					description:
						'AgentMail accepted the request. Its answer has no details.',
				},
			},
		},
	}),
	'threads.get': () => ({
		id: 'threads.get',
		method: 'GET',
		path: '/v0/threads/{thread_id}',
		scopes: {
			inbox_id: '/v0/inboxes/{inbox_id}/threads/{thread_id}',
			pod_id: '/v0/pods/{pod_id}/threads/{thread_id}',
		},
		request: 'none',
		response: 'json',
		fields: [
			['pod_id', 'path', 'pod_id'],
			['inbox_id', 'path', 'inbox_id'],
			['thread_id', 'path', 'thread_id'],
			['limit', 'query', 'limit'],
			['page_token', 'query', 'page_token'],
		],
		input: {
			type: 'object',
			properties: {
				pod_id: {
					type: 'string',
					description:
						'Only this pod. Leave it out for everything the key can reach. Give inbox_id or pod_id, not both.',
				},
				inbox_id: {
					type: 'string',
					description:
						'Only this inbox: its inbox_id, an address such as support@agentmail.to. Leave it out for everything the key can reach.',
				},
				thread_id: { $ref: 'threads_ThreadId' },
				limit: {
					$ref: 'Limit',
					description:
						'Maximum number of messages to return. Cannot exceed 100.',
				},
				page_token: {
					$ref: 'PageToken',
					description:
						'Token returned by the previous response for retrieving the next, older page.',
				},
			},
			required: ['thread_id'],
		},
		output: { $ref: 'threads_Thread' },
	}),
	'threads.getAttachment': () => ({
		id: 'threads.getAttachment',
		method: 'GET',
		path: '/v0/threads/{thread_id}/attachments/{attachment_id}',
		scopes: {
			inbox_id:
				'/v0/inboxes/{inbox_id}/threads/{thread_id}/attachments/{attachment_id}',
			pod_id:
				'/v0/pods/{pod_id}/threads/{thread_id}/attachments/{attachment_id}',
		},
		request: 'none',
		response: 'json',
		fields: [
			['pod_id', 'path', 'pod_id'],
			['inbox_id', 'path', 'inbox_id'],
			['thread_id', 'path', 'thread_id'],
			['attachment_id', 'path', 'attachment_id'],
		],
		input: {
			type: 'object',
			properties: {
				pod_id: {
					type: 'string',
					description:
						'Only this pod. Leave it out for everything the key can reach. Give inbox_id or pod_id, not both.',
				},
				inbox_id: {
					type: 'string',
					description:
						'Only this inbox: its inbox_id, an address such as support@agentmail.to. Leave it out for everything the key can reach.',
				},
				thread_id: { $ref: 'threads_ThreadId' },
				attachment_id: { $ref: 'attachments_AttachmentId' },
			},
			required: ['attachment_id', 'thread_id'],
		},
		output: { $ref: 'attachments_AttachmentResponse' },
	}),
	'threads.list': () => ({
		id: 'threads.list',
		method: 'GET',
		path: '/v0/threads',
		scopes: {
			inbox_id: '/v0/inboxes/{inbox_id}/threads',
			pod_id: '/v0/pods/{pod_id}/threads',
		},
		request: 'none',
		response: 'json',
		fields: [
			['pod_id', 'path', 'pod_id'],
			['inbox_id', 'path', 'inbox_id'],
			['limit', 'query', 'limit'],
			['page_token', 'query', 'page_token'],
			['labels', 'query', 'labels'],
			['before', 'query', 'before'],
			['after', 'query', 'after'],
			['ascending', 'query', 'ascending'],
			['include_spam', 'query', 'include_spam'],
			['include_blocked', 'query', 'include_blocked'],
			['include_unauthenticated', 'query', 'include_unauthenticated'],
			['include_trash', 'query', 'include_trash'],
			['senders', 'query', 'senders'],
			['recipients', 'query', 'recipients'],
			['subject', 'query', 'subject'],
		],
		input: {
			type: 'object',
			properties: {
				pod_id: {
					type: 'string',
					description:
						'Only this pod. Leave it out for everything the key can reach. Give inbox_id or pod_id, not both.',
				},
				inbox_id: {
					type: 'string',
					description:
						'Only this inbox: its inbox_id, an address such as support@agentmail.to. Leave it out for everything the key can reach.',
				},
				limit: { $ref: 'Limit' },
				page_token: { $ref: 'PageToken' },
				labels: { $ref: 'Labels' },
				before: { $ref: 'Before' },
				after: { $ref: 'After' },
				ascending: { $ref: 'Ascending' },
				include_spam: { $ref: 'IncludeSpam' },
				include_blocked: { $ref: 'IncludeBlocked' },
				include_unauthenticated: { $ref: 'IncludeUnauthenticated' },
				include_trash: { $ref: 'IncludeTrash' },
				senders: {
					type: 'array',
					items: { type: 'string' },
					description:
						'Filter to threads whose senders contain this value (substring match). Repeatable; all values must match.',
				},
				recipients: {
					type: 'array',
					items: { type: 'string' },
					description:
						'Filter to threads whose recipients contain this value (substring match). Repeatable; all values must match.',
				},
				subject: {
					type: 'array',
					items: { type: 'string' },
					description:
						'Filter to threads whose subject contains this value (substring match). Repeatable; all values must match.',
				},
			},
			required: [],
		},
		output: { $ref: 'threads_ListThreadsResponse' },
	}),
	'threads.search': () => ({
		id: 'threads.search',
		method: 'GET',
		path: '/v0/threads/search',
		scopes: {
			inbox_id: '/v0/inboxes/{inbox_id}/threads/search',
			pod_id: '/v0/pods/{pod_id}/threads/search',
		},
		request: 'none',
		response: 'json',
		fields: [
			['pod_id', 'path', 'pod_id'],
			['inbox_id', 'path', 'inbox_id'],
			['q', 'query', 'q'],
			['limit', 'query', 'limit'],
			['page_token', 'query', 'page_token'],
			['before', 'query', 'before'],
			['after', 'query', 'after'],
		],
		input: {
			type: 'object',
			properties: {
				pod_id: {
					type: 'string',
					description:
						'Only this pod. Leave it out for everything the key can reach. Give inbox_id or pod_id, not both.',
				},
				inbox_id: {
					type: 'string',
					description:
						'Only this inbox: its inbox_id, an address such as support@agentmail.to. Leave it out for everything the key can reach.',
				},
				q: { $ref: 'Query' },
				limit: { $ref: 'Limit' },
				page_token: { $ref: 'PageToken' },
				before: { $ref: 'Before' },
				after: { $ref: 'After' },
			},
			required: ['q'],
		},
		output: { $ref: 'threads_SearchThreadsResponse' },
	}),
	'threads.update': () => ({
		id: 'threads.update',
		method: 'PATCH',
		path: '/v0/threads/{thread_id}',
		scopes: {
			inbox_id: '/v0/inboxes/{inbox_id}/threads/{thread_id}',
			pod_id: '/v0/pods/{pod_id}/threads/{thread_id}',
		},
		request: 'json',
		response: 'json',
		fields: [
			['pod_id', 'path', 'pod_id'],
			['inbox_id', 'path', 'inbox_id'],
			['thread_id', 'path', 'thread_id'],
			['add_labels', 'body', 'add_labels'],
			['remove_labels', 'body', 'remove_labels'],
		],
		input: {
			type: 'object',
			properties: {
				pod_id: {
					type: 'string',
					description:
						'Only this pod. Leave it out for everything the key can reach. Give inbox_id or pod_id, not both.',
				},
				inbox_id: {
					type: 'string',
					description:
						'Only this inbox: its inbox_id, an address such as support@agentmail.to. Leave it out for everything the key can reach.',
				},
				thread_id: { $ref: 'threads_ThreadId' },
				add_labels: {
					description: 'Labels to add to thread. Cannot be system labels.',
					type: 'array',
					items: { type: 'string' },
				},
				remove_labels: {
					description:
						'Labels to remove from thread. Cannot be system labels. Takes priority over `add_labels` (in the event of duplicate labels passed in).',
					type: 'array',
					items: { type: 'string' },
				},
			},
			required: ['thread_id'],
		},
		output: { $ref: 'threads_UpdateThreadResponse' },
	}),
	'webhooks.create': () => ({
		id: 'webhooks.create',
		method: 'POST',
		path: '/v0/webhooks',
		scopes: {
			inbox_id: '/v0/inboxes/{inbox_id}/webhooks',
			pod_id: '/v0/pods/{pod_id}/webhooks',
		},
		request: 'json',
		response: 'json',
		fields: [
			['pod_id', 'path', 'pod_id'],
			['inbox_id', 'path', 'inbox_id'],
			['url', 'body', 'url'],
			['event_types', 'body', 'event_types'],
			['client_id', 'body', 'client_id'],
			['description', 'body', 'description'],
			['headers', 'body', 'headers'],
			['inbox_ids', 'body', 'inbox_ids'],
			['pod_ids', 'body', 'pod_ids'],
		],
		input: {
			type: 'object',
			properties: {
				pod_id: {
					type: 'string',
					description:
						'Only this pod. Leave it out for everything the key can reach. Give inbox_id or pod_id, not both.',
				},
				inbox_id: {
					type: 'string',
					description:
						'Only this inbox: its inbox_id, an address such as support@agentmail.to. Leave it out for everything the key can reach.',
				},
				url: { $ref: 'webhooks_Url' },
				event_types: { $ref: 'webhooks_CreateWebhookEventTypes' },
				client_id: { $ref: 'webhooks_ClientId' },
				description: { $ref: 'webhooks_WebhookDescription' },
				headers: { $ref: 'webhooks_WebhookHeaders' },
				inbox_ids: {
					description:
						'Inboxes for which to send events. A webhook can list at most 10 inboxes and pods combined; more returns `403` with `limit_exceeded`.',
					$ref: 'events_InboxIds',
				},
				pod_ids: {
					description:
						'Pods for which to send events. A webhook can list at most 10 pods and inboxes combined; more returns `403` with `limit_exceeded`. The webhook receives an event that matches any listed pod or inbox, so a listed pod already covers every inbox in it.',
					$ref: 'events_PodIds',
				},
			},
			required: ['event_types', 'url'],
		},
		output: { $ref: 'webhooks_Webhook' },
	}),
	'webhooks.delete': () => ({
		id: 'webhooks.delete',
		method: 'DELETE',
		path: '/v0/webhooks/{webhook_id}',
		scopes: {
			inbox_id: '/v0/inboxes/{inbox_id}/webhooks/{webhook_id}',
			pod_id: '/v0/pods/{pod_id}/webhooks/{webhook_id}',
		},
		request: 'none',
		response: 'empty',
		fields: [
			['pod_id', 'path', 'pod_id'],
			['inbox_id', 'path', 'inbox_id'],
			['webhook_id', 'path', 'webhook_id'],
		],
		input: {
			type: 'object',
			properties: {
				pod_id: {
					type: 'string',
					description:
						'Only this pod. Leave it out for everything the key can reach. Give inbox_id or pod_id, not both.',
				},
				inbox_id: {
					type: 'string',
					description:
						'Only this inbox: its inbox_id, an address such as support@agentmail.to. Leave it out for everything the key can reach.',
				},
				webhook_id: { $ref: 'webhooks_WebhookId' },
			},
			required: ['webhook_id'],
		},
		output: {
			type: 'object',
			properties: {
				ok: {
					type: 'boolean',
					description:
						'AgentMail accepted the request. Its answer has no details.',
				},
			},
		},
	}),
	'webhooks.get': () => ({
		id: 'webhooks.get',
		method: 'GET',
		path: '/v0/webhooks/{webhook_id}',
		scopes: {
			inbox_id: '/v0/inboxes/{inbox_id}/webhooks/{webhook_id}',
			pod_id: '/v0/pods/{pod_id}/webhooks/{webhook_id}',
		},
		request: 'none',
		response: 'json',
		fields: [
			['pod_id', 'path', 'pod_id'],
			['inbox_id', 'path', 'inbox_id'],
			['webhook_id', 'path', 'webhook_id'],
		],
		input: {
			type: 'object',
			properties: {
				pod_id: {
					type: 'string',
					description:
						'Only this pod. Leave it out for everything the key can reach. Give inbox_id or pod_id, not both.',
				},
				inbox_id: {
					type: 'string',
					description:
						'Only this inbox: its inbox_id, an address such as support@agentmail.to. Leave it out for everything the key can reach.',
				},
				webhook_id: { $ref: 'webhooks_WebhookId' },
			},
			required: ['webhook_id'],
		},
		output: { $ref: 'webhooks_Webhook' },
	}),
	'webhooks.getHeaders': () => ({
		id: 'webhooks.getHeaders',
		method: 'GET',
		path: '/v0/webhooks/{webhook_id}/headers',
		scopes: {
			inbox_id: '/v0/inboxes/{inbox_id}/webhooks/{webhook_id}/headers',
			pod_id: '/v0/pods/{pod_id}/webhooks/{webhook_id}/headers',
		},
		request: 'none',
		response: 'json',
		fields: [
			['pod_id', 'path', 'pod_id'],
			['inbox_id', 'path', 'inbox_id'],
			['webhook_id', 'path', 'webhook_id'],
		],
		input: {
			type: 'object',
			properties: {
				pod_id: {
					type: 'string',
					description:
						'Only this pod. Leave it out for everything the key can reach. Give inbox_id or pod_id, not both.',
				},
				inbox_id: {
					type: 'string',
					description:
						'Only this inbox: its inbox_id, an address such as support@agentmail.to. Leave it out for everything the key can reach.',
				},
				webhook_id: { $ref: 'webhooks_WebhookId' },
			},
			required: ['webhook_id'],
		},
		output: { $ref: 'webhooks_WebhookHeaderNamesResponse' },
	}),
	'webhooks.list': () => ({
		id: 'webhooks.list',
		method: 'GET',
		path: '/v0/webhooks',
		scopes: {
			inbox_id: '/v0/inboxes/{inbox_id}/webhooks',
			pod_id: '/v0/pods/{pod_id}/webhooks',
		},
		request: 'none',
		response: 'json',
		fields: [
			['pod_id', 'path', 'pod_id'],
			['inbox_id', 'path', 'inbox_id'],
			['limit', 'query', 'limit'],
			['page_token', 'query', 'page_token'],
			['ascending', 'query', 'ascending'],
		],
		input: {
			type: 'object',
			properties: {
				pod_id: {
					type: 'string',
					description:
						'Only this pod. Leave it out for everything the key can reach. Give inbox_id or pod_id, not both.',
				},
				inbox_id: {
					type: 'string',
					description:
						'Only this inbox: its inbox_id, an address such as support@agentmail.to. Leave it out for everything the key can reach.',
				},
				limit: { $ref: 'Limit' },
				page_token: { $ref: 'PageToken' },
				ascending: { $ref: 'Ascending' },
			},
			required: [],
		},
		output: { $ref: 'webhooks_ListWebhooksResponse' },
	}),
	'webhooks.rotateSecret': () => ({
		id: 'webhooks.rotateSecret',
		method: 'POST',
		path: '/v0/webhooks/{webhook_id}/rotate-secret',
		scopes: {
			inbox_id: '/v0/inboxes/{inbox_id}/webhooks/{webhook_id}/rotate-secret',
			pod_id: '/v0/pods/{pod_id}/webhooks/{webhook_id}/rotate-secret',
		},
		request: 'json',
		response: 'json',
		fields: [
			['pod_id', 'path', 'pod_id'],
			['inbox_id', 'path', 'inbox_id'],
			['webhook_id', 'path', 'webhook_id'],
			['idempotency_key', 'header', 'Idempotency-Key'],
			['grace_period_seconds', 'body', 'grace_period_seconds'],
		],
		input: {
			type: 'object',
			properties: {
				pod_id: {
					type: 'string',
					description:
						'Only this pod. Leave it out for everything the key can reach. Give inbox_id or pod_id, not both.',
				},
				inbox_id: {
					type: 'string',
					description:
						'Only this inbox: its inbox_id, an address such as support@agentmail.to. Leave it out for everything the key can reach.',
				},
				webhook_id: { $ref: 'webhooks_WebhookId' },
				idempotency_key: {
					type: 'string',
					description:
						"A retry with the same key returns the first attempt's secret instead of rotating again.",
				},
				grace_period_seconds: {
					description:
						'How long the previous secret also signs deliveries, in seconds, from `0` to `604800` (7 days). Defaults to `86400` (24 hours).',
					type: 'integer',
				},
			},
			required: ['webhook_id'],
		},
		output: { $ref: 'webhooks_Webhook' },
	}),
	'webhooks.update': () => ({
		id: 'webhooks.update',
		method: 'PATCH',
		path: '/v0/webhooks/{webhook_id}',
		scopes: {
			inbox_id: '/v0/inboxes/{inbox_id}/webhooks/{webhook_id}',
			pod_id: '/v0/pods/{pod_id}/webhooks/{webhook_id}',
		},
		request: 'json',
		response: 'json',
		fields: [
			['pod_id', 'path', 'pod_id'],
			['inbox_id', 'path', 'inbox_id'],
			['webhook_id', 'path', 'webhook_id'],
			['url', 'body', 'url'],
			['description', 'body', 'description'],
			['event_types', 'body', 'event_types'],
			['enabled', 'body', 'enabled'],
			['add_inbox_ids', 'body', 'add_inbox_ids'],
			['remove_inbox_ids', 'body', 'remove_inbox_ids'],
			['add_pod_ids', 'body', 'add_pod_ids'],
			['remove_pod_ids', 'body', 'remove_pod_ids'],
		],
		input: {
			type: 'object',
			properties: {
				pod_id: {
					type: 'string',
					description:
						'Only this pod. Leave it out for everything the key can reach. Give inbox_id or pod_id, not both.',
				},
				inbox_id: {
					type: 'string',
					description:
						'Only this inbox: its inbox_id, an address such as support@agentmail.to. Leave it out for everything the key can reach.',
				},
				webhook_id: { $ref: 'webhooks_WebhookId' },
				url: {
					description:
						'New URL to deliver events to. The webhook keeps its ID and signing secret.',
					$ref: 'webhooks_Url',
				},
				description: {
					description:
						'New description of the webhook. Send `null` to remove it.',
					oneOf: [{ $ref: 'webhooks_WebhookDescription' }, { type: 'null' }],
				},
				event_types: { $ref: 'webhooks_UpdateWebhookEventTypes' },
				enabled: {
					description:
						'Set to true to re-enable a webhook that was disabled after repeated failed deliveries, or false to disable it. AgentMail does not notify you when a webhook is disabled automatically; check this field when you get or list webhooks. Events that occurred while the webhook was disabled are not redelivered.',
					type: 'boolean',
				},
				add_inbox_ids: {
					description:
						'Inbox IDs to subscribe to the webhook. This only adds to what the webhook receives: on a webhook that covers its whole pod, it changes nothing. To receive only specific inboxes, create a webhook with `inbox_ids` instead. The webhook can list at most 10 inboxes and pods combined after the update.',
					$ref: 'events_InboxIds',
				},
				remove_inbox_ids: {
					description: 'Inbox IDs to unsubscribe from the webhook.',
					$ref: 'events_InboxIds',
				},
				add_pod_ids: {
					description:
						'Pod IDs to subscribe to the webhook. The webhook can list at most 10 pods and inboxes combined after the update.',
					$ref: 'events_PodIds',
				},
				remove_pod_ids: {
					description: 'Pod IDs to unsubscribe from the webhook.',
					$ref: 'events_PodIds',
				},
			},
			required: ['webhook_id'],
		},
		output: { $ref: 'webhooks_Webhook' },
	}),
	'webhooks.updateHeaders': () => ({
		id: 'webhooks.updateHeaders',
		method: 'PATCH',
		path: '/v0/webhooks/{webhook_id}/headers',
		scopes: {
			inbox_id: '/v0/inboxes/{inbox_id}/webhooks/{webhook_id}/headers',
			pod_id: '/v0/pods/{pod_id}/webhooks/{webhook_id}/headers',
		},
		request: 'json',
		response: 'empty',
		fields: [
			['pod_id', 'path', 'pod_id'],
			['inbox_id', 'path', 'inbox_id'],
			['webhook_id', 'path', 'webhook_id'],
			['headers', 'body', 'headers'],
			['remove_headers', 'body', 'remove_headers'],
		],
		input: {
			type: 'object',
			properties: {
				pod_id: {
					type: 'string',
					description:
						'Only this pod. Leave it out for everything the key can reach. Give inbox_id or pod_id, not both.',
				},
				inbox_id: {
					type: 'string',
					description:
						'Only this inbox: its inbox_id, an address such as support@agentmail.to. Leave it out for everything the key can reach.',
				},
				webhook_id: { $ref: 'webhooks_WebhookId' },
				headers: { $ref: 'webhooks_WebhookHeaders' },
				remove_headers: {
					description: 'Names of custom delivery headers to remove.',
					type: 'array',
					items: { type: 'string' },
				},
			},
			required: ['webhook_id'],
		},
		output: {
			type: 'object',
			properties: {
				ok: {
					type: 'boolean',
					description:
						'AgentMail accepted the request. Its answer has no details.',
				},
			},
		},
	}),
};
