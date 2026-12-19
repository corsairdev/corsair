import type {
	BindEndpoints,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { packagistEndpoints } from './endpoints';
import type { PackagistOperation } from './endpoints/types';
import {
	PackagistEndpointInputSchemas,
	PackagistEndpointOutputSchemas,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { PackagistSchema } from './schema';

export { PackagistEndpointInputSchemas, PackagistEndpointOutputSchemas };
export type {
	PackagistEndpointInputs,
	PackagistEndpointOutputs,
	PackagistOperation,
} from './endpoints/types';

export type PackagistPluginOptions = {
	hooks?: PackagistPlugin<PackagistPluginOptions>['hooks'];
	permissions?: PluginPermissionsConfig<typeof packagistEndpoints>;
	errorHandlers?: CorsairErrorHandler;
};
export type PackagistContext = CorsairPluginContext<
	typeof PackagistSchema,
	PackagistPluginOptions
>;
export type PackagistBoundEndpoints = BindEndpoints<typeof packagistEndpoints>;
export type PackagistPlugin<T extends PackagistPluginOptions> = CorsairPlugin<
	'packagist',
	typeof PackagistSchema,
	typeof packagistEndpoints,
	{},
	T,
	undefined
>;

const meta = {
	'packages.get': {
		riskLevel: 'read',
		description:
			'Inspect package metadata, maintainers, release manifests and usage statistics.',
	},
	'packages.search': {
		riskLevel: 'read',
		description:
			'Search packages by name, tag and package type. Page with page and per_page.',
	},
	'packages.popular': {
		riskLevel: 'read',
		description:
			'List the most downloaded packages this week with overall download counts and favorites.',
	},
	'packages.names': {
		riskLevel: 'read',
		description: 'List package names within a vendor or package type.',
	},
	'packages.directory': {
		riskLevel: 'read',
		description:
			'Get repository, type and abandonment metadata for packages within a vendor or package type.',
	},
	'packages.dependents': {
		riskLevel: 'read',
		description:
			'List packages requiring this library. Pass the next URL with the same name to continue.',
	},
	'stats.package': {
		riskLevel: 'read',
		description:
			'Get daily, monthly and lifetime downloads plus available versions and the tracking start date.',
	},
	'stats.registry': {
		riskLevel: 'read',
		description:
			'Get the registry totals for downloads, packages and published versions.',
	},
	'versions.list': {
		riskLevel: 'read',
		description:
			'Page through expanded Composer 2 release manifests or development branches.',
	},
	'versions.get': {
		riskLevel: 'read',
		description:
			'Read an exact tagged release or branch with its expanded requirements, source and distribution details.',
	},
	'changes.start': {
		riskLevel: 'read',
		description:
			'Get the initial change cursor without fetching any package list.',
	},
	'changes.list': {
		riskLevel: 'read',
		description:
			'Poll for package updates, deletions and resync notices since a previous change cursor.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof packagistEndpoints>;

type Schemas = {
	[K in PackagistOperation]: {
		input: (typeof PackagistEndpointInputSchemas)[K];
		output: (typeof PackagistEndpointOutputSchemas)[K];
	};
};
export const packagistEndpointSchemas = Object.fromEntries(
	(Object.keys(PackagistEndpointInputSchemas) as PackagistOperation[]).map(
		(id) => [
			id,
			{
				input: PackagistEndpointInputSchemas[id],
				output: PackagistEndpointOutputSchemas[id],
			},
		],
	),
) as Schemas satisfies RequiredPluginEndpointSchemas<typeof packagistEndpoints>;

export function packagist<const T extends PackagistPluginOptions>(
	options: PackagistPluginOptions & T = {} as PackagistPluginOptions & T,
): PackagistPlugin<T> {
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'packagist',
		schema: PackagistSchema,
		options,
		hooks: options.hooks,
		endpoints: packagistEndpoints,
		webhooks: {},
		endpointSchemas: packagistEndpointSchemas,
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
