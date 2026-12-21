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
import { HostingerSchema } from './schema';
import type { DeliveryHooks } from './webhooks';
import {
	match,
	protectHooks,
	webhookContract,
	webhookSchemas,
	webhooks,
} from './webhooks';

export const hostingerAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type HostingerPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Hostinger API key. A stored account key takes precedence. */
	key?: string;
	/** Fallback signing secret for the default tenant without an explicit account. */
	webhookSecret?: string;
	webhookHooks?: DeliveryHooks;
	hooks?: HostingerPlugin<HostingerPluginOptions>['hooks'];

	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type HostingerContext = CorsairPluginContext<
	typeof HostingerSchema,
	HostingerPluginOptions,
	undefined,
	typeof hostingerAuthConfig
>;
export type HostingerBoundEndpoints = BindEndpoints<typeof endpoints>;
export type HostingerPlugin<T extends HostingerPluginOptions> = CorsairPlugin<
	'hostinger',
	typeof HostingerSchema,
	typeof endpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof hostingerAuthConfig
>;

export { endpointSchemas as hostingerEndpointSchemas };
export {
	hostingerEndpointInputSchemas,
	hostingerEndpointOutputSchemas,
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

export function hostinger<const T extends HostingerPluginOptions>(
	incoming: HostingerPluginOptions & T = {} as HostingerPluginOptions & T,
): HostingerPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'hostinger',
		authConfig: hostingerAuthConfig,
		schema: HostingerSchema,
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
				HostingerPluginOptions,
				typeof hostingerAuthConfig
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
					throw new AuthMissingError('hostinger', 'webhook_signature');
				return secret;
			}
			if (source !== 'endpoint') return '';

			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key?.trim() : undefined);
			if (!key || /[^\x21-\x7e]/.test(key))
				throw new AuthMissingError('hostinger', 'api_key');
			return key;
		},
	};
}
