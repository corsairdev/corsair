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
	adafruitioEndpointSchemas,
	adafruitioEndpointsNested,
	adafruitioEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	AdafruitIOEndpointInputs,
	AdafruitIOEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { AdafruitIOSchema } from './schema';

export type AdafruitIOPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** An Adafruit IO key from My Key in the Adafruit IO dashboard. */
	key?: string;
	/** The Adafruit IO account name used in API routes. */
	username?: string;
	hooks?: InternalAdafruitIOPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof adafruitioEndpointsNested>;
};

/** One API key per connected account, sent in the `X-AIO-Key` header. */
export const adafruitioAuthConfig = {
	api_key: { account: ['username'] as const },
} as const satisfies PluginAuthConfig;

export type AdafruitIOContext = CorsairPluginContext<
	typeof AdafruitIOSchema,
	AdafruitIOPluginOptions,
	undefined,
	typeof adafruitioAuthConfig
>;

export type AdafruitIOKeyBuilderContext = KeyBuilderContext<
	AdafruitIOPluginOptions,
	typeof adafruitioAuthConfig
>;

export type AdafruitIOBoundEndpoints = BindEndpoints<
	typeof adafruitioEndpointsNested
>;

export type AdafruitIOEndpoints = {
	[Id in keyof AdafruitIOEndpointOutputs]: CorsairEndpoint<
		AdafruitIOContext,
		AdafruitIOEndpointInputs[Id],
		AdafruitIOEndpointOutputs[Id]
	>;
};

export { adafruitioEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const adafruitioEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof adafruitioEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseAdafruitIOPlugin<T extends AdafruitIOPluginOptions> =
	CorsairPlugin<
		'adafruitio',
		typeof AdafruitIOSchema,
		typeof adafruitioEndpointsNested,
		{},
		T,
		typeof defaultAuthType,
		typeof adafruitioAuthConfig
	>;

export type InternalAdafruitIOPlugin =
	BaseAdafruitIOPlugin<AdafruitIOPluginOptions>;

export type ExternalAdafruitIOPlugin<T extends AdafruitIOPluginOptions> =
	BaseAdafruitIOPlugin<T>;

export function adafruitio<const T extends AdafruitIOPluginOptions>(
	// Safe: every AdafruitIOPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: AdafruitIOPluginOptions & T = {} as AdafruitIOPluginOptions &
		T,
): ExternalAdafruitIOPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'adafruitio',
		schema: AdafruitIOSchema,
		options: options,
		hooks: options.hooks,
		endpoints: adafruitioEndpointsNested,
		webhooks: {},
		authConfig: adafruitioAuthConfig,
		endpointMeta: adafruitioEndpointMeta,
		endpointSchemas: adafruitioEndpointSchemas,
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
		keyBuilder: async (ctx: AdafruitIOKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const stored = await tryGetStoredKey(() => ctx.keys?.get_api_key?.());
			const storedKey =
				stored ||
				((ctx.tenantId ?? 'default') === 'default' ? options.key : undefined);
			if (!storedKey) throw new AuthMissingError('adafruitio', 'api_key');
			return storedKey;
		},
	} satisfies InternalAdafruitIOPlugin;
}

export {
	ADAFRUITIO_OPERATION_IDS,
	createAdafruitIOOperation,
	getAdafruitIOInputSchema,
	getAdafruitIOOutputSchema,
} from './endpoints';
export type {
	AdafruitIOEndpointInputs,
	AdafruitIOEndpointOutputs,
	AdafruitIOJsonValue,
	AdafruitIOOperationId,
} from './endpoints/types';
export {
	AdafruitIOEndpointInputSchemas,
	AdafruitIOEndpointOutputSchemas,
} from './endpoints/types';
