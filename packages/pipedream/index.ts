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
import type { PipedreamEnvironment } from './auth';
import { pipedreamEnvironment } from './auth';
import { tryGetStoredKey } from './client';
import {
	pipedreamEndpointMeta as generatedEndpointMeta,
	pipedreamEndpointSchemas,
	pipedreamEndpointsNested,
} from './endpoints/catalog';
import type {
	PipedreamEndpointInputs,
	PipedreamEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { PipedreamSchema } from './schema';
import {
	matchPipedreamTenantWebhook,
	matchPipedreamWebhook,
	pipedreamWebhookSchemas,
	pipedreamWebhooks,
} from './webhooks';

export type PipedreamPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/**
	 * The client secret of the workspace's OAuth client (Pipedream: workspace
	 * settings > API > OAuth clients); with `clientId` it is exchanged for a
	 * Bearer token. Default tenant only; every other tenant uses its stored
	 * `api_key`.
	 */
	key?: string;
	/** The OAuth client ID. Default tenant only (stored: `client_id`). */
	clientId?: string;
	/**
	 * The Connect project environment calls act in: `production` (the
	 * default) or `development`. Default tenant only (stored: `environment`).
	 */
	environment?: PipedreamEnvironment;
	/**
	 * The signing key of the project webhook (projectEnvironment.updateWebhook
	 * returns it), used whole. Default tenant only (stored:
	 * `webhook_signature`).
	 */
	webhookSecret?: string;
	hooks?: InternalPipedreamPlugin['hooks'];
	webhookHooks?: InternalPipedreamPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof pipedreamEndpointsNested>;
};

/**
 * One workspace OAuth client per connected account: the client secret
 * (`api_key`) and ID (`client_id`), the project environment its calls act in
 * (`environment`: production unless it says development), the Connect project
 * whose trigger events it receives (`project_id`) and that project webhook's
 * signing key (`webhook_signature`).
 */
export const pipedreamAuthConfig = {
	api_key: {
		account: [
			'client_id',
			'environment',
			'project_id',
			'webhook_signature',
		] as const,
	},
} as const satisfies PluginAuthConfig;

export type PipedreamContext = CorsairPluginContext<
	typeof PipedreamSchema,
	PipedreamPluginOptions,
	undefined,
	typeof pipedreamAuthConfig
>;

export type PipedreamKeyBuilderContext = KeyBuilderContext<
	PipedreamPluginOptions,
	typeof pipedreamAuthConfig
>;

export type PipedreamBoundEndpoints = BindEndpoints<
	typeof pipedreamEndpointsNested
>;

export type PipedreamEndpoints = {
	[Id in keyof PipedreamEndpointOutputs]: CorsairEndpoint<
		PipedreamContext,
		PipedreamEndpointInputs[Id],
		PipedreamEndpointOutputs[Id]
	>;
};

export { pipedreamEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const pipedreamEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof pipedreamEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BasePipedreamPlugin<T extends PipedreamPluginOptions> =
	CorsairPlugin<
		'pipedream',
		typeof PipedreamSchema,
		typeof pipedreamEndpointsNested,
		typeof pipedreamWebhooks,
		T,
		typeof defaultAuthType,
		typeof pipedreamAuthConfig
	>;

export type InternalPipedreamPlugin =
	BasePipedreamPlugin<PipedreamPluginOptions>;

export type ExternalPipedreamPlugin<T extends PipedreamPluginOptions> =
	BasePipedreamPlugin<T>;

export function pipedream<const T extends PipedreamPluginOptions>(
	// Safe: every PipedreamPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: PipedreamPluginOptions & T = {} as PipedreamPluginOptions &
		T,
): ExternalPipedreamPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'pipedream',
		schema: PipedreamSchema,
		options: options,
		hooks: options.hooks,
		endpoints: pipedreamEndpointsNested,
		webhooks: pipedreamWebhooks,
		webhookSchemas: pipedreamWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: pipedreamAuthConfig,
		endpointMeta: pipedreamEndpointMeta,
		endpointSchemas: pipedreamEndpointSchemas,
		pluginWebhookMatcher: matchPipedreamWebhook,
		pluginTenantWebhookMatcher: matchPipedreamTenantWebhook,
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
		keyBuilder: async (ctx: PipedreamKeyBuilderContext, source) => {
			// Plugin options belong to the default tenant; every other tenant uses
			// its own stored values.
			const local =
				(ctx.tenantId ?? 'default') === 'default' ? options : undefined;
			if (source === 'webhook') {
				if (local?.webhookSecret) return local.webhookSecret;
				const secret = await tryGetStoredKey(() =>
					ctx.keys?.get_webhook_signature(),
				);
				if (!secret?.trim()) {
					throw new AuthMissingError('pipedream', 'webhook_signature');
				}
				return secret;
			}
			if (source !== 'endpoint') return '';
			// The client secret, its ID and the environment come whole from one
			// place, so an option never pairs with another login's stored half.
			const fromOptions = Boolean(local?.key || local?.clientId);
			const clientSecret = fromOptions
				? local?.key
				: await tryGetStoredKey(() => ctx.keys?.get_api_key());
			const clientId = fromOptions
				? local?.clientId
				: await tryGetStoredKey(() => ctx.keys?.get_client_id());
			const environment = fromOptions
				? local?.environment
				: await tryGetStoredKey(() => ctx.keys?.get_environment());
			// No login configured: AuthMissingError makes core ask the tenant to connect.
			if (!clientSecret || !clientId) {
				throw new AuthMissingError(
					'pipedream',
					'api_key',
					'Pipedream calls need the OAuth client ID (client_id) and client secret (api_key) on the account.',
				);
			}
			return JSON.stringify({
				clientId,
				clientSecret,
				environment: pipedreamEnvironment(environment),
			});
		},
	} satisfies InternalPipedreamPlugin;
}

export type { PipedreamEnvironment } from './auth';
export { clearPipedreamTokens, PIPEDREAM_TOKEN_URL } from './auth';
export {
	createPipedreamOperation,
	getPipedreamInputSchema,
	getPipedreamOutputSchema,
	PIPEDREAM_OPERATION_IDS,
} from './endpoints';
export type {
	PipedreamEndpointInputs,
	PipedreamEndpointOutputs,
	PipedreamJsonValue,
	PipedreamOperationId,
} from './endpoints/types';
export {
	PipedreamEndpointInputSchemas,
	PipedreamEndpointOutputSchemas,
} from './endpoints/types';
export {
	PIPEDREAM_PROXY_OPERATIONS,
	pipedreamProxyHeaders,
	pipedreamProxyUrl64,
} from './proxy';
export { withoutPipedreamSecrets } from './secrets';
export type { PipedreamTriggerEventPayload } from './webhooks';
export {
	PIPEDREAM_SIGNATURE_TOLERANCE_SECONDS,
	pipedreamWebhookSchemas,
	pipedreamWebhooks,
	verifyPipedreamSignature,
} from './webhooks';
