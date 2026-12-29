import { z } from 'zod';

const text = z.string().min(1);
const optional = z.string().nullish();
const count = z.number().int().nonnegative();
const positive = z.number().int().positive();
const empty = z.object({}).strict();
const name = text.max(64).regex(/^[a-zA-Z0-9_-]+$/);
const number = text.max(255).regex(/^[0-9][0-9A-Za-z.+-]*$/);
const slug = text.max(128).regex(/^[a-z0-9_-][a-z0-9_:.+-]*$/i);
const byName = z.object({ name });
const byVersion = byName.extend({ version: number });
const page = {
	page: positive.optional(),
	per_page: positive.max(100).optional(),
	seek: text.max(1024).optional(),
};
const oneCursor = (a: { page?: number; seek?: string }) => !(a.page && a.seek);
const search = z
	.object({
		q: text.max(512).optional(),
		sort: z
			.enum([
				'alphabetical',
				'relevance',
				'downloads',
				'recent-downloads',
				'recent-updates',
				'new',
			])
			.optional(),
		include_yanked: z.boolean().optional(),
		category: slug.optional(),
		keyword: slug.optional(),
		all_keywords: text.max(256).optional(),
		letter: z
			.string()
			.regex(/^[A-Za-z0-9]$/)
			.optional(),
		user_id: positive.optional(),
		team_id: positive.optional(),
		ids: z.array(name).min(1).max(100).optional(),
		...page,
	})
	.refine(oneCursor)
	.refine(
		(a) =>
			[a.all_keywords, a.keyword, a.letter, a.user_id, a.team_id, a.ids].filter(
				Boolean,
			).length <= 1,
	);
const browse = z
	.object({
		sort: z.enum(['alpha', 'crates']).optional(),
		page: page.page,
		per_page: page.per_page,
	})
	.strict();
const meta = z.object({
	total: count,
	next_page: optional,
	prev_page: optional,
});
const owner = z.object({
	id: count,
	login: text,
	kind: optional,
	name: optional,
	avatar: optional,
	url: optional,
	created_at: optional,
	github_username_matches: z.boolean().nullish(),
});
const keyword = z.object({
	id: text,
	keyword: text,
	crates_cnt: count,
	created_at: optional,
});
const slugInfo = z.object({ id: text, slug: text, description: z.string() });
const categoryBase = slugInfo.extend({
	category: text,
	crates_cnt: count,
	created_at: optional,
});
const category = categoryBase.extend({
	parent_categories: z.array(categoryBase).optional(),
	subcategories: z.array(categoryBase).optional(),
});
const crate = z.object({
	id: text,
	name: text,
	max_version: z.string(),
	default_version: optional,
	max_stable_version: optional,
	newest_version: optional,
	downloads: count,
	recent_downloads: count.nullish(),
	num_versions: count.nullish(),
	created_at: optional,
	updated_at: optional,
	description: optional,
	homepage: optional,
	documentation: optional,
	repository: optional,
	keywords: z.array(text).nullish(),
	categories: z.array(text).nullish(),
	yanked: z.boolean().optional(),
	exact_match: z.boolean().optional(),
	trustpub_only: z.boolean().optional(),
});
const version = z.object({
	id: count,
	crate: text,
	num: text,
	downloads: count,
	checksum: text,
	yanked: z.boolean(),
	yank_message: optional,
	license: optional,
	rust_version: optional,
	homepage: optional,
	documentation: optional,
	repository: optional,
	created_at: optional,
	updated_at: optional,
	description: optional,
	features: z.record(z.string(), z.array(z.string())).optional(),
	published_by: owner.nullish(),
	bin_names: z.array(text).nullish(),
	has_lib: z.boolean().nullish(),
	edition: optional,
	crate_size: count.nullish(),
});
const dependency = z.object({
	id: count,
	version_id: count,
	crate_id: text,
	req: text,
	kind: text,
	optional: z.boolean(),
	default_features: z.boolean(),
	features: z.array(z.string()),
	target: optional,
	downloads: count.optional(),
});
const point = z.object({ date: text, downloads: count });
const series = point.extend({ version: count });

const ok = z.object({ ok: z.literal(true) });
const ownersInput = z.strictObject({
	name,
	owners: z
		.array(
			text
				.trim()
				.min(1)
				.max(255)
				.regex(/^[A-Za-z0-9_:.-]+$/),
		)
		.min(1)
		.max(20),
});
const invitation = z.object({
	id: positive,
	state: z.enum(['pending', 'accepted', 'declined', 'revoked']),
	invitee_id: positive,
	inviter_id: positive,
	crate_id: positive,
	crate_name: text,
	created_at: text,
	expires_at: text,
});
const invitations = z.object({
	crate_owner_invitations: z.array(invitation),
	meta: z.object({ next_page: z.string().nullable() }),
	users: z.array(z.object({ id: positive, login: text })),
});
const invitePage = {
	page: positive.optional(),
	per_page: positive.max(100).optional(),
	seek: text.max(512).optional(),
};

