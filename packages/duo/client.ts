import { createHash, createHmac } from 'node:crypto';
import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { routes } from './endpoints/routes';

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

// Preserve user-defined map keys even when they overlap an account field.
const credentialFields = new Set([
	'skey',
	'secretkey',
	'integrationsecret',
	'secret',
	'privateid',
	'aeskey',
	'activationurl',
	'activationcode',
	'activationlink',
	'activationbarcode',
	'activationqrcode',
	'activation',
	'enrollurl',
	'enrollmentcode',
	'enrollmenturl',
	'qrcode',
	'barcode',
	'bypasscode',
	'bypasscodes',
	'passcode',
	'passcodes',
	'recoverycodes',
	'code',
	'password',
	'seed',
	'clientsecret',
	'oauthtoken',
	'accesstoken',
	'refreshtoken',
]);
const ownedMaps = new Set([
	'metadata',
	'labels',
	'tags',
	'properties',
	'preferences',
	'custom_fields',
	'custom_attributes',
	'answerPartsValues',
	'customFields',
	'attributes',
]);
// Values from the wire are untrusted until the response or event schema validates them.
function scrub(value: unknown): unknown {
	if (Array.isArray(value)) return value.map(scrub);
	if (!value || typeof value !== 'object') return value;
	return Object.fromEntries(
		Object.entries(value)
			.filter(([key, field]) => {
				if (['__proto__', 'prototype', 'constructor'].includes(key))
					return false;
				if (
					field == null ||
					typeof field === 'boolean' ||
					typeof field === 'number'
				)
					return true;
				return !credentialFields.has(key.toLowerCase().replace(/[_-]/g, ''));
			})
			.map(([key, field]) => [key, ownedMaps.has(key) ? field : scrub(field)]),
	);
}
// The transport decodes untrusted data. Only the endpoint parser knows the expected response shape.
export async function send(
	encoded: string,
	id: keyof typeof routes,
	// Endpoint schemas determine the field types. The shared serializer handles several request shapes.
	args: Record<string, unknown>,
): Promise<unknown> {
	const {
		key,
		integrationKey,
		apiHost,
	}: { key: string; integrationKey: string; apiHost: string } =
		JSON.parse(encoded);
	const route = routes[id];
	const { method, path } = route;
	const fields = { ...args };
	const target = path.replace(/\{(\w+)\}/g, (_, name: string) => {
		const value = fields[name];
		if (
			(typeof value !== 'string' && typeof value !== 'number') ||
			!String(value) ||
			/^(?:\.|\.\.)$|[\\/\u0000-\u001f\u007f]/.test(String(value))
		)
			throw new Error('Invalid Duo path');
		delete fields[name];
		return encodeURIComponent(String(value));
	});

	if (/[\\]/.test(apiHost)) throw new Error('Invalid Duo API host');
	const parsed = new URL(
		apiHost.includes('://') ? apiHost : 'https://' + apiHost,
	);
	const hostname = parsed.hostname;
	if (
		parsed.protocol !== 'https:' ||
		parsed.port ||
		parsed.username ||
		parsed.password ||
		!/^api-[a-z0-9]{8}\.(?:duosecurity|duofederal)\.com$/.test(hostname) ||
		!/^[a-zA-Z0-9_-]+$/.test(integrationKey)
	)
		throw new Error('Invalid Duo API connection');

	const url = new URL('https://' + hostname + target);
	const headers = new Headers({ Accept: 'application/json' });
	if (!key || /[^\x21-\x7e]/.test(key))
		throw new AuthMissingError('duo', 'api_key');

	const body = fields.body;
	fields.body = undefined;
	if (body !== undefined) headers.set('Content-Type', 'application/json');
	for (const [k, value] of Object.entries(fields)) {
		if (value === undefined || value === null) continue;
		for (const item of Array.isArray(value) ? value : [value])
			if (item != null)
				url.searchParams.append(
					k,
					typeof item === 'object' ? JSON.stringify(item) : String(item),
				);
	}

	const escapePart = (v: string) =>
		encodeURIComponent(v).replace(
			/[!'()*]/g,
			(c) => '%' + c.charCodeAt(0).toString(16).toUpperCase(),
		);
	url.searchParams.sort();
	const canonicalQuery = Array.from(
		url.searchParams,
		([k, v]) => escapePart(k) + '=' + escapePart(v),
	).join('&');
	url.search = canonicalQuery;
	const date = new Date().toUTCString();
	const empty = createHash('sha512').update('').digest('hex');
	const serialized =
		body === undefined
			? undefined
			: JSON.stringify(body, (_k, v) =>
					v && typeof v === 'object' && !Array.isArray(v)
						? Object.fromEntries(
								Object.entries(v).sort(([a], [b]) =>
									a < b ? -1 : a > b ? 1 : 0,
								),
							)
						: v,
				);
	const canonical = [
		date,
		method,
		hostname,
		url.pathname,
		canonicalQuery,
		serialized === undefined
			? empty
			: createHash('sha512').update(serialized).digest('hex'),
		empty,
	].join('\n');
	const signature = createHmac('sha512', key).update(canonical).digest('hex');
	headers.set('Date', date);
	headers.set(
		'Authorization',
		'Basic ' + Buffer.from(integrationKey + ':' + signature).toString('base64'),
	);

	let response: Response;
	try {
		response = await fetch(url.toString(), {
			method,
			headers,
			body: serialized,
			redirect: 'manual',
			credentials: 'omit',
			signal: AbortSignal.timeout(180000),
		});
	} catch {
		throw new Error(
			'Duo connection failed.' +
				(route.riskLevel === 'read'
					? ''
					: ' Check the outcome before retrying.'),
		);
	}
	if (!response.ok) {
		const code = await failureCode(response, key, headers);
		throw new ApiError(
			{ method, url: id },
			{
				status: response.status,
				ok: false,
				statusText: 'Request failed',
				url: id,
				body: undefined,
			},
			'Duo ' +
				id +
				(code ? ' failed with ' + code + ' (' : ' failed (') +
				response.status +
				')' +
				(route.riskLevel === 'read' || response.status < 500
					? ''
					: '. Check the outcome before retrying.'),
			{ retryAfter: retryAfter(response) },
		);
	}
	try {
		const text = await read(response);
		const raw: unknown = JSON.parse(text);
		if (
			raw &&
			typeof raw === 'object' &&
			'stat' in raw &&
			raw.stat === 'FAIL'
		) {
			const reason = providerCode(raw, key, headers);
			const status = reason?.startsWith('401') ? 401 : 400;
			throw new ApiError(
				{ method, url: id },
				{
					status,
					statusText: 'Duo rejected the request',
					ok: false,
					url: id,
					body: undefined,
				},
				'Duo rejected ' + id + (reason ? ' (' + reason + ')' : ''),
			);
		}
		if (id === 'users.enroll') {
			if (
				!raw ||
				typeof raw !== 'object' ||
				!('stat' in raw) ||
				raw.stat !== 'OK' ||
				!('response' in raw) ||
				typeof raw.response !== 'string'
			)
				return undefined;
			return { stat: 'OK', response: '' };
		}
		if (raw && typeof raw === 'object' && 'response' in raw) {
			const item = raw.response;
			if (item && typeof item === 'object' && !Array.isArray(item)) {
				if (id === 'admins.invite') {
					const { link, message, ...safe } = item as Record<string, unknown>;
					return scrub({ ...raw, response: safe });
				}
				if (id === 'phones.sendSmsActivation') {
					const { activation_msg, ...safe } = item as Record<string, unknown>;
					return scrub({ ...raw, response: safe });
				}
				if (
					id === 'integrations.create' &&
					'secret_key' in item &&
					typeof item.secret_key === 'string'
				) {
					const clean = scrub(raw) as { response: Record<string, unknown> };
					clean.response.secret_key = item.secret_key;
					return clean;
				}
			}
		}
		return scrub(raw);
	} catch (error) {
		if (
			error instanceof ApiError ||
			(error instanceof Error && error.message === 'Response too large')
		)
			throw error;
		return undefined;
	}
}

// Only short machine codes are safe to expose. The server may echo credentials in free text.
function providerCode(
	value: unknown,
	key: string,
	headers: Headers,
): string | undefined {
	if (!value || typeof value !== 'object') return;
	const record = value as Record<string, unknown>;
	const detail =
		record.error ??
		(Array.isArray(record.errors) ? record.errors[0] : undefined);
	const error =
		detail && typeof detail === 'object'
			? (detail as Record<string, unknown>)
			: record;
	const code =
		error.code ??
		error.errorcode ??
		error.errorCode ??
		error.type ??
		record.code;
	if (typeof code !== 'string' && typeof code !== 'number') return;
	const token = String(code);
	if (!/^[A-Za-z0-9_.:-]{1,96}$/.test(token) || key === token) return;
	if (
		Object.values(Object.fromEntries(headers.entries())).some(
			(v) => v === token || v === 'Bearer ' + token,
		)
	)
		return;
	if (key.startsWith('{')) {
		try {
			if (Object.values(JSON.parse(key)).includes(token)) return;
		} catch {
			return;
		}
	}
	return token;
}
async function failureCode(response: Response, key: string, headers: Headers) {
	if (!response.body) return;
	const reader = response.body.getReader();
	try {
		let size = 0;
		const parts: Uint8Array[] = [];
		while (true) {
			const chunk = await reader.read();
			if (chunk.done) break;
			size += chunk.value.byteLength;
			if (size > 16384) {
				await reader.cancel();
				return;
			}
			parts.push(chunk.value);
		}
		return providerCode(
			JSON.parse(Buffer.concat(parts).toString('utf8')),
			key,
			headers,
		);
	} catch {
		return;
	} finally {
		reader.releaseLock();
	}
}
