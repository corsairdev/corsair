import { ApiError } from 'corsair/http';
import { routes } from './endpoints/routes';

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

const hints: Record<string, string> = {
	FAILED_PRECONDITION:
		'The cluster is in a state that does not allow this, or a change is still running. See clusters.get',
	ALREADY_EXISTS: 'The name is taken',
};
type Id = keyof typeof routes;
// Each route validates its own body before this shared transport runs.
export async function send(
	saved: string,
	id: Id,
	args: Record<string, unknown>,
) {
	const route = routes[id];
	const { method } = route;
	const { key } = JSON.parse(saved);
	const base = 'https://cockroachlabs.cloud';
	const target = route.path.replace(/\{([\w-]+)\}/g, (_, field: string) =>
		encodeURIComponent(String(args[field])),
	);
	const url = new URL(base + target);
	for (const k of route.query as readonly string[]) {
		const value = args[k];
		if (value == null) continue;
		const name =
			('rename' in route && (route.rename as Record<string, string>)[k]) || k;
		for (const item of Array.isArray(value) ? value : [value])
			url.searchParams.append(name, String(item));
	}
	const warning =
		route.riskLevel === 'read' ? '' : ' Check the outcome before retrying.';
	const body = args.body === undefined ? undefined : JSON.stringify(args.body);
	// The reply is unknown until the schema of this operation has read it.
	const run = async (): Promise<unknown> => {
		let accepted = false;
		const authorization = 'Bearer ' + key;
		const headers = new Headers({
			Accept: 'application/json',
			Authorization: authorization,
		});
		// The version these schemas were written for. Without it a newer one could change replies.
		headers.set('Cc-Version', '2026-09-15');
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
					'CockroachDB ' +
						id +
						' ' +
						reason +
						' ' +
						status +
						(detail ? ' (' + detail + ')' : '') +
						(status >= 500 || status === 408
							? '.' + warning.replace(/\.$/, '')
							: '') +
						(hints[code] ? '. ' + hints[code] : ''),
					{ retryAfter: retryAfter(res) },
				);
			}
			// Blank is fine where the vendor sends nothing back. Text that can't be read leaves the outcome open.
			if (route.empty && !text.trim()) return null;
			if (data === undefined) throw new Error();
			if ('hide' in route && data && typeof data === 'object')
				for (const path of route.hide) drop(data, path.split('.'));

			return data;
		} catch (e) {
			if (e instanceof ApiError) throw e;
			if (accepted)
				throw new Error(
					'CockroachDB accepted ' +
						id +
						", but its reply couldn't be read." +
						warning,
				);
			throw new Error(
				'CockroachDB ' +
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
// CockroachDB answers {code,message} with a gRPC code number. A message can quote what was sent.
const codes: Record<number, string> = {
	3: 'INVALID_ARGUMENT',
	5: 'NOT_FOUND',
	6: 'ALREADY_EXISTS',
	7: 'PERMISSION_DENIED',
	8: 'RESOURCE_EXHAUSTED',
	9: 'FAILED_PRECONDITION',
	10: 'ABORTED',
	12: 'UNIMPLEMENTED',
	13: 'INTERNAL',
	14: 'UNAVAILABLE',
	16: 'UNAUTHENTICATED',
};
// The body of an error can be anything until it is read here.
function errorInfo(data: unknown): {
	failed: boolean;
	code?: string;
	status: number;
	field?: string;
} {
	const v =
		data && typeof data === 'object' ? (data as { code?: number }) : undefined;
	return { failed: false, code: codes[Number(v?.code)], status: 400 };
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
