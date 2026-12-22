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

async function read(response: Response, binary = false) {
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
		return Buffer.concat(parts).toString(binary ? 'base64' : 'utf8');
	} finally {
		reader.releaseLock();
	}
}

const privateField =
	/^(?:api[-_]?secret|private[-_]?key|password|auth[-_]?token|secret|authorization|signature[-_]?secret|pin|otp|credentials|api[-_]?key|__proto__|constructor|prototype)$/i;
const userMap =
	/^(?:metadata|tags|labels|attributes|properties|workflows|categories|preferences|custom_fields|customFields|variables|vars)$/;
function scrub(value: unknown): unknown {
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
		if (route.empty) {
			const data = await read(response);
			if (!data.trim()) return null;
			return scrub(JSON.parse(data));
		}
		if (id === 'media.download' || id === 'reports.downloadReport') {
			const contentType = response.headers.get('content-type');
			if (
				!contentType ||
				contentType.startsWith('text/plain') ||
				contentType.includes('application/json')
			)
				return undefined;
			const base64 = await read(response, true);
			return base64 ? { base64, contentType } : undefined;
		}
		const text = await read(response);
		const value = JSON.parse(text);
		if (id === 'applications.create') return value;
		return scrub(value);
	} catch {
		return undefined;
	}
}
