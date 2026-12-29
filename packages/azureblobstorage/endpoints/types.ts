import { z } from 'zod';

const container = z
	.string()
	.regex(/^(?:\$(?:root|web|logs)|[a-z0-9](?:[a-z0-9]|-(?!-)){1,61}[a-z0-9])$/)
	.describe('Azure container name');
const blob = z
	.string()
	.min(1)
	.max(1024)
	.refine(
		(name) =>
			name.split('/').every((segment) => segment !== '.' && segment !== '..'),
		'Blob paths cannot contain dot segments',
	)
	.describe('Blob name, including any slash-separated virtual directories');
const value = z.string().regex(/^[\x20-\x7E]*$/);
const condition = { ifMatch: value.optional(), ifNoneMatch: value.optional() };
const version = {
	snapshot: z.string().min(1).optional(),
	versionId: z.string().min(1).optional(),
};
const paging = {
	prefix: z.string().optional(),
	marker: z.string().min(1).optional(),
	maxResults: z.number().int().min(1).max(5000).optional(),
};
const blobRequest = { container, blob };
const metadata = z.record(z.string().regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/), value);
const tagSet = z
	.array(
		z.strictObject({
			key: z
				.string()
				.min(1)
				.max(128)
				.regex(/^[a-zA-Z0-9 +\-.:=\/_]+$/),
			value: z
				.string()
				.max(256)
				.regex(/^[a-zA-Z0-9 +\-.:=\/_]*$/),
		}),
	)
	.max(10)
	.refine(
		(tags) => new Set(tags.map(({ key }) => key)).size === tags.length,
		'Tag keys must be unique',
	);

export const AzureBlobStorageEndpointInputSchemas = {
	'account.getInfo': z.strictObject({}),
	'containers.list': z.strictObject(paging),
	'containers.create': z.strictObject({
		container,
		metadata: metadata.optional(),
	}),
	'containers.getProperties': z.strictObject({ container }),
	'containers.getMetadata': z.strictObject({ container }),
	'containers.setMetadata': z.strictObject({ container, metadata }),
	'containers.delete': z.strictObject({
		container,
		ifUnmodifiedSince: value.optional(),
	}),
	'containers.restore': z.strictObject({
		container,
		deletedVersion: z.string().min(1),
	}),
	'blobs.list': z.strictObject({
		container,
		...paging,
		delimiter: z.string().min(1).optional(),
	}),
	'blobs.getProperties': z.strictObject({
		...blobRequest,
		...version,
		...condition,
	}),
	'blobs.download': z.strictObject({
		...blobRequest,
		...version,
		...condition,
		range: z
			.string()
			.regex(/^bytes=\d+-\d*$/)
			.optional(),
	}),
	'blobs.upload': z.strictObject({
		...blobRequest,
		base64: z.base64(),
		contentType: value.optional(),
		metadata: metadata.optional(),
		...condition,
	}),
	'blobs.delete': z.strictObject({
		...blobRequest,
		...version,
		...condition,
		deleteSnapshots: z.enum(['include', 'only']).optional(),
	}),
	'blobs.undelete': z.strictObject(blobRequest),
	'blobs.setMetadata': z.strictObject({
		...blobRequest,
		metadata,
		...condition,
	}),
	'blobs.getTags': z.strictObject({ ...blobRequest, ...version }),
	'blobs.setTags': z.strictObject({
		...blobRequest,
		tags: tagSet,
		ifTags: value.optional(),
	}),
	'blobs.snapshot': z.strictObject({
		...blobRequest,
		metadata: metadata.optional(),
		...condition,
	}),
	'blobs.setTier': z.strictObject({
		...blobRequest,
		...version,
		tier: z.enum(['Hot', 'Cool', 'Cold', 'Archive']),
		rehydratePriority: z.enum(['High', 'Standard']).optional(),
	}),
} as const;

const properties = z.object({
	status: z.number().int(),
	etag: z.string().optional(),
	lastModified: z.string().optional(),
	contentType: z.string().optional(),
	contentLength: z.number().int().nonnegative().optional(),
	blobType: z.string().optional(),
	accessTier: z.string().optional(),
	versionId: z.string().optional(),
	snapshot: z.string().optional(),
	metadataNames: z.array(z.string()),
});
const account = z.object({
	status: z.number().int(),
	kind: z.string().optional(),
	sku: z.string().optional(),
	hierarchicalNamespace: z.boolean().optional(),
});
const containerPage = z.object({
	containers: z.array(
		z.object({
			name: z.string(),
			etag: z.string().optional(),
			lastModified: z.string().optional(),
		}),
	),
	nextMarker: z.string().optional(),
});
const blobPage = z.object({
	blobs: z.array(
		z.object({
			name: z.string(),
			etag: z.string().optional(),
			contentLength: z.number().int().nonnegative().optional(),
			contentType: z.string().optional(),
		}),
	),
	prefixes: z.array(z.string()),
	nextMarker: z.string().optional(),
});
const receivedTags = z.object({
	tags: z.array(z.object({ key: z.string(), value: z.string() })),
});
const downloaded = properties.extend({ base64: z.string() });

export const AzureBlobStorageEndpointOutputSchemas = {
	'account.getInfo': account,
	'containers.list': containerPage,
	'containers.create': properties,
	'containers.getProperties': properties,
	'containers.getMetadata': properties,
	'containers.setMetadata': properties,
	'containers.delete': properties,
	'containers.restore': properties,
	'blobs.list': blobPage,
	'blobs.getProperties': properties,
	'blobs.download': downloaded,
	'blobs.upload': properties,
	'blobs.delete': properties,
	'blobs.undelete': properties,
	'blobs.setMetadata': properties,
	'blobs.getTags': receivedTags,
	'blobs.setTags': properties,
	'blobs.snapshot': properties,
	'blobs.setTier': properties,
} as const;
