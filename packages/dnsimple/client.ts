import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { routes } from './endpoints/routes';

type Id = keyof typeof routes;
// Endpoint-specific fields include typed bodies, path and query parameters.
type Fields = Record<string, unknown>;
function retryAfter(r: Response) {
	const h = r.headers.get('retry-after');
	if (!h) return;
	const ms = /^\d+$/.test(h) ? Number(h) * 1000 : Date.parse(h) - Date.now();
	return Number.isFinite(ms) ? Math.max(0, ms) : undefined;
}
export async function send(
	key: string,
	id: Id,
	args: Fields,
	// Each operation validates the decoded reply with its own response schema.
): Promise<unknown> {
	if (!key || /[^!-~]/.test(key))
		throw new AuthMissingError('dnsimple', 'access_token');
	const { path, query, method, riskLevel } = routes[id];
	const url = new URL(
		'https://api.dnsimple.com/v2' +
			path.replace(/\{(\w+)\}/g, (_, n: string) =>
				encodeURIComponent(String(args[n])),
			),
	);

	for (const n of query) {
		const value = args[n];
		if (value !== undefined) url.searchParams.set(n, String(value));
	}
	const headers = new Headers({
		Authorization: 'Bearer ' + key,
		Accept: 'application/json',
		'User-Agent': 'Corsair-DNSimple/0.1',
	});
	const body = JSON.stringify(args.body);
	if (body !== undefined) headers.set('Content-Type', 'application/json');
	const warning =
		riskLevel === 'read' ? '' : ' Check the outcome before retrying.';
	let response: Response;
	try {
		response = await fetch(url, {
			method,
			headers,
			body,
			redirect: 'manual',
			signal: AbortSignal.timeout(60000),
		});
	} catch {
		throw new Error('DNSimple ' + id + ' connection failed.' + warning);
	}

	if (!response.ok) {
		// Error bodies may be plain text, empty, or JSON depending on the gateway.
		const failureBody: unknown = await response.json().catch(() => undefined);
		const problem =
			failureBody && typeof failureBody === 'object'
				? (failureBody as Fields)
				: {};
		const code = errorCode(problem, key);
		const status = response.status;
		throw new ApiError(
			{ method, url: id },
			{ status, ok: false, statusText: 'Request failed', url: id, body: {} },
			'DNSimple ' +
				id +
				' failed (' +
				status +
				(code ? ' ' + code : '') +
				')' +
				(status >= 500 || status === 408 ? warning : ''),
			{ retryAfter: retryAfter(response) },
		);
	}

	try {
		const text = await response.text();
		// Request and response shapes vary by operation and are checked at runtime.
		const value: unknown = text.trim() ? JSON.parse(text) : null;
		// These registrar operations explicitly allow a bodyless acceptance.
		if (
			value === null &&
			response.status === 202 &&
			[
				'registrar.register',
				'registrar.transfer',
				'registrar.renew',
				'registrar.restore',
			].includes(id)
		)
			return { status: 'pending' };
		if (
			id.startsWith('webhooks.') &&
			value &&
			typeof value === 'object' &&
			'data' in value
		) {
			for (const row of Array.isArray(value.data) ? value.data : [value.data]) {
				if (row && typeof row === 'object' && typeof row.url === 'string') {
					try {
						row.url = new URL(row.url).origin;
					} catch {
						Reflect.deleteProperty(row, 'url');
					}
				}
			}
		}
		return value;
	} catch {
		throw new Error(
			'DNSimple ' + id + ' returned an invalid response.' + warning,
		);
	}
}

// A rejected credential is safe to replace once. Never replay an ambiguous write.
// Core handles read retries and tracks refreshes across the call.
export async function sendAuthorized(
	ctx: { key: string; _refreshAuth?: () => Promise<string> },
	id: Id,
	args: Fields,
) {
	try {
		return await send(ctx.key, id, args);
	} catch (error) {
		if (
			!(error instanceof ApiError) ||
			error.status !== 401 ||
			!ctx._refreshAuth ||
			routes[id].riskLevel === 'read'
		)
			throw error;
		const fresh = await ctx._refreshAuth();
		return send(fresh, id, args);
	}
}

// Only fixed machine codes can leave the transport. Messages may contain customer data.
// Vendor failures may contain strings or numbers, or omit the code.
function safeCode(value: unknown, credential: string) {
	const code =
		typeof value === 'string' || typeof value === 'number' ? String(value) : '';
	return /^[A-Za-z0-9_.:-]{1,96}$/.test(code) && !code.includes(credential)
		? code
		: '';
}
function errorCode(problem: Fields, credential: string) {
	return safeCode(
		problem.code ?? problem.type ?? problem.errorcode,
		credential,
	);
}
