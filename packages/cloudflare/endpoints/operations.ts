import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { BinaryResponse, FileInput } from 'corsair/http';
import { resolveFileInput, toFileOutput } from 'corsair/http';
import { cloudflareDefaultAccountId } from '../auth';
import type { CloudflareRequest } from '../client';
import {
	CLOUDFLARE_UPLOAD_MAX_BYTES,
	cloudflareEnvelopeError,
	isCloudflareFailure,
	makeCloudflareHeaderRequest,
	makeCloudflareRequest,
} from '../client';
import type { CloudflareContext } from '../index';
import { adaptLegacyInput, afterCloudflareCall } from '../legacy';
import type { CloudflareOperationDefinition } from './manifest';
import { cloudflareDefinition } from './manifest';
import {
	cloudflareInputFields,
	cloudflareOperationFor,
	customerMapKeys,
	getCloudflareInputSchema,
	getCloudflareOutputSchema,
	MASKED_KEY,
	maskedIssuePath,
} from './openapi-schema';
import type {
	CloudflareOperationId,
	CloudflareOperationInputs,
	CloudflareOperationOutputs,
} from './operation-types';

/**
 * A server-sent event stream can answer 200 and still end in an `error`
 * event (Zep's graph query does: `{ type: 'error', status, error }`). Such a
 * stream is a failure, not a completed call. Returns what is safe to show
 * (the event's status only: its message can quote the query back), or
 * undefined when no event says error.
 */
export function streamError(text: string): string | undefined {
	let event = '';
	for (const line of text.split(/\r?\n/)) {
		if (line.startsWith('event:')) {
			event = line.slice(6).trim();
			continue;
		}
		if (!line.startsWith('data:')) {
			if (line.trim() === '') event = '';
			continue;
		}
		// `unknown` because each event's data is the vendor's own JSON.
		let parsed: unknown;
		try {
			parsed = JSON.parse(line.slice(5).trim());
		} catch {
			parsed = undefined;
		}
		const record =
			parsed && typeof parsed === 'object'
				? (parsed as Record<string, unknown>)
				: undefined;
		if (event === 'error' || record?.type === 'error') {
			const status = record?.status;
			return typeof status === 'number' || typeof status === 'string'
				? `status ${String(status).slice(0, 12)}`
				: 'no status';
		}
	}
	return undefined;
}

/**
 * A newline-delimited JSON stream (a command's output) ends with exactly one
 * `exit`, `reconnect` or `error` frame. An `error` last frame is a failure
 * even though the response was a 200. Returns what is safe to show (the
 * frame's error code when it is one; its message can quote output), or
 * undefined when the stream did not end in an error.
 */
export function ndjsonError(text: string): string | undefined {
	const lines = text.split(/\r?\n/).filter((line) => line.trim() !== '');
	const last = lines[lines.length - 1];
	if (!last) return undefined;
	// `unknown` because each frame is the vendor's own JSON.
	let frame: unknown;
	try {
		frame = JSON.parse(last);
	} catch {
		return undefined;
	}
	const record =
		frame && typeof frame === 'object'
			? (frame as Record<string, unknown>)
			: undefined;
	if (record?.type !== 'error') return undefined;
	const code = record.error;
	return typeof code === 'string' && /^[a-z0-9_.-]{1,64}$/i.test(code)
		? code
		: 'no code';
}

