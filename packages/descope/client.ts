import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
export async function storedValue(
	get: () => Promise<string | null | undefined> | undefined,
) {
	try {
		return (await get()) || undefined;
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message))
			return undefined;
		throw new Error('Could not read stored Descope credentials');
	}
}
// Endpoint schemas validate the operation-specific query and body before transport.
export type Request = {
	path: string;
	method?: 'POST' | 'DELETE' | 'PATCH' | 'PUT';
	query?: Record<string, unknown>;
	body?: unknown;
	receipt?: number;
	text?: boolean;
	plain?: boolean;
};

// The caller validates untrusted provider data with its own output schema.
export async function send(pair: string, request: Request): Promise<unknown> {
	const [second, key] = pair.split('\n');
	if (!second || !key || !/^[!-~]+$/.test(key))
		throw new AuthMissingError('descope', 'api_key');
	const url = new URL('https://api.descope.com' + request.path);
	for (const [name, value] of Object.entries(request.query ?? {}))
		if (value !== undefined)
			for (const item of Array.isArray(value) ? value : [value])
				url.searchParams.append(name, String(item));
	const method = request.method ?? 'GET';
	const caution =
		method === 'GET' ? '' : ' Check the account before resubmitting.';
	try {
		const response = await fetch(url.href, {
			method,
			redirect: 'manual',
			credentials: 'omit',
			signal: AbortSignal.timeout(method === 'GET' ? 30000 : 300000),
			headers: {
				Authorization: 'Bearer ' + second + ':' + key,
				...(request.body !== undefined
					? {
							'Content-Type': request.plain ? 'text/plain' : 'application/json',
						}
					: {}),
			},
			body:
				request.body === undefined
					? undefined
					: request.plain
						? String(request.body)
						: JSON.stringify(request.body),
		});
		if (!response.ok) {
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
				{ url: 'https://api.descope.com', method },
				{
					url: 'https://api.descope.com',
					status,
					statusText: reason,
					body: { error: reason },
					ok: false,
				},
				'Descope ' + status + ' ' + reason + caution,
				{ retryAfter: Number.isFinite(ms) ? Math.max(0, ms) : undefined },
			);
		}
		const reader = response.body?.getReader();
		const empty = request.receipt === response.status;
		if (empty && !reader) return { httpStatus: response.status };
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
		if (empty && (!size || /^\s*\{\s*\}\s*$/.test(bytes.toString('utf8'))))
			return { httpStatus: response.status };
		if (request.receipt || !size) throw new Error();
		if (request.text) {
			const text = bytes.toString('utf8');
			if (!text.trim() || /^[\s]*[<{[]/.test(text)) throw new Error();
			return { text };
		}
		// Audit connector configuration can include receiver credentials and custom headers.
		const auditConnector = request.path.startsWith(
			'/v1/mgmt/company/audit/connector',
		);
		return JSON.parse(bytes.toString('utf8'), (field, value: unknown) =>
			(auditConnector &&
				/^(configuration|headers|authorization)$/i.test(field)) ||
			/^(cleartext|seed|secret|clientsecret|signingsecret|webhooksecret|token|accesstoken|refreshtoken|idtoken|sessiontoken|password|hashedpassword|privatekey|signingkey|apikey|credentials|recoverycodes|accesskeyvalue|pemfile|trustedproxysecret|testuserfixedauthtoken|apitoken)$/i.test(
				field.replace(/[^a-z0-9]/gi, ''),
			)
				? undefined
				: value,
		);
	} catch (error) {
		if (error instanceof ApiError) throw error;
		throw new Error(
			'Descope request failed or response was unreadable (25 MiB limit).' +
				caution,
		);
	}
}
