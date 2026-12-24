import { AuthMissingError } from 'corsair/core';
import type { FileInput } from 'corsair/http';
import { ApiError, resolveFileInput, toFileOutput } from 'corsair/http';
import { routes } from './endpoints/routes';

type Id = keyof typeof routes;
// Endpoint-specific fields include GPS tracks, guide blocks and multipart file objects.
type Fields = Record<string, unknown>;
// Narrow untrusted JSON before accessing any resource fields.
const object = (x: unknown): x is Fields =>
	x !== null && typeof x === 'object' && !Array.isArray(x);

const types = {
	gpx: 'application/gpx+xml',
	tcx: 'application/tcx+xml',
	fit: 'application/vnd.ant.fit',
	kml: 'application/vnd.google-earth.kml+xml',
};
async function upload(fields: Fields) {
	const data = new FormData();
	// The route schema already validated the file before the shared transport widened its type.
	const file = await resolveFileInput(fields.file as FileInput, {
		maxBytes: 64 * 1024 * 1024,
	});
	data.append('file', file.file, file.filename);
	for (const [key, value] of Object.entries(fields)) {
		if (key === 'file' || value === undefined) continue;
		for (const item of Array.isArray(value) ? value : [value])
			data.append(key, item === null ? '' : String(item));
	}
	return data;
}

