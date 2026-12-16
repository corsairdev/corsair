import { setTimeout as delay } from 'node:timers/promises';
import { ApiError, resolveFileInput, toFileOutput } from 'corsair/http';
import type { ContentdripsContext } from './index';
import { cleanVendorOutput, errorRedactor } from './privacy';

type Request = {
	method: 'GET' | 'POST';
	path: string;
	body: unknown;
	values: Record<string, unknown>;
	downloadPage?: number;
};

function record(value: unknown): Record<string, unknown> {
	return value && typeof value === 'object' && !Array.isArray(value)
		? (value as Record<string, unknown>)
		: {};
}

function retryDelay(response: Response, attempt: number) {
	const header = response.headers.get('Retry-After');
	if (header !== null) {
		const seconds = +header;
		const wait = Number.isFinite(seconds)
			? seconds * 1_000
			: Date.parse(header) - Date.now();
		return Number.isFinite(wait) ? Math.max(0, wait) : undefined;
	}
	return response.status === 429 ? undefined : 1000 * 2 ** attempt;
}

function exportUrl(value: unknown) {
	if (typeof value !== 'string' || value.includes('[REDACTED]'))
		return undefined;
	try {
		const url = new URL(value);
		if (url.protocol === 'https:' && !url.username && !url.password)
			return value;
	} catch {
		return;
	}
}

async function downloadResult(data: unknown, page: number) {
	const addresses = record(data).export_url;
	const candidate = exportUrl(
		Array.isArray(addresses)
			? addresses[page - 1]
			: page === 1
				? addresses
				: undefined,
	);
	if (!candidate)
		throw new Error('No ContentDrips export is available for that page.');
	try {
		const file = await resolveFileInput(
			{ url: candidate },
			{ maxBytes: 25 * 1024 * 1024 },
		);
		return toFileOutput(file.bytes, file.contentType);
	} catch {
		throw new Error('ContentDrips could not download the export.');
	}
}

export async function requestContentdrips(
	ctx: ContentdripsContext,
	request: Request,
) {
	const { method, body, values } = request;
	const key = ctx.key;
	if (!/^[\x21-\x7e]+$/.test(key))
		throw new Error('Invalid ContentDrips credential.');
	const url = new URL(request.path, 'https://generate.contentdrips.com');
	const headers = new Headers({
		Accept: 'application/json',
		'Content-Type': 'application/json',
		Authorization: `Bearer ${key}`,
	});
	const retryable = method === 'GET';
	let response: Response;
	let waited = 0;
	for (let attempt = 0; ; attempt++) {
		try {
			response = await fetch(url, {
				method,
				headers,
				body: body === undefined ? undefined : JSON.stringify(body),
				signal: AbortSignal.timeout(30_000),
				redirect: 'manual',
			});
		} catch {
			const wait = 1000 * 2 ** attempt;
			if (attempt >= 3 || !retryable || waited + wait > 20_000)
				throw new Error('ContentDrips request failed.');
			await delay(wait);
			waited += wait;
			continue;
		}
		if (
			attempt >= 3 ||
			(response.status !== 429 && (!retryable || response.status < 500))
		)
			break;
		const wait = retryDelay(response, attempt);
		if (wait === undefined || waited + wait > 20_000) break;
		await response.body?.cancel().catch(() => undefined);
		await delay(wait);
		waited += wait;
	}
	let raw: string;
	try {
		raw = await response.text();
	} catch {
		if (response.ok && method !== 'GET') {
			return {
				status: response.status,
				value: undefined,
				bodyUnavailable: true,
			};
		}
		if (response.ok)
			throw new Error('ContentDrips response body could not be read.');
		raw = '';
	}
	let data: unknown;
	if (raw.trim()) {
		try {
			data = JSON.parse(raw);
		} catch {
			data = raw;
		}
	}
	if (response.ok) {
		if (request.downloadPage !== undefined)
			return {
				status: response.status,
				value: await downloadResult(data, request.downloadPage),
			};
		const value = cleanVendorOutput(data, [key]);
		if (!request.path.endsWith('/result'))
			return { status: response.status, value };
		const result = record(value);
		const addresses = result.export_url;
		if (!addresses) return { status: response.status, value };
		const visible = Array.isArray(addresses)
			? addresses.map((address) => exportUrl(address) ?? null)
			: (exportUrl(addresses) ?? null);
		return {
			status: response.status,
			value: { ...result, export_url: visible },
		};
	}
	const scrub = errorRedactor([key], values);
	const text = (v: unknown) =>
		typeof v === 'string' || typeof v === 'number'
			? scrub(String(v)).slice(0, 4096)
			: undefined;
	const info = record(data);
	const error = record(info.error);
	const bodyErrors = Array.isArray(info.errors) ? info.errors : [];
	const details = bodyErrors.slice(0, 20).map((value: unknown) => {
		const item = record(value);
		return {
			code: text(item.code),
			message: text(item.message) ?? text(item.detail) ?? text(value),
		};
	});
	const code = text(info.error) ?? text(error.code) ?? text(info.code);
	const message =
		text(info.message) ??
		text(error.message) ??
		text(info.error_description) ??
		text(data);
	const reason = [
		code,
		message,
		...details.map((item) =>
			[item.code, item.message].filter(Boolean).join(' '),
		),
	]
		.filter(Boolean)
		.join(' ');
	throw new ApiError(
		{
			method,
			url: new URL(
				url.pathname.replace(/\/job\/[^/]+/, '/job/{jobId}'),
				url.origin,
			).pathname,
		},
		{
			status: response.status,
			statusText: '',
			ok: false,
			url: url.origin,
			body: { error: { code, message }, errors: details },
		},
		`ContentDrips HTTP ${response.status}${reason ? `: ${reason}` : ''}`,
		{
			retryAfter: response.status === 429 ? retryDelay(response, 0) : undefined,
		},
	);
}
