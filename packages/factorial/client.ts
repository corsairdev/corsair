import { setTimeout as wait } from 'node:timers/promises';
import type { ApiRequestOptions } from 'corsair/http';
import { ApiError } from 'corsair/http';
import { z } from 'zod';
import type { Echo } from './privacy';
import { asRecord, scrubText } from './privacy';

export const environmentSchema = z.enum(['production', 'demo']);
export type FactorialEnvironment = z.infer<typeof environmentSchema>;

const HOSTS = {
	production: 'https://api.factorialhr.com',
	demo: 'https://api.eu2.demo.factorial.dev',
} satisfies Record<FactorialEnvironment, string>;
export const ID_HOSTS = {
	production: 'https://id.factorialhr.com',
	demo: 'https://id.eu2.demo.factorial.dev',
} satisfies Record<FactorialEnvironment, string>;

const keySchema = z.tuple([
	environmentSchema,
	z.enum(['api_key', 'oauth_2']),
	z.string().min(1),
	z.string().nullish(),
]);

function retryAfter(response: Response) {
	const header = response.headers.get('Retry-After');
	if (!header) return undefined;
	const delay = /^\d+$/.test(header)
		? Number(header) * 1_000
		: Date.parse(header) - Date.now();
	return Number.isFinite(delay) ? Math.max(0, delay) : undefined;
}

export async function send(url: URL, init: RequestInit, retrySafe: boolean) {
	let totalWait = 0;
	for (let attempt = 0; ; attempt++) {
		let response: Response;
		try {
			response = await fetch(url.toString(), {
				...init,
				redirect: 'error',
				signal: AbortSignal.timeout(20_000),
			});
		} catch {
			if (!retrySafe || attempt >= 2)
				throw new Error('Could not reach Factorial');
			await wait(250 * 2 ** attempt);
			continue;
		}
		const limited = response.status === 429;
		const retryable = limited
			? attempt < 4
			: retrySafe && response.status >= 500 && attempt < 2;
		const delay =
			retryAfter(response) ?? (limited ? 2_000 : 250) * 2 ** attempt;
		if (!retryable || totalWait + delay > 30_000) return response;
		totalWait += delay;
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
	const nested = Array.isArray(info.errors)
		? info.errors
		: Object.entries(asRecord(info.errors)).map(([field, message]) => ({
				field,
				message: Array.isArray(message)
					? message.filter((item) => typeof item === 'string').join(', ')
					: message,
			}));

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
		`Factorial HTTP ${response.status}${detail ? `: ${detail}` : ''}`,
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
		throw new Error('Factorial requires a company API key or OAuth connection');
	const [environment, mode, token, challenge] = result.data;
	const headers: Record<string, string> =
		mode === 'api_key'
			? { 'x-api-key': token }
			: { Authorization: `Bearer ${token}` };
	return {
		base: HOSTS[environment],
		mode,
		token,
		challenge,
		headers,
		credentials: challenge ? [challenge] : [],
	};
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
