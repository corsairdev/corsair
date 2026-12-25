import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { routes } from './endpoints/routes';

// What a caller or RD Station sent, before a schema has checked it.
type Unchecked = unknown;
type Id = keyof typeof routes;
// Endpoint-specific fields include typed bodies, path and query parameters.
type Fields = Record<string, Unchecked>;
function retryAfter(r: Response) {
	const h = r.headers.get('retry-after');
	if (!h) return;
	const ms = /^\d+$/.test(h) ? Number(h) * 1000 : Date.parse(h) - Date.now();
	return Number.isFinite(ms) ? Math.max(0, ms) : undefined;
}
// "'lead_limiter' rate limit exceeded for 86400 second(s) period for key 'lead@…'"
// The text holds a contact's email, so only the period leaves here.
function quotaHours(failure: Unchecked) {
	if (!failure || typeof failure !== 'object' || !('error' in failure)) return;
	const seconds = Number(
		/exceeded for (\d+) second/.exec(String(failure.error))?.[1],
	);
	return seconds > 60 ? Math.ceil(seconds / 3600) : undefined;
}
const REFUSAL = ['success', 'status', 'error', 'errors', 'code', 'message'];
/** Whether a reply says no: success is false, or there is nothing but an error in it. */
function saysNo(value: Unchecked, empty: boolean) {
	if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
	if ('success' in value && typeof value.success === 'boolean')
		return !value.success;
	const errors = 'errors' in value ? value.errors : undefined;
	const failed =
		('error' in value && Boolean(value.error)) ||
		(Array.isArray(errors) ? errors.length > 0 : Boolean(errors));
	return (
		failed && (empty || Object.keys(value).every((k) => REFUSAL.includes(k)))
	);
}
export async function send(
	key: string,
	id: Id,
	args: Fields,
	// Each operation validates the decoded reply with its own response schema.
): Promise<Unchecked> {
	const conversion = key?.startsWith('conversion ');
	if (conversion !== (id === 'conversions.submitWithKey'))
		throw new AuthMissingError('rdstation', conversion ? 'oauth_2' : 'api_key');
	if (conversion) key = key.slice(11);
	if (!key || /[^!-~]/.test(key))
		throw new AuthMissingError('rdstation', 'access_token');
	const { path, query, method, riskLevel } = routes[id];
	const url = new URL(
		'https://api.rd.services' +
			path.replace(/\{(\w+)\}/g, (_, n: string) =>
				encodeURIComponent(String(args[n])),
			),
	);

	for (const n of query) {
		const value = args[n];
		if (value === undefined) continue;
		if (
			Array.isArray(value) &&
			// Each csv list is a constant of its own. As strings they can be searched.
			!(routes[id].csv as readonly string[]).includes(n)
		) {
			for (const item of value) url.searchParams.append(n, String(item));
		} else url.searchParams.set(n, String(value));
	}
	const headers = new Headers({
		Authorization: 'Bearer ' + key,
		Accept: 'application/json',
		'Content-Type': 'application/json',
		'User-Agent': 'Corsair-Rdstation/0.1',
	});
	if (conversion) {
		headers.delete('Authorization');
		url.searchParams.set('api_key', key);
	}
	const body = JSON.stringify(args.body);
	if (body === undefined && method !== 'GET')
		headers.set('Content-Length', '0');
	const warning =
		riskLevel === 'read' ? '' : ' Check the outcome before retrying.';
	let response: Response;
	try {
		response = await fetch(url, {
			method,
			headers,
			body,
			redirect: 'manual',
			signal: AbortSignal.timeout(60000),
		});
	} catch {
		throw new Error('RD Station ' + id + ' connection failed.' + warning);
	}

	// The error for a refused call. RD Station says why in the body.
	const refused = (status: number, failure: Unchecked) => {
		const error =
			typeof failure === 'object' &&
			failure !== null &&
			'errors' in failure &&
			failure.errors
				? Array.isArray(failure.errors)
					? failure.errors[0]
					: failure.errors
				: failure;
		const code =
			error && typeof error === 'object'
				? (error.error_type ??
					error.code ??
					error.error_code ??
					error.type ??
					error.error)
				: undefined;
		const label: Record<number, string> = {
			400: 'Check the request fields',
			401: 'Reconnect the account',
			403: 'Check account permissions',
			404: 'Resource not found',
			409: 'Conflict with the current record',
			422: 'Check the supplied values',
			429: 'Rate limit reached',
		};
		const hours = status === 429 ? quotaHours(failure) : undefined;
		const reason =
			' ' +
			(label[status] ??
				(status >= 500 ? 'Service unavailable' : 'Request refused')) +
			(typeof code === 'string' &&
			/^[A-Za-z0-9_.:-]{1,96}$/.test(code) &&
			!code.includes(key)
				? ' (' + code + ')'
				: '') +
			// The path comes from the reference, such as $.payload.tags.
			(error &&
			typeof error === 'object' &&
			typeof error.path === 'string' &&
			/^[\w$.]{1,80}$/.test(error.path)
				? ' at ' + error.path
				: '');
		return new ApiError(
			{ method, url: id },
			{
				status,
				ok: false,
				statusText: 'Request failed',
				url: id,
				body: { quotaHours: hours },
			},
			'RD Station ' +
				id +
				' failed (' +
				status +
				')' +
				reason +
				(hours ? '. This limit covers ' + hours + ' hours.' : '') +
				(status >= 500 || status === 408 ? warning : ''),
			{ retryAfter: retryAfter(response) },
		);
	};
	if (!response.ok)
		throw refused(
			response.status,
			await response.json().catch(() => undefined),
		);

	// Request and response shapes vary by operation and are checked at runtime.
	let value: Unchecked;
	try {
		const text = await response.text();
		value = text.trim() ? JSON.parse(text) : null;
	} catch {
		throw new Error(
			riskLevel === 'read'
				? 'RD Station ' + id + ' returned an unreadable reply.'
				: 'RD Station accepted ' +
						id +
						", but its reply couldn't be read." +
						warning,
		);
	}
	// A 200 can still hold a refusal.
	const empty = 'empty' in routes[id];
	if (saysNo(value, empty)) throw refused(400, value);
	// Nothing useful comes back from a delete, so any other answer is a success.
	if (empty) return null;
	// Only webhook records and feed definitions can contain stored destination credentials.
	function clean(record: object) {
		if ('auth_key' in record) Reflect.deleteProperty(record, 'auth_key');
		if ('auth_header' in record) Reflect.deleteProperty(record, 'auth_header');
		if ('password' in record) Reflect.deleteProperty(record, 'password');
		// The reference doesn't say what a feed's credentials hold.
		if ('credentials' in record && record.credentials)
			record.credentials = '***';
		if ('url' in record && typeof record.url === 'string') {
			try {
				const url = new URL(record.url);
				// The query of a saved address often holds a key, under any name.
				const names = [...new Set(url.searchParams.keys())];
				if (url.password || names.length) {
					if (url.password) url.password = '***';
					for (const name of names) url.searchParams.set(name, '***');
					record.url = url.toString();
				}
			} catch {
				Reflect.deleteProperty(record, 'url');
			}
		}
	}
	if (
		value &&
		typeof value === 'object' &&
		(id.startsWith('subscriptions.') || id.startsWith('catalogs.'))
	) {
		const rows = Array.isArray(value)
			? value
			: 'webhooks' in value && Array.isArray(value.webhooks)
				? value.webhooks
				: [value];
		for (const item of rows) if (item && typeof item === 'object') clean(item);
	}
	return value;
}
export async function sendAuthorized(
	ctx: { key: string; _refreshAuth?: () => Promise<string> },
	id: Id,
	args: Fields,
) {
	try {
		return await send(ctx.key, id, args);
	} catch (error) {
		if (
			!(error instanceof ApiError) ||
			error.status !== 401 ||
			!ctx._refreshAuth ||
			routes[id].riskLevel === 'read'
		)
			throw error;
		const fresh = await ctx._refreshAuth();
		return send(fresh, id, args);
	}
}
