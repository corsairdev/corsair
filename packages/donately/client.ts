import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import type { DonatelyContext } from './index';
import { cleanDonatelyError, protectDonatelyOutput } from './privacy';

export const DONATELY_API_BASE = 'https://api.donately.com/v2';
const API_VERSION = '2022-12-15';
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

export type DonatelyRequest = {
	method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
	path: string;
	pathParameters: Record<string, string>;
	query: Record<string, unknown>;
	body?: Record<string, unknown>;
	accountScoped: boolean;
};

function retryAfterMs(header: string | null): number | undefined {
	if (!header?.trim()) return undefined;
	const seconds = Number(header);
	if (Number.isFinite(seconds))
		return seconds >= 0 ? seconds * 1000 : undefined;
	const date = Date.parse(header);
	return Number.isFinite(date) ? Math.max(0, date - Date.now()) : undefined;
}

async function readBody(response: Response, isRead: boolean): Promise<unknown> {
	const text = await response.text().catch(() => {
		if (response.ok && isRead)
			throw new Error('Could not read the Donately response body.');
		return '';
	});
	if (!text.trim()) return undefined;
	try {
		return JSON.parse(text);
	} catch {
		return text;
	}
}

export async function makeDonatelyRequest(
	ctx: DonatelyContext,
	options: DonatelyRequest,
	sent: ReadonlySet<string>,
	inputSecrets: ReadonlySet<string>,
): Promise<{ status: number; body: unknown }> {
	if (!ctx.key) throw new AuthMissingError('donately', 'api_key');
	const accountId = options.accountScoped
		? ((await tryGetStoredKey(() => ctx.keys?.get_account_id?.())) ??
			(ctx.tenantId === 'default' ? ctx.options.accountId : undefined))
		: undefined;
	if (options.accountScoped && !/^act_[a-zA-Z0-9]+$/.test(accountId ?? '')) {
		throw new Error(
			'Set a valid Donately account ID on the connection before calling this operation.',
		);
	}
	const path = options.path.replace(/\{([^}]+)\}/g, (_, field: string) =>
		encodeURIComponent(options.pathParameters[field] ?? ''),
	);
	const url = new URL(DONATELY_API_BASE + path);
	for (const [field, value] of Object.entries(options.query)) {
		url.searchParams.set(field, String(value));
	}
	const encoded = Buffer.from(ctx.key + ':').toString('base64');
	const headers = {
		Accept: 'application/json',
		Authorization: `Basic ${encoded}`,
		'Donately-Version': API_VERSION,
		...(accountId && { 'Donately-Account': accountId }),
		...(options.body && { 'Content-Type': 'application/json' }),
	};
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
			throw new Error('Donately request could not reach the API.');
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
		const body = await readBody(response, options.method === 'GET');
		const secrets = [ctx.key, encoded, ...inputSecrets];
		if (response.ok) {
			return {
				status: response.status,
				body: protectDonatelyOutput(body, secrets),
			};
		}
		const reason = cleanDonatelyError(
			body,
			response.statusText,
			sent,
			secrets,
			accountId,
		);
		throw new ApiError(
			{ method: options.method, url: options.path },
			{
				url: DONATELY_API_BASE + options.path,
				ok: false,
				status: response.status,
				statusText: '',
				body: reason,
			},
			`Donately ${response.status}: ${reason.message}${reason.code ? ` (${reason.code})` : ''}`,
			{ retryAfter },
		);
	}
}
