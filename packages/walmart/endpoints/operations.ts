import type { CorsairEndpoint } from 'corsair/core';
import type { BinaryResponse, FileInput } from 'corsair/http';
import { resolveFileInput, toFileOutput } from 'corsair/http';
import type { WalmartRequest } from '../client';
import {
	accessTokenOf,
	downloadWalmartReport,
	makeWalmartRequest,
	protectWalmartOutput,
	WALMART_UPLOAD_MAX_BYTES,
} from '../client';
import type { WalmartContext } from '../index';
import type { WalmartOperationDefinition } from './manifest';
import {
	getWalmartInputSchema,
	getWalmartOutputSchema,
	MASKED_KEY,
	maskedIssuePath,
	walmartInputFields,
	walmartOperationFor,
} from './openapi-schema';
import type {
	WalmartOperationId,
	WalmartOperationInputs,
	WalmartOperationOutputs,
} from './operation-types';

export type WalmartOperationEndpoint<Id extends WalmartOperationId> =
	CorsairEndpoint<
		WalmartContext,
		WalmartOperationInputs[Id],
		WalmartOperationOutputs[Id]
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
										walmartInputFields(id)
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
export function fileFields(operation: WalmartOperationDefinition): Set<string> {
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
async function bytesOf(value: unknown, maxBytes = WALMART_UPLOAD_MAX_BYTES) {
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
	operation: WalmartOperationDefinition,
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
		} else if (Array.isArray(value) && name !== 'documentTypes') {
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
 * `walmart-feeds-download-fitment-errors.pdf`.
 */
export function fileNameFor(id: string, contentType?: string | null): string {
	const what = id
		.replace(/\./g, '-')
		.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);
	const type = (contentType ?? '').split(';')[0]?.trim().toLowerCase() ?? '';
	const extension = EXTENSIONS[type];
	return `walmart-${what}${extension ? `.${extension}` : ''}`;
}

/**
 * A download's body is usable when it isn't empty or an HTML page (a login
 * page, a proxy error), unless the route documents HTML.
 */
export function isUsableFile(
	operation: WalmartOperationDefinition,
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
function wfsPagination(value: unknown): Record<string, number | string> {
	const headers = (value as { headers?: unknown } | undefined)?.headers;
	if (!headers || typeof headers !== 'object') return {};
	return Object.fromEntries(
		Object.entries(headers).filter(
			([name, value]) =>
				['totalCount', 'limit', 'offset'].includes(name) &&
				(Number.isSafeInteger(value) ||
					(typeof value === 'string' && /^\d+$/.test(value))),
		),
	);
}

export function createWalmartOperation<Id extends WalmartOperationId>(
	id: Id,
): WalmartOperationEndpoint<Id> {
	// Keep the async implementation independent of Id. Inferring Awaited over
	// the entire Marketplace response union exhausts the TypeScript heap.
	// The operation's paired input/output schemas validate the dispatch below.
	return (ctx, input) =>
		executeWalmartOperation(id, ctx, input) as Promise<
			WalmartOperationOutputs[Id]
		>;
}

// `unknown` in and out on purpose: this one dispatcher serves all 224 operations. The input is
// parsed with the operation's own input schema on the first line, and the result with its output
// schema before returning; createWalmartOperation restores the per-operation types for callers.
async function executeWalmartOperation(
	id: WalmartOperationId,
	ctx: WalmartContext,
	input: unknown,
): Promise<unknown> {
	const operation = walmartOperationFor(id);
	const parsedInput = getWalmartInputSchema(id).safeParse(input ?? {});
	if (!parsedInput.success) {
		// Paths and messages only: zod's messages name what was expected, not the value sent.
		throw new Error(
			`Invalid input for walmart ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
		);
	}
	// Send what was validated, not the caller's object.
	// `unknown` is necessary because the fields differ per operation; each was just validated.
	const valid: Record<string, unknown> = { ...parsedInput.data };
	const fields = walmartInputFields(id);
	const wireNames = new Map(fields.map((field) => [field.name, field.wire]));
	const wire = (name: string) => wireNames.get(name) ?? name;

	const pathParameters: Record<string, string> = {};
	// `unknown` because query values are validated scalars or lists.
	const query: Record<string, unknown> = { ...operation.fixedQuery };
	const headers: Record<string, string> = { ...operation.fixedHeaders };
	if (id !== 'reports.download' && operation.fileTypes?.length)
		headers.Accept = operation.fileTypes.join(', ');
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

	const request: WalmartRequest = {
		method: operation.method,
		path: operation.path,
		pathParameters,
		query,
		headers,
		...(operation.timeoutMs ? { timeoutMs: operation.timeoutMs } : {}),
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

	if (id === 'inventory.update') body.sku = query.sku;
	if (id === 'orders.refundLines') {
		body.orderRefund = {
			...(body.orderRefund as Record<string, unknown>),
			purchaseOrderId: pathParameters.purchaseOrderId,
		};
	}
	let answer: { status: number; body: unknown };
	if (id === 'reports.download') {
		answer = await downloadWalmartReport(ctx, request);
	} else {
		if (operation.response === 'file') request.responseType = 'binary';
		answer = await makeWalmartRequest(ctx, request);
	}
	let result = answer.body;
	if (operation.response === 'file') {
		if (
			!isBinaryResponse(result) ||
			!isUsableFile(operation, result.bytes, result.contentType)
		) {
			throw new Error(`Walmart ${id} answered without a file`);
		}
		result = toFileOutput(result.bytes, result.contentType, {
			filename: fileNameFor(id, result.contentType),
		});
	} else {
		result = protectWalmartOutput(result, accessTokenOf(ctx.key));
		if (
			(id === 'inventory.listWfs' ||
				id === 'inventory.listLegacyWfs' ||
				id.startsWith('wfs.')) &&
			result &&
			typeof result === 'object' &&
			!Array.isArray(result)
		) {
			const headers = wfsPagination(answer.body);
			if (Object.keys(headers).length) result = { ...result, headers };
		}
	}
	const parsed = getWalmartOutputSchema(id).safeParse(result);
	if (!parsed.success) {
		if (
			!operation.readOnly &&
			operation.method !== 'GET' &&
			operation.response !== 'file'
		) {
			return {
				success: true,
				status: answer.status,
				...(result === undefined ? {} : { body: result }),
			};
		}
		throw new Error(
			`Walmart ${id} response did not match its documented schema: ${describeIssues(id, parsed.error.issues, 'output', 3)}`,
		);
	}
	return parsed.data;
}
