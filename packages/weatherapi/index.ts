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
import {
	createManagedPricingCredentialCache,
	resolveManagedPricingApiKey,
} from 'corsair/hub';
import {
	weatherapiEndpointMeta,
	weatherapiEndpointSchemas,
	weatherapiEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { WeatherAPISchema } from './schema';
import { matches, webhookSchemas, webhooks } from './webhooks';

const managedCache = createManagedPricingCredentialCache();

export const weatherapiAuthConfig = {
	api_key: { account: ['webhook_id', 'webhook_secret'] },
} as const satisfies PluginAuthConfig;

export type WeatherAPIPluginOptions = {
	/** `managed_pricing` runs calls on Corsair's WeatherAPI.com key, in Corsair Cloud. */
	authType?: PickAuth<'api_key' | 'managed_pricing'>;
	key?: string;
	webhookHooks?: {
		weather?: Partial<
			Record<
				keyof typeof webhooks.weather,
				Pick<
					NonNullable<
						NonNullable<
							NonNullable<
								WeatherAPIPlugin<WeatherAPIPluginOptions>['webhookHooks']
							>['weather']
						>['alert']
					>,
					'after'
				>
			>
		>;
	};
	hooks?: WeatherAPIPlugin<WeatherAPIPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof weatherapiEndpoints>;
};

export type WeatherAPIContext = CorsairPluginContext<
	typeof WeatherAPISchema,
	WeatherAPIPluginOptions,
	undefined,
	typeof weatherapiAuthConfig
>;
export type WeatherAPIBoundEndpoints = BindEndpoints<
	typeof weatherapiEndpoints
>;

export type WeatherAPIPlugin<T extends WeatherAPIPluginOptions> = CorsairPlugin<
	'weatherapi',
	typeof WeatherAPISchema,
	typeof weatherapiEndpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof weatherapiAuthConfig
>;

export { weatherapiEndpointSchemas };

export function weatherapi<const T extends WeatherAPIPluginOptions>(
	incoming: WeatherAPIPluginOptions & T = {} as WeatherAPIPluginOptions & T,
): WeatherAPIPlugin<T> {
	const options = { ...incoming, authType: incoming.authType ?? 'api_key' };
	// managed_pricing runs on Corsair's WeatherAPI.com key, which core gets from Hub without
	// asking the keyBuilder, so an explicit key would be dropped silently.
	if (options.authType === 'managed_pricing' && options.key)
		throw new Error(
			"weatherapi: `key` can't be used with authType 'managed_pricing', which runs on Corsair's WeatherAPI.com key. Drop `key`, or use authType 'api_key' to call it with your own key.",
		);
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'weatherapi',
		authConfig: weatherapiAuthConfig,
		schema: WeatherAPISchema,
		options,
		hooks: options.hooks,
		endpoints: weatherapiEndpoints,
		webhooks,
		webhookSchemas,
		webhookHooks: {
			weather: {
				alert: { after: options.webhookHooks?.weather?.alert?.after },
				condition: { after: options.webhookHooks?.weather?.condition?.after },
				cleared: { after: options.webhookHooks?.weather?.cleared?.after },
				ping: { after: options.webhookHooks?.weather?.ping?.after },
			},
		},
		endpointMeta: weatherapiEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof weatherapiEndpoints
		>,
		endpointSchemas: weatherapiEndpointSchemas,
		pluginWebhookMatcher: matches,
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
				WeatherAPIPluginOptions,
				typeof weatherapiAuthConfig
			>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			if (ctx.authType === 'managed_pricing')
				return resolveManagedPricingApiKey(ctx, {
					plugin: 'weatherapi',
					cache: managedCache,
					operation: ctx.meteredOperationId,
				});
			let saved: string | null | undefined;
			try {
				saved = await ctx.keys?.get_api_key?.();
				if (
					!saved &&
					((await ctx.keys?.get_webhook_id?.()) ||
						(await ctx.keys?.get_webhook_secret?.()))
				)
					throw new AuthMissingError('weatherapi', 'api_key');
			} catch (error) {
				if (!(error instanceof Error && /no dek found/i.test(error.message)))
					throw error;
			}
			// Older SDKs cannot distinguish an unnamed selection from default scope.
			const key =
				saved ||
				(ctx.tenantId === 'default' &&
				'hasExplicitAccount' in ctx &&
				ctx.hasExplicitAccount === false
					? options.key
					: undefined);
			if (!key?.trim() || /[\r\n\x00]/.test(key))
				throw new AuthMissingError('weatherapi', 'api_key');
			return key;
		},
	};
}

export {
	weatherapiEndpointInputSchemas,
	weatherapiEndpointOutputSchemas,
} from './endpoints/types';
