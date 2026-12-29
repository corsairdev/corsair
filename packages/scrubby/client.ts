import { setTimeout as sleep } from 'node:timers/promises';
import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { scrubbyEndpointMeta } from './endpoints/catalog';
import type { ScrubbyOperationId } from './endpoints/operation-types';
import { objectOf, safeOutput, vendorError } from './privacy';

const API_ORIGIN = 'https://api.scrubby.io';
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

export type ScrubbyRequest = {
	method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
	path: string;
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

export async function makeScrubbyRequest(
	key: string,
	id: ScrubbyOperationId,
	request: ScrubbyRequest,
): Promise<{ output: unknown }> {
	if (!key) throw new AuthMissingError('scrubby', 'api_key');
	const url = new URL(request.path, API_ORIGIN);
	const headers = new Headers({
		accept: 'application/json',
		'x-api-key': key,
		'content-type': 'application/json',
	});
	const timeout = id === 'emails.validate' ? 110_000 : 30_000;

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
			throw new Error('Scrubby could not be reached');
		});
		const text = await response.text().catch(() => {
			throw new Error('Scrubby response body could not be read');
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
		const canRetry = scrubbyEndpointMeta[id].riskLevel === 'read';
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
		const quota =
			envelope?.code === 'verification_limit_reached'
				? {
						code: 'verification_limit_reached',
						limit:
							typeof envelope.limit === 'number' ? envelope.limit : undefined,
						used: typeof envelope.used === 'number' ? envelope.used : undefined,
						remaining:
							typeof envelope.remaining === 'number'
								? envelope.remaining
								: undefined,
						requested:
							typeof envelope.requested === 'number'
								? envelope.requested
								: undefined,
						resets_at:
							typeof envelope.resets_at === 'string' &&
							/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?Z$/.test(
								envelope.resets_at,
							)
								? envelope.resets_at
								: undefined,
					}
				: undefined;
		throw new ApiError(
			{ method: request.method, url: request.path },
			{
				url: `${API_ORIGIN}${request.path}`,
				ok: false,
				status,
				statusText: '',
				body: safeOutput({ ...diagnostic.fields, ...quota }, key),
			},
			`Scrubby HTTP ${status}: ${diagnostic.message}`,
			response.status === 429 ? { retryAfter: delay } : undefined,
		);
	}
}
