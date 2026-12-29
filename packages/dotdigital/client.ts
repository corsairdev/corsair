import { ApiError, resolveFileInput, toFileOutput } from 'corsair/http';
import type { Route } from './endpoints/routes';
import { routes } from './endpoints/routes';
/** What the key builder hands over. */
export type Connection = { username: string; password: string; region: string };

/** Takes a region, or an address that names one, such as r1-api.dotdigital.com. */
export function regionOf(text: string | undefined) {
	return /^(?:https:\/\/)?(r\d{1,2})(?:-(?:api|app)\.dot(?:digital|mailer)\.com(?:\/.*)?)?$/i
		.exec(text?.trim() ?? '')?.[1]
		?.toLowerCase();
}

// Two kinds of record can carry a credential back. Replies are parsed JSON, so each is checked first.
function withoutSecrets(id: string, reply: Reply) {
	if (id.startsWith('webhooks.'))
		for (const row of Array.isArray(reply) ? reply : [reply])
			if (row && typeof row === 'object') Reflect.deleteProperty(row, 'secret');
	if (id.startsWith('dataFirehose.')) {
		const { target } = (reply ?? {}) as { target?: Reply };
		if (target && typeof target === 'object')
			Reflect.deleteProperty(target, 'authentication');
	}
	return reply;
}

type FileValue = Parameters<typeof resolveFileInput>[0];
type Email = { attachments?: FileValue[] };

/** Emails take attachments as base64 with a name and type. */
async function withAttachments<T extends Email>(email: T) {
	if (!email.attachments) return email;
	return {
		...email,
		attachments: await Promise.all(
			email.attachments.map(async (value) => {
				const file = await resolveFileInput(value);
				return {
					fileName: file.filename,
					mimeType: file.contentType,
					content: Buffer.from(file.bytes).toString('base64'),
				};
			}),
		),
	};
}

/** The checked input of any operation. The keys differ per operation, so no stricter type fits this shared code. */
export type Args = Record<string, unknown>;
/** What the service sent. It has no type until the output schema of the operation has read it. */
export type Reply = unknown;

const MAX_BYTES = 25 * 1024 * 1024;

class ReplyTooLarge extends Error {}

function retryAfter(response: Response) {
	const header = response.headers.get('Retry-After');
	if (!header) {
		// Dotdigital names the time of the next call instead, in seconds.
		const reset = Number(response.headers.get('X-RateLimit-Reset'));
		return reset > 0 ? Math.max(0, reset * 1000 - Date.now()) : undefined;
	}
	const ms = Number.isFinite(Number(header))
		? Number(header) * 1000
		: Date.parse(header) - Date.now();
	return Number.isFinite(ms) ? Math.max(0, ms) : undefined;
}

async function readBytes(response: Response) {
	if (!response.body) return Buffer.alloc(0);
	const reader = response.body.getReader();
	const parts: Uint8Array[] = [];
	let size = 0;
	try {
		while (true) {
			const chunk = await reader.read();
			if (chunk.done) break;
			size += chunk.value.length;
			if (size > MAX_BYTES) {
				await reader.cancel();
				throw new ReplyTooLarge();
			}
			parts.push(chunk.value);
		}
		return Buffer.concat(parts);
	} finally {
		reader.releaseLock();
	}
}

// The body is whatever the vendor sent, so each field is checked before use.
function errorCode(body: string, args: object) {
	try {
		const data = JSON.parse(body);
		const code =
			data?.errorCode ?? /\bERROR_[A-Z_]+/.exec(String(data?.message))?.[0];
		// Details can name a record, so only names from the input itself are repeated.
		const known = new Set<string>();
		JSON.stringify(args, (name, value) => {
			known.add(name);
			return value;
		});
		const fields = [data?.details]
			.flat()
			.map((detail) => String(detail?.item))
			.filter((name) => known.has(name))
			.slice(0, 5);
		return (
			(/^[\w.:-]{1,96}$/.test(String(code ?? '')) ? ` ${code}` : '') +
			(fields.length ? `, check ${fields.join(', ')}` : '')
		);
	} catch {
		return '';
	}
}

