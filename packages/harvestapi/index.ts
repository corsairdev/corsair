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
import { storedKey } from './client';
import {
	harvestapiEndpointMeta as generatedEndpointMeta,
	harvestapiEndpointSchemas,
	harvestapiEndpointsNested,
} from './endpoints/catalog';
import type {
	HarvestapiEndpointInputs,
	HarvestapiEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { HarvestapiSchema } from './schema';
export type HarvestapiPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** HarvestAPI API credential for the default tenant. */
	key?: string;

	hooks?: InternalHarvestapiPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof harvestapiEndpointsNested>;
};

export const harvestapiAuthConfig = {
	api_key: {
		account: [] as const,
	},
} as const satisfies PluginAuthConfig;

export type HarvestapiContext = CorsairPluginContext<
	typeof HarvestapiSchema,
	HarvestapiPluginOptions,
	undefined,
	typeof harvestapiAuthConfig
>;

export type HarvestapiKeyBuilderContext = KeyBuilderContext<
	HarvestapiPluginOptions,
	typeof harvestapiAuthConfig
>;

export type HarvestapiBoundEndpoints = BindEndpoints<
	typeof harvestapiEndpointsNested
>;

export type HarvestapiEndpoints = {
	[Id in keyof HarvestapiEndpointOutputs]: CorsairEndpoint<
		HarvestapiContext,
		HarvestapiEndpointInputs[Id],
		HarvestapiEndpointOutputs[Id]
	>;
};

export { harvestapiEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const harvestapiEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof harvestapiEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseHarvestapiPlugin<T extends HarvestapiPluginOptions> =
	CorsairPlugin<
		'harvestapi',
		typeof HarvestapiSchema,
		typeof harvestapiEndpointsNested,
		{},
		T,
		typeof defaultAuthType,
		typeof harvestapiAuthConfig
	>;

export type InternalHarvestapiPlugin =
	BaseHarvestapiPlugin<HarvestapiPluginOptions>;

export type ExternalHarvestapiPlugin<T extends HarvestapiPluginOptions> =
	BaseHarvestapiPlugin<T>;

export function harvestapi<const T extends HarvestapiPluginOptions>(
	// Safe: every HarvestapiPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: HarvestapiPluginOptions & T = {} as HarvestapiPluginOptions &
		T,
): ExternalHarvestapiPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'harvestapi',
		schema: HarvestapiSchema,
		options: options,
		hooks: options.hooks,
		endpoints: harvestapiEndpointsNested,
		webhooks: {},
		authConfig: harvestapiAuthConfig,
		endpointMeta: harvestapiEndpointMeta,
		endpointSchemas: harvestapiEndpointSchemas,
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
		keyBuilder: async (ctx: HarvestapiKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			const local =
				(ctx.tenantId ?? 'default') === 'default' ? options : undefined;
			const token =
				(await storedKey(() => ctx.keys?.get_api_key())) ?? local?.key;
			if (!token?.trim()) throw new AuthMissingError('harvestapi', 'api_key');
			return token.trim();
		},
	} satisfies InternalHarvestapiPlugin;
}

export {
	createHarvestapiOperation,
	getHarvestapiInputSchema,
	getHarvestapiOutputSchema,
	HARVESTAPI_OPERATION_IDS,
} from './endpoints';
export type {
	HarvestapiEndpointInputs,
	HarvestapiEndpointOutputs,
	HarvestapiJsonValue,
	HarvestapiOperationId,
} from './endpoints/types';
export {
	HarvestapiEndpointInputSchemas,
	HarvestapiEndpointOutputSchemas,
} from './endpoints/types';
