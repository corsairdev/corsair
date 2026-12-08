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
import type { LightspeedRetailAuthOptions } from './auth';
import {
	checkLightspeedRetailStoredPairing,
	lightspeedRetailCallStore,
	lightspeedretailAccountFields,
	resolveLightspeedRetailTarget,
	storedStore,
} from './auth';
import { tryGetStoredKey } from './client';
import {
	lightspeedretailEndpointMeta as generatedEndpointMeta,
	lightspeedretailEndpointSchemas,
	lightspeedretailEndpointsNested,
} from './endpoints/catalog';
import type {
	LightspeedRetailEndpointInputs,
	LightspeedRetailEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { LightspeedRetailSchema } from './schema';
import {
	lightspeedretailWebhookSchemas,
	lightspeedretailWebhooks,
	matchLightspeedRetailTenantWebhook,
	matchLightspeedRetailWebhook,
	protectLightspeedRetailWebhookHooks,
} from './webhooks';

export type LightspeedRetailPluginOptions = LightspeedRetailAuthOptions & {
	authType?: PickAuth<'api_key'>;
	/** X-Series personal API token. */
	key?: string;
	hooks?: InternalLightspeedRetailPlugin['hooks'];
	webhookHooks?: InternalLightspeedRetailPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof lightspeedretailEndpointsNested>;
};

/**
 * One API key per connected account. The retailer prefix binds the personal token to its store, so the account stores it
 * beside the key (auth.ts reads it).
 */
export const lightspeedretailAuthConfig = {
	api_key: {
		account: lightspeedretailAccountFields,
	},
} as const satisfies PluginAuthConfig;

export type LightspeedRetailContext = CorsairPluginContext<
	typeof LightspeedRetailSchema,
	LightspeedRetailPluginOptions,
	undefined,
	typeof lightspeedretailAuthConfig
>;

export type LightspeedRetailKeyBuilderContext = KeyBuilderContext<
	LightspeedRetailPluginOptions,
	typeof lightspeedretailAuthConfig
>;

export type LightspeedRetailBoundEndpoints = BindEndpoints<
	typeof lightspeedretailEndpointsNested
>;

export type LightspeedRetailEndpoints = {
	[Id in keyof LightspeedRetailEndpointOutputs]: CorsairEndpoint<
		LightspeedRetailContext,
		LightspeedRetailEndpointInputs[Id],
		LightspeedRetailEndpointOutputs[Id]
	>;
};

export { lightspeedretailEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const lightspeedretailEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof lightspeedretailEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseLightspeedRetailPlugin<
	T extends LightspeedRetailPluginOptions,
> = CorsairPlugin<
	'lightspeedretail',
	typeof LightspeedRetailSchema,
	typeof lightspeedretailEndpointsNested,
	typeof lightspeedretailWebhooks,
	T,
	typeof defaultAuthType,
	typeof lightspeedretailAuthConfig
>;

export type InternalLightspeedRetailPlugin =
	BaseLightspeedRetailPlugin<LightspeedRetailPluginOptions>;

export type ExternalLightspeedRetailPlugin<
	T extends LightspeedRetailPluginOptions,
> = BaseLightspeedRetailPlugin<T>;

export function lightspeedretail<const T extends LightspeedRetailPluginOptions>(
	// Safe: every LightspeedRetailPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: LightspeedRetailPluginOptions &
		T = {} as LightspeedRetailPluginOptions & T,
): ExternalLightspeedRetailPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'lightspeedretail',
		schema: LightspeedRetailSchema,
		options: options,
		hooks: options.hooks,
		endpoints: lightspeedretailEndpointsNested,
		webhooks: lightspeedretailWebhooks,
		webhookSchemas: lightspeedretailWebhookSchemas,
		webhookHooks: protectLightspeedRetailWebhookHooks(options.webhookHooks),
		authConfig: lightspeedretailAuthConfig,
		endpointMeta: lightspeedretailEndpointMeta,
		endpointSchemas: lightspeedretailEndpointSchemas,
		pluginWebhookMatcher: matchLightspeedRetailWebhook,
		pluginTenantWebhookMatcher: matchLightspeedRetailTenantWebhook,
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
		keyBuilder: async (
			ctx: LightspeedRetailKeyBuilderContext & {
				[lightspeedRetailCallStore]?: string;
			},
			source,
		) => {
			const isDefaultTenant = (ctx.tenantId ?? 'default') === 'default';
			const localOptions = isDefaultTenant ? options : {};
			if (source === 'webhook') {
				const secret =
					(isDefaultTenant ? options.webhookSecret?.trim() : undefined) ||
					(await tryGetStoredKey(() => ctx.keys?.get_webhook_signature()));
				if (!secret)
					throw new AuthMissingError('lightspeedretail', 'webhook_signature');
				return secret;
			}
			if (isDefaultTenant && options.key) {
				// Fails fast (AuthMissingError) when the site the key belongs to is not set.
				await resolveLightspeedRetailTarget({
					key: options.key,
					options,
					keys: ctx.keys,
				});
				return options.key;
			}

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			// Concurrent getters share one account-row read in core.
			const [storedKey, store] = await Promise.all([
				tryGetStoredKey(() => ctx.keys?.get_api_key()),
				storedStore(ctx.keys),
			]);
			if (!storedKey) throw new AuthMissingError('lightspeedretail', 'api_key');
			ctx[lightspeedRetailCallStore] = checkLightspeedRetailStoredPairing(
				localOptions,
				store,
			);
			return storedKey;
		},
	} satisfies InternalLightspeedRetailPlugin;
}

export {
	createLightspeedRetailOperation,
	getLightspeedRetailInputSchema,
	getLightspeedRetailOutputSchema,
	LIGHTSPEEDRETAIL_OPERATION_IDS,
} from './endpoints';
export type {
	LightspeedRetailEndpointInputs,
	LightspeedRetailEndpointOutputs,
	LightspeedRetailJsonValue,
	LightspeedRetailOperationId,
} from './endpoints/types';
export {
	LightspeedRetailEndpointInputSchemas,
	LightspeedRetailEndpointOutputSchemas,
} from './endpoints/types';
