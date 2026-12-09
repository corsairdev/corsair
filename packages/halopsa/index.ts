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
import { createHaloPSATokenResolver } from './auth';
import { halopsaHost, tryGetStoredKey } from './client';
import {
	halopsaEndpointMeta as generatedEndpointMeta,
	halopsaEndpointSchemas,
	halopsaEndpointsNested,
} from './endpoints/catalog';
import type {
	HaloPSAEndpointInputs,
	HaloPSAEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { HaloPSASchema } from './schema';

export type HaloPSAPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/**
	 * The instance's host, such as acme.halopsa.com (Halo shows it on
	 * Configuration > Integrations > Halo API). Default tenant only; a stored
	 * `host` wins, and one that differs from this option is refused.
	 */
	host?: string;
	/**
	 * A Halo API application's Client ID and Secret (authentication method
	 * "Client ID and Secret (Services)"). The plugin exchanges them for an
	 * access token at https://<host>/auth/token, keeps the token per tenant and
	 * mints a new one before it expires. Default tenant only.
	 */
	clientId?: string;
	clientSecret?: string;
	/** The Tenant shown on the Halo API page of some hosted instances. Default tenant only. */
	tenant?: string;
	/** The scopes to ask for, separated by spaces; `all` when left out. Default tenant only. */
	scope?: string;
	/**
	 * An access token you mint yourself, sent as is. Default tenant only; the
	 * client credential above is the usual way in.
	 */
	key?: string;
	hooks?: InternalHaloPSAPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof halopsaEndpointsNested>;
};

/**
 * One Halo API application per connected account: its Client ID and Secret,
 * the instance's host and, for some hosted instances, the Halo tenant, plus
 * the scopes to ask for (`all` when none is stored). `api_key` can instead
 * hold an access token the account mints itself.
 */
export const halopsaAuthConfig = {
	api_key: {
		account: ['client_id', 'client_secret', 'host', 'tenant', 'scope'] as const,
	},
} as const satisfies PluginAuthConfig;

export type HaloPSAContext = CorsairPluginContext<
	typeof HaloPSASchema,
	HaloPSAPluginOptions,
	undefined,
	typeof halopsaAuthConfig
>;

export type HaloPSAKeyBuilderContext = KeyBuilderContext<
	HaloPSAPluginOptions,
	typeof halopsaAuthConfig
>;

export type HaloPSABoundEndpoints = BindEndpoints<
	typeof halopsaEndpointsNested
>;

export type HaloPSAEndpoints = {
	[Id in keyof HaloPSAEndpointOutputs]: CorsairEndpoint<
		HaloPSAContext,
		HaloPSAEndpointInputs[Id],
		HaloPSAEndpointOutputs[Id]
	>;
};

export { halopsaEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const halopsaEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof halopsaEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseHaloPSAPlugin<T extends HaloPSAPluginOptions> = CorsairPlugin<
	'halopsa',
	typeof HaloPSASchema,
	typeof halopsaEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof halopsaAuthConfig
>;

export type InternalHaloPSAPlugin = BaseHaloPSAPlugin<HaloPSAPluginOptions>;

export type ExternalHaloPSAPlugin<T extends HaloPSAPluginOptions> =
	BaseHaloPSAPlugin<T>;

export function halopsa<const T extends HaloPSAPluginOptions>(
	// Safe: every HaloPSAPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: HaloPSAPluginOptions & T = {} as HaloPSAPluginOptions & T,
): ExternalHaloPSAPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	const resolveToken = createHaloPSATokenResolver();
	return {
		id: 'halopsa',
		schema: HaloPSASchema,
		options: options,
		hooks: options.hooks,
		endpoints: halopsaEndpointsNested,
		webhooks: {},
		authConfig: halopsaAuthConfig,
		endpointMeta: halopsaEndpointMeta,
		endpointSchemas: halopsaEndpointSchemas,
		pluginWebhookMatcher: () => false,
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
		keyBuilder: async (ctx: HaloPSAKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			// Plugin options belong to the default tenant; every other tenant uses
			// its own stored values.
			const tenant = ctx.tenantId ?? 'default';
			const local = tenant === 'default' ? options : undefined;
			const [storedHost, storedTenant, storedScope] = await Promise.all([
				tryGetStoredKey(() => ctx.keys?.get_host?.()),
				tryGetStoredKey(() => ctx.keys?.get_tenant?.()),
				tryGetStoredKey(() => ctx.keys?.get_scope?.()),
			]);
			// A stored host wins; one that differs from the option is refused, so
			// option secrets never go to another instance.
			if (
				storedHost &&
				local?.host &&
				halopsaHost(storedHost) !== halopsaHost(local.host)
			) {
				throw new Error('HaloPSA credential belongs to a different instance');
			}
			const hostValue = storedHost ?? local?.host;
			// No host: AuthMissingError makes core ask the tenant to connect.
			if (!hostValue) throw new AuthMissingError('halopsa', 'api_key');
			const host = halopsaHost(hostValue);
			// The token and the instance's host travel together as one value, so
			// the transport never resolves them separately.
			const bind = (key: string) => JSON.stringify({ key, host });
			if (local?.key) return bind(local.key);
			const explicit =
				local?.clientId !== undefined || local?.clientSecret !== undefined;
			const [clientId, clientSecret] = explicit
				? [local?.clientId, local?.clientSecret]
				: await Promise.all([
						tryGetStoredKey(() => ctx.keys?.get_client_id()),
						tryGetStoredKey(() => ctx.keys?.get_client_secret()),
					]);
			if (clientId && clientSecret) {
				const token = await resolveToken(tenant, {
					host,
					tenant: storedTenant ?? local?.tenant,
					clientId,
					clientSecret,
					scope: storedScope ?? local?.scope,
				});
				return bind(token);
			}
			if (explicit) throw new AuthMissingError('halopsa', 'api_key');
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('halopsa', 'api_key');
			return bind(storedKey);
		},
	} satisfies InternalHaloPSAPlugin;
}

export { HALOPSA_DEFAULT_SCOPE, halopsaTokenUrl } from './auth';
export { halopsaHost } from './client';
export {
	createHaloPSAOperation,
	getHaloPSAInputSchema,
	getHaloPSAOutputSchema,
	HALOPSA_OPERATION_IDS,
} from './endpoints';
export type {
	HaloPSAEndpointInputs,
	HaloPSAEndpointOutputs,
	HaloPSAJsonValue,
	HaloPSAOperationId,
} from './endpoints/types';
export {
	HaloPSAEndpointInputSchemas,
	HaloPSAEndpointOutputSchemas,
} from './endpoints/types';
