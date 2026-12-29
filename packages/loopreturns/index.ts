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
	loopreturnsEndpointMeta,
	loopreturnsEndpointSchemas,
	loopreturnsEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { LoopReturnsSchema } from './schema';
import { match, webhookSchemas, webhooks } from './webhooks';

export const loopreturnsAuthConfig = {
	api_key: { account: ['webhook_signing_secret'] as const },
} as const satisfies PluginAuthConfig;

export type LoopReturnsPluginOptions = {
	authType?: 'api_key';
	/** API key for the default tenant. */
	key?: string;
	webhookHooks?: LoopReturnsPlugin<LoopReturnsPluginOptions>['webhookHooks'];
	hooks?: LoopReturnsPlugin<LoopReturnsPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof loopreturnsEndpoints>;
};

export type LoopReturnsContext = CorsairPluginContext<
	typeof LoopReturnsSchema,
	LoopReturnsPluginOptions,
	undefined,
	typeof loopreturnsAuthConfig
>;
export type LoopReturnsBoundEndpoints = BindEndpoints<
	typeof loopreturnsEndpoints
>;

export type LoopReturnsPlugin<T extends LoopReturnsPluginOptions> =
	CorsairPlugin<
		'loopreturns',
		typeof LoopReturnsSchema,
		typeof loopreturnsEndpoints,
		typeof webhooks,
		T,
		'api_key',
		typeof loopreturnsAuthConfig
	>;

export { loopreturnsEndpointSchemas };

export function loopreturns<const T extends LoopReturnsPluginOptions>(
	incoming: LoopReturnsPluginOptions & T = {} as LoopReturnsPluginOptions & T,
): LoopReturnsPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'loopreturns',
		authConfig: loopreturnsAuthConfig,
		schema: LoopReturnsSchema,
		options,
		hooks: options.hooks,
		endpoints: loopreturnsEndpoints,
		webhookHooks: options.webhookHooks,
		webhooks,
		webhookSchemas,
		endpointMeta: loopreturnsEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof loopreturnsEndpoints
		>,
		endpointSchemas: loopreturnsEndpointSchemas,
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
			ctx: KeyBuilderContext<
				LoopReturnsPluginOptions,
				typeof loopreturnsAuthConfig
			>,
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
			const key =
				saved ??
				(ctx.tenantId === 'default' &&
				'hasExplicitAccount' in ctx &&
				ctx.hasExplicitAccount === false
					? options.key
					: undefined);
			if (!key || !/^[!-~]+$/.test(key))
				throw new AuthMissingError('loopreturns', 'api_key');
			return key;
		},
	};
}
export {
	loopreturnsEndpointInputSchemas,
	loopreturnsEndpointOutputSchemas,
} from './endpoints/types';
