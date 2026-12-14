import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import { checkResult, segment, sliteRequest } from '../client';
import type { SliteContext } from '../context';
import type { SliteTable } from '../schema/database';
import { SliteEntities } from '../schema/database';
import type {
	SliteEndpointInputs,
	SliteEndpointOutputs,
	SliteOperationId,
} from './types';
import { EndpointInputSchemas, EndpointOutputSchemas } from './types';

/**
 * Where an input goes: a `{name}` in the path, the query string, the query
 * string as JSON (`["a","b"]`), the query string as `[a,b]`, or the JSON body.
 */
type Location = 'path' | 'query' | 'json-query' | 'list-query' | 'body';

type Route = {
	method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
	path: string;
	params: Readonly<Record<string, Location>>;
	/** Local table the returned records go to, if any. */
	table?: SliteTable;
};

/** Every Slite API route, from https://api.slite.com/openapi.json (fetched 12-05). Generated. */
export const SLITE_ROUTES = {
	'ask.question': {
		method: 'GET',
		path: '/ask',
		params: {
			question: 'query',
			parentNoteId: 'query',
			assistantId: 'query',
			wait: 'query',
		},
	},
	'ask.indexContent': { method: 'POST', path: '/ask/index', params: {} },
	'ask.deleteContent': { method: 'DELETE', path: '/ask/index', params: {} },
	'ask.listContent': {
		method: 'GET',
		path: '/ask/index',
		params: { rootId: 'query', page: 'query', hitsPerPage: 'query' },
	},
	'ask.getThread': {
		method: 'GET',
		path: '/threads/{threadId}',
		params: { threadId: 'path' },
	},
	'changeRequests.create': {
		method: 'POST',
		path: '/change-requests',
		params: {},
	},
	'changeRequests.get': {
		method: 'GET',
		path: '/change-requests/{changeRequestId}',
		params: { changeRequestId: 'path' },
	},
	'knowledgeManagement.notes': {
		method: 'GET',
		path: '/knowledge-management/notes',
		params: {
			reviewStateList: 'query',
			ownerIdList: 'query',
			channelIdList: 'query',
			sinceDaysAgo: 'query',
			first: 'query',
			cursor: 'query',
		},
		table: 'notes',
	},
	'knowledgeManagement.publicNotes': {
		method: 'GET',
		path: '/knowledge-management/notes/public',
		params: {
			reviewStateList: 'query',
			ownerIdList: 'query',
			channelIdList: 'query',
			sinceDaysAgo: 'query',
			first: 'query',
			cursor: 'query',
		},
		table: 'notes',
	},
	'knowledgeManagement.inactiveNotes': {
		method: 'GET',
		path: '/knowledge-management/notes/inactive',
		params: {
			ownerIdList: 'query',
			channelIdList: 'query',
			first: 'query',
			cursor: 'query',
		},
		table: 'notes',
	},
	'knowledgeManagement.emptyNotes': {
		method: 'GET',
		path: '/knowledge-management/notes/empty',
		params: {
			ownerIdList: 'query',
			channelIdList: 'query',
			first: 'query',
			cursor: 'query',
		},
		table: 'notes',
	},
	'account.me': { method: 'GET', path: '/me', params: {} },
	'notes.list': {
		method: 'GET',
		path: '/notes',
		params: {
			ownerId: 'query',
			parentNoteId: 'query',
			orderBy: 'query',
			cursor: 'query',
		},
		table: 'notes',
	},
	'notes.create': {
		method: 'POST',
		path: '/notes',
		params: {},
		table: 'notes',
	},
	'notes.get': {
		method: 'GET',
		path: '/notes/{noteId}',
		params: { noteId: 'path', format: 'query', css: 'query', compact: 'query' },
		table: 'notes',
	},
	'notes.delete': {
		method: 'DELETE',
		path: '/notes/{noteId}',
		params: { noteId: 'path' },
	},
	'notes.update': {
		method: 'PUT',
		path: '/notes/{noteId}',
		params: { noteId: 'path' },
		table: 'notes',
	},
	'notes.children': {
		method: 'GET',
		path: '/notes/{noteId}/children',
		params: {
			noteId: 'path',
			cursor: 'query',
			orderBy: 'query',
			orderDirection: 'query',
			includeDescendants: 'query',
		},
		table: 'notes',
	},
	'notes.verify': {
		method: 'PUT',
		path: '/notes/{noteId}/verify',
		params: { noteId: 'path' },
		table: 'notes',
	},
	'notes.flagOutdated': {
		method: 'PUT',
		path: '/notes/{noteId}/flag-as-outdated',
		params: { noteId: 'path' },
		table: 'notes',
	},
	'notes.archive': {
		method: 'PUT',
		path: '/notes/{noteId}/archived',
		params: { noteId: 'path' },
		table: 'notes',
	},
	'notes.owner': {
		method: 'PUT',
		path: '/notes/{noteId}/owner',
		params: { noteId: 'path' },
		table: 'notes',
	},
	'notes.tile': {
		method: 'PUT',
		path: '/notes/{noteId}/tiles/{tileId}',
		params: { noteId: 'path', tileId: 'path' },
	},
	'notes.search': {
		method: 'GET',
		path: '/search-notes',
		params: {
			query: 'query',
			parentNoteId: 'query',
			depth: 'query',
			reviewState: 'query',
			page: 'query',
			hitsPerPage: 'query',
			highlightPreTag: 'query',
			highlightPostTag: 'query',
			lastEditedAfter: 'query',
			lastUpdatedAfter: 'query',
			includeArchived: 'query',
			tagIdList: 'query',
			systemTagList: 'query',
		},
	},
	'tags.list': { method: 'GET', path: '/tags', params: {}, table: 'tags' },
	'tags.create': { method: 'POST', path: '/tags', params: {}, table: 'tags' },
	'tags.update': {
		method: 'PUT',
		path: '/tags/{tagId}',
		params: { tagId: 'path' },
		table: 'tags',
	},
	'tags.delete': {
		method: 'DELETE',
		path: '/tags/{tagId}',
		params: { tagId: 'path' },
	},
	'tags.merge': {
		method: 'POST',
		path: '/tags/merge',
		params: {},
		table: 'tags',
	},
	'users.get': {
		method: 'GET',
		path: '/users/{userId}',
		params: { userId: 'path' },
	},
	'users.search': {
		method: 'GET',
		path: '/users',
		params: { query: 'query', includeArchived: 'query', cursor: 'query' },
	},
	'groups.get': {
		method: 'GET',
		path: '/groups/{groupId}',
		params: { groupId: 'path' },
	},
	'groups.search': {
		method: 'GET',
		path: '/groups',
		params: { query: 'query', cursor: 'query' },
	},
} as const satisfies Record<SliteOperationId, Route>;

