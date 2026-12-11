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
import { createTokenResolver } from './auth';
import { tryGetStoredKey } from './client';
import {
	zettleEndpointMeta as generatedEndpointMeta,
	zettleEndpointSchemas,
	zettleEndpointsNested,
} from './endpoints/catalog';
import type { ZettleAcknowledgement } from './endpoints/operations';
import type {
	ZettleEndpointInputs,
	ZettleEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { ZettleSchema } from './schema';
import {
	zettleTenantMatch,
	zettleWebhookSchemas,
	zettleWebhooks,
} from './webhooks';

export type ZettlePluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Use the personal assertion key and client ID for a registered self-hosted app, or pass an existing OAuth access token. */
	key?: string;
	/** Client ID of the self-hosted POS app. */
	clientId?: string;
	/** Optional externally issued OAuth access token. */
	accessToken?: string;
	/** Zettle Pusher signing key for the default tenant. */
	webhookSecret?: string;
	/** POS organization UUID associated with the default tenant webhook secret. */
	webhookOrganizationId?: string;
	hooks?: InternalZettlePlugin['hooks'];
	webhookHooks?: InternalZettlePlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof zettleEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const zettleAuthConfig = {
	api_key: {
		account: ['client_id', 'access_token', 'webhook_organization_id'],
	},
} as const satisfies PluginAuthConfig;

export type ZettleContext = CorsairPluginContext<
	typeof ZettleSchema,
	ZettlePluginOptions,
	undefined,
	typeof zettleAuthConfig
>;

export type ZettleKeyBuilderContext = KeyBuilderContext<
	ZettlePluginOptions,
	typeof zettleAuthConfig
>;

export type ZettleBoundEndpoints = BindEndpoints<typeof zettleEndpointsNested>;

export type ZettleEndpoints = {
	[Id in keyof ZettleEndpointOutputs]: CorsairEndpoint<
		ZettleContext,
		ZettleEndpointInputs[Id],
		ZettleEndpointOutputs[Id] | ZettleAcknowledgement
	>;
};

export { zettleEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const zettleEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof zettleEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseZettlePlugin<T extends ZettlePluginOptions> = CorsairPlugin<
	'zettle',
	typeof ZettleSchema,
	typeof zettleEndpointsNested,
	typeof zettleWebhooks,
	T,
	typeof defaultAuthType,
	typeof zettleAuthConfig
>;

export type InternalZettlePlugin = BaseZettlePlugin<ZettlePluginOptions>;

export type ExternalZettlePlugin<T extends ZettlePluginOptions> =
	BaseZettlePlugin<T>;

export function zettle<const T extends ZettlePluginOptions>(
	// Safe: every ZettlePluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: ZettlePluginOptions & T = {} as ZettlePluginOptions & T,
): ExternalZettlePlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	const getAccessToken = createTokenResolver();
	return {
		id: 'zettle',
		schema: ZettleSchema,
		options: options,
		hooks: options.hooks,
		webhookHooks: options.webhookHooks,
		endpoints: zettleEndpointsNested,
		webhooks: zettleWebhooks,
		webhookSchemas: zettleWebhookSchemas,
		authConfig: zettleAuthConfig,
		endpointMeta: zettleEndpointMeta,
		endpointSchemas: zettleEndpointSchemas,
		pluginWebhookMatcher: (request) =>
			Object.keys(request.headers).some(
				(name) => name.toLowerCase() === 'x-izettle-signature',
			),
		pluginTenantWebhookMatcher: zettleTenantMatch,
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
		keyBuilder: async (ctx: ZettleKeyBuilderContext, source) => {
			const useOptions = ctx.tenantId === 'default';
			if (source === 'webhook') {
				const secret = await tryGetStoredKey(() =>
					ctx.keys?.get_webhook_signature(),
				);
				return secret ?? (useOptions ? options.webhookSecret : undefined) ?? '';
			}
			const storedToken = await tryGetStoredKey(() =>
				ctx.keys?.get_access_token(),
			);
			if (storedToken) return storedToken;
			const [assertion, clientId] = await Promise.all([
				tryGetStoredKey(() => ctx.keys?.get_api_key()),
				tryGetStoredKey(() => ctx.keys?.get_client_id()),
			]);
			if (assertion || clientId) {
				if (!assertion || !clientId)
					throw new AuthMissingError('zettle', 'api_key');
				return getAccessToken(ctx.tenantId, clientId, assertion);
			}
			if (useOptions && options.accessToken) return options.accessToken;
			if (useOptions && options.key && options.clientId)
				return getAccessToken(ctx.tenantId, options.clientId, options.key);
			throw new AuthMissingError('zettle', 'api_key');
		},
	} satisfies InternalZettlePlugin;
}

export {
	createZettleOperation,
	getZettleInputSchema,
	getZettleOutputSchema,
	ZETTLE_OPERATION_IDS,
} from './endpoints';
export type {
	ZettleEndpointInputs,
	ZettleEndpointOutputs,
	ZettleJsonValue,
	ZettleOperationId,
} from './endpoints/types';
export {
	ZettleEndpointInputSchemas,
	ZettleEndpointOutputSchemas,
} from './endpoints/types';
