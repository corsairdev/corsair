import { createHash } from 'node:crypto';
import { setTimeout as wait } from 'node:timers/promises';
import type { ApiRequestOptions } from 'corsair/http';
import { ApiError } from 'corsair/http';
import type { Echo } from './privacy';
import { asRecord, scrubText } from './privacy';

export const API_ORIGIN = 'https://api.stepfun.ai';
/** The mainland China platform. It has its own accounts and keys. */
export const CHINA_API_ORIGIN = 'https://api.stepfun.com';

// By a hash of the key, so no key stays in memory here. A promise, so calls made
// together share one lookup.
const origins = new Map<string, Promise<string>>();
const MAX_ORIGINS = 1000;
const LOOKUP_TIMEOUT_MS = 5_000;

/** Asks a platform about a key with a free read. Only a model list is a yes; an outage or a limit says nothing. */
async function askPlatform(origin: string, headers: Headers) {
	try {
		const response = await fetch(`${origin}/v1/models`, {
			method: 'GET',
			headers,
			redirect: 'error',
			signal: AbortSignal.timeout(LOOKUP_TIMEOUT_MS),
		});
		if (response.status === 401) return 'refused';
		if (!response.ok) return 'unclear';
		const list = asRecord(await response.json());
		return Array.isArray(list.data) ? 'accepted' : 'unclear';
	} catch {
		return 'unclear';
	}
}

/**
 * The platform a key is from. Nothing in the key says it, so this asks. China is
 * asked only about a key that the international platform refuses: no key or
 * prompt goes there on a guess.
 */
export async function originFor(key: string): Promise<string> {
	const id = createHash('sha256').update(key).digest('hex');
	const known = origins.get(id);
	if (known) return known;
	const headers = new Headers({ Authorization: `Bearer ${key}` });
	const lookup = (async () => {
		const international = await askPlatform(API_ORIGIN, headers);
		if (international === 'accepted') return API_ORIGIN;
		const china =
			international === 'refused' &&
			(await askPlatform(CHINA_API_ORIGIN, headers));
		if (china === 'accepted') return CHINA_API_ORIGIN;
		// Not known yet, so ask again next time.
		origins.delete(id);
		if (china === 'unclear') throw new Error('Could not reach StepFun');
		return API_ORIGIN;
	})();
	if (origins.size >= MAX_ORIGINS) origins.clear();
	origins.set(id, lookup);
	return lookup;
}

/** Looks again next time, once a key is replaced or revoked. */
export function forgetOrigin(key: string) {
	origins.delete(createHash('sha256').update(key).digest('hex'));
}

function retryAfter(response: Response) {
	const header = response.headers.get('Retry-After');
	if (!header) return undefined;
	const delay = /^\d+$/.test(header)
		? Number(header) * 1_000
		: Date.parse(header) - Date.now();
	return Number.isFinite(delay) ? Math.max(0, delay) : undefined;
}

export async function send(
	url: URL,
	init: RequestInit,
	read: boolean,
	timeoutMs = 25_000,
) {
	for (let attempt = 0; ; attempt++) {
		let response: Response;
		try {
			response = await fetch(url.toString(), {
				...init,
				redirect: 'error',
				signal: AbortSignal.timeout(timeoutMs),
			});
		} catch {
			throw new Error('Could not reach StepFun');
		}
		let unreadable = false;
		const raw = await readBody(response).catch((error: unknown) => {
			if (response.ok && read) throw error;
			unreadable = true;
			return undefined;
		});
		const delay = retryAfter(response) ?? 250 * 2 ** attempt;
		if (
			init.method !== 'GET' ||
			response.status !== 429 ||
			providerErrorType(raw) !== 'rate_limited' ||
			attempt >= 2 ||
			delay > 15_000
		)
			return { response, raw, unreadable };
		await wait(delay);
	}
}

async function readBody(response: Response): Promise<unknown> {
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
			(Array.isArray(info.loc) ? info.loc.join('.') : undefined),
	);
	const requestId = string(info.request_id);
	const options = Array.isArray(info.options)
		? info.options.slice(0, 5).flatMap((option) => {
				const { code, description } = asRecord(option);
				return [string(code), string(description)].filter(Boolean).join(' ');
			})
		: [];
	const text = [field, code, message, requestId, options.join(', ')]
		.filter(Boolean)
		.join(': ');
	const nested =
		info.errors ??
		info.messages ??
		(Array.isArray(info.detail) ? info.detail : undefined) ??
		(info.error && typeof info.error === 'object' ? [info.error] : undefined);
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

const documentedErrorTypes = new Set([
	'request_params_invalid',
	'not_allowed',
	'insufficient_credit',
	'model_invalid',
	'rate_limited',
	'project_credit_limit_exceeded',
	'member_project_credit_limit_exceeded',
	'service_unavailable',
	'task_not_found',
]);

function providerErrorType(body: unknown) {
	const type = asRecord(asRecord(body).error).type;
	return typeof type === 'string' && documentedErrorTypes.has(type)
		? type
		: undefined;
}

export function providerError(
	method: ApiRequestOptions['method'],
	route: string,
	response: Response,
	body: unknown,
	echoes: readonly Echo[],
) {
	const type = providerErrorType(body);
	let reasons: string[] = [];
	try {
		reasons = diagnostics(body, echoes);
	} catch {
		// Retry metadata and the documented error type remain available.
	}
	const detail = reasons.join(' | ').slice(0, 600);
	return new ApiError(
		{ method, url: route },
		{
			url: route,
			ok: false,
			status: response.status,
			statusText: '',
			body:
				type || reasons.length
					? {
							...(type && { error: { type } }),
							...(reasons.length && { reasons }),
						}
					: undefined,
		},
		`StepFun HTTP ${response.status}${detail ? `: ${detail}` : ''}`,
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
