import type { OAuthConfig } from 'corsair/core';
import { z } from 'zod';
import { read } from './client';

export const tokenUrl = 'https://api.blooio.com/oauth/token';

export function authorization(): OAuthConfig {
	return {
		providerName: 'Blooio',
		authUrl: 'https://api.blooio.com/oauth/authorize',
		tokenUrl,
		tokenAuthMethod: 'body',
		requiresRegisteredRedirect: true,
		// Only request the resource groups exposed here. Blooio also offers
		// organization member, billing and API-key administration scopes.
		scopes: [
			'messages:read',
			'messages:write',
			'chats:read',
			'chats:write',
			'channels:read',
			'channels:write',
			'contacts:read',
			'contacts:write',
			'numbers:read',
			'numbers:manage',
			'calls:read',
			'calls:write',
			'webhooks:read',
			'webhooks:write',
			'groups:read',
			'groups:write',
			'tickets:read',
			'tickets:write',
			'events:read',
		],
	};
}
const nonempty = z.string().refine((value) => value.trim().length > 0);
const callback = z
	.object({
		clientId: nonempty,
		clientSecret: nonempty,
		redirectUri: z.url({ protocol: /^https?$/ }),
		code: nonempty,
		state: nonempty,
		expectedState: nonempty,
		codeVerifier: z
			.string()
			.regex(/^[A-Za-z0-9._~-]{43,128}$/)
			.optional(),
	})
	.refine((value) => value.state === value.expectedState);
const bearer = z.string().regex(/^[!-~]+$/);
const tokenResponse = z.object({
	access_token: bearer,
	refresh_token: bearer,
	token_type: z.string().regex(/^Bearer$/i),
	expires_in: z.int().positive(),
	scope: z.string().optional(),
});
/**
 * For a server handling its own OAuth callback. Load expectedState from
 * the initiating session and consume it once. Do not trust callback fields
 * for the app credentials, redirect URI or expectedState.
 * Blooio documents a JSON exchange. The generic SDK callback sends a form.
 */
export async function exchangeBlooioCode(input: z.input<typeof callback>) {
	const checked = callback.safeParse(input);
	if (!checked.success) throw new Error('Invalid Blooio OAuth callback');
	const { clientId, clientSecret, code, redirectUri, codeVerifier } =
		checked.data;
	try {
		const response = await fetch(tokenUrl, {
			method: 'POST',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
			},
			redirect: 'error',
			signal: AbortSignal.timeout(30000),
			body: JSON.stringify({
				grant_type: 'authorization_code',
				client_id: clientId,
				client_secret: clientSecret,
				redirect_uri: redirectUri,
				code,
				code_verifier: codeVerifier,
			}),
		});
		if (response.ok) {
			const result = tokenResponse.safeParse(await read(response, 64 * 1024));
			if (result.success) return result.data;
		} else await response.body?.cancel();
	} catch {
		// The provider or transport can echo the authorization code or app credentials.
	}
	throw new Error('Blooio OAuth exchange failed');
}
