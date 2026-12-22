// The vendor supplies different record shapes per operation. Validate each at the boundary before using its fields.

import { ApiError } from 'corsair/http';
import { routes } from './endpoints/routes';

function retryAfter(response: Response) {
	const header =
		response.headers.get('ratelimit-reset') ??
		response.headers.get('Retry-After');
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
	/^(?:client_key|client_secret|access_token|token|secret|rate_access_code|credit_code|card_number|security_code|password|private_key|__proto__|constructor|prototype)$/i;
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
			throw new Error('Invalid Duffel path');
		delete fields[name];
		return encodeURIComponent(String(value));
	});
	const key = resolved;
	if (!key || /[^\x21-\x7e]/.test(key))
		throw new Error('Invalid credential characters');
	const headers = new Headers({ Accept: 'application/json' });

	const url = new URL('https://api.duffel.com' + target);
	headers.set('Authorization', 'Bearer ' + key);
	headers.set('Duffel-Version', 'v2');
	headers.set('Accept-Encoding', 'gzip');
	const body = fields.body;
	fields.body = undefined;
	if (method === 'POST' || method === 'PATCH' || method === 'PUT')
		headers.set('Content-Type', 'application/json');
	for (const [k, v] of Object.entries(fields)) {
		if (v === undefined || v === null) continue;
		if (Array.isArray(v)) {
			for (const item of v) url.searchParams.append(k, String(item));
		} else if (typeof v === 'object') {
			for (const [field, x] of Object.entries(v))
				if (x !== undefined)
					url.searchParams.set(k + '[' + field + ']', String(x));
		} else url.searchParams.append(k, String(v));
	}
	let response: Response;
	try {
		response = await fetch(url.toString(), {
			method,
			headers,
			body: body === undefined ? undefined : JSON.stringify(body),
			redirect: 'manual',
			credentials: 'omit',
			signal: AbortSignal.timeout(130000),
		});
	} catch {
		throw new Error(
			'Duffel connection failed.' +
				(route.riskLevel === 'read'
					? ''
					: ' Check the outcome before retrying.'),
		);
	}
	if (!response.ok) {
		const code = await errorCode(response);
		throw new ApiError(
			{ method, url: id },
			{
				status: response.status,
				ok: false,
				statusText: 'Request failed',
				url: id,
				body: undefined,
			},
			'Duffel ' +
				id +
				' failed (' +
				response.status +
				')' +
				(code ? ' ' + code : '') +
				(route.riskLevel !== 'read' &&
				response.status >= 500 &&
				response.status !== 503
					? '. Check the outcome before retrying.'
					: ''),
			{ retryAfter: retryAfter(response) },
		);
	}
	try {
		if (route.empty && (!response.body || response.status === 204)) return null;
		if (route.empty) {
			const data = await read(response);
			if (!data.trim()) return null;
			return scrub(JSON.parse(data));
		}
		const text = await read(response);
		const booking = [
			'orders.create',
			'bookings.create',
			'carsBookings.create',
		].includes(id);
		if (booking && response.status === 202 && !text.trim())
			return { status: 'pending', data: {} };
		const value = JSON.parse(text);
		if (booking && response.status === 202)
			return { status: 'pending', data: scrub(value?.data ?? {}) };
		if (
			booking &&
			response.status === 200 &&
			!value?.data?.id &&
			typeof value?.data?.message === 'string'
		)
			return { status: 'confirmed', data: scrub(value.data) };
		if (Array.isArray(value?.errors) && value.errors.length)
			throw new DuffelFailure(
				'Duffel ' + id + ' failed (' + response.status + ') ' + details(value),
			);
		if (id === 'webhooks.create') return value;
		if (id.startsWith('airlineCredits.')) {
			const omitCode = (row: Record<string, unknown>) => {
				const { code: _code, ...copy } = row;
				return copy;
			};
			if (value?.data)
				value.data = Array.isArray(value.data)
					? value.data.map(omitCode)
					: omitCode(value.data);
		}
		return scrub(value);
	} catch (error) {
		if (error instanceof DuffelFailure || error instanceof ResponseTooLarge)
			throw error;
		return undefined;
	}
}
function fixedCode(value: unknown): string | undefined {
	return (typeof value === 'string' || typeof value === 'number') &&
		/^[a-zA-Z0-9_.:-]{1,96}$/.test(String(value))
		? String(value)
		: undefined;
}
function details(payload: unknown) {
	const obj =
		payload && typeof payload === 'object'
			? (payload as Record<string, unknown>)
			: {};
	const item = Array.isArray(obj.errors) ? obj.errors[0] : undefined;
	const error =
		obj.error && typeof obj.error === 'object'
			? (obj.error as Record<string, unknown>)
			: undefined;
	const code = fixedCode(
		obj.errorcode ??
			obj.code ??
			obj.errorCode ??
			obj['error-code'] ??
			item?.code ??
			error?.code ??
			obj.type,
	);
	const type = fixedCode(item?.type);
	return [...new Set([code, type].filter(Boolean))].join(' ');
}
async function errorCode(response: Response) {
	try {
		return details(JSON.parse(await read(response)));
	} catch {
		return '';
	}
}
class DuffelFailure extends Error {}
