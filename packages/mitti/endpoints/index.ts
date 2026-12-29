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
		const response = await send(
			ctx.key,
			method,
			path,
			parsed.data,
			method === 'POST' ? parsed.data : undefined,
		);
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

function mutation<
	// Each operation supplies its own Zod schema, so field types vary by operation.
	I extends z.ZodType<Record<string, unknown>>,
	O extends z.ZodType,
>(
	id: string,
	method: 'POST' | 'PUT' | 'PATCH' | 'DELETE',
	path: string,
	input: I,
	output: O,
	riskLevel: 'write' | 'destructive',
	description: string,
	encode?: (args: z.output<I>) => object,
) {
	const endpoint: CorsairEndpoint<
		MittiContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, raw) => {
		const result = input.safeParse(raw);
		if (!result.success) throw new Error('Invalid Mitti ' + id + ' input');
		const params: Record<string, string> = {};
		// Keep the schema-validated values intact while separating path parameters from the body.
		const fields: Record<string, unknown> = {};
		for (const [field, value] of Object.entries(result.data)) {
			if (path.includes('{' + field + '}')) {
				const part = String(value);
				if (!part || part === '.' || part === '..')
					throw new Error('Invalid Mitti ' + id + ' path');
				params[field] = part;
			} else if (value !== undefined) fields[field] = value;
		}
		const payload = encode
			? encode(result.data)
			: Object.keys(fields).length
				? fields
				: undefined;
		const response = await send(ctx.key, method, path, params, payload);
		const parsed = output.safeParse(response);
		if (!parsed.success) throw new Error('Invalid Mitti ' + id + ' response');
		return parsed.data;
	};
	return { endpoint, input, output, riskLevel, description };
}

const moneyValue = z
	.strictObject({
		currency_code: z.string().regex(/^[A-Z]{3}$/),
		units: z
			.string()
			.regex(/^-?(?:0|[1-9]\d{0,18})$/)
			.refine((v) => {
				if (!/^-?\d{1,19}$/.test(v)) return false;
				const amount = BigInt(v);
				return (
					amount >= BigInt('-9223372036854775808') &&
					amount <= BigInt('9223372036854775807')
				);
			}, 'Use a signed 64-bit integer string.'),
		nanos: z.int().min(-999999999).max(999999999),
	})
	.refine(
		(v) => Number(v.units) * v.nanos >= 0,
		'Whole and fractional amounts must have the same sign.',
	);
const assetValues = z
	.array(
		z.union([
			z.strictObject({ field_id: identifier, string_value: z.string() }),
			z.strictObject({
				field_id: identifier,
				timestamp_value: z.iso.datetime({ offset: true }),
			}),
			z.strictObject({ field_id: identifier, money_value: moneyValue }),
		]),
	)
	.nonempty()
	.refine(
		(values) =>
			new Set(values.map((item) => item.field_id)).size === values.length,
		'Provide each field ID only once.',
	);
const assetKey = z.strictObject({ id: identifier });
const assetChange = z.object({ id: identifier });

const operations = {
	'assets.create': mutation(
		'assets.create',
		'POST',
		'/assets/v1/assets',
		z.strictObject({
			code: z.string().trim().min(1),
			type_id: identifier,
			site: identifier.optional(),
			fields: assetValues.optional(),
			status_option_ids: z.array(identifier).length(1).optional(),
			parent_id: identifier.optional(),
		}),
		assetChange,
		'write',
		'Create an asset with a unique code and assign at most one initial status.',
	),
	'assets.updateFields': mutation(
		'assets.updateFields',
		'PATCH',
		'/assets/v1/assets/{asset_id}/fields',
		z.strictObject({ asset_id: identifier, fields: assetValues }),
		z.object({ asset }),
		'write',
		'Change selected text, timestamp or monetary fields without clearing unrelated fields.',
	),
	'assets.archive': mutation(
		'assets.archive',
		'PATCH',
		'/assets/v1/assets/{id}/archive',
		assetKey,
		assetChange.extend({ operation_id: z.string().nullish() }),
		'write',
		'Archive an asset while preserving its data. A hierarchy change can return an asynchronous operation ID.',
		() => ({}),
	),
	'assets.restore': mutation(
		'assets.restore',
		'DELETE',
		'/assets/v1/assets/{id}/archive',
		assetKey,
		assetChange,
		'write',
		'Restore an archived asset for use in inspections.',
	),
	'assets.delete': mutation(
		'assets.delete',
		'DELETE',
		'/assets/v1/assets/{id}',
		assetKey,
		assetChange,
		'destructive',
		'Permanently delete an asset and its associated data.',
	),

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
		create: operations['assets.create'].endpoint,
		updateFields: operations['assets.updateFields'].endpoint,
		archive: operations['assets.archive'].endpoint,
		restore: operations['assets.restore'].endpoint,
		delete: operations['assets.delete'].endpoint,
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
