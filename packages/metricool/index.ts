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
import { MetricoolSchema } from './schema';

export const metricoolAuthConfig = {
	api_key: { account: ['user_id'] as const },
} as const satisfies PluginAuthConfig;

export type MetricoolPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	userId?: string;
	hooks?: MetricoolPlugin<MetricoolPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type MetricoolContext = CorsairPluginContext<
	typeof MetricoolSchema,
	MetricoolPluginOptions,
	undefined,
	typeof metricoolAuthConfig
>;
export type MetricoolBoundEndpoints = BindEndpoints<typeof endpoints>;
export type MetricoolPlugin<T extends MetricoolPluginOptions> = CorsairPlugin<
	'metricool',
	typeof MetricoolSchema,
	typeof endpoints,
	never,
	T,
	'api_key',
	typeof metricoolAuthConfig
>;

export { endpointSchemas as metricoolEndpointSchemas };
export {
	metricoolEndpointInputSchemas,
	metricoolEndpointOutputSchemas,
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

export function metricool<const T extends MetricoolPluginOptions>(
	incoming: MetricoolPluginOptions & T = {} as MetricoolPluginOptions & T,
): MetricoolPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'metricool',
		authConfig: metricoolAuthConfig,
		schema: MetricoolSchema,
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
				MetricoolPluginOptions,
				typeof metricoolAuthConfig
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
				throw new AuthMissingError('metricool', 'api_key');
			const userId =
				(await storedValue(() => ctx.keys?.get_user_id?.())) ??
				(fallback ? options.userId : undefined);
			if (!userId || /[^!-~]/.test(userId))
				throw new AuthMissingError('metricool', 'user_id');
			return JSON.stringify({ key, userId });
		},
	};
}
