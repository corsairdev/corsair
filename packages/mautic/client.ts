import { ApiError, resolveFileInput, toFileOutput } from 'corsair/http';
import type { Credentials } from './auth';
import { accessToken, forget } from './auth';
import type { Route } from './endpoints/routes';
import { routes } from './endpoints/routes';

/** What the key builder hands over: the server, and one way to sign in. */
export type Connection = {
	server: string;
	/** A finished header, for a password or a signed-in user's token. */
	authorization?: string;
	credentials?: Credentials;
};

/** PHP reads nested values as where[0][col], and "false" as true. */
function append(target: URLSearchParams, name: string, value: Args[string]) {
	if (value == null) return;
	if (typeof value === 'object')
		for (const [key, item] of Object.entries(value))
			append(target, `${name}[${key}]`, item);
	else
		target.append(
			name,
			typeof value === 'boolean' ? (value ? '1' : '0') : String(value),
		);
}

// A webhook's secret signs its deliveries. Rows are parsed JSON, so each is checked first.
function withoutSecret(reply: Reply) {
	const { hook, hooks } = (reply ?? {}) as { hook?: Reply; hooks?: object };
	const rows = [hook, ...Object.values(hooks ?? {})];
	for (const row of rows)
		if (row && typeof row === 'object') Reflect.deleteProperty(row, 'secret');
	return reply;
}

/** The checked input of any operation. The keys differ per operation, so no stricter type fits this shared code. */
export type Args = Record<string, unknown>;
/** What the service sent. It has no type until the output schema of the operation has read it. */
export type Reply = unknown;

const MAX_BYTES = 25 * 1024 * 1024;

class ReplyTooLarge extends Error {}

