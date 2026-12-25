import { ApiError } from 'corsair/http';
import type { Route } from './endpoints/routes';
import { routes } from './endpoints/routes';

// Replies are parsed JSON, so each field is checked before it is changed.
function withoutKey(rule: Reply) {
	const { action_data } = (rule ?? {}) as { action_data?: Reply };
	if (action_data && typeof action_data === 'object')
		Reflect.deleteProperty(action_data, 'api_key');
}

const BASE_URL = 'https://api.plugandpay.com/v2';
/** The checked input of any operation. The keys differ per operation, so no stricter type fits this shared code. */
export type Args = Record<string, unknown>;
/** What the service sent. It has no type until the output schema of the operation has read it. */
export type Reply = unknown;

const MAX_BYTES = 25 * 1024 * 1024;

class ReplyTooLarge extends Error {}

function retryAfter(response: Response) {
	const header = response.headers.get('Retry-After');
	if (!header) return undefined;
	const ms = Number.isFinite(Number(header))
		? Number(header) * 1000
		: Date.parse(header) - Date.now();
	return Number.isFinite(ms) ? Math.max(0, ms) : undefined;
}

async function readText(response: Response) {
	if (!response.body) return '';
	const reader = response.body.getReader();
	const parts: Uint8Array[] = [];
	let size = 0;
	try {
		while (true) {
			const chunk = await reader.read();
			if (chunk.done) break;
			size += chunk.value.length;
			if (size > MAX_BYTES) {
				await reader.cancel();
				throw new ReplyTooLarge();
			}
			parts.push(chunk.value);
		}
		return Buffer.concat(parts).toString('utf8');
	} finally {
		reader.releaseLock();
	}
}

// The body is whatever the vendor sent, so each field is checked before use.
function errorCode(body: string) {
	try {
		const data = JSON.parse(body);
		// Validation errors are keyed by field name, which is safe to repeat.
		const fields = Object.keys(data?.errors ?? {})
			.filter((name) => /^[\w.-]{1,80}$/.test(name))
			.slice(0, 5);
		return fields.length ? `, check ${fields.join(', ')}` : '';
	} catch {
		return '';
	}
}

/** Whether a reply that should say nothing names an error after all. */
function holdsError(reply: Reply) {
	if (!reply || typeof reply !== 'object') return false;
	const { error, errors, errorCode } = reply as Record<string, Reply>;
	// A list or a map of errors can come back empty.
	return Boolean(error || errorCode || Object.keys(Object(errors)).length);
}

function reason(status: number) {
	switch (status) {
		case 409:
			return 'conflicts with the current state. The order may already be refunded';
		case 400:
		case 422:
			return 'rejected the request fields';
		case 401:
			return 'could not authenticate the account';
		case 403:
			return 'denied access';
		case 404:
			return 'could not find the record';
		case 429:
			return 'reached the rate limit';
		default:
			return status >= 500 ? 'is unavailable' : 'refused the request';
	}
}

export async function send(
	key: string,
	id: keyof typeof routes,
	args: Args,
): Promise<Reply> {
	const route: Route = routes[id];
	const rest = { ...args };
	if (route.copyId) rest[route.copyId] = rest.id;
	const path = route.path.replace(/\{(\w+)\}/g, (_, name: string) => {
		const value = String(rest[name]);
		delete rest[name];
		return encodeURIComponent(value);
	});
	const url = new URL(BASE_URL + path);
	for (const name of route.query) {
		const value = rest[name];
		delete rest[name];
		if (value == null) continue;
		for (const item of Array.isArray(value) ? value : [value])
			url.searchParams.append(name, String(item));
	}
	const headers: Record<string, string> = {
		Accept: 'application/json',
		Authorization: `Bearer ${key}`,
		// The reference requires this value.
		'User-Agent': 'CustomApiCall/2',
	};
	let body: string | undefined;
	if (route.method !== 'GET' && Object.keys(rest).length > 0) {
		headers['Content-Type'] = 'application/json';
		if (route.bodyId) {
			rest.id = rest[route.bodyId];
			delete rest[route.bodyId];
		}
		body = JSON.stringify(rest);
	}
	const unsure =
		route.riskLevel === 'read' ? '' : ' Check the outcome before retrying.';
	let accepted = false;
	try {
		const response = await fetch(url, {
			method: route.method,
			headers,
			body,
			redirect: 'error',
			signal: AbortSignal.timeout(60_000),
		});
		accepted = response.ok && route.riskLevel !== 'read';
		const read = readText(response);
		// An error keeps its status even when its text can't be read.
		const text = await (response.ok ? read : read.catch(() => ''));
		if (!response.ok)
			throw new ApiError(
				{ method: route.method, url: id },
				{
					url: id,
					ok: false,
					status: response.status,
					statusText: 'Request failed',
					body: undefined,
				},
				`Plug&Pay ${id}: the service ${reason(response.status)} (${response.status}${errorCode(text)}).${response.status >= 500 ? unsure : ''}`,
				{ retryAfter: retryAfter(response) },
			);
		if (!text.trim() && route.empty) return null;
		if (route.empty && holdsError(JSON.parse(text)))
			throw new ApiError(
				{ method: route.method, url: id },
				{
					url: id,
					ok: false,
					status: 422,
					statusText: 'Request failed',
					body: undefined,
				},
				`Plug&Pay ${id}: the service refused the request (422${errorCode(text)}).`,
			);
		const reply = JSON.parse(text);
		// A webhook rule holds the key that signs its deliveries.
		if (id.startsWith('rules.'))
			for (const rule of Array.isArray(reply?.data)
				? reply.data
				: [reply?.data])
				withoutKey(rule);
		return reply;
	} catch (error) {
		if (error instanceof ApiError) throw error;
		// The status said yes, so the change is made even if its reply is cut off or no JSON.
		if (accepted)
			throw new Error(
				`Plug&Pay ${id}: the service accepted the change, but its reply couldn't be read.${unsure}`,
			);
		const problem =
			error instanceof ReplyTooLarge
				? 'the reply is larger than 25 MB. Ask for a smaller page or date range'
				: 'the request failed or the reply was unreadable';
		throw new Error(`Plug&Pay ${id}: ${problem}.${unsure}`);
	}
}
