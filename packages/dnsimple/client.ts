import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { routes } from './endpoints/routes';

type Id = keyof typeof routes;
// Endpoint-specific fields include typed bodies, path and query parameters.
type Fields = Record<string, unknown>;
function retryAfter(r: Response) {
	const h = r.headers.get('retry-after');
	if (!h) {
		const epoch = Number(r.headers.get('x-ratelimit-reset'));
		return Number.isFinite(epoch) && epoch > 0
			? Math.max(0, epoch * 1000 - Date.now())
			: undefined;
	}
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
		throw new AuthMissingError('dnsimple', 'api_key');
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
				? // The object check above allows looking up vendor-specific error fields.
					(failureBody as Fields)
				: {};
		const fields =
			problem.errors &&
			typeof problem.errors === 'object' &&
			!Array.isArray(problem.errors)
				? Object.keys(problem.errors)
						.map((name) => safeCode(name, key))
						.filter(Boolean)
				: [];
		const code = [
			errorCode(problem, key),
			...fields,
			response.status === 402
				? 'Subscription required or payment refused'
				: response.status === 412
					? 'Feature unavailable on this plan'
					: '',
		]
			.filter(Boolean)
			.join(' ');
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
						const url = new URL(row.url);
						if (url.password) {
							url.password = '***';
							row.url = url.href;
						}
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
