import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import { send } from '../client';
import type { LayerreContext } from '../index';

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
		LayerreContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, raw) => {
		const parsed = input.safeParse(raw);
		if (!parsed.success) {
			const issue = parsed.error.issues[0];
			const field = issue?.path[0];
			const detail =
				issue?.code === 'unrecognized_keys'
					? 'unknown fields'
					: 'invalid value';
			throw new Error(
				`Invalid Layerre ${id} ${String(field ?? 'input')}: ${detail}`,
			);
		}
		const response = await send(ctx.key, method, path, parsed.data);
		const result = output.safeParse(response);
		if (!result.success) throw new Error(`Invalid Layerre ${id} response`);
		return result.data;
	};
	return {
		endpoint,
		input,
		output,
		description,
		riskLevel: ['variants.create'].includes(id)
			? ('destructive' as const)
			: ('read' as const),
	};
}

const id = z.uuid();
const path = z.strictObject({ template_id: id });
const page = {
	skip: z.int().nonnegative().optional(),
	limit: z.int().min(1).max(1000).optional(),
};
const dim = z.int().min(1).max(10000);
const offset = z.number().min(-10000).max(10000);
const time = { created_at: z.string(), updated_at: z.string() };
const layerProperties = z.object({
	text: z.string().nullish(),
	color: z.string().nullish(),
	font_name: z.string().nullish(),
	font_size: z.number().nullish(),
	font_style: z
		.object({
			weight: z.string().nullish(),
			italic: z.boolean().nullish(),
			underline: z.boolean().nullish(),
		})
		.nullish(),
	text_align: z.enum(['left', 'center', 'right', 'justify']).nullish(),
	text_direction: z.literal('rtl').nullish(),
	letter_spacing: z.number().nullish(),
	line_spacing: z.number().nullish(),
	vertical_align: z.string().nullish(),
	uppercase: z.boolean().nullish(),
	img_url: z.string().max(512000).nullish(),
	image_fit: z.enum(['cover', 'contain']).nullish(),
	image_position: z
		.enum([
			'top-left',
			'top-center',
			'top-right',
			'center-left',
			'center',
			'center-right',
			'bottom-left',
			'bottom-center',
			'bottom-right',
		])
		.nullish(),
	signed_url_expiry: z.string().nullish(),
	width: z.number().nullish(),
	height: z.number().nullish(),
	rotation: z.number().nullish(),
	opacity: z.number().nullish(),
	flip_horizontal: z.boolean().nullish(),
	flip_vertical: z.boolean().nullish(),
});
const layer = z.object({
	id,
	template_id: id,
	name: z.string(),
	layer_type: z.enum(['text', 'image']),
	x: z.number().optional(),
	y: z.number().optional(),
	page_number: z.int().optional(),
	position: z.int().optional(),
	properties: layerProperties,
});
const template = z.object({
	id,
	name: z.string(),
	width: z.int(),
	height: z.int(),
	background_color: z.string(),
	layers: z.array(layer).optional(),
	tags: z.array(z.string()).optional(),
	page_count: z.int().optional(),
	variant_count: z.int().nullish(),
	...time,
});
const variant = z.object({
	id,
	template_id: id,
	url: z.url({ protocol: /^https$/ }),
	width: z.int(),
	height: z.int(),
	page_number: z.int().optional(),
	signed_url_expiry: z.string().nullish(),
	overrides: z.array(
		z.object({
			layer_id: id,
			x: offset.nullish(),
			y: offset.nullish(),
			properties: layerProperties.nullish(),
		}),
	),
	...time,
});
const imageSource = z.union([
	z.url({ protocol: /^https$/ }).max(512000),
	z
		.string()
		.max(512000)
		.refine((value) => {
			const prefix = /^data:image\/[a-z0-9.+-]+;base64,/i.exec(value);
			if (!prefix || value.length > 512000) return false;
			const payload = value.slice(prefix[0].length);
			return payload.length > 0 && z.base64().safeParse(payload).success;
		}),
]);
const update = z.strictObject({
	layer_id: id,
	x: offset.optional(),
	y: offset.optional(),
	properties: z
		.strictObject({
			text: z.string().max(10000).optional(),
			color: z
				.string()
				.regex(/^#[0-9a-fA-F]{6}$/)
				.optional(),
			img_url: imageSource.optional(),
		})
		.optional(),
});

const operations = {
	'templates.tags': operation(
		'templates.tags',
		'GET',
		'/v1/templates/tags',
		z.strictObject({}),
		z.array(z.object({ name: z.string(), count: z.int() })),
		'List template tags and counts.',
	),
	'templates.list': operation(
		'templates.list',
		'GET',
		'/v1/templates',
		z.strictObject({
			...page,
			tag: z.string().trim().min(1).optional(),
			q: z.string().trim().min(1).optional(),
			include_layers: z.boolean().optional(),
		}),
		z.array(template),
		'Find templates by tag or query and optionally include their layers.',
	),
	'templates.get': operation(
		'templates.get',
		'GET',
		'/v1/template/{template_id}',
		path,
		template,
		'Inspect template dimensions, tags and layers.',
	),
	'layers.get': operation(
		'layers.get',
		'GET',
		'/v1/template/{template_id}/layer/{layer_id}',
		path.extend({ layer_id: id }),
		layer.extend(time),
		'Read a layer by template and layer ID.',
	),
	'variants.list': operation(
		'variants.list',
		'GET',
		'/v1/template/{template_id}/variants',
		path.extend(page),
		z.array(variant),
		'Page through previous variants of a template.',
	),
	'variants.get': operation(
		'variants.get',
		'GET',
		'/v1/template/{template_id}/variant/{variant_id}',
		path.extend({ variant_id: id }),
		variant,
		'Fetch the current render URL for one variant.',
	),
	'variants.create': operation(
		'variants.create',
		'POST',
		'/v1/template/{template_id}/variant',
		path.extend({
			export_type: z.enum(['png', 'pdf', 'jpeg', 'webp']).optional(),
			width: dim.optional(),
			height: dim.optional(),
			page_number: z.int().min(0).optional(),
			overrides: z.array(update).max(2000).optional(),
		}),
		variant,
		'Render a billable variant with optional layer overrides.',
	),
};
export const layerreEndpoints = {
	templates: {
		tags: operations['templates.tags'].endpoint,
		list: operations['templates.list'].endpoint,
		get: operations['templates.get'].endpoint,
	},
	layers: { get: operations['layers.get'].endpoint },
	variants: {
		list: operations['variants.list'].endpoint,
		get: operations['variants.get'].endpoint,
		create: operations['variants.create'].endpoint,
	},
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
export const layerreEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
export const layerreEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const layerreEndpointInputSchemas = project('input');
export const layerreEndpointOutputSchemas = project('output');
