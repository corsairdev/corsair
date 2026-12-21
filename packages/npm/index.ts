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
import { npmEndpoints } from './endpoints';
import type { NpmOperation } from './endpoints/types';
import {
	NpmEndpointInputSchemas,
	NpmEndpointOutputSchemas,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { NpmSchema } from './schema';

export { NpmEndpointInputSchemas, NpmEndpointOutputSchemas };
export type {
	NpmEndpointInputs,
	NpmEndpointOutputs,
	NpmOperation,
} from './endpoints/types';

export const npmAuthConfig = {
	api_key: { account: [] as const },
} as const satisfies PluginAuthConfig;

export type NpmPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Granular npm access token for the implicit default account. Public reads work without it. */
	key?: string;
	hooks?: NpmPlugin<NpmPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof npmEndpoints>;
};
export type NpmContext = CorsairPluginContext<
	typeof NpmSchema,
	NpmPluginOptions,
	undefined,
	typeof npmAuthConfig
>;
export type NpmBoundEndpoints = BindEndpoints<typeof npmEndpoints>;
export type NpmPlugin<T extends NpmPluginOptions> = CorsairPlugin<
	'npm',
	typeof NpmSchema,
	typeof npmEndpoints,
	{},
	T,
	'api_key',
	typeof npmAuthConfig
>;

const read = (description: string) =>
	({ riskLevel: 'read', description }) as const;
const meta = {
	'account.whoami': read(
		'Check an npm token and return the authenticated username.',
	),
	'packages.search': read(
		'Search npm packages. Page with from and size. For an exact scope, use organizations.packages.',
	),
	'packages.get': read(
		'Get package metadata, README, timestamps, distribution tags and manifests for every version. Use abbreviated for the smaller installation metadata format.',
	),
	'packages.listVersions': read(
		'List versions with release dates, deprecation notices and current distribution tags.',
	),
	'packages.getVersion': read(
		'Get a single manifest by exact version or tag, including dependencies, integrity and tarball URL.',
	),
	'packages.attestations': read(
		'Read the published attestation bundles for a version that has them. This does not verify signatures.',
	),
	'distTags.list': read(
		'Map distribution tags such as latest and next to versions.',
	),
	'distTags.set': {
		riskLevel: 'destructive',
		description:
			'Create or move a distribution tag to an existing version. This can change what users install. Returns the confirmed tag map.',
	},
	'distTags.remove': {
		riskLevel: 'destructive',
		description:
			'Remove a distribution tag. This can break installs by tag. Returns the confirmed tag map.',
	},
	'staged.list': read(
		'List releases awaiting review, optionally filtered by package. Pages start at zero and hold up to 100 items. Requires a maintainer token.',
	),
	'staged.get': read(
		'Inspect a staged npm release by its stage ID without approving or downloading it. Requires a maintainer token.',
	),
	'access.trustedPublishers': read(
		'List the CI workflows allowed to publish a package. Requires access to package settings.',
	),
	'access.visibility': read('Check whether a package is public.'),
	'access.collaborators': read(
		'List package collaborators and their permissions.',
	),
	'users.packages': read(
		'List packages and access levels visible for an npm user.',
	),
	'organizations.packages': read(
		'List packages and access levels visible for an organization. Omit the leading @.',
	),
	'organizations.members': read(
		'List visible organization members and their roles. Omit the leading @.',
	),
	'organizations.teams': read(
		'List teams in an organization using a token with organization access.',
	),
	'teams.members': read(
		'List team members using a token with organization access.',
	),
	'teams.packages': read(
		'List a team’s packages and access levels using an npm token.',
	),
	'downloads.total': read(
		'Count downloads in a period for one package or the entire registry.',
	),
	'downloads.daily': read(
		'Get daily downloads for one package or the entire registry.',
	),
	'downloads.bulkTotals': read(
		'Compare total downloads for 2 to 128 unscoped packages over up to 365 days.',
	),
	'downloads.bulkDaily': read(
		'Compare daily downloads for 2 to 128 unscoped packages over up to 365 days.',
	),
	'downloads.byVersion': read(
		'Get downloads by release version over the last available week.',
	),
} as const satisfies RequiredPluginEndpointMeta<typeof npmEndpoints>;

type Schemas = {
	[K in NpmOperation]: {
		input: (typeof NpmEndpointInputSchemas)[K];
		output: (typeof NpmEndpointOutputSchemas)[K];
	};
};
// The input map defines the complete operation set. Each entry joins the
// input and output at the same key, a relationship fromEntries cannot infer.
export const npmEndpointSchemas = Object.fromEntries(
	(Object.keys(NpmEndpointInputSchemas) as NpmOperation[]).map((id) => [
		id,
		{
			input: NpmEndpointInputSchemas[id],
			output: NpmEndpointOutputSchemas[id],
		},
	]),
) as Schemas satisfies RequiredPluginEndpointSchemas<typeof npmEndpoints>;

type KeyContext = KeyBuilderContext<NpmPluginOptions, typeof npmAuthConfig>;
async function storedToken(ctx: KeyContext) {
	try {
		return await ctx.keys?.get_api_key?.();
	} catch (error) {
		// A fresh account has no encrypted key yet. Other storage failures must
		// not silently switch to another credential or an anonymous request.
		if (
			error instanceof Error &&
			/^(No DEK found for account|Account not found for tenant)/.test(
				error.message,
			)
		)
			return undefined;
		throw new Error('Could not read the stored npm token');
	}
}

export function npm<const T extends NpmPluginOptions>(
	incoming: NpmPluginOptions & T = {} as NpmPluginOptions & T,
): NpmPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'npm',
		schema: NpmSchema,
		authConfig: npmAuthConfig,
		options,
		hooks: options.hooks,
		endpoints: npmEndpoints,
		webhooks: {},
		endpointSchemas: npmEndpointSchemas,
		endpointMeta: meta,
		errorHandlers: {
			...caller,
			...Object.fromEntries(
				Object.entries(specific).filter(([id]) => !Object.hasOwn(caller, id)),
			),
			DEFAULT: callerDefault ?? DEFAULT,
		},
		keyBuilder: async (ctx: KeyContext, source) => {
			if (source !== 'endpoint') return '';
			const token =
				(await storedToken(ctx)) ??
				(ctx.tenantId === 'default' && ctx.hasExplicitAccount === false
					? options.key
					: undefined);
			if (token && !/^[!-~]+$/.test(token))
				throw new AuthMissingError('npm', 'api_key');
			return token ?? '';
		},
	};
}
