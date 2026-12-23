import type { CorsairEndpoint } from 'corsair/core';
import { asRecord, logEventFromContext } from 'corsair/core';
import type { ApiRequestOptions, FileInput } from 'corsair/http';
import { resolveFileInput } from 'corsair/http';
import { sendNotionRequest } from '../client';
import type { NotionContext } from '../index';
import type {
	NotionOperationId,
	NotionOperationInputs,
	NotionOperationOutputs,
} from './generated/operation-types';
import type { NotionEntity, NotionOperation } from './manifest';
import { notionOperation } from './manifest';
import { inputSchema, outputSchema } from './openapi-schema';

/** The Notion-Version every generated operation sends. */
export const NOTION_GENERATED_VERSION = '2026-12-01';

export type NotionOperationEndpoint<Id extends NotionOperationId> =
	CorsairEndpoint<
		NotionContext,
		NotionOperationInputs[Id],
		NotionOperationOutputs[Id]
	>;

/** Notion takes up to 20 MB per single-part upload or per part. */
const MAX_UPLOAD_BYTES = 20 * 1024 * 1024;

/**
 * Each path value fills exactly one path segment, so `../users` can't reach a
 * route other than the one whose permission was checked. Notion returns some
 * ids already percent-encoded (property ids such as
 * `notion%3A%2F%2Ftasks%2Fstatus_property`) and wants them sent as they are:
 * a value is decoded first when it decodes cleanly, then encoded once. That
 * makes a property name with a literal `%20` in it ambiguous; Notion asks for
 * ids as returned, so the id wins and pages.getProperty says to use it. Dot
 * segments are refused in raw and encoded form.
 */
export function encodeNotionPathValue(name: string, raw: unknown): string {
	const value = String(raw);
	let decoded = value;
	try {
		decoded = decodeURIComponent(value);
	} catch {
		// Not percent-encoded (a property name such as `50% off`): encode as is.
	}
	if (decoded === '' || decoded === '.' || decoded === '..') {
		throw new Error(`Invalid Notion path value: ${name}`);
	}
	return encodeURIComponent(decoded);
}

async function requestOptions(
	operation: NotionOperation,
	input: Record<string, unknown>,
): Promise<ApiRequestOptions> {
	const query: Record<string, unknown> = {};
	const body: Record<string, unknown> = {};
	const formData: Record<string, unknown> = {};
	let url = operation.path;
	for (const [field, location, wire] of operation.fields) {
		const value = input[field];
		if (value === undefined) continue;
		switch (location) {
			case 'path':
				url = url.replace(`{${wire}}`, encodeNotionPathValue(wire, value));
				break;
			case 'query':
				query[wire] = value;
				break;
			case 'body':
				body[wire] = value;
				break;
			case 'form':
				formData[wire] =
					wire === 'file'
						? (
								await resolveFileInput(value as FileInput, {
									maxBytes: MAX_UPLOAD_BYTES,
								})
							).file
						: String(value);
				break;
		}
	}
	const base: ApiRequestOptions = { method: operation.method, url, query };
	switch (operation.request) {
		case 'json':
			return { ...base, body, mediaType: 'application/json' };
		case 'multipart':
			// No Content-Type here: fetch writes the multipart boundary.
			return { ...base, formData };
		default:
			return base;
	}
}

type Issue = {
	path: readonly PropertyKey[];
	message: string;
	code?: string;
	keys?: readonly string[];
	errors?: readonly (readonly Issue[])[];
};

/** For a value that fits no variant, the issues of the variant it came closest to. */
function closestIssues(issue: Issue): Issue[] {
	const [closest] = [...(issue.errors ?? [])].sort(
		(a, b) => a.length - b.length,
	);
	if (issue.code !== 'invalid_union' || !closest?.length) return [issue];
	return closest
		.flatMap(closestIssues)
		.map((inner) => ({ ...inner, path: [...issue.path, ...inner.path] }));
}

/** A field name or list index; anything else is a caller's own key. */
const NAMED_SEGMENT = /^(?:\d+|[a-z][a-z0-9_]*)$/;

/** Maps whose keys are the caller's own (page and data source properties). */
const MAPS = new Set(['properties', 'metadata', 'quick_filters']);

/**
 * Where an issue is, without the caller's own keys: a path stops at a map or
 * at the first key that isn't a field name, since property names can hold
 * personal details.
 */
export function issueLocation(path: readonly PropertyKey[]): string {
	const kept: string[] = [];
	for (const segment of path) {
		const text = String(segment);
		if (!NAMED_SEGMENT.test(text)) break;
		kept.push(text);
		if (MAPS.has(text)) break;
	}
	return kept.join('.') || 'input';
}

