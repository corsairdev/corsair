import { setTimeout as delay } from 'node:timers/promises';
import { AuthMissingError } from 'corsair/core';
import { ApiError, downloadPublicFile, toFileOutput } from 'corsair/http';
import { asErrorRecord, redactProviderText } from './error-detail';

const BASE_URL = 'https://api.sumble.com';
const CONVERSATION_ROUTE = '/v9/conversations/{conversation_id}';
const FILE_LIMIT = 16 * 1024 * 1024;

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

function retryAfterMs(header: string | null) {
	if (!header) return undefined;
	if (/^\d+$/.test(header)) return Number(header) * 1000;
	const timestamp = Date.parse(header);
	return Number.isFinite(timestamp)
		? Math.max(0, timestamp - Date.now())
		: undefined;
}

function conversationFiles(message: unknown) {
	const { files } = asErrorRecord(message);
	return Array.isArray(files) ? files.map(asErrorRecord) : [];
}

function sanitizeResponse(value: unknown, keepFileMetadata = false): unknown {
	if (Array.isArray(value))
		return value.map((item) => sanitizeResponse(item, keepFileMetadata));
	if (typeof value !== 'object' || value === null) return value;
	return Object.fromEntries(
		Object.entries(value).flatMap<[string, unknown]>(([key, item]) => {
			if (key === 'files' && keepFileMetadata && Array.isArray(item)) {
				const files = conversationFiles(value).flatMap(
					({ file_id, filename }) =>
						typeof file_id === 'string' && typeof filename === 'string'
							? [{ file_id, filename }]
							: [],
				);
				return [[key, files]];
			}
			if (['file', 'files', 'download_url'].includes(key)) return [];
			return [[key, sanitizeResponse(item, keepFileMetadata)]];
		}),
	);
}

async function downloadConversationFile(value: unknown, fileId: string) {
	const { messages } = asErrorRecord(value);
	const files = Array.isArray(messages)
		? messages.flatMap(conversationFiles)
		: [];
	const file = files.find(({ file_id }) => file_id === fileId);
	const url =
		typeof file?.download_url === 'string'
			? URL.parse(file.download_url)
			: null;
	const inBrowser = 'Open the conversation in Sumble to download this file.';
	if (!url || url.protocol !== 'https:')
		throw new Error(
			`Sumble returned no HTTPS download for this file on this transcript page. ${inBrowser}`,
		);
	// The DNS-pinned downloader follows public HTTPS links without the Sumble API key.
	const download = await downloadPublicFile(url.href, {
		maxBytes: FILE_LIMIT,
		timeoutMs: 60_000,
	}).catch(() => {
		throw new Error(
			`Sumble could not retrieve this file within the 16 MiB limit. ${inBrowser}`,
		);
	});
	if (download.contentType.toLowerCase() === 'text/html')
		throw new Error(
			`Sumble returned a web page instead of a file. ${inBrowser}`,
		);
	const filename =
		typeof file?.filename === 'string'
			? file.filename
					.split(/[\\/]/)
					.at(-1)
					?.replace(/[\x00-\x1f\x7f]/g, '')
					.slice(0, 255)
			: undefined;
	return toFileOutput(download.bytes, download.contentType, {
		filename: download.filename ?? filename,
		maxBytes: FILE_LIMIT,
	});
}

function errorDetails(
	data: unknown,
	key: string,
	input: Record<string, unknown>,
) {
	const provider = asErrorRecord(data);
	const scrub = redactProviderText(key, input);
	const redact = (value: unknown) =>
		typeof value === 'string' ? scrub(value) : undefined;
	const detail = Array.isArray(provider.detail)
		? provider.detail.map((value: unknown) => {
				const error = asErrorRecord(value);
				return {
					loc: Array.isArray(error.loc)
						? error.loc.flatMap<string | number>((part: unknown) =>
								typeof part === 'string'
									? [part]
									: typeof part === 'number'
										? [part]
										: [],
							)
						: undefined,
					type: redact(error.type),
					msg: redact(error.msg),
				};
			})
		: redact(provider.detail);
	const type = redact(provider.type);
	const reason =
		typeof detail === 'string'
			? detail
			: detail
					?.map((error) =>
						[error.loc?.join('.'), error.msg].filter(Boolean).join(': '),
					)
					.join('; ');
	return { body: { detail, type }, reason };
}

export async function sendSumble(
	key: string,
	method: 'GET' | 'POST',
	route: string,
	path: string,
	query: URLSearchParams,
	body: Record<string, unknown> | undefined,
	input: Record<string, unknown>,
	retryTimedOut: boolean,
	conversationFileId?: string,
): Promise<{ data: unknown; status: number }> {
	if (!key) throw new AuthMissingError('sumble', 'api_key');
	if (!/^[\x21-\x7e]+$/.test(key))
		throw new Error('Sumble API key contains invalid characters');

	const url = new URL(path, BASE_URL);
	url.search = query.toString();
	const headers = new Headers({
		Accept: 'application/json',
		Authorization: `Bearer ${key}`,
	});
	if (body) headers.set('Content-Type', 'application/json');
	for (let attempt = 0; ; attempt++) {
		const signal = AbortSignal.timeout(65_000);
		const response = await fetch(url, {
			method,
			headers,
			body: body ? JSON.stringify(body) : undefined,
			redirect: 'manual',
			signal,
		});
		const retryAfter = retryAfterMs(response.headers.get('Retry-After'));
		const wait = retryAfter ?? 1000 * 2 ** attempt;
		if (
			(response.status === 429 || (response.status === 504 && retryTimedOut)) &&
			attempt < 2 &&
			wait <= 60_000
		) {
			await response.body?.cancel().catch(() => undefined);
			await delay(wait);
			continue;
		}
		let data: unknown;
		try {
			data = await response.json();
		} catch {
			if (response.ok)
				throw new Error(
					signal.aborted
						? 'Sumble response timed out'
						: 'Sumble returned invalid JSON',
				);
		}
		if (response.ok) {
			const cleaned =
				conversationFileId !== undefined
					? await downloadConversationFile(data, conversationFileId)
					: sanitizeResponse(data, route === CONVERSATION_ROUTE);
			return {
				status: response.status,
				data:
					response.status === 202 && retryAfter !== undefined
						? {
								...asErrorRecord(cleaned),
								retryAfterSeconds: retryAfter / 1000,
							}
						: cleaned,
			};
		}
		const details = errorDetails(data, key, input);
		throw new ApiError(
			{ method, url: route },
			{
				url: BASE_URL + route,
				ok: false,
				status: response.status,
				statusText: '',
				body: details.body,
			},
			`Sumble HTTP ${response.status}${details.reason ? `: ${details.reason}` : ''}`,
			{ retryAfter },
		);
	}
}
