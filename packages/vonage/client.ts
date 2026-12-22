import { FileInputSchema, resolveFileInput, toFileOutput } from 'corsair/http';

const serviceOrigins = {
	applications: 'https://api.nexmo.com',
	messages: 'https://api.nexmo.com/v1',
	voice: 'https://api.nexmo.com',
	verify: 'https://api.nexmo.com/v2/verify',
	insight: 'https://api.nexmo.com/ni',
	reports: 'https://api.nexmo.com',
	subaccounts: 'https://api.nexmo.com/accounts',
	video: 'https://video.api.vonage.com',
} as const;

import { createPrivateKey, randomUUID, sign } from 'node:crypto';

function bearer(id: string, pem: string) {
	try {
		const privateKey = createPrivateKey(pem);
		if (privateKey.asymmetricKeyType !== 'rsa') throw new Error();
		const now = Math.floor(Date.now() / 1000);
		const unsigned = [
			{ alg: 'RS256', typ: 'JWT' },
			{ application_id: id, iat: now, exp: now + 180, jti: randomUUID() },
		]
			.map((x) => Buffer.from(JSON.stringify(x)).toString('base64url'))
			.join('.');
		return (
			'Bearer ' +
			unsigned +
			'.' +
			sign('RSA-SHA256', Buffer.from(unsigned), privateKey).toString(
				'base64url',
			)
		);
	} catch {
		throw new Error('Invalid Vonage application key');
	}
}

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

class ResponseTooLarge extends Error {
	constructor() {
		super(
			'Response too large. The maximum is 128 MiB. Check the outcome before retrying a write.',
		);
	}
}
async function readBytes(response: Response) {
	const max = 128 * 1024 * 1024;
	if (Number(response.headers.get('content-length')) > max) {
		await response.body?.cancel().catch(() => undefined);
		throw new ResponseTooLarge();
	}
	const reader = response.body?.getReader();
	if (!reader) return Buffer.alloc(0);
	const parts: Uint8Array[] = [];
	let size = 0;
	try {
		while (true) {
			const chunk = await reader.read();
			if (chunk.done) break;
			size += chunk.value.byteLength;
			if (size > max) {
				await reader.cancel();
				throw new ResponseTooLarge();
			}
			parts.push(chunk.value);
		}
		return Buffer.concat(parts);
	} finally {
		reader.releaseLock();
	}
}
async function read(response: Response) {
	return (await readBytes(response)).toString('utf8');
}
const privateField =
	/^(?:api[-_]?secret|private[-_]?key|password|auth[-_]?token|secret|authorization|signature[-_]?secret|pin|otp|credentials|api[-_]?key|__proto__|constructor|prototype)$/i;
const userMap =
	/^(?:metadata|tags|labels|attributes|properties|workflows|categories|preferences|custom_fields|customFields|variables|vars)$/;
