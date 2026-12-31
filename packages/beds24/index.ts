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
import { Beds24Schema } from './schema';

export const beds24AuthConfig = {
	api_key: { account: [] as const },
} as const satisfies PluginAuthConfig;

export type Beds24PluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	hooks?: Beds24Plugin<Beds24PluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type Beds24Context = CorsairPluginContext<
	typeof Beds24Schema,
	Beds24PluginOptions,
	undefined,
	typeof beds24AuthConfig
>;
export type Beds24BoundEndpoints = BindEndpoints<typeof endpoints>;
export type Beds24Plugin<T extends Beds24PluginOptions> = CorsairPlugin<
	'beds24',
	typeof Beds24Schema,
	typeof endpoints,
	never,
	T,
	'api_key',
	typeof beds24AuthConfig
>;

export { endpointSchemas as beds24EndpointSchemas };
export {
	beds24EndpointInputSchemas,
	beds24EndpointOutputSchemas,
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

export function beds24<const T extends Beds24PluginOptions>(
	incoming: Beds24PluginOptions & T = {} as Beds24PluginOptions & T,
): Beds24Plugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'beds24',
		authConfig: beds24AuthConfig,
		schema: Beds24Schema,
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
			ctx: KeyBuilderContext<Beds24PluginOptions, typeof beds24AuthConfig>,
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
				throw new AuthMissingError('beds24', 'api_key');
			return JSON.stringify({ key });
		},
	};
}
