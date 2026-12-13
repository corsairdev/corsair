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
	congressgovEndpointMeta,
	congressgovEndpointSchemas,
	congressgovEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { titlesSchema } from './schema';

export const congressgovAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type titlesPluginOptions = {
	authType?: 'api_key';
	key?: string;
	hooks?: titlesPlugin<titlesPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof congressgovEndpoints>;
};

export type titlesContext = CorsairPluginContext<
	typeof titlesSchema,
	titlesPluginOptions,
	undefined,
	typeof congressgovAuthConfig
>;
export type titlesBoundEndpoints = BindEndpoints<typeof congressgovEndpoints>;

export type titlesPlugin<T extends titlesPluginOptions> = CorsairPlugin<
	'congressgov',
	typeof titlesSchema,
	typeof congressgovEndpoints,
	{},
	T,
	'api_key',
	typeof congressgovAuthConfig
>;

export { congressgovEndpointSchemas };

export function congressgov<const T extends titlesPluginOptions>(
	incoming: titlesPluginOptions & T = {} as titlesPluginOptions & T,
): titlesPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'congressgov',
		authConfig: congressgovAuthConfig,
		schema: titlesSchema,
		options,
		hooks: options.hooks,
		endpoints: congressgovEndpoints,
		webhooks: {},
		endpointMeta: congressgovEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof congressgovEndpoints
		>,
		endpointSchemas: congressgovEndpointSchemas,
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
			ctx: KeyBuilderContext<titlesPluginOptions, typeof congressgovAuthConfig>,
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
				throw new AuthMissingError('congressgov', 'api_key');
			return key;
		},
	};
}

export {
	congressgovEndpointInputSchemas,
	congressgovEndpointOutputSchemas,
} from './endpoints/types';
