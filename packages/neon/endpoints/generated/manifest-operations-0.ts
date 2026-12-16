// Generated from Neon's OpenAPI v2 (neon.com/api_spec/release/v2.json). Run the Neon generator (corsair-brain kits/plugin-gen/neon) to update.
// Entries are NeonOperationSpec values; manifest.ts reads them.
export const operationData0: Record<string, () => unknown> = {
	'aiGateway.getProjectBranchAiGateway': () => ({
		id: 'aiGateway.getProjectBranchAiGateway',
		method: 'GET',
		path: '/projects/{project_id}/branches/{branch_id}/ai_gateway',
		request: 'none',
		fields: [
			['project_id', 'path', 'project_id'],
			['branch_id', 'path', 'branch_id'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				branch_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon branch ID',
				},
			},
			required: ['branch_id', 'project_id'],
		},
		output: { $ref: 'BranchAiGateway' },
	}),
	'apiKeys.createApiKey': () => ({
		id: 'apiKeys.createApiKey',
		method: 'POST',
		path: '/api_keys',
		request: 'json',
		fields: [['key_name', 'body', 'key_name']],
		input: {
			type: 'object',
			properties: {
				key_name: {
					description:
						'A user-specified API key name. This value is required when creating an API key.',
					maxLength: 64,
					type: 'string',
				},
			},
			required: ['key_name'],
		},
		output: { $ref: 'ApiKeyCreateResponse' },
	}),
	'apiKeys.listApiKeys': () => ({
		id: 'apiKeys.listApiKeys',
		method: 'GET',
		path: '/api_keys',
		request: 'none',
		fields: [],
		input: { type: 'object', properties: {}, required: [] },
		output: { type: 'array', items: { $ref: 'ApiKeysListResponseItem' } },
	}),
	'apiKeys.revokeApiKey': () => ({
		id: 'apiKeys.revokeApiKey',
		method: 'DELETE',
		path: '/api_keys/{key_id}',
		request: 'none',
		fields: [['key_id', 'path', 'key_id']],
		input: {
			type: 'object',
			properties: {
				key_id: {
					format: 'int64',
					type: 'integer',
					description: 'The API key ID',
				},
			},
			required: ['key_id'],
		},
		output: { $ref: 'ApiKeyRevokeResponse' },
	}),
	'auth.addBranchNeonAuthOauthProvider': () => ({
		id: 'auth.addBranchNeonAuthOauthProvider',
		method: 'POST',
		path: '/projects/{project_id}/branches/{branch_id}/auth/oauth_providers',
		request: 'json',
		fields: [
			['project_id', 'path', 'project_id'],
			['branch_id', 'path', 'branch_id'],
			['id', 'body', 'id'],
			['client_id', 'body', 'client_id'],
			['client_secret', 'body', 'client_secret'],
			['microsoft_tenant_id', 'body', 'microsoft_tenant_id'],
			['apple_team_id', 'body', 'apple_team_id'],
			['apple_key_id', 'body', 'apple_key_id'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				branch_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon branch ID',
				},
				id: {
					description:
						'OAuth provider to configure for Neon Auth. Known values: `google`, `github`, `microsoft`, `vercel`, `apple`, `discord`. `discord` requires custom credentials: set `client_id` and `client_secret` from your Discord application. `apple` requires custom credentials: set `client_id` to the Services ID, `client_secret` to the contents of the `.p8` private key, and supply `apple_team_id` and `apple_key_id`.',
					$ref: 'NeonAuthOauthProviderId',
				},
				client_id: {
					description:
						'The client ID issued by the OAuth provider for your application. Used to identify the application during the OAuth flow.',
					type: 'string',
				},
				client_secret: {
					description:
						'OAuth client secret for the provider. For `apple`, the contents of the Sign in with Apple `.p8` private key. For `microsoft`, the client secret value from Microsoft Entra ID.',
					type: 'string',
				},
				microsoft_tenant_id: {
					description:
						'Tenant ID for the Microsoft OAuth provider. Only relevant when the OAuth provider is Microsoft; omit or leave blank for other providers.',
					type: 'string',
				},
				apple_team_id: {
					description:
						'Apple Developer Team ID. Only relevant when the OAuth provider is Apple; omit for other providers.',
					type: 'string',
				},
				apple_key_id: {
					description:
						'Key ID of the Sign in with Apple private key supplied in `client_secret`. Only relevant when the OAuth provider is Apple; omit for other providers.',
					type: 'string',
				},
			},
			required: ['branch_id', 'id', 'project_id'],
		},
		output: { $ref: 'NeonAuthOauthProvider' },
	}),
	'auth.addBranchNeonAuthTrustedDomain': () => ({
		id: 'auth.addBranchNeonAuthTrustedDomain',
		method: 'POST',
		path: '/projects/{project_id}/branches/{branch_id}/auth/domains',
		request: 'json',
		fields: [
			['project_id', 'path', 'project_id'],
			['branch_id', 'path', 'branch_id'],
			['domain', 'body', 'domain'],
			['auth_provider', 'body', 'auth_provider'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				branch_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon branch ID',
				},
				domain: {
					format: 'uri',
					description:
						'URI to add to the redirect URI allowlist for the auth provider.',
					type: 'string',
				},
				auth_provider: { $ref: 'NeonAuthSupportedAuthProvider' },
			},
			required: ['auth_provider', 'branch_id', 'domain', 'project_id'],
		},
		output: { type: 'object', description: 'No content.' },
	}),
	'auth.createBranchNeonAuthNewUser': () => ({
		id: 'auth.createBranchNeonAuthNewUser',
		method: 'POST',
		path: '/projects/{project_id}/branches/{branch_id}/auth/users',
		request: 'json',
		fields: [
			['project_id', 'path', 'project_id'],
			['branch_id', 'path', 'branch_id'],
			['email', 'body', 'email'],
			['name', 'body', 'name'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				branch_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon branch ID',
				},
				email: {
					format: 'email',
					description: 'Email address of the new Neon Auth user to create.',
					minLength: 1,
					maxLength: 256,
					type: 'string',
				},
				name: {
					description:
						'Display name for the new user. Optional. Pair with the required email field when creating a new user.',
					minLength: 1,
					maxLength: 255,
					type: 'string',
				},
			},
			required: ['branch_id', 'email', 'project_id'],
		},
		output: { $ref: 'NeonAuthCreateNewUserResponse' },
	}),
	'auth.createNeonAuth': () => ({
		id: 'auth.createNeonAuth',
		method: 'POST',
		path: '/projects/{project_id}/branches/{branch_id}/auth',
		request: 'json',
		fields: [
			['project_id', 'path', 'project_id'],
			['branch_id', 'path', 'branch_id'],
			['auth_provider', 'body', 'auth_provider'],
			['database_name', 'body', 'database_name'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				branch_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon branch ID',
				},
				auth_provider: { $ref: 'NeonAuthSupportedAuthProvider' },
				database_name: {
					description:
						"Name of the database to enable Neon Auth on. When omitted, the integration uses the project's default database.",
					type: 'string',
				},
			},
			required: ['auth_provider', 'branch_id', 'project_id'],
		},
		output: { $ref: 'NeonAuthCreateIntegrationResponse' },
	}),
	'auth.createNeonAuthOAuthClient': () => ({
		id: 'auth.createNeonAuthOAuthClient',
		method: 'POST',
		path: '/projects/{project_id}/branches/{branch_id}/auth/oauth-provider/clients',
		request: 'json',
		fields: [
			['project_id', 'path', 'project_id'],
			['branch_id', 'path', 'branch_id'],
			['name', 'body', 'name'],
			['redirect_uris', 'body', 'redirect_uris'],
			['type', 'body', 'type'],
			['resources', 'body', 'resources'],
			['skip_consent', 'body', 'skip_consent'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				branch_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon branch ID',
				},
				name: {
					description: 'Display name of the client.',
					minLength: 1,
					maxLength: 100,
					type: 'string',
				},
				redirect_uris: {
					description:
						'Redirect URIs the client may use. Must be https, or http on loopback hosts when localhost is allowed.',
					minItems: 1,
					maxItems: 10,
					type: 'array',
					items: { type: 'string' },
				},
				type: { $ref: 'NeonAuthOAuthClientType' },
				resources: {
					description:
						'Identifiers of the protected resources to link the client to. Each must be configured on the OAuth provider plugin.',
					minItems: 1,
					maxItems: 11,
					type: 'array',
					items: { type: 'string' },
				},
				skip_consent: {
					description: 'Whether to skip the consent prompt for this client.',
					type: 'boolean',
				},
			},
			required: [
				'branch_id',
				'name',
				'project_id',
				'redirect_uris',
				'resources',
				'type',
			],
		},
		output: { $ref: 'NeonAuthOAuthClientCreated' },
	}),
	'auth.createNeonAuthProviderSDKKeys': () => ({
		id: 'auth.createNeonAuthProviderSDKKeys',
		method: 'POST',
		path: '/projects/auth/keys',
		request: 'json',
		fields: [
			['project_id', 'body', 'project_id'],
			['auth_provider', 'body', 'auth_provider'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					description:
						'The Neon project ID. Returned as `id` from `GET /projects`.',
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
				},
				auth_provider: { $ref: 'NeonAuthSupportedAuthProvider' },
			},
			required: ['auth_provider', 'project_id'],
		},
		output: { $ref: 'NeonAuthCreateIntegrationResponse' },
	}),
	'auth.deleteBranchNeonAuthOauthProvider': () => ({
		id: 'auth.deleteBranchNeonAuthOauthProvider',
		method: 'DELETE',
		path: '/projects/{project_id}/branches/{branch_id}/auth/oauth_providers/{oauth_provider_id}',
		request: 'none',
		fields: [
			['project_id', 'path', 'project_id'],
			['branch_id', 'path', 'branch_id'],
			['oauth_provider_id', 'path', 'oauth_provider_id'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				branch_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon branch ID',
				},
				oauth_provider_id: {
					$ref: 'NeonAuthOauthProviderId',
					description: 'The OAuth provider ID',
				},
			},
			required: ['branch_id', 'oauth_provider_id', 'project_id'],
		},
		output: { type: 'object', description: 'No content.' },
	}),
	'auth.deleteBranchNeonAuthTrustedDomain': () => ({
		id: 'auth.deleteBranchNeonAuthTrustedDomain',
		method: 'DELETE',
		path: '/projects/{project_id}/branches/{branch_id}/auth/domains',
		request: 'json',
		fields: [
			['project_id', 'path', 'project_id'],
			['branch_id', 'path', 'branch_id'],
			['auth_provider', 'body', 'auth_provider'],
			['domains', 'body', 'domains'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				branch_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon branch ID',
				},
				auth_provider: { $ref: 'NeonAuthSupportedAuthProvider' },
				domains: {
					description:
						'Domain names to remove from the redirect URI whitelist for the specified auth provider.',
					type: 'array',
					items: { $ref: 'NeonAuthDeleteDomainFromRedirectURIWhitelistItem' },
				},
			},
			required: ['auth_provider', 'branch_id', 'domains', 'project_id'],
		},
		output: { type: 'object', description: 'No content.' },
	}),
	'auth.deleteBranchNeonAuthUser': () => ({
		id: 'auth.deleteBranchNeonAuthUser',
		method: 'DELETE',
		path: '/projects/{project_id}/branches/{branch_id}/auth/users/{auth_user_id}',
		request: 'none',
		fields: [
			['project_id', 'path', 'project_id'],
			['branch_id', 'path', 'branch_id'],
			['auth_user_id', 'path', 'auth_user_id'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				branch_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon branch ID',
				},
				auth_user_id: { type: 'string', description: 'The Neon user ID' },
			},
			required: ['auth_user_id', 'branch_id', 'project_id'],
		},
		output: { type: 'object', description: 'No content.' },
	}),
	'auth.deleteNeonAuthDomainFromRedirectURIWhitelist': () => ({
		id: 'auth.deleteNeonAuthDomainFromRedirectURIWhitelist',
		method: 'DELETE',
		path: '/projects/{project_id}/auth/domains',
		request: 'json',
		fields: [
			['project_id', 'path', 'project_id'],
			['auth_provider', 'body', 'auth_provider'],
			['domains', 'body', 'domains'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				auth_provider: { $ref: 'NeonAuthSupportedAuthProvider' },
				domains: {
					description:
						'Domain names to remove from the redirect URI whitelist for the specified auth provider.',
					type: 'array',
					items: { $ref: 'NeonAuthDeleteDomainFromRedirectURIWhitelistItem' },
				},
			},
			required: ['auth_provider', 'domains', 'project_id'],
		},
		output: { type: 'object', description: 'No content.' },
	}),
	'auth.deleteNeonAuthOAuthClient': () => ({
		id: 'auth.deleteNeonAuthOAuthClient',
		method: 'DELETE',
		path: '/projects/{project_id}/branches/{branch_id}/auth/oauth-provider/clients/{client_id}',
		request: 'none',
		fields: [
			['project_id', 'path', 'project_id'],
			['branch_id', 'path', 'branch_id'],
			['client_id', 'path', 'client_id'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				branch_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon branch ID',
				},
				client_id: {
					maxLength: 64,
					pattern: '^[A-Za-z0-9]+$',
					type: 'string',
					description: 'The OAuth client ID',
				},
			},
			required: ['branch_id', 'client_id', 'project_id'],
		},
		output: { type: 'object', description: 'No content.' },
	}),
	'auth.disableNeonAuth': () => ({
		id: 'auth.disableNeonAuth',
		method: 'DELETE',
		path: '/projects/{project_id}/branches/{branch_id}/auth',
		request: 'json',
		fields: [
			['project_id', 'path', 'project_id'],
			['branch_id', 'path', 'branch_id'],
			['delete_data', 'body', 'delete_data'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				branch_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon branch ID',
				},
				delete_data: {
					description:
						'If true, deletes the `neon_auth` schema from the database',
					type: 'boolean',
				},
			},
			required: ['branch_id', 'project_id'],
		},
		output: { type: 'object', description: 'No content.' },
	}),
	'auth.getAuthDetails': () => ({
		id: 'auth.getAuthDetails',
		method: 'GET',
		path: '/auth',
		request: 'none',
		fields: [],
		input: { type: 'object', properties: {}, required: [] },
		output: { $ref: 'AuthDetailsResponse' },
	}),
	'auth.getNeonAuth': () => ({
		id: 'auth.getNeonAuth',
		method: 'GET',
		path: '/projects/{project_id}/branches/{branch_id}/auth',
		request: 'none',
		fields: [
			['project_id', 'path', 'project_id'],
			['branch_id', 'path', 'branch_id'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				branch_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon branch ID',
				},
			},
			required: ['branch_id', 'project_id'],
		},
		output: { $ref: 'NeonAuthIntegration' },
	}),
	'auth.getNeonAuthAllowLocalhost': () => ({
		id: 'auth.getNeonAuthAllowLocalhost',
		method: 'GET',
		path: '/projects/{project_id}/branches/{branch_id}/auth/allow_localhost',
		request: 'none',
		fields: [
			['project_id', 'path', 'project_id'],
			['branch_id', 'path', 'branch_id'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				branch_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon branch ID',
				},
			},
			required: ['branch_id', 'project_id'],
		},
		output: { $ref: 'NeonAuthAllowLocalhostResponse' },
	}),
	'auth.getNeonAuthEmailAndPasswordConfig': () => ({
		id: 'auth.getNeonAuthEmailAndPasswordConfig',
		method: 'GET',
		path: '/projects/{project_id}/branches/{branch_id}/auth/email_and_password',
		request: 'none',
		fields: [
			['project_id', 'path', 'project_id'],
			['branch_id', 'path', 'branch_id'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				branch_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon branch ID',
				},
			},
			required: ['branch_id', 'project_id'],
		},
		output: { $ref: 'NeonAuthEmailAndPasswordConfig' },
	}),
	'auth.getNeonAuthEmailProvider': () => ({
		id: 'auth.getNeonAuthEmailProvider',
		method: 'GET',
		path: '/projects/{project_id}/branches/{branch_id}/auth/email_provider',
		request: 'none',
		fields: [
			['project_id', 'path', 'project_id'],
			['branch_id', 'path', 'branch_id'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				branch_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon branch ID',
				},
			},
			required: ['branch_id', 'project_id'],
		},
		output: { $ref: 'NeonAuthEmailServerConfigResponse' },
	}),
	'auth.getNeonAuthOAuthClient': () => ({
		id: 'auth.getNeonAuthOAuthClient',
		method: 'GET',
		path: '/projects/{project_id}/branches/{branch_id}/auth/oauth-provider/clients/{client_id}',
		request: 'none',
		fields: [
			['project_id', 'path', 'project_id'],
			['branch_id', 'path', 'branch_id'],
			['client_id', 'path', 'client_id'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				branch_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon branch ID',
				},
				client_id: {
					maxLength: 64,
					pattern: '^[A-Za-z0-9]+$',
					type: 'string',
					description: 'The OAuth client ID',
				},
			},
			required: ['branch_id', 'client_id', 'project_id'],
		},
		output: { $ref: 'NeonAuthOAuthClient' },
	}),
	'auth.getNeonAuthOAuthProviderPlugin': () => ({
		id: 'auth.getNeonAuthOAuthProviderPlugin',
		method: 'GET',
		path: '/projects/{project_id}/branches/{branch_id}/auth/plugins/oauth-provider',
		request: 'none',
		fields: [
			['project_id', 'path', 'project_id'],
			['branch_id', 'path', 'branch_id'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				branch_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon branch ID',
				},
			},
			required: ['branch_id', 'project_id'],
		},
		output: { $ref: 'NeonAuthOAuthProviderConfig' },
	}),
	'auth.getNeonAuthPhoneNumberPlugin': () => ({
		id: 'auth.getNeonAuthPhoneNumberPlugin',
		method: 'GET',
		path: '/projects/{project_id}/branches/{branch_id}/auth/plugins/phone-number',
		request: 'none',
		fields: [
			['project_id', 'path', 'project_id'],
			['branch_id', 'path', 'branch_id'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				branch_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon branch ID',
				},
			},
			required: ['branch_id', 'project_id'],
		},
		output: { $ref: 'NeonAuthPhoneNumberConfig' },
	}),
	'auth.getNeonAuthPluginConfigs': () => ({
		id: 'auth.getNeonAuthPluginConfigs',
		method: 'GET',
		path: '/projects/{project_id}/branches/{branch_id}/auth/plugins',
		request: 'none',
		fields: [
			['project_id', 'path', 'project_id'],
			['branch_id', 'path', 'branch_id'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				branch_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon branch ID',
				},
			},
			required: ['branch_id', 'project_id'],
		},
		output: { $ref: 'NeonAuthPluginConfigs' },
	}),
	'auth.getNeonAuthWebhookConfig': () => ({
		id: 'auth.getNeonAuthWebhookConfig',
		method: 'GET',
		path: '/projects/{project_id}/branches/{branch_id}/auth/webhooks',
		request: 'none',
		fields: [
			['project_id', 'path', 'project_id'],
			['branch_id', 'path', 'branch_id'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				branch_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon branch ID',
				},
			},
			required: ['branch_id', 'project_id'],
		},
		output: { $ref: 'NeonAuthWebhookConfig' },
	}),
	'auth.listBranchNeonAuthOauthProviders': () => ({
		id: 'auth.listBranchNeonAuthOauthProviders',
		method: 'GET',
		path: '/projects/{project_id}/branches/{branch_id}/auth/oauth_providers',
		request: 'none',
		fields: [
			['project_id', 'path', 'project_id'],
			['branch_id', 'path', 'branch_id'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				branch_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon branch ID',
				},
			},
			required: ['branch_id', 'project_id'],
		},
		output: { $ref: 'ListNeonAuthOauthProvidersResponse' },
	}),
	'auth.listBranchNeonAuthTrustedDomains': () => ({
		id: 'auth.listBranchNeonAuthTrustedDomains',
		method: 'GET',
		path: '/projects/{project_id}/branches/{branch_id}/auth/domains',
		request: 'none',
		fields: [
			['project_id', 'path', 'project_id'],
			['branch_id', 'path', 'branch_id'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				branch_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon branch ID',
				},
			},
			required: ['branch_id', 'project_id'],
		},
		output: { $ref: 'NeonAuthRedirectURIWhitelistResponse' },
	}),
	'auth.listNeonAuthOAuthClients': () => ({
		id: 'auth.listNeonAuthOAuthClients',
		method: 'GET',
		path: '/projects/{project_id}/branches/{branch_id}/auth/oauth-provider/clients',
		request: 'none',
		fields: [
			['project_id', 'path', 'project_id'],
			['branch_id', 'path', 'branch_id'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				branch_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon branch ID',
				},
			},
			required: ['branch_id', 'project_id'],
		},
		output: { $ref: 'ListNeonAuthOAuthClientsResponse' },
	}),
	'auth.listNeonAuthOauthProviders': () => ({
		id: 'auth.listNeonAuthOauthProviders',
		method: 'GET',
		path: '/projects/{project_id}/auth/oauth_providers',
		request: 'none',
		fields: [['project_id', 'path', 'project_id']],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
			},
			required: ['project_id'],
		},
		output: { $ref: 'ListNeonAuthOauthProvidersResponse' },
	}),
	'auth.rotateNeonAuthOAuthClientSecret': () => ({
		id: 'auth.rotateNeonAuthOAuthClientSecret',
		method: 'POST',
		path: '/projects/{project_id}/branches/{branch_id}/auth/oauth-provider/clients/{client_id}/rotate_secret',
		request: 'none',
		fields: [
			['project_id', 'path', 'project_id'],
			['branch_id', 'path', 'branch_id'],
			['client_id', 'path', 'client_id'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				branch_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon branch ID',
				},
				client_id: {
					maxLength: 64,
					pattern: '^[A-Za-z0-9]+$',
					type: 'string',
					description: 'The OAuth client ID',
				},
			},
			required: ['branch_id', 'client_id', 'project_id'],
		},
		output: { $ref: 'NeonAuthOAuthClientSecret' },
	}),
	'auth.sendNeonAuthEmailProviderTest': () => ({
		id: 'auth.sendNeonAuthEmailProviderTest',
		method: 'POST',
		path: '/projects/{project_id}/branches/{branch_id}/auth/email_provider/test',
		request: 'json',
		fields: [
			['project_id', 'path', 'project_id'],
			['branch_id', 'path', 'branch_id'],
			['recipient_email', 'body', 'recipient_email'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				branch_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon branch ID',
				},
				recipient_email: {
					format: 'email',
					description: 'The email address to send the test email to.',
					minLength: 1,
					maxLength: 256,
					type: 'string',
				},
			},
			required: ['branch_id', 'project_id', 'recipient_email'],
		},
		output: { $ref: 'SendNeonAuthTestEmailResponse' },
	}),
	'auth.sendNeonAuthTestEmail': () => ({
		id: 'auth.sendNeonAuthTestEmail',
		method: 'POST',
		path: '/projects/{project_id}/branches/{branch_id}/auth/send_test_email',
		request: 'json',
		fields: [
			['project_id', 'path', 'project_id'],
			['branch_id', 'path', 'branch_id'],
			['host', 'body', 'host'],
			['port', 'body', 'port'],
			['username', 'body', 'username'],
			['password', 'body', 'password'],
			['sender_email', 'body', 'sender_email'],
			['sender_name', 'body', 'sender_name'],
			['recipient_email', 'body', 'recipient_email'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				branch_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon branch ID',
				},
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
					description: 'Password for authenticating with the SMTP server.',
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
				recipient_email: {
					format: 'email',
					description: 'The email address to send the test email to.',
					minLength: 1,
					maxLength: 256,
					type: 'string',
				},
			},
			required: [
				'branch_id',
				'host',
				'password',
				'port',
				'project_id',
				'recipient_email',
				'sender_email',
				'sender_name',
				'username',
			],
		},
		output: { $ref: 'SendNeonAuthTestEmailResponse' },
	}),
	'auth.transferNeonAuthProviderProject': () => ({
		id: 'auth.transferNeonAuthProviderProject',
		method: 'POST',
		path: '/projects/auth/transfer_ownership',
		request: 'json',
		fields: [
			['project_id', 'body', 'project_id'],
			['auth_provider', 'body', 'auth_provider'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					description:
						'The Neon project ID. Returned as `id` from `GET /projects`.',
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
				},
				auth_provider: { $ref: 'NeonAuthSupportedAuthProvider' },
			},
			required: ['auth_provider', 'project_id'],
		},
		output: { $ref: 'NeonAuthTransferAuthProviderProjectResponse' },
	}),
	'auth.updateBranchNeonAuthOauthProvider': () => ({
		id: 'auth.updateBranchNeonAuthOauthProvider',
		method: 'PATCH',
		path: '/projects/{project_id}/branches/{branch_id}/auth/oauth_providers/{oauth_provider_id}',
		request: 'json',
		fields: [
			['project_id', 'path', 'project_id'],
			['branch_id', 'path', 'branch_id'],
			['oauth_provider_id', 'path', 'oauth_provider_id'],
			['client_id', 'body', 'client_id'],
			['client_secret', 'body', 'client_secret'],
			['microsoft_tenant_id', 'body', 'microsoft_tenant_id'],
			['apple_team_id', 'body', 'apple_team_id'],
			['apple_key_id', 'body', 'apple_key_id'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				branch_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon branch ID',
				},
				oauth_provider_id: {
					$ref: 'NeonAuthOauthProviderId',
					description: 'The OAuth provider ID',
				},
				client_id: {
					description:
						'The OAuth client ID registered with the provider. Omit to keep the currently configured value.',
					type: 'string',
				},
				client_secret: {
					description:
						'OAuth client secret for the provider. Omit to leave the existing secret unchanged. For `apple`, a new `.p8` private key must be sent together with its `apple_key_id` in the same request; omit both to keep the stored key.',
					type: 'string',
				},
				microsoft_tenant_id: {
					description:
						'The tenant ID scoping the Microsoft OAuth provider. Supply this field when the provider type is microsoft; it has no effect for other provider types.',
					type: 'string',
				},
				apple_team_id: {
					description:
						'Apple Developer Team ID. Supply this field when the provider is apple; it has no effect for other providers.',
					type: 'string',
				},
				apple_key_id: {
					description:
						'Key ID of the Sign in with Apple private key supplied in `client_secret`. Supply this field when the provider is apple; it has no effect for other providers.',
					type: 'string',
				},
			},
			required: ['branch_id', 'oauth_provider_id', 'project_id'],
		},
		output: { $ref: 'NeonAuthOauthProvider' },
	}),
	'auth.updateNeonAuthAllowLocalhost': () => ({
		id: 'auth.updateNeonAuthAllowLocalhost',
		method: 'PATCH',
		path: '/projects/{project_id}/branches/{branch_id}/auth/allow_localhost',
		request: 'json',
		fields: [
			['project_id', 'path', 'project_id'],
			['branch_id', 'path', 'branch_id'],
			['allow_localhost', 'body', 'allow_localhost'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				branch_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon branch ID',
				},
				allow_localhost: {
					description: 'Whether to allow localhost connections',
					type: 'boolean',
				},
			},
			required: ['allow_localhost', 'branch_id', 'project_id'],
		},
		output: { $ref: 'NeonAuthAllowLocalhostResponse' },
	}),
	'auth.updateNeonAuthEmailAndPasswordConfig': () => ({
		id: 'auth.updateNeonAuthEmailAndPasswordConfig',
		method: 'PATCH',
		path: '/projects/{project_id}/branches/{branch_id}/auth/email_and_password',
		request: 'json',
		fields: [
			['project_id', 'path', 'project_id'],
			['branch_id', 'path', 'branch_id'],
			['enabled', 'body', 'enabled'],
			['email_verification_method', 'body', 'email_verification_method'],
			['require_email_verification', 'body', 'require_email_verification'],
			[
				'auto_sign_in_after_verification',
				'body',
				'auto_sign_in_after_verification',
			],
			[
				'send_verification_email_on_sign_up',
				'body',
				'send_verification_email_on_sign_up',
			],
			[
				'send_verification_email_on_sign_in',
				'body',
				'send_verification_email_on_sign_in',
			],
			['disable_sign_up', 'body', 'disable_sign_up'],
			[
				'revoke_sessions_on_password_reset',
				'body',
				'revoke_sessions_on_password_reset',
			],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				branch_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon branch ID',
				},
				enabled: {
					description:
						'Controls whether email and password authentication is enabled for this project. When omitted from an update request, the current value is unchanged.',
					type: 'boolean',
				},
				email_verification_method: {
					description:
						'Email verification method. `link`: sends a verification link. `otp`: sends a one-time password.',
					$ref: 'NeonAuthEmailVerificationMethod',
				},
				require_email_verification: {
					description:
						'When true, users must verify their email address before they can sign in. Omitting this field from an update request leaves the current value unchanged.',
					type: 'boolean',
				},
				auto_sign_in_after_verification: {
					description:
						'Whether users are automatically signed in after verifying their email',
					type: 'boolean',
				},
				send_verification_email_on_sign_up: {
					description:
						'Whether to send a verification email when users sign up.',
					type: 'boolean',
				},
				send_verification_email_on_sign_in: {
					description:
						'Whether to send a verification email when a user with an unverified email signs in.',
					type: 'boolean',
				},
				disable_sign_up: {
					description:
						'Whether to disable new user sign ups. When true, email and password sign-up is rejected, and an email OTP sign-in for an email with no account returns the same response as for a known account but sends no OTP, so the subsequent verification fails with `INVALID_OTP`. Existing users are unaffected. When omitted, the current setting is not changed.',
					type: 'boolean',
				},
				revoke_sessions_on_password_reset: {
					description:
						"Whether all of a user's sessions are revoked when their password is reset. When omitted, the current setting is not changed.",
					type: 'boolean',
				},
			},
			required: ['branch_id', 'project_id'],
		},
		output: { $ref: 'NeonAuthEmailAndPasswordConfig' },
	}),
	'auth.updateNeonAuthEmailProvider': () => ({
		id: 'auth.updateNeonAuthEmailProvider',
		method: 'PATCH',
		path: '/projects/{project_id}/branches/{branch_id}/auth/email_provider',
		request: 'json',
		fields: [
			['project_id', 'path', 'project_id'],
			['branch_id', 'path', 'branch_id'],
			['host', 'body', 'host'],
			['port', 'body', 'port'],
			['username', 'body', 'username'],
			['password', 'body', 'password'],
			['sender_email', 'body', 'sender_email'],
			['sender_name', 'body', 'sender_name'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				branch_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon branch ID',
				},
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
					description: 'Password for authenticating with the SMTP server.',
					type: 'string',
				},
				sender_email: {
					anyOf: [
						{
							description:
								'Email address used as the From address on outgoing auth emails.',
							type: 'string',
						},
						{
							description:
								'Email address used as the sender for outgoing messages from this shared email server.',
							type: 'string',
						},
					],
				},
				sender_name: {
					description: 'Display name shown as the sender in outgoing emails.',
					type: 'string',
				},
			},
			required: ['branch_id', 'project_id'],
		},
		output: { $ref: 'NeonAuthEmailServerConfigResponse' },
	}),
	'auth.updateNeonAuthMagicLinkPlugin': () => ({
		id: 'auth.updateNeonAuthMagicLinkPlugin',
		method: 'PATCH',
		path: '/projects/{project_id}/branches/{branch_id}/auth/plugins/magic-link',
		request: 'json',
		fields: [
			['project_id', 'path', 'project_id'],
			['branch_id', 'path', 'branch_id'],
			['enabled', 'body', 'enabled'],
			['expires_in', 'body', 'expires_in'],
			['disable_sign_up', 'body', 'disable_sign_up'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				branch_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon branch ID',
				},
				enabled: {
					description: 'Whether to enable the magic link plugin.',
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
					description: 'When true, sign-up via magic link is disabled.',
					type: 'boolean',
				},
			},
			required: ['branch_id', 'project_id'],
		},
		output: { $ref: 'NeonAuthMagicLinkConfig' },
	}),
	'auth.updateNeonAuthOAuthClient': () => ({
		id: 'auth.updateNeonAuthOAuthClient',
		method: 'PATCH',
		path: '/projects/{project_id}/branches/{branch_id}/auth/oauth-provider/clients/{client_id}',
		request: 'json',
		fields: [
			['project_id', 'path', 'project_id'],
			['branch_id', 'path', 'branch_id'],
			['client_id', 'path', 'client_id'],
			['name', 'body', 'name'],
			['redirect_uris', 'body', 'redirect_uris'],
			['skip_consent', 'body', 'skip_consent'],
			['disabled', 'body', 'disabled'],
			['resources', 'body', 'resources'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				branch_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon branch ID',
				},
				client_id: {
					maxLength: 64,
					pattern: '^[A-Za-z0-9]+$',
					type: 'string',
					description: 'The OAuth client ID',
				},
				name: {
					description: 'Display name of the client.',
					minLength: 1,
					maxLength: 100,
					type: 'string',
				},
				redirect_uris: {
					description:
						'Redirect URIs the client may use. When provided, replaces the stored list.',
					maxItems: 10,
					type: 'array',
					items: { type: 'string' },
				},
				skip_consent: {
					description: 'Whether to skip the consent prompt for this client.',
					type: 'boolean',
				},
				disabled: {
					description: 'Whether the client is disabled.',
					type: 'boolean',
				},
				resources: {
					description:
						'Identifiers of the protected resources to link the client to. When provided, replaces the stored list.',
					maxItems: 11,
					type: 'array',
					items: { type: 'string' },
				},
			},
			required: ['branch_id', 'client_id', 'project_id'],
		},
		output: { $ref: 'NeonAuthOAuthClient' },
	}),
	'auth.updateNeonAuthOAuthProviderPlugin': () => ({
		id: 'auth.updateNeonAuthOAuthProviderPlugin',
		method: 'PATCH',
		path: '/projects/{project_id}/branches/{branch_id}/auth/plugins/oauth-provider',
		request: 'json',
		fields: [
			['project_id', 'path', 'project_id'],
			['branch_id', 'path', 'branch_id'],
			['enabled', 'body', 'enabled'],
			['login_page', 'body', 'login_page'],
			['consent_page', 'body', 'consent_page'],
			['mcp', 'body', 'mcp'],
			['resources', 'body', 'resources'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				branch_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon branch ID',
				},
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
					description:
						'MCP resource configuration. When provided, `resource` is required and the stored MCP configuration is replaced as a whole.',
					$ref: 'NeonAuthOAuthProviderMcpUpdate',
				},
				resources: {
					description:
						'Protected resources that clients can be linked to. When provided, replaces the stored list.',
					type: 'array',
					items: { $ref: 'NeonAuthOAuthProviderResource' },
				},
			},
			required: ['branch_id', 'project_id'],
		},
		output: { $ref: 'NeonAuthOAuthProviderConfig' },
	}),
	'auth.updateNeonAuthOauthProvider': () => ({
		id: 'auth.updateNeonAuthOauthProvider',
		method: 'PATCH',
		path: '/projects/{project_id}/auth/oauth_providers/{oauth_provider_id}',
		request: 'json',
		fields: [
			['project_id', 'path', 'project_id'],
			['oauth_provider_id', 'path', 'oauth_provider_id'],
			['client_id', 'body', 'client_id'],
			['client_secret', 'body', 'client_secret'],
			['microsoft_tenant_id', 'body', 'microsoft_tenant_id'],
			['apple_team_id', 'body', 'apple_team_id'],
			['apple_key_id', 'body', 'apple_key_id'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				oauth_provider_id: {
					$ref: 'NeonAuthOauthProviderId',
					description: 'The OAuth provider ID',
				},
				client_id: {
					description:
						'The OAuth client ID registered with the provider. Omit to keep the currently configured value.',
					type: 'string',
				},
				client_secret: {
					description:
						'OAuth client secret for the provider. Omit to leave the existing secret unchanged. For `apple`, a new `.p8` private key must be sent together with its `apple_key_id` in the same request; omit both to keep the stored key.',
					type: 'string',
				},
				microsoft_tenant_id: {
					description:
						'The tenant ID scoping the Microsoft OAuth provider. Supply this field when the provider type is microsoft; it has no effect for other provider types.',
					type: 'string',
				},
				apple_team_id: {
					description:
						'Apple Developer Team ID. Supply this field when the provider is apple; it has no effect for other providers.',
					type: 'string',
				},
				apple_key_id: {
					description:
						'Key ID of the Sign in with Apple private key supplied in `client_secret`. Supply this field when the provider is apple; it has no effect for other providers.',
					type: 'string',
				},
			},
			required: ['oauth_provider_id', 'project_id'],
		},
		output: { $ref: 'NeonAuthOauthProvider' },
	}),
	'auth.updateNeonAuthOrganizationPlugin': () => ({
		id: 'auth.updateNeonAuthOrganizationPlugin',
		method: 'PATCH',
		path: '/projects/{project_id}/branches/{branch_id}/auth/plugins/organization',
		request: 'json',
		fields: [
			['project_id', 'path', 'project_id'],
			['branch_id', 'path', 'branch_id'],
			['enabled', 'body', 'enabled'],
			['organization_limit', 'body', 'organization_limit'],
			['membership_limit', 'body', 'membership_limit'],
			['creator_role', 'body', 'creator_role'],
			['send_invitation_email', 'body', 'send_invitation_email'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				branch_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon branch ID',
				},
				enabled: {
					description:
						'Controls whether the organization plugin is active for the organization.',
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
					description: 'Maximum members per organization.',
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
						'When true, invited users receive an email containing an accept link. Requires that the invited user has a verified email address.',
					type: 'boolean',
				},
			},
			required: ['branch_id', 'project_id'],
		},
		output: { $ref: 'NeonAuthOrganizationConfig' },
	}),
	'auth.updateNeonAuthPhoneNumberPlugin': () => ({
		id: 'auth.updateNeonAuthPhoneNumberPlugin',
		method: 'PATCH',
		path: '/projects/{project_id}/branches/{branch_id}/auth/plugins/phone-number',
		request: 'json',
		fields: [
			['project_id', 'path', 'project_id'],
			['branch_id', 'path', 'branch_id'],
			['enabled', 'body', 'enabled'],
			['otp_expires_in', 'body', 'otp_expires_in'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				branch_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon branch ID',
				},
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
			required: ['branch_id', 'project_id'],
		},
		output: { $ref: 'NeonAuthPhoneNumberConfig' },
	}),
	'auth.updateNeonAuthUserRole': () => ({
		id: 'auth.updateNeonAuthUserRole',
		method: 'PUT',
		path: '/projects/{project_id}/branches/{branch_id}/auth/users/{auth_user_id}/role',
		request: 'json',
		fields: [
			['project_id', 'path', 'project_id'],
			['branch_id', 'path', 'branch_id'],
			['auth_user_id', 'path', 'auth_user_id'],
			['roles', 'body', 'roles'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				branch_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon branch ID',
				},
				auth_user_id: { type: 'string', description: 'The Neon user ID' },
				roles: {
					description:
						'Roles to assign to the user in the Neon Auth (Better Auth) directory. `user` and `admin` are the built-in roles; custom role strings are also supported.',
					minItems: 1,
					type: 'array',
					items: { type: 'string' },
				},
			},
			required: ['auth_user_id', 'branch_id', 'project_id', 'roles'],
		},
		output: { $ref: 'UpdateNeonAuthUserRoleResponse' },
	}),
	'auth.updateNeonAuthWebhookConfig': () => ({
		id: 'auth.updateNeonAuthWebhookConfig',
		method: 'PUT',
		path: '/projects/{project_id}/branches/{branch_id}/auth/webhooks',
		request: 'json',
		fields: [
			['project_id', 'path', 'project_id'],
			['branch_id', 'path', 'branch_id'],
			['enabled', 'body', 'enabled'],
			['webhook_url', 'body', 'webhook_url'],
			['enabled_events', 'body', 'enabled_events'],
			['timeout_seconds', 'body', 'timeout_seconds'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				branch_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon branch ID',
				},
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
			required: ['branch_id', 'enabled', 'project_id'],
		},
		output: { $ref: 'NeonAuthWebhookConfig' },
	}),
	'branches.countProjectBranches': () => ({
		id: 'branches.countProjectBranches',
		method: 'GET',
		path: '/projects/{project_id}/branches/count',
		request: 'none',
		fields: [
			['project_id', 'path', 'project_id'],
			['search', 'query', 'search'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				search: {
					type: 'string',
					description: 'Count branches matching the `name` in search query',
				},
			},
			required: ['project_id'],
		},
		output: { allOf: [{ $ref: 'BranchesCountResponse' }] },
	}),
	'branches.createProjectBranch': () => ({
		id: 'branches.createProjectBranch',
		method: 'POST',
		path: '/projects/{project_id}/branches',
		request: 'json',
		fields: [
			['project_id', 'path', 'project_id'],
			['endpoints', 'body', 'endpoints'],
			['branch', 'body', 'branch'],
			['annotation_value', 'body', 'annotation_value'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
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
				annotation_value: { $ref: 'AnnotationValueData' },
			},
			required: ['project_id'],
		},
		output: {
			allOf: [
				{ $ref: 'BranchResponse' },
				{ $ref: 'EndpointsResponse' },
				{ $ref: 'OperationsResponse' },
				{ $ref: 'RolesResponse' },
				{ $ref: 'DatabasesResponse' },
				{ $ref: 'ConnectionURIsOptionalResponse' },
			],
		},
	}),
	'branches.createProjectBranchAnonymized': () => ({
		id: 'branches.createProjectBranchAnonymized',
		method: 'POST',
		path: '/projects/{project_id}/branch_anonymized',
		request: 'json',
		fields: [
			['project_id', 'path', 'project_id'],
			['annotation_value', 'body', 'annotation_value'],
			['branch_create', 'body', 'branch_create'],
			['masking_rules', 'body', 'masking_rules'],
			['start_anonymization', 'body', 'start_anonymization'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				annotation_value: { $ref: 'AnnotationValueData' },
				branch_create: { $ref: 'BranchCreateRequest' },
				masking_rules: {
					description: 'List of masking rules to apply to the branch.',
					type: 'array',
					items: { $ref: 'MaskingRule' },
				},
				start_anonymization: {
					description:
						'If true, automatically start anonymization after the branch is created. Defaults to false.',
					type: 'boolean',
				},
			},
			required: ['project_id'],
		},
		output: {
			allOf: [
				{ $ref: 'BranchResponse' },
				{ $ref: 'EndpointsResponse' },
				{ $ref: 'OperationsResponse' },
				{ $ref: 'RolesResponse' },
				{ $ref: 'DatabasesResponse' },
				{ $ref: 'ConnectionURIsOptionalResponse' },
			],
		},
	}),
	'branches.deleteProjectBranch': () => ({
		id: 'branches.deleteProjectBranch',
		method: 'DELETE',
		path: '/projects/{project_id}/branches/{branch_id}',
		request: 'none',
		fields: [
			['project_id', 'path', 'project_id'],
			['branch_id', 'path', 'branch_id'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				branch_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The branch ID',
				},
			},
			required: ['branch_id', 'project_id'],
		},
		output: {
			anyOf: [
				{ $ref: 'BranchOperations' },
				{ type: 'object', description: 'No content.' },
			],
		},
	}),
	'branches.finalizeRestoreBranch': () => ({
		id: 'branches.finalizeRestoreBranch',
		method: 'POST',
		path: '/projects/{project_id}/branches/{branch_id}/finalize_restore',
		request: 'json',
		fields: [
			['project_id', 'path', 'project_id'],
			['branch_id', 'path', 'branch_id'],
			['name', 'body', 'name'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				branch_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The branch ID',
				},
				name: {
					description:
						'Name for the replaced branch. If omitted, a unique name is generated.',
					type: 'string',
				},
			},
			required: ['branch_id', 'project_id'],
		},
		output: { $ref: 'OperationsResponse' },
	}),
	'branches.getAnonymizedBranchStatus': () => ({
		id: 'branches.getAnonymizedBranchStatus',
		method: 'GET',
		path: '/projects/{project_id}/branches/{branch_id}/anonymized_status',
		request: 'none',
		fields: [
			['project_id', 'path', 'project_id'],
			['branch_id', 'path', 'branch_id'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				branch_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The branch ID',
				},
			},
			required: ['branch_id', 'project_id'],
		},
		output: { $ref: 'AnonymizedBranchStatusResponse' },
	}),
	'branches.getMaskingRules': () => ({
		id: 'branches.getMaskingRules',
		method: 'GET',
		path: '/projects/{project_id}/branches/{branch_id}/masking_rules',
		request: 'none',
		fields: [
			['project_id', 'path', 'project_id'],
			['branch_id', 'path', 'branch_id'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				branch_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The branch ID',
				},
			},
			required: ['branch_id', 'project_id'],
		},
		output: { $ref: 'MaskingRulesResponse' },
	}),
	'branches.getProjectBranch': () => ({
		id: 'branches.getProjectBranch',
		method: 'GET',
		path: '/projects/{project_id}/branches/{branch_id}',
		request: 'none',
		fields: [
			['project_id', 'path', 'project_id'],
			['branch_id', 'path', 'branch_id'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				branch_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The branch ID',
				},
			},
			required: ['branch_id', 'project_id'],
		},
		output: {
			allOf: [{ $ref: 'BranchResponse' }, { $ref: 'AnnotationResponse' }],
		},
	}),
	'branches.getProjectBranchSchema': () => ({
		id: 'branches.getProjectBranchSchema',
		method: 'GET',
		path: '/projects/{project_id}/branches/{branch_id}/schema',
		request: 'none',
		fields: [
			['project_id', 'path', 'project_id'],
			['branch_id', 'path', 'branch_id'],
			['db_name', 'query', 'db_name'],
			['lsn', 'query', 'lsn'],
			['timestamp', 'query', 'timestamp'],
			['format', 'query', 'format'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				branch_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The branch ID',
				},
				db_name: {
					type: 'string',
					description: 'Name of the database for which the schema is retrieved',
				},
				lsn: {
					type: 'string',
					description:
						'The Log Sequence Number (LSN) for which the schema is retrieved',
				},
				timestamp: {
					format: 'date-time',
					type: 'string',
					description: 'The point in time for which the schema is retrieved',
				},
				format: {
					type: 'string',
					description:
						'The format of the schema to retrieve. Possible values: - `sql` (default) - `json`',
				},
			},
			required: ['branch_id', 'db_name', 'project_id'],
		},
		output: { $ref: 'BranchSchemaResponse' },
	}),
	'branches.getProjectBranchSchemaComparison': () => ({
		id: 'branches.getProjectBranchSchemaComparison',
		method: 'GET',
		path: '/projects/{project_id}/branches/{branch_id}/compare_schema',
		request: 'none',
		fields: [
			['project_id', 'path', 'project_id'],
			['branch_id', 'path', 'branch_id'],
			['base_branch_id', 'query', 'base_branch_id'],
			['db_name', 'query', 'db_name'],
			['lsn', 'query', 'lsn'],
			['timestamp', 'query', 'timestamp'],
			['base_lsn', 'query', 'base_lsn'],
			['base_timestamp', 'query', 'base_timestamp'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				branch_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The branch ID',
				},
				base_branch_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The branch ID to compare the schema with',
				},
				db_name: {
					type: 'string',
					description: 'Name of the database for which the schema is retrieved',
				},
				lsn: {
					type: 'string',
					description:
						'The Log Sequence Number (LSN) for which the schema is retrieved',
				},
				timestamp: {
					format: 'date-time',
					type: 'string',
					description: 'The point in time for which the schema is retrieved',
				},
				base_lsn: {
					type: 'string',
					description:
						'The Log Sequence Number (LSN) for the base branch schema',
				},
				base_timestamp: {
					format: 'date-time',
					type: 'string',
					description: 'The point in time for the base branch schema',
				},
			},
			required: ['branch_id', 'db_name', 'project_id'],
		},
		output: { $ref: 'BranchSchemaCompareResponse' },
	}),
	'branches.listProjectBranchEndpoints': () => ({
		id: 'branches.listProjectBranchEndpoints',
		method: 'GET',
		path: '/projects/{project_id}/branches/{branch_id}/endpoints',
		request: 'none',
		fields: [
			['project_id', 'path', 'project_id'],
			['branch_id', 'path', 'branch_id'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				branch_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The branch ID',
				},
			},
			required: ['branch_id', 'project_id'],
		},
		output: { $ref: 'EndpointsResponse' },
	}),
	'branches.listProjectBranches': () => ({
		id: 'branches.listProjectBranches',
		method: 'GET',
		path: '/projects/{project_id}/branches',
		request: 'none',
		fields: [
			['project_id', 'path', 'project_id'],
			['search', 'query', 'search'],
			['sort_by', 'query', 'sort_by'],
			['cursor', 'query', 'cursor'],
			['sort_order', 'query', 'sort_order'],
			['limit', 'query', 'limit'],
			['include_deleted', 'query', 'include_deleted'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				search: {
					type: 'string',
					description:
						'Search by branch `name` or `id`. You can specify partial `name` or `id` values to filter results.',
				},
				sort_by: {
					enum: ['name', 'created_at', 'updated_at'],
					type: 'string',
					description:
						'Sort the branches by sort_field. If not provided, branches will be sorted by updated_at descending order',
				},
				cursor: {
					type: 'string',
					description:
						'A cursor to use in pagination. A cursor defines your place in the data list. Include `response.pagination.next` in subsequent API calls to fetch next page of the list.',
				},
				sort_order: {
					enum: ['asc', 'desc'],
					type: 'string',
					description: 'Defines the sorting order of entities.',
				},
				limit: {
					minimum: 1,
					maximum: 10000,
					type: 'integer',
					description:
						'The maximum number of records to be returned in the response',
				},
				include_deleted: {
					type: 'boolean',
					description:
						'If true, return recoverable deleted branches too (soft-deleted within the recovery window). If false or not provided, return only active (non-deleted) branches. This parameter is part of the Branch Recovery feature, which is in preview and not available to all users.',
				},
			},
			required: ['project_id'],
		},
		output: {
			allOf: [
				{ $ref: 'BranchesResponse' },
				{ $ref: 'AnnotationsMapResponse' },
				{ $ref: 'CursorPaginationResponse' },
			],
		},
	}),
	'branches.restoreProjectBranch': () => ({
		id: 'branches.restoreProjectBranch',
		method: 'POST',
		path: '/projects/{project_id}/branches/{branch_id}/restore',
		request: 'json',
		fields: [
			['project_id', 'path', 'project_id'],
			['branch_id', 'path', 'branch_id'],
			['source_branch_id', 'body', 'source_branch_id'],
			['source_lsn', 'body', 'source_lsn'],
			['source_timestamp', 'body', 'source_timestamp'],
			['preserve_under_name', 'body', 'preserve_under_name'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				branch_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The branch ID',
				},
				source_branch_id: {
					description:
						"The `branch_id` of the restore source branch. If `source_timestamp` and `source_lsn` are omitted, the branch will be restored to head. If `source_branch_id` is equal to the branch's id, `source_timestamp` or `source_lsn` is required.",
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
				},
				source_lsn: {
					description:
						'A Postgres LSN (for example, `0/1A2B3C4`) on the source branch to restore from. Mutually exclusive with `source_timestamp`. Omit both to restore to head.',
					type: 'string',
				},
				source_timestamp: {
					format: 'date-time',
					description:
						'A point in time on the source branch to restore from, in RFC 3339 format. When omitted alongside `source_lsn`, the branch is restored to the latest available state of the source branch.',
					type: 'string',
				},
				preserve_under_name: {
					description:
						'Name under which to save the current branch state before restoring. Required when the branch has children or when `source_branch_id` equals the branch being restored; in those cases all existing child branches are moved to the newly created branch. If omitted and not required, the previous state is not preserved.',
					type: 'string',
				},
			},
			required: ['branch_id', 'project_id', 'source_branch_id'],
		},
		output: { $ref: 'BranchOperations' },
	}),
	'branches.setDefaultProjectBranch': () => ({
		id: 'branches.setDefaultProjectBranch',
		method: 'POST',
		path: '/projects/{project_id}/branches/{branch_id}/set_as_default',
		request: 'none',
		fields: [
			['project_id', 'path', 'project_id'],
			['branch_id', 'path', 'branch_id'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				branch_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The branch ID',
				},
			},
			required: ['branch_id', 'project_id'],
		},
		output: { $ref: 'BranchOperations' },
	}),
	'branches.startAnonymization': () => ({
		id: 'branches.startAnonymization',
		method: 'POST',
		path: '/projects/{project_id}/branches/{branch_id}/anonymize',
		request: 'none',
		fields: [
			['project_id', 'path', 'project_id'],
			['branch_id', 'path', 'branch_id'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				branch_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The branch ID',
				},
			},
			required: ['branch_id', 'project_id'],
		},
		output: { $ref: 'AnonymizedBranchStatusResponse' },
	}),
	'branches.updateMaskingRules': () => ({
		id: 'branches.updateMaskingRules',
		method: 'PATCH',
		path: '/projects/{project_id}/branches/{branch_id}/masking_rules',
		request: 'json',
		fields: [
			['project_id', 'path', 'project_id'],
			['branch_id', 'path', 'branch_id'],
			['masking_rules', 'body', 'masking_rules'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				branch_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The branch ID',
				},
				masking_rules: {
					description:
						'List of masking rules to apply to the branch. This will replace all existing masking rules for the branch.',
					type: 'array',
					items: { $ref: 'MaskingRule' },
				},
			},
			required: ['branch_id', 'masking_rules', 'project_id'],
		},
		output: { $ref: 'MaskingRulesResponse' },
	}),
	'branches.updateProjectBranch': () => ({
		id: 'branches.updateProjectBranch',
		method: 'PATCH',
		path: '/projects/{project_id}/branches/{branch_id}',
		request: 'json',
		fields: [
			['project_id', 'path', 'project_id'],
			['branch_id', 'path', 'branch_id'],
			['branch', 'body', 'branch'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				branch_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The branch ID',
				},
				branch: {
					description:
						'Branch attributes to update. Supply only the fields you want to change, for example `name` or `protected`.',
					type: 'object',
					properties: {
						name: {
							description: 'New display name for the branch.',
							minLength: 1,
							maxLength: 256,
							type: 'string',
						},
						protected: {
							description:
								'Whether the branch is protected. Protected branches (and their computes) cannot be deleted, archived, or reset, and block deletion of the project. Can be gated by `protected_branches_only` in the IP allowlist. Paid plans only.',
							type: 'boolean',
						},
						expires_at: {
							format: 'date-time',
							nullable: true,
							description:
								'The timestamp when the branch is scheduled to expire and be automatically deleted. Must be set by the client following the [RFC 3339, section 5.6](https://tools.ietf.org/html/rfc3339#section-5.6) format with precision up to seconds (such as 2025-06-09T18:02:16Z). Deletion is performed by a background job and may not occur exactly at the specified time. If this field is set to null, the expiration timestamp is removed.',
							type: 'string',
						},
					},
				},
			},
			required: ['branch', 'branch_id', 'project_id'],
		},
		output: { $ref: 'BranchOperations' },
	}),
	'computeEndpoints.createProjectEndpoint': () => ({
		id: 'computeEndpoints.createProjectEndpoint',
		method: 'POST',
		path: '/projects/{project_id}/endpoints',
		request: 'json',
		fields: [
			['project_id', 'path', 'project_id'],
			['endpoint', 'body', 'endpoint'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				endpoint: {
					description: 'Configuration for the compute endpoint to create.',
					required: ['branch_id', 'type'],
					type: 'object',
					properties: {
						branch_id: {
							description:
								'The ID of the branch the compute endpoint will be associated with',
							pattern: '^[a-z0-9-]{1,60}$',
							type: 'string',
						},
						region_id: {
							description:
								"The region where the compute endpoint will be created. Only the project's `region_id` is permitted.",
							type: 'string',
						},
						type: { $ref: 'EndpointType' },
						settings: { $ref: 'EndpointSettingsData' },
						autoscaling_limit_min_cu: {
							description:
								'The minimum number of Compute Units. The minimum value is `0.25`. See [Compute size and Autoscaling configuration](https://neon.com/docs/manage/endpoints#compute-size-and-autoscaling-configuration) for more information.',
							$ref: 'ComputeUnit',
						},
						autoscaling_limit_max_cu: {
							description:
								'The maximum number of Compute Units. See [Compute size and Autoscaling configuration](https://neon.com/docs/manage/endpoints#compute-size-and-autoscaling-configuration) for more information.',
							$ref: 'ComputeUnit',
						},
						provisioner: {
							description:
								'Compute provisioner. `k8s-neonvm` (default) supports Autoscaling; `k8s-pod` is fixed-size compute. Also `docker` and `serverless-platform`.',
							$ref: 'Provisioner',
						},
						disabled: {
							description:
								'Whether to restrict connections to the compute endpoint. Enabling this option schedules a suspend compute operation. A disabled compute endpoint cannot be enabled by a connection or console action. However, the compute endpoint is periodically enabled by check_availability operations.',
							type: 'boolean',
						},
						passwordless_access: {
							description:
								'NOT YET IMPLEMENTED. Whether to permit passwordless access to the compute endpoint.',
							type: 'boolean',
						},
						suspend_timeout_seconds: {
							description:
								'Scale-to-zero idle timeout, in seconds, before the compute suspends. `0` uses the plan default; `-1` disables scale-to-zero (never suspends). Minimum is plan-dependent (Scale: 60); maximum 604800 (one week). Free cannot change it; Launch can only enable or disable; Scale can set any value.',
							$ref: 'SuspendTimeoutSeconds',
						},
						name: {
							description: 'Optional name of the compute endpoint',
							minLength: 1,
							maxLength: 64,
							type: 'string',
						},
					},
				},
			},
			required: ['endpoint', 'project_id'],
		},
		output: { $ref: 'EndpointOperations' },
	}),
	'computeEndpoints.deleteProjectEndpoint': () => ({
		id: 'computeEndpoints.deleteProjectEndpoint',
		method: 'DELETE',
		path: '/projects/{project_id}/endpoints/{endpoint_id}',
		request: 'none',
		fields: [
			['project_id', 'path', 'project_id'],
			['endpoint_id', 'path', 'endpoint_id'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				endpoint_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The endpoint ID',
				},
			},
			required: ['endpoint_id', 'project_id'],
		},
		output: {
			anyOf: [
				{ $ref: 'EndpointOperations' },
				{ type: 'object', description: 'No content.' },
			],
		},
	}),
	'computeEndpoints.getProjectEndpoint': () => ({
		id: 'computeEndpoints.getProjectEndpoint',
		method: 'GET',
		path: '/projects/{project_id}/endpoints/{endpoint_id}',
		request: 'none',
		fields: [
			['project_id', 'path', 'project_id'],
			['endpoint_id', 'path', 'endpoint_id'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				endpoint_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The endpoint ID',
				},
			},
			required: ['endpoint_id', 'project_id'],
		},
		output: { $ref: 'EndpointResponse' },
	}),
	'computeEndpoints.listProjectEndpoints': () => ({
		id: 'computeEndpoints.listProjectEndpoints',
		method: 'GET',
		path: '/projects/{project_id}/endpoints',
		request: 'none',
		fields: [['project_id', 'path', 'project_id']],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
			},
			required: ['project_id'],
		},
		output: { $ref: 'EndpointsResponse' },
	}),
	'computeEndpoints.restartProjectEndpoint': () => ({
		id: 'computeEndpoints.restartProjectEndpoint',
		method: 'POST',
		path: '/projects/{project_id}/endpoints/{endpoint_id}/restart',
		request: 'none',
		fields: [
			['project_id', 'path', 'project_id'],
			['endpoint_id', 'path', 'endpoint_id'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				endpoint_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The endpoint ID',
				},
			},
			required: ['endpoint_id', 'project_id'],
		},
		output: { $ref: 'EndpointOperations' },
	}),
	'computeEndpoints.startProjectEndpoint': () => ({
		id: 'computeEndpoints.startProjectEndpoint',
		method: 'POST',
		path: '/projects/{project_id}/endpoints/{endpoint_id}/start',
		request: 'none',
		fields: [
			['project_id', 'path', 'project_id'],
			['endpoint_id', 'path', 'endpoint_id'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				endpoint_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The endpoint ID',
				},
			},
			required: ['endpoint_id', 'project_id'],
		},
		output: { $ref: 'EndpointOperations' },
	}),
	'computeEndpoints.suspendProjectEndpoint': () => ({
		id: 'computeEndpoints.suspendProjectEndpoint',
		method: 'POST',
		path: '/projects/{project_id}/endpoints/{endpoint_id}/suspend',
		request: 'none',
		fields: [
			['project_id', 'path', 'project_id'],
			['endpoint_id', 'path', 'endpoint_id'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				endpoint_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The endpoint ID',
				},
			},
			required: ['endpoint_id', 'project_id'],
		},
		output: { $ref: 'EndpointOperations' },
	}),
	'computeEndpoints.updateProjectEndpoint': () => ({
		id: 'computeEndpoints.updateProjectEndpoint',
		method: 'PATCH',
		path: '/projects/{project_id}/endpoints/{endpoint_id}',
		request: 'json',
		fields: [
			['project_id', 'path', 'project_id'],
			['endpoint_id', 'path', 'endpoint_id'],
			['endpoint', 'body', 'endpoint'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				endpoint_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The endpoint ID',
				},
				endpoint: {
					description: 'Parameters for the compute endpoint update.',
					type: 'object',
					properties: {
						autoscaling_limit_min_cu: {
							description:
								'The minimum number of Compute Units. The minimum value is `0.25`. See [Compute size and Autoscaling configuration](https://neon.com/docs/manage/endpoints#compute-size-and-autoscaling-configuration) for more information.',
							$ref: 'ComputeUnit',
						},
						autoscaling_limit_max_cu: {
							description:
								'The maximum number of Compute Units. See [Compute size and Autoscaling configuration](https://neon.com/docs/manage/endpoints#compute-size-and-autoscaling-configuration) for more information.',
							$ref: 'ComputeUnit',
						},
						provisioner: {
							description:
								'Legacy field; do not send it. An update never changes the provisioner: `k8s-neonvm` is accepted and ignored for backward compatibility, and any other value is rejected. On Lakebase, any value is rejected.',
							$ref: 'Provisioner',
						},
						settings: { $ref: 'EndpointSettingsData' },
						disabled: {
							description:
								'Whether to restrict connections to the compute endpoint. Enabling this option schedules a suspend compute operation. A disabled compute endpoint cannot be enabled by a connection or console action. However, the compute endpoint is periodically enabled by check_availability operations.',
							type: 'boolean',
						},
						passwordless_access: {
							description:
								'NOT YET IMPLEMENTED. Whether to permit passwordless access to the compute endpoint.',
							type: 'boolean',
						},
						suspend_timeout_seconds: {
							description:
								'Scale-to-zero idle timeout, in seconds, before the compute suspends. `0` uses the plan default; `-1` disables scale-to-zero (never suspends). Minimum is plan-dependent (Scale: 60); maximum 604800 (one week). Free cannot change it; Launch can only enable or disable; Scale can set any value.',
							$ref: 'SuspendTimeoutSeconds',
						},
						name: {
							description: 'Optional name of the compute endpoint',
							minLength: 1,
							maxLength: 64,
							type: 'string',
						},
					},
				},
			},
			required: ['endpoint', 'endpoint_id', 'project_id'],
		},
		output: { $ref: 'EndpointOperations' },
	}),
	'consumption.getConsumptionHistoryPerBranchV2': () => ({
		id: 'consumption.getConsumptionHistoryPerBranchV2',
		method: 'GET',
		path: '/consumption_history/v2/branches',
		request: 'none',
		fields: [
			['cursor', 'query', 'cursor'],
			['limit', 'query', 'limit'],
			['project_ids', 'query', 'project_ids'],
			['branch_ids', 'query', 'branch_ids'],
			['from', 'query', 'from'],
			['to', 'query', 'to'],
			['granularity', 'query', 'granularity'],
			['org_id', 'query', 'org_id'],
			['metrics', 'query', 'metrics'],
			['group_by', 'query', 'group_by'],
		],
		input: {
			type: 'object',
			properties: {
				cursor: {
					type: 'string',
					description:
						'Cursor from the previous response (`pagination.cursor`). Pass it to fetch the next page of branches. Pages are ordered by project ID, then branch ID.',
				},
				limit: {
					minimum: 1,
					maximum: 1000,
					type: 'integer',
					description:
						'Maximum number of branches per page. Allowed range: 1 to 1000. Default: 100.',
				},
				project_ids: {
					minItems: 1,
					maxItems: 100,
					type: 'array',
					items: {
						pattern: '^([a-z0-9-]{1,60}(,[a-z0-9-]{1,60}){0,99})?$',
						type: 'string',
					},
					description:
						'Project IDs to include (required, 1 to 100). Returns metrics for branches in these projects. Pass multiple IDs as repeated query parameters or a comma-separated list: - `project_ids=cold-poetry-09157238&project_ids=quiet-snow-71788278` - `project_ids=cold-poetry-09157238,quiet-snow-71788278`',
				},
				branch_ids: {
					minItems: 0,
					maxItems: 100,
					type: 'array',
					items: {
						pattern: '^([a-z0-9-]{1,60}(,[a-z0-9-]{1,60}){0,99})?$',
						type: 'string',
					},
					description:
						'Optional branch IDs to filter the response (up to 100). If omitted, all branches in the listed projects are included. Pass multiple IDs as repeated query parameters or a comma-separated list: - `branch_ids=br-aged-salad-637688&branch_ids=br-sweet-breeze-497520` - `branch_ids=br-aged-salad-637688,br-sweet-breeze-497520`',
				},
				from: {
					format: 'date-time',
					type: 'string',
					description:
						'Specify the start `date-time` for the consumption period. The `date-time` value is rounded according to the specified `granularity`. For example, `2024-03-15T15:30:00Z` for `daily` granularity will be rounded to `2024-03-15T00:00:00Z`. The specified `date-time` value must respect the specified `granularity`: - For `hourly`, consumption metrics are limited to the last 168 hours. - For `daily`, consumption metrics are limited to the last 60 days.',
				},
				to: {
					format: 'date-time',
					type: 'string',
					description:
						'Specify the end `date-time` for the consumption period. The `date-time` value is rounded according to the specified `granularity`. For example, `2024-03-15T15:30:00Z` for `daily` granularity will be rounded to `2024-03-15T00:00:00Z`. The specified `date-time` value must respect the specified `granularity`: - For `hourly`, consumption metrics are limited to the last 168 hours. - For `daily`, consumption metrics are limited to the last 60 days.',
				},
				granularity: {
					$ref: 'ConsumptionHistoryGranularity',
					description:
						'Specify the granularity of consumption metrics. Hourly, daily, and monthly metrics are available for the last 168 hours, 60 days, and 1 year, respectively.',
				},
				org_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description:
						'Organization ID. Metrics are returned for projects in this organization.',
				},
				metrics: {
					$ref: 'ConsumptionHistoryQueryMetrics',
					description:
						'Required. List the metrics to return. Only these values are supported: - `compute_unit_seconds` - `root_branch_bytes_month` - `child_branch_bytes_month` - `instant_restore_bytes_month` - `public_network_transfer_bytes` - `private_network_transfer_bytes` - `functions_active_capacity_microseconds` - `functions_waiting_capacity_microseconds` - `functions_invocations` - `functions_egress_bytes` - `ai_gateway_input_tokens` - `ai_gateway_output_tokens` - `ai_gateway_total_tokens` -...',
				},
				group_by: {
					$ref: 'ConsumptionHistoryGroupBy',
					description:
						"Optional. `model` returns each AI Gateway metric once per model, with the model name in each metric value's `model` field. Every requested metric must be an `ai_gateway_*` metric, and summing a metric over its models gives the ungrouped value. Omit it for the default response, which has no `model` field. Only available to organizations that have it enabled.",
				},
			},
			required: [
				'from',
				'granularity',
				'metrics',
				'org_id',
				'project_ids',
				'to',
			],
		},
		output: {
			allOf: [
				{ $ref: 'ConsumptionHistoryPerBranchV2Response' },
				{ $ref: 'PaginationResponse' },
			],
		},
	}),
	'consumption.getConsumptionHistoryPerProject': () => ({
		id: 'consumption.getConsumptionHistoryPerProject',
		method: 'GET',
		path: '/consumption_history/projects',
		request: 'none',
		fields: [
			['cursor', 'query', 'cursor'],
			['limit', 'query', 'limit'],
			['project_ids', 'query', 'project_ids'],
			['from', 'query', 'from'],
			['to', 'query', 'to'],
			['granularity', 'query', 'granularity'],
			['org_id', 'query', 'org_id'],
			['include_v1_metrics', 'query', 'include_v1_metrics'],
			['metrics', 'query', 'metrics'],
		],
		input: {
			type: 'object',
			properties: {
				cursor: {
					type: 'string',
					description:
						'Specify the cursor value from the previous response to get the next batch of projects.',
				},
				limit: {
					minimum: 1,
					maximum: 100,
					type: 'integer',
					description:
						'Specify a value from 1 to 100 to limit number of projects in the response.',
				},
				project_ids: {
					minItems: 0,
					maxItems: 100,
					type: 'array',
					items: {
						pattern: '^([a-z0-9-]{1,60}(,[a-z0-9-]{1,60}){0,99})?$',
						type: 'string',
					},
					description:
						'Specify a list of project IDs to filter the response. If omitted, the response will contain all projects. A list of project IDs can be specified as an array of parameter values or as a comma-separated list in a single parameter value. - As an array of parameter values: `project_ids=cold-poetry-09157238%20&project_ids=quiet-snow-71788278` - As a comma-separated list in a single parameter value: `project_ids=cold-poetry-09157238,quiet-snow-71788278`',
				},
				from: {
					format: 'date-time',
					type: 'string',
					description:
						'Specify the start `date-time` for the consumption period. The `date-time` value is rounded according to the specified `granularity`. For example, `2024-03-15T15:30:00Z` for `daily` granularity will be rounded to `2024-03-15T00:00:00Z`. The specified `date-time` value must respect the specified `granularity`: - For `hourly`, consumption metrics are limited to the last 168 hours. - For `daily`, consumption metrics are limited to the last 60 days.',
				},
				to: {
					format: 'date-time',
					type: 'string',
					description:
						'Specify the end `date-time` for the consumption period. The `date-time` value is rounded according to the specified granularity. For example, `2024-03-15T15:30:00Z` for `daily` granularity will be rounded to `2024-03-15T00:00:00Z`. The specified `date-time` value must respect the specified `granularity`: - For `hourly`, consumption metrics are limited to the last 168 hours. - For `daily`, consumption metrics are limited to the last 60 days.',
				},
				granularity: {
					$ref: 'ConsumptionHistoryGranularity',
					description:
						'Specify the granularity of consumption metrics. Hourly, daily, and monthly metrics are available for the last 168 hours, 60 days, and 1 year, respectively.',
				},
				org_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description:
						"Specify the organization for which the project consumption metrics should be returned. If this parameter is not provided, the endpoint will return the metrics for the authenticated user's projects.",
				},
				include_v1_metrics: {
					type: 'boolean',
					description:
						'The field is deprecated and no longer has any effect: the only metric it used to add (`data_storage_bytes_hour`) is retired and always returns 0. Please use `metrics` instead. If `metrics` is specified, this field is ignored.',
				},
				metrics: {
					$ref: 'ConsumptionHistoryQueryMetrics',
					description:
						'Specify a list of metrics to include in the response. If omitted, active_time, compute_time, written_data are returned. Possible values: - `active_time_seconds` - `compute_time_seconds` - `written_data_bytes` - `synthetic_storage_size_bytes` (deprecated: always returns 0; use the consumption history v2 endpoints instead) - `data_storage_bytes_hour` (deprecated: always returns 0; use the consumption history v2 endpoints instead) - `logical_size_bytes` - `logical_size_bytes_hour` A list of...',
				},
			},
			required: ['from', 'granularity', 'to'],
		},
		output: {
			allOf: [
				{ $ref: 'ConsumptionHistoryPerProjectResponse' },
				{ $ref: 'PaginationResponse' },
			],
		},
	}),
	'consumption.getConsumptionHistoryPerProjectV2': () => ({
		id: 'consumption.getConsumptionHistoryPerProjectV2',
		method: 'GET',
		path: '/consumption_history/v2/projects',
		request: 'none',
		fields: [
			['cursor', 'query', 'cursor'],
			['limit', 'query', 'limit'],
			['project_ids', 'query', 'project_ids'],
			['from', 'query', 'from'],
			['to', 'query', 'to'],
			['granularity', 'query', 'granularity'],
			['org_id', 'query', 'org_id'],
			['metrics', 'query', 'metrics'],
			['group_by', 'query', 'group_by'],
		],
		input: {
			type: 'object',
			properties: {
				cursor: {
					type: 'string',
					description:
						'Cursor from the previous response (`pagination.cursor`). Pass it to fetch the next page of projects. Pages are ordered by project creation order (newest first).',
				},
				limit: {
					minimum: 1,
					maximum: 100,
					type: 'integer',
					description:
						'Maximum number of projects per page. Allowed range: 1 to 100. Default: 10.',
				},
				project_ids: {
					minItems: 0,
					maxItems: 100,
					type: 'array',
					items: {
						pattern: '^([a-z0-9-]{1,60}(,[a-z0-9-]{1,60}){0,99})?$',
						type: 'string',
					},
					description:
						'Optional project IDs to filter the response (up to 100). If omitted, projects in the organization are included across pages (use `cursor` and `limit`). Pass multiple IDs as repeated query parameters or a comma-separated list: - `project_ids=cold-poetry-09157238&project_ids=quiet-snow-71788278` - `project_ids=cold-poetry-09157238,quiet-snow-71788278`',
				},
				from: {
					format: 'date-time',
					type: 'string',
					description:
						'Specify the start `date-time` for the consumption period. The `date-time` value is rounded according to the specified `granularity`. For example, `2024-03-15T15:30:00Z` for `daily` granularity will be rounded to `2024-03-15T00:00:00Z`. The specified `date-time` value must respect the specified `granularity`: - For `hourly`, consumption metrics are limited to the last 168 hours. - For `daily`, consumption metrics are limited to the last 60 days.',
				},
				to: {
					format: 'date-time',
					type: 'string',
					description:
						'Specify the end `date-time` for the consumption period. The `date-time` value is rounded according to the specified `granularity`. For example, `2024-03-15T15:30:00Z` for `daily` granularity will be rounded to `2024-03-15T00:00:00Z`. The specified `date-time` value must respect the specified `granularity`: - For `hourly`, consumption metrics are limited to the last 168 hours. - For `daily`, consumption metrics are limited to the last 60 days.',
				},
				granularity: {
					$ref: 'ConsumptionHistoryGranularity',
					description:
						'Specify the granularity of consumption metrics. Hourly, daily, and monthly metrics are available for the last 168 hours, 60 days, and 1 year, respectively.',
				},
				org_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description:
						'Organization ID. Metrics are returned for projects in this organization.',
				},
				metrics: {
					$ref: 'ConsumptionHistoryQueryMetrics',
					description:
						'Required. List the metrics to return. Supported values: - `compute_unit_seconds` - `root_branch_bytes_month` - `child_branch_bytes_month` - `instant_restore_bytes_month` - `public_network_transfer_bytes` - `private_network_transfer_bytes` - `extra_branches_month` - `snapshot_storage_bytes_month` - `functions_active_capacity_microseconds` - `functions_waiting_capacity_microseconds` - `functions_invocations` - `functions_egress_bytes` - `ai_gateway_input_tokens` - `ai_gateway_output_tokens` -...',
				},
				group_by: {
					$ref: 'ConsumptionHistoryGroupBy',
					description:
						"Optional. `model` returns each AI Gateway metric once per model, with the model name in each metric value's `model` field. Every requested metric must be an `ai_gateway_*` metric, and summing a metric over its models gives the ungrouped value. Omit it for the default response, which has no `model` field. Only available to organizations that have it enabled.",
				},
			},
			required: ['from', 'granularity', 'metrics', 'org_id', 'to'],
		},
		output: {
			allOf: [
				{ $ref: 'ConsumptionHistoryPerProjectV2Response' },
				{ $ref: 'PaginationResponse' },
			],
		},
	}),
	'credentials.createCredential': () => ({
		id: 'credentials.createCredential',
		method: 'POST',
		path: '/projects/{project_id}/branches/{branch_id}/credentials',
		request: 'json',
		fields: [
			['project_id', 'path', 'project_id'],
			['branch_id', 'path', 'branch_id'],
			['name', 'body', 'name'],
			['scopes', 'body', 'scopes'],
			['principal_type', 'body', 'principal_type'],
			['expires_at', 'body', 'expires_at'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				branch_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon branch ID',
				},
				name: {
					description: 'Free-form customer label for the credential.',
					maxLength: 256,
					type: 'string',
				},
				scopes: {
					minItems: 1,
					maxItems: 16,
					type: 'array',
					items: { $ref: 'CredentialScope' },
				},
				principal_type: {
					description:
						'Principal type for the credential. Only `user` is customer-managed and accepted here. `function` and `system` credentials are platform-internal (e.g. function-serve auto-mint, presign signer) and are never issued through the customer-facing API.',
					enum: ['user'],
					type: 'string',
				},
				expires_at: {
					format: 'date-time',
					description:
						"When the credential stops working. Omit it for a credential that doesn't expire. Must be at least 1 minute and at most 365 days from now. Rotating the credential keeps the same expiry, and an expired credential can't be rotated.",
					type: 'string',
				},
			},
			required: ['branch_id', 'principal_type', 'project_id', 'scopes'],
		},
		output: { $ref: 'CreateCredentialResponse' },
	}),
	'credentials.listCredentials': () => ({
		id: 'credentials.listCredentials',
		method: 'GET',
		path: '/projects/{project_id}/branches/{branch_id}/credentials',
		request: 'none',
		fields: [
			['project_id', 'path', 'project_id'],
			['branch_id', 'path', 'branch_id'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				branch_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon branch ID',
				},
			},
			required: ['branch_id', 'project_id'],
		},
		output: { $ref: 'ListCredentialsResponse' },
	}),
	'credentials.revealCredential': () => ({
		id: 'credentials.revealCredential',
		method: 'POST',
		path: '/projects/{project_id}/branches/{branch_id}/credentials/{token_id}/reveal',
		request: 'none',
		fields: [
			['project_id', 'path', 'project_id'],
			['branch_id', 'path', 'branch_id'],
			['token_id', 'path', 'token_id'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				branch_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon branch ID',
				},
				token_id: {
					type: 'string',
					description: 'The opaque credential id (e.g. nak_live_<32hex>).',
				},
			},
			required: ['branch_id', 'project_id', 'token_id'],
		},
		output: { $ref: 'CredentialSecret' },
	}),
	'credentials.revokeCredential': () => ({
		id: 'credentials.revokeCredential',
		method: 'DELETE',
		path: '/projects/{project_id}/branches/{branch_id}/credentials/{token_id}',
		request: 'none',
		fields: [
			['project_id', 'path', 'project_id'],
			['branch_id', 'path', 'branch_id'],
			['token_id', 'path', 'token_id'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				branch_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon branch ID',
				},
				token_id: {
					type: 'string',
					description: 'The opaque credential id (e.g. nak_live_<32hex>).',
				},
			},
			required: ['branch_id', 'project_id', 'token_id'],
		},
		output: { type: 'object', description: 'No content.' },
	}),
	'credentials.rotateCredential': () => ({
		id: 'credentials.rotateCredential',
		method: 'POST',
		path: '/projects/{project_id}/branches/{branch_id}/credentials/{token_id}/rotate',
		request: 'none',
		fields: [
			['project_id', 'path', 'project_id'],
			['branch_id', 'path', 'branch_id'],
			['token_id', 'path', 'token_id'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				branch_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon branch ID',
				},
				token_id: {
					type: 'string',
					description: 'The opaque credential id (e.g. nak_live_<32hex>).',
				},
			},
			required: ['branch_id', 'project_id', 'token_id'],
		},
		output: { $ref: 'RotateCredentialResponse' },
	}),
	'customDomains.deleteProjectBranchCustomDomain': () => ({
		id: 'customDomains.deleteProjectBranchCustomDomain',
		method: 'DELETE',
		path: '/projects/{project_id}/branches/{branch_id}/custom-domains/{domain}',
		request: 'none',
		fields: [
			['project_id', 'path', 'project_id'],
			['branch_id', 'path', 'branch_id'],
			['domain', 'path', 'domain'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				branch_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon branch ID',
				},
				domain: {
					minLength: 3,
					maxLength: 254,
					pattern: '^[A-Za-z0-9.-]+$',
					type: 'string',
					description: 'The registered custom domain (case-insensitive).',
				},
			},
			required: ['branch_id', 'domain', 'project_id'],
		},
		output: { type: 'object', description: 'No content.' },
	}),
	'customDomains.listProjectBranchCustomDomains': () => ({
		id: 'customDomains.listProjectBranchCustomDomains',
		method: 'GET',
		path: '/projects/{project_id}/branches/{branch_id}/custom-domains',
		request: 'none',
		fields: [
			['project_id', 'path', 'project_id'],
			['branch_id', 'path', 'branch_id'],
			['cursor', 'query', 'cursor'],
			['limit', 'query', 'limit'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				branch_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon branch ID',
				},
				cursor: {
					type: 'string',
					description:
						'A cursor to use in pagination. A cursor defines your place in the data list. Include `response.pagination.next` in subsequent API calls to fetch next page of the list.',
				},
				limit: {
					minimum: 1,
					maximum: 1000,
					type: 'integer',
					description:
						'Specify a value from 1 to 1000 to limit number of domains in the response',
				},
			},
			required: ['branch_id', 'project_id'],
		},
		output: {
			allOf: [
				{ $ref: 'CustomDomainsListResponse' },
				{ $ref: 'CursorPaginationResponse' },
			],
		},
	}),
	'customDomains.registerProjectBranchCustomDomain': () => ({
		id: 'customDomains.registerProjectBranchCustomDomain',
		method: 'POST',
		path: '/projects/{project_id}/branches/{branch_id}/custom-domains',
		request: 'json',
		fields: [
			['project_id', 'path', 'project_id'],
			['branch_id', 'path', 'branch_id'],
			['domain', 'body', 'domain'],
			['entity_type', 'body', 'entity_type'],
			['entity_id', 'body', 'entity_id'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				branch_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon branch ID',
				},
				domain: {
					description:
						'The custom domain to register (for example `dashboard.acme.com`). Case-insensitive; normalized to lowercase (a trailing root dot is stripped, so the 254-char bound admits a fully-qualified name whose normalized form is 253 chars). Neon-managed and internal hostnames are rejected.',
					minLength: 3,
					maxLength: 254,
					type: 'string',
				},
				entity_type: {
					description:
						'The kind of branch entity to point the domain at. v1 supports only `function`; any other value is rejected with `invalid_entity_type`.',
					minLength: 1,
					maxLength: 32,
					type: 'string',
				},
				entity_id: {
					description:
						"The target entity's identifier within the branch. For `function` this is the function slug (which must already exist on the branch).",
					minLength: 1,
					maxLength: 255,
					type: 'string',
				},
			},
			required: [
				'branch_id',
				'domain',
				'entity_id',
				'entity_type',
				'project_id',
			],
		},
		output: { $ref: 'CustomDomain' },
	}),
	'dataApi.createProjectBranchDataAPI': () => ({
		id: 'dataApi.createProjectBranchDataAPI',
		method: 'POST',
		path: '/projects/{project_id}/branches/{branch_id}/data-api/{database_name}',
		request: 'json',
		fields: [
			['project_id', 'path', 'project_id'],
			['branch_id', 'path', 'branch_id'],
			['database_name', 'path', 'database_name'],
			['auth_provider', 'body', 'auth_provider'],
			['jwks_url', 'body', 'jwks_url'],
			['provider_name', 'body', 'provider_name'],
			['jwt_audience', 'body', 'jwt_audience'],
			['add_default_grants', 'body', 'add_default_grants'],
			['skip_auth_schema', 'body', 'skip_auth_schema'],
			['settings', 'body', 'settings'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				branch_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon branch ID',
				},
				database_name: { type: 'string', description: 'The database name' },
				auth_provider: {
					description:
						"Authentication provider for the Neon Data API. `neon_auth`: use Neon's built-in managed authentication (no JWKS configuration required). `external`: use an external JWT provider, which requires `jwks_url`. When omitted, no auth provider is configured (existing setup is kept).",
					enum: ['neon_auth', 'external'],
					type: 'string',
				},
				jwks_url: {
					format: 'uri',
					description:
						'URL of the JWKS endpoint used to verify JWTs for this Data API. Required when configuring JWT-based authentication; omit when using a non-JWT auth provider.',
					type: 'string',
				},
				provider_name: {
					description:
						'Display name for the authentication provider. Accepted values include "Clerk", "Stytch", and "Auth0", but any non-empty string is valid. Optional field.',
					type: 'string',
				},
				jwt_audience: {
					description:
						'Expected `aud` claim in incoming JWTs. When set, tokens with a different audience are rejected; tokens with no audience are still accepted. Omit to skip audience validation.',
					type: 'string',
				},
				add_default_grants: {
					description:
						'Grant all permissions to the tables in the public schema to authenticated users',
					type: 'boolean',
				},
				skip_auth_schema: {
					description: 'Skip creating the auth schema and RLS functions',
					type: 'boolean',
				},
				settings: {
					description: 'Auth and schema configuration for the Data API.',
					$ref: 'DataAPISettings',
				},
			},
			required: ['branch_id', 'database_name', 'project_id'],
		},
		output: { $ref: 'DataAPICreateResponse' },
	}),
	'dataApi.deleteProjectBranchDataAPI': () => ({
		id: 'dataApi.deleteProjectBranchDataAPI',
		method: 'DELETE',
		path: '/projects/{project_id}/branches/{branch_id}/data-api/{database_name}',
		request: 'none',
		fields: [
			['project_id', 'path', 'project_id'],
			['branch_id', 'path', 'branch_id'],
			['database_name', 'path', 'database_name'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				branch_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon branch ID',
				},
				database_name: { type: 'string', description: 'The database name' },
			},
			required: ['branch_id', 'database_name', 'project_id'],
		},
		output: { $ref: 'EmptyResponse' },
	}),
	'dataApi.getProjectBranchDataAPI': () => ({
		id: 'dataApi.getProjectBranchDataAPI',
		method: 'GET',
		path: '/projects/{project_id}/branches/{branch_id}/data-api/{database_name}',
		request: 'none',
		fields: [
			['project_id', 'path', 'project_id'],
			['branch_id', 'path', 'branch_id'],
			['database_name', 'path', 'database_name'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				branch_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon branch ID',
				},
				database_name: { type: 'string', description: 'The database name' },
			},
			required: ['branch_id', 'database_name', 'project_id'],
		},
		output: { $ref: 'DataAPIReponse' },
	}),
	'dataApi.updateProjectBranchDataAPI': () => ({
		id: 'dataApi.updateProjectBranchDataAPI',
		method: 'PATCH',
		path: '/projects/{project_id}/branches/{branch_id}/data-api/{database_name}',
		request: 'json',
		fields: [
			['project_id', 'path', 'project_id'],
			['branch_id', 'path', 'branch_id'],
			['database_name', 'path', 'database_name'],
			['settings', 'body', 'settings'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				branch_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon branch ID',
				},
				database_name: { type: 'string', description: 'The database name' },
				settings: {
					description: 'Configuration settings for the Neon Data API.',
					$ref: 'DataAPISettings',
				},
			},
			required: ['branch_id', 'database_name', 'project_id'],
		},
		output: { $ref: 'EmptyResponse' },
	}),
	'databases.createProjectBranchDatabase': () => ({
		id: 'databases.createProjectBranchDatabase',
		method: 'POST',
		path: '/projects/{project_id}/branches/{branch_id}/databases',
		request: 'json',
		fields: [
			['project_id', 'path', 'project_id'],
			['branch_id', 'path', 'branch_id'],
			['database', 'body', 'database'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				branch_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The branch ID',
				},
				database: {
					description: 'Configuration for the new Postgres database.',
					required: ['name', 'owner_name'],
					type: 'object',
					properties: {
						name: {
							description: 'Name of the database to create.',
							type: 'string',
						},
						owner_name: {
							description: 'The name of the role that owns the database',
							type: 'string',
						},
					},
				},
			},
			required: ['branch_id', 'database', 'project_id'],
		},
		output: { $ref: 'DatabaseOperations' },
	}),
	'databases.deleteProjectBranchDatabase': () => ({
		id: 'databases.deleteProjectBranchDatabase',
		method: 'DELETE',
		path: '/projects/{project_id}/branches/{branch_id}/databases/{database_name}',
		request: 'none',
		fields: [
			['project_id', 'path', 'project_id'],
			['branch_id', 'path', 'branch_id'],
			['database_name', 'path', 'database_name'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				branch_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The branch ID',
				},
				database_name: { type: 'string', description: 'The database name' },
			},
			required: ['branch_id', 'database_name', 'project_id'],
		},
		output: {
			anyOf: [
				{ $ref: 'DatabaseOperations' },
				{ type: 'object', description: 'No content.' },
			],
		},
	}),
	'databases.getProjectBranchDatabase': () => ({
		id: 'databases.getProjectBranchDatabase',
		method: 'GET',
		path: '/projects/{project_id}/branches/{branch_id}/databases/{database_name}',
		request: 'none',
		fields: [
			['project_id', 'path', 'project_id'],
			['branch_id', 'path', 'branch_id'],
			['database_name', 'path', 'database_name'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				branch_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The branch ID',
				},
				database_name: { type: 'string', description: 'The database name' },
			},
			required: ['branch_id', 'database_name', 'project_id'],
		},
		output: { $ref: 'DatabaseResponse' },
	}),
	'databases.listProjectBranchDatabases': () => ({
		id: 'databases.listProjectBranchDatabases',
		method: 'GET',
		path: '/projects/{project_id}/branches/{branch_id}/databases',
		request: 'none',
		fields: [
			['project_id', 'path', 'project_id'],
			['branch_id', 'path', 'branch_id'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				branch_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The branch ID',
				},
			},
			required: ['branch_id', 'project_id'],
		},
		output: { $ref: 'DatabasesResponse' },
	}),
	'databases.updateProjectBranchDatabase': () => ({
		id: 'databases.updateProjectBranchDatabase',
		method: 'PATCH',
		path: '/projects/{project_id}/branches/{branch_id}/databases/{database_name}',
		request: 'json',
		fields: [
			['project_id', 'path', 'project_id'],
			['branch_id', 'path', 'branch_id'],
			['database_name', 'path', 'database_name'],
			['database', 'body', 'database'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				branch_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The branch ID',
				},
				database_name: { type: 'string', description: 'The database name' },
				database: {
					description: 'Properties to update on the database.',
					type: 'object',
					properties: {
						name: {
							description: 'Name of the database to update.',
							type: 'string',
						},
						owner_name: {
							description: 'The name of the role that owns the database',
							type: 'string',
						},
					},
				},
			},
			required: ['branch_id', 'database', 'database_name', 'project_id'],
		},
		output: { $ref: 'DatabaseOperations' },
	}),
	'functions.createProjectBranchFunctionDeployment': () => ({
		id: 'functions.createProjectBranchFunctionDeployment',
		method: 'POST',
		path: '/projects/{project_id}/branches/{branch_id}/functions/{slug}/deployments',
		request: 'multipart',
		fields: [
			['project_id', 'path', 'project_id'],
			['branch_id', 'path', 'branch_id'],
			['slug', 'path', 'slug'],
			['zip', 'form', 'zip'],
			['runtime', 'form', 'runtime'],
			['environment', 'form', 'environment'],
			['config', 'form', 'config'],
			['concurrency', 'form', 'concurrency'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				branch_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon branch ID',
				},
				slug: {
					pattern: '^[a-z0-9]{1,20}$',
					type: 'string',
					description: 'The function slug',
				},
				zip: {
					format: 'binary',
					description:
						"Optional ZIP archive of the function source code. Omit to reuse the latest successful deployment's bundle (a config-only change). Required for the first deployment of a function. The file: a public URL, {url, filename?, contentType?}, or {base64, filename?, contentType?}.",
				},
				runtime: {
					description:
						"The function's runtime. Without it, a new function runs on `nodejs24` and an existing one keeps its runtime; a function's runtime never changes, so naming a different one is refused. `python314` runs a Python ASGI app from a bundle the Neon CLI builds. It is available only to accounts it is enabled for; others get HTTP 403 with code `function_runtime_unavailable`.",
					enum: ['nodejs24', 'python314'],
					type: 'string',
				},
				environment: {
					description:
						'Optional JSON object (a string-to-string map) patching the deployment\'s SECRET variables, e.g. {"KEY":"VALUE"}: a non-empty value upserts, an empty string deletes, and names absent from the patch are inherited from the latest successful deployment. Carried as a JSON-encoded string because multipart form data does not support typed object parts.',
					type: 'string',
				},
				config: {
					description:
						"Optional JSON object (a string-to-string map) patching the deployment's CONFIG variables, with the same patch semantics as `environment`. Config values are encrypted at rest but ARE returned by the API (the `config` map), so use it only for values that may be read back. Setting a value for a name that is currently a secret is rejected (409, `secret_reclassified`): a secret never becomes readable. Delete the secret first, then set the config variable in a later deployment.",
					type: 'string',
				},
				concurrency: {
					format: 'int32',
					description:
						"Maximum number of WebSocket connections one instance of the function holds at the same time. A WebSocket stays on the instance that accepted it until it closes, so this bounds how many sessions share one instance's CPU, memory and failures. HTTP requests do not count toward it; Neon sets HTTP concurrency per instance. If you omit it, Neon keeps the value you last set on a successful deployment, or applies its default.",
					minimum: 1,
					maximum: 1000,
					type: 'integer',
				},
			},
			required: ['branch_id', 'project_id', 'slug'],
		},
		output: { $ref: 'NeonFunctionDeploymentResponse' },
	}),
	'functions.deleteProjectBranchFunction': () => ({
		id: 'functions.deleteProjectBranchFunction',
		method: 'DELETE',
		path: '/projects/{project_id}/branches/{branch_id}/functions/{slug}',
		request: 'none',
		fields: [
			['project_id', 'path', 'project_id'],
			['branch_id', 'path', 'branch_id'],
			['slug', 'path', 'slug'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				branch_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon branch ID',
				},
				slug: {
					pattern: '^[a-z0-9]{1,20}$',
					type: 'string',
					description: 'The function slug',
				},
			},
			required: ['branch_id', 'project_id', 'slug'],
		},
		output: { type: 'object', description: 'No content.' },
	}),
	'functions.getProjectBranchFunction': () => ({
		id: 'functions.getProjectBranchFunction',
		method: 'GET',
		path: '/projects/{project_id}/branches/{branch_id}/functions/{slug}',
		request: 'none',
		fields: [
			['project_id', 'path', 'project_id'],
			['branch_id', 'path', 'branch_id'],
			['slug', 'path', 'slug'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				branch_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon branch ID',
				},
				slug: {
					pattern: '^[a-z0-9]{1,20}$',
					type: 'string',
					description: 'The function slug',
				},
			},
			required: ['branch_id', 'project_id', 'slug'],
		},
		output: { $ref: 'NeonFunctionResponse' },
	}),
	'functions.listProjectBranchFunctions': () => ({
		id: 'functions.listProjectBranchFunctions',
		method: 'GET',
		path: '/projects/{project_id}/branches/{branch_id}/functions',
		request: 'none',
		fields: [
			['project_id', 'path', 'project_id'],
			['branch_id', 'path', 'branch_id'],
			['cursor', 'query', 'cursor'],
			['limit', 'query', 'limit'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				branch_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon branch ID',
				},
				cursor: {
					type: 'string',
					description:
						'A cursor to use in pagination. A cursor defines your place in the data list. Include `response.pagination.next` in subsequent API calls to fetch next page of the list.',
				},
				limit: {
					minimum: 1,
					maximum: 1000,
					type: 'integer',
					description:
						'Specify a value from 1 to 1000 to limit number of functions in the response',
				},
			},
			required: ['branch_id', 'project_id'],
		},
		output: {
			allOf: [
				{ $ref: 'NeonFunctionsListResponse' },
				{ $ref: 'CursorPaginationResponse' },
			],
		},
	}),
	'functions.updateProjectBranchFunction': () => ({
		id: 'functions.updateProjectBranchFunction',
		method: 'PATCH',
		path: '/projects/{project_id}/branches/{branch_id}/functions/{slug}',
		request: 'json',
		fields: [
			['project_id', 'path', 'project_id'],
			['branch_id', 'path', 'branch_id'],
			['slug', 'path', 'slug'],
			['name', 'body', 'name'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				branch_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon branch ID',
				},
				slug: {
					pattern: '^[a-z0-9]{1,20}$',
					type: 'string',
					description: 'The function slug',
				},
				name: {
					nullable: true,
					description:
						"New display name for the function. `null` clears the display name; the function's `name` then falls back to its slug. Leading and trailing whitespace is trimmed; a whitespace-only name is rejected.",
					minLength: 1,
					maxLength: 256,
					type: 'string',
				},
			},
			required: ['branch_id', 'name', 'project_id', 'slug'],
		},
		output: { $ref: 'NeonFunctionResponse' },
	}),
	'logs.listProjectBranchLogFieldValues': () => ({
		id: 'logs.listProjectBranchLogFieldValues',
		method: 'GET',
		path: '/projects/{project_id}/branches/{branch_id}/logs/fields/{field_name}/values',
		request: 'none',
		fields: [
			['project_id', 'path', 'project_id'],
			['branch_id', 'path', 'branch_id'],
			['field_name', 'path', 'field_name'],
			['since', 'query', 'since'],
			['start_time', 'query', 'start_time'],
			['end_time', 'query', 'end_time'],
			['source', 'query', 'source'],
			['limit', 'query', 'limit'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				branch_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon branch ID',
				},
				field_name: {
					minLength: 1,
					type: 'string',
					description:
						'The log field whose distinct values should be returned. Must be one of the names returned by the log fields endpoint.',
				},
				since: {
					$ref: 'ProjectBranchLogDuration',
					description:
						'Length of the lookup window, ending at `end_time` or at the current time when `end_time` is omitted. Mutually exclusive with `start_time`. Defaults to six hours.',
				},
				start_time: {
					format: 'date-time',
					type: 'string',
					description:
						'Inclusive beginning of the lookup window. Mutually exclusive with `since`.',
				},
				end_time: {
					format: 'date-time',
					type: 'string',
					description:
						'Exclusive end of the lookup window. Defaults to the current time.',
				},
				source: {
					$ref: 'ProjectBranchLogSource',
					description:
						'Only consider records emitted by this Neon service. `neon_auth` returns a 404 `telemetry_not_enabled` response when Neon Auth logs are not enabled for this project. `ai_gateway` returns a 404 `telemetry_not_enabled` response when AI Gateway logs are not enabled for this project.',
				},
				limit: {
					minimum: 1,
					maximum: 1000,
					type: 'integer',
					description:
						"Maximum number of distinct values to return. The response sets `is_truncated` when this bound, or the server's own scan cap, cut the list short.",
				},
			},
			required: ['branch_id', 'field_name', 'project_id'],
		},
		output: { $ref: 'ProjectBranchLogFieldValuesResponse' },
	}),
	'logs.listProjectBranchLogFields': () => ({
		id: 'logs.listProjectBranchLogFields',
		method: 'GET',
		path: '/projects/{project_id}/branches/{branch_id}/logs/fields',
		request: 'none',
		fields: [
			['project_id', 'path', 'project_id'],
			['branch_id', 'path', 'branch_id'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				branch_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon branch ID',
				},
			},
			required: ['branch_id', 'project_id'],
		},
		output: { $ref: 'ProjectBranchLogFieldsResponse' },
	}),
	'logs.queryProjectBranchLogs': () => ({
		id: 'logs.queryProjectBranchLogs',
		method: 'POST',
		path: '/projects/{project_id}/branches/{branch_id}/logs/query',
		request: 'json',
		fields: [
			['project_id', 'path', 'project_id'],
			['branch_id', 'path', 'branch_id'],
			['since', 'body', 'since'],
			['start_time', 'body', 'start_time'],
			['end_time', 'body', 'end_time'],
			['limit', 'body', 'limit'],
			['cursor', 'body', 'cursor'],
			['sort_order', 'body', 'sort_order'],
			['source', 'body', 'source'],
			['service_name', 'body', 'service_name'],
			['scope_name', 'body', 'scope_name'],
			['minimum_severity', 'body', 'minimum_severity'],
			['severity_text', 'body', 'severity_text'],
			['body_contains', 'body', 'body_contains'],
			['trace_id', 'body', 'trace_id'],
			['logql', 'body', 'logql'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				branch_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon branch ID',
				},
				since: {
					description:
						'Length of the query window, ending at `end_time` or at the current time when `end_time` is omitted. Mutually exclusive with `start_time`. Prefer this over computing absolute bounds when the caller only means "the last hour".',
					allOf: [{ $ref: 'ProjectBranchLogDuration' }],
				},
				start_time: {
					format: 'date-time',
					description:
						'Inclusive beginning of the query window. Mutually exclusive with `since`. Defaults to one hour before `end_time`, or one hour before the current time when both bounds are omitted.',
					type: 'string',
				},
				end_time: {
					format: 'date-time',
					description:
						'Exclusive end of the query window. Defaults to the current time.',
					type: 'string',
				},
				limit: {
					description:
						'Requested maximum number of log records per page. A complete timestamp group can cause a response to exceed this value, up to a maximum of 2,000 records.',
					minimum: 1,
					maximum: 1000,
					type: 'integer',
				},
				cursor: {
					description:
						'Opaque pagination cursor returned as `next_cursor` by a previous call. Resume the query after the last record of the previous page, repeating the time range and every filter unchanged.',
					type: 'string',
				},
				sort_order: {
					description:
						'Order matching records by timestamp. `desc`, the default, returns the newest records first.',
					enum: ['asc', 'desc'],
					type: 'string',
				},
				source: { $ref: 'ProjectBranchLogSource' },
				service_name: {
					description:
						'Match the OpenTelemetry `service.name` resource attribute exactly.',
					minLength: 1,
					type: 'string',
				},
				scope_name: {
					description:
						'Match the OpenTelemetry instrumentation scope name exactly.',
					minLength: 1,
					type: 'string',
				},
				minimum_severity: { $ref: 'ProjectBranchLogSeverity' },
				severity_text: {
					description: 'Match the OpenTelemetry severity text exactly.',
					minLength: 1,
					type: 'string',
				},
				body_contains: {
					description:
						'Match records whose rendered `message` contains this case-sensitive substring. Records with a structured body are matched against their JSON rendering, so the substring meets JSON syntax rather than prose: a bare key name such as `operation` matches every record carrying that key, and `http_status: 200` matches none, because the rendering contains `"http_status":200` with no space.',
					minLength: 1,
					type: 'string',
				},
				trace_id: {
					description:
						'Match records associated with this OpenTelemetry trace ID. W3C Trace Context defines a trace ID as 32 lowercase hex digits, and that is what is stored, so an uppercase value is rejected rather than silently matching nothing.',
					pattern: '^[0-9a-f]{32}$',
					type: 'string',
				},
				logql: {
					description:
						'Escape hatch for selections the structured filters cannot express: a raw LogQL expression, evaluated against this branch\'s log stream. Supported forms include one stream selector with `=`, `!=`, `=~`, and `!~` matchers, followed by optional line filters using `|=`, `!=`, `|~`, and `!~`. Matcher and filter values must be quoted strings. For example, `{service_name="postgres"} |= "ERROR"` selects matching log lines containing `ERROR`.',
					minLength: 1,
					type: 'string',
				},
			},
			required: ['branch_id', 'project_id'],
		},
		output: { $ref: 'ProjectBranchLogsQueryResponse' },
	}),
	'logs.updateNeonAuthLogsExport': () => ({
		id: 'logs.updateNeonAuthLogsExport',
		method: 'PATCH',
		path: '/projects/{project_id}/branches/{branch_id}/auth/logs_export',
		request: 'json',
		fields: [
			['project_id', 'path', 'project_id'],
			['branch_id', 'path', 'branch_id'],
			['enabled', 'body', 'enabled'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				branch_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon branch ID',
				},
				enabled: {
					description:
						'Whether Neon Auth events are exported to Neon Platform logs.',
					type: 'boolean',
				},
			},
			required: ['branch_id', 'enabled', 'project_id'],
		},
		output: { $ref: 'NeonAuthLogsExportConfig' },
	}),
	'organizations.createOrgApiKey': () => ({
		id: 'organizations.createOrgApiKey',
		method: 'POST',
		path: '/organizations/{org_id}/api_keys',
		request: 'json',
		fields: [
			['org_id', 'path', 'org_id'],
			['key_name', 'body', 'key_name'],
			['project_id', 'body', 'project_id'],
		],
		input: {
			type: 'object',
			properties: {
				org_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon organization ID',
				},
				key_name: {
					description:
						'A user-specified API key name. This value is required when creating an API key.',
					maxLength: 64,
					type: 'string',
				},
				project_id: {
					description: 'If set, the API key can access only this project',
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
				},
			},
			required: ['key_name', 'org_id'],
		},
		output: { $ref: 'OrgApiKeyCreateResponse' },
	}),
	'organizations.createOrganizationInvitations': () => ({
		id: 'organizations.createOrganizationInvitations',
		method: 'POST',
		path: '/organizations/{org_id}/invitations',
		request: 'json',
		fields: [
			['org_id', 'path', 'org_id'],
			['invitations', 'body', 'invitations'],
		],
		input: {
			type: 'object',
			properties: {
				org_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon organization ID',
				},
				invitations: {
					description: 'Invitations to create for the organization.',
					type: 'array',
					items: { $ref: 'OrganizationInviteCreateRequest' },
				},
			},
			required: ['invitations', 'org_id'],
		},
		output: { $ref: 'OrganizationInvitationsResponse' },
	}),
	'organizations.deleteOrganizationSpendingLimit': () => ({
		id: 'organizations.deleteOrganizationSpendingLimit',
		method: 'DELETE',
		path: '/organizations/{org_id}/billing/spending_limit',
		request: 'none',
		fields: [['org_id', 'path', 'org_id']],
		input: {
			type: 'object',
			properties: {
				org_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon organization ID',
				},
			},
			required: ['org_id'],
		},
		output: { $ref: 'EmptyResponse' },
	}),
	'organizations.disableOrganizationSpendingLimit': () => ({
		id: 'organizations.disableOrganizationSpendingLimit',
		method: 'POST',
		path: '/organizations/{org_id}/billing/spending_limit/disable',
		request: 'none',
		fields: [['org_id', 'path', 'org_id']],
		input: {
			type: 'object',
			properties: {
				org_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon organization ID',
				},
			},
			required: ['org_id'],
		},
		output: { $ref: 'SpendingLimitResponse' },
	}),
	'organizations.getOrganization': () => ({
		id: 'organizations.getOrganization',
		method: 'GET',
		path: '/organizations/{org_id}',
		request: 'none',
		fields: [['org_id', 'path', 'org_id']],
		input: {
			type: 'object',
			properties: {
				org_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon organization ID',
				},
			},
			required: ['org_id'],
		},
		output: { $ref: 'Organization' },
	}),
	'organizations.getOrganizationInvitations': () => ({
		id: 'organizations.getOrganizationInvitations',
		method: 'GET',
		path: '/organizations/{org_id}/invitations',
		request: 'none',
		fields: [['org_id', 'path', 'org_id']],
		input: {
			type: 'object',
			properties: {
				org_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon organization ID',
				},
			},
			required: ['org_id'],
		},
		output: { $ref: 'OrganizationInvitationsResponse' },
	}),
	'organizations.getOrganizationMember': () => ({
		id: 'organizations.getOrganizationMember',
		method: 'GET',
		path: '/organizations/{org_id}/members/{member_id}',
		request: 'none',
		fields: [
			['org_id', 'path', 'org_id'],
			['member_id', 'path', 'member_id'],
		],
		input: {
			type: 'object',
			properties: {
				org_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon organization ID',
				},
				member_id: {
					format: 'uuid',
					type: 'string',
					description: 'The Neon organization member ID',
				},
			},
			required: ['member_id', 'org_id'],
		},
		output: { $ref: 'Member' },
	}),
	'organizations.getOrganizationMembers': () => ({
		id: 'organizations.getOrganizationMembers',
		method: 'GET',
		path: '/organizations/{org_id}/members',
		request: 'none',
		fields: [
			['org_id', 'path', 'org_id'],
			['sort_by', 'query', 'sort_by'],
			['cursor', 'query', 'cursor'],
			['sort_order', 'query', 'sort_order'],
			['limit', 'query', 'limit'],
		],
		input: {
			type: 'object',
			properties: {
				org_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon organization ID',
				},
				sort_by: {
					enum: ['email', 'role', 'joined_at'],
					type: 'string',
					description:
						'Sort the members by the specified field. Defaults to `joined_at`.',
				},
				cursor: {
					type: 'string',
					description:
						'A cursor to use in pagination. A cursor defines your place in the data list. Include `response.pagination.next` in subsequent API calls to fetch next page of the list.',
				},
				sort_order: {
					enum: ['asc', 'desc'],
					type: 'string',
					description: 'Defines the sorting order of entities.',
				},
				limit: {
					minimum: 1,
					maximum: 500,
					type: 'integer',
					description:
						'The maximum number of members to return in the response',
				},
			},
			required: ['org_id'],
		},
		output: {
			allOf: [
				{ $ref: 'OrganizationMembersResponse' },
				{ $ref: 'CursorPaginationResponse' },
			],
		},
	}),
	'organizations.getOrganizationSpendingLimit': () => ({
		id: 'organizations.getOrganizationSpendingLimit',
		method: 'GET',
		path: '/organizations/{org_id}/billing/spending_limit',
		request: 'none',
		fields: [['org_id', 'path', 'org_id']],
		input: {
			type: 'object',
			properties: {
				org_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon organization ID',
				},
			},
			required: ['org_id'],
		},
		output: { $ref: 'SpendingLimitResponse' },
	}),
	'organizations.listOrgApiKeys': () => ({
		id: 'organizations.listOrgApiKeys',
		method: 'GET',
		path: '/organizations/{org_id}/api_keys',
		request: 'none',
		fields: [['org_id', 'path', 'org_id']],
		input: {
			type: 'object',
			properties: {
				org_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon organization ID',
				},
			},
			required: ['org_id'],
		},
		output: { type: 'array', items: { $ref: 'OrgApiKeysListResponseItem' } },
	}),
	'organizations.removeOrganizationMember': () => ({
		id: 'organizations.removeOrganizationMember',
		method: 'DELETE',
		path: '/organizations/{org_id}/members/{member_id}',
		request: 'none',
		fields: [
			['org_id', 'path', 'org_id'],
			['member_id', 'path', 'member_id'],
		],
		input: {
			type: 'object',
			properties: {
				org_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon organization ID',
				},
				member_id: {
					format: 'uuid',
					type: 'string',
					description: 'The Neon organization member ID',
				},
			},
			required: ['member_id', 'org_id'],
		},
		output: { $ref: 'EmptyResponse' },
	}),
	'organizations.revokeOrgApiKey': () => ({
		id: 'organizations.revokeOrgApiKey',
		method: 'DELETE',
		path: '/organizations/{org_id}/api_keys/{key_id}',
		request: 'none',
		fields: [
			['org_id', 'path', 'org_id'],
			['key_id', 'path', 'key_id'],
		],
		input: {
			type: 'object',
			properties: {
				org_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon organization ID',
				},
				key_id: {
					format: 'int64',
					type: 'integer',
					description: 'The API key ID',
				},
			},
			required: ['key_id', 'org_id'],
		},
		output: { $ref: 'OrgApiKeyRevokeResponse' },
	}),
	'organizations.setOrganizationSpendingLimit': () => ({
		id: 'organizations.setOrganizationSpendingLimit',
		method: 'PUT',
		path: '/organizations/{org_id}/billing/spending_limit',
		request: 'json',
		fields: [
			['org_id', 'path', 'org_id'],
			['spending_limit_cents', 'body', 'spending_limit_cents'],
			['spending_limit_enabled', 'body', 'spending_limit_enabled'],
		],
		input: {
			type: 'object',
			properties: {
				org_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon organization ID',
				},
				spending_limit_cents: {
					format: 'int64',
					description:
						'Monthly spending limit in cents. Must be positive. To remove a previously configured limit, send a DELETE request to the spending_limit endpoint — `0` and `null` are rejected here. Notifications fire at 80% and 100%. New limits default to suspension when service suspension is available for the organization. Amount-only updates to existing limits preserve the current enforcement setting.',
					minimum: 1,
					type: 'integer',
				},
				spending_limit_enabled: {
					description:
						'Suspend eligible services when observed current-invoice usage reaches this amount. Omission defaults to true for new limits when service suspension is available, and preserves the saved setting for existing limits. False disables suspension while retaining spending notifications. Monitoring can lag usage by 1-2 hours and storage charges continue.',
					type: 'boolean',
				},
			},
			required: ['org_id', 'spending_limit_cents'],
		},
		output: { $ref: 'SpendingLimitResponse' },
	}),
	'organizations.transferProjectsFromOrgToOrg': () => ({
		id: 'organizations.transferProjectsFromOrgToOrg',
		method: 'POST',
		path: '/organizations/{source_org_id}/projects/transfer',
		request: 'json',
		fields: [
			['source_org_id', 'path', 'source_org_id'],
			['destination_org_id', 'body', 'destination_org_id'],
			['project_ids', 'body', 'project_ids'],
		],
		input: {
			type: 'object',
			properties: {
				source_org_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description:
						'The Neon organization ID (source org, which currently owns the project)',
				},
				destination_org_id: {
					description: 'The destination organization identifier',
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
				},
				project_ids: {
					description:
						'The list of projects ids to transfer. Maximum of 400 project ids',
					minItems: 1,
					maxItems: 400,
					type: 'array',
					items: { pattern: '^[a-z0-9-]{1,60}$', type: 'string' },
				},
			},
			required: ['destination_org_id', 'project_ids', 'source_org_id'],
		},
		output: { $ref: 'EmptyResponse' },
	}),
	'organizations.transferProjectsFromUserToOrg': () => ({
		id: 'organizations.transferProjectsFromUserToOrg',
		method: 'POST',
		path: '/users/me/projects/transfer',
		request: 'json',
		fields: [
			['destination_org_id', 'body', 'destination_org_id'],
			['project_ids', 'body', 'project_ids'],
		],
		input: {
			type: 'object',
			properties: {
				destination_org_id: {
					description: 'The destination organization identifier',
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
				},
				project_ids: {
					description:
						'The list of projects ids to transfer. Maximum of 400 project ids',
					minItems: 1,
					maxItems: 400,
					type: 'array',
					items: { pattern: '^[a-z0-9-]{1,60}$', type: 'string' },
				},
			},
			required: ['destination_org_id', 'project_ids'],
		},
		output: { $ref: 'EmptyResponse' },
	}),
	'organizations.updateOrganizationMember': () => ({
		id: 'organizations.updateOrganizationMember',
		method: 'PATCH',
		path: '/organizations/{org_id}/members/{member_id}',
		request: 'json',
		fields: [
			['org_id', 'path', 'org_id'],
			['member_id', 'path', 'member_id'],
			['role', 'body', 'role'],
		],
		input: {
			type: 'object',
			properties: {
				org_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon organization ID',
				},
				member_id: {
					format: 'uuid',
					type: 'string',
					description: 'The Neon organization member ID',
				},
				role: { $ref: 'MemberRole' },
			},
			required: ['member_id', 'org_id', 'role'],
		},
		output: { $ref: 'Member' },
	}),
	'projects.acceptProjectTransferRequest': () => ({
		id: 'projects.acceptProjectTransferRequest',
		method: 'PUT',
		path: '/projects/{project_id}/transfer_requests/{request_id}',
		request: 'json',
		fields: [
			['project_id', 'path', 'project_id'],
			['request_id', 'path', 'request_id'],
			['org_id', 'body', 'org_id'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				request_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project transfer request ID',
				},
				org_id: {
					description:
						'The Neon organization ID to transfer the project to. If not provided, the project will be transferred to the current user or organization account.',
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
				},
			},
			required: ['project_id', 'request_id'],
		},
		output: { type: 'object', description: 'No content.' },
	}),
	'projects.addProjectJWKS': () => ({
		id: 'projects.addProjectJWKS',
		method: 'POST',
		path: '/projects/{project_id}/jwks',
		request: 'json',
		fields: [
			['project_id', 'path', 'project_id'],
			['jwks_url', 'body', 'jwks_url'],
			['provider_name', 'body', 'provider_name'],
			['branch_id', 'body', 'branch_id'],
			['jwt_audience', 'body', 'jwt_audience'],
			['skip_role_creation', 'body', 'skip_role_creation'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				jwks_url: {
					description:
						"URL of the provider's JWKS endpoint used to verify JWTs.",
					type: 'string',
				},
				provider_name: {
					description:
						'The name of the authentication provider (e.g., Clerk, Stytch, Auth0)',
					type: 'string',
				},
				branch_id: {
					description:
						'The Neon branch ID. Returned as `id` from `GET /projects/{project_id}/branches`.',
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
				},
				jwt_audience: {
					description:
						'Expected `aud` claim in incoming JWTs. When set, tokens with a different audience are rejected; tokens with no audience are still accepted. Omit to skip audience validation.',
					type: 'string',
				},
				skip_role_creation: {
					description:
						'Deprecated. Only used with Neon RLS. If true, role creation is skipped.',
					type: 'boolean',
				},
			},
			required: ['jwks_url', 'project_id', 'provider_name'],
		},
		output: { $ref: 'JWKSCreationOperation' },
	}),
	'projects.countProjects': () => ({
		id: 'projects.countProjects',
		method: 'GET',
		path: '/projects/count',
		request: 'none',
		fields: [['org_id', 'query', 'org_id']],
		input: {
			type: 'object',
			properties: {
				org_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'Count projects in the organization with this `org_id`.',
				},
			},
			required: [],
		},
		output: { $ref: 'ProjectsCountResponse' },
	}),
	'projects.createProject': () => ({
		id: 'projects.createProject',
		method: 'POST',
		path: '/projects',
		request: 'json',
		fields: [['project', 'body', 'project']],
		input: {
			type: 'object',
			properties: {
				project: {
					description:
						'Configuration for the new project, including name, region, and Postgres compute and storage settings.',
					type: 'object',
					properties: {
						settings: {
							description: 'Project-level settings applied at creation.',
							$ref: 'ProjectSettingsData',
						},
						name: {
							description:
								'The project name. If not specified, the name will be identical to the generated project ID',
							minLength: 1,
							maxLength: 256,
							type: 'string',
						},
						realtime: {
							description:
								'Enable Realtime for the default branch with these options.',
							$ref: 'RealtimeOptions',
						},
						branch: {
							description:
								'Configuration for the initial branch created with the project.',
							type: 'object',
							properties: {
								name: {
									description:
										'The default branch name. If not specified, the default branch name, `main`, will be used.',
									minLength: 1,
									maxLength: 256,
									type: 'string',
								},
								role_name: {
									description:
										'The role name. If not specified, the default role name, `{database_name}_owner`, will be used.',
									type: 'string',
								},
								database_name: {
									description:
										'The database name. If not specified, the default database name, `neondb`, will be used.',
									type: 'string',
								},
								annotations: {
									description:
										'Arbitrary key-value metadata to attach to the branch.',
									$ref: 'AnnotationValueData',
								},
							},
						},
						autoscaling_limit_min_cu: {
							description:
								'Deprecated. Use `default_endpoint_settings.autoscaling_limit_min_cu` instead. The minimum number of Compute Units. The minimum value is `0.25`. See [Compute size and Autoscaling configuration](https://neon.com/docs/manage/endpoints#compute-size-and-autoscaling-configuration) for more information.',
							$ref: 'ComputeUnit',
						},
						autoscaling_limit_max_cu: {
							description:
								'Deprecated. Use `default_endpoint_settings.autoscaling_limit_max_cu` instead. The maximum number of Compute Units. See [Compute size and Autoscaling configuration](https://neon.com/docs/manage/endpoints#compute-size-and-autoscaling-configuration) for more information.',
							$ref: 'ComputeUnit',
						},
						provisioner: {
							description:
								'Compute provisioner. `k8s-neonvm` (default) supports Autoscaling; `k8s-pod` is fixed-size compute. Also `docker` and `serverless-platform`.',
							$ref: 'Provisioner',
						},
						region_id: {
							description:
								'The region identifier. Refer to our [Regions](https://neon.com/docs/introduction/regions) documentation for supported regions. Values are specified in this format: `aws-us-east-1`',
							type: 'string',
						},
						default_endpoint_settings: { $ref: 'DefaultEndpointSettings' },
						pg_version: { $ref: 'PgVersion' },
						store_passwords: {
							description:
								'Whether or not passwords are stored for roles in the Neon project. Storing passwords facilitates access to Neon features that require authorization.',
							type: 'boolean',
						},
						history_retention_seconds: {
							format: 'int32',
							description:
								'History window (point-in-time restore range) for all branches, in seconds. `0` disables it. Default 1 day (Free: 6 hours). Maximum depends on plan: Free 6 hours (21600), Launch 7 days (604800), Scale 30 days (2592000).',
							minimum: 0,
							maximum: 2592000,
							type: 'integer',
						},
						org_id: {
							description:
								'ID of the organization that will own the project. If omitted when using an organization API key, it is inferred from the key.',
							pattern: '^[a-z0-9-]{1,60}$',
							type: 'string',
						},
					},
				},
			},
			required: ['project'],
		},
		output: {
			allOf: [
				{ $ref: 'ProjectResponse' },
				{ $ref: 'ConnectionURIsResponse' },
				{ $ref: 'RolesResponse' },
				{ $ref: 'DatabasesResponse' },
				{ $ref: 'OperationsResponse' },
				{ $ref: 'BranchResponse' },
				{ $ref: 'EndpointsResponse' },
			],
		},
	}),
	'projects.createProjectTransferRequest': () => ({
		id: 'projects.createProjectTransferRequest',
		method: 'POST',
		path: '/projects/{project_id}/transfer_requests',
		request: 'json',
		fields: [
			['project_id', 'path', 'project_id'],
			['ttl_seconds', 'body', 'ttl_seconds'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				ttl_seconds: {
					format: 'int64',
					description:
						'Number of seconds the transfer request stays valid before it expires. Defaults to 86400 (24 hours).',
					type: 'integer',
				},
			},
			required: ['project_id'],
		},
		output: { $ref: 'ProjectTransferRequestResponse' },
	}),
	'projects.deleteProject': () => ({
		id: 'projects.deleteProject',
		method: 'DELETE',
		path: '/projects/{project_id}',
		request: 'none',
		fields: [['project_id', 'path', 'project_id']],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
			},
			required: ['project_id'],
		},
		output: { $ref: 'ProjectResponse' },
	}),
	'projects.deleteProjectJWKS': () => ({
		id: 'projects.deleteProjectJWKS',
		method: 'DELETE',
		path: '/projects/{project_id}/jwks/{jwks_id}',
		request: 'none',
		fields: [
			['project_id', 'path', 'project_id'],
			['jwks_id', 'path', 'jwks_id'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				jwks_id: { type: 'string', description: 'The JWKS ID' },
			},
			required: ['jwks_id', 'project_id'],
		},
		output: { $ref: 'JWKS' },
	}),
	'projects.getAvailablePreloadLibraries': () => ({
		id: 'projects.getAvailablePreloadLibraries',
		method: 'GET',
		path: '/projects/{project_id}/available_preload_libraries',
		request: 'none',
		fields: [['project_id', 'path', 'project_id']],
		input: {
			type: 'object',
			properties: {
				project_id: { pattern: '^[a-z0-9-]{1,60}$', type: 'string' },
			},
			required: ['project_id'],
		},
		output: { $ref: 'AvailablePreloadLibraries' },
	}),
	'projects.getConnectionURI': () => ({
		id: 'projects.getConnectionURI',
		method: 'GET',
		path: '/projects/{project_id}/connection_uri',
		request: 'none',
		fields: [
			['project_id', 'path', 'project_id'],
			['branch_id', 'query', 'branch_id'],
			['endpoint_id', 'query', 'endpoint_id'],
			['database_name', 'query', 'database_name'],
			['role_name', 'query', 'role_name'],
			['pooled', 'query', 'pooled'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				branch_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description:
						"The branch ID. Defaults to your project's default `branch_id` if not specified.",
				},
				endpoint_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description:
						'The endpoint ID. Defaults to the read-write `endpoint_id` associated with the `branch_id` if not specified.',
				},
				database_name: { type: 'string', description: 'The database name' },
				role_name: { type: 'string', description: 'The role name' },
				pooled: {
					type: 'boolean',
					description:
						'Adds the `-pooler` option to the connection URI when set to `true`, creating a pooled connection URI.',
				},
			},
			required: ['database_name', 'project_id', 'role_name'],
		},
		output: { $ref: 'ConnectionURIResponse' },
	}),
	'projects.getProject': () => ({
		id: 'projects.getProject',
		method: 'GET',
		path: '/projects/{project_id}',
		request: 'none',
		fields: [['project_id', 'path', 'project_id']],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
			},
			required: ['project_id'],
		},
		output: { $ref: 'ProjectResponse' },
	}),
	'projects.getProjectAdvisorSecurityIssues': () => ({
		id: 'projects.getProjectAdvisorSecurityIssues',
		method: 'GET',
		path: '/projects/{project_id}/advisors',
		request: 'none',
		fields: [
			['project_id', 'path', 'project_id'],
			['branch_id', 'query', 'branch_id'],
			['database_name', 'query', 'database_name'],
			['category', 'query', 'category'],
			['min_severity', 'query', 'min_severity'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'Neon project ID',
				},
				branch_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description:
						"Branch ID to analyze. If not specified, the project's default branch is used.",
				},
				database_name: {
					type: 'string',
					description:
						'Database name to analyze. Required if branch has multiple databases.',
				},
				category: {
					$ref: 'AdvisorCategory',
					description: 'Filter issues by category',
				},
				min_severity: {
					enum: ['INFO', 'WARN', 'ERROR'],
					type: 'string',
					description:
						'Minimum severity level to include. For example, WARN returns WARN and ERROR issues, excluding INFO.',
				},
			},
			required: ['project_id'],
		},
		output: {
			required: ['issues'],
			type: 'object',
			properties: {
				issues: { type: 'array', items: { $ref: 'AdvisorIssue' } },
			},
		},
	}),
	'projects.getProjectJWKS': () => ({
		id: 'projects.getProjectJWKS',
		method: 'GET',
		path: '/projects/{project_id}/jwks',
		request: 'none',
		fields: [['project_id', 'path', 'project_id']],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
			},
			required: ['project_id'],
		},
		output: { $ref: 'ProjectJWKSResponse' },
	}),
	'projects.getProjectOperation': () => ({
		id: 'projects.getProjectOperation',
		method: 'GET',
		path: '/projects/{project_id}/operations/{operation_id}',
		request: 'none',
		fields: [
			['project_id', 'path', 'project_id'],
			['operation_id', 'path', 'operation_id'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				operation_id: {
					format: 'uuid',
					type: 'string',
					description: 'The operation ID',
				},
			},
			required: ['operation_id', 'project_id'],
		},
		output: { $ref: 'OperationResponse' },
	}),
	'projects.grantPermissionToProject': () => ({
		id: 'projects.grantPermissionToProject',
		method: 'POST',
		path: '/projects/{project_id}/permissions',
		request: 'json',
		fields: [
			['project_id', 'path', 'project_id'],
			['email', 'body', 'email'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: { pattern: '^[a-z0-9-]{1,60}$', type: 'string' },
				email: {
					format: 'email',
					description: 'Email address of the user to grant project access to.',
					minLength: 1,
					maxLength: 256,
					type: 'string',
				},
			},
			required: ['email', 'project_id'],
		},
		output: { $ref: 'ProjectPermission' },
	}),
	'projects.listProjectMembers': () => ({
		id: 'projects.listProjectMembers',
		method: 'GET',
		path: '/projects/{project_id}/members',
		request: 'none',
		fields: [
			['project_id', 'path', 'project_id'],
			['cursor', 'query', 'cursor'],
			['limit', 'query', 'limit'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: { pattern: '^[a-z0-9-]{1,60}$', type: 'string' },
				cursor: {
					type: 'string',
					description:
						'A cursor to use in pagination. A cursor defines your place in the data list. Include `response.pagination.next` in subsequent API calls to fetch next page of the list.',
				},
				limit: {
					minimum: 1,
					maximum: 500,
					type: 'integer',
					description:
						'The maximum number of members to return in the response',
				},
			},
			required: ['project_id'],
		},
		output: { $ref: 'ProjectMembers' },
	}),
	'projects.listProjectOperations': () => ({
		id: 'projects.listProjectOperations',
		method: 'GET',
		path: '/projects/{project_id}/operations',
		request: 'none',
		fields: [
			['cursor', 'query', 'cursor'],
			['limit', 'query', 'limit'],
			['project_id', 'path', 'project_id'],
		],
		input: {
			type: 'object',
			properties: {
				cursor: {
					type: 'string',
					description:
						'Specify the cursor value from the previous response to get the next batch of operations',
				},
				limit: {
					minimum: 1,
					maximum: 1000,
					type: 'integer',
					description:
						'Specify a value from 1 to 1000 to limit number of operations in the response',
				},
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
			},
			required: ['project_id'],
		},
		output: {
			allOf: [{ $ref: 'OperationsResponse' }, { $ref: 'PaginationResponse' }],
		},
	}),
	'projects.listProjectPermissions': () => ({
		id: 'projects.listProjectPermissions',
		method: 'GET',
		path: '/projects/{project_id}/permissions',
		request: 'none',
		fields: [['project_id', 'path', 'project_id']],
		input: {
			type: 'object',
			properties: {
				project_id: { pattern: '^[a-z0-9-]{1,60}$', type: 'string' },
			},
			required: ['project_id'],
		},
		output: { $ref: 'ProjectPermissions' },
	}),
	'projects.listProjects': () => ({
		id: 'projects.listProjects',
		method: 'GET',
		path: '/projects',
		request: 'none',
		fields: [
			['cursor', 'query', 'cursor'],
			['limit', 'query', 'limit'],
			['search', 'query', 'search'],
			['org_id', 'query', 'org_id'],
			['timeout', 'query', 'timeout'],
			['recoverable', 'query', 'recoverable'],
		],
		input: {
			type: 'object',
			properties: {
				cursor: {
					type: 'string',
					description:
						'Specify the cursor value from the previous response to retrieve the next batch of projects.',
				},
				limit: {
					minimum: 1,
					maximum: 400,
					type: 'integer',
					description:
						'Specify a value from 1 to 400 to limit number of projects in the response.',
				},
				search: {
					type: 'string',
					description:
						'Search by project `name` or `id`. You can specify partial `name` or `id` values to filter results.',
				},
				org_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'Search for projects by `org_id`.',
				},
				timeout: {
					minimum: 100,
					maximum: 30000,
					type: 'integer',
					description:
						'Specify an explicit timeout in milliseconds to limit response delay. After timing out, the incomplete list of project data fetched so far will be returned. Projects still being fetched when the timeout occurred are listed in the "unavailable" attribute of the response. If not specified, an implicit implementation defined timeout is chosen with the same behaviour as above',
				},
				recoverable: {
					type: 'boolean',
					description: 'Show only deleted projects within the recovery window.',
				},
			},
			required: [],
		},
		output: {
			allOf: [
				{ $ref: 'ProjectsResponse' },
				{ $ref: 'PaginationResponse' },
				{ $ref: 'ProjectsApplicationsMapResponse' },
				{ $ref: 'ProjectsIntegrationsMapResponse' },
			],
		},
	}),
};
