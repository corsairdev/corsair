import { setTimeout as sleep } from 'node:timers/promises';
import { AuthMissingError } from 'corsair/core';
import type { FileInput } from 'corsair/http';
import {
	ApiError,
	downloadPublicFile,
	resolveFileInput,
	toFileOutput,
} from 'corsair/http';
import { objectOf, safeOutput, vendorError } from './privacy';

export const AIMFOX_API_BASE = 'https://api.aimfox.com';
export const AIMFOX_WEBHOOK_HEADER = 'x-aimfox-webhook-secret';
const MAX_UPLOAD_BYTES = 10_000_000;
const MAX_DOWNLOAD_BYTES = 25 * 1024 * 1024;

const RETRY_BUDGET_MS = 60_000;

export async function tryGetStoredKey(
	getter: () => Promise<string | null | undefined> | undefined,
): Promise<string | undefined> {
	try {
		return (await getter()) || undefined;
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message))
			return undefined;
		throw error;
	}
}

type JsonObject = Record<string, unknown>;

export type AimfoxRequest = {
	method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
	path: string;
	pathParameters: Record<string, string>;
	query: JsonObject;
	headers: Record<string, string>;
	body?: JsonObject;
	multipart?: boolean;
};

function requestUrl(request: AimfoxRequest): URL {
	const path = request.path.replace(/\{([^}]+)\}/g, (_, field: string) => {
		const value = request.pathParameters[field];
		if (!value || value === '.' || value === '..')
			throw new Error('Invalid Aimfox path value');
		return encodeURIComponent(value);
	});
	const url = new URL(path, AIMFOX_API_BASE);
	for (const [field, value] of Object.entries(request.query)) {
		for (const item of Array.isArray(value) ? value : [value]) {
			url.searchParams.append(field, String(item));
		}
	}
	return url;
}

function retryDelay(response: Response, attempt: number): number {
	const header = response.headers.get('retry-after');
	if (!header) return 1000 * 2 ** attempt;
	if (/^\d+$/.test(header)) return Number(header) * 1000;
	const date = Date.parse(header);
	return Number.isFinite(date)
		? Math.max(0, date - Date.now())
		: 1000 * 2 ** attempt;
}

async function fileForm(fields: JsonObject): Promise<FormData> {
	const form = new FormData();
	for (const [key, value] of Object.entries(fields)) {
		if (key === 'file') {
			const file = await resolveFileInput(value as FileInput, {
				maxBytes: MAX_UPLOAD_BYTES,
			});
			form.append(
				'file',
				new Blob([Uint8Array.from(file.bytes)], { type: file.contentType }),
				file.filename ?? 'attachment',
			);
		} else {
			for (const item of Array.isArray(value) ? value : [value])
				form.append(key, String(item));
		}
	}
	return form;
}

async function rawFile(response: Response) {
	const reader = response.body?.getReader();
	if (!reader) throw new Error('Aimfox returned no file');
	const parts: Uint8Array[] = [];
	let bytes = 0;
	try {
		for (;;) {
			const read = await reader.read();
			if (read.done) break;
			bytes += read.value.length;
			if (bytes > MAX_DOWNLOAD_BYTES)
				throw new Error('Aimfox files are limited to 25 MiB per download');
			parts.push(read.value);
		}
	} finally {
		await reader.cancel().catch(() => undefined);
	}
	const data = new Uint8Array(bytes);
	let offset = 0;
	for (const part of parts) {
		data.set(part, offset);
		offset += part.length;
	}
	return toFileOutput(
		data,
		response.headers.get('content-type') ?? 'application/octet-stream',
		{ filename: 'aimfox-attachment' },
	);
}

async function send(
	key: string,
	id: string,
	request: AimfoxRequest,
): Promise<{ status: number; body: unknown }> {
	if (!key) throw new AuthMissingError('aimfox', 'api_key');
	const url = requestUrl(request);
	const headers = new Headers(request.headers);
	headers.set(
		'accept',
		id === 'accounts.downloadFile' ? '*/*' : 'application/json',
	);
	headers.set('authorization', `Bearer ${key}`);
	let body: string | FormData | undefined;
	if (request.body !== undefined) {
		if (request.multipart) body = await fileForm(request.body);
		else {
			body = JSON.stringify(request.body);
			headers.set('content-type', 'application/json');
		}
	}
	let waited = 0;
	for (let attempt = 0; ; attempt++) {
		const response = await fetch(url, {
			method: request.method,
			headers,
			body,
			redirect: 'manual',
			signal: AbortSignal.timeout(60_000),
		}).catch(() => {
			throw new Error('Aimfox could not be reached');
		});
		if (id === 'accounts.downloadFile' && response.ok) {
			return { body: await rawFile(response), status: response.status };
		}
		const text = await response.text().catch(() => undefined);
		let result: unknown;
		if (text?.trim()) {
			try {
				result = JSON.parse(text);
			} catch {
				result = text;
			}
		}
		if (response.ok && objectOf(result)?.status !== 'fail')
			return {
				body: result,
				status: response.status,
			};
		const delay = retryDelay(response, attempt);
		if (
			response.status === 429 &&
			attempt < 3 &&
			waited + delay <= RETRY_BUDGET_MS
		) {
			waited += delay;
			await sleep(delay);
			continue;
		}
		const status = response.ok ? 400 : response.status;
		const diagnostic = vendorError(result, key, id, request, status);
		throw new ApiError(
			{ method: request.method, url: request.path },
			{
				url: `${AIMFOX_API_BASE}${request.path}`,
				ok: false,
				status,
				statusText: '',
				body: diagnostic.fields,
			},
			`Aimfox HTTP ${status}: ${diagnostic.message}`,
			response.status === 429 ? { retryAfter: delay } : undefined,
		);
	}
}

export async function makeAimfoxRequest(
	connection: string,
	id: string,
	request: AimfoxRequest,
) {
	if (!connection) throw new AuthMissingError('aimfox', 'api_key');
	const { apiKey, webhookSecret } = JSON.parse(connection) as {
		apiKey?: string;
		webhookSecret?: string;
	};
	if (!apiKey) throw new AuthMissingError('aimfox', 'api_key');
	if (id === 'webhooks.create' || id === 'webhooks.update') {
		if (!webhookSecret)
			throw new Error('Configure the Aimfox webhook secret on this connection');
		request.body = {
			...request.body,
			headers: { [AIMFOX_WEBHOOK_HEADER]: webhookSecret },
			...(id === 'webhooks.create' ? { integration: false } : {}),
		};
	}
	const reply = await send(apiKey, id, request);
	if (id === 'campaigns.exportTargets') {
		const href = objectOf(reply.body)?.url;
		let link: URL;
		try {
			link = new URL(typeof href === 'string' ? href : '');
			if (
				link.protocol !== 'https:' ||
				link.username ||
				link.password ||
				!/(?:^|\.)s3[.-][a-z0-9-]+\.amazonaws\.com$/i.test(link.hostname)
			)
				throw new Error();
		} catch {
			throw new Error('Aimfox returned an invalid export URL');
		}
		const file = await downloadPublicFile(link.href, {
			maxBytes: MAX_DOWNLOAD_BYTES,
		});
		return {
			output: toFileOutput(file.bytes, 'text/csv', {
				filename: 'aimfox-targets.csv',
			}),
			status: reply.status,
		};
	}
	return {
		output: safeOutput(reply.body, apiKey, webhookSecret),
		status: reply.status,
	};
}
