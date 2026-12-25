import { ApiError } from 'corsair/http';
import { routes } from './endpoints/routes';

// The log of a push step quotes the device it went to. The rest of the log says why a message failed, so it stays.
function maskLog(node: object): void {
	for (const [name, value] of Object.entries(node)) {
		if (name === 'raw' && typeof value === 'string')
			Reflect.set(
				node,
				name,
				value.replace(
					/("deviceTokens?":\s*)(?:"(?:[^"\\]|\\.)*"|\[[^\]]*\])/g,
					'$1"***"',
				),
			);
		else if (value && typeof value === 'object') maskLog(value);
	}
}
// People paste their dashboard address, an API address with a version, or their own server.
function address(raw: string) {
	let url: URL;
	try {
		url = new URL(raw.includes('://') ? raw : 'https://' + raw);
	} catch {
		throw new Error('Invalid Novu API address.');
	}
	const local = ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);
	if (
		url.username ||
		url.password ||
		raw.includes('\\') ||
		!(url.protocol === 'https:' || (url.protocol === 'http:' && local))
	)
		throw new Error('Invalid Novu API address.');
	const cloud = /^(eu\.)?dashboard\.novu\.co$/.exec(url.hostname);
	if (cloud) return 'https://' + (cloud[1] ?? '') + 'api.novu.co';
	return url.origin + url.pathname.replace(/\/+$/, '').replace(/\/v[12]$/, '');
}
// Takes one documented credential field out of a reply, through any lists on the way.
function drop(node: object, [head, ...rest]: string[]): void {
	if (Array.isArray(node)) {
		for (const item of node)
			if (item && typeof item === 'object') drop(item, [head!, ...rest]);
		return;
	}
	if (!rest.length) {
		Reflect.deleteProperty(node, head!);
		return;
	}
	for (const child of head === '*'
		? Object.values(node)
		: [Reflect.get(node, head!)])
		if (child && typeof child === 'object') drop(child, rest);
}

type Id = keyof typeof routes;
// Each route validates its own body before this shared transport runs.
export async function send(
	saved: string,
	id: Id,
	args: Record<string, unknown>,
) {
	const route = routes[id];
	const { method } = route;
	const { key, baseUrl } = JSON.parse(saved);
	const base = address(baseUrl);
	const target = route.path.replace(/\{([\w-]+)\}/g, (_, field: string) =>
		encodeURIComponent(String(args[field])),
	);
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
	const body = args.body === undefined ? undefined : JSON.stringify(args.body);
	// The reply is unknown until the schema of this operation has read it.
	const run = async (): Promise<unknown> => {
		let accepted = false;
		const authorization = 'ApiKey ' + key;
		const headers = new Headers({
			Accept: 'application/json',
			Authorization: authorization,
		});

		if (body !== undefined) headers.set('Content-Type', 'application/json');
		try {
			const res = await fetch(url, {
				method,
				headers,
				body,
				redirect: 'error',
				signal: AbortSignal.timeout(60000),
			});
			accepted = res.ok && route.riskLevel !== 'read';
			// Error replies and successful records have different envelopes.
			const text = await read(res).catch((error) => {
				if (res.ok) throw error;
				return '';
			});
			const data = text.trim() ? parseJson(text) : undefined;
			const info = errorInfo(data);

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
					'Novu ' +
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
				// The vendor documents no reply here. An empty one or a record means it worked. Anything else, such as false or a sentence, leaves it open.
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
				if (data !== null && data !== true && typeof data !== 'object')
					throw new Error();
				return null;
			}
			if ('hide' in route && data && typeof data === 'object')
				for (const path of route.hide) drop(data, path.split('.'));
			if (id.startsWith('activity.') && data && typeof data === 'object')
				maskLog(data);

			return data;
		} catch (e) {
			if (e instanceof ApiError) throw e;
			if (accepted)
				throw new Error(
					'Novu accepted ' + id + ", but its reply couldn't be read." + warning,
				);
			throw new Error(
				'Novu ' +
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
// Novu answers {statusCode,message}, and a newer route adds a code. A message can quote what was sent.
function errorInfo(data: unknown): {
	failed: boolean;
	code?: string;
	status: number;
	field?: string;
} {
	const v =
		data && typeof data === 'object' ? (data as { code?: string }) : undefined;
	return { failed: false, code: v?.code, status: 400 };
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
