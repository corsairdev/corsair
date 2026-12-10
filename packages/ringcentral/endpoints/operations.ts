import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { BinaryResponse, FileInput } from 'corsair/http';
import { resolveFileInput, toFileOutput } from 'corsair/http';
import type { RingCentralRequest } from '../client';
import {
	makeRingCentralRequest,
	RINGCENTRAL_MEDIA_BASE,
	RINGCENTRAL_MEDIA_OPERATIONS,
	RINGCENTRAL_RETRYABLE_POSTS,
	RINGCENTRAL_UPLOAD_MAX_BYTES,
} from '../client';
import type { RingCentralContext } from '../index';
import type { RingCentralOperationDefinition } from './manifest';
import { ringcentralDefinitions } from './manifest';
import {
	getRingCentralInputSchema,
	getRingCentralOutputSchema,
	getRingCentralResponseBodySchema,
	maskedIssuePath,
	ringcentralInputFields,
	ringcentralOmittedFields,
	ringcentralOperationFor,
	withoutRingCentralFields,
} from './openapi-schema';
import type {
	RingCentralOperationId,
	RingCentralOperationInputs,
	RingCentralOperationOutputs,
} from './operation-types';

export type RingCentralOperationEndpoint<Id extends RingCentralOperationId> =
	CorsairEndpoint<
		RingCentralContext,
		RingCentralOperationInputs[Id],
		RingCentralOperationOutputs[Id]
	>;

type Issue = {
	path: readonly PropertyKey[];
	message: string;
	code?: string;
	keys?: readonly string[];
};

/**
 * Issue paths and zod's messages, which name what was expected rather than the
 * value sent (zod 4 never quotes the received value). Map keys (metadata keys) are masked, and so is every unknown key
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
					? `${unknown} unknown field${unknown === 1 ? '' : 's'}${
							issue.path.length === 0 && mode === 'input'
								? `; this operation takes ${
										ringcentralInputFields(id)
											.map((field) => field.name)
											.join(', ') || 'no fields'
									}`
								: ''
						}`
					: issue.message ||
						(issue.code ?? 'invalid value').replaceAll('_', ' ');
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
	operation: RingCentralOperationDefinition,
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
async function bytesOf(value: unknown) {
	return resolveFileInput(value as FileInput, {
		maxBytes: RINGCENTRAL_UPLOAD_MAX_BYTES,
		fallbackName: 'file',
	});
}

/**
 * The multipart form for an upload route, built the way RingCentral's own SDK
 * builds it (ringcentral-extensible `packages/core/src/Utils.ts:48-88`,
 * `getFormData`): every field that is not a file goes as JSON in one leading
 * part named `request.json` (filename `request.json`, `application/json`), and
 * each file goes as its own part named after its field, one part per file in
 * a list. Each file is turned into bytes with core's `resolveFileInput` (a
 * public URL is downloaded, base64 is decoded); a bare string in a file field
 * is a URL.
 */
async function buildForm(
	operation: RingCentralOperationDefinition,
	// `unknown` because the body fields are validated per operation.
	body: Record<string, unknown>,
): Promise<{ body: FormData; json: Record<string, unknown> }> {
	const files = fileFields(operation);
	// `unknown` because each field keeps its validated type in the JSON part.
	const json: Record<string, unknown> = {};
	const parts: Array<{ key: string; file: Blob; filename: string }> = [];
	for (const [name, value] of Object.entries(body)) {
		if (value === undefined || value === null) continue;
		if (!files.has(name)) {
			json[name] = value;
			continue;
		}
		const list = Array.isArray(value) ? value : [value];
		for (const item of list) {
			if (isFileValue(item) || typeof item === 'string') {
				const resolved = await bytesOf(item);
				parts.push({
					key: name,
					file: resolved.file,
					filename: resolved.filename,
				});
			}
		}
	}
	const form = new FormData();
	if (Object.keys(json).length > 0) {
		form.append(
			'request.json',
			new Blob([JSON.stringify(json)], { type: 'application/json' }),
			'request.json',
		);
	}
	for (const part of parts) form.append(part.key, part.file, part.filename);
	return { body: form, json };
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
 * `ringcentral-callRecordings-download.zip`.
 */
export function fileNameFor(id: string, contentType?: string | null): string {
	const what = id
		.replace(/\./g, '-')
		.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);
	const type = (contentType ?? '').split(';')[0]?.trim().toLowerCase() ?? '';
	const extension = EXTENSIONS[type];
	return `ringcentral-${what}${extension ? `.${extension}` : ''}`;
}

