import { z } from 'zod';

const text = z.string().min(1);
const optional = z.string().nullish();
const count = z.number().int().nonnegative();
const positive = count.positive();
const page = positive.optional();
const empty = z.object({}).strict();
const identifier = text.max(128).regex(/^[a-zA-Z0-9_][a-zA-Z0-9_-]*$/);
const login = text.max(128).regex(/^[a-zA-Z0-9_-][a-zA-Z0-9_.-]*$/);
const repository = identifier.optional();
const byName = z.object({ name: identifier, repository });
const byOrg = z.object({ organization: identifier });
const versionInput = byName.extend({
	version: text.max(200).regex(/^[0-9][a-zA-Z0-9.+-]*$/),
});
const releaseTarget = byName
	.extend({
		version: text
			.max(200)
			.regex(
				/^\d+\.\d+\.\d+(?:-[\da-zA-Z-]+(?:\.[\da-zA-Z-]+)*)?(?:\+[\da-zA-Z-]+(?:\.[\da-zA-Z-]+)*)?$/,
			),
	})
	.strict();
const retirementFields = {
	reason: z.enum(['other', 'invalid', 'security', 'deprecated', 'renamed']),
	message: z.string().trim().min(3).max(140).optional(),
};
const ownerTarget = byName.extend({ username: login }).strict();
const memberTarget = byOrg.extend({ username: login }).strict();
const role = z.enum(['read', 'write', 'admin']);
const memberWithRole = memberTarget.extend({ role });
const noContent = z.object({ status: z.literal(204) });
const releaseInput = versionInput
	.extend({
		downloads: z.enum(['day', 'month', 'all']).optional(),
		downloads_after: z.iso.date().optional(),
		downloads_before: z.iso.date().optional(),
	})
	.refine(
		(a) =>
			!(
				a.downloads_after &&
				a.downloads_before &&
				a.downloads_after > a.downloads_before
			),
	);
const timestamps = { inserted_at: optional, updated_at: optional };
const repo = z.object({ name: text, ...timestamps });
const organization = repo.extend({
	billing_active: z.boolean(),
	seats: count.nullish(),
});
const person = z.object({
	username: text,
	url: optional,
	full_name: optional,
	...timestamps,
});
const profile = person.extend({
	packages: z.array(
		z.object({ name: text, repository: text, url: text, html_url: optional }),
	),
});
const member = person.extend({ role: text });
// A member link points at a public Hex user, never an invitation token.
const userUrl = text.regex(
	/^https:\/\/hex\.pm\/api\/users\/[a-zA-Z0-9_-][a-zA-Z0-9_.-]*$/,
);
const invitation = z.object({
	username: login,
	url: userUrl,
	role,
	expires_at: z.iso.datetime({ offset: true }),
});
const owner = person.extend({ level: text });
const actions = z.array(z.object({ action: text }));
const stats = z.record(z.string(), count);
const retirement = z.object({ reason: text, message: optional });
const minimal = z.object({
	version: text,
	url: text,
	has_docs: z.boolean(),
	inserted_at: optional,
	downloads: stats.nullish(),
});
export const releaseIndex = z.object({
	releases: z.array(minimal),
	retirements: z.record(text, retirement).nullish(),
});
const configs = z.record(z.string(), z.string());
const advisories = z
	.array(
		z.object({
			id: text,
			summary: z.string(),
			aliases: z.array(z.string()),
			affected: z.array(z.string()),
			published_at: text,
			modified_at: text,
			withdrawn_at: optional,
			cvss_score: z.number().nullish(),
			cvss_rating: optional,
			api_url: text,
			html_url: text,
		}),
	)
	.nullish();
const pkg = releaseIndex.partial().extend({
	name: text,
	repository: text,
	url: optional,
	html_url: optional,
	docs_html_url: optional,
	...timestamps,
	downloads: stats.nullish(),
	latest_version: optional,
	latest_stable_version: optional,
	configs: configs.nullish(),
	owners: z.array(person).nullish(),
	security_advisories: advisories,
	meta: z.object({
		description: optional,
		licenses: z.array(z.string()).optional(),
		links: z.record(text, z.string()).optional(),
		source_url: optional,
	}),
});
const requirement = z.object({
	app: text,
	optional: z.boolean(),
	requirement: text,
	repository: optional,
});
const release = z.object({
	version: text,
	url: text,
	checksum: text,
	has_docs: z.boolean(),
	...timestamps,
	html_url: optional,
	docs_html_url: optional,
	package_url: optional,
	configs: configs.nullish(),
	publisher: person.nullish(),
	retirement: retirement.nullish(),
	security_advisories: advisories,
	requirements: z.record(text, requirement),
	downloads: z.union([count, z.array(z.tuple([text, count]))]).nullable(),
	meta: z.object({
		app: text,
		build_tools: z.array(z.string()),
		elixir: optional,
		source_directory: optional,
		source_ref: optional,
		source_url: optional,
		source_url_pattern: optional,
	}),
});
const staged = z.object({
	name: text,
	version: text,
	kind: text,
	status: text,
	checksum: text.nullable(),
	expires_at: text,
	html_url: optional,
	url: optional,
});

