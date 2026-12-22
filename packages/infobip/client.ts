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
		baseUrl.includes('\\') ||
		!/^[a-z0-9][a-z0-9-]*(?:\.api(?:-[a-z0-9]+)?)?\.infobip\.com$/i.test(
			server.hostname,
		)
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
	let form: FormData | undefined;
	if (
		[
			'email.sendMultipart',
			'email.createTemplate',
			'email.updateTemplate',
			'email.replaceTemplate',
		].includes(id)
	) {
		form = new FormData();
		headers.delete('Content-Type');
		for (const [k, value] of Object.entries(body as object)) {
			for (const v of Array.isArray(value) ? value : [value]) {
				if (v == null) continue;
				if (k === 'attachment' || k === 'inlineImage')
					form.append(
						k,
						(
							await resolveFileInput(FileInputSchema.parse(v), {
								maxBytes: 25 * 1024 * 1024,
							})
						).file,
					);
				else
					form.append(k, typeof v === 'object' ? JSON.stringify(v) : String(v));
			}
		}
	}
	let response: Response;
	try {
		response = await fetch(url.toString(), {
			method,
			headers,
			body: form ?? (upload ? Buffer.from(upload.bytes) : JSON.stringify(body)),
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
			'Infobip ' +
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
		if (isDownload) {
			const bytes = await readBytes(response);
			if (!bytes.length) return undefined;
			return toFileOutput(bytes, response.headers.get('content-type'), {
				filename: downloadName(id, args),
				text: false,
				maxBytes: 128 * 1024 * 1024,
			});
		}
		if (
			[
				'people.deleteTag',
				'people.removeTagFromPeopleBatch',
				'people.deleteCustomAttribute',
			].includes(id)
		) {
			const text = await read(response);
			if (!text.trim()) return null;
			if (text.startsWith('"')) return JSON.parse(text);
			if (response.headers.get('content-type')?.startsWith('text/plain'))
				return text;
			return undefined;
		}
		if (route.empty && (!response.body || response.status === 204)) return null;
		if (route.empty) {
			const data = await read(response);
			if (!data.trim()) return null;
			return scrub(JSON.parse(data));
		}
		const text = await read(response);
		const decoded = JSON.parse(text);
		if (id === 'people.getLists') return decoded;
		if (path.startsWith('/people/3/lists/') && path.includes('/items'))
			return decoded;
		return scrub(decoded);
	} catch (error) {
		if (error instanceof ResponseTooLarge) throw error;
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

const callbackField = /^(?:notifyUrl|callbackUrl|webhookUrl)$/i;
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
function downloadName(id: string, args: Record<string, unknown>) {
	switch (id) {
		case 'reports.downloadReport':
			return 'report.zip';
		case 'voice.downloadRecording':
			return 'recording.mp3';
		case 'recordings.download':
			return 'recording.' + String(args.format);
		case 'fax.download':
			return 'fax.pdf';
		default:
			return 'download';
	}
}