export function retryAfter(response: Response) {
	const header = response.headers.get('Retry-After');
	if (!header) return undefined;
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
function errorCode(body: string) {
	try {
		const data = JSON.parse(body);
		const problem = data?.errors?.[0] ?? data?.error;
		// Validation details are keyed by field name, which is safe to repeat.
		const fields = Object.keys(problem?.details ?? {})
			.filter((name) => /^[A-Za-z_][\w.-]{0,79}$/.test(name))
			.slice(0, 5);
		const code = typeof problem === 'string' ? problem : problem?.type;
		return (
			(/^[\w.:-]{1,96}$/.test(String(code ?? '')) ? ` ${code}` : '') +
			(fields.length ? `, check ${fields.join(', ')}` : '')
		);
	} catch {
		return '';
	}
}

function reason(status: number) {
	switch (status) {
		case 403:
			return 'denied access. The API may be off in Configuration, or the role lacks this permission';
		case 404:
			return 'could not find it. The record may be gone, or this Mautic version lacks the call';
		case 400:
		case 422:
			return 'rejected the request fields';
		case 401:
			return 'could not authenticate the account';
		case 409:
			return 'conflicts with the current state';
		case 429:
			return 'reached the rate limit';
		default:
			return status >= 500 ? 'is unavailable' : 'refused the request';
	}
}

async function request(
	authorization: string,
	connection: Connection,
	id: keyof typeof routes,
	args: Args,
): Promise<Reply> {
	const route: Route = routes[id];
	const rest = { ...args };
	if (route.spread) {
		const extra = rest[route.spread];
		delete rest[route.spread];
		// A field can never stand in for a named input.
		Object.assign(rest, { ...(extra as object), ...rest });
	}
	const path = route.path.replace(/\{(\w+)\}/g, (_, name: string) => {
		const value = String(rest[name]);
		delete rest[name];
		return encodeURIComponent(value);
	});
	Object.assign(rest, route.fixed);
	const url = new URL(connection.server + '/api' + path);
	for (const name of route.query) {
		const value = rest[name];
		delete rest[name];
		if (value == null) continue;
		append(
			url.searchParams,
			name,
			route.csv?.includes(name) && Array.isArray(value)
				? value.join(',')
				: value,
		);
	}
	const headers: Record<string, string> = {
		Accept: route.download ? '*/*' : 'application/json',
		Authorization: authorization,
	};
	let body: string | FormData | undefined;
	if (
		route.upload ||
		(route.method !== 'GET' && Object.keys(rest).length > 0)
	) {
		if (route.upload) {
			// fetch adds the multipart boundary itself.
			// The input schema has checked the file's shape.
			const file = await resolveFileInput(
				rest.file as Parameters<typeof resolveFileInput>[0],
			);
			const form = new FormData();
			form.append('file', file.file);
			body = form;
		} else {
			headers['Content-Type'] = 'application/json';
			const payload = route.raw ? rest[route.raw] : rest;
			body = JSON.stringify(
				// Each row of a batch carries its values next to its other settings.
				route.rows
					? (payload as { fields?: object }[]).map(({ fields, ...row }) => ({
							...fields,
							...row,
						}))
					: payload,
			);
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
			signal: AbortSignal.timeout(60_000),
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
				`Mautic ${id}: the service ${reason(response.status)} (${response.status}${errorCode(text)}).${response.status >= 500 ? unsure : ''}`,
				{ retryAfter: retryAfter(response) },
			);
		if (route.download)
			return toFileOutput(bytes, route.download, {
				filename: `${args.theme}.zip`,
				maxBytes: MAX_BYTES,
			});
		let reply = JSON.parse(text);
		// Mautic encodes a few answers twice, such as the one for switched-off texts.
		if (typeof reply === 'string') reply = JSON.parse(reply);
		// Some calls, such as sending to a mail server that is off, fail with status 200.
		if (
			reply?.error ||
			(Array.isArray(reply?.errors) &&
				!('success' in reply) &&
				Object.keys(reply).length === 1)
		)
			throw new ApiError(
				{ method: route.method, url: id },
				{
					url: id,
					ok: false,
					status: 422,
					statusText: 'Request failed',
					body: undefined,
				},
				`Mautic ${id}: the service refused the request (422${errorCode(text)}).`,
			);
		return id.startsWith('webhooks.') ? withoutSecret(reply) : reply;
	} catch (error) {
		if (error instanceof ApiError) throw error;
		// The status said yes, so the change is made even if its reply is cut off or no JSON.
		if (accepted)
			throw new Error(
				`Mautic ${id}: the service accepted the change, but its reply couldn't be read.${unsure}`,
			);
		const problem =
			error instanceof ReplyTooLarge
				? 'the reply is larger than 25 MB. Ask for a smaller page or date range'
				: 'the request failed or the reply was unreadable';
		throw new Error(`Mautic ${id}: ${problem}.${unsure}`);
	}
}

// Creating a tag that exists would blank its description, so an existing one is returned instead.
async function tagNamed(key: string, name: string) {
	const wanted = name.trim().toLowerCase();
	for (let start = 0; ; start += 100) {
		const reply = (await send(key, 'tags.list', {
			search: name,
			start,
			limit: 100,
		})) as { tags?: Record<string, { tag?: string }> } | null;
		const rows = Object.values(reply?.tags ?? {});
		const found = rows.find((row) => row.tag?.toLowerCase() === wanted);
		if (found || rows.length < 100) return found;
	}
}

// A plain update must not merge contacts, and the owner decides which fields identify one.
async function refuseUniqueFields(key: string, id: string, args: Args) {
	const { fields, contacts } = args as {
		fields?: object;
		contacts?: { fields?: object }[];
	};
	const used = new Set(
		[fields, ...(contacts ?? []).map((row) => row.fields)].flatMap((row) =>
			Object.keys(row ?? {}),
		),
	);
	for (let start = 0; used.size; start += 100) {
		const reply = (await send(key, 'customFields.list', {
			object: 'contact',
			start,
			limit: 100,
		}).catch((error: Error) => {
			if (!(error instanceof ApiError) || error.status !== 403) throw error;
			throw new ApiError(
				{ method: 'PATCH', url: id },
				{
					url: id,
					ok: false,
					status: 403,
					statusText: 'Request failed',
					body: undefined,
				},
				`Mautic ${id}: nothing was changed, because this role can't list fields to check which ones identify a contact. contacts.updateAndMerge works without that check.`,
			);
		})) as {
			fields?: Record<string, { alias?: string; isUniqueIdentifier?: Reply }>;
		} | null;
		if (!reply?.fields)
			throw new Error(
				`Mautic ${id}: could not check which fields identify a contact.`,
			);
		const rows = Object.values(reply.fields);
		const unique = rows.find(
			(row) =>
				used.has(String(row.alias)) && Boolean(Number(row.isUniqueIdentifier)),
		);
		if (unique)
			throw new Error(
				`Mautic ${id}: ${unique.alias} identifies a contact here, and Mautic merges contacts that share it. Use contacts.updateAndMerge.`,
			);
		if (rows.length < 100) return;
	}
}

export async function send(
	key: string,
	id: keyof typeof routes,
	args: Args,
): Promise<Reply> {
	if (id === 'contacts.update' || id === 'contacts.updateMany')
		await refuseUniqueFields(key, id, args);
	if (id === 'tags.create') {
		const found = await tagNamed(key, String(args.tag));
		if (found) return { tag: found };
	}
	if (id === 'forms.update' && args.postAction === undefined) {
		const now = (await send(key, 'forms.get', { id: args.id })) as {
			form?: { postAction?: string };
		} | null;
		if (!now?.form?.postAction)
			throw new Error(
				'Mautic forms.update: could not read what happens after a submission, so nothing was changed. Send postAction too.',
			);
		args = { ...args, postAction: now.form.postAction };
	}
	const connection: Connection = JSON.parse(key);
	const { credentials } = connection;
	if (!credentials)
		return request(connection.authorization ?? '', connection, id, args);
	const token = await accessToken(credentials);
	try {
		return await request(`Bearer ${token}`, connection, id, args);
	} catch (error) {
		if (!(error instanceof ApiError) || error.status !== 401) throw error;
		// Mautic refused the token before doing anything, so one more try is safe.
		await forget(credentials, token);
		return request(
			`Bearer ${await accessToken(credentials)}`,
			connection,
			id,
			args,
		);
	}
}
