import { request as httpRequest } from 'node:http';
import { request as httpsRequest } from 'node:https';

/**
 * Sends a GET with a JSON body. SHOPLINE documents one for the active
 * store plans, and no query form of it.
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
