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
import { LoyaltyLionSchema } from './schema';
import { matchLoyaltyLion, matchRoute } from './webhooks';
import { webhookSchemas, webhooks } from './webhooks/catalog';

const authConfig = {
	api_key: { account: ['loyaltylion_route', 'loyaltylion_site_secret'] },
} as const satisfies PluginAuthConfig;
const endpointMeta = meta satisfies RequiredPluginEndpointMeta<
	typeof endpoints
>;
type Plugin<T extends LoyaltyLionOptions> = CorsairPlugin<
	'loyaltylion',
	typeof LoyaltyLionSchema,
	typeof endpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof authConfig
>;
export type LoyaltyLionOptions = {
	authType?: PickAuth<'api_key'>;
	/** LoyaltyLion API key for the default tenant. */
	key?: string;
	webhookRoute?: string;
	webhookSecret?: string;
	webhookHooks?: Plugin<LoyaltyLionOptions>['webhookHooks'];
	hooks?: Plugin<LoyaltyLionOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};
export type LoyaltyLionContext = CorsairPluginContext<
	typeof LoyaltyLionSchema,
	LoyaltyLionOptions,
	undefined,
	typeof authConfig
>;
type KeyContext = KeyBuilderContext<LoyaltyLionOptions, typeof authConfig>;
export { LoyaltyLionSchema, endpointSchemas as loyaltylionEndpointSchemas };
export type {
	LoyaltyLionEndpointInputs,
	LoyaltyLionEndpointOutputs,
	LoyaltyLionOperationId,
} from './endpoints/types';

async function getKey(resolver: () => Promise<string | null | undefined>) {
	try {
		return await resolver();
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message)) return;
		throw error;
	}
}
export function loyaltylion<const T extends LoyaltyLionOptions>(
	incoming: LoyaltyLionOptions & T = {} as LoyaltyLionOptions & T,
): Plugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('api_key' as const),
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: customDefault, ...custom } = options.errorHandlers ?? {};
	return {
		id: 'loyaltylion',
		schema: LoyaltyLionSchema,
		options,
		hooks: options.hooks,
		webhookHooks: options.webhookHooks,
		authConfig,
		endpoints,
		endpointMeta,
		endpointSchemas,
		webhooks,
		webhookSchemas,
		pluginWebhookMatcher: matchLoyaltyLion,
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
					(ctx.tenantId ?? 'default') === 'default' ? options : undefined;
				const route =
					(await getKey(() => ctx.keys?.get_loyaltylion_route())) ??
					local?.webhookRoute;
				const secret =
					(await getKey(() => ctx.keys?.get_loyaltylion_site_secret())) ??
					local?.webhookSecret;
				return route && secret ? JSON.stringify([route, secret]) : '';
			}
			const key =
				(await getKey(() => ctx.keys?.get_api_key())) ??
				((ctx.tenantId ?? 'default') === 'default' ? options.key : undefined);
			if (!key) throw new AuthMissingError('loyaltylion', 'api_key');
			return key;
		},
	};
}
