import { AuthMissingError } from 'corsair/core';
import { z } from 'zod';

/**
 * Carta's OAuth 2.0 endpoints (references/endpoints-configuration). Access
 * tokens last an hour, refresh tokens 14 days.
 */
export const CARTA_AUTHORIZE_URL = 'https://login.app.carta.com/o/authorize/';
export const CARTA_TOKEN_URL = 'https://login.app.carta.com/o/access_token/';

/**
 * Every scope the API reference names (41). A client credentials app asks for
 * the ones it was granted (`scopes` on the account); without them it asks for
 * all of these, which Carta refuses when the app wasn't granted one.
 */
export const CARTA_SCOPES = [
	'read_compensation_benchmarks',
	'read_corporation_info',
	'read_draftissuers',
	'read_investor_capitalcalls',
	'read_investor_capitalizationtables',
	'read_investor_cashbalances',
	'read_investor_firms',
	'read_investor_fundperformance',
	'read_investor_funds',
	'read_investor_investments',
	'read_investor_partners',
	'read_investor_securities',
	'read_investor_stakeholdercapitalizationtable',
	'read_investor_waterfalls',
	'read_issuer_capitalizationtablesummary',
	'read_issuer_draftsecurities',
	'read_issuer_info',
	'read_issuer_interests',
	'read_issuer_secondarytransactions',
	'read_issuer_securities',
	'read_issuer_securitiestemplates',
	'read_issuer_shareclasses',
	'read_issuer_stakeholdercapitalizationtable',
	'read_issuer_stakeholders',
	'read_issuer_valuations',
	'read_opencaptables',
	'read_portfolio_fundinvestmentdocuments',
	'read_portfolio_info',
	'read_portfolio_issuervaluations',
	'read_portfolio_securities',
	'read_portfolio_transactions',
	'read_user_info',
	'readwrite_draftissuers',
	'readwrite_file_upload',
	'readwrite_investor_capitalcalls',
	'readwrite_investor_carriedinterest',
	'readwrite_investor_managementfees',
	'readwrite_issuer_draftsecurities',
	'readwrite_issuer_secondarytransactions',
	'readwrite_issuer_securities',
	'readwrite_opencaptables',
];

/** A cached token is replaced this long before it expires. */
const REFRESH_MARGIN_MS = 5 * 60_000;

/** How many tenants keep a cached token; the oldest goes first. */
const MAX_CACHED_TENANTS = 256;

const tokenResponse = z.object({
	access_token: z.string().min(1),
	expires_in: z.coerce.number().positive(),
});

export type CartaAppCredential = {
	clientId: string;
	clientSecret: string;
	/** Space-separated scopes to ask for. */
	scopes: string;
};

type Token = { accessToken: string; expiresAt: number };

function sameCredential(a: CartaAppCredential, b: CartaAppCredential): boolean {
	return (
		a.clientId === b.clientId &&
		a.clientSecret === b.clientSecret &&
		a.scopes === b.scopes
	);
}

// `unknown` because the token endpoint's error body is untrusted JSON.
function recordOf(value: unknown): Record<string, unknown> | undefined {
	return typeof value === 'object' && value !== null && !Array.isArray(value)
		? (value as Record<string, unknown>)
		: undefined;
}

/**
 * Carta's reason for a refused token request, with its code (Y75): the OAuth
 * `error`/`error_description` pair (`invalid_client`, `invalid_scope`), or a
 * gRPC-style `message`. The client id is never quoted back.
 */
// `unknown` because the token endpoint's error body is untrusted JSON.
export function tokenReason(
	body: unknown,
	clientId: string,
): string | undefined {
	const outer = recordOf(body) ?? {};
	const texts = [outer.error_description, outer.error, outer.message]
		.filter(
			(part): part is string => typeof part === 'string' && part.length > 0,
		)
		.map((part) => part.replaceAll(clientId, '[client id]'));
	if (texts.length === 0) return undefined;
	if (texts.length >= 2) return `${texts[0]} (${texts[1]})`;
	return texts[0];
}

/**
 * Client credentials sign-in (references: using the client credentials flow):
 * the app's client id and secret as HTTP Basic, `grant_type=CLIENT_CREDENTIALS`
 * and the scopes, form-encoded. The token reaches the firm's or company's own
 * data, with no user consent; it lasts an hour.
 */
