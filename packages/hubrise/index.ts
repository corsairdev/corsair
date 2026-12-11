import type {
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
import { endpointSchemas, endpoints, meta } from './endpoints/catalog';
import { errorHandlers } from './error-handlers';
import { HubRiseSchema } from './schema';
import { matchHubRise, matchRoute } from './webhooks';
import { webhookSchemas, webhooks } from './webhooks/catalog';

const authConfig = {
	oauth_2: { account: ['hubrise_route', 'hubrise_callback_secret'] },
} as const satisfies PluginAuthConfig;
const endpointMeta = meta satisfies RequiredPluginEndpointMeta<
	typeof endpoints
>;
type Plugin<T extends HubRiseOptions> = CorsairPlugin<
	'hubrise',
	typeof HubRiseSchema,
	typeof endpoints,
	typeof webhooks,
	T,
	'oauth_2',
	typeof authConfig
>;
export type HubRiseOptions = {
	authType?: PickAuth<'oauth_2'>;
	/** Previously authorized HubRise access token for the default tenant. */
	accessToken?: string;
	/** HubRise scope expression for the OAuth authorization URL. */
	scope?: string;
	webhookRoute?: string;
	webhookSecret?: string;
	webhookHooks?: Plugin<HubRiseOptions>['webhookHooks'];
	hooks?: Plugin<HubRiseOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};
export type HubRiseContext = CorsairPluginContext<
	typeof HubRiseSchema,
	HubRiseOptions,
	undefined,
	typeof authConfig
>;
type KeyContext = KeyBuilderContext<HubRiseOptions, typeof authConfig>;
export { HubRiseSchema, endpointSchemas as hubriseEndpointSchemas };
export type {
	HubRiseEndpointInputs,
	HubRiseEndpointOutputs,
	HubRiseOperationId,
} from './endpoints/types';

async function getKey(resolver: () => Promise<string | null | undefined>) {
	try {
		return await resolver();
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message)) return;
		throw error;
	}
}
export function hubrise<const T extends HubRiseOptions>(
	incoming: HubRiseOptions & T = {} as HubRiseOptions & T,
): Plugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('oauth_2' as const),
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: customDefault, ...custom } = options.errorHandlers ?? {};
	return {
		id: 'hubrise',
		schema: HubRiseSchema,
		options,
		oauthConfig: {
			providerName: 'HubRise',
			authUrl: 'https://manager.hubrise.com/oauth2/v1/authorize',
			tokenUrl: 'https://manager.hubrise.com/oauth2/v1/token',
			tokenAuthMethod: 'basic',
			requiresRegisteredRedirect: true,
			scopes: [
				options.scope ??
					'location[orders.read,customer_list.read,catalog.read,inventory.read],profile',
			],
		},
		hooks: options.hooks,
		webhookHooks: options.webhookHooks,
		authConfig,
		endpoints,
		endpointMeta,
		endpointSchemas,
		webhooks,
		webhookSchemas,
		pluginWebhookMatcher: matchHubRise,
		pluginTenantWebhookMatcher: matchRoute,
		errorHandlers: {
			...custom,
			...Object.fromEntries(
				Object.entries(specific).filter(
					([field]) => !Object.hasOwn(custom, field),
				),
			),
			DEFAULT: customDefault ?? DEFAULT,
		},
		keyBuilder: async (ctx: KeyContext, source) => {
			if (source === 'webhook') {
				const local =
					!ctx.keys && (ctx.tenantId ?? 'default') === 'default'
						? options
						: undefined;
				const route =
					(await getKey(() => ctx.keys?.get_hubrise_route())) ??
					local?.webhookRoute;
				const secret =
					(await getKey(() => ctx.keys?.get_hubrise_callback_secret())) ??
					local?.webhookSecret;
				return route && secret ? JSON.stringify([route, secret]) : '';
			}
			const key =
				(await getKey(() => ctx.keys?.get_access_token())) ??
				(!ctx.keys && (ctx.tenantId ?? 'default') === 'default'
					? options.accessToken
					: undefined);
			if (!key) throw new AuthMissingError('hubrise', 'oauth_2');
			return key;
		},
	};
}
