import type { CorsairEndpoint } from 'corsair/core';
import { asRecord, logEventFromContext } from 'corsair/core';
import type { BinaryResponse, FileInput } from 'corsair/http';
import { resolveFileInput, toFileOutput } from 'corsair/http';
import type { NeonRequestOptions } from '../client';
import { makeNeonRequest } from '../client';
import type { NeonContext } from '../index';
import { syncNeonOperationResult } from './cache';
import type {
	NeonOperationId,
	NeonOperationInputs,
	NeonOperationOutputs,
} from './generated/operation-types';
import type { NeonOperationSpec } from './manifest';
import { neonOperationSpec } from './manifest';
import { inputSchema, outputSchema } from './openapi-schema';

/**
 * The input shape every Neon operation took before 0.2: its request body under
 * `body` and its query under `query`. Still accepted (unwrapLegacyInput moves
 * each key to its field), so callers written against it keep compiling.
 * The wrapped values are `unknown` because each key's type depends on the
 * operation; the flat input schema checks them once unwrapped.
 */
export type NeonLegacyInput<T> = Partial<T> & {
	body?: Record<string, unknown>;
	query?: Record<string, unknown>;
};

export type NeonOperationEndpoint<Id extends NeonOperationId> = CorsairEndpoint<
	NeonContext,
	NeonOperationInputs[Id] | NeonLegacyInput<NeonOperationInputs[Id]>,
	NeonOperationOutputs[Id]
>;

/** Neon takes function bundles up to 50 MB. */
const MAX_UPLOAD_BYTES = 50 * 1024 * 1024;

/**
 * Each path value fills exactly one path segment, so `../api_keys` can't
 * reach a route other than the one whose permission was checked. `raw` is
 * `unknown` because path values are strings or integers (API key ids)
 * depending on the route; each is already validated by its input schema.
 */
export function encodeNeonPathValue(name: string, raw: unknown): string {
	const value = String(raw);
	if (value === '' || value === '.' || value === '..') {
		throw new Error(`Invalid Neon path value: ${name}`);
	}
	return encodeURIComponent(value);
}

/**
 * Whether two input values are the same: JSON-like values by content, keys
 * in any order; anything else (a Blob or File upload) only when it is the
 * same object, since its contents can't be compared here. Values are
 * `unknown` because they are the caller's input before validation.
 */
export function sameValue(a: unknown, b: unknown): boolean {
	if (a === b) return true;
	if (Array.isArray(a) || Array.isArray(b)) {
		return (
			Array.isArray(a) &&
			Array.isArray(b) &&
			a.length === b.length &&
			a.every((item, index) => sameValue(item, b[index]))
		);
	}
	const plain = (value: unknown): value is Record<string, unknown> =>
		typeof value === 'object' &&
		value !== null &&
		Object.getPrototypeOf(value) === Object.prototype;
	if (!plain(a) || !plain(b)) return false;
	const keys = Object.keys(a);
	return (
		keys.length === Object.keys(b).length &&
		keys.every((key) => Object.hasOwn(b, key) && sameValue(a[key], b[key]))
	);
}

/**
 * Before 0.2 every Neon operation took its request body as `body` and its
 * query as `query`. Those wrappers still work: each key moves to the field
 * that carries it on the wire, unless the caller also set that field.
 */
export function unwrapLegacyInput(
	operation: NeonOperationSpec,
	input: Record<string, unknown>,
): Record<string, unknown> {
	const body = asRecord(input.body);
	const query = asRecord(input.query);
	if (!body && !query) return input;
	const result: Record<string, unknown> = Object.fromEntries(
		Object.entries(input).filter(
			([key]) => !(key === 'body' && body) && !(key === 'query' && query),
		),
	);
	for (const [field, location, wire] of operation.fields) {
		const source =
			location === 'body' || location === 'form' || location === 'root'
				? body
				: location === 'query' || location === 'csv'
					? query
					: undefined;
		if (source && wire in source) {
			if (
				result[field] !== undefined &&
				!sameValue(result[field], source[wire])
			) {
				// Two different values for one field: refuse rather than pick one.
				throw new Error(
					`Invalid Neon request for ${operation.id}: ${field} is set both at the top level and in ${location === 'query' || location === 'csv' ? 'query' : 'body'}, with different values.`,
				);
			}
			result[field] = source[wire];
		}
	}
	// A legacy body or query key the operation doesn't take stays where it
	// was, so validation names it rather than dropping it.
	if (body && Object.keys(body).some((key) => !hasWire(operation, key, 'body')))
		result.body = body;
	if (
		query &&
		Object.keys(query).some((key) => !hasWire(operation, key, 'query'))
	)
		result.query = query;
	return result;
}

