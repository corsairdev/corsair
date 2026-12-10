import type { CorsairEndpoint } from 'corsair/core';
import type { BinaryResponse, FileInput } from 'corsair/http';
import {
	downloadPublicFile,
	resolveFileInput,
	toFileOutput,
} from 'corsair/http';
import type { VlmRunRequest } from '../client';
import {
	makeVlmRunRequest,
	VLMRUN_API_BASE,
	VLMRUN_UPLOAD_MAX_BYTES,
} from '../client';
import type { VlmRunContext } from '../index';
import type { VlmRunOperationDefinition } from './manifest';
import {
	getVlmRunInputSchema,
	getVlmRunOutputSchema,
	MASKED_KEY,
	maskedIssuePath,
	vlmrunInputFields,
	vlmrunOperationFor,
} from './openapi-schema';
import type {
	VlmRunOperationId,
	VlmRunOperationInputs,
	VlmRunOperationOutputs,
} from './operation-types';

export type VlmRunOperationEndpoint<Id extends VlmRunOperationId> =
	CorsairEndpoint<
		VlmRunContext,
		VlmRunOperationInputs[Id],
		VlmRunOperationOutputs[Id]
	>;

const MAX_FILE_DOWNLOAD_BYTES = 25 * 1024 * 1024;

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
										vlmrunInputFields(id)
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

function hasBinaryPart(schema: unknown): boolean {
	if (!schema || typeof schema !== 'object') return false;
	const value = schema as Record<string, unknown>;
	if (value.format === 'binary' || hasBinaryPart(value.items)) return true;
	for (const key of ['anyOf', 'oneOf', 'allOf']) {
		const variants = value[key];
		if (Array.isArray(variants) && variants.some(hasBinaryPart)) return true;
	}
	return false;
}

/** Top-level input fields that hold a file. */
export function fileFields(operation: VlmRunOperationDefinition): Set<string> {
	const names = new Set<string>();
	const properties = operation.input.properties;
	if (typeof properties !== 'object' || properties === null) return names;
	for (const [name, schema] of Object.entries(properties)) {
		if (hasBinaryPart(schema)) names.add(name);
	}
	return names;
}

// `unknown` because the value is a validated file input of any accepted form.
async function bytesOf(value: unknown, maxBytes = VLMRUN_UPLOAD_MAX_BYTES) {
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
	operation: VlmRunOperationDefinition,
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
 * `vlmrun-artifacts-download.pdf`.
 */
export function fileNameFor(id: string, contentType?: string | null): string {
	const what = id
		.replace(/\./g, '-')
		.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);
	const type = (contentType ?? '').split(';')[0]?.trim().toLowerCase() ?? '';
	const extension = EXTENSIONS[type];
	return `vlmrun-${what}${extension ? `.${extension}` : ''}`;
}

/**
 * A download's body is usable when it isn't empty or an HTML page (a login
 * page, a proxy error), unless the route documents HTML.
 */
