import { AuthMissingError } from 'corsair/core';
import { ApiError, toFileOutput } from 'corsair/http';
import { routes } from './endpoints/routes';

type Id = keyof typeof routes;
// Endpoint-specific fields include typed bodies, path and query parameters.
type Fields = Record<string, unknown>;
function retryAfter(r: Response) {
	const h = r.headers.get('retry-after');
	if (!h) {
		const reset = Number(r.headers.get('x-ratelimit-reset'));
		return reset > 0 && Number.isFinite(reset)
			? Math.max(0, reset * 1000 - Date.now())
			: undefined;
	}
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
		throw new AuthMissingError('sumup', 'access_token');
	const { path, query, method, riskLevel } = routes[id];
	const url = new URL(
		'https://api.sumup.com' +
			path.replace(/\{(\w+)\}/g, (_, n: string) =>
				encodeURIComponent(String(args[n])),
			),
	);

	for (const n of query) {
		const value = args[n];
		if (value !== undefined)
			for (const item of Array.isArray(value) ? value : [value])
				url.searchParams.append(n, String(item));
	}
	const headers = new Headers({
		Authorization: 'Bearer ' + key,
		Accept: args.format === 'csv' ? 'text/csv' : 'application/json',
		'User-Agent': 'Corsair-SumUp/0.1',
	});
	// The input names its unit. SumUp's own field is just `amount`.
	const body = JSON.stringify(
		id === 'transactions.refund' && isObject(args.body)
			? { amount: args.body.amount_minor }
			: args.body,
	);
	if (method !== 'GET') headers.set('Content-Type', 'application/json');
	const warning =
		riskLevel === 'read'
			? ''
			: id === 'readers.startCheckout'
				? ' The customer may have paid. Find your affiliate.foreign_transaction_id with transactions.get, or look for the payment in SumUp, before charging again.'
				: ' Check the outcome before retrying.';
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
		throw new Error('SumUp ' + id + ' connection failed.' + warning);
	}

	if (!response.ok) {
		// Error bodies may be plain text, empty, or JSON depending on the gateway.
		const failureBody: unknown = await response.json().catch(() => undefined);
		const first: unknown = Array.isArray(failureBody)
			? failureBody[0]
			: failureBody;
		const code = errorCode(isObject(first) ? first : {}, key);
		const status = response.status;
		throw new ApiError(
			{ method, url: id },
			{ status, ok: false, statusText: 'Request failed', url: id, body: {} },
			'SumUp ' +
				id +
				' failed (' +
				status +
				(code ? ' ' + code : '') +
				')' +
				(code === 'CHECKOUT_PROCESSED'
					? '. An earlier attempt finished, so the payment may have gone through. Read checkouts.get for the result.'
					: status >= 500 || status === 408
						? warning
						: ''),
			{ retryAfter: retryAfter(response) },
		);
	}

	if (args.format === 'csv') {
		const max = 128 * 1024 * 1024;
		if (Number(response.headers.get('content-length')) > max) {
			await response.body?.cancel().catch(() => undefined);
			throw new Error('SumUp response too large (128 MiB)');
		}
		const chunks: Uint8Array[] = [];
		const reader = response.body?.getReader();
		if (!reader) throw new Error('Missing SumUp CSV');
		let total = 0;
		while (true) {
			const { done, value } = await reader.read();
			if (done) break;
			total += value.byteLength;
			if (total > max) {
				await reader.cancel();
				throw new Error('SumUp response too large (128 MiB)');
			}
			chunks.push(value);
		}
		const bytes = Buffer.concat(chunks, total);
		const media = response.headers
			.get('content-type')
			?.split(';')[0]
			?.trim()
			.toLowerCase();
		const prefix = bytes.subarray(0, 4096).toString('utf8').trimStart();
		if (
			!total ||
			!prefix ||
			(media &&
				![
					'text/csv',
					'application/csv',
					'text/plain',
					'application/octet-stream',
				].includes(media)) ||
			/^(?:<|\{|\[)/.test(prefix)
		)
			throw new Error('Invalid SumUp CSV');
		return toFileOutput(bytes, 'text/csv', {
			maxBytes: max,
			filename: id.replace('.', '-') + '.csv',
		});
	}

	// Each route checks its own JSON shape after decoding.
	let data: unknown;
	try {
		const text = await response.text();
		data = text.trim() ? decode(text) : null;
	} catch {
		throw new Error('SumUp ' + id + ' returned invalid JSON.' + warning);
	}
	if (isObject(data)) {
		const code = errorCode(data, key);
		if (
			code &&
			(('error_code' in data && 'message' in data) ||
				('errorCode' in data && ('description' in data || 'message' in data)) ||
				('error' in data && 'error_description' in data) ||
				('type' in data &&
					'title' in data &&
					typeof data.status === 'number' &&
					data.status >= 400))
		) {
			throw new Error(
				'SumUp ' +
					id +
					' failed (' +
					code +
					').' +
					(/timeout|unknown|unavailable|internal|processing|gateway/i.test(code)
						? warning
						: ' Request refused.'),
			);
		}
	}

	for (const entry of Array.isArray(data) ? data : [data]) {
		if (!isObject(entry)) continue;
		if (
			id.startsWith('readers.') &&
			isObject(entry.data) &&
			isObject(entry.data.menu_lock)
		)
			Reflect.deleteProperty(entry.data.menu_lock, 'passcode');
		if (id.startsWith('members.') || id === 'memberships.list') {
			for (const member of Array.isArray(entry.items) ? entry.items : [entry])
				if (isObject(member) && isObject(member.user))
					Reflect.deleteProperty(member.user, 'password');
		}
		if (id.startsWith('checkouts.') && typeof entry.return_url === 'string') {
			try {
				const url = new URL(entry.return_url);
				let masked = false;
				for (const name of new Set(url.searchParams.keys()))
					if (
						/^(token|api_key|secret|access_token|signature|password)$/i.test(
							name,
						)
					) {
						url.searchParams.set(name, '***');
						masked = true;
					}
				if (url.password || masked) {
					if (url.password) url.password = '***';
					entry.return_url = url.href;
				}
			} catch {
				Reflect.deleteProperty(entry, 'return_url');
			}
		}
	}

	return data;
}
// Only decoded JSON objects carry vendor error fields.
function isObject(value: unknown): value is Fields {
	return !!value && typeof value === 'object' && !Array.isArray(value);
}
// An HTTP response can contain any JSON root before schema validation.
const decode = (text: string): unknown => JSON.parse(text);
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
	// SumUp nests some reasons in `errors`, as one object or as a list.
	const nested = Array.isArray(problem.errors)
		? problem.errors[0]
		: problem.errors;
	if (isObject(nested)) {
		const max = nested.max_refundable_amount;
		const parts = [
			safeCode(nested.code ?? nested.type, credential),
			safeCode(nested.reason, credential),
			typeof max === 'number' ? 'max_refundable_amount=' + max : '',
		].filter(Boolean);
		if (parts.length) return parts.join(' ');
	}
	return safeCode(
		problem.error_code ??
			problem.errorCode ??
			problem.code ??
			problem.errorcode ??
			(typeof problem.type === 'string'
				? problem.type.split('/').pop()
				: undefined) ??
			problem.error,
		credential,
	);
}
