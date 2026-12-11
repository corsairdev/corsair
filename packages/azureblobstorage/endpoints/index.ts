import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import type { AzureBlobRequest } from '../client';
import {
	azureBlobRequest,
	encodeBlobName,
	maxBlobBytes,
	objectOf,
	parseXml,
	readBounded,
} from '../client';
import type { AzureBlobStorageContext } from '../index';
import {
	AzureBlobStorageEndpointInputSchemas as inputs,
	AzureBlobStorageEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof inputs;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

const sensitiveName =
	/(?:password|passcode|(?:access|api|private|shared)[_-]?key|secret|token|sas|signature|connection[_-]?string)/i;
const signed =
	/(?:[?&](?:sig|token|signature|sp|se)=|(?:AccountKey|SharedAccessKey)=)/i;

function metadataHeaders(
	metadata?: Record<string, string>,
): Record<string, string> {
	return Object.fromEntries(
		Object.entries(metadata ?? {}).map(([key, value]) => [
			`x-ms-meta-${key}`,
			value,
		]),
	);
}
function conditionHeaders(input: { ifMatch?: string; ifNoneMatch?: string }) {
	return { 'if-match': input.ifMatch, 'if-none-match': input.ifNoneMatch };
}
function positiveInteger(value: unknown) {
	if (typeof value !== 'string' || !/^\d+$/.test(value)) return undefined;
	const number = Number(value);
	return Number.isSafeInteger(number) ? number : undefined;
}
function asText(value: unknown) {
	return typeof value === 'string' && value !== '' ? value : undefined;
}
function properties(response: Response) {
	const read = (key: string) => response.headers.get(key) ?? undefined;
	return {
		status: response.status,
		etag: read('etag'),
		lastModified: read('last-modified'),
		contentType: read('content-type'),
		contentLength: positiveInteger(read('content-length')),
		blobType: read('x-ms-blob-type'),
		accessTier: read('x-ms-access-tier'),
		versionId: read('x-ms-version-id'),
		snapshot: read('x-ms-snapshot'),
		metadataNames: [...response.headers.keys()]
			.filter((key) => key.startsWith('x-ms-meta-') && !sensitiveName.test(key))
			.map((key) => key.slice('x-ms-meta-'.length)),
	};
}
function list(value: unknown) {
	return value === '' || value === undefined
		? []
		: Array.isArray(value)
			? value
			: [value];
}
function azureName(value: unknown) {
	if (typeof value === 'string') return value;
	const part = objectOf(value);
	const text = asText(part['#text']);
	return text && part['@_Encoded'] === 'true' ? decodeURIComponent(text) : text;
}
async function xml(response: Response) {
	return objectOf(
		parseXml((await readBounded(response, maxBlobBytes)).toString('utf8')),
	);
}
async function containerPage(response: Response) {
	const result = objectOf((await xml(response)).EnumerationResults);
	return {
		containers: list(objectOf(result.Containers).Container).map((entry) => {
			const item = objectOf(entry);
			const details = objectOf(item.Properties);
			return {
				name: azureName(item.Name),
				etag: asText(details.Etag),
				lastModified: asText(details['Last-Modified']),
			};
		}),
		nextMarker: asText(result.NextMarker),
	};
}
async function blobPage(response: Response) {
	const result = objectOf((await xml(response)).EnumerationResults);
	const items = objectOf(result.Blobs);
	return {
		blobs: list(items.Blob).map((entry) => {
			const item = objectOf(entry);
			const details = objectOf(item.Properties);
			return {
				name: azureName(item.Name),
				etag: asText(details.Etag),
				contentLength: positiveInteger(details['Content-Length']),
				contentType: asText(details['Content-Type']),
			};
		}),
		prefixes: list(items.BlobPrefix).map((entry) =>
			azureName(objectOf(entry).Name),
		),
		nextMarker: asText(result.NextMarker),
	};
}
async function tags(response: Response) {
	const result = objectOf((await xml(response)).Tags);
	const entries = list(objectOf(result.TagSet).Tag).map(objectOf);
	return {
		tags: entries.flatMap((item) => {
			const key = asText(item.Key);
			const value = typeof item.Value === 'string' ? item.Value : '';
			return key && !sensitiveName.test(key) && !signed.test(value)
				? [{ key, value }]
				: [];
		}),
	};
}
function xmlEscape(value: string) {
	return value
		.replaceAll('&', '&amp;')
		.replaceAll('<', '&lt;')
		.replaceAll('>', '&gt;');
}
function containerPath(container: string) {
	return `/${encodeURIComponent(container)}`;
}
function blobPath(input: { container: string; blob: string }) {
	return `${containerPath(input.container)}/${encodeBlobName(input.blob)}`;
}
function selectors(input: { snapshot?: string; versionId?: string }) {
	return { snapshot: input.snapshot, versionid: input.versionId };
}
function queryPage(input: {
	prefix?: string;
	marker?: string;
	maxResults?: number;
}) {
	return {
		prefix: input.prefix,
		marker: input.marker,
		maxresults: input.maxResults,
	};
}
function containerOperation(
	method: AzureBlobRequest['method'],
	container: string,
	query = {},
	headers = {},
): AzureBlobRequest {
	return {
		method,
		route: '/{container}',
		path: containerPath(container),
		query: { restype: 'container', ...query },
		headers,
	};
}
function blobOperation(
	method: AzureBlobRequest['method'],
	input: { container: string; blob: string },
	query = {},
	headers = {},
	body?: AzureBlobRequest['body'],
): AzureBlobRequest {
	return {
		method,
		route: '/{container}/{blob}',
		path: blobPath(input),
		query,
		headers,
		body,
	};
}

function operation<K extends Id>(
	id: K,
	build: (input: Input<K>) => AzureBlobRequest,
	decode: (response: Response) => unknown | Promise<unknown> = properties,
): CorsairEndpoint<AzureBlobStorageContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const parsed = inputs[id].safeParse(args ?? {});
		if (!parsed.success) {
			const reason = parsed.error.issues
				.slice(0, 4)
				.map((issue) =>
					issue.code === 'unrecognized_keys'
						? 'Unknown field'
						: `${String(issue.path[0] ?? 'input')}: ${issue.message}`,
				)
				.join(' | ');
			throw new Error(`Invalid input for Azure Blob Storage ${id}: ${reason}`);
		}
		const request = build(parsed.data as Input<K>);
		const response = await azureBlobRequest(ctx.key, request);
		return outputs[id].parse(await decode(response)) as Output<K>;
	};
}

