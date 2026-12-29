import { ApiError } from 'corsair/http';
import { z } from 'zod';

const hostName = /^rest(?:[0-9]+|-[a-z0-9-]+)?\.bullhornstaffing\.com$/;
const noCredentials = (url: URL) =>
	!url.username && !url.password && !url.hash && !url.search;
export const sessionSchema = z.strictObject({
	token: z.string().min(1),
	baseUrl: z.string().url(),
});
export type BullhornSession = z.infer<typeof sessionSchema>;

export function bullhornDataCenter(value: string | undefined) {
	if (value === undefined || value === '') return '';
	if (!/^[a-z0-9](?:[a-z0-9-]{0,34}[a-z0-9])?$/.test(value))
		throw new Error('Invalid Bullhorn data center');
	return /^\d+$/.test(value) ? value : '-' + value;
}

export function bullhornOauthOrigin(dataCenter?: string) {
	return (
		'https://auth' + bullhornDataCenter(dataCenter) + '.bullhornstaffing.com'
	);
}

const loginSchema = z.object({
	BhRestToken: z.string().min(1),
	restUrl: z.string().url(),
});
function validateRestBase(value: string) {
	const url = new URL(value);
	if (
		url.protocol !== 'https:' ||
		!hostName.test(url.hostname) ||
		url.port ||
		!noCredentials(url) ||
		!/^\/rest-services\/[A-Za-z0-9_-]+\/?$/.test(url.pathname)
	)
		throw new Error('Invalid Bullhorn session URL');
	return url.toString().replace(/\/$/, '');
}

/** Wraps the vendor's OAuth token in a REST session without returning its credentials to the caller. */
export async function exchangeBullhornSession(
	accessToken: string,
	dataCenter?: string,
): Promise<BullhornSession> {
	const login = new URL(
		'https://rest' +
			bullhornDataCenter(dataCenter) +
			'.bullhornstaffing.com/rest-services/login',
	);
	login.searchParams.set('version', '2.0');
	login.searchParams.set('ttl', '5');
	login.searchParams.set('access_token', accessToken);
	let target = login;
	for (let redirects = 0; redirects <= 1; redirects++) {
		const result = await fetch(target, {
			method: 'POST',
			headers: { Accept: 'application/json' },
			redirect: 'manual',
			signal: AbortSignal.timeout(20_000),
		}).catch(() => {
			throw new Error('Bullhorn REST login did not respond');
		});
		if (result.status === 307 && redirects === 0) {
			const location = result.headers.get('location');
			if (!location?.trim()) throw new Error('Invalid Bullhorn login redirect');
			const next = new URL(location, target);
			if (
				next.protocol !== 'https:' ||
				!hostName.test(next.hostname) ||
				next.port ||
				next.username ||
				next.password ||
				next.hash ||
				next.pathname !== '/rest-services/login'
			) {
				throw new Error('Invalid Bullhorn login redirect');
			}
			// Use the original, validated login parameters on the vendor's selected data center.
			next.search = login.search;
			target = next;
			continue;
		}
		if (!result.ok) {
			const body: unknown = await result.json().catch(() => undefined);
			const reason = z
				.object({ errorCode: z.number().optional() })
				.safeParse(body);
			const code = reason.success ? reason.data.errorCode : undefined;
			const message =
				'Bullhorn REST login failed (' +
				result.status +
				(code === undefined ? '' : ', vendor code ' + code) +
				')';
			throw new ApiError(
				{ method: 'POST', url: '/rest-services/login' },
				{
					url: target.origin + target.pathname,
					ok: false,
					status: result.status,
					statusText: 'Bullhorn REST login failed',
					body: undefined,
				},
				message,
			);
		}
		const parsed = loginSchema.safeParse(
			await result.json().catch(() => undefined),
		);
		if (!parsed.success)
			throw new Error('Invalid Bullhorn REST login response');
		return {
			token: parsed.data.BhRestToken,
			baseUrl: validateRestBase(parsed.data.restUrl),
		};
	}
	throw new Error('Bullhorn REST login redirected too many times');
}

export function makeBullhornSessionCache() {
	const pending = new Map<
		string,
		{
			accessToken: string;
			dataCenter?: string;
			expires: number;
			session: Promise<BullhornSession>;
		}
	>();
	const get = (tenantId: string, accessToken: string, dataCenter?: string) => {
		const cached = pending.get(tenantId);
		if (
			cached?.accessToken === accessToken &&
			cached.dataCenter === dataCenter &&
			cached.expires > Date.now()
		)
			return cached.session;
		if (pending.size >= 128 && !pending.has(tenantId)) {
			const oldest = pending.keys().next().value;
			if (oldest !== undefined) pending.delete(oldest);
		}
		const session = exchangeBullhornSession(accessToken, dataCenter).catch(
			(error: unknown) => {
				if (pending.get(tenantId)?.session === session)
					pending.delete(tenantId);
				throw error;
			},
		);
		pending.set(tenantId, {
			accessToken,
			dataCenter,
			expires: Date.now() + 240_000,
			session,
		});
		return session;
	};
	const invalidate = async (tenantId: string, token: string) => {
		const cached = pending.get(tenantId);
		if (!cached) return;
		const session = await cached.session.catch(() => undefined);
		if (session?.token === token && pending.get(tenantId) === cached)
			pending.delete(tenantId);
	};
	return { get, invalidate };
}
