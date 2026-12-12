import type { CorsairEndpoint } from 'corsair/core';
import { FileInputSchema, resolveFileInput } from 'corsair/http';
import { z } from 'zod';
import { responseBytes, scrubOutput, send } from '../client';
import type { FlotiqContext } from '../index';
import * as schema from './schemas';

const acknowledgement = z.object({
	ok: z.literal(true),
	status: z.number(),
	responseVerified: z.literal(false).optional(),
	response: z.unknown().optional(),
});
type Request = Parameters<typeof send>[1];
type Risk = 'read' | 'write' | 'destructive';

function actionableIssues(
	issues: readonly z.core.$ZodIssue[],
): z.core.$ZodIssue[] {
	return issues.flatMap((issue) => {
		if (issue.code !== 'invalid_union') return [issue];
		const nested = issue.errors
			.flat()
			.filter(
				(entry) => entry.code === 'unrecognized_keys' || entry.path.length > 0,
			);
		return nested.length
			? actionableIssues(nested).map((entry) => ({
					...entry,
					path: [...issue.path, ...entry.path],
				}))
			: [issue];
	});
}

function issueSummary(error: z.ZodError) {
	return actionableIssues(error.issues)
		.slice(0, 5)
		.map((issue) => {
			// Unknown input keys and keys in caller-defined JSON are arbitrary text.
			const path = issue.path.filter(
				(part) =>
					typeof part === 'number' || /^[a-z_]{1,32}$/.test(String(part)),
			);
			return `${path.join('.') || 'input'}: ${issue.code === 'unrecognized_keys' ? 'contains unknown fields' : issue.message}`;
		})
		.join(', ');
}

async function decode(response: Response): Promise<unknown> {
	const bytes = await responseBytes(response);
	if (!bytes.byteLength) return undefined;
	const text = Buffer.from(bytes).toString('utf8');
	if (!text.trim()) return undefined;
	try {
		return JSON.parse(text);
	} catch {
		return text;
	}
}

function operation<Input extends z.ZodType, Output extends z.ZodType>(
	id: string,
	riskLevel: Risk,
	description: string,
	input: Input,
	documented: Output,
	wire: (input: z.output<Input>) => Request & {
		file?: z.output<typeof FileInputSchema>;
		mediaType?: 'image' | 'file';
	},
) {
	const output = z.union([documented, acknowledgement]);
	const endpoint: CorsairEndpoint<
		FlotiqContext,
		z.input<Input>,
		z.output<Output> | z.output<typeof acknowledgement>
	> = async (ctx, raw) => {
		const valid = input.safeParse(raw ?? {});
		if (!valid.success)
			throw new Error(
				`Invalid Flotiq input for ${id}. ${issueSummary(valid.error)}`,
			);
		const { file, mediaType, ...request } = wire(valid.data);
		if (file) {
			const resolved = await resolveFileInput(file, {
				maxBytes: 25 * 1024 * 1024,
			});
			const body = new FormData();
			body.set('file', resolved.file);
			if (mediaType) body.set('type', mediaType);
			request.body = body;
			request.filename = resolved.filename;
		}
		const response = await send({ key: ctx.key }, request);
		const secrets = [ctx.key];
		let data: unknown;
		let readable = true;
		try {
			const decoded = await decode(response);
			data = scrubOutput(
				decoded,
				secrets,
				false,
				0,
				id.startsWith('types.') || id.startsWith('schema.'),
			);
		} catch (error) {
			if (riskLevel === 'read') {
				const reason =
					error instanceof Error &&
					error.message === 'Flotiq response exceeds the 25 MiB limit'
						? error.message
						: 'The Flotiq response could not be decoded';
				throw new Error(reason);
			}
			readable = false;
		}
		const parsed = documented.safeParse(data);
		const accepted = { ok: true as const, status: response.status };
		let result: z.output<Output> | z.output<typeof acknowledgement>;
		if (parsed.success) {
			result = parsed.data;
		} else if (data === undefined && readable) {
			result = accepted;
		} else if (riskLevel !== 'read') {
			result = {
				...accepted,
				responseVerified: false,
				...(data === undefined
					? {}
					: { response: scrubOutput(data, secrets, true) }),
			};
		} else {
			throw new Error(
				`Flotiq ${id} response did not match its documented schema. ${issueSummary(parsed.error)}`,
			);
		}

		return result;
	};
	return { endpoint, input, output, riskLevel, description };
}