/** The fields that failed, without quoting what was sent. */
export function describeIssues(id: string, issues: readonly Issue[]): string {
	return issues
		.flatMap(closestIssues)
		.slice(0, 5)
		.map((issue) => {
			const where = issueLocation(issue.path);
			if (issue.code !== 'unrecognized_keys')
				return `${where}: ${issue.message}`;
			const count = issue.keys?.length ?? 1;
			const unknown = `${count} unknown field${count === 1 ? '' : 's'}`;
			if (issue.path.length) return `${where}: ${unknown}`;
			const accepted = notionOperation(id).fields.map(([field]) => field);
			return `${unknown}; ${id} takes ${accepted.join(', ') || 'no fields'}`;
		})
		.join('; ');
}

function plainText(value: unknown): string | undefined {
	if (!Array.isArray(value)) return undefined;
	return value
		.map((part) => asRecord(part)?.plain_text)
		.filter((text): text is string => typeof text === 'string')
		.join('');
}

/** The row the hand-written calls keep for each kind of object. */
function toRow(entity: NotionEntity, record: Record<string, unknown>) {
	const parent = asRecord(record.parent);
	const parentType = typeof parent?.type === 'string' ? parent.type : undefined;
	const parentId = parentType ? parent?.[parentType] : undefined;
	const placement = {
		parent_type: parentType,
		parent_id: typeof parentId === 'string' ? parentId : undefined,
		archived: record.archived ?? record.in_trash,
	};
	switch (entity) {
		case 'pages':
			return {
				...record,
				...placement,
				database_id:
					typeof parent?.database_id === 'string'
						? parent.database_id
						: undefined,
				properties_json: JSON.stringify(record.properties ?? {}),
			};
		case 'blocks':
			return { ...record, ...placement };
		case 'databases':
			return {
				...record,
				...placement,
				title: plainText(record.title),
				description: plainText(record.description),
				...(record.properties
					? { properties_json: JSON.stringify(record.properties) }
					: {}),
			};
		default:
			return record;
	}
}

/** The objects in a response: one object, a page of `results`, or a `meeting_note`. */
function objectsOf(response: unknown): Record<string, unknown>[] {
	const record = asRecord(response);
	if (!record) return [];
	if (Array.isArray(record.results)) {
		const results: unknown[] = record.results;
		return results.flatMap((item) => {
			const object = asRecord(item);
			return object ? [object] : [];
		});
	}
	const note = asRecord(record.meeting_note);
	return [note ?? record];
}

async function persist(
	ctx: NotionContext,
	operation: NotionOperation,
	input: Record<string, unknown>,
	response: unknown,
) {
	const entity = operation.persist;
	const table = entity && ctx.db?.[entity];
	if (!entity || !table) return;
	// A page read with filter_properties holds some properties only; saving it
	// would drop the others from the stored copy.
	if (input.filter_properties !== undefined) return;
	// One row that fails to save doesn't stop the rest.
	for (const record of objectsOf(response)) {
		// A partial object (`{ object, id }`) has nothing worth keeping.
		if (typeof record.id !== 'string' || Object.keys(record).length <= 2)
			continue;
		try {
			await table.upsertByEntityId(record.id, toRow(entity, record) as never);
		} catch (error) {
			// The error can quote the rejected value (page content): name it only.
			const reason = error instanceof Error ? error.name : 'unknown error';
			console.warn(
				`Failed to save a result of notion.${operation.id}: ${reason}`,
			);
		}
	}
}

export function createNotionOperation<Id extends NotionOperationId>(
	id: Id,
): NotionOperationEndpoint<Id> {
	return async (ctx, input) => {
		const validated = inputSchema(id).safeParse(input ?? {});
		if (!validated.success) {
			throw new Error(
				`Invalid Notion request for ${id}: ${describeIssues(id, validated.error.issues)}`,
			);
		}
		const fields = asRecord(validated.data) ?? {};
		const operation = notionOperation(id);
		const options = await requestOptions(operation, fields);
		const result = await sendNotionRequest<unknown>(
			ctx.key,
			options,
			NOTION_GENERATED_VERSION,
		);
		const parsed = outputSchema(id).safeParse(result);
		if (!parsed.success) {
			// Notion's description and its responses drift, and a write has
			// already landed: return what Notion sent and say what differed.
			console.warn(
				`Unexpected Notion response for ${id}: ${describeIssues(id, parsed.error.issues)}`,
			);
		}
		const response = parsed.success ? parsed.data : result;
		await persist(ctx, operation, fields, response);
		// Bodies can hold page content and files: log the route's ids only.
		// property_id can be a property's name, which is the caller's own text.
		const ids = Object.fromEntries(
			operation.fields
				.filter(
					([field, location]) => location === 'path' && field !== 'property_id',
				)
				.map(([field]) => [field, fields[field]]),
		);
		await logEventFromContext(ctx, `notion.${id}`, ids, 'completed');
		return response as NotionOperationOutputs[Id];
	};
}
