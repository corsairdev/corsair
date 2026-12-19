import { z } from 'zod';

// These are registry names, never npm install specs (files, URLs, git refs or aliases).
const name = z
	.string()
	.min(1)
	.max(214)
	.regex(/^(?:@[a-z0-9~-][\w.~-]*\/[\w~-]|[a-z0-9~])[\w.~-]*$/i);
const segment = z
	.string()
	.min(1)
	.max(214)
	.regex(/^[\w~-][\w.~-]*$/);
const pkg = z.strictObject({
	package: name.describe(
		'A registry package name, such as react or @types/node. Omit the version.',
	),
});
const organization = z.strictObject({
	org: segment.describe('Organization name without the leading @.'),
});
const team = organization.extend({
	team: segment.describe(
		'Team name within the organization, such as developers.',
	),
});
const weight = z.number().min(0).max(1).optional();
const version = z
	.string()
	.max(256)
	.regex(
		/^(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)(?:-[0-9A-Za-z-]+(?:\.[0-9A-Za-z-]+)*)?(?:\+[0-9A-Za-z-]+(?:\.[0-9A-Za-z-]+)*)?$/,
	)
	.describe('An exact release version, such as 1.2.3 or 1.2.3-beta.1.');
const tag = z
	.string()
	.min(1)
	.max(128)
	.regex(/^[\w~-][\w.~-]*$/)
	.refine(
		(value) => !/^(?:v?\d+(?:\.(?:\d+|x)){0,2}|x(?:\.x){0,2})$/i.test(value),
	)
	.refine(
		(value) =>
			!/^~v?\d/.test(value) &&
			!version.safeParse(value.replace(/^v/, '')).success &&
			!['__proto__', 'constructor', 'prototype', '_etag'].includes(value),
	);
const tagged = pkg.extend({
	tag: tag.describe(
		'A distribution tag, such as latest or beta. Version ranges are not tags.',
	),
});
const date = z.iso.date();
const dates = z.string().refine((value) => {
	const parts = value.split(':');
	return (
		parts.length <= 2 &&
		parts.every((day) => date.safeParse(day).success) &&
		(parts.length === 1 || parts[0]! <= parts[1]!)
	);
}, 'Use a day or an inclusive date range in YYYY-MM-DD:YYYY-MM-DD format');
const period = z
	.union([z.enum(['last-day', 'last-week', 'last-month', 'last-year']), dates])
	.describe(
		'Use last-day, last-week, last-month, last-year, YYYY-MM-DD or an inclusive YYYY-MM-DD:YYYY-MM-DD range.',
	);
const single = z.strictObject({
	period,
	package: name
		.optional()
		.describe(
			'Leave empty for the entire registry. A single scoped package is allowed.',
		),
});
const bulk = z
	.strictObject({
		period,
		packages: z
			.array(
				name.refine(
					(value) => !value.startsWith('@'),
					'Scoped packages need individual requests',
				),
			)
			.min(2)
			.max(128)
			.refine(
				(values) => new Set(values).size === values.length,
				'Use distinct packages',
			),
	})
	.refine(({ period }) => {
		const [start, end] = period.split(':');
		return !end || Date.parse(end) - Date.parse(start!) < 365 * 86400000;
	}, 'Bulk periods are limited to 365 days');

export const NpmEndpointInputSchemas = {
	'account.whoami': z.strictObject({}),
	'packages.search': z.strictObject({
		text: z
			.string()
			.trim()
			.min(1)
			.max(1024)
			.describe('Search by package name or keyword.'),
		size: z
			.number()
			.int()
			.min(1)
			.max(250)
			.optional()
			.describe('Page size, up to 250 packages.'),
		from: z
			.number()
			.int()
			.nonnegative()
			.optional()
			.describe('Zero-based offset of the first search result.'),
		quality: weight,
		popularity: weight,
		maintenance: weight,
	}),
	'packages.get': pkg.extend({
		abbreviated: z
			.boolean()
			.optional()
			.describe(
				'Request installation metadata without the README or per-version timestamps.',
			),
	}),
	'packages.listVersions': pkg,
	'packages.getVersion': pkg.extend({
		version: z
			.union([version, tag])
			.describe('Exact version or a distribution tag such as latest.'),
	}),
	'packages.attestations': pkg.extend({ version }),
	'distTags.list': pkg,
	'distTags.set': tagged.extend({ version }),
	'distTags.remove': tagged,
	'staged.list': z.strictObject({
		package: name.optional(),
		page: z.number().int().nonnegative().optional(),
		perPage: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Number of results per page. Defaults to 100.'),
	}),
	'staged.get': z.strictObject({
		id: z.guid().describe('Stage ID from staged.list.'),
	}),
	'access.trustedPublishers': pkg,
	'access.visibility': pkg,
	'access.collaborators': pkg,
	'users.packages': z.strictObject({ user: segment }),
	'organizations.packages': organization,
	'organizations.members': organization,
	'organizations.teams': organization,
	'teams.members': team,
	'teams.packages': team,
	'downloads.total': single,
	'downloads.daily': single,
	'downloads.bulkTotals': bulk,
	'downloads.bulkDaily': bulk,
	'downloads.byVersion': pkg,
} as const;