export const HexPMEndpointInputSchemas = {
	'packages.get': byName,
	'packages.list': z.object({
		repository,
		search: text.max(500).optional(),
		sort: z
			.enum([
				'name',
				'recent_downloads',
				'total_downloads',
				'downloads',
				'inserted_at',
				'updated_at',
			])
			.optional(),
		per_page: positive.max(100).optional(),
		page,
	}),
	'packages.retireAll': byName
		.extend({
			...retirementFields,
			replace: z.boolean().optional(),
		})
		.strict(),
	'releases.get': releaseInput,
	'releases.list': byName.extend({
		offset: count.optional(),
		limit: positive.max(100).optional(),
		hasDocs: z.boolean().optional(),
		retired: z.boolean().optional(),
	}),
	'releases.retire': releaseTarget.extend(retirementFields),
	'releases.unretire': releaseTarget,
	'releases.revert': releaseTarget,
	'releases.deleteDocs': releaseTarget,
	'owners.list': byName,
	'owners.get': byName.extend({ username: login }),
	'owners.set': ownerTarget.extend({ level: z.enum(['full', 'maintainer']) }),
	'owners.remove': ownerTarget,
	'packages.audit': byName.extend({ page }),
	'users.get': z.object({
		username: login.refine((x) => x.toLowerCase() !== 'me'),
	}),
	'repositories.list': empty,
	'repositories.get': z.object({ repository: identifier }),
	'account.me': empty,
	'account.audit': z.object({ page }),
	'organizations.list': empty,
	'organizations.get': byOrg,
	'organizations.members': byOrg,
	'organizations.member': byOrg.extend({ username: login }),
	'organizations.inviteMember': memberWithRole,
	'organizations.updateMember': memberWithRole,
	'organizations.removeMember': memberTarget,
	'organizations.audit': byOrg.extend({ page }),
	'staging.release': versionInput,
	'staging.docs': versionInput,
} as const;
export const HexPMEndpointOutputSchemas = {
	'packages.get': pkg,
	'packages.list': z.array(pkg),
	'packages.retireAll': noContent,
	'releases.get': release,
	'releases.list': z.object({
		releases: z.array(minimal.extend({ retirement: retirement.nullable() })),
		total: count,
		nextOffset: count.nullable(),
	}),
	'releases.retire': noContent,
	'releases.unretire': noContent,
	'releases.revert': noContent,
	'releases.deleteDocs': noContent,
	'owners.list': z.array(owner),
	'owners.get': owner,
	'owners.set': noContent,
	'owners.remove': noContent,
	'packages.audit': actions,
	'users.get': profile,
	'repositories.list': z.array(repo),
	'repositories.get': repo,
	'account.me': profile.extend({
		organizations: z.array(z.object({ name: text, role: text })),
	}),
	'account.audit': actions,
	'organizations.list': z.array(organization),
	'organizations.get': organization,
	'organizations.members': z.array(member),
	'organizations.member': member,
	'organizations.inviteMember': invitation,
	'organizations.updateMember': member.extend({
		username: login,
		url: userUrl,
		role,
	}),
	'organizations.removeMember': noContent,
	'organizations.audit': actions,
	'staging.release': staged,
	'staging.docs': staged,
} as const satisfies Record<keyof typeof HexPMEndpointInputSchemas, z.ZodType>;
export type HexPMOperation = keyof typeof HexPMEndpointInputSchemas;
export type HexPMEndpointInputs = {
	[K in HexPMOperation]: z.input<(typeof HexPMEndpointInputSchemas)[K]>;
};
export type HexPMEndpointOutputs = {
	[K in HexPMOperation]: z.output<(typeof HexPMEndpointOutputSchemas)[K]>;
};
