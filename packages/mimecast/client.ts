import { createHash } from 'node:crypto';
import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { z } from 'zod';
import { routes } from './endpoints/routes';

const cache = new Map<string, { token: string; expires: number }>();
async function acquire(body: Record<string, string>) {
	const id = createHash('sha256').update(JSON.stringify(body)).digest('hex');
	const entry = cache.get(id);
	if (entry && entry.expires > Date.now()) return entry.token;
	const response = await fetch(
		'https://api.services.mimecast.com/oauth/token',
		{
			method: 'POST',
			body: new URLSearchParams(body),
			headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
			redirect: 'manual',
			signal: AbortSignal.timeout(20000),
		},
	).catch(() => {
		throw new Error('Mimecast authorization failed');
	});
	if (!response.ok)
		throw new ApiError(
			{ method: 'POST', url: 'oauth' },
			{
				status: response.status,
				ok: false,
				statusText: 'Authorization failed',
				url: 'oauth',
				body: undefined,
			},
			'Mimecast authorization failed',
			{ retryAfter: retryAfter(response) },
		);
	const data = z
		.object({
			access_token: z.string(),
			expires_in: z.coerce.number().optional().default(0),
		})
		.safeParse(await response.json().catch(() => null)).data;
	if (
		typeof data?.access_token !== 'string' ||
		!/^[!-~]+$/.test(data.access_token)
	)
		throw new Error('Invalid Mimecast token response');
	const token: string = data.access_token;
	if (cache.size >= 100) cache.clear();
	if (data.expires_in > 60)
		cache.set(id, {
			token,
			expires: Date.now() + (data.expires_in - 60) * 1000,
		});
	return token;
}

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

// Responses can include credentials. Strip them even
// in nested objects and undocumented fields before handing data to a caller.
const privateField =
	/^(?:api[_-]?key|access[_-]?token|auth[_-]?token|authorization|client[_-]?secret|secret|token|signing[_-]?(?:key|secret)|password|private[_-]?key|authorization_header|headers|webhook_secret|webhook_url|secret_key|api_secret|request_body|response_body|shareId|accessCode|shareToken|auth_secret|api_token|personal_access_token|__proto__|constructor|prototype|webhook_url|secret_key|environment_api_key|.*(?:secret|password|private[_-]?key|access[_-]?token|api[_-]?key|recovery[_-]?codes?|session[_-]?token|refresh[_-]?token|credentials|auth[_-]?headers?)|env|environment_variables|server_key|token_key)$/i;
// Sanitization visits scalars, arrays and objects before the endpoint schema validates the response.
function scrub(value: unknown): unknown {
	if (Array.isArray(value)) return value.map(scrub);
	if (!value || typeof value !== 'object') return value;
	return Object.fromEntries(
		Object.entries(value)
			.filter(([k]) => !privateField.test(k))
			.map(([k, x]) => [k, scrub(x)]),
	);
}
// The transport decodes untrusted data. Only the endpoint parser knows the expected response shape.
export async function send(
	encoded: string,
	id: keyof typeof routes,
	// Endpoint schemas determine the field types. The shared serializer handles several request shapes.
	args: Record<string, unknown>,
): Promise<unknown> {
	const { key, clientId }: { key: string; clientId: string } =
		JSON.parse(encoded);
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
			throw new Error('Invalid Mimecast path');
		delete fields[name];
		return encodeURIComponent(String(value));
	});

	const url = new URL('https://api.services.mimecast.com' + target);
	const headers = new Headers({ Accept: 'application/json' });
	if (!key || /[^\x21-\x7e]/.test(key))
		throw new AuthMissingError('mimecast', 'api_key');
	const token = await acquire({
		client_id: clientId,
		client_secret: key,
		grant_type: 'client_credentials',
	});
	headers.set('Authorization', 'Bearer ' + token);
	headers.set('Content-Type', 'application/json');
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
			signal: AbortSignal.timeout(180000),
		});
	} catch {
		throw new Error(
			'Mimecast connection failed.' +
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
			'Mimecast ' +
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
		const text = await read(response);
		return scrub(JSON.parse(text));
	} catch {
		return undefined;
	}
}
