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
import { memEndpointsNested } from './endpoints';
import {
	EndpointInputSchemas as Inputs,
	EndpointOutputSchemas as Outputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { MemSchema } from './schema';

export type MemPluginOptions = {
	/** Mem API key, sent as `Authorization: Bearer`. */
	key?: string;
	authType?: PickAuth<'api_key'>;
	hooks?: InternalMemPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof memEndpointsNested>;
};

export const memAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type MemContext = CorsairPluginContext<
	typeof MemSchema,
	MemPluginOptions,
	undefined,
	typeof memAuthConfig
>;

export type MemKeyBuilderContext = KeyBuilderContext<
	MemPluginOptions,
	typeof memAuthConfig
>;

const ids = [
	'collections.create',
	'collections.delete',
	'collections.get',
	'collections.list',
	'collections.search',
	'notes.create',
	'notes.delete',
	'notes.get',
	'notes.list',
	'notes.search',
	'content.save',
] as const;

export const memEndpointSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: Inputs[id], output: Outputs[id] }]),
) as {
	[P in (typeof ids)[number]]: {
		input: (typeof Inputs)[P];
		output: (typeof Outputs)[P];
	};
} satisfies RequiredPluginEndpointSchemas<typeof memEndpointsNested>;

const read = (description: string) =>
	({ riskLevel: 'read', description }) as const;
const write = (description: string) =>
	({ riskLevel: 'write', description }) as const;
const destructive = (description: string) =>
	({ riskLevel: 'destructive', description }) as const;

export const memEndpointMeta = {
	'collections.create': write('Create a collection'),
	'collections.delete': destructive('Delete a collection'),
	'collections.get': read('Read a collection'),
	'collections.list': read('List collections'),
	'collections.search': read('Search collections'),
	'notes.create': write('Create a note'),
	'notes.delete': destructive('Delete a note'),
	'notes.get': read('Read one note'),
	'notes.list': read('List note titles'),
	'notes.search': read('Search note titles'),
	'content.save': write('Ask Mem to remember a piece of content'),
} as const satisfies RequiredPluginEndpointMeta<typeof memEndpointsNested>;

const defaultAuthType: AuthTypes = 'api_key' as const;

export type BaseMemPlugin<T extends MemPluginOptions> = CorsairPlugin<
	'mem',
	typeof MemSchema,
	typeof memEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof memAuthConfig
>;

export type InternalMemPlugin = BaseMemPlugin<MemPluginOptions>;
export type ExternalMemPlugin<T extends MemPluginOptions> = BaseMemPlugin<T>;

export function mem<const T extends MemPluginOptions>(
	incomingOptions: MemPluginOptions & T = {} as MemPluginOptions & T,
): ExternalMemPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'mem',
		authConfig: memAuthConfig,
		schema: MemSchema,
		options,
		hooks: options.hooks,
		endpoints: memEndpointsNested,
		webhooks: {},
		endpointMeta: memEndpointMeta,
		endpointSchemas: memEndpointSchemas,
		errorHandlers: (() => {
			const { DEFAULT: builtInDefault, ...specific } = errorHandlers;
			const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
			return {
				...specific,
				...caller,
				DEFAULT: callerDefault ?? builtInDefault,
			};
		})(),
		keyBuilder: async (ctx: MemKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			// The inline key belongs to the default tenant; a named tenant uses its own stored key.
			if ((ctx.tenantId ?? 'default') === 'default' && options.key?.trim())
				return options.key;
			const stored = await tryGetStoredKey(ctx.keys?.get_api_key);
			if (stored) return stored;
			throw new AuthMissingError('mem', 'api_key');
		},
	} satisfies InternalMemPlugin;
}
