import { ApiError } from 'corsair/http';
import { routes } from './endpoints/routes';

const hints: Record<string, string> = {
	read_only_key:
		'This key can only read. Make an unrestricted or custom key in Vitally.',
	missing_scope: 'Make a custom key with that scope in Vitally.',
	several_matches: 'Use meetings.find to see the matches, then send meetingId.',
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
	const { key, workspaceDomain } = JSON.parse(saved) as {
		key: string;
		workspaceDomain: string;
	};
	const base = baseOf(workspaceDomain);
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
	if ('fromRead' in route)
		args = { ...args, body: fitRead(args.body, route.fromRead) };
	const body = args.body === undefined ? undefined : JSON.stringify(args.body);
	// The reply is unknown until the schema of this operation has read it.
	const run = async (): Promise<unknown> => {
		let accepted = false;
		const authorization = 'Basic ' + Buffer.from(key + ':').toString('base64');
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
					'Vitally ' +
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

			return data;
		} catch (e) {
			if (e instanceof ApiError) throw e;
			if (accepted)
				throw new Error(
					'Vitally accepted ' +
						id +
						", but its reply couldn't be read." +
						warning,
				);
			throw new Error(
				'Vitally ' +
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
// Vitally sends {error,reqId}. The sentence can quote the caller, so only what it is about is kept.
function errorInfo(data: unknown) {
	const v =
		data && typeof data === 'object' && !Array.isArray(data)
			? (data as { error?: unknown; matches?: unknown; id?: unknown })
			: {};
	const said = typeof v.error === 'string' ? v.error : '';
	const scope = /\b[a-z][a-z_]*\.(?:read|write)\b/.exec(said)?.[0];
	return {
		failed: said !== '' && v.id === undefined,
		code: /read-only/i.test(said)
			? 'read_only_key'
			: scope
				? 'missing_scope'
				: Array.isArray(v.matches)
					? 'several_matches'
					: undefined,
		field: scope,
		status: 400,
	};
}
// acme.vitally.io signs in to a workspace in the US. The EU data center has one address for all.
function baseOf(domain: string) {
	const host = domain
		.trim()
		.toLowerCase()
		.replace(/^https?:\/\//, '')
		.replace(/\/.*$/, '');
	if (/^([a-z0-9-]+\.)*vitally-eu\.io$/.test(host))
		return 'https://rest.vitally-eu.io/resources';
	const name = /^([a-z0-9][a-z0-9-]*)(?:(?:\.rest)?\.vitally\.io)?$/.exec(
		host,
	)?.[1];
	if (!name)
		throw new Error(
			'The Vitally workspace address should look like acme.vitally.io.',
		);
	return 'https://' + name + '.rest.vitally.io/resources';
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
	const header =
		response.headers.get('Retry-After') ??
		response.headers.get('RateLimit-Reset');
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
