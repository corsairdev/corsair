import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { Method } from '../client';
import { send } from '../client';
import type { AppwriteContext } from '../index';

function operation<
	// Resource-specific fields vary across operations. Keep the caller's
	// concrete input type in I and validate it with that operation's schema.
	I extends z.ZodType<Record<string, unknown>>,
	O extends z.ZodType,
>(
	id: string,
	method: Method,
	path: string,
	input: I,
	output: O,
	description: string,
	riskLevel: 'read' | 'write' | 'destructive',
	receiptStatus?: number,
) {
	const endpoint: CorsairEndpoint<
		AppwriteContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, raw) => {
		const parsed = input.safeParse(raw);
		if (!parsed.success) throw new Error('Invalid Appwrite ' + id + ' input');

		// The validated request may have any endpoint's fields. Only webhook
		// registration adds a server-side field, after checking the body shape.
		let request: Record<string, unknown> = parsed.data;
		if (id === 'webhooks.create') {
			// Read the per-account signing key only for registration. Keep it out of
			// caller arguments and the API result.
			const secret = await ctx.keys?.get_webhook_signature?.();
			if (!secret?.trim() || secret.length < 8 || secret.length > 256)
				throw new Error(
					'Store the Appwrite webhook signing key before registration',
				);
			const body = request.body;
			if (!body || typeof body !== 'object')
				throw new Error('Invalid Appwrite webhook input');
			request = { ...request, body: { ...body, secret } };
		}
		const response = await send(ctx.key, method, path, request, receiptStatus);

		const result = output.safeParse(response);
		if (!result.success)
			throw new Error('Invalid Appwrite ' + id + ' response');
		return result.data;
	};
	return { endpoint, input, output, description, riskLevel };
}

const text = z.string().min(1);
const resourceId = z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9._-]{0,35}$/);
const newId = z.union([resourceId, z.literal('unique()')]);
const columnKey = z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9_-]{0,254}$/);
const queries = z.array(text.max(4096)).max(100);
// A limit, cursor, sort or projection does not restrict which rows may
// be mutated. Only recognized row predicates satisfy the bulk safety check.
const predicates = new Set([
	'equal',
	'notEqual',
	'lessThan',
	'lessThanEqual',
	'greaterThan',
	'greaterThanEqual',
	'startsWith',
	'notStartsWith',
	'endsWith',
	'notEndsWith',
	'search',
	'notSearch',
	'regex',
	'contains',
	'containsAny',
	'containsAll',
	'notContains',
	'distanceEqual',
	'distanceNotEqual',
	'distanceGreaterThan',
	'distanceLessThan',
	'intersects',
	'notIntersects',
	'crosses',
	'notCrosses',
	'overlaps',
	'notOverlaps',
	'touches',
	'notTouches',
	'covers',
	'notCovers',
	'spatialEquals',
	'notSpatialEquals',
]);
// The provider accepts child queries as either objects or serialized strings.
// Parse exactly one layer per child. mutationQueries rejects malformed JSON.
// Child values come from parsed JSON and have no trusted type yet.
function nestedPredicate(child: unknown): boolean {
	return isPredicate(typeof child === 'string' ? JSON.parse(child) : child);
}
// JSON query values can contain nested AND/OR groups and spatial coordinates.
function isPredicate(query: unknown): boolean {
	if (
		!query ||
		typeof query !== 'object' ||
		!('method' in query) ||
		typeof query.method !== 'string'
	)
		return false;
	const { method } = query;
	const values =
		'values' in query && Array.isArray(query.values) ? query.values : [];
	if (method === 'and' || method === 'or')
		return values.length >= 2 && values.every(nestedPredicate);
	if (method === 'exists' || method === 'notExists')
		return (
			values.length > 0 &&
			values.every((value) => typeof value === 'string' && value.trim() !== '')
		);
	if (
		!('attribute' in query) ||
		typeof query.attribute !== 'string' ||
		!query.attribute.trim()
	)
		return false;
	if (method === 'isNull' || method === 'isNotNull') return true;
	if (method === 'elemMatch')
		return values.length > 0 && values.every(nestedPredicate);
	if (method === 'between' || method === 'notBetween')
		return values.length === 2;
	return predicates.has(method) && values.length > 0;
}
const mutationQueries = queries.refine((items) => {
	try {
		// Inspect every group so a valid earlier filter cannot hide a child
		// with malformed JSON in a later query.
		return items.map((item) => isPredicate(JSON.parse(item))).some(Boolean);
	} catch {
		return false;
	}
}, 'Include a row filter in bulk mutations');
// A JavaScript number can only represent a subset of the signed int64 range.
// Limit the spelling before calling BigInt, which also accepts non-decimal forms.
const int64Setting = z.union([
	z.int(),
	z
		.string()
		.regex(/^-?(?:0|[1-9]\d{0,18})$/)
		.pipe(
			z
				.string()
				.refine(
					(value) => z.int64().safeParse(BigInt(value)).success,
					'Outside the signed int64 range',
				),
		),
]);
const numericSetting = z.union([z.number(), z.string().regex(/^-?\d+$/)]);
const point = z.array(z.number());
const line = z.array(point);
// Columns come from the customer's table schema. Permit JSON values
// on write and preserve these dynamic columns on row reads below.
const data = z.record(z.string(), z.json());
const row = z
	.object({
		$id: text,
		$databaseId: text,
		$tableId: text,
		$createdAt: z.string().optional(),
		$updatedAt: z.string().optional(),
		$sequence: z.string().optional(),
		$permissions: z.array(z.string()).optional(),
	})
	.catchall(z.json());
