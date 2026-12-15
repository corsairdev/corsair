import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { BinaryResponse, FileInput } from 'corsair/http';
import { resolveFileInput, toFileOutput } from 'corsair/http';
import type { ZohoCliqRequest } from '../client';
import {
	makeZohoCliqHeaderPagedRequest,
	makeZohoCliqRequest,
	ZOHOCLIQ_UPLOAD_MAX_BYTES,
} from '../client';
import type { ZohoCliqContext } from '../index';
import type { ZohoCliqOperationDefinition } from './manifest';
import {
	customerMapKeys,
	getZohoCliqInputSchema,
	getZohoCliqOutputSchema,
	MASKED_KEY,
	maskedIssuePath,
	zohocliqInputFields,
	zohocliqOperationFor,
} from './openapi-schema';
import type {
	ZohoCliqOperationId,
	ZohoCliqOperationInputs,
	ZohoCliqOperationOutputs,
} from './operation-types';

export type ZohoCliqOperationEndpoint<Id extends ZohoCliqOperationId> =
	CorsairEndpoint<
		ZohoCliqContext,
		ZohoCliqOperationInputs[Id],
		ZohoCliqOperationOutputs[Id]
	>;

type Issue = {
	path: readonly PropertyKey[];
	message: string;
	code?: string;
	keys?: readonly string[];
};

/**
 * Issue paths and zod's messages, which name what was expected rather than the
 * value sent. Map keys (metadata keys) are masked, and so is every unknown key
 * the caller sent; the message lists the fields the operation takes instead.
 */
export function describeIssues(
	id: string,
	issues: readonly Issue[],
	mode: 'input' | 'output',
	limit: number,
): string {
	return issues
		.slice(0, limit)
		.map((issue) => {
			const where =
				maskedIssuePath(id, issue.path, mode) ||
				(mode === 'input' ? 'input' : 'response');
			const unknown = issue.keys?.length ?? 0;
			const message =
				issue.code === 'unrecognized_keys'
					? `${unknown} unknown field${unknown === 1 ? '' : 's'} (${Array(
							unknown,
						)
							.fill(MASKED_KEY)
							.join(', ')})${
							issue.path.length === 0 && mode === 'input'
								? `; this operation takes ${
										zohocliqInputFields(id)
											.map((field) => field.name)
											.join(', ') || 'no fields'
									}`
								: ''
						}`
					: issue.message;
			return `${where}: ${message}`;
		})
		.join('; ');
}

// `unknown` because a form value is a validated scalar, file, list or object.
function isFileValue(value: unknown): value is FileInput | Blob {
	if (typeof Blob !== 'undefined' && value instanceof Blob) return true;
	if (typeof value === 'string') return false;
	return (
		typeof value === 'object' &&
		value !== null &&
		!Array.isArray(value) &&
		('base64' in value || 'url' in value)
	);
}

/** Top-level input fields that hold a file. */
export function fileFields(
	operation: ZohoCliqOperationDefinition,
): Set<string> {
	const names = new Set<string>();
	const properties = operation.input.properties;
	if (typeof properties !== 'object' || properties === null) return names;
	for (const [name, schema] of Object.entries(properties)) {
		if (typeof schema !== 'object' || schema === null) continue;
		// `unknown` because a property schema is raw provider JSON Schema.
		const record = schema as Record<string, unknown>;
		const items = record.items as Record<string, unknown> | undefined;
		if (record.format === 'binary' || items?.format === 'binary') {
			names.add(name);
		}
	}
	return names;
}

// `unknown` because the value is a validated file input of any accepted form.
async function bytesOf(value: unknown, maxBytes = ZOHOCLIQ_UPLOAD_MAX_BYTES) {
	return resolveFileInput(value as FileInput, {
		maxBytes,
		fallbackName: 'file',
	});
}

/**
 * The multipart form for an upload route. Each file field is turned into bytes
 * with core's `resolveFileInput` (a public URL is downloaded, base64 is
 * decoded) before the form is built; a bare string in a file field is a URL.
 * Other values go as text (objects and lists as JSON).
 */
