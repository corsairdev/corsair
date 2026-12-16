import { randomUUID } from 'node:crypto';
import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { BinaryResponse, FileInput } from 'corsair/http';
import { resolveFileInput, toFileOutput } from 'corsair/http';
import { deelClientIdOf } from '../auth';
import type { DeelCallContext, DeelRequest } from '../client';
import { DEEL_UPLOAD_MAX_BYTES, makeDeelRequest } from '../client';
import type { DeelContext } from '../index';
import {
	sensitiveOptionsFor,
	signingKeysOf,
	withoutSensitive,
} from '../sensitive';
import {
	appendFormField,
	DEEL_FORM_UPLOADS,
	DEEL_LINK_DOWNLOADS,
	DEEL_RECORD_DOWNLOADS,
	downloadLinkOf,
	findRecordFile,
	pendingFileOf,
	readSignedFile,
	sendToUploadForm,
	uploadFormOf,
	withoutUploadForm,
} from '../transfers';
import type { DeelOperationDefinition } from './manifest';
import {
	deelEmptyAsNull,
	deelFieldsAt,
	deelInputFields,
	deelOperationFor,
	getDeelInputSchema,
	getDeelOutputSchema,
	getDeelResponseBodySchema,
	maskedIssuePath,
	plainSentValues,
} from './openapi-schema';
import type {
	DeelOperationId,
	DeelOperationInputs,
	DeelOperationOutputs,
} from './operation-types';
import {
	DEEL_API_VERSIONS,
	DEEL_BETA_OPERATIONS,
	DEEL_EMPTY_BODY_OPERATIONS,
	DEEL_FILE_PATHS,
	DEEL_IDEMPOTENT_OPERATIONS,
} from './versions';

