import { createHash, createHmac } from 'node:crypto';
import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { routes } from './endpoints/routes';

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
	/^(?:api[_-]?key|access[_-]?token|auth[_-]?token|authorization|client[_-]?secret|secret|token|signing[_-]?(?:key|secret)|password|private[_-]?key|authorization_header|headers|webhook_secret|webhook_url|secret_key|api_secret|request_body|response_body|shareId|accessCode|shareToken|auth_secret|api_token|personal_access_token|__proto__|constructor|prototype|webhook_url|secret_key|environment_api_key|.*(?:secret|password|private[_-]?key|access[_-]?token|api[_-]?key|recovery[_-]?codes?|session[_-]?token|refresh[_-]?token|credentials|auth[_-]?headers?)|env|environment_variables|skey|ikey|akey|activation_url|activation_code|bypass_codes?|qr_code|server_key|token_key)$/i;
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
	const {
		key,
		integrationKey,
		apiHost,
	}: { key: string; integrationKey: string; apiHost: string } =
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
			throw new Error('Invalid Duo path');
		delete fields[name];
		return encodeURIComponent(String(value));
	});

	const hostname =
		apiHost
			.toLowerCase()
			.replace(/^https:\/\//, '')
			.split('/')[0] ?? '';
	if (
		!/^api-[a-z0-9]{8}\.duosecurity\.com$/.test(hostname) ||
		/[?#@\\]/.test(apiHost) ||
		!/^[a-zA-Z0-9_-]+$/.test(integrationKey)
	)
		throw new Error('Invalid Duo API connection');

	const url = new URL('https://' + hostname + target);
	const headers = new Headers({ Accept: 'application/json' });
	if (!key || /[^\x21-\x7e]/.test(key))
		throw new AuthMissingError('duo', 'api_key');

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

	const escapePart = (v: string) =>
		encodeURIComponent(v).replace(
			/[!'()*]/g,
			(c) => '%' + c.charCodeAt(0).toString(16).toUpperCase(),
		);
	url.searchParams.sort();
	const canonicalQuery = Array.from(
		url.searchParams,
		([k, v]) => escapePart(k) + '=' + escapePart(v),
	).join('&');
	url.search = canonicalQuery;
	const date = new Date().toUTCString();
	const empty = createHash('sha512').update('').digest('hex');
	const canonical = [
		date,
		method,
		hostname,
		url.pathname,
		canonicalQuery,
		empty,
		empty,
	].join('\n');
	const signature = createHmac('sha512', key).update(canonical).digest('hex');
	headers.set('Date', date);
	headers.set(
		'Authorization',
		'Basic ' + Buffer.from(integrationKey + ':' + signature).toString('base64'),
	);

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
			'Duo connection failed.' +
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
			'Duo ' +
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
