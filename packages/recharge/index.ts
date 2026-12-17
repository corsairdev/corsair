import type {
	BindEndpoints,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	KeyBuilderContext,
	PluginAuthConfig,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
} from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import { storedValue } from './client';
import {
	rechargeEndpointMeta,
	rechargeEndpointSchemas,
	rechargeEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { RechargeSchema } from './schema';
import { match, webhookSchemas, webhooks } from './webhooks';

export const rechargeAuthConfig = {
	api_key: { account: ['webhook_signing_secret'] as const },
} as const satisfies PluginAuthConfig;

export type RechargePluginOptions = {
	authType?: 'api_key';
	key?: string;
	hooks?: RechargePlugin<RechargePluginOptions>['hooks'];
	webhookHooks?: RechargePlugin<RechargePluginOptions>['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof rechargeEndpoints>;
};

export type RechargeContext = CorsairPluginContext<
	typeof RechargeSchema,
	RechargePluginOptions,
	undefined,
	typeof rechargeAuthConfig
>;
export type RechargeBoundEndpoints = BindEndpoints<typeof rechargeEndpoints>;

export type RechargePlugin<T extends RechargePluginOptions> = CorsairPlugin<
	'recharge',
	typeof RechargeSchema,
	typeof rechargeEndpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof rechargeAuthConfig
>;

export { rechargeEndpointSchemas };

export function recharge<const T extends RechargePluginOptions>(
	incoming: RechargePluginOptions & T = {} as RechargePluginOptions & T,
): RechargePlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'recharge',
		authConfig: rechargeAuthConfig,
		schema: RechargeSchema,
		options,
		hooks: options.hooks,
		webhookHooks: options.webhookHooks,
		endpoints: rechargeEndpoints,
		webhooks,
		webhookSchemas,
		endpointMeta: rechargeEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof rechargeEndpoints
		>,
		endpointSchemas: rechargeEndpointSchemas,
		pluginWebhookMatcher: match,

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
			ctx: KeyBuilderContext<RechargePluginOptions, typeof rechargeAuthConfig>,
			source,
		) => {
			if (source === 'webhook') {
				return (
					(await storedValue(() => ctx.keys?.get_webhook_signing_secret?.())) ??
					''
				);
			}
			if (source !== 'endpoint') return '';
			const saved = await storedValue(() => ctx.keys?.get_api_key?.());

			const fallback =
				ctx.tenantId === 'default' &&
				'hasExplicitAccount' in ctx &&
				ctx.hasExplicitAccount === false &&
				!saved;
			const key = fallback ? options.key : saved;
			if (!key) throw new AuthMissingError('recharge', 'api_key');
			return key;
		},
	};
}

export {
	rechargeEndpointInputSchemas,
	rechargeEndpointOutputSchemas,
} from './endpoints/types';
