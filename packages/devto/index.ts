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
	devtoEndpointMeta,
	devtoEndpointSchemas,
	devtoEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { DevtoSchema } from './schema';

export const devtoAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type DevtoPluginOptions = {
	authType?: 'api_key';
	key?: string;
	hooks?: DevtoPlugin<DevtoPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof devtoEndpoints>;
};

export type DevtoContext = CorsairPluginContext<
	typeof DevtoSchema,
	DevtoPluginOptions,
	undefined,
	typeof devtoAuthConfig
>;
export type DevtoBoundEndpoints = BindEndpoints<typeof devtoEndpoints>;

export type DevtoPlugin<T extends DevtoPluginOptions> = CorsairPlugin<
	'devto',
	typeof DevtoSchema,
	typeof devtoEndpoints,
	{},
	T,
	'api_key',
	typeof devtoAuthConfig
>;

export { devtoEndpointSchemas };

export function devto<const T extends DevtoPluginOptions>(
	incoming: DevtoPluginOptions & T = {} as DevtoPluginOptions & T,
): DevtoPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'devto',
		authConfig: devtoAuthConfig,
		schema: DevtoSchema,
		options,
		hooks: options.hooks,
		endpoints: devtoEndpoints,
		webhooks: {},
		endpointMeta: devtoEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof devtoEndpoints
		>,
		endpointSchemas: devtoEndpointSchemas,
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
			ctx: KeyBuilderContext<DevtoPluginOptions, typeof devtoAuthConfig>,
			source,
		) => {
			const local =
				ctx.tenantId === 'default' &&
				'hasExplicitAccount' in ctx &&
				ctx.hasExplicitAccount === false;
			const saved = await storedValue(() => ctx.keys?.get_api_key?.());
			if (source !== 'endpoint') return '';
			const key = saved || (local ? options.key : undefined);
			if (!key || !/^[!-~]+$/.test(key))
				throw new AuthMissingError('devto', 'api_key');
			return key;
		},
	};
}

export {
	devtoEndpointInputSchemas,
	devtoEndpointOutputSchemas,
} from './endpoints/types';
