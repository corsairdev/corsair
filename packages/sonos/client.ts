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
		const failure: unknown = await response.json().catch(() => undefined);
		const code =
			failure && typeof failure === 'object' && 'errorCode' in failure
				? failure.errorCode
				: undefined;
		const reason =
			typeof code === 'string' &&
			[
				'ERROR_NO_CONTENT',
				'ERROR_INVALID_OBJECT_ID',
				'ERROR_MISSING_PARAMETERS',
				'ERROR_INVALID_PARAMETER',
				'ERROR_UNSUPPORTED_COMMAND',
				'ERROR_NOT_CAPABLE',
				'ERROR_COMMAND_FAILED',
			].includes(code)
				? ' ' + code
				: '';

		throw new ApiError(
			{ method, url: id },
			{ status, ok: false, statusText: 'Request failed', url: id, body: {} },
			'Sonos ' +
				id +
				' failed (' +
				status +
				')' +
				reason +
				(status >= 500 ? warning : ''),
			{ retryAfter: retryAfter(response) },
		);
	}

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
			'Sonos ' + id + ' failed.' + (clear ? ' Request refused.' : warning),
		);
	}
	return value;
}
