import type { CorsairEndpoint } from 'corsair/core';
import { asRecord, logEventFromContext } from 'corsair/core';
import type {
	ApiRequestOptions,
	BinaryResponse,
	FileInput,
} from 'corsair/http';
import { resolveFileInput, toFileOutput } from 'corsair/http';
import { sendNinoxRequest } from '../client';
import type { NinoxContext } from '../index';
import { resolveWorkspaceId } from './call';
import type {
	NinoxOperationId,
	NinoxOperationInputs,
	NinoxOperationOutputs,
} from './generated/operation-types';
import type { NinoxOperation } from './manifest';
import { ninoxOperation } from './manifest';
import { inputSchema, outputSchema } from './openapi-schema';

export type NinoxOperationEndpoint<Id extends NinoxOperationId> =
	CorsairEndpoint<
		NinoxContext,
		NinoxOperationInputs[Id],
		NinoxOperationOutputs[Id]
	>;

/** Ninox takes a CSV import of up to 50 MB in one request. */
const MAX_UPLOAD_BYTES = 50 * 1024 * 1024;

/** Report templates and XLSX exports come back whole up to this size. */
const MAX_DOWNLOAD_BYTES = 25 * 1024 * 1024;

/**
 * Each path value fills exactly one path segment, so `../webhooks` can't reach
 * a route other than the one whose permission was checked. Module, table and
 * field names can hold spaces or an ampersand; they are encoded like any
 * other value.
 */
// unknown: a validated input value whose type differs per route (a name, an
// id or a number); it is only turned into a string here.
export function encodeNinoxPathValue(name: string, raw: unknown): string {
	const value = String(raw);
	if (value === '' || value === '.' || value === '..') {
		throw new Error(`Invalid Ninox path value: ${name}`);
	}
	return encodeURIComponent(value);
}

// The values here are `unknown` on purpose: they come from input that
// inputSchema(id) has already validated, and their types differ per operation
// (generated/operation-types.ts holds them). This builder only places each
// value where Ninox reads it; it never inspects one.
async function requestOptions(
	operation: NinoxOperation,
	input: Record<string, unknown>,
	workspaceId: string,
): Promise<ApiRequestOptions> {
	const query: Record<string, unknown> = {};
	const body: Record<string, unknown> = {};
	const formData: Record<string, unknown> = {};
	const headers: Record<string, string> = {};
	let root: unknown;
	let url = operation.path.replace(
		'{workspaceId}',
		encodeNinoxPathValue('workspaceId', workspaceId),
	);
	for (const [field, location, wire] of operation.fields) {
		const value = input[field];
		if (value === undefined) continue;
		switch (location) {
			case 'workspace':
				break;
			case 'path':
				url = url.replace(`{${wire}}`, encodeNinoxPathValue(wire, value));
				break;
			case 'query':
				query[wire] = value;
				break;
			case 'csv':
				query[wire] = Array.isArray(value) ? value.join(',') : value;
				break;
			case 'header':
				headers[wire] = String(value);
				break;
			case 'body':
				body[wire] = value;
				break;
			case 'root':
				root = value;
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
	const base: ApiRequestOptions = {
		method: operation.method,
		url,
		query,
		...(Object.keys(headers).length ? { headers } : {}),
		...(operation.response === 'file' ? { responseType: 'binary' } : {}),
	};
	switch (operation.request) {
		case 'json':
			return {
				...base,
				body: root === undefined ? body : root,
				mediaType: 'application/json',
			};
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
const NAMED_SEGMENT = /^(?:\d+|[a-zA-Z][a-zA-Z0-9_]*)$/;

/** Maps whose keys are the caller's own (record values, labels per language, sample rows). */
const MAPS = new Set(['values', 'labels', 'data', 'rows', 'headers']);

/**
 * Where an issue is, without the caller's own keys: a path stops at a map or
 * at the first key that isn't a field name, since record values can hold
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
			const accepted = ninoxOperation(id).fields.map(([field]) => field);
			return `${unknown}; ${id} takes ${accepted.join(', ') || 'no fields'}`;
		})
		.join('; ');
}

/**
 * The route's ids for the event log: module, table, field and object names
 * and ids. Bodies hold record values and scripts, so they are never logged.
 */
function loggedIds(
	operation: NinoxOperation,
	fields: Record<string, unknown>,
	workspaceId: string,
): Record<string, unknown> {
	return {
		workspaceId,
		...Object.fromEntries(
			operation.fields
				// A template's file name is the customer's own, so it stays out.
				.filter(
					([field, location]) => location === 'path' && field !== 'fileName',
				)
				.map(([field]) => [field, fields[field]]),
		),
	};
}

/** The name a downloaded file goes by: the template's own, or the view's. */
function downloadName(
	id: string,
	fields: Record<string, unknown>,
): string | undefined {
	if (typeof fields.fileName === 'string') return fields.fileName;
	if (id === 'views.exportXlsx' && fields.viewId !== undefined)
		return `view-${String(fields.viewId)}.xlsx`;
	return undefined;
}

function isBinaryResponse(value: unknown): value is BinaryResponse {
	const record = asRecord(value);
	return record?.bytes instanceof Uint8Array;
}

export function createNinoxOperation<Id extends NinoxOperationId>(
	id: Id,
): NinoxOperationEndpoint<Id> {
	return async (ctx, input) => {
		const validated = inputSchema(id).safeParse(input ?? {});
		if (!validated.success) {
			throw new Error(
				`Invalid Ninox request for ${id}: ${describeIssues(id, validated.error.issues)}`,
			);
		}
		const fields = asRecord(validated.data) ?? {};
		const operation = ninoxOperation(id);
		const workspaceId = await resolveWorkspaceId(
			ctx,
			typeof fields.workspaceId === 'string' ? fields.workspaceId : undefined,
		);
		const options = await requestOptions(operation, fields, workspaceId);
		// `unknown` until outputSchema(id) has checked it, just below.
		const result = await sendNinoxRequest(ctx.key, options);
		let response: unknown;
		if (operation.response === 'file') {
			if (!isBinaryResponse(result)) {
				throw new Error(`Expected a file from Ninox for ${id}`);
			}
			response = toFileOutput(result.bytes, result.contentType, {
				maxBytes: MAX_DOWNLOAD_BYTES,
				filename: downloadName(id, fields),
			});
		} else if (operation.response === 'empty') {
			// A 204: any other status already threw.
			response = { deleted: true };
		} else {
			const parsed = outputSchema(id).safeParse(result);
			if (!parsed.success) {
				// Ninox's description and its responses can drift, and a write has
				// already landed: return what Ninox sent and say what differed.
				console.warn(
					`Unexpected Ninox response for ${id}: ${describeIssues(id, parsed.error.issues)}`,
				);
			}
			response = parsed.success ? parsed.data : result;
		}
		await logEventFromContext(
			ctx,
			`ninox.${id}`,
			loggedIds(operation, fields, workspaceId),
			'completed',
		);
		return response as NinoxOperationOutputs[Id];
	};
}
