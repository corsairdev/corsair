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
import { RunwareSchema } from './schema';

export const runwareAuthConfig = {
	api_key: { account: [] as const },
} as const satisfies PluginAuthConfig;

export type RunwarePluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	hooks?: RunwarePlugin<RunwarePluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type RunwareContext = CorsairPluginContext<
	typeof RunwareSchema,
	RunwarePluginOptions,
	undefined,
	typeof runwareAuthConfig
>;
export type RunwareBoundEndpoints = BindEndpoints<typeof endpoints>;
export type RunwarePlugin<T extends RunwarePluginOptions> = CorsairPlugin<
	'runware',
	typeof RunwareSchema,
	typeof endpoints,
	never,
	T,
	'api_key',
	typeof runwareAuthConfig
>;

export { endpointSchemas as runwareEndpointSchemas };
export {
	runwareEndpointInputSchemas,
	runwareEndpointOutputSchemas,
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

export function runware<const T extends RunwarePluginOptions>(
	incoming: RunwarePluginOptions & T = {} as RunwarePluginOptions & T,
): RunwarePlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'runware',
		authConfig: runwareAuthConfig,
		schema: RunwareSchema,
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
			ctx: KeyBuilderContext<RunwarePluginOptions, typeof runwareAuthConfig>,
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
				throw new AuthMissingError('runware', 'api_key');
			return JSON.stringify({ key });
		},
	};
}
