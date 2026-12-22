// The vendor supplies different record shapes per operation. Validate each at the boundary before using its fields.
import { FileInputSchema, resolveFileInput, toFileOutput } from 'corsair/http';

function append(form: URLSearchParams, k: string, value: unknown) {
	if (value == null) return;
	if (value && typeof value === 'object') {
		for (const [field, item] of Object.entries(value)) {
			if (!/^[a-zA-Z0-9_]+$/.test(field))
				throw new Error('Invalid Moodle parameter name at ' + k);
			append(form, k + '[' + field + ']', item);
		}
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
	const target = fields.fileurl
		? ''
		: path.replace(/\{([\w-]+)\}/g, (_, name: string) => {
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
				/\/(?:webservice\/rest\/server\.php|course\/view\.php|index\.php|(?:login|my)(?:\/(?:index|courses)\.php)?|admin(?:\/.*)?)$/i,
				'',
			);
	const url = new URL(root + target);
	if (id === 'files.download' && typeof fields.fileurl === 'string') {
		const source = new URL(fields.fileurl);
		const prefix = new URL(root).pathname.replace(/\/$/, '') + '/';
		const relative = source.pathname.slice(prefix.length);
		if (
			source.origin !== server.origin ||
			source.username ||
			source.password ||
			!source.pathname.startsWith(prefix) ||
			!/^(?:webservice\/)?pluginfile\.php\/.+/.test(relative) ||
			/%(?:2e|2f|5c)/i.test(relative)
		)
			throw new Error('Use a Moodle fileurl from this site.');
		url.pathname =
			prefix +
			relative.replace(/^pluginfile\.php\//, 'webservice/pluginfile.php/');
		fields.fileurl = undefined;
	}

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
			'Moodle ' +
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
			const contentType = response.headers.get('content-type');
			if (!bytes.length && !contentType) return undefined;
			if (contentType?.includes('json') || bytes[0] === 123) {
				let payload;
				try {
					payload = JSON.parse(bytes.toString('utf8'));
				} catch {
					/* Non-JSON file */
				}
				if (payload?.error && payload?.errorcode)
					checkMoodle(payload, id, method);
			}
			return toFileOutput(bytes, response.headers.get('content-type'), {
				filename: decodeURIComponent(
					url.pathname.split('/').at(-1) || 'download',
				),
				text: false,
				maxBytes: 128 * 1024 * 1024,
			});
		}
		if (route.empty && (!response.body || response.status === 204)) return null;
		if (route.empty) {
			const data = await read(response);
			if (!data.trim()) return null;
			const result = JSON.parse(data);
			checkMoodle(result, id, method);
			return scrub(result);
		}
		const text = await read(response);
		const payload = JSON.parse(text);
		checkMoodle(payload, id, method);
		if (id === 'grades.update' && typeof payload === 'number' && payload !== 0)
			throw new GradeError('Moodle grade update failed with status ' + payload);
		return scrub(payload);
	} catch (error) {
		if (
			error instanceof GradeError ||
			error instanceof ApiError ||
			error instanceof ResponseTooLarge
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

function checkMoodle(payload: unknown, id: string, method: 'GET' | 'POST') {
	if (
		!payload ||
		typeof payload !== 'object' ||
		!('errorcode' in payload || 'exception' in payload)
	)
		return;
	const code = details(payload) || 'request_failed';
	const status = code === 'invalidtoken' ? 401 : 200;
	throw new ApiError(
		{ method, url: id },
		{
			status,
			ok: false,
			statusText: 'Moodle request failed',
			url: id,
			body: undefined,
		},
		'Moodle ' + id + ' failed (200) ' + code,
	);
}
class GradeError extends Error {}
