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
	urlscanEndpointMeta,
	urlscanEndpointSchemas,
	urlscanEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { UrlscanioSchema } from './schema';

export const urlscanAuthConfig = {
	api_key: { account: [] as const },
} as const satisfies PluginAuthConfig;

export type UrlscanioPluginOptions = {
	authType?: 'api_key';
	/** Credentials for the implicit default account only. */
	key?: string;
	hooks?: UrlscanioPlugin<UrlscanioPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof urlscanEndpoints>;
};

export type UrlscanioContext = CorsairPluginContext<
	typeof UrlscanioSchema,
	UrlscanioPluginOptions,
	undefined,
	typeof urlscanAuthConfig
>;
export type UrlscanioBoundEndpoints = BindEndpoints<typeof urlscanEndpoints>;

export type UrlscanioPlugin<T extends UrlscanioPluginOptions> = CorsairPlugin<
	'urlscan',
	typeof UrlscanioSchema,
	typeof urlscanEndpoints,
	{},
	T,
	'api_key',
	typeof urlscanAuthConfig
>;

export { urlscanEndpointSchemas };

export function urlscan<const T extends UrlscanioPluginOptions>(
	incoming: UrlscanioPluginOptions & T = {} as UrlscanioPluginOptions & T,
): UrlscanioPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'urlscan',
		authConfig: urlscanAuthConfig,
		schema: UrlscanioSchema,
		options,
		hooks: options.hooks,
		endpoints: urlscanEndpoints,
		webhooks: {},
		endpointMeta: urlscanEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof urlscanEndpoints
		>,
		endpointSchemas: urlscanEndpointSchemas,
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
			ctx: KeyBuilderContext<UrlscanioPluginOptions, typeof urlscanAuthConfig>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			const saved = await Promise.all([
				storedValue(() => ctx.keys?.get_api_key?.()),
			]);
			const values =
				ctx.tenantId === 'default' &&
				'hasExplicitAccount' in ctx &&
				ctx.hasExplicitAccount === false &&
				saved.every((v) => !v)
					? [options.key]
					: saved;
			if (values.some((v) => !v || !/^[!-~]+$/.test(v)))
				throw new AuthMissingError('urlscan', 'api_key');
			return values.join('\n');
		},
	};
}
export {
	urlscanEndpointInputSchemas,
	urlscanEndpointOutputSchemas,
} from './endpoints/types';
