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
	seatableEndpointMeta,
	seatableEndpointSchemas,
	seatableEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { SeaTableSchema } from './schema';
import { matchTenant, webhookSchemas, webhooks } from './webhooks';

export const seatableAuthConfig = {
	api_key: { account: ['webhook_id', 'webhook_secret'] },
} as const satisfies PluginAuthConfig;

export type SeaTablePluginOptions = {
	authType?: 'api_key';
	key?: string;
	webhookHooks?: SeaTablePlugin<SeaTablePluginOptions>['webhookHooks'];
	hooks?: SeaTablePlugin<SeaTablePluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof seatableEndpoints>;
};

export type SeaTableContext = CorsairPluginContext<
	typeof SeaTableSchema,
	SeaTablePluginOptions,
	undefined,
	typeof seatableAuthConfig
>;
export type SeaTableBoundEndpoints = BindEndpoints<typeof seatableEndpoints>;

export type SeaTablePlugin<T extends SeaTablePluginOptions> = CorsairPlugin<
	'seatable',
	typeof SeaTableSchema,
	typeof seatableEndpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof seatableAuthConfig
>;

export { seatableEndpointSchemas };

export function seatable<const T extends SeaTablePluginOptions>(
	incoming: SeaTablePluginOptions & T = {} as SeaTablePluginOptions & T,
): SeaTablePlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'seatable',
		authConfig: seatableAuthConfig,
		schema: SeaTableSchema,
		options,
		hooks: options.hooks,
		endpoints: seatableEndpoints,
		webhooks,
		webhookSchemas,
		webhookHooks: options.webhookHooks,
		endpointMeta: seatableEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof seatableEndpoints
		>,
		endpointSchemas: seatableEndpointSchemas,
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
			ctx: KeyBuilderContext<SeaTablePluginOptions, typeof seatableAuthConfig>,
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
				throw new AuthMissingError('seatable', 'api_key');
			return key;
		},
	};
}

export {
	seatableEndpointInputSchemas,
	seatableEndpointOutputSchemas,
} from './endpoints/types';
