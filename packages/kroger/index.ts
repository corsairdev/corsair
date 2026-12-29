import type {
	BindEndpoints,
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
import { getKrogerAppToken, KROGER_TOKEN_URL, krogerOAuthScopes } from './auth';
import { krogerEndpointsNested } from './endpoints';
import { krogerEndpointSchemas } from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { KrogerSchema } from './schema';

export type KrogerPluginOptions = {
	authType?: PickAuth<'oauth_2' | 'api_key' | 'managed'>;
	/** An inline shopper access token. */
	key?: string;
	/** The registered Kroger application ID for the client-credentials grant. */
	clientId?: string;
	/** The application secret for the client-credentials grant. */
	clientSecret?: string;
	/** Set to the empty string for a location-only application. Defaults to product.compact. */
	clientScope?: string;
	/** Choose the OAuth scopes registered for a shopper application. */
	oauthScopes?: string[];
	hooks?: InternalKrogerPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof krogerEndpointsNested>;
};

export const krogerAuthConfig = {
	api_key: { account: ['kroger_client_id', 'kroger_client_scope'] as const },
	oauth_2: { account: [] as const },
	managed: { account: [] as const },
} as const satisfies PluginAuthConfig;
const defaultAuthType = 'oauth_2' as const;
export type KrogerContext = CorsairPluginContext<
	typeof KrogerSchema,
	KrogerPluginOptions,
	undefined,
	typeof krogerAuthConfig
>;
export type KrogerKeyBuilderContext = KeyBuilderContext<
	KrogerPluginOptions,
	typeof krogerAuthConfig
>;
export type KrogerBoundEndpoints = BindEndpoints<typeof krogerEndpointsNested>;

const descriptions = {
	'products.list':
		'Search Kroger products and return prices and availability when a store is supplied.',
	'products.get': 'Read Kroger product details using its product ID or UPC.',
	'locations.list':
		'Find Kroger locations using a ZIP code, coordinates, chain, or departments.',
	'locations.get': 'Read the details of a Kroger location.',
	'locations.exists': 'Check if the specified Kroger location exists.',
	'chains.list': 'List chains owned by The Kroger Co.',
	'chains.get': 'Read details for a Kroger chain.',
	'chains.exists': 'Check if the specified Kroger chain exists.',
	'departments.list': 'List departments across Kroger chains.',
	'departments.get': 'Read the details of a Kroger department.',
	'departments.exists': 'Check if the specified Kroger department exists.',
	'identity.getProfile': 'Read the profile ID for the authenticated shopper.',
	'cart.add': 'Add products to the authenticated shopper’s cart.',
} as const;
type Metadata = {
	[Id in keyof typeof descriptions]: {
		description: string;
		riskLevel: Id extends 'cart.add' ? 'write' : 'read';
	};
};
const krogerEndpointMeta = Object.fromEntries(
	Object.entries(descriptions).map(([name, description]) => [
		name,
		{ description, riskLevel: name === 'cart.add' ? 'write' : 'read' },
	]),
) as Metadata satisfies RequiredPluginEndpointMeta<
	typeof krogerEndpointsNested
>;
export { krogerEndpointSchemas };
export type {
	KrogerEndpointInputs,
	KrogerEndpointOutputs,
} from './endpoints/types';

export type BaseKrogerPlugin<T extends KrogerPluginOptions> = CorsairPlugin<
	'kroger',
	typeof KrogerSchema,
	typeof krogerEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof krogerAuthConfig
>;
export type InternalKrogerPlugin = BaseKrogerPlugin<KrogerPluginOptions>;
export type ExternalKrogerPlugin<T extends KrogerPluginOptions> =
	BaseKrogerPlugin<T>;

export function kroger<const T extends KrogerPluginOptions>(
	incomingOptions: KrogerPluginOptions & T = {} as KrogerPluginOptions & T,
): ExternalKrogerPlugin<T> {
	if (incomingOptions.authType === 'api_key' && incomingOptions.key) {
		throw new Error('Set clientSecret for Kroger application authentication');
	}
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'kroger',
		authConfig: krogerAuthConfig,
		oauthConfig: {
			providerName: 'Kroger',
			authUrl: 'https://api.kroger.com/v1/connect/oauth2/authorize',
			tokenUrl: KROGER_TOKEN_URL,
			scopes: options.oauthScopes ?? krogerOAuthScopes,
			tokenAuthMethod: 'basic',
			pkce: true,
		},
		schema: KrogerSchema,
		options,
		hooks: options.hooks,
		endpoints: krogerEndpointsNested,
		webhooks: {},
		endpointMeta: krogerEndpointMeta,
		endpointSchemas: krogerEndpointSchemas,
		pluginWebhookMatcher: () => false,
		errorHandlers: { ...errorHandlers, ...options.errorHandlers },
		keyBuilder: async (ctx: KrogerKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			if (ctx.authType === 'managed')
				return resolveManagedAccessToken(ctx, 'kroger');
			const authType = ctx.authType ?? options.authType;
			const tenantOptions: KrogerPluginOptions =
				ctx.tenantId === 'default' ? options : {};
			if (authType === 'api_key') {
				const stored = ctx.authType === 'api_key' ? ctx.keys : undefined;
				const inline =
					tenantOptions.clientId !== undefined ||
					tenantOptions.clientSecret !== undefined;
				const clientId = inline
					? tenantOptions.clientId
					: await stored?.get_kroger_client_id();
				const clientSecret = inline
					? tenantOptions.clientSecret
					: await stored?.get_api_key();
				if (!clientId || !clientSecret)
					throw new AuthMissingError(
						'kroger',
						'api_key',
						'Set the Kroger application ID and client secret',
					);
				const storedScope = inline
					? undefined
					: await stored?.get_kroger_client_scope();
				const scope =
					tenantOptions.clientScope ??
					(storedScope === 'locations-only' ? '' : storedScope) ??
					'product.compact';
				const token = await getKrogerAppToken(
					ctx.tenantId,
					clientId,
					clientSecret,
					scope,
				);
				(ctx as Record<string, unknown>)._refreshAuth = () =>
					getKrogerAppToken(ctx.tenantId, clientId, clientSecret, scope, token);
				return token;
			}
			if (tenantOptions.key) return tenantOptions.key;
			if (ctx.authType !== 'oauth_2' || !ctx.keys)
				throw new AuthMissingError('kroger', 'oauth_2');
			return getOAuthAccessToken(ctx, {
				plugin: 'kroger',
				tokenUrl: KROGER_TOKEN_URL,
				tokenAuthMethod: 'basic',
			});
		},
	} satisfies InternalKrogerPlugin;
}
