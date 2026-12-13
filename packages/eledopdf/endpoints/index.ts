import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { RequestArgs } from '../client';
import { send } from '../client';
import type { EledoContext } from '../index';

function operation<I extends z.ZodType<RequestArgs>, O extends z.ZodType>(
	id: string,
	method: 'GET' | 'POST',
	path: string,
	input: I,
	output: O,
	description: string,
) {
	const endpoint: CorsairEndpoint<
		EledoContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, raw) => {
		const parsed = input.safeParse(raw);
		if (!parsed.success) {
			const issue = parsed.error.issues[0];
			const field = issue?.path[0];
			const detail =
				issue?.code === 'unrecognized_keys' ? 'unknown fields' : issue?.message;
			throw new Error(
				`Invalid Eledo ${id} ${String(field ?? 'input')}: ${detail}`,
			);
		}
		const response = await send(ctx.key, method, path, parsed.data);
		const result = output.safeParse(response);
		if (!result.success) throw new Error(`Invalid Eledo ${id} response`);
		return result.data;
	};
	return {
		endpoint,
		input,
		output,
		description,
		riskLevel: ['documents.generate', 'documents.createFile'].includes(id)
			? ('destructive' as const)
			: ('read' as const),
	};
}

const id = z.string().regex(/^[a-zA-Z0-9_-]+$/);
const template = z.object({
	id: z.string().min(1),
	name: z.string(),
	version: z.int(),
	bulk: z.boolean().nullish(),
	date: z.number().nullish(),
	thumbnailUrl: z.string().nullish(),
	type: z.int().nullish(),
});
const field = z.object({
	key: z.string(),
	type: z.string(),
	list: z.boolean().nullish(),
	children: z.array(z.json()).nullish(),
});
const document = {
	templateId: id,
	templateVersion: z.int().nonnegative().optional(),
	file: z.record(z.string(), z.json()).nullable(),
};

const operations = {
	'templates.list': operation(
		'templates.list',
		'GET',
		'/api/RESTv1/List',
		z.strictObject({
			scope: z.enum(['Mine', 'Public']).optional(),
			limit: z.int().positive().optional(),
			page: z.int().nonnegative().optional(),
		}),
		z.object({ templates: z.array(template), total: z.int().nonnegative() }),
		'List private or public templates by page and limit.',
	),
	'profile.get': operation(
		'profile.get',
		'GET',
		'/api/RESTv1/Profile',
		z.strictObject({}),
		z.object({ account: z.string().min(1) }),
		'Identify the Eledo account for the stored key.',
	),
	'templates.getSchema': operation(
		'templates.getSchema',
		'GET',
		'/api/RESTv1/Schema/{template_id}/{template_version}',
		z.strictObject({
			template_id: id,
			template_version: z.int().nonnegative().optional(),
		}),
		z.object({ schema: z.array(field) }),
		'Read native field definitions for a template version or omit the version for the latest.',
	),
	'documents.generate': operation(
		'documents.generate',
		'POST',
		'/api/RESTv1/Generate',
		z.strictObject(document),
		z.object({ base64: z.string().min(1) }),
		'Render one PDF and return base64. This can consume quota.',
	),
	'documents.createFile': operation(
		'documents.createFile',
		'POST',
		'/api/RESTv1/CreateFile',
		z.strictObject({ ...document, temporary: z.boolean().optional() }),
		z
			.object({
				url: z.url({ protocol: /^https$/ }),
				errors: z.array(z.json()).nullish(),
			})
			.refine((v) => !v.errors?.length),
		'Store a file for later PDF generation. Set temporary to delete after first download.',
	),
};
export const eledopdfEndpoints = {
	templates: {
		list: operations['templates.list'].endpoint,
		getSchema: operations['templates.getSchema'].endpoint,
	},
	profile: { get: operations['profile.get'].endpoint },
	documents: {
		generate: operations['documents.generate'].endpoint,
		createFile: operations['documents.createFile'].endpoint,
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
export const eledopdfEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
// The same one-to-one projection preserves the risk and description for each ID.
export const eledopdfEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const eledopdfEndpointInputSchemas = project('input');
export const eledopdfEndpointOutputSchemas = project('output');
