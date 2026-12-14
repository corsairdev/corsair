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
import type { CheckrEnvironment } from './auth';
import { parseCheckrEnvironment } from './auth';
import { tryGetStoredKey } from './client';
import {
	checkrEndpointSchemas,
	checkrEndpointsNested,
	checkrEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	CheckrEndpointInputs,
	CheckrEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { CheckrSchema } from './schema';
import {
	checkrWebhookSchemas,
	checkrWebhooksNested,
	matchCheckrTenantWebhook,
	matchCheckrWebhook,
} from './webhooks';

export type CheckrPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** A Checkr secret API key for the default tenant. */
	key?: string;
	/**
	 * `production` (api.checkr.com, the default) or `staging`
	 * (api.checkr-staging.com). Checkr keys work in one environment only, so
	 * the option applies to every tenant (Y37).
	 */
	environment?: CheckrEnvironment;
	/**
	 * The default tenant's webhook signing key: Checkr signs deliveries with the
	 * account's oldest secret API key (one per line for several). Other tenants
	 * keep theirs as `webhook_signature`, or are checked with their API key.
	 */
	webhookSecret?: string;
	hooks?: InternalCheckrPlugin['hooks'];
	webhookHooks?: InternalCheckrPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof checkrEndpointsNested>;
};

/**
 * A Checkr secret API key (or a partner's access token for a connected
 * account) per account, sent as the HTTP Basic username. Each account stores
 * its Checkr `account_id` (webhook routing) and, when it differs from the API
 * key, the oldest secret API key Checkr signs webhooks with
 * (`webhook_signature`).
 */
export const checkrAuthConfig = {
	api_key: {
		account: ['account_id', 'webhook_signature'] as const,
	},
} as const satisfies PluginAuthConfig;

export type CheckrContext = CorsairPluginContext<
	typeof CheckrSchema,
	CheckrPluginOptions,
	undefined,
	typeof checkrAuthConfig
>;

export type CheckrKeyBuilderContext = KeyBuilderContext<
	CheckrPluginOptions,
	typeof checkrAuthConfig
>;

export type CheckrBoundEndpoints = BindEndpoints<typeof checkrEndpointsNested>;

export type CheckrEndpoints = {
	[Id in keyof CheckrEndpointOutputs]: CorsairEndpoint<
		CheckrContext,
		CheckrEndpointInputs[Id],
		CheckrEndpointOutputs[Id]
	>;
};

export type CheckrWebhooks = typeof checkrWebhooksNested;

export { checkrEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const checkrEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof checkrEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseCheckrPlugin<T extends CheckrPluginOptions> = CorsairPlugin<
	'checkr',
	typeof CheckrSchema,
	typeof checkrEndpointsNested,
	typeof checkrWebhooksNested,
	T,
	typeof defaultAuthType,
	typeof checkrAuthConfig
>;

export type InternalCheckrPlugin = BaseCheckrPlugin<CheckrPluginOptions>;

export type ExternalCheckrPlugin<T extends CheckrPluginOptions> =
	BaseCheckrPlugin<T>;

export function checkr<const T extends CheckrPluginOptions>(
	// Safe: every CheckrPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: CheckrPluginOptions & T = {} as CheckrPluginOptions & T,
): ExternalCheckrPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	// Fails early on an environment Checkr doesn't have.
	parseCheckrEnvironment(options.environment);
	return {
		id: 'checkr',
		schema: CheckrSchema,
		options: options,
		hooks: options.hooks,
		webhookHooks: options.webhookHooks,
		endpoints: checkrEndpointsNested,
		webhooks: checkrWebhooksNested,
		webhookSchemas: checkrWebhookSchemas,
		authConfig: checkrAuthConfig,
		endpointMeta: checkrEndpointMeta,
		endpointSchemas: checkrEndpointSchemas,
		pluginWebhookMatcher: matchCheckrWebhook,
		pluginTenantWebhookMatcher: matchCheckrTenantWebhook,
		errorHandlers: (() => {
			// Core uses the first handler whose matcher accepts the error, and
			// DEFAULT matches everything, so DEFAULT always goes last.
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
		keyBuilder: async (ctx: CheckrKeyBuilderContext, source) => {
			const isDefaultTenant = (ctx.tenantId ?? 'default') === 'default';
			const keys = ctx.keys;
			const stored = async (name: 'webhook_signature' | 'api_key') =>
				keys && `get_${name}` in keys
					? await tryGetStoredKey(async () =>
							name === 'webhook_signature'
								? keys.get_webhook_signature()
								: keys.get_api_key(),
						)
					: undefined;
			if (source === 'webhook') {
				if (isDefaultTenant && options.webhookSecret)
					return options.webhookSecret;
				if (isDefaultTenant && options.key) return options.key;
				// Checkr signs with the account's oldest secret API key: the stored
				// signing key, else the account's own API key.
				return (
					(await stored('webhook_signature')) ?? (await stored('api_key')) ?? ''
				);
			}
			if (source !== 'endpoint') return '';
			if (isDefaultTenant && options.key) return options.key;
			if (!keys) throw new AuthMissingError('checkr', 'api_key');
			const token = await stored('api_key');
			if (!token) throw new AuthMissingError('checkr', 'api_key');
			return token;
		},
	} satisfies InternalCheckrPlugin;
}

export type { CheckrEnvironment } from './auth';
export {
	CHECKR_HOSTS,
	checkrApiBase,
	parseCheckrEnvironment,
} from './auth';
export type { CheckrUnreadableWrite } from './endpoints';
export {
	CHECKR_OPERATION_IDS,
	createCheckrOperation,
	getCheckrInputSchema,
	getCheckrOutputSchema,
	isCheckrUnreadableWrite,
} from './endpoints';
export type {
	CheckrEndpointInputs,
	CheckrEndpointOutputs,
	CheckrJsonValue,
	CheckrOperationId,
} from './endpoints/types';
export {
	CheckrEndpointInputSchemas,
	CheckrEndpointOutputSchemas,
} from './endpoints/types';
export type { CheckrWebhookEvent } from './webhooks';
export {
	checkrWebhookKeys,
	verifyCheckrSignature,
} from './webhooks';
