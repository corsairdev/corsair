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
import { TeamCitySchema } from './schema';

export const teamcityAuthConfig = {
	api_key: { account: ['base_url'] },
} as const satisfies PluginAuthConfig;

export type TeamCityPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	baseUrl?: string;
	hooks?: TeamCityPlugin<TeamCityPluginOptions>['hooks'];

	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type TeamCityContext = CorsairPluginContext<
	typeof TeamCitySchema,
	TeamCityPluginOptions,
	undefined,
	typeof teamcityAuthConfig
>;
export type TeamCityBoundEndpoints = BindEndpoints<typeof endpoints>;
export type TeamCityPlugin<T extends TeamCityPluginOptions> = CorsairPlugin<
	'teamcity',
	typeof TeamCitySchema,
	typeof endpoints,
	{},
	T,
	'api_key',
	typeof teamcityAuthConfig
>;

export { endpointSchemas as teamcityEndpointSchemas };
export {
	teamcityEndpointInputSchemas,
	teamcityEndpointOutputSchemas,
} from './endpoints/types';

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

export function teamcity<const T extends TeamCityPluginOptions>(
	incoming: TeamCityPluginOptions & T = {} as TeamCityPluginOptions & T,
): TeamCityPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'teamcity',
		authConfig: teamcityAuthConfig,
		schema: TeamCitySchema,
		options,
		hooks: options.hooks,

		endpoints,
		webhooks: {},
		endpointMeta: endpointMeta satisfies RequiredPluginEndpointMeta<
			typeof endpoints
		>,
		endpointSchemas,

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
			ctx: KeyBuilderContext<TeamCityPluginOptions, typeof teamcityAuthConfig>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key?.trim() : undefined);
			if (!key || /[\r\n]/.test(key))
				throw new AuthMissingError('teamcity', 'api_key');
			const baseUrl =
				(await storedValue(() => ctx.keys?.get_base_url?.())) ??
				(fallback ? options.baseUrl?.trim() : undefined);
			if (!baseUrl || /[\r\n]/.test(baseUrl))
				throw new AuthMissingError('teamcity', 'base_url');
			return JSON.stringify({ key, baseUrl });
		},
	};
}
