import { z } from 'zod';

const text = z.string().min(1);
const count = z.number().int().nonnegative();
const positive = count.positive();
const optional = z.string().nullish();
const part = text.max(150).regex(/^[a-z0-9][a-z0-9_.-]*$/i);
const byName = z.object({
	name: text.max(300).regex(/^[a-z0-9][a-z0-9_.-]*\/[a-z0-9][a-z0-9_.-]*$/i),
});
const scope = z
	.object({ vendor: part.optional(), type: part.optional() })
	.refine((a) => Boolean(a.vendor || a.type));
const page = {
	page: positive.optional(),
	per_page: positive.max(100).optional(),
};
const empty = z.object({}).strict();
const dependents = byName
	.extend({
		next: z.string().url().max(2048).optional(),
		order_by: z.enum(['none', 'downloads']).optional(),
		requires: z.enum(['require', 'require-dev', 'all']).optional(),
	})
	.refine((a) => !a.next || !(a.order_by || a.requires));
const abandoned = z
	.union([z.boolean(), z.string(), z.literal(0), z.literal(1)])
	.nullish();
const summary = z.object({
	name: text,
	id: count.optional(),
	description: optional,
	url: optional,
	repository: optional,
	type: optional,
	language: optional,
	downloads: count.nullish(),
	favers: count.nullish(),
	abandoned,
	replacementPackage: optional,
	require: optional,
	'require-dev': optional,
	virtual: z.boolean().optional(),
});
const downloads = z.object({ total: count, monthly: count, daily: count });
const constraints = z
	.union([z.record(text, z.string()), z.tuple([])])
	.nullish();
const art = z
	.object({
		type: optional,
		url: optional,
		reference: optional,
		shasum: optional,
	})
	.nullish();
const manifest = z.object({
	name: text,
	version: text,
	version_normalized: optional,
	description: optional,
	homepage: optional,
	license: z.union([z.string(), z.array(z.string())]).nullish(),
	keywords: z.array(z.string()).nullish(),
	source: art,
	dist: art,
	type: optional,
	time: optional,
	'published-time': optional,
	require: constraints,
	'require-dev': constraints,
	replace: constraints,
	provide: constraints,
	conflict: constraints,
	suggest: constraints,
	abandoned,
	'default-branch': z.boolean().optional(),
});
const details = z.object({
	name: text,
	versions: z.union([z.record(text, manifest), z.tuple([])]),
	description: optional,
	time: optional,
	repository: optional,
	language: optional,
	type: optional,
	downloads: downloads.nullish(),
	favers: count.optional(),
	github_stars: count.nullish(),
	github_forks: count.nullish(),
	github_watchers: count.nullish(),
	github_open_issues: count.nullish(),
	maintainers: z
		.array(z.object({ name: text, avatar_url: optional }))
		.optional(),
	abandoned,
	dependents: count.optional(),
	suggesters: count.optional(),
});

// Never fetch repository URLs in the plugin. Restrict indexing requests to
// canonical project paths on public hosts, including nested GitLab groups.
const repository = text
	.max(2048)
	.refine((value) => {
		const parts = value.split('/');
		const [scheme, separator, host, ...segments] = parts;
		if (
			scheme !== 'https:' ||
			separator !== '' ||
			!host ||
			![
				'github.com',
				'gitlab.com',
				'bitbucket.org',
				'codeberg.org',
				'git.sr.ht',
				'gitee.com',
			].some((allowed) => allowed === host)
		)
			return false;
		if (segments.length < 2 || (host !== 'gitlab.com' && segments.length !== 2))
			return false;
		return segments.every(
			(part) => /^[a-z0-9_~.-]+$/i.test(part) && part !== '.' && part !== '..',
		);
	})
	.describe(
		'Canonical HTTPS repository URL on GitHub, GitLab, Bitbucket, Codeberg, SourceHut or Gitee.',
	);
const updateUrl = z.union([
	repository,
	text
		.max(350)
		.regex(
			/^https:\/\/packagist\.org\/(?!api\/)(?:packages\/)?[a-z0-9]+(?:[._-][a-z0-9]+)*\/[a-z0-9]+(?:[._-][a-z0-9]+)*$/i,
		),
]);
const name = text
	.max(300)
	.regex(/^[a-z0-9]+(?:[._-][a-z0-9]+)*\/[a-z0-9]+(?:[._-][a-z0-9]+)*$/i);
