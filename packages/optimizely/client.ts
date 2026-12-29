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
	subscription = false,
	// Each operation validates the decoded reply with its own response schema.
): Promise<unknown> {
	if (!key || /[^!-~]/.test(key))
		throw new AuthMissingError('optimizely', 'access_token');
	const { path, query, method, riskLevel } = routes[id];
	const url = new URL(
		'https://api.optimizely.com/v2' +
			path.replace(/\{(\w+)\}/g, (_, n: string) =>
				encodeURIComponent(String(args[n])),
			),
	);

	for (const n of query) {
		const value = args[n];
		// Search mixes CSV fields with repeated parameters such as project_id.
		if (
			id === 'search.query' &&
			['project_type', 'expand', 'status'].includes(n) &&
			Array.isArray(value)
		)
			url.searchParams.set(n, value.join(','));
		else if (value !== undefined)
			for (const item of Array.isArray(value) ? value : [value])
				url.searchParams.append(n, String(item));
	}
	const headers = new Headers({
		Authorization: 'Bearer ' + key,
		Accept: routes[id].accept,
		'User-Agent': 'Corsair-Optimizely/0.1',
	});
	if (
		id === 'webhooks.create' &&
		// The webhook create schema validated the project identifier in the request body.
		String((args.body as Fields).project_id) !== String(args.project_id)
	)
		throw new Error('Webhook project IDs must match');
	const body = JSON.stringify(
		id.endsWith('.updateDescription')
			? { description: args.description }
			: args.body,
	);
	if (body !== undefined) headers.set('Content-Type', 'application/json');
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
		throw new Error('Optimizely ' + id + ' connection failed.' + warning);
	}

	if (response.status === 302 && id === 'experiments.results') {
		const location = response.headers.get('location');
		if (location) {
			const next = new URL(location, url);
			if (
				next.origin === url.origin &&
				next.pathname.startsWith('/v1/') &&
				!next.username &&
				!next.password
			)
				return { classicResultsUrl: next.href };
		}
	}
	if (!response.ok) {
		// Error bodies may be plain text, empty, or JSON depending on the gateway.
		const failureBody: unknown = await response.json().catch(() => undefined);
		const problem =
			failureBody && typeof failureBody === 'object'
				? // The object check above allows looking up vendor-specific error fields.
					(failureBody as Fields)
				: {};
		const code = [errorCode(problem, key), safeCode(problem.uuid, key)]
			.filter(Boolean)
			.join(' ');
		const status =
			response.status === 403 &&
			typeof problem.message === 'string' &&
			/^(?:authentication failed|invalid (?:access )?token|(?:access )?token (?:expired|revoked))\.?$/i.test(
				problem.message,
			)
				? 401
				: response.status;
		throw new ApiError(
			{ method, url: id },
			{ status, ok: false, statusText: 'Request failed', url: id, body: {} },
			'Optimizely ' +
				id +
				' failed (' +
				status +
				(code ? ' ' + code : '') +
				')' +
				(status >= 500 || status === 408 ? warning : ''),
			{ retryAfter: retryAfter(response) },
		);
	}

	if (response.status === 204 || response.status === 202) return null;
	if (routes[id].csv) {
		const max = 128 * 1024 * 1024;
		if (Number(response.headers.get('content-length')) > max) {
			await response.body?.cancel().catch(() => undefined);
			throw new Error('Optimizely response too large (128 MiB)');
		}
		const chunks: Uint8Array[] = [];
		const reader = response.body?.getReader();
		if (!reader) throw new Error('Missing Optimizely CSV');
		let total = 0;
		while (true) {
			const { done, value } = await reader.read();
			if (done) break;
			total += value.byteLength;
			if (total > max) {
				await reader.cancel();
				throw new Error('Optimizely response too large (128 MiB)');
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
			throw new Error('Invalid Optimizely CSV');
		return toFileOutput(bytes, 'text/csv', {
			maxBytes: max,
			filename: id.replace('.', '-') + '.csv',
		});
	}
	// Request and response shapes vary by operation and are checked at runtime.
	let data: unknown;
	try {
		const text = await response.text();
		data = text.trim() ? JSON.parse(text) : null;
	} catch {
		throw new Error(
			'Optimizely ' + id + ' returned an invalid response.' + warning,
		);
	}
	if (
		data &&
		typeof data === 'object' &&
		'code' in data &&
		'message' in data &&
		'uuid' in data
	) {
		const code = safeCode(data.code, key);
		throw new Error(
			'Optimizely ' +
				id +
				' failed' +
				(code ? ' (' + code + ')' : '') +
				(safeCode(data.uuid, key) ? ' ' + safeCode(data.uuid, key) : '') +
				'.' +
				(/^4(?!08)\d{2}$/.test(code) ? ' Request refused.' : warning),
		);
	}
	// Strip only fields of the documented top-level resources. Custom fields
	// and campaign changes are customer data, even when their keys match.
	for (const row of Array.isArray(data) ? data : [data]) {
		if (!row || typeof row !== 'object') continue;
		if (id.startsWith('webhooks.') && !subscription) {
			if (id !== 'webhooks.create')
				for (const field of ['secret', 'secret_token', 'signing_secret'])
					Reflect.deleteProperty(row, field);
			if (typeof row.url === 'string') {
				try {
					const url = new URL(row.url);
					let masked = false;
					if (url.password) {
						url.password = '***';
						masked = true;
					}
					for (const name of new Set(url.searchParams.keys())) {
						if (
							/^(?:access[_-]?token|api[_-]?key|auth(?:orization)?|bearer|code|key|password|secret|sig(?:nature)?|token|x-amz-(?:signature|credential|security-token))$/i.test(
								name,
							)
						) {
							url.searchParams.set(name, '***');
							masked = true;
						}
					}
					if (masked) row.url = url.href;
				} catch {
					Reflect.deleteProperty(row, 'url');
				}
			}
		}
		if (id.startsWith('projects.')) Reflect.deleteProperty(row, 'socket_token');
		if (id.startsWith('experiments.'))
			Reflect.deleteProperty(row, 'results_token');
		if (id.startsWith('listAttributes.')) {
			Reflect.deleteProperty(row, 'aws_access_key');
			Reflect.deleteProperty(row, 'aws_secret_key');
		}
		if (id.startsWith('privacy.'))
			Reflect.deleteProperty(row, 'export_location');
	}
	return data;
}

// A rejected credential is safe to replace once. Never replay an ambiguous write.
// Core handles read retries and tracks refreshes across the call.
export async function sendAuthorized(
	ctx: { key: string; _refreshAuth?: () => Promise<string> },
	id: Id,
	args: Fields,
	subscription = false,
) {
	try {
		return await send(ctx.key, id, args, subscription);
	} catch (error) {
		if (
			!(error instanceof ApiError) ||
			error.status !== 401 ||
			!ctx._refreshAuth ||
			(!subscription && routes[id].riskLevel === 'read')
		)
			throw error;
		const fresh = await ctx._refreshAuth();
		return send(fresh, id, args, subscription);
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
	return safeCode(
		problem.code ?? problem.type ?? problem.errorcode,
		credential,
	);
}
