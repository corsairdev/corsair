import https from 'node:https';
import { Readable } from 'node:stream';
import { AuthMissingError } from 'corsair/core';
import type { ApiRequestOptions } from 'corsair/http';
import { ApiError } from 'corsair/http';
import { XMLParser } from 'fast-xml-parser';
import { z } from 'zod';

export const serviceVersion = '2024-08-04';
export const maxBlobBytes = 25 * 1024 * 1024;
const credentials = z.object({
	accountName: z.string().regex(/^[a-z0-9]{3,24}$/),
	token: z.string().min(1),
});
const parser = new XMLParser({
	ignoreAttributes: false,
	parseTagValue: false,
	trimValues: false,
});

export type AzureBlobRequest = {
	method: 'GET' | 'HEAD' | 'PUT' | 'DELETE';
	route: string;
	path: string;
	query?: Record<string, string | number | undefined>;
	headers?: Record<string, string | undefined>;
	body?: string | Uint8Array<ArrayBuffer>;
	rawDownload?: boolean;
};

export function parseXml(value: string): unknown {
	// Service replies require no document types or defined entities.
	if (/<!DOCTYPE|<!ENTITY/i.test(value))
		throw new Error('Unexpected XML declaration in Azure Storage response');
	return parser.parse(value);
}

export function objectOf(value: unknown): Record<string, unknown> {
	return value !== null && typeof value === 'object' && !Array.isArray(value)
		? (value as Record<string, unknown>)
		: {};
}

export function encodeBlobName(name: string): string {
	return name
		.split('/')
		.map((segment) => encodeURIComponent(segment))
		.join('/');
}

export async function readBounded(
	response: Response,
	maximum: number,
): Promise<Buffer> {
	const length = Number(response.headers.get('content-length'));
	if (length > maximum) {
		await response.body?.cancel();
		throw new Error(
			`Azure Blob Storage response exceeds the ${maximum} byte limit`,
		);
	}
	const source = response.body?.getReader();
	if (!source) return Buffer.alloc(0);
	const chunks: Uint8Array[] = [];
	let size = 0;
	try {
		for (;;) {
			const chunk = await source.read();
			if (chunk.done) break;
			size += chunk.value.byteLength;
			if (size > maximum) {
				await source.cancel();
				throw new Error(
					`Azure Blob Storage response exceeds the ${maximum} byte limit`,
				);
			}
			chunks.push(chunk.value);
		}
		return Buffer.concat(chunks, size);
	} finally {
		source.releaseLock();
	}
}

function scrub(value: string, secrets: readonly string[]): string {
	const redacted = '[REDACTED]';
	const spans = [
		...value.matchAll(
			/(?<![\w.@-])(?:support@microsoft\.com|(?:[\w-]+\.)+microsoft\.com)(?![\w.-])/gi,
		),
	].map((match) => [match.index, match.index + match[0].length]);
	const marks: [number, number][] = [];
	const record = (index: number, length: number) => {
		if (
			!spans.some(
				([start, end]) =>
					start !== undefined &&
					end !== undefined &&
					start <= index &&
					index + length <= end,
			)
		)
			marks.push([index, index + length]);
	};
	const contacts =
		/(?<![\w.%+-])[\w.%+-]{1,64}@[\w.-]{1,253}\.[a-z]{2,63}|\+\d[\d ().-]{5,18}\d|(?<!\w)\(?\d{3}\)?[ .-]\d{3}[ .-]\d{4}(?!\w)/gi;
	for (const match of value.matchAll(contacts))
		record(match.index, match[0].length);
	for (const secret of new Set(secrets)) {
		if (!/[\p{L}\p{N}]/u.test(secret)) continue;
		const encoded = encodeURIComponent(secret);
		for (const spelling of new Set([
			secret,
			encoded,
			encoded.replaceAll('%20', '+'),
		])) {
			const escaped = spelling.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
			const pattern =
				spelling.length < 6
					? `(?<![\\p{L}\\p{N}_])${escaped}(?![\\p{L}\\p{N}_])`
					: escaped;
			for (const match of value.matchAll(new RegExp(pattern, 'gu')))
				record(match.index, match[0].length);
		}
	}
	marks.sort(([a], [b]) => a - b);
	let output = '';
	let cursor = 0;
	for (const [start, end] of marks) {
		if (start >= cursor) output += value.slice(cursor, start) + redacted;
		cursor = Math.max(cursor, end);
	}
	return output + value.slice(cursor);
}

