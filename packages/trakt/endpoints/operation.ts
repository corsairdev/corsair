import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { Request } from '../client';
import { request } from '../client';
import type { TraktContext } from '../index';
import { inputError } from './input-error';
import * as r from './resources';

type Risk = 'read' | 'write' | 'destructive';
type Route<I extends z.ZodType, O extends z.ZodType> = {
	input: I;
	output: r.Page<O>;
	description: string;
	riskLevel: Risk;
	endpoint: CorsairEndpoint<TraktContext, z.input<I>, z.output<r.Page<O>>>;
};

export function operation<I extends z.ZodType, O extends z.ZodType>(
	input: I,
	schema: O,
	description: string,
	route: (input: z.output<I>) => Request,
	riskLevel: Risk = 'read',
): Route<I, O> {
	const output = r.page(schema);
	const endpoint: Route<I, O>['endpoint'] = async (ctx, args) => {
		const parsed = input.safeParse(args);
		if (!parsed.success) throw inputError('Trakt', input, parsed.error);
		const options = route(parsed.data);
		const response = await request(ctx.key, options);
		const result = output.safeParse(response);
		if (!result.success)
			throw new Error(
				'Invalid Trakt response. Verify the result before retrying a change.',
			);
		return result.data;
	};
	return { input, output, description, riskLevel, endpoint };
}

export function segment(value: string | number) {
	return encodeURIComponent(String(value));
}

export const text = z.string().trim().min(1);
export const id = z.union([
	z.string().regex(/^[A-Za-z0-9_-]+$/),
	z.int().positive(),
]);
export const nonnegative = z.int().nonnegative(),
	positive = z.int().positive(),
	score = positive.max(10),
	flag = z.boolean().optional(),
	time = z.iso.datetime({ offset: true });
export const extended = z.enum(['full', 'min', 'full,images', 'images']);
export const sorting = {
	sort_by: z.enum([
		'rank',
		'added',
		'title',
		'released',
		'runtime',
		'popularity',
		'percentage',
		'votes',
		'my_rating',
	]),
	sort_how: z.enum(['asc', 'desc']),
};
export const ids = z
	.strictObject({
		trakt: positive.optional(),
		imdb: z
			.string()
			.regex(/^tt[0-9]+$/)
			.optional(),
		tmdb: positive.optional(),
		tvdb: positive.optional(),
	})
	.refine((data) => Object.values(data).some(Boolean));
export const paging = {
	page: positive.optional(),
	limit: positive.max(100).optional(),
	extended: extended.optional(),
};
export const item = z.strictObject({ ids });