function isRecord(value: unknown): value is Record<string, unknown> {
	return !!value && typeof value === 'object' && !Array.isArray(value);
}

/** Keys a page or result keeps its records under; else the body is the record. */
const RECORD_KEYS = ['notes', 'tags', 'tag'];

/** The records in a page, a wrapped result, a bare array or a bare record. */
export function recordsOf(body: unknown): Record<string, unknown>[] {
	if (Array.isArray(body)) return body.filter(isRecord);
	if (!isRecord(body)) return [];
	for (const key of RECORD_KEYS) {
		if (!(key in body)) continue;
		const data = body[key];
		return (Array.isArray(data) ? data : [data]).filter(isRecord);
	}
	return [body];
}

async function saveRecords(
	ctx: SliteContext,
	table: SliteTable,
	body: unknown,
): Promise<void> {
	if (!ctx.database) return;
	const store = ctx.db[table];
	if (!store) return;
	for (const record of recordsOf(body)) {
		const id = record.id;
		if (typeof id !== 'string' && typeof id !== 'number') continue;
		if (id === '') continue;
		const parsed = SliteEntities[table].safeParse({
			...record,
			id: String(id),
		});
		if (!parsed.success) continue;
		try {
			await store.upsertByEntityId(parsed.data.id, parsed.data);
		} catch {
			// The API result is still returned; only the local copy is missed.
			console.warn(`[slite] could not save a ${table} record`);
		}
	}
}

