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
import type { CloudsmithAuthOptions } from './auth';
import { cloudsmithAccountFields, resolveCloudsmithTarget } from './auth';
import { tryGetStoredKey } from './client';
import {
	cloudsmithEndpointSchemas,
	cloudsmithEndpointsNested,
	cloudsmithEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	CloudsmithEndpointInputs,
	CloudsmithEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { CloudsmithSchema } from './schema';
import {
	cloudsmithWebhookSchemas,
	cloudsmithWebhooks,
	matchCloudsmithTenantWebhook,
	matchCloudsmithWebhook,
} from './webhooks';

export type CloudsmithPluginOptions = CloudsmithAuthOptions & {
	authType?: PickAuth<'api_key'>;
	/** A Cloudsmith API key: a user API key (User settings > API Settings) or a service account key. */
	key?: string;
	/**
	 * The signature key the Cloudsmith webhooks were created with
	 * (webhooks.create `signature_key`); several, one per webhook, separated by
	 * whitespace. Left out, the plugin reads the account's stored
	 * webhook_signature. Serves the default tenant only.
	 */
	webhookSecret?: string;
	hooks?: InternalCloudsmithPlugin['hooks'];
	webhookHooks?: InternalCloudsmithPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof cloudsmithEndpointsNested>;
};

/**
 * One API key per connected account (a user or service account key). The
 * account can also store its workspace slug (workspace), which its webhook
 * deliveries route by, and the signature key (webhook_signature) its
 * Cloudsmith webhooks were created with.
 */
export const cloudsmithAuthConfig = {
	api_key: {
		account: cloudsmithAccountFields,
	},
} as const satisfies PluginAuthConfig;

export type CloudsmithContext = CorsairPluginContext<
	typeof CloudsmithSchema,
	CloudsmithPluginOptions,
	undefined,
	typeof cloudsmithAuthConfig
>;

export type CloudsmithKeyBuilderContext = KeyBuilderContext<
	CloudsmithPluginOptions,
	typeof cloudsmithAuthConfig
>;

export type CloudsmithBoundEndpoints = BindEndpoints<
	typeof cloudsmithEndpointsNested
>;

export type CloudsmithEndpoints = {
	[Id in keyof CloudsmithEndpointOutputs]: CorsairEndpoint<
		CloudsmithContext,
		CloudsmithEndpointInputs[Id],
		CloudsmithEndpointOutputs[Id]
	>;
};

export { cloudsmithEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const cloudsmithEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof cloudsmithEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseCloudsmithPlugin<T extends CloudsmithPluginOptions> =
	CorsairPlugin<
		'cloudsmith',
		typeof CloudsmithSchema,
		typeof cloudsmithEndpointsNested,
		typeof cloudsmithWebhooks,
		T,
		typeof defaultAuthType,
		typeof cloudsmithAuthConfig
	>;

export type InternalCloudsmithPlugin =
	BaseCloudsmithPlugin<CloudsmithPluginOptions>;

export type ExternalCloudsmithPlugin<T extends CloudsmithPluginOptions> =
	BaseCloudsmithPlugin<T>;

export function cloudsmith<const T extends CloudsmithPluginOptions>(
	// Safe: every CloudsmithPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: CloudsmithPluginOptions & T = {} as CloudsmithPluginOptions &
		T,
): ExternalCloudsmithPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'cloudsmith',
		schema: CloudsmithSchema,
		options: options,
		hooks: options.hooks,
		endpoints: cloudsmithEndpointsNested,
		webhooks: cloudsmithWebhooks,
		webhookSchemas: cloudsmithWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: cloudsmithAuthConfig,
		endpointMeta: cloudsmithEndpointMeta,
		endpointSchemas: cloudsmithEndpointSchemas,
		pluginWebhookMatcher: matchCloudsmithWebhook,
		pluginTenantWebhookMatcher: matchCloudsmithTenantWebhook,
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
		keyBuilder: async (ctx: CloudsmithKeyBuilderContext, source) => {
			const tenantOptions: CloudsmithPluginOptions =
				ctx.tenantId === undefined || ctx.tenantId === 'default' ? options : {};
			if (source === 'webhook') {
				if (tenantOptions.webhookSecret) return tenantOptions.webhookSecret;
				const secret = await tryGetStoredKey(() =>
					ctx.keys?.get_webhook_signature(),
				);
				if (!secret?.trim()) {
					throw new AuthMissingError('cloudsmith', 'webhook_signature');
				}
				return secret;
			}
			if (tenantOptions.key) {
				// Fails fast (AuthMissingError) when the key cannot be used as configured.
				await resolveCloudsmithTarget({
					key: tenantOptions.key,
					options: tenantOptions,
					keys: ctx.keys,
				});
				return tenantOptions.key;
			}

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('cloudsmith', 'api_key');
			await resolveCloudsmithTarget({
				key: storedKey,
				options: tenantOptions,
				keys: ctx.keys,
			});
			return storedKey;
		},
	} satisfies InternalCloudsmithPlugin;
}

export {
	CLOUDSMITH_OPERATION_IDS,
	createCloudsmithOperation,
	getCloudsmithInputSchema,
	getCloudsmithOutputSchema,
} from './endpoints';
export type {
	CloudsmithEndpointInputs,
	CloudsmithEndpointOutputs,
	CloudsmithJsonValue,
	CloudsmithOperationId,
} from './endpoints/types';
export {
	CloudsmithEndpointInputSchemas,
	CloudsmithEndpointOutputSchemas,
} from './endpoints/types';
export {
	cloudsmithEventOf,
	verifyCloudsmithSignature,
} from './webhooks';
