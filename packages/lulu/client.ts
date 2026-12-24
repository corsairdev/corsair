import { createHash } from 'node:crypto';
import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { z } from 'zod';
import type { RouteId } from './endpoints/routes';
import { routes } from './endpoints/routes';

const hosts = {
	production: 'https://api.lulu.com',
	sandbox: 'https://api.sandbox.lulu.com',
} as const;
export type LuluEnvironment = keyof typeof hosts;

type Grant = { host: string; value: string; until: number };
const grants = new Map<string, Promise<Grant>>();
const caution = ' Check the outcome before retrying.';
const limit = 20 * 1024 * 1024;
const credentials = z.object({
	clientId: z.string(),
	key: z.string(),
	environment: z.enum(['production', 'sandbox']).optional(),
});
export type LuluCredentials = z.infer<typeof credentials>;

/** Reads the stored `environment`. Empty means Lulu decides which one the key belongs to. */
export function parseEnvironment(
	value: string | null | undefined,
): LuluEnvironment | undefined {
	const name = value?.trim().toLowerCase();
	if (!name) return;
	if (name === 'sandbox') return 'sandbox';
	if (name === 'production' || name === 'live') return 'production';
	throw new Error('Lulu environment must be production or sandbox');
}

function failure(id: string, method: string, response: Response, why = '') {
	const raw = response.headers.get('retry-after');
	const delay =
		raw === null
			? NaN
			: /^\d+$/.test(raw)
				? Number(raw) * 1000
				: Date.parse(raw) - Date.now();
	return new ApiError(
		// The request types of ApiError are narrower than the methods it carries.
		{ method: method as 'GET', url: id },
		{
			url: id,
			status: response.status,
			statusText: 'Request refused',
			ok: false,
			body: undefined,
		},
		'Lulu ' + id + ' (' + response.status + ')' + why,
		{ retryAfter: Number.isFinite(delay) ? Math.max(0, delay) : undefined },
	);
}

// Sentences Lulu writes itself, seen on its API. Any other one may repeat what
// the customer sent, so only the field name is passed on.
const sentences = new Set([
	'This field is required.',
	'You must provide 1+ line items.',
	'Pod Package does not exist',
	'Invalid pod package id',
	'The given shipping option is unknown',
	'Enter a valid URL.',
	'webhook with this url already exists.',
	'Enter a valid email address.',
	'Could not find pod-package with id %s',
	'Invalid page.',
]);

/**
 * Turns a refusal into field names. Lulu has three shapes: a list of
 * sentences, sentences under field names and line numbers, and for addresses
 * `detail.errors` with a code and a path.
 */
// The body is whatever Lulu sent, narrowed here.
export function reason(body: unknown): string {
	const found = new Set<string>();
	const add = (path: string[], note?: string) =>
		found.add([path.join('.'), note].filter(Boolean).join(': '));
	const walk = (value: unknown, path: string[]) => {
		if (found.size >= 10 || path.length > 8) return;
		if (typeof value === 'string') {
			const change = /^Invalid transition from ([A-Z_]+) to ([A-Z_]+)/.exec(
				value,
			);
			if (change)
				add(path, 'a job that is ' + change[1] + ' cannot become ' + change[2]);
			else if (sentences.has(value)) add(path, value);
			else if (path.length) add(path);
		} else if (Array.isArray(value)) {
			value.forEach((item, index) =>
				walk(
					item,
					item && typeof item === 'object' ? [...path, String(index)] : path,
				),
			);
		} else if (value && typeof value === 'object') {
			const errors = z
				.object({
					errors: z.array(z.object({ code: z.string(), path: z.string() })),
				})
				.safeParse(value);
			if (errors.success) {
				for (const error of errors.data.errors)
					if (/^[a-z_.0-9]+$/i.test(error.path) && /^[A-Z_]+$/.test(error.code))
						add([...path, error.path], error.code);
				return;
			}
			for (const [name, inner] of Object.entries(value))
				if (/^[a-z0-9_]{1,40}$/.test(name))
					walk(inner, name === 'detail' ? path : [...path, name]);
		}
	};
	walk(body, []);
	return found.size ? '. ' + [...found].join('; ') : '';
}

async function requestToken(host: string, account: LuluCredentials) {
	return fetch(host + '/auth/realms/glasstree/protocol/openid-connect/token', {
		method: 'POST',
		headers: {
			Authorization:
				'Basic ' +
				Buffer.from(account.clientId + ':' + account.key).toString('base64'),
			Accept: 'application/json',
			'Content-Type': 'application/x-www-form-urlencoded',
		},
		body: 'grant_type=client_credentials',
		redirect: 'manual',
		signal: AbortSignal.timeout(30_000),
	}).catch(() => {
		throw new Error('Lulu sign-in could not connect');
	});
}

async function exchange(account: LuluCredentials): Promise<Grant> {
	// Production and sandbox accounts are separate. Lulu answers 401 for a key it
	// does not know, and only then is the other one worth asking.
	const names: LuluEnvironment[] = account.environment
		? [account.environment]
		: ['production', 'sandbox'];
	let refused: Response | undefined;
	for (const name of names) {
		const response = await requestToken(hosts[name], account);
		if (response.status === 401) {
			await response.body?.cancel().catch(() => undefined);
			refused ??= response;
			continue;
		}
		if (!response.ok) throw failure('token', 'POST', response);
		const answer = z
			.object({
				access_token: z.string().regex(/^[!-~]+$/),
				expires_in: z.coerce.number().positive(),
			})
			.safeParse(await response.json().catch(() => null));
		if (!answer.success) throw new Error('Invalid Lulu sign-in response');
		return {
			host: hosts[name],
			value: answer.data.access_token,
			until: Date.now() + Math.max(0, answer.data.expires_in - 30) * 1000,
		};
	}
	throw failure(
		'token',
		'POST',
		refused!,
		'. Lulu does not know this client key and secret',
	);
}

