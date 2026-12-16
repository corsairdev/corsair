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
import type { BlandaiRegion } from './client';
import { tryGetStoredKey } from './client';
import {
	blandaiEndpointSchemas,
	blandaiEndpointsNested,
	blandaiEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	BlandaiEndpointInputs,
	BlandaiEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { BlandaiSchema } from './schema';
import {
	blandaiWebhookSchemas,
	blandaiWebhooksNested,
	matchBlandaiWebhook,
} from './webhooks';

export type BlandaiPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** A Bland API key, sent as the `Authorization` header (the key itself, no `Bearer` prefix). Create one in the Bland dashboard under Settings > API keys (https://app.bland.ai). Bland's regions (US, EU, Canada, Asia) are separate deployments with separate keys; an account outside the US stores its `region` (`eu`, `ca` or `asia`) with the key. */
	key?: string;
	/**
	 * Override the Bland API base URL for the default tenant, for example to use a proxy.
	 */
	baseUrl?: string;
	/**
	 * The default tenant's Bland region: `us` (https://api.bland.ai, the
	 * default), `eu`, `ca` or `asia`. Each region is a separate deployment
	 * with its own keys. Other tenants store `region` with their key.
	 */
	region?: BlandaiRegion;
	/**
	 * The default tenant's webhook signing secret (Settings > Keys > Replace
	 * Secret in the Bland dashboard). Bland signs each delivery with it
	 * (`X-Webhook-Signature`). Other tenants store theirs with
	 * keys.set_webhook_signature.
	 */
	webhookSecret?: string;
	hooks?: InternalBlandaiPlugin['hooks'];
	webhookHooks?: InternalBlandaiPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof blandaiEndpointsNested>;
};

/**
 * One API key per connected account, sent in the `Authorization` header.
 * `region` holds the account's Bland region when it is not the US (`eu`,
 * `ca` or `asia`). Call webhooks name no organization: they route by the
 * `tenantId` on the webhook URL.
 */
export const blandaiAuthConfig = {
	api_key: {
		account: ['region'] as const,
	},
} as const satisfies PluginAuthConfig;

export type BlandaiContext = CorsairPluginContext<
	typeof BlandaiSchema,
	BlandaiPluginOptions,
	undefined,
	typeof blandaiAuthConfig
>;

export type BlandaiKeyBuilderContext = KeyBuilderContext<
	BlandaiPluginOptions,
	typeof blandaiAuthConfig
>;

export type BlandaiBoundEndpoints = BindEndpoints<
	typeof blandaiEndpointsNested
>;

export type BlandaiEndpoints = {
	[Id in keyof BlandaiEndpointOutputs]: CorsairEndpoint<
		BlandaiContext,
		BlandaiEndpointInputs[Id],
		BlandaiEndpointOutputs[Id]
	>;
};

export { blandaiEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const blandaiEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof blandaiEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseBlandaiPlugin<T extends BlandaiPluginOptions> = CorsairPlugin<
	'blandai',
	typeof BlandaiSchema,
	typeof blandaiEndpointsNested,
	typeof blandaiWebhooksNested,
	T,
	typeof defaultAuthType,
	typeof blandaiAuthConfig
>;

export type InternalBlandaiPlugin = BaseBlandaiPlugin<BlandaiPluginOptions>;

export type ExternalBlandaiPlugin<T extends BlandaiPluginOptions> =
	BaseBlandaiPlugin<T>;

export function blandai<const T extends BlandaiPluginOptions>(
	// Safe: every BlandaiPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: BlandaiPluginOptions & T = {} as BlandaiPluginOptions & T,
): ExternalBlandaiPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'blandai',
		schema: BlandaiSchema,
		options: options,
		hooks: options.hooks,
		webhookHooks: options.webhookHooks,
		endpoints: blandaiEndpointsNested,
		webhooks: blandaiWebhooksNested,
		webhookSchemas: blandaiWebhookSchemas,
		authConfig: blandaiAuthConfig,
		endpointMeta: blandaiEndpointMeta,
		endpointSchemas: blandaiEndpointSchemas,
		pluginWebhookMatcher: matchBlandaiWebhook,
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
		keyBuilder: async (ctx: BlandaiKeyBuilderContext, source) => {
			if (source === 'webhook') {
				// The default tenant may pass its secret as an option; every other
				// tenant uses its own stored one. An empty secret fails closed.
				const fromOptions = options.webhookSecret?.trim();
				if (ctx.tenantId === 'default' && fromOptions) return fromOptions;
				const stored = await tryGetStoredKey(() =>
					ctx.keys?.get_webhook_signature(),
				);
				return stored?.trim() ?? '';
			}
			if (source !== 'endpoint') return '';
			if (ctx.tenantId === 'default' && options.key) return options.key;

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('blandai', 'api_key');
			return storedKey;
		},
	} satisfies InternalBlandaiPlugin;
}

export type { BlandaiRegion } from './client';
export { BLANDAI_REGION_BASES, resolveBlandaiBaseUrl } from './client';
export {
	BLANDAI_OPERATION_IDS,
	createBlandaiOperation,
	getBlandaiInputSchema,
	getBlandaiOutputSchema,
} from './endpoints';
export type {
	BlandaiEndpointInputs,
	BlandaiEndpointOutputs,
	BlandaiJsonValue,
	BlandaiOperationId,
} from './endpoints/types';
export {
	BlandaiEndpointInputSchemas,
	BlandaiEndpointOutputSchemas,
} from './endpoints/types';
export type {
	BlandaiCallCompletedPayload,
	BlandaiCallFollowUpPayload,
	BlandaiCallLiveEventPayload,
} from './webhooks';
export { verifyBlandaiWebhookSignature } from './webhooks';
