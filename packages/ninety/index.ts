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
import { NinetySchema } from './schema';

export const ninetyAuthConfig = {
	api_key: { account: [] as const },
} as const satisfies PluginAuthConfig;

export type NinetyPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	hooks?: NinetyPlugin<NinetyPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type NinetyContext = CorsairPluginContext<
	typeof NinetySchema,
	NinetyPluginOptions,
	undefined,
	typeof ninetyAuthConfig
>;
export type NinetyBoundEndpoints = BindEndpoints<typeof endpoints>;
export type NinetyPlugin<T extends NinetyPluginOptions> = CorsairPlugin<
	'ninety',
	typeof NinetySchema,
	typeof endpoints,
	never,
	T,
	'api_key',
	typeof ninetyAuthConfig
>;

export { endpointSchemas as ninetyEndpointSchemas };
export {
	ninetyEndpointInputSchemas,
	ninetyEndpointOutputSchemas,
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

export function ninety<const T extends NinetyPluginOptions>(
	incoming: NinetyPluginOptions & T = {} as NinetyPluginOptions & T,
): NinetyPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'ninety',
		authConfig: ninetyAuthConfig,
		schema: NinetySchema,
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
			ctx: KeyBuilderContext<NinetyPluginOptions, typeof ninetyAuthConfig>,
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
				throw new AuthMissingError('ninety', 'api_key');
			return JSON.stringify({ key });
		},
	};
}
