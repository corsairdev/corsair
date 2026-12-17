import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { credentials } from './credentials';
import { invalidate, resolveAccess } from './oauth';
export async function storedValue(
	get: () => Promise<string | null | undefined> | undefined,
) {
	try {
		return (await get()) || undefined;
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message))
			return undefined;
		throw new Error('Could not read stored Commercetools credentials');
	}
}
export type Request = {
	path: string;
	method?: 'POST' | 'DELETE' | 'PATCH' | 'PUT';
	query?: Record<
		string,
		string | boolean | number | (string | number | boolean)[] | undefined
	>;
	body?: unknown;
	empty?: number;
};

export async function send(key: string, request: Request): Promise<unknown> {
	const parsed = credentials.safeParse(JSON.parse(key));
	if (!parsed.success) throw new AuthMissingError('commercetools', 'api_key');
	const [, , region, project] = parsed.data;
	const base = 'https://api.' + region + '.commercetools.com/' + project;

	const url = new URL(base + request.path);
	for (const [name, value] of Object.entries(request.query ?? {}))
		if (value !== undefined)
			for (const item of Array.isArray(value) ? value : [value])
				url.searchParams.append(name, String(item));
	const method = request.method ?? 'GET';
	const caution =
		method === 'GET' ? '' : ' Check the account before resubmitting.';
	try {
		const perform = (access: string) =>
			fetch(url.href, {
				method,
				redirect: 'manual',
				credentials: 'omit',
				signal: AbortSignal.timeout(method === 'GET' ? 30000 : 300000),
				headers: {
					Authorization: 'Bearer ' + access,
					...(request.body !== undefined
						? { 'Content-Type': 'application/json' }
						: {}),
				},
				body:
					request.body === undefined ? undefined : JSON.stringify(request.body),
			});
		let response = await perform(await resolveAccess(key));
		if (response.status === 401) {
			void response.body?.cancel().catch(() => {});
			invalidate(key);
			response = await perform(await resolveAccess(key));
		}
		if (!response.ok) {
			if (response.status === 401) invalidate(key);
			void response.body?.cancel().catch(() => {});
			const wait = response.headers.get('retry-after');
			const ms =
				wait === null
					? NaN
					: /^\d+(\.\d+)?$/.test(wait)
						? Number(wait) * 1000
						: Date.parse(wait) - Date.now();
			const status = response.status;
			const reason =
				(
					{
						400: 'Invalid request',
						401: 'Check the API key',
						403: 'Access denied',
						404: 'Resource missing',
						402: 'Insufficient credits',
						422: 'Invalid parameters',
						429: 'Rate limit or quota reached',
					} as Record<number, string>
				)[status] ?? 'Request failed';
			// Never include paths, response text or status text that can echo caller data.
			throw new ApiError(
				{ url: 'https://api.us-central1.gcp.commercetools.com/demo', method },
				{
					url: 'https://api.us-central1.gcp.commercetools.com/demo',
					status,
					statusText: reason,
					body: { error: reason },
					ok: false,
				},
				'Commercetools ' + status + ' ' + reason + caution,
				{ retryAfter: Number.isFinite(ms) ? Math.max(0, ms) : undefined },
			);
		}
		if (request.empty === response.status) {
			const text = await response.text();
			if (
				([201, 204].includes(response.status) && !text) ||
				text.trim() === '{}'
			)
				return { status: response.status };
			throw new Error();
		}
		const reader = response.body?.getReader();
		if (!reader) throw new Error();
		const chunks: Uint8Array[] = [];
		let size = 0;
		for (;;) {
			const { value, done } = await reader.read();
			if (done) break;
			size += value.length;
			if (size > 25 * 1024 * 1024) {
				void reader.cancel().catch(() => {});
				throw new Error();
			}
			chunks.push(value);
		}
		const bytes = Buffer.concat(chunks);
		if (!size) throw new Error();
		return JSON.parse(bytes.toString('utf8'));
	} catch (error) {
		if (error instanceof ApiError) throw error;
		throw new Error(
			'Commercetools request failed or response was unreadable (25 MiB limit).' +
				caution,
		);
	}
}