/** Whether a reply that should say nothing names an error after all. */
function holdsError(reply: Reply) {
	if (!reply || typeof reply !== 'object') return false;
	const { error, errors, errorCode } = reply as Record<string, Reply>;
	// A list or a map of errors can come back empty.
	return Boolean(error || errorCode || Object.keys(Object(errors)).length);
}

function reason(status: number) {
	switch (status) {
		case 403:
			return 'denied access. The region may be wrong, or the API user or plan lacks this feature';
		case 400:
		case 422:
			return 'rejected the request fields';
		case 401:
			return 'could not authenticate the account';
		case 404:
			return 'could not find the record';
		case 409:
			return 'conflicts with the current state';
		case 429:
			return 'reached the rate limit';
		default:
			return status >= 500 ? 'is unavailable' : 'refused the request';
	}
}

async function request(
	key: string,
	id: keyof typeof routes,
	args: Args,
): Promise<Reply> {
	const route: Route = routes[id];
	const rest = { ...args };
	const connection: Connection = JSON.parse(key);
	const login = Buffer.from(`${connection.username}:${connection.password}`);
	const path = route.path.replace(/\{(\w+)\}/g, (_, name: string) => {
		const value = String(rest[name]);
		if (route.repeat !== name) delete rest[name];
		return encodeURIComponent(value);
	});
	Object.assign(rest, route.fixed);
	const url = new URL(`https://${connection.region}-api.dotdigital.com` + path);
	for (const name of route.query) {
		const value = rest[name];
		delete rest[name];
		if (value == null) continue;
		const sent = route.names?.[name] ?? name;
		if (Array.isArray(value) && route.joined)
			url.searchParams.append(sent, value.join(route.joined));
		else
			for (const item of Array.isArray(value) ? value : [value])
				url.searchParams.append(sent, `${route.prefix?.[name] ?? ''}${item}`);
	}
	const headers: Record<string, string> = {
		Accept: route.download || route.text ? '*/*' : 'application/json',
		Authorization: `Basic ${login.toString('base64')}`,
	};
	let body: string | FormData | undefined;
	if (route.method !== 'GET' && Object.keys(rest).length > 0) {
		// The input schema has checked the shape of a file.
		const file = route.upload
			? await resolveFileInput(rest.file as FileValue)
			: undefined;
		if (file && route.upload === 'form') {
			// fetch adds the multipart boundary itself.
			const form = new FormData();
			for (const [name, value] of Object.entries(rest))
				if (name !== 'file' && value != null) form.append(name, String(value));
			form.append('csv', file.file);
			body = form;
		} else {
			let payload = route.raw ? rest[route.raw] : rest;
			if (file) {
				const data = Buffer.from(file.bytes).toString('base64');
				payload =
					route.upload === 'content'
						? { name: file.filename, type: file.contentType, data }
						: { fileName: file.filename, data };
			} else if (route.attachments)
				payload = Array.isArray(payload)
					? await Promise.all(payload.map(withAttachments))
					: await withAttachments(payload as Email);
			headers['Content-Type'] = 'application/json';
			body = JSON.stringify(payload);
		}
	}
	const unsure =
		route.riskLevel === 'read' ? '' : ' Check the outcome before retrying.';
	let accepted = false;
	try {
		const response = await fetch(url, {
			method: route.method,
			headers,
			body,
			redirect: 'error',
			// The vendor's own limit is 120 seconds.
			signal: AbortSignal.timeout(121_000),
		});
		accepted = response.ok && route.riskLevel !== 'read';
		const read = readBytes(response);
		// An error keeps its status even when its text can't be read.
		const bytes = await (response.ok
			? read
			: read.catch(() => Buffer.alloc(0)));
		const text = route.download && response.ok ? '' : bytes.toString('utf8');
		if (!response.ok)
			throw new ApiError(
				{ method: route.method, url: id },
				{
					url: id,
					ok: false,
					status: response.status,
					statusText: 'Request failed',
					body: undefined,
				},
				`Dotdigital ${id}: the service ${reason(response.status)} (${response.status}${errorCode(text, args)}).${response.status >= 500 ? unsure : ''}`,
				{ retryAfter: retryAfter(response) },
			);
		if (route.download)
			return toFileOutput(
				bytes,
				response.headers.get('Content-Type') || route.download,
				{ maxBytes: MAX_BYTES },
			);
		if (!text.trim() && route.empty) return null;
		if (route.text) return text.trim().replace(/^"(.*)"$/, '$1');
		if (route.empty && holdsError(JSON.parse(text)))
			throw new ApiError(
				{ method: route.method, url: id },
				{
					url: id,
					ok: false,
					status: 422,
					statusText: 'Request failed',
					body: undefined,
				},
				`Dotdigital ${id}: the service refused the request (422${errorCode(text, args)}).`,
			);
		return withoutSecrets(id, JSON.parse(text));
	} catch (error) {
		if (error instanceof ApiError) throw error;
		// The status said yes, so the change is made even if its reply is cut off or no JSON.
		if (accepted)
			throw new Error(
				`Dotdigital ${id}: the service accepted the change, but its reply couldn't be read.${unsure}`,
			);
		const problem =
			error instanceof ReplyTooLarge
				? 'the reply is larger than 25 MB. Ask for a smaller page or date range'
				: 'the request failed or the reply was unreadable';
		throw new Error(`Dotdigital ${id}: ${problem}.${unsure}`);
	}
}

