import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { routes } from './endpoints/routes.js';
import { resultDetails, statusPageSlug } from './endpoints/types.js';

function retryAfter(response: Response) {
	const header = response.headers.get('Retry-After');
	if (!header) return undefined;
	const ms = Number.isFinite(Number(header))
		? Number(header) * 1000
		: Date.parse(header) - Date.now();
	return Number.isFinite(ms) ? Math.max(0, ms) : undefined;
}

async function read(response: Response) {
	if (!response.body) return '';
	const reader = response.body.getReader();
	const parts: Uint8Array[] = [];
	let size = 0;
	try {
		while (true) {
			const chunk = await reader.read();
			if (chunk.done) break;
			size += chunk.value.length;
			if (size > 25 * 1024 * 1024) {
				await reader.cancel();
				throw new Error('Response too large');
			}
			parts.push(chunk.value);
		}
		return Buffer.concat(parts).toString('utf8');
	} finally {
		reader.releaseLock();
	}
}

// Provider responses can include configuration credentials. Strip them even
// in nested objects and undocumented fields before handing data to a caller.
const privateField =
	/^(?:api[_-]?key|access[_-]?token|auth[_-]?token|authorization|client[_-]?secret|secret|token|signing[_-]?(?:key|secret)|password|private[_-]?key|authorization_header|headers|webhook_secret|webhook_url|secret_key|api_secret|request_body|response_body|shareId|accessCode|shareToken|auth_secret|api_token|personal_access_token|__proto__|constructor|prototype|.*(?:headers|credentials|token|password|secret|variables|script)|basicAuth|config|dataUrl|url|body|request|response|payload|snippet|environment|rawKey|maskedKey|pcapDataUrl|pingUrl|proxyUrl|requestUrl|keys|secrets|jobLog|configuration|codeBundlePath|sourceContext|scriptPath|sourceFile|codeFix|playwrightTraceFiles|playwrightTestTraces|errorMessage|stackTrace|errorStack|settings|httpLog|browserLogs|apiCheckResult|browserCheckResult|playwrightCheckResult|multiStepCheckResult|urlCheckResult|heartbeat|customCSS)$/i;
// Responses are untrusted until each route's schema has validated them.
function scrub(value: unknown, route?: keyof typeof routes): unknown {
	if (Array.isArray(value)) return value.map((item) => scrub(item, route));
	if (!value || typeof value !== 'object') return value;
	const entryRoute =
		route === 'statusPages.list'
			? 'statusPages.get'
			: route === 'checkResults.list'
				? 'checkResults.get'
				: undefined;
	const clean = Object.fromEntries(
		Object.entries(value)
			.filter(([k]) => !privateField.test(k))
			.map(([k, x]) => [k, scrub(x, k === 'entries' ? entryRoute : undefined)]),
	);
	if (route === 'checkResults.get')
		return { ...clean, ...resultDetails.parse(value) };
	if (
		(route === 'statusPages.get' ||
			route === 'statusPages.create' ||
			route === 'statusPages.replace') &&
		'url' in value
	) {
		const slug = statusPageSlug.safeParse(value.url);
		if (slug.success) clean.url = slug.data;
	}
	return clean;
}
// The transport decodes untrusted data. Only the endpoint parser knows the expected response shape.
export async function send(
	key: string,
	id: keyof typeof routes,
	// Endpoint schemas determine the field types. The shared serializer handles several request shapes.
	args: Record<string, unknown>,
): Promise<unknown> {
	const route = routes[id];
	const { method, path } = route;
	const fields = { ...args };
	const target = path.replace(/\{(\w+)\}/g, (_, name: string) => {
		const value = fields[name];
		if (
			(typeof value !== 'string' && typeof value !== 'number') ||
			!String(value) ||
			/^(?:\.|\.\.)$|[\\/?#%\u0000-\u001f]/.test(String(value))
		)
			throw new Error('Invalid Checkly path');
		delete fields[name];
		return encodeURIComponent(String(value));
	});
	const url = new URL('https://api.checklyhq.com' + target);
	const headers = new Headers({ Accept: 'application/json' });
	// Stored credentials are serialized externally. Validate the decoded fields before using them.
	let accountId: unknown;
	try {
		const credential: unknown = JSON.parse(key);
		if (
			!credential ||
			typeof credential !== 'object' ||
			!('key' in credential) ||
			typeof credential.key !== 'string'
		)
			throw new Error();
		key = credential.key;
		accountId = 'accountId' in credential ? credential.accountId : undefined;
	} catch {
		throw new AuthMissingError('checkly', 'api_key');
	}
	if (id !== 'accounts.list') {
		if (
			typeof accountId !== 'string' ||
			!/^[a-z0-9_-]{1,128}$/i.test(accountId)
		)
			throw new AuthMissingError('checkly', 'account_id');
		headers.set('X-Checkly-Account', accountId);
	}
	if (!key || /[^\x21-\x7e]/.test(key))
		throw new AuthMissingError('checkly', 'api_key');
	headers.set('Authorization', 'Bearer ' + key);
	const body = fields.body;
	fields.body = undefined;
	if (body !== undefined) headers.set('Content-Type', 'application/json');
	for (const [k, value] of Object.entries(fields)) {
		if (value === undefined || value === null) continue;
		if (
			Array.isArray(value) &&
			((id === 'checkResults.list' && k === 'fields') ||
				(path.startsWith('/v1/analytics/') &&
					path.endsWith('/{id}') &&
					k === 'metrics'))
		) {
			url.searchParams.set(k, value.join(','));
			continue;
		}
		for (const item of Array.isArray(value) ? value : [value])
			url.searchParams.append(
				k,
				typeof item === 'object' ? JSON.stringify(item) : String(item),
			);
	}
	let response: Response;
	try {
		response = await fetch(url.toString(), {
			method,
			headers,
			body: body === undefined ? undefined : JSON.stringify(body),
			redirect: 'manual',
			credentials: 'omit',
			signal: AbortSignal.timeout(60000),
		});
	} catch {
		throw new Error(
			'Checkly connection failed.' +
				(route.riskLevel === 'read'
					? ''
					: ' Check the outcome before retrying.'),
		);
	}
	if (!response.ok) {
		await response.body?.cancel().catch(() => undefined);
		throw new ApiError(
			{ method, url: id },
			{
				status: response.status,
				ok: false,
				statusText: 'Request failed',
				url: id,
				body: undefined,
			},
			'Checkly ' +
				id +
				' failed (' +
				response.status +
				')' +
				(route.riskLevel === 'read'
					? ''
					: '. Check the outcome before retrying.'),
			{ retryAfter: retryAfter(response) },
		);
	}
	try {
		if (route.empty) return response.status === 204 ? null : undefined;
		const text = await read(response);
		return scrub(JSON.parse(text), id);
	} catch {
		return undefined;
	}
}
