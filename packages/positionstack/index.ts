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
	positionstackEndpointMeta,
	positionstackEndpointSchemas,
	positionstackEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { PositionstackSchema } from './schema';

export const positionstackAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type PositionstackPluginOptions = {
	authType?: 'api_key';
	key?: string;
	hooks?: PositionstackPlugin<PositionstackPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof positionstackEndpoints>;
};

export type PositionstackContext = CorsairPluginContext<
	typeof PositionstackSchema,
	PositionstackPluginOptions,
	undefined,
	typeof positionstackAuthConfig
>;
export type PositionstackBoundEndpoints = BindEndpoints<
	typeof positionstackEndpoints
>;

export type PositionstackPlugin<T extends PositionstackPluginOptions> =
	CorsairPlugin<
		'positionstack',
		typeof PositionstackSchema,
		typeof positionstackEndpoints,
		{},
		T,
		'api_key',
		typeof positionstackAuthConfig
	>;

export { positionstackEndpointSchemas };

export function positionstack<const T extends PositionstackPluginOptions>(
	incoming: PositionstackPluginOptions & T = {} as PositionstackPluginOptions &
		T,
): PositionstackPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'positionstack',
		authConfig: positionstackAuthConfig,
		schema: PositionstackSchema,
		options,
		hooks: options.hooks,
		endpoints: positionstackEndpoints,
		webhooks: {},
		endpointMeta:
			positionstackEndpointMeta satisfies RequiredPluginEndpointMeta<
				typeof positionstackEndpoints
			>,
		endpointSchemas: positionstackEndpointSchemas,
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
				PositionstackPluginOptions,
				typeof positionstackAuthConfig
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
				throw new AuthMissingError('positionstack', 'api_key');
			return key;
		},
	};
}

export {
	positionstackEndpointInputSchemas,
	positionstackEndpointOutputSchemas,
} from './endpoints/types';
