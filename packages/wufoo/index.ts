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
import type { WufooAuthOptions } from './auth';
import { requestSubdomain, subdomainFor, wufooAccountFields } from './auth';
import { tryGetStoredKey } from './client';
import {
	wufooEndpointMeta as generatedEndpointMeta,
	wufooEndpointSchemas,
	wufooEndpointsNested,
} from './endpoints/catalog';
import type {
	WufooEndpointInputs,
	WufooEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { WufooSchema } from './schema';
import {
	matchWufooWebhook,
	wufooWebhookSchemas,
	wufooWebhooksNested,
} from './webhooks';

export type WufooPluginOptions = WufooAuthOptions & {
	authType?: PickAuth<'api_key'>;
	/**
	 * A Wufoo API key, from Form Manager > More > API Information on any form,
	 * for the default tenant. Other tenants use their stored key. Needs the
	 * `subdomain` option too: the key is only sent to its own account.
	 */
	key?: string;
	/**
	 * The handshake keys of the default tenant's Wufoo webhooks: a list, or one
	 * string with the keys separated by commas or spaces. webhooks.add sends
	 * the first one as the new webhook's `handshakeKey`. Other tenants store
	 * theirs as their account's `webhook_signature`, in the same form.
	 */
	webhookSecret?: string | readonly string[];
	hooks?: InternalWufooPlugin['hooks'];
	webhookHooks?: InternalWufooPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof wufooEndpointsNested>;
};

/**
 * One API key per connected account, sent as the HTTP Basic user name, plus
 * the account's subdomain. Declaring `account: ['subdomain']` generates
 * `ctx.keys.get_subdomain()`.
 */
export const wufooAuthConfig = {
	api_key: { account: wufooAccountFields },
} as const satisfies PluginAuthConfig;

export type WufooContext = CorsairPluginContext<
	typeof WufooSchema,
	WufooPluginOptions,
	undefined,
	typeof wufooAuthConfig
>;

export type WufooKeyBuilderContext = KeyBuilderContext<
	WufooPluginOptions,
	typeof wufooAuthConfig
>;

export type WufooBoundEndpoints = BindEndpoints<typeof wufooEndpointsNested>;

export type WufooEndpoints = {
	[Id in keyof WufooEndpointOutputs]: CorsairEndpoint<
		WufooContext,
		WufooEndpointInputs[Id],
		WufooEndpointOutputs[Id]
	>;
};

export { wufooEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const wufooEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof wufooEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseWufooPlugin<T extends WufooPluginOptions> = CorsairPlugin<
	'wufoo',
	typeof WufooSchema,
	typeof wufooEndpointsNested,
	typeof wufooWebhooksNested,
	T,
	typeof defaultAuthType,
	typeof wufooAuthConfig
>;

export type InternalWufooPlugin = BaseWufooPlugin<WufooPluginOptions>;

export type ExternalWufooPlugin<T extends WufooPluginOptions> =
	BaseWufooPlugin<T>;

export function wufoo<const T extends WufooPluginOptions>(
	// Safe: every WufooPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: WufooPluginOptions & T = {} as WufooPluginOptions & T,
): ExternalWufooPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'wufoo',
		schema: WufooSchema,
		options: options,
		hooks: options.hooks,
		endpoints: wufooEndpointsNested,
		webhooks: wufooWebhooksNested,
		webhookSchemas: wufooWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: wufooAuthConfig,
		endpointMeta: wufooEndpointMeta,
		endpointSchemas: wufooEndpointSchemas,
		pluginWebhookMatcher: matchWufooWebhook,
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
		keyBuilder: async (ctx: WufooKeyBuilderContext, source) => {
			// The key, subdomain and webhookSecret options are the default tenant's;
			// another tenant uses what its own connection stored.
			const local = ctx.tenantId === 'default' ? options : undefined;
			if (source === 'webhook') {
				const secrets = local?.webhookSecret;
				if (secrets !== undefined) {
					return typeof secrets === 'string' ? secrets : secrets.join(',');
				}
				return (
					(await tryGetStoredKey(() =>
						ctx.keys?.get_webhook_signature
							? ctx.keys.get_webhook_signature()
							: Promise.resolve(undefined),
					)) ?? ''
				);
			}
			if (source !== 'endpoint') return '';
			// An empty key option means none: the stored key is used.
			const optionKey = local?.key || undefined;
			// The key and subdomain options are one account: a stored subdomain
			// may be another account's, so the key option never goes to it.
			if (optionKey && !local?.subdomain) {
				throw new Error(
					'Wufoo: set the subdomain option with the key option, so the key is only sent to its own account',
				);
			}
			const [subdomain, storedKey] = await Promise.all([
				subdomainFor(ctx),
				optionKey ? undefined : tryGetStoredKey(() => ctx.keys?.get_api_key()),
			]);
			const key = optionKey ?? storedKey;
			// No key or subdomain: AuthMissingError makes core ask the tenant to connect.
			if (!key || !subdomain) throw new AuthMissingError('wufoo', 'api_key');
			// Core copies this per-call context into the endpoint and any retry.
			Object.assign(ctx, { [requestSubdomain]: subdomain });
			return key;
		},
	} satisfies InternalWufooPlugin;
}

export { wufooOrigin } from './auth';
export {
	createWufooOperation,
	getWufooInputSchema,
	getWufooOutputSchema,
	WUFOO_OPERATION_IDS,
} from './endpoints';
export type {
	WufooEndpointInputs,
	WufooEndpointOutputs,
	WufooJsonValue,
	WufooOperationId,
} from './endpoints/types';
export {
	WufooEndpointInputSchemas,
	WufooEndpointOutputSchemas,
} from './endpoints/types';
export {
	deliveryFields,
	matchWufooWebhook,
	secretsOf,
	verifyWufooHandshake,
	WufooEntryCreatedSchema,
	wufooWebhookEvents,
	wufooWebhookSchemas,
	wufooWebhooksNested,
} from './webhooks';