// Grouped, distinct, aggregate and joined rows can omit any unselected IDs.
// Keep the full row contract on single-row requests and mutation responses.
const queryPage = z.object({
	total: z.int().nonnegative(),
	rows: z.array(row.partial({ $id: true, $databaseId: true, $tableId: true })),
});
const column = z.object({
	$createdAt: text.nullish(),
	$updatedAt: text.nullish(),
	format: z.string().nullish(),
	default: z
		.union([z.string(), z.number(), z.boolean(), point, line, z.array(line)])
		.nullish(),
	encrypt: z.boolean().nullish(),
	min: numericSetting.nullish(),
	max: numericSetting.nullish(),
	relatedTable: text.nullish(),
	relationType: z
		.enum(['oneToOne', 'oneToMany', 'manyToOne', 'manyToMany'])
		.nullish(),
	twoWay: z.boolean().nullish(),
	twoWayKey: z.string().nullish(),
	onDelete: z.enum(['cascade', 'restrict', 'setNull']).nullish(),
	side: z.enum(['parent', 'child']).nullish(),
	key: text,
	type: text,
	status: text,
	required: z.boolean().nullish(),
	array: z.boolean().nullish(),
	size: z.int().nullish(),
	elements: z.array(text).nullish(),
	description: z.string().nullish(),
});
const deleted = z.object({ status: z.literal(204) });
const databaseResult = z.object({
	$id: text,
	$createdAt: z.string().nullish(),
	$updatedAt: z.string().nullish(),
	name: z.string().nullish(),
	enabled: z.boolean().nullish(),
	description: z.string().nullish(),
	type: z.string().nullish(),
	status: z.string().nullish(),
	engine: z.string().nullish(),
});
const functionResult = z.object({
	$id: text,
	$createdAt: z.string().nullish(),
	$updatedAt: z.string().nullish(),
	name: z.string().nullish(),
	runtime: z.string().nullish(),
	enabled: z.boolean().nullish(),
	live: z.boolean().nullish(),
	logging: z.boolean().nullish(),
	deploymentId: z.string().nullish(),
	schedule: z.string().nullish(),
	timeout: z.int().nullish(),
	events: z.array(z.string()).nullish(),
});
const runtimeResult = z.object({
	$id: text,
	key: z.string().nullish(),
	name: z.string().nullish(),
	version: z.string().nullish(),
	base: z.string().nullish(),
	supports: z.array(z.string()).nullish(),
});
const deploymentResult = z.object({
	$id: text,
	$createdAt: z.string().nullish(),
	$updatedAt: z.string().nullish(),
	type: z.string().nullish(),
	resourceId: z.string().nullish(),
	resourceType: z.string().nullish(),
	status: z.string().nullish(),
	buildId: z.string().nullish(),
	activate: z.boolean().nullish(),
	buildDuration: z.int().nullish(),
});
const executionResult = z.object({
	$id: text,
	$createdAt: z.string().nullish(),
	$updatedAt: z.string().nullish(),
	resourceId: z.string().nullish(),
	resourceType: z.string().nullish(),
	deploymentId: z.string().nullish(),
	trigger: z.string().nullish(),
	status: z.string().nullish(),
	responseStatusCode: z.int().nullish(),
	duration: z.number().nullish(),
	scheduledAt: z.string().nullish(),
});
const bucketResult = z.object({
	$permissions: z.array(z.string()).nullish(),
	compression: z.enum(['none', 'gzip', 'zstd']).nullish(),
	stripMetadata: z.boolean().nullish(),
	transformations: z.boolean().nullish(),
	totalSize: numericSetting.nullish(),
	$id: text,
	$createdAt: z.string().nullish(),
	$updatedAt: z.string().nullish(),
	name: z.string().nullish(),
	fileSecurity: z.boolean().nullish(),
	description: z.string().nullish(),
	enabled: z.boolean().nullish(),
	maximumFileSize: z.int().nullish(),
	allowedFileExtensions: z.array(z.string()).nullish(),
	encryption: z.boolean().nullish(),
	antivirus: z.boolean().nullish(),
});
const fileResult = z.object({
	$id: text,
	$createdAt: z.string().nullish(),
	$updatedAt: z.string().nullish(),
	bucketId: z.string().nullish(),
	name: z.string().nullish(),
	mimeType: z.string().nullish(),
	sizeOriginal: z.int().nullish(),
	chunksTotal: z.int().nullish(),
	chunksUploaded: z.int().nullish(),
});
const transactionResult = z.object({
	$id: text,
	$createdAt: z.string().nullish(),
	$updatedAt: z.string().nullish(),
	status: z.string().nullish(),
	operations: z.int().nullish(),
	expiresAt: z.string().nullish(),
});
const tableResult = z.object({
	$id: text,
	$createdAt: z.string().nullish(),
	$updatedAt: z.string().nullish(),
	name: z.string().nullish(),
	databaseId: z.string().nullish(),
	description: z.string().nullish(),
	enabled: z.boolean().nullish(),
	rowSecurity: z.boolean().nullish(),
	bytesMax: z.int().nullish(),
	bytesUsed: z.int().nullish(),
});
const columnIndexResult = z.object({
	$id: text,
	$createdAt: z.string().nullish(),
	$updatedAt: z.string().nullish(),
	key: z.string().nullish(),
	type: z.string().nullish(),
	status: z.string().nullish(),
	columns: z.array(z.string()).nullish(),
	orders: z.array(z.string()).nullish(),
	description: z.string().nullish(),
});
const teamResult = z.object({
	$id: text,
	$createdAt: z.string().nullish(),
	$updatedAt: z.string().nullish(),
	name: z.string().nullish(),
	total: z.int().nullish(),
	ssoRequired: z.boolean().nullish(),
});
const membershipResult = z.object({
	$id: text,
	$createdAt: z.string().nullish(),
	$updatedAt: z.string().nullish(),
	userId: z.string().nullish(),
	teamId: z.string().nullish(),
	roles: z.array(z.string()).nullish(),
	confirm: z.boolean().nullish(),
	invited: z.string().nullish(),
	joined: z.string().nullish(),
});
const userResult = z.object({
	$id: text,
	$createdAt: z.string().nullish(),
	$updatedAt: z.string().nullish(),
	registration: z.string().nullish(),
	labels: z.array(z.string()).nullish(),
	status: z.boolean().nullish(),
	emailVerification: z.boolean().nullish(),
	phoneVerification: z.boolean().nullish(),
	mfa: z.boolean().nullish(),
});
const webhookResult = z.object({
	$id: text,
	$createdAt: z.string().nullish(),
	$updatedAt: z.string().nullish(),
	name: z.string().nullish(),
	events: z.array(z.string()).nullish(),
	tls: z.boolean().nullish(),
	enabled: z.boolean().nullish(),
	attempts: z.int().nullish(),
});

