import { AuthMissingError } from 'corsair/core';
import type { ApiRequestOptions } from 'corsair/http';
import { ApiError } from 'corsair/http';

export type AutodeskRequest = {
	method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
	path: string;
	pathParameters: Record<string, string>;
	query: Record<string, unknown>;
	body?: unknown;
};

const contact =
	/(?<![\w.%+-])[\w.%+-]{1,64}@[\w.-]{1,253}\.[a-z]{2,63}|\+\d[\d ().-]{5,18}\d|(?<!\w)\(?\d{3}\)?[ .-]\d{3}[ .-]\d{4}(?!\w)/gi;
const vendor =
	/(?<![\w.@-])(?:support@autodesk[.]com|(?:[\w-]+[.])*autodesk[.]com)(?![\w.-])/gi;

function escapePattern(value: string): string {
	return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function requestValues(input: AutodeskRequest): string[] {
	const sent = [...Object.values(input.pathParameters)];
	const data = record(record(input.body)?.data);
	const attributes = record(data?.attributes);
	for (const field of ['name', 'displayName']) {
		const value = attributes?.[field];
		if (typeof value === 'string') sent.push(value);
	}
	const parentLink = record(record(data?.relationships)?.parent);
	const parent = record(parentLink?.data);
	if (typeof parent?.id === 'string') sent.push(parent.id);
	return sent;
}

function scrub(value: string, sensitive: readonly string[]): string {
	const vendorSpans = [...value.matchAll(vendor)].map(
		({ 0: match, index }) => [index, index + match.length] as const,
	);
	const ranges: [number, number][] = [];
	const mark = (start: number, end: number) => {
		if (vendorSpans.some(([left, right]) => left <= start && end <= right))
			return;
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

export function autodeskApiError(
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
			: clean(top?.error_code ?? top?.code ?? top?.error);
	const errors = Array.isArray(top?.errors)
		? top.errors.slice(0, 5).map((value: unknown) => {
				const item = record(value);
				return {
					title: clean(item?.title),
					detail: clean(item?.detail),
					code: clean(item?.code),
				};
			})
		: [];
	const details = errors
		.map(({ title, detail, code }) =>
			[title, detail, code].filter(Boolean).join(': '),
		)
		.filter(Boolean)
		.join(' | ');
	const reasonText =
		details ||
		clean(top?.error_description ?? top?.message) ||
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
			body: { code, errors, reason: reason.slice(0, 500) },
		},
		`Autodesk ${response.status}: ${reason.slice(0, 500)}`,
		{ retryAfter: Number.isFinite(delay) ? Math.max(0, delay) : undefined },
	);
}

export async function readAutodeskBody(response: Response): Promise<unknown> {
	const text = await response.text();
	if (!text.trim()) return undefined;
	try {
		return JSON.parse(text);
	} catch {
		return text;
	}
}

const retryBudget = 60_000;

export async function makeAutodeskRequest(
	token: string,
	input: AutodeskRequest,
) {
	if (!token) throw new AuthMissingError('autodesk', 'api_key');

	// Match the SDK's encoded URNs, including version IDs with a query-like suffix.
	// https://github.com/autodesk-platform-services/aps-sdk-node/blob/main/datamanagement/source/api/versionsApi.ts#L143-L144
	const path = input.path.replace(/\{(\w+)\}/g, (_, field: string) =>
		encodeURIComponent(input.pathParameters[field] ?? ''),
	);
	const url = new URL(path, 'https://developer.api.autodesk.com');
	// https://github.com/autodesk-platform-services/aps-sdk-node/blob/main/datamanagement/source/api/foldersApi.ts#L227-L232
	const pageFields: Record<string, string> = {
		pageNumber: 'page[number]',
		pageLimit: 'page[limit]',
	};
	for (const [field, value] of Object.entries(input.query)) {
		for (const item of Array.isArray(value) ? value : [value])
			url.searchParams.append(pageFields[field] ?? field, String(item));
	}
	const headers = new Headers({
		accept: 'application/json',
		authorization: `Bearer ${token}`,
	});
	if (input.body !== undefined)
		headers.set('content-type', 'application/vnd.api+json');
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
			throw new Error('Could not reach the Autodesk API');
		}
		const body = await readAutodeskBody(response).catch((error: unknown) => {
			if (response.ok && input.method === 'GET') throw error;
			return undefined;
		});
		if (response.ok) return { status: response.status, body };
		const error = autodeskApiError(request, response, body, [
			token,
			...requestValues(input),
		]);

		if (input.method !== 'GET' || response.status !== 429 || attempt >= 3)
			throw error;
		const wait = error.retryAfter ?? 1000 * 2 ** attempt;
		waited += wait;
		if (waited > retryBudget) throw error;
		await new Promise((resolve) => setTimeout(resolve, wait));
	}
}
