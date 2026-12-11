import type { CorsairEndpoint } from 'corsair/core';
import type { BinaryResponse, FileInput } from 'corsair/http';
import {
	downloadPublicFile,
	resolveFileInput,
	toFileOutput,
} from 'corsair/http';
import type { SkyvernRequest } from '../client';
import { makeSkyvernRequest, SKYVERN_UPLOAD_MAX_BYTES } from '../client';
import type { SkyvernContext } from '../index';
import type { SkyvernOperationDefinition } from './manifest';
import {
	getSkyvernInputSchema,
	getSkyvernOutputSchema,
	MASKED_KEY,
	maskedIssuePath,
	skyvernInputFields,
	skyvernOperationFor,
} from './openapi-schema';
import type {
	SkyvernOperationId,
	SkyvernOperationInputs,
	SkyvernOperationOutputs,
} from './operation-types';

import { sanitizeSkyvernRead } from './sanitize';

export type SkyvernOperationEndpoint<Id extends SkyvernOperationId> =
	CorsairEndpoint<
		SkyvernContext,
		SkyvernOperationInputs[Id],
		SkyvernOperationOutputs[Id]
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
										skyvernInputFields(id)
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
export function fileFields(operation: SkyvernOperationDefinition): Set<string> {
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
async function bytesOf(value: unknown, maxBytes = SKYVERN_UPLOAD_MAX_BYTES) {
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
	operation: SkyvernOperationDefinition,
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
 * `skyvern-artifacts-download.pdf`.
 */
export function fileNameFor(id: string, contentType?: string | null): string {
	const what = id
		.replace(/\./g, '-')
		.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);
	const type = (contentType ?? '').split(';')[0]?.trim().toLowerCase() ?? '';
	const extension = EXTENSIONS[type];
	return `skyvern-${what}${extension ? `.${extension}` : ''}`;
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
		throw new Error(`Skyvern ${id} answered with a body that is not JSON`);
	}
}

/**
 * A download's body is usable when it isn't empty or an HTML page (a login
 * page, a proxy error), unless the route documents HTML.
 */
