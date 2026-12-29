import { z } from 'zod';

const empty = z.object({}).strict();
const text = z.string().min(1);
const optional = z.string().nullish();
const count = z.number().int().nonnegative();
const positive = count.positive();
const id = text.max(128).regex(/^(?=.*[A-Za-z0-9_])[A-Za-z0-9_.-]+$/);
const byId = z.object({ id });
const version = text.max(256).regex(/^[0-9][0-9A-Za-z.-]*$/);
// Use a normalized version from versions.list, including legacy fourth
// components and dotted prerelease identifiers. Never accept ranges.
const listingTarget = z.strictObject({
	id,
	version: text
		.max(256)
		.regex(/^\d+\.\d+\.\d+(?:\.\d+)?(?:-[0-9A-Za-z-]+(?:\.[0-9A-Za-z-]+)*)?$/),
});
const entryUrl = text
	.max(800)
	.regex(
		/^https:\/\/api\.nuget\.org\/v3\/catalog0\/data\/\d{4}(?:\.\d\d){5}\/[a-zA-Z0-9._+-]+\.json$/,
	);
const paging = {
	skip: count.max(3000).optional(),
	take: positive.max(1000).optional(),
	prerelease: z.boolean().optional(),
	packageType: text.max(100).optional(),
};
const suggestions = z.object({
	totalHits: count.optional(),
	data: z.array(text),
});
const words = z.union([z.string(), z.array(z.string())]).nullish();
const hit = z.object({
	id: text,
	version: text,
	registration: optional,
	title: optional,
	description: optional,
	summary: optional,
	iconUrl: optional,
	licenseUrl: optional,
	projectUrl: optional,
	tags: words,
	authors: words,
	owners: words,
	totalDownloads: count,
	verified: z.boolean().optional(),
	packageTypes: z.array(z.object({ name: text, version: optional })).optional(),
	versions: z
		.array(z.object({ version: text, downloads: count, '@id': optional }))
		.optional(),
});
const commit = { commitId: optional, commitTimeStamp: optional };
const details = z.object({
	id: text,
	version: text,
	'@id': optional,
	authors: words,
	title: optional,
	tags: words,
	description: optional,
	summary: optional,
	projectUrl: optional,
	licenseExpression: optional,
	licenseUrl: optional,
	iconUrl: optional,
	minClientVersion: optional,
	listed: z.boolean().nullish(),
	published: optional,
	packageContent: optional,
	requireLicenseAcceptance: z.boolean().nullish(),
	dependencyGroups: z
		.array(
			z.object({
				targetFramework: optional,
				dependencies: z
					.array(
						z.object({ id: text, range: optional, registration: optional }),
					)
					.nullish(),
			}),
		)
		.nullish(),
	deprecation: z
		.object({
			reasons: z.array(z.string()),
			message: optional,
			alternatePackage: z.object({ id: text, range: optional }).nullish(),
		})
		.nullish(),
});
const leaf = z.object({
	'@id': optional,
	catalogEntry: details,
	packageContent: optional,
	...commit,
});
const range = z.object({
	'@id': optional,
	count,
	lower: text,
	upper: text,
	items: z.array(leaf).optional(),
	...commit,
});
export const catalogIndex = z.object({
	count,
	...commit,
	items: z.array(
		z.object({
			'@id': text,
			count,
			commitTimeStamp: z.iso.datetime({ offset: true }),
			commitId: optional,
		}),
	),
});

export const NuGetEndpointInputSchemas = {
	'packages.search': z.object({ q: text.max(500), ...paging }),
	'packages.suggest': z.object({ q: text.max(500), ...paging }),
	'versions.suggest': z.object({ id, ...paging }),
	'versions.list': byId,
	'versions.get': byId.extend({ version }),
	'versions.unlist': listingTarget,
	'versions.relist': listingTarget,
	'registrations.index': byId,
	'registrations.page': byId.extend({ lower: version, upper: version }),
	'catalog.index': z.object({
		offset: count.optional(),
		limit: positive.max(500).optional(),
		after: z.iso.datetime({ offset: true }).optional(),
	}),
	'catalog.page': z.object({ page: count }),
	'catalog.entry': z.object({ url: entryUrl }),
	'registry.services': empty,
	'registry.signatures': empty,
	'tools.list': empty,
} as const;
export const NuGetEndpointOutputSchemas = {
	'packages.search': z.object({ totalHits: count, data: z.array(hit) }),
	'packages.suggest': suggestions,
	'versions.suggest': suggestions,
	'versions.list': z.object({ versions: z.array(text) }),
	'versions.get': z.object({
		'@id': optional,
		catalogEntry: text,
		packageContent: optional,
		published: optional,
		registration: optional,
		listed: z.boolean().nullish(),
	}),
	'versions.unlist': z.object({
		status: z.union([z.literal(200), z.literal(204)]),
	}),
	'versions.relist': z.object({ status: z.literal(200) }),
	'registrations.index': z.object({ count, items: z.array(range), ...commit }),
	'registrations.page': range.extend({ items: z.array(leaf) }),
	'catalog.index': catalogIndex.extend({ nextOffset: count.nullable() }),
	'catalog.page': z.object({
		count,
		...commit,
		items: z.array(
			z.object({
				'@id': text,
				'@type': text,
				commitId: optional,
				commitTimeStamp: text,
				'nuget:id': text,
				'nuget:version': text,
			}),
		),
	}),
	'catalog.entry': details.extend({
		'@type': z.union([text, z.array(text)]),
		'catalog:commitId': optional,
		'catalog:commitTimeStamp': optional,
		packageHash: optional,
		packageHashAlgorithm: optional,
		packageSize: count.nullish(),
		packageEntries: z
			.array(
				z.object({
					fullName: text,
					name: z.string(),
					length: count,
					compressedLength: count.optional(),
				}),
			)
			.nullish(),
		created: optional,
		lastEdited: optional,
		isPrerelease: z.boolean().optional(),
		repository: z
			.union([
				z.string(),
				z.object({
					type: optional,
					url: optional,
					commit: optional,
					branch: optional,
				}),
			])
			.nullish(),
	}),
	'registry.services': z.object({
		version: text,
		resources: z.array(
			z.object({
				'@id': text,
				'@type': z.union([text, z.array(text)]),
				comment: optional,
			}),
		),
	}),
	'registry.signatures': z.object({
		allRepositorySigned: z.boolean(),
		signingCertificates: z.array(
			z.object({
				fingerprints: z.record(text, text),
				subject: text,
				issuer: text,
				notBefore: text,
				notAfter: text,
				contentUrl: optional,
			}),
		),
	}),
	'tools.list': z.object({
		'nuget.exe': z.array(
			z.object({ version: text, url: text, stage: text, uploaded: text }),
		),
	}),
} as const satisfies Record<keyof typeof NuGetEndpointInputSchemas, z.ZodType>;
export type NuGetOperation = keyof typeof NuGetEndpointInputSchemas;
export type NuGetEndpointInputs = {
	[K in NuGetOperation]: z.input<(typeof NuGetEndpointInputSchemas)[K]>;
};
export type NuGetEndpointOutputs = {
	[K in NuGetOperation]: z.output<(typeof NuGetEndpointOutputSchemas)[K]>;
};
