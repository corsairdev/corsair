import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { RequestSpec } from '../client';
import { send } from '../client';
import type { FormcraftsContext } from '../index';

function operation<
	I extends z.ZodType,
	O extends z.ZodType,
	L extends 'read' | 'write' | 'destructive',
>(
	id: string,
	riskLevel: L,
	description: string,
	input: I,
	output: O,
	wire: (args: z.output<I>) => RequestSpec,
) {
	const endpoint: CorsairEndpoint<
		FormcraftsContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, raw) => {
		const args = input.safeParse(raw);
		if (!args.success) {
			const issue = args.error.issues[0];
			throw new Error(
				'Invalid Formcrafts ' +
					id +
					' input ' +
					String(issue?.path[0] ?? 'request') +
					' (' +
					issue?.code +
					')',
			);
		}
		const result = await send(ctx.key, id, wire(args.data));
		const parsed = output.safeParse(result);
		if (!parsed.success)
			throw new Error(
				'Unexpected Formcrafts ' + id + ' response. Verify before retrying.',
			);
		return parsed.data;
	};
	return { endpoint, input, output, riskLevel, description };
}

const text = z.string().min(1);
const id = text.regex(/^[a-zA-Z0-9_-]+$/);
const timestamp = z.iso.datetime({ offset: true });
const date = z.union([z.iso.date(), timestamp]);
const page = z.strictObject({
	limit: z.int().min(1).max(100).optional(),
	before: date.optional(),
	after: date.optional(),
});
function list<T extends z.ZodType>(row: T) {
	return z.object({ has_more: z.boolean(), data: z.array(row) });
}
const workspace = z.object({
	id: text,
	name: z.string(),
	created_at: timestamp,
});
const form = workspace.extend({
	workspace_id: text,
	enabled: z.boolean(),
	updated_at: timestamp.nullish(),
});
const details = form.extend({
	responses: z.int().nonnegative(),
	fields: z.array(
		z.object({
			id: text,
			type: text,
			page: text,
			label: z.string().nullish(),
			description: z.string().nullish(),
			required: z.boolean().optional(),
		}),
	),
	pages: z.array(z.object({ id: text, label: z.string().nullish() })),
});
const file = z.object({
	id: z.uuid(),
	name: text,
	type: z.string(),
	size: z.int().nonnegative(),
});
const fileSummary = file.extend({
	created_at: timestamp,
	updated_at: timestamp.nullish(),
});
const answer = z.object({ field_id: text, field_type: text, value_type: text });
const submission = z.object({
	id: z.int(),
	test: z.boolean(),
	response: z.array(answer),
	created_at: timestamp,
	updated_at: timestamp.nullish(),
});

const operations = {
	'workspaces.list': operation(
		'workspaces.list',
		'read',
		'List workspaces in creation order with date filters.',
		page,
		list(workspace),
		(a) => ({ method: 'GET', path: '/v2/workspaces', query: a }),
	),
	'forms.list': operation(
		'forms.list',
		'read',
		'List forms in creation order with date filters.',
		page,
		list(form),
		(a) => ({ method: 'GET', path: '/v2/forms', query: a }),
	),
	'files.list': operation(
		'files.list',
		'read',
		'List files in creation order with date filters.',
		page,
		list(fileSummary),
		(a) => ({ method: 'GET', path: '/v2/files', query: a }),
	),
	'forms.get': operation(
		'forms.get',
		'read',
		'Inspect pages, fields and the response count.',
		z.strictObject({ id }),
		details,
		(a) => ({ method: 'GET', path: `/v2/forms/${a.id}` }),
	),
	'forms.responses': operation(
		'forms.responses',
		'read',
		'List submission times and field types without visitor details or answer values.',
		page.extend({ id, partial: z.boolean().optional() }),
		list(submission),
		(a) => ({
			method: 'GET',
			path: `/v2/forms/${a.id}/responses`,
			query: {
				limit: a.limit,
				before: a.before,
				after: a.after,
				partial: a.partial,
			},
		}),
	),
	'files.content': operation(
		'files.content',
		'read',
		'Download a file as base64. The file can contain personal data.',
		z.strictObject({ id: z.uuid() }),
		z.object({ base64: z.base64().min(4) }),
		(a) => ({ method: 'GET', path: `/v2/files/${a.id}/content`, binary: true }),
	),
} as const;
export const formcraftsEndpoints = {
	workspaces: { list: operations['workspaces.list'].endpoint },
	forms: {
		list: operations['forms.list'].endpoint,
		get: operations['forms.get'].endpoint,
		responses: operations['forms.responses'].endpoint,
	},
	files: {
		list: operations['files.list'].endpoint,
		content: operations['files.content'].endpoint,
	},
};
type Operations = typeof operations;
type OperationId = keyof Operations;
// Object.fromEntries loses literal keys. Each projection below keeps the original
// operation name paired with fields taken only from that operation.
function project<K extends keyof Operations[OperationId]>(field: K) {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, op[field]]),
	) as {
		[Id in OperationId]: Operations[Id][K];
	};
}
export const formcraftsEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
export const formcraftsEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const formcraftsEndpointInputSchemas = project('input');
export const formcraftsEndpointOutputSchemas = project('output');
