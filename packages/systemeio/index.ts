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
import { SystemeioSchema } from './schema';
import type { SafeHooks } from './webhooks';
import {
	match,
	protectHooks,
	webhookContract,
	webhookSchemas,
	webhooks,
} from './webhooks';

export const systemeioAuthConfig = {
	api_key: { account: [] as const },
} as const satisfies PluginAuthConfig;

export type SystemeioPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;

	webhookSecret?: string;
	hooks?: SystemeioPlugin<SystemeioPluginOptions>['hooks'];
	webhookHooks?: SafeHooks;
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type SystemeioContext = CorsairPluginContext<
	typeof SystemeioSchema,
	SystemeioPluginOptions,
	undefined,
	typeof systemeioAuthConfig
>;
export type SystemeioBoundEndpoints = BindEndpoints<typeof endpoints>;
export type SystemeioPlugin<T extends SystemeioPluginOptions> = CorsairPlugin<
	'systemeio',
	typeof SystemeioSchema,
	typeof endpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof systemeioAuthConfig
>;

export { endpointSchemas as systemeioEndpointSchemas };
export {
	systemeioEndpointInputSchemas,
	systemeioEndpointOutputSchemas,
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

export function systemeio<const T extends SystemeioPluginOptions>(
	incoming: SystemeioPluginOptions & T = {} as SystemeioPluginOptions & T,
): SystemeioPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'systemeio',
		authConfig: systemeioAuthConfig,
		schema: SystemeioSchema,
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
			ctx: KeyBuilderContext<
				SystemeioPluginOptions,
				typeof systemeioAuthConfig
			>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source === 'webhook') {
				const secret =
					(await storedValue(() => ctx.keys?.get_webhook_signature?.())) ??
					(fallback ? options.webhookSecret?.trim() : undefined);
				if (!secret)
					throw new AuthMissingError('systemeio', 'webhook_signature');
				return secret;
			}
			if (source !== 'endpoint') return '';
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key : undefined);
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('systemeio', 'api_key');
			return JSON.stringify({ key });
		},
	};
}
