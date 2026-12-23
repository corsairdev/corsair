import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { routes } from './endpoints/routes';
import { scrub } from './endpoints/types';
import { regionHost } from './regions';

// Keys depend on the selected route and its validated input schema.
type Fields = Record<string, unknown>;
function retryAfter(r: Response) {
	const h = r.headers.get('retry-after');
	if (!h) return;
	const ms = /^\d+$/.test(h) ? Number(h) * 1000 : Date.parse(h) - Date.now();
	return Number.isFinite(ms) ? Math.max(0, ms) : undefined;
}
export async function send(
	key: string,
	id: string,
	args: Fields,
	subscription = false,
	// Each operation validates the decoded reply with its own response schema.
): Promise<unknown> {
	const { token, region } = JSON.parse(key || '{}') as {
		token: string;
		region: string;
	};
	if (!token || /[^!-~]/.test(token))
		throw new AuthMissingError('genesys', 'access_token');
	const route = routes[id]!;
	const { method, path, riskLevel, parameters } = route;
	const url = new URL(
		'https://api.' +
			regionHost(region) +
			path.replace(/\{([^}]+)\}/g, (_, field: string) =>
				encodeURIComponent(String(args[field])),
			),
	);
	const headers = new Headers({
		Authorization: 'Bearer ' + token,
		Accept: route.accept ?? 'application/json',
	});
	for (const [name, [where]] of Object.entries(parameters)) {
		const value = args[name];
		if (value === undefined) continue;
		if (where === 'header') headers.set(name, String(value));
		if (where === 'query')
			for (const v of Array.isArray(value) ? value : [value])
				url.searchParams.append(name, String(v));
	}
	const body = JSON.stringify(args.body);
	if (body !== undefined)
		headers.set('Content-Type', route.contentType ?? 'application/json');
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
		throw new Error('Genesys ' + id + ' connection failed.' + warning);
	}
	function failure(status: number) {
		return new ApiError(
			{ method, url: id },
			{ status, ok: false, statusText: 'Request failed', url: id, body: {} },
			'Genesys ' +
				id +
				' failed (' +
				status +
				')' +
				(status >= 500 || status === 408 ? warning : ''),
			{ retryAfter: retryAfter(response) },
		);
	}
	if (
		response.status === 302 &&
		(id === 'audit.getAuditsQueryTransactionIdResults' ||
			id === 'downloads.getDownload')
	) {
		const downloadUrl = response.headers.get('location');
		if (downloadUrl && /^https:\/\//i.test(downloadUrl))
			return id === 'downloads.getDownload'
				? { url: downloadUrl }
				: { downloadUrl };
	}
	if (response.status === 304 && parameters['If-None-Match']) return null;
	if (!response.ok) throw failure(response.status);
	try {
		const raw = await response.text();
		if (route.accept === 'text/plain') return raw;
		// Request and response shapes vary by operation and are checked at runtime.
		const value: unknown = raw.trim() ? JSON.parse(raw) : null;
		// A data-table row is an arbitrary customer map, including status and code.
		const resource =
			route.success[response.status] ?? Object.values(route.success)[0]!;
		if (
			resource.startsWith('@') &&
			resource !== '@JsonNode' &&
			value &&
			typeof value === 'object' &&
			'status' in value &&
			'code' in value &&
			typeof value.code === 'string' &&
			'message' in value &&
			typeof value.message === 'string' &&
			typeof value.status === 'number' &&
			value.status >= 400
		)
			throw failure(value.status);
		if (!subscription)
			scrub(
				resource,
				value,
				id === 'oauth.postOauthClientSecret' || id === 'oauth.postOauthClients',
			);
		return value;
	} catch (e) {
		if (e instanceof ApiError) throw e;
		throw new Error('Invalid Genesys ' + id + ' response.' + warning);
	}
}
