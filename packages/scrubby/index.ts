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
	scrubbyEndpointMeta as generatedEndpointMeta,
	scrubbyEndpointSchemas,
	scrubbyEndpointsNested,
} from './endpoints/catalog';
import type {
	ScrubbyEndpointInputs,
	ScrubbyEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { ScrubbySchema } from './schema';

export type ScrubbyPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Generate an API key under API settings. */
	key?: string;
	hooks?: InternalScrubbyPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof scrubbyEndpointsNested>;
};

/** One API key per connected account, sent in the `X-API-Key` header. */
export const scrubbyAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type ScrubbyContext = CorsairPluginContext<
	typeof ScrubbySchema,
	ScrubbyPluginOptions,
	undefined,
	typeof scrubbyAuthConfig
>;

export type ScrubbyKeyBuilderContext = KeyBuilderContext<
	ScrubbyPluginOptions,
	typeof scrubbyAuthConfig
>;

export type ScrubbyBoundEndpoints = BindEndpoints<
	typeof scrubbyEndpointsNested
>;

export type ScrubbyEndpoints = {
	[Id in keyof ScrubbyEndpointOutputs]: CorsairEndpoint<
		ScrubbyContext,
		ScrubbyEndpointInputs[Id],
		ScrubbyEndpointOutputs[Id]
	>;
};

export { scrubbyEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const scrubbyEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof scrubbyEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseScrubbyPlugin<T extends ScrubbyPluginOptions> = CorsairPlugin<
	'scrubby',
	typeof ScrubbySchema,
	typeof scrubbyEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof scrubbyAuthConfig
>;

export type InternalScrubbyPlugin = BaseScrubbyPlugin<ScrubbyPluginOptions>;

export type ExternalScrubbyPlugin<T extends ScrubbyPluginOptions> =
	BaseScrubbyPlugin<T>;

export function scrubby<const T extends ScrubbyPluginOptions>(
	// Safe: every ScrubbyPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: ScrubbyPluginOptions & T = {} as ScrubbyPluginOptions & T,
): ExternalScrubbyPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'scrubby',
		schema: ScrubbySchema,
		options: options,
		hooks: options.hooks,
		endpoints: scrubbyEndpointsNested,
		webhooks: {},
		authConfig: scrubbyAuthConfig,
		endpointMeta: scrubbyEndpointMeta,
		endpointSchemas: scrubbyEndpointSchemas,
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
		keyBuilder: async (ctx: ScrubbyKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			const fallback =
				(ctx.tenantId ?? 'default') === 'default' ? options.key : undefined;
			const key =
				(await tryGetStoredKey(() => ctx.keys?.get_api_key?.())) ?? fallback;
			if (!key) throw new AuthMissingError('scrubby', 'api_key');
			return key;
		},
	} satisfies InternalScrubbyPlugin;
}

export {
	createScrubbyOperation,
	getScrubbyInputSchema,
	getScrubbyOutputSchema,
	SCRUBBY_OPERATION_IDS,
} from './endpoints';
export type {
	ScrubbyDeepFetchResultResponse,
	ScrubbyEndpointInputs,
	ScrubbyEndpointOutputs,
	ScrubbyJsonValue,
	ScrubbyOperationId,
} from './endpoints/types';
export {
	ScrubbyEndpointInputSchemas,
	ScrubbyEndpointOutputSchemas,
} from './endpoints/types';
