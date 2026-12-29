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
import { membervaultEndpointsNested } from './endpoints';
import {
	EndpointInputSchemas as Inputs,
	EndpointOutputSchemas as Outputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { MembervaultSchema } from './schema';

export type MembervaultPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Account API key. */
	key?: string;
	/** Site label. Requests go to https://{account}.mvsite.app. */
	account?: string;
	hooks?: InternalMembervaultPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof membervaultEndpointsNested>;
};

export const membervaultAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type MembervaultContext = CorsairPluginContext<
	typeof MembervaultSchema,
	MembervaultPluginOptions,
	undefined,
	typeof membervaultAuthConfig
>;

export type MembervaultKeyBuilderContext = KeyBuilderContext<
	MembervaultPluginOptions,
	typeof membervaultAuthConfig
>;

const ids = [
	'courses.list',
	'users.add',
	'users.remove',
	'users.delete',
] as const;

export const membervaultEndpointSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: Inputs[id], output: Outputs[id] }]),
) as {
	[P in (typeof ids)[number]]: {
		input: (typeof Inputs)[P];
		output: (typeof Outputs)[P];
	};
} satisfies RequiredPluginEndpointSchemas<typeof membervaultEndpointsNested>;

const read = (description: string) =>
	({ riskLevel: 'read', description }) as const;
const write = (description: string) =>
	({ riskLevel: 'write', description }) as const;
const destructive = (description: string) =>
	({ riskLevel: 'destructive', description }) as const;

export const membervaultEndpointMeta = {
	'courses.list': read('List course ids and names'),
	'users.add': write('Add a user to a course'),
	'users.remove': write('Remove a user from one course'),
	'users.delete': destructive('Delete a user from the site'),
} as const satisfies RequiredPluginEndpointMeta<
	typeof membervaultEndpointsNested
>;

const defaultAuthType: AuthTypes = 'api_key' as const;

export type BaseMembervaultPlugin<T extends MembervaultPluginOptions> =
	CorsairPlugin<
		'membervault',
		typeof MembervaultSchema,
		typeof membervaultEndpointsNested,
		{},
		T,
		typeof defaultAuthType,
		typeof membervaultAuthConfig
	>;

export type InternalMembervaultPlugin =
	BaseMembervaultPlugin<MembervaultPluginOptions>;
export type ExternalMembervaultPlugin<T extends MembervaultPluginOptions> =
	BaseMembervaultPlugin<T>;

export function membervault<const T extends MembervaultPluginOptions>(
	incomingOptions: MembervaultPluginOptions &
		T = {} as MembervaultPluginOptions & T,
): ExternalMembervaultPlugin<T> {
	const options = {
		...incomingOptions,
		authType: defaultAuthType,
	};
	return {
		id: 'membervault',
		authConfig: membervaultAuthConfig,
		schema: MembervaultSchema,
		options,
		hooks: options.hooks,
		endpoints: membervaultEndpointsNested,
		webhooks: {},
		endpointMeta: membervaultEndpointMeta,
		endpointSchemas: membervaultEndpointSchemas,
		errorHandlers: (() => {
			const { DEFAULT: builtInDefault, ...specific } = errorHandlers;
			const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
			return {
				...specific,
				...caller,
				DEFAULT: callerDefault ?? builtInDefault,
			};
		})(),
		keyBuilder: async (ctx: MembervaultKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			if (options.key?.trim()) return options.key.trim();
			const stored = await tryGetStoredKey(ctx.keys?.get_api_key);
			if (stored) return stored;
			throw new AuthMissingError('membervault', 'api_key');
		},
	} satisfies InternalMembervaultPlugin;
}
