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
import { KarbonSchema } from './schema';
import type { SafeHooks } from './webhooks';
import {
	match,
	protectHooks,
	webhookContract,
	webhookSchemas,
	webhooks,
} from './webhooks';

export const karbonAuthConfig = {
	api_key: { account: ['access_key'] as const },
} as const satisfies PluginAuthConfig;

export type KarbonPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	accessKey?: string;
	webhookSecret?: string;
	hooks?: KarbonPlugin<KarbonPluginOptions>['hooks'];
	webhookHooks?: SafeHooks;
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type KarbonContext = CorsairPluginContext<
	typeof KarbonSchema,
	KarbonPluginOptions,
	undefined,
	typeof karbonAuthConfig
>;
export type KarbonBoundEndpoints = BindEndpoints<typeof endpoints>;
export type KarbonPlugin<T extends KarbonPluginOptions> = CorsairPlugin<
	'karbon',
	typeof KarbonSchema,
	typeof endpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof karbonAuthConfig
>;

export { endpointSchemas as karbonEndpointSchemas };
export {
	karbonEndpointInputSchemas,
	karbonEndpointOutputSchemas,
} from './endpoints/types';

async function storedValue(
	get: () => Promise<string | null | undefined> | undefined,
) {
	try {
		return (await get()) ?? undefined;
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message))
			return undefined;
		throw error;
	}
}

export function karbon<const T extends KarbonPluginOptions>(
	incoming: KarbonPluginOptions & T = {} as KarbonPluginOptions & T,
): KarbonPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'karbon',
		authConfig: karbonAuthConfig,
		schema: KarbonSchema,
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
			ctx: KeyBuilderContext<KarbonPluginOptions, typeof karbonAuthConfig>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source === 'webhook') {
				const secret =
					(await storedValue(() => ctx.keys?.get_webhook_signature?.())) ??
					(fallback ? options.webhookSecret?.trim() : undefined);
				if (!secret) throw new AuthMissingError('karbon', 'webhook_signature');
				return secret;
			}
			if (source !== 'endpoint') return '';
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key : undefined);
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('karbon', 'api_key');
			const accessKey =
				(await storedValue(() => ctx.keys?.get_access_key?.())) ??
				(fallback ? options.accessKey : undefined);
			if (!accessKey || /[^!-~]/.test(accessKey))
				throw new AuthMissingError('karbon', 'access_key');
			return JSON.stringify({ key, accessKey });
		},
	};
}