/**
 * Bulk deletes that act on whatever their filter matches. Every filter is
 * optional in the spec, and RingCentral reads a missing `dateTo` as "now"
 * and a missing `type` as `All`: an empty filter would erase the whole call
 * log or message store (and the forwarding list's empty `records` is not
 * documented). One of these must be given (Y92);
 * unknown filter names are already refused by the strict input schema.
 */
export const RINGCENTRAL_BULK_FILTERS: Readonly<
	Record<string, readonly string[]>
> = {
	'callLog.deleteMany': ['dateTo'],
	'messages.deleteMany': ['conversationId', 'dateTo'],
	'forwardingNumbers.deleteMany': ['records'],
};

// `unknown` because the validated input holds each operation's own field types.
function refuseEmptyFilter(id: string, valid: Record<string, unknown>): void {
	const filters = RINGCENTRAL_BULK_FILTERS[id];
	if (!filters) return;
	const given = filters.some((name) => {
		const value = valid[name];
		if (Array.isArray(value)) return value.length > 0;
		return typeof value === 'string' ? value.trim() !== '' : value != null;
	});
	if (!given) {
		throw new Error(
			`Invalid input for ringcentral ${id}: give ${filters.map((name) => `\`${name}\``).join(' or ')}; an empty filter matches every record`,
		);
	}
}

/** A JSON route's 2xx body, read as bytes and decoded once. */
export type RingCentralAnswer =
	| { kind: 'empty' }
	// `unknown` because the decoded JSON is untrusted until the output schema parses it.
	| { kind: 'json'; value: unknown }
	| { kind: 'html' }
	| { kind: 'text'; text: string };

/**
 * Decodes a JSON route's body. Every JSON route is read as bytes: core turns
 * an empty body and JSON it can't decode both into `undefined`, and would
 * hand back SCIM's `application/scim+json` as text. Nothing (or whitespace)
 * is a bodiless success on every route (Y105); otherwise the bytes are
 * parsed once, so a JSON string body stays a string.
 */
// `unknown` because the value comes from core's binary transport.
export function decodeRingCentralAnswer(value: unknown): RingCentralAnswer {
	if (value === undefined || value === null) return { kind: 'empty' };
	const text = isBinaryResponse(value)
		? new TextDecoder().decode(value.bytes)
		: typeof value === 'string'
			? value
			: undefined;
	// Core already decoded it (a caller that didn't ask for bytes).
	if (text === undefined) return { kind: 'json', value };
	if (text.trim().length === 0) return { kind: 'empty' };
	try {
		return { kind: 'json', value: JSON.parse(text) };
	} catch {
		return /^\s*<(!doctype|html)/i.test(text)
			? { kind: 'html' }
			: { kind: 'text', text };
	}
}

/**
 * A download's body is usable when it isn't empty or an HTML page (a login
 * page, a proxy error), unless the route documents HTML.
 */
export function isUsableFile(
	operation: RingCentralOperationDefinition,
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

const documentedValueCache = new Map<
	string,
	ReadonlyMap<string, ReadonlySet<string>>
>();

/**
 * Per input field (by name, at any depth), the values it only takes from a
 * documented list (its enums and constants: `SMS`, `Inbound`,
 * `ReadMessages`) and its documented default. They are not user data, so an
 * error that quotes one back keeps it when it was sent under that field
 * (RingCentral's reason names the value it refused); the same text sent under
 * any other field (a `pageToken` of `now`) is scrubbed like everything else.
 */
export function ringcentralDocumentedValues(
	id: string,
): ReadonlyMap<string, ReadonlySet<string>> {
	const cached = documentedValueCache.get(id);
	if (cached) return cached;
	const found = new Map<string, Set<string>>();
	const note = (field: string | undefined, value: unknown) => {
		if (field === undefined || typeof value !== 'string') return;
		const values = found.get(field) ?? new Set<string>();
		values.add(value);
		found.set(field, values);
	};
	// A definition read under a field once gives the same values again.
	const seen = new Set<string>();
	// `unknown` because the manifest's JSON Schema nodes are free-form.
	const visit = (node: unknown, depth: number, field: string | undefined) => {
		if (depth > 64 || !node || typeof node !== 'object') return;
		if (Array.isArray(node)) {
			for (const item of node) visit(item, depth + 1, field);
			return;
		}
		const record = node as Record<string, unknown>;
		const reference = record.$ref;
		if (typeof reference === 'string') {
			const visitKey = `${reference}\n${field ?? ''}`;
			if (!seen.has(visitKey)) {
				seen.add(visitKey);
				visit(ringcentralDefinitions[reference], depth + 1, field);
			}
		}
		if (Array.isArray(record.enum)) {
			for (const value of record.enum) note(field, value);
		}
		note(field, record.const);
		// A documented default (`~` for the current account, `v1.0`) is the
		// vendor's value, not the caller's.
		note(field, record.default);
		for (const [key, value] of Object.entries(record)) {
			if (key === 'enum' || key === 'example' || key === 'default') continue;
			if (key === 'properties' && value && typeof value === 'object') {
				for (const [name, inner] of Object.entries(value)) {
					visit(inner, depth + 1, name);
				}
				continue;
			}
			visit(value, depth + 1, field);
		}
	};
	visit(ringcentralOperationFor(id).input, 0, undefined);
	documentedValueCache.set(id, found);
	return found;
}

/** The one host `media.download` sends the access token to. */
const MEDIA_HOST = new URL(RINGCENTRAL_MEDIA_BASE).host;

/**
 * The link `media.download` fetches: https on RingCentral's media host, no
 * port or user info, since the call carries the account's access token. The
 * message never repeats the link (it can name a recording or an export).
 */
// `unknown` because the value is the validated input's `url` field.
export function ringcentralMediaLink(value: unknown): URL {
	let link: URL | undefined;
	try {
		link = typeof value === 'string' ? new URL(value) : undefined;
	} catch {
		link = undefined;
	}
	if (!link) {
		throw new Error(
			'Invalid input for ringcentral media.download: url: expected a link',
		);
	}
	if (
		link.protocol !== 'https:' ||
		link.host !== MEDIA_HOST ||
		link.username !== '' ||
		link.password !== ''
	) {
		throw new Error(
			`Invalid input for ringcentral media.download: url: only links on ${RINGCENTRAL_MEDIA_BASE} are fetched, since the access token is sent with the call`,
		);
	}
	return link;
}

/**
 * A link's query string as request values; a repeated name becomes a list,
 * in order. The record has no prototype, so a name such as `constructor` or
 * `toString` is an ordinary parameter.
 */
export function queryOf(link: URL): Record<string, string | string[]> {
	const query: Record<string, string | string[]> = Object.create(null);
	for (const [name, value] of link.searchParams) {
		const seen = query[name];
		if (seen === undefined) query[name] = value;
		else if (Array.isArray(seen)) seen.push(value);
		else query[name] = [seen, value];
	}
	return query;
}

/**
 * One endpoint per manifest operation. The caller passes one flat object;
 * each named field goes to the path, query string or a header as the spec
 * says, and everything else is the request body.
 */
export function createRingCentralOperation<Id extends RingCentralOperationId>(
	id: Id,
): RingCentralOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = ringcentralOperationFor(id);
		const parsedInput = getRingCentralInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for ringcentral ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		// Send what was validated, not the caller's object.
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid: Record<string, unknown> = { ...parsedInput.data };
		refuseEmptyFilter(id, valid);
		const fields = ringcentralInputFields(id);

		const pathParameters: Record<string, string> = {};
		// `unknown` because query values are validated scalars or lists.
		const query: Record<string, unknown> = {};
		const headers: Record<string, string> = {};
		for (const field of fields) {
			if (field.in === 'body') continue;
			const value = valid[field.name];
			delete valid[field.name];
			if (value === undefined) continue;
			if (value === null) continue;
			switch (field.in) {
				case 'path':
					pathParameters[field.name] = String(value);
					break;
				case 'header':
					headers[field.header ?? field.name] = String(value);
					break;
				case 'query':
					query[field.name] = queryValue(value, field.join);
					break;
			}
		}

		const request: RingCentralRequest = {
			method: operation.method,
			path: operation.path,
			pathParameters,
			query,
			headers,
			documented: ringcentralDocumentedValues(id),
			// Every answer is read as bytes and decoded here
			// (`decodeRingCentralAnswer`): an empty body and JSON core can't
			// decode would both come back as `undefined`.
			responseType: 'binary',
			// Recordings, greetings, prompts, images and attachments come from the media host.
			...(RINGCENTRAL_MEDIA_OPERATIONS.has(id) ? { media: true } : {}),
			retryable:
				operation.method === 'GET' || RINGCENTRAL_RETRYABLE_POSTS.has(id),
			...(operation.rateGroup ? { rateGroup: operation.rateGroup } : {}),
		};
		if (id === 'media.download') {
			// The route takes no body, so `url` goes nowhere else.
			const link = ringcentralMediaLink(valid.url);
			request.path = link.pathname;
			request.query = queryOf(link);
			request.media = true;
			// The link's path can name a recording or an export: an error names
			// neither, and drops its id-like parts if RingCentral quotes them.
			request.errorRoute = '/[REDACTED]';
			request.sensitive = [
				...link.pathname
					.split('/')
					.map((part) => {
						try {
							return decodeURIComponent(part);
						} catch {
							return part;
						}
					})
					.filter((part) => /\d/.test(part)),
				// Core replaces a query value such as `access_token` on the error
				// before the plugin reads it, so the link's own values are kept
				// here to scrub from the error body.
				...link.searchParams.values(),
			];
		}
		// Fields the vendor sets itself never go back, even when the caller passes an object it read.
		for (const name of operation.serverSetFields ?? []) delete valid[name];
		// A body field whose name is also a path value's (the bridged call's
		// `telephonySessionId`) has its own input name and is sent as `wire`.
		const wire = new Map(
			fields.flatMap((field) =>
				field.in === 'body' && field.wire ? [[field.name, field.wire]] : [],
			),
		);
		// `unknown` because each body field keeps its validated type.
		const body: Record<string, unknown> = {};
		for (const [name, value] of Object.entries(valid)) {
			if (value !== undefined) body[wire.get(name) ?? name] = value;
		}
		if (operation.request === 'json') {
			request.body = body;
		} else if (operation.request === 'multipart') {
			const form = await buildForm(operation, body);
			request.body = form.body;
			// The error scrubber reads text parts and file names, not the JSON
			// part's bytes, so it gets the JSON part's fields by name.
			request.formJson = form.json;
		}

		// A write RingCentral answered with a 2xx has landed: an answer of
		// another shape (a body where none is documented, text, an HTML page,
		// data the schema doesn't know) comes back instead of an error that
		// invites a second send (Y90). Reads still refuse it. The answer loses
		// the same fields a parsed one does (`x-corsair-omit`: passwords, join
		// links, PubNub keys) before it is returned (Y110), and comes back as
		// `{ landed: true, note, answer }`, so it never reads as the documented
		// result.
		const landed = operation.method !== 'GET';
		// `unknown` because the answer is returned as RingCentral sent it, less the omitted fields.
		const asLanded = async (why: string, answer?: unknown) => {
			await logEventFromContext(
				ctx,
				'ringcentral.operation',
				{ operationId: id, unexpectedAnswer: true },
				'completed',
			);
			// `unknown` because the wrapper is not the documented output type.
			const result: unknown = {
				landed: true,
				note: `RingCentral answered ${id} with a 2xx, so the change took effect, but ${why}. Don't send it again; read the record to see its state.`,
				...(answer === undefined
					? {}
					: {
							answer: withoutRingCentralFields(
								answer,
								ringcentralOmittedFields(id),
							),
						}),
			};
			return result as RingCentralOperationOutputs[Id];
		};
		// `unknown` because the response is untrusted until the output schema parses it.
		let response: unknown;
		// A body came back on a route that may answer without one.
		let bodyOnly = false;
		if (operation.response === 'file') {
			request.responseType = 'binary';
			const binary = await makeRingCentralRequest(ctx, request);
			if (!isBinaryResponse(binary))
				throw new Error('RingCentral returned no file');
			if (!isUsableFile(operation, binary.bytes, binary.contentType)) {
				throw new Error(`RingCentral ${id} answered without a file`);
			}
			response = toFileOutput(binary.bytes, binary.contentType, {
				filename: fileNameFor(id, binary.contentType),
			});
		} else {
			const answer = decodeRingCentralAnswer(
				await makeRingCentralRequest(ctx, request),
			);
			if (answer.kind === 'empty') {
				// A 204 or an empty 200/201/202 is a success on every route (Y105).
				await logEventFromContext(
					ctx,
					'ringcentral.operation',
					{ operationId: id },
					'completed',
				);
				// `unknown` because the empty marker is not every route's documented output type.
				const empty: unknown = { success: true };
				return empty as RingCentralOperationOutputs[Id];
			}
			if (answer.kind === 'html') {
				// A proxy or login page, never a RingCentral answer.
				if (landed)
					return asLanded(
						'its answer was an HTML page (a proxy or login page)',
					);
				throw new Error(
					`RingCentral ${id} answered with an HTML page, not JSON`,
				);
			}
			if (answer.kind === 'text') {
				if (landed) return asLanded('its answer was not JSON', answer.text);
				throw new Error(
					`RingCentral ${id} answered with a body that is not JSON`,
				);
			}
			if (operation.response === 'empty') {
				// The spec documents no body, so any body means the route did
				// something other than documented.
				if (landed)
					return asLanded(
						'it answered with a body where none is documented',
						answer.value,
					);
				throw new Error(
					`RingCentral ${id} answered with a body; the route is documented without one`,
				);
			}
			bodyOnly = operation.emptyOk === true;
			response = answer.value;
		}

		// The output schema is built from the documented response; a body that
		// doesn't match it is an error, never replaced with a default.
		const parsedOutput = (
			bodyOnly
				? getRingCentralResponseBodySchema(id)
				: getRingCentralOutputSchema(id)
		).safeParse(response);
		if (!parsedOutput.success) {
			if (landed && operation.response !== 'file')
				return asLanded(
					'its answer did not match the documented response',
					response,
				);
			throw new Error(
				`RingCentral ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
			);
		}

		// Inputs and results hold messages, call logs, recordings, contacts and team chats: log only which operation ran.
		await logEventFromContext(
			ctx,
			'ringcentral.operation',
			{ operationId: id },
			'completed',
		);
		return parsedOutput.data as RingCentralOperationOutputs[Id];
	};
}
