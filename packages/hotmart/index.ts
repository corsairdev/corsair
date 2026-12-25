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
import { HotmartSchema } from './schema';
import type { SafeHooks } from './webhooks';
import {
	match,
	protectHooks,
	webhookContract,
	webhookSchemas,
	webhooks,
} from './webhooks';

export const hotmartAuthConfig = {
	api_key: { account: ['client_id', 'environment'] as const },
} as const satisfies PluginAuthConfig;

export type HotmartPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Client Secret of the Hotmart credential. */
	key?: string;
	clientId?: string;
	/** `sandbox` for a Sandbox credential. Default: `production`. */
	environment?: 'production' | 'sandbox';
	hooks?: HotmartPlugin<HotmartPluginOptions>['hooks'];
	/** The hottok from the Webhook tool. */
	webhookSecret?: string;
	webhookHooks?: SafeHooks;
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type HotmartContext = CorsairPluginContext<
	typeof HotmartSchema,
	HotmartPluginOptions,
	undefined,
	typeof hotmartAuthConfig
>;
export type HotmartBoundEndpoints = BindEndpoints<typeof endpoints>;
export type HotmartPlugin<T extends HotmartPluginOptions> = CorsairPlugin<
	'hotmart',
	typeof HotmartSchema,
	typeof endpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof hotmartAuthConfig
>;

export { endpointSchemas as hotmartEndpointSchemas };
export {
	hotmartEndpointInputSchemas,
	hotmartEndpointOutputSchemas,
} from './endpoints/types';

async function stored(
	get: () => Promise<string | null | undefined> | undefined,
) {
	try {
		return (await get()) ?? undefined;
	} catch (error) {
		// An account that has never saved a key has no encryption key yet.
		if (error instanceof Error && /no dek found/i.test(error.message))
			return undefined;
		throw error;
	}
}

export function hotmart<const T extends HotmartPluginOptions>(
	incoming: HotmartPluginOptions & T = {} as HotmartPluginOptions & T,
): HotmartPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'hotmart',
		authConfig: hotmartAuthConfig,
		schema: HotmartSchema,
		options,
		hooks: options.hooks,
		endpoints,
		webhooks,
		webhookHooks: protectHooks(options.webhookHooks),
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
			ctx: KeyBuilderContext<HotmartPluginOptions, typeof hotmartAuthConfig>,
			source,
		) => {
			// Values from the options belong to the default account only.
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source === 'webhook') {
				const secret =
					(await stored(() => ctx.keys?.get_webhook_signature?.())) ??
					(fallback ? options.webhookSecret?.trim() : undefined);
				if (!secret) throw new AuthMissingError('hotmart', 'webhook_signature');
				return secret;
			}
			if (source !== 'endpoint') return '';
			const secret =
				(await stored(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key : undefined);
			if (!secret || /[^!-~]/.test(secret))
				throw new AuthMissingError('hotmart', 'api_key');
			const clientId =
				(await stored(() => ctx.keys?.get_client_id?.())) ??
				(fallback ? options.clientId : undefined);
			if (!clientId || /[^!-~]/.test(clientId))
				throw new AuthMissingError('hotmart', 'client_id');
			const environment = (
				(await stored(() => ctx.keys?.get_environment?.())) ??
				(fallback ? options.environment : undefined) ??
				'production'
			)
				.trim()
				.toLowerCase();
			if (environment !== 'production' && environment !== 'sandbox')
				throw new Error(
					'Set the Hotmart environment to production or sandbox.',
				);
			return JSON.stringify({ clientId, secret, environment });
		},
	};
}
