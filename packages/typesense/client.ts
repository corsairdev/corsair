import { ApiError } from 'corsair/http';
import { routes } from './endpoints/routes';

// The address of a Typesense Cloud cluster or of your own server.
function address(raw: string) {
	let url: URL;
	try {
		url = new URL(raw.includes('://') ? raw : 'https://' + raw);
	} catch {
		throw new Error('Invalid Typesense server address.');
	}
	const local = ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);
	if (
		url.username ||
		url.password ||
		raw.includes('\\') ||
		!(url.protocol === 'https:' || (url.protocol === 'http:' && local))
	)
		throw new Error('Invalid Typesense server address.');
	if (url.hostname === 'cloud.typesense.org')
		throw new Error(
			'Invalid Typesense server address. Use the host of the cluster, which ends in typesense.net.',
		);
	return url.origin + url.pathname.replace(/\/+$/, '');
}
const hints: Record<string, string> = {
	unknown_field: 'The collection has no such field. collections.get lists them',
	missing_field: 'The document lacks a field the collection requires',
	wrong_type: 'A field has another type than in the collection',
	not_facet:
		'No facet field has that name. collections.get shows which fields have facet true',
	not_sortable:
		'No sortable field has that name. collections.get shows which fields have sort true',
	change_running:
		'Another schema change is running. See collections.listSchemaChanges',
	exists: 'The ID or name exists already',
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
	let body =
		args.body === undefined
			? undefined
			: (JSON.stringify(args.body) as RequestInit['body']);
	let type = 'application/json';
	// One JSON record on each line.
	if ('send' in route && route.send === 'lines') {
		body = (args.body as object[])
			.map((item) => JSON.stringify(item))
			.join('\n');
		type = 'text/plain';
	}

	// The reply is unknown until the schema of this operation has read it.
	const run = async (): Promise<unknown> => {
		let accepted = false;
		const authorization = key;
		const headers = new Headers({
			Accept: 'reply' in route ? '*/*' : 'application/json',
			'X-TYPESENSE-API-KEY': authorization,
		});

		if (body !== undefined) headers.set('Content-Type', type);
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
			const data = text.trim()
				? 'reply' in route && route.reply === 'lines'
					? parseLines(text)
					: parseJson(text)
				: undefined;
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
					'Typesense ' +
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
			if (
				'reply' in route &&
				route.reply === 'lines' &&
				!text.trim() &&
				route.riskLevel === 'read'
			)
				return [];
			if (route.empty && !text.trim()) return null;
			if (data === undefined) throw new Error();

			return data;
		} catch (e) {
			if (e instanceof ApiError) throw e;
			if (accepted)
				throw new Error(
					'Typesense accepted ' +
						id +
						", but its reply couldn't be read." +
						warning,
				);
			throw new Error(
				'Typesense ' +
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
// Every line has to be readable, or the reply was cut off.
function parseLines(text: string) {
	const lines = text.trim().split('\n').map(parseJson);
	return lines.includes(undefined) ? undefined : lines;
}
// Typesense explains an error in one sentence that can quote the data, so known ones become a word.
const reasons: [RegExp, string][] = [
	[/for sorting|sortable/i, 'not_sortable'],
	[/could not find a facet/i, 'not_facet'],
	[
		/could not find a .*field|no field named|does not exist in the schema/i,
		'unknown_field',
	],
	[/declared .*but is not found/i, 'missing_field'],
	[/must be an? |has an invalid type|not a valid/i, 'wrong_type'],
	[/operation is in progress|update operation/i, 'change_running'],
	[/already exists/i, 'exists'],
];
// The body of an error can be anything until it is read here.
function errorInfo(data: unknown): {
	failed: boolean;
	code?: string;
	status: number;
	field?: string;
} {
	const v =
		data && typeof data === 'object'
			? (data as { message?: string })
			: undefined;
	return {
		failed: false,
		code: reasons.find(
			([sentence]) =>
				typeof v?.message === 'string' && sentence.test(v.message),
		)?.[1],
		status: 400,
	};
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
