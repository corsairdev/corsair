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
import { GandiSchema } from './schema';

export const gandiAuthConfig = {
	api_key: { account: ['environment'] as const },
} as const satisfies PluginAuthConfig;

export type GandiPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	environment?: string;
	hooks?: GandiPlugin<GandiPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type GandiContext = CorsairPluginContext<
	typeof GandiSchema,
	GandiPluginOptions,
	undefined,
	typeof gandiAuthConfig
>;
export type GandiBoundEndpoints = BindEndpoints<typeof endpoints>;
export type GandiPlugin<T extends GandiPluginOptions> = CorsairPlugin<
	'gandi',
	typeof GandiSchema,
	typeof endpoints,
	never,
	T,
	'api_key',
	typeof gandiAuthConfig
>;

export { endpointSchemas as gandiEndpointSchemas };
export {
	gandiEndpointInputSchemas,
	gandiEndpointOutputSchemas,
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

export function gandi<const T extends GandiPluginOptions>(
	incoming: GandiPluginOptions & T = {} as GandiPluginOptions & T,
): GandiPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'gandi',
		authConfig: gandiAuthConfig,
		schema: GandiSchema,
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
			ctx: KeyBuilderContext<GandiPluginOptions, typeof gandiAuthConfig>,
			source,
		) => {
			// Options are for a single-tenant setup; a stored account always wins.
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';
			const stored = await storedValue(() => ctx.keys?.get_api_key?.());
			// Everything comes from where the key is, so it belongs to one account.
			const own = fallback && stored === undefined ? options : undefined;
			const key = stored ?? own?.key;
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('gandi', 'api_key');
			const environment = own
				? own.environment
				: await storedValue(() => ctx.keys?.get_environment?.());
			if (environment && /[^!-~]/.test(environment))
				throw new AuthMissingError('gandi', 'environment');
			return JSON.stringify({ key, environment });
		},
	};
}
