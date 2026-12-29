import { setTimeout as delay } from 'node:timers/promises';
import { AuthMissingError } from 'corsair/core';
import { ApiError, downloadPublicFile, toFileOutput } from 'corsair/http';
import { asErrorRecord, redactProviderText } from './error-detail';

const BASE_URL = 'https://data.api.aviato.co';

export async function tryGetStoredKey(
	getter: () => Promise<string | null | undefined>,
): Promise<string | undefined> {
	try {
		return (await getter()) ?? undefined;
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message)) return;
		throw error;
	}
}

function sanitizeLinks(value: unknown): unknown {
	if (typeof value === 'string') {
		return value.replace(/https?:\/\/[^\s"'<>]+/g, (link) => {
			const url = URL.parse(link);
			if (!url) return link;
			const parameters = [...url.searchParams.keys()].filter((name) =>
				/^(?:access_key|token|signature|x-amz-.*|x-goog-.*|sig|se|sp|sv|sr|st|spr|sip|skt|ske|sks|skv|skoid|sktid)$/i.test(
					name,
				),
			);
			if (!parameters.length) return link;
			for (const name of parameters) url.searchParams.delete(name);
			return url.toString();
		});
	}
	if (Array.isArray(value)) return value.map(sanitizeLinks);
	if (value !== null && typeof value === 'object')
		return Object.fromEntries(
			Object.entries(value).map(([key, item]) => [key, sanitizeLinks(item)]),
		);
	return value;
}

const MAX_EXPORT_BYTES = 25 * 1024 * 1024;

async function downloadExport(value: unknown) {
	const url = typeof value === 'string' ? URL.parse(value) : null;
	if (!url || url.protocol !== 'https:')
		throw new Error('Aviato returned no HTTPS export link');
	// The shared downloader checks DNS and redirects and does not send API credentials.
	const file = await downloadPublicFile(url.href, {
		maxBytes: MAX_EXPORT_BYTES,
		timeoutMs: 60_000,
	}).catch((error: unknown) => {
		// Parser errors may carry the signed URL in their own properties.
		if (
			error instanceof TypeError &&
			'code' in error &&
			error.code === 'ERR_INVALID_URL'
		)
			throw new Error('Aviato storage returned an invalid redirect URL.');
		// Read `message` by shape: a timeout DOMException from another realm is
		// not `instanceof Error` here.
		const message =
			typeof error === 'object' &&
			error !== null &&
			'message' in error &&
			typeof error.message === 'string'
				? error.message
				: '';
		const reason = message
			? message.replace(/https?:\/\/[^\s"'<>]+/gi, '[REDACTED]')
			: 'Aviato could not retrieve the export.';
		throw new Error(reason);
	});
	return toFileOutput(file.bytes, file.contentType, {
		filename: file.filename,
		maxBytes: MAX_EXPORT_BYTES,
	});
}

export async function sendAviato(
	key: string,
	method: 'GET' | 'POST',
	route: string,
	path: string,
	query: URLSearchParams,
	body: Record<string, unknown> | undefined,
	retryAdmission: boolean,
	input: Record<string, unknown>,
	download: boolean,
): Promise<unknown> {
	if (!key) throw new AuthMissingError('aviato', 'api_key');
	if (!/^[\x21-\x7e]+$/.test(key))
		throw new Error('Aviato API key contains invalid characters');
	const url = new URL(path, BASE_URL);
	url.search = query.toString();
	const headers = new Headers({
		Accept: 'application/json',
		Authorization: `Bearer ${key}`,
	});
	if (body) headers.set('Content-Type', 'application/json');

	let retryWaitRemaining = 60_000;

	for (let attempt = 0; ; attempt++) {
		const signal = AbortSignal.timeout(60_000);
		const response = await fetch(url, {
			method,
			headers,
			body: body ? JSON.stringify(body) : undefined,
			redirect: 'manual',
			signal,
		});
		const header = response.headers.get('Retry-After');
		const timestamp = header ? Date.parse(header) : NaN;
		const retryAfter =
			header && /^\d+$/.test(header)
				? Number(header) * 1000
				: Number.isFinite(timestamp)
					? Math.max(0, timestamp - Date.now())
					: undefined;
		const wait = retryAfter ?? 1000 * 2 ** attempt;
		if (
			(response.status === 429 ||
				(response.status === 503 && retryAdmission)) &&
			attempt < 2 &&
			wait <= retryWaitRemaining
		) {
			await response.body?.cancel().catch(() => undefined);
			retryWaitRemaining -= wait;
			await delay(wait);
			continue;
		}
		const text = await response.text();
		let data: unknown;
		try {
			data = JSON.parse(text);
		} catch {
			if (response.ok) {
				throw new Error(
					signal.aborted
						? 'Aviato response timed out'
						: 'Aviato returned invalid JSON',
				);
			}
		}
		if (response.ok)
			return download ? downloadExport(data) : sanitizeLinks(data);
		const message = asErrorRecord(data).message;
		const vendorReason =
			typeof message === 'string'
				? message
				: data === undefined &&
						!response.headers.get('Content-Type')?.includes('text/html')
					? text.trim().slice(0, 300)
					: undefined;
		const detail = vendorReason
			? redactProviderText(key, input, 'aviato.co')(vendorReason)
			: undefined;
		throw new ApiError(
			{ method, url: route },
			{
				url: BASE_URL + route,
				ok: false,
				status: response.status,
				statusText: '',
				body: detail ? { message: detail } : undefined,
			},
			`Aviato HTTP ${response.status}${detail ? `: ${detail}` : ''}`,
			{ retryAfter },
		);
	}
}
