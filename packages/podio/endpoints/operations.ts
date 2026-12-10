import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { BinaryResponse, FileInput } from 'corsair/http';
import { resolveFileInput, toFileOutput } from 'corsair/http';
import type { PodioRequest } from '../client';
import {
	makePodioRequest,
	PODIO_UPLOAD_MAX_BYTES,
	withoutSecretOutputs,
} from '../client';
import type { PodioContext } from '../index';
import type { PodioOperationDefinition } from './manifest';
import {
	customerMapKeys,
	getPodioInputSchema,
	getPodioOutputSchema,
	maskedIssuePath,
	podioInputFields,
	podioOperationFor,
} from './openapi-schema';
import type {
	PodioOperationId,
	PodioOperationInputs,
	PodioOperationOutputs,
} from './operation-types';

export type PodioOperationEndpoint<Id extends PodioOperationId> =
	CorsairEndpoint<
		PodioContext,
		PodioOperationInputs[Id],
		PodioOperationOutputs[Id]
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
					? `${unknown} unknown field${unknown === 1 ? '' : 's'}${
							issue.path.length === 0 && mode === 'input'
								? `; this operation takes ${
										podioInputFields(id)
											.map((field) => field.name)
											.join(', ') || 'no fields'
									}`
								: ''
						}`
					: (issue.code ?? 'invalid value').replaceAll('_', ' ');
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
export function fileFields(operation: PodioOperationDefinition): Set<string> {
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
		maxBytes: PODIO_UPLOAD_MAX_BYTES,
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
	operation: PodioOperationDefinition,
	// `unknown` because the body fields are validated per operation.
	body: Record<string, unknown>,
	wire: (name: string) => string,
): Promise<{ form: FormData; sent: string[] }> {
	const files = fileFields(operation);
	const form = new FormData();
	// The transport can't read a form back, so its text parts and file names
	// are handed to the error scrubber here.
	const sent: string[] = [];
	const text = (value: string) => {
		if (value.length > 0) sent.push(value);
		return value;
	};
	for (const [name, value] of Object.entries(body)) {
		if (value === undefined || value === null) continue;
		const key = wire(name);
		if (files.has(name)) {
			const list = Array.isArray(value) ? value : [value];
			for (const item of list) {
				if (isFileValue(item) || typeof item === 'string') {
					const resolved = await bytesOf(item);
					form.append(key, resolved.file, text(resolved.filename));
				}
			}
		} else if (Array.isArray(value)) {
			for (const item of value) {
				form.append(
					key,
					text(typeof item === 'object' ? JSON.stringify(item) : String(item)),
				);
			}
		} else {
			form.append(
				key,
				text(typeof value === 'object' ? JSON.stringify(value) : String(value)),
			);
		}
	}
	return { form, sent };
}

/**
 * Bulk deletes that act on whatever their filter matches. Podio's Bulk delete
 * items takes `item_ids`, a saved view (`view_id`) or `filters`, all optional:
 * with none of them it would delete every item in the app. One must be given
 * and not be empty (Y92). The filter's keys are Podio field ids and names the
 * caller picks, so they are not checked here; Podio refuses a key it doesn't
 * know.
 */
export const PODIO_BULK_FILTERS: Readonly<Record<string, readonly string[]>> = {
	'items.deleteMany': ['item_ids', 'view_id', 'filters'],
};

