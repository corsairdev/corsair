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
	freshserviceEndpointSchemas,
	freshserviceEndpointsNested,
	freshserviceEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	FreshserviceEndpointInputs,
	FreshserviceEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { FreshserviceSchema } from './schema';

export type FreshservicePluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** A Freshservice API key from your profile. */
	key?: string;
	/**
	 * Freshservice uses the tenant host at freshservice.com.
	 */
	companyDomain?: string;
	hooks?: InternalFreshservicePlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof freshserviceEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const freshserviceAuthConfig = {
	api_key: { account: ['company_domain'] as const },
} as const satisfies PluginAuthConfig;

export type FreshserviceContext = CorsairPluginContext<
	typeof FreshserviceSchema,
	FreshservicePluginOptions,
	undefined,
	typeof freshserviceAuthConfig
>;

export type FreshserviceKeyBuilderContext = KeyBuilderContext<
	FreshservicePluginOptions,
	typeof freshserviceAuthConfig
>;

export type FreshserviceBoundEndpoints = BindEndpoints<
	typeof freshserviceEndpointsNested
>;

export type FreshserviceEndpoints = {
	[Id in keyof FreshserviceEndpointOutputs]: CorsairEndpoint<
		FreshserviceContext,
		FreshserviceEndpointInputs[Id],
		FreshserviceEndpointOutputs[Id]
	>;
};

export { freshserviceEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const freshserviceEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof freshserviceEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseFreshservicePlugin<T extends FreshservicePluginOptions> =
	CorsairPlugin<
		'freshservice',
		typeof FreshserviceSchema,
		typeof freshserviceEndpointsNested,
		{},
		T,
		typeof defaultAuthType,
		typeof freshserviceAuthConfig
	>;

export type InternalFreshservicePlugin =
	BaseFreshservicePlugin<FreshservicePluginOptions>;

export type ExternalFreshservicePlugin<T extends FreshservicePluginOptions> =
	BaseFreshservicePlugin<T>;

export function freshservice<const T extends FreshservicePluginOptions>(
	// Safe: every FreshservicePluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: FreshservicePluginOptions &
		T = {} as FreshservicePluginOptions & T,
): ExternalFreshservicePlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'freshservice',
		schema: FreshserviceSchema,
		options: options,
		hooks: options.hooks,
		endpoints: freshserviceEndpointsNested,
		webhooks: {},
		authConfig: freshserviceAuthConfig,
		endpointMeta: freshserviceEndpointMeta,
		endpointSchemas: freshserviceEndpointSchemas,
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
		keyBuilder: async (ctx: FreshserviceKeyBuilderContext, source) => {
			const local =
				(ctx.tenantId ?? 'default') === 'default' ? options : undefined;
			if (source !== 'endpoint') return '';
			if (local?.key) return local.key;

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('freshservice', 'api_key');
			return storedKey;
		},
	} satisfies InternalFreshservicePlugin;
}

export {
	createFreshserviceOperation,
	FRESHSERVICE_OPERATION_IDS,
	getFreshserviceInputSchema,
	getFreshserviceOutputSchema,
} from './endpoints';
export type {
	FreshserviceEndpointInputs,
	FreshserviceEndpointOutputs,
	FreshserviceJsonValue,
	FreshserviceOperationId,
} from './endpoints/types';
export {
	FreshserviceEndpointInputSchemas,
	FreshserviceEndpointOutputSchemas,
} from './endpoints/types';
