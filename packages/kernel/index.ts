import type {
	AuthTypes,
	BindEndpoints,
	CorsairEndpoint,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	KeyBuilderContext,
	OAuthConfig,
	PickAuth,
	PluginAuthConfig,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
} from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import {
	createManagedPricingCredentialCache,
	resolveManagedAccessToken,
	resolveManagedPricingApiKey,
} from 'corsair/hub';
import { tryGetStoredKey } from './client';
import {
	kernelEndpointMeta as generatedEndpointMeta,
	kernelEndpointSchemas,
	kernelEndpointsNested,
} from './endpoints/catalog';
import type {
	KernelEndpointInputs,
	KernelEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { KernelSchema } from './schema';
import { assertReachable, isSignedIn, signInToken } from './signin';

export type KernelPluginOptions = {
	/**
	 * `api_key`: your own Kernel key (dashboard → API Keys).
	 * `managed_pricing`: Corsair Hub supplies Corsair's Kernel key and charges
	 * credits per call.
	 * `managed`: sign in with Kernel through Corsair, on your own Kernel account.
	 */
	authType?: PickAuth<'api_key' | 'managed' | 'managed_pricing'>;
	key?: string;
	/**
	 * A Kernel project id (`proj_…`, not its name). Sent as
	 * `X-Kernel-Project-Id` on every call, so an org-wide key only sees and
	 * creates resources in that project. Leave it out to use the org's default
	 * project, or when the key is already scoped to one project.
	 */
	projectId?: string;
	hooks?: InternalKernelPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof kernelEndpointsNested>;
};

export type KernelContext = CorsairPluginContext<
	typeof KernelSchema,
	KernelPluginOptions
>;

export type KernelKeyBuilderContext = KeyBuilderContext<KernelPluginOptions>;

export type KernelBoundEndpoints = BindEndpoints<typeof kernelEndpointsNested>;

export type KernelEndpoints = {
	[Id in keyof KernelEndpointOutputs]: CorsairEndpoint<
		KernelContext,
		KernelEndpointInputs[Id],
		KernelEndpointOutputs[Id]
	>;
};

/**
 * No webhook capability. Kernel reports progress through server-sent event
 * streams (left out, see README) and its telemetry destinations export OTLP to
 * a collector, not signed webhooks, so there is nothing for this plugin to
 * receive or verify.
 */
const kernelWebhooksNested = {} as const;

export { kernelEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const kernelEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof kernelEndpointsNested
	>;

const defaultAuthType: AuthTypes = 'api_key' as const;

export const kernelAuthConfig = {
	api_key: {},
	managed: {},
} as const satisfies PluginAuthConfig;

/**
 * Kernel's sign-in (OAuth 2.1, PKCE), from the metadata its REST API names:
 * https://api.onkernel.com/.well-known/oauth-protected-resource. `resource` is
 * that REST API, so the token is meant for it. The scopes are the ones this
 * plugin's operations use; Kernel has none for managing API keys.
 */
const KERNEL_OAUTH = {
	providerName: 'Kernel',
	authUrl: 'https://auth.onkernel.com/authorize',
	tokenUrl: 'https://auth.onkernel.com/token',
	scopes: [
		'audit_log_export_destinations:create',
		'audit_log_export_destinations:delete',
		'audit_log_export_destinations:read',
		'audit_log_export_destinations:use',
		'audit_log_export_destinations:write',
		'audit_logs:read',
		'auth_connections:create',
		'auth_connections:delete',
		'auth_connections:read',
		'auth_connections:use',
		'auth_connections:write',
		'browser_pools:create',
		'browser_pools:delete',
		'browser_pools:read',
		'browser_pools:use',
		'browser_pools:write',
		'browsers:create',
		'browsers:delete',
		'browsers:use',
		'browsers:write',
		'config_registry:create',
		'config_registry:read',
		'config_registry:write',
		'credential_providers:create',
		'credential_providers:delete',
		'credential_providers:read',
		'credential_providers:use',
		'credential_providers:write',
		'credentials:create',
		'credentials:delete',
		'credentials:read',
		'credentials:use',
		'credentials:write',
		'deployments:create',
		'deployments:delete',
		'deployments:read',
		'extensions:create',
		'extensions:delete',
		'extensions:read',
		'extensions:use',
		'invocations:create',
		'invocations:read',
		'invocations:write',
		'organizations:read',
		'organizations:write',
		'profiles:create',
		'profiles:delete',
		'profiles:read',
		'profiles:use',
		'profiles:write',
		'projects:create',
		'projects:delete',
		'projects:read',
		'projects:write',
		'proxies:create',
		'proxies:delete',
		'proxies:read',
		'proxies:use',
		'proxies:write',
		'searches:create',
		'searches:read',
		'searches:use',
		'tasks:create',
		'tasks:read',
		'tasks:write',
		'telemetry_destinations:create',
		'telemetry_destinations:delete',
		'telemetry_destinations:read',
		'telemetry_destinations:use',
		'telemetry_destinations:write',
		'vault_provider_configs:create',
		'vault_provider_configs:delete',
		'vault_provider_configs:read',
		'vault_provider_configs:use',
		'vault_provider_configs:write',
		'vaults:create',
		'vaults:delete',
		'vaults:read',
		'vaults:use',
		'vaults:write',
	],
	authParams: { resource: 'https://api.onkernel.com' },
	requiresRegisteredRedirect: true,
	pkce: true,
} satisfies OAuthConfig;

const kernelManagedPricingCache = createManagedPricingCredentialCache();

export type BaseKernelPlugin<T extends KernelPluginOptions> = CorsairPlugin<
	'kernel',
	typeof KernelSchema,
	typeof kernelEndpointsNested,
	typeof kernelWebhooksNested,
	T,
	typeof defaultAuthType
>;

export type InternalKernelPlugin = BaseKernelPlugin<KernelPluginOptions>;

export type ExternalKernelPlugin<T extends KernelPluginOptions> =
	BaseKernelPlugin<T>;

export function kernel<const T extends KernelPluginOptions>(
	incomingOptions: KernelPluginOptions & T = {} as KernelPluginOptions & T,
): ExternalKernelPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'kernel',
		authConfig: kernelAuthConfig,
		oauthConfig: KERNEL_OAUTH,
		schema: KernelSchema,
		options: options,
		hooks: options.hooks,
		endpoints: kernelEndpointsNested,
		webhooks: kernelWebhooksNested,
		endpointMeta: kernelEndpointMeta,
		endpointSchemas: kernelEndpointSchemas,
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
		keyBuilder: async (ctx: KernelKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			// Before asking to connect: a sign-in could not run it either.
			if (ctx.meteredOperationId)
				assertReachable(options, ctx.meteredOperationId);

			// A sign-in never falls back to a key from the options.
			if (ctx.authType === 'managed') {
				return signInToken('managed', () =>
					resolveManagedAccessToken(ctx, 'kernel'),
				);
			}

			// Core leaves out ctx.authType without a database, so the options decide.
			if (options.key && !isSignedIn(options)) return options.key;

			if (ctx.authType === 'managed_pricing') {
				// Core resolves the managed key itself when Hub is configured;
				// this covers a keyBuilder call made without that path.
				return resolveManagedPricingApiKey(ctx, {
					plugin: 'kernel',
					cache: kernelManagedPricingCache,
					operation: ctx.meteredOperationId,
				});
			}

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('kernel', options.authType);
			return storedKey;
		},
	} satisfies InternalKernelPlugin;
}

export {
	createKernelOperation,
	getKernelInputSchema,
	getKernelOutputSchema,
	KERNEL_OPERATION_IDS,
	KernelFileInputSchema,
} from './endpoints';
export type {
	KernelEndpointInputs,
	KernelEndpointOutputs,
	KernelJsonValue,
	KernelOperationId,
} from './endpoints/types';
export {
	KernelEndpointInputSchemas,
	KernelEndpointOutputSchemas,
} from './endpoints/types';
