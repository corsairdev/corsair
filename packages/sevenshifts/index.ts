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
	sevenshiftsEndpointMeta as generatedEndpointMeta,
	sevenshiftsEndpointSchemas,
	sevenshiftsEndpointsNested,
} from './endpoints/catalog';
import type {
	SevenshiftsEndpointInputs,
	SevenshiftsEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { SevenshiftsSchema } from './schema';

export type SevenshiftsPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Company access token from 7shifts Developer Tools. */
	key?: string;
	hooks?: InternalSevenshiftsPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof sevenshiftsEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const sevenshiftsAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type SevenshiftsContext = CorsairPluginContext<
	typeof SevenshiftsSchema,
	SevenshiftsPluginOptions,
	undefined,
	typeof sevenshiftsAuthConfig
>;

export type SevenshiftsKeyBuilderContext = KeyBuilderContext<
	SevenshiftsPluginOptions,
	typeof sevenshiftsAuthConfig
>;

export type SevenshiftsBoundEndpoints = BindEndpoints<
	typeof sevenshiftsEndpointsNested
>;

export type SevenshiftsEndpoints = {
	[Id in keyof SevenshiftsEndpointOutputs]: CorsairEndpoint<
		SevenshiftsContext,
		SevenshiftsEndpointInputs[Id],
		SevenshiftsEndpointOutputs[Id]
	>;
};

export { sevenshiftsEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const sevenshiftsEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof sevenshiftsEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseSevenshiftsPlugin<T extends SevenshiftsPluginOptions> =
	CorsairPlugin<
		'sevenshifts',
		typeof SevenshiftsSchema,
		typeof sevenshiftsEndpointsNested,
		{},
		T,
		typeof defaultAuthType,
		typeof sevenshiftsAuthConfig
	>;

export type InternalSevenshiftsPlugin =
	BaseSevenshiftsPlugin<SevenshiftsPluginOptions>;

export type ExternalSevenshiftsPlugin<T extends SevenshiftsPluginOptions> =
	BaseSevenshiftsPlugin<T>;

export function sevenshifts<const T extends SevenshiftsPluginOptions>(
	// Safe: every SevenshiftsPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: SevenshiftsPluginOptions &
		T = {} as SevenshiftsPluginOptions & T,
): ExternalSevenshiftsPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'sevenshifts',
		schema: SevenshiftsSchema,
		options: options,
		hooks: options.hooks,
		endpoints: sevenshiftsEndpointsNested,
		webhooks: {},
		authConfig: sevenshiftsAuthConfig,
		endpointMeta: sevenshiftsEndpointMeta,
		endpointSchemas: sevenshiftsEndpointSchemas,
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
		keyBuilder: async (ctx: SevenshiftsKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			const key =
				storedKey ?? (ctx.tenantId === 'default' ? options.key : undefined);
			if (!key) throw new AuthMissingError('sevenshifts', 'api_key');
			return key;
		},
	} satisfies InternalSevenshiftsPlugin;
}

export {
	createSevenshiftsOperation,
	getSevenshiftsInputSchema,
	getSevenshiftsOutputSchema,
	SEVENSHIFTS_OPERATION_IDS,
} from './endpoints';
export type {
	SevenshiftsEndpointInputs,
	SevenshiftsEndpointOutputs,
	SevenshiftsJsonValue,
	SevenshiftsOperationId,
} from './endpoints/types';
export {
	SevenshiftsEndpointInputSchemas,
	SevenshiftsEndpointOutputSchemas,
} from './endpoints/types';