// Request and response shapes vary by operation and are checked at runtime.
async function requestBody(form: boolean, body: unknown) {
	if (!object(body)) return;
	if (form) return upload(body);
	for (const root of ['event', 'experience', 'guide_page']) {
		const fields = body[root];
		const binary = ['logo', 'banner', 'cover', 'file'];
		if (!object(fields) || !binary.some((k) => fields[k] != null)) continue;
		const data = new FormData();
		for (const [key, value] of Object.entries(fields)) {
			if (value === undefined) continue;
			const name = root + '[' + key + ']';
			if (binary.includes(key) && value !== null) {
				// The route schema already validated the file before the shared transport widened its type.
				const file = await resolveFileInput(value as FileInput, {
					maxBytes: 64 * 1024 * 1024,
				});
				data.append(name, file.file, file.filename);
			} else if (Array.isArray(value)) {
				if (!value.length) data.append(name + '[]', '');
				for (const item of value) data.append(name + '[]', String(item));
			} else data.append(name, String(value ?? ''));
		}
		return data;
	}
	return JSON.stringify(body);
}
// Join codes are credentials. Keep the record ID and the guest's code_kind for administration.
function scrub(id: Id, data: unknown) {
	if (!object(data) || id === 'experiences.createCode') return data;
	if (id.startsWith('clubMembers.') && id !== 'clubMembers.create') {
		for (const item of Array.isArray(data.members)
			? data.members
			: [data.member])
			if (object(item) && object(item.invitation))
				Reflect.deleteProperty(item.invitation, 'invite_url');
	}
	if (id.startsWith('experiences.')) {
		for (const item of Array.isArray(data.experiences)
			? data.experiences
			: [data.experience])
			if (object(item)) {
				Reflect.deleteProperty(item, 'guest_code');
				Reflect.deleteProperty(item, 'guide_code');
			}
		for (const name of ['guest', 'guests', 'code', 'codes']) {
			const value = data[name];
			for (const item of Array.isArray(value) ? value : [value])
				if (object(item)) Reflect.deleteProperty(item, 'code');
		}
	}
	return data;
}
function retryAfter(r: Response) {
	const h = r.headers.get('retry-after');
	if (!h) return;
	const ms = /^\d+$/.test(h) ? Number(h) * 1000 : Date.parse(h) - Date.now();
	return Number.isFinite(ms) ? Math.max(0, ms) : undefined;
}
export async function send(
	key: string,
	id: Id,
	args: Fields,
	// Each operation validates the decoded reply with its own response schema.
): Promise<unknown> {
	const basic = /^Basic [A-Za-z0-9+/]+=*$/.test(key);
	if (!key || (!basic && /[^!-~]/.test(key)))
		throw new AuthMissingError('ridewithgps', 'access_token');
	const { path, query, method, riskLevel } = routes[id];
	const url = new URL(
		'https://ridewithgps.com' +
			path.replace(/\{(\w+)\}/g, (_, n: string) =>
				encodeURIComponent(String(args[n])),
			),
	);

	for (const n of query) {
		const value = args[n];
		if (value !== undefined) url.searchParams.set(n, String(value));
	}
	const format = args.format as keyof typeof types | undefined;
	const headers = new Headers({
		Authorization: basic ? key : 'Bearer ' + key,
		Accept: format ? types[format] : 'application/json',
	});
	const form = routes[id].form;
	const body = await requestBody(form, args.body);
	if (typeof body === 'string') headers.set('Content-Type', 'application/json');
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
		throw new Error('Ride with GPS ' + id + ' connection failed.' + warning);
	}

	if (!response.ok) {
		// Error bodies may be plain text, empty, or JSON depending on the gateway.
		const failureBody: unknown = await response.json().catch(() => undefined);
		const problem =
			failureBody && typeof failureBody === 'object'
				? // The object check above allows looking up vendor-specific error fields.
					(failureBody as Fields)
				: {};
		const code = errorCode(problem, key);
		const status = response.status;
		throw new ApiError(
			{ method, url: id },
			{ status, ok: false, statusText: 'Request failed', url: id, body: {} },
			'Ride with GPS ' +
				id +
				' failed (' +
				status +
				(code ? ' ' + code : '') +
				')' +
				(status >= 500 || status === 408 ? warning : ''),
			{ retryAfter: retryAfter(response) },
		);
	}
	if (format) {
		const limit = 128 * 1024 * 1024;
		const chunks: Uint8Array[] = [];
		let size = 0;
		const reader = response.body?.getReader();
		if (!reader) throw new Error('Missing GPS file');
		for (;;) {
			const { value, done } = await reader.read();
			if (done) break;
			size += value.length;
			if (size > limit) {
				await reader.cancel();
				throw new RangeError('GPS file exceeds 128 MiB');
			}
			chunks.push(value);
		}
		if (!size) throw new Error('Missing GPS file');
		return toFileOutput(Buffer.concat(chunks), types[format], {
			maxBytes: limit,
			filename: id.split('.')[0] + '-' + String(args.id) + '.' + format,
		});
	}
	// Request and response shapes vary by operation and are checked at runtime.
	let data: unknown;
	try {
		const text = await response.text();
		if (text.trim()) data = JSON.parse(text);
	} catch {
		if (response.ok)
			throw new Error('Invalid Ride with GPS ' + id + ' response.' + warning);
	}

	if (
		data === undefined &&
		(method === 'DELETE' ||
			id === 'collections.addItems' ||
			id === 'pointsOfInterest.attachToRoute')
	)
		return null;
	if (
		object(data) &&
		Array.isArray(data.errors) &&
		data.errors.length > 0 &&
		Object.keys(data).every((k) => ['errors', 'error_code'].includes(k))
	)
		throw new Error(
			'Ride with GPS rejected ' + id + ' ' + errorCode(data, key),
		);
	return scrub(id, data);
}

// A rejected credential is safe to replace once. Never replay an ambiguous write.
// Core handles read retries and tracks refreshes across the call.
export async function sendAuthorized(
	ctx: { key: string; _refreshAuth?: () => Promise<string> },
	id: Id,
	args: Fields,
) {
	try {
		return await send(ctx.key, id, args);
	} catch (error) {
		if (
			!(error instanceof ApiError) ||
			error.status !== 401 ||
			!ctx._refreshAuth ||
			routes[id].riskLevel === 'read'
		)
			throw error;
		const fresh = await ctx._refreshAuth();
		return send(fresh, id, args);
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
	const code = safeCode(
		problem.error_code ?? problem.code ?? problem.type ?? problem.errorcode,
		credential,
	);
	const fields = Array.isArray(problem.errors)
		? problem.errors.filter(
				(v) =>
					typeof v === 'string' &&
					/^[a-zA-Z_][a-zA-Z0-9_.]{0,63} is required$/.test(v) &&
					!v.includes(credential),
			)
		: [];
	return [code, ...fields].filter(Boolean).join(' ');
}