export type DeelOperationEndpoint<Id extends DeelOperationId> = CorsairEndpoint<
	DeelContext,
	DeelOperationInputs[Id],
	DeelOperationOutputs[Id]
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
								? `this operation takes ${fields(deelInputFields(id).map((field) => field.name))}`
								: `this object takes ${fields(deelFieldsAt(id, issue.path))}`
						}`
					: issue.message ||
						(issue.code ?? 'invalid value').replaceAll('_', ' ');
			return `${where}: ${message}`;
		})
		.join('; ');
}

/** The call context: the endpoint's, plus the OAuth app's client id for `x-client-id`. */
async function deelCallOf(ctx: DeelContext): Promise<DeelCallContext> {
	const clientId = await deelClientIdOf(ctx);
	return clientId ? { ...ctx, clientId } : ctx;
}

/** The answer of a route that sends a signed link: the file read from it (Y50, Y54). */
async function deelLinkedFile(
	call: DeelCallContext,
	id: string,
	request: DeelRequest,
) {
	const answer = await makeDeelRequest(call, request);
	// A file Deel is still making: the task to poll with, never an error.
	const pending = pendingFileOf(id, answer);
	if (pending) return pending;
	const link = downloadLinkOf(id, answer);
	const file = await readSignedFile(id, link);
	if (file.bytes.byteLength === 0) {
		throw new Error(`Deel ${id}: the file link answered with no file`);
	}
	return toFileOutput(file.bytes, file.contentType, {
		filename: fileNameFor(id, file.contentType),
	});
}

/**
 * A download op (review 5, item 7): reads the record from its source route
 * (without the selector inputs), takes the file link and returns the file
 * (Y50, Y54). The record read is a GET, so its errors and retries are a
 * read's.
 */
async function deelRecordFile(
	call: DeelCallContext,
	id: string,
	request: DeelRequest,
) {
	const plan = DEEL_RECORD_DOWNLOADS[id];
	if (!plan) throw new Error(`Deel ${id} is not a download op`);
	// `unknown` because query values are validated scalars or lists.
	const query: Record<string, unknown> = { ...(request.query ?? {}) };
	// `unknown` because the selectors are validated query values.
	const pick: Record<string, unknown> = {};
	for (const name of plan.selectors) {
		pick[name] = query[name];
		delete query[name];
	}
	const found = await findRecordFile(id, plan, pick, (extra) =>
		makeDeelRequest(call, { ...request, query: { ...query, ...extra } }),
	);
	const file = await readSignedFile(id, found.url);
	if (file.bytes.byteLength === 0) {
		throw new Error(`Deel ${id}: the file link answered with no file`);
	}
	return toFileOutput(file.bytes, file.contentType, {
		filename: found.filename ?? fileNameFor(id, file.contentType),
	});
}

/**
 * files.upload and timeTrackingTimesheets.upload: Deel answers the register
 * call with a signed upload form, the plugin sends the file to it, and the
 * answer is the file handle or timesheet record without the form (Y32).
 */
async function deelFormUpload(
	call: DeelCallContext,
	id: string,
	operation: DeelOperationDefinition,
	// `unknown` because the fields are this operation's validated input.
	valid: Record<string, unknown>,
	headers: Record<string, string>,
): Promise<unknown> {
	const { file: input, ...fields } = valid;
	const file = await resolveFileInput(input as FileInput, {
		maxBytes: DEEL_UPLOAD_MAX_BYTES,
		fallbackName: 'file',
	});
	// `unknown` because the register body holds this operation's validated fields.
	const data: Record<string, unknown> =
		id === 'files.upload'
			? { ...fields, size: file.bytes.byteLength }
			: { ...fields, file_name: fields.file_name ?? file.filename };
	const answer = await makeDeelRequest(call, {
		method: operation.method,
		path: operation.path,
		headers,
		body: { data },
	});
	await sendToUploadForm(id, uploadFormOf(id, answer), file);
	return withoutUploadForm(answer);
}

/**
 * The form for a multipart route: nested fields as bracketed form fields
 * (`data[reason]`), files read with core's `resolveFileInput`.
 */
async function deelForm(
	id: string,
	// `unknown` because the body fields are validated per operation.
	body: Record<string, unknown>,
	wire: (name: string) => string,
): Promise<FormData> {
	const form = new FormData();
	const paths = new Set(DEEL_FILE_PATHS[id] ?? []);
	for (const [name, value] of Object.entries(body)) {
		await appendFormField(
			form,
			wire(name),
			value,
			paths,
			DEEL_UPLOAD_MAX_BYTES,
		);
	}
	return form;
}

/** Top-level input fields that hold a file. */
export function fileFields(operation: DeelOperationDefinition): Set<string> {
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
 * `deel-atsAttachments-download.zip`.
 */
export function fileNameFor(id: string, contentType?: string | null): string {
	const what = id
		.replace(/\./g, '-')
		.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);
	const type = (contentType ?? '').split(';')[0]?.trim().toLowerCase() ?? '';
	const extension = EXTENSIONS[type];
	return `deel-${what}${extension ? `.${extension}` : ''}`;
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
		throw new Error(`Deel ${id} answered with a body that is not JSON`);
	}
}

/**
 * A download's body is usable when it isn't empty or an HTML page (a login
 * page, a proxy error), unless the route documents HTML.
 */
export function isUsableFile(
	operation: DeelOperationDefinition,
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
 * Query values: lists repeat the key, maps go out as `name[key]=value`.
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
/**
 * The key the plugin makes for one call, with the input it was made for.
 * Core retries a failed call with the same input object, so the retry sends
 * the same key; the same object sent again with other values (a changed
 * hire) is another call and gets a new key, as Deel asks.
 */
const generatedIdempotencyKeys = new WeakMap<
	object,
	{ sent: string; key: string }
>();

// `unknown` because the input is the caller's, before validation.
function deelIdempotencyKeyFor(input: unknown): string {
	if (typeof input !== 'object' || input === null) return randomUUID();
	let sent: string;
	try {
		sent = JSON.stringify(input);
	} catch {
		return randomUUID();
	}
	const known = generatedIdempotencyKeys.get(input);
	if (known && known.sent === sent) return known.key;
	const key = randomUUID();
	generatedIdempotencyKeys.set(input, { sent, key });
	return key;
}

/**
 * Routes sent as POST (or another write method) that only read: a 2xx with an
 * answer of another shape there is an error, as on GET (Y90).
 */
const READ_POSTS: ReadonlySet<string> = new Set([
	'eorAmendments.validate',
	'eorHiring.calculateCost',
	'eorJobScopes.validate',
	'forms.listEorContractForms',
	'timeOffs.validate',
]);

/**
 * Y105: a 2xx with no body is a success, on a read too. The answer says so,
 * instead of an error that invites the call again.
 */
function emptyAnswer(id: string): Record<string, unknown> {
	return {
		ok: true,
		status: '2xx',
		note: `Deel answered ${id} with a 2xx and no body.`,
	};
}

/**
 * Y90: a write Deel answered with a 2xx has landed. When its answer is not
 * the documented shape (no body, a body where none is documented, an HTML
 * page, other fields), it comes back as it came, masked, with a note: never
 * as an error, which would invite the agent to send the write again. Core
 * hands back a success without its exact code, so the status is `2xx`.
 */
function landedWrite(
	id: string,
	why: string,
	// `unknown` because the answer is whatever Deel sent.
	answer: unknown,
): Record<string, unknown> {
	return {
		landed: true,
		status: '2xx',
		note: `Deel answered ${id} with a 2xx, so the write is done, but the answer was ${why}. Don't send it again: read the record to check it.${
			typeof answer === 'string'
				? ` The answer was text (${answer.length} characters), left out because it can't be checked for secrets.`
				: ''
		}`,
		answer: typeof answer === 'string' ? null : (answer ?? null),
	};
}

/**
 * Text that holds a JSON object or list, parsed, so the masks and the signing
 * key reader see its fields (Y110); any other value as it is.
 */
// `unknown` because the value is whatever Deel sent.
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

export function createDeelOperation<Id extends DeelOperationId>(
	id: Id,
): DeelOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = deelOperationFor(id);
		const call = await deelCallOf(ctx);
		const parsedInput = getDeelInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for deel ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		// Send what was validated, not the caller's object.
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid: Record<string, unknown> = { ...parsedInput.data };
		const fields = deelInputFields(id);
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
					query[field.wire] = queryValue(value);
					break;
			}
		}

		const request: DeelRequest = {
			method: operation.method,
			plain: plainSentValues(operation.input, parsedInput.data),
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
		// Each route is pinned to its Stable version: a version the route doesn't
		// publish is a 400 (developer.deel.com/api/api-versioning).
		request.headers = {
			...request.headers,
			'X-Version': DEEL_API_VERSIONS[id],
		};
		// A route that exists only in Beta takes `X-Beta: true` (Deel: "A new endpoint
		// that has no Stable version yet still enforces X-Beta: true"; Y99).
		if (DEEL_BETA_OPERATIONS.has(id)) request.headers['X-Beta'] = 'true';
		// Deel requires an Idempotency-Key on these. The caller's
		// `idempotency_key` is sent as given; otherwise the plugin makes one,
		// kept for core's retries of the same call. The key comes back in the
		// answer and in any error after the send (Y70).
		let idempotencyKey: string | undefined;
		if (DEEL_IDEMPOTENT_OPERATIONS.has(id)) {
			const sent = Object.entries(request.headers).find(
				([name]) => name.toLowerCase() === 'idempotency-key',
			);
			idempotencyKey = sent?.[1] ?? deelIdempotencyKeyFor(input);
			if (!sent) request.headers['Idempotency-Key'] = idempotencyKey;
		}
		// `unknown` because each body field keeps its validated type.
		const body: Record<string, unknown> = {};
		for (const [name, value] of Object.entries(valid)) {
			if (value !== undefined) body[wire(name)] = value;
		}
		if (operation.request === 'json') {
			request.body = body;
		} else if (operation.request === 'multipart') {
			request.body = await deelForm(id, valid, wire);
		} else if (DEEL_EMPTY_BODY_OPERATIONS.has(id)) {
			// Deel: "Provide an empty JSON object if required by the client."
			request.body = {};
		}

		try {
			// `unknown` because the response is untrusted until the output schema parses it.
			let response: unknown;
			// Y90: a write answered with a 2xx has landed (landedWrite).
			const write = !READ_POSTS.has(id) && operation.method !== 'GET';
			let unexpected: string | undefined;
			// A body came back on a route that may answer without one.
			let bodyOnly = false;
			if (DEEL_FORM_UPLOADS.has(id)) {
				response = await deelFormUpload(
					call,
					id,
					operation,
					valid,
					request.headers ?? {},
				);
			} else if (DEEL_LINK_DOWNLOADS.has(id)) {
				response = await deelLinkedFile(call, id, request);
			} else if (id in DEEL_RECORD_DOWNLOADS) {
				response = await deelRecordFile(call, id, request);
			} else if (operation.response === 'file') {
				request.responseType = 'binary';
				const binary = await makeDeelRequest(call, request);
				if (!isBinaryResponse(binary)) throw new Error('Deel returned no file');
				if (!isUsableFile(operation, binary.bytes, binary.contentType)) {
					throw new Error(`Deel ${id} answered without a file`);
				}
				response = toFileOutput(binary.bytes, binary.contentType, {
					filename: fileNameFor(id, binary.contentType),
				});
			} else {
				let result = await makeDeelRequest(call, request);
				// Core hands back a non-JSON body as a string; an HTML page there is a
				// proxy or login page, never a Deel answer.
				if (
					typeof result === 'string' &&
					/^\s*<(!doctype|html)/i.test(result)
				) {
					if (!write) {
						throw new Error(`Deel ${id} answered with an HTML page, not JSON`);
					}
					unexpected ??= 'an HTML page, not JSON';
				}
				if (operation.emptyOk) {
					result = decodeLanded(write, id, result);
				}
				if (result === undefined) {
					// Y105: an empty 2xx answer is a success, on a read too.
					if (!write) return emptyAnswer(id) as DeelOperationOutputs[Id];
					unexpected ??= 'no JSON body';
				}
				bodyOnly = operation.emptyOk === true && result !== EMPTY;
				response = result === EMPTY ? { success: true } : result;
			}

			// The output schema is built from the documented response; a body that
			// doesn't match it is an error, never replaced with a default.
			const outputSchema = bodyOnly
				? getDeelResponseBodySchema(id)
				: getDeelOutputSchema(id);
			const parsedOutput = outputSchema.safeParse(
				deelEmptyAsNull(outputSchema, response),
			);
			if (write && (unexpected !== undefined || !parsedOutput.success)) {
				await logEventFromContext(
					ctx,
					'deel.operation',
					{ operationId: id, unexpectedAnswer: true },
					'completed',
				);
				const landedAnswer = jsonOfText(response);
				if (id.startsWith('webhooks.')) {
					for (const key of signingKeysOf(landedAnswer)) {
						await ctx.options.onSigningKey?.(key);
					}
				}
				// The write landed: its answer comes back masked (Y90, Y110).
				const landed = withoutSensitive(
					landedWrite(
						id,
						unexpected ??
							(parsedOutput.success
								? 'not the documented shape'
								: `not the documented shape (${describeIssues(id, parsedOutput.error.issues, 'output', 3)})`),
						landedAnswer,
					),
					sensitiveOptionsFor(id),
				) as Record<string, unknown>;
				return (
					idempotencyKey !== undefined
						? { ...landed, idempotency_key: idempotencyKey }
						: landed
				) as DeelOperationOutputs[Id];
			}
			if (!parsedOutput.success) {
				throw new Error(
					`Deel ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
				);
			}

			// Inputs and results hold employee, contract, pay and tax details: log only which operation ran.
			await logEventFromContext(
				ctx,
				'deel.operation',
				{ operationId: id },
				'completed',
			);
			// A subscription's signing key goes to the `onSigningKey` option, never
			// into the answer.
			if (id.startsWith('webhooks.')) {
				for (const key of signingKeysOf(response)) {
					await ctx.options.onSigningKey?.(key);
				}
			}
			// Full tax, identity and bank numbers and signed links never reach the
			// caller (see sensitive.ts); the same names go on every route.
			const answer = withoutSensitive(
				parsedOutput.data,
				sensitiveOptionsFor(id),
			);
			return (
				idempotencyKey !== undefined &&
				typeof answer === 'object' &&
				answer !== null &&
				!Array.isArray(answer)
					? { ...answer, idempotency_key: idempotencyKey }
					: answer
			) as DeelOperationOutputs[Id];
		} catch (error) {
			// Deel may have acted before this failed: the agent repeats the call with
			// the same key instead of starting a second one.
			if (idempotencyKey !== undefined && error instanceof Error) {
				error.message += ` (Idempotency-Key ${idempotencyKey}: send it as idempotency_key to repeat this call without doing it twice)`;
				Object.assign(error, { idempotencyKey });
			}
			throw error;
		}
	};
}
