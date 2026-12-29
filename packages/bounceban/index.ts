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
	bouncebanEndpointMeta,
	bouncebanEndpointSchemas,
	bouncebanEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { BounceBanSchema } from './schema';

export const bouncebanAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type BounceBanPluginOptions = {
	authType?: 'api_key';
	/** API key for the unselected default account. */
	key?: string;
	hooks?: BounceBanPlugin<BounceBanPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof bouncebanEndpoints>;
};

export type BounceBanContext = CorsairPluginContext<
	typeof BounceBanSchema,
	BounceBanPluginOptions,
	undefined,
	typeof bouncebanAuthConfig
>;
export type BounceBanBoundEndpoints = BindEndpoints<typeof bouncebanEndpoints>;

export type BounceBanPlugin<T extends BounceBanPluginOptions> = CorsairPlugin<
	'bounceban',
	typeof BounceBanSchema,
	typeof bouncebanEndpoints,
	{},
	T,
	'api_key',
	typeof bouncebanAuthConfig
>;

export { bouncebanEndpointSchemas };

export function bounceban<const T extends BounceBanPluginOptions>(
	incoming: BounceBanPluginOptions & T = {} as BounceBanPluginOptions & T,
): BounceBanPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'bounceban',
		authConfig: bouncebanAuthConfig,
		schema: BounceBanSchema,
		options,
		hooks: options.hooks,
		endpoints: bouncebanEndpoints,
		webhooks: {},
		endpointMeta: bouncebanEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof bouncebanEndpoints
		>,
		endpointSchemas: bouncebanEndpointSchemas,
		pluginWebhookMatcher: () => false,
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
				BounceBanPluginOptions,
				typeof bouncebanAuthConfig
			>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			const saved = await storedValue(() => ctx.keys?.get_api_key?.());
			// Older SDKs cannot distinguish an unnamed selection from default scope.
			const key =
				saved ??
				(ctx.tenantId === 'default' &&
				'hasExplicitAccount' in ctx &&
				ctx.hasExplicitAccount === false
					? options.key
					: undefined);
			if (!key?.trim() || /[\r\n\0]/.test(key))
				throw new AuthMissingError('bounceban', 'api_key');
			return key;
		},
	};
}

export {
	bouncebanEndpointInputSchemas,
	bouncebanEndpointOutputSchemas,
} from './endpoints/types';
