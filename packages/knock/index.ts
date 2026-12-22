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
import { KnockSchema } from './schema';
import {
	match,
	protectHooks,
	webhookContract,
	webhookSchemas,
	webhooks,
} from './webhooks';

export const knockAuthConfig = {
	api_key: { account: ['region'] },
} as const satisfies PluginAuthConfig;

export type KnockPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	region?: string;
	webhookSecret?: string;
	hooks?: KnockPlugin<KnockPluginOptions>['hooks'];
	webhookHooks?: KnockPlugin<KnockPluginOptions>['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type KnockContext = CorsairPluginContext<
	typeof KnockSchema,
	KnockPluginOptions,
	undefined,
	typeof knockAuthConfig
>;
export type KnockBoundEndpoints = BindEndpoints<typeof endpoints>;
export type KnockPlugin<T extends KnockPluginOptions> = CorsairPlugin<
	'knock',
	typeof KnockSchema,
	typeof endpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof knockAuthConfig
>;

export { endpointSchemas as knockEndpointSchemas };
export {
	knockEndpointInputSchemas,
	knockEndpointOutputSchemas,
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

export function knock<const T extends KnockPluginOptions>(
	incoming: KnockPluginOptions & T = {} as KnockPluginOptions & T,
): KnockPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'knock',
		authConfig: knockAuthConfig,
		schema: KnockSchema,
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
			ctx: KeyBuilderContext<KnockPluginOptions, typeof knockAuthConfig>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source === 'webhook') {
				const secret =
					(await storedValue(() => ctx.keys?.get_webhook_signature?.())) ??
					(fallback ? options.webhookSecret?.trim() : undefined);
				if (!secret) throw new AuthMissingError('knock', 'webhook_signature');
				return secret;
			}
			if (source !== 'endpoint') return '';
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key?.trim() : undefined);
			if (!key) throw new AuthMissingError('knock', 'api_key');
			const region =
				(await storedValue(() => ctx.keys?.get_region?.())) ??
				(fallback ? options.region?.trim() : undefined);
			return JSON.stringify({ key, region });
		},
	};
}
