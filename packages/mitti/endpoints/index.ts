import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { RequestArgs } from '../client';
import { send } from '../client';
import type { MittiContext } from '../index';

function operation<I extends z.ZodType<RequestArgs>, O extends z.ZodType>(
	id: string,
	method: 'GET' | 'POST',
	path: string,
	input: I,
	output: O,
	description: string,
) {
	const endpoint: CorsairEndpoint<
		MittiContext,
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
				`Invalid Mitti ${id} ${String(field ?? 'input')}: ${detail}`,
			);
		}
		const response = await send(ctx.key, method, path, parsed.data);
		const result = output.safeParse(response);
		if (!result.success) throw new Error(`Invalid Mitti ${id} response`);
		return result.data;
	};
	return { endpoint, input, output, description, riskLevel: 'read' as const };
}

const identifier = z.string().regex(/^[A-Za-z0-9_-]+$/);
const paging = z.strictObject({
	page_size: z.int().min(1).max(100).optional(),
	page_token: z.string().min(1).optional(),
	search: z.string().trim().min(1).optional(),
});
const assetType = z.object({
	id: z.string().min(1),
	name: z.string().nullish(),
	type: z.string().nullish(),
});
const asset = z.object({
	id: z.string().min(1),
	code: z.string().nullish(),
	state: z.string().nullish(),
	created_at: z.string().nullish(),
	modified_at: z.string().nullish(),
	inspected_at: z.string().nullish(),
	site: z.object({ id: z.string(), name: z.string().nullish() }).nullish(),
	type: z
		.object({
			name: z.string().nullish(),
			type_id: z.string().nullish(),
			type: z.string().nullish(),
		})
		.nullish(),
	statuses: z
		.array(
			z.object({
				status_option_id: z.string().nullish(),
				status_group_id: z.string().nullish(),
				status_group_name: z.string().nullish(),
				name: z.string().nullish(),
			}),
		)
		.nullish(),
});
const statusGroup = z.object({
	id: z.string().min(1),
	name: z.string().nullish(),
	types: z.array(assetType).nullish(),
	options: z
		.array(
			z.object({
				id: z.string(),
				name: z.string().nullish(),
				position: z.int().nullish(),
			}),
		)
		.nullish(),
});

const operations = {
	'assets.list': operation(
		'assets.list',
		'POST',
		'/assets/v1/assets/list',
		paging,
		z.object({ assets: z.array(asset), next_page_token: z.string().nullish() }),
		'Search the assets accessible to this account.',
	),
	'assets.get': operation(
		'assets.get',
		'GET',
		'/assets/v1/assets/{id}',
		z.strictObject({ id: identifier }),
		z.object({ asset, sourced_from_external_system: z.boolean().nullish() }),
		'Check asset details, status and inspection date by ID.',
	),
	'assets.byCode': operation(
		'assets.byCode',
		'GET',
		'/assets/v1/assets:GetAssetByCode',
		z.strictObject({ code: z.string().min(1) }),
		z.object({ asset }),
		'Look up a single asset by its user-defined code.',
	),
	'types.list': operation(
		'types.list',
		'POST',
		'/assets/v1/types/list',
		paging,
		z.object({
			type_list: z.array(assetType),
			next_page_token: z.string().nullish(),
		}),
		'List asset types matching a search term.',
	),
	'types.get': operation(
		'types.get',
		'GET',
		'/assets/v1/types/{id}',
		z.strictObject({ id: identifier }),
		z.object({ type: assetType }),
		'Read an asset type by its system ID.',
	),
	'fields.list': operation(
		'fields.list',
		'POST',
		'/assets/v1/fields/list',
		z.strictObject({ search: z.string().trim().min(1).optional() }),
		z.object({
			result: z.array(
				z.object({
					id: z.string(),
					name: z.string().nullish(),
					field_type: z.string().nullish(),
					value_type: z.string().nullish(),
				}),
			),
		}),
		'Find the asset field definitions available to this organization.',
	),
	'statusGroups.list': operation(
		'statusGroups.list',
		'POST',
		'/assets/v1/status-groups/list',
		z.strictObject({}),
		z.object({ status_groups: z.array(statusGroup) }),
		'List status options and associated asset types.',
	),
	'statusGroups.get': operation(
		'statusGroups.get',
		'GET',
		'/assets/v1/status-groups/{id}',
		z.strictObject({ id: identifier }),
		z.object({ status_group: statusGroup }),
		'Read the allowed options for a status group.',
	),
};
export const mittiEndpoints = {
	assets: {
		list: operations['assets.list'].endpoint,
		get: operations['assets.get'].endpoint,
		byCode: operations['assets.byCode'].endpoint,
	},
	types: {
		list: operations['types.list'].endpoint,
		get: operations['types.get'].endpoint,
	},
	fields: { list: operations['fields.list'].endpoint },
	statusGroups: {
		list: operations['statusGroups.list'].endpoint,
		get: operations['statusGroups.get'].endpoint,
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
export const mittiEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
// The same one-to-one projection preserves the risk and description for each ID.
export const mittiEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const mittiEndpointInputSchemas = project('input');
export const mittiEndpointOutputSchemas = project('output');
