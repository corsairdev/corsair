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
	webcrawlerapiEndpointMeta,
	webcrawlerapiEndpointSchemas,
	webcrawlerapiEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { WebCrawlerAPISchema } from './schema';

export const webcrawlerapiAuthConfig = {
	api_key: { account: [] as const },
} as const satisfies PluginAuthConfig;

export type WebCrawlerAPIPluginOptions = {
	authType?: 'api_key';
	/** A WebCrawlerAPI API key. */
	key?: string;
	hooks?: WebCrawlerAPIPlugin<WebCrawlerAPIPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof webcrawlerapiEndpoints>;
};

export type WebCrawlerAPIContext = CorsairPluginContext<
	typeof WebCrawlerAPISchema,
	WebCrawlerAPIPluginOptions,
	undefined,
	typeof webcrawlerapiAuthConfig
>;
export type WebCrawlerAPIBoundEndpoints = BindEndpoints<
	typeof webcrawlerapiEndpoints
>;

export type WebCrawlerAPIPlugin<T extends WebCrawlerAPIPluginOptions> =
	CorsairPlugin<
		'webcrawlerapi',
		typeof WebCrawlerAPISchema,
		typeof webcrawlerapiEndpoints,
		{},
		T,
		'api_key',
		typeof webcrawlerapiAuthConfig
	>;

export { webcrawlerapiEndpointSchemas };

export function webcrawlerapi<const T extends WebCrawlerAPIPluginOptions>(
	incoming: WebCrawlerAPIPluginOptions & T = {} as WebCrawlerAPIPluginOptions &
		T,
): WebCrawlerAPIPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'webcrawlerapi',
		authConfig: webcrawlerapiAuthConfig,
		schema: WebCrawlerAPISchema,
		options,
		hooks: options.hooks,
		endpoints: webcrawlerapiEndpoints,
		webhooks: {},
		endpointMeta:
			webcrawlerapiEndpointMeta satisfies RequiredPluginEndpointMeta<
				typeof webcrawlerapiEndpoints
			>,
		endpointSchemas: webcrawlerapiEndpointSchemas,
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
			ctx: KeyBuilderContext<
				WebCrawlerAPIPluginOptions,
				typeof webcrawlerapiAuthConfig
			>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			const stored = await storedValue(() => ctx.keys?.get_api_key?.());
			const key =
				stored ||
				((ctx.tenantId ?? 'default') === 'default' ? options.key : undefined);
			if (!key) throw new AuthMissingError('webcrawlerapi', 'api_key');
			return key;
		},
	};
}

export {
	webcrawlerapiEndpointInputSchemas,
	webcrawlerapiEndpointOutputSchemas,
} from './endpoints/types';
