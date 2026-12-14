import { setTimeout as delay } from 'node:timers/promises';
import { ApiError, downloadPublicFile, toFileOutput } from 'corsair/http';
import { z } from 'zod';
import { errorRedactor, maskVeedOutput } from './privacy';

export type Method = 'GET' | 'POST';
const base = 'https://api.veed.io';
const maxFileSize = 25 * 1024 * 1024;
const file = z.object({
	url: z.url({ protocol: /^https$/ }),
	file_name: z.string().optional(),
	content_type: z.string().optional(),
	file_size: z.int().nonnegative().optional(),
});

function record(value: unknown): Record<string, unknown> {
	return value && typeof value === 'object' && !Array.isArray(value)
		? (value as Record<string, unknown>)
		: {};
}
function decode(raw: string): unknown {
	if (!raw.trim()) return undefined;
	try {
		return JSON.parse(raw);
	} catch {
		return raw;
	}
}
function nextWait(response: Response, details: unknown[]) {
	const header = response.headers.get('Retry-After');
	if (header && /^\d+$/.test(header)) return Number(header) * 1000;
	if (header) {
		const date = Date.parse(header);
		if (Number.isFinite(date)) return Math.max(0, date - Date.now());
	}
	for (const item of details) {
		const ms = record(item).retry_after_ms;
		if (typeof ms === 'number' && Number.isFinite(ms) && ms >= 0) return ms;
	}
	return undefined;
}
function scrubDiagnostic(text: string, redact: (text: string) => string) {
	// A rejected media input can appear in a diagnostic, including a signed URL.
	return redact(text)
		.replace(/https?:\/\/[^\s"'<>]+/gi, '[REDACTED URL]')
		.slice(0, 1200);
}

export async function requestVeed(
	key: string,
	method: Method,
	path: string,
	body: unknown,
	values: Record<string, unknown>,
) {
	if (!/^[\x21-\x7e]+$/.test(key)) throw new Error('Invalid VEED API key.');
	let waited = 0;
	for (let attempt = 0; ; attempt++) {
		let response: Response;
		try {
			response = await fetch(base + path, {
				method,
				headers: {
					Authorization: `Bearer ${key}`,
					Accept: 'application/json',
					'X-Veed-Store-IO': values.storeIO === true ? '1' : '0',
					...(typeof values.mediaExpirationSeconds === 'number'
						? {
								'X-Veed-Media-Expiration-Seconds': String(
									values.mediaExpirationSeconds,
								),
							}
						: {}),
					...(body === undefined ? {} : { 'Content-Type': 'application/json' }),
				},
				body: body === undefined ? undefined : JSON.stringify(body),
				redirect: 'manual',
				signal: AbortSignal.timeout(30_000),
			});
		} catch {
			throw new Error('VEED connection failed.');
		}
		const raw = await response.text().catch(() => undefined);
		const decoded = decode(raw ?? '');
		if (response.ok) {
			if (raw === undefined)
				throw new Error('Could not read the VEED response.');
			return { status: response.status, value: decoded };
		}
		const error = record(record(decoded).error);
		const details = Array.isArray(error.details) ? error.details : [];
		const retry =
			response.status === 429 ? nextWait(response, details) : undefined;
		const wait = retry ?? 1000 * 2 ** attempt;
		if (
			method === 'GET' &&
			(response.status === 429 || response.status >= 500) &&
			attempt < 3 &&
			waited + wait <= 60_000
		) {
			await delay(wait);
			waited += wait;
			continue;
		}
		const redact = errorRedactor([key], values);
		const safe = (text: unknown) =>
			typeof text === 'string' ? scrubDiagnostic(text, redact) : undefined;
		const code = safe(error.code);
		const message = safe(error.message);
		const detail = details.slice(0, 20).map((item) => {
			const entry = record(item);
			return {
				field: safe(entry.field),
				message: safe(entry.message),
				reason: safe(entry.reason),
			};
		});
		const issue = [
			message,
			code && `(${code})`,
			...detail.map(({ field, message, reason }) =>
				[field, message ?? reason].filter(Boolean).join(': '),
			),
		]
			.filter(Boolean)
			.join(' ');
		throw new ApiError(
			{ method, url: 'VEED API' },
			{
				status: response.status,
				statusText: '',
				ok: false,
				url: base,
				body: {
					code,
					message,
					details: detail,
					requestId: safe(error.request_id),
				},
			},
			`VEED HTTP ${response.status}${issue ? `: ${issue}` : ''}`,
			retry === undefined ? undefined : { retryAfter: retry },
		);
	}
}

export function publicResult(value: unknown, key: string): unknown {
	const masked = maskVeedOutput(value, [key]);
	const redact = errorRedactor([key], {});
	function walk(value: unknown): unknown {
		if (Array.isArray(value)) return value.map(walk);
		if (!value || typeof value !== 'object') return value;
		return Object.fromEntries(
			Object.entries(value)
				.filter(([name]) => name !== 'url' && name !== 'value')
				.map(([name, item]) => [
					name,
					typeof item === 'string' &&
					['message', 'reason', 'field'].includes(name)
						? scrubDiagnostic(item, redact)
						: walk(item),
				]),
		);
	}
	return walk(masked);
}

export async function downloadResult(value: unknown, index: number) {
	const job = record(record(value).data);
	if (job.status !== 'COMPLETED')
		throw new Error('The VEED job has no completed result.');
	const result = record(job.result);
	const sources = Array.isArray(result.files)
		? result.files
		: [result.video ?? result.audio];
	const selected = file.safeParse(sources[index]);
	if (!selected.success)
		throw new Error('VEED returned no result file at that index.');
	if ((selected.data.file_size ?? 0) > maxFileSize)
		throw new Error('The VEED file exceeds the 25 MiB download limit.');
	let downloaded: Awaited<ReturnType<typeof downloadPublicFile>>;
	try {
		downloaded = await downloadPublicFile(selected.data.url, {
			maxBytes: maxFileSize,
			timeoutMs: 60_000,
		});
	} catch (error) {
		const status =
			error instanceof Error
				? /\b(4\d\d|5\d\d)\b/.exec(error.message)?.[1]
				: undefined;
		if (status === '410') throw new Error('The VEED result file has expired.');
		if (status) throw new Error(`VEED result storage returned HTTP ${status}.`);
		if (
			error instanceof Error &&
			/larger|size limit|too large/i.test(error.message)
		)
			throw new Error('The VEED file exceeds the 25 MiB download limit.');
		throw new Error('Could not download the VEED result file.');
	}
	const contentType = downloaded.contentType.startsWith(
		'application/octet-stream',
	)
		? (selected.data.content_type ?? downloaded.contentType)
		: downloaded.contentType;
	if (!/^(audio|video)\//i.test(contentType))
		throw new Error('VEED did not return a media file.');
	return toFileOutput(downloaded.bytes, contentType, {
		maxBytes: maxFileSize,
		filename: (downloaded.filename ?? selected.data.file_name)
			?.split(/[\\/]/)
			.at(-1),
		text: false,
	});
}