const typesPath = '/api/v1/internal/contenttype';
const typeInput = z.strictObject({ name: schema.typeName });
const objectInput = z.strictObject({ ...typeInput.shape, id: schema.id });
const batchInput = z.strictObject({ ...typeInput.shape, ids: schema.ids });
const deleted = z.looseObject({
	id: z.string().optional(),
	message: z.string().optional(),
});
const paging = {
	page: z.int().min(1).optional(),
	limit: z.int().min(1).max(1000).optional(),
};
const objectsPath = (name: string) => `/api/v1/content/${name}`;
const oneObject = ({ name, id }: z.output<typeof objectInput>) =>
	`${objectsPath(name)}/${encodeURIComponent(id)}`;
function searchParams(input: z.output<typeof schema.searchInput>) {
	const { mode: _mode, filters, post_filters, geo_filters, ...query } = input;
	return {
		...query,
		...Object.fromEntries(
			Object.entries(filters ?? {}).map(([key, value]) => [
				`filters[${key}]`,
				value,
			]),
		),
		...Object.fromEntries(
			Object.entries(post_filters ?? {}).map(([key, value]) => [
				`post_filters[${key}]`,
				value,
			]),
		),
		...Object.fromEntries(
			Object.entries(geo_filters ?? {}).map(([key, value]) => [
				`geo_filters[${key}]`,
				value.join(','),
			]),
		),
	};
}

