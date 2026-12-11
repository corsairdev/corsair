import type { CorsairEndpoint } from 'corsair/core';
import type { BinaryResponse } from 'corsair/http';
import { toFileOutput } from 'corsair/http';
import type { ChiliPiperRequest } from '../client';
import { makeChiliPiperRequest } from '../client';
import type { ChiliPiperContext } from '../index';
import { maskChiliPiper } from '../privacy';
import type { ChiliPiperOperationDefinition } from './manifest';
import {
	chilipiperInputFields,
	chilipiperOperationFor,
	getChiliPiperInputSchema,
	getChiliPiperWireOutputSchema,
	MASKED_KEY,
	maskedIssuePath,
} from './openapi-schema';
import type {
	ChiliPiperOperationId,
	ChiliPiperOperationInputs,
} from './operation-types';
import type { ChiliPiperEndpointOutputs } from './types';

export type ChiliPiperOperationEndpoint<Id extends ChiliPiperOperationId> =
	CorsairEndpoint<
		ChiliPiperContext,
		ChiliPiperOperationInputs[Id],
		ChiliPiperEndpointOutputs[Id]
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
										chilipiperInputFields(id)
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
 * `chilipiper-assignment-tables-download-csv.pdf`.
 */
export function fileNameFor(id: string, contentType?: string | null): string {
	const what = id
		.replace(/\./g, '-')
		.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);
	const type = (contentType ?? '').split(';')[0]?.trim().toLowerCase() ?? '';
	const extension = EXTENSIONS[type];
	return `chilipiper-${what}${extension ? `.${extension}` : ''}`;
}

/**
 * A download's body is usable when it isn't empty or an HTML page (a login
 * page, a proxy error), unless the route documents HTML.
 */
export function isUsableFile(
	operation: ChiliPiperOperationDefinition,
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
export function createChiliPiperOperation<Id extends ChiliPiperOperationId>(
	id: Id,
): ChiliPiperOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = chilipiperOperationFor(id);
		const isRead = operation.method === 'GET' || operation.readOnly === true;
		const parsedInput = getChiliPiperInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for chilipiper ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		// Send what was validated, not the caller's object.
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid: Record<string, unknown> = { ...parsedInput.data };
		const fields = chilipiperInputFields(id);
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

		const request: ChiliPiperRequest = {
			method: operation.method,
			path: operation.path,
			pathParameters,
			query,
			headers,
			responseType: 'binary',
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
		}

		// `unknown` because the response is untrusted until the output schema parses it.
		let response: unknown;
		if (operation.response === 'file') {
			const binary = await makeChiliPiperRequest(ctx, request);
			if (!isBinaryResponse(binary))
				throw new Error('ChiliPiper returned no file');
			if (!isUsableFile(operation, binary.bytes, binary.contentType)) {
				throw new Error(`ChiliPiper ${id} answered without a file`);
			}
			response = toFileOutput(binary.bytes, binary.contentType, {
				filename: fileNameFor(id, binary.contentType),
			});
		} else if (operation.response === 'text') {
			request.headers = {
				Accept: 'text/plain, text/markdown, */*',
				...headers,
			};
			const binary = await makeChiliPiperRequest(ctx, request);
			if (!isBinaryResponse(binary))
				throw new Error('ChiliPiper returned no body');
			// A text route answers text; an HTML page is a proxy or login page.
			const type = (binary.contentType ?? '').toLowerCase();
			if (!type.startsWith('text/') || type.startsWith('text/html')) {
				throw new Error(
					`ChiliPiper ${id} answered with ${type || 'no content type'}, not text`,
				);
			}
			response = {
				text: new TextDecoder().decode(binary.bytes),
				contentType: binary.contentType ?? null,
			};
		} else if (operation.response === 'empty') {
			// The spec documents no body, so the 2xx status is the answer.
			await makeChiliPiperRequest(ctx, request);
			response = { success: true };
		} else {
			const result = await makeChiliPiperRequest(ctx, request);
			if (!isBinaryResponse(result))
				throw new Error('Chili Piper returned no response');
			const bodyText = new TextDecoder().decode(result.bytes).trim();
			if (!bodyText) return { success: true } as ChiliPiperEndpointOutputs[Id];
			try {
				response = JSON.parse(bodyText);
			} catch {
				if (isRead)
					throw new Error(`Chili Piper ${id} returned a non-JSON response`);
				return {
					success: true,
					unconfirmedResponse: true,
				} as ChiliPiperEndpointOutputs[Id];
			}
		}

		// Accept an unexpected 2xx write response without retrying the side effect.
		const masked =
			operation.response === 'file' ? response : maskChiliPiper(response);
		const parsedOutput = getChiliPiperWireOutputSchema(id).safeParse(masked);
		if (parsedOutput.success)
			return parsedOutput.data as ChiliPiperEndpointOutputs[Id];
		if (isRead) {
			throw new Error(
				`ChiliPiper ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
			);
		}

		return {
			success: true,
			unconfirmedResponse: true,
			...(typeof masked === 'object' && masked !== null
				? { rawResponse: masked }
				: {}),
		} as ChiliPiperEndpointOutputs[Id];
	};
}
