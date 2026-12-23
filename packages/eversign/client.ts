import type { ApiRequestOptions, OpenAPIConfig } from 'corsair/http';
import { ApiError, request } from 'corsair/http';
import type { EversignContext } from './context';

export const EVERSIGN_API_BASE = 'https://api.eversign.com';

type Method = 'GET' | 'POST' | 'DELETE';

export type EversignCall = {
	method: Method;
	/** Concrete path, e.g. /document/abc/audit_log. */
	path: string;
	/** Path template for errors, e.g. /document/{document_hash}/audit_log. */
	route: string;
	query?: Record<string, string | number | undefined>;
	body?: Record<string, unknown> | FormData;
	binary?: boolean;
	/** Business to act in; omitted for /business. */
	businessId?: number;
};

/**
 * Xodo Sign answers most failures with HTTP 200 and
 * {"success": false, "error": {"code": 0, "type": "document_not_found"}}.
 * The type becomes the message, and a status the error handlers and core
 * understand (401 for a bad key, so a connection can be fixed).
 */
const STATUS_FOR_TYPE: Record<string, number> = {
	missing_access_key: 401,
	invalid_access_key: 401,
	invalid_access_token: 401,
	inactive_access_token: 401,
	inactive_user: 403,
	email_not_confirmed: 403,
	document_permission_denied: 403,
	business_inactive: 403,
	user_not_found: 404,
	document_not_found: 404,
	invalid_document_hash: 404,
	signer_not_found: 404,
	no_result: 404,
	invalid_api_function: 404,
};

export class EversignResponseError extends ApiError {
	readonly type: string;
	/** Row-level problems sent with "validation_errors" (bulk CSV checks). */
	readonly details?: unknown[];
	constructor(
		type: string,
		method: Method,
		route: string,
		details?: unknown[],
	) {
		const status = STATUS_FOR_TYPE[type] ?? 400;
		const url = `${EVERSIGN_API_BASE}${route}`;
		super(
			{ method, url },
			{ url, ok: false, status, statusText: type, body: undefined },
			`Xodo Sign error: ${type}`,
		);
		this.name = 'ApiError';
		this.type = type;
		if (details) this.details = details;
	}
}

/** The error type when a body is Xodo Sign's {success: false} envelope. */
export function errorTypeOf(body: unknown): string | undefined {
	if (!body || typeof body !== 'object' || Array.isArray(body)) return;
	const b = body as { success?: unknown; error?: unknown };
	if (b.success !== false) return;
	const type =
		b.error && typeof b.error === 'object'
			? (b.error as { type?: unknown }).type
			: undefined;
	if (typeof type !== 'string' || !type.trim()) return 'unknown_error';
	// Usually a code (document_not_found), sometimes a sentence ("Missing
	// Field identifier for one or more fields."). Kept short, without emails.
	return type
		.trim()
		.replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, '[email]')
		.slice(0, 200);
}

/**
 * Rebuilds core's ApiError without the request (signer names and emails),
 * the response body or the URL, whose query holds the access key. Status,
 * retryAfter and core's (redacted) message stay.
 */
function sanitize(error: ApiError, call: EversignCall): ApiError {
	const url = `${EVERSIGN_API_BASE}${call.route}`;
	return new ApiError(
		{ method: call.method, url },
		{
			url,
			ok: false,
			status: error.status,
			statusText: error.statusText,
			body: undefined,
		},
		error.message,
		{
			retryAfter: error.retryAfter,
			rateLimitReset: error.rateLimitReset,
			rateLimitRemaining: error.rateLimitRemaining,
			rateLimitLimit: error.rateLimitLimit,
		},
	);
}

export async function eversignRequest(
	apiKey: string,
	call: EversignCall,
): Promise<unknown> {
	const query: Record<string, string | number> = { access_key: apiKey };
	if (call.businessId !== undefined) query.business_id = call.businessId;
	for (const [name, value] of Object.entries(call.query ?? {})) {
		if (value !== undefined) query[name] = value;
	}
	const config: OpenAPIConfig = {
		BASE: EVERSIGN_API_BASE,
		VERSION: '1',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		HEADERS: { Accept: 'application/json' },
	};
	const isForm = call.body instanceof FormData;
	const options: ApiRequestOptions = {
		method: call.method,
		url: call.path,
		query,
		...(isForm
			? { body: call.body }
			: call.body
				? { body: call.body, mediaType: 'application/json' }
				: {}),
		...(call.binary ? { responseType: 'binary' as const } : {}),
	};
	let response: unknown;
	try {
		response = await request<unknown>(config, options);
	} catch (error) {
		if (error instanceof ApiError) throw sanitize(error, call);
		throw error;
	}
	if (call.binary) {
		// A failed download still answers 200, as JSON.
		const file = response as { bytes: Uint8Array; contentType: string | null };
		if (file?.contentType?.toLowerCase().includes('json')) {
			let parsed: unknown;
			try {
				parsed = JSON.parse(new TextDecoder().decode(file.bytes));
			} catch {
				parsed = undefined;
			}
			const type = errorTypeOf(parsed);
			if (type) throw new EversignResponseError(type, call.method, call.route);
		}
		return response;
	}
	const type = errorTypeOf(response);
	if (type) {
		const details =
			(response as { details?: unknown; error?: { details?: unknown } })
				.details ??
			(response as { error?: { details?: unknown } }).error?.details;
		throw new EversignResponseError(
			type,
			call.method,
			call.route,
			type === 'validation_errors' && Array.isArray(details)
				? details
				: undefined,
		);
	}
	return response;
}

const primaryBusiness = new Map<string, number>();

/**
 * The business a call acts in: the call's businessId, else the businessId
 * option, else the account's primary business (looked up once per key).
 */
export async function businessIdFor(
	ctx: EversignContext,
	given: number | undefined,
): Promise<number> {
	if (given !== undefined) return given;
	if (ctx.options?.businessId !== undefined) return ctx.options.businessId;
	const key = ctx.key ?? '';
	const cached = primaryBusiness.get(key);
	if (cached !== undefined) return cached;
	const list = await eversignRequest(key, {
		method: 'GET',
		path: '/business',
		route: '/business',
	});
	const rows = Array.isArray(list)
		? (list as Array<Record<string, unknown>>)
		: [];
	const primary =
		rows.find((b) => Number(b.is_primary) === 1) ?? rows[0] ?? undefined;
	const id = Number(primary?.business_id);
	if (!Number.isFinite(id)) {
		throw new Error('Xodo Sign returned no business for this access key');
	}
	primaryBusiness.set(key, id);
	return id;
}

/** For tests. */
export function forgetPrimaryBusinesses() {
	primaryBusiness.clear();
}
