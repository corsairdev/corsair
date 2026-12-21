import { ApiError } from 'corsair/http';
import { UnbounceDeletionReceiptError } from './endpoints/deletion-receipt';

export type Request = {
	method: 'GET' | 'POST' | 'DELETE';
	path: string;
	query?: Record<string, string | number | boolean | undefined>;
	collection?: string;
	body?: object;
	allowEmpty?: boolean;
	ownerOnly?: boolean;
};

function retryAfter(response: Response) {
	const value = response.headers.get('retry-after');
	if (!value) return undefined;
	const delay = /^\d+$/.test(value)
		? Number(value) * 1000
		: Date.parse(value) - Date.now();
	return Number.isFinite(delay) ? Math.max(0, delay) : undefined;
}
// Unbounce defines form_data as a customer-owned field map. Apply metadata
// exclusions elsewhere, including extra_data, even when a lead contains both.
function stripPrivateMetadata(value: unknown): void {
	// JSON values are untrusted until the per-operation output schema runs.
	if (!value || typeof value !== 'object') return;
	for (const [field, child] of Object.entries(value)) {
		if (
			field === 'form_data' &&
			Object.hasOwn(value, 'id') &&
			Object.hasOwn(value, 'page_id')
		)
			continue;
		if (
			/^(authorization|cookies?|api_?key|access_token|refresh_token|password|client_secret|request_headers|webhook_url)$/i.test(
				field,
			)
		)
			Reflect.deleteProperty(value, field);
		else stripPrivateMetadata(child);
	}
}

// The transport decodes untrusted data. Only the endpoint parser knows the expected response shape.
async function exchange(
	key: string,
	{ method, path, query, body, ownerOnly, allowEmpty, collection }: Request,
): Promise<unknown> {
	const basic = key.startsWith('Basic ');
	if (ownerOnly && basic)
		throw new Error('Unbounce requires account owner OAuth for lead deletion.');
	const url = new URL('https://api.unbounce.com/' + path);
	for (const [field, v] of Object.entries(query ?? {}))
		if (v !== undefined) url.searchParams.set(field, String(v));
	const headers: Record<string, string> = {
		Accept: 'application/vnd.unbounce.api.v0.4+json',
	};

	if (!basic && !/^[!-~]+$/.test(key))
		throw new Error('Invalid Unbounce credentials.');
	headers.Authorization = basic ? key : 'Bearer ' + key;
	if (body) headers['Content-Type'] = 'application/json';
	let response: Response;
	try {
		response = await fetch(url, {
			method,
			headers,
			body: body ? JSON.stringify(body) : undefined,
			redirect: 'manual',
			credentials: 'omit',
			signal: AbortSignal.timeout(30000),
		});
	} catch {
		if (ownerOnly && method === 'POST')
			throw new UnbounceDeletionReceiptError();
		throw new Error(
			'Unbounce request failed. Check the current state before retrying.',
		);
	}
	if (!response.ok) {
		await response.body?.cancel().catch(() => {});
		throw new ApiError(
			{ method, url: '/' },
			{
				status: response.status,
				url: '/',
				statusText: 'Request failed',
				ok: false,
				body: undefined,
			},
			'Unbounce HTTP ' + response.status,
			{ retryAfter: retryAfter(response) },
		);
	}
	try {
		const content = await response.text();
		if (allowEmpty && content.length === 0) return null;
		const sensitive = basic
			? [
					key.slice(6),
					Buffer.from(key.slice(6), 'base64').toString().slice(0, -1),
				]
			: [key];
		// Filter credential echoes even in custom lead data. Parsed JSON has no
		// guaranteed shape before validation by the operation's output schema.
		const parsed: unknown = JSON.parse(content, (_field, value: unknown) => {
			if (
				typeof value === 'string' &&
				sensitive.some(
					(s) => s && (value === s || (s.length >= 8 && value.includes(s))),
				)
			)
				return undefined;
			return value;
		});
		if (
			!parsed ||
			typeof parsed !== 'object' ||
			(collection && !query?.count && !Object.hasOwn(parsed, collection))
		)
			throw new Error();
		stripPrivateMetadata(parsed);
		return parsed;
	} catch {
		if (ownerOnly && method === 'POST')
			throw new UnbounceDeletionReceiptError();
		throw new Error(
			'Unexpected Unbounce response. Check the current state before retrying.',
		);
	}
}

// Unbounce documents both 401 and 403 for expired tokens. Handle them here
// with the same one-read limit. Writes are never replayed.
// The transport decodes untrusted data. Only the endpoint parser knows the expected response shape.
export async function send(
	key: string,
	request: Request,
	refresh?: () => Promise<string>,
): Promise<unknown> {
	try {
		return await exchange(key, request);
	} catch (error) {
		if (
			refresh &&
			request.method === 'GET' &&
			error instanceof ApiError &&
			(error.status === 401 || error.status === 403)
		) {
			return exchange(await refresh(), request);
		}
		throw error;
	}
}
