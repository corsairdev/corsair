import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';

export const CENSUSDATA_API_BASE = 'https://censusdata.xyz';

export async function tryGetStoredKey(
	getter: () => Promise<string | null | undefined> | undefined,
): Promise<string | undefined> {
	try {
		return (await getter()) ?? undefined;
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message))
			return undefined;
		throw error;
	}
}

export type CensusDataRequest = {
	method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
	path: string;
	query: Record<string, unknown>;
	body?: unknown;
	timeoutMs?: number;
};

function retryDelay(value: string | null) {
	if (!value) return undefined;
	const delay = /^\d+$/.test(value)
		? Number(value) * 1000
		: Date.parse(value) - Date.now();
	return Number.isFinite(delay) ? Math.max(delay, 0) : undefined;
}

function sanitize(value: unknown, key: string | undefined, depth = 0): unknown {
	if (depth > 64) return undefined;
	if (typeof value === 'string' && key)
		return value.replaceAll(key, '[REDACTED]');
	if (Array.isArray(value))
		return value.map((item) => sanitize(item, key, depth + 1));
	if (!value || typeof value !== 'object') return value;
	const secret =
		/^(?:authorization|api[-_]?key|token|(?:access|refresh)[-_]?token|secret|password|error[-_]?details)$/i;
	return Object.fromEntries(
		Object.entries(value)
			.filter(([name]) => !secret.test(name))
			.map(([name, item]) => [name, sanitize(item, key, depth + 1)]),
	);
}

export async function makeCensusDataRequest(
	key: string,
	request: CensusDataRequest,
): Promise<unknown> {
	const authenticated = request.path === '/query';
	if (authenticated && !key)
		throw new AuthMissingError('censusdata', 'api_key');
	const url = new URL(request.path, CENSUSDATA_API_BASE);
	for (const [field, value] of Object.entries(request.query)) {
		if (value !== undefined) url.searchParams.set(field, String(value));
	}
	const body =
		request.body === undefined ? undefined : JSON.stringify(request.body);
	const markdown = request.path === '/skill';
	let response: Response;
	try {
		response = await fetch(url, {
			method: request.method,
			headers: {
				Accept: markdown ? 'text/plain, text/markdown' : 'application/json',
				...(authenticated ? { 'X-API-Key': key } : {}),
				...(body === undefined ? {} : { 'Content-Type': 'application/json' }),
			},
			body,
			redirect: 'error',
			signal: AbortSignal.timeout(request.timeoutMs ?? 20_000),
		});
	} catch {
		throw new Error('Could not reach CensusData.');
	}
	if (!response.ok) {
		await response.body?.cancel().catch(() => undefined);
		throw new ApiError(
			{ method: request.method, url: request.path },
			{
				url: CENSUSDATA_API_BASE + request.path,
				ok: false,
				status: response.status,
				statusText: '',
				body: undefined,
			},
			response.status === 429
				? 'CensusData query quota reached (HTTP 429). The vendor resets the daily allowance at midnight UTC.'
				: `CensusData request failed (HTTP ${response.status}).`,
			{ retryAfter: retryDelay(response.headers.get('Retry-After')) },
		);
	}
	const text = await response.text().catch(() => undefined);
	if (!text?.trim())
		throw new Error(
			`CensusData returned an empty or unreadable response (HTTP ${response.status}).`,
		);
	if (markdown) {
		if (/^\s*<(!doctype|html)/i.test(text))
			throw new Error('CensusData returned an HTML page instead of the guide.');
		return { text, contentType: response.headers.get('Content-Type') };
	}
	let result: unknown;
	try {
		result = JSON.parse(text);
	} catch {
		throw new Error('CensusData returned invalid JSON.');
	}
	if (
		authenticated &&
		(!result ||
			typeof result !== 'object' ||
			!('success' in result) ||
			result.success !== true)
	) {
		throw new Error('CensusData did not complete the query.');
	}
	if (request.path === '/health') {
		if (!result || typeof result !== 'object' || !('status' in result)) {
			throw new Error('CensusData returned an invalid health response.');
		}
		return {
			status: result.status,
			...('signups_open' in result
				? { signups_open: result.signups_open }
				: {}),
		};
	}
	return sanitize(result, authenticated ? key : undefined);
}
