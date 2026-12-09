import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { BinaryResponse, FileInput } from 'corsair/http';
import { resolveFileInput, toFileOutput } from 'corsair/http';
import type { ConvertapiRequest } from '../client';
import {
	CONVERTAPI_INLINE_MAX_BYTES,
	CONVERTAPI_UPLOAD_MAX_BYTES,
	makeConvertapiRequest,
} from '../client';
import type { ConvertapiContext } from '../index';
import type { ConvertapiOperationDefinition } from './manifest';
import {
	convertapiInputFields,
	convertapiOperationFor,
	customerMapKeys,
	getConvertapiInputSchema,
	getConvertapiOutputSchema,
	MASKED_KEY,
	maskedIssuePath,
} from './openapi-schema';
import type {
	ConvertapiOperationId,
	ConvertapiOperationInputs,
	ConvertapiOperationOutputs,
} from './operation-types';

export type ConvertapiOperationEndpoint<Id extends ConvertapiOperationId> =
	CorsairEndpoint<
		ConvertapiContext,
		ConvertapiOperationInputs[Id],
		ConvertapiOperationOutputs[Id]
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
										convertapiInputFields(id)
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
	operation: ConvertapiOperationDefinition,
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
async function bytesOf(value: unknown, maxBytes = CONVERTAPI_UPLOAD_MAX_BYTES) {
	return resolveFileInput(value as FileInput, {
		maxBytes,
		fallbackName: 'file',
	});
}

/**
 * ConvertAPI fetches a file itself when a file part holds a public URL or a
 * File ID as text (https://www.convertapi.com/llms.txt, "Request Content
 * Types"), so on a conversion route a string or `{url}` goes as text, and only
 * `{base64}` content or a Blob is sent as bytes. `files.upload` stores what it
 * receives, so there a URL is downloaded first and its bytes uploaded.
 */
// `unknown` because the value is a validated file input of any accepted form.
export function fileReference(
	operation: ConvertapiOperationDefinition,
	item: unknown,
): string | undefined {
	if (!operation.path.startsWith('/convert/')) return undefined;
	if (typeof item === 'string') return item;
	if (
		typeof item === 'object' &&
		item !== null &&
		!(typeof Blob !== 'undefined' && item instanceof Blob) &&
		'url' in item &&
		typeof item.url === 'string'
	) {
		return item.url;
	}
	return undefined;
}

/**
 * The multipart form for a conversion or an upload. A file part is a URL or
 * File ID as text (see `fileReference`), else bytes from core's
 * `resolveFileInput`. A list of files goes out as indexed parts, `Files[0]`,
 * `Files[1]`, as ConvertAPI asks. Other values go as text.
 */
