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
	const { key, secretKey } = JSON.parse(saved) as {
		key: string;
		secretKey: string;
	};
	const base = 'https://api.partnerstack.com/api';
	const url = new URL(base + target);
	for (const k of route.query as readonly string[]) {
		const value = args[k];
		if (value == null) continue;
		const name = k;
		url.searchParams.append(
			name,
			Array.isArray(value) ? value.join(',') : String(value),
		);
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
		const authorization =
			'Basic ' + Buffer.from(key + ':' + secretKey).toString('base64');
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
					'PartnerStack ' +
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
			if (id.startsWith('webhooks.') || id.startsWith('reports.'))
				return maskHooks(data);
			return data;
		} catch (e) {
			if (e instanceof ApiError) throw e;
			if (accepted)
				throw new Error(
					'PartnerStack accepted ' +
						id +
						", but its reply couldn't be read." +
						warning,
				);
			throw new Error(
				'PartnerStack ' +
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
// PartnerStack answers {message,status}. The sentence can quote what was sent, so only its kind is passed on.
function errorInfo(data: unknown) {
	const v =
		data && typeof data === 'object'
			? (data as { status?: number | string; message?: string; code?: string })
			: undefined;
	const status = Number(v?.status);
	const said = v?.message ?? '';
	const code =
		v?.code ??
		(/not found|does not exist/i.test(said)
			? 'not_found'
			: /already|unique|duplicate/i.test(said)
				? 'already_exists'
				: /permission|not allowed/i.test(said)
					? 'not_allowed'
					: /required|missing/i.test(said)
						? 'missing_value'
						: undefined);
	return {
		failed: status >= 400,
		code,
		field: undefined,
		status: status || 400,
	};
}
// A password, a query value or a part of the path can be a secret, so only the host of a saved address is shown.
function masked(value: unknown) {
	if (typeof value !== 'string') return value;
	try {
		const { origin, href } = new URL(value);
		return origin === 'null'
			? '***'
			: href === origin + '/'
				? origin
				: origin + '/***';
	} catch {
		return '***';
	}
}
type Hook = { target_url?: string; webhook_target_url?: string };
// The reply is unknown until the schema of its operation has read it.
function maskHooks(data: unknown) {
	const v = data as { data?: Hook & { items?: Hook[] } };
	for (const hook of [
		v.data,
		...(Array.isArray(v.data?.items) ? v.data.items : []),
	])
		for (const k of ['target_url', 'webhook_target_url'] as const)
			if (hook?.[k]) hook[k] = masked(hook[k]) as string;
	return data;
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
