import type {
	BindEndpoints,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
} from 'corsair/core';
import {
	pokeapiEndpointMeta,
	pokeapiEndpointSchemas,
	pokeapiEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { PokeApiSchema } from './schema';

export { pokeapiEndpointMeta, pokeapiEndpointSchemas };
export type {
	PokeApiEndpointInputs,
	PokeApiEndpointOutputs,
} from './endpoints';
export {
	pokeapiEndpointInputSchemas,
	pokeapiEndpointOutputSchemas,
} from './endpoints/types';

export type PokeApiPluginOptions = {
	hooks?: PokeApiPlugin<PokeApiPluginOptions>['hooks'];
	permissions?: PluginPermissionsConfig<typeof pokeapiEndpoints>;
	errorHandlers?: CorsairErrorHandler;
};
export type PokeApiContext = CorsairPluginContext<
	typeof PokeApiSchema,
	PokeApiPluginOptions
>;
export type PokeApiBoundEndpoints = BindEndpoints<typeof pokeapiEndpoints>;
export type PokeApiPlugin<T extends PokeApiPluginOptions> = CorsairPlugin<
	'pokeapi',
	typeof PokeApiSchema,
	typeof pokeapiEndpoints,
	{},
	T,
	undefined
>;

export function pokeapi<const T extends PokeApiPluginOptions>(
	options: PokeApiPluginOptions & T = {} as PokeApiPluginOptions & T,
): PokeApiPlugin<T> {
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'pokeapi',
		schema: PokeApiSchema,
		options,
		hooks: options.hooks,
		endpoints: pokeapiEndpoints,
		webhooks: {},
		endpointSchemas: pokeapiEndpointSchemas,
		endpointMeta: pokeapiEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof pokeapiEndpoints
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
