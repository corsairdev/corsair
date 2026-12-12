import { setTimeout as sleep } from 'node:timers/promises';
import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { livestormEndpointMeta } from './endpoints/catalog';
import type { LivestormOperationId } from './endpoints/operation-types';
import { objectOf, safeOutput, vendorError } from './privacy';

const API_ORIGIN = 'https://api.livestorm.co';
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

export type LivestormRequest = {
	method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
	path: string;
	pathValues: Record<string, string>;
	query: Record<string, string>;
	body?: unknown;
};

function retryDelay(response: Response, attempt: number): number {
	const remaining = response.headers.get('ratelimit-monthly-remaining');
	const reset = Number(response.headers.get('ratelimit-reset'));
	if (remaining === '0' && reset > 0)
		return Math.max(0, reset * 1000 - Date.now());
	const header = response.headers.get('retry-after');
	if (!header) return 1000 * 2 ** attempt;
	if (/^\d+$/.test(header)) return Number(header) * 1000;
	const date = Date.parse(header);
	return Number.isFinite(date)
		? Math.max(0, date - Date.now())
		: 1000 * 2 ** attempt;
}

export async function makeLivestormRequest(
	configuredKey: string,
	id: LivestormOperationId,
	request: LivestormRequest,
): Promise<{ output: unknown }> {
	const key = configuredKey.trim();
	if (!key) throw new AuthMissingError('livestorm', 'api_key');
	const path = request.path.replace(/\{([^}]+)\}/g, (_, name: string) => {
		const value = request.pathValues[name];
		if (!value || value === '.' || value === '..')
			throw new Error('Invalid Livestorm path parameter');
		return encodeURIComponent(value);
	});
	const url = new URL(path, API_ORIGIN);
	for (const [name, value] of Object.entries(request.query))
		url.searchParams.set(name, value);
	const headers = new Headers({ accept: 'application/vnd.api+json' });
	try {
		headers.set('authorization', key);
	} catch {
		throw new Error('Livestorm API key contains invalid header characters');
	}
	if (request.body !== undefined)
		headers.set('content-type', 'application/vnd.api+json');
	const timeout = id === 'sessions.registerBulk' ? 90_000 : 30_000;

	const body =
		request.body === undefined ? undefined : JSON.stringify(request.body);
	const resultLink =
		id === 'sessions.register'
			? 'connection_link'
			: id === 'sessions.listRecordings'
				? 'url'
				: undefined;
	let waited = 0;
	for (let attempt = 0; ; attempt++) {
		const response = await fetch(url, {
			method: request.method,
			headers,
			body,
			redirect: 'manual',
			signal: AbortSignal.timeout(timeout),
		}).catch(() => {
			throw new Error('Livestorm could not be reached');
		});
		const text = await response.text().catch(() => {
			throw new Error('Livestorm response body could not be read');
		});
		let result: unknown;
		if (text?.trim()) {
			try {
				result = JSON.parse(text);
			} catch {
				result = text;
			}
		}
		const envelope = objectOf(result);
		if (response.ok && envelope?.success !== false) {
			if (id === 'identity.ping') {
				if (result !== undefined && (!envelope || Object.keys(envelope).length))
					throw new Error(
						'Livestorm identity.ping returned an unexpected response body',
					);
				return { output: undefined };
			}
			return { output: safeOutput(result, key, resultLink) };
		}
		const delay = retryDelay(response, attempt);
		const canRetry = livestormEndpointMeta[id].riskLevel === 'read';
		if (
			response.status === 429 &&
			canRetry &&
			response.headers.get('ratelimit-monthly-remaining') !== '0' &&
			attempt < 3 &&
			waited + delay <= RETRY_BUDGET_MS
		) {
			waited += delay;
			await sleep(delay);
			continue;
		}
		const code = envelope?.code;
		const status = response.ok
			? typeof code === 'number' && code >= 400 && code <= 599
				? code
				: 400
			: response.status;
		const diagnostic = vendorError(result, key, id, request, status);
		throw new ApiError(
			{ method: request.method, url: request.path },
			{
				url: `${API_ORIGIN}${request.path}`,
				ok: false,
				status,
				statusText: '',
				body: diagnostic.fields,
			},
			`Livestorm HTTP ${status}: ${diagnostic.message}`,
			response.status === 429 ? { retryAfter: delay } : undefined,
		);
	}
}
