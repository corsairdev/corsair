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
import { VwoSchema } from './schema';

export const vwoAuthConfig = {
	api_key: { account: [] as const },
} as const satisfies PluginAuthConfig;

export type VwoPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	hooks?: VwoPlugin<VwoPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type VwoContext = CorsairPluginContext<
	typeof VwoSchema,
	VwoPluginOptions,
	undefined,
	typeof vwoAuthConfig
>;
export type VwoBoundEndpoints = BindEndpoints<typeof endpoints>;
export type VwoPlugin<T extends VwoPluginOptions> = CorsairPlugin<
	'vwo',
	typeof VwoSchema,
	typeof endpoints,
	never,
	T,
	'api_key',
	typeof vwoAuthConfig
>;

export { endpointSchemas as vwoEndpointSchemas };
export {
	vwoEndpointInputSchemas,
	vwoEndpointOutputSchemas,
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

export function vwo<const T extends VwoPluginOptions>(
	incoming: VwoPluginOptions & T = {} as VwoPluginOptions & T,
): VwoPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'vwo',
		authConfig: vwoAuthConfig,
		schema: VwoSchema,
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
			ctx: KeyBuilderContext<VwoPluginOptions, typeof vwoAuthConfig>,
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
				throw new AuthMissingError('vwo', 'api_key');
			return JSON.stringify({ key });
		},
	};
}
