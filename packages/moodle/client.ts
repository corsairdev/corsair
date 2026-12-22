import { FileInputSchema, resolveFileInput, toFileOutput } from 'corsair/http';

function append(form: URLSearchParams, k: string, value: unknown) {
	if (value === undefined) return;
	if (value && typeof value === 'object') {
		for (const [field, item] of Object.entries(value))
			append(form, k + '[' + field + ']', item);
	} else
		form.set(
			k,
			typeof value === 'boolean' ? (value ? '1' : '0') : String(value),
		);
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
	/^(?:userprivateaccesskey|wstoken|privatetoken|token|enrolmentkey|password|enrolpassword|secret|apikey|accesskey|__proto__|constructor|prototype)$/i;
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
			throw new Error('Invalid Moodle path');
		delete fields[name];
		return encodeURIComponent(String(value));
	});
	const { key, baseUrl } = JSON.parse(resolved) as {
		key: string;
		baseUrl: string;
	};
	if (!key || /[^\x21-\x7e]/.test(key))
		throw new Error('Invalid credential characters');
	const headers = new Headers({ Accept: 'application/json' });
	const server = new URL(
		baseUrl.includes('://') ? baseUrl : 'https://' + baseUrl,
	);
	if (
		server.username ||
		server.password ||
		/[\\@]/.test(baseUrl.split(/[?#]/)[0] ?? '') ||
		!(
			server.protocol === 'https:' ||
			(server.protocol === 'http:' &&
				['localhost', '127.0.0.1', '[::1]'].includes(server.hostname))
		)
	)
		throw new Error('Invalid site URL. Use HTTPS or loopback HTTP.');
	const root =
		server.origin +
		server.pathname
			.replace(/\/+$/, '')
			.replace(
				/\/(?:webservice\/rest\/server|login\/index|course\/view|my\/index)\.php$/i,
				'',
			);
	const url = new URL(root + target);
	headers.set('Content-Type', 'application/x-www-form-urlencoded');
	if (id === 'files.upload') {
		const upload = await resolveFileInput(
			FileInputSchema.parse(fields.filecontent),
			{ maxBytes: 64 * 1024 * 1024 },
		);
		fields.filecontent = Buffer.from(upload.bytes).toString('base64');
	}
	if (id === 'files.download') {
		url.searchParams.set('token', key);
		headers.delete('Content-Type');
	}
	const form = new URLSearchParams({
		wstoken: key,
		wsfunction: route.fn,
		moodlewsrestformat: 'json',
	});
	for (const [k, v] of Object.entries(fields)) append(form, k, v);
	const body = method === 'GET' ? undefined : form.toString();
	const isDownload = new Set<string>(['files.download']).has(id);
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
			'Moodle connection failed.' +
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
			'Moodle ' +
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
		const payload = JSON.parse(text);
		if (payload?.exception || payload?.errorcode) return undefined;
		return scrub(payload);
	} catch (error) {
		if (error instanceof ResponseTooLarge) throw error;
		return undefined;
	}
}
