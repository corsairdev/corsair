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

export const cratesioAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;
export type CratesIOPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	hooks?: CratesIOPlugin<CratesIOPluginOptions>['hooks'];
	permissions?: PluginPermissionsConfig<typeof cratesioEndpoints>;
	errorHandlers?: CorsairErrorHandler;
};
export type CratesIOContext = CorsairPluginContext<
	typeof CratesIOSchema,
	CratesIOPluginOptions,
	undefined,
	typeof cratesioAuthConfig
>;
export type CratesIOBoundEndpoints = BindEndpoints<typeof cratesioEndpoints>;
export type CratesIOPlugin<T extends CratesIOPluginOptions> = CorsairPlugin<
	'cratesio',
	typeof CratesIOSchema,
	typeof cratesioEndpoints,
	{},
	T,
	'api_key',
	typeof cratesioAuthConfig
>;

const meta = {
	'invitations.revoke': {
		riskLevel: 'destructive',
		description: 'Withdraw a pending invitation as a crate owner.',
	},
	'invitations.decline': {
		riskLevel: 'destructive',
		description: 'Decline a pending ownership invitation.',
	},
	'invitations.accept': {
		riskLevel: 'destructive',
		description: 'Accept a pending invitation to become a crate owner.',
	},
	'invitations.received': {
		riskLevel: 'read',
		description:
			'List pending invitations for your numeric crates.io account ID.',
	},
	'invitations.forCrate': {
		riskLevel: 'read',
		description: 'List pending invitations for a crate you own.',
	},
	'owners.remove': {
		riskLevel: 'destructive',
		description: 'Revoke ownership from users or teams.',
	},
	'owners.add': {
		riskLevel: 'destructive',
		description: 'Invite users or add teams as crate owners.',
	},
	'versions.unyank': {
		riskLevel: 'destructive',
		description: 'Restore a yanked version to dependency resolution.',
	},
	'versions.yank': {
		riskLevel: 'destructive',
		description:
			'Yank a version from new dependency resolution without removing its archive.',
	},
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
// The input map defines the complete operation set. Each entry joins the
// input and output at the same key, a relationship fromEntries cannot infer.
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
	incoming: CratesIOPluginOptions & T = {} as CratesIOPluginOptions & T,
): CratesIOPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'cratesio',
		authConfig: cratesioAuthConfig,
		keyBuilder: async (
			ctx: KeyBuilderContext<CratesIOPluginOptions, typeof cratesioAuthConfig>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			// Public registry operations never send credentials or depend on their storage.
			const op = ctx.meteredOperationId;
			if (
				op &&
				!op.startsWith('invitations.') &&
				![
					'versions.yank',
					'versions.unyank',
					'owners.add',
					'owners.remove',
				].includes(op)
			)
				return '';
			let saved: string | null | undefined;
			try {
				saved = await ctx.keys?.get_api_key?.();
			} catch (error) {
				if (!(error instanceof Error && /no dek found/i.test(error.message)))
					throw error;
			}
			// Older SDKs cannot confirm that an unnamed account wasn't selected.
			const key =
				saved ??
				(ctx.tenantId === 'default' &&
				'hasExplicitAccount' in ctx &&
				ctx.hasExplicitAccount === false
					? options.key
					: undefined);
			if (key == null) return '';
			if (!key || !/^[!-~]+$/.test(key))
				throw new AuthMissingError('cratesio', 'api_key');
			return key;
		},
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
