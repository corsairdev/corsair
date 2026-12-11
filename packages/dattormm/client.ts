import type { ApiRequestOptions } from 'corsair/http';
import { ApiError } from 'corsair/http';
import { decodeDattoRmmConnection } from './auth';

export type DattoRmmRequest = {
	method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
	path: string;
	pathParameters: Record<string, string>;
	query: Record<string, unknown>;
	body?: unknown;
};

const contact =
	/(?<![\w.%+-])[\w.%+-]{1,64}@[\w.-]{1,253}\.[a-z]{2,63}|\+\d[\d ().-]{5,18}\d|(?<!\w)\(?\d{3}\)?[ .-]\d{3}[ .-]\d{4}(?!\w)/gi;
const vendor =
	/(?<![\w.@-])(?:support@datto[.]com|(?:[\w-]+[.])*datto[.]com)(?![\w.-])/gi;

function escapePattern(value: string): string {
	return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function requestValues(input: DattoRmmRequest): string[] {
	const values = [
		...Object.values(input.pathParameters),
		...Object.entries(input.query).flatMap(([field, value]) =>
			/^(siteName|operatingSystem)$/.test(field) && typeof value === 'string'
				? [value]
				: [],
		),
	];
	if (input.body && typeof input.body === 'object') {
		for (const [field, value] of Object.entries(input.body)) {
			if (
				!/^(type|sort|order|action)$/.test(field) &&
				typeof value === 'string' &&
				value.length >= 3
			)
				values.push(value);
		}
	}
	return values;
}

function scrub(value: string, sensitive: readonly string[]): string {
	const vendorSpans = [...value.matchAll(vendor)].map(
		({ 0: match, index }) => [index, index + match.length] as const,
	);
	const ranges: [number, number][] = [];
	const mark = (start: number, end: number) => {
		let low = 0;
		let high = vendorSpans.length;
		while (low < high) {
			const mid = Math.floor((low + high) / 2);
			const span = vendorSpans[mid];
			if (span && span[0] <= start) low = mid + 1;
			else high = mid;
		}
		const span = vendorSpans[low - 1];
		if (span && end <= span[1]) return;
		ranges.push([start, end]);
	};
	for (const match of value.matchAll(contact))
		mark(match.index, match.index + match[0].length);
	for (const item of new Set(sensitive)) {
		// Empty or punctuation-only input can never enter the matching loop.
		if (!/[\p{L}\p{N}]/u.test(item)) continue;
		const encoded = encodeURIComponent(item.toWellFormed());
		for (const spelling of new Set([
			item,
			encoded,
			encoded.replaceAll('%20', '+'),
		])) {
			const pattern = escapePattern(spelling);
			const expression =
				spelling.length < 6
					? `(?<![\\p{L}\\p{N}_])${pattern}(?![\\p{L}\\p{N}_])`
					: pattern;
			for (const match of value.matchAll(new RegExp(expression, 'gu')))
				mark(match.index, match.index + match[0].length);
		}
	}
	ranges.sort(([a], [b]) => a - b);
	let output = '';
	let cursor = 0;
	for (const [start, end] of ranges) {
		if (start >= cursor) output += `${value.slice(cursor, start)}[REDACTED]`;
		cursor = Math.max(cursor, end);
	}
	return output + value.slice(cursor);
}

function record(value: unknown): Record<string, unknown> | undefined {
	return typeof value === 'object' && value !== null && !Array.isArray(value)
		? (value as Record<string, unknown>)
		: undefined;
}

export function dattormmApiError(
	request: Pick<ApiRequestOptions, 'method' | 'url'>,
	response: Response,
	body: unknown,
	sensitive: readonly string[],
): ApiError {
	const top = record(body);
	const clean = (value: unknown) =>
		typeof value === 'string' ? scrub(value, sensitive).trim() : '';
	const code =
		typeof top?.code === 'number'
			? top.code
			: clean(top?.errorCode ?? top?.error ?? top?.code);
	const reasonText =
		clean(top?.message ?? top?.error_description) ||
		(typeof body === 'string' && !body.trimStart().startsWith('<')
			? clean(body)
			: '') ||
		`HTTP ${response.status}`;
	const reason = code ? `${reasonText} (${code})` : reasonText;
	const header = response.headers.get('Retry-After');
	const delay =
		header && /^\d+$/.test(header)
			? Number(header) * 1000
			: header
				? Date.parse(header) - Date.now()
				: NaN;
	return new ApiError(
		request,
		{
			url: request.url,
			status: response.status,
			statusText: '',
			ok: false,
			body: { code, reason: reason.slice(0, 500) },
		},
		`Datto RMM ${response.status}: ${reason.slice(0, 500)}`,
		{ retryAfter: Number.isFinite(delay) ? Math.max(0, delay) : undefined },
	);
}

export async function readDattoRmmBody(response: Response): Promise<unknown> {
	const text = await response.text();
	if (!text.trim()) return undefined;
	try {
		return JSON.parse(text);
	} catch {
		return text;
	}
}

const retryBudget = 60_000;

export async function makeDattoRmmRequest(
	key: string,
	input: DattoRmmRequest,
	invalidate?: (token: string) => Promise<void>,
) {
	const { token, origin } = decodeDattoRmmConnection(key);

	const path = input.path.replace(/\{(\w+)\}/g, (_, field: string) =>
		encodeURIComponent(input.pathParameters[field] ?? ''),
	);
	const url = new URL(path, origin);
	for (const [field, value] of Object.entries(input.query)) {
		for (const item of Array.isArray(value) ? value : [value])
			url.searchParams.append(field, String(item));
	}
	const headers = new Headers({
		accept: 'application/json',
		authorization: `Bearer ${token}`,
	});
	if (input.body !== undefined) headers.set('content-type', 'application/json');
	const request = { method: input.method, url: input.path };
	let waited = 0;
	for (let attempt = 0; ; attempt++) {
		let response: Response;
		try {
			response = await fetch(url, {
				method: input.method,
				headers,
				body: input.body === undefined ? undefined : JSON.stringify(input.body),
				redirect: 'error',
				signal: AbortSignal.timeout(30_000),
			});
		} catch {
			throw new Error('Could not reach the Datto RMM API');
		}
		const body = await readDattoRmmBody(response).catch((error: unknown) => {
			if (response.ok && input.method === 'GET') throw error;
			return undefined;
		});
		if (response.ok) return { status: response.status, body };
		const error = dattormmApiError(request, response, body, [
			token,
			...requestValues(input),
		]);

		if (response.status === 401) await invalidate?.(token);
		if (input.method !== 'GET' || response.status !== 429 || attempt >= 3)
			throw error;
		// Datto recommends waiting one request-rate window when throttled.
		// https://rmm.datto.com/help/en/Content/2SETUP/APIv2.htm
		const wait = error.retryAfter ?? 60_000;
		waited += wait;
		if (waited > retryBudget) throw error;
		await new Promise((resolve) => setTimeout(resolve, wait));
	}
}
