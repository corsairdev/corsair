import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';

/** What a request reads from the endpoint context to send a key or a sign-in token. */
export type KernelCaller = {
	key: string;
	authType?: string;
	/** Set by core for a sign-in: asks for a new access token. */
	_refreshAuth?: () => Promise<string>;
};

/** True for a connection that signed in with Kernel, false for an API key. */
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
			throw new AuthMissingError('kernel', authType);
		}
		throw error;
	}
}

const renewed = new WeakSet<object>();

/**
 * Sends one request. When Kernel refuses a sign-in token with 401, the token is
 * renewed once per call and only the refused request is sent again: it never
 * ran, so this is safe for writes too. An API key is never renewed.
 */
export async function withRenewal<T>(
	ctx: KernelCaller,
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

/**
 * Refused before anything is sent: Kernel has no sign-in permission for
 * managing API keys.
 */
export function assertReachable(ctx: object, id: string): void {
	if (isSignedIn(ctx) && id.startsWith('apiKeys.')) {
		throw new Error(
			`kernel ${id} needs an API key: a connection that signed in with Kernel can't manage API keys. Connect with a Kernel API key instead.`,
		);
	}
}

/** Adds what to do to a 403 for a permission the sign-in doesn't have. */
// `unknown` because a caught value can be anything; only Kernel's 403 is changed.
export function explainRefusal(ctx: object, error: unknown): unknown {
	if (
		isSignedIn(ctx) &&
		error instanceof ApiError &&
		error.status === 403 &&
		error.message.includes('insufficient_scope')
	) {
		error.message +=
			". This sign-in doesn't have the permission for this call. Sign in to Kernel again with an account that has it, or connect with a Kernel API key.";
	}
	return error;
}
