import { setTimeout as delay } from 'node:timers/promises';
import { AuthMissingError } from 'corsair/core';
import { ApiError, downloadPublicFile, toFileOutput } from 'corsair/http';
import { asErrorRecord, redactProviderText } from './error-detail';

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

function retryAfterMs(value: string | null): number | undefined {
	if (!value) return undefined;
	if (/^\d+$/.test(value)) return Number(value) * 1000;
	const date = Date.parse(value);
	return Number.isFinite(date) ? Math.max(date - Date.now(), 0) : undefined;
}

function providerError(
	body: unknown,
	key: string,
	sent: Record<string, unknown>,
) {
	const record = asErrorRecord(body);
	const error = asErrorRecord(record.error);
	const scrub = redactProviderText(key, sent, 'clearout.io');
	const strings = (value: unknown) =>
		Array.isArray(value)
			? value.filter((entry): entry is string => typeof entry === 'string')
			: [];
	const detail = error.message ?? record.message;
	const message = typeof detail === 'string' ? scrub(detail) : undefined;
	const reasons = Array.isArray(error.reasons)
		? error.reasons.map((reason: unknown) => {
				const value = asErrorRecord(reason);
				return {
					field: Array.isArray(value.field)
						? value.field.filter(
								(part): part is string | number =>
									typeof part === 'string' || typeof part === 'number',
							)
						: [],
					location:
						typeof value.location === 'string' ? value.location : undefined,
					messages: strings(value.messages).map(scrub),
					types: strings(value.types),
				};
			})
		: undefined;
	return { message, reasons };
}

export function sanitizeClearoutLinks(value: unknown): unknown {
	if (typeof value === 'string') {
		return value.replace(/https?:\/\/[^\s"'<>]+/g, (link) => {
			const url = URL.parse(link);
			if (!url) return link;
			const params = [...url.searchParams.keys()].filter((name) =>
				/^(?:access_key|token|signature|x-amz-.*)$/i.test(name),
			);
			if (!params.length) return link;
			for (const name of params) url.searchParams.delete(name);
			return url.toString();
		});
	}
	if (Array.isArray(value)) return value.map(sanitizeClearoutLinks);
	if (typeof value === 'object' && value !== null)
		return Object.fromEntries(
			Object.entries(value).map(([key, item]) => [
				key,
				sanitizeClearoutLinks(item),
			]),
		);
	return value;
}

const CLEAROUT_HOST = 'https://api.clearout.io';

type ClearoutRequest = {
	method: 'GET' | 'POST';
	path: string;
	query: URLSearchParams;
	body: Record<string, unknown> | FormData | undefined;
	input: Record<string, unknown>;
	echoInput: Record<string, unknown>;
	download: boolean;
};

export function clearoutOrigin(value: string | undefined): string {
	if (!value) return CLEAROUT_HOST;
	let origin: URL;
	try {
		origin = new URL(value);
	} catch {
		throw new Error(
			'Use the HTTPS Clearout API origin from the account dashboard',
		);
	}
	if (
		origin.protocol !== 'https:' ||
		origin.username ||
		origin.password ||
		origin.port ||
		origin.search ||
		origin.hash ||
		!['/', '/v2', '/v2/'].includes(origin.pathname) ||
		!/^api(?:\.[a-z]{2})?\.clearout\.io$/.test(origin.hostname)
	)
		throw new Error(
			'Use the HTTPS Clearout API origin from the account dashboard',
		);
	return origin.origin;
}

function readServiceError(data: unknown) {
	if (typeof data !== 'object' || data === null || !('error' in data))
		return undefined;
	const nested = data.error;
	if (typeof nested !== 'object' || nested === null) return undefined;
	if (!('code' in nested)) return undefined;
	return typeof nested.code === 'number' ||
		(typeof nested.code === 'string' && /^\d+$/.test(nested.code))
		? Number(nested.code)
		: undefined;
}

const MAX_EXPORT_BYTES = 25 * 1024 * 1024;

async function downloadExport(value: unknown) {
	const url = typeof value === 'string' ? URL.parse(value) : null;
	if (!url || url.protocol !== 'https:')
		throw new Error('Clearout returned no HTTPS export link');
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
			throw new Error('Clearout storage returned an invalid redirect URL.');
		const reason =
			error instanceof Error
				? error.message.replace(/https?:\/\/[^\s"'<>]+/gi, '[REDACTED]')
				: 'Clearout could not retrieve the export.';

		if (/^The file is larger than the \d+ MB limit\.$/.test(reason))
			throw new Error(
				reason + ' Download it from My Activities in the Clearout app.',
			);
		throw new Error(reason);
	});
	return toFileOutput(file.bytes, file.contentType, {
		filename: file.filename,
		maxBytes: MAX_EXPORT_BYTES,
	});
}

