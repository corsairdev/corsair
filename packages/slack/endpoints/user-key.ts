import type { SlackContext } from '../index';

type Stored = { value: string | null; failed: boolean };

// The key manager's methods depend on the auth type and the declared account
// fields, so the two getters read here are looked up by name, not by type.
async function stored(ctx: SlackContext, name: string): Promise<Stored> {
	const keys = ctx.keys as Record<string, unknown> | undefined;
	const get = keys?.[name];
	if (typeof get !== 'function') return { value: null, failed: false };
	try {
		const value: unknown = await get.call(keys);
		return {
			value: typeof value === 'string' && value ? value : null,
			failed: false,
		};
	} catch {
		return { value: null, failed: true };
	}
}

/** Why a call that must act as the person can't. */
export class SlackUserTokenError extends Error {
	constructor(
		readonly reason: 'not_connected' | 'key_chosen' | 'read_failed',
		operation: string,
	) {
		super(
			reason === 'not_connected'
				? `slack.${operation} acts as the person, and this Slack connection has no user token (only the workspace bot). With Corsair's sign-in, reconnect Slack and approve the "act as you" permissions. With your own Slack app, add the User Token Scopes the method needs and store the person's token as the account's user_token.`
				: reason === 'key_chosen'
					? `slack.${operation} acts as the person, but this call runs with a key chosen by the caller or a hook, so the connection's user token is not used. Run it without that key.`
					: `slack.${operation} acts as the person, and the stored Slack user token could not be read. Try again; if it keeps failing, reconnect Slack.`,
		);
		this.name = 'SlackUserTokenError';
	}
}

// The connecting user's own token, for reads only the user can make (search,
// their DMs and private channels). It replaces the key only when that key is
// the connection's stored one; a key the caller or a hook chose is kept.
// `required` is for acting as the user: no user token is an error, never the bot.
export async function userKey(
	ctx: SlackContext,
	opts?: { required?: boolean; operation?: string },
): Promise<string> {
	const [user, own] = await Promise.all([
		stored(ctx, 'get_user_token'),
		stored(ctx, 'get_access_token'),
	]);
	if (user.value && ctx.key === own.value) return user.value;
	if (!opts?.required) return ctx.key;
	const operation = opts.operation ?? 'operation';
	if (user.failed || own.failed) {
		throw new SlackUserTokenError('read_failed', operation);
	}
	if (user.value) throw new SlackUserTokenError('key_chosen', operation);
	throw new SlackUserTokenError('not_connected', operation);
}
