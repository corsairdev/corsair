import { z } from 'zod';
import type { PlanyoContext } from '..';
import { planyoCall } from '../client';
import {
	EndpointInputSchemas as inputs,
	EndpointOutputSchemas as outputs,
} from './types';

const id = z
	.union([z.number().int().positive(), z.string().regex(/^[1-9]\d*$/)])
	.transform(String);
const numeric = z
	.union([z.number().int(), z.string().regex(/^-?\d+$/)])
	.transform(Number)
	.pipe(z.number().int());
const flag = z
	.union([z.boolean(), z.literal([1, 0, '1', '0', 'true', 'false'])])
	.transform((v) => v === true || v === 1 || v === '1' || v === 'true');
const timestamp = z.string().min(1);
const status = z
	.union([z.number().int(), z.string().trim().min(1)])
	.transform(String);

function endpoint<I extends object, O>(
	input: z.ZodType<I>,
	method: string,
	response: z.ZodType<O>,
	output: z.ZodType<O>,
) {
	return async (ctx: PlanyoContext, args: I): Promise<O> => {
		const parsed = input.safeParse(args);
		if (!parsed.success) throw new Error(`Invalid Planyo input for ${method}`);
		const query: Record<string, string> = { method };
		for (const [key, value] of Object.entries(parsed.data)) {
			if (value !== undefined) query[key] = String(value);
		}
		if (method === 'list_vacations') query.type = 'all';
		if (method === 'list_reviews') query.limit ??= '10';
		const data = await planyoCall({ key: ctx.key, query });
		const result = response.safeParse(data);
		if (result.success) {
			const projected = output.safeParse(result.data);
			if (projected.success) return projected.data;
		}
		throw new Error(`Invalid Planyo response for ${method}`);
	};
}

export const planyoEndpointsNested = {
	reservations: {
		create: endpoint(
			inputs['reservations.create'],
			'make_reservation',
			z
				.object({ reservation_id: id, status })
				.transform(({ reservation_id, status }) => ({
					id: reservation_id,
					status,
				})),
			outputs['reservations.create'],
		),
	},
	users: {
		create: endpoint(
			inputs['users.create'],
			'add_user',
			z
				.object({ user_id: id, is_new: flag })
				.transform(({ user_id, is_new }) => ({ id: user_id, is_new })),
			outputs['users.create'],
		),
	},
	addons: {
		list: endpoint(
			inputs['addons.list'],
			'list_additional_products',
			z
				.object({ products: z.array(z.object({ id, name: z.string() })) })
				.transform(({ products }) => ({ addons: products })),
			outputs['addons.list'],
		),
	},
	coupons: {
		list: endpoint(
			inputs['coupons.list'],
			'list_coupons',
			z
				.object({
					results: z.array(
						z.object({
							id,
							type: numeric.pipe(z.number().positive()).transform(String),
						}),
					),
				})
				.transform(({ results }) => ({ coupons: results })),
			outputs['coupons.list'],
		),
	},
	availability: {
		get: endpoint(
			inputs['availability.get'],
			'is_resource_available',
			z.object({
				is_available: flag,
				quantity_available: numeric.pipe(z.number().nonnegative()),
			}),
			outputs['availability.get'],
		),
	},
	blackouts: {
		list: endpoint(
			inputs['blackouts.list'],
			'list_vacations',
			z
				.object({
					results: z.array(
						z
							.object({
								vacation_id: id,
								start_time: timestamp,
								end_time: timestamp,
								resource_id: id.nullable(),
							})
							.transform(({ vacation_id, ...row }) => ({
								id: vacation_id,
								...row,
							})),
					),
				})
				.transform(({ results }) => ({ blackouts: results })),
			outputs['blackouts.list'],
		),
	},
	reviews: {
		list: endpoint(
			inputs['reviews.list'],
			'list_reviews',
			z
				.object({
					results: z.array(
						z.object({
							rating: numeric.pipe(z.number().min(1).max(5)),
							date: timestamp,
							resource_id: id,
						}),
					),
				})
				.transform(({ results }) => ({ reviews: results })),
			outputs['reviews.list'],
		),
	},
};
