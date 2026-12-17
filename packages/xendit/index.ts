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
	xenditEndpointMeta,
	xenditEndpointSchemas,
	xenditEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { XenditSchema } from './schema';
import { match, webhookSchemas, webhooks } from './webhooks';

export const xenditAuthConfig = {
	api_key: { account: ['webhook_signing_secret'] as const },
} as const satisfies PluginAuthConfig;

export type XenditPluginOptions = {
	authType?: 'api_key';
	key?: string;
	hooks?: XenditPlugin<XenditPluginOptions>['hooks'];
	webhookHooks?: XenditPlugin<XenditPluginOptions>['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof xenditEndpoints>;
};

export type XenditContext = CorsairPluginContext<
	typeof XenditSchema,
	XenditPluginOptions,
	undefined,
	typeof xenditAuthConfig
>;
export type XenditBoundEndpoints = BindEndpoints<typeof xenditEndpoints>;

export type XenditPlugin<T extends XenditPluginOptions> = CorsairPlugin<
	'xendit',
	typeof XenditSchema,
	typeof xenditEndpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof xenditAuthConfig
>;

export { xenditEndpointSchemas };

export function xendit<const T extends XenditPluginOptions>(
	incoming: XenditPluginOptions & T = {} as XenditPluginOptions & T,
): XenditPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'xendit',
		authConfig: xenditAuthConfig,
		schema: XenditSchema,
		options,
		hooks: options.hooks,
		webhookHooks: options.webhookHooks,
		endpoints: xenditEndpoints,
		webhooks,
		webhookSchemas,
		endpointMeta: xenditEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof xenditEndpoints
		>,
		endpointSchemas: xenditEndpointSchemas,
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
			ctx: KeyBuilderContext<XenditPluginOptions, typeof xenditAuthConfig>,
			source,
		) => {
			if (source === 'webhook')
				return (
					(await storedValue(() => ctx.keys?.get_webhook_signing_secret?.())) ??
					''
				);
			if (source !== 'endpoint') return '';
			const saved = await Promise.all([
				storedValue(() => ctx.keys?.get_api_key?.()),
			]);
			const fallback =
				ctx.tenantId === 'default' &&
				'hasExplicitAccount' in ctx &&
				ctx.hasExplicitAccount === false;
			const optionValues = [options.key];
			const values = saved.map(
				(value, index) => value ?? (fallback ? optionValues[index] : undefined),
			);
			const [key] = values;
			if (!key) throw new AuthMissingError('xendit', 'api_key');
			return key;
		},
	};
}

export {
	xenditEndpointInputSchemas,
	xenditEndpointOutputSchemas,
} from './endpoints/types';
