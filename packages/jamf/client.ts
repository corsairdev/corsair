import { AuthMissingError } from 'corsair/core';
import type { ApiRequestOptions } from 'corsair/http';
import { ApiError } from 'corsair/http';
import { z } from 'zod';

export const jamfConnection = z.object({
	origin: z.string(),
	token: z.string().min(1),
});

export type JamfRequest = {
	method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
	path: string;
	pathParameters: Record<string, string>;
	query: Record<string, unknown>;
	body?: unknown;
};

const contact =
	/(?<![\w.%+-])[\w.%+-]{1,64}@[\w.-]{1,253}\.[a-z]{2,63}|\+\d[\d ().-]{5,18}\d|(?<!\w)\(?\d{3}\)?[ .-]\d{3}[ .-]\d{4}(?!\w)/gi;
const vendor =
	/(?<![\w.@-])(?:support@jamf\.com|(?:[\w-]+\.)*jamf\.com|developer\.jamf\.com)(?![\w.-])/gi;

function escapePattern(value: string): string {
	return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function requestValues(input: JamfRequest): string[] {
	const values = Object.values(input.pathParameters);
	for (const [field, value] of Object.entries(input.query)) {
		// Sort expressions and section names are API vocabulary.
		if (field !== 'sort' && field !== 'section' && typeof value === 'string')
			values.push(value);
	}
	if (input.body && typeof input.body === 'object') {
		for (const [field, value] of Object.entries(input.body)) {
			if (
				typeof value === 'string' &&
				(value.length >= 3 || /address|postal/i.test(field))
			)
				values.push(value);
			if (field === 'ids' && Array.isArray(value)) {
				for (const id of value) if (typeof id === 'string') values.push(id);
			}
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
		if (vendorSpans.some(([left, right]) => left <= start && end <= right))
			return;
		ranges.push([start, end]);
	};
	for (const match of value.matchAll(contact))
		mark(match.index, match.index + match[0].length);
	const values = new Set(sensitive);
	const ids = new Set([...values].filter((item) => /^\d+$/.test(item)));
	if (ids.size) {
		for (const match of value.matchAll(
			/(?<![\p{L}\p{N}_])\d+(?![\p{L}\p{N}_])/gu,
		)) {
			if (ids.has(match[0])) mark(match.index, match.index + match[0].length);
		}
	}
	for (const item of values) {
		if (ids.has(item) || item.length > value.length) continue;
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

export function jamfApiError(
	request: Pick<ApiRequestOptions, 'method' | 'url'>,
	response: Response,
	body: unknown,
	sensitive: readonly string[],
): ApiError {
	const top = record(body);
	const clean = (value: unknown) =>
		typeof value === 'string' ? scrub(value, sensitive).trim() : '';
	const errors = (Array.isArray(top?.errors) ? top.errors : [])
		.slice(0, 5)
		.map((entry: unknown) => {
			const detail = record(entry);
			return {
				code: clean(detail?.code),
				field: clean(detail?.field),
				description: clean(detail?.description),
			};
		});
	const diagnostic = errors
		.map((error) =>
			[error.field, error.description, error.code && `(${error.code})`]
				.filter(Boolean)
				.join(' '),
		)
		.filter(Boolean)
		.join(' | ');
	const bodyText = typeof body === 'string' ? body : '';
	// Jamf Pro's overview also documents HTML error pages.
	const htmlReason = /^\s*</.test(bodyText)
		? (bodyText.match(/<(?:p|h1|title)(?:\s[^>]*)?>([^<]+)</i)?.[1] ?? '')
		: bodyText;
	const oauth = [clean(top?.error_description), clean(top?.error)]
		.filter(Boolean)
		.join(' ');
	const reason =
		diagnostic ||
		oauth ||
		clean(top?.message) ||
		clean(htmlReason) ||
		`HTTP ${response.status}`;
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
			body: { errors, reason: reason.slice(0, 500) },
		},
		`Jamf Pro ${response.status}: ${reason.slice(0, 500)}`,
		{ retryAfter: Number.isFinite(delay) ? Math.max(0, delay) : undefined },
	);
}

export async function readJamfBody(response: Response): Promise<unknown> {
	const text = await response.text();
	if (!text.trim()) return undefined;
	try {
		return JSON.parse(text);
	} catch {
		return text;
	}
}

const retryBudget = 60_000;

export async function makeJamfRequest(
	key: string,
	input: JamfRequest,
	invalidateToken?: (token: string) => Promise<void>,
) {
	let connection: unknown;
	try {
		connection = JSON.parse(key);
	} catch {
		throw new AuthMissingError('jamf', 'api_key');
	}
	const parsed = jamfConnection.safeParse(connection);
	if (!parsed.success) throw new AuthMissingError('jamf', 'api_key');
	const { origin, token } = parsed.data;
	const path = input.path.replace(/\{(\w+)\}/g, (_, field: string) =>
		encodeURIComponent(input.pathParameters[field] ?? ''),
	);
	const url = new URL(`/api${path}`, origin);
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
			throw new Error('Could not reach the Jamf Pro API');
		}
		if (response.ok) {
			// Once Jamf has accepted a write, an unreadable response cannot make it safe to replay.
			const body = await readJamfBody(response).catch((error: unknown) => {
				if (input.method === 'GET') throw error;
				return undefined;
			});
			return { status: response.status, body };
		}
		if (response.status === 401) await invalidateToken?.(token);
		const body = await readJamfBody(response).catch(() => undefined);
		const error = jamfApiError(request, response, body, [
			token,
			...requestValues(input),
		]);
		if (response.status !== 429 || attempt >= 3) throw error;
		const wait = error.retryAfter ?? 1000 * 2 ** attempt;
		waited += wait;
		if (waited > retryBudget) throw error;
		await new Promise((resolve) => setTimeout(resolve, wait));
	}
}
