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
	revolutbusinessEndpointMeta as generatedEndpointMeta,
	revolutbusinessEndpointSchemas,
	revolutbusinessEndpointsNested,
} from './endpoints/catalog';
import type {
	RevolutBusinessEndpointInputs,
	RevolutBusinessEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { RevolutBusinessSchema } from './schema';
import {
	matchRevolutBusinessTenant,
	revolutbusinessWebhookSchemas,
	revolutbusinessWebhooks,
} from './webhooks';

export type RevolutBusinessPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Revolut API Console Business API key. */
	key?: string;
	/** Use the sandbox for the default tenant. */
	sandbox?: boolean;
	/** Ed25519 private key in PEM format for a signing-enabled default-tenant key. */
	signingPrivateKey?: string;
	hooks?: InternalRevolutBusinessPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof revolutbusinessEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const revolutbusinessAuthConfig = {
	api_key: { account: ['environment', 'signing_private_key', 'webhook_route'] },
} as const satisfies PluginAuthConfig;

export type RevolutBusinessContext = CorsairPluginContext<
	typeof RevolutBusinessSchema,
	RevolutBusinessPluginOptions,
	undefined,
	typeof revolutbusinessAuthConfig
>;

export type RevolutBusinessKeyBuilderContext = KeyBuilderContext<
	RevolutBusinessPluginOptions,
	typeof revolutbusinessAuthConfig
>;

export type RevolutBusinessBoundEndpoints = BindEndpoints<
	typeof revolutbusinessEndpointsNested
>;

export type RevolutBusinessEndpoints = {
	[Id in keyof RevolutBusinessEndpointOutputs]: CorsairEndpoint<
		RevolutBusinessContext,
		RevolutBusinessEndpointInputs[Id],
		RevolutBusinessEndpointOutputs[Id]
	>;
};

export { revolutbusinessEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const revolutbusinessEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof revolutbusinessEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseRevolutBusinessPlugin<T extends RevolutBusinessPluginOptions> =
	CorsairPlugin<
		'revolutbusiness',
		typeof RevolutBusinessSchema,
		typeof revolutbusinessEndpointsNested,
		typeof revolutbusinessWebhooks,
		T,
		typeof defaultAuthType,
		typeof revolutbusinessAuthConfig
	>;

export type InternalRevolutBusinessPlugin =
	BaseRevolutBusinessPlugin<RevolutBusinessPluginOptions>;

export type ExternalRevolutBusinessPlugin<
	T extends RevolutBusinessPluginOptions,
> = BaseRevolutBusinessPlugin<T>;

export function revolutbusiness<const T extends RevolutBusinessPluginOptions>(
	// Safe: every RevolutBusinessPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: RevolutBusinessPluginOptions &
		T = {} as RevolutBusinessPluginOptions & T,
): ExternalRevolutBusinessPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'revolutbusiness',
		schema: RevolutBusinessSchema,
		options: options,
		hooks: options.hooks,
		endpoints: revolutbusinessEndpointsNested,
		webhooks: revolutbusinessWebhooks,
		webhookSchemas: revolutbusinessWebhookSchemas,
		authConfig: revolutbusinessAuthConfig,
		endpointMeta: revolutbusinessEndpointMeta,
		endpointSchemas: revolutbusinessEndpointSchemas,
		pluginWebhookMatcher: (request) =>
			matchRevolutBusinessTenant(request) !== null,
		pluginTenantWebhookMatcher: matchRevolutBusinessTenant,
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
		keyBuilder: async (ctx: RevolutBusinessKeyBuilderContext, source) => {
			if (source === 'webhook') {
				const route = await tryGetStoredKey(() =>
					ctx.keys?.get_webhook_route(),
				);
				const stored = await tryGetStoredKey(() =>
					ctx.keys?.get_webhook_signature(),
				);
				if (!route || !stored) return '';
				return JSON.stringify({ route, secrets: JSON.parse(stored) });
			}
			if ((ctx.tenantId ?? 'default') === 'default' && options.key)
				return options.key;

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('revolutbusiness', 'api_key');
			return storedKey;
		},
	} satisfies InternalRevolutBusinessPlugin;
}

export {
	createRevolutBusinessOperation,
	getRevolutBusinessInputSchema,
	getRevolutBusinessOutputSchema,
	REVOLUTBUSINESS_OPERATION_IDS,
} from './endpoints';
export type {
	RevolutBusinessEndpointInputs,
	RevolutBusinessEndpointOutputs,
	RevolutBusinessJsonValue,
	RevolutBusinessOperationId,
} from './endpoints/types';
export {
	RevolutBusinessEndpointInputSchemas,
	RevolutBusinessEndpointOutputSchemas,
} from './endpoints/types';
