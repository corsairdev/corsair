import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { BinaryResponse, FileInput } from 'corsair/http';
import { resolveFileInput, toFileOutput } from 'corsair/http';
import type { GetResponseRequest } from '../client';
import {
	downloadGetResponseReportFile,
	GETRESPONSE_UPLOAD_MAX_BYTES,
	isSecretName,
	makeGetResponsePagedRequest,
	makeGetResponseRequest,
	nameWords,
} from '../client';
import type { GetResponseContext } from '../index';
import type { GetResponseOperationDefinition } from './manifest';
import {
	getGetResponseInputSchema,
	getGetResponseOutputSchema,
	getresponseInputFields,
	getresponseOperationFor,
	getresponsePlainValues,
	maskedIssuePath,
} from './openapi-schema';
import type {
	GetResponseOperationId,
	GetResponseOperationInputs,
} from './operation-types';
import type { GetResponseOutputs } from './paging';
import { isGetResponsePagedOperation } from './paging';

export type GetResponseOperationEndpoint<Id extends GetResponseOperationId> =
	CorsairEndpoint<
		GetResponseContext,
		GetResponseOperationInputs[Id],
		GetResponseOutputs[Id]
	>;

type Issue = {
	path: readonly PropertyKey[];
	message: string;
	code?: string;
	keys?: readonly string[];
};

/**
 * Issue paths and zod's messages, which name what was expected (a type, the
 * allowed values, a limit) rather than the value sent. Map keys (metadata keys) are masked, and so is every unknown key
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
										getresponseInputFields(id)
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
	operation: GetResponseOperationDefinition,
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
		maxBytes: GETRESPONSE_UPLOAD_MAX_BYTES,
		fallbackName: 'file',
	});
}

/**
 * The multipart form for an upload route. Each file field is turned into bytes
 * with core's `resolveFileInput` (a public URL is downloaded, base64 is
 * decoded) before the form is built; a bare string in a file field is a URL.
 * Other values go as text: objects as `name[key]` fields, list items as JSON.
 */
