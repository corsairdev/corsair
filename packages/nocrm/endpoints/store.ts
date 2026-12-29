import type { NocrmContext } from '../context';
import {
	ClientFolderEntity,
	LeadEntity,
	ProspectingListEntity,
	TeamEntity,
	UserEntity,
} from '../schema/database';

type Row = Record<string, unknown>;
type Table = 'leads' | 'clientFolders' | 'prospectingLists' | 'teams' | 'users';

const text = (v: unknown): string | undefined =>
	typeof v === 'string' && v
		? v
		: typeof v === 'number' && Number.isFinite(v)
			? String(v)
			: undefined;
const numberOf = (v: unknown): number | undefined => {
	const n = typeof v === 'string' ? Number(v) : v;
	return typeof n === 'number' && Number.isFinite(n) ? n : undefined;
};
const bool = (v: unknown): boolean | undefined =>
	typeof v === 'boolean' ? v : undefined;

const ROWS = {
	leads: (r: Row) =>
		LeadEntity.safeParse({
			id: text(r.id),
			title: text(r.title),
			status: text(r.status),
			step: text(r.step),
			stepId: text(r.step_id),
			amount: numberOf(r.amount),
			currency: text(r.currency),
			userId: text(r.user_id),
			clientFolderId: text(r.client_folder_id),
			updatedAt: text(r.updated_at),
		}),
	clientFolders: (r: Row) =>
		ClientFolderEntity.safeParse({
			id: text(r.id),
			name: text(r.name),
			isActive: bool(r.is_active),
			updatedAt: text(r.updated_at),
		}),
	prospectingLists: (r: Row) =>
		ProspectingListEntity.safeParse({
			id: text(r.id),
			title: text(r.title),
			// The owner comes as user: {id, ...}; only its id is kept.
			userId: text((r.user as Row | null | undefined)?.id) ?? text(r.user_id),
			updatedAt: text(r.updated_at),
		}),
	teams: (r: Row) =>
		TeamEntity.safeParse({
			id: text(r.id),
			name: text(r.name),
			memberCount: Array.isArray(r.users) ? r.users.length : undefined,
		}),
	users: (r: Row) =>
		UserEntity.safeParse({
			id: text(r.id),
			isAdmin: bool(r.is_admin),
			activated: bool(r.has_activated),
		}),
} as const;

/** Which table an operation's answer belongs in. Others are not stored. */
function tableFor(name: string): Table | undefined {
	if (
		/^leads\.(list|listUnassigned|create|get|update|duplicate|assign|addToClient|setStandby|markWon|markCancelled|markLost|markTodo|assignRandom|assignRandomInTeam|assignRoundRobin|assignWeightedRoundRobin|nextStep|moveToStep|addTag|updateField|appendToDescription)$/.test(
			name,
		)
	)
		return 'leads';
	if (/^clients\.(list|create|get|update)$/.test(name)) return 'clientFolders';
	if (/^prospectingLists\.(list|create|get|assign)$/.test(name))
		return 'prospectingLists';
	if (/^teams\.(list|create|get|update|addMember|removeMember)$/.test(name))
		return 'teams';
	if (/^users\.(list|create|get|disable)$/.test(name)) return 'users';
	return undefined;
}

export async function saveRows(
	ctx: NocrmContext,
	name: string,
	data: unknown,
): Promise<void> {
	const table = tableFor(name);
	const store = table && ctx.database ? ctx.db?.[table] : undefined;
	if (!table || !store) return;
	const rows = Array.isArray(data) ? data : [data];
	for (const row of rows) {
		if (!row || typeof row !== 'object') continue;
		const parsed = ROWS[table](row as Row);
		if (!parsed.success) continue;
		try {
			await store.upsertByEntityId(parsed.data.id, parsed.data as never);
		} catch {
			console.warn(`Failed to save noCRM ${table} row`);
		}
	}
}

/** After a delete, removes the local row so the store matches noCRM. */
export async function forgetRows(
	ctx: NocrmContext,
	name: string,
	input: Record<string, unknown>,
	data: unknown,
): Promise<void> {
	const tables: Record<string, Table> = {
		'leads.delete': 'leads',
		'leads.deleteMany': 'leads',
		'clients.delete': 'clientFolders',
		'teams.delete': 'teams',
	};
	const table = tables[name];
	const store = table && ctx.database ? ctx.db?.[table] : undefined;
	if (!table || !store) return;
	let ids: string[] = [];
	if (name === 'leads.deleteMany') {
		// The answer lists the ids noCRM could not delete; keep those.
		const kept = new Set((Array.isArray(data) ? data : []).map(String));
		ids = (Array.isArray(input.ids) ? input.ids : [])
			.map(String)
			.filter((id) => !kept.has(id));
	} else if (input.id !== undefined) {
		ids = [String(input.id)];
	}
	for (const id of ids) {
		try {
			await store.deleteByEntityId(id);
		} catch {
			console.warn(`Failed to remove noCRM ${table} row`);
		}
	}
}
