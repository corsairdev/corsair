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
	recraftEndpointMeta,
	recraftEndpointSchemas,
	recraftEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { RecraftSchema } from './schema';

export const recraftAuthConfig = {
	api_key: { account: [] as const },
} as const satisfies PluginAuthConfig;

export type RecraftPluginOptions = {
	authType?: 'api_key';
	/** API key for the default tenant. */
	key?: string;
	hooks?: RecraftPlugin<RecraftPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof recraftEndpoints>;
};

export type RecraftContext = CorsairPluginContext<
	typeof RecraftSchema,
	RecraftPluginOptions,
	undefined,
	typeof recraftAuthConfig
>;
export type RecraftBoundEndpoints = BindEndpoints<typeof recraftEndpoints>;

export type RecraftPlugin<T extends RecraftPluginOptions> = CorsairPlugin<
	'recraft',
	typeof RecraftSchema,
	typeof recraftEndpoints,
	{},
	T,
	'api_key',
	typeof recraftAuthConfig
>;

export { recraftEndpointSchemas };

export function recraft<const T extends RecraftPluginOptions>(
	incoming: RecraftPluginOptions & T = {} as RecraftPluginOptions & T,
): RecraftPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'recraft',
		authConfig: recraftAuthConfig,
		schema: RecraftSchema,
		options,
		hooks: options.hooks,
		endpoints: recraftEndpoints,
		webhooks: {},
		endpointMeta: recraftEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof recraftEndpoints
		>,
		endpointSchemas: recraftEndpointSchemas,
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
			ctx: KeyBuilderContext<RecraftPluginOptions, typeof recraftAuthConfig>,
			source,
		) => {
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
				throw new AuthMissingError('recraft', 'api_key');
			return key;
		},
	};
}
export {
	recraftEndpointInputSchemas,
	recraftEndpointOutputSchemas,
} from './endpoints/types';
