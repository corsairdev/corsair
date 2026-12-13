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
	fredEndpointMeta,
	fredEndpointSchemas,
	fredEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { FREDSchema } from './schema';

export const fredAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type FREDPluginOptions = {
	authType?: 'api_key';
	key?: string;
	hooks?: FREDPlugin<FREDPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof fredEndpoints>;
};

export type FREDContext = CorsairPluginContext<
	typeof FREDSchema,
	FREDPluginOptions,
	undefined,
	typeof fredAuthConfig
>;
export type FREDBoundEndpoints = BindEndpoints<typeof fredEndpoints>;

export type FREDPlugin<T extends FREDPluginOptions> = CorsairPlugin<
	'fred',
	typeof FREDSchema,
	typeof fredEndpoints,
	{},
	T,
	'api_key',
	typeof fredAuthConfig
>;

export { fredEndpointSchemas };

export function fred<const T extends FREDPluginOptions>(
	incoming: FREDPluginOptions & T = {} as FREDPluginOptions & T,
): FREDPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'fred',
		authConfig: fredAuthConfig,
		schema: FREDSchema,
		options,
		hooks: options.hooks,
		endpoints: fredEndpoints,
		webhooks: {},
		endpointMeta: fredEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof fredEndpoints
		>,
		endpointSchemas: fredEndpointSchemas,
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
			ctx: KeyBuilderContext<FREDPluginOptions, typeof fredAuthConfig>,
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
				throw new AuthMissingError('fred', 'api_key');
			return key;
		},
	};
}

export {
	fredEndpointInputSchemas,
	fredEndpointOutputSchemas,
} from './endpoints/types';
