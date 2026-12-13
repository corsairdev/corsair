import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';

// Return documented diagnostics only. Arbitrary vendor text can echo a
// credential, the full URL or private search parameters.
function diagnosis(status: number) {
	const messages: Partial<Record<number, string>> = {
		400: 'Invalid request',
		401: 'Invalid credentials',
		403: 'Access denied',
		404: 'Resource not found',
		429: 'Rate limit or quota exceeded',
	};
	return messages[status] ?? 'Unexpected HTTP response';
}

// JSON.parse accepts arbitrary JSON. Only the operation’s output schema can
// establish the response shape.
async function read(response: Response, image: boolean): Promise<unknown> {
	const reader = response.body?.getReader();
	if (!reader) return;
	const chunks: Uint8Array[] = [];
	let size = 0;
	const limit = response.ok ? 64 * 1024 * 1024 : 16384;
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
	const bytes = Buffer.concat(chunks);
	if (image) {
		if (
			response.headers.get('content-type')?.split(';')[0]?.trim() !==
				'image/png' ||
			bytes.length < 33 ||
			bytes.subarray(0, 8).toString('hex') !== '89504e470d0a1a0a' ||
			bytes.subarray(-8).toString('hex') !== '49454e44ae426082'
		)
			return;
		return { pngBase64: bytes.toString('base64') };
	}
	return JSON.parse(bytes.toString('utf8'));
}
export type RequestFields = Record<
	string,
	string | number | boolean | undefined
>;

export async function send(
	key: string,
	method: 'GET',
	path: string,
	args: RequestFields,
) {
	if (!key?.trim()) throw new AuthMissingError('photoroom', 'api_key');
	const url = new URL('https://image-api.photoroom.com' + path);
	const image = path === '/v2/edit';
	const headers = new Headers({
		Accept: image ? 'image/png' : 'application/json',
	});

	for (const [field, value] of Object.entries(args)) {
		if (value !== undefined) url.searchParams.set(field, String(value));
	}

	let response: Response;
	try {
		headers.set('x-api-key', '' + key);
		response = await fetch(url, {
			method,
			headers,
			redirect: 'manual',
			signal: AbortSignal.timeout(image ? 180000 : 30000),
		});
	} catch {
		throw new Error('Photoroom connection failed or timed out');
	}
	const body = await read(response, response.ok && image).catch(
		() => undefined,
	);
	const failed =
		body !== null &&
		typeof body === 'object' &&
		(('error' in body && Boolean(body.error)) ||
			('success' in body && body.success === false));
	if (response.ok && failed)
		throw new Error('Photoroom API response: ' + diagnosis(response.status));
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
			`Photoroom ${response.status}: ${reason}`,
			{ retryAfter: Number.isFinite(delay) ? Math.max(0, delay) : undefined },
		);
	}
	return body;
}

// Older SDKs may omit the account flag or the key manager entirely.
type KeyScope = {
	tenantId: string;
	hasExplicitAccount?: boolean;
	keys?: {
		get_api_key?: () => Promise<string | null>;
	};
};

export function createKeyBuilder(options: { key?: string }) {
	return async (ctx: KeyScope, source: 'endpoint' | 'webhook') => {
		if (source !== 'endpoint') return '';
		let saved: string | null | undefined;
		try {
			saved = await ctx.keys?.get_api_key?.();
		} catch (error) {
			if (!(error instanceof Error && /no dek found/i.test(error.message)))
				throw error;
		}
		// Older SDKs cannot confirm that an unnamed account wasn't selected.
		const key =
			saved ||
			(ctx.tenantId === 'default' &&
			'hasExplicitAccount' in ctx &&
			ctx.hasExplicitAccount === false
				? options.key
				: undefined);
		if (!key?.trim() || /[\r\n\x00]/.test(key))
			throw new AuthMissingError('photoroom', 'api_key');
		return key;
	};
}
