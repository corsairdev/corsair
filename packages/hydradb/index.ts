import type {
	BindEndpoints,
	CorsairEndpoint,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	KeyBuilderContext,
	PickAuth,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import { Example } from './endpoints';
import type {
	HydraDbEndpointInputs,
	HydraDbEndpointOutputs,
} from './endpoints/types';
import {
	HydraDbEndpointInputSchemas,
	HydraDbEndpointOutputSchemas,
} from './endpoints/types';
import { errorHandlers, mergeErrorHandlers } from './error-handlers';
import { HydraDbSchema } from './schema';

export type HydraDbPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	hooks?: InternalHydraDbPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof hydraDbEndpointsNested>;
};

export type HydraDbContext = CorsairPluginContext<
	typeof HydraDbSchema,
	HydraDbPluginOptions
>;

export type HydraDbKeyBuilderContext = KeyBuilderContext<HydraDbPluginOptions>;

export type HydraDbBoundEndpoints = BindEndpoints<
	typeof hydraDbEndpointsNested
>;

type HydraDbEndpoint<K extends keyof HydraDbEndpointOutputs> = CorsairEndpoint<
	HydraDbContext,
	HydraDbEndpointInputs[K],
	HydraDbEndpointOutputs[K]
>;

export type HydraDbEndpoints = {
	exampleGet: HydraDbEndpoint<'exampleGet'>;
};

const hydraDbEndpointsNested = {
	example: {
		get: Example.get,
	},
} as const;

export const hydraDbEndpointSchemas = {
	'example.get': {
		input: HydraDbEndpointInputSchemas.exampleGet,
		output: HydraDbEndpointOutputSchemas.exampleGet,
	},
} as const satisfies RequiredPluginEndpointSchemas<
	typeof hydraDbEndpointsNested
>;

const defaultAuthType = 'api_key' as const;

const hydraDbEndpointMeta = {
	'example.get': {
		riskLevel: 'read',
		description: 'Get an example resource by ID',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof hydraDbEndpointsNested>;

export type BaseHydraDbPlugin<T extends HydraDbPluginOptions> = CorsairPlugin<
	'hydradb',
	typeof HydraDbSchema,
	typeof hydraDbEndpointsNested,
	{},
	T,
	typeof defaultAuthType
>;

export type InternalHydraDbPlugin = BaseHydraDbPlugin<HydraDbPluginOptions>;

export type ExternalHydraDbPlugin<T extends HydraDbPluginOptions> =
	BaseHydraDbPlugin<T>;

export function hydradb<const T extends HydraDbPluginOptions>(
	incomingOptions: HydraDbPluginOptions & T = {} as HydraDbPluginOptions & T,
): ExternalHydraDbPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'hydradb',
		schema: HydraDbSchema,
		options: options,
		hooks: options.hooks,
		endpoints: hydraDbEndpointsNested,
		webhooks: {},
		endpointMeta: hydraDbEndpointMeta,
		endpointSchemas: hydraDbEndpointSchemas,
		pluginWebhookMatcher: () => false,
		errorHandlers: mergeErrorHandlers(errorHandlers, options.errorHandlers),
		keyBuilder: async (ctx: HydraDbKeyBuilderContext, source) => {
			if (source === 'endpoint' && options.key) {
				return options.key;
			}

			if (source === 'endpoint' && ctx.authType === 'api_key') {
				const res = await ctx.keys.get_api_key();
				if (res) return res;
			}

			throw new AuthMissingError('hydradb', ctx.authType ?? 'api_key');
		},
	} satisfies InternalHydraDbPlugin;
}

export type {
	ExampleGetInput,
	ExampleGetResponse,
	HydraDbEndpointInputs,
	HydraDbEndpointOutputs,
} from './endpoints/types';
