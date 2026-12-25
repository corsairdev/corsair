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
import { RescueTimeSchema } from './schema';
export const rescuetimeAuthConfig = {
	api_key: { account: [] as const },
} as const satisfies PluginAuthConfig;

export type RescueTimePluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;

	hooks?: RescueTimePlugin<RescueTimePluginOptions>['hooks'];

	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type RescueTimeContext = CorsairPluginContext<
	typeof RescueTimeSchema,
	RescueTimePluginOptions,
	undefined,
	typeof rescuetimeAuthConfig
>;
export type RescueTimeBoundEndpoints = BindEndpoints<typeof endpoints>;
export type RescueTimePlugin<T extends RescueTimePluginOptions> = CorsairPlugin<
	'rescuetime',
	typeof RescueTimeSchema,
	typeof endpoints,
	{},
	T,
	'api_key',
	typeof rescuetimeAuthConfig
>;

export { endpointSchemas as rescuetimeEndpointSchemas };
export {
	rescuetimeEndpointInputSchemas,
	rescuetimeEndpointOutputSchemas,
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

export function rescuetime<const T extends RescueTimePluginOptions>(
	incoming: RescueTimePluginOptions & T = {} as RescueTimePluginOptions & T,
): RescueTimePlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'rescuetime',
		authConfig: rescuetimeAuthConfig,
		schema: RescueTimeSchema,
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
				RescueTimePluginOptions,
				typeof rescuetimeAuthConfig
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
				throw new AuthMissingError('rescuetime', 'api_key');
			return JSON.stringify({ key });
		},
	};
}
