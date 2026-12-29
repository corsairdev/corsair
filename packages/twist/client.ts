import { AuthMissingError } from 'corsair/core';
import type { FileInput } from 'corsair/http';
import { ApiError, resolveFileInput } from 'corsair/http';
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
		throw new AuthMissingError('twist', 'access_token');
	const { path, query, method, riskLevel } = routes[id];
	const url = new URL(
		'https://api.twist.com' +
			path.replace(/\{(\w+)\}/g, (_, n: string) =>
				encodeURIComponent(String(args[n])),
			),
	);

	// Form and query fields use JSON strings for arrays, booleans and nested objects.
	const encode = (value: unknown) =>
		typeof value === 'string' ? value : JSON.stringify(value);
	for (const n of query) {
		const value = args[n];
		if (value !== undefined) url.searchParams.set(n, encode(value));
	}
	const headers = new Headers({
		Authorization: 'Bearer ' + key,
		Accept: 'application/json',
		'User-Agent': 'Corsair-Twist/0.1',
	});
	let body: URLSearchParams | FormData | undefined;
	if (routes[id].multipart) {
		const field = id === 'attachments.upload' ? 'file_name' : 'image';
		// The route schema already validated the file before the shared transport widened its type.
		const file = await resolveFileInput(args[field] as FileInput, {
			maxBytes: (field === 'image' ? 10 : 100) * 1024 * 1024,
		});
		body = new FormData();
		if (args.attachment_id)
			body.append('attachment_id', String(args.attachment_id));
		body.append(field, file.file, file.filename);
	} else if (method === 'POST') {
		body = new URLSearchParams();
		for (const [name, value] of Object.entries(args))
			if (value !== undefined) body.append(name, encode(value));
		if (Buffer.byteLength(body.toString()) > 5 * 1024 * 1024)
			throw new Error('Twist request exceeds 5 MiB');
		headers.set('Content-Type', 'application/x-www-form-urlencoded');
	}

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
		throw new Error('Twist ' + id + ' connection failed.' + warning);
	}

	if (!response.ok) {
		// Error bodies may be plain text, empty, or JSON depending on the gateway.
		const failureBody: unknown = await response.json().catch(() => undefined);
		const problem =
			failureBody && typeof failureBody === 'object'
				? // The object check above allows looking up vendor-specific error fields.
					(failureBody as Fields)
				: {};
		const code = errorCode(problem, key);
		const status =
			response.status === 403 && code === '200' ? 401 : response.status;
		throw new ApiError(
			{ method, url: id },
			{ status, ok: false, statusText: 'Request failed', url: id, body: {} },
			'Twist ' +
				id +
				' failed (' +
				status +
				(code ? ' ' + code : '') +
				')' +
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
		throw new Error('Twist ' + id + ' returned invalid JSON.' + warning);
	}
	if (value && typeof value === 'object') {
		// Session user records can include the user's access token.
		if (
			id === 'users.current' ||
			id === 'users.updateProfile' ||
			id === 'users.updateAvatar'
		) {
			Reflect.deleteProperty(value, 'token');
			Reflect.deleteProperty(value, 'comet_channel');
		}
		if (id === 'urlJoin.get' && 'url' in value) return { enabled: !!value.url };
		const code =
			'error_code' in value
				? value.error_code
				: 'error' in value && Array.isArray(value.error)
					? value.error[0]
					: undefined;
		if (code === 200 || code === '200')
			throw new ApiError(
				{ method, url: id },
				{
					status: 401,
					ok: false,
					statusText: 'Invalid token',
					url: id,
					body: {},
				},
				'Twist ' + id + ' failed with code 200.',
			);
		if (typeof code === 'number') {
			// Twist maps codes 201 and 204 to server failures. Unknown outcomes
			// must not invite replay of a potentially completed send.
			const refused =
				[19, 20, 202, 203, 205, 213, 406].includes(code) ||
				(code >= 101 && code <= 133 && code !== 123);
			throw new Error(
				'Twist ' +
					id +
					' failed with code ' +
					code +
					'.' +
					(refused ? ' Request refused.' : warning),
			);
		}
	}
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

// Only fixed machine codes can leave the transport. Messages may contain customer data.
// Vendor failures may contain strings or numbers, or omit the code.
function safeCode(value: unknown, credential: string) {
	const code =
		typeof value === 'string' || typeof value === 'number' ? String(value) : '';
	return /^[A-Za-z0-9_.:-]{1,96}$/.test(code) && !code.includes(credential)
		? code
		: '';
}
function errorCode(problem: Fields, credential: string) {
	if ('error_code' in problem) return safeCode(problem.error_code, credential);
	if (Array.isArray(problem.error))
		return safeCode(problem.error[0], credential);
	return safeCode(
		problem.code ?? problem.type ?? problem.errorcode,
		credential,
	);
}
