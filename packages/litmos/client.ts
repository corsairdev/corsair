import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import type { LitmosContext } from './index';

export const LITMOS_API_BASE = 'https://api.litmos.com';
const REGIONS = {
	us: LITMOS_API_BASE,
	eu: 'https://api.litmoseu.com',
	au: 'https://api.litmos.com.au',
} as const;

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

export type LitmosRequest = {
	method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
	path: string;
	pathParameters: Record<string, string>;
	query: Record<string, unknown>;
	headers?: Record<string, string>;
	body?: unknown;
	responseType?: 'binary';
	timeoutMs?: number;
};

function segment(value: string) {
	if (!value || value === '.' || value === '..')
		throw new Error('Invalid Litmos path value.');
	return encodeURIComponent(value);
}

const MAX_THROTTLE_WAIT_MS = 60_000;

function retryAfterMs(value: string | null) {
	if (!value) return undefined;
	const delay = /^\d+$/.test(value)
		? Number(value) * 1000
		: Math.max(0, Date.parse(value) - Date.now());
	return Number.isFinite(delay) ? delay : undefined;
}

export async function makeLitmosRequest(
	ctx: LitmosContext,
	request: LitmosRequest,
): Promise<unknown> {
	if (!ctx.key) throw new AuthMissingError('litmos', 'api_key');
	const stored = await tryGetStoredKey(() => ctx.keys?.get_region?.());
	const region =
		stored ??
		(ctx.tenantId === 'default' ? ctx.options.region : undefined) ??
		'us';
	if (region !== 'us' && region !== 'eu' && region !== 'au')
		throw new Error('Invalid Litmos account region.');
	const origin = REGIONS[region];
	const path = request.path.replace(/\{(\w+)\}/g, (_, name: string) =>
		segment(request.pathParameters[name] ?? ''),
	);
	const url = new URL(path, origin);
	for (const [field, value] of Object.entries(request.query)) {
		if (Array.isArray(value)) {
			for (const item of value) url.searchParams.append(field, String(item));
		} else if (value !== undefined) {
			url.searchParams.set(field, String(value));
		}
	}
	url.searchParams.set('source', 'corsair');
	url.searchParams.set('format', 'json');
	const body =
		request.body === undefined ? undefined : JSON.stringify(request.body);
	const input: RequestInit = {
		method: request.method,
		headers: {
			...request.headers,
			Accept: 'application/json',
			apikey: ctx.key,
			...(body === undefined ? {} : { 'Content-Type': 'application/json' }),
		},
		body,
		redirect: 'error',
	};
	let response: Response;
	let retryAfter: number | undefined;
	let waited = 0;
	for (let attempt = 0; ; attempt++) {
		try {
			response = await fetch(url, {
				...input,
				signal: AbortSignal.timeout(request.timeoutMs ?? 30_000),
			});
		} catch {
			throw new Error('Could not reach Litmos.');
		}
		retryAfter = retryAfterMs(response.headers.get('Retry-After'));
		// A short explicit retry window identifies a transient 429. Surface
		// limits with no retry window or a longer quota reset to the caller.
		if (
			response.status !== 429 ||
			retryAfter === undefined ||
			attempt >= 3 ||
			waited + retryAfter > MAX_THROTTLE_WAIT_MS
		)
			break;
		await response.body?.cancel().catch(() => undefined);
		waited += retryAfter;
		await new Promise((resolve) => setTimeout(resolve, retryAfter));
	}
	if (!response.ok) {
		throw new ApiError(
			{ method: request.method, url: request.path },
			{
				url: origin + request.path,
				ok: false,
				status: response.status,
				statusText: '',
				body: undefined,
			},
			`Litmos request failed (HTTP ${response.status}).`,
			{ retryAfter },
		);
	}
	const text = await response.text().catch(() => undefined);
	if (text === undefined) {
		const consequence =
			request.method === 'GET' ? '' : ' The write may already have applied.';
		throw new Error(
			`Could not read the Litmos response (HTTP ${response.status}).${consequence}`,
		);
	}
	if (request.responseType === 'binary')
		return { bytes: new TextEncoder().encode(text) };
	if (!text.trim()) return undefined;
	try {
		return JSON.parse(text) as unknown;
	} catch {
		throw new Error(
			`Expected a valid Litmos JSON response (HTTP ${response.status}).`,
		);
	}
}