async function mint(credential: CartaAppCredential): Promise<Token> {
	const basic = Buffer.from(
		`${credential.clientId}:${credential.clientSecret}`,
	).toString('base64');
	const response = await fetch(CARTA_TOKEN_URL, {
		method: 'POST',
		headers: {
			authorization: `Basic ${basic}`,
			'content-type': 'application/x-www-form-urlencoded',
			accept: 'application/json',
		},
		body: new URLSearchParams({
			grant_type: 'CLIENT_CREDENTIALS',
			scope: credential.scopes,
		}).toString(),
		redirect: 'error',
		signal: AbortSignal.timeout(15_000),
	}).catch(() => {
		throw new Error('Could not reach the Carta token endpoint');
	});
	// `unknown` because the body is untrusted JSON until parsed.
	const body: unknown = await response.json().catch(() => undefined);
	if (!response.ok) {
		const reason = tokenReason(body, credential.clientId);
		// 400/401 (a wrong secret, a scope the app wasn't granted): ask the
		// account to connect again, with Carta's reason.
		if (response.status === 400 || response.status === 401) {
			const error = new AuthMissingError('carta', 'api_key');
			if (reason) error.message = `${error.message} Carta: ${reason}`;
			throw error;
		}
		throw new Error(
			`Carta token request failed with HTTP ${response.status}${reason ? `: ${reason}` : ''}`,
		);
	}
	const parsed = tokenResponse.safeParse(body);
	if (!parsed.success) {
		throw new Error('Invalid Carta token response');
	}
	return {
		accessToken: parsed.data.access_token,
		expiresAt: Date.now() + parsed.data.expires_in * 1000,
	};
}

/** The scopes to ask for: the account's, separated by spaces or commas, else every scope. */
export function cartaScopes(value: string | undefined): string {
	const list = (value ?? '').split(/[\s,]+/).filter(Boolean);
	return (list.length > 0 ? list : CARTA_SCOPES).join(' ');
}

/** Every resolver's way to drop a token Carta refused (`forgetCartaToken`). */
const forgetters = new Set<(accessToken: string) => void>();

/**
 * Drops a token Carta answered 401 to (revoked, a rotated secret), so the
 * next call mints a new one instead of reusing it until it expires (Y63).
 */
export function forgetCartaToken(accessToken: string): void {
	for (const drop of forgetters) drop(accessToken);
}

/**
 * Keeps one token per tenant and mints a new one five minutes before it
 * expires, when the client id, secret or user changes, when Carta refused
 * it (`forgetCartaToken`), or when `fresh` asks for one (core's
 * one-time refresh after a 401). Concurrent calls share one token request; a
 * failed one is removed, so a later call tries again.
 */
export function createCartaTokenResolver() {
	const cache = new Map<
		string,
		{
			credential: CartaAppCredential;
			next: Promise<Token>;
			/** Set once the token request answers: what `forgetCartaToken` compares. */
			accessToken?: string;
		}
	>();
	// Only a tenant whose current entry holds the refused token is dropped: a
	// late 401 for a token already replaced leaves the new one alone.
	forgetters.add((accessToken) => {
		for (const [tenant, entry] of cache) {
			if (entry.accessToken === accessToken) cache.delete(tenant);
		}
	});
	return async function resolve(
		tenant: string,
		credential: CartaAppCredential,
		fresh = false,
	): Promise<string> {
		if (fresh) cache.delete(tenant);
		for (;;) {
			const cached = cache.get(tenant);
			if (cached && sameCredential(cached.credential, credential)) {
				const token = await cached.next;
				if (token.expiresAt > Date.now() + REFRESH_MARGIN_MS) {
					return token.accessToken;
				}
				if (cache.get(tenant) !== cached) continue;
			}
			const entry: {
				credential: CartaAppCredential;
				next: Promise<Token>;
				accessToken?: string;
			} = { credential, next: mint(credential) };
			cache.delete(tenant);
			cache.set(tenant, entry);
			if (cache.size > MAX_CACHED_TENANTS) {
				const oldest = cache.keys().next().value;
				if (oldest !== undefined) cache.delete(oldest);
			}
			try {
				const { accessToken } = await entry.next;
				entry.accessToken = accessToken;
				return accessToken;
			} catch (error) {
				if (cache.get(tenant) === entry) cache.delete(tenant);
				throw error;
			}
		}
	};
}
