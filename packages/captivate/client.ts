import { createHash } from 'node:crypto';
import type { FileInput } from 'corsair/http';
import { ApiError, resolveFileInput } from 'corsair/http';
import { routes } from './endpoints/routes';

type Id = keyof typeof routes;
// Each route validates its own body before this shared transport runs.
export async function send(
	saved: string,
	id: Id,
	// Every operation has its own fields, and its schema has checked them. This shared code knows them by name only.
	args: Record<string, unknown>,
) {
	const route = routes[id];
	const { method } = route;
	let target = route.path.replace(/\{([\w-]+)\}/g, (_, field: string) =>
		encodeURIComponent(String(args[field])),
	);
	// :me stands for the user ID saved with the connection, filled in below.
	const { key, userId } = JSON.parse(saved) as { key: string; userId: string };
	// The user ID becomes a part of the address.
	if (!/^[\w-]+$/.test(userId))
		throw new Error(
			'Use the user ID from the API section of your Captivate account settings.',
		);
	const base = 'https://api.captivate.fm';
	target = target.replace('/:me', '/' + encodeURIComponent(userId));
	const url = new URL(base + target);
	for (const k of route.query as readonly string[]) {
		const value = args[k];
		if (value == null) continue;
		const name = k;
		for (const item of Array.isArray(value) ? value : [value])
			url.searchParams.append(name, String(item));
	}
	const warning =
		route.riskLevel === 'read' ? '' : ' Check the outcome before retrying.';
	const body = await payload(
		route,
		'guard' in route ? await withEpisode(saved, args) : args,
	);
	// The reply is unknown until the schema of this operation has read it.
	const run = async (renewed?: string): Promise<unknown> => {
		let accepted = false;
		const token = await session(key, userId, renewed);
		const authorization = 'Bearer ' + token;
		const headers = new Headers({
			Accept: 'application/json',
			Authorization: authorization,
		});

		if (typeof body === 'string')
			headers.set('Content-Type', 'application/json');
		try {
			const res = await fetch(url, {
				method,
				headers,
				body,
				redirect: 'error',
				signal: AbortSignal.timeout(id === 'media.upload' ? 500_000 : 60_000),
			});
			accepted = res.ok && route.riskLevel !== 'read';
			// Error replies and successful records have different envelopes.
			const text = await read(res).catch((error) => {
				if (res.ok) throw error;
				return '';
			});
			const data = text.trim() ? parseJson(text) : undefined;
			const info = errorInfo(data);
			// The session ran out before the call did anything: sign in again and send it once more.
			if (res.status === 401 && renewed === undefined) return run(token);
			if (!res.ok || info.failed) {
				const status = res.ok ? info.status : res.status;
				const secrets = [key, authorization, authorization.split(' ').at(-1)];
				// Error bodies vary: a code can be text, a number or missing.
				const word = (value: unknown) => {
					const text = String(value ?? '');
					return /^[A-Za-z0-9_.:[\]-]{1,96}$/.test(text) &&
						!secrets.includes(text)
						? text
						: '';
				};
				const code = word(info.code);
				const field = word(info.field);
				const detail = [code, field && 'field ' + field]
					.filter(Boolean)
					.join(', ');
				const reason =
					(
						{
							400: 'invalid request',
							401: 'authentication failed',
							402: 'payment required',
							403: 'permission denied',
							404: 'resource not found',
							409: 'conflict',
							412: 'precondition failed',
							413: 'request too large',
							422: 'invalid fields',
							429: 'rate limit reached',
						} as Record<number, string>
					)[status] ??
					(status >= 500 ? 'service unavailable' : 'request refused');
				throw new ApiError(
					{ method, url: id },
					{ status, ok: false, statusText: reason, url: id, body: undefined },
					'Captivate ' +
						id +
						' ' +
						reason +
						' ' +
						status +
						(detail ? ' (' + detail + ')' : '') +
						(status >= 500 || status === 408
							? '.' + warning.replace(/\.$/, '')
							: '') +
						'',
					{ retryAfter: retryAfter(res) },
				);
			}
			// Blank is fine where the vendor sends nothing back. Text that can't be read leaves the outcome open.
			if (route.empty && !text.trim()) return null;
			if (data === undefined) throw new Error();
			// This field lets anyone who holds it cancel an import.
			const kept = (data as { show?: Record<string, object> }).show;
			if (kept && typeof kept === 'object' && 'import_cancel_key' in kept) {
				const { import_cancel_key: _key, ...show } = kept;
				return { ...(data as object), show };
			}
			return data;
		} catch (e) {
			if (e instanceof ApiError) throw e;
			if (accepted)
				throw new Error(
					'Captivate accepted ' +
						id +
						", but its reply couldn't be read." +
						warning,
				);
			throw new Error(
				'Captivate ' +
					id +
					(e instanceof Error && e.message === 'Response too large'
						? ' response too large.'
						: ' request failed or response unreadable.') +
					warning,
			);
		}
	};
	return run();
}
// The transport reads untrusted response JSON before applying operation-specific schemas.
function parseJson(text: string): unknown {
	try {
		return JSON.parse(text);
	} catch {
		return undefined;
	}
}
// Captivate answers a failure as {error}, or as {success:false,errors,errfor} with a sentence per field. Only a short code and the field name are passed on.
function errorInfo(data: unknown) {
	const v =
		data && typeof data === 'object' && !Array.isArray(data)
			? (data as {
					success?: boolean;
					error?: string;
					errors?: string[];
					errfor?: Record<string, string>;
				})
			: undefined;
	return {
		failed:
			v?.success === false ||
			(Array.isArray(v?.errors) && v.errors.length > 0) ||
			typeof v?.error === 'string',
		code:
			typeof v?.error === 'string'
				? v.error.trim().replace(/ /g, '_').toLowerCase()
				: undefined,
		field: Object.keys(v?.errfor ?? {})[0],
		status: 400,
	};
}
// One session per account, kept in memory. The key is a hash, so no credential is stored as such.
const sessions = new Map<string, Promise<string>>();
function session(
	key: string,
	userId: string,
	expired?: string,
): Promise<string> {
	const name = createHash('sha256')
		.update(JSON.stringify([userId, key]))
		.digest('hex');
	const known = sessions.get(name);
	// A call that was refused drops the session only if nobody has renewed it yet.
	if (known && expired === undefined) return known;
	if (known)
		return known.then((token) => {
			if (token !== expired) return token;
			if (sessions.get(name) === known) sessions.delete(name);
			return session(key, userId);
		});
	const next = signIn(key, userId);
	if (sessions.size >= 500) sessions.delete(sessions.keys().next().value!);
	sessions.set(name, next);
	next.catch(() => {
		if (sessions.get(name) === next) sessions.delete(name);
	});
	return next;
}
async function signIn(key: string, userId: string): Promise<string> {
	const body = new FormData();
	body.append('username', userId);
	body.append('token', key);
	const res = await fetch('https://api.captivate.fm/authenticate/token', {
		method: 'POST',
		body,
		headers: { Accept: 'application/json' },
		redirect: 'error',
		signal: AbortSignal.timeout(30000),
	});
	// A reply that breaks off says nothing about the credentials.
	const text = await read(res).catch(() => {
		if (res.ok)
			throw new Error('Captivate sign-in reply could not be read. Try again.');
		return '';
	});
	const data = parseJson(text) as
		| { user?: { token?: string }; error?: string; success?: boolean }
		| undefined;
	const token = data?.user?.token;
	if (res.ok && token && !/[^!-~]/.test(token)) return token;
	// Captivate refuses a wrong user ID or token itself, in JSON or with 404. A firewall, a timeout or a busy server keeps its own status.
	const refused = res.ok
		? Boolean(data?.error) || data?.success === false
		: res.status === 401 ||
			res.status === 404 ||
			((res.status === 400 || res.status === 403) && data !== undefined);
	if (res.ok && !refused)
		throw new Error('Captivate sign-in reply could not be read. Try again.');
	const status = refused ? 401 : res.status;
	throw new ApiError(
		{ method: 'POST', url: 'users.me' },
		{
			status,
			ok: false,
			statusText: 'sign-in failed',
			url: 'users.me',
			body: undefined,
		},
		'Captivate sign-in ' +
			(status === 401
				? 'failed 401. Check the user ID and the API token.'
				: 'is unavailable ' + status),
		{ retryAfter: retryAfter(res) },
	);
}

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

