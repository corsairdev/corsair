import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { RequestArgs } from '../client';
import { send } from '../client';
import type { SnipeITContext } from '../index';

function operation<I extends z.ZodType<RequestArgs>, O extends z.ZodType>(
	id: string,
	method: 'GET',
	path: string,
	input: I,
	output: O,
	description: string,
) {
	const endpoint: CorsairEndpoint<
		SnipeITContext,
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
				`Invalid SnipeIT ${id} ${String(field ?? 'input')}: ${detail}`,
			);
		}
		const response = await send(ctx.key, method, path, parsed.data);
		const result = output.safeParse(response);
		if (!result.success) throw new Error(`Invalid SnipeIT ${id} response`);
		return result.data;
	};
	return { endpoint, input, output, description, riskLevel: 'read' as const };
}

const id = z.int().positive();
// send encodes each value as one path component. URL normalizes dot
// segments even when passed through encodeURIComponent.
const lookup = z
	.string()
	.min(1)
	.max(255)
	.refine(
		(value) => value.trim().length > 0 && value !== '.' && value !== '..',
		'Invalid asset lookup',
	);
const paging = {
	offset: z.int().nonnegative().optional(),
	limit: z.int().positive().optional(),
};
const page = z.object({
	total: z.int().nonnegative(),
	current_page: z.int().nullish(),
	per_page: z.int().nullish(),
	total_pages: z.int().nullish(),
});
const named = z.object({ id, name: z.string() });
const label = named.extend({
	type: z.string().nullish(),
	color: z.string().nullish(),
	assets_count: z.int().nullish(),
});
const category = named.extend({
	category_type: z.string().nullish(),
	require_acceptance: z.boolean().nullish(),
});
const location = named.extend({
	assets_count: z.int().nullish(),
	assigned_assets_count: z.int().nullish(),
});
const model = named.extend({
	model_number: z.string().nullish(),
	manufacturer: named.nullish(),
	category: named.nullish(),
	assets_count: z.int().nullish(),
});
const assetStatus = named.extend({
	status_type: z.string().nullish(),
	status_meta: z.string().nullish(),
});
const asset = z.object({
	id,
	asset_tag: z.string(),
	name: z.string().nullish(),
	serial: z.string().nullish(),
	model: named.nullish(),
	model_number: z.string().nullish(),
	category: named.nullish(),
	manufacturer: named.nullish(),
	status_label: assetStatus.nullish(),
	status: assetStatus.nullish(),
	location: named.nullish(),
	requestable: z.boolean().nullish(),
});
const assets = page.extend({ rows: z.array(asset) });

const operations = {
	'assets.list': operation(
		'assets.list',
		'GET',
		'/hardware',
		z.strictObject({
			...paging,
			search: z.string().trim().min(1).optional(),
			category_id: id.optional(),
			model_id: id.optional(),
			location_id: id.optional(),
			status_id: id.optional(),
		}),
		assets,
		'Search assets by offset and limit.',
	),
	'assets.get': operation(
		'assets.get',
		'GET',
		'/hardware/{id}',
		z.strictObject({ id }),
		asset,
		'Read an asset by numeric ID.',
	),
	'models.list': operation(
		'models.list',
		'GET',
		'/models',
		z.strictObject({ ...paging, search: z.string().trim().min(1).optional() }),
		page.extend({ rows: z.array(model) }),
		'Search models by offset and limit.',
	),
	'models.get': operation(
		'models.get',
		'GET',
		'/models/{id}',
		z.strictObject({ id }),
		model,
		'Read a model by numeric ID.',
	),
	'categories.list': operation(
		'categories.list',
		'GET',
		'/categories',
		z.strictObject({ ...paging, search: z.string().trim().min(1).optional() }),
		page.extend({ rows: z.array(category) }),
		'Search categories by offset and limit.',
	),
	'categories.get': operation(
		'categories.get',
		'GET',
		'/categories/{id}',
		z.strictObject({ id }),
		category,
		'Read a category by numeric ID.',
	),
	'locations.list': operation(
		'locations.list',
		'GET',
		'/locations',
		z.strictObject({ ...paging, search: z.string().trim().min(1).optional() }),
		page.extend({ rows: z.array(location) }),
		'Search locations by offset and limit.',
	),
	'locations.get': operation(
		'locations.get',
		'GET',
		'/locations/{id}',
		z.strictObject({ id }),
		location,
		'Read a location by numeric ID.',
	),
	'statuses.list': operation(
		'statuses.list',
		'GET',
		'/statuslabels',
		z.strictObject({ ...paging, search: z.string().trim().min(1).optional() }),
		page.extend({ rows: z.array(label) }),
		'Search status labels by offset and limit.',
	),
	'statuses.get': operation(
		'statuses.get',
		'GET',
		'/statuslabels/{id}',
		z.strictObject({ id }),
		label,
		'Read a status label by numeric ID.',
	),
	'assets.byTag': operation(
		'assets.byTag',
		'GET',
		'/hardware/bytag/{tag}',
		z.strictObject({ tag: lookup }),
		z.union([asset, assets]),
		'Find an asset by tag and handle duplicate matches.',
	),
	'assets.bySerial': operation(
		'assets.bySerial',
		'GET',
		'/hardware/byserial/{serial}',
		z.strictObject({ serial: lookup, ...paging }),
		assets,
		'Page through assets matching a serial number.',
	),
};
export const snipeitEndpoints = {
	assets: {
		list: operations['assets.list'].endpoint,
		get: operations['assets.get'].endpoint,
		byTag: operations['assets.byTag'].endpoint,
		bySerial: operations['assets.bySerial'].endpoint,
	},
	models: {
		list: operations['models.list'].endpoint,
		get: operations['models.get'].endpoint,
	},
	categories: {
		list: operations['categories.list'].endpoint,
		get: operations['categories.get'].endpoint,
	},
	locations: {
		list: operations['locations.list'].endpoint,
		get: operations['locations.get'].endpoint,
	},
	statuses: {
		list: operations['statuses.list'].endpoint,
		get: operations['statuses.get'].endpoint,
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
export const snipeitEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
export const snipeitEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const snipeitEndpointInputSchemas = project('input');
export const snipeitEndpointOutputSchemas = project('output');
