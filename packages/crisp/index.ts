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
import type { CrispAuthOptions } from './auth';
import { crispAccountFields, resolveCrispTarget } from './auth';
import { tryGetStoredKey } from './client';
import {
	crispEndpointSchemas,
	crispEndpointsNested,
	crispEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	CrispEndpointInputs,
	CrispEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { CrispSchema } from './schema';
import {
	crispWebhookSchemas,
	crispWebhooks,
	hasCrispSignature,
	matchCrispTenant,
} from './webhooks';

export type CrispPluginOptions = CrispAuthOptions & {
	authType?: PickAuth<'api_key'>;
	/** A Crisp website or plugin identifier and key combined as identifier:key. */
	key?: string;
	hooks?: InternalCrispPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof crispEndpointsNested>;
};

/**
 * One API key per connected account. The API uses api.crisp.chat so the account stores it
 * beside the key (auth.ts reads it).
 */
export const crispAuthConfig = {
	api_key: {
		account: crispAccountFields,
	},
} as const satisfies PluginAuthConfig;

export type CrispContext = CorsairPluginContext<
	typeof CrispSchema,
	CrispPluginOptions,
	undefined,
	typeof crispAuthConfig
>;

export type CrispKeyBuilderContext = KeyBuilderContext<
	CrispPluginOptions,
	typeof crispAuthConfig
>;

export type CrispBoundEndpoints = BindEndpoints<typeof crispEndpointsNested>;

export type CrispEndpoints = {
	[Id in keyof CrispEndpointOutputs]: CorsairEndpoint<
		CrispContext,
		CrispEndpointInputs[Id],
		CrispEndpointOutputs[Id]
	>;
};

export { crispEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const crispEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof crispEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseCrispPlugin<T extends CrispPluginOptions> = CorsairPlugin<
	'crisp',
	typeof CrispSchema,
	typeof crispEndpointsNested,
	typeof crispWebhooks,
	T,
	typeof defaultAuthType,
	typeof crispAuthConfig
>;

export type InternalCrispPlugin = BaseCrispPlugin<CrispPluginOptions>;

export type ExternalCrispPlugin<T extends CrispPluginOptions> =
	BaseCrispPlugin<T>;

export function crisp<const T extends CrispPluginOptions>(
	// Safe: every CrispPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: CrispPluginOptions & T = {} as CrispPluginOptions & T,
): ExternalCrispPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'crisp',
		schema: CrispSchema,
		options: options,
		hooks: options.hooks,
		endpoints: crispEndpointsNested,
		webhooks: crispWebhooks,
		webhookSchemas: crispWebhookSchemas,
		authConfig: crispAuthConfig,
		endpointMeta: crispEndpointMeta,
		endpointSchemas: crispEndpointSchemas,
		pluginWebhookMatcher: hasCrispSignature,
		pluginTenantWebhookMatcher: matchCrispTenant,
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
		keyBuilder: async (ctx: CrispKeyBuilderContext, source) => {
			if (source === 'webhook') {
				return (
					(ctx.tenantId === 'default' ? options.webhookSecret : undefined) ??
					(await tryGetStoredKey(() => ctx.keys?.get_webhook_signature())) ??
					''
				);
			}
			if (ctx.tenantId === 'default' && options.key) {
				// Fails fast (AuthMissingError) when the site the key belongs to is not set.
				await resolveCrispTarget({ key: options.key, options, keys: ctx.keys });
				return options.key;
			}

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('crisp', 'api_key');
			// A stored key belongs to the stored site: a site option pointing
			// elsewhere would hand it to another host, so that needs its own key.
			await resolveCrispTarget({ key: storedKey, options, keys: ctx.keys });
			return storedKey;
		},
	} satisfies InternalCrispPlugin;
}

export {
	CRISP_OPERATION_IDS,
	createCrispOperation,
	getCrispInputSchema,
	getCrispOutputSchema,
} from './endpoints';
export type {
	CrispEndpointInputs,
	CrispEndpointOutputs,
	CrispJsonValue,
	CrispOperationId,
} from './endpoints/types';
export {
	CrispEndpointInputSchemas,
	CrispEndpointOutputSchemas,
} from './endpoints/types';
