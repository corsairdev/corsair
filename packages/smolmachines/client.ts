import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { z } from 'zod';

// Return documented diagnostics only. Arbitrary vendor text can echo a
// credential, the full URL or private search parameters.
// Even error responses may be malformed. Only the schema below can establish their shape.
function diagnosis(body: unknown, status: number) {
	const error = z
		.object({
			error: z.object({
				code: z.union([z.number(), z.string()]).optional(),
				type: z.string().optional(),
			}),
		})
		.safeParse(body);
	if (error.success) {
		const { code, type } = error.data.error;
		const label = type ?? code;
		if (
			typeof label === 'string' &&
			[
				'invalid_access_key',
				'missing_access_key',
				'inactive_user',
				'function_access_restricted',
				'usage_limit_reached',
				'rate_limit_reached',
				'validation_error',
				'https_access_restricted',
				'invalid_country_code',
				'invalid_query',
				'invalid_api_function',
				'invalid_date',
				'invalid_currency_codes',
				'invalid_source_currency',
				'invalid_amount',
				'invalid_ip_address',
			].includes(label)
		)
			return label;
	}

	const reasons: Partial<Record<number, string>> = {
		400: 'Invalid request',
		401: 'Invalid credentials',
		403: 'Access denied',
		404: 'Resource not found',
		429: 'Rate limit or quota exceeded',
	};
	return reasons[status] ?? 'Unexpected HTTP response';
}
// The response is untrusted until the operation's output schema validates it.
async function read(response: Response): Promise<unknown> {
	const reader = response.body?.getReader();
	if (!reader) return;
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
	return JSON.parse(Buffer.concat(chunks).toString('utf8'));
}
// Fetch and stream readers can reject with arbitrary values, including non-Errors.
function checkTimeout(error: unknown) {
	if (
		error &&
		typeof error === 'object' &&
		'name' in error &&
		error.name === 'TimeoutError'
	) {
		throw new DOMException('SmolMachines request timed out', 'TimeoutError');
	}
}
type KeyScope = {
	tenantId: string;
	hasExplicitAccount?: boolean;
	keys?: { get_api_key(): Promise<string | null | undefined> };
};

export async function resolveApiKey(ctx: KeyScope, configured?: string) {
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
			? configured
			: undefined);
	if (!key?.trim() || /[\r\n\x00]/.test(key))
		throw new AuthMissingError('smolmachines', 'api_key');
	return key;
}

export type RequestArgs = Record<
	string,
	string | number | boolean | string[] | undefined
>;

export async function send(
	key: string,
	method: 'GET',
	path: string,
	args: RequestArgs,
) {
	if (!key?.trim()) throw new AuthMissingError('smolmachines', 'api_key');
	const resource = path.replace(/[{]([a-zA-Z_]+)[}]/g, (_, field: string) =>
		encodeURIComponent(String(args[field])),
	);
	const url = new URL('https://api.smolmachines.com' + resource);
	const headers = new Headers({ Accept: 'application/json' });

	for (const [field, value] of Object.entries(args)) {
		if (!path.includes('{' + field + '}') && value !== undefined) {
			if (Array.isArray(value)) {
				for (const item of value) url.searchParams.append(field, String(item));
			} else url.searchParams.set(field, String(value));
		}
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
	} catch (error) {
		checkTimeout(error);
		throw new Error('SmolMachines connection failed');
	}
	const body = await read(response).catch((error) => {
		checkTimeout(error);
		return undefined;
	});
	const failed =
		body !== null &&
		typeof body === 'object' &&
		('error' in body || ('success' in body && body.success === false));
	if (response.ok && failed)
		throw new Error(
			'SmolMachines API response: ' + diagnosis(body, response.status),
		);
	if (!response.ok) {
		const retry = response.headers.get('Retry-After');
		const delay = retry
			? /^\d+$/.test(retry)
				? Number(retry) * 1000
				: Date.parse(retry) - Date.now()
			: NaN;
		const reason = diagnosis(body, response.status);
		throw new ApiError(
			{ method, url: path },
			{
				url: path,
				ok: false,
				status: response.status,
				statusText: reason,
				body: { error: reason },
			},
			`SmolMachines ${response.status}: ${reason}`,
			{ retryAfter: Number.isFinite(delay) ? Math.max(0, delay) : undefined },
		);
	}
	return body;
}
