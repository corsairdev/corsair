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
const ADDRESS_HELP =
	"Use the address of the site's front page, with its folder if it has one";
// Our own words for the codes people meet most. Moodle's message can repeat private data, so it stays out.
const REASONS: Record<string, { status: number; says: string }> = {
	invalidtoken: { status: 401, says: 'the token is not valid on this site' },
	accessexception: {
		status: 403,
		says: "this token is not allowed to use this function. The site's admin chooses the functions of each web service",
	},
	nopermissions: {
		status: 403,
		says: "this Moodle user doesn't have permission for this",
	},
	requireloginerror: {
		status: 403,
		says: "this Moodle user doesn't have access to this course or activity",
	},
	servicenotavailable: {
		status: 403,
		says: "the token's web service is turned off on this site",
	},
	sitemaintenance: { status: 503, says: 'the site is in maintenance mode' },
	invalidparameter: {
		status: 400,
		says: 'a value in the request is not valid',
	},
	invalidrecord: { status: 404, says: 'nothing has that ID' },
	invalidrecordunknown: { status: 404, says: 'nothing has that ID' },
};
// Moodle answers these before it runs the function, so a write did not happen.
const NOT_RUN = new Set([
	'invalidtoken',
	'accessexception',
	'servicenotavailable',
	'sitemaintenance',
]);
const CHECK_FIRST = ' Check the outcome before retrying.';
// Any other 4xx would say that a write did not run, and hand its approval back for a second try.
const MAY_HAVE_RUN = 408;
// Hub shows people `body.message`, and only for a status of 400 or more.
function refused(
	id: string,
	method: 'GET' | 'POST',
	status: number,
	says: string,
	message: string,
	after?: number,
) {
	return new ApiError(
		{ method, url: id },
		{
			status,
			ok: false,
			statusText: 'Request failed',
			url: id,
			body: { message: says },
		},
		message,
		{ retryAfter: after },
	);
}
// A redirect names where the site really is. Only a plain host name is repeated.
function redirectReason(response: Response, from: URL) {
	const location = response.headers.get('location');
	let host = '';
	try {
		host = location ? new URL(location, from).host : '';
	} catch {
		/* Not an address */
	}
	return /^[a-z0-9.-]+$/.test(host) && host !== from.host
		? 'this address sends visitors to ' +
				host +
				'. If that is your Moodle site, save that address'
		: 'this is not the address of the Moodle site. ' + ADDRESS_HELP;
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
		throw refused(
			id,
			method,
			400,
			'the site address must start with https. ' + ADDRESS_HELP,
			'Invalid site URL. Use HTTPS or loopback HTTP.',
		);
	// A page name goes, an installation folder stays: /course/index.php can be the front page of a site in /course.
	const root =
		server.origin +
		server.pathname
			.replace(/\/+$/, '')
			.replace(
				/\/(?:webservice\/rest\/server\.php|index\.php|(?:login|my)(?:\/(?:index|courses)\.php)?|(?:user|course|calendar|message|grade)\/(?!index\.php)\w+\.php|mod\/\w+\/\w+\.php|admin(?:\/.*)?)$/i,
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
	const isRead = route.riskLevel === 'read';
	const unsure = isRead ? '' : '.' + CHECK_FIRST;
	const parse = (text: string): unknown => {
		if (/^\s*</.test(text))
			throw refused(
				id,
				method,
				isRead ? 404 : MAY_HAVE_RUN,
				'this address opens a web page, not the Moodle web service. ' +
					ADDRESS_HELP +
					unsure,
				'Invalid or empty Moodle ' + id + ' response: a web page' + unsure,
			);
		return JSON.parse(text);
	};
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
		throw refused(
			id,
			method,
			isRead ? 503 : MAY_HAVE_RUN,
			"the site didn't answer. Check its address" + unsure,
			'Moodle connection failed' + unsure,
		);
	}
	if (!response.ok) {
		const code = await errorCode(response);
		const redirect = response.status < 400;
		const says = redirect
			? redirectReason(response, url)
			: (REASONS[code]?.says ??
					(response.status === 403
						? 'the site refused the call. Its admin may need to turn on web services and the REST protocol'
						: 'the site refused the call')) + (code ? ' (' + code + ')' : '');
		throw refused(
			id,
			method,
			redirect ? (isRead ? 404 : MAY_HAVE_RUN) : response.status,
			says +
				(!isRead && (redirect || response.status >= 500)
					? '.' + CHECK_FIRST
					: ''),
			'Moodle ' +
				id +
				' failed (' +
				response.status +
				')' +
				(code ? ' ' + code : '') +
				(route.riskLevel !== 'read' && response.status >= 500
					? '. Check the outcome before retrying.'
					: ''),
			retryAfter(response),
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
			const result = parse(data);
			checkMoodle(result, id, method);
			return scrub(result);
		}
		const text = await read(response);
		const payload = parse(text);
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
	const reason = REASONS[code];
	// A write over several records can fail after the first ones went through.
	const mayHaveRun =
		routes[id as keyof typeof routes].riskLevel !== 'read' &&
		!NOT_RUN.has(code);
	throw refused(
		id,
		method,
		mayHaveRun ? MAY_HAVE_RUN : (reason?.status ?? 400),
		(reason?.says ?? 'Moodle refused the call') +
			' (' +
			code +
			')' +
			(mayHaveRun ? '.' + CHECK_FIRST : ''),
		'Moodle ' + id + ' failed (200) ' + code,
	);
}
class GradeError extends Error {}
