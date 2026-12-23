import { z } from 'zod';
export const tokenUrl = 'https://api.dnsimple.com/v2/oauth/access_token';

// DNSimple requires the original state again at exchange, beyond the standard callback check.
// The caller must retrieve expectedState and the PKCE verifier from its pending sign-in session.
export async function exchangeDNSimpleCode(input: {
	clientId: string;
	clientSecret: string;
	code: string;
	redirectUri: string;
	expectedState: string;
	state: string;
	codeVerifier: string;
}) {
	if (
		!input.expectedState ||
		input.state !== input.expectedState ||
		!input.codeVerifier
	)
		throw new Error('Invalid DNSimple authorization session');
	let response: Response;
	try {
		response = await fetch(tokenUrl, {
			method: 'POST',
			redirect: 'manual',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
			},
			body: JSON.stringify({
				client_id: input.clientId,
				client_secret: input.clientSecret,
				code: input.code,
				grant_type: 'authorization_code',
				redirect_uri: input.redirectUri,
				state: input.state,
				code_verifier: input.codeVerifier,
			}),
			signal: AbortSignal.timeout(30000),
		});
	} catch {
		throw new Error('DNSimple authorization request failed');
	}
	if (!response.ok)
		throw new Error('DNSimple authorization failed (' + response.status + ')');
	const grant = z
		.object({
			access_token: z.string().regex(/^[!-~]+$/),
			token_type: z.string(),
			account_id: z.union([z.number(), z.string()]).nullish(),
			scope: z.string().nullish(),
		})
		.safeParse(await response.json().catch(() => null));
	if (!grant.success)
		throw new Error('Invalid DNSimple authorization response');
	return grant.data;
}
