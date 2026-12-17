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
import {
	huntressEndpointMeta,
	huntressEndpointSchemas,
	huntressEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { HuntressSchema } from './schema';
import { matches, webhookContract, webhookSchemas, webhooks } from './webhooks';

export const huntressAuthConfig = {
	api_key: { account: ['api_secret'] as const },
} as const satisfies PluginAuthConfig;

export type HuntressPluginOptions = {
	authType?: 'api_key';
	/** Credentials for the implicit default account only. */
	key?: string;
	webhookSecret?: string;
	webhookHooks?: HuntressPlugin<HuntressPluginOptions>['webhookHooks'];
	apiSecret?: string;
	hooks?: HuntressPlugin<HuntressPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof huntressEndpoints>;
};

export type HuntressContext = CorsairPluginContext<
	typeof HuntressSchema,
	HuntressPluginOptions,
	undefined,
	typeof huntressAuthConfig
>;
export type HuntressBoundEndpoints = BindEndpoints<typeof huntressEndpoints>;

export type HuntressPlugin<T extends HuntressPluginOptions> = CorsairPlugin<
	'huntress',
	typeof HuntressSchema,
	typeof huntressEndpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof huntressAuthConfig
>;

export { huntressEndpointSchemas };

export function huntress<const T extends HuntressPluginOptions>(
	incoming: HuntressPluginOptions & T = {} as HuntressPluginOptions & T,
): HuntressPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'huntress',
		authConfig: huntressAuthConfig,
		schema: HuntressSchema,
		options,
		hooks: options.hooks,
		endpoints: huntressEndpoints,
		webhooks,
		webhookSchemas,
		webhookContract,
		webhookHooks: options.webhookHooks,
		endpointMeta: huntressEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof huntressEndpoints
		>,
		endpointSchemas: huntressEndpointSchemas,
		pluginWebhookMatcher: matches,
		pluginTenantWebhookMatcher: () => null,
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
			ctx: KeyBuilderContext<HuntressPluginOptions, typeof huntressAuthConfig>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' &&
				'hasExplicitAccount' in ctx &&
				ctx.hasExplicitAccount === false;
			if (source === 'webhook') {
				const secret = await storedValue(() =>
					ctx.keys?.get_webhook_signature?.(),
				);
				return secret ?? (fallback ? options.webhookSecret : undefined) ?? '';
			}
			if (source !== 'endpoint') return '';
			const saved = await Promise.all([
				storedValue(() => ctx.keys?.get_api_key?.()),
				storedValue(() => ctx.keys?.get_api_secret?.()),
			]);

			const optionValues = [options.key, options.apiSecret];
			const values = saved.map(
				(value, index) => value ?? (fallback ? optionValues[index] : undefined),
			);
			if (values.some((v) => !v || !/^[!-~]+$/.test(v)))
				throw new AuthMissingError('huntress', 'api_key');
			return values.join('\n');
		},
	};
}
export {
	huntressEndpointInputSchemas,
	huntressEndpointOutputSchemas,
} from './endpoints/types';
