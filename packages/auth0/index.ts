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
import type { Auth0AuthOptions } from './auth';
import {
	auth0AccountFields,
	auth0UsesFactoryCredentials,
	createAuth0TokenResolver,
} from './auth';
import { tryGetStoredKey } from './client';
import {
	auth0EndpointSchemas,
	auth0EndpointsNested,
	auth0EndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	Auth0EndpointInputs,
	Auth0EndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { Auth0Schema } from './schema';
import {
	auth0WebhookSchemas,
	auth0Webhooks,
	matchAuth0TenantWebhook,
	matchAuth0Webhook,
} from './webhooks';

export type Auth0PluginOptions = Auth0AuthOptions & {
	authType?: PickAuth<'api_key'>;
	/** Existing Management API token. Set clientId and clientSecret to exchange machine-to-machine credentials automatically. */
	key?: string;
	/**
	 * The signing secret of the webhook endpoint. Left out, the plugin reads
	 * the account's stored webhook_signature.
	 */
	webhookSecret?: string;
	hooks?: InternalAuth0Plugin['hooks'];
	webhookHooks?: InternalAuth0Plugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof auth0EndpointsNested>;
};

/**
 * One API key per connected account. The Auth0 tenant origin is account configuration so the account stores it
 * beside the key (auth.ts reads it).
 */
export const auth0AuthConfig = {
	api_key: {
		account: auth0AccountFields,
	},
} as const satisfies PluginAuthConfig;

export type Auth0Context = CorsairPluginContext<
	typeof Auth0Schema,
	Auth0PluginOptions,
	undefined,
	typeof auth0AuthConfig
>;

export type Auth0KeyBuilderContext = KeyBuilderContext<
	Auth0PluginOptions,
	typeof auth0AuthConfig
>;

export type Auth0BoundEndpoints = BindEndpoints<typeof auth0EndpointsNested>;

export type Auth0Endpoints = {
	[Id in keyof Auth0EndpointOutputs]: CorsairEndpoint<
		Auth0Context,
		Auth0EndpointInputs[Id],
		Auth0EndpointOutputs[Id]
	>;
};

export { auth0EndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const auth0EndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof auth0EndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseAuth0Plugin<T extends Auth0PluginOptions> = CorsairPlugin<
	'auth0',
	typeof Auth0Schema,
	typeof auth0EndpointsNested,
	typeof auth0Webhooks,
	T,
	typeof defaultAuthType,
	typeof auth0AuthConfig
>;

export type InternalAuth0Plugin = BaseAuth0Plugin<Auth0PluginOptions>;

export type ExternalAuth0Plugin<T extends Auth0PluginOptions> =
	BaseAuth0Plugin<T>;

export function auth0<const T extends Auth0PluginOptions>(
	// Safe: every Auth0PluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: Auth0PluginOptions & T = {} as Auth0PluginOptions & T,
): ExternalAuth0Plugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	const resolveToken = createAuth0TokenResolver();
	return {
		id: 'auth0',
		schema: Auth0Schema,
		options: options,
		hooks: options.hooks,
		endpoints: auth0EndpointsNested,
		webhooks: auth0Webhooks,
		webhookSchemas: auth0WebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: auth0AuthConfig,
		endpointMeta: auth0EndpointMeta,
		endpointSchemas: auth0EndpointSchemas,
		pluginWebhookMatcher: matchAuth0Webhook,
		pluginTenantWebhookMatcher: matchAuth0TenantWebhook,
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
		keyBuilder: async (ctx: Auth0KeyBuilderContext, source) => {
			if (source === 'webhook') {
				if (
					auth0UsesFactoryCredentials(ctx.tenantId) &&
					options.webhookSecret
				) {
					return options.webhookSecret;
				}
				const secret = await tryGetStoredKey(() =>
					ctx.keys?.get_webhook_signature(),
				);
				if (!secret?.trim()) {
					throw new AuthMissingError('auth0', 'webhook_signature');
				}
				return secret;
			}
			return resolveToken(ctx.tenantId, options, ctx.keys);
		},
	} satisfies InternalAuth0Plugin;
}

export {
	AUTH0_OPERATION_IDS,
	createAuth0Operation,
	getAuth0InputSchema,
	getAuth0OutputSchema,
} from './endpoints';
export type {
	Auth0EndpointInputs,
	Auth0EndpointOutputs,
	Auth0JsonValue,
	Auth0OperationId,
} from './endpoints/types';
export {
	Auth0EndpointInputSchemas,
	Auth0EndpointOutputSchemas,
} from './endpoints/types';
