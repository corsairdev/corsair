import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { BinaryResponse, FileInput } from 'corsair/http';
import { resolveFileInput, toFileOutput } from 'corsair/http';
import type { ProcoreRequest } from '../client';
import {
	makeProcorePagedRequest,
	makeProcoreRequest,
	PROCORE_UPLOAD_MAX_BYTES,
	tryGetStoredKey,
} from '../client';
import type { ProcoreContext } from '../index';
import type { ProcoreOperationDefinition } from './manifest';
import type { ProcoreInputField } from './openapi-schema';
import {
	getProcoreInputSchema,
	getProcoreOutputSchema,
	getProcoreResponseBodySchema,
	maskedIssuePath,
	plainSentValues,
	procoreEmptyAsNull,
	procoreFieldsAt,
	procoreInputFields,
	procoreOperationFor,
	procorePagesWithHeaders,
} from './openapi-schema';
import type {
	ProcoreOperationId,
	ProcoreOperationInputs,
	ProcoreOperationOutputs,
} from './operation-types';

export type ProcoreOperationEndpoint<Id extends ProcoreOperationId> =
	CorsairEndpoint<
		ProcoreContext,
		ProcoreOperationInputs[Id],
		ProcoreOperationOutputs[Id]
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
								? `this operation takes ${fields(procoreInputFields(id).map((field) => field.name))}`
								: `this object takes ${fields(procoreFieldsAt(id, issue.path))}`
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
export function fileFields(operation: ProcoreOperationDefinition): Set<string> {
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
		maxBytes: PROCORE_UPLOAD_MAX_BYTES,
		fallbackName: 'file',
	});
}

/**
 * The multipart form for an upload route. Each file field is turned into bytes
 * with core's `resolveFileInput` (a public URL is downloaded, base64 is
 * decoded) before the form is built; a bare string in a file field is a URL.
 * Other values go as text (objects and lists as JSON).
 */
/**
 * Procore's multipart bodies are Rails params: nested objects as
 * `name[key]`, lists as `name[]`, files at any depth (`plan_template_reference[payload][attachment]`).
 */
async function appendRails(
	form: FormData,
	key: string,
	// `unknown` because the body fields are validated per operation.
	value: unknown,
	isFile: boolean,
): Promise<void> {
	if (value === undefined || value === null) return;
	if (isFile || isFileValue(value)) {
		const resolved = await bytesOf(value);
		form.append(key, resolved.file, resolved.filename);
		return;
	}
	if (Array.isArray(value)) {
		for (const item of value) await appendRails(form, `${key}[]`, item, false);
		return;
	}
	if (typeof value === 'object') {
		for (const [inner, innerValue] of Object.entries(value)) {
			await appendRails(form, `${key}[${inner}]`, innerValue, false);
		}
		return;
	}
	form.append(key, String(value));
}

async function buildForm(
	operation: ProcoreOperationDefinition,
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
				await appendRails(
					form,
					Array.isArray(value) ? `${key}[]` : key,
					item,
					true,
				);
			}
		} else {
			await appendRails(form, key, value, false);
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
 * `procore-bidBoardProjectNotes-deleteFrom.zip`.
 */
export function fileNameFor(id: string, contentType?: string | null): string {
	const what = id
		.replace(/\./g, '-')
		.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);
	const type = (contentType ?? '').split(';')[0]?.trim().toLowerCase() ?? '';
	const extension = EXTENSIONS[type];
	return `procore-${what}${extension ? `.${extension}` : ''}`;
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
		throw new Error(`Procore ${id} answered with a body that is not JSON`);
	}
}

/**
 * A download's body is usable when it isn't empty or an HTML page (a login
 * page, a proxy error), unless the route documents HTML.
 */
