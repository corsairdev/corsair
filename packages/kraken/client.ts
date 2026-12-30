import { createHash, createHmac } from 'node:crypto';
import { ApiError, toFileOutput } from 'corsair/http';
import { z } from 'zod';
import { routes } from './endpoints/routes';

type Id = keyof typeof routes;
const credentials = z.object({
	key: z.string().regex(/^[!-~]+$/),
	privateKey: z.base64().min(1),
	market: z.enum(['spot', 'futures']),
});
type Account = z.infer<typeof credentials>;
const limit = 128 * 1024 * 1024;
const caution =
	' Check your order, transfer or account history before retrying.';
const queues = new Map<string, Promise<void>>();
let last = 0;

// Sign and dispatch one request at a time per key so later nonces cannot arrive first.
async function queue<T>(key: string, run: () => Promise<T>) {
	const hash = createHash('sha256').update(key).digest('hex');
	const previous = queues.get(hash);
	const next = Promise.withResolvers<void>();
	queues.set(hash, next.promise);
	try {
		await previous;
		return await run();
	} finally {
		next.resolve();
		if (queues.get(hash) === next.promise) queues.delete(hash);
	}
}
// Nested objects, arrays and scalar API parameters share this recursive form encoder.
function append(params: URLSearchParams, name: string, value: unknown) {
	if (value === undefined) return;
	if (Array.isArray(value)) {
		for (const item of value) append(params, name, item);
	} else if (value !== null && typeof value === 'object') {
		for (const [field, child] of Object.entries(value))
			append(params, name + '[' + field + ']', child);
	} else params.append(name, String(value));
}
export function signed(
	account: Account,
	auth: 'spot' | 'funding' | 'futures',
	url: URL,
	body: string | undefined,
	nonce: string,
) {
	const hmac = createHmac('sha512', Buffer.from(account.privateKey, 'base64'));
	const hash = createHash('sha256');
	if (auth === 'futures') {
		// Kraken's Futures signature excludes the /derivatives prefix on the trading API.
		const path = url.pathname.replace(/^\/derivatives\//, '/');
		const data = body ?? url.search.slice(1);
		const authent = hmac
			.update(hash.update(data + nonce + path).digest())
			.digest('base64');
		return { APIKey: account.key, Nonce: nonce, Authent: authent };
	}
	const sign = hmac
		.update(url.pathname + url.search)
		.update(hash.update(nonce + (body ?? '')).digest())
		.digest('base64');
	return {
		'API-Key': account.key,
		'API-Sign': sign,
		...(auth === 'funding' ? { 'API-Nonce': nonce } : {}),
	};
}
async function read(response: Response) {
	const reader = response.body?.getReader();
	if (!reader) return Buffer.alloc(0);
	let size = 0;
	const chunks: Uint8Array[] = [];
	try {
		while (true) {
			const chunk = await reader.read();
			if (chunk.done) break;
			size += chunk.value.length;
			if (size > limit) {
				await reader.cancel();
				throw new RangeError('Kraken response exceeds 128 MiB');
			}
			chunks.push(chunk.value);
		}
	} finally {
		reader.releaseLock();
	}
	return Buffer.concat(chunks);
}

function failure(
	id: Id,
	response: Response,
	reason: string,
	status = response.status,
) {
	const raw = response.headers.get('retry-after');
	const delay =
		raw === null
			? NaN
			: /^\d+$/.test(raw)
				? Number(raw) * 1000
				: Date.parse(raw) - Date.now();
	return new ApiError(
		{ method: routes[id].method, url: id },
		{
			url: id,
			status,
			statusText: 'Kraken API error',
			ok: false,
			body: undefined,
		},
		'Kraken ' +
			id +
			' (' +
			status +
			') ' +
			reason +
			(status >= 500 && routes[id].riskLevel !== 'read' ? caution : ''),
		{ retryAfter: Number.isFinite(delay) ? Math.max(0, delay) : undefined },
	);
}
// Guard untrusted provider data before reading response fields.
function record(value: unknown): value is Record<string, unknown> {
	return value !== null && typeof value === 'object' && !Array.isArray(value);
}
// Only expose documented codes. Suffixes can contain identifiers and private request arguments.
// Codes can be missing or have an unexpected wire type.
function diagnostic(code: unknown) {
	if (typeof code !== 'string') return '';
	return code.split(':').slice(0, 2).join(':').trim();
}
const refusals = new Set([
	'accountInactive',
	'accountNotFound',
	'accountVerificationIncomplete',
	'apiLimitExceeded',
	'authenticationError',
	'cancelOnly',
	'cannotTransferBonusCurrency',
	'cashAccountTypeAccessForbidden',
	'cashAccountTypeNotFound',
	'derivativesTermsNotAccepted',
	'insufficientFunds',
	'invalidAccount',
	'invalidAmount',
	'invalidArgument',
	'invalidCurrency',
	'invalidUnit',
	'investorTypeNotEligible',
	'Json Parse Error',
	'nonceBelowThreshold',
	'nonceDuplicate',
	'notFound',
	'requiredArgumentMissing',
	'TooManyDepositAddresses',
	'EGeneral:Invalid arguments',
	'EGeneral:Invalid request',
	'EGeneral:Permission denied',
	'EGeneral:Temporary lockout',
	'EAccount:Invalid permissions',
	'EAPI:Invalid key',
	'EAPI:Invalid signature',
	'EAPI:Invalid nonce',
	'EAuth:Account temporary disabled',
	'EAuth:Account unconfirmed',
	'EAuth:Rate limit exceeded',
	'EAuth:Too many requests',
	'EAPI:Rate limit exceeded',
	'EOrder:Domain rate limit exceeded',
	'EOrder:Rate limit exceeded',
	'EFunding:Max fee exceeded',
	'EFunding:Invalid address',
	'EFunding:Insufficient funds',
	'EQuery:Unknown asset pair',
]);
function definite(message: string) {
	return (
		refusals.has(message) ||
		/^EOrder:(?:Invalid order|Insufficient funds|Unknown order|Order minimum not met|Invalid price|Invalid volume|Invalid asset pair|Unknown asset pair|Insufficient margin|Cost minimum not met|Cannot open position|Cannot open opposing position|Margin allowance exceeded|Margin level too low|Margin position size exceeded|Orders limit exceeded|Positions limit exceeded|Scheduled orders limit exceeded|Reduce only)$/.test(
			message,
		)
	);
}
const uncertainCodes = new Set([
	'EService:Deadline elapsed',
	'EService:Unavailable',
	'EService:Market in cancel_only mode',
	'EService:Market in post_only mode',
	'EGeneral:Internal error',
	'Server Error',
	'marketUnavailable',
	'Unavailable',
	'unknownError',
	'transferFailed',
]);
// Spot and Futures encode rejection codes differently. Only allowlisted strings reach errors.
function reject(id: Id, response: Response, code: unknown) {
	const message = diagnostic(code);
	const refused = definite(message);
	if (!refused || response.status >= 500) {
		const label =
			uncertainCodes.has(message) || refused
				? message
				: 'Unrecognized Kraken error';
		throw failure(
			id,
			response,
			label +
				(routes[id].riskLevel !== 'read' && response.status < 500
					? '. Outcome unknown.' + caution
					: ''),
			response.status,
		);
	}
	const status =
		/rate limit|tooManyRequests|apiLimitExceeded|too many requests/i.test(
			message,
		)
			? 429
			: /invalid key|invalid signature|authenticationError|invalid nonce|nonceBelowThreshold|nonceDuplicate/i.test(
						message,
					)
				? 401
				: /permission|access denied/i.test(message)
					? 403
					: response.ok
						? 400
						: response.status;
	throw failure(id, response, message, status);
}
async function request(
	account: Account,
	id: Id,
	// The route selects the runtime input schema before the shared transport runs.
	args: Record<string, unknown>,
) {
	const {
		method,
		url: template,
		headers: fields,
		query,
		format,
		auth,
		riskLevel,
	} = routes[id];
	const change = riskLevel !== 'read';
	const headers: Record<string, string> = {
		Accept:
			format === 'csv'
				? 'text/csv, application/json'
				: format === 'export'
					? 'application/zip, text/csv, text/tab-separated-values, application/pdf, application/json'
					: 'application/json',
		'User-Agent': 'Corsair-Kraken/0.1',
	};
	const payload = { ...args };
	const url = new URL(
		template.replace(/\{([^}]+)\}/g, (_, field: string) => {
			const value = payload[field];
			delete payload[field];
			return encodeURIComponent(String(value));
		}),
	);
	for (const [field, name] of Object.entries(fields)) {
		if (payload[field] !== undefined) headers[name] = String(payload[field]);
		delete payload[field];
	}
	const params = new URLSearchParams();
	for (const field of query) {
		const value = payload[field];
		delete payload[field];
		append(params, field, field === 'json' ? JSON.stringify(value) : value);
	}
	const encoded = params.toString().replaceAll('+', '%20');
	let body: string | undefined;
	if (auth === 'futures' && method === 'POST') {
		headers['Content-Type'] = 'application/x-www-form-urlencoded';
		body = encoded;
	} else url.search = encoded;
	if (auth !== 'public') {
		last = Math.max(Date.now(), last + 1);
		if (auth !== 'futures' && (method === 'POST' || method === 'PUT')) {
			headers['Content-Type'] = 'application/json';
			body = JSON.stringify(
				auth === 'spot' ? { nonce: last, ...payload } : payload,
			);
		}
		Object.assign(headers, signed(account, auth, url, body, String(last)));
	}
	const response = await fetch(url.toString(), {
		method,
		headers,
		body,
		signal: AbortSignal.timeout(format === 'json' ? 30000 : 90000),
		redirect: 'manual',
	}).catch(() => {
		throw new Error('Kraken connection interrupted.' + (change ? caution : ''));
	});
	// A stream can reject with any value, including non-Error objects.
	const bytes = await read(response).catch((error: unknown) => {
		throw new Error(
			(error instanceof RangeError
				? 'Kraken response exceeds 128 MiB.'
				: 'Incomplete Kraken response.') + (change ? caution : ''),
		);
	});
	if (!bytes.length && response.ok && change) return null;
	const mime = response.headers
		.get('content-type')
		?.split(';')[0]
		?.trim()
		.toLowerCase();
	if (
		response.ok &&
		bytes.length &&
		format !== 'json' &&
		!mime?.includes('json') &&
		!/^\s*[{[]/.test(bytes.subarray(0, 64).toString())
	) {
		const types: Record<string, string> = {
			'application/zip': 'zip',
			'text/csv': 'csv',
			'text/tab-separated-values': 'tsv',
			'application/pdf': 'pdf',
		};
		const type =
			mime && Object.hasOwn(types, mime)
				? mime
				: format === 'csv'
					? 'text/csv'
					: 'application/zip';
		if (mime === 'text/html')
			throw new Error('Kraken returned a page instead of an export');
		return toFileOutput(bytes, type, {
			filename: 'kraken.' + types[type],
			maxBytes: limit,
			text: type.startsWith('text/'),
		});
	}
	// JSON is untrusted until the operation validates its own response schema.
	let data: unknown;
	try {
		data = JSON.parse(bytes.toString());
	} catch {
		if (!response.ok)
			throw failure(id, response, 'Check credentials and request parameters.');
		throw new Error('Invalid Kraken response.' + (change ? caution : ''));
	}
	// Keep the original envelope and leg indices for reconciliation. A confirmed
	// placement takes precedence even when another leg failed.
	if (id === 'orders.addOrderBatch' && record(data)) {
		const legs =
			record(data.result) && Array.isArray(data.result.orders)
				? data.result.orders
				: [];
		const placed = legs.some((leg) => record(leg) && leg.txid);
		const errors = Array.isArray(data.error) ? data.error.flat() : [];
		for (const leg of legs) {
			if (!record(leg) || !leg.error) continue;
			for (const reason of [leg.error].flat())
				if (typeof reason === 'string' && reason && !reason.startsWith('W'))
					errors.push(reason.includes(':') ? reason : 'EOrder:' + reason);
		}
		const fatal = errors.filter(
			(code) => typeof code === 'string' && code.startsWith('E'),
		);
		if (placed) return data;
		if (fatal.length)
			reject(
				id,
				response,
				fatal.find((code) => !definite(diagnostic(code))) ?? fatal[0],
			);
	}
	if (!response.ok) {
		const code = record(data) ? data.error : undefined;
		reject(id, response, Array.isArray(code) ? code[0] : code);
	}
	if (record(data)) {
		if (!change && !Object.keys(data).length)
			throw new Error('Empty Kraken ' + id + ' response.');
		// A Spot warning, individual batch rejection or fill alongside an error must remain visible.
		const errors = Array.isArray(data.error) ? data.error.flat() : [];
		const fatal = errors.find(
			(value) => typeof value === 'string' && value.startsWith('E'),
		);
		if (
			fatal &&
			(data.result == null ||
				!change ||
				(record(data.result) && !Object.keys(data.result).length))
		) {
			const uncertain = errors.find(
				(value) =>
					typeof value === 'string' &&
					value.startsWith('E') &&
					!definite(diagnostic(value)),
			);
			reject(id, response, uncertain ?? fatal);
		}
		if (
			typeof data.error === 'string' &&
			data.error &&
			data.result == null &&
			!data.sendStatus &&
			!data.batchStatus &&
			!data.cancelStatus &&
			!data.editStatus
		)
			reject(id, response, data.error);
		if (
			auth !== 'funding' &&
			data.result === 'error' &&
			!data.sendStatus &&
			!data.batchStatus &&
			!data.cancelStatus &&
			!data.editStatus
		)
			reject(id, response, data.error);
		if (id === 'access.checkSpotKey' && record(data.result))
			Reflect.deleteProperty(data.result, 'api_key');
		if (id === 'access.checkFuturesKey') Reflect.deleteProperty(data, 'apiKey');
	}
	return data;
}
// All route-specific request types share this transport after validation.
export async function send(key: string, id: Id, args: Record<string, unknown>) {
	const account = credentials.parse(JSON.parse(key));
	const target =
		id === 'access.check'
			? account.market === 'spot'
				? 'access.checkSpotKey'
				: 'access.checkFuturesKey'
			: id;
	const auth = routes[target].auth;
	if (auth === 'public') return request(account, target, args);
	if ((auth === 'futures') !== (account.market === 'futures'))
		throw new Error(
			'Use a separate Kraken ' +
				(auth === 'futures' ? 'Futures' : 'Spot') +
				' connection for this operation.',
		);
	return queue(account.key, () => request(account, target, args));
}
