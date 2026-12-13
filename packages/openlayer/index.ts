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
	openlayerEndpointMeta,
	openlayerEndpointSchemas,
	openlayerEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { OpenlayerSchema } from './schema';
import { matchTenant, webhookSchemas, webhooks } from './webhooks';

export const openlayerAuthConfig = {
	api_key: { account: ['webhook_id', 'webhook_secret'] },
} as const satisfies PluginAuthConfig;

export type OpenlayerPluginOptions = {
	authType?: 'api_key';
	key?: string;
	webhookHooks?: OpenlayerPlugin<OpenlayerPluginOptions>['webhookHooks'];
	hooks?: OpenlayerPlugin<OpenlayerPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof openlayerEndpoints>;
};

export type OpenlayerContext = CorsairPluginContext<
	typeof OpenlayerSchema,
	OpenlayerPluginOptions,
	undefined,
	typeof openlayerAuthConfig
>;
export type OpenlayerBoundEndpoints = BindEndpoints<typeof openlayerEndpoints>;

export type OpenlayerPlugin<T extends OpenlayerPluginOptions> = CorsairPlugin<
	'openlayer',
	typeof OpenlayerSchema,
	typeof openlayerEndpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof openlayerAuthConfig
>;

export { openlayerEndpointSchemas };

export function openlayer<const T extends OpenlayerPluginOptions>(
	incoming: OpenlayerPluginOptions & T = {} as OpenlayerPluginOptions & T,
): OpenlayerPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'openlayer',
		authConfig: openlayerAuthConfig,
		schema: OpenlayerSchema,
		options,
		hooks: options.hooks,
		endpoints: openlayerEndpoints,
		webhooks,
		webhookSchemas,
		webhookHooks: options.webhookHooks,
		endpointMeta: openlayerEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof openlayerEndpoints
		>,
		endpointSchemas: openlayerEndpointSchemas,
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
				OpenlayerPluginOptions,
				typeof openlayerAuthConfig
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
				throw new AuthMissingError('openlayer', 'api_key');
			return key;
		},
	};
}

export {
	openlayerEndpointInputSchemas,
	openlayerEndpointOutputSchemas,
} from './endpoints/types';
