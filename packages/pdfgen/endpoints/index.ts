import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { RequestArgs } from '../client';
import { send } from '../client';
import type { PDFgenContext } from '../index';

function operation<I extends z.ZodType<RequestArgs>, O extends z.ZodType>(
	id: string,
	method: 'GET' | 'POST',
	path: string,
	input: I,
	output: O,
	description: string,
) {
	const endpoint: CorsairEndpoint<
		PDFgenContext,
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
				`Invalid PDFgen ${id} ${String(field ?? 'input')}: ${detail}`,
			);
		}
		const response = await send(ctx.key, method, path, parsed.data);
		const result = output.safeParse(response);
		if (!result.success) throw new Error(`Invalid PDFgen ${id} response`);
		return result.data;
	};
	return {
		endpoint,
		input,
		output,
		description,
		riskLevel: [
			'pdf.fromTemplate',
			'pdf.fromHtml',
			'pdf.fromMarkdown',
			'pdf.fromPrompt',
		].includes(id)
			? ('destructive' as const)
			: ('read' as const),
	};
}

const paging = z.strictObject({
	limit: z.int().positive().optional(),
	offset: z.int().nonnegative().optional(),
});
const page = { limit: z.int(), offset: z.int() };
const source = z
	.string()
	.refine((v) => v.trim().length > 0, 'Expected nonempty content');
const text = z.string().trim().min(1);
const template = z.object({
	id: text,
	name: z.string(),
	engine: z.string(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
});
const link = {
	export_type: z.literal('url'),
	expiry_time: z.int().min(1).max(10080),
	format: z.enum(['A4', 'Letter', 'Legal', 'A3', 'A5', 'Tabloid']).optional(),
	orientation: z.enum(['portrait', 'landscape']).optional(),
	file_name: text.optional(),
};
const data = z.record(z.string(), z.json()).optional();
const result = z.object({ url: z.url({ protocol: /^https$/ }) });

const operations = {
	'account.get': operation(
		'account.get',
		'GET',
		'/api/v1/me',
		z.strictObject({}),
		z.object({
			data: z.object({
				id: text,
				plan: z.string(),
				usage: z.object({ used: z.int(), limit: z.int() }),
			}),
		}),
		'Check plan and credit usage without returning personal details.',
	),
	'templates.list': operation(
		'templates.list',
		'GET',
		'/api/v1/templates',
		paging,
		z.object({ ...page, total: z.int(), data: z.array(template) }),
		'Page through saved templates.',
	),
	'templates.get': operation(
		'templates.get',
		'GET',
		'/api/v1/templates/{id}',
		z.strictObject({ id: z.string().regex(/^[a-zA-Z0-9_-]+$/) }),
		z.object({ data: template.extend({ content: z.string() }) }),
		'Read template content and engine by ID.',
	),
	'logs.list': operation(
		'logs.list',
		'GET',
		'/api/v1/logs',
		paging,
		z.object({
			...page,
			data: z.array(
				z.object({
					id: text,
					endpoint: z.string(),
					method: z.string(),
					statusCode: z.int(),
					durationMs: z.number().nullish(),
					billed: z.boolean(),
					templateId: z.string().nullish(),
					createdAt: z.string().nullish(),
				}),
			),
		}),
		'Audit recent calls and their billing status by offset.',
	),
	'pdf.fromTemplate': operation(
		'pdf.fromTemplate',
		'POST',
		'/api/v1/generate',
		z.strictObject({ ...link, template_id: text, data }),
		result,
		'Fill a saved template with JSON fields.',
	),
	'pdf.fromHtml': operation(
		'pdf.fromHtml',
		'POST',
		'/api/v1/generate',
		z.strictObject({
			...link,
			html: source,
			data,
			engine: z.enum(['handlebars', 'legacy']).optional(),
		}),
		result,
		'Render HTML with optional data and engine selection.',
	),
	'pdf.fromMarkdown': operation(
		'pdf.fromMarkdown',
		'POST',
		'/api/v1/generate',
		z.strictObject({ ...link, markdown: source }),
		result,
		'Render a Markdown document.',
	),
	'pdf.fromPrompt': operation(
		'pdf.fromPrompt',
		'POST',
		'/api/v1/generate',
		z.strictObject({
			...link,
			prompt: z
				.string()
				.refine(
					(v) => v.trim().length >= 20,
					'Enter at least 20 non-space-padded characters',
				),
		}),
		result,
		'Generate a document from a prompt at twice the standard page rate.',
	),
};
export const pdfgenEndpoints = {
	account: { get: operations['account.get'].endpoint },
	templates: {
		list: operations['templates.list'].endpoint,
		get: operations['templates.get'].endpoint,
	},
	logs: { list: operations['logs.list'].endpoint },
	pdf: {
		fromTemplate: operations['pdf.fromTemplate'].endpoint,
		fromHtml: operations['pdf.fromHtml'].endpoint,
		fromMarkdown: operations['pdf.fromMarkdown'].endpoint,
		fromPrompt: operations['pdf.fromPrompt'].endpoint,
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
export const pdfgenEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
// No IDs are filtered or renamed, so restore the per-ID metadata lost by fromEntries.
export const pdfgenEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const pdfgenEndpointInputSchemas = project('input');
export const pdfgenEndpointOutputSchemas = project('output');
