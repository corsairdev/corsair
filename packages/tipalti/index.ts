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
import type { TipaltiAuthOptions } from './auth';
import { resolveTipaltiCredential, tipaltiAccountFields } from './auth';
import { tryGetStoredKey } from './client';
import {
	tipaltiEndpointMeta as generatedEndpointMeta,
	tipaltiEndpointSchemas,
	tipaltiEndpointsNested,
} from './endpoints/catalog';
import { tipaltiOperations } from './endpoints/manifest';
import type {
	TipaltiEndpointInputs,
	TipaltiEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { TipaltiSchema } from './schema';
import {
	matchTipaltiWebhook,
	tipaltiWebhookSchemas,
	tipaltiWebhooks,
} from './webhooks';

export type TipaltiPluginOptions = TipaltiAuthOptions & {
	authType?: PickAuth<'api_key'>;
	/**
	 * A proxy in front of Tipalti's API (default tenant only). Left out, the
	 * environment picks api-p.tipalti.com or api-sb.tipalti.com.
	 */
	baseUrl?: string;
	/**
	 * The webhook secret (Tipalti Hub > Administration > API integration >
	 * Webhook setup), for the default tenant. Left out, the plugin reads the
	 * account's `webhook_signature`.
	 */
	webhookSecret?: string;
	hooks?: InternalTipaltiPlugin['hooks'];
	webhookHooks?: InternalTipaltiPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof tipaltiEndpointsNested>;
};

/**
 * `api_key` is the Tipalti Developer Hub app's client secret; the app's
 * `client_id` and the `environment` (sandbox or production) sit beside it.
 * Webhook events are checked with `webhook_signature`, the account's webhook
 * secret.
 */
export const tipaltiAuthConfig = {
	api_key: {
		account: tipaltiAccountFields,
	},
} as const satisfies PluginAuthConfig;

export type TipaltiContext = CorsairPluginContext<
	typeof TipaltiSchema,
	TipaltiPluginOptions,
	undefined,
	typeof tipaltiAuthConfig
>;

export type TipaltiKeyBuilderContext = KeyBuilderContext<
	TipaltiPluginOptions,
	typeof tipaltiAuthConfig
>;

export type TipaltiBoundEndpoints = BindEndpoints<
	typeof tipaltiEndpointsNested
>;

export type TipaltiEndpoints = {
	[Id in keyof TipaltiEndpointOutputs]: CorsairEndpoint<
		TipaltiContext,
		TipaltiEndpointInputs[Id],
		TipaltiEndpointOutputs[Id]
	>;
};

export { tipaltiEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const tipaltiEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof tipaltiEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseTipaltiPlugin<T extends TipaltiPluginOptions> = CorsairPlugin<
	'tipalti',
	typeof TipaltiSchema,
	typeof tipaltiEndpointsNested,
	typeof tipaltiWebhooks,
	T,
	typeof defaultAuthType,
	typeof tipaltiAuthConfig
>;

export type InternalTipaltiPlugin = BaseTipaltiPlugin<TipaltiPluginOptions>;

export type ExternalTipaltiPlugin<T extends TipaltiPluginOptions> =
	BaseTipaltiPlugin<T>;

const read = (getter?: () => Promise<string | null | undefined>) =>
	tryGetStoredKey(async () => getter?.());

export function tipalti<const T extends TipaltiPluginOptions>(
	// Safe: every TipaltiPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: TipaltiPluginOptions & T = {} as TipaltiPluginOptions & T,
): ExternalTipaltiPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'tipalti',
		schema: TipaltiSchema,
		options: options,
		hooks: options.hooks,
		endpoints: tipaltiEndpointsNested,
		webhooks: tipaltiWebhooks,
		webhookSchemas: tipaltiWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: tipaltiAuthConfig,
		endpointMeta: tipaltiEndpointMeta,
		endpointSchemas: tipaltiEndpointSchemas,
		pluginWebhookMatcher: matchTipaltiWebhook,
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
		keyBuilder: async (ctx: TipaltiKeyBuilderContext, source) => {
			const tenant = ctx.tenantId ?? 'default';
			if (source === 'webhook') {
				// Options configure the default tenant only (rule 13).
				const local = tenant === 'default' ? options : undefined;
				if (local?.webhookSecret?.trim()) return local.webhookSecret.trim();
				const stored = await read(ctx.keys?.get_webhook_signature);
				if (!stored?.trim()) {
					throw new AuthMissingError('tipalti', 'webhook_signature');
				}
				return stored;
			}
			if (source !== 'endpoint') return '';
			// The token carries only the scope of the route being called (auth.ts).
			const operation = tipaltiOperations.find(
				(item) => item.id === ctx.meteredOperationId,
			);
			return JSON.stringify(
				await resolveTipaltiCredential(
					tenant,
					options,
					ctx.keys,
					operation
						? { method: operation.method, path: operation.path }
						: undefined,
					read,
				),
			);
		},
	} satisfies InternalTipaltiPlugin;
}

export {
	createTipaltiOperation,
	getTipaltiInputSchema,
	getTipaltiOutputSchema,
	TIPALTI_OPERATION_IDS,
} from './endpoints';
export type {
	TipaltiEndpointInputs,
	TipaltiEndpointOutputs,
	TipaltiJsonValue,
	TipaltiOperationId,
} from './endpoints/types';
export {
	TipaltiEndpointInputSchemas,
	TipaltiEndpointOutputSchemas,
} from './endpoints/types';
export type { TipaltiEvent } from './webhooks';
export { TIPALTI_EVENTS } from './webhooks';
