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
	meshyEndpointMeta as generatedEndpointMeta,
	meshyEndpointSchemas,
	meshyEndpointsNested,
} from './endpoints/catalog';
import type {
	MeshyEndpointInputs,
	MeshyEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { MeshySchema } from './schema';
import {
	matchMeshyTenantWebhook,
	matchMeshyWebhook,
	meshyWebhookSchemas,
	meshyWebhooksNested,
} from './webhooks';

export type MeshyPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** A Meshy API key (`msy_...`), sent as a Bearer token. Create keys at https://www.meshy.ai/developers/keys; Free accounts can't create API keys. The access token of a Meshy CLI sign-in (`meshy auth login`) is accepted the same way. A team API key runs as the team owner and uses the team's credits and limits. */
	key?: string;
	/**
	 * Override the Meshy API base URL for the default tenant, for example to use a proxy.
	 */
	baseUrl?: string;
	/**
	 * The default tenant's webhook secret, shown when the webhook was created
	 * on Meshy's Webhooks page. Meshy sends it in every delivery's
	 * `X-MESHY-API-WEBHOOK-SECRET-KEY` header. Other tenants store theirs with
	 * keys.set_webhook_signature.
	 */
	webhookSecret?: string;
	hooks?: InternalMeshyPlugin['hooks'];
	webhookHooks?: InternalMeshyPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof meshyEndpointsNested>;
};

/**
 * One API key per connected account, sent in the `Authorization` header.
 * `tenant_external_id` holds the Meshy user ID that webhook deliveries carry
 * (`X-MESHY-API-WEBHOOK-USER-ID`), which routes a delivery whose URL names no
 * tenant.
 */
export const meshyAuthConfig = {
	api_key: {
		account: ['tenant_external_id'] as const,
	},
} as const satisfies PluginAuthConfig;

export type MeshyContext = CorsairPluginContext<
	typeof MeshySchema,
	MeshyPluginOptions,
	undefined,
	typeof meshyAuthConfig
>;

export type MeshyKeyBuilderContext = KeyBuilderContext<
	MeshyPluginOptions,
	typeof meshyAuthConfig
>;

export type MeshyBoundEndpoints = BindEndpoints<typeof meshyEndpointsNested>;

export type MeshyEndpoints = {
	[Id in keyof MeshyEndpointOutputs]: CorsairEndpoint<
		MeshyContext,
		MeshyEndpointInputs[Id],
		MeshyEndpointOutputs[Id]
	>;
};

export { meshyEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const meshyEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof meshyEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseMeshyPlugin<T extends MeshyPluginOptions> = CorsairPlugin<
	'meshy',
	typeof MeshySchema,
	typeof meshyEndpointsNested,
	typeof meshyWebhooksNested,
	T,
	typeof defaultAuthType,
	typeof meshyAuthConfig
>;

export type InternalMeshyPlugin = BaseMeshyPlugin<MeshyPluginOptions>;

export type ExternalMeshyPlugin<T extends MeshyPluginOptions> =
	BaseMeshyPlugin<T>;

export function meshy<const T extends MeshyPluginOptions>(
	// Safe: every MeshyPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: MeshyPluginOptions & T = {} as MeshyPluginOptions & T,
): ExternalMeshyPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'meshy',
		schema: MeshySchema,
		options: options,
		hooks: options.hooks,
		webhookHooks: options.webhookHooks,
		endpoints: meshyEndpointsNested,
		webhooks: meshyWebhooksNested,
		webhookSchemas: meshyWebhookSchemas,
		authConfig: meshyAuthConfig,
		endpointMeta: meshyEndpointMeta,
		endpointSchemas: meshyEndpointSchemas,
		pluginWebhookMatcher: matchMeshyWebhook,
		pluginTenantWebhookMatcher: matchMeshyTenantWebhook,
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
		keyBuilder: async (ctx: MeshyKeyBuilderContext, source) => {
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
			if (!storedKey) throw new AuthMissingError('meshy', 'api_key');
			return storedKey;
		},
	} satisfies InternalMeshyPlugin;
}

export {
	createMeshyOperation,
	getMeshyInputSchema,
	getMeshyOutputSchema,
	MESHY_OPERATION_IDS,
} from './endpoints';
export type {
	MeshyEndpointInputs,
	MeshyEndpointOutputs,
	MeshyJsonValue,
	MeshyOperationId,
} from './endpoints/types';
export {
	MeshyEndpointInputSchemas,
	MeshyEndpointOutputSchemas,
} from './endpoints/types';
export type { MeshyTaskWebhookPayload } from './webhooks';
