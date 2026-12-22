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
import { JenkinsSchema } from './schema';

export const jenkinsAuthConfig = {
	api_key: { account: ['username', 'base_url'] },
} as const satisfies PluginAuthConfig;

export type JenkinsPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	username?: string;
	baseUrl?: string;
	hooks?: JenkinsPlugin<JenkinsPluginOptions>['hooks'];

	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type JenkinsContext = CorsairPluginContext<
	typeof JenkinsSchema,
	JenkinsPluginOptions,
	undefined,
	typeof jenkinsAuthConfig
>;
export type JenkinsBoundEndpoints = BindEndpoints<typeof endpoints>;
export type JenkinsPlugin<T extends JenkinsPluginOptions> = CorsairPlugin<
	'jenkins',
	typeof JenkinsSchema,
	typeof endpoints,
	{},
	T,
	'api_key',
	typeof jenkinsAuthConfig
>;

export { endpointSchemas as jenkinsEndpointSchemas };
export {
	jenkinsEndpointInputSchemas,
	jenkinsEndpointOutputSchemas,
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

export function jenkins<const T extends JenkinsPluginOptions>(
	incoming: JenkinsPluginOptions & T = {} as JenkinsPluginOptions & T,
): JenkinsPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'jenkins',
		authConfig: jenkinsAuthConfig,
		schema: JenkinsSchema,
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
			ctx: KeyBuilderContext<JenkinsPluginOptions, typeof jenkinsAuthConfig>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key?.trim() : undefined);
			if (!key || /[\r\n]/.test(key))
				throw new AuthMissingError('jenkins', 'api_key');
			const username =
				(await storedValue(() => ctx.keys?.get_username?.())) ??
				(fallback ? options.username?.trim() : undefined);
			if (!username || /[\r\n]/.test(username))
				throw new AuthMissingError('jenkins', 'username');
			const baseUrl =
				(await storedValue(() => ctx.keys?.get_base_url?.())) ??
				(fallback ? options.baseUrl?.trim() : undefined);
			if (!baseUrl || /[\r\n]/.test(baseUrl))
				throw new AuthMissingError('jenkins', 'base_url');
			if (username.includes(':')) throw new Error('Invalid Jenkins user ID');
			return JSON.stringify({ key, username, baseUrl });
		},
	};
}
