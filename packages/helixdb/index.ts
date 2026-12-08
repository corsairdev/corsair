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
import { helixdbEndpointsNested } from './endpoints';
import {
	EndpointInputSchemas as Inputs,
	EndpointOutputSchemas as Outputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { HelixdbSchema } from './schema';

export type HelixdbPluginOptions = {
	/**
	 * Helix Cloud gateway origin, or `http://127.0.0.1:6969` for a local server.
	 * There is no shared public host. Paths on this URL are ignored.
	 */
	baseUrl?: string;
	/** Shared-gateway database id, sent as `X-Helix-Database-Id`. */
	databaseId?: string;
	authType?: PickAuth<'api_key'>;
	/** Helix Cloud cluster API key, sent as `Authorization: Bearer`. */
	key?: string;
	hooks?: InternalHelixdbPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof helixdbEndpointsNested>;
};

export const helixdbAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type HelixdbContext = CorsairPluginContext<
	typeof HelixdbSchema,
	HelixdbPluginOptions,
	undefined,
	typeof helixdbAuthConfig
>;

export type HelixdbKeyBuilderContext = KeyBuilderContext<
	HelixdbPluginOptions,
	typeof helixdbAuthConfig
>;

const ids = [
	'query.run',
	'cypher.run',
	'cypher.explain',
	'sql.run',
	'sql.explain',
	'diagnostics.get',
	'health.live',
	'health.ready',
	'health.gateway',
] as const;

export const helixdbEndpointSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: Inputs[id], output: Outputs[id] }]),
) as {
	[P in (typeof ids)[number]]: {
		input: (typeof Inputs)[P];
		output: (typeof Outputs)[P];
	};
} satisfies RequiredPluginEndpointSchemas<typeof helixdbEndpointsNested>;

const read = (description: string) =>
	({ riskLevel: 'read', description }) as const;
const write = (description: string) =>
	({ riskLevel: 'write', description }) as const;

export const helixdbEndpointMeta = {
	'query.run': write('Run a native HelixDB query'),
	'cypher.run': write('Run one Cypher statement'),
	'cypher.explain': read('Plan a Cypher statement without running it'),
	'sql.run': write('Run one SQL statement'),
	'sql.explain': read('Plan a SQL statement without running it'),
	'diagnostics.get': read('Read server setup checks'),
	'health.live': read('Local server liveness'),
	'health.ready': read('Server readiness'),
	'health.gateway': read('Helix Cloud gateway liveness'),
} as const satisfies RequiredPluginEndpointMeta<typeof helixdbEndpointsNested>;

const defaultAuthType: AuthTypes = 'api_key' as const;

export type BaseHelixdbPlugin<T extends HelixdbPluginOptions> = CorsairPlugin<
	'helixdb',
	typeof HelixdbSchema,
	typeof helixdbEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof helixdbAuthConfig
>;

export type InternalHelixdbPlugin = BaseHelixdbPlugin<HelixdbPluginOptions>;
export type ExternalHelixdbPlugin<T extends HelixdbPluginOptions> =
	BaseHelixdbPlugin<T>;

export function helixdb<const T extends HelixdbPluginOptions>(
	incomingOptions: HelixdbPluginOptions & T = {} as HelixdbPluginOptions & T,
): ExternalHelixdbPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'helixdb',
		authConfig: helixdbAuthConfig,
		schema: HelixdbSchema,
		options,
		hooks: options.hooks,
		endpoints: helixdbEndpointsNested,
		webhooks: {},
		endpointMeta: helixdbEndpointMeta,
		endpointSchemas: helixdbEndpointSchemas,
		errorHandlers: (() => {
			const { DEFAULT: builtInDefault, ...specific } = errorHandlers;
			const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
			return {
				...specific,
				...caller,
				DEFAULT: callerDefault ?? builtInDefault,
			};
		})(),
		keyBuilder: async (ctx: HelixdbKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			if (options.key?.trim()) return options.key;
			const stored = await tryGetStoredKey(ctx.keys?.get_api_key);
			if (stored) return stored;
			throw new AuthMissingError('helixdb', 'api_key');
		},
	} satisfies InternalHelixdbPlugin;
}
