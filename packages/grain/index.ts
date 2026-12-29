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
import type { GrainAuthOptions } from './auth';
import { grainAccountFields } from './auth';
import { tryGetStoredKey } from './client';
import {
	grainEndpointMeta as generatedEndpointMeta,
	grainEndpointSchemas,
	grainEndpointsNested,
} from './endpoints/catalog';
import type {
	GrainEndpointInputs,
	GrainEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { GrainSchema } from './schema';

export type GrainPluginOptions = GrainAuthOptions & {
	authType?: PickAuth<'api_key'>;
	/** A Grain personal or workspace access token. */
	key?: string;
	hooks?: InternalGrainPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof grainEndpointsNested>;
};

export const grainAuthConfig = {
	api_key: {
		account: grainAccountFields,
	},
} as const satisfies PluginAuthConfig;

export type GrainContext = CorsairPluginContext<
	typeof GrainSchema,
	GrainPluginOptions,
	undefined,
	typeof grainAuthConfig
>;

export type GrainKeyBuilderContext = KeyBuilderContext<
	GrainPluginOptions,
	typeof grainAuthConfig
>;

export type GrainBoundEndpoints = BindEndpoints<typeof grainEndpointsNested>;

export type GrainEndpoints = {
	[Id in keyof GrainEndpointOutputs]: CorsairEndpoint<
		GrainContext,
		GrainEndpointInputs[Id],
		GrainEndpointOutputs[Id]
	>;
};

export { grainEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const grainEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof grainEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseGrainPlugin<T extends GrainPluginOptions> = CorsairPlugin<
	'grain',
	typeof GrainSchema,
	typeof grainEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof grainAuthConfig
>;

export type InternalGrainPlugin = BaseGrainPlugin<GrainPluginOptions>;

export type ExternalGrainPlugin<T extends GrainPluginOptions> =
	BaseGrainPlugin<T>;

export function grain<const T extends GrainPluginOptions>(
	// Safe: every GrainPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: GrainPluginOptions & T = {} as GrainPluginOptions & T,
): ExternalGrainPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'grain',
		schema: GrainSchema,
		options: options,
		hooks: options.hooks,
		endpoints: grainEndpointsNested,
		webhooks: {},
		authConfig: grainAuthConfig,
		endpointMeta: grainEndpointMeta,
		endpointSchemas: grainEndpointSchemas,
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
						([name]) => !(name in callerHandlers),
					),
				),
				DEFAULT: callerDefault || builtInDefault,
			};
		})(),
		keyBuilder: async (ctx: GrainKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			if (ctx.tenantId === 'default' && options.key) return options.key;
			const storedKey = await tryGetStoredKey(() => ctx.keys.get_api_key());
			if (!storedKey) throw new AuthMissingError('grain', 'api_key');
			return storedKey;
		},
	} satisfies InternalGrainPlugin;
}

export {
	createGrainOperation,
	GRAIN_OPERATION_IDS,
	getGrainInputSchema,
	getGrainOutputSchema,
} from './endpoints';
export type {
	GrainEndpointInputs,
	GrainEndpointOutputs,
	GrainJsonValue,
	GrainOperationId,
} from './endpoints/types';
export {
	GrainEndpointInputSchemas,
	GrainEndpointOutputSchemas,
} from './endpoints/types';
