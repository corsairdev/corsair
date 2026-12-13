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
	aftershipEndpointMeta,
	aftershipEndpointSchemas,
	aftershipEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { AfterShipSchema } from './schema';
import { match, webhookSchemas, webhooks } from './webhooks';

export const aftershipAuthConfig = {
	api_key: { account: ['webhook_signing_secret'] as const },
} as const satisfies PluginAuthConfig;

export type AfterShipPluginOptions = {
	authType?: 'api_key';
	key?: string;
	hooks?: AfterShipPlugin<AfterShipPluginOptions>['hooks'];
	webhookHooks?: AfterShipPlugin<AfterShipPluginOptions>['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof aftershipEndpoints>;
};

export type AfterShipContext = CorsairPluginContext<
	typeof AfterShipSchema,
	AfterShipPluginOptions,
	undefined,
	typeof aftershipAuthConfig
>;
export type AfterShipBoundEndpoints = BindEndpoints<typeof aftershipEndpoints>;

export type AfterShipPlugin<T extends AfterShipPluginOptions> = CorsairPlugin<
	'aftership',
	typeof AfterShipSchema,
	typeof aftershipEndpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof aftershipAuthConfig
>;

export { aftershipEndpointSchemas };

export function aftership<const T extends AfterShipPluginOptions>(
	incoming: AfterShipPluginOptions & T = {} as AfterShipPluginOptions & T,
): AfterShipPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'aftership',
		authConfig: aftershipAuthConfig,
		schema: AfterShipSchema,
		options,
		hooks: options.hooks,
		webhookHooks: options.webhookHooks,
		endpoints: aftershipEndpoints,
		webhooks,
		webhookSchemas,
		endpointMeta: aftershipEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof aftershipEndpoints
		>,
		endpointSchemas: aftershipEndpointSchemas,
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
				AfterShipPluginOptions,
				typeof aftershipAuthConfig
			>,
			source,
		) => {
			if (source === 'webhook')
				return (
					(await storedValue(() => ctx.keys?.get_webhook_signing_secret?.())) ??
					''
				);
			if (source !== 'endpoint') return '';
			const saved = await storedValue(() => ctx.keys?.get_api_key?.());

			const fallback =
				ctx.tenantId === 'default' &&
				'hasExplicitAccount' in ctx &&
				ctx.hasExplicitAccount === false &&
				!saved;
			const key = fallback ? options.key : saved;
			if (!key) throw new AuthMissingError('aftership', 'api_key');
			return key;
		},
	};
}

export {
	aftershipEndpointInputSchemas,
	aftershipEndpointOutputSchemas,
} from './endpoints/types';
