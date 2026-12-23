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
		if (value !== undefined)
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
		const status = response.status;
		throw new ApiError(
			{ method, url: id },
			{ status, ok: false, statusText: 'Request failed', url: id, body: {} },
			'Optimizely ' +
				id +
				' failed (' +
				status +
				')' +
				(status >= 500 || status === 408 ? warning : ''),
			{ retryAfter: retryAfter(response) },
		);
	}

	if (response.status === 204 || response.status === 202) return null;
	if (routes[id].csv) {
		const max = 128 * 1024 * 1024;
		if (Number(response.headers.get('content-length')) > max)
			throw new Error('Optimizely response too large (128 MiB)');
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
		return toFileOutput(Buffer.concat(chunks, total), 'text/csv', {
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
		const code = String(data.code);
		throw new Error(
			'Optimizely ' +
				id +
				' failed.' +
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
					row.url = new URL(row.url).origin;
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