const maintainer = z.strictObject({
	name,
	username: text
		.min(2)
		.max(100)
		.regex(/^[^\\/"\s\p{C}<>#\[\]?%]+$/u)
		.refine((value) => value !== '..'),
});
const version = text
	.max(256)
	.refine((value) =>
		value
			.split('/')
			.every(
				(part) =>
					/^[a-z0-9_+@.-]+$/i.test(part) && part !== '.' && part !== '..',
			),
	)
	.describe(
		'Exact version as listed by Packagist, including a leading v or dev- when present.',
	);
export const mutationInputs = {
	'packages.create': z.strictObject({ repository }),
	'packages.edit': z.strictObject({ name, repository }),
	'packages.update': z.strictObject({ repository: updateUrl }),
	'maintainers.add': maintainer,
	'maintainers.remove': maintainer,
	'versions.delete': z.strictObject({ name, version }),
} as const;
const success = z.object({ status: z.literal('success') });
export const PackagistEndpointInputSchemas = {
	...mutationInputs,
	'packages.get': byName,
	'packages.search': z
		.object({
			q: text.max(512).optional(),
			tags: text.max(256).optional(),
			type: part.optional(),
			...page,
		})
		.refine((a) => Boolean(a.q || a.tags || a.type)),
	'packages.popular': z.object(page),
	'packages.names': scope,
	'packages.directory': scope,
	'packages.dependents': dependents,
	'stats.package': byName,
	'stats.registry': empty,
	'versions.list': byName.extend({
		dev: z.boolean().optional(),
		offset: count.optional(),
		limit: positive.max(100).optional(),
	}),
	'versions.get': byName.extend({
		dev: z.boolean().optional(),
		version: text.max(256),
	}),
	'changes.start': empty,
	'changes.list': z.object({ since: positive }),
} as const;
export const PackagistEndpointOutputSchemas = {
	'packages.create': success,
	'packages.edit': success,
	'packages.update': success.extend({
		jobs: z.array(text),
		type: text.optional(),
	}),
	'maintainers.add': success,
	'maintainers.remove': success,
	'versions.delete': z.strictObject({ status: z.literal(204) }),
	'packages.get': z.object({ package: details }),
	'packages.search': z.object({
		results: z.array(summary),
		total: count,
		next: optional,
	}),
	'packages.popular': z.object({
		packages: z.array(summary),
		total: count,
		next: optional,
	}),
	'packages.names': z.object({ packageNames: z.array(text) }),
	'packages.directory': z.object({
		packages: z.union([
			z.record(
				text,
				z.object({ type: optional, repository: optional, abandoned }),
			),
			z.tuple([]),
		]),
	}),
	'packages.dependents': z.object({
		packages: z.array(summary),
		next: optional,
		unordered: optional,
		ordered_by_downloads: optional,
	}),
	'stats.package': z.object({
		downloads,
		versions: z.array(z.string()),
		date: optional,
		average: z.union([z.string(), z.number()]).nullish(),
		favers: count.optional(),
	}),
	'stats.registry': z.object({
		totals: z.object({
			downloads: count,
			packages: count.optional(),
			versions: count.optional(),
		}),
	}),
	'versions.list': z.object({
		versions: z.array(manifest),
		total: count,
		nextOffset: count.nullable(),
	}),
	'versions.get': manifest,
	'changes.start': z.object({ timestamp: positive }),
	'changes.list': z.object({
		actions: z.array(
			z.object({
				type: z.enum(['update', 'delete', 'resync']),
				package: text,
				time: count,
			}),
		),
		timestamp: positive.optional(),
	}),
} as const satisfies Record<
	keyof typeof PackagistEndpointInputSchemas,
	z.ZodType
>;
export type PackagistOperation = keyof typeof PackagistEndpointInputSchemas;
export type PackagistEndpointInputs = {
	[K in PackagistOperation]: z.input<(typeof PackagistEndpointInputSchemas)[K]>;
};
export type PackagistEndpointOutputs = {
	[K in PackagistOperation]: z.output<
		(typeof PackagistEndpointOutputSchemas)[K]
	>;
};
