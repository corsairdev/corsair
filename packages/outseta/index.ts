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
import { OutsetaSchema } from './schema';
import type { SafeHooks } from './webhooks';
import {
	match,
	protectHooks,
	webhookContract,
	webhookSchemas,
	webhooks,
} from './webhooks';

export const outsetaAuthConfig = {
	api_key: { account: ['api_secret', 'subdomain'] as const },
} as const satisfies PluginAuthConfig;

export type OutsetaPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	apiSecret?: string;
	subdomain?: string;
	webhookSecret?: string;
	hooks?: OutsetaPlugin<OutsetaPluginOptions>['hooks'];
	webhookHooks?: SafeHooks;
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type OutsetaContext = CorsairPluginContext<
	typeof OutsetaSchema,
	OutsetaPluginOptions,
	undefined,
	typeof outsetaAuthConfig
>;
export type OutsetaBoundEndpoints = BindEndpoints<typeof endpoints>;
export type OutsetaPlugin<T extends OutsetaPluginOptions> = CorsairPlugin<
	'outseta',
	typeof OutsetaSchema,
	typeof endpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof outsetaAuthConfig
>;

export { endpointSchemas as outsetaEndpointSchemas };
export {
	outsetaEndpointInputSchemas,
	outsetaEndpointOutputSchemas,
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

export function outseta<const T extends OutsetaPluginOptions>(
	incoming: OutsetaPluginOptions & T = {} as OutsetaPluginOptions & T,
): OutsetaPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'outseta',
		authConfig: outsetaAuthConfig,
		schema: OutsetaSchema,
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
			ctx: KeyBuilderContext<OutsetaPluginOptions, typeof outsetaAuthConfig>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source === 'webhook') {
				const secret =
					(await storedValue(() => ctx.keys?.get_webhook_signature?.())) ??
					(fallback ? options.webhookSecret?.trim() : undefined);
				if (!secret) throw new AuthMissingError('outseta', 'webhook_signature');
				return secret;
			}
			if (source !== 'endpoint') return '';
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key : undefined);
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('outseta', 'api_key');
			const apiSecret =
				(await storedValue(() => ctx.keys?.get_api_secret?.())) ??
				(fallback ? options.apiSecret : undefined);
			if (!apiSecret || /[^!-~]/.test(apiSecret))
				throw new AuthMissingError('outseta', 'api_secret');
			const subdomain =
				(await storedValue(() => ctx.keys?.get_subdomain?.())) ??
				(fallback ? options.subdomain : undefined);
			if (!subdomain || /[^!-~]/.test(subdomain))
				throw new AuthMissingError('outseta', 'subdomain');
			return JSON.stringify({ key, apiSecret, subdomain });
		},
	};
}
