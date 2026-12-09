import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { BinaryResponse, FileInput } from 'corsair/http';
import { resolveFileInput, toFileOutput } from 'corsair/http';
import type { IlovepdfRequest } from '../client';
import { ILOVEPDF_UPLOAD_MAX_BYTES, makeIlovepdfRequest } from '../client';
import type { IlovepdfContext } from '../index';
import { checkIlovepdfInput, jsonMapStrings } from './input-checks';
import type { IlovepdfOperationDefinition } from './manifest';
import {
	customerMapKeys,
	getIlovepdfInputSchema,
	getIlovepdfOutputSchema,
	ilovepdfInputFields,
	ilovepdfOperationFor,
	MASKED_KEY,
	maskedIssuePath,
} from './openapi-schema';
import type {
	IlovepdfOperationId,
	IlovepdfOperationInputs,
	IlovepdfOperationOutputs,
} from './operation-types';

export type IlovepdfOperationEndpoint<Id extends IlovepdfOperationId> =
	CorsairEndpoint<
		IlovepdfContext,
		IlovepdfOperationInputs[Id],
		IlovepdfOperationOutputs[Id]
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
										ilovepdfInputFields(id)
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
	operation: IlovepdfOperationDefinition,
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
async function bytesOf(value: unknown, maxBytes = ILOVEPDF_UPLOAD_MAX_BYTES) {
	try {
		return await resolveFileInput(value as FileInput, {
			maxBytes,
			fallbackName: 'file',
		});
	} catch (error) {
		throw withoutUrlHost(error, value);
	}
}

/** The error with the file URL's host taken out of its message and stack. */
// `unknown` because the value is a validated file input of any accepted form.
export function withoutUrlHost(error: unknown, value: unknown): unknown {
	const raw =
		typeof value === 'string'
			? value
			: typeof value === 'object' && value !== null && 'url' in value
				? value.url
				: undefined;
	if (!(error instanceof Error) || typeof raw !== 'string') return error;
	let host: string;
	try {
		host = new URL(raw).hostname.replace(/^\[|\]$/g, '');
	} catch {
		return error;
	}
	if (host.length === 0) return error;
	// Core names a host it could not resolve, which can be one the URL
	// redirected to: that diagnostic is rewritten without any host.
	const scrub = (text: string) =>
		text
			.replace(
				/Could not resolve \S+?\.(?=\s|$)/gm,
				'Could not resolve a host of the file URL.',
			)
			.split(host)
			.join('the file URL host');
	error.message = scrub(error.message);
	if (error.stack) error.stack = scrub(error.stack);
	return error;
}

/**
 * The multipart form for an upload route. Each file field is turned into bytes
 * with core's `resolveFileInput` (a public URL is downloaded, base64 is
 * decoded) before the form is built; a bare string in a file field is a URL.
 * Other values go as text (objects and lists as JSON).
 */
async function buildForm(
	operation: IlovepdfOperationDefinition,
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
 * `ilovepdf-signatures-download-audit.pdf`.
 */
export function fileNameFor(id: string, contentType?: string | null): string {
	const what = id
		.replace(/\./g, '-')
		.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);
	const type = (contentType ?? '').split(';')[0]?.trim().toLowerCase() ?? '';
	const extension = EXTENSIONS[type];
	return `ilovepdf-${what}${extension ? `.${extension}` : ''}`;
}

/**
 * The values of top-level fields with a fixed list of choices (`tool`,
 * `compression_level`). They are never caller data, so error bodies keep them,
 * unless another field sent the same text: a `password` of `protect` with the
 * tool `protect` is still scrubbed.
 */
