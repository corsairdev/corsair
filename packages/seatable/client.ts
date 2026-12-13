import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { z } from 'zod';

// Do not surface error bodies or headers that may echo credentials or personal data.
function diagnosis(status: number) {
	return (
		(
			{
				400: 'Invalid request',
				401: 'Invalid credentials',
				403: 'Access denied',
				404: 'Resource not found',
				429: 'Rate limit or quota exceeded',
			} as Record<number, string>
		)[status] ?? 'Unexpected HTTP response'
	);
}
async function read(response: Response): Promise<unknown> {
	const reader = response.body?.getReader();
	if (!reader) return;
	const chunks: Uint8Array[] = [];
	let size = 0;
	const limit = 25 * 1024 * 1024;
	for (;;) {
		const { done, value } = await reader.read();
		if (done) break;
		size += value.length;
		if (size > limit) {
			await reader.cancel();
			return;
		}
		chunks.push(value);
	}
	return JSON.parse(Buffer.concat(chunks).toString('utf8'));
}
async function request(
	key: string,
	method: 'GET',
	path: string,
	args: Record<string, unknown>,
) {
	if (!key?.trim()) throw new AuthMissingError('seatable', 'api_key');
	const resource = path.replace(/[{]([a-zA-Z_]+)[}]/g, (_, field: string) =>
		encodeURIComponent(String(args[field])),
	);
	const url = new URL('https://cloud.seatable.io' + resource);
	const headers = new Headers({ Accept: 'application/json' });

	for (const [field, value] of Object.entries(args)) {
		if (!path.includes('{' + field + '}') && value !== undefined)
			url.searchParams.set(field, String(value));
	}

	headers.set('Authorization', 'Bearer ' + key);
	let response: Response;
	try {
		response = await fetch(url, {
			method,
			headers,
			redirect: 'manual',
			signal: AbortSignal.timeout(30000),
		});
	} catch {
		throw new Error('SeaTable connection failed or timed out');
	}
	const body = response.ok
		? await read(response).catch(() => undefined)
		: undefined;
	if (!response.ok) await response.body?.cancel().catch(() => undefined);
	const failed =
		body !== null &&
		typeof body === 'object' &&
		('error' in body || ('success' in body && body.success === false));
	if (
		response.ok &&
		failed &&
		!(path.endsWith('/{row_id}/') && body && '_id' in body)
	)
		throw new Error('SeaTable API response: ' + diagnosis(response.status));
	if (!response.ok) {
		const retry = response.headers.get('Retry-After');
		const delay = retry
			? /^\d+$/.test(retry)
				? Number(retry) * 1000
				: Date.parse(retry) - Date.now()
			: NaN;
		const reason = diagnosis(response.status);
		throw new ApiError(
			{ method, url: path },
			{
				url: path,
				ok: false,
				status: response.status,
				statusText: reason,
				body: { error: reason },
			},
			`SeaTable ${response.status}: ${reason}`,
			{ retryAfter: Number.isFinite(delay) ? Math.max(0, delay) : undefined },
		);
	}
	return body;
}

export async function storedValue(
	get: () => Promise<string | null | undefined> | undefined,
): Promise<string | undefined> {
	try {
		return (await get()) || undefined;
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message))
			return undefined;
		throw error;
	}
}

const exchangePath = '/api/v2.1/dtable/app-access-token/';
const grant = z.object({
	dtable_uuid: z.uuid(),
	access_token: z.string().regex(/^[!-~]+$/),
});
// The API token never leaves SeaTable Cloud. The exchange response also
// includes a server URL, which is deliberately ignored.
export async function send(
	key: string,
	method: 'GET',
	path: string,
	args: Record<string, unknown>,
) {
	const base = await request(key, 'GET', exchangePath, {});
	if (path === exchangePath) return base;
	const parsed = grant.safeParse(base);
	if (!parsed.success)
		throw new Error('Invalid SeaTable token exchange response');
	const { access_token, dtable_uuid } = parsed.data;
	return request(access_token, method, path, {
		...args,
		base_uuid: dtable_uuid,
	});
}
