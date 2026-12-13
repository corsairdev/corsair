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
	climatiqEndpointMeta,
	climatiqEndpointSchemas,
	climatiqEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { ClimatiqSchema } from './schema';

export const climatiqAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type ClimatiqPluginOptions = {
	authType?: 'api_key';
	key?: string;
	hooks?: ClimatiqPlugin<ClimatiqPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof climatiqEndpoints>;
};

export type ClimatiqContext = CorsairPluginContext<
	typeof ClimatiqSchema,
	ClimatiqPluginOptions,
	undefined,
	typeof climatiqAuthConfig
>;
export type ClimatiqBoundEndpoints = BindEndpoints<typeof climatiqEndpoints>;

export type ClimatiqPlugin<T extends ClimatiqPluginOptions> = CorsairPlugin<
	'climatiq',
	typeof ClimatiqSchema,
	typeof climatiqEndpoints,
	{},
	T,
	'api_key',
	typeof climatiqAuthConfig
>;

export { climatiqEndpointSchemas };

export function climatiq<const T extends ClimatiqPluginOptions>(
	incoming: ClimatiqPluginOptions & T = {} as ClimatiqPluginOptions & T,
): ClimatiqPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'climatiq',
		authConfig: climatiqAuthConfig,
		schema: ClimatiqSchema,
		options,
		hooks: options.hooks,
		endpoints: climatiqEndpoints,
		webhooks: {},
		endpointMeta: climatiqEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof climatiqEndpoints
		>,
		endpointSchemas: climatiqEndpointSchemas,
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
			ctx: KeyBuilderContext<ClimatiqPluginOptions, typeof climatiqAuthConfig>,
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
				throw new AuthMissingError('climatiq', 'api_key');
			return key;
		},
	};
}

export {
	climatiqEndpointInputSchemas,
	climatiqEndpointOutputSchemas,
} from './endpoints/types';
