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
import { tryGetStoredKey } from './client';
import {
	gemEndpointSchemas,
	gemEndpointsNested,
	gemEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type { GemEndpointInputs, GemEndpointOutputs } from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { GemSchema } from './schema';

export type GemPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** A team admin can create an API key after Gem enables API access on a paid account. */
	key?: string;
	/**
	 * Override the Gem API base URL for the default tenant, for example to use a proxy.
	 */
	baseUrl?: string;
	hooks?: InternalGemPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof gemEndpointsNested>;
};

/** One API key per connected account, sent in the `X-API-Key` header. */
export const gemAuthConfig = {
	api_key: { account: ['api_origin'] as const },
} as const satisfies PluginAuthConfig;

export type GemContext = CorsairPluginContext<
	typeof GemSchema,
	GemPluginOptions,
	undefined,
	typeof gemAuthConfig
>;

export type GemKeyBuilderContext = KeyBuilderContext<
	GemPluginOptions,
	typeof gemAuthConfig
>;

export type GemBoundEndpoints = BindEndpoints<typeof gemEndpointsNested>;

export type GemEndpoints = {
	[Id in keyof GemEndpointOutputs]: CorsairEndpoint<
		GemContext,
		GemEndpointInputs[Id],
		GemEndpointOutputs[Id]
	>;
};

export { gemEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const gemEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof gemEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseGemPlugin<T extends GemPluginOptions> = CorsairPlugin<
	'gem',
	typeof GemSchema,
	typeof gemEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof gemAuthConfig
>;

export type InternalGemPlugin = BaseGemPlugin<GemPluginOptions>;

export type ExternalGemPlugin<T extends GemPluginOptions> = BaseGemPlugin<T>;

export function gem<const T extends GemPluginOptions>(
	// Safe: every GemPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: GemPluginOptions & T = {} as GemPluginOptions & T,
): ExternalGemPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'gem',
		schema: GemSchema,
		options: options,
		hooks: options.hooks,
		endpoints: gemEndpointsNested,
		webhooks: {},
		authConfig: gemAuthConfig,
		endpointMeta: gemEndpointMeta,
		endpointSchemas: gemEndpointSchemas,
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
		keyBuilder: async (ctx: GemKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key?.());
			return (
				storedKey?.trim() ||
				(ctx.tenantId === 'default' ? options.key?.trim() : undefined) ||
				''
			);
		},
	} satisfies InternalGemPlugin;
}

export {
	createGemOperation,
	GEM_OPERATION_IDS,
	getGemInputSchema,
	getGemOutputSchema,
} from './endpoints';
export type {
	GemEndpointInputs,
	GemEndpointOutputs,
	GemJsonValue,
	GemOperationId,
} from './endpoints/types';
export {
	GemEndpointInputSchemas,
	GemEndpointOutputSchemas,
} from './endpoints/types';
