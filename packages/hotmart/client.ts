import { ApiError } from 'corsair/http';
import type { Credentials } from './auth';
import { accessToken, forget } from './auth';
import type { Route } from './endpoints/routes';
import { routes } from './endpoints/routes';

const HOSTS: Record<string, string> = {
	production: 'https://developers.hotmart.com',
	sandbox: 'https://sandbox.hotmart.com',
};
/** The checked input of any operation. The keys differ per operation, so no stricter type fits this shared code. */
export type Args = Record<string, unknown>;
/** What the service sent. It has no type until the output schema of the operation has read it. */
export type Reply = unknown;

const MAX_BYTES = 25 * 1024 * 1024;

class ReplyTooLarge extends Error {}

export function retryAfter(response: Response) {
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
		const code = data?.error;
		return /^[\w.:-]{1,96}$/.test(String(code ?? '')) ? ` ${code}` : '';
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
		case 502:
			return 'took more than 30 seconds. Use a shorter date range or more filters';
		case 400:
		case 422:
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

async function request(
	token: string,
	environment: string,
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
	const url = new URL(HOSTS[environment] + path);
	for (const name of route.query) {
		const value = rest[name];
		delete rest[name];
		if (value == null) continue;
		for (const item of Array.isArray(value) ? value : [value])
			url.searchParams.append(name, String(item));
	}
	const headers: Record<string, string> = {
		Accept: 'application/json',
		Authorization: `Bearer ${token}`,
	};
	let body: string | undefined;
	if (route.method !== 'GET' && Object.keys(rest).length > 0) {
		headers['Content-Type'] = 'application/json';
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
				`Hotmart ${id}: the service ${reason(response.status)} (${response.status}${errorCode(text)}).${response.status >= 500 ? unsure : ''}`,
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
				`Hotmart ${id}: the service refused the request (422${errorCode(text)}).`,
			);
		return JSON.parse(text);
	} catch (error) {
		if (error instanceof ApiError) throw error;
		// The status said yes, so the change is made even if its reply is cut off or no JSON.
		if (accepted)
			throw new Error(
				`Hotmart ${id}: the service accepted the change, but its reply couldn't be read.${unsure}`,
			);
		const problem =
			error instanceof ReplyTooLarge
				? 'the reply is larger than 25 MB. Ask for a smaller page or date range'
				: 'the request failed or the reply was unreadable';
		throw new Error(`Hotmart ${id}: ${problem}.${unsure}`);
	}
}

export async function send(key: string, id: keyof typeof routes, args: Args) {
	const { environment, ...credentials }: Credentials & { environment: string } =
		JSON.parse(key);
	const token = await accessToken(credentials);
	try {
		return await request(token, environment, id, args);
	} catch (error) {
		if (!(error instanceof ApiError) || error.status !== 401) throw error;
		// Hotmart refused the token before doing anything, so one more try is safe.
		await forget(credentials, token);
		return request(await accessToken(credentials), environment, id, args);
	}
}
