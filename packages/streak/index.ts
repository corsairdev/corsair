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
import { endpointMeta, endpointSchemas, endpoints } from './endpoints';

import { errorHandlers } from './error-handlers';
import { StreakSchema } from './schema';
export const streakAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type StreakPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Streak API key. A stored account key takes precedence. */
	key?: string;
	hooks?: StreakPlugin<StreakPluginOptions>['hooks'];

	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type StreakContext = CorsairPluginContext<
	typeof StreakSchema,
	StreakPluginOptions,
	undefined,
	typeof streakAuthConfig
>;
export type StreakBoundEndpoints = BindEndpoints<typeof endpoints>;
export type StreakPlugin<T extends StreakPluginOptions> = CorsairPlugin<
	'streak',
	typeof StreakSchema,
	typeof endpoints,
	{},
	T,
	'api_key',
	typeof streakAuthConfig
>;

export { endpointSchemas as streakEndpointSchemas };
async function storedValue(
	get: () => Promise<string | null | undefined> | undefined,
) {
	try {
		return (await get())?.trim() || undefined;
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message))
			return undefined;
		throw error;
	}
}

export function streak<const T extends StreakPluginOptions>(
	incoming: StreakPluginOptions & T = {} as StreakPluginOptions & T,
): StreakPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'streak',
		authConfig: streakAuthConfig,
		schema: StreakSchema,
		options,
		hooks: options.hooks,

		endpoints,
		webhooks: {},
		endpointMeta: endpointMeta satisfies RequiredPluginEndpointMeta<
			typeof endpoints
		>,
		endpointSchemas,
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
			ctx: KeyBuilderContext<StreakPluginOptions, typeof streakAuthConfig>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key?.trim() : undefined);
			if (!key || !/^[!-~]+$/.test(key))
				throw new AuthMissingError('streak', 'api_key');
			return key;
		},
	};
}

export {
	streakEndpointInputSchemas,
	streakEndpointOutputSchemas,
} from './endpoints/types';
