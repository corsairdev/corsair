import { setTimeout as delay } from 'node:timers/promises';
import { AuthMissingError } from 'corsair/core';
import { ApiError, toFileOutput } from 'corsair/http';
import { asErrorRecord, redactProviderText } from './error-detail';

const BASE_URL = 'https://api.sixtyfour.ai';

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

const maxFileBytes = 16 * 1024 * 1024;
const secrets =
	/^(secret|api_key|access_token|refresh_token|password|auth_headers|authorization|upload_url|upload_ticket|webhook_url|workflow_definition)$/i;
const link = /(?:download|signed)_urls?$/i;
const capabilityLink =
	/https?:\/\/[^\s"'<>]*(?:\/v1\/media\/|\/storage\/download\/)[^\s"'<>]+/gi;

export function sanitizeResponse(
	value: unknown,
	stripWorkflowDefinition = false,
): unknown {
	if (typeof value === 'string') {
		return value
			.replace(capabilityLink, '[REDACTED]')
			.replace(/https?:\/\/[^\s"'<>]+/g, (link) =>
				[...(URL.parse(link)?.searchParams.keys() ?? [])].some((name) =>
					/^(?:token|access_key|signature|x-amz-.*)$/i.test(name),
				)
					? '[REDACTED]'
					: link,
			);
	}
	if (Array.isArray(value))
		return value.map((item) => sanitizeResponse(item, stripWorkflowDefinition));
	if (typeof value !== 'object' || value === null) return value;
	return Object.fromEntries(
		Object.entries(value)
			.filter(
				([name]) =>
					!secrets.test(name) &&
					!link.test(name) &&
					!(stripWorkflowDefinition && name === 'definition'),
			)
			.map(([name, item]) => [
				name,
				sanitizeResponse(item, stripWorkflowDefinition),
			]),
	);
}

function redactAtlasEventPayloads(data: unknown): unknown {
	const page = asErrorRecord(data);
	if (!Array.isArray(page.events)) return data;
	return {
		...page,
		events: page.events.map((event: unknown) => {
			const row = asErrorRecord(event);
			if (typeof row.payload !== 'object' || row.payload === null) return event;
			const {
				args: _args,
				result: _result,
				thinking: _thinking,
				storage_ref: _storage,
				...payload
			} = asErrorRecord(row.payload);
			return { ...row, payload };
		}),
	};
}

async function readFile(response: Response, filename?: string) {
	const reader = response.body?.getReader();
	if (!reader) throw new Error('Sixtyfour returned an empty download');
	let bytes = 0;
	const chunks: Uint8Array[] = [];
	try {
		for (;;) {
			const chunk = await reader.read();
			if (chunk.done) break;
			bytes += chunk.value.byteLength;
			if (bytes > maxFileBytes) {
				await reader.cancel().catch(() => undefined);
				throw new Error('Sixtyfour file exceeds the 16 MiB download limit');
			}
			chunks.push(chunk.value);
		}
	} finally {
		reader.releaseLock();
	}
	return toFileOutput(
		Buffer.concat(chunks),
		response.headers.get('content-type'),
		{ maxBytes: maxFileBytes, filename },
	);
}

function errorDetails(
	data: unknown,
	key: string,
	input: Record<string, unknown>,
) {
	const vendor = asErrorRecord(data);
	const sanitize = redactProviderText(key, input, 'sixtyfour.ai');
	const clean = (value: unknown) =>
		typeof value === 'string' ? sanitize(value) : undefined;
	const detail = clean(
		vendor.detail ?? vendor.message ?? vendor.error_description,
	);
	const errors = Array.isArray(vendor.errors)
		? vendor.errors.map((value: unknown) => {
				const item = asErrorRecord(value);
				return {
					loc: Array.isArray(item.loc)
						? item.loc.flatMap<string | number>((part: unknown) =>
								typeof part === 'string'
									? [part]
									: typeof part === 'number'
										? [part]
										: [],
							)
						: undefined,
					msg: clean(item.msg),
					type: clean(item.type),
				};
			})
		: undefined;
	return {
		detail,
		errors,
		error_code: clean(vendor.error_code ?? vendor.code),
		param: clean(vendor.param),
		retryable:
			typeof vendor.retryable === 'boolean' ? vendor.retryable : undefined,
		request_id: clean(vendor.request_id ?? vendor.correlation_id),
	};
}

type Request = {
	method: 'GET' | 'POST' | 'PATCH' | 'PUT' | 'DELETE';
	route: string;
	path: string;
	query: URLSearchParams;
	header: Headers;
	body?: Record<string, unknown> | FormData;
	input: Record<string, unknown>;
	file: boolean;
	fileFromMetadata?: boolean;
	jobResultIndex?: number;
	filename?: string;
	currentReport?: boolean;
	retryOnServerError: boolean;
	/** Receives the HTTP status of the answer, so a landed write can report it. */
	onStatus?: (status: number) => void;
};

/** A write Sixtyfour accepted with a 2xx whose body is not JSON (Y90). */
export class LandedAnswer {
	constructor(
		readonly status: number,
		readonly raw: string,
	) {}
}

function downloadFromMetadata(key: string, metadata: Record<string, unknown>) {
	const size = metadata.bytes ?? metadata.file_size;
	if (typeof size === 'number' && size > maxFileBytes)
		throw new Error('Sixtyfour file exceeds the 16 MiB download limit');
	const downloadUrl =
		typeof metadata.download_url === 'string'
			? URL.parse(metadata.download_url)
			: undefined;
	if (
		!downloadUrl ||
		downloadUrl.origin !== BASE_URL ||
		downloadUrl.username ||
		downloadUrl.password ||
		!/^\/storage\/download\/[\w.-]+$/.test(downloadUrl.pathname)
	)
		throw new Error('Sixtyfour file has no trusted download URL');
	const filename =
		typeof metadata.filename === 'string'
			? metadata.filename
					.split(/[\\/]/)
					.at(-1)
					?.replace(/[\x00-\x1f\x7f]/g, '')
					.slice(0, 255)
			: undefined;
	return sendSixtyfour(key, {
		method: 'GET',
		route: '/storage/download/{token}',
		path: downloadUrl.pathname,
		query: downloadUrl.searchParams,
		header: new Headers(),
		input: {
			token: downloadUrl.pathname.split('/').at(-1),
			downloadUrl: downloadUrl.href,
		},
		file: true,
		filename,
		retryOnServerError: true,
	});
}

export async function sendSixtyfour(
	key: string,
	request: Request,
): Promise<unknown> {
	const { method, route, path, query, input } = request;
	if (!key) throw new AuthMissingError('sixtyfour', 'api_key');
	if (!/^[\x21-\x7e]+$/.test(key))
		throw new Error('Sixtyfour API key contains invalid characters');

	const url = new URL(path, BASE_URL);
	url.search = query.toString();
	const headers = request.header;
	headers.set('x-api-key', key);
	if (!request.file) headers.set('Accept', 'application/json');
	let body: RequestInit['body'];
	if (request.body instanceof FormData) body = request.body;
	else if (request.body) {
		headers.set('Content-Type', 'application/json');
		body = JSON.stringify(request.body);
	}
	const retrySafely =
		request.retryOnServerError ||
		Boolean(headers.get('Idempotency-Key')?.trim());

	let retryWaitRemaining = 60_000;

	for (let attempt = 0; ; attempt++) {
		const timeoutMs = route === '/v1/webhooks/test-events' ? 130_000 : 90_000;
		const signal = AbortSignal.timeout(timeoutMs);
		const response = await fetch(url, {
			method,
			headers,
			body,
			redirect: 'manual',
			signal,
		}).catch((error: unknown) => {
			if (signal.aborted || asErrorRecord(error).name === 'TimeoutError') {
				const recovery =
					route === '/v1/webhooks/test-events'
						? ' The test event may still have been delivered: check your endpoint before sending another.'
						: method === 'POST'
							? ' The request may have been processed. Check the job status or reuse the same idempotency key before retrying.'
							: '';
				throw new Error(
					`Sixtyfour request timed out after ${timeoutMs / 1000} seconds.${recovery}`,
				);
			}
			throw new Error('Sixtyfour request failed before receiving a response');
		});
		request.onStatus?.(response.status);
		if (request.currentReport && response.status === 202) {
			const retry = retryAfterMs(response.headers.get('Retry-After'));
			await response.body?.cancel().catch(() => undefined);
			return {
				status: 'pending',
				...(retry === undefined ? {} : { retryAfterSeconds: retry / 1000 }),
			};
		}
		if (response.ok && request.file) {
			const file = await readFile(response, request.filename);
			if (!request.currentReport) return file;
			const reportAsOf = response.headers.get('X-Report-As-Of') ?? undefined;
			const current = response.headers.get('X-Report-Current');
			return {
				...file,
				reportAsOf,
				reportCurrent: current === null ? undefined : current === 'true',
			};
		}
		if (response.status === 204) return { success: true };
		const retryAfter = retryAfterMs(response.headers.get('Retry-After'));
		const wait = retryAfter ?? 1000 * 2 ** attempt;
		const text = await response.text().catch(() => '');
		let data: unknown;
		try {
			data = JSON.parse(text);
		} catch {
			// A write Sixtyfour accepted has landed: report it instead of an
			// error that invites a second, billed start. Links are masked as the
			// parsed answers' download links are (Y90/Y110).
			if (response.ok && method !== 'GET' && !signal.aborted)
				return new LandedAnswer(
					response.status,
					text.slice(0, 2000).replace(/\bhttps?:\/\/\S+/gi, '[REDACTED]'),
				);
			if (response.ok)
				throw new Error(
					signal.aborted
						? 'Sixtyfour response timed out'
						: 'Sixtyfour returned invalid JSON',
				);
		}
		if (response.ok && request.fileFromMetadata) {
			return downloadFromMetadata(key, asErrorRecord(data));
		}
		if (response.ok && request.jobResultIndex !== undefined) {
			const job = asErrorRecord(data);
			if (
				job.status !== 'succeeded' &&
				!(job.status === 'failed' && job.operation === 'workflows.run')
			)
				throw new Error('Sixtyfour job has no completed file results');
			const index = request.jobResultIndex;
			const result = asErrorRecord(
				Array.isArray(job.result)
					? job.result[index]
					: index === 0
						? job.result
						: undefined,
			);
			const fileId = result.file_id ?? result.output_file_id;
			const downloadUrl = result.download_url ?? result.results_download_url;
			if (typeof downloadUrl === 'string')
				return downloadFromMetadata(key, {
					...result,
					download_url: downloadUrl,
				});
			if (
				typeof fileId !== 'string' ||
				!/^[\w.-]+$/.test(fileId) ||
				fileId === '.' ||
				fileId === '..'
			)
				throw new Error(
					'Sixtyfour job has no file at the requested result index',
				);
			return sendSixtyfour(key, {
				method: 'GET',
				route: '/v1/files/{file_id}',
				path: `/v1/files/${encodeURIComponent(fileId)}`,
				query: new URLSearchParams(),
				header: new Headers(),
				input: { file_id: fileId },
				file: false,
				fileFromMetadata: true,
				retryOnServerError: true,
			});
		}
		if (response.ok) {
			const output =
				route.startsWith('/v1/atlas/investigations/') &&
				route.endsWith('/events')
					? redactAtlasEventPayloads(data)
					: data;
			return sanitizeResponse(output, route.startsWith('/v1/workflows'));
		}
		const error = errorDetails(data, key, input);
		const retry =
			(response.status === 429 && error.retryable !== false) ||
			(retrySafely &&
				(error.retryable === true ||
					(error.retryable === undefined &&
						method === 'GET' &&
						route.startsWith('/v1/atlas/') &&
						response.status !== 409)) &&
				[409, 500, 503].includes(response.status));
		if (retry && attempt < 2 && wait <= retryWaitRemaining) {
			retryWaitRemaining -= wait;
			await delay(wait);
			continue;
		}
		throw new ApiError(
			{ method, url: route },
			{
				url: BASE_URL + route,
				ok: false,
				status: response.status,
				statusText: '',
				body: error,
			},
			`Sixtyfour HTTP ${response.status}${error.detail ? `: ${error.detail}` : ''}${error.error_code ? ` (${error.error_code})` : ''}${error.request_id ? ` [request ${error.request_id}]` : ''}`,
			{ retryAfter },
		);
	}
}
