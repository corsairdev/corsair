import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';

/** What a request reads from the endpoint context to send a key or a sign-in token. */
export type PredictleadsCaller = {
	key: string;
	authType?: string;
	/** Set by core for a sign-in: asks for a new access token. */
	_refreshAuth?: () => Promise<string>;
};

/** True for a connection that signed in with PredictLeads, false for an API key. */
// Core sets `authType` on every endpoint context, but its type doesn't list it.
export function isSignedIn(ctx: object): boolean {
	const { authType } = ctx as { authType?: string };
	return authType === 'managed' || authType === 'oauth_2';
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
			throw new AuthMissingError('predictleads', authType);
		}
		throw error;
	}
}

const renewed = new WeakSet<object>();

/**
 * Sends one request. When PredictLeads refuses a sign-in token with 401, the token is
 * renewed once per call and only the refused request is sent again: it never
 * ran, so this is safe for writes too. An API key is never renewed.
 */
export async function withRenewal<T>(
	ctx: PredictleadsCaller,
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

/** Adds what to do to a 403, which PredictLeads also sends for a missing scope. */
// `unknown` because a caught value can be anything; only a 403 is changed.
export function explainRefusal(ctx: object, error: unknown): unknown {
	if (isSignedIn(ctx) && error instanceof ApiError && error.status === 403) {
		error.message +=
			'. PredictLeads answers this when the sign-in lacks the access, the account email is not confirmed, or its API access has expired. Sign in to PredictLeads again, or connect with a PredictLeads API key and token.';
	}
	return error;
}
