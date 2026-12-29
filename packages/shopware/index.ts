import type {
	BindEndpoints,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	KeyBuilderContext,
	PluginAuthConfig,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
} from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import { storedValue } from './client';
import { credentials } from './credentials';
import {
	shopwareEndpointMeta,
	shopwareEndpointSchemas,
	shopwareEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { ShopwareSchema } from './schema';
import { match, webhookSchemas, webhooks } from './webhooks';

export const shopwareAuthConfig = {
	api_key: {
		account: ['webhook_signing_secret', 'client_id', 'shop_url'] as const,
	},
} as const satisfies PluginAuthConfig;

export type ShopwarePluginOptions = {
	authType?: 'api_key';
	/** API key for the default tenant. */
	key?: string;
	clientId?: string;
	shopUrl?: string;
	webhookHooks?: ShopwarePlugin<ShopwarePluginOptions>['webhookHooks'];
	hooks?: ShopwarePlugin<ShopwarePluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof shopwareEndpoints>;
};

export type ShopwareContext = CorsairPluginContext<
	typeof ShopwareSchema,
	ShopwarePluginOptions,
	undefined,
	typeof shopwareAuthConfig
>;
export type ShopwareBoundEndpoints = BindEndpoints<typeof shopwareEndpoints>;

export type ShopwarePlugin<T extends ShopwarePluginOptions> = CorsairPlugin<
	'shopware',
	typeof ShopwareSchema,
	typeof shopwareEndpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof shopwareAuthConfig
>;

export { shopwareEndpointSchemas };

export function shopware<const T extends ShopwarePluginOptions>(
	incoming: ShopwarePluginOptions & T = {} as ShopwarePluginOptions & T,
): ShopwarePlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'shopware',
		authConfig: shopwareAuthConfig,
		schema: ShopwareSchema,
		options,
		hooks: options.hooks,
		endpoints: shopwareEndpoints,
		webhookHooks: options.webhookHooks,
		webhooks,
		webhookSchemas,
		endpointMeta: shopwareEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof shopwareEndpoints
		>,
		endpointSchemas: shopwareEndpointSchemas,
		pluginWebhookMatcher: match,
		errorHandlers: {
			...caller,
			...Object.fromEntries(
				Object.entries(specific).filter(
					([name]) => !Object.hasOwn(caller, name),
				),
			),
			DEFAULT: callerDefault ?? DEFAULT,
		},
		keyBuilder: async (
			ctx: KeyBuilderContext<ShopwarePluginOptions, typeof shopwareAuthConfig>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' &&
				'hasExplicitAccount' in ctx &&
				ctx.hasExplicitAccount === false;
			if (source === 'webhook') {
				const [savedIdentity, secret] = await Promise.all([
					storedValue(() => ctx.keys?.get_shop_url?.()),
					storedValue(() => ctx.keys?.get_webhook_signing_secret?.()),
				]);
				const shop = savedIdentity ?? (fallback ? options.shopUrl : undefined);
				return shop && secret && !/[\r\n]/.test(shop) && !/[\r\n]/.test(secret)
					? shop + '\n' + secret
					: '';
			}
			if (source !== 'endpoint') return '';

			const stored = await Promise.all([
				storedValue(() => ctx.keys?.get_api_key?.()),
				storedValue(() => ctx.keys?.get_client_id?.()),
				storedValue(() => ctx.keys?.get_shop_url?.()),
			]);

			const optionValues = [options.key, options.clientId, options.shopUrl];
			const parsed = credentials.safeParse(
				stored.map(
					(value, index) =>
						value ?? (fallback ? optionValues[index] : undefined),
				),
			);
			if (!parsed.success) throw new AuthMissingError('shopware', 'api_key');
			return JSON.stringify(parsed.data);
		},
	};
}
export {
	shopwareEndpointInputSchemas,
	shopwareEndpointOutputSchemas,
} from './endpoints/types';
