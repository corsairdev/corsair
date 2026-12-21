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
import { ApacheAirflowSchema } from './schema';

export const airflowAuthConfig = {
	api_key: { account: ['base_url', 'username'] },
} as const satisfies PluginAuthConfig;

export type ApacheAirflowPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	baseUrl?: string;
	username?: string;
	hooks?: ApacheAirflowPlugin<ApacheAirflowPluginOptions>['hooks'];

	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type ApacheAirflowContext = CorsairPluginContext<
	typeof ApacheAirflowSchema,
	ApacheAirflowPluginOptions,
	undefined,
	typeof airflowAuthConfig
>;
export type ApacheAirflowBoundEndpoints = BindEndpoints<typeof endpoints>;
export type ApacheAirflowPlugin<T extends ApacheAirflowPluginOptions> =
	CorsairPlugin<
		'airflow',
		typeof ApacheAirflowSchema,
		typeof endpoints,
		{},
		T,
		'api_key',
		typeof airflowAuthConfig
	>;

export { endpointSchemas as airflowEndpointSchemas };
export {
	airflowEndpointInputSchemas,
	airflowEndpointOutputSchemas,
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

export function airflow<const T extends ApacheAirflowPluginOptions>(
	incoming: ApacheAirflowPluginOptions & T = {} as ApacheAirflowPluginOptions &
		T,
): ApacheAirflowPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'airflow',
		authConfig: airflowAuthConfig,
		schema: ApacheAirflowSchema,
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
			ctx: KeyBuilderContext<
				ApacheAirflowPluginOptions,
				typeof airflowAuthConfig
			>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key?.trim() : undefined);
			if (!key || /[\r\n]/.test(key))
				throw new AuthMissingError('airflow', 'api_key');
			const baseUrl =
				(await storedValue(() => ctx.keys?.get_base_url?.())) ??
				(fallback ? options.baseUrl?.trim() : undefined);
			if (!baseUrl || /[\r\n]/.test(baseUrl))
				throw new AuthMissingError('airflow', 'base_url');
			const scope = ctx.tenantId;
			const username =
				(await storedValue(() => ctx.keys?.get_username?.())) ??
				(fallback ? options.username?.trim() : undefined);
			return JSON.stringify({ key, baseUrl, scope, username });
		},
	};
}