const operations = {
	'databases.list': operation(
		'databases.list',
		'GET',
		'/tablesdb',
		z.strictObject({
			queries: queries.optional(),
			search: text.max(256).optional(),
			total: z.boolean().optional(),
		}),
		z.object({
			total: z.int().nonnegative(),
			databases: z.array(databaseResult),
		}),
		'List databases.',
		'read',
	),
	'databases.create': operation(
		'databases.create',
		'POST',
		'/tablesdb',
		z.strictObject({
			body: z.strictObject({
				databaseId: newId,
				name: text,
				enabled: z.boolean().optional(),
				description: z.string().optional(),
			}),
		}),
		databaseResult,
		'Create database.',
		'write',
	),
	'functions.list': operation(
		'functions.list',
		'GET',
		'/functions',
		z.strictObject({
			queries: queries.optional(),
			search: text.max(256).optional(),
			total: z.boolean().optional(),
		}),
		z.object({
			total: z.int().nonnegative(),
			functions: z.array(functionResult),
		}),
		'List functions.',
		'read',
	),
	'functions.create': operation(
		'functions.create',
		'POST',
		'/functions',
		z.strictObject({
			body: z.strictObject({
				functionId: newId,
				name: text,
				runtime: text,
				execute: z.array(z.string()).optional(),
				events: z.array(z.string()).optional(),
				schedule: z.string().optional(),
				timeout: z.int().optional(),
				enabled: z.boolean().optional(),
				logging: z.boolean().optional(),
				entrypoint: z.string().optional(),
				description: z.string().optional(),
			}),
		}),
		functionResult,
		'Create function.',
		'destructive',
	),
	'functions.listRuntimes': operation(
		'functions.listRuntimes',
		'GET',
		'/functions/runtimes',
		z.strictObject({ total: z.boolean().optional() }),
		z.object({
			total: z.int().nonnegative(),
			runtimes: z.array(runtimeResult),
		}),
		'List runtimes.',
		'read',
	),
	'functions.get': operation(
		'functions.get',
		'GET',
		'/functions/{functionId}',
		z.strictObject({ functionId: resourceId }),
		functionResult,
		'Get function.',
		'read',
	),
	'functions.update': operation(
		'functions.update',
		'PUT',
		'/functions/{functionId}',
		z.strictObject({
			functionId: resourceId,
			body: z.strictObject({
				name: text,
				runtime: text.optional(),
				execute: z.array(z.string()).nullable().optional(),
				events: z.array(z.string()).nullable().optional(),
				schedule: z.string().nullable().optional(),
				timeout: z.int().nullable().optional(),
				enabled: z.boolean().nullable().optional(),
				logging: z.boolean().nullable().optional(),
				entrypoint: z.string().nullable().optional(),
				description: z.string().nullable().optional(),
			}),
		}),
		functionResult,
		'Update function.',
		'destructive',
	),
	'functions.delete': operation(
		'functions.delete',
		'DELETE',
		'/functions/{functionId}',
		z.strictObject({ functionId: resourceId }),
		deleted,
		'Delete function.',
		'destructive',
		204,
	),
	'functions.updateFunctionDeployment': operation(
		'functions.updateFunctionDeployment',
		'PATCH',
		'/functions/{functionId}/deployment',
		z.strictObject({
			functionId: resourceId,
			body: z.strictObject({ deploymentId: resourceId }),
		}),
		functionResult,
		"Update function's deployment.",
		'destructive',
	),
	'functions.listDeployments': operation(
		'functions.listDeployments',
		'GET',
		'/functions/{functionId}/deployments',
		z.strictObject({
			functionId: resourceId,
			queries: queries.optional(),
			search: text.max(256).optional(),
			total: z.boolean().optional(),
		}),
		z.object({
			total: z.int().nonnegative(),
			deployments: z.array(deploymentResult),
		}),
		'List deployments.',
		'read',
	),
	'functions.getDeployment': operation(
		'functions.getDeployment',
		'GET',
		'/functions/{functionId}/deployments/{deploymentId}',
		z.strictObject({ functionId: resourceId, deploymentId: resourceId }),
		deploymentResult,
		'Get deployment.',
		'read',
	),
	'functions.deleteDeployment': operation(
		'functions.deleteDeployment',
		'DELETE',
		'/functions/{functionId}/deployments/{deploymentId}',
		z.strictObject({ functionId: resourceId, deploymentId: resourceId }),
		deleted,
		'Delete deployment.',
		'destructive',
		204,
	),
	'executions.list': operation(
		'executions.list',
		'GET',
		'/functions/{functionId}/executions',
		z.strictObject({
			functionId: resourceId,
			queries: queries.optional(),
			total: z.boolean().optional(),
		}),
		z.object({
			total: z.int().nonnegative(),
			executions: z.array(executionResult),
		}),
		'List executions.',
		'read',
	),
	'executions.create': operation(
		'executions.create',
		'POST',
		'/functions/{functionId}/executions',
		z.strictObject({
			functionId: resourceId,
			body: z.strictObject({
				body: z.string().optional(),
				async: z.boolean().optional(),
				path: z.string().optional(),
				method: z
					.enum(['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS', 'HEAD'])
					.optional(),
				scheduledAt: z.string().nullable().optional(),
			}),
		}),
		executionResult,
		'Create execution.',
		'destructive',
	),
	'executions.get': operation(
		'executions.get',
		'GET',
		'/functions/{functionId}/executions/{executionId}',
		z.strictObject({ functionId: resourceId, executionId: resourceId }),
		executionResult,
		'Get execution.',
		'read',
	),
	'executions.delete': operation(
		'executions.delete',
		'DELETE',
		'/functions/{functionId}/executions/{executionId}',
		z.strictObject({ functionId: resourceId, executionId: resourceId }),
		deleted,
		'Delete execution.',
		'destructive',
		204,
	),
	'buckets.list': operation(
		'buckets.list',
		'GET',
		'/storage/buckets',
		z.strictObject({
			queries: queries.optional(),
			search: text.max(256).optional(),
			total: z.boolean().optional(),
		}),
		z.object({ total: z.int().nonnegative(), buckets: z.array(bucketResult) }),
		'List buckets.',
		'read',
	),
	'buckets.create': operation(
		'buckets.create',
		'POST',
		'/storage/buckets',
		z.strictObject({
			body: z.strictObject({
				bucketId: newId,
				name: text,
				permissions: z.array(z.string()).nullable().optional(),
				fileSecurity: z.boolean().optional(),
				enabled: z.boolean().optional(),
				maximumFileSize: z.int().optional(),
				allowedFileExtensions: z.array(z.string()).optional(),
				compression: z.enum(['none', 'gzip', 'zstd']).optional(),
				encryption: z.boolean().optional(),
				antivirus: z.boolean().optional(),
				transformations: z.boolean().optional(),
				description: z.string().optional(),
				stripMetadata: z.boolean().optional(),
			}),
		}),
		bucketResult,
		'Create bucket.',
		'destructive',
	),
	'buckets.get': operation(
		'buckets.get',
		'GET',
		'/storage/buckets/{bucketId}',
		z.strictObject({ bucketId: resourceId }),
		bucketResult,
		'Get bucket.',
		'read',
	),
	'buckets.update': operation(
		'buckets.update',
		'PUT',
		'/storage/buckets/{bucketId}',
		z.strictObject({
			bucketId: resourceId,
			body: z.strictObject({
				name: text,
				permissions: z.array(z.string()).nullable().optional(),
				fileSecurity: z.boolean().optional(),
				enabled: z.boolean().optional(),
				maximumFileSize: z.int().nullable().optional(),
				allowedFileExtensions: z.array(z.string()).optional(),
				compression: z.enum(['none', 'gzip', 'zstd']).nullable().optional(),
				encryption: z.boolean().nullable().optional(),
				antivirus: z.boolean().optional(),
				transformations: z.boolean().optional(),
				description: z.string().nullable().optional(),
				stripMetadata: z.boolean().nullable().optional(),
			}),
		}),
		bucketResult,
		'Update bucket.',
		'destructive',
	),
	'buckets.delete': operation(
		'buckets.delete',
		'DELETE',
		'/storage/buckets/{bucketId}',
		z.strictObject({ bucketId: resourceId }),
		deleted,
		'Delete bucket.',
		'destructive',
		204,
	),
	'files.list': operation(
		'files.list',
		'GET',
		'/storage/buckets/{bucketId}/files',
		z.strictObject({
			bucketId: resourceId,
			queries: queries.optional(),
			search: text.max(256).optional(),
			total: z.boolean().optional(),
		}),
		z.object({ total: z.int().nonnegative(), files: z.array(fileResult) }),
		'List files.',
		'read',
	),
	'files.get': operation(
		'files.get',
		'GET',
		'/storage/buckets/{bucketId}/files/{fileId}',
		z.strictObject({ bucketId: resourceId, fileId: resourceId }),
		fileResult,
		'Get file.',
		'read',
	),
	'files.update': operation(
		'files.update',
		'PUT',
		'/storage/buckets/{bucketId}/files/{fileId}',
		z.strictObject({
			bucketId: resourceId,
			fileId: resourceId,
			body: z.strictObject({
				name: text.optional(),
				permissions: z.array(z.string()).nullable().optional(),
			}),
		}),
		fileResult,
		'Update file.',
		'destructive',
	),
	'files.delete': operation(
		'files.delete',
		'DELETE',
		'/storage/buckets/{bucketId}/files/{fileId}',
		z.strictObject({ bucketId: resourceId, fileId: resourceId }),
		deleted,
		'Delete file.',
		'destructive',
		204,
	),
	'transactions.list': operation(
		'transactions.list',
		'GET',
		'/tablesdb/transactions',
		z.strictObject({
			queries: queries.optional(),
			total: z.boolean().optional(),
		}),
		z.object({
			total: z.int().nonnegative(),
			transactions: z.array(transactionResult),
		}),
		'List transactions.',
		'read',
	),
	'transactions.create': operation(
		'transactions.create',
		'POST',
		'/tablesdb/transactions',
		z.strictObject({ body: z.strictObject({ ttl: z.int().optional() }) }),
		transactionResult,
		'Create transaction.',
		'write',
	),
	'transactions.get': operation(
		'transactions.get',
		'GET',
		'/tablesdb/transactions/{transactionId}',
		z.strictObject({ transactionId: resourceId }),
		transactionResult,
		'Get transaction.',
		'read',
	),
	'transactions.update': operation(
		'transactions.update',
		'PATCH',
		'/tablesdb/transactions/{transactionId}',
		z.strictObject({
			transactionId: resourceId,
			body: z
				.strictObject({
					commit: z.boolean().optional(),
					rollback: z.boolean().optional(),
				})
				.refine((b) => !!b.commit !== !!b.rollback),
		}),
		transactionResult,
		'Update transaction.',
		'destructive',
	),
	'transactions.delete': operation(
		'transactions.delete',
		'DELETE',
		'/tablesdb/transactions/{transactionId}',
		z.strictObject({ transactionId: resourceId }),
		deleted,
		'Delete transaction.',
		'destructive',
		204,
	),
	'databases.get': operation(
		'databases.get',
		'GET',
		'/tablesdb/{databaseId}',
		z.strictObject({ databaseId: resourceId }),
		databaseResult,
		'Get database.',
		'read',
	),
	'databases.update': operation(
		'databases.update',
		'PUT',
		'/tablesdb/{databaseId}',
		z.strictObject({
			databaseId: resourceId,
			body: z.strictObject({
				name: text.optional(),
				enabled: z.boolean().optional(),
				description: z.string().nullable().optional(),
			}),
		}),
		databaseResult,
		'Update database.',
		'write',
	),
	'databases.delete': operation(
		'databases.delete',
		'DELETE',
		'/tablesdb/{databaseId}',
		z.strictObject({ databaseId: resourceId }),
		deleted,
		'Delete database.',
		'destructive',
		204,
	),
	'tables.list': operation(
		'tables.list',
		'GET',
		'/tablesdb/{databaseId}/tables',
		z.strictObject({
			databaseId: resourceId,
			queries: queries.optional(),
			search: text.max(256).optional(),
			total: z.boolean().optional(),
		}),
		z.object({ total: z.int().nonnegative(), tables: z.array(tableResult) }),
		'List tables.',
		'read',
	),
	'tables.create': operation(
		'tables.create',
		'POST',
		'/tablesdb/{databaseId}/tables',
		z.strictObject({
			databaseId: resourceId,
			body: z.strictObject({
				tableId: newId,
				name: text,
				permissions: z.array(z.string()).nullable().optional(),
				rowSecurity: z.boolean().optional(),
				enabled: z.boolean().optional(),
				description: z.string().optional(),
			}),
		}),
		tableResult,
		'Create table.',
		'write',
	),
	'tables.get': operation(
		'tables.get',
		'GET',
		'/tablesdb/{databaseId}/tables/{tableId}',
		z.strictObject({ databaseId: resourceId, tableId: resourceId }),
		tableResult,
		'Get table.',
		'read',
	),
	'tables.update': operation(
		'tables.update',
		'PUT',
		'/tablesdb/{databaseId}/tables/{tableId}',
		z.strictObject({
			databaseId: resourceId,
			tableId: resourceId,
			body: z.strictObject({
				name: text.optional(),
				permissions: z.array(z.string()).nullable().optional(),
				rowSecurity: z.boolean().nullable().optional(),
				enabled: z.boolean().nullable().optional(),
				description: z.string().nullable().optional(),
			}),
		}),
		tableResult,
		'Update table.',
		'destructive',
	),
	'tables.delete': operation(
		'tables.delete',
		'DELETE',
		'/tablesdb/{databaseId}/tables/{tableId}',
		z.strictObject({ databaseId: resourceId, tableId: resourceId }),
		deleted,
		'Delete table.',
		'destructive',
		204,
	),
	'columns.list': operation(
		'columns.list',
		'GET',
		'/tablesdb/{databaseId}/tables/{tableId}/columns',
		z.strictObject({
			databaseId: resourceId,
			tableId: resourceId,
			queries: queries.optional(),
			total: z.boolean().optional(),
		}),
		z.object({ total: z.int().nonnegative(), columns: z.array(column) }),
		'List columns.',
		'read',
	),
	'columns.createBigInt': operation(
		'columns.createBigInt',
		'POST',
		'/tablesdb/{databaseId}/tables/{tableId}/columns/bigint',
		z.strictObject({
			databaseId: resourceId,
			tableId: resourceId,
			body: z.strictObject({
				key: columnKey,
				required: z.boolean(),
				min: int64Setting.nullable().optional(),
				max: int64Setting.nullable().optional(),
				default: int64Setting.nullable().optional(),
				array: z.boolean().optional(),
				description: z.string().optional(),
			}),
		}),
		column,
		'Create a BigInt column. Pass large signed int64 settings as decimal strings.',
		'write',
	),
	'columns.updateBigInt': operation(
		'columns.updateBigInt',
		'PATCH',
		'/tablesdb/{databaseId}/tables/{tableId}/columns/bigint/{key}',
		z.strictObject({
			databaseId: resourceId,
			tableId: resourceId,
			key: columnKey,
			body: z.strictObject({
				required: z.boolean(),
				min: int64Setting.nullable().optional(),
				max: int64Setting.nullable().optional(),
				default: int64Setting.nullable(),
				newKey: columnKey.nullable().optional(),
				description: z.string().nullable().optional(),
			}),
		}),
		column,
		'Update a BigInt column. Pass large signed int64 settings as decimal strings.',
		'destructive',
	),
	'columns.createBoolean': operation(
		'columns.createBoolean',
		'POST',
		'/tablesdb/{databaseId}/tables/{tableId}/columns/boolean',
		z.strictObject({
			databaseId: resourceId,
			tableId: resourceId,
			body: z.strictObject({
				key: columnKey,
				required: z.boolean(),
				default: z.boolean().nullable().optional(),
				array: z.boolean().optional(),
				description: z.string().optional(),
			}),
		}),
		column,
		'Create boolean column.',
		'write',
	),
	'columns.updateBoolean': operation(
		'columns.updateBoolean',
		'PATCH',
		'/tablesdb/{databaseId}/tables/{tableId}/columns/boolean/{key}',
		z.strictObject({
			databaseId: resourceId,
			tableId: resourceId,
			key: columnKey,
			body: z.strictObject({
				required: z.boolean(),
				default: z.boolean().nullable(),
				newKey: columnKey.nullable().optional(),
				description: z.string().nullable().optional(),
			}),
		}),
		column,
		'Update boolean column.',
		'destructive',
	),
	'columns.createDatetime': operation(
		'columns.createDatetime',
		'POST',
		'/tablesdb/{databaseId}/tables/{tableId}/columns/datetime',
		z.strictObject({
			databaseId: resourceId,
			tableId: resourceId,
			body: z.strictObject({
				key: columnKey,
				required: z.boolean(),
				default: z.string().nullable().optional(),
				array: z.boolean().optional(),
				description: z.string().optional(),
			}),
		}),
		column,
		'Create datetime column.',
		'write',
	),
	'columns.updateDatetime': operation(
		'columns.updateDatetime',
		'PATCH',
		'/tablesdb/{databaseId}/tables/{tableId}/columns/datetime/{key}',
		z.strictObject({
			databaseId: resourceId,
			tableId: resourceId,
			key: columnKey,
			body: z.strictObject({
				required: z.boolean(),
				default: z.string().nullable(),
				newKey: columnKey.nullable().optional(),
				description: z.string().nullable().optional(),
			}),
		}),
		column,
		'Update datetime column.',
		'destructive',
	),
	'columns.createEmail': operation(
		'columns.createEmail',
		'POST',
		'/tablesdb/{databaseId}/tables/{tableId}/columns/email',
		z.strictObject({
			databaseId: resourceId,
			tableId: resourceId,
			body: z.strictObject({
				key: columnKey,
				required: z.boolean(),
				default: z.string().nullable().optional(),
				array: z.boolean().optional(),
				description: z.string().optional(),
			}),
		}),
		column,
		'Create email column.',
		'write',
	),
	'columns.updateEmail': operation(
		'columns.updateEmail',
		'PATCH',
		'/tablesdb/{databaseId}/tables/{tableId}/columns/email/{key}',
		z.strictObject({
			databaseId: resourceId,
			tableId: resourceId,
			key: columnKey,
			body: z.strictObject({
				required: z.boolean(),
				default: z.string().nullable(),
				newKey: columnKey.nullable().optional(),
				description: z.string().nullable().optional(),
			}),
		}),
		column,
		'Update email column.',
		'destructive',
	),
	'columns.createEnum': operation(
		'columns.createEnum',
		'POST',
		'/tablesdb/{databaseId}/tables/{tableId}/columns/enum',
		z.strictObject({
			databaseId: resourceId,
			tableId: resourceId,
			body: z.strictObject({
				key: columnKey,
				elements: z.array(z.string()),
				required: z.boolean(),
				default: z.string().nullable().optional(),
				array: z.boolean().optional(),
				description: z.string().optional(),
			}),
		}),
		column,
		'Create enum column.',
		'write',
	),
	'columns.updateEnum': operation(
		'columns.updateEnum',
		'PATCH',
		'/tablesdb/{databaseId}/tables/{tableId}/columns/enum/{key}',
		z.strictObject({
			databaseId: resourceId,
			tableId: resourceId,
			key: columnKey,
			body: z.strictObject({
				elements: z.array(z.string()),
				required: z.boolean(),
				default: z.string().nullable(),
				newKey: columnKey.nullable().optional(),
				description: z.string().nullable().optional(),
			}),
		}),
		column,
		'Update enum column.',
		'destructive',
	),
	'columns.createFloat': operation(
		'columns.createFloat',
		'POST',
		'/tablesdb/{databaseId}/tables/{tableId}/columns/float',
		z.strictObject({
			databaseId: resourceId,
			tableId: resourceId,
			body: z.strictObject({
				key: columnKey,
				required: z.boolean(),
				min: z.number().nullable().optional(),
				max: z.number().nullable().optional(),
				default: z.number().nullable().optional(),
				array: z.boolean().optional(),
				description: z.string().optional(),
			}),
		}),
		column,
		'Create float column.',
		'write',
	),
	'columns.updateFloat': operation(
		'columns.updateFloat',
		'PATCH',
		'/tablesdb/{databaseId}/tables/{tableId}/columns/float/{key}',
		z.strictObject({
			databaseId: resourceId,
			tableId: resourceId,
			key: columnKey,
			body: z.strictObject({
				required: z.boolean(),
				min: z.number().nullable().optional(),
				max: z.number().nullable().optional(),
				default: z.number().nullable(),
				newKey: columnKey.nullable().optional(),
				description: z.string().nullable().optional(),
			}),
		}),
		column,
		'Update float column.',
		'destructive',
	),
	'columns.createInteger': operation(
		'columns.createInteger',
		'POST',
		'/tablesdb/{databaseId}/tables/{tableId}/columns/integer',
		z.strictObject({
			databaseId: resourceId,
			tableId: resourceId,
			body: z.strictObject({
				key: columnKey,
				required: z.boolean(),
				min: z.int().nullable().optional(),
				max: z.int().nullable().optional(),
				default: z.int().nullable().optional(),
				array: z.boolean().optional(),
				description: z.string().optional(),
			}),
		}),
		column,
		'Create integer column.',
		'write',
	),
	'columns.updateInteger': operation(
		'columns.updateInteger',
		'PATCH',
		'/tablesdb/{databaseId}/tables/{tableId}/columns/integer/{key}',
		z.strictObject({
			databaseId: resourceId,
			tableId: resourceId,
			key: columnKey,
			body: z.strictObject({
				required: z.boolean(),
				min: z.int().nullable().optional(),
				max: z.int().nullable().optional(),
				default: z.int().nullable(),
				newKey: columnKey.nullable().optional(),
				description: z.string().nullable().optional(),
			}),
		}),
		column,
		'Update integer column.',
		'destructive',
	),
	'columns.createIp': operation(
		'columns.createIp',
		'POST',
		'/tablesdb/{databaseId}/tables/{tableId}/columns/ip',
		z.strictObject({
			databaseId: resourceId,
			tableId: resourceId,
			body: z.strictObject({
				key: columnKey,
				required: z.boolean(),
				default: z.string().nullable().optional(),
				array: z.boolean().optional(),
				description: z.string().optional(),
			}),
		}),
		column,
		'Create IP address column.',
		'write',
	),
	'columns.updateIp': operation(
		'columns.updateIp',
		'PATCH',
		'/tablesdb/{databaseId}/tables/{tableId}/columns/ip/{key}',
		z.strictObject({
			databaseId: resourceId,
			tableId: resourceId,
			key: columnKey,
			body: z.strictObject({
				required: z.boolean(),
				default: z.string().nullable(),
				newKey: columnKey.nullable().optional(),
				description: z.string().nullable().optional(),
			}),
		}),
		column,
		'Update IP address column.',
		'destructive',
	),
	'columns.createLine': operation(
		'columns.createLine',
		'POST',
		'/tablesdb/{databaseId}/tables/{tableId}/columns/line',
		z.strictObject({
			databaseId: resourceId,
			tableId: resourceId,
			body: z.strictObject({
				key: columnKey,
				required: z.boolean(),
				default: z.array(z.array(z.number())).nullable().optional(),
				description: z.string().optional(),
			}),
		}),
		column,
		'Create line column.',
		'write',
	),
	'columns.updateLine': operation(
		'columns.updateLine',
		'PATCH',
		'/tablesdb/{databaseId}/tables/{tableId}/columns/line/{key}',
		z.strictObject({
			databaseId: resourceId,
			tableId: resourceId,
			key: columnKey,
			body: z.strictObject({
				required: z.boolean(),
				default: z.array(z.array(z.number())).nullable().optional(),
				newKey: columnKey.nullable().optional(),
				description: z.string().nullable().optional(),
			}),
		}),
		column,
		'Update line column.',
		'destructive',
	),
	'columns.createLongtext': operation(
		'columns.createLongtext',
		'POST',
		'/tablesdb/{databaseId}/tables/{tableId}/columns/longtext',
		z.strictObject({
			databaseId: resourceId,
			tableId: resourceId,
			body: z.strictObject({
				key: columnKey,
				required: z.boolean(),
				default: z.string().nullable().optional(),
				array: z.boolean().optional(),
				encrypt: z.boolean().optional(),
				description: z.string().optional(),
			}),
		}),
		column,
		'Create longtext column.',
		'write',
	),
	'columns.updateLongtext': operation(
		'columns.updateLongtext',
		'PATCH',
		'/tablesdb/{databaseId}/tables/{tableId}/columns/longtext/{key}',
		z.strictObject({
			databaseId: resourceId,
			tableId: resourceId,
			key: columnKey,
			body: z.strictObject({
				required: z.boolean(),
				default: z.string().nullable(),
				newKey: columnKey.nullable().optional(),
				description: z.string().nullable().optional(),
			}),
		}),
		column,
		'Update longtext column.',
		'destructive',
	),
	'columns.createMediumtext': operation(
		'columns.createMediumtext',
		'POST',
		'/tablesdb/{databaseId}/tables/{tableId}/columns/mediumtext',
		z.strictObject({
			databaseId: resourceId,
			tableId: resourceId,
			body: z.strictObject({
				key: columnKey,
				required: z.boolean(),
				default: z.string().nullable().optional(),
				array: z.boolean().optional(),
				encrypt: z.boolean().optional(),
				description: z.string().optional(),
			}),
		}),
		column,
		'Create mediumtext column.',
		'write',
	),
	'columns.updateMediumtext': operation(
		'columns.updateMediumtext',
		'PATCH',
		'/tablesdb/{databaseId}/tables/{tableId}/columns/mediumtext/{key}',
		z.strictObject({
			databaseId: resourceId,
			tableId: resourceId,
			key: columnKey,
			body: z.strictObject({
				required: z.boolean(),
				default: z.string().nullable(),
				newKey: columnKey.nullable().optional(),
				description: z.string().nullable().optional(),
			}),
		}),
		column,
		'Update mediumtext column.',
		'destructive',
	),
	'columns.createPoint': operation(
		'columns.createPoint',
		'POST',
		'/tablesdb/{databaseId}/tables/{tableId}/columns/point',
		z.strictObject({
			databaseId: resourceId,
			tableId: resourceId,
			body: z.strictObject({
				key: columnKey,
				required: z.boolean(),
				default: z.array(z.number()).nullable().optional(),
				description: z.string().optional(),
			}),
		}),
		column,
		'Create point column.',
		'write',
	),
	'columns.updatePoint': operation(
		'columns.updatePoint',
		'PATCH',
		'/tablesdb/{databaseId}/tables/{tableId}/columns/point/{key}',
		z.strictObject({
			databaseId: resourceId,
			tableId: resourceId,
			key: columnKey,
			body: z.strictObject({
				required: z.boolean(),
				default: z.array(z.number()).nullable().optional(),
				newKey: columnKey.nullable().optional(),
				description: z.string().nullable().optional(),
			}),
		}),
		column,
		'Update point column.',
		'destructive',
	),
	'columns.createPolygon': operation(
		'columns.createPolygon',
		'POST',
		'/tablesdb/{databaseId}/tables/{tableId}/columns/polygon',
		z.strictObject({
			databaseId: resourceId,
			tableId: resourceId,
			body: z.strictObject({
				key: columnKey,
				required: z.boolean(),
				default: z
					.array(z.array(z.array(z.number())))
					.nullable()
					.optional(),
				description: z.string().optional(),
			}),
		}),
		column,
		'Create polygon column.',
		'write',
	),
	'columns.updatePolygon': operation(
		'columns.updatePolygon',
		'PATCH',
		'/tablesdb/{databaseId}/tables/{tableId}/columns/polygon/{key}',
		z.strictObject({
			databaseId: resourceId,
			tableId: resourceId,
			key: columnKey,
			body: z.strictObject({
				required: z.boolean(),
				default: z
					.array(z.array(z.array(z.number())))
					.nullable()
					.optional(),
				newKey: columnKey.nullable().optional(),
				description: z.string().nullable().optional(),
			}),
		}),
		column,
		'Update polygon column.',
		'destructive',
	),
	'columns.createRelationship': operation(
		'columns.createRelationship',
		'POST',
		'/tablesdb/{databaseId}/tables/{tableId}/columns/relationship',
		z.strictObject({
			databaseId: resourceId,
			tableId: resourceId,
			body: z.strictObject({
				relatedTableId: resourceId,
				type: z.enum(['oneToOne', 'manyToOne', 'manyToMany', 'oneToMany']),
				twoWay: z.boolean().optional(),
				key: columnKey.nullable().optional(),
				twoWayKey: z.string().nullable().optional(),
				onDelete: z.enum(['cascade', 'restrict', 'setNull']).optional(),
				description: z.string().optional(),
			}),
		}),
		column,
		'Create relationship column.',
		'write',
	),
	'columns.updateRelationship': operation(
		'columns.updateRelationship',
		'PATCH',
		'/tablesdb/{databaseId}/tables/{tableId}/columns/relationship/{key}',
		z.strictObject({
			databaseId: resourceId,
			tableId: resourceId,
			key: columnKey,
			body: z.strictObject({
				onDelete: z
					.enum(['cascade', 'restrict', 'setNull'])
					.nullable()
					.optional(),
				newKey: columnKey.nullable().optional(),
				description: z.string().nullable().optional(),
			}),
		}),
		column,
		'Update relationship column.',
		'destructive',
	),
	'columns.createText': operation(
		'columns.createText',
		'POST',
		'/tablesdb/{databaseId}/tables/{tableId}/columns/text',
		z.strictObject({
			databaseId: resourceId,
			tableId: resourceId,
			body: z.strictObject({
				key: columnKey,
				required: z.boolean(),
				default: z.string().nullable().optional(),
				array: z.boolean().optional(),
				encrypt: z.boolean().optional(),
				description: z.string().optional(),
			}),
		}),
		column,
		'Create text column.',
		'write',
	),
	'columns.updateText': operation(
		'columns.updateText',
		'PATCH',
		'/tablesdb/{databaseId}/tables/{tableId}/columns/text/{key}',
		z.strictObject({
			databaseId: resourceId,
			tableId: resourceId,
			key: columnKey,
			body: z.strictObject({
				required: z.boolean(),
				default: z.string().nullable(),
				newKey: columnKey.nullable().optional(),
				description: z.string().nullable().optional(),
			}),
		}),
		column,
		'Update text column.',
		'destructive',
	),
	'columns.createUrl': operation(
		'columns.createUrl',
		'POST',
		'/tablesdb/{databaseId}/tables/{tableId}/columns/url',
		z.strictObject({
			databaseId: resourceId,
			tableId: resourceId,
			body: z.strictObject({
				key: columnKey,
				required: z.boolean(),
				default: z.string().nullable().optional(),
				array: z.boolean().optional(),
				description: z.string().optional(),
			}),
		}),
		column,
		'Create URL column.',
		'write',
	),
	'columns.updateUrl': operation(
		'columns.updateUrl',
		'PATCH',
		'/tablesdb/{databaseId}/tables/{tableId}/columns/url/{key}',
		z.strictObject({
			databaseId: resourceId,
			tableId: resourceId,
			key: columnKey,
			body: z.strictObject({
				required: z.boolean(),
				default: z.string().nullable(),
				newKey: columnKey.nullable().optional(),
				description: z.string().nullable().optional(),
			}),
		}),
		column,
		'Update URL column.',
		'destructive',
	),
	'columns.createVarchar': operation(
		'columns.createVarchar',
		'POST',
		'/tablesdb/{databaseId}/tables/{tableId}/columns/varchar',
		z.strictObject({
			databaseId: resourceId,
			tableId: resourceId,
			body: z.strictObject({
				key: columnKey,
				size: z.int(),
				required: z.boolean(),
				default: z.string().nullable().optional(),
				array: z.boolean().optional(),
				encrypt: z.boolean().optional(),
				description: z.string().optional(),
			}),
		}),
		column,
		'Create varchar column.',
		'write',
	),
	'columns.updateVarchar': operation(
		'columns.updateVarchar',
		'PATCH',
		'/tablesdb/{databaseId}/tables/{tableId}/columns/varchar/{key}',
		z.strictObject({
			databaseId: resourceId,
			tableId: resourceId,
			key: columnKey,
			body: z.strictObject({
				required: z.boolean(),
				default: z.string().nullable(),
				size: z.int().nullable().optional(),
				newKey: columnKey.nullable().optional(),
				description: z.string().nullable().optional(),
			}),
		}),
		column,
		'Update varchar column.',
		'destructive',
	),
	'columns.get': operation(
		'columns.get',
		'GET',
		'/tablesdb/{databaseId}/tables/{tableId}/columns/{key}',
		z.strictObject({
			databaseId: resourceId,
			tableId: resourceId,
			key: columnKey,
		}),
		column,
		'Get column.',
		'read',
	),
	'columns.delete': operation(
		'columns.delete',
		'DELETE',
		'/tablesdb/{databaseId}/tables/{tableId}/columns/{key}',
		z.strictObject({
			databaseId: resourceId,
			tableId: resourceId,
			key: columnKey,
		}),
		deleted,
		'Delete column.',
		'destructive',
		204,
	),
	'indexes.list': operation(
		'indexes.list',
		'GET',
		'/tablesdb/{databaseId}/tables/{tableId}/indexes',
		z.strictObject({
			databaseId: resourceId,
			tableId: resourceId,
			queries: queries.optional(),
			total: z.boolean().optional(),
		}),
		z.object({
			total: z.int().nonnegative(),
			indexes: z.array(columnIndexResult),
		}),
		'List indexes.',
		'read',
	),
	'indexes.create': operation(
		'indexes.create',
		'POST',
		'/tablesdb/{databaseId}/tables/{tableId}/indexes',
		z.strictObject({
			databaseId: resourceId,
			tableId: resourceId,
			body: z.strictObject({
				key: columnKey,
				type: z.enum(['key', 'fulltext', 'unique', 'spatial', 'trigram']),
				columns: z.array(columnKey).min(1),
				orders: z.array(z.enum(['asc', 'desc'])).optional(),
				lengths: z.array(z.int()).optional(),
				description: z.string().optional(),
			}),
		}),
		columnIndexResult,
		'Create index.',
		'write',
	),
	'indexes.get': operation(
		'indexes.get',
		'GET',
		'/tablesdb/{databaseId}/tables/{tableId}/indexes/{key}',
		z.strictObject({
			databaseId: resourceId,
			tableId: resourceId,
			key: columnKey,
		}),
		columnIndexResult,
		'Get index.',
		'read',
	),
	'indexes.delete': operation(
		'indexes.delete',
		'DELETE',
		'/tablesdb/{databaseId}/tables/{tableId}/indexes/{key}',
		z.strictObject({
			databaseId: resourceId,
			tableId: resourceId,
			key: columnKey,
		}),
		deleted,
		'Delete index.',
		'destructive',
		204,
	),
	'rows.list': operation(
		'rows.list',
		'GET',
		'/tablesdb/{databaseId}/tables/{tableId}/rows',
		z.strictObject({
			databaseId: resourceId,
			tableId: resourceId,
			queries: queries.optional(),
			transactionId: resourceId.optional(),
			total: z.boolean().optional(),
			ttl: z.int().nonnegative().optional(),
		}),
		queryPage,
		'List rows.',
		'read',
	),
	'rows.create': operation(
		'rows.create',
		'POST',
		'/tablesdb/{databaseId}/tables/{tableId}/rows',
		z.strictObject({
			databaseId: resourceId,
			tableId: resourceId,
			body: z.strictObject({
				rowId: newId,
				data: data,
				permissions: z.array(z.string()).nullable().optional(),
				transactionId: resourceId.nullable().optional(),
			}),
		}),
		row,
		'Create row.',
		'write',
	),
	'rows.upsertMany': operation(
		'rows.upsertMany',
		'PUT',
		'/tablesdb/{databaseId}/tables/{tableId}/rows',
		z.strictObject({
			databaseId: resourceId,
			tableId: resourceId,
			body: z.strictObject({
				rows: z.array(data).min(1),
				transactionId: resourceId.nullable().optional(),
			}),
		}),
		z.object({ total: z.int().nonnegative(), rows: z.array(row) }),
		'Upsert rows.',
		'destructive',
	),
	'rows.updateMany': operation(
		'rows.updateMany',
		'PATCH',
		'/tablesdb/{databaseId}/tables/{tableId}/rows',
		z.strictObject({
			databaseId: resourceId,
			tableId: resourceId,
			body: z.strictObject({
				data: data,
				queries: mutationQueries,
				transactionId: resourceId.nullable().optional(),
			}),
		}),
		z.object({ total: z.int().nonnegative(), rows: z.array(row) }),
		'Apply a bulk update to rows matching at least one required row filter. Pagination alone is insufficient.',
		'destructive',
	),
	'rows.deleteMany': operation(
		'rows.deleteMany',
		'DELETE',
		'/tablesdb/{databaseId}/tables/{tableId}/rows',
		z.strictObject({
			databaseId: resourceId,
			tableId: resourceId,
			queries: mutationQueries,
			transactionId: resourceId.optional(),
		}),
		z.object({ total: z.int().nonnegative(), rows: z.array(row) }),
		'Apply a bulk deletion to rows matching at least one required row filter. Pagination alone is insufficient.',
		'destructive',
	),
	'rows.query': operation(
		'rows.query',
		'POST',
		'/tablesdb/{databaseId}/tables/{tableId}/rows/query',
		z.strictObject({
			databaseId: resourceId,
			tableId: resourceId,
			body: z.strictObject({
				queries: queries.optional(),
				transactionId: resourceId.nullable().optional(),
				total: z.boolean().optional(),
				ttl: z.int().optional(),
			}),
		}),
		queryPage,
		'Query rows with filters in the request body.',
		'read',
	),
	'rows.get': operation(
		'rows.get',
		'GET',
		'/tablesdb/{databaseId}/tables/{tableId}/rows/{rowId}',
		z.strictObject({
			databaseId: resourceId,
			tableId: resourceId,
			rowId: resourceId,
			queries: queries.optional(),
			transactionId: resourceId.optional(),
		}),
		row,
		'Get row.',
		'read',
	),
	'rows.upsert': operation(
		'rows.upsert',
		'PUT',
		'/tablesdb/{databaseId}/tables/{tableId}/rows/{rowId}',
		z.strictObject({
			databaseId: resourceId,
			tableId: resourceId,
			rowId: resourceId,
			body: z.strictObject({
				data: data,
				permissions: z.array(z.string()).nullable().optional(),
				transactionId: resourceId.nullable().optional(),
			}),
		}),
		row,
		'Upsert a row.',
		'write',
	),
	'rows.update': operation(
		'rows.update',
		'PATCH',
		'/tablesdb/{databaseId}/tables/{tableId}/rows/{rowId}',
		z.strictObject({
			databaseId: resourceId,
			tableId: resourceId,
			rowId: resourceId,
			body: z
				.strictObject({
					data: data.optional(),
					permissions: z.array(z.string()).nullable().optional(),
					transactionId: resourceId.nullable().optional(),
				})
				.refine((b) => !!(b.data || b.permissions)),
		}),
		row,
		'Update row.',
		'write',
	),
	'rows.delete': operation(
		'rows.delete',
		'DELETE',
		'/tablesdb/{databaseId}/tables/{tableId}/rows/{rowId}',
		z.strictObject({
			databaseId: resourceId,
			tableId: resourceId,
			rowId: resourceId,
			transactionId: resourceId.optional(),
		}),
		deleted,
		'Delete row.',
		'destructive',
		204,
	),
	'rows.decrement': operation(
		'rows.decrement',
		'PATCH',
		'/tablesdb/{databaseId}/tables/{tableId}/rows/{rowId}/{column}/decrement',
		z.strictObject({
			databaseId: resourceId,
			tableId: resourceId,
			rowId: resourceId,
			column: columnKey,
			body: z.strictObject({
				value: z.number().optional(),
				min: z.number().nullable().optional(),
				transactionId: resourceId.nullable().optional(),
			}),
		}),
		row,
		'Decrement row column.',
		'destructive',
	),
	'rows.increment': operation(
		'rows.increment',
		'PATCH',
		'/tablesdb/{databaseId}/tables/{tableId}/rows/{rowId}/{column}/increment',
		z.strictObject({
			databaseId: resourceId,
			tableId: resourceId,
			rowId: resourceId,
			column: columnKey,
			body: z.strictObject({
				value: z.number().optional(),
				max: z.number().nullable().optional(),
				transactionId: resourceId.nullable().optional(),
			}),
		}),
		row,
		'Increment row column.',
		'destructive',
	),
	'teams.list': operation(
		'teams.list',
		'GET',
		'/teams',
		z.strictObject({
			queries: queries.optional(),
			search: text.max(256).optional(),
			total: z.boolean().optional(),
		}),
		z.object({ total: z.int().nonnegative(), teams: z.array(teamResult) }),
		'List teams.',
		'read',
	),
	'teams.create': operation(
		'teams.create',
		'POST',
		'/teams',
		z.strictObject({
			body: z.strictObject({
				teamId: newId,
				name: text,
				roles: z.array(z.string()).optional(),
			}),
		}),
		teamResult,
		'Create team.',
		'write',
	),
	'teams.get': operation(
		'teams.get',
		'GET',
		'/teams/{teamId}',
		z.strictObject({ teamId: resourceId }),
		teamResult,
		'Get team.',
		'read',
	),
	'teams.updateName': operation(
		'teams.updateName',
		'PUT',
		'/teams/{teamId}',
		z.strictObject({
			teamId: resourceId,
			body: z.strictObject({ name: text }),
		}),
		teamResult,
		'Update name.',
		'write',
	),
	'teams.delete': operation(
		'teams.delete',
		'DELETE',
		'/teams/{teamId}',
		z.strictObject({ teamId: resourceId }),
		deleted,
		'Delete team.',
		'destructive',
		204,
	),
	'memberships.list': operation(
		'memberships.list',
		'GET',
		'/teams/{teamId}/memberships',
		z.strictObject({
			teamId: resourceId,
			queries: queries.optional(),
			search: text.max(256).optional(),
			total: z.boolean().optional(),
		}),
		z.object({
			total: z.int().nonnegative(),
			memberships: z.array(membershipResult),
		}),
		'List team memberships.',
		'read',
	),
	'memberships.create': operation(
		'memberships.create',
		'POST',
		'/teams/{teamId}/memberships',
		z.strictObject({
			teamId: resourceId,
			body: z.strictObject({
				userId: resourceId,
				roles: z.array(z.string()),
				url: z.url({ protocol: /^https$/ }).optional(),
				name: text.optional(),
				membershipId: newId.optional(),
			}),
		}),
		membershipResult,
		'Create team membership.',
		'destructive',
	),
	'memberships.get': operation(
		'memberships.get',
		'GET',
		'/teams/{teamId}/memberships/{membershipId}',
		z.strictObject({ teamId: resourceId, membershipId: resourceId }),
		membershipResult,
		'Get team membership.',
		'read',
	),
	'memberships.update': operation(
		'memberships.update',
		'PATCH',
		'/teams/{teamId}/memberships/{membershipId}',
		z.strictObject({
			teamId: resourceId,
			membershipId: resourceId,
			body: z.strictObject({ roles: z.array(z.string()) }),
		}),
		membershipResult,
		'Update team membership.',
		'destructive',
	),
	'memberships.delete': operation(
		'memberships.delete',
		'DELETE',
		'/teams/{teamId}/memberships/{membershipId}',
		z.strictObject({ teamId: resourceId, membershipId: resourceId }),
		deleted,
		'Delete team membership.',
		'destructive',
		204,
	),
	'users.list': operation(
		'users.list',
		'GET',
		'/users',
		z.strictObject({
			queries: queries.optional(),
			search: text.max(256).optional(),
			total: z.boolean().optional(),
		}),
		z.object({ total: z.int().nonnegative(), users: z.array(userResult) }),
		'List users.',
		'read',
	),
	'users.create': operation(
		'users.create',
		'POST',
		'/users',
		z.strictObject({
			body: z.strictObject({ userId: newId, name: text.optional() }),
		}),
		userResult,
		'Create user.',
		'write',
	),
	'users.get': operation(
		'users.get',
		'GET',
		'/users/{userId}',
		z.strictObject({ userId: resourceId }),
		userResult,
		'Get user.',
		'read',
	),
	'users.delete': operation(
		'users.delete',
		'DELETE',
		'/users/{userId}',
		z.strictObject({ userId: resourceId }),
		deleted,
		'Delete user.',
		'destructive',
		204,
	),
	'users.updateLabels': operation(
		'users.updateLabels',
		'PUT',
		'/users/{userId}/labels',
		z.strictObject({
			userId: resourceId,
			body: z.strictObject({ labels: z.array(z.string()) }),
		}),
		userResult,
		'Update user labels.',
		'write',
	),
	'users.listMemberships': operation(
		'users.listMemberships',
		'GET',
		'/users/{userId}/memberships',
		z.strictObject({
			userId: resourceId,
			queries: queries.optional(),
			search: text.max(256).optional(),
			total: z.boolean().optional(),
		}),
		z.object({
			total: z.int().nonnegative(),
			memberships: z.array(membershipResult),
		}),
		'List user memberships.',
		'read',
	),
	'users.updateName': operation(
		'users.updateName',
		'PATCH',
		'/users/{userId}/name',
		z.strictObject({
			userId: resourceId,
			body: z.strictObject({ name: text }),
		}),
		userResult,
		'Update name.',
		'write',
	),
	'users.updateStatus': operation(
		'users.updateStatus',
		'PATCH',
		'/users/{userId}/status',
		z.strictObject({
			userId: resourceId,
			body: z.strictObject({ status: z.boolean() }),
		}),
		userResult,
		'Update user status.',
		'destructive',
	),
	'webhooks.list': operation(
		'webhooks.list',
		'GET',
		'/webhooks',
		z.strictObject({
			queries: queries.optional(),
			total: z.boolean().optional(),
		}),
		z.object({
			total: z.int().nonnegative(),
			webhooks: z.array(webhookResult),
		}),
		'List webhooks.',
		'read',
	),
	'webhooks.create': operation(
		'webhooks.create',
		'POST',
		'/webhooks',
		z.strictObject({
			body: z.strictObject({
				webhookId: newId,
				url: z.url({ protocol: /^https$/ }),
				name: text,
				events: z.array(z.string()),
				enabled: z.boolean().optional(),
				tls: z.literal(true).optional(),
				description: z.string().optional(),
			}),
		}),
		webhookResult,
		'Register an HTTPS endpoint using the account signing secret.',
		'destructive',
	),
	'webhooks.get': operation(
		'webhooks.get',
		'GET',
		'/webhooks/{webhookId}',
		z.strictObject({ webhookId: resourceId }),
		webhookResult,
		'Get webhook.',
		'read',
	),
	'webhooks.update': operation(
		'webhooks.update',
		'PUT',
		'/webhooks/{webhookId}',
		z.strictObject({
			webhookId: resourceId,
			body: z.strictObject({
				name: text,
				url: z.url({ protocol: /^https$/ }),
				events: z.array(z.string()),
				enabled: z.boolean().optional(),
				tls: z.literal(true).optional(),
				description: z.string().nullable().optional(),
			}),
		}),
		webhookResult,
		'Update webhook.',
		'destructive',
	),
	'webhooks.delete': operation(
		'webhooks.delete',
		'DELETE',
		'/webhooks/{webhookId}',
		z.strictObject({ webhookId: resourceId }),
		deleted,
		'Delete webhook.',
		'destructive',
		204,
	),
};
export const appwriteEndpoints = {
	databases: {
		list: operations['databases.list'].endpoint,
		create: operations['databases.create'].endpoint,
		get: operations['databases.get'].endpoint,
		update: operations['databases.update'].endpoint,
		delete: operations['databases.delete'].endpoint,
	},
	functions: {
		list: operations['functions.list'].endpoint,
		create: operations['functions.create'].endpoint,
		listRuntimes: operations['functions.listRuntimes'].endpoint,
		get: operations['functions.get'].endpoint,
		update: operations['functions.update'].endpoint,
		delete: operations['functions.delete'].endpoint,
		updateFunctionDeployment:
			operations['functions.updateFunctionDeployment'].endpoint,
		listDeployments: operations['functions.listDeployments'].endpoint,
		getDeployment: operations['functions.getDeployment'].endpoint,
		deleteDeployment: operations['functions.deleteDeployment'].endpoint,
	},
	executions: {
		list: operations['executions.list'].endpoint,
		create: operations['executions.create'].endpoint,
		get: operations['executions.get'].endpoint,
		delete: operations['executions.delete'].endpoint,
	},
	buckets: {
		list: operations['buckets.list'].endpoint,
		create: operations['buckets.create'].endpoint,
		get: operations['buckets.get'].endpoint,
		update: operations['buckets.update'].endpoint,
		delete: operations['buckets.delete'].endpoint,
	},
	files: {
		list: operations['files.list'].endpoint,
		get: operations['files.get'].endpoint,
		update: operations['files.update'].endpoint,
		delete: operations['files.delete'].endpoint,
	},
	transactions: {
		list: operations['transactions.list'].endpoint,
		create: operations['transactions.create'].endpoint,
		get: operations['transactions.get'].endpoint,
		update: operations['transactions.update'].endpoint,
		delete: operations['transactions.delete'].endpoint,
	},
	tables: {
		list: operations['tables.list'].endpoint,
		create: operations['tables.create'].endpoint,
		get: operations['tables.get'].endpoint,
		update: operations['tables.update'].endpoint,
		delete: operations['tables.delete'].endpoint,
	},
	columns: {
		list: operations['columns.list'].endpoint,
		createBigInt: operations['columns.createBigInt'].endpoint,
		updateBigInt: operations['columns.updateBigInt'].endpoint,
		createBoolean: operations['columns.createBoolean'].endpoint,
		updateBoolean: operations['columns.updateBoolean'].endpoint,
		createDatetime: operations['columns.createDatetime'].endpoint,
		updateDatetime: operations['columns.updateDatetime'].endpoint,
		createEmail: operations['columns.createEmail'].endpoint,
		updateEmail: operations['columns.updateEmail'].endpoint,
		createEnum: operations['columns.createEnum'].endpoint,
		updateEnum: operations['columns.updateEnum'].endpoint,
		createFloat: operations['columns.createFloat'].endpoint,
		updateFloat: operations['columns.updateFloat'].endpoint,
		createInteger: operations['columns.createInteger'].endpoint,
		updateInteger: operations['columns.updateInteger'].endpoint,
		createIp: operations['columns.createIp'].endpoint,
		updateIp: operations['columns.updateIp'].endpoint,
		createLine: operations['columns.createLine'].endpoint,
		updateLine: operations['columns.updateLine'].endpoint,
		createLongtext: operations['columns.createLongtext'].endpoint,
		updateLongtext: operations['columns.updateLongtext'].endpoint,
		createMediumtext: operations['columns.createMediumtext'].endpoint,
		updateMediumtext: operations['columns.updateMediumtext'].endpoint,
		createPoint: operations['columns.createPoint'].endpoint,
		updatePoint: operations['columns.updatePoint'].endpoint,
		createPolygon: operations['columns.createPolygon'].endpoint,
		updatePolygon: operations['columns.updatePolygon'].endpoint,
		createRelationship: operations['columns.createRelationship'].endpoint,
		updateRelationship: operations['columns.updateRelationship'].endpoint,
		createText: operations['columns.createText'].endpoint,
		updateText: operations['columns.updateText'].endpoint,
		createUrl: operations['columns.createUrl'].endpoint,
		updateUrl: operations['columns.updateUrl'].endpoint,
		createVarchar: operations['columns.createVarchar'].endpoint,
		updateVarchar: operations['columns.updateVarchar'].endpoint,
		get: operations['columns.get'].endpoint,
		delete: operations['columns.delete'].endpoint,
	},
	indexes: {
		list: operations['indexes.list'].endpoint,
		create: operations['indexes.create'].endpoint,
		get: operations['indexes.get'].endpoint,
		delete: operations['indexes.delete'].endpoint,
	},
	rows: {
		list: operations['rows.list'].endpoint,
		create: operations['rows.create'].endpoint,
		upsertMany: operations['rows.upsertMany'].endpoint,
		updateMany: operations['rows.updateMany'].endpoint,
		deleteMany: operations['rows.deleteMany'].endpoint,
		query: operations['rows.query'].endpoint,
		get: operations['rows.get'].endpoint,
		upsert: operations['rows.upsert'].endpoint,
		update: operations['rows.update'].endpoint,
		delete: operations['rows.delete'].endpoint,
		decrement: operations['rows.decrement'].endpoint,
		increment: operations['rows.increment'].endpoint,
	},
	teams: {
		list: operations['teams.list'].endpoint,
		create: operations['teams.create'].endpoint,
		get: operations['teams.get'].endpoint,
		updateName: operations['teams.updateName'].endpoint,
		delete: operations['teams.delete'].endpoint,
	},
	memberships: {
		list: operations['memberships.list'].endpoint,
		create: operations['memberships.create'].endpoint,
		get: operations['memberships.get'].endpoint,
		update: operations['memberships.update'].endpoint,
		delete: operations['memberships.delete'].endpoint,
	},
	users: {
		list: operations['users.list'].endpoint,
		create: operations['users.create'].endpoint,
		get: operations['users.get'].endpoint,
		delete: operations['users.delete'].endpoint,
		updateLabels: operations['users.updateLabels'].endpoint,
		listMemberships: operations['users.listMemberships'].endpoint,
		updateName: operations['users.updateName'].endpoint,
		updateStatus: operations['users.updateStatus'].endpoint,
	},
	webhooks: {
		list: operations['webhooks.list'].endpoint,
		create: operations['webhooks.create'].endpoint,
		get: operations['webhooks.get'].endpoint,
		update: operations['webhooks.update'].endpoint,
		delete: operations['webhooks.delete'].endpoint,
	},
};
type Operations = typeof operations;
type OperationId = keyof Operations;
// Object.fromEntries loses the relationship between each ID and its field.
// Each projection keeps the original ID and reads only from that operation.
function project<K extends keyof Operations[OperationId]>(field: K) {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, op[field]]),
	) as {
		[Id in OperationId]: Operations[Id][K];
	};
}
// Preserve each ID's exact input/output pair after Object.fromEntries widens the keys.
export const appwriteEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
// The same one-to-one projection preserves the risk and description for each ID.
export const appwriteEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const appwriteEndpointInputSchemas = project('input');
export const appwriteEndpointOutputSchemas = project('output');
