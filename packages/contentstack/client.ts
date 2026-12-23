import { setTimeout as delay } from 'node:timers/promises';
import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { connectionSchema, regions } from './config';
import { cleanContentstackOutput, errorRedactor } from './privacy';

type Method = 'GET' | 'POST' | 'PUT' | 'DELETE';

function retryAfterMs(value: string | null): number | undefined {
	if (!value) return;
	if (/^\d+$/.test(value)) return Number(value) * 1000;
	const at = Date.parse(value);
	if (Number.isFinite(at)) return Math.max(0, at - Date.now());
}

export async function requestContentstack(
	key: string,
	method: Method,
	path: string,
	query: URLSearchParams,
	branch: string | undefined,
	extraHeaders: Record<string, string>,
	body: FormData | Record<string, unknown> | undefined,
	sent: Record<string, unknown>,
) {
	if (!key) throw new AuthMissingError('contentstack', 'api_key');
	const settings = connectionSchema.safeParse(JSON.parse(key));
	if (!settings.success || !settings.data.token)
		throw new AuthMissingError('contentstack', 'api_key');
	const { stackKey, token, region } = settings.data;
	const url = new URL(path, regions[region][0]);
	url.search = query.toString();
	const headers: Record<string, string> = {
		Accept: 'application/json',
		api_key: stackKey,
		authorization: token,
		...extraHeaders,
	};
	if (branch) headers.branch = branch;
	if (!(body instanceof FormData)) headers['Content-Type'] = 'application/json';
	const wireBody =
		body instanceof FormData || body === undefined
			? body
			: JSON.stringify(body);
	const credentials = [stackKey, token];
	let totalWait = 0;
	for (let attempt = 0; ; attempt++) {
		let response: Response;
		try {
			response = await fetch(url, {
				method,
				headers,
				body: wireBody,
				redirect: 'manual',
				signal: AbortSignal.timeout(30_000),
			});
		} catch {
			const wait = 1000 * 2 ** attempt;
			if (method === 'GET' && attempt < 3 && totalWait + wait <= 60_000) {
				totalWait += wait;
				await delay(wait);
				continue;
			}
			throw new Error('Contentstack connection failed.');
		}
		const retryAfter = retryAfterMs(response.headers.get('Retry-After'));
		const wait = retryAfter ?? 1000 * 2 ** attempt;
		if (
			attempt < 3 &&
			totalWait + wait <= 60_000 &&
			(response.status === 429 || (method === 'GET' && response.status >= 500))
		) {
			await response.body?.cancel().catch(() => undefined);
			totalWait += wait;
			await delay(wait);
			continue;
		}

		const raw = await response.text().catch(() => {
			if (response.ok && method === 'GET')
				throw new Error('Unable to read the Contentstack response.');
			return undefined;
		});
		let data: unknown;
		if (raw?.trim()) {
			try {
				data = JSON.parse(raw);
			} catch {
				data = raw;
			}
		}
		if (response.ok) {
			return {
				body: cleanContentstackOutput(data, credentials, stackKey),
				status: response.status,
			};
		}
		const source =
			data !== null && typeof data === 'object' && !Array.isArray(data)
				? (data as Record<string, unknown>)
				: { error_message: data };
		const scrub = errorRedactor(credentials, sent);
		const safe = (value: unknown): unknown => {
			if (typeof value === 'string') return scrub(value).slice(0, 4096);
			if (Array.isArray(value)) return value.slice(0, 20).map(safe);
			if (value && typeof value === 'object')
				return Object.fromEntries(
					Object.entries(value)
						.slice(0, 20)
						.map(([name, item]) => [scrub(name), safe(item)]),
				);
			return value;
		};
		const vendorReason =
			source.error_message ??
			source.message ??
			source.error_description ??
			source.error;
		const vendorCode = source.error_code ?? source.code;
		const errorBody = {
			error_message: safe(vendorReason),
			error_code: safe(vendorCode),
			errors: safe(source.errors),
		};
		const reason =
			typeof errorBody.error_message === 'string'
				? errorBody.error_message
				: '';
		const code =
			errorBody.error_code === undefined
				? ''
				: ` (${String(errorBody.error_code)})`;
		throw new ApiError(
			{ method, url: 'Contentstack CMA' },
			{
				status: response.status,
				statusText: '',
				ok: false,
				url: regions[region][0],
				body: errorBody,
			},
			`Contentstack HTTP ${response.status}${code}${reason ? `: ${reason}` : ''}`,
			{ retryAfter },
		);
	}
}
