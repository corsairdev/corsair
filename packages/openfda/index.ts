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
	openfdaEndpointMeta,
	openfdaEndpointSchemas,
	openfdaEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { OpenFdaSchema } from './schema';

export { openfdaEndpointMeta, openfdaEndpointSchemas };
export type {
	OpenFdaEndpointInputs,
	OpenFdaEndpointOutputs,
} from './endpoints';
export {
	openfdaEndpointInputSchemas,
	openfdaEndpointOutputSchemas,
} from './endpoints/types';

export const openfdaAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;
export type OpenFdaPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** A free openFDA key. Calls work without one, with a daily limit of 1,000 for each IP address. */
	key?: string;
	hooks?: OpenFdaPlugin<OpenFdaPluginOptions>['hooks'];
	permissions?: PluginPermissionsConfig<typeof openfdaEndpoints>;
	errorHandlers?: CorsairErrorHandler;
};
export type OpenFdaContext = CorsairPluginContext<
	typeof OpenFdaSchema,
	OpenFdaPluginOptions,
	undefined,
	typeof openfdaAuthConfig
>;
export type OpenFdaBoundEndpoints = BindEndpoints<typeof openfdaEndpoints>;
export type OpenFdaPlugin<T extends OpenFdaPluginOptions> = CorsairPlugin<
	'openfda',
	typeof OpenFdaSchema,
	typeof openfdaEndpoints,
	{},
	T,
	'api_key',
	typeof openfdaAuthConfig
>;

export function openfda<const T extends OpenFdaPluginOptions>(
	incoming: OpenFdaPluginOptions & T = {} as OpenFdaPluginOptions & T,
): OpenFdaPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'openfda',
		authConfig: openfdaAuthConfig,
		keyBuilder: async (
			ctx: KeyBuilderContext<OpenFdaPluginOptions, typeof openfdaAuthConfig>,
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
			// No key is fine. openFDA then counts calls by IP address.
			if (key == null) return '';
			if (!/^[!-9;-~]+$/.test(key))
				throw new AuthMissingError('openfda', 'api_key');
			return key;
		},
		schema: OpenFdaSchema,
		options,
		hooks: options.hooks,
		endpoints: openfdaEndpoints,
		webhooks: {},
		endpointSchemas: openfdaEndpointSchemas,
		endpointMeta: openfdaEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof openfdaEndpoints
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
