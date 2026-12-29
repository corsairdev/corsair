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
	dailybotEndpointSchemas,
	dailybotEndpointsNested,
	dailybotEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	DailybotEndpointInputs,
	DailybotEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { DailybotSchema } from './schema';
import {
	dailybotWebhookSchemas,
	dailybotWebhooksNested,
	matchDailybotTenantWebhook,
	matchDailybotWebhook,
} from './webhooks';

export type DailybotPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** A Dailybot API key (Settings > Integrations > API keys, or the agent key from self-registration), sent in the X-API-KEY header. */
	key?: string;
	/**
	 * The organization's callback signing secret (base64url) that signs button
	 * callbacks. Default tenant only; left out, the plugin reads the account's
	 * stored webhook_signature.
	 */
	webhookSecret?: string;
	hooks?: InternalDailybotPlugin['hooks'];
	webhookHooks?: InternalDailybotPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof dailybotEndpointsNested>;
};

/**
 * One API key per connected account, sent in the `X-API-KEY` header. The
 * account can also store its Dailybot organization's uuid (organization_id),
 * which routes button callbacks to it, and the callback signing secret
 * (webhook_signature).
 */
export const dailybotAuthConfig = {
	api_key: { account: ['organization_id'] },
} as const satisfies PluginAuthConfig;

export type DailybotContext = CorsairPluginContext<
	typeof DailybotSchema,
	DailybotPluginOptions,
	undefined,
	typeof dailybotAuthConfig
>;

export type DailybotKeyBuilderContext = KeyBuilderContext<
	DailybotPluginOptions,
	typeof dailybotAuthConfig
>;

export type DailybotBoundEndpoints = BindEndpoints<
	typeof dailybotEndpointsNested
>;

export type DailybotEndpoints = {
	[Id in keyof DailybotEndpointOutputs]: CorsairEndpoint<
		DailybotContext,
		DailybotEndpointInputs[Id],
		DailybotEndpointOutputs[Id]
	>;
};

export { dailybotEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const dailybotEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof dailybotEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseDailybotPlugin<T extends DailybotPluginOptions> = CorsairPlugin<
	'dailybot',
	typeof DailybotSchema,
	typeof dailybotEndpointsNested,
	typeof dailybotWebhooksNested,
	T,
	typeof defaultAuthType,
	typeof dailybotAuthConfig
>;

export type InternalDailybotPlugin = BaseDailybotPlugin<DailybotPluginOptions>;

export type ExternalDailybotPlugin<T extends DailybotPluginOptions> =
	BaseDailybotPlugin<T>;

export function dailybot<const T extends DailybotPluginOptions>(
	// Safe: every DailybotPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: DailybotPluginOptions & T = {} as DailybotPluginOptions & T,
): ExternalDailybotPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'dailybot',
		schema: DailybotSchema,
		options: options,
		hooks: options.hooks,
		endpoints: dailybotEndpointsNested,
		webhooks: dailybotWebhooksNested,
		webhookSchemas: dailybotWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: dailybotAuthConfig,
		endpointMeta: dailybotEndpointMeta,
		endpointSchemas: dailybotEndpointSchemas,
		pluginWebhookMatcher: matchDailybotWebhook,
		pluginTenantWebhookMatcher: matchDailybotTenantWebhook,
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
		keyBuilder: async (ctx: DailybotKeyBuilderContext, source) => {
			// Plugin options belong to the default tenant; every other tenant uses
			// its own stored values.
			const tenant = ctx.tenantId ?? 'default';
			const local = tenant === 'default' ? options : undefined;
			if (source === 'webhook') {
				return (
					local?.webhookSecret ??
					(await tryGetStoredKey(() => ctx.keys?.get_webhook_signature())) ??
					''
				);
			}
			if (source !== 'endpoint') return '';
			const key =
				local?.key ?? (await tryGetStoredKey(() => ctx.keys?.get_api_key()));
			// No key: AuthMissingError makes core ask the tenant to connect.
			if (!key) throw new AuthMissingError('dailybot', 'api_key');
			return key;
		},
	} satisfies InternalDailybotPlugin;
}

export {
	createDailybotOperation,
	DAILYBOT_OPERATION_IDS,
	getDailybotInputSchema,
	getDailybotOutputSchema,
} from './endpoints';
export type {
	DailybotEndpointInputs,
	DailybotEndpointOutputs,
	DailybotJsonValue,
	DailybotOperationId,
} from './endpoints/types';
export {
	DailybotEndpointInputSchemas,
	DailybotEndpointOutputSchemas,
} from './endpoints/types';
export {
	type DailybotCallback,
	matchDailybotTenantWebhook,
	verifyDailybotSignature,
} from './webhooks';