function scrub(value: unknown): unknown {
	if (typeof value === 'string') {
		if (
			/https?:\/\/[^\s]{1,2048}(?:[?&](?:token|signature|access_token|X-Amz-Signature|X-Goog-Signature|sig|api_key|activation_code|join_token|jwt|key)=|\/(?:invite|activate|join|reset-password)\/)/i.test(
				value,
			)
		)
			return '[private link omitted]';
		if (
			/(?:one[- ]time (?:password|code)|verification code|activation code|login code|your otp)\D{0,18}\d{4,10}\b/i.test(
				value,
			)
		)
			return '[private code omitted]';
	}
	if (Array.isArray(value)) return value.map(scrub);
	if (!value || typeof value !== 'object') return value;
	return Object.fromEntries(
		Object.entries(value)
			.filter(
				([k, v]) =>
					!privateField.test(k) ||
					v === null ||
					(typeof v !== 'object' && typeof v !== 'string'),
			)
			.map(([k, v]) => [k, userMap.test(k) ? v : scrub(v)]),
	);
}
// The transport decodes untrusted data. Only the endpoint parser knows the expected response shape.
export async function send(
	resolved: string,
	id: keyof typeof routes,
	// Endpoint schemas determine the field types. The shared serializer handles several request shapes.
	args: Record<string, unknown>,
): Promise<unknown> {
	const route = routes[id];
	const { method, path } = route;
	const fields = { ...args };
	const target = path.replace(/\{([\w-]+)\}/g, (_, name: string) => {
		const value = fields[name];
		if (
			(typeof value !== 'string' && typeof value !== 'number') ||
			!String(value) ||
			/^(?:\.|\.\.)$|[\\/\u0000-\u001f\u007f]/.test(String(value))
		)
			throw new Error('Invalid Vonage path');
		delete fields[name];
		return encodeURIComponent(String(value));
	});
	const { key, apiId, applicationId, privateKey } = JSON.parse(resolved) as {
		key: string;
		apiId: string;
		applicationId: string;
		privateKey: string;
	};
	if (!key || /[^\x21-\x7e]/.test(key))
		throw new Error('Invalid credential characters');
	const headers = new Headers({ Accept: 'application/json' });
	if (!/^[a-zA-Z0-9_-]+$/.test(apiId)) throw new Error('Invalid Vonage API ID');
	if (
		route.scheme === 'jwt' &&
		(!applicationId || !privateKey || !/^[a-zA-Z0-9_-]+$/.test(applicationId))
	)
		throw new Error('Set the Vonage application ID and private key');
	const url = new URL(
		(route.service === 'primary'
			? 'https://rest.nexmo.com'
			: serviceOrigins[route.service]) +
			target.replace('~account~', apiId).replace('~app~', applicationId),
	);
	if (route.scheme === 'jwt')
		headers.set('Authorization', bearer(applicationId, privateKey));
	else
		headers.set(
			'Authorization',
			'Basic ' + Buffer.from(apiId + ':' + key).toString('base64'),
		);
	const data = fields.body;
	fields.body = undefined;
	const body =
		route.service === 'primary'
			? method === 'POST'
				? new URLSearchParams(
						Object.entries(fields)
							.filter(([, v]) => v !== undefined)
							.map(([k, v]) => [k, String(v)] as [string, string]),
					).toString()
				: undefined
			: JSON.stringify(data);
	if (body !== undefined)
		headers.set(
			'Content-Type',
			route.service === 'primary'
				? 'application/x-www-form-urlencoded'
				: 'application/json',
		);
	if (route.service !== 'primary' || method === 'GET')
		for (const [k, v] of Object.entries(fields))
			if (v !== undefined)
				for (const item of Array.isArray(v) ? v : [v])
					url.searchParams.append(
						k,
						typeof item === 'object' ? JSON.stringify(item) : String(item),
					);
	const isDownload = new Set<string>([
		'voice.downloadRecording',
		'media.download',
		'reports.downloadReport',
	]).has(id);
	if (isDownload) headers.set('Accept', '*/*');
	let response: Response;
	try {
		response = await fetch(url.toString(), {
			method,
			headers,
			body: body,
			redirect: 'manual',
			credentials: 'omit',
			signal: AbortSignal.timeout(60000),
		});
	} catch {
		throw new Error(
			'Vonage connection failed.' +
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
			'Vonage ' +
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
		if (isDownload) {
			const bytes = await readBytes(response);
			if (!bytes.length) return undefined;
			return toFileOutput(bytes, response.headers.get('content-type'), {
				text: false,
				maxBytes: 128 * 1024 * 1024,
			});
		}
		if (route.empty && (!response.body || response.status === 204)) return null;
		if (route.empty) {
			const data = await read(response);
			if (!data.trim()) return null;
			return scrub(JSON.parse(data));
		}
		const text = await read(response);
		const value = JSON.parse(text);
		if (id === 'applications.create') return value;
		return scrub(value);
	} catch (error) {
		if (error instanceof ResponseTooLarge) throw error;
		return undefined;
	}
}
