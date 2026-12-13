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
	landbotEndpointMeta,
	landbotEndpointSchemas,
	landbotEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { LandbotSchema } from './schema';
import { matchTenant, webhookSchemas, webhooks } from './webhooks';

export const landbotAuthConfig = {
	api_key: { account: ['webhook_id', 'webhook_secret'] },
} as const satisfies PluginAuthConfig;

export type LandbotPluginOptions = {
	authType?: 'api_key';
	key?: string;
	webhookHooks?: LandbotPlugin<LandbotPluginOptions>['webhookHooks'];
	hooks?: LandbotPlugin<LandbotPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof landbotEndpoints>;
};

export type LandbotContext = CorsairPluginContext<
	typeof LandbotSchema,
	LandbotPluginOptions,
	undefined,
	typeof landbotAuthConfig
>;
export type LandbotBoundEndpoints = BindEndpoints<typeof landbotEndpoints>;

export type LandbotPlugin<T extends LandbotPluginOptions> = CorsairPlugin<
	'landbot',
	typeof LandbotSchema,
	typeof landbotEndpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof landbotAuthConfig
>;

export { landbotEndpointSchemas };

export function landbot<const T extends LandbotPluginOptions>(
	incoming: LandbotPluginOptions & T = {} as LandbotPluginOptions & T,
): LandbotPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'landbot',
		authConfig: landbotAuthConfig,
		schema: LandbotSchema,
		options,
		hooks: options.hooks,
		endpoints: landbotEndpoints,
		webhooks,
		webhookSchemas,
		webhookHooks: options.webhookHooks,
		endpointMeta: landbotEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof landbotEndpoints
		>,
		endpointSchemas: landbotEndpointSchemas,
		pluginWebhookMatcher: webhooks.events.received.match,
		pluginTenantWebhookMatcher: matchTenant,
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
			ctx: KeyBuilderContext<LandbotPluginOptions, typeof landbotAuthConfig>,
			source,
		) => {
			const local =
				ctx.tenantId === 'default' &&
				'hasExplicitAccount' in ctx &&
				ctx.hasExplicitAccount === false;
			if (source === 'webhook')
				return (
					(await storedValue(() => ctx.keys?.get_webhook_secret?.())) ?? ''
				);
			const saved = await storedValue(() => ctx.keys?.get_api_key?.());
			const allowOption =
				!saved &&
				local &&
				!(await storedValue(() => ctx.keys?.get_webhook_id?.())) &&
				!(await storedValue(() => ctx.keys?.get_webhook_secret?.()));
			const key = saved || (allowOption ? options.key : undefined);
			if (!key || !key.trim() || /[\r\n\x00]/.test(key))
				throw new AuthMissingError('landbot', 'api_key');
			return key;
		},
	};
}

export {
	landbotEndpointInputSchemas,
	landbotEndpointOutputSchemas,
} from './endpoints/types';
