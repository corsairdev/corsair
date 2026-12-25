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
import { CockroachDBSchema } from './schema';
export const cockroachdbAuthConfig = {
	api_key: { account: [] as const },
} as const satisfies PluginAuthConfig;

export type CockroachDBPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;

	hooks?: CockroachDBPlugin<CockroachDBPluginOptions>['hooks'];

	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type CockroachDBContext = CorsairPluginContext<
	typeof CockroachDBSchema,
	CockroachDBPluginOptions,
	undefined,
	typeof cockroachdbAuthConfig
>;
export type CockroachDBBoundEndpoints = BindEndpoints<typeof endpoints>;
export type CockroachDBPlugin<T extends CockroachDBPluginOptions> =
	CorsairPlugin<
		'cockroachdb',
		typeof CockroachDBSchema,
		typeof endpoints,
		{},
		T,
		'api_key',
		typeof cockroachdbAuthConfig
	>;

export { endpointSchemas as cockroachdbEndpointSchemas };
export {
	cockroachdbEndpointInputSchemas,
	cockroachdbEndpointOutputSchemas,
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

export function cockroachdb<const T extends CockroachDBPluginOptions>(
	incoming: CockroachDBPluginOptions & T = {} as CockroachDBPluginOptions & T,
): CockroachDBPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'cockroachdb',
		authConfig: cockroachdbAuthConfig,
		schema: CockroachDBSchema,
		options,
		hooks: options.hooks,
		endpoints,
		webhooks: {},

		endpointMeta: endpointMeta satisfies RequiredPluginEndpointMeta<
			typeof endpoints
		>,
		endpointSchemas,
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
			ctx: KeyBuilderContext<
				CockroachDBPluginOptions,
				typeof cockroachdbAuthConfig
			>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key : undefined);
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('cockroachdb', 'api_key');
			return JSON.stringify({ key });
		},
	};
}
