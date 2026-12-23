import { AuthMissingError } from 'corsair/core';
import { z } from 'zod';

export function instance(value?: string | null) {
	const raw = value?.trim();
	if (!raw || /[\\\r\n\t]/.test(raw))
		throw new AuthMissingError('homeassistant', 'base_url');
	try {
		const url = new URL(raw.includes('://') ? raw : 'https://' + raw);
		if (
			url.username ||
			url.password ||
			/^[^:]+:\/\/[^/?#]*@/.test(raw) ||
			!url.hostname ||
			(url.protocol !== 'https:' &&
				!(
					url.protocol === 'http:' &&
					['localhost', '127.0.0.1', '[::1]'].includes(url.hostname)
				))
		)
			throw new Error();
		const path = url.pathname
			.replace(
				/\/(?:lovelace|dashboard-[\w-]+|profile|config|developer-tools|auth\/authorize)(?:\/.*)?$/,
				'',
			)
			.replace(/\/api\/?$/, '')
			.replace(/\/+$/, '');
		return url.origin + path;
	} catch {
		throw new Error(
			'Invalid Home Assistant base_url. Use HTTPS or HTTP on loopback without embedded credentials.',
		);
	}
}
const token = z.string().regex(/^[!-~]+$/);
export function pack(base: string, access?: string | null) {
	if (!token.safeParse(access).success)
		throw new AuthMissingError('homeassistant', 'access_token');
	return JSON.stringify({ base, access });
}
export function unpack(key: string) {
	try {
		const value = z
			.object({ base: z.string(), access: token })
			.parse(JSON.parse(key));
		return { base: instance(value.base), access: value.access };
	} catch {
		throw new AuthMissingError('homeassistant', 'api_key');
	}
}
const grant = z.object({
	access_token: token,
	refresh_token: token.optional(),
	expires_in: z.number().positive(),
});
async function exchange(base: string, params: Record<string, string>) {
	try {
		const res = await fetch(instance(base) + '/auth/token', {
			method: 'POST',
			redirect: 'error',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/x-www-form-urlencoded',
			},
			body: new URLSearchParams(params),
			signal: AbortSignal.timeout(30000),
		});
		if (res.ok) return grant.parse(await res.json());
	} catch {
		throw new Error(
			'Home Assistant token exchange failed. Check the instance and sign in again.',
		);
	}
	throw new AuthMissingError('homeassistant', 'oauth_2');
}
/** Exchange the code after verifying state against the original sign-in request. */
export function exchangeHomeAssistantCode(
	baseUrl: string,
	clientId: string,
	code: string,
	verifier: string,
) {
	return exchange(baseUrl, {
		grant_type: 'authorization_code',
		client_id: clientId,
		code,
		code_verifier: verifier,
	});
}
type Keys = {
	get_access_token(): Promise<string | null>;
	get_refresh_token(): Promise<string | null>;
	get_expires_at(): Promise<string | null>;
	set_access_token(value: string): Promise<void>;
	set_refresh_token(value: string): Promise<void>;
	set_expires_at(value: string): Promise<void>;
};
// Public clients have no secret. Core's local exchange would require one.
const flights = new Map<string, Promise<string>>();
export async function localGrant(
	keys: Keys,
	base: string,
	client: string,
	ctx: object,
) {
	const previous = await keys.get_access_token();
	const refresh = await keys.get_refresh_token();
	const expires = await keys.get_expires_at();
	async function renew() {
		if (!refresh) throw new AuthMissingError('homeassistant', 'refresh_token');
		const id = JSON.stringify([base, client, refresh]);
		let pending = flights.get(id);
		if (!pending) {
			pending = (async () => {
				const latest = await keys.get_access_token();
				if (latest && latest !== previous) return latest;
				if ((await keys.get_refresh_token()) !== refresh)
					throw new AuthMissingError('homeassistant', 'oauth_2');
				const next = await exchange(base, {
					grant_type: 'refresh_token',
					refresh_token: refresh,
					client_id: client,
				});
				if ((await keys.get_refresh_token()) !== refresh)
					throw new AuthMissingError('homeassistant', 'oauth_2');
				if (next.refresh_token)
					await keys.set_refresh_token(next.refresh_token);
				await keys.set_access_token(next.access_token);
				await keys.set_expires_at(
					String(Math.floor(Date.now() / 1000) + next.expires_in),
				);
				return next.access_token;
			})().finally(() => flights.delete(id));
			flights.set(id, pending);
		}
		return pending;
	}
	if (previous && (!expires || Number(expires) > Date.now() / 1000 + 60)) {
		Object.assign(ctx, { _refreshAuth: async () => pack(base, await renew()) });
		return previous;
	}
	return renew();
}
