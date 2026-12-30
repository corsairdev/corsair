import type {
	BindEndpoints,
	CorsairEndpoint,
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
import { Extract, Search } from './endpoints';
import type {
	DesearchEndpointInputs,
	DesearchEndpointOutputs,
} from './endpoints/types';
import { desearchEndpointSchemas } from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { DesearchSchema } from './schema';

const desearchEndpointsNested = { search: Search, extract: Extract } as const;

export type DesearchPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	hooks?: BaseDesearchPlugin<DesearchPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof desearchEndpointsNested>;
};

export type DesearchContext = CorsairPluginContext<
	typeof DesearchSchema,
	DesearchPluginOptions
>;

export type DesearchEndpoint<K extends keyof DesearchEndpointInputs> =
	CorsairEndpoint<
		DesearchContext,
		DesearchEndpointInputs[K],
		DesearchEndpointOutputs[K]
	>;

export type DesearchBoundEndpoints = BindEndpoints<
	typeof desearchEndpointsNested
>;

const endpointSchemas =
	desearchEndpointSchemas satisfies RequiredPluginEndpointSchemas<
		typeof desearchEndpointsNested
	>;

const desearchEndpointMeta = {
	'search.web': {
		riskLevel: 'read',
		description: 'Search the web with an optional result offset',
	},
	'search.ranked': {
		riskLevel: 'read',
		description:
			'Run a ranked web search with optional domain filters and a cited summary',
	},
	'extract.page': {
		riskLevel: 'read',
		description: 'Extract a public web page as text, Markdown or HTML',
	},
	'search.x': {
		riskLevel: 'read',
		description:
			'Search public X posts and return a cursor when another page is available',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof desearchEndpointsNested>;

const defaultAuthType = 'api_key';

export const desearchAuthConfig = {
	api_key: { account: ['tenant_external_id'] as const },
} as const satisfies PluginAuthConfig;

export type BaseDesearchPlugin<T extends DesearchPluginOptions> = CorsairPlugin<
	'desearch',
	typeof DesearchSchema,
	typeof desearchEndpointsNested,
	Record<never, never>,
	T,
	typeof defaultAuthType
>;

export function desearch<const T extends DesearchPluginOptions>(
	incomingOptions: DesearchPluginOptions & T = {} as DesearchPluginOptions & T,
): BaseDesearchPlugin<T> {
	const options = { ...incomingOptions, authType: defaultAuthType };
	return {
		id: 'desearch',
		authConfig: desearchAuthConfig,
		schema: DesearchSchema,
		options,
		hooks: options.hooks,
		endpoints: desearchEndpointsNested,
		webhooks: {},
		endpointMeta: desearchEndpointMeta,
		endpointSchemas,
		pluginWebhookMatcher: () => false,
		errorHandlers: { ...errorHandlers, ...options.errorHandlers },
		keyBuilder: async (
			ctx: KeyBuilderContext<DesearchPluginOptions>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			return options.key || (await ctx.keys.get_api_key()) || '';
		},
	} satisfies BaseDesearchPlugin<DesearchPluginOptions>;
}

export { desearchEndpointSchemas };
export type {
	DesearchEndpointInputs,
	DesearchEndpointOutputs,
} from './endpoints/types';
