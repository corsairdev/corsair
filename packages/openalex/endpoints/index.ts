import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import { send } from '../client';
import type { OpenAlexContext } from '../index';

/** The fields to ask for, always with the id, which the output schemas need. */
const withId = (fields: string) =>
	[...new Set(['id', ...fields.split(',').map((f) => f.trim())])].join(',');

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
		OpenAlexContext,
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
				`Invalid OpenAlex ${id} ${String(field ?? 'input')}: ${detail}`,
			);
		}
		const { select: fields, ...args } = parsed.data;
		const response = await send(
			ctx.key,
			method,
			path,
			typeof fields === 'string' ? { ...args, select: withId(fields) } : args,
		);
		const result = output.safeParse(response);
		if (!result.success) throw new Error(`Invalid OpenAlex ${id} response`);
		return result.data;
	};
	return { endpoint, input, output, description, riskLevel: 'read' as const };
}

// A whole work is about 20 KB.
const select = z
	.string()
	.regex(/^\s*[a-z_]+(\s*,\s*[a-z_]+)*\s*$/, 'use field names with commas')
	.describe(
		'Fields to return, such as title,publication_year,cited_by_count,doi. Without it a record comes whole, about 20 KB for a work.',
	)
	.optional();
const listInput = z
	.strictObject({
		search: z.string().trim().min(1).optional(),
		filter: z.string().trim().min(1).optional(),
		sort: z.string().trim().min(1).optional(),
		page: z.int().positive().optional(),
		per_page: z.int().min(1).max(100).optional(),
		cursor: z.string().min(1).optional(),
		select,
	})
	.refine(
		(x) => !x.page || (!x.cursor && x.page * (x.per_page ?? 25) <= 10000),
		'Use cursor instead of page for deep paging',
	);
const entity = z.looseObject({
	id: z.string().min(1),
	display_name: z.string().nullish(),
	cited_by_count: z.int().nullish(),
	works_count: z.int().nullish(),
});
const work = entity.extend({
	title: z.string().nullish(),
	doi: z.string().nullish(),
	publication_year: z.int().nullish(),
	referenced_works: z.array(z.string()).nullish(),
	authorships: z
		.array(
			z.looseObject({
				author: z.looseObject({
					id: z.string().nullish(),
					display_name: z.string().nullish(),
				}),
			}),
		)
		.nullish(),
});
function page<T extends z.ZodType>(record: T) {
	return z.object({
		meta: z.looseObject({
			count: z.int().nonnegative(),
			next_cursor: z.string().nullish(),
			page: z.int().nullish(),
			per_page: z.int().optional(),
		}),
		results: z.array(record),
	});
}

const operations = {
	'works.get': operation(
		'works.get',
		'GET',
		'/works/{id}',
		z.strictObject({ id: z.string().regex(/^W[0-9]+$/), select }),
		work,
		'Retrieve one record by its short OpenAlex ID.',
	),
	'works.list': operation(
		'works.list',
		'GET',
		'/works',
		listInput,
		page(work),
		'Search works with filters and sorting. Pass select to get only the fields you need. Use page or cursor for pagination.',
	),
	'authors.get': operation(
		'authors.get',
		'GET',
		'/authors/{id}',
		z.strictObject({ id: z.string().regex(/^A[0-9]+$/), select }),
		entity,
		'Retrieve one record by its short OpenAlex ID.',
	),
	'authors.list': operation(
		'authors.list',
		'GET',
		'/authors',
		listInput,
		page(entity),
		'Search authors with filters and sorting. Use page or cursor for pagination.',
	),
	'institutions.get': operation(
		'institutions.get',
		'GET',
		'/institutions/{id}',
		z.strictObject({ id: z.string().regex(/^I[0-9]+$/), select }),
		entity,
		'Retrieve one record by its short OpenAlex ID.',
	),
	'institutions.list': operation(
		'institutions.list',
		'GET',
		'/institutions',
		listInput,
		page(entity),
		'Search institutions with filters and sorting. Use page or cursor for pagination.',
	),
	'sources.get': operation(
		'sources.get',
		'GET',
		'/sources/{id}',
		z.strictObject({ id: z.string().regex(/^S[0-9]+$/), select }),
		entity,
		'Retrieve one record by its short OpenAlex ID.',
	),
	'sources.list': operation(
		'sources.list',
		'GET',
		'/sources',
		listInput,
		page(entity),
		'Search sources with filters and sorting. Use page or cursor for pagination.',
	),
	'topics.get': operation(
		'topics.get',
		'GET',
		'/topics/{id}',
		z.strictObject({ id: z.string().regex(/^T[0-9]+$/), select }),
		entity,
		'Retrieve one record by its short OpenAlex ID.',
	),
	'topics.list': operation(
		'topics.list',
		'GET',
		'/topics',
		listInput,
		page(entity),
		'Search topics with filters and sorting. Use page or cursor for pagination.',
	),
	'funders.get': operation(
		'funders.get',
		'GET',
		'/funders/{id}',
		z.strictObject({ id: z.string().regex(/^F[0-9]+$/), select }),
		entity,
		'Retrieve one record by its short OpenAlex ID.',
	),
	'funders.list': operation(
		'funders.list',
		'GET',
		'/funders',
		listInput,
		page(entity),
		'Search funders with filters and sorting. Use page or cursor for pagination.',
	),
	'publishers.get': operation(
		'publishers.get',
		'GET',
		'/publishers/{id}',
		z.strictObject({ id: z.string().regex(/^P[0-9]+$/), select }),
		entity,
		'Retrieve one record by its short OpenAlex ID.',
	),
	'publishers.list': operation(
		'publishers.list',
		'GET',
		'/publishers',
		listInput,
		page(entity),
		'Search publishers with filters and sorting. Use page or cursor for pagination.',
	),
	'awards.get': operation(
		'awards.get',
		'GET',
		'/awards/{id}',
		z.strictObject({ id: z.string().regex(/^G[0-9]+$/), select }),
		entity,
		'Retrieve one record by its short OpenAlex ID.',
	),
	'awards.list': operation(
		'awards.list',
		'GET',
		'/awards',
		listInput,
		page(entity),
		'Search awards with filters and sorting. Use page or cursor for pagination.',
	),
};
export const openalexEndpoints = {
	works: {
		get: operations['works.get'].endpoint,
		list: operations['works.list'].endpoint,
	},
	authors: {
		get: operations['authors.get'].endpoint,
		list: operations['authors.list'].endpoint,
	},
	institutions: {
		get: operations['institutions.get'].endpoint,
		list: operations['institutions.list'].endpoint,
	},
	sources: {
		get: operations['sources.get'].endpoint,
		list: operations['sources.list'].endpoint,
	},
	topics: {
		get: operations['topics.get'].endpoint,
		list: operations['topics.list'].endpoint,
	},
	funders: {
		get: operations['funders.get'].endpoint,
		list: operations['funders.list'].endpoint,
	},
	publishers: {
		get: operations['publishers.get'].endpoint,
		list: operations['publishers.list'].endpoint,
	},
	awards: {
		get: operations['awards.get'].endpoint,
		list: operations['awards.list'].endpoint,
	},
};
type Operations = typeof operations;
type OperationId = keyof Operations;
function project<K extends keyof Operations[OperationId]>(field: K) {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, op[field]]),
	) as {
		[Id in OperationId]: Operations[Id][K];
	};
}
export const openalexEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
export const openalexEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const openalexEndpointInputSchemas = project('input');
export const openalexEndpointOutputSchemas = project('output');
