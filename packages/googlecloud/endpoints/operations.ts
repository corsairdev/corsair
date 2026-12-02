import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { BinaryResponse, FileInput } from 'corsair/http';
import { resolveFileInput, toFileOutput } from 'corsair/http';
import type { GoogleCloudRequest } from '../client';
import {
	encodeGoogleCloudPathValue,
	GOOGLECLOUD_DOWNLOAD_MAX_BYTES,
	GOOGLECLOUD_UPLOAD_MAX_BYTES,
	GOOGLECLOUD_UPLOAD_TIMEOUT_MS,
	makeGoogleCloudRequest,
} from '../client';
import type { GoogleCloudContext } from '../index';
import { googlecloudApis } from './manifest';
import {
	getGoogleCloudInputSchema,
	getGoogleCloudOutputSchema,
	googlecloudInputFields,
	googlecloudOperationFor,
	MASKED_KEY,
	maskedIssuePath,
} from './openapi-schema';
import type {
	GoogleCloudOperationId,
	GoogleCloudOperationInputs,
	GoogleCloudOperationOutputs,
} from './operation-types';

export type GoogleCloudOperationEndpoint<Id extends GoogleCloudOperationId> =
	CorsairEndpoint<
		GoogleCloudContext,
		GoogleCloudOperationInputs[Id],
		GoogleCloudOperationOutputs[Id]
	>;

type Issue = {
	path: readonly PropertyKey[];
	message: string;
	code?: string;
	keys?: readonly string[];
};

/**
 * Issue paths and zod's messages, which name what was expected rather than the
 * value sent. Map keys are masked, and so is every unknown key the caller
 * sent; the message lists the fields the operation takes instead.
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
										googlecloudInputFields(id)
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
	// `unknown` because the body is untrusted until checked.
	let parsed: unknown;
	try {
		parsed = JSON.parse(text);
	} catch {
		// The body itself stays out of the message: it can hold private data.
		throw new Error(`Google Cloud ${id} answered with a body that is not JSON`);
	}
	return parsed;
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

/** File extensions for the content types downloads come back as. */
const EXTENSIONS: Record<string, string> = {
	'application/json': 'json',
	'application/pdf': 'pdf',
	'application/zip': 'zip',
	'image/png': 'png',
	'image/jpeg': 'jpg',
	'text/plain': 'txt',
	'text/html': 'html',
};

/** A download's filename: the object's own name, else the operation's. */
export function fileNameFor(
	// `unknown` because each operation's validated input has its own fields.
	input: Record<string, unknown>,
	contentType?: string | null,
): string {
	const object = input.object;
	if (typeof object === 'string') {
		const last = object
			.split('/')
			.pop()
			?.replace(/[^\w.-]/g, '_');
		if (last && last !== '.' && last !== '..') return last;
	}
	const type = (contentType ?? '').split(';')[0]?.trim().toLowerCase() ?? '';
	return `googlecloud-download${EXTENSIONS[type] ? `.${EXTENSIONS[type]}` : ''}`;
}

/**
 * A multipart/related upload body: the JSON metadata, then the bytes
 * (https://cloud.google.com/storage/docs/uploading-objects#uploading-an-object).
 */
// `unknown` because the metadata is the operation's validated body.
export function multipartRelated(metadata: unknown, media: Blob): Blob {
	// Blob lower-cases its type, so the boundary is lower-case hex.
	const boundary = `corsair-${crypto.randomUUID().replace(/-/g, '')}`;
	return new Blob(
		[
			`--${boundary}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n`,
			JSON.stringify(metadata),
			`\r\n--${boundary}\r\nContent-Type: ${media.type || 'application/octet-stream'}\r\n\r\n`,
			media,
			`\r\n--${boundary}--`,
		],
		{ type: `multipart/related; boundary=${boundary}` },
	);
}

function tooLargeToDownload(id: string): Error {
	return new Error(
		`Google Cloud ${id}: the object is larger than the ${GOOGLECLOUD_DOWNLOAD_MAX_BYTES / (1024 * 1024)} MB download limit; read it with a signed URL instead`,
	);
}

/**
 * Reads the object's metadata first: refuses one over the download limit
 * before any bytes are buffered, and pins the download to that generation
 * so a larger object written in between isn't fetched instead.
 */
async function pinDownloadSize(
	ctx: Parameters<typeof makeGoogleCloudRequest>[0],
	id: string,
	request: GoogleCloudRequest,
): Promise<void> {
	const { alt: _alt, ...query } = request.query ?? {};
	const meta = await makeGoogleCloudRequest(ctx, {
		...request,
		query: { ...query, fields: 'size,generation' },
	});
	const fields =
		typeof meta === 'object' && meta !== null
			? // `unknown` because the metadata is untrusted JSON until checked.
				(meta as Record<string, unknown>)
			: {};
	const size = Number(fields.size);
	if (!Number.isFinite(size)) {
		throw new Error(`Google Cloud ${id}: the object's size could not be read`);
	}
	if (size > GOOGLECLOUD_DOWNLOAD_MAX_BYTES) throw tooLargeToDownload(id);
	if (typeof fields.generation === 'string' && request.query) {
		request.query.generation = fields.generation;
	}
}

/**
 * One endpoint per manifest operation. The caller passes one flat object;
 * each named field goes to the path or query string as the spec says, and
 * everything else is the request body.
 */
