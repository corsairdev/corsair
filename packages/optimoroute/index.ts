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
	optimorouteEndpointMeta,
	optimorouteEndpointSchemas,
	optimorouteEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { OptimoRouteSchema } from './schema';

export const optimorouteAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type OptimoRoutePluginOptions = {
	authType?: 'api_key';
	key?: string;
	hooks?: OptimoRoutePlugin<OptimoRoutePluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof optimorouteEndpoints>;
};

export type OptimoRouteContext = CorsairPluginContext<
	typeof OptimoRouteSchema,
	OptimoRoutePluginOptions,
	undefined,
	typeof optimorouteAuthConfig
>;
export type OptimoRouteBoundEndpoints = BindEndpoints<
	typeof optimorouteEndpoints
>;

export type OptimoRoutePlugin<T extends OptimoRoutePluginOptions> =
	CorsairPlugin<
		'optimoroute',
		typeof OptimoRouteSchema,
		typeof optimorouteEndpoints,
		{},
		T,
		'api_key',
		typeof optimorouteAuthConfig
	>;

export { optimorouteEndpointSchemas };

export function optimoroute<const T extends OptimoRoutePluginOptions>(
	incoming: OptimoRoutePluginOptions & T = {} as OptimoRoutePluginOptions & T,
): OptimoRoutePlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'optimoroute',
		authConfig: optimorouteAuthConfig,
		schema: OptimoRouteSchema,
		options,
		hooks: options.hooks,
		endpoints: optimorouteEndpoints,
		webhooks: {},
		endpointMeta: optimorouteEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof optimorouteEndpoints
		>,
		endpointSchemas: optimorouteEndpointSchemas,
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
				OptimoRoutePluginOptions,
				typeof optimorouteAuthConfig
			>,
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
				throw new AuthMissingError('optimoroute', 'api_key');
			return key;
		},
	};
}

export {
	optimorouteEndpointInputSchemas,
	optimorouteEndpointOutputSchemas,
} from './endpoints/types';
