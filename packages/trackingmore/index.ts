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
	trackingmoreEndpointMeta,
	trackingmoreEndpointSchemas,
	trackingmoreEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { TrackingMoreSchema } from './schema';

export const trackingmoreAuthConfig = {
	api_key: { account: [] as const },
} as const satisfies PluginAuthConfig;

export type TrackingMorePluginOptions = {
	authType?: 'api_key';
	key?: string;
	hooks?: TrackingMorePlugin<TrackingMorePluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof trackingmoreEndpoints>;
};

export type TrackingMoreContext = CorsairPluginContext<
	typeof TrackingMoreSchema,
	TrackingMorePluginOptions,
	undefined,
	typeof trackingmoreAuthConfig
>;
export type TrackingMoreBoundEndpoints = BindEndpoints<
	typeof trackingmoreEndpoints
>;

export type TrackingMorePlugin<T extends TrackingMorePluginOptions> =
	CorsairPlugin<
		'trackingmore',
		typeof TrackingMoreSchema,
		typeof trackingmoreEndpoints,
		{},
		T,
		'api_key',
		typeof trackingmoreAuthConfig
	>;

export { trackingmoreEndpointSchemas };

export function trackingmore<const T extends TrackingMorePluginOptions>(
	incoming: TrackingMorePluginOptions & T = {} as TrackingMorePluginOptions & T,
): TrackingMorePlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'trackingmore',
		authConfig: trackingmoreAuthConfig,
		schema: TrackingMoreSchema,
		options,
		hooks: options.hooks,
		endpoints: trackingmoreEndpoints,
		webhooks: {},
		endpointMeta: trackingmoreEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof trackingmoreEndpoints
		>,
		endpointSchemas: trackingmoreEndpointSchemas,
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
				TrackingMorePluginOptions,
				typeof trackingmoreAuthConfig
			>,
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
			if (!key) throw new AuthMissingError('trackingmore', 'api_key');
			return key;
		},
	};
}

export {
	trackingmoreEndpointInputSchemas,
	trackingmoreEndpointOutputSchemas,
} from './endpoints/types';
