import type { ApiRequestOptions, OpenAPIConfig } from 'corsair/http';
import { ApiError, request } from 'corsair/http';

export class GeminiAPIError extends Error {
	constructor(
		message: string,
		public readonly code?: string,
	) {
		super(message);
		this.name = 'GeminiAPIError';
	}
}

const GEMINI_API_ROOT = 'https://generativelanguage.googleapis.com';

export const GEMINI_API_BASE = `${GEMINI_API_ROOT}/v1beta`;

/** A lookup or a list. */
const READ_TIMEOUT_MS = 30_000;
/**
 * A call that waits for a model or moves a file. Thinking models and 4K images
 * take minutes, and core stops a request after 20 seconds unless it is told.
 */
export const GENERATE_TIMEOUT_MS = 300_000;

/** `gemini-3.8-flash` or `models/gemini-3.8-flash`, as listModels names it, to its path. */
export function modelPath(model: string): string {
	return `/models/${model.replace(/^models\//, '')}`;
}

/** `files/abc`, `abc` or a file's full uri, to the bare id. */
export function fileIdOf(file: string): string {
	return /files\/([\w-]+)/.exec(file)?.[1] ?? file;
}

type GeminiRequestOptions = {
	method?: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
	// unknown: each endpoint sends its own shape, already checked by its schema.
	body?: Record<string, unknown>;
	query?: Record<string, string | number | boolean | string[] | undefined>;
	headers?: Record<string, string>;
	timeoutMs?: number;
};

async function send<T>(
	base: string,
	apiKey: string,
	options: ApiRequestOptions,
	timeoutMs: number,
): Promise<T> {
	const config: OpenAPIConfig = {
		BASE: base,
		VERSION: 'v1beta',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		TOKEN: undefined,
		TIMEOUT: timeoutMs,
		HEADERS: { 'x-goog-api-key': apiKey },
	};
	try {
		return await request<T>(config, options);
	} catch (error) {
		// Preserve ApiError as-is so status codes and Retry-After values remain
		// intact for error-handlers.ts — wrapping/rethrowing a new error type
		// here would silently drop retry/rate-limit information.
		if (error instanceof ApiError) {
			throw error;
		}
		// Read by shape: a timeout is a DOMException, which is not always this
		// realm's Error, and waitForVideo looks for its name.
		const { message, name } = Object(error) as Partial<Error>;
		throw new GeminiAPIError(message ?? 'Unknown error', name);
	}
}

/**
 * Performs a request against the Gemini API.
 *
 * Auth: the API key is sent as the `x-goog-api-key` header (Google's documented
 * method) on every HTTP method.
 */
export async function makeGeminiRequest<T>(
	endpoint: string,
	apiKey: string,
	options: GeminiRequestOptions = {},
): Promise<T> {
	const { method = 'GET', body, query, headers } = options;
	const hasBody = method === 'POST' || method === 'PUT' || method === 'PATCH';
	return send<T>(
		GEMINI_API_BASE,
		apiKey,
		{
			method,
			url: endpoint,
			headers,
			body: hasBody ? body : undefined,
			mediaType: 'application/json; charset=utf-8',
			query,
			// Without it, core answers undefined for a reply cut off halfway.
			requireJsonResponse: true,
		},
		options.timeoutMs ?? (hasBody ? GENERATE_TIMEOUT_MS : READ_TIMEOUT_MS),
	);
}

/**
 * Downloads a file Gemini generated. The address is built from the file's id,
 * never taken from a response, so the key only ever goes to Google's API.
 */
export async function downloadGeminiFile(
	file: string,
	apiKey: string,
	timeoutMs = GENERATE_TIMEOUT_MS,
): Promise<{ bytes: Uint8Array; contentType: string | null }> {
	return send(
		GEMINI_API_BASE,
		apiKey,
		{
			method: 'GET',
			url: `/files/${fileIdOf(file)}:download`,
			query: { alt: 'media' },
			responseType: 'binary',
		},
		timeoutMs,
	);
}

/** Google's resumable upload: one call opens it, the second sends the bytes. */
export async function uploadGeminiFile<T>(
	file: { file: Blob; contentType: string; byteLength: number },
	displayName: string,
	apiKey: string,
): Promise<T> {
	// unknown: a header's value, checked just below.
	const uploadUrl = await send<unknown>(
		GEMINI_API_ROOT,
		apiKey,
		{
			method: 'POST',
			url: '/upload/v1beta/files',
			headers: {
				'X-Goog-Upload-Protocol': 'resumable',
				'X-Goog-Upload-Command': 'start',
				'X-Goog-Upload-Header-Content-Length': String(file.byteLength),
				'X-Goog-Upload-Header-Content-Type': file.contentType,
			},
			body: { file: { display_name: displayName } },
			mediaType: 'application/json; charset=utf-8',
			responseHeader: 'x-goog-upload-url',
		},
		READ_TIMEOUT_MS,
	);
	// The bytes and the key go to this address, so it has to be Google's.
	if (
		typeof uploadUrl !== 'string' ||
		!uploadUrl.startsWith(`${GEMINI_API_ROOT}/`)
	) {
		throw new GeminiAPIError('Gemini did not return an upload address');
	}
	return send<T>(
		GEMINI_API_ROOT,
		apiKey,
		{
			method: 'POST',
			url: uploadUrl.slice(GEMINI_API_ROOT.length),
			headers: {
				'X-Goog-Upload-Offset': '0',
				'X-Goog-Upload-Command': 'upload, finalize',
			},
			body: file.file,
			// The file's own type went with the first call. Core turns a body sent
			// as JSON into text, and a .json file would arrive as `{}`.
			mediaType: 'application/octet-stream',
		},
		GENERATE_TIMEOUT_MS,
	);
}
