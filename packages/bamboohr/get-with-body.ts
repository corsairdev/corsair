import { request as httpRequest } from 'node:http';
import { request as httpsRequest } from 'node:https';
import type { ApiRequestOptions, RateLimitConfig } from 'corsair/http';
import { ApiError } from 'corsair/http';

/**
 * Sends a GET with a JSON body. BambooHR reads the filters of its
 * employee benefits list from there and has no query form of them yet.
 * `fetch` refuses such a request ("Request with GET/HEAD method cannot have
 * body"), so it goes out through Node's own client.
 *
 * It answers and fails as `fetch` does: a `Response`, a `TypeError` with the
 * network's reason as `cause`, the signal's own error after the timeout, and a
 * `TypeError` without a cause for a request that could not be sent at all. A
 * redirect is not followed, so the credential stays on this host.
 */
export function sendGetWithBody(
	url: string | URL,
	init: { headers: Record<string, string>; body: string; timeoutMs: number },
): Promise<Response> {
	const target = new URL(url);
	const open = target.protocol === 'http:' ? httpRequest : httpsRequest;
	const body = Buffer.from(init.body);
	const signal = AbortSignal.timeout(init.timeoutMs);
	return new Promise((resolve, reject) => {
		// `unknown` because anything can be thrown; it is only passed on.
		const fail = (cause: unknown) =>
			reject(
				signal.aborted
					? signal.reason
					: new TypeError('fetch failed', { cause }),
			);
		const outgoing = open(
			target,
			{
				method: 'GET',
				signal,
				headers: {
					'User-Agent': 'node',
					// Node's client does not unpack an answer.
					'Accept-Encoding': 'identity',
					...init.headers,
					'Content-Length': String(body.byteLength),
				},
			},
			(incoming) => {
				const chunks: Buffer[] = [];
				incoming.on('data', (chunk: Buffer) => chunks.push(chunk));
				incoming.on('error', fail);
				incoming.on('end', () => {
					try {
						const status = incoming.statusCode ?? 0;
						const headers = new Headers();
						for (const [name, value] of Object.entries(incoming.headers)) {
							for (const item of [value ?? []].flat())
								headers.append(name, item);
						}
						const empty = status === 204 || status === 205 || status === 304;
						resolve(
							new Response(empty ? null : Buffer.concat(chunks), {
								status,
								statusText: incoming.statusMessage,
								headers,
							}),
						);
					} catch (error) {
						fail(error);
					}
				});
			},
		);
		outgoing.on('error', fail);
		outgoing.end(body);
	});
}

function retryAfterMs(value: string | null): number | undefined {
	if (!value) return undefined;
	const delay = /^\d+$/.test(value)
		? Number(value) * 1000
		: Date.parse(value) - Date.now();
	return Number.isFinite(delay) ? Math.max(0, delay) : undefined;
}

/**
 * Core's `request()` for a GET with a body: the same headers, timeout, 429
 * retries, `binary` answers and `ApiError`. `url` is the finished address.
 */
export async function requestGetWithBody(
	url: string,
	config: { HEADERS: Record<string, string>; TIMEOUT: number },
	options: ApiRequestOptions,
	rateLimit: RateLimitConfig,
	// `unknown` because the answer is validated by the operation's output schema.
): Promise<unknown> {
	for (let attempt = 0; ; attempt++) {
		const response = await sendGetWithBody(url, {
			headers: {
				...config.HEADERS,
				...options.headers,
				'Content-Type': options.mediaType ?? 'application/json',
			},
			body: JSON.stringify(options.body),
			timeoutMs: config.TIMEOUT,
		});
		const retryAfter = retryAfterMs(response.headers.get('retry-after'));
		if (response.status === 429 && attempt < rateLimit.maxRetries) {
			const wait =
				retryAfter ??
				rateLimit.initialRetryDelay * rateLimit.backoffMultiplier ** attempt;
			await new Promise((done) => setTimeout(done, wait));
			continue;
		}
		const contentType = response.headers.get('content-type');
		if (response.ok && options.responseType === 'binary') {
			return {
				bytes: new Uint8Array(await response.arrayBuffer()),
				contentType,
			};
		}
		const text = await response.text();
		// `unknown` because the body is the provider's JSON or text.
		let body: unknown = text || undefined;
		if (text && /^application\/(problem\+)?json/i.test(contentType ?? '')) {
			try {
				body = JSON.parse(text);
			} catch {
				// As in core: JSON that can't be read counts as no body.
				body = undefined;
			}
		}
		if (response.ok) return body;
		throw new ApiError(
			options,
			{
				url,
				ok: false,
				status: response.status,
				statusText: response.statusText,
				body,
			},
			response.statusText || `HTTP ${response.status}`,
			retryAfter === undefined ? undefined : { retryAfter },
		);
	}
}
