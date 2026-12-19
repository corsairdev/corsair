import type {
	BindEndpoints,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { nugetEndpoints } from './endpoints';
import type { NuGetOperation } from './endpoints/types';
import {
	NuGetEndpointInputSchemas,
	NuGetEndpointOutputSchemas,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { NuGetSchema } from './schema';

export { NuGetEndpointInputSchemas, NuGetEndpointOutputSchemas };
export type {
	NuGetEndpointInputs,
	NuGetEndpointOutputs,
	NuGetOperation,
} from './endpoints/types';

export type NuGetPluginOptions = {
	hooks?: NuGetPlugin<NuGetPluginOptions>['hooks'];
	permissions?: PluginPermissionsConfig<typeof nugetEndpoints>;
	errorHandlers?: CorsairErrorHandler;
};
export type NuGetContext = CorsairPluginContext<
	typeof NuGetSchema,
	NuGetPluginOptions
>;
export type NuGetBoundEndpoints = BindEndpoints<typeof nugetEndpoints>;
export type NuGetPlugin<T extends NuGetPluginOptions> = CorsairPlugin<
	'nuget',
	typeof NuGetSchema,
	typeof nugetEndpoints,
	{},
	T,
	undefined
>;

const meta = {
	'packages.search': {
		riskLevel: 'read',
		description:
			'Search listed NuGet packages by query, package type and prerelease status. Includes version downloads and ownership.',
	},
	'packages.suggest': {
		riskLevel: 'read',
		description:
			'Find package IDs matching a prefix, optionally including prereleases.',
	},
	'versions.suggest': {
		riskLevel: 'read',
		description:
			'Get listed versions for autocomplete with skip, take and prerelease options.',
	},
	'versions.list': {
		riskLevel: 'read',
		description:
			'Get normalized versions from the flat container including unlisted packages.',
	},
	'versions.get': {
		riskLevel: 'read',
		description:
			'Find a specific normalized version, its listing status and its catalog detail URL.',
	},
	'registrations.index': {
		riskLevel: 'read',
		description:
			'Read the registration page ranges, with embedded version and dependency details when provided.',
	},
	'registrations.page': {
		riskLevel: 'read',
		description:
			'Load a separate version page using the exact bounds returned by registrations.index.',
	},
	'catalog.index': {
		riskLevel: 'read',
		description:
			'Page through the registry change index, optionally filtering on a commit timestamp. Returns pages in upstream order.',
	},
	'catalog.page': {
		riskLevel: 'read',
		description:
			'Get package change and deletion records on a numbered catalog page.',
	},
	'catalog.entry': {
		riskLevel: 'read',
		description:
			'Read a catalog record using the exact URL from a version or catalog page. Includes framework dependencies and file metadata for published releases.',
	},
	'registry.services': {
		riskLevel: 'read',
		description:
			'Discover the API resources and supported protocol versions advertised by NuGet.org.',
	},
	'registry.signatures': {
		riskLevel: 'read',
		description:
			'Read public repository signing certificate metadata and fingerprints. This lookup does not verify a package.',
	},
	'tools.list': {
		riskLevel: 'read',
		description:
			'List NuGet CLI releases, stages and download URLs without fetching any executable.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof nugetEndpoints>;

type Schemas = {
	[K in NuGetOperation]: {
		input: (typeof NuGetEndpointInputSchemas)[K];
		output: (typeof NuGetEndpointOutputSchemas)[K];
	};
};
export const nugetEndpointSchemas = Object.fromEntries(
	(Object.keys(NuGetEndpointInputSchemas) as NuGetOperation[]).map((id) => [
		id,
		{
			input: NuGetEndpointInputSchemas[id],
			output: NuGetEndpointOutputSchemas[id],
		},
	]),
) as Schemas satisfies RequiredPluginEndpointSchemas<typeof nugetEndpoints>;

export function nuget<const T extends NuGetPluginOptions>(
	options: NuGetPluginOptions & T = {} as NuGetPluginOptions & T,
): NuGetPlugin<T> {
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'nuget',
		schema: NuGetSchema,
		options,
		hooks: options.hooks,
		endpoints: nugetEndpoints,
		webhooks: {},
		endpointSchemas: nugetEndpointSchemas,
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
