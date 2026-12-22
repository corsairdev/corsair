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
			throw new Error('Invalid Knock path');
		delete fields[name];
		return encodeURIComponent(String(value));
	});
	const key = resolved;
	if (!key || /[^\x21-\x7e]/.test(key))
		throw new Error('Invalid credential characters');
	const headers = new Headers({ Accept: 'application/json' });

	const url = new URL('https://api.knock.app' + target);
	headers.set('Authorization', 'Bearer ' + key);
	const body = fields.body;
	fields.body = undefined;
	if (body !== undefined) headers.set('Content-Type', 'application/json');
	for (const [k, value] of Object.entries(fields)) {
		if (value === undefined || value === null) continue;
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
			'Knock connection failed.' +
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
			'Knock ' +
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
