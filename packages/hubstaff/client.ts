import { setTimeout as wait } from 'node:timers/promises';
import type { ApiRequestOptions } from 'corsair/http';
import { ApiError } from 'corsair/http';
import { z } from 'zod';
import type { Echo } from './privacy';
import { asRecord, scrubText } from './privacy';

const API_ROOT = 'https://api.hubstaff.com';
const TOKEN_URL = 'https://account.hubstaff.com/access_tokens';
const tokenSchema = z.object({
	access_token: z.string().min(1),
	expires_in: z.number().positive(),
	refresh_token: z.string().min(1),
});
export const webhookSecrets = z.record(
	z.union([z.guid(), z.string().regex(/^\d+$/)]),
	z.string().min(1),
);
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
				throw new Error('Could not reach Hubstaff');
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
				info.error ??
				info.errorMessage ??
				info.message ??
				info.error_description ??
				info.title ??
				info.detail,
		) ?? string(value);
	const numericCode = info.error_code ?? info.ErrorCode ?? info.errorCode;
	const code = [
		typeof numericCode === 'number' ? String(numericCode) : string(numericCode),
		string(info.code ?? info.error),
	]
		.filter(Boolean)
		.join(' ');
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
	const nested = info.details ?? info.errors;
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
		`Hubstaff HTTP ${response.status}${detail ? `: ${detail}` : ''}`,
		{ retryAfter: retryAfter(response) },
	);
}

type Token = { accessToken: string; refreshToken: string; expiresAt: number };

async function refresh(refreshToken: string): Promise<Token> {
	const response = await send(
		new URL(TOKEN_URL),
		{
			method: 'POST',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/x-www-form-urlencoded',
			},
			body: new URLSearchParams({
				grant_type: 'refresh_token',
				refresh_token: refreshToken,
			}),
		},
		false,
	);
	const body = await readBody(response);
	if (!response.ok)
		throw providerError('POST', '/access_tokens', response, body, [
			{ text: refreshToken, exact: false },
		]);
	const result = tokenSchema.safeParse(body);
	if (!result.success)
		throw new Error(
			'Hubstaff did not return the documented bearer and refresh tokens',
		);
	return {
		accessToken: result.data.access_token,
		refreshToken: result.data.refresh_token,
		expiresAt: Date.now() + result.data.expires_in * 1000,
	};
}

export function createTokenResolver() {
	const pendingByTenant = new Map<
		string,
		{ refreshToken: string; pending: Promise<Token> }
	>();
	return async (
		tenant: string,
		token: string,
		persist: (next: string) => Promise<void>,
	) => {
		const entry = pendingByTenant.get(tenant);
		if (entry) {
			const active = await entry.pending;
			if (token === entry.refreshToken || token === active.refreshToken) {
				if (active.expiresAt > Date.now() + 30_000) return active.accessToken;
				token = active.refreshToken;
				const newer = pendingByTenant.get(tenant);
				if (newer && newer !== entry && newer.refreshToken === token)
					return (await newer.pending).accessToken;
			}
		}
		const pending = refresh(token).then(async (next) => {
			if (next.refreshToken !== token) await persist(next.refreshToken);
			return next;
		});
		pendingByTenant.delete(tenant);
		pendingByTenant.set(tenant, { pending, refreshToken: token });
		if (pendingByTenant.size > 256) {
			const oldest = pendingByTenant.keys().next().value;
			if (oldest !== undefined) pendingByTenant.delete(oldest);
		}
		try {
			return (await pending).accessToken;
		} catch (error) {
			if (pendingByTenant.get(tenant)?.pending === pending)
				pendingByTenant.delete(tenant);
			throw error;
		}
	};
}

export function apiCredentials(value: string) {
	let raw: unknown;
	try {
		raw = JSON.parse(value);
	} catch {
		raw = undefined;
	}
	const key = z
		.tuple([z.string().min(1), webhookSecrets.nullish()])
		.safeParse(raw);
	if (!key.success)
		throw new Error('Hubstaff requires an active bearer credential');
	const [token, hooks] = key.data;
	const headers: Record<string, string> = { Authorization: `Bearer ${token}` };
	return {
		base: API_ROOT,
		token,
		headers,
		hooks,
		credentials: hooks ? Object.values(hooks) : [],
	};
}

export function parseWebhookSecrets(value: string | null | undefined) {
	if (!value) return undefined;
	try {
		return webhookSecrets.parse(JSON.parse(value));
	} catch {
		throw new Error(
			'Hubstaff webhook_signature must be a JSON object keyed by webhook ID',
		);
	}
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
