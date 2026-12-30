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

import { hexpmEndpoints } from './endpoints';
import type { HexPMOperation } from './endpoints/types';
import {
	HexPMEndpointInputSchemas,
	HexPMEndpointOutputSchemas,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { HexPMSchema } from './schema';

export { HexPMEndpointInputSchemas, HexPMEndpointOutputSchemas };
export type {
	HexPMEndpointInputs,
	HexPMEndpointOutputs,
	HexPMOperation,
} from './endpoints/types';

export const hexpmAuthConfig = {
	api_key: { account: [] as const },
} as const satisfies PluginAuthConfig;

export type HexPMPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Hex.pm API key for the implicit default account. Public reads work without it. */
	key?: string;
	hooks?: HexPMPlugin<HexPMPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof hexpmEndpoints>;
};
export type HexPMContext = CorsairPluginContext<
	typeof HexPMSchema,
	HexPMPluginOptions,
	undefined,
	typeof hexpmAuthConfig
>;
export type HexPMBoundEndpoints = BindEndpoints<typeof hexpmEndpoints>;
export type HexPMPlugin<T extends HexPMPluginOptions> = CorsairPlugin<
	'hexpm',
	typeof HexPMSchema,
	typeof hexpmEndpoints,
	{},
	T,
	'api_key',
	typeof hexpmAuthConfig
>;

const meta = {
	'packages.get': {
		riskLevel: 'read',
		description:
			'Read one package with its latest release, owners, licenses, advisories, download totals and retired versions.',
	},
	'packages.list': {
		riskLevel: 'read',
		description:
			'Browse packages by name, search filter, download count or date. Select a repository to narrow the results.',
	},
	'packages.retireAll': {
		riskLevel: 'destructive',
		description:
			'Retire every release of a package. Set replace to true to overwrite previous retirement notices.',
	},
	'releases.get': {
		riskLevel: 'read',
		description:
			'Inspect a release checksum, dependencies, build tools, retirement status, advisories and download history.',
	},
	'releases.list': {
		riskLevel: 'read',
		description:
			'Page through the releases of one package. Filter for documentation or retired versions before paging.',
	},
	'releases.retire': {
		riskLevel: 'destructive',
		description:
			'Set or replace a retirement notice for one version. Clients can still fetch it and will see a warning.',
	},
	'releases.unretire': {
		riskLevel: 'destructive',
		description:
			'Remove a retirement notice, including its reason and message, from one version.',
	},
	'releases.revert': {
		riskLevel: 'destructive',
		description:
			'Delete a published release. Reverting the only release also deletes the package.',
	},
	'releases.deleteDocs': {
		riskLevel: 'destructive',
		description:
			'Delete the published documentation for one version and keep the release.',
	},
	'owners.list': {
		riskLevel: 'read',
		description: 'List package owners and their permission levels.',
	},
	'owners.get': {
		riskLevel: 'read',
		description: 'Check the ownership level of a named user for a package.',
	},
	'owners.set': {
		riskLevel: 'destructive',
		description:
			'Add a package owner or change their access. Both levels can publish. Full owners can manage other owners.',
	},
	'owners.remove': {
		riskLevel: 'destructive',
		description: 'Revoke package ownership for a named user or organization.',
	},
	'packages.audit': {
		riskLevel: 'read',
		description:
			'Get one page of package audit action names, newest first. Excludes user agents and action parameters.',
	},
	'users.get': {
		riskLevel: 'read',
		description: 'Look up a public user profile with links to their packages.',
	},
	'repositories.list': {
		riskLevel: 'read',
		description:
			'List the public repository and any private repositories accessible to the current account.',
	},
	'repositories.get': {
		riskLevel: 'read',
		description:
			'Read repository timestamps and identity. Private repositories require an API key.',
	},
	'account.me': {
		riskLevel: 'read',
		description:
			'Check the personal API key and get the current profile, visible packages and organization roles.',
	},
	'account.audit': {
		riskLevel: 'read',
		description:
			'List the current user’s audit actions, excluding raw parameters and user agents.',
	},
	'organizations.list': {
		riskLevel: 'read',
		description: 'List organizations available to the connected user.',
	},
	'organizations.get': {
		riskLevel: 'read',
		description:
			'Inspect a visible organization including its active status and seat count.',
	},
	'organizations.members': {
		riskLevel: 'read',
		description: 'List organization members and their roles.',
	},
	'organizations.member': {
		riskLevel: 'read',
		description: 'Read one organization member and their role.',
	},
	'organizations.inviteMember': {
		riskLevel: 'destructive',
		description:
			'Send an invitation to a Hex.pm user and return its role and expiration. Membership starts when they accept.',
	},
	'organizations.updateMember': {
		riskLevel: 'destructive',
		description:
			'Change an existing member’s organization role to read, write or admin.',
	},
	'organizations.removeMember': {
		riskLevel: 'destructive',
		description:
			'Remove a member from the organization and revoke their ownership of its packages.',
	},
	'organizations.audit': {
		riskLevel: 'read',
		description: 'List organization audit action names with numbered pages.',
	},
	'staging.release': {
		riskLevel: 'read',
		description:
			'Read the status and expiry of a staged package release without approving it.',
	},
	'staging.docs': {
		riskLevel: 'read',
		description:
			'Read the status and expiry of a staged documentation upload without approving it.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof hexpmEndpoints>;

type Schemas = {
	[K in HexPMOperation]: {
		input: (typeof HexPMEndpointInputSchemas)[K];
		output: (typeof HexPMEndpointOutputSchemas)[K];
	};
};
// The input map defines the complete operation set. Each entry joins the
// input and output at the same key, a relationship fromEntries cannot infer.
export const hexpmEndpointSchemas = Object.fromEntries(
	(Object.keys(HexPMEndpointInputSchemas) as HexPMOperation[]).map((id) => [
		id,
		{
			input: HexPMEndpointInputSchemas[id],
			output: HexPMEndpointOutputSchemas[id],
		},
	]),
) as Schemas satisfies RequiredPluginEndpointSchemas<typeof hexpmEndpoints>;

type KeyContext = KeyBuilderContext<HexPMPluginOptions, typeof hexpmAuthConfig>;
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
		throw new Error('Could not read the stored hexpm token');
	}
}

