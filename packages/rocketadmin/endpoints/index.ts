import type { CorsairEndpoint } from 'corsair/core';
import { FileInputSchema, resolveFileInput } from 'corsair/http';
import { z } from 'zod';
import {
	DEFAULT_DASHBOARD,
	responseBytes,
	scrubOutput,
	send,
	storedValue,
} from '../client';
import type { RocketadminContext } from '../index';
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
		if (issue.code === 'invalid_key') {
			return actionableIssues(issue.issues).map((entry) => ({
				...entry,
				path: issue.path.slice(0, -1),
			}));
		}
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
					typeof part === 'number' || /^[A-Za-z_]{1,32}$/.test(String(part)),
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
	return JSON.parse(text);
}

function operation<Input extends z.ZodType, Output extends z.ZodType>(
	id: string,
	riskLevel: Risk,
	description: string,
	input: Input,
	documented: Output,
	wire: (input: z.output<Input>) => Request | Promise<Request>,
) {
	const output = z.union([documented, acknowledgement]);
	const endpoint: CorsairEndpoint<
		RocketadminContext,
		z.input<Input>,
		z.output<Output> | z.output<typeof acknowledgement>
	> = async (ctx, raw) => {
		const valid = input.safeParse(raw ?? {});
		if (!valid.success)
			throw new Error(
				`Invalid Rocketadmin input for ${id}. ${issueSummary(valid.error)}`,
			);
		const isDefault = (ctx.tenantId ?? 'default') === 'default';
		const baseUrl =
			(await storedValue(() => ctx.keys?.get_base_url?.())) ||
			(isDefault ? ctx.options.baseUrl : undefined) ||
			DEFAULT_DASHBOARD;
		const request = await wire(valid.data);
		if (request.path !== '/connections') {
			request.masterPassword =
				(await storedValue(() => ctx.keys?.get_master_password?.())) ||
				(isDefault ? ctx.options.masterPassword : undefined);
		}
		const response = await send({ key: ctx.key, baseUrl }, request);
		let data: unknown;
		let readable = true;
		try {
			const decoded = await decode(response);
			data = scrubOutput(decoded, [ctx.key, request.masterPassword]);
		} catch (error) {
			if (riskLevel === 'read') {
				const reason =
					error instanceof Error &&
					error.message === 'Rocketadmin response exceeds the 25 MiB limit'
						? error.message
						: 'The Rocketadmin response could not be decoded';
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
					: {
							response: scrubOutput(
								data,
								[ctx.key, request.masterPassword],
								true,
							),
						}),
			};
		} else {
			throw new Error(
				`Rocketadmin ${id} response did not match its documented schema. ${issueSummary(parsed.error)}`,
			);
		}

		return result;
	};
	return { endpoint, input, output, riskLevel, description };
}

function rowPath(connectionId: string) {
	return `/table/row/${connectionId}`;
}
function lookup(input: z.output<typeof schema.readRow>) {
	const { connectionId, tableName, primaryKey, _uncached } = input;
	return {
		path: rowPath(connectionId),
		query: {
			...Object.fromEntries(
				Object.entries(primaryKey).map(([name, value]) => [
					name,
					String(value),
				]),
			),
			tableName,
			_uncached: _uncached === undefined ? undefined : String(_uncached),
		},
	};
}

