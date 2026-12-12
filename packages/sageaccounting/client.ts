import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import type { SageAccountingContext } from './index';
import { cleanSageAccountingError } from './privacy';

export const SAGEACCOUNTING_API_BASE = 'https://api.accounting.sage.com/v3.1';
const MAX_RETRY_WAIT = 60_000;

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

export type SageAccountingRequest = {
	method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
	path: string;
	pathParameters: Record<string, string>;
	query: Record<string, unknown>;
	body?: unknown;
	headers: Record<string, string>;
	download?: boolean;
};

function retryAfterMs(header: string | null): number | undefined {
	if (!header?.trim()) return undefined;
	const seconds = Number(header);
	if (Number.isFinite(seconds))
		return seconds >= 0 ? seconds * 1000 : undefined;
	const date = Date.parse(header);
	return Number.isFinite(date) ? Math.max(0, date - Date.now()) : undefined;
}

async function readBody(response: Response): Promise<unknown> {
	const text = await response.text();
	if (!text.trim()) return undefined;
	try {
		return JSON.parse(text);
	} catch {
		return text;
	}
}

export async function makeSageAccountingRequest(
	ctx: SageAccountingContext,
	options: SageAccountingRequest,
	sent: ReadonlySet<string>,
	inputSecrets: ReadonlySet<string>,
): Promise<{ status: number; body: unknown; secrets: string[] }> {
	if (!ctx.key) throw new AuthMissingError('sageaccounting', 'oauth_2');
	const path = options.path.replace(/\{([^}]+)\}/g, (_, field: string) => {
		const value = options.pathParameters[field];
		if (!value || value === '.' || value === '..')
			throw new Error('Invalid SageAccounting path parameter');
		return encodeURIComponent(value);
	});
	const url = new URL(SAGEACCOUNTING_API_BASE + path);
	for (const [field, value] of Object.entries(options.query)) {
		if (Array.isArray(value)) {
			for (const item of value) url.searchParams.append(field, String(item));
		} else if (value !== null && value !== undefined) {
			url.searchParams.set(field, String(value));
		}
	}
	const stored = await tryGetStoredKey(() => ctx.keys?.get_business_id?.());
	const business =
		stored ?? (ctx.tenantId === 'default' ? ctx.options.businessId : undefined);
	if (business && !/^[A-Za-z0-9_-]+$/.test(business))
		throw new Error('Invalid Sage Accounting business ID.');
	const headers = {
		Accept: options.download ? 'application/octet-stream' : 'application/json',
		Authorization: `Bearer ${ctx.key}`,
		...(business && { 'X-Business': business }),
		...options.headers,
		...(options.body !== undefined && { 'Content-Type': 'application/json' }),
	};
	const secrets = [ctx.key, ...inputSecrets];

	let waited = 0;
	for (let attempt = 0; ; attempt++) {
		let response: Response;
		try {
			response = await fetch(url, {
				method: options.method,
				headers,
				body:
					options.body === undefined ? undefined : JSON.stringify(options.body),
				redirect: 'error',
				signal: AbortSignal.timeout(60_000),
			});
		} catch {
			throw new Error('SageAccounting request could not reach the API.');
		}
		const retryAfter = retryAfterMs(response.headers.get('Retry-After'));
		const wait = retryAfter ?? 1000 * 2 ** attempt;
		if (
			response.status === 429 &&
			attempt < 3 &&
			waited + wait <= MAX_RETRY_WAIT
		) {
			await response.body?.cancel().catch(() => undefined);
			await new Promise((resolve) => setTimeout(resolve, wait));
			waited += wait;
			continue;
		}
		if (response.status === 401 && options.method !== 'GET') {
			await ctx.keys?.set_expires_at?.('0').catch(() => undefined);
		}
		if (options.download && response.ok) {
			const contentType =
				response.headers.get('content-type') ?? 'application/octet-stream';
			if (/text\/html/i.test(contentType))
				throw new Error(
					'Sage Accounting returned an HTML page for the attachment.',
				);
			const bytes = new Uint8Array(await response.arrayBuffer());
			return { status: response.status, body: { bytes, contentType }, secrets };
		}
		let body: unknown;
		try {
			body = await readBody(response);
		} catch {
			if (response.ok)
				throw new Error('Sage Accounting response could not be read.');
		}

		if (response.ok) {
			return {
				status: response.status,
				body,
				secrets,
			};
		}
		const reason = cleanSageAccountingError(
			body,
			response.statusText,
			sent,
			secrets,
			undefined,
		);
		throw new ApiError(
			{ method: options.method, url: options.path },
			{
				url: SAGEACCOUNTING_API_BASE + options.path,
				ok: false,
				status: response.status,
				statusText: '',
				body: reason,
			},
			`SageAccounting ${response.status}: ${reason.message}${reason.code ? ` (${reason.code})` : ''}`,
			{ retryAfter },
		);
	}
}
