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
	ripplingEndpointMeta as generatedEndpointMeta,
	ripplingEndpointSchemas,
	ripplingEndpointsNested,
} from './endpoints/catalog';
import type {
	RipplingEndpointInputs,
	RipplingEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { RipplingSchema } from './schema';

export type RipplingPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** A Rippling API token (Tools > Developer > API Tokens), sent as a Bearer token. It reads and writes what its creator can see, within its scopes. */
	key?: string;
	hooks?: InternalRipplingPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof ripplingEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const ripplingAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type RipplingContext = CorsairPluginContext<
	typeof RipplingSchema,
	RipplingPluginOptions,
	undefined,
	typeof ripplingAuthConfig
>;

export type RipplingKeyBuilderContext = KeyBuilderContext<
	RipplingPluginOptions,
	typeof ripplingAuthConfig
>;

export type RipplingBoundEndpoints = BindEndpoints<
	typeof ripplingEndpointsNested
>;

export type RipplingEndpoints = {
	[Id in keyof RipplingEndpointOutputs]: CorsairEndpoint<
		RipplingContext,
		RipplingEndpointInputs[Id],
		RipplingEndpointOutputs[Id]
	>;
};

export { ripplingEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const ripplingEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof ripplingEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseRipplingPlugin<T extends RipplingPluginOptions> = CorsairPlugin<
	'rippling',
	typeof RipplingSchema,
	typeof ripplingEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof ripplingAuthConfig
>;

export type InternalRipplingPlugin = BaseRipplingPlugin<RipplingPluginOptions>;

export type ExternalRipplingPlugin<T extends RipplingPluginOptions> =
	BaseRipplingPlugin<T>;

export function rippling<const T extends RipplingPluginOptions>(
	// Safe: every RipplingPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: RipplingPluginOptions & T = {} as RipplingPluginOptions & T,
): ExternalRipplingPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'rippling',
		schema: RipplingSchema,
		options: options,
		hooks: options.hooks,
		endpoints: ripplingEndpointsNested,
		webhooks: {},
		authConfig: ripplingAuthConfig,
		endpointMeta: ripplingEndpointMeta,
		endpointSchemas: ripplingEndpointSchemas,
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
		keyBuilder: async (ctx: RipplingKeyBuilderContext, source) => {
			const local =
				(ctx.tenantId ?? 'default') === 'default' ? options : undefined;
			if (source !== 'endpoint') return '';
			if (local?.key) return local?.key;

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('rippling', 'api_key');
			return storedKey;
		},
	} satisfies InternalRipplingPlugin;
}

export {
	createRipplingOperation,
	getRipplingInputSchema,
	getRipplingOutputSchema,
	RIPPLING_OPERATION_IDS,
} from './endpoints';
export type {
	RipplingEndpointInputs,
	RipplingEndpointOutputs,
	RipplingJsonValue,
	RipplingOperationId,
} from './endpoints/types';
export {
	RipplingEndpointInputSchemas,
	RipplingEndpointOutputSchemas,
} from './endpoints/types';
