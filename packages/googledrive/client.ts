import type { ApiRequestOptions, OpenAPIConfig } from 'corsair/http';
import { request } from 'corsair/http';

export class GoogleDriveAPIError extends Error {
	constructor(
		message: string,
		public readonly code?: number,
	) {
		super(message);
		this.name = 'GoogleDriveAPIError';
	}
}

export const GOOGLE_DRIVE_API_BASE = 'https://www.googleapis.com/drive/v3';
/** File content goes to the upload host; metadata-only calls stay on the API base. */
export const GOOGLE_DRIVE_UPLOAD_BASE =
	'https://www.googleapis.com/upload/drive/v3';
export const GOOGLE_DOCS_API_BASE = 'https://docs.googleapis.com/v1';

type GoogleDriveRequestOptions = {
	method?: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
	/** JSON (Drive request bodies of mixed field types, hence `unknown`), or a prepared body (a multipart upload) sent as it is. */
	body?: Record<string, unknown> | Blob;
	query?: Record<string, string | number | boolean | undefined>;
	/** Return the body as bytes (`BinaryResponse`) instead of decoding it as text. */
	responseType?: 'binary';
	base?: string;
	/** The body's Content-Type. Defaults to application/json, or to a Blob body's own type. */
	mediaType?: string;
	/** Headers this call adds, such as a resumable upload's size and type. */
	headers?: Record<string, string>;
	/** Resolve with this response header instead of the body (a resumable session's Location). */
	responseHeader?: string;
};

export async function makeGoogleDriveRequest<T>(
	endpoint: string,
	credentials: string,
	options: GoogleDriveRequestOptions = {},
): Promise<T> {
	const {
		method = 'GET',
		body,
		query,
		responseType,
		base,
		mediaType: givenMediaType,
		headers,
		responseHeader,
	} = options;
	// A Blob carries its own type and goes out as its bytes. Defaulting it to application/json would make the
	// shared serializer JSON-encode it, which sent a JSON file as "{}".
	const mediaType =
		givenMediaType ?? (body instanceof Blob ? undefined : 'application/json');

	const config: OpenAPIConfig = {
		BASE: base ?? GOOGLE_DRIVE_API_BASE,
		VERSION: '1.0.0',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		TOKEN: credentials,
		HEADERS: {
			'Content-Type': 'application/json',
		},
	};

	const requestOptions: ApiRequestOptions = {
		method,
		url: endpoint,
		body:
			method === 'POST' || method === 'PUT' || method === 'PATCH'
				? body
				: undefined,
		mediaType,
		query,
		responseType,
		...(headers ? { headers } : {}),
		...(responseHeader ? { responseHeader } : {}),
	};

	const response = await request<T>(config, requestOptions);
	return response;
}

function isUnauthorizedError(error: unknown): boolean {
	return (
		error instanceof Error &&
		'status' in error &&
		(error as { status: number }).status === 401
	);
}

export async function makeAuthenticatedGoogleDriveRequest<T>(
	endpoint: string,
	ctx: { key: string; _refreshAuth?: () => Promise<string> },
	options: GoogleDriveRequestOptions = {},
): Promise<T> {
	try {
		return await makeGoogleDriveRequest<T>(endpoint, ctx.key, options);
	} catch (error) {
		if (isUnauthorizedError(error) && ctx._refreshAuth) {
			const freshToken = await ctx._refreshAuth();
			return await makeGoogleDriveRequest<T>(endpoint, freshToken, options);
		}
		throw error;
	}
}
