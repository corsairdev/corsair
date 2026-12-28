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
import { FathomAnalyticsSchema } from './schema';

export const fathomanalyticsAuthConfig = {
	api_key: { account: [] as const },
} as const satisfies PluginAuthConfig;

export type FathomAnalyticsPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	hooks?: FathomAnalyticsPlugin<FathomAnalyticsPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type FathomAnalyticsContext = CorsairPluginContext<
	typeof FathomAnalyticsSchema,
	FathomAnalyticsPluginOptions,
	undefined,
	typeof fathomanalyticsAuthConfig
>;
export type FathomAnalyticsBoundEndpoints = BindEndpoints<typeof endpoints>;
export type FathomAnalyticsPlugin<T extends FathomAnalyticsPluginOptions> =
	CorsairPlugin<
		'fathomanalytics',
		typeof FathomAnalyticsSchema,
		typeof endpoints,
		never,
		T,
		'api_key',
		typeof fathomanalyticsAuthConfig
	>;

export { endpointSchemas as fathomanalyticsEndpointSchemas };
export {
	fathomanalyticsEndpointInputSchemas,
	fathomanalyticsEndpointOutputSchemas,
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

export function fathomanalytics<const T extends FathomAnalyticsPluginOptions>(
	incoming: FathomAnalyticsPluginOptions &
		T = {} as FathomAnalyticsPluginOptions & T,
): FathomAnalyticsPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'fathomanalytics',
		authConfig: fathomanalyticsAuthConfig,
		schema: FathomAnalyticsSchema,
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
				FathomAnalyticsPluginOptions,
				typeof fathomanalyticsAuthConfig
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
				throw new AuthMissingError('fathomanalytics', 'api_key');
			return JSON.stringify({ key });
		},
	};
}
