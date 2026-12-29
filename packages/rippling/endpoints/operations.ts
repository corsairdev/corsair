import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { BinaryResponse, FileInput } from 'corsair/http';
import { ApiError, resolveFileInput, toFileOutput } from 'corsair/http';
import type { RipplingRequest } from '../client';
import {
	makeRipplingRequest,
	RIPPLING_API_BASE,
	RIPPLING_UPLOAD_MAX_BYTES,
} from '../client';
import type { RipplingContext } from '../index';
import { sensitiveOptionsFor, withoutSensitive } from '../sensitive';
import {
	downloadOf,
	fieldOf,
	fileNameOf,
	RIPPLING_FORM_UPLOADS,
	RIPPLING_LINK_DOWNLOADS,
	RIPPLING_RECORD_DOWNLOADS,
	readSignedFile,
	recordFileOf,
	sendToUploadForm,
	uploadFormOf,
	withoutUploadForm,
} from '../transfers';
import type { RipplingOperationDefinition } from './manifest';
import {
	getRipplingInputSchema,
	getRipplingOutputSchema,
	maskedIssuePath,
	plainSentValues,
	ripplingEmptyAsNull,
	ripplingFieldsAt,
	ripplingInputFields,
	ripplingOperationFor,
} from './openapi-schema';
import type {
	RipplingOperationId,
	RipplingOperationInputs,
	RipplingOperationOutputs,
} from './operation-types';

export type RipplingOperationEndpoint<Id extends RipplingOperationId> =
	CorsairEndpoint<
		RipplingContext,
		RipplingOperationInputs[Id],
		RipplingOperationOutputs[Id]
	>;

type Issue = {
	path: readonly PropertyKey[];
	message: string;
	code?: string;
	keys?: readonly string[];
};

/**
 * Issue paths and zod's messages, which name what was expected rather than the
 * value sent ("Invalid input: expected string, received number"). Map keys
 * (metadata keys) are masked, and so is every unknown key the caller sent; the
 * message lists the fields that object takes instead (Y47).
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
			const fields = (names: readonly string[]) =>
				names.length > 40
					? `${names.slice(0, 40).join(', ')} and ${names.length - 40} more`
					: names.join(', ') || 'no fields';
			const message =
				issue.code === 'unrecognized_keys'
					? `${unknown} unknown field${unknown === 1 ? '' : 's'}; ${
							issue.path.length === 0 && mode === 'input'
								? `this operation takes ${fields(ripplingInputFields(id).map((field) => field.name))}`
								: `this object takes ${fields(ripplingFieldsAt(id, issue.path))}`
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

/**
 * files.upload, Rippling's file workflow in one call
 * (developer.rippling.com/documentation/rest-api/guides/file-uploads): create
 * the file record, send the file to the signed S3 form it answers with
 * (fields first, file last), then confirm the upload. The answer is the
 * confirmed record (`status: active`) without the form (Y32).
 */
async function ripplingFormUpload(
	ctx: RipplingContext,
	id: string,
	operation: RipplingOperationDefinition,
	// `unknown` because the fields are this operation's validated input.
	valid: Record<string, unknown>,
): Promise<unknown> {
	const { file: input, ...fields } = valid;
	const file = await resolveFileInput(input as FileInput, {
		maxBytes: RIPPLING_UPLOAD_MAX_BYTES,
		fallbackName: 'file',
	});
	const record = await makeRipplingRequest(ctx, {
		method: operation.method,
		path: operation.path,
		body: fields,
	});
	// The file record's id comes first: without it no upload can be confirmed,
	// so no bytes go out.
	const fileId = fieldOf(record, 'id');
	if (typeof fileId !== 'string' || fileId.length === 0) {
		throw new Error(
			`Rippling ${id} answered without a file id; nothing was uploaded`,
		);
	}
	await sendToUploadForm(
		id,
		uploadFormOf(id, record),
		file,
		`Rippling registered file ${fileId}, which stays in awaiting_upload without its file (other APIs refuse it): call ${id} again, which registers a new one`,
	);
	return withoutUploadForm(await confirmUpload(ctx, fileId));
}

/** Waits before each new confirm, while S3 has not shown the upload yet. */
export const RIPPLING_CONFIRM_WAITS_MS: readonly number[] = [1000, 2000];