// `unknown` because the input fields differ per operation; each was validated.
export function fixedValuesOf(
	operation: IlovepdfOperationDefinition,
	input: unknown,
): string[] {
	const properties = operation.input.properties;
	if (
		typeof properties !== 'object' ||
		properties === null ||
		typeof input !== 'object' ||
		input === null
	) {
		return [];
	}
	const values: string[] = [];
	const fixedFields = new Set<string>();
	for (const [name, schema] of Object.entries(properties)) {
		const value = (input as Record<string, unknown>)[name];
		if (
			typeof value !== 'string' ||
			typeof schema !== 'object' ||
			schema === null
		) {
			continue;
		}
		const choices = (schema as { enum?: unknown }).enum;
		if (Array.isArray(choices) && choices.includes(value)) {
			values.push(value);
			fixedFields.add(name);
		}
	}
	// Every string any other field sends, at any depth.
	const elsewhere = new Set<string>();
	// `unknown` because nested input values are any validated JSON.
	const collect = (value: unknown, depth: number): void => {
		if (typeof value === 'string') elsewhere.add(value);
		else if (depth > 8 || typeof value !== 'object' || value === null) return;
		else if (Array.isArray(value))
			for (const item of value) collect(item, depth + 1);
		else
			for (const [key, item] of Object.entries(value)) {
				elsewhere.add(key);
				collect(item, depth + 1);
			}
	};
	for (const [name, value] of Object.entries(
		input as Record<string, unknown>,
	)) {
		if (!fixedFields.has(name)) collect(value, 0);
	}
	return values.filter((value) => !elsewhere.has(value));
}

/** Routes that want the project secret key in their JSON body (tasks.list). */
const SECRET_KEY_IN_BODY: ReadonlySet<string> = new Set(['tasks.list']);

/** tasks.list answers this plain string, not a list, when no task matches. */
const NO_TASKS = /^\s*"?sorry, no tasks to show\.?"?\s*$/i;

/**
 * The body of a route the spec documents without one, read as bytes:
 * nothing (or whitespace) and JSON both pass; anything else (a proxy page)
 * is an error, never a made-up success.
 */
// `unknown` because the value came from core's binary transport.
export function checkEmptyBody(id: string, value: unknown): void {
	if (!isBinaryResponse(value)) return;
	const text = new TextDecoder().decode(value.bytes);
	if (text.trim().length === 0) return;
	try {
		JSON.parse(text);
	} catch {
		// The body itself stays out of the message: it can hold user data.
		throw new Error(`iLovePDF ${id} answered with a body that is not JSON`);
	}
}

/**
 * A download's body is usable when it isn't empty or an HTML page (a login
 * page, a proxy error), unless the route documents HTML.
 */