type Preference = {
	id?: number | string;
	publicName?: string;
	privateName?: string;
	isPreference?: boolean;
	order?: number | string;
	isPublic?: boolean;
	categoryId?: number | null;
	preferences?: Preference[] | null;
};

// These calls replace the whole record, so what the caller left out is sent back as it was.
async function current(
	key: string,
	id: keyof typeof routes,
	args: Args,
): Promise<object> {
	if (id === 'lists.update' || id === 'lists.setVisibility') {
		const now = (await request(key, 'lists.get', { id: args.id })) as {
			name?: string;
			visibility?: string;
		} | null;
		if (!now?.name || !now.visibility) throw new Error(unread(id));
		return { name: now.name, visibility: now.visibility };
	}
	if (id === 'chats.update') {
		const now = (await request(key, 'chats.get', { chatId: args.chatId })) as {
			name?: string;
			description?: string | null;
		} | null;
		if (!now?.name) throw new Error(unread(id));
		return {
			name: now.name,
			...(now.description == null ? {} : { description: now.description }),
		};
	}
	if (id === 'preferences.update' || id === 'preferences.setVisibility') {
		const reply = await request(key, 'preferences.list', {});
		const all = (Array.isArray(reply) ? (reply as Preference[]) : []).flatMap(
			(row) => [row, ...(row.preferences ?? [])],
		);
		const now = all.find((row) => String(row.id) === String(args.id));
		if (!now?.publicName || !now.privateName || now.isPublic == null)
			throw new Error(unread(id));
		const { publicName, privateName, isPreference, order, isPublic } = now;
		return {
			publicName,
			privateName,
			isPreference,
			order,
			isPublic,
			categoryId: now.categoryId,
		};
	}
	return {};
}

const unread = (id: string) =>
	`Dotdigital ${id}: could not read the record as it is now, so nothing was changed.`;

export async function send(key: string, id: keyof typeof routes, args: Args) {
	// A field that is there but undefined was not sent either.
	const given = Object.entries(args).filter(([, value]) => value !== undefined);
	return request(key, id, {
		...(await current(key, id, args)),
		...Object.fromEntries(given),
	});
}
