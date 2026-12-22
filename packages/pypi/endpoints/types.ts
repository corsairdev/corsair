import { z } from 'zod';

const project = z
	.string()
	.min(1)
	.max(128)
	.regex(/^[a-z0-9](?:[a-z0-9_.-]*[a-z0-9])?$/i)
	.describe(
		'A PyPI distribution name, such as beautifulsoup4. Dots, underscores and hyphens normalize to a single hyphen.',
	);
const version = z
	.string()
	.min(1)
	.max(256)
	.regex(/^[a-z\d][\w.!+-]*$/i)
	.describe('A specific release version from releases.list.');
const filename = z
	.string()
	.min(1)
	.max(512)
	.regex(/^[\w][\w.!+-]*$/)
	.describe('Exact filename returned by files.list or releases.get.');
const projectInput = z.strictObject({ project });
const releaseInput = projectInput.extend({ version });
const page = projectInput.extend({
	offset: z
		.number()
		.int()
		.nonnegative()
		.optional()
		.describe('Zero-based offset within the filtered project index.'),
	limit: z
		.number()
		.int()
		.min(1)
		.max(500)
		.optional()
		.describe('Maximum items to return, default 100.'),
});
const etag = z
	.string()
	.max(256)
	.regex(/^(?:W\/)?"[!#-~]+"$/);
const empty = z.strictObject({});
export const PyPIEndpointInputSchemas = {
	'projects.get': projectInput,
	'releases.get': releaseInput,
	'releases.list': page,
	'files.list': page.extend({
		includeYanked: z
			.boolean()
			.optional()
			.describe('Include files withdrawn by the publisher. Defaults to true.'),
		kind: z.enum(['wheel', 'source']).optional(),
	}),
	'files.get': projectInput.extend({ filename }),
	'index.check': z.strictObject({
		project: project
			.optional()
			.describe('Omit for a header-only check of the global index.'),
		etag: etag
			.optional()
			.describe(
				'Quoted ETag returned by the previous check of this same index.',
			),
	}),
	'integrity.getProvenance': releaseInput.extend({ filename }),
	'stats.get': empty,
	'feeds.newProjects': empty,
	'feeds.latestReleases': empty,
	'feeds.projectReleases': projectInput,
} as const;

const count = z.number().int().nonnegative();
const text = z.string().min(1);
const optional = z.string().nullish();
const strings = z.record(z.string(), z.string());
const metadata = z.union([z.boolean(), strings]).nullish();
const stringList = z.array(z.string()).nullish();
const distribution = z.object({
	filename: text,
	url: text,
	packagetype: text,
	digests: strings,
	size: count,
	python_version: optional,
	requires_python: optional,
	upload_time: optional,
	upload_time_iso_8601: optional,
	'core-metadata': metadata,
	yanked: z.boolean().nullish(),
	yanked_reason: optional,
});
// PyPI's project route also has a deprecated releases dictionary. Get versions
// from the Simple index instead, and return only the selected release's files.
const release = z.object({
	info: z.object({
		name: text,
		version: text,
		summary: optional,
		description: optional,
		description_content_type: optional,
		keywords: optional,
		license: optional,
		license_expression: optional,
		license_files: stringList,
		classifiers: stringList,
		dynamic: stringList,
		platform: optional,
		project_urls: strings.nullish(),
		home_page: optional,
		package_url: optional,
		project_url: optional,
		release_url: optional,
		requires_dist: stringList,
		requires_python: optional,
		provides_extra: stringList,
		yanked: z.boolean().nullish(),
		yanked_reason: optional,
	}),
	urls: z.array(distribution),
	last_serial: count.nullish(),
	ownership: z
		.object({
			organization: optional,
			roles: z.array(z.object({ role: text, user: text })).nullish(),
		})
		.nullish(),
});
const file = z.object({
	filename: text,
	url: text,
	hashes: strings,
	size: count.nullish(),
	'requires-python': optional,
	'core-metadata': metadata,
	'data-dist-info-metadata': metadata,
	'upload-time': optional,
	provenance: optional,
	yanked: z.union([z.boolean(), z.string()]).nullish(),
});
const indexHeader = {
	name: text,
	meta: z.object({ 'api-version': text, '_last-serial': count.optional() }),
	'project-status': z.object({ status: text, reason: optional }).nullish(),
};
export const simpleFiles = z.object({ ...indexHeader, files: z.array(file) });
export const simpleVersions = z.object({
	...indexHeader,
	versions: z.array(text),
});
const pagination = { total: count, nextOffset: count.nullable() };
const rss = z.object({
	items: z.array(
		z.object({
			title: text,
			link: z.string().url(),
			pubDate: text,
			description: optional,
			guid: optional,
		}),
	),
});
const provenance = z.object({
	version: count,
	attestation_bundles: z.array(
		z.object({
			publisher: z
				.object({
					kind: text,
					repository: optional,
					workflow: optional,
					environment: optional,
					// Attestation claims and transparency log entries depend on the publisher and log format.
					claims: z.record(z.string(), z.unknown()).nullish(),
				})
				.passthrough(),
			attestations: z.array(
				z.object({
					version: count,
					envelope: z.object({ signature: text, statement: text }),
					verification_material: z.object({
						certificate: text,
						transparency_entries: z.array(z.record(z.string(), z.unknown())),
					}),
				}),
			),
		}),
	),
});
export const PyPIEndpointOutputSchemas = {
	'projects.get': release,
	'releases.get': release,
	'releases.list': simpleVersions.extend(pagination),
	'files.list': simpleFiles.extend(pagination),
	'files.get': file,
	'index.check': z.object({
		modified: z.boolean(),
		etag,
		serial: count.optional(),
	}),
	'integrity.getProvenance': provenance,
	'stats.get': z.object({
		total_packages_size: count,
		top_packages: z.record(z.string(), z.object({ size: count })),
	}),
	'feeds.newProjects': rss,
	'feeds.latestReleases': rss,
	'feeds.projectReleases': rss,
} as const satisfies Record<keyof typeof PyPIEndpointInputSchemas, z.ZodType>;
export type PyPIOperation = keyof typeof PyPIEndpointInputSchemas;
export type PyPIEndpointInputs = {
	[K in PyPIOperation]: z.input<(typeof PyPIEndpointInputSchemas)[K]>;
};
export type PyPIEndpointOutputs = {
	[K in PyPIOperation]: z.output<(typeof PyPIEndpointOutputSchemas)[K]>;
};
