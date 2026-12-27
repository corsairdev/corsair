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
import { InstapageSchema } from './schema';

export const instapageAuthConfig = {
	api_key: { account: [] as const },
} as const satisfies PluginAuthConfig;

export type InstapagePluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	hooks?: InstapagePlugin<InstapagePluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type InstapageContext = CorsairPluginContext<
	typeof InstapageSchema,
	InstapagePluginOptions,
	undefined,
	typeof instapageAuthConfig
>;
export type InstapageBoundEndpoints = BindEndpoints<typeof endpoints>;
export type InstapagePlugin<T extends InstapagePluginOptions> = CorsairPlugin<
	'instapage',
	typeof InstapageSchema,
	typeof endpoints,
	never,
	T,
	'api_key',
	typeof instapageAuthConfig
>;

export { endpointSchemas as instapageEndpointSchemas };
export {
	instapageEndpointInputSchemas,
	instapageEndpointOutputSchemas,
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

export function instapage<const T extends InstapagePluginOptions>(
	incoming: InstapagePluginOptions & T = {} as InstapagePluginOptions & T,
): InstapagePlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'instapage',
		authConfig: instapageAuthConfig,
		schema: InstapageSchema,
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
				InstapagePluginOptions,
				typeof instapageAuthConfig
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
				throw new AuthMissingError('instapage', 'api_key');
			return JSON.stringify({ key });
		},
	};
}
