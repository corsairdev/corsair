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
	debounceEndpointMeta,
	debounceEndpointSchemas,
	debounceEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { DeBounceSchema } from './schema';

export const debounceAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type DeBouncePluginOptions = {
	authType?: 'api_key';
	/** API key for the unselected default account. */
	key?: string;
	hooks?: DeBouncePlugin<DeBouncePluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof debounceEndpoints>;
};

export type DeBounceContext = CorsairPluginContext<
	typeof DeBounceSchema,
	DeBouncePluginOptions,
	undefined,
	typeof debounceAuthConfig
>;
export type DeBounceBoundEndpoints = BindEndpoints<typeof debounceEndpoints>;

export type DeBouncePlugin<T extends DeBouncePluginOptions> = CorsairPlugin<
	'debounce',
	typeof DeBounceSchema,
	typeof debounceEndpoints,
	{},
	T,
	'api_key',
	typeof debounceAuthConfig
>;

export { debounceEndpointSchemas };

export function debounce<const T extends DeBouncePluginOptions>(
	incoming: DeBouncePluginOptions & T = {} as DeBouncePluginOptions & T,
): DeBouncePlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'debounce',
		authConfig: debounceAuthConfig,
		schema: DeBounceSchema,
		options,
		hooks: options.hooks,
		endpoints: debounceEndpoints,
		webhooks: {},
		endpointMeta: debounceEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof debounceEndpoints
		>,
		endpointSchemas: debounceEndpointSchemas,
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
			ctx: KeyBuilderContext<DeBouncePluginOptions, typeof debounceAuthConfig>,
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
				throw new AuthMissingError('debounce', 'api_key');
			return key;
		},
	};
}

export {
	debounceEndpointInputSchemas,
	debounceEndpointOutputSchemas,
} from './endpoints/types';
