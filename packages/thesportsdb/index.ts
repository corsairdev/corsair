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
import {
	theSportsDBEndpointMeta,
	theSportsDBEndpointSchemas,
	theSportsDBEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { TheSportsDBSchema } from './schema';

export { theSportsDBEndpointMeta, theSportsDBEndpointSchemas };
export type {
	TheSportsDBEndpointInputs,
	TheSportsDBEndpointOutputs,
} from './endpoints';
export {
	theSportsDBEndpointInputSchemas,
	theSportsDBEndpointOutputSchemas,
} from './endpoints/types';

export const theSportsDBAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;
export type TheSportsDBPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** A Premium API key of TheSportsDB, from your profile page there. */
	key?: string;
	hooks?: TheSportsDBPlugin<TheSportsDBPluginOptions>['hooks'];
	permissions?: PluginPermissionsConfig<typeof theSportsDBEndpoints>;
	errorHandlers?: CorsairErrorHandler;
};
export type TheSportsDBContext = CorsairPluginContext<
	typeof TheSportsDBSchema,
	TheSportsDBPluginOptions,
	undefined,
	typeof theSportsDBAuthConfig
>;
export type TheSportsDBBoundEndpoints = BindEndpoints<
	typeof theSportsDBEndpoints
>;
export type TheSportsDBPlugin<T extends TheSportsDBPluginOptions> =
	CorsairPlugin<
		'thesportsdb',
		typeof TheSportsDBSchema,
		typeof theSportsDBEndpoints,
		{},
		T,
		'api_key',
		typeof theSportsDBAuthConfig
	>;

export function thesportsdb<const T extends TheSportsDBPluginOptions>(
	// Without options T is inferred as {}, which every caller may pass. TypeScript cannot check a default against T.
	incoming: TheSportsDBPluginOptions & T = {} as TheSportsDBPluginOptions & T,
): TheSportsDBPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'thesportsdb',
		authConfig: theSportsDBAuthConfig,
		keyBuilder: async (
			ctx: KeyBuilderContext<
				TheSportsDBPluginOptions,
				typeof theSportsDBAuthConfig
			>,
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
			// It becomes part of an address, so nothing but letters and digits gets through.
			if (!key || !/^[\w-]{1,100}$/.test(key))
				throw new AuthMissingError('thesportsdb', 'api_key');
			return key;
		},
		schema: TheSportsDBSchema,
		options,
		hooks: options.hooks,
		endpoints: theSportsDBEndpoints,
		webhooks: {},
		endpointSchemas: theSportsDBEndpointSchemas,
		endpointMeta: theSportsDBEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof theSportsDBEndpoints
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
