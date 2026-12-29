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
import { resolveManagedAccessToken } from 'corsair/hub';
import { tryGetStoredKey } from './client';
import {
	waveEndpointMeta as generatedEndpointMeta,
	waveEndpointSchemas,
	waveEndpointsNested,
} from './endpoints/catalog';
import type {
	WaveEndpointInputs,
	WaveEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { WaveSchema } from './schema';
import { waveTenantMatch, waveWebhookSchemas, waveWebhooks } from './webhooks';

export type WavePluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2' | 'managed'>;
	/** Wave Full Access Token for personal or test use. */
	key?: string;
	/** Same registered redirect URI used at authorization time. */
	oauthRedirectUri?: string;
	/** Signing secret for this Wave developer application. */
	webhookSecret?: string;
	webhookHooks?: InternalWavePlugin['webhookHooks'];
	hooks?: InternalWavePlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof waveEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const waveAuthConfig = {
	api_key: {
		account: ['webhook_business_id'],
	},
	oauth_2: {
		account: ['webhook_business_id'],
		integration: ['webhook_secret'],
	},
	managed: {
		account: ['webhook_business_id'],
	},
} as const satisfies PluginAuthConfig;

export type WaveContext = CorsairPluginContext<
	typeof WaveSchema,
	WavePluginOptions,
	undefined,
	typeof waveAuthConfig
>;

export type WaveKeyBuilderContext = KeyBuilderContext<
	WavePluginOptions,
	typeof waveAuthConfig
>;

export type WaveBoundEndpoints = BindEndpoints<typeof waveEndpointsNested>;

export type WaveEndpoints = {
	[Id in keyof WaveEndpointOutputs]: CorsairEndpoint<
		WaveContext,
		WaveEndpointInputs[Id],
		WaveEndpointOutputs[Id]
	>;
};

export { waveEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const waveEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof waveEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

const waveScopes = [
	'user:read',
	'business:read',
	'account:read',
	'account:write',
	'customer:read',
	'customer:write',
	'vendor:read',
	'product:read',
	'product:write',
	'sales_tax:read',
	'sales_tax:write',
	'invoice:read',
	'invoice:write',
	'invoice:send',
	'estimate:read',
	'estimate:write',
	'estimate:send',
	'transaction:write',
	'checkout:read',
];

export type BaseWavePlugin<T extends WavePluginOptions> = CorsairPlugin<
	'wave',
	typeof WaveSchema,
	typeof waveEndpointsNested,
	typeof waveWebhooks,
	T,
	typeof defaultAuthType,
	typeof waveAuthConfig
>;

export type InternalWavePlugin = BaseWavePlugin<WavePluginOptions>;

export type ExternalWavePlugin<T extends WavePluginOptions> = BaseWavePlugin<T>;

export function wave<const T extends WavePluginOptions>(
	// Safe: every WavePluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: WavePluginOptions & T = {} as WavePluginOptions & T,
): ExternalWavePlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'wave',
		schema: WaveSchema,
		options: options,
		hooks: options.hooks,
		webhookHooks: options.webhookHooks,
		endpoints: waveEndpointsNested,
		webhooks: waveWebhooks,
		webhookSchemas: waveWebhookSchemas,
		authConfig: waveAuthConfig,
		oauthConfig: {
			providerName: 'Wave',
			authUrl: 'https://api.waveapps.com/oauth2/authorize/',
			tokenUrl: 'https://api.waveapps.com/oauth2/token/',
			scopes: [waveScopes.join(' ')],
			tokenAuthMethod: 'body',
			requiresRegisteredRedirect: true,
		},
		endpointMeta: waveEndpointMeta,
		endpointSchemas: waveEndpointSchemas,
		pluginWebhookMatcher: (request) => waveTenantMatch(request) !== null,
		pluginTenantWebhookMatcher: waveTenantMatch,
		oauthWebhookTenantLinkResolver: (tokens) => {
			const id = (tokens as typeof tokens & { businessId?: string }).businessId;
			if (!id) return null;
			const decoded = Buffer.from(id, 'base64')
				.toString('utf8')
				.replace(/^Business:/, '');
			const externalId = /^[0-9a-f-]{36}$/i.test(id) ? id : decoded;
			return /^[0-9a-f-]{36}$/i.test(externalId)
				? { linkType: 'webhook_business_id', externalId }
				: null;
		},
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
		keyBuilder: async (ctx: WaveKeyBuilderContext, source) => {
			const useOptions = (ctx.tenantId ?? 'default') === 'default';
			if (source === 'webhook') {
				const stored = await tryGetStoredKey(() =>
					ctx.keys?.get_webhook_signature?.(),
				);
				if (stored) return stored;
				const integration = await tryGetStoredKey(async () =>
					ctx.keys && 'get_integration_credentials' in ctx.keys
						? (await ctx.keys.get_integration_credentials()).webhook_secret
						: undefined,
				);
				return (
					integration || (useOptions ? options.webhookSecret : undefined) || ''
				);
			}
			// Core may omit the auth type without storage. Managed always needs Hub,
			// and options.key is a Full Access Token that never stands in for it.
			if (
				ctx.authType === 'managed' ||
				(ctx.authType === undefined && options.authType === 'managed')
			) {
				if (!ctx.keys) throw new AuthMissingError('wave', 'managed');
				return resolveManagedAccessToken(ctx, 'wave');
			}
			if (ctx.authType === 'oauth_2') {
				const storedToken = await tryGetStoredKey(() =>
					ctx.keys?.get_access_token?.(),
				);
				const refreshToken = await tryGetStoredKey(() =>
					ctx.keys?.get_refresh_token?.(),
				);
				if (refreshToken) {
					const credentials = await ctx.keys.get_integration_credentials();
					const redirectUri =
						credentials.redirect_url ??
						(useOptions ? options.oauthRedirectUri : undefined);
					return getOAuthAccessToken(ctx, {
						plugin: 'wave',
						tokenUrl: 'https://api.waveapps.com/oauth2/token/',
						tokenAuthMethod: 'body',
						...(redirectUri
							? { extraParams: { redirect_uri: redirectUri } }
							: {}),
					});
				}
				if (storedToken) {
					const expiresAt = await tryGetStoredKey(() =>
						ctx.keys?.get_expires_at?.(),
					);
					if (!expiresAt || Number(expiresAt) > Date.now() / 1000)
						return storedToken;
					throw new AuthMissingError('wave', 'oauth_2');
				}
				const key = useOptions ? options.key : undefined;
				if (key) return key;
				throw new AuthMissingError('wave', 'oauth_2');
			}
			const storedKey = await tryGetStoredKey(async () =>
				ctx.keys && 'get_api_key' in ctx.keys
					? ctx.keys.get_api_key()
					: undefined,
			);
			const key = storedKey || (useOptions ? options.key : undefined);
			if (!key) throw new AuthMissingError('wave', 'api_key');
			return key;
		},
	} satisfies InternalWavePlugin;
}

export {
	createWaveOperation,
	getWaveInputSchema,
	getWaveOutputSchema,
	WAVE_OPERATION_IDS,
} from './endpoints';
export type {
	WaveEndpointInputs,
	WaveEndpointOutputs,
	WaveJsonValue,
	WaveOperationId,
} from './endpoints/types';
export {
	WaveEndpointInputSchemas,
	WaveEndpointOutputSchemas,
} from './endpoints/types';
