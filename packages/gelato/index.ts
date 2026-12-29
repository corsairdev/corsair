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
	gelatoEndpointMeta,
	gelatoEndpointSchemas,
	gelatoEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { GelatoSchema } from './schema';

export const gelatoAuthConfig = {
	api_key: { account: [] as const },
} as const satisfies PluginAuthConfig;

export type GelatoPluginOptions = {
	authType?: 'api_key';
	key?: string;
	hooks?: GelatoPlugin<GelatoPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof gelatoEndpoints>;
};

export type GelatoContext = CorsairPluginContext<
	typeof GelatoSchema,
	GelatoPluginOptions,
	undefined,
	typeof gelatoAuthConfig
>;
export type GelatoBoundEndpoints = BindEndpoints<typeof gelatoEndpoints>;

export type GelatoPlugin<T extends GelatoPluginOptions> = CorsairPlugin<
	'gelato',
	typeof GelatoSchema,
	typeof gelatoEndpoints,
	{},
	T,
	'api_key',
	typeof gelatoAuthConfig
>;

export { gelatoEndpointSchemas };

export function gelato<const T extends GelatoPluginOptions>(
	incoming: GelatoPluginOptions & T = {} as GelatoPluginOptions & T,
): GelatoPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'gelato',
		authConfig: gelatoAuthConfig,
		schema: GelatoSchema,
		options,
		hooks: options.hooks,
		endpoints: gelatoEndpoints,
		webhooks: {},
		endpointMeta: gelatoEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof gelatoEndpoints
		>,
		endpointSchemas: gelatoEndpointSchemas,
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
			ctx: KeyBuilderContext<GelatoPluginOptions, typeof gelatoAuthConfig>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			const saved = await storedValue(() => ctx.keys?.get_api_key?.());

			const fallback =
				ctx.tenantId === 'default' &&
				'hasExplicitAccount' in ctx &&
				ctx.hasExplicitAccount === false &&
				!saved;
			const key = fallback ? options.key : saved;
			if (!key) throw new AuthMissingError('gelato', 'api_key');
			return key;
		},
	};
}

export {
	gelatoEndpointInputSchemas,
	gelatoEndpointOutputSchemas,
} from './endpoints/types';
