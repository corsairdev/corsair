import { randomUUID } from 'node:crypto';
import type { KeyBuilderContext } from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import type { MartLLMPluginOptions, martllmAuthConfig } from './index';

export const BASE_URL = 'https://api.martllm.com';

export type Method = 'GET' | 'POST' | 'DELETE';

/** One HTTP call as an endpoint describes it. */
export type Call = {
	method: Method;
	/** `/v1/...` with `{field}` placeholders filled from `path`. */
	path: string;
	/** Path values, URL-encoded into the placeholders. */
	params?: Record<string, string>;
	/** Query string values (GET). */
	query?: Record<string, string | undefined>;
	/** JSON body (POST). */
	body?: Record<string, unknown>;
	/** Paid POSTs carry one, so a resent request never makes the same thing twice. */
	idempotencyKey?: string;
};

// MartLLM error bodies are {"error": {"code", "message", "type", "param"}}.
// The code is a short machine word (`max_cost_too_low`, `insufficient_credits`)
// and the message says what to change. Both are passed on so an agent can fix
// its request; the key and any email address are cut out first.
function reason(body: unknown, key: string): { code?: string; text: string } {
	const error =
		body && typeof body === 'object' && 'error' in body
			? (body as { error: unknown }).error
			: undefined;
	if (!error || typeof error !== 'object') return { text: '' };
	const { code, message } = error as { code?: unknown; message?: unknown };
	const safeCode =
		typeof code === 'string' && /^[a-z0-9_.:-]{1,64}$/i.test(code)
			? code
			: undefined;
	let text = typeof message === 'string' ? message.slice(0, 400) : '';
	if (key) text = text.split(key).join('***');
	text = text.replace(/[^\s@]+@[^\s@]+\.[^\s@]+/g, '***');
	return { code: safeCode, text };
}

function retryAfter(response: Response) {
	const header = response.headers.get('Retry-After');
	if (!header) return undefined;
	const ms = /^\d+$/.test(header)
		? Number(header) * 1000
		: Date.parse(header) - Date.now();
	return Number.isFinite(ms) ? Math.max(0, ms) : undefined;
}

// The response can be any JSON value. Only the endpoint's schema knows its shape.
async function read(response: Response): Promise<unknown> {
	const reader = response.body?.getReader();
	if (!reader) return undefined;
	const chunks: Uint8Array[] = [];
	let size = 0;
	const limit = response.ok ? 40 * 1024 * 1024 : 64 * 1024;
	for (;;) {
		const { done, value } = await reader.read();
		if (done) break;
		size += value.length;
		if (size > limit) {
			await reader.cancel();
			throw new Error('MartLLM response too large');
		}
		chunks.push(value);
	}
	const text = Buffer.concat(chunks).toString('utf8');
	return text ? JSON.parse(text) : undefined;
}

export async function send(key: string, call: Call): Promise<unknown> {
	if (!key?.trim() || /[^\x21-\x7e]/.test(key))
		throw new AuthMissingError('martllm', 'api_key');
	const path = call.path.replace(/\{(\w+)\}/g, (_, name: string) => {
		const value = call.params?.[name];
		if (!value) throw new Error(`Missing MartLLM path value ${name}`);
		return encodeURIComponent(value);
	});
	const url = new URL(BASE_URL + path);
	for (const [name, value] of Object.entries(call.query ?? {}))
		if (value !== undefined) url.searchParams.set(name, value);
	const headers = new Headers({
		Accept: 'application/json',
		Authorization: `Bearer ${key}`,
		'X-Title': 'Corsair',
	});
	if (call.body !== undefined) headers.set('Content-Type', 'application/json');
	if (call.method === 'POST' && call.idempotencyKey)
		headers.set('Idempotency-Key', call.idempotencyKey);
	const write = call.method !== 'GET';
	let response: Response;
	try {
		response = await fetch(url, {
			method: call.method,
			headers,
			body: call.body === undefined ? undefined : JSON.stringify(call.body),
			redirect: 'manual',
			credentials: 'omit',
			signal: AbortSignal.timeout(write ? 300_000 : 60_000),
		});
	} catch {
		throw new Error(
			'MartLLM connection failed or timed out.' +
				(write
					? ' The request may have started: check it before sending it again with the same idempotency_key.'
					: ''),
		);
	}
	if (!response.ok) {
		const body = await read(response).catch(() => undefined);
		const { code, text } = reason(body, key);
		throw new ApiError(
			{ method: call.method, url: call.path },
			{
				url: call.path,
				ok: false,
				status: response.status,
				statusText: code ?? 'Request failed',
				body: { error: { code, message: text } },
			},
			`MartLLM ${response.status}${code ? ` ${code}` : ''}${text ? `: ${text}` : ''}`,
			{ retryAfter: retryAfter(response) },
		);
	}
	return read(response);
}

/** A fresh Idempotency-Key, unless the caller brought one to resend a request. */
export function idempotencyKey(given: string | undefined) {
	return given ?? randomUUID();
}

export async function storedValue(
	get: () => Promise<string | null | undefined> | undefined,
) {
	try {
		return (await get())?.trim() || undefined;
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message))
			return undefined;
		throw new Error('Could not read stored MartLLM credentials');
	}
}

type Context = KeyBuilderContext<
	MartLLMPluginOptions,
	typeof martllmAuthConfig
>;
// Older runtimes can omit account selection or individual credential getters.
type KeyScope = Pick<Context, 'tenantId'> & {
	hasExplicitAccount?: boolean;
	keys?: Partial<Pick<Context['keys'], 'get_api_key' | 'get_webhook_secret'>>;
};

export function createKeyBuilder(options: MartLLMPluginOptions) {
	return async (ctx: KeyScope, source: 'endpoint' | 'webhook') => {
		const isDefault =
			ctx.tenantId === 'default' &&
			'hasExplicitAccount' in ctx &&
			ctx.hasExplicitAccount === false;
		if (source === 'webhook')
			return (
				(await storedValue(() => ctx.keys?.get_webhook_secret?.())) ??
				(isDefault ? options.webhookSecret?.trim() : undefined) ??
				''
			);
		if (source !== 'endpoint') return '';
		const saved = await storedValue(() => ctx.keys?.get_api_key?.());
		// A partly set up account must never borrow the factory key.
		if (!saved && (await storedValue(() => ctx.keys?.get_webhook_secret?.())))
			throw new AuthMissingError('martllm', 'api_key');
		const key = saved ?? (isDefault ? options.key?.trim() : undefined);
		if (!key || /[\r\n\x00]/.test(key))
			throw new AuthMissingError('martllm', 'api_key');
		return key;
	};
}
