import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import { send } from '../client';
import type { APITemplateContext } from '../index';

// Zod drops own __proto__ keys in records and catchalls. Reject the request
// before parsing so a paid render cannot silently omit template data.
// Inspect raw input before Zod can discard keys. Nested values have no validated type yet.
function hasUnsupportedKey(
	value: unknown,
	ancestors = new Set<object>(),
	checked = new WeakSet<object>(),
): boolean {
	if (!value || typeof value !== 'object') return false;
	if (checked.has(value)) return false;
	if (ancestors.has(value) || Object.hasOwn(value, '__proto__')) return true;
	ancestors.add(value);
	const unsupported = Object.values(value).some((child) =>
		hasUnsupportedKey(child, ancestors, checked),
	);
	ancestors.delete(value);
	if (!unsupported) checked.add(value);
	return unsupported;
}

function operation<
	// Constrain the parsed input to an object while preserving each schema’s own field types.
	I extends z.ZodType<Record<string, unknown>>,
	O extends z.ZodType,
>(
	id: string,
	method: 'GET' | 'POST',
	path: string,
	input: I,
	output: O,
	description: string,
) {
	const endpoint: CorsairEndpoint<
		APITemplateContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, raw) => {
		if (method === 'POST' && hasUnsupportedKey(raw))
			throw new Error('Invalid APITemplate input: unsupported JSON key');
		const parsed = input.safeParse(raw);
		if (!parsed.success) {
			const issue = parsed.error.issues[0];
			const field = issue?.path[0];
			const detail =
				issue?.code === 'unrecognized_keys' ? 'unknown fields' : issue?.message;
			throw new Error(
				`Invalid APITemplate ${id} ${String(field ?? 'input')}: ${detail}`,
			);
		}
		const response = await send(ctx.key, method, path, parsed.data);
		const result = output.safeParse(response);
		if (!result.success) throw new Error(`Invalid APITemplate ${id} response`);
		return result.data;
	};
	return {
		endpoint,
		input,
		output,
		description,
		riskLevel: [
			'pdf.fromTemplate',
			'images.generate',
			'pdf.fromHtml',
			'pdf.fromMarkdown',
			'pdf.fromUrl',
			'pdf.merge',
		].includes(id)
			? ('destructive' as const)
			: ('read' as const),
	};
}

const required = z.string().trim().min(1);
const success = z.literal('success');
const expiration = z.int().min(1).max(10080);
const link = z.url({ protocol: /^https$/ });
const paging = {
	limit: z.int().positive().optional(),
	offset: z.int().nonnegative().optional(),
	template_id: required.optional(),
};
const fields = z.record(z.string(), z.json());
const render = z.object({
	status: success,
	download_url: link,
	transaction_ref: required,
	template_id: z.string().nullish(),
	total_pages: z.int().nullish(),
	download_url_png: z.string().nullish(),
});
const markup = z.strictObject({
	expiration,
	body: z
		.string()
		.refine((value) => value.trim().length > 0, 'Expected non-empty content'),
	css: z.string().optional(),
	data: fields.optional(),
});

const operations = {
	'account.get': operation(
		'account.get',
		'GET',
		'/v2/account-information',
		z.strictObject({}),
		z.object({
			status: success,
			api_quota: z.int(),
			api_remaining: z.int(),
			api_used: z.union([z.string(), z.number()]).nullish(),
			subscription_product: z.string().nullish(),
			subscription_status: z.string().nullish(),
			template_count: z.int().nullish(),
			template_quota: z.int().nullish(),
			template_remaining: z.int().nullish(),
		}),
		'Check plan and remaining generation quota.',
	),
	'templates.list': operation(
		'templates.list',
		'GET',
		'/v2/list-templates',
		z.strictObject({
			...paging,
			format: z.enum(['JPEG', 'PDF']).optional(),
			group_name: required.optional(),
		}),
		z.object({
			status: success,
			templates: z.array(
				z.object({
					template_id: required,
					name: z.string(),
					format: z.string(),
					status: z.string().nullish(),
					group_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
				}),
			),
		}),
		'Page through templates by group, format or template ID.',
	),
	'objects.list': operation(
		'objects.list',
		'GET',
		'/v2/list-objects',
		z.strictObject({
			...paging,
			transaction_ref: required.optional(),
			transaction_type: z.enum(['PDF', 'JPEG', 'MERGE']).optional(),
		}),
		z.object({
			status: success,
			objects: z.array(
				z.object({
					transaction_ref: required,
					transaction_type: z.string().nullish(),
					primary_url: z.string().nullish(),
					secondary_url: z.string().nullish(),
					deletion_status: z.int().nullish(),
					deleted_at: z.string().nullish(),
					created_at: z.string().nullish(),
				}),
			),
		}),
		'Find generated objects by transaction reference or page through recent results.',
	),
	'pdf.fromTemplate': operation(
		'pdf.fromTemplate',
		'POST',
		'/v2/create-pdf',
		z.strictObject({ template_id: required, expiration, data: fields }),
		render,
		'Render template variables into a PDF with an expiring link.',
	),
	'images.generate': operation(
		'images.generate',
		'POST',
		'/v2/create-image',
		z.strictObject({
			template_id: required,
			expiration,
			overrides: z.array(z.object({ name: required }).catchall(z.json())),
		}),
		render,
		'Render named image layers and return JPEG and PNG links.',
	),
	'pdf.fromHtml': operation(
		'pdf.fromHtml',
		'POST',
		'/v2/create-pdf-from-html',
		markup,
		render,
		'Render HTML and optional CSS into a PDF.',
	),
	'pdf.fromMarkdown': operation(
		'pdf.fromMarkdown',
		'POST',
		'/v2/create-pdf-from-markdown',
		markup,
		render,
		'Render Markdown with optional data and CSS.',
	),
	'pdf.fromUrl': operation(
		'pdf.fromUrl',
		'POST',
		'/v2/create-pdf-from-url',
		z.strictObject({ expiration, url: link }),
		render,
		'Render a public HTTPS page as a PDF.',
	),
	'pdf.merge': operation(
		'pdf.merge',
		'POST',
		'/v2/merge-pdfs',
		z.strictObject({ urls: z.array(link).min(2), expiration }),
		z.object({
			status: success,
			primary_url: link,
			transaction_ref: required,
			total_pages: z.int().nullish(),
		}),
		'Join two or more HTTPS PDFs in the supplied order.',
	),
};
export const apitemplateEndpoints = {
	account: { get: operations['account.get'].endpoint },
	templates: { list: operations['templates.list'].endpoint },
	objects: { list: operations['objects.list'].endpoint },
	pdf: {
		fromTemplate: operations['pdf.fromTemplate'].endpoint,
		fromHtml: operations['pdf.fromHtml'].endpoint,
		fromMarkdown: operations['pdf.fromMarkdown'].endpoint,
		fromUrl: operations['pdf.fromUrl'].endpoint,
		merge: operations['pdf.merge'].endpoint,
	},
	images: { generate: operations['images.generate'].endpoint },
};
type Operations = typeof operations;
type OperationId = keyof Operations;
// Object.fromEntries loses the link between each operation ID and its value.
// All three projections below preserve every ID and select fields from that same entry.
function project<K extends keyof Operations[OperationId]>(field: K) {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, op[field]]),
	) as {
		[Id in OperationId]: Operations[Id][K];
	};
}
export const apitemplateEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
export const apitemplateEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const apitemplateEndpointInputSchemas = project('input');
export const apitemplateEndpointOutputSchemas = project('output');
