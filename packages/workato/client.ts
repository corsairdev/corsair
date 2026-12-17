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
		throw new Error('Could not read stored Workato credentials');
	}
}
export type Request = {
	path: string;
	method?: 'POST' | 'DELETE' | 'PATCH' | 'PUT';
	query?: Record<string, unknown>;
	body?: unknown;
	emptyOk?: boolean;
};

export async function send(pair: string, request: Request): Promise<unknown> {
	const [second, key] = pair.split('\n');
	if (!second || !key || !/^[!-~]+$/.test(key))
		throw new AuthMissingError('workato', 'api_key');
	if (
		![
			'https://app.workato.com',
			'https://app.eu.workato.com',
			'https://app.jp.workato.com',
			'https://app.sg.workato.com',
			'https://app.au.workato.com',
			'https://app.il.workato.com',
			'https://app.workatoapp.cn',
			'https://app.kr.workato.com',
			'https://app.uk.workato.com',
			'https://app.trial.workato.com',
		].includes(second)
	)
		throw new AuthMissingError('workato', 'api_key');
	const url = new URL(second + request.path);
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
				Authorization: 'Bearer ' + key,
				...(request.body !== undefined
					? { 'Content-Type': 'application/json' }
					: {}),
			},
			body:
				request.body === undefined ? undefined : JSON.stringify(request.body),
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
				{ url: '/', method },
				{
					url: '/',
					status,
					statusText: reason,
					body: { error: reason },
					ok: false,
				},
				'Workato ' + status + ' ' + reason + caution,
				{ retryAfter: Number.isFinite(ms) ? Math.max(0, ms) : undefined },
			);
		}
		const emptySuccess = request.emptyOk && response.status === 200;
		const reader = response.body?.getReader();
		if (!reader && emptySuccess) return { accepted: true };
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
		if (!size && emptySuccess) return { accepted: true };
		if (!size) throw new Error();
		// Preserve new response fields without exposing nested credentials.
		return JSON.parse(bytes.toString('utf8'), (field, value: unknown) => {
			if (
				typeof value === 'string' &&
				/^https?:\/\//i.test(value) &&
				/[?&](?:token|access_token|api_key|signature|x-amz-signature)=/i.test(
					value,
				)
			)
				return undefined;
			return /^(secret|clientsecret|jwtsecret|oauthclientsecret|signingsecret|webhooksecret|token|authtoken|accesstoken|refreshtoken|idtoken|sessiontoken|password|privatekey|signingkey|apikey|credentials|authorization|headers|authheaders|apikeys|apisecret|secretkey|accesskeysecret|signingprivatekey|samlencryptionprivatekey|webhookurl|invitationurl|authlink|mcpurl)$/i.test(
				field.replace(/[^a-z]/gi, ''),
			)
				? undefined
				: value;
		});
	} catch (error) {
		if (error instanceof ApiError) throw error;
		throw new Error(
			'Workato request failed or response was unreadable (25 MiB limit).' +
				caution,
		);
	}
}