export async function sendClearout(
	key: string,
	base: string,
	request: ClearoutRequest,
): Promise<{ status: number; data: unknown; landed?: true }> {
	const isAutocomplete = request.path === '/public/companies/autocomplete';
	if (!isAutocomplete && !key)
		throw new AuthMissingError('clearout', 'api_key');
	if (!isAutocomplete && !/^[\x21-\x7e]+$/.test(key))
		throw new Error('Clearout API key contains invalid characters');
	const url = new URL(request.path, base);
	url.search = request.query.toString();
	const headers = new Headers({
		Accept: 'application/json',
		...(!isAutocomplete ? { Authorization: `Bearer ${key}` } : {}),
	});

	let body: RequestInit['body'];
	if (request.body instanceof FormData) body = request.body;
	else if (request.body !== undefined) {
		headers.set('Content-Type', 'application/json');
		body = JSON.stringify(request.body);
	}
	const timeout =
		typeof request.input.timeout === 'number' ? request.input.timeout : 130_000;
	let retryWaitRemaining = 60_000;
	for (let attempt = 0; ; attempt++) {
		const response = await fetch(url, {
			method: request.method,
			headers,
			body,
			redirect: 'manual',
			signal: AbortSignal.timeout(
				Math.max(1000, Math.min(timeout, 180_000)) + 5000,
			),
		});
		const reset = response.headers.get('x-ratelimit-reset');
		const resetSeconds =
			reset !== null && /^\d+$/.test(reset) ? Number(reset) : undefined;
		const resetWait =
			resetSeconds === undefined
				? undefined
				: resetSeconds >= 1_000_000_000
					? Math.max(0, resetSeconds * 1000 - Date.now())
					: resetSeconds * 1000;
		const retryAfter =
			retryAfterMs(response.headers.get('Retry-After')) ?? resetWait;
		const wait = retryAfter ?? 1000 * 2 ** attempt;
		if (response.status === 429 && attempt < 3 && wait <= retryWaitRemaining) {
			await response.body?.cancel().catch(() => undefined);
			retryWaitRemaining -= wait;
			await delay(wait);
			continue;
		}
		const text = await response.text().catch(() => '');
		let data: unknown;
		try {
			data = JSON.parse(text);
		} catch {
			data = undefined;
		}
		const code = readServiceError(data);
		const accountedFailure =
			typeof data === 'object' &&
			data !== null &&
			'status' in data &&
			(data.status === 'error' ||
				data.status === 'failed' ||
				data.status === 'failure');
		if (response.ok && !accountedFailure) {
			if (data === undefined) {
				// A write Clearout accepted has landed (a bulk start has already
				// spent credits): report it instead of an error that invites a
				// second upload (Y90). Signed links are stripped as usual (Y110).
				if (request.method !== 'GET')
					return {
						status: response.status,
						data: sanitizeClearoutLinks(text.slice(0, 2000)),
						landed: true,
					};
				throw new Error('Clearout returned invalid JSON');
			}
			return {
				status: response.status,
				data: request.download
					? await downloadExport(asErrorRecord(asErrorRecord(data).data).url)
					: sanitizeClearoutLinks(data),
			};
		}
		const status = response.ok ? (code === 1030 ? 429 : 400) : response.status;
		const { message, reasons } = providerError(data, key, request.echoInput);
		const reason = [
			message,
			...(reasons ?? []).flatMap((item) => item.messages),
		]
			.filter(Boolean)
			.join(': ');
		const additionalInfo = asErrorRecord(
			asErrorRecord(asErrorRecord(data).error).additional_info,
		);
		const queueId = additionalInfo.queue_id;
		const queued =
			status === 524 &&
			request.path === '/v2/email_finder/instant' &&
			request.input.queue !== false &&
			typeof queueId === 'string' &&
			queueId.length <= 256 &&
			/^[A-Za-z0-9_-]+$/.test(queueId) &&
			queueId !== key;
		const requiredCredits = additionalInfo.required_credits;
		const billing =
			status === 402 &&
			typeof requiredCredits === 'number' &&
			Number.isFinite(requiredCredits)
				? { required_credits: requiredCredits }
				: undefined;
		throw new ApiError(
			{ method: request.method, url: request.path },
			{
				url: base + request.path,
				ok: false,
				status,
				statusText: '',
				body: {
					...(code !== undefined ? { code } : {}),
					...(message ? { message } : {}),
					...(reasons ? { reasons } : {}),
					...(queued
						? { additional_info: { queue_id: queueId } }
						: billing
							? { additional_info: billing }
							: {}),
				},
			},
			`Clearout HTTP ${status}${reason ? `: ${reason}` : ''}${code !== undefined ? ` (code ${code})` : ''}${billing ? `, requires ${billing.required_credits} credits` : ''}`,
			{ retryAfter },
		);
	}
}