async function buildForm(
	operation: GetResponseOperationDefinition,
	// `unknown` because the body fields are validated per operation.
	body: Record<string, unknown>,
): Promise<FormData> {
	const files = fileFields(operation);
	const form = new FormData();
	for (const [name, value] of Object.entries(body)) {
		if (value === undefined || value === null) continue;
		const key = name;
		if (files.has(name)) {
			const list = Array.isArray(value) ? value : [value];
			for (const item of list) {
				if (isFileValue(item) || typeof item === 'string') {
					const resolved = await bytesOf(item);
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
		} else if (typeof value === 'object') {
			for (const [inner, innerValue] of Object.entries(value)) {
				if (innerValue === undefined || innerValue === null) continue;
				form.append(
					`${key}[${inner}]`,
					typeof innerValue === 'object'
						? JSON.stringify(innerValue)
						: String(innerValue),
				);
			}
		} else {
			form.append(key, String(value));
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
 * `getresponse-autoresponders-getThumbnail.zip`.
 */
export function fileNameFor(id: string, contentType?: string | null): string {
	const what = id
		.replace(/\./g, '-')
		.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);
	const type = (contentType ?? '').split(';')[0]?.trim().toLowerCase() ?? '';
	const extension = EXTENSIONS[type];
	return `getresponse-${what}${extension ? `.${extension}` : ''}`;
}

/**
 * Answer fields that hold a credential of the customer's own: the External
 * Lexpad token GetResponse sends to their data endpoint (newsletter and
 * autoresponder send settings). They're dropped from every answer, so the
 * reads that return those messages stay reads (X6).
 */
const SECRET_FIELDS: ReadonlySet<string> = new Set(['dataSourceToken']);

/**
 * Link words that make a query parameter a key (Y50): GetResponse lets a
 * callback URL carry any parameter name ("The parameter value and the name
 * can be anything you want"). A name is a key when it is a credential's name,
 * as for fields (`webhook_secret`, `access_token`, `apiKey`, `password`), or
 * one of its words is `sig`, `auth` or `hmac`, or it is `key` or Azure
 * Functions' `code` alone, or a signed link's `X-Amz-*`. Whole words only:
 * `keyword`, `design`, `author`, `signup` and `passive` stay (Y78).
 */
const LINK_KEY_WORDS: ReadonlySet<string> = new Set(['sig', 'auth', 'hmac']);

/** Whether a query parameter name (percent-encoded or not) names a key. */
function isLinkKeyName(name: string): boolean {
	let decoded = name;
	try {
		decoded = decodeURIComponent(name.replaceAll('+', ' '));
	} catch {
		// A malformed escape stays as written.
	}
	const words = nameWords(decoded);
	const whole = words.join('');
	return (
		isSecretName(decoded) ||
		words.some((word) => LINK_KEY_WORDS.has(word)) ||
		whole === 'key' ||
		whole === 'code' ||
		(words[0] === 'x' && words[1] === 'amz')
	);
}

/**
 * A whole http(s) link with the values of its key parameters replaced. The
 * query is split by hand, not matched with a regex, so a long query is read
 * once.
 */
export function withoutLinkKeys(value: string): string {
	if (!/^https?:\/\/\S+$/i.test(value)) return value;
	const hash = value.indexOf('#');
	const head = hash === -1 ? value : value.slice(0, hash);
	const question = head.indexOf('?');
	if (question === -1) return value;
	const params = head
		.slice(question + 1)
		.split('&')
		.map((pair) => {
			const equals = pair.indexOf('=');
			if (equals === -1 || !isLinkKeyName(pair.slice(0, equals))) return pair;
			return `${pair.slice(0, equals + 1)}[REDACTED]`;
		});
	return `${head.slice(0, question + 1)}${params.join('&')}${hash === -1 ? '' : value.slice(hash)}`;
}

/** A JSON answer without the SECRET_FIELDS or link keys, at any depth. */
// `unknown` because the answer was parsed by its output schema and has any shape.
export function withoutSecretFields(value: unknown, depth = 0): unknown {
	if (typeof value === 'string') return withoutLinkKeys(value);
	if (depth > 32 || value === null || typeof value !== 'object') return value;
	if (Array.isArray(value)) {
		return value.map((item) => withoutSecretFields(item, depth + 1));
	}
	return Object.fromEntries(
		Object.entries(value)
			.filter(([key]) => !SECRET_FIELDS.has(key))
			.map(([key, inner]) => [key, withoutSecretFields(inner, depth + 1)]),
	);
}

/** Marks a 2xx that came back without a body. */
const EMPTY = Symbol('empty');

/** The POST routes that only read. */
const GETRESPONSE_POST_READS: ReadonlySet<string> = new Set([
	'searchContacts.search',
]);

/** A 2xx body as text (an undocumented answer), when it came back as bytes. */
// `unknown` because the value is whatever core's transport returned.
function bodyText(value: unknown): unknown {
	return isBinaryResponse(value)
		? new TextDecoder().decode(value.bytes)
		: value;
}

/**
 * What a write GetResponse accepted (2xx) returns when the answer isn't the
 * documented one: done, why, and the answer as it came (long text cut).
 */
// `unknown` because the answer is whatever GetResponse sent.
export function landedWrite(id: string, problem: string, answer: unknown) {
	return {
		done: true,
		note: `GetResponse accepted ${id} (2xx), but ${problem}. It has happened: don't send it again.`,
		answer:
			typeof answer === 'string' && answer.length > 2000
				? `${answer.slice(0, 2000)}...`
				: (answer ?? null),
	};
}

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
		throw new Error(`GetResponse ${id} answered with a body that is not JSON`);
	}
}

/**
 * A download's body is usable when it isn't empty or an HTML page (a login
 * page, a proxy error), unless the route documents HTML.
 */
export function isUsableFile(
	operation: GetResponseOperationDefinition,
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

/** Query values: lists repeat the key, maps go out as `name[key]=value`. */
// `unknown` because query values are validated scalars, lists or maps.
export function queryValue(value: unknown): unknown {
	if (Array.isArray(value)) {
		return value.map((item) =>
			typeof item === 'object' && item !== null ? JSON.stringify(item) : item,
		);
	}
	// A map goes through as is: core writes it as `name[key]=value` (deepObject).
	return value;
}

/**
 * Whether `text` also went out as a value other than the `fields` list (a
 * query value, a path value or anywhere in the body).
 */
function sentElsewhere(
	text: string,
	// `unknown` because query values are validated scalars, lists or maps.
	query: Record<string, unknown>,
	// `unknown` because path and body values are any validated JSON.
	...rest: unknown[]
): boolean {
	// `unknown` because the walk covers any validated JSON.
	const holds = (value: unknown, depth: number): boolean => {
		if (depth > 64) return false;
		if (typeof value === 'string') return value === text;
		if (Array.isArray(value))
			return value.some((item) => holds(item, depth + 1));
		if (typeof value === 'object' && value !== null) {
			return Object.values(value).some((item) => holds(item, depth + 1));
		}
		return false;
	};
	return (
		Object.entries(query).some(
			([key, value]) => key !== 'fields' && holds(value, 0),
		) || rest.some((value) => holds(value, 0))
	);
}

/**
 * The values the plugin filled in from the spec's defaults (fields the caller
 * left out): not the caller's data, so never scrubbed from a reason (Y98).
 */
// `unknown` because the raw input is whatever the caller passed.
function filledDefaults(input: unknown, data: object): string[] {
	const given = typeof input === 'object' && input !== null ? input : {};
	return Object.entries(data)
		.filter(
			([name, value]) =>
				!(name in given) &&
				(typeof value === 'string' || typeof value === 'number'),
		)
		.map(([, value]) => String(value));
}

/**
 * One endpoint per manifest operation. The caller passes one flat object;
 * each named field goes to the path or the query string as the spec says, and everything else is the request body.
 */
export function createGetResponseOperation<Id extends GetResponseOperationId>(
	id: Id,
): GetResponseOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = getresponseOperationFor(id);
		const parsedInput = getGetResponseInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for getresponse ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		// Send what was validated, not the caller's object.
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid: Record<string, unknown> = { ...parsedInput.data };
		const fields = getresponseInputFields(id);

		const pathParameters: Record<string, string> = {};
		// `unknown` because query values are validated scalars or lists.
		const query: Record<string, unknown> = {};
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
				case 'query':
					query[field.name] = queryValue(value);
					break;
			}
		}

		const request: GetResponseRequest = {
			method: operation.method,
			path: operation.path,
			pathParameters,
			query,
			// A route that may answer with no body is read as bytes: core turns
			// both an empty body and JSON it can't decode into `undefined`, and
			// only the second is an error.
			...(operation.response === 'empty'
				? { responseType: 'binary' as const }
				: {}),
			...(operation.singleAttempt ? { singleAttempt: true } : {}),
			plain: [
				...getresponsePlainValues(id),
				...filledDefaults(input, parsedInput.data),
				// `fields` names answer fields: GetResponse's words, unless the same
				// text also went out as a value, which keeps it scrubbed.
				...(typeof query.fields === 'string' &&
				!sentElsewhere(query.fields, query, pathParameters, valid)
					? [query.fields]
					: []),
			],
		};
		// `unknown` because each body field keeps its validated type.
		const body: Record<string, unknown> = {};
		for (const [name, value] of Object.entries(valid)) {
			if (value !== undefined) body[name] = value;
		}
		if (operation.request === 'json') {
			request.body = body;
		} else if (operation.request === 'multipart') {
			request.body = await buildForm(operation, valid);
		}

		// `unknown` because the response is untrusted until the output schema parses it.
		let response: unknown;
		// A write GetResponse answered with a 2xx has happened: an answer it
		// doesn't document comes back as it is, with a note, never as an error
		// that would make the agent send it again (Y90). A read (a GET or the
		// POST search) with such an answer is an error.
		const wrote = operation.method !== 'GET' && !GETRESPONSE_POST_READS.has(id);
		let landed: string | undefined;
		// Set for an empty 2xx, whose answer is `{ success: true }` (Y105).
		let documentedEmpty = false;
		if (operation.response === 'file') {
			request.responseType = 'binary';
			// customReports.downloadFile is no GetResponse route: it reads the
			// report and fetches the file from its short-lived link (Y54).
			const binary =
				id === 'customReports.downloadFile'
					? await downloadGetResponseReportFile(ctx, request)
					: await makeGetResponseRequest(ctx, request);
			if (!isBinaryResponse(binary))
				throw new Error('GetResponse returned no file');
			if (!isUsableFile(operation, binary.bytes, binary.contentType)) {
				throw new Error(`GetResponse ${id} answered without a file`);
			}
			response = toFileOutput(binary.bytes, binary.contentType, {
				filename: fileNameFor(id, binary.contentType),
			});
		} else if (operation.response === 'empty') {
			// The spec documents no body, so the 2xx status is the answer. A body
			// is still read: on a read it means the route did something other
			// than documented, so it throws.
			const raw = await makeGetResponseRequest(ctx, request);
			// `unknown` because the body is whatever GetResponse sent.
			let answer: unknown;
			try {
				answer = decodeMaybeEmpty(id, raw);
			} catch (error) {
				if (!wrote) throw error;
				answer = bodyText(raw);
			}
			if (answer === EMPTY) {
				response = { success: true };
			} else if (wrote) {
				response = answer;
				landed = 'it answered with a body; the route is documented without one';
			} else {
				throw new Error(
					`GetResponse ${id} answered with a body; the route is documented without one`,
				);
			}
		} else {
			const paged = isGetResponsePagedOperation(id)
				? await makeGetResponsePagedRequest(ctx, request)
				: undefined;
			const result = paged
				? paged.body
				: await makeGetResponseRequest(ctx, request);
			// Core hands back a non-JSON body as a string; an HTML page there is a
			// proxy or login page, never a GetResponse answer.
			const html =
				typeof result === 'string' && /^\s*<(!doctype|html)/i.test(result);
			// An empty 2xx (a 204, or a 200 with no body, as the blocklists'
			// `additionalFlags=…noResponse` asks for) is success on every route
			// (Y105). Core reads an empty body, and JSON it can't parse, as
			// `undefined`; GetResponse's JSON answers parse.
			const empty = result === undefined || result === '';
			if (empty && !paged) {
				response = { success: true };
				documentedEmpty = true;
			} else if (html) {
				const problem = 'answered with an HTML page, not JSON';
				if (!wrote) throw new Error(`GetResponse ${id} ${problem}`);
				landed = `it ${problem}`;
			}
			// A header-paged list keeps GetResponse's totals next to the page; an
			// empty one is an empty page.
			if (!documentedEmpty) {
				response = paged
					? { items: empty ? [] : result, ...paged.page }
					: result;
			}
		}

		if (landed === undefined && !documentedEmpty) {
			// The output schema is built from the documented response; a read whose
			// body doesn't match it is an error, never replaced with a default.
			const parsedOutput = getGetResponseOutputSchema(id).safeParse(response);
			if (parsedOutput.success) {
				response = parsedOutput.data;
			} else if (wrote) {
				landed = `its answer did not match the documented schema (${describeIssues(id, parsedOutput.error.issues, 'output', 3)})`;
			} else {
				throw new Error(
					`GetResponse ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
				);
			}
		}

		// Inputs and results hold contact emails, names, IP addresses and activity: log only which operation ran.
		await logEventFromContext(
			ctx,
			'getresponse.operation',
			{ operationId: id },
			'completed',
		);
		// A body on a route documented without one is filtered like a JSON answer.
		const answer =
			operation.response === 'file' ? response : withoutSecretFields(response);
		return (
			landed === undefined ? answer : landedWrite(id, landed, answer)
		) as GetResponseOutputs[Id];
	};
}
