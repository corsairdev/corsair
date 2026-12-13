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
	mediastackEndpointMeta,
	mediastackEndpointSchemas,
	mediastackEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { MediastackSchema } from './schema';

export const mediastackAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type MediastackPluginOptions = {
	authType?: 'api_key';
	key?: string;
	hooks?: MediastackPlugin<MediastackPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof mediastackEndpoints>;
};

export type MediastackContext = CorsairPluginContext<
	typeof MediastackSchema,
	MediastackPluginOptions,
	undefined,
	typeof mediastackAuthConfig
>;
export type MediastackBoundEndpoints = BindEndpoints<
	typeof mediastackEndpoints
>;

export type MediastackPlugin<T extends MediastackPluginOptions> = CorsairPlugin<
	'mediastack',
	typeof MediastackSchema,
	typeof mediastackEndpoints,
	{},
	T,
	'api_key',
	typeof mediastackAuthConfig
>;

export { mediastackEndpointSchemas };

export function mediastack<const T extends MediastackPluginOptions>(
	incoming: MediastackPluginOptions & T = {} as MediastackPluginOptions & T,
): MediastackPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'mediastack',
		authConfig: mediastackAuthConfig,
		schema: MediastackSchema,
		options,
		hooks: options.hooks,
		endpoints: mediastackEndpoints,
		webhooks: {},
		endpointMeta: mediastackEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof mediastackEndpoints
		>,
		endpointSchemas: mediastackEndpointSchemas,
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
				MediastackPluginOptions,
				typeof mediastackAuthConfig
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
				throw new AuthMissingError('mediastack', 'api_key');
			return key;
		},
	};
}

export {
	mediastackEndpointInputSchemas,
	mediastackEndpointOutputSchemas,
} from './endpoints/types';
