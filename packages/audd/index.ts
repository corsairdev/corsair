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
	auddEndpointMeta,
	auddEndpointSchemas,
	auddEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { AudDSchema } from './schema';

export const auddAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type AudDPluginOptions = {
	authType?: 'api_key';
	key?: string;
	hooks?: AudDPlugin<AudDPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof auddEndpoints>;
};

export type AudDContext = CorsairPluginContext<
	typeof AudDSchema,
	AudDPluginOptions,
	undefined,
	typeof auddAuthConfig
>;
export type AudDBoundEndpoints = BindEndpoints<typeof auddEndpoints>;

export type AudDPlugin<T extends AudDPluginOptions> = CorsairPlugin<
	'audd',
	typeof AudDSchema,
	typeof auddEndpoints,
	{},
	T,
	'api_key',
	typeof auddAuthConfig
>;

export { auddEndpointSchemas };

export function audd<const T extends AudDPluginOptions>(
	incoming: AudDPluginOptions & T = {} as AudDPluginOptions & T,
): AudDPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'audd',
		authConfig: auddAuthConfig,
		schema: AudDSchema,
		options,
		hooks: options.hooks,
		endpoints: auddEndpoints,
		webhooks: {},
		endpointMeta: auddEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof auddEndpoints
		>,
		endpointSchemas: auddEndpointSchemas,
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
			ctx: KeyBuilderContext<AudDPluginOptions, typeof auddAuthConfig>,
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
				throw new AuthMissingError('audd', 'api_key');
			return key;
		},
	};
}

export {
	auddEndpointInputSchemas,
	auddEndpointOutputSchemas,
} from './endpoints/types';
