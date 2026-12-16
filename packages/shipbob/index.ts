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
	shipbobEndpointMeta,
	shipbobEndpointSchemas,
	shipbobEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { ShipBobSchema } from './schema';

export const shipbobAuthConfig = {
	api_key: { account: [] as const },
} as const satisfies PluginAuthConfig;

export type ShipBobPluginOptions = {
	authType?: 'api_key';
	key?: string;
	hooks?: ShipBobPlugin<ShipBobPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof shipbobEndpoints>;
};

export type ShipBobContext = CorsairPluginContext<
	typeof ShipBobSchema,
	ShipBobPluginOptions,
	undefined,
	typeof shipbobAuthConfig
>;
export type ShipBobBoundEndpoints = BindEndpoints<typeof shipbobEndpoints>;

export type ShipBobPlugin<T extends ShipBobPluginOptions> = CorsairPlugin<
	'shipbob',
	typeof ShipBobSchema,
	typeof shipbobEndpoints,
	{},
	T,
	'api_key',
	typeof shipbobAuthConfig
>;

export { shipbobEndpointSchemas };

export function shipbob<const T extends ShipBobPluginOptions>(
	incoming: ShipBobPluginOptions & T = {} as ShipBobPluginOptions & T,
): ShipBobPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'shipbob',
		authConfig: shipbobAuthConfig,
		schema: ShipBobSchema,
		options,
		hooks: options.hooks,
		endpoints: shipbobEndpoints,
		webhooks: {},
		endpointMeta: shipbobEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof shipbobEndpoints
		>,
		endpointSchemas: shipbobEndpointSchemas,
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
			ctx: KeyBuilderContext<ShipBobPluginOptions, typeof shipbobAuthConfig>,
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
			if (!key) throw new AuthMissingError('shipbob', 'api_key');
			return key;
		},
	};
}

export {
	shipbobEndpointInputSchemas,
	shipbobEndpointOutputSchemas,
} from './endpoints/types';
