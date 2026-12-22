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
import { createTokenResolver, parseWebhookSecrets, storedKey } from './client';
import {
	hubstaffEndpointMeta as generatedEndpointMeta,
	hubstaffEndpointSchemas,
	hubstaffEndpointsNested,
} from './endpoints/catalog';
import type {
	HubstaffEndpointInputs,
	HubstaffEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { HubstaffSchema } from './schema';
import {
	hubstaffWebhookSchemas,
	hubstaffWebhooks,
	matchHubstaff,
	matchHubstaffOrganization,
} from './webhooks';

export type HubstaffPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2' | 'managed'>;
	/** A current Hubstaff access token for `api_key`. Leave unset to use the stored connection. */
	key?: string;
	webhookHooks?: InternalHubstaffPlugin['webhookHooks'];
	hooks?: InternalHubstaffPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof hubstaffEndpointsNested>;
};

export const hubstaffAuthConfig = {
	api_key: { account: ['refresh_token', 'organization_id'] as const },
	oauth_2: { account: ['organization_id'] as const },
	managed: { account: ['organization_id'] as const },
} as const satisfies PluginAuthConfig;

export type HubstaffContext = CorsairPluginContext<
	typeof HubstaffSchema,
	HubstaffPluginOptions,
	undefined,
	typeof hubstaffAuthConfig
>;

export type HubstaffKeyBuilderContext = KeyBuilderContext<
	HubstaffPluginOptions,
	typeof hubstaffAuthConfig
>;

export type HubstaffBoundEndpoints = BindEndpoints<
	typeof hubstaffEndpointsNested
>;

export type HubstaffEndpoints = {
	[Id in keyof HubstaffEndpointOutputs]: CorsairEndpoint<
		HubstaffContext,
		HubstaffEndpointInputs[Id],
		HubstaffEndpointOutputs[Id]
	>;
};

export { hubstaffEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const hubstaffEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof hubstaffEndpointsNested
	>;

const TOKEN_URL = 'https://account.hubstaff.com/access_tokens';
const defaultAuthType = 'api_key' as const;

type Hooks = ReturnType<typeof parseWebhookSecrets>;

// An endpoint's key carries the webhook secrets beside the token, so the token
// core fetches after a 401 has to be packed the same way.
function packCredential(
	ctx: HubstaffKeyBuilderContext,
	token: string,
	hooks: Hooks,
) {
	const auth = ctx as HubstaffKeyBuilderContext & {
		_refreshAuth?: () => Promise<string>;
	};
	const pack = (value: string) => JSON.stringify([value, hooks ?? null]);
	const refresh = auth._refreshAuth;
	if (refresh) auth._refreshAuth = async () => pack(await refresh());
	return pack(token);
}

export type BaseHubstaffPlugin<T extends HubstaffPluginOptions> = CorsairPlugin<
	'hubstaff',
	typeof HubstaffSchema,
	typeof hubstaffEndpointsNested,
	typeof hubstaffWebhooks,
	T,
	typeof defaultAuthType,
	typeof hubstaffAuthConfig
>;

export type InternalHubstaffPlugin = BaseHubstaffPlugin<HubstaffPluginOptions>;

export type ExternalHubstaffPlugin<T extends HubstaffPluginOptions> =
	BaseHubstaffPlugin<T>;

export function hubstaff<const T extends HubstaffPluginOptions>(
	// Safe: every HubstaffPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: HubstaffPluginOptions & T = {} as HubstaffPluginOptions & T,
): ExternalHubstaffPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	const resolveToken = createTokenResolver();
	return {
		id: 'hubstaff',
		schema: HubstaffSchema,
		options: options,
		hooks: options.hooks,
		endpoints: hubstaffEndpointsNested,
		webhooks: hubstaffWebhooks,
		webhookSchemas: hubstaffWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: hubstaffAuthConfig,
		oauthConfig: {
			providerName: 'Hubstaff',
			authUrl: 'https://account.hubstaff.com/authorizations/new',
			tokenUrl: TOKEN_URL,
			tokenAuthMethod: 'body',
			requiresRegisteredRedirect: true,
			scopes: ['openid', 'profile', 'email', 'hubstaff:read', 'hubstaff:write'],
			pkce: true,
			// Hubstaff refuses a sign-in without one.
			nonce: true,
		},
		endpointMeta: hubstaffEndpointMeta,
		endpointSchemas: hubstaffEndpointSchemas,
		pluginWebhookMatcher: matchHubstaff,
		pluginTenantWebhookMatcher: matchHubstaffOrganization,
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
		keyBuilder: async (ctx: HubstaffKeyBuilderContext, source) => {
			if (source === 'webhook') {
				const [org, secret] = await Promise.all([
					storedKey(() => ctx.keys.get_organization_id()),
					storedKey(() => ctx.keys.get_webhook_signature()),
				]);
				return JSON.stringify([
					org ?? null,
					parseWebhookSecrets(secret) ?? null,
				]);
			}
			const local =
				(ctx.tenantId ?? 'default') === 'default' ? options.key : undefined;
			const activate = /(?:^|\.)webhooks\.activate$/.test(
				ctx.meteredOperationId ?? '',
			);
			const hooks =
				activate && ctx.keys
					? parseWebhookSecrets(
							await storedKey(() => ctx.keys.get_webhook_signature()),
						)
					: undefined;
			// Core may omit the auth type without storage. Managed always needs Hub.
			if (
				ctx.authType === 'managed' ||
				(ctx.authType === undefined && options.authType === 'managed')
			) {
				if (!ctx.keys) throw new AuthMissingError('hubstaff', 'managed');
				return packCredential(
					ctx,
					await resolveManagedAccessToken(ctx, 'hubstaff'),
					hooks,
				);
			}
			if (
				ctx.authType === 'oauth_2' ||
				(ctx.authType === undefined && options.authType === 'oauth_2')
			) {
				// options.key is a personal token: it never stands in for a sign-in.
				if (!ctx.keys) throw new AuthMissingError('hubstaff', 'oauth_2');
				return packCredential(
					ctx,
					await getOAuthAccessToken(ctx, {
						plugin: 'hubstaff',
						tokenUrl: TOKEN_URL,
						tokenAuthMethod: 'body',
					}),
					hooks,
				);
			}
			const refreshToken =
				ctx.keys && (await storedKey(() => ctx.keys.get_refresh_token()));
			const token = refreshToken
				? await resolveToken(ctx.tenantId, refreshToken, async (next) => {
						await ctx.keys.set_refresh_token(next);
					})
				: (ctx.keys && (await storedKey(() => ctx.keys.get_api_key()))) ||
					local;
			if (!token) throw new AuthMissingError('hubstaff', 'api_key');
			return JSON.stringify([token, hooks ?? null]);
		},
	} satisfies InternalHubstaffPlugin;
}

export {
	createHubstaffOperation,
	getHubstaffInputSchema,
	getHubstaffOutputSchema,
	HUBSTAFF_OPERATION_IDS,
} from './endpoints';
export type {
	HubstaffEndpointInputs,
	HubstaffEndpointOutputs,
	HubstaffJsonValue,
	HubstaffOperationId,
} from './endpoints/types';
export {
	HubstaffEndpointInputSchemas,
	HubstaffEndpointOutputSchemas,
} from './endpoints/types';
