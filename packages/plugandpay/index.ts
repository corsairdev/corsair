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
import { PlugAndPaySchema } from './schema';
import type { SafeHooks } from './webhooks';
import {
	match,
	protectHooks,
	webhookContract,
	webhookSchemas,
	webhooks,
} from './webhooks';

export const plugandpayAuthConfig = {
	api_key: { account: [] as const },
} as const satisfies PluginAuthConfig;

export type PlugAndPayPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	hooks?: PlugAndPayPlugin<PlugAndPayPluginOptions>['hooks'];
	/** The webhook key. */
	webhookSecret?: string;
	webhookHooks?: SafeHooks;
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type PlugAndPayContext = CorsairPluginContext<
	typeof PlugAndPaySchema,
	PlugAndPayPluginOptions,
	undefined,
	typeof plugandpayAuthConfig
>;
export type PlugAndPayBoundEndpoints = BindEndpoints<typeof endpoints>;
export type PlugAndPayPlugin<T extends PlugAndPayPluginOptions> = CorsairPlugin<
	'plugandpay',
	typeof PlugAndPaySchema,
	typeof endpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof plugandpayAuthConfig
>;

export { endpointSchemas as plugandpayEndpointSchemas };
export {
	plugandpayEndpointInputSchemas,
	plugandpayEndpointOutputSchemas,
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

export function plugandpay<const T extends PlugAndPayPluginOptions>(
	incoming: PlugAndPayPluginOptions & T = {} as PlugAndPayPluginOptions & T,
): PlugAndPayPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'plugandpay',
		authConfig: plugandpayAuthConfig,
		schema: PlugAndPaySchema,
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
			ctx: KeyBuilderContext<
				PlugAndPayPluginOptions,
				typeof plugandpayAuthConfig
			>,
			source,
		) => {
			// Values from the options belong to the default account only.
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source === 'webhook') {
				const secret =
					(await stored(() => ctx.keys?.get_webhook_signature?.())) ??
					(fallback ? options.webhookSecret?.trim() : undefined);
				if (!secret)
					throw new AuthMissingError('plugandpay', 'webhook_signature');
				return secret;
			}
			if (source !== 'endpoint') return '';
			const key =
				(await stored(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key : undefined);
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('plugandpay', 'api_key');
			return key;
		},
	};
}
