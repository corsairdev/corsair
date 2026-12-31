import type { ApiRequestOptions, OpenAPIConfig } from 'corsair/http';
import { ApiError, request } from 'corsair/http';
import { z } from 'zod';

const ConvexErrorBodySchema = z.object({
	message: z.string().optional(),
	error: z.string().optional(),
	code: z.string().optional(),
});

/**
 * A refusal from Convex, with everything core's ApiError holds, or from this
 * plugin before anything was sent. Those carry 400: core then knows that
 * nothing ran, and Corsair Cloud passes the message on. A call that got no
 * answer keeps the error it failed with.
 */
export class ConvexAPIError extends ApiError {
	constructor(
		message: string,
		status = 400,
		public readonly code?: string,
		/** Whether the call only read, so sending it again changes nothing. */
		public readonly repeatable = false,
		/** Core's error for the answer Convex sent. */
		answer?: ApiError,
	) {
		super(
			// What the caller sent stays out: it can hold secrets and app data.
			answer
				? { ...answer.request, body: undefined, formData: undefined }
				: { method: 'GET', url: 'convex' },
			{
				url: answer?.url ?? 'convex',
				ok: false,
				status,
				statusText: answer?.statusText ?? '',
				body: answer?.body ?? { message },
			},
			message,
			answer,
		);
		this.name = 'ConvexAPIError';
	}
}

export function assertPathSegment(value: string): void {
	if (!value || /[/\\?#]/.test(value) || value.includes('..')) {
		throw new ConvexAPIError('Invalid Convex path parameter', 400);
	}
}

// The Convex Management API. Deployment-scoped endpoints (execute query batch,
// query timestamp, log streams) use `https://<deployment>.convex.cloud/api`
// instead — pass `baseUrl` per request for those.
const CONVEX_MANAGEMENT_API_BASE = 'https://api.convex.dev/v1';

export interface ConvexRequestOptions {
	method?: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
	body?: object;
	query?: Record<string, string | number | boolean | string[] | undefined>;
	/** Values for `{name}` placeholders in the endpoint; URI-component encoded. */
	path?: Record<string, string>;
	/**
	 * Override the API base URL. Deployment-scoped endpoints (query batch,
	 * query timestamp, log streams) use `https://<deployment>.convex.cloud/api`.
	 */
	baseUrl?: string;
	/**
	 * Auth header scheme. A deployment takes `Authorization: Convex <key>`, the
	 * Management API `Authorization: Bearer <token>` (default).
	 */
	authScheme?: 'bearer' | 'convex';
	/** A call that only reads. GET is one by default. */
	repeatable?: boolean;
	timeoutMs?: number;
	/** `binary`: a file comes back as `{ bytes, contentType }`. */
	responseType?: 'binary';
}

/**
 * Best-effort local cache write. The remote Convex call has already succeeded;
 * a failure here must not turn a completed operation into an endpoint error
 * (which could prompt duplicate retries of non-idempotent calls) or leave a
 * successful create/delete reported as failed.
 *
 * Note: every thrown error is intentionally swallowed — including unexpected
 * ones from the cache layer — since the provider operation has already
 * completed and must be reported as such.
 */
export async function tryCacheWrite<T>(write: () => Promise<T>): Promise<void> {
	try {
		await write();
	} catch {
		// Intentionally swallowed — the provider operation already completed.
	}
}
export async function makeConvexRequest<T>(
	endpoint: string,
	apiKey: string | undefined,
	options: ConvexRequestOptions = {},
): Promise<T> {
	if (!apiKey) {
		throw new ConvexAPIError(
			'No Convex access token is configured on this connection. Connect Convex, or store a personal/team access token.',
			400,
		);
	}
	const {
		method = 'GET',
		body,
		query,
		path,
		baseUrl,
		authScheme = 'bearer',
		repeatable = method === 'GET',
		timeoutMs,
		responseType,
	} = options;
	for (const value of Object.values(path ?? {})) {
		assertPathSegment(value);
	}

	const config: OpenAPIConfig = {
		BASE: baseUrl ?? CONVEX_MANAGEMENT_API_BASE,
		VERSION: '1.0.0',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		ENCODE_PATH: encodeURIComponent,
		...(timeoutMs ? { TIMEOUT: timeoutMs } : {}),
		HEADERS: {
			Authorization:
				authScheme === 'convex' ? `Convex ${apiKey}` : `Bearer ${apiKey}`,
		},
	};

	const isFile = body instanceof FormData || body instanceof Blob;
	const requestOptions: ApiRequestOptions = {
		method,
		url: endpoint,
		path,
		body:
			method === 'POST' || method === 'PUT' || method === 'PATCH'
				? body
				: undefined,
		mediaType: isFile ? undefined : 'application/json; charset=utf-8',
		query: method === 'GET' ? query : undefined,
		...(responseType ? { responseType } : {}),
	};

	try {
		return await request<T>(config, requestOptions);
	} catch (error) {
		if (error instanceof ApiError) {
			const parsed = ConvexErrorBodySchema.safeParse(error.body);
			const body = parsed.success ? parsed.data : undefined;
			throw new ConvexAPIError(
				body?.message ?? body?.error ?? error.message,
				error.status,
				body?.code,
				repeatable,
				error,
			);
		}
		// No answer came back (a timeout, a lost connection): pass it on as it is.
		throw error;
	}
}
