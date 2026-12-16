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
	artificialanalysisEndpointSchemas,
	artificialanalysisEndpointsNested,
	artificialanalysisEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	ArtificialanalysisEndpointInputs,
	ArtificialanalysisEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { ArtificialanalysisSchema } from './schema';
export type ArtificialanalysisPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Artificial Analysis API credential for the default tenant. */
	key?: string;

	hooks?: InternalArtificialanalysisPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<
		typeof artificialanalysisEndpointsNested
	>;
};

export const artificialanalysisAuthConfig = {
	api_key: {
		account: [] as const,
	},
} as const satisfies PluginAuthConfig;

export type ArtificialanalysisContext = CorsairPluginContext<
	typeof ArtificialanalysisSchema,
	ArtificialanalysisPluginOptions,
	undefined,
	typeof artificialanalysisAuthConfig
>;

export type ArtificialanalysisKeyBuilderContext = KeyBuilderContext<
	ArtificialanalysisPluginOptions,
	typeof artificialanalysisAuthConfig
>;

export type ArtificialanalysisBoundEndpoints = BindEndpoints<
	typeof artificialanalysisEndpointsNested
>;

export type ArtificialanalysisEndpoints = {
	[Id in keyof ArtificialanalysisEndpointOutputs]: CorsairEndpoint<
		ArtificialanalysisContext,
		ArtificialanalysisEndpointInputs[Id],
		ArtificialanalysisEndpointOutputs[Id]
	>;
};

export { artificialanalysisEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const artificialanalysisEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof artificialanalysisEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseArtificialanalysisPlugin<
	T extends ArtificialanalysisPluginOptions,
> = CorsairPlugin<
	'artificialanalysis',
	typeof ArtificialanalysisSchema,
	typeof artificialanalysisEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof artificialanalysisAuthConfig
>;

export type InternalArtificialanalysisPlugin =
	BaseArtificialanalysisPlugin<ArtificialanalysisPluginOptions>;

export type ExternalArtificialanalysisPlugin<
	T extends ArtificialanalysisPluginOptions,
> = BaseArtificialanalysisPlugin<T>;

export function artificialanalysis<
	const T extends ArtificialanalysisPluginOptions,
>(
	// Safe: every ArtificialanalysisPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: ArtificialanalysisPluginOptions &
		T = {} as ArtificialanalysisPluginOptions & T,
): ExternalArtificialanalysisPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'artificialanalysis',
		schema: ArtificialanalysisSchema,
		options: options,
		hooks: options.hooks,
		endpoints: artificialanalysisEndpointsNested,
		webhooks: {},
		authConfig: artificialanalysisAuthConfig,
		endpointMeta: artificialanalysisEndpointMeta,
		endpointSchemas: artificialanalysisEndpointSchemas,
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
		keyBuilder: async (ctx: ArtificialanalysisKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			const local =
				(ctx.tenantId ?? 'default') === 'default' ? options : undefined;
			const token =
				(await storedKey(() => ctx.keys?.get_api_key())) ?? local?.key;
			if (!token?.trim())
				throw new AuthMissingError('artificialanalysis', 'api_key');
			return token.trim();
		},
	} satisfies InternalArtificialanalysisPlugin;
}

export {
	ARTIFICIALANALYSIS_OPERATION_IDS,
	createArtificialanalysisOperation,
	getArtificialanalysisInputSchema,
	getArtificialanalysisOutputSchema,
} from './endpoints';
export type {
	ArtificialanalysisEndpointInputs,
	ArtificialanalysisEndpointOutputs,
	ArtificialanalysisJsonValue,
	ArtificialanalysisOperationId,
} from './endpoints/types';
export {
	ArtificialanalysisEndpointInputSchemas,
	ArtificialanalysisEndpointOutputSchemas,
} from './endpoints/types';
