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
import { endpointMeta, endpointSchemas, endpoints } from './endpoints';

import { errorHandlers } from './error-handlers';
import { LiveKitSchema } from './schema';
import {
	match,
	protectHooks,
	webhookContract,
	webhookSchemas,
	webhooks,
} from './webhooks';

export const livekitAuthConfig = {
	api_key: { account: ['api_id', 'base_url'] },
} as const satisfies PluginAuthConfig;

export type LiveKitPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	apiId?: string;
	baseUrl?: string;
	webhookSecret?: string;
	hooks?: LiveKitPlugin<LiveKitPluginOptions>['hooks'];
	webhookHooks?: LiveKitPlugin<LiveKitPluginOptions>['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type LiveKitContext = CorsairPluginContext<
	typeof LiveKitSchema,
	LiveKitPluginOptions,
	undefined,
	typeof livekitAuthConfig
>;
export type LiveKitBoundEndpoints = BindEndpoints<typeof endpoints>;
export type LiveKitPlugin<T extends LiveKitPluginOptions> = CorsairPlugin<
	'livekit',
	typeof LiveKitSchema,
	typeof endpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof livekitAuthConfig
>;

export { endpointSchemas as livekitEndpointSchemas };
export {
	livekitEndpointInputSchemas,
	livekitEndpointOutputSchemas,
} from './endpoints/types';

async function storedValue(
	get: () => Promise<string | null | undefined> | undefined,
) {
	try {
		return (await get())?.trim() || undefined;
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message))
			return undefined;
		throw error;
	}
}

export function livekit<const T extends LiveKitPluginOptions>(
	incoming: LiveKitPluginOptions & T = {} as LiveKitPluginOptions & T,
): LiveKitPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'livekit',
		authConfig: livekitAuthConfig,
		schema: LiveKitSchema,
		options,
		hooks: options.hooks,
		webhookHooks: protectHooks(options.webhookHooks),
		endpoints,
		webhooks,
		webhookSchemas,
		endpointMeta: endpointMeta satisfies RequiredPluginEndpointMeta<
			typeof endpoints
		>,
		endpointSchemas,
		pluginWebhookMatcher: match,
		webhookContract,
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
			ctx: KeyBuilderContext<LiveKitPluginOptions, typeof livekitAuthConfig>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source === 'webhook') {
				const secret =
					(await storedValue(() => ctx.keys?.get_webhook_signature?.())) ??
					(fallback ? options.webhookSecret?.trim() : undefined);
				if (!secret) throw new AuthMissingError('livekit', 'webhook_signature');
				return secret;
			}
			if (source !== 'endpoint') return '';
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key?.trim() : undefined);
			if (!key) throw new AuthMissingError('livekit', 'api_key');
			const apiId =
				(await storedValue(() => ctx.keys?.get_api_id?.())) ??
				(fallback ? options.apiId?.trim() : undefined);
			if (!apiId) throw new AuthMissingError('livekit', 'api_id');
			const baseUrl =
				(await storedValue(() => ctx.keys?.get_base_url?.())) ??
				(fallback ? options.baseUrl?.trim() : undefined);
			if (!baseUrl) throw new AuthMissingError('livekit', 'base_url');
			return JSON.stringify({ key, apiId, baseUrl });
		},
	};
}
