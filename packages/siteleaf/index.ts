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
	siteleafEndpointMeta,
	siteleafEndpointSchemas,
	siteleafEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { SiteleafSchema } from './schema';

export const siteleafAuthConfig = {
	api_key: { account: ['api_secret'] as const },
} as const satisfies PluginAuthConfig;

export type SiteleafPluginOptions = {
	authType?: 'api_key';
	/** A Siteleaf account API key. */
	key?: string;
	/** The API secret paired with the account key. */
	apiSecret?: string;
	hooks?: SiteleafPlugin<SiteleafPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof siteleafEndpoints>;
};

export type SiteleafContext = CorsairPluginContext<
	typeof SiteleafSchema,
	SiteleafPluginOptions,
	undefined,
	typeof siteleafAuthConfig
>;
export type SiteleafBoundEndpoints = BindEndpoints<typeof siteleafEndpoints>;

export type SiteleafPlugin<T extends SiteleafPluginOptions> = CorsairPlugin<
	'siteleaf',
	typeof SiteleafSchema,
	typeof siteleafEndpoints,
	{},
	T,
	'api_key',
	typeof siteleafAuthConfig
>;

export { siteleafEndpointSchemas };

export function siteleaf<const T extends SiteleafPluginOptions>(
	incoming: SiteleafPluginOptions & T = {} as SiteleafPluginOptions & T,
): SiteleafPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'siteleaf',
		authConfig: siteleafAuthConfig,
		schema: SiteleafSchema,
		options,
		hooks: options.hooks,
		endpoints: siteleafEndpoints,
		webhooks: {},
		endpointMeta: siteleafEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof siteleafEndpoints
		>,
		endpointSchemas: siteleafEndpointSchemas,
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
			ctx: KeyBuilderContext<SiteleafPluginOptions, typeof siteleafAuthConfig>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			const [savedKey, savedSecret] = await Promise.all([
				storedValue(() => ctx.keys?.get_api_key?.()),
				storedValue(() => ctx.keys?.get_api_secret?.()),
			]);
			const useFactory =
				!savedKey && !savedSecret && (ctx.tenantId ?? 'default') === 'default';
			const key = useFactory ? options.key : savedKey;
			const secret = useFactory ? options.apiSecret : savedSecret;
			if (!key || key.includes(':') || !secret)
				throw new AuthMissingError('siteleaf', 'api_key');
			return `${key}:${secret}`;
		},
	};
}

export {
	siteleafEndpointInputSchemas,
	siteleafEndpointOutputSchemas,
} from './endpoints/types';
