import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { routes as publicRoutes } from './endpoints/routes';

const routes = {
	...publicRoutes,
	'subscription.create': {
		method: 'POST',
		path: '/api/integrations',
		empty: false,
		riskLevel: 'destructive',
	},
	'subscription.remove': {
		method: 'DELETE',
		path: '/api/integrations',
		empty: false,
		riskLevel: 'destructive',
	},
} as const;
function retryAfter(response: Response) {
	const header = response.headers.get('Retry-After');
	if (!header) return undefined;
	const ms = Number.isFinite(Number(header))
		? Number(header) * 1000
		: Date.parse(header) - Date.now();
	return Number.isFinite(ms) ? Math.max(0, ms) : undefined;
}

async function read(response: Response) {
	if (!response.body) return '';
	const reader = response.body.getReader();
	const parts: Uint8Array[] = [];
	let size = 0;
	try {
		while (true) {
			const chunk = await reader.read();
			if (chunk.done) break;
			size += chunk.value.length;
			if (size > 25 * 1024 * 1024) {
				await reader.cancel();
				throw new Error('Response too large');
			}
			parts.push(chunk.value);
		}
		return Buffer.concat(parts).toString('utf8');
	} finally {
		reader.releaseLock();
	}
}

// Provider responses can include configuration credentials. Strip them even
// in nested objects and undocumented fields before handing data to a caller.
const privateField =
	/^(?:api[_-]?key|access[_-]?token|auth[_-]?token|authorization|client[_-]?secret|secret|token|signing[_-]?(?:key|secret)|password|private[_-]?key|authorization_header|headers|webhook_secret|webhook_url|secret_key|api_secret|request_body|response_body|shareId|accessCode|shareToken|auth_secret|api_token|personal_access_token|__proto__|constructor|prototype|request|auth|http_headers|ping_url|ping_message|telemetry_key|webhook|webhooks|assertions|client_key|key_secret|ping_body|dsn|ingest_url|ingest_key|public_report_key|snippet|destination|latest_invocations|mcp|badges|ping_message|error|ip_allowlist|message|msg|traceback|stacktrace|payload|notify_url|auth_secret|ip|host|client|attributes|note|metadata|notify)$/i;
function scrub(value: unknown): unknown {
	if (Array.isArray(value)) return value.map(scrub);
	if (!value || typeof value !== 'object') return value;
	return Object.fromEntries(
		Object.entries(value)
			.filter(([k]) => !privateField.test(k))
			.map(([k, x]) => [k, scrub(x)]),
	);
}
export async function send(
	key: string,
	id: keyof typeof routes,
	args: Record<string, unknown>,
): Promise<unknown> {
	const route = routes[id];
	const { method, path } = route;
	const fields = { ...args };
	const target = path.replace(/\{(\w+)\}/g, (_, name: string) => {
		const value = fields[name];
		if (
			(typeof value !== 'string' && typeof value !== 'number') ||
			!String(value) ||
			/^(?:\.|\.\.)$|[\\/?#%\u0000-\u001f]/.test(String(value))
		)
			throw new Error('Invalid Cronitor path');
		delete fields[name];
		return encodeURIComponent(String(value));
	});
	const url = new URL('https://monitor.io' + target);
	const headers = new Headers({ Accept: 'application/json' });
	if (!key || key.includes(':') || /[^\x21-\x7e]/.test(key))
		throw new AuthMissingError('cronitor', 'api_key');
	headers.set(
		'Authorization',
		'Basic ' + Buffer.from(key + ':').toString('base64'),
	);
	headers.set('Cronitor-Version', '2025-11-28');
	const body = fields.body;
	fields.body = undefined;
	if (body !== undefined) headers.set('Content-Type', 'application/json');
	for (const [k, value] of Object.entries(fields)) {
		if (value === undefined || value === null) continue;
		for (const item of Array.isArray(value) ? value : [value])
			url.searchParams.append(
				k,
				typeof item === 'object' ? JSON.stringify(item) : String(item),
			);
	}
	let response: Response;
	try {
		response = await fetch(url.toString(), {
			method,
			headers,
			body: body === undefined ? undefined : JSON.stringify(body),
			redirect: 'manual',
			credentials: 'omit',
			signal: AbortSignal.timeout(60000),
		});
	} catch {
		throw new Error(
			'Cronitor connection failed.' +
				(route.riskLevel === 'read'
					? ''
					: ' Check the outcome before retrying.'),
		);
	}
	if (!response.ok) {
		await response.body?.cancel().catch(() => undefined);
		throw new ApiError(
			{ method, url: id },
			{
				status: response.status,
				ok: false,
				statusText: 'Request failed',
				url: id,
				body: undefined,
			},
			'Cronitor ' +
				id +
				' failed (' +
				response.status +
				')' +
				(route.riskLevel === 'read'
					? ''
					: '. Check the outcome before retrying.'),
			{ retryAfter: retryAfter(response) },
		);
	}
	try {
		if (route.empty) return response.status === 204 ? null : undefined;
		const text = await read(response);
		// Only the private registration handler can receive the one-time secret.
		if (id === 'subscription.create') return JSON.parse(text);
		return scrub(JSON.parse(text));
	} catch {
		return undefined;
	}
}
