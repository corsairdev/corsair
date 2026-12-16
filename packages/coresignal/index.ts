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
	coresignalEndpointSchemas,
	coresignalEndpointsNested,
	coresignalEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	CoresignalEndpointInputs,
	CoresignalEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { CoresignalSchema } from './schema';

export type CoresignalPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** API key from the Coresignal dashboard. */
	key?: string;
	hooks?: InternalCoresignalPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof coresignalEndpointsNested>;
};

/** One API key per connected account, sent in the `apikey` header. */
export const coresignalAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type CoresignalContext = CorsairPluginContext<
	typeof CoresignalSchema,
	CoresignalPluginOptions,
	undefined,
	typeof coresignalAuthConfig
>;

export type CoresignalKeyBuilderContext = KeyBuilderContext<
	CoresignalPluginOptions,
	typeof coresignalAuthConfig
>;

export type CoresignalBoundEndpoints = BindEndpoints<
	typeof coresignalEndpointsNested
>;

export type CoresignalEndpoints = {
	[Id in keyof CoresignalEndpointOutputs]: CorsairEndpoint<
		CoresignalContext,
		CoresignalEndpointInputs[Id],
		CoresignalEndpointOutputs[Id]
	>;
};

export { coresignalEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const coresignalEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof coresignalEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseCoresignalPlugin<T extends CoresignalPluginOptions> =
	CorsairPlugin<
		'coresignal',
		typeof CoresignalSchema,
		typeof coresignalEndpointsNested,
		{},
		T,
		typeof defaultAuthType,
		typeof coresignalAuthConfig
	>;

export type InternalCoresignalPlugin =
	BaseCoresignalPlugin<CoresignalPluginOptions>;

export type ExternalCoresignalPlugin<T extends CoresignalPluginOptions> =
	BaseCoresignalPlugin<T>;

export function coresignal<const T extends CoresignalPluginOptions>(
	// Safe: every CoresignalPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: CoresignalPluginOptions & T = {} as CoresignalPluginOptions &
		T,
): ExternalCoresignalPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'coresignal',
		schema: CoresignalSchema,
		options: options,
		hooks: options.hooks,
		endpoints: coresignalEndpointsNested,
		webhooks: {},
		authConfig: coresignalAuthConfig,
		endpointMeta: coresignalEndpointMeta,
		endpointSchemas: coresignalEndpointSchemas,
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
		keyBuilder: async (ctx: CoresignalKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			if ((ctx.tenantId ?? 'default') === 'default' && options.key)
				return options.key;

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('coresignal', 'api_key');
			return storedKey;
		},
	} satisfies InternalCoresignalPlugin;
}

export {
	CORESIGNAL_OPERATION_IDS,
	createCoresignalOperation,
	getCoresignalInputSchema,
	getCoresignalOutputSchema,
} from './endpoints';
export type {
	CoresignalEndpointInputs,
	CoresignalEndpointOutputs,
	CoresignalJsonValue,
	CoresignalOperationId,
} from './endpoints/types';
export {
	CoresignalEndpointInputSchemas,
	CoresignalEndpointOutputSchemas,
} from './endpoints/types';
