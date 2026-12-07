import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import { granolaRequest, segment } from '../client';
import type { GranolaContext } from '../context';
import type { GranolaTable } from '../schema/database';
import { GranolaEntities } from '../schema/database';
import type {
	GranolaEndpointInputs,
	GranolaEndpointOutputs,
	GranolaOperationId,
} from './types';
import { EndpointInputSchemas, EndpointOutputSchemas } from './types';

/**
 * Where an input goes: a `{name}` in the path, the query string, the query
 * string as JSON (`["a","b"]`), the query string as `[a,b]`, the JSON body,
 * or a request header (`header:<Name>`).
 */
type Location =
	| 'path'
	| 'query'
	| 'json-query'
	| 'list-query'
	| 'body'
	| `header:${string}`;

type Route = {
	method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
	path: string;
	params: Readonly<Record<string, Location>>;
	/** Local table the returned records go to, if any. */
	table?: GranolaTable;
	/** Local row a successful delete removes: its table and the input naming its id. */
	removes?: { table: GranolaTable; param: string };
};

/** Every Granola API route, from https://docs.granola.ai/api-reference/openapi.json (v1.8.0, fetched 12-06). Generated. */
export const GRANOLA_ROUTES = {
	'workspace.analytics': {
		method: 'GET',
		path: '/v1/analytics',
		params: {
			days: 'query',
			include_users: 'query',
			page_size: 'query',
			cursor: 'query',
		},
	},
	'notes.list': {
		method: 'GET',
		path: '/v1/notes',
		params: {
			created_before: 'query',
			created_after: 'query',
			updated_after: 'query',
			folder_id: 'query',
			cursor: 'query',
			page_size: 'query',
			space_id: 'query',
		},
		table: 'notes',
	},
	'notes.get': {
		method: 'GET',
		path: '/v1/notes/{note_id}',
		params: { note_id: 'path', include: 'query' },
		table: 'notes',
	},
	'notes.delete': {
		method: 'DELETE',
		path: '/v1/notes/{note_id}',
		params: { note_id: 'path', permanent: 'query' },
		removes: { table: 'notes', param: 'note_id' },
	},
	'transcripts.get': {
		method: 'GET',
		path: '/v1/notes/{note_id}/transcript',
		params: {
			note_id: 'path',
			cursor: 'query',
			from_time: 'query',
			page_size: 'query',
		},
	},
	'transcripts.delete': {
		method: 'DELETE',
		path: '/v1/notes/{note_id}/transcript',
		params: { note_id: 'path' },
	},
	'folders.list': {
		method: 'GET',
		path: '/v1/folders',
		params: { cursor: 'query', page_size: 'query' },
		table: 'folders',
	},
	'spaces.list': {
		method: 'GET',
		path: '/v1/spaces',
		params: { cursor: 'query', page_size: 'query' },
		table: 'spaces',
	},
	'workspace.auditEvents': {
		method: 'GET',
		path: '/v1/audit',
		params: {
			action: 'query',
			occurred_before: 'query',
			occurred_after: 'query',
			cursor: 'query',
			page_size: 'query',
		},
	},
	'webhookEndpoints.create': {
		method: 'POST',
		path: '/v1/webhook-endpoints',
		params: {},
	},
	'webhookEndpoints.list': {
		method: 'GET',
		path: '/v1/webhook-endpoints',
		params: {},
	},
	'webhookEndpoints.update': {
		method: 'PATCH',
		path: '/v1/webhook-endpoints/{webhook_endpoint_id}',
		params: { webhook_endpoint_id: 'path' },
	},
	'webhookEndpoints.delete': {
		method: 'DELETE',
		path: '/v1/webhook-endpoints/{webhook_endpoint_id}',
		params: { webhook_endpoint_id: 'path' },
	},
	'legalHolds.create': { method: 'POST', path: '/v1/legal-holds', params: {} },
	'legalHolds.list': {
		method: 'GET',
		path: '/v1/legal-holds',
		params: { cursor: 'query', page_size: 'query' },
	},
	'legalHolds.get': {
		method: 'GET',
		path: '/v1/legal-holds/{hold_id}',
		params: { hold_id: 'path' },
	},
	'legalHolds.update': {
		method: 'PATCH',
		path: '/v1/legal-holds/{hold_id}',
		params: { hold_id: 'path' },
	},
	'legalHolds.release': {
		method: 'DELETE',
		path: '/v1/legal-holds/{hold_id}',
		params: { hold_id: 'path' },
	},
	'legalHolds.addCustodians': {
		method: 'POST',
		path: '/v1/legal-holds/{hold_id}/custodians',
		params: { hold_id: 'path' },
	},
	'legalHolds.listCustodians': {
		method: 'GET',
		path: '/v1/legal-holds/{hold_id}/custodians',
		params: { hold_id: 'path', cursor: 'query', page_size: 'query' },
	},
	'legalHolds.removeCustodian': {
		method: 'DELETE',
		path: '/v1/legal-holds/{hold_id}/custodians/{custodian_id}',
		params: { hold_id: 'path', custodian_id: 'path' },
	},
	'notes.search': { method: 'POST', path: '/v1/notes/search', params: {} },
	'transcripts.search': {
		method: 'POST',
		path: '/v1/notes/transcripts/search',
		params: {},
	},
} as const satisfies Record<GranolaOperationId, Route>;

// `unknown`: a response body or one of its fields, checked here before use.
function isRecord(value: unknown): value is Record<string, unknown> {
	return !!value && typeof value === 'object' && !Array.isArray(value);
}

