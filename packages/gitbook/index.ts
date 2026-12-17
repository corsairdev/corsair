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
import { connection, storedValue } from './client';
import {
	gitbookEndpointMeta,
	gitbookEndpointSchemas,
	gitbookEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { GitBookSchema } from './schema';

export const gitbookAuthConfig = {
	api_key: { account: [] as const },
} as const satisfies PluginAuthConfig;

export type GitBookPluginOptions = {
	authType?: 'api_key';
	key?: string;
	hooks?: GitBookPlugin<GitBookPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof gitbookEndpoints>;
};

export type GitBookContext = CorsairPluginContext<
	typeof GitBookSchema,
	GitBookPluginOptions,
	undefined,
	typeof gitbookAuthConfig
>;
export type GitBookBoundEndpoints = BindEndpoints<typeof gitbookEndpoints>;

export type GitBookPlugin<T extends GitBookPluginOptions> = CorsairPlugin<
	'gitbook',
	typeof GitBookSchema,
	typeof gitbookEndpoints,
	{},
	T,
	'api_key',
	typeof gitbookAuthConfig
>;

export { gitbookEndpointSchemas };

export function gitbook<const T extends GitBookPluginOptions>(
	incoming: GitBookPluginOptions & T = {} as GitBookPluginOptions & T,
): GitBookPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'gitbook',
		authConfig: gitbookAuthConfig,
		schema: GitBookSchema,
		options,
		hooks: options.hooks,
		endpoints: gitbookEndpoints,
		webhooks: {},
		endpointMeta: gitbookEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof gitbookEndpoints
		>,
		endpointSchemas: gitbookEndpointSchemas,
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
			ctx: KeyBuilderContext<GitBookPluginOptions, typeof gitbookAuthConfig>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			const [key] = await Promise.all([
				storedValue(() => ctx.keys?.get_api_key?.()),
			]);
			const useDefaults =
				ctx.tenantId === 'default' &&
				'hasExplicitAccount' in ctx &&
				ctx.hasExplicitAccount === false &&
				!key;
			const parsed = connection.safeParse(useDefaults ? options : { key });
			if (!parsed.success) throw new AuthMissingError('gitbook', 'api_key');
			return JSON.stringify(parsed.data);
		},
	};
}
export {
	gitbookEndpointInputSchemas,
	gitbookEndpointOutputSchemas,
} from './endpoints/types';
