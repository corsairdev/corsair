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
	statuspalEndpointMeta,
	statuspalEndpointSchemas,
	statuspalEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { StatusPalSchema } from './schema';
import { matchTenant, webhookSchemas, webhooks } from './webhooks';

export const statuspalAuthConfig = {
	api_key: { account: ['webhook_id', 'webhook_secret'] },
} as const satisfies PluginAuthConfig;

export type StatusPalPluginOptions = {
	authType?: 'api_key';
	key?: string;
	webhookHooks?: StatusPalPlugin<StatusPalPluginOptions>['webhookHooks'];
	hooks?: StatusPalPlugin<StatusPalPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof statuspalEndpoints>;
};

export type StatusPalContext = CorsairPluginContext<
	typeof StatusPalSchema,
	StatusPalPluginOptions,
	undefined,
	typeof statuspalAuthConfig
>;
export type StatusPalBoundEndpoints = BindEndpoints<typeof statuspalEndpoints>;

export type StatusPalPlugin<T extends StatusPalPluginOptions> = CorsairPlugin<
	'statuspal',
	typeof StatusPalSchema,
	typeof statuspalEndpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof statuspalAuthConfig
>;

export { statuspalEndpointSchemas };

export function statuspal<const T extends StatusPalPluginOptions>(
	incoming: StatusPalPluginOptions & T = {} as StatusPalPluginOptions & T,
): StatusPalPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'statuspal',
		authConfig: statuspalAuthConfig,
		schema: StatusPalSchema,
		options,
		hooks: options.hooks,
		endpoints: statuspalEndpoints,
		webhooks,
		webhookSchemas,
		webhookHooks: options.webhookHooks,
		endpointMeta: statuspalEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof statuspalEndpoints
		>,
		endpointSchemas: statuspalEndpointSchemas,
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
			ctx: KeyBuilderContext<
				StatusPalPluginOptions,
				typeof statuspalAuthConfig
			>,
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
			if (!key || !/^[!-~]+(?: [!-~]+)*$/.test(key))
				throw new AuthMissingError('statuspal', 'api_key');
			return key;
		},
	};
}

export {
	statuspalEndpointInputSchemas,
	statuspalEndpointOutputSchemas,
} from './endpoints/types';
