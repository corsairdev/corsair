import { setTimeout as wait } from 'node:timers/promises';
import type { ApiRequestOptions } from 'corsair/http';
import { ApiError } from 'corsair/http';
import type { Echo } from './privacy';
import { asRecord, scrubText } from './privacy';

export const API_ORIGIN = 'https://api.harvestapi.io';

function retryAfter(response: Response) {
	const header = response.headers.get('Retry-After');
	if (!header) return undefined;
	const delay = /^\d+$/.test(header)
		? Number(header) * 1_000
		: Date.parse(header) - Date.now();
	return Number.isFinite(delay) ? Math.max(0, delay) : undefined;
}

export async function send(url: URL, headers: Headers, timeoutMs: number) {
	for (let attempt = 0; ; attempt++) {
		let response: Response;
		try {
			response = await fetch(url.toString(), {
				method: 'GET',
				headers,
				redirect: 'error',
				signal: AbortSignal.timeout(timeoutMs),
			});
		} catch {
			throw new Error('Could not reach HarvestAPI');
		}
		const delay = retryAfter(response) ?? 250 * 2 ** attempt;
		if (response.status !== 429 || attempt >= 2 || delay > 15_000)
			return response;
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

function diagnostics(
	value: unknown,
	echoes: readonly Echo[],
	depth = 0,
	budget = { remaining: 20 },
): string[] {
	if (depth > 5 || budget.remaining-- <= 0) return [];
	if (Array.isArray(value))
		return value
			.slice(0, 5)
			.flatMap((entry) => diagnostics(entry, echoes, depth + 1, budget));
	const info = asRecord(value);
	const message =
		string(
			info.message ??
				info.msg ??
				info.error_description ??
				info.title ??
				info.detail,
		) ?? string(value);
	const rawCode = info.code ?? info.error;
	const code = typeof rawCode === 'number' ? String(rawCode) : string(rawCode);
	const field = string(
		info.field ??
			info.path ??
			(Array.isArray(info.loc)
				? info.loc
						.filter(
							(value) => typeof value === 'string' || typeof value === 'number',
						)
						.join('.')
				: undefined),
	);
	const options = Array.isArray(info.options)
		? info.options.slice(0, 5).flatMap((option) => {
				const { code, description } = asRecord(option);
				return [string(code), string(description)].filter(Boolean).join(' ');
			})
		: [];
	const text = [field, code, message, options.join(', ')]
		.filter(Boolean)
		.join(': ');
	const nested =
		info.errors ??
		info.messages ??
		(Array.isArray(info.detail) ? info.detail : undefined);
	return [
		...(text ? [scrubText(text, echoes)] : []),
		...(Array.isArray(nested)
			? nested
					.slice(0, 5)
					.flatMap((entry) => diagnostics(entry, echoes, depth + 1, budget))
			: Object.entries(asRecord(nested))
					.slice(0, 5)
					.flatMap(([name, entry]) =>
						diagnostics(entry, echoes, depth + 1, budget).map(
							(reason) => `${scrubText(name, echoes)}: ${reason}`,
						),
					)),
	];
}

export function providerError(
	method: ApiRequestOptions['method'],
	route: string,
	response: Response,
	body: unknown,
	echoes: readonly Echo[],
) {
	const reasons = diagnostics(body, echoes).map((reason) =>
		reason.slice(0, 600),
	);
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
		`HarvestAPI HTTP ${response.status}${detail ? `: ${detail}` : ''}`,
		{ retryAfter: retryAfter(response) },
	);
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
