import { randomUUID } from 'node:crypto';
import type { FileInput } from 'corsair/http';
import { ApiError, resolveFileInput } from 'corsair/http';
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

// What OnePageCRM sends has no type until an endpoint's output schema has read it. Every operation has a shape of its own,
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

const LIMIT = 10 * 1024 * 1024;
// The settings reply holds the API key of the user, and each webhook holds its secret.
function withoutKey(data: Reply) {
	const user = (
		(data as Json).data as { user?: { user?: Json } & Json } | undefined
	)?.user;
	for (const o of [user, user?.user, (data as Json).data])
		if (o && typeof o === 'object') Reflect.deleteProperty(o, 'auth_key');
	return data;
}
function withoutSecret(data: Reply) {
	const d = (data as { data?: { webhooks?: Reply[] } & Json } | null)?.data;
	for (const row of [d, ...(Array.isArray(d?.webhooks) ? d.webhooks : [])])
		if (row && typeof row === 'object') {
			Reflect.deleteProperty(row, 'secretkey');
			const hook = (row as Json).webhook;
			if (hook && typeof hook === 'object')
				Reflect.deleteProperty(hook, 'secretkey');
		}
	return data;
}
function codeOf(data: Reply): string {
	const c =
		data && typeof data === 'object' ? (data as Json).error_name : undefined;
	return typeof c === 'string' ? c : '';
}
// The request-rate limit answers 403 with this plain text. https://developer.onepagecrm.com/api/rate-limits/
function plain(text: string, res: Response) {
	return res.status === 403 && /^\s*Rate Limit Exceeded\s*$/i.test(text)
		? 'rate_limit_exceeded'
		: '';
}
// A reply that worked has status 0 and no error_name.
function failed(data: Reply) {
	const d = data && typeof data === 'object' ? (data as Json) : {};
	return Boolean(d.error_name) || Number(d.status) >= 400;
}
function statusOf(code: string, status: number) {
	return code === 'rate_limit_exceeded' ? 429 : status;
}
function meaning(code: string): string | undefined {
	return (
		{
			trial_expired:
				'The OnePageCRM trial has ended. The account owner needs to choose a plan.',
			subscription_canceled:
				'The OnePageCRM subscription was cancelled. The account owner needs to renew it.',
			duplicated_entity: 'A record like this already exists.',
			resource_already_exists: 'A record like this already exists.',
			no_permission_to_complete_action: 'This user or sign-in may not do that.',
		} as Record<string, string>
	)[code];
}
// OnePageCRM stores files on Amazon S3: ask for a form, send the file there, then attach it by its key.
async function store(
	resolved: string,
	args: Json,
	f: { file: File; filename: string; bytes: Uint8Array },
): Promise<Json> {
	const auth = JSON.parse(resolved);
	const ask = await fetch(
		base(auth) +
			'/attachments/s3_form?contact_id=' +
			encodeURIComponent(String(args.contact_id)),
		{
			headers: { Accept: 'application/json', Authorization: authorize(auth) },
			redirect: 'error',
			signal: AbortSignal.timeout(60000),
		},
	);
	if (!ask.ok)
		throw new ApiError(
			{ method: 'GET', url: 'attachments.upload' },
			{
				status: ask.status,
				ok: false,
				statusText: 'Request failed',
				url: 'attachments.upload',
				body: undefined,
			},
			'OnePageCRM attachments.upload (' +
				ask.status +
				'). OnePageCRM gave no place to store the file. ' +
				explain(ask.status),
		);
	const form = (
		parse(await read(ask)) as { data?: { url?: Reply; fields?: Json } }
	).data;
	const url = typeof form?.url === 'string' ? new URL(form.url) : undefined;
	// Only Amazon's own hosts may receive the file, and the key is never sent there.
	if (url?.protocol !== 'https:' || !/(^|\.)amazonaws\.com$/.test(url.hostname))
		throw new Error(
			'OnePageCRM attachments.upload: OnePageCRM gave no place to store the file.',
		);
	const name = f.filename.replace(/[\\/\u0000-\u001f]/g, '_');
	// Two uploads of the same name in one millisecond must not share a key.
	const key =
		args.contact_id +
		'/' +
		Date.now() +
		'/' +
		randomUUID().slice(0, 8) +
		'-' +
		name;
	const body = new FormData();
	for (const [k, v] of Object.entries(form?.fields ?? {}))
		if (
			!['key', 'filename', 'file', 'x-ignore-pattern'].includes(k) &&
			v != null
		)
			body.append(k, String(v));
	body.append('key', key);
	body.append('filename', name);
	body.append('file', f.file, name);
	const put = await fetch(url, {
		method: 'POST',
		body,
		redirect: 'error',
		signal: AbortSignal.timeout(120000),
	});
	if (!put.ok)
		throw new Error(
			'OnePageCRM attachments.upload: the file storage refused the file (' +
				put.status +
				'). Nothing was attached.',
		);
	return {
		reference_type: args.reference_type,
		reference_id: args.reference_id,
		contact_id: args.contact_id,
		name,
		key,
		size: f.bytes.byteLength,
	};
}
// A sign-in can belong to a regional host, which the token reply names as aud: https://developer.onepagecrm.com/api/authentication/
export function base(auth: { aud?: string }): string {
	if (!auth.aud) return 'https://app.onepagecrm.com/api/v3';
	const url = URL.canParse(auth.aud) ? new URL(auth.aud) : undefined;
	if (
		url?.protocol !== 'https:' ||
		url.username ||
		url.password ||
		url.port ||
		!/(^|\.)onepagecrm\.com$/.test(url.hostname)
	)
		throw new Error(
			'The address saved for this OnePageCRM account is not one of onepagecrm.com. Connect OnePageCRM again.',
		);
	return url.origin + '/api/v3';
}
const authorize = (auth: { key?: string; userId?: string; token?: string }) =>
	auth.token
		? 'Bearer ' + auth.token
		: 'Basic ' + Buffer.from(auth.userId + ':' + auth.key).toString('base64');

