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
	bouncifyEndpointMeta,
	bouncifyEndpointSchemas,
	bouncifyEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { BouncifySchema } from './schema';

export const bouncifyAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type BouncifyPluginOptions = {
	authType?: 'api_key';
	/** API key for the unselected default account. */
	key?: string;
	hooks?: BouncifyPlugin<BouncifyPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof bouncifyEndpoints>;
};

export type BouncifyContext = CorsairPluginContext<
	typeof BouncifySchema,
	BouncifyPluginOptions,
	undefined,
	typeof bouncifyAuthConfig
>;
export type BouncifyBoundEndpoints = BindEndpoints<typeof bouncifyEndpoints>;

export type BouncifyPlugin<T extends BouncifyPluginOptions> = CorsairPlugin<
	'bouncify',
	typeof BouncifySchema,
	typeof bouncifyEndpoints,
	{},
	T,
	'api_key',
	typeof bouncifyAuthConfig
>;

export { bouncifyEndpointSchemas };

export function bouncify<const T extends BouncifyPluginOptions>(
	incoming: BouncifyPluginOptions & T = {} as BouncifyPluginOptions & T,
): BouncifyPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'bouncify',
		authConfig: bouncifyAuthConfig,
		schema: BouncifySchema,
		options,
		hooks: options.hooks,
		endpoints: bouncifyEndpoints,
		webhooks: {},
		endpointMeta: bouncifyEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof bouncifyEndpoints
		>,
		endpointSchemas: bouncifyEndpointSchemas,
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
			ctx: KeyBuilderContext<BouncifyPluginOptions, typeof bouncifyAuthConfig>,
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
				throw new AuthMissingError('bouncify', 'api_key');
			return key;
		},
	};
}

export {
	bouncifyEndpointInputSchemas,
	bouncifyEndpointOutputSchemas,
} from './endpoints/types';
