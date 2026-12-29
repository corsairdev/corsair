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
	anymailfinderEndpointSchemas,
	anymailfinderEndpointsNested,
	anymailfinderEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	AnymailFinderEndpointInputs,
	AnymailFinderEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { AnymailFinderSchema } from './schema';

export type AnymailFinderPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Copy the API key from Anymail Finder at app.anymailfinder.com/settings/api (click "Enable API" if it is hidden). */
	key?: string;
	hooks?: InternalAnymailFinderPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof anymailfinderEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const anymailfinderAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type AnymailFinderContext = CorsairPluginContext<
	typeof AnymailFinderSchema,
	AnymailFinderPluginOptions,
	undefined,
	typeof anymailfinderAuthConfig
>;

export type AnymailFinderKeyBuilderContext = KeyBuilderContext<
	AnymailFinderPluginOptions,
	typeof anymailfinderAuthConfig
>;

export type AnymailFinderBoundEndpoints = BindEndpoints<
	typeof anymailfinderEndpointsNested
>;

export type AnymailFinderEndpoints = {
	[Id in keyof AnymailFinderEndpointOutputs]: CorsairEndpoint<
		AnymailFinderContext,
		AnymailFinderEndpointInputs[Id],
		AnymailFinderEndpointOutputs[Id]
	>;
};

export { anymailfinderEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const anymailfinderEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof anymailfinderEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseAnymailFinderPlugin<T extends AnymailFinderPluginOptions> =
	CorsairPlugin<
		'anymailfinder',
		typeof AnymailFinderSchema,
		typeof anymailfinderEndpointsNested,
		{},
		T,
		typeof defaultAuthType,
		typeof anymailfinderAuthConfig
	>;

export type InternalAnymailFinderPlugin =
	BaseAnymailFinderPlugin<AnymailFinderPluginOptions>;

export type ExternalAnymailFinderPlugin<T extends AnymailFinderPluginOptions> =
	BaseAnymailFinderPlugin<T>;

export function anymailfinder<const T extends AnymailFinderPluginOptions>(
	// Safe: every AnymailFinderPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: AnymailFinderPluginOptions &
		T = {} as AnymailFinderPluginOptions & T,
): ExternalAnymailFinderPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'anymailfinder',
		schema: AnymailFinderSchema,
		options: options,
		hooks: options.hooks,
		endpoints: anymailfinderEndpointsNested,
		webhooks: {},
		authConfig: anymailfinderAuthConfig,
		endpointMeta: anymailfinderEndpointMeta,
		endpointSchemas: anymailfinderEndpointSchemas,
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
		keyBuilder: async (ctx: AnymailFinderKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			// The key option is the default tenant's; any other tenant uses the key it stored.
			if ((ctx.tenantId ?? 'default') === 'default' && options.key) {
				return options.key;
			}

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('anymailfinder', 'api_key');
			return storedKey;
		},
	} satisfies InternalAnymailFinderPlugin;
}

export {
	ANYMAILFINDER_OPERATION_IDS,
	createAnymailFinderOperation,
	getAnymailFinderInputSchema,
	getAnymailFinderOutputSchema,
} from './endpoints';
export type {
	AnymailFinderEndpointInputs,
	AnymailFinderEndpointOutputs,
	AnymailFinderJsonValue,
	AnymailFinderOperationId,
} from './endpoints/types';
export {
	AnymailFinderEndpointInputSchemas,
	AnymailFinderEndpointOutputSchemas,
} from './endpoints/types';
