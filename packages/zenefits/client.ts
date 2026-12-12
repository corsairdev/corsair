import { setTimeout as wait } from 'node:timers/promises';
import type { CorsairOAuthWebhookTenantLinkResolver } from 'corsair/core';
import type { ApiRequestOptions } from 'corsair/http';
import { ApiError } from 'corsair/http';
import type { Echo } from './privacy';
import { asRecord, scrubText } from './privacy';

export const ZENEFITS_API_BASE = 'https://api.trinet.com';
export const ZENEFITS_TOKEN_URL = 'https://secure.trinet.com/oauth2/token/';

export function companyId(value: unknown): string | undefined {
	const company = asRecord(value);
	const id = asRecord(company.data).id ?? company.id;
	if (typeof id === 'string' && /^\d+$/.test(id)) return id;
	if (typeof id === 'number' && Number.isSafeInteger(id) && id >= 0)
		return String(id);
	if (typeof company.url !== 'string') return undefined;
	return /^https:\/\/api\.(?:trinet|zenefits)\.com\/core\/companies\/(\d+)\/?$/.exec(
		company.url,
	)?.[1];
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
			if (!retrySafe || attempt >= 2)
				throw new Error('Could not reach TriNet HR Platform');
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
			info.message ?? info.error_description ?? info.title ?? info.detail,
		) ?? string(value);
	const code = string(info.code ?? info.error);
	const field = string(info.field ?? info.path);
	const options = Array.isArray(info.options)
		? info.options.slice(0, 5).flatMap((option) => {
				const { code, description } = asRecord(option);
				return [string(code), string(description)].filter(Boolean).join(' ');
			})
		: [];
	const text = [field, code, message, options.join(', ')]
		.filter(Boolean)
		.join(': ');
	const nested = info.errors ?? info.messages ?? info.error;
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
		`TriNet HR Platform HTTP ${response.status}${detail ? `: ${detail}` : ''}`,
		{ retryAfter: retryAfter(response) },
	);
}

/** /core/me expands the company record so the OAuth connection can store its routing ID. */
export const resolveCompanyLink: CorsairOAuthWebhookTenantLinkResolver = async (
	tokens,
) => {
	const token = tokens.access_token;
	if (!token) throw new Error('TriNet authorization returned no access token');
	const response = await send(
		new URL('/core/me?includes=company', ZENEFITS_API_BASE),
		{
			method: 'GET',
			headers: { Authorization: `Bearer ${token}` },
		},
		true,
	);
	if (!response.ok) {
		throw providerError(
			'GET',
			'/core/me',
			response,
			await readBody(response).catch(() => undefined),
			[{ text: token, exact: false }],
		);
	}
	const root = asRecord(await readBody(response));
	const externalId = companyId(asRecord(root.data).company);
	if (!externalId) {
		throw new Error('TriNet did not return a company ID for webhook routing');
	}
	return { linkType: 'company_id', externalId };
};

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
