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
import { PipefySchema } from './schema';

export const pipefyAuthConfig = {
	api_key: { account: ['client_id'] as const },
} as const satisfies PluginAuthConfig;

export type PipefyPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	clientId?: string;
	hooks?: PipefyPlugin<PipefyPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type PipefyContext = CorsairPluginContext<
	typeof PipefySchema,
	PipefyPluginOptions,
	undefined,
	typeof pipefyAuthConfig
>;
export type PipefyBoundEndpoints = BindEndpoints<typeof endpoints>;
export type PipefyPlugin<T extends PipefyPluginOptions> = CorsairPlugin<
	'pipefy',
	typeof PipefySchema,
	typeof endpoints,
	never,
	T,
	'api_key',
	typeof pipefyAuthConfig
>;

export { endpointSchemas as pipefyEndpointSchemas };
export {
	pipefyEndpointInputSchemas,
	pipefyEndpointOutputSchemas,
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

export function pipefy<const T extends PipefyPluginOptions>(
	incoming: PipefyPluginOptions & T = {} as PipefyPluginOptions & T,
): PipefyPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'pipefy',
		authConfig: pipefyAuthConfig,
		schema: PipefySchema,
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
			ctx: KeyBuilderContext<PipefyPluginOptions, typeof pipefyAuthConfig>,
			source,
		) => {
			// Options are for a single-tenant setup; a stored account always wins.
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key : undefined);
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('pipefy', 'api_key');
			const clientId =
				(await storedValue(() => ctx.keys?.get_client_id?.())) ??
				(fallback ? options.clientId : undefined);
			if (!clientId || /[^!-~]/.test(clientId))
				throw new AuthMissingError('pipefy', 'client_id');
			return JSON.stringify({ key, clientId });
		},
	};
}
