import type {
	BindEndpoints,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { jsdelivrEndpoints } from './endpoints';
import type { JsDelivrOperation } from './endpoints/types';
import {
	JsDelivrEndpointInputSchemas,
	JsDelivrEndpointOutputSchemas,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { JsDelivrSchema } from './schema';

export { JsDelivrEndpointInputSchemas, JsDelivrEndpointOutputSchemas };
export type {
	JsDelivrEndpointInputs,
	JsDelivrEndpointOutputs,
	JsDelivrOperation,
} from './endpoints/types';

export type JsDelivrPluginOptions = {
	hooks?: JsDelivrPlugin<JsDelivrPluginOptions>['hooks'];
	permissions?: PluginPermissionsConfig<typeof jsdelivrEndpoints>;
	errorHandlers?: CorsairErrorHandler;
};
export type JsDelivrContext = CorsairPluginContext<
	typeof JsDelivrSchema,
	JsDelivrPluginOptions
>;
export type JsDelivrBoundEndpoints = BindEndpoints<typeof jsdelivrEndpoints>;
export type JsDelivrPlugin<T extends JsDelivrPluginOptions> = CorsairPlugin<
	'jsdelivr',
	typeof JsDelivrSchema,
	typeof jsdelivrEndpoints,
	{},
	T,
	undefined
>;

const meta = {
	'npm.get': {
		riskLevel: 'read',
		description: 'List package versions, tags and related CDN metadata links.',
	},
	'npm.resolve': {
		riskLevel: 'read',
		description:
			'Resolve a tag or range for this package. Returns a null version if no match exists.',
	},
	'npm.files': {
		riskLevel: 'read',
		description:
			'List file paths, sizes and integrity metadata for an exact package version.',
	},
	'npm.entrypoints': {
		riskLevel: 'read',
		description:
			'Get the default JavaScript and CSS entry files and whether each was inferred.',
	},
	'npm.stats': {
		riskLevel: 'read',
		description:
			'Get daily traffic and previous period rankings for a package.',
	},
	'npm.topVersions': {
		riskLevel: 'read',
		description: 'Rank package versions by requests or bandwidth.',
	},
	'npm.versionStats': {
		riskLevel: 'read',
		description:
			'Read per-day requests and bandwidth for an exact package version.',
	},
	'npm.topFiles': {
		riskLevel: 'read',
		description:
			'Rank files for an exact package version by requests or bandwidth.',
	},
	'github.get': {
		riskLevel: 'read',
		description:
			'List repository versions, tags and related CDN metadata links.',
	},
	'github.resolve': {
		riskLevel: 'read',
		description:
			'Resolve a tag or range for this repository. Returns a null version if no match exists.',
	},
	'github.files': {
		riskLevel: 'read',
		description:
			'List file paths, sizes and integrity metadata for an exact repository version.',
	},
	'github.stats': {
		riskLevel: 'read',
		description:
			'Get daily traffic and previous period rankings for a repository.',
	},
	'github.topVersions': {
		riskLevel: 'read',
		description: 'Rank repository versions by requests or bandwidth.',
	},
	'github.versionStats': {
		riskLevel: 'read',
		description:
			'Read per-day requests and bandwidth for an exact repository version.',
	},
	'github.topFiles': {
		riskLevel: 'read',
		description:
			'Rank files for an exact repository version by requests or bandwidth.',
	},
	'stats.periods': {
		riskLevel: 'read',
		description:
			'Find available reporting periods with links to supported categories.',
	},
	'stats.packages': {
		riskLevel: 'read',
		description:
			'Rank popular CDN packages with a comparison to the previous period.',
	},
	'network.overview': {
		riskLevel: 'read',
		description:
			'Get provider traffic totals by day, optionally narrowed to a country or continent.',
	},
	'network.content': {
		riskLevel: 'read',
		description:
			'Break down requests and bandwidth into packages, proxies and other content.',
	},
	'network.countries': {
		riskLevel: 'read',
		description:
			'Compare traffic across countries and underlying CDN providers.',
	},
	'browsers.list': {
		riskLevel: 'read',
		description: 'Compare browser market shares for a calendar period.',
	},
	'browsers.versions': {
		riskLevel: 'read',
		description:
			'Compare browser market shares by version for a calendar period.',
	},
	'browsers.countries': {
		riskLevel: 'read',
		description:
			'Compare browser market shares by country for a calendar period.',
	},
	'browsers.platforms': {
		riskLevel: 'read',
		description:
			'Compare browser platforms by market share for a calendar period.',
	},
	'browsers.releases': {
		riskLevel: 'read',
		description: 'Compare browser release market shares for a calendar period.',
	},
	'browsers.releaseCountries': {
		riskLevel: 'read',
		description:
			'Compare browser country market shares for a release for a calendar period.',
	},
	'platforms.list': {
		riskLevel: 'read',
		description: 'Compare platform market shares for a calendar period.',
	},
	'platforms.versions': {
		riskLevel: 'read',
		description:
			'Compare platform market shares by version for a calendar period.',
	},
	'platforms.countries': {
		riskLevel: 'read',
		description:
			'Compare platform market shares by country for a calendar period.',
	},
	'platforms.browsers': {
		riskLevel: 'read',
		description:
			'Compare platform browsers by market share for a calendar period.',
	},
	'platforms.releases': {
		riskLevel: 'read',
		description:
			'Compare platform release market shares for a calendar period.',
	},
	'platforms.releaseCountries': {
		riskLevel: 'read',
		description:
			'Compare platform country market shares for a release for a calendar period.',
	},
	'proxies.stats': {
		riskLevel: 'read',
		description: 'Read daily traffic totals for a jsDelivr proxy.',
	},
	'proxies.topFiles': {
		riskLevel: 'read',
		description: 'Rank files served through a jsDelivr proxy.',
	},
	'files.lookup': {
		riskLevel: 'read',
		description:
			'Find public CDN package coordinates for a published file by its SHA-256 integrity digest.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof jsdelivrEndpoints>;

type Schemas = {
	[K in JsDelivrOperation]: {
		input: (typeof JsDelivrEndpointInputSchemas)[K];
		output: (typeof JsDelivrEndpointOutputSchemas)[K];
	};
};
// The input map defines the complete operation set. Each entry joins the
// input and output at the same key, a relationship fromEntries cannot infer.
export const jsdelivrEndpointSchemas = Object.fromEntries(
	(Object.keys(JsDelivrEndpointInputSchemas) as JsDelivrOperation[]).map(
		(id) => [
			id,
			{
				input: JsDelivrEndpointInputSchemas[id],
				output: JsDelivrEndpointOutputSchemas[id],
			},
		],
	),
) as Schemas satisfies RequiredPluginEndpointSchemas<typeof jsdelivrEndpoints>;

export function jsdelivr<const T extends JsDelivrPluginOptions>(
	options: JsDelivrPluginOptions & T = {} as JsDelivrPluginOptions & T,
): JsDelivrPlugin<T> {
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'jsdelivr',
		schema: JsDelivrSchema,
		options,
		hooks: options.hooks,
		endpoints: jsdelivrEndpoints,
		webhooks: {},
		endpointSchemas: jsdelivrEndpointSchemas,
		endpointMeta: meta,
		errorHandlers: {
			...caller,
			...Object.fromEntries(
				Object.entries(specific).filter(([id]) => !Object.hasOwn(caller, id)),
			),
			DEFAULT: callerDefault ?? DEFAULT,
		},
	};
}
