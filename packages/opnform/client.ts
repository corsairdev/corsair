import { AuthMissingError } from 'corsair/core';
import type { ApiRequestOptions } from 'corsair/http';
import { ApiError, toFileOutput } from 'corsair/http';
import { PRIVATE_LINK, scrubOpnFormError } from './privacy';

export const OPNFORM_API_BASE = 'https://api.opnform.com';

export async function tryGetStoredKey(
	getter: () => Promise<string | null | undefined>,
): Promise<string | undefined> {
	try {
		return (await getter()) ?? undefined;
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message)) {
			return undefined;
		}
		throw error;
	}
}

export type OpnFormRequest = {
	method: 'GET' | 'POST' | 'PUT' | 'DELETE';
	path: string;
	pathParameters: Record<string, string>;
	query: URLSearchParams;
	body?: unknown;
	echoes: unknown[];
	public?: boolean;
	base: string;
	export?: boolean;
};

type OpnFormCallContext = {
	key: string;
};

export function encodeOpnFormPathValue(value: string): string {
	if (value === '' || value === '.' || value === '..') {
		throw new Error('Invalid OpnForm path value');
	}
	return encodeURIComponent(value);
}

function numericHeader(headers: Headers, name: string): number | undefined {
	const value = headers.get(name);
	if (!value || !/^\d+$/.test(value)) return undefined;
	const number = Number(value);
	return Number.isSafeInteger(number) ? number : undefined;
}

function throttling(response: Response) {
	const seconds = numericHeader(response.headers, 'Retry-After');
	const reset = numericHeader(response.headers, 'X-RateLimit-Reset');
	const rateLimitReset = reset === undefined ? undefined : reset * 1000;
	return {
		retryAfter:
			seconds === undefined
				? rateLimitReset === undefined
					? undefined
					: Math.max(0, rateLimitReset - Date.now())
				: seconds * 1000,
		rateLimitReset,
		rateLimitRemaining: numericHeader(
			response.headers,
			'X-RateLimit-Remaining',
		),
		rateLimitLimit: numericHeader(response.headers, 'X-RateLimit-Limit'),
	};
}

function decode(text: string): unknown {
	if (!text.trim()) return undefined;
	try {
		return JSON.parse(text);
	} catch {
		return text;
	}
}

function errorReason(status: number, body: unknown): string {
	let reason =
		typeof body === 'string' && !body.startsWith('<') ? body : undefined;
	let code: string | undefined;
	if (typeof body === 'object' && body !== null) {
		const details = body as Record<string, unknown>;
		const error = details.error;
		if (typeof error === 'object' && error !== null) {
			const fields = error as Record<string, unknown>;
			if (typeof fields.code === 'string') code = fields.code;
			if (typeof fields.message === 'string') reason = fields.message;
		}
		if (typeof error === 'string') reason = error;
		if (typeof details.error_description === 'string')
			reason = details.error_description;
		if (typeof details.message === 'string') reason = details.message;
		if (!code && typeof details.code === 'string') code = details.code;
	}
	const suffix = code ? ` (${code.slice(0, 80)})` : '';
	const validation =
		typeof body === 'object' && body !== null && 'errors' in body
			? body.errors
			: undefined;
	const fields =
		validation && typeof validation === 'object'
			? Object.entries(validation)
					.slice(0, 5)
					.flatMap(([field, messages]) => {
						return Array.isArray(messages)
							? messages
									.filter((text): text is string => typeof text === 'string')
									.map((text) => `${field}: ${text}`)
							: [];
					})
			: [];
	const detail = [reason || 'request failed', ...fields]
		.join(' ')
		.slice(0, 400);
	return `OpnForm ${status}: ${detail}${suffix}`;
}

export async function makeOpnFormRequest(
	ctx: OpnFormCallContext,
	options: OpnFormRequest,
): Promise<{ body: unknown; status: number }> {
	if (!ctx.key && !options.public)
		throw new AuthMissingError('opnform', 'api_key');
	const path = options.path.replace(/\{(\w+)\}/g, (_, name: string) =>
		encodeOpnFormPathValue(options.pathParameters[name] ?? ''),
	);
	const url = new URL(options.base + path);
	url.search = options.query.toString();
	const body =
		options.body === undefined ? undefined : JSON.stringify(options.body);
	const headers = new Headers({ Accept: 'application/json' });
	if (!options.public) headers.set('Authorization', `Bearer ${ctx.key}`);
	if (body !== undefined) headers.set('Content-Type', 'application/json');
	let waited = 0;
	let retries = 0;
	for (;;) {
		const response = await fetch(url, {
			method: options.method,
			headers,
			body,
			redirect: 'manual',
			signal: AbortSignal.timeout(60_000),
		});
		const rate = throttling(response);
		if (response.status === 429 && retries < 3) {
			// Laravel can omit Retry-After. Keep bounded exponential backoff in that case.
			const delay = rate.retryAfter ?? 1000 * 2 ** retries;
			if (waited + delay <= 60_000) {
				await response.body?.cancel().catch(() => {});
				waited += delay;
				retries++;
				await new Promise((resolve) => setTimeout(resolve, delay));
				continue;
			}
		}
		if (
			response.ok &&
			options.export &&
			isCsv(response.headers.get('content-type'))
		) {
			const file = await readExport(response).catch((error: unknown) => ({
				downloadError:
					error instanceof Error
						? error.message
						: 'The export file could not be read.',
			}));
			return {
				status: response.status,
				body: 'downloadError' in file ? file : { file },
			};
		}
		const raw = decode(
			await response.text().catch((error: unknown) => {
				if (response.ok && options.method === 'GET') throw error;
				return '';
			}),
		);
		if (response.ok) return { status: response.status, body: raw };

		const safeBody = scrubOpnFormError(raw, [ctx.key], options.echoes);
		const request: ApiRequestOptions = {
			method: options.method,
			url: options.path,
		};
		throw new ApiError(
			request,
			{
				url: OPNFORM_API_BASE + options.path,
				ok: false,
				status: response.status,
				statusText: '',
				body: safeBody,
			},
			errorReason(response.status, safeBody),
			rate,
		);
	}
}

const MAX_EXPORT_BYTES = 25 * 1024 * 1024;

export function isCsv(contentType: string | null): boolean {
	return /^(?:text|application)\/csv(?:;|$)/i.test(contentType ?? '');
}

export function csvFile(bytes: Uint8Array) {
	const text = new TextDecoder()
		.decode(bytes)
		.replace(PRIVATE_LINK, '[REDACTED]');
	return toFileOutput(new TextEncoder().encode(text), 'text/csv', {
		filename: 'submission-data.csv',
	});
}

async function readExport(response: Response) {
	const reader = response.body?.getReader();
	if (!reader) return csvFile(new Uint8Array());
	const chunks: Uint8Array[] = [];
	let length = 0;
	try {
		for (;;) {
			const chunk = await reader.read();
			if (chunk.done) break;
			length += chunk.value.byteLength;
			if (length > MAX_EXPORT_BYTES) {
				throw new Error(
					'The submission export exceeds the 25 MiB download limit.',
				);
			}
			chunks.push(chunk.value);
		}
		return csvFile(Buffer.concat(chunks, length));
	} finally {
		await reader.cancel().catch(() => {});
	}
}
