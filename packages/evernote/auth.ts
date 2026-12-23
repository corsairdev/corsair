import type { AccountKeyManagerFor } from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import { z } from 'zod';

const token = z.string().regex(/^[!-~]+$/);
const grant = z.object({
	access_token: token,
	refresh_token: token.optional(),
	expires_in: z.number().positive(),
});
async function exchange(params: Record<string, string>) {
	try {
		const res = await fetch('https://accounts.evernote.com/auth/token', {
			method: 'POST',
			redirect: 'error',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/x-www-form-urlencoded',
			},
			body: new URLSearchParams({
				...params,
				resource: 'https://mcp.evernote.com',
			}),
			signal: AbortSignal.timeout(30000),
		});
		if (res.ok) return grant.parse(await res.json());
		void res.body?.cancel().catch(() => {});
		if (res.status === 429 || res.status >= 500)
			throw new Error('Token service unavailable');
	} catch {
		throw new Error(
			'Evernote token exchange failed. Check the client or retry later.',
		);
	}
	throw new AuthMissingError('evernote', 'oauth_2');
}
/** Exchange the code after verifying state against the original sign-in request. */
export function exchangeEvernoteCode(
	redirectUri: string,
	clientId: string,
	code: string,
	verifier: string,
) {
	return exchange({
		redirect_uri: redirectUri,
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
>;
export async function localGrant(keys: Keys, client: string, ctx: object) {
	const [accountId, accessToken, refreshToken, expiresAt] = await Promise.all([
		keys.getManagedAccountId?.(),
		keys.get_access_token(),
		keys.get_refresh_token(),
		keys.get_expires_at(),
	]);
	async function renew(access: string | null, refresh: string | null) {
		if (!refresh || !keys.claimOAuthRefresh || !keys.saveManagedTokens)
			throw new AuthMissingError('evernote', 'oauth_2');
		const claim = await keys.claimOAuthRefresh({
			accountId,
			accessToken: access,
			refreshToken: refresh,
		});
		if ('successor' in claim) return claim.successor;
		const expected = { ...claim, accessToken: access, refreshToken: refresh };
		try {
			const next = await exchange({
				grant_type: 'refresh_token',
				refresh_token: refresh,
				client_id: client,
			});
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
			return renewed.accessToken;
		},
	});
	return current.accessToken;
}
