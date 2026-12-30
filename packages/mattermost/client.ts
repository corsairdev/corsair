import { setTimeout as wait } from 'node:timers/promises';
import type { ApiRequestOptions } from 'corsair/http';
import { ApiError } from 'corsair/http';
import type { Echo } from './privacy';
import { asRecord, scrubText } from './privacy';

function retryAfter(response: Response) {
	const header = response.headers.get('Retry-After');
	if (!header) {
		const reset = response.headers.get('X-Ratelimit-Reset');
		const seconds = reset && /^\d+$/.test(reset) ? Number(reset) : 0;
		return seconds > 0 ? Math.max(0, seconds * 1000 - Date.now()) : undefined;
	}
	const delay = /^\d+$/.test(header)
		? Number(header) * 1_000
		: Date.parse(header) - Date.now();
	return Number.isFinite(delay) ? Math.max(0, delay) : undefined;
}

export async function send(
	url: URL,
	init: RequestInit,
	retrySafe: boolean,
	timeoutMs = 20_000,
	headersOnly = false,
) {
	for (let attempt = 0; ; attempt++) {
		let response: Response;
		const controller = headersOnly ? new AbortController() : undefined;
		const timer = controller && setTimeout(() => controller.abort(), timeoutMs);
		timer?.unref();
		try {
			response = await fetch(url.toString(), {
				...init,
				redirect: init.redirect ?? 'error',
				signal: controller?.signal ?? AbortSignal.timeout(timeoutMs),
			});
			// Successful paced streams hand off to per-chunk deadlines. Errors retain the original deadline.
			if (response.ok) clearTimeout(timer);
		} catch {
			clearTimeout(timer);
			if (!retrySafe || attempt >= 2)
				throw new Error('Could not reach Mattermost');
			await wait(250 * 2 ** attempt);
			continue;
		}
		const delay = retryAfter(response) ?? 250 * 2 ** attempt;
		const retryable =
			response.status === 429 || (retrySafe && response.status >= 500);
		if (!retryable || attempt >= 2 || delay > 15_000) return response;
		await response.body?.cancel().catch(() => undefined);
		clearTimeout(timer);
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
				info.msg ??
				info.error_description ??
				info.title ??
				info.detail,
		) ?? string(value);
	const code = string(info.code ?? info.error ?? info.id);
	const field = string(
		info.field ??
			info.path ??
			(Array.isArray(info.loc) ? info.loc.join('.') : undefined),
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
		`Mattermost HTTP ${response.status}${detail ? `: ${detail}` : ''}`,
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

// The header and per-chunk idle deadlines are independent of the total batch schedule.
export async function readMembershipChunk(
	reader: ReadableStreamDefaultReader<Uint8Array>,
	batchDelayMs: number,
) {
	let timer: ReturnType<typeof setTimeout> | undefined;
	try {
		return await Promise.race([
			reader.read(),
			new Promise<never>((_resolve, reject) => {
				timer = setTimeout(
					() =>
						reject(
							new Error('Mattermost member update stopped reporting progress'),
						),
					20_000 + batchDelayMs,
				);
				timer.unref();
			}),
		]);
	} finally {
		clearTimeout(timer);
	}
}
