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
	affinityEndpointSchemas,
	affinityEndpointsNested,
	affinityEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	AffinityEndpointInputs,
	AffinityEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { AffinitySchema } from './schema';

export type AffinityPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** An Affinity API key (Settings > Manage Apps), sent as a Bearer token. */
	key?: string;
	hooks?: InternalAffinityPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof affinityEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const affinityAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type AffinityContext = CorsairPluginContext<
	typeof AffinitySchema,
	AffinityPluginOptions,
	undefined,
	typeof affinityAuthConfig
>;

export type AffinityKeyBuilderContext = KeyBuilderContext<
	AffinityPluginOptions,
	typeof affinityAuthConfig
>;

export type AffinityBoundEndpoints = BindEndpoints<
	typeof affinityEndpointsNested
>;

export type AffinityEndpoints = {
	[Id in keyof AffinityEndpointOutputs]: CorsairEndpoint<
		AffinityContext,
		AffinityEndpointInputs[Id],
		AffinityEndpointOutputs[Id]
	>;
};

export { affinityEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const affinityEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof affinityEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseAffinityPlugin<T extends AffinityPluginOptions> = CorsairPlugin<
	'affinity',
	typeof AffinitySchema,
	typeof affinityEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof affinityAuthConfig
>;

export type InternalAffinityPlugin = BaseAffinityPlugin<AffinityPluginOptions>;

export type ExternalAffinityPlugin<T extends AffinityPluginOptions> =
	BaseAffinityPlugin<T>;

export function affinity<const T extends AffinityPluginOptions>(
	// Safe: every AffinityPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: AffinityPluginOptions & T = {} as AffinityPluginOptions & T,
): ExternalAffinityPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'affinity',
		schema: AffinitySchema,
		options: options,
		hooks: options.hooks,
		endpoints: affinityEndpointsNested,
		webhooks: {},
		authConfig: affinityAuthConfig,
		endpointMeta: affinityEndpointMeta,
		endpointSchemas: affinityEndpointSchemas,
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
		keyBuilder: async (ctx: AffinityKeyBuilderContext, source) => {
			const local =
				(ctx.tenantId ?? 'default') === 'default' ? options : undefined;
			if (source !== 'endpoint') return '';
			if (local?.key) return local?.key;

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('affinity', 'api_key');
			return storedKey;
		},
	} satisfies InternalAffinityPlugin;
}

export {
	AFFINITY_OPERATION_IDS,
	createAffinityOperation,
	getAffinityInputSchema,
	getAffinityOutputSchema,
} from './endpoints';
export type {
	AffinityEndpointInputs,
	AffinityEndpointOutputs,
	AffinityJsonValue,
	AffinityOperationId,
} from './endpoints/types';
export {
	AffinityEndpointInputSchemas,
	AffinityEndpointOutputSchemas,
} from './endpoints/types';
