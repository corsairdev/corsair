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
import {
	unstructuredEndpointMeta,
	unstructuredEndpointSchemas,
	unstructuredEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { UnstructuredSchema } from './schema';

export const unstructuredAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type UnstructuredPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	hooks?: UnstructuredPlugin<UnstructuredPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof unstructuredEndpoints>;
};

export type UnstructuredContext = CorsairPluginContext<
	typeof UnstructuredSchema,
	UnstructuredPluginOptions,
	undefined,
	typeof unstructuredAuthConfig
>;
export type UnstructuredBoundEndpoints = BindEndpoints<
	typeof unstructuredEndpoints
>;

export type UnstructuredPlugin<T extends UnstructuredPluginOptions> =
	CorsairPlugin<
		'unstructured',
		typeof UnstructuredSchema,
		typeof unstructuredEndpoints,
		{},
		T,
		'api_key',
		typeof unstructuredAuthConfig
	>;

export { unstructuredEndpointSchemas };

export function unstructured<const T extends UnstructuredPluginOptions>(
	incoming: UnstructuredPluginOptions & T = {} as UnstructuredPluginOptions & T,
): UnstructuredPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'unstructured',
		authConfig: unstructuredAuthConfig,
		schema: UnstructuredSchema,
		options,
		hooks: options.hooks,
		endpoints: unstructuredEndpoints,
		webhooks: {},
		endpointMeta: unstructuredEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof unstructuredEndpoints
		>,
		endpointSchemas: unstructuredEndpointSchemas,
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
				UnstructuredPluginOptions,
				typeof unstructuredAuthConfig
			>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			let stored: string | null | undefined;
			try {
				stored = await ctx.keys?.get_api_key?.();
			} catch (error) {
				if (!(error instanceof Error && /no dek found/i.test(error.message)))
					throw error;
			}
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			const key = stored ?? (fallback ? options.key : undefined);
			if (!key?.trim() || /[\r\n]/.test(key))
				throw new AuthMissingError('unstructured', 'api_key');
			return key.trim();
		},
	};
}
export {
	unstructuredEndpointInputSchemas,
	unstructuredEndpointOutputSchemas,
} from './endpoints/types';
