import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { RequestFields } from '../client';
import { send } from '../client';
import type { DocuPotionContext } from '../index';

function operation<I extends z.ZodType<RequestFields>, O extends z.ZodType>(
	id: string,
	method: 'GET' | 'POST',
	path: string,
	input: I,
	output: O,
	description: string,
) {
	const endpoint: CorsairEndpoint<
		DocuPotionContext,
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
				`Invalid DocuPotion ${id} ${String(field ?? 'input')}: ${detail}`,
			);
		}
		const response = await send(ctx.key, method, path, parsed.data);
		const result = output.safeParse(response);
		if (!result.success) throw new Error(`Invalid DocuPotion ${id} response`);
		return result.data;
	};
	return {
		endpoint,
		input,
		output,
		description,
		riskLevel: ['documents.create'].includes(id)
			? ('destructive' as const)
			: ('read' as const),
	};
}

const fields = {
	templateId: z.string().trim().min(1),
	format: z.enum(['pdf', 'png']).optional(),
	data: z.record(z.string(), z.json()).optional(),
};
const linked = {
	...fields,
	output: z.literal('url'),
	expiration: z.int().min(1).max(10080).optional(),
};
const request = z.union([
	z.strictObject({ ...fields, output: z.literal('base64').optional() }),
	z.strictObject({ ...linked, s3_bucket: z.literal(false).optional() }),
	z.strictObject({
		...linked,
		s3_bucket: z.literal(true),
		s3_key: z.string().trim().min(1).optional(),
	}),
]);
const result = z.union([
	z.object({ success: z.literal(true), url: z.url({ protocol: /^https$/ }) }),
	z.object({ success: z.literal(true), base64: z.base64().min(1) }),
]);

const operations = {
	'account.get': operation(
		'account.get',
		'GET',
		'/v1/account',
		z.strictObject({}),
		z.object({
			success: z.literal(true),
			documents_used: z.int().nonnegative(),
			documents_limit: z.int(),
		}),
		'Check document usage and the current plan limit.',
	),
	'templates.list': operation(
		'templates.list',
		'GET',
		'/v1/templates',
		z.strictObject({}),
		z.object({
			templates: z.array(
				z.object({ templateId: z.string().min(1), templateName: z.string() }),
			),
		}),
		'List all template IDs and display names.',
	),
	'documents.create': operation(
		'documents.create',
		'POST',
		'/v1/create',
		request,
		result,
		'Render a PDF or PNG. Use base64 or an expiring URL, optionally backed by connected S3 storage.',
	),
};
export const docupotionEndpoints = {
	account: { get: operations['account.get'].endpoint },
	templates: { list: operations['templates.list'].endpoint },
	documents: { create: operations['documents.create'].endpoint },
};
type Operations = typeof operations;
type OperationId = keyof Operations;
function project<K extends keyof Operations[OperationId]>(field: K) {
	// fromEntries loses the link between each ID and its field type. Every ID
	// appears once and keeps the field from its own operation.
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, op[field]]),
	) as {
		[Id in OperationId]: Operations[Id][K];
	};
}
// fromEntries widens schema pairs to a union. Both schemas come from the
// same operation and we keep its ID unchanged.
export const docupotionEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
// fromEntries erases per-ID types. Each ID retains its own risk and description.
export const docupotionEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const docupotionEndpointInputSchemas = project('input');
export const docupotionEndpointOutputSchemas = project('output');
