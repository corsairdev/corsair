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
import { ExpoSchema } from './schema';
import {
	guardHooks,
	match,
	webhookContract,
	webhookSchemas,
	webhooks,
} from './webhooks';

export const expoAuthConfig = {
	api_key: { account: [] },
} as const satisfies PluginAuthConfig;

export type ExpoPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	webhookSecret?: string;
	webhookHooks?: ExpoPlugin<ExpoPluginOptions>['webhookHooks'];
	hooks?: ExpoPlugin<ExpoPluginOptions>['hooks'];

	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type ExpoContext = CorsairPluginContext<
	typeof ExpoSchema,
	ExpoPluginOptions,
	undefined,
	typeof expoAuthConfig
>;
export type ExpoBoundEndpoints = BindEndpoints<typeof endpoints>;
export type ExpoPlugin<T extends ExpoPluginOptions> = CorsairPlugin<
	'expo',
	typeof ExpoSchema,
	typeof endpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof expoAuthConfig
>;

export { endpointSchemas as expoEndpointSchemas };
export {
	expoEndpointInputSchemas,
	expoEndpointOutputSchemas,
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

export function expo<const T extends ExpoPluginOptions>(
	incoming: ExpoPluginOptions & T = {} as ExpoPluginOptions & T,
): ExpoPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'expo',
		authConfig: expoAuthConfig,
		schema: ExpoSchema,
		options,
		hooks: options.hooks,

		endpoints,
		webhookHooks: guardHooks(options.webhookHooks),
		webhooks,
		webhookSchemas,
		pluginWebhookMatcher: match,
		webhookContract,
		endpointMeta: endpointMeta satisfies RequiredPluginEndpointMeta<
			typeof endpoints
		>,
		endpointSchemas,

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
			ctx: KeyBuilderContext<ExpoPluginOptions, typeof expoAuthConfig>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source === 'webhook') {
				const secret =
					(await storedValue(() => ctx.keys?.get_webhook_signature?.())) ??
					(fallback ? options.webhookSecret?.trim() : undefined);
				if (!secret) throw new AuthMissingError('expo', 'webhook_signature');
				return secret;
			}
			if (source !== 'endpoint') return '';
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key?.trim() : undefined);
			if (!key || /[\r\n]/.test(key))
				throw new AuthMissingError('expo', 'api_key');
			return JSON.stringify({ key });
		},
	};
}
