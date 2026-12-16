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

import {
	openexchangeratesEndpointMeta,
	openexchangeratesEndpointSchemas,
	openexchangeratesEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { OpenExchangeRatesSchema } from './schema';

export const openexchangeratesAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type OpenExchangeRatesPluginOptions = {
	authType?: 'api_key';
	key?: string;
	hooks?: OpenExchangeRatesPlugin<OpenExchangeRatesPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof openexchangeratesEndpoints>;
};

export type OpenExchangeRatesContext = CorsairPluginContext<
	typeof OpenExchangeRatesSchema,
	OpenExchangeRatesPluginOptions,
	undefined,
	typeof openexchangeratesAuthConfig
>;
export type OpenExchangeRatesBoundEndpoints = BindEndpoints<
	typeof openexchangeratesEndpoints
>;

export type OpenExchangeRatesPlugin<T extends OpenExchangeRatesPluginOptions> =
	CorsairPlugin<
		'openexchangerates',
		typeof OpenExchangeRatesSchema,
		typeof openexchangeratesEndpoints,
		{},
		T,
		'api_key',
		typeof openexchangeratesAuthConfig
	>;

export { openexchangeratesEndpointSchemas };

export function openexchangerates<
	const T extends OpenExchangeRatesPluginOptions,
>(
	incoming: OpenExchangeRatesPluginOptions &
		T = {} as OpenExchangeRatesPluginOptions & T,
): OpenExchangeRatesPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'openexchangerates',
		authConfig: openexchangeratesAuthConfig,
		schema: OpenExchangeRatesSchema,
		options,
		hooks: options.hooks,
		endpoints: openexchangeratesEndpoints,
		webhooks: {},
		endpointMeta:
			openexchangeratesEndpointMeta satisfies RequiredPluginEndpointMeta<
				typeof openexchangeratesEndpoints
			>,
		endpointSchemas: openexchangeratesEndpointSchemas,
		pluginWebhookMatcher: () => false,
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
				OpenExchangeRatesPluginOptions,
				typeof openexchangeratesAuthConfig
			>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			let saved: string | null | undefined;
			try {
				saved = await ctx.keys?.get_api_key?.();
			} catch (error) {
				if (!(error instanceof Error && /no dek found/i.test(error.message)))
					throw error;
			}
			// Older SDKs cannot confirm that an unnamed account wasn't selected.
			const key =
				saved ||
				(ctx.tenantId === 'default' &&
				'hasExplicitAccount' in ctx &&
				ctx.hasExplicitAccount === false
					? options.key
					: undefined);
			if (!key?.trim() || /[\r\n\x00]/.test(key))
				throw new AuthMissingError('openexchangerates', 'api_key');
			return key;
		},
	};
}

export {
	openexchangeratesEndpointInputSchemas,
	openexchangeratesEndpointOutputSchemas,
} from './endpoints/types';
