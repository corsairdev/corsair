import type { BreezeContext } from '..';
import {
	breezeCall,
	breezeEmail,
	breezeId,
	breezeName,
	breezeNumber,
	breezeRecord,
	breezeRows,
	breezeText,
} from '../client';

function named(value: unknown): { id: number; name: string } | undefined {
	const row = breezeRecord(value);
	const id = breezeNumber(row?.id);
	const name = breezeText(row?.name);
	if (!id || !name) return undefined;
	return { id, name };
}

function created(value: unknown): { id: number } {
	const id = breezeNumber(breezeRecord(value)?.id);
	if (!id) throw new Error('Breeze request failed');
	return { id };
}

async function call(
	ctx: BreezeContext,
	method: 'GET' | 'POST' | 'PUT' | 'DELETE',
	path: string,
	body?: unknown,
): Promise<unknown> {
	return breezeCall({ key: ctx.key, method, path, body });
}

export const breezeEndpointsNested = {
	projects: {
		list: async (ctx: BreezeContext) => ({
			projects: breezeRows(await call(ctx, 'GET', '/projects.json')).flatMap(
				(item) => {
					const project = named(item);
					return project ? [project] : [];
				},
			),
		}),
		get: async (input: { project_id: string }, ctx: BreezeContext) => {
			const project = named(
				await call(ctx, 'GET', `/projects/${breezeId(input.project_id)}.json`),
			);
			if (!project) throw new Error('Breeze request failed');
			return project;
		},
		create: async (
			input: { name: string; workspace_id?: string },
			ctx: BreezeContext,
		) =>
			created(
				await call(ctx, 'POST', '/projects.json', {
					name: breezeName(input.name),
					...(input.workspace_id
						? { workspace_id: Number(breezeId(input.workspace_id)) }
						: {}),
				}),
			),
		delete: async (input: { project_id: string }, ctx: BreezeContext) => {
			await call(ctx, 'DELETE', `/projects/${breezeId(input.project_id)}.json`);
			return { ok: true };
		},
		archive: async (input: { project_id: string }, ctx: BreezeContext) => {
			await call(
				ctx,
				'GET',
				`/projects/${breezeId(input.project_id)}/archive.json`,
			);
			return { ok: true };
		},
		people: async (input: { project_id: string }, ctx: BreezeContext) => ({
			people: breezeRows(
				await call(
					ctx,
					'GET',
					`/projects/${breezeId(input.project_id)}/people.json`,
				),
			).flatMap((item) => {
				const person = named(item);
				return person ? [person] : [];
			}),
		}),
		addPeople: async (
			input: { project_id: string; emails: string[] },
			ctx: BreezeContext,
		) => {
			await call(
				ctx,
				'POST',
				`/projects/${breezeId(input.project_id)}/people.json`,
				{
					invitees: input.emails.map(breezeEmail),
				},
			);
			return { ok: true };
		},
		removePerson: async (
			input: { project_id: string; user_id: string },
			ctx: BreezeContext,
		) => {
			await call(
				ctx,
				'DELETE',
				`/projects/${breezeId(input.project_id)}/people/${breezeId(input.user_id)}.json`,
			);
			return { ok: true };
		},
	},
	workspaces: {
		list: async (ctx: BreezeContext) => ({
			workspaces: breezeRows(await call(ctx, 'GET', '/workspaces')).flatMap(
				(item) => {
					const workspace = named(item);
					return workspace ? [workspace] : [];
				},
			),
		}),
		get: async (input: { workspace_id: string }, ctx: BreezeContext) => {
			const row = breezeRecord(
				await call(
					ctx,
					'GET',
					`/workspaces/${breezeId(input.workspace_id)}.json`,
				),
			);
			const workspace = named(row);
			if (!workspace) throw new Error('Breeze request failed');
			return {
				...workspace,
				projects: breezeRows(row?.projects).flatMap((item) => {
					const project = named(item);
					return project ? [project] : [];
				}),
			};
		},
		create: async (input: { name: string }, ctx: BreezeContext) =>
			created(
				await call(ctx, 'POST', '/workspaces.json', {
					name: breezeName(input.name),
				}),
			),
		delete: async (input: { workspace_id: string }, ctx: BreezeContext) => {
			await call(
				ctx,
				'DELETE',
				`/workspaces/${breezeId(input.workspace_id)}.json`,
			);
			return { ok: true };
		},
	},
	cards: {
		list: async (input: { project_id: string }, ctx: BreezeContext) => {
			const stages = breezeRows(
				await call(
					ctx,
					'GET',
					`/projects/${breezeId(input.project_id)}/cards.json`,
				),
			);
			const cards = stages.flatMap((stage) => {
				const row = breezeRecord(stage);
				return breezeRows(row?.cards).flatMap((item) => {
					const card = breezeRecord(item);
					const id = breezeNumber(card?.id);
					const name = breezeText(card?.name);
					if (!id || !name) return [];
					return [{ id, name, stage_id: breezeNumber(card?.stage_id) }];
				});
			});
			return { cards: cards.slice(0, 20) };
		},
		get: async (
			input: { project_id: string; card_id: string },
			ctx: BreezeContext,
		) => {
			const card = breezeRecord(
				await call(
					ctx,
					'GET',
					`/projects/${breezeId(input.project_id)}/cards/${breezeId(input.card_id)}.json`,
				),
			);
			const id = breezeNumber(card?.id);
			const name = breezeText(card?.name);
			if (!id || !name) throw new Error('Breeze request failed');
			return { id, name, stage_id: breezeNumber(card?.stage_id) };
		},
		create: async (
			input: { project_id: string; name: string; stage_id: string },
			ctx: BreezeContext,
		) =>
			created(
				await call(
					ctx,
					'POST',
					`/projects/${breezeId(input.project_id)}/cards.json`,
					{
						name: breezeName(input.name),
						stage_id: Number(breezeId(input.stage_id)),
					},
				),
			),
		delete: async (
			input: { project_id: string; card_id: string },
			ctx: BreezeContext,
		) => {
			await call(
				ctx,
				'DELETE',
				`/projects/${breezeId(input.project_id)}/cards/${breezeId(input.card_id)}.json`,
			);
			return { ok: true };
		},
		move: async (
			input: {
				project_id: string;
				card_id: string;
				stage_id: string;
				prev_id: string;
			},
			ctx: BreezeContext,
		) => {
			await call(
				ctx,
				'POST',
				`/projects/${breezeId(input.project_id)}/cards/${breezeId(input.card_id)}/move.json`,
				{
					stage_id: Number(breezeId(input.stage_id)),
					prev_id: Number(breezeId(input.prev_id)),
				},
			);
			return { ok: true };
		},
	},
	lists: {
		create: async (
			input: { project_id: string; name: string },
			ctx: BreezeContext,
		) =>
			created(
				await call(
					ctx,
					'POST',
					`/projects/${breezeId(input.project_id)}/stages.json`,
					{
						name: breezeName(input.name),
					},
				),
			),
	},
} as const;
