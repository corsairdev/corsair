import type {
	BindEndpoints,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { cratesioEndpoints } from './endpoints';
import type { CratesIOOperation } from './endpoints/types';
import {
	CratesIOEndpointInputSchemas,
	CratesIOEndpointOutputSchemas,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { CratesIOSchema } from './schema';

export { CratesIOEndpointInputSchemas, CratesIOEndpointOutputSchemas };
export type {
	CratesIOEndpointInputs,
	CratesIOEndpointOutputs,
	CratesIOOperation,
} from './endpoints/types';

export type CratesIOPluginOptions = {
	hooks?: CratesIOPlugin<CratesIOPluginOptions>['hooks'];
	permissions?: PluginPermissionsConfig<typeof cratesioEndpoints>;
	errorHandlers?: CorsairErrorHandler;
};
export type CratesIOContext = CorsairPluginContext<
	typeof CratesIOSchema,
	CratesIOPluginOptions
>;
export type CratesIOBoundEndpoints = BindEndpoints<typeof cratesioEndpoints>;
export type CratesIOPlugin<T extends CratesIOPluginOptions> = CorsairPlugin<
	'cratesio',
	typeof CratesIOSchema,
	typeof cratesioEndpoints,
	{},
	T,
	undefined
>;

const meta = {
	'crates.get': {
		riskLevel: 'read',
		description:
			'Inspect a crate, its default version, keywords and categories. Select full for the complete release history.',
	},
	'crates.search': {
		riskLevel: 'read',
		description:
			'Search, sort and page crates. Filter by keyword, category, owner, first letter, or a list of crate names.',
	},
	'versions.list': {
		riskLevel: 'read',
		description:
			'Page through releases by date or semantic version and optionally include release track counts.',
	},
	'versions.get': {
		riskLevel: 'read',
		description:
			'Read one release including its checksum, features, Rust version, license and yank status.',
	},
	'dependencies.list': {
		riskLevel: 'read',
		description:
			'Get the direct dependency requirements of one version including optional and target-specific dependencies.',
	},
	'dependencies.reverse': {
		riskLevel: 'read',
		description:
			'Page through crates depending on a crate, with details of the matching releases.',
	},
	'downloads.crate': {
		riskLevel: 'read',
		description:
			'See daily downloads by release plus grouped downloads for other versions over the last 90 days.',
	},
	'downloads.version': {
		riskLevel: 'read',
		description:
			'Read the download history for one release, optionally ending before an ISO date.',
	},
	'owners.list': {
		riskLevel: 'read',
		description: 'List users and teams that own a crate.',
	},
	'owners.users': {
		riskLevel: 'read',
		description: 'List individual users that own a crate.',
	},
	'owners.teams': {
		riskLevel: 'read',
		description: 'List teams that own a crate.',
	},
	'categories.list': {
		riskLevel: 'read',
		description: 'Browse categories alphabetically or by crate count.',
	},
	'categories.get': {
		riskLevel: 'read',
		description: 'Get a category by slug with its current crate count.',
	},
	'keywords.list': {
		riskLevel: 'read',
		description: 'Browse keywords alphabetically or by crate count.',
	},
	'keywords.get': {
		riskLevel: 'read',
		description: 'Get a keyword by keyword with its current crate count.',
	},
	'categories.slugs': {
		riskLevel: 'read',
		description:
			'List the registry category identifiers and their descriptions.',
	},
	'users.get': {
		riskLevel: 'read',
		description:
			'Find a public user profile by login and inspect linked public GitHub accounts.',
	},
	'users.stats': {
		riskLevel: 'read',
		description:
			'Get aggregate download counts for a numeric crates.io user ID.',
	},
	'teams.get': {
		riskLevel: 'read',
		description: 'Look up a public team by its full GitHub team login.',
	},
	'registry.summary': {
		riskLevel: 'read',
		description:
			'See total crates and downloads, popular crates, new releases, keywords and categories.',
	},
	'registry.status': {
		riskLevel: 'read',
		description: 'Check the registry read-only flag and maintenance banner.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof cratesioEndpoints>;

type Schemas = {
	[K in CratesIOOperation]: {
		input: (typeof CratesIOEndpointInputSchemas)[K];
		output: (typeof CratesIOEndpointOutputSchemas)[K];
	};
};
export const cratesioEndpointSchemas = Object.fromEntries(
	(Object.keys(CratesIOEndpointInputSchemas) as CratesIOOperation[]).map(
		(id) => [
			id,
			{
				input: CratesIOEndpointInputSchemas[id],
				output: CratesIOEndpointOutputSchemas[id],
			},
		],
	),
) as Schemas satisfies RequiredPluginEndpointSchemas<typeof cratesioEndpoints>;

export function cratesio<const T extends CratesIOPluginOptions>(
	options: CratesIOPluginOptions & T = {} as CratesIOPluginOptions & T,
): CratesIOPlugin<T> {
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'cratesio',
		schema: CratesIOSchema,
		options,
		hooks: options.hooks,
		endpoints: cratesioEndpoints,
		webhooks: {},
		endpointSchemas: cratesioEndpointSchemas,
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
