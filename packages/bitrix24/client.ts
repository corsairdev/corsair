import type { FileInput } from 'corsair/http';
import {
	ApiError,
	downloadPublicFile,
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

async function read(response: Response) {
	if (!response.body) return Buffer.alloc(0);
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
		return Buffer.concat(parts);
	} finally {
		reader.releaseLock();
	}
}

// What Bitrix24 sends has no type until an endpoint's output schema has read it. Every operation has a shape of its own,
// so no stricter type fits the code they share.
type Reply = unknown;
// An object in such a reply, or the checked input of any operation. The keys differ per operation.
type Json = Record<string, Reply>;
// The domain is part of the credential. Only Bitrix24 Cloud portal hosts may receive it.
export function portal(value: string, webhook = false) {
	const fail = () =>
		new Error(
			webhook
				? 'Enter the full Bitrix24 inbound webhook URL.'
				: 'Enter your Bitrix24 Cloud portal address.',
		);
	if (!value || /[^!-~]|\\/.test(value)) throw fail();
	let url: URL;
	try {
		url = new URL(value.includes('://') ? value : 'https://' + value);
	} catch {
		throw fail();
	}
	if (
		url.protocol !== 'https:' ||
		url.username ||
		url.password ||
		url.port ||
		!/^[a-z0-9][a-z0-9-]*\.bitrix24\.(?:com|eu|de|fr|it|es|pl|in|uk|ru|ua|by|kz|vn|cn|jp|com\.br|com\.tr|mx|co|ae|id)$/.test(
			url.hostname,
		)
	)
		throw fail();
	if (!webhook) return { origin: url.origin, path: '' };
	const m =
		/^\/rest\/(?:api\/)?([1-9]\d*)\/([A-Za-z0-9_-]+)\/(?:[\w.]+)?$/.exec(
			url.pathname.endsWith('/') ? url.pathname : url.pathname + '/',
		) ??
		/^\/rest\/(?:api\/)?([1-9]\d*)\/([A-Za-z0-9_-]+)\/[\w.]+$/.exec(
			url.pathname,
		);
	if (!m) throw fail();
	return { origin: url.origin, path: m[1] + '/' + m[2] + '/' };
}

// Download links include temporary credentials. Only Drive object records have these fields.
function driveRecord(value: Reply) {
	if (value && typeof value === 'object') {
		Reflect.deleteProperty(value, 'DOWNLOAD_URL');
		Reflect.deleteProperty(value, 'DETAIL_URL_WITH_TOKEN');
	}
}

// Bitrix24 asks for these on every request: https://apidocs.bitrix24.com/settings/how-to-call-rest-api/general-principles.html
const agent = { 'User-Agent': 'Corsair-Bitrix24/1.0', 'Accept-Language': 'en' };
const LIMIT = 25 * 1024 * 1024;

// What to tell the person for the codes on https://apidocs.bitrix24.com/error-codes.html
function explain(code: string, http: number, ok: boolean) {
	if (
		/^(expired_token|invalid_token|NO_AUTH_FOUND|INVALID_CREDENTIALS)$/i.test(
			code,
		)
	)
		return {
			status: 401,
			reason:
				'The sign-in or inbound webhook is no longer valid. Connect Bitrix24 again.',
		};
	// A database query was cancelled inside a method that was already running.
	if (/LIMITER_QUERYTIMELIMIT/.test(code))
		return {
			status: 429,
			reason:
				'Bitrix24 stopped this call because it took too long. Ask for less at once, then try again.',
		};
	if (code === 'QUERY_LIMIT_EXCEEDED')
		return {
			status: 429,
			reason:
				'The request limit was reached and nothing ran. Wait, then try again.',
		};
	if (/^OPERATION_TIME_LIMIT$|RATELIMITEXCEPTION/.test(code))
		return {
			status: 429,
			reason:
				'This method used up its time limit and is blocked for up to 5 minutes. Nothing ran.',
			wait: 300000,
		};
	// Bitrix24 sends ACCESS_DENIED with 401 when the plan has no REST API. A new token would not help.
	if (code === 'ACCESS_DENIED' && http === 401)
		return {
			status: 403,
			reason:
				'REST API access is off on this Bitrix24 plan. It needs a Vibe+ plan or the 15-day trial.',
		};
	if (/^insufficient_scope$|INSUFFICIENTSCOPE/i.test(code))
		return {
			status: 403,
			reason:
				'The webhook or application lacks the permission scope for this call. Add it in Developer resources.',
		};
	if (
		/^ACCESS_DENIED$|ACCESSDENIED|^user_access_error$/i.test(code) &&
		http !== 401
	)
		return {
			status: 403,
			reason: 'The connected Bitrix24 user may not do this.',
		};
	if (code === 'ERROR_METHOD_NOT_FOUND')
		return {
			status: 404,
			reason:
				'This account does not offer the method, or its scope is missing.',
		};
	const status = ok ? 400 : http;
	return {
		status,
		reason:
			status === 401
				? 'Check your sign-in.'
				: status === 403
					? 'Check the scope and the user permissions.'
					: status === 404
						? 'The record was not found.'
						: status === 429
							? 'The request limit was reached.'
							: '',
	};
}

