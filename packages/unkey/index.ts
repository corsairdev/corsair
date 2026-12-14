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
	unkeyEndpointMeta,
	unkeyEndpointSchemas,
	unkeyEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { UnkeySchema } from './schema';

export const unkeyAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type UnkeyPluginOptions = {
	authType?: 'api_key';
	key?: string;
	hooks?: UnkeyPlugin<UnkeyPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof unkeyEndpoints>;
};

export type UnkeyContext = CorsairPluginContext<
	typeof UnkeySchema,
	UnkeyPluginOptions,
	undefined,
	typeof unkeyAuthConfig
>;
export type UnkeyBoundEndpoints = BindEndpoints<typeof unkeyEndpoints>;

export type UnkeyPlugin<T extends UnkeyPluginOptions> = CorsairPlugin<
	'unkey',
	typeof UnkeySchema,
	typeof unkeyEndpoints,
	{},
	T,
	'api_key',
	typeof unkeyAuthConfig
>;

export { unkeyEndpointSchemas };

export function unkey<const T extends UnkeyPluginOptions>(
	incoming: UnkeyPluginOptions & T = {} as UnkeyPluginOptions & T,
): UnkeyPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'unkey',
		authConfig: unkeyAuthConfig,
		schema: UnkeySchema,
		options,
		hooks: options.hooks,
		endpoints: unkeyEndpoints,
		webhooks: {},
		endpointMeta: unkeyEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof unkeyEndpoints
		>,
		endpointSchemas: unkeyEndpointSchemas,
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
			ctx: KeyBuilderContext<UnkeyPluginOptions, typeof unkeyAuthConfig>,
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
				throw new AuthMissingError('unkey', 'api_key');
			return key;
		},
	};
}

export {
	unkeyEndpointInputSchemas,
	unkeyEndpointOutputSchemas,
} from './endpoints/types';
