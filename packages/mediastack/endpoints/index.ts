import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import { send } from '../client';
import type { MediastackContext } from '../index';

function operation<
	// Constrain the parsed input to an object while preserving each schema’s own field types.
	I extends z.ZodType<Record<string, unknown>>,
	O extends z.ZodType,
>(
	id: string,
	method: 'GET',
	path: string,
	input: I,
	output: O,
	description: string,
) {
	const endpoint: CorsairEndpoint<
		MediastackContext,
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
				`Invalid Mediastack ${id} ${String(field ?? 'input')}: ${detail}`,
			);
		}
		const response = await send(ctx.key, method, path, parsed.data);
		const result = output.safeParse(response);
		if (!result.success) throw new Error(`Invalid Mediastack ${id} response`);
		return result.data;
	};
	return { endpoint, input, output, description, riskLevel: 'read' as const };
}

const text = z.string().trim().min(1);
const filters = {
	categories: text.optional(),
	countries: text.optional(),
	languages: text.optional(),
	limit: z.int().min(1).max(100).optional(),
	offset: z.int().nonnegative().optional(),
};
const namedPeriod = z.enum([
	'today',
	'thisweek',
	'thismonth',
	'last7days',
	'last30days',
	'last3months',
	'yeartodate',
]);
const date = text.refine(
	(value) => {
		if (namedPeriod.safeParse(value).success) return true;
		const parts = value.split(',');
		return (
			parts.length <= 2 &&
			parts.every((day) => z.iso.date().safeParse(day).success) &&
			(!parts[1] || parts[0]! <= parts[1])
		);
	},
	`Use YYYY-MM-DD, two ordered dates separated by a comma, or one of these periods: ${namedPeriod.options.join(', ')}`,
);
const news = z.strictObject({
	...filters,
	sources: text.optional(),
	keywords: text.optional(),
	date: date.optional(),
	sort: z.enum(['published_desc', 'published_asc', 'popularity']).optional(),
	only_with_image: z.boolean().optional(),
});
const pagination = z.object({
	limit: z.int().nonnegative(),
	offset: z.int().nonnegative(),
	count: z.int().nonnegative(),
	total: z.int().nonnegative(),
});
const attributes = {
	category: z.string().nullish(),
	country: z.string().nullish(),
	language: z.string().nullish(),
};
const article = z.object({
	...attributes,
	title: z.string(),
	url: z.string().min(1),
	published_at: z.string().min(1),
	description: z.string().nullish(),
	image: z.string().nullish(),
	author: z.string().nullish(),
	source: z.string().nullish(),
});
const source = z
	.object({
		...attributes,
		id: z.string().optional(),
		code: z.string().optional(),
		name: z.string(),
		url: z.string().nullish(),
	})
	.refine((item) => item.id || item.code);

const operations = {
	'news.list': operation(
		'news.list',
		'GET',
		'/v1/news',
		news,
		z.object({ pagination, data: z.array(article) }),
		'Find articles for a named period, a date or an inclusive date range.',
	),
	'sources.search': operation(
		'sources.search',
		'GET',
		'/v1/sources',
		z.strictObject({ ...filters, search: text }),
		z.object({ pagination, data: z.array(source) }),
		'Search news outlets by name and use a source identifier to filter articles.',
	),
};
export const mediastackEndpoints = {
	news: { list: operations['news.list'].endpoint },
	sources: { search: operations['sources.search'].endpoint },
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
export const mediastackEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
export const mediastackEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const mediastackEndpointInputSchemas = project('input');
export const mediastackEndpointOutputSchemas = project('output');
