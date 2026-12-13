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
	dixaEndpointMeta,
	dixaEndpointSchemas,
	dixaEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { DixaSchema } from './schema';

export const dixaAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type DixaPluginOptions = {
	authType?: 'api_key';
	key?: string;
	hooks?: DixaPlugin<DixaPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof dixaEndpoints>;
};

export type DixaContext = CorsairPluginContext<
	typeof DixaSchema,
	DixaPluginOptions,
	undefined,
	typeof dixaAuthConfig
>;
export type DixaBoundEndpoints = BindEndpoints<typeof dixaEndpoints>;

export type DixaPlugin<T extends DixaPluginOptions> = CorsairPlugin<
	'dixa',
	typeof DixaSchema,
	typeof dixaEndpoints,
	{},
	T,
	'api_key',
	typeof dixaAuthConfig
>;

export { dixaEndpointSchemas };

export function dixa<const T extends DixaPluginOptions>(
	incoming: DixaPluginOptions & T = {} as DixaPluginOptions & T,
): DixaPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'dixa',
		authConfig: dixaAuthConfig,
		schema: DixaSchema,
		options,
		hooks: options.hooks,
		endpoints: dixaEndpoints,
		webhooks: {},
		endpointMeta: dixaEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof dixaEndpoints
		>,
		endpointSchemas: dixaEndpointSchemas,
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
			ctx: KeyBuilderContext<DixaPluginOptions, typeof dixaAuthConfig>,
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
				throw new AuthMissingError('dixa', 'api_key');
			return key;
		},
	};
}

export {
	dixaEndpointInputSchemas,
	dixaEndpointOutputSchemas,
} from './endpoints/types';
