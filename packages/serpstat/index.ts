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
import { AuthMissingError } from 'corsair/core';
import { tryGetStoredKey } from './client';
import {
	serpstatEndpointMeta as generatedEndpointMeta,
	serpstatEndpointSchemas,
	serpstatEndpointsNested,
} from './endpoints/catalog';
import type {
	SerpstatEndpointInputs,
	SerpstatEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { SerpstatSchema } from './schema';

export type SerpstatPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Generate a personal API token in your Serpstat profile (serpstat.com/users/profile). The API needs a paid plan with API access. */
	key?: string;
	hooks?: InternalSerpstatPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof serpstatEndpointsNested>;
};

/** One API key per connected account, sent in the `token` header. */
export const serpstatAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type SerpstatContext = CorsairPluginContext<
	typeof SerpstatSchema,
	SerpstatPluginOptions,
	undefined,
	typeof serpstatAuthConfig
>;

export type SerpstatKeyBuilderContext = KeyBuilderContext<
	SerpstatPluginOptions,
	typeof serpstatAuthConfig
>;

export type SerpstatBoundEndpoints = BindEndpoints<
	typeof serpstatEndpointsNested
>;

export type SerpstatEndpoints = {
	[Id in keyof SerpstatEndpointOutputs]: CorsairEndpoint<
		SerpstatContext,
		SerpstatEndpointInputs[Id],
		SerpstatEndpointOutputs[Id]
	>;
};

export { serpstatEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const serpstatEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof serpstatEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseSerpstatPlugin<T extends SerpstatPluginOptions> = CorsairPlugin<
	'serpstat',
	typeof SerpstatSchema,
	typeof serpstatEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof serpstatAuthConfig
>;

export type InternalSerpstatPlugin = BaseSerpstatPlugin<SerpstatPluginOptions>;

export type ExternalSerpstatPlugin<T extends SerpstatPluginOptions> =
	BaseSerpstatPlugin<T>;

export function serpstat<const T extends SerpstatPluginOptions>(
	// Safe: every SerpstatPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: SerpstatPluginOptions & T = {} as SerpstatPluginOptions & T,
): ExternalSerpstatPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'serpstat',
		schema: SerpstatSchema,
		options: options,
		hooks: options.hooks,
		endpoints: serpstatEndpointsNested,
		webhooks: {},
		authConfig: serpstatAuthConfig,
		endpointMeta: serpstatEndpointMeta,
		endpointSchemas: serpstatEndpointSchemas,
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
		keyBuilder: async (ctx: SerpstatKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			// The key option is the default tenant's; any other tenant uses the key it stored.
			if ((ctx.tenantId ?? 'default') === 'default' && options.key) {
				return options.key;
			}

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('serpstat', 'api_key');
			return storedKey;
		},
	} satisfies InternalSerpstatPlugin;
}

export {
	createSerpstatOperation,
	getSerpstatInputSchema,
	getSerpstatOutputSchema,
	SERPSTAT_OPERATION_IDS,
} from './endpoints';
export type {
	SerpstatEndpointInputs,
	SerpstatEndpointOutputs,
	SerpstatJsonValue,
	SerpstatOperationId,
} from './endpoints/types';
export {
	SerpstatEndpointInputSchemas,
	SerpstatEndpointOutputSchemas,
} from './endpoints/types';
