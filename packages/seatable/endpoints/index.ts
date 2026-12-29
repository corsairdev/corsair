import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { RequestArgs } from '../client';
import { send } from '../client';
import type { SeaTableContext } from '../index';

function operation<I extends z.ZodType<RequestArgs>, O extends z.ZodType>(
	id: string,
	method: 'GET',
	path: string,
	input: I,
	output: O,
	description: string,
) {
	const endpoint: CorsairEndpoint<
		SeaTableContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, raw) => {
		const parsed = input.safeParse(raw);
		if (!parsed.success) {
			const issue = parsed.error.issues[0];
			const field = issue?.path[0];
			const detail =
				issue?.code === 'unrecognized_keys' ? 'unknown fields' : issue?.code;
			throw new Error(
				`Invalid SeaTable ${id} ${String(field ?? 'input')}: ${detail}`,
			);
		}
		const response = await send(ctx.key, method, path, parsed.data);
		const result = output.safeParse(response);
		if (!result.success) throw new Error(`Invalid SeaTable ${id} response`);
		return result.data;
	};
	return { endpoint, input, output, description, riskLevel: 'read' as const };
}
const identifier = z.string().regex(/^[A-Za-z0-9_-]+$/);

const tableName = z.string().min(1);
const byTable = z.strictObject({ table_name: tableName });
const column = z.object({
	key: z.string(),
	name: z.string(),
	type: z.string(),
	editable: z.boolean().nullish(),
});
const view = z.object({
	_id: z.string(),
	name: z.string(),
	type: z.string().nullish(),
	is_locked: z.boolean().nullish(),
});
const table = z.object({
	_id: z.string(),
	name: z.string(),
	columns: z.array(column).nullish(),
	views: z.array(view).nullish(),
});
const row = z
	.object({ _id: z.string().min(1), _mtime: z.string().nullish() })
	.catchall(z.json());

const operations = {
	'base.get': operation(
		'base.get',
		'GET',
		'/api/v2.1/dtable/app-access-token/',
		z.strictObject({}),
		z.object({
			dtable_uuid: z.uuid(),
			dtable_name: z.string(),
			app_name: z.string().nullish(),
			workspace_id: z.int().nullish(),
		}),
		'Identify the connected base without returning the temporary token.',
	),
	'base.getMetadata': operation(
		'base.getMetadata',
		'GET',
		'/api-gateway/api/v2/dtables/{base_uuid}/metadata/',
		z.strictObject({}),
		z.object({ metadata: z.object({ tables: z.array(table) }) }),
		'Discover tables, columns and views in the connected base.',
	),
	'views.list': operation(
		'views.list',
		'GET',
		'/api-gateway/api/v2/dtables/{base_uuid}/views/',
		byTable,
		z.object({ views: z.array(view) }),
		'List views in a table.',
	),
	'columns.list': operation(
		'columns.list',
		'GET',
		'/api-gateway/api/v2/dtables/{base_uuid}/columns/',
		byTable.extend({ view_name: tableName.optional() }),
		z.object({ columns: z.array(column) }),
		'List columns with an optional view filter.',
	),
	'rows.list': operation(
		'rows.list',
		'GET',
		'/api-gateway/api/v2/dtables/{base_uuid}/rows/',
		byTable.extend({
			view_name: tableName.optional(),
			start: z.int().nonnegative().optional(),
			limit: z.int().min(1).max(1000).optional(),
			convert_keys: z.boolean().optional(),
		}),
		z.object({ rows: z.array(row) }),
		'Read rows by offset, optionally using column names as keys.',
	),
	'rows.get': operation(
		'rows.get',
		'GET',
		'/api-gateway/api/v2/dtables/{base_uuid}/rows/{row_id}/',
		byTable.extend({
			row_id: identifier,
			convert_keys: z.boolean().optional(),
		}),
		row,
		'Read a row by its ID.',
	),
};
export const seatableEndpoints = {
	base: {
		get: operations['base.get'].endpoint,
		getMetadata: operations['base.getMetadata'].endpoint,
	},
	views: { list: operations['views.list'].endpoint },
	columns: { list: operations['columns.list'].endpoint },
	rows: {
		list: operations['rows.list'].endpoint,
		get: operations['rows.get'].endpoint,
	},
};
type Operations = typeof operations;
type OperationId = keyof Operations;
// Object.fromEntries loses the link between an operation ID and its value.
// Each projection below keeps every ID and selects only fields from that same operation.
function project<K extends keyof Operations[OperationId]>(field: K) {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, op[field]]),
	) as {
		[Id in OperationId]: Operations[Id][K];
	};
}
export const seatableEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
export const seatableEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const seatableEndpointInputSchemas = project('input');
export const seatableEndpointOutputSchemas = project('output');