async function call(
	resolved: string,
	id: keyof typeof routes,
	method: string,
	v3: boolean,
	fields: Json,
	extra: Record<string, string> = {},
) {
	const { origin, path, token } = JSON.parse(resolved);
	const write = routes[id].riskLevel !== 'read';
	const res = await fetch(
		origin + '/rest/' + (v3 ? 'api/' : '') + path + method,
		{
			method: 'POST',
			headers: {
				...agent,
				Accept: 'application/json',
				'Content-Type': 'application/json',
				...extra,
			},
			body: JSON.stringify(token ? { ...fields, auth: token } : fields),
			redirect: 'manual',
			signal: AbortSignal.timeout(fields.fileContent ? 180000 : 60000),
		},
	);
	// An administrator changed the address or connected a domain. The credential is not sent on to the new one.
	if (res.status >= 300 && res.status < 400) {
		await res.body?.cancel();
		throw new ApiError(
			{ method: 'POST', url: id },
			{
				status: res.status,
				ok: false,
				statusText: 'Moved',
				url: id,
				body: undefined,
			},
			'Bitrix24 ' +
				id +
				' (' +
				res.status +
				'). The address of this Bitrix24 account has changed. Connect it again with the current address.',
		);
	}
	const text = await read(res)
		.then((b) => b.toString('utf8'))
		.catch((e: Error) => {
			if (!res.ok) return '';
			throw write && e.message !== 'Response too large'
				? new Error('Accepted')
				: e;
		});
	let data;
	try {
		data = JSON.parse(text);
	} catch {
		if (res.ok) throw new Error(write ? 'Accepted' : 'Unreadable');
	}
	// An error may arrive with status 200 or an empty code, so the key decides.
	if (res.ok && !(data && typeof data === 'object' && 'error' in data))
		return data;
	const raw = data?.error?.code ?? data?.error;
	const code =
		typeof raw === 'string' &&
		/^[a-zA-Z0-9_.:-]{1,96}$/.test(raw) &&
		raw !== token &&
		!path.split('/').includes(raw)
			? raw
			: '';
	const { status, reason, wait } = explain(code, res.status, res.ok);
	const unclear =
		status >= 500 ||
		status === 408 ||
		/INTERNAL|TIMEOUT|UNAVAILABLE|UNEXPECTED|UNKNOWN_ERROR|LIMITER_QUERYTIMELIMIT/.test(
			code,
		);
	throw new ApiError(
		{ method: 'POST', url: id },
		{
			status,
			ok: false,
			statusText: 'Request failed',
			url: id,
			body: undefined,
		},
		'Bitrix24 ' +
			id +
			' (' +
			status +
			(code ? ' ' + code : '') +
			'). ' +
			(reason ||
				(unclear
					? 'Bitrix24 could not confirm the result.'
					: 'Bitrix24 refused the request. Check the ids and required fields.')) +
			(unclear && write ? ' Check the outcome before retrying.' : ''),
		{ retryAfter: retryAfter(res) ?? wait },
	);
}