async function grantFor(key: string, stale?: string): Promise<Grant> {
	const hash = createHash('sha256').update(key).digest('hex');
	const previous = grants.get(hash);
	if (previous) {
		const grant = await previous;
		if (grant.value !== stale && grant.until > Date.now()) return grant;
		if (grants.get(hash) !== previous) return grantFor(key);
		grants.delete(hash);
	}
	const parsed = credentials.safeParse(
		(() => {
			try {
				return JSON.parse(key);
			} catch {
				return null;
			}
		})(),
	);
	if (!parsed.success) throw new AuthMissingError('lulu', 'api_key');
	const pending = exchange(parsed.data);
	if (grants.size >= 500) grants.delete(grants.keys().next().value!);
	grants.set(hash, pending);
	try {
		return await pending;
	} catch (error) {
		if (grants.get(hash) === pending) grants.delete(hash);
		throw error;
	}
}

async function read(response: Response) {
	const reader = response.body?.getReader();
	if (!reader) return '';
	const chunks: Uint8Array[] = [];
	let size = 0;
	while (true) {
		const chunk = await reader.read();
		if (chunk.done) break;
		size += chunk.value.length;
		if (size > limit) {
			await reader.cancel();
			throw new RangeError();
		}
		chunks.push(chunk.value);
	}
	return Buffer.concat(chunks).toString('utf8');
}

/** Hides the password of a webhook URL such as https://user:password@host. */
// The record is a reply that its schema has not checked yet.
function hidePassword(record: unknown) {
	if (!record || typeof record !== 'object') return;
	const url = Reflect.get(record, 'url');
	if (typeof url !== 'string' || !URL.canParse(url)) return;
	const parsed = new URL(url);
	if (!parsed.password) return;
	parsed.password = '***';
	Reflect.set(record, 'url', parsed.href);
}

// Arguments were checked by the schema of the route. The reply is checked by the caller.
export async function send(
	key: string,
	id: RouteId,
	args: Record<string, unknown>,
): Promise<unknown> {
	const route = routes[id];
	const { method } = route;
	const change = route.riskLevel !== 'read';
	let path: string = route.path;
	const query = new URLSearchParams();
	const rest = { ...args };
	for (const [field, name] of Object.entries(route.params)) {
		const value = rest[field];
		delete rest[field];
		if (path.includes('{' + name + '}')) {
			if (!/^[\w-]+$/.test(String(value ?? '')))
				throw new Error('Invalid Lulu ' + field);
			path = path.replace('{' + name + '}', String(value));
		} else if (value != null) query.append(name, String(value));
	}
	if (
		id.startsWith('webhooks.') &&
		typeof rest.url === 'string' &&
		URL.canParse(rest.url) &&
		new URL(rest.url).password === '***'
	)
		throw new Error('Give the real password in the webhook url');
	const headers = new Headers({ Accept: 'application/json' });
	let body: string | undefined;
	if (method !== 'GET' && method !== 'DELETE') {
		headers.set('Content-Type', 'application/json');
		body = JSON.stringify('body' in route ? route.body : rest);
	}
	const request = async (grant: Grant) => {
		headers.set('Authorization', 'Bearer ' + grant.value);
		return fetch(grant.host + path + (query.size ? '?' + query : ''), {
			method,
			headers: new Headers(headers),
			body,
			redirect: 'manual',
			credentials: 'omit',
			signal: AbortSignal.timeout(60_000),
		}).catch(() => {
			throw new Error('Lulu connection failed.' + (change ? caution : ''));
		});
	};
	const grant = await grantFor(key);
	let response = await request(grant);
	// Lulu refused the token before acting, so the same request is safe to repeat once.
	if (response.status === 401) {
		await response.body?.cancel().catch(() => undefined);
		response = await request(await grantFor(key, grant.value));
	}
	if (!response.ok) {
		const why = await read(response)
			.then((raw) => reason(JSON.parse(raw)))
			.catch(() => '');
		throw failure(
			id,
			method,
			response,
			why + (change && response.status >= 500 ? '.' + caution : ''),
		);
	}
	const raw = await read(response).catch((error) => {
		throw new Error(
			(error instanceof RangeError
				? 'Lulu response is larger than 20 MiB. Ask for fewer rows.'
				: 'Incomplete Lulu response.') + (change ? caution : ''),
		);
	});
	if (!raw) return id === 'webhooks.delete' ? null : undefined;
	// Unchecked until the schema of the route runs.
	let data: unknown;
	try {
		data = JSON.parse(raw);
	} catch {
		return undefined;
	}
	if (id.startsWith('webhooks.') && data && typeof data === 'object') {
		hidePassword(data);
		const rows = Reflect.get(data, 'results');
		if (Array.isArray(rows))
			for (const row of rows)
				hidePassword(
					id === 'webhooks.listSubmissions' && row && typeof row === 'object'
						? Reflect.get(row, 'webhook')
						: row,
				);
	}
	return data;
}
