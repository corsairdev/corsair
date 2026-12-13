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
	bulkemailcheckerEndpointMeta,
	bulkemailcheckerEndpointSchemas,
	bulkemailcheckerEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { BulkEmailCheckerSchema } from './schema';

export const bulkemailcheckerAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type BulkEmailCheckerPluginOptions = {
	authType?: 'api_key';
	key?: string;
	hooks?: BulkEmailCheckerPlugin<BulkEmailCheckerPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof bulkemailcheckerEndpoints>;
};

export type BulkEmailCheckerContext = CorsairPluginContext<
	typeof BulkEmailCheckerSchema,
	BulkEmailCheckerPluginOptions,
	undefined,
	typeof bulkemailcheckerAuthConfig
>;
export type BulkEmailCheckerBoundEndpoints = BindEndpoints<
	typeof bulkemailcheckerEndpoints
>;

export type BulkEmailCheckerPlugin<T extends BulkEmailCheckerPluginOptions> =
	CorsairPlugin<
		'bulkemailchecker',
		typeof BulkEmailCheckerSchema,
		typeof bulkemailcheckerEndpoints,
		{},
		T,
		'api_key',
		typeof bulkemailcheckerAuthConfig
	>;

export { bulkemailcheckerEndpointSchemas };

export function bulkemailchecker<const T extends BulkEmailCheckerPluginOptions>(
	incoming: BulkEmailCheckerPluginOptions &
		T = {} as BulkEmailCheckerPluginOptions & T,
): BulkEmailCheckerPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'bulkemailchecker',
		authConfig: bulkemailcheckerAuthConfig,
		schema: BulkEmailCheckerSchema,
		options,
		hooks: options.hooks,
		endpoints: bulkemailcheckerEndpoints,
		webhooks: {},
		endpointMeta:
			bulkemailcheckerEndpointMeta satisfies RequiredPluginEndpointMeta<
				typeof bulkemailcheckerEndpoints
			>,
		endpointSchemas: bulkemailcheckerEndpointSchemas,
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
				BulkEmailCheckerPluginOptions,
				typeof bulkemailcheckerAuthConfig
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
				throw new AuthMissingError('bulkemailchecker', 'api_key');
			return key;
		},
	};
}

export {
	bulkemailcheckerEndpointInputSchemas,
	bulkemailcheckerEndpointOutputSchemas,
} from './endpoints/types';