// The link carries its own short-lived token, so it stays in here and no header is sent with it.
async function download(resolved: string, record: Json) {
	const { origin } = JSON.parse(resolved);
	const link =
		typeof record.DOWNLOAD_URL === 'string'
			? new URL(record.DOWNLOAD_URL, origin)
			: undefined;
	if (!link || link.origin !== origin) throw new Error('No download link');
	const res = await fetch(link, {
		headers: { ...agent, Accept: '*/*', Referer: origin + '/' },
		redirect: 'manual',
		signal: AbortSignal.timeout(180000),
	});
	const next =
		res.status >= 300 && res.status < 400 ? res.headers.get('location') : null;
	if (next) await res.body?.cancel();
	// A redirect goes to file storage. The shared download only follows public https addresses and gets none of the headers above.
	const file = next
		? await downloadPublicFile(new URL(next, link).toString(), {
				maxBytes: LIMIT,
				httpsOnly: true,
			})
		: undefined;
	if (!file && !res.ok) throw new Error('Download refused');
	const type =
		file?.contentType ??
		(res.headers.get('content-type')?.split(';')[0] ||
			'application/octet-stream');
	// An expired link answers with a sign-in page or a JSON error in place of the file.
	if (
		(type === 'text/html' && !/\.html?$/i.test(String(record.NAME))) ||
		(type === 'application/json' && !/\.json$/i.test(String(record.NAME)))
	)
		throw new Error('Download refused');
	return toFileOutput(file?.bytes ?? (await read(res)), type, {
		maxBytes: LIMIT,
		...(typeof record.NAME === 'string' ? { filename: record.NAME } : {}),
	});
}

// The endpoint schema validates each request before dispatch and each result on return.
export async function send(
	resolved: string,
	id: keyof typeof routes,
	args: Json,
): Promise<Reply> {
	const route = routes[id];
	const { entity, directory, idempotencyKey, file, ...fields } = args;
	const method = route.method
		.replace('[type]', String(entity))
		.replace('[directory]', String(directory));
	if (route.defaults && !fields.select)
		fields.select =
			entity === 'contact' ||
			entity === 'contractorcontact' ||
			entity === 'documentcontact'
				? ['id', 'name', 'lastName']
				: ['id', 'title'];
	if (file !== undefined) {
		// FileInputSchema checked the shape. Failures here happen before anything reaches Bitrix24.
		const f = await resolveFileInput(file as FileInput, {
			maxBytes: LIMIT,
			httpsOnly: true,
		});
		if (method !== 'disk.file.uploadVersion')
			fields.data = { NAME: f.filename };
		fields.fileContent = [f.filename, Buffer.from(f.bytes).toString('base64')];
	}
	// Bitrix24 opens new pipelines to everyone unless this is sent as false.
	if (id === 'smartProcesses.create')
		fields.fields = { ...(fields.fields as Json), isSetOpenPermissions: false };
	try {
		const data = await call(
			resolved,
			id,
			method,
			route.v3,
			fields,
			typeof idempotencyKey === 'string'
				? { 'Idempotency-Key': idempotencyKey }
				: {},
		);
		if (id === 'files.download')
			return await download(resolved, data?.result ?? {});
		if (method.startsWith('disk.')) {
			if (Array.isArray(data?.result)) data.result.forEach(driveRecord);
			else driveRecord(data?.result);
		}
		if (method === 'calendar.section.get' && Array.isArray(data?.result)) {
			for (const record of data.result)
				if (record && typeof record === 'object') {
					Reflect.deleteProperty(record, 'SYNC_TOKEN');
					Reflect.deleteProperty(record, 'PAGE_TOKEN');
				}
		}
		return data;
	} catch (e) {
		if (e instanceof ApiError) throw e;
		if (e instanceof Error && e.message === 'Accepted')
			throw new Error(
				'Bitrix24 ' +
					id +
					": Bitrix24 accepted the change, but its reply couldn't be read. Check the outcome before retrying.",
			);
		const known =
			e instanceof Error && e.message === 'Response too large'
				? 'The file or reply is over 25 MB'
				: e instanceof Error &&
						/^(No download link|Download refused)$/.test(e.message)
					? e.message
					: 'Request failed or response unreadable';
		throw new Error(
			'Bitrix24 ' +
				id +
				': ' +
				known +
				'.' +
				(route.riskLevel === 'read'
					? ''
					: ' Check the outcome before retrying.'),
		);
	}
}
