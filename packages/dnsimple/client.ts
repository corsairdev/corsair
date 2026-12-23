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
		const status = response.status;
		throw new ApiError(
			{ method, url: id },
			{ status, ok: false, statusText: 'Request failed', url: id, body: {} },
			'DNSimple ' +
				id +
				' failed (' +
				status +
				')' +
				(status >= 500 ? warning : ''),
			{ retryAfter: retryAfter(response) },
		);
	}

	try {
		const text = await response.text();
		// Request and response shapes vary by operation and are checked at runtime.
		const value: unknown = text.trim() ? JSON.parse(text) : null;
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
