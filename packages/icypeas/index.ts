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
	icypeasEndpointMeta as generatedEndpointMeta,
	icypeasEndpointSchemas,
	icypeasEndpointsNested,
} from './endpoints/catalog';
import type {
	IcypeasEndpointInputs,
	IcypeasEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { IcypeasSchema } from './schema';
import {
	icypeasWebhookSchemas,
	icypeasWebhooksNested,
	matchIcypeasTenantWebhook,
	matchIcypeasWebhook,
	signingCredentials,
} from './webhooks';

export type IcypeasPluginOptions = {
	/**
	 * `api_key`: the tenant's own Icypeas key. `managed_pricing`: Corsair's
	 * Icypeas account, billed in Corsair credits.
	 */
	authType?: PickAuth<'api_key' | 'managed_pricing'>;
	/** API key from the Icypeas API page, without a prefix. */
	key?: string;
	/**
	 * For the default tenant, override the Icypeas API base URL, for example to use a proxy.
	 */
	baseUrl?: string;
	/**
	 * The signing secret of the webhook endpoint. Left out, the plugin reads
	 * the account's stored webhook_signature.
	 */
	webhookSecret?: string;
	/** Pathname of the public callback URL used when verifying signatures. */
	webhookPath?: string;
	hooks?: InternalIcypeasPlugin['hooks'];
	webhookHooks?: InternalIcypeasPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof icypeasEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const icypeasAuthConfig = {
	api_key: { account: ['webhook_path'] },
} as const satisfies PluginAuthConfig;

export type IcypeasContext = CorsairPluginContext<
	typeof IcypeasSchema,
	IcypeasPluginOptions,
	undefined,
	typeof icypeasAuthConfig
>;

export type IcypeasKeyBuilderContext = KeyBuilderContext<
	IcypeasPluginOptions,
	typeof icypeasAuthConfig
>;

export type IcypeasBoundEndpoints = BindEndpoints<
	typeof icypeasEndpointsNested
>;

export type IcypeasEndpoints = {
	[Id in keyof IcypeasEndpointOutputs]: CorsairEndpoint<
		IcypeasContext,
		IcypeasEndpointInputs[Id],
		IcypeasEndpointOutputs[Id]
	>;
};

export { icypeasEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const icypeasEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof icypeasEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

// Short-lived keys Hub mints for Corsair's own Icypeas account, one per
// metered operation, cached until they expire.
const icypeasManagedPricingCache = createManagedPricingCredentialCache();

export type BaseIcypeasPlugin<T extends IcypeasPluginOptions> = CorsairPlugin<
	'icypeas',
	typeof IcypeasSchema,
	typeof icypeasEndpointsNested,
	typeof icypeasWebhooksNested,
	T,
	typeof defaultAuthType,
	typeof icypeasAuthConfig
>;

export type InternalIcypeasPlugin = BaseIcypeasPlugin<IcypeasPluginOptions>;

export type ExternalIcypeasPlugin<T extends IcypeasPluginOptions> =
	BaseIcypeasPlugin<T>;

export function icypeas<const T extends IcypeasPluginOptions>(
	// Safe: every IcypeasPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: IcypeasPluginOptions & T = {} as IcypeasPluginOptions & T,
): ExternalIcypeasPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	// managed_pricing runs on Corsair's key, which core gets from Hub without
	// asking the keyBuilder: an explicit key would be dropped silently, and a
	// baseUrl would send Corsair's key to a server the caller chose.
	if (
		options.authType === 'managed_pricing' &&
		(options.key || options.baseUrl)
	) {
		throw new Error(
			"icypeas: `key` and `baseUrl` can't be used with authType 'managed_pricing', which runs on Corsair's Icypeas key at Icypeas's own API. Drop them, or use authType 'api_key' to call Icypeas with your own key.",
		);
	}
	return {
		id: 'icypeas',
		schema: IcypeasSchema,
		options: options,
		hooks: options.hooks,
		endpoints: icypeasEndpointsNested,
		webhooks: icypeasWebhooksNested,
		webhookSchemas: icypeasWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: icypeasAuthConfig,
		endpointMeta: icypeasEndpointMeta,
		endpointSchemas: icypeasEndpointSchemas,
		pluginWebhookMatcher: matchIcypeasWebhook,
		pluginTenantWebhookMatcher: matchIcypeasTenantWebhook,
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
		keyBuilder: async (ctx: IcypeasKeyBuilderContext, source) => {
			const local =
				(ctx.tenantId ?? 'default') === 'default' ? options : undefined;
			// Icypeas signs webhooks with the account's API secret. On managed
			// pricing that is Corsair's account, whose secret no tenant holds,
			// so incoming webhooks can't be verified and are refused; results
			// are read with results.list instead.
			if (ctx.authType === 'managed_pricing') {
				if (source === 'webhook') {
					throw new AuthMissingError('icypeas', 'webhook_signature');
				}
				return resolveManagedPricingApiKey(ctx, {
					plugin: 'icypeas',
					cache: icypeasManagedPricingCache,
					operation: ctx.meteredOperationId,
				});
			}
			if (source === 'webhook') {
				const [secret, path] = await Promise.all([
					local?.webhookSecret ??
						tryGetStoredKey(() => ctx.keys?.get_webhook_signature()),
					local?.webhookPath ??
						tryGetStoredKey(() => ctx.keys?.get_webhook_path()),
				]);
				const parsed = signingCredentials.safeParse({ secret, path });
				if (!parsed.success)
					throw new AuthMissingError('icypeas', 'webhook_signature');
				return JSON.stringify(parsed.data);
			}
			if (local?.key) return local.key;

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('icypeas', 'api_key');
			return storedKey;
		},
	} satisfies InternalIcypeasPlugin;
}

export {
	createIcypeasOperation,
	getIcypeasInputSchema,
	getIcypeasOutputSchema,
	ICYPEAS_OPERATION_IDS,
} from './endpoints';
export type {
	IcypeasEndpointInputs,
	IcypeasEndpointOutputs,
	IcypeasJsonValue,
	IcypeasOperationId,
} from './endpoints/types';
export {
	IcypeasEndpointInputSchemas,
	IcypeasEndpointOutputSchemas,
} from './endpoints/types';
export type { IcypeasWebhookPayload } from './webhooks';
