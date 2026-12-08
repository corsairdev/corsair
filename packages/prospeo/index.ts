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
	prospeoEndpointMeta as generatedEndpointMeta,
	prospeoEndpointSchemas,
	prospeoEndpointsNested,
} from './endpoints/catalog';
import type {
	ProspeoEndpointInputs,
	ProspeoEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { ProspeoSchema } from './schema';

export type ProspeoPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** API key from Prospeo account settings. */
	key?: string;
	/**
	 * Override the Prospeo API base URL, for example to use a proxy.
	 */
	baseUrl?: string;
	hooks?: InternalProspeoPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof prospeoEndpointsNested>;
};

/** One API key per connected account, sent in the `X-KEY` header. */
export const prospeoAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type ProspeoContext = CorsairPluginContext<
	typeof ProspeoSchema,
	ProspeoPluginOptions,
	undefined,
	typeof prospeoAuthConfig
>;

export type ProspeoKeyBuilderContext = KeyBuilderContext<
	ProspeoPluginOptions,
	typeof prospeoAuthConfig
>;

export type ProspeoBoundEndpoints = BindEndpoints<
	typeof prospeoEndpointsNested
>;

export type ProspeoEndpoints = {
	[Id in keyof ProspeoEndpointOutputs]: CorsairEndpoint<
		ProspeoContext,
		ProspeoEndpointInputs[Id],
		ProspeoEndpointOutputs[Id]
	>;
};

export { prospeoEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const prospeoEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof prospeoEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseProspeoPlugin<T extends ProspeoPluginOptions> = CorsairPlugin<
	'prospeo',
	typeof ProspeoSchema,
	typeof prospeoEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof prospeoAuthConfig
>;

export type InternalProspeoPlugin = BaseProspeoPlugin<ProspeoPluginOptions>;

export type ExternalProspeoPlugin<T extends ProspeoPluginOptions> =
	BaseProspeoPlugin<T>;

export function prospeo<const T extends ProspeoPluginOptions>(
	// Safe: every ProspeoPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: ProspeoPluginOptions & T = {} as ProspeoPluginOptions & T,
): ExternalProspeoPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'prospeo',
		schema: ProspeoSchema,
		options: options,
		hooks: options.hooks,
		endpoints: prospeoEndpointsNested,
		webhooks: {},
		authConfig: prospeoAuthConfig,
		endpointMeta: prospeoEndpointMeta,
		endpointSchemas: prospeoEndpointSchemas,
		pluginWebhookMatcher: () => false,
		errorHandlers: (() => {
			// Core uses the first handler whose matcher accepts the error, and
			// DEFAULT matches everything, so DEFAULT always goes last; otherwise
			// it would shadow a handler a caller adds through options.
			const { DEFAULT: builtInDefault, ...specificDefaults } = errorHandlers;
			const { DEFAULT: callerDefault, ...callerHandlers } =
				options.errorHandlers || {};
			return {
				...specificDefaults,
				...callerHandlers,
				DEFAULT: callerDefault || builtInDefault,
			};
		})(),
		keyBuilder: async (ctx: ProspeoKeyBuilderContext, source) => {
			const local =
				(ctx.tenantId ?? 'default') === 'default' ? options : undefined;
			if (source !== 'endpoint') return '';
			if (local?.key) return local.key;

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('prospeo', 'api_key');
			return storedKey;
		},
	} satisfies InternalProspeoPlugin;
}

export {
	createProspeoOperation,
	getProspeoInputSchema,
	getProspeoOutputSchema,
	PROSPEO_OPERATION_IDS,
} from './endpoints';
export type {
	ProspeoEndpointInputs,
	ProspeoEndpointOutputs,
	ProspeoJsonValue,
	ProspeoOperationId,
} from './endpoints/types';
export {
	ProspeoEndpointInputSchemas,
	ProspeoEndpointOutputSchemas,
} from './endpoints/types';
