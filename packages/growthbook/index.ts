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
	growthbookEndpointMeta,
	growthbookEndpointSchemas,
	growthbookEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { GrowthBookSchema } from './schema';

export const growthbookAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type GrowthBookPluginOptions = {
	authType?: 'api_key';
	key?: string;
	hooks?: GrowthBookPlugin<GrowthBookPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof growthbookEndpoints>;
};

export type GrowthBookContext = CorsairPluginContext<
	typeof GrowthBookSchema,
	GrowthBookPluginOptions,
	undefined,
	typeof growthbookAuthConfig
>;
export type GrowthBookBoundEndpoints = BindEndpoints<
	typeof growthbookEndpoints
>;

export type GrowthBookPlugin<T extends GrowthBookPluginOptions> = CorsairPlugin<
	'growthbook',
	typeof GrowthBookSchema,
	typeof growthbookEndpoints,
	{},
	T,
	'api_key',
	typeof growthbookAuthConfig
>;

export { growthbookEndpointSchemas };

export function growthbook<const T extends GrowthBookPluginOptions>(
	incoming: GrowthBookPluginOptions & T = {} as GrowthBookPluginOptions & T,
): GrowthBookPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'growthbook',
		authConfig: growthbookAuthConfig,
		schema: GrowthBookSchema,
		options,
		hooks: options.hooks,
		endpoints: growthbookEndpoints,
		webhooks: {},
		endpointMeta: growthbookEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof growthbookEndpoints
		>,
		endpointSchemas: growthbookEndpointSchemas,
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
				GrowthBookPluginOptions,
				typeof growthbookAuthConfig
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
				throw new AuthMissingError('growthbook', 'api_key');
			return key;
		},
	};
}

export {
	growthbookEndpointInputSchemas,
	growthbookEndpointOutputSchemas,
} from './endpoints/types';
