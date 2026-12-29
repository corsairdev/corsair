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
	aimfoxEndpointSchemas,
	aimfoxEndpointsNested,
	aimfoxEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	AimfoxEndpointInputs,
	AimfoxEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { AimfoxSchema } from './schema';
import {
	aimfoxWebhookSchemas,
	aimfoxWebhooks,
	matchAimfoxTenant,
	matchAimfoxWebhook,
} from './webhooks';

export type AimfoxPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Create a normal API key in Workspace settings, API keys. */
	key?: string;
	/** Shared authentication header value for the default tenant's webhooks. */
	webhookSecret?: string;
	/** Workspace ID from the Aimfox webhook payload for the default tenant. */
	webhookWorkspaceId?: string;
	webhookHooks?: InternalAimfoxPlugin['webhookHooks'];
	hooks?: InternalAimfoxPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof aimfoxEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const aimfoxAuthConfig = {
	api_key: { account: ['webhook_signature', 'webhook_workspace_id'] as const },
} as const satisfies PluginAuthConfig;

export type AimfoxContext = CorsairPluginContext<
	typeof AimfoxSchema,
	AimfoxPluginOptions,
	undefined,
	typeof aimfoxAuthConfig
>;

export type AimfoxKeyBuilderContext = KeyBuilderContext<
	AimfoxPluginOptions,
	typeof aimfoxAuthConfig
>;

export type AimfoxBoundEndpoints = BindEndpoints<typeof aimfoxEndpointsNested>;

export type AimfoxEndpoints = {
	[Id in keyof AimfoxEndpointOutputs]: CorsairEndpoint<
		AimfoxContext,
		AimfoxEndpointInputs[Id],
		AimfoxEndpointOutputs[Id]
	>;
};

export { aimfoxEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const aimfoxEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof aimfoxEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseAimfoxPlugin<T extends AimfoxPluginOptions> = CorsairPlugin<
	'aimfox',
	typeof AimfoxSchema,
	typeof aimfoxEndpointsNested,
	typeof aimfoxWebhooks,
	T,
	typeof defaultAuthType,
	typeof aimfoxAuthConfig
>;

export type InternalAimfoxPlugin = BaseAimfoxPlugin<AimfoxPluginOptions>;

export type ExternalAimfoxPlugin<T extends AimfoxPluginOptions> =
	BaseAimfoxPlugin<T>;

export function aimfox<const T extends AimfoxPluginOptions>(
	// Safe: every AimfoxPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: AimfoxPluginOptions & T = {} as AimfoxPluginOptions & T,
): ExternalAimfoxPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'aimfox',
		schema: AimfoxSchema,
		options: options,
		hooks: options.hooks,
		endpoints: aimfoxEndpointsNested,
		webhooks: aimfoxWebhooks,
		webhookSchemas: aimfoxWebhookSchemas,
		// A before hook would run before provider authentication.
		webhookHooks: options.webhookHooks?.events
			? {
					events: Object.fromEntries(
						Object.entries(options.webhookHooks.events).map(([name, hooks]) => [
							name,
							{ after: hooks?.after },
						]),
					),
				}
			: undefined,
		authConfig: aimfoxAuthConfig,
		endpointMeta: aimfoxEndpointMeta,
		endpointSchemas: aimfoxEndpointSchemas,
		pluginWebhookMatcher: matchAimfoxWebhook,
		pluginTenantWebhookMatcher: matchAimfoxTenant,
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
		keyBuilder: async (ctx: AimfoxKeyBuilderContext, source) => {
			const fallback =
				(ctx.tenantId ?? 'default') === 'default' ? options : undefined;
			const webhookSecret =
				(await tryGetStoredKey(() => ctx.keys?.get_webhook_signature?.())) ??
				fallback?.webhookSecret;
			if (source === 'webhook') {
				const workspaceId =
					(await tryGetStoredKey(() =>
						ctx.keys?.get_webhook_workspace_id?.(),
					)) ?? fallback?.webhookWorkspaceId;
				return JSON.stringify({ workspaceId, webhookSecret });
			}
			const apiKey =
				(await tryGetStoredKey(() => ctx.keys?.get_api_key?.())) ??
				fallback?.key;
			if (!apiKey) throw new AuthMissingError('aimfox', 'api_key');
			return JSON.stringify({ apiKey, webhookSecret });
		},
	} satisfies InternalAimfoxPlugin;
}

export {
	AIMFOX_OPERATION_IDS,
	createAimfoxOperation,
	getAimfoxInputSchema,
	getAimfoxOutputSchema,
} from './endpoints';
export type {
	AimfoxEndpointInputs,
	AimfoxEndpointOutputs,
	AimfoxJsonValue,
	AimfoxOperationId,
} from './endpoints/types';
export {
	AimfoxEndpointInputSchemas,
	AimfoxEndpointOutputSchemas,
} from './endpoints/types';
