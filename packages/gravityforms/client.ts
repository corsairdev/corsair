import { lookup } from 'node:dns';
import { request } from 'node:https';
import type { LookupFunction } from 'node:net';
import { isIP } from 'node:net';
import { ApiError, isBlockedAddress } from 'corsair/http';

type Param = string | number | boolean;
export type Request = {
	method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
	path: string;
	query?: Record<
		string,
		Param | Param[] | Record<string, Param | undefined> | undefined
	>;
	body?: object;
	validation?: boolean;
};

export function siteBase(value: string) {
	const invalid = () =>
		new Error(
			'Set a public HTTPS WordPress site URL without credentials, query or fragment.',
		);
	// Check the literal input before URL normalizes backslashes, dot segments or numeric hosts.
	if (
		!/^https:\/\/(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}(?::443)?(?:\/[a-z0-9_~-][a-z0-9._~-]*)*\/?$/i.test(
			value,
		)
	)
		throw invalid();
	let url: URL;
	try {
		url = new URL(value);
	} catch {
		throw invalid();
	}
	if (
		url.hostname.length > 253 ||
		isIP(url.hostname) ||
		/\.(local|internal|localdomain|localhost|home|lan|invalid|test|onion|arpa)$/i.test(
			url.hostname,
		) ||
		/(^|\.)xn--/i.test(url.hostname) ||
		/\/wp-json(?:\/|$)/i.test(url.pathname)
	)
		throw invalid();
	return url.href.replace(/\/$/, '') + '/wp-json/gf/v2/';
}

// Resolve inside the TLS socket's lookup callback. Node receives only the
// exact addresses checked here, with the original hostname retained for TLS.
export const publicLookup: LookupFunction = (host, options, callback) => {
	lookup(host, { all: true }, (error, addresses) => {
		const first = addresses?.[0];
		if (
			error ||
			!first ||
			addresses.some(
				({ address, family }) =>
					isBlockedAddress(address) ||
					(family === 6 &&
						(!/^[23]/.test(address) ||
							/^(?:2001:(?:0?[0-9a-f]{1,2}|1[0-9a-f]{2}|db8):|3fff:)/i.test(
								address,
							))),
			)
		)
			return callback(
				new Error('WordPress site must resolve to public addresses.'),
				'',
				0,
			);
		if (options.all) callback(null, addresses);
		else callback(null, first.address, first.family);
	});
};

function queryParams(url: URL, query: Request['query']) {
	for (const [k, v] of Object.entries(query ?? {})) {
		if (v === undefined) continue;
		if (Array.isArray(v)) {
			for (const item of v) url.searchParams.append(k + '[]', String(item));
		} else if (typeof v === 'object') {
			for (const [sub, value] of Object.entries(v))
				if (value !== undefined)
					url.searchParams.set(k + '[' + sub + ']', String(value));
		} else url.searchParams.set(k, String(v));
	}
}
function retryAfter(value?: string) {
	if (!value) return undefined;
	const delay = /^\d+$/.test(value)
		? Number(value) * 1000
		: Date.parse(value) - Date.now();
	return Number.isFinite(delay) ? Math.max(0, delay) : undefined;
}
function exchange(
	url: URL,
	method: Request['method'],
	auth: string,
	payload?: string,
) {
	return new Promise<{ status: number; text: string; delay?: number }>(
		(resolve, reject) => {
			const headers: Record<string, string> = {
				Authorization: auth,
				Accept: 'application/json',
			};
			if (payload) {
				headers['Content-Type'] = 'application/json';
				headers['Content-Length'] = String(Buffer.byteLength(payload));
			}
			const req = request(
				url,
				{
					method,
					headers,
					agent: false,
					lookup: publicLookup,
					signal: AbortSignal.timeout(30000),
				},
				(res) => {
					const status = res.statusCode ?? 0;
					const delay = retryAfter(res.headers['retry-after']);
					res.on('error', reject);
					if ((status < 200 || status >= 300) && status !== 400) {
						resolve({ status, delay, text: '' });
						res.destroy();
						return;
					}
					const parts: Buffer[] = [];
					let length = 0;
					res.on('data', (part: Buffer) => {
						length += part.length;
						if (length > 25 * 1024 * 1024) {
							reject(new Error());
							res.destroy();
							return;
						}
						parts.push(part);
					});
					res.on('end', () =>
						resolve({
							status,
							delay,
							text: Buffer.concat(parts).toString('utf8'),
						}),
					);
				},
			);
			req.on('error', reject);
			req.end(payload);
		},
	);
}

// The transport decodes untrusted data. Only the endpoint parser knows the expected response shape.
export async function send(
	connection: string,
	{ method, path, body, query, validation }: Request,
): Promise<unknown> {
	const { base, key, secret } = JSON.parse(connection) as {
		base: string;
		key: string;
		secret: string;
	};
	const url = new URL(base + path);
	queryParams(url, query);
	const encoded = Buffer.from(key + ':' + secret).toString('base64');
	const { status, delay, text } = await exchange(
		url,
		method,
		'Basic ' + encoded,
		body ? JSON.stringify(body) : undefined,
	).catch(() => {
		throw new Error(
			'Gravity Forms request failed. Check the site and current state before retrying.',
		);
	});
	let result: unknown;
	if (text) {
		try {
			// Sanitization visits scalars, arrays and objects before the endpoint schema validates the response.
			result = JSON.parse(text, (field, v: unknown) => {
				if (
					/^(?:authorization|consumer_?(?:key|secret)|api_?key|password|resume_token|access_token|refresh_token|requestHeaders|requestURL)$/i.test(
						field,
					)
				)
					return undefined;
				if (
					typeof v === 'string' &&
					[key, secret, encoded].some(
						(s) => v === s || (s.length >= 8 && v.includes(s)),
					)
				)
					return undefined;
				return v;
			});
		} catch {
			if (status >= 200 && status < 300)
				throw new Error(
					'Invalid Gravity Forms response. Check the site before retrying.',
				);
		}
	}
	if (
		status === 400 &&
		validation &&
		result &&
		typeof result === 'object' &&
		'is_valid' in result &&
		result.is_valid === false
	)
		return result;
	if (status < 200 || status >= 300)
		throw new ApiError(
			{ method, url: '/' },
			{
				status,
				url: '/',
				statusText: 'Request failed',
				ok: false,
				body: undefined,
			},
			'Gravity Forms HTTP ' + status,
			{ retryAfter: delay },
		);
	// WordPress can return an arbitrary subset of fields only for a projection.
	if (
		method === 'GET' &&
		/^entries\/\d+$/.test(path) &&
		!query?._field_ids &&
		(!result ||
			typeof result !== 'object' ||
			!('id' in result) ||
			!('form_id' in result))
	)
		throw new Error('Missing Gravity Forms entry details.');
	return result;
}
