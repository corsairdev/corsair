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
import { EconomicSchema } from './schema';

export const economicAuthConfig = {
	api_key: { account: ['app_secret_token'] as const },
} as const satisfies PluginAuthConfig;

export type EconomicPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	appSecretToken?: string;
	hooks?: EconomicPlugin<EconomicPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type EconomicContext = CorsairPluginContext<
	typeof EconomicSchema,
	EconomicPluginOptions,
	undefined,
	typeof economicAuthConfig
>;
export type EconomicBoundEndpoints = BindEndpoints<typeof endpoints>;
export type EconomicPlugin<T extends EconomicPluginOptions> = CorsairPlugin<
	'economic',
	typeof EconomicSchema,
	typeof endpoints,
	never,
	T,
	'api_key',
	typeof economicAuthConfig
>;

export { endpointSchemas as economicEndpointSchemas };
export {
	economicEndpointInputSchemas,
	economicEndpointOutputSchemas,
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

export function economic<const T extends EconomicPluginOptions>(
	incoming: EconomicPluginOptions & T = {} as EconomicPluginOptions & T,
): EconomicPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'economic',
		authConfig: economicAuthConfig,
		schema: EconomicSchema,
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
			ctx: KeyBuilderContext<EconomicPluginOptions, typeof economicAuthConfig>,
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
				throw new AuthMissingError('economic', 'api_key');
			const appSecretToken =
				(await storedValue(() => ctx.keys?.get_app_secret_token?.())) ??
				(fallback ? options.appSecretToken : undefined);
			if (!appSecretToken || /[^!-~]/.test(appSecretToken))
				throw new AuthMissingError('economic', 'app_secret_token');
			return JSON.stringify({ key, appSecretToken });
		},
	};
}