/**
 * `POST /files/{id}/confirm-upload/` (no body) unlocks the file. A 400
 * `upload_not_found_in_s3` ("Confirm was called too early") is tried again
 * after 1 and 2 seconds.
 */
async function confirmUpload(
	ctx: RipplingContext,
	fileId: string,
): Promise<unknown> {
	for (let attempt = 0; ; attempt++) {
		try {
			return await makeRipplingRequest(ctx, {
				method: 'POST',
				path: '/files/{id}/confirm-upload/',
				pathParameters: { id: fileId },
			});
		} catch (error) {
			const wait = RIPPLING_CONFIRM_WAITS_MS[attempt];
			if (
				wait !== undefined &&
				error instanceof ApiError &&
				error.status === 400 &&
				JSON.stringify(error.body ?? null).includes('upload_not_found_in_s3')
			) {
				await new Promise((done) => setTimeout(done, wait));
				continue;
			}
			throw error;
		}
	}
}

/**
 * sites.downloadFile: Rippling answers with a short-lived signed link; the
 * plugin reads the file from it, checks Rippling's SHA-256, and answers with
 * the file (Y50, Y54).
 */
async function ripplingLinkedFile(
	ctx: RipplingContext,
	id: string,
	request: RipplingRequest,
) {
	const answer = await makeRipplingRequest(ctx, request);
	const download = downloadOf(id, answer);
	const file = await readSignedFile(id, download);
	return toFileOutput(file.bytes, file.contentType, {
		filename: fileNameOf(download.path) ?? 'file',
	});
}

/**
 * A download op (review 5, item 7): reads the record from its own route
 * (without the selector inputs, which pick the file), takes the file link
 * and returns the file (Y20, Y54). The record read is a GET, so its errors
 * and retries are a read's.
 */
async function ripplingRecordFile(
	ctx: RipplingContext,
	id: string,
	request: RipplingRequest,
) {
	const plan = RIPPLING_RECORD_DOWNLOADS[id];
	if (!plan) throw new Error(`Rippling ${id} is not a download op`);
	// `unknown` because query values are validated scalars or lists.
	const query: Record<string, unknown> = { ...(request.query ?? {}) };
	// `unknown` because the selectors are validated inputs.
	const pick: Record<string, unknown> = {};
	for (const name of plan.selectors) {
		pick[name] = query[name];
		delete query[name];
	}
	const record = await makeRipplingRequest(ctx, { ...request, query });
	const found = recordFileOf(id, plan, record, pick);
	const file = await readSignedFile(id, found);
	if (file.bytes.byteLength === 0) {
		throw new Error(`Rippling ${id}: the file link answered with no file`);
	}
	return toFileOutput(file.bytes, file.contentType, {
		filename: fileNameOf(found.filename) ?? 'file',
	});
}

/**
 * A list answer's `next_link` is the next page's URL, with the original
 * filter and order. Its `cursor` comes back as `next_cursor`, for the caller
 * to pass as `cursor` on the same operation; null on the last page.
 */
// `unknown` because the answer is parsed Rippling JSON.
export function withNextCursor(answer: unknown): unknown {
	if (
		typeof answer !== 'object' ||
		answer === null ||
		Array.isArray(answer) ||
		!('next_link' in answer)
	) {
		return answer;
	}
	const link = answer.next_link;
	let cursor: string | null = null;
	if (typeof link === 'string' && link.length > 0) {
		try {
			cursor = new URL(link, RIPPLING_API_BASE).searchParams.get('cursor');
		} catch {
			cursor = null;
		}
	}
	return { ...answer, next_cursor: cursor };
}

