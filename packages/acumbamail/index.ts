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
import { AcumbamailSchema } from './schema';

export const acumbamailAuthConfig = {
	api_key: { account: [] as const },
} as const satisfies PluginAuthConfig;

export type AcumbamailPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	hooks?: AcumbamailPlugin<AcumbamailPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type AcumbamailContext = CorsairPluginContext<
	typeof AcumbamailSchema,
	AcumbamailPluginOptions,
	undefined,
	typeof acumbamailAuthConfig
>;
export type AcumbamailBoundEndpoints = BindEndpoints<typeof endpoints>;
export type AcumbamailPlugin<T extends AcumbamailPluginOptions> = CorsairPlugin<
	'acumbamail',
	typeof AcumbamailSchema,
	typeof endpoints,
	never,
	T,
	'api_key',
	typeof acumbamailAuthConfig
>;

export { endpointSchemas as acumbamailEndpointSchemas };
export {
	acumbamailEndpointInputSchemas,
	acumbamailEndpointOutputSchemas,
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

export function acumbamail<const T extends AcumbamailPluginOptions>(
	incoming: AcumbamailPluginOptions & T = {} as AcumbamailPluginOptions & T,
): AcumbamailPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'acumbamail',
		authConfig: acumbamailAuthConfig,
		schema: AcumbamailSchema,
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
			ctx: KeyBuilderContext<
				AcumbamailPluginOptions,
				typeof acumbamailAuthConfig
			>,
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
				throw new AuthMissingError('acumbamail', 'api_key');
			return JSON.stringify({ key });
		},
	};
}
