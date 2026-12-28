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
import { LittlegreenlightSchema } from './schema';

export const littlegreenlightAuthConfig = {
	api_key: { account: [] as const },
} as const satisfies PluginAuthConfig;

export type LittlegreenlightPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	hooks?: LittlegreenlightPlugin<LittlegreenlightPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type LittlegreenlightContext = CorsairPluginContext<
	typeof LittlegreenlightSchema,
	LittlegreenlightPluginOptions,
	undefined,
	typeof littlegreenlightAuthConfig
>;
export type LittlegreenlightBoundEndpoints = BindEndpoints<typeof endpoints>;
export type LittlegreenlightPlugin<T extends LittlegreenlightPluginOptions> =
	CorsairPlugin<
		'littlegreenlight',
		typeof LittlegreenlightSchema,
		typeof endpoints,
		never,
		T,
		'api_key',
		typeof littlegreenlightAuthConfig
	>;

export { endpointSchemas as littlegreenlightEndpointSchemas };
export {
	littlegreenlightEndpointInputSchemas,
	littlegreenlightEndpointOutputSchemas,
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

export function littlegreenlight<const T extends LittlegreenlightPluginOptions>(
	incoming: LittlegreenlightPluginOptions &
		T = {} as LittlegreenlightPluginOptions & T,
): LittlegreenlightPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'littlegreenlight',
		authConfig: littlegreenlightAuthConfig,
		schema: LittlegreenlightSchema,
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
				LittlegreenlightPluginOptions,
				typeof littlegreenlightAuthConfig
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
				throw new AuthMissingError('littlegreenlight', 'api_key');
			return JSON.stringify({ key });
		},
	};
}
