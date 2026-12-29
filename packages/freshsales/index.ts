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
	freshsalesEndpointSchemas,
	freshsalesEndpointsNested,
	freshsalesEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	FreshsalesEndpointInputs,
	FreshsalesEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { FreshsalesSchema } from './schema';

export type FreshsalesPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** A Freshsales API key from your profile. */
	key?: string;
	/**
	 * Freshsales uses the tenant host at myfreshworks.com/crm/sales.
	 */
	companyDomain?: string;
	hooks?: InternalFreshsalesPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof freshsalesEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const freshsalesAuthConfig = {
	api_key: { account: ['company_domain'] as const },
} as const satisfies PluginAuthConfig;

export type FreshsalesContext = CorsairPluginContext<
	typeof FreshsalesSchema,
	FreshsalesPluginOptions,
	undefined,
	typeof freshsalesAuthConfig
>;

export type FreshsalesKeyBuilderContext = KeyBuilderContext<
	FreshsalesPluginOptions,
	typeof freshsalesAuthConfig
>;

export type FreshsalesBoundEndpoints = BindEndpoints<
	typeof freshsalesEndpointsNested
>;

export type FreshsalesEndpoints = {
	[Id in keyof FreshsalesEndpointOutputs]: CorsairEndpoint<
		FreshsalesContext,
		FreshsalesEndpointInputs[Id],
		FreshsalesEndpointOutputs[Id]
	>;
};

export { freshsalesEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const freshsalesEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof freshsalesEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseFreshsalesPlugin<T extends FreshsalesPluginOptions> =
	CorsairPlugin<
		'freshsales',
		typeof FreshsalesSchema,
		typeof freshsalesEndpointsNested,
		{},
		T,
		typeof defaultAuthType,
		typeof freshsalesAuthConfig
	>;

export type InternalFreshsalesPlugin =
	BaseFreshsalesPlugin<FreshsalesPluginOptions>;

export type ExternalFreshsalesPlugin<T extends FreshsalesPluginOptions> =
	BaseFreshsalesPlugin<T>;

export function freshsales<const T extends FreshsalesPluginOptions>(
	// Safe: every FreshsalesPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: FreshsalesPluginOptions & T = {} as FreshsalesPluginOptions &
		T,
): ExternalFreshsalesPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'freshsales',
		schema: FreshsalesSchema,
		options: options,
		hooks: options.hooks,
		endpoints: freshsalesEndpointsNested,
		webhooks: {},
		authConfig: freshsalesAuthConfig,
		endpointMeta: freshsalesEndpointMeta,
		endpointSchemas: freshsalesEndpointSchemas,
		pluginWebhookMatcher: () => false,
		errorHandlers: (() => {
			// Core uses the first handler whose matcher accepts the error, and
			// DEFAULT matches everything, so DEFAULT always goes last; otherwise
			// it would shadow a handler a caller adds through options.
			const { DEFAULT: builtInDefault, ...specificDefaults } = errorHandlers;
			const { DEFAULT: callerDefault, ...callerHandlers } =
				options.errorHandlers || {};
			return {
				...specificDefaults,
				...callerHandlers,
				DEFAULT: callerDefault || builtInDefault,
			};
		})(),
		keyBuilder: async (ctx: FreshsalesKeyBuilderContext, source) => {
			const local =
				(ctx.tenantId ?? 'default') === 'default' ? options : undefined;
			if (source !== 'endpoint') return '';
			if (local?.key) return local.key;

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('freshsales', 'api_key');
			return storedKey;
		},
	} satisfies InternalFreshsalesPlugin;
}

export {
	createFreshsalesOperation,
	FRESHSALES_OPERATION_IDS,
	getFreshsalesInputSchema,
	getFreshsalesOutputSchema,
} from './endpoints';
export type {
	FreshsalesEndpointInputs,
	FreshsalesEndpointOutputs,
	FreshsalesJsonValue,
	FreshsalesOperationId,
} from './endpoints/types';
export {
	FreshsalesEndpointInputSchemas,
	FreshsalesEndpointOutputSchemas,
} from './endpoints/types';
