import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { BinaryResponse, FileInput } from 'corsair/http';
import { resolveFileInput, toFileOutput } from 'corsair/http';
import { larkApiBase, larkRegionFor } from '../auth';
import type { LarkRequest } from '../client';
import { LARK_UPLOAD_MAX_BYTES, makeLarkRequest } from '../client';
import type { LarkContext } from '../index';
import type { LarkOperationDefinition } from './manifest';
import { larkDefinitions } from './manifest';
import {
	getLarkInputSchema,
	getLarkOutputSchema,
	larkInputFields,
	larkOperationFor,
	maskedIssuePath,
} from './openapi-schema';
import type {
	LarkOperationId,
	LarkOperationInputs,
	LarkOperationOutputs,
} from './operation-types';

export type LarkOperationEndpoint<Id extends LarkOperationId> = CorsairEndpoint<
	LarkContext,
	LarkOperationInputs[Id],
	LarkOperationOutputs[Id]
>;

type Issue = {
	path: readonly PropertyKey[];
	message: string;
	code?: string;
	keys?: readonly string[];
};

/**
 * Issue paths and zod's messages, which name what was expected rather than the
 * value sent (zod 4 never quotes the received value). Map keys are masked,
 * and so is every unknown key the caller sent; the message lists the fields
 * the operation takes instead.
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
										larkInputFields(id)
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
export function fileFields(operation: LarkOperationDefinition): Set<string> {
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

/**
 * The multipart form for an upload route, as Lark's SDKs send it (the
 * Node SDK posts `{ image_type, image }` with `Content-Type:
 * multipart/form-data`, larksuite/node-sdk `code-gen/projects/im.ts`): each
 * field is its own part, a file as a file part, anything else as text
 * (objects and lists as JSON). Each file is turned into bytes with core's
 * `resolveFileInput` (a public URL is downloaded, base64 is decoded); a bare
 * string in a file field is a URL.
 */
async function buildForm(
	operation: LarkOperationDefinition,
	// `unknown` because the body fields are validated per operation.
	body: Record<string, unknown>,
): Promise<FormData> {
	const files = fileFields(operation);
	const form = new FormData();
	for (const [name, value] of Object.entries(body)) {
		if (value === undefined || value === null) continue;
		if (files.has(name)) {
			const list = Array.isArray(value) ? value : [value];
			for (const item of list) {
				if (isFileValue(item) || typeof item === 'string') {
					const resolved = await resolveFileInput(item as FileInput, {
						maxBytes: LARK_UPLOAD_MAX_BYTES,
						fallbackName: 'file',
					});
					form.append(name, resolved.file, resolved.filename);
				}
			}
			continue;
		}
		form.append(
			name,
			typeof value === 'object' ? JSON.stringify(value) : String(value),
		);
	}
	return form;
}

/**
 * Sheets v2 import and write-image take a file as a JSON array of byte values
 * (`"image": [137, 80, 78, 71, ...]`, sheets-v2 `values_image` and `import`
 * pages). Their file fields take a file like any upload (a URL, base64 or a
 * Blob) and go out as that array.
 */
async function withByteArrays(
	operation: LarkOperationDefinition,
	// `unknown` because the body fields are validated per operation.
	body: Record<string, unknown>,
): Promise<Record<string, unknown>> {
	const files = fileFields(operation);
	if (files.size === 0) return body;
	const result = { ...body };
	for (const name of files) {
		const value = result[name];
		if (value === undefined || value === null) continue;
		const resolved = await resolveFileInput(value as FileInput, {
			maxBytes: LARK_UPLOAD_MAX_BYTES,
			fallbackName: 'file',
		});
		result[name] = Array.from(resolved.bytes);
	}
	return result;
}

/** File extensions for the content types downloads come back as. */
const EXTENSIONS: Record<string, string> = {
	'application/pdf': 'pdf',
	'application/zip': 'zip',
	'text/csv': 'csv',
	'text/plain': 'txt',
	'image/png': 'png',
	'image/jpeg': 'jpg',
	'image/gif': 'gif',
	'image/webp': 'webp',
	'video/mp4': 'mp4',
	'audio/ogg': 'opus',
	'application/vnd.openxmlformats-officedocument.wordprocessingml.document':
		'docx',
	'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': 'xlsx',
};

/**
 * What to call a downloaded file, from the operation and the content type:
 * `lark-files-download.pdf`.
 */
export function fileNameFor(id: string, contentType?: string | null): string {
	const what = id
		.replace(/\./g, '-')
		.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);
	const type = (contentType ?? '').split(';')[0]?.trim().toLowerCase() ?? '';
	const extension = EXTENSIONS[type];
	return `lark-${what}${extension ? `.${extension}` : ''}`;
}

/**
 * A download's body is usable when it isn't an HTML page (a login page, a
 * proxy error). An empty file is a file only when it comes back with a type.
 */
