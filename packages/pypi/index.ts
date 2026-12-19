import type {
	BindEndpoints,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { pypiEndpoints } from './endpoints';
import type { PyPIOperation } from './endpoints/types';
import {
	PyPIEndpointInputSchemas,
	PyPIEndpointOutputSchemas,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { PyPISchema } from './schema';

export { PyPIEndpointInputSchemas, PyPIEndpointOutputSchemas };
export type {
	PyPIEndpointInputs,
	PyPIEndpointOutputs,
	PyPIOperation,
} from './endpoints/types';

export type PyPIPluginOptions = {
	hooks?: PyPIPlugin<PyPIPluginOptions>['hooks'];
	permissions?: PluginPermissionsConfig<typeof pypiEndpoints>;
	errorHandlers?: CorsairErrorHandler;
};
export type PyPIContext = CorsairPluginContext<
	typeof PyPISchema,
	PyPIPluginOptions
>;
export type PyPIBoundEndpoints = BindEndpoints<typeof pypiEndpoints>;
export type PyPIPlugin<T extends PyPIPluginOptions> = CorsairPlugin<
	'pypi',
	typeof PyPISchema,
	typeof pypiEndpoints,
	{},
	T,
	undefined
>;

const read = (description: string) =>
	({ riskLevel: 'read', description }) as const;
const meta = {
	'projects.get': read(
		'Get a PyPI project’s latest release metadata, README, dependencies, links, ownership and distribution files.',
	),
	'releases.get': read(
		'Inspect one Python release by version, including file digests, dependencies and yanked status.',
	),
	'releases.list': read(
		'Page through the versions published for a project in PyPI Simple index order. Use nextOffset for the next page.',
	),
	'files.list': read(
		'List distribution metadata and hashes across releases. Filter by wheel or source archive and optionally exclude yanked files before paging.',
	),
	'files.get': read(
		'Find one distribution by exact filename in the Simple index. Returns metadata without downloading the file.',
	),
	'index.check': read(
		'Check a single project or the global Simple index for changes using a header-only request. Pass the previous ETag to detect changes.',
	),
	'integrity.getProvenance': read(
		'Read the publisher and attestation bundles for one distribution that has provenance. Fetching an attestation does not verify it.',
	),
	'stats.get': read(
		'Get PyPI storage use and the largest projects by size in bytes. These are storage figures, not download counts.',
	),
	'feeds.newProjects': read(
		'Read the RSS feed of newly created PyPI projects.',
	),
	'feeds.latestReleases': read(
		'Read the RSS feed of recent releases across PyPI.',
	),
	'feeds.projectReleases': read(
		'Read recent releases for a single project from its PyPI RSS feed.',
	),
} as const satisfies RequiredPluginEndpointMeta<typeof pypiEndpoints>;

type Schemas = {
	[K in PyPIOperation]: {
		input: (typeof PyPIEndpointInputSchemas)[K];
		output: (typeof PyPIEndpointOutputSchemas)[K];
	};
};
// The input map defines the complete operation set. Each entry joins the
// input and output at the same key, a relationship fromEntries cannot infer.
export const pypiEndpointSchemas = Object.fromEntries(
	(Object.keys(PyPIEndpointInputSchemas) as PyPIOperation[]).map((id) => [
		id,
		{
			input: PyPIEndpointInputSchemas[id],
			output: PyPIEndpointOutputSchemas[id],
		},
	]),
) as Schemas satisfies RequiredPluginEndpointSchemas<typeof pypiEndpoints>;

export function pypi<const T extends PyPIPluginOptions>(
	options: PyPIPluginOptions & T = {} as PyPIPluginOptions & T,
): PyPIPlugin<T> {
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'pypi',
		schema: PyPISchema,
		options,
		hooks: options.hooks,
		endpoints: pypiEndpoints,
		webhooks: {},
		endpointSchemas: pypiEndpointSchemas,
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
