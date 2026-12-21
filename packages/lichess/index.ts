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
	lichessEndpointMeta,
	lichessEndpointSchemas,
	lichessEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { LichessSchema } from './schema';

export const lichessAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type LichessPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	hooks?: LichessPlugin<LichessPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof lichessEndpoints>;
};

export type LichessContext = CorsairPluginContext<
	typeof LichessSchema,
	LichessPluginOptions,
	undefined,
	typeof lichessAuthConfig
>;
export type LichessBoundEndpoints = BindEndpoints<typeof lichessEndpoints>;

export type LichessPlugin<T extends LichessPluginOptions> = CorsairPlugin<
	'lichess',
	typeof LichessSchema,
	typeof lichessEndpoints,
	{},
	T,
	'api_key',
	typeof lichessAuthConfig
>;

export { lichessEndpointSchemas };

export function lichess<const T extends LichessPluginOptions>(
	incoming: LichessPluginOptions & T = {} as LichessPluginOptions & T,
): LichessPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'lichess',
		authConfig: lichessAuthConfig,

		schema: LichessSchema,
		options,
		hooks: options.hooks,
		endpoints: lichessEndpoints,
		webhooks: {},
		endpointMeta: lichessEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof lichessEndpoints
		>,
		endpointSchemas: lichessEndpointSchemas,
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
			ctx: KeyBuilderContext<LichessPluginOptions, typeof lichessAuthConfig>,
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
				saved ??
				(ctx.tenantId === 'default' &&
				'hasExplicitAccount' in ctx &&
				ctx.hasExplicitAccount === false
					? options.key
					: undefined);
			if (key == null) return '';
			if (!key || !/^[!-~]+$/.test(key))
				throw new AuthMissingError('lichess', 'api_key');
			return key;
		},
	};
}

export {
	lichessEndpointInputSchemas,
	lichessEndpointOutputSchemas,
} from './endpoints/types';
