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
	zyteEndpointMeta as generatedEndpointMeta,
	zyteEndpointSchemas,
	zyteEndpointsNested,
} from './endpoints/catalog';
import type {
	ZyteEndpointInputs,
	ZyteEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { ZyteSchema } from './schema';

export type ZytePluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Copy the Zyte API key from the Zyte dashboard (app.zyte.com, Zyte API > API access). */
	key?: string;
	hooks?: InternalZytePlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof zyteEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const zyteAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type ZyteContext = CorsairPluginContext<
	typeof ZyteSchema,
	ZytePluginOptions,
	undefined,
	typeof zyteAuthConfig
>;

export type ZyteKeyBuilderContext = KeyBuilderContext<
	ZytePluginOptions,
	typeof zyteAuthConfig
>;

export type ZyteBoundEndpoints = BindEndpoints<typeof zyteEndpointsNested>;

export type ZyteEndpoints = {
	[Id in keyof ZyteEndpointOutputs]: CorsairEndpoint<
		ZyteContext,
		ZyteEndpointInputs[Id],
		ZyteEndpointOutputs[Id]
	>;
};

export { zyteEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const zyteEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof zyteEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseZytePlugin<T extends ZytePluginOptions> = CorsairPlugin<
	'zyte',
	typeof ZyteSchema,
	typeof zyteEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof zyteAuthConfig
>;

export type InternalZytePlugin = BaseZytePlugin<ZytePluginOptions>;

export type ExternalZytePlugin<T extends ZytePluginOptions> = BaseZytePlugin<T>;

export function zyte<const T extends ZytePluginOptions>(
	// Safe: every ZytePluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: ZytePluginOptions & T = {} as ZytePluginOptions & T,
): ExternalZytePlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'zyte',
		schema: ZyteSchema,
		options: options,
		hooks: options.hooks,
		endpoints: zyteEndpointsNested,
		webhooks: {},
		authConfig: zyteAuthConfig,
		endpointMeta: zyteEndpointMeta,
		endpointSchemas: zyteEndpointSchemas,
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
		keyBuilder: async (ctx: ZyteKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			// The key option is the default tenant's; any other tenant uses the key it stored.
			if ((ctx.tenantId ?? 'default') === 'default' && options.key) {
				return options.key;
			}

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('zyte', 'api_key');
			return storedKey;
		},
	} satisfies InternalZytePlugin;
}

export {
	createZyteOperation,
	getZyteInputSchema,
	getZyteOutputSchema,
	ZYTE_OPERATION_IDS,
} from './endpoints';
export type {
	ZyteEndpointInputs,
	ZyteEndpointOutputs,
	ZyteJsonValue,
	ZyteOperationId,
} from './endpoints/types';
export {
	ZyteEndpointInputSchemas,
	ZyteEndpointOutputSchemas,
} from './endpoints/types';
