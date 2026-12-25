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
import { VirtuousSchema } from './schema';
export const virtuousAuthConfig = {
	api_key: { account: [] as const },
} as const satisfies PluginAuthConfig;

export type VirtuousPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;

	hooks?: VirtuousPlugin<VirtuousPluginOptions>['hooks'];

	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type VirtuousContext = CorsairPluginContext<
	typeof VirtuousSchema,
	VirtuousPluginOptions,
	undefined,
	typeof virtuousAuthConfig
>;
export type VirtuousBoundEndpoints = BindEndpoints<typeof endpoints>;
export type VirtuousPlugin<T extends VirtuousPluginOptions> = CorsairPlugin<
	'virtuous',
	typeof VirtuousSchema,
	typeof endpoints,
	{},
	T,
	'api_key',
	typeof virtuousAuthConfig
>;

export { endpointSchemas as virtuousEndpointSchemas };
export {
	virtuousEndpointInputSchemas,
	virtuousEndpointOutputSchemas,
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

export function virtuous<const T extends VirtuousPluginOptions>(
	incoming: VirtuousPluginOptions & T = {} as VirtuousPluginOptions & T,
): VirtuousPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'virtuous',
		authConfig: virtuousAuthConfig,
		schema: VirtuousSchema,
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
			ctx: KeyBuilderContext<VirtuousPluginOptions, typeof virtuousAuthConfig>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key : undefined);
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('virtuous', 'api_key');
			return JSON.stringify({ key });
		},
	};
}