const operations = {
	'types.list': operation(
		'types.list',
		'read',
		'List reusable content type definitions with filtering and pagination.',
		schema.listTypes,
		schema.listOf(schema.type),
		(input) => ({ method: 'GET', path: typesPath, query: input }),
	),
	'types.get': operation(
		'types.get',
		'read',
		'Get a content type\u2019s schema and editor configuration.',
		z.strictObject({
			name: schema.typeName,
			resolveRef: z.boolean().optional(),
			strictSchema: z.boolean().optional(),
		}),
		schema.type,
		(input) => ({
			method: 'GET',
			path: `${typesPath}/${input.name}`,
			errorPath: '/api/v1/internal/contenttype/:name',
			query: { resolveRef: input.resolveRef, strictSchema: input.strictSchema },
		}),
	),
	'types.create': operation(
		'types.create',
		'write',
		'Define a new content type using a JSON Schema and Flotiq editor configuration.',
		schema.definition,
		schema.type,
		(input) => ({ method: 'POST', path: typesPath, body: input }),
	),
	'types.update': operation(
		'types.update',
		'destructive',
		'Replace the full content type definition. Incompatible property changes can reset stored content.',
		schema.definition,
		schema.type,
		(input) => ({
			method: 'PUT',
			path: `${typesPath}/${input.name}`,
			errorPath: '/api/v1/internal/contenttype/:name',
			body: input,
		}),
	),
	'types.delete': operation(
		'types.delete',
		'destructive',
		'Delete a content type and its content from the repository.',
		typeInput,
		deleted,
		(input) => ({
			method: 'DELETE',
			path: `${typesPath}/${input.name}`,
			errorPath: '/api/v1/internal/contenttype/:name',
		}),
	),
	'objects.list': operation(
		'objects.list',
		'read',
		'List objects of one content type with paging, field sorting, JSON-encoded filters, and optional relation hydration.',
		schema.list,
		schema.listOf(schema.object),
		(input) => ({
			method: 'GET',
			path: objectsPath(input.name),
			errorPath: '/api/v1/content/:name',
			mode: input.mode,
			query: {
				page: input.page,
				limit: input.limit,
				order_by: input.order_by,
				order_direction: input.order_direction,
				hydrate: input.hydrate,
				empty_first: input.empty_first,
				filters: input.filters && JSON.stringify(input.filters),
			},
		}),
	),
	'objects.get': operation(
		'objects.get',
		'read',
		'Get a single content object, optionally including draft content in preview mode and hydrated relations.',
		z.strictObject({
			...objectInput.shape,
			mode: schema.mode,
			hydrate: schema.hydrate,
		}),
		schema.object,
		(input) => ({
			method: 'GET',
			path: oneObject(input),
			errorPath: '/api/v1/content/:name/:id',
			mode: input.mode,
			query: { hydrate: input.hydrate },
		}),
	),
	'objects.create': operation(
		'objects.create',
		'destructive',
		'Create a content object. Creating content may publish it or run configured webhooks.',
		z.strictObject({ ...typeInput.shape, data: schema.payload }),
		schema.object,
		(input) => ({
			method: 'POST',
			path: objectsPath(input.name),
			errorPath: '/api/v1/content/:name',
			body: input.data,
		}),
	),
	'objects.replace': operation(
		'objects.replace',
		'destructive',
		'Replace an entire content object with all required fields for its type. This can overwrite data and trigger configured webhooks.',
		z.strictObject({ ...objectInput.shape, data: schema.payload }),
		schema.object,
		(input) => ({
			method: 'PUT',
			path: oneObject(input),
			errorPath: '/api/v1/content/:name/:id',
			body: input.data,
		}),
	),
	'objects.update': operation(
		'objects.update',
		'destructive',
		'Apply a partial update to a content object. Flotiq can run configured Update webhooks.',
		z.strictObject({ ...objectInput.shape, data: schema.payload }),
		schema.object,
		(input) => ({
			method: 'PATCH',
			path: oneObject(input),
			errorPath: '/api/v1/content/:name/:id',
			body: input.data,
		}),
	),
	'objects.delete': operation(
		'objects.delete',
		'destructive',
		'Delete a content object by ID and invoke configured Delete webhooks.',
		objectInput,
		deleted,
		(input) => ({
			method: 'DELETE',
			path: oneObject(input),
			errorPath: '/api/v1/content/:name/:id',
		}),
	),
	'objects.createMany': operation(
		'objects.createMany',
		'destructive',
		'Insert up to 100 objects. Use updateExisting to replace objects with matching IDs.',
		z.strictObject({
			...typeInput.shape,
			data: z.array(schema.payload).min(1).max(100),
			updateExisting: z.boolean().optional(),
		}),
		schema.batchResult,
		(input) => ({
			method: 'POST',
			path: `${objectsPath(input.name)}/batch`,
			errorPath: '/api/v1/content/:name/batch',
			query: { updateExisting: input.updateExisting },
			body: input.data,
		}),
	),
	'objects.deleteMany': operation(
		'objects.deleteMany',
		'destructive',
		'Delete a batch of content objects by explicit IDs.',
		batchInput,
		schema.batchResult,
		(input) => ({
			method: 'POST',
			path: `${objectsPath(input.name)}/batch-delete`,
			errorPath: '/api/v1/content/:name/batch-delete',
			body: input.ids,
		}),
	),
	'objects.publish': operation(
		'objects.publish',
		'destructive',
		'Publish a draft or modified object. Hydrate one level to publish related draft objects too.',
		z.strictObject({ ...objectInput.shape, hydrate: z.literal(1).optional() }),
		schema.object,
		(input) => ({
			method: 'POST',
			path: `${oneObject(input)}/publish`,
			errorPath: '/api/v1/content/:name/:id/publish',
			query: { hydrate: input.hydrate },
		}),
	),
	'objects.publishMany': operation(
		'objects.publishMany',
		'destructive',
		'Publish the content objects with the specified IDs in one content type.',
		batchInput,
		schema.batchResult,
		(input) => ({
			method: 'POST',
			path: `${objectsPath(input.name)}/batch-publish`,
			errorPath: '/api/v1/content/:name/batch-publish',
			body: input.ids,
		}),
	),
	'objects.unpublishMany': operation(
		'objects.unpublishMany',
		'destructive',
		'Unpublish the content objects with the specified IDs in one content type.',
		batchInput,
		schema.batchResult,
		(input) => ({
			method: 'POST',
			path: `${objectsPath(input.name)}/batch-unpublish`,
			errorPath: '/api/v1/content/:name/batch-unpublish',
			body: input.ids,
		}),
	),
	'objects.archiveMany': operation(
		'objects.archiveMany',
		'destructive',
		'Archive the content objects with the specified IDs in one content type.',
		batchInput,
		schema.batchResult,
		(input) => ({
			method: 'POST',
			path: `${objectsPath(input.name)}/batch-archive`,
			errorPath: '/api/v1/content/:name/batch-archive',
			body: input.ids,
		}),
	),
	'objects.listVersions': operation(
		'objects.listVersions',
		'read',
		'List the version history for a content object in page order.',
		z.strictObject({
			...objectInput.shape,
			...paging,
			order_by: z.string().optional(),
			order_direction: z.enum(['asc', 'desc']).optional(),
		}),
		schema.listOf(schema.object),
		(input) => ({
			method: 'GET',
			path: `${oneObject(input)}/version`,
			errorPath: '/api/v1/content/:name/:id/version',
			query: {
				page: input.page,
				limit: input.limit,
				order_by: input.order_by,
				order_direction: input.order_direction,
			},
		}),
	),
	'objects.getVersion': operation(
		'objects.getVersion',
		'read',
		'Get a specific historical version of a content object.',
		z.strictObject({ ...objectInput.shape, versionId: z.int().min(1) }),
		schema.object,
		(input) => ({
			method: 'GET',
			path: `${oneObject(input)}/version/${input.versionId}`,
			errorPath: '/api/v1/content/:name/:id/version/:versionId',
		}),
	),
	'search.query': operation(
		'search.query',
		'read',
		'Search content with full-text matching, facet aggregations, and optional numeric and geospatial filters.',
		schema.searchInput,
		schema.searchResults,
		(input) => ({
			method: 'GET',
			path: '/api/v1/search',
			mode: input.mode,
			query: searchParams(input),
		}),
	),
	'media.list': operation(
		'media.list',
		'read',
		'List the workspace media library with pagination.',
		z.strictObject(paging),
		schema.listOf(schema.object),
		(input) => ({
			method: 'GET',
			path: '/api/v1/content/_media',
			query: input,
		}),
	),
	'media.get': operation(
		'media.get',
		'read',
		'Get metadata and the original path for an uploaded media asset.',
		z.strictObject({ id: schema.id }),
		schema.object,
		(input) => ({
			method: 'GET',
			path: `/api/v1/content/_media/${encodeURIComponent(input.id)}`,
			errorPath: '/api/v1/content/_media/:id',
		}),
	),
	'media.upload': operation(
		'media.upload',
		'destructive',
		'Upload a media asset to Flotiq as multipart data. Upload size and storage depend on the account plan.',
		z.strictObject({ file: FileInputSchema, type: z.enum(['image', 'file']) }),
		schema.object,
		(input) => ({
			method: 'POST',
			path: '/api/media',
			file: input.file,
			mediaType: input.type,
		}),
	),
	'media.delete': operation(
		'media.delete',
		'destructive',
		'Permanently delete the media record and its associated asset.',
		z.strictObject({ id: schema.id }),
		deleted,
		(input) => ({
			method: 'DELETE',
			path: `/api/v1/content/_media/${encodeURIComponent(input.id)}`,
			errorPath: '/api/v1/content/_media/:id',
		}),
	),
	'schema.get': operation(
		'schema.get',
		'read',
		'Read the OpenAPI schema generated for the content types visible to the key.',
		z.strictObject({
			version: z.enum(['3.1', '3', '2']).optional(),
			user_only: z.boolean().optional(),
			hydrate: z.union([z.literal(0), z.literal(1)]).optional(),
		}),
		z.looseObject({ paths: z.record(z.string(), z.unknown()) }),
		(input) => ({
			method: 'GET',
			path: '/api/v1/open-api-schema.json',
			query: input,
		}),
	),
} as const;
export const flotiqEndpoints = {
	types: {
		list: operations['types.list'].endpoint,
		get: operations['types.get'].endpoint,
		create: operations['types.create'].endpoint,
		update: operations['types.update'].endpoint,
		delete: operations['types.delete'].endpoint,
	},
	objects: {
		list: operations['objects.list'].endpoint,
		get: operations['objects.get'].endpoint,
		create: operations['objects.create'].endpoint,
		replace: operations['objects.replace'].endpoint,
		update: operations['objects.update'].endpoint,
		delete: operations['objects.delete'].endpoint,
		createMany: operations['objects.createMany'].endpoint,
		deleteMany: operations['objects.deleteMany'].endpoint,
		publish: operations['objects.publish'].endpoint,
		publishMany: operations['objects.publishMany'].endpoint,
		unpublishMany: operations['objects.unpublishMany'].endpoint,
		archiveMany: operations['objects.archiveMany'].endpoint,
		listVersions: operations['objects.listVersions'].endpoint,
		getVersion: operations['objects.getVersion'].endpoint,
	},
	search: { query: operations['search.query'].endpoint },
	media: {
		list: operations['media.list'].endpoint,
		get: operations['media.get'].endpoint,
		upload: operations['media.upload'].endpoint,
		delete: operations['media.delete'].endpoint,
	},
	schema: { get: operations['schema.get'].endpoint },
};
type OperationId = keyof typeof operations;
function selectOperations<T>(
	select: (entry: (typeof operations)[OperationId]) => T,
): Record<OperationId, T> {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, select(op)]),
	) as Record<OperationId, T>;
}
export const flotiqEndpointSchemas = selectOperations(({ input, output }) => ({
	input,
	output,
}));
export const flotiqEndpointMeta = selectOperations(
	({ riskLevel, description }) => ({
		riskLevel,
		description,
	}),
);

export const flotiqEndpointInputSchemas = selectOperations(
	({ input }) => input,
);
export const flotiqEndpointOutputSchemas = selectOperations(
	({ output }) => output,
);
