import { ApiError } from 'corsair/http';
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
	const target = route.path.replace(/\{([\w-]+)\}/g, (_, field: string) =>
		encodeURIComponent(String(args[field])),
	);
	const { key } = JSON.parse(saved) as { key: string };
	const base = 'https://api.virtuoussoftware.com';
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
	const body =
		args.body === undefined
			? undefined
			: JSON.stringify(
					'fixed' in route
						? { ...(args.body as object), ...route.fixed }
						: args.body,
				);
	// The reply is unknown until the schema of this operation has read it.
	const run = async (): Promise<unknown> => {
		let accepted = false;
		const authorization = 'Bearer ' + key;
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
					'Virtuous ' +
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
				// The vendor documents no reply here. Blank, true or a record without an error is a finished change; false, 0 or a word isn't.
				const said =
					data && typeof data === 'object'
						? (data as {
								error?: object | string | boolean;
								errors?: object;
								success?: boolean;
							})
						: undefined;
				const failed =
					said &&
					(said.error ||
						said.success === false ||
						(Array.isArray(said.errors) ? said.errors.length : said.errors));
				if (failed || (!said && data !== true && data !== null)) {
					accepted = false;
					throw new Error();
				}
				return null;
			}
			if (id.startsWith('webhooks.')) return maskHook(data);
			return data;
		} catch (e) {
			if (e instanceof ApiError) throw e;
			if (accepted)
				throw new Error(
					'Virtuous accepted ' +
						id +
						", but its reply couldn't be read." +
						warning,
				);
			throw new Error(
				'Virtuous ' +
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
// Virtuous is moving from {message,modelState} to {error:{code,details}}. Its sentences can quote what was sent, so only codes and field names are passed on.
function errorInfo(data: unknown) {
	const v =
		data && typeof data === 'object' && !Array.isArray(data)
			? (data as {
					error?: { code?: string; details?: { field?: string }[] };
					modelState?: Record<string, object>;
				})
			: undefined;
	const e = v?.error && typeof v.error === 'object' ? v.error : undefined;
	return {
		failed: Boolean(e?.code),
		code: e?.code,
		field: e?.details?.[0]?.field ?? Object.keys(v?.modelState ?? {})[0],
		status: 400,
	};
}
// A saved address can carry a password or a token, so those parts are masked.
function maskHook(data: unknown): unknown {
	if (Array.isArray(data)) return data.map(maskHook);
	if (!data || typeof data !== 'object') return data;
	// Virtuous announced that it stops returning the signing secret, without a date.
	return Object.fromEntries(
		Object.entries(data)
			.filter(([k]) => !/secret/i.test(k))
			.map(([k, v]) => [
				k,
				k === 'list'
					? maskHook(v)
					: k === 'payloadUrl' && typeof v === 'string'
						? hostOnly(v)
						: v,
			]),
	);
}
// A password, a query value or a part of the path can be a secret, so only the host is shown.
function hostOnly(url: string) {
	try {
		const { host, href } = new URL(url);
		return href === 'https://' + host + '/'
			? 'https://' + host
			: 'https://' + host + '/***';
	} catch {
		return '***';
	}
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
