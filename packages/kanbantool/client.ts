import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';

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
async function readText(response: Response, limit: number) {
	const reader = response.body?.getReader();
	if (!reader) return '';
	const chunks: Uint8Array[] = [];
	let size = 0;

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
	return Buffer.concat(chunks).toString('utf8');
}
export async function send(
	credentials: string,
	method: 'GET' | 'POST',
	path: string,
	args: Record<string, unknown>,
) {
	const { key, subdomain } = JSON.parse(credentials) as {
		key: string;
		subdomain: string;
	};
	if (
		!key?.trim() ||
		!/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(subdomain)
	)
		throw new AuthMissingError('kanbantool', 'api_key');
	const resource = path.replace(/[{]([a-zA-Z_]+)[}]/g, (_, field: string) =>
		encodeURIComponent(String(args[field])),
	);
	const url = new URL('https://' + subdomain + '.kanbantool.com' + resource);
	const headers = new Headers({ Accept: 'application/json' });
	if (method === 'GET') {
		for (const [field, value] of Object.entries(args)) {
			if (!path.includes('{' + field + '}') && value !== undefined)
				url.searchParams.set(field, String(value));
		}
	} else headers.set('Content-Type', 'application/json');
	headers.set('Authorization', 'Bearer ' + key);
	let response: Response;
	try {
		response = await fetch(url, {
			method,
			headers,
			redirect: 'manual',
			signal: AbortSignal.timeout(30000),
			body:
				method === 'POST'
					? JSON.stringify(
							path.includes('{taskId}') ? { content: args.content } : args,
						)
					: undefined,
		});
	} catch {
		throw new Error('KanbanTool connection failed or timed out');
	}
	const raw =
		response.ok || response.status === 429
			? await readText(response, response.ok ? 25 * 1024 * 1024 : 16384).catch(
					() => undefined,
				)
			: undefined;
	if (!response.ok && response.status !== 429)
		await response.body?.cancel().catch(() => undefined);
	let body: unknown;
	if (response.ok && raw) {
		try {
			body = JSON.parse(raw);
		} catch {
			throw new Error('Invalid Kanban Tool response');
		}
	}
	const failed =
		body !== null &&
		typeof body === 'object' &&
		('error' in body || ('success' in body && body.success === false));
	if (response.ok && failed)
		throw new Error('KanbanTool API response: ' + diagnosis(response.status));
	if (!response.ok) {
		const retry = response.headers.get('Retry-After');
		const delay = retry
			? /^\d+$/.test(retry)
				? Number(retry) * 1000
				: Date.parse(retry) - Date.now()
			: NaN;
		// Only retry confirmed rate limits. Do not expose the vendor message.
		const transient =
			response.status === 429 &&
			raw !== undefined &&
			!/daily|monthly|per[ _-]?(day|month)|quota|exhausted/i.test(raw);
		const reason = transient
			? 'Temporary rate limit'
			: diagnosis(response.status);
		throw new ApiError(
			{ method, url: path },
			{
				url: path,
				ok: false,
				status: response.status,
				statusText: reason,
				body: { error: reason },
			},
			`KanbanTool ${response.status}: ${reason}`,
			{ retryAfter: Number.isFinite(delay) ? Math.max(0, delay) : undefined },
		);
	}
	return body;
}