export function azureBlobError(
	request: { method: ApiRequestOptions['method']; url: string },
	response: Response,
	content: unknown,
	sensitive: readonly string[],
): ApiError {
	const top = objectOf(content);
	const error = objectOf(top.Error);
	const rawCode =
		error.Code ?? top.error ?? response.headers.get('x-ms-error-code');
	const rawReason = error.Message ?? top.error_description ?? top.message;
	const code = typeof rawCode === 'string' ? scrub(rawCode, sensitive) : '';
	const reason =
		typeof rawReason === 'string'
			? scrub(
					rawReason.replace(/(?:\r?\n)(?:RequestId|Time):.*$/gm, ''),
					sensitive,
				).slice(0, 500)
			: `HTTP ${response.status}`;
	const retry = response.headers.get('Retry-After');
	const wait =
		retry && /^\d+$/.test(retry)
			? Number(retry) * 1000
			: retry
				? Date.parse(retry) - Date.now()
				: NaN;
	return new ApiError(
		request,
		{
			url: request.url,
			status: response.status,
			statusText: '',
			ok: false,
			body: { code, message: reason },
		},
		`Azure Blob Storage ${response.status}: ${reason}${code ? ` (${code})` : ''}`,
		{ retryAfter: Number.isFinite(wait) ? Math.max(wait, 0) : undefined },
	);
}

// Fetch decodes Content-Encoding. Get Blob must return the stored wire bytes
// so that content length, range and the returned file agree.
function rawBlobDownload(
	url: URL,
	headers: Headers,
	signal: AbortSignal,
): Promise<Response> {
	return new Promise((resolve, reject) => {
		const request = https.get(
			url,
			{ headers: Object.fromEntries(headers), signal },
			(message) => {
				const status = message.statusCode ?? 502;
				const responseHeaders = new Headers();
				for (const [name, values] of Object.entries(message.headers)) {
					for (const value of typeof values === 'string'
						? [values]
						: (values ?? []))
						responseHeaders.append(name, value);
				}
				if (status === 204 || status === 205 || status === 304) {
					message.resume();
					resolve(new Response(null, { status, headers: responseHeaders }));
					return;
				}
				const stream = Readable.toWeb(message) as ReadableStream<Uint8Array>;
				resolve(new Response(stream, { status, headers: responseHeaders }));
			},
		);
		request.once('error', reject);
	});
}

export async function azureBlobRequest(
	key: string,
	input: AzureBlobRequest,
): Promise<Response> {
	let connection: unknown;
	try {
		connection = JSON.parse(key);
	} catch {
		throw new AuthMissingError('azureblobstorage', 'api_key');
	}
	const parsed = credentials.safeParse(connection);
	if (!parsed.success)
		throw new AuthMissingError('azureblobstorage', 'api_key');
	const { accountName, token } = parsed.data;
	const url = new URL(
		input.path,
		`https://${accountName}.blob.core.windows.net`,
	);
	for (const [name, value] of Object.entries(input.query ?? {})) {
		if (value !== undefined) url.searchParams.set(name, String(value));
	}
	const headers = new Headers({
		'x-ms-version': serviceVersion,
		authorization: `Bearer ${token}`,
	});
	for (const [name, value] of Object.entries(input.headers ?? {})) {
		if (value !== undefined) headers.set(name, value);
	}
	const sensitive = [
		token,
		...input.path
			.split('/')
			.flatMap((part) => (part ? [decodeURIComponent(part)] : [])),
		...Object.entries(input.query ?? {})
			.filter(([name]) =>
				['marker', 'prefix', 'versionid', 'snapshot'].includes(name),
			)
			.flatMap(([, value]) => (typeof value === 'string' ? [value] : [])),
		...Object.entries(input.headers ?? {})
			.filter(([name]) => name.startsWith('x-ms-meta-'))
			.flatMap(([, value]) => (value === undefined ? [] : [value])),
	];
	let spent = 0;
	for (let attempt = 0; ; attempt++) {
		let response: Response;
		try {
			const signal = AbortSignal.timeout(30_000);
			response = input.rawDownload
				? await rawBlobDownload(url, headers, signal)
				: await fetch(url, {
						method: input.method,
						headers,
						body: input.body,
						redirect: 'error',
						signal,
					});
		} catch {
			throw new Error('Could not reach Azure Blob Storage');
		}
		if (response.ok) return response;
		const content = await readBounded(response, 64 * 1024)
			.then((body) => parseXml(body.toString('utf8')))
			.catch(() => undefined);
		const error = azureBlobError(
			{ method: input.method, url: input.route },
			response,
			content,
			sensitive,
		);
		if (response.status !== 429 || attempt >= 3) throw error;
		const delay = error.retryAfter ?? 1000 * 2 ** attempt;
		spent += delay;
		if (spent > 60_000) throw error;
		await new Promise((resolve) => setTimeout(resolve, delay));
	}
}
