import type { CorsairEndpoint } from 'corsair/core';
import type { BinaryResponse, FileInput } from 'corsair/http';
import { FileOutputSchema, resolveFileInput, toFileOutput } from 'corsair/http';
import type { DocupilotRequest } from '../client';
import {
	DOCUPILOT_UPLOAD_MAX_BYTES,
	makeDocupilotRequest,
	tryGetStoredKey,
} from '../client';
import type { DocupilotContext } from '../index';
import type { DocupilotOperationDefinition } from './manifest';
import {
	docupilotConversionLinkSchema,
	docupilotInputFields,
	docupilotOperationFor,
	getDocupilotInputSchema,
	getDocupilotOutputSchema,
	MASKED_KEY,
	maskedIssuePath,
} from './openapi-schema';
import type {
	DocupilotOperationId,
	DocupilotOperationInputs,
	DocupilotOperationOutputs,
} from './operation-types';

export type DocupilotOperationEndpoint<Id extends DocupilotOperationId> =
	CorsairEndpoint<
		DocupilotContext,
		DocupilotOperationInputs[Id],
		DocupilotOperationOutputs[Id]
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
										docupilotInputFields(id)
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
	operation: DocupilotOperationDefinition,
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
async function bytesOf(value: unknown, maxBytes = DOCUPILOT_UPLOAD_MAX_BYTES) {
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
	operation: DocupilotOperationDefinition,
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
 * `docupilot-content-blocks-preview.pdf`.
 */
export function fileNameFor(id: string, contentType?: string | null): string {
	const what = id
		.replace(/\./g, '-')
		.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);
	const type = (contentType ?? '').split(';')[0]?.trim().toLowerCase() ?? '';
	const extension = EXTENSIONS[type];
	return `docupilot-${what}${extension ? `.${extension}` : ''}`;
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
		throw new Error(`Docupilot ${id} answered with a body that is not JSON`);
	}
}

/**
 * A download's body is usable when it isn't empty or an HTML page (a login
 * page, a proxy error), unless the route documents HTML.
 */