const wait = retryAfter;
function explain(status: number) {
	return status === 401
		? 'The sign-in is wrong or has expired. Connect OnePageCRM again.'
		: status === 403
			? 'This user or sign-in may not do that.'
			: status === 404
				? 'OnePageCRM found no record with that id, or this account may not see it.'
				: status === 429
					? 'Too many requests. Wait a little, then try again.'
					: status === 408 || status >= 500
						? 'OnePageCRM could not confirm the result.'
						: 'OnePageCRM refused the request. Check the ids and required fields.';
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
	} & { image?: boolean; attach?: boolean } & { upload?: string };
	const { method } = route;
	const path = route.path.replace(/\{([^}]+)\}/g, (_, name: string) => {
		const v = args[name];
		if (
			(typeof v !== 'string' && typeof v !== 'number') ||
			/^(?:|\.|\.\.)$|[\\/\u0000-\u001f\u007f]/.test(String(v))
		)
			throw new Error('Invalid OnePageCRM ' + id + ' input at ' + name);
		return encodeURIComponent(String(v));
	});
	const url = new URL(base(auth) + path);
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
		Authorization: authorize(auth),
	};
	let body: string | undefined;
	if (route.image || route.attach) {
		// FileInputSchema checked the shape. Nothing is sent until the file is in hand.
		const f = await resolveFileInput(args.file as FileInput, {
			maxBytes: LIMIT,
			httpsOnly: true,
		});
		if (route.image)
			body = JSON.stringify({ image: Buffer.from(f.bytes).toString('base64') });
		else body = JSON.stringify(await store(resolved, args, f));
	}
	if (route.body && args.body !== undefined) {
		body = JSON.stringify(
			route.force ? { ...(args.body as Json), ...route.force } : args.body,
		);
	}
	if (body !== undefined) headers['Content-Type'] = 'application/json';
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
			'OnePageCRM ' +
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
		return id === 'account.getSettings'
			? withoutKey(data)
			: id.startsWith('webhookSubscriptions.')
				? withoutSecret(data)
				: data;
	} catch (e) {
		if (e instanceof ApiError) throw e;
		if (e instanceof Error && e.message === 'Accepted')
			throw new Error(
				'OnePageCRM ' +
					id +
					": OnePageCRM accepted the change, but its reply couldn't be read. Check the outcome before retrying.",
			);
		throw new Error(
			'OnePageCRM ' +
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
