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
	ipstackEndpointMeta,
	ipstackEndpointSchemas,
	ipstackEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { IPstackSchema } from './schema';

export const ipstackAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type IPstackPluginOptions = {
	authType?: 'api_key';
	key?: string;
	hooks?: IPstackPlugin<IPstackPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof ipstackEndpoints>;
};

export type IPstackContext = CorsairPluginContext<
	typeof IPstackSchema,
	IPstackPluginOptions,
	undefined,
	typeof ipstackAuthConfig
>;
export type IPstackBoundEndpoints = BindEndpoints<typeof ipstackEndpoints>;

export type IPstackPlugin<T extends IPstackPluginOptions> = CorsairPlugin<
	'ipstack',
	typeof IPstackSchema,
	typeof ipstackEndpoints,
	{},
	T,
	'api_key',
	typeof ipstackAuthConfig
>;

export { ipstackEndpointSchemas };

export function ipstack<const T extends IPstackPluginOptions>(
	incoming: IPstackPluginOptions & T = {} as IPstackPluginOptions & T,
): IPstackPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'ipstack',
		authConfig: ipstackAuthConfig,
		schema: IPstackSchema,
		options,
		hooks: options.hooks,
		endpoints: ipstackEndpoints,
		webhooks: {},
		endpointMeta: ipstackEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof ipstackEndpoints
		>,
		endpointSchemas: ipstackEndpointSchemas,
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
			ctx: KeyBuilderContext<IPstackPluginOptions, typeof ipstackAuthConfig>,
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
				throw new AuthMissingError('ipstack', 'api_key');
			return key;
		},
	};
}

export {
	ipstackEndpointInputSchemas,
	ipstackEndpointOutputSchemas,
} from './endpoints/types';
