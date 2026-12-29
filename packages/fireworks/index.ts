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
	fireworksEndpointSchemas,
	fireworksEndpointsNested,
	fireworksEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	FireworksEndpointInputs,
	FireworksEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { FireworksSchema } from './schema';

export type FireworksPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Create an API key in the Fireworks account dashboard. */
	key?: string;
	hooks?: InternalFireworksPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof fireworksEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const fireworksAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type FireworksContext = CorsairPluginContext<
	typeof FireworksSchema,
	FireworksPluginOptions,
	undefined,
	typeof fireworksAuthConfig
>;

export type FireworksKeyBuilderContext = KeyBuilderContext<
	FireworksPluginOptions,
	typeof fireworksAuthConfig
>;

export type FireworksBoundEndpoints = BindEndpoints<
	typeof fireworksEndpointsNested
>;

export type FireworksEndpoints = {
	[Id in keyof FireworksEndpointOutputs]: CorsairEndpoint<
		FireworksContext,
		FireworksEndpointInputs[Id],
		FireworksEndpointOutputs[Id]
	>;
};

export { fireworksEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const fireworksEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof fireworksEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseFireworksPlugin<T extends FireworksPluginOptions> =
	CorsairPlugin<
		'fireworks',
		typeof FireworksSchema,
		typeof fireworksEndpointsNested,
		{},
		T,
		typeof defaultAuthType,
		typeof fireworksAuthConfig
	>;

export type InternalFireworksPlugin =
	BaseFireworksPlugin<FireworksPluginOptions>;

export type ExternalFireworksPlugin<T extends FireworksPluginOptions> =
	BaseFireworksPlugin<T>;

export function fireworks<const T extends FireworksPluginOptions>(
	// Safe: every FireworksPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: FireworksPluginOptions & T = {} as FireworksPluginOptions &
		T,
): ExternalFireworksPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'fireworks',
		schema: FireworksSchema,
		options: options,
		hooks: options.hooks,
		endpoints: fireworksEndpointsNested,
		webhooks: {},
		authConfig: fireworksAuthConfig,
		endpointMeta: fireworksEndpointMeta,
		endpointSchemas: fireworksEndpointSchemas,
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
		keyBuilder: async (ctx: FireworksKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			if (ctx.tenantId === 'default' && options.key) return options.key;

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('fireworks', 'api_key');
			return storedKey;
		},
	} satisfies InternalFireworksPlugin;
}

export {
	createFireworksOperation,
	FIREWORKS_OPERATION_IDS,
	getFireworksInputSchema,
	getFireworksOutputSchema,
} from './endpoints';
export type {
	FireworksEndpointInputs,
	FireworksEndpointOutputs,
	FireworksJsonValue,
	FireworksOperationId,
} from './endpoints/types';
export {
	FireworksEndpointInputSchemas,
	FireworksEndpointOutputSchemas,
} from './endpoints/types';
