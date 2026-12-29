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
import { WindmillSchema } from './schema';

export const windmillAuthConfig = {
	api_key: { account: ['base_url', 'workspace'] as const },
} as const satisfies PluginAuthConfig;

export type WindmillPluginOptions = {
	authType?: PickAuth<'api_key'>;
	baseUrl?: string;
	workspace?: string;
	key?: string;
	hooks?: WindmillPlugin<WindmillPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type WindmillContext = CorsairPluginContext<
	typeof WindmillSchema,
	WindmillPluginOptions,
	undefined,
	typeof windmillAuthConfig
>;
export type WindmillBoundEndpoints = BindEndpoints<typeof endpoints>;
export type WindmillPlugin<T extends WindmillPluginOptions> = CorsairPlugin<
	'windmill',
	typeof WindmillSchema,
	typeof endpoints,
	never,
	T,
	'api_key',
	typeof windmillAuthConfig
>;

export { endpointSchemas as windmillEndpointSchemas };
export {
	windmillEndpointInputSchemas,
	windmillEndpointOutputSchemas,
} from './endpoints/types';

async function storedValue(
	get: () => Promise<string | null | undefined> | undefined,
) {
	try {
		return (await get()) ?? undefined;
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message))
			return undefined;
		throw error;
	}
}

export function windmill<const T extends WindmillPluginOptions>(
	incoming: WindmillPluginOptions & T = {} as WindmillPluginOptions & T,
): WindmillPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'windmill',
		authConfig: windmillAuthConfig,
		schema: WindmillSchema,
		options,
		hooks: options.hooks,
		endpoints,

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
			ctx: KeyBuilderContext<WindmillPluginOptions, typeof windmillAuthConfig>,
			source,
		) => {
			// Options are for a single-tenant setup; a stored account always wins.
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';
			const stored = {
				baseUrl: await storedValue(() => ctx.keys?.get_base_url?.()),
				workspace: await storedValue(() => ctx.keys?.get_workspace?.()),
				key: await storedValue(() => ctx.keys?.get_api_key?.()),
			};
			// A key belongs to one server, so options count only when nothing is stored.
			const inline = fallback && Object.values(stored).every((value) => !value);
			const { baseUrl, workspace, key } = inline ? options : stored;
			if (!baseUrl || /[^!-~]/.test(baseUrl))
				throw new AuthMissingError('windmill', 'base_url');
			if (!workspace || /[^!-~]/.test(workspace))
				throw new AuthMissingError('windmill', 'workspace');
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('windmill', 'api_key');
			return JSON.stringify({ baseUrl, workspace, key });
		},
	};
}
