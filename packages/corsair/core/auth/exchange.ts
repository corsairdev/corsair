import * as https from 'node:https';
import * as querystring from 'node:querystring';
import type { OAuthConfig } from '../plugins';

const TOKEN_NUMERIC_FIELDS = ['expires_in', 'refresh_token_expires_in'];

// Some providers return numeric fields as strings (in JSON too). Callers do
// arithmetic on expires_in — a string would silently concatenate into a
// far-future expires_at and the token would never refresh.
function coerceNumericTokenFields(parsed: TokenResponse): TokenResponse {
	const out: TokenResponse = { ...parsed };
	for (const key of TOKEN_NUMERIC_FIELDS) {
		const value = (parsed as Record<string, unknown>)[key];
		if (typeof value === 'string') {
			const num = Number(value);
			(out as Record<string, unknown>)[key] = Number.isFinite(num)
				? num
				: undefined;
		}
	}
	return out;
}

/**
 * Parses a token endpoint response as JSON, falling back to form-urlencoded
 * (GitHub's default). Returns null if neither yields an access_token or error.
 */
export function parseTokenResponse(data: string): TokenResponse | null {
	try {
		return coerceNumericTokenFields(JSON.parse(data) as TokenResponse);
	} catch {
		// not JSON — try form-urlencoded
	}
	if (!data.includes('=')) return null;
	const form = querystring.parse(data) as Record<string, string>;
	if (!form.access_token && !form.error) return null;
	return coerceNumericTokenFields({ ...form } as TokenResponse);
}

export type TokenResponse = {
	access_token?: string;
	refresh_token?: string;
	expires_in?: number;
	token_type?: string;
	// Providers return extra fields (team_id, installation, hub_id, etc.) used by
	// oauthWebhookTenantLinkResolver to populate webhook tenant routing keys.
	[key: string]: unknown;
};

/**
 * Exchanges an OAuth authorization code for access/refresh tokens.
 * Supports both 'body' (default) and 'basic' token auth methods.
 */
export function exchangeCodeForTokens(
	code: string,
	clientId: string,
	clientSecret: string,
	oauthConfig: OAuthConfig,
	redirectUri: string,
	/** The PKCE verifier, for a provider with `pkce` (see oauth/pkce). */
	codeVerifier?: string,
): Promise<TokenResponse> {
	const tokenUrl = new URL(oauthConfig.tokenUrl);
	const useBasicAuth = oauthConfig.tokenAuthMethod === 'basic';

	return new Promise((resolve, reject) => {
		const postDataParams: Record<string, string> = {
			grant_type:
				oauthConfig.codeExchangeParams?.grant_type ?? 'authorization_code',
			code: code.trim(),
			redirect_uri: redirectUri,
		};
		if (codeVerifier) postDataParams.code_verifier = codeVerifier;

		if (!useBasicAuth) {
			postDataParams.client_id = clientId;
			postDataParams.client_secret = clientSecret;
		}

		const postData = querystring.stringify(postDataParams);
		const headers: Record<string, string> = {
			'Content-Type': 'application/x-www-form-urlencoded',
			// GitHub (and some others) default to a form-urlencoded token response;
			// ask for JSON explicitly so parsing is predictable.
			Accept: 'application/json',
			'Content-Length': Buffer.byteLength(postData).toString(),
		};

		if (useBasicAuth) {
			headers.Authorization = `Basic ${Buffer.from(`${clientId}:${clientSecret}`).toString('base64')}`;
		}

		const req = https.request(
			{
				hostname: tokenUrl.hostname,
				...(tokenUrl.port ? { port: Number(tokenUrl.port) } : {}),
				path: tokenUrl.pathname + tokenUrl.search,
				method: 'POST',
				headers,
			},
			(res) => {
				let data = '';
				res.on('data', (chunk) => {
					data += chunk;
				});
				res.on('end', () => {
					const status = res.statusCode ?? 0;
					// Some providers answer a new token with 201 Created.
					if (status < 200 || status >= 300) {
						reject(
							new Error(`Token exchange failed (${res.statusCode}): ${data}`),
						);
						return;
					}
					const parsed = parseTokenResponse(data);
					if (parsed) {
						resolve(parsed);
					} else {
						reject(
							new Error(`Token endpoint returned non-JSON response: ${data}`),
						);
					}
				});
			},
		);
		req.on('error', (error) =>
			reject(new Error(`Request failed: ${error.message}`)),
		);
		req.write(postData);
		req.end();
	});
}
