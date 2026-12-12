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
import {
	createManagedPricingCredentialCache,
	resolveManagedPricingApiKey,
} from 'corsair/hub';
import { tryGetStoredKey } from './client';
import {
	blitzapiEndpointSchemas,
	blitzapiEndpointsNested,
	blitzapiEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	BlitzApiEndpointInputs,
	BlitzApiEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { BlitzApiSchema } from './schema';

export type BlitzApiPluginOptions = {
	/**
	 * `managed_pricing` runs searches and enrichment on Corsair's BlitzAPI key,
	 * billed in Corsair credits by the records each call returns.
	 */
	authType?: PickAuth<'api_key' | 'managed_pricing'>;
	/** BlitzAPI key from the vendor dashboard. */
	key?: string;
	hooks?: InternalBlitzApiPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof blitzapiEndpointsNested>;
};

/** One API key per connected account, sent in the `x-api-key` header. */
export const blitzapiAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type BlitzApiContext = CorsairPluginContext<
	typeof BlitzApiSchema,
	BlitzApiPluginOptions,
	undefined,
	typeof blitzapiAuthConfig
>;

export type BlitzApiKeyBuilderContext = KeyBuilderContext<
	BlitzApiPluginOptions,
	typeof blitzapiAuthConfig
>;

export type BlitzApiBoundEndpoints = BindEndpoints<
	typeof blitzapiEndpointsNested
>;

export type BlitzApiEndpoints = {
	[Id in keyof BlitzApiEndpointOutputs]: CorsairEndpoint<
		BlitzApiContext,
		BlitzApiEndpointInputs[Id],
		BlitzApiEndpointOutputs[Id]
	>;
};

export { blitzapiEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const blitzapiEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof blitzapiEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

const blitzapiManagedPricingCache = createManagedPricingCredentialCache();

export type BaseBlitzApiPlugin<T extends BlitzApiPluginOptions> = CorsairPlugin<
	'blitzapi',
	typeof BlitzApiSchema,
	typeof blitzapiEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof blitzapiAuthConfig
>;

export type InternalBlitzApiPlugin = BaseBlitzApiPlugin<BlitzApiPluginOptions>;

export type ExternalBlitzApiPlugin<T extends BlitzApiPluginOptions> =
	BaseBlitzApiPlugin<T>;

export function blitzapi<const T extends BlitzApiPluginOptions>(
	// Safe: every BlitzApiPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: BlitzApiPluginOptions & T = {} as BlitzApiPluginOptions & T,
): ExternalBlitzApiPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	if (options.authType === 'managed_pricing' && options.key) {
		throw new Error(
			"blitzapi: `key` can't be used with authType 'managed_pricing', which runs on Corsair's BlitzAPI key. Drop `key`, or use authType 'api_key' to call BlitzAPI with your own key.",
		);
	}
	return {
		id: 'blitzapi',
		schema: BlitzApiSchema,
		options: options,
		hooks: options.hooks,
		endpoints: blitzapiEndpointsNested,
		webhooks: {},
		authConfig: blitzapiAuthConfig,
		endpointMeta: blitzapiEndpointMeta,
		endpointSchemas: blitzapiEndpointSchemas,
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
		keyBuilder: async (ctx: BlitzApiKeyBuilderContext, source) => {
			if (
				source !== 'endpoint' ||
				ctx.meteredOperationId === 'account.listChangelog'
			)
				return '';
			if ((ctx.tenantId ?? 'default') === 'default' && options.key)
				return options.key;
			if (ctx.authType === 'managed_pricing') {
				return resolveManagedPricingApiKey(ctx, {
					plugin: 'blitzapi',
					cache: blitzapiManagedPricingCache,
					operation: ctx.meteredOperationId,
				});
			}

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('blitzapi', 'api_key');
			return storedKey;
		},
	} satisfies InternalBlitzApiPlugin;
}

export {
	BLITZAPI_OPERATION_IDS,
	createBlitzApiOperation,
	getBlitzApiInputSchema,
	getBlitzApiOutputSchema,
} from './endpoints';
export type {
	BlitzApiEndpointInputs,
	BlitzApiEndpointOutputs,
	BlitzApiJsonValue,
	BlitzApiOperationId,
} from './endpoints/types';
export {
	BlitzApiEndpointInputSchemas,
	BlitzApiEndpointOutputSchemas,
} from './endpoints/types';
