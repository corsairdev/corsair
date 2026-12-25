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
import { AxonautSchema } from './schema';
export const axonautAuthConfig = {
	api_key: { account: [] as const },
} as const satisfies PluginAuthConfig;

export type AxonautPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;

	hooks?: AxonautPlugin<AxonautPluginOptions>['hooks'];

	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type AxonautContext = CorsairPluginContext<
	typeof AxonautSchema,
	AxonautPluginOptions,
	undefined,
	typeof axonautAuthConfig
>;
export type AxonautBoundEndpoints = BindEndpoints<typeof endpoints>;
export type AxonautPlugin<T extends AxonautPluginOptions> = CorsairPlugin<
	'axonaut',
	typeof AxonautSchema,
	typeof endpoints,
	{},
	T,
	'api_key',
	typeof axonautAuthConfig
>;

export { endpointSchemas as axonautEndpointSchemas };
export {
	axonautEndpointInputSchemas,
	axonautEndpointOutputSchemas,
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

export function axonaut<const T extends AxonautPluginOptions>(
	incoming: AxonautPluginOptions & T = {} as AxonautPluginOptions & T,
): AxonautPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'axonaut',
		authConfig: axonautAuthConfig,
		schema: AxonautSchema,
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
			ctx: KeyBuilderContext<AxonautPluginOptions, typeof axonautAuthConfig>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key : undefined);
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('axonaut', 'api_key');
			return JSON.stringify({ key });
		},
	};
}
