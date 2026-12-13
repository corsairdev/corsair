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
	meilisearchEndpointMeta,
	meilisearchEndpointSchemas,
	meilisearchEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { MeilisearchSchema } from './schema';

export const meilisearchAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type MeilisearchPluginOptions = {
	authType?: 'api_key';
	key?: string;
	hooks?: MeilisearchPlugin<MeilisearchPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof meilisearchEndpoints>;
};

export type MeilisearchContext = CorsairPluginContext<
	typeof MeilisearchSchema,
	MeilisearchPluginOptions,
	undefined,
	typeof meilisearchAuthConfig
>;
export type MeilisearchBoundEndpoints = BindEndpoints<
	typeof meilisearchEndpoints
>;

export type MeilisearchPlugin<T extends MeilisearchPluginOptions> =
	CorsairPlugin<
		'meilisearch',
		typeof MeilisearchSchema,
		typeof meilisearchEndpoints,
		{},
		T,
		'api_key',
		typeof meilisearchAuthConfig
	>;

export { meilisearchEndpointSchemas };

export function meilisearch<const T extends MeilisearchPluginOptions>(
	incoming: MeilisearchPluginOptions & T = {} as MeilisearchPluginOptions & T,
): MeilisearchPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'meilisearch',
		authConfig: meilisearchAuthConfig,
		schema: MeilisearchSchema,
		options,
		hooks: options.hooks,
		endpoints: meilisearchEndpoints,
		webhooks: {},
		endpointMeta: meilisearchEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof meilisearchEndpoints
		>,
		endpointSchemas: meilisearchEndpointSchemas,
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
				MeilisearchPluginOptions,
				typeof meilisearchAuthConfig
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
			if (!key || !/^[\x21-\x7e]+(?: [\x21-\x7e]+)*$/.test(key))
				throw new AuthMissingError('meilisearch', 'api_key');
			return key;
		},
	};
}

export {
	meilisearchEndpointInputSchemas,
	meilisearchEndpointOutputSchemas,
} from './endpoints/types';
