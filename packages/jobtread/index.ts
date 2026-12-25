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
import { JobTreadSchema } from './schema';
export const jobtreadAuthConfig = {
	api_key: { account: [] as const },
} as const satisfies PluginAuthConfig;

export type JobTreadPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	hooks?: JobTreadPlugin<JobTreadPluginOptions>['hooks'];

	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type JobTreadContext = CorsairPluginContext<
	typeof JobTreadSchema,
	JobTreadPluginOptions,
	undefined,
	typeof jobtreadAuthConfig
>;
export type JobTreadBoundEndpoints = BindEndpoints<typeof endpoints>;
export type JobTreadPlugin<T extends JobTreadPluginOptions> = CorsairPlugin<
	'jobtread',
	typeof JobTreadSchema,
	typeof endpoints,
	{},
	T,
	'api_key',
	typeof jobtreadAuthConfig
>;

export { endpointSchemas as jobtreadEndpointSchemas };
export {
	jobtreadEndpointInputSchemas,
	jobtreadEndpointOutputSchemas,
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

export function jobtread<const T extends JobTreadPluginOptions>(
	incoming: JobTreadPluginOptions & T = {} as JobTreadPluginOptions & T,
): JobTreadPlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('api_key' as const),
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'jobtread',
		authConfig: jobtreadAuthConfig,
		schema: JobTreadSchema,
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
			ctx: KeyBuilderContext<JobTreadPluginOptions, typeof jobtreadAuthConfig>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key : undefined);
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('jobtread', 'api_key');
			return JSON.stringify({ key });
		},
	};
}