function hasWire(
	operation: NeonOperationSpec,
	wire: string,
	kind: 'body' | 'query',
): boolean {
	const locations =
		kind === 'body' ? ['body', 'form', 'root'] : ['query', 'csv'];
	return operation.fields.some(
		([, location, name]) => name === wire && locations.includes(location),
	);
}

// The values here are `unknown` on purpose: they come from input that
// inputSchema(id) has already validated, and their types differ per operation
// (generated/operation-types.ts holds them). This builder only places each
// value where Neon reads it; it never inspects one.
async function requestOptions(
	operation: NeonOperationSpec,
	input: Record<string, unknown>,
): Promise<{ url: string; options: NeonRequestOptions }> {
	const query: Record<string, unknown> = {};
	const body: Record<string, unknown> = {};
	const formData: Record<string, unknown> = {};
	const headers: Record<string, string> = {};
	let root: unknown;
	let url = operation.path;
	for (const [field, location, wire] of operation.fields) {
		const value = input[field];
		if (value === undefined) continue;
		switch (location) {
			case 'path':
				url = url.replace(`{${wire}}`, encodeNeonPathValue(wire, value));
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
					operation.input.properties?.[field]?.format === 'binary'
						? (
								await resolveFileInput(value as FileInput, {
									maxBytes: MAX_UPLOAD_BYTES,
								})
							).file
						: typeof value === 'string'
							? value
							: JSON.stringify(value);
				break;
		}
	}
	const options: NeonRequestOptions = {
		method: operation.method,
		...(Object.keys(query).length ? { query } : {}),
		...(Object.keys(headers).length ? { headers } : {}),
	};
	if (operation.request === 'json') {
		options.body = root === undefined ? body : root;
	} else if (operation.request === 'multipart') {
		options.formData = formData;
	}
	return { url, options };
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

/** Maps whose keys are the caller's own (settings, annotations, env vars). */
const MAPS = new Set(['value', 'settings', 'env', 'environment', 'metadata']);

/**
 * Where an issue is, without the caller's own keys: a path stops at a map or
 * at the first key that isn't a field name.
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
			const accepted = neonOperationSpec(id).fields.map(([field]) => field);
			return `${unknown}; ${id} takes ${accepted.join(', ') || 'no fields'}`;
		})
		.join('; ');
}

/** The route's ids for the event log; bodies can hold passwords and SQL. */
function loggedIds(
	operation: NeonOperationSpec,
	fields: Record<string, unknown>,
): Record<string, unknown> {
	return Object.fromEntries(
		operation.fields
			.filter(([, location]) => location === 'path')
			.map(([field]) => [field, fields[field]]),
	);
}

export function createNeonOperation<Id extends NeonOperationId>(
	id: Id,
): NeonOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = neonOperationSpec(id);
		const raw = unwrapLegacyInput(operation, asRecord(input) ?? {});
		const validated = inputSchema(id).safeParse(raw);
		if (!validated.success) {
			throw new Error(
				`Invalid Neon request for ${id}: ${describeIssues(id, validated.error.issues)}`,
			);
		}
		const fields = asRecord(validated.data) ?? {};
		const { url, options } = await requestOptions(operation, fields);
		let result: NeonOperationOutputs[Id];
		if (operation.response === 'file') {
			// A storage object: read as bytes (text would mangle a binary file)
			// and returned as core's file output, inline or as a Files id.
			const binary = await makeNeonRequest<BinaryResponse>(url, ctx.key, {
				...options,
				responseType: 'binary',
			});
			const key = String(fields.object_key ?? '');
			result = toFileOutput(binary.bytes, binary.contentType, {
				filename: key.split('/').pop() || undefined,
			}) as NeonOperationOutputs[Id];
		} else {
			// `unknown` until outputSchema(id) has checked it, just below.
			const raw = await makeNeonRequest<unknown>(url, ctx.key, options);
			const parsed = outputSchema(id).safeParse(raw);
			if (!parsed.success) {
				// Neon's description and its responses drift, and a write has
				// already landed: return what Neon sent and say what differed.
				console.warn(
					`Unexpected Neon response for ${id}: ${describeIssues(id, parsed.error.issues)}`,
				);
			}
			result = (parsed.success ? parsed.data : raw) as NeonOperationOutputs[Id];
		}
		const name = id.slice(id.indexOf('.') + 1);
		await syncNeonOperationResult(ctx, name, operation.method, fields, result);
		// the api call already succeeded, so a local event-store failure must
		// not surface to the caller as an endpoint error
		try {
			await logEventFromContext(
				ctx,
				`neon.${id}`,
				loggedIds(operation, fields),
				'completed',
			);
		} catch (error) {
			console.warn(`[neon] failed to log ${id}:`, error);
		}
		return result;
	};
}
