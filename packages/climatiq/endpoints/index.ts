import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import { send } from '../client';
import type { ClimatiqContext } from '../index';

function operation<
	// Only the schema supplied by the individual operation knows the field types.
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
		ClimatiqContext,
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
				`Invalid Climatiq ${id} ${String(field ?? 'input')}: ${detail}`,
			);
		}
		const response = await send(ctx.key, method, path, parsed.data);
		const result = output.safeParse(response);
		if (!result.success) throw new Error(`Invalid Climatiq ${id} response`);
		return result.data;
	};
	return { endpoint, input, output, description, riskLevel: 'read' as const };
}

const text = z.string().trim().min(1);
const data_version = z.string().regex(/^\^?\d+(?:\.\d+)?$/);
const filter = {
	region: text.optional(),
	source: text.optional(),
	year: z.int().optional(),
	source_lca_activity: text.optional(),
};
const search = z.strictObject({
	data_version,
	...filter,
	query: text.optional(),
	activity_id: text.optional(),
	id: z.uuid().optional(),
	category: text.optional(),
	sector: text.optional(),
	unit_type: text.optional(),
	page: z.int().positive().optional(),
	results_per_page: z.int().min(1).max(500).optional(),
});
const factor = z.looseObject({
	id: text,
	activity_id: text,
	name: text,
	year: z.int().nullish(),
	region: text.nullish(),
	source: text.nullish(),
	unit_type: text.nullish(),
});
const page = z.looseObject({
	current_page: z.int().positive(),
	last_page: z.int().nonnegative(),
	total_results: z.int().nonnegative(),
	results: z.array(factor),
});
const money = z.strictObject({
	money: z.number(),
	money_unit: z.string().regex(/^[a-z]{3}$/),
});
const weight = {
	weight: z.number(),
	weight_unit: z.enum(['g', 'kg', 't', 'ton', 'lb']),
};
const distance = {
	distance: z.number(),
	distance_unit: z.enum(['m', 'km', 'ft', 'mi', 'nmi']),
};
const parameters = z.union([
	money,
	z.strictObject(weight),
	z.strictObject(distance),
	z.strictObject({ ...weight, ...distance }),
	z.strictObject({ number: z.number() }),
	z.strictObject({
		energy: z.number(),
		energy_unit: z.enum([
			'Wh',
			'kWh',
			'MWh',
			'GWh',
			'MJ',
			'GJ',
			'TJ',
			'BTU',
			'MMBTU',
			'therm',
		]),
	}),
	z.strictObject({
		volume: z.number(),
		volume_unit: z.enum(['ml', 'l', 'm3', 'cubic_foot', 'gallon_us', 'bbl']),
	}),
	z.strictObject({
		area: z.number(),
		area_unit: z.enum(['m2', 'km2', 'ft2', 'ha']),
	}),
]);
const selector = z.union([
	z.strictObject({ id: z.uuid() }),
	z.strictObject({
		activity_id: text,
		data_version,
		...filter,
		year_fallback: z.boolean().optional(),
	}),
]);
const estimate = z
	.strictObject({
		emission_factor: selector,
		parameters,
		apply_inflation_adjustment: z.int().optional(),
	})
	.refine(
		(x) =>
			x.apply_inflation_adjustment === undefined || 'money' in x.parameters,
		'Inflation applies to monetary estimates only',
	);
const result = z.looseObject({
	co2e: z.number(),
	co2e_unit: text,
	emission_factor: z.looseObject({
		name: text,
		activity_id: text,
		id: text.optional(),
	}),
});

const operations = {
	'versions.get': operation(
		'versions.get',
		'GET',
		'/data/v1/data-versions',
		z.strictObject({}),
		z.object({ latest_release: text }),
		'Read the latest data release identifier.',
	),
	'units.list': operation(
		'units.list',
		'GET',
		'/data/v1/unit-types',
		z.strictObject({}),
		z.object({
			unit_types: z.array(
				z.object({
					unit_type: text,
					units: z.record(z.string(), z.array(text)),
				}),
			),
		}),
		'List the parameter names and units accepted by each unit type.',
	),
	'factors.search': operation(
		'factors.search',
		'GET',
		'/data/v1/search',
		search,
		page,
		'Search a data release for emission factors. Advance page through last_page.',
	),
	'emissions.estimate': operation(
		'emissions.estimate',
		'POST',
		'/data/v1/estimate',
		estimate,
		result,
		'Calculate one estimate for weight, distance, freight, money, count, volume, area or energy.',
	),
};
export const climatiqEndpoints = {
	versions: { get: operations['versions.get'].endpoint },
	units: { list: operations['units.list'].endpoint },
	factors: { search: operations['factors.search'].endpoint },
	emissions: { estimate: operations['emissions.estimate'].endpoint },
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
export const climatiqEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
export const climatiqEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const climatiqEndpointInputSchemas = project('input');
export const climatiqEndpointOutputSchemas = project('output');
