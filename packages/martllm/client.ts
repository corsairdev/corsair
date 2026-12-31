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
	/** JSON body (POST). unknown: each operation's input schema has checked its own fields. */
	body?: Record<string, unknown>;
	/** Paid POSTs carry one, so a resent request never makes the same thing twice. */
	idempotencyKey?: string;
};

// MartLLM error bodies are {"error": {"code", "message", "type", "param"}}.
// The code is a short machine word (`max_cost_too_low`, `insufficient_credits`)
// and the message says what to change. Both are passed on so an agent can fix
// its request; the key and any email address are cut out first.
// unknown: an error body from outside, so each step is checked before it is used.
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

/** An answer that ended early, with the part that came: it can name a paid job. */
class UnreadableAnswer extends Error {
	constructor(
		message: string,
		readonly part: string,
	) {
		super(message);
	}
}

// The response can be any JSON value. Only the endpoint's schema knows its shape.
async function read(response: Response): Promise<string> {
	const reader = response.body?.getReader();
	if (!reader) return '';
	const chunks: Uint8Array[] = [];
	let size = 0;
	const limit = response.ok ? 40 * 1024 * 1024 : 64 * 1024;
	const soFar = () => Buffer.concat(chunks).toString('utf8');
	for (;;) {
		const { done, value } = await reader.read().catch(() => {
			throw new UnreadableAnswer('the connection ended early', soFar());
		});
		if (done) break;
		size += value.length;
		if (size > limit) {
			await reader.cancel();
			throw new UnreadableAnswer('the answer is too large', soFar());
		}
		chunks.push(value);
	}
	return soFar();
}

/**
 * A job id in a MartLLM answer, also in one cut off mid-way.
 * unknown: called when the answer failed its schema, so its shape is open.
 */
export function jobIdIn(value: unknown): string | undefined {
	const id =
		typeof value === 'string'
			? /"id"\s*:\s*"([0-9a-fA-F-]{36})"/.exec(value)?.[1]
			: value && typeof value === 'object' && 'id' in value
				? (value as { id: unknown }).id
				: undefined;
	return typeof id === 'string' && /^[A-Za-z0-9_-]{1,64}$/.test(id)
		? id
		: undefined;
}

/**
 * What to do when a call got no readable answer: a job call names its
 * Idempotency-Key, so a resend answers the first job instead of making a second.
 */
export function resendHint(call: Call, job?: string) {
	if (call.method === 'GET' || call.path === '/v1/quote') return '';
	if (call.method === 'DELETE')
		return ' The cancel may have reached MartLLM: read the job to see its status.';
	const started = job
		? ` The request may have started as job ${job}: read that job before sending it again.`
		: ' The request may have started.';
	if (call.idempotencyKey)
		return `${started} To resend it safely, send it again with idempotency_key "${call.idempotencyKey}": MartLLM then answers with the first job instead of making a second one.`;
	return `${started} Pictures take no idempotency_key, so sending it again can make and bill a second picture: check the account's Logs first.`;
}

// unknown: the raw answer. The operation's output schema checks it.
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
			`MartLLM connection failed or timed out.${resendHint(call)}`,
		);
	}
	if (!response.ok) {
		const raw = await read(response).catch(() => '');
		// unknown: an error can be any JSON, or none. reason() narrows it.
		let body: unknown;
		try {
			body = raw ? JSON.parse(raw) : undefined;
		} catch {}
		const { code, text } = reason(body, key);
		// After a 5xx or a 408 a paid request may have started all the same.
		const hint =
			response.status >= 500 || response.status === 408
				? resendHint(call, jobIdIn(body))
				: '';
		throw new ApiError(
			{ method: call.method, url: call.path },
			{
				url: call.path,
				ok: false,
				status: response.status,
				statusText: code ?? 'Request failed',
				// The hint comes first: some callers show only the start of a message.
				body: { error: { code, message: `${hint} ${text}`.trim() } },
			},
			`MartLLM ${response.status}${code ? ` ${code}` : ''}${text ? `: ${text}` : ''}${hint}`,
			{ retryAfter: retryAfter(response) },
		);
	}
	let raw = '';
	try {
		raw = await read(response);
		return raw ? JSON.parse(raw) : undefined;
	} catch (error) {
		// Never the parser's own message: it quotes the answer.
		const cut = error instanceof UnreadableAnswer ? error : undefined;
		throw new Error(
			`MartLLM answered ${response.status}, but the answer could not be read (${cut?.message ?? 'it is not valid JSON'}).${resendHint(call, jobIdIn(cut?.part ?? raw))}`,
		);
	}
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
		if (source === 'webhook') {
			const secret = await storedValue(() => ctx.keys?.get_webhook_secret?.());
			if (secret) return secret;
			// The factory secret may be of another MartLLM account than a stored key.
			if (!isDefault || (await storedValue(() => ctx.keys?.get_api_key?.())))
				return '';
			return options.webhookSecret?.trim() ?? '';
		}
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
