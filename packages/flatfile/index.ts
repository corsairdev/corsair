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
	flatfileEndpointSchemas,
	flatfileEndpointsNested,
	flatfileEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	FlatfileEndpointInputs,
	FlatfileEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { FlatfileSchema } from './schema';

export type FlatfilePluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** A Flatfile environment-specific secret key. */
	key?: string;
	/** Documented Flatfile Cloud API origin for the default tenant. */
	apiOrigin?: string;
	hooks?: InternalFlatfilePlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof flatfileEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const flatfileAuthConfig = {
	api_key: { account: ['api_origin'] },
} as const satisfies PluginAuthConfig;

export type FlatfileContext = CorsairPluginContext<
	typeof FlatfileSchema,
	FlatfilePluginOptions,
	undefined,
	typeof flatfileAuthConfig
>;

export type FlatfileKeyBuilderContext = KeyBuilderContext<
	FlatfilePluginOptions,
	typeof flatfileAuthConfig
>;

export type FlatfileBoundEndpoints = BindEndpoints<
	typeof flatfileEndpointsNested
>;

export type FlatfileEndpoints = {
	[Id in keyof FlatfileEndpointOutputs]: CorsairEndpoint<
		FlatfileContext,
		FlatfileEndpointInputs[Id],
		FlatfileEndpointOutputs[Id]
	>;
};

export { flatfileEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const flatfileEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof flatfileEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseFlatfilePlugin<T extends FlatfilePluginOptions> = CorsairPlugin<
	'flatfile',
	typeof FlatfileSchema,
	typeof flatfileEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof flatfileAuthConfig
>;

export type InternalFlatfilePlugin = BaseFlatfilePlugin<FlatfilePluginOptions>;

export type ExternalFlatfilePlugin<T extends FlatfilePluginOptions> =
	BaseFlatfilePlugin<T>;

export function flatfile<const T extends FlatfilePluginOptions>(
	// Safe: every FlatfilePluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: FlatfilePluginOptions & T = {} as FlatfilePluginOptions & T,
): ExternalFlatfilePlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'flatfile',
		schema: FlatfileSchema,
		options: options,
		hooks: options.hooks,
		endpoints: flatfileEndpointsNested,
		webhooks: {},
		authConfig: flatfileAuthConfig,
		endpointMeta: flatfileEndpointMeta,
		endpointSchemas: flatfileEndpointSchemas,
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
		keyBuilder: async (ctx: FlatfileKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const stored = await tryGetStoredKey(() => ctx.keys?.get_api_key?.());
			const storedKey =
				stored ||
				((ctx.tenantId ?? 'default') === 'default' ? options.key : undefined);
			if (!storedKey) throw new AuthMissingError('flatfile', 'api_key');
			return storedKey;
		},
	} satisfies InternalFlatfilePlugin;
}

export {
	createFlatfileOperation,
	FLATFILE_OPERATION_IDS,
	getFlatfileInputSchema,
	getFlatfileOutputSchema,
} from './endpoints';
export type {
	FlatfileEndpointInputs,
	FlatfileEndpointOutputs,
	FlatfileJsonValue,
	FlatfileOperationId,
} from './endpoints/types';
export {
	FlatfileEndpointInputSchemas,
	FlatfileEndpointOutputSchemas,
} from './endpoints/types';
