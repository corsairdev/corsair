import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { routes } from './endpoints/routes';

type Id = keyof typeof routes;
// Endpoint-specific fields include typed bodies, path and query parameters.
type Fields = Record<string, unknown>;
function retryAfter(r: Response) {
	const h = r.headers.get('retry-after');
	if (!h) return;
	const ms = /^\d+$/.test(h) ? Number(h) * 1000 : Date.parse(h) - Date.now();
	return Number.isFinite(ms) ? Math.max(0, ms) : undefined;
}
export async function send(
	key: string,
	id: Id,
	args: Fields,
	// Each operation validates the decoded reply with its own response schema.
): Promise<unknown> {
	if (!key || /[^!-~]/.test(key))
		throw new AuthMissingError('sonos', 'access_token');
	const { path, query, method, riskLevel } = routes[id];
	const url = new URL(
		'https://api.ws.sonos.com/control/api/v1' +
			path.replace(/\{(\w+)\}/g, (_, n: string) =>
				encodeURIComponent(String(args[n])),
			),
	);

	for (const n of query) {
		const value = args[n];
		if (value !== undefined) url.searchParams.set(n, String(value));
	}
	const headers = new Headers({
		Authorization: 'Bearer ' + key,
		Accept: 'application/json',
		'Content-Type': 'application/json',
		'User-Agent': 'Corsair-Sonos/0.1',
	});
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
		throw new Error('Sonos ' + id + ' connection failed.' + warning);
	}

	if (!response.ok) {
		const status = response.status;
		// Request and response shapes vary by operation and are checked at runtime.
		const failure: unknown = await response.json().catch(() => undefined);
		const code =
			failure && typeof failure === 'object' && 'errorCode' in failure
				? failure.errorCode
				: undefined;
		const statusCode =
			failure && typeof failure === 'object' && 'groupStatus' in failure
				? failure.groupStatus
				: undefined;
		const reason =
			statusCode === 'GROUP_STATUS_MOVED' || statusCode === 'GROUP_STATUS_GONE'
				? ' ' + statusCode + '. Read groups.getGroups again and resubscribe.'
				: sonosCode(code, key);
		throw new ApiError(
			{ method, url: id },
			{ status, ok: false, statusText: 'Request failed', url: id, body: {} },
			'Sonos ' +
				id +
				' failed (' +
				status +
				')' +
				reason +
				(status >= 500 || status === 408 ? warning : ''),
			{ retryAfter: retryAfter(response) },
		);
	}

	// Request and response shapes vary by operation and are checked at runtime.
	let value: unknown;
	try {
		const text = await response.text();
		value = text.trim() ? JSON.parse(text) : null;
	} catch {
		throw new Error('Sonos ' + id + ' returned an invalid response.' + warning);
	}
	if (
		value &&
		typeof value === 'object' &&
		'errorCode' in value &&
		typeof value.errorCode === 'string'
	) {
		const clear = [
			'ERROR_INVALID_PARAMETER',
			'ERROR_MISSING_PARAMETERS',
			'ERROR_INVALID_OBJECT_ID',
			'ERROR_INVALID_SYNTAX',
			'ERROR_UNSUPPORTED_COMMAND',
			'ERROR_UNSUPPORTED_NAMESPACE',
			'ERROR_NOT_CAPABLE',
			'ERROR_NO_CONTENT',
		].includes(value.errorCode);
		throw new Error(
			'Sonos ' +
				id +
				' failed' +
				sonosCode(value.errorCode, key) +
				'.' +
				(clear ? ' Request refused.' : warning),
		);
	}
	if (
		value === null &&
		['groups.getGroups', 'households.list', 'playlists.getPlaylists'].includes(
			id,
		)
	)
		return {};
	return value;
}

// A rejected credential is safe to replace once. Never replay an ambiguous write.
// Core handles read retries and tracks refreshes across the call.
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

// Sonos reports command codes in JSON even when the status is 200.
// Non-JSON gateway errors may omit this field or use another data type.
function sonosCode(code: unknown, key: string) {
	return typeof code === 'string' &&
		/^ERROR_[A-Z0-9_]{1,90}$/.test(code) &&
		!code.includes(key)
		? ' ' + code
		: '';
}
