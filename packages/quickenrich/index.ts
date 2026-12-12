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
	quickenrichEndpointMeta as generatedEndpointMeta,
	quickenrichEndpointSchemas,
	quickenrichEndpointsNested,
} from './endpoints/catalog';
import type {
	QuickenrichEndpointInputs,
	QuickenrichEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { QuickenrichSchema } from './schema';

export type QuickenrichPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Create an API key in dashboard Settings, API Key. */
	key?: string;
	hooks?: InternalQuickenrichPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof quickenrichEndpointsNested>;
};

/** One API key per connected account, sent in the Authorization header. */
export const quickenrichAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type QuickenrichContext = CorsairPluginContext<
	typeof QuickenrichSchema,
	QuickenrichPluginOptions,
	undefined,
	typeof quickenrichAuthConfig
>;

export type QuickenrichKeyBuilderContext = KeyBuilderContext<
	QuickenrichPluginOptions,
	typeof quickenrichAuthConfig
>;

export type QuickenrichBoundEndpoints = BindEndpoints<
	typeof quickenrichEndpointsNested
>;

export type QuickenrichEndpoints = {
	[Id in keyof QuickenrichEndpointOutputs]: CorsairEndpoint<
		QuickenrichContext,
		QuickenrichEndpointInputs[Id],
		QuickenrichEndpointOutputs[Id]
	>;
};

export { quickenrichEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const quickenrichEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof quickenrichEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseQuickenrichPlugin<T extends QuickenrichPluginOptions> =
	CorsairPlugin<
		'quickenrich',
		typeof QuickenrichSchema,
		typeof quickenrichEndpointsNested,
		{},
		T,
		typeof defaultAuthType,
		typeof quickenrichAuthConfig
	>;

export type InternalQuickenrichPlugin =
	BaseQuickenrichPlugin<QuickenrichPluginOptions>;

export type ExternalQuickenrichPlugin<T extends QuickenrichPluginOptions> =
	BaseQuickenrichPlugin<T>;

export function quickenrich<const T extends QuickenrichPluginOptions>(
	// Safe: every QuickenrichPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: QuickenrichPluginOptions &
		T = {} as QuickenrichPluginOptions & T,
): ExternalQuickenrichPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'quickenrich',
		schema: QuickenrichSchema,
		options: options,
		hooks: options.hooks,
		endpoints: quickenrichEndpointsNested,
		webhooks: {},
		authConfig: quickenrichAuthConfig,
		endpointMeta: quickenrichEndpointMeta,
		endpointSchemas: quickenrichEndpointSchemas,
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
		keyBuilder: async (ctx: QuickenrichKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			const fallback =
				(ctx.tenantId ?? 'default') === 'default' ? options.key : undefined;
			const key =
				(await tryGetStoredKey(() => ctx.keys?.get_api_key?.())) ?? fallback;
			return key ?? '';
		},
	} satisfies InternalQuickenrichPlugin;
}

export {
	createQuickenrichOperation,
	getQuickenrichInputSchema,
	getQuickenrichOutputSchema,
	QUICKENRICH_OPERATION_IDS,
} from './endpoints';
export type {
	QuickenrichEndpointInputs,
	QuickenrichEndpointOutputs,
	QuickenrichJsonValue,
	QuickenrichOperationId,
} from './endpoints/types';
export {
	QuickenrichEndpointInputSchemas,
	QuickenrichEndpointOutputSchemas,
} from './endpoints/types';
