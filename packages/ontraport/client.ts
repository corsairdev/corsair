import { ApiError } from 'corsair/http';
import type { Route } from './endpoints/routes';
import { routes } from './endpoints/routes';

/** Lists go out as one comma-separated value, the way the reference shows them. */
function append(target: URLSearchParams, name: string, value: Args[string]) {
	if (value == null) return;
	target.append(name, Array.isArray(value) ? value.join(',') : String(value));
}

// Webhook settings and their log can hold headers the customer added, API keys included.
function hideHeaders(text: Reply) {
	if (typeof text !== 'string' || !text.includes('headers')) return text;
	try {
		const settings = JSON.parse(text);
		if (Array.isArray(settings.headers))
			settings.headers = settings.headers.map((line: Reply) =>
				String(line).replace(/:.*$/s, ': ***'),
			);
		else if (settings.headers && typeof settings.headers === 'object')
			for (const name of Object.keys(settings.headers))
				settings.headers[name] = '***';
		return JSON.stringify(settings);
	} catch {
		return text;
	}
}

// Rows arrive as parsed JSON, so each field is checked before it is changed.
function clean(id: string, args: Args, data: Reply) {
	// The generic calls reach the same records by type: 187 is a webhook log, 145 a webhook.
	const type = Number(args.objectID);
	const field =
		id.startsWith('webhookLogs.') || type === 187
			? 'request'
			: id.startsWith('webhooks.') || type === 145
				? 'data'
				: undefined;
	if (field)
		for (const row of Array.isArray(data) ? data : [data])
			if (row && typeof row === 'object' && field in row) {
				const known = row as Record<string, Reply>;
				known[field] = hideHeaders(known[field]);
			}
	return data;
}

const BASE_URL = 'https://api.ontraport.com/1';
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
		const code = data?.code || data?.error_code;
		return /^[\w.:-]{1,96}$/.test(String(code ?? '')) ? ` ${code}` : '';
	} catch {
		return '';
	}
}

function reason(status: number) {
	switch (status) {
		case 403:
			return 'denied access. The API key may lack this permission';
		case 422:
			return 'could not use a field. Ontraport mostly says this about an invalid email address';
		case 400:
			return 'rejected the request fields';
		case 401:
			return 'could not authenticate the account';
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
	resolved: string,
	id: keyof typeof routes,
	args: Args,
): Promise<Reply> {
	const route: Route = routes[id];
	const rest = { ...args };
	const { key, appId }: { key: string; appId: string } = JSON.parse(resolved);
	if (route.spread) {
		const extra = rest[route.spread];
		delete rest[route.spread];
		// A field can never stand in for a named input such as objectID.
		Object.assign(rest, { ...(extra as object), ...rest });
	}
	// Ontraport reads these as JSON text inside the form or query.
	for (const name of ['condition', 'data', 'notifications'])
		if (route.jsonText?.includes(name) && typeof rest[name] === 'object')
			rest[name] = JSON.stringify(rest[name]);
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
		'Api-Key': key,
		'Api-Appid': appId,
	};
	let body: string | undefined;
	if (route.contentType) {
		headers['Content-Type'] = route.contentType;
		if (route.contentType === 'application/json') body = JSON.stringify(rest);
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
				`Ontraport ${id}: the service ${reason(response.status)} (${response.status}${errorCode(text)}).${response.status >= 500 ? unsure : ''}`,
				{ retryAfter: retryAfter(response) },
			);
		if (!text.trim() && route.empty) return null;
		const reply = JSON.parse(text);
		// The reference: any code but 0 is a failure, whatever the status.
		if (reply?.code)
			throw new ApiError(
				{ method: route.method, url: id },
				{
					url: id,
					ok: false,
					status: 422,
					statusText: 'Request failed',
					body: undefined,
				},
				`Ontraport ${id}: the service refused the request (422${errorCode(text)}).`,
			);
		// Several changes are confirmed without data.
		if (!route.empty && !Object.hasOwn(reply, 'data'))
			throw new Error('no data');
		return clean(id, args, reply?.data ?? null);
	} catch (error) {
		if (error instanceof ApiError) throw error;
		// The status said yes, so the change is made even if its reply is cut off or no JSON.
		if (accepted)
			throw new Error(
				`Ontraport ${id}: the service accepted the change, but its reply couldn't be read.${unsure}`,
			);
		const problem =
			error instanceof ReplyTooLarge
				? 'the reply is larger than 25 MB. Ask for a smaller page or date range'
				: 'the request failed or the reply was unreadable';
		throw new Error(`Ontraport ${id}: ${problem}.${unsure}`);
	}
}
