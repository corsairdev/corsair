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
	languagetoolEndpointMeta,
	languagetoolEndpointSchemas,
	languagetoolEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { LanguageToolSchema } from './schema';

export const languagetoolAuthConfig = {
	api_key: { account: ['username'] as const },
} as const satisfies PluginAuthConfig;
export type LanguageToolPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	username?: string;
	hooks?: LanguageToolPlugin<LanguageToolPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof languagetoolEndpoints>;
};

export type LanguageToolContext = CorsairPluginContext<
	typeof LanguageToolSchema,
	LanguageToolPluginOptions,
	undefined,
	typeof languagetoolAuthConfig
>;
export type LanguageToolBoundEndpoints = BindEndpoints<
	typeof languagetoolEndpoints
>;

export type LanguageToolPlugin<T extends LanguageToolPluginOptions> =
	CorsairPlugin<
		'languagetool',
		typeof LanguageToolSchema,
		typeof languagetoolEndpoints,
		{},
		T,
		'api_key',
		typeof languagetoolAuthConfig
	>;

export { languagetoolEndpointSchemas };

export function languagetool<const T extends LanguageToolPluginOptions>(
	incoming: LanguageToolPluginOptions & T = {} as LanguageToolPluginOptions & T,
): LanguageToolPlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('api_key' as const),
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'languagetool',
		authConfig: languagetoolAuthConfig,

		schema: LanguageToolSchema,
		options,
		hooks: options.hooks,
		endpoints: languagetoolEndpoints,
		webhooks: {},
		endpointMeta: languagetoolEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof languagetoolEndpoints
		>,
		endpointSchemas: languagetoolEndpointSchemas,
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
				LanguageToolPluginOptions,
				typeof languagetoolAuthConfig
			>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;

			const stored = async (
				get: () => Promise<string | null | undefined> | undefined,
			) => {
				try {
					return await get();
				} catch (error) {
					if (!(error instanceof Error && /no dek found/i.test(error.message)))
						throw error;
				}
			};
			const apiKey =
				(await stored(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key : undefined);
			const username =
				(await stored(() => ctx.keys?.get_username?.())) ??
				(fallback ? options.username : undefined);
			if (!apiKey || !/^[!-~]+$/.test(apiKey))
				throw new AuthMissingError('languagetool', 'api_key');
			if (!username || /\s/.test(username))
				throw new AuthMissingError('languagetool', 'username');
			return JSON.stringify({ username, apiKey });
		},
	};
}
export {
	languagetoolEndpointInputSchemas,
	languagetoolEndpointOutputSchemas,
} from './endpoints/types';
