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
	nutrientEndpointMeta as generatedEndpointMeta,
	nutrientEndpointSchemas,
	nutrientEndpointsNested,
} from './endpoints/catalog';
import type {
	NutrientEndpointInputs,
	NutrientEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { NutrientSchema } from './schema';

export type NutrientPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Use the API key from the Nutrient Document Web Services Dashboard. */
	key?: string;
	/**
	 * Override the Nutrient API base URL for the default tenant, for example to use a proxy.
	 */
	baseUrl?: string;
	hooks?: InternalNutrientPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof nutrientEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const nutrientAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type NutrientContext = CorsairPluginContext<
	typeof NutrientSchema,
	NutrientPluginOptions,
	undefined,
	typeof nutrientAuthConfig
>;

export type NutrientKeyBuilderContext = KeyBuilderContext<
	NutrientPluginOptions,
	typeof nutrientAuthConfig
>;

export type NutrientBoundEndpoints = BindEndpoints<
	typeof nutrientEndpointsNested
>;

export type NutrientEndpoints = {
	[Id in keyof NutrientEndpointOutputs]: CorsairEndpoint<
		NutrientContext,
		NutrientEndpointInputs[Id],
		NutrientEndpointOutputs[Id]
	>;
};

export { nutrientEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const nutrientEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof nutrientEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseNutrientPlugin<T extends NutrientPluginOptions> = CorsairPlugin<
	'nutrient',
	typeof NutrientSchema,
	typeof nutrientEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof nutrientAuthConfig
>;

export type InternalNutrientPlugin = BaseNutrientPlugin<NutrientPluginOptions>;

export type ExternalNutrientPlugin<T extends NutrientPluginOptions> =
	BaseNutrientPlugin<T>;

export function nutrient<const T extends NutrientPluginOptions>(
	// Safe: every NutrientPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: NutrientPluginOptions & T = {} as NutrientPluginOptions & T,
): ExternalNutrientPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'nutrient',
		schema: NutrientSchema,
		options: options,
		hooks: options.hooks,
		endpoints: nutrientEndpointsNested,
		webhooks: {},
		authConfig: nutrientAuthConfig,
		endpointMeta: nutrientEndpointMeta,
		endpointSchemas: nutrientEndpointSchemas,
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
		keyBuilder: async (ctx: NutrientKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			if (ctx.tenantId === 'default' && options.key) return options.key;

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('nutrient', 'api_key');
			return storedKey;
		},
	} satisfies InternalNutrientPlugin;
}

export {
	createNutrientOperation,
	getNutrientInputSchema,
	getNutrientOutputSchema,
	NUTRIENT_OPERATION_IDS,
} from './endpoints';
export type {
	NutrientEndpointInputs,
	NutrientEndpointOutputs,
	NutrientJsonValue,
	NutrientOperationId,
} from './endpoints/types';
export {
	NutrientEndpointInputSchemas,
	NutrientEndpointOutputSchemas,
} from './endpoints/types';
