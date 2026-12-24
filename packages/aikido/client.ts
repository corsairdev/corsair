import { createHash } from 'node:crypto';
import { AuthMissingError } from 'corsair/core';
import { ApiError, toFileOutput } from 'corsair/http';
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
	const scope = Object.hasOwn(routes, id)
		? routes[id as Id].description.match(/Requires ([a-z_]+:[a-z_]+)/)?.[1]
		: undefined;
	const hint =
		response.status === 400
			? ' Check the input.'
			: response.status === 403
				? ' Access denied.' + (scope ? ' Requires ' + scope + '.' : '')
				: response.status === 404
					? ' Resource not found.'
					: response.status === 401 && id === 'token'
						? ' Check workspace region and credentials.'
						: '';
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
		'Aikido ' +
			id +
			' (' +
			response.status +
			')' +
			hint +
			(code ? ' ' + code : '') +
			(change && response.status >= 500 ? caution : ''),
		{ retryAfter: Number.isFinite(delay) ? Math.max(0, delay) : undefined },
	);
}
async function exchange(key: string, region: Region): Promise<Grant> {
	const credentials = account.parse(JSON.parse(key));
	const response = await fetch(hosts[region] + '/api/oauth/token', {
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
		throw new Error('Aikido token request could not connect');
	});
	if (!response.ok) {
		const reason = await code(response);
		if (
			response.status === 400 &&
			(reason === 'invalid_request' || reason === 'invalid_client')
		)
			throw failure(
				'POST',
				'token',
				new Response(null, { status: 401 }),
				reason,
			);
		throw failure('POST', 'token', response, reason);
	}
	const answer = z
		.object({ access_token: ascii, expires_in: z.coerce.number().positive() })
		.safeParse(await response.json().catch(() => null));
	if (!answer.success) throw new Error('Invalid Aikido token response');
	return {
		value: answer.data.access_token,
		until: Date.now() + Math.max(0, answer.data.expires_in - 20) * 1000,
	};
}
async function token(key: string, region: Region, stale?: string) {
	const hash = createHash('sha256').update(region).update(key).digest('hex');
	const previous = grants.get(hash);
	if (previous) {
		const grant = await previous;
		if (grant.value !== stale && grant.until > Date.now()) return grant.value;
		if (grants.get(hash) !== previous) return token(key, region);
		grants.delete(hash);
	}
	const pending = exchange(key, region);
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
				throw new RangeError('Aikido response exceeds 100 MiB');
			}
			chunks.push(chunk.value);
		}
	} finally {
		reader.releaseLock();
	}
	return Buffer.concat(chunks);
}
const hosts = {
	eu: 'https://app.aikido.dev',
	us: 'https://app.us.aikido.dev',
	au: 'https://app.au.aikido.dev',
	me: 'https://app.me.aikido.dev',
} as const;
type Region = keyof typeof hosts;
export type RegionContext = {
	tenantId?: string;
	hasExplicitAccount?: boolean;
	options?: { region?: Region };
	keys?: { get_region?: () => Promise<string | null | undefined> };
};
export async function accountRegion(ctx: RegionContext): Promise<Region> {
	let saved: string | null | undefined;
	try {
		saved = await ctx.keys?.get_region?.();
	} catch (e) {
		if (!(e instanceof Error && /no dek found/i.test(e.message))) throw e;
	}
	const region =
		saved ||
		(!ctx.hasExplicitAccount && (!ctx.tenantId || ctx.tenantId === 'default')
			? ctx.options?.region
			: undefined) ||
		'eu';
	if (!Object.hasOwn(hosts, region)) throw new Error('Invalid Aikido region.');
	return region as Region;
}
async function code(response: Response) {
	const raw = await read(response)
		.then((b) => JSON.parse(b.toString()))
		.catch(() => null);
	return vendorCode(raw);
}
// Error envelopes are independent of each operation's success schema.
function vendorCode(raw: unknown) {
	const parsed = z
		.looseObject({
			error_code: z.json().optional(),
			code: z.json().optional(),
			error: z.json().optional(),
		})
		.safeParse(raw);
	if (!parsed.success) return;
	const { error_code, code, error } = parsed.data;
	const result = z
		.string()
		.regex(/^[a-zA-Z0-9_.:-]{1,72}$/)
		.safeParse(
			error_code ??
				code ??
				(error && typeof error === 'object'
					? Reflect.get(error, 'code')
					: error),
		);
	return result.success ? result.data : undefined;
}
// Different API operations return objects or arrays of records.
function clean(id: Id, data: unknown, internal: boolean) {
	for (const row of Array.isArray(data) ? data : [data]) {
		if (!row || typeof row !== 'object') continue;
		if (
			id === 'issues.get' ||
			id === 'issues.getMany' ||
			id === 'issues.export'
		) {
			const meta = row.issue_type_metadata;
			if (meta && typeof meta === 'object' && 'leaked_secret' in meta) {
				// Only the location belongs in the issue report.
				const location = z
					.object({ commit: z.string().nullish(), line: z.number().nullish() })
					.safeParse(meta.leaked_secret);
				if (location.success) meta.leaked_secret = location.data;
				else Reflect.deleteProperty(meta, 'leaked_secret');
			}
		}
		if (
			id === 'subscriptions.list' &&
			!internal &&
			typeof row.target_url === 'string'
		) {
			try {
				row.target_url = new URL(row.target_url).origin;
			} catch {
				Reflect.deleteProperty(row, 'target_url');
			}
		}
		if (id === 'repositories.addPrivateRegistry')
			Reflect.deleteProperty(row, 'token');
		if (id === 'repositories.setEnvironmentVariables')
			Reflect.deleteProperty(row, 'env_vars');
		if (id === 'containers.updateContainerBuildArgs')
			Reflect.deleteProperty(row, 'build_args');
	}
}
// The operation validates inputs and decodes the route-specific response schema.
export async function send(
	key: string,
	id: Id,
	args: Record<string, unknown>,
	refreshAuth?: () => Promise<string>,
	region: Region = 'eu',
	internal = false,
): Promise<unknown> {
	const { path, method, riskLevel, file } = routes[id];
	const change = riskLevel !== 'read';
	const fields = new Set<string>();
	const route = path.replace(/\{(\w+)\}/g, (_, name: string) => {
		fields.add(name);
		return encodeURIComponent(String(args[name]));
	});
	const q = new URLSearchParams();
	for (const [n, v] of Object.entries(args))
		if (!fields.has(n) && n !== 'body' && v != null)
			q.set(n, Array.isArray(v) ? v.join(',') : String(v));
	const uri =
		hosts[region] + '/api/public/v1' + route + (q.size ? '?' + q : '');
	const format =
		id === 'containers.generateContainerSBOM' &&
		args.body &&
		typeof args.body === 'object'
			? Reflect.get(args.body, 'format')
			: args.format;
	const csv =
		file === 'csv' && (format === 'csv' || (!format && id !== 'issues.export'));
	const mime = csv
		? 'text/csv'
		: file === 'pdf'
			? 'application/pdf'
			: 'application/json';
	const body = JSON.stringify(args.body);
	if (body && Buffer.byteLength(body) > limit)
		throw new Error('Aikido request exceeds 100 MiB.');
	const request = (access: string) => {
		if (!ascii.safeParse(access).success)
			throw new AuthMissingError('aikido', 'access_token');
		const headers = new Headers({
			Authorization: 'Bearer ' + access,
			Accept: mime,
		});
		if (method !== 'GET') headers.set('Content-Type', 'application/json');
		return fetch(uri, {
			method,
			body,
			headers,
			redirect: 'manual',
			credentials: 'omit',
			signal: AbortSignal.timeout(90000),
		}).catch(() => {
			throw new Error('Aikido connection failed.' + (change ? caution : ''));
		});
	};
	const direct = key.startsWith('{');
	const access = direct ? await token(key, region) : key;
	let response = await request(access);
	if (response.status === 401 && (direct || refreshAuth)) {
		await response.body?.cancel().catch(() => undefined);
		const renewed = direct
			? await token(key, region, access)
			: await refreshAuth?.();
		if (renewed) response = await request(renewed);
	}
	if (!response.ok)
		throw failure(method, id, response, await code(response), change);
	const bytes = await read(response).catch(() => {
		throw new Error(
			'Incomplete or oversized Aikido response.' + (change ? caution : ''),
		);
	});
	if (!bytes.length) return change ? null : undefined;
	const type = response.headers.get('content-type')?.toLowerCase() ?? '';
	if (
		(csv || file === 'pdf') &&
		!type.includes('json') &&
		!type.includes('html')
	) {
		const ext = csv ? 'csv' : 'pdf';
		return toFileOutput(bytes, mime, {
			filename: id + '.' + ext,
			text: csv,
			maxBytes: limit,
		});
	}
	// Decode untrusted JSON before inspecting any data or receipt fields.
	let data: unknown;
	try {
		data = JSON.parse(bytes.toString());
	} catch {
		if (internal && id === 'subscriptions.delete')
			throw new Error('Unreadable Aikido webhook deletion receipt.' + caution);
		return undefined;
	}
	if (change && data && typeof data === 'object') {
		const success = Reflect.get(data, 'success');
		const reason = vendorCode(data);
		if (
			success === false ||
			success === 0 ||
			(Reflect.get(data, 'error') && reason)
		) {
			const uncertain =
				!reason ||
				/time.?out|unavailable|unknown|internal|deadline/i.test(reason);
			throw new Error(
				'Aikido ' +
					id +
					(reason ? ' ' + reason : '') +
					(uncertain ? '.' + caution : ' refused.'),
			);
		}
	}
	clean(id, data, internal);
	if (
		[
			'issues.listOpenGroups',
			'autofix.listAutofixHistory',
			'autofix.listAikidoImages',
			'quality.listCodeQualityFullRepoFindings',
			'requests.listUserRequests',
		].includes(id)
	) {
		const header = response.headers.get('X-Has-Next-Page');
		if (header === 'true')
			return { data, hasNextPage: true, nextPage: Number(args.page ?? 0) + 1 };
		return header === 'false' ? { data, hasNextPage: false } : { data };
	}
	return data;
}
