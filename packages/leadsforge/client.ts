import { setTimeout as delay } from 'node:timers/promises';
import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { asErrorRecord, redactProviderText } from './error-detail';

const BASE_URL = 'https://api.leadsforge.ai/public';

const ERROR_CODES = new Set([
	'bad_request',
	'missing_api_key',
	'invalid_api_key',
	'unauthorized',
	'insufficient_credits',
	'account_frozen',
	'not_found',
	'conflict',
	'idempotency_conflict',
	'gone',
	'rate_limited',
	'internal',
	'bad_gateway',
	'service_unavailable',
]);

export async function tryGetStoredKey(
	getter: () => Promise<string | null | undefined>,
): Promise<string | undefined> {
	try {
		return (await getter()) ?? undefined;
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message)) return;
		throw error;
	}
}

function retryAfterMs(value: string | null): number | undefined {
	if (!value) return undefined;
	if (/^\d+$/.test(value)) return Number(value) * 1000;
	const date = Date.parse(value);
	return Number.isFinite(date) ? Math.max(date - Date.now(), 0) : undefined;
}

function cleanResponse(value: unknown, key: string): unknown {
	if (typeof value === 'string' && value.includes(key)) return undefined;
	if (Array.isArray(value))
		return value.map((item) => cleanResponse(item, key));
	if (typeof value !== 'object' || value === null) return value;
	return Object.fromEntries(
		Object.entries(value)
			.filter(
				([name]) =>
					!/^(?:api_?key|authorization|access_?token|password|secret|idempotency_?key|webhook_?(?:url|attempt))$/i.test(
						name,
					),
			)
			.map(([name, item]) => [name, cleanResponse(item, key)]),
	);
}

type LeadsforgeRequest = {
	method: 'GET' | 'POST';
	route: string;
	path: string;
	query: URLSearchParams;
	idempotencyKey?: string;
	idempotencyRecovery?: string;
	generatedKey?: boolean;
	body?: Record<string, unknown>;
	input: Record<string, unknown>;
};

export async function sendLeadsforge(
	key: string,
	{
		method,
		route,
		path,
		query,
		idempotencyKey,
		idempotencyRecovery: retryJob,
		generatedKey,
		body,
		input,
	}: LeadsforgeRequest,
): Promise<{ status: number; data: unknown; landed?: true }> {
	if (!key) throw new AuthMissingError('leadsforge', 'api_key');
	const url = new URL(BASE_URL + path);
	url.search = query.toString();
	const headers: Record<string, string> = {
		Accept: 'application/json',
		Authorization: key,
	};
	if (body) headers['Content-Type'] = 'application/json';
	if (idempotencyKey) headers['Idempotency-Key'] = idempotencyKey;

	let retryWaitRemaining = 60_000;

	for (let attempt = 0; ; attempt++) {
		let response: Response;
		try {
			response = await fetch(url, {
				method,
				headers,
				body: body ? JSON.stringify(body) : undefined,
				redirect: 'manual',
				signal: AbortSignal.timeout(90_000),
			});
		} catch {
			throw new Error(
				['Leadsforge request ended before a response.', retryJob]
					.filter(Boolean)
					.join(' '),
			);
		}
		const retryAfter = retryAfterMs(response.headers.get('Retry-After'));
		const wait =
			retryAfter ?? 1000 * 2 ** attempt + Math.floor(Math.random() * 250);
		// A rate rejection incurs no charge. Retrying other POST responses could repeat a charge or job.
		const retry =
			response.status === 429 || (method === 'GET' && response.status >= 500);
		if (retry && attempt < 3 && wait <= retryWaitRemaining) {
			await response.body?.cancel().catch(() => undefined);
			retryWaitRemaining -= wait;
			await delay(wait);
			continue;
		}
		const text = await response.text().catch(() => '');
		let data: unknown;
		try {
			data = JSON.parse(text);
		} catch {
			data = undefined;
		}
		if (response.ok) {
			if (data === undefined) {
				// A job Leadsforge accepted has landed: report it instead of an
				// error that invites a second, billed start (Y90).
				if (method !== 'GET')
					return {
						status: response.status,
						data: cleanResponse(text.slice(0, 2000), key) ?? '[REDACTED]',
						landed: true,
					};
				throw new Error(
					['Leadsforge returned invalid JSON.', retryJob]
						.filter(Boolean)
						.join(' '),
				);
			}
			return { status: response.status, data: cleanResponse(data, key) };
		}
		const failure = asErrorRecord(data);
		const redact = redactProviderText(key, input, 'salesforge.ai');
		const message =
			typeof failure.message === 'string' ? redact(failure.message) : undefined;
		const code =
			typeof failure.code === 'string'
				? ERROR_CODES.has(failure.code)
					? failure.code
					: redact(failure.code)
				: undefined;
		const validation = asErrorRecord(failure.data).validations;
		const validations = Array.isArray(validation)
			? validation
					.filter((item): item is string => typeof item === 'string')
					.map(redact)
			: undefined;
		const suffix = [
			message ??
				(response.status === 503
					? 'Service unavailable or timed out.'
					: undefined),
			code ? `(${code})` : undefined,
			validations?.length ? validations.slice(0, 3).join('; ') : undefined,
			retryJob,
		]
			.filter(Boolean)
			.join(' ');
		throw new ApiError(
			{ method, url: route },
			{
				url: BASE_URL + route,
				ok: false,
				status: response.status,
				statusText: '',
				body: {
					message,
					code,
					...(generatedKey && idempotencyKey ? { idempotencyKey } : {}),
					...(validations ? { data: { validations } } : {}),
				},
			},
			`Leadsforge HTTP ${response.status}${suffix ? `: ${suffix}` : ''}`,
			{ retryAfter },
		);
	}
}
