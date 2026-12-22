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
				throw new RangeError('Response too large (25 MiB limit)');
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
	/^(?:api_key|private_key|root_password|password|authorization|__proto__|constructor|prototype|ssl_client_key|ssl_key|tls_private_key|tls_client_key|publish_key|access_token|api_token|token|secret|auth_token|ssl_client_cert)$/i;
// Sanitization visits scalars, arrays and objects before the endpoint schema validates the response.
// Match credential markers directly. Searching forward from every URL
// prefix would repeatedly traverse the same log or configuration text.
function hasCredential(value: string) {
	return (
		/(?:transfer|validation|activation|verification|one[- ]time|recovery|login)\s{1,16}(?:code|password|token)\s{0,16}(?:is|:|=)\s{0,16}\S/i.test(
			value,
		) ||
		(/https?:\/\//i.test(value) &&
			(/[?&#](?:token|signature|x-amz-signature|x-goog-signature|sig|code|key|auth|access_token|secret)=/i.test(
				value,
			) ||
				/\/(?:activate|invitation|accept-invite|reset-password|magic-link)\/[^\s/?#]+/i.test(
					value,
				) ||
				/\/(?:auth|login)\/[a-z0-9_-]{24,}/i.test(value) ||
				/https?:\/\/[^/\s:@]+:[^/\s@]+@/i.test(value)))
	);
}
function scrub(value: unknown, depth = 0): unknown {
	if (typeof value === 'string' && hasCredential(value)) return '[redacted]';
	if (depth > 48) throw new Error('Response too deep');
	if (Array.isArray(value)) return value.map((v) => scrub(v, depth + 1));
	if (!value || typeof value !== 'object') return value;
	return Object.fromEntries(
		Object.entries(value)
			.filter(
				([k, v]) =>
					!privateField.test(k) ||
					v === null ||
					typeof v === 'number' ||
					typeof v === 'boolean',
			)
			.map(([k, x]) => [
				k,
				[
					'labels',
					'tags',
					'metadata',
					'properties',
					'attributes',
					'preferences',
					'fileInfo',
					'bucketInfo',
				].includes(k)
					? x
					: scrub(x, depth + 1),
			]),
	);
}
// The transport decodes untrusted data. Only the endpoint parser knows the expected response shape.
export async function send(
	key: string,
	id: keyof typeof routes,
	// Endpoint schemas determine the field types. The shared serializer handles several request shapes.
	args: Record<string, unknown>,
): Promise<unknown> {
	const route = routes[id];
	const { method, path } = route;
	const fields = { ...args };
	const target = path.replace(/\{([\w-]+)\}/g, (_, name: string) => {
		const value = fields[name];
		if (
			(typeof value !== 'string' && typeof value !== 'number') ||
			!String(value) ||
			(!name.endsWith('name') && String(value).includes('/')) ||
			/^(?:\.|\.\.)$|[\\\u0000-\u001f\u007f]/.test(String(value))
		)
			throw new Error('Invalid Fastly path');
		delete fields[name];
		return encodeURIComponent(String(value));
	});
	const url = new URL('https://api.fastly.com' + target);
	const headers = new Headers({ Accept: 'application/json' });
	if (!key || /[^\x21-\x7e]/.test(key))
		throw new AuthMissingError('fastly', 'api_key');
	headers.set('Fastly-Key', '' + key);
	const body = fields.body;
	fields.body = undefined;
	if (body !== undefined)
		headers.set('Content-Type', 'application/x-www-form-urlencoded');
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
			body:
				body === undefined
					? undefined
					: new URLSearchParams(
							Object.entries(body as Record<string, unknown>)
								.filter(([, v]) => v !== undefined)
								.map(([k, v]): [string, string] => [
									k,
									Array.isArray(v)
										? v
												.map((item) =>
													typeof item === 'string' ? item : item.name,
												)
												.join(',')
										: String(v),
								]),
						).toString(),
			redirect: 'manual',
			credentials: 'omit',
			signal: AbortSignal.timeout(60000),
		});
	} catch {
		throw new Error(
			'Fastly connection failed.' +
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
			'Fastly ' +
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
	} catch (error) {
		if (error instanceof RangeError) {
			if (route.riskLevel === 'read') throw error;
			throw new RangeError(
				id + ': ' + error.message + '. Check the outcome before retrying.',
			);
		}
		return undefined;
	}
}
