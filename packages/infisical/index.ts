import type {
	BindEndpoints,
	CorsairErrorHandler,
	CorsairPlugin,
	KeyBuilderContext,
	PickAuth,
	PluginAuthConfig,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { AuthMissingError, getOAuthAccessToken } from 'corsair/core';
import { infisicalOrigin } from './client';
import { endpoints } from './endpoints';
import { infisicalEndpointSchemas } from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { InfisicalSchema } from './schema';

export type InfisicalPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2'>;
	key?: string;
	/** Infisical Cloud or self-hosted origin, including its scheme. Defaults to US Cloud. */
	siteUrl?: string;
	hooks?: InternalInfisicalPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};
export const infisicalAuthConfig = {
	api_key: {},
	oauth_2: {},
} as const satisfies PluginAuthConfig;
export type InfisicalBoundEndpoints = BindEndpoints<typeof endpoints>;
export type ExternalInfisicalPlugin<T extends InfisicalPluginOptions> =
	CorsairPlugin<
		'infisical',
		typeof InfisicalSchema,
		typeof endpoints,
		{},
		T,
		'api_key',
		typeof infisicalAuthConfig
	>;
export type InternalInfisicalPlugin =
	ExternalInfisicalPlugin<InfisicalPluginOptions>;

const endpointMeta = {
	'secrets.list': {
		riskLevel: 'read',
		description:
			'List secrets in an environment and folder. Set viewSecretValue to retrieve plaintext values.',
	},
	'secrets.get': {
		riskLevel: 'read',
		description: 'Retrieve a named secret and optionally a specific version.',
	},
	'secrets.getById': {
		riskLevel: 'read',
		description: 'Retrieve a secret by ID.',
	},
	'secrets.create': {
		riskLevel: 'write',
		description: 'Create a secret or submit it for approval.',
	},
	'secrets.update': {
		riskLevel: 'write',
		description: 'Change a secret or submit the change for approval.',
	},
	'secrets.delete': {
		riskLevel: 'destructive',
		description: 'Delete a named secret or request approval for deletion.',
	},
	'folders.list': {
		riskLevel: 'read',
		description: 'List folders below a path in a project environment.',
	},
	'folders.get': {
		riskLevel: 'read',
		description: 'Get a folder and its environment by folder ID.',
	},
	'folders.create': {
		riskLevel: 'write',
		description: 'Create a folder in an environment.',
	},
	'folders.update': {
		riskLevel: 'write',
		description: 'Rename a folder or update its description.',
	},
	'folders.delete': {
		riskLevel: 'destructive',
		description: 'Delete a folder. Force deletion can remove its contents.',
	},
	'imports.list': {
		riskLevel: 'read',
		description: 'List secret imports attached to a folder.',
	},
	'imports.get': {
		riskLevel: 'read',
		description: 'Get a secret import by ID.',
	},
	'imports.create': {
		riskLevel: 'write',
		description:
			'Import secrets from a source folder into a destination folder.',
	},
	'imports.update': {
		riskLevel: 'write',
		description: 'Change the source or position of a secret import.',
	},
	'imports.delete': {
		riskLevel: 'destructive',
		description: 'Remove a secret import from its destination folder.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof endpoints>;

export function infisical<const T extends InfisicalPluginOptions>(
	incomingOptions: InfisicalPluginOptions & T = {} as InfisicalPluginOptions &
		T,
): ExternalInfisicalPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? ('api_key' as const),
	};
	const origin = infisicalOrigin(options.siteUrl);
	const tokenUrl = origin + '/api/v1/oauth/token';
	const { DEFAULT, ...specificHandlers } = errorHandlers;
	const { DEFAULT: customDefault, ...customHandlers } =
		options.errorHandlers ?? {};
	return {
		id: 'infisical',
		options,
		hooks: options.hooks,
		schema: InfisicalSchema,
		authConfig: infisicalAuthConfig,
		oauthConfig: {
			providerName: 'Infisical',
			authUrl: origin + '/api/v1/oauth/authorize',
			tokenUrl,
			scopes: ['secrets:read'],
			pkce: true,
			requiresRegisteredRedirect: true,
		},
		endpoints,
		endpointSchemas:
			infisicalEndpointSchemas satisfies RequiredPluginEndpointSchemas<
				typeof endpoints
			>,
		endpointMeta,
		webhooks: {},
		pluginWebhookMatcher: () => false,
		errorHandlers: {
			...specificHandlers,
			...customHandlers,
			DEFAULT: customDefault ?? DEFAULT,
		},
		keyBuilder: async (
			ctx: KeyBuilderContext<
				InfisicalPluginOptions,
				typeof infisicalAuthConfig
			>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			if (options.key) return options.key;
			if (ctx.authType === 'oauth_2')
				return getOAuthAccessToken(ctx, { plugin: 'infisical', tokenUrl });
			const token = await ctx.keys.get_api_key();
			if (!token) throw new AuthMissingError('infisical', 'api_key');
			return token;
		},
	} satisfies InternalInfisicalPlugin;
}

export { infisicalEndpointSchemas };
export type {
	InfisicalEndpointInputs,
	InfisicalEndpointOutputs,
} from './endpoints/types';
export {
	InfisicalEndpointInputSchemas,
	InfisicalEndpointOutputSchemas,
} from './endpoints/types';
