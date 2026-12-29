import { setTimeout as sleep } from 'node:timers/promises';
import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import type { BotpenguinOperationId } from './endpoints/operation-types';
import { objectOf, safeOutput, vendorError } from './privacy';

const API_ORIGIN = 'https://api.v7.botpenguin.com';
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

export type BotpenguinRequest = {
	method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
	path: string;
	query: Record<string, string>;
	body?: unknown;
};

function requestAuth(
	credentials: Record<string, unknown>,
	id: BotpenguinOperationId,
	url: URL,
	headers: Headers,
): void {
	const get = (field: string) => {
		const key = credentials[field];
		if (typeof key !== 'string' || !key.trim())
			throw new AuthMissingError('botpenguin', field);
		return key;
	};
	if (id === 'chats.list') {
		headers.set('x-bot-token', get('botToken'));
	} else if (id === 'chats.updateLead') {
		headers.set('x-bp-token', get('leadToken'));
	} else if (id.startsWith('whatsapp.')) {
		const key = get('whatsappKey');
		url.searchParams.set('apiKey', key);
		if (id === 'whatsapp.sendTemplate') headers.set('authtype', 'Key');
		else headers.set('apiKey', key);
	} else {
		headers.set('authorization', `Bearer ${get('key')}`);
		headers.set('authtype', 'Key');
	}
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

export async function makeBotpenguinRequest(
	keyBundle: string,
	id: BotpenguinOperationId,
	request: BotpenguinRequest,
): Promise<{ output: unknown }> {
	const credentials = objectOf(JSON.parse(keyBundle || '{}')) ?? {};
	const keys = Object.values(credentials).filter(
		(value): value is string => typeof value === 'string' && value.length > 0,
	);
	const url = new URL(request.path, API_ORIGIN);
	for (const [name, value] of Object.entries(request.query))
		url.searchParams.set(name, value);
	const headers = new Headers({
		accept: 'application/json',
		'content-type': 'application/json',
	});
	requestAuth(credentials, id, url, headers);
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
			throw new Error('BotPenguin could not be reached');
		});
		const text = await response.text().catch(() => {
			throw new Error('BotPenguin response body could not be read');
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
			return { output: safeOutput(result, keys) };
		const delay = retryDelay(response, attempt);
		const isSend =
			id === 'whatsapp.sendMessage' || id === 'whatsapp.sendTemplate';
		if (
			response.status === 429 &&
			!isSend &&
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
		const diagnostic = vendorError(result, keys, id, request, status);
		throw new ApiError(
			{ method: request.method, url: request.path },
			{
				url: `${API_ORIGIN}${request.path}`,
				ok: false,
				status,
				statusText: '',
				body: diagnostic.fields,
			},
			`BotPenguin HTTP ${status}: ${diagnostic.message}`,
			response.status === 429 ? { retryAfter: delay } : undefined,
		);
	}
}
