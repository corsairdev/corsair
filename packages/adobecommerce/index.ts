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
import { AuthMissingError } from 'corsair/core';
import { endpointMeta, endpointSchemas, endpoints } from './endpoints';

import { errorHandlers } from './error-handlers';
import { AdobeCommerceSchema } from './schema';
import {
	match,
	protectHooks,
	webhookContract,
	webhookSchemas,
	webhooks,
} from './webhooks';

export const adobecommerceAuthConfig = {
	api_key: {
		account: [
			'base_url',
			'consumer_key',
			'consumer_secret',
			'token_secret',
			'store_code',
		],
	},
} as const satisfies PluginAuthConfig;

export type AdobeCommercePluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	baseUrl?: string;
	consumerKey?: string;
	consumerSecret?: string;
	tokenSecret?: string;
	storeCode?: string;
	webhookSecret?: string;
	hooks?: AdobeCommercePlugin<AdobeCommercePluginOptions>['hooks'];
	webhookHooks?: AdobeCommercePlugin<AdobeCommercePluginOptions>['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type AdobeCommerceContext = CorsairPluginContext<
	typeof AdobeCommerceSchema,
	AdobeCommercePluginOptions,
	undefined,
	typeof adobecommerceAuthConfig
>;
export type AdobeCommerceBoundEndpoints = BindEndpoints<typeof endpoints>;
export type AdobeCommercePlugin<T extends AdobeCommercePluginOptions> =
	CorsairPlugin<
		'adobecommerce',
		typeof AdobeCommerceSchema,
		typeof endpoints,
		typeof webhooks,
		T,
		'api_key',
		typeof adobecommerceAuthConfig
	>;

export { endpointSchemas as adobecommerceEndpointSchemas };
export {
	adobecommerceEndpointInputSchemas,
	adobecommerceEndpointOutputSchemas,
} from './endpoints/types';

async function storedValue(
	get: () => Promise<string | null | undefined> | undefined,
) {
	try {
		return (await get())?.trim() || undefined;
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message))
			return undefined;
		throw error;
	}
}

export function adobecommerce<const T extends AdobeCommercePluginOptions>(
	incoming: AdobeCommercePluginOptions & T = {} as AdobeCommercePluginOptions &
		T,
): AdobeCommercePlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'adobecommerce',
		authConfig: adobecommerceAuthConfig,
		schema: AdobeCommerceSchema,
		options,
		hooks: options.hooks,
		webhookHooks: protectHooks(options.webhookHooks),
		endpoints,
		webhooks,
		webhookSchemas,
		endpointMeta: endpointMeta satisfies RequiredPluginEndpointMeta<
			typeof endpoints
		>,
		endpointSchemas,
		pluginWebhookMatcher: match,
		webhookContract,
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
			ctx: KeyBuilderContext<
				AdobeCommercePluginOptions,
				typeof adobecommerceAuthConfig
			>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source === 'webhook') {
				const secret =
					(await storedValue(() => ctx.keys?.get_webhook_signature?.())) ??
					(fallback ? options.webhookSecret?.trim() : undefined);
				if (!secret)
					throw new AuthMissingError('adobecommerce', 'webhook_signature');
				return secret;
			}
			if (source !== 'endpoint') return '';
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key?.trim() : undefined);
			if (!key) throw new AuthMissingError('adobecommerce', 'api_key');
			const baseUrl =
				(await storedValue(() => ctx.keys?.get_base_url?.())) ??
				(fallback ? options.baseUrl?.trim() : undefined);
			if (!baseUrl) throw new AuthMissingError('adobecommerce', 'base_url');
			const consumerKey =
				(await storedValue(() => ctx.keys?.get_consumer_key?.())) ??
				(fallback ? options.consumerKey?.trim() : undefined);
			const consumerSecret =
				(await storedValue(() => ctx.keys?.get_consumer_secret?.())) ??
				(fallback ? options.consumerSecret?.trim() : undefined);
			const tokenSecret =
				(await storedValue(() => ctx.keys?.get_token_secret?.())) ??
				(fallback ? options.tokenSecret?.trim() : undefined);
			const storeCode =
				(await storedValue(() => ctx.keys?.get_store_code?.())) ??
				(fallback ? options.storeCode?.trim() : undefined);
			return JSON.stringify({
				key,
				baseUrl,
				consumerKey,
				consumerSecret,
				tokenSecret,
				storeCode,
			});
		},
	};
}
