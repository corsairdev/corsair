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
import { AppsflyerSchema } from './schema';

export const appsflyerAuthConfig = {
	api_key: { account: ['onelink_key', 'dev_key', 's2s_key'] as const },
} as const satisfies PluginAuthConfig;

export type AppsflyerPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	onelinkKey?: string;
	devKey?: string;
	s2sKey?: string;
	hooks?: AppsflyerPlugin<AppsflyerPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type AppsflyerContext = CorsairPluginContext<
	typeof AppsflyerSchema,
	AppsflyerPluginOptions,
	undefined,
	typeof appsflyerAuthConfig
>;
export type AppsflyerBoundEndpoints = BindEndpoints<typeof endpoints>;
export type AppsflyerPlugin<T extends AppsflyerPluginOptions> = CorsairPlugin<
	'appsflyer',
	typeof AppsflyerSchema,
	typeof endpoints,
	never,
	T,
	'api_key',
	typeof appsflyerAuthConfig
>;

export { endpointSchemas as appsflyerEndpointSchemas };
export {
	appsflyerEndpointInputSchemas,
	appsflyerEndpointOutputSchemas,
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

export function appsflyer<const T extends AppsflyerPluginOptions>(
	incoming: AppsflyerPluginOptions & T = {} as AppsflyerPluginOptions & T,
): AppsflyerPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'appsflyer',
		authConfig: appsflyerAuthConfig,
		schema: AppsflyerSchema,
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
			ctx: KeyBuilderContext<
				AppsflyerPluginOptions,
				typeof appsflyerAuthConfig
			>,
			source,
		) => {
			// Options are for a single-tenant setup; a stored account always wins.
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key : undefined);
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('appsflyer', 'api_key');
			const onelinkKey =
				(await storedValue(() => ctx.keys?.get_onelink_key?.())) ??
				(fallback ? options.onelinkKey : undefined);
			if (onelinkKey && /[^!-~]/.test(onelinkKey))
				throw new AuthMissingError('appsflyer', 'onelink_key');
			const devKey =
				(await storedValue(() => ctx.keys?.get_dev_key?.())) ??
				(fallback ? options.devKey : undefined);
			if (devKey && /[^!-~]/.test(devKey))
				throw new AuthMissingError('appsflyer', 'dev_key');
			const s2sKey =
				(await storedValue(() => ctx.keys?.get_s2s_key?.())) ??
				(fallback ? options.s2sKey : undefined);
			if (s2sKey && /[^!-~]/.test(s2sKey))
				throw new AuthMissingError('appsflyer', 's2s_key');
			return JSON.stringify({ key, onelinkKey, devKey, s2sKey });
		},
	};
}