export const azureblobstorageEndpoints = {
	account: {
		getInfo: operation(
			'account.getInfo',
			() => ({
				method: 'GET',
				path: '/',
				route: '/',
				query: { restype: 'account', comp: 'properties' },
			}),
			(response) => ({
				status: response.status,
				kind: response.headers.get('x-ms-account-kind') ?? undefined,
				sku: response.headers.get('x-ms-sku-name') ?? undefined,
				hierarchicalNamespace: response.headers.has('x-ms-is-hns-enabled')
					? response.headers.get('x-ms-is-hns-enabled') === 'true'
					: undefined,
			}),
		),
	},
	containers: {
		list: operation(
			'containers.list',
			(input) => ({
				method: 'GET',
				route: '/',
				path: '/',
				query: { comp: 'list', ...queryPage(input) },
			}),
			containerPage,
		),
		create: operation('containers.create', (input) =>
			containerOperation(
				'PUT',
				input.container,
				{},
				metadataHeaders(input.metadata),
			),
		),
		getProperties: operation('containers.getProperties', (input) =>
			containerOperation('HEAD', input.container),
		),
		getMetadata: operation('containers.getMetadata', (input) =>
			containerOperation('HEAD', input.container, { comp: 'metadata' }),
		),
		setMetadata: operation('containers.setMetadata', (input) =>
			containerOperation(
				'PUT',
				input.container,
				{ comp: 'metadata' },
				metadataHeaders(input.metadata),
			),
		),
		delete: operation('containers.delete', (input) =>
			containerOperation(
				'DELETE',
				input.container,
				{},
				{ 'if-unmodified-since': input.ifUnmodifiedSince },
			),
		),
		restore: operation('containers.restore', (input) =>
			containerOperation(
				'PUT',
				input.container,
				{ comp: 'undelete' },
				{
					'x-ms-deleted-container-name': input.container,
					'x-ms-deleted-container-version': input.deletedVersion,
				},
			),
		),
	},
	blobs: {
		list: operation(
			'blobs.list',
			(input) =>
				containerOperation('GET', input.container, {
					comp: 'list',
					...queryPage(input),
					delimiter: input.delimiter,
				}),
			blobPage,
		),
		getProperties: operation('blobs.getProperties', (input) =>
			blobOperation('HEAD', input, selectors(input), conditionHeaders(input)),
		),
		download: operation(
			'blobs.download',
			(input) => ({
				...blobOperation('GET', input, selectors(input), {
					...conditionHeaders(input),
					range: input.range,
				}),
				rawDownload: true,
			}),
			async (response) => ({
				...properties(response),
				base64: (await readBounded(response, maxBlobBytes)).toString('base64'),
			}),
		),
		upload: operation('blobs.upload', (input) => {
			if (Buffer.byteLength(input.base64, 'base64') > maxBlobBytes)
				throw new Error('Azure Blob Storage upload exceeds the 25 MiB limit');
			const bytes = Buffer.from(input.base64, 'base64');
			return blobOperation(
				'PUT',
				input,
				{},
				{
					...conditionHeaders(input),
					...metadataHeaders(input.metadata),
					'x-ms-blob-type': 'BlockBlob',
					'content-type': input.contentType ?? 'application/octet-stream',
					'content-length': String(bytes.length),
				},
				bytes,
			);
		}),
		delete: operation('blobs.delete', (input) =>
			blobOperation('DELETE', input, selectors(input), {
				...conditionHeaders(input),
				'x-ms-delete-snapshots': input.deleteSnapshots,
			}),
		),
		undelete: operation('blobs.undelete', (input) =>
			blobOperation('PUT', input, { comp: 'undelete' }),
		),
		setMetadata: operation('blobs.setMetadata', (input) =>
			blobOperation(
				'PUT',
				input,
				{ comp: 'metadata' },
				{ ...conditionHeaders(input), ...metadataHeaders(input.metadata) },
			),
		),
		getTags: operation(
			'blobs.getTags',
			(input) =>
				blobOperation('GET', input, { comp: 'tags', ...selectors(input) }),
			tags,
		),
		setTags: operation('blobs.setTags', (input) =>
			blobOperation(
				'PUT',
				input,
				{ comp: 'tags' },
				{ 'content-type': 'application/xml', 'x-ms-if-tags': input.ifTags },
				`<?xml version="1.0" encoding="utf-8"?><Tags><TagSet>${input.tags.map(({ key, value }) => `<Tag><Key>${xmlEscape(key)}</Key><Value>${xmlEscape(value)}</Value></Tag>`).join('')}</TagSet></Tags>`,
			),
		),
		snapshot: operation('blobs.snapshot', (input) =>
			blobOperation(
				'PUT',
				input,
				{ comp: 'snapshot' },
				{ ...conditionHeaders(input), ...metadataHeaders(input.metadata) },
			),
		),
		setTier: operation('blobs.setTier', (input) =>
			blobOperation(
				'PUT',
				input,
				{ comp: 'tier', ...selectors(input) },
				{
					'x-ms-access-tier': input.tier,
					'x-ms-rehydrate-priority': input.rehydratePriority,
				},
			),
		),
	},
} as const;
