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
	easypostEndpointMeta,
	easypostEndpointSchemas,
	easypostEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { EasyPostSchema } from './schema';
import { match, webhookSchemas, webhooks } from './webhooks';

export const easypostAuthConfig = {
	api_key: { account: ['webhook_signing_secret'] as const },
} as const satisfies PluginAuthConfig;

export type EasyPostPluginOptions = {
	authType?: 'api_key';
	/** API key for the default tenant. */
	key?: string;
	webhookHooks?: EasyPostPlugin<EasyPostPluginOptions>['webhookHooks'];
	hooks?: EasyPostPlugin<EasyPostPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof easypostEndpoints>;
};

export type EasyPostContext = CorsairPluginContext<
	typeof EasyPostSchema,
	EasyPostPluginOptions,
	undefined,
	typeof easypostAuthConfig
>;
export type EasyPostBoundEndpoints = BindEndpoints<typeof easypostEndpoints>;

export type EasyPostPlugin<T extends EasyPostPluginOptions> = CorsairPlugin<
	'easypost',
	typeof EasyPostSchema,
	typeof easypostEndpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof easypostAuthConfig
>;

export { easypostEndpointSchemas };

export function easypost<const T extends EasyPostPluginOptions>(
	incoming: EasyPostPluginOptions & T = {} as EasyPostPluginOptions & T,
): EasyPostPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'easypost',
		authConfig: easypostAuthConfig,
		schema: EasyPostSchema,
		options,
		hooks: options.hooks,
		endpoints: easypostEndpoints,
		webhookHooks: options.webhookHooks,
		webhooks,
		webhookSchemas,
		endpointMeta: easypostEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof easypostEndpoints
		>,
		endpointSchemas: easypostEndpointSchemas,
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
			ctx: KeyBuilderContext<EasyPostPluginOptions, typeof easypostAuthConfig>,
			source,
		) => {
			if (source === 'webhook') {
				return (
					(await storedValue(() => ctx.keys?.get_webhook_signing_secret?.())) ??
					''
				);
			}
			if (source !== 'endpoint') return '';
			const saved = await storedValue(() => ctx.keys?.get_api_key?.());
			const key =
				saved ??
				(ctx.tenantId === 'default' &&
				'hasExplicitAccount' in ctx &&
				ctx.hasExplicitAccount === false
					? options.key
					: undefined);
			if (!key || !/^[!-~]+$/.test(key))
				throw new AuthMissingError('easypost', 'api_key');
			return key;
		},
	};
}
export {
	easypostEndpointInputSchemas,
	easypostEndpointOutputSchemas,
} from './endpoints/types';
