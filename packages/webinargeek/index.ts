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
import { WebinargeekSchema } from './schema';
import type { SafeHooks } from './webhooks';
import {
	match,
	protectHooks,
	webhookContract,
	webhookSchemas,
	webhooks,
} from './webhooks';

export const webinargeekAuthConfig = {
	api_key: { account: [] as const },
} as const satisfies PluginAuthConfig;

export type WebinargeekPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	hooks?: WebinargeekPlugin<WebinargeekPluginOptions>['hooks'];
	webhookSecret?: string;
	webhookHooks?: SafeHooks;
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type WebinargeekContext = CorsairPluginContext<
	typeof WebinargeekSchema,
	WebinargeekPluginOptions,
	undefined,
	typeof webinargeekAuthConfig
>;
export type WebinargeekBoundEndpoints = BindEndpoints<typeof endpoints>;
export type WebinargeekPlugin<T extends WebinargeekPluginOptions> =
	CorsairPlugin<
		'webinargeek',
		typeof WebinargeekSchema,
		typeof endpoints,
		typeof webhooks,
		T,
		'api_key',
		typeof webinargeekAuthConfig
	>;

export { endpointSchemas as webinargeekEndpointSchemas };
export {
	webinargeekEndpointInputSchemas,
	webinargeekEndpointOutputSchemas,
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

export function webinargeek<const T extends WebinargeekPluginOptions>(
	incoming: WebinargeekPluginOptions & T = {} as WebinargeekPluginOptions & T,
): WebinargeekPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'webinargeek',
		authConfig: webinargeekAuthConfig,
		schema: WebinargeekSchema,
		options,
		hooks: options.hooks,
		endpoints,
		webhookHooks: protectHooks(
			options.webhookHooks,
		) as WebinargeekPlugin<T>['webhookHooks'],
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
			ctx: KeyBuilderContext<
				WebinargeekPluginOptions,
				typeof webinargeekAuthConfig
			>,
			source,
		) => {
			// Options are for a single-tenant setup; a stored account always wins.
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source === 'webhook') {
				const secret =
					(await storedValue(() => ctx.keys?.get_webhook_signature?.())) ??
					(fallback ? options.webhookSecret?.trim() : undefined);
				if (!secret)
					throw new AuthMissingError('webinargeek', 'webhook_signature');
				return secret;
			}
			if (source !== 'endpoint') return '';
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key : undefined);
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('webinargeek', 'api_key');
			return JSON.stringify({ key });
		},
	};
}
