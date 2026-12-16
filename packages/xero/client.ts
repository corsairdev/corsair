import type { ApiRequestOptions, OpenAPIConfig } from 'corsair/http';
import { request } from 'corsair/http';

export class XeroAPIError extends Error {
	public readonly status?: number;
	public readonly retryAfter?: number;
	public readonly code?: string | number;

	constructor(
		message: string,
		code?: string | number,
		options?: {
			status?: number;
			retryAfter?: number;
			// unknown: Error.cause is untyped at the language level.
			cause?: unknown;
		},
	) {
		super(message, options?.cause ? { cause: options.cause } : undefined);
		this.name = 'XeroAPIError';
		this.code = code;
		this.status = options?.status;
		this.retryAfter = options?.retryAfter;
	}
}

export const XERO_API_BASE = 'https://api.xero.com/api.xro/2.0';
export const XERO_CONNECTIONS_BASE = 'https://api.xero.com';
export const XERO_CONNECTIONS_URL = `${XERO_CONNECTIONS_BASE}/connections`;

// The organisation each token defaults to, so a call without tenantId costs
// one /connections lookup per token, not one per call. The pending lookup is
// shared, so concurrent first calls make one request between them.
const defaultTenantByToken = new Map<string, Promise<string | undefined>>();

type XeroConnection = { tenantId?: string; tenantType?: string };

async function lookUpDefaultTenant(
	apiKey: string,
): Promise<string | undefined> {
	let connections: XeroConnection[];
	try {
		connections = await makeXeroRequest<XeroConnection[]>(
			XERO_CONNECTIONS_URL,
			apiKey,
			{ isRawUrl: true },
		);
	} catch (error) {
		// A client-credentials token (Custom Connection) gets a 400 from
		// /connections but needs no tenant header on business calls: send none.
		// Anything else (429, 5xx, network) propagates, and a rejected lookup is
		// dropped from the cache so a later call retries it.
		if (error instanceof XeroAPIError && error.status === 400) return undefined;
		throw error;
	}
	// Prefer an accounting organisation over a Practice Manager connection.
	const tenantId = (
		connections.find((c) => c.tenantType === 'ORGANISATION' && c.tenantId) ??
		connections.find((c) => c.tenantId)
	)?.tenantId;
	if (!tenantId) {
		throw new XeroAPIError(
			'No Xero organisation is connected to this account. Connect one in Xero, then try again.',
		);
	}
	return tenantId;
}

function defaultTenantId(apiKey: string): Promise<string | undefined> {
	const pending = defaultTenantByToken.get(apiKey);
	if (pending) return pending;
	if (defaultTenantByToken.size > 500) defaultTenantByToken.clear();
	const lookup = lookUpDefaultTenant(apiKey);
	defaultTenantByToken.set(apiKey, lookup);
	// A failed lookup is not remembered, so the next call tries again.
	lookup.catch(() => defaultTenantByToken.delete(apiKey));
	return lookup;
}

// unknown: Xero write bodies vary by resource; endpoints Zod-parse responses.
export type XeroRequestBody =
	| Record<string, unknown>
	| Array<unknown>
	| string
	| Blob;

/**
 * Callers pass `unknown`-shaped bodies; each endpoint validates outputs with Zod.
 */
export async function makeXeroRequest<T>(
	endpoint: string,
	apiKey: string,
	options: {
		method?: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
		body?: XeroRequestBody;
		query?: Record<string, string | number | boolean | undefined>;
		tenantId?: string;
		isRawUrl?: boolean;
		mediaType?: string;
		headers?: Record<string, string>;
	} = {},
): Promise<T> {
	const {
		method = 'GET',
		body,
		query,
		isRawUrl = false,
		mediaType = 'application/json; charset=utf-8',
		headers = {},
	} = options;

	const requestHeaders: Record<string, string> = {
		Accept: 'application/json',
		...headers,
	};

	// Every Xero API except /connections needs the organisation. A connected
	// account (OAuth or managed) stores none, so default to the first one the
	// token can reach; callers pass tenantId to pick another.
	const defaulted =
		options.tenantId === undefined && endpoint !== XERO_CONNECTIONS_URL;
	const tenantId = defaulted ? await defaultTenantId(apiKey) : options.tenantId;
	if (tenantId) {
		requestHeaders['xero-tenant-id'] = tenantId;
	}

	// A raw URL is split into its origin (the request base) and path: request()
	// joins base and path with a slash, so an empty base gave "/https://…".
	const raw = isRawUrl ? new URL(endpoint) : null;

	const config: OpenAPIConfig = {
		BASE: raw ? raw.origin : XERO_API_BASE,
		VERSION: '2.0',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		TOKEN: apiKey,
		HEADERS: requestHeaders,
	};

	const isWrite = method === 'POST' || method === 'PUT' || method === 'PATCH';

	const requestOptions: ApiRequestOptions = {
		method,
		url: raw ? `${raw.pathname}${raw.search}` : endpoint,
		body: isWrite ? body : undefined,
		mediaType: isWrite ? mediaType : undefined,
		query,
	};

	try {
		return await request<T>(config, requestOptions);
	} catch (error) {
		// A defaulted organisation can be disconnected while the token lives on:
		// forget it on a refusal so the next call looks it up again.
		const status = (error as { status?: number } | null)?.status;
		if (defaulted && (status === 401 || status === 403)) {
			defaultTenantByToken.delete(apiKey);
		}
		if (
			error &&
			typeof error === 'object' &&
			('body' in error || 'status' in error)
		) {
			const apiErr = error as {
				body?: {
					Message?: string;
					Detail?: string;
					Type?: string;
					Elements?: Array<{
						ValidationErrors?: Array<{ Message: string }>;
					}>;
				};
				status?: number;
				retryAfter?: number;
			};
			const msg =
				apiErr.body?.Elements?.[0]?.ValidationErrors?.[0]?.Message ||
				apiErr.body?.Detail ||
				apiErr.body?.Message ||
				(error instanceof Error ? error.message : 'Xero API Error');
			throw new XeroAPIError(msg, apiErr.status || apiErr.body?.Type, {
				status: apiErr.status,
				retryAfter: apiErr.retryAfter,
				cause: error,
			});
		}
		if (error instanceof Error) {
			throw new XeroAPIError(error.message, undefined, { cause: error });
		}
		throw new XeroAPIError('Unknown error');
	}
}
