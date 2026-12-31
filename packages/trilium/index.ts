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
import { TriliumSchema } from './schema';

export const triliumAuthConfig = {
	api_key: { account: ['base_url'] as const },
} as const satisfies PluginAuthConfig;

export type TriliumPluginOptions = {
	authType?: PickAuth<'api_key'>;
	baseUrl?: string;
	key?: string;
	hooks?: TriliumPlugin<TriliumPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type TriliumContext = CorsairPluginContext<
	typeof TriliumSchema,
	TriliumPluginOptions,
	undefined,
	typeof triliumAuthConfig
>;
export type TriliumBoundEndpoints = BindEndpoints<typeof endpoints>;
export type TriliumPlugin<T extends TriliumPluginOptions> = CorsairPlugin<
	'trilium',
	typeof TriliumSchema,
	typeof endpoints,
	never,
	T,
	'api_key',
	typeof triliumAuthConfig
>;

export { endpointSchemas as triliumEndpointSchemas };
export {
	triliumEndpointInputSchemas,
	triliumEndpointOutputSchemas,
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

export function trilium<const T extends TriliumPluginOptions>(
	incoming: TriliumPluginOptions & T = {} as TriliumPluginOptions & T,
): TriliumPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'trilium',
		authConfig: triliumAuthConfig,
		schema: TriliumSchema,
		options,
		hooks: options.hooks,
		endpoints,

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
			ctx: KeyBuilderContext<TriliumPluginOptions, typeof triliumAuthConfig>,
			source,
		) => {
			// Options are for a single-tenant setup; a stored account always wins.
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';
			const stored = {
				baseUrl: await storedValue(() => ctx.keys?.get_base_url?.()),
				key: await storedValue(() => ctx.keys?.get_api_key?.()),
			};
			// A key belongs to one server, so options count only when nothing is stored.
			const inline = fallback && Object.values(stored).every((value) => !value);
			const { baseUrl, key } = inline ? options : stored;
			if (!baseUrl || /[^!-~]/.test(baseUrl))
				throw new AuthMissingError('trilium', 'base_url');
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('trilium', 'api_key');
			return JSON.stringify({ baseUrl, key });
		},
	};
}
