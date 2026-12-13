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
	ilertEndpointMeta,
	ilertEndpointSchemas,
	ilertEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { IlertSchema } from './schema';
import { matchTenant, webhookSchemas, webhooks } from './webhooks';

export const ilertAuthConfig = {
	api_key: { account: ['webhook_id', 'webhook_secret'] },
} as const satisfies PluginAuthConfig;

export type IlertPluginOptions = {
	authType?: 'api_key';
	key?: string;
	webhookHooks?: IlertPlugin<IlertPluginOptions>['webhookHooks'];
	hooks?: IlertPlugin<IlertPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof ilertEndpoints>;
};

export type IlertContext = CorsairPluginContext<
	typeof IlertSchema,
	IlertPluginOptions,
	undefined,
	typeof ilertAuthConfig
>;
export type IlertBoundEndpoints = BindEndpoints<typeof ilertEndpoints>;

export type IlertPlugin<T extends IlertPluginOptions> = CorsairPlugin<
	'ilert',
	typeof IlertSchema,
	typeof ilertEndpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof ilertAuthConfig
>;

export { ilertEndpointSchemas };

export function ilert<const T extends IlertPluginOptions>(
	incoming: IlertPluginOptions & T = {} as IlertPluginOptions & T,
): IlertPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'ilert',
		authConfig: ilertAuthConfig,
		schema: IlertSchema,
		options,
		hooks: options.hooks,
		endpoints: ilertEndpoints,
		webhooks,
		webhookSchemas,
		webhookHooks: options.webhookHooks,
		endpointMeta: ilertEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof ilertEndpoints
		>,
		endpointSchemas: ilertEndpointSchemas,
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
			ctx: KeyBuilderContext<IlertPluginOptions, typeof ilertAuthConfig>,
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
			if (!key || !/^[!-~]+$/.test(key))
				throw new AuthMissingError('ilert', 'api_key');
			return key;
		},
	};
}

export {
	ilertEndpointInputSchemas,
	ilertEndpointOutputSchemas,
} from './endpoints/types';
