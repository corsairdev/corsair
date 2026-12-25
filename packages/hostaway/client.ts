import { ApiError } from 'corsair/http';
import { routes } from './endpoints/routes';

function retryAfter(response: Response) {
	const epoch = response.headers.get('X-RateLimit-Retry-After');
	if (epoch && /^\d+$/.test(epoch))
		return Math.max(0, Number(epoch) * 1000 - Date.now());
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
			if (size > 100 * 1024 * 1024) {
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

import { createHash } from 'node:crypto';
import { toFileOutput } from 'corsair/http';

// Hostaway access tokens become usable one second after issuance. Share the exchange,
// including this delay, so simultaneous calls never mint one token per request.
type Grant = { token: string; expires: number };
const grants = new Map<string, Promise<Grant>>();
async function issue(accountId: string, key: string) {
	try {
		const response = await fetch('https://api.hostaway.com/v1/accessTokens', {
			method: 'POST',
			redirect: 'error',
			signal: AbortSignal.timeout(20000),
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/x-www-form-urlencoded',
			},
			body: new URLSearchParams({
				grant_type: 'client_credentials',
				client_id: accountId,
				client_secret: key,
				scope: 'general',
			}),
		});
		if (!response.ok)
			throw new ApiError(
				{ method: 'POST', url: 'accessTokens' },
				{
					status: response.status,
					ok: false,
					statusText: 'Access denied',
					url: 'accessTokens',
					body: undefined,
				},
				'Hostaway token request failed (' + response.status + ')',
				{ retryAfter: retryAfter(response) },
			);
		const data = JSON.parse(await read(response));
		if (
			typeof data.access_token !== 'string' ||
			!data.access_token ||
			/[^!-~]/.test(data.access_token) ||
			!Number.isFinite(Number(data.expires_in)) ||
			Number(data.expires_in) <= 0
		)
			throw new Error();
		const expires = Date.now() + Number(data.expires_in) * 1000;
		await new Promise((resolve) => setTimeout(resolve, 1050));
		return { token: String(data.access_token), expires };
	} catch (e) {
		if (e instanceof ApiError) throw e;
		throw new Error('Hostaway could not issue an access token');
	}
}
async function authorize(
	accountId: string,
	key: string,
	refused?: string,
): Promise<string> {
	const hash = createHash('sha256')
		.update(JSON.stringify([accountId, key]))
		.digest('hex');
	const cached = grants.get(hash);
	if (cached) {
		const grant = await cached;
		if (grant.token !== refused && grant.expires > Date.now() + 60000)
			return grant.token;
		if (grants.get(hash) !== cached) return authorize(accountId, key);
		grants.delete(hash);
	}
	const next = issue(accountId, key);
	if (grants.size >= 256) grants.delete(grants.keys().next().value!);
	grants.set(hash, next);
	try {
		return (await next).token;
	} catch (e) {
		if (grants.get(hash) === next) grants.delete(hash);
		throw e;
	}
}
// Follow only the documented result rows. Never filter guest messages or custom fields.
function clean(id: string, value: unknown) {
	if (!value || typeof value !== 'object') return value;
	stripCredentials(value);
	const result = Reflect.get(value, 'result');
	for (const v of Array.isArray(result) ? result : [result]) {
		if (!v || typeof v !== 'object') continue;
		const remove = (item: object, names: string[]) => {
			for (const field of names) Reflect.deleteProperty(item, field);
		};
		if (id.startsWith('webhooks.')) {
			remove(v, ['password', 'login']);
			if (typeof v.url === 'string') {
				try {
					const address = new URL(v.url);
					if (address.password) {
						address.password = '***';
						v.url = address.toString();
					}
				} catch {
					Reflect.deleteProperty(v, 'url');
				}
			}
		}
		if (id.startsWith('users.')) remove(v, ['verificationCode', 'icalKey']);
		// Only this create response issues a new, single-use Stripe setup secret.
		const setupSecret =
			id === 'stripe.createSetupIntent' ? v.clientSecret : undefined;
		scrubResources(v);
		if (typeof setupSecret === 'string') v.clientSecret = setupSecret;
	}
	return value;
}
// Property access instructions belong to the host. Portal links, account
// credentials and card details must not travel with a returned record.
const protectedFields = [
	'guestPortalUrl',
	'api_key',
	'apiKey',
	'access_token',
	'accessToken',
	'refresh_token',
	'refreshToken',
	'token',
	'client_secret',
	'clientSecret',
	'ccNumber',
	'ccName',
	'ccNumberEndingDigits',
	'ccExpirationYear',
	'ccExpirationMonth',
	'ccCvc',
	'cvc',
	'cardNumber',
	'cvv',
] as const;

function stripCredentials(row: object) {
	for (const name of protectedFields) Reflect.deleteProperty(row, name);
}

// Only follow Hostaway relationships. The same names in custom data and guest messages belong to the customer.
function scrubResources(value: unknown) {
	const queue = [value];
	while (queue.length) {
		const row = queue.pop();
		if (!row || typeof row !== 'object') continue;
		if (Array.isArray(row)) {
			for (const entry of row) queue.push(entry);
			continue;
		}
		stripCredentials(row);
		for (const key of [
			'listing',
			'Listing',
			'listings',
			'Listings',
			'reservation',
			'Reservation',
			'reservations',
			'Reservations',
			'conversation',
			'Conversation',
			'conversations',
			'Conversations',
			'cards',
			'card',
			'creditCard',
			'paymentCards',
			'paymentCard',
			'PaymentCards',
			'PaymentCard',
			'transactions',
			'calendar',
			'calendarDays',
			'resources',
			'listingMap',
			'ListingMap',
		])
			if (Object.hasOwn(row, key)) queue.push(Reflect.get(row, key));
	}
}
// Hostaway may echo request values even in an error code. Use fixed labels
// rather than including arbitrary provider text in errors or logs.
function refusalCode(message: unknown) {
	return message === 'You already responded to this review.'
		? 'review_already_answered'
		: 'refused';
}

// Transport input has already passed the operation-specific schema.
export async function send(
	resolved: string,
	id: keyof typeof routes,
	// The selected operation validates this dynamic value at runtime.
	args: Record<string, unknown>,
	// The selected operation validates this dynamic value at runtime.
): Promise<unknown> {
	const { key, accountId } = JSON.parse(resolved);
	const token = await authorize(accountId, key);
	const route = routes[id];
	const { method, path, accept, contentType, wrap } = route;
	const fields = { ...args };
	const body = fields.body;
	Reflect.deleteProperty(fields, 'body');
	const target = path.replace(/\{([^}]+)\}/g, (_, field: string) => {
		const v = fields[field];
		Reflect.deleteProperty(fields, field);
		if (
			(typeof v !== 'number' && typeof v !== 'string') ||
			/^(?:\.|\.\.)$|[\\/\u0000-\u001f\u007f]/.test(String(v))
		)
			throw new Error('Invalid path field ' + field);
		return encodeURIComponent(String(v));
	});
	const url = new URL('https://api.hostaway.com' + target);
	for (const [k, v] of Object.entries(fields)) {
		if (v == null) continue;
		const list = Array.isArray(v) ? v : [v];
		const name = (route.brackets as readonly string[]).includes(k)
			? k + '[]'
			: k;
		for (const item of list)
			if (item != null) url.searchParams.append(name, String(item));
	}
	const headers: Record<string, string> = {
		Accept: accept,
		Authorization: 'Bearer ' + token,
	};
	let payload: RequestInit['body'] | undefined;
	if (body !== undefined) {
		headers['Content-Type'] = contentType;
		payload = JSON.stringify(wrap ? { [wrap]: body } : body);
	}
	if (contentType === 'multipart/form-data') {
		const form = new FormData();
		for (const [name, value] of Object.entries(
			// The selected operation validates this dynamic value at runtime.
			body as Record<string, unknown>,
		)) {
			if (Array.isArray(value)) {
				value.forEach((item, i) =>
					form.append(name + '[' + i + ']', String(item)),
				);
			} else if (value != null) form.append(name, String(value));
		}
		Reflect.deleteProperty(headers, 'Content-Type');
		payload = form;
	}
	if (id.startsWith('webhooks.') && body && typeof body === 'object') {
		const address = Reflect.get(body, 'url');
		if (typeof address === 'string' && new URL(address).password === '***')
			throw new Error('Enter a webhook URL with its actual password.');
	}
	const warning =
		route.riskLevel === 'read' ? '' : ' Check the outcome before retrying.';
	try {
		const attempt = () =>
			fetch(url, {
				method,
				headers,
				body: payload,
				redirect: 'error',
				signal: AbortSignal.timeout(60000),
			});
		let res = await attempt();
		const expired =
			res.status === 403 &&
			(await read(res.clone())
				.then(
					(text) =>
						JSON.parse(text)?.message ===
						'The resource owner or authorization server denied the request.',
				)
				.catch(() => false));
		if (res.status === 401 || expired) {
			await res.body?.cancel();
			headers.Authorization =
				'Bearer ' + (await authorize(accountId, key, token));
			res = await attempt();
		}
		if (!res.ok) {
			const code = await read(res)
				.then((text) => refusalCode(JSON.parse(text)?.message))
				.catch(() => 'refused');
			const suffix = code === 'refused' ? '' : ' ' + code;
			throw new ApiError(
				{ method, url: id },
				{
					status: res.status,
					ok: false,
					statusText: 'Request failed',
					url: id,
					body: undefined,
				},
				'Hostaway ' +
					id +
					' failed (' +
					res.status +
					')' +
					suffix +
					(res.status >= 500 ? warning : ''),
				{ retryAfter: retryAfter(res) },
			);
		}
		const text = await read(res);
		if (!text && route.empty) return null;
		if (
			accept === 'text/csv' &&
			(!text.trim() ||
				/\b(?:text\/html|application\/xhtml\+xml)\b/i.test(
					res.headers.get('content-type') ?? '',
				) ||
				/^\s*<(?:!doctype\s+html|html\b|head\b|body\b)/i.test(text))
		)
			throw new Error('Invalid report');
		if (
			accept === 'text/csv' &&
			!res.headers.get('content-type')?.includes('json')
		)
			return toFileOutput(Buffer.from(text), 'text/csv', {
				filename: 'report.csv',
			});
		const data = JSON.parse(text);
		if (data?.status === 'fail' || data?.status === 'error') {
			const code = refusalCode(data.message);
			throw new ApiError(
				{ method, url: id },
				{
					status: res.status,
					ok: false,
					statusText: 'Request refused',
					url: id,
					body: undefined,
				},
				'Hostaway ' + id + ' ' + code,
			);
		}
		return clean(id, data);
	} catch (error) {
		if (error instanceof ApiError) throw error;
		const reason =
			error instanceof Error && error.message === 'Response too large'
				? 'Response too large'
				: 'Request failed or response unreadable';
		throw new Error('Hostaway ' + id + ': ' + reason + '.' + warning);
	}
}
