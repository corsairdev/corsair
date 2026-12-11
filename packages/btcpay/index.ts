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
import { normalizeBtcpayServerUrl, tryGetStoredKey } from './client';
import {
	btcpayEndpointSchemas,
	btcpayEndpointsNested,
	btcpayEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	BtcpayEndpointInputs,
	BtcpayEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { BtcpaySchema } from './schema';
import {
	btcpayWebhookSchemas,
	btcpayWebhooks,
	matchBtcpayTenantWebhook,
	matchBtcpayWebhook,
	protectBtcpayWebhookHooks,
} from './webhooks';

export type BtcpayPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/**
	 * A BTCPay Server API key (Account > Manage Account > API keys, limited to
	 * the stores and permissions you pick), sent as `Authorization: token <key>`.
	 * For the default tenant; other tenants store theirs.
	 */
	key?: string;
	/**
	 * The BTCPay Server the default tenant calls (`https://btcpay.example.com`,
	 * with a path when the server runs under one). Other tenants store theirs
	 * as `server_url`. With a stored key, it must name the server the key
	 * belongs to.
	 */
	serverUrl?: string;
	/**
	 * The webhooks' secrets, for the default tenant; other tenants store theirs
	 * as `webhook_signature`. Several (one per webhook, or while one is
	 * replaced), separated by commas or new lines, are all accepted.
	 */
	webhookSecret?: string;
	hooks?: InternalBtcpayPlugin['hooks'];
	webhookHooks?: InternalBtcpayPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof btcpayEndpointsNested>;
};

/**
 * BTCPay Server is self-hosted: a key belongs to one server, so each account
 * stores its `server_url` beside the key. An account can also store a
 * `store_id`, which routes that store's webhook deliveries to it.
 */
export const btcpayAuthConfig = {
	api_key: { account: ['server_url', 'store_id'] as const },
} as const satisfies PluginAuthConfig;

export type BtcpayContext = CorsairPluginContext<
	typeof BtcpaySchema,
	BtcpayPluginOptions,
	undefined,
	typeof btcpayAuthConfig
>;

export type BtcpayKeyBuilderContext = KeyBuilderContext<
	BtcpayPluginOptions,
	typeof btcpayAuthConfig
>;

export type BtcpayBoundEndpoints = BindEndpoints<typeof btcpayEndpointsNested>;

export type BtcpayEndpoints = {
	[Id in keyof BtcpayEndpointOutputs]: CorsairEndpoint<
		BtcpayContext,
		BtcpayEndpointInputs[Id],
		BtcpayEndpointOutputs[Id]
	>;
};

export { btcpayEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const btcpayEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof btcpayEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseBtcpayPlugin<T extends BtcpayPluginOptions> = CorsairPlugin<
	'btcpay',
	typeof BtcpaySchema,
	typeof btcpayEndpointsNested,
	typeof btcpayWebhooks,
	T,
	typeof defaultAuthType,
	typeof btcpayAuthConfig
>;

export type InternalBtcpayPlugin = BaseBtcpayPlugin<BtcpayPluginOptions>;

export type ExternalBtcpayPlugin<T extends BtcpayPluginOptions> =
	BaseBtcpayPlugin<T>;

export function btcpay<const T extends BtcpayPluginOptions>(
	// Safe: every BtcpayPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: BtcpayPluginOptions & T = {} as BtcpayPluginOptions & T,
): ExternalBtcpayPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'btcpay',
		schema: BtcpaySchema,
		options: options,
		hooks: options.hooks,
		endpoints: btcpayEndpointsNested,
		webhooks: btcpayWebhooks,
		webhookSchemas: btcpayWebhookSchemas,
		webhookHooks: protectBtcpayWebhookHooks(options.webhookHooks),
		authConfig: btcpayAuthConfig,
		endpointMeta: btcpayEndpointMeta,
		endpointSchemas: btcpayEndpointSchemas,
		pluginWebhookMatcher: matchBtcpayWebhook,
		pluginTenantWebhookMatcher: matchBtcpayTenantWebhook,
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
		keyBuilder: async (ctx: BtcpayKeyBuilderContext, source) => {
			const local =
				(ctx.tenantId ?? 'default') === 'default' ? options : undefined;
			if (source === 'webhook') {
				const secret =
					local?.webhookSecret?.trim() ||
					(await tryGetStoredKey(() => ctx.keys?.get_webhook_signature()));
				if (!secret) throw new AuthMissingError('btcpay', 'webhook_signature');
				return secret;
			}
			if (source !== 'endpoint') return '';
			const storedUrl = await tryGetStoredKey(
				() => ctx.keys?.get_server_url?.() ?? Promise.resolve(null),
			);
			const optionUrl = local?.serverUrl?.trim();
			if (local?.key) {
				if (!optionUrl && !storedUrl?.trim()) throw noServer();
				return local.key;
			}
			const key = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			// No key: AuthMissingError makes core ask the tenant to connect.
			if (!key) throw new AuthMissingError('btcpay', 'api_key');
			if (!storedUrl?.trim()) {
				if (optionUrl) throw otherServer();
				throw noServer();
			}
			// The stored key belongs to the stored server: a serverUrl option
			// naming another host would hand it to that host's operator.
			if (
				optionUrl &&
				normalizeBtcpayServerUrl(optionUrl) !==
					normalizeBtcpayServerUrl(storedUrl)
			) {
				throw otherServer();
			}
			return key;
		},
	} satisfies InternalBtcpayPlugin;
}

function noServer(): AuthMissingError {
	return new AuthMissingError(
		'btcpay',
		'api_key',
		'[btcpay] server URL is not set: connect the account with its BTCPay Server URL (for example https://btcpay.example.com)',
	);
}

function otherServer(): AuthMissingError {
	return new AuthMissingError(
		'btcpay',
		'api_key',
		'[btcpay] the stored key belongs to another server than the serverUrl option: pass key with serverUrl, or connect an account for that server',
	);
}

export type { BtcpayRequest } from './client';
export { BTCPAY_UPLOAD_MAX_BYTES, normalizeBtcpayServerUrl } from './client';
export {
	BTCPAY_OPERATION_IDS,
	createBtcpayOperation,
	getBtcpayInputSchema,
	getBtcpayOutputSchema,
} from './endpoints';
export type {
	BtcpayEndpointInputs,
	BtcpayEndpointOutputs,
	BtcpayJsonValue,
	BtcpayOperationId,
} from './endpoints/types';
export {
	BtcpayEndpointInputSchemas,
	BtcpayEndpointOutputSchemas,
} from './endpoints/types';
export type { BtcpayWebhookPayload, BtcpayWebhooks } from './webhooks';
export {
	BTCPAY_WEBHOOK_EVENTS,
	matchBtcpayTenantWebhook,
	matchBtcpayWebhook,
	verifyBtcpaySignature,
} from './webhooks';
