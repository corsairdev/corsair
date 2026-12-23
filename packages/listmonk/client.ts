import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { z } from 'zod';

// Return documented diagnostics only. Arbitrary vendor text can echo a
// credential, the full URL or private search parameters.
function diagnosis(status: number) {
	const reasons: Partial<Record<number, string>> = {
		400: 'Invalid request',
		401: 'Invalid credentials',
		403: 'Access denied',
		404: 'Resource not found',
		422: 'Invalid request',
		429: 'Rate limit or quota exceeded',
	};
	return reasons[status] ?? 'Unexpected HTTP response';
}
// Only the endpoint schema can establish the shape of untrusted vendor JSON.
async function read(response: Response): Promise<unknown> {
	const reader = response.body?.getReader();
	if (!reader) return response.ok ? undefined : '';
	const chunks: Uint8Array[] = [];
	let size = 0;
	const limit = response.ok ? 25 * 1024 * 1024 : 16384;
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
	const text = Buffer.concat(chunks).toString('utf8');
	if (!response.ok) return text;
	try {
		return JSON.parse(text);
	} catch {
		return undefined;
	}
}

type KeyScope = {
	tenantId: string;
	hasExplicitAccount?: boolean;
	keys?: {
		get_base_url?(): Promise<string | null | undefined>;
		get_api_key(): Promise<string | null | undefined>;
		get_api_secret?(): Promise<string | null | undefined>;
	};
};
async function stored(
	read: () => Promise<string | null | undefined> | undefined,
) {
	try {
		return await read();
	} catch (error) {
		if (!(error instanceof Error && /no dek found/i.test(error.message)))
			throw error;
		return undefined;
	}
}
export async function resolveApiKey(
	ctx: KeyScope,
	configured?: string,
	configuredSecret?: string,
	configuredUrl?: string,
) {
	const [base, saved, secret] = await Promise.all([
		stored(() => ctx.keys?.get_base_url?.()),
		stored(() => ctx.keys?.get_api_key()),
		stored(() => ctx.keys?.get_api_secret?.()),
	]);
	const fallback =
		ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
	const user = saved ?? (fallback ? configured : undefined);
	const password = secret ?? (fallback ? configuredSecret : undefined);
	if (
		!user?.trim() ||
		!password?.trim() ||
		/[:\r\n\x00]/.test(user) ||
		/[\r\n\x00]/.test(password)
	)
		throw new AuthMissingError('listmonk', 'api_key');
	const baseUrl = installation(base ?? (fallback ? configuredUrl : undefined));
	// Never forward configured credentials to a different stored installation.
	if (
		fallback &&
		base &&
		configuredUrl &&
		(saved == null || secret == null) &&
		baseUrl !== installation(configuredUrl)
	) {
		throw new AuthMissingError('listmonk', 'api_key');
	}
	return JSON.stringify({
		baseUrl,
		auth: Buffer.from(user + ':' + password).toString('base64'),
	});
}
export async function send(
	key: string,
	method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE',
	path: string,
	// Each operation validates its own fields. This shared transport accepts
	// path segments, query values and JSON bodies with different shapes.
	args: Record<string, unknown>,
	emptyStatus?: number,
) {
	if (!key?.trim() || /[\r\n\x00]/.test(key))
		throw new AuthMissingError('listmonk', 'api_key');
	const resource = path.replace(/[{]([a-zA-Z_0-9]+)[}]/g, (_, field: string) =>
		encodeURIComponent(String(args[field])),
	);
	const credentials = z
		.object({ baseUrl: z.string(), auth: z.string().min(1) })
		.parse(JSON.parse(key));
	const url = new URL(installation(credentials.baseUrl) + resource);
	const headers = new Headers({ Accept: 'application/json' });
	headers.set('Authorization', 'Basic ' + credentials.auth);
	for (const [field, value] of Object.entries(args)) {
		if (
			value === undefined ||
			field === 'body' ||
			path.includes('{' + field + '}')
		)
			continue;

		if (Array.isArray(value)) {
			for (const item of value)
				url.searchParams.append(
					path === '/api/campaigns' && field === 'tags' ? 'tag' : field,
					String(item),
				);
		} else url.searchParams.set(field, String(value));
	}
	const payload = args.body;
	if (payload !== undefined) headers.set('Content-Type', 'application/json');
	let remainingWait = 30000;
	for (let attempt = 0; ; attempt++) {
		let response: Response;
		try {
			response = await fetch(url, {
				method,
				headers,
				redirect: 'manual',
				signal: AbortSignal.timeout(30000),
				body: JSON.stringify(payload),
			});
		} catch {
			throw new Error('Listmonk connection failed or timed out');
		}
		const body = await read(response).catch(() => {
			// A broken error stream must not mask an HTTP status such as 401 or 429.
			if (response.ok)
				throw new Error('Listmonk connection failed or timed out');
			return undefined;
		});
		if (response.ok) {
			if (emptyStatus !== undefined) {
				if (response.status !== emptyStatus)
					throw new Error('Unexpected Listmonk response status');
				return { status: emptyStatus };
			}
			return body;
		}
		const retry = response.headers.get('Retry-After');
		const delay = retry
			? /^\d+$/.test(retry)
				? Number(retry) * 1000
				: Date.parse(retry) - Date.now()
			: NaN;
		const retryAfter = Number.isFinite(delay) ? Math.max(0, delay) : undefined;
		const wait = retryAfter ?? 1000 * 2 ** attempt;
		// Only inspect complete, bounded error bodies. Never retry an exhausted quota.
		if (
			response.status === 429 &&
			attempt < 3 &&
			wait <= remainingWait &&
			typeof body === 'string' &&
			!/daily|monthly|per[ _-]?(?:day|month)|(?:day|month)[ _-]?(?:limit|quota)|quota|insufficient[ _-]?credits/i.test(
				body,
			)
		) {
			remainingWait -= wait;
			await new Promise((resolve) => setTimeout(resolve, wait));
			continue;
		}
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
			`Listmonk ${response.status}: ${reason}`,
			{ retryAfter },
		);
	}
}
function installation(value?: string | null) {
	if (!value?.trim()) throw new AuthMissingError('listmonk', 'base_url');
	const url = URL.parse(value);
	if (
		!url ||
		url.protocol !== 'https:' ||
		url.username ||
		url.password ||
		url.search ||
		url.hash ||
		value.includes('?') ||
		value.includes('#')
	)
		throw new Error(
			'Use an HTTPS installation URL without credentials, query or fragment',
		);
	return url.href.replace(/\/+$/, '');
}
