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
	kreaEndpointMeta as generatedEndpointMeta,
	kreaEndpointSchemas,
	kreaEndpointsNested,
} from './endpoints/catalog';
import type {
	KreaEndpointInputs,
	KreaEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { KreaSchema } from './schema';
import {
	kreaWebhookSchemas,
	kreaWebhooksNested,
	matchKreaWebhook,
} from './webhooks';

export type KreaPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** A Krea API token, sent as a Bearer token (krea.ai/app/api/tokens). A personal token acts as you, with your styles; a service token acts as a separate workspace user and is the only kind `usage.list` accepts (workspace owners and admins create them). Generation draws from the workspace API balance; Agent and bot turns draw from the workspace compute units. */
	key?: string;
	/**
	 * Override the Krea API base URL for the default tenant, for example to use a proxy.
	 */
	baseUrl?: string;
	/**
	 * The `webhookUrl` the default tenant sends with its jobs. When set, a
	 * delivery whose `X-Krea-Webhook-Url` differs is refused, as Krea's docs
	 * ask. Without it, and for other tenants, the signature and timestamp are
	 * checked.
	 */
	webhookUrl?: string;
	hooks?: InternalKreaPlugin['hooks'];
	webhookHooks?: InternalKreaPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof kreaEndpointsNested>;
};

/**
 * One API key per connected account, sent in the `Authorization` header.
 * Job webhooks name no workspace: they route by the `tenantId` on the
 * webhook URL.
 */
export const kreaAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type KreaContext = CorsairPluginContext<
	typeof KreaSchema,
	KreaPluginOptions,
	undefined,
	typeof kreaAuthConfig
>;

export type KreaKeyBuilderContext = KeyBuilderContext<
	KreaPluginOptions,
	typeof kreaAuthConfig
>;

export type KreaBoundEndpoints = BindEndpoints<typeof kreaEndpointsNested>;

export type KreaEndpoints = {
	[Id in keyof KreaEndpointOutputs]: CorsairEndpoint<
		KreaContext,
		KreaEndpointInputs[Id],
		KreaEndpointOutputs[Id]
	>;
};

export { kreaEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const kreaEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof kreaEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseKreaPlugin<T extends KreaPluginOptions> = CorsairPlugin<
	'krea',
	typeof KreaSchema,
	typeof kreaEndpointsNested,
	typeof kreaWebhooksNested,
	T,
	typeof defaultAuthType,
	typeof kreaAuthConfig
>;

export type InternalKreaPlugin = BaseKreaPlugin<KreaPluginOptions>;

export type ExternalKreaPlugin<T extends KreaPluginOptions> = BaseKreaPlugin<T>;

export function krea<const T extends KreaPluginOptions>(
	// Safe: every KreaPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: KreaPluginOptions & T = {} as KreaPluginOptions & T,
): ExternalKreaPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'krea',
		schema: KreaSchema,
		options: options,
		hooks: options.hooks,
		endpoints: kreaEndpointsNested,
		webhooks: kreaWebhooksNested,
		webhookSchemas: kreaWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: kreaAuthConfig,
		endpointMeta: kreaEndpointMeta,
		endpointSchemas: kreaEndpointSchemas,
		pluginWebhookMatcher: matchKreaWebhook,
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
		keyBuilder: async (ctx: KreaKeyBuilderContext, source) => {
			// Krea signs deliveries with its own published keys: no secret to look up.
			if (source !== 'endpoint') return '';
			if (ctx.tenantId === 'default' && options.key) return options.key;

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('krea', 'api_key');
			return storedKey;
		},
	} satisfies InternalKreaPlugin;
}

export {
	createKreaOperation,
	getKreaInputSchema,
	getKreaOutputSchema,
	KREA_OPERATION_IDS,
} from './endpoints';
export type {
	KreaEndpointInputs,
	KreaEndpointOutputs,
	KreaJsonValue,
	KreaOperationId,
} from './endpoints/types';
export {
	KreaEndpointInputSchemas,
	KreaEndpointOutputSchemas,
} from './endpoints/types';
export type { KreaJobWebhookPayload } from './webhooks';
