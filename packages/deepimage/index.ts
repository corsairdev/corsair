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
	deepimageEndpointMeta,
	deepimageEndpointSchemas,
	deepimageEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { DeepImageSchema } from './schema';

export const deepimageAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type DeepImagePluginOptions = {
	authType?: 'api_key';
	key?: string;
	hooks?: DeepImagePlugin<DeepImagePluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof deepimageEndpoints>;
};

export type DeepImageContext = CorsairPluginContext<
	typeof DeepImageSchema,
	DeepImagePluginOptions,
	undefined,
	typeof deepimageAuthConfig
>;
export type DeepImageBoundEndpoints = BindEndpoints<typeof deepimageEndpoints>;

export type DeepImagePlugin<T extends DeepImagePluginOptions> = CorsairPlugin<
	'deepimage',
	typeof DeepImageSchema,
	typeof deepimageEndpoints,
	{},
	T,
	'api_key',
	typeof deepimageAuthConfig
>;

export { deepimageEndpointSchemas };

export function deepimage<const T extends DeepImagePluginOptions>(
	incoming: DeepImagePluginOptions & T = {} as DeepImagePluginOptions & T,
): DeepImagePlugin<T> {
	const options = {
		...incoming,
		authType: 'api_key' as const,
		permissions: {
			...incoming.permissions,
			mode: incoming.permissions?.mode ?? 'cautious',
		},
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'deepimage',
		authConfig: deepimageAuthConfig,
		schema: DeepImageSchema,
		options,
		hooks: options.hooks,
		endpoints: deepimageEndpoints,
		webhooks: {},
		endpointMeta: deepimageEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof deepimageEndpoints
		>,
		endpointSchemas: deepimageEndpointSchemas,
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
				DeepImagePluginOptions,
				typeof deepimageAuthConfig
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
				throw new AuthMissingError('deepimage', 'api_key');
			return key;
		},
	};
}

export {
	deepimageEndpointInputSchemas,
	deepimageEndpointOutputSchemas,
} from './endpoints/types';
