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
import { tryGetStoredKey } from './client';
import {
	stackbyEndpointMeta as generatedEndpointMeta,
	stackbyEndpointSchemas,
	stackbyEndpointsNested,
} from './endpoints/catalog';
import type {
	StackbyEndpointInputs,
	StackbyEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { StackbySchema } from './schema';

export type StackbyPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2'>;
	/** A Stackby personal access token or legacy API key. */
	key?: string;
	hooks?: InternalStackbyPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof stackbyEndpointsNested>;
};

/** One API key per connected account, sent in the `api-key` header. */
export const stackbyAuthConfig = {
	api_key: {},
	oauth_2: {},
} as const satisfies PluginAuthConfig;

export type StackbyContext = CorsairPluginContext<
	typeof StackbySchema,
	StackbyPluginOptions,
	undefined,
	typeof stackbyAuthConfig
>;

export type StackbyKeyBuilderContext = KeyBuilderContext<
	StackbyPluginOptions,
	typeof stackbyAuthConfig
>;

export type StackbyBoundEndpoints = BindEndpoints<
	typeof stackbyEndpointsNested
>;

export type StackbyEndpoints = {
	[Id in keyof StackbyEndpointOutputs]: CorsairEndpoint<
		StackbyContext,
		StackbyEndpointInputs[Id],
		StackbyEndpointOutputs[Id]
	>;
};

export { stackbyEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const stackbyEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof stackbyEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseStackbyPlugin<T extends StackbyPluginOptions> = CorsairPlugin<
	'stackby',
	typeof StackbySchema,
	typeof stackbyEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof stackbyAuthConfig
>;

export type InternalStackbyPlugin = BaseStackbyPlugin<StackbyPluginOptions>;

export type ExternalStackbyPlugin<T extends StackbyPluginOptions> =
	BaseStackbyPlugin<T>;

export function stackby<const T extends StackbyPluginOptions>(
	// Safe: every StackbyPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: StackbyPluginOptions & T = {} as StackbyPluginOptions & T,
): ExternalStackbyPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'stackby',
		schema: StackbySchema,
		options: options,
		hooks: options.hooks,
		endpoints: stackbyEndpointsNested,
		webhooks: {},
		authConfig: stackbyAuthConfig,
		oauthConfig: {
			providerName: 'Stackby',
			authUrl: 'https://stackby.com/oauth/authorize',
			tokenUrl: 'https://stackby.com/oauth/token',
			scopes: [
				'read:rows',
				'write:rows',
				'read:views',
				'read:stacks',
				'files:upload',
			],
			requiresRegisteredRedirect: true,
		},
		endpointMeta: stackbyEndpointMeta,
		endpointSchemas: stackbyEndpointSchemas,
		pluginWebhookMatcher: () => false,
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
		keyBuilder: async (ctx: StackbyKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			if (ctx.authType === 'oauth_2') {
				if (!ctx.keys) throw new AuthMissingError('stackby', 'oauth_2');
				return getOAuthAccessToken(ctx, {
					plugin: 'stackby',
					tokenUrl: 'https://stackby.com/oauth/token',
				});
			}
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			const key =
				storedKey || (ctx.tenantId === 'default' ? options.key : undefined);
			if (!key) throw new AuthMissingError('stackby', 'api_key');
			return key;
		},
	} satisfies InternalStackbyPlugin;
}

export {
	createStackbyOperation,
	getStackbyInputSchema,
	getStackbyOutputSchema,
	STACKBY_OPERATION_IDS,
} from './endpoints';
export type {
	StackbyEndpointInputs,
	StackbyEndpointOutputs,
	StackbyJsonValue,
	StackbyOperationId,
} from './endpoints/types';
export {
	StackbyEndpointInputSchemas,
	StackbyEndpointOutputSchemas,
} from './endpoints/types';