export const CratesIOEndpointInputSchemas = {
	'invitations.revoke': z.strictObject({ id: positive }),
	'invitations.decline': z.strictObject({ id: positive }),
	'invitations.accept': z.strictObject({ id: positive }),
	'invitations.received': z
		.strictObject({ invitee_id: positive, ...invitePage })
		.refine(oneCursor),
	'invitations.forCrate': z
		.strictObject({ crate_name: name, ...invitePage })
		.refine(oneCursor),
	'owners.remove': ownersInput,
	'owners.add': ownersInput,
	'versions.unyank': byVersion.strict(),
	'versions.yank': byVersion.strict(),
	'crates.get': byName.extend({ full: z.boolean().optional() }),
	'crates.search': search,
	'versions.list': z
		.object({
			name,
			sort: z.enum(['date', 'semver']).optional(),
			tracks: z.boolean().optional(),
			versions: z.array(number).min(1).max(100).optional(),
			per_page: page.per_page,
			seek: page.seek,
		})
		.strict(),
	'versions.get': byVersion,
	'dependencies.list': byVersion,
	'dependencies.reverse': z
		.object({ name, page: page.page, per_page: page.per_page })
		.strict(),
	'downloads.crate': byName.extend({ versions: z.boolean().optional() }),
	'downloads.version': byVersion.extend({
		before_date: z.iso.date().optional(),
	}),
	'owners.list': byName,
	'owners.users': byName,
	'owners.teams': byName,
	'categories.list': browse,
	'categories.get': z.object({ slug: slug }),
	'keywords.list': browse,
	'keywords.get': z.object({ keyword: slug }),
	'categories.slugs': empty,
	'users.get': z.object({ login: slug }),
	'users.stats': z.object({ id: positive }),
	'teams.get': z.object({ team: slug }),
	'registry.summary': empty,
	'registry.status': empty,
} as const;
export const CratesIOEndpointOutputSchemas = {
	'invitations.revoke': z.object({
		crate_owner_invitation: invitation.extend({ state: z.literal('revoked') }),
	}),
	'invitations.decline': z.object({
		crate_owner_invitation: invitation.extend({ state: z.literal('declined') }),
	}),
	'invitations.accept': z.object({
		crate_owner_invitation: invitation.extend({ state: z.literal('accepted') }),
	}),
	'invitations.received': invitations,
	'invitations.forCrate': invitations,
	'owners.remove': ok.extend({ msg: z.string() }),
	'owners.add': ok.extend({ msg: z.string() }),
	'versions.unyank': ok,
	'versions.yank': ok,
	'crates.get': z.object({
		crate,
		versions: z.array(version).nullish(),
		keywords: z.array(keyword).nullish(),
		categories: z.array(category).nullish(),
	}),
	'crates.search': z.object({ crates: z.array(crate), meta }),
	'versions.list': z.object({
		versions: z.array(version),
		meta: meta.extend({
			release_tracks: z
				.record(
					z.string(),
					z.object({
						count: count,
						highest: optional,
						yanked: z.boolean().optional(),
						first_published: optional,
						last_published: optional,
					}),
				)
				.nullish(),
		}),
	}),
	'versions.get': z.object({ version }),
	'dependencies.list': z.object({ dependencies: z.array(dependency) }),
	'dependencies.reverse': z.object({
		dependencies: z.array(dependency),
		versions: z.array(version),
		meta,
	}),
	'downloads.crate': z.object({
		version_downloads: z.array(series),
		versions: z.array(version).optional(),
		meta: z.object({ extra_downloads: z.array(point) }),
	}),
	'downloads.version': z.object({ version_downloads: z.array(series) }),
	'owners.list': z.object({ users: z.array(owner) }),
	'owners.users': z.object({ users: z.array(owner) }),
	'owners.teams': z.object({ teams: z.array(owner) }),
	'categories.list': z.object({ categories: z.array(category), meta }),
	'categories.get': z.object({ category }),
	'keywords.list': z.object({ keywords: z.array(keyword), meta }),
	'keywords.get': z.object({ keyword }),
	'categories.slugs': z.object({ category_slugs: z.array(slugInfo) }),
	'users.get': z.object({
		user: owner,
		linked_accounts: z
			.array(
				z.object({
					account_id: text,
					login: text,
					provider: text,
					avatar: optional,
				}),
			)
			.optional(),
	}),
	'users.stats': z.object({ total_downloads: count }),
	'teams.get': z.object({ team: owner }),
	'registry.summary': z.object({
		num_crates: count,
		num_downloads: count,
		new_crates: z.array(crate),
		just_updated: z.array(crate),
		most_downloaded: z.array(crate),
		most_recently_downloaded: z.array(crate).optional(),
		popular_keywords: z.array(keyword),
		popular_categories: z.array(category),
	}),
	'registry.status': z.object({
		read_only: z.boolean(),
		banner_message: optional,
		cdn_base: optional,
		commit: optional,
		deployed_sha: optional,
	}),
} as const satisfies Record<
	keyof typeof CratesIOEndpointInputSchemas,
	z.ZodType
>;
export type CratesIOOperation = keyof typeof CratesIOEndpointInputSchemas;
export type CratesIOEndpointInputs = {
	[K in CratesIOOperation]: z.input<(typeof CratesIOEndpointInputSchemas)[K]>;
};
export type CratesIOEndpointOutputs = {
	[K in CratesIOOperation]: z.output<(typeof CratesIOEndpointOutputSchemas)[K]>;
};