async function buildForm(
	operation: ZohoCliqOperationDefinition,
	// `unknown` because the body fields are validated per operation.
	body: Record<string, unknown>,
	wire: (name: string) => string,
): Promise<FormData> {
	const files = fileFields(operation);
	const form = new FormData();
	for (const [name, value] of Object.entries(body)) {
		if (value === undefined || value === null) continue;
		const key = wire(name);
		if (files.has(name)) {
			const list = Array.isArray(value) ? value : [value];
			for (const item of list) {
				if (isFileValue(item) || typeof item === 'string') {
					const resolved = await bytesOf(item, operation.maxUploadBytes);
					form.append(key, resolved.file, resolved.filename);
				}
			}
		} else if (Array.isArray(value)) {
			for (const item of value) {
				form.append(
					key,
					typeof item === 'object' ? JSON.stringify(item) : String(item),
				);
			}
		} else {
			form.append(
				key,
				typeof value === 'object' ? JSON.stringify(value) : String(value),
			);
		}
	}
	return form;
}

/** File extensions for the content types downloads come back as. */
const EXTENSIONS: Record<string, string> = {
	'application/pdf': 'pdf',
	'application/zip': 'zip',
	'application/json': 'json',
	'text/csv': 'csv',
	'text/plain': 'txt',
	'image/png': 'png',
	'image/jpeg': 'jpg',
	'image/webp': 'webp',
	'video/mp4': 'mp4',
};

/**
 * What to call a downloaded file, from the operation and the content type:
 */
export function fileNameFor(id: string, contentType?: string | null): string {
	const what = id
		.replace(/\./g, '-')
		.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);
	const type = (contentType ?? '').split(';')[0]?.trim().toLowerCase() ?? '';
	const extension = EXTENSIONS[type];
	return `zohocliq-${what}${extension ? `.${extension}` : ''}`;
}

/** Marks a 2xx that came back without a body. */
const EMPTY = Symbol('empty');

/**
 * The body of a route the spec documents as JSON or no body at all, read as
 * bytes: nothing (or whitespace) is a bodiless success, anything else must
 * be JSON. A body that isn't is an error, never a made-up success.
 */
// `unknown` because the value came from core's binary transport and is parsed by the output schema next.
export function decodeMaybeEmpty(id: string, value: unknown): unknown {
	if (!isBinaryResponse(value)) return value;
	const text = new TextDecoder().decode(value.bytes);
	if (text.trim().length === 0) return EMPTY;
	try {
		return JSON.parse(text);
	} catch {
		// The body itself stays out of the message: it can hold user data.
		throw new Error(`ZohoCliq ${id} answered with a body that is not JSON`);
	}
}

/**
 * A download's body is usable when it isn't empty or an HTML page (a login
 * page, a proxy error), unless the route documents HTML.
 */
export function isUsableFile(
	operation: ZohoCliqOperationDefinition,
	bytes: Uint8Array,
	contentType: string | null | undefined,
): boolean {
	const type = (contentType ?? '').split(';')[0]?.trim().toLowerCase() ?? '';
	if ((operation.fileTypes ?? []).some((t) => t.includes('html'))) return true;
	if (type.includes('html')) return false;
	// An empty file is a file when it comes back with a type the route
	// documents; an empty body without one is a proxy or a dropped answer.
	if (bytes.byteLength === 0) {
		return (operation.fileTypes ?? []).some(
			(t) => t.toLowerCase() === type && type !== '',
		);
	}
	const head = new TextDecoder()
		.decode(bytes.subarray(0, 1024))
		.replace(/^[\s﻿]+/, '');
	return !/^<(!doctype html|html)/i.test(head);
}

// `unknown` because the value came from core's binary transport.
function isBinaryResponse(value: unknown): value is BinaryResponse {
	return (
		typeof value === 'object' &&
		value !== null &&
		'bytes' in value &&
		value.bytes instanceof Uint8Array
	);
}

/**
 * Query values: lists repeat the key (or go out as one joined value where
 * the spec says `explode: false`), maps go out as `name[key]=value`.
 */
