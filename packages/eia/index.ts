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
import { eiaEndpointMeta, eiaEndpointSchemas, eiaEndpoints } from './endpoints';
import { errorHandlers } from './error-handlers';
import { EiaSchema } from './schema';

export { eiaEndpointMeta, eiaEndpointSchemas };
export type { EiaEndpointInputs, EiaEndpointOutputs } from './endpoints';
export {
	eiaEndpointInputSchemas,
	eiaEndpointOutputSchemas,
} from './endpoints/types';

export const eiaAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;
export type EiaPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** A free API key of EIA, from eia.gov/opendata/register.php. */
	key?: string;
	hooks?: EiaPlugin<EiaPluginOptions>['hooks'];
	permissions?: PluginPermissionsConfig<typeof eiaEndpoints>;
	errorHandlers?: CorsairErrorHandler;
};
export type EiaContext = CorsairPluginContext<
	typeof EiaSchema,
	EiaPluginOptions,
	undefined,
	typeof eiaAuthConfig
>;
export type EiaBoundEndpoints = BindEndpoints<typeof eiaEndpoints>;
export type EiaPlugin<T extends EiaPluginOptions> = CorsairPlugin<
	'eia',
	typeof EiaSchema,
	typeof eiaEndpoints,
	{},
	T,
	'api_key',
	typeof eiaAuthConfig
>;

export function eia<const T extends EiaPluginOptions>(
	// Without options T is inferred as {}, which every caller may pass. TypeScript cannot check a default against T.
	incoming: EiaPluginOptions & T = {} as EiaPluginOptions & T,
): EiaPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'eia',
		authConfig: eiaAuthConfig,
		keyBuilder: async (
			ctx: KeyBuilderContext<EiaPluginOptions, typeof eiaAuthConfig>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			let saved: string | null | undefined;
			try {
				saved = await ctx.keys?.get_api_key?.();
			} catch (error) {
				if (!(error instanceof Error && /no dek found/i.test(error.message)))
					throw error;
			}
			// The option is for the default account only. A named account never borrows it.
			const isDefault =
				ctx.tenantId === 'default' &&
				'hasExplicitAccount' in ctx &&
				ctx.hasExplicitAccount === false;
			const key = saved ?? (isDefault ? options.key : undefined);
			if (!key || !/^[\w-]{8,100}$/.test(key))
				throw new AuthMissingError('eia', 'api_key');
			return key;
		},
		schema: EiaSchema,
		options,
		hooks: options.hooks,
		endpoints: eiaEndpoints,
		webhooks: {},
		endpointSchemas: eiaEndpointSchemas,
		endpointMeta: eiaEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof eiaEndpoints
		>,
		errorHandlers: {
			...caller,
			...Object.fromEntries(
				Object.entries(specific).filter(([id]) => !Object.hasOwn(caller, id)),
			),
			DEFAULT: callerDefault ?? DEFAULT,
		},
	};
}
