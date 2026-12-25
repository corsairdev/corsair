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
		// The official SDK's serialize() joins lists after buildCollectionParam('multi').
		if (where === 'query') url.searchParams.set(name, String(value));
	}
	const body = JSON.stringify(args.body);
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
	function failure(status: number, code: string) {
		return new ApiError(
			{ method, url: id },
			{ status, ok: false, statusText: 'Request failed', url: id, body: {} },
			'Genesys ' +
				id +
				' failed (' +
				status +
				(code ? ' ' + code : '') +
				')' +
				(status === 403
					? (route.scope ? ' Required OAuth scope: ' + route.scope + '.' : '') +
						(route.permissions
							? ' Required permissions: ' + route.permissions + '.'
							: '')
					: '') +
				(status >= 500 || status === 408 ? warning : ''),
			{ retryAfter: retryAfter(response) },
		);
	}
	if (
		response.status === 302 &&
		(id === 'audit.listQueryResults' || id === 'downloads.get')
	) {
		const downloadUrl = response.headers.get('location');
		if (downloadUrl && /^https:\/\//i.test(downloadUrl))
			return id === 'downloads.get' ? { url: downloadUrl } : { downloadUrl };
	}
	if (response.status === 304 && parameters['If-None-Match']) return null;
	if (!response.ok) {
		// Error bodies may be plain text, empty, or JSON depending on the gateway.
		const failureBody: unknown = await response.json().catch(() => undefined);
		const problem =
			failureBody && typeof failureBody === 'object'
				? // The object check above allows looking up vendor-specific error fields.
					(failureBody as Fields)
				: {};
		const code = errorCode(problem, token);
		throw failure(response.status, code);
	}
	try {
		if (
			response.status === 202 &&
			id === 'recording.listConversationRecordings'
		)
			return { status: 'pending' };
		if (
			Object.values(route.success).every((type) => type === 'empty') ||
			route.success[response.status] === 'empty'
		)
			return null;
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
			throw failure(value.status, safeCode(value.code, token));
		if (!subscription)
			scrub(
				resource,
				value,
				id === 'oauth.createClientSecret' || id === 'oauth.createClient',
			);
		return value;
	} catch (e) {
		if (e instanceof ApiError) throw e;
		throw new Error('Invalid Genesys ' + id + ' response.' + warning);
	}
}

// A rejected credential is safe to replace once. Never replay an ambiguous write.
// Core handles read retries and tracks refreshes across the call.
export async function sendAuthorized(
	ctx: { key: string; _refreshAuth?: () => Promise<string> },
	id: string,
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
			(!subscription && routes[id]!.riskLevel === 'read')
		)
			throw error;
		const fresh = await ctx._refreshAuth();
		if (subscription) ctx.key = fresh;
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