export function isUsableFile(
	operation: IlovepdfOperationDefinition,
	bytes: Uint8Array,
	contentType: string | null | undefined,
): boolean {
	const type = (contentType ?? '').split(';')[0]?.trim().toLowerCase() ?? '';
	if ((operation.fileTypes ?? []).some((t) => t.includes('html'))) return true;
	if (type.includes('html')) return false;
	// A route that documents only signed types (PDF, ZIP) needs their bytes,
	// so an empty body there is no file either.
	const documented = (operation.fileTypes ?? []).map((t) => t.toLowerCase());
	if (documented.length > 0 && documented.every((t) => t in FILE_SIGNATURES)) {
		return documented.some((t) => FILE_SIGNATURES[t]?.(bytes) === true);
	}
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

/** Signatures of the file types a download route can document. */
const FILE_SIGNATURES: Record<string, (bytes: Uint8Array) => boolean> = {
	// A PDF header may follow a little junk (readers look in the first 1,024
	// bytes), but never markup: an HTML page that mentions `%PDF-` is no PDF.
	'application/pdf': (bytes) => {
		const head = new TextDecoder('latin1').decode(bytes.subarray(0, 1024));
		if (/^(?:\s|\u00ef\u00bb\u00bf)*</.test(head)) return false;
		return head.includes('%PDF-');
	},
	'application/zip': (bytes) => bytes[0] === 0x50 && bytes[1] === 0x4b,
};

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
export function createIlovepdfOperation<Id extends IlovepdfOperationId>(
	id: Id,
): IlovepdfOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = ilovepdfOperationFor(id);
		const parsedInput = getIlovepdfInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for ilovepdf ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		// Send what was validated, not the caller's object.
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid: Record<string, unknown> = { ...parsedInput.data };
		checkIlovepdfInput(id, valid);
		const fields = ilovepdfInputFields(id);
		const wireNames = new Map(fields.map((field) => [field.name, field.wire]));
		const wire = (name: string) => wireNames.get(name) ?? name;

		const pathParameters: Record<string, string> = {};
		// `unknown` because query values are validated scalars or lists.
		const query: Record<string, unknown> = {};
		const headers: Record<string, string> = {};
		// `unknown` because a raw body is a validated JSON value or a file.
		let rawBody: unknown;
		// The task's own server (`server`), where the call goes.
		let host: string | undefined;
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
				case 'host':
					host = String(value);
					break;
			}
		}

		const request: IlovepdfRequest = {
			method: operation.method,
			path: operation.path,
			...(host ? { host } : {}),
			...(SECRET_KEY_IN_BODY.has(id) ? { withSecretKey: true } : {}),
			pathParameters,
			query,
			headers,
			// A route documented without a body is read as bytes: core turns both
			// an empty body and JSON it can't decode into `undefined`, and only
			// the second is an error.
			...(operation.response === 'empty'
				? { responseType: 'binary' as const }
				: {}),
			...(operation.timeoutMs ? { timeoutMs: operation.timeoutMs } : {}),
			sensitive: [
				...customerMapKeys(operation.input, parsedInput.data),
				// A map sent as a JSON string: each alias and file name in it.
				...jsonMapStrings(id, parsedInput.data),
			],
			fixedValues: fixedValuesOf(operation, parsedInput.data),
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
		}

		// `unknown` because the response is untrusted until the output schema parses it.
		let response: unknown;
		if (operation.response === 'file') {
			request.responseType = 'binary';
			const binary = await makeIlovepdfRequest(ctx, request);
			if (!isBinaryResponse(binary))
				throw new Error('iLovePDF returned no file');
			if (!isUsableFile(operation, binary.bytes, binary.contentType)) {
				throw new Error(`iLovePDF ${id} answered without a file`);
			}
			response = toFileOutput(binary.bytes, binary.contentType, {
				filename: fileNameFor(id, binary.contentType),
			});
		} else if (operation.response === 'empty') {
			// The spec documents no body, so the 2xx status is the answer; a body
			// that is neither empty nor JSON throws instead of counting as one.
			checkEmptyBody(id, await makeIlovepdfRequest(ctx, request));
			response = { success: true };
		} else {
			const result = await makeIlovepdfRequest(ctx, request);
			// Core hands back a non-JSON body as a string; an HTML page there is a
			// proxy or login page, never an iLovePDF answer.
			if (typeof result === 'string' && /^\s*<(!doctype|html)/i.test(result)) {
				throw new Error(`iLovePDF ${id} answered with an HTML page, not JSON`);
			}
			if (result === undefined) {
				throw new Error(`iLovePDF ${id} answered without a valid JSON body`);
			}
			response = result;
		}

		// "Sorry, no tasks to show." is an empty list, not an error.
		if (
			id === 'tasks.list' &&
			typeof response === 'string' &&
			NO_TASKS.test(response)
		) {
			response = [];
		}

		// The output schema is built from the documented response; a body that
		// doesn't match it is an error, never replaced with a default.
		const parsedOutput = getIlovepdfOutputSchema(id).safeParse(response);
		if (!parsedOutput.success) {
			throw new Error(
				`iLovePDF ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
			);
		}

		// Inputs and results hold PDFs, images and other documents sent for processing, the processed files, signature requests with their signers' names, emails and phone numbers, and task history: log only which operation ran.
		await logEventFromContext(
			ctx,
			'ilovepdf.operation',
			{ operationId: id },
			'completed',
		);
		return parsedOutput.data as IlovepdfOperationOutputs[Id];
	};
}
