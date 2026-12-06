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

function isRecord(value: unknown): value is Record<string, unknown> {
	return !!value && typeof value === 'object' && !Array.isArray(value);
}

/** Keys a page or result keeps its records under; else the body is the record. */
const RECORD_KEYS = ['notes', 'folders', 'spaces'];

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
	ctx: GranolaContext,
	table: GranolaTable,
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
			await store.upsertByEntityId(parsed.data.id, parsed.data);
		} catch {
			// The API result is still returned; only the local copy is missed.
			console.warn(`[granola] could not save a ${table} record`);
		}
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
