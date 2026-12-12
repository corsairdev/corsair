import { setTimeout as sleep } from 'node:timers/promises';
import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { quickenrichEndpointMeta } from './endpoints/catalog';
import type { QuickenrichOperationId } from './endpoints/operation-types';
import { objectOf, safeOutput, vendorError } from './privacy';

const API_ORIGIN = 'https://app.quickenrich.io';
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

export type QuickenrichRequest = {
	method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
	path: string;
	pathValues: Record<string, string>;
	query: Record<string, string>;
	body?: unknown;
};

function retryDelay(response: Response, attempt: number): number {
	const header = response.headers.get('retry-after');
	if (!header) return 1000 * 2 ** attempt;
	if (/^\d+$/.test(header)) return Number(header) * 1000;
	const date = Date.parse(header);
	return Number.isFinite(date)
		? Math.max(0, date - Date.now())
		: 1000 * 2 ** attempt;
}

export async function makeQuickenrichRequest(
	key: string,
	id: QuickenrichOperationId,
	request: QuickenrichRequest,
): Promise<{ output: unknown }> {
	const needsKey = !id.startsWith('lookups.');
	if (needsKey && !key) throw new AuthMissingError('quickenrich', 'api_key');
	const path = request.path.replace(/\{([^}]+)\}/g, (_, name: string) => {
		const value = request.pathValues[name];
		if (!value || value === '.' || value === '..')
			throw new Error('Invalid QuickEnrich path parameter');
		return encodeURIComponent(value);
	});
	const url = new URL(path, API_ORIGIN);
	for (const [name, value] of Object.entries(request.query))
		url.searchParams.set(name, value);
	const headers = new Headers({ accept: 'application/json' });
	if (needsKey) {
		// Headers.set puts the rejected value in its TypeError, so a key with a
		// line break or other invalid character would leak through the message.
		try {
			headers.set('authorization', `Bearer ${key}`);
		} catch {
			throw new Error(
				'QuickEnrich API key contains characters that cannot be sent in a header',
			);
		}
	}
	if (request.body !== undefined)
		headers.set('content-type', 'application/json');
	const timeout =
		id === 'employees.enrich' || id === 'employees.enrichPhone'
			? 90_000
			: 30_000;

	const body =
		request.body === undefined ? undefined : JSON.stringify(request.body);
	let waited = 0;
	for (let attempt = 0; ; attempt++) {
		const response = await fetch(url, {
			method: request.method,
			headers,
			body,
			redirect: 'manual',
			signal: AbortSignal.timeout(timeout),
		}).catch(() => {
			throw new Error('QuickEnrich could not be reached');
		});
		const text = await response.text().catch(() => {
			throw new Error('QuickEnrich response body could not be read');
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
		if (response.ok && envelope?.success !== false)
			return { output: safeOutput(result, key) };
		const delay = retryDelay(response, attempt);
		const canRetry = quickenrichEndpointMeta[id].riskLevel === 'read';
		if (
			response.status === 429 &&
			canRetry &&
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
			`QuickEnrich HTTP ${status}: ${diagnostic.message}`,
			response.status === 429 ? { retryAfter: delay } : undefined,
		);
	}
}
