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
import { tryGetStoredKey } from './client.js';
import {
	autoboundEndpointSchemas,
	autoboundEndpointsNested,
	autoboundEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog.js';
import type {
	AutoboundEndpointInputs,
	AutoboundEndpointOutputs,
} from './endpoints/types.js';
import { errorHandlers } from './error-handlers.js';
import { AutoboundSchema } from './schema/index.js';

export type AutoboundPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Create a Signal API key in the Autobound workspace Keys page. */
	key?: string;
	hooks?: InternalAutoboundPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof autoboundEndpointsNested>;
};

/** One API key per connected account, sent in the `X-API-KEY` header. */
export const autoboundAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type AutoboundContext = CorsairPluginContext<
	typeof AutoboundSchema,
	AutoboundPluginOptions,
	undefined,
	typeof autoboundAuthConfig
>;

export type AutoboundKeyBuilderContext = KeyBuilderContext<
	AutoboundPluginOptions,
	typeof autoboundAuthConfig
>;

export type AutoboundBoundEndpoints = BindEndpoints<
	typeof autoboundEndpointsNested
>;

export type AutoboundEndpoints = {
	[Id in keyof AutoboundEndpointOutputs]: CorsairEndpoint<
		AutoboundContext,
		AutoboundEndpointInputs[Id],
		AutoboundEndpointOutputs[Id]
	>;
};

export { autoboundEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const autoboundEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof autoboundEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseAutoboundPlugin<T extends AutoboundPluginOptions> =
	CorsairPlugin<
		'autobound',
		typeof AutoboundSchema,
		typeof autoboundEndpointsNested,
		{},
		T,
		typeof defaultAuthType,
		typeof autoboundAuthConfig
	>;

export type InternalAutoboundPlugin =
	BaseAutoboundPlugin<AutoboundPluginOptions>;

export type ExternalAutoboundPlugin<T extends AutoboundPluginOptions> =
	BaseAutoboundPlugin<T>;

export function autobound<const T extends AutoboundPluginOptions>(
	// Safe: every AutoboundPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: AutoboundPluginOptions & T = {} as AutoboundPluginOptions &
		T,
): ExternalAutoboundPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'autobound',
		schema: AutoboundSchema,
		options: options,
		hooks: options.hooks,
		endpoints: autoboundEndpointsNested,
		webhooks: {},
		authConfig: autoboundAuthConfig,
		endpointMeta: autoboundEndpointMeta,
		endpointSchemas: autoboundEndpointSchemas,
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
		keyBuilder: async (ctx: AutoboundKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key?.());
			return (
				storedKey ??
				((ctx.tenantId ?? 'default') === 'default' ? options.key : undefined) ??
				''
			);
		},
	} satisfies InternalAutoboundPlugin;
}

export {
	AUTOBOUND_OPERATION_IDS,
	createAutoboundOperation,
	getAutoboundInputSchema,
	getAutoboundOutputSchema,
} from './endpoints/index.js';
export type {
	AutoboundEndpointInputs,
	AutoboundEndpointOutputs,
	AutoboundJsonValue,
	AutoboundOperationId,
} from './endpoints/types.js';
export {
	AutoboundEndpointInputSchemas,
	AutoboundEndpointOutputSchemas,
} from './endpoints/types.js';
