import {
	ApiError,
	FileInputSchema,
	resolveFileInput,
	toFileOutput,
} from 'corsair/http';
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
	/^(?:campaignVerifyToken|apiKey|password|secret|secretKey|accessToken|authorization|clientSecret|credentials|authentication|authToken|signingKey|pin|otp|__proto__|constructor|prototype)$/i;
const userMap =
	/^(?:metadata|tags|labels|attributes|properties|workflows|categories|preferences|custom_fields|customFields|customAttributes|objectSchema|customData|variables|vars)$/;
function scrub(value: unknown): unknown {
	if (typeof value === 'string') {
		return value
			.replace(/https?:\/\/[^\s<>"']+/gi, (url) =>
				/[?&](?:token|signature|access_token|X-Amz-Signature|X-Goog-Signature|sig|api_key|activation_code|join_token|jwt)=|\/(?:invite|activate|join|reset-password)\//i.test(
					url,
				)
					? '[private link omitted]'
					: url,
			)
			.replace(
				/((?:one[- ]time (?:password|code)|verification code|activation code|login code|your otp)\D{0,18})\d{4,10}\b/gi,
				'$1[private code omitted]',
			);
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
			throw new Error('Invalid Infobip path');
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
		baseUrl.includes('://')
			? baseUrl
			: 'https://' +
					(baseUrl.includes('.') ? baseUrl : baseUrl + '.api.infobip.com'),
	);
	if (
		server.protocol !== 'https:' ||
		server.port ||
		server.username ||
		server.password ||
		server.pathname !== '/' ||
		/[\\@]/.test(baseUrl.split(/[?#]/)[0] ?? '') ||
		!/^[a-z0-9][a-z0-9-]*(?:\.api)?\.infobip\.com$/i.test(server.hostname)
	)
		throw new Error('Invalid Infobip base URL');
	const url = new URL(server.origin + target);
	headers.set('Authorization', 'App ' + key);
	const upload =
		id === 'email.uploadContent'
			? await resolveFileInput(FileInputSchema.parse(fields.body), {
					maxBytes: 25 * 1024 * 1024,
				})
			: undefined;
	if (upload) {
		const ref = String(fields.contentId);
		if (/[^\x21-\x7e]/.test(ref + upload.contentType))
			throw new Error('Invalid upload header');
		headers.set('X-Content-Id', ref);
		headers.set('X-Media-Type', upload.contentType);
		fields.contentId = undefined;
	}
	const body = fields.body;
	fields.body = undefined;
	if (body !== undefined)
		headers.set(
			'Content-Type',
			upload ? 'application/octet-stream' : 'application/json',
		);
	for (const [k, value] of Object.entries(fields)) {
		if (value === undefined || value === null) continue;
		for (const item of Array.isArray(value) ? value : [value])
			url.searchParams.append(
				k,
				typeof item === 'object' ? JSON.stringify(item) : String(item),
			);
	}
	const isDownload = new Set<string>(['whatsapp.downloadMedia']).has(id);
	if (isDownload) headers.set('Accept', '*/*');
	let response: Response;
	try {
		response = await fetch(url.toString(), {
			method,
			headers,
			body: upload ? Buffer.from(upload.bytes) : JSON.stringify(body),
			redirect: 'manual',
			credentials: 'omit',
			signal: AbortSignal.timeout(60000),
		});
	} catch {
		throw new Error(
			'Infobip connection failed.' +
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
			'Infobip ' +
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
		const decoded = JSON.parse(text);
		if (path.startsWith('/people/3/lists/') && path.includes('/items'))
			return decoded;
		return scrub(decoded);
	} catch (error) {
		if (error instanceof ResponseTooLarge) throw error;
		return undefined;
	}
}
