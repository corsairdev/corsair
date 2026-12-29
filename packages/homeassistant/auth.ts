import type { AccountKeyManagerFor } from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import { z } from 'zod';

export function instance(value?: string | null, canonical = false) {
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
		// Explicit API URLs disambiguate proxy paths that look like UI panels.
		// Packed credentials and refreshes already carry a normalized root.
		if (canonical) return url.origin + url.pathname.replace(/\/+$/, '');
		if (/\/api\/?$/.test(url.pathname))
			return (
				url.origin + url.pathname.replace(/\/api\/?$/, '').replace(/\/+$/, '')
			);
		const path = url.pathname
			.replace(
				/\/(?:home|energy|history|map|light|climate|security|logbook|todo|calendar|lovelace|dashboard-[\w-]+|profile|config|developer-tools|auth\/authorize)(?:\/.*)?$/,
				'',
			)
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
		return { base: instance(value.base, true), access: value.access };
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
		const res = await fetch(instance(base, true) + '/auth/token', {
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
		void res.body?.cancel().catch(() => {});
		if (res.status === 429 || res.status >= 500)
			throw new Error('Token service unavailable');
	} catch {
		throw new Error(
			'Home Assistant token exchange failed. Check the instance or retry later.',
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
	return exchange(instance(baseUrl), {
		grant_type: 'authorization_code',
		client_id: clientId,
		code,
		code_verifier: verifier,
	});
}

// Public clients exchange without a secret. Reuse core's account lease and
// compare-and-save to avoid rotating a reconnected account's credentials.
type Keys = Pick<
	AccountKeyManagerFor<'oauth_2'>,
	| 'get_access_token'
	| 'get_refresh_token'
	| 'get_expires_at'
	| 'getManagedAccountId'
	| 'claimOAuthRefresh'
	| 'saveManagedTokens'
	| 'failOAuthRefresh'
> & { get_base_url: () => Promise<string | null> };
export async function localGrant(
	keys: Keys,
	base: string,
	client: string,
	ctx: object,
	defaultBase?: string,
) {
	const [accountId, accessToken, refreshToken, expiresAt, host] =
		await Promise.all([
			keys.getManagedAccountId?.(),
			keys.get_access_token(),
			keys.get_refresh_token(),
			keys.get_expires_at(),
			keys.get_base_url(),
		]);
	const checkHost = (value: string | null) => {
		if (instance(value ?? defaultBase) !== base)
			throw new AuthMissingError('homeassistant', 'base_url');
	};
	checkHost(host);

	async function renew(access: string | null, refresh: string | null) {
		if (!refresh || !keys.claimOAuthRefresh || !keys.saveManagedTokens)
			throw new AuthMissingError('homeassistant', 'oauth_2');
		const claim = await keys.claimOAuthRefresh({
			accountId,
			accessToken: access,
			refreshToken: refresh,
		});
		if ('successor' in claim) {
			checkHost(await keys.get_base_url());
			return claim.successor;
		}
		const expected = { ...claim, accessToken: access, refreshToken: refresh };
		try {
			const next = await exchange(base, {
				grant_type: 'refresh_token',
				refresh_token: refresh,
				client_id: client,
			});
			// base_url is separate from the grant compared by the SDK.
			checkHost(await keys.get_base_url());
			await keys.saveManagedTokens(
				next,
				String(Math.floor(Date.now() / 1000) + next.expires_in),
				expected,
			);
			return {
				accessToken: next.access_token,
				refreshToken: next.refresh_token ?? refresh,
			};
		} catch (error) {
			await keys
				.failOAuthRefresh?.(
					expected,
					error instanceof AuthMissingError ? 'failed' : 'unknown',
				)
				.catch(() => {});
			throw error;
		}
	}
	const current =
		accessToken && (!expiresAt || Number(expiresAt) > Date.now() / 1000 + 60)
			? { accessToken, refreshToken }
			: await renew(accessToken, refreshToken);
	Object.assign(ctx, {
		_refreshAuth: async () => {
			const renewed = await renew(current.accessToken, current.refreshToken);
			return pack(base, renewed.accessToken);
		},
	});
	return current.accessToken;
}
