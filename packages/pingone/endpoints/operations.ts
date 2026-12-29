import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { BinaryResponse, FileInput } from 'corsair/http';
import { resolveFileInput, toFileOutput } from 'corsair/http';
import type { PingOneRequest } from '../client';
import { makePingOneRequest, PINGONE_UPLOAD_MAX_BYTES } from '../client';
import type { PingOneContext } from '../index';
import type { PingOneOperationDefinition } from './manifest';
import {
	customerMapKeys,
	getPingOneInputSchema,
	getPingOneOutputSchema,
	MASKED_KEY,
	maskedIssuePath,
	pingoneInputFields,
	pingoneOperationFor,
} from './openapi-schema';
import type {
	PingOneOperationId,
	PingOneOperationInputs,
	PingOneOperationOutputs,
} from './operation-types';

export type PingOneOperationEndpoint<Id extends PingOneOperationId> =
	CorsairEndpoint<
		PingOneContext,
		PingOneOperationInputs[Id],
		PingOneOperationOutputs[Id]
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
					? `${unknown} unknown field${unknown === 1 ? '' : 's'}${unknown === 1 ? ` (${MASKED_KEY})` : ''}${
							issue.path.length === 0 && mode === 'input'
								? `; this operation takes ${
										pingoneInputFields(id)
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
export function fileFields(operation: PingOneOperationDefinition): Set<string> {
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
/**
 * The image type of an upload: its stated image/* type, else the type its first
 * bytes show (PNG, JPEG or GIF, the types PingOne takes for images).
 */
function imageType(stated: string, bytes: Uint8Array): string | undefined {
	const type = stated.split(';')[0]?.trim().toLowerCase() ?? '';
	if (/^image\/[\w.+-]+$/.test(type)) return type;
	const starts = (...prefix: number[]) =>
		prefix.every((byte, at) => bytes[at] === byte);
	if (starts(0x89, 0x50, 0x4e, 0x47)) return 'image/png';
	if (starts(0xff, 0xd8, 0xff)) return 'image/jpeg';
	if (starts(0x47, 0x49, 0x46, 0x38)) return 'image/gif';
	return undefined;
}

async function bytesOf(value: unknown, maxBytes = PINGONE_UPLOAD_MAX_BYTES) {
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
	operation: PingOneOperationDefinition,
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

/**
 * Credential fields removed from these operations' answers (X80). PingOne
 * returns a RADIUS gateway's shared secrets in clear (live 2026-12-09); the
 * LDAP bind password and the email and phone delivery providers' passwords and
 * tokens are removed in case PingOne returns them. Paths are relative to the
 * object (`[]` walks a list); a list answer applies them to each `_embedded`
 * item.
 */
const CREDENTIAL_OUTPUT_FIELDS: Partial<Record<string, readonly string[]>> = {
	'applications.get': ['clientSecret'],
	'applications.list': ['clientSecret'],
	'emailDeliverySettings.get': [
		'password',
		'authentication.password',
		'authentication.authToken',
		'authentication.clientSecret',
		'authentication.headerValue',
	],
	'emailDeliverySettings.update': [
		'password',
		'authentication.password',
		'authentication.authToken',
		'authentication.clientSecret',
		'authentication.headerValue',
	],
	'gateways.create': [
		'bindPassword',
		'defaultSharedSecret',
		'radiusClients[].sharedSecret',
		'kerberos.serviceAccountPassword',
		'credentials[].credential',
	],
	'gateways.get': [
		'bindPassword',
		'defaultSharedSecret',
		'radiusClients[].sharedSecret',
		'kerberos.serviceAccountPassword',
		'credentials[].credential',
	],
	'gateways.list': [
		'bindPassword',
		'defaultSharedSecret',
		'radiusClients[].sharedSecret',
		'kerberos.serviceAccountPassword',
		'credentials[].credential',
	],
	'gateways.update': [
		'bindPassword',
		'defaultSharedSecret',
		'radiusClients[].sharedSecret',
		'kerberos.serviceAccountPassword',
		'credentials[].credential',
	],
	'phoneDeliverySettings.create': [
		'authToken',
		'authentication.password',
		'authentication.authToken',
		'authentication.clientSecret',
		'authentication.headerValue',
	],
	'phoneDeliverySettings.get': [
		'authToken',
		'authentication.password',
		'authentication.authToken',
		'authentication.clientSecret',
		'authentication.headerValue',
	],
	'phoneDeliverySettings.list': [
		'authToken',
		'authentication.password',
		'authentication.authToken',
		'authentication.clientSecret',
		'authentication.headerValue',
	],
	'phoneDeliverySettings.update': [
		'authToken',
		'authentication.password',
		'authentication.authToken',
		'authentication.clientSecret',
		'authentication.headerValue',
	],
	'resources.get': ['clientSecret'],
	'resources.list': ['clientSecret'],
};

function dropPath(value: unknown, parts: readonly string[]): void {
	const [head, ...rest] = parts;
	if (head === undefined || !value || typeof value !== 'object') return;
	const list = head.endsWith('[]');
	const key = list ? head.slice(0, -2) : head;
	const record = value as Record<string, unknown>;
	if (!(key in record)) return;
	if (!list && rest.length === 0) {
		Reflect.deleteProperty(record, key);
		return;
	}
	const next = record[key];
	if (!list) {
		dropPath(next, rest);
		return;
	}
	if (Array.isArray(next)) {
		for (const item of next) dropPath(item, rest);
	}
}

/** The answer of `id` without the credential fields it may carry. */
function dropCredentialFields<T>(id: string, value: T): T {
	const fields = CREDENTIAL_OUTPUT_FIELDS[id];
	if (!fields || !value || typeof value !== 'object') return value;
	const targets: unknown[] = [value];
	const embedded = (value as { _embedded?: unknown })._embedded;
	if (embedded && typeof embedded === 'object') {
		for (const items of Object.values(embedded)) {
			if (Array.isArray(items)) targets.push(...items);
		}
	}
	for (const target of targets) {
		for (const field of fields) dropPath(target, field.split('.'));
	}
	return value;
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
 * `pingone-authorization-versions-get-deployment-package.json`.
 */
export function fileNameFor(id: string, contentType?: string | null): string {
	const what = id
		.replace(/\./g, '-')
		.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);
	const type = (contentType ?? '').split(';')[0]?.trim().toLowerCase() ?? '';
	const extension = EXTENSIONS[type];
	return `pingone-${what}${extension ? `.${extension}` : ''}`;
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
		throw new Error(`PingOne ${id} answered with a body that is not JSON`);
	}
}

/**
 * A download's body is usable when it isn't empty or an HTML page (a login
 * page, a proxy error), unless the route documents HTML.
 */
/**
 * Routes that answer 409 "Ambiguous handler methods" to core's default
 * `Accept: application/json` (live 2026-12-09). They serve HAL JSON.
 */
const JSON_ACCEPT: Readonly<Record<string, string>> = {
	'authorizationVersions.get': 'application/hal+json',
};

export function isUsableFile(
	operation: PingOneOperationDefinition,
	bytes: Uint8Array,
	contentType: string | null | undefined,
): boolean {
	const type = (contentType ?? '').split(';')[0]?.trim().toLowerCase() ?? '';
	if ((operation.fileTypes ?? []).some((t) => t.includes('html'))) return true;
	if (type.includes('html')) return false;
	// A documented file type is the file, whatever its bytes look like (an
	// HTML report downloaded as application/octet-stream). Only a body
	// without a documented type is sniffed for a proxy or login page.
	if (
		bytes.byteLength > 0 &&
		(operation.fileTypes ?? []).some((t) => t.toLowerCase() === type)
	) {
		return true;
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
export function createPingOneOperation<Id extends PingOneOperationId>(
	id: Id,
): PingOneOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = pingoneOperationFor(id);
		const parsedInput = getPingOneInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for pingone ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		// Send what was validated, not the caller's object.
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid: Record<string, unknown> = { ...parsedInput.data };
		const fields = pingoneInputFields(id);
		const wireNames = new Map(fields.map((field) => [field.name, field.wire]));
		const wire = (name: string) => wireNames.get(name) ?? name;

		const pathParameters: Record<string, string> = {};
		// `unknown` because query values are validated scalars or lists.
		const query: Record<string, unknown> = {};
		const headers: Record<string, string> = {};
		const accept = JSON_ACCEPT[id];
		if (accept) headers.Accept = accept;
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

		const request: PingOneRequest = {
			method: operation.method,
			path: operation.path,
			pathParameters,
			query: { ...query, ...operation.fixedQuery },
			headers,
			// A route that may answer with no body is read as bytes: core turns
			// both an empty body and JSON it can't decode into `undefined`, and
			// only the second is an error.
			...(operation.emptyOk || operation.response === 'empty'
				? { responseType: 'binary' as const }
				: {}),
			...(operation.timeoutMs ? { timeoutMs: operation.timeoutMs } : {}),
			...(operation.host ? { host: operation.host } : {}),
			sensitive: customerMapKeys(operation.input, parsedInput.data),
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
			if (operation.bodyMediaType) request.mediaType = operation.bodyMediaType;
		} else if (operation.request === 'multipart') {
			request.body = await buildForm(operation, valid, wire);
		} else if (operation.request === 'binary') {
			const resolved = await bytesOf(rawBody, operation.maxUploadBytes);
			request.body = operation.base64Body
				? Buffer.from(await resolved.file.arrayBuffer()).toString('base64')
				: resolved.file;
			// PingOne takes an image as itself: its own image type, its name in Content-Disposition.
			const type = imageType(resolved.contentType, resolved.bytes);
			if (!type) {
				throw new Error(
					'PingOne images must be image files (png, jpeg or gif); give the file a contentType.',
				);
			}
			request.mediaType = type;
			// Header values are ASCII: a name with other characters (ロゴ.png) goes up
			// as image plus its extension, since a non-ASCII header value throws.
			const given = (resolved.filename || 'image').replace(/["\\\r\n]/g, '');
			const name = /^[\x20-\x7e]+$/.test(given)
				? given
				: `image${/\.[A-Za-z0-9]{1,8}$/.exec(given)?.[0] ?? ''}`;
			headers['Content-Disposition'] = `attachment; filename="${name}"`;
		}

		// `unknown` because the response is untrusted until the output schema parses it.
		let response: unknown;
		if (operation.response === 'file') {
			request.responseType = 'binary';
			// A download asks for the types the route documents: some answer 400
			// to `application/json` or `*/*` (Azure DevOps blob zips).
			if (operation.fileTypes?.length) {
				request.headers = {
					Accept: operation.fileTypes.join(', '),
					...headers,
				};
			}
			const binary = await makePingOneRequest(ctx, request);
			if (!isBinaryResponse(binary))
				throw new Error('PingOne returned no file');
			if (!isUsableFile(operation, binary.bytes, binary.contentType)) {
				throw new Error(`PingOne ${id} answered without a file`);
			}
			response = toFileOutput(binary.bytes, binary.contentType, {
				filename: fileNameFor(id, binary.contentType),
			});
		} else if (operation.response === 'empty') {
			// The spec documents no body, so the 2xx status is the answer. A body
			// is still read: JSON is fine, but bytes that aren't JSON point at
			// something other than PingOne (a proxy page) and throw instead of
			// counting as a success.
			decodeMaybeEmpty(id, await makePingOneRequest(ctx, request));
			response = { success: true };
		} else {
			let result = await makePingOneRequest(ctx, request);
			// Core hands back a non-JSON body as a string; an HTML page there is a
			// proxy or login page, never a PingOne answer.
			// Core parses only application/json; the HAL JSON these routes send comes back as text.
			if (accept && typeof result === 'string') {
				try {
					result = JSON.parse(result);
				} catch {
					throw new Error(`PingOne ${id} answered with text that is not JSON`);
				}
			}
			if (typeof result === 'string' && /^\s*<(!doctype|html)/i.test(result)) {
				throw new Error(`PingOne ${id} answered with an HTML page, not JSON`);
			}
			if (operation.emptyOk) {
				result = decodeMaybeEmpty(id, result);
			}
			// A JSON route documents a body; an answer with none is an error, not a success.
			else if (result === undefined || result === null || result === '') {
				throw new Error(`PingOne ${id} answered with no body`);
			}
			response = result === EMPTY ? { success: true } : result;
		}

		// The output schema is built from the documented response; a body that
		// doesn't match it is an error, never replaced with a default.
		const parsedOutput = getPingOneOutputSchema(id).safeParse(response);
		if (!parsedOutput.success) {
			throw new Error(
				`PingOne ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
			);
		}

		// Inputs and results hold identities, credentials, applications and identity settings: log only which operation ran.
		await logEventFromContext(
			ctx,
			'pingone.operation',
			{ operationId: id },
			'completed',
		);
		return dropCredentialFields(
			id,
			parsedOutput.data,
		) as PingOneOperationOutputs[Id];
	};
}
