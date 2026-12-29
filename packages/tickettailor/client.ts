import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';

export type Method = 'GET' | 'POST' | 'DELETE';

function retryAfter(response: Response) {
	const value = response.headers.get('Retry-After');
	if (!value) return undefined;
	const ms = Number.isFinite(Number(value))
		? Number(value) * 1000
		: Date.parse(value) - Date.now();
	return Number.isFinite(ms) ? Math.max(0, ms) : undefined;
}

// Ticket Tailor uses form names such as ticket_type_id[tt_1] and
// override_lines[tt_1][price]. Keep repeated fields and zero quantities.
function append(form: URLSearchParams, name: string, value: unknown): void {
	if (value === undefined) return;
	if (Array.isArray(value)) {
		for (const item of value) append(form, name + '[]', item);
	} else if (value !== null && typeof value === 'object') {
		for (const [key, part] of Object.entries(value))
			append(form, name + '[' + key + ']', part);
	} else {
		form.append(name, String(value));
	}
}

// The transport decodes untrusted data. Only the endpoint parser knows the expected response shape.
async function decode(response: Response): Promise<unknown> {
	if (!response.body) return;
	const reader = response.body.getReader();
	const parts: Uint8Array[] = [];
	let size = 0;
	try {
		while (true) {
			const { value, done } = await reader.read();
			if (done) break;
			size += value.length;
			if (size > 25 * 1024 * 1024) {
				await reader.cancel();
				throw new Error('Response too large');
			}
			parts.push(value);
		}
		// Protected events, bundles and ticket types can have access codes.
		// Drop these fields at every depth, including undocumented expansions.
		return JSON.parse(
			Buffer.concat(parts).toString('utf8'),
			// Sanitization visits scalars, arrays and objects before the endpoint schema validates the response.
			(field, value: unknown) =>
				/^(?:access_code|api_key|secret|webhook_secret|authorization|__proto__|prototype|constructor)$/i.test(
					field,
				)
					? undefined
					: value,
		);
	} finally {
		reader.releaseLock();
	}
}

export async function send(
	key: string,
	id: string,
	method: Method,
	template: string,
	// Endpoint schemas determine the field types. The shared serializer handles several request shapes.
	args: Record<string, unknown>,
): Promise<unknown> {
	const publicPing = id === 'account.ping';
	if (!publicPing && (!key || /[^\x21-\x7e]|:/.test(key)))
		throw new AuthMissingError('tickettailor', 'api_key');
	const { body, ...params } = args;
	const path = template.replace(/\{(\w+)\}/g, (_, field: string) => {
		const value = params[field];
		if (typeof value !== 'string' || !/^[a-zA-Z0-9_-]+$/.test(value))
			throw new Error('Invalid Ticket Tailor resource ID');
		delete params[field];
		return encodeURIComponent(value);
	});
	const url = new URL('https://api.tickettailor.com' + path);
	for (const [name, value] of Object.entries(params))
		append(url.searchParams, name, value);

	const headers = new Headers({ Accept: 'application/json' });
	if (!publicPing)
		headers.set(
			'Authorization',
			'Basic ' + Buffer.from(key + ':').toString('base64'),
		);
	let form: URLSearchParams | undefined;
	if (body && typeof body === 'object') {
		form = new URLSearchParams();
		for (const [name, value] of Object.entries(body)) append(form, name, value);
		headers.set('Content-Type', 'application/x-www-form-urlencoded');
	}

	let response: Response;
	try {
		response = await fetch(url.toString(), {
			method,
			headers,
			body: form?.toString(),
			redirect: 'manual',
			credentials: 'omit',
			signal: AbortSignal.timeout(60000),
		});
	} catch {
		throw new Error(
			'Ticket Tailor connection failed or timed out.' +
				(method === 'GET' ? '' : ' Check the outcome before retrying.'),
		);
	}
	if (!response.ok) {
		// API key introspection has no resource or role requirements. For
		// that endpoint only, allowlist the exact error returned for a bad key
		// so Hub can distinguish it from a scoped key or an intermediary 403.
		let refusal: { message: string } | undefined;
		if (id === 'account.getApiKey' && response.status === 403) {
			const error = await decode(response).catch(() => undefined);
			const message = 'You do not have permission to perform the request.';
			if (
				error &&
				typeof error === 'object' &&
				'error_code' in error &&
				error.error_code === 'FORBIDDEN' &&
				'message' in error &&
				error.message === message
			) {
				refusal = { message };
			}
		} else {
			await response.body?.cancel().catch(() => undefined);
		}
		// Do not expose query values, customer details or validation echoes.
		throw new ApiError(
			{ url: id, method },
			{
				url: id,
				status: response.status,
				statusText: 'Request failed',
				body: refusal,
				ok: false,
			},
			'Ticket Tailor ' + id + ' failed (' + response.status + ')',
			{ retryAfter: retryAfter(response) },
		);
	}
	return decode(response).catch(() => undefined);
}
