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
import { AuthMissingError, getOAuthAccessToken } from 'corsair/core';
import { storedKey, TOKEN_URL } from './client';
import {
	fleetioEndpointSchemas,
	fleetioEndpointsNested,
	fleetioEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	FleetioEndpointInputs,
	FleetioEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { FleetioSchema } from './schema';
import {
	fleetioWebhookSchemas,
	fleetioWebhooks,
	matchFleetio,
	matchFleetioAccount,
} from './webhooks';

export type FleetioPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2'>;
	/** Fleetio API key or bearer token for the default tenant. */
	key?: string;
	/** Account-Token for the default tenant. */
	accountToken?: string;
	/** OAuth scopes granted to the Fleetio application. */
	scopes?: readonly string[];
	webhookHooks?: InternalFleetioPlugin['webhookHooks'];
	hooks?: InternalFleetioPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof fleetioEndpointsNested>;
};

export const fleetioAuthConfig = {
	api_key: { account: ['account_id', 'account_token'] as const },
	oauth_2: { account: ['account_id', 'account_token'] as const },
} as const satisfies PluginAuthConfig;

export type FleetioContext = CorsairPluginContext<
	typeof FleetioSchema,
	FleetioPluginOptions,
	undefined,
	typeof fleetioAuthConfig
>;

export type FleetioKeyBuilderContext = KeyBuilderContext<
	FleetioPluginOptions,
	typeof fleetioAuthConfig
>;

export type FleetioBoundEndpoints = BindEndpoints<
	typeof fleetioEndpointsNested
>;

export type FleetioEndpoints = {
	[Id in keyof FleetioEndpointOutputs]: CorsairEndpoint<
		FleetioContext,
		FleetioEndpointInputs[Id],
		FleetioEndpointOutputs[Id]
	>;
};

export { fleetioEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const fleetioEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof fleetioEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseFleetioPlugin<T extends FleetioPluginOptions> = CorsairPlugin<
	'fleetio',
	typeof FleetioSchema,
	typeof fleetioEndpointsNested,
	typeof fleetioWebhooks,
	T,
	typeof defaultAuthType,
	typeof fleetioAuthConfig
>;

export type InternalFleetioPlugin = BaseFleetioPlugin<FleetioPluginOptions>;

export type ExternalFleetioPlugin<T extends FleetioPluginOptions> =
	BaseFleetioPlugin<T>;

export function fleetio<const T extends FleetioPluginOptions>(
	// Safe: every FleetioPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: FleetioPluginOptions & T = {} as FleetioPluginOptions & T,
): ExternalFleetioPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'fleetio',
		schema: FleetioSchema,
		options: options,
		hooks: options.hooks,
		endpoints: fleetioEndpointsNested,
		webhooks: fleetioWebhooks,
		webhookSchemas: fleetioWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: fleetioAuthConfig,
		oauthConfig: {
			providerName: 'Fleetio',
			authUrl: 'https://secure.fleetio.com/oauth/authorize',
			tokenUrl: TOKEN_URL,
			scopes: [...(options.scopes ?? ['read'])],
			tokenAuthMethod: 'body',
			requiresRegisteredRedirect: true,
		},
		oauthWebhookTenantLinkResolver: (tokens) => {
			if (
				typeof tokens.account_token !== 'string' ||
				!tokens.account_token.trim()
			)
				throw new Error('Fleetio OAuth response is missing the account token');
			return { linkType: 'account_token', externalId: tokens.account_token };
		},
		endpointMeta: fleetioEndpointMeta,
		endpointSchemas: fleetioEndpointSchemas,
		pluginWebhookMatcher: matchFleetio,
		pluginTenantWebhookMatcher: matchFleetioAccount,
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
		keyBuilder: async (ctx: FleetioKeyBuilderContext, source) => {
			if (source === 'webhook') {
				const [id, secret] = await Promise.all([
					storedKey(() => ctx.keys.get_account_id()),
					storedKey(() => ctx.keys.get_webhook_signature()),
				]);
				return secret ? JSON.stringify([id ?? null, secret]) : '';
			}
			const useLocal = ctx.tenantId === 'default';
			const storedAccount =
				ctx.keys && (await storedKey(() => ctx.keys.get_account_token()));
			const account =
				storedAccount || (useLocal ? options.accountToken : undefined);
			if (!account?.trim()) throw new AuthMissingError('fleetio', ctx.authType);
			const scheme = options.authType === 'oauth_2' ? 'Bearer' : 'Token';
			const local = useLocal ? options.key : undefined;
			if (options.authType === 'api_key') {
				const stored =
					ctx.keys && ctx.authType === 'api_key'
						? await storedKey(() => ctx.keys.get_api_key())
						: undefined;
				const token = stored || local;
				if (!token?.trim()) throw new AuthMissingError('fleetio', 'api_key');
				return JSON.stringify([scheme, token, account]);
			}
			if (local?.trim()) {
				const keys = ctx.authType === 'oauth_2' ? ctx.keys : undefined;
				if (!keys) return JSON.stringify([scheme, local, account]);
				const [stored, refreshToken, expiresAt] = await Promise.all([
					storedKey(() => keys.get_access_token()),
					storedKey(() => keys.get_refresh_token()),
					storedKey(() => keys.get_expires_at()),
				]);
				const canRefresh =
					refreshToken &&
					(ctx.hub ||
						(await storedKey(
							async () =>
								(
									await keys.get_integration_credentials()
								).client_secret,
						)));
				if (!canRefresh)
					return JSON.stringify([
						scheme,
						stored && (!expiresAt || Number(expiresAt) > Date.now() / 1000)
							? stored
							: local,
						account,
					]);
			}
			if (!ctx.keys || ctx.authType !== 'oauth_2')
				throw new AuthMissingError('fleetio', 'oauth_2');
			const token = await getOAuthAccessToken(ctx, {
				plugin: 'fleetio',
				tokenUrl: TOKEN_URL,
				tokenAuthMethod: 'body',
			});
			// Core's 401 handler calls this function to build a fresh endpoint key.
			const refreshContext = ctx as typeof ctx & {
				_refreshAuth?: () => Promise<string>;
			};
			const refresh = refreshContext._refreshAuth;
			if (refresh)
				refreshContext._refreshAuth = async () =>
					JSON.stringify([scheme, await refresh(), account]);
			return JSON.stringify([scheme, token.trim() || local || token, account]);
		},
	} satisfies InternalFleetioPlugin;
}

export {
	createFleetioOperation,
	FLEETIO_OPERATION_IDS,
	getFleetioInputSchema,
	getFleetioOutputSchema,
} from './endpoints';
export type {
	FleetioEndpointInputs,
	FleetioEndpointOutputs,
	FleetioJsonValue,
	FleetioOperationId,
} from './endpoints/types';
export {
	FleetioEndpointInputSchemas,
	FleetioEndpointOutputSchemas,
} from './endpoints/types';
