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
	data247EndpointMeta,
	data247EndpointSchemas,
	data247Endpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { Data247Schema } from './schema';

export const data247AuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type Data247PluginOptions = {
	authType?: 'api_key';
	key?: string;
	hooks?: Data247Plugin<Data247PluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof data247Endpoints>;
};

export type Data247Context = CorsairPluginContext<
	typeof Data247Schema,
	Data247PluginOptions,
	undefined,
	typeof data247AuthConfig
>;
export type Data247BoundEndpoints = BindEndpoints<typeof data247Endpoints>;

export type Data247Plugin<T extends Data247PluginOptions> = CorsairPlugin<
	'data247',
	typeof Data247Schema,
	typeof data247Endpoints,
	{},
	T,
	'api_key',
	typeof data247AuthConfig
>;

export { data247EndpointSchemas };

export function data247<const T extends Data247PluginOptions>(
	incoming: Data247PluginOptions & T = {} as Data247PluginOptions & T,
): Data247Plugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'data247',
		authConfig: data247AuthConfig,
		schema: Data247Schema,
		options,
		hooks: options.hooks,
		endpoints: data247Endpoints,
		webhooks: {},
		endpointMeta: data247EndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof data247Endpoints
		>,
		endpointSchemas: data247EndpointSchemas,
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
			ctx: KeyBuilderContext<Data247PluginOptions, typeof data247AuthConfig>,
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
				throw new AuthMissingError('data247', 'api_key');
			return key;
		},
	};
}

export {
	data247EndpointInputSchemas,
	data247EndpointOutputSchemas,
} from './endpoints/types';
