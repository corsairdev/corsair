import { ApiError } from 'corsair/http';
import type { Route } from './endpoints/routes';
import { routes } from './endpoints/routes';

/** Digistore24's own error numbers, which often arrive with status 200. */
const STATUS: Record<number, number> = {
	2: 401,
	3: 400,
	4: 404,
	5: 403,
	9: 404,
	10: 401,
	11: 500,
	12: 429,
};

/** Nested values are written the way PHP reads them: buyer[email], addons[0][product_id]. */
function append(target: URLSearchParams, name: string, value: Args[string]) {
	if (value == null) return;
	if (typeof value === 'object')
		for (const [key, item] of Object.entries(value))
			append(target, `${name}[${key}]`, item);
	else target.append(name, String(value));
}

const BASE_URL = 'https://www.digistore24.com/api/call';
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
		if (!Number.isInteger(data?.code)) return '';
		// The names of the refused inputs, as the reference spells them.
		const inputs = Object.keys(data.field_errors ?? {})
			.filter((name) => /^[\w[\]-]{1,80}$/.test(name))
			.slice(0, 5);
		return `, code ${data.code}${inputs.length ? `, check ${inputs.join(', ')}` : ''}`;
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
		case 422:
			return 'refused this for a business reason, which its own pages explain';
		case 400:
			return 'rejected the request fields';
		case 401:
			return 'could not authenticate the account';
		case 403:
			return 'denied access';
		case 404:
			return 'could not find the record';
		case 409:
			return 'conflicts with the current state';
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

	const path = route.path.replace(/\{(\w+)\}/g, (_, name: string) => {
		const value = String(rest[name]);
		delete rest[name];
		return encodeURIComponent(value);
	});
	Object.assign(rest, route.fixed);
	const url = new URL(BASE_URL + path);
	for (const name of route.query) {
		const value = rest[name];
		delete rest[name];
		if (value == null) continue;
		append(url.searchParams, name, value);
	}
	const headers: Record<string, string> = {
		Accept: 'application/json',
		'X-DS-API-KEY': key,
	};
	let body: string | undefined;
	if (route.contentType) {
		headers['Content-Type'] = route.contentType;
		if (route.contentType === 'application/json')
			body = JSON.stringify(route.raw ? rest[route.raw] : rest);
		else {
			const form = new URLSearchParams();
			for (const [name, value] of Object.entries(rest))
				append(form, name, value);
			body = form.toString();
		}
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
				`Digistore24 ${id}: the service ${reason(response.status)} (${response.status}${errorCode(text)}).${response.status >= 500 ? unsure : ''}`,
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
				`Digistore24 ${id}: the service refused the request (422${errorCode(text)}).`,
			);
		const reply = JSON.parse(text);
		// Digistore24 answers most failures with status 200, so only `result` counts.
		if (reply?.result != null && reply.result !== 'success') {
			const status = STATUS[Number(reply?.code)] ?? 422;
			throw new ApiError(
				{ method: route.method, url: id },
				{
					url: id,
					ok: false,
					status,
					statusText: 'Request failed',
					body: undefined,
				},
				`Digistore24 ${id}: the service ${reason(status)} (${status}${errorCode(text)}).${status >= 500 ? unsure : ''}`,
				{ retryAfter: retryAfter(response) },
			);
		}
		const whole = reply?.result === 'success' && Object.hasOwn(reply, 'data');
		if (!whole && !route.empty) throw new Error('no data');
		const data = reply?.data ?? null;
		// The one stored password a read returns: it signs the notifications.
		if (id === 'webhooks.get' && data && typeof data === 'object')
			Reflect.deleteProperty(data, 'sha_passphrase');
		return data;
	} catch (error) {
		if (error instanceof ApiError) throw error;
		// The status said yes, so the change is made even if its reply is cut off or no JSON.
		if (accepted)
			throw new Error(
				`Digistore24 ${id}: the service accepted the change, but its reply couldn't be read.${unsure}`,
			);
		const problem =
			error instanceof ReplyTooLarge
				? 'the reply is larger than 25 MB. Ask for a smaller page or date range'
				: 'the request failed or the reply was unreadable';
		throw new Error(`Digistore24 ${id}: ${problem}.${unsure}`);
	}
}