// `unknown` because the validated input holds each operation's own field types.
function refuseEmptyFilter(id: string, valid: Record<string, unknown>): void {
	const filters = PODIO_BULK_FILTERS[id];
	if (!filters) return;
	const given = filters.some((name) => {
		const value = valid[name];
		if (Array.isArray(value)) return value.length > 0;
		if (typeof value === 'object' && value !== null) {
			return Object.keys(value).length > 0;
		}
		return typeof value === 'string' ? value.trim() !== '' : value != null;
	});
	if (!given) {
		throw new Error(
			`Invalid input for podio ${id}: give ${filters.map((name) => `\`${name}\``).join(', ')} (not empty); an empty filter matches every item`,
		);
	}
}

/**
 * Path values a route's page also lists in its JSON body: Import app items
 * documents `"app_id": The id of the app the values should be imported into`
 * next to `/importer/{file_id}/item/app/{app_id}`. The one input goes to both.
 */
export const PODIO_PATH_IN_BODY: Readonly<Record<string, readonly string[]>> = {
	'importer.importItems': ['app_id'],
};

/**
 * Operations sent with POST or PUT that only read (filters, searches,
 * calculations, previews). Every other non-GET route changes something.
 * Kept in step with the catalog's `read` risk by endpoints.test.ts.
 */
export const PODIO_READ_POSTS: ReadonlySet<string> = new Set([
	'calendar.filterApp',
	'contacts.getLinkedAccountContact',
	'flows.listAttributes',
	'flows.listEffectAttributes',
	'importer.preview',
	'items.calculate',
	'items.filter',
	'items.filterByView',
	'references.search',
	'search.global',
	'search.inApp',
	'search.inOrg',
	'search.inSpace',
	'stream.filterApp',
]);

const documentedValueCache = new Map<string, ReadonlySet<string>>();

/**
 * The values an operation's input only takes from a documented list (its
 * enums and constants: `item`, `app`, `space`) and its documented defaults.
 * They are not user data, so an error that quotes one back keeps it (Podio's
 * reason names the value it refused); everything else the call sent is
 * scrubbed.
 */
export function podioDocumentedValues(id: string): ReadonlySet<string> {
	const cached = documentedValueCache.get(id);
	if (cached) return cached;
	const found = new Set<string>();
	// `unknown` because the manifest's JSON Schema nodes are free-form.
	const visit = (node: unknown, depth: number) => {
		if (depth > 64 || !node || typeof node !== 'object') return;
		if (Array.isArray(node)) {
			for (const item of node) visit(item, depth + 1);
			return;
		}
		const record = node as Record<string, unknown>;
		if (Array.isArray(record.enum)) {
			for (const value of record.enum) {
				if (typeof value === 'string') found.add(value);
			}
		}
		if (typeof record.const === 'string') found.add(record.const);
		if (typeof record.default === 'string') found.add(record.default);
		for (const [key, value] of Object.entries(record)) {
			if (key !== 'enum' && key !== 'example' && key !== 'default') {
				visit(value, depth + 1);
			}
		}
	};
	visit(podioOperationFor(id).input, 0);
	documentedValueCache.set(id, found);
	return found;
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
 * `podio-files-download.zip`.
 */
export function fileNameFor(id: string, contentType?: string | null): string {
	const what = id
		.replace(/\./g, '-')
		.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);
	const type = (contentType ?? '').split(';')[0]?.trim().toLowerCase() ?? '';
	const extension = EXTENSIONS[type];
	return `podio-${what}${extension ? `.${extension}` : ''}`;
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
		throw new Error(`Podio ${id} answered with a body that is not JSON`);
	}
}

/**
 * A download's body is usable when it isn't empty or an HTML page (a login
 * page, a proxy error), unless the route documents HTML.
 */
export function isUsableFile(
	operation: PodioOperationDefinition,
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
 * One endpoint per manifest operation. The caller passes one flat object;
 * each named field goes to the path, query string or a header as the spec
 * says, and everything else is the request body.
 */
export function createPodioOperation<Id extends PodioOperationId>(
	id: Id,
): PodioOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = podioOperationFor(id);
		const parsedInput = getPodioInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for podio ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		// Send what was validated, not the caller's object.
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid: Record<string, unknown> = { ...parsedInput.data };
		refuseEmptyFilter(id, valid);
		const fields = podioInputFields(id);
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
				case 'query':
					query[field.wire] = queryValue(value, field.join);
					break;
			}
		}

		const request: PodioRequest = {
			method: operation.method,
			path: operation.path,
			pathParameters,
			query,
			headers,
			// Every answer is read as bytes and decoded here: core turns both an
			// empty body and JSON it can't decode into `undefined`, and only the
			// second is an error (Y105).
			responseType: 'binary',
			sensitive: customerMapKeys(operation.input, parsedInput.data),
			documented: podioDocumentedValues(id),
			// A file's bytes come from files.podio.com, with the same token.
			...(id === 'files.download' ? { files: true } : {}),
		};
		// `unknown` because each body field keeps its validated type.
		const body: Record<string, unknown> = {};
		for (const [name, value] of Object.entries(valid)) {
			if (value !== undefined) body[wire(name)] = value;
		}
		// Path values the page also lists in the body (Y99): sent in both places.
		for (const name of PODIO_PATH_IN_BODY[id] ?? []) {
			if (pathParameters[name] !== undefined) {
				body[name] = parsedInput.data[name as keyof typeof parsedInput.data];
			}
		}
		if (operation.request === 'json') {
			request.body = operation.bodyField ? rawBody : body;
		} else if (operation.request === 'multipart') {
			const form = await buildForm(operation, valid, wire);
			request.body = form.form;
			request.sensitive = [...(request.sensitive ?? []), ...form.sent];
		}

		// A write Podio answered with a 2xx has landed: an answer of another
		// shape (a body where none is documented, text, an HTML page, data the
		// schema doesn't know) comes back as it came instead of an error that
		// invites a second send (Y90). Reads (GETs and the POST filters and
		// searches) still refuse it.
		const landed = operation.method !== 'GET' && !PODIO_READ_POSTS.has(id);
		// `unknown` because the answer is returned as Podio sent it, less its secrets.
		const asLanded = async (answer: unknown) => {
			await logEventFromContext(
				ctx,
				'podio.operation',
				{ operationId: id, unexpectedAnswer: true },
				'completed',
			);
			return withoutSecretOutputs(answer) as PodioOperationOutputs[Id];
		};
		// `unknown` because the raw answer is bytes or text from core.
		const asText = (raw: unknown): unknown =>
			isBinaryResponse(raw) ? new TextDecoder().decode(raw.bytes) : raw;
		// `unknown` because the response is untrusted until the output schema parses it.
		let response: unknown;
		if (operation.response === 'file') {
			request.responseType = 'binary';
			request.headers = { Accept: '*/*', ...headers };
			const binary = await makePodioRequest(ctx, request);
			if (!isBinaryResponse(binary)) throw new Error('Podio returned no file');
			if (!isUsableFile(operation, binary.bytes, binary.contentType)) {
				throw new Error(`Podio ${id} answered without a file`);
			}
			response = toFileOutput(binary.bytes, binary.contentType, {
				filename: fileNameFor(id, binary.contentType),
			});
		} else if (operation.response === 'text') {
			request.responseType = 'binary';
			request.headers = {
				Accept: 'text/calendar, text/vcard, text/x-vcard, text/*, */*',
				...headers,
			};
			const binary = await makePodioRequest(ctx, request);
			if (!isBinaryResponse(binary)) throw new Error('Podio returned no body');
			// iCal feeds and vCards come back as text (`text/calendar`,
			// `text/x-vcard`) or as a download type; an HTML page is a proxy or
			// login page, never the feed.
			const type = (binary.contentType ?? '').toLowerCase();
			const head = new TextDecoder()
				.decode(binary.bytes.subarray(0, 1024))
				.replace(/^[\s﻿]+/, '');
			if (type.includes('html') || /^<(!doctype html|html)/i.test(head)) {
				throw new Error(
					`Podio ${id} answered with an HTML page, not ${operation.path.includes('vcard') ? 'a vCard' : 'an iCal feed'}`,
				);
			}
			response = {
				text: new TextDecoder().decode(binary.bytes),
				contentType: binary.contentType ?? null,
			};
		} else if (operation.response === 'empty') {
			// The spec documents no body, so the 2xx status is the answer. A body
			// is still read: on a read, any body there (JSON or not) means the
			// route did something other than documented, so it throws instead of
			// counting as a success; a write has landed either way.
			const raw = await makePodioRequest(ctx, request);
			// `unknown` because the body is untrusted until it is decoded.
			let answer: unknown;
			try {
				answer = decodeMaybeEmpty(id, raw);
			} catch (error) {
				if (!landed) throw error;
				return asLanded({ success: true, answer: asText(raw) });
			}
			if (answer !== EMPTY) {
				if (landed) return asLanded({ success: true, answer });
				throw new Error(
					`Podio ${id} answered with a body; the route is documented without one`,
				);
			}
			response = { success: true };
		} else {
			const raw = await makePodioRequest(ctx, request);
			const text = isBinaryResponse(raw)
				? new TextDecoder().decode(raw.bytes)
				: typeof raw === 'string'
					? raw
					: undefined;
			// `unknown` because the body is untrusted until the output schema parses it.
			let result: unknown = raw;
			if (raw === undefined || raw === null || text?.trim().length === 0) {
				// A 204 or an empty 200/201 is a success on every route (Y105).
				await logEventFromContext(
					ctx,
					'podio.operation',
					{ operationId: id },
					'completed',
				);
				// `unknown` because the empty marker is not every route's documented output type.
				const empty: unknown = { success: true };
				return empty as PodioOperationOutputs[Id];
			}
			if (text !== undefined) {
				try {
					result = JSON.parse(text);
				} catch {
					// An HTML page is a proxy or login page, never a Podio answer.
					if (/^\s*<(!doctype|html)/i.test(text)) {
						if (landed) return asLanded(text);
						throw new Error(`Podio ${id} answered with an HTML page, not JSON`);
					}
					if (landed) return asLanded(text);
					throw new Error(`Podio ${id} answered with a body that is not JSON`);
				}
			}
			// An app's token and a user's calendar code never leave the call (Y84).
			response = withoutSecretOutputs(result);
		}

		// The output schema is built from the documented response; a body that
		// doesn't match it is an error, never replaced with a default.
		const parsedOutput = getPodioOutputSchema(id).safeParse(response);
		if (!parsedOutput.success) {
			if (landed && operation.response !== 'file') return asLanded(response);
			throw new Error(
				`Podio ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
			);
		}

		// Inputs and results hold items, tasks, comments, conversations, files and contacts: log only which operation ran.
		await logEventFromContext(
			ctx,
			'podio.operation',
			{ operationId: id },
			'completed',
		);
		return parsedOutput.data as PodioOperationOutputs[Id];
	};
}
