import { ApiError, toFileOutput } from 'corsair/http';
import { routes } from './endpoints/routes';

type Id = keyof typeof routes;
// Each route validates its own body before this shared transport runs.
export async function send(
	saved: string,
	id: Id,
	args: Record<string, unknown>,
) {
	const route = routes[id];
	const { method } = route;
	const target = route.path.replace(/\{([\w-]+)\}/g, (_, field: string) =>
		encodeURIComponent(String(args[field])),
	);
	const { key } = JSON.parse(saved) as { key: string };
	const base = 'https://axonaut.com';
	const url = new URL(base + target);
	for (const k of route.query as readonly string[]) {
		const value = args[k];
		if (value == null) continue;
		const name =
			('rename' in route && (route.rename as Record<string, string>)[k]) || k;
		if (typeof value === 'object' && !Array.isArray(value)) {
			for (const [part, x] of Object.entries(value))
				if (x != null)
					url.searchParams.append(name + '[' + part + ']', String(x));
			continue;
		}
		for (const item of Array.isArray(value) ? value : [value])
			url.searchParams.append(name, String(item));
	}
	const warning =
		route.riskLevel === 'read' ? '' : ' Check the outcome before retrying.';
	const body =
		args.body === undefined
			? undefined
			: JSON.stringify(
					'preset' in route
						? { ...(args.body as object), ...route.preset }
						: args.body,
				);
	// The reply is unknown until the schema of this operation has read it.
	const run = async (): Promise<unknown> => {
		let accepted = false;
		const authorization = key;
		const headers = new Headers({
			Accept: 'application/json',
			userApiKey: authorization,
		});
		// The page number is a header here, not part of the address.
		if ('paged' in route && args.page !== undefined)
			headers.set('page', String(args.page));
		const file = 'file' in route && route.file;
		if (file) headers.set('Accept', '*/*');
		if (body !== undefined) headers.set('Content-Type', 'application/json');
		try {
			const res = await fetch(url, {
				method,
				headers,
				body,
				redirect: 'error',
				signal: AbortSignal.timeout(file ? 300000 : 60000),
			});
			accepted = res.ok && route.riskLevel !== 'read';
			if (file && res.ok)
				return toFileOutput(
					await readFile(res, file === 'pdf' ? '%PDF' : ''),
					res.headers.get('content-type'),
					{ filename: filename(res), includeContent: true, maxBytes: MAX_FILE },
				);
			// Error replies and successful records have different envelopes.
			const text = await read(res).catch((error) => {
				if (res.ok) throw error;
				return '';
			});
			const data = text.trim() ? parseJson(text) : undefined;
			const info = errorInfo(data);

			if (!res.ok || info.failed) {
				const status = info.status ?? (res.ok ? 400 : res.status);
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
					'Axonaut ' +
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
			if ('noReply' in route) {
				// Any other JSON means it worked, because the vendor documents no reply here.
				const said =
					data && typeof data === 'object'
						? (data as {
								error?: object | string | boolean;
								errors?: object;
								success?: boolean;
							})
						: {};
				if (
					said.error ||
					said.success === false ||
					(Array.isArray(said.errors) && said.errors.length)
				) {
					accepted = false;
					throw new Error();
				}
				return null;
			}
			if (id === 'account.get' && data && typeof data === 'object')
				Reflect.deleteProperty(data, 'user_api_key');
			return data;
		} catch (e) {
			if (e instanceof ApiError) throw e;
			if (accepted)
				throw new Error(
					'Axonaut accepted ' +
						id +
						", but its reply couldn't be read." +
						warning,
				);
			throw new Error(
				'Axonaut ' +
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
// Axonaut sends a sentence and repeats the HTTP status. The sentence can quote what the caller sent, so it stays here.
function errorInfo(data: unknown) {
	const v =
		data && typeof data === 'object' && !Array.isArray(data)
			? (data as {
					code?: string | number;
					error?: { message?: string; status_code?: number } | string | null;
				})
			: undefined;
	const e = typeof v?.error === 'object' ? v.error : undefined;
	// A wrong key comes back as 403, like a missing permission.
	const badKey = /api key is invalid/i.test(e?.message ?? '');
	return {
		failed: Boolean(v?.error),
		code: v?.code,
		field: undefined,
		status: badKey ? 401 : undefined,
	};
}
function filename(res: Response) {
	const header = res.headers.get('content-disposition') ?? '';
	const encoded = /filename\*=(?:UTF-8'')?([^;]+)/i.exec(header)?.[1];
	try {
		if (encoded) return decodeURIComponent(encoded.replaceAll('"', ''));
	} catch {}
	return /filename="?([^";]+)"?/i.exec(header)?.[1];
}
// A real file comes with a name. An empty or HTML answer without one is an error page, not the file that was asked for.
async function readFile(res: Response, start = '') {
	const bytes = await readBytes(res);
	const text = bytes.subarray(0, 200).toString('latin1');
	const page =
		/^text\/html/i.test(res.headers.get('content-type') ?? '') ||
		/^\s*<(?:!doctype html|html)/i.test(text);
	if (
		((!bytes.length || page) && (start || !filename(res))) ||
		(start && !text.startsWith(start))
	)
		throw new Error('Not a file');
	return bytes;
}

function retryAfter(response: Response) {
	const header = response.headers.get('Retry-After');
	if (!header) return undefined;
	const ms = Number.isFinite(Number(header))
		? Number(header) * 1000
		: Date.parse(header) - Date.now();
	return Number.isFinite(ms) ? Math.max(0, ms) : undefined;
}

const MAX_FILE = 100 * 1024 * 1024;
async function read(response: Response) {
	return (await readBytes(response, 25 * 1024 * 1024)).toString('utf8');
}
async function readBytes(response: Response, limit = MAX_FILE) {
	if (!response.body) return Buffer.alloc(0);
	const reader = response.body.getReader();
	const parts: Uint8Array[] = [];
	let size = 0;
	try {
		while (true) {
			const chunk = await reader.read();
			if (chunk.done) break;
			size += chunk.value.length;
			if (size > limit) {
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
