import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { RequestFields } from '../client';
import { send } from '../client';
import type { DocamaticContext } from '../index';

function operation<I extends z.ZodType<RequestFields>, O extends z.ZodType>(
	id: string,
	method: 'GET' | 'POST',
	path: string,
	input: I,
	output: O,
	description: string,
) {
	const endpoint: CorsairEndpoint<
		DocamaticContext,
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
				`Invalid Docamatic ${id} ${String(field ?? 'input')}: ${detail}`,
			);
		}
		const response = await send(ctx.key, method, path, parsed.data);
		const result = output.safeParse(response);
		if (!result.success) throw new Error(`Invalid Docamatic ${id} response`);
		return result.data;
	};
	return {
		endpoint,
		input,
		output,
		description,
		riskLevel: [
			'documents.generate',
			'images.generate',
			'templates.generate',
			'documents.writeText',
			'documents.merge',
		].includes(id)
			? ('destructive' as const)
			: ('read' as const),
	};
}

const credits = z.object({ limit: z.int(), used: z.int(), remaining: z.int() });
const string = z.string().trim().min(1);
const content = z
	.string()
	.refine((value) => value.trim().length > 0, 'Expected non-empty content');
const options = {
	test: z.boolean().optional(),
	encode: z.boolean().optional(),
	name: string.optional(),
};
const unit = z.enum(['px', 'in', 'cm', 'mm']);
const layout = {
	...options,
	landscape: z.boolean().optional(),
	width: z.number().positive().optional(),
	height: z.number().positive().optional(),
	unit: unit.optional(),
};
const paper = {
	...layout,
	format: z
		.enum([
			'Letter',
			'Legal',
			'Tabloid',
			'Ledger',
			'A0',
			'A1',
			'A2',
			'A3',
			'A4',
			'A5',
		])
		.optional(),
};
const media = z.enum(['screen', 'print']).optional();
const image = z.enum(['png', 'webp', 'jpg']);
const pdf = z.union([z.url({ protocol: /^https?$/ }), z.base64().min(1)]);
const rendered = z.object({
	success: z.literal(true),
	document: z.union([z.url({ protocol: /^https$/ }), z.base64().min(1)]),
	size: z.string().nullish(),
	transaction_id: z.string().min(1),
});

const operations = {
	'credits.get': operation(
		'credits.get',
		'GET',
		'/api/v1/credits',
		z.strictObject({}),
		z.object({
			production: credits,
			test: credits,
			period_start: z.string().nullish(),
			period_end: z.string().nullish(),
		}),
		'Check production and test balances for this billing period.',
	),
	'documents.generate': operation(
		'documents.generate',
		'POST',
		'/api/v1/pdf',
		z.strictObject({
			...paper,
			source: content,
			media,
			margin_top: z.number().optional(),
			margin_left: z.number().optional(),
			margin_right: z.number().optional(),
			margin_bottom: z.number().optional(),
			margin_unit: unit.optional(),
			page_numbers: z.boolean().optional(),
		}),
		rendered,
		'Generate a PDF from HTML or a URL using print or screen styles.',
	),
	'images.generate': operation(
		'images.generate',
		'POST',
		'/api/v1/image',
		z.strictObject({
			...layout,
			source: content,
			media,
			file_type: image.optional(),
			quality: z.number().min(1).max(3).optional(),
			full_page: z.boolean().optional(),
			grayscale: z.boolean().optional(),
			clip: z
				.strictObject({
					x: z.number(),
					y: z.number(),
					width: z.number().positive(),
					height: z.number().positive(),
				})
				.optional(),
		}),
		rendered,
		'Capture HTML or a webpage as a PNG, WebP or JPG.',
	),
	'templates.generate': operation(
		'templates.generate',
		'POST',
		'/api/v1/template',
		z.strictObject({
			...paper,
			template: string,
			file_type: z.union([image, z.literal('pdf')]).optional(),
			data: z.record(z.string(), z.json()),
		}),
		rendered,
		'Fill a predefined template with JSON data and return a PDF or image.',
	),
	'documents.writeText': operation(
		'documents.writeText',
		'POST',
		'/api/v1/write',
		z.strictObject({
			...options,
			source: pdf,
			text: z
				.array(
					z.strictObject({
						text_value: content,
						text_x: z.number(),
						text_y: z.number(),
						text_color: z
							.string()
							.regex(/^#[a-fA-F0-9]{6}$/)
							.optional(),
						font_size: z.number().positive().optional(),
						text_page_number: z.int().positive().optional(),
					}),
				)
				.min(1),
		}),
		rendered,
		'Place text at millimeter coordinates on pages of an existing PDF.',
	),
	'documents.merge': operation(
		'documents.merge',
		'POST',
		'/api/v1/merge',
		z.strictObject({ ...options, files: z.array(pdf).min(2) }),
		rendered,
		'Combine two or more PDF URLs or base64 documents in order.',
	),
};
export const docamaticEndpoints = {
	credits: { get: operations['credits.get'].endpoint },
	documents: {
		generate: operations['documents.generate'].endpoint,
		writeText: operations['documents.writeText'].endpoint,
		merge: operations['documents.merge'].endpoint,
	},
	images: { generate: operations['images.generate'].endpoint },
	templates: { generate: operations['templates.generate'].endpoint },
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
export const docamaticEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
// fromEntries erases per-ID types. Each ID retains its own risk and description.
export const docamaticEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const docamaticEndpointInputSchemas = project('input');
export const docamaticEndpointOutputSchemas = project('output');
