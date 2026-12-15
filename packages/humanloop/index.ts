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
import { humanloopEndpointsNested } from './endpoints';
import {
	EndpointInputSchemas as Inputs,
	EndpointOutputSchemas as Outputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { HumanloopSchema } from './schema';

export type HumanloopPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Humanloop API key. Sent as the X-API-KEY header. */
	key?: string;
	hooks?: InternalHumanloopPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof humanloopEndpointsNested>;
};

export const humanloopAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type HumanloopContext = CorsairPluginContext<
	typeof HumanloopSchema,
	HumanloopPluginOptions,
	undefined,
	typeof humanloopAuthConfig
>;

export type HumanloopKeyBuilderContext = KeyBuilderContext<
	HumanloopPluginOptions,
	typeof humanloopAuthConfig
>;

const ids = [
	'projects.create',
	'projects.delete',
	'experiments.list',
	'sessions.list',
] as const;

export const humanloopEndpointSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: Inputs[id], output: Outputs[id] }]),
) as {
	[P in (typeof ids)[number]]: {
		input: (typeof Inputs)[P];
		output: (typeof Outputs)[P];
	};
} satisfies RequiredPluginEndpointSchemas<typeof humanloopEndpointsNested>;

const read = (description: string) =>
	({ riskLevel: 'read', description }) as const;

export const humanloopEndpointMeta = {
	'projects.create': {
		riskLevel: 'write',
		description: 'Create a Humanloop project',
	},
	'projects.delete': {
		riskLevel: 'destructive',
		description: 'Delete a Humanloop project',
	},
	'experiments.list': read('List Humanloop experiments for a project'),
	'sessions.list': read('List Humanloop session ids for a project'),
} as const satisfies RequiredPluginEndpointMeta<
	typeof humanloopEndpointsNested
>;

const defaultAuthType: AuthTypes = 'api_key' as const;

export type BaseHumanloopPlugin<T extends HumanloopPluginOptions> =
	CorsairPlugin<
		'humanloop',
		typeof HumanloopSchema,
		typeof humanloopEndpointsNested,
		{},
		T,
		typeof defaultAuthType,
		typeof humanloopAuthConfig
	>;

export type InternalHumanloopPlugin =
	BaseHumanloopPlugin<HumanloopPluginOptions>;
export type ExternalHumanloopPlugin<T extends HumanloopPluginOptions> =
	BaseHumanloopPlugin<T>;

export function humanloop<const T extends HumanloopPluginOptions>(
	incomingOptions: HumanloopPluginOptions & T = {} as HumanloopPluginOptions &
		T,
): ExternalHumanloopPlugin<T> {
	const options = { ...incomingOptions, authType: defaultAuthType };
	return {
		id: 'humanloop',
		authConfig: humanloopAuthConfig,
		schema: HumanloopSchema,
		options,
		hooks: options.hooks,
		endpoints: humanloopEndpointsNested,
		webhooks: {},
		endpointMeta: humanloopEndpointMeta,
		endpointSchemas: humanloopEndpointSchemas,
		errorHandlers: (() => {
			const { DEFAULT: builtInDefault, ...specific } = errorHandlers;
			const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
			return {
				...specific,
				...caller,
				DEFAULT: callerDefault ?? builtInDefault,
			};
		})(),
		keyBuilder: async (ctx: HumanloopKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			if (options.key?.trim()) return options.key.trim();
			const stored = await tryGetStoredKey(ctx.keys?.get_api_key);
			if (stored) return stored;
			throw new AuthMissingError('humanloop', 'api_key');
		},
	} satisfies InternalHumanloopPlugin;
}
