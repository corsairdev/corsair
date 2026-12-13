import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { RequestSpec } from '../client';
import { send } from '../client';
import type { TemplateFoxContext } from '../index';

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
		TemplateFoxContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, raw) => {
		const args = input.safeParse(raw);
		if (!args.success) {
			const issue = args.error.issues[0];
			throw new Error(
				'Invalid TemplateFox ' +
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
				'Unexpected TemplateFox ' + id + ' response. Verify before retrying.',
			);
		return parsed.data;
	};
	return { endpoint, input, output, riskLevel, description };
}

const text = z.string().min(1);
const template_id = z.string().regex(/^[a-zA-Z0-9_-]{12}$/);
const template = z.strictObject({ template_id });
const limit = z.int().positive();
const page = { offset: z.int().nonnegative().optional() };
const job = z.object({
	id: z.uuid(),
	status: z.enum(['pending', 'processing', 'completed', 'failed']),
	template_id: text,
	filename: z.string().nullish(),
	created_at: text,
	completed_at: z.string().nullish(),
});
const file = z.object({ contentType: text, base64: z.base64().min(4) });
const filename = z
	.string()
	.regex(/^[a-zA-Z0-9_.-]{1,100}$/)
	.optional();
const render = { template_id, filename, version: text.max(50).optional() };
const source = z.union([
	z.strictObject({ pdf_url: z.url({ protocol: /^https$/ }) }),
	z.strictObject({ pdf_base64: z.base64().min(4) }),
]);
const rotation = z.union([
	z.literal(0),
	z.literal(90),
	z.literal(180),
	z.literal(270),
]);
const angles = z.union([
	rotation,
	z
		.record(z.string().regex(/^[1-9]\d*$/), rotation)
		.refine((v) => Object.keys(v).length > 0),
]);

