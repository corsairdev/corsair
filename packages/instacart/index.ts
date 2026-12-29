import type {
	AuthTypes,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	KeyBuilderContext,
	PickAuth,
	PluginAuthConfig,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import { tryGetStoredKey } from './client';
import { instacartEndpointsNested } from './endpoints';
import {
	EndpointInputSchemas as Inputs,
	EndpointOutputSchemas as Outputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { InstacartSchema } from './schema';

export type InstacartPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Secret API key. */
	key?: string;
	hooks?: InternalInstacartPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof instacartEndpointsNested>;
};

export const instacartAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type InstacartContext = CorsairPluginContext<
	typeof InstacartSchema,
	InstacartPluginOptions,
	undefined,
	typeof instacartAuthConfig
>;

export type InstacartKeyBuilderContext = KeyBuilderContext<
	InstacartPluginOptions,
	typeof instacartAuthConfig
>;

const ids = [
	'recipes.create',
	'lists.create',
	'links.create',
	'retailers.list',
] as const;

export const instacartEndpointSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: Inputs[id], output: Outputs[id] }]),
) as {
	[P in (typeof ids)[number]]: {
		input: (typeof Inputs)[P];
		output: (typeof Outputs)[P];
	};
} satisfies RequiredPluginEndpointSchemas<typeof instacartEndpointsNested>;

const read = (description: string) =>
	({ riskLevel: 'read', description }) as const;
const write = (description: string) =>
	({ riskLevel: 'write', description }) as const;

export const instacartEndpointMeta = {
	'recipes.create': write('Create an Instacart recipe page'),
	'lists.create': write('Create an Instacart shopping list page'),
	'links.create': write('Create an Instacart recipe link'),
	'retailers.list': read('List nearby Instacart retailers'),
} as const satisfies RequiredPluginEndpointMeta<
	typeof instacartEndpointsNested
>;

const defaultAuthType: AuthTypes = 'api_key' as const;

export type BaseInstacartPlugin<T extends InstacartPluginOptions> =
	CorsairPlugin<
		'instacart',
		typeof InstacartSchema,
		typeof instacartEndpointsNested,
		{},
		T,
		typeof defaultAuthType,
		typeof instacartAuthConfig
	>;

export type InternalInstacartPlugin =
	BaseInstacartPlugin<InstacartPluginOptions>;
export type ExternalInstacartPlugin<T extends InstacartPluginOptions> =
	BaseInstacartPlugin<T>;

export function instacart<const T extends InstacartPluginOptions>(
	incomingOptions: InstacartPluginOptions & T = {} as InstacartPluginOptions &
		T,
): ExternalInstacartPlugin<T> {
	const options = {
		...incomingOptions,
		authType: defaultAuthType,
	};
	return {
		id: 'instacart',
		authConfig: instacartAuthConfig,
		schema: InstacartSchema,
		options,
		hooks: options.hooks,
		endpoints: instacartEndpointsNested,
		webhooks: {},
		endpointMeta: instacartEndpointMeta,
		endpointSchemas: instacartEndpointSchemas,
		errorHandlers: (() => {
			const { DEFAULT: builtInDefault, ...specific } = errorHandlers;
			const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
			return {
				...specific,
				...caller,
				DEFAULT: callerDefault ?? builtInDefault,
			};
		})(),
		keyBuilder: async (ctx: InstacartKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			if (options.key?.trim()) return options.key.trim();
			const stored = await tryGetStoredKey(ctx.keys?.get_api_key);
			if (stored) return stored;
			throw new AuthMissingError('instacart', 'api_key');
		},
	} satisfies InternalInstacartPlugin;
}
