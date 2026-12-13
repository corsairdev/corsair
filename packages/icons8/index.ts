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

import {
	icons8EndpointMeta,
	icons8EndpointSchemas,
	icons8Endpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { Icons8Schema } from './schema';

export const icons8AuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type Icons8PluginOptions = {
	authType?: 'api_key';
	key?: string;
	hooks?: Icons8Plugin<Icons8PluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof icons8Endpoints>;
};

export type Icons8Context = CorsairPluginContext<
	typeof Icons8Schema,
	Icons8PluginOptions,
	undefined,
	typeof icons8AuthConfig
>;
export type Icons8BoundEndpoints = BindEndpoints<typeof icons8Endpoints>;

export type Icons8Plugin<T extends Icons8PluginOptions> = CorsairPlugin<
	'icons8',
	typeof Icons8Schema,
	typeof icons8Endpoints,
	{},
	T,
	'api_key',
	typeof icons8AuthConfig
>;

export { icons8EndpointSchemas };

export function icons8<const T extends Icons8PluginOptions>(
	incoming: Icons8PluginOptions & T = {} as Icons8PluginOptions & T,
): Icons8Plugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'icons8',
		authConfig: icons8AuthConfig,
		schema: Icons8Schema,
		options,
		hooks: options.hooks,
		endpoints: icons8Endpoints,
		webhooks: {},
		endpointMeta: icons8EndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof icons8Endpoints
		>,
		endpointSchemas: icons8EndpointSchemas,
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
			ctx: KeyBuilderContext<Icons8PluginOptions, typeof icons8AuthConfig>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			let saved: string | null | undefined;
			try {
				saved = await ctx.keys?.get_api_key?.();
			} catch (error) {
				if (!(error instanceof Error && /no dek found/i.test(error.message)))
					throw error;
			}
			// Older SDKs cannot confirm that an unnamed account wasn't selected.
			const key =
				saved ||
				(ctx.tenantId === 'default' &&
				'hasExplicitAccount' in ctx &&
				ctx.hasExplicitAccount === false
					? options.key
					: undefined);
			if (!key?.trim() || /[\r\n\x00]/.test(key))
				throw new AuthMissingError('icons8', 'api_key');
			return key;
		},
	};
}

export {
	icons8EndpointInputSchemas,
	icons8EndpointOutputSchemas,
} from './endpoints/types';
