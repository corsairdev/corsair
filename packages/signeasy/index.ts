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
	signeasyEndpointMeta as generatedEndpointMeta,
	signeasyEndpointSchemas,
	signeasyEndpointsNested,
} from './endpoints/catalog';
import type {
	SigneasyEndpointInputs,
	SigneasyEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { SigneasySchema } from './schema';
import {
	matchSigneasyTenant,
	matchSigneasyWebhook,
	signeasyWebhookSchemas,
	signeasyWebhooks,
} from './webhooks';

export type SigneasyPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** A Signeasy sandbox or live OAuth access token. */
	key?: string;

	hooks?: InternalSigneasyPlugin['hooks'];
	webhookHooks?: InternalSigneasyPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof signeasyEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const signeasyAuthConfig = {
	api_key: { account: ['owner_user_id'] as const },
} as const satisfies PluginAuthConfig;

export type SigneasyContext = CorsairPluginContext<
	typeof SigneasySchema,
	SigneasyPluginOptions,
	undefined,
	typeof signeasyAuthConfig
>;

export type SigneasyKeyBuilderContext = KeyBuilderContext<
	SigneasyPluginOptions,
	typeof signeasyAuthConfig
>;

export type SigneasyBoundEndpoints = BindEndpoints<
	typeof signeasyEndpointsNested
>;

export type SigneasyEndpoints = {
	[Id in keyof SigneasyEndpointOutputs]: CorsairEndpoint<
		SigneasyContext,
		SigneasyEndpointInputs[Id],
		SigneasyEndpointOutputs[Id]
	>;
};

export { signeasyEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const signeasyEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof signeasyEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseSigneasyPlugin<T extends SigneasyPluginOptions> = CorsairPlugin<
	'signeasy',
	typeof SigneasySchema,
	typeof signeasyEndpointsNested,
	typeof signeasyWebhooks,
	T,
	typeof defaultAuthType,
	typeof signeasyAuthConfig
>;

export type InternalSigneasyPlugin = BaseSigneasyPlugin<SigneasyPluginOptions>;

export type ExternalSigneasyPlugin<T extends SigneasyPluginOptions> =
	BaseSigneasyPlugin<T>;

export function signeasy<const T extends SigneasyPluginOptions>(
	// Safe: every SigneasyPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: SigneasyPluginOptions & T = {} as SigneasyPluginOptions & T,
): ExternalSigneasyPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'signeasy',
		schema: SigneasySchema,
		options: options,
		hooks: options.hooks,
		webhookHooks: options.webhookHooks,
		endpoints: signeasyEndpointsNested,
		webhooks: signeasyWebhooks,
		webhookSchemas: signeasyWebhookSchemas,
		authConfig: signeasyAuthConfig,
		endpointMeta: signeasyEndpointMeta,
		endpointSchemas: signeasyEndpointSchemas,
		pluginWebhookMatcher: matchSigneasyWebhook,
		pluginTenantWebhookMatcher: matchSigneasyTenant,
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
		keyBuilder: async (ctx: SigneasyKeyBuilderContext, source) => {
			if (source === 'webhook') {
				const [owner, token] = await Promise.all([
					tryGetStoredKey(() => ctx.keys.get_owner_user_id()),
					tryGetStoredKey(() => ctx.keys.get_webhook_signature()),
				]);
				return owner && token ? JSON.stringify({ owner, token }) : '';
			}
			if ((ctx.tenantId ?? 'default') === 'default' && options.key)
				return options.key;

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('signeasy', 'api_key');
			return storedKey;
		},
	} satisfies InternalSigneasyPlugin;
}

export {
	createSigneasyOperation,
	getSigneasyInputSchema,
	getSigneasyOutputSchema,
	SIGNEASY_OPERATION_IDS,
} from './endpoints';
export type {
	SigneasyEndpointInputs,
	SigneasyEndpointOutputs,
	SigneasyJsonValue,
	SigneasyOperationId,
} from './endpoints/types';
export {
	SigneasyEndpointInputSchemas,
	SigneasyEndpointOutputSchemas,
} from './endpoints/types';
