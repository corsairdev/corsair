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
import type { WorkOSAuthOptions } from './auth';
import {
	checkWorkOSStoredPairing,
	resolveWorkOSTarget,
	workosAccountFields,
} from './auth';
import { tryGetStoredKey } from './client';
import {
	workosEndpointMeta as generatedEndpointMeta,
	workosEndpointSchemas,
	workosEndpointsNested,
} from './endpoints/catalog';
import type {
	WorkOSEndpointInputs,
	WorkOSEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { WorkOSSchema } from './schema';
import {
	matchWorkOSWebhook,
	workosWebhookSchemas,
	workosWebhooks,
} from './webhooks';

export type WorkOSPluginOptions = WorkOSAuthOptions & {
	authType?: PickAuth<'api_key'>;
	/** WorkOS API key for the environment to manage. */
	key?: string;
	/**
	 * The signing secret of the webhook endpoint. Left out, the plugin reads
	 * the account's stored webhook_signature.
	 */
	webhookSecret?: string;
	hooks?: InternalWorkOSPlugin['hooks'];
	webhookHooks?: InternalWorkOSPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof workosEndpointsNested>;
};

/**
 * One API key per connected account. The API uses api.workos.com so the account stores it
 * beside the key (auth.ts reads it).
 */
export const workosAuthConfig = {
	api_key: {
		account: workosAccountFields,
	},
} as const satisfies PluginAuthConfig;

export type WorkOSContext = CorsairPluginContext<
	typeof WorkOSSchema,
	WorkOSPluginOptions,
	undefined,
	typeof workosAuthConfig
>;

export type WorkOSKeyBuilderContext = KeyBuilderContext<
	WorkOSPluginOptions,
	typeof workosAuthConfig
>;

export type WorkOSBoundEndpoints = BindEndpoints<typeof workosEndpointsNested>;

export type WorkOSEndpoints = {
	[Id in keyof WorkOSEndpointOutputs]: CorsairEndpoint<
		WorkOSContext,
		WorkOSEndpointInputs[Id],
		WorkOSEndpointOutputs[Id]
	>;
};

export { workosEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const workosEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof workosEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseWorkOSPlugin<T extends WorkOSPluginOptions> = CorsairPlugin<
	'workos',
	typeof WorkOSSchema,
	typeof workosEndpointsNested,
	typeof workosWebhooks,
	T,
	typeof defaultAuthType,
	typeof workosAuthConfig
>;

export type InternalWorkOSPlugin = BaseWorkOSPlugin<WorkOSPluginOptions>;

export type ExternalWorkOSPlugin<T extends WorkOSPluginOptions> =
	BaseWorkOSPlugin<T>;

export function workos<const T extends WorkOSPluginOptions>(
	// Safe: every WorkOSPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: WorkOSPluginOptions & T = {} as WorkOSPluginOptions & T,
): ExternalWorkOSPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'workos',
		schema: WorkOSSchema,
		options: options,
		hooks: options.hooks,
		endpoints: workosEndpointsNested,
		webhooks: workosWebhooks,
		webhookSchemas: workosWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: workosAuthConfig,
		endpointMeta: workosEndpointMeta,
		endpointSchemas: workosEndpointSchemas,
		pluginWebhookMatcher: matchWorkOSWebhook,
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
		keyBuilder: async (ctx: WorkOSKeyBuilderContext, source) => {
			const tenantOptions: WorkOSPluginOptions =
				ctx.tenantId === undefined || ctx.tenantId === 'default' ? options : {};
			if (source === 'webhook') {
				if (tenantOptions.webhookSecret) return tenantOptions.webhookSecret;
				const secret = await tryGetStoredKey(() =>
					ctx.keys?.get_webhook_signature(),
				);
				if (!secret?.trim()) {
					throw new AuthMissingError('workos', 'webhook_signature');
				}
				return secret;
			}
			if (tenantOptions.key) {
				// Fails fast (AuthMissingError) when the site the key belongs to is not set.
				await resolveWorkOSTarget({
					key: tenantOptions.key,
					options: tenantOptions,
					keys: ctx.keys,
				});
				return tenantOptions.key;
			}

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('workos', 'api_key');
			// A stored key belongs to the stored site: a site option pointing
			// elsewhere would hand it to another host, so that needs its own key.
			await checkWorkOSStoredPairing(tenantOptions, ctx.keys);
			await resolveWorkOSTarget({
				key: storedKey,
				options: tenantOptions,
				keys: ctx.keys,
			});
			return storedKey;
		},
	} satisfies InternalWorkOSPlugin;
}

export {
	createWorkOSOperation,
	getWorkOSInputSchema,
	getWorkOSOutputSchema,
	WORKOS_OPERATION_IDS,
} from './endpoints';
export type {
	WorkOSEndpointInputs,
	WorkOSEndpointOutputs,
	WorkOSJsonValue,
	WorkOSOperationId,
} from './endpoints/types';
export {
	WorkOSEndpointInputSchemas,
	WorkOSEndpointOutputSchemas,
} from './endpoints/types';
