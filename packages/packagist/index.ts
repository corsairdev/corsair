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
import { AuthMissingError } from 'corsair/core';
import { packagistEndpoints } from './endpoints';
import type { PackagistOperation } from './endpoints/types';
import {
	mutationInputs,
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

export const packagistAuthConfig = {
	api_key: { account: ['username'] },
} as const satisfies PluginAuthConfig;

export type PackagistPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Packagist profile token. Safe tokens can queue updates only. */
	key?: string;
	username?: string;
	hooks?: PackagistPlugin<PackagistPluginOptions>['hooks'];
	permissions?: PluginPermissionsConfig<typeof packagistEndpoints>;
	errorHandlers?: CorsairErrorHandler;
};
export type PackagistContext = CorsairPluginContext<
	typeof PackagistSchema,
	PackagistPluginOptions,
	undefined,
	typeof packagistAuthConfig
>;
export type PackagistBoundEndpoints = BindEndpoints<typeof packagistEndpoints>;
export type PackagistPlugin<T extends PackagistPluginOptions> = CorsairPlugin<
	'packagist',
	typeof PackagistSchema,
	typeof packagistEndpoints,
	{},
	T,
	'api_key',
	typeof packagistAuthConfig
>;

const destructive = (description: string) =>
	({ riskLevel: 'destructive', description }) as const;
const meta = {
	'packages.create': destructive(
		'Submit a public HTTPS repository to create a Packagist listing. Requires the main token.',
	),
	'packages.edit': destructive(
		'Change the canonical source repository of a package you maintain. Requires the main token.',
	),
	'packages.update': destructive(
		'Queue a repository refresh by repository or Packagist package URL. Accepts a safe or main token.',
	),
	'maintainers.add': destructive(
		'Grant maintainer access and notify the new maintainer by email. Requires the main token.',
	),
	'maintainers.remove': destructive(
		'Revoke maintainer access. Packagist emails the removed maintainer unless they remove themselves. Requires the main token.',
	),
	'versions.delete': destructive(
		'Remove a tagged release from Composer metadata or delete a development version. Requires the main token.',
	),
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
// The input map defines the complete operation set. Each entry joins the
// input and output at the same key, a relationship fromEntries cannot infer.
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

async function stored(
	get: () => Promise<string | null | undefined> | undefined,
) {
	try {
		return await get();
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message))
			return undefined;
		throw new Error('Could not read Packagist credentials');
	}
}

export function packagist<const T extends PackagistPluginOptions>(
	incoming: PackagistPluginOptions & T = {} as PackagistPluginOptions & T,
): PackagistPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'packagist',
		authConfig: packagistAuthConfig,
		keyBuilder: async (
			ctx: KeyBuilderContext<
				PackagistPluginOptions,
				typeof packagistAuthConfig
			>,
			source,
		) => {
			if (
				source !== 'endpoint' ||
				(ctx.meteredOperationId &&
					!Object.hasOwn(mutationInputs, ctx.meteredOperationId))
			)
				return '';
			const [storedKey, storedUser] = await Promise.all([
				stored(() => ctx.keys?.get_api_key?.()),
				stored(() => ctx.keys?.get_username?.()),
			]);
			const fallback =
				storedKey == null &&
				storedUser == null &&
				ctx.tenantId === 'default' &&
				ctx.hasExplicitAccount === false;
			const key = storedKey ?? (fallback ? options.key : undefined);
			const username = storedUser ?? (fallback ? options.username : undefined);
			if (
				!key ||
				!username ||
				![username, key].every(
					(value) => /^[!-~]+$/.test(value) && !value.includes(':'),
				)
			)
				throw new AuthMissingError('packagist', 'api_key');
			return username + ':' + key;
		},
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
