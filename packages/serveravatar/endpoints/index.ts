import type { ServeravatarContext } from '..';
import { serveravatarCall, serveravatarKey } from '../client';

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

function listRows(body: unknown, key?: string): Record<string, unknown>[] {
	const root = record(body);
	const node = key ? root[key] : root;
	const boxed = record(node);
	const list = Array.isArray(node)
		? node
		: Array.isArray(boxed.data)
			? boxed.data
			: !key && Array.isArray(root.data)
				? root.data
				: [];
	return list
		.flatMap((item) => {
			const row = record(item);
			return Object.keys(row).length ? [row] : [];
		})
		.slice(0, 20);
}

function named(row: Record<string, unknown>) {
	return { id: text(row.id, 40), name: text(row.name, 200) };
}

function withId(rows: Record<string, unknown>[]) {
	return rows.filter((row) => text(row.id, 40));
}

async function run(
	ctx: ServeravatarContext,
	method: 'GET' | 'POST',
	url: string,
	extra?: { query?: Record<string, string>; body?: Record<string, unknown> },
): Promise<unknown> {
	return serveravatarCall({
		key: serveravatarKey(ctx.key),
		method,
		url,
		...(extra?.query ? { query: extra.query } : {}),
		...(extra?.body ? { body: extra.body } : {}),
	});
}

function pageQuery(page?: number): Record<string, string> {
	return { page: String(page ?? 1) };
}

function org(id: number): string {
	return `/organizations/${id}`;
}

