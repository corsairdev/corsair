import type {
	BindEndpoints,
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

export const nugetAuthConfig = {
	api_key: { account: [] as const },
} as const satisfies PluginAuthConfig;

export type NuGetPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** A package-scoped NuGet.org key with Unlist permission for the implicit default account. */
	key?: string;
	hooks?: NuGetPlugin<NuGetPluginOptions>['hooks'];
	permissions?: PluginPermissionsConfig<typeof nugetEndpoints>;
	errorHandlers?: CorsairErrorHandler;
};
export type NuGetContext = CorsairPluginContext<
	typeof NuGetSchema,
	NuGetPluginOptions,
	undefined,
	typeof nugetAuthConfig
>;
export type NuGetBoundEndpoints = BindEndpoints<typeof nugetEndpoints>;
export type NuGetPlugin<T extends NuGetPluginOptions> = CorsairPlugin<
	'nuget',
	typeof NuGetSchema,
	typeof nugetEndpoints,
	{},
	T,
	'api_key',
	typeof nugetAuthConfig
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
	'versions.unlist': {
		riskLevel: 'destructive',
		description:
			'Hide one package version from NuGet.org searches. Consumers can still restore that exact version.',
	},
	'versions.relist': {
		riskLevel: 'destructive',
		description:
			'Make one package version visible in NuGet.org searches again. This also succeeds for an already listed version.',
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
// The input map defines the complete operation set. Each entry joins the
// input and output at the same key, a relationship fromEntries cannot infer.
export const nugetEndpointSchemas = Object.fromEntries(
	(Object.keys(NuGetEndpointInputSchemas) as NuGetOperation[]).map((id) => [
		id,
		{
			input: NuGetEndpointInputSchemas[id],
			output: NuGetEndpointOutputSchemas[id],
		},
	]),
) as Schemas satisfies RequiredPluginEndpointSchemas<typeof nugetEndpoints>;

type KeyContext = KeyBuilderContext<NuGetPluginOptions, typeof nugetAuthConfig>;
async function storedKey(ctx: KeyContext) {
	try {
		return await ctx.keys?.get_api_key?.();
	} catch (error) {
		// Only a missing account or a fresh account can fall back to options.
		if (
			error instanceof Error &&
			/^(No DEK found for account|Account not found for tenant)/.test(
				error.message,
			)
		)
			return undefined;
		throw new Error('Could not read the stored NuGet API key');
	}
}
function changesListing(id: string | undefined) {
	return id === 'versions.unlist' || id === 'versions.relist';
}

export function nuget<const T extends NuGetPluginOptions>(
	incoming: NuGetPluginOptions & T = {} as NuGetPluginOptions & T,
): NuGetPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'nuget',
		schema: NuGetSchema,
		authConfig: nugetAuthConfig,
		options,
		hooks: options.hooks,
		endpoints: nugetEndpoints,
		webhooks: {},
		endpointSchemas: nugetEndpointSchemas,
		endpointMeta: meta,
		errorHandlers: {
			// A timed-out change may already be visible in the gallery.
			NUGET_LISTING: {
				match: (_, context) => changesListing(context.operation),
				handler: DEFAULT.handler,
			},
			...Object.fromEntries(
				Object.entries(caller).filter(([id]) => id !== 'NUGET_LISTING'),
			),
			...Object.fromEntries(
				Object.entries(specific).filter(([id]) => !Object.hasOwn(caller, id)),
			),
			DEFAULT: callerDefault ?? DEFAULT,
		},
		keyBuilder: async (ctx: KeyContext, source) => {
			if (source !== 'endpoint' || !changesListing(ctx.meteredOperationId))
				return '';
			const stored = await storedKey(ctx);
			return (
				stored ??
				(ctx.tenantId === 'default' && ctx.hasExplicitAccount === false
					? options.key
					: undefined) ??
				''
			);
		},
	};
}
