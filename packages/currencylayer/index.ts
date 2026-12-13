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
	currencylayerEndpointMeta,
	currencylayerEndpointSchemas,
	currencylayerEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { CurrencylayerSchema } from './schema';

export const currencylayerAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type CurrencylayerPluginOptions = {
	authType?: 'api_key';
	key?: string;
	hooks?: CurrencylayerPlugin<CurrencylayerPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof currencylayerEndpoints>;
};

export type CurrencylayerContext = CorsairPluginContext<
	typeof CurrencylayerSchema,
	CurrencylayerPluginOptions,
	undefined,
	typeof currencylayerAuthConfig
>;
export type CurrencylayerBoundEndpoints = BindEndpoints<
	typeof currencylayerEndpoints
>;

export type CurrencylayerPlugin<T extends CurrencylayerPluginOptions> =
	CorsairPlugin<
		'currencylayer',
		typeof CurrencylayerSchema,
		typeof currencylayerEndpoints,
		{},
		T,
		'api_key',
		typeof currencylayerAuthConfig
	>;

export { currencylayerEndpointSchemas };

export function currencylayer<const T extends CurrencylayerPluginOptions>(
	incoming: CurrencylayerPluginOptions & T = {} as CurrencylayerPluginOptions &
		T,
): CurrencylayerPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'currencylayer',
		authConfig: currencylayerAuthConfig,
		schema: CurrencylayerSchema,
		options,
		hooks: options.hooks,
		endpoints: currencylayerEndpoints,
		webhooks: {},
		endpointMeta:
			currencylayerEndpointMeta satisfies RequiredPluginEndpointMeta<
				typeof currencylayerEndpoints
			>,
		endpointSchemas: currencylayerEndpointSchemas,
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
				CurrencylayerPluginOptions,
				typeof currencylayerAuthConfig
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
				throw new AuthMissingError('currencylayer', 'api_key');
			return key;
		},
	};
}

export {
	currencylayerEndpointInputSchemas,
	currencylayerEndpointOutputSchemas,
} from './endpoints/types';
