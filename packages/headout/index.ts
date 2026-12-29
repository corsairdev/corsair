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
import { headoutEndpointsNested } from './endpoints';
import {
	EndpointInputSchemas as Inputs,
	EndpointOutputSchemas as Outputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { HeadoutSchema } from './schema';

export type HeadoutPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Partner API key. */
	key?: string;
	hooks?: InternalHeadoutPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof headoutEndpointsNested>;
};

export const headoutAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type HeadoutContext = CorsairPluginContext<
	typeof HeadoutSchema,
	HeadoutPluginOptions,
	undefined,
	typeof headoutAuthConfig
>;

export type HeadoutKeyBuilderContext = KeyBuilderContext<
	HeadoutPluginOptions,
	typeof headoutAuthConfig
>;

const ids = [
	'cities.list',
	'categories.list',
	'collections.list',
	'subcategories.list',
	'products.list',
	'products.get',
	'products.byCategory',
	'inventory.list',
] as const;

export const headoutEndpointSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: Inputs[id], output: Outputs[id] }]),
) as {
	[P in (typeof ids)[number]]: {
		input: (typeof Inputs)[P];
		output: (typeof Outputs)[P];
	};
} satisfies RequiredPluginEndpointSchemas<typeof headoutEndpointsNested>;

const read = (description: string) =>
	({ riskLevel: 'read', description }) as const;

export const headoutEndpointMeta = {
	'cities.list': read('List cities'),
	'categories.list': read('List categories for a city'),
	'collections.list': read('List collections for a city'),
	'subcategories.list': read('List subcategories for a city'),
	'products.list': read('List products for a city'),
	'products.get': read('Read one product by id'),
	'products.byCategory': read('List products in a category'),
	'inventory.list': read('List inventory slots for a variant'),
} as const satisfies RequiredPluginEndpointMeta<typeof headoutEndpointsNested>;

const defaultAuthType: AuthTypes = 'api_key' as const;

export type BaseHeadoutPlugin<T extends HeadoutPluginOptions> = CorsairPlugin<
	'headout',
	typeof HeadoutSchema,
	typeof headoutEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof headoutAuthConfig
>;

export type InternalHeadoutPlugin = BaseHeadoutPlugin<HeadoutPluginOptions>;
export type ExternalHeadoutPlugin<T extends HeadoutPluginOptions> =
	BaseHeadoutPlugin<T>;

export function headout<const T extends HeadoutPluginOptions>(
	incomingOptions: HeadoutPluginOptions & T = {} as HeadoutPluginOptions & T,
): ExternalHeadoutPlugin<T> {
	const options = {
		...incomingOptions,
		authType: defaultAuthType,
	};
	return {
		id: 'headout',
		authConfig: headoutAuthConfig,
		schema: HeadoutSchema,
		options,
		hooks: options.hooks,
		endpoints: headoutEndpointsNested,
		webhooks: {},
		endpointMeta: headoutEndpointMeta,
		endpointSchemas: headoutEndpointSchemas,
		errorHandlers: (() => {
			const { DEFAULT: builtInDefault, ...specific } = errorHandlers;
			const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
			return {
				...specific,
				...caller,
				DEFAULT: callerDefault ?? builtInDefault,
			};
		})(),
		keyBuilder: async (ctx: HeadoutKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			if (options.key?.trim()) return options.key.trim();
			const stored = await tryGetStoredKey(ctx.keys?.get_api_key);
			if (stored) return stored;
			throw new AuthMissingError('headout', 'api_key');
		},
	} satisfies InternalHeadoutPlugin;
}