function sliteOperation<Id extends SliteOperationId>(
	id: Id,
): CorsairEndpoint<
	SliteContext,
	SliteEndpointInputs[Id],
	SliteEndpointOutputs[Id]
> {
	const route: Route = SLITE_ROUTES[id];
	return async (ctx, input) => {
		// `unknown` values: each operation's fields differ; they were just validated.
		const fields = EndpointInputSchemas[id].parse(input ?? {}) as Record<
			string,
			unknown
		>;
		let path = route.path;
		const query: Record<string, unknown> = {};
		const body: Record<string, unknown> = {};
		let hasBody = false;
		for (const [name, value] of Object.entries(fields)) {
			if (value === undefined) continue;
			switch (route.params[name] ?? 'body') {
				case 'path':
					path = path.replace(`{${name}}`, segment(value as string | number));
					break;
				case 'query':
					query[name] = value;
					break;
				case 'json-query':
					query[name] = JSON.stringify(value);
					break;
				case 'list-query':
					query[name] = Array.isArray(value)
						? `[${value.join(',')}]`
						: String(value);
					break;
				default:
					body[name] = value;
					hasBody = true;
			}
		}
		const raw = await sliteRequest(ctx.key, {
			method: route.method,
			path,
			query,
			body: hasBody ? body : undefined,
		});
		const result = EndpointOutputSchemas[id].parse(
			raw,
		) as SliteEndpointOutputs[Id];
		checkResult(result);
		if (route.table) await saveRecords(ctx, route.table, result);
		await logEventFromContext(
			ctx,
			`slite.${id}`,
			{ count: recordsOf(result).length },
			'completed',
		);
		return result;
	};
}

export const askQuestion = sliteOperation('ask.question');
export const askIndexContent = sliteOperation('ask.indexContent');
export const askDeleteContent = sliteOperation('ask.deleteContent');
export const askListContent = sliteOperation('ask.listContent');
export const askGetThread = sliteOperation('ask.getThread');
export const changeRequestsCreate = sliteOperation('changeRequests.create');
export const changeRequestsGet = sliteOperation('changeRequests.get');
export const knowledgeManagementNotes = sliteOperation(
	'knowledgeManagement.notes',
);
export const knowledgeManagementPublicNotes = sliteOperation(
	'knowledgeManagement.publicNotes',
);
export const knowledgeManagementInactiveNotes = sliteOperation(
	'knowledgeManagement.inactiveNotes',
);
export const knowledgeManagementEmptyNotes = sliteOperation(
	'knowledgeManagement.emptyNotes',
);
export const accountMe = sliteOperation('account.me');
export const notesList = sliteOperation('notes.list');
export const notesCreate = sliteOperation('notes.create');
export const notesGet = sliteOperation('notes.get');
export const notesDelete = sliteOperation('notes.delete');
export const notesUpdate = sliteOperation('notes.update');
export const notesChildren = sliteOperation('notes.children');
export const notesVerify = sliteOperation('notes.verify');
export const notesFlagOutdated = sliteOperation('notes.flagOutdated');
export const notesArchive = sliteOperation('notes.archive');
export const notesOwner = sliteOperation('notes.owner');
export const notesTile = sliteOperation('notes.tile');
export const notesSearch = sliteOperation('notes.search');
export const tagsList = sliteOperation('tags.list');
export const tagsCreate = sliteOperation('tags.create');
export const tagsUpdate = sliteOperation('tags.update');
export const tagsDelete = sliteOperation('tags.delete');
export const tagsMerge = sliteOperation('tags.merge');
export const usersGet = sliteOperation('users.get');
export const usersSearch = sliteOperation('users.search');
export const groupsGet = sliteOperation('groups.get');
export const groupsSearch = sliteOperation('groups.search');
