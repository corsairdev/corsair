import { AuthMissingError } from 'corsair/core';
import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';

const TRANSPORT_RETRY_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 0,
	initialRetryDelay: 0,
	backoffMultiplier: 1,
	headerNames: { retryAfter: 'retry-after' },
	isRateLimitError: (status) => status === 429,
};

const EVENT =
	/^(message:(new|sent:new|received:new|delivered|read|reaction|deleted|edited)|whatsapp:account:(connected|disconnected|suspended|resumed|reachout_timelock:(active|cleared))|chat:(new|incoming:new|outgoing:new|responsible:(assigned|unassigned)|renamed)|call:(incoming:(missed|ended)|outgoing:ended|recording:ready|transcript:ready)|waba:(message:(received|delivered|failed|read)|chat:(incoming|outgoing|assigned|unassigned|closed|reopened)|account:(active|disabled|disconnected)|template:(approved|rejected|disabled)))$/;

export function timelinesEvent(value: string): string {
	const event = value.trim();
	if (!EVENT.test(event)) throw new Error('event_type is invalid');
	return event;
}

export function timelinesDigits(value: string, label: string): string {
	const id = value.trim();
	if (!/^\d{1,12}$/.test(id)) throw new Error(`${label} is invalid`);
	return id;
}

export function timelinesFileUid(value: string): string {
	const uid = value.trim();
	if (!/^[A-Za-z0-9-]{8,80}$/.test(uid)) throw new Error('file_uid is invalid');
	return uid;
}

export function timelinesMessageUid(value: string): string {
	const uid = value.trim();
	if (!/^[A-Za-z0-9-]{8,80}$/.test(uid)) {
		throw new Error('before_message is invalid');
	}
	return uid;
}

export function timelinesPhone(value: string): string {
	const phone = value.trim();
	if (!/^[+]?\d{8,15}$/.test(phone)) throw new Error('phone is invalid');
	return phone;
}

export function timelinesText(value: string): string {
	const text = value.trim();
	if (!text || text.length > 2000 || text.includes('\u0000')) {
		throw new Error('text is invalid');
	}
	return text;
}

export function timelinesHttpsUrl(value: string): string {
	let url: URL;
	try {
		url = new URL(value.trim());
	} catch {
		throw new Error('url is invalid');
	}
	if (
		url.protocol !== 'https:' ||
		url.username ||
		url.password ||
		!url.hostname
	) {
		throw new Error('url is invalid');
	}
	return url.toString();
}

export async function timelinesRequest<T>(args: {
	method: 'GET' | 'POST' | 'PUT' | 'DELETE';
	path: string;
	key: string;
	query?: Record<string, string>;
	body?: Record<string, unknown>;
}): Promise<T> {
	if (!args.key.trim() || /[\r\n]/.test(args.key)) {
		throw new AuthMissingError('timelinesai', 'api_key');
	}
	const config: OpenAPIConfig = {
		BASE: 'https://app.timelines.ai/integrations/api',
		VERSION: '1',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		HEADERS: {
			Accept: 'application/json',
			Authorization: `Bearer ${args.key}`,
		},
	};
	const options: ApiRequestOptions = args.body
		? {
				method: args.method,
				url: args.path,
				query: args.query,
				body: args.body,
				mediaType: 'application/json',
			}
		: {
				method: args.method,
				url: args.path,
				query: args.query,
			};
	try {
		const body = await request<T>(config, options, {
			rateLimitConfig: TRANSPORT_RETRY_CONFIG,
		});
		assertOk(body);
		return body;
	} catch (error) {
		if (error instanceof ApiError) throw withoutSecrets(error, args.key);
		throw error;
	}
}

function assertOk(body: unknown) {
	if (!body || typeof body !== 'object' || Array.isArray(body)) return;
	if ((body as { status?: unknown }).status === 'error') {
		throw new Error('TimelinesAI request failed');
	}
}

function withoutSecrets(error: ApiError, key: string): ApiError {
	const url = (error.request.url.split('?')[0] ?? '').split(key).join('');
	return new ApiError(
		{ method: error.request.method, url },
		{
			url: '',
			ok: false,
			status: error.status,
			statusText: error.statusText,
			body: undefined,
		},
		`TimelinesAI HTTP ${error.status}`,
		{
			retryAfter: error.retryAfter,
			rateLimitReset: error.rateLimitReset,
			rateLimitRemaining: error.rateLimitRemaining,
			rateLimitLimit: error.rateLimitLimit,
		},
	);
}

const NO_DEK_ERROR_PATTERN = /no dek found/i;

export async function tryGetStoredKey(
	getter: (() => Promise<string | null | undefined>) | undefined,
): Promise<string | undefined> {
	if (!getter) return undefined;
	try {
		const value = await getter();
		return value?.trim() || undefined;
	} catch (error) {
		if (error instanceof Error && NO_DEK_ERROR_PATTERN.test(error.message)) {
			return undefined;
		}
		throw error;
	}
}

