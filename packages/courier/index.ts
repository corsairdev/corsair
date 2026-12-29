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
import { CourierSchema } from './schema';
import {
	match,
	protectHooks,
	webhookContract,
	webhookSchemas,
	webhooks,
} from './webhooks';

export const courierAuthConfig = {
	api_key: { account: ['region'] },
} as const satisfies PluginAuthConfig;

export type CourierPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	region?: string;
	webhookSecret?: string;
	hooks?: CourierPlugin<CourierPluginOptions>['hooks'];
	webhookHooks?: CourierPlugin<CourierPluginOptions>['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type CourierContext = CorsairPluginContext<
	typeof CourierSchema,
	CourierPluginOptions,
	undefined,
	typeof courierAuthConfig
>;
export type CourierBoundEndpoints = BindEndpoints<typeof endpoints>;
export type CourierPlugin<T extends CourierPluginOptions> = CorsairPlugin<
	'courier',
	typeof CourierSchema,
	typeof endpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof courierAuthConfig
>;

export { endpointSchemas as courierEndpointSchemas };
export {
	courierEndpointInputSchemas,
	courierEndpointOutputSchemas,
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

export function courier<const T extends CourierPluginOptions>(
	incoming: CourierPluginOptions & T = {} as CourierPluginOptions & T,
): CourierPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'courier',
		authConfig: courierAuthConfig,
		schema: CourierSchema,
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
			ctx: KeyBuilderContext<CourierPluginOptions, typeof courierAuthConfig>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source === 'webhook') {
				const secret =
					(await storedValue(() => ctx.keys?.get_webhook_signature?.())) ??
					(fallback ? options.webhookSecret?.trim() : undefined);
				if (!secret) throw new AuthMissingError('courier', 'webhook_signature');
				return secret;
			}
			if (source !== 'endpoint') return '';
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key?.trim() : undefined);
			if (!key) throw new AuthMissingError('courier', 'api_key');
			const region =
				(await storedValue(() => ctx.keys?.get_region?.())) ??
				(fallback ? options.region?.trim() : undefined);
			return JSON.stringify({ key, region });
		},
	};
}
