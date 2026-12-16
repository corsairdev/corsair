import { setTimeout as wait } from 'node:timers/promises';
import type { ApiRequestOptions } from 'corsair/http';
import { ApiError } from 'corsair/http';
import type { JustworksOperationId } from './endpoints/operation-types';
import type { Echo } from './privacy';
import { asRecord, scrubText } from './privacy';

export const API_ROOT = 'https://public-api.justworks.com';
export const TOUR_ROOT = 'https://public-api.tour.justworks.com';
export const BASIC_OPERATIONS = new Set<string>([
	'webhooks.list',
	'webhooks.resume',
	'webhooks.simulate',
]);
const KEY_OPERATIONS = new Set<JustworksOperationId>([
	'company.get',
	'company.getBusinessInfo',
	'members.list',
	'members.get',
	'customFields.list',
	'customFields.listValues',
	'timeOffPolicies.list',
	'timeOffRequests.list',
	'timeOffBalances.createReport',
	'timeOffBalances.getReport',
	'deductionTypes.list',
	'deductions.list',
	'payrolls.list',
	'paystubs.list',
	'paystubs.get',
	'payrolls.listFees',
	'subscriptions.list',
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
				throw new Error('Could not reach Justworks');
			await wait(250 * 2 ** attempt);
			continue;
		}
		const delay = retryAfter(response) ?? 250 * 2 ** attempt;
		const retryable =
			retrySafe && (response.status === 429 || response.status >= 500);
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
			info.errorDetail ??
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
	const nested = info.errors ?? info.details;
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
		`Justworks HTTP ${response.status}${detail ? `: ${detail}` : ''}`,
		{ retryAfter: retryAfter(response) },
	);
}

export function apiCredentials(
	token: string,
	id: JustworksOperationId,
	environment: 'production' | 'tour' | undefined,
	authType: 'api_key' | 'oauth_2' | undefined,
) {
	const base = environment === 'tour' ? TOUR_ROOT : API_ROOT;
	if (id === 'webhooks.simulate' && environment !== 'tour')
		throw new Error('Justworks webhook simulation requires environment: tour');
	if (!token) throw new Error('Justworks credentials are missing');
	let headers: Record<string, string>;
	if (BASIC_OPERATIONS.has(id)) headers = { Authorization: `Basic ${token}` };
	else if (authType === 'api_key') {
		if (!KEY_OPERATIONS.has(id))
			throw new Error('This Justworks operation requires OAuth authorization');
		headers = { 'X-API-Key': token };
	} else headers = { Authorization: `Bearer ${token}` };
	return { base, token, headers, credentials: [] };
}

export const TOKEN_URL = `${API_ROOT}/oauth/token`;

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
