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
import { createPersonioTokenResolver } from './auth';
import { tryGetStoredKey } from './client';
import {
	personioEndpointMeta as generatedEndpointMeta,
	personioEndpointSchemas,
	personioEndpointsNested,
} from './endpoints/catalog';
import type {
	PersonioEndpointInputs,
	PersonioEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { PersonioSchema } from './schema';
import {
	matchPersonioTenant,
	matchPersonioWebhook,
	personioWebhookSchemas,
	personioWebhooksNested,
} from './webhooks';

export type PersonioPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** A Personio access token, or configure clientId and clientSecret for token renewal. */
	key?: string;
	/**
	 * Personio v2 uses api.personio.de.
	 */
	clientId?: string;
	clientSecret?: string;
	webhookSecret?: string;
	webhookHooks?: InternalPersonioPlugin['webhookHooks'];
	hooks?: InternalPersonioPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof personioEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const personioAuthConfig = {
	api_key: { account: ['client_id', 'client_secret'] as const },
} as const satisfies PluginAuthConfig;

export type PersonioContext = CorsairPluginContext<
	typeof PersonioSchema,
	PersonioPluginOptions,
	undefined,
	typeof personioAuthConfig
>;

export type PersonioKeyBuilderContext = KeyBuilderContext<
	PersonioPluginOptions,
	typeof personioAuthConfig
>;

export type PersonioBoundEndpoints = BindEndpoints<
	typeof personioEndpointsNested
>;

export type PersonioEndpoints = {
	[Id in keyof PersonioEndpointOutputs]: CorsairEndpoint<
		PersonioContext,
		PersonioEndpointInputs[Id],
		PersonioEndpointOutputs[Id]
	>;
};

export { personioEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const personioEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof personioEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BasePersonioPlugin<T extends PersonioPluginOptions> = CorsairPlugin<
	'personio',
	typeof PersonioSchema,
	typeof personioEndpointsNested,
	typeof personioWebhooksNested,
	T,
	typeof defaultAuthType,
	typeof personioAuthConfig
>;

export type InternalPersonioPlugin = BasePersonioPlugin<PersonioPluginOptions>;

export type ExternalPersonioPlugin<T extends PersonioPluginOptions> =
	BasePersonioPlugin<T>;

export function personio<const T extends PersonioPluginOptions>(
	// Safe: every PersonioPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: PersonioPluginOptions & T = {} as PersonioPluginOptions & T,
): ExternalPersonioPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	const resolveToken = createPersonioTokenResolver();
	return {
		id: 'personio',
		schema: PersonioSchema,
		options: options,
		hooks: options.hooks,
		endpoints: personioEndpointsNested,
		webhooks: personioWebhooksNested,
		webhookSchemas: personioWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: personioAuthConfig,
		endpointMeta: personioEndpointMeta,
		endpointSchemas: personioEndpointSchemas,
		pluginWebhookMatcher: matchPersonioWebhook,
		pluginTenantWebhookMatcher: matchPersonioTenant,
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
		keyBuilder: async (ctx: PersonioKeyBuilderContext, source) => {
			const local =
				(ctx.tenantId ?? 'default') === 'default' ? options : undefined;
			if (source === 'webhook') {
				return (
					local?.webhookSecret ??
					(await tryGetStoredKey(() => ctx.keys.get_webhook_signature())) ??
					''
				);
			}
			if (local?.key) return local.key;
			const explicit =
				local?.clientId !== undefined || local?.clientSecret !== undefined;
			const [clientId, clientSecret] = explicit
				? [local?.clientId, local?.clientSecret]
				: await Promise.all([
						tryGetStoredKey(() => ctx.keys.get_client_id()),
						tryGetStoredKey(() => ctx.keys.get_client_secret()),
					]);
			if (clientId && clientSecret) {
				return resolveToken(ctx.tenantId, { clientId, clientSecret });
			}
			const key = await tryGetStoredKey(() => ctx.keys.get_api_key());
			if (!key) throw new AuthMissingError('personio', 'api_key');
			return key;
		},
	} satisfies InternalPersonioPlugin;
}

export {
	createPersonioOperation,
	getPersonioInputSchema,
	getPersonioOutputSchema,
	PERSONIO_OPERATION_IDS,
} from './endpoints';
export type {
	PersonioEndpointInputs,
	PersonioEndpointOutputs,
	PersonioJsonValue,
	PersonioOperationId,
} from './endpoints/types';
export {
	PersonioEndpointInputSchemas,
	PersonioEndpointOutputSchemas,
} from './endpoints/types';