/** Keys a page or result keeps its records under; else the body is the record. */
const RECORD_KEYS = ['notes', 'folders', 'spaces'];

/**
 * The records in a page, a wrapped result, a bare array or a bare record.
 * `unknown` because it reads every operation's result, whatever its shape.
 */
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

/**
 * Upserts the records of a result into a local table. A list returns fewer
 * fields than a get, so a field the result leaves out keeps its stored value;
 * a field it sends, null included, replaces it.
 */
async function saveRecords(
	ctx: GranolaContext,
	table: GranolaTable,
	// `unknown`: the already validated result of any operation that saves.
	body: unknown,
): Promise<void> {
	if (!ctx.database) return;
	const store = ctx.db[table];
	if (!store) return;
	for (const record of recordsOf(body)) {
		const id = record.id;
		if (typeof id !== 'string' && typeof id !== 'number') continue;
		if (id === '') continue;
		const parsed = GranolaEntities[table].safeParse({
			...record,
			id: String(id),
		});
		if (!parsed.success) continue;
		try {
			const stored = await store.findByEntityId(parsed.data.id);
			await store.upsertByEntityId(parsed.data.id, {
				...stored?.data,
				...parsed.data,
			});
		} catch {
			// The API result is still returned; only the local copy is missed.
			console.warn(`[granola] could not save a ${table} record`);
		}
	}
}

/**
 * Drops the local copy of a record the provider just deleted. The id comes
 * from the provider's answer when it has one: ids can be case-insensitive
 * in the input, while stored rows use the provider's own spelling.
 */
async function removeRecord(
	ctx: GranolaContext,
	removes: { table: GranolaTable; param: string },
	// `unknown` values: the operation's validated input, read by name.
	fields: Record<string, unknown>,
	// `unknown`: the delete's validated result, whatever its shape.
	result: unknown,
): Promise<void> {
	const answered = isRecord(result) ? result.id : undefined;
	const id =
		typeof answered === 'string' && answered ? answered : fields[removes.param];
	if (!ctx.database || (typeof id !== 'string' && typeof id !== 'number')) {
		return;
	}
	try {
		await ctx.db[removes.table]?.deleteByEntityId(String(id));
	} catch {
		// The provider already deleted it; only the local copy is left behind.
		console.warn(`[granola] could not remove a ${removes.table} record`);
	}
}

function granolaOperation<Id extends GranolaOperationId>(
	id: Id,
): CorsairEndpoint<
	GranolaContext,
	GranolaEndpointInputs[Id],
	GranolaEndpointOutputs[Id]
> {
	const route: Route = GRANOLA_ROUTES[id];
	return async (ctx, input) => {
		// `unknown` values: each operation's fields differ; they were just validated.
		const fields = EndpointInputSchemas[id].parse(input ?? {}) as Record<
			string,
			unknown
		>;
		let path = route.path;
		// `unknown` values: the validated fields, sorted into query and body as-is.
		const query: Record<string, unknown> = {};
		const body: Record<string, unknown> = {};
		const headers: Record<string, string> = {};
		let hasBody = false;
		for (const [name, value] of Object.entries(fields)) {
			if (value === undefined) continue;
			const location = route.params[name] ?? 'body';
			if (location.startsWith('header:')) {
				headers[location.slice('header:'.length)] = String(value);
				continue;
			}
			switch (location) {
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
		const raw = await granolaRequest(ctx.key, {
			method: route.method,
			path,
			query,
			body: hasBody ? body : undefined,
			...(Object.keys(headers).length ? { headers } : {}),
		});
		const result = EndpointOutputSchemas[id].parse(
			raw,
		) as GranolaEndpointOutputs[Id];
		if (route.table) await saveRecords(ctx, route.table, result);
		if (route.removes) await removeRecord(ctx, route.removes, fields, result);
		await logEventFromContext(
			ctx,
			`granola.${id}`,
			{ count: recordsOf(result).length },
			'completed',
		);
		return result;
	};
}

export const workspaceAnalytics = granolaOperation('workspace.analytics');
export const notesList = granolaOperation('notes.list');
export const notesGet = granolaOperation('notes.get');
export const notesDelete = granolaOperation('notes.delete');
export const transcriptsGet = granolaOperation('transcripts.get');
export const transcriptsDelete = granolaOperation('transcripts.delete');
export const foldersList = granolaOperation('folders.list');
export const spacesList = granolaOperation('spaces.list');
export const workspaceAuditEvents = granolaOperation('workspace.auditEvents');
export const webhookEndpointsCreate = granolaOperation(
	'webhookEndpoints.create',
);
export const webhookEndpointsList = granolaOperation('webhookEndpoints.list');
export const webhookEndpointsUpdate = granolaOperation(
	'webhookEndpoints.update',
);
export const webhookEndpointsDelete = granolaOperation(
	'webhookEndpoints.delete',
);
export const legalHoldsCreate = granolaOperation('legalHolds.create');
export const legalHoldsList = granolaOperation('legalHolds.list');
export const legalHoldsGet = granolaOperation('legalHolds.get');
export const legalHoldsUpdate = granolaOperation('legalHolds.update');
export const legalHoldsRelease = granolaOperation('legalHolds.release');
export const legalHoldsAddCustodians = granolaOperation(
	'legalHolds.addCustodians',
);
export const legalHoldsListCustodians = granolaOperation(
	'legalHolds.listCustodians',
);
export const legalHoldsRemoveCustodian = granolaOperation(
	'legalHolds.removeCustodian',
);
export const notesSearch = granolaOperation('notes.search');
export const transcriptsSearch = granolaOperation('transcripts.search');