async function buildForm(
	operation: ConvertapiOperationDefinition,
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
			for (const [index, item] of list.entries()) {
				const part = Array.isArray(value) ? `${key}[${index}]` : key;
				const reference = fileReference(operation, item);
				if (reference !== undefined) {
					form.append(part, reference);
				} else if (isFileValue(item) || typeof item === 'string') {
					const resolved = await bytesOf(item, operation.maxUploadBytes);
					form.append(part, resolved.file, resolved.filename);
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

/**
 * How long to wait for a conversion: its `Timeout` (seconds; the caller's, else
 * the converter's own default of 120 to 900) plus 30 seconds. ConvertAPI keeps
 * converting, and charges, after a client gives up, so the client outwaits it.
 */
// `unknown` because the input fields differ per operation; each was validated.
export function conversionTimeoutMs(
	operation: ConvertapiOperationDefinition,
	input: Record<string, unknown>,
): number | undefined {
	const properties = operation.input.properties;
	if (typeof properties !== 'object' || properties === null) return undefined;
	// `unknown` because a property schema is raw provider JSON Schema.
	const schema = (properties as Record<string, unknown>).Timeout as
		| Record<string, unknown>
		| undefined;
	if (!schema) return undefined;
	const seconds =
		typeof input.Timeout === 'number'
			? input.Timeout
			: typeof schema.default === 'number'
				? schema.default
				: undefined;
	return seconds === undefined ? undefined : (seconds + 30) * 1000;
}

/**
 * Fields a response carries that are credentials: `GET /user` answers with the
 * account's `Secret` and `ApiKey`. They never leave the plugin.
 */
const CREDENTIAL_FIELDS: Partial<Record<string, readonly string[]>> = {
	'account.get': ['Secret', 'ApiKey'],
};

// `unknown` because the response is untrusted until the output schema parses it.
export function withoutCredentials(id: string, value: unknown): unknown {
	const fields = CREDENTIAL_FIELDS[id];
	if (!fields || typeof value !== 'object' || value === null) return value;
	if (Array.isArray(value)) return value;
	return Object.fromEntries(
		Object.entries(value).filter(([key]) => !fields.includes(key)),
	);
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
 * `convertapi-files-download.pdf`.
 */
export function fileNameFor(id: string, contentType?: string | null): string {
	const what = id
		.replace(/\./g, '-')
		.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);
	const type = (contentType ?? '').split(';')[0]?.trim().toLowerCase() ?? '';
	const extension = EXTENSIONS[type];
	return `convertapi-${what}${extension ? `.${extension}` : ''}`;
}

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
		throw new Error(`ConvertAPI ${id} answered with a body that is not JSON`);
	}
}

/**
 * A download's body is usable when it isn't empty or an HTML page (a login
 * page, a proxy error), unless the route documents HTML. `files.download`
 * returns a stored file as it is, and a conversion can store HTML
 * (`docx.toHtml` with `StoreFile`), so the HTML-page test can't apply there:
 * core's binary transport passes only the content type and the bytes, with no
 * file metadata to tell a stored page from a proxy's.
 */
export function isUsableFile(
	operation: ConvertapiOperationDefinition,
	bytes: Uint8Array,
	contentType: string | null | undefined,
): boolean {
	const type = (contentType ?? '').split(';')[0]?.trim().toLowerCase() ?? '';
	const storedFile = operation.id === 'files.download';
	if ((operation.fileTypes ?? []).some((t) => t.includes('html'))) return true;
	if (type.includes('html') && !storedFile) return false;
	// An empty file is a file when it comes back with a type the route
	// documents; an empty body without one is a proxy or a dropped answer.
	if (bytes.byteLength === 0) {
		return (operation.fileTypes ?? []).some(
			(t) => t.toLowerCase() === type && type !== '',
		);
	}
	if (storedFile) return true;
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
export function createConvertapiOperation<Id extends ConvertapiOperationId>(
	id: Id,
): ConvertapiOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = convertapiOperationFor(id);
		const parsedInput = getConvertapiInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for convertapi ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		// Send what was validated, not the caller's object.
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid: Record<string, unknown> = { ...parsedInput.data };
		const fields = convertapiInputFields(id);
		const wireNames = new Map(fields.map((field) => [field.name, field.wire]));
		const wire = (name: string) => wireNames.get(name) ?? name;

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

		const timeoutMs =
			conversionTimeoutMs(operation, valid) ?? operation.timeoutMs;
		const request: ConvertapiRequest = {
			method: operation.method,
			path: operation.path,
			pathParameters,
			query,
			headers,
			// A route documented without a body is read as bytes: core turns both
			// an empty body and JSON it can't decode into `undefined`, and only
			// the second is an error.
			...(operation.response === 'empty'
				? { responseType: 'binary' as const }
				: {}),
			...(timeoutMs ? { timeoutMs } : {}),
			sensitive: customerMapKeys(operation.input, parsedInput.data),
		};
		// Fields the vendor sets itself never go back, even when the caller passes an object it read.
		for (const name of operation.serverSetFields ?? []) delete valid[name];
		if (operation.request === 'multipart') {
			request.body = await buildForm(operation, valid, wire);
		}

		// `unknown` because the response is untrusted until the output schema parses it.
		let response: unknown;
		if (operation.response === 'file') {
			request.responseType = 'binary';
			const binary = await makeConvertapiRequest(ctx, request);
			if (!isBinaryResponse(binary))
				throw new Error('ConvertAPI returned no file');
			if (!isUsableFile(operation, binary.bytes, binary.contentType)) {
				throw new Error(`ConvertAPI ${id} answered without a file`);
			}
			// Up to 100 MB inline when no host keeps files (a larger file's base64
			// nears the runtime's string limit); a host that does caps inline
			// content at its own limit.
			response = toFileOutput(binary.bytes, binary.contentType, {
				filename: fileNameFor(id, binary.contentType),
				maxBytes: CONVERTAPI_INLINE_MAX_BYTES,
			});
		} else if (operation.response === 'empty') {
			// The spec documents no body, so the 2xx status is the answer; a body
			// that is neither empty nor JSON throws instead of counting as one.
			checkEmptyBody(id, await makeConvertapiRequest(ctx, request));
			response = { success: true };
		} else {
			const result = await makeConvertapiRequest(ctx, request);
			// Core hands back a non-JSON body as a string; an HTML page there is a
			// proxy or login page, never a ConvertAPI answer.
			if (typeof result === 'string' && /^\s*<(!doctype|html)/i.test(result)) {
				throw new Error(
					`ConvertAPI ${id} answered with an HTML page, not JSON`,
				);
			}
			if (result === undefined) {
				throw new Error(`ConvertAPI ${id} answered without a valid JSON body`);
			}
			response = result;
		}

		// GET /user also answers with the account's credentials: dropped here.
		response = withoutCredentials(id, response);

		// The output schema is built from the documented response; a body that
		// doesn't match it is an error, never replaced with a default.
		const parsedOutput = getConvertapiOutputSchema(id).safeParse(response);
		if (!parsedOutput.success) {
			throw new Error(
				`ConvertAPI ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
			);
		}

		// Inputs and results hold documents, images and other files sent for conversion, the converted files, form data and account usage: log only which operation ran.
		await logEventFromContext(
			ctx,
			'convertapi.operation',
			{ operationId: id },
			'completed',
		);
		return parsedOutput.data as ConvertapiOperationOutputs[Id];
	};
}