export function isUsableFile(
	operation: SkyvernOperationDefinition,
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
 * One endpoint per manifest operation. The caller passes one flat object;
 * each named field goes to the path, query string or a header as the spec
 * says, and everything else is the request body.
 */
async function downloadRunArtifact(
	ctx: SkyvernContext,
	runId: string,
	artifactId: string,
) {
	const listing = await makeSkyvernRequest(ctx, {
		method: 'GET',
		path: '/v1/runs/{run_id}/artifacts',
		pathParameters: { run_id: runId },
	});
	if (!Array.isArray(listing))
		throw new Error('Skyvern returned no artifact list');
	const artifact = listing.find(
		(item) =>
			item && typeof item === 'object' && item.artifact_id === artifactId,
	);
	if (!artifact)
		throw new Error('Skyvern did not list this artifact in the requested run');
	const url: unknown = artifact.signed_url;
	if (url == null) return undefined;
	if (typeof url !== 'string' || !url.startsWith('https://')) {
		throw new Error('Skyvern returned no signed HTTPS URL for this artifact');
	}
	const maxBytes = 25 * 1024 * 1024;
	const file = await downloadPublicFile(url, { maxBytes }).catch(
		(error: unknown) => {
			const reason =
				error instanceof Error
					? error.message
					: 'Could not download the artifact';
			throw new Error(reason.replace(/https?:\/\/[^\s"'<>]+/g, '[REDACTED]'));
		},
	);
	return toFileOutput(file.bytes, file.contentType, {
		filename:
			file.filename ?? fileNameFor('artifacts.download', file.contentType),
		maxBytes,
	});
}

export function createSkyvernOperation<Id extends SkyvernOperationId>(
	id: Id,
): SkyvernOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = skyvernOperationFor(id);
		const parsedInput = getSkyvernInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for skyvern ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		// Send what was validated, not the caller's object.
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid: Record<string, unknown> = { ...parsedInput.data };
		if (id === 'agents.run' && valid.workflow_id !== undefined) {
			valid.agent_id ??= valid.workflow_id;
			valid.workflow_id = undefined;
		}
		const fields = skyvernInputFields(id);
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
					query[field.wire] = queryValue(value);
					break;
			}
		}

		const request: SkyvernRequest = {
			method: operation.method,
			path: operation.path,
			pathParameters,
			query,
			headers,
			// A route that may answer with no body is read as bytes: core turns
			// both an empty body and JSON it can't decode into `undefined`, and
			// only the second is an error.
			...(operation.emptyOk || operation.response === 'empty'
				? { responseType: 'binary' as const }
				: {}),
		};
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

		// A write Skyvern answered with a 2xx has landed (tasks.run and agents.run
		// start billed runs): an answer of another shape (a body where none is
		// documented, an HTML page, no JSON, data the schema doesn't know) comes
		// back masked as `{ success, raw }` instead of an error that invites a
		// second send (Y90, Y110). Core's request() exposes no status, only that
		// it was a 2xx. Reads still throw.
		const landed = operation.method !== 'GET';
		const asLanded = (raw: unknown) =>
			// Cast through `unknown`: the landed shape is outside the documented outputs.
			({
				success: true,
				raw: sanitizeSkyvernRead(
					id,
					typeof raw === 'string' ? raw.slice(0, 2000) : raw,
				),
			}) as unknown as SkyvernOperationOutputs[Id];
		// `unknown` because the raw answer is bytes or text from core.
		const asText = (raw: unknown): unknown =>
			isBinaryResponse(raw) ? new TextDecoder().decode(raw.bytes) : raw;

		// `unknown` because the response is untrusted until the output schema parses it.
		let response: unknown;
		if (id === 'artifacts.download' && typeof valid.run_id === 'string') {
			const artifactId = pathParameters.artifact_id;
			if (!artifactId) throw new Error('Skyvern requires an artifact ID');
			response = await downloadRunArtifact(ctx, valid.run_id, artifactId);
		}
		if (response === undefined && operation.response === 'file') {
			request.responseType = 'binary';
			const binary = await makeSkyvernRequest(ctx, request);
			if (!isBinaryResponse(binary))
				throw new Error('Skyvern returned no file');
			if (!isUsableFile(operation, binary.bytes, binary.contentType)) {
				throw new Error(`Skyvern ${id} answered without a file`);
			}
			response = toFileOutput(binary.bytes, binary.contentType, {
				filename: fileNameFor(id, binary.contentType),
			});
		} else if (response === undefined && operation.response === 'empty') {
			// The spec documents no body, so the 2xx status is the answer. A body
			// is still read: JSON is fine, but bytes that aren't JSON point at
			// something other than Skyvern (a proxy page) and throw instead of
			// counting as a success.
			const raw = await makeSkyvernRequest(ctx, request);
			try {
				decodeMaybeEmpty(id, raw);
			} catch (error) {
				if (!landed) throw error;
				return asLanded(asText(raw));
			}
			response = { success: true };
		} else if (response === undefined) {
			let result = await makeSkyvernRequest(ctx, request);
			// Core hands back a non-JSON body as a string; an HTML page there is a
			// proxy or login page, never a Skyvern answer.
			if (typeof result === 'string' && /^\s*<(!doctype|html)/i.test(result)) {
				if (landed) return asLanded(result);
				throw new Error(`Skyvern ${id} answered with an HTML page, not JSON`);
			}
			if (operation.emptyOk) {
				try {
					result = decodeMaybeEmpty(id, result);
				} catch (error) {
					if (!landed) throw error;
					return asLanded(asText(result));
				}
			}
			if (result === undefined) {
				if (landed) return asLanded('');
				throw new Error(`Skyvern ${id} answered without a valid JSON body`);
			}
			response = result === EMPTY ? { success: true } : result;
		}

		// The output schema is built from the documented response; a read whose
		// body doesn't match it is an error, never replaced with a default.
		const parsedOutput = getSkyvernOutputSchema(id).safeParse(response);
		if (!parsedOutput.success) {
			if (landed) return asLanded(response);
			throw new Error(
				`Skyvern ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
			);
		}

		return sanitizeSkyvernRead(
			id,
			parsedOutput.data,
		) as SkyvernOperationOutputs[Id];
	};
}
