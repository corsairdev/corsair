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
import { createTokenProvider, EMARSYS_TOKEN_URL } from './auth';
import { tryGetStoredKey } from './client';
import {
	emarsysEndpointSchemas,
	emarsysEndpointsNested,
	emarsysEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	EmarsysEndpointInputs,
	EmarsysEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { EmarsysSchema } from './schema';

export type EmarsysPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Create OpenID Connect client credentials in Management, Security Settings. */
	clientId?: string;
	clientSecret?: string;
	/** The client secret in the API-key connection slot. */
	key?: string;
	/** The token endpoint shown alongside the client credentials. */
	tokenEndpoint?: string;
	hooks?: InternalEmarsysPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof emarsysEndpointsNested>;
};

/** Client credentials are stored per connected account. */
export const emarsysAuthConfig = {
	api_key: {
		account: ['client_id', 'client_secret', 'token_endpoint'] as const,
	},
} as const satisfies PluginAuthConfig;

export type EmarsysContext = CorsairPluginContext<
	typeof EmarsysSchema,
	EmarsysPluginOptions,
	undefined,
	typeof emarsysAuthConfig
>;

export type EmarsysKeyBuilderContext = KeyBuilderContext<
	EmarsysPluginOptions,
	typeof emarsysAuthConfig
>;

export type EmarsysBoundEndpoints = BindEndpoints<
	typeof emarsysEndpointsNested
>;

export type EmarsysEndpoints = {
	[Id in keyof EmarsysEndpointOutputs]: CorsairEndpoint<
		EmarsysContext,
		EmarsysEndpointInputs[Id],
		EmarsysEndpointOutputs[Id]
	>;
};

export { emarsysEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const emarsysEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof emarsysEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseEmarsysPlugin<T extends EmarsysPluginOptions> = CorsairPlugin<
	'emarsys',
	typeof EmarsysSchema,
	typeof emarsysEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof emarsysAuthConfig
>;

export type InternalEmarsysPlugin = BaseEmarsysPlugin<EmarsysPluginOptions>;

export type ExternalEmarsysPlugin<T extends EmarsysPluginOptions> =
	BaseEmarsysPlugin<T>;

export function emarsys<const T extends EmarsysPluginOptions>(
	// Safe: every EmarsysPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: EmarsysPluginOptions & T = {} as EmarsysPluginOptions & T,
): ExternalEmarsysPlugin<T> {
	const getToken = createTokenProvider();
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'emarsys',
		schema: EmarsysSchema,
		options: options,
		hooks: options.hooks,
		endpoints: emarsysEndpointsNested,
		webhooks: {},
		authConfig: emarsysAuthConfig,
		endpointMeta: emarsysEndpointMeta,
		endpointSchemas: emarsysEndpointSchemas,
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
		keyBuilder: async (ctx: EmarsysKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			const tenant = ctx.tenantId ?? 'default';
			const fallback = tenant === 'default' ? options : undefined;
			const [storedId, storedSecret, storedKey, storedEndpoint] =
				await Promise.all([
					tryGetStoredKey(() => ctx.keys?.get_client_id?.()),
					tryGetStoredKey(() => ctx.keys?.get_client_secret?.()),
					tryGetStoredKey(() => ctx.keys?.get_api_key?.()),
					tryGetStoredKey(() => ctx.keys?.get_token_endpoint?.()),
				]);
			const clientId = storedId || fallback?.clientId;
			const clientSecret =
				storedSecret || storedKey || fallback?.clientSecret || fallback?.key;
			if (!clientId || !clientSecret)
				throw new AuthMissingError('emarsys', 'api_key');
			return getToken(tenant, {
				clientId,
				clientSecret,
				tokenEndpoint:
					storedEndpoint || fallback?.tokenEndpoint || EMARSYS_TOKEN_URL,
			});
		},
	} satisfies InternalEmarsysPlugin;
}

export {
	createEmarsysOperation,
	EMARSYS_OPERATION_IDS,
	getEmarsysInputSchema,
	getEmarsysOutputSchema,
} from './endpoints';
export type {
	EmarsysEndpointInputs,
	EmarsysEndpointOutputs,
	EmarsysJsonValue,
	EmarsysOperationId,
} from './endpoints/types';
export {
	EmarsysEndpointInputSchemas,
	EmarsysEndpointOutputSchemas,
} from './endpoints/types';
