import type { PlanyoContext } from '..';
import { planyoCall, planyoKey } from '../client';

function record(value: unknown): Record<string, unknown> {
	return value && typeof value === 'object'
		? (value as Record<string, unknown>)
		: {};
}

function text(value: unknown, max: number): string {
	if (typeof value === 'number' && Number.isFinite(value))
		return String(value).slice(0, max);
	return typeof value === 'string' ? value.trim().slice(0, max) : '';
}

function flag(value: unknown): boolean {
	return value === true || value === 1 || value === '1' || value === 'true';
}

function amount(value: unknown): number {
	const number = typeof value === 'number' ? value : Number(value);
	return Number.isFinite(number) ? number : 0;
}

function rows(body: unknown, key: string): Record<string, unknown>[] {
	const root = record(body);
	const list = Array.isArray(root[key]) ? root[key] : [];
	return list
		.flatMap((item) => {
			const row = record(item);
			return Object.keys(row).length ? [row] : [];
		})
		.slice(0, 20);
}

async function run(
	ctx: PlanyoContext,
	query: Record<string, string>,
): Promise<unknown> {
	return planyoCall({ key: planyoKey(ctx.key), query });
}

export const planyoEndpointsNested = {
	reservations: {
		create: async (
			input: {
				resource_id: number;
				start_time: string;
				end_time: string;
				quantity: number;
			},
			ctx: PlanyoContext,
		) => {
			const row = record(
				await run(ctx, {
					method: 'make_reservation',
					resource_id: String(input.resource_id),
					start_time: input.start_time,
					end_time: input.end_time,
					quantity: String(input.quantity),
				}),
			);
			return { id: text(row.reservation_id, 40), status: text(row.status, 40) };
		},
	},
	users: {
		create: async (
			input: { email: string; first_name: string },
			ctx: PlanyoContext,
		) => {
			const row = record(
				await run(ctx, {
					method: 'add_user',
					email: input.email,
					first_name: input.first_name,
				}),
			);
			return { id: text(row.user_id, 40), is_new: flag(row.is_new) };
		},
	},
	addons: {
		list: async (_input: Record<string, never>, ctx: PlanyoContext) => ({
			addons: rows(
				await run(ctx, { method: 'list_additional_products' }),
				'products',
			).map((row) => ({ id: text(row.id, 40), name: text(row.name, 200) })),
		}),
	},
	coupons: {
		list: async (_input: Record<string, never>, ctx: PlanyoContext) => ({
			coupons: rows(await run(ctx, { method: 'list_coupons' }), 'results')
				.filter((row) => text(row.id, 40))
				.map((row) => ({ id: text(row.id, 40), type: text(row.type, 8) })),
		}),
	},
	availability: {
		get: async (
			input: {
				resource_id: number;
				start_time: string;
				end_time: string;
				quantity: number;
			},
			ctx: PlanyoContext,
		) => {
			const row = record(
				await run(ctx, {
					method: 'is_resource_available',
					resource_id: String(input.resource_id),
					start_time: input.start_time,
					end_time: input.end_time,
					quantity: String(input.quantity),
				}),
			);
			return {
				is_available: flag(row.is_available),
				quantity_available: amount(row.quantity_available),
			};
		},
	},
	blackouts: {
		list: async (
			input: {
				resource_id: number;
				start_time: string;
				end_time: string;
				page?: number;
			},
			ctx: PlanyoContext,
		) => ({
			blackouts: rows(
				await run(ctx, {
					method: 'list_vacations',
					resource_id: String(input.resource_id),
					start_time: input.start_time,
					end_time: input.end_time,
					type: 'all',
					page: String(input.page ?? 0),
				}),
				'results',
			)
				.filter((row) => text(row.vacation_id, 40))
				.map((row) => ({
					id: text(row.vacation_id, 40),
					start_time: text(row.start_time, 40),
					end_time: text(row.end_time, 40),
					resource_id: text(row.resource_id, 40),
				})),
		}),
	},
	reviews: {
		list: async (
			input: { resource_id: number; limit?: number },
			ctx: PlanyoContext,
		) => ({
			reviews: rows(
				await run(ctx, {
					method: 'list_reviews',
					resource_id: String(input.resource_id),
					limit: String(input.limit ?? 10),
				}),
				'results',
			).map((row) => ({
				rating: amount(row.rating),
				date: text(row.date, 40),
				resource_id: text(row.resource_id, 40),
			})),
		}),
	},
};