function record(value: unknown): Record<string, unknown> | undefined {
	return value && typeof value === 'object' && !Array.isArray(value)
		? (value as Record<string, unknown>)
		: undefined;
}

function malformed(): Error {
	return new Error('TimelinesAI returned an unexpected response');
}

/** Documented success bodies are `{ status: "ok", data }`. */
function dataOf(body: unknown): unknown {
	const root = record(body);
	if (!root || root.status !== 'ok' || !('data' in root)) throw malformed();
	return root.data;
}

function listOf(value: unknown): unknown[] {
	if (!Array.isArray(value)) throw malformed();
	return value;
}

function morePages(data: unknown): { has_more_pages?: boolean } {
	const more = record(data)?.has_more_pages;
	return typeof more === 'boolean' ? { has_more_pages: more } : {};
}

export function projectChats(body: unknown): {
	chats: { id: string; name?: string; is_group?: boolean }[];
	has_more_pages?: boolean;
} {
	const data = dataOf(body);
	const rows = listOf(record(data)?.chats);
	return {
		...morePages(data),
		chats: rows.flatMap((item) => {
			const row = record(item);
			if (!row || (typeof row.id !== 'number' && typeof row.id !== 'string')) {
				throw malformed();
			}
			return [
				{
					id: String(row.id),
					...(typeof row.name === 'string' ? { name: row.name } : {}),
					...(typeof row.is_group === 'boolean'
						? { is_group: row.is_group }
						: {}),
				},
			];
		}),
	};
}

export function projectMessages(body: unknown): {
	messages: { uid: string; from_me?: boolean; timestamp?: string }[];
	has_more_pages?: boolean;
} {
	const data = dataOf(body);
	const rows = listOf(record(data)?.messages);
	return {
		...morePages(data),
		messages: rows.flatMap((item) => {
			const row = record(item);
			if (!row || typeof row.uid !== 'string') throw malformed();
			return [
				{
					uid: row.uid,
					...(typeof row.from_me === 'boolean' ? { from_me: row.from_me } : {}),
					...(typeof row.timestamp === 'string'
						? { timestamp: row.timestamp }
						: {}),
				},
			];
		}),
	};
}

export function projectFiles(body: unknown): {
	files: {
		uid: string;
		filename?: string;
		size?: number;
		mime_type?: string;
	}[];
} {
	const rows = listOf(dataOf(body));
	return {
		files: rows.flatMap((item) => {
			const row = record(item);
			if (!row || typeof row.uid !== 'string') throw malformed();
			return [
				{
					uid: row.uid,
					...(typeof row.filename === 'string'
						? { filename: row.filename }
						: {}),
					...(typeof row.size === 'number' ? { size: row.size } : {}),
					...(typeof row.mimetype === 'string'
						? { mime_type: row.mimetype }
						: {}),
				},
			];
		}),
	};
}

export function projectFile(body: unknown): {
	uid?: string;
	filename?: string;
	size?: number;
	mime_type?: string;
} {
	const row = record(dataOf(body));
	if (!row || typeof row.uid !== 'string') throw malformed();
	return {
		uid: row.uid,
		...(typeof row.filename === 'string' ? { filename: row.filename } : {}),
		...(typeof row.size === 'number' ? { size: row.size } : {}),
		...(typeof row.mimetype === 'string' ? { mime_type: row.mimetype } : {}),
	};
}

export function projectAccounts(body: unknown): {
	accounts: { status?: string; account_name?: string }[];
} {
	const rows = listOf(record(dataOf(body))?.whatsapp_accounts);
	return {
		accounts: rows.flatMap((item) => {
			const row = record(item);
			if (!row) throw malformed();
			return [
				{
					...(typeof row.status === 'string' ? { status: row.status } : {}),
					...(typeof row.account_name === 'string'
						? { account_name: row.account_name }
						: {}),
				},
			];
		}),
	};
}

export function projectWebhooks(body: unknown): {
	webhooks: { id: string; event_type?: string; enabled?: boolean }[];
} {
	const rows = listOf(dataOf(body));
	return { webhooks: rows.flatMap(projectWebhookRow) };
}

export function projectWebhook(body: unknown): {
	id?: string;
	event_type?: string;
	enabled?: boolean;
} {
	const [row] = projectWebhookRow(dataOf(body));
	if (!row) throw malformed();
	return row;
}

function projectWebhookRow(item: unknown): {
	id: string;
	event_type?: string;
	enabled?: boolean;
}[] {
	const row = record(item);
	if (!row || (typeof row.id !== 'number' && typeof row.id !== 'string')) {
		throw malformed();
	}
	return [
		{
			id: String(row.id),
			...(typeof row.event_type === 'string'
				? { event_type: row.event_type }
				: {}),
			...(typeof row.enabled === 'boolean' ? { enabled: row.enabled } : {}),
		},
	];
}

export function projectMessageUid(body: unknown): { message_uid?: string } {
	const uid = record(dataOf(body))?.message_uid;
	if (typeof uid !== 'string') throw malformed();
	return { message_uid: uid };
}
