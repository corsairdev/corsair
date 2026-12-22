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
	/^(?:api_key|access_token|secret|signing_key|authorization|incoming_webhook|webhook_url|auth_token|private_key|channel_data|__proto__|constructor|prototype)$/i;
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
			.map(([k, v]) => [
				k,
				userMap.test(k)
					? v
					: callbackField.test(k) && typeof v === 'string'
						? callback(v, false)
						: scrub(v),
			]),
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
	checkCallbacks(args);
	const fields = { ...args };
	const target = path.replace(/\{([\w-]+)\}/g, (_, name: string) => {
		const value = fields[name];
		if (
			(typeof value !== 'string' && typeof value !== 'number') ||
			!String(value) ||
			/^(?:\.|\.\.)$|[\\/\u0000-\u001f\u007f]/.test(String(value))
		)
			throw new Error('Invalid Knock path');
		delete fields[name];
		return encodeURIComponent(String(value));
	});
	const key = resolved;
	if (!key || /[^\x21-\x7e]/.test(key))
		throw new Error('Invalid credential characters');
	const headers = new Headers({ Accept: 'application/json' });
	if (typeof fields.retryKey === 'string') {
		headers.set('Idempotency-Key', fields.retryKey);
		fields.retryKey = undefined;
	}

	const url = new URL('https://api.knock.app' + target);
	headers.set('Authorization', 'Bearer ' + key);
	const body = fields.body;
	fields.body = undefined;
	if (body !== undefined) headers.set('Content-Type', 'application/json');
	function append(name: string, value: unknown) {
		if (value == null) return;
		if (Array.isArray(value)) {
			value.forEach((v, i) =>
				append(name + '[' + (typeof v === 'object' ? i : '') + ']', v),
			);
			return;
		}
		if (typeof value === 'object') {
			for (const [k, v] of Object.entries(value))
				append(name + '[' + k + ']', v);
			return;
		}
		url.searchParams.append(name, String(value));
	}
	for (const [k, v] of Object.entries(fields))
		append(k.replace(/\[\]$/, ''), v);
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
			'Knock connection failed.' +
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
			'Knock ' +
				id +
				' failed (' +
				response.status +
				')' +
				(code ? ' ' + code : '') +
				(route.riskLevel !== 'read' && response.status >= 500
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
		const failures = Array.from(response.headers)
			.filter(([name]) => name.startsWith('x-ratelimited-'))
			.flatMap(([name, value]) =>
				value
					.split(',')
					.map((x) => x.trim())
					.filter(Boolean)
					.map((id) => ({
						id,
						code: 'rate_limited' as const,
						parameter: name.slice(14),
					})),
			);
		if (failures.length) {
			const rows = scrub(JSON.parse(text));
			if (
				rows &&
				typeof rows === 'object' &&
				!Array.isArray(rows) &&
				'id' in rows
			)
				return { ...rows, failures };
			const failed = new Set(failures.map((x) => x.id));
			const successful = Array.isArray(rows)
				? rows.filter(
						(item) =>
							(typeof item?.id === 'string' || typeof item?.id === 'number') &&
							!failed.has(String(item.id)),
					)
				: [];
			if (!successful.length)
				throw new Error('Partial batch failure. No items confirmed.');
			return { successful, failures };
		}
		return scrub(JSON.parse(text));
	} catch (error) {
		if (error instanceof ResponseTooLarge) throw error;
		if (
			error instanceof Error &&
			error.message.startsWith('Partial batch failure')
		)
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

const callbackField = /^webhook_url$/i;
function callback(value: unknown, writing: boolean) {
	if (typeof value !== 'string' || !/^https?:\/\//i.test(value)) return value;
	let u: URL;
	try {
		u = new URL(value);
	} catch {
		return value;
	}
	if (!u.password) return value;
	if (writing) {
		if (/^(?:\*|%2a){3}$/i.test(u.password))
			throw new Error('Enter the real password for the callback URL.');
		return value;
	}
	return value.replace(/^(https?:\/\/[^\/@]*?:)[^\/@]*@/i, '$1***@');
}
function checkCallbacks(value: unknown): void {
	if (!value || typeof value !== 'object') return;
	for (const [field, entry] of Object.entries(value)) {
		if (userMap.test(field)) continue;
		if (callbackField.test(field)) callback(entry, true);
		else checkCallbacks(entry);
	}
}
