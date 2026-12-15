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
import { xataEndpointsNested } from './endpoints';
import {
	EndpointInputSchemas as Inputs,
	EndpointOutputSchemas as Outputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { XataSchema } from './schema';

export type XataPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Xata API key. Sent as a Bearer token. */
	key?: string;
	hooks?: InternalXataPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof xataEndpointsNested>;
};

export const xataAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type XataContext = CorsairPluginContext<
	typeof XataSchema,
	XataPluginOptions,
	undefined,
	typeof xataAuthConfig
>;

export type XataKeyBuilderContext = KeyBuilderContext<
	XataPluginOptions,
	typeof xataAuthConfig
>;

const ids = [
	'organizations.get',
	'organizations.update',
	'organizations.limits',
	'organizations.keys',
	'catalog.regions',
	'catalog.images',
	'catalog.extensions',
	'catalog.instanceTypes',
] as const;

export const xataEndpointSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: Inputs[id], output: Outputs[id] }]),
) as {
	[P in (typeof ids)[number]]: {
		input: (typeof Inputs)[P];
		output: (typeof Outputs)[P];
	};
} satisfies RequiredPluginEndpointSchemas<typeof xataEndpointsNested>;

const read = (description: string) =>
	({ riskLevel: 'read', description }) as const;
const write = (description: string) =>
	({ riskLevel: 'write', description }) as const;

export const xataEndpointMeta = {
	'organizations.get': read('Read a Xata organization'),
	'organizations.update': write('Rename a Xata organization'),
	'organizations.limits': read('Read project resource limits'),
	'organizations.keys': read('List organization API key names'),
	'catalog.regions': read('List regions available to an organization'),
	'catalog.images': read('List database images available to an organization'),
	'catalog.extensions': read('List extensions for a database image'),
	'catalog.instanceTypes': read('List instance types in a region'),
} as const satisfies RequiredPluginEndpointMeta<typeof xataEndpointsNested>;

const defaultAuthType: AuthTypes = 'api_key' as const;

export type BaseXataPlugin<T extends XataPluginOptions> = CorsairPlugin<
	'xata',
	typeof XataSchema,
	typeof xataEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof xataAuthConfig
>;

export type InternalXataPlugin = BaseXataPlugin<XataPluginOptions>;
export type ExternalXataPlugin<T extends XataPluginOptions> = BaseXataPlugin<T>;

export function xata<const T extends XataPluginOptions>(
	incomingOptions: XataPluginOptions & T = {} as XataPluginOptions & T,
): ExternalXataPlugin<T> {
	const options = { ...incomingOptions, authType: defaultAuthType };
	return {
		id: 'xata',
		authConfig: xataAuthConfig,
		schema: XataSchema,
		options,
		hooks: options.hooks,
		endpoints: xataEndpointsNested,
		webhooks: {},
		endpointMeta: xataEndpointMeta,
		endpointSchemas: xataEndpointSchemas,
		errorHandlers: (() => {
			const { DEFAULT: builtInDefault, ...specific } = errorHandlers;
			const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
			return {
				...specific,
				...caller,
				DEFAULT: callerDefault ?? builtInDefault,
			};
		})(),
		keyBuilder: async (ctx: XataKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			if (options.key?.trim()) return options.key.trim();
			const stored = await tryGetStoredKey(ctx.keys?.get_api_key);
			if (stored) return stored;
			throw new AuthMissingError('xata', 'api_key');
		},
	} satisfies InternalXataPlugin;
}
