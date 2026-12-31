import type { FileInput } from 'corsair/http';
import { ApiError, resolveFileInput } from 'corsair/http';
import { routes } from './endpoints/routes';

type Id = keyof typeof routes;
// Each route validates its own body before this shared transport runs.
export async function send(
	saved: string,
	id: Id,
	args: Record<string, unknown>,
) {
	const data = await sendRaw(saved, id, args);
	if (/^(webhooks|changeNotifications|callSettings)\./.test(id))
		hideSecrets(data);
	return data;
}
// Webhook setup compares whole addresses.
export async function sendRaw(
	saved: string,
	id: Id,
	args: Record<string, unknown>,
) {
	const route = routes[id];
	const { method } = route;
	const { key, secretKey, accountId } = JSON.parse(saved) as {
		key: string;
		secretKey: string;
		accountId: string;
	};
	const target = route.path.replace(/\{([\w-]+)\}/g, (_, field: string) =>
		encodeURIComponent(
			String(field === 'account_id' ? (args[field] ?? accountId) : args[field]),
		),
	);
	const base = 'https://api.calltrackingmetrics.com';
	const url = new URL(base + target);
	for (const k of route.query as readonly string[]) {
		const value = args[k];
		if (value == null) continue;
		const name = k;
		if (Array.isArray(value)) {
			for (const item of value)
				url.searchParams.append(name + '[]', String(item));
		} else url.searchParams.append(name, String(value));
	}
	const warning =
		route.riskLevel === 'read' ? '' : ' Check the outcome before retrying.';
	let body: string | FormData | undefined =
		args.body === undefined && !('preset' in route)
			? undefined
			: JSON.stringify(
					'preset' in route
						? { ...(args.body as object | undefined), ...route.preset }
						: args.body,
				);
	if ('text' in route) body = String(args.body);
	if ('form' in route) {
		const {
			message_media: file,
			fields = {},
			...rest
		} = args.body as {
			message_media?: FileInput;
			// The value is JSON whose fields differ per operation or account, so no stricter type fits.
			fields?: Record<string, unknown>;
		} & Record<string, unknown>;
		const form = new FormData();
		for (const [name, value] of Object.entries(rest))
			if (value != null) form.set(name, String(value));
		for (const [name, value] of Object.entries(fields))
			form.set(
				'fields[' + name + ']',
				value !== null && typeof value === 'object'
					? JSON.stringify(value)
					: String(value),
			);
		if (file)
			form.set(
				'message_media',
				(
					await resolveFileInput(file, {
						maxBytes: 8 * 1024 * 1024,
						httpsOnly: true,
					})
				).file,
			);
		body = form;
	}
	// The reply is unknown until the schema of this operation has read it.
	const run = async (): Promise<unknown> => {
		let accepted = false;
		const authorization =
			'Basic ' + Buffer.from(key + ':' + secretKey).toString('base64');
		const headers = new Headers({
			Accept: 'application/json',
			Authorization: authorization,
		});

		if (typeof body === 'string')
			headers.set(
				'Content-Type',
				'text' in route ? 'text/plain' : 'application/json',
			);
		try {
			const res = await fetch(url, {
				method,
				headers,
				body,
				redirect: 'error',
				signal: AbortSignal.timeout(60000),
			});
			accepted = res.ok && route.riskLevel !== 'read';
			// The answer is only in the status: 204 when the number is there.
			if ('contains' in route && (res.status === 204 || res.status === 404)) {
				await res.body?.cancel();
				return { contains: res.status === 204 };
			}
			// Error replies and successful records have different envelopes.
			const text = await read(res).catch((error) => {
				if (res.ok) throw error;
				return '';
			});
			const data = text.trim() ? parseJson(text) : undefined;
			const info = errorInfo(data);

			if (!res.ok || info.failed) {
				const status = res.ok ? info.status : res.status;
				const secrets = [
					key,
					authorization,
					authorization.split(' ').at(-1),
					secretKey,
				];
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
					'CallTrackingMetrics ' +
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

			return data;
		} catch (e) {
			if (e instanceof ApiError) throw e;
			if (accepted)
				throw new Error(
					'CallTrackingMetrics accepted ' +
						id +
						", but its reply couldn't be read." +
						warning,
				);
			throw new Error(
				'CallTrackingMetrics ' +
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
// CallTrackingMetrics sends {status:'error',reason}, {error} or {authentication:'failed'}. The text can quote the caller.
function errorInfo(data: unknown) {
	const v =
		data && typeof data === 'object' && !Array.isArray(data)
			? (data as {
					status?: unknown;
					reason?: unknown;
					// The value is JSON whose fields differ per operation or account, so no stricter type fits.
					message?: unknown;
					error?: unknown;
					authentication?: unknown;
					id?: unknown;
				})
			: {};
	const badKey = v.authentication === 'failed';
	// A call can have the status error too, so a reason has to come with it.
	const failed =
		badKey ||
		(v.status === 'error' &&
			(typeof v.reason === 'string' || typeof v.message === 'string')) ||
		(typeof v.error === 'string' && v.error !== '' && v.id === undefined);
	return {
		failed,
		code: undefined,
		field: undefined,
		status: badKey ? 401 : 400,
	};
}
const HIDDEN = '***';
function maskAddress(value: string) {
	try {
		const url = new URL(value);
		if (url.password) url.password = HIDDEN;
		// Anyone who has a hook address such as /hooks/catch/123/abc can post to it, so the path is hidden as well.
		// Looked at as it was saved: read as an address, "/key/.." turns into "/".
		if (!/^[a-z][a-z0-9+.-]*:\/\/[^/\\?#]+\/?(?:[?#]|$)/i.test(value))
			url.pathname = '/' + HIDDEN;
		for (const name of new Set(url.searchParams.keys()))
			url.searchParams.set(name, HIDDEN);
		return url.href === new URL(value).href ? value : url.href;
	} catch {
		return value;
	}
}
// A saved webhook holds the password for the address it sends to, and the address can carry a key.
function hideSecrets(data: unknown, depth = 0) {
	if (!data || typeof data !== 'object' || depth > 4) return;
	if (!Array.isArray(data)) {
		const v = data as Record<string, unknown>;
		Reflect.deleteProperty(v, 'password');
		for (const k of [
			'weburl',
			'deliver_to',
			'post_back_url',
			'change_post_back_url',
		])
			if (typeof v[k] === 'string') v[k] = maskAddress(v[k]);
	}
	for (const part of Object.values(data)) hideSecrets(part, depth + 1);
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
