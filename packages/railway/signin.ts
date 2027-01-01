import { AuthMissingError } from 'corsair/core';

/** What a request reads from the endpoint context to send a key or a sign-in token. */
export type RailwayCaller = {
	key: string;
	authType?: string;
	/** Set by core for a sign-in: asks for a new access token. */
	_refreshAuth?: () => Promise<string>;
};

/** True for a connection that signed in with Railway, false for an API key. */
export function isSignedIn(ctx: { authType?: string }): boolean {
	return ctx.authType === 'managed' || ctx.authType === 'oauth_2';
}

/**
 * Reads the sign-in token. An account nobody has connected yet has no
 * encryption key, which core reports as a plain error: ask to connect instead.
 */
export async function signInToken(
	authType: 'managed' | 'oauth_2',
	read: () => Promise<string>,
): Promise<string> {
	try {
		return await read();
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message)) {
			throw new AuthMissingError('railway', authType);
		}
		throw error;
	}
}

/**
 * Workspace fields Railway refuses to every sign-in. One of them in a query
 * makes Railway refuse all of it, so a sign-in doesn't ask for them.
 */
const REFUSED_FIELDS =
	/ (?:restrictProjectVisibilityToGroups|supportedWithdrawalPlatforms|usersWithout2FA)\b/g;

/** An operation's query without the fields a sign-in can't read. */
export function signInQuery(query: string): string {
	return query.replace(REFUSED_FIELDS, '');
}

const renewed = new WeakSet<object>();

/**
 * Sends one request. When Railway refuses a sign-in token with 401, the token is
 * renewed once per call and only the refused request is sent again: it never
 * ran, so this is safe for writes too. An API key is never renewed.
 */
export async function withRenewal<T>(
	ctx: RailwayCaller,
	send: (key: string) => Promise<T>,
): Promise<T> {
	try {
		return await send(ctx.key);
	} catch (error) {
		if (
			!isSignedIn(ctx) ||
			!ctx._refreshAuth ||
			renewed.has(ctx) ||
			(error as { status?: number } | null)?.status !== 401
		) {
			throw error;
		}
		renewed.add(ctx);
		// Later requests of the same call start with the new token.
		ctx.key = await ctx._refreshAuth();
		return send(ctx.key);
	}
}