export function isUsableFile(
	bytes: Uint8Array,
	contentType: string | null | undefined,
): boolean {
	const type = (contentType ?? '').split(';')[0]?.trim().toLowerCase() ?? '';
	if (type.includes('html')) return false;
	if (bytes.byteLength === 0) return type !== '';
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
 * Query values: a list repeats the key (`user_ids=a&user_ids=b`, as Lark's
 * batch reads take it); an object in a list goes as JSON.
 */
// `unknown` because query values are validated scalars or lists.
export function queryValue(value: unknown): unknown {
	if (Array.isArray(value)) {
		return value.map((item) =>
			typeof item === 'object' && item !== null ? JSON.stringify(item) : item,
		);
	}
	return value;
}

const documentedValueCache = new Map<string, ReadonlySet<string>>();

/**
 * The values an operation's input only takes from a documented list (its
 * enums and constants: `open_id`, `chat_id`, `text`). They are not user
 * data, so an error that quotes one back keeps it (Lark's reason names the
 * value it refused); everything else the call sent is scrubbed.
 */
export function larkDocumentedValues(id: string): ReadonlySet<string> {
	const cached = documentedValueCache.get(id);
	if (cached) return cached;
	const found = new Set<string>();
	const seen = new Set<string>();
	// `unknown` because the manifest's JSON Schema nodes are free-form.
	const visit = (node: unknown, depth: number) => {
		if (depth > 64 || !node || typeof node !== 'object') return;
		if (Array.isArray(node)) {
			for (const item of node) visit(item, depth + 1);
			return;
		}
		// `unknown` because each keyword is narrowed where it is read.
		const record = node as Record<string, unknown>;
		if (typeof record.$ref === 'string') {
			if (seen.has(record.$ref)) return;
			seen.add(record.$ref);
			visit(larkDefinitions[record.$ref], depth + 1);
		}
		if (Array.isArray(record.enum)) {
			for (const value of record.enum) {
				if (typeof value === 'string') found.add(value);
			}
		}
		if (typeof record.const === 'string') found.add(record.const);
		for (const [key, value] of Object.entries(record)) {
			if (key !== 'enum' && key !== 'example' && key !== 'default') {
				visit(value, depth + 1);
			}
		}
	};
	visit(larkOperationFor(id).input, 0);
	documentedValueCache.set(id, found);
	return found;
}

const omittedFieldCache = new Map<string, ReadonlySet<string>>();

/**
 * The fields an operation's answer never returns (`x-corsair-omit` anywhere
 * in its response schema: a meeting password, a share link, an escrow token,
 * a signed attachment link). The output schema drops them from a parsed
 * answer; `withoutOmitted` drops them from one that didn't parse.
 */
export function larkOmittedFields(id: string): ReadonlySet<string> {
	const cached = omittedFieldCache.get(id);
	if (cached) return cached;
	const found = new Set<string>();
	const seen = new Set<string>();
	// `unknown` because the manifest's JSON Schema nodes are free-form.
	const visit = (node: unknown, depth: number) => {
		if (depth > 64 || !node || typeof node !== 'object') return;
		if (Array.isArray(node)) {
			for (const item of node) visit(item, depth + 1);
			return;
		}
		// `unknown` because each keyword is narrowed where it is read.
		const record = node as Record<string, unknown>;
		if (typeof record.$ref === 'string') {
			if (seen.has(record.$ref)) return;
			seen.add(record.$ref);
			visit(larkDefinitions[record.$ref], depth + 1);
		}
		const omitted = record['x-corsair-omit'];
		if (Array.isArray(omitted)) {
			for (const name of omitted) found.add(String(name));
		}
		for (const [key, value] of Object.entries(record)) {
			if (key !== 'enum' && key !== 'example' && key !== 'default') {
				visit(value, depth + 1);
			}
		}
	};
	visit(larkOperationFor(id).output, 0);
	omittedFieldCache.set(id, found);
	return found;
}

/**
 * A raw answer without the operation's omitted fields, at any depth (Y110):
 * an answer that didn't match its schema can still carry them, and the
 * schema's own drop never ran on it.
 */
// `unknown` because the answer is untrusted provider JSON.
export function withoutOmitted(
	value: unknown,
	fields: ReadonlySet<string>,
	depth = 0,
): unknown {
	if (fields.size === 0 || depth > 64) return value;
	if (Array.isArray(value)) {
		return value.map((item) => withoutOmitted(item, fields, depth + 1));
	}
	if (!value || typeof value !== 'object') return value;
	// `unknown` because each field keeps whatever Lark sent.
	const copy: Record<string, unknown> = {};
	for (const [key, item] of Object.entries(value)) {
		if (fields.has(key)) continue;
		copy[key] = withoutOmitted(item, fields, depth + 1);
	}
	return copy;
}

/**
 * The kind of a Lark access token: `t-…` is an app (tenant) token, `u-…` a
 * user token (server error 99991671: "token must start with t- or u-").
 */
export function larkTokenKind(token: string): 'tenant' | 'user' | undefined {
	if (token.startsWith('t-')) return 'tenant';
	if (token.startsWith('u-')) return 'user';
	return undefined;
}

/**
 * Fails before the call when the route doesn't take the token's kind (Lark
 * would answer 99991663 or 99991668, which reads like a broken sign-in).
 */
export function checkTokenKind(
	id: string,
	operation: LarkOperationDefinition,
	token: string,
): void {
	const kind = larkTokenKind(token);
	if (!kind || operation.tokens.includes(kind)) return;
	throw new Error(
		kind === 'tenant'
			? `Lark ${id} acts as a signed-in user and needs a user token: connect with the oauth_2 sign-in (the api_key sign-in gives an app token)`
			: `Lark ${id} acts as the app and needs an app (tenant) token: connect with the api_key sign-in (App ID and App Secret)`,
	);
}

/**
 * One endpoint per manifest operation. The caller passes one flat object;
 * each named field goes to the path or query string as the docs say, and
 * everything else is the request body.
 */
export function createLarkOperation<Id extends LarkOperationId>(
	id: Id,
): LarkOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = larkOperationFor(id);
		const parsedInput = getLarkInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for lark ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		checkTokenKind(id, operation, ctx.key);
		// Send what was validated, not the caller's object.
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid: Record<string, unknown> = { ...parsedInput.data };

		const pathParameters: Record<string, string> = {};
		// `unknown` because query values are validated scalars or lists.
		const query: Record<string, unknown> = {};
		for (const field of larkInputFields(id)) {
			if (field.in === 'body') continue;
			const value = valid[field.name];
			delete valid[field.name];
			if (value === undefined || value === null) continue;
			if (field.in === 'path') pathParameters[field.name] = String(value);
			else query[field.name] = queryValue(value);
		}

		const request: LarkRequest = {
			method: operation.method,
			path: operation.path,
			pathParameters,
			query,
			documented: larkDocumentedValues(id),
			...(operation.method === 'GET' ? {} : { write: true }),
			...(operation.timeoutSeconds
				? { timeout: operation.timeoutSeconds * 1000 }
				: {}),
		};
		// `unknown` because each body field keeps its validated type.
		const body: Record<string, unknown> = {};
		for (const [name, value] of Object.entries(valid)) {
			if (value !== undefined) body[name] = value;
		}
		if (operation.request === 'json') {
			request.body = await withByteArrays(operation, body);
		} else if (operation.request === 'multipart') {
			request.body = await buildForm(operation, body);
		}

		// `unknown` because core adds `_refreshAuth` to the context untyped.
		const refresh = (ctx as Record<string, unknown>)._refreshAuth;
		const call = {
			key: ctx.key,
			base: larkApiBase(await larkRegionFor(ctx)),
			...(typeof refresh === 'function'
				? { refresh: refresh as () => Promise<string> }
				: {}),
		};
		// `unknown` because the response is untrusted until the output schema parses it.
		let response: unknown;
		if (operation.response === 'file') {
			request.responseType = 'binary';
			const binary = await makeLarkRequest(call, request);
			if (!isBinaryResponse(binary)) throw new Error('Lark returned no file');
			if (!isUsableFile(binary.bytes, binary.contentType)) {
				throw new Error(`Lark ${id} answered without a file`);
			}
			response = toFileOutput(binary.bytes, binary.contentType, {
				filename: fileNameFor(id, binary.contentType),
			});
		} else {
			response = await makeLarkRequest(call, request);
		}

		// The output schema is built from the documented response; a read whose
		// body doesn't match it is an error, never replaced with a default. A
		// write Lark answered with a 2xx has landed, so its answer comes back
		// instead of an error that invites a second send (Y90), without the
		// fields the schema would have dropped (Y110).
		const parsedOutput = getLarkOutputSchema(id).safeParse(response);
		if (!parsedOutput.success) {
			if (operation.method !== 'GET' && operation.response !== 'file') {
				await logEventFromContext(
					ctx,
					'lark.operation',
					{ operationId: id, unexpectedAnswer: true },
					'completed',
				);
				return withoutOmitted(
					response,
					larkOmittedFields(id),
				) as LarkOperationOutputs[Id];
			}
			throw new Error(
				`Lark ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
			);
		}

		// Inputs and results hold messages, documents, calendars and contacts: log only which operation ran.
		await logEventFromContext(
			ctx,
			'lark.operation',
			{ operationId: id },
			'completed',
		);
		return parsedOutput.data as LarkOperationOutputs[Id];
	};
}