const count = z.number().int().nonnegative();
const text = z.string().min(1);
const strings = z.record(z.string(), z.string());
const tags = z.record(z.string(), z.string().regex(/^v?\d+\.\d+\.\d+/));
const person = z.object({
	name: z.string().nullish(),
	username: z.string().nullish(),
});
const funding = z.union([
	z.string(),
	z.object({ type: z.string().nullish(), url: z.string().nullish() }),
]);
const summary = {
	name: text,
	description: z.string().nullish(),
	keywords: z.union([z.array(z.string()), z.string()]).nullish(),
	homepage: z.string().nullish(),
	bugs: z
		.union([z.string(), z.object({ url: z.string().nullish() })])
		.nullish(),
	author: z.union([person, z.string()]).nullish(),
	repository: z
		.union([
			z.string(),
			z.object({
				url: z.string().nullish(),
				type: z.string().nullish(),
				directory: z.string().nullish(),
			}),
		])
		.nullish(),
	license: z
		.union([
			z.string(),
			z.object({ type: z.string().optional(), url: z.string().optional() }),
		])
		.nullish(),
	maintainers: z.array(z.union([person, z.string()])).nullish(),
};
const result = z.object({
	package: z.object({
		...summary,
		version: text,
		date: z.string().nullish(),
		links: strings.nullish(),
		publisher: person.nullish(),
	}),
	score: z
		.object({
			final: z.number(),
			detail: z
				.object({
					quality: z.number(),
					popularity: z.number(),
					maintenance: z.number(),
				})
				.optional(),
		})
		.optional(),
	searchScore: z.number().optional(),
	downloads: z.object({ weekly: count, monthly: count }).optional(),
	dependents: z.union([z.string(), count]).nullish(),
	flags: z.record(z.string(), z.union([z.boolean(), z.number()])).nullish(),
});
// npm accepts user-defined package.json fields. Return documented metadata only:
// install scripts, arbitrary config, signed URLs on attestations and _npmUser stay out.
const release = z.object({
	...summary,
	version: text,
	dist: z.object({
		tarball: text,
		shasum: z.string().nullish(),
		integrity: z.string().nullish(),
		unpackedSize: count.nullish(),
		fileCount: count.nullish(),
		attestations: z
			.object({
				url: z.string(),
				provenance: z.object({ predicateType: text }).nullish(),
			})
			.nullish(),
	}),
	dependencies: strings.nullish(),
	devDependencies: strings.nullish(),
	peerDependencies: strings.nullish(),
	optionalDependencies: strings.nullish(),
	acceptDependencies: strings.nullish(),
	bundleDependencies: z.union([z.array(z.string()), z.boolean()]).nullish(),
	peerDependenciesMeta: z
		.record(z.string(), z.object({ optional: z.boolean().nullish() }))
		.nullish(),
	bin: z.union([strings, z.string()]).nullish(),
	cpu: z.union([z.array(z.string()), z.string()]).nullish(),
	os: z.union([z.array(z.string()), z.string()]).nullish(),
	hasInstallScript: z.boolean().nullish(),
	_hasShrinkwrap: z.boolean().nullish(),
	funding: z.union([funding, z.array(funding)]).nullish(),
	engines: z.union([strings, z.array(z.string()), z.string()]).nullish(),
	deprecated: z.union([z.string(), z.boolean()]).nullish(),
	main: z.string().nullish(),
	types: z.string().nullish(),
	type: z.string().nullish(),
	gitHead: z.string().nullish(),
});
const metadata = z.object({
	modified: z.string().nullish(),
	...summary,
	'dist-tags': tags,
	versions: z.record(z.string(), release),
	time: strings.nullish(),
	readme: z.string().nullish(),
	readmeFilename: z.string().nullish(),
});
export const versionIndex = z.object({
	name: text,
	'dist-tags': tags,
	versions: z.record(
		z.string(),
		z.object({
			version: text,
			deprecated: z.union([z.string(), z.boolean()]).nullish(),
		}),
	),
	time: strings.nullish(),
});
// Only the release metadata used by npm stage list/view belongs in the result.
const stage = z.object({
	id: text,
	packageName: text,
	version: text,
	status: z.string().nullish(),
	tag: z.string().nullish(),
	createdAt: z.string().nullish(),
	actor: z.string().nullish(),
	actorType: z.string().nullish(),
	shasum: z.string().nullish(),
});
const trustedPublisher = z.object({
	id: text,
	type: text,
	environment: z.string().nullish(),
	claims: z.object({
		repository: z.string().nullish(),
		workflow_ref: z.object({ file: z.string() }).nullish(),
		project_path: z.string().nullish(),
		ci_config_ref_uri: z.object({ file: z.string() }).nullish(),
		environment: z.string().nullish(),
		project_id: z.union([z.string(), z.number()]).nullish(),
		ref_path: z.string().nullish(),
		pipeline_source: z.string().nullish(),
		'oidc.circleci.com/org-id': z.string().nullish(),
		'oidc.circleci.com/project-id': z.string().nullish(),
		'oidc.circleci.com/pipeline-definition-id': z.string().nullish(),
		'oidc.circleci.com/vcs-origin': z.string().nullish(),
		'oidc.circleci.com/context-ids': z.array(text).nullish(),
	}),
});
const permissions = z.record(
	z.string(),
	z.enum(['read', 'write', 'read-only', 'read-write']),
);
const timespan = { start: date, end: date, package: text.optional() };
const total = z.object({ ...timespan, downloads: count });
const daily = z.object({
	...timespan,
	downloads: z.array(z.object({ day: date, downloads: count })),
});
export const NpmEndpointOutputSchemas = {
	'account.whoami': z.object({ username: text }),
	'packages.search': z.object({
		objects: z.array(result),
		total: count,
		time: z.string().optional(),
	}),
	'packages.get': metadata,
	'packages.listVersions': z.object({
		name: text,
		'dist-tags': tags,
		versions: z.array(
			z.object({
				version: text,
				publishedAt: z.string().nullish(),
				deprecated: z.union([z.string(), z.boolean()]).nullish(),
			}),
		),
	}),
	'packages.getVersion': release,
	'packages.attestations': z.object({
		attestations: z.array(
			z.object({
				predicateType: text,
				bundle: z.object({ mediaType: text }).passthrough(),
			}),
		),
	}),
	'distTags.list': tags,
	'distTags.set': tags,
	'distTags.remove': tags,
	'staged.list': z.object({
		items: z.array(stage),
		total: count,
		page: count.optional(),
		perPage: count.optional(),
	}),
	'staged.get': stage,
	'access.trustedPublishers': z.array(trustedPublisher),
	'access.visibility': z.object({ public: z.boolean() }),
	'access.collaborators': permissions,
	'users.packages': permissions,
	'organizations.packages': permissions,
	'organizations.members': z.record(
		z.string(),
		z.enum(['admin', 'developer', 'owner']),
	),
	'organizations.teams': z.array(text),
	'teams.members': z.array(text),
	'teams.packages': permissions,
	'downloads.total': total,
	'downloads.daily': daily,
	'downloads.bulkTotals': z.record(z.string(), total.nullable()),
	'downloads.bulkDaily': z.record(z.string(), daily.nullable()),
	'downloads.byVersion': z.object({
		package: text,
		downloads: z.record(z.string(), count),
	}),
} as const satisfies Record<keyof typeof NpmEndpointInputSchemas, z.ZodType>;

export type NpmOperation = keyof typeof NpmEndpointInputSchemas;
export type NpmEndpointInputs = {
	[K in NpmOperation]: z.input<(typeof NpmEndpointInputSchemas)[K]>;
};
export type NpmEndpointOutputs = {
	[K in NpmOperation]: z.output<(typeof NpmEndpointOutputSchemas)[K]>;
};