export const serveravatarEndpointsNested = {
	backups: {
		destroy: async (
			input: { organization_id: number; ids: number[] },
			ctx: ServeravatarContext,
		) => {
			await run(ctx, 'POST', `${org(input.organization_id)}/backups/destroy`, {
				body: { ids: input.ids },
			});
			return { ok: true as const };
		},
		archived: async (
			input: { organization_id: number; type: string; page?: number },
			ctx: ServeravatarContext,
		) => ({
			backups: withId(
				listRows(
					await run(
						ctx,
						'GET',
						`${org(input.organization_id)}/backups/archive/${input.type}`,
						{ query: pageQuery(input.page) },
					),
				),
			).map((row) => ({ id: text(row.id, 40), status: text(row.status, 40) })),
		}),
		presets: async (
			input: { organization_id: number; server_id: number },
			ctx: ServeravatarContext,
		) => {
			const row = record(
				await run(
					ctx,
					'GET',
					`${org(input.organization_id)}/servers/${input.server_id}/backups/presets`,
				),
			);
			const strings = (value: unknown) =>
				(Array.isArray(value) ? value : [])
					.flatMap((item) =>
						typeof item === 'string' ? [item.slice(0, 40)] : [],
					)
					.slice(0, 20);
			return {
				schedules: strings(row.schedules),
				retention: strings(row.retentionPeriod),
			};
		},
		list: async (
			input: { organization_id: number; page?: number },
			ctx: ServeravatarContext,
		) => ({
			backups: withId(
				listRows(
					await run(ctx, 'GET', `${org(input.organization_id)}/backups`, {
						query: pageQuery(input.page),
					}),
				),
			).map((row) => ({ id: text(row.id, 40), status: text(row.status, 40) })),
		}),
		deletedServers: async (
			input: { organization_id: number },
			ctx: ServeravatarContext,
		) => ({
			servers: withId(
				listRows(
					await run(
						ctx,
						'GET',
						`${org(input.organization_id)}/backups/deleted-server`,
					),
					'servers',
				),
			).map(named),
		}),
	},
	organizations: {
		get: async (input: { organization_id: number }, ctx: ServeravatarContext) =>
			named(
				record(
					record(await run(ctx, 'GET', org(input.organization_id)))
						.organization,
				),
			),
		list: async (_input: Record<string, never>, ctx: ServeravatarContext) => ({
			organizations: withId(
				listRows(await run(ctx, 'GET', '/organizations'), 'organizations'),
			).map(named),
		}),
	},
	applications: {
		list: async (
			input: { organization_id: number; page?: number },
			ctx: ServeravatarContext,
		) => ({
			applications: withId(
				listRows(
					await run(ctx, 'GET', `${org(input.organization_id)}/applications`, {
						query: pageQuery(input.page),
					}),
					'applications',
				),
			).map(named),
		}),
	},
	providers: {
		servers: async (
			input: { organization_id: number; page?: number },
			ctx: ServeravatarContext,
		) => ({
			providers: withId(
				listRows(
					await run(
						ctx,
						'GET',
						`${org(input.organization_id)}/cloud-server-providers`,
						{ query: { pagination: '1', ...pageQuery(input.page) } },
					),
				),
			).map((row) => ({
				id: text(row.id, 40),
				name: text(row.name, 200),
				provider: text(row.provider, 40),
			})),
		}),
		storage: async (
			input: { organization_id: number; page?: number },
			ctx: ServeravatarContext,
		) => ({
			providers: withId(
				listRows(
					await run(
						ctx,
						'GET',
						`${org(input.organization_id)}/cloud-storage-providers`,
						{ query: { pagination: '1', ...pageQuery(input.page) } },
					),
				),
			).map((row) => ({
				id: text(row.id, 40),
				provider: text(row.provider, 40),
			})),
		}),
		git: async (
			input: { organization_id: number; page?: number },
			ctx: ServeravatarContext,
		) => ({
			providers: withId(
				listRows(
					await run(ctx, 'GET', `${org(input.organization_id)}/git-providers`, {
						query: pageQuery(input.page),
					}),
				),
			).map((row) => ({
				id: text(row.id, 40),
				provider: text(row.provider, 40),
			})),
		}),
	},
	cronjobs: {
		presets: async (
			input: { organization_id: number; server_id: number },
			ctx: ServeravatarContext,
		) => {
			const presets = record(
				record(
					await run(
						ctx,
						'GET',
						`${org(input.organization_id)}/servers/${input.server_id}/cronjobs/presets`,
					),
				).presets,
			);
			return {
				presets: Object.entries(presets)
					.flatMap(([id, label]) =>
						typeof label === 'string'
							? [{ id: id.slice(0, 40), label: label.slice(0, 80) }]
							: [],
					)
					.slice(0, 20),
			};
		},
	},
	databases: {
		list: async (
			input: { organization_id: number; page?: number },
			ctx: ServeravatarContext,
		) => ({
			databases: withId(
				listRows(
					await run(ctx, 'GET', `${org(input.organization_id)}/databases`, {
						query: { pagination: '1', ...pageQuery(input.page) },
					}),
					'databases',
				),
			).map(named),
		}),
	},
	members: {
		list: async (
			input: { organization_id: number; page?: number },
			ctx: ServeravatarContext,
		) => ({
			members: withId(
				listRows(
					await run(ctx, 'GET', `${org(input.organization_id)}/members`, {
						query: pageQuery(input.page),
					}),
					'members',
				),
			).map((row) => ({
				id: text(row.id, 40),
				designation: text(row.designation, 80),
			})),
		}),
	},
	servers: {
		list: async (
			input: { organization_id: number; page?: number },
			ctx: ServeravatarContext,
		) => ({
			servers: withId(
				listRows(
					await run(ctx, 'GET', `${org(input.organization_id)}/servers`, {
						query: { pagination: '1', ...pageQuery(input.page) },
					}),
					'servers',
				),
			).map(named),
		}),
	},
	timezones: {
		list: async (_input: Record<string, never>, ctx: ServeravatarContext) => ({
			timezones: Object.entries(record(await run(ctx, 'GET', '/timezone')))
				.flatMap(([id, label]) =>
					id.includes('/') && typeof label === 'string'
						? [{ id: id.slice(0, 80), label: label.slice(0, 80) }]
						: [],
				)
				.slice(0, 20),
		}),
	},
	languages: {
		list: async (_input: Record<string, never>, ctx: ServeravatarContext) => ({
			languages: listRows(await run(ctx, 'GET', '/wp/languages'), 'languages')
				.flatMap((row) => {
					const code = text(row.language, 20);
					return code ? [{ code, name: text(row.english_name, 80) }] : [];
				})
				.slice(0, 20),
		}),
	},
};