const operations = {
	'account.get': operation(
		'account.get',
		'read',
		'Check the available credit balance.',
		z.strictObject({}),
		z.object({ credits: z.number() }),
		(a) => ({ method: 'GET', path: '/v1/account' }),
	),
	'account.transactions': operation(
		'account.transactions',
		'read',
		'Page through credit transactions.',
		z.strictObject({ ...page, limit: limit.max(1000).optional() }),
		z.object({
			transactions: z.array(
				z.object({
					transaction_ref: text,
					transaction_type: text,
					credits: z.number(),
					template_id: z.string().nullish(),
					exec_tm: z.number().nullish(),
					created_at: text,
				}),
			),
			total: z.int(),
			limit: z.int(),
			offset: z.int(),
		}),
		(a) => ({ method: 'GET', path: '/v1/account/transactions', query: a }),
	),
	'templates.list': operation(
		'templates.list',
		'read',
		'List team templates.',
		z.strictObject({}),
		z.object({
			templates: z.array(
				z.object({
					id: text,
					name: text,
					created_at: text.optional(),
					updated_at: text.optional(),
				}),
			),
		}),
		(a) => ({ method: 'GET', path: '/v1/templates' }),
	),
	'templates.fields': operation(
		'templates.fields',
		'read',
		'Inspect template variables.',
		template,
		z.array(
			z.object({
				key: text,
				label: z.string(),
				type: text,
				required: z.boolean(),
				helpText: z.string().nullish(),
			}),
		),
		(a) => ({ method: 'GET', path: `/v1/templates/${a.template_id}/fields` }),
	),
	'templates.versions': operation(
		'templates.versions',
		'read',
		'List saved template versions.',
		template,
		z.object({
			versions: z.array(
				z.object({ id: text, tag: z.string().nullish(), created_at: text }),
			),
		}),
		(a) => ({ method: 'GET', path: `/v1/templates/${a.template_id}/versions` }),
	),
	'jobs.list': operation(
		'jobs.list',
		'read',
		'Inspect PDF job status without download links.',
		z.strictObject({
			...page,
			limit: limit.max(100).optional(),
			status: job.shape.status.optional(),
		}),
		z.object({ jobs: z.array(job), total: z.int() }),
		(a) => ({ method: 'GET', path: '/v1/pdf/jobs', query: a }),
	),
	'pdf.create': operation(
		'pdf.create',
		'destructive',
		'Render a PDF from template data. Costs one credit.',
		z.strictObject({
			...render,
			data: z.record(z.string(), z.json()),
			pdf_variant: z.enum(['pdf/a-1b', 'pdf/a-2b', 'pdf/a-3b']).optional(),
		}),
		file,
		(a) => ({
			method: 'POST',
			binary: 'application/pdf',
			path: '/v1/pdf/create',
			body: { ...a, export_type: 'binary' },
		}),
	),
	'images.create': operation(
		'images.create',
		'destructive',
		'Render an image with optional layer changes. Costs one credit.',
		z.strictObject({
			...render,
			format: z.enum(['png', 'jpeg', 'webp']).optional(),
			width: limit.min(100).max(4000).optional(),
			quality: limit.max(100).optional(),
			modifications: z
				.array(
					z.strictObject({
						name: text,
						text: z.string().optional(),
						image_url: z.url({ protocol: /^https?:$/ }).optional(),
						color: text.optional(),
						background: text.optional(),
						hidden: z.boolean().optional(),
					}),
				)
				.max(100)
				.optional(),
		}),
		file,
		(a) => ({
			method: 'POST',
			binary: 'image/' + (a.format ?? 'png'),
			path: '/v1/image/create',
			body: { ...a, export_type: 'binary' },
		}),
	),
	'pdf.merge': operation(
		'pdf.merge',
		'destructive',
		'Join PDFs in input order. Costs one credit.',
		z.strictObject({ pdfs: z.array(source).min(2), filename }),
		file,
		(a) => ({
			method: 'POST',
			binary: 'application/pdf',
			path: '/v1/pdf-tools/merge',
			body: { ...a, export_type: 'binary' },
		}),
	),
	'pdf.extractPages': operation(
		'pdf.extractPages',
		'destructive',
		'Extract pages in the specified order. Costs one credit.',
		z.strictObject({
			source,
			filename,
			pages: text
				.max(4096)
				.regex(/^[1-9]\d*(?:-[1-9]\d*)?(?:, *[1-9]\d*(?:-[1-9]\d*)?)*$/),
		}),
		file,
		(a) => ({
			method: 'POST',
			binary: 'application/pdf',
			path: '/v1/pdf-tools/extract-pages',
			body: {
				...{ ...a.source, pages: a.pages, filename: a.filename },
				export_type: 'binary',
			},
		}),
	),
	'pdf.rotate': operation(
		'pdf.rotate',
		'destructive',
		'Rotate all pages or selected pages in degrees. Costs one credit.',
		z.strictObject({ source, filename, angles }),
		file,
		(a) => ({
			method: 'POST',
			binary: 'application/pdf',
			path: '/v1/pdf-tools/rotate',
			body: {
				...{
					...a.source,
					filename: a.filename,
					...(typeof a.angles === 'number'
						? { rotation: a.angles }
						: { page_rotations: a.angles }),
				},
				export_type: 'binary',
			},
		}),
	),
} as const;
export const templatefoxEndpoints = {
	account: {
		get: operations['account.get'].endpoint,
		transactions: operations['account.transactions'].endpoint,
	},
	templates: {
		list: operations['templates.list'].endpoint,
		fields: operations['templates.fields'].endpoint,
		versions: operations['templates.versions'].endpoint,
	},
	jobs: { list: operations['jobs.list'].endpoint },
	pdf: {
		create: operations['pdf.create'].endpoint,
		merge: operations['pdf.merge'].endpoint,
		extractPages: operations['pdf.extractPages'].endpoint,
		rotate: operations['pdf.rotate'].endpoint,
	},
	images: { create: operations['images.create'].endpoint },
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
export const templatefoxEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
export const templatefoxEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const templatefoxEndpointInputSchemas = project('input');
export const templatefoxEndpointOutputSchemas = project('output');
