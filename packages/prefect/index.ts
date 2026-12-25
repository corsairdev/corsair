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
import { PrefectSchema } from './schema';
export const prefectAuthConfig = {
	api_key: { account: ['workspace'] as const },
} as const satisfies PluginAuthConfig;

export type PrefectPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	workspace?: string;

	hooks?: PrefectPlugin<PrefectPluginOptions>['hooks'];

	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type PrefectContext = CorsairPluginContext<
	typeof PrefectSchema,
	PrefectPluginOptions,
	undefined,
	typeof prefectAuthConfig
>;
export type PrefectBoundEndpoints = BindEndpoints<typeof endpoints>;
export type PrefectPlugin<T extends PrefectPluginOptions> = CorsairPlugin<
	'prefect',
	typeof PrefectSchema,
	typeof endpoints,
	{},
	T,
	'api_key',
	typeof prefectAuthConfig
>;

export { endpointSchemas as prefectEndpointSchemas };
export {
	prefectEndpointInputSchemas,
	prefectEndpointOutputSchemas,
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

export function prefect<const T extends PrefectPluginOptions>(
	incoming: PrefectPluginOptions & T = {} as PrefectPluginOptions & T,
): PrefectPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'prefect',
		authConfig: prefectAuthConfig,
		schema: PrefectSchema,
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
			ctx: KeyBuilderContext<PrefectPluginOptions, typeof prefectAuthConfig>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key : undefined);
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('prefect', 'api_key');
			const workspace =
				(await storedValue(() => ctx.keys?.get_workspace?.())) ??
				(fallback ? options.workspace : undefined);
			if (!workspace || /[^!-~]/.test(workspace))
				throw new AuthMissingError('prefect', 'workspace');
			return JSON.stringify({ key, workspace });
		},
	};
}
