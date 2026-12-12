import { setTimeout as sleep } from 'node:timers/promises';
import { AuthMissingError } from 'corsair/core';
import { ApiError, downloadPublicFile, toFileOutput } from 'corsair/http';
import { objectOf, safeOutput, vendorError } from './privacy';

export const AUTOBOUND_API_BASE = 'https://signals.autobound.ai';

const EXPORT_ROUTE = '/v1/buyer-intent/exports/{exportId}';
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

export type AutoboundRequest = {
	method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
	path: string;
	pathParameters: Record<string, string>;
	query: JsonObject;
	headers: Record<string, string>;
	body?: JsonObject;
};

function requestUrl(request: AutoboundRequest): URL {
	const path = request.path.replace(/\{([^}]+)\}/g, (_, field: string) => {
		const value = request.pathParameters[field];
		if (!value || value === '.' || value === '..')
			throw new Error('Invalid Autobound path value');
		return encodeURIComponent(value);
	});
	const url = new URL(path, AUTOBOUND_API_BASE);
	for (const [field, value] of Object.entries(request.query)) {
		for (const item of Array.isArray(value) ? value : [value]) {
			url.searchParams.append(field, String(item));
		}
	}
	return url;
}

function responseHeaders(headers: Headers) {
	const readCredit = (name: string) => {
		const value = headers.get(name);
		if (!value || !/^-?\d+$/.test(value)) return undefined;
		const count = Number(value);
		return Number.isSafeInteger(count) ? count : undefined;
	};
	return {
		requestId: headers.get('x-request-id') ?? undefined,
		creditsRemaining: readCredit('x-credits-remaining'),
		creditsActionCost: readCredit('x-credits-action-cost'),
		creditsCharged: readCredit('x-credits-charged'),
	};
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

async function send(
	key: string,
	id: string,
	request: AutoboundRequest,
): Promise<{ status: number; body: unknown; headers: Headers }> {
	const publicHealth = request.path === '/health';
	if (!key && !publicHealth) throw new AuthMissingError('autobound', 'api_key');
	const url = requestUrl(request);
	const headers = new Headers(request.headers);
	headers.set('accept', 'application/json');
	if (!publicHealth) headers.set('x-api-key', key);
	if (request.body !== undefined)
		headers.set('content-type', 'application/json');
	const body =
		request.body === undefined ? undefined : JSON.stringify(request.body);
	let waited = 0;
	for (let attempt = 0; ; attempt++) {
		const response = await fetch(url, {
			method: request.method,
			headers,
			body,
			redirect: 'manual',
			signal: AbortSignal.timeout(60_000),
		}).catch(() => {
			throw new Error('Autobound could not be reached');
		});
		const text = await response.text().catch(() => {
			if (response.ok)
				throw new Error('Autobound response body could not be read');
			return undefined;
		});
		let result: unknown;
		if (text?.trim()) {
			try {
				result = JSON.parse(text);
			} catch {
				result = text;
			}
		}
		if (response.ok)
			return {
				body: result,
				status: response.status,
				headers: response.headers,
			};
		const delay = retryDelay(response, attempt);
		const code = objectOf(result)?.error;
		const dailyLimit =
			code === 'daily_byte_budget_exceeded' || code === 'preview_rate_limited';
		if (
			response.status === 429 &&
			!dailyLimit &&
			attempt < 3 &&
			waited + delay <= RETRY_BUDGET_MS
		) {
			waited += delay;
			await sleep(delay);
			continue;
		}
		const diagnostic = vendorError(result, key, id, request, response.status);
		throw new ApiError(
			{ method: request.method, url: request.path },
			{
				url: `${AUTOBOUND_API_BASE}${request.path}`,
				ok: false,
				status: response.status,
				statusText: '',
				body: diagnostic.fields,
			},
			`Autobound HTTP ${response.status}: ${diagnostic.message}`,
			response.status === 429 ||
				(response.status === 503 && response.headers.has('retry-after'))
				? { retryAfter: delay }
				: undefined,
		);
	}
}

export async function makeAutoboundRequest(
	key: string,
	id: string,
	request: AutoboundRequest,
) {
	const download = id === 'buyerIntent.downloadExport';
	const reply = await send(
		key,
		id,
		download ? { ...request, path: EXPORT_ROUTE } : request,
	);
	if (download) {
		const job = objectOf(reply.body);
		if (job?.status !== 'ready' || typeof job.download_url !== 'string') {
			throw new Error(
				'Autobound export has no ready download. Check buyerIntent.getExport.',
			);
		}
		let link: URL;
		try {
			link = new URL(job.download_url);
			if (
				link.origin !== 'https://storage.googleapis.com' ||
				!link.pathname.startsWith('/autobound-api-exports/intent/') ||
				link.username ||
				link.password
			) {
				throw new Error();
			}
		} catch {
			throw new Error(
				'Autobound returned a download URL outside the documented export bucket',
			);
		}
		const file = await downloadPublicFile(link.href);
		return {
			output: toFileOutput(file.bytes, 'application/x-ndjson', {
				filename: 'autobound-export.jsonl',
				maxBytes: 25 * 1024 * 1024,
			}),
			status: reply.status,
		};
	}
	const authSecret = request.path === '/health' ? '' : key;
	const output = safeOutput(reply.body, authSecret);
	const object = objectOf(output);
	const metadata = safeOutput(responseHeaders(reply.headers), authSecret);
	const hasMetadata = Object.values(objectOf(metadata) ?? {}).some(
		(value) => value !== undefined,
	);
	const result =
		object && hasMetadata ? { ...object, responseHeaders: metadata } : output;
	return {
		output: result,
		status: reply.status,
		metadata: hasMetadata ? metadata : undefined,
	};
}
