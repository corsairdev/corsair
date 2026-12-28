import { ApiError } from 'corsair/http';
import { routes } from './endpoints/routes';

const hints: Record<string, string> = {
	'2564':
		'Some or all of these products were not found. Check products.list to see which ones changed.',
	'1033': 'This key may not do that. Ask Birdeye which businesses it covers.',
	'1011':
		'Check the ID. business.getTree lists the ID and the long number of each location.',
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
	const target = route.path.replace(/\{([\w-]+)\}/g, (_, field: string) =>
		encodeURIComponent(String(args[field])),
	);
	const { key, businessNumber } = JSON.parse(saved) as {
		key: string;
		businessNumber: string;
	};
	const base = 'https://api.birdeye.com/resources';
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
	if ('fromRead' in route)
		args = { ...args, body: fitRead(args.body, route.fromRead) };
	const fields =
		'preset' in route
			? { ...(args.body as object), ...route.preset }
			: args.body;
	let body = fields === undefined ? undefined : JSON.stringify(fields);
	// Birdeye documents the review ID of a ticket as a number. It is too long for a JavaScript one.
	if (id === 'tickets.create')
		body = body?.replace(/"externalId":"(\d+)"/, '"externalId":$1');
	// The reply is unknown until the schema of this operation has read it.
	const run = async (): Promise<unknown> => {
		let accepted = false;
		const authorization = key;
		const headers = new Headers({
			Accept: 'application/json',
			'x-api-key': authorization,
		});
		if ('scope' in route)
			headers.set(
				'x-business-number',
				String(args.businessNumber ?? businessNumber),
			);
		if ('zone' in route && args.timeZone)
			headers.set('time-zone-id', String(args.timeZone));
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
					'Birdeye ' +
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
			hideSubscriptionSecrets(id, data);
			return data;
		} catch (e) {
			if (e instanceof ApiError) throw e;
			if (accepted)
				throw new Error(
					'Birdeye accepted ' +
						id +
						", but its reply couldn't be read." +
						warning,
				);
			throw new Error(
				'Birdeye ' +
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
		return JSON.parse(keepDigits(text));
	} catch {
		return undefined;
	}
}
// Birdeye sends a code and a sentence, sometimes with HTTP 200. A few codes come with a status that means something else.
const meaning: Record<string, number> = {
	1161: 401,
	1167: 401,
	1033: 403,
	1011: 404,
};
// The vendor's JSON before a schema has read it, so its type is not known yet.
function errorInfo(data: unknown) {
	const v =
		data && typeof data === 'object' && !Array.isArray(data)
			? (data as {
					status?: number | string;
					code?: number | string;
					message?: string;
					success?: boolean;
					data?: { errorAttributes?: { type?: string }[] } | null;
				})
			: undefined;
	const refused =
		v?.success === false ||
		(typeof v?.message === 'string' &&
			v.code != null &&
			!(Number(v.code) < 400));
	return {
		failed: refused,
		code: refused ? v?.code : undefined,
		field: v?.data?.errorAttributes?.[0]?.type,
		status: refused ? meaning[String(v?.code)] : undefined,
	};
}
export const HIDDEN = '***';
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
// Event addresses and headers often hold a token, which nobody needs to read back.
function hideSubscriptionSecrets(id: string, data: unknown) {
	if (id !== 'subscriptions.list' || !Array.isArray(data)) return;
	for (const hook of data as {
		webhookUrl?: string | null;
		customHeaders?: Record<string, string> | null;
	}[]) {
		if (typeof hook?.webhookUrl === 'string')
			hook.webhookUrl = maskAddress(hook.webhookUrl);
		if (hook?.customHeaders && typeof hook.customHeaders === 'object')
			for (const name of Object.keys(hook.customHeaders))
				hook.customHeaders[name] = HIDDEN;
	}
}
// Review IDs have 19 digits. As JavaScript numbers they would change, so they become text before parsing.
function keepDigits(text: string) {
	return text.replace(
		/"(?:[^"\\]|\\.)*"|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?/g,
		(part) =>
			!/^-?\d{16,}$/.test(part) || Number.isSafeInteger(Number(part))
				? part
				: '"' + part + '"',
	);
}

// How a record from a read has to change before it is sent back. 1 leaves a field out, =name saves it under the name
// the change uses, a type turns text such as "7" into it, and * is for any name. A list applies to each entry.
type Rules = { readonly [name: string]: 1 | string | Rules };
// Any JSON can sit in a record, so the values stay unknown until a rule names their type.
function fitRead(value: unknown, rules: Rules): unknown {
	if (Array.isArray(value)) return value.map((entry) => fitRead(entry, rules));
	if (!value || typeof value !== 'object') return value;
	return Object.fromEntries(
		Object.entries(value).flatMap(([name, part]): [string, unknown][] => {
			const rule = rules[name] ?? rules['*'];
			if (rule === undefined) return [[name, part]];
			if (rule === 1) return [];
			if (typeof rule === 'object') return [[name, fitRead(part, rule)]];
			if (rule.startsWith('='))
				return rule.slice(1) in value ? [] : [[rule.slice(1), part]];
			return [
				[
					name,
					rule === 'number' && typeof part === 'string'
						? Number(part)
						: rule === 'boolean' && typeof part === 'string'
							? part === 'true'
							: rule === 'string' && typeof part === 'number'
								? String(part)
								: part,
				],
			];
		}),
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
