import type { CorsairEndpoint } from 'corsair/core';
import type { BinaryResponse, FileInput } from 'corsair/http';
import { resolveFileInput } from 'corsair/http';
import type { HevyRequest } from '../client';
import { HEVY_UPLOAD_MAX_BYTES, makeHevyRequest } from '../client';
import type { HevyContext } from '../index';
import { protectHevyOutput } from '../privacy';
import type { HevyOperationDefinition } from './manifest';
import {
	getHevyInputSchema,
	getHevyOutputSchema,
	hevyInputFields,
	hevyOperationFor,
	MASKED_KEY,
	maskedIssuePath,
} from './openapi-schema';
import type { HevyOperationId, HevyOperationInputs } from './operation-types';

import type { HevyEndpointOutputs } from './types';

export type HevyOperationEndpoint<Id extends HevyOperationId> = CorsairEndpoint<
	HevyContext,
	HevyOperationInputs[Id],
	HevyEndpointOutputs[Id]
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
										hevyInputFields(id)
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
export function fileFields(operation: HevyOperationDefinition): Set<string> {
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
async function bytesOf(value: unknown, maxBytes = HEVY_UPLOAD_MAX_BYTES) {
	return resolveFileInput(value as FileInput, {
		maxBytes,
		fallbackName: 'file',
	});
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
		throw new Error(`Hevy ${id} answered with a body that is not JSON`);
	}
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
export function createHevyOperation<Id extends HevyOperationId>(
	id: Id,
): HevyOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = hevyOperationFor(id);
		const suppliedInput = input ?? {};
		let callerInput: unknown = suppliedInput;
		if (
			operation.serverSetFields &&
			typeof suppliedInput === 'object' &&
			!Array.isArray(suppliedInput)
		) {
			const body: Record<string, unknown> = { ...suppliedInput };
			for (const name of operation.serverSetFields) delete body[name];
			callerInput = body;
		}
		const parsedInput = getHevyInputSchema(id).safeParse(callerInput);
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for hevy ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		// Send what was validated, not the caller's object.
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid: Record<string, unknown> = { ...parsedInput.data };
		const fields = hevyInputFields(id);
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

		const request: HevyRequest = {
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
			...(operation.timeoutMs ? { timeoutMs: operation.timeoutMs } : {}),
		};
		// `unknown` because each body field keeps its validated type.
		const body: Record<string, unknown> = {};
		for (const [name, value] of Object.entries(valid)) {
			if (value !== undefined) body[wire(name)] = value;
		}
		if (operation.request === 'json') {
			request.body = operation.bodyField ? rawBody : body;
		} else if (operation.request === 'binary') {
			const resolved = await bytesOf(rawBody, 10_000_000);
			request.body = resolved.file;
			const mediaType = resolved.contentType.toLowerCase();
			if (!['image/jpeg', 'image/png', 'image/webp'].includes(mediaType)) {
				throw new Error('Hevy image uploads take JPEG, PNG, or WebP');
			}
			request.mediaType = mediaType;
		}

		// `unknown` because the response is untrusted until the output schema parses it.
		let response: unknown;
		if (operation.response === 'empty') {
			// The spec documents no body, so the 2xx status is the answer; a body
			// that is neither empty nor JSON throws instead of counting as one.
			checkEmptyBody(id, await makeHevyRequest(ctx, request));
			response = { success: true };
		} else {
			const result = await makeHevyRequest(ctx, request);
			// Core hands back a non-JSON body as a string; an HTML page there is a
			// proxy or login page, never a Hevy answer.
			if (
				operation.method === 'GET' &&
				typeof result === 'string' &&
				/^\s*<(!doctype|html)/i.test(result)
			) {
				throw new Error(`Hevy ${id} answered with an HTML page, not JSON`);
			}
			if (operation.method === 'GET' && result === undefined) {
				throw new Error(`Hevy ${id} answered without a valid JSON body`);
			}
			response = protectHevyOutput(result, ctx.key);
		}

		// The output schema is built from the documented response; a body that
		// doesn't match it is an error, never replaced with a default.
		const parsedOutput = getHevyOutputSchema(id).safeParse(response);
		if (!parsedOutput.success) {
			// The provider may have applied the write. Do not replay it or
			// claim the operation succeeded when only the HTTP status is known.
			if (operation.method !== 'GET' && operation.response === 'json')
				return {
					httpStatus: '2xx',
					responseVerified: false,
					response,
				} as HevyEndpointOutputs[Id];
			throw new Error(
				`Hevy ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
			);
		}

		return parsedOutput.data as HevyEndpointOutputs[Id];
	};
}
