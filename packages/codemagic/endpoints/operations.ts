import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { BinaryResponse } from 'corsair/http';
import { toFileOutput } from 'corsair/http';
import type { CodemagicRequest } from '../client';
import { makeCodemagicRequest } from '../client';
import type { CodemagicContext } from '../index';
import type { CodemagicOperationDefinition } from './manifest';
import {
	codemagicInputFields,
	codemagicOperationFor,
	customerMapKeys,
	getCodemagicInputSchema,
	getCodemagicOutputSchema,
	MASKED_KEY,
	maskedIssuePath,
} from './openapi-schema';
import type {
	CodemagicOperationId,
	CodemagicOperationInputs,
	CodemagicOperationOutputs,
} from './operation-types';

export type CodemagicOperationEndpoint<Id extends CodemagicOperationId> =
	CorsairEndpoint<
		CodemagicContext,
		CodemagicOperationInputs[Id],
		CodemagicOperationOutputs[Id]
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
										codemagicInputFields(id)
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
 * `codemagic-artifacts-download.zip`.
 */
export function fileNameFor(id: string, contentType?: string | null): string {
	const what = id
		.replace(/\./g, '-')
		.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);
	const type = (contentType ?? '').split(';')[0]?.trim().toLowerCase() ?? '';
	const extension = EXTENSIONS[type];
	return `codemagic-${what}${extension ? `.${extension}` : ''}`;
}

/** Marks a 2xx that came back without a body. */
const EMPTY = Symbol('empty');

/**
 * An artifact's short_lived_download_url downloads it without the API token
 * (a credential-like value), so it never goes back to the caller. When its
 * path is /artifacts/<group>/<id>/<file>, those parts come back as
 * `download`: what artifacts.download and artifacts.createPublicUrl take.
 */
export function withoutArtifactUrls(value: unknown): unknown {
	if (Array.isArray(value)) return value.map(withoutArtifactUrls);
	if (!value || typeof value !== 'object') return value;
	const out: Record<string, unknown> = {};
	for (const [key, item] of Object.entries(value)) {
		if (key === 'short_lived_download_url') {
			const parts = artifactParts(item);
			if (parts) out.download = parts;
			continue;
		}
		out[key] = withoutArtifactUrls(item);
	}
	return out;
}

function artifactParts(url: unknown) {
	if (typeof url !== 'string') return undefined;
	try {
		const segments = new URL(url).pathname.split('/').filter(Boolean);
		if (segments.length !== 4 || segments[0] !== 'artifacts') return undefined;
		const [artifact_group, artifact_id, file_name] = segments
			.slice(1)
			.map((segment) => decodeURIComponent(segment));
		return { artifact_group, artifact_id, file_name };
	} catch {
		return undefined;
	}
}

/** Why a Codemagic API route answers an HTML page (live 2026-12-08). */
const HTML_PAGE_HINT =
	'Codemagic answers its web app page for an API path it does not serve, most often because an id in the path does not exist';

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
	if (/^\s*<(!doctype html|html)/i.test(text)) {
		throw new Error(
			`Codemagic ${id} answered with an HTML page, not JSON: ${HTML_PAGE_HINT}`,
		);
	}
	try {
		return JSON.parse(text);
	} catch {
		// The body itself stays out of the message: it can hold user data.
		throw new Error(`Codemagic ${id} answered with a body that is not JSON`);
	}
}

/**
 * A download's body is usable when it isn't empty or an HTML page (a login
 * page, a proxy error), unless the route documents HTML.
 */
export function isUsableFile(
	operation: CodemagicOperationDefinition,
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
export function createCodemagicOperation<Id extends CodemagicOperationId>(
	id: Id,
): CodemagicOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = codemagicOperationFor(id);
		const parsedInput = getCodemagicInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for codemagic ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		// Send what was validated, not the caller's object.
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid: Record<string, unknown> = { ...parsedInput.data };
		const fields = codemagicInputFields(id);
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

		const request: CodemagicRequest = {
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
			const binary = await makeCodemagicRequest(ctx, request);
			if (!isBinaryResponse(binary))
				throw new Error('Codemagic returned no file');
			if (!isUsableFile(operation, binary.bytes, binary.contentType)) {
				throw new Error(
					`Codemagic ${id} answered without a file (an empty body or an HTML page): ${HTML_PAGE_HINT}`,
				);
			}
			response = toFileOutput(binary.bytes, binary.contentType, {
				filename: fileNameFor(id, binary.contentType),
			});
		} else if (operation.response === 'empty') {
			// The spec documents no body, so the 2xx status is the answer. A body
			// is still read: JSON is fine, but bytes that aren't JSON point at
			// something other than Codemagic (a proxy page) and throw instead of
			// counting as a success.
			decodeMaybeEmpty(id, await makeCodemagicRequest(ctx, request));
			response = { success: true };
		} else {
			let result = await makeCodemagicRequest(ctx, request);
			// Core hands back a non-JSON body as a string; an HTML page there is a
			// proxy or login page, never a Codemagic answer.
			if (typeof result === 'string' && /^\s*<(!doctype|html)/i.test(result)) {
				throw new Error(
					`Codemagic ${id} answered with an HTML page, not JSON: ${HTML_PAGE_HINT}`,
				);
			}
			if (operation.emptyOk) {
				result = decodeMaybeEmpty(id, result);
			}
			response = result === EMPTY ? { success: true } : result;
		}

		// The output schema is built from the documented response; a body that
		// doesn't match it is an error, never replaced with a default.
		if (operation.response !== 'file') response = withoutArtifactUrls(response);
		const parsedOutput = getCodemagicOutputSchema(id).safeParse(response);
		if (!parsedOutput.success) {
			throw new Error(
				`Codemagic ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
			);
		}

		// Inputs and results hold builds, apps and team settings: log only which operation ran.
		await logEventFromContext(
			ctx,
			'codemagic.operation',
			{ operationId: id },
			'completed',
		);
		return parsedOutput.data as CodemagicOperationOutputs[Id];
	};
}
