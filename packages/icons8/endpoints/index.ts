import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { RequestArgs } from '../client';
import { send } from '../client';
import type { Icons8Context } from '../index';

function operation<I extends z.ZodType<RequestArgs>, O extends z.ZodType>(
	id: string,
	method: 'GET',
	path: string,
	input: I,
	output: O,
	description: string,
) {
	const endpoint: CorsairEndpoint<
		Icons8Context,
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
				`Invalid Icons8 ${id} ${String(field ?? 'input')}: ${detail}`,
			);
		}
		const response = await send(ctx.key, method, path, parsed.data);
		const result = output.safeParse(response);
		if (!result.success) throw new Error(`Invalid Icons8 ${id} response`);
		return result.data;
	};
	return { endpoint, input, output, description, riskLevel: 'read' as const };
}

const text = z.string().trim().min(1);
const language = z
	.string()
	.regex(/^[a-z]{2}-[A-Z]{2}$/)
	.optional();
const page = {
	limit: z.int().positive().optional(),
	page: z.int().positive().optional(),
	offset: z.int().nonnegative().optional(),
};
const paging = {
	total: z.number().optional(),
	limit: z.number().optional(),
	page: z.number().optional(),
	pages: z.number().optional(),
	offset: z.number().optional(),
	success: z.literal(true),
};
const icon = z.object({
	id: text,
	name: text,
	commonName: z.string().nullish(),
	category: z.string().nullish(),
	subcategory: z.string().nullish(),
	platform: z.string().nullish(),
	isFree: z.boolean().nullish(),
	isAnimated: z.boolean().nullish(),
});
const meta = icon.extend({
	description: z.string().nullish(),
	tags: z.array(z.string()).nullish(),
	platformName: z.string().nullish(),
	commonId: z.string().nullish(),
	categoryName: z.string().nullish(),
	subcategoryName: z.string().nullish(),
	publishedAt: z.number().nullish(),
	needBackground: z.boolean().nullish(),
	suggestedBackgroundColor: z.string().nullish(),
});
const category = z.object({
	apiCode: text,
	name: text,
	iconsCount: z.number().optional(),
	subcategories: z.array(z.object({ apiCode: text, name: text })).optional(),
});
const platform = z.object({
	apiCode: text,
	title: text,
	fullTitle: z.string().nullish(),
	iconsCount: z.number().optional(),
	size: z.number().nullish(),
	isColor: z.boolean().optional(),
});

const operations = {
	'catalog.platforms': operation(
		'catalog.platforms',
		'GET',
		'/publicApi/platforms',
		z.strictObject(page),
		z.object({ ...paging, docs: z.array(platform) }),
		'List available icon styles and their API codes.',
	),
	'catalog.categories': operation(
		'catalog.categories',
		'GET',
		'/publicApi/categories',
		z.strictObject({ ...page, language }),
		z.object({ ...paging, docs: z.array(category) }),
		'Browse localized icon categories and subcategories.',
	),
	'icons.list': operation(
		'icons.list',
		'GET',
		'/publicApi/icons',
		z.strictObject({
			...page,
			language,
			category: text.optional(),
			platform: text.optional(),
			isAnimated: z.boolean().optional(),
			allowExplicitContent: z.boolean().optional(),
		}),
		z.object({ ...paging, docs: z.array(meta) }),
		'Browse a page of icons by category and platform.',
	),
	'icons.metadata': operation(
		'icons.metadata',
		'GET',
		'/publicApi/icons/iconMeta',
		z.strictObject({ id: text, language }),
		z.object({ success: z.literal(true), icon: meta }),
		'Look up a localized icon by ID without downloading artwork.',
	),
	'icons.search': operation(
		'icons.search',
		'GET',
		'/api/iconsets/v5/search',
		z.strictObject({
			term: text.max(50),
			amount: z.int().positive().optional(),
			offset: z.int().nonnegative().optional(),
			platform: text.optional(),
			category: text.optional(),
			language: text.optional(),
			authorApiCode: text.optional(),
			isAnimated: z.boolean().optional(),
			isColor: z.boolean().optional(),
			isFree: z.boolean().optional(),
			spellcheck: z.boolean().optional(),
			suggest: z.boolean().optional(),
		}),
		z.object({
			success: z.literal(true),
			icons: z.array(
				icon.extend({
					authorApiCode: z.string().nullish(),
					isColor: z.boolean().nullish(),
					isExplicit: z.boolean().nullish(),
				}),
			),
			parameters: z
				.object({
					amount: z.number().optional(),
					countAll: z.number().optional(),
					offset: z.number().optional(),
				})
				.optional(),
			suggestion: z.string().nullish(),
		}),
		'Search by term with comma-separated platform and category codes.',
	),
};
export const icons8Endpoints = {
	catalog: {
		platforms: operations['catalog.platforms'].endpoint,
		categories: operations['catalog.categories'].endpoint,
	},
	icons: {
		list: operations['icons.list'].endpoint,
		metadata: operations['icons.metadata'].endpoint,
		search: operations['icons.search'].endpoint,
	},
};
type Operations = typeof operations;
type OperationId = keyof Operations;
function project<K extends keyof Operations[OperationId]>(field: K) {
	// fromEntries loses literal keys. Every operation contributes its own field once.
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, op[field]]),
	) as {
		[Id in OperationId]: Operations[Id][K];
	};
}
// fromEntries cannot tie each ID to its schema pair. Both come from the same entry.
export const icons8EndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
// Keep each ID's exact risk level. fromEntries widens the values across operations.
export const icons8EndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const icons8EndpointInputSchemas = project('input');
export const icons8EndpointOutputSchemas = project('output');
