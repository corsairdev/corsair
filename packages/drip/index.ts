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
import { DripSchema } from './schema';

const secret = { account: [] as const };
export const dripAuthConfig = {
	api_key: secret,
} as const satisfies PluginAuthConfig;

export type DripPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;

	hooks?: DripPlugin<DripPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type DripContext = CorsairPluginContext<
	typeof DripSchema,
	DripPluginOptions,
	undefined,
	typeof dripAuthConfig
>;
export type DripBoundEndpoints = BindEndpoints<typeof endpoints>;

export type DripPlugin<T extends DripPluginOptions> = CorsairPlugin<
	'drip',
	typeof DripSchema,
	typeof endpoints,
	{},
	T,
	'api_key',
	typeof dripAuthConfig
>;

export { endpointSchemas as dripEndpointSchemas };

export function drip<const T extends DripPluginOptions>(
	incoming: DripPluginOptions & T = {} as DripPluginOptions & T,
): DripPlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('api_key' as const),
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'drip',
		authConfig: dripAuthConfig,
		schema: DripSchema,
		options,
		hooks: options.hooks,
		endpoints,
		webhooks: {},

		endpointMeta: endpointMeta satisfies RequiredPluginEndpointMeta<
			typeof endpoints
		>,
		endpointSchemas: endpointSchemas,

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
			ctx: KeyBuilderContext<DripPluginOptions, typeof dripAuthConfig>,
			__source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			async function stored(
				get: () => Promise<string | null | undefined> | undefined,
			) {
				try {
					return await get();
				} catch (e) {
					if (!(e instanceof Error && /no dek found/i.test(e.message))) throw e;
				}
			}
			if (
				(ctx.authType != null && ctx.authType !== 'api_key') ||
				options.authType !== 'api_key'
			)
				throw new AuthMissingError('drip', 'api_key');
			const key =
				(await stored(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key : undefined);
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('drip', 'api_key');
			if (key.includes(':')) throw new AuthMissingError('drip', 'api_key');
			return 'Basic ' + Buffer.from(key + ':').toString('base64');
		},
	};
}
export {
	dripEndpointInputSchemas,
	dripEndpointOutputSchemas,
} from './endpoints/types';
