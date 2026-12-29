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
	braintrustEndpointMeta,
	braintrustEndpointSchemas,
	braintrustEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { BraintrustSchema } from './schema';
import { matchTenant, webhookSchemas, webhooks } from './webhooks';

export const braintrustAuthConfig = {
	api_key: { account: ['webhook_id', 'webhook_secret'] },
} as const satisfies PluginAuthConfig;

export type BraintrustPluginOptions = {
	authType?: 'api_key';
	key?: string;
	webhookHooks?: BraintrustPlugin<BraintrustPluginOptions>['webhookHooks'];
	hooks?: BraintrustPlugin<BraintrustPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof braintrustEndpoints>;
};

export type BraintrustContext = CorsairPluginContext<
	typeof BraintrustSchema,
	BraintrustPluginOptions,
	undefined,
	typeof braintrustAuthConfig
>;
export type BraintrustBoundEndpoints = BindEndpoints<
	typeof braintrustEndpoints
>;

export type BraintrustPlugin<T extends BraintrustPluginOptions> = CorsairPlugin<
	'braintrust',
	typeof BraintrustSchema,
	typeof braintrustEndpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof braintrustAuthConfig
>;

export { braintrustEndpointSchemas };

export function braintrust<const T extends BraintrustPluginOptions>(
	incoming: BraintrustPluginOptions & T = {} as BraintrustPluginOptions & T,
): BraintrustPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'braintrust',
		authConfig: braintrustAuthConfig,
		schema: BraintrustSchema,
		options,
		hooks: options.hooks,
		endpoints: braintrustEndpoints,
		webhooks,
		webhookSchemas,
		webhookHooks: options.webhookHooks,
		endpointMeta: braintrustEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof braintrustEndpoints
		>,
		endpointSchemas: braintrustEndpointSchemas,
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
				BraintrustPluginOptions,
				typeof braintrustAuthConfig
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
			if (!key || !/^[!-~]+$/.test(key))
				throw new AuthMissingError('braintrust', 'api_key');
			return key;
		},
	};
}

export {
	braintrustEndpointInputSchemas,
	braintrustEndpointOutputSchemas,
} from './endpoints/types';
