import { createHash } from 'node:crypto';
import { ApiError } from 'corsair/http';
import { z } from 'zod';
import { routes } from './endpoints/routes';

function schoolRoot(value: string) {
	const invalid = new Error(
		'Use the full original school address, ending in .learnworlds.com or .mylearnworlds.com.',
	);
	if (/[\\@\x00-\x20]/.test(value.split(/[?#]/)[0] ?? '')) throw invalid;
	// LearnWorlds hosts schools on two domains. A bare name can only mean the first.
	const raw = /^[a-z0-9-]+$/i.test(value) ? value + '.learnworlds.com' : value;
	let u: URL;
	try {
		u = new URL(raw.includes('://') ? raw : 'https://' + raw);
	} catch {
		throw invalid;
	}
	if (
		u.protocol !== 'https:' ||
		u.username ||
		u.password ||
		u.port ||
		!/^([a-z0-9][a-z0-9-]*)\.(my)?learnworlds\.com$/.test(u.hostname)
	)
		throw invalid;
	return u.origin;
}
// Many refusals hold only a sentence, which can quote a learner's email or a field name.
// The usual ones get a fixed hint, and the sentence itself is never passed on.
const refusals: [RegExp, string][] = [
	[
		/applicable to (your )?school's plan|^Package not eligible/i,
		"The school's plan doesn't include this.",
	],
	[
		/unfinished bulk actions/i,
		'The school already has its limit of unfinished bulk actions, 2 by default. Try again when one has finished.',
	],
	[
		/first chunk could not be queued/i,
		"The job couldn't be queued and no row ran.",
	],
	[
		/^Unknown fields/i,
		"The school has no custom field with one of those names. Compare them with a learner's fields.",
	],
	[
		/^The expiration time is not valid/i,
		'An expiry date is in the past or not valid.',
	],
	[/^A call can have at most/i, 'Too many rows or tags in one call. Split it.'],
	[
		/^Please wait before sending another email/i,
		'This learner was emailed a moment ago. Wait before sending another.',
	],
	[/^User is suspended/i, 'The learner is suspended.'],
	[
		/^The enrollment has expired/i,
		'The enrollment has expired. Enroll the learner again.',
	],
	[/^Learner memory is turned off/i, 'Learner memory is off for this school.'],
	[/^Turn learner memory off/i, 'Turn learner memory off for them first.'],
];
// The reply is untrusted, so the sentence can be anything.
function hint(sentence: unknown) {
	if (typeof sentence !== 'string') return '';
	const found = refusals.find(([pattern]) => pattern.test(sentence));
	return found ? '. ' + found[1] : '';
}
type Token = { id: string; value: string; until: number };
const tokens = new Map<string, Token>();
const pending = new Map<string, Promise<Token>>();
const reply = z.object({
	success: z.literal(true),
	tokenData: z.object({
		access_token: z
			.string()
			.min(1)
			.regex(/^[!-~]+$/),
		expires_in: z.coerce.number().positive(),
	}),
});
async function getToken(base: string, clientId: string, key: string) {
	const id = createHash('sha256')
		.update(JSON.stringify([base, clientId, key]))
		.digest('hex');
	const previous = tokens.get(id);
	if (previous && previous.until > Date.now()) return previous;
	const waiting = pending.get(id);
	if (waiting) return waiting;
	async function exchange() {
		try {
			const res = await fetch(base + '/oauth2/access_token', {
				method: 'POST',
				redirect: 'error',
				signal: AbortSignal.timeout(30000),
				headers: {
					'Lw-Client': clientId,
					'Content-Type': 'application/x-www-form-urlencoded',
					Accept: 'application/json',
				},
				body: new URLSearchParams({
					data: JSON.stringify({
						client_id: clientId,
						client_secret: key,
						grant_type: 'client_credentials',
					}),
				}),
			});
			const data = parseJson(await read(res));
			const parsed = reply.safeParse(data);
			if (!res.ok || !parsed.success) {
				// This request holds nothing but the two credentials, so a 400 refuses them.
				const status = res.ok || res.status === 400 ? 401 : res.status;
				const code = String(errorInfo(data).code ?? '');
				const detail =
					/^[a-zA-Z0-9_.:-]{1,96}$/.test(code) &&
					code !== clientId &&
					code !== key
						? ' ' + code
						: '';
				throw new ApiError(
					{ method: 'POST', url: 'authentication' },
					{
						status,
						ok: false,
						statusText: 'Token exchange failed',
						url: 'authentication',
						body: undefined,
					},
					'LearnWorlds token exchange failed. Check the school and client credentials. ' +
						status +
						detail,
					{ retryAfter: retryAfter(res) },
				);
			}
			const { access_token, expires_in } = parsed.data.tokenData;
			const token = {
				id,
				value: access_token,
				until: Date.now() + expires_in * 900,
			};
			if (tokens.size >= 256) tokens.delete(tokens.keys().next().value!);
			tokens.set(id, token);
			return token;
		} catch (error) {
			if (error instanceof ApiError) throw error;
			throw new Error(
				'LearnWorlds token exchange failed. Check the school address.',
			);
		} finally {
			pending.delete(id);
		}
	}
	const promise = exchange();
	pending.set(id, promise);
	return promise;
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
	const target = route.path.replace(/\{([\w-]+)\}/g, (_, field: string) =>
		encodeURIComponent(String(args[field])),
	);
	const { school, clientId, key } = JSON.parse(saved) as {
		school: string;
		clientId: string;
		key: string;
	};
	const base = schoolRoot(school) + '/admin/api';
	const url = new URL(base + target);
	for (const k of route.query as readonly string[]) {
		const value = args[k];
		if (value == null) continue;
		if (k === 'customFields') {
			for (const [name, val] of Object.entries(value))
				url.searchParams.append(name, String(val));
			continue;
		}
		if (Array.isArray(value)) {
			for (const item of value) url.searchParams.append(k + '[]', String(item));
		} else url.searchParams.append(k, String(value));
	}
	const warning =
		route.riskLevel === 'read' ? '' : ' Check the outcome before retrying.';
	const body = args.body === undefined ? undefined : JSON.stringify(args.body);
	// The reply is unknown until the schema of this operation has read it.
	const run = async (renew: boolean = false): Promise<unknown> => {
		let accepted = false;
		const entry = await getToken(base, clientId, key);
		const authorization = 'Bearer ' + entry.value;
		const headers = new Headers({
			Accept: 'application/json',
			Authorization: authorization,
		});
		headers.set('Lw-Client', clientId);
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
			// A successful record can hold a code of its own, such as a coupon's.
			const denied =
				res.status === 401 ||
				((!res.ok || info.failed) && info.code === 'access_denied');
			if (!renew && denied) {
				if (tokens.get(entry.id) === entry) tokens.delete(entry.id);
				return run(true);
			}
			if (!res.ok || info.failed) {
				const code = String(info.code ?? '');
				// LearnWorlds answers 400 to an unknown client ID and to a refused token.
				const status =
					code === 'client_id' || denied
						? 401
						: res.ok
							? info.status
							: res.status;
				const suffix =
					/^[A-Za-z0-9_.:-]{1,96}$/.test(code) &&
					![
						key,
						authorization,
						authorization.split(' ').at(-1),
						clientId,
					].includes(code)
						? ' (' + code + ')'
						: '';
				const reason =
					(
						{
							400: 'invalid request',
							401: 'authentication failed',
							403: 'permission denied',
							404: 'resource not found',
							409: 'conflict',
							412: 'precondition failed',
							422: 'invalid fields',
							429: 'rate limit reached',
						} as Record<number, string>
					)[status] ??
					(status >= 500 ? 'service unavailable' : 'request refused');
				throw new ApiError(
					{ method, url: id },
					{ status, ok: false, statusText: reason, url: id, body: undefined },
					'LearnWorlds ' +
						id +
						' ' +
						reason +
						' ' +
						status +
						suffix +
						hint(info.sentence) +
						(status >= 500 || status === 408 ? warning : ''),
					{ retryAfter: retryAfter(res) },
				);
			}
			// Blank is fine where the vendor sends nothing back. Text that can't be read leaves the outcome open.
			if (!text.trim() && route.empty) return null;
			if (data === undefined) throw new Error();
			if ('noReply' in route) {
				// Any other JSON means it worked, because the vendor documents no reply here.
				if (info.sentence || info.code) {
					accepted = false;
					throw new Error();
				}
				return null;
			}

			return data;
		} catch (e) {
			if (e instanceof ApiError) throw e;
			if (accepted)
				throw new Error(
					'LearnWorlds accepted ' +
						id +
						", but its reply couldn't be read." +
						warning,
				);
			throw new Error(
				'LearnWorlds ' +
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
// Error bodies vary by HTTP status and may be absent.
function errorInfo(data: unknown) {
	const v =
		data && typeof data === 'object'
			? (data as {
					code?: string;
					statusCode?: number;
					success?: boolean;
					// Any type, because hint checks it.
					error?: unknown;
					errors?: { context?: string; code?: number }[];
				})
			: undefined;
	return {
		failed: v?.success === false,
		code:
			v?.errors?.[0]?.context ??
			v?.code ??
			v?.statusCode ??
			v?.errors?.[0]?.code,
		sentence: v?.error,
		status: v?.errors?.[0]?.code ?? v?.statusCode ?? 400,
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
