import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { RequestArgs } from '../client';
import { send } from '../client';
import type { BikaAIContext } from '../index';

function operation<I extends z.ZodType<RequestArgs>, O extends z.ZodType>(
	id: string,
	method: 'GET' | 'POST',
	path: string,
	input: I,
	output: O,
	description: string,
) {
	const endpoint: CorsairEndpoint<
		BikaAIContext,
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
				`Invalid BikaAI ${id} ${String(field ?? 'input')}: ${detail}`,
			);
		}
		const response = await send(ctx.key, method, path, parsed.data);
		const result = output.safeParse(response);
		if (!result.success) throw new Error(`Invalid BikaAI ${id} response`);
		return result.data;
	};
	return {
		endpoint,
		input,
		output,
		description,
		riskLevel: ['records.create'].includes(id)
			? ('destructive' as const)
			: ('read' as const),
	};
}
const identifier = z.string().regex(/^[A-Za-z0-9_-]+$/);

const text = z.string().trim().min(1);
const space = z.object({
	id: text,
	name: z.string(),
	slug: z.string().nullish(),
	logo: z.object({ type: text }).catchall(z.json()).nullish(),
	settings: z.record(z.string(), z.json()).nullish(),
	createdAt: z.string().nullish(),
});
const directory = z.strictObject({
	spaceId: identifier,
	pageNo: z.int().positive().optional(),
	pageSize: z.int().positive().optional(),
});
const entity = z.object({
	id: text,
	name: z.string(),
	type: z.string().nullish(),
	memberCount: z.number().nullish(),
	parentId: z.string().nullish(),
	manageSpace: z.boolean().nullish(),
});
const role = entity.extend({ permissions: z.array(z.string()).nullish() });
const page = z.object({
	pageNo: z.number(),
	pageSize: z.number(),
	total: z.number(),
});
const database = z.strictObject({
	spaceId: identifier,
	databaseId: identifier,
});
const fields = z.record(z.string(), z.json());
const record = z.object({
	id: text,
	fields,
	createdAt: z.string(),
	updatedAt: z.string().nullish(),
});
const format = {
	fieldKey: z.enum(['id', 'name']).optional(),
	cellFormat: z.enum(['json', 'string']).optional(),
	timeZone: text.optional(),
	userLocale: z.enum(['en', 'zh-CN', 'zh-TW', 'ja', 'pt', 'de']).optional(),
};
function response<T extends z.ZodType>(data: T) {
	return z.object({ success: z.literal(true), code: z.number(), data });
}

const operations = {
	'spaces.list': operation(
		'spaces.list',
		'GET',
		'/api/openapi/bika/v1/spaces',
		z.strictObject({}),
		response(z.array(space)),
		'List accessible spaces.',
	),
	'spaces.get': operation(
		'spaces.get',
		'GET',
		'/api/openapi/bika/v1/spaces/{spaceId}',
		z.strictObject({ spaceId: identifier }),
		response(space),
		'Look up a space.',
	),
	'teams.list': operation(
		'teams.list',
		'GET',
		'/api/openapi/bika/v1/spaces/{spaceId}/teams',
		directory.extend({
			parentTeamId: z.union([z.literal(''), text]).optional(),
		}),
		response(page.extend({ teams: z.array(entity) })),
		'List teams in a space by page number. Pass an empty parentTeamId for root teams.',
	),
	'roles.list': operation(
		'roles.list',
		'GET',
		'/api/openapi/bika/v1/spaces/{spaceId}/roles',
		directory.extend({ name: text.optional() }),
		response(page.extend({ roles: z.array(role) })),
		'List roles in a space by page number.',
	),
	'records.list': operation(
		'records.list',
		'GET',
		'/api/openapi/bika/v2/spaces/{spaceId}/resources/databases/{databaseId}/records',
		database.extend({
			...format,
			offset: text.optional(),
			pageSize: z.int().positive().optional(),
			maxRecords: z.int().positive().optional(),
			filter: text.optional(),
		}),
		response(
			z.object({
				hasMore: z.boolean(),
				offset: z.string().nullish(),
				records: z.array(record),
			}),
		),
		'Filter records with an unencoded expression and follow the returned offset.',
	),
	'records.get': operation(
		'records.get',
		'GET',
		'/api/openapi/bika/v2/spaces/{spaceId}/resources/databases/{databaseId}/records/{recordId}',
		database.extend({ ...format, recordId: identifier }),
		response(record),
		'Read one record by ID.',
	),
	'records.create': operation(
		'records.create',
		'POST',
		'/api/openapi/bika/v2/spaces/{spaceId}/resources/databases/{databaseId}/records',
		database.extend({
			fieldKey: format.fieldKey,
			records: z.array(z.strictObject({ fields })).min(1),
		}),
		response(z.object({ records: z.array(record).min(1) })),
		'Create records in a database. This may run automations.',
	),
};
export const bikaaiEndpoints = {
	spaces: {
		list: operations['spaces.list'].endpoint,
		get: operations['spaces.get'].endpoint,
	},
	teams: { list: operations['teams.list'].endpoint },
	roles: { list: operations['roles.list'].endpoint },
	records: {
		list: operations['records.list'].endpoint,
		get: operations['records.get'].endpoint,
		create: operations['records.create'].endpoint,
	},
};
type Operations = typeof operations;
type OperationId = keyof Operations;
function project<K extends keyof Operations[OperationId]>(field: K) {
	// Every ID keeps its own field. fromEntries loses this key/value relationship.
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, op[field]]),
	) as {
		[Id in OperationId]: Operations[Id][K];
	};
}
// Each pair comes from the same operation. fromEntries widens the keys to string.
export const bikaaiEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
// No IDs are filtered or renamed, so restore the per-ID metadata lost by fromEntries.
export const bikaaiEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const bikaaiEndpointInputSchemas = project('input');
export const bikaaiEndpointOutputSchemas = project('output');
