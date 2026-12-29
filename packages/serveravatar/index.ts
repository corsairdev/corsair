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
import { serveravatarEndpointsNested } from './endpoints';
import {
	EndpointInputSchemas as Inputs,
	EndpointOutputSchemas as Outputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { ServeravatarSchema } from './schema';

export type ServeravatarPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** ServerAvatar API token. Sent as the Authorization header. */
	key?: string;
	hooks?: InternalServeravatarPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof serveravatarEndpointsNested>;
};

// Preserve the literal auth configuration for credential type inference.
export const serveravatarAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type ServeravatarContext = CorsairPluginContext<
	typeof ServeravatarSchema,
	ServeravatarPluginOptions,
	undefined,
	typeof serveravatarAuthConfig
>;

export type ServeravatarKeyBuilderContext = KeyBuilderContext<
	ServeravatarPluginOptions,
	typeof serveravatarAuthConfig
>;

// Keep operation names literal so each id selects its own input and output.
const ids = [
	'backups.destroy',
	'organizations.get',
	'applications.list',
	'backups.archived',
	'backups.presets',
	'backups.list',
	'backups.deletedServers',
	'providers.servers',
	'providers.storage',
	'cronjobs.presets',
	'databases.list',
	'providers.git',
	'members.list',
	'organizations.list',
	'servers.list',
	'timezones.list',
	'languages.list',
] as const;

// Object.fromEntries loses the key-to-schema relationship preserved by the map.
export const serveravatarEndpointSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: Inputs[id], output: Outputs[id] }]),
) as {
	[P in (typeof ids)[number]]: {
		input: (typeof Inputs)[P];
		output: (typeof Outputs)[P];
	};
} satisfies RequiredPluginEndpointSchemas<typeof serveravatarEndpointsNested>;

// Preserve the read literal required by the permissions registry.
const read = (description: string) =>
	({ riskLevel: 'read', description }) as const;

// Keep each risk level literal for operation-specific permissions.
export const serveravatarEndpointMeta = {
	'backups.destroy': {
		riskLevel: 'destructive',
		description: 'Delete ServerAvatar backups',
	},
	'organizations.get': read('Get a ServerAvatar organization'),
	'applications.list': read('List ServerAvatar applications'),
	'backups.archived': read('List archived ServerAvatar backups'),
	'backups.presets': read('List ServerAvatar backup schedule presets'),
	'backups.list': read('List ServerAvatar backups'),
	'backups.deletedServers': read(
		'List deleted servers that still have ServerAvatar backups',
	),
	'providers.servers': read('List ServerAvatar cloud server providers'),
	'providers.storage': read('List ServerAvatar cloud storage providers'),
	'cronjobs.presets': read('List ServerAvatar cronjob presets'),
	'databases.list': read('List ServerAvatar databases'),
	'providers.git': read('List ServerAvatar git providers'),
	'members.list': read('List ServerAvatar organization members'),
	'organizations.list': read('List ServerAvatar organizations'),
	'servers.list': read('List ServerAvatar servers'),
	'timezones.list': read('List ServerAvatar timezones'),
	'languages.list': read('List ServerAvatar WordPress languages'),
} as const satisfies RequiredPluginEndpointMeta<
	typeof serveravatarEndpointsNested
>;

const defaultAuthType: AuthTypes = 'api_key';

export type BaseServeravatarPlugin<T extends ServeravatarPluginOptions> =
	CorsairPlugin<
		'serveravatar',
		typeof ServeravatarSchema,
		typeof serveravatarEndpointsNested,
		{},
		T,
		typeof defaultAuthType,
		typeof serveravatarAuthConfig
	>;

export type InternalServeravatarPlugin =
	BaseServeravatarPlugin<ServeravatarPluginOptions>;
export type ExternalServeravatarPlugin<T extends ServeravatarPluginOptions> =
	BaseServeravatarPlugin<T>;

export function serveravatar<const T extends ServeravatarPluginOptions>(
	// All options are optional, but TypeScript cannot infer a generic T from an empty default.
	incomingOptions: ServeravatarPluginOptions &
		T = {} as ServeravatarPluginOptions & T,
): ExternalServeravatarPlugin<T> {
	const options = { ...incomingOptions, authType: defaultAuthType };
	return {
		id: 'serveravatar',
		authConfig: serveravatarAuthConfig,
		schema: ServeravatarSchema,
		options,
		hooks: options.hooks,
		endpoints: serveravatarEndpointsNested,
		webhooks: {},
		endpointMeta: serveravatarEndpointMeta,
		endpointSchemas: serveravatarEndpointSchemas,
		errorHandlers: (() => {
			const { DEFAULT: builtInDefault, ...specific } = errorHandlers;
			const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
			return {
				...specific,
				...caller,
				DEFAULT: callerDefault ?? builtInDefault,
			};
		})(),
		keyBuilder: async (ctx: ServeravatarKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			const stored = await tryGetStoredKey(ctx.keys?.get_api_key);
			if (stored) return stored;
			if (
				ctx.tenantId === 'default' &&
				ctx.hasExplicitAccount === false &&
				options.key?.trim()
			)
				return options.key.trim();
			throw new AuthMissingError('serveravatar', 'api_key');
		},
	} satisfies InternalServeravatarPlugin;
}
