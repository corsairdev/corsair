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
	typecastEndpointMeta,
	typecastEndpointSchemas,
	typecastEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { TypecastSchema } from './schema';

export const typecastAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type TypecastPluginOptions = {
	authType?: 'api_key';
	key?: string;
	hooks?: TypecastPlugin<TypecastPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof typecastEndpoints>;
};

export type TypecastContext = CorsairPluginContext<
	typeof TypecastSchema,
	TypecastPluginOptions,
	undefined,
	typeof typecastAuthConfig
>;
export type TypecastBoundEndpoints = BindEndpoints<typeof typecastEndpoints>;

export type TypecastPlugin<T extends TypecastPluginOptions> = CorsairPlugin<
	'typecast',
	typeof TypecastSchema,
	typeof typecastEndpoints,
	{},
	T,
	'api_key',
	typeof typecastAuthConfig
>;

export { typecastEndpointSchemas };

export function typecast<const T extends TypecastPluginOptions>(
	incoming: TypecastPluginOptions & T = {} as TypecastPluginOptions & T,
): TypecastPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'typecast',
		authConfig: typecastAuthConfig,
		schema: TypecastSchema,
		options,
		hooks: options.hooks,
		endpoints: typecastEndpoints,
		webhooks: {},
		endpointMeta: typecastEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof typecastEndpoints
		>,
		endpointSchemas: typecastEndpointSchemas,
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
			ctx: KeyBuilderContext<TypecastPluginOptions, typeof typecastAuthConfig>,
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
				throw new AuthMissingError('typecast', 'api_key');
			return key;
		},
	};
}

export {
	typecastEndpointInputSchemas,
	typecastEndpointOutputSchemas,
} from './endpoints/types';
