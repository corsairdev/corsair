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
	cartesiaEndpointMeta,
	cartesiaEndpointSchemas,
	cartesiaEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { CartesiaSchema } from './schema';
import { matches, webhookContract, webhookSchemas, webhooks } from './webhooks';

export const cartesiaAuthConfig = {
	api_key: { account: ['webhook_secret'] as const },
} as const satisfies PluginAuthConfig;

type EventHooks = NonNullable<
	NonNullable<CartesiaPlugin<{}>['webhookHooks']>['calls']
>;
export type CartesiaPluginOptions = {
	authType?: 'api_key';
	/** API key for the default tenant. */
	key?: string;
	webhookHooks?: {
		calls?: {
			[K in keyof EventHooks]: Pick<NonNullable<EventHooks[K]>, 'after'>;
		};
	};
	hooks?: CartesiaPlugin<CartesiaPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof cartesiaEndpoints>;
};

export type CartesiaContext = CorsairPluginContext<
	typeof CartesiaSchema,
	CartesiaPluginOptions,
	undefined,
	typeof cartesiaAuthConfig
>;
export type CartesiaBoundEndpoints = BindEndpoints<typeof cartesiaEndpoints>;

export type CartesiaPlugin<T extends CartesiaPluginOptions> = CorsairPlugin<
	'cartesia',
	typeof CartesiaSchema,
	typeof cartesiaEndpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof cartesiaAuthConfig
>;

export { cartesiaEndpointSchemas };

export function cartesia<const T extends CartesiaPluginOptions>(
	incoming: CartesiaPluginOptions & T = {} as CartesiaPluginOptions & T,
): CartesiaPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'cartesia',
		authConfig: cartesiaAuthConfig,
		schema: CartesiaSchema,
		options,
		hooks: options.hooks,
		endpoints: cartesiaEndpoints,
		webhooks,
		webhookSchemas,
		webhookContract,
		webhookHooks: {
			calls: {
				ended: { after: options.webhookHooks?.calls?.ended?.after },
				started: { after: options.webhookHooks?.calls?.started?.after },
				turn: { after: options.webhookHooks?.calls?.turn?.after },
				completed: { after: options.webhookHooks?.calls?.completed?.after },
				failed: { after: options.webhookHooks?.calls?.failed?.after },
				analysis: { after: options.webhookHooks?.calls?.analysis?.after },
			},
		},
		endpointMeta: cartesiaEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof cartesiaEndpoints
		>,
		endpointSchemas: cartesiaEndpointSchemas,
		pluginWebhookMatcher: matches,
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
			ctx: KeyBuilderContext<CartesiaPluginOptions, typeof cartesiaAuthConfig>,
			source,
		) => {
			if (source === 'webhook')
				return (
					(await storedValue(() => ctx.keys?.get_webhook_secret?.())) ?? ''
				);
			if (source !== 'endpoint') return '';
			const saved = await storedValue(() => ctx.keys?.get_api_key?.());
			// A partially configured account must never inherit the factory API key.
			if (!saved && (await storedValue(() => ctx.keys?.get_webhook_secret?.())))
				throw new AuthMissingError('cartesia', 'api_key');
			const key =
				saved ??
				(ctx.tenantId === 'default' &&
				'hasExplicitAccount' in ctx &&
				ctx.hasExplicitAccount === false
					? options.key
					: undefined);
			if (!key || !/^[!-~]+$/.test(key))
				throw new AuthMissingError('cartesia', 'api_key');
			return key;
		},
	};
}
export {
	cartesiaEndpointInputSchemas,
	cartesiaEndpointOutputSchemas,
} from './endpoints/types';