export function hexpm<const T extends HexPMPluginOptions>(
	incoming: HexPMPluginOptions & T = {} as HexPMPluginOptions & T,
): HexPMPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'hexpm',
		schema: HexPMSchema,
		authConfig: hexpmAuthConfig,
		options,
		hooks: options.hooks,
		endpoints: hexpmEndpoints,
		webhooks: {},
		endpointSchemas: hexpmEndpointSchemas,
		endpointMeta: meta,
		errorHandlers: {
			// The registry may have applied a change before the response failed.
			// Match writes before any configured retry policy, including root handlers.
			HEXPM_MUTATION: {
				match: (_, context) =>
					meta[context.operation as HexPMOperation]?.riskLevel ===
					'destructive',
				handler: DEFAULT.handler,
			},
			...Object.fromEntries(
				Object.entries(caller).filter(([id]) => id !== 'HEXPM_MUTATION'),
			),
			...Object.fromEntries(
				Object.entries(specific).filter(([id]) => !Object.hasOwn(caller, id)),
			),
			DEFAULT: callerDefault ?? DEFAULT,
		},
		keyBuilder: async (ctx: KeyContext, source) => {
			if (source !== 'endpoint' || ctx.meteredOperationId === 'users.get')
				return '';
			const token =
				(await storedToken(ctx)) ??
				(ctx.tenantId === 'default' && ctx.hasExplicitAccount === false
					? options.key
					: undefined);
			// Public and private repository calls share operation IDs. Validate
			// the token only in the transport when it is actually sent.
			return token ?? '';
		},
	};
}
