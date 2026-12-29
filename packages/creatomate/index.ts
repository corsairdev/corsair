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
	creatomateEndpointSchemas,
	creatomateEndpointsNested,
	creatomateEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	CreatomateEndpointInputs,
	CreatomateEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { CreatomateSchema } from './schema';

export type CreatomatePluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** A Creatomate project API key, sent as a Bearer token (dashboard: Project Settings, API). A key belongs to one project and reaches that project's templates, renders and feeds. */
	key?: string;
	/**
	 * Override the Creatomate API base URL for the default tenant, for example to use a proxy.
	 */
	baseUrl?: string;
	hooks?: InternalCreatomatePlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof creatomateEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const creatomateAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type CreatomateContext = CorsairPluginContext<
	typeof CreatomateSchema,
	CreatomatePluginOptions,
	undefined,
	typeof creatomateAuthConfig
>;

export type CreatomateKeyBuilderContext = KeyBuilderContext<
	CreatomatePluginOptions,
	typeof creatomateAuthConfig
>;

export type CreatomateBoundEndpoints = BindEndpoints<
	typeof creatomateEndpointsNested
>;

export type CreatomateEndpoints = {
	[Id in keyof CreatomateEndpointOutputs]: CorsairEndpoint<
		CreatomateContext,
		CreatomateEndpointInputs[Id],
		CreatomateEndpointOutputs[Id]
	>;
};

export { creatomateEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const creatomateEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof creatomateEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseCreatomatePlugin<T extends CreatomatePluginOptions> =
	CorsairPlugin<
		'creatomate',
		typeof CreatomateSchema,
		typeof creatomateEndpointsNested,
		{},
		T,
		typeof defaultAuthType,
		typeof creatomateAuthConfig
	>;

export type InternalCreatomatePlugin =
	BaseCreatomatePlugin<CreatomatePluginOptions>;

export type ExternalCreatomatePlugin<T extends CreatomatePluginOptions> =
	BaseCreatomatePlugin<T>;

export function creatomate<const T extends CreatomatePluginOptions>(
	// Safe: every CreatomatePluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: CreatomatePluginOptions & T = {} as CreatomatePluginOptions &
		T,
): ExternalCreatomatePlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'creatomate',
		schema: CreatomateSchema,
		options: options,
		hooks: options.hooks,
		endpoints: creatomateEndpointsNested,
		webhooks: {},
		authConfig: creatomateAuthConfig,
		endpointMeta: creatomateEndpointMeta,
		endpointSchemas: creatomateEndpointSchemas,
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
		keyBuilder: async (ctx: CreatomateKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			if (ctx.tenantId === 'default' && options.key) return options.key;

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('creatomate', 'api_key');
			return storedKey;
		},
	} satisfies InternalCreatomatePlugin;
}

export {
	CREATOMATE_OPERATION_IDS,
	createCreatomateOperation,
	getCreatomateInputSchema,
	getCreatomateOutputSchema,
} from './endpoints';
export type {
	CreatomateEndpointInputs,
	CreatomateEndpointOutputs,
	CreatomateJsonValue,
	CreatomateOperationId,
} from './endpoints/types';
export {
	CreatomateEndpointInputSchemas,
	CreatomateEndpointOutputSchemas,
} from './endpoints/types';
