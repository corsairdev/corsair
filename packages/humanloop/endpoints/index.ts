import type { HumanloopContext } from '..';
import { humanloopCall, humanloopKey } from '../client';

function record(value: unknown): Record<string, unknown> {
	return value && typeof value === 'object'
		? (value as Record<string, unknown>)
		: {};
}

function text(value: unknown, max: number): string {
	return typeof value === 'string' ? value.trim().slice(0, max) : '';
}

function rows(body: unknown): Record<string, unknown>[] {
	const root = record(body);
	const list = Array.isArray(body)
		? body
		: Array.isArray(root.records)
			? root.records
			: Array.isArray(root.data)
				? root.data
				: [];
	return list
		.flatMap((item) => {
			const row = record(item);
			return text(row.id, 80) ? [row] : [];
		})
		.slice(0, 20);
}

async function run(
	ctx: HumanloopContext,
	method: 'GET' | 'POST' | 'DELETE',
	url: string,
	extra?: { query?: Record<string, string>; body?: Record<string, unknown> },
): Promise<unknown> {
	return humanloopCall({
		key: humanloopKey(ctx.key),
		method,
		url,
		...(extra?.query ? { query: extra.query } : {}),
		...(extra?.body ? { body: extra.body } : {}),
	});
}

export const humanloopEndpointsNested = {
	projects: {
		create: async (input: { name: string }, ctx: HumanloopContext) => {
			const row = record(
				await run(ctx, 'POST', '/projects', { body: { name: input.name } }),
			);
			return { id: text(row.id, 80), name: text(row.name, 120) };
		},
		delete: async (input: { id: string }, ctx: HumanloopContext) => {
			await run(ctx, 'DELETE', `/projects/${input.id}`);
			return { ok: true as const };
		},
	},
	experiments: {
		list: async (input: { project_id: string }, ctx: HumanloopContext) => ({
			experiments: rows(
				await run(ctx, 'GET', `/projects/${input.project_id}/experiments`),
			).map((row) => ({
				id: text(row.id, 80),
				name: text(row.name, 120),
			})),
		}),
	},
	sessions: {
		list: async (
			input: { project_id: string; page?: number; size?: number },
			ctx: HumanloopContext,
		) => ({
			sessions: rows(
				await run(ctx, 'GET', '/sessions', {
					query: {
						project_id: input.project_id,
						page: String(input.page ?? 1),
						size: String(input.size ?? 10),
					},
				}),
			).map((row) => ({ id: text(row.id, 80) })),
		}),
	},
};
