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
import { bugbugEndpointsNested } from './endpoints';
import {
	EndpointInputSchemas as Inputs,
	EndpointOutputSchemas as Outputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { BugbugSchema } from './schema';

export type BugbugPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Project API token. */
	key?: string;
	hooks?: InternalBugbugPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof bugbugEndpointsNested>;
};

export const bugbugAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type BugbugContext = CorsairPluginContext<
	typeof BugbugSchema,
	BugbugPluginOptions,
	undefined,
	typeof bugbugAuthConfig
>;

export type BugbugKeyBuilderContext = KeyBuilderContext<
	BugbugPluginOptions,
	typeof bugbugAuthConfig
>;

const ids = ['tests.list', 'suites.list', 'runs.create', 'runs.get'] as const;

export const bugbugEndpointSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: Inputs[id], output: Outputs[id] }]),
) as {
	[P in (typeof ids)[number]]: {
		input: (typeof Inputs)[P];
		output: (typeof Outputs)[P];
	};
} satisfies RequiredPluginEndpointSchemas<typeof bugbugEndpointsNested>;

const read = (description: string) =>
	({ riskLevel: 'read', description }) as const;
const destructive = (description: string) =>
	({ riskLevel: 'destructive', description }) as const;

export const bugbugEndpointMeta = {
	'tests.list': read('List BugBug tests'),
	'suites.list': read('List BugBug suites'),
	'runs.create': destructive(
		'Start a BugBug cloud test run (runs the recorded steps on the live site)',
	),
	'runs.get': read('Read a BugBug test run'),
} as const satisfies RequiredPluginEndpointMeta<typeof bugbugEndpointsNested>;

const defaultAuthType: AuthTypes = 'api_key' as const;

export type BaseBugbugPlugin<T extends BugbugPluginOptions> = CorsairPlugin<
	'bugbug',
	typeof BugbugSchema,
	typeof bugbugEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof bugbugAuthConfig
>;

export type InternalBugbugPlugin = BaseBugbugPlugin<BugbugPluginOptions>;
export type ExternalBugbugPlugin<T extends BugbugPluginOptions> =
	BaseBugbugPlugin<T>;

export function bugbug<const T extends BugbugPluginOptions>(
	incomingOptions: BugbugPluginOptions & T = {} as BugbugPluginOptions & T,
): ExternalBugbugPlugin<T> {
	const options = {
		...incomingOptions,
		authType: defaultAuthType,
	};
	return {
		id: 'bugbug',
		authConfig: bugbugAuthConfig,
		schema: BugbugSchema,
		options,
		hooks: options.hooks,
		endpoints: bugbugEndpointsNested,
		webhooks: {},
		endpointMeta: bugbugEndpointMeta,
		endpointSchemas: bugbugEndpointSchemas,
		errorHandlers: (() => {
			const { DEFAULT: builtInDefault, ...specific } = errorHandlers;
			const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
			return {
				...specific,
				...caller,
				DEFAULT: callerDefault ?? builtInDefault,
			};
		})(),
		keyBuilder: async (ctx: BugbugKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			if (options.key?.trim()) return options.key.trim();
			const stored = await tryGetStoredKey(ctx.keys?.get_api_key);
			if (stored) return stored;
			throw new AuthMissingError('bugbug', 'api_key');
		},
	} satisfies InternalBugbugPlugin;
}
