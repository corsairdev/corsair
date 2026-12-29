import type {
	BindEndpoints,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	KeyBuilderContext,
	PickAuth,
	PluginAuthConfig,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
} from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import {
	llamacloudEndpointMeta,
	llamacloudEndpointSchemas,
	llamacloudEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { LlamaCloudSchema } from './schema';
import {
	pluginWebhookMatcher,
	protectHooks,
	webhookContract,
	webhookSchemas,
	webhooks,
} from './webhooks';

export const llamacloudAuthConfig = {
	api_key: { account: ['region'] },
} as const satisfies PluginAuthConfig;

export type LlamaCloudPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	region?: 'us' | 'eu';
	webhookSecret?: string;
	hooks?: LlamaCloudPlugin<LlamaCloudPluginOptions>['hooks'];
	webhookHooks?: LlamaCloudPlugin<LlamaCloudPluginOptions>['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof llamacloudEndpoints>;
};

export type LlamaCloudContext = CorsairPluginContext<
	typeof LlamaCloudSchema,
	LlamaCloudPluginOptions,
	undefined,
	typeof llamacloudAuthConfig
>;
export type LlamaCloudBoundEndpoints = BindEndpoints<
	typeof llamacloudEndpoints
>;

export type LlamaCloudPlugin<T extends LlamaCloudPluginOptions> = CorsairPlugin<
	'llamacloud',
	typeof LlamaCloudSchema,
	typeof llamacloudEndpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof llamacloudAuthConfig
>;

export { llamacloudEndpointSchemas };

export function llamacloud<const T extends LlamaCloudPluginOptions>(
	incoming: LlamaCloudPluginOptions & T = {} as LlamaCloudPluginOptions & T,
): LlamaCloudPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'llamacloud',
		authConfig: llamacloudAuthConfig,
		schema: LlamaCloudSchema,
		options,
		hooks: options.hooks,
		webhookHooks: protectHooks(options.webhookHooks),
		endpoints: llamacloudEndpoints,
		webhooks,
		webhookSchemas,
		webhookContract,
		endpointMeta: llamacloudEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof llamacloudEndpoints
		>,
		endpointSchemas: llamacloudEndpointSchemas,
		pluginWebhookMatcher,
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
				LlamaCloudPluginOptions,
				typeof llamacloudAuthConfig
			>,
			source,
		) => {
			const stored = async (
				get: () => Promise<string | null | undefined> | undefined,
			) => {
				try {
					return await get();
				} catch (error) {
					if (!(error instanceof Error && /no dek found/i.test(error.message)))
						throw error;
					return undefined;
				}
			};
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;

			if (source === 'webhook')
				return (
					(await stored(() => ctx.keys?.get_webhook_signature?.())) ??
					(fallback ? options.webhookSecret : undefined) ??
					''
				);

			const value =
				(await stored(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key : undefined);
			if (!value?.trim() || /[\r\n]/.test(value))
				throw new AuthMissingError('llamacloud', 'api_key');
			const key = value.trim();
			const region =
				(await stored(() => ctx.keys?.get_region?.())) ??
				(fallback ? options.region : undefined);
			if (region && !['us', 'eu'].includes(region))
				throw new AuthMissingError('llamacloud', 'api_key');
			return JSON.stringify({ key, region });
		},
	};
}
export {
	llamacloudEndpointInputSchemas,
	llamacloudEndpointOutputSchemas,
} from './endpoints/types';
