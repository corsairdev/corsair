import type { AdrapidContext } from '..';
import { adrapidCall, adrapidKey } from '../client';

function record(value: unknown): Record<string, unknown> {
	return value && typeof value === 'object'
		? (value as Record<string, unknown>)
		: {};
}

function text(value: unknown, max: number): string {
	return typeof value === 'string' ? value.trim().slice(0, max) : '';
}

async function run(
	ctx: AdrapidContext,
	url: string,
	query?: Record<string, string>,
): Promise<unknown> {
	return adrapidCall({
		key: adrapidKey(ctx.key),
		method: 'GET',
		url,
		...(query ? { query } : {}),
	});
}

export const adrapidEndpointsNested = {
	system: {
		info: async (_input: Record<string, never>, ctx: AdrapidContext) => {
			const row = record(await run(ctx, '/'));
			return { version: text(row.version, 40) };
		},
		me: async (_input: Record<string, never>, ctx: AdrapidContext) => {
			const row = record(await run(ctx, '/me'));
			const user = record(row.user);
			return {
				id: text(user.id, 80),
				api_version: text(row.apiVersion, 40),
				backend_version: text(row.backendVersion, 40),
			};
		},
	},
	banners: {
		list: async (
			input: {
				limit?: number;
				offset?: number;
				search?: string;
				status?: string;
			},
			ctx: AdrapidContext,
		) => {
			const query: Record<string, string> = {};
			if (input.limit !== undefined) query.limit = String(input.limit);
			if (input.offset !== undefined) query.offset = String(input.offset);
			if (input.search?.trim()) query.search = input.search.trim().slice(0, 80);
			if (input.status && /^(exporting|ready|failed)$/.test(input.status))
				query.status = input.status;
			const row = record(await run(ctx, '/banners', query));
			const items = Array.isArray(row.rows) ? row.rows : [];
			return {
				banners: items
					.flatMap((item) => {
						const banner = record(item);
						const id = text(banner.id, 80);
						if (!id) return [];
						return [{ id, status: text(banner.status, 40) }];
					})
					.slice(0, 50),
			};
		},
	},
} as const;
