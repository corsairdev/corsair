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

async function read(response: Response) {
	if (!response.body) return '';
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
		return Buffer.concat(parts).toString('utf8');
	} finally {
		reader.releaseLock();
	}
}

// What Lofty sends has no type until an endpoint's output schema has read it. Every operation has a shape of its own,
// so no stricter type fits the code they share.
type Reply = unknown;
// An object in such a reply, or the checked input of any operation. The keys differ per operation.
type Json = Record<string, Reply>;
// Ids can be longer than a JavaScript number holds exactly. Those arrive as strings.
export function parse(text: string): Reply {
	return JSON.parse(
		text.replace(
			/"[^"\\]*(?:\\.[^"\\]*)*"|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?/g,
			(m) =>
				/^-?\d{16,}$/.test(m) && !Number.isSafeInteger(Number(m))
					? '"' + m + '"'
					: m,
		),
	);
}

// Agent calls answer {"data":...,"errorCode":0}. Any other code is a refusal, as a number or as text.
function refused(code: Reply) {
	return code != null && !['', '0'].includes(String(code).trim());
}
function codeOf(data: Reply): string {
	const d = data && typeof data === 'object' ? (data as Json) : {};
	const c = d.code ?? (refused(d.errorCode) ? d.errorCode : undefined);
	return typeof c === 'string' || typeof c === 'number' ? String(c) : '';
}
// Lofty answers some failures with status 200 and {"code":200100,"message":"..."}.
// https://developer.lofty.com/authentication/error-codes
function failed(data: Reply) {
	const code = codeOf(data);
	if (data && typeof data === 'object' && refused((data as Json).errorCode))
		return true;
	return Boolean(
		code &&
			code !== '0' &&
			code !== '200' &&
			/^\d{4,}$|^[A-Z][A-Z0-9_]+$/.test(code) &&
			typeof (data as Json).message === 'string' &&
			(data as Json).data == null,
	);
}
function meaning(code: string): string | undefined {
	return (
		{
			'20017':
				'This person may not do that, or the record belongs to someone else.',
			'200136': 'Lofty restricted this sign-in for security reasons.',
			'200077': 'Lofty blocked this address. Contact Lofty support.',
			'200140': 'That lead pond does not exist or is closed to this person.',
			LEAD_NOT_EXIST:
				'Lofty found no lead with that id, or this person may not see it.',
			TASK_IS_SMARTPLAN:
				'A smart plan controls this task, so it can only be finished there.',
		} as Record<string, string>
	)[code];
}
function statusOf(code: string, status: number) {
	return code === '20004'
		? 401
		: code === '20003'
			? 429
			: /^2001(00|27)$|PERMISSION|NO_ACCESS/.test(code)
				? 403
				: /_NOT_(EXIST|FOUND)$/.test(code)
					? 404
					: status;
}
// The reset header counts milliseconds. https://developer.lofty.com/authentication/rate-limits
function wait(res: Response) {
	const reset = Number(res.headers.get('X-RateLimit-Reset') ?? Number.NaN);
	return (
		retryAfter(res) ??
		(res.status === 429 && Number.isFinite(reset) && reset >= 0
			? reset
			: undefined)
	);
}

function plain(_text: string, _res: Response) {
	return '';
}
function explain(status: number) {
	return status === 401
		? 'The sign-in is wrong or has expired. Connect Lofty again.'
		: status === 403
			? 'The application or this person lacks the permission for that. Add it in the Lofty Developer Portal, then sign in again.'
			: status === 404
				? 'Lofty found no record with that id, or this account may not see it.'
				: status === 429
					? 'Too many requests. Wait a little, then try again.'
					: status === 408 || status >= 500
						? 'Lofty could not confirm the result.'
						: 'Lofty refused the request. Check the ids and required fields.';
}
// The endpoint schema validates each request before dispatch and each result on return.
export async function send(
	resolved: string,
	id: keyof typeof routes,
	args: Json,
): Promise<Reply> {
	const auth = JSON.parse(resolved);
	// The generated table keeps literal types per operation. This is the shape they share.
	const route = routes[id] as {
		method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
		path: string;
		query: readonly string[];
		body?: boolean;
		force?: Json;
		fixed?: Record<string, string>;
		empty?: boolean;
		none?: boolean;
		riskLevel: string;
	};
	const { method } = route;
	const path = route.path.replace(/\{([^}]+)\}/g, (_, name: string) => {
		const v = args[name];
		if (
			(typeof v !== 'string' && typeof v !== 'number') ||
			/^(?:|\.|\.\.)$|[\\/\u0000-\u001f\u007f]/.test(String(v))
		)
			throw new Error('Invalid Lofty ' + id + ' input at ' + name);
		return encodeURIComponent(String(v));
	});
	const url = new URL('https://api.lofty.com' + path);
	for (const name of route.query) {
		const v = args[name];
		if (v == null) continue;
		for (const item of Array.isArray(v) ? v : [v])
			if (item != null) url.searchParams.append(name, String(item));
	}
	for (const [name, v] of Object.entries(route.fixed ?? {}))
		url.searchParams.append(name, v);
	const headers: Record<string, string> = {
		Accept: 'application/json',
		'X-Error-Status': 'true',
		Authorization: 'Bearer ' + auth.token,
	};
	let body: string | undefined;
	if (route.body && args.body !== undefined) {
		body = JSON.stringify(
			route.force ? { ...(args.body as Json), ...route.force } : args.body,
		);
	}
	if (body !== undefined || method !== 'GET')
		headers['Content-Type'] = 'application/json';
	const warning =
		route.riskLevel === 'read' ? '' : ' Check the outcome before retrying.';
	const fail = (status: number, code: string, res: Response) =>
		new ApiError(
			{ method, url: id },
			{
				status,
				ok: false,
				statusText: 'Request failed',
				url: id,
				body: undefined,
			},
			'Lofty ' +
				id +
				' (' +
				status +
				(code ? ' ' + code : '') +
				'). ' +
				(meaning(code) ?? explain(status)) +
				(status === 408 || status >= 500 ? warning : ''),
			{ retryAfter: wait(res) },
		);
	try {
		const res = await fetch(url, {
			method,
			headers,
			body,
			redirect: 'error',
			signal: AbortSignal.timeout(60000),
		});
		const change = route.riskLevel !== 'read';
		const text = await read(res).catch((e: Error) => {
			if (!res.ok) return '';
			throw change && e.message !== 'Response too large'
				? new Error('Accepted')
				: e;
		});
		let data: Reply;
		try {
			data = text.trim() ? parse(text) : undefined;
		} catch {
			if (res.ok) throw new Error(change ? 'Accepted' : 'Unreadable');
		}
		const code = codeOf(data) || plain(text, res);
		const safe =
			code &&
			/^[A-Za-z0-9_.:-]{1,96}$/.test(code) &&
			!Object.values(auth).includes(code)
				? code
				: '';
		if (!res.ok) throw fail(statusOf(safe, res.status), safe, res);
		if (failed(data)) throw fail(statusOf(safe, 400), safe, res);
		// No reply is documented for these, so whatever came with the finished change is left out.
		if (route.none) return null;
		if (data === undefined) {
			if (route.empty) return null;
			throw new Error(change ? 'Accepted' : 'Unreadable');
		}
		return data;
	} catch (e) {
		if (e instanceof ApiError) throw e;
		if (e instanceof Error && e.message === 'Accepted')
			throw new Error(
				'Lofty ' +
					id +
					": Lofty accepted the change, but its reply couldn't be read. Check the outcome before retrying.",
			);
		throw new Error(
			'Lofty ' +
				id +
				': ' +
				(e instanceof Error && e.message === 'Response too large'
					? 'The reply is over 25 MB. Ask for a smaller page'
					: 'Request failed or response unreadable') +
				'.' +
				warning,
		);
	}
}