export function isUsableFile(
	operation: ProcoreOperationDefinition,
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

/** No body at all: `undefined`, `null` or blank text. */
// `unknown` because the answer is untrusted until it is decoded.
function isEmptyAnswer(value: unknown): boolean {
	return (
		value === undefined ||
		value === null ||
		(typeof value === 'string' && value.trim() === '') ||
		(isBinaryResponse(value) && value.bytes.byteLength === 0)
	);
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
/**
 * A list in Procore's query string is `key[]=a&key[]=b`: Rails keeps only the
 * last of repeated bare keys, so a filter or a bulk delete would reach one
 * record (Y112).
 */
export function railsListKey(key: string): string {
	return key.endsWith('[]') ? key : `${key}[]`;
}

/**
 * Procore's `filters` (and `filter`, `scope`, `sort`) objects as their
 * documented query keys: `filters[status]=open`, `filters[ids][]=1`,
 * `filters[due_date][min]=...`. A key the reference doesn't list (a custom
 * field the object's map allows) goes out as `filters[key]`, lists as
 * `filters[key][]`.
 */
export function groupedQuery(
	grouped: NonNullable<ProcoreInputField['grouped']>,
	// `unknown` because the object's values are validated scalars, lists or ranges.
	value: unknown,
): Record<string, unknown> {
	const query: Record<string, unknown> = {};
	if (typeof value !== 'object' || value === null || Array.isArray(value)) {
		return query;
	}
	for (const [name, inner] of Object.entries(value)) {
		if (inner === undefined || inner === null) continue;
		const nested = grouped.nested[name];
		if (nested && typeof inner === 'object' && !Array.isArray(inner)) {
			for (const [part, partValue] of Object.entries(inner)) {
				if (partValue === undefined || partValue === null) continue;
				query[nested[part] ?? `${grouped.prefix}[${name}][${part}]`] =
					partValue;
			}
			continue;
		}
		const wire = grouped.wires[name] ?? `${grouped.prefix}[${name}]`;
		query[Array.isArray(inner) ? railsListKey(wire) : wire] = inner;
	}
	return query;
}

/** Writes that act on every record their filter matches; each needs one of these inputs set (Y92). */
const FILTER_REQUIRED: Record<string, readonly string[]> = {
	'codes.assignAttributeItemsToWbs': ['filters', 'body_filters'],
	'codes.unassignAttributeItemsFromWbs': ['filters'],
	'context.deleteByQueryParameters': [
		'context_type',
		'context_type_id',
		'sub_context_type',
		'sub_context_type_id',
		'scope_type',
		'scope_id',
	],
};

/** A filter value that narrows something: not empty, not only empty lists or objects. */
// `unknown` because a filter is any validated input value.
function hasFilterValue(value: unknown): boolean {
	if (value === undefined || value === null || value === '') return false;
	if (Array.isArray(value)) return value.some(hasFilterValue);
	if (typeof value === 'object')
		return Object.values(value).some(hasFilterValue);
	return true;
}

/** Routes Procore serves without the Procore-Company-Id header (the user and the companies they can reach). */
const COMPANY_OPTIONAL = new Set(['/rest/v1.0/me', '/rest/v1.0/companies']);

/** Hook writes: their `destination_headers` come from the account's stored webhook_signature (X65). */
const HOOK_WRITES = new Set([
	'hooks.createForCompany',
	'hooks.createForProject',
	'hooks.updateForCompany',
	'hooks.updateForProject',
]);

/**
 * A hook's `destination_headers` hold the secret Procore sends with every
 * delivery, and its `destination_url` path can carry a token (an incoming
 * webhook URL): every hooks operation returns the header values masked and
 * the URL as its origin (Y27, Y44).
 */
// `unknown` because the answer is untrusted provider JSON, walked before the output schema parses it.
/** Answer fields Procore documents as live credentials (support PINs in plaintext, Y101, Y114). */
const CREDENTIAL_FIELDS = new Set(['pin_plaintext']);

/** Masks every credential field at any depth, before the answer is parsed or returned raw (Y110). */
// `unknown` because the answer is untrusted provider JSON.
export function withoutCredentials(value: unknown, depth = 0): unknown {
	if (depth > 32 || typeof value !== 'object' || value === null) return value;
	if (Array.isArray(value)) {
		return value.map((item) => withoutCredentials(item, depth + 1));
	}
	const out: Record<string, unknown> = {};
	for (const [key, inner] of Object.entries(value)) {
		out[key] =
			CREDENTIAL_FIELDS.has(key) && inner !== null && inner !== undefined
				? '[REDACTED]'
				: withoutCredentials(inner, depth + 1);
	}
	return out;
}

export function withoutHookSecrets(value: unknown, depth = 0): unknown {
	if (depth > 6 || typeof value !== 'object' || value === null) return value;
	if (Array.isArray(value)) {
		return value.map((item) => withoutHookSecrets(item, depth + 1));
	}
	const out: Record<string, unknown> = {};
	for (const [key, inner] of Object.entries(value)) {
		if (
			key === 'destination_headers' &&
			typeof inner === 'object' &&
			inner !== null
		) {
			out[key] = Object.fromEntries(
				Object.keys(inner).map((name) => [name, '[REDACTED]']),
			);
		} else if (key === 'destination_url' && typeof inner === 'string') {
			try {
				const url = new URL(inner);
				out[key] =
					url.pathname === '/' && !url.search
						? url.origin
						: `${url.origin}/[REDACTED]`;
			} catch {
				out[key] = '[REDACTED]';
			}
		} else {
			out[key] = withoutHookSecrets(inner, depth + 1);
		}
	}
	return out;
}

export function createProcoreOperation<Id extends ProcoreOperationId>(
	id: Id,
): ProcoreOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = procoreOperationFor(id);
		const parsedInput = getProcoreInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for procore ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		// Send what was validated, not the caller's object.
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid: Record<string, unknown> = { ...parsedInput.data };
		const fields = procoreInputFields(id);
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
					if (field.grouped) {
						Object.assign(query, groupedQuery(field.grouped, value));
					} else {
						query[
							Array.isArray(value) && field.join === undefined
								? railsListKey(field.wire)
								: field.wire
						] = queryValue(value, field.join);
					}
					break;
			}
		}
		// A write that acts on whatever its filter matches needs a filter: Procore
		// ignores an empty one, so the write would reach every record (Y92).
		const filterNames = FILTER_REQUIRED[id];
		if (
			filterNames &&
			!filterNames.some((name) =>
				hasFilterValue((parsedInput.data as Record<string, unknown>)[name]),
			)
		) {
			throw new Error(
				`Procore ${id} needs a filter (${filterNames.join(', ')}): without one it acts on every record`,
			);
		}
		// Procore needs the company on every call (developers.procore.com/documentation/tutorial-mpz):
		// the call's own company_id (path, query or body), else the account's stored company.
		if (!headers['Procore-Company-Id']) {
			const sent = parsedInput.data as Record<string, unknown>;
			const own = sent.company_id ?? sent.body_company_id;
			const keys = ctx.keys as
				| { get_company_id?: () => Promise<string | null> }
				| undefined;
			const company =
				typeof own === 'string' || typeof own === 'number'
					? String(own)
					: await tryGetStoredKey(async () =>
							keys?.get_company_id ? keys.get_company_id() : null,
						);
			if (company) {
				headers['Procore-Company-Id'] = company;
			} else if (!COMPANY_OPTIONAL.has(operation.path)) {
				throw new Error(
					`Procore ${id} needs the company: pass company_id, or store the account's company_id (companies.list lists the ids)`,
				);
			}
		}

		const request: ProcoreRequest = {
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
		// `unknown` because each body field keeps its validated type.
		const body: Record<string, unknown> = {};
		for (const [name, value] of Object.entries(valid)) {
			if (value !== undefined) body[wire(name)] = value;
		}
		if (HOOK_WRITES.has(id)) {
			const keys = ctx.keys as
				| { get_webhook_signature?: () => Promise<string | null> }
				| undefined;
			const option =
				(ctx.tenantId ?? 'default') === 'default'
					? (ctx.options as { webhookSecret?: string } | undefined)
							?.webhookSecret
					: undefined;
			const stored =
				option ??
				(await tryGetStoredKey(async () =>
					keys?.get_webhook_signature ? keys.get_webhook_signature() : null,
				));
			// Several secrets are kept one per line; the hook sends the first.
			const secret = stored
				?.split(/[\r\n]+/)
				.map((line) => line.trim())
				.find(Boolean);
			if (secret) body.destination_headers = { Authorization: secret };
		}
		if (operation.request === 'json') {
			request.body = operation.bodyField ? rawBody : body;
			if (operation.bodyMediaType) request.mediaType = operation.bodyMediaType;
		} else if (operation.request === 'multipart') {
			request.body = await buildForm(operation, valid, wire);
		}

		// A write Procore answered with a 2xx has landed: an unexpected answer is
		// returned as it came instead of thrown, so the agent doesn't repeat it (Y90).
		const landed = operation.method !== 'GET';
		// `unknown` because the response is untrusted until the output schema parses it.
		let response: unknown;
		// A body came back on a route that may answer without one.
		let bodyOnly = false;
		if (operation.response === 'file') {
			request.responseType = 'binary';
			if (operation.fileTypes?.length) {
				request.headers = {
					...(request.headers ?? {}),
					// JSON (a status or a "no errors" message) is the fallback type.
					Accept: operation.fileTypes
						.map((type) => (type.includes('json') ? `${type};q=0.5` : type))
						.join(', '),
				};
			}
			const binary = await makeProcoreRequest(ctx, request);
			if (!isBinaryResponse(binary))
				throw new Error('Procore returned no file');
			if (!isUsableFile(operation, binary.bytes, binary.contentType)) {
				throw new Error(
					binary.bytes.byteLength === 0
						? `Procore ${id} has no file yet (it may still be being generated); call it again in a few seconds`
						: `Procore ${id} answered without a file`,
				);
			}
			response = toFileOutput(binary.bytes, binary.contentType, {
				filename: fileNameFor(id, binary.contentType),
			});
		} else if (operation.response === 'empty') {
			// The spec documents no body, so the 2xx status is the answer. A body
			// is still read: any body there (JSON or not) means the route did
			// something other than documented, so it throws instead of counting
			// as a success.
			const raw = await makeProcoreRequest(ctx, request);
			// `unknown` because the body is untrusted until it is decoded.
			let answer: unknown;
			try {
				answer = decodeMaybeEmpty(id, raw);
			} catch (error) {
				if (!landed) throw error;
				answer = isBinaryResponse(raw)
					? new TextDecoder().decode(raw.bytes).slice(0, 2000)
					: raw;
			}
			if (answer !== EMPTY && !landed) {
				throw new Error(
					`Procore ${id} answered with a body; the route is documented without one`,
				);
			}
			response =
				answer === EMPTY ? { success: true } : { success: true, body: answer };
		} else if (procorePagesWithHeaders(operation)) {
			// The page's totals come back in headers: the answer carries them next
			// to the documented body (developers.procore.com/documentation/pagination).
			const page = await makeProcorePagedRequest(ctx, request);
			if (
				typeof page.body === 'string' &&
				/^\s*<(!doctype|html)/i.test(page.body)
			) {
				throw new Error(`Procore ${id} answered with an HTML page, not JSON`);
			}
			if (isEmptyAnswer(page.body)) {
				// An empty 2xx is success (Y105).
				return { success: true } as unknown as ProcoreOperationOutputs[Id];
			}
			if (page.body === undefined || typeof page.body === 'string') {
				throw new Error(`Procore ${id} answered without a valid JSON body`);
			}
			response = { data: page.body, ...page.paging };
		} else {
			let result = await makeProcoreRequest(ctx, request);
			if (isEmptyAnswer(result)) {
				// An empty 2xx is success on every route (Y105).
				return { success: true } as unknown as ProcoreOperationOutputs[Id];
			}
			// Core hands back a non-JSON body as a string; an HTML page there is a
			// proxy or login page, never a Procore answer.
			if (
				typeof result === 'string' &&
				/^\s*<(!doctype|html)/i.test(result) &&
				!landed
			) {
				throw new Error(`Procore ${id} answered with an HTML page, not JSON`);
			}
			if (operation.emptyOk) {
				try {
					result = decodeMaybeEmpty(id, result);
				} catch (error) {
					if (!landed) throw error;
				}
			}
			if (result === undefined) {
				if (!landed) {
					throw new Error(`Procore ${id} answered without a valid JSON body`);
				}
				result = EMPTY;
			}
			bodyOnly = operation.emptyOk === true && result !== EMPTY;
			response = result === EMPTY ? { success: true } : result;
		}

		response = withoutCredentials(response);
		if (id.startsWith('hooks.')) response = withoutHookSecrets(response);

		// The output schema is built from the documented response; a body that
		// doesn't match it is an error, never replaced with a default.
		const outputSchema = bodyOnly
			? getProcoreResponseBodySchema(id)
			: getProcoreOutputSchema(id);
		const parsedOutput = outputSchema.safeParse(
			procoreEmptyAsNull(outputSchema, response),
		);
		if (!parsedOutput.success) {
			if (landed) {
				await logEventFromContext(
					ctx,
					'procore.operation',
					{ operationId: id, unexpectedAnswer: true },
					'completed',
				);
				// The write landed: hand back Procore's answer as it came (Y90).
				return response as ProcoreOperationOutputs[Id];
			}
			throw new Error(
				`Procore ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
			);
		}

		// Inputs and results hold project, contract, cost and directory details: log only which operation ran.
		await logEventFromContext(
			ctx,
			'procore.operation',
			{ operationId: id },
			'completed',
		);
		return parsedOutput.data as ProcoreOperationOutputs[Id];
	};
}