/** Top-level input fields that hold a file. */
export function fileFields(
	operation: RipplingOperationDefinition,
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
async function bytesOf(value: unknown) {
	return resolveFileInput(value as FileInput, {
		maxBytes: RIPPLING_UPLOAD_MAX_BYTES,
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
	operation: RipplingOperationDefinition,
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
 * `rippling-bills-downloadFile.zip`.
 */
export function fileNameFor(id: string, contentType?: string | null): string {
	const what = id
		.replace(/\./g, '-')
		.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);
	const type = (contentType ?? '').split(';')[0]?.trim().toLowerCase() ?? '';
	const extension = EXTENSIONS[type];
	return `rippling-${what}${extension ? `.${extension}` : ''}`;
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
		throw new Error(`Rippling ${id} answered with a body that is not JSON`);
	}
}

/**
 * A download's body is usable when it isn't empty or an HTML page (a login
 * page, a proxy error), unless the route documents HTML.
 */
export function isUsableFile(
	operation: RipplingOperationDefinition,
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
 * A path value that may hold slashes (`downloads/report.pdf`): each segment is
 * encoded on its own, so the slashes stay and nothing else can change the
 * route. Empty, `.` and `..` segments are refused.
 */
export function encodeSlashPath(value: string): string {
	const segments = value.replace(/^\/+/, '').split('/');
	if (segments.some((part) => part === '' || part === '.' || part === '..')) {
		throw new Error('Invalid Rippling file path');
	}
	return segments.map(encodeURIComponent).join('/');
}

/**
 * Routes sent as POST (or another write method) that only read: a 2xx with an
 * answer of another shape there is an error, as on GET (Y90).
 */
const READ_POSTS: ReadonlySet<string> = new Set([
	'customObjectComments.checkMentionAccess',
	'customObjectRecords.query',
]);

/**
 * Y105: a 2xx with no body is a success, on a read too. The answer says so,
 * instead of an error that invites the call again.
 */
function emptyAnswer(id: string): Record<string, unknown> {
	return {
		ok: true,
		status: '2xx',
		note: `Rippling answered ${id} with a 2xx and no body.`,
	};
}

/**
 * Y90: a write Rippling answered with a 2xx has landed. When its answer is not
 * the documented shape (no body, a body where none is documented, an HTML
 * page, other fields), it comes back as it came, masked, with a note: never
 * as an error, which would invite the agent to send the write again. Core
 * hands back a success without its exact code, so the status is `2xx`.
 */
function landedWrite(
	id: string,
	why: string,
	// `unknown` because the answer is whatever Rippling sent.
	answer: unknown,
): Record<string, unknown> {
	return {
		landed: true,
		status: '2xx',
		note: `Rippling answered ${id} with a 2xx, so the write is done, but the answer was ${why}. Don't send it again: read the record to check it.${
			typeof answer === 'string'
				? ` The answer was text (${answer.length} characters), left out because it can't be checked for secrets.`
				: ''
		}`,
		answer: typeof answer === 'string' ? null : (answer ?? null),
	};
}

/**
 * Text that holds a JSON object or list, parsed, so the masks see its fields
 * (Y110); any other value as it is.
 */
// `unknown` because the value is whatever Rippling sent.
function jsonOfText(value: unknown): unknown {
	if (typeof value !== 'string') return value;
	try {
		const parsed: unknown = JSON.parse(value);
		return typeof parsed === 'object' && parsed !== null ? parsed : value;
	} catch {
		return value;
	}
}

/** decodeMaybeEmpty, except a write's body that is not JSON comes back as text (Y90). */
// `unknown` because the value is core's answer: bytes, JSON or text.
function decodeLanded(write: boolean, id: string, value: unknown): unknown {
	try {
		return decodeMaybeEmpty(id, value);
	} catch (error) {
		if (!write || !isBinaryResponse(value)) throw error;
		return new TextDecoder().decode(value.bytes);
	}
}

/**
 * One endpoint per manifest operation. The caller passes one flat object;
 * each named field goes to the path, query string or a header as the spec
 * says, and everything else is the request body.
 */
export function createRipplingOperation<Id extends RipplingOperationId>(
	id: Id,
): RipplingOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = ripplingOperationFor(id);
		const parsedInput = getRipplingInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for rippling ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		// Send what was validated, not the caller's object.
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid: Record<string, unknown> = { ...parsedInput.data };
		const fields = ripplingInputFields(id);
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

		// Slash-keeping values are encoded here, segment by segment, and sent
		// as they are; the route keeps its placeholder for error URLs.
		const rawPathValues = new Set<string>();
		for (const field of fields) {
			const value = pathParameters[field.wire];
			if (!field.slashes || value === undefined) continue;
			pathParameters[field.wire] = encodeSlashPath(value);
			rawPathValues.add(pathParameters[field.wire] as string);
		}

		const request: RipplingRequest = {
			method: operation.method,
			plain: plainSentValues(operation.input, parsedInput.data),
			path: operation.path,
			...(rawPathValues.size > 0 ? { rawPathValues } : {}),
			pathParameters,
			query,
			headers,
			// A route that may answer with no body is read as bytes: core turns
			// both an empty body and JSON it can't decode into `undefined`, and
			// only the second is an error.
			...(operation.response === 'empty'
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
		} else if (
			operation.request === 'multipart' &&
			!RIPPLING_FORM_UPLOADS.has(id)
		) {
			request.body = await buildForm(operation, valid, wire);
		}

		// `unknown` because the response is untrusted until the output schema parses it.
		let response: unknown;
		// Y90: a write answered with a 2xx has landed (landedWrite).
		const write = !READ_POSTS.has(id) && operation.method !== 'GET';
		let unexpected: string | undefined;
		if (RIPPLING_FORM_UPLOADS.has(id)) {
			response = await ripplingFormUpload(ctx, id, operation, valid);
		} else if (RIPPLING_LINK_DOWNLOADS.has(id)) {
			response = await ripplingLinkedFile(ctx, id, request);
		} else if (id in RIPPLING_RECORD_DOWNLOADS) {
			response = await ripplingRecordFile(ctx, id, request);
		} else if (operation.response === 'file') {
			request.responseType = 'binary';
			const binary = await makeRipplingRequest(ctx, request);
			if (!isBinaryResponse(binary))
				throw new Error('Rippling returned no file');
			if (!isUsableFile(operation, binary.bytes, binary.contentType)) {
				throw new Error(`Rippling ${id} answered without a file`);
			}
			response = toFileOutput(binary.bytes, binary.contentType, {
				filename: fileNameFor(id, binary.contentType),
			});
		} else if (operation.response === 'empty') {
			// The spec documents no body, so the 2xx status is the answer. A body
			// is still read: any body there (JSON or not) means the route did
			// something other than documented, so it throws instead of counting
			// as a success.
			const answer = decodeLanded(
				write,
				id,
				await makeRipplingRequest(ctx, request),
			);
			if (answer !== EMPTY) {
				if (!write) {
					throw new Error(
						`Rippling ${id} answered with a body; the route is documented without one`,
					);
				}
				unexpected ??= 'a body, where the route is documented without one';
			}
			response = answer === EMPTY ? { success: true } : answer;
		} else {
			const result = await makeRipplingRequest(ctx, request);
			// Core hands back a non-JSON body as a string; an HTML page there is a
			// proxy or login page, never a Rippling answer.
			if (typeof result === 'string' && /^\s*<(!doctype|html)/i.test(result)) {
				if (!write) {
					throw new Error(
						`Rippling ${id} answered with an HTML page, not JSON`,
					);
				}
				unexpected ??= 'an HTML page, not JSON';
			}
			if (result === undefined) {
				// Y105: an empty 2xx answer is a success, on a read too.
				if (!write) return emptyAnswer(id) as RipplingOperationOutputs[Id];
				unexpected ??= 'no JSON body';
			}
			response = result;
		}

		response = withNextCursor(response);

		// The output schema is built from the documented response; a body that
		// doesn't match it is an error, never replaced with a default.
		const outputSchema = getRipplingOutputSchema(id);
		const parsedOutput = outputSchema.safeParse(
			ripplingEmptyAsNull(outputSchema, response),
		);
		if (write && (unexpected !== undefined || !parsedOutput.success)) {
			await logEventFromContext(
				ctx,
				'rippling.operation',
				{ operationId: id, unexpectedAnswer: true },
				'completed',
			);
			// The write landed: its answer comes back masked (Y90, Y110).
			return withoutSensitive(
				landedWrite(
					id,
					unexpected ??
						(parsedOutput.success
							? 'not the documented shape'
							: `not the documented shape (${describeIssues(id, parsedOutput.error.issues, 'output', 3)})`),
					jsonOfText(response),
				),
				sensitiveOptionsFor(id),
			) as RipplingOperationOutputs[Id];
		}
		if (!parsedOutput.success) {
			throw new Error(
				`Rippling ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
			);
		}

		// Inputs and results hold worker, pay, time and spend details: log only which operation ran.
		await logEventFromContext(
			ctx,
			'rippling.operation',
			{ operationId: id },
			'completed',
		);
		// National identifiers, secret settings, upload forms and signed links
		// never reach the caller (see sensitive.ts); the same names go on every
		// route.
		return withoutSensitive(
			parsedOutput.data,
			sensitiveOptionsFor(id),
		) as RipplingOperationOutputs[Id];
	};
}
