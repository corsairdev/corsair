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
import { breezeEndpointsNested } from './endpoints';
import {
	EndpointInputSchemas as Inputs,
	EndpointOutputSchemas as Outputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { BreezeSchema } from './schema';

export type BreezePluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Breeze API token from the account profile. */
	key?: string;
	hooks?: InternalBreezePlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof breezeEndpointsNested>;
};

export const breezeAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type BreezeContext = CorsairPluginContext<
	typeof BreezeSchema,
	BreezePluginOptions,
	undefined,
	typeof breezeAuthConfig
>;

export type BreezeKeyBuilderContext = KeyBuilderContext<
	BreezePluginOptions,
	typeof breezeAuthConfig
>;

const ids = [
	'projects.list',
	'projects.get',
	'projects.create',
	'projects.delete',
	'projects.archive',
	'projects.people',
	'projects.addPeople',
	'projects.removePerson',
	'workspaces.list',
	'workspaces.get',
	'workspaces.create',
	'workspaces.delete',
	'cards.list',
	'cards.get',
	'cards.create',
	'cards.delete',
	'cards.move',
	'lists.create',
] as const;

export const breezeEndpointSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: Inputs[id], output: Outputs[id] }]),
) as {
	[P in (typeof ids)[number]]: {
		input: (typeof Inputs)[P];
		output: (typeof Outputs)[P];
	};
} satisfies RequiredPluginEndpointSchemas<typeof breezeEndpointsNested>;

const read = (description: string) =>
	({ riskLevel: 'read', description }) as const;
const write = (description: string) =>
	({ riskLevel: 'write', description }) as const;
const gone = (description: string) =>
	({ riskLevel: 'destructive', description }) as const;

export const breezeEndpointMeta = {
	'projects.list': read('List Breeze projects'),
	'projects.get': read('Get a Breeze project'),
	'projects.create': write('Create a Breeze project'),
	'projects.delete': gone('Delete a Breeze project'),
	'projects.archive': write('Archive a Breeze project'),
	'projects.people': read('List people on a project'),
	'projects.addPeople': write('Invite people to a project'),
	'projects.removePerson': gone('Remove a person from a project'),
	'workspaces.list': read('List Breeze workspaces'),
	'workspaces.get': read('Get a Breeze workspace'),
	'workspaces.create': write('Create a Breeze workspace'),
	'workspaces.delete': gone('Delete a Breeze workspace'),
	'cards.list': read('List cards on a project'),
	'cards.get': read('Get a Breeze card'),
	'cards.create': write('Create a Breeze card'),
	'cards.delete': gone('Delete a Breeze card'),
	'cards.move': write('Move a Breeze card'),
	'lists.create': write('Create a list on a project'),
} as const satisfies RequiredPluginEndpointMeta<typeof breezeEndpointsNested>;

const defaultAuthType: AuthTypes = 'api_key' as const;

export type BaseBreezePlugin<T extends BreezePluginOptions> = CorsairPlugin<
	'breeze',
	typeof BreezeSchema,
	typeof breezeEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof breezeAuthConfig
>;

export type InternalBreezePlugin = BaseBreezePlugin<BreezePluginOptions>;
export type ExternalBreezePlugin<T extends BreezePluginOptions> =
	BaseBreezePlugin<T>;

export function breeze<const T extends BreezePluginOptions>(
	incomingOptions: BreezePluginOptions & T = {} as BreezePluginOptions & T,
): ExternalBreezePlugin<T> {
	const options = { ...incomingOptions, authType: defaultAuthType };
	return {
		id: 'breeze',
		authConfig: breezeAuthConfig,
		schema: BreezeSchema,
		options,
		hooks: options.hooks,
		endpoints: breezeEndpointsNested,
		webhooks: {},
		endpointMeta: breezeEndpointMeta,
		endpointSchemas: breezeEndpointSchemas,
		errorHandlers: (() => {
			const { DEFAULT: builtInDefault, ...specific } = errorHandlers;
			const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
			return {
				...specific,
				...caller,
				DEFAULT: callerDefault ?? builtInDefault,
			};
		})(),
		keyBuilder: async (ctx: BreezeKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			if (options.key?.trim()) return options.key.trim();
			const stored = await tryGetStoredKey(ctx.keys?.get_api_key);
			if (stored) return stored;
			throw new AuthMissingError('breeze', 'api_key');
		},
	} satisfies InternalBreezePlugin;
}