export function createGoogleCloudOperation<Id extends GoogleCloudOperationId>(
	id: Id,
): GoogleCloudOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = googlecloudOperationFor(id);
		const parsedInput = getGoogleCloudInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for googlecloud ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid: Record<string, unknown> = { ...parsedInput.data };

		const pathParameters: Record<string, string> = {};
		// `unknown` because query values are validated scalars or lists.
		const query: Record<string, unknown> = { ...(operation.forcedQuery ?? {}) };
		const headers: Record<string, string> = {};
		// `unknown` because body values are validated per operation.
		const body: Record<string, unknown> = {};
		// `unknown` because a whole-body value is any JSON or an upload.
		let bodyRoot: unknown;
		let hasBodyRoot = false;
		// `unknown` because an upload is a validated file input.
		let upload: unknown;
		const named = new Set<string>();
		for (const field of googlecloudInputFields(id)) {
			named.add(field.name);
			const value = valid[field.name];
			if (field.in === 'bodyRoot' && field.name in valid) {
				bodyRoot = value;
				hasBodyRoot = true;
				continue;
			}
			if (value === undefined) continue;
			// null clears a body field (`metadata: null`); elsewhere it means "not set".
			if (value === null && field.in !== 'body') continue;
			switch (field.in) {
				case 'path':
					pathParameters[field.wire] = encodeGoogleCloudPathValue(
						String(value),
						field.slashes,
					);
					break;
				case 'query':
					query[field.wire] = value;
					break;
				case 'header':
					headers[field.wire] = String(value);
					break;
				case 'upload':
					upload = value;
					break;
				default:
					body[field.wire] = value;
			}
		}
		// Keys the schema let through (objects keep unknown keys) go in the body.
		for (const [name, value] of Object.entries(valid)) {
			if (!named.has(name) && value !== undefined) body[name] = value;
		}

		// Each API has its own host (pubsub.googleapis.com, run.googleapis.com ...).
		const api = googlecloudApis[operation.api];
		let base = api?.baseUrl ?? '';
		let path = operation.path.replace(/\{\+/g, '{');
		// Body fields sent with a file (an object's contentType, an artifact's
		// packageId and versionId) go up with the bytes in one multipart request.
		const metadata = hasBodyRoot ? bodyRoot : body;
		const hasMetadata = hasBodyRoot
			? bodyRoot !== undefined && bodyRoot !== null
			: Object.keys(body).length > 0;
		if (upload !== undefined && operation.uploadPath) {
			// Upload paths start at the host root (/upload/storage/v1/...).
			base = api?.rootUrl ?? '';
			path = operation.uploadPath.replace(/\{\+/g, '{');
			query.uploadType = hasMetadata ? 'multipart' : 'media';
		}

		const request: GoogleCloudRequest = {
			base,
			method: operation.method,
			path,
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
		if (upload !== undefined) {
			const resolved = await resolveFileInput(upload as FileInput, {
				maxBytes: GOOGLECLOUD_UPLOAD_MAX_BYTES,
				fallbackName: 'file',
			});
			const media = new Blob([resolved.file], {
				type: resolved.file.type || 'application/octet-stream',
			});
			request.body = hasMetadata ? multipartRelated(metadata, media) : media;
			request.timeoutMs = GOOGLECLOUD_UPLOAD_TIMEOUT_MS;
		} else if (operation.request === 'json') {
			request.body = hasBodyRoot ? bodyRoot : body;
		}

		// `unknown` because the response is untrusted until the output schema parses it.
		let response: unknown;
		if (operation.response === 'file') {
			if (operation.forcedQuery?.alt === 'media') {
				await pinDownloadSize(ctx, id, request);
			}
			request.responseType = 'binary';
			const binary = await makeGoogleCloudRequest(ctx, request);
			if (!isBinaryResponse(binary))
				throw new Error('Google Cloud returned no file');
			// The size was checked first; this guards a server that answers more.
			if (binary.bytes.byteLength > GOOGLECLOUD_DOWNLOAD_MAX_BYTES) {
				throw tooLargeToDownload(id);
			}
			response = toFileOutput(binary.bytes, binary.contentType, {
				filename: fileNameFor(parsedInput.data, binary.contentType),
			});
		} else if (operation.response === 'empty') {
			// Google answers `{}` (google.protobuf.Empty) or nothing; bytes that
			// aren't JSON point at something else (a proxy page) and throw.
			const decoded = decodeMaybeEmpty(
				id,
				await makeGoogleCloudRequest(ctx, request),
			);
			// google.protobuf.Empty is `{}`. Anything else is not this route's answer.
			if (
				decoded !== EMPTY &&
				!(
					typeof decoded === 'object' &&
					decoded !== null &&
					!Array.isArray(decoded) &&
					Object.keys(decoded).length === 0
				)
			) {
				throw new Error(
					`Google Cloud ${id} answered with a body where none is documented`,
				);
			}
			response = { success: true };
		} else {
			response = await makeGoogleCloudRequest(ctx, request);
			// Core resolves a 2xx whose JSON it can't decode as `undefined`:
			// that is a failure, never a result.
			if (response === undefined) {
				throw new Error(`Google Cloud ${id} returned no decodable JSON body`);
			}
		}

		// The output schema is built from the documented response; a body that
		// doesn't match it is an error, never replaced with a default.
		const parsedOutput = getGoogleCloudOutputSchema(id).safeParse(response);
		if (!parsedOutput.success) {
			throw new Error(
				`Google Cloud ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
			);
		}

		// Inputs and results hold documents, user records, messages and files:
		// log only which operation ran.
		await logEventFromContext(
			ctx,
			'googlecloud.operation',
			{ operationId: id },
			'completed',
		);
		return parsedOutput.data as GoogleCloudOperationOutputs[Id];
	};
}
