import { createHash } from 'node:crypto';
import type { AccountKeyManagerFor } from 'corsair/core';
import { AuthMissingError, getOAuthAccessToken } from 'corsair/core';
import { z } from 'zod';

type Keys = AccountKeyManagerFor<'oauth_2'>;
type Context = {
	hub?: Parameters<typeof getOAuthAccessToken>[0]['hub'];
	keys: Keys;
	tenantId: string;
	_refreshAuth?: () => Promise<string>;
};
type Snapshot = {
	accessToken: string;
	refreshToken: string;
	accountId?: string;
};
const pending = new Map<string, Promise<Snapshot>>();
const token = z.string().regex(/^[!-~]+$/);
const grant = z.object({
	access_token: token,
	refresh_token: token.optional(),
	expires_in: z.coerce.number().positive(),
});

// Simple OAuth is hosted on the customer's site. A 307 must never replay a
// confidential client's form body to another host, including during refresh.
async function rotate(
	keys: Keys,
	site: string,
	accessToken: string | null,
	refreshToken: string,
	accountId?: string,
) {
	const { client_id, client_secret } = await keys.get_integration_credentials();
	if (!client_id || !client_secret)
		throw new AuthMissingError('drupal', 'oauth_2');
	const expected = {
		accessToken,
		refreshToken,
		accountId,
		lease: undefined as string | undefined,
	};
	if (keys.claimOAuthRefresh && keys.saveManagedTokens) {
		const claim = await keys.claimOAuthRefresh(expected);
		if ('successor' in claim) return claim.successor;
		expected.lease = claim.lease;
		expected.accountId = claim.accountId;
	} else if (
		(await keys.get_refresh_token()) !== refreshToken ||
		(await keys.get_access_token()) !== accessToken
	)
		throw new Error('Drupal credentials changed during renewal.');
	let settled = false;
	try {
		const result = await fetch(site + '/oauth/token', {
			method: 'POST',
			redirect: 'manual',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/x-www-form-urlencoded',
			},
			body: new URLSearchParams({
				client_id,
				client_secret,
				grant_type: 'refresh_token',
				refresh_token: refreshToken,
			}),
			signal: AbortSignal.timeout(30000),
		}).catch(() => {
			throw new Error('Drupal token renewal could not connect.');
		});
		if (!result.ok) {
			const refused =
				result.status === 400 || result.status === 401 || result.status === 403;
			// A throttle explicitly declined the exchange. A later request may safely retry it.
			settled = refused || result.status === 429;
			if (!refused)
				throw new Error(
					'Drupal token renewal returned HTTP ' + result.status + '.',
				);
			throw new AuthMissingError('drupal', 'oauth_2');
		}
		const parsed = grant.safeParse(await result.json().catch(() => null));
		if (!parsed.success) throw new Error('Invalid Drupal token response.');
		const next = parsed.data;
		const expiry = String(Math.floor(Date.now() / 1000) + next.expires_in);
		if (keys.saveManagedTokens)
			await keys.saveManagedTokens(next, expiry, expected);
		else {
			if ((await keys.get_refresh_token()) !== refreshToken)
				throw new Error('Drupal credentials changed during renewal.');
			if (next.refresh_token) await keys.set_refresh_token(next.refresh_token);
			await keys.set_access_token(next.access_token);
			await keys.set_expires_at(expiry);
		}
		return {
			accessToken: next.access_token,
			refreshToken: next.refresh_token ?? refreshToken,
			accountId: expected.accountId,
		};
	} catch (error) {
		if (expected.lease)
			await keys
				.failOAuthRefresh?.(expected, settled ? 'failed' : 'unknown')
				.catch(() => {});
		throw error;
	}
}
export async function oauth(ctx: Context, server: string) {
	const { keys } = ctx;
	const pack = (value: string) => {
		if (!token.safeParse(value).success)
			throw new AuthMissingError('drupal', 'access_token');
		return JSON.stringify({ server, authorization: 'Bearer ' + value });
	};
	if (ctx.hub && !(await keys.get_integration_credentials()).client_secret) {
		const holder = {
			keys,
			tenantId: ctx.tenantId,
			hub: ctx.hub,
			_refreshAuth: undefined as (() => Promise<string>) | undefined,
		};
		const value = await getOAuthAccessToken(holder, {
			plugin: 'drupal',
			tokenUrl: server + '/oauth/token',
			tokenAuthMethod: 'body',
		});
		if (holder._refreshAuth)
			ctx._refreshAuth = async () => pack(await holder._refreshAuth!());
		return pack(value);
	}
	const [access, refresh, expires, account] = await Promise.all([
		keys.get_access_token(),
		keys.get_refresh_token(),
		keys.get_expires_at(),
		keys.getManagedAccountId?.(),
	]);
	const renew = async () => {
		if (!refresh) throw new AuthMissingError('drupal', 'refresh_token');
		const hash = createHash('sha256')
			.update(JSON.stringify([ctx.tenantId, server, account, access, refresh]))
			.digest('hex');
		const flight =
			pending.get(hash) ??
			rotate(keys, server, access, refresh, account).finally(() =>
				pending.delete(hash),
			);
		pending.set(hash, flight);
		return flight;
	};
	if (access && (!expires || Number(expires) > Date.now() / 1000 + 10)) {
		if (refresh)
			ctx._refreshAuth = async () => pack((await renew()).accessToken);
		return pack(access);
	}
	const renewed = await renew();
	// Retry only against the grant used for this request. The core refresh
	// lease accepts a concurrent rotation only when its predecessor matches.
	ctx._refreshAuth = async () => {
		const next = await rotate(
			keys,
			server,
			renewed.accessToken,
			renewed.refreshToken,
			renewed.accountId,
		);
		return pack(next.accessToken);
	};
	return pack(renewed.accessToken);
}
