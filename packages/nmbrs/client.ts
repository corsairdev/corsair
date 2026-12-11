import { setTimeout as wait } from 'node:timers/promises';
import type { ApiRequestOptions } from 'corsair/http';
import { ApiError } from 'corsair/http';
import { z } from 'zod';
import type { Echo } from './privacy.js';
import { asRecord, scrubText } from './privacy.js';

export const NMBRS_TOKEN_URL =
	'https://identityservice.nmbrs.com/connect/token';
export const NMBRS_API_BASE = 'https://api.nmbrsapp.com';

const keySchema = z.tuple([z.string().min(1), z.string().min(1)]);

function retryAfter(response: Response) {
	const header = response.headers.get('Retry-After');
	if (!header) return undefined;
	const delay = /^\d+$/.test(header)
		? Number(header) * 1_000
		: Date.parse(header) - Date.now();
	return Number.isFinite(delay) ? Math.max(0, delay) : undefined;
}

export async function send(url: URL, init: RequestInit, retrySafe: boolean) {
	for (let attempt = 0; ; attempt++) {
		let response: Response;
		try {
			response = await fetch(url.toString(), {
				...init,
				redirect: 'error',
				signal: AbortSignal.timeout(20_000),
			});
		} catch {
			if (!retrySafe || attempt >= 2) throw new Error('Could not reach Nmbrs');
			await wait(250 * 2 ** attempt);
			continue;
		}
		const delay = retryAfter(response) ?? 250 * 2 ** attempt;
		const throttled = response.status === 429;
		// 42909 is a spent subscription quota. A retry cannot restore it.
		const quotaSpent =
			throttled &&
			asRecord(
				await response
					.clone()
					.json()
					.catch(() => undefined),
			).code === 42909;
		const retryable =
			(throttled && !quotaSpent) || (retrySafe && response.status >= 500);
		if (!retryable || attempt >= 2 || delay > 15_000) return response;
		await response.body?.cancel().catch(() => undefined);
		await wait(delay);
	}
}

export async function readBody(response: Response): Promise<unknown> {
	const text = await response.text();
	if (!text.length) return undefined;
	try {
		return JSON.parse(text) as unknown;
	} catch {
		return text;
	}
}

function string(value: unknown) {
	return typeof value === 'string' &&
		value.trim().length &&
		!value.trimStart().startsWith('<')
		? value.trim()
		: undefined;
}

function diagnostics(value: unknown, echoes: readonly Echo[]): string[] {
	const info = asRecord(value);
	const code =
		typeof info.code === 'number' ? String(info.code) : string(info.code);
	const title = string(info.title ?? info.error);
	const detail = string(
		info.detail ?? info.error_description ?? info.message ?? value,
	);
	const fields = info['invalid-params'];
	const reasons = Array.isArray(fields)
		? fields.slice(0, 5).map((field) => {
				const { name, reason } = asRecord(field);
				return [string(name), string(reason)].filter(Boolean).join(': ');
			})
		: [];
	const parts = [
		title,
		code && `(${code})`,
		detail,
		...reasons,
		string(info.docUrl),
	];
	return parts
		.filter((part): part is string => Boolean(part))
		.map((part) => scrubText(part, echoes));
}

export function providerError(
	method: ApiRequestOptions['method'],
	route: string,
	response: Response,
	body: unknown,
	echoes: readonly Echo[],
) {
	const reasons = diagnostics(body, echoes);
	const detail = reasons.join(' | ').slice(0, 600);
	return new ApiError(
		{ method, url: route },
		{
			url: route,
			ok: false,
			status: response.status,
			statusText: '',
			body: reasons.length ? { reasons } : undefined,
		},
		`Nmbrs HTTP ${response.status}${detail ? `: ${detail}` : ''}`,
		{ retryAfter: retryAfter(response) },
	);
}

export function apiCredentials(key: string) {
	let parsed: unknown;
	try {
		parsed = JSON.parse(key);
	} catch {
		parsed = undefined;
	}
	const result = keySchema.safeParse(parsed);
	if (!result.success)
		throw new Error(
			'Connect Nmbrs with an OAuth access token and subscription key',
		);
	const [token, subscription] = result.data;
	return { token, subscription };
}

export async function storedKey(get: () => Promise<string | null | undefined>) {
	try {
		const value = await get();
		return value?.trim() ? value : undefined;
	} catch (error) {
		if (error instanceof Error && /no DEK found/i.test(error.message))
			return undefined;
		throw error;
	}
}
