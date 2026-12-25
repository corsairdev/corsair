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
import { SnovioSchema } from './schema';

export const snovioAuthConfig = {
	api_key: { account: ['client_id', 'client_secret'] as const },
} as const satisfies PluginAuthConfig;

export type SnovioPluginOptions = {
	authType?: PickAuth<'api_key'>;
	clientId?: string;
	clientSecret?: string;
	hooks?: SnovioPlugin<SnovioPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type SnovioContext = CorsairPluginContext<
	typeof SnovioSchema,
	SnovioPluginOptions,
	undefined,
	typeof snovioAuthConfig
>;
export type SnovioBoundEndpoints = BindEndpoints<typeof endpoints>;
export type SnovioPlugin<T extends SnovioPluginOptions> = CorsairPlugin<
	'snovio',
	typeof SnovioSchema,
	typeof endpoints,
	never,
	T,
	'api_key',
	typeof snovioAuthConfig
>;

export { endpointSchemas as snovioEndpointSchemas };
export {
	snovioEndpointInputSchemas,
	snovioEndpointOutputSchemas,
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

export function snovio<const T extends SnovioPluginOptions>(
	incoming: SnovioPluginOptions & T = {} as SnovioPluginOptions & T,
): SnovioPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'snovio',
		authConfig: snovioAuthConfig,
		schema: SnovioSchema,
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
			ctx: KeyBuilderContext<SnovioPluginOptions, typeof snovioAuthConfig>,
			source,
		) => {
			// Options are for a single-tenant setup; a stored account always wins.
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';
			const clientId =
				(await storedValue(() => ctx.keys?.get_client_id?.())) ??
				(fallback ? options.clientId : undefined);
			if (!clientId || /[^!-~]/.test(clientId))
				throw new AuthMissingError('snovio', 'client_id');
			const clientSecret =
				(await storedValue(() => ctx.keys?.get_client_secret?.())) ??
				(fallback ? options.clientSecret : undefined);
			if (!clientSecret || /[^!-~]/.test(clientSecret))
				throw new AuthMissingError('snovio', 'client_secret');
			return JSON.stringify({ clientId, clientSecret });
		},
	};
}
