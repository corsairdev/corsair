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
import { ArgoCDSchema } from './schema';

export const argocdAuthConfig = {
	api_key: { account: ['base_url'] },
} as const satisfies PluginAuthConfig;

export type ArgoCDPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	baseUrl?: string;
	hooks?: ArgoCDPlugin<ArgoCDPluginOptions>['hooks'];

	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type ArgoCDContext = CorsairPluginContext<
	typeof ArgoCDSchema,
	ArgoCDPluginOptions,
	undefined,
	typeof argocdAuthConfig
>;
export type ArgoCDBoundEndpoints = BindEndpoints<typeof endpoints>;
export type ArgoCDPlugin<T extends ArgoCDPluginOptions> = CorsairPlugin<
	'argocd',
	typeof ArgoCDSchema,
	typeof endpoints,
	{},
	T,
	'api_key',
	typeof argocdAuthConfig
>;

export { endpointSchemas as argocdEndpointSchemas };
export {
	argocdEndpointInputSchemas,
	argocdEndpointOutputSchemas,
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

export function argocd<const T extends ArgoCDPluginOptions>(
	incoming: ArgoCDPluginOptions & T = {} as ArgoCDPluginOptions & T,
): ArgoCDPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'argocd',
		authConfig: argocdAuthConfig,
		schema: ArgoCDSchema,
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
			ctx: KeyBuilderContext<ArgoCDPluginOptions, typeof argocdAuthConfig>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key?.trim() : undefined);
			if (!key || /[\r\n]/.test(key))
				throw new AuthMissingError('argocd', 'api_key');
			const baseUrl =
				(await storedValue(() => ctx.keys?.get_base_url?.())) ??
				(fallback ? options.baseUrl?.trim() : undefined);
			if (!baseUrl || /[\r\n]/.test(baseUrl))
				throw new AuthMissingError('argocd', 'base_url');
			return JSON.stringify({ key, baseUrl });
		},
	};
}
