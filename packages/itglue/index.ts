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
import type { Region } from './client';
import { storedValue } from './client';
import {
	itglueEndpointMeta,
	itglueEndpointSchemas,
	itglueEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { ItglueSchema } from './schema';

export const itglueAuthConfig = {
	api_key: { account: ['region'] as const },
} as const satisfies PluginAuthConfig;

export type ItgluePluginOptions = {
	authType?: 'api_key';
	/** An IT Glue administrator API key. */
	key?: string;
	/** Data center for the default tenant. Defaults to us. */
	region?: Region;
	hooks?: ItgluePlugin<ItgluePluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof itglueEndpoints>;
};

export type ItglueContext = CorsairPluginContext<
	typeof ItglueSchema,
	ItgluePluginOptions,
	undefined,
	typeof itglueAuthConfig
>;
export type ItglueBoundEndpoints = BindEndpoints<typeof itglueEndpoints>;

export type ItgluePlugin<T extends ItgluePluginOptions> = CorsairPlugin<
	'itglue',
	typeof ItglueSchema,
	typeof itglueEndpoints,
	{},
	T,
	'api_key',
	typeof itglueAuthConfig
>;

export { itglueEndpointSchemas };

export function itglue<const T extends ItgluePluginOptions>(
	incoming: ItgluePluginOptions & T = {} as ItgluePluginOptions & T,
): ItgluePlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'itglue',
		authConfig: itglueAuthConfig,
		schema: ItglueSchema,
		options,
		hooks: options.hooks,
		endpoints: itglueEndpoints,
		webhooks: {},
		endpointMeta: itglueEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof itglueEndpoints
		>,
		endpointSchemas: itglueEndpointSchemas,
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
			ctx: KeyBuilderContext<ItgluePluginOptions, typeof itglueAuthConfig>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			const stored = await storedValue(() => ctx.keys?.get_api_key?.());
			const key =
				stored ||
				((ctx.tenantId ?? 'default') === 'default' ? options.key : undefined);
			if (!key) throw new AuthMissingError('itglue', 'api_key');
			return key;
		},
	};
}

export {
	itglueEndpointInputSchemas,
	itglueEndpointOutputSchemas,
} from './endpoints/types';
