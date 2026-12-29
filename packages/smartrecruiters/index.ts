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
import { createSmartRecruitersTokenResolver } from './auth';
import { tryGetStoredKey } from './client';
import {
	smartrecruitersEndpointMeta as generatedEndpointMeta,
	smartrecruitersEndpointSchemas,
	smartrecruitersEndpointsNested,
} from './endpoints/catalog';
import type {
	SmartRecruitersEndpointInputs,
	SmartRecruitersEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { SmartRecruitersSchema } from './schema';
import {
	matchSmartRecruitersWebhook,
	smartrecruitersWebhookSchemas,
	smartrecruitersWebhooksNested,
} from './webhooks';

export type SmartRecruitersPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/**
	 * A SmartRecruiters API key from the Credential Manager (Settings > Apps &
	 * Integrations), sent in the X-SmartToken header. Default tenant only.
	 */
	key?: string;
	/**
	 * An OAuth client credential from the Credential Manager. The plugin
	 * exchanges it for an access token, keeps the token per tenant and mints a
	 * new one before it expires. Default tenant only.
	 */
	clientId?: string;
	clientSecret?: string;
	/**
	 * The subscriptions' secret keys (`subscriptions.getSecretKey`), separated
	 * by spaces, commas or new lines: a notification does not say which
	 * subscription sent it. Default tenant only; left out, the plugin reads the
	 * account's stored webhook_signature.
	 */
	webhookSecret?: string;
	hooks?: InternalSmartRecruitersPlugin['hooks'];
	webhookHooks?: InternalSmartRecruitersPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof smartrecruitersEndpointsNested>;
};

/**
 * One credential per connected account: an API key (`api_key`, sent in the
 * `X-SmartToken` header) or an OAuth client credential (`client_id` and
 * `client_secret`, exchanged for a bearer token).
 */
export const smartrecruitersAuthConfig = {
	api_key: {
		account: ['client_id', 'client_secret'] as const,
	},
} as const satisfies PluginAuthConfig;

export type SmartRecruitersContext = CorsairPluginContext<
	typeof SmartRecruitersSchema,
	SmartRecruitersPluginOptions,
	undefined,
	typeof smartrecruitersAuthConfig
>;

export type SmartRecruitersKeyBuilderContext = KeyBuilderContext<
	SmartRecruitersPluginOptions,
	typeof smartrecruitersAuthConfig
>;

export type SmartRecruitersBoundEndpoints = BindEndpoints<
	typeof smartrecruitersEndpointsNested
>;

export type SmartRecruitersEndpoints = {
	[Id in keyof SmartRecruitersEndpointOutputs]: CorsairEndpoint<
		SmartRecruitersContext,
		SmartRecruitersEndpointInputs[Id],
		SmartRecruitersEndpointOutputs[Id]
	>;
};

export { smartrecruitersEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const smartrecruitersEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof smartrecruitersEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseSmartRecruitersPlugin<T extends SmartRecruitersPluginOptions> =
	CorsairPlugin<
		'smartrecruiters',
		typeof SmartRecruitersSchema,
		typeof smartrecruitersEndpointsNested,
		typeof smartrecruitersWebhooksNested,
		T,
		typeof defaultAuthType,
		typeof smartrecruitersAuthConfig
	>;

export type InternalSmartRecruitersPlugin =
	BaseSmartRecruitersPlugin<SmartRecruitersPluginOptions>;

export type ExternalSmartRecruitersPlugin<
	T extends SmartRecruitersPluginOptions,
> = BaseSmartRecruitersPlugin<T>;

export function smartrecruiters<const T extends SmartRecruitersPluginOptions>(
	// Safe: every SmartRecruitersPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: SmartRecruitersPluginOptions &
		T = {} as SmartRecruitersPluginOptions & T,
): ExternalSmartRecruitersPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	const resolveToken = createSmartRecruitersTokenResolver();
	return {
		id: 'smartrecruiters',
		schema: SmartRecruitersSchema,
		options: options,
		hooks: options.hooks,
		endpoints: smartrecruitersEndpointsNested,
		webhooks: smartrecruitersWebhooksNested,
		webhookSchemas: smartrecruitersWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: smartrecruitersAuthConfig,
		endpointMeta: smartrecruitersEndpointMeta,
		endpointSchemas: smartrecruitersEndpointSchemas,
		pluginWebhookMatcher: matchSmartRecruitersWebhook,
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
		keyBuilder: async (ctx: SmartRecruitersKeyBuilderContext, source) => {
			// Plugin options belong to the default tenant; every other tenant uses
			// its own stored values.
			const tenant = ctx.tenantId ?? 'default';
			const local = tenant === 'default' ? options : undefined;
			if (source === 'webhook') {
				return (
					local?.webhookSecret ??
					(await tryGetStoredKey(() => ctx.keys?.get_webhook_signature())) ??
					''
				);
			}
			if (source !== 'endpoint') return '';
			if (local?.key) return local.key;
			const explicit =
				local?.clientId !== undefined || local?.clientSecret !== undefined;
			const [clientId, clientSecret] = explicit
				? [local?.clientId, local?.clientSecret]
				: await Promise.all([
						tryGetStoredKey(() => ctx.keys?.get_client_id()),
						tryGetStoredKey(() => ctx.keys?.get_client_secret()),
					]);
			if (clientId && clientSecret) {
				const credential = { clientId, clientSecret };
				const issued = await resolveToken(tenant, credential);
				// A token SmartRecruiters rejects while it still looks fresh (revoked or
				// rotated): core calls this once after a 401 on a read. It names the
				// rejected token, so concurrent 401s for it share one new token. Writes
				// are not replayed.
				(ctx as unknown as Record<string, unknown>)._refreshAuth = async () =>
					`Bearer ${await resolveToken(tenant, credential, issued)}`;
				return `Bearer ${issued}`;
			}
			// No credential: AuthMissingError makes core ask the tenant to connect.
			if (explicit) throw new AuthMissingError('smartrecruiters', 'api_key');
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('smartrecruiters', 'api_key');
			return storedKey;
		},
	} satisfies InternalSmartRecruitersPlugin;
}

export { SMARTRECRUITERS_TOKEN_URL } from './auth';
export {
	createSmartRecruitersOperation,
	getSmartRecruitersInputSchema,
	getSmartRecruitersOutputSchema,
	SMARTRECRUITERS_OPERATION_IDS,
} from './endpoints';
export type {
	SmartRecruitersEndpointInputs,
	SmartRecruitersEndpointOutputs,
	SmartRecruitersJsonValue,
	SmartRecruitersOperationId,
} from './endpoints/types';
export {
	SmartRecruitersEndpointInputSchemas,
	SmartRecruitersEndpointOutputSchemas,
} from './endpoints/types';
export {
	SMARTRECRUITERS_WEBHOOK_EVENTS,
	smartRecruitersSecretKeys,
	verifySmartRecruitersSignature,
} from './webhooks';
