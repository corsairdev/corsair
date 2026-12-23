import type {
	BindEndpoints,
	CorsairEndpoint,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	KeyBuilderContext,
	PickAuth,
	PluginAuthConfig,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
} from 'corsair/core';
import { AuthMissingError, getOAuthAccessToken } from 'corsair/core';
import type { PleoEnvironment } from './client';
import { pleoEnvironment, pleoOauthHost, tryGetStoredKey } from './client';
import {
	pleoEndpointMeta as generatedEndpointMeta,
	pleoEndpointSchemas,
	pleoEndpointsNested,
} from './endpoints/catalog';
import type {
	PleoEndpointInputs,
	PleoEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { PleoSchema } from './schema';
import { pleoTenantMatch, pleoWebhookSchemas, pleoWebhooks } from './webhooks';

export type PleoPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2'>;
	/** Pleo Standalone API Key for the account and environment. */
	key?: string;
	/** Choose the environment that issued the API key or OAuth app. */
	environment?: PleoEnvironment;
	/** The signing secret for the default company's subscription. */
	webhookSecret?: string;
	webhookHooks?: InternalPleoPlugin['webhookHooks'];
	hooks?: InternalPleoPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof pleoEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const pleoAuthConfig = {
	api_key: { account: ['environment', 'webhook_company_id'] },
	oauth_2: { account: ['webhook_company_id'] },
} as const satisfies PluginAuthConfig;

export type PleoContext = CorsairPluginContext<
	typeof PleoSchema,
	PleoPluginOptions,
	undefined,
	typeof pleoAuthConfig
>;

export type PleoKeyBuilderContext = KeyBuilderContext<
	PleoPluginOptions,
	typeof pleoAuthConfig
>;

export type PleoBoundEndpoints = BindEndpoints<typeof pleoEndpointsNested>;

export type PleoEndpoints = {
	[Id in keyof PleoEndpointOutputs]: CorsairEndpoint<
		PleoContext,
		PleoEndpointInputs[Id],
		PleoEndpointOutputs[Id]
	>;
};

export { pleoEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const pleoEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof pleoEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BasePleoPlugin<T extends PleoPluginOptions> = CorsairPlugin<
	'pleo',
	typeof PleoSchema,
	typeof pleoEndpointsNested,
	typeof pleoWebhooks,
	T,
	typeof defaultAuthType,
	typeof pleoAuthConfig
>;

export type InternalPleoPlugin = BasePleoPlugin<PleoPluginOptions>;

export type ExternalPleoPlugin<T extends PleoPluginOptions> = BasePleoPlugin<T>;

export function pleo<const T extends PleoPluginOptions>(
	// Safe: every PleoPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: PleoPluginOptions & T = {} as PleoPluginOptions & T,
): ExternalPleoPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	const authHost = pleoOauthHost(pleoEnvironment(options.environment));
	return {
		id: 'pleo',
		schema: PleoSchema,
		options: options,
		hooks: options.hooks,
		endpoints: pleoEndpointsNested,
		webhooks: pleoWebhooks,
		webhookHooks: options.webhookHooks,
		webhookSchemas: pleoWebhookSchemas,
		authConfig: pleoAuthConfig,
		endpointMeta: pleoEndpointMeta,
		endpointSchemas: pleoEndpointSchemas,
		pluginWebhookMatcher: (request) => pleoTenantMatch(request) !== null,
		pluginTenantWebhookMatcher: pleoTenantMatch,
		oauthConfig: {
			providerName: 'Pleo',
			authUrl: `${authHost}/oauth/authorize`,
			tokenUrl: `${authHost}/oauth/token`,
			tokenAuthMethod: 'basic',
			requiresRegisteredRedirect: true,
			pkce: true,
			scopes: [
				'accounting-entries:read',
				'accounts:read',
				'accounts:write',
				'companies:read',
				'company-balance:read',
				'categories:read',
				'categories:write',
				'users:read',
				'users:write',
				'users:delete',
				'export-items:read',
				'export-jobs:read',
				'export-jobs:write',
				'tag-groups:read',
				'tag-groups:write',
				'tax-codes:read',
				'tax-codes:write',
				'team:read',
				'team:write',
				'team:delete',
				'vendors:read',
				'vendors:write',
			],
		},
		errorHandlers: (() => {
			// Core uses the first handler whose matcher accepts the error, and
			// DEFAULT matches everything, so DEFAULT always goes last; otherwise
			// it would shadow a handler a caller adds through options.
			const { DEFAULT: builtInDefault, ...specificDefaults } = errorHandlers;
			const { DEFAULT: callerDefault, ...callerHandlers } =
				options.errorHandlers || {};
			return {
				...callerHandlers,
				...Object.fromEntries(
					Object.entries(specificDefaults).filter(
						([name]) => !Object.hasOwn(callerHandlers, name),
					),
				),
				DEFAULT: callerDefault || builtInDefault,
			};
		})(),
		keyBuilder: async (ctx: PleoKeyBuilderContext, source) => {
			const defaultTenant = (ctx.tenantId ?? 'default') === 'default';
			if (source === 'webhook') {
				const stored = await tryGetStoredKey(() =>
					ctx.keys?.get_webhook_signature?.(),
				);
				return (
					stored || (defaultTenant ? options.webhookSecret : undefined) || ''
				);
			}
			if (ctx.authType === 'oauth_2') {
				if (!ctx.keys) throw new AuthMissingError('pleo', 'oauth_2');
				return getOAuthAccessToken(ctx, {
					plugin: 'pleo',
					tokenUrl: `${authHost}/oauth/token`,
					tokenAuthMethod: 'basic',
				});
			}
			const stored = await tryGetStoredKey(() => ctx.keys?.get_api_key?.());
			const key = stored || (defaultTenant ? options.key : undefined);
			if (!key) throw new AuthMissingError('pleo', 'api_key');
			return key;
		},
	} satisfies InternalPleoPlugin;
}

export {
	createPleoOperation,
	getPleoInputSchema,
	getPleoOutputSchema,
	PLEO_OPERATION_IDS,
} from './endpoints';
export type {
	PleoEndpointInputs,
	PleoEndpointOutputs,
	PleoJsonValue,
	PleoOperationId,
} from './endpoints/types';
export {
	PleoEndpointInputSchemas,
	PleoEndpointOutputSchemas,
} from './endpoints/types';