// `unknown` because query values are validated scalars, lists or maps.
export function queryValue(value: unknown, join?: string): unknown {
	if (Array.isArray(value) && join !== undefined) {
		return value.map(String).join(join);
	}
	if (Array.isArray(value)) {
		return value.map((item) =>
			typeof item === 'object' && item !== null ? JSON.stringify(item) : item,
		);
	}
	// A map goes through as is: core writes it as `name[key]=value` (deepObject).
	return value;
}

/**
 * A path value that may hold slashes (`downloads/report.pdf`): each segment is
 * encoded on its own, so the slashes stay and nothing else can change the
 * route. Empty, `.` and `..` segments are refused.
 */
export function encodeSlashPath(value: string): string {
	const segments = value.replace(/^\/+/, '').split('/');
	if (segments.some((part) => part === '' || part === '.' || part === '..')) {
		throw new Error('Invalid ZohoCliq file path');
	}
	return segments.map(encodeURIComponent).join('/');
}

/** `2026-12-15`, `2026-12-15T09:30`, `2026-12-15T09:30:00.123+05:30` and the like. */
const ISO_8601 =
	/^(\d{4})-(\d{2})-(\d{2})(?:[T ](\d{2}):(\d{2})(?::(\d{2})(?:\.(\d+))?)?(Z|[+-]\d{2}:?\d{2})?)?$/i;

/**
 * A time filter as the epoch milliseconds ZohoCliq reads: a whole number (or
 * a string of digits) goes as it is, and an ISO 8601 date or date-time is
 * converted. A date-time without an offset, and a bare date, are UTC. Returns
 * null for anything else, including a date that doesn't exist (02-30).
 */
// `unknown` because the value is a validated number or string of either form.
export function toEpochMillis(value: unknown): string | null {
	if (typeof value === 'number') {
		return Number.isSafeInteger(value) && value >= 0 ? String(value) : null;
	}
	if (typeof value !== 'string') return null;
	const text = value.trim();
	if (/^\d{1,16}$/.test(text)) return text;
	const match = ISO_8601.exec(text);
	if (!match) return null;
	const [, year, month, day, hour, minute, second, fraction, offset] = match;
	const date = new Date(Date.UTC(Number(year), Number(month) - 1, Number(day)));
	if (
		date.getUTCFullYear() !== Number(year) ||
		date.getUTCMonth() !== Number(month) - 1 ||
		date.getUTCDate() !== Number(day)
	) {
		return null;
	}
	// Check the clock as written, before the fraction is cut to milliseconds:
	// Date.parse accepts 24:00:00.000 (next midnight), which would turn an
	// invalid 24:00:00.0001 into a different day. Same for the offset.
	if (
		(hour !== undefined && Number(hour) > 23) ||
		(minute !== undefined && Number(minute) > 59) ||
		(second !== undefined && Number(second) > 59)
	) {
		return null;
	}
	if (offset && offset.toUpperCase() !== 'Z') {
		const digits = offset.replace(':', '');
		if (Number(digits.slice(1, 3)) > 23 || Number(digits.slice(3, 5)) > 59) {
			return null;
		}
	}
	const zone =
		!offset || offset.toUpperCase() === 'Z'
			? 'Z'
			: offset.includes(':')
				? offset
				: `${offset.slice(0, 3)}:${offset.slice(3)}`;
	const millis = Date.parse(
		`${year}-${month}-${day}T${hour ?? '00'}:${minute ?? '00'}:${second ?? '00'}.${(fraction ?? '').padEnd(3, '0').slice(0, 3)}${zone}`,
	);
	return Number.isNaN(millis) ? null : String(millis);
}

/** The longest next-page token passed back; anything longer is not one. */
const MAX_CURSOR_LENGTH = 8192;

/**
 * The next-page token from a paging header: null when the header is missing
 * or blank (the last page). A value with spaces or non-ASCII characters, or
 * one too long to be a token, is an error rather than a last page, so a
 * broken header never reads as "no more events".
 */
