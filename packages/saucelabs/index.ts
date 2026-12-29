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
import type { SauceLabsAuthOptions } from './auth';
import { resolveSauceLabsTarget, saucelabsAccountFields } from './auth';
import { tryGetStoredKey } from './client';
import {
	saucelabsEndpointMeta as generatedEndpointMeta,
	saucelabsEndpointSchemas,
	saucelabsEndpointsNested,
} from './endpoints/catalog';
import type {
	SauceLabsEndpointInputs,
	SauceLabsEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { SauceLabsSchema } from './schema';

export type SauceLabsPluginOptions = SauceLabsAuthOptions & {
	authType?: PickAuth<'api_key'>;
	/** Sauce Labs username and access key as "username:access_key" (User settings > Access key). */
	key?: string;
	hooks?: InternalSauceLabsPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof saucelabsEndpointsNested>;
};

/**
 * One API key per connected account. The account's data center: https://api.<region>.saucelabs.com so the account stores it
 * beside the key (auth.ts reads it).
 */
export const saucelabsAuthConfig = {
	api_key: {
		account: saucelabsAccountFields,
	},
} as const satisfies PluginAuthConfig;

export type SauceLabsContext = CorsairPluginContext<
	typeof SauceLabsSchema,
	SauceLabsPluginOptions,
	undefined,
	typeof saucelabsAuthConfig
>;

export type SauceLabsKeyBuilderContext = KeyBuilderContext<
	SauceLabsPluginOptions,
	typeof saucelabsAuthConfig
>;

export type SauceLabsBoundEndpoints = BindEndpoints<
	typeof saucelabsEndpointsNested
>;

export type SauceLabsEndpoints = {
	[Id in keyof SauceLabsEndpointOutputs]: CorsairEndpoint<
		SauceLabsContext,
		SauceLabsEndpointInputs[Id],
		SauceLabsEndpointOutputs[Id]
	>;
};

export { saucelabsEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const saucelabsEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof saucelabsEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseSauceLabsPlugin<T extends SauceLabsPluginOptions> =
	CorsairPlugin<
		'saucelabs',
		typeof SauceLabsSchema,
		typeof saucelabsEndpointsNested,
		{},
		T,
		typeof defaultAuthType,
		typeof saucelabsAuthConfig
	>;

export type InternalSauceLabsPlugin =
	BaseSauceLabsPlugin<SauceLabsPluginOptions>;

export type ExternalSauceLabsPlugin<T extends SauceLabsPluginOptions> =
	BaseSauceLabsPlugin<T>;

export function saucelabs<const T extends SauceLabsPluginOptions>(
	// Safe: every SauceLabsPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: SauceLabsPluginOptions & T = {} as SauceLabsPluginOptions &
		T,
): ExternalSauceLabsPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'saucelabs',
		schema: SauceLabsSchema,
		options: options,
		hooks: options.hooks,
		endpoints: saucelabsEndpointsNested,
		webhooks: {},
		authConfig: saucelabsAuthConfig,
		endpointMeta: saucelabsEndpointMeta,
		endpointSchemas: saucelabsEndpointSchemas,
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
		keyBuilder: async (ctx: SauceLabsKeyBuilderContext, source) => {
			const tenantOptions: SauceLabsPluginOptions =
				ctx.tenantId === undefined || ctx.tenantId === 'default' ? options : {};
			if (source !== 'endpoint') return '';
			if (tenantOptions.key) {
				// Fails fast (AuthMissingError) when the key cannot be used as configured.
				await resolveSauceLabsTarget({
					key: tenantOptions.key,
					options: tenantOptions,
					keys: ctx.keys,
				});
				return tenantOptions.key;
			}

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('saucelabs', 'api_key');
			await resolveSauceLabsTarget({
				key: storedKey,
				options: tenantOptions,
				keys: ctx.keys,
			});
			return storedKey;
		},
	} satisfies InternalSauceLabsPlugin;
}

export {
	createSauceLabsOperation,
	getSauceLabsInputSchema,
	getSauceLabsOutputSchema,
	SAUCELABS_OPERATION_IDS,
} from './endpoints';
export type {
	SauceLabsEndpointInputs,
	SauceLabsEndpointOutputs,
	SauceLabsJsonValue,
	SauceLabsOperationId,
} from './endpoints/types';
export {
	SauceLabsEndpointInputSchemas,
	SauceLabsEndpointOutputSchemas,
} from './endpoints/types';
