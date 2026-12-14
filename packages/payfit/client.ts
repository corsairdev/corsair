import { setTimeout as wait } from 'node:timers/promises';
import type { ApiRequestOptions } from 'corsair/http';
import { ApiError } from 'corsair/http';
import { z } from 'zod';
import type { Echo } from './privacy';
import { asRecord, scrubText } from './privacy';

const API_ROOT = 'https://partner-api.payfit.com';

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
			if (!retrySafe || attempt >= 2) throw new Error('Could not reach PayFit');
			await wait(250 * 2 ** attempt);
			continue;
		}
		const advisory =
			response.status === 429 && !response.headers.has('Retry-After')
				? asRecord(await readBody(response.clone()).catch(() => undefined))
						.message
				: undefined;
		const seconds =
			typeof advisory === 'string'
				? /try again in (\d+) seconds/i.exec(advisory)?.[1]
				: undefined;
		const delay =
			retryAfter(response) ??
			(seconds === undefined ? 250 * 2 ** attempt : Number(seconds) * 1_000);
		const retryable =
			response.status === 429 || (retrySafe && response.status >= 500);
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
	if (Array.isArray(value))
		return value.slice(0, 5).flatMap((entry) => diagnostics(entry, echoes));
	const info = asRecord(value);
	const message =
		string(
			info.ErrorMessage ??
				info.errorMessage ??
				info.message ??
				info.error_description ??
				info.title ??
				info.detail,
		) ?? string(value);
	const code = string(
		info.ErrorCode ?? info.errorCode ?? info.code ?? info.error,
	);
	const field = string(info.field ?? info.path);
	const options = Array.isArray(info.options)
		? info.options.slice(0, 5).flatMap((option) => {
				const { code, description } = asRecord(option);
				return [string(code), string(description)].filter(Boolean).join(' ');
			})
		: [];
	const source = Object.entries(asRecord(info.source))
		.slice(0, 5)
		.flatMap(([field, issue]) =>
			typeof issue === 'string' ? [`${field}: ${issue}`] : [],
		);
	const context = string(info.correlationId);
	const detail =
		info.title && info.detail && info.title !== info.detail
			? string(info.detail)
			: undefined;
	const text = [
		field,
		code,
		message,
		detail,
		options.join(', '),
		source.join('; '),
		context && `correlation ID ${context}`,
	]
		.filter(Boolean)
		.join(': ');
	const nested = info.errors;
	return [
		...(text ? [scrubText(text, echoes)] : []),
		...(Array.isArray(nested)
			? nested.slice(0, 5).flatMap((entry) => diagnostics(entry, echoes))
			: []),
	];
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
		`PayFit HTTP ${response.status}${detail ? `: ${detail}` : ''}`,
		{ retryAfter: retryAfter(response) },
	);
}

export function apiCredentials(token: string) {
	if (!token) throw new Error('PayFit requires a company OAuth access token');
	return {
		base: API_ROOT,
		token,
		headers: { Authorization: `Bearer ${token}` },
		credentials: [],
	};
}

export async function identifyCompany(token: string) {
	const route = '/introspect';
	const response = await send(
		new URL('https://oauth.payfit.com/introspect'),
		{
			method: 'POST',
			headers: {
				'Content-Type': 'application/json',
				Authorization: `Bearer ${token}`,
			},
			body: JSON.stringify({ token }),
		},
		true,
	);
	const data = await readBody(response);
	if (!response.ok)
		throw providerError('POST', route, response, data, [
			{ text: token, exact: false },
		]);
	const parsed = z
		.object({ active: z.literal(true), company_id: z.string().min(1) })
		.safeParse(data);
	if (!parsed.success)
		throw new Error(
			'PayFit did not identify an active company for this connection',
		);
	return { linkType: 'company_id', externalId: parsed.data.company_id };
}

export async function storedKey(get: () => Promise<string | null | undefined>) {
	try {
		const value = await get();
		return value?.trim() ? value : undefined;
	} catch (error) {
		if (
			error instanceof Error &&
			/(?:missing|not found|not configured|not set|no DEK found)/i.test(
				error.message,
			)
		)
			return undefined;
		throw error;
	}
}
