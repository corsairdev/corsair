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
	authType?: PickAuth<'api_key'>;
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
