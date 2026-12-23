import { createHash } from 'node:crypto';
import { AuthMissingError } from 'corsair/core';
import {
	ApiError,
	FileInputSchema,
	resolveFileInput,
	toFileOutput,
} from 'corsair/http';
import { z } from 'zod';
import { routes } from './endpoints/routes';

type Id = keyof typeof routes;
type Grant = { value: string; until: number };
const grants = new Map<string, Promise<Grant>>();
const caution = ' Check the outcome before retrying.';
const ascii = z
	.string()
	.min(1)
	.regex(/^[!-~]+$/);
const account = z.object({ clientId: ascii, key: ascii });
function failure(
	method: (typeof routes)[Id]['method'],
	id: string,
	response: Response,
	code?: string,
	change = false,
) {
	const raw = response.headers.get('retry-after');
	const delay =
		raw === null
			? NaN
			: /^\d+$/.test(raw)
				? Number(raw) * 1000
				: Date.parse(raw) - Date.now();
	return new ApiError(
		{ method, url: id },
		{
			url: id,
			status: response.status,
			statusText: 'Request refused',
			ok: false,
			body: undefined,
		},
		'bol ' +
			id +
			' (' +
			response.status +
			')' +
			(code ? ' ' + code : '') +
			(change && response.status >= 500 ? caution : ''),
		{ retryAfter: Number.isFinite(delay) ? Math.max(0, delay) : undefined },
	);
}
async function exchange(key: string): Promise<Grant> {
	const credentials = account.parse(JSON.parse(key));
	const response = await fetch('https://login.bol.com/token', {
		method: 'POST',
		headers: {
			Authorization:
				'Basic ' +
				Buffer.from(credentials.clientId + ':' + credentials.key).toString(
					'base64',
				),
			Accept: 'application/json',
			'Content-Type': 'application/x-www-form-urlencoded',
		},
		body: 'grant_type=client_credentials',
		redirect: 'manual',
		signal: AbortSignal.timeout(30000),
	}).catch(() => {
		throw new Error('bol token request could not connect');
	});
	if (!response.ok) throw failure('POST', 'token', response);
	const answer = z
		.object({ access_token: ascii, expires_in: z.coerce.number().positive() })
		.safeParse(await response.json().catch(() => null));
	if (!answer.success) throw new Error('Invalid bol token response');
	return {
		value: answer.data.access_token,
		until: Date.now() + Math.max(0, answer.data.expires_in - 20) * 1000,
	};
}
async function token(key: string, stale?: string) {
	const hash = createHash('sha256').update(key).digest('hex');
	const previous = grants.get(hash);
	if (previous) {
		const grant = await previous;
		if (grant.value !== stale && grant.until > Date.now()) return grant.value;
		if (grants.get(hash) !== previous) return token(key);
		grants.delete(hash);
	}
	const pending = exchange(key);
	if (grants.size >= 500) grants.delete(grants.keys().next().value!);
	grants.set(hash, pending);
	try {
		return (await pending).value;
	} catch (e) {
		if (grants.get(hash) === pending) grants.delete(hash);
		throw e;
	}
}
const limit = 100 * 1024 * 1024;
async function read(response: Response) {
	const reader = response.body?.getReader();
	if (!reader) return Buffer.alloc(0);
	let size = 0;
	const chunks: Uint8Array[] = [];
	try {
		while (true) {
			const chunk = await reader.read();
			if (chunk.done) break;
			size += chunk.value.length;
			if (size > limit) {
				await reader.cancel();
				throw new RangeError('bol response exceeds 100 MiB');
			}
			chunks.push(chunk.value);
		}
	} finally {
		reader.releaseLock();
	}
	return Buffer.concat(chunks);
}
// Replies are untrusted until the operation's schema runs. Only subscription records have a removal credential.
function clean(record: unknown, create = false) {
	if (!record || typeof record !== 'object') return;
	if (!create) Reflect.deleteProperty(record, 'removalToken');
	const destination = Reflect.get(record, 'eventDestination');
	if (typeof destination === 'string' && URL.canParse(destination)) {
		const url = new URL(destination);
		if (url.password) {
			url.password = '***';
			Reflect.set(record, 'eventDestination', url.href);
		}
	}
}
export async function send(
	key: string,
	id: Id,
	args: Record<string, unknown>,
	refreshAuth?: () => Promise<string>,
): Promise<unknown> {
	const { method, path, params, content, accept, riskLevel, status } =
		routes[id];
	const change = riskLevel !== 'read';
	const headers = new Headers({ Accept: accept });
	let target: string = path;
	const query = new URLSearchParams();
	for (const [field, name] of Object.entries(params)) {
		const value = args[field];
		if (value == null) continue;
		if (target.includes('{' + name + '}')) {
			if (
				!String(value) ||
				/^(?:\.|\.\.)$|[\\/\x00-\x1f\x7f]/.test(String(value))
			)
				throw new Error('Invalid bol ' + field);
			target = target.replace(
				'{' + name + '}',
				encodeURIComponent(String(value)),
			);
		} else if (name === 'Accept-Language') headers.set(name, String(value));
		else
			for (const item of Array.isArray(value) ? value : [value])
				if (item != null) query.append(name, String(item));
	}
	const url = 'https://api.bol.com' + target + (query.size ? '?' + query : '');
	let body: string | FormData | undefined;
	if (content === 'multipart/form-data') {
		const { invoice } = z.object({ invoice: FileInputSchema }).parse(args.body);
		const file = await resolveFileInput(invoice, {
			fallbackName: 'invoice.pdf',
			maxBytes: 20 * 1024 * 1024,
		});
		if (!file.bytes.length) throw new Error('Empty invoice file');
		body = new FormData();
		body.append(
			'invoice',
			new Blob([file.file], { type: 'application/pdf' }),
			file.filename,
		);
	} else if (content) {
		if (id === 'subscriptions.update' || id === 'subscriptions.create') {
			const destination = z
				.object({ eventDestination: z.string().optional() })
				.parse(args.body).eventDestination;
			if (
				destination &&
				URL.canParse(destination) &&
				new URL(destination).password === '***'
			)
				throw new Error('Supply the real eventDestination password');
		}
		headers.set('Content-Type', content);
		body = JSON.stringify(args.body);
	}
	const direct = key.startsWith('{');
	const request = async (access?: string) => {
		if (access !== undefined) {
			if (!ascii.safeParse(access).success)
				throw new AuthMissingError('bolcom', 'access_token');
			headers.set('Authorization', 'Bearer ' + access);
		}
		return fetch(url, {
			headers: new Headers(headers),
			method,
			body,
			signal: AbortSignal.timeout(120000),
			redirect: 'manual',
			credentials: 'omit',
		}).catch(() => {
			throw new Error('bol connection failed.' + (change ? caution : ''));
		});
	};
	const access =
		id === 'subscriptions.cleanup'
			? undefined
			: direct
				? await token(key)
				: key;
	let response = await request(access);
	// Retry only the request explicitly rejected before authorization. Do not replay
	// the enclosing operation or retry an ambiguous write.
	if (response.status === 401 && access && (direct || refreshAuth)) {
		await response.body?.cancel().catch(() => undefined);
		const renewed = direct ? await token(key, access) : await refreshAuth?.();
		if (renewed) response = await request(renewed);
	}
	if (!response.ok) {
		const err = await read(response)
			.then((bytes) => JSON.parse(bytes.toString()))
			.catch(() => null);
		const code = z
			.string()
			.regex(/^[\w.:-]{1,96}$/)
			.safeParse(err?.errorCode ?? err?.code);
		throw failure(
			method,
			id,
			response,
			code.success && code.data !== access ? code.data : undefined,
			change,
		);
	}
	if (status === 204 && response.status === 204) return null;
	const bytes = await read(response).catch((error) => {
		throw new Error(
			(error instanceof RangeError
				? 'bol response exceeds 100 MiB.'
				: 'Incomplete bol response.') + (change ? caution : ''),
		);
	});
	if (!bytes.length) return status === 204 ? null : undefined;
	if (!accept.endsWith('+json')) {
		const [mime, ext] = accept.endsWith('+pdf')
			? ['application/pdf', 'pdf']
			: accept.endsWith('+octet-stream')
				? ['text/csv', 'csv']
				: [
						'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
						'xlsx',
					];
		return toFileOutput(bytes, mime!, {
			filename: id + '.' + ext,
			maxBytes: limit,
			text: false,
		});
	}
	try {
		const data = JSON.parse(bytes.toString('utf8'));
		if (id === 'subscriptions.get' || id === 'subscriptions.create')
			clean(data, id === 'subscriptions.create');
		if (id === 'subscriptions.list' && Array.isArray(data?.subscriptions))
			for (const row of data.subscriptions) clean(row);
		return data;
	} catch {
		return undefined;
	}
}
