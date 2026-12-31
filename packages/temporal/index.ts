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
import { TemporalSchema } from './schema';
export const temporalAuthConfig = {
	api_key: { account: [] as const },
} as const satisfies PluginAuthConfig;

export type TemporalPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;

	hooks?: TemporalPlugin<TemporalPluginOptions>['hooks'];

	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type TemporalContext = CorsairPluginContext<
	typeof TemporalSchema,
	TemporalPluginOptions,
	undefined,
	typeof temporalAuthConfig
>;
export type TemporalBoundEndpoints = BindEndpoints<typeof endpoints>;
export type TemporalPlugin<T extends TemporalPluginOptions> = CorsairPlugin<
	'temporal',
	typeof TemporalSchema,
	typeof endpoints,
	{},
	T,
	'api_key',
	typeof temporalAuthConfig
>;

export { endpointSchemas as temporalEndpointSchemas };
export {
	temporalEndpointInputSchemas,
	temporalEndpointOutputSchemas,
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

export function temporal<const T extends TemporalPluginOptions>(
	incoming: TemporalPluginOptions & T = {} as TemporalPluginOptions & T,
): TemporalPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'temporal',
		authConfig: temporalAuthConfig,
		schema: TemporalSchema,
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
			ctx: KeyBuilderContext<TemporalPluginOptions, typeof temporalAuthConfig>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key : undefined);
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('temporal', 'api_key');
			return JSON.stringify({ key });
		},
	};
}