export function nextCursorFrom(
	id: string,
	header: string,
	raw: string | null,
): string | null {
	if (raw === null) return null;
	const value = raw.trim();
	if (value.length === 0) return null;
	if (value.length > MAX_CURSOR_LENGTH || !/^[\x21-\x7E]+$/.test(value)) {
		throw new Error(
			`ZohoCliq ${id} sent a ${header} header that is not a token`,
		);
	}
	return value;
}

/**
 * One endpoint per manifest operation. The caller passes one flat object;
 * each named field goes to the path, query string or a header as the spec
 * says, and everything else is the request body.
 */
export function createZohoCliqOperation<Id extends ZohoCliqOperationId>(
	id: Id,
): ZohoCliqOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = zohocliqOperationFor(id);
		const parsedInput = getZohoCliqInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for zohocliq ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		// Send what was validated, not the caller's object.
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid: Record<string, unknown> = { ...parsedInput.data };
		const fields = zohocliqInputFields(id);
		const wireNames = new Map(fields.map((field) => [field.name, field.wire]));
		const wire = (name: string) => wireNames.get(name) ?? name;

		const pathParameters: Record<string, string> = {};
		// `unknown` because query values are validated scalars or lists.
		const query: Record<string, unknown> = {};
		const headers: Record<string, string> = {};
		// `unknown` because a raw body is a validated JSON value or a file.
		let rawBody: unknown;
		for (const field of fields) {
			if (field.in === 'body') continue;
			const value = valid[field.name];
			delete valid[field.name];
			if (value === undefined) continue;
			if (field.in === 'rawBody') {
				rawBody = value;
				continue;
			}
			if (value === null) continue;
			switch (field.in) {
				case 'path':
					pathParameters[field.wire] = String(value);
					break;
				case 'header':
					headers[field.header ?? field.wire] = String(value);
					break;
				case 'query': {
					if (field.epochMs) {
						const millis = toEpochMillis(value);
						if (millis === null) {
							throw new Error(
								`Invalid input for zohocliq ${id}: ${field.name}: expected epoch milliseconds or an ISO 8601 date-time such as 2026-12-15T00:00:00Z`,
							);
						}
						query[field.wire] = millis;
						break;
					}
					query[field.wire] = queryValue(value, field.join);
					break;
				}
			}
		}
		// ZohoCliq refuses (or answers nothing for) a range that ends before it starts.
		const from = query.from_time;
		const to = query.to_time;
		if (
			typeof from === 'string' &&
			typeof to === 'string' &&
			fields.some((field) => field.epochMs) &&
			Number(from) >= Number(to)
		) {
			throw new Error(
				`Invalid input for zohocliq ${id}: from_time must be earlier than to_time`,
			);
		}

		// Slash-keeping values are encoded here, segment by segment, and sent
		// as they are; the route keeps its placeholder for error URLs.
		const rawPathValues = new Set<string>();
		for (const field of fields) {
			const value = pathParameters[field.wire];
			if (!field.slashes || value === undefined) continue;
			pathParameters[field.wire] = encodeSlashPath(value);
			rawPathValues.add(pathParameters[field.wire] as string);
		}

		const request: ZohoCliqRequest = {
			method: operation.method,
			path: operation.path,
			...(rawPathValues.size > 0 ? { rawPathValues } : {}),
			pathParameters,
			query,
			headers,
			// A route that may answer with no body is read as bytes: core turns
			// both an empty body and JSON it can't decode into `undefined`, and
			// only the second is an error.
			...(operation.emptyOk || operation.response === 'empty'
				? { responseType: 'binary' as const }
				: {}),
			...(operation.timeoutMs ? { timeoutMs: operation.timeoutMs } : {}),
			...(operation.singleAttempt ? { singleAttempt: true } : {}),
			sensitive: customerMapKeys(operation.input, parsedInput.data),
			sensitiveInput: parsedInput.data,
		};
		// Fields the vendor sets itself never go back, even when the caller passes an object it read.
		for (const name of operation.serverSetFields ?? []) delete valid[name];
		// `unknown` because each body field keeps its validated type.
		const body: Record<string, unknown> = {};
		for (const [name, value] of Object.entries(valid)) {
			if (value !== undefined) body[wire(name)] = value;
		}
		if (operation.request === 'json') {
			request.body = operation.bodyField ? rawBody : body;
		} else if (operation.request === 'multipart') {
			request.body = await buildForm(operation, valid, wire);
		} else if (operation.request === 'form') {
			const form = new URLSearchParams();
			for (const [name, value] of Object.entries(body)) {
				if (value === null) continue;
				form.append(
					name,
					typeof value === 'object' ? JSON.stringify(value) : String(value),
				);
			}
			request.body = form.toString();
			request.mediaType = 'application/x-www-form-urlencoded';
		} else if (operation.request === 'binary') {
			const resolved = await bytesOf(rawBody, operation.maxUploadBytes);
			request.body = resolved.file;
			request.mediaType = operation.bodyMediaType;
		}

		// `unknown` because the response is untrusted until the output schema parses it.
		let response: unknown;
		if (operation.response === 'file') {
			request.responseType = 'binary';
			const binary = await makeZohoCliqRequest(ctx, request);
			if (!isBinaryResponse(binary))
				throw new Error('ZohoCliq returned no file');
			if (!isUsableFile(operation, binary.bytes, binary.contentType)) {
				throw new Error(`ZohoCliq ${id} answered without a file`);
			}
			response = toFileOutput(binary.bytes, binary.contentType, {
				filename: fileNameFor(id, binary.contentType),
			});
		} else if (operation.response === 'text') {
			request.responseType = 'binary';
			request.headers = {
				Accept: 'text/plain, text/markdown, */*',
				...headers,
			};
			const binary = await makeZohoCliqRequest(ctx, request);
			if (!isBinaryResponse(binary))
				throw new Error('ZohoCliq returned no body');
			// A text route answers text; an HTML page is a proxy or login page.
			const type = (binary.contentType ?? '').toLowerCase();
			if (!type.startsWith('text/') || type.startsWith('text/html')) {
				throw new Error(
					`ZohoCliq ${id} answered with ${type || 'no content type'}, not text`,
				);
			}
			response = {
				text: new TextDecoder().decode(binary.bytes),
				contentType: binary.contentType ?? null,
			};
		} else if (operation.response === 'empty') {
			// The spec documents no body, so the 2xx status is the answer. A body
			// is still read: JSON is fine, but bytes that aren't JSON point at
			// something other than ZohoCliq (a proxy page) and throw instead of
			// counting as a success.
			decodeMaybeEmpty(id, await makeZohoCliqRequest(ctx, request));
			response = { success: true };
		} else if (operation.headerCursor) {
			const paging = operation.headerCursor;
			const page = await makeZohoCliqHeaderPagedRequest(
				ctx,
				request,
				paging.header,
			);
			response = {
				[paging.items]: page.body,
				nextCursor: nextCursorFrom(id, paging.header, page.header),
			};
		} else {
			let result = await makeZohoCliqRequest(ctx, request);
			// Core hands back a non-JSON body as a string; an HTML page there is a
			// proxy or login page, never a ZohoCliq answer.
			if (typeof result === 'string' && /^\s*<(!doctype|html)/i.test(result)) {
				throw new Error(`ZohoCliq ${id} answered with an HTML page, not JSON`);
			}
			if (operation.emptyOk) {
				result = decodeMaybeEmpty(id, result);
			}
			if (result === undefined)
				throw new Error(`${id} returned no JSON response`);
			response = result === EMPTY ? { success: true } : result;
		}

		// The output schema is built from the documented response; a body that
		// doesn't match it is an error, never replaced with a default.
		const parsedOutput = getZohoCliqOutputSchema(id).safeParse(response);
		if (!parsedOutput.success) {
			throw new Error(
				`ZohoCliq ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
			);
		}

		// Log the operation ID without attaching request or response data.
		await logEventFromContext(
			ctx,
			'zohocliq.operation',
			{ operationId: id },
			'completed',
		);
		return parsedOutput.data as ZohoCliqOperationOutputs[Id];
	};
}
