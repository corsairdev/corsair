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
import { softrEndpointsNested } from './endpoints';
import {
	EndpointInputSchemas as Inputs,
	EndpointOutputSchemas as Outputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { SoftrSchema } from './schema';

export type SoftrPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Softr personal access token sent as the Softr-Api-Key header. */
	key?: string;
	hooks?: InternalSoftrPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof softrEndpointsNested>;
};

export const softrAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type SoftrContext = CorsairPluginContext<
	typeof SoftrSchema,
	SoftrPluginOptions,
	undefined,
	typeof softrAuthConfig
>;

export type SoftrKeyBuilderContext = KeyBuilderContext<
	SoftrPluginOptions,
	typeof softrAuthConfig
>;

const ids = [
	'databases.list',
	'databases.get',
	'databases.create',
	'databases.update',
	'databases.delete',
	'tables.list',
	'tables.get',
	'tables.create',
	'tables.update',
	'tables.delete',
	'tables.views',
	'fields.get',
	'fields.create',
	'fields.update',
	'fields.delete',
	'records.list',
	'records.get',
	'records.create',
	'records.update',
	'records.delete',
	'records.search',
] as const;

export const softrEndpointSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: Inputs[id], output: Outputs[id] }]),
) as {
	[P in (typeof ids)[number]]: {
		input: (typeof Inputs)[P];
		output: (typeof Outputs)[P];
	};
} satisfies RequiredPluginEndpointSchemas<typeof softrEndpointsNested>;

const read = (description: string) =>
	({ riskLevel: 'read', description }) as const;
const write = (description: string) =>
	({ riskLevel: 'write', description }) as const;
const destroy = (description: string) =>
	({ riskLevel: 'destructive', description }) as const;

export const softrEndpointMeta = {
	'databases.list': read('List Softr databases'),
	'databases.get': read('Get a Softr database'),
	'databases.create': write('Create a Softr database'),
	'databases.update': write('Update a Softr database'),
	'databases.delete': destroy('Delete a Softr database'),
	'tables.list': read('List tables in a database'),
	'tables.get': read('Get a Softr table'),
	'tables.create': write('Create a Softr table'),
	'tables.update': write('Update a Softr table'),
	'tables.delete': destroy('Delete a Softr table'),
	'tables.views': read('List views on a table'),
	'fields.get': read('Get a table field'),
	'fields.create': write('Create a table field'),
	'fields.update': write('Update a table field'),
	'fields.delete': destroy('Delete a table field'),
	'records.list': read('List records in a table'),
	'records.get': read('Get a table record'),
	'records.create': write('Create a table record'),
	'records.update': write('Update a table record'),
	'records.delete': destroy('Delete a table record'),
	'records.search': read('Search records in a table'),
} as const satisfies RequiredPluginEndpointMeta<typeof softrEndpointsNested>;

const defaultAuthType: AuthTypes = 'api_key' as const;

export type BaseSoftrPlugin<T extends SoftrPluginOptions> = CorsairPlugin<
	'softr',
	typeof SoftrSchema,
	typeof softrEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof softrAuthConfig
>;

export type InternalSoftrPlugin = BaseSoftrPlugin<SoftrPluginOptions>;
export type ExternalSoftrPlugin<T extends SoftrPluginOptions> =
	BaseSoftrPlugin<T>;

export function softr<const T extends SoftrPluginOptions>(
	incomingOptions: SoftrPluginOptions & T = {} as SoftrPluginOptions & T,
): ExternalSoftrPlugin<T> {
	const options = {
		...incomingOptions,
		authType: defaultAuthType,
	};
	return {
		id: 'softr',
		authConfig: softrAuthConfig,
		schema: SoftrSchema,
		options,
		hooks: options.hooks,
		endpoints: softrEndpointsNested,
		webhooks: {},
		endpointMeta: softrEndpointMeta,
		endpointSchemas: softrEndpointSchemas,
		errorHandlers: (() => {
			const { DEFAULT: builtInDefault, ...specific } = errorHandlers;
			const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
			return {
				...specific,
				...caller,
				DEFAULT: callerDefault ?? builtInDefault,
			};
		})(),
		keyBuilder: async (ctx: SoftrKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			const stored = await tryGetStoredKey(ctx.keys?.get_api_key);
			if (stored) return stored;
			const fallback =
				ctx.tenantId === 'default' &&
				'hasExplicitAccount' in ctx &&
				ctx.hasExplicitAccount === false;
			if (fallback && options.key?.trim()) return options.key.trim();
			throw new AuthMissingError('softr', 'api_key');
		},
	} satisfies InternalSoftrPlugin;
}