// Captivate has episodes for members only. Its update call takes no status for them, so an edit could make one public.
// The episode is read right before the change, so its status and date are those of now.
async function withEpisode(
	saved: string,
	// Every operation has its own fields, and its schema has checked them. This shared code knows them by name only.
	args: Record<string, unknown>,
) {
	const stop = (why: string) =>
		new Error('Captivate episodes.update: ' + why + ' Nothing was changed.');
	const reply = (await send(saved, 'episodes.get', {
		episode_id: args.episode_id,
	})) as { episode?: Record<string, string | number | null> } | null;
	const episode = reply?.episode;
	if (
		!episode ||
		typeof episode !== 'object' ||
		typeof episode.status !== 'string'
	)
		throw stop('the episode could not be read first.');
	const members =
		[
			'exclusivity_date',
			'early_access_end_date',
			'episode_expiration_date',
		].some((k) => episode[k]) || Number(episode.episode_private ?? 0) !== 0;
	if (members || !['Draft', 'Scheduled', 'Published'].includes(episode.status))
		throw stop(
			'this episode is private, members-only or expired, so change it in Captivate.',
		);
	// Reads show the clock time of the show with a Z behind it.
	const date =
		args.date ??
		(typeof episode.published_date === 'string'
			? episode.published_date.slice(0, 19)
			: undefined);
	const status = args.status ?? episode.status;
	if (!date && status !== 'Draft')
		throw stop('the episode has no date, so send one.');
	return { ...args, date, status };
}
// Shows, episodes and files are sent as forms. Dates go in the format Captivate's own apps use.
async function payload(
	route: (typeof routes)[Id],
	// Every operation has its own fields, and its schema has checked them. This shared code knows them by name only.
	args: Record<string, unknown>,
) {
	if (!('form' in route))
		return args.body === undefined ? undefined : JSON.stringify(args.body);
	const form = new FormData();
	for (const name of route.form as readonly string[]) {
		const value =
			name === 'shows_id'
				? args.show_id
				: name === 'status' && 'state' in route
					? route.state
					: args[name];
		if (value === undefined) continue;
		if (name === 'file') {
			const file = await resolveFileInput(value as FileInput, {
				maxBytes: ('max' in route ? route.max : 2) * 1024 * 1024,
				httpsOnly: true,
				fallbackName: 'upload',
			});
			form.append(name, file.file);
		} else if (Array.isArray(value))
			value.forEach((item, i) =>
				form.append(name + '[' + i + ']', String(item)),
			);
		else
			form.append(
				name,
				name === 'date'
					? String(value)
							.replace(/-/g, '/')
							.replace('T', ' ')
							.replace(/^([^:]*:\d\d)$/, '$1:00')
					: String(value),
			);
	}
	return form;
}