export function isUsableFile(
	operation: VlmRunOperationDefinition,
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

// A chat media token authorizes downloads. Keep the rest of the message intact.
function omitChatMediaCredentials(value: unknown): unknown {
	const token =
		value &&
		typeof value === 'object' &&
		'media_token' in value &&
		typeof value.media_token === 'string'
			? value.media_token
			: undefined;
	function signed(value: string) {
		try {
			const url = new URL(value, 'https://api.vlm.run');
			return (
				[...url.searchParams].some(
					([key, item]) =>
						/^(media_token|token|access_key|signature|x-amz-.*)$/i.test(key) ||
						(token && item.includes(token)),
				) ||
				Boolean(
					token &&
						(url.href.includes(token) ||
							url.href.includes(encodeURIComponent(token))),
				)
			);
		} catch {
			return false;
		}
	}
	function mask(value: unknown, field = ''): unknown {
		if (Array.isArray(value)) return value.map((entry) => mask(entry, field));
		if (typeof value === 'string' && /(?:^|_)url$/.test(field)) {
			return signed(value) ? undefined : value;
		}
		if (!value || typeof value !== 'object') return value;
		return Object.fromEntries(
			Object.entries(value).flatMap(([key, child]) => {
				if (key === 'media_token') return [];
				const result = mask(child, key);
				return result === undefined ? [] : [[key, result]];
			}),
		);
	}
	return mask(value);
}

function omitSignedLinks(id: VlmRunOperationId, result: unknown): unknown {
	if (id === 'chats.listMessages' || id === 'artifacts.list')
		return omitChatMediaCredentials(result);
	const omit =
		id === 'gatewayFiles.get'
			? 'url'
			: id === 'files.get' ||
					id === 'files.findByHash' ||
					id === 'files.list' ||
					id === 'files.verifyUpload'
				? 'public_url'
				: undefined;
	if (!omit) return result;
	const remove = (item: unknown) =>
		item && typeof item === 'object' && !Array.isArray(item)
			? Object.fromEntries(Object.entries(item).filter(([key]) => key !== omit))
			: item;
	return Array.isArray(result) ? result.map(remove) : remove(result);
}

function getChatMediaUrl(
	history: unknown,
	messageIndex: number,
	contentIndex: number,
): string | undefined {
	if (
		!history ||
		typeof history !== 'object' ||
		!('messages' in history) ||
		!Array.isArray(history.messages)
	)
		return;
	const message: unknown = history.messages[messageIndex];
	if (
		!message ||
		typeof message !== 'object' ||
		!('content' in message) ||
		!Array.isArray(message.content)
	)
		return;
	const part: unknown = message.content[contentIndex];
	if (!part || typeof part !== 'object') return;
	const media = part as Record<string, unknown>;
	const type = media.type;
	if (
		type !== 'image_url' &&
		type !== 'video_url' &&
		type !== 'audio_url' &&
		type !== 'file_url'
	)
		return;
	const attachment = media[type];
	const url =
		attachment && typeof attachment === 'object' && 'url' in attachment
			? attachment.url
			: attachment;
	if (typeof url !== 'string' || !url) return;
	try {
		return new URL(url, VLMRUN_API_BASE).toString();
	} catch {
		return undefined;
	}
}

async function downloadSignedMedia(url: unknown) {
	if (typeof url !== 'string' || !url.startsWith('https://')) {
		throw new Error('VLM Run did not return a signed HTTPS URL for this file');
	}
	const file = await downloadPublicFile(url, {
		maxBytes: MAX_FILE_DOWNLOAD_BYTES,
	}).catch((error: unknown) => {
		const message =
			error instanceof Error ? error.message : 'Could not download the file';
		throw new Error(message.replace(/https?:\/\/[^\s"'<>]+/g, '[REDACTED]'));
	});
	return toFileOutput(file.bytes, file.contentType, {
		filename: file.filename,
		maxBytes: MAX_FILE_DOWNLOAD_BYTES,
	});
}

/**
 * One endpoint per manifest operation. The caller passes one flat object;
 * each named field goes to the path, query string or a header as the spec
 * says, and everything else is the request body.
 */
export function createVlmRunOperation<Id extends VlmRunOperationId>(
	id: Id,
): VlmRunOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = vlmrunOperationFor(id);
		const parsedInput = getVlmRunInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for vlmrun ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		// Send what was validated, not the caller's object.
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid: Record<string, unknown> = { ...parsedInput.data };

		const fields = vlmrunInputFields(id);
		const wireNames = new Map(fields.map((field) => [field.name, field.wire]));
		const wire = (name: string) => wireNames.get(name) ?? name;

		const pathParameters: Record<string, string> = {};
		// `unknown` because query values are validated scalars or lists.
		const query: Record<string, unknown> =
			id === 'files.get' || id === 'files.download'
				? { generate_public_url: id === 'files.download' }
				: {};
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

		const transcriptionFormat = valid.response_format;
		const textTranscription =
			id === 'transcriptions.create' &&
			(transcriptionFormat === 'text' ||
				transcriptionFormat === 'srt' ||
				transcriptionFormat === 'vtt');
		const request: VlmRunRequest = {
			method: operation.method,
			path: operation.path,
			// A write's 2xx text is handed back below (Y90), so only reads make core
			// refuse a body that isn't JSON.
			requireJsonResponse:
				operation.response === 'json' &&
				!textTranscription &&
				operation.method === 'GET',
			pathParameters,
			query,
			headers,
			...(operation.timeoutMs ? { timeoutMs: operation.timeoutMs } : {}),
		};
		// `unknown` because each body field keeps its validated type.
		const body: Record<string, unknown> = {};
		for (const [name, value] of Object.entries(valid)) {
			if (value !== undefined) body[wire(name)] = value;
		}
		if (operation.request === 'json') {
			request.body = body;
		} else if (operation.request === 'multipart') {
			request.body = await buildForm(operation, valid, wire);
		}

		// A write VLM Run answered with a 2xx has landed (generates and agent
		// executions are billed): an answer of another shape (an HTML page, no
		// JSON, data the schema doesn't know) comes back masked as
		// `{ success, raw }` instead of an error that invites a second send
		// (Y90, Y110). Core's request() exposes no status, only that it was a
		// 2xx. Reads still throw.
		const landed = operation.method !== 'GET';
		const asLanded = (raw: unknown) =>
			// Cast through `unknown`: the landed shape is outside the documented outputs.
			({
				success: true,
				raw: omitSignedLinks(
					id,
					typeof raw === 'string' ? raw.slice(0, 2000) : raw,
				),
			}) as unknown as VlmRunOperationOutputs[Id];

		// `unknown` because the response is untrusted until the output schema parses it.
		let response: unknown;
		if (id === 'chats.downloadMedia') {
			const history = await makeVlmRunRequest(ctx, request);
			const url = getChatMediaUrl(
				history,
				Number(valid.message_index),
				Number(valid.content_index),
			);
			response = await downloadSignedMedia(url);
		} else if (id === 'files.download' || id === 'gatewayFiles.download') {
			const metadata = await makeVlmRunRequest(ctx, request);
			const field = id === 'files.download' ? 'public_url' : 'url';
			const url =
				metadata && typeof metadata === 'object'
					? (metadata as Record<string, unknown>)[field]
					: undefined;
			response = await downloadSignedMedia(url);
		} else if (operation.response === 'file') {
			request.responseType = 'binary';
			const binary = await makeVlmRunRequest(ctx, request);
			if (!isBinaryResponse(binary)) throw new Error('VlmRun returned no file');
			if (!isUsableFile(operation, binary.bytes, binary.contentType)) {
				throw new Error(`VlmRun ${id} answered without a file`);
			}
			response = toFileOutput(binary.bytes, binary.contentType, {
				filename: fileNameFor(id, binary.contentType),
			});
		} else {
			let result = await makeVlmRunRequest(ctx, request);
			// Core hands back a non-JSON body as a string; an HTML page there is a
			// proxy or login page, never a VlmRun answer.
			if (typeof result === 'string' && /^\s*<(!doctype|html)/i.test(result)) {
				if (landed) return asLanded(result);
				throw new Error(`VlmRun ${id} answered with an HTML page, not JSON`);
			}
			// A write's JSON sent with another content type is still read as JSON;
			// its other text comes back as it came.
			if (landed && typeof result === 'string' && !textTranscription) {
				try {
					result = JSON.parse(result);
				} catch {
					return asLanded(result);
				}
			}
			if (result === undefined) {
				if (landed) return asLanded('');
				throw new Error(`VlmRun ${id} answered without a valid JSON body`);
			}
			response = omitSignedLinks(id, result);
		}

		// The output schema is built from the documented response; a read whose
		// body doesn't match it is an error, never replaced with a default.
		const parsedOutput = getVlmRunOutputSchema(id).safeParse(response);
		if (!parsedOutput.success) {
			if (landed) return asLanded(response);
			throw new Error(
				`VlmRun ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
			);
		}

		return parsedOutput.data as VlmRunOperationOutputs[Id];
	};
}
