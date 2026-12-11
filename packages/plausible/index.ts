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
import { plausibleEndpointsNested } from './endpoints';
import {
	EndpointInputSchemas as Inputs,
	EndpointOutputSchemas as Outputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { PlausibleSchema } from './schema';

export type PlausiblePluginOptions = {
	/** Stats or Sites API key. `plugins.capabilities` sends it as a Plugins API token, a separate per-site credential. */
	key?: string;
	authType?: PickAuth<'api_key'>;
	hooks?: InternalPlausiblePlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof plausibleEndpointsNested>;
};

export const plausibleAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type PlausibleContext = CorsairPluginContext<
	typeof PlausibleSchema,
	PlausiblePluginOptions,
	undefined,
	typeof plausibleAuthConfig
>;

export type PlausibleKeyBuilderContext = KeyBuilderContext<
	PlausiblePluginOptions,
	typeof plausibleAuthConfig
>;

const ids = [
	'health.get',
	'stats.breakdown',
	'stats.realtime',
	'stats.timeseries',
	'stats.query',
	'plugins.capabilities',
	'sites.get',
	'sites.list',
	'props.list',
	'goals.list',
	'guests.list',
	'teams.list',
	'events.record',
] as const;

export const plausibleEndpointSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: Inputs[id], output: Outputs[id] }]),
) as {
	[P in (typeof ids)[number]]: {
		input: (typeof Inputs)[P];
		output: (typeof Outputs)[P];
	};
} satisfies RequiredPluginEndpointSchemas<typeof plausibleEndpointsNested>;

const read = (description: string) =>
	({ riskLevel: 'read', description }) as const;
const write = (description: string) =>
	({ riskLevel: 'write', description }) as const;

export const plausibleEndpointMeta = {
	'health.get': read('Check that the Plausible API is up'),
	'stats.breakdown': read('Break a site stats property into rows'),
	'stats.realtime': read('Read how many visitors are on a site now'),
	'stats.timeseries': read('Read site stats over time'),
	'stats.query': read('Query site stats'),
	'plugins.capabilities': read('Read which plugin features a token can use'),
	'sites.get': read('Read a site domain and timezone'),
	'sites.list': read('List site domains'),
	'props.list': read('List custom property names for a site'),
	'goals.list': read('List goals for a site'),
	'guests.list': read('List guests invited to a site'),
	'teams.list': read('List teams the key can access'),
	'events.record': write('Record a pageview or custom event'),
} as const satisfies RequiredPluginEndpointMeta<
	typeof plausibleEndpointsNested
>;

const defaultAuthType: AuthTypes = 'api_key' as const;

export type BasePlausiblePlugin<T extends PlausiblePluginOptions> =
	CorsairPlugin<
		'plausible',
		typeof PlausibleSchema,
		typeof plausibleEndpointsNested,
		{},
		T,
		typeof defaultAuthType,
		typeof plausibleAuthConfig
	>;

export type InternalPlausiblePlugin =
	BasePlausiblePlugin<PlausiblePluginOptions>;
export type ExternalPlausiblePlugin<T extends PlausiblePluginOptions> =
	BasePlausiblePlugin<T>;

export function plausible<const T extends PlausiblePluginOptions>(
	incomingOptions: PlausiblePluginOptions & T = {} as PlausiblePluginOptions &
		T,
): ExternalPlausiblePlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'plausible',
		authConfig: plausibleAuthConfig,
		schema: PlausibleSchema,
		options,
		hooks: options.hooks,
		endpoints: plausibleEndpointsNested,
		webhooks: {},
		endpointMeta: plausibleEndpointMeta,
		endpointSchemas: plausibleEndpointSchemas,
		errorHandlers: (() => {
			const { DEFAULT: builtInDefault, ...specific } = errorHandlers;
			const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
			return {
				...specific,
				...caller,
				DEFAULT: callerDefault ?? builtInDefault,
			};
		})(),
		keyBuilder: async (ctx: PlausibleKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			// The inline key belongs to the default tenant; a named tenant uses its own stored key.
			if ((ctx.tenantId ?? 'default') === 'default' && options.key?.trim())
				return options.key;
			const stored = await tryGetStoredKey(ctx.keys?.get_api_key);
			if (stored) return stored;
			throw new AuthMissingError('plausible', 'api_key');
		},
	} satisfies InternalPlausiblePlugin;
}