const operations = {
	'connections.list': operation(
		'connections.list',
		'read',
		'List database connections visible to the API key holder. Returns connection metadata and access levels.',
		schema.listConnections,
		schema.connections,
		() => ({ method: 'GET', path: '/connections' }),
	),
	'tables.list': operation(
		'tables.list',
		'read',
		'List tables and their categories for a Rocketadmin connection. Set hidden to true to include hidden tables when permissions allow it.',
		schema.listTables,
		schema.tables,
		({ connectionId, hidden }) => ({
			method: 'GET',
			path: `/connection/tables/v2/${connectionId}`,
			query: { hidden: hidden === undefined ? undefined : String(hidden) },
		}),
	),
	'tables.getStructure': operation(
		'tables.getStructure',
		'read',
		'Read column definitions and primary columns for a table. Set fresh to true to fetch directly from the database.',
		schema.structureInput,
		schema.tableStructure,
		({ connectionId, tableName, fresh }) => ({
			method: 'GET',
			path: `/table/structure/${fresh ? 'no-cache/' : ''}${connectionId}`,
			query: { tableName },
		}),
	),
	'rows.list': operation(
		'rows.list',
		'read',
		'Read table rows with pagination, search, sorting, and optional column filters. Send page and perPage together. Look at pagination.lastPage to check for another page.',
		schema.listRows,
		schema.rows,
		({ connectionId, filters, _uncached, ...query }) => ({
			method: 'POST',
			path: `/table/rows/find/${connectionId}`,
			query: {
				...query,
				_uncached: _uncached === undefined ? undefined : String(_uncached),
			},
			body: { filters },
		}),
	),
	'rows.get': operation(
		'rows.get',
		'read',
		'Fetch a row by its primary key. Supply all primary-key columns for a composite key.',
		schema.readRow,
		schema.row,
		(input) => ({ method: 'GET', ...lookup(input) }),
	),
	'rows.create': operation(
		'rows.create',
		'destructive',
		'Insert a row from a map of column values. Inserts can fire table actions configured by the connection owner.',
		schema.createRow,
		z.union([schema.row, z.boolean()]),
		({ connectionId, tableName, values }) => ({
			method: 'POST',
			path: rowPath(connectionId),
			query: { tableName },
			body: values,
		}),
	),
	'rows.update': operation(
		'rows.update',
		'destructive',
		'Set column values on one row identified by its full primary key. An update can trigger configured table actions.',
		schema.updateRow,
		schema.row,
		({ values, ...input }) => ({
			method: 'PUT',
			...lookup(input),
			body: values,
		}),
	),
	'rows.updateMany': operation(
		'rows.updateMany',
		'destructive',
		'Set the same column values on rows selected by explicit primary keys. Updates can fire configured table actions.',
		schema.updateRows,
		schema.success,
		({ connectionId, tableName, primaryKeys, newValues }) => ({
			method: 'PUT',
			path: `/table/rows/update/${connectionId}`,
			query: { tableName },
			body: { newValues, primaryKeys },
		}),
	),
	'rows.delete': operation(
		'rows.delete',
		'destructive',
		'Delete a row identified by its full primary key. Deletion can fire table actions and cannot be undone in Rocketadmin.',
		schema.readRow,
		schema.row,
		(input) => ({ method: 'DELETE', ...lookup(input) }),
	),
	'rows.deleteMany': operation(
		'rows.deleteMany',
		'destructive',
		'Permanently delete rows by explicit primary keys. Each composite key must include every primary-key column.',
		schema.deleteRows,
		z.boolean(),
		({ connectionId, tableName, primaryKeys }) => ({
			method: 'PUT',
			path: `/table/rows/delete/${connectionId}`,
			query: { tableName },
			body: primaryKeys,
		}),
	),
	'rows.importCsv': operation(
		'rows.importCsv',
		'destructive',
		'Import up to 25 MiB of CSV records into a table. Imported records can trigger table actions.',
		z.strictObject({
			...schema.createRow.omit({ values: true }).shape,
			file: FileInputSchema,
		}),
		schema.success,
		async ({ connectionId, tableName, file }) => {
			const resolved = await resolveFileInput(file, {
				maxBytes: 25 * 1024 * 1024,
			});
			const content = new FormData();
			content.set(
				'file',
				new Blob([new Uint8Array(resolved.bytes)], { type: 'text/csv' }),
				resolved.filename,
			);
			return {
				method: 'POST',
				path: `/table/csv/import/${connectionId}`,
				query: { tableName },
				body: content,
				filename: resolved.filename,
			};
		},
	),
} as const;

export const rocketadminEndpoints = {
	connections: { list: operations['connections.list'].endpoint },
	tables: {
		list: operations['tables.list'].endpoint,
		getStructure: operations['tables.getStructure'].endpoint,
	},
	rows: {
		list: operations['rows.list'].endpoint,
		get: operations['rows.get'].endpoint,
		create: operations['rows.create'].endpoint,
		update: operations['rows.update'].endpoint,
		updateMany: operations['rows.updateMany'].endpoint,
		delete: operations['rows.delete'].endpoint,
		deleteMany: operations['rows.deleteMany'].endpoint,
		importCsv: operations['rows.importCsv'].endpoint,
	},
};

type OperationId = keyof typeof operations;
function selectOperations<T>(
	select: (entry: (typeof operations)[OperationId]) => T,
): Record<OperationId, T> {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, select(op)]),
	) as Record<OperationId, T>;
}
export const rocketadminEndpointSchemas = selectOperations(
	({ input, output }) => ({ input, output }),
);
export const rocketadminEndpointMeta = selectOperations(
	({ riskLevel, description }) => ({
		riskLevel,
		description,
	}),
);

export const rocketadminEndpointInputSchemas = selectOperations(
	({ input }) => input,
);
export const rocketadminEndpointOutputSchemas = selectOperations(
	({ output }) => output,
);
