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
	slazzerEndpointMeta,
	slazzerEndpointSchemas,
	slazzerEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { SlazzerSchema } from './schema';

export const slazzerAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type SlazzerPluginOptions = {
	authType?: 'api_key';
	key?: string;
	hooks?: SlazzerPlugin<SlazzerPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof slazzerEndpoints>;
};

export type SlazzerContext = CorsairPluginContext<
	typeof SlazzerSchema,
	SlazzerPluginOptions,
	undefined,
	typeof slazzerAuthConfig
>;
export type SlazzerBoundEndpoints = BindEndpoints<typeof slazzerEndpoints>;

export type SlazzerPlugin<T extends SlazzerPluginOptions> = CorsairPlugin<
	'slazzer',
	typeof SlazzerSchema,
	typeof slazzerEndpoints,
	{},
	T,
	'api_key',
	typeof slazzerAuthConfig
>;

export { slazzerEndpointSchemas };

export function slazzer<const T extends SlazzerPluginOptions>(
	incoming: SlazzerPluginOptions & T = {} as SlazzerPluginOptions & T,
): SlazzerPlugin<T> {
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
		id: 'slazzer',
		authConfig: slazzerAuthConfig,
		schema: SlazzerSchema,
		options,
		hooks: options.hooks,
		endpoints: slazzerEndpoints,
		webhooks: {},
		endpointMeta: slazzerEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof slazzerEndpoints
		>,
		endpointSchemas: slazzerEndpointSchemas,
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
			ctx: KeyBuilderContext<SlazzerPluginOptions, typeof slazzerAuthConfig>,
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
				throw new AuthMissingError('slazzer', 'api_key');
			return key;
		},
	};
}

export {
	slazzerEndpointInputSchemas,
	slazzerEndpointOutputSchemas,
} from './endpoints/types';
