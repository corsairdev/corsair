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
import { FlagsmithSchema } from './schema';
import type { SafeHooks } from './webhooks';
import {
	match,
	protectHooks,
	webhookContract,
	webhookSchemas,
	webhooks,
} from './webhooks';

export const flagsmithAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type FlagsmithPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Flagsmith API key. A stored account key takes precedence. */
	key?: string;
	/** Fallback signing secret for the default tenant without an explicit account. */
	webhookSecret?: string;
	hooks?: FlagsmithPlugin<FlagsmithPluginOptions>['hooks'];
	webhookHooks?: SafeHooks;
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type FlagsmithContext = CorsairPluginContext<
	typeof FlagsmithSchema,
	FlagsmithPluginOptions,
	undefined,
	typeof flagsmithAuthConfig
>;
export type FlagsmithBoundEndpoints = BindEndpoints<typeof endpoints>;
export type FlagsmithPlugin<T extends FlagsmithPluginOptions> = CorsairPlugin<
	'flagsmith',
	typeof FlagsmithSchema,
	typeof endpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof flagsmithAuthConfig
>;

export { endpointSchemas as flagsmithEndpointSchemas };
export {
	flagsmithEndpointInputSchemas,
	flagsmithEndpointOutputSchemas,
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

export function flagsmith<const T extends FlagsmithPluginOptions>(
	incoming: FlagsmithPluginOptions & T = {} as FlagsmithPluginOptions & T,
): FlagsmithPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'flagsmith',
		authConfig: flagsmithAuthConfig,
		schema: FlagsmithSchema,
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
				FlagsmithPluginOptions,
				typeof flagsmithAuthConfig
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
					throw new AuthMissingError('flagsmith', 'webhook_signature');
				return secret;
			}
			if (source !== 'endpoint') return '';
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key?.trim() : undefined);
			if (!key) throw new AuthMissingError('flagsmith', 'api_key');
			return key;
		},
	};
}
