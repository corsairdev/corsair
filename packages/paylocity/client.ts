import { setTimeout as wait } from 'node:timers/promises';
import type { ApiRequestOptions } from 'corsair/http';
import { ApiError } from 'corsair/http';
import { z } from 'zod';
import type { Echo } from './privacy';
import { asRecord, scrubText } from './privacy';

export const environmentSchema = z.enum(['production', 'sandbox']);
export type PaylocityEnvironment = z.infer<typeof environmentSchema>;

const HOSTS = {
	production: 'https://api.paylocity.com',
	sandbox: 'https://dc1demogw.paylocity.com',
} satisfies Record<PaylocityEnvironment, string>;
const keySchema = z.tuple([environmentSchema, z.string().min(1)]);
const tokenSchema = z.object({
	access_token: z.string().min(1),
	expires_in: z.number().positive(),
});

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
				throw new Error('Could not reach Paylocity');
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
			info.ErrorMessage ??
				info.message ??
				info.error_description ??
				info.title ??
				info.detail,
		) ?? string(value);
	const code = string(info.ErrorCode ?? info.code ?? info.error);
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
		`Paylocity HTTP ${response.status}${detail ? `: ${detail}` : ''}`,
		{ retryAfter: retryAfter(response) },
	);
}

type Credentials = {
	clientId: string;
	clientSecret: string;
	environment: PaylocityEnvironment;
};
type Token = { token: string; expiresAt: number };

async function mint(credentials: Credentials): Promise<Token> {
	const { clientId, clientSecret, environment } = credentials;
	const path = '/IdentityServer/connect/token';
	const response = await send(
		new URL(path, HOSTS[environment]),
		{
			method: 'POST',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/x-www-form-urlencoded',
			},
			body: new URLSearchParams({
				client_id: clientId,
				client_secret: clientSecret,
				grant_type: 'client_credentials',
				scope: 'WebLinkAPI',
			}),
		},
		false,
	);
	const data = await readBody(response);
	if (!response.ok)
		throw providerError('POST', path, response, data, [
			{ text: clientId, exact: false },
			{ text: clientSecret, exact: false },
		]);
	const parsed = tokenSchema.safeParse(data);
	if (!parsed.success)
		throw new Error(
			'Paylocity token response lacks access_token or expires_in',
		);
	return {
		token: parsed.data.access_token,
		expiresAt: Date.now() + parsed.data.expires_in * 1_000,
	};
}

export function createTokenResolver() {
	const cache = new Map<
		string,
		{ credentials: Credentials; pending: Promise<Token> }
	>();
	return async (tenantId: string, credentials: Credentials) => {
		const entry = cache.get(tenantId);
		if (
			entry &&
			entry.credentials.clientId === credentials.clientId &&
			entry.credentials.clientSecret === credentials.clientSecret &&
			entry.credentials.environment === credentials.environment
		) {
			const active = await entry.pending;
			if (active.expiresAt > Date.now() + 30_000) return active.token;
		}
		const active = cache.get(tenantId);
		if (
			active &&
			active !== entry &&
			active.credentials.clientId === credentials.clientId &&
			active.credentials.clientSecret === credentials.clientSecret &&
			active.credentials.environment === credentials.environment
		)
			return (await active.pending).token;
		const pending = mint(credentials);
		cache.delete(tenantId);
		cache.set(tenantId, { credentials, pending });
		if (cache.size > 256) {
			const oldest = cache.keys().next().value;
			if (oldest !== undefined) cache.delete(oldest);
		}
		try {
			return (await pending).token;
		} catch (error) {
			if (cache.get(tenantId)?.pending === pending) cache.delete(tenantId);
			throw error;
		}
	};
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
		throw new Error('Paylocity requires WebLink client credentials');
	const [environment, token] = result.data;
	return { base: HOSTS[environment], token };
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
