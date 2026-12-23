import { setTimeout as wait } from 'node:timers/promises';
import type { ApiRequestOptions } from 'corsair/http';
import { ApiError } from 'corsair/http';
import { z } from 'zod';
import type { Echo } from './privacy';
import { asRecord, scrubText } from './privacy';

const apiOrigins = {
	sandbox: 'https://stage.ema-api.com/ema-dev',
	training: 'https://stage.ema-api.com/ema-training',
	production: 'https://mmapi.ema-api.com/ema-prod',
};
export const environmentSchema = z.enum(['sandbox', 'training', 'production']);
export type ModMedEnvironment = z.output<typeof environmentSchema>;
export const firmSchema = z.string().regex(/^[A-Za-z0-9][A-Za-z0-9_-]*$/);
const keySchema = z.tuple([
	environmentSchema,
	firmSchema,
	z.string().min(1),
	z.string().min(1),
]);

export function apiCredentials(key: string) {
	const [environment, firm, apiKey, token] = keySchema.parse(JSON.parse(key));
	return { base: `${apiOrigins[environment]}/firm/${firm}/ema`, apiKey, token };
}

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
			if (!retrySafe || attempt >= 2) throw new Error('Could not reach ModMed');
			await wait(250 * 2 ** attempt);
			continue;
		}
		const delay = retryAfter(response) ?? 250 * 2 ** attempt;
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
			info.message ??
				info.error_description ??
				info.diagnostics ??
				asRecord(info.details).text ??
				info.title ??
				info.detail ??
				info.error,
		) ?? string(value);
	const code = string(info.code ?? info.error);
	const field = string(info.attr ?? info.field ?? info.path);
	const options = Array.isArray(info.options)
		? info.options.slice(0, 5).flatMap((option) => {
				const { code, description } = asRecord(option);
				return [string(code), string(description)].filter(Boolean).join(' ');
			})
		: [];
	const text = [field, code, message, options.join(', ')]
		.filter(Boolean)
		.join(': ');
	const nested = info.errors ?? info.messages ?? info.issue;
	return [
		...(text ? [scrubText(text, echoes)] : []),
		...(Array.isArray(nested)
			? nested.slice(0, 5).flatMap((entry) => diagnostics(entry, echoes))
			: Object.entries(asRecord(nested))
					.slice(0, 5)
					.flatMap(([name, entry]) =>
						diagnostics(entry, echoes).map(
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
		`ModMed HTTP ${response.status}${detail ? `: ${detail}` : ''}`,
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