export function isUsableFile(
	operation: DocupilotOperationDefinition,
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

const privateOutputFields = new Set([
	'password',
	// An Eversign signer's PIN opens the document it signs.
	'pin',
	'success_callback_headers',
	'success_callback_url',
	'success_callback_payload',
	'headers',
	'webhook_secret',
]);

function withoutCredentials(
	value: unknown,
	preserveMergeData = false,
	deliveryRoute = false,
): unknown {
	if (preserveMergeData) return value;
	if (Array.isArray(value))
		return value.map((item) => withoutCredentials(item, false, deliveryRoute));
	if (!value || typeof value !== 'object') return value;
	const delivery =
		deliveryRoute || ('type' in value && value.type === 'webhook');
	return Object.fromEntries(
		Object.entries(value)
			.filter(
				([key]) =>
					!privateOutputFields.has(key) &&
					!(delivery && (key === 'url' || key === 'payload')),
			)
			.map(([key, child]) => [
				key,
				withoutCredentials(
					child,
					['merge_data', 'test_data', 'payload', 'metadata'].includes(key),
				),
			]),
	);
}

/**
 * One endpoint per manifest operation. The caller passes one flat object;
 * each named field goes to the path, query string or a header as the spec
 * says, and everything else is the request body.
 */
export function createDocupilotOperation<Id extends DocupilotOperationId>(
	id: Id,
): DocupilotOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = docupilotOperationFor(id);
		const fields = docupilotInputFields(id);
		const pathFields = new Set(
			fields.filter((field) => field.in === 'path').map((field) => field.name),
		);
		const serverSetFields = new Set(
			operation.serverSetFields?.filter((name) => !pathFields.has(name)),
		);
		const args =
			input && serverSetFields.size > 0
				? Object.fromEntries(
						Object.entries(input).filter(([key]) => !serverSetFields.has(key)),
					)
				: input;
		const parsedInput = getDocupilotInputSchema(id).safeParse(args ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for docupilot ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		// Send what was validated, not the caller's object.
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid: Record<string, unknown> = { ...parsedInput.data };
		if (
			operation.input.properties &&
			Object.hasOwn(operation.input.properties, 'workspaceId')
		) {
			const idFromFactory =
				ctx.tenantId === 'default' ? ctx.options.workspaceId : undefined;
			valid.workspaceId ??=
				idFromFactory ??
				(await tryGetStoredKey(() => ctx.keys?.get_workspace_id()));
			if (typeof valid.workspaceId !== 'string' || !valid.workspaceId.trim()) {
				throw new Error(
					'Supply workspaceId or store it on the Docupilot account',
				);
			}
		}

		if (id === 'batches.trigger') {
			const limit = typeof valid.maxRows === 'number' ? valid.maxRows : 100;
			valid.maxRows = undefined;
			const draft = await createDocupilotOperation('batches.getDraft')(ctx, {
				template_id: Number(valid.template_id),
				id: Number(valid.id),
				workspaceId: String(valid.workspaceId),
			});
			if (draft.delimiter !== valid.delimiter) {
				throw new Error(
					'Save the delimiter with batches.updateDraft before triggering this batch',
				);
			}
			if (
				typeof draft.row_count !== 'number' ||
				!Number.isSafeInteger(draft.row_count) ||
				draft.row_count < 1 ||
				draft.row_count > limit
			) {
				throw new Error(
					`Docupilot batch requires a confirmed row count between 1 and ${limit} before generation`,
				);
			}
		}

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

		const request: DocupilotRequest = {
			method: operation.method,
			timeoutMs: operation.timeoutMs,
			path: operation.path,
			pathParameters,
			query,
			headers,
			// A route documented without a body is read as bytes: core turns both
			// an empty body and JSON it can't decode into `undefined`, and only
			// the second is an error.
			...(operation.response === 'empty' || operation.fileTypes?.length
				? { responseType: 'binary' as const }
				: {}),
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
		let outputSchema = getDocupilotOutputSchema(id);
		if (operation.response === 'file') {
			request.responseType = 'binary';
			const binary = await makeDocupilotRequest(ctx, request);
			if (!isBinaryResponse(binary))
				throw new Error('Docupilot returned no file');
			if (!isUsableFile(operation, binary.bytes, binary.contentType)) {
				throw new Error(`Docupilot ${id} answered without a file`);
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
			const binary = await makeDocupilotRequest(ctx, request);
			if (!isBinaryResponse(binary))
				throw new Error('Docupilot returned no body');
			// A text route answers text; an HTML page is a proxy or login page.
			const type = (binary.contentType ?? '').toLowerCase();
			if (!type.startsWith('text/') || type.startsWith('text/html')) {
				throw new Error(
					`Docupilot ${id} answered with ${type || 'no content type'}, not text`,
				);
			}
			response = {
				text: new TextDecoder().decode(binary.bytes),
				contentType: binary.contentType ?? null,
			};
		} else if (operation.response === 'empty') {
			// The spec documents no body, so the 2xx status is the answer; a body
			// that is neither empty nor JSON throws instead of counting as one.
			checkEmptyBody(id, await makeDocupilotRequest(ctx, request));
			response = { success: true };
		} else if (operation.fileTypes?.length) {
			const result = await makeDocupilotRequest(ctx, request);
			if (!isBinaryResponse(result))
				throw new Error('Docupilot returned no data');
			const media = (result.contentType ?? '')
				.split(';')[0]
				?.trim()
				.toLowerCase();
			const isJson = media === 'application/json' || media?.endsWith('+json');
			if (isJson && query.response_type !== 'stream') {
				try {
					response = JSON.parse(new TextDecoder().decode(result.bytes));
				} catch {
					throw new Error(`Docupilot ${id} answered without valid JSON`);
				}
				if (id === 'files.convert')
					outputSchema = docupilotConversionLinkSchema;
			} else {
				if (
					query.response_type === 'url' ||
					!media ||
					!operation.fileTypes.includes(media) ||
					!isUsableFile(operation, result.bytes, result.contentType)
				) {
					throw new Error(
						`Docupilot ${id} did not return the requested conversion format`,
					);
				}
				response = toFileOutput(result.bytes, result.contentType, {
					filename: fileNameFor(id, result.contentType),
				});
				outputSchema = FileOutputSchema;
			}
		} else {
			const result = await makeDocupilotRequest(ctx, request);
			// Core hands back a non-JSON body as a string; an HTML page there is a
			// proxy or login page, never a Docupilot answer.
			if (typeof result === 'string' && /^\s*<(!doctype|html)/i.test(result)) {
				throw new Error(`Docupilot ${id} answered with an HTML page, not JSON`);
			}
			if (result === undefined) {
				throw new Error(`Docupilot ${id} answered without a valid JSON body`);
			}
			response = result;
		}

		// The output schema is built from the documented response; a body that
		// doesn't match it is an error, never replaced with a default.
		const parsedOutput = outputSchema.safeParse(response);
		if (!parsedOutput.success) {
			throw new Error(
				`Docupilot ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
			);
		}

		return (
			operation.response === 'json' && id !== 'batches.upload'
				? withoutCredentials(
						parsedOutput.data,
						id === 'documents.getTestData',
						id.startsWith('deliveries.'),
					)
				: parsedOutput.data
		) as DocupilotOperationOutputs[Id];
	};
}
