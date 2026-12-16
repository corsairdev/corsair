import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { RequestArgs } from '../client';
import { send } from '../client';
import type { FoodDataCentralContext } from '../index';

function operation<I extends z.ZodType<RequestArgs>, O extends z.ZodType>(
	id: string,
	method: 'GET',
	path: string,
	input: I,
	output: O,
	description: string,
) {
	const endpoint: CorsairEndpoint<
		FoodDataCentralContext,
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
				`Invalid FoodDataCentral ${id} ${String(field ?? 'input')}: ${detail}`,
			);
		}
		const response = await send(ctx.key, method, path, parsed.data);
		const result = output.safeParse(response);
		if (!result.success)
			throw new Error(`Invalid FoodDataCentral ${id} response`);
		return result.data;
	};
	return { endpoint, input, output, description, riskLevel: 'read' as const };
}

const positive = z.int().positive();
const text = z.string().trim().min(1);
const code = z.union([z.string(), z.int()]);
const page = {
	pageNumber: positive.optional(),
	pageSize: positive.max(200).optional(),
	dataType: z
		.array(z.enum(['Branded', 'Foundation', 'Survey (FNDDS)', 'SR Legacy']))
		.min(1)
		.max(4)
		.optional(),
	sortBy: z
		.enum([
			'dataType.keyword',
			'lowercaseDescription.keyword',
			'fdcId',
			'publishedDate',
		])
		.optional(),
	sortOrder: z.enum(['asc', 'desc']).optional(),
};
const detail = {
	format: z.enum(['abridged', 'full']).optional(),
	nutrients: z.array(positive).min(1).max(25).optional(),
};
// Search, abridged lists and full details use different nutrient field names.
const nutrient = z.object({
	id: z.int().nullish(),
	name: z.string().nullish(),
	number: code.nullish(),
	unitName: z.string().nullish(),
	nutrientId: z.int().nullish(),
	nutrientName: z.string().nullish(),
	nutrientNumber: code.nullish(),
	value: z.number().nullish(),
	amount: z.number().nullish(),
	derivationCode: z.string().nullish(),
	nutrient: z
		.object({
			id: z.int().nullish(),
			name: z.string().nullish(),
			number: code.nullish(),
			unitName: z.string().nullish(),
		})
		.nullish(),
});
const food = z.object({
	fdcId: positive,
	description: z.string(),
	dataType: z.string().nullish(),
	foodCode: code.nullish(),
	ndbNumber: code.nullish(),
	publicationDate: z.string().nullish(),
	publishedDate: z.string().nullish(),
	scientificName: z.string().nullish(),
	brandOwner: z.string().nullish(),
	brandName: z.string().nullish(),
	gtinUpc: z.string().nullish(),
	ingredients: z.string().nullish(),
	servingSize: z.number().nullish(),
	servingSizeUnit: z.string().nullish(),
	householdServingFullText: z.string().nullish(),
	foodNutrients: z.array(nutrient).nullish(),
});
const searchPage = z.object({
	totalHits: z.int().nonnegative(),
	currentPage: z.int().nonnegative().nullish(),
	totalPages: z.int().nonnegative().nullish(),
	foods: z.array(food),
});

const operations = {
	'foods.search': operation(
		'foods.search',
		'GET',
		'/fdc/v1/foods/search',
		z.strictObject({ ...page, query: text, brandOwner: text.optional() }),
		searchPage,
		'Search for foods by keyword, data type or brand owner.',
	),
	'foods.list': operation(
		'foods.list',
		'GET',
		'/fdc/v1/foods/list',
		z.strictObject(page),
		z.array(food),
		'Browse a page of abridged food records.',
	),
	'foods.get': operation(
		'foods.get',
		'GET',
		'/fdc/v1/food/{fdcId}',
		z.strictObject({ ...detail, fdcId: positive }),
		food,
		'Read one food by FDC ID with optional nutrient filters.',
	),
	'foods.getMany': operation(
		'foods.getMany',
		'GET',
		'/fdc/v1/foods',
		z.strictObject({ ...detail, fdcIds: z.array(positive).min(1).max(20) }),
		z.array(food),
		'Compare up to 20 foods in a single lookup.',
	),
};
export const fooddatacentralEndpoints = {
	foods: {
		search: operations['foods.search'].endpoint,
		list: operations['foods.list'].endpoint,
		get: operations['foods.get'].endpoint,
		getMany: operations['foods.getMany'].endpoint,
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
export const fooddatacentralEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
// The same one-to-one projection preserves the risk and description for each ID.
export const fooddatacentralEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const fooddatacentralEndpointInputSchemas = project('input');
export const fooddatacentralEndpointOutputSchemas = project('output');
