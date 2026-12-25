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
import { ZeffySchema } from './schema';
import type { SafeHooks } from './webhooks';
import {
	match,
	protectHooks,
	webhookContract,
	webhookSchemas,
	webhooks,
} from './webhooks';

export const zeffyAuthConfig = {
	api_key: { account: [] as const },
} as const satisfies PluginAuthConfig;

export type ZeffyPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;

	webhookSecret?: string;
	hooks?: ZeffyPlugin<ZeffyPluginOptions>['hooks'];
	webhookHooks?: SafeHooks;
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type ZeffyContext = CorsairPluginContext<
	typeof ZeffySchema,
	ZeffyPluginOptions,
	undefined,
	typeof zeffyAuthConfig
>;
export type ZeffyBoundEndpoints = BindEndpoints<typeof endpoints>;
export type ZeffyPlugin<T extends ZeffyPluginOptions> = CorsairPlugin<
	'zeffy',
	typeof ZeffySchema,
	typeof endpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof zeffyAuthConfig
>;

export { endpointSchemas as zeffyEndpointSchemas };
export {
	zeffyEndpointInputSchemas,
	zeffyEndpointOutputSchemas,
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

export function zeffy<const T extends ZeffyPluginOptions>(
	incoming: ZeffyPluginOptions & T = {} as ZeffyPluginOptions & T,
): ZeffyPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'zeffy',
		authConfig: zeffyAuthConfig,
		schema: ZeffySchema,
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
			ctx: KeyBuilderContext<ZeffyPluginOptions, typeof zeffyAuthConfig>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source === 'webhook') {
				const secret =
					(await storedValue(() => ctx.keys?.get_webhook_signature?.())) ??
					(fallback ? options.webhookSecret?.trim() : undefined);
				if (!secret) throw new AuthMissingError('zeffy', 'webhook_signature');
				return secret;
			}
			if (source !== 'endpoint') return '';
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key : undefined);
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('zeffy', 'api_key');
			return JSON.stringify({ key });
		},
	};
}