export type CloudflareOperationEndpoint<Id extends CloudflareOperationId> =
	CorsairEndpoint<
		CloudflareContext,
		CloudflareOperationInputs[Id],
		CloudflareOperationOutputs[Id]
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
										cloudflareInputFields(id)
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
	operation: CloudflareOperationDefinition,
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
async function bytesOf(value: unknown, maxBytes = CLOUDFLARE_UPLOAD_MAX_BYTES) {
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
 *
 * Worker module uploads (`metadata` plus `files`) name each module part by its
 * file name, as wrangler does: `metadata.main_module` refers to that name.
 */
async function buildForm(
	operation: CloudflareOperationDefinition,
	// `unknown` because the body fields are validated per operation.
	body: Record<string, unknown>,
	wire: (name: string) => string,
): Promise<FormData> {
	const files = fileFields(operation);
	const modules = 'metadata' in body && files.has('files');
	const form = new FormData();
	for (const [name, value] of Object.entries(body)) {
		if (value === undefined || value === null) continue;
		const key = wire(name);
		if (files.has(name)) {
			const list = Array.isArray(value) ? value : [value];
			for (const item of list) {
				if (isFileValue(item) || typeof item === 'string') {
					const resolved = await bytesOf(item);
					form.append(
						modules && name === 'files' ? resolved.filename : key,
						resolved.file,
						resolved.filename,
					);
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
	'application/vnd.apple.mpegurl': 'm3u8',
	'application/x-mpegurl': 'm3u8',
};

/**
 * What to call a downloaded file, from the operation and the content type:
 * `cloudflare-sessions-downloads-list.zip`.
 */
export function fileNameFor(id: string, contentType?: string | null): string {
	const what = id
		.replace(/\./g, '-')
		.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);
	const type = (contentType ?? '').split(';')[0]?.trim().toLowerCase() ?? '';
	const extension = EXTENSIONS[type];
	return `cloudflare-${what}${extension ? `.${extension}` : ''}`;
}

/** Marks a 2xx that came back without a body. */
export const EMPTY_BODY = Symbol('empty');

/**
 * The body of a route the spec documents as JSON or no body at all, read as
 * bytes: nothing (or whitespace) is a bodiless success, anything else must
 * be JSON. A body that isn't is an error, never a made-up success.
 */
// `unknown` because the value came from core's binary transport and is parsed by the output schema next.
export function decodeMaybeEmpty(id: string, value: unknown): unknown {
	if (!isBinaryResponse(value)) return value;
	const text = new TextDecoder().decode(value.bytes);
	if (text.trim().length === 0) return EMPTY_BODY;
	try {
		return JSON.parse(text);
	} catch {
		// The body itself stays out of the message: it can hold user data.
		throw new Error(`Cloudflare ${id} answered with a body that is not JSON`);
	}
}

/**
 * A download's body is usable when it isn't empty or an HTML page (a login
 * page, a proxy error), unless the route documents HTML.
 */
export function isUsableFile(
	operation: CloudflareOperationDefinition,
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
		.replace(/^[\s\uFEFF]+/, '');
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
		throw new Error('Invalid Cloudflare file path');
	}
	return segments.map(encodeURIComponent).join('/');
}

/**
 * One endpoint per manifest operation. The caller passes one flat object;
 * each named field goes to the path, query string or a header as the spec
 * says, and everything else is the request body.
 */
export function createCloudflareOperation<Id extends CloudflareOperationId>(
	id: Id,
): CloudflareOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = cloudflareOperationFor(id);
		const parsedInput = getCloudflareInputSchema(id).safeParse(
			adaptLegacyInput(id, input ?? {}),
		);
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for cloudflare ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		// Send what was validated, not the caller's object.
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid: Record<string, unknown> = { ...parsedInput.data };
		const fields = cloudflareInputFields(id);
		const wireNames = new Map(fields.map((field) => [field.name, field.wire]));
		const wire = (name: string) => wireNames.get(name) ?? name;

		const pathParameters: Record<string, string> = {};
		// `unknown` because query values are validated scalars or lists.
		const query: Record<string, unknown> = {};
		const headers: Record<string, string> = {};
		const scope: { account_id?: string; zone_id?: string } = {};
		let hostValue: string | undefined;
		let authToken: string | undefined;
		// `unknown` because a raw body is a validated JSON value, a file or text.
		let rawBody: unknown;
		for (const field of fields) {
			if (field.in === 'body') continue;
			let value = valid[field.name];
			delete valid[field.name];
			if (
				(value === undefined || value === null) &&
				field.defaultFrom === 'account_id'
			) {
				value = await requireAccountId(ctx);
			}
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
				case 'scope':
					scope[field.name as 'account_id' | 'zone_id'] = String(value);
					break;
				case 'host':
					hostValue = String(value);
					break;
				case 'auth':
					authToken = String(value);
					break;
			}
		}
		if (operation.scope === 'account_or_zone') {
			// A route Cloudflare serves at both levels: the zone's copy when zone_id
			// is given, else the account's (the connected one by default).
			if (scope.zone_id) {
				pathParameters.account_or_zone = 'zones';
				pathParameters.account_or_zone_id = scope.zone_id;
			} else {
				pathParameters.account_or_zone = 'accounts';
				pathParameters.account_or_zone_id =
					scope.account_id ?? (await requireAccountId(ctx));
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

		const request: CloudflareRequest = {
			method: operation.method,
			path: operation.path,
			...(rawPathValues.size > 0 ? { rawPathValues } : {}),
			pathParameters,
			query,
			headers,
			// A route that may answer with no body is read as bytes: core turns
			// both an empty body and JSON it can't decode into `undefined`, and
			// only the second is an error.
			...(operation.emptyOk || operation.response === 'empty'
				? { responseType: 'binary' as const }
				: {}),
			...(operation.host
				? {
						host: operation.host.replace('{stream_id}', hostValue ?? ''),
					}
				: {}),
			...(authToken ? { authToken } : {}),
			...(operation.singleAttempt ? { singleAttempt: true } : {}),
			// Raw text (SQL, NDJSON): errors keep codes only (see opaqueBody).
			...(operation.request === 'text' ? { opaqueBody: true } : {}),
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
			if (operation.bodyMediaType) request.mediaType = operation.bodyMediaType;
		} else if (operation.request === 'multipart') {
			request.body = await buildForm(operation, valid, wire);
		} else if (operation.request === 'form') {
			const form = new URLSearchParams();
			for (const [name, value] of Object.entries(body)) {
				if (value === null) continue;
				form.append(
					name,
					typeof value === 'object' ? JSON.stringify(value) : String(value),
				);
			}
			request.body = form.toString();
			request.mediaType = 'application/x-www-form-urlencoded';
		} else if (operation.request === 'binary') {
			const resolved = await bytesOf(rawBody);
			// Sent as a Blob whose type core uses as the Content-Type: the file's
			// own type when the caller gave one (an R2 object keeps it), else the
			// type the route documents. No mediaType: core would JSON-encode a
			// Blob sent as application/json.
			request.body = resolved.file.type
				? resolved.file
				: new Blob([resolved.file], {
						type: operation.bodyMediaType ?? 'application/octet-stream',
					});
		} else if (operation.request === 'text') {
			// A Blob, so core sends the text as is: it JSON-encodes a string body
			// whose media type mentions JSON (application/jsonl, x-ndjson).
			// The Blob's type goes out as the Content-Type.
			request.body = new Blob([String(rawBody ?? '')], {
				type: operation.bodyMediaType,
			});
		}

		// `unknown` because the response is untrusted until the output schema parses it.
		let response: unknown;
		if (operation.response === 'file') {
			request.responseType = 'binary';
			// A download asks for the types the route documents.
			if (operation.fileTypes?.length) {
				request.headers = {
					Accept: operation.fileTypes.join(', '),
					...headers,
				};
			}
			const binary = await makeCloudflareRequest(ctx, request);
			if (!isBinaryResponse(binary))
				throw new Error('Cloudflare returned no file');
			if (!isUsableFile(operation, binary.bytes, binary.contentType)) {
				await throwIfFailureBytes(ctx, request, binary.bytes);
				throw new Error(`Cloudflare ${id} answered without a file`);
			}
			response = toFileOutput(binary.bytes, binary.contentType, {
				filename: fileNameFor(id, binary.contentType),
			});
		} else if (operation.response === 'text') {
			request.responseType = 'binary';
			request.headers = {
				Accept: [...(operation.textTypes ?? []), '*/*'].join(', '),
				...headers,
			};
			const binary = await makeCloudflareRequest(ctx, request);
			if (!isBinaryResponse(binary))
				throw new Error('Cloudflare returned no body');
			const type =
				(binary.contentType ?? '').split(';')[0]?.trim().toLowerCase() ?? '';
			const documented = (operation.textTypes ?? []).some(
				(t) => t.split(';')[0]?.trim().toLowerCase() === type,
			);
			const textual =
				documented ||
				type.startsWith('text/') ||
				type.startsWith('application/x-ndjson');
			if (type === 'application/json') {
				await throwIfFailureBytes(ctx, request, binary.bytes);
			}
			// An HTML page is a proxy or login page unless the route documents HTML.
			if (!textual || (type.startsWith('text/html') && !documented)) {
				throw new Error(
					`Cloudflare ${id} answered with ${type || 'no content type'}, not text`,
				);
			}
			const text = new TextDecoder().decode(binary.bytes);
			response = { text, contentType: binary.contentType ?? null };
			if (type.startsWith('application/x-ndjson')) {
				const failure = ndjsonError(text);
				if (failure) {
					throw new Error(
						`Cloudflare ${id} stream ended with an error frame (${failure})`,
					);
				}
			}
			if (type.startsWith('text/event-stream')) {
				const failure = streamError(text);
				if (failure) {
					throw new Error(
						`Cloudflare ${id} stream ended with an error event (${failure})`,
					);
				}
			}
		} else if (operation.response === 'empty' && operation.responseHeaders) {
			// The answer is in response headers (Stream's TUS upload URL).
			const names = Object.keys(operation.responseHeaders);
			const answer = await makeCloudflareHeaderRequest(ctx, request, names);
			if (isCloudflareFailure(answer.body)) {
				throw await cloudflareEnvelopeError(ctx, request, answer.body);
			}
			const fields: Record<string, string | null> = {};
			for (const [header, field] of Object.entries(operation.responseHeaders)) {
				fields[field] = answer.headers[header] ?? null;
			}
			response = { success: true, ...fields };
		} else if (operation.response === 'empty') {
			// The spec documents no body, so the 2xx status is the answer. A body
			// is still read: an envelope that says success: false is an error, and
			// bytes that aren't JSON point at something other than Cloudflare.
			const decoded = decodeMaybeEmpty(
				id,
				await makeCloudflareRequest(ctx, request),
			);
			if (isCloudflareFailure(decoded)) {
				throw await cloudflareEnvelopeError(ctx, request, decoded);
			}
			response = { success: true };
		} else {
			let result = await makeCloudflareRequest(ctx, request);
			// Core hands back a non-JSON body as a string; an HTML page there is a
			// proxy or login page, never a Cloudflare answer.
			if (typeof result === 'string' && /^\s*<(!doctype|html)/i.test(result)) {
				throw new Error(
					`Cloudflare ${id} answered with an HTML page, not JSON`,
				);
			}
			if (operation.emptyOk) {
				result = decodeMaybeEmpty(id, result);
			}
			// Core parses only application/json; a `+json` answer (SCIM's
			// application/scim+json) comes back as text.
			if (typeof result === 'string') result = parseJsonText(result);
			if (isCloudflareFailure(result)) {
				throw await cloudflareEnvelopeError(ctx, request, result);
			}
			response = unwrapEnvelope(
				operation.envelope ??
					(documentsEnvelopeFields(operation) ? undefined : 'result'),
				result,
				!operation.envelope,
			);
		}

		// The output schema is built from the documented response; a body that
		// doesn't match it is an error, never replaced with a default.
		const parsedOutput = getCloudflareOutputSchema(id).safeParse(response);
		if (!parsedOutput.success) {
			throw new Error(
				`Cloudflare ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
			);
		}

		await afterCloudflareCall(
			id,
			ctx,
			{ ...pathParameters, ...scope },
			parsedOutput.data,
			query,
		);
		// Inputs and results hold DNS records, Worker code and secrets, tokens,
		// keys and stored customer data: log only which operation ran.
		await logEventFromContext(
			ctx,
			'cloudflare.operation',
			{ operationId: id },
			'completed',
		);
		return parsedOutput.data as CloudflareOperationOutputs[Id];
	};
}

/**
 * The account a call acts on when it names none: the `accountId` option, the
 * connection's stored `account_id`, or else the one account the token
 * reaches (an OAuth token isn't tied to one account). That one is stored on
 * the connection, so the lookup runs once. A token that reaches several
 * accounts needs account_id on each call, or stored.
 */
async function requireAccountId(ctx: CloudflareContext): Promise<string> {
	const accountId = await cloudflareDefaultAccountId({
		options: ctx.options,
		keys: ctx.keys,
	});
	if (accountId) return accountId;
	const discovered = await discoverAccountId(ctx);
	const setter = (ctx.keys as { set_account_id?: (v: string) => Promise<void> })
		?.set_account_id;
	if (setter) {
		// Storing is a convenience: a store that refuses it costs one more lookup next time.
		await setter(discovered).catch(() => undefined);
	}
	return discovered;
}

/** `GET /accounts`: the id of the only account the token reaches. */
async function discoverAccountId(ctx: CloudflareContext): Promise<string> {
	const body = await makeCloudflareRequest(ctx, {
		method: 'GET',
		path: '/accounts',
		query: { per_page: 5 },
	});
	if (isCloudflareFailure(body)) {
		throw await cloudflareEnvelopeError(
			ctx,
			{ method: 'GET', path: '/accounts' },
			body,
		);
	}
	const accounts = (body as { result?: Array<{ id?: unknown }> })?.result;
	const ids = Array.isArray(accounts)
		? accounts
				.map((account) => account?.id)
				.filter((id): id is string => typeof id === 'string')
		: [];
	if (ids.length === 1 && ids[0]) return ids[0];
	throw new Error(
		ids.length === 0
			? '[cloudflare] account_id is not set and the token reaches no account: pass account_id, set the accountId option, or connect with an account id'
			: '[cloudflare] account_id is not set and the token reaches more than one account: pass account_id, set the accountId option, or store account_id on the connection',
	);
}

/** A download or text route that answered with Cloudflare's JSON failure envelope. */
async function throwIfFailureBytes(
	ctx: CloudflareContext,
	request: CloudflareRequest,
	bytes: Uint8Array,
): Promise<void> {
	// `unknown` because the body is untrusted provider JSON.
	let parsed: unknown;
	try {
		parsed = JSON.parse(new TextDecoder().decode(bytes));
	} catch {
		return;
	}
	if (isCloudflareFailure(parsed)) {
		throw await cloudflareEnvelopeError(ctx, request, parsed);
	}
}

/**
 * A text body that is JSON (an object or a list) as parsed JSON; any other
 * text as is, for the output schema to judge.
 */
// `unknown` because the text is untrusted provider output.
function parseJsonText(text: string): unknown {
	const trimmed = text.trim();
	if (!trimmed.startsWith('{') && !trimmed.startsWith('[')) return text;
	try {
		return JSON.parse(trimmed);
	} catch {
		return text;
	}
}

/**
 * Whether a route without the envelope documents `result` or `success` as
 * fields of its own answer: then a body that has them is the answer itself.
 */
function documentsEnvelopeFields(
	operation: CloudflareOperationDefinition,
): boolean {
	let output: unknown = operation.output;
	for (let i = 0; i < 10; i++) {
		const record = output as Record<string, unknown> | undefined;
		if (typeof record?.$ref !== 'string') break;
		output = cloudflareDefinition(record.$ref);
	}
	const properties = (output as { properties?: Record<string, unknown> })
		?.properties;
	return Boolean(
		properties && ('result' in properties || 'success' in properties),
	);
}

// `unknown` because the body is untrusted provider JSON.
function isEnvelope(body: unknown): body is Record<string, unknown> {
	return (
		typeof body === 'object' &&
		body !== null &&
		!Array.isArray(body) &&
		typeof (body as Record<string, unknown>).success === 'boolean' &&
		('result' in body || 'errors' in body)
	);
}

/**
 * Cloudflare's answer without its envelope: `result`, `{ result, result_info }`
 * for paged lists, or `{ success: true }` where the route documents no result.
 * A route without the envelope (or a body that lacks it) is returned as is,
 * and its output schema decides whether it fits.
 */
// `unknown` because the body is untrusted provider JSON; the output schema parses the value next.
export function unwrapEnvelope(
	kind: CloudflareOperationDefinition['envelope'],
	body: unknown,
	/** A route the spec documents without the envelope: only a real envelope is unwrapped. */
	undocumented = false,
): unknown {
	if (body === EMPTY_BODY) {
		return kind === 'result' && !undocumented ? null : { success: true };
	}
	if (!kind || !isEnvelope(body)) return body;
	// Cloudforce One and others document a bare value but send the envelope
	// (live 11-30): its `result` is the documented value.
	if (undocumented) return 'result' in body ? body.result : body;
	if (kind === 'paged') {
		return { result: body.result, result_info: body.result_info ?? null };
	}
	if (kind === 'success') {
		return body.result === undefined || body.result === null
			? { success: true }
			: { success: true, result: body.result };
	}
	return body.result ?? null;
}
